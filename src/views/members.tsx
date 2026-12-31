"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  EditorialIntro,
  IndexAside,
  PageBreadcrumb,
  Section,
  SectionNav,
} from "@/components/layout/Page";
import { ManagementCard, OfficerCard, PresidentFeature } from "@/components/layout/Members";
import { SiteShell } from "@/components/layout/SiteShell";
import { aboutPageLinks, membersPage } from "@/lib/site";
import { teamGroups, teamIn } from "@/lib/team";

const [president, ...officers] = teamIn("Office Bearers");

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
            items={teamGroups.map((g) => ({ label: g.group, hash: g.id, note: `${g.count} members` }))}
          />
        }
      />

      {/* The About Us bar, with Our Members lit, so every About section is one click away. */}
      <SectionNav items={aboutPageLinks} label="About Us sections" />

      {/* 02 — OFFICE BEARERS: the President, then the Secretary and Treasurer */}
      <section id="office-bearers" aria-label="Office Bearers" className="scroll-mt-32">
        <div className="border-b bg-secondary py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <PresidentFeature member={president} />
          </div>
        </div>
        <ul className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:py-16 md:grid-cols-2">
          {officers.map((m) => (
            <li key={m.name}>
              <OfficerCard member={m} />
            </li>
          ))}
        </ul>
      </section>

      {/* 03 — BOARD MEMBERS, by name and role */}
      <Section id="board-members" tinted className="py-14 sm:py-16">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Board Members</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teamIn("Board Members").map((m) => (
            <li
              key={m.name}
              className="rounded-2xl border bg-card px-5 py-7 text-center"
            >
              <h3 className="text-lg font-extrabold leading-snug">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold leading-snug text-primary">{m.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 04 — MANAGEMENT */}
      <Section id="management" className="py-14 sm:py-16">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Management</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamIn("Management").map((m) => (
            <li key={m.name}>
              <ManagementCard member={m} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 05 — CONTINUE THROUGH ABOUT US */}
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
