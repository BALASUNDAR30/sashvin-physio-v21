import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb, FaqList } from "@/components/ui";
import { CLINIC, SERVICES, SITE_URL, conditionHref, getCondition, serviceHref } from "@/lib/site";
import type { Condition, ConditionRich, RichBlock } from "@/lib/types";

const ADV = serviceHref("advanced-physiotherapy-rehabilitation");
const SPORTS = serviceHref("sports-rehabilitation");

export function Head({ eyebrow, b }: { eyebrow: string; b: RichBlock }) {
  return (
    <div className="section-header-left">
      <span className="eyebrow-tag">{eyebrow}</span>
      <h2>{b.heading}</h2>
      {b.intro && <p>{b.intro}</p>}
    </div>
  );
}

export function Cards({ b, cols = 3 }: { b: RichBlock; cols?: 2 | 3 }) {
  return (
    <div className={cols === 3 ? "grid-3" : "grid-2 rich-grid-2"}>
      {b.items!.map(([t, d]) => (
        <div className="topic-card" key={t}>
          <h3>{t}</h3>
          <p>{d}</p>
        </div>
      ))}
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="rich-note">{children}</p>;
}

export function ListCard({ eyebrow, b, tone }: { eyebrow: string; b: RichBlock; tone?: string }) {
  return (
    <div className={`template-card ${tone ?? ""}`}>
      <span className="eyebrow-tag">{eyebrow}</span>
      <h2>{b.heading}</h2>
      <p>{b.intro}</p>
      <ul className="clean-check-list" style={{ marginTop: 12 }}>
        {b.bullets!.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {b.closing?.map((p) => (
        <p key={p} style={{ marginTop: 12 }}>{p}</p>
      ))}
      {tone && (
        <p style={{ fontSize: 14, color: "#6B7280", marginTop: 10 }}>
          Note: Information on this page is for general patient education only and does not replace an individual clinical diagnosis.
        </p>
      )}
    </div>
  );
}

export function StepsCard({ eyebrow, b }: { eyebrow: string; b: RichBlock }) {
  return (
    <div className="template-card">
      <span className="eyebrow-tag">{eyebrow}</span>
      <h2>{b.heading}</h2>
      <p>{b.intro}</p>
      <ol className="oct-ordered-list" style={{ marginTop: 12 }}>
        {b.steps!.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      {b.closing?.map((p) => (
        <p key={p} style={{ marginTop: 12 }}>{p}</p>
      ))}
    </div>
  );
}

export function ConditionRichLayout({ c, r }: { c: Condition; r: ConditionRich }) {
  const related = c.related.map(getCondition).filter(Boolean) as Condition[];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Conditions We Treat", item: `${SITE_URL}/conditions-we-treat/` },
      { "@type": "ListItem", position: 3, name: c.title, item: `${SITE_URL}${conditionHref(c.slug)}` },
    ],
  };
  const shift = !!(r.sports && r.sportsAfterAssessment);
  const alt = (on: boolean) => (on ? "section section-alt" : "section");
  const alt2 = (on: boolean) => alt(on !== shift);
  const sportsSection = r.sports && (
    <section className={shift ? "section" : "section section-alt"}>
      <div className="container">
        <Head eyebrow="SPORTS & ACTIVITY" b={r.sports} />
        <Cards b={r.sports} />
        <Note>{r.sports.closing![0]}</Note>
        <p className="rich-link-row">
          See our <Link href={SPORTS}>Sports Rehabilitation</Link> service for injury recovery and return-to-activity guidance.
        </p>
      </div>
    </section>
  );

  const servicesSection = (
      <section className="section">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">CARE PATHWAYS</span>
            <h2>{r.services.heading}</h2>
            <p>{r.services.intro}</p>
          </div>
          <div className="related-links-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={serviceHref(s.slug)} className="related-pill-card">
                <strong>{s.listTitle}</strong>
                <span>Explore service &rarr;</span>
              </Link>
            ))}
          </div>
          {related.length > 0 && (
            <p className="rich-link-row">
              Related information:{" "}
              {related.map((x, i) => (
                <span key={x.slug}>
                  {i > 0 && ", "}
                  <Link href={conditionHref(x.slug)}>{x.title}</Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>
  );
  const faqSection = (
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About {c.title}</h2>
          </div>
          <FaqList faqs={r.faqs} variant="stack" />
        </div>
      </section>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Conditions We Treat", href: "/conditions-we-treat/" }, { label: c.title }]} />

      <section className="page-hero-split">
        <div className="container split-hero-grid">
          <div className="split-hero-copy">
            <span className="eyebrow-tag">{c.eyebrow}</span>
            <h1>{r.h1}</h1>
            <p className="hero-lead">{r.heroIntro}</p>
            <div className="cta-cluster">
              <BookButton>{r.ctaLabel}</BookButton>
              <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
            <p className="hero-meta-note">
              Reviewed by {CLINIC.founderName} ({CLINIC.founderCreds}) &bull; {CLINIC.subtitle}
            </p>
          </div>
          <div className="split-hero-media">
            <Image src={c.image} alt={r.heroAlt} width={900} height={640} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={`template-card${c.bodyImage ? " has-visual" : ""}`}>
            <span className="eyebrow-tag">EDUCATIONAL OVERVIEW</span>
            <h2>{r.understanding.heading}</h2>
            {r.understanding.paragraphs!.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {r.understanding.note && <Note>{r.understanding.note}</Note>}
            {c.bodyImage && (
              <div className="content-visual-card" style={{ marginTop: 18 }}>
                <Image src={c.bodyImage} alt={`${c.title} information illustration`} width={800} height={560} sizes="(max-width: 900px) 100vw, 60vw" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Head eyebrow="WHAT PEOPLE NOTICE" b={r.symptoms} />
          <Cards b={r.symptoms} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Head eyebrow="MOVEMENT & LOAD" b={r.factors} />
          <Cards b={r.factors} />
          {r.factors.note && <Note>{r.factors.note}</Note>}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Head eyebrow="RELATED CONDITIONS" b={r.types} />
          <Cards b={r.types} />
          {r.types.note && <Note>{r.types.note}</Note>}
        </div>
      </section>

      {r.areas && (
        <section className="section">
          <div className="container">
            <Head eyebrow="BY LOCATION" b={r.areas} />
            <Cards b={r.areas} cols={2} />
            {r.areas.note && <Note>{r.areas.note}</Note>}
          </div>
        </section>
      )}

      <section className={alt(!!r.areas)}>
        <div className="container">
          <Head eyebrow="IN-CLINIC EVALUATION" b={r.assessment} />
          <Cards b={r.assessment} />
        </div>
      </section>

      {shift && sportsSection}

      <section className={alt2(!r.areas)}>
        <div className="container">
          <ListCard eyebrow="WHEN TO GET ASSESSED" b={r.consider} />
        </div>
      </section>

      <section className={alt2(!!r.areas)}>
        <div className="container">
          <ListCard eyebrow="CLINICAL SAFETY" b={r.safety} tone="safety-callout-card" />
        </div>
      </section>

      <section className={alt2(!r.areas)}>
        <div className="container">
          <Head eyebrow="HOW PHYSIOTHERAPY MAY HELP" b={r.physio} />
          <Cards b={r.physio} />
          {r.physio.closing && <Note>{r.physio.closing[0]}</Note>}
          <p className="rich-link-row">
            Learn more about <Link href={ADV}>Advanced Physiotherapy &amp; Rehabilitation</Link> at Sashvin Physio.
          </p>
        </div>
      </section>

      {!shift && sportsSection}

      {r.returnTo && (
        <section className="section">
          <div className="container">
            <StepsCard eyebrow="RETURN TO ACTIVITY" b={r.returnTo} />
          </div>
        </section>
      )}

      {r.everyday && (
        <section className="section section-alt">
          <div className="container">
            <ListCard eyebrow={r.everyday.eyebrow ?? "EVERYDAY IMPACT"} b={r.everyday} />
          </div>
        </section>
      )}

      {r.faqBeforeServices ? faqSection : servicesSection}
      {r.faqBeforeServices ? servicesSection : faqSection}

      <section className="section not-sure-section">
        <div className="container">
          <div className="not-sure-card">
            <div className="not-sure-content">
              <span className="eyebrow-tag">NEXT STEP</span>
              <h2>{r.cta.heading}</h2>
              <p>{r.cta.text}</p>
            </div>
            <div className="not-sure-actions">
              <BookButton>{r.ctaLabel}</BookButton>
              <Link href="/contact-us/" className="btn btn-outline">Contact Us</Link>
              <a href={`tel:${CLINIC.phoneHref}`} className="btn btn-outline">Call {CLINIC.phoneDisplay}</a>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
