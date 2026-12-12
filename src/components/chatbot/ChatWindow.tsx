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
      if (contactStep === "idle" && window.matchMedia("(pointer: fine)").matches) {
        inputRef.current?.focus({ preventScroll: true });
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
              : { opacity: 0, y: 10, scale: 0.985 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 6, scale: 0.985 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.24,
            ease: MOTION_EASING,
          }}
          className="fixed inset-2 z-[60] flex origin-bottom flex-col overflow-hidden rounded-[20px] border border-border bg-bg-secondary [box-shadow:var(--shadow-chat-window)] sm:inset-auto sm:right-6 sm:bottom-24 sm:z-50 sm:h-[min(580px,calc(100dvh-7.5rem))] sm:w-[min(420px,calc(100vw-3rem))] sm:origin-bottom-right print:hidden"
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
              busy={isTyping}
              onSend={sendMessage}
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
