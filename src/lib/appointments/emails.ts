import { formatAppointmentRange } from "@/lib/appointments/google-calendar";
import { getEmailConfig, sendResendEmail } from "@/lib/email/resend";
import type { AppointmentRecord } from "@/types/appointment";

export function getAppBaseUrl(request?: Request): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (request) {
    try {
      return new URL(request.url).origin.replace(/\/+$/, "");
    } catch {
      // Fallback below
    }
  }

  return "http://localhost:3000";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmailShell(options: {
  eyebrow: string;
  title: string;
  intro: string;
  detailsHtml: string;
  actionsHtml?: string;
  footerNote?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:24px;background-color:#f3f2f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111118;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e1dfec;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:24px 28px;background-color:#111116;border-bottom:2px solid #8b5cf6;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#a78bfa;">${escapeHtml(options.eyebrow)}</p>
        <h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#f5f5f7;">${escapeHtml(options.title)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#4b4b5c;">${escapeHtml(options.intro)}</p>
        <div style="background-color:#fbfbfe;border:1px solid #e1dfec;border-radius:12px;padding:16px 18px;">
          ${options.detailsHtml}
        </div>
        ${options.actionsHtml ? `<div style="margin-top:22px;">${options.actionsHtml}</div>` : ""}
        ${options.footerNote ? `<p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#646478;">${escapeHtml(options.footerNote)}</p>` : ""}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function detailRow(label: string, value: string): string {
  return `<p style="margin:0 0 10px;font-size:13px;line-height:1.5;"><strong style="color:#111118;">${escapeHtml(label)}:</strong> <span style="color:#4b4b5c;">${escapeHtml(value)}</span></p>`;
}

export async function sendOwnerApprovalRequestEmail(options: {
  record: AppointmentRecord;
  acceptUrl: string;
  declineUrl: string;
}) {
  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    return {
      delivered: false as const,
      status: 503,
      error: "Email delivery is unavailable right now. Please try again later.",
    };
  }

  const { record, acceptUrl, declineUrl } = options;
  const expiryLabel = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(record.actionExpiresAt));

  const text = [
    `New Meeting Request — ${record.meetingPurpose}`,
    "",
    `Status: Pending Approval`,
    `Visitor Name: ${record.visitorName}`,
    `Email: ${record.visitorEmail}`,
    `Contact Number: ${record.contactNumber}`,
    `Inquiry Type: ${record.inquiryType}`,
    `Preferred Meeting Purpose: ${record.meetingPurpose}`,
    "",
    "Inquiry Details:",
    record.inquiryMessage,
    "",
    `Accept Request: ${acceptUrl}`,
    `Decline Request: ${declineUrl}`,
    "",
    `These links expire on ${expiryLabel}.`,
  ].join("\n");

  const detailsHtml = [
    detailRow("Status", "Pending Approval"),
    detailRow("Visitor Name", record.visitorName),
    detailRow("Email", record.visitorEmail),
    detailRow("Contact Number", record.contactNumber),
    detailRow("Inquiry Type", record.inquiryType),
    detailRow("Preferred Meeting Purpose", record.meetingPurpose),
    `<p style="margin:12px 0 4px;font-size:13px;font-weight:700;color:#111118;">Inquiry:</p><p style="margin:0;font-size:13px;line-height:1.6;white-space:pre-line;color:#4b4b5c;">${escapeHtml(record.inquiryMessage)}</p>`,
  ].join("");

  const actionsHtml = `
    <table role="presentation" cellspacing="0" cellpadding="0">
      <tr>
        <td style="padding-right:10px;">
          <a href="${escapeHtml(acceptUrl)}" style="display:inline-block;padding:11px 20px;background-color:#7c3aed;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">Accept Request</a>
        </td>
        <td>
          <a href="${escapeHtml(declineUrl)}" style="display:inline-block;padding:11px 20px;background-color:#ffffff;color:#4b4b5c;text-decoration:none;border-radius:8px;border:1px solid #d4d1e2;font-size:13px;font-weight:600;">Decline</a>
        </td>
      </tr>
    </table>
  `;

  const html = renderEmailShell({
    eyebrow: "Appointment Request",
    title: `${record.visitorName} requested a meeting`,
    intro:
      "A visitor submitted a meeting inquiry through Richie's Assistant. Accept to invite them to pick an available slot in the AI Assistant, or Decline to close the request politely.",
    detailsHtml,
    actionsHtml,
    footerNote: `Action links are single-use and expire on ${expiryLabel}.`,
  });

  return sendResendEmail({
    to: emailConfig.ownerEmail,
    replyTo: record.visitorEmail,
    subject: `Meeting Request: ${record.visitorName} — ${record.meetingPurpose}`,
    text,
    html,
    idempotencySeed: `appointment-request-${record.id}`,
  });
}

export async function sendVisitorApprovedEmail(options: {
  record: AppointmentRecord;
  scheduleUrl: string;
}) {
  const { record, scheduleUrl } = options;

  const text = [
    `Hi ${record.visitorName},`,
    "",
    `Good news — Richie has accepted your meeting request regarding "${record.meetingPurpose}".`,
    "Your request is approved, and the meeting time is not yet confirmed until you select a slot.",
    "",
    "Use the link below to continue scheduling with Richie's Assistant (Online via Google Meet or Face-to-Face):",
    scheduleUrl,
  ].join("\n");

  const detailsHtml = [
    detailRow("Status", "Accepted (Scheduling Pending)"),
    detailRow("Meeting Purpose", record.meetingPurpose),
    detailRow("Inquiry Type", record.inquiryType),
  ].join("");

  const actionsHtml = `
    <a href="${escapeHtml(scheduleUrl)}" style="display:inline-block;padding:12px 22px;background-color:#7c3aed;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">Continue Scheduling with AI Assistant</a>
  `;

  const html = renderEmailShell({
    eyebrow: "Request Accepted",
    title: "Your meeting request has been approved",
    intro: `Hi ${record.visitorName}, Richie has accepted your meeting inquiry. Choose your preferred session format and available calendar slot using the link below to confirm your appointment.`,
    detailsHtml,
    actionsHtml,
    footerNote: "An approved request is not confirmed until you finalize your date, time, and meeting details.",
  });

  return sendResendEmail({
    to: record.visitorEmail,
    subject: `Meeting Request Approved — Schedule with Richie Dadubo`,
    text,
    html,
    idempotencySeed: `appointment-approved-${record.id}`,
  });
}

export async function sendVisitorDeclinedEmail(options: {
  record: AppointmentRecord;
}) {
  const { record } = options;

  const text = [
    `Hi ${record.visitorName},`,
    "",
    `Thank you for reaching out regarding "${record.meetingPurpose}".`,
    "Unfortunately, Richie is unable to accommodate this meeting request at this time, so this request has been closed.",
    "",
    "You are still welcome to reply or reach out again in the future.",
  ].join("\n");

  const detailsHtml = [
    detailRow("Status", "Declined"),
    detailRow("Meeting Purpose", record.meetingPurpose),
  ].join("");

  const html = renderEmailShell({
    eyebrow: "Request Update",
    title: "Update on your meeting request",
    intro: `Hi ${record.visitorName}, thank you for your interest in connecting. Unfortunately, Richie is unable to accommodate this meeting request right now, and the request has been closed.`,
    detailsHtml,
    footerNote: "Feel free to reach out again anytime via Richie's portfolio.",
  });

  return sendResendEmail({
    to: record.visitorEmail,
    subject: `Update on your meeting request — Richie Dadubo`,
    text,
    html,
    idempotencySeed: `appointment-declined-${record.id}`,
  });
}

export async function sendAppointmentConfirmedEmails(options: {
  record: AppointmentRecord;
  manageUrl: string;
  isRescheduled?: boolean;
}) {
  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    return {
      delivered: false as const,
      status: 503,
      error: "Email configuration missing.",
    };
  }

  const { record, manageUrl, isRescheduled = false } = options;
  const formatted =
    record.slotStart && record.slotEnd
      ? formatAppointmentRange(record.slotStart, record.slotEnd, record.timezone)
      : { dateLabel: "Scheduled", timeLabel: "Confirmed", fullLabel: "Confirmed" };

  const sessionLabel =
    record.meetingMode === "face_to_face"
      ? "Face-to-Face Session"
      : "Online Session";

  const accessDetailLabel =
    record.meetingMode === "face_to_face" ? "Meeting Location" : "Meeting Link";
  const accessDetailValue =
    record.meetingMode === "face_to_face"
      ? record.meetingLocation ?? "Location confirmed"
      : record.meetingLink ?? "Google Meet link attached in calendar invite";

  const heading = isRescheduled
    ? "Appointment Rescheduled"
    : "Appointment Confirmed";
  const subjectPrefix = isRescheduled ? "Rescheduled" : "Confirmed";

  const detailsHtml = [
    detailRow("Visitor Name", record.visitorName),
    detailRow("Date", formatted.dateLabel),
    detailRow("Time", formatted.timeLabel),
    detailRow("Meeting Type", sessionLabel),
    detailRow(accessDetailLabel, accessDetailValue),
    detailRow("Meeting Purpose", record.meetingPurpose),
    detailRow("Contact Number", record.contactNumber),
    record.calendarEventId
      ? detailRow("Calendar Event ID", record.calendarEventId)
      : "",
  ].join("");

  const text = [
    `${heading}: ${record.meetingPurpose}`,
    "",
    `Visitor Name: ${record.visitorName}`,
    `Email: ${record.visitorEmail}`,
    `Contact Number: ${record.contactNumber}`,
    `Date: ${formatted.dateLabel}`,
    `Time: ${formatted.timeLabel}`,
    `Meeting Type: ${sessionLabel}`,
    `${accessDetailLabel}: ${accessDetailValue}`,
    record.calendarEventId ? `Calendar Event ID: ${record.calendarEventId}` : "",
    "",
    `Need to reschedule or cancel? Manage appointment: ${manageUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  const actionsHtml = `
    ${
      record.meetingMode === "online" && record.meetingLink
        ? `<a href="${escapeHtml(record.meetingLink)}" style="display:inline-block;margin-right:10px;margin-bottom:8px;padding:11px 18px;background-color:#7c3aed;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">Join Meeting</a>`
        : ""
    }
    <a href="${escapeHtml(manageUrl)}" style="display:inline-block;margin-bottom:8px;padding:11px 18px;background-color:#ffffff;color:#4b4b5c;text-decoration:none;border-radius:8px;border:1px solid #d4d1e2;font-size:13px;font-weight:600;">Reschedule or Cancel</a>
  `;

  const visitorHtml = renderEmailShell({
    eyebrow: heading,
    title: `${record.meetingPurpose}`,
    intro: isRescheduled
      ? `Hi ${record.visitorName}, your appointment with Richie Dadubo has been updated to the new schedule below.`
      : `Hi ${record.visitorName}, your appointment with Richie Dadubo is confirmed. Here are your session details:`,
    detailsHtml,
    actionsHtml,
  });

  const ownerHtml = renderEmailShell({
    eyebrow: heading,
    title: `${record.visitorName} — ${record.meetingPurpose}`,
    intro: isRescheduled
      ? `The appointment with ${record.visitorName} has been rescheduled.`
      : `An approved appointment with ${record.visitorName} is now confirmed on your Google Calendar.`,
    detailsHtml,
    actionsHtml,
  });

  const seed = `${isRescheduled ? "rescheduled" : "confirmed"}-${record.id}-${record.rescheduleCount ?? 0}`;

  const [visitorResult, ownerResult] = await Promise.all([
    sendResendEmail({
      to: record.visitorEmail,
      replyTo: emailConfig.ownerEmail,
      subject: `${subjectPrefix}: ${record.meetingPurpose} (${formatted.dateLabel})`,
      text,
      html: visitorHtml,
      idempotencySeed: `${seed}-visitor`,
    }),
    sendResendEmail({
      to: emailConfig.ownerEmail,
      replyTo: record.visitorEmail,
      subject: `${subjectPrefix}: ${record.visitorName} — ${record.meetingPurpose}`,
      text,
      html: ownerHtml,
      idempotencySeed: `${seed}-owner`,
    }),
  ]);

  if (!visitorResult.delivered) {
    return visitorResult;
  }
  return ownerResult;
}

export async function sendAppointmentCancelledEmails(options: {
  record: AppointmentRecord;
}) {
  const emailConfig = getEmailConfig();
  if (!emailConfig) {
    return {
      delivered: false as const,
      status: 503,
      error: "Email configuration missing.",
    };
  }

  const { record } = options;
  const formatted =
    record.slotStart && record.slotEnd
      ? formatAppointmentRange(record.slotStart, record.slotEnd, record.timezone)
      : null;

  const text = [
    `Appointment Cancelled: ${record.meetingPurpose}`,
    "",
    `Visitor Name: ${record.visitorName}`,
    formatted ? `Original Schedule: ${formatted.fullLabel}` : "",
    "This appointment has been cancelled and removed from the calendar.",
  ]
    .filter(Boolean)
    .join("\n");

  const detailsHtml = [
    detailRow("Status", "Cancelled"),
    detailRow("Visitor Name", record.visitorName),
    detailRow("Meeting Purpose", record.meetingPurpose),
    formatted ? detailRow("Previous Schedule", formatted.fullLabel) : "",
  ].join("");

  const visitorHtml = renderEmailShell({
    eyebrow: "Appointment Cancelled",
    title: record.meetingPurpose,
    intro: `Hi ${record.visitorName}, your scheduled appointment with Richie Dadubo has been cancelled and removed from the calendar.`,
    detailsHtml,
  });

  const ownerHtml = renderEmailShell({
    eyebrow: "Appointment Cancelled",
    title: `${record.visitorName} — ${record.meetingPurpose}`,
    intro: `${record.visitorName} cancelled the scheduled appointment. The calendar event has been removed.`,
    detailsHtml,
  });

  const [visitorResult, ownerResult] = await Promise.all([
    sendResendEmail({
      to: record.visitorEmail,
      replyTo: emailConfig.ownerEmail,
      subject: `Cancelled: ${record.meetingPurpose}`,
      text,
      html: visitorHtml,
      idempotencySeed: `cancelled-${record.id}-visitor`,
    }),
    sendResendEmail({
      to: emailConfig.ownerEmail,
      replyTo: record.visitorEmail,
      subject: `Cancelled: ${record.visitorName} — ${record.meetingPurpose}`,
      text,
      html: ownerHtml,
      idempotencySeed: `cancelled-${record.id}-owner`,
    }),
  ]);

  if (!visitorResult.delivered) {
    return visitorResult;
  }
  return ownerResult;
}
