"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  APPOINTMENT_SCHEDULING,
  INITIAL_SUGGESTED_QUESTIONS,
  WELCOME_MESSAGE,
} from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  cancelConfirmedAppointment,
  confirmAppointmentBooking as confirmAppointmentBookingApi,
  createEmptyAppointmentDraft,
  fetchAppointmentAvailability,
  fetchAppointmentSession,
  formatClientAppointmentSlot,
  isFaceToFaceModeInput,
  isGoogleMeetInput,
  isOnlineModeInput,
  isOtherPlatformInput,
  requestAppointmentApproval,
  rescheduleConfirmedAppointment,
} from "@/lib/chatbot/appointment-client";
import {
  validateContactNumber,
  validateMeetingLocation,
  validateMeetingPurpose,
} from "@/lib/appointments/validation";
import {
  APPOINTMENT_REQUEST_START_PROMPT,
  CONTACT_FLOW_PROMPTS,
  createEmptyInquiryDraft,
  getPreviousContactStep,
  isAffirmativeAppointmentOfferReply,
  isAffirmativeInquiryOfferReply,
  isCancelContactFlowReply,
  isFuturePreference,
  followUpDays,
  preferredTimeInput,
  validateEmailAddress,
  validateFullName,
  validateInquiryMessage,
  validateSubject,
  type InquiryMode,
} from "@/lib/chatbot/contact-flow";
import { formatPreferredTime, submitPortfolioInquiry } from "@/lib/chatbot/inquiry-submission";
import {
  computeAssistantReplyDelayMs,
  getAssistantResponse,
} from "@/lib/chatbot/responses";
import type {
  AppointmentRequestDraft,
  AvailabilityPayload,
  AvailableTimeSlot,
  MeetingMode,
  OnlinePlatform,
  SanitizedAppointmentSession,
} from "@/types/appointment";
import type {
  ChatMessageData,
  ContactFlowStep,
  ContactInquiryDraft,
  InquiryTypeOption,
} from "@/types/portfolio";

interface ChatContextValue {
  isOpen: boolean;
  hasOpened: boolean;
  messages: readonly ChatMessageData[];
  isTyping: boolean;
  contactStep: ContactFlowStep;
  inquiryMode: InquiryMode;
  inquiryDraft: ContactInquiryDraft;
  appointmentDraft: AppointmentRequestDraft;
  appointmentSession: SanitizedAppointmentSession | null;
  availability: AvailabilityPayload | null;
  isLoadingAvailability: boolean;
  schedulingMode: MeetingMode | null;
  schedulingPlatform: OnlinePlatform | null;
  selectedSlot: AvailableTimeSlot | null;
  meetingLocationDraft: string;
  locationConfirmed: boolean;
  schedulingError: string | null;
  isSubmittingAppointmentAction: boolean;
  editingSingleField: ContactFlowStep | null;
  inquiryValidationError: string | null;
  isSubmittingInquiry: boolean;
  launcherRef: RefObject<HTMLButtonElement | null>;
  openChat: (triggerElement?: HTMLElement | null) => void;
  closeChat: () => void;
  toggleChat: (triggerElement?: HTMLElement | null) => void;
  sendMessage: (rawInput: string) => void;
  clearConversation: () => void;
  startContactFlow: () => void;
  startAppointmentFlow: () => void;
  cancelContactFlow: () => void;
  goToPreviousContactStep: () => void;
  editContactField: (step: ContactFlowStep) => void;
  submitContactStepInput: (rawInput: string, skip?: boolean) => boolean;
  selectInquiryType: (option: InquiryTypeOption) => void;
  selectMeetingPurpose: (purpose: string) => void;
  pendingDate: string;
  confirmAndSendInquiry: () => void;
  finishContactFlow: () => void;
  clearValidationError: () => void;
  openAppointmentFromToken: (token: string) => Promise<void>;
  refreshAppointmentStatus: () => Promise<void>;
  selectMeetingMode: (mode: MeetingMode) => void;
  selectOnlinePlatform: (platform: OnlinePlatform) => void;
  loadAvailability: () => Promise<void>;
  selectTimeSlot: (slot: AvailableTimeSlot) => void;
  confirmAgreedLocation: (agreed: boolean) => void;
  confirmAppointmentBooking: () => Promise<void>;
  startReschedule: () => void;
  confirmRescheduleSlot: (slot: AvailableTimeSlot) => Promise<void>;
  startCancelAppointment: () => void;
  confirmCancelAppointment: () => Promise<void>;
  goToSchedulingStep: (step: ContactFlowStep) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

function createInitialMessages(): ChatMessageData[] {
  return [
    {
      id: "assistant-welcome",
      sender: "assistant",
      content: `${WELCOME_MESSAGE.greeting} ${WELCOME_MESSAGE.highlight}\n\n${WELCOME_MESSAGE.description}`,
    },
  ];
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [messages, setMessages] = useState<ChatMessageData[]>(createInitialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const [contactStep, setContactStep] = useState<ContactFlowStep>("idle");
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>("contact");
  const [pendingDate, setPendingDate] = useState("");
  const [inquiryDraft, setInquiryDraft] = useState<ContactInquiryDraft>(
    createEmptyInquiryDraft,
  );
  const [appointmentDraft, setAppointmentDraft] =
    useState<AppointmentRequestDraft>(createEmptyAppointmentDraft);
  const [appointmentSession, setAppointmentSession] =
    useState<SanitizedAppointmentSession | null>(null);
  const [appointmentToken, setAppointmentToken] = useState<string | null>(null);
  const [availability, setAvailability] = useState<AvailabilityPayload | null>(
    null,
  );
  const [isLoadingAvailability, setIsLoadingAvailability] = useState(false);
  const [schedulingMode, setSchedulingMode] = useState<MeetingMode | null>(
    null,
  );
  const [schedulingPlatform, setSchedulingPlatform] =
    useState<OnlinePlatform | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailableTimeSlot | null>(
    null,
  );
  const [meetingLocationDraft, setMeetingLocationDraft] = useState("");
  const [locationConfirmed, setLocationConfirmed] = useState(false);
  const [schedulingError, setSchedulingError] = useState<string | null>(null);
  const [isSubmittingAppointmentAction, setIsSubmittingAppointmentAction] =
    useState(false);
  const [editingSingleField, setEditingSingleField] =
    useState<ContactFlowStep | null>(null);
  const [inquiryValidationError, setInquiryValidationError] = useState<
    string | null
  >(null);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const submittingInquiryRef = useRef(false);
  const submittingAppointmentRef = useRef(false);
  const activeAppointmentTokenRef = useRef<string | null>(null);
  const isTypingRef = useRef(false);
  const replySequenceRef = useRef(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const messageCounterRef = useRef(0);

  const messageMeta = useCallback((prefix: "visitor" | "assistant") => {
    return { id: `${prefix}-${++messageCounterRef.current}`, sentAt: Date.now() };
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    replySequenceRef.current += 1;
    isTypingRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  const scheduleAssistantTurn = useCallback(
    (options: {
      content: string;
      onDeliver: () => void;
    }) => {
      clearPendingTimer();
      const token = ++replySequenceRef.current;
      const delayMs = computeAssistantReplyDelayMs(
        options.content,
        prefersReducedMotion,
      );

      isTypingRef.current = true;
      setIsTyping(true);

      typingTimerRef.current = window.setTimeout(() => {
        if (token !== replySequenceRef.current) {
          return;
        }
        typingTimerRef.current = null;
        isTypingRef.current = false;
        options.onDeliver();
        setIsTyping(false);
      }, delayMs);
    },
    [clearPendingTimer, prefersReducedMotion],
  );

  const openChat = useCallback((triggerElement?: HTMLElement | null) => {
    if (triggerElement) {
      lastTriggerRef.current = triggerElement;
    } else if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    setHasOpened(true);
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    const restoreTarget = lastTriggerRef.current ?? launcherRef.current;
    window.requestAnimationFrame(() => {
      if (restoreTarget && document.contains(restoreTarget)) {
        restoreTarget.focus();
      }
    });
  }, []);

  const toggleChat = useCallback(
    (triggerElement?: HTMLElement | null) => {
      if (isOpen) {
        closeChat();
      } else {
        openChat(triggerElement);
      }
    },
    [closeChat, isOpen, openChat],
  );

  const resetContactState = useCallback(() => {
    setContactStep("idle");
    setInquiryMode("contact");
    setPendingDate("");
    setInquiryDraft(createEmptyInquiryDraft());
    setAppointmentDraft(createEmptyAppointmentDraft());
    setAppointmentSession(null);
    setAppointmentToken(null);
    activeAppointmentTokenRef.current = null;
    setAvailability(null);
    setIsLoadingAvailability(false);
    setSchedulingMode(null);
    setSchedulingPlatform(null);
    setSelectedSlot(null);
    setMeetingLocationDraft("");
    setLocationConfirmed(false);
    setSchedulingError(null);
    setEditingSingleField(null);
    setInquiryValidationError(null);
  }, []);

  const startContactFlow = useCallback(() => {
    if (
      isTypingRef.current ||
      submittingInquiryRef.current ||
      submittingAppointmentRef.current
    ) {
      return;
    }
    resetContactState();
    setInquiryMode("contact");

    const prompt = CONTACT_FLOW_PROMPTS.collecting_name;
    scheduleAssistantTurn({
      content: prompt,
      onDeliver: () => {
        setContactStep("collecting_name");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: prompt,
          },
        ]);
      },
    });
  }, [messageMeta, resetContactState, scheduleAssistantTurn]);

  const startAppointmentFlow = useCallback(() => {
    if (
      isTypingRef.current ||
      submittingInquiryRef.current ||
      submittingAppointmentRef.current
    ) {
      return;
    }
    if (!APPOINTMENT_SCHEDULING.enabled) {
      scheduleAssistantTurn({
        content: APPOINTMENT_SCHEDULING.notice,
        onDeliver: () => {
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: APPOINTMENT_SCHEDULING.notice,
              offerInquiry: true,
            },
          ]);
        },
      });
      return;
    }
    resetContactState();
    setInquiryMode("appointment");

    const prompt = APPOINTMENT_REQUEST_START_PROMPT;
    scheduleAssistantTurn({
      content: prompt,
      onDeliver: () => {
        setContactStep("collecting_name");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: prompt,
          },
        ]);
      },
    });
  }, [messageMeta, resetContactState, scheduleAssistantTurn]);

  const cancelContactFlow = useCallback(() => {
    if (submittingInquiryRef.current) return;
    resetContactState();

    const cancelMessage =
      "Contact inquiry canceled. You can continue asking about Richie's background, projects, skills, or start a new inquiry anytime.";
    scheduleAssistantTurn({
      content: cancelMessage,
      onDeliver: () => {
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: cancelMessage,
            followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
          },
        ]);
      },
    });
  }, [messageMeta, resetContactState, scheduleAssistantTurn]);

  const finishContactFlow = useCallback(() => {
    if (isTypingRef.current) return;
    resetContactState();

    const doneMessage =
      "You're back in normal chat mode. What else would you like to know about Richie?";
    scheduleAssistantTurn({
      content: doneMessage,
      onDeliver: () => {
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: doneMessage,
            followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
          },
        ]);
      },
    });
  }, [messageMeta, resetContactState, scheduleAssistantTurn]);

  const goToPreviousContactStep = useCallback(() => {
    if (
      isTypingRef.current ||
      submittingInquiryRef.current ||
      submittingAppointmentRef.current
    ) {
      return;
    }
    setInquiryValidationError(null);
    setSchedulingError(null);

    if (editingSingleField && contactStep !== "collecting_time") {
      setPendingDate("");
      setEditingSingleField(null);
      setContactStep("reviewing");
      return;
    }

    let previousStep: ContactFlowStep | null = getPreviousContactStep(
      contactStep,
      inquiryMode,
    );

    if (contactStep === "collecting_message" && inquiryMode === "contact" && !inquiryDraft.preferredAt) {
      previousStep = "collecting_date";
    } else if (contactStep === "scheduling_slot") {
      previousStep =
        schedulingMode === "online" ? "scheduling_platform" : "scheduling_mode";
    } else if (contactStep === "scheduling_review") {
      previousStep =
        schedulingMode === "face_to_face"
          ? "scheduling_location_confirm"
          : "scheduling_slot";
    }

    if (previousStep && previousStep !== "idle") {
      const prompt = CONTACT_FLOW_PROMPTS[previousStep];
      if (prompt) {
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setContactStep(previousStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
      }
    }
  }, [
    contactStep,
    editingSingleField,
    inquiryDraft.preferredAt,
    inquiryMode,
    messageMeta,
    scheduleAssistantTurn,
    schedulingMode,
  ]);

  const editContactField = useCallback(
    (step: ContactFlowStep) => {
      if (
        isTypingRef.current ||
        submittingInquiryRef.current ||
        submittingAppointmentRef.current ||
        step === "idle" ||
        step === "reviewing" ||
        step === "sent" ||
        step === "appointment_pending" ||
        step === "appointment_declined" ||
        step === "appointment_cancelled" ||
        step === "appointment_confirmed"
      ) {
        return;
      }
      setInquiryValidationError(null);
      setEditingSingleField(step);

      const prompt = CONTACT_FLOW_PROMPTS[step];
      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          setContactStep(step);
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: prompt,
            },
          ]);
        },
      });
    },
    [messageMeta, scheduleAssistantTurn],
  );

  const clearValidationError = useCallback(() => {
    setInquiryValidationError(null);
    setSchedulingError(null);
  }, []);

  const loadAvailabilityForToken = useCallback(
    async (explicitToken?: string | null) => {
      const token = explicitToken ?? activeAppointmentTokenRef.current ?? appointmentToken;
      if (!token) {
        return;
      }
      setIsLoadingAvailability(true);
      setSchedulingError(null);
      const payload = await fetchAppointmentAvailability(token);
      setAvailability(payload);
      setIsLoadingAvailability(false);
      if (!payload.configured && payload.error) {
        setSchedulingError(payload.error);
      }
    },
    [appointmentToken],
  );

  const loadAvailability = useCallback(async () => {
    await loadAvailabilityForToken(null);
  }, [loadAvailabilityForToken]);

  const selectMeetingMode = useCallback(
    (mode: MeetingMode) => {
      if (isTypingRef.current || submittingAppointmentRef.current) {
        return;
      }
      setSchedulingError(null);
      setSchedulingMode(mode);
      setSelectedSlot(null);
      setLocationConfirmed(false);
      if (mode === "online") {
        setMeetingLocationDraft("");
      }

      const visitorLabel =
        mode === "online" ? "Online Session" : "Face-to-Face Session";
      setMessages((prev) => [
        ...prev,
        { ...messageMeta("visitor"), sender: "visitor", content: visitorLabel },
      ]);

      if (mode === "online") {
        const prompt = CONTACT_FLOW_PROMPTS.scheduling_platform;
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setContactStep("scheduling_platform");
            setMessages((prev) => [
              ...prev,
              { ...messageMeta("assistant"), sender: "assistant", content: prompt },
            ]);
          },
        });
      } else {
        void loadAvailabilityForToken(null);
        const prompt = CONTACT_FLOW_PROMPTS.scheduling_slot;
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setContactStep("scheduling_slot");
            setMessages((prev) => [
              ...prev,
              { ...messageMeta("assistant"), sender: "assistant", content: prompt },
            ]);
          },
        });
      }
    },
    [loadAvailabilityForToken, messageMeta, scheduleAssistantTurn],
  );

  const selectOnlinePlatform = useCallback(
    (platform: OnlinePlatform) => {
      if (isTypingRef.current || submittingAppointmentRef.current) {
        return;
      }
      setSchedulingError(null);
      setSchedulingPlatform(platform);

      const visitorLabel =
        platform === "google_meet" ? "Google Meet" : "Another Online Platform";
      setMessages((prev) => [
        ...prev,
        { ...messageMeta("visitor"), sender: "visitor", content: visitorLabel },
      ]);

      void loadAvailabilityForToken(null);
      const prompt = CONTACT_FLOW_PROMPTS.scheduling_slot;
      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          setContactStep("scheduling_slot");
          setMessages((prev) => [
            ...prev,
            { ...messageMeta("assistant"), sender: "assistant", content: prompt },
          ]);
        },
      });
    },
    [loadAvailabilityForToken, messageMeta, scheduleAssistantTurn],
  );

  const selectTimeSlot = useCallback(
    (slot: AvailableTimeSlot) => {
      if (isTypingRef.current || submittingAppointmentRef.current) {
        return;
      }
      setSchedulingError(null);
      setSelectedSlot(slot);

      const formatted = formatClientAppointmentSlot(
        slot.startIso,
        slot.endIso,
        availability?.timezone,
      );
      setMessages((prev) => [
        ...prev,
        { ...messageMeta("visitor"), sender: "visitor", content: formatted },
      ]);

      const nextStep: ContactFlowStep =
        schedulingMode === "face_to_face"
          ? "scheduling_location"
          : "scheduling_review";
      const prompt = CONTACT_FLOW_PROMPTS[nextStep];
      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          setContactStep(nextStep);
          setMessages((prev) => [
            ...prev,
            { ...messageMeta("assistant"), sender: "assistant", content: prompt },
          ]);
        },
      });
    },
    [availability?.timezone, messageMeta, scheduleAssistantTurn, schedulingMode],
  );

  const submitContactStepInput = useCallback(
    (rawInput: string, skip = false): boolean => {
      if (
        isTypingRef.current ||
        submittingInquiryRef.current ||
        submittingAppointmentRef.current
      ) {
        return false;
      }

      if (isCancelContactFlowReply(rawInput)) {
        cancelContactFlow();
        return true;
      }

      if (contactStep === "collecting_name") {
        const result = validateFullName(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid full name.");
          return false;
        }
        setInquiryValidationError(null);
        setInquiryDraft((prev) => ({ ...prev, fullName: result.value }));
        setAppointmentDraft((prev) => ({ ...prev, fullName: result.value }));
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const nextStep: ContactFlowStep = editingSingleField
          ? "reviewing"
          : "collecting_email";
        const prompt = CONTACT_FLOW_PROMPTS[nextStep];

        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            if (editingSingleField) {
              setEditingSingleField(null);
            }
            setContactStep(nextStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "collecting_email") {
        const result = validateEmailAddress(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid email address.");
          return false;
        }
        setInquiryValidationError(null);
        setInquiryDraft((prev) => ({ ...prev, email: result.value }));
        setAppointmentDraft((prev) => ({ ...prev, email: result.value }));
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const nextStep: ContactFlowStep = editingSingleField
          ? "reviewing"
          : inquiryMode === "appointment"
            ? "collecting_phone"
            : "collecting_inquiry_type";
        const prompt = CONTACT_FLOW_PROMPTS[nextStep];

        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            if (editingSingleField) {
              setEditingSingleField(null);
            }
            setContactStep(nextStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "collecting_phone") {
        const result = validateContactNumber(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid contact number.");
          return false;
        }
        setInquiryValidationError(null);
        setAppointmentDraft((prev) => ({ ...prev, contactNumber: result.value }));
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const nextStep: ContactFlowStep = editingSingleField
          ? "reviewing"
          : "collecting_inquiry_type";
        const prompt = CONTACT_FLOW_PROMPTS[nextStep];

        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            if (editingSingleField) {
              setEditingSingleField(null);
            }
            setContactStep(nextStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (
        contactStep === "collecting_subject" ||
        contactStep === "collecting_date" ||
        contactStep === "collecting_time"
      ) {
        let nextStep: ContactFlowStep = editingSingleField ? "reviewing" : "collecting_message";
        let visitorEcho: string;

        if (contactStep === "collecting_subject") {
          const result = validateSubject(rawInput);
          if (!result.valid) {
            setInquiryValidationError(result.error ?? "Invalid subject.");
            return false;
          }
          setInquiryDraft((prev) => ({ ...prev, subject: result.value }));
          visitorEcho = result.value || "Skipped subject";
          if (!editingSingleField) nextStep = "collecting_date";
        } else if (skip) {
          setPendingDate("");
          setInquiryDraft((prev) => ({ ...prev, preferredAt: undefined }));
          visitorEcho = "No preferred date or time";
        } else if (contactStep === "collecting_date") {
          if (!followUpDays(new Date()).some((day) => day.value === rawInput)) {
            setInquiryValidationError("Choose one of the available dates.");
            return false;
          }
          setPendingDate(rawInput);
          visitorEcho = rawInput;
          nextStep = "collecting_time";
        } else {
          const day = pendingDate || inquiryDraft.preferredAt?.slice(0, 10) || "";
          const preferredAt = preferredTimeInput(day, rawInput);
          if (!isFuturePreference(preferredAt)) {
            setInquiryValidationError("Choose a valid time in the future or go back to change the date.");
            return false;
          }
          setPendingDate("");
          setInquiryDraft((prev) => ({ ...prev, preferredAt }));
          visitorEcho = formatPreferredTime(preferredAt);
        }
        setInquiryValidationError(null);
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: visitorEcho },
        ]);
        const prompt = CONTACT_FLOW_PROMPTS[nextStep];

        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            if (nextStep === "reviewing") {
              setEditingSingleField(null);
            }
            setContactStep(nextStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "collecting_purpose") {
        const result = validateMeetingPurpose(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid meeting purpose.");
          return false;
        }
        setInquiryValidationError(null);
        setAppointmentDraft((prev) => ({
          ...prev,
          meetingPurpose: result.value,
        }));
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const nextStep: ContactFlowStep = editingSingleField
          ? "reviewing"
          : "collecting_message";
        const prompt = CONTACT_FLOW_PROMPTS[nextStep];

        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            if (editingSingleField) {
              setEditingSingleField(null);
            }
            setContactStep(nextStep);
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "collecting_message") {
        const result = validateInquiryMessage(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid message.");
          return false;
        }
        setInquiryValidationError(null);
        setInquiryDraft((prev) => ({ ...prev, message: result.value }));
        setAppointmentDraft((prev) => ({ ...prev, message: result.value }));
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const prompt = CONTACT_FLOW_PROMPTS.reviewing;
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setEditingSingleField(null);
            setContactStep("reviewing");
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "scheduling_mode") {
        if (isOnlineModeInput(rawInput)) {
          selectMeetingMode("online");
          return true;
        }
        if (isFaceToFaceModeInput(rawInput)) {
          selectMeetingMode("face_to_face");
          return true;
        }
        setInquiryValidationError(
          "Please choose Online Session or Face-to-Face Session.",
        );
        return false;
      }

      if (contactStep === "scheduling_platform") {
        if (isGoogleMeetInput(rawInput)) {
          selectOnlinePlatform("google_meet");
          return true;
        }
        if (isOtherPlatformInput(rawInput)) {
          selectOnlinePlatform("other");
          return true;
        }
        setInquiryValidationError(
          "Please select Google Meet or Another Online Platform.",
        );
        return false;
      }

      if (contactStep === "scheduling_location") {
        const result = validateMeetingLocation(rawInput);
        if (!result.valid) {
          setInquiryValidationError(
            result.error ?? "Please enter a valid meeting location.",
          );
          return false;
        }
        setInquiryValidationError(null);
        setSchedulingError(null);
        setMeetingLocationDraft(result.value);
        setLocationConfirmed(false);
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("visitor"), sender: "visitor", content: result.value },
        ]);

        const prompt = CONTACT_FLOW_PROMPTS.scheduling_location_confirm;
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setContactStep("scheduling_location_confirm");
            setMessages((prev) => [
              ...prev,
              { ...messageMeta("assistant"), sender: "assistant", content: prompt },
            ]);
          },
        });
        return true;
      }

      return false;
    },
    [
      cancelContactFlow,
      contactStep,
      pendingDate,
      inquiryDraft.preferredAt,
      editingSingleField,
      inquiryMode,
      messageMeta,
      scheduleAssistantTurn,
      selectMeetingMode,
      selectOnlinePlatform,
    ],
  );

  const selectInquiryType = useCallback(
    (option: InquiryTypeOption) => {
      if (
        isTypingRef.current ||
        submittingInquiryRef.current ||
        submittingAppointmentRef.current
      ) {
        return;
      }
      setInquiryValidationError(null);
      setInquiryDraft((prev) => ({ ...prev, inquiryType: option }));
      setAppointmentDraft((prev) => ({ ...prev, inquiryType: option }));
      setMessages((prev) => [
        ...prev,
        { ...messageMeta("visitor"), sender: "visitor", content: option },
      ]);

      const nextStep: ContactFlowStep = editingSingleField
        ? "reviewing"
        : inquiryMode === "appointment"
          ? "collecting_purpose"
          : "collecting_subject";
      const prompt = CONTACT_FLOW_PROMPTS[nextStep];

      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          if (editingSingleField) {
            setEditingSingleField(null);
          }
          setContactStep(nextStep);
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: prompt,
            },
          ]);
        },
      });
    },
    [editingSingleField, inquiryMode, messageMeta, scheduleAssistantTurn],
  );

  const selectMeetingPurpose = useCallback(
    (purpose: string) => {
      if (
        isTypingRef.current ||
        submittingInquiryRef.current ||
        submittingAppointmentRef.current
      ) {
        return;
      }
      setInquiryValidationError(null);
      setAppointmentDraft((prev) => ({ ...prev, meetingPurpose: purpose }));
      setMessages((prev) => [
        ...prev,
        { ...messageMeta("visitor"), sender: "visitor", content: purpose },
      ]);

      const nextStep: ContactFlowStep = editingSingleField
        ? "reviewing"
        : "collecting_message";
      const prompt = CONTACT_FLOW_PROMPTS[nextStep];

      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          if (editingSingleField) {
            setEditingSingleField(null);
          }
          setContactStep(nextStep);
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: prompt,
            },
          ]);
        },
      });
    },
    [editingSingleField, messageMeta, scheduleAssistantTurn],
  );

  const confirmAndSendInquiry = useCallback(async () => {
    if (
      contactStep !== "reviewing" ||
      submittingInquiryRef.current ||
      submittingAppointmentRef.current ||
      isTypingRef.current
    ) {
      return;
    }

    submittingInquiryRef.current = true;
    setIsSubmittingInquiry(true);
    setInquiryValidationError(null);

    let delivered = false;
    try {
      if (inquiryMode === "appointment") {
        const result = await requestAppointmentApproval(appointmentDraft);
        if (!result.ok) {
          setInquiryValidationError(result.error);
          return;
        }
        delivered = true;
        setAppointmentSession(result.appointment);
        setAppointmentToken(result.sessionToken);
        activeAppointmentTokenRef.current = result.sessionToken;

        const pendingPrompt = CONTACT_FLOW_PROMPTS.appointment_pending;
        scheduleAssistantTurn({
          content: pendingPrompt,
          onDeliver: () => {
            setContactStep("appointment_pending");
            setMessages((prev) => [
              ...prev,
              {
                ...messageMeta("assistant"),
                sender: "assistant",
                content: pendingPrompt,
              },
            ]);
            submittingInquiryRef.current = false;
            setIsSubmittingInquiry(false);
          },
        });
        return;
      }

      const result = await submitPortfolioInquiry(inquiryDraft);
      if (!result.delivered) {
        setInquiryValidationError(result.error);
        return;
      }
      delivered = true;

      const sentPrompt = CONTACT_FLOW_PROMPTS.sent;
      scheduleAssistantTurn({
        content: sentPrompt,
        onDeliver: () => {
          setContactStep("sent");
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: sentPrompt,
            },
          ]);
          submittingInquiryRef.current = false;
          setIsSubmittingInquiry(false);
        },
      });
    } finally {
      if (!delivered) {
        submittingInquiryRef.current = false;
        setIsSubmittingInquiry(false);
      }
    }
  }, [
    appointmentDraft,
    contactStep,
    inquiryDraft,
    inquiryMode,
    messageMeta,
    scheduleAssistantTurn,
  ]);

  const applySessionToState = useCallback(
    (session: SanitizedAppointmentSession) => {
      setAppointmentSession(session);
      setSchedulingMode(session.meetingMode ?? null);
      setSchedulingPlatform(session.onlinePlatform ?? null);
      setMeetingLocationDraft(session.meetingLocation ?? "");
      setLocationConfirmed(Boolean(session.locationConfirmed));
      if (session.slotStart && session.slotEnd) {
        setSelectedSlot({
          startIso: session.slotStart,
          endIso: session.slotEnd,
          label: formatClientAppointmentSlot(
            session.slotStart,
            session.slotEnd,
            session.timezone,
          ),
        });
      } else {
        setSelectedSlot(null);
      }
    },
    [],
  );

  const openAppointmentFromToken = useCallback(
    async (rawToken: string) => {
      const token = rawToken.trim();
      if (!token) {
        return;
      }

      clearPendingTimer();
      setIsTyping(false);
      setSchedulingError(null);
      setInquiryValidationError(null);
      setInquiryMode("appointment");
      setAppointmentToken(token);
      activeAppointmentTokenRef.current = token;

      const res = await fetchAppointmentSession(token);
      setHasOpened(true);
      setIsOpen(true);

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: `I couldn't open your appointment link: ${res.error}`,
            followUps: ["Schedule a meeting with Richie"],
          },
        ]);
        return;
      }

      const session = res.appointment;
      applySessionToState(session);

      let targetStep: ContactFlowStep;
      let assistantText: string;

      switch (session.status) {
        case "pending":
          targetStep = "appointment_pending";
          assistantText = `Hi ${session.visitorName}, your appointment request for "${session.meetingPurpose}" is still awaiting Richie's approval. You can check the status again anytime below.`;
          break;
        case "declined":
          targetStep = "appointment_declined";
          assistantText = `Hi ${session.visitorName}, thank you for your interest. Richie politely declined your meeting request for "${session.meetingPurpose}", so this request is now closed.`;
          break;
        case "cancelled":
          targetStep = "appointment_cancelled";
          assistantText = `This appointment for "${session.meetingPurpose}" was cancelled and removed from Google Calendar.`;
          break;
        case "accepted":
          targetStep = "scheduling_mode";
          assistantText = `Welcome back, ${session.visitorName}! Richie approved your appointment request for "${session.meetingPurpose}".\n\nWould you prefer an Online Session or a Face-to-Face Session?`;
          break;
        case "confirmed":
          targetStep = "appointment_confirmed";
          assistantText = `Welcome back, ${session.visitorName}! Here are your confirmed appointment details for "${session.meetingPurpose}". You can review your session info, reschedule, or cancel below.`;
          break;
      }

      setContactStep(targetStep);
      setMessages((prev) => [
        ...prev,
        {
          ...messageMeta("assistant"),
          sender: "assistant",
          content: assistantText,
        },
      ]);
    },
    [applySessionToState, clearPendingTimer, messageMeta],
  );

  const refreshAppointmentStatus = useCallback(async () => {
    const token = activeAppointmentTokenRef.current ?? appointmentToken;
    if (!token || submittingAppointmentRef.current) {
      return;
    }

    submittingAppointmentRef.current = true;
    setIsSubmittingAppointmentAction(true);
    setSchedulingError(null);

    try {
      const res = await fetchAppointmentSession(token);
      if (!res.ok) {
        setSchedulingError(res.error);
        return;
      }

      const session = res.appointment;
      applySessionToState(session);

      if (session.status === "accepted") {
        setContactStep("scheduling_mode");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.scheduling_mode,
          },
        ]);
      } else if (session.status === "declined") {
        setContactStep("appointment_declined");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.appointment_declined,
          },
        ]);
      } else if (session.status === "confirmed") {
        setContactStep("appointment_confirmed");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.appointment_confirmed,
          },
        ]);
      } else if (session.status === "cancelled") {
        setContactStep("appointment_cancelled");
      }
    } finally {
      submittingAppointmentRef.current = false;
      setIsSubmittingAppointmentAction(false);
    }
  }, [appointmentToken, applySessionToState, messageMeta]);

  const confirmAgreedLocation = useCallback(
    (agreed: boolean) => {
      if (isTypingRef.current || submittingAppointmentRef.current) {
        return;
      }
      setSchedulingError(null);

      if (!agreed) {
        setLocationConfirmed(false);
        const prompt = CONTACT_FLOW_PROMPTS.scheduling_location;
        scheduleAssistantTurn({
          content: prompt,
          onDeliver: () => {
            setContactStep("scheduling_location");
            setMessages((prev) => [
              ...prev,
              { ...messageMeta("assistant"), sender: "assistant", content: prompt },
            ]);
          },
        });
        return;
      }

      setLocationConfirmed(true);
      setMessages((prev) => [
        ...prev,
        {
          ...messageMeta("visitor"),
          sender: "visitor",
          content: `Confirmed location: ${meetingLocationDraft}`,
        },
      ]);

      const prompt = CONTACT_FLOW_PROMPTS.scheduling_review;
      scheduleAssistantTurn({
        content: prompt,
        onDeliver: () => {
          setContactStep("scheduling_review");
          setMessages((prev) => [
            ...prev,
            { ...messageMeta("assistant"), sender: "assistant", content: prompt },
          ]);
        },
      });
    },
    [meetingLocationDraft, messageMeta, scheduleAssistantTurn],
  );

  const confirmAppointmentBooking = useCallback(async () => {
    const token = activeAppointmentTokenRef.current ?? appointmentToken;
    if (
      !token ||
      !schedulingMode ||
      !selectedSlot ||
      submittingAppointmentRef.current ||
      isTypingRef.current
    ) {
      return;
    }

    submittingAppointmentRef.current = true;
    setIsSubmittingAppointmentAction(true);
    setSchedulingError(null);

    try {
      const res = await confirmAppointmentBookingApi({
        token,
        meetingMode: schedulingMode,
        onlinePlatform:
          schedulingMode === "online"
            ? (schedulingPlatform ?? "google_meet")
            : undefined,
        slotStart: selectedSlot.startIso,
        slotEnd: selectedSlot.endIso,
        meetingLocation:
          schedulingMode === "face_to_face" ? meetingLocationDraft : undefined,
        locationConfirmed:
          schedulingMode === "face_to_face" ? locationConfirmed : undefined,
      });

      if (!res.ok) {
        setSchedulingError(res.error);
        return;
      }

      applySessionToState(res.appointment);
      setContactStep("appointment_confirmed");

      const confirmSummary = res.appointment.meetingLink
        ? `${CONTACT_FLOW_PROMPTS.appointment_confirmed}\n\nGoogle Meet Link: ${res.appointment.meetingLink}`
        : CONTACT_FLOW_PROMPTS.appointment_confirmed;

      setMessages((prev) => [
        ...prev,
        {
          ...messageMeta("assistant"),
          sender: "assistant",
          content: confirmSummary,
        },
      ]);
    } finally {
      submittingAppointmentRef.current = false;
      setIsSubmittingAppointmentAction(false);
    }
  }, [
    appointmentToken,
    applySessionToState,
    locationConfirmed,
    meetingLocationDraft,
    messageMeta,
    schedulingMode,
    schedulingPlatform,
    selectedSlot,
  ]);

  const startReschedule = useCallback(() => {
    if (isTypingRef.current || submittingAppointmentRef.current) {
      return;
    }
    setSchedulingError(null);
    void loadAvailabilityForToken(null);

    const prompt = CONTACT_FLOW_PROMPTS.rescheduling_slot;
    scheduleAssistantTurn({
      content: prompt,
      onDeliver: () => {
        setContactStep("rescheduling_slot");
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("assistant"), sender: "assistant", content: prompt },
        ]);
      },
    });
  }, [loadAvailabilityForToken, messageMeta, scheduleAssistantTurn]);

  const confirmRescheduleSlot = useCallback(
    async (slot: AvailableTimeSlot) => {
      const token = activeAppointmentTokenRef.current ?? appointmentToken;
      if (!token || submittingAppointmentRef.current) {
        return;
      }

      submittingAppointmentRef.current = true;
      setIsSubmittingAppointmentAction(true);
      setSchedulingError(null);

      try {
        const res = await rescheduleConfirmedAppointment({
          token,
          slotStart: slot.startIso,
          slotEnd: slot.endIso,
        });

        if (!res.ok) {
          setSchedulingError(res.error);
          return;
        }

        applySessionToState(res.appointment);
        setContactStep("appointment_confirmed");
        setMessages((prev) => [
          ...prev,
          {
            ...messageMeta("assistant"),
            sender: "assistant",
            content: `Your appointment has been rescheduled to ${formatClientAppointmentSlot(
              res.appointment.slotStart,
              res.appointment.slotEnd,
              res.appointment.timezone,
            )}. Updated calendar and email confirmations have been sent.`,
          },
        ]);
      } finally {
        submittingAppointmentRef.current = false;
        setIsSubmittingAppointmentAction(false);
      }
    },
    [appointmentToken, applySessionToState, messageMeta],
  );

  const startCancelAppointment = useCallback(() => {
    if (isTypingRef.current || submittingAppointmentRef.current) {
      return;
    }
    setSchedulingError(null);
    const prompt = CONTACT_FLOW_PROMPTS.cancelling_confirm;
    scheduleAssistantTurn({
      content: prompt,
      onDeliver: () => {
        setContactStep("cancelling_confirm");
        setMessages((prev) => [
          ...prev,
          { ...messageMeta("assistant"), sender: "assistant", content: prompt },
        ]);
      },
    });
  }, [messageMeta, scheduleAssistantTurn]);

  const confirmCancelAppointment = useCallback(async () => {
    const token = activeAppointmentTokenRef.current ?? appointmentToken;
    if (!token || submittingAppointmentRef.current) {
      return;
    }

    submittingAppointmentRef.current = true;
    setIsSubmittingAppointmentAction(true);
    setSchedulingError(null);

    try {
      const res = await cancelConfirmedAppointment(token);
      if (!res.ok) {
        setSchedulingError(res.error);
        return;
      }

      applySessionToState(res.appointment);
      setContactStep("appointment_cancelled");
      setMessages((prev) => [
        ...prev,
        {
          ...messageMeta("assistant"),
          sender: "assistant",
          content: CONTACT_FLOW_PROMPTS.appointment_cancelled,
        },
      ]);
    } finally {
      submittingAppointmentRef.current = false;
      setIsSubmittingAppointmentAction(false);
    }
  }, [appointmentToken, applySessionToState, messageMeta]);

  const goToSchedulingStep = useCallback(
    (step: ContactFlowStep) => {
      if (isTypingRef.current || submittingAppointmentRef.current) {
        return;
      }
      setSchedulingError(null);
      setInquiryValidationError(null);
      if (step === "scheduling_slot" || step === "rescheduling_slot") {
        void loadAvailabilityForToken(null);
      }
      setContactStep(step);
    },
    [loadAvailabilityForToken],
  );

  const sendMessage = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) {
        return;
      }

      if (isTypingRef.current) {
        return;
      }

      const lastMessage = messages[messages.length - 1];
      if (!isTypingRef.current && contactStep === "idle") {
        if (
          lastMessage?.offerAppointment &&
          (isAffirmativeAppointmentOfferReply(trimmed) ||
            (!lastMessage.offerInquiry &&
              isAffirmativeInquiryOfferReply(trimmed)))
        ) {
          setMessages((prev) => [
            ...prev,
            { ...messageMeta("visitor"), sender: "visitor", content: trimmed },
          ]);
          startAppointmentFlow();
          return;
        }

        if (
          lastMessage?.offerInquiry &&
          isAffirmativeInquiryOfferReply(trimmed)
        ) {
          setMessages((prev) => [
            ...prev,
            { ...messageMeta("visitor"), sender: "visitor", content: trimmed },
          ]);
          startContactFlow();
          return;
        }
      }

      const visitorMessage: ChatMessageData = {
        ...messageMeta("visitor"),
        sender: "visitor",
        content: trimmed,
      };
      setMessages((prev) => [...prev, visitorMessage]);

      const reply = getAssistantResponse(trimmed);
      scheduleAssistantTurn({
        content: reply.content,
        onDeliver: () => {
          setMessages((prev) => [
            ...prev,
            {
              ...messageMeta("assistant"),
              sender: "assistant",
              content: reply.content,
              followUps: reply.followUps,
              links: reply.links,
              offerInquiry: reply.offerInquiry,
              offerAppointment: reply.offerAppointment,
            },
          ]);
        },
      });
    },
    [
      contactStep,
      messages,
      messageMeta,
      scheduleAssistantTurn,
      startAppointmentFlow,
      startContactFlow,
    ],
  );

  const clearConversation = useCallback(() => {
    if (submittingInquiryRef.current || submittingAppointmentRef.current) {
      return;
    }
    clearPendingTimer();
    setIsTyping(false);
    resetContactState();
    setMessages(createInitialMessages());
  }, [clearPendingTimer, resetContactState]);

  const value = useMemo<ChatContextValue>(
    () => ({
      isOpen,
      hasOpened,
      messages,
      isTyping,
      contactStep,
      inquiryMode,
      inquiryDraft,
      appointmentDraft,
      appointmentSession,
      availability,
      isLoadingAvailability,
      schedulingMode,
      schedulingPlatform,
      selectedSlot,
      meetingLocationDraft,
      locationConfirmed,
      schedulingError,
      isSubmittingAppointmentAction,
      editingSingleField,
      inquiryValidationError,
      isSubmittingInquiry,
      launcherRef,
      openChat,
      closeChat,
      toggleChat,
      sendMessage,
      clearConversation,
      startContactFlow,
      startAppointmentFlow,
      cancelContactFlow,
      goToPreviousContactStep,
      editContactField,
      submitContactStepInput,
      selectInquiryType,
      selectMeetingPurpose,
      pendingDate,
      confirmAndSendInquiry,
      finishContactFlow,
      clearValidationError,
      openAppointmentFromToken,
      refreshAppointmentStatus,
      selectMeetingMode,
      selectOnlinePlatform,
      loadAvailability,
      selectTimeSlot,
      confirmAgreedLocation,
      confirmAppointmentBooking,
      startReschedule,
      confirmRescheduleSlot,
      startCancelAppointment,
      confirmCancelAppointment,
      goToSchedulingStep,
    }),
    [
      appointmentDraft,
      appointmentSession,
      availability,
      cancelContactFlow,
      clearConversation,
      clearValidationError,
      closeChat,
      confirmAgreedLocation,
      confirmAndSendInquiry,
      confirmAppointmentBooking,
      confirmCancelAppointment,
      confirmRescheduleSlot,
      contactStep,
      editContactField,
      editingSingleField,
      finishContactFlow,
      goToPreviousContactStep,
      goToSchedulingStep,
      hasOpened,
      inquiryDraft,
      inquiryMode,
      inquiryValidationError,
      isLoadingAvailability,
      isOpen,
      isSubmittingAppointmentAction,
      isSubmittingInquiry,
      isTyping,
      loadAvailability,
      locationConfirmed,
      meetingLocationDraft,
      messages,
      openAppointmentFromToken,
      openChat,
      refreshAppointmentStatus,
      schedulingError,
      schedulingMode,
      schedulingPlatform,
      selectInquiryType,
      selectMeetingMode,
      selectMeetingPurpose,
      selectOnlinePlatform,
      selectTimeSlot,
      selectedSlot,
      sendMessage,
      pendingDate,
      startAppointmentFlow,
      startCancelAppointment,
      startContactFlow,
      startReschedule,
      submitContactStepInput,
      toggleChat,
    ],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function usePortfolioChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("usePortfolioChat must be used within a ChatProvider");
  }
  return context;
}
