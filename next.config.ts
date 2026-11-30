import type { NextConfig } from "next";

/**
 * Next.js configuration.
 * Kept deliberately standard so the site runs on Vercel AND on any Node.js
 * host (e.g. Hostinger) with `npm run build && npm run start`.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // `npm run dev` only: lets a phone or another computer on your Wi-Fi open the
  // dev site through the "Network" address (e.g. http://192.168.1.25:3000).
  // Without it, Next.js blocks the page's JavaScript there, so menus and forms do nothing.
  // Put your computer's own IP address here (no http://, no port). Has no effect on the live site.
  allowedDevOrigins: ["192.168.1.25"],

  images: {
    // Modern formats are served automatically where the browser supports them.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 375, 430, 640, 768, 1024, 1280, 1440, 1920],
  },

  // Basic security headers for every route.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
