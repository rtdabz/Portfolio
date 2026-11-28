import { createSign } from "node:crypto";
import { listConfirmedAppointments } from "@/lib/appointments/store";
import { intervalsOverlap } from "@/lib/appointments/validation";
import type {
  AppointmentRecord,
  AvailabilityPayload,
  AvailableDateGroup,
  AvailableTimeSlot,
} from "@/types/appointment";

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_CALENDAR_BASE_URL = "https://www.googleapis.com/calendar/v3";
const GOOGLE_CALENDAR_SCOPE = "https://www.googleapis.com/auth/calendar";

interface TokenCache {
  accessToken: string;
  expiresAtMs: number;
}

let cachedToken: TokenCache | null = null;

interface GoogleOAuthConfig {
  mode: "oauth";
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  calendarId: string;
}

interface GoogleServiceAccountConfig {
  mode: "service_account";
  clientEmail: string;
  privateKey: string;
  calendarId: string;
}

type GoogleCalendarConfig = GoogleOAuthConfig | GoogleServiceAccountConfig;

function getCalendarConfig(): GoogleCalendarConfig | null {
  const calendarId = process.env.GOOGLE_CALENDAR_ID?.trim() || "primary";

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN?.trim();

  if (clientId && clientSecret && refreshToken) {
    return {
      mode: "oauth",
      clientId,
      clientSecret,
      refreshToken,
      calendarId,
    };
  }

  const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim();

  if (serviceEmail && rawPrivateKey) {
    return {
      mode: "service_account",
      clientEmail: serviceEmail,
      privateKey: rawPrivateKey.replace(/\\n/g, "\n"),
      calendarId,
    };
  }

  return null;
}

export function isGoogleCalendarConfigured(): boolean {
  return getCalendarConfig() !== null;
}

export function getSchedulingSettings(): {
  timezone: string;
  workHoursStart: number;
  workHoursEnd: number;
  slotMinutes: number;
  lookaheadDays: number;
  includeWeekends: boolean;
} {
  const rawTz = process.env.APPOINTMENT_TIMEZONE?.trim() || "Asia/Manila";
  let timezone = "Asia/Manila";
  try {
    Intl.DateTimeFormat("en-US", { timeZone: rawTz });
    timezone = rawTz;
  } catch {
    timezone = "Asia/Manila";
  }

  const parsedStart = Number(process.env.APPOINTMENT_WORK_HOURS_START ?? 9);
  const parsedEnd = Number(process.env.APPOINTMENT_WORK_HOURS_END ?? 17);
  const parsedSlotMinutes = Number(process.env.APPOINTMENT_SLOT_MINUTES ?? 60);
  const parsedLookahead = Number(process.env.APPOINTMENT_LOOKAHEAD_DAYS ?? 14);

  const workHoursStart =
    Number.isInteger(parsedStart) && parsedStart >= 0 && parsedStart <= 22
      ? parsedStart
      : 9;
  const workHoursEnd =
    Number.isInteger(parsedEnd) &&
    parsedEnd > workHoursStart &&
    parsedEnd <= 23
      ? parsedEnd
      : 17;
  const slotMinutes =
    Number.isInteger(parsedSlotMinutes) &&
    parsedSlotMinutes >= 15 &&
    parsedSlotMinutes <= 180
      ? parsedSlotMinutes
      : 60;
  const lookaheadDays =
    Number.isInteger(parsedLookahead) &&
    parsedLookahead >= 1 &&
    parsedLookahead <= 30
      ? parsedLookahead
      : 14;

  const includeWeekends =
    process.env.APPOINTMENT_INCLUDE_WEEKENDS?.trim().toLowerCase() === "true";

  return {
    timezone,
    workHoursStart,
    workHoursEnd,
    slotMinutes,
    lookaheadDays,
    includeWeekends,
  };
}

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  const hour = map.hour === "24" ? 0 : Number(map.hour);
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    hour,
    Number(map.minute),
    Number(map.second),
  );

  return asUtc - date.getTime();
}

function zonedTimeToUtcDate(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
): Date {
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const offset1 = getTimeZoneOffsetMs(utcGuess, timeZone);
  const pass1 = new Date(utcGuess.getTime() - offset1);
  const offset2 = getTimeZoneOffsetMs(pass1, timeZone);
  return new Date(utcGuess.getTime() - offset2);
}

function getZonedDateParts(date: Date, timeZone: string): {
  year: number;
  month: number;
  day: number;
  weekday: string;
} {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    weekday: map.weekday ?? "",
  };
}

export function formatAppointmentRange(
  startIso: string,
  endIso: string,
  timeZone = getSchedulingSettings().timezone,
): { dateLabel: string; timeLabel: string; fullLabel: string } {
  const start = new Date(startIso);
  const end = new Date(endIso);

  const dateLabel = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(start);

  const timeFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  });
  const tzName =
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "short",
    })
      .formatToParts(start)
      .find((part) => part.type === "timeZoneName")?.value ?? timeZone;

  const timeLabel = `${timeFormatter.format(start)} – ${timeFormatter.format(end)} (${tzName})`;

  return {
    dateLabel,
    timeLabel,
    fullLabel: `${dateLabel} · ${timeLabel}`,
  };
}

async function getGoogleAccessToken(config: GoogleCalendarConfig): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAtMs - 60_000) {
    return cachedToken.accessToken;
  }

  let body: URLSearchParams;

  if (config.mode === "oauth") {
    body = new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: config.refreshToken,
      grant_type: "refresh_token",
    });
  } else {
    const nowSec = Math.floor(Date.now() / 1000);
    const header = Buffer.from(
      JSON.stringify({ alg: "RS256", typ: "JWT" }),
    ).toString("base64url");
    const claimSet = Buffer.from(
      JSON.stringify({
        iss: config.clientEmail,
        scope: GOOGLE_CALENDAR_SCOPE,
        aud: GOOGLE_TOKEN_URL,
        exp: nowSec + 3600,
        iat: nowSec,
      }),
    ).toString("base64url");

    const unsignedJwt = `${header}.${claimSet}`;
    const signer = createSign("RSA-SHA256");
    signer.update(unsignedJwt);
    const signature = signer.sign(config.privateKey, "base64url");
    const assertion = `${unsignedJwt}.${signature}`;

    body = new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    });
  }

  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) {
    throw new Error(`Google OAuth token exchange failed (${response.status})`);
  }

  const data = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
  };

  if (!data.access_token) {
    throw new Error("Google OAuth token response missing access_token");
  }

  cachedToken = {
    accessToken: data.access_token,
    expiresAtMs: Date.now() + (data.expires_in ?? 3600) * 1000,
  };

  return data.access_token;
}

interface BusyInterval {
  startMs: number;
  endMs: number;
}

async function fetchGoogleBusyIntervals(
  config: GoogleCalendarConfig,
  timeMinIso: string,
  timeMaxIso: string,
  excludeEventId?: string,
): Promise<BusyInterval[]> {
  const accessToken = await getGoogleAccessToken(config);

  if (excludeEventId) {
    const url = new URL(
      `${GOOGLE_CALENDAR_BASE_URL}/calendars/${encodeURIComponent(config.calendarId)}/events`,
    );
    url.searchParams.set("timeMin", timeMinIso);
    url.searchParams.set("timeMax", timeMaxIso);
    url.searchParams.set("singleEvents", "true");
    url.searchParams.set("maxResults", "250");

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      throw new Error(`Google Calendar events query failed (${response.status})`);
    }

    const data = (await response.json()) as {
      items?: Array<{
        id?: string;
        status?: string;
        transparency?: string;
        start?: { dateTime?: string; date?: string };
        end?: { dateTime?: string; date?: string };
      }>;
    };

    const intervals: BusyInterval[] = [];
    for (const item of data.items ?? []) {
      if (
        item.id === excludeEventId ||
        item.status === "cancelled" ||
        item.transparency === "transparent"
      ) {
        continue;
      }

      const startRaw = item.start?.dateTime ?? item.start?.date;
      const endRaw = item.end?.dateTime ?? item.end?.date;
      if (!startRaw || !endRaw) {
        continue;
      }

      const startMs = Date.parse(startRaw);
      const endMs = Date.parse(endRaw);
      if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs) {
        intervals.push({ startMs, endMs });
      }
    }
    return intervals;
  }

  const response = await fetch(`${GOOGLE_CALENDAR_BASE_URL}/freeBusy`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      timeMin: timeMinIso,
      timeMax: timeMaxIso,
      items: [{ id: config.calendarId }],
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) {
    throw new Error(`Google Calendar freeBusy query failed (${response.status})`);
  }

  const data = (await response.json()) as {
    calendars?: Record<
      string,
      { busy?: Array<{ start?: string; end?: string }> }
    >;
  };

  const busyList = data.calendars?.[config.calendarId]?.busy ?? [];
  return busyList
    .map((item) => ({
      startMs: item.start ? Date.parse(item.start) : NaN,
      endMs: item.end ? Date.parse(item.end) : NaN,
    }))
    .filter(
      (item) =>
        Number.isFinite(item.startMs) &&
        Number.isFinite(item.endMs) &&
        item.endMs > item.startMs,
    );
}

export async function getAvailableScheduleSlots(options?: {
  excludeAppointmentId?: string;
  excludeEventId?: string;
}): Promise<AvailabilityPayload> {
  const settings = getSchedulingSettings();
  const config = getCalendarConfig();

  if (!config) {
    return {
      configured: false,
      timezone: settings.timezone,
      slotMinutes: settings.slotMinutes,
      days: [],
      error:
        "Google Calendar integration is not configured yet. Add GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and GOOGLE_REFRESH_TOKEN (or Service Account credentials) to enable live slot availability.",
    };
  }

  const nowMs = Date.now();
  const minLeadMs = nowMs + 60 * 60_000;
  const searchEndMs = nowMs + (settings.lookaheadDays + 1) * 86_400_000;

  try {
    const [googleBusy, confirmedAppointments] = await Promise.all([
      fetchGoogleBusyIntervals(
        config,
        new Date(nowMs).toISOString(),
        new Date(searchEndMs).toISOString(),
        options?.excludeEventId,
      ),
      listConfirmedAppointments(options?.excludeAppointmentId),
    ]);

    const busyIntervals: BusyInterval[] = [
      ...googleBusy,
      ...confirmedAppointments
        .filter((appt) => Boolean(appt.slotStart && appt.slotEnd))
        .map((appt) => ({
          startMs: Date.parse(appt.slotStart!),
          endMs: Date.parse(appt.slotEnd!),
        }))
        .filter(
          (item) =>
            Number.isFinite(item.startMs) &&
            Number.isFinite(item.endMs) &&
            item.endMs > item.startMs,
        ),
    ];

    const days: AvailableDateGroup[] = [];
    const seenDates = new Set<string>();

    for (let dayOffset = 0; dayOffset < settings.lookaheadDays; dayOffset += 1) {
      const sampleDate = new Date(nowMs + dayOffset * 86_400_000);
      const { year, month, day, weekday } = getZonedDateParts(
        sampleDate,
        settings.timezone,
      );

      if (!settings.includeWeekends && (weekday === "Sat" || weekday === "Sun")) {
        continue;
      }

      const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      if (seenDates.has(dateKey)) {
        continue;
      }
      seenDates.add(dateKey);

      const slots: AvailableTimeSlot[] = [];
      const dayStartMinutes = settings.workHoursStart * 60;
      const dayEndMinutes = settings.workHoursEnd * 60;

      for (
        let minuteCursor = dayStartMinutes;
        minuteCursor + settings.slotMinutes <= dayEndMinutes;
        minuteCursor += settings.slotMinutes
      ) {
        const startHour = Math.floor(minuteCursor / 60);
        const startMinute = minuteCursor % 60;
        const endTotalMinutes = minuteCursor + settings.slotMinutes;
        const endHour = Math.floor(endTotalMinutes / 60);
        const endMinute = endTotalMinutes % 60;

        const slotStartDate = zonedTimeToUtcDate(
          year,
          month,
          day,
          startHour,
          startMinute,
          settings.timezone,
        );
        const slotEndDate = zonedTimeToUtcDate(
          year,
          month,
          day,
          endHour,
          endMinute,
          settings.timezone,
        );

        const startMs = slotStartDate.getTime();
        const endMs = slotEndDate.getTime();

        if (startMs < minLeadMs) {
          continue;
        }

        const overlaps = busyIntervals.some((busy) =>
          intervalsOverlap(startMs, endMs, busy.startMs, busy.endMs),
        );
        if (overlaps) {
          continue;
        }

        const timeFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone: settings.timezone,
          hour: "numeric",
          minute: "2-digit",
        });

        slots.push({
          startIso: slotStartDate.toISOString(),
          endIso: slotEndDate.toISOString(),
          label: `${timeFormatter.format(slotStartDate)} – ${timeFormatter.format(slotEndDate)}`,
        });
      }

      if (slots.length > 0) {
        const dayReference = zonedTimeToUtcDate(
          year,
          month,
          day,
          12,
          0,
          settings.timezone,
        );
        const label = new Intl.DateTimeFormat("en-US", {
          timeZone: settings.timezone,
          weekday: "short",
          month: "short",
          day: "numeric",
        }).format(dayReference);

        days.push({ date: dateKey, label, slots });
      }
    }

    return {
      configured: true,
      timezone: settings.timezone,
      slotMinutes: settings.slotMinutes,
      days,
    };
  } catch (error) {
    console.error("Failed checking Google Calendar availability", error);
    return {
      configured: true,
      timezone: settings.timezone,
      slotMinutes: settings.slotMinutes,
      days: [],
      error: "Unable to verify Google Calendar availability right now. Please try again shortly.",
    };
  }
}

export async function verifySlotAvailable(options: {
  startIso: string;
  endIso: string;
  excludeAppointmentId?: string;
  excludeEventId?: string;
}): Promise<{ available: boolean; error?: string }> {
  const config = getCalendarConfig();
  if (!config) {
    return {
      available: false,
      error: "Google Calendar integration is not configured on the server.",
    };
  }

  const startMs = Date.parse(options.startIso);
  const endMs = Date.parse(options.endIso);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    return { available: false, error: "Invalid appointment time range." };
  }

  if (startMs < Date.now() + 15 * 60_000) {
    return {
      available: false,
      error: "Please choose a future appointment slot.",
    };
  }

  try {
    const [googleBusy, confirmedAppointments] = await Promise.all([
      fetchGoogleBusyIntervals(
        config,
        new Date(startMs).toISOString(),
        new Date(endMs).toISOString(),
        options.excludeEventId,
      ),
      listConfirmedAppointments(options.excludeAppointmentId),
    ]);

    const hasGoogleOverlap = googleBusy.some((busy) =>
      intervalsOverlap(startMs, endMs, busy.startMs, busy.endMs),
    );
    if (hasGoogleOverlap) {
      return {
        available: false,
        error: "That time slot was just booked on the calendar. Please pick another slot.",
      };
    }

    const hasLocalOverlap = confirmedAppointments.some((appt) => {
      if (!appt.slotStart || !appt.slotEnd) {
        return false;
      }
      return intervalsOverlap(
        startMs,
        endMs,
        Date.parse(appt.slotStart),
        Date.parse(appt.slotEnd),
      );
    });

    if (hasLocalOverlap) {
      return {
        available: false,
        error: "That time slot overlaps with an existing confirmed appointment.",
      };
    }

    return { available: true };
  } catch (error) {
    console.error("Failed verifying slot availability", error);
    return {
      available: false,
      error: "Could not verify calendar availability. Please try again.",
    };
  }
}

function buildCalendarEventDescription(record: AppointmentRecord): string {
  const lines = [
    `Visitor: ${record.visitorName}`,
    `Email: ${record.visitorEmail}`,
    `Contact Number: ${record.contactNumber}`,
    `Inquiry Type: ${record.inquiryType}`,
    `Meeting Purpose: ${record.meetingPurpose}`,
    `Session Type: ${record.meetingMode === "face_to_face" ? "Face-to-Face Session" : "Online Session"}`,
  ];

  if (record.meetingLocation) {
    lines.push(`Agreed Location: ${record.meetingLocation}`);
  }
  lines.push("", "Inquiry Notes:", record.inquiryMessage);
  return lines.join("\n");
}

function extractMeetLink(data: {
  hangoutLink?: string;
  conferenceData?: {
    entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
  };
}): string | undefined {
  if (data.hangoutLink) {
    return data.hangoutLink;
  }
  return data.conferenceData?.entryPoints?.find(
    (entry) => entry.entryPointType === "video" && entry.uri,
  )?.uri;
}

export async function createCalendarAppointmentEvent(
  record: AppointmentRecord,
): Promise<{ eventId: string; meetLink?: string }> {
  const config = getCalendarConfig();
  if (!config) {
    throw new Error("Google Calendar is not configured.");
  }
  if (!record.slotStart || !record.slotEnd) {
    throw new Error("Appointment slot is missing.");
  }

  const accessToken = await getGoogleAccessToken(config);
  const settings = getSchedulingSettings();
  const wantsGoogleMeet =
    record.meetingMode === "online" &&
    (record.onlinePlatform ?? "google_meet") === "google_meet";

  const baseEventBody: Record<string, unknown> = {
    summary: `${record.meetingPurpose} — ${record.visitorName}`,
    description: buildCalendarEventDescription(record),
    start: {
      dateTime: record.slotStart,
      timeZone: record.timezone ?? settings.timezone,
    },
    end: {
      dateTime: record.slotEnd,
      timeZone: record.timezone ?? settings.timezone,
    },
    attendees: [
      {
        email: record.visitorEmail,
        displayName: record.visitorName,
      },
    ],
    extendedProperties: {
      private: {
        portfolioAppointmentId: record.id,
      },
    },
  };

  if (record.meetingMode === "face_to_face" && record.meetingLocation) {
    baseEventBody.location = record.meetingLocation;
  }

  const insertUrl = new URL(
    `${GOOGLE_CALENDAR_BASE_URL}/calendars/${encodeURIComponent(config.calendarId)}/events`,
  );
  insertUrl.searchParams.set("sendUpdates", "all");
  if (wantsGoogleMeet) {
    insertUrl.searchParams.set("conferenceDataVersion", "1");
    baseEventBody.conferenceData = {
      createRequest: {
        requestId: `appt-${record.id}-${Date.now()}`,
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    };
  }

  let response = await fetch(insertUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(baseEventBody),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  // Service accounts on personal Gmail accounts can reject conferenceData or attendees.
  if (!response.ok && response.status === 400 && wantsGoogleMeet) {
    delete baseEventBody.conferenceData;
    insertUrl.searchParams.delete("conferenceDataVersion");
    response = await fetch(insertUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(baseEventBody),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  }

  if (!response.ok && response.status === 403) {
    // Retry without attendee invitations if service account lacks Domain-Wide Delegation.
    delete baseEventBody.attendees;
    insertUrl.searchParams.set("sendUpdates", "none");
    response = await fetch(insertUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(baseEventBody),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  }

  if (!response.ok) {
    throw new Error(`Google Calendar event creation failed (${response.status})`);
  }

  const created = (await response.json()) as {
    id?: string;
    hangoutLink?: string;
    conferenceData?: {
      entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
    };
  };

  if (!created.id) {
    throw new Error("Google Calendar returned event without an ID.");
  }

  const fallbackOnlineUrl = process.env.APPOINTMENT_ONLINE_FALLBACK_URL?.trim();
  const meetLink =
    extractMeetLink(created) ??
    (record.meetingMode === "online" ? fallbackOnlineUrl || undefined : undefined);

  return {
    eventId: created.id,
    meetLink,
  };
}

export async function updateCalendarAppointmentEvent(
  eventId: string,
  record: AppointmentRecord,
): Promise<{ meetLink?: string }> {
  const config = getCalendarConfig();
  if (!config) {
    throw new Error("Google Calendar is not configured.");
  }
  if (!record.slotStart || !record.slotEnd) {
    throw new Error("Appointment slot is missing.");
  }

  const accessToken = await getGoogleAccessToken(config);
  const settings = getSchedulingSettings();

  const patchBody: Record<string, unknown> = {
    summary: `${record.meetingPurpose} — ${record.visitorName}`,
    description: buildCalendarEventDescription(record),
    start: {
      dateTime: record.slotStart,
      timeZone: record.timezone ?? settings.timezone,
    },
    end: {
      dateTime: record.slotEnd,
      timeZone: record.timezone ?? settings.timezone,
    },
  };

  if (record.meetingMode === "face_to_face" && record.meetingLocation) {
    patchBody.location = record.meetingLocation;
  }

  const patchUrl = new URL(
    `${GOOGLE_CALENDAR_BASE_URL}/calendars/${encodeURIComponent(config.calendarId)}/events/${encodeURIComponent(eventId)}`,
  );
  patchUrl.searchParams.set("sendUpdates", "all");

  let response = await fetch(patchUrl, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(patchBody),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok && response.status === 403) {
    patchUrl.searchParams.set("sendUpdates", "none");
    response = await fetch(patchUrl, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patchBody),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  }

  if (!response.ok) {
    throw new Error(`Google Calendar event update failed (${response.status})`);
  }

  const updated = (await response.json()) as {
    hangoutLink?: string;
    conferenceData?: {
      entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
    };
  };

  return {
    meetLink: extractMeetLink(updated) ?? record.meetingLink,
  };
}

export async function deleteCalendarAppointmentEvent(
  eventId: string,
): Promise<void> {
  const config = getCalendarConfig();
  if (!config) {
    return;
  }

  const accessToken = await getGoogleAccessToken(config);
  const deleteUrl = new URL(
    `${GOOGLE_CALENDAR_BASE_URL}/calendars/${encodeURIComponent(config.calendarId)}/events/${encodeURIComponent(eventId)}`,
  );
  deleteUrl.searchParams.set("sendUpdates", "all");

  let response = await fetch(deleteUrl, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  if (response.status === 403) {
    deleteUrl.searchParams.set("sendUpdates", "none");
    response = await fetch(deleteUrl, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
  }

  if (!response.ok && response.status !== 404 && response.status !== 410) {
    throw new Error(`Google Calendar event deletion failed (${response.status})`);
  }
}
