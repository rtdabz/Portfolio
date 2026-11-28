import {
  getAppBaseUrl,
  sendAppointmentConfirmedEmails,
} from "@/lib/appointments/emails";
import {
  createCalendarAppointmentEvent,
  getSchedulingSettings,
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
import type {
  AppointmentRecord,
  MeetingMode,
  OnlinePlatform,
} from "@/types/appointment";

export const maxDuration = 20;

function fail(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  if (!isSameOriginJsonRequest(request)) {
    return fail("Please confirm your appointment through the portfolio assistant.", 400);
  }

  if (exceedsAppointmentRateLimit(request)) {
    return fail("Too many confirmation attempts. Please wait a moment.", 429);
  }

  const body = await readBoundedJsonBody(request).catch(() => null);
  if (!body) {
    return fail("Invalid appointment confirmation payload.", 400);
  }

  const {
    token,
    meetingMode,
    onlinePlatform,
    slotStart,
    slotEnd,
    meetingLocation,
    locationConfirmed,
  } = body;

  if (typeof token !== "string") {
    return fail("Missing scheduling token.", 400);
  }

  const verified = verifySignedAppointmentToken(token, [
    "visitor_schedule",
    "visitor_manage",
  ]);
  if (!verified.valid) {
    return fail("Your scheduling session is invalid or expired.", 401);
  }

  const record = await getAppointmentRecord(verified.claims.appointmentId);
  if (!record) {
    return fail("Appointment request not found.", 404);
  }

  const expectedTokenId =
    verified.claims.purpose === "visitor_manage"
      ? record.manageTokenId
      : record.scheduleTokenId;
  if (verified.claims.tokenId !== expectedTokenId) {
    return fail("Invalid scheduling token.", 401);
  }

  if (record.status !== "accepted") {
    return fail(
      record.status === "confirmed"
        ? "This appointment is already confirmed."
        : `This request cannot be confirmed because its status is ${record.status}.`,
      409,
    );
  }

  if (meetingMode !== "online" && meetingMode !== "face_to_face") {
    return fail("Please choose either Online Session or Face-to-Face Session.", 400);
  }
  const validMode: MeetingMode = meetingMode;

  let validPlatform: OnlinePlatform | undefined;
  let validLocation: string | undefined;

  if (validMode === "online") {
    validPlatform = onlinePlatform === "other" ? "other" : "google_meet";
  } else {
    if (typeof meetingLocation !== "string") {
      return fail("Please provide the preferred meeting location.", 400);
    }
    const locResult = validateMeetingLocation(meetingLocation);
    if (!locResult.valid) {
      return fail(locResult.error ?? "Invalid meeting location.", 400);
    }
    if (locationConfirmed !== true) {
      return fail(
        "Please confirm the agreed meeting location before finalizing.",
        400,
      );
    }
    validLocation = locResult.value;
  }

  if (typeof slotStart !== "string" || typeof slotEnd !== "string") {
    return fail("Please select an available date and time slot.", 400);
  }

  const availabilityCheck = await verifySlotAvailable({
    startIso: slotStart,
    endIso: slotEnd,
    excludeAppointmentId: record.id,
  });

  if (!availabilityCheck.available) {
    return fail(
      availabilityCheck.error ?? "Selected time slot is no longer available.",
      409,
    );
  }

  const settings = getSchedulingSettings();
  const candidateRecord: AppointmentRecord = {
    ...record,
    meetingMode: validMode,
    onlinePlatform: validPlatform,
    slotStart: new Date(slotStart).toISOString(),
    slotEnd: new Date(slotEnd).toISOString(),
    timezone: settings.timezone,
    meetingLocation: validLocation,
    locationConfirmed: validMode === "face_to_face" ? true : undefined,
  };

  let calendarResult: { eventId: string; meetLink?: string };
  try {
    calendarResult = await createCalendarAppointmentEvent(candidateRecord);
  } catch (error) {
    console.error("Google Calendar creation error", error);
    return fail(
      "Could not book the slot on Google Calendar right now. Please try again.",
      502,
    );
  }

  const nowIso = new Date().toISOString();
  const updated = await updateAppointmentRecord(record.id, (current) => {
    if (current.status !== "accepted") {
      return null;
    }
    return {
      ...current,
      status: "confirmed",
      updatedAt: nowIso,
      meetingMode: candidateRecord.meetingMode,
      onlinePlatform: candidateRecord.onlinePlatform,
      slotStart: candidateRecord.slotStart,
      slotEnd: candidateRecord.slotEnd,
      timezone: candidateRecord.timezone,
      meetingLink: calendarResult.meetLink,
      meetingLocation: candidateRecord.meetingLocation,
      locationConfirmed: candidateRecord.locationConfirmed,
      calendarEventId: calendarResult.eventId,
    };
  });

  if (!updated) {
    return fail("Appointment state changed before confirmation completed.", 409);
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
