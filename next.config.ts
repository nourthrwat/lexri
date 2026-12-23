import type { NextConfig } from "next";

// Static site for GitHub Pages: `next build` writes plain files to /out
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
};

export default nextConfig;
