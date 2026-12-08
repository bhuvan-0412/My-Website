import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { PAGES } from "@/components/bold/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.href === "/" ? "" : p.href}`,
    changeFrequency: "weekly",
    priority: p.href === "/" ? 1 : 0.7,
  }));
}
