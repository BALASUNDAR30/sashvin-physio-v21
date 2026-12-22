import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb, FaqList, NotSureSection } from "@/components/ui";
import { ConditionRichLayout } from "@/components/ConditionRichLayout";
import { SportRichLayout } from "@/components/SportRichLayout";
import { CONDITION_RICH } from "@/data/conditionRich";
import { SPORT_RICH } from "@/data/sportRich";
import { CLINIC, CONDITIONS, SERVICES, conditionHref, getCondition, serviceHref } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => CONDITIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCondition((await params).slug);
  if (!c) return {};
  const sr = SPORT_RICH[c.slug];
  const r = CONDITION_RICH[c.slug];
  return { title: sr?.metaTitle ?? r?.metaTitle ?? c.metaTitle, description: sr?.metaDesc ?? r?.metaDesc ?? c.metaDesc, alternates: { canonical: conditionHref(c.slug) } };
}

export default async function ConditionPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCondition((await params).slug);
  if (!c) notFound();
  const sportRich = SPORT_RICH[c.slug];
  if (sportRich) return <SportRichLayout c={c} r={sportRich} />;
  const rich = CONDITION_RICH[c.slug];
  if (rich) return <ConditionRichLayout c={c} r={rich} />;

  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Conditions We Treat", href: "/conditions-we-treat/" }, { label: c.title }]} />

      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">{c.eyebrow}</span>
            <h1>{c.title}</h1>
            <p className="hero-lead">{c.heroIntro}</p>
            <div className="cta-cluster">
              <BookButton>Book an Assessment</BookButton>
              <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">
              Reviewed by {CLINIC.founderName} ({CLINIC.founderCreds}) &bull; {CLINIC.subtitle}
            </p>
          </div>
          <div className="split-hero-media">
            <Image src={c.image} alt={c.title} width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={`template-card${c.bodyImage ? " has-visual" : ""}`} style={{ marginBottom: 24 }}>
            <span className="eyebrow-tag">EDUCATIONAL OVERVIEW</span>
            <h2>Understanding {c.title}</h2>
            <p>{c.overview}</p>
            {c.concerns.length > 0 && (
              <ul className="clean-check-list" style={{ marginTop: 14 }}>
                {c.concerns.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            {c.bodyImage && (
              <div className="content-visual-card" style={{ marginTop: 18 }}>
                <Image
                  src={c.bodyImage}
                  alt={`${c.title} clinical visual`}
                  width={800}
                  height={560}
                  sizes="(max-width: 900px) 100vw, 60vw"
                  style={c.bodyImage.includes("wrist-body") ? { transform: "scale(1.04)" } : undefined}
                />
              </div>
            )}
          </div>

          <div className="template-2col-grid">
            <div className="template-card">
              <span className="eyebrow-tag">WHAT PEOPLE NOTICE</span>
              <h3>Commonly Reported Symptoms</h3>
              <p>{c.symptoms}</p>
            </div>
            <div className="template-card">
              <span className="eyebrow-tag">MOVEMENT &amp; LOAD</span>
              <h3>Possible Contributing Factors</h3>
              <p>{c.factors}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container template-2col-grid">
          <div className="template-card">
            <span className="eyebrow-tag">IN-CLINIC EVALUATION</span>
            <h3>What an Assessment May Involve</h3>
            <p>{c.assessment}</p>
          </div>
          <div className="template-card safety-callout-card">
            <span className="eyebrow-tag">CLINICAL SAFETY</span>
            <h3>When to Seek Prompt Medical Advice</h3>
            <p>{c.redFlags}</p>
            <p style={{ fontSize: 14, color: "#6B7280", marginTop: 10 }}>
              Note: Information on this page is for general patient education only and does not replace an individual clinical diagnosis.
            </p>
          </div>
        </div>
      </section>

      {c.faqs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header-left">
              <span className="eyebrow-tag">COMMON QUESTIONS</span>
              <h2>Frequently Asked Questions</h2>
            </div>
            <FaqList faqs={c.faqs} variant="stack" />
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CARE PATHWAYS</span>
            <h2>Relevant Services at Sashvin Physio</h2>
          </div>
          <div className="related-links-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={serviceHref(s.slug)} className="related-pill-card">
                <strong>{s.listTitle}</strong>
                <span>Explore service &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NotSureSection />
    </>
  );
}
