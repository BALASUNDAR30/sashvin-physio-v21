"use client";

import { useRef, useState } from "react";
import { FormFeedback, type Feedback } from "./FormFeedback";
import { SUNDAY_MESSAGE, clinicToday, isSunday, postForm } from "@/lib/client-forms";

export function ContactForm({ topics }: { topics: string[] }) {
  const ref = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [minDate] = useState(() => clinicToday());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const data = await postForm(e.currentTarget);
    setSubmitting(false);
    if (data.ok) {
      setFeedback({ ok: true, message: data.message, whatsappUrl: data.whatsapp_url });
      ref.current?.reset();
    } else {
      setFeedback({ ok: false, message: data.message });
    }
  }

  return (
    <form id="contactForm" ref={ref} onSubmit={onSubmit} noValidate style={{ marginTop: 14 }}>
      <input type="hidden" name="form_type" value="enquiry" />
      <input type="text" name="website_hp" defaultValue="" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} aria-hidden="true" />

      <div className="form-group">
        <label htmlFor="ct_full_name">Your Full Name *</label>
        <input type="text" id="ct_full_name" name="full_name" required maxLength={120} placeholder="Your full name" />
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="ct_phone">Your Mobile / WhatsApp Number *</label>
          <input type="tel" id="ct_phone" name="phone" required maxLength={20} placeholder="+91 98765 43210" />
        </div>
        <div className="form-group">
          <label htmlFor="ct_email">Your Email Address (Optional)</label>
          <input type="email" id="ct_email" name="email" maxLength={150} placeholder="you@example.com" />
        </div>
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="ct_topic">Select a Service or Enquiry Topic</label>
          <select id="ct_topic" name="topic" defaultValue="General Enquiry">
            <option value="General Enquiry">General Enquiry</option>
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="ct_preferred_date">Preferred Appointment Date (Optional)</label>
          <input
            type="date"
            id="ct_preferred_date"
            name="preferred_date"
            min={minDate}
            onChange={(e) => {
              if (e.target.value && isSunday(e.target.value)) {
                e.target.value = "";
                setFeedback({ ok: false, message: SUNDAY_MESSAGE });
              }
            }}
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="ct_message">Tell Us How We Can Help You *</label>
        <textarea id="ct_message" name="message" rows={4} required maxLength={2000} placeholder="Please briefly describe your enquiry, the service you are interested in, or your preferred appointment time." />
      </div>
      <div className="form-group" style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <input type="checkbox" id="ct_consent" name="consent" value="1" required style={{ width: "auto", marginTop: 4 }} />
        <label htmlFor="ct_consent" style={{ fontSize: 13, fontWeight: 400, color: "#4B5563", margin: 0 }}>
          I agree to be contacted by Sashvin Physio regarding my enquiry and understand that my information will be used to respond to my request.
        </label>
      </div>
      <p style={{ fontSize: 12.5, color: "#6B7280", margin: "4px 0 0" }}>
        Please do not share detailed medical records or sensitive medical information through this form.
      </p>
      <FormFeedback feedback={feedback} />
      <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: 12 }}>
        {submitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
