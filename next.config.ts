import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static asset caching headers: Ensures images and fonts load instantly from Vercel edge CDN
  // and local browser disk cache without repeated network trips.
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/reports/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  // Old addresses already shared in print and email keep working.
  async redirects() {
    return [
      { source: "/areas", destination: "/our-work", permanent: true },
      { source: "/projects", destination: "/our-work#initiatives", permanent: true },
      { source: "/key-initiatives", destination: "/our-work#initiatives", permanent: true },
      { source: "/reads-stories", destination: "/news/stories", permanent: true },
      { source: "/events", destination: "/news/project-and-activities", permanent: true },
      { source: "/news/latest", destination: "/news/news-and-events", permanent: true },
      { source: "/news/events", destination: "/news/project-and-activities", permanent: true },
    ];
  },
};

export default nextConfig;
