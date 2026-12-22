import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  appointmentSchema,
  buildWhatsAppUrl,
  cleanMultiline,
  cleanText,
  enquirySchema,
  normalizePhone,
  referenceFor,
} from "@/lib/booking";
import { hit, peek } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const RATE_WINDOW = 10 * 60 * 1000;

function json(status: number, ok: boolean, message: string, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok, message, ...extra }, { status });
}

function clientKey(req: NextRequest) {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local").trim();
}

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json(400, false, "Invalid form submission type.");
  }
  const get = (k: string) => form.get(k);

  // Honeypot: pretend success
  if (String(get("website_hp") ?? "").trim() !== "") {
    return json(200, true, "Thank you. Your request has been received.");
  }

  // Rate limit: max 5 *successful* submissions / 10 minutes per client (same as the PHP version)
  const rlKey = `form:${clientKey(req)}`;
  if (!peek(rlKey, 5, RATE_WINDOW)) {
    return json(
      429,
      false,
      "Too many submissions in a short time. Please wait a few minutes or call/WhatsApp the clinic directly.",
    );
  }

  if (String(get("consent") ?? "") !== "1") {
    return json(400, false, "Please confirm consent so our clinic team can contact you.");
  }

  const formType = cleanText(get("form_type"), 30);

  if (formType === "appointment") {
    const data = {
      patientName: cleanText(get("patient_name"), 120),
      phone: normalizePhone(cleanText(get("phone"), 25)).trim().slice(0, 20),
      service: cleanText(get("service"), 120),
      conditionArea: cleanText(get("condition_area"), 120),
      preferredDate: cleanText(get("preferred_date"), 20),
      preferredShift: cleanText(get("preferred_shift"), 60),
      notes: cleanMultiline(get("notes"), 1000),
    };
    const parsed = appointmentSchema.safeParse(data);
    if (!parsed.success) return json(400, false, parsed.error.issues[0].message);

    try {
      const row = await prisma.appointment.create({
        data: {
          patientName: data.patientName,
          phone: data.phone,
          service: data.service,
          conditionArea: data.conditionArea || null,
          preferredDate: data.preferredDate,
          preferredShift: data.preferredShift,
          notes: data.notes || null,
          status: "pending",
        },
      });
      hit(rlKey, 5, RATE_WINDOW);
      const reference = referenceFor(row.id);
      const lines = [
        "Hello Sashvin Physio, I just submitted an appointment request:",
        `Reference: ${reference}`,
        `Name: ${data.patientName}`,
        `Phone: ${data.phone}`,
        `Service: ${data.service}`,
        ...(data.conditionArea ? [`Area/Condition: ${data.conditionArea}`] : []),
        `Preferred Date: ${data.preferredDate}`,
        `Shift: ${data.preferredShift}`,
        ...(data.notes ? [`Notes: ${data.notes}`] : []),
      ];
      return json(
        200,
        true,
        "Your appointment request hasn't reached our clinic yet. Please open WhatsApp and press Send to complete your request.",
        { whatsapp_url: buildWhatsAppUrl(lines.join("\n")), appointment_id: row.id, reference },
      );
    } catch (err) {
      console.error("Appointment insert error:", err);
      return json(500, false, "We could not save your appointment request right now. Please call or WhatsApp the clinic directly.");
    }
  }

  if (formType === "enquiry") {
    const data = {
      fullName: cleanText(get("full_name"), 120),
      phone: normalizePhone(cleanText(get("phone"), 25)),
      email: cleanText(get("email"), 150),
      topic: cleanText(get("topic"), 150) || "General Enquiry",
      preferredDate: cleanText(get("preferred_date"), 20),
      message: cleanMultiline(get("message"), 2000),
    };
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) return json(400, false, parsed.error.issues[0].message);

    try {
      await prisma.enquiry.create({
        data: {
          fullName: data.fullName,
          phone: data.phone,
          email: data.email || null,
          topic: data.topic,
          preferredDate: data.preferredDate || null,
          message: data.message,
          status: "new",
        },
      });
      hit(rlKey, 5, RATE_WINDOW);
      const lines = [
        "Hello Sashvin Physio, I sent an enquiry via the website:",
        `Name: ${data.fullName}`,
        `Phone: ${data.phone}`,
        `Topic: ${data.topic}`,
        ...(data.preferredDate ? [`Preferred Date: ${data.preferredDate}`] : []),
        `Message: ${data.message}`,
      ];
      return json(
        200,
        true,
        "Thank you for contacting Sashvin Physio. Your enquiry has been submitted successfully. Our team will contact you using the details provided.",
        { whatsapp_url: buildWhatsAppUrl(lines.join("\n")) },
      );
    } catch (err) {
      console.error("Enquiry insert error:", err);
      return json(500, false, "We could not send your enquiry right now. Please call or WhatsApp the clinic directly.");
    }
  }

  return json(400, false, "Invalid form submission type.");
}

export function GET() {
  return json(405, false, "Method not allowed. Please submit the form properly.");
}
