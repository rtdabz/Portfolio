"use client";

import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING, subtleButtonInteraction } from "@/lib/animations";
import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  size?: "sm" | "md";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ThemeToggleProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
};

export function ThemeToggle({ size = "sm", className }: ThemeToggleProps) {
  const { theme, isMounted, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotionPreference();

  const label = !isMounted
    ? "Toggle color theme"
    : theme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      whileHover={
        prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
      }
      whileTap={
        prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
      }
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-accent-secondary focus-ring",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {!isMounted ? (
        <span className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : prefersReducedMotion ? (
        <span className="inline-flex items-center justify-center" aria-hidden="true">
          {theme === "dark" ? (
            <Sun className="h-4 w-4 shrink-0" />
          ) : (
            <Moon className="h-4 w-4 shrink-0" />
          )}
        </span>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {theme === "dark" ? (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: -35, scale: 0.78 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 35, scale: 0.78 }}
              transition={{ duration: 0.16, ease: MOTION_EASING }}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            >
              <Sun className="h-4 w-4 shrink-0" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: 35, scale: 0.78 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -35, scale: 0.78 }}
              transition={{ duration: 0.16, ease: MOTION_EASING }}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            >
              <Moon className="h-4 w-4 shrink-0" />
            </motion.span>
          )}
        </AnimatePresence>
      )}
    </motion.button>
  );
}
