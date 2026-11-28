"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HeroSocialLinks } from "@/components/sections/hero-social-links";
import { HeroVisual } from "@/components/sections/hero-visual";
import type { HeroContent } from "@/data/hero";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  createHeroEntranceVariants,
  heroCtaContainerVariants,
  heroCtaItemVariants,
  reducedMotionVariants,
  subtleButtonInteraction,
} from "@/lib/animations";
import { scrollToSectionById } from "@/lib/navigation";
import type { SectionId, SocialLink } from "@/types/portfolio";

interface HeroSectionClientProps {
  content: HeroContent;
  socialLinks: readonly SocialLink[];
}

export function HeroSectionClient({
  content,
  socialLinks,
}: HeroSectionClientProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const handleCtaClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetSectionId: SectionId,
  ) => {
    event.preventDefault();
    scrollToSectionById(targetSectionId, prefersReducedMotion);
  };

  const eyebrowVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createHeroEntranceVariants({ delay: 0.04, distance: 10, duration: 0.4 });

  const headingVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createHeroEntranceVariants({ delay: 0.1, distance: 16, duration: 0.5 });

  const titleVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createHeroEntranceVariants({ delay: 0.17, distance: 12, duration: 0.45 });

  const descriptionVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createHeroEntranceVariants({ delay: 0.24, distance: 10, duration: 0.45 });

  const socialVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createHeroEntranceVariants({ delay: 0.42, distance: 8, duration: 0.4 });

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-14 xl:gap-20 2xl:gap-24">
      {/* Left Column — Introduction */}
      <div className="flex flex-col items-start space-y-5 md:col-span-7 md:space-y-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={eyebrowVariants}
          className="inline-flex items-center gap-2.5"
        >
          <span className="h-px w-5 bg-accent" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-secondary sm:text-[0.8125rem]">
            {content.eyebrow}
          </p>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={headingVariants}
          className="max-w-[24ch] text-[1.75rem] font-bold leading-[1.14] tracking-[-0.03em] text-text-primary sm:text-[2.25rem] md:text-[2.125rem] lg:text-[2.75rem] xl:text-[3.125rem] xl:leading-[1.1] 2xl:text-[3.375rem]"
        >
          {content.heading}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={titleVariants}
          className="flex items-center gap-2.5 text-base font-medium tracking-[-0.015em] text-accent-secondary sm:text-lg lg:text-xl"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{content.title}</span>
        </motion.p>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={descriptionVariants}
          className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-text-secondary sm:text-base lg:text-[1.0625rem]"
        >
          {content.description}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={
            prefersReducedMotion ? reducedMotionVariants : heroCtaContainerVariants
          }
          className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
        >
          <motion.div
            variants={prefersReducedMotion ? reducedMotionVariants : heroCtaItemVariants}
            whileHover={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
            }
            whileTap={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
            }
            className="w-full sm:w-auto"
          >
            <Link
              href={content.primaryCta.href}
              onClick={(event) =>
                handleCtaClick(event, content.primaryCta.targetSectionId)
              }
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                fullWidth: true,
                className: "group sm:w-auto",
              })}
            >
              <span>{content.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? reducedMotionVariants : heroCtaItemVariants}
            whileHover={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
            }
            whileTap={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
            }
            className="w-full sm:w-auto"
          >
            <Link
              href={content.secondaryCta.href}
              onClick={(event) =>
                handleCtaClick(event, content.secondaryCta.targetSectionId)
              }
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                fullWidth: true,
                className: "sm:w-auto",
              })}
            >
              {content.secondaryCta.label}
            </Link>
          </motion.div>
        </motion.div>

        {socialLinks.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={socialVariants}
          >
            <HeroSocialLinks links={socialLinks} />
          </motion.div>
        )}
      </div>

      {/* Right Column — Portrait */}
      <div className="md:col-span-5">
        <HeroVisual portraitAlt={content.portrait.alt} />
      </div>
    </div>
  );
}
