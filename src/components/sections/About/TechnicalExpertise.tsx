"use client";

import { motion } from "motion/react";
import { ExpertiseCard } from "@/components/sections/About/ExpertiseCard";
import type { TechnicalExpertiseData } from "@/data/expertise";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";

interface TechnicalExpertiseProps {
  data: TechnicalExpertiseData;
}

export function TechnicalExpertise({ data }: TechnicalExpertiseProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const headerVariants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 12, duration: 0.45 });

  return (
    <div className="border-t border-border pt-12 sm:pt-14 lg:pt-16">
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? "visible" : undefined}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={VIEWPORT_CONFIG}
        variants={headerVariants}
        className="mb-8 max-w-2xl space-y-2.5 sm:mb-10"
      >
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
          {data.heading}
        </h3>
        <p className="text-[0.9375rem] leading-[1.7] text-text-secondary sm:text-base">
          {data.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {data.categories.map((category, index) => (
          <ExpertiseCard
            key={category.id}
            category={category}
            index={index}
            className={
              index === data.categories.length - 1
                ? "md:col-span-2 lg:col-span-1"
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
