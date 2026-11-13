import type { Metadata } from "next";
import View from "@/views/our-work-fpo-market-linkages";

export const metadata: Metadata = {
  "title": "FPO & Market Linkages — READS | Markets & Governance",
  "description": "READS supports farmer collectives and producer organisations to strengthen aggregation, enterprise management and market access. Activities may include governance support, business planning, input and output aggregation, value addition, buyer engagement and market information.",
  "openGraph": {
    "title": "Connecting Farmers With Collective Enterprise and Markets. — READS",
    "description": "READS supports farmer collectives and producer organisations to strengthen aggregation, enterprise management and market access. Activities may include governance support, business planning, input and output aggregation, value addition, buyer engagement and market information.",
    "type": "website" as const,
    "url": "/our-work/fpo-market-linkages"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/our-work/fpo-market-linkages"
  }
};

export default function Page() {
  return <View />;
}
