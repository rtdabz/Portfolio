"use client";

import { InteractiveCard } from "@/components/ui/interactive-card";
import { Code2, Network, Server } from "lucide-react";
import type {
  ExpertiseCategory,
  ExpertiseCategoryIconKey,
} from "@/data/expertise";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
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

  return (
    <InteractiveCard
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={cardVariants}
      className={cn(
        "group flex h-full flex-col bg-bg p-6 sm:p-7",
        className,
      )}
    >
      <div className="flex items-center gap-3.5">
        <span className="inline-flex size-7 shrink-0 items-center text-accent-secondary [&>svg]:size-5">
          <ExpertiseIcon id={category.id} />
        </span>
        <h4 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-text-primary sm:text-lg">
          {category.title}
        </h4>
      </div>
      <p className="mt-4 text-sm leading-[1.68] text-text-secondary">
        {category.description}
      </p>
    </InteractiveCard>
  );
}
