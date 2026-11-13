"use client";

import { createFileRoute } from "@/lib/router";
import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { Eyebrow, FocusBreadcrumb, PageIntroduction, PillarAside, RelatedFocusAreas, Section } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { naturalFarmingPage as page } from "@/lib/site";

const DESCRIPTION =
  "How READS supports farmers in Northern Chhattisgarh to explore natural farming practices, including NABARD JIVA in Shankargarh-II, with locally made bio-inputs.";

export const Route = createFileRoute("/our-work_/natural-farming")({
  head: () => ({
    meta: [
      { title: "Natural Farming — READS | A Sustainable Path Forward" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Natural Farming. A Sustainable Path Forward. — READS" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/our-work/natural-farming" },
    ],
    links: [{ rel: "canonical", href: "/our-work/natural-farming" }],
  }),
  component: NaturalFarmingPage,
});

function NaturalFarmingPage() {
  const { focus, work } = page;

  return (
    <SiteShell>
      <div className="tone-agri">
        <FocusBreadcrumb current="Natural Farming" />

        {/* SECTION 01 — Page introduction */}
        <PageIntroduction
          eyebrow={page.eyebrow}
          title={
            <>
              Natural Farming. <span className="text-primary">A Sustainable Path Forward.</span>
            </>
          }
          intro={page.intro}
          aside={<PillarAside current="Natural Farming" />}
        >
          <Button asChild size="lg">
            <a href="#our-focus">
              Our Focus <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#our-work">Our Work</a>
          </Button>
        </PageIntroduction>

        {/* SECTION 02 — Our focus */}
        <Section id="our-focus">
          <div className="max-w-3xl">
            <Eyebrow>Our Focus</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{focus.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{focus.intro}</p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <article className="lg:col-span-7">
              <h3 className="text-2xl font-bold">{focus.overviewTitle}</h3>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
                {focus.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </article>

            <aside className="flex flex-col gap-6 rounded-2xl border bg-card p-7 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tone">In Partnership With</p>
              <SafeImage src={focus.partner.logo} alt={focus.partner.name} fallbackSrc="/images/partners/nabard.png" className="h-16 w-auto self-start object-contain" />
              <div>
                <p className="font-display text-xl font-extrabold">{focus.partner.name}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{focus.partner.d}</p>
              </div>
            </aside>
          </div>

          <div className="mt-14 rounded-3xl bg-tone-soft p-7 sm:p-10">
            <h3 className="flex items-center gap-3 text-xl font-bold sm:text-2xl">
              <Leaf className="h-6 w-6 text-tone" aria-hidden />
              {focus.practicesTitle}
            </h3>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2">
              {focus.practices.map((pr, i) => (
                <li key={pr} className="flex gap-4 rounded-xl bg-card p-5">
                  <span className="font-display text-2xl font-extrabold leading-none text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{pr}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* SECTION 03 — Our work */}
        <section id="our-work" className="hero-rings scroll-mt-24 py-20 text-hero-foreground">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <Eyebrow light>Our Work</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{work.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-hero-muted">{work.intro}</p>
            </div>

            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {work.items.map((it) => (
                <li key={it.t} className="flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground">
                  <SafeImage src={it.photo} alt={it.photoAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover bg-muted/30" />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="self-start rounded-full bg-tone-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-tone">
                      {it.tag}
                    </span>
                    <h3 className="mt-4 text-lg font-bold leading-snug">{it.t}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{it.d}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid overflow-hidden rounded-2xl bg-card text-card-foreground md:grid-cols-2">
              <SafeImage
                src={work.training.photo}
                alt={work.training.photoAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] h-full w-full object-cover bg-muted/30 md:aspect-auto"
              />
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground">
                  Training
                </span>
                <h3 className="mt-4 text-2xl font-bold">{work.training.t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{work.training.d}</p>
              </div>
            </div>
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
