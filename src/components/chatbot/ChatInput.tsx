"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { ArrowUp } from "lucide-react";
import { CHATBOT_IDENTITY } from "@/data/chatbot-knowledge";

interface ChatInputProps {
  onSend: (message: string) => void;
  busy?: boolean;
  disabled?: boolean;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

export function ChatInput({
  onSend,
  busy = false,
  disabled = false,
  inputRef,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const localRef = useRef<HTMLTextAreaElement>(null);
  const textareaRef = inputRef ?? localRef;

  const canSend = value.trim().length > 0 && !disabled && !busy;

  const resizeTextarea = (element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 112)}px`;
  };

  const submitMessage = () => {
    const trimmed = value.trim();
    if (!canSend) {
      return;
    }
    onSend(trimmed);
    setValue("");
    const activeTextarea = textareaRef.current;
    if (activeTextarea) {
      activeTextarea.style.height = "auto";
      activeTextarea.focus({ preventScroll: true });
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
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submitMessage();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-5"
    >
      <div className="flex items-end gap-2 rounded-2xl border border-border-control bg-surface p-2 pl-4 transition-[border-color,box-shadow] duration-200 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-accent">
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
          className="max-h-28 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-1.5 text-base leading-6 text-text-primary placeholder:text-text-muted focus:outline-none sm:text-sm sm:leading-6"
        />

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          title="Send message"
          className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-action text-on-accent transition-[color,background-color,scale] duration-150 hover:bg-action-hover motion-safe:active:scale-95 focus-ring disabled:pointer-events-none disabled:bg-surface-elevated disabled:text-text-muted"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
