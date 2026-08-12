import type { MetadataRoute } from "next";

/**
 * robots.ts
 * ----------------------------------------------------------------------------
 * Generates /robots.txt automatically, allowing all crawlers and pointing
 * them to the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://elhamrafatmahmud.com/sitemap.xml",
  };
}
