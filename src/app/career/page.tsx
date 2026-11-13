import type { Metadata } from "next";
import View from "@/views/career";

export const metadata: Metadata = {
  "title": "Careers at READS | Work With Us in Rural Development",
  "description": "Explore verified job opportunities and professional engagement with READS in Jashpur and Northern Chhattisgarh.",
  "openGraph": {
    "title": "Careers at READS",
    "description": "READS welcomes committed professionals and field practitioners who are interested in rural development, sustainable agriculture, community institutions and inclusive livelihoods. Vacancies are announced when approved positions become available.",
    "type": "website" as const,
    "url": "/career"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/career"
  }
};

export default function Page() {
  return <View />;
}
