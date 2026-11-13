import type { Metadata } from "next";
import View from "@/views/news";

export const metadata: Metadata = {
  "title": "News & Events — READS | Updates, Activities and Stories",
  "description": "News and events, project reports, field activities and stories from the communities READS works alongside.",
  "openGraph": {
    "title": "News & Events — READS",
    "description": "News and events, project reports, field activities and stories from the communities READS works alongside.",
    "type": "website" as const,
    "url": "/news"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/news"
  }
};

export default function Page() {
  return <View />;
}
