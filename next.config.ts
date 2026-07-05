import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — deploys as plain files to Netlify (publish dir: out/)
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
