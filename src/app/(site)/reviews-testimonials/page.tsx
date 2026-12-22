import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { BookButton } from "@/components/BookButton";
import { ReviewsExplorer, type NormalizedReview } from "@/components/ReviewsExplorer";
import { Breadcrumb } from "@/components/ui";
import { GOOGLE_REVIEWS, REVIEW_CATEGORIES } from "@/data/reviews";
import { CLINIC } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient Reviews & Testimonials | Sashvin Physio Trichy",
  description: "Read genuine patient reviews of Sashvin Physio in Trichy. Explore patient feedback about physiotherapy, chiropractic, osteopathy and rehabilitation.",
  alternates: { canonical: "/reviews-testimonials/" },
};

function normalize(): NormalizedReview[] {
  const out: NormalizedReview[] = [];
  for (const r of GOOGLE_REVIEWS) {
    if (!r?.quote?.trim()) continue;
    const tags: string[] = [];
    for (const t of r.tags ?? []) {
      const k = String(t).trim().toLowerCase();
      if (k in REVIEW_CATEGORIES && !tags.includes(k)) tags.push(k);
    }
    const primary = (r.category ?? "").trim().toLowerCase();
    if (primary in REVIEW_CATEGORIES && !tags.includes(primary)) tags.unshift(primary);
    if (!tags.length) tags.push("general");
    out.push({
      author: (r.author ?? "").trim() || "Verified Google Patient",
      rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
      date: (r.date ?? "").trim(),
      tags,
      quote: r.quote.trim(),
      source: (r.source ?? "").trim() || "Google Review",
    });
  }
  return out;
}

const JOURNEY = [
  { t: "Getting in Touch", p: "Contact the clinic to enquire about services and appointment availability." },
  { t: "First Visit", p: "Discuss your concerns and complete an appropriate clinical assessment." },
  { t: "Treatment & Guidance", p: "Understand the available treatment approaches and follow the agreed care plan." },
  { t: "Follow-up & Feedback", p: "Discuss your progress and share feedback about your experience." },
];

const FAQS = [
  { q: "Where can I read verified patient reviews for Sashvin Physio?", a: "You can visit the official Sashvin Physio Google Business Profile to read publicly available patient reviews and feedback." },
  { q: "Do patient reviews guarantee the same result for everyone?", a: "No. Reviews describe individual experiences. Every patient's condition, health history and response to treatment are different, so another person's experience cannot predict your results." },
  { q: "How can I share feedback or raise a concern?", a: "You can leave an honest review through our official Google Business Profile or contact Sashvin Physio directly to share feedback or discuss a concern." },
  { q: "Can I read reviews about a particular treatment?", a: "Where genuine, relevant reviews are available, you can explore feedback by treatment category. Not every service will necessarily have a separate patient review." },
  { q: "Can I write a review after my appointment?", a: "Yes. If you have visited Sashvin Physio, you can voluntarily share your honest experience through the clinic's official Google review link." },
  { q: "Does Sashvin Physio publish every patient review on its website?", a: "No. Reviews displayed on this website should be selected and presented with authenticity and privacy in mind. You can visit the official Google Business Profile to see the publicly available reviews." },
];

export default function ReviewsPage() {
  const reviews = normalize();
  const c = CLINIC;
  const g = CLINIC.googleReviewUrl || "https://maps.app.goo.gl/eG6ooUn1V7KwcjWU8";
  const w = (CLINIC as { googleWriteReviewUrl?: string }).googleWriteReviewUrl || g;
  return (
    <>
      <Breadcrumb variant="bar" items={[{ label: "Home", href: "/" }, { label: "Reviews & Testimonials" }]} />

      <section className="split-hero">
        <div className="container grid-2">
          <div>
            <span className="eyebrow-tag">PATIENT TRUST &amp; FEEDBACK &bull; {CLINIC.subtitle}</span>
            <h1>Patient Reviews &amp; Experiences at Sashvin Physio</h1>
            <p className="lead-text">
              Choosing a physiotherapy clinic is an important decision. Explore genuine patient reviews and feedback about their experiences at Sashvin Physio in Tiruchirappalli. These reviews offer perspectives shared by people who have visited our clinic for physiotherapy, chiropractic care, osteopathy, FDM therapy and sports rehabilitation. Every patient&apos;s condition and experience is different, and individual results may vary.
            </p>
            <div className="cta-cluster">
              <a href={g} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Read Google Reviews &#8599;</a>
              <BookButton className="btn btn-outline">Book an Appointment</BookButton>
            </div>
          </div>
          <div className="hero-media-card">
            <Image src="images/services/clinical-assesment-hero.jpg" alt="Patient consultation and movement assessment at Sashvin Physio in Tiruchirappalli" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section" id="categorized-reviews">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OFFICIAL GOOGLE REVIEWS</span>
            <h2>Browse Patient Reviews by Care Area</h2>
            <p>Explore patient feedback by treatment area to find reviews relevant to the service you are interested in. Reviews reflect individual experiences and should not be considered a guarantee of treatment outcomes.</p>
          </div>
          <ReviewsExplorer reviews={reviews} categories={REVIEW_CATEGORIES} googleUrl={g} writeReviewUrl={w} />
          <div id="repu-reviews-widget" className="repu-widget-slot" />
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OUR CARE APPROACH</span>
            <h2>What Shapes the Patient Experience at Sashvin Physio</h2>
            <p>Every patient&apos;s needs are different. Our approach focuses on listening carefully, understanding individual concerns, explaining treatment options and providing appropriate guidance throughout the care journey.</p>
          </div>
          <div className="grid-3">
            <div className="topic-card"><h3>Understanding Your Condition</h3><p>We begin by listening to your concerns, understanding your health history and assessing the movement difficulties that brought you to the clinic.</p></div>
            <div className="topic-card"><h3>Individualised Care Plans</h3><p>Assessment findings, treatment options and rehabilitation goals are discussed according to each patient&apos;s individual needs and clinical suitability.</p></div>
            <div className="topic-card"><h3>Morning &amp; Evening Clinic Hours</h3><p>Convenient Monday-to-Saturday morning and evening appointment timings make it easier to plan your visit to Sashvin Physio in Tiruchirappalli.</p></div>
          </div>
        </div>
      </section>

      {/* Feedback */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">SHARE YOUR EXPERIENCE</span>
            <h2>Your Feedback Helps Us Understand Your Experience</h2>
            <p>If you have visited Sashvin Physio, your honest feedback is valuable. You can share your experience of the appointment process, communication, clinic environment and treatment guidance. Both positive feedback and constructive suggestions help us understand the patient experience better.</p>
          </div>
          <div className="grid-4">
            <div className="topic-card"><h3>Appointment Experience</h3><p>Was booking your appointment and visiting the clinic straightforward?</p></div>
            <div className="topic-card"><h3>Communication</h3><p>Were your concerns listened to and your treatment options explained clearly?</p></div>
            <div className="topic-card"><h3>Clinic Environment</h3><p>How was your experience of the clinic facilities and overall environment?</p></div>
            <div className="topic-card"><h3>Overall Experience</h3><p>Is there anything you would like other patients to know about your visit?</p></div>
          </div>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <a href={w} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Write an Honest Google Review &#8599;</a>
            <p style={{ marginTop: 12, fontSize: 13.5, color: "var(--text-muted)" }}>Please avoid sharing sensitive medical details in public reviews.</p>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PATIENT JOURNEY</span>
            <h2>Your Journey at Sashvin Physio</h2>
            <p>A patient&apos;s experience begins before the first appointment and continues through assessment, treatment discussions and rehabilitation guidance.</p>
          </div>
          <div className="steps-grid-4">
            {JOURNEY.map((j, i) => (
              <div className="step-box-card" key={j.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{j.t}</h3>
                <p>{j.p}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 22 }}>
            <Link href="/patient-guide/" className="text-link">Learn More About Your First Visit &rarr;</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header">
            <span className="eyebrow-tag">FEEDBACK FAQS</span>
            <h2>Frequently Asked Questions About Patient Reviews</h2>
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

      {/* Local */}
      <section className="section section-light">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">SIT &ndash; TIRUCHIRAPPALLI</span>
            <h2>Looking for a Physiotherapy Clinic in Trichy? Get to Know Sashvin Physio</h2>
            <p style={{ marginBottom: 14 }}>If you are looking for physiotherapy and rehabilitation services in Tiruchirappalli, explore the <Link href="/services-treatments/" className="text-link">services</Link>, clinic information and patient feedback available on the Sashvin Physio website.</p>
            <p>Our clinic provides advanced physiotherapy, chiropractic care, osteopathy, FDM therapy and sports rehabilitation. You can read genuine patient feedback on Google and <Link href="/contact-us/" className="text-link">contact our team</Link> to enquire about an appointment. Learn more <Link href="/about-us/" className="text-link">about us</Link>.</p>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">CLINIC INFORMATION</span>
            <ul className="clean-check-list" style={{ marginTop: 10 }}>
              <li><strong>Clinic:</strong> {c.name}</li>
              <li><strong>Address:</strong> {c.addressDisplay}</li>
              <li><strong>Phone:</strong> <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a></li>
              <li><strong>WhatsApp:</strong> <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{c.phoneDisplay}</a></li>
              <li><strong>Hours:</strong> Monday–Saturday, {c.hoursMorning} and {c.hoursEvening}; Sunday closed.</li>
            </ul>
            <div className="cta-cluster" style={{ marginTop: 16 }}>
              <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">View on Google Maps &#8599;</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Your Experience Matters to Us</h2>
          <p>Have you visited Sashvin Physio? We welcome your honest feedback about your experience. If you are new to our clinic and would like to understand our services, contact us to discuss your concerns and enquire about an appointment.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <Link href="/contact-us/" className="btn btn-outline">Contact Us</Link>
            <a href={g} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">Read Google Reviews &#8599;</a>
          </div>
        </div>
      </section>
    </>
  );
}
