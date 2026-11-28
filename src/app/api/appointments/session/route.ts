import {
  getAppointmentRecord,
  sanitizeAppointmentSession,
} from "@/lib/appointments/store";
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
      {
        ok: false,
        error:
          verified.reason === "expired"
            ? "This scheduling link has expired. Please submit a new request."
            : "This scheduling link is invalid.",
      },
      {
        status: verified.reason === "expired" ? 410 : 400,
        headers: { "Cache-Control": "no-store" },
      },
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
      { ok: false, error: "This scheduling link is no longer valid." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(
    {
      ok: true,
      appointment: sanitizeAppointmentSession(record),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
