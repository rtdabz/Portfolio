"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { SendHorizontal } from "lucide-react";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

export function ChatInput({
  onSend,
  disabled = false,
  inputRef,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const localRef = useRef<HTMLTextAreaElement>(null);
  const textareaRef = inputRef ?? localRef;

  const canSend = value.trim().length > 0 && !disabled;

  const resizeTextarea = (element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 112)}px`;
  };

  const submitMessage = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) {
      return;
    }
    onSend(trimmed);
    setValue("");
    const activeTextarea = textareaRef.current;
    if (activeTextarea) {
      activeTextarea.style.height = "auto";
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitMessage();
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(event.target.value);
    resizeTextarea(event.currentTarget);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 border-t border-border bg-bg-secondary px-3.5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-end gap-2 rounded-xl border border-border bg-bg px-3 py-2 transition-colors duration-150 focus-within:border-accent/70">
        <label htmlFor="portfolio-assistant-input" className="sr-only">
          {CHATBOT_IDENTITY.inputPlaceholder}
        </label>
        <textarea
          ref={textareaRef}
          id="portfolio-assistant-input"
          rows={1}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={CHATBOT_IDENTITY.inputPlaceholder}
          className="max-h-28 min-h-[24px] flex-1 resize-none bg-transparent py-0.5 text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none"
        />

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          title="Send message"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent bg-accent text-text-primary transition-[color,background-color,border-color,opacity] duration-150 hover:bg-accent/90 focus-ring disabled:pointer-events-none disabled:border-border disabled:bg-surface disabled:text-text-muted disabled:opacity-50"
        >
          <SendHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
