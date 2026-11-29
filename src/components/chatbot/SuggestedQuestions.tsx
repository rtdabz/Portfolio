"use client";

import { motion } from "motion/react";
import { APPOINTMENT_SCHEDULING } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";

interface SuggestedQuestionsProps {
  questions: readonly string[];
  label?: string;
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export function SuggestedQuestions({
  questions,
  label = "Suggested questions",
  onSelect,
  disabled = false,
}: SuggestedQuestionsProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  if (questions.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="space-y-2"
    >
      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-text-muted">
        {label}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {questions.map((question) => {
          const isComingSoon =
            !APPOINTMENT_SCHEDULING.enabled &&
            question === APPOINTMENT_SCHEDULING.suggestion;
          const isDisabled = disabled || isComingSoon;

          return (
            <motion.button
              key={question}
              type="button"
              disabled={isDisabled}
              title={isComingSoon ? APPOINTMENT_SCHEDULING.notice : undefined}
              onClick={() => onSelect(question)}
              whileHover={
                prefersReducedMotion || isDisabled
                  ? undefined
                  : { y: -1, transition: { duration: 0.14, ease: MOTION_EASING } }
              }
              whileTap={
                prefersReducedMotion || isDisabled
                  ? undefined
                  : { scale: 0.985, transition: { duration: 0.1 } }
              }
              className="cursor-pointer rounded-lg border border-border bg-bg px-2.5 py-1.5 text-left text-xs font-medium text-text-secondary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
            >
              {question}
              {isComingSoon && (
                <span className="ml-2 inline-block rounded border border-border-accent/40 bg-accent/10 px-1.5 py-0.5 text-[0.625rem] font-semibold">
                  {APPOINTMENT_SCHEDULING.status}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      {!APPOINTMENT_SCHEDULING.enabled &&
        questions.includes(APPOINTMENT_SCHEDULING.suggestion) && (
          <p className="text-xs leading-relaxed text-text-muted">
            {APPOINTMENT_SCHEDULING.notice}
          </p>
        )}
    </motion.div>
  );
}
