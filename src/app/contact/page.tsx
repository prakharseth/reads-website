import type { Metadata } from "next";
import View from "@/views/contact";

export const metadata: Metadata = {
  "title": "Contact Us — READS, Jashpur",
  "description": "Have a question, want to know more about our work or explore opportunities to collaborate? Get in touch with READS in Jashpur, Chhattisgarh.",
  "openGraph": {
    "title": "Contact Us — READS, Jashpur",
    "description": "Tiwari Colony, Darbari Toli, Block & District Jashpur, Chhattisgarh. +91-9406125101.",
    "type": "website" as const,
    "url": "/contact"
  },
  "twitter": {
    "card": "summary_large_image" as const
  },
  "alternates": {
    "canonical": "/contact"
  }
};

export default function Page() {
  return <View />;
}
