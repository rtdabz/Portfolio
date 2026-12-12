"use client";

import { motion } from "motion/react";
import { Code2, PenTool, Server } from "lucide-react";
import type { LearningJourneyData } from "@/data/learning-journey";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  createStaggerContainerVariants,
  reducedMotionVariants,
  staggerItemVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { LearningThemeIconKey } from "@/types/portfolio";

interface LearningJourneyProps {
  data: LearningJourneyData;
}

function ThemeIcon({ id }: { id: LearningThemeIconKey }) {
  const iconClass = "h-4 w-4 shrink-0";

  switch (id) {
    case "software":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "systems":
      return <Server className={iconClass} aria-hidden="true" />;
    case "design":
      return <PenTool className={iconClass} aria-hidden="true" />;
  }
}

export function LearningJourney({ data }: LearningJourneyProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const headerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.42 });

  const listVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren: 0.08, delayChildren: 0.05 });

  const itemVariants = prefersReducedMotion
    ? reducedMotionVariants
    : staggerItemVariants;

  return (
    <div className="border-t border-border pt-10 sm:pt-12">
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={headerVariants}
        className="mb-7 max-w-2xl space-y-2 sm:mb-8"
      >
        <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
          {data.heading}
        </h3>
        <p className="text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
          {data.description}
        </p>
      </motion.div>

      <motion.ul
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={listVariants}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {data.themes.map((theme, index) => {
          const isOddLastOnTablet =
            data.themes.length % 2 === 1 && index === data.themes.length - 1;

          return (
            <motion.li
              key={theme.id}
              variants={itemVariants}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -2,
                      transition: { duration: 0.18, ease: MOTION_EASING },
                    }
              }
              className={cn(
                "group rounded-xl border border-border bg-bg-secondary p-5 [box-shadow:var(--shadow-card-inset)] transition-[color,background-color,border-color] duration-200 hover:border-border-accent hover:bg-surface/75",
                isOddLastOnTablet && "md:col-span-2 lg:col-span-1",
              )}
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-secondary transition-colors duration-200 group-hover:border-border-accent group-hover:text-text-primary">
                  <ThemeIcon id={theme.id} />
                </span>

                <div className="space-y-1.5">
                  <h4 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-text-primary sm:text-base">
                    {theme.title}
                  </h4>
                  <p className="text-sm leading-[1.62] text-text-secondary">
                    {theme.description}
                  </p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
