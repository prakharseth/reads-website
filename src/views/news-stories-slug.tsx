"use client";

import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@/lib/router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Eyebrow,
  PageBreadcrumb,
  Section,
  SectionHeading,
} from "@/components/layout/Page";
import { StoryCard } from "@/components/layout/NewsItems";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { stories } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

export const Route = createFileRoute("/news_/stories/$slug")({
  loader: ({ params }) => {
    const story = stories.find((s) => s.slug === params.slug);
    if (!story) throw notFound();
    return story;
  },
  head: ({ params, loaderData }) => {
    const title = loaderData ? `${loaderData.title} — READS` : "Story — READS";
    const desc =
      loaderData?.d ??
      "Accounts from the farming families, collectives and villages READS works alongside.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: `/news/stories/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/news/stories/${params.slug}` }],
    };
  },
  component: StoryPage,
  errorComponent: StoryError,
  notFoundComponent: StoryNotFound,
});

function StoryPage() {
  const story = Route.useLoaderData();
  const index = stories.findIndex((s) => s.slug === story.slug);
  const prev = index > 0 ? stories[index - 1] : undefined;
  const next = index < stories.length - 1 ? stories[index + 1] : undefined;
  const more = stories.filter((s) => s.slug !== story.slug).slice(0, 3);

  return (
    <SiteShell>
      <PageBreadcrumb
        parent={{ label: "Stories of Change", to: "/news/stories" }}
        current={story.byline}
      />

      {/* 01 — STORY INTRODUCTION */}
      <section className="page-intro relative overflow-hidden border-b bg-secondary">
        <div className="home-hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">
          <div className="hero-rise max-w-3xl">
            <Eyebrow>Story of Change</Eyebrow>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
              {story.title}
            </h1>
            <span aria-hidden className="mt-6 block h-1 w-14 rounded-full bg-accent" />
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              {story.byline}
              {story.date ? ` · ${story.date}` : ""}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{story.d}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="outline" className="font-display font-bold">
                <Link to="/news/stories">
                  <ArrowLeft /> All Stories
                </Link>
              </Button>
              <Button asChild className="font-display font-bold">
                <Link to="/donate">Donate</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — STORY PHOTOGRAPH (inside the story, not at the top of the page) */}
      <section className="bg-background pt-12 sm:pt-16">
        <figure className="mx-auto max-w-4xl px-6">
          <SafeImage
            src={`/images/stories/${story.slug}.jpg`}
            alt={story.title}
            loading="eager"
            decoding="async"
            className="aspect-[16/10] w-full rounded-2xl object-cover ring-1 ring-border bg-muted/30"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">{story.byline}</figcaption>
        </figure>
      </section>

      {/* 03 — STORY CONTENT */}
      {story.body && story.body.length > 0 && (
        <section className="bg-background py-10 sm:py-14">
          <div className="mx-auto max-w-3xl px-6">
            <div className="space-y-6 text-base leading-relaxed text-foreground/90 sm:text-lg">
              {story.body.map((paragraph, i) => (
                <p key={i} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04 — PREVIOUS / NEXT */}
      <nav aria-label="More stories" className="border-b bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-2">
          {prev ? (
            <Link
              to="/news/stories/$slug"
              params={{ slug: prev.slug }}
              className="group flex items-center gap-3 text-sm font-semibold transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Previous story
                </span>
                <span className="mt-1 block font-display text-base font-bold leading-snug">
                  {prev.title}
                </span>
              </span>
            </Link>
          ) : null}
          {next && (
            <Link
              to="/news/stories/$slug"
              params={{ slug: next.slug }}
              className={
                prev
                  ? "group flex items-center justify-end gap-3 text-right text-sm font-semibold transition-colors hover:text-primary sm:col-start-2"
                  : "group flex items-center gap-3 text-sm font-semibold transition-colors hover:text-primary"
              }
            >
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Next story
                </span>
                <span className="mt-1 block font-display text-base font-bold leading-snug">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            </Link>
          )}
        </div>
      </nav>

      {/* 04 — MORE STORIES */}
      <Section id="more-stories">
        <SectionHeading
          eyebrow="Stories of Change"
          title="More Stories from the Field"
          intro="Other accounts from farming families, collectives and villages across the three districts."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {more.map((s) => (
            <li key={s.slug}>
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
      </Section>
    </SiteShell>
  );
}

function StoryError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <SiteShell>
      <Section>
        <h1 className="text-3xl font-extrabold">This story could not be loaded</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {error instanceof Error ? error.message : "Something went wrong while opening this story."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="font-display font-bold"
          >
            Try again
          </Button>
          <Button asChild variant="outline" className="font-display font-bold">
            <Link to="/news/stories">All Stories</Link>
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}

function StoryNotFound() {
  const { slug } = Route.useParams();
  return (
    <SiteShell>
      <Section>
        <h1 className="text-3xl font-extrabold">No story at this address</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          We could not find a story called “{slug}”. It may have been renamed or removed.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="font-display font-bold">
            <Link to="/news/stories">All Stories</Link>
          </Button>
          <Button asChild variant="outline" className="font-display font-bold">
            <Link to="/news">News & Events</Link>
          </Button>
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
