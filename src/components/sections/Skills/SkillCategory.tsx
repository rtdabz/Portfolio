"use client";

import { motion } from "motion/react";
import {
  Code2,
  DraftingCompass,
  Network,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { SkillItem } from "@/components/sections/Skills/SkillItem";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  MOTION_EASING,
  VIEWPORT_CONFIG,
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
    case "development":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "design":
    case "design-tools":
      return <DraftingCompass className={iconClass} aria-hidden="true" />;
    case "tools":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "ai-development":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "infrastructure":
      return <Wrench className={iconClass} aria-hidden="true" />;
    case "systems":
      return <Server className={iconClass} aria-hidden="true" />;
    case "networking":
      return <Network className={iconClass} aria-hidden="true" />;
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
        delay: Math.min(index, 2) * 0.05,
      });

  return (
    <motion.article
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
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
        "group flex h-full flex-col border-t border-border pt-5",
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-bg-secondary text-text-muted transition-colors duration-200 group-hover:text-accent-secondary">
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

      <div className="mt-4 flex-1">
        {category.skills.some((skill) => Boolean(skill.detail)) ? (
          <ul
            aria-label={`${category.title} tools`}
            className="divide-y divide-border/80"
          >
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="py-2 text-[0.8125rem] leading-relaxed first:pt-0 last:pb-0"
              >
                <span className="font-semibold text-text-primary">
                  {skill.name}
                </span>
                {skill.detail && (
                  <span className="text-text-secondary"> — {skill.detail}</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <ul
            aria-label={`${category.title} skills`}
            className="flex flex-wrap gap-x-3 gap-y-1.5"
          >
            {category.skills.map((skill) => (
              <SkillItem key={skill.name} skill={skill} />
            ))}
          </ul>
        )}

        {category.projectsUsedIn && category.projectsUsedIn.length > 0 && (
          <p className="mt-4 text-xs leading-relaxed text-text-muted">
            <span className="font-medium text-accent-secondary">Applied in: </span>
            <span>{category.projectsUsedIn.join(" · ")}</span>
          </p>
        )}
      </div>
    </motion.article>
  );
}
