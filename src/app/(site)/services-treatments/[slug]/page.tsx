import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb, FaqList } from "@/components/ui";
import { OsteopathyLayout } from "@/components/OsteopathyLayout";
import { AdvancedPhysioLayout } from "@/components/AdvancedPhysioLayout";
import { ChiropracticLayout } from "@/components/ChiropracticLayout";
import { FdmLayout } from "@/components/FdmLayout";
import { SportsRehabLayout } from "@/components/SportsRehabLayout";
import { CLINIC, SERVICES, getService, serviceHref } from "@/lib/site";

const ADVANCED_SLUG = "advanced-physiotherapy-rehabilitation";
const CHIRO_SLUG = "chiropractic-care";
const FDM_SLUG = "fdm-therapy";
const SPORTS_SLUG = "sports-rehabilitation";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.layout === "editorial-osteopathy" || [ADVANCED_SLUG, CHIRO_SLUG, FDM_SLUG, SPORTS_SLUG].includes(s.slug) ? s.metaDesc : s.summary || s.metaDesc,
    alternates: { canonical: serviceHref(s.slug) },
  };
}

const STEPS = [
  { title: "Clinical History", text: "Detailed history review of your symptoms, daily routines, work demands, and movement goals." },
  { title: "Movement Exam", text: "Physical movement, posture, joint mobility, and functional strength assessment." },
  { title: "Clear Plan", text: "Clear explanation of clinical findings and a tailored hands-on and exercise-based care plan." },
  { title: "Guided Recovery", text: "Ongoing progress checks with practical home-exercise guidance between clinic visits." },
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();

  if (s.layout === "editorial-osteopathy") return <OsteopathyLayout service={s} />;
  if (s.slug === ADVANCED_SLUG) return <AdvancedPhysioLayout service={s} />;
  if (s.slug === CHIRO_SLUG) return <ChiropracticLayout service={s} />;
  if (s.slug === FDM_SLUG) return <FdmLayout service={s} />;
  if (s.slug === SPORTS_SLUG) return <SportsRehabLayout service={s} />;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments", href: "/services-treatments/" }, { label: s.title }]} />

      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">{s.eyebrow}</span>
            <h1>{s.heroTitle ?? `${s.title} in Tiruchirappalli`}</h1>
            <p className="hero-lead">{s.summary}</p>
            <div className="cta-cluster">
              <BookButton service={s.listTitle}>Book {s.shortTitle}</BookButton>
              <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">
              Led by {CLINIC.founderName} ({CLINIC.founderCreds}) &bull; {CLINIC.subtitle}
            </p>
          </div>
          <div className="split-hero-media">
            <Image src={s.image} alt={`${s.title} at Sashvin Physio`} width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">OVERVIEW</span>
            <h2>Understanding {s.title}</h2>
            <p>{s.whatIs}</p>
            <p>{s.howWorks}</p>
            {s.bodyImage && (
              <div className="content-visual-card" style={{ marginTop: 18 }}>
                <Image src={s.bodyImage} alt={`${s.title} clinical visual`} width={800} height={560} sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
            )}
          </div>
          <div className="template-card">
            <span className="eyebrow-tag">WHO MAY BENEFIT</span>
            <h2>When to Consider an Assessment</h2>
            <ul className="clean-check-list">
              {s.whoBenefits.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CLINICAL WORKFLOW</span>
            <h2>What an Appointment Involves</h2>
          </div>
          <div className="steps-grid-4">
            {STEPS.map((st, i) => (
              <div className="step-box-card" key={st.title}>
                <span className="step-num-badge">0{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            ))}
          </div>
          <div className="template-2col-grid" style={{ marginTop: 28 }}>
            <div className="template-card">
              <span className="eyebrow-tag">OUR APPROACH</span>
              <h3>How We Work With You</h3>
              <p>{s.approach}</p>
            </div>
            <div className="template-card">
              <span className="eyebrow-tag">YOUR FIRST VISIT</span>
              <h3>What to Expect</h3>
              <p>{s.whatExpect}</p>
            </div>
          </div>
        </div>
      </section>

      {s.faqs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header-left">
              <span className="eyebrow-tag">COMMON QUESTIONS</span>
              <h2>Frequently Asked Questions</h2>
            </div>
            <FaqList faqs={s.faqs} variant="stack" />
          </div>
        </section>
      )}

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

      <section className="cta-banner">
        <div className="container cta-inner">
          <span className="eyebrow-tag">{CLINIC.subtitle}</span>
          <h2>Schedule Your Clinical Assessment</h2>
          <p>Speak with our team at {CLINIC.clinicLabel} to arrange a morning or evening appointment.</p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton service={s.listTitle}>Book an Appointment</BookButton>
            <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline-light">Call {CLINIC.phoneDisplay}</a>
            <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
