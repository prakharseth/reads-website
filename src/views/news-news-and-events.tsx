"use client";

import { createFileRoute } from "@/lib/router";
import { EditorialIntro, PageBreadcrumb, Section, SectionNav } from "@/components/layout/Page";
import { PostCard } from "@/components/layout/NewsItems";
import { SiteShell } from "@/components/layout/SiteShell";
import { newsPosts } from "@/lib/reads-posts";
import { newsLatest, newsSections } from "@/lib/site";

const section = newsLatest;
const sectionNavItems = newsSections.map((s) => ({ label: s.label, to: s.to }));

export const Route = createFileRoute("/news_/news-and-events")({
  head: () => ({
    meta: [
      { title: "News & Events — READS" },
      { name: "description", content: section.intro },
      { property: "og:title", content: "News & Events — READS" },
      { property: "og:description", content: section.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/news/news-and-events" },
    ],
    links: [{ rel: "canonical", href: "/news/news-and-events" }],
  }),
  component: LatestNewsPage,
});

function LatestNewsPage() {
  return (
    <SiteShell>
      <PageBreadcrumb parent={{ label: "News & Events", to: "/news" }} current={section.label} />
      <EditorialIntro eyebrow={section.label} titleLead="News" titleAccent="& Events." intro={section.intro} />
      <SectionNav items={sectionNavItems} label="News & Events sections" />
      <Section id="all-news">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsPosts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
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
