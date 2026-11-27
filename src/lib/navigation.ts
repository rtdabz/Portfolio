import type { SectionId } from "@/types/portfolio";

/**
 * Smoothly navigates to a section ID on the current page when present,
 * falling back to top scroll for "home" and updating the URL hash cleanly.
 */
export function scrollToSectionById(
  sectionId: SectionId,
  prefersReducedMotion: boolean,
): void {
  const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
  const target = document.getElementById(sectionId);

  if (target) {
    target.scrollIntoView({ behavior, block: "start" });
  } else if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior });
  }

  const nextHash = `#${sectionId}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, "", nextHash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
}
