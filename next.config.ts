import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  images: { unoptimized: true },
  // GitHub Pages serves /en/index.html for /en only with directory-style URLs.
  trailingSlash: true,
  experimental: {
    // This app has per-language root layouts, so the global 404 uses the
    // dedicated convention that sits outside both layouts.
    globalNotFound: true,
  },
};

export default nextConfig;
