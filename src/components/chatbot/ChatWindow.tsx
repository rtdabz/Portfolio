"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { ChatHeader } from "@/components/chatbot/ChatHeader";
import { ChatInput } from "@/components/chatbot/ChatInput";
import { ChatMessages } from "@/components/chatbot/ChatMessages";
import { ContactStepComposer } from "@/components/chatbot/ContactFlowControls";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";

export function ChatWindow() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    isOpen,
    messages,
    isTyping,
    isSubmittingInquiry,
    contactStep,
    closeChat,
    sendMessage,
    clearConversation,
  } = usePortfolioChat();

  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const focusTimer = window.requestAnimationFrame(() => {
      if (contactStep === "idle") {
        inputRef.current?.focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeChat();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeChat, contactStep, isOpen]);

  const canClear =
    !isSubmittingInquiry && (messages.length > 1 || isTyping || contactStep !== "idle");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          key="portfolio-assistant-window"
          id="portfolio-assistant-window"
          role="region"
          aria-label="Richie's Assistant chat"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 10, scale: 0.98 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.22,
            ease: MOTION_EASING,
          }}
          className="fixed inset-2 z-[60] flex flex-col overflow-hidden rounded-2xl border border-border-accent/40 bg-bg-secondary shadow-[0_24px_64px_rgba(0,0,0,0.72),0_0_0_1px_rgba(139,92,246,0.08),inset_0_1px_0_rgba(255,255,255,0.05)] sm:inset-auto sm:right-6 sm:bottom-24 sm:z-50 sm:h-[min(580px,calc(100dvh-7.5rem))] sm:w-[min(420px,calc(100vw-3rem))] print:hidden"
        >
          <ChatHeader
            canClear={canClear}
            onClear={clearConversation}
            onClose={closeChat}
          />

          <ChatMessages
            messages={messages}
            isTyping={isTyping}
            onSelectQuestion={sendMessage}
          />

          {contactStep === "idle" ? (
            <ChatInput
              onSend={sendMessage}
              disabled={isTyping}
              inputRef={inputRef}
            />
          ) : (
            <ContactStepComposer />
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
