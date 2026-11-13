import type { Metadata } from "next";
import View from "@/views/our-work-institution-building";

export const metadata: Metadata = {
  "title": "Institution Building — READS | Markets & Governance",
  "description": "Strong local institutions help communities plan, manage and sustain development activities. READS supports groups and institutions through training, governance processes, record-keeping, financial literacy, participation and linkages with public and development programmes.",
  "openGraph": {
    "title": "Strengthening Community Organisations for Local Action. — READS",
    "description": "Strong local institutions help communities plan, manage and sustain development activities. READS supports groups and institutions through training, governance processes, record-keeping, financial literacy, participation and linkages with public and development programmes.",
    "type": "website" as const,
    "url": "/our-work/institution-building"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/institution-building"
  }
};

export default function Page() {
  return <View />;
}
