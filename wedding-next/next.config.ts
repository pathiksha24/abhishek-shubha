import type { NextConfig } from "next";

// Static export: `npm run build` writes a ready-to-host site into /out
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
