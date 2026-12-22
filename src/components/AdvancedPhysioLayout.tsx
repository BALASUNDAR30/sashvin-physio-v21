import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "./BookButton";
import { Breadcrumb, FaqList } from "./ui";
import { CLINIC, SERVICES, SITE_URL, conditionHref, serviceHref } from "@/lib/site";
import type { Service } from "@/lib/types";

const CONDITIONS = [
  { t: "Back Pain", p: "Physiotherapy assessment and rehabilitation for lower back discomfort, movement-related pain and difficulty with daily activities.", href: conditionHref("back-pain"), link: "Back Pain Treatment" },
  { t: "Neck Pain", p: "Assessment of neck movement, stiffness and related functional difficulties, with an appropriate rehabilitation approach.", href: conditionHref("neck-pain"), link: "Neck Pain Treatment" },
  { t: "Knee Pain", p: "Rehabilitation approaches for selected knee-related problems, including movement limitations and reduced strength.", href: conditionHref("knee-pain"), link: "Knee Pain Treatment" },
  { t: "Shoulder Pain", p: "Assessment and rehabilitation for shoulder stiffness, restricted movement and difficulty with arm activities.", href: conditionHref("shoulder-pain"), link: "Shoulder Pain Treatment" },
  { t: "Sports Injuries", p: "Rehabilitation planning for selected sports-related injuries, movement limitations and return-to-activity goals.", href: "/conditions-we-treat/", link: "Sports Injuries" },
  { t: "Post-operative Rehabilitation", p: "Guided rehabilitation following surgery, based on the procedure, medical advice and individual recovery stage.", href: "", link: "" },
];

const ASSESS = [
  "You experience recurring back, neck, shoulder or knee discomfort.",
  "You have difficulty bending, walking, lifting or performing everyday movements.",
  "Joint stiffness or reduced flexibility affects your activities.",
  "You are recovering from a sports-related injury.",
  "You need rehabilitation following surgery, based on your medical advice.",
  "You want professional guidance to improve strength, mobility and physical function.",
];

const TECHNIQUES = [
  { t: "Manual Therapy", p: "Hands-on techniques that may be used to address joint movement, soft-tissue restrictions and physical discomfort." },
  { t: "Therapeutic Exercises", p: "Guided exercises to work on strength, flexibility, balance, coordination and movement control." },
  { t: "Mobility & Flexibility Training", p: "Exercises and movement techniques designed to address restricted movement and improve functional mobility." },
  { t: "Strengthening & Conditioning", p: "Progressive exercises to develop muscle strength and physical capacity according to your needs." },
  { t: "Electrotherapy Modalities", p: "Selected modalities such as TENS, IFT and therapeutic ultrasound may be used as part of an appropriate treatment plan." },
  { t: "Functional Rehabilitation", p: "Exercises that help you practise movements relevant to everyday activities, work or sports." },
];

const STEPS = [
  { t: "Initial Discussion", p: "Your physiotherapist will ask about your symptoms, medical history, daily activities and the difficulties you are experiencing." },
  { t: "Physical Assessment", p: "Depending on your condition, the assessment may include movement, posture, joint mobility, strength and functional checks." },
  { t: "Treatment Planning", p: "Your physiotherapist will explain the assessment findings and discuss suitable treatment options and rehabilitation goals." },
  { t: "Treatment & Progress Review", p: "Treatment and exercises are provided according to your needs. Progress and the next steps are reviewed during follow-up appointments." },
];

const WHY = [
  { t: "Individualised Assessment", p: "Treatment planning begins with understanding your symptoms, movement and rehabilitation requirements." },
  { t: "Multiple Treatment Approaches", p: "Depending on your condition, suitable physiotherapy, hands-on techniques and rehabilitation exercises may be considered." },
  { t: "Clear Treatment Guidance", p: "We explain the assessment findings, treatment options and exercises so you can understand your care plan." },
  { t: "Convenient Local Access", p: "Visit Sashvin Physio at SIT, Tiruchirappalli for physiotherapy and rehabilitation enquiries." },
];

export function AdvancedPhysioLayout({ service: s }: { service: Service }) {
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
        { "@type": "ListItem", position: 3, name: "Advanced Physiotherapy", item: `${SITE_URL}${serviceHref(s.slug)}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: "Advanced Physiotherapy" }]} />

      {/* 1. Hero */}
      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">ADVANCED PHYSIOTHERAPY &amp; REHABILITATION</span>
            <h1>Advanced Physiotherapy &amp; Rehabilitation in Tiruchirappalli</h1>
            <p className="hero-lead">
              Looking for physiotherapy in Trichy? At Sashvin Physio, Tiruchirappalli, we provide personalised physiotherapy and rehabilitation for people experiencing pain, stiffness, movement difficulties and physical limitations. Our approach combines detailed assessment, appropriate hands-on treatment and guided therapeutic exercises to help you work towards better movement and everyday function.
            </p>
            <div className="cta-cluster">
              <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
              <a href={`tel:${c.phoneHref}`} className="btn btn-outline">Call {c.phoneDisplay}</a>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">Led by {c.founderName} ({c.founderCreds}) &bull; {c.subtitle}</p>
          </div>
          <div className="split-hero-media">
            <Image src={s.image} alt="Physiotherapist assessing a patient's movement at Sashvin Physio in Trichy" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* 2. Understanding + when to consider */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">OVERVIEW</span>
            <h2>Understanding Advanced Physiotherapy &amp; Rehabilitation</h2>
            <p>Advanced physiotherapy is an individualised approach to assessing and managing movement-related problems. It focuses on understanding why a person is experiencing pain, stiffness, reduced mobility or difficulty performing everyday activities.</p>
            <p>At Sashvin Physio, our physiotherapy approach begins with understanding your symptoms, health history, physical activity and movement limitations. Based on the assessment, your physiotherapist may recommend suitable hands-on techniques, therapeutic exercises, mobility training and other appropriate physiotherapy modalities.</p>
            <p>Whether you are experiencing back pain, neck discomfort, joint stiffness, a sports-related injury or difficulty moving after surgery, your treatment plan is selected according to your individual condition and rehabilitation needs.</p>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHO MAY BENEFIT</span>
            <h2>When to Consider a Physiotherapy Assessment</h2>
            <p>You may benefit from a physiotherapy assessment if pain, stiffness or movement difficulties are affecting your daily routine, work, exercise or physical activities. An assessment can help identify your current movement limitations and whether physiotherapy is suitable for your needs.</p>
            <ul className="clean-check-list">
              {ASSESS.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p style={{ marginTop: 14, fontSize: 14.5, color: "var(--text-muted)" }}>
              Sudden severe pain, significant injury, new weakness or numbness, or other concerning symptoms may require prompt medical evaluation before routine physiotherapy.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Conditions */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CONCERNS WE ASSESS</span>
            <h2>What Conditions Can Physiotherapy Help With?</h2>
            <p>Physiotherapy can form part of the care plan for a wide range of musculoskeletal and movement-related concerns. At Sashvin Physio in Tiruchirappalli, assessment helps identify your individual needs and determine whether physiotherapy and rehabilitation are appropriate for your condition.</p>
          </div>
          <div className="grid-3">
            {CONDITIONS.map((cd) => (
              <div className="topic-card" key={cd.t}>
                <h3>{cd.t}</h3>
                <p>{cd.p}</p>
                {cd.href && <Link href={cd.href} className="text-link">{cd.link} &rarr;</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Techniques */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">TREATMENT APPROACHES</span>
            <h2>Physiotherapy Treatments &amp; Rehabilitation Techniques</h2>
            <p>Physiotherapy may involve different treatment approaches depending on your assessment findings, symptoms and rehabilitation goals. Your physiotherapist will select suitable techniques rather than using the same treatment for everyone.</p>
          </div>
          <div className="grid-3">
            {TECHNIQUES.map((t) => (
              <div className="topic-card" key={t.t}>
                <h3>{t.t}</h3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Appointment */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CLINICAL WORKFLOW</span>
            <h2>What Happens During Your Physiotherapy Appointment?</h2>
            <p>Your first physiotherapy appointment is an opportunity to discuss your concerns, understand your movement difficulties and plan the next steps. Here is what you can generally expect at Sashvin Physio.</p>
          </div>
          <div className="steps-grid-4">
            {STEPS.map((st, i) => (
              <div className="step-box-card" key={st.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{st.t}</h3>
                <p>{st.p}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link href="/patient-guide/" className="text-link">Read our Patient Guide for your first visit &rarr;</Link>
          </p>
        </div>
      </section>

      {/* 6. Why choose */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">WHY SASHVIN PHYSIO</span>
            <h2>Why Choose Sashvin Physio for Physiotherapy in Trichy?</h2>
            <p>Choosing a physiotherapy clinic is an important step in managing your movement and rehabilitation needs. At Sashvin Physio, we focus on understanding each person&apos;s concerns and explaining the available treatment approaches clearly.</p>
          </div>
          <div className="grid-4">
            {WHY.map((w, i) => (
              <div className="topic-card" key={w.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{w.t}</h3>
                <p>{w.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About Physiotherapy</h2>
          </div>
          <FaqList faqs={s.faqs} variant="stack" />
        </div>
      </section>

      {/* 8. Local */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">VISIT US</span>
            <h2>Visit Sashvin Physio – Physiotherapy Clinic in SIT, Trichy</h2>
            <p style={{ marginBottom: 14 }}>Looking for a physiotherapy clinic in Tiruchirappalli? Sashvin Physio provides physiotherapy and rehabilitation services at SIT, Trichy.</p>
            <p style={{ marginBottom: 14 }}>Whether you are enquiring about back pain physiotherapy, neck pain treatment, sports injury rehabilitation or general movement-related concerns, contact our clinic to discuss your needs and arrange an appointment.</p>
            <ul className="clean-check-list">
              <li><strong>Clinic:</strong> {c.name}</li>
              <li><strong>Address:</strong> {c.addressDisplay}</li>
              <li><strong>Phone:</strong> <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a></li>
              <li><strong>WhatsApp:</strong> <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{c.phoneDisplay}</a></li>
            </ul>
            <div className="cta-cluster" style={{ marginTop: 16 }}>
              <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Get Directions &#8599;</a>
            </div>
          </div>
          <div className="map-embed" style={{ height: "100%", minHeight: 340 }}>
            <iframe src={mapSrc} title={`Map showing ${c.name}, ${c.subtitle}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Schedule Your Clinical Assessment</h2>
          <p>Take the first step towards understanding your movement concerns. Contact Sashvin Physio in Tiruchirappalli to enquire about an advanced physiotherapy assessment and discuss the right next step for your needs.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton service={s.listTitle}>Book an Appointment</BookButton>
            <a href={`tel:${c.phoneHref}`} className="btn btn-outline-light">Call {c.phoneDisplay}</a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>

      {/* 10. Other services */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">EXPLORE FURTHER</span>
            <h2>Other Services at Sashvin Physio</h2>
          </div>
          <div className="related-links-grid">
            {SERVICES.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={serviceHref(o.slug)} className="related-pill-card">
                <strong>{o.listTitle}</strong>
                <span>Learn more &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
