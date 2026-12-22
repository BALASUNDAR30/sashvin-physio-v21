"use client";

import { useMemo, useState } from "react";

export interface NormalizedReview {
  author: string;
  rating: number;
  date: string;
  tags: string[];
  quote: string;
  source: string;
}

export function ReviewsExplorer({
  reviews,
  categories,
  googleUrl,
  writeReviewUrl,
}: {
  reviews: NormalizedReview[];
  categories: Record<string, string>;
  googleUrl: string;
  writeReviewUrl?: string;
}) {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = Object.fromEntries(Object.keys(categories).map((k) => [k, 0]));
    reviews.forEach((r) => r.tags.forEach((t) => (c[t] = (c[t] ?? 0) + 1)));
    return c;
  }, [reviews, categories]);

  const visible = reviews.filter((r) => filter === "all" || r.tags.includes(filter));
  // Only offer categories that actually have genuine reviews assigned
  const activeCategories = Object.entries(categories).filter(([k]) => (counts[k] ?? 0) > 0);

  return (
    <>
      {reviews.length > 0 && (
        <div className="rv-filter-bar" role="tablist" aria-label="Filter reviews by category">
          <button type="button" className={`rv-filter-btn${filter === "all" ? " is-active" : ""}`} role="tab" aria-selected={filter === "all"} onClick={() => setFilter("all")}>
            All Reviews <span className="rv-count">{reviews.length}</span>
          </button>
          {activeCategories.map(([key, label]) => (
            <button key={key} type="button" className={`rv-filter-btn${filter === key ? " is-active" : ""}`} role="tab" aria-selected={filter === key} onClick={() => setFilter(key)}>
              {label} <span className="rv-count">{counts[key]}</span>
            </button>
          ))}
        </div>
      )}

      {visible.length > 0 && (
        <div className="rv-grid" id="rvGrid">
          {visible.map((r, i) => (
            <article className="rv-card" key={i}>
              <div className="rv-card-top">
                <div className="rv-stars" aria-label={`${r.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={s <= r.rating ? "#C7A56D" : "#E6DEDE"} aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="rv-source-badge">{r.source}</span>
              </div>
              <blockquote className="rv-quote">&ldquo;{r.quote}&rdquo;</blockquote>
              <div className="rv-tags">
                {r.tags.map((t) => (
                  <span className="rv-tag" key={t}>{categories[t] ?? t}</span>
                ))}
              </div>
              <div className="rv-meta">
                <strong>{r.author}</strong>
                {r.date && <span>{r.date}</span>}
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="rv-empty-card" id="rvGoogleBox">
        <span className="eyebrow-tag">VERIFIED GOOGLE BUSINESS PROFILE</span>
        <h3>View Live Patient Reviews on Google</h3>
        <p>
          For genuine and up-to-date patient feedback, visit the official Sashvin Physio Google Business Profile. You can read publicly shared reviews, explore patient experiences and leave your own honest feedback after visiting our clinic.
        </p>
        <div className="cta-cluster" style={{ justifyContent: "center", marginTop: 16 }}>
          <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open Official Google Reviews &#8599;</a>
          <a href={writeReviewUrl ?? googleUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Write a Review on Google &#8599;</a>
        </div>
        <p style={{ marginTop: 16, fontSize: 13.5, color: "var(--text-muted)" }}>
          Reviews are shared by individual patients and reflect their personal experiences. They do not guarantee the same results for other individuals.
        </p>
      </div>
    </>
  );
}
