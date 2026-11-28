import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { INQUIRY_TYPE_OPTIONS } from "@/data/chatbot-knowledge";
import {
  validateEmailAddress,
  validateFullName,
  validateInquiryMessage,
  validateSubject,
} from "@/lib/chatbot/contact-flow";
import { formatInquirySummaryText } from "@/lib/chatbot/inquiry-submission";
import type { ContactInquiryDraft } from "@/types/portfolio";

export const maxDuration = 20;

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const MAX_ATTEMPTS = 5;
const MAX_TRACKED_CLIENTS = 1024;
const MAX_BODY_BYTES = 32 * 1024;
const DELIVERED_EVENTS = new Set(["delivered", "opened", "clicked"]);
const FAILED_EVENTS = new Set(["bounced", "failed", "suppressed", "canceled"]);
const DELIVERY_PENDING =
  "Delivery is still pending. Select Confirm & Send again to check its status.";
const DELIVERY_UNCONFIRMED =
  "We couldn't confirm delivery. Please try again to check your inquiry.";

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

  const { fullName, email, inquiryType, subject = "", message } =
    body as Partial<Record<keyof ContactInquiryDraft, unknown>>;
  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return "Please submit a valid inquiry.";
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
    message: messageResult.value,
  };
}

function fail(error: string, status: number) {
  return Response.json({ delivered: false, error }, { status });
}

async function confirmDelivery(id: string, authorization: string) {
  const signal = AbortSignal.timeout(9_000);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await delay(1_500, undefined, { signal });
    const response = await fetch(`${RESEND_EMAILS_URL}/${encodeURIComponent(id)}`, {
      cache: "no-store",
      headers: { Authorization: authorization },
      signal,
    });

    if (response.status === 404 || response.status === 429 || response.status >= 500) {
      continue;
    }
    if (!response.ok) {
      console.error("Resend delivery status request failed", response.status);
      return fail(DELIVERY_UNCONFIRMED, 502);
    }

    const { last_event: event } = await response.json();
    if (DELIVERED_EVENTS.has(event)) return Response.json({ delivered: true });
    if (FAILED_EVENTS.has(event)) {
      return fail("Your inquiry couldn't be delivered to Richie's email address.", 502);
    }
  }

  return fail(DELIVERY_PENDING, 202);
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

  const recipient = process.env.CONTACT_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || !recipient || !validateEmailAddress(recipient).valid) {
    console.error("Contact email configuration is missing or invalid");
    return fail("Email delivery is unavailable right now. Please try again later.", 503);
  }

  const body = JSON.stringify({
    from: process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>",
    to: [recipient],
    reply_to: inquiry.email,
    subject: inquiry.subject || `Portfolio Inquiry: ${inquiry.inquiryType}`,
    text: formatInquirySummaryText(inquiry),
  });
  // Identical inquiries keep the same key across retries and Vercel instances.
  const idempotencyKey = `portfolio-inquiry/${createHash("sha256").update(body).digest("hex")}`;
  const authorization = `Bearer ${apiKey}`;

  try {
    const response = await fetch(RESEND_EMAILS_URL, {
      method: "POST",
      headers: {
        Authorization: authorization,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body,
      signal: AbortSignal.timeout(7_000),
    });
    if (response.status === 409) return fail(DELIVERY_PENDING, 202);
    if (!response.ok) {
      console.error("Resend send request failed", response.status);
      return fail("We couldn't send your inquiry. Please try again later.", 502);
    }

    const { id } = await response.json();
    if (typeof id !== "string" || !id) {
      return fail(DELIVERY_UNCONFIRMED, 502);
    }
    return await confirmDelivery(id, authorization);
  } catch {
    console.error("Resend send or delivery status request could not be completed");
    return fail(DELIVERY_UNCONFIRMED, 502);
  }
}
