"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  createStaggerContainerVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  headingId: string;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  headingId,
  as = "h2",
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const HeadingTag = as === "h1" ? motion.h1 : motion.h2;

  const containerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren: 0.08, delayChildren: 0 });

  const eyebrowVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.4 });

  const headingVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 14, duration: 0.48 });

  const descriptionVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.45 });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={containerVariants}
      className={cn("max-w-2xl space-y-4", className)}
    >
      <motion.div
        variants={eyebrowVariants}
        className="inline-flex items-center gap-2.5"
      >
        <span className="h-px w-5 bg-accent" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-secondary sm:text-[0.8125rem]">
          {eyebrow}
        </p>
      </motion.div>

      <HeadingTag
        id={headingId}
        variants={headingVariants}
        className="text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.025em] text-text-primary sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem]"
      >
        {heading}
      </HeadingTag>

      {description && (
        <motion.p
          variants={descriptionVariants}
          className="max-w-[60ch] text-[0.9375rem] leading-[1.7] text-text-secondary sm:text-base lg:text-[1.0625rem]"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
