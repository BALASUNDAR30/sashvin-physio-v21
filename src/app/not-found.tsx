import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero-compact" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <span className="eyebrow-tag">404</span>
        <h1>Page not found</h1>
        <p className="hero-lead">The page you are looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
