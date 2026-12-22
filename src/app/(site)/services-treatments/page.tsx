import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/SiteImage";
import Link from "next/link";
import { JointIcon, JOINT_FOR_SERVICE } from "@/components/JointIcon";
import { BookButton } from "@/components/BookButton";
import { Breadcrumb } from "@/components/ui";
import { SERVICES, serviceHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Services in Trichy | Sashvin Physio",
  description: "Explore physiotherapy, chiropractic, osteopathy, FDM therapy and sports rehabilitation services at Sashvin Physio in Tiruchirappalli.",
  alternates: { canonical: "/services-treatments/" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services & Treatments" }]} />
      <section className="page-hero-compact">
        <div className="container">
          <span className="eyebrow-tag">IN-CLINIC CARE SERVICES</span>
          <h1>Physiotherapy &amp; Specialised Treatments in Tiruchirappalli</h1>
          <p className="hero-lead">
            At Sashvin Physio, we offer a range of physiotherapy and specialised treatment approaches in Tiruchirappalli. Each care plan begins with an individual assessment to understand your concerns, movement difficulties and rehabilitation needs. Based on the findings, appropriate treatment and exercises are planned around your goals.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cards-grid-3">
            {SERVICES.map((s) => (
              <article className="service-card-box" key={s.slug}>
                <div className="card-media-top">
                  <JointIcon kind={JOINT_FOR_SERVICE[s.slug] ?? "arm"} />
                  <Image src={s.image} alt={s.listTitle} width={640} height={420} sizes="(max-width: 900px) 100vw, 33vw" />
                </div>
                <div className="card-body-pad">
                  <div>
                    <h3>{s.listTitle}</h3>
                    <p>{s.short}</p>
                  </div>
                  <div style={{ marginTop: 14, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                    <Link href={serviceHref(s.slug)} className="text-arrow-link">Explore Service &rarr;</Link>
                    <BookButton className="btn btn-outline btn-sm" service={s.listTitle}>Book</BookButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-help">
        <div className="container services-help-inner">
          <h2>Not Sure Which Treatment Is Right for You?</h2>
          <p>
            You do not need to decide which treatment is suitable before visiting us. Our physiotherapist will first understand your concerns, review your movement and assess your individual needs. Based on the assessment, the appropriate treatment approach and rehabilitation plan can be discussed with you.
          </p>
          <div className="cta-cluster" style={{ justifyContent: "center" }}>
            <BookButton>Book an Appointment</BookButton>
            <Link href="/contact-us/" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
