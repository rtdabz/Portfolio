"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the window has scrolled past a vertical pixel threshold.
 */
export function useScrolled(threshold = 12): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let previous: boolean | undefined;

    const updateScrollState = () => {
      const next = window.scrollY > threshold;
      if (next !== previous) {
        previous = next;
        setIsScrolled(next);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [threshold]);

  return isScrolled;
}
