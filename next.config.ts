import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Video files are versioned in their names (…-v1.mp4), so browsers can keep them for a year.
  async headers() {
    return [{ source: "/video/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  // The old Offerings pages and the earlier trial addresses all live on one page now.
  async redirects() {
    return ["/offerings", "/offerings/schedule", "/offerings/workshops", "/practice", "/practise"].map((source) => ({
      source,
      destination: "/classes",
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
};

export default nextConfig;
