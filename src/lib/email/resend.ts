import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const DELIVERED_EVENTS = new Set(["delivered", "opened", "clicked"]);
const FAILED_EVENTS = new Set(["bounced", "failed", "suppressed", "canceled"]);

export const DELIVERY_PENDING_MESSAGE =
  "Delivery is still pending. Select Confirm & Send again to check its status.";
export const DELIVERY_UNCONFIRMED_MESSAGE =
  "We couldn't confirm delivery. Please try again to check your inquiry.";

export interface SendResendEmailOptions {
  to: string | string[];
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
  idempotencySeed?: string;
  confirmDeliveryStatus?: boolean;
}

export type SendResendEmailResult =
  | { delivered: true; id: string }
  | { delivered: false; status: number; error: string };

const EMAIL_CONFIG_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9]+(?:[.-][a-z0-9]+)*\.[a-z0-9]{2,}$/i;

export function getEmailConfig(): {
  apiKey: string;
  ownerEmail: string;
  fromEmail: string;
} | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const ownerEmail = process.env.CONTACT_EMAIL?.trim() ?? "";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !ownerEmail || !EMAIL_CONFIG_PATTERN.test(ownerEmail)) {
    return null;
  }

  return { apiKey, ownerEmail, fromEmail };
}

async function confirmEmailDelivery(
  id: string,
  authorization: string,
): Promise<SendResendEmailResult> {
  const signal = AbortSignal.timeout(9_000);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await delay(1_500, undefined, { signal });
    const response = await fetch(
      `${RESEND_EMAILS_URL}/${encodeURIComponent(id)}`,
      {
        cache: "no-store",
        headers: { Authorization: authorization },
        signal,
      },
    );

    if (
      response.status === 404 ||
      response.status === 429 ||
      response.status >= 500
    ) {
      continue;
    }

    if (!response.ok) {
      console.error("Resend delivery status request failed", response.status);
      return { delivered: false, status: 502, error: DELIVERY_UNCONFIRMED_MESSAGE };
    }

    const { last_event: event } = await response.json();
    if (DELIVERED_EVENTS.has(event)) {
      return { delivered: true, id };
    }
    if (FAILED_EVENTS.has(event)) {
      return {
        delivered: false,
        status: 502,
        error: "Your inquiry couldn't be delivered to Richie's email address.",
      };
    }
  }

  return { delivered: false, status: 202, error: DELIVERY_PENDING_MESSAGE };
}

/**
 * Shared server-only Resend email transport used across contact inquiries and
 * appointment workflow notifications.
 */
export async function sendResendEmail(
  options: SendResendEmailOptions,
): Promise<SendResendEmailResult> {
  const config = getEmailConfig();
  if (!config) {
    console.error("Email configuration is missing or invalid");
    return {
      delivered: false,
      status: 503,
      error: "Email delivery is unavailable right now. Please try again later.",
    };
  }

  const recipients = Array.isArray(options.to) ? options.to : [options.to];
  const payload: Record<string, unknown> = {
    from: config.fromEmail,
    to: recipients,
    subject: options.subject,
    text: options.text,
  };

  if (options.replyTo) {
    payload.reply_to = options.replyTo;
  }
  if (options.html) {
    payload.html = options.html;
  }

  const body = JSON.stringify(payload);
  const idempotencyHash = createHash("sha256")
    .update(options.idempotencySeed ? `${options.idempotencySeed}:${body}` : body)
    .digest("hex");
  const authorization = `Bearer ${config.apiKey}`;

  try {
    const response = await fetch(RESEND_EMAILS_URL, {
      method: "POST",
      headers: {
        Authorization: authorization,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio/${idempotencyHash}`,
      },
      body,
      signal: AbortSignal.timeout(7_000),
    });

    if (response.status === 409) {
      return { delivered: false, status: 202, error: DELIVERY_PENDING_MESSAGE };
    }
    if (!response.ok) {
      console.error("Resend send request failed", response.status);
      return {
        delivered: false,
        status: 502,
        error: "We couldn't send the email right now. Please try again later.",
      };
    }

    const { id } = await response.json();
    if (typeof id !== "string" || !id) {
      return {
        delivered: false,
        status: 502,
        error: DELIVERY_UNCONFIRMED_MESSAGE,
      };
    }

    if (options.confirmDeliveryStatus) {
      return await confirmEmailDelivery(id, authorization);
    }

    return { delivered: true, id };
  } catch {
    console.error("Resend send request could not be completed");
    return {
      delivered: false,
      status: 502,
      error: DELIVERY_UNCONFIRMED_MESSAGE,
    };
  }
}
