"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { Calendar, Code2, FolderOpen, Mail, Network, PenTool, UserRound } from "lucide-react";
import { APPOINTMENT_SCHEDULING, CHAT_TOPICS, WELCOME_MESSAGE } from "@/data/chatbot-knowledge";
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

const topicIcons = {
  about: UserRound,
  projects: FolderOpen,
  tech: Code2,
  network: Network,
  design: PenTool,
  contact: Mail,
};

interface ChatMessagesProps {
  welcome?: ReactNode;
  messages: readonly ChatMessageData[];
  isTyping: boolean;
  onSelectQuestion: (question: string) => void;
}

export function ChatMessages({
  welcome,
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
  const messagesRef = useRef<HTMLDivElement>(null);
  const isIdle = contactStep === "idle";
  const showWelcome = isIdle && messages.length === 1 && messages[0].id === "assistant-welcome" && !isTyping;
  const latestMessage = messages[messages.length - 1];
  const reviewError =
    contactStep === "reviewing" ? inquiryValidationError : schedulingError;

  useEffect(() => {
    const log = messagesRef.current;
    if (!log) return;
    let top = log.scrollHeight;
    if (showWelcome) {
      top = 0;
    } else if (isIdle && !isTyping && latestMessage?.sender === "assistant") {
      // Keep the beginning of a long reply visible above its follow-up actions.
      const reply = log.querySelectorAll<HTMLElement>("[data-chat-message]").item(messages.length - 1);
      if (reply) top = reply.offsetTop - 16;
    }
    log.scrollTo({
      top,
      behavior: prefersReducedMotion || showWelcome ? "instant" : "smooth",
    });
  }, [
    availability,
    contactStep,
    isLoadingAvailability,
    isIdle,
    latestMessage,
    isTyping,
    messages.length,
    prefersReducedMotion,
    reviewError,
    showWelcome,
  ]);

  const contextualFollowUps =
    isIdle &&
    !showWelcome &&
    !isTyping &&
    latestMessage?.sender === "assistant" &&
    latestMessage.followUps
      ? latestMessage.followUps.slice(0, 3)
      : [];

  return (
    <div
      ref={messagesRef}
      role="log"
      aria-live="polite"
      aria-label="Conversation messages"
      className="assistant-log relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
    >
      {showWelcome && (welcome ?? (
        <div className="chat-welcome flex min-h-full flex-col justify-center gap-6">
          <div>
            <h3 className="max-w-[22ch] text-balance text-[1.375rem] font-semibold leading-tight tracking-[-0.03em] text-text-primary">
              {WELCOME_MESSAGE.greeting} {WELCOME_MESSAGE.highlight}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              {WELCOME_MESSAGE.description}
            </p>
          </div>
          <div role="group" aria-label="Explore topics" className="grid grid-cols-2 gap-2.5">
            {CHAT_TOPICS.map(({ id, label, question }) => {
              const Icon = topicIcons[id];
              return (
                <button
                  key={id}
                  type="button"
                  title={question}
                  onClick={() => onSelectQuestion(question)}
                  className="group flex min-h-14 cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface px-2.5 py-3 text-left text-xs font-medium text-text-primary transition-[border-color,background-color,translate] duration-200 hover:border-border-accent hover:bg-surface-elevated motion-safe:hover:-translate-y-0.5 focus-ring sm:gap-3 sm:px-4 sm:text-sm"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-accent-secondary transition-transform motion-safe:group-hover:scale-110" />
                  {label}
                </button>
              );
            })}
          </div>
          {APPOINTMENT_SCHEDULING.enabled && (
            <button type="button" onClick={startAppointmentFlow} className="flex cursor-pointer items-center gap-2 rounded-sm text-sm font-medium text-accent-secondary focus-ring">
              <Calendar className="size-4" aria-hidden="true" />
              {APPOINTMENT_SCHEDULING.suggestion}
            </button>
          )}
        </div>
      ))}
      {!showWelcome && messages.map((message, index) => (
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

    </div>
  );
}
