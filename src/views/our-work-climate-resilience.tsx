"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { climateResiliencePage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/climate-resilience")({
  head: () => ({ meta: [
    { title: "Climate Resilience — READS | Water & Climate Ecology" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ClimateResiliencePage,
});

function ClimateResiliencePage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
