import type { ContactInquiryDraft, ContactFlowStep } from "@/types/portfolio";

export type InquiryMode = "contact" | "appointment";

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

const EMAIL_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9]+(?:[.-][a-z0-9]+)*\.[a-z0-9]{2,}$/i;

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
  if (trimmed.length > 120) {
    return {
      valid: false,
      value: trimmed,
      error: "Please keep your name to 120 characters or fewer.",
    };
  }
  return { valid: true, value: trimmed };
}

export function validateEmailAddress(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, value: "", error: "Please enter your email address." };
  }
  if (trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a valid email address (for example, name@example.com).",
    };
  }
  return { valid: true, value: trimmed };
}

function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}

export function localDateInput(date: Date) {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

const FIRST_HOUR = 8;
const LAST_HOUR = 20;
const INTERVAL_MINUTES = 30;

export const FOLLOW_UP_TIMES = Array.from(
  { length: ((LAST_HOUR - FIRST_HOUR) * 60) / INTERVAL_MINUTES + 1 },
  (_, index) => {
    const minutes = FIRST_HOUR * 60 + index * INTERVAL_MINUTES;
    const hour = Math.floor(minutes / 60);
    const minute = twoDigits(minutes % 60);
    return {
      value: `${twoDigits(hour)}:${minute}`,
      label: `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`,
    };
  },
);

export function followUpDays(now: Date) {
  // Once today's final slot passes, offer ten days starting tomorrow.
  const first = now.getDate() + Number(now.getHours() >= LAST_HOUR);
  return Array.from({ length: 10 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), first + index, 12);
    return { value: localDateInput(date), date };
  });
}

function isValidDateInput(value: string) {
  const date = new Date(value + "T00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
}

// Keep the visitor's wall time and the UTC offset on the selected day.
export function preferredTimeInput(day: string, time: string) {
  const date = new Date(`${day}T${time}`);
  const clock = `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
  if (localDateInput(date) !== day || clock !== time) return null;

  const offset = -date.getTimezoneOffset();
  const hours = twoDigits(Math.floor(Math.abs(offset) / 60));
  const minutes = twoDigits(Math.abs(offset) % 60);
  return `${day}T${time}${offset < 0 ? "-" : "+"}${hours}:${minutes}`;
}

export function isFuturePreference(value: unknown): value is string {
  return typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00)$/.test(value) &&
    FOLLOW_UP_TIMES.some((slot) => slot.value === value.slice(11, 16)) &&
    isValidDateInput(value.slice(0, 10)) && Date.parse(value) > Date.now();
}

export function validateSubject(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (trimmed.length > 160 || /[\r\n\0]/.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a single-line subject of 160 characters or fewer.",
    };
  }
  return { valid: true, value: trimmed };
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
  if (trimmed.length > 4000) {
    return {
      valid: false,
      value: trimmed,
      error: "Please keep your message to 4,000 characters or fewer.",
    };
  }
  return { valid: true, value: trimmed };
}

export const APPOINTMENT_REQUEST_START_PROMPT =
  "I'd be happy to help you request an appointment with Richie. I'll collect your name, email address, contact number, inquiry type, preferred meeting purpose, and notes so Richie can review and approve your request via email.\n\nFirst, what is your full name?";

export const CONTACT_FLOW_PROMPTS: Record<
  Exclude<ContactFlowStep, "idle">,
  string
> = {
  collecting_name:
    "Let's prepare your inquiry for Richie. You can suggest a date and time for a reply and review everything before sending.\n\nFirst, what is your full name?",
  collecting_email: "Thanks! What is your email address?",
  collecting_phone: "What contact number can Richie reach you at?",
  collecting_inquiry_type: "What type of inquiry is this? Choose an option below:",
  collecting_subject:
    "Would you like to add a subject for your inquiry? You can type one or skip this step.",
  collecting_date:
    "When would you like Richie to follow up? Pick a date or skip to your message. This is a preference and doesn't reserve a meeting.",
  collecting_time:
    "Choose a follow-up time from 8 AM to 8 PM in your local time zone.",
  collecting_purpose:
    "What is your preferred meeting purpose? Choose a suggestion below or type your own:",
  collecting_message:
    "What message or details would you like to include for Richie?",
  reviewing:
    "Here is a summary of your details. Please review them and either edit a field or confirm to continue.",
  sent: "Your inquiry was delivered to Richie's email address. Thanks for reaching out!",
  appointment_pending:
    "Your meeting request has been emailed to Richie with Accept and Decline options. Once he clicks Accept, you'll receive an email link to choose an available time slot and confirm your session here.",
  appointment_declined:
    "Richie has declined this meeting request, so the appointment request is now closed. Please feel free to ask other questions or send a general message anytime.",
  appointment_cancelled:
    "Your appointment has been cancelled and removed from Google Calendar. Confirmation emails have been sent to both you and Richie.",
  scheduling_mode:
    "Great news — Richie approved your meeting request! Would you prefer an Online Session or a Face-to-Face Session?",
  scheduling_platform:
    "Which online platform would you like to use? Choose Google Meet (auto-generates a link upon confirmation) or Another Online Platform.",
  scheduling_slot:
    "Please choose an open date and time from Richie's available calendar slots below:",
  scheduling_location:
    "Where would you like to hold the face-to-face meeting? Please enter your preferred location (city, venue, cafe, or office address):",
  scheduling_location_confirm:
    "Please confirm that you agree to the proposed meeting location below before finalizing your appointment:",
  scheduling_review:
    "Please review your complete appointment schedule below and click Confirm Appointment to lock it in on Google Calendar:",
  appointment_confirmed:
    "Your appointment is confirmed! It has been added to Google Calendar, and confirmation details have been emailed to both you and Richie.",
  rescheduling_slot:
    "Please select a new available date and time slot below to reschedule your confirmed appointment:",
  cancelling_confirm:
    "Are you sure you want to cancel this confirmed appointment? Confirming will delete the calendar event and notify both you and Richie.",
};

export const CONTACT_STEP_METADATA: Partial<
  Record<ContactFlowStep, { stepNumber: number; totalSteps: number; label: string }>
> = {
  collecting_name: { stepNumber: 1, totalSteps: 7, label: "Full Name" },
  collecting_email: { stepNumber: 2, totalSteps: 7, label: "Email Address" },
  collecting_inquiry_type: { stepNumber: 3, totalSteps: 7, label: "Inquiry Type" },
  collecting_subject: { stepNumber: 4, totalSteps: 7, label: "Subject (Optional)" },
  collecting_date: { stepNumber: 5, totalSteps: 7, label: "Preferred Date" },
  collecting_time: { stepNumber: 6, totalSteps: 7, label: "Preferred Time" },
  collecting_message: { stepNumber: 7, totalSteps: 7, label: "Message" },
};

const APPOINTMENT_COLLECTION_METADATA: Partial<
  Record<ContactFlowStep, { stepNumber: number; totalSteps: number; label: string }>
> = {
  collecting_name: { stepNumber: 1, totalSteps: 6, label: "Full Name" },
  collecting_email: { stepNumber: 2, totalSteps: 6, label: "Email Address" },
  collecting_phone: { stepNumber: 3, totalSteps: 6, label: "Contact Number" },
  collecting_inquiry_type: { stepNumber: 4, totalSteps: 6, label: "Inquiry Type" },
  collecting_purpose: { stepNumber: 5, totalSteps: 6, label: "Meeting Purpose" },
  collecting_message: { stepNumber: 6, totalSteps: 6, label: "Notes / Message" },
};

export function getContactStepMetadata(
  step: ContactFlowStep,
  mode: InquiryMode = "contact",
): { stepNumber: number; totalSteps: number; label: string } | null {
  if (mode === "appointment" && APPOINTMENT_COLLECTION_METADATA[step]) {
    return APPOINTMENT_COLLECTION_METADATA[step] ?? null;
  }
  return CONTACT_STEP_METADATA[step] ?? null;
}

export function getPreviousContactStep(
  step: ContactFlowStep,
  mode: InquiryMode = "contact",
): ContactFlowStep | null {
  switch (step) {
    case "collecting_email":
      return "collecting_name";
    case "collecting_phone":
      return "collecting_email";
    case "collecting_inquiry_type":
      return mode === "appointment" ? "collecting_phone" : "collecting_email";
    case "collecting_subject":
      return "collecting_inquiry_type";
    case "collecting_purpose":
      return "collecting_inquiry_type";
    case "collecting_date":
      return "collecting_subject";
    case "collecting_time":
      return "collecting_date";
    case "collecting_message":
      return mode === "appointment" ? "collecting_purpose" : "collecting_time";
    case "reviewing":
      return "collecting_message";
    case "scheduling_platform":
      return "scheduling_mode";
    case "scheduling_location":
      return "scheduling_slot";
    case "scheduling_location_confirm":
      return "scheduling_location";
    case "rescheduling_slot":
    case "cancelling_confirm":
      return "appointment_confirmed";
    default:
      return null;
  }
}

const AFFIRMATIVE_PATTERN = /^(yes|yeah|yep|sure|ok|okay|please|go ahead|start|start inquiry|yes please)$/i;
const APPOINTMENT_AFFIRMATIVE_PATTERN = /^(schedule|schedule meeting|schedule a meeting|book|book meeting|book appointment|appointment|set a meeting)$/i;
const CANCEL_PATTERN = /^(cancel|stop|nevermind|never mind|exit|quit)$/i;

export function isAffirmativeInquiryOfferReply(input: string): boolean {
  return AFFIRMATIVE_PATTERN.test(input.trim());
}

export function isAffirmativeAppointmentOfferReply(input: string): boolean {
  return APPOINTMENT_AFFIRMATIVE_PATTERN.test(input.trim());
}

export function isCancelContactFlowReply(input: string): boolean {
  return CANCEL_PATTERN.test(input.trim());
}
