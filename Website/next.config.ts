import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Add remote domains here if you swap the placeholder project covers
    // for real hosted screenshots, e.g.:
    // remotePatterns: [{ protocol: "https", hostname: "your-cdn.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
