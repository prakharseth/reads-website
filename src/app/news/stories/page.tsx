import type { Metadata } from "next";
import View from "@/views/news-stories";

export const metadata: Metadata = {
  "title": "Stories of Change — READS",
  "description": "Accounts from the farming families, collectives and villages READS works alongside.",
  "openGraph": {
    "title": "Stories of Change — READS",
    "description": "Accounts from the farming families, collectives and villages READS works alongside.",
    "type": "website" as const,
    "url": "/news/stories"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/news/stories"
  }
};

export default function Page() {
  return <View />;
}
