"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { usePointerEffect } from "@/components/ui/interactive-card";
import { HeroSocialLinks } from "@/components/sections/hero-social-links";
import { HeroVisual } from "@/components/sections/hero-visual";
import type { HeroContent } from "@/data/hero";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { subtleButtonInteraction } from "@/lib/animations";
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
  const magnet = usePointerEffect("magnet");

  const handleCtaClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetSectionId: SectionId,
  ) => {
    event.preventDefault();
    scrollToSectionById(targetSectionId, prefersReducedMotion);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-10 lg:gap-14 xl:gap-20">
      {/* Left Column — Introduction */}
      <div className="flex min-w-0 flex-col items-start gap-5 md:col-span-7 md:gap-6">
        <div className="hero-entrance inline-flex items-center gap-2.5">
          <span
            className="hero-entrance-line h-px w-5 bg-accent"
            aria-hidden="true"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-secondary sm:text-[0.8125rem]">
            {content.eyebrow}
          </p>
        </div>

        <div className="space-y-4">
          <h1 className="hero-entrance max-w-[16ch] text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.045em] text-text-primary [--entrance-delay:25ms] sm:text-[3rem] md:text-[2.75rem] lg:text-[3.5rem] xl:text-[4rem]">
            {content.heading}
          </h1>
          <p className="hero-entrance text-pretty text-sm font-medium leading-relaxed text-text-muted [--entrance-delay:50ms] sm:text-base">
            {content.title.replaceAll(" • ", " •\u00a0")}
          </p>
        </div>

        <p
          className="hero-entrance max-w-[62ch] text-pretty text-[0.9375rem] leading-[1.7] text-text-secondary [--entrance-delay:75ms] sm:text-base lg:text-[1.0625rem]"
        >
          {content.description}
        </p>

        <div
          className="hero-entrance flex w-full flex-col gap-3 pt-1 [--entrance-delay:100ms] sm:w-auto sm:flex-row sm:items-center sm:gap-4"
        >
          <motion.div
            whileHover={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
            }
            whileTap={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
            }
            className="w-full sm:w-auto"
          >
            <Link
              {...magnet}
              href={content.primaryCta.href}
              onClick={(event) => {
                if (content.primaryCta.targetSectionId) {
                  handleCtaClick(event, content.primaryCta.targetSectionId);
                }
              }}
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                fullWidth: true,
                className: "group magnetic-action sm:w-auto",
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
            whileHover={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
            }
            whileTap={
              prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
            }
            className="w-full sm:w-auto"
          >
            {content.secondaryCta.download ? (
              <a
                href={content.secondaryCta.href}
                download={content.secondaryCta.download}
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  fullWidth: true,
                  className: "group sm:w-auto",
                })}
              >
                <Download
                  className="h-4 w-4 shrink-0 text-accent-secondary transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0"
                  aria-hidden="true"
                />
                <span>{content.secondaryCta.label}</span>
              </a>
            ) : (
              <Link
                href={content.secondaryCta.href}
                onClick={(event) => {
                  if (content.secondaryCta.targetSectionId) {
                    handleCtaClick(event, content.secondaryCta.targetSectionId);
                  }
                }}
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  fullWidth: true,
                  className: "sm:w-auto",
                })}
              >
                {content.secondaryCta.label}
              </Link>
            )}
          </motion.div>
        </div>

        {socialLinks.length > 0 && (
          <HeroSocialLinks
            links={socialLinks}
            className="hero-entrance [--entrance-delay:125ms]"
          />
        )}
      </div>

      {/* Right Column — Portrait */}
      <div className="hero-portrait-entrance md:col-span-5">
        <HeroVisual portraitAlt={content.portrait.alt} />
      </div>
    </div>
  );
}
