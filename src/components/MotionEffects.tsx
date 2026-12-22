"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elements that fade/slide in as they scroll into view. Siblings are staggered.
const TARGETS = [
  ".section-header",
  ".topic-card",
  ".service-card",
  ".content-card",
  ".journey-step",
  ".faq-item",
  ".faq-item-box",
  ".related-pill-card",
  ".condition-dir-card",
  ".cta-inner",
  ".grid-2 > *",
  ".grid-3 > *",
].join(",");

const HERO_SEL = ".split-hero, .page-hero-split, .page-hero-compact, .ost-hero";
const ECG = "M0 60 H150 L170 60 L185 20 L205 100 L222 38 L236 60 H420 L440 60 L455 25 L475 98 L492 40 L506 60 H700 L720 60 L735 18 L755 102 L772 36 L786 60 H1000 L1020 60 L1035 24 L1055 98 L1072 42 L1086 60 H1400";

// Decorative physio-themed background (heartbeat line + travelling stars) injected into each inner hero.
function heroFx(): HTMLElement {
  const fx = document.createElement("div");
  fx.className = "hero-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.innerHTML =
    `<svg class="fx-ecg" viewBox="0 0 1400 120" preserveAspectRatio="none"><defs><linearGradient id="ecgg" x1="0" x2="1"><stop offset="0" stop-color="#902B46" stop-opacity="0"/><stop offset=".5" stop-color="#902B46" stop-opacity=".55"/><stop offset="1" stop-color="#C7A56D" stop-opacity="0"/></linearGradient></defs><path d="${ECG}" fill="none" stroke="url(#ecgg)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>` +
    `<i class="fx-star fx-star-1"></i><i class="fx-star fx-star-2"></i><i class="fx-star fx-star-3"></i>`;
  return fx;
}

export function MotionEffects() {
  const path = usePathname();

  useEffect(() => {
    const added: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>(`main ${HERO_SEL}`).forEach((h) => {
      if (h.querySelector(":scope > .hero-fx")) return;
      const fx = heroFx();
      h.appendChild(fx);
      added.push(fx);
    });
    return () => added.forEach((f) => f.remove());
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(`main ${TARGETS}`)).filter(
      (el) => !el.closest("[data-no-reveal], .split-hero, .page-hero-split, .page-hero-compact, .ost-hero") && !el.hasAttribute("data-reveal"),
    );

    // stagger siblings (max 5 steps so late items never feel slow)
    const counts = new Map<Element, number>();
    for (const el of els) {
      const p = el.parentElement!;
      const n = counts.get(p) ?? 0;
      counts.set(p, n + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(n, 5) * 80}ms`);
      el.setAttribute("data-reveal", "");
    }
    root.classList.add("motion-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("is-in");
          // hand control back to the element's own hover/transition styles
          window.setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.classList.remove("is-in");
            el.style.removeProperty("--reveal-delay");
          }, 1100);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-in");
      });
    };
  }, [path]);

  return null;
}
