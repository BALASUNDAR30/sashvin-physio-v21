import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "./BookButton";
import { Breadcrumb, FaqList } from "./ui";
import { CLINIC, SERVICES, SITE_URL, conditionHref, serviceHref } from "@/lib/site";
import type { Service } from "@/lib/types";

const WHEN = [
  "You experience pain or discomfort during or after sports activities.",
  "You have sustained a muscle strain, ligament injury or other sports-related injury.",
  "You experience difficulty running, jumping, changing direction or performing sport-specific movements.",
  "You notice reduced strength, balance or flexibility after an injury.",
  "You are returning to physical activity after a period of rest or medical treatment.",
  "You want structured guidance to rebuild physical function following an injury.",
];

const INJURIES = [
  { t: "Muscle Strains", p: "Muscle strains may occur when muscle fibres are overstretched or overloaded. Rehabilitation may focus on restoring comfortable movement, strength and functional capacity.", href: conditionHref("athletics"), link: "Sports Injuries" },
  { t: "Ankle Sprains", p: "Ankle sprains involve injury to the ligaments around the ankle. Rehabilitation may include mobility, balance, strengthening and progressive activity training.", href: conditionHref("ankle-foot-pain"), link: "Ankle & Foot Conditions" },
  { t: "Knee Injuries", p: "Sports-related knee problems may affect walking, running, jumping and changing direction. Assessment helps determine appropriate rehabilitation needs.", href: conditionHref("knee-pain"), link: "Knee Conditions" },
  { t: "Shoulder Injuries", p: "Shoulder injuries may affect throwing, lifting, racket sports and overhead activities. Rehabilitation may address movement, strength and functional limitations.", href: conditionHref("shoulder-pain"), link: "Shoulder Conditions" },
  { t: "Tendon-Related Problems", p: "Tendon complaints may develop with repetitive loading and sports activity. Rehabilitation may involve carefully progressed loading and strengthening exercises.", href: "/conditions-we-treat/", link: "Conditions We Treat" },
  { t: "Repetitive-Use Injuries", p: "Repeated training demands may contribute to discomfort and reduced physical function. Assessment can help identify activity-related factors and suitable rehabilitation options.", href: conditionHref("gym-related-injuries"), link: "Gym-Related Injuries" },
];

const STAGES = [
  { t: "Initial Assessment", p: "Understand the injury history, symptoms, movement limitations, physical activity and relevant medical information." },
  { t: "Movement & Mobility", p: "Work on appropriate movement, flexibility and mobility according to the individual's condition and rehabilitation stage." },
  { t: "Strength & Stability", p: "Gradually develop muscle strength, joint control, balance and physical capacity through suitable exercises." },
  { t: "Functional & Sport-Specific Training", p: "Introduce relevant activities such as running, jumping, landing, changing direction or other sport-specific movements when appropriate." },
  { t: "Return-to-Sport Evaluation", p: "Review physical function, movement control and readiness for progressive return to training or sport. Return decisions should be based on appropriate clinical criteria and, where necessary, medical clearance." },
];

const SPORTS = [
  { t: "Cricket", p: "Rehabilitation considerations for throwing, bowling, batting, running and fielding-related movement demands.", href: conditionHref("cricket") },
  { t: "Football", p: "Movement training for running, acceleration, deceleration, kicking, balance and changes of direction.", href: conditionHref("football") },
  { t: "Badminton & Tennis", p: "Rehabilitation considerations for shoulder, elbow, wrist, knee and ankle movement demands.", href: conditionHref("badminton") },
  { t: "Running & Fitness", p: "Progressive rehabilitation for running-related complaints, strength, mobility and exercise tolerance.", href: conditionHref("athletics") },
];

const EXERCISES = [
  { t: "Strengthening Exercises", p: "Build strength in the muscles involved in supporting movement and sport-related activities." },
  { t: "Balance Training", p: "Develop balance, stability and control during standing and movement tasks." },
  { t: "Mobility Exercises", p: "Work on comfortable joint movement and flexibility where appropriate." },
  { t: "Core Stability Training", p: "Develop trunk control and strength to support physical activities." },
  { t: "Agility & Coordination", p: "Practise controlled movement, coordination and changes of direction when suitable." },
  { t: "Functional Training", p: "Progress towards movements that are relevant to the individual's sport or everyday physical activities." },
];

const SESSION = [
  { t: "Detailed Injury History", p: "Discuss how the injury happened, your symptoms, previous injuries, sports participation and rehabilitation goals." },
  { t: "Physical Assessment", p: "Assessment may include relevant joint movement, muscle strength, flexibility, balance, posture and functional movement." },
  { t: "Rehabilitation Plan", p: "Your physiotherapist explains the findings and discusses an appropriate rehabilitation plan based on your condition and activity requirements." },
  { t: "Progressive Rehabilitation", p: "Follow a structured exercise and rehabilitation programme, with progress reviewed and activities adjusted according to your response." },
];

const RETURN = [
  { t: "Movement Readiness", p: "Assess whether important movements can be performed with suitable control." },
  { t: "Strength & Stability", p: "Review relevant strength, balance and functional capacity." },
  { t: "Gradual Return to Activity", p: "Progress towards training and sports participation according to individual readiness and clinical guidance." },
];

const WHY = [
  { t: "Individual Injury Assessment", p: "Understand your injury history, movement limitations and physical requirements." },
  { t: "Progressive Rehabilitation", p: "Exercises and rehabilitation activities can be adjusted according to your response and progress." },
  { t: "Movement-Focused Care", p: "Address relevant mobility, strength, balance and functional movement requirements." },
  { t: "Sport-Specific Goals", p: "Consider the physical demands of your sport when planning suitable rehabilitation activities." },
];

export function SportsRehabLayout({ service: s }: { service: Service }) {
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
        { "@type": "ListItem", position: 3, name: "Sports Rehabilitation", item: `${SITE_URL}${serviceHref(s.slug)}` },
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
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: "Sports Rehabilitation" }]} />

      {/* 1. Hero */}
      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">{s.eyebrow}</span>
            <h1>Sports Rehabilitation in Tiruchirappalli</h1>
            <p className="hero-lead">
              Looking for sports injury rehabilitation in Trichy? At Sashvin Physio in Tiruchirappalli, we provide personalised assessment and rehabilitation for sports-related injuries and movement difficulties. Our approach may include appropriate physiotherapy, progressive strengthening, mobility exercises, balance training and sport-specific movement practice to help you work towards a safe return to your activities.
            </p>
            <div className="cta-cluster">
              <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
              <a href={`tel:${c.phoneHref}`} className="btn btn-outline">Call {c.phoneDisplay}</a>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">Led by {c.founderName} ({c.founderCreds}) &bull; {c.subtitle}</p>
          </div>
          <div className="split-hero-media">
            <Image src={s.image} alt="Physiotherapist guiding an athlete through resistance band exercises at Sashvin Physio in Trichy" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* 2 + 3 */}
      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">OVERVIEW</span>
            <h2>Understanding Sports Rehabilitation</h2>
            <p>Sports rehabilitation is a structured process that helps individuals recover movement, strength and physical function following a sports-related injury or physical setback.</p>
            <p>Sports injuries can affect muscles, ligaments, tendons, joints and other structures involved in movement. Depending on the injury, a person may experience pain, swelling, stiffness, reduced strength or difficulty performing sports activities.</p>
            <p>At Sashvin Physio, sports rehabilitation begins with an individual assessment to understand your injury, movement limitations, physical demands and recovery goals. Based on the findings, an appropriate rehabilitation plan may include therapeutic exercises, mobility training, progressive strengthening, balance exercises and sport-specific movement training.</p>
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHEN TO SEEK SPORTS REHABILITATION</span>
            <h2>When to Consider an Assessment</h2>
            <ul className="clean-check-list">
              {WHEN.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="callout-note callout-warn">
              Some injuries require medical evaluation or imaging before rehabilitation begins. Severe pain, significant swelling, suspected fracture, inability to bear weight or other serious symptoms should be assessed promptly by an appropriate medical professional.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Injuries */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">COMMON INJURIES</span>
            <h2>Common Sports Injuries We Assess</h2>
            <p>Sports injuries can happen during training, competition, exercise or everyday physical activities. They may result from sudden impact, twisting movements, repetitive loading or excessive physical demands. At Sashvin Physio, an assessment helps understand the nature of the injury, its effect on movement and the rehabilitation approaches that may be appropriate.</p>
          </div>
          <div className="grid-3">
            {INJURIES.map((x, i) => (
              <div className="topic-card" key={x.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
                <Link href={x.href} className="text-link">{x.link} &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Stages */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">RECOVERY TIMELINE</span>
            <h2>Stages of Sports Injury Rehabilitation</h2>
            <p>Returning to sport after an injury requires more than simply waiting for pain to reduce. Rehabilitation may involve several stages, depending on the injury, medical guidance and the individual&apos;s physical demands.</p>
          </div>
          <div className="steps-grid-5">
            {STAGES.map((st, i) => (
              <div className="step-box-card" key={st.t}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{st.t}</h3>
                <p>{st.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sports */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">SPORT-SPECIFIC CARE</span>
            <h2>Rehabilitation for Different Sports &amp; Physical Activities</h2>
            <p>Different sports place different physical demands on the body. Rehabilitation should consider the movements, strength requirements and activity levels involved in each person&apos;s sport.</p>
          </div>
          <div className="grid-4">
            {SPORTS.map((x) => (
              <div className="topic-card" key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
                <Link href={x.href} className="text-link">Related injuries &rarr;</Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 18, fontSize: 14.5, color: "var(--text-muted)" }}>
            These are examples of sport-specific rehabilitation considerations, not a claim that every sport or injury requires the same treatment.
          </p>
        </div>
      </section>

      {/* 7. Exercises */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">EXERCISE-LED RECOVERY</span>
            <h2>Sports Rehabilitation Exercises &amp; Training</h2>
            <p>Exercise is an important part of many sports rehabilitation plans. Exercises are selected and progressed according to the injury, physical capacity and stage of rehabilitation.</p>
          </div>
          <div className="grid-3">
            {EXERCISES.map((x, i) => (
              <div className="topic-card" key={x.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Appointment */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CLINICAL WORKFLOW</span>
            <h2>What Happens During a Sports Rehabilitation Appointment?</h2>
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

      {/* 9. Return to sport */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">BACK TO ACTIVITY</span>
            <h2>Returning to Sport After an Injury</h2>
          </div>
          <div className="guide-prose">
            <p>Returning to sport after an injury should be a gradual and carefully assessed process. Simply feeling less pain does not always mean that the body is ready for full sports activity.</p>
            <p>Depending on the injury, your rehabilitation may include strength testing, balance assessment, movement control, running progression, jumping and landing exercises, and sport-specific movement practice.</p>
            <p>The aim is to understand your physical readiness and identify areas that may need further rehabilitation before returning to full training or competition.</p>
          </div>
          <div className="grid-3">
            {RETURN.map((x) => (
              <div className="topic-card" key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Why */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">WHY SASHVIN PHYSIO</span>
            <h2>Sports Injury Rehabilitation at Sashvin Physio, Trichy</h2>
            <p>Recovering from a sports injury can affect your training, competition and everyday activities. At Sashvin Physio, we focus on understanding your injury and planning rehabilitation according to your individual physical needs.</p>
          </div>
          <div className="grid-4">
            {WHY.map((x, i) => (
              <div className="topic-card" key={x.t}>
                <span className="step-num-badge">{i + 1}</span>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqList faqs={s.faqs} variant="stack" />
        </div>
      </section>

      {/* 12. Local */}
      <section className="section section-light">
        <div className="container template-2col-grid">
          <div className="content-card">
            <span className="eyebrow-tag">VISIT US</span>
            <h2>Looking for Sports Injury Rehabilitation in Trichy?</h2>
            <p style={{ marginBottom: 14 }}>If you are looking for sports physiotherapy or sports injury rehabilitation in Tiruchirappalli, Sashvin Physio is located in the SIT area of Trichy.</p>
            <p style={{ marginBottom: 14 }}>Whether you are a cricket player, football player, badminton player, runner or fitness enthusiast, you can contact our clinic to discuss your injury-related concerns and enquire about an appropriate assessment.</p>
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

      {/* 13. Other services */}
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

      {/* 14. CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>Schedule Your Clinical Assessment</h2>
          <p>Have you experienced a sports injury or difficulty returning to physical activity? Contact Sashvin Physio in Tiruchirappalli to enquire about sports rehabilitation and discuss your assessment and treatment options.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
            <a href={`tel:${c.phoneHref}`} className="btn btn-outline-light">Call {c.phoneDisplay}</a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
