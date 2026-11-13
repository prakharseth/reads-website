import type { Metadata } from "next";
import View from "@/views/partners";

export const metadata: Metadata = {
  "title": "Institutional Partners — READS",
  "description": "READS collaborates with leading national agencies, academic institutions, and government bodies to bring knowledge and resources to rural families.",
  "openGraph": {
    "title": "Institutional Partners — READS",
    "description": "Explore the institutions and development partners that have supported READS programmes in agriculture, water conservation, livelihoods and community development.",
    "type": "website" as const,
    "url": "/partners"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/partners"
  }
};

export default function Page() {
  return <View />;
}
