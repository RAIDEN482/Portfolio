import type { MetadataRoute } from "next";

/**
 * sitemap.ts
 * ----------------------------------------------------------------------------
 * Generates /sitemap.xml automatically. Since this is a single-page site,
 * the sitemap lists the home page plus its in-page anchor sections so
 * search engines understand the page's structure.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://elhamrafatmahmud.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
