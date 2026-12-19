import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to /out,
// ready for Cloudflare Pages, Netlify, Vercel or any static host.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
