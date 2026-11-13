"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight, Droplets, Handshake, MapPin, Pause, Play, Sprout, Users } from "lucide-react";
import { SupportSection } from "@/components/layout/Donate";
import { CtaBand, Eyebrow, Section } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { formatPostDate, newsPosts } from "@/lib/reads-posts";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import {
  B,
  approachThemes,
  focusAreaPaths,
  focusAreas,
  homePage as page,
  impactSupportLine,
  org,
  partners,
  pillars,
  stats,
  stories,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "READS | Rural Development, Sustainable Agriculture & Livelihoods in Chhattisgarh" },
      {
        name: "description",
        content:
          "READS works with rural and tribal communities in Northern Chhattisgarh to strengthen sustainable agriculture, livelihoods, water security and community institutions.",
      },
      { property: "og:title", content: "READS | Rural Development, Sustainable Agriculture & Livelihoods in Chhattisgarh" },
      {
        property: "og:description",
        content:
          "READS works with rural and tribal communities in Northern Chhattisgarh to strengthen sustainable agriculture, livelihoods, water security and community institutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const slides = page.hero.slides;
const newsList = newsPosts.slice(0, 4).map((p) => ({
  t: p.title,
  tag: formatPostDate(p.date),
  d: p.summary,
  photo: p.photo ?? "/images/hero/hero-slide-5-community.jpg",
  photoAlt: p.title,
  href: p.href,
  slug: p.slug,
}));
const lead = newsList[0];
if (!lead) throw new Error("READS news content is missing");
const news = [lead, ...newsList.slice(1)] as [typeof lead, ...typeof newsList];
const SLIDE_MS = 6000;
const pathFor = (slug: string) => focusAreaPaths[slug as keyof typeof focusAreaPaths];

const logoPartners = partners;

// Top stories for the home page showcase.
const featuredStories = stories.slice(0, 3);

/** Eyebrow + title on the left, a short note or link on the right — same header as News & Events. */
function SectionHeader({ eyebrow, title, aside }: { eyebrow: string; title: string; aside?: ReactNode }) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </div>
      {aside}
    </div>
  );
}

function AsideLink({ to, children }: { to: "/our-work" | "/news" | "/news/stories"; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 font-display font-bold text-primary">
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [paused, i]);

  const current = slides[i] ?? slides[0];

  return (
      <section className="home-hero relative isolate overflow-hidden bg-hero text-hero-foreground">
        {/* Photo slideshow: full-bleed on wide screens; a see-through gradient shades only the text side */}
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10] md:absolute md:inset-0 md:aspect-auto">
          <div className="absolute inset-0 overflow-hidden">
            {slides.map((s, idx) => (
              <SafeImage
                key={s.img}
                src={`${B}${s.img}`}
                alt={idx === i ? s.alt : ""}
                aria-hidden={idx !== i}
                style={slidePosition(s)}
                className={`home-hero-image hero-slide-img absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
                  idx === i ? "hero-zoom opacity-100" : "opacity-0"
                }`}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            ))}
          </div>
          <div className="hero-scrim pointer-events-none absolute inset-0 hidden md:block" aria-hidden />
          {/* Small caption chip so the photo itself stays clear */}
          <p
            className="absolute bottom-4 right-4 max-w-[80%] truncate rounded-full bg-hero/75 px-3.5 py-1.5 text-xs font-semibold text-hero-foreground backdrop-blur-md sm:text-sm md:bottom-5 md:right-5"
            aria-live="polite"
          >
            {current?.cap}
          </p>
        </div>

        {/* Who we are and what we do */}
        <div className="relative mx-auto flex max-w-7xl items-center px-6 py-10 sm:py-12 md:min-h-[min(32rem,calc(100svh-4.5rem))] lg:min-h-[clamp(36rem,calc(100svh-9rem),min(56rem,48vw))] lg:py-14">
          <div className="hero-rise max-w-xl md:max-w-[46%] lg:max-w-[30rem] xl:max-w-[34rem] min-[1800px]:max-w-[42rem]">
            <p className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/20 bg-hero-foreground/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-hero-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden /> {page.hero.badge}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-[2.5rem] lg:text-5xl xl:text-[3.5rem] min-[1800px]:text-[3.75rem]">
              <span className="block">{page.hero.titleLead}</span>
              <span className="block text-accent">{page.hero.titleAccent}</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-hero-muted md:text-base lg:text-lg min-[1800px]:max-w-[34rem] min-[1800px]:text-xl">
              <strong className="font-semibold text-hero-foreground">{page.hero.introLead}</strong> {page.hero.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 w-full bg-accent px-7 font-display text-base font-bold text-accent-foreground shadow-lg hover:bg-accent/90 sm:w-auto"
              >
                <Link to="/our-work">
                  Explore Our Work <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 w-full border-hero-foreground/40 bg-transparent px-7 font-display text-base font-bold text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground sm:w-auto"
              >
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>

            {/* Slideshow controls, kept off the photo */}
            <div className="mt-8 flex items-center gap-4">
              <span className="font-display text-sm font-extrabold tabular-nums text-hero-foreground">
                {String(i + 1).padStart(2, "0")}
                <span className="text-hero-muted"> / {String(slides.length).padStart(2, "0")}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.img}
                    type="button"
                    onClick={() => setI(idx)}
                    aria-label={`Show photo ${idx + 1}: ${s.cap}`}
                    aria-current={idx === i}
                    className="py-3"
                  >
                    <span className="relative block h-1 w-6 overflow-hidden rounded-full bg-hero-foreground/25 sm:w-9">
                      {idx === i && (
                        <span
                          key={`${i}-${paused}`}
                          className={`absolute inset-y-0 left-0 rounded-full bg-accent ${paused ? "w-full" : "hero-progress"}`}
                          style={{ animationDuration: `${SLIDE_MS}ms` }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                title={paused ? "Play slideshow" : "Pause slideshow"}
                className="h-9 w-9 rounded-full border border-hero-foreground/25 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              >
                {paused ? <Play /> : <Pause />}
              </Button>
            </div>
          </div>
        </div>
      </section>
  );
}

/** Per-slide photo framing: `pos` on small screens, `posWide` once the photo spans the full hero. */
function slidePosition(s: (typeof slides)[number]) {
  const style: Record<string, string> = {};
  if ("pos" in s) style["--hero-pos"] = s.pos;
  if ("posWide" in s) style["--hero-pos-wide"] = s.posWide;
  return style;
}

const approachIcons = [Users, Sprout, Droplets, Handshake];

/** Our Impact: a short banner of the four headline figures, bridging the hero and the next section. */
function Impact() {
  return (
    <section id="our-impact" aria-labelledby="our-impact-title" className="impact-bridge relative scroll-mt-24 px-6">
      <div
        data-reveal
        className="impact-banner relative mx-auto grid max-w-7xl overflow-hidden rounded-2xl border bg-card lg:grid-cols-[20rem_1fr]"
      >
        <div className="flex flex-col justify-center border-b px-6 py-6 sm:px-8 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{page.impact.eyebrow}</p>
          <h2 id="our-impact-title" className="mt-2 text-balance font-display text-xl font-extrabold leading-snug sm:text-2xl lg:text-xl">
            {page.impact.titleLead} <span className="text-accent-strong lg:block">{page.impact.titleAccent}</span>
          </h2>
        </div>
        <dl data-reveal-stagger className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className={`flex flex-col justify-start px-5 py-6 sm:px-8 lg:justify-center ${idx % 2 === 1 ? "border-l" : ""} ${
                idx > 1 ? "border-t lg:border-t-0" : ""
              } ${idx === 2 ? "lg:border-l" : ""}`}
            >
              <dd
                data-count={Number(s.value.replace(/\D/g, ""))}
                className="font-display text-3xl font-extrabold tabular-nums text-primary sm:text-4xl"
              >
                {s.value}
              </dd>
              <dt className="mt-1.5 text-sm font-semibold leading-snug text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <p data-reveal className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium text-muted-foreground">
        {impactSupportLine}
      </p>
    </section>
  );
}

/** Get to Know READS: who we are, then the four parts of our approach as full cards. */
function About() {
  return (
    <Section id="who-we-are" tinted className="pt-16 sm:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative pb-6 pr-4 sm:pb-8 sm:pr-8">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl">
            <SafeImage
              data-parallax="6"
              src={`${B}${page.about.image}`}
              alt={page.about.imageAlt}
              className="h-full w-full scale-[1.15] object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="absolute bottom-0 right-0 flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-lg">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <MapPin className="h-4 w-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-extrabold text-foreground">{org.name}</span>
              <span className="block text-xs font-medium text-muted-foreground">{org.region}</span>
            </span>
          </div>
        </div>
        <div data-reveal="0.15">
          <Eyebrow>{page.about.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">{page.about.title}</h2>
          <span aria-hidden className="mt-6 block h-1 w-14 rounded-full bg-accent" />
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{page.about.intro}</p>
          <Button asChild size="lg" className="mt-8 h-12 px-7 font-display font-bold">
            <Link to="/about">
              About READS <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-20 border-t pt-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{page.about.approachTitle}</Eyebrow>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">How we work with communities</h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{page.about.approachLead}</p>
          </div>
        </div>
        <ol data-reveal-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {approachThemes.map((t, idx) => {
            const Icon = approachIcons[idx % approachIcons.length] ?? Users;
            return (
              <li key={t.t} className="approach-card relative flex flex-col rounded-2xl border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-primary/25">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="mt-6 font-display text-lg font-bold leading-snug">{t.t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.d}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

/** The four pillars: clear photo on top, title, purpose and focus-area links below. */
function Pillars() {
  return (
    <Section id="what-we-do">
      <SectionHeader
        eyebrow={page.focus.eyebrow}
        title={page.focus.title}
        aside={<AsideLink to="/our-work">All Areas of Focus</AsideLink>}
      />
      <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">{page.focus.note}</p>
      <div data-reveal-stagger className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map((p, pi) => (
          <article
            key={p.slug}
            className={`${p.tone} pillar-card group flex flex-col overflow-hidden rounded-2xl border border-t-4 border-t-tone bg-card`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted/30">
              <SafeImage
                src={`${B}${p.photo}`}
                alt={p.photoAlt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
                decoding="async"
              />
              <span className="absolute left-4 top-4 rounded-md bg-tone px-2.5 py-1 font-display text-sm font-extrabold text-tone-foreground shadow-md">
                {p.n}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold leading-snug">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              <ul className="mt-auto flex flex-wrap gap-2 border-t pt-4">
                {focusAreas
                  .filter((f) => f.pillar === pi + 1)
                  .map((f) => (
                    <li key={f.slug}>
                      <Link
                        to={pathFor(f.slug)}
                        className="inline-block rounded-full bg-tone-soft px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-tone hover:text-tone-foreground"
                      >
                        {f.t}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Index() {
  const motionRoot = useRef<HTMLDivElement>(null);
  useScrollMotion(motionRoot);
  return (
    <SiteShell>
      <div ref={motionRoot}>
      {/* 01 — PHOTO STAGE */}
      <Hero />

      {/* 02 — HEADLINE */}

      {/* 03 — OUR IMPACT */}
      <Impact />

      {/* 04 — GET TO KNOW READS + APPROACH */}
      <About />

      {/* 05 — FOUR PILLARS */}
      <Pillars />

      {/* 06 — STORIES OF CHANGE */}
      <Section id="stories" tinted>
        <SectionHeader
          eyebrow={page.stories.eyebrow}
          title={page.stories.title}
          aside={<AsideLink to="/news/stories">All Stories</AsideLink>}
        />
        <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">{page.stories.note}</p>
        <div data-reveal-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredStories.map((s) => (
            <article
              key={s.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="overflow-hidden bg-muted/30">
                <SafeImage
                  src={`${B}/images/stories/${s.slug}.jpg`}
                  alt={s.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{s.byline}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">{s.d}</p>
                <Link
                  to="/news/stories/$slug"
                  params={{ slug: s.slug }}
                  className="mt-auto inline-flex items-center gap-2 pt-5 font-display font-bold text-primary"
                >
                  Read Full Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 07 — SUPPORT OUR WORK (donate) */}
      <SupportSection />

      {/* 08 — LATEST NEWS */}
      <Section id="latest-news">
        <SectionHeader
          eyebrow={page.news.eyebrow}
          title={page.news.title}
          aside={<AsideLink to="/news">All News &amp; Events</AsideLink>}
        />
        <div data-reveal-stagger className="mt-10 grid items-start gap-8 lg:grid-cols-5">
          <article className="group overflow-hidden rounded-2xl border bg-card lg:col-span-3">
            <div className="overflow-hidden bg-muted/30">
              <SafeImage
                src={`${B}${news[0].photo}`}
                alt={news[0].photoAlt}
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">{news[0].tag}</p>
              <h3 className="mt-3 text-2xl font-bold leading-snug">{news[0].t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{news[0].d}</p>
              <Link to="/news/articles/$slug" params={{ slug: news[0].slug }} className="mt-5 inline-flex items-center gap-2 font-display font-bold text-primary">
                Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
          <div className="flex flex-col gap-8 lg:col-span-2">
            {news.slice(1).map((n) => (
              <article
                key={n.t}
                className="group flex flex-col gap-5 rounded-2xl border bg-card p-5 transition-shadow hover:shadow-lg sm:flex-row"
              >
                <SafeImage
                  src={`${B}${n.photo}`}
                  alt={n.photoAlt}
                  className="aspect-[16/10] w-full shrink-0 rounded-xl object-cover bg-muted/30 sm:aspect-square sm:h-32 sm:w-32"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{n.tag}</p>
                  <h3 className="mt-2 font-bold leading-snug">{n.t}</h3>
                  <Link to="/news/articles/$slug" params={{ slug: n.slug }} className="mt-auto inline-flex items-center gap-1.5 pt-3 font-display text-sm font-bold text-primary">
                    Read More <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* 09 — OUR PARTNERS */}
      <section id="our-partners" className="scroll-mt-24 bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow={page.partners.eyebrow}
            title={page.partners.title}
            aside={<p className="max-w-sm text-sm text-muted-foreground">{page.partners.note}</p>}
          />
        </div>
        <div data-reveal className="marquee mt-10 overflow-hidden">
          <ul className="marquee-track flex w-max items-center gap-6">
            {[...logoPartners, ...logoPartners].map((p, idx) => (
              <li
                key={idx}
                aria-hidden={idx >= logoPartners.length}
                className="grid h-28 w-56 shrink-0 place-items-center rounded-2xl border bg-card p-5"
              >
                <SafeImage
                  src={p.logo}
                  alt={`${p.n} logo`}
                  fallbackSrc="/images/partners/nabard.png"
                  className="max-h-20 max-w-full object-contain"
                  loading="eager"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 — PARTNER WITH US */}
      </div>
      <CtaBand />
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
