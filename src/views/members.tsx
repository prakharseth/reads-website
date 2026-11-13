"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  EditorialIntro,
  IndexAside,
  PageBreadcrumb,
  Section,
  SectionHeading,
  SectionNav,
} from "@/components/layout/Page";
import { MemberCard } from "@/components/layout/Members";
import { SiteShell } from "@/components/layout/SiteShell";
import { aboutPageLinks, committee, membersPage } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Committee groups with their section addresses, in the order they first appear. */
const groupSections = Array.from(new Set(committee.map((m) => m.group))).map((group) => ({
  group,
  id: group.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));

/** How many people sit in one committee group. */
const groupCount = (group: string) => committee.filter((m) => m.group === group).length;

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Our Members — READS | Working Committee" },
      { name: "description", content: membersPage.intro },
      { property: "og:title", content: "Our Members — READS" },
      { property: "og:description", content: membersPage.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/members" },
    ],
    links: [{ rel: "canonical", href: "/members" }],
  }),
  component: MembersPage,
});

function MembersPage() {
  return (
    <SiteShell>
      <PageBreadcrumb parent={{ label: "About Us", to: "/about" }} current="Our Members" />

      {/* 01 — PAGE INTRODUCTION */}
      <EditorialIntro
        eyebrow={membersPage.eyebrow}
        titleLead={membersPage.titleLead}
        titleAccent={membersPage.titleAccent}
        intro={membersPage.intro}
        aside={
          <IndexAside
            title={membersPage.groupsTitle}
            items={groupSections.map((s) => ({
              label: s.group,
              hash: s.id,
              note: `${groupCount(s.group)} ${groupCount(s.group) === 1 ? "member" : "members"}`,
            }))}
          />
        }
      />

      {/* The About Us bar, with Our Members lit, so every About section is one click away. */}
      <SectionNav items={aboutPageLinks} label="About Us sections" />

      {/* 02 — THE COMMITTEE, GROUP BY GROUP */}
      {groupSections.map(({ group, id }, gi) => (
        <Section key={group} id={id} tinted={gi % 2 === 1}>
          <SectionHeading eyebrow="Working Committee" title={group} />
          <ul
            className={cn(
              "mt-10 grid gap-6",
              groupCount(group) === 1
                ? "max-w-2xl"
                : groupCount(group) === 2
                  ? "max-w-3xl sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3",
            )}
          >
            {committee
              .filter((m) => m.group === group)
              .map((m) => (
                <li key={m.name}>
                  <MemberCard member={m} />
                </li>
              ))}
          </ul>
          {gi === 0 && (
            <p className="mt-8 text-sm italic text-muted-foreground">{membersPage.photosNote}</p>
          )}
        </Section>
      ))}

      {/* 03 — CONTINUE THROUGH ABOUT US */}
      <nav aria-label="Continue through About Us" className="border-t bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-2">
          <Link
            to="/about"
            hash="approach"
            className="group flex items-center gap-3 text-sm font-semibold transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            <span>
              <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Previous</span>
              <span className="mt-1 block font-display text-base font-bold">Our Approach</span>
            </span>
          </Link>
          <Link
            to="/about"
            hash="partners"
            className="group flex items-center justify-end gap-3 text-right text-sm font-semibold transition-colors hover:text-primary"
          >
            <span>
              <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">Next</span>
              <span className="mt-1 block font-display text-base font-bold">Our Partners</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          </Link>
        </div>
      </nav>
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
