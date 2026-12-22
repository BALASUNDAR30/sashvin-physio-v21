"use client";

import { useEffect } from "react";
import { initHeroConstellation } from "@/lib/heroConstellation";

/** Canvas hero animation (ported from hero-constellation.js). Mounts/cleans up with the page. */
export function HeroCanvas() {
  useEffect(() => initHeroConstellation(), []);
  return <canvas id="heroConstellationCanvas" data-base-url="" aria-hidden="true" />;
}
