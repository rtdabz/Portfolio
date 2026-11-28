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
  INITIAL_SUGGESTED_QUESTIONS,
  WELCOME_MESSAGE,
} from "@/data/chatbot-knowledge";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  CONTACT_FLOW_PROMPTS,
  createEmptyInquiryDraft,
  getPreviousContactStep,
  isAffirmativeInquiryOfferReply,
  isCancelContactFlowReply,
  validateEmailAddress,
  validateFullName,
  validateInquiryMessage,
  validateSubject,
} from "@/lib/chatbot/contact-flow";
import { submitPortfolioInquiry } from "@/lib/chatbot/inquiry-submission";
import {
  computeAssistantReplyDelayMs,
  getAssistantResponse,
} from "@/lib/chatbot/responses";
import type {
  ChatMessageData,
  ContactFlowStep,
  ContactInquiryDraft,
  InquiryTypeOption,
} from "@/types/portfolio";

interface ChatContextValue {
  isOpen: boolean;
  messages: readonly ChatMessageData[];
  isTyping: boolean;
  contactStep: ContactFlowStep;
  inquiryDraft: ContactInquiryDraft;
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
  cancelContactFlow: () => void;
  goToPreviousContactStep: () => void;
  editContactField: (step: ContactFlowStep) => void;
  submitContactStepInput: (rawInput: string) => boolean;
  selectInquiryType: (option: InquiryTypeOption) => void;
  skipInquirySubject: () => void;
  confirmAndSendInquiry: () => void;
  finishContactFlow: () => void;
  clearValidationError: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

function createInitialMessages(): ChatMessageData[] {
  return [
    {
      id: "assistant-welcome",
      sender: "assistant",
      content: WELCOME_MESSAGE,
    },
  ];
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageData[]>(createInitialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const [contactStep, setContactStep] = useState<ContactFlowStep>("idle");
  const [inquiryDraft, setInquiryDraft] = useState<ContactInquiryDraft>(
    createEmptyInquiryDraft,
  );
  const [editingSingleField, setEditingSingleField] =
    useState<ContactFlowStep | null>(null);
  const [inquiryValidationError, setInquiryValidationError] = useState<
    string | null
  >(null);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const submittingInquiryRef = useRef(false);
  const isTypingRef = useRef(false);
  const replySequenceRef = useRef(0);
  const pendingVisitorInputRef = useRef<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const messageCounterRef = useRef(0);

  const nextId = useCallback((prefix: "visitor" | "assistant") => {
    return `${prefix}-${++messageCounterRef.current}`;
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    replySequenceRef.current += 1;
    isTypingRef.current = false;
    pendingVisitorInputRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  const scheduleAssistantTurn = useCallback(
    (options: {
      content: string;
      pendingInput?: string | null;
      onDeliver: () => void;
    }) => {
      clearPendingTimer();
      const token = ++replySequenceRef.current;
      const delayMs = computeAssistantReplyDelayMs(
        options.content,
        prefersReducedMotion,
      );

      pendingVisitorInputRef.current = options.pendingInput ?? null;
      isTypingRef.current = true;
      setIsTyping(true);

      typingTimerRef.current = window.setTimeout(() => {
        if (token !== replySequenceRef.current) {
          return;
        }
        typingTimerRef.current = null;
        isTypingRef.current = false;
        pendingVisitorInputRef.current = null;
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
    setInquiryDraft(createEmptyInquiryDraft());
    setEditingSingleField(null);
    setInquiryValidationError(null);
  }, []);

  const startContactFlow = useCallback(() => {
    if (isTypingRef.current || submittingInquiryRef.current) {
      return;
    }
    setInquiryDraft(createEmptyInquiryDraft());
    setEditingSingleField(null);
    setInquiryValidationError(null);

    const prompt = CONTACT_FLOW_PROMPTS.collecting_name;
    scheduleAssistantTurn({
      content: prompt,
      onDeliver: () => {
        setContactStep("collecting_name");
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("assistant"),
            sender: "assistant",
            content: prompt,
          },
        ]);
      },
    });
  }, [nextId, scheduleAssistantTurn]);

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
            id: nextId("assistant"),
            sender: "assistant",
            content: cancelMessage,
            followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
          },
        ]);
      },
    });
  }, [nextId, resetContactState, scheduleAssistantTurn]);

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
            id: nextId("assistant"),
            sender: "assistant",
            content: doneMessage,
            followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
          },
        ]);
      },
    });
  }, [nextId, resetContactState, scheduleAssistantTurn]);

  const goToPreviousContactStep = useCallback(() => {
    if (isTypingRef.current || submittingInquiryRef.current) {
      return;
    }
    setInquiryValidationError(null);
    if (editingSingleField) {
      setEditingSingleField(null);
      setContactStep("reviewing");
      return;
    }

    const previousStep = getPreviousContactStep(contactStep);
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
                id: nextId("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
      }
    }
  }, [contactStep, editingSingleField, nextId, scheduleAssistantTurn]);

  const editContactField = useCallback(
    (step: ContactFlowStep) => {
      if (
        isTypingRef.current ||
        submittingInquiryRef.current ||
        step === "idle" ||
        step === "reviewing" ||
        step === "sent"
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
              id: nextId("assistant"),
              sender: "assistant",
              content: prompt,
            },
          ]);
        },
      });
    },
    [nextId, scheduleAssistantTurn],
  );

  const clearValidationError = useCallback(() => {
    setInquiryValidationError(null);
  }, []);

  const submitContactStepInput = useCallback(
    (rawInput: string): boolean => {
      if (isTypingRef.current || submittingInquiryRef.current) {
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
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: result.value },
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
                id: nextId("assistant"),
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
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: result.value },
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
                id: nextId("assistant"),
                sender: "assistant",
                content: prompt,
              },
            ]);
          },
        });
        return true;
      }

      if (contactStep === "collecting_subject") {
        const result = validateSubject(rawInput);
        if (!result.valid) {
          setInquiryValidationError(result.error ?? "Invalid subject.");
          return false;
        }
        setInquiryValidationError(null);
        setInquiryDraft((prev) => ({ ...prev, subject: result.value }));

        const visitorEcho = result.value || "Skipped subject";
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: visitorEcho },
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
                id: nextId("assistant"),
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
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: result.value },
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
                id: nextId("assistant"),
                sender: "assistant",
                content: prompt,
              },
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
      editingSingleField,
      nextId,
      scheduleAssistantTurn,
    ],
  );

  const selectInquiryType = useCallback(
    (option: InquiryTypeOption) => {
      if (isTypingRef.current || submittingInquiryRef.current) {
        return;
      }
      setInquiryValidationError(null);
      setInquiryDraft((prev) => ({ ...prev, inquiryType: option }));
      setMessages((prev) => [
        ...prev,
        { id: nextId("visitor"), sender: "visitor", content: option },
      ]);

      const nextStep: ContactFlowStep = editingSingleField
        ? "reviewing"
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
              id: nextId("assistant"),
              sender: "assistant",
              content: prompt,
            },
          ]);
        },
      });
    },
    [editingSingleField, nextId, scheduleAssistantTurn],
  );

  const skipInquirySubject = useCallback(() => {
    if (isTypingRef.current || submittingInquiryRef.current) {
      return;
    }
    setInquiryValidationError(null);
    setInquiryDraft((prev) => ({ ...prev, subject: "" }));
    setMessages((prev) => [
      ...prev,
      { id: nextId("visitor"), sender: "visitor", content: "Skipped subject" },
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
            id: nextId("assistant"),
            sender: "assistant",
            content: prompt,
          },
        ]);
      },
    });
  }, [editingSingleField, nextId, scheduleAssistantTurn]);

  const confirmAndSendInquiry = useCallback(async () => {
    if (
      contactStep !== "reviewing" ||
      submittingInquiryRef.current ||
      isTypingRef.current
    ) {
      return;
    }

    submittingInquiryRef.current = true;
    setIsSubmittingInquiry(true);
    setInquiryValidationError(null);

    let delivered = false;
    try {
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
              id: nextId("assistant"),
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
  }, [contactStep, inquiryDraft, nextId, scheduleAssistantTurn]);

  const sendMessage = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) {
        return;
      }

      // Guard against duplicate consecutive submits of the exact same pending message.
      if (isTypingRef.current && pendingVisitorInputRef.current === trimmed) {
        return;
      }

      const lastMessage = messages[messages.length - 1];
      if (
        !isTypingRef.current &&
        contactStep === "idle" &&
        lastMessage?.offerInquiry &&
        isAffirmativeInquiryOfferReply(trimmed)
      ) {
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: trimmed },
        ]);
        startContactFlow();
        return;
      }

      const visitorMessage: ChatMessageData = {
        id: nextId("visitor"),
        sender: "visitor",
        content: trimmed,
      };
      setMessages((prev) => [...prev, visitorMessage]);

      const reply = getAssistantResponse(trimmed);
      scheduleAssistantTurn({
        content: reply.content,
        pendingInput: trimmed,
        onDeliver: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: reply.content,
              followUps: reply.followUps,
              links: reply.links,
              offerInquiry: reply.offerInquiry,
            },
          ]);
        },
      });
    },
    [contactStep, messages, nextId, scheduleAssistantTurn, startContactFlow],
  );

  const clearConversation = useCallback(() => {
    if (submittingInquiryRef.current) return;
    clearPendingTimer();
    setIsTyping(false);
    resetContactState();
    setMessages(createInitialMessages());
  }, [clearPendingTimer, resetContactState]);

  const value = useMemo<ChatContextValue>(
    () => ({
      isOpen,
      messages,
      isTyping,
      contactStep,
      inquiryDraft,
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
      cancelContactFlow,
      goToPreviousContactStep,
      editContactField,
      submitContactStepInput,
      selectInquiryType,
      skipInquirySubject,
      confirmAndSendInquiry,
      finishContactFlow,
      clearValidationError,
    }),
    [
      cancelContactFlow,
      clearConversation,
      clearValidationError,
      closeChat,
      confirmAndSendInquiry,
      contactStep,
      editContactField,
      editingSingleField,
      finishContactFlow,
      goToPreviousContactStep,
      inquiryDraft,
      inquiryValidationError,
      isOpen,
      isSubmittingInquiry,
      isTyping,
      messages,
      openChat,
      selectInquiryType,
      sendMessage,
      skipInquirySubject,
      startContactFlow,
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
