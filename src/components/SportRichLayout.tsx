import Link from "next/link";
import { SiteImage as Image } from "@/components/SiteImage";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb, FaqList, NotSureSection } from "@/components/ui";
import { Head, Cards, Note, ListCard, StepsCard } from "@/components/ConditionRichLayout";
import { CLINIC, SERVICES, SITE_URL, conditionHref, getCondition, serviceHref } from "@/lib/site";
import type { Condition, SportRich } from "@/lib/types";

const SPORTS = serviceHref("sports-rehabilitation");

export function SportRichLayout({ c, r }: { c: Condition; r: SportRich }) {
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

  const injuriesSection = (
    <section className={r.injuriesAfterFactors ? "section" : "section section-alt"}>
      <div className="container">
        <Head eyebrow="COMMON INJURIES" b={r.injuries} />
        <Cards b={r.injuries} />
        {r.injuries.note && <Note>{r.injuries.note}</Note>}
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

      {/* Understanding */}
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

      {!r.injuriesAfterFactors && injuriesSection}

      {/* Symptoms */}
      <section className="section">
        <div className="container">
          <ListCard eyebrow="WHAT PLAYERS NOTICE" b={r.symptoms} />
        </div>
      </section>

      {/* Contributing factors */}
      <section className="section section-alt">
        <div className="container">
          <ListCard eyebrow="MOVEMENT & LOAD" b={r.factors} />
        </div>
      </section>

      {r.injuriesAfterFactors && injuriesSection}

      {/* Movement demands */}
      <section className="section">
        <div className="container">
          <Head eyebrow="MOVEMENT DEMANDS" b={r.movements} />
          <Cards b={r.movements} cols={2} />
          {r.movements.closing?.map((p) => (
            <p key={p} className="rich-note" style={{ marginTop: 18 }}>{p}</p>
          ))}
        </div>
      </section>

      {/* Assessment */}
      <section className="section section-alt">
        <div className="container">
          <Head eyebrow="IN-CLINIC EVALUATION" b={r.assessment} />
          <Cards b={r.assessment} />
          {r.assessment.closing?.map((p) => (
            <p key={p} className="rich-note" style={{ marginTop: 18 }}>{p}</p>
          ))}
        </div>
      </section>

      {r.consider && (
        <section className="section">
          <div className="container">
            <ListCard eyebrow="WHEN TO GET ASSESSED" b={r.consider} />
          </div>
        </section>
      )}

      {/* Safety */}
      <section className="section">
        <div className="container">
          <ListCard eyebrow="CLINICAL SAFETY" b={r.safety} tone="safety-callout-card" />
        </div>
      </section>

      {/* Physio & rehab */}
      <section className="section section-alt">
        <div className="container">
          <Head eyebrow="REHABILITATION APPROACH" b={r.physio} />
          <Cards b={r.physio} />
          {r.physio.closing && <Note>{r.physio.closing[0]}</Note>}
          <p className="rich-link-row">
            See our <Link href={SPORTS}>Sports Rehabilitation</Link> service for injury recovery and return-to-activity guidance.
          </p>
        </div>
      </section>

      {/* Return to activity */}
      <section className="section">
        <div className="container">
          <StepsCard eyebrow="RETURN TO SPORT" b={r.returnToActivity} />
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-left">
            <span className="eyebrow-tag">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions About {c.title}</h2>
          </div>
          <FaqList faqs={r.faqs} variant="stack" />
        </div>
      </section>

      {/* Services */}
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

      <NotSureSection heading={r.cta.heading} text={r.cta.text} />
    </>
  );
}
