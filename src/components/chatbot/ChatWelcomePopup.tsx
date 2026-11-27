"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LAUNCHER_WELCOME_MESSAGES } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { cn } from "@/lib/cn";

interface ChatWelcomePopupProps {
  isChatOpen: boolean;
  onOpenChat: (triggerElement: HTMLElement) => void;
}

type TypewriterPhase = "typing" | "paused_full" | "deleting" | "paused_empty";

interface TypewriterState {
  messageIndex: number;
  charCount: number;
  phase: TypewriterPhase;
}

const INITIAL_TYPEWRITER_STATE: TypewriterState = {
  messageIndex: 0,
  charCount: 0,
  phase: "typing",
};

const INITIAL_ENTRANCE_MS = 460;
const BASE_TYPE_MS = 42;
const PUNCTUATION_PAUSE_MS = 120;
const DELETE_CHAR_MS = 22;
const FULL_MESSAGE_PAUSE_MS = 1900;
const BETWEEN_MESSAGES_PAUSE_MS = 300;
const REDUCED_MOTION_ROTATE_MS = 3800;

function getNextTypeDelay(
  message: string,
  state: TypewriterState,
  hasCompletedEntrance: boolean,
): number {
  switch (state.phase) {
    case "typing": {
      if (
        !hasCompletedEntrance &&
        state.messageIndex === 0 &&
        state.charCount === 0
      ) {
        return INITIAL_ENTRANCE_MS;
      }
      const previousChar = message[state.charCount - 1];
      if (
        previousChar === "." ||
        previousChar === "?" ||
        previousChar === "!" ||
        previousChar === ","
      ) {
        return PUNCTUATION_PAUSE_MS;
      }
      if (previousChar === " ") {
        return 52;
      }
      return BASE_TYPE_MS;
    }
    case "paused_full":
      return FULL_MESSAGE_PAUSE_MS;
    case "deleting":
      return DELETE_CHAR_MS;
    case "paused_empty":
      return BETWEEN_MESSAGES_PAUSE_MS;
  }
}

export function ChatWelcomePopup({
  isChatOpen,
  onOpenChat,
}: ChatWelcomePopupProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [state, setState] = useState<TypewriterState>(INITIAL_TYPEWRITER_STATE);
  const [hasCompletedEntrance, setHasCompletedEntrance] = useState(false);

  const isVisible = !isChatOpen;
  const totalMessages = LAUNCHER_WELCOME_MESSAGES.length;
  const activeMessage =
    LAUNCHER_WELCOME_MESSAGES[state.messageIndex % totalMessages] ??
    LAUNCHER_WELCOME_MESSAGES[0];

  useEffect(() => {
    if (!isVisible || totalMessages === 0) {
      return;
    }

    if (prefersReducedMotion) {
      if (totalMessages <= 1) {
        return;
      }

      const timer = window.setTimeout(() => {
        setState((prev) => ({
          messageIndex: (prev.messageIndex + 1) % totalMessages,
          charCount: 0,
          phase: "typing",
        }));
      }, REDUCED_MOTION_ROTATE_MS);

      return () => window.clearTimeout(timer);
    }

    const delay = getNextTypeDelay(activeMessage, state, hasCompletedEntrance);

    const timer = window.setTimeout(() => {
      setState((prev) => {
        const message =
          LAUNCHER_WELCOME_MESSAGES[prev.messageIndex % totalMessages] ?? "";

        switch (prev.phase) {
          case "typing": {
            const nextCount = prev.charCount + 1;
            if (nextCount >= message.length) {
              return {
                ...prev,
                charCount: message.length,
                phase: "paused_full",
              };
            }
            return {
              ...prev,
              charCount: nextCount,
            };
          }
          case "paused_full":
            return {
              ...prev,
              phase: "deleting",
            };
          case "deleting": {
            const nextCount = prev.charCount - 1;
            if (nextCount <= 0) {
              return {
                ...prev,
                charCount: 0,
                phase: "paused_empty",
              };
            }
            return {
              ...prev,
              charCount: nextCount,
            };
          }
          case "paused_empty":
            return {
              messageIndex: (prev.messageIndex + 1) % totalMessages,
              charCount: 0,
              phase: "typing",
            };
        }
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    activeMessage,
    hasCompletedEntrance,
    isVisible,
    prefersReducedMotion,
    state,
    totalMessages,
  ]);

  const displayedText = prefersReducedMotion
    ? activeMessage
    : activeMessage.slice(0, state.charCount);

  const entranceDelay = hasCompletedEntrance || prefersReducedMotion ? 0 : 0.45;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="chat-welcome-popup"
          type="button"
          onClick={(event) => onOpenChat(event.currentTarget)}
          aria-label={`Open Richie's Assistant: ${activeMessage}`}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, x: 8, scale: 0.98 }
          }
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, x: 6, scale: 0.98 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.24,
            delay: entranceDelay,
            ease: MOTION_EASING,
          }}
          onAnimationComplete={() => {
            if (!hasCompletedEntrance) {
              setHasCompletedEntrance(true);
            }
          }}
          className="group pointer-events-auto inline-flex min-w-[44px] max-w-[calc(100vw-5.875rem)] cursor-pointer items-center gap-2 rounded-2xl border border-border-accent/40 bg-bg-secondary/95 px-3 py-2 text-left shadow-[0_12px_32px_rgba(0,0,0,0.55),0_0_0_1px_rgba(139,92,246,0.08),inset_0_1px_0_rgba(255,255,255,0.05)] transition-[background-color,border-color] duration-150 hover:border-border-accent/70 hover:bg-surface/95 focus-ring sm:min-w-[48px] sm:max-w-[min(340px,calc(100vw-7.5rem))] sm:gap-2.5 sm:px-3.5 sm:py-2.5"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-150 group-hover:scale-125"
          />

          <span
            aria-hidden="true"
            className="min-w-0 text-xs font-medium leading-[1.45] whitespace-pre-wrap break-words text-text-primary sm:text-[0.8125rem]"
          >
            <span>{displayedText}</span>
            {!prefersReducedMotion && (
              <span
                className={cn(
                  "ml-0.5 inline-block h-[0.95em] w-[1.5px] translate-y-[0.12em] rounded-full bg-accent-secondary align-baseline",
                  state.phase === "paused_full" || state.phase === "paused_empty"
                    ? "animate-pulse"
                    : "animate-[pulse_0.9s_ease-in-out_infinite]",
                )}
              />
            )}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
