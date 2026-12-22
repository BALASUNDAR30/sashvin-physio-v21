import Link from "next/link";
import type { Faq } from "@/lib/types";
import { BookButton } from "./BookButton";

export function Breadcrumb({
  items,
  variant = "nav",
}: {
  items: { label: string; href?: string }[];
  variant?: "nav" | "bar";
}) {
  const last = items.length - 1;
  if (variant === "bar") {
    return (
      <div className="breadcrumb-bar">
        <div className="container">
          {items.map((it, i) => (
            <span key={i} style={{ display: "contents" }}>
              {i > 0 && <span>/</span>}
              {i === last ? <strong>{it.label}</strong> : <Link href={it.href!}>{it.label}</Link>}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <nav className="breadcrumb-bar" aria-label="Breadcrumb">
      <div className="container">
        {items.map((it, i) => (
          <span key={i} style={{ display: "contents" }}>
            {i > 0 && <span>/</span>}
            {i === last ? <span>{it.label}</span> : <Link href={it.href!}>{it.label}</Link>}
          </span>
        ))}
      </div>
    </nav>
  );
}

export function FaqList({ faqs, variant }: { faqs: Faq[]; variant: "list" | "stack" }) {
  const [wrap, item] = variant === "list" ? ["faq-list", "faq-item"] : ["faq-stack", "faq-item-box"];
  return (
    <div className={wrap}>
      {faqs.map((f) => (
        <details className={item} key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function SectionHeader({ eyebrow, title, children, left }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode; left?: boolean }) {
  return (
    <div className={left ? "section-header-left" : "section-header"}>
      <span className="eyebrow-tag">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function NotSureSection({ eyebrow = "NEED GUIDANCE?", heading = "Not Sure Where to Start?", text }: { eyebrow?: string; heading?: string; text?: string }) {
  return (
    <section className="section not-sure-section">
      <div className="container">
        <div className="not-sure-card">
          <div className="not-sure-content">
            <span className="eyebrow-tag">{eyebrow}</span>
            <h2>{heading}</h2>
            <p>
              {text ?? "You do not need to identify the exact condition before contacting us. If you are experiencing pain, an injury, or difficulty with movement, contact the clinic and explain what you are experiencing—our clinical team can guide you on the next step and arranging an appropriate assessment."}
            </p>
          </div>
          <div className="not-sure-actions">
            <BookButton>Book an Appointment</BookButton>
            <Link href="/contact-us/" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
