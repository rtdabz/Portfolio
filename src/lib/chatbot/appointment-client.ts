import type {
  AppointmentRequestDraft,
  AvailabilityPayload,
  MeetingMode,
  OnlinePlatform,
  SanitizedAppointmentSession,
} from "@/types/appointment";

export const MEETING_PURPOSE_SUGGESTIONS: readonly string[] = [
  "Project Consultation",
  "Collaboration Discussion",
  "Technical / System Architecture Review",
  "Freelance / Contract Scope",
  "General Meet & Greet",
] as const;

export function createEmptyAppointmentDraft(): AppointmentRequestDraft {
  return {
    fullName: "",
    email: "",
    contactNumber: "",
    inquiryType: "",
    meetingPurpose: "",
    message: "",
  };
}

export async function requestAppointmentApproval(
  draft: AppointmentRequestDraft,
): Promise<
  | {
      ok: true;
      appointment: SanitizedAppointmentSession;
      sessionToken: string;
    }
  | { ok: false; error: string }
> {
  try {
    const response = await fetch("/api/appointments/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(draft),
    });

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          appointment?: SanitizedAppointmentSession;
          sessionToken?: string;
          error?: string;
        }
      | null;

    if (!response.ok || !data?.ok || !data.appointment || !data.sessionToken) {
      return {
        ok: false,
        error:
          data?.error ??
          "Could not submit your meeting request right now. Please try again.",
      };
    }

    return {
      ok: true,
      appointment: data.appointment,
      sessionToken: data.sessionToken,
    };
  } catch {
    return {
      ok: false,
      error: "A network error prevented submitting your meeting request.",
    };
  }
}

export async function fetchAppointmentSession(token: string): Promise<
  | { ok: true; appointment: SanitizedAppointmentSession }
  | { ok: false; error: string; status?: number }
> {
  try {
    const response = await fetch(
      `/api/appointments/session?token=${encodeURIComponent(token)}`,
      {
        method: "GET",
        cache: "no-store",
      },
    );

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          appointment?: SanitizedAppointmentSession;
          error?: string;
        }
      | null;

    if (!response.ok || !data?.ok || !data.appointment) {
      return {
        ok: false,
        error:
          data?.error ??
          "Could not load this appointment session. The link may be invalid or expired.",
        status: response.status,
      };
    }

    return {
      ok: true,
      appointment: data.appointment,
    };
  } catch {
    return {
      ok: false,
      error: "A network error prevented loading your appointment session.",
    };
  }
}

export async function fetchAppointmentAvailability(
  token: string,
): Promise<AvailabilityPayload> {
  try {
    const response = await fetch(
      `/api/appointments/availability?token=${encodeURIComponent(token)}`,
      {
        method: "GET",
        cache: "no-store",
      },
    );

    const data = (await response.json().catch(() => null)) as
      | (Partial<AvailabilityPayload> & { ok?: boolean; error?: string })
      | null;

    if (data && typeof data.configured === "boolean") {
      return {
        configured: data.configured,
        timezone: data.timezone ?? "UTC",
        slotMinutes: data.slotMinutes ?? 30,
        days: Array.isArray(data.days) ? data.days : [],
        error: data.error,
      };
    }

    return {
      configured: false,
      timezone: "UTC",
      slotMinutes: 30,
      days: [],
      error:
        data?.error ??
        (!response.ok
          ? "Unable to retrieve available calendar slots right now."
          : undefined),
    };
  } catch {
    return {
      configured: false,
      timezone: "UTC",
      slotMinutes: 30,
      days: [],
      error: "A network error prevented loading calendar availability.",
    };
  }
}

export async function confirmAppointmentBooking(input: {
  token: string;
  meetingMode: MeetingMode;
  onlinePlatform?: OnlinePlatform;
  slotStart: string;
  slotEnd: string;
  meetingLocation?: string;
  locationConfirmed?: boolean;
}): Promise<
  | {
      ok: true;
      appointment: SanitizedAppointmentSession;
      emailDelivered: boolean;
    }
  | { ok: false; error: string }
> {
  try {
    const response = await fetch("/api/appointments/confirm", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          appointment?: SanitizedAppointmentSession;
          emailDelivered?: boolean;
          error?: string;
        }
      | null;

    if (!response.ok || !data?.ok || !data.appointment) {
      return {
        ok: false,
        error:
          data?.error ??
          "Could not confirm this appointment slot. Please pick another time.",
      };
    }

    return {
      ok: true,
      appointment: data.appointment,
      emailDelivered: Boolean(data.emailDelivered),
    };
  } catch {
    return {
      ok: false,
      error: "A network error prevented confirming your appointment.",
    };
  }
}

export async function rescheduleConfirmedAppointment(input: {
  token: string;
  slotStart: string;
  slotEnd: string;
  meetingLocation?: string;
  locationConfirmed?: boolean;
}): Promise<
  | {
      ok: true;
      appointment: SanitizedAppointmentSession;
      emailDelivered: boolean;
    }
  | { ok: false; error: string }
> {
  try {
    const response = await fetch("/api/appointments/manage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: input.token,
        action: "reschedule",
        slotStart: input.slotStart,
        slotEnd: input.slotEnd,
        meetingLocation: input.meetingLocation,
        locationConfirmed: input.locationConfirmed,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          appointment?: SanitizedAppointmentSession;
          emailDelivered?: boolean;
          error?: string;
        }
      | null;

    if (!response.ok || !data?.ok || !data.appointment) {
      return {
        ok: false,
        error:
          data?.error ??
          "Could not reschedule this appointment right now. Please try another slot.",
      };
    }

    return {
      ok: true,
      appointment: data.appointment,
      emailDelivered: Boolean(data.emailDelivered),
    };
  } catch {
    return {
      ok: false,
      error: "A network error prevented rescheduling your appointment.",
    };
  }
}

export async function cancelConfirmedAppointment(token: string): Promise<
  | {
      ok: true;
      appointment: SanitizedAppointmentSession;
      emailDelivered: boolean;
    }
  | { ok: false; error: string }
> {
  try {
    const response = await fetch("/api/appointments/manage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token,
        action: "cancel",
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          appointment?: SanitizedAppointmentSession;
          emailDelivered?: boolean;
          error?: string;
        }
      | null;

    if (!response.ok || !data?.ok || !data.appointment) {
      return {
        ok: false,
        error:
          data?.error ??
          "Could not cancel this appointment right now. Please try again.",
      };
    }

    return {
      ok: true,
      appointment: data.appointment,
      emailDelivered: Boolean(data.emailDelivered),
    };
  } catch {
    return {
      ok: false,
      error: "A network error prevented cancelling your appointment.",
    };
  }
}

export function formatClientAppointmentSlot(
  startIso?: string,
  endIso?: string,
  timezone?: string,
): string {
  if (!startIso || !endIso) {
    return "To be scheduled";
  }

  const start = new Date(startIso);
  const end = new Date(endIso);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "Scheduled time";
  }

  const resolvedTz =
    timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  try {
    const dateFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: resolvedTz,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const timeFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: resolvedTz,
      hour: "numeric",
      minute: "2-digit",
    });
    return `${dateFmt.format(start)} • ${timeFmt.format(start)} – ${timeFmt.format(end)} (${resolvedTz})`;
  } catch {
    return `${start.toLocaleString()} – ${end.toLocaleTimeString()}`;
  }
}

export function formatAppointmentSummaryText(
  draft: AppointmentRequestDraft,
): string {
  return [
    `Name: ${draft.fullName}`,
    `Email: ${draft.email}`,
    `Contact Number: ${draft.contactNumber}`,
    `Inquiry Type: ${draft.inquiryType}`,
    `Preferred Purpose: ${draft.meetingPurpose}`,
    `Notes / Message: ${draft.message}`,
  ].join("\n");
}

export function isOnlineModeInput(input: string): boolean {
  return /\b(online|virtual|remote|video|meet|zoom|teams)\b/i.test(
    input.trim(),
  );
}

export function isFaceToFaceModeInput(input: string): boolean {
  return /\b(face[\s-]*to[\s-]*face|in[\s-]*person|physical|onsite|on-site|f2f)\b/i.test(
    input.trim(),
  );
}

export function isGoogleMeetInput(input: string): boolean {
  return /\b(google\s*meet|gmeet|meet)\b/i.test(input.trim());
}

export function isOtherPlatformInput(input: string): boolean {
  return /\b(other|another|zoom|teams|discord|custom)\b/i.test(input.trim());
}
