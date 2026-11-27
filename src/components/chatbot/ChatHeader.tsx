"use client";

import { Compass, RotateCcw, X } from "lucide-react";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";

interface ChatHeaderProps {
  canClear: boolean;
  onClear: () => void;
  onClose: () => void;
}

export function ChatHeader({ canClear, onClear, onClose }: ChatHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-accent/60 bg-accent/10 text-accent-secondary">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm font-semibold tracking-[-0.01em] text-text-primary">
              {CHATBOT_IDENTITY.name}
            </h2>
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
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
