import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "./BookButton";
import { Breadcrumb, FaqList } from "./ui";
import { CLINIC, SERVICES, SITE_URL, conditionHref, serviceHref } from "@/lib/site";
import type { Service } from "@/lib/types";

const WHEN = [
  "Back discomfort that affects sitting, standing or everyday movement.",
  "Neck stiffness or difficulty turning your head comfortably.",
  "Certain joint-related movement restrictions.",
  "Musculoskeletal discomfort that affects your daily activities.",
  "A need to understand suitable hands-on treatment options.",
  "An interest in combining appropriate manual care with guided rehabilitation.",
];

const ASSESSMENT = [
  { t: "Discuss Your Concerns", p: "You will be asked about your symptoms, when they started, your medical history and how they affect your daily activities." },
  { t: "Movement & Physical Assessment", p: "Depending on your condition, the clinician may assess posture, joint movement, mobility, strength and relevant physical functions." },
  { t: "Discuss Suitable Treatment", p: "Your clinician will explain the assessment findings and discuss whether chiropractic techniques, physiotherapy, exercise-based rehabilitation or another approach is appropriate." },
  { t: "Treatment & Progress Review", p: "If suitable, treatment may involve selected hands-on techniques and movement guidance. Your response and progress should be reviewed during follow-up visits." },
];

const CONCERNS = [
  { t: "Back Discomfort", p: "Assessment of back-related discomfort, movement restrictions and difficulties with everyday activities.", href: conditionHref("back-pain") },
  { t: "Neck Stiffness", p: "Evaluation of neck movement, stiffness and related functional difficulties.", href: conditionHref("neck-pain") },
  { t: "Shoulder Movement Problems", p: "Assessment of restricted shoulder movement and difficulty with arm activities.", href: conditionHref("shoulder-pain") },
  { t: "Joint Mobility Concerns", p: "Evaluation of selected joint-related movement restrictions and physical discomfort.", href: "" },
  { t: "Postural & Movement Difficulties", p: "Understanding how posture, movement habits and physical activities relate to a person's concerns.", href: "" },
  { t: "Musculoskeletal Discomfort", p: "Assessment of selected muscle and joint-related concerns affecting daily movement.", href: "/conditions-we-treat/" },
];

const TECHNIQUES = [
  { t: "Joint Mobilisation", p: "Gentle, controlled manual movements that may be used to address selected joint mobility concerns." },
  { t: "Manual Therapy", p: "Hands-on techniques used to assess and address certain musculoskeletal movement problems." },
  { t: "Soft-Tissue Techniques", p: "Selected manual approaches involving muscles and surrounding soft tissues." },
  { t: "Movement Guidance", p: "Advice and guided movements that may support mobility and everyday physical function." },
  { t: "Exercise-Based Rehabilitation", p: "Appropriate exercises may be included to work on strength, mobility and movement control." },
  { t: "Individualised Treatment Planning", p: "Treatment approaches are selected based on assessment findings, individual needs and clinical suitability." },
];

const JOURNEY = [
  { t: "Initial Discussion", p: "Understand your symptoms, health history and daily movement difficulties." },
  { t: "Physical Assessment", p: "Review relevant movement, joint mobility and functional concerns." },
  { t: "Treatment Planning", p: "Discuss suitable hands-on approaches and rehabilitation options." },
  { t: "Progress Review", p: "Review your response to care and discuss the next steps." },
];

export function ChiropracticLayout({ service: s }: { service: Service }) {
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
        { "@type": "ListItem", position: 3, name: "Chiropractic Care", item: `${SITE_URL}${serviceHref(s.slug)}` },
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
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: "Chiropractic Care" }]} />

      {/* 1. Hero */}
      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">CHIROPRACTIC CARE &amp; MUSCULOSKELETAL ASSESSMENT</span>
            <h1>Chiropractic Care in Tiruchirappalli</h1>
            <p className="hero-lead">
              Looking for chiropractic treatment in Trichy? At Sashvin Physio in Tiruchirappalli, chiropractic care involves hands-on assessment and selected manual treatment approaches for certain spine, joint and movement-related concerns. We begin by understanding your symptoms, medical history and movement difficulties before discussing suitable care options.
            </p>
            <div className="cta-cluster">
              <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
              <a href={`tel:${c.phoneHref}`} className="btn btn-outline">Call {c.phoneDisplay}</a>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">Led by {c.founderName} ({c.founderCreds}) &bull; {c.subtitle}</p>
          </div>
          <div className="split-hero-media">
            <Image src={s.image} alt="Chiropractic care assessment at Sashvin Physio in Tiruchirappalli" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* 2 + 3. Understanding & when to consider */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">OVERVIEW</span>
            <h2>Understanding Chiropractic Care</h2>
            <p>Chiropractic care is a hands-on approach to assessing and managing certain musculoskeletal problems involving the spine, joints and surrounding soft tissues. It may include specific manual techniques and movement-based approaches selected according to an individual&apos;s condition.</p>
            <p>People may enquire about chiropractic care when they experience back discomfort, neck stiffness, restricted joint movement or other movement-related concerns. However, not every condition is suitable for chiropractic treatment.</p>
            <p>At Sashvin Physio, the process begins with understanding your symptoms, reviewing relevant health information and assessing your movement. Your clinician can then explain whether chiropractic care is appropriate and discuss other suitable treatment options where needed.</p>
            <p className="callout-note">
              Chiropractic care is not the same as simply cracking or adjusting the back. Treatment should be based on an appropriate assessment, clinical suitability and informed discussion.
            </p>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHO MAY BENEFIT</span>
            <h2>When to Consider an Assessment</h2>
            <p>You may consider a chiropractic assessment if you are experiencing certain spine, joint or movement-related concerns. An assessment helps understand your symptoms and determine whether chiropractic care or another approach is suitable.</p>
            <ul className="clean-check-list">
              {WHEN.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="callout-note callout-warn">
              Chiropractic treatment is not suitable for every person or every condition. Sudden severe pain, recent significant injury, unexplained symptoms, progressive weakness, numbness or other warning signs may require medical assessment before manual treatment. Your clinician should discuss relevant risks and alternatives with you.
            </p>
          </div>
        </div>
      </section>

      {/* 4. What happens */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">YOUR FIRST VISIT</span>
            <h2>What Happens During a Chiropractic Assessment?</h2>
            <p>Your first visit is focused on understanding your concerns and assessing whether chiropractic care is appropriate. The process may vary depending on your symptoms and health history.</p>
          </div>
          <div className="steps-grid-4">
            {ASSESSMENT.map((st, i) => (
              <div className="step-box-card" key={st.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{st.t}</h3>
                <p>{st.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Concerns */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CONCERNS WE ASSESS</span>
            <h2>Musculoskeletal Concerns We Assess</h2>
            <p>People visit a chiropractic practitioner with different spine, joint and movement-related concerns. The following are examples of concerns that may be assessed. The appropriate treatment depends on the individual&apos;s condition and clinical findings.</p>
          </div>
          <div className="grid-3">
            {CONCERNS.map((cd) => (
              <div className="topic-card" key={cd.t}>
                <h3>{cd.t}</h3>
                <p>{cd.p}</p>
                {cd.href && <Link href={cd.href} className="text-link">Learn more &rarr;</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Techniques */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">TREATMENT APPROACHES</span>
            <h2>Chiropractic Techniques &amp; Treatment Approaches</h2>
            <p>Chiropractic care may involve different hands-on approaches depending on the individual&apos;s assessment findings and clinical suitability. Your clinician should explain the purpose of any proposed technique before treatment.</p>
          </div>
          <div className="grid-3">
            {TECHNIQUES.map((t, i) => (
              <div className="topic-card" key={t.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{t.t}</h3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Comparison */}
      <section className="section">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="section-header">
            <span className="eyebrow-tag">UNDERSTANDING THE DIFFERENCE</span>
            <h2>Chiropractic Care vs Physiotherapy – Understanding the Difference</h2>
          </div>
          <div className="guide-prose">
            <p>Chiropractic care and physiotherapy are both concerned with musculoskeletal health, but they may use different approaches.</p>
            <p>Chiropractic care often includes hands-on techniques focused on selected spine and joint-related concerns. Physiotherapy has a broader rehabilitation focus and may include therapeutic exercises, movement training, manual therapy and other treatment modalities.</p>
            <p>Depending on the patient&apos;s condition, different approaches may be considered individually or as part of a coordinated care plan.</p>
          </div>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr><th scope="col">Chiropractic care</th><th scope="col">Physiotherapy</th></tr>
              </thead>
              <tbody>
                <tr><td>Often includes selected hands-on joint and spinal techniques.</td><td>Often includes rehabilitation exercises, movement training and manual therapy.</td></tr>
                <tr><td>Focuses on assessing certain musculoskeletal concerns.</td><td>Addresses a broad range of movement, strength and functional concerns.</td></tr>
                <tr><td>Treatment depends on clinical assessment and suitability.</td><td>Treatment depends on clinical assessment and rehabilitation needs.</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 14, textAlign: "center" }}>
            At Sashvin Physio, the appropriate approach should be discussed after understanding your individual concerns. Explore our{" "}
            <Link href={serviceHref("advanced-physiotherapy-rehabilitation")} className="text-link">advanced physiotherapy</Link>,{" "}
            <Link href={serviceHref("osteopathy")} className="text-link">osteopathy</Link> and{" "}
            <Link href={serviceHref("fdm-therapy")} className="text-link">FDM therapy</Link> services.
          </p>
        </div>
      </section>

      {/* 8. Journey */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CLINICAL WORKFLOW</span>
            <h2>Your Chiropractic Care Journey</h2>
            <p>We follow an assessment-led approach so that you understand your concerns, the available treatment options and the next steps in your care.</p>
          </div>
          <div className="steps-grid-4">
            {JOURNEY.map((st, i) => (
              <div className="step-box-card" key={st.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>Step {i + 1} – {st.t}</h3>
                <p>{st.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About Chiropractic Care</h2>
          </div>
          <FaqList faqs={s.faqs} variant="stack" />
        </div>
      </section>

      {/* 10. Local */}
      <section className="section section-light">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">VISIT US</span>
            <h2>Looking for Chiropractic Treatment in Trichy? Visit Sashvin Physio</h2>
            <p style={{ marginBottom: 14 }}>If you are looking for chiropractic care in Tiruchirappalli, Sashvin Physio is located in the SIT area of Trichy. Our clinic provides assessment-led musculoskeletal care and rehabilitation services.</p>
            <p style={{ marginBottom: 14 }}>Contact us to discuss your back, neck, joint or movement-related concerns and enquire whether chiropractic care may be suitable for you.</p>
            <ul className="clean-check-list">
              <li><strong>Clinic:</strong> {c.name}</li>
              <li><strong>Address:</strong> {c.addressDisplay}</li>
              <li><strong>Phone:</strong> <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a></li>
              <li><strong>WhatsApp:</strong> <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">{c.phoneDisplay}</a></li>
              <li><strong>Opening hours:</strong> Monday–Saturday, {c.hoursMorning} and {c.hoursEvening}; Sunday closed.</li>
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

      {/* 11. Other services */}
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

      {/* 12. CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Schedule Your Clinical Assessment</h2>
          <p>Have questions about chiropractic care? Speak with Sashvin Physio in Tiruchirappalli to discuss your concerns and enquire about an assessment. Our team can help you understand the available appointment options and next steps.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton service={s.listTitle}>Book an Appointment</BookButton>
            <a href={`tel:${c.phoneHref}`} className="btn btn-outline-light">Call {c.phoneDisplay}</a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
