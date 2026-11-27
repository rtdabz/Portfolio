"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { ContributionEntry } from "@/types/portfolio";

interface ContributionItemProps {
  entry: ContributionEntry;
  index: number;
}

export function ContributionItem({ entry, index }: ContributionItemProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const itemVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({
        distance: 14,
        duration: 0.45,
        delay: index * 0.07,
      });

  const showSubtitle =
    entry.projectName.trim().toLowerCase() !== entry.title.trim().toLowerCase();

  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={itemVariants}
      className="group relative pl-6 sm:pl-9"
    >
      {/* Timeline Node */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-6 left-0 flex h-4 w-4 items-center justify-center rounded-full border bg-bg transition-colors duration-200 sm:top-7 sm:h-5 sm:w-5",
          entry.highlighted
            ? "border-accent/80 group-hover:border-accent-secondary"
            : "border-border group-hover:border-accent",
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full transition-colors duration-200",
            entry.highlighted
              ? "bg-accent"
              : "bg-border-accent group-hover:bg-accent",
          )}
        />
      </span>

      <motion.article
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -2,
                transition: { duration: 0.18, ease: MOTION_EASING },
              }
        }
        className={cn(
          "rounded-2xl border p-5 transition-[color,background-color,border-color] duration-200 sm:p-6",
          entry.highlighted
            ? "border-border border-t-accent/55 bg-surface shadow-[inset_0_1px_0_rgba(167,139,250,0.12)] group-hover:border-border-accent group-hover:bg-surface-elevated/85"
            : "border-border bg-bg-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] group-hover:border-border-accent group-hover:bg-surface/80",
        )}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
          {/* Left Metadata Column — Context, Contribution & Status */}
          <div className="flex flex-col items-start gap-2.5 lg:col-span-4 lg:border-r lg:border-border/70 lg:pr-6">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-secondary">
              {entry.context}
            </span>

            <p className="text-sm font-medium leading-snug text-text-primary/95">
              {entry.contribution}
            </p>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs font-medium text-text-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{entry.status}</span>
            </span>
          </div>

          {/* Right Detail Column — Project Title, Description & Technologies */}
          <div className="space-y-3.5 lg:col-span-8">
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
                {entry.title}
              </h3>
              {showSubtitle && (
                <p className="mt-1 text-xs font-medium leading-relaxed text-text-muted sm:text-[0.8125rem]">
                  {entry.projectName}
                </p>
              )}
            </div>

            <p className="max-w-[66ch] text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
              {entry.description}
            </p>

            <ul
              aria-label={`${entry.title} technologies`}
              className="flex flex-wrap gap-2 pt-0.5"
            >
              {entry.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-bg px-2.5 py-1 text-xs font-medium text-text-secondary transition-[color,border-color] duration-150 group-hover:border-border/90 group-hover:text-text-primary/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </motion.li>
  );
}
