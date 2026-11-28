"use client";

import { useEffect, useRef } from "react";
import { INITIAL_SUGGESTED_QUESTIONS } from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { ChatMessage } from "@/components/chatbot/ChatMessage";
import {
  AppointmentClosedCard,
  AvailabilitySlotPicker,
  CancelConfirmCard,
  ConfirmedAppointmentCard,
  LocationAgreementCard,
  MeetingModeChips,
  MeetingPurposeChips,
  OnlinePlatformChips,
  PendingAppointmentCard,
  SchedulingReviewCard,
} from "@/components/chatbot/AppointmentSchedulingControls";
import {
  InquiryReviewCard,
  InquiryTypeChips,
  SentInquiryCard,
} from "@/components/chatbot/ContactFlowControls";
import { SuggestedQuestions } from "@/components/chatbot/SuggestedQuestions";
import { TypingIndicator } from "@/components/chatbot/TypingIndicator";
import type { ChatMessageData } from "@/types/portfolio";

interface ChatMessagesProps {
  messages: readonly ChatMessageData[];
  isTyping: boolean;
  onSelectQuestion: (question: string) => void;
}

export function ChatMessages({
  messages,
  isTyping,
  onSelectQuestion,
}: ChatMessagesProps) {
  const prefersReducedMotion = useReducedMotionPreference();
  const {
    availability,
    contactStep,
    inquiryValidationError,
    isLoadingAvailability,
    schedulingError,
    startAppointmentFlow,
    startContactFlow,
  } = usePortfolioChat();
  const bottomAnchorRef = useRef<HTMLDivElement>(null);
  const reviewError =
    contactStep === "reviewing" ? inquiryValidationError : schedulingError;

  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [
    availability,
    contactStep,
    isLoadingAvailability,
    isTyping,
    messages.length,
    prefersReducedMotion,
    reviewError,
  ]);

  const isIdle = contactStep === "idle";
  const showInitialSuggestions = isIdle && messages.length === 1 && !isTyping;
  const latestMessage = messages[messages.length - 1];
  const contextualFollowUps =
    isIdle &&
    !showInitialSuggestions &&
    !isTyping &&
    latestMessage?.sender === "assistant" &&
    latestMessage.followUps
      ? latestMessage.followUps.slice(0, 3)
      : [];

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Conversation messages"
      className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-4"
    >
      {messages.map((message, index) => (
        <ChatMessage
          key={message.id}
          message={message}
          showOfferAction={
            isIdle &&
            !isTyping &&
            Boolean(message.offerInquiry) &&
            index === messages.length - 1
          }
          onStartInquiry={startContactFlow}
          showAppointmentOfferAction={
            isIdle &&
            !isTyping &&
            Boolean(message.offerAppointment) &&
            index === messages.length - 1
          }
          onStartAppointment={startAppointmentFlow}
        />
      ))}

      {isTyping && <TypingIndicator />}

      {contactStep === "collecting_inquiry_type" && <InquiryTypeChips />}

      {contactStep === "collecting_purpose" && <MeetingPurposeChips />}

      {contactStep === "reviewing" && <InquiryReviewCard />}

      {contactStep === "sent" && <SentInquiryCard />}

      {contactStep === "appointment_pending" && <PendingAppointmentCard />}

      {contactStep === "appointment_declined" && (
        <AppointmentClosedCard variant="declined" />
      )}

      {contactStep === "appointment_cancelled" && (
        <AppointmentClosedCard variant="cancelled" />
      )}

      {contactStep === "scheduling_mode" && <MeetingModeChips />}

      {contactStep === "scheduling_platform" && <OnlinePlatformChips />}

      {contactStep === "scheduling_slot" && (
        <AvailabilitySlotPicker key="schedule" mode="schedule" />
      )}

      {contactStep === "scheduling_location_confirm" && (
        <LocationAgreementCard />
      )}

      {contactStep === "scheduling_review" && <SchedulingReviewCard />}

      {contactStep === "appointment_confirmed" && <ConfirmedAppointmentCard />}

      {contactStep === "rescheduling_slot" && (
        <AvailabilitySlotPicker key="reschedule" mode="reschedule" />
      )}

      {contactStep === "cancelling_confirm" && <CancelConfirmCard />}

      {showInitialSuggestions && (
        <div className="pt-1">
          <SuggestedQuestions
            questions={INITIAL_SUGGESTED_QUESTIONS}
            onSelect={onSelectQuestion}
            disabled={isTyping}
          />
        </div>
      )}

      {contextualFollowUps.length > 0 && (
        <div className="pt-1">
          <SuggestedQuestions
            questions={contextualFollowUps}
            label="Follow-up questions"
            onSelect={onSelectQuestion}
            disabled={isTyping}
          />
        </div>
      )}

      <div ref={bottomAnchorRef} aria-hidden="true" />
    </div>
  );
}
