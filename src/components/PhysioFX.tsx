"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Scroll-linked journey rails, spine progress bar, magnetic buttons and a soft cursor trail. */
export function PhysioFX() {
  const path = usePathname();

  /* Journey rails: a line that fills along step grids as you scroll, lighting each step */
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const grids = Array.from(document.querySelectorAll<HTMLElement>("main .steps-grid-4, main .steps-grid-5"));
    const rails: HTMLElement[] = [];
    grids.forEach((g) => {
      g.classList.add("has-rail");
      const rail = document.createElement("div");
      rail.className = "journey-rail";
      rail.setAttribute("aria-hidden", "true");
      rail.innerHTML = "<span></span>";
      g.prepend(rail);
      rails.push(rail);
    });
    if (!grids.length) return;
    const update = () => {
      const vh = window.innerHeight;
      grids.forEach((g, gi) => {
        const r = g.getBoundingClientRect();
        const p = clamp((vh * 0.78 - r.top) / Math.max(r.height * 0.9, 1));
        (rails[gi].firstElementChild as HTMLElement).style.setProperty("--p", String(p));
        const kids = Array.from(g.children).filter((c) => c !== rails[gi]);
        kids.forEach((k, i) => k.classList.toggle("is-lit", p > (i + 0.35) / kids.length));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      rails.forEach((r) => r.remove());
      grids.forEach((g) => {
        g.classList.remove("has-rail");
        Array.from(g.children).forEach((k) => k.classList.remove("is-lit"));
      });
    };
  }, [path]);

  /* Spine reading-progress indicator (left edge, wide screens): a real spine silhouette that fills top to bottom */
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const bar = document.createElement("div");
    bar.className = "spine-progress";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = '<span class="spine-base"></span><span class="spine-fill"></span>';
    document.body.appendChild(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 200 ? clamp(window.scrollY / max) : 0;
      bar.classList.toggle("is-hidden", max <= 200);
      bar.style.setProperty("--p", p.toFixed(4));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      bar.remove();
    };
  }, [path]);

  /* Magnetic buttons + cursor trail (mouse / trackpad only) */
  useEffect(() => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let mag: HTMLElement | null = null;
    const reset = (el: HTMLElement | null) => {
      if (el) el.style.translate = "";
    };

    const canvas = document.createElement("canvas");
    canvas.className = "cursor-trail";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d")!;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; t: number; gold: boolean };
    const pts: P[] = [];
    let raf = 0;
    const LIFE = 650;
    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      for (const p of pts) {
        const a = 1 - (now - p.t) / LIFE;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 + a * 4, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? `rgba(199,165,109,${a * 0.5})` : `rgba(144,43,70,${a * 0.4})`;
        ctx.fill();
      }
      raf = pts.length ? requestAnimationFrame(draw) : 0;
    };

    let n = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now(), gold: n++ % 3 === 0 });
      if (!raf) raf = requestAnimationFrame(draw);

      const btn = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".btn");
      if (mag && mag !== btn) reset(mag);
      mag = btn ?? null;
      if (btn) {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
      }
    };
    const leave = () => {
      reset(mag);
      mag = null;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      reset(mag);
      canvas.remove();
    };
  }, []);

  return null;
}
