"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight } from "lucide-react";
import { EditorialIntro, Eyebrow, SectionHeading, SectionNav } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { SafeImage } from "@/components/ui/safe-image";
import {
  focusAreaPaths,
  focusAreas,
  initiatives,
  keyInitiativesPage,
  keyInitiativesSections,
  ourWorkPage,
  pillars,
} from "@/lib/site";
import { useActiveSection } from "@/hooks/use-active-section";

const INTRO = ourWorkPage.intro;
const pathFor = (slug: string) => focusAreaPaths[slug as keyof typeof focusAreaPaths];

/** Module-level so the section observer is built once. */
const sectionIds = [...pillars.map((p) => p.slug), "initiatives", "reach"];
const sectionNavItems = [
  ...pillars.map((p) => ({ label: p.t, hash: p.slug })),
  { label: "Key Initiatives", hash: "initiatives" },
  { label: "Reach & Outcomes", hash: "reach" },
];

export const Route = createFileRoute("/our-work")({
  head: () => ({
    meta: [
      { title: "Our Work — READS | Four Pillars and Key Initiatives" },
      { name: "description", content: INTRO },
      { property: "og:title", content: "Our Work — READS" },
      {
        property: "og:description",
        content:
          "Four pillars, eleven focus areas and the key initiatives READS runs with tribal and farming communities in Northern Chhattisgarh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/our-work" },
    ],
    links: [{ rel: "canonical", href: "/our-work" }],
  }),
  component: OurWorkPage,
});

function OurWorkPage() {
  const active = useActiveSection(sectionIds);
  const { communities, outcomes } = keyInitiativesSections;

  return (
    <SiteShell>
      {/* 01 — PAGE INTRODUCTION */}
      <EditorialIntro
        eyebrow={ourWorkPage.eyebrow}
        titleLead={ourWorkPage.titleLead}
        titleAccent={ourWorkPage.titleAccent}
        intro={INTRO}
      />

      <SectionNav items={sectionNavItems} activeHash={active} label="Our Work sections" />

      {/* 02–05 — THE FOUR PILLARS (Pillar I on a plain background so it stands apart from the tinted page top) */}
      {pillars.map((p, i) => {
        const areas = focusAreas.filter((f) => f.pillar === i + 1);
        const flip = i % 2 === 1;
        return (
          <section
            key={p.slug}
            id={p.slug}
            aria-labelledby={`${p.slug}-title`}
            className={`scroll-mt-32 py-16 sm:py-20 ${flip ? "bg-secondary" : ""}`}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16">
              <figure className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                <SafeImage
                  src={p.photo}
                  alt={p.photoAlt}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover bg-muted/30"
                />
              </figure>

              <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                <Eyebrow>Pillar {p.roman}</Eyebrow>
                <h2 id={`${p.slug}-title`} className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  {p.t}
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{p.focus}</p>

                <ol className={`mt-8 grid gap-4 ${areas.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                  {areas.map((f) => {
                    const page = pathFor(f.slug);
                    return (
                      <li
                        key={f.slug}
                        className="group relative flex flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md"
                      >
                        <span className="font-display text-sm font-extrabold text-accent">{f.n}</span>
                        <h3 className="mt-3 flex-1 font-display text-base font-bold leading-snug sm:text-lg">
                          {page ? (
                            <Link to={page} className="after:absolute after:inset-0">
                              {f.t}
                            </Link>
                          ) : (
                            f.t
                          )}
                        </h3>
                        {page && (
                          <span className="mt-4 flex items-center justify-between border-t pt-3 text-sm font-semibold text-primary">
                            Explore
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        );
      })}

      {/* 06 — KEY INITIATIVES */}
      <section id="initiatives" aria-labelledby="initiatives-title" className="scroll-mt-32 border-t py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <Eyebrow>Key Initiatives</Eyebrow>
            <h2 id="initiatives-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
              {keyInitiativesPage.featured.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{keyInitiativesPage.featured.intro}</p>
          </div>

          <ol className="mt-12 grid gap-x-12 lg:grid-cols-2">
            {initiatives.map((it, i) => (
              <li key={it.t} className="group relative flex gap-5 border-t py-7">
                <SafeImage
                  src={it.photo}
                  alt={it.photoAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-28 shrink-0 rounded-xl object-cover bg-muted/30 sm:h-28 sm:w-36"
                />
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-display text-sm font-extrabold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-border">
                      {it.area}
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug">
                    <Link
                      to={pathFor(it.areaSlug)}
                      className="after:absolute after:inset-0 group-hover:text-primary"
                    >
                      {it.t}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 — REACH & OUTCOMES */}
      <section id="reach" aria-labelledby="reach-title" className="scroll-mt-32 border-t bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow={ourWorkPage.reach.eyebrow} title={ourWorkPage.reach.title} />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 id="reach-title" className="font-display text-xl font-extrabold">{communities.title}</h3>
              <p className="mt-2 text-muted-foreground">{communities.intro}</p>
              <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {communities.places.map((place) => (
                  <div key={place.t} className="border-l-2 border-accent/60 pl-5">
                    <dt className="font-display text-2xl font-extrabold text-primary">{place.t}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{place.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold">{outcomes.title}</h3>
              <p className="mt-2 text-muted-foreground">{outcomes.intro}</p>
              <ol className="mt-6 divide-y border-y">
                {outcomes.items.map((item) => (
                  <li key={item.t} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-6">
                    <span className="font-display text-lg font-extrabold text-primary">{item.t}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{item.d}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
