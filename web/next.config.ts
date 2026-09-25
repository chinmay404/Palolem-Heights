import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1440, 1920],
  },
  async redirects() {
    // Old WordPress URLs and the first-build route keep their link equity.
    return [
      { source: "/premium-rooms", destination: "/rooms/premium-room", permanent: true },
      { source: "/ultra-premium-rooms", destination: "/rooms/premium-balcony-room", permanent: true },
      { source: "/amenities", destination: "/the-house", permanent: true },
      { source: "/experiences", destination: "/explore", permanent: true },
      { source: "/about", destination: "/the-house", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Status URLs carry the guest's email; don't hand them to the next
        // page as a referrer, where the Meta Pixel would report it. Listed
        // last so it overrides the site-wide policy above.
        source: "/booking/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};

export default nextConfig;
