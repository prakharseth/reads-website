import type { Metadata } from "next";
import View from "@/views/our-work-horticulture";

export const metadata: Metadata = {
  "title": "Horticulture — READS | Sustainable Rural Livelihoods",
  "description": "Horticulture is an important part of READS' work with rural and tribal households. Through WADI and related initiatives, farmers are supported to establish fruit orchards and combine perennial crops with suitable intercrops.",
  "openGraph": {
    "title": "Growing Long-Term Livelihoods Through Orchards and Crop Diversity. — READS",
    "description": "Horticulture is an important part of READS' work with rural and tribal households. Through WADI and related initiatives, farmers are supported to establish fruit orchards and combine perennial crops with suitable intercrops.",
    "type": "website" as const
  },
  "twitter": {
    "card": "summary_large_image" as const
  }
};

export default function Page() {
  return <View />;
}
