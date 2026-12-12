import { INQUIRY_TYPE_OPTIONS } from "@/data/chatbot-knowledge";
import {
  isFuturePreference,
  validateEmailAddress,
  validateFullName,
  validateInquiryMessage,
  validateSubject,
} from "@/lib/chatbot/contact-flow";
import { formatInquirySummaryText } from "@/lib/chatbot/inquiry-submission";
import { getEmailConfig, sendResendEmail } from "@/lib/email/resend";
import type { ContactInquiryDraft } from "@/types/portfolio";

export const maxDuration = 20;

const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const MAX_ATTEMPTS = 5;
const MAX_TRACKED_CLIENTS = 1024;
const MAX_BODY_BYTES = 32 * 1024;

const attemptsByClient = new Map<string, number>();
let windowEndsAt = Date.now() + RATE_LIMIT_WINDOW_MS;

function exceedsRateLimit(request: Request): boolean {
  const now = Date.now();
  if (now >= windowEndsAt) {
    attemptsByClient.clear();
    windowEndsAt = now + RATE_LIMIT_WINDOW_MS;
  }

  const client =
    (process.env.VERCEL === "1" && request.headers.get("x-vercel-forwarded-for")) ||
    "local";
  const attempts = attemptsByClient.get(client) ?? 0;
  if (
    attempts >= MAX_ATTEMPTS ||
    (attempts === 0 && attemptsByClient.size >= MAX_TRACKED_CLIENTS)
  ) {
    return true;
  }

  attemptsByClient.set(client, attempts + 1);
  return false;
}

async function readInquiry(request: Request): Promise<ContactInquiryDraft | string> {
  if (!request.body) return "Please submit a valid inquiry.";
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return "Your inquiry is too large.";
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let json = "";
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) return "Your inquiry is too large.";
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  const body: unknown = JSON.parse(json + decoder.decode());
  if (!body || typeof body !== "object") {
    return "Please submit a valid inquiry.";
  }

  const { fullName, email, inquiryType, subject = "", preferredAt, message } =
    body as Partial<Record<keyof ContactInquiryDraft, unknown>>;
  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return "Please submit a valid inquiry.";
  }

  if (preferredAt !== undefined && !isFuturePreference(preferredAt)) {
    return "Please edit your preferred date and time to choose a future time or skip it.";
  }

  const validInquiryType = INQUIRY_TYPE_OPTIONS.find((option) => option === inquiryType);
  if (!validInquiryType) return "Please choose an inquiry type.";

  const nameResult = validateFullName(fullName);
  const emailResult = validateEmailAddress(email);
  const subjectResult = validateSubject(subject);
  const messageResult = validateInquiryMessage(message);
  const invalid = [nameResult, emailResult, subjectResult, messageResult].find(
    (result) => !result.valid,
  );
  if (invalid) return invalid.error ?? "Please submit a valid inquiry.";

  return {
    fullName: nameResult.value,
    email: emailResult.value,
    inquiryType: validInquiryType,
    subject: subjectResult.value,
    preferredAt,
    message: messageResult.value,
  };
}

function fail(error: string, status: number) {
  return Response.json({ delivered: false, error }, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  const fetchSite = request.headers.get("sec-fetch-site");
  if (contentType !== "application/json" || (fetchSite && fetchSite !== "same-origin")) {
    return fail("Please send your inquiry from the portfolio chatbot.", 400);
  }
  if (exceedsRateLimit(request)) {
    return fail("Too many inquiry attempts. Please wait a few minutes and try again.", 429);
  }

  const inquiry = await readInquiry(request).catch(() => "Please submit a valid inquiry.");
  if (typeof inquiry === "string") return fail(inquiry, 400);

  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    console.error("Contact email configuration is missing or invalid");
    return fail("Email delivery is unavailable right now. Please try again later.", 503);
  }

  const result = await sendResendEmail({
    to: emailConfig.ownerEmail,
    replyTo: inquiry.email,
    subject: inquiry.subject || `Portfolio Inquiry: ${inquiry.inquiryType}`,
    text: formatInquirySummaryText(inquiry),
    idempotencySeed: "portfolio-inquiry",
    confirmDeliveryStatus: true,
  });

  if (!result.delivered) {
    return fail(result.error, result.status);
  }

  return Response.json({ delivered: true });
}
