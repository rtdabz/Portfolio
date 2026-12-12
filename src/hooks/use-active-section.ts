"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface UseActiveSectionOptions<T extends string> {
  sectionIds: readonly T[];
  defaultSection: T;
  enabled?: boolean;
}

/**
 * Tracks the last section to cross a reading line below the sticky header.
 */
export function useActiveSection<T extends string>({
  sectionIds,
  defaultSection,
  enabled = true,
}: UseActiveSectionOptions<T>) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<T>(defaultSection);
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
    if (!enabled) {
      return;
    }

    const observedElements = sectionIds
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((entry): entry is { id: T; element: HTMLElement } => entry.element !== null);
    if (observedElements.length === 0) {
      return;
    }
    let scrollFrame: number | null = null;

    const updateActiveSection = () => {
      if (Date.now() < manualLockUntilRef.current) {
        return;
      }

      if (window.scrollY < 40) {
        setActiveSection(defaultSection);
        return;
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        setActiveSection(observedElements[observedElements.length - 1].id);
        return;
      }

      const readingLine = Math.max(96, window.innerHeight * 0.25);
      let current = defaultSection;
      for (const { id, element } of observedElements) {
        if (element.getBoundingClientRect().top > readingLine) {
          break;
        }
        current = id;
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (scrollFrame === null) {
        scrollFrame = window.requestAnimationFrame(() => {
          scrollFrame = null;
          updateActiveSection();
        });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (scrollFrame !== null) {
        window.cancelAnimationFrame(scrollFrame);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [defaultSection, enabled, pathname, sectionIds]);

  return {
    activeSection,
    selectSection,
  };
}
