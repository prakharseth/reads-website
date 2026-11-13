"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { institutionBuildingPage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/institution-building")({
  head: () => ({ meta: [
    { title: "Institution Building — READS | Markets & Governance" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "/our-work/institution-building" },
  ], links: [{ rel: "canonical", href: "/our-work/institution-building" }] }),
  component: InstitutionBuildingPage,
});

function InstitutionBuildingPage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
