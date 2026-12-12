"use client";

import { motion } from "motion/react";
import { AboutEducation } from "@/components/sections/About/AboutEducation";
import type { AboutContentData } from "@/data/about";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  createStaggerContainerVariants,
  reducedMotionVariants,
  staggerItemVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";

interface AboutIntroductionProps {
  content: AboutContentData;
  headingId: string;
}

export function AboutIntroduction({
  content,
  headingId,
}: AboutIntroductionProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const headingContainerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren: 0.08, delayChildren: 0 });

  const eyebrowVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.4 });

  const titleVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 14, duration: 0.48 });

  const narrativeStaggerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren: 0.09, delayChildren: 0.06 });

  const itemVariants = prefersReducedMotion
    ? reducedMotionVariants
    : staggerItemVariants;

  const { eyebrow, heading, paragraphs, story, education } = content;
  const hasStory = Boolean(
    story && story.paragraphs.some((paragraph) => paragraph.trim().length > 0),
  );

  return (
    <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
      {/* Left Column — Eyebrow & Static Heading */}
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={headingContainerVariants}
        className="flex flex-col items-start space-y-4 lg:col-span-6"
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

        <motion.h2
          id={headingId}
          variants={titleVariants}
          className="text-[1.625rem] font-semibold leading-[1.16] tracking-[-0.025em] text-text-primary sm:text-3xl lg:text-[2.125rem] xl:text-[2.5rem]"
        >
          <span>{heading.lead} </span>
          <span className="text-accent-secondary">{heading.highlight}</span>
          <span className="block">{heading.tail}</span>
        </motion.h2>

        <motion.span
          variants={eyebrowVariants}
          className="hidden h-px w-12 bg-border-accent lg:block"
          aria-hidden="true"
        />
      </motion.div>

      {/* Right Column — Introduction Narrative */}
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={narrativeStaggerVariants}
        className="max-w-[66ch] space-y-5 lg:col-span-6 lg:pt-8"
      >
        {paragraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            variants={itemVariants}
            className={cn(
              "leading-[1.75]",
              index === 0
                ? "text-base text-text-primary/95 sm:text-[1.0625rem]"
                : "text-[0.9375rem] text-text-secondary sm:text-base",
            )}
          >
            {paragraph}
          </motion.p>
        ))}

        {hasStory && story && (
          <motion.div
            variants={itemVariants}
            className="border-l-2 border-accent/50 pl-4 pt-1 sm:pl-5"
          >
            {story.label && (
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.08em] text-accent-secondary">
                {story.label}
              </p>
            )}
            <div className="space-y-3">
              {story.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[0.9375rem] leading-[1.75] text-text-secondary sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        )}

        <div className="pt-1">
          <AboutEducation education={education} variants={itemVariants} />
        </div>
      </motion.div>
    </div>
  );
}
