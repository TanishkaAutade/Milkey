import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF first (best compression), fall back to WebP, then original
    formats: ["image/avif", "image/webp"],
    // Cover common breakpoints cleanly
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256, 384, 512],
  },
};

export default nextConfig;
