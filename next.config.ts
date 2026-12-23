import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/", destination: "/walk/index.html" },
      { source: "/features", destination: "/walk/features.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/delete-account",
        headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'none'" }],
      },
      {
        source: "/email-updates/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/legal/privacy", destination: "/privacy", permanent: false },
      { source: "/legal/terms", destination: "/terms", permanent: false },
      { source: "/legal/eula", destination: "/terms", permanent: false },
      { source: "/legal/delete-account", destination: "/delete-account", permanent: false },
      { source: "/support", destination: "/contact", permanent: false },
    ];
  },
  images: {
    // Allow `quality={90}` on next/image — Next 16 only ships the
    // default 75 unless explicitly opted-in.
    qualities: [75, 90],
    // Serve the hero (and every other image) as AVIF/WebP. AVIF first —
    // it's ~20-30% smaller than WebP for these photographic backdrops —
    // with WebP as the fallback for browsers that don't take AVIF.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
