"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

export function TypingIndicator() {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <div
      role="status"
      aria-label="Richie's Assistant is preparing a response"
      className="mr-auto inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-surface px-3.5 py-2.5"
    >
      {[0, 1, 2].map((dotIndex) =>
        prefersReducedMotion ? (
          <span
            key={dotIndex}
            className="h-1.5 w-1.5 rounded-full bg-accent-secondary/80"
          />
        ) : (
          <motion.span
            key={dotIndex}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.05,
              repeat: Infinity,
              delay: dotIndex * 0.16,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-accent-secondary"
          />
        ),
      )}
    </div>
  );
}
