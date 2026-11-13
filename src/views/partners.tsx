"use client";

import { createFileRoute } from "@/lib/router";
import { CtaBand, PageIntroduction, Section, SectionNav } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { aboutPageLinks, partners } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Institutional Partners — READS" },
      {
        name: "description",
        content:
          "READS collaborates with leading national agencies, academic institutions, and government bodies to bring knowledge and resources to rural families.",
      },
      { property: "og:title", content: "Institutional Partners — READS" },
      {
        property: "og:description",
        content: "Explore the institutions and development partners that have supported READS programmes in agriculture, water conservation, livelihoods and community development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/partners" },
    ],
    links: [{ rel: "canonical", href: "/partners" }],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <SiteShell>
      <PageIntroduction
        compact
        eyebrow="Our Partners"
        title="Strong partnerships. Shared purpose."
        intro="National agencies, academic institutions and government bodies working with READS for rural families."
      />

      <SectionNav items={aboutPageLinks} label="About Us sections" />

      <Section className="pt-12! sm:pt-14!">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <li key={p.n} className="flex flex-col items-center rounded-2xl border bg-card p-8 text-center transition-shadow hover:shadow-md">
              <div className="flex h-20 items-center justify-center">
                <SafeImage src={p.logo} alt={`${p.n} logo`} fallbackSrc="/images/partners/nabard.png" className="max-h-20 w-auto max-w-full object-contain" loading="lazy" decoding="async" />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
