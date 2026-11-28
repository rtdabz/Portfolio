import { randomUUID } from "node:crypto";
import { INQUIRY_TYPE_OPTIONS } from "@/data/chatbot-knowledge";
import { getAppBaseUrl, sendOwnerApprovalRequestEmail } from "@/lib/appointments/emails";
import {
  exceedsAppointmentRateLimit,
  isSameOriginJsonRequest,
  readBoundedJsonBody,
} from "@/lib/appointments/http";
import {
  createAppointmentRecord,
  sanitizeAppointmentSession,
} from "@/lib/appointments/store";
import {
  createSignedAppointmentToken,
  createTokenId,
  getActionTtlMs,
} from "@/lib/appointments/tokens";
import {
  validateContactNumber,
  validateMeetingPurpose,
} from "@/lib/appointments/validation";
import {
  validateEmailAddress,
  validateFullName,
  validateInquiryMessage,
} from "@/lib/chatbot/contact-flow";
import { getEmailConfig } from "@/lib/email/resend";
import type { AppointmentRecord } from "@/types/appointment";

export const maxDuration = 20;

function fail(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  if (!isSameOriginJsonRequest(request)) {
    return fail("Please submit your meeting request from the portfolio assistant.", 400);
  }

  if (exceedsAppointmentRateLimit(request)) {
    return fail("Too many appointment requests. Please wait a few minutes and try again.", 429);
  }

  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    return fail(
      "Email notifications are not configured yet. Please reach out via direct email or try again later.",
      503,
    );
  }

  const body = await readBoundedJsonBody(request).catch(() => null);
  if (!body) {
    return fail("Please submit a valid meeting request.", 400);
  }

  const {
    fullName,
    email,
    contactNumber,
    inquiryType,
    meetingPurpose,
    message,
  } = body;

  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof contactNumber !== "string" ||
    typeof meetingPurpose !== "string" ||
    typeof message !== "string"
  ) {
    return fail("Please complete all required meeting request fields.", 400);
  }

  const validInquiryType = INQUIRY_TYPE_OPTIONS.find(
    (option) => option === inquiryType,
  );
  if (!validInquiryType) {
    return fail("Please select a valid inquiry type.", 400);
  }

  const validations = [
    validateFullName(fullName),
    validateEmailAddress(email),
    validateContactNumber(contactNumber),
    validateMeetingPurpose(meetingPurpose),
    validateInquiryMessage(message),
  ];

  const invalid = validations.find((result) => !result.valid);
  if (invalid) {
    return fail(invalid.error ?? "Please verify your meeting request details.", 400);
  }

  const [nameRes, emailRes, phoneRes, purposeRes, messageRes] = validations;

  const nowMs = Date.now();
  const ttlMs = getActionTtlMs();
  const actionExpiresAtMs = nowMs + ttlMs;
  const appointmentId = randomUUID();
  const acceptTokenId = createTokenId();
  const declineTokenId = createTokenId();
  const scheduleTokenId = createTokenId();
  const manageTokenId = createTokenId();

  const record: AppointmentRecord = {
    id: appointmentId,
    visitorName: nameRes.value,
    visitorEmail: emailRes.value,
    contactNumber: phoneRes.value,
    inquiryType: validInquiryType,
    meetingPurpose: purposeRes.value,
    inquiryMessage: messageRes.value,
    status: "pending",
    createdAt: new Date(nowMs).toISOString(),
    updatedAt: new Date(nowMs).toISOString(),
    actionExpiresAt: new Date(actionExpiresAtMs).toISOString(),
    scheduleTokenId,
    manageTokenId,
    consumedActionIds: [],
    rescheduleCount: 0,
  };

  await createAppointmentRecord(record);

  const baseUrl = getAppBaseUrl(request);
  const acceptToken = createSignedAppointmentToken({
    purpose: "owner_accept",
    appointmentId,
    tokenId: acceptTokenId,
    expiresAtMs: actionExpiresAtMs,
  });
  const declineToken = createSignedAppointmentToken({
    purpose: "owner_decline",
    appointmentId,
    tokenId: declineTokenId,
    expiresAtMs: actionExpiresAtMs,
  });

  // Visitor scheduling/status token stays valid for 14 days so the visitor
  // can continue scheduling or check pending approval status cleanly.
  const visitorSessionToken = createSignedAppointmentToken({
    purpose: "visitor_schedule",
    appointmentId,
    tokenId: scheduleTokenId,
    expiresAtMs: nowMs + 14 * 24 * 60 * 60_000,
  });

  const acceptUrl = `${baseUrl}/api/appointments/decision?token=${encodeURIComponent(acceptToken)}`;
  const declineUrl = `${baseUrl}/api/appointments/decision?token=${encodeURIComponent(declineToken)}`;

  const emailResult = await sendOwnerApprovalRequestEmail({
    record,
    acceptUrl,
    declineUrl,
  });

  if (!emailResult.delivered) {
    return fail(emailResult.error, emailResult.status);
  }

  return Response.json(
    {
      ok: true,
      appointment: sanitizeAppointmentSession(record),
      sessionToken: visitorSessionToken,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
