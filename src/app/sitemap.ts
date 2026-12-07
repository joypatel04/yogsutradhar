import type { MetadataRoute } from "next";

const base = "https://www.yogsutradhar.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/classes", "/gallery", "/contact"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/classes" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
