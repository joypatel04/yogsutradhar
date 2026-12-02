import type { MetadataRoute } from "next";
import { SITE_INDEXABLE } from "@/content/site";

// Crawling stays allowed so Google can read each page's "noindex" tag while the site is hidden;
// the sitemap is only advertised once the site is indexable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(SITE_INDEXABLE ? { sitemap: "https://www.yogsutradhar.in/sitemap.xml" } : {}),
  };
}
