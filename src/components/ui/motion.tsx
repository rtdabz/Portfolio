"use client";

import type { ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  VIEWPORT_CONFIG,
  createFadeSlideUpVariants,
  createStaggerContainerVariants,
  fadeInVariants,
  reducedMotionVariants,
  staggerItemVariants,
  subtleHoverInteraction,
} from "@/lib/animations";

interface MotionFadeInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  variants?: Variants;
}

export function MotionFadeIn({
  children,
  variants,
  ...props
}: MotionFadeInProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={prefersReducedMotion ? reducedMotionVariants : (variants ?? fadeInVariants)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MotionRevealProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  delay?: number;
  distance?: number;
  inView?: boolean;
  once?: boolean;
}

export function MotionReveal({
  children,
  delay = 0,
  distance = 14,
  inView = true,
  once = VIEWPORT_CONFIG.once,
  ...props
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const variants = prefersReducedMotion
    ? reducedMotionVariants
    : createFadeSlideUpVariants({ distance, delay });

  if (inView) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: VIEWPORT_CONFIG.amount }}
        variants={variants}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  staggerChildren?: number;
  delayChildren?: number;
  inView?: boolean;
}

export function MotionStagger({
  children,
  staggerChildren = 0.07,
  delayChildren = 0.04,
  inView = true,
  ...props
}: MotionStaggerProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const variants = prefersReducedMotion
    ? reducedMotionVariants
    : createStaggerContainerVariants({ staggerChildren, delayChildren });

  if (inView) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={variants}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
}

export function MotionStaggerItem({
  children,
  ...props
}: MotionStaggerItemProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      variants={prefersReducedMotion ? reducedMotionVariants : staggerItemVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MotionHoverProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
}

export function MotionHover({ children, ...props }: MotionHoverProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  if (prefersReducedMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      whileHover={subtleHoverInteraction.whileHover}
      whileTap={subtleHoverInteraction.whileTap}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MotionPresenceProps {
  children: ReactNode;
  mode?: "sync" | "wait" | "popLayout";
}

export function MotionPresence({
  children,
  mode = "wait",
}: MotionPresenceProps) {
  return <AnimatePresence mode={mode}>{children}</AnimatePresence>;
}
