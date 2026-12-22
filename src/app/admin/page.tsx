import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDelete";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { CLINIC } from "@/lib/site";
import {
  deleteAppointment,
  deleteEnquiry,
  logoutAction,
  updateAppointmentStatus,
  updateEnquiryStatus,
} from "./actions";

export const dynamic = "force-dynamic";

const APPT = ["pending", "confirmed", "completed", "cancelled"] as const;
const ENQ = ["new", "in_progress", "resolved", "closed"] as const;
const label = (s: string) => s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const when = (d: Date) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(d);

function waLink(phoneRaw: string, text: string) {
  let digits = phoneRaw.replace(/\D/g, "");
  if (digits.length === 10) digits = "91" + digits;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

const field = { display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4 } as const;

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; appt_status?: string; enq_status?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login/");

  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const apptStatus = (APPT as readonly string[]).includes(sp.appt_status ?? "") ? sp.appt_status! : "";
  const enqStatus = (ENQ as readonly string[]).includes(sp.enq_status ?? "") ? sp.enq_status! : "";

  let error = "";
  let totals = { appts: 0, pending: 0, enq: 0, newEnq: 0 };
  let appointments: Awaited<ReturnType<typeof prisma.appointment.findMany>> = [];
  let enquiries: Awaited<ReturnType<typeof prisma.enquiry.findMany>> = [];

  try {
    const [a, p, e, n, al, el] = await Promise.all([
      prisma.appointment.count(),
      prisma.appointment.count({ where: { status: "pending" } }),
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: "new" } }),
      prisma.appointment.findMany({
        where: {
          ...(apptStatus && { status: apptStatus }),
          ...(q && {
            OR: [
              { patientName: { contains: q } },
              { phone: { contains: q } },
              { service: { contains: q } },
              { conditionArea: { contains: q } },
            ],
          }),
        },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
      prisma.enquiry.findMany({
        where: {
          ...(enqStatus && { status: enqStatus }),
          ...(q && {
            OR: [
              { fullName: { contains: q } },
              { phone: { contains: q } },
              { topic: { contains: q } },
              { message: { contains: q } },
            ],
          }),
        },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
    ]);
    totals = { appts: a, pending: p, enq: e, newEnq: n };
    appointments = al;
    enquiries = el;
  } catch (err) {
    console.error("Admin dashboard DB error:", err);
    error = "Unable to load clinic records. Please verify your database migration.";
  }

  return (
    <div className="admin-page">
      <header className="dash-topbar">
        <div className="container dash-topbar-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Image src="/images/logo.png" alt="Sashvin Physio" width={40} height={40} style={{ objectFit: "contain" }} />
            <div>
              <strong style={{ fontSize: 17 }}>Sashvin Physio — Clinic Dashboard</strong>
              <span style={{ display: "block", fontSize: 12, color: "#A1A1AA" }}>
                Signed in as {session.name} &bull; {CLINIC.subtitle}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Link href="/" className="btn btn-outline-light" style={{ padding: "8px 14px", fontSize: 13 }}>Public Site</Link>
            <form action={logoutAction}>
              <button type="submit" className="btn btn-primary" style={{ padding: "8px 14px", fontSize: 13 }}>Logout</button>
            </form>
          </div>
        </div>
      </header>

      <div className="container" style={{ paddingBottom: 40 }}>
        {error && <div className="admin-alert error" style={{ marginTop: 20 }}>{error}</div>}

        <div className="dash-stats">
          <div className="stat-card"><span>Total Appointments</span><strong>{totals.appts}</strong></div>
          <div className="stat-card"><span>Pending Appointments</span><strong style={{ color: "#B45309" }}>{totals.pending}</strong></div>
          <div className="stat-card"><span>Total Enquiries</span><strong>{totals.enq}</strong></div>
          <div className="stat-card"><span>New Enquiries</span><strong style={{ color: "#991B1B" }}>{totals.newEnq}</strong></div>
        </div>

        <form method="GET" className="dash-panel" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", padding: "16px 20px" }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <label htmlFor="q" style={field}>Search Patient, Phone, Service or Topic</label>
            <input type="text" id="q" name="q" defaultValue={q} placeholder="Search..." className="admin-input" />
          </div>
          <div>
            <label htmlFor="appt_status" style={field}>Appointment Status</label>
            <select id="appt_status" name="appt_status" defaultValue={apptStatus} className="admin-input">
              <option value="">All Statuses</option>
              {APPT.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="enq_status" style={field}>Enquiry Status</label>
            <select id="enq_status" name="enq_status" defaultValue={enqStatus} className="admin-input">
              <option value="">All Statuses</option>
              {ENQ.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ padding: "9px 16px" }}>Filter</button>
            <Link href="/admin/" className="btn btn-outline" style={{ padding: "9px 14px" }}>Reset</Link>
          </div>
        </form>

        <div className="dash-panel">
          <h2 style={{ margin: "0 0 14px", fontSize: 19 }}>In-Clinic Appointment Requests ({appointments.length})</h2>
          {appointments.length === 0 ? (
            <p style={{ color: "#6B7280", margin: 0 }}>No appointment requests match the current filter.</p>
          ) : (
            <table className="dash-table">
              <thead>
                <tr><th>Patient</th><th>Service &amp; Area</th><th>Preferred Date &amp; Shift</th><th>Notes</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {appointments.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.patientName}</strong><br />
                      <a href={`tel:${r.phone}`} style={{ color: "#374151", fontSize: 13 }}>{r.phone}</a><br />
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>SP-{String(r.id).padStart(4, "0")} · {when(r.createdAt)}</span>
                    </td>
                    <td>
                      <strong>{r.service}</strong>
                      {r.conditionArea && (<><br /><span style={{ fontSize: 13, color: "#4B5563" }}>Area: {r.conditionArea}</span></>)}
                    </td>
                    <td>
                      <strong>{r.preferredDate}</strong><br />
                      <span style={{ fontSize: 13, color: "#4B5563" }}>{r.preferredShift}</span>
                    </td>
                    <td style={{ maxWidth: 220, fontSize: 13, color: "#374151" }}>
                      {r.notes ?? <span style={{ color: "#9CA3AF" }}>—</span>}
                    </td>
                    <td>
                      <span className={`badge badge-${r.status}`}>{label(r.status)}</span>
                      <form action={updateAppointmentStatus} style={{ marginTop: 6, display: "flex", gap: 4 }}>
                        <input type="hidden" name="id" value={r.id} />
                        <select name="status" defaultValue={r.status} className="admin-select">
                          {APPT.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                        </select>
                        <button type="submit" className="btn btn-outline" style={{ padding: "3px 8px", fontSize: 12 }}>Save</button>
                      </form>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <a
                          href={waLink(r.phone, `Hello ${r.patientName}, this is Sashvin Physio (SIT – Tiruchirappalli) regarding your ${r.service} appointment request for ${r.preferredDate} (${r.preferredShift}).`)}
                          target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline"
                          style={{ padding: "5px 10px", fontSize: 12, textAlign: "center" }}
                        >WhatsApp</a>
                        <form action={deleteAppointment}>
                          <input type="hidden" name="id" value={r.id} />
                          <ConfirmDeleteButton message="Delete this appointment permanently?" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="dash-panel">
          <h2 style={{ margin: "0 0 14px", fontSize: 19 }}>Contact Us Enquiries ({enquiries.length})</h2>
          {enquiries.length === 0 ? (
            <p style={{ color: "#6B7280", margin: 0 }}>No enquiries match the current filter.</p>
          ) : (
            <table className="dash-table">
              <thead>
                <tr><th>Sender</th><th>Topic &amp; Preferred Date</th><th>Message</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {enquiries.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.fullName}</strong><br />
                      <a href={`tel:${r.phone}`} style={{ color: "#374151", fontSize: 13 }}>{r.phone}</a>
                      {r.email && (<><br /><span style={{ fontSize: 12, color: "#6B7280" }}>{r.email}</span></>)}
                      <br /><span style={{ fontSize: 11, color: "#9CA3AF" }}>{when(r.createdAt)}</span>
                    </td>
                    <td>
                      <strong>{r.topic}</strong>
                      {r.preferredDate && (<><br /><span style={{ fontSize: 13, color: "#4B5563" }}>Date: {r.preferredDate}</span></>)}
                    </td>
                    <td style={{ maxWidth: 280, fontSize: 13, color: "#374151", whiteSpace: "pre-wrap" }}>{r.message}</td>
                    <td>
                      <span className={`badge badge-${r.status}`}>{label(r.status)}</span>
                      <form action={updateEnquiryStatus} style={{ marginTop: 6, display: "flex", gap: 4 }}>
                        <input type="hidden" name="id" value={r.id} />
                        <select name="status" defaultValue={r.status} className="admin-select">
                          {ENQ.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                        </select>
                        <button type="submit" className="btn btn-outline" style={{ padding: "3px 8px", fontSize: 12 }}>Save</button>
                      </form>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <a
                          href={waLink(r.phone, `Hello ${r.fullName}, thank you for contacting Sashvin Physio (SIT – Tiruchirappalli) regarding ${r.topic}.`)}
                          target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline"
                          style={{ padding: "5px 10px", fontSize: 12, textAlign: "center" }}
                        >WhatsApp</a>
                        <form action={deleteEnquiry}>
                          <input type="hidden" name="id" value={r.id} />
                          <ConfirmDeleteButton message="Delete this enquiry permanently?" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
