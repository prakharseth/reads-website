"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight } from "lucide-react";
import {
  EditorialIntro,
  IndexAside,
  Section,
  SectionHeading,
  SectionNav,
} from "@/components/layout/Page";
import { PostCard, StoryCard } from "@/components/layout/NewsItems";
import { newsPosts, projectPosts } from "@/lib/reads-posts";
import { SiteShell } from "@/components/layout/SiteShell";
import { newsEvents, newsIntroduction, newsLatest, newsSections, newsStories, stories } from "@/lib/site";

const INTRO = newsIntroduction.intro;

/** Module-level so the secondary navigation items are built once. */
const sectionNavItems = newsSections.map((s) => ({ label: s.label, to: s.to }));
const sectionIndex = newsSections.map((s) => ({
  label: s.label,
  to: s.to,
  note: `${s.key === "latest" ? newsPosts.length : s.key === "events" ? projectPosts.length : stories.length} items`,
}));

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — READS | Updates, Activities and Stories" },
      { name: "description", content: INTRO },
      { property: "og:title", content: "News & Events — READS" },
      { property: "og:description", content: INTRO },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/news" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <SiteShell>
      {/* 01 — PAGE INTRODUCTION */}
      <EditorialIntro
        eyebrow={newsIntroduction.eyebrow}
        titleLead="What's Happening"
        titleAccent="at READS."
        intro={INTRO}
        aside={<IndexAside title="Sections" items={sectionIndex} />}
      />

      <SectionNav items={sectionNavItems} label="News & Events sections" />

      {/* 02 — NEWS & EVENTS */}
      <Section id="latest-news">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={newsLatest.label}
            title={newsLatest.title}
            intro={newsLatest.intro}
          />
          <Link
            to={newsLatest.to}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            All news <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {newsPosts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 03 — PROJECT & ACTIVITIES */}
      <Section id="events-activities" tinted>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={newsEvents.label}
            title={newsEvents.title}
            intro={newsEvents.intro}
          />
          <Link
            to={newsEvents.to}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            All projects & activities <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {projectPosts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} tag={post.kind === "activity" ? "Activity" : "Project"} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 04 — STORIES OF CHANGE */}
      <Section id="stories-of-change">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={newsStories.label}
            title={newsStories.title}
            intro={newsStories.intro}
          />
          <Link
            to={newsStories.to}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            All stories <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {stories.slice(0, 3).map((story) => (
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
