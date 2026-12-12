"use client";

import { motion } from "motion/react";
import { Box, DraftingCompass } from "lucide-react";
import { ReplitMark } from "@/components/icons/ReplitMark";
import type { DesignToolIconKey, DesignToolsData } from "@/data/design-tools";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  createStaggerContainerVariants,
  reducedMotionVariants,
  staggerItemVariants,
} from "@/lib/animations";

interface DesignToolsProps {
  data: DesignToolsData;
}

function FigmaMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M9 12a3 3 0 0 1 3-3h0v6h0a3 3 0 0 1-3-3Zm0-6a3 3 0 0 1 3-3h0v6h0a3 3 0 0 1-3-3Zm6 0a3 3 0 0 1-3 3h0V3h0a3 3 0 0 1 3 3Zm-6 12a3 3 0 0 1 3-3h0v3a3 3 0 0 1-6 0Zm6-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ToolLogo({ id }: { id: DesignToolIconKey }) {
  switch (id) {
    case "figma":
      return <FigmaMark />;
    case "autocad":
      return <DraftingCompass className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "sketchup":
      return <Box className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "replit":
      return <ReplitMark />;
  }
}

export function DesignTools({ data }: DesignToolsProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const headerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.42 });

  const groupStaggerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren: 0.08, delayChildren: 0.05 });

  const itemVariants = prefersReducedMotion
    ? reducedMotionVariants
    : staggerItemVariants;

  return (
    <div className="border-t border-border pt-10 sm:pt-12">
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={headerVariants}
        className="mb-7 max-w-2xl space-y-2"
      >
        <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
          {data.heading}
        </h3>
        <p className="text-sm leading-[1.68] text-text-secondary sm:text-[0.9375rem]">
          {data.description}
        </p>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={groupStaggerVariants}
        className="flex flex-col gap-7 md:flex-row md:flex-wrap md:items-start md:gap-x-10 md:gap-y-6 lg:gap-x-14"
      >
        {data.groups.map((group) => (
          <motion.div
            key={group.category}
            variants={itemVariants}
            className="space-y-3"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
              {group.category}
            </h4>

            <ul className="flex flex-wrap gap-3">
              {group.tools.map((tool) => (
                <li
                  key={tool.id}
                  className="group flex max-w-full items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-2.5 [box-shadow:var(--shadow-card-inset)] transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-surface/80 motion-reduce:hover:translate-y-0 sm:px-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-secondary transition-colors duration-200 group-hover:border-border-accent group-hover:text-text-primary">
                    <ToolLogo id={tool.id} />
                  </span>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text-primary">
                      {tool.name}
                    </p>
                    <p className="text-xs leading-snug text-text-secondary">
                      {tool.focus}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
