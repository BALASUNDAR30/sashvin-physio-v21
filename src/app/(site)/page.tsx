import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { JointIcon, JOINT_FOR_SERVICE } from "@/components/JointIcon";
import { BookButton } from "@/components/BookButton";
import { HeroCanvas } from "@/components/HeroConstellation";
import { CLINIC, SERVICES, conditionHref, generalConditions, serviceHref, sportsConditions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Clinic in Trichy | Sashvin Physio",
  description:
    "Looking for physiotherapy in Tiruchirappalli? Visit Sashvin Physio for physiotherapy, chiropractic, osteopathy, FDM therapy and sports rehabilitation.",
  alternates: { canonical: "/" },
};

const TREATMENT_JOURNEY = [
  { num: "01", title: "Enquiry & Appointment", desc: "Contact the clinic and arrange an appointment at a convenient shift." },
  { num: "02", title: "Initial Consultation & Assessment", desc: "Discuss your concerns, relevant history, movement, and functional needs." },
  { num: "03", title: "Findings & Goal Setting", desc: "Discuss assessment findings and agree on appropriate, realistic goals." },
  { num: "04", title: "Personalised Treatment Plan", desc: "Review suitable manual therapy and rehabilitation options together." },
  { num: "05", title: "Treatment & Guided Rehabilitation", desc: "Follow the agreed hands-on care and progressive exercise programme." },
  { num: "06", title: "Progress Review & Plan Adjustment", desc: "Review functional progress and adapt the plan when needed." },
  { num: "07", title: "Self-Management & Next Steps", desc: "Discuss ongoing activity, self-management strategies, and appropriate follow-up." },
];

// Clinic moments: put photos in public/images/moments/ and set `image` (e.g. "images/moments/session.jpg").
// Entries without an image show a "photo coming soon" placeholder. Add/remove entries freely.
const MOMENTS: { image: string; alt: string; caption: string }[] = [
  { image: "", alt: "A patient consultation at Sashvin Physio", caption: "Patient consultation" },
  { image: "", alt: "A hands-on treatment session at Sashvin Physio", caption: "Hands-on treatment" },
  { image: "", alt: "A guided rehabilitation exercise session at Sashvin Physio", caption: "Guided rehabilitation" },
  { image: "", alt: "The Sashvin Physio team at the clinic", caption: "Our team at work" },
];

const HOME_FAQS = [
  { q: "Do I need to book an appointment before visiting?", a: "We recommend booking in advance so that we can set aside dedicated time for your assessment. You can call us or use the Book an Appointment button to choose a convenient time." },
  { q: "What happens during my first visit?", a: "Your first visit begins with a discussion of your symptoms, medical history and goals. We then assess your movement and explain the suitable care options before any treatment begins." },
  { q: "What should I bring to my appointment?", a: "Please bring any relevant medical reports, scans (such as X-ray, MRI or ultrasound) and prescriptions. Wear comfortable, loose-fitting clothing that allows easy movement of the affected area." },
  { q: "Which services are available at Sashvin Physio?", a: `At our ${CLINIC.clinicLabel} in Tiruchirappalli, we offer Advanced Physiotherapy & Rehabilitation, Chiropractic Care, Osteopathy, Fascial Distortion Model (FDM) therapy and Sports Rehabilitation.` },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-constellation-section" id="heroConstellation" aria-label="Sashvin Physio Introduction">
        <HeroCanvas />
        <div className="container hero-constellation-inner">
          <div className="hero-eyebrow-pill">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{`${CLINIC.name} • ${CLINIC.subtitle}`.toUpperCase()}</span>
          </div>
          <h1 className="hero-main-heading">
            Advanced Physiotherapy.
            <br />
            Specialised Hands-On Treatment.
            <br />
            Guided <span className="hero-recovery-accent">Recovery.</span>
          </h1>
          <p className="hero-lead-copy">
            Looking for physiotherapy in Tiruchirappalli? At Sashvin Physio, we provide personalised care through advanced <strong>physiotherapy</strong>, <strong>chiropractic</strong>, <strong>osteopathy</strong>, <strong>FDM therapy</strong> and <strong>sports rehabilitation</strong>. We begin by understanding your concerns, assessing your movement and planning treatment around your individual needs and recovery goals.
          </p>
          <div className="hero-cta-group">
            <BookButton className="btn btn-primary hero-btn-lg">Book an Appointment</BookButton>
            <Link href="/services-treatments/" className="btn btn-outline hero-btn-lg">
              Explore Our Services
            </Link>
          </div>
          <p className="hero-hours-meta">
            Led by <strong>{CLINIC.founderName}</strong> &bull; {CLINIC.hoursSummary}
          </p>
          <div className="hero-canvas-hint" aria-hidden="true">
            <span className="hero-hint-dot" />
            <span>Move gently across the canvas, click for a calming ripple, or select any moving care node</span>
          </div>
        </div>
      </section>

      {/* CLINIC MOMENTS */}
      <section className="section section-light moments-section" aria-label="Clinic moments">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CLINIC MOMENTS</span>
            <h2>A Glimpse Inside Sashvin Physio</h2>
            <p>Moments from our clinic in Tiruchirappalli, from consultations to guided rehabilitation.</p>
          </div>
          <div className="moments-grid">
            {MOMENTS.map((m, i) => (
              <figure className="moment-card" key={i}>
                <div className="moment-media">
                  {m.image ? (
                    <Image src={m.image} alt={m.alt} width={640} height={480} sizes="(max-width: 700px) 50vw, 25vw" />
                  ) : (
                    <div className="oct-equip-placeholder" role="img" aria-label="Clinic photograph to be added">
                      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 16l-5-5-8 8" />
                      </svg>
                      <span>Photo coming soon</span>
                    </div>
                  )}
                </div>
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container grid-2">
          <div className="content-card">
            <span className="eyebrow-tag">WHO WE ARE</span>
            <h2>Physiotherapy and Personalised Care in Tiruchirappalli</h2>
            <p style={{ marginBottom: 14 }}>
              At Sashvin Physio, we believe that effective care begins with understanding the person, not just the symptoms.
            </p>
            <p style={{ marginBottom: 14 }}>
              Located in SIT, Tiruchirappalli, our clinic offers physiotherapy, chiropractic, osteopathy, FDM therapy and sports rehabilitation. We take time to understand your concerns, assess your movement and discuss a treatment approach suited to your needs.
            </p>
            <p style={{ marginBottom: 20 }}>
              Whether you are experiencing pain, recovering from an injury or looking to improve your movement, our aim is to support you with appropriate treatment and guided rehabilitation.
            </p>
            <Link href="/about-us/" className="text-link">
              Discover Our Clinic &amp; Philosophy &rarr;
            </Link>
          </div>
          <div className="hero-media-card">
            <Image src={"images/services/clinical-assesment-hero.jpg"} alt="Clinical movement assessment at Sashvin Physio, SIT – Tiruchirappalli" width={900} height={600} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CLINICAL SERVICES</span>
            <h2>Physiotherapy, Chiropractic and Specialised Treatment Services</h2>
            <p>Explore the treatment services available at Sashvin Physio in Tiruchirappalli. Each approach is selected according to your assessment findings, symptoms and functional goals.</p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s) => (
              <article className="service-card" key={s.slug}>
                <JointIcon kind={JOINT_FOR_SERVICE[s.slug] ?? "arm"} />
                <Image src={s.image} alt={`${s.listTitle} at Sashvin Physio`} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                <div className="card-body">
                  <div>
                    <h3>{s.listTitle}</h3>
                    <p>{s.short}</p>
                  </div>
                  <Link href={serviceHref(s.slug)} className="text-link">
                    Learn More &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CONDITIONS WE TREAT</span>
            <h2>Conditions We Help Assess and Manage</h2>
            <p>Pain and movement difficulties can affect your work, daily activities, exercise and sports. Explore our guides to common joint, muscle and movement concerns, along with sports-related injuries. Our team can assess your condition and discuss suitable treatment options.</p>
          </div>
          <div className="grid-2" style={{ alignItems: "start" }}>
            <div className="topic-card">
              <div>
                <span className="eyebrow-tag">GROUP A &bull; 11 AREAS</span>
                <h3>General Musculoskeletal Conditions</h3>
                <p>Focused assessment and rehabilitation for spine, joint, and nerve-related movement concerns.</p>
                <div className="related-pills-box" style={{ marginTop: 14 }}>
                  {generalConditions.map((c) => (
                    <Link className="topic-pill" key={c.slug} href={conditionHref(c.slug)}>
                      {c.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="topic-card">
              <div>
                <span className="eyebrow-tag">GROUP B &bull; 11 SPORTS</span>
                <h3>Sports &amp; Activity-Related Injuries</h3>
                <p>Sport-specific movement evaluation and structured return-to-activity rehabilitation.</p>
                <div className="related-pills-box" style={{ marginTop: 14 }}>
                  {sportsConditions.map((c) => (
                    <Link className="topic-pill" key={c.slug} href={conditionHref(c.slug)}>
                      {c.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 26 }}>
            <Link href="/conditions-we-treat/" className="btn btn-outline">
              View All Conditions
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PATIENT PATHWAY</span>
            <h2>What to Expect During Your Treatment Journey</h2>
            <p>From your first appointment to your progress reviews, we follow a structured approach to understand your concerns, plan your care and review how you are progressing.</p>
          </div>
          <div className="journey-flow">
            {TREATMENT_JOURNEY.map((step) => (
              <div className="journey-step" key={step.num}>
                <span className="journey-num">{step.num}</span>
                <h3>
                  {step.num} – {step.title}
                </h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="journey-note">Note: This outlines a typical patient pathway; individual assessment findings and clinical plans are tailored to each person.</p>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section">
        <div className="container grid-2">
          <div className="hero-media-card oct-portrait-frame">
            <Image src={"images/Professional Physio Founder Portrait.png"} alt="Dr. Prakash Saminathan – Founder, Sashvin Physio" width={800} height={1000} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="content-card">
            <span className="eyebrow-tag">CLINICAL LEADERSHIP &amp; TEAM</span>
            <h2>Meet Your Physiotherapist and Clinical Team</h2>
            <h3>{CLINIC.founderName}</h3>
            <p style={{ color: "var(--brand-red)", fontWeight: 600, marginBottom: 12 }}>
              Founder &amp; Clinical Lead &bull; Sashvin Physio ({CLINIC.subtitle})
            </p>
            <p style={{ marginBottom: 16 }}>
              Meet the people behind Sashvin Physio. Our clinical team focuses on understanding each patient&apos;s concerns and providing assessment-led physiotherapy, manual care and rehabilitation.
            </p>
            <p style={{ fontSize: 15, color: "var(--text-muted)", marginBottom: 20 }}>
              Additional practitioner profiles and verified credentials are published on our dedicated team page once approved by each clinician.
            </p>
            <div className="cta-cluster">
              <Link href="/our-clinic-team/" className="btn btn-primary">Meet Our Clinic &amp; Team</Link>
              <Link href="/about-us/" className="btn btn-outline">Read Founder Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* MODALITIES */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CLINIC MODALITIES</span>
            <h2>Treatment Equipment Supporting Your Rehabilitation</h2>
            <p>Our clinic has a range of physiotherapy equipment and treatment modalities that may be used alongside hands-on care and therapeutic exercises. The choice of treatment depends on individual assessment findings and clinical suitability.</p>
          </div>
          <div className="grid-3">
            <div className="topic-card">
              <h3>Electrotherapy &amp; Pain Modulation</h3>
              <p>TENS, Interferential Therapy (IFT), and Electrical Stimulation utilised as adjuncts to support comfort and neuromuscular re-education.</p>
            </div>
            <div className="topic-card">
              <h3>Therapeutic Ultrasound &amp; Laser</h3>
              <p>Ultrasound and Class IV Laser Therapy applied selectively following clinical assessment to support local tissue recovery.</p>
            </div>
            <div className="topic-card">
              <h3>Mechanical Traction &amp; Thermal Care</h3>
              <p>Spinal Traction, Combination Therapy, Hydrocollator Packs, and Cryo Compression Therapy used according to individual assessment findings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITY */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OUR FACILITY</span>
            <h2>Explore Our Physiotherapy Clinic in Tiruchirappalli</h2>
            <p>Take a look inside Sashvin Physio, including our consultation areas, treatment rooms and rehabilitation spaces. Our clinic is designed to support assessment, hands-on treatment and guided movement exercises.</p>
          </div>
          <div className="grid-3">
            {[
              { src: "images/services/clinical-assesment-hero.jpg", alt: "Consultation and assessment area at Sashvin Physio", h: "Consultation & Assessment Space", p: "Dedicated space for unhurried history taking, posture observation, and functional movement testing." },
              { src: "images/Sashvin Physiotherapy Treatment Room.png", alt: "Manual therapy room at Sashvin Physio", h: "Manual Therapy & Treatment Rooms", p: "Clean, comfortable treatment spaces equipped for physiotherapy, osteopathy, chiropractic care, and FDM." },
              { src: "images/services/sports-rehabilitation-hero.jpg", alt: "Rehabilitation and movement area at Sashvin Physio", h: "Rehabilitation & Movement Area", p: "Practical exercise space for progressive strength, mobility, and return-to-activity training." },
            ].map((c) => (
              <article className="service-card" key={c.h}>
                <Image src={c.src} alt={c.alt} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                <div className="card-body">
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Link href="/our-clinic-team/" className="text-link">Explore Full Clinic &amp; Facility Details &rarr;</Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PATIENT FEEDBACK</span>
            <h2>Patient Reviews &amp; Experiences</h2>
            <p>Choosing a clinic is an important decision. Read feedback shared by patients through our Google Business Profile and learn about their experiences at Sashvin Physio.</p>
          </div>
          <div className="grid-2" style={{ alignItems: "stretch" }}>
            <div className="topic-card">
              <div>
                <h3>Verified Google Business Profile</h3>
                <p>View live patient ratings and public reviews directly on Google Maps, or share your own honest visit experience.</p>
              </div>
              <div className="cta-cluster">
                <a href={CLINIC.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Read Google Reviews &#8599;</a>
                <Link href="/reviews-testimonials/" className="text-link">Visit Reviews Page &rarr;</Link>
              </div>
            </div>
            <div className="topic-card">
              <div>
                <h3>Direct Patient Feedback</h3>
                <p>Have a question about your visit or wish to share private feedback directly with our clinical team? Reach out to our desk anytime.</p>
              </div>
              <div className="cta-cluster">
                <Link href="/contact-us/" className="btn btn-outline btn-sm">Share Private Feedback</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            <FaqItems />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-inner">
          <h2>Take the First Step Towards Better Movement</h2>
          <p>Have questions about physiotherapy or our treatment services? Contact Sashvin Physio in Tiruchirappalli to discuss your concerns or request an appointment with our team.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <Link href="/contact-us/" className="btn btn-outline-light">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItems() {
  return (
    <>
      {HOME_FAQS.map((f) => (
        <details className="faq-item" key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <details className="faq-item">
        <summary>How can I contact the clinic?</summary>
        <p>
          You can call or WhatsApp us at{" "}
          <a href={`tel:${CLINIC.phoneHref}`} className="text-link">{CLINIC.phoneDisplay}</a>
          {CLINIC.email && (
            <>
              , email{" "}
              <a href={`mailto:${CLINIC.email}`} className="text-link">{CLINIC.email}</a>
            </>
          )}
          , or visit our{" "}
          <Link href="/contact-us/" className="text-link">Contact Us</Link> page.
        </p>
      </details>
    </>
  );
}
