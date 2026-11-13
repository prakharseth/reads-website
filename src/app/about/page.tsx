import type { Metadata } from "next";
import View from "@/views/about";

export const metadata: Metadata = {
  "title": "About Us — READS | Rural Education and Development Society",
  "description": "Learn about READS, its work across Northern Chhattisgarh, and its mission to promote sustainable development through community empowerment and collective action.",
  "openGraph": {
    "title": "About Us — READS",
    "description": "READS, a registered NGO under the Chhattisgarh Societies Act, has been dedicated to uplifting communities across Northern Chhattisgarh for over a decade.",
    "type": "website" as const,
    "url": "/about"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/about"
  }
};

export default function Page() {
  return <View />;
}
