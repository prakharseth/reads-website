import type { Metadata } from "next";
import View from "@/views/our-work-livelihood-livestock";

export const metadata: Metadata = {
  "title": "Livelihood & Livestock — READS | Community & Well-being",
  "description": "READS supports livelihood options that respond to local resources, household interests and market opportunities. Depending on the project, activities may include livestock rearing, beekeeping, vegetable cultivation, small enterprises, processing and skills training.",
  "openGraph": {
    "title": "Building Diverse and Sustainable Household Livelihoods. — READS",
    "description": "READS supports livelihood options that respond to local resources, household interests and market opportunities. Depending on the project, activities may include livestock rearing, beekeeping, vegetable cultivation, small enterprises, processing and skills training.",
    "type": "website" as const,
    "url": "/our-work/livelihood-livestock"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/livelihood-livestock"
  }
};

export default function Page() {
  return <View />;
}
