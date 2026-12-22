"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const QUOTES = [
  "Every small step forward is still a step towards feeling like yourself again.",
  "Movement is medicine. Start where you are, with what you have.",
  "Healing isn't a straight line, but every day you keep moving counts.",
  "Strong bodies are built one gentle repetition at a time.",
  "Your body is capable of remarkable recovery. Give it care, time and movement.",
  "Progress, not perfection. Today's effort is tomorrow's strength.",
  "Pain is a signal, not a sentence. Recovery begins with the next step.",
  "Stand tall, breathe deep, move freely. Your best movement is still ahead.",
  "Patience and practice turn small efforts into lasting recovery.",
  "Look after your body today. It carries you through every tomorrow.",
  "Small, steady movements create big changes.",
  "Believe in your recovery. Your body is already working for you.",
];

const MIN_INITIAL = 450; // ms the splash stays after the first load
const MIN_TRANSITION = 500; // ms on page changes (quote stays readable but quick)
const FAILSAFE = 9000;

type Phase = "show" | "hide" | "off";

/** Logo + brand name + positive physio quote on a blurred backdrop, on first load and on every page transition. */
export function PageLoader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("show");
  const [quote, setQuote] = useState<string | null>(null);

  const startedAt = useRef(0);
  const minMs = useRef(MIN_INITIAL);
  const pending = useRef(false);
  const lastPath = useRef(pathname);
  const lastQuote = useRef(-1);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const pick = useCallback(() => {
    let i = Math.floor(Math.random() * QUOTES.length);
    if (i === lastQuote.current) i = (i + 1) % QUOTES.length;
    lastQuote.current = i;
    return QUOTES[i];
  }, []);

  const begin = useCallback(
    (min: number) => {
      clearTimers();
      startedAt.current = Date.now();
      minMs.current = min;
      pending.current = true;
      setQuote(pick());
      setPhase("show");
      // never leave the overlay up if a navigation never completes
      timers.current.push(window.setTimeout(() => end(), FAILSAFE));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pick],
  );

  const end = useCallback(() => {
    pending.current = false;
    const wait = Math.max(0, minMs.current - (Date.now() - startedAt.current));
    clearTimers();
    timers.current.push(
      window.setTimeout(() => {
        setPhase("hide");
        timers.current.push(window.setTimeout(() => setPhase("off"), 350));
      }, wait),
    );
  }, []);

  /* First load */
  useEffect(() => {
    startedAt.current = Date.now();
    pending.current = true;
    setQuote(pick());
    if (document.readyState === "complete") end();
    else window.addEventListener("load", end, { once: true });
    return () => {
      window.removeEventListener("load", end);
      clearTimers();
    };
  }, [pick, end]);

  /* Page transitions: start on internal link clicks / back-forward, finish when the new route is in place */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e as unknown as { __noLoader?: boolean }).__noLoader) return; // tap that only opened a submenu
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page / hash jump
      if (url.pathname.startsWith("/admin")) return; // different layout, no overlay
      begin(MIN_TRANSITION);
    };
    const onPop = () => {
      if (window.location.pathname !== lastPath.current) begin(MIN_TRANSITION); // ignore hash-only back/forward
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, [begin]);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (pending.current) end();
    else {
      begin(MIN_TRANSITION); // programmatic navigation
      end();
    }
  }, [pathname, begin, end]);

  if (phase === "off") return null;
  return (
    <div className={`page-loader${phase === "hide" ? " is-done" : ""}`} aria-hidden="true">
      <div className="page-loader-inner">
        <div className="page-loader-mark">
          <span className="page-loader-ring" />
          <Image src="/images/logo-loader.png" alt="" width={150} height={135} priority className="page-loader-logo" />
        </div>
        <div className="page-loader-name">Sashvin Physio</div>
        <p className="page-loader-quote" key={quote ?? "init"}>
          {quote ?? "\u00A0"}
        </p>
        <span className="page-loader-bar">
          <i />
        </span>
      </div>
    </div>
  );
}
