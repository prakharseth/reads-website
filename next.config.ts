import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
