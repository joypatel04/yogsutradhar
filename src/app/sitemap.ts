import type { MetadataRoute } from "next";

const base = "https://www.yogsutradhar.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/offerings", "/offerings/schedule", "/offerings/workshops", "/gallery", "/contact"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p.includes("schedule") || p.includes("workshops") ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
