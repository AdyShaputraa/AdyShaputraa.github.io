import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages serves /en/index.html for /en only with directory-style URLs.
  trailingSlash: true,
};

export default nextConfig;
