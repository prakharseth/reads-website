import type { Metadata } from "next";
import View from "@/views/our-work-health-nutrition";

export const metadata: Metadata = {
  "title": "Health & Nutrition — READS | Community & Well-being",
  "description": "READS' health and nutrition initiatives focus on awareness, community engagement and practical household-level action. Activities may include nutrition awareness sessions, health camps and kitchen garden promotion.",
  "openGraph": {
    "title": "Supporting Health Awareness and Better Household Nutrition. — READS",
    "description": "READS' health and nutrition initiatives focus on awareness, community engagement and practical household-level action. Activities may include nutrition awareness sessions, health camps and kitchen garden promotion.",
    "type": "website" as const,
    "url": "/our-work/health-nutrition"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/health-nutrition"
  }
};

export default function Page() {
  return <View />;
}
