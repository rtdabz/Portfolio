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
import { getAssistantResponse } from "@/lib/chatbot/responses";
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
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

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
    clearPendingTimer();
    setIsTyping(false);
    setInquiryDraft(createEmptyInquiryDraft());
    setEditingSingleField(null);
    setInquiryValidationError(null);
    setContactStep("collecting_name");
    setMessages((prev) => [
      ...prev,
      {
        id: nextId("assistant"),
        sender: "assistant",
        content: CONTACT_FLOW_PROMPTS.collecting_name,
      },
    ]);
  }, [clearPendingTimer, nextId]);

  const cancelContactFlow = useCallback(() => {
    if (submittingInquiryRef.current) return;
    clearPendingTimer();
    setIsTyping(false);
    resetContactState();
    setMessages((prev) => [
      ...prev,
      {
        id: nextId("assistant"),
        sender: "assistant",
        content:
          "Contact inquiry canceled. You can continue asking about Richie's background, projects, skills, or start a new inquiry anytime.",
        followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
      },
    ]);
  }, [clearPendingTimer, nextId, resetContactState]);

  const finishContactFlow = useCallback(() => {
    resetContactState();
    setMessages((prev) => [
      ...prev,
      {
        id: nextId("assistant"),
        sender: "assistant",
        content:
          "You're back in normal chat mode. What else would you like to know about Richie?",
        followUps: INITIAL_SUGGESTED_QUESTIONS.slice(0, 3),
      },
    ]);
  }, [nextId, resetContactState]);

  const goToPreviousContactStep = useCallback(() => {
    setInquiryValidationError(null);
    if (editingSingleField) {
      setEditingSingleField(null);
      setContactStep("reviewing");
      return;
    }

    const previousStep = getPreviousContactStep(contactStep);
    if (previousStep) {
      setContactStep(previousStep);
      const prompt =
        previousStep !== "idle" ? CONTACT_FLOW_PROMPTS[previousStep] : undefined;
      if (prompt) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("assistant"),
            sender: "assistant",
            content: prompt,
          },
        ]);
      }
    }
  }, [contactStep, editingSingleField, nextId]);

  const editContactField = useCallback(
    (step: ContactFlowStep) => {
      if (
        submittingInquiryRef.current ||
        step === "idle" ||
        step === "reviewing" ||
        step === "sent"
      ) {
        return;
      }
      setInquiryValidationError(null);
      setEditingSingleField(step);
      setContactStep(step);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("assistant"),
          sender: "assistant",
          content: CONTACT_FLOW_PROMPTS[step],
        },
      ]);
    },
    [nextId],
  );

  const clearValidationError = useCallback(() => {
    setInquiryValidationError(null);
  }, []);

  const submitContactStepInput = useCallback(
    (rawInput: string): boolean => {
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

        if (editingSingleField) {
          setEditingSingleField(null);
          setContactStep("reviewing");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: result.value },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.reviewing,
            },
          ]);
        } else {
          setContactStep("collecting_email");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: result.value },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.collecting_email,
            },
          ]);
        }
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

        if (editingSingleField) {
          setEditingSingleField(null);
          setContactStep("reviewing");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: result.value },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.reviewing,
            },
          ]);
        } else {
          setContactStep("collecting_inquiry_type");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: result.value },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.collecting_inquiry_type,
            },
          ]);
        }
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
        if (editingSingleField) {
          setEditingSingleField(null);
          setContactStep("reviewing");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: visitorEcho },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.reviewing,
            },
          ]);
        } else {
          setContactStep("collecting_message");
          setMessages((prev) => [
            ...prev,
            { id: nextId("visitor"), sender: "visitor", content: visitorEcho },
            {
              id: nextId("assistant"),
              sender: "assistant",
              content: CONTACT_FLOW_PROMPTS.collecting_message,
            },
          ]);
        }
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
        setEditingSingleField(null);
        setContactStep("reviewing");
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: result.value },
          {
            id: nextId("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.reviewing,
          },
        ]);
        return true;
      }

      return false;
    },
    [cancelContactFlow, contactStep, editingSingleField, nextId],
  );

  const selectInquiryType = useCallback(
    (option: InquiryTypeOption) => {
      setInquiryValidationError(null);
      setInquiryDraft((prev) => ({ ...prev, inquiryType: option }));

      if (editingSingleField) {
        setEditingSingleField(null);
        setContactStep("reviewing");
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: option },
          {
            id: nextId("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.reviewing,
          },
        ]);
      } else {
        setContactStep("collecting_subject");
        setMessages((prev) => [
          ...prev,
          { id: nextId("visitor"), sender: "visitor", content: option },
          {
            id: nextId("assistant"),
            sender: "assistant",
            content: CONTACT_FLOW_PROMPTS.collecting_subject,
          },
        ]);
      }
    },
    [editingSingleField, nextId],
  );

  const skipInquirySubject = useCallback(() => {
    setInquiryValidationError(null);
    setInquiryDraft((prev) => ({ ...prev, subject: "" }));

    if (editingSingleField) {
      setEditingSingleField(null);
      setContactStep("reviewing");
      setMessages((prev) => [
        ...prev,
        { id: nextId("visitor"), sender: "visitor", content: "Skipped subject" },
        {
          id: nextId("assistant"),
          sender: "assistant",
          content: CONTACT_FLOW_PROMPTS.reviewing,
        },
      ]);
    } else {
      setContactStep("collecting_message");
      setMessages((prev) => [
        ...prev,
        { id: nextId("visitor"), sender: "visitor", content: "Skipped subject" },
        {
          id: nextId("assistant"),
          sender: "assistant",
          content: CONTACT_FLOW_PROMPTS.collecting_message,
        },
      ]);
    }
  }, [editingSingleField, nextId]);

  const confirmAndSendInquiry = useCallback(async () => {
    if (contactStep !== "reviewing" || submittingInquiryRef.current) return;

    submittingInquiryRef.current = true;
    setIsSubmittingInquiry(true);
    setInquiryValidationError(null);

    try {
      const result = await submitPortfolioInquiry(inquiryDraft);
      if (!result.delivered) {
        setInquiryValidationError(result.error);
        return;
      }

      setContactStep("sent");
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("assistant"),
          sender: "assistant",
          content: CONTACT_FLOW_PROMPTS.sent,
        },
      ]);
    } finally {
      submittingInquiryRef.current = false;
      setIsSubmittingInquiry(false);
    }
  }, [contactStep, inquiryDraft, nextId]);

  const sendMessage = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed || isTyping) {
        return;
      }

      const lastMessage = messages[messages.length - 1];
      if (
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

      clearPendingTimer();

      const visitorMessage: ChatMessageData = {
        id: nextId("visitor"),
        sender: "visitor",
        content: trimmed,
      };

      setMessages((prev) => [...prev, visitorMessage]);
      setIsTyping(true);

      const replyDelayMs = prefersReducedMotion ? 50 : 380;

      typingTimerRef.current = window.setTimeout(() => {
        const reply = getAssistantResponse(trimmed);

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
        setIsTyping(false);
        typingTimerRef.current = null;
      }, replyDelayMs);
    },
    [
      clearPendingTimer,
      contactStep,
      isTyping,
      messages,
      nextId,
      prefersReducedMotion,
      startContactFlow,
    ],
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
