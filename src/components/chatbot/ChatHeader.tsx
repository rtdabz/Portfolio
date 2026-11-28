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
          alt={CHATBOT_IDENTITY.name}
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
          <p className="truncate text-xs text-text-muted">
            {CHATBOT_IDENTITY.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onClear}
          disabled={!canClear}
          aria-label="Clear conversation"
          title="Clear conversation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-text-muted transition-[color,background-color,border-color] duration-150 hover:border-border hover:bg-surface-elevated hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-35"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Richie's Assistant"
          title="Close"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-text-muted transition-[color,background-color,border-color] duration-150 hover:border-border hover:bg-surface-elevated hover:text-text-primary focus-ring"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
