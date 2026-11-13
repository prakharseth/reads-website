import type { Metadata } from "next";
import { Suspense } from "react";
import { UrlSearchProvider } from "@/lib/router";
import View from "@/views/resources";

export const metadata: Metadata = {
  "title": "Resources — Reports, Photos & Videos | READS",
  "description": "Explore READS publications, reports, photographs, videos and learning materials to learn more about the organisation and its work.",
  "openGraph": {
    "title": "Explore Our Resources — READS",
    "description": "Annual and financial reports, photo albums, field videos and project statistics from READS, Jashpur.",
    "type": "website" as const,
    "url": "/resources"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/resources"
  }
};

export default function Page() {
  // The library filter lives in ?type=; the plain view is ready-made HTML and the filter applies in the browser.
  return (
    <Suspense fallback={<View />}>
      <UrlSearchProvider>
        <View />
      </UrlSearchProvider>
    </Suspense>
  );
}
