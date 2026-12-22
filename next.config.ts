import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; img-src 'self' data: blob: https: https://www.google-analytics.com https://region1.google-analytics.com; frame-src https://www.google.com; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tracker.metricool.com${isDev ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https: https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com`,
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/productos/categoria/:slug",
        destination: "/productos",
        permanent: true,
      },
      {
        source: "/productos/:slug((?!productos-de-limpieza-nuevo-casas-grandes$|desechables-nuevo-casas-grandes$|vasos-desechables-nuevo-casas-grandes$)[^/]+)",
        destination: "/productos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
