"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { womenEmpowermentPage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/women-empowerment")({
  head: () => ({ meta: [
    { title: "Women Empowerment — READS | Community & Well-being" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WomenEmpowermentPage,
});

function WomenEmpowermentPage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
