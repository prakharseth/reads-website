import type { Metadata } from "next";
import View from "@/views/our-work-climate-resilience";

export const metadata: Metadata = {
  "title": "Climate Resilience — READS | Water & Climate Ecology",
  "description": "READS promotes practices that can help rural households manage climate-related risks. Depending on the project, this may include crop diversification, improved water management, soil-health practices, horticulture, mixed farming and local preparedness.",
  "openGraph": {
    "title": "Helping Rural Households Adapt to Changing Conditions. — READS",
    "description": "READS promotes practices that can help rural households manage climate-related risks. Depending on the project, this may include crop diversification, improved water management, soil-health practices, horticulture, mixed farming and local preparedness.",
    "type": "website" as const
  },
  "twitter": {
    "card": "summary_large_image" as const
  }
};

export default function Page() {
  return <View />;
}
