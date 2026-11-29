import type { NextConfig } from "next";

const STATIC_IMAGE_CACHE_CONTROL = "public, max-age=604800, stale-while-revalidate=2592000";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    agentFeedback: true,
    inlineCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: STATIC_IMAGE_CACHE_CONTROL,
          },
        ],
      },
      {
        source: "/elonga-logo.webp",
        headers: [
          {
            key: "Cache-Control",
            value: STATIC_IMAGE_CACHE_CONTROL,
          },
        ],
      },
      {
        source: "/icon.png",
        headers: [
          {
            key: "Cache-Control",
            value: STATIC_IMAGE_CACHE_CONTROL,
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
