"use client";

import Link from "next/link";
import { useState } from "react";

type Spot = { slug: string; label: string; x: number; y: number; r?: number };

const SPOTS: Spot[] = [
  { slug: "head-related-conditions", label: "Head", x: 100, y: 22 },
  { slug: "tmj-pain", label: "Jaw (TMJ)", x: 100, y: 46, r: 8 },
  { slug: "neck-pain", label: "Neck", x: 100, y: 66, r: 9 },
  { slug: "shoulder-pain", label: "Shoulder", x: 64, y: 88 },
  { slug: "shoulder-pain", label: "Shoulder", x: 136, y: 88 },
  { slug: "back-pain", label: "Back & spine", x: 100, y: 128, r: 16 },
  { slug: "elbow-pain", label: "Elbow", x: 46, y: 150 },
  { slug: "elbow-pain", label: "Elbow", x: 154, y: 150 },
  { slug: "wrist-hand-pain", label: "Wrist & hand", x: 34, y: 206 },
  { slug: "wrist-hand-pain", label: "Wrist & hand", x: 166, y: 206 },
  { slug: "hip-pain", label: "Hip", x: 78, y: 226 },
  { slug: "hip-pain", label: "Hip", x: 122, y: 226 },
  { slug: "groin-pain", label: "Groin", x: 100, y: 248, r: 9 },
  { slug: "knee-pain", label: "Knee", x: 82, y: 322 },
  { slug: "knee-pain", label: "Knee", x: 118, y: 322 },
  { slug: "ankle-foot-pain", label: "Ankle & foot", x: 80, y: 408 },
  { slug: "ankle-foot-pain", label: "Ankle & foot", x: 120, y: 408 },
];

const PILLS = Array.from(new Map(SPOTS.map((s) => [s.slug, s.label.replace("Shoulder", "Shoulder")])).entries());

export function BodyMap() {
  const [hot, setHot] = useState<string | null>(null);

  const light = (slug: string | null) => {
    setHot(slug);
    document.querySelectorAll<HTMLElement>("[data-cond]").forEach((el) => {
      el.classList.toggle("is-hot", !!slug && el.dataset.cond === slug);
    });
  };

  return (
    <div className="bodymap">
      <svg viewBox="0 0 200 440" role="group" aria-label="Interactive body map: choose an area to find related conditions" className="bodymap-svg">
        <g className="bm-body" fill="#EBD9DF" stroke="#EBD9DF" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="100" cy="32" r="20" stroke="none" />
          <rect x="91" y="48" width="18" height="26" rx="6" stroke="none" />
          <path d="M62 80 Q100 70 138 80 L130 160 Q128 200 132 238 L68 238 Q72 200 70 160 Z" stroke="none" />
          <path d="M60 88 L46 150 L34 206" fill="none" strokeWidth="17" />
          <path d="M140 88 L154 150 L166 206" fill="none" strokeWidth="17" />
          <path d="M84 238 L82 322 L80 408" fill="none" strokeWidth="27" />
          <path d="M116 238 L118 322 L120 408" fill="none" strokeWidth="27" />
          <ellipse cx="78" cy="420" rx="14" ry="6" stroke="none" />
          <ellipse cx="122" cy="420" rx="14" ry="6" stroke="none" />
        </g>
        <g className="bm-spine" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="95" y={92 + i * 9.5} width="10" height="6" rx="3" />
          ))}
        </g>
        {SPOTS.map((s, i) => (
          <Link key={i} href={`/conditions-we-treat/${s.slug}/`} aria-label={`${s.label} conditions`}>
            <g
              className={`bm-spot${hot === s.slug ? " is-on" : ""}`}
              onMouseEnter={() => light(s.slug)}
              onMouseLeave={() => light(null)}
              onFocus={() => light(s.slug)}
              onBlur={() => light(null)}
            >
              <circle className="bm-pulse" cx={s.x} cy={s.y} r={s.r ?? 12} />
              <circle className="bm-dot" cx={s.x} cy={s.y} r={(s.r ?? 12) * 0.42} />
            </g>
          </Link>
        ))}
      </svg>
      <div className="bodymap-side">
        <p className="bodymap-hint">Tap or hover a glowing point to see the matching condition guide.</p>
        <div className="bodymap-pills">
          {PILLS.map(([slug, label]) => (
            <Link
              key={slug}
              href={`/conditions-we-treat/${slug}/`}
              className={`bodymap-pill${hot === slug ? " is-on" : ""}`}
              onMouseEnter={() => light(slug)}
              onMouseLeave={() => light(null)}
              onFocus={() => light(slug)}
              onBlur={() => light(null)}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
