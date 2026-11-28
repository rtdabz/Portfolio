const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const MAX_ATTEMPTS = 12;
const MAX_TRACKED_CLIENTS = 1024;
const MAX_BODY_BYTES = 32 * 1024;

const attemptsByClient = new Map<string, number>();
let windowEndsAt = Date.now() + RATE_LIMIT_WINDOW_MS;

export function isSameOriginJsonRequest(request: Request): boolean {
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    ?.trim()
    .toLowerCase();
  const fetchSite = request.headers.get("sec-fetch-site");

  return (
    contentType === "application/json" &&
    (!fetchSite || fetchSite === "same-origin")
  );
}

export function exceedsAppointmentRateLimit(request: Request): boolean {
  const now = Date.now();
  if (now >= windowEndsAt) {
    attemptsByClient.clear();
    windowEndsAt = now + RATE_LIMIT_WINDOW_MS;
  }

  const client =
    (process.env.VERCEL === "1" &&
      request.headers.get("x-vercel-forwarded-for")) ||
    "local";
  const attempts = attemptsByClient.get(client) ?? 0;

  if (
    attempts >= MAX_ATTEMPTS ||
    (attempts === 0 && attemptsByClient.size >= MAX_TRACKED_CLIENTS)
  ) {
    return true;
  }

  attemptsByClient.set(client, attempts + 1);
  return false;
}

export async function readBoundedJsonBody(
  request: Request,
): Promise<Record<string, unknown> | null> {
  if (!request.body) {
    return null;
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return null;
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let json = "";
  let bytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        return null;
      }
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  const parsed: unknown = JSON.parse(json + decoder.decode());
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return null;
  }

  return parsed as Record<string, unknown>;
}
