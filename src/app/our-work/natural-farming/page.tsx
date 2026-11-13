import type { Metadata } from "next";
import View from "@/views/our-work-natural-farming";

export const metadata: Metadata = {
  "title": "Natural Farming — READS | A Sustainable Path Forward",
  "description": "How READS supports farmers in Northern Chhattisgarh to explore natural farming practices, including NABARD JIVA in Shankargarh-II, with locally made bio-inputs.",
  "openGraph": {
    "title": "Natural Farming. A Sustainable Path Forward. — READS",
    "description": "How READS supports farmers in Northern Chhattisgarh to explore natural farming practices, including NABARD JIVA in Shankargarh-II, with locally made bio-inputs.",
    "type": "website" as const,
    "url": "/our-work/natural-farming"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/natural-farming"
  }
};

export default function Page() {
  return <View />;
}
