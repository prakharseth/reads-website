import type { Metadata } from "next";
import View from "@/views/our-work-water-soil-conservation";

export const metadata: Metadata = {
  "title": "Water & Soil Conservation — READS | Sustaining Communities",
  "description": "READS works with communities to improve the management of soil and water resources. Watershed activities may include field-level planning, water harvesting, drainage-line treatment, farm ponds, check dams, contour measures and soil conservation structures.",
  "openGraph": {
    "title": "Restoring Natural Resources and Strengthening Water Security. — READS",
    "description": "READS works with communities to improve the management of soil and water resources. Watershed activities may include field-level planning, water harvesting, drainage-line treatment, farm ponds, check dams, contour measures and soil conservation structures.",
    "type": "website" as const
  },
  "twitter": {
    "card": "summary_large_image" as const
  }
};

export default function Page() {
  return <View />;
}
