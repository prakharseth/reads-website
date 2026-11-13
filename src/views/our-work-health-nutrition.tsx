"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { healthNutritionPage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/health-nutrition")({
  head: () => ({ meta: [
    { title: "Health & Nutrition — READS | Community & Well-being" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "/our-work/health-nutrition" },
  ], links: [{ rel: "canonical", href: "/our-work/health-nutrition" }] }),
  component: HealthNutritionPage,
});

function HealthNutritionPage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
