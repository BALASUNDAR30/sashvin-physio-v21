"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  PENDING_STORAGE_KEY,
  SUNDAY_MESSAGE,
  clearPending,
  clinicToday,
  isSafeWhatsAppUrl,
  isSunday,
  postForm,
  readPending,
  refLabel,
  savePending,
  type PendingBooking,
} from "@/lib/client-forms";
import { FormFeedback, type Feedback } from "./FormFeedback";

type View = "form" | "pending" | "thanks";

interface Ctx {
  open: (service?: string) => void;
}
const BookingCtx = createContext<Ctx>({ open: () => {} });
export const useBooking = () => useContext(BookingCtx);

interface Props {
  services: string[];
  shifts: string[];
  clinicLabel: string;
  phoneHref: string;
  phoneText: string;
  children: React.ReactNode;
}

export function BookingProvider({ services, shifts, clinicLabel, phoneHref, phoneText, children }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<View>("form");
  const [record, setRecord] = useState<PendingBooking | null>(null);
  const [service, setService] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [minDate, setMinDate] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewRef = useRef<View>("form");
  viewRef.current = view;

  const cancelRedirect = () => {
    if (redirectTimer.current) clearTimeout(redirectTimer.current);
    redirectTimer.current = null;
  };

  const resetFresh = useCallback(() => {
    formRef.current?.reset();
    setService("");
    setFeedback(null);
    setRecord(null);
    setView("form");
  }, []);

  const open = useCallback((svc?: string) => {
    trigger.current = document.activeElement as HTMLElement | null;
    setMinDate(clinicToday());
    const pending = readPending();
    if (pending) {
      setRecord(pending);
      setView("pending");
    } else {
      setView("form");
      if (svc) setService(svc);
    }
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    cancelRedirect();
    setIsOpen(false);
    if (viewRef.current === "thanks") resetFresh();
    trigger.current?.focus?.();
  }, [resetFresh]);

  // Body scroll lock + Escape
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  // Focus first field
  useEffect(() => {
    if (isOpen && view === "form") {
      const t = setTimeout(() => document.getElementById("bk_patient_name")?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [isOpen, view]);

  // Cross-tab sync + bfcache restore (returning from WhatsApp)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === PENDING_STORAGE_KEY && !e.newValue && viewRef.current === "pending") resetFresh();
    };
    const onPageShow = () => {
      cancelRedirect();
      if (viewRef.current === "pending") {
        const p = readPending();
        if (p) setRecord(p);
        else resetFresh();
      }
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [resetFresh]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const data = await postForm(e.currentTarget);
    setSubmitting(false);
    if (!data.ok) return setFeedback({ ok: false, message: data.message });

    if (isSafeWhatsAppUrl(data.whatsapp_url)) {
      const saved = savePending({
        status: "pending_whatsapp",
        appointment_id: data.appointment_id,
        reference: data.reference || "",
        whatsapp_url: data.whatsapp_url,
        saved_at: new Date().toISOString(),
      });
      formRef.current?.reset();
      setService("");
      if (saved) {
        setRecord(saved);
        setFeedback(null);
        setView("pending");
        cancelRedirect();
        // brief delay so the pending UI + localStorage write land before the same-tab redirect
        redirectTimer.current = setTimeout(() => {
          redirectTimer.current = null;
          window.location.href = saved.whatsapp_url;
        }, 350);
        return;
      }
    }
    setFeedback({ ok: true, message: data.message });
    formRef.current?.reset();
    setService("");
  }

  function onDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.value && isSunday(e.target.value)) {
      e.target.value = "";
      setFeedback({ ok: false, message: SUNDAY_MESSAGE });
    }
  }

  function acknowledgeSent() {
    cancelRedirect();
    const current = readPending();
    clearPending();
    setRecord(current);
    setView("thanks");
    setTimeout(() => document.getElementById("bookingThanksCloseBtn")?.focus(), 40);
  }

  const ctx = useMemo(() => ({ open }), [open]);
  const title =
    view === "form"
      ? "Book an In-Clinic Assessment"
      : view === "pending"
        ? "Send Your Appointment Request"
        : "Appointment Request Received";
  const ref = refLabel(record);
  const hasSafeWa = !!record && isSafeWhatsAppUrl(record.whatsapp_url);

  const Summary = () =>
    ref ? (
      <dl className="booking-summary-card">
        <div className="booking-summary-row">
          <dt>Reference ID</dt>
          <dd>{ref}</dd>
        </div>
      </dl>
    ) : null;

  return (
    <BookingCtx.Provider value={ctx}>
      {children}
      <div
        className={`booking-modal-backdrop${isOpen ? " is-open" : ""}`}
        id="bookingModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bookingModalTitle"
        hidden={!isOpen}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="booking-modal-dialog">
          <div className="booking-modal-header">
            <div>
              <span className="eyebrow-tag" style={{ marginBottom: 4 }}>
                {clinicLabel}
              </span>
              <h2 id="bookingModalTitle" style={{ margin: 0, fontSize: 22 }}>
                {title}
              </h2>
            </div>
            <button type="button" className="modal-close-btn" onClick={close} aria-label="Close booking dialog">
              &times;
            </button>
          </div>

          {/* State 1: form */}
          <form id="bookingForm" ref={formRef} onSubmit={onSubmit} noValidate hidden={view !== "form"}>
            <input type="hidden" name="form_type" value="appointment" />
            <input
              type="text"
              name="website_hp"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: -9999 }}
              aria-hidden="true"
            />
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="bk_patient_name">Patient Full Name *</label>
                <input type="text" id="bk_patient_name" name="patient_name" required maxLength={120} placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label htmlFor="bk_phone">Mobile / WhatsApp Number *</label>
                <input type="tel" id="bk_phone" name="phone" required maxLength={20} placeholder="+91 98765 43210" />
              </div>
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="bk_service">Service Required *</label>
                <select id="bk_service" name="service" required value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">-- Select a Service --</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="bk_condition_area">Pain Area / Condition (Optional)</label>
                <input type="text" id="bk_condition_area" name="condition_area" maxLength={120} placeholder="e.g., Neck pain, Knee injury, Lower back" />
              </div>
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="bk_preferred_date">Preferred Date (Mon – Sat) *</label>
                <input type="date" id="bk_preferred_date" name="preferred_date" required min={minDate} onChange={onDateChange} />
              </div>
              <div className="form-group">
                <label htmlFor="bk_preferred_shift">Preferred Clinic Timing *</label>
                <select id="bk_preferred_shift" name="preferred_shift" required defaultValue="">
                  <option value="">-- Select Timing --</option>
                  {shifts.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="bk_notes">Brief Notes or Symptoms (Optional)</label>
              <textarea id="bk_notes" name="notes" rows={3} maxLength={1000} placeholder="Tell us briefly about your discomfort or preferred time window..." />
            </div>
            <div className="form-group" style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 8 }}>
              <input type="checkbox" id="bk_consent" name="consent" value="1" required style={{ width: "auto", marginTop: 4 }} />
              <label htmlFor="bk_consent" style={{ fontSize: 13, fontWeight: 400, color: "#4B5563", margin: 0 }}>
                I consent to Sashvin Physio (SIT – Tiruchirappalli) contacting me via phone or WhatsApp to confirm my in-clinic appointment. (Clinic closed on Sundays.)
              </label>
            </div>
            <FormFeedback feedback={feedback} />
            <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Submitting..." : "Confirm Appointment Request"}
              </button>
              <button type="button" className="btn btn-outline" onClick={close}>
                Cancel
              </button>
            </div>
          </form>

          {/* State 2: pending WhatsApp */}
          <div id="bookingPendingPanel" className="booking-state-panel" aria-live="polite" hidden={view !== "pending"}>
            <span className="booking-status-badge is-pending">Step 2 of 2 &bull; Pending WhatsApp Send</span>
            <p className="booking-state-lead">
              Your appointment request hasn&apos;t reached our clinic yet. Please open WhatsApp and press Send to complete your request.
            </p>
            {view === "pending" && <Summary />}
            <div className="booking-fallback-alert" hidden={hasSafeWa}>
              We could not load the WhatsApp link on this device. Please call or message Sashvin Physio directly at{" "}
              <a href={`tel:${phoneHref}`} className="text-link">
                {phoneText}
              </a>{" "}
              with your appointment reference above, then tap the button below to finish.
            </div>
            <div className="booking-state-actions">
              <a
                href={hasSafeWa ? record!.whatsapp_url : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa-solid"
                hidden={!hasSafeWa}
              >
                Send Appointment Request
              </a>
              <button type="button" className="btn btn-primary" onClick={acknowledgeSent}>
                I&apos;ve sent the message on WhatsApp
              </button>
              <button type="button" className="btn btn-outline" onClick={close}>
                Close
              </button>
            </div>
            <p className="booking-state-note">
              Closing this window keeps this reminder saved until you confirm you&apos;ve sent the message on WhatsApp.
            </p>
          </div>

          {/* State 3: thanks */}
          <div id="bookingThanksPanel" className="booking-state-panel" aria-live="polite" hidden={view !== "thanks"}>
            <h3 className="booking-state-heading">Thank You!</h3>
            <p className="booking-state-lead">Your appointment request has been successfully received by Sashvin Physio.</p>
            <p className="booking-state-lead">Our team will contact you shortly to confirm your appointment.</p>
            <p className="booking-state-lead">We look forward to helping you on your recovery journey!</p>
            {view === "thanks" && <Summary />}
            <div className="booking-state-actions">
              <button type="button" id="bookingThanksCloseBtn" className="btn btn-primary" onClick={close}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </BookingCtx.Provider>
  );
}
