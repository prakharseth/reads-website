"use client";

import { createFileRoute } from "@/lib/router";
import { EditorialIntro, PageBreadcrumb, Section, SectionHeading, SectionNav } from "@/components/layout/Page";
import { PostCard } from "@/components/layout/NewsItems";
import { SiteShell } from "@/components/layout/SiteShell";
import { projectPosts } from "@/lib/reads-posts";
import { newsEvents, newsSections } from "@/lib/site";

const section = newsEvents;
const sectionNavItems = newsSections.map((s) => ({ label: s.label, to: s.to }));
const reports = projectPosts.filter((p) => p.kind === "project");
const activities = projectPosts.filter((p) => p.kind === "activity");

export const Route = createFileRoute("/news_/project-and-activities")({
  head: () => ({
    meta: [
      { title: "Project & Activities — READS" },
      { name: "description", content: section.intro },
      { property: "og:title", content: "Project & Activities — READS" },
      { property: "og:description", content: section.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/news/project-and-activities" },
    ],
    links: [{ rel: "canonical", href: "/news/project-and-activities" }],
  }),
  component: ProjectActivitiesPage,
});

function ProjectActivitiesPage() {
  return (
    <SiteShell>
      <PageBreadcrumb parent={{ label: "News & Events", to: "/news" }} current={section.label} />
      <EditorialIntro eyebrow={section.label} titleLead="Project" titleAccent="& Activities." intro={section.intro} />
      <SectionNav items={sectionNavItems} label="News & Events sections" />
      <Section id="project-reports">
        <SectionHeading eyebrow="Projects" title="Project Reports." intro="Location, partner, outlay and period, as published in each report." />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} tag="Project" />
            </li>
          ))}
        </ul>
      </Section>
      <Section id="field-activities" tinted>
        <SectionHeading eyebrow="Activities" title="Field Activities." intro="Health camps, exposure visits, trainings and participatory planning." />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} tag="Activity" />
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
