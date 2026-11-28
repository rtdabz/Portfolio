"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { AssistantAvatar } from "@/components/chatbot/AssistantAvatar";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { ChatWelcomePopup } from "@/components/chatbot/ChatWelcomePopup";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { cn } from "@/lib/cn";

export function ChatLauncher() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isOpen, launcherRef, openChat, toggleChat } = usePortfolioChat();

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-4 bottom-4 z-30 flex items-center justify-end gap-2.5 pb-[env(safe-area-inset-bottom)] sm:right-6 sm:bottom-6 sm:gap-3 print:hidden",
        isOpen && "hidden sm:flex",
      )}
    >
      <ChatWelcomePopup
        isChatOpen={isOpen}
        onOpenChat={(triggerElement) => {
          openChat(launcherRef.current ?? triggerElement);
        }}
      />

      <motion.button
        ref={launcherRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="portfolio-assistant-window"
        aria-label={
          isOpen
            ? "Close Richie's Assistant"
            : CHATBOT_IDENTITY.launcherTooltip
        }
        onClick={(event) => toggleChat(event.currentTarget)}
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -2,
                scale: 1.04,
                transition: { duration: 0.18, ease: MOTION_EASING },
              }
        }
        whileTap={
          prefersReducedMotion
            ? undefined
            : {
                scale: 0.95,
                transition: { duration: 0.1, ease: MOTION_EASING },
              }
        }
        className={cn(
          "group pointer-events-auto relative inline-flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full [box-shadow:var(--shadow-launcher)] transition-[background-color,border-color,box-shadow] duration-200 focus-ring sm:h-[60px] sm:w-[60px]",
          isOpen
            ? "border border-accent-secondary/55 bg-accent text-on-accent hover:border-accent-secondary/80 hover:bg-accent/90"
            : "border-2 border-accent/80 bg-[#f6f3ff] p-0.5 hover:border-accent",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close-icon"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: -45, scale: 0.75 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 45, scale: 0.75 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.18,
                ease: MOTION_EASING,
              }}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="assistant-avatar"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.82 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.82 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.18,
                ease: MOTION_EASING,
              }}
              className="inline-flex h-full w-full items-center justify-center transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            >
              <AssistantAvatar size="launcher" decorative />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
