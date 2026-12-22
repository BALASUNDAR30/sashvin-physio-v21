import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "./BookButton";
import Link from "next/link";
import { Breadcrumb, FaqList } from "./ui";
import { CLINIC, SITE_URL, conditionHref, serviceHref } from "@/lib/site";
import type { Service } from "@/lib/types";
import "@/styles/osteopathy.css";

export function OsteopathyLayout({ service: s }: { service: Service }) {
  const introImg = s.introImage || s.heroImage || s.image;
  const expectImg = s.expectImage || "images/Sashvin Physiotherapy Treatment Room.png";
  const ctaLabel = s.ctaLabel || "Book an Appointment";
  const pad = (n: number) => String(n).padStart(2, "0");
  const c = CLINIC;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent("Sashvin Physio")}&ftid=0x3baaf5d26a826927:0x7ccd7346e917a856&z=16&output=embed`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalBusiness", "Physiotherapy"],
      name: c.name,
      url: SITE_URL,
      telephone: c.phone,
      hasMap: c.googleMapsUrl,
      address: { "@type": "PostalAddress", streetAddress: "5/1, KK Kottai Road, near Axis Bank ATM, SIT", addressLocality: "Tiruchirappalli", addressRegion: "Tamil Nadu", postalCode: "620010", addressCountry: "IN" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services & Treatments", item: `${SITE_URL}/services-treatments/` },
        { "@type": "ListItem", position: 3, name: s.title, item: `${SITE_URL}${serviceHref(s.slug)}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <div id="osteoEditorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: s.title }]} />

      <section className="ost-section ost-hero">
        <div className="container ost-hero-inner">
          <span className="eyebrow-tag">{s.eyebrow}</span>
          <h1>{s.heroTitle ?? `${s.title} in Tiruchirappalli`}</h1>
          <p className="ost-hero-intro">{s.heroIntro}</p>
          <div className="ost-hero-actions">
            <BookButton service={s.listTitle}>{ctaLabel}</BookButton>
            <a href="#ost-what-expect" className="btn btn-outline">What to Expect</a>
          </div>
          <p className="ost-hero-meta">
            Led by {CLINIC.founderName} ({CLINIC.founderCreds}) &bull; {CLINIC.subtitle}
          </p>
        </div>
      </section>

      <section className="ost-section ost-white">
        <div className="container ost-split">
          <div className="ost-split-text">
            <span className="eyebrow-tag">WHOLE-BODY PERSPECTIVE</span>
            <h2>{s.whatIsTitle ?? "What is Osteopathy?"}</h2>
            {(s.whatIsParagraphs ?? [s.heroIntro]).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {introImg && (
            <div className="ost-split-media">
              <Image src={introImg} alt="Manual osteopathy consultation at Sashvin Physio in Tiruchirappalli" width={900} height={675} priority sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          )}
        </div>
      </section>

      <section className="ost-section ost-blush" id="ost-what-expect">
        <div className="container ost-split ost-split-reverse">
          <div className="ost-split-media">
            <Image src={expectImg} alt="Sashvin Physiotherapy Treatment Room in SIT – Tiruchirappalli" width={900} height={675} sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
          <div className="ost-split-text">
            <span className="eyebrow-tag">IN-CLINIC CARE</span>
            <h2>{s.expectTitle ?? "What to Expect?"}</h2>
            {!!s.expectItems?.length && (
              <ul className="ost-check-list">
                {s.expectItems.map((it) => {
                  const i = it.indexOf(":");
                  return (
                    <li key={it}>
                      <span>{i > 0 ? <><strong>{it.slice(0, i)}:</strong>{it.slice(i + 1)}</> : it}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="ost-section ost-white">
        <div className="container">
          <div className="ost-section-head">
            <span className="eyebrow-tag">CONSULTATION TOPICS</span>
            <h2>What Concerns May Be Discussed During an Osteopathy Consultation?</h2>
            <p>People may enquire about osteopathy for a range of musculoskeletal and movement-related concerns. The examples below are topics for assessment, not conditions that osteopathy is guaranteed to treat.</p>
          </div>
          <div className="grid-3">
            {[
              { t: "Back or Neck Discomfort", p: "Discussion and assessment of discomfort or stiffness affecting daily movement.", href: conditionHref("back-pain") },
              { t: "Shoulder or Hip Movement Concerns", p: "Assessment of restricted movement and difficulty with everyday activities.", href: conditionHref("shoulder-pain") },
              { t: "Joint Stiffness", p: "Evaluation of stiffness and how it relates to your movement and activities.", href: "" },
              { t: "Muscle Tightness", p: "Understanding muscle tension and how it may relate to posture and movement habits.", href: "" },
              { t: "Movement Limitations", p: "Assessment of movements that feel restricted or uncomfortable.", href: "/conditions-we-treat/" },
            ].map((x) => (
              <div className="topic-card" key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
                {x.href && <Link href={x.href} className="text-link">Learn more &rarr;</Link>}
              </div>
            ))}
          </div>
          <p className="callout-note" style={{ maxWidth: 820, margin: "22px auto 0" }}>
            New, severe or unexplained symptoms may need medical assessment before manual treatment.
          </p>
        </div>
      </section>

      {!!s.techniques?.length && (
        <section className="ost-section ost-white">
          <div className="container">
            <div className="ost-section-head">
              <span className="eyebrow-tag">MANUAL TECHNIQUES</span>
              <h2>{s.techniquesTitle ?? "Tailored, Hands-On Treatment"}</h2>
              {s.techniquesSubtitle && <p>{s.techniquesSubtitle}</p>}
            </div>
            <div className="ost-tech-grid">
              {s.techniques.map((t, i) => (
                <article className="ost-card" key={t.title}>
                  <div className="ost-card-body">
                    <span className="ost-card-num">{pad(i + 1)}</span>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="ost-section ost-blush">
        <div className="container ost-split">
          <div className="ost-split-text">
            <span className="eyebrow-tag">SUITABILITY</span>
            <h2>Who May Consider an Osteopathy Assessment?</h2>
            <p>Adults experiencing musculoskeletal discomfort, stiffness or movement difficulties may enquire about an osteopathy assessment.</p>
            <p>Suitability depends on your medical history, symptoms and clinical assessment. Osteopathy is not appropriate for every person or every situation.</p>
          </div>
          <div className="ost-split-text">
            <span className="eyebrow-tag">SAFETY</span>
            <h2>Is Manual Osteopathy Suitable for Everyone?</h2>
            <p>No. Manual osteopathy is not suitable in every situation. The practitioner should review your health history and symptoms before recommending any hands-on technique.</p>
            <p>If you have urgent or concerning symptoms, please seek appropriate medical care rather than relying on a website to decide whether osteopathy is suitable for you.</p>
          </div>
        </div>
      </section>

      {!!s.benefits?.length && (
        <section className="ost-section ost-warm">
          <div className="container">
            <div className="ost-section-head">
              <span className="eyebrow-tag">PATIENT BENEFITS</span>
              <h2>{s.benefitsTitle ?? "Why Choose Manual Osteopathy?"}</h2>
            </div>
            <div className="ost-benefits-grid">
              {s.benefits.map((b, i) => (
                <article className="ost-benefit-card" key={b.title}>
                  <div className="ost-card-body">
                    <span className="ost-card-num">{pad(i + 1)}</span>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="ost-section ost-white">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="ost-section-head">
            <span className="eyebrow-tag">UNDERSTANDING THE DIFFERENCE</span>
            <h2>Osteopathy and Physiotherapy – How Are They Different?</h2>
          </div>
          <div className="guide-prose">
            <p>Osteopathy commonly uses a hands-on assessment and manual approaches. Physiotherapy may include exercise-based rehabilitation, movement retraining and other interventions.</p>
            <p>The approaches can overlap, and the appropriate option depends on your needs and the practitioner&apos;s assessment. Learn more about our{" "}
              <Link href={serviceHref("advanced-physiotherapy-rehabilitation")} className="text-link">Advanced Physiotherapy &amp; Rehabilitation</Link>{" "}
              and <Link href={serviceHref("chiropractic-care")} className="text-link">Chiropractic Care</Link> services.</p>
          </div>
        </div>
      </section>

      <section className="ost-section ost-blush">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="ost-section-head">
            <span className="eyebrow-tag">PREPARING FOR YOUR VISIT</span>
            <h2>Your First Osteopathy Appointment</h2>
            <p>To help your practitioner understand your concerns, you may like to bring or prepare the following.</p>
          </div>
          <ul className="ost-check-list" style={{ maxWidth: 640, margin: "0 auto" }}>
            <li><span><strong>Reports:</strong> relevant medical reports or scan results, if available.</span></li>
            <li><span><strong>Health information:</strong> a list of medicines and any relevant medical history.</span></li>
            <li><span><strong>Clothing:</strong> comfortable clothing that allows movement assessment.</span></li>
            <li><span><strong>Questions:</strong> anything you would like the practitioner to explain.</span></li>
          </ul>
          <p style={{ textAlign: "center", marginTop: 18 }}>
            <Link href="/patient-guide/" className="text-link">Read our Patient Guide for first-visit preparation &rarr;</Link>
          </p>
        </div>
      </section>

      {s.quoteText && (
        <section className="ost-quote-band">
          <div className="container ost-quote-wrap">
            <span className="eyebrow-tag" style={{ marginBottom: 12 }}>OUR CLINIC APPROACH</span>
            <blockquote>{s.quoteText}</blockquote>
            {s.quoteNote && <p className="ost-quote-note">{s.quoteNote}</p>}
          </div>
        </section>
      )}

      <section className="ost-section ost-white">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="ost-section-head">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About Osteopathy</h2>
          </div>
          <FaqList faqs={s.faqs} variant="stack" />
        </div>
      </section>

      <section className="ost-section ost-blush">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">VISIT US</span>
            <h2>Osteopathy at Sashvin Physio, Tiruchirappalli</h2>
            <p style={{ marginBottom: 14 }}>Sashvin Physio is located in the SIT area of Tiruchirappalli. Contact us to discuss your concerns and enquire about an osteopathy consultation.</p>
            <ul className="clean-check-list">
              <li><strong>Clinic:</strong> {c.name}</li>
              <li><strong>Address:</strong> {c.addressDisplay}</li>
              <li><strong>Phone:</strong> <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a></li>
              <li><strong>Opening hours:</strong> Monday–Saturday, {c.hoursMorning} and {c.hoursEvening}; Sunday closed.</li>
            </ul>
            <div className="cta-cluster" style={{ marginTop: 16 }}>
              <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Get Directions &#8599;</a>
              <Link href="/contact-us/" className="btn btn-outline btn-sm">Contact Us</Link>
            </div>
          </div>
          <div className="map-embed" style={{ height: "100%", minHeight: 320 }}>
            <iframe src={mapSrc} title={`Map showing ${c.name}, ${c.subtitle}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      <section className="ost-cta-band">
        <div className="container">
          <span className="eyebrow-tag">{CLINIC.subtitle}</span>
          <h2>Ready to Book Your {s.title} Consultation?</h2>
          <p>Visit {CLINIC.clinicLabel} for a gentle, assessment-led session tailored to your comfort.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton service={s.listTitle}>{ctaLabel}</BookButton>
            <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
            <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}
