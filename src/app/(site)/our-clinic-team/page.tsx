import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb } from "@/components/ui";
import { CLINIC } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Clinic & Team | Sashvin Physio, Trichy",
  description: "Explore Sashvin Physio in Tiruchirappalli. Discover our physiotherapy clinic, treatment facilities, equipment, clinical team and visiting information.",
  alternates: { canonical: "/our-clinic-team/" },
};

// Real device photos aren't available yet, so each card shows a neutral placeholder rather than a
// misleading condition photograph. Set `image` (e.g. "images/equipment/tens.jpg") once a real photo exists.
const EQUIPMENT: { name: string; image: string; alt: string; purpose: string }[] = [
  { name: "Class IV Laser Therapy", image: "", alt: "Class IV Laser Therapy equipment at Sashvin Physio", purpose: "A therapeutic light-based modality used in selected treatment plans." },
  { name: "TENS (Transcutaneous Electrical Nerve Stimulation)", image: "", alt: "TENS equipment at Sashvin Physio", purpose: "Electrical stimulation used to help manage pain in appropriate cases." },
  { name: "IFT (Interferential Therapy)", image: "", alt: "Interferential therapy equipment at Sashvin Physio", purpose: "Interferential therapy used as an additional modality in selected rehabilitation plans." },
  { name: "Therapeutic Ultrasound", image: "", alt: "Therapeutic ultrasound equipment at Sashvin Physio", purpose: "Uses sound waves as part of selected soft-tissue treatment approaches." },
  { name: "Mechanical Traction", image: "", alt: "Mechanical traction equipment at Sashvin Physio", purpose: "Controlled traction that may be considered following clinical assessment." },
  { name: "Electrical Stimulation", image: "", alt: "Electrical stimulation equipment at Sashvin Physio", purpose: "Used to support muscle activation and neuromuscular rehabilitation when appropriate." },
  { name: "Combination Therapy", image: "", alt: "Combination therapy equipment at Sashvin Physio", purpose: "Combines selected electrotherapy modalities as part of treatment." },
  { name: "Hydrocollator Pack", image: "", alt: "Hydrocollator heat packs at Sashvin Physio", purpose: "Moist heat application used to support comfort and muscle relaxation." },
  { name: "Cryo Compression Therapy", image: "", alt: "Cryo compression therapy equipment at Sashvin Physio", purpose: "Combines cooling and compression and may be used in selected recovery situations." },
];

// Team photos: put image files in public/images/team/ and fill in `image` (e.g. "images/team/name.jpg"),
// plus the real name, role and a short line. Entries without an image show a "photo coming soon" placeholder.
// Add or remove entries freely; the grid adjusts automatically.
const TEAM: { name: string; role: string; image: string; alt: string; note: string }[] = [
  { name: "Team Member Name", role: "Physiotherapist", image: "", alt: "Physiotherapist at Sashvin Physio", note: "A short line about this team member's role and area of interest." },
  { name: "Team Member Name", role: "Physiotherapist", image: "", alt: "Physiotherapist at Sashvin Physio", note: "A short line about this team member's role and area of interest." },
  { name: "Team Member Name", role: "Clinic Support", image: "", alt: "Clinic support team member at Sashvin Physio", note: "A short line about this team member's role at the clinic." },
];

const SPACES = [
  { src: "images/services/clinical-assesment-hero.jpg", alt: "Consultation and assessment space at Sashvin Physio", h: "Consultation & Assessment Area", p: "A space where you can discuss your symptoms, medical history and daily movement difficulties. Your clinician can assess your movement and understand your treatment needs." },
  { src: "images/Sashvin Physiotherapy Treatment Room.png", alt: "Manual therapy and treatment space at Sashvin Physio", h: "Treatment & Manual Therapy Area", p: "A treatment space for physiotherapy, chiropractic care, osteopathy and FDM therapy, according to individual assessment and clinical requirements." },
  { src: "images/services/sports-rehabilitation-hero.jpg", alt: "Active rehabilitation area at Sashvin Physio", h: "Rehabilitation & Exercise Area", p: "A space for guided movement exercises, mobility work and progressive strengthening to support your rehabilitation and everyday activities." },
];

export default function TeamPage() {
  const c = CLINIC;
  return (
    <>
      <Breadcrumb variant="bar" items={[{ label: "Home", href: "/" }, { label: "Our Clinic & Team" }]} />

      <section className="split-hero">
        <div className="container grid-2">
          <div>
            <span className="eyebrow-tag">OUR CLINIC &amp; TEAM &bull; {c.subtitle}</span>
            <h1>A Closer Look at Our Clinic, Facilities &amp; Clinical Team</h1>
            <p className="lead-text">
              Welcome to Sashvin Physio, a physiotherapy and rehabilitation clinic in SIT, Tiruchirappalli. Explore our treatment spaces, physiotherapy equipment and the people involved in your care. We want you to feel informed and comfortable before your visit.
            </p>
            <div className="cta-cluster">
              <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Get Directions &#8599;</a>
              <BookButton className="btn btn-outline">Book an Appointment</BookButton>
            </div>
          </div>
          <div className="hero-media-card">
            <Image src={"images/Sashvin Physiotherapy Treatment Room.png"} alt="Sashvin Physio clinic treatment room in SIT – Tiruchirappalli" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">INSIDE OUR CLINIC</span>
            <h2>Explore Our Physiotherapy Clinic</h2>
            <p>Our clinic in Tiruchirappalli has dedicated spaces for consultation, hands-on treatment and guided rehabilitation. Each area supports a different part of the assessment and treatment process.</p>
          </div>
          <div className="grid-3 oct-spaces-grid">
            {SPACES.map((s) => (
              <article className="service-card oct-space-card" key={s.h}>
                <Image src={s.src} alt={s.alt} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                <div className="card-body">
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">EQUIPMENT &amp; MODALITIES</span>
            <h2>Physiotherapy Equipment &amp; Treatment Modalities</h2>
            <p>Our clinic uses a range of physiotherapy equipment and treatment modalities as part of patient care. Depending on your assessment, these may be used alongside manual therapy and therapeutic exercises.</p>
          </div>
          <div className="grid-3 oct-equipment-grid">
            {EQUIPMENT.map((e) => (
              <article className="oct-equip-card" key={e.name}>
                <div className="oct-equip-media">
                  {e.image ? (
                    <Image src={e.image} alt={e.alt} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                  ) : (
                    <div className="oct-equip-placeholder" role="img" aria-label={`${e.name} – photograph to be added`}>
                      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="7" width="18" height="12" rx="2" />
                        <path d="M7 7V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2" />
                        <circle cx="8" cy="13" r="1.4" />
                        <path d="M12 11h6M12 15h4" />
                      </svg>
                      <span>Equipment photo coming soon</span>
                    </div>
                  )}
                </div>
                <div className="oct-equip-body">
                  <h3>{e.name}</h3>
                  <p>{e.purpose}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">CLINICAL TEAM</span>
            <h2>Meet Our Founder &amp; Physiotherapist</h2>
            <p>Meet {c.founderName}, Founder and Clinical Lead of Sashvin Physio. Learn more about his professional background and approach to physiotherapy and rehabilitation.</p>
          </div>
          <div className="grid-2 oct-founder-grid">
            <div className="hero-media-card oct-portrait-frame">
              <Image src={"images/Professional Physio Founder Portrait.png"} alt={`${c.founderName} – Founder, Sashvin Physio`} width={800} height={1000} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="content-card">
              <span className="eyebrow-tag">FOUNDER &amp; CLINICAL LEAD</span>
              <h3>{c.founderName}</h3>
              <p className="oct-role-line">Founder &amp; Clinical Lead – Sashvin Physio</p>
              <p className="oct-role-line">Senior Physiotherapist – GVN Hospital (2011–Present)</p>
              <p style={{ marginBottom: 14 }}>{c.founderName} has been working as a Senior Physiotherapist at GVN Hospital since 2011, with professional experience across different areas of physiotherapy and rehabilitation.</p>
              <p style={{ marginBottom: 18 }}>At Sashvin Physio, he focuses on understanding patients&apos; concerns, explaining assessment findings and planning appropriate treatment and rehabilitation approaches according to individual needs.</p>
              <Link href="/about-us/#founder-profile" className="text-link">Read Full Founder Story &amp; Credentials on About Us &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">OUR TEAM</span>
            <h2>The People Behind Your Care</h2>
            <p>Get to know the clinical and support team you may meet during your visit to Sashvin Physio.</p>
          </div>
          <div className="grid-3 oct-equipment-grid">
            {TEAM.map((m, i) => (
              <article className="oct-equip-card" key={`${m.name}-${i}`}>
                <div className="oct-equip-media">
                  {m.image ? (
                    <Image src={m.image} alt={m.alt} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                  ) : (
                    <div className="oct-equip-placeholder" role="img" aria-label="Team photograph to be added">
                      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6" />
                      </svg>
                      <span>Team photo coming soon</span>
                    </div>
                  )}
                </div>
                <div className="oct-equip-body">
                  <h3>{m.name}</h3>
                  <p className="oct-role-line">{m.role}</p>
                  <p>{m.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-tag">PLANNING YOUR VISIT</span>
            <h2>Plan Your Visit to Sashvin Physio</h2>
            <p>Planning your first visit? Here is some useful information about what happens during an appointment, how our team approaches your care and how to reach our clinic.</p>
          </div>
          <div className="oct-info-grid-4">
            <article className="topic-card oct-info-card">
              <span className="eyebrow-tag">YOUR VISIT SEQUENCE</span>
              <h3>What Happens During Your First Visit?</h3>
              <ol className="oct-ordered-list">
                <li><strong>Arrival:</strong> Visit the clinic at your scheduled appointment time.</li>
                <li><strong>Discussion:</strong> Tell your clinician about your symptoms, medical history and concerns.</li>
                <li><strong>Assessment:</strong> Your clinician evaluates your movement and relevant physical functions.</li>
                <li><strong>Treatment Plan:</strong> Discuss the assessment findings and suitable treatment options.</li>
              </ol>
            </article>
            <article className="topic-card oct-info-card">
              <span className="eyebrow-tag">OUR APPROACH TO CARE</span>
              <h3>How We Work With You</h3>
              <ul className="check-list">
                <li><strong>We Listen:</strong> We understand your concerns and daily activity needs.</li>
                <li><strong>We Explain:</strong> We discuss assessment findings and treatment options clearly.</li>
                <li><strong>We Plan:</strong> We consider appropriate treatment and rehabilitation approaches.</li>
                <li><strong>We Review:</strong> We monitor your progress and discuss further steps.</li>
              </ul>
            </article>
            <article className="topic-card oct-info-card">
              <span className="eyebrow-tag">LOCATION &amp; HOURS</span>
              <h3>Find Our Clinic in Tiruchirappalli</h3>
              <p style={{ marginBottom: 10 }}><strong>Address:</strong> {c.addressDisplay}</p>
              <p style={{ marginBottom: 10 }}><strong>Hours:</strong> {c.hoursSummary}</p>
              <p style={{ marginBottom: 10 }}>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a href={`tel:${c.phoneHref}`} className="text-link">{c.phoneDisplay}</a>
                &nbsp;/&nbsp;
                <a href={`tel:${c.phoneSecondaryHref}`} className="text-link">{c.phoneSecondaryDisplay}</a>
              </p>
              {c.email && (
                <p style={{ marginBottom: 16 }}>
                  <strong>Email:</strong> <a href={`mailto:${c.email}`} className="text-link">{c.email}</a>
                </p>
              )}
              <div className="cta-cluster oct-card-footer">
                <a href={c.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Open in Google Maps &#8599;</a>
                <Link href="/contact-us/" className="btn btn-outline btn-sm">Full Contact Details</Link>
              </div>
            </article>
            <article className="topic-card oct-info-card">
              <span className="eyebrow-tag">VISITING INFORMATION</span>
              <h3>A Few Things to Remember</h3>
              <ul className="check-list">
                <li>Book your appointment in advance.</li>
                <li>Wear comfortable clothing that allows easy movement.</li>
                <li>Bring relevant medical reports, prescriptions or imaging scans if available.</li>
                <li>Inform the clinician about previous treatments and relevant medical history.</li>
              </ul>
              <div className="cta-cluster oct-card-footer">
                <BookButton className="btn btn-primary btn-sm">Book an Appointment</BookButton>
                <Link href="/patient-guide/" className="btn btn-outline btn-sm">Patient Guide</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header">
            <span className="eyebrow-tag">CLINIC FAQS</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            <details className="faq-item"><summary>Do I need a doctor&apos;s referral to visit Sashvin Physio?</summary><p>You can contact Sashvin Physio directly to enquire about an appointment. If you have a doctor&apos;s referral, medical reports or scans, bring them along for your assessment.</p></details>
            <details className="faq-item"><summary>Will I see the same physiotherapist during follow-up visits?</summary><p>We aim to maintain continuity with your treating clinician whenever possible. You can discuss your preference with our team when arranging follow-up appointments.</p></details>
            <details className="faq-item"><summary>What should I bring to my first appointment?</summary><p>Bring any relevant medical reports, prescriptions, X-rays, MRI scans or previous physiotherapy records. Comfortable clothing is recommended to allow movement during assessment.</p></details>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{c.subtitle}</span>
          <h2>We&apos;re Here to Help You Get Started</h2>
          <p>Looking for physiotherapy or rehabilitation care in Tiruchirappalli? Get in touch with Sashvin Physio to discuss your concerns, find our clinic or request an appointment.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <Link href="/contact-us/" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
