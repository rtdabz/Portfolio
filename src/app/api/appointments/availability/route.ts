import { getAvailableScheduleSlots } from "@/lib/appointments/google-calendar";
import { getAppointmentRecord } from "@/lib/appointments/store";
import { verifySignedAppointmentToken } from "@/lib/appointments/tokens";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";

  const verified = verifySignedAppointmentToken(token, [
    "visitor_schedule",
    "visitor_manage",
  ]);

  if (!verified.valid) {
    return Response.json(
      { ok: false, error: "Invalid or expired scheduling session." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const record = await getAppointmentRecord(verified.claims.appointmentId);
  if (!record) {
    return Response.json(
      { ok: false, error: "Appointment request not found." },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  const expectedTokenId =
    verified.claims.purpose === "visitor_manage"
      ? record.manageTokenId
      : record.scheduleTokenId;

  if (verified.claims.tokenId !== expectedTokenId) {
    return Response.json(
      { ok: false, error: "Invalid scheduling token." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (record.status !== "accepted" && record.status !== "confirmed") {
    return Response.json(
      {
        ok: false,
        error: `Availability is only viewable for accepted or confirmed requests (current status: ${record.status}).`,
      },
      { status: 409, headers: { "Cache-Control": "no-store" } },
    );
  }

  const availability = await getAvailableScheduleSlots({
    excludeAppointmentId: record.id,
    excludeEventId:
      record.status === "confirmed" ? record.calendarEventId : undefined,
  });

  return Response.json(availability, {
    status: availability.configured ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
