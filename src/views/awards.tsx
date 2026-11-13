"use client";

import { createFileRoute, Link } from "@/lib/router";
import { Award as AwardIcon, CalendarDays, ArrowRight, MapPin } from "lucide-react";
import { EditorialIntro, IndexAside, Section, SectionHeading } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { awardCoverage, awards } from "@/lib/awards";
import { SafeImage } from "@/components/ui/safe-image";

const DESCRIPTION =
  "Recognition received by READS for its work with rural and tribal communities: the India Pride Award 2025, the Sant Ishwar Vishisht Seva Samman 2023 and a district Prashasti Patra.";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "Awards & Achievements | READS Jashpur" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Awards & Achievements | READS Jashpur" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/awards" },
    ],
    links: [{ rel: "canonical", href: "/awards" }],
  }),
  component: AwardsPage,
});

function AwardsPage() {
  return (
    <SiteShell>
      <EditorialIntro
        eyebrow="Awards & Achievements"
        titleLead="Recognition for"
        titleAccent="Work at the Grassroots."
        intro="Honours received by READS for its work in agriculture, horticulture and service to tribal communities in Northern Chhattisgarh."
        aside={
          <IndexAside
            title="Recognitions"
            items={awards.map((a) => ({ label: a.title, hash: a.slug, note: a.date }))}
          />
        }
      />

      {awards.map((a, i) => (
        <Section key={a.slug} id={a.slug} tinted={i % 2 === 1}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 font-display text-sm font-extrabold text-accent-strong">
                <AwardIcon className="h-4 w-4" aria-hidden /> {a.year}
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{a.title}</h2>
              <p className="mt-2 font-display font-bold text-primary">{a.by}</p>
              <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl border bg-card p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Date
                  </dt>
                  <dd className="mt-1 font-semibold">{a.date}</dd>
                </div>
                <div className="rounded-xl border bg-card p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> Where
                  </dt>
                  <dd className="mt-1 font-semibold">{a.place}</dd>
                </div>
                <div className="rounded-xl border bg-card p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</dt>
                  <dd className="mt-1 font-semibold">{a.category}</dd>
                </div>
              </dl>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{a.d}</p>
              {a.source && (
                <Link
                  to="/news/articles/$slug"
                  params={{ slug: a.source.split("/").pop() ?? "" }}
                  className="mt-6 inline-flex items-center gap-2 font-display font-bold text-primary"
                >
                  Read the full post <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {a.photos.map((ph, k) => (
                <li key={ph.src} className={k === 0 ? "col-span-2" : ""}>
                  <figure>
                    <SafeImage
                      src={ph.src}
                      alt={ph.alt}
                      loading={k === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className={`w-full rounded-2xl bg-card ring-1 ring-border ${ph.contain ? "object-contain p-2" : "object-cover"} ${k === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}
                    />
                    <figcaption className="mt-2 text-xs font-medium text-muted-foreground">{ph.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section id="coverage" tinted={awards.length % 2 === 1}>
        <SectionHeading eyebrow="In the Press" title="Newspaper Coverage." />
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {awardCoverage.map((c) => (
            <li key={c.src}>
              <figure className="overflow-hidden rounded-2xl border bg-card">
                <SafeImage src={c.src} alt={c.alt} loading="lazy" decoding="async" className="w-full object-contain bg-muted/20" />
                <figcaption className="border-t p-4 text-sm font-semibold">{c.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
