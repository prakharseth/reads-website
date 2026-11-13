"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight, Eye, Target } from "lucide-react";
import { EditorialIntro, Eyebrow, SectionHeading, SectionNav } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { MemberCard } from "@/components/layout/Members";
import { aboutPage, aboutSections, committee, partners, stats, timeline } from "@/lib/site";
import { useActiveSection } from "@/hooks/use-active-section";

/** Module-level so the section observer is built once. */
// Members, Milestones and Partners are listed too so no other item stays lit while they are read.
const sectionIds = ["who-we-are", "members", "vision-mission", "milestones", "partners"];

/** The three office-bearers shown on About Us; everyone else is on the Our Members page. */
const leaders = committee.slice(0, 3);

/** Each committee group with how many people sit in it, in the order they first appear. */
const memberGroups = Array.from(new Set(committee.map((m) => m.group))).map((group) => ({
  group,
  count: committee.filter((m) => m.group === group).length,
}));

/** Every About Us section shares this frame; alternating tones keep each one visibly separate. */
const sectionFrame = "scroll-mt-32 border-t py-20 sm:py-24";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — READS | Rural Education and Development Society" },
      { name: "description", content: "Learn about READS, its work across Northern Chhattisgarh, and its mission to promote sustainable development through community empowerment and collective action." },
      { property: "og:title", content: "About Us — READS" },
      { property: "og:description", content: aboutPage.introduction.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const active = useActiveSection(sectionIds);

  return (
    <SiteShell>
      {/* 01 — PAGE INTRODUCTION (no large photograph at the top) */}
      <EditorialIntro
        eyebrow={aboutPage.introduction.eyebrow}
        titleLead={aboutPage.introduction.titleLead}
        titleAccent={aboutPage.introduction.titleAccent}
        intro={aboutPage.introduction.intro}
      />

      <SectionNav items={aboutSections} activeHash={active} label="About Us sections" />

      {/* 02 — WHO WE ARE */}
      <section id="who-we-are" aria-labelledby="who-we-are-title" className="scroll-mt-32 bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div className="max-w-2xl">
              <Eyebrow>{aboutPage.identity.eyebrow}</Eyebrow>
              <h2 id="who-we-are-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {aboutPage.identity.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{aboutPage.identity.intro}</p>
              {aboutPage.identity.more.map((para) => (
                <p key={para.slice(0, 32)} className="mt-4 leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {aboutPage.identity.photos.map((photo, i) => (
                <li key={photo.src} className={i === 0 ? "col-span-2" : ""}>
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className={`w-full rounded-2xl object-cover ring-1 ring-border bg-muted/30 ${
                      i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Headline Impact Statistics */}
          <div className="mt-16 border-t pt-12">
            <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border bg-card p-6 shadow-sm">
                  <dd className="font-display text-3xl font-extrabold tabular-nums text-primary sm:text-4xl">
                    {s.value}
                  </dd>
                  <dt className="mt-2 text-sm font-semibold leading-snug text-muted-foreground">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

        </div>
      </section>

      {/* 03 — OUR MEMBERS (straight after Who We Are; everyone is on the dedicated page) */}
      <section id="members" aria-labelledby="members-title" className={`${sectionFrame} bg-secondary`}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>{aboutPage.members.eyebrow}</Eyebrow>
              <h2 id="members-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {aboutPage.members.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{aboutPage.members.intro}</p>
            </div>
            <Button asChild size="lg" className="h-12 font-display font-bold">
              <Link to={aboutPage.members.to}>
                {aboutPage.members.allCta} ({committee.length}) <ArrowRight />
              </Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {memberGroups.map((g) => (
              <li key={g.group} className="rounded-full border bg-card px-4 py-2 text-sm">
                <span className="font-display font-bold">{g.group}</span>
                <span className="ml-2 font-semibold text-primary">
                  {g.count} {g.count === 1 ? "member" : "members"}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {aboutPage.members.leadersTitle}
          </p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {leaders.map((m) => (
              <li key={m.name} className="[&>div]:h-full">
                <MemberCard member={m} compact />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — VISION & MISSION: two equal statements on the dark brand band */}
      <section
        id="vision-mission"
        aria-labelledby="vision-mission-title"
        className="scroll-mt-32 bg-hero py-20 text-hero-foreground sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow light>{aboutPage.vision.eyebrow}</Eyebrow>
            <h2 id="vision-mission-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
              {aboutPage.vision.title}
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {[
              { label: "Our Vision", text: aboutPage.vision.vision, Icon: Eye },
              { label: "Our Mission", text: aboutPage.vision.mission, Icon: Target },
            ].map(({ label, text, Icon }) => (
              <article key={label} className="rounded-2xl border border-hero-foreground/10 p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/50 text-accent">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-lg font-bold">{label}</h3>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-hero-foreground/85 sm:text-xl">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — MILESTONES */}
      <section id="milestones" aria-labelledby="milestones-title" className={`${sectionFrame} bg-secondary`}>
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Selected Programme Milestones" title="Documented Programme Milestones." />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t) => (
              <li key={t.year} className="rounded-2xl border bg-card p-6 shadow-sm">
                <p className="inline-flex rounded-full bg-accent-soft px-3.5 py-1 font-display text-sm font-extrabold text-accent-strong">
                  {t.year}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{t.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 — OUR PARTNERS */}
      <section id="partners" aria-labelledby="partners-title" className={`${sectionFrame} bg-background`}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>{aboutPage.partners.eyebrow}</Eyebrow>
              <h2 id="partners-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {aboutPage.partners.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{aboutPage.partners.intro}</p>
            </div>
            <Button asChild variant="outline" size="lg" className="h-12 font-display font-bold">
              <Link to={aboutPage.partners.to}>
                {aboutPage.partners.cta} <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li
                key={p.n}
                className="flex min-h-32 flex-col items-center justify-center rounded-2xl border bg-card px-4 py-6 text-center"
              >
                <SafeImage src={p.logo} alt={`${p.n} logo`} fallbackSrc="/images/partners/nabard.png" loading="lazy" decoding="async" className="max-h-20 w-auto max-w-full object-contain" />
              </li>
            ))}
          </ul>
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
