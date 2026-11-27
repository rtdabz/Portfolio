"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the window has scrolled past a vertical pixel threshold.
 */
export function useScrolled(threshold = 12): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [threshold]);

  return isScrolled;
}
