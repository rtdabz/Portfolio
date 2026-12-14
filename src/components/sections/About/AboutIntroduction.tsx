"use client";

import { motion } from "motion/react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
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
    <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_auto] lg:gap-x-16 xl:gap-x-24">
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={headingContainerVariants}
        className="space-y-3 lg:col-start-2 lg:self-end"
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
          className="max-w-[26ch] text-balance text-[1.875rem] font-semibold leading-[1.16] tracking-[-0.025em] text-text-primary sm:text-3xl lg:text-[2.125rem] xl:text-[2.75rem]"
        >
          <span>{heading.lead} </span>
          <span className="text-accent-secondary">{heading.highlight}</span>
        </motion.h2>
      </motion.div>

      <motion.figure
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={titleVariants}
        className="relative isolate aspect-square w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-bg sm:aspect-[6/5] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[26rem] xl:min-h-[31rem]"
      >
        <SkeletonImage
          src="/images/richie-capstone-defense.webp"
          alt="Richie holding the project documentation and a laptop displaying TCCSched"
          fill
          sizes="(min-width: 1440px) 512px, (min-width: 1024px) 36vw, (min-width: 560px) 512px, 94vw"
          className="object-cover object-[50%_55%]"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 via-black/65 to-transparent px-6 pt-20 pb-6 text-white sm:px-8 sm:pb-8">
          <span className="block text-xs font-semibold tracking-[0.14em] text-action-hover uppercase">TCCSched</span>
          <span className="mt-1 block text-xl font-semibold tracking-tight">Capstone final defense</span>
        </figcaption>
      </motion.figure>

      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={narrativeStaggerVariants}
        className="max-w-[66ch] space-y-5 lg:col-start-2 lg:self-start"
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

        <div className="space-y-3 pt-1">
          {education.map((school) => (
            <AboutEducation
              key={school.institution}
              education={school}
              variants={itemVariants}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
