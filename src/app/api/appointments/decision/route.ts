import {
  getAppBaseUrl,
  sendVisitorApprovedEmail,
  sendVisitorDeclinedEmail,
} from "@/lib/appointments/emails";
import {
  getAppointmentRecord,
  updateAppointmentRecord,
} from "@/lib/appointments/store";
import {
  createSignedAppointmentToken,
  verifySignedAppointmentToken,
} from "@/lib/appointments/tokens";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlPage(options: {
  title: string;
  eyebrow: string;
  heading: string;
  body: string;
  detail?: string;
  homeUrl: string;
  status?: number;
}) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(options.title)}</title>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background-color:#0b0b0f;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <main style="width:100%;max-width:480px;background-color:#17171f;border:1px solid rgba(139,92,246,0.45);border-radius:16px;padding:28px;box-sizing:border-box;">
    <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#a78bfa;">${escapeHtml(options.eyebrow)}</p>
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:700;color:#f5f5f7;">${escapeHtml(options.heading)}</h1>
    <p style="margin:0;font-size:14px;line-height:1.65;color:#a1a1aa;">${escapeHtml(options.body)}</p>
    ${options.detail ? `<p style="margin:14px 0 0;padding:12px 14px;border-radius:10px;background-color:#111116;border:1px solid #27272f;font-size:13px;line-height:1.5;color:#f5f5f7;">${escapeHtml(options.detail)}</p>` : ""}
    <div style="margin-top:22px;">
      <a href="${escapeHtml(options.homeUrl)}" style="display:inline-block;padding:10px 18px;border-radius:8px;background-color:#8b5cf6;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;">Return to Portfolio</a>
    </div>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: options.status ?? 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex",
    },
  });
}

// Prevent automated email link scanners using HEAD probes from consuming action tokens.
export async function HEAD() {
  return new Response(null, { status: 200 });
}

export async function GET(request: Request) {
  const baseUrl = getAppBaseUrl(request);
  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";

  const verified = verifySignedAppointmentToken(token, [
    "owner_accept",
    "owner_decline",
  ]);

  if (!verified.valid) {
    const isExpired = verified.reason === "expired";
    return htmlPage({
      title: isExpired ? "Action Link Expired" : "Invalid Action Link",
      eyebrow: "Appointment Approval",
      heading: isExpired ? "This action link has expired" : "Invalid approval link",
      body: isExpired
        ? "For security, email approval links expire automatically. Ask the visitor to submit a fresh meeting request if needed."
        : "The approval link is malformed or invalid.",
      homeUrl: baseUrl,
      status: isExpired ? 410 : 400,
    });
  }

  const { claims } = verified;
  const existing = await getAppointmentRecord(claims.appointmentId);

  if (!existing) {
    return htmlPage({
      title: "Request Not Found",
      eyebrow: "Appointment Approval",
      heading: "Meeting request not found",
      body: "This meeting request could not be found in the store.",
      homeUrl: baseUrl,
      status: 404,
    });
  }

  if (existing.consumedActionIds.includes(claims.tokenId) || existing.status !== "pending") {
    return htmlPage({
      title: "Decision Already Recorded",
      eyebrow: "Appointment Approval",
      heading: `Request is already ${existing.status}`,
      body: `No changes were made because this request for ${existing.visitorName} already has status "${existing.status}".`,
      detail: `Purpose: ${existing.meetingPurpose}`,
      homeUrl: baseUrl,
      status: 200,
    });
  }

  const nextStatus = claims.purpose === "owner_accept" ? "accepted" : "declined";
  const nowIso = new Date().toISOString();

  const updated = await updateAppointmentRecord(existing.id, (current) => {
    if (current.status !== "pending" || current.consumedActionIds.includes(claims.tokenId)) {
      return null;
    }
    return {
      ...current,
      status: nextStatus,
      decisionAt: nowIso,
      updatedAt: nowIso,
      consumedActionIds: [...current.consumedActionIds, claims.tokenId],
    };
  });

  if (!updated) {
    return htmlPage({
      title: "Decision Already Recorded",
      eyebrow: "Appointment Approval",
      heading: "Decision already processed",
      body: "This meeting request was already handled.",
      homeUrl: baseUrl,
      status: 200,
    });
  }

  if (nextStatus === "accepted") {
    const scheduleToken = createSignedAppointmentToken({
      purpose: "visitor_schedule",
      appointmentId: updated.id,
      tokenId: updated.scheduleTokenId,
      expiresAtMs: Date.now() + 14 * 24 * 60 * 60_000,
    });
    const scheduleUrl = `${baseUrl}/?appointment=${encodeURIComponent(scheduleToken)}`;
    const notifyResult = await sendVisitorApprovedEmail({
      record: updated,
      scheduleUrl,
    });

    return htmlPage({
      title: "Meeting Request Accepted",
      eyebrow: "Appointment Approved",
      heading: `Accepted ${updated.visitorName}'s request`,
      body: notifyResult.delivered
        ? "The request status is now Accepted (not yet confirmed). A scheduling invitation email was sent to the visitor so they can select an Online or Face-to-Face slot with the AI Assistant."
        : "The request status is now Accepted, though sending the visitor email notification failed. Check email configuration.",
      detail: `${updated.visitorName} (${updated.visitorEmail}) · ${updated.meetingPurpose}`,
      homeUrl: baseUrl,
    });
  }

  const notifyResult = await sendVisitorDeclinedEmail({ record: updated });
  return htmlPage({
    title: "Meeting Request Declined",
    eyebrow: "Appointment Declined",
    heading: `Declined ${updated.visitorName}'s request`,
    body: notifyResult.delivered
      ? "The request has been closed and a polite notification email was sent to the visitor."
      : "The request has been marked Declined and closed, though sending the visitor notification email failed.",
    detail: `${updated.visitorName} (${updated.visitorEmail}) · ${updated.meetingPurpose}`,
    homeUrl: baseUrl,
  });
}
