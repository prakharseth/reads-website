import type { Metadata } from "next";
import View from "@/views/our-work-agriculture";

export const metadata: Metadata = {
  "title": "Agriculture — READS | Stronger Rural Livelihoods",
  "description": "How READS supports farming communities in Northern Chhattisgarh through Wadi orchards, farmer producer organisations and post-harvest value addition.",
  "openGraph": {
    "title": "Agriculture for Stronger Rural Livelihoods — READS",
    "description": "How READS supports farming communities in Northern Chhattisgarh through Wadi orchards, farmer producer organisations and post-harvest value addition.",
    "type": "website" as const,
    "url": "/our-work/agriculture"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/agriculture"
  }
};

export default function Page() {
  return <View />;
}
