import {
  getAppBaseUrl,
  sendAppointmentCancelledEmails,
  sendAppointmentConfirmedEmails,
} from "@/lib/appointments/emails";
import {
  deleteCalendarAppointmentEvent,
  getSchedulingSettings,
  updateCalendarAppointmentEvent,
  verifySlotAvailable,
} from "@/lib/appointments/google-calendar";
import {
  exceedsAppointmentRateLimit,
  isSameOriginJsonRequest,
  readBoundedJsonBody,
} from "@/lib/appointments/http";
import {
  getAppointmentRecord,
  sanitizeAppointmentSession,
  updateAppointmentRecord,
} from "@/lib/appointments/store";
import {
  createSignedAppointmentToken,
  verifySignedAppointmentToken,
} from "@/lib/appointments/tokens";
import { validateMeetingLocation } from "@/lib/appointments/validation";
import type { AppointmentRecord } from "@/types/appointment";

export const maxDuration = 20;

function fail(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  if (!isSameOriginJsonRequest(request)) {
    return fail("Please manage your appointment from the portfolio assistant.", 400);
  }

  if (exceedsAppointmentRateLimit(request)) {
    return fail("Too many requests. Please wait a moment.", 429);
  }

  const body = await readBoundedJsonBody(request).catch(() => null);
  if (!body) {
    return fail("Invalid appointment management request.", 400);
  }

  const { token, action, slotStart, slotEnd, meetingLocation, locationConfirmed } =
    body;

  if (typeof token !== "string") {
    return fail("Missing session token.", 400);
  }

  if (action !== "reschedule" && action !== "cancel") {
    return fail("Unsupported appointment action.", 400);
  }

  const verified = verifySignedAppointmentToken(token, [
    "visitor_schedule",
    "visitor_manage",
  ]);
  if (!verified.valid) {
    return fail("Your appointment session is invalid or expired.", 401);
  }

  const record = await getAppointmentRecord(verified.claims.appointmentId);
  if (!record) {
    return fail("Appointment not found.", 404);
  }

  const expectedTokenId =
    verified.claims.purpose === "visitor_manage"
      ? record.manageTokenId
      : record.scheduleTokenId;
  if (verified.claims.tokenId !== expectedTokenId) {
    return fail("Invalid appointment token.", 401);
  }

  if (record.status !== "confirmed") {
    return fail(
      `Only confirmed appointments can be modified (current status: ${record.status}).`,
      409,
    );
  }

  if (action === "cancel") {
    if (record.calendarEventId) {
      try {
        await deleteCalendarAppointmentEvent(record.calendarEventId);
      } catch (error) {
        console.error("Failed deleting Google Calendar event", error);
        return fail("Could not remove the Google Calendar event right now.", 502);
      }
    }

    const nowIso = new Date().toISOString();
    const updated = await updateAppointmentRecord(record.id, (current) => {
      if (current.status !== "confirmed") {
        return null;
      }
      return {
        ...current,
        status: "cancelled",
        updatedAt: nowIso,
      };
    });

    if (!updated) {
      return fail("Appointment could not be cancelled.", 409);
    }

    const emailResult = await sendAppointmentCancelledEmails({ record: updated });

    return Response.json(
      {
        ok: true,
        appointment: sanitizeAppointmentSession(updated),
        emailDelivered: emailResult.delivered,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  // Reschedule path
  if (typeof slotStart !== "string" || typeof slotEnd !== "string") {
    return fail("Please choose a new available date and time slot.", 400);
  }

  let nextLocation = record.meetingLocation;
  if (record.meetingMode === "face_to_face" && typeof meetingLocation === "string") {
    const locResult = validateMeetingLocation(meetingLocation);
    if (!locResult.valid) {
      return fail(locResult.error ?? "Invalid meeting location.", 400);
    }
    if (locationConfirmed !== true) {
      return fail("Please confirm the updated meeting location.", 400);
    }
    nextLocation = locResult.value;
  }

  const availabilityCheck = await verifySlotAvailable({
    startIso: slotStart,
    endIso: slotEnd,
    excludeAppointmentId: record.id,
    excludeEventId: record.calendarEventId,
  });

  if (!availabilityCheck.available) {
    return fail(
      availabilityCheck.error ?? "Selected time slot is unavailable.",
      409,
    );
  }

  const settings = getSchedulingSettings();
  const nextCandidate: AppointmentRecord = {
    ...record,
    slotStart: new Date(slotStart).toISOString(),
    slotEnd: new Date(slotEnd).toISOString(),
    timezone: record.timezone ?? settings.timezone,
    meetingLocation: nextLocation,
  };

  let nextMeetLink = record.meetingLink;
  if (record.calendarEventId) {
    try {
      const calUpdated = await updateCalendarAppointmentEvent(
        record.calendarEventId,
        nextCandidate,
      );
      nextMeetLink = calUpdated.meetLink;
    } catch (error) {
      console.error("Failed updating Google Calendar event", error);
      return fail("Could not update the Google Calendar event right now.", 502);
    }
  }

  const nowIso = new Date().toISOString();
  const updated = await updateAppointmentRecord(record.id, (current) => {
    if (current.status !== "confirmed") {
      return null;
    }
    return {
      ...current,
      updatedAt: nowIso,
      slotStart: nextCandidate.slotStart,
      slotEnd: nextCandidate.slotEnd,
      timezone: nextCandidate.timezone,
      meetingLocation: nextCandidate.meetingLocation,
      meetingLink: nextMeetLink,
      rescheduleCount: (current.rescheduleCount ?? 0) + 1,
    };
  });

  if (!updated) {
    return fail("Appointment state changed before reschedule completed.", 409);
  }

  const baseUrl = getAppBaseUrl(request);
  const manageToken = createSignedAppointmentToken({
    purpose: "visitor_manage",
    appointmentId: updated.id,
    tokenId: updated.manageTokenId,
    expiresAtMs: Date.now() + 30 * 24 * 60 * 60_000,
  });
  const manageUrl = `${baseUrl}/?appointment=${encodeURIComponent(manageToken)}`;

  const emailResult = await sendAppointmentConfirmedEmails({
    record: updated,
    manageUrl,
    isRescheduled: true,
  });

  return Response.json(
    {
      ok: true,
      appointment: sanitizeAppointmentSession(updated),
      emailDelivered: emailResult.delivered,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
