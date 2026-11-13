import type { Metadata } from "next";
import View from "@/views/our-work";

export const metadata: Metadata = {
  "title": "Our Work — READS | Four Pillars and Key Initiatives",
  "description": "Rural development challenges are interconnected. Farm productivity depends on healthy soils and reliable water; household resilience depends on diverse livelihoods; and local markets work better when farmers and community institutions have the skills and systems to participate. READS brings these elements together through four programme pillars and 11 focus areas.",
  "openGraph": {
    "title": "Our Work — READS",
    "description": "Four pillars, eleven focus areas and the key initiatives READS runs with tribal and farming communities in Northern Chhattisgarh.",
    "type": "website" as const,
    "url": "/our-work"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work"
  }
};

export default function Page() {
  return <View />;
}
