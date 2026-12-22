import type { Metadata } from "next";
import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb } from "@/components/ui";
import { CLINIC, SERVICES, serviceHref } from "@/lib/site";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient Guide & First Visit | Sashvin Physio Trichy",
  description:
    "Prepare for your first visit to Sashvin Physio in Trichy. Find clinic timings, what to bring, appointment steps and useful patient information.",
  alternates: { canonical: "/patient-guide/" },
};

const CHECKLIST = [
  { t: "Comfortable clothing", p: "Wear loose-fitting clothes that allow the physiotherapist to assess the relevant body area and observe your movement." },
  { t: "Medical reports", p: "Bring previous X-rays, MRI scans, ultrasound reports, prescriptions or surgical discharge summaries if available." },
  { t: "Treatment history", p: "Bring details of previous physiotherapy, medical treatment, injuries or procedures relevant to your current concern." },
  { t: "Medication information", p: "Keep a list of your current medications and any relevant medical conditions or allergies." },
  { t: "Sports or exercise information", p: "If you are visiting for sports rehabilitation, be ready to discuss your sport, training routine and the activities that cause discomfort." },
  { t: "Footwear", p: "Bring your usual athletic or walking footwear if your assessment involves walking, running or sports-related movement." },
];

const BEFORE_VISIT = [
  { t: "Book Your Appointment", p: "Contact the clinic by phone or WhatsApp to enquire about available appointment times. Booking in advance can help you plan your visit." },
  { t: "Arrive Prepared", p: "Keep your medical reports, prescriptions and previous treatment information ready if available." },
  { t: "Wear Comfortable Clothing", p: "Choose clothing that allows you to move comfortably and makes it easier to assess the affected area." },
  { t: "Explain Your Concerns Clearly", p: "Be prepared to describe where you experience discomfort, when it started and which activities make it better or worse." },
  { t: "Share Your Medical History", p: "Inform your clinician about relevant medical conditions, previous injuries, surgeries, medications and allergies." },
  { t: "Ask Questions", p: "If you are unsure about an assessment or proposed treatment, ask your clinician to explain it. You should understand the process before proceeding." },
];

const STEPS = [
  { t: "Discussion About Your Concerns", p: "Your physiotherapist will ask about your symptoms, when they began, your medical history and how they affect your everyday activities." },
  { t: "Physical & Movement Assessment", p: "Depending on your condition, the assessment may include posture, joint mobility, muscle strength, flexibility and functional movement." },
  { t: "Explanation & Treatment Planning", p: "Your clinician will explain the assessment findings and discuss appropriate treatment approaches and rehabilitation goals." },
  { t: "Treatment & Next Steps", p: "Depending on your condition and assessment, suitable treatment or exercises may begin. Your clinician will also discuss follow-up and home-care guidance where appropriate." },
];

const AFTER = [
  { t: "Understand Your Assessment", p: "Ask your clinician to explain the findings and what they mean for your movement and daily activities." },
  { t: "Follow Your Care Plan", p: "Follow the agreed treatment and exercise guidance. Discuss any difficulties you experience." },
  { t: "Attend Follow-up Visits", p: "Follow-up appointments may be used to review your progress and adjust your rehabilitation plan." },
  { t: "Share Your Feedback", p: "Inform your clinician about changes in symptoms, exercise difficulties or new concerns." },
];

const PREPARE: Record<string, string> = {
  "advanced-physiotherapy-rehabilitation": "Relevant medical history, reports and comfortable clothing for movement assessment.",
  "chiropractic-care": "Details of neck, back or joint concerns, previous injuries and relevant medical reports.",
  osteopathy: "Medical history, current symptoms and details of previous treatment or relevant procedures.",
  "fdm-therapy": "Information about the location of discomfort, how it started and movements that affect it.",
  "sports-rehabilitation": "Sports footwear, details of your sport and training routine, and previous injury information.",
};

const SAFETY = [
  { t: "Share Information", p: "Tell your clinician about your health history and current concerns." },
  { t: "Understand Your Treatment", p: "Ask questions about proposed techniques and exercises." },
  { t: "Communicate Comfort", p: "Let your clinician know if a treatment or movement causes discomfort." },
  { t: "Follow Guidance", p: "Follow the agreed treatment and exercise instructions and discuss any difficulties." },
];

function faqs() {
  const c = CLINIC;
  return [
    { q: "Do I need to book an appointment before visiting Sashvin Physio?", a: "We recommend contacting the clinic in advance to enquire about appointment availability. You can reach us by phone or WhatsApp to arrange your visit." },
    { q: "Do I need a doctor's referral to visit a physiotherapist?", a: "You can contact Sashvin Physio directly to enquire about an appointment. If you have a doctor's referral, medical reports or scans, bring them along. Some conditions may require medical evaluation before treatment." },
    { q: "What should I wear to my first physiotherapy appointment?", a: "Wear comfortable, loose-fitting clothing that allows you to move freely. Depending on your condition, your physiotherapist may need to assess the movement of your back, neck, shoulder, knee or another body area." },
    { q: "Should I bring my previous medical reports?", a: "Yes, if available. Previous X-rays, MRI scans, prescriptions, surgical records and physiotherapy reports can help your clinician understand your medical and treatment history." },
    { q: "How long will my first appointment take?", a: "The appointment duration can vary depending on your condition and assessment requirements. Contact the clinic to enquire about the expected appointment duration." },
    { q: "Can I bring someone with me to the clinic?", a: "If you need assistance or would feel more comfortable accompanied by someone, contact the clinic beforehand to discuss your visit arrangements." },
    { q: "What happens if I need more than one physiotherapy session?", a: "Your clinician will discuss whether follow-up sessions may be appropriate based on your assessment, condition and response to treatment. The recommended plan will depend on your individual needs." },
    { q: "What are the clinic timings and weekly holidays?", a: `Sashvin Physio operates Monday to Saturday, with morning appointments from ${c.hoursMorning} and evening appointments from ${c.hoursEvening}. Sunday is the weekly holiday.` },
  ];
}

export default function PatientGuidePage() {
  const c = CLINIC;
  const FAQS = faqs();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalBusiness", "Physiotherapy"],
      name: c.name,
      url: SITE_URL,
      telephone: c.phone,
      email: c.email || undefined,
      hasMap: c.googleMapsUrl,
      address: { "@type": "PostalAddress", streetAddress: "5/1, KK Kottai Road, near Axis Bank ATM, SIT", addressLocality: "Tiruchirappalli", addressRegion: "Tamil Nadu", postalCode: "620010", addressCountry: "IN" },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:30", closes: "14:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "17:30", closes: "21:30" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Patient Guide", item: `${SITE_URL}/patient-guide/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Patient Guide" }]} />

      {/* 1. Hero */}
      <section className="page-hero-compact">
        <div className="container">
          <span className="eyebrow-tag">IN-CLINIC VISIT GUIDE</span>
          <h1>Your First Visit to Sashvin Physio – Patient Guide</h1>
          <p className="hero-lead">
            Planning your first visit to Sashvin Physio in Tiruchirappalli? This patient guide explains how to prepare for your appointment, what documents to bring, our clinic timings and what generally happens during your initial assessment. Whether you are visiting for physiotherapy, chiropractic care, osteopathy, FDM therapy or sports rehabilitation, we want you to feel informed and prepared before arriving.
          </p>
        </div>
      </section>

      {/* 2 + 3. Location & checklist */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">CLINIC TIMINGS &amp; LOCATION</span>
            <h2>Where Is Sashvin Physio Located?</h2>
            <ul className="clean-check-list">
              <li><strong>Clinic:</strong> {c.name}</li>
              <li><strong>Address:</strong> {c.addressDisplay}</li>
              <li><strong>Morning appointments:</strong> {c.hoursMorning}, Monday to Saturday</li>
              <li><strong>Evening appointments:</strong> {c.hoursEvening}, Monday to Saturday</li>
              <li><strong>Weekly holiday:</strong> {c.hoursSunday}</li>
              <li><strong>Phone:</strong> <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a></li>
              <li><strong>WhatsApp:</strong> <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{c.phoneDisplay}</a></li>
            </ul>
            <p style={{ marginTop: 14 }}>
              If you are visiting for the first time, please check the clinic location before travelling. You can contact our team to confirm appointment availability and get directions.
            </p>
            <div className="cta-cluster" style={{ marginTop: 16 }}>
              <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Get Directions &#8599;</a>
            </div>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHAT TO BRING</span>
            <h2>Checklist for Your First Appointment</h2>
            <ul className="clean-check-list">
              {CHECKLIST.map((i) => (
                <li key={i.t}><strong>{i.t}:</strong> {i.p}</li>
              ))}
            </ul>
            <p style={{ marginTop: 14, fontSize: 14.5, color: "var(--text-muted)" }}>
              You do not need to have every document listed above. Bring whatever relevant information is available. If you have no previous reports, you can still contact the clinic to enquire about an appointment.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Before visiting */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PREPARING FOR YOUR VISIT</span>
            <h2>Before Visiting Sashvin Physio – Things to Know</h2>
            <p>A little preparation can make your first physiotherapy appointment easier. Before visiting the clinic, keep these simple points in mind.</p>
          </div>
          <div className="grid-2 guide-feature" style={{ alignItems: "center", marginBottom: 28 }}>
            <div className="hero-media-card">
              <Image src={"images/Sashvin Physiotherapy Treatment Room.png"} alt="Treatment room at Sashvin Physio, Tiruchirappalli" width={900} height={640} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="grid-2 guide-mini-grid" style={{ gap: 16 }}>
              {BEFORE_VISIT.slice(0, 4).map((s, i) => (
                <div className="topic-card" key={s.t}>
                  <span className="step-num-badge">0{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid-2">
            {BEFORE_VISIT.slice(4).map((s, i) => (
              <div className="topic-card" key={s.t}>
                <span className="step-num-badge">0{i + 5}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. During */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">STEP-BY-STEP JOURNEY</span>
            <h2>What Happens During Your First Physiotherapy Appointment?</h2>
          </div>
          <div className="steps-grid-4">
            {STEPS.map((s, i) => (
              <div className="step-box-card" key={s.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
          <div className="hero-media-card guide-wide-image" style={{ marginTop: 28 }}>
            <Image src={"images/services/clinical-assesment-hero.jpg"} alt="Physical movement assessment at Sashvin Physio" width={900} height={600} sizes="(max-width: 900px) 100vw, 900px" />
          </div>
        </div>
      </section>

      {/* 6. After */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">AFTER YOUR VISIT</span>
            <h2>What Happens After Your First Appointment?</h2>
          </div>
          <div className="guide-prose">
            <p>Your first appointment helps establish an understanding of your condition and rehabilitation needs. After the assessment, your physiotherapist may discuss a treatment plan, suitable exercises and the next steps in your care.</p>
            <p>Depending on your condition, you may be advised to attend follow-up sessions, practise selected exercises at home or seek further medical evaluation.</p>
            <p>The number and frequency of appointments will depend on your individual needs and progress.</p>
          </div>
          <div className="grid-4">
            {AFTER.map((s, i) => (
              <div className="topic-card" key={s.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Preparing for different treatments */}
      <section className="section section-light">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="section-header">
            <span className="eyebrow-tag">SERVICE-SPECIFIC PREPARATION</span>
            <h2>Preparing for Different Types of Treatment</h2>
            <p>Sashvin Physio provides different physiotherapy and hands-on treatment approaches. The information below can help you prepare according to the service you are enquiring about.</p>
          </div>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr><th scope="col">Service</th><th scope="col">What to prepare</th></tr>
              </thead>
              <tbody>
                {SERVICES.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row"><Link href={serviceHref(s.slug)} className="text-link">{s.listTitle}</Link></th>
                    <td>{PREPARE[s.slug] ?? "Relevant medical history, reports and comfortable clothing."}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 14, fontSize: 14.5, color: "var(--text-muted)", textAlign: "center" }}>
            These are general preparation suggestions. Your clinician may ask for additional information depending on your condition.
          </p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Patient Guide – Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Safety */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PATIENT INFORMATION &amp; SAFETY</span>
            <h2>Your Comfort, Safety &amp; Communication Matter</h2>
          </div>
          <div className="guide-prose">
            <p>We encourage every patient to share relevant health information and ask questions during their visit. Understanding your concerns and medical history helps your clinician assess your needs and discuss appropriate care options.</p>
            <p>Please inform your clinician about previous surgeries, medical conditions, medications, allergies, recent injuries or any changes in your symptoms.</p>
            <p>If you experience new or worsening symptoms, significant weakness, severe pain or other concerning changes, inform your clinician promptly. Some symptoms may require medical assessment before proceeding with routine physiotherapy.</p>
          </div>
          <div className="grid-4">
            {SAFETY.map((s) => (
              <div className="topic-card" key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Ready to Schedule Your In-Clinic Assessment?</h2>
          <p>Planning your first visit to Sashvin Physio? Contact our clinic to enquire about appointment availability, get directions and prepare for your physiotherapy or specialised treatment assessment. We look forward to helping you take the next step in your care.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <a href={`tel:${c.phoneHref}`} className="btn btn-outline-light">Call {c.phoneDisplay}</a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
