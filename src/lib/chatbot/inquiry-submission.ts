import type { ContactInquiryDraft } from "@/types/portfolio";

export const EMAIL_UNAVAILABLE =
  "Your inquiry hasn't been sent. Open it in your email app and send it from there.";

export function formatPreferredTime(value: string) {
  return `${value.slice(0, 10)} at ${value.slice(11, 16)} (UTC${value.slice(16)})`;
}

export function formatInquirySummaryText(payload: ContactInquiryDraft): string {
  const lines = [
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Inquiry Type: ${payload.inquiryType}`,
  ];

  if (payload.subject) {
    lines.push(`Subject: ${payload.subject}`);
  }

  if (payload.preferredAt) {
    lines.push(`Preferred follow-up: ${formatPreferredTime(payload.preferredAt)}`);
  }

  lines.push("", "Message:", payload.message);
  return lines.join("\n");
}

export async function submitPortfolioInquiry(
  draft: ContactInquiryDraft,
): Promise<{ delivered: true } | { delivered: false; error: string }> {
  const fallback =
    "We couldn't confirm delivery. Please try again to check your inquiry.";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
      signal: AbortSignal.timeout(20_000),
    });
    if (response.status === 503) {
      return { delivered: false, error: EMAIL_UNAVAILABLE };
    }
    const result = await response.json();
    if (response.ok && result?.delivered === true) {
      return { delivered: true };
    }
    return {
      delivered: false,
      error: typeof result?.error === "string" ? result.error : fallback,
    };
  } catch {
    return { delivered: false, error: fallback };
  }
}
