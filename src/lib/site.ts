import { CLINIC } from "@/data/clinic";
import { CONDITIONS } from "@/data/conditions";
import { SERVICES } from "@/data/services";

export { CLINIC, CONDITIONS, SERVICES };

export const SITE_URL = (process.env.SITE_URL || "https://sashvinphysio.com").replace(/\/+$/, "");

export const generalConditions = CONDITIONS.filter((c) => c.kind === "general");
export const sportsConditions = CONDITIONS.filter((c) => c.kind === "sports");

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const getCondition = (slug: string) => CONDITIONS.find((c) => c.slug === slug);

export const serviceHref = (slug: string) => `/services-treatments/${slug}/`;
export const conditionHref = (slug: string) => `/conditions-we-treat/${slug}/`;

/** Public image URL (files live in /public/images). Handles spaces in file names. */
export function img(path: string): string {
  return "/" + encodeURI(path.replace(/^\/+/, ""));
}

export const STATIC_PAGES = [
  "/",
  "/about-us/",
  "/our-clinic-team/",
  "/services-treatments/",
  "/conditions-we-treat/",
  "/patient-guide/",
  "/reviews-testimonials/",
  "/contact-us/",
];
