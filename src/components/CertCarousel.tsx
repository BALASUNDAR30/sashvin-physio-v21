"use client";

import { SiteImage as Image } from "@/components/SiteImage";
import { useCallback, useEffect, useRef, useState } from "react";

export interface Cert {
  title: string;
  year: string;
  image: string;
}

export function CertCarousel({ certs }: { certs: Cert[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setUserPaused(true);
  }, []);

  const advance = useCallback((dir: 1 | -1) => {
    const v = viewport.current;
    if (!v) return;
    const behavior: ScrollBehavior = reduced.current ? "auto" : "smooth";
    const max = Math.max(0, v.scrollWidth - v.clientWidth);
    if (max <= 4) return;
    if (dir > 0 && v.scrollLeft >= max - 8) v.scrollTo({ left: 0, behavior });
    else if (dir < 0 && v.scrollLeft <= 8) v.scrollTo({ left: max, behavior });
    else {
      const tile = v.querySelector(".cert-tile");
      const step = tile ? Math.round(tile.getBoundingClientRect().width + 20) : 320;
      v.scrollBy({ left: dir * step, behavior });
    }
  }, []);

  useEffect(() => {
    if (userPaused || hoverPaused) return;
    const id = setInterval(() => advance(1), 3400);
    return () => clearInterval(id);
  }, [userPaused, hoverPaused, advance]);

  return (
    <>
      <div className="cert-header-row">
        <div className="section-header" style={{ marginBottom: 0, textAlign: "left" }}>
          <span className="eyebrow-tag">CREDENTIALS GALLERY</span>
          <h2>Certificates &amp; Training Highlights</h2>
          <p>Verified scanned copies will be displayed here as they are added by the clinic team.</p>
        </div>
        <div className="cert-controls" aria-label="Certificate Carousel Controls">
          <button type="button" className="cert-ctrl-btn" aria-label="Previous certificate" onClick={() => advance(-1)}>&lsaquo;</button>
          <button
            type="button"
            className="cert-ctrl-btn"
            aria-label={userPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? "Play" : "Pause"}
          </button>
          <button type="button" className="cert-ctrl-btn" aria-label="Next certificate" onClick={() => advance(1)}>&rsaquo;</button>
        </div>
      </div>
      <div
        className="cert-carousel-viewport"
        ref={viewport}
        tabIndex={0}
        aria-label="Qualifications and Certificates Carousel"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
        onTouchStart={() => setHoverPaused(true)}
        onTouchEnd={() => setHoverPaused(false)}
      >
        <div className="cert-carousel-track">
          {certs.map((c) => (
            <article className="cert-tile" key={c.title}>
              {c.image ? (
                <div className="cert-frame cert-frame--photo">
                  <Image src={c.image} alt={`${c.title} certificate`} width={420} height={300} />
                </div>
              ) : (
                <div className="cert-frame cert-frame--placeholder" role="img" aria-label={`Certificate image placeholder for ${c.title}`}>
                  <div className="cert-ph-inner">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="14" rx="2" />
                      <path d="M7 9h10M7 13h6" />
                      <circle cx="17" cy="14" r="3" />
                      <path d="M16 17v4l1-1 1 1v-4" />
                    </svg>
                    <span className="cert-ph-tag">Certificate Copy Pending</span>
                    <strong className="cert-ph-title">{c.title}</strong>
                    <span className="cert-ph-year">{c.year}</span>
                  </div>
                </div>
              )}
              <div className="cert-caption">
                <h3>{c.title}</h3>
                <span>{c.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
