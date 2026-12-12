"use client";

import { RotateCcw, X } from "lucide-react";
import { AssistantAvatar } from "@/components/chatbot/AssistantAvatar";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";

interface ChatHeaderProps {
  canClear: boolean;
  onClear: () => void;
  onClose: () => void;
}

export function ChatHeader({ canClear, onClear, onClose }: ChatHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5 [box-shadow:var(--shadow-surface-header)]">
      <div className="flex min-w-0 items-center gap-3">
        <AssistantAvatar
          size="header"
          decorative
          className="border border-border-accent/70"
        />

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm font-semibold tracking-[-0.01em] text-text-primary">
              {CHATBOT_IDENTITY.name}
            </h2>
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-accent ring-2 ring-accent/20"
              aria-hidden="true"
            />
          </div>
          <p className="mt-0.5 truncate text-xs text-text-muted">
            {CHATBOT_IDENTITY.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {canClear && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear conversation"
            title="Clear conversation"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary focus-ring"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Richie's Assistant"
          title="Close"
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary focus-ring"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
