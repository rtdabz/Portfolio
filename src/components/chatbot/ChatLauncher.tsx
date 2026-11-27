"use client";

import { motion } from "motion/react";
import { MessageSquare, X } from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { ChatWelcomePopup } from "@/components/chatbot/ChatWelcomePopup";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING, subtleButtonInteraction } from "@/lib/animations";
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
          prefersReducedMotion ? undefined : subtleButtonInteraction.whileHover
        }
        whileTap={
          prefersReducedMotion ? undefined : subtleButtonInteraction.whileTap
        }
        transition={{ duration: 0.16, ease: MOTION_EASING }}
        className="pointer-events-auto inline-flex h-13 w-13 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-accent-secondary/45 bg-accent text-text-primary shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_0_1px_rgba(139,92,246,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] transition-[background-color,border-color] duration-150 hover:border-accent-secondary/75 hover:bg-accent/90 focus-ring sm:h-14 sm:w-14"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
