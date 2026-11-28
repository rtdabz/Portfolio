"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface UseActiveSectionOptions<T extends string> {
  sectionIds: readonly T[];
  defaultSection: T;
  enabled?: boolean;
}

/**
 * Tracks the active section ID via Intersection Observer when section elements
 * exist in the DOM, while supporting smooth manual updates on link clicks.
 */
export function useActiveSection<T extends string>({
  sectionIds,
  defaultSection,
  enabled = true,
}: UseActiveSectionOptions<T>) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<T>(defaultSection);
  const visibilityRatiosRef = useRef<Map<T, number>>(new Map());
  const manualLockUntilRef = useRef<number>(0);

  const selectSection = useCallback((id: T) => {
    manualLockUntilRef.current = Date.now() + 700;
    setActiveSection(id);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const syncHashSelection = () => {
      const hash = window.location.hash.replace(/^#/, "") as T;
      if (hash && sectionIds.includes(hash)) {
        setActiveSection(hash);
      }
    };

    syncHashSelection();
    window.addEventListener("hashchange", syncHashSelection);
    return () => window.removeEventListener("hashchange", syncHashSelection);
  }, [enabled, pathname, sectionIds]);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") {
      return;
    }

    const ratios = visibilityRatiosRef.current;
    ratios.clear();
    // Sections are server rendered; pathname changes resubscribe after navigation.
    const observedElements = sectionIds
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((entry): entry is { id: T; element: HTMLElement } => entry.element !== null);
    if (observedElements.length === 0) {
      return;
    }
    let scrollFrame: number | null = null;

    const handleScrollBounds = () => {
      if (Date.now() < manualLockUntilRef.current || observedElements.length === 0) {
        return;
      }

      if (
        window.scrollY < 40 &&
        observedElements.some((item) => item.id === defaultSection)
      ) {
        setActiveSection(defaultSection);
        return;
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        setActiveSection(observedElements[observedElements.length - 1].id);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as T;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        if (Date.now() < manualLockUntilRef.current) {
          return;
        }

        if (
          window.scrollY < 40 &&
          observedElements.some((item) => item.id === defaultSection)
        ) {
          setActiveSection(defaultSection);
          return;
        }

        let bestId: T | null = null;
        let bestRatio = 0;

        for (const id of sectionIds) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const { element } of observedElements) {
      observer.observe(element);
    }

    const handleScroll = () => {
      if (scrollFrame === null) {
        scrollFrame = window.requestAnimationFrame(() => {
          scrollFrame = null;
          handleScrollBounds();
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (scrollFrame !== null) {
        window.cancelAnimationFrame(scrollFrame);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [defaultSection, enabled, pathname, sectionIds]);

  return {
    activeSection,
    selectSection,
  };
}
