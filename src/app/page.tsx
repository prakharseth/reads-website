import type { Metadata } from "next";
import View from "@/views/home";

export const metadata: Metadata = {
  "title": "READS | Rural Development, Sustainable Agriculture & Livelihoods in Chhattisgarh",
  "description": "READS works with rural and tribal communities in Northern Chhattisgarh to strengthen sustainable agriculture, livelihoods, water security and community institutions.",
  "openGraph": {
    "title": "READS | Rural Development, Sustainable Agriculture & Livelihoods in Chhattisgarh",
    "description": "READS works with rural and tribal communities in Northern Chhattisgarh to strengthen sustainable agriculture, livelihoods, water security and community institutions.",
    "type": "website" as const,
    "url": "/"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/"
  }
};

export default function Page() {
  return <View />;
}
