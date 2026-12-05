import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export — works on Cloudflare/Netlify/GitHub Pages without Workers.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
