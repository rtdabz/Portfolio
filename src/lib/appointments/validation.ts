import type { FieldValidationResult } from "@/lib/chatbot/contact-flow";

const PHONE_PATTERN = /^[+]?[\d\s().-]{7,24}$/;

export function validateContactNumber(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: "",
      error: "Please enter your contact number.",
    };
  }

  const digitCount = trimmed.replace(/\D/g, "").length;
  if (!PHONE_PATTERN.test(trimmed) || digitCount < 7 || digitCount > 15) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a valid contact number (e.g., +63 985 189 3711).",
    };
  }

  return { valid: true, value: trimmed };
}

export function validateMeetingPurpose(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: "",
      error: "Please share your preferred meeting purpose.",
    };
  }

  if (trimmed.length < 3) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter at least 3 characters for the meeting purpose.",
    };
  }

  if (trimmed.length > 160 || /[\r\n\0]/.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please keep the meeting purpose to a single line under 160 characters.",
    };
  }

  return { valid: true, value: trimmed };
}

export function validateMeetingLocation(input: string): FieldValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: "",
      error: "Please enter a preferred meeting location.",
    };
  }

  if (trimmed.length < 4) {
    return {
      valid: false,
      value: trimmed,
      error: "Please provide a clearer meeting location (at least 4 characters).",
    };
  }

  if (trimmed.length > 240 || /[\r\n\0]/.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please keep the meeting location to a single line under 240 characters.",
    };
  }

  return { valid: true, value: trimmed };
}

export function intervalsOverlap(
  aStartMs: number,
  aEndMs: number,
  bStartMs: number,
  bEndMs: number,
): boolean {
  return aStartMs < bEndMs && aEndMs > bStartMs;
}
