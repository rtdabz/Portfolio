"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  reducedMotionVariants,
} from "@/lib/animations";

interface ViewAllProjectsLinkProps {
  href: string;
  label: string;
}

export function ViewAllProjectsLink({ href, label }: ViewAllProjectsLinkProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const variants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance: 10, duration: 0.4, delay: 0.08 });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_CONFIG}
      variants={variants}
      className="shrink-0"
    >
      <Link
        href={href}
        className="group inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium whitespace-nowrap text-text-secondary transition-colors duration-150 hover:text-text-primary focus-ring"
      >
        <span>{label}</span>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-accent-secondary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}
