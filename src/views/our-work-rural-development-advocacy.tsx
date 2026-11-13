"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { ruralDevelopmentAdvocacyPage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/rural-development-advocacy")({
  head: () => ({ meta: [
    { title: "Rural Development & Advocacy — READS | Markets & Governance" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "/our-work/rural-development-advocacy" },
  ], links: [{ rel: "canonical", href: "/our-work/rural-development-advocacy" }] }),
  component: RuralDevelopmentAdvocacyPage,
});

function RuralDevelopmentAdvocacyPage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
