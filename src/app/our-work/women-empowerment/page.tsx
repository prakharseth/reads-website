import type { Metadata } from "next";
import View from "@/views/our-work-women-empowerment";

export const metadata: Metadata = {
  "title": "Women Empowerment — READS | Community & Well-being",
  "description": "READS works with women's groups and community institutions to expand participation in livelihood activities, skills development, savings and collective enterprise. Initiatives may include SHG strengthening, enterprise training, processing and packaging, kitchen gardens and access to financial or market services.",
  "openGraph": {
    "title": "Strengthening Women's Collectives, Voice and Livelihoods. — READS",
    "description": "READS works with women's groups and community institutions to expand participation in livelihood activities, skills development, savings and collective enterprise. Initiatives may include SHG strengthening, enterprise training, processing and packaging, kitchen gardens and access to financial or market services.",
    "type": "website" as const
  },
  "twitter": {
    "card": "summary_large_image" as const
  }
};

export default function Page() {
  return <View />;
}
