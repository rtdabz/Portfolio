"use client";

import { Skeleton } from "@/components/ui/Skeleton";
import { useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  Calendar,
  CalendarX,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Laptop,
  MapPin,
  RefreshCw,
  Users,
  Video,
} from "lucide-react";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { MOTION_EASING } from "@/lib/animations";
import {
  formatClientAppointmentSlot,
  MEETING_PURPOSE_SUGGESTIONS,
} from "@/lib/chatbot/appointment-client";
import type { AvailableTimeSlot } from "@/types/appointment";

export function MeetingPurposeChips() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isTyping, selectMeetingPurpose } = usePortfolioChat();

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
      aria-label="Suggested meeting purposes"
    >
      {MEETING_PURPOSE_SUGGESTIONS.map((purpose) => (
        <button
          key={purpose}
          type="button"
          disabled={isTyping}
          onClick={() => selectMeetingPurpose(purpose)}
          className="cursor-pointer rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-primary transition-[color,background-color,border-color,opacity] duration-150 hover:border-border-accent hover:bg-surface-elevated hover:text-accent-secondary focus-ring disabled:pointer-events-none disabled:opacity-50"
        >
          {purpose}
        </button>
      ))}
    </motion.div>
  );
}

export function PendingAppointmentCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    appointmentSession,
    schedulingError,
    isSubmittingAppointmentAction,
    refreshAppointmentStatus,
    finishContactFlow,
  } = usePortfolioChat();

  if (!appointmentSession) {
    return null;
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-accent/40 bg-surface p-4 text-xs [box-shadow:var(--shadow-surface-header)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-accent-secondary">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pending Approval</span>
        </span>
        <span className="text-[0.6875rem] text-text-muted">
          Awaiting Richie&apos;s response
        </span>
      </div>

      <dl className="mt-3 space-y-2 border-y border-border/80 py-3">
        <div>
          <dt className="text-[0.6875rem] text-text-muted">Requester</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.visitorName} ({appointmentSession.visitorEmail})
          </dd>
        </div>
        <div>
          <dt className="text-[0.6875rem] text-text-muted">Purpose</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.meetingPurpose}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-[0.75rem] leading-relaxed text-text-secondary">
        An approval email with Accept and Decline actions was sent to Richie. Once
        accepted, you&apos;ll receive a scheduling email link — or check live status
        below.
      </p>

      {schedulingError && (
        <p role="alert" className="mt-2 text-xs font-medium text-accent-secondary">
          {schedulingError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isSubmittingAppointmentAction}
          onClick={() => {
            void refreshAppointmentStatus();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-action bg-action px-3 py-1.5 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-60"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isSubmittingAppointmentAction ? "motion-safe:animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>
            {isSubmittingAppointmentAction ? "Checking..." : "Check Approval Status"}
          </span>
        </button>

        <button
          type="button"
          onClick={finishContactFlow}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring"
        >
          <span>Done</span>
        </button>
      </div>
    </motion.div>
  );
}

export function AppointmentClosedCard({
  variant,
}: {
  variant: "declined" | "cancelled";
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const { appointmentSession, finishContactFlow, startAppointmentFlow } =
    usePortfolioChat();

  const isDeclined = variant === "declined";

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-border bg-surface p-4 text-xs"
    >
      <div className="flex items-center gap-2 text-text-primary">
        <CalendarX className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
        <p className="font-semibold">
          {isDeclined ? "Appointment Request Closed" : "Appointment Cancelled"}
        </p>
      </div>

      {appointmentSession && (
        <p className="mt-2 leading-relaxed text-text-secondary">
          {isDeclined
            ? `Your request regarding "${appointmentSession.meetingPurpose}" was declined by Richie.`
            : `Your appointment regarding "${appointmentSession.meetingPurpose}" has been cancelled and removed from Google Calendar.`}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={startAppointmentFlow}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-primary transition-colors duration-150 hover:border-border-accent hover:text-accent-secondary focus-ring"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Request Another Meeting</span>
        </button>

        <button
          type="button"
          onClick={finishContactFlow}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring"
        >
          <span>Back to Chat</span>
        </button>
      </div>
    </motion.div>
  );
}

export function MeetingModeChips() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isTyping, selectMeetingMode } = usePortfolioChat();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.22,
        ease: MOTION_EASING,
      }}
      className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2"
      role="group"
      aria-label="Choose meeting type"
    >
      <button
        type="button"
        disabled={isTyping}
        onClick={() => selectMeetingMode("online")}
        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-bg p-3 text-left transition-[color,background-color,border-color,opacity] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <Video className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>
          <span className="block text-xs font-semibold text-text-primary">
            Online Session
          </span>
          <span className="mt-0.5 block text-[0.6875rem] text-text-muted">
            Google Meet or another video platform
          </span>
        </span>
      </button>

      <button
        type="button"
        disabled={isTyping}
        onClick={() => selectMeetingMode("face_to_face")}
        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-bg p-3 text-left transition-[color,background-color,border-color,opacity] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>
          <span className="block text-xs font-semibold text-text-primary">
            Face-to-Face Session
          </span>
          <span className="mt-0.5 block text-[0.6875rem] text-text-muted">
            In-person meeting at an agreed location
          </span>
        </span>
      </button>
    </motion.div>
  );
}

export function OnlinePlatformChips() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isTyping, selectOnlinePlatform } = usePortfolioChat();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.22,
        ease: MOTION_EASING,
      }}
      className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2"
      role="group"
      aria-label="Choose online meeting platform"
    >
      <button
        type="button"
        disabled={isTyping}
        onClick={() => selectOnlinePlatform("google_meet")}
        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-accent/45 bg-accent/10 p-3 text-left transition-[color,background-color,border-color,opacity] duration-150 hover:border-accent-secondary hover:bg-accent/15 focus-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <Video className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>
          <span className="block text-xs font-semibold text-text-primary">
            Google Meet
          </span>
          <span className="mt-0.5 block text-[0.6875rem] text-text-muted">
            Auto-generates meeting link on booking
          </span>
        </span>
      </button>

      <button
        type="button"
        disabled={isTyping}
        onClick={() => selectOnlinePlatform("other")}
        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-bg p-3 text-left transition-[color,background-color,border-color,opacity] duration-150 hover:border-border-accent hover:bg-surface-elevated focus-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" aria-hidden="true" />
        <span>
          <span className="block text-xs font-semibold text-text-primary">
            Another Online Platform
          </span>
          <span className="mt-0.5 block text-[0.6875rem] text-text-muted">
            Coordinate link after booking
          </span>
        </span>
      </button>
    </motion.div>
  );
}

export function AvailabilitySlotPicker({
  mode,
}: {
  mode: "schedule" | "reschedule";
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    availability,
    isLoadingAvailability,
    isSubmittingAppointmentAction,
    isTyping,
    schedulingError,
    selectedSlot,
    loadAvailability,
    selectTimeSlot,
    confirmRescheduleSlot,
  } = usePortfolioChat();

  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [pendingRescheduleSlot, setPendingRescheduleSlot] =
    useState<AvailableTimeSlot | null>(null);

  const days = availability?.days ?? [];
  const activeDay =
    days.find((day) => day.date === selectedDateKey) ?? days[0] ?? null;

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-border bg-surface p-3.5 text-xs [box-shadow:var(--shadow-surface-header)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
          <span className="font-semibold text-text-primary">
            {mode === "reschedule" ? "Select New Time Slot" : "Available Time Slots"}
          </span>
        </div>

        <button
          type="button"
          disabled={isLoadingAvailability || isSubmittingAppointmentAction}
          onClick={() => {
            void loadAvailability();
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[0.6875rem] font-medium text-text-secondary hover:bg-bg hover:text-text-primary focus-ring disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3 w-3 ${isLoadingAvailability ? "motion-safe:animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>Refresh</span>
        </button>
      </div>

      {isLoadingAvailability ? (
        <div role="status" className="grid grid-cols-2 gap-2 py-4">
          <span className="sr-only">Checking calendar availability</span>
          {[1, 2, 3, 4].map(slot => <Skeleton key={slot} className="h-10 rounded-lg" />)}
        </div>
      ) : !availability ? (
        <div className="py-4 text-center text-text-muted">
          <p>Could not load calendar availability yet.</p>
          <button
            type="button"
            onClick={() => {
              void loadAvailability();
            }}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-bg px-3 py-1.5 font-medium text-text-primary hover:border-border-accent focus-ring"
          >
            Load Availability
          </button>
        </div>
      ) : !availability.configured ? (
        <div className="mt-3 rounded-lg border border-border bg-bg p-3 text-text-secondary">
          <div className="flex items-start gap-2">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-text-primary">
                Calendar integration needs configuration
              </p>
              <p className="mt-1 leading-relaxed text-text-muted">
                {availability.error ??
                  "Google Calendar credentials are not configured on the server yet."}
              </p>
            </div>
          </div>
        </div>
      ) : days.length === 0 ? (
        <div className="py-4 text-center text-text-secondary">
          <p>
            No open slots are available in the current booking window (
            {availability.timezone}). Please check back soon.
          </p>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="flex items-center justify-between text-[0.6875rem] text-text-muted">
            <span>Timezone: {availability.timezone}</span>
            <span>{availability.slotMinutes} min session</span>
          </div>

          {/* Date Tabs */}
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Available dates"
          >
            {days.map((day) => {
              const isSelected = activeDay?.date === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedDateKey(day.date);
                    setPendingRescheduleSlot(null);
                  }}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-medium transition-colors duration-150 focus-ring ${
                    isSelected
                      ? "border-accent bg-accent/10 text-accent underline decoration-2 underline-offset-4"
                      : "border-border bg-bg text-text-secondary hover:border-border-accent hover:text-text-primary"
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>

          {/* Time Slots */}
          {activeDay && (
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {activeDay.slots.map((slot) => {
                const chosen =
                  mode === "reschedule"
                    ? pendingRescheduleSlot?.startIso === slot.startIso
                    : selectedSlot?.startIso === slot.startIso;

                return (
                  <button
                    key={slot.startIso}
                    type="button"
                    aria-pressed={chosen}
                    disabled={isTyping || isSubmittingAppointmentAction}
                    onClick={() => {
                      if (mode === "reschedule") {
                        setPendingRescheduleSlot(slot);
                      } else {
                        selectTimeSlot(slot);
                      }
                    }}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 text-center text-[0.6875rem] font-medium transition-colors duration-150 focus-ring disabled:pointer-events-none disabled:opacity-50 ${
                      chosen
                        ? "border-action bg-action text-on-accent underline decoration-2 underline-offset-4 hover:bg-action-hover"
                        : "border-border bg-bg text-text-primary hover:border-border-accent hover:bg-surface-elevated"
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          )}

          {mode === "reschedule" && pendingRescheduleSlot && (
            <div className="border-t border-border/80 pt-3">
              <p className="mb-2 text-[0.6875rem] text-text-secondary">
                New time:{" "}
                <strong className="text-text-primary">
                  {formatClientAppointmentSlot(
                    pendingRescheduleSlot.startIso,
                    pendingRescheduleSlot.endIso,
                    availability.timezone,
                  )}
                </strong>
              </p>
              <button
                type="button"
                disabled={isSubmittingAppointmentAction}
                onClick={() => confirmRescheduleSlot(pendingRescheduleSlot)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-action bg-action px-3 py-2 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-60"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isSubmittingAppointmentAction
                    ? "Rescheduling..."
                    : "Confirm Rescheduled Time"}
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {schedulingError && (
        <p role="alert" className="mt-2.5 text-xs font-medium text-accent-secondary">
          {schedulingError}
        </p>
      )}
    </motion.div>
  );
}

export function LocationAgreementCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    meetingLocationDraft,
    selectedSlot,
    availability,
    isTyping,
    confirmAgreedLocation,
    goToSchedulingStep,
  } = usePortfolioChat();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-accent/40 bg-surface p-4 text-xs [box-shadow:var(--shadow-surface-header)]"
    >
      <div className="flex items-start gap-2">
        <MapPin
          className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary"
          aria-hidden="true"
        />
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-accent-secondary">
            Confirm Meeting Location
          </p>
          <p className="mt-1 font-medium text-text-primary break-words">
            {meetingLocationDraft}
          </p>
          {selectedSlot && (
            <p className="mt-1 text-[0.6875rem] text-text-muted">
              {formatClientAppointmentSlot(
                selectedSlot.startIso,
                selectedSlot.endIso,
                availability?.timezone,
              )}
            </p>
          )}
        </div>
      </div>

      <p className="mt-3 text-[0.75rem] leading-relaxed text-text-secondary">
        Please confirm that this agreed location works for your face-to-face session
        before booking.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isTyping}
          onClick={() => confirmAgreedLocation(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-action bg-action px-3 py-1.5 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-50"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Confirm Location</span>
        </button>

        <button
          type="button"
          disabled={isTyping}
          onClick={() => goToSchedulingStep("scheduling_location")}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
        >
          <span>Change Location</span>
        </button>
      </div>
    </motion.div>
  );
}

export function SchedulingReviewCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    appointmentSession,
    schedulingMode,
    schedulingPlatform,
    selectedSlot,
    availability,
    meetingLocationDraft,
    locationConfirmed,
    schedulingError,
    isSubmittingAppointmentAction,
    isTyping,
    goToSchedulingStep,
    confirmAppointmentBooking,
  } = usePortfolioChat();

  if (!appointmentSession || !selectedSlot || !schedulingMode) {
    return null;
  }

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
        Final Appointment Review
      </p>

      <dl className="space-y-2.5 border-b border-border/80 pb-3.5">
        <div>
          <dt className="text-[0.6875rem] text-text-muted">Visitor</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.visitorName} ({appointmentSession.visitorEmail})
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Purpose</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.meetingPurpose}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Session Format</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {schedulingMode === "online"
              ? `Online Session (${schedulingPlatform === "other" ? "Another Online Platform" : "Google Meet"})`
              : "Face-to-Face Session"}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Date &amp; Time</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {formatClientAppointmentSlot(
              selectedSlot.startIso,
              selectedSlot.endIso,
              availability?.timezone,
            )}
          </dd>
        </div>

        {schedulingMode === "face_to_face" ? (
          <div>
            <dt className="text-[0.6875rem] text-text-muted">
              Meeting Location{" "}
              {locationConfirmed ? "(Confirmed)" : "(Confirmation Required)"}
            </dt>
            <dd className="mt-0.5 font-medium text-text-primary break-words">
              {meetingLocationDraft}
            </dd>
          </div>
        ) : (
          <div>
            <dt className="text-[0.6875rem] text-text-muted">Meeting Link</dt>
            <dd className="mt-0.5 text-text-secondary">
              {schedulingPlatform === "other"
                ? "Custom online platform link will be coordinated via email."
                : "A Google Meet link will be generated automatically upon confirmation."}
            </dd>
          </div>
        )}
      </dl>

      {schedulingError && (
        <p role="alert" className="mt-3 text-xs font-medium text-accent-secondary">
          {schedulingError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={isTyping || isSubmittingAppointmentAction}
          onClick={() => goToSchedulingStep("scheduling_slot")}
          className="cursor-pointer rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:opacity-50"
        >
          Change Time
        </button>

        <button
          type="button"
          disabled={isTyping || isSubmittingAppointmentAction}
          onClick={() => goToSchedulingStep("scheduling_mode")}
          className="cursor-pointer rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:opacity-50"
        >
          Change Format
        </button>

        {schedulingMode === "face_to_face" && (
          <button
            type="button"
            disabled={isTyping || isSubmittingAppointmentAction}
            onClick={() => goToSchedulingStep("scheduling_location")}
            className="cursor-pointer rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:opacity-50"
          >
            Edit Location
          </button>
        )}
      </div>

      <button
        type="button"
        disabled={
          isTyping ||
          isSubmittingAppointmentAction ||
          (schedulingMode === "face_to_face" && !locationConfirmed)
        }
        onClick={() => {
          void confirmAppointmentBooking();
        }}
        className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-action bg-action px-3 py-2 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:pointer-events-none disabled:opacity-60"
      >
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          {isSubmittingAppointmentAction
            ? "Creating Calendar Booking..."
            : "Confirm Appointment"}
        </span>
      </button>
    </motion.div>
  );
}

export function ConfirmedAppointmentCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    appointmentSession,
    schedulingError,
    isTyping,
    startReschedule,
    startCancelAppointment,
    finishContactFlow,
  } = usePortfolioChat();

  if (!appointmentSession) {
    return null;
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-accent/45 bg-surface p-4 text-xs [box-shadow:var(--shadow-surface-header)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-accent-secondary">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Appointment Confirmed</span>
        </span>
        {appointmentSession.rescheduleCount > 0 && (
          <span className="text-[0.6875rem] text-text-muted">
            Rescheduled ({appointmentSession.rescheduleCount})
          </span>
        )}
      </div>

      <dl className="mt-3 space-y-2.5 border-y border-border/80 py-3">
        <div>
          <dt className="text-[0.6875rem] text-text-muted">Visitor</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.visitorName}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Purpose</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.meetingPurpose}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Date &amp; Time</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {formatClientAppointmentSlot(
              appointmentSession.slotStart,
              appointmentSession.slotEnd,
              appointmentSession.timezone,
            )}
          </dd>
        </div>

        <div>
          <dt className="text-[0.6875rem] text-text-muted">Session Type</dt>
          <dd className="mt-0.5 font-medium text-text-primary">
            {appointmentSession.meetingMode === "face_to_face"
              ? "Face-to-Face Session"
              : `Online Session (${
                  appointmentSession.onlinePlatform === "other"
                    ? "Another Online Platform"
                    : "Google Meet"
                })`}
          </dd>
        </div>

        {appointmentSession.meetingLink && (
          <div>
            <dt className="text-[0.6875rem] text-text-muted">Meeting Link</dt>
            <dd className="mt-1">
              <a
                href={appointmentSession.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent/50 bg-accent/15 px-2.5 py-1.5 text-xs font-semibold text-text-primary transition-colors duration-150 hover:border-accent-secondary hover:bg-accent/25 focus-ring"
              >
                <Video className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                <span>Join Meeting</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </dd>
          </div>
        )}

        {appointmentSession.meetingLocation && (
          <div>
            <dt className="text-[0.6875rem] text-text-muted">Agreed Location</dt>
            <dd className="mt-0.5 font-medium text-text-primary break-words">
              {appointmentSession.meetingLocation}
            </dd>
          </div>
        )}
      </dl>

      {schedulingError && (
        <p role="alert" className="mt-2.5 text-xs font-medium text-accent-secondary">
          {schedulingError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isTyping}
          onClick={startReschedule}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors duration-150 hover:border-border-accent hover:text-accent-secondary focus-ring disabled:opacity-50"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reschedule</span>
        </button>

        <button
          type="button"
          disabled={isTyping}
          onClick={startCancelAppointment}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:opacity-50"
        >
          <CalendarX className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Cancel Appointment</span>
        </button>

        <button
          type="button"
          disabled={isTyping}
          onClick={finishContactFlow}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-action bg-action px-3 py-1.5 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:opacity-50"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Done</span>
        </button>
      </div>
    </motion.div>
  );
}

export function CancelConfirmCard() {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    appointmentSession,
    schedulingError,
    isSubmittingAppointmentAction,
    confirmCancelAppointment,
    goToSchedulingStep,
  } = usePortfolioChat();

  if (!appointmentSession) {
    return null;
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.24,
        ease: MOTION_EASING,
      }}
      className="rounded-xl border border-accent/45 bg-surface p-4 text-xs"
    >
      <p className="font-semibold text-text-primary">
        Cancel Confirmed Appointment?
      </p>
      <p className="mt-1.5 leading-relaxed text-text-secondary">
        This will cancel your session on{" "}
        <strong className="text-text-primary">
          {formatClientAppointmentSlot(
            appointmentSession.slotStart,
            appointmentSession.slotEnd,
            appointmentSession.timezone,
          )}
        </strong>{" "}
        and notify both you and Richie via email.
      </p>

      {schedulingError && (
        <p role="alert" className="mt-2 text-xs font-medium text-accent-secondary">
          {schedulingError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isSubmittingAppointmentAction}
          onClick={() => {
            void confirmCancelAppointment();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-action bg-action px-3 py-1.5 text-xs font-semibold text-on-accent transition-colors duration-150 hover:bg-action-hover focus-ring disabled:opacity-60"
        >
          <CalendarX className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isSubmittingAppointmentAction
              ? "Cancelling..."
              : "Yes, Cancel Appointment"}
          </span>
        </button>

        <button
          type="button"
          disabled={isSubmittingAppointmentAction}
          onClick={() => goToSchedulingStep("appointment_confirmed")}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-accent hover:text-text-primary focus-ring disabled:opacity-50"
        >
          <span>Keep Appointment</span>
        </button>
      </div>
    </motion.div>
  );
}
