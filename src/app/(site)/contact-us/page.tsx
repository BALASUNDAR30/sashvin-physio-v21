import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/BookButton";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumb } from "@/components/ui";
import { CLINIC, SERVICES, SITE_URL, serviceHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Sashvin Physio | Physiotherapy Clinic in Trichy",
  description:
    "Contact Sashvin Physio in Trichy to book a physiotherapy appointment. Find our SIT clinic address, phone number, WhatsApp and opening hours.",
  alternates: { canonical: "/contact-us/" },
};

export default function ContactPage() {
  const c = CLINIC;
  // Pinned to the clinic's Google Maps place (feature id from its Maps link)
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent("Sashvin Physio")}&ftid=0x3baaf5d26a826927:0x7ccd7346e917a856&z=16&output=embed`;

  const faqs = [
    { q: "How can I book an appointment at Sashvin Physio?", a: "You can book an appointment using the website's Book Appointment button, call our clinic or contact us through WhatsApp." },
    { q: "Where is Sashvin Physio located?", a: `Sashvin Physio is located at ${c.addressDisplay}.` },
    { q: "What are the clinic opening hours?", a: `Our clinic operates Monday to Saturday, from ${c.hoursMorning} and ${c.hoursEvening}. Sunday is the weekly holiday.` },
    { q: "Can I enquire about a particular treatment before booking?", a: "Yes. You can contact us to enquire about advanced physiotherapy, chiropractic care, osteopathy, FDM therapy and sports rehabilitation." },
    { q: "Can I send an enquiry through WhatsApp?", a: "Yes. You can contact our clinic through the WhatsApp link provided on this page to enquire about appointments and services." },
    { q: "How can I find the clinic?", a: "Use the Google Maps directions link on this page to locate Sashvin Physio in the SIT area of Tiruchirappalli." },
  ];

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
      contactPoint: [{ "@type": "ContactPoint", contactType: "appointments", telephone: c.phone, availableLanguage: ["English", "Tamil"] }],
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
        { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_URL}/contact-us/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

      {/* 1. Hero */}
      <section className="page-hero-compact">
        <div className="container">
          <span className="eyebrow-tag">GET IN TOUCH</span>
          <h1>Contact {c.name} – Physiotherapy Clinic in Trichy</h1>
          <p className="hero-lead">
            Have questions about physiotherapy, chiropractic care, osteopathy, FDM therapy or sports rehabilitation? Get in touch with Sashvin Physio in Tiruchirappalli. Contact our team to enquire about treatments, appointment availability, clinic timings or directions to our clinic.
          </p>
        </div>
      </section>

      {/* 2 + 3. Clinic details & enquiry form */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">CLINIC DETAILS</span>
            <h2>Visit Sashvin Physio in Tiruchirappalli</h2>
            <ul className="clean-check-list" style={{ marginTop: 14 }}>
              <li><strong>Clinic Location:</strong> {c.addressDisplay}</li>
              <li>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a>
              </li>
              <li><strong>Morning Hours:</strong> {c.hoursMorning} (Monday–Saturday)</li>
              <li><strong>Evening Hours:</strong> {c.hoursEvening} (Monday–Saturday)</li>
              <li><strong>Weekly Holiday:</strong> {c.hoursSunday}</li>
              <li><strong>Additional Contact:</strong> <a href={`tel:${c.phoneSecondaryHref}`}>{c.phoneSecondaryDisplay}</a></li>
              {c.email && (
                <li><strong>Email:</strong> <a href={`mailto:${c.email}`}>{c.email}</a></li>
              )}
            </ul>
            <p style={{ marginTop: 14 }}>
              Planning a visit? Contact us in advance to enquire about appointment availability, confirm your preferred time and get directions to the clinic.
            </p>
            <div className="cta-cluster" style={{ marginTop: 20 }}>
              <BookButton>Book Appointment</BookButton>
              <a href={`tel:${c.phoneHref}`} className="btn btn-outline">Call Now</a>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
          </div>

          <div className="template-card" id="enquiry-form">
            <span className="eyebrow-tag">SEND A MESSAGE</span>
            <h2>Send an Enquiry to Sashvin Physio</h2>
            <p style={{ marginTop: 8 }}>
              Have a question about our services or want to enquire about an appointment? Fill in the form below and our team can contact you using the details you provide.
            </p>
            <ContactForm topics={SERVICES.map((s) => s.listTitle)} />
          </div>
        </div>
      </section>

      {/* 4. Map */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">FIND US</span>
            <h2>Visit {c.clinicLabel}</h2>
            <p>Find our physiotherapy clinic in the SIT area of Tiruchirappalli. Use Google Maps to view the clinic location and plan your visit.</p>
          </div>
          <div className="map-embed">
            <iframe
              src={mapSrc}
              title={`Map showing ${c.name}, ${c.subtitle}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p style={{ textAlign: "center", marginTop: 16 }}>{c.addressDisplay}</p>
          <div style={{ textAlign: "center", marginTop: 12 }}>
            <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Directions to Sashvin Physio – SIT, Tiruchirappalli &#8599;
            </a>
          </div>
        </div>
      </section>

      {/* 5. Ways to contact */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">REACH US</span>
            <h2>Choose the Best Way to Contact Us</h2>
            <p>We understand that everyone has a different preferred way of contacting a clinic. Choose the option that is most convenient for you.</p>
          </div>
          <div className="grid-3">
            <div className="topic-card">
              <span className="step-num-badge">01</span>
              <h3>Call Our Clinic</h3>
              <p>Have an immediate question about services, appointment availability or clinic timings? Call our team for assistance.</p>
              <div className="cta-cluster"><a href={`tel:${c.phoneHref}`} className="btn btn-primary btn-sm">Call {c.phoneDisplay}</a></div>
            </div>
            <div className="topic-card">
              <span className="step-num-badge">02</span>
              <h3>WhatsApp Us</h3>
              <p>Send us a WhatsApp message to enquire about services, appointments or directions to our clinic.</p>
              <div className="cta-cluster"><a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline btn-sm">Chat on WhatsApp</a></div>
            </div>
            <div className="topic-card">
              <span className="step-num-badge">03</span>
              <h3>Send an Online Enquiry</h3>
              <p>Prefer to write your enquiry? Use our online enquiry form and provide your contact details so our team can respond.</p>
              <div className="cta-cluster"><a href="#enquiry-form" className="btn btn-outline btn-sm">Send an Enquiry</a></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Timings */}
      <section className="section section-light">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="section-header">
            <span className="eyebrow-tag">OPENING HOURS</span>
            <h2>Sashvin Physio Clinic Timings</h2>
            <p>Plan your visit to Sashvin Physio during our regular clinic hours. Please contact us to enquire about appointment availability before travelling.</p>
          </div>
          <div className="grid-3">
            <div className="topic-card" style={{ textAlign: "center" }}>
              <span className="eyebrow-tag">MONDAY – SATURDAY</span>
              <h3>Morning Session</h3>
              <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand-red)" }}>{c.hoursMorning}</p>
            </div>
            <div className="topic-card" style={{ textAlign: "center" }}>
              <span className="eyebrow-tag">MONDAY – SATURDAY</span>
              <h3>Evening Session</h3>
              <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand-red)" }}>{c.hoursEvening}</p>
            </div>
            <div className="topic-card" style={{ textAlign: "center" }}>
              <span className="eyebrow-tag">WEEKLY HOLIDAY</span>
              <h3>Sunday</h3>
              <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand-red)" }}>Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OUR SERVICES</span>
            <h2>How Can We Help You?</h2>
            <p>Not sure which service you need? Explore the treatments available at Sashvin Physio or contact our team to discuss your concerns.</p>
          </div>
          <div className="related-pills-box" style={{ justifyContent: "center" }}>
            {SERVICES.map((s) => (
              <Link className="topic-pill" key={s.slug} href={serviceHref(s.slug)}>{s.listTitle}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section section-light">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions – Contact &amp; Appointments</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Let&apos;s Get You Started on Your Care Journey</h2>
          <p>Whether you need information about our treatments, want to enquire about an appointment or need directions to our clinic, the Sashvin Physio team is here to help. Get in touch with us today.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <a href={`tel:${c.phoneHref}`} className="btn btn-outline-light">Call Now</a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
