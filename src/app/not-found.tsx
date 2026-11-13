import type { Metadata } from "next";
import NotFoundView from "@/views/not-found";

export const metadata: Metadata = { title: "Page not found — READS", robots: { index: false } };

export default function NotFound() {
  return <NotFoundView />;
}
