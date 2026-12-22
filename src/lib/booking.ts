import { z } from "zod";
import { CLINIC } from "@/data/clinic";

const TZ = "Asia/Kolkata";

export function cleanText(v: unknown, max: number): string {
  return String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanMultiline(v: unknown, max: number): string {
  return String(v ?? "").replace(/\r\n?/g, "\n").trim().slice(0, max);
}

export function normalizePhone(v: string): string {
  return v.replace(/[^\d+\-\s()]/g, "");
}

export function isValidPhone(v: string): boolean {
  const len = v.replace(/\D/g, "").length;
  return len >= 10 && len <= 15;
}

/** Today's date (YYYY-MM-DD) in the clinic's timezone. */
export function todayInClinicTz(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

/** Returns an error message, or null if the date is OK. Empty string is treated as "no date". */
export function validateClinicDate(dateStr: string): string | null {
  if (dateStr === "") return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  const d = m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
  if (!m || !d || d.toISOString().slice(0, 10) !== dateStr) return "Please select a valid date.";
  if (dateStr < todayInClinicTz()) return "Please select today or a future date.";
  if (d.getUTCDay() === 0)
    return "Our clinic is closed on Sundays. Please select a date between Monday and Saturday.";
  return null;
}

export function buildWhatsAppUrl(message: string): string {
  const num = CLINIC.whatsapp.replace(/\D/g, "") || "919787416473";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const referenceFor = (id: number) => `SP-${String(id).padStart(4, "0")}`;

export const appointmentSchema = z.object({
  patientName: z.string().min(2, "Please enter your full name."),
  phone: z.string().refine(isValidPhone, "Please enter a valid mobile or WhatsApp number (10–15 digits)."),
  service: z.string().min(1, "Please select a service required."),
  conditionArea: z.string(),
  preferredDate: z
    .string()
    .min(1, "Please select your preferred appointment date.")
    .superRefine((v, ctx) => {
      const err = validateClinicDate(v);
      if (err) ctx.addIssue({ code: "custom", message: err });
    }),
  preferredShift: z.string().min(1, "Please select a preferred clinic timing (Morning or Evening)."),
  notes: z.string(),
});

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  phone: z.string().refine(isValidPhone, "Please enter a valid phone or WhatsApp number (10–15 digits)."),
  email: z
    .string()
    .refine((v) => v === "" || z.string().email().safeParse(v).success, "Please enter a valid email address or leave it blank."),
  topic: z.string(),
  preferredDate: z.string().superRefine((v, ctx) => {
    const err = validateClinicDate(v);
    if (err) ctx.addIssue({ code: "custom", message: err });
  }),
  message: z.string().min(5, "Please enter a brief message so our team can assist you."),
});
