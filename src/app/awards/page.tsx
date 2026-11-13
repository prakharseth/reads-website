import type { Metadata } from "next";
import View from "@/views/awards";

export const metadata: Metadata = {
  "title": "Awards & Achievements | READS Jashpur",
  "description": "Recognition received by READS for its work with rural and tribal communities: the India Pride Award 2025, the Sant Ishwar Vishisht Seva Samman 2023 and a district Prashasti Patra.",
  "openGraph": {
    "title": "Awards & Achievements | READS Jashpur",
    "description": "Recognition received by READS for its work with rural and tribal communities: the India Pride Award 2025, the Sant Ishwar Vishisht Seva Samman 2023 and a district Prashasti Patra.",
    "type": "website" as const,
    "url": "/awards"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/awards"
  }
};

export default function Page() {
  return <View />;
}
