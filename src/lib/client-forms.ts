export interface ApiResult {
  ok: boolean;
  message: string;
  whatsapp_url?: string;
  appointment_id?: number;
  reference?: string;
}

export function isSafeWhatsAppUrl(url: unknown): url is string {
  if (typeof url !== "string" || url.trim() === "") return false;
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" && u.hostname === "wa.me";
  } catch {
    return false;
  }
}

export async function postForm(form: HTMLFormElement): Promise<ApiResult> {
  try {
    const res = await fetch("/api/book/", {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    const data = (await res.json()) as ApiResult;
    if (res.ok && data?.ok) return data;
    return { ok: false, message: data?.message || "Unable to submit right now. Please try again." };
  } catch {
    return {
      ok: false,
      message: "Network connection issue. Please check your internet or contact the clinic via phone/WhatsApp.",
    };
  }
}

/** Today's date (YYYY-MM-DD) in the clinic timezone — used for <input type=date min>. */
export function clinicToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function isSunday(isoDate: string): boolean {
  const [y, m, d] = isoDate.split("-").map(Number);
  return !!y && new Date(y, m - 1, d).getDay() === 0;
}

export const SUNDAY_MESSAGE =
  "Our clinic is closed on Sundays. Please select a date between Monday and Saturday.";

// ---- Pending WhatsApp booking reminder (kept in localStorage; no patient details) ----
const KEY = "sashvin_physio_pending_booking_v1";
let memory: PendingBooking | null = null;

export interface PendingBooking {
  version: 1;
  status: "pending_whatsapp";
  appointment_id: number | null;
  reference: string;
  whatsapp_url: string;
  saved_at: string;
}

export const PENDING_STORAGE_KEY = KEY;

function normalize(raw: unknown): PendingBooking | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  if (r.status !== "pending_whatsapp") return null;
  const id = Number(r.appointment_id);
  const apptId = Number.isInteger(id) && id > 0 ? id : null;
  const reference = typeof r.reference === "string" ? r.reference.trim().slice(0, 32) : "";
  const wa = typeof r.whatsapp_url === "string" ? r.whatsapp_url.trim() : "";
  const safeWa = isSafeWhatsAppUrl(wa) ? wa : "";
  if (!safeWa && !apptId && !reference) return null;
  return {
    version: 1,
    status: "pending_whatsapp",
    appointment_id: apptId,
    reference,
    whatsapp_url: safeWa,
    saved_at: typeof r.saved_at === "string" ? r.saved_at : "",
  };
}

function storage(): Storage | null {
  try {
    const s = window.localStorage;
    s.setItem("__sp_probe__", "1");
    s.removeItem("__sp_probe__");
    return s;
  } catch {
    return null;
  }
}

export function readPending(): PendingBooking | null {
  const s = storage();
  if (!s) return normalize(memory);
  try {
    const text = s.getItem(KEY);
    if (!text) return null;
    const valid = normalize(JSON.parse(text));
    if (!valid) s.removeItem(KEY);
    return valid;
  } catch {
    try {
      s.removeItem(KEY);
    } catch {}
    return null;
  }
}

export function savePending(record: Record<string, unknown>): PendingBooking | null {
  const valid = normalize(record);
  if (!valid) return null;
  memory = valid;
  try {
    storage()?.setItem(KEY, JSON.stringify(valid));
  } catch {}
  return valid;
}

export function clearPending() {
  memory = null;
  try {
    storage()?.removeItem(KEY);
  } catch {}
}

export const refLabel = (r: PendingBooking | null) =>
  r ? r.reference || (r.appointment_id ? `SP-${String(r.appointment_id).padStart(4, "0")}` : "") : "";
