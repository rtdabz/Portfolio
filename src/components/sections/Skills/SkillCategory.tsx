"use client";

import { motion } from "motion/react";
import {
  Database,
  DraftingCompass,
  Layout,
  Network,
  Server,
} from "lucide-react";
import { SkillItem } from "@/components/sections/Skills/SkillItem";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";
import { cn } from "@/lib/cn";
import type { SkillCategoryId, SkillCategoryItem } from "@/types/portfolio";

interface SkillCategoryProps {
  category: SkillCategoryItem;
  index: number;
  className?: string;
}

function CategoryIcon({ id }: { id: SkillCategoryId }) {
  const iconClass = "h-4 w-4 shrink-0";

  switch (id) {
    case "frontend":
      return <Layout className={iconClass} aria-hidden="true" />;
    case "backend":
      return <Database className={iconClass} aria-hidden="true" />;
    case "systems":
      return <Server className={iconClass} aria-hidden="true" />;
    case "networking":
      return <Network className={iconClass} aria-hidden="true" />;
    case "design-tools":
      return <DraftingCompass className={iconClass} aria-hidden="true" />;
  }
}

export function SkillCategory({
  category,
  index,
  className,
}: SkillCategoryProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const cardVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({
        distance: 14,
        duration: 0.45,
        delay: index * 0.07,
      });

  const isPrimary = category.tier === "primary";
  const skillCount = String(category.skills.length).padStart(2, "0");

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
        "group flex h-full flex-col rounded-2xl border p-5 transition-[color,background-color,border-color] duration-200 hover:border-border-accent sm:p-6",
        isPrimary
          ? "border-border border-t-accent/55 bg-surface shadow-[inset_0_1px_0_rgba(167,139,250,0.12)] hover:bg-surface-elevated/80"
          : "border-border bg-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] hover:bg-surface/65",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span
            className={cn(
              "mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
              isPrimary
                ? "border-border-accent/60 bg-accent/10 text-accent-secondary group-hover:border-accent-secondary/70"
                : "border-border bg-surface text-accent-secondary group-hover:border-border-accent group-hover:text-text-primary",
            )}
          >
            <CategoryIcon id={category.id} />
          </span>

          <div className="space-y-1.5">
            <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
              {category.title}
            </h3>
            <p className="text-sm leading-[1.6] text-text-secondary">
              {category.description}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="mt-1 shrink-0 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-text-muted/75 tabular-nums transition-colors duration-200 group-hover:text-accent-secondary"
        >
          {skillCount}
        </span>
      </div>

      <div className="mt-5 flex-1 border-t border-border/80 pt-4">
        <ul
          aria-label={`${category.title} skills`}
          className="flex flex-wrap gap-2"
        >
          {category.skills.map((skill) => (
            <SkillItem key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
