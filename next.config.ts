import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Nama file foto diganti setiap kali isinya diganti, jadi aman di-cache lama.
    minimumCacheTTL: 2678400,
  },
  experimental: {
    agentUpgrade: "security",
    // CSS Tailwind kecil (±14 KB) → disisipkan di <head>, hilangkan request CSS yang memblokir render.
    inlineCss: true,
  },
  async rewrites() {
    return [{ source: "/activitas/:path*", destination: "/aktivitas/:path*" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
