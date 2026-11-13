"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight, Factory, Handshake, Trees, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { Eyebrow, FocusBreadcrumb, PageIntroduction, PillarAside, RelatedFocusAreas, Section } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { agriculturePage as page, stories } from "@/lib/site";

const DESCRIPTION =
  "How READS supports farming communities in Northern Chhattisgarh through Wadi orchards, farmer producer organisations and post-harvest value addition.";

export const Route = createFileRoute("/our-work_/agriculture")({
  head: () => ({
    meta: [
      { title: "Agriculture — READS | Stronger Rural Livelihoods" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Agriculture for Stronger Rural Livelihoods — READS" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/our-work/agriculture" },
    ],
    links: [{ rel: "canonical", href: "/our-work/agriculture" }],
  }),
  component: AgriculturePage,
});

const workIcons: Record<string, LucideIcon> = { orchard: Trees, collective: Handshake, processing: Factory };

const fieldStories = page.approach.storySlugs
  .map((slug) => stories.find((s) => s.slug === slug))
  .filter((s): s is NonNullable<typeof s> => !!s);

function AgriculturePage() {
  const [photoMain, photoA, photoB] = page.focus.photos;

  return (
    <SiteShell>
      <div className="tone-agri">
        <FocusBreadcrumb current="Agriculture" />

        {/* SECTION 01 — Page introduction */}
        <PageIntroduction
          eyebrow={page.eyebrow}
          title={
            <>
              Agriculture for <span className="text-primary">Stronger Rural Livelihoods.</span>
            </>
          }
          intro={page.intro}
          aside={<PillarAside current="Agriculture" />}
        >
          <Button asChild size="lg">
            <a href="#our-focus">
              Our Focus <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#related-areas">Related Areas</a>
          </Button>
        </PageIntroduction>

        {/* SECTION 02 — Our focus */}
        <Section id="our-focus">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <SafeImage
                src={photoMain.src}
                alt={photoMain.alt}
                loading="eager"
                decoding="async"
                className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover shadow-lg bg-muted/30"
              />
              <SafeImage src={photoA.src} alt={photoA.alt} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl object-cover bg-muted/30" />
              <SafeImage src={photoB.src} alt={photoB.alt} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl object-cover bg-muted/30" />
            </div>

            <div className="lg:col-span-7">
              <Eyebrow>Our Focus</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{page.focus.title}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{page.focus.intro}</p>

              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                {page.focus.figures.map((f) => (
                  <div key={f.label} className="rounded-xl border-l-4 border-tone bg-tone-soft px-5 py-4">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="font-display text-3xl font-extrabold text-tone">{f.value}</dd>
                    <dd className="mt-1 text-sm leading-snug text-muted-foreground">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {page.focus.work.map((w) => {
              const Icon = workIcons[w.icon] ?? Trees;
              return (
                <li
                  key={w.t}
                  className="group flex flex-col rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1 hover:border-tone hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-tone-soft text-tone transition-colors group-hover:bg-tone group-hover:text-tone-foreground">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-bold leading-snug">{w.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{w.d}</p>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* SECTION 03 — Our approach */}
        <section id="our-approach" className="scroll-mt-24 bg-tone-soft py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <Eyebrow>Our Approach</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{page.approach.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.approach.intro}</p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-tone">Milestones</h3>
                <ol className="mt-6 space-y-6 border-l-2 border-tone/30 pl-6">
                  {page.approach.milestones.map((m) => (
                    <li key={m.year} className="relative">
                      <span className="absolute -left-[2.05rem] top-1 h-4 w-4 rounded-full border-4 border-tone-soft bg-accent" />
                      <p className="font-display text-2xl font-extrabold text-tone">{m.year}</p>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{m.d}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <ul className="grid gap-5 lg:col-span-7">
                {page.approach.initiatives.map((it) => (
                  <li key={it.t} className="rounded-2xl border-t-4 border-accent bg-card p-7 shadow-sm">
                    <h3 className="text-xl font-bold">{it.t}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{it.d}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-2xl font-extrabold sm:text-3xl">Voices from the Field</h3>
              <Link to="/news/stories" className="inline-flex items-center gap-2 font-display font-bold text-primary">
                All Stories <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {fieldStories.map((s) => (
                <li key={s.slug} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
                  <SafeImage
                    src={`/images/stories/${s.slug}.jpg`}
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover bg-muted/30"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tone">{s.byline}</p>
                    <h4 className="mt-3 text-lg font-bold leading-snug">{s.title}</h4>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                    <Link
                      to="/news/stories/$slug"
                      params={{ slug: s.slug }}
                      className="mt-auto inline-flex items-center gap-2 pt-5 font-display text-sm font-bold text-primary"
                    >
                      Read Full Story <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 04 — Related areas */}
        <RelatedFocusAreas title={page.related.title} areas={page.related.areas} />
      </div>
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
