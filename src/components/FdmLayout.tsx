import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "./BookButton";
import { Breadcrumb, FaqList } from "./ui";
import { CLINIC, SERVICES, SITE_URL, conditionHref, serviceHref } from "@/lib/site";
import type { Service } from "@/lib/types";

const WHEN = [
  "You experience certain types of back or neck discomfort.",
  "Shoulder or joint movement feels restricted.",
  "You have movement-related discomfort following physical activity.",
  "You experience selected sports-related muscle or joint complaints.",
  "Certain movements cause discomfort or limit your daily activities.",
  "You want to understand whether a hands-on treatment approach may be suitable.",
];

const HOW = [
  { t: "Understanding Your Symptoms", p: "The practitioner discusses where you experience discomfort, what movements affect it and how it influences your everyday activities." },
  { t: "Observing Movement & Body Language", p: "Relevant movement patterns, areas of discomfort and physical responses are observed as part of the assessment." },
  { t: "Identifying Possible Distortion Patterns", p: "The practitioner uses the FDM framework to interpret the information gathered and identify possible patterns that may guide treatment." },
  { t: "Discussing the Treatment Approach", p: "If appropriate, selected manual techniques may be considered. The practitioner should explain the approach and discuss your comfort and preferences." },
];

const CONCERNS = [
  { t: "Back Discomfort", p: "Assessment of selected back-related complaints and difficulties with bending or everyday movement.", href: conditionHref("back-pain") },
  { t: "Neck Discomfort", p: "Evaluation of neck-related discomfort and restricted movement.", href: conditionHref("neck-pain") },
  { t: "Shoulder Pain", p: "Assessment of shoulder discomfort and difficulties with lifting or moving the arm.", href: conditionHref("shoulder-pain") },
  { t: "Knee Discomfort", p: "Assessment of selected knee-related movement complaints and physical limitations.", href: conditionHref("knee-pain") },
  { t: "Sports-Related Complaints", p: "Assessment of certain muscle and joint complaints associated with sports and physical activity.", href: "/conditions-we-treat/" },
  { t: "Soft-Tissue Discomfort", p: "Discussion and assessment of selected muscle and soft-tissue-related concerns.", href: "" },
];

const SESSION = [
  { t: "Initial Discussion", p: "Discuss your symptoms, medical history, daily activities and the movements that cause discomfort." },
  { t: "Physical Assessment", p: "The practitioner observes relevant movement patterns and assesses the areas associated with your complaint." },
  { t: "Treatment Explanation", p: "The practitioner explains the possible treatment approach, including the manual techniques that may be considered." },
  { t: "Treatment & Review", p: "If appropriate, selected treatment techniques are applied and your response is reviewed. Further rehabilitation or other care may be discussed where needed." },
];

export function FdmLayout({ service: s }: { service: Service }) {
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
        { "@type": "ListItem", position: 3, name: "FDM Therapy", item: `${SITE_URL}${serviceHref(s.slug)}` },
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
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: "FDM Therapy" }]} />

      {/* 1. Hero */}
      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">{s.eyebrow}</span>
            <h1>FDM (Fascial Distortion Model) in Tiruchirappalli</h1>
            <p className="hero-lead">
              Looking for FDM therapy in Trichy? FDM (Fascial Distortion Model) is a hands-on approach used to assess and address certain movement-related complaints involving the body&apos;s fascia and soft tissues. At Sashvin Physio in Tiruchirappalli, the process begins by understanding your symptoms, examining your movement and discussing whether this treatment approach is suitable for your needs.
            </p>
            <div className="cta-cluster">
              <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
              <a href={`tel:${c.phoneHref}`} className="btn btn-outline">Call {c.phoneDisplay}</a>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">Led by {c.founderName} ({c.founderCreds}) &bull; {c.subtitle}</p>
          </div>
          <div className="split-hero-media">
            <Image src={s.image} alt="Hands-on assessment and treatment session at Sashvin Physio in Trichy" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* 2 + 3 */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">OVERVIEW</span>
            <h2>Understanding FDM (Fascial Distortion Model)</h2>
            <p>FDM stands for Fascial Distortion Model. It is a hands-on assessment and treatment approach that focuses on the fascia, the connective tissue network surrounding and supporting muscles, joints and other body structures.</p>
            <p>The FDM approach considers a person&apos;s description of pain, body language and movement patterns when assessing certain musculoskeletal complaints. Based on the assessment, the practitioner identifies possible fascial distortion patterns and considers appropriate manual treatment techniques.</p>
            <p>FDM therapy may be considered for selected movement-related concerns, including certain cases of back discomfort, shoulder pain, joint stiffness and sports-related complaints. Its suitability depends on the individual&apos;s condition and clinical assessment.</p>
            <p className="callout-note">
              FDM is one treatment approach, not a guaranteed solution for every type of pain or injury. Your practitioner should explain the proposed treatment and other suitable options before proceeding.
            </p>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHO MAY BENEFIT</span>
            <h2>When to Consider an Assessment</h2>
            <p>An FDM assessment may be worth discussing when you experience musculoskeletal discomfort, restricted movement or physical difficulties that affect your everyday activities. The assessment helps determine whether an FDM-based approach is appropriate for your particular concern.</p>
            <ul className="clean-check-list">
              {WHEN.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="callout-note callout-warn">
              Not every pain condition is suitable for FDM treatment. Recent significant injuries, suspected fractures, severe unexplained pain, progressive weakness, numbness or other concerning symptoms may require medical assessment before hands-on treatment.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Fascia */}
      <section className="section section-light">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-header">
            <span className="eyebrow-tag">THE BASICS</span>
            <h2>What Is Fascia and Why Is It Important?</h2>
          </div>
          <div className="guide-prose">
            <p>Fascia is a type of connective tissue found throughout the body. It surrounds and connects muscles, organs, nerves and other structures, helping support the body&apos;s tissues and allowing different parts to move in relation to one another.</p>
            <p>Because fascia is distributed throughout the body, it is considered in several hands-on treatment approaches. FDM uses a specific model for interpreting certain pain patterns and movement complaints through the fascia.</p>
            <p>Understanding the role of fascia can help patients become familiar with the principles behind Fascial Distortion Model therapy.</p>
          </div>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">ASSESSMENT-LED APPROACH</span>
            <h2>How Does FDM Therapy Work?</h2>
            <p>FDM follows an assessment-led approach. The practitioner considers the patient&apos;s symptoms, the way discomfort is described, body language and movement findings before deciding whether an FDM-based treatment approach is appropriate.</p>
          </div>
          <div className="grid-4">
            {HOW.map((h, i) => (
              <div className="topic-card" key={h.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{h.t}</h3>
                <p>{h.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Concerns */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CONCERNS WE ASSESS</span>
            <h2>What Problems May Be Assessed Using FDM Therapy?</h2>
            <p>FDM may be considered as one approach when assessing selected musculoskeletal and movement-related complaints. The following are examples of concerns that patients may discuss with a practitioner. They do not mean FDM is appropriate for every person with these symptoms.</p>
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

      {/* 7. Rehab plan */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">COMBINED CARE</span>
            <h2>FDM Therapy as Part of a Rehabilitation Plan</h2>
          </div>
          <div className="guide-prose">
            <p>FDM therapy is one of several approaches that may be considered when managing musculoskeletal complaints. Depending on the assessment, it may be discussed alongside other physiotherapy and rehabilitation approaches.</p>
            <p>For example, a person may need appropriate therapeutic exercises, mobility training, strengthening or functional rehabilitation in addition to any selected hands-on treatment.</p>
            <p>The aim is to select an approach that matches the individual&apos;s condition and physical needs rather than relying on a single technique for every complaint.</p>
          </div>
          <div className="grid-3">
            <div className="topic-card">
              <h3>FDM Therapy</h3>
              <p>A hands-on approach based on the Fascial Distortion Model.</p>
            </div>
            <div className="topic-card">
              <h3>Manual Physiotherapy</h3>
              <p>Selected hands-on techniques for musculoskeletal and movement-related concerns.</p>
              <Link href={serviceHref("advanced-physiotherapy-rehabilitation")} className="text-link">Advanced Physiotherapy &rarr;</Link>
            </div>
            <div className="topic-card">
              <h3>Exercise-Based Rehabilitation</h3>
              <p>Guided exercises to work on strength, flexibility, mobility and functional movement.</p>
              <Link href={serviceHref("sports-rehabilitation")} className="text-link">Sports Rehabilitation &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Appointment */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CLINICAL WORKFLOW</span>
            <h2>What Happens During an FDM Therapy Appointment?</h2>
            <p>Your FDM appointment begins with a discussion and assessment. The practitioner will explain the findings and discuss whether FDM treatment is suitable before proceeding.</p>
          </div>
          <div className="steps-grid-4">
            {SESSION.map((st, i) => (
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
            <h2>Frequently Asked Questions About FDM Therapy</h2>
          </div>
          <FaqList faqs={s.faqs} variant="stack" />
        </div>
      </section>

      {/* 10. Local */}
      <section className="section section-light">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">VISIT US</span>
            <h2>Looking for FDM Therapy in Trichy? Visit Sashvin Physio</h2>
            <p style={{ marginBottom: 14 }}>If you are searching for FDM therapy in Tiruchirappalli, Sashvin Physio is located in the SIT area of Trichy. Our clinic offers assessment-led physiotherapy and specialised hands-on treatment approaches.</p>
            <p style={{ marginBottom: 14 }}>If you are experiencing back discomfort, neck stiffness, shoulder pain or other movement-related concerns, contact our clinic to discuss your symptoms and enquire about an assessment.</p>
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
          <p>Want to understand whether FDM therapy is suitable for your concerns? Contact Sashvin Physio in Tiruchirappalli to enquire about an assessment and discuss the available treatment options.</p>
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
