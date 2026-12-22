import type { MetadataRoute } from "next";
import { CONDITIONS, SERVICES, SITE_URL, STATIC_PAGES, conditionHref, serviceHref } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PAGES,
    ...SERVICES.map((s) => serviceHref(s.slug)),
    ...CONDITIONS.map((c) => conditionHref(c.slug)),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const }));
}
