"use client";

import { motion, type Variants } from "motion/react";
import { GraduationCap } from "lucide-react";
import type { AboutEducationData } from "@/data/about";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";

interface AboutEducationProps {
  education: AboutEducationData;
  variants: Variants;
}

/**
 * Compact dark editorial education card rendered beneath the About Me biography.
 */
export function AboutEducation({ education, variants }: AboutEducationProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.article
      aria-label={education.institution}
      variants={variants}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -2,
              transition: { duration: 0.18, ease: MOTION_EASING },
            }
      }
      className="group rounded-2xl border border-border border-t-accent/45 bg-bg p-4 [box-shadow:var(--shadow-card-accent-inset)] transition-[color,background-color,border-color] duration-200 hover:border-border-accent hover:bg-surface/75 sm:p-5"
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-accent/60 bg-accent/10 text-accent-secondary transition-colors duration-200 group-hover:border-border-accent group-hover:bg-accent/15 group-hover:text-text-primary">
          <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
        </span>

        <div className="min-w-0 space-y-1">
          <h3 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-[1.0625rem]">
            {education.institution}
          </h3>
          <p className="text-sm font-medium text-accent-secondary">
            {education.program}
          </p>
          <p className="text-xs text-text-secondary">{education.period}</p>
        </div>
      </div>
    </motion.article>
  );
}
