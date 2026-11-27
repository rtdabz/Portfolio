import { getConfiguredSocialLinks } from "@/data/social";
import type {
  ContactInquiryDraft,
  ContactInquiryPayload,
  InquirySubmissionResult,
  InquiryTypeOption,
} from "@/types/portfolio";

export function formatInquirySummaryText(payload: ContactInquiryPayload): string {
  const lines = [
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Inquiry Type: ${payload.inquiryType}`,
  ];

  if (payload.subject) {
    lines.push(`Subject: ${payload.subject}`);
  }

  lines.push("", "Message:", payload.message);
  return lines.join("\n");
}

function getConfiguredEmailAddress(): string | null {
  const emailChannel = getConfiguredSocialLinks().find(
    (link) => link.platform === "email",
  );
  if (!emailChannel) {
    return null;
  }
  return emailChannel.href.replace(/^mailto:/i, "").trim() || null;
}

export function buildMailtoHref(payload: ContactInquiryPayload): string | null {
  const targetEmail = getConfiguredEmailAddress();
  if (!targetEmail) {
    return null;
  }

  const subjectLine = payload.subject
    ? `[Portfolio Inquiry: ${payload.inquiryType}] ${payload.subject}`
    : `[Portfolio Inquiry: ${payload.inquiryType}] From ${payload.fullName}`;

  const body = formatInquirySummaryText(payload);
  return `mailto:${targetEmail}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
}

/**
 * Prepares a structured inquiry payload and returns an honest submission result.
 * Replace the return behavior with an API/email-service call when a backend
 * or email integration is connected.
 */
export function submitPortfolioInquiry(
  draft: ContactInquiryDraft,
): InquirySubmissionResult {
  const payload: ContactInquiryPayload = {
    fullName: draft.fullName.trim(),
    email: draft.email.trim(),
    inquiryType: (draft.inquiryType || "General Inquiry") as InquiryTypeOption,
    ...(draft.subject.trim() ? { subject: draft.subject.trim() } : {}),
    message: draft.message.trim(),
    preparedAt: new Date().toISOString(),
  };

  return {
    delivered: false,
    status: "not_configured",
    payload,
    mailtoHref: buildMailtoHref(payload),
    summaryText: formatInquirySummaryText(payload),
  };
}
