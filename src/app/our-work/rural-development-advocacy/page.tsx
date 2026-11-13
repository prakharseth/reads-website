import type { Metadata } from "next";
import View from "@/views/our-work-rural-development-advocacy";

export const metadata: Metadata = {
  "title": "Rural Development & Advocacy — READS | Markets & Governance",
  "description": "READS works with rural communities and local stakeholders to identify development priorities and strengthen access to relevant schemes, services and institutions. This work may include awareness, community planning, convergence, stakeholder dialogue and documentation of local issues.",
  "openGraph": {
    "title": "Bringing Community Priorities Into Local Development Processes. — READS",
    "description": "READS works with rural communities and local stakeholders to identify development priorities and strengthen access to relevant schemes, services and institutions. This work may include awareness, community planning, convergence, stakeholder dialogue and documentation of local issues.",
    "type": "website" as const,
    "url": "/our-work/rural-development-advocacy"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/rural-development-advocacy"
  }
};

export default function Page() {
  return <View />;
}
