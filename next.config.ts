import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 768, 1024, 1280, 1536],
    imageSizes: [48, 96, 160, 256, 384],
  },
  poweredByHeader: false,
};

export default nextConfig;
