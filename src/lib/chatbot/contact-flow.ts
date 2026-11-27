import type { ContactInquiryDraft, ContactFlowStep } from "@/types/portfolio";

export function createEmptyInquiryDraft(): ContactInquiryDraft {
  return {
    fullName: "",
    email: "",
    inquiryType: "",
    subject: "",
    message: "",
  };
}

export interface FieldValidationResult {
  valid: boolean;
  value: string;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateFullName(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, value: "", error: "Please enter your full name." };
  }
  if (trimmed.length < 2) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter at least 2 characters for your name.",
    };
  }
  return { valid: true, value: trimmed };
}

export function validateEmailAddress(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, value: "", error: "Please enter your email address." };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a valid email address (for example, name@example.com).",
    };
  }
  return { valid: true, value: trimmed };
}

export function validateSubject(input: string): FieldValidationResult {
  return { valid: true, value: input.trim() };
}

export function validateInquiryMessage(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, value: "", error: "Please enter a message for Richie." };
  }
  if (trimmed.length < 5) {
    return {
      valid: false,
      value: trimmed,
      error: "Please share a brief message (at least 5 characters).",
    };
  }
  return { valid: true, value: trimmed };
}

export const CONTACT_FLOW_PROMPTS: Record<
  Exclude<ContactFlowStep, "idle">,
  string
> = {
  collecting_name:
    "I'd be happy to help you prepare an inquiry for Richie. I'll collect only your name, email address, inquiry type, an optional subject, and your message so you can review everything before sending — and you can edit or cancel at any time.\n\nFirst, what is your full name?",
  collecting_email: "Thanks! What is your email address?",
  collecting_inquiry_type: "What type of inquiry is this? Choose an option below:",
  collecting_subject:
    "Would you like to add a subject for your inquiry? You can type one or skip this step.",
  collecting_message: "What message would you like to include for Richie?",
  reviewing:
    "Here is a summary of your inquiry. Please review the details and either edit them or confirm to continue.",
  ready_to_send:
    "Your inquiry has been prepared, though direct automated submission is not configured yet because this portfolio currently runs without a backend or email service.",
};

export const CONTACT_STEP_METADATA: Partial<
  Record<ContactFlowStep, { stepNumber: number; totalSteps: number; label: string }>
> = {
  collecting_name: { stepNumber: 1, totalSteps: 5, label: "Full Name" },
  collecting_email: { stepNumber: 2, totalSteps: 5, label: "Email Address" },
  collecting_inquiry_type: { stepNumber: 3, totalSteps: 5, label: "Inquiry Type" },
  collecting_subject: { stepNumber: 4, totalSteps: 5, label: "Subject (Optional)" },
  collecting_message: { stepNumber: 5, totalSteps: 5, label: "Message" },
};

export function getPreviousContactStep(
  step: ContactFlowStep,
): ContactFlowStep | null {
  switch (step) {
    case "collecting_email":
      return "collecting_name";
    case "collecting_inquiry_type":
      return "collecting_email";
    case "collecting_subject":
      return "collecting_inquiry_type";
    case "collecting_message":
      return "collecting_subject";
    case "reviewing":
      return "collecting_message";
    default:
      return null;
  }
}

const AFFIRMATIVE_PATTERN = /^(yes|yeah|yep|sure|ok|okay|please|go ahead|start|start inquiry|yes please)$/i;
const CANCEL_PATTERN = /^(cancel|stop|nevermind|never mind|exit|quit)$/i;

export function isAffirmativeInquiryOfferReply(input: string): boolean {
  return AFFIRMATIVE_PATTERN.test(input.trim());
}

export function isCancelContactFlowReply(input: string): boolean {
  return CANCEL_PATTERN.test(input.trim());
}
