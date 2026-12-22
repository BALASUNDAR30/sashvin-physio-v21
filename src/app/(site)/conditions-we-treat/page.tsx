import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { BodyMap } from "@/components/BodyMap";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb, FaqList, NotSureSection } from "@/components/ui";
import { CLINIC, SITE_URL, conditionHref, serviceHref, generalConditions, sportsConditions } from "@/lib/site";
import type { Condition } from "@/lib/types";

export const metadata: Metadata = {
  title: "Conditions We Treat in Trichy | Sashvin Physio",
  description: "Explore common pain, joint, muscle and sports injury concerns assessed at Sashvin Physio in Tiruchirappalli. Find condition information and treatment guidance.",
  alternates: { canonical: "/conditions-we-treat/" },
};

function Directory({ list }: { list: Condition[] }) {
  return (
    <div className="condition-dir-grid">
      {list.map((c) => (
        <Link key={c.slug} href={conditionHref(c.slug)} className="condition-dir-card" data-cond={c.slug}>
          <span className="cond-dir-title">{c.title}</span>
          <span className="cond-dir-arrow">View details &rarr;</span>
        </Link>
      ))}
    </div>
  );
}

const FAQS = [
  { q: "What conditions can physiotherapy help with?", a: "Physiotherapy may help assess and manage various muscle, joint, movement and injury-related concerns. The appropriate approach depends on the individual's symptoms and assessment findings." },
  { q: "Can I visit a physiotherapy clinic for back pain?", a: "Yes. A physiotherapist can assess your back pain, discuss possible contributing factors and determine whether physiotherapy or rehabilitation may be appropriate." },
  { q: "Can physiotherapy help with neck and shoulder pain?", a: "Physiotherapy may include assessment, movement guidance, appropriate exercises and hands-on approaches depending on the nature of the symptoms." },
  { q: "Do I need a doctor's referral before visiting?", a: "Referral requirements can depend on your circumstances. Contact the clinic if you are unsure whether you need a referral or prior medical evaluation." },
  { q: "Can sports injuries be treated with physiotherapy?", a: "Physiotherapy and sports rehabilitation may help address movement limitations and support recovery following certain sports injuries. The approach depends on the injury and clinical assessment." },
  { q: "How do I know which treatment is right for my condition?", a: "You do not need to select a treatment yourself. An appropriate assessment helps determine which treatment or rehabilitation approach may suit your needs." },
  { q: "Should I bring medical reports or scan results?", a: "Bring relevant reports or scan results if you have them. They may provide useful background information during your assessment." },
  { q: "Where is Sashvin Physio located?", a: "Sashvin Physio is located in SIT, Tiruchirappalli. Visit the Contact Us page for the clinic address, directions and appointment information." },
];

export default function ConditionsIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Conditions We Treat", item: `${SITE_URL}/conditions-we-treat/` },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Conditions We Treat" }]} />
      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">PATIENT INFORMATION &amp; DIRECTORY</span>
            <h1>Conditions We Assess and Manage at Sashvin Physio</h1>
            <p className="hero-lead">
              At Sashvin Physio in Tiruchirappalli, we assess a range of muscle, joint, movement and sports-related concerns. Explore our condition guides to understand common symptoms, possible contributing factors and the role of physiotherapy and rehabilitation. Each person's condition is different, and an in-clinic assessment helps determine an appropriate care approach.
            </p>
            <div className="cta-cluster">
              <BookButton>Book an Appointment</BookButton>
              <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
          </div>
          <div className="split-hero-media">
            <Image src="images/services/clinical-assesment-hero.jpg" alt="Physiotherapist assessing a patient's movement at Sashvin Physio in Tiruchirappalli" width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section section-alt bodymap-section">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">FIND IT BY BODY AREA</span>
            <h2>Where Does It Hurt?</h2>
            <p>Select an area on the body to jump to the matching condition guide. The related card below lights up as you explore.</p>
          </div>
          <BodyMap />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">SECTION 01 &bull; BODY REGIONS</span>
            <h2>Common Muscle, Joint and Pain Conditions</h2>
            <p>Pain, stiffness and movement difficulties can affect everyday activities such as walking, sitting, working, exercising and sleeping. Explore our condition guides to learn about common symptoms, possible causes and how physiotherapy assessment and rehabilitation may help address movement-related concerns.</p>
          </div>
          <Directory list={generalConditions} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">SECTION 02 &bull; ATHLETIC &amp; ACTIVE CARE</span>
            <h2>Sports Injuries and Activity-Related Conditions</h2>
            <p>Sports and physical activities place different demands on muscles, joints and movement. Injuries can occur during training, competition or everyday exercise. Explore our sports-specific guides to understand common injury concerns and how assessment, physiotherapy and progressive rehabilitation may support recovery and a gradual return to physical activity.</p>
            <p className="rich-link-row">For injury recovery and return-to-activity guidance, see our <Link href={serviceHref("sports-rehabilitation")}>Sports Rehabilitation</Link> service.</p>
          </div>
          <Directory list={sportsConditions} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="template-card">
            <span className="eyebrow-tag">SECTION 03 &bull; UNDERSTANDING YOUR CONDITION</span>
            <h2>Understanding Your Pain and Movement Difficulties</h2>
            <p>Pain and movement difficulties can develop for different reasons. They may be associated with muscle strain, joint problems, previous injuries, repetitive activities, changes in physical activity or other health-related factors.</p>
            <p>Understanding the symptoms, medical history and movement patterns is an important part of deciding what care may be appropriate.</p>
            <p>At Sashvin Physio, the assessment process considers your individual concerns before discussing suitable physiotherapy, manual care or rehabilitation options.</p>
            <p className="rich-link-row">
              Explore our treatment approaches: <Link href={serviceHref("chiropractic-care")}>Chiropractic Care</Link>, <Link href={serviceHref("osteopathy")}>Osteopathy</Link> and <Link href={serviceHref("fdm-therapy")}>FDM Therapy</Link>. Preparing for a visit? Read the <Link href="/patient-guide/">Patient Guide</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="template-card">
            <span className="eyebrow-tag">SECTION 04 &bull; HOW PHYSIOTHERAPY HELPS</span>
            <h2>How Can Physiotherapy Help With Pain and Movement Problems?</h2>
            <p>Physiotherapy assessment focuses on understanding how pain, stiffness or injury affects your movement and everyday activities. Depending on the condition and assessment findings, the care approach may include:</p>
            <ul className="clean-check-list" style={{ marginTop: 12 }}>
              <li>Movement and physical assessment</li>
              <li>Hands-on treatment where appropriate</li>
              <li>Mobility and flexibility exercises</li>
              <li>Strengthening exercises</li>
              <li>Balance and coordination training</li>
              <li>Functional rehabilitation</li>
              <li>Guidance for managing physical activities</li>
            </ul>
            <p style={{ marginTop: 12 }}>The treatment approach is selected according to individual needs, clinical findings and suitability.</p>
            <p className="rich-link-row">
              Learn more about <Link href={serviceHref("advanced-physiotherapy-rehabilitation")}>Advanced Physiotherapy &amp; Rehabilitation</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 16 }}>
        <div className="container">
          <div className="template-card safety-callout-card">
            <span className="eyebrow-tag">SECTION 05 &bull; CLINICAL SAFETY NOTE</span>
            <h2>Medical Information, Education and Self-Diagnosis</h2>
            <p>The information provided on this website is intended for general educational purposes. Pain and movement difficulties can have different causes, and similar symptoms may be associated with different conditions.</p>
            <p>Online information should not be used as a substitute for professional medical advice, diagnosis or treatment.</p>
            <p>If you experience persistent, severe, unexplained or worsening symptoms, seek an appropriate medical evaluation. If you have sudden or serious symptoms, seek urgent medical attention.</p>
            <p>A physiotherapy assessment can help determine whether physiotherapy or rehabilitation may be appropriate for your concerns.</p>
          </div>
        </div>
      </section>

      <NotSureSection
        eyebrow="SECTION 06 • NEED GUIDANCE?"
        heading="Not Sure Which Treatment or Assessment You Need?"
        text="You do not need to identify the exact condition before contacting us. If you are experiencing pain, an injury or difficulty with movement, contact Sashvin Physio and explain your concerns. Our clinical team can guide you on the next step and discuss whether an appropriate assessment is suitable."
      />

      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">SECTION 07 &bull; COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About Conditions and Physiotherapy</h2>
          </div>
          <FaqList faqs={FAQS} variant="stack" />
          <p className="rich-link-row">
            Not sure where the clinic is? Visit <Link href="/contact-us/">Contact Us</Link> for the address, directions and appointment information.
          </p>
        </div>
      </section>
    </>
  );
}
