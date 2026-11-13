"use client";

import { createFileRoute } from "@/lib/router";
import { FocusDetail } from "@/components/layout/FocusDetail";
import { fpoMarketLinkagesPage as page } from "@/lib/site";

export const Route = createFileRoute("/our-work_/fpo-market-linkages")({
  head: () => ({ meta: [
    { title: "FPO & Market Linkages — READS | Markets & Governance" },
    { name: "description", content: page.intro },
    { property: "og:title", content: `${page.title} — READS` },
    { property: "og:description", content: page.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "/our-work/fpo-market-linkages" },
  ], links: [{ rel: "canonical", href: "/our-work/fpo-market-linkages" }] }),
  component: FpoMarketLinkagesPage,
});

function FpoMarketLinkagesPage() { return <FocusDetail page={page} />; }

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
