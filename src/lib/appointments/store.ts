import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type {
  AppointmentRecord,
  SanitizedAppointmentSession,
} from "@/types/appointment";

interface StoredAppointmentsFile {
  version: 1;
  records: Record<string, AppointmentRecord>;
}

const KV_INDEX_KEY = "portfolio:appointments:confirmed-ids";
const KV_RECORD_PREFIX = "portfolio:appointment:";

let fileMutex: Promise<void> = Promise.resolve();

function getKvConfig(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  )?.trim();
  const token = (
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  )?.trim();

  if (!url || !token) {
    return null;
  }

  return { url: url.replace(/\/+$/, ""), token };
}

async function kvCommand<T = unknown>(
  args: readonly (string | number)[],
): Promise<T> {
  const kv = getKvConfig();
  if (!kv) {
    throw new Error("KV configuration missing");
  }

  const response = await fetch(kv.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${kv.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) {
    throw new Error(`KV request failed with status ${response.status}`);
  }

  const data = (await response.json()) as { result?: T; error?: string };
  if (data.error) {
    throw new Error(data.error);
  }
  return data.result as T;
}

function getLocalStorePath(): string {
  const customPath = process.env.APPOINTMENTS_STORE_PATH?.trim();
  if (customPath) {
    return path.resolve(customPath);
  }
  if (process.env.VERCEL === "1") {
    return path.join(os.tmpdir(), "portfolio-appointments.json");
  }
  return path.join(process.cwd(), ".data", "appointments.json");
}

async function readLocalStore(): Promise<StoredAppointmentsFile> {
  const filePath = getLocalStorePath();
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredAppointmentsFile>;
    if (parsed && parsed.records && typeof parsed.records === "object") {
      return { version: 1, records: parsed.records };
    }
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== "ENOENT") {
      console.error("Failed reading local appointment store", error);
    }
  }
  return { version: 1, records: {} };
}

async function writeLocalStore(data: StoredAppointmentsFile): Promise<void> {
  const filePath = getLocalStorePath();
  const dir = path.dirname(filePath);
  await fs.mkdir(/*turbopackIgnore: true*/ dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.tmp`;
  await fs.writeFile(
    /*turbopackIgnore: true*/ tempPath,
    JSON.stringify(data, null, 2),
    "utf8",
  );
  await fs.rename(
    /*turbopackIgnore: true*/ tempPath,
    /*turbopackIgnore: true*/ filePath,
  );
}

function withFileLock<T>(operation: () => Promise<T>): Promise<T> {
  const run = fileMutex.then(operation, operation);
  fileMutex = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function createAppointmentRecord(
  record: AppointmentRecord,
): Promise<void> {
  if (getKvConfig()) {
    await kvCommand([
      "SET",
      `${KV_RECORD_PREFIX}${record.id}`,
      JSON.stringify(record),
      "EX",
      60 * 60 * 24 * 90,
    ]);
    return;
  }

  await withFileLock(async () => {
    const store = await readLocalStore();
    store.records[record.id] = record;
    await writeLocalStore(store);
  });
}

export async function getAppointmentRecord(
  id: string,
): Promise<AppointmentRecord | null> {
  if (getKvConfig()) {
    const raw = await kvCommand<string | null>(["GET", `${KV_RECORD_PREFIX}${id}`]);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as AppointmentRecord;
  }

  return withFileLock(async () => {
    const store = await readLocalStore();
    return store.records[id] ?? null;
  });
}

export async function updateAppointmentRecord(
  id: string,
  updater: (current: AppointmentRecord) => AppointmentRecord | null,
): Promise<AppointmentRecord | null> {
  if (getKvConfig()) {
    const current = await getAppointmentRecord(id);
    if (!current) {
      return null;
    }
    const updated = updater(current);
    if (!updated) {
      return null;
    }
    await kvCommand([
      "SET",
      `${KV_RECORD_PREFIX}${updated.id}`,
      JSON.stringify(updated),
      "EX",
      60 * 60 * 24 * 90,
    ]);
    if (updated.status === "confirmed") {
      await kvCommand(["SADD", KV_INDEX_KEY, updated.id]);
    } else {
      await kvCommand(["SREM", KV_INDEX_KEY, updated.id]);
    }
    return updated;
  }

  return withFileLock(async () => {
    const store = await readLocalStore();
    const current = store.records[id];
    if (!current) {
      return null;
    }
    const updated = updater(current);
    if (!updated) {
      return null;
    }
    store.records[id] = updated;
    await writeLocalStore(store);
    return updated;
  });
}

export async function listConfirmedAppointments(
  excludeAppointmentId?: string,
): Promise<AppointmentRecord[]> {
  if (getKvConfig()) {
    const ids = await kvCommand<string[]>(["SMEMBERS", KV_INDEX_KEY]);
    if (!Array.isArray(ids) || ids.length === 0) {
      return [];
    }
    const records = await Promise.all(ids.map((id) => getAppointmentRecord(id)));
    return records.filter(
      (record): record is AppointmentRecord =>
        Boolean(record) &&
        record!.status === "confirmed" &&
        record!.id !== excludeAppointmentId,
    );
  }

  return withFileLock(async () => {
    const store = await readLocalStore();
    return Object.values(store.records).filter(
      (record) =>
        record.status === "confirmed" &&
        record.id !== excludeAppointmentId,
    );
  });
}

export function sanitizeAppointmentSession(
  record: AppointmentRecord,
): SanitizedAppointmentSession {
  return {
    id: record.id,
    visitorName: record.visitorName,
    visitorEmail: record.visitorEmail,
    contactNumber: record.contactNumber,
    inquiryType: record.inquiryType,
    meetingPurpose: record.meetingPurpose,
    inquiryMessage: record.inquiryMessage,
    status: record.status,
    createdAt: record.createdAt,
    actionExpiresAt: record.actionExpiresAt,
    decisionAt: record.decisionAt,
    meetingMode: record.meetingMode,
    onlinePlatform: record.onlinePlatform,
    slotStart: record.slotStart,
    slotEnd: record.slotEnd,
    timezone: record.timezone,
    meetingLink: record.meetingLink,
    meetingLocation: record.meetingLocation,
    locationConfirmed: record.locationConfirmed,
    hasCalendarEvent: Boolean(record.calendarEventId),
    rescheduleCount: record.rescheduleCount ?? 0,
  };
}
