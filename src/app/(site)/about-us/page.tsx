import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { BookButton } from "@/components/BookButton";
import { CertCarousel, type Cert } from "@/components/CertCarousel";
import { Breadcrumb } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { CLINIC, CONDITIONS, SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Sashvin Physio – Physiotherapy Clinic in Trichy",
  description:
    "Get to know Sashvin Physio in Tiruchirappalli. Discover our clinical approach, founder, qualifications and commitment to personalised physiotherapy and rehabilitation.",
  alternates: { canonical: "/about-us/" },
};

// Drop scanned certificate images into public/images/certificates/ and set `image` when ready.
const FOUNDER_CERTIFICATES: Cert[] = [
  { title: "Bachelor of Physiotherapy — BPT", year: "2008", image: "" },
  { title: "Master of Physiotherapy — MPT Sports", year: "2011", image: "" },
  { title: "Diploma in Osteopathy — DOMPT", year: "Clinical Diploma", image: "" },
  { title: "Mulligan Techniques", year: "2012", image: "" },
  { title: "Chiropractic Training — FOMT", year: "Manual Therapy", image: "" },
  { title: "Clinical Somatic Training", year: "Clinical Training", image: "" },
  { title: "Craniosacral Therapy", year: "2025", image: "" },
];

export default function AboutPage() {
  const { subtitle, clinicLabel, founderName } = CLINIC;
  return (
    <>
      <Breadcrumb variant="bar" items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="split-hero">
        <div className="container grid-2">
          <div>
            <span className="eyebrow-tag">ABOUT SASHVIN PHYSIO &bull; {subtitle}</span>
            <h1>About Sashvin Physio – Care Focused on Movement and Recovery</h1>
            <p className="lead-text">
              Sashvin Physio is a physiotherapy and rehabilitation clinic in Tiruchirappalli offering physiotherapy, chiropractic care, osteopathy, FDM therapy and sports rehabilitation.
            </p>
            <p className="lead-text">
              We believe that every person&apos;s movement concerns deserve attention and understanding. Our approach begins with an individual assessment, clear communication and a treatment plan designed around each person&apos;s needs and goals.
            </p>
            <div className="cta-cluster">
              <a href="#founder-profile" className="btn btn-primary">Meet Our Founder</a>
              <a href="#philosophy-statements" className="btn btn-outline">Explore Our Approach</a>
            </div>
          </div>
          <div className="hero-media-card">
            <Image src={"images/services/clinical-assesment-hero.jpg"} alt="Sashvin Physio clinical environment in SIT – Tiruchirappalli" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section stats-strip">
        <div className="container">
          <div className="stats-grid">
            <div className="stat"><strong><CountUp to={new Date().getFullYear() - 2011} suffix="+" /></strong><span>Years in clinical practice (founder, since 2011)</span></div>
            <div className="stat"><strong><CountUp to={SERVICES.length} /></strong><span>Treatment services offered</span></div>
            <div className="stat"><strong><CountUp to={CONDITIONS.length} /></strong><span>Condition &amp; sports injury guides</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="philosophy-statements">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OUR IDENTITY &amp; PHILOSOPHY</span>
            <h2>What Drives Sashvin Physio</h2>
            <p>Our clinical identity and guiding philosophy for movement-focused rehabilitation.</p>
          </div>
          <div className="grid-2" style={{ marginBottom: 24 }}>
            <div className="topic-card" style={{ borderTop: "3px solid var(--brand-red)" }}>
              <span className="eyebrow-tag">MISSION</span>
              <h3>“Healing through hands. Restoring through movement.”</h3>
              <p>Combining skilled hands-on assessment and manual care with progressive movement rehabilitation tailored to each individual.</p>
            </div>
            <div className="topic-card" style={{ borderTop: "3px solid var(--champagne-gold)" }}>
              <span className="eyebrow-tag">VISION</span>
              <h3>“A world beyond pain. A life without limits.”</h3>
              <p>Supporting people in overcoming movement limitations and building long-term physical confidence in daily life and sport.</p>
            </div>
          </div>
          <div className="grid-3">
            <div className="topic-card">
              <span className="eyebrow-tag">TREATMENT PHILOSOPHY</span>
              <h3>“You are what you train.”</h3>
              <p>Lasting functional recovery depends on purposeful, progressive loading and movement habits built around your real-world demands.</p>
            </div>
            <div className="topic-card">
              <span className="eyebrow-tag">TREATMENT APPROACH</span>
              <h3>“Assess &middot; Treat &middot; Restore &middot; Empower”</h3>
              <p>A structured clinical sequence moving from thorough assessment to targeted care, functional restoration, and patient self-management.</p>
            </div>
            <div className="topic-card">
              <span className="eyebrow-tag">CORE SERVICES IDENTITY</span>
              <h3>“Physiotherapy &middot; Osteopathy &middot; Manual Therapy”</h3>
              <p>Integrating evidence-informed physiotherapy, osteopathic principles, and targeted manual therapy techniques.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container grid-2">
          <div className="content-card">
            <span className="eyebrow-tag">OUR STORY</span>
            <h2>The Story Behind Sashvin Physio</h2>
            <p style={{ marginBottom: 14 }}>
              Sashvin Physio was established on 7 December 2022 in Tiruchirappalli with a vision of providing personalised physiotherapy and rehabilitation care.
            </p>
            <p style={{ marginBottom: 14 }}>
              Located in SIT, Tiruchirappalli, the clinic brings together physiotherapy, chiropractic care, osteopathy, Fascial Distortion Model (FDM) and sports rehabilitation.
            </p>
            <p>
              At Sashvin Physio, we believe that understanding each person&apos;s concerns, movement and individual goals is an important part of planning appropriate care. Our approach combines clinical assessment, hands-on treatment and guided rehabilitation to support patients in their recovery journey.
            </p>
          </div>
          <div className="topic-card">
            <span className="eyebrow-tag">KEY MILESTONES</span>
            <h3>Our Journey</h3>
            <ol className="timeline" style={{ marginTop: 14 }}>
              <li className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <time className="timeline-date" dateTime="2022-12-07">7 December 2022</time>
                <p>Establishment of Sashvin Physio in Tiruchirappalli.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="hero-media-card">
            <Image src={"images/Sashvin Physiotherapy Treatment Room.png"} alt="Sashvin Physiotherapy Treatment Room in SIT – Tiruchirappalli" width={900} height={640} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="content-card">
            <span className="eyebrow-tag">PHILOSOPHY OF CARE</span>
            <h2>Why We Assess the Whole Movement Picture</h2>
            <p style={{ marginBottom: 14 }}>Pain, stiffness and movement difficulties can affect the way you work, exercise and perform everyday activities. Understanding your movement and individual concerns helps us discuss suitable treatment options.</p>
            <ul className="check-list">
              <li><strong>Assessment First:</strong> We begin by understanding your concerns, relevant medical history and movement needs before discussing suitable treatment options.</li>
              <li><strong>Informed Consent:</strong> We explain the examination and treatment approaches clearly and obtain your consent before proceeding.</li>
              <li><strong>Active Partnership:</strong> We discuss our findings, listen to your concerns and work together to establish practical treatment and rehabilitation goals.</li>
              <li><strong>Progress Review:</strong> We review your progress and adjust the treatment approach when needed, based on your response and individual goals.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CLINICAL STANDARDS</span>
            <h2>What Guides Every Patient Session</h2>
            <p>Every patient has different concerns, needs and goals. These principles guide our approach to assessment, treatment and rehabilitation.</p>
          </div>
          <div className="grid-4">
            <div className="topic-card"><h3>Individual Attention</h3><p>We take time to understand your concerns, daily activities and personal recovery goals before discussing treatment.</p></div>
            <div className="topic-card"><h3>Integrated Treatment Approaches</h3><p>We consider suitable physiotherapy, manual therapy and rehabilitation approaches according to individual assessment findings.</p></div>
            <div className="topic-card"><h3>Honest Guidance</h3><p>We explain our findings, discuss available treatment options and provide realistic guidance about the rehabilitation process.</p></div>
            <div className="topic-card"><h3>Progress Review</h3><p>We review changes in movement, strength and daily activities to help guide the next steps in your care.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="founder-profile">
        <div className="container">
          <div className="grid-2 oct-founder-grid" style={{ marginBottom: 36 }}>
            <div className="hero-media-card oct-portrait-frame">
              <Image src={"images/Dr. S. Prakash Physio Profile.png"} alt={`${founderName} – Founder, Sashvin Physio`} width={800} height={1000} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="content-card">
              <span className="eyebrow-tag">CLINICAL LEADERSHIP</span>
              <h2>Meet Our Founder – {founderName}</h2>
              <p className="oct-role-line">Founder &amp; Clinical Lead – Sashvin Physio</p>
              <p className="oct-role-line">Senior Physiotherapist – GVN Hospital (2011–Present)</p>
              <p style={{ marginBottom: 14 }}>
                {founderName} is the Founder and Clinical Lead of Sashvin Physio in Tiruchirappalli. He has been working as a Senior Physiotherapist at GVN Hospital since 2011, gaining professional experience across different areas of physiotherapy and patient rehabilitation.
              </p>
              <p style={{ marginBottom: 14 }}>
                His professional work involves a combination of general physiotherapy, orthopaedic rehabilitation, sports injuries, neurological rehabilitation and post-operative rehabilitation.
              </p>
              <p style={{ marginBottom: 14 }}>
                On 7 December 2022, he established Sashvin Physio with the aim of bringing different physiotherapy and hands-on treatment approaches together in a dedicated clinical setting.
              </p>
              <p style={{ marginBottom: 20 }}>
                His approach focuses on understanding each patient&apos;s concerns, assessing movement and planning appropriate treatment and rehabilitation according to individual needs.
              </p>
              <Link href="/our-clinic-team/" className="text-link" style={{ display: "inline-block", marginTop: 4 }}>View Our Clinic &amp; Team</Link>
            </div>
          </div>
          <div className="grid-3">
            <div className="topic-card">
              <span className="eyebrow-tag">ACADEMIC DEGREES</span>
              <h3>Formal Academic Qualifications</h3>
              <ul className="check-list" style={{ marginTop: 8 }}>
                <li><strong>Bachelor of Physiotherapy — BPT</strong>, 2008</li>
                <li><strong>Master of Physiotherapy — MPT Sports</strong>, 2011</li>
              </ul>
            </div>
            <div className="topic-card">
              <span className="eyebrow-tag">DIPLOMA &amp; CLINICAL TRAINING</span>
              <h3>Postgraduate &amp; Manual Therapy Courses</h3>
              <ul className="check-list" style={{ marginTop: 8 }}>
                <li><strong>Diploma in Osteopathy — DOMPT</strong></li>
                <li><strong>Mulligan Techniques</strong> — 2012</li>
                <li><strong>Chiropractic Training — FOMT</strong></li>
                <li><strong>Clinical Somatic Training</strong></li>
                <li><strong>Craniosacral Therapy</strong> — 2025</li>
              </ul>
            </div>
            <div className="topic-card">
              <span className="eyebrow-tag">CLINICAL &amp; SPORTS ROLES</span>
              <h3>Professional Experience</h3>
              <ul className="check-list" style={{ marginTop: 8 }}>
                <li><strong>Founder &amp; Clinical Lead</strong> — Sashvin Physio, Tiruchirappalli</li>
                <li><strong>Head of Department</strong> — GVN Hospital, 2011</li>
                <li><strong>On-Field Sports Injury Management</strong> — TN Sports University, 2017–2018</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light" id="certificates-gallery">
        <div className="container">
          <CertCarousel certs={FOUNDER_CERTIFICATES} />
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="content-card">
            <span className="eyebrow-tag">PATIENT COMMITMENT</span>
            <h2>Our Commitment to Every Patient</h2>
            <ul className="check-list">
              <li><strong>Respectful Communication</strong> – We listen to your concerns and explain treatment options in clear, understandable language.</li>
              <li><strong>Individual Assessment</strong> – We take your movement concerns, relevant history and personal goals into consideration.</li>
              <li><strong>Informed Consent and Privacy</strong> – We explain procedures and respect your consent and privacy throughout your care.</li>
              <li><strong>Progress Review</strong> – We review your progress and discuss appropriate next steps in your rehabilitation.</li>
            </ul>
          </div>
          <div className="topic-card">
            <span className="eyebrow-tag">OUR TEAM</span>
            <h3>Meet Our Clinic &amp; Team</h3>
            <p>Explore our clinic, treatment areas, equipment and clinical leadership at Sashvin Physio in SIT, Tiruchirappalli.</p>
            <div className="cta-cluster">
              <Link href="/our-clinic-team/" className="btn btn-primary">Explore Our Clinic &amp; Team</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">SIT – TIRUCHIRAPPALLI</span>
          <h2>Start a Conversation With Our Team</h2>
          <p>Looking for physiotherapy or rehabilitation care in Tiruchirappalli? Contact Sashvin Physio to discuss your concerns, explore our treatment services or request an appointment.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <Link href="/services-treatments/" className="btn btn-outline">Explore Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
