"use client";

import { motion } from "motion/react";
import { Code2, Network, Server } from "lucide-react";
import type {
  ExpertiseCategory,
  ExpertiseCategoryIconKey,
} from "@/data/expertise";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";

interface ExpertiseCardProps {
  category: ExpertiseCategory;
  index: number;
  className?: string;
}

function ExpertiseIcon({ id }: { id: ExpertiseCategoryIconKey }) {
  const iconClass = "h-4 w-4 shrink-0";

  switch (id) {
    case "development":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "system-admin":
      return <Server className={iconClass} aria-hidden="true" />;
    case "networking":
      return <Network className={iconClass} aria-hidden="true" />;
  }
}

export function ExpertiseCard({
  category,
  index,
  className,
}: ExpertiseCardProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const cardVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({
        distance: 14,
        duration: 0.45,
        delay: index * 0.08,
      });

  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={cardVariants}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -2,
              transition: { duration: 0.2, ease: MOTION_EASING },
            }
      }
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-border bg-bg p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-[color,background-color,border-color] duration-200 hover:border-border-accent hover:bg-surface/75 sm:p-7",
        className,
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-secondary transition-colors duration-200 group-hover:border-border-accent group-hover:text-text-primary">
              <ExpertiseIcon id={category.id} />
            </span>

            <h4 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
              {category.title}
            </h4>
          </div>

          <span
            aria-hidden="true"
            className="shrink-0 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-text-muted/75 tabular-nums transition-colors duration-200 group-hover:text-accent-secondary"
          >
            {formattedIndex}
          </span>
        </div>

        <p className="text-sm leading-[1.68] text-text-secondary">
          {category.description}
        </p>
      </div>

      <div className="mt-5 flex-1 border-t border-border/80 pt-5">
        <ul
          aria-label={`${category.title} skills`}
          className="flex flex-wrap gap-2"
        >
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="max-w-full rounded-md border border-border bg-bg-secondary px-2.5 py-1.5 text-xs font-medium leading-snug text-text-secondary transition-colors duration-200 group-hover:border-border/90 group-hover:text-text-primary/90 sm:text-[0.8125rem]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
