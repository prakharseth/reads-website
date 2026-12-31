"use client";

import { createFileRoute } from "@/lib/router";
import { CircleCheck, ShieldCheck, Users } from "lucide-react";
import { DonationForm } from "@/components/layout/DonationForm";
import { PageIntroduction, Section, SectionHeading } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { donatePurposes, org } from "@/lib/site";

const assurances = [
  {
    icon: ShieldCheck,
    t: "100% Direct to READS",
    d: "Funds transfer directly into READS' official Punjab National Bank account via verified UPI. Zero intermediary cuts.",
  },
  {
    icon: CircleCheck,
    t: "Verified Email Receipts",
    d: "Share your payment UTR / reference number to receive an official organisational donation receipt by email.",
  },
  {
    icon: Users,
    t: "Accountable Grassroots Action",
    d: `Registered under the Chhattisgarh Societies Registration Act, serving smallholder and tribal families since ${org.since}.`,
  },
];

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Support READS | Contribute to Community-Led Rural Development" },
      { name: "description", content: "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh." },
      { property: "og:title", content: "Support READS | Contribute to Community-Led Rural Development" },
      { property: "og:description", content: "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donate" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

function DonatePage() {
  return (
    <SiteShell>
      <PageIntroduction
        compact
        eyebrow="Support READS"
        title="Support Community-Led Rural Development"
        intro="Your contribution directly strengthens grassroots initiatives in sustainable agriculture, water security, women's collectives and rural livelihoods across Northern Chhattisgarh."
      />

      <section id="donation-form" aria-label="Make a donation" className="scroll-mt-24 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <DonationForm />
        </div>
      </section>

      <Section tinted className="border-t">
        <SectionHeading
          eyebrow="Where Your Support Goes"
          title="Empowering Communities Across Four Focus Pillars"
          intro="Every rupee received directly funds community-approved interventions, technical guidance and field initiatives across 505 villages."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {donatePurposes.map((p) => (
            <article key={p.id} className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {p.pillar}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug">{p.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-1.5 border-t pt-4">
                {p.focus.map((f) => (
                  <li key={f} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium">
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 rounded-3xl border bg-card p-8 shadow-sm sm:p-12 md:grid-cols-3">
          {assurances.map((a) => (
            <div key={a.t} className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-primary">
                <a.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-base font-bold">{a.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
