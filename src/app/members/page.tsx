import type { Metadata } from "next";
import View from "@/views/members";

export const metadata: Metadata = {
  "title": "Our Members — READS | Working Committee",
  "description": "READS is guided by its governing body and management team. The organisation's leadership provides institutional direction, oversight and support for programmes implemented with rural communities.",
  "openGraph": {
    "title": "Our Members — READS",
    "description": "READS is guided by its governing body and management team. The organisation's leadership provides institutional direction, oversight and support for programmes implemented with rural communities.",
    "type": "website" as const,
    "url": "/members"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/members"
  }
};

export default function Page() {
  return <View />;
}
