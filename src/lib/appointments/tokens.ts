import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export type AppointmentTokenPurpose =
  | "owner_accept"
  | "owner_decline"
  | "visitor_schedule"
  | "visitor_manage";

export interface AppointmentTokenClaims {
  v: 1;
  purpose: AppointmentTokenPurpose;
  appointmentId: string;
  tokenId: string;
  exp: number;
}

const globalForSecret = globalThis as typeof globalThis & {
  __portfolioDevAppointmentSecret?: string;
};

function getSigningSecret(): string {
  const configured = process.env.APPOINTMENT_SECRET?.trim();
  if (configured) {
    return configured;
  }

  // In single-instance environments where APPOINTMENT_SECRET wasn't explicitly set,
  // derive a deterministic server-side secret from existing private credentials.
  const privateMaterial =
    process.env.RESEND_API_KEY?.trim() ||
    process.env.GOOGLE_CLIENT_SECRET?.trim() ||
    process.env.GITHUB_TOKEN?.trim();

  if (privateMaterial) {
    return createHash("sha256")
      .update(`portfolio-appointment-key:${privateMaterial}`)
      .digest("hex");
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("APPOINTMENT_SECRET environment variable is required.");
  }

  if (!globalForSecret.__portfolioDevAppointmentSecret) {
    globalForSecret.__portfolioDevAppointmentSecret = randomBytes(32).toString("hex");
  }
  return globalForSecret.__portfolioDevAppointmentSecret;
}

function signEncodedPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSignedAppointmentToken(options: {
  purpose: AppointmentTokenPurpose;
  appointmentId: string;
  tokenId: string;
  expiresAtMs: number;
}): string {
  const claims: AppointmentTokenClaims = {
    v: 1,
    purpose: options.purpose,
    appointmentId: options.appointmentId,
    tokenId: options.tokenId,
    exp: Math.floor(options.expiresAtMs),
  };

  const encodedPayload = Buffer.from(JSON.stringify(claims), "utf8").toString(
    "base64url",
  );
  const signature = signEncodedPayload(encodedPayload, getSigningSecret());
  return `${encodedPayload}.${signature}`;
}

export type VerifyTokenResult =
  | { valid: true; claims: AppointmentTokenClaims }
  | { valid: false; reason: "malformed" | "invalid_signature" | "expired" };

export function verifySignedAppointmentToken(
  token: string,
  expectedPurposes?: readonly AppointmentTokenPurpose[],
): VerifyTokenResult {
  if (!token || typeof token !== "string") {
    return { valid: false, reason: "malformed" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "malformed" };
  }

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) {
    return { valid: false, reason: "malformed" };
  }

  let secret: string;
  try {
    secret = getSigningSecret();
  } catch {
    return { valid: false, reason: "invalid_signature" };
  }

  const expectedSig = signEncodedPayload(encodedPayload, secret);
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, reason: "invalid_signature" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    );
  } catch {
    return { valid: false, reason: "malformed" };
  }

  if (!parsed || typeof parsed !== "object") {
    return { valid: false, reason: "malformed" };
  }

  const claims = parsed as Partial<AppointmentTokenClaims>;
  if (
    claims.v !== 1 ||
    typeof claims.appointmentId !== "string" ||
    typeof claims.tokenId !== "string" ||
    typeof claims.exp !== "number" ||
    !Number.isFinite(claims.exp) ||
    typeof claims.purpose !== "string"
  ) {
    return { valid: false, reason: "malformed" };
  }

  if (
    expectedPurposes &&
    expectedPurposes.length > 0 &&
    !expectedPurposes.includes(claims.purpose as AppointmentTokenPurpose)
  ) {
    return { valid: false, reason: "malformed" };
  }

  if (Date.now() > claims.exp) {
    return { valid: false, reason: "expired" };
  }

  return {
    valid: true,
    claims: claims as AppointmentTokenClaims,
  };
}

export function createTokenId(): string {
  return randomBytes(16).toString("hex");
}

export function getActionTtlMs(): number {
  const hours = Number(process.env.APPOINTMENT_ACTION_TTL_HOURS ?? 48);
  const safeHours = Number.isFinite(hours) && hours >= 1 && hours <= 168 ? hours : 48;
  return safeHours * 60 * 60_000;
}
