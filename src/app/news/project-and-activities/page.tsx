import type { Metadata } from "next";
import View from "@/views/news-project-and-activities";

export const metadata: Metadata = {
  "title": "Project & Activities — READS",
  "description": "Project reports with location, partner and period, and field activities such as health camps, exposure visits and trainings.",
  "openGraph": {
    "title": "Project & Activities — READS",
    "description": "Project reports with location, partner and period, and field activities such as health camps, exposure visits and trainings.",
    "type": "website" as const,
    "url": "/news/project-and-activities"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/news/project-and-activities"
  }
};

export default function Page() {
  return <View />;
}
