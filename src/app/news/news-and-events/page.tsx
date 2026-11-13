import type { Metadata } from "next";
import View from "@/views/news-news-and-events";

export const metadata: Metadata = {
  "title": "News & Events — READS",
  "description": "Visits, inaugurations, exhibitions, recognition and media coverage, with the date and place of each.",
  "openGraph": {
    "title": "News & Events — READS",
    "description": "Visits, inaugurations, exhibitions, recognition and media coverage, with the date and place of each.",
    "type": "website" as const,
    "url": "/news/news-and-events"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/news/news-and-events"
  }
};

export default function Page() {
  return <View />;
}
