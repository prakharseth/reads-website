"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight } from "lucide-react";
import {
  EditorialIntro,
  Eyebrow,
  PageBreadcrumb,
  Section,
  SectionNav,
} from "@/components/layout/Page";
import { StoryCard } from "@/components/layout/NewsItems";
import { SiteShell } from "@/components/layout/SiteShell";
import { newsSections, newsStories, stats, stories } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

const section = newsStories;

/** Published reach figures, taken from the same impact record the home page quotes. */
const familiesSupported = stats.find((s) => s.label === "Families Supported")?.value;
const collectivesReached = stats.find((s) => s.label === "Self-Help Groups")?.value;

/** Module-level so the secondary navigation items are built once. */
const sectionNavItems = newsSections.map((s) => ({ label: s.label, to: s.to }));

/** The strongest account opens the page; the rest follow in the order they are told. */
const [lead, ...rest] = stories;

export const Route = createFileRoute("/news_/stories/")({
  head: () => ({
    meta: [
      { title: "Stories of Change — READS" },
      { name: "description", content: section.intro },
      { property: "og:title", content: "Stories of Change — READS" },
      { property: "og:description", content: section.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/news/stories" },
    ],
    links: [{ rel: "canonical", href: "/news/stories" }],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  if (!lead) return null;

  return (
    <SiteShell>
      <PageBreadcrumb parent={{ label: "News & Events", to: "/news" }} current={section.label} />

      <EditorialIntro
        eyebrow={section.label}
        titleLead="Stories"
        titleAccent="of Change."
        intro={section.intro}
        asideFrom="md"
        aside={
          <dl className="rounded-2xl border bg-card p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">At a glance</p>
            <div className="mt-4 space-y-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm font-semibold">Stories published</dt>
                <dd className="font-display text-3xl font-extrabold text-primary">{stories.length}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t pt-3.5">
                <dt className="text-sm font-semibold">Families supported</dt>
                <dd className="font-display text-2xl font-extrabold">{familiesSupported}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t pt-3.5">
                <dt className="text-sm font-semibold">Women's collectives</dt>
                <dd className="font-display text-2xl font-extrabold">{collectivesReached}</dd>
              </div>
            </div>
            <p className="mt-5 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
              Every account below is a farmer, family or collective READS works alongside. Reach figures come from
              our published impact record.
            </p>
          </dl>
        }
      />

      <SectionNav items={sectionNavItems} label="News & Events sections" />

      {/* 01 — The account that says most about the work */}
      <Section id="featured-story">
        <Eyebrow>Featured story</Eyebrow>
        <article className="mt-6 grid overflow-hidden rounded-2xl border bg-card lg:grid-cols-[1.05fr_1fr]">
          <SafeImage
            src={`/images/stories/${lead.slug}.jpg`}
            alt={lead.title}
            loading="eager"
            decoding="async"
            className="h-full min-h-[16rem] w-full object-cover bg-muted/30"
          />
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{lead.byline}</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug sm:text-3xl">{lead.title}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{lead.d}</p>
            <Link
              to="/news/stories/$slug"
              params={{ slug: lead.slug }}
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-display font-bold text-primary-foreground"
            >
              Read the story
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </article>
      </Section>

      {/* 02 — Every account, newest told first */}
      <Section id="all-stories" tinted>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
          <div>
            <Eyebrow>All stories</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">More accounts from the field.</h2>
          </div>
          <p className="text-sm font-semibold text-muted-foreground">
            Showing {rest.length} of {stories.length} stories
          </p>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((story) => (
            <li key={story.slug}>
              <StoryCard story={story} />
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
