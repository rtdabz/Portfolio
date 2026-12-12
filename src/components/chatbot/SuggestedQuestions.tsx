"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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

  const availableQuestions = questions.filter(
    (question) => APPOINTMENT_SCHEDULING.enabled || question !== APPOINTMENT_SCHEDULING.suggestion,
  );
  if (availableQuestions.length === 0) {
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

      <div className="divide-y divide-border">
        {availableQuestions.map((question) => (
            <motion.button
              key={question}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(question)}
              whileTap={
                prefersReducedMotion || disabled
                  ? undefined
                  : { scale: 0.985, transition: { duration: 0.1 } }
              }
              className="group flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 py-2 text-left text-[0.8125rem] font-medium text-text-secondary transition-colors hover:text-accent-secondary focus-ring disabled:opacity-50"
            >
              {question}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent-secondary transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
