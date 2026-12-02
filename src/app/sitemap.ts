import type { MetadataRoute } from "next";
import { LOCALES, PAGES, SITE_URL, pagePath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: SITE_URL + pagePath(page, locale),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + pagePath(page, l)])),
      },
    })),
  );
}
