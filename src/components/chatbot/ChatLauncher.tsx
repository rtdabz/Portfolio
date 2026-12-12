"use client";

import { X } from "lucide-react";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";
import { AssistantAvatar } from "./AssistantAvatar";
import { ChatWelcomePopup } from "./ChatWelcomePopup";
import { usePortfolioChat } from "./chat-context";

export function ChatLauncher() {
  const { isOpen, launcherRef, openChat, toggleChat } = usePortfolioChat();
  const label = isOpen
    ? "Close Richie's Assistant"
    : CHATBOT_IDENTITY.launcherTooltip;

  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 sm:right-6 sm:bottom-6 print:hidden">
      <ChatWelcomePopup
        isChatOpen={isOpen}
        onOpenChat={(trigger) => openChat(launcherRef.current ?? trigger)}
      />
      <button
        type="button"
        ref={launcherRef}
        className="chat-launcher focus-ring pointer-events-auto flex size-14 cursor-pointer items-center justify-center rounded-full border-2 border-action bg-action text-on-accent [box-shadow:var(--shadow-launcher)] hover:border-action-hover hover:bg-action-hover aria-expanded:max-sm:hidden sm:size-[60px]"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "portfolio-assistant-window" : undefined}
        aria-label={label}
        title={label}
        onClick={(event) => toggleChat(event.currentTarget)}
      >
        {isOpen ? (
          <X size={22} />
        ) : (
          <AssistantAvatar size="launcher" decorative />
        )}
      </button>
    </div>
  );
}
