"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Check,
  Copy,
  Pencil,
  SendHorizontal,
  SkipForward,
  X,
} from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { INQUIRY_TYPE_OPTIONS } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import { CONTACT_STEP_METADATA } from "@/lib/chatbot/contact-flow";
import { formatInquirySummaryText } from "@/lib/chatbot/inquiry-submission";
import type { ContactFlowStep } from "@/types/portfolio";

export function InquiryTypeChips() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isTyping, selectInquiryType } = usePortfolioChat();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.22,
        ease: MOTION_EASING,
      }}
      className="flex flex-wrap gap-2 pt-1"
      role="group"
      aria-label="Select inquiry type"
    >
      {INQUIRY_TYPE_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          disabled={isTyping}
          onClick={() => selectInquiryType(option)}
          className="cursor-pointer rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-primary transition-[color,background-color,border-color,opacity] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-accent-secondary focus-ring disabled:pointer-events-none disabled:opacity-50"
        >
          {option}
        </button>
      ))}
    </motion.div>
  );
}

const EDITABLE_FIELDS: readonly { step: ContactFlowStep; label: string }[] = [
  { step: "collecting_name", label: "Name" },
  { step: "collecting_email", label: "Email" },
  { step: "collecting_inquiry_type", label: "Type" },
  { step: "collecting_subject", label: "Subject" },
  { step: "collecting_message", label: "Message" },
] as const;

export function InquiryReviewCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    inquiryDraft,
    inquiryValidationError,
    isSubmittingInquiry,
    isTyping,
    editContactField,
    confirmAndSendInquiry,
  } = usePortfolioChat();
  const [showEditChoices, setShowEditChoices] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-border bg-surface p-4 text-xs [box-shadow:var(--shadow-surface-header)]"
    >
      <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-accent-secondary">
        Inquiry Summary
      </p>

      <dl className="space-y-2.5 border-b border-border/80 pb-3.5">
        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">Full Name</dt>
          <dd className="mt-0.5 font-medium text-text-primary break-words">
            {inquiryDraft.fullName}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">
            Email Address
          </dt>
          <dd className="mt-0.5 font-medium text-text-primary break-all">
            {inquiryDraft.email}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">
            Inquiry Type
          </dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {inquiryDraft.inquiryType}
          </dd>
        </div>

        {inquiryDraft.subject && (
          <div>
            <dt className="text-[0.6875rem] font-medium text-text-muted">Subject</dt>
            <dd className="mt-0.5 font-medium text-text-primary break-words">
              {inquiryDraft.subject}
            </dd>
          </div>
        )}

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">Message</dt>
          <dd className="mt-0.5 whitespace-pre-line leading-relaxed text-text-secondary break-words">
            {inquiryDraft.message}
          </dd>
        </div>
      </dl>

      {showEditChoices && (
        <div className="mt-3 space-y-2 border-b border-border/80 pb-3">
          <p className="text-[0.6875rem] font-medium text-text-muted">
            Choose a field to update:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {EDITABLE_FIELDS.map((field) => (
              <button
                key={field.step}
                type="button"
                onClick={() => editContactField(field.step)}
                disabled={isSubmittingInquiry || isTyping}
                className="cursor-pointer rounded-md border border-border bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary transition-[color,border-color,background-color] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-text-primary focus-ring"
              >
                {field.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowEditChoices((prev) => !prev)}
          aria-expanded={showEditChoices}
          disabled={isSubmittingInquiry || isTyping}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg-secondary px-3 py-2 text-xs font-medium text-text-primary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring"
        >
          <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Edit Details</span>
        </button>

        <button
          type="button"
          onClick={confirmAndSendInquiry}
          disabled={isSubmittingInquiry || isTyping}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-accent bg-accent px-3.5 py-2 text-xs font-semibold text-on-accent [box-shadow:var(--shadow-accent-btn)] transition-[background-color,border-color] duration-150 hover:bg-accent/90 focus-ring"
        >
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{isSubmittingInquiry ? "Sending…" : "Confirm & Send"}</span>
        </button>
      </div>

      {inquiryValidationError && (
        <p role="alert" className="mt-3 text-xs font-medium text-accent-secondary">
          {inquiryValidationError}
        </p>
      )}
    </motion.div>
  );
}

export function SentInquiryCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { inquiryDraft, finishContactFlow } = usePortfolioChat();
  const [copied, setCopied] = useState(false);
  const summary = formatInquirySummaryText(inquiryDraft);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-border-accent/50 bg-surface p-4 text-xs [box-shadow:var(--shadow-card-accent-inset)]"
    >
      <p className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-accent-secondary">
        Inquiry Sent
      </p>

      <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-bg p-3 font-sans text-xs leading-relaxed text-text-secondary">
        {summary}
      </pre>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg-secondary px-3 py-2 text-xs font-medium text-text-primary transition-[color,background-color,border-color] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{copied ? "Copied Details" : "Copy Inquiry"}</span>
        </button>

        <button
          type="button"
          onClick={finishContactFlow}
          className="ml-auto cursor-pointer text-xs font-medium text-accent-secondary hover:text-text-primary focus-ring"
        >
          Return to Chat
        </button>
      </div>
    </motion.div>
  );
}

function getStepDraftValue(
  contactStep: ReturnType<typeof usePortfolioChat>["contactStep"],
  inquiryDraft: ReturnType<typeof usePortfolioChat>["inquiryDraft"],
): string {
  switch (contactStep) {
    case "collecting_name":
      return inquiryDraft.fullName;
    case "collecting_email":
      return inquiryDraft.email;
    case "collecting_subject":
      return inquiryDraft.subject;
    case "collecting_message":
      return inquiryDraft.message;
    default:
      return "";
  }
}

export function ContactStepComposer() {
  const { contactStep, inquiryDraft, editingSingleField } = usePortfolioChat();
  const initialValue = getStepDraftValue(contactStep, inquiryDraft);
  const composerKey = `${contactStep}-${editingSingleField ? "edit" : "flow"}`;

  return <ContactStepComposerInner key={composerKey} initialValue={initialValue} />;
}

function ContactStepComposerInner({ initialValue }: { initialValue: string }) {
  const {
    contactStep,
    editingSingleField,
    inquiryValidationError,
    isSubmittingInquiry,
    isTyping,
    cancelContactFlow,
    goToPreviousContactStep,
    submitContactStepInput,
    skipInquirySubject,
    finishContactFlow,
    clearValidationError,
  } = usePortfolioChat();

  const [stepValue, setStepValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timer = window.requestAnimationFrame(() => {
      if (contactStep === "collecting_message") {
        textareaRef.current?.focus();
      } else if (
        contactStep === "collecting_name" ||
        contactStep === "collecting_email" ||
        contactStep === "collecting_subject"
      ) {
        inputRef.current?.focus();
      }
    });

    return () => window.cancelAnimationFrame(timer);
  }, [contactStep]);

  const meta = CONTACT_STEP_METADATA[contactStep];
  const canGoBack =
    Boolean(editingSingleField) ||
    contactStep === "collecting_email" ||
    contactStep === "collecting_inquiry_type" ||
    contactStep === "collecting_subject" ||
    contactStep === "collecting_message";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isTyping) {
      return;
    }
    const ok = submitContactStepInput(stepValue);
    if (ok) {
      setStepValue("");
    }
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (isTyping) {
        return;
      }
      const ok = submitContactStepInput(stepValue);
      if (ok) {
        setStepValue("");
      }
    }
  };

  return (
    <div className="shrink-0 border-t border-border bg-bg-secondary px-3.5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {/* Step Header & Controls */}
      <div className="mb-2 flex items-center justify-between gap-2 text-[0.6875rem]">
        <div className="flex items-center gap-2 font-medium text-text-muted">
          {meta ? (
            <span>
              Step {meta.stepNumber} of {meta.totalSteps} &middot;{" "}
              <span className="text-accent-secondary">{meta.label}</span>
            </span>
          ) : contactStep === "reviewing" ? (
            <span className="text-accent-secondary">Reviewing Inquiry</span>
          ) : (
            <span className="text-accent-secondary">Inquiry Sent</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {canGoBack && (
            <button
              type="button"
              disabled={isTyping || isSubmittingInquiry}
              onClick={goToPreviousContactStep}
              className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-medium text-text-secondary hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>{editingSingleField ? "Review" : "Back"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={
              contactStep === "sent"
                ? finishContactFlow
                : cancelContactFlow
            }
            disabled={isSubmittingInquiry}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-medium text-text-muted hover:text-text-primary focus-ring disabled:opacity-50"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            <span>{contactStep === "sent" ? "Done" : "Cancel"}</span>
          </button>
        </div>
      </div>

      {/* Step-Specific Input Control */}
      {(contactStep === "collecting_name" ||
        contactStep === "collecting_email" ||
        contactStep === "collecting_subject") && (
        <form onSubmit={handleSubmit} noValidate className="space-y-1.5">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-bg px-3 py-1.5 focus-within:border-accent/70">
            <label htmlFor="contact-flow-input" className="sr-only">
              {meta?.label ?? "Contact field"}
            </label>
            <input
              ref={inputRef}
              id="contact-flow-input"
              type={contactStep === "collecting_email" ? "email" : "text"}
              autoComplete={
                contactStep === "collecting_name"
                  ? "name"
                  : contactStep === "collecting_email"
                    ? "email"
                    : "off"
              }
              value={stepValue}
              onChange={(event) => {
                setStepValue(event.target.value);
                if (inquiryValidationError) {
                  clearValidationError();
                }
              }}
              placeholder={
                contactStep === "collecting_name"
                  ? "Enter your full name..."
                  : contactStep === "collecting_email"
                    ? "name@example.com"
                    : "Subject (optional)..."
              }
              className="min-w-0 flex-1 bg-transparent py-1 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
            />

            {contactStep === "collecting_subject" && (
              <button
                type="button"
                disabled={isTyping}
                onClick={skipInquirySubject}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary hover:border-border-accent hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
              >
                <SkipForward className="h-3 w-3" aria-hidden="true" />
                <span>Skip</span>
              </button>
            )}

            <button
              type="submit"
              disabled={isTyping}
              aria-label="Submit step"
              title="Continue"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-accent bg-accent text-on-accent transition-colors duration-150 hover:bg-accent/90 focus-ring disabled:pointer-events-none disabled:opacity-50"
            >
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {inquiryValidationError && (
            <p role="alert" className="text-xs font-medium text-accent-secondary">
              {inquiryValidationError}
            </p>
          )}
        </form>
      )}

      {contactStep === "collecting_message" && (
        <form onSubmit={handleSubmit} noValidate className="space-y-1.5">
          <div className="flex items-end gap-2 rounded-xl border border-border bg-bg px-3 py-2 focus-within:border-accent/70">
            <label htmlFor="contact-flow-message" className="sr-only">
              Inquiry message
            </label>
            <textarea
              ref={textareaRef}
              id="contact-flow-message"
              rows={2}
              value={stepValue}
              onChange={(event) => {
                setStepValue(event.target.value);
                if (inquiryValidationError) {
                  clearValidationError();
                }
              }}
              onKeyDown={handleTextareaKeyDown}
              placeholder="Write your message for Richie..."
              className="max-h-28 min-h-[44px] flex-1 resize-none bg-transparent text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none"
            />

            <button
              type="submit"
              disabled={isTyping}
              aria-label="Review inquiry"
              title="Continue to review"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-accent bg-accent text-on-accent transition-colors duration-150 hover:bg-accent/90 focus-ring disabled:pointer-events-none disabled:opacity-50"
            >
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {inquiryValidationError ? (
            <p role="alert" className="text-xs font-medium text-accent-secondary">
              {inquiryValidationError}
            </p>
          ) : (
            <p className="text-[0.6875rem] text-text-muted">
              Press Enter to continue or Shift+Enter for a new line.
            </p>
          )}
        </form>
      )}

      {contactStep === "collecting_inquiry_type" && (
        <p className="text-xs text-text-muted">
          Select one of the inquiry type options above to continue.
        </p>
      )}

      {contactStep === "reviewing" && !isSubmittingInquiry && (
        <p className="text-xs text-text-muted">
          Use Edit Details or Confirm &amp; Send on the summary above.
        </p>
      )}
    </div>
  );
}
