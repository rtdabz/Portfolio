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
import { CONTACT_CHANNELS } from "@/data/contact";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { INQUIRY_TYPE_OPTIONS } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import {
  getContactStepMetadata,
  FOLLOW_UP_TIMES,
  followUpDays,
  preferredTimeInput,
  type InquiryMode,
} from "@/lib/chatbot/contact-flow";
import {
  EMAIL_UNAVAILABLE,
  formatInquirySummaryText,
  formatPreferredTime,
} from "@/lib/chatbot/inquiry-submission";
import type { AppointmentRequestDraft } from "@/types/appointment";
import type { ContactFlowStep, ContactInquiryDraft } from "@/types/portfolio";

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

const CONTACT_EDITABLE_FIELDS: readonly {
  step: ContactFlowStep;
  label: string;
}[] = [
  { step: "collecting_name", label: "Name" },
  { step: "collecting_email", label: "Email" },
  { step: "collecting_inquiry_type", label: "Type" },
  { step: "collecting_subject", label: "Subject" },
  { step: "collecting_date", label: "Date & time" },
  { step: "collecting_message", label: "Message" },
] as const;

const APPOINTMENT_EDITABLE_FIELDS: readonly {
  step: ContactFlowStep;
  label: string;
}[] = [
  { step: "collecting_name", label: "Name" },
  { step: "collecting_email", label: "Email" },
  { step: "collecting_phone", label: "Phone" },
  { step: "collecting_inquiry_type", label: "Type" },
  { step: "collecting_purpose", label: "Purpose" },
  { step: "collecting_message", label: "Notes" },
] as const;

function InquiryEmailFallback({ draft }: { draft: ContactInquiryDraft }) {
  const email = CONTACT_CHANNELS.find((channel) => channel.href.startsWith("mailto:"));
  if (!email) return null;
  const subject = draft.subject || `Portfolio Inquiry: ${draft.inquiryType}`;
  const body = formatInquirySummaryText(draft);
  const href = `${email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <a
        href={href}
        className="rounded-lg bg-action px-3 py-2 font-semibold text-on-accent hover:bg-action-hover focus-ring"
      >
        Open email app
      </a>
      <span className="select-all text-text-secondary">{email.href.slice(7)}</span>
    </div>
  );
}

export function InquiryReviewCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    inquiryMode,
    inquiryDraft,
    appointmentDraft,
    inquiryValidationError,
    isSubmittingInquiry,
    isTyping,
    editContactField,
    confirmAndSendInquiry,
  } = usePortfolioChat();
  const [showEditChoices, setShowEditChoices] = useState(false);

  const isAppointment = inquiryMode === "appointment";
  const activeDraft = isAppointment ? appointmentDraft : inquiryDraft;
  const editableFields = isAppointment
    ? APPOINTMENT_EDITABLE_FIELDS
    : CONTACT_EDITABLE_FIELDS;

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
        {isAppointment ? "Meeting Request Summary" : "Inquiry Summary"}
      </p>

      <dl className="space-y-2.5 border-b border-border/80 pb-3.5">
        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">Full Name</dt>
          <dd className="mt-0.5 font-medium text-text-primary break-words">
            {activeDraft.fullName}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">
            Email Address
          </dt>
          <dd className="mt-0.5 font-medium text-text-primary break-all">
            {activeDraft.email}
          </dd>
        </div>

        {isAppointment && (
          <div>
            <dt className="text-[0.6875rem] font-medium text-text-muted">
              Contact Number
            </dt>
            <dd className="mt-0.5 font-medium text-text-primary break-words">
              {appointmentDraft.contactNumber}
            </dd>
          </div>
        )}

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">
            Inquiry Type
          </dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {activeDraft.inquiryType}
          </dd>
        </div>

        {isAppointment ? (
          <div>
            <dt className="text-[0.6875rem] font-medium text-text-muted">
              Meeting Purpose
            </dt>
            <dd className="mt-0.5 font-medium text-text-primary break-words">
              {appointmentDraft.meetingPurpose}
            </dd>
          </div>
        ) : (
          inquiryDraft.subject && (
            <div>
              <dt className="text-[0.6875rem] font-medium text-text-muted">Subject</dt>
              <dd className="mt-0.5 font-medium text-text-primary break-words">
                {inquiryDraft.subject}
              </dd>
            </div>
          )
        )}

        {!isAppointment && inquiryDraft.preferredAt && (
          <div>
            <dt className="text-[0.6875rem] font-medium text-text-muted">Preferred follow-up</dt>
            <dd className="mt-0.5 font-medium text-text-primary">
              {formatPreferredTime(inquiryDraft.preferredAt)}
            </dd>
          </div>
        )}

        <div>
          <dt className="text-[0.6875rem] font-medium text-text-muted">
            {isAppointment ? "Notes / Message" : "Message"}
          </dt>
          <dd className="mt-0.5 whitespace-pre-line leading-relaxed text-text-secondary break-words">
            {activeDraft.message}
          </dd>
        </div>
      </dl>

      {showEditChoices && (
        <div className="mt-3 space-y-2 border-b border-border/80 pb-3">
          <p className="text-[0.6875rem] font-medium text-text-muted">
            Choose a field to update:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {editableFields.map((field) => (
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
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-action bg-action px-3.5 py-2 text-xs font-semibold text-on-accent [box-shadow:var(--shadow-accent-btn)] transition-[background-color,border-color] duration-150 hover:bg-action-hover focus-ring"
        >
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {isSubmittingInquiry
              ? "Sending…"
              : isAppointment
                ? "Send Meeting Request"
                : "Confirm & Send"}
          </span>
        </button>
      </div>

      {inquiryValidationError && (
        <p role="alert" className="mt-3 text-xs font-medium text-accent-secondary">
          {inquiryValidationError}
        </p>
      )}
      {!isAppointment && inquiryValidationError === EMAIL_UNAVAILABLE && (
        <InquiryEmailFallback draft={inquiryDraft} />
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
  contactStep: ContactFlowStep,
  inquiryMode: InquiryMode,
  inquiryDraft: ContactInquiryDraft,
  appointmentDraft: AppointmentRequestDraft,
  meetingLocationDraft: string,
  pendingDate: string,
): string {
  const isAppointment = inquiryMode === "appointment";
  switch (contactStep) {
    case "collecting_name":
      return isAppointment ? appointmentDraft.fullName : inquiryDraft.fullName;
    case "collecting_email":
      return isAppointment ? appointmentDraft.email : inquiryDraft.email;
    case "collecting_phone":
      return appointmentDraft.contactNumber;
    case "collecting_subject":
      return inquiryDraft.subject;
    case "collecting_date":
      return pendingDate || inquiryDraft.preferredAt?.slice(0, 10) || "";
    case "collecting_time":
      return inquiryDraft.preferredAt?.slice(11, 16) ?? "";
    case "collecting_purpose":
      return appointmentDraft.meetingPurpose;
    case "collecting_message":
      return isAppointment ? appointmentDraft.message : inquiryDraft.message;
    case "scheduling_location":
      return meetingLocationDraft;
    default:
      return "";
  }
}

function getComposerStatusLabel(
  contactStep: ContactFlowStep,
  inquiryMode: InquiryMode,
): string {
  switch (contactStep) {
    case "reviewing":
      return inquiryMode === "appointment"
        ? "Reviewing Meeting Request"
        : "Reviewing Inquiry";
    case "sent":
      return "Inquiry Sent";
    case "appointment_pending":
      return "Pending Owner Approval";
    case "appointment_declined":
      return "Request Closed";
    case "appointment_cancelled":
      return "Appointment Cancelled";
    case "scheduling_mode":
      return "Step 1 · Session Type";
    case "scheduling_platform":
      return "Step 2 · Online Platform";
    case "scheduling_slot":
      return "Select Available Time";
    case "scheduling_location":
      return "Meeting Location";
    case "scheduling_location_confirm":
      return "Confirm Agreed Location";
    case "scheduling_review":
      return "Review Final Schedule";
    case "appointment_confirmed":
      return "Appointment Confirmed";
    case "rescheduling_slot":
      return "Reschedule Appointment";
    case "cancelling_confirm":
      return "Confirm Cancellation";
    default:
      return "Appointment";
  }
}

const SINGLE_LINE_STEPS = new Set<ContactFlowStep>([
  "collecting_name",
  "collecting_email",
  "collecting_phone",
  "collecting_subject",
  "collecting_purpose",
  "scheduling_location",
]);

const DONE_TERMINAL_STEPS = new Set<ContactFlowStep>([
  "sent",
  "appointment_pending",
  "appointment_declined",
  "appointment_cancelled",
  "appointment_confirmed",
]);

const SCHEDULING_FLOW_STEPS = new Set<ContactFlowStep>([
  "scheduling_mode",
  "scheduling_platform",
  "scheduling_slot",
  "scheduling_location",
  "scheduling_location_confirm",
  "scheduling_review",
  "rescheduling_slot",
  "cancelling_confirm",
]);

const pickerButton =
  "min-h-11 rounded-lg border border-border-control bg-surface px-1 py-2 text-xs font-medium text-text-primary transition-colors hover:border-border-accent hover:bg-surface-elevated focus-ring aria-pressed:border-accent aria-pressed:bg-accent-tint aria-pressed:text-accent-secondary disabled:pointer-events-none disabled:opacity-50";

function FollowUpPicker({
  day,
  selected,
  disabled,
  onChoose,
  error,
}: {
  day?: string;
  selected: string;
  disabled: boolean;
  onChoose: (value: string, skip?: boolean) => void;
  error: string | null;
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    const refresh = () => {
      window.clearTimeout(timer);
      setNow(new Date());
      timer = window.setTimeout(refresh, 60_000 - (Date.now() % 60_000));
    };
    timer = window.setTimeout(refresh, 60_000 - (Date.now() % 60_000));
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const days = followUpDays(now);
  const times = day ? FOLLOW_UP_TIMES.filter(({ value }) => {
    const start = preferredTimeInput(day, value);
    return start && Date.parse(start) > now.getTime();
  }) : [];
  const dateLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const chosenDay = day && new Date(day + "T12:00");

  return (
    <div className="@container space-y-2">
      <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
        <span>
          {chosenDay
            ? `${weekday.format(chosenDay)}, ${dateLabel.format(chosenDay)}`
            : "Next 10 days"}
          {" / "}{Intl.DateTimeFormat().resolvedOptions().timeZone}
        </span>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChoose("", true)}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-md border border-border px-3 hover:bg-surface-elevated focus-ring"
        >
          <SkipForward className="size-3" aria-hidden="true" />
          Skip
        </button>
      </div>
      <div
        role="group"
        aria-label={day ? "Preferred time" : "Preferred date"}
        className={`grid max-h-[min(36dvh,17rem)] gap-1.5 overflow-y-auto overscroll-contain p-1 ${day
          ? "grid-cols-3 @min-[350px]:grid-cols-4 @min-[450px]:grid-cols-5 @min-[760px]:grid-cols-9"
          : "grid-cols-5 @min-[650px]:grid-cols-10"}`}
      >
        {day ? times.map(({ value, label }) => (
          <button
            type="button"
            key={value}
            disabled={disabled}
            aria-pressed={selected === value}
            onClick={() => onChoose(value)}
            className={`${pickerButton} cursor-pointer tabular-nums`}
          >
            {label}
          </button>
        )) : days.map(({ value, date }) => (
          <button
            type="button"
            key={value}
            disabled={disabled}
            aria-pressed={selected === value}
            onClick={() => onChoose(value)}
            className={`${pickerButton} cursor-pointer`}
          >
            <span className="block text-[11px] text-text-secondary">{weekday.format(date)}</span>
            <span className="block font-semibold">{dateLabel.format(date)}</span>
          </button>
        ))}
        {day && !times.length && (
          <p className="col-span-full text-sm text-text-secondary" role="status">
            No times left for this date. Go back to choose another day.
          </p>
        )}
      </div>
      {error && <p role="alert" className="text-xs text-accent-secondary">{error}</p>}
    </div>
  );
}

export function ContactStepComposer() {
  const {
    contactStep,
    inquiryMode,
    inquiryDraft,
    pendingDate,
    appointmentDraft,
    meetingLocationDraft,
    editingSingleField,
  } = usePortfolioChat();
  const initialValue = getStepDraftValue(
    contactStep,
    inquiryMode,
    inquiryDraft,
    appointmentDraft,
    meetingLocationDraft,
    pendingDate,
  );
  const composerKey = `${inquiryMode}-${contactStep}-${editingSingleField ? "edit" : "flow"}`;

  return <ContactStepComposerInner key={composerKey} initialValue={initialValue} />;
}

function ContactStepComposerInner({ initialValue }: { initialValue: string }) {
  const {
    contactStep,
    inquiryMode,
    schedulingMode,
    editingSingleField,
    inquiryValidationError,
    isSubmittingInquiry,
    isSubmittingAppointmentAction,
    isTyping,
    cancelContactFlow,
    goToPreviousContactStep,
    submitContactStepInput,
    pendingDate,
    inquiryDraft,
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
      } else if (SINGLE_LINE_STEPS.has(contactStep)) {
        inputRef.current?.focus();
      }
    });

    return () => window.cancelAnimationFrame(timer);
  }, [contactStep]);

  const meta = getContactStepMetadata(contactStep, inquiryMode);
  const isBusy = isSubmittingInquiry || isSubmittingAppointmentAction;
  const isDate = contactStep === "collecting_date";
  const isTime = contactStep === "collecting_time";
  const inputTypes: Partial<Record<ContactFlowStep, string>> = {
    collecting_email: "email",
    collecting_phone: "tel",
  };
  const canGoBack =
    isDate ||
    isTime ||
    Boolean(editingSingleField) ||
    contactStep === "collecting_email" ||
    contactStep === "collecting_phone" ||
    contactStep === "collecting_inquiry_type" ||
    contactStep === "collecting_subject" ||
    contactStep === "collecting_purpose" ||
    contactStep === "collecting_message" ||
    contactStep === "scheduling_platform" ||
    contactStep === "scheduling_slot" ||
    contactStep === "scheduling_location" ||
    contactStep === "scheduling_location_confirm" ||
    (contactStep === "scheduling_review" && Boolean(schedulingMode)) ||
    contactStep === "rescheduling_slot" ||
    contactStep === "cancelling_confirm";

  const isDoneAction =
    DONE_TERMINAL_STEPS.has(contactStep) ||
    SCHEDULING_FLOW_STEPS.has(contactStep);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isTyping || isBusy) {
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
      if (isTyping || isBusy) {
        return;
      }
      const ok = submitContactStepInput(stepValue);
      if (ok) {
        setStepValue("");
      }
    }
  };

  const getInputPlaceholder = () => {
    switch (contactStep) {
      case "collecting_name":
        return "Enter your full name...";
      case "collecting_email":
        return "name@example.com";
      case "collecting_phone":
        return "+63 9XX XXX XXXX";
      case "collecting_purpose":
        return "Choose a suggestion above or type your purpose...";
      case "scheduling_location":
        return "e.g., BGC High Street Cafe, Makati CBD, or office address...";
      default:
        return "Subject (optional)...";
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
          ) : (
            <span className="text-accent-secondary">
              {getComposerStatusLabel(contactStep, inquiryMode)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {canGoBack && (
            <button
              type="button"
              disabled={isTyping || isBusy}
              onClick={goToPreviousContactStep}
              className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-medium text-text-secondary hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>{editingSingleField && !isTime ? "Review" : "Back"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={isDoneAction ? finishContactFlow : cancelContactFlow}
            disabled={isBusy}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-medium text-text-muted hover:text-text-primary focus-ring disabled:opacity-50"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            <span>
              {DONE_TERMINAL_STEPS.has(contactStep)
                ? "Done"
                : SCHEDULING_FLOW_STEPS.has(contactStep)
                  ? "Close"
                  : "Cancel"}
            </span>
          </button>
        </div>
      </div>

      {(isDate || isTime) && (
        <FollowUpPicker
          day={isTime ? pendingDate || inquiryDraft.preferredAt?.slice(0, 10) : undefined}
          selected={initialValue}
          disabled={isTyping || isBusy}
          onChoose={submitContactStepInput}
          error={inquiryValidationError}
        />
      )}
      {SINGLE_LINE_STEPS.has(contactStep) && (
        <form onSubmit={handleSubmit} noValidate className="space-y-1.5">
          <div className="flex items-center gap-2 rounded-xl border border-border-control bg-bg px-3 py-1.5 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-accent">
            <label htmlFor="contact-flow-input" className="sr-only">
              {meta?.label ?? getComposerStatusLabel(contactStep, inquiryMode)}
            </label>
            <input
              ref={inputRef}
              id="contact-flow-input"
              type={inputTypes[contactStep] ?? "text"}
              autoComplete={
                contactStep === "collecting_name"
                  ? "name"
                  : contactStep === "collecting_email"
                    ? "email"
                    : contactStep === "collecting_phone"
                      ? "tel"
                      : "off"
              }
              value={stepValue}
              onChange={(event) => {
                setStepValue(event.target.value);
                if (inquiryValidationError) {
                  clearValidationError();
                }
              }}
              placeholder={getInputPlaceholder()}
              className="min-w-0 flex-1 bg-transparent py-1 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
            />

            {contactStep === "collecting_subject" && (
              <button
                type="button"
                disabled={isTyping || isBusy}
                onClick={() => submitContactStepInput("", true)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary hover:border-border-accent hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
              >
                <SkipForward className="h-3 w-3" aria-hidden="true" />
                <span>Skip</span>
              </button>
            )}

            <button
              type="submit"
              disabled={isTyping || isBusy}
              aria-label="Submit step"
              title="Continue"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-action bg-action text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-50"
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
          <div className="flex items-end gap-2 rounded-xl border border-border-control bg-bg px-3 py-2 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-accent">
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
              placeholder={
                inquiryMode === "appointment"
                  ? "Share any agenda details or context for Richie..."
                  : "Write your message for Richie..."
              }
              className="max-h-28 min-h-[44px] flex-1 resize-none bg-transparent text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none"
            />

            <button
              type="submit"
              disabled={isTyping || isBusy}
              aria-label="Review details"
              title="Continue to review"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-action bg-action text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-50"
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

      {contactStep === "reviewing" && !isBusy && (
        <p className="text-xs text-text-muted">
          Use Edit Details or{" "}
          {inquiryMode === "appointment"
            ? "Send Meeting Request"
            : "Confirm & Send"}{" "}
          on the summary above.
        </p>
      )}

      {(contactStep === "scheduling_mode" ||
        contactStep === "scheduling_platform") && (
        <p className="text-xs text-text-muted">
          Select an option from the cards above to continue scheduling.
        </p>
      )}

      {(contactStep === "scheduling_slot" ||
        contactStep === "rescheduling_slot") && (
        <p className="text-xs text-text-muted">
          Pick an open date and time slot above from Google Calendar.
        </p>
      )}

      {contactStep === "scheduling_location_confirm" && (
        <p className="text-xs text-text-muted">
          Confirm the proposed location above before reviewing your booking.
        </p>
      )}

      {contactStep === "scheduling_review" && !isBusy && (
        <p className="text-xs text-text-muted">
          Review your session details above and click Confirm Appointment.
        </p>
      )}
    </div>
  );
}
