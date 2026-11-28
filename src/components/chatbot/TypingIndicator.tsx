"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";

export function TypingIndicator() {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Richie's Assistant is typing"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.16,
        ease: MOTION_EASING,
      }}
      className="mr-auto flex flex-col items-start gap-1"
    >
      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-surface px-3.5 py-2.5 [box-shadow:var(--shadow-card-inset)]">
        {[0, 1, 2].map((dotIndex) =>
          prefersReducedMotion ? (
            <span
              key={dotIndex}
              className="h-1.5 w-1.5 rounded-full bg-accent-secondary/80"
            />
          ) : (
            <motion.span
              key={dotIndex}
              animate={{ y: [0, -2.5, 0], opacity: [0.35, 1, 0.35] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: dotIndex * 0.15,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1.5 rounded-full bg-accent-secondary"
            />
          ),
        )}
      </div>

      <span className="px-1 text-[0.6875rem] font-medium text-text-muted">
        Richie&apos;s Assistant is typing...
      </span>
    </motion.div>
  );
}
