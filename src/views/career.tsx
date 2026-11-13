"use client";

import { createFileRoute, Link } from "@/lib/router";
import { ArrowRight, Check, Info, Mail, Phone } from "lucide-react";
import {
  EditorialIntro,
  IndexAside,
  Section,
  SectionHeading,
  SectionNav,
} from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { careerOpenings, careerOpeningsAreSample, careerPage, contact } from "@/lib/site";

/** Module-level so the section observer and secondary navigation are built once. */
const sectionIds = ["openings", "how-to-apply", "recruitment"];
const sectionNavItems = [
  { label: "Current Opportunities", hash: "openings" },
  { label: "How to Apply", hash: "how-to-apply" },
  { label: "Recruitment Contact", hash: "recruitment" },
];

/** Application email with the post name already in the subject line. */
const applyHref = (post: string) =>
  `${contact.emailHref}?subject=${encodeURIComponent(`Application: ${post}`)}`;

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Careers at READS | Work With Us in Rural Development" },
      { name: "description", content: "Explore verified job opportunities and professional engagement with READS in Jashpur and Northern Chhattisgarh." },
      { property: "og:title", content: "Careers at READS" },
      { property: "og:description", content: careerPage.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/career" },
    ],
    links: [{ rel: "canonical", href: "/career" }],
  }),
  component: CareerPage,
});

function CareerPage() {
  return (
    <SiteShell>
      {/* 01 — PAGE INTRODUCTION */}
      <EditorialIntro
        eyebrow={careerPage.eyebrow}
        titleLead={careerPage.titleLead}
        titleAccent={careerPage.titleAccent}
        intro={careerPage.intro}
        aside={<IndexAside title="On this page" items={sectionNavItems} />}
      >
        <Button asChild className="font-display font-bold">
          <a href="#openings">Current opportunities</a>
        </Button>
        <Button asChild variant="outline" className="font-display font-bold">
          <Link to="/contact">Ask about roles</Link>
        </Button>
      </EditorialIntro>

      <SectionNav items={sectionNavItems} label="Career sections" />

      {/* Sample-content notice: remove once real vacancies are listed */}
      {careerOpeningsAreSample && (
        <div className="border-b bg-accent-soft">
          <div className="mx-auto flex max-w-7xl items-start gap-3 px-6 py-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="text-sm font-semibold leading-relaxed text-foreground">
              The openings below are <strong>sample entries added to finalise this page's design</strong>.
              They are not active vacancies. Replace each one with a real, verified opening — or remove
              them — before this page is published.
            </p>
          </div>
        </div>
      )}

      {/* 02 — CURRENT OPPORTUNITIES */}
      <Section id="openings">
        <SectionHeading
          eyebrow="Current Opportunities"
          title={careerOpeningsAreSample ? "Sample Openings" : "Open Positions"}
          intro={
            careerOpeningsAreSample
              ? "Three posts shown in the layout READS will use for real openings."
              : "Only formally approved positions with open applications are listed here."
          }
        />
        {careerOpenings.length === 0 && (
          <div className="mt-10 flex items-start gap-3 rounded-2xl border bg-card p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="leading-relaxed text-muted-foreground">
              There are no open vacancies at the moment. Vacancies are announced here when approved positions become
              available. You are welcome to write to us at{" "}
              <a href={contact.emailHref} className="font-semibold text-primary underline-offset-4 hover:underline">
                {contact.email}
              </a>
              .
            </p>
          </div>
        )}
        <ol className={careerOpenings.length ? "mt-10 divide-y border-t" : "hidden"}>
          {careerOpenings.map((job) => (
            <li key={job.t} className="grid gap-6 py-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <div>
                <h3 className="font-display text-2xl font-extrabold leading-snug">{job.t}</h3>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-primary">
                  <span>{job.type}</span>
                  <span>{job.place}</span>
                  <span>{job.length}</span>
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{job.about}</p>
                <a
                  href={applyHref(job.t)}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground"
                >
                  <Mail className="h-4 w-4" /> Apply for this post
                </a>
              </div>
              <div className="rounded-2xl border bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  What we look for
                </p>
                <ul className="mt-4 space-y-3">
                  {job.looking.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 03 — HOW TO APPLY */}
      <Section id="how-to-apply" tinted>
        <SectionHeading
          eyebrow="How to Apply"
          title={careerPage.howToApply.title}
          intro={careerPage.howToApply.note}
        />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {careerPage.howToApply.steps.map((step, i) => (
            <li key={step} className="rounded-2xl border bg-card p-6">
              <span className="font-display text-sm font-extrabold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 04 — RECRUITMENT CONTACT */}
      <Section id="recruitment">
        <SectionHeading
          eyebrow="Recruitment Contact"
          title={careerPage.recruitment.title}
          intro={careerPage.recruitment.intro}
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={contact.emailHref}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground"
          >
            <Mail className="h-4 w-4" /> {contact.email}
          </a>
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border px-6 py-3 font-display font-bold hover:bg-secondary"
          >
            <Phone className="h-4 w-4" /> {contact.phone}
          </a>
          <a
            href={contact.emailHref}
            className="inline-flex items-center gap-2 px-2 py-3 font-display font-bold text-primary"
          >
            Send a general note <ArrowRight className="h-4 w-4" />
          </a>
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
