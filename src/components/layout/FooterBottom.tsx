"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING, subtleButtonInteraction } from "@/lib/animations";
import { scrollToSectionById } from "@/lib/navigation";

interface FooterBottomProps {
  year: number;
  ownerName: string;
  rightsReservedText: string;
  closingPhrase: string;
  backToTopLabel: string;
  backToTopAriaLabel: string;
}

export function FooterBottom({
  year,
  ownerName,
  rightsReservedText,
  closingPhrase,
  backToTopLabel,
  backToTopAriaLabel,
}: FooterBottomProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotionPreference();

  const handleBackToTop = () => {
    if (pathname === "/") {
      scrollToSectionById("home", prefersReducedMotion);
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pr-16 lg:pr-14 xl:pr-8 2xl:pr-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
        <p className="text-xs text-text-secondary">
          &copy; {year} {ownerName}. {rightsReservedText}
        </p>

        {closingPhrase && (
          <>
            <span
              className="hidden text-xs text-text-muted sm:inline"
              aria-hidden="true"
            >
              &middot;
            </span>
            <p className="text-xs text-text-muted">{closingPhrase}</p>
          </>
        )}
      </div>

      <motion.button
        type="button"
        onClick={handleBackToTop}
        aria-label={backToTopAriaLabel}
        whileHover={
          prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
        }
        whileTap={
          prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
        }
        transition={{ duration: 0.16, ease: MOTION_EASING }}
        className="group inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg-secondary px-3 py-1.5 text-xs font-medium text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface hover:text-text-primary focus-ring"
      >
        <span>{backToTopLabel}</span>
        <ArrowUp
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
          aria-hidden="true"
        />
      </motion.button>
    </div>
  );
}
