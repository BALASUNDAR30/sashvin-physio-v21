"use client";

export function ScrollNav() {
  const behavior = (): ScrollBehavior =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  return (
    <div className="page-scroll-nav" aria-label="Page Scroll Navigation">
      <button type="button" className="scroll-nav-btn" aria-label="Scroll to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: behavior() })}>
        &uarr;
      </button>
      <button
        type="button"
        className="scroll-nav-btn"
        aria-label="Scroll to bottom"
        title="Go to bottom"
        onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: behavior() })}
      >
        &darr;
      </button>
    </div>
  );
}
