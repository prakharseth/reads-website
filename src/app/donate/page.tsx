import type { Metadata } from "next";
import View from "@/views/donate";

export const metadata: Metadata = {
  "title": "Support READS | Contribute to Community-Led Rural Development",
  "description": "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh.",
  "openGraph": {
    "title": "Support READS | Contribute to Community-Led Rural Development",
    "description": "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh.",
    "type": "website" as const,
    "url": "/donate"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/donate"
  }
};

export default function Page() {
  return <View />;
}
