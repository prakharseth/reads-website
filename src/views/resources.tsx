"use client";

import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@/lib/router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Images,
  Landmark,
  LibraryBig,
  Camera,
  Play,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "@/components/layout/Page";
import { trackEvent } from "@/lib/analytics";
import { SafeImage } from "@/components/ui/safe-image";
import { SiteShell } from "@/components/layout/SiteShell";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  impactNotes,
  isResourceFilter,
  resourceCategories,
  resourceFilterCats,
  resourceGroupOf,
  resourceGroups,
  resourceItems,
  youtubeChannel,
  type ResourceCategoryKey,
  type ResourceFilter,
  type ResourceItem,
} from "@/lib/site";

const INTRO =
  "Explore READS publications, reports, photographs, videos and learning materials to learn more about the organisation and its work.";

export const Route = createFileRoute("/resources")({
  // `?type=` picks a library group or tag, so menu links open the library already filtered.
  validateSearch: (search: Record<string, unknown>): { type?: ResourceFilter } =>
    isResourceFilter(search["type"]) ? { type: search["type"] } : {},
  head: () => ({
    meta: [
      { title: "Resources — Reports, Photos & Videos | READS" },
      { name: "description", content: INTRO },
      { property: "og:title", content: "Explore Our Resources — READS" },
      {
        property: "og:description",
        content: "Annual and financial reports, photo albums, field videos and project statistics from READS, Jashpur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

const catIcons: Record<ResourceCategoryKey, LucideIcon> = {
  reports: LibraryBig,
  annual: BookOpen,
  financial: Landmark,
  gallery: Images,
  photos: Camera,
  videos: Play,
  learning: GraduationCap,
  stats: BarChart3,
};

const catName = Object.fromEntries(resourceCategories.map((c) => [c.key, c.t])) as Record<ResourceCategoryKey, string>;
const countOf = (f: ResourceFilter) => {
  const cats = resourceFilterCats(f);
  return resourceItems.filter((r) => cats.includes(r.cat)).length;
};
const filterName = (f: ResourceFilter) => resourceGroups.find((g) => g.key === f)?.t ?? catName[f as ResourceCategoryKey];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Opens in the in-page viewer rather than a new tab. */
const opensViewer = (r: ResourceItem) => !!(r.youtubeId || r.images || r.cat === "stats");

function scrollToExplore() {
  document.getElementById("explore")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ResourcesPage() {
  const { type } = Route.useSearch();
  const navigate = useNavigate({ from: "/resources" });
  const cat: ResourceFilter | "all" = type ?? "all";
  const group = cat === "all" ? undefined : resourceGroupOf(cat);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<ResourceItem | null>(null);

  // The chosen filter lives in the address, so menu links and shared links open it directly.
  const setCat = (f: ResourceFilter | "all") =>
    navigate({ search: f === "all" ? {} : { type: f }, replace: true, resetScroll: false });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cats = cat === "all" ? null : resourceFilterCats(cat);
    return resourceItems.filter(
      (r) =>
        (!cats || cats.includes(r.cat)) &&
        (!q || [r.title, r.d, r.type, catName[r.cat], r.period ?? ""].some((f) => f.toLowerCase().includes(q))),
    );
  }, [cat, query]);

  // Keep the selected filter chip visible in the horizontally scrolling bar on small screens.
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`[data-chip="${group?.key ?? "all"}"]`);
    const bar = chip?.parentElement;
    if (chip && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: chip.offsetLeft - bar.offsetLeft - 24, behavior: "smooth" });
    }
  }, [group?.key]);

  const pickCategory = (k: ResourceCategoryKey) => {
    setCat(k);
    setQuery("");
    scrollToExplore();
  };

  return (
    <SiteShell>
      {/* 01 — PAGE INTRODUCTION */}
      <section className="library-lines relative overflow-hidden border-b bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:py-20 lg:grid-cols-12">
          <div className="hero-rise lg:col-span-7">
            <Eyebrow>Knowledge &amp; Resources</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Explore Our <span className="text-primary">Resources.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{INTRO}</p>

            <form
              role="search"
              className="mt-9 flex max-w-xl items-center gap-2 rounded-xl border bg-card p-2 shadow-sm focus-within:ring-2 focus-within:ring-ring"
              onSubmit={(e) => {
                e.preventDefault();
                setCat("all");
                scrollToExplore();
              }}
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              <label htmlFor="hero-search" className="sr-only">
                Search resources
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reports, photos, videos…"
                className="min-w-0 flex-1 bg-transparent px-1 py-2 text-base outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-5 py-2.5 font-display text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                Search
              </button>
            </form>
          </div>

          {/* Fanned stack of real covers */}
          <div className="relative mx-auto hidden h-[25rem] w-full max-w-md sm:block lg:col-span-5" aria-hidden>
            <SafeImage
              src="/images/videos/PiKfDOo_sx0.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="absolute left-0 top-24 w-56 rotate-[-9deg] rounded-xl border-4 border-card object-cover shadow-xl bg-muted/30"
            />
            <SafeImage
              src="/images/gallery/gallery-wadi-1.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="absolute right-2 top-2 w-44 rotate-[7deg] rounded-md border bg-card shadow-xl bg-muted/30"
            />
            <SafeImage
              src="/images/reports/annual-report-2023-24-cover.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="absolute left-1/2 top-6 w-52 -translate-x-1/2 rotate-[-2deg] rounded-md shadow-2xl ring-1 ring-border bg-muted/30"
            />
            <SafeImage
              src="/images/beekeeping/beekeeping-programme-2.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="absolute bottom-0 right-0 h-32 w-48 rotate-[5deg] rounded-xl border-4 border-card object-cover shadow-xl bg-muted/30"
            />
          </div>
        </div>
      </section>

      {/* 02 — RESOURCE CATEGORIES */}
      <section className="py-20" aria-labelledby="categories-title">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Resource Categories</Eyebrow>
              <h2 id="categories-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Find what you're looking for
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">Choose a category to browse it below.</p>
          </div>

          <ul className="mt-12 grid overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4 [&>li]:bg-card" style={{ gap: "1px" }}>
            {resourceCategories.map((c) => {
              const Icon = catIcons[c.key];
              const n = countOf(c.key);
              return (
                <li key={c.key}>
                  <button
                    type="button"
                    onClick={() => pickCategory(c.key)}
                    className="group flex h-full w-full flex-col p-7 text-left transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none"
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="font-display text-sm font-extrabold text-accent">{c.n}</span>
                    </span>
                    <span className="mt-6 font-display text-lg font-bold">{c.t}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.d}</span>
                    <span className="mt-5 flex items-center justify-between border-t pt-4 text-sm">
                      <span className={n ? "font-semibold text-primary" : "text-muted-foreground"}>
                        {n ? `${n} ${n === 1 ? "item" : "items"}` : "None published yet"}
                      </span>
                      <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 03 — EXPLORE RESOURCES */}
      <section id="explore" className="scroll-mt-20 bg-secondary pb-24 pt-20" aria-labelledby="explore-title">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Explore Resources</Eyebrow>
          <h2 id="explore-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Browse the library
          </h2>
        </div>

        <div className="sticky top-[4.5rem] z-30 mt-8 border-y bg-secondary/95 backdrop-blur supports-[backdrop-filter]:bg-secondary/85">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-3 lg:flex-row lg:items-center">
            <div className="relative lg:w-72 lg:shrink-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <label htmlFor="explore-search" className="sr-only">
                Search resources
              </label>
              <input
                id="explore-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resources"
                className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div role="group" aria-label="Filter by group" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0 lg:pb-0">
              <Chip id="all" on={cat === "all"} onClick={() => setCat("all")} label="All" count={resourceItems.length} />
              {resourceGroups.map((g) => (
                <Chip key={g.key} id={g.key} on={group?.key === g.key} onClick={() => setCat(g.key)} label={g.t} count={countOf(g.key)} />
              ))}
            </div>
          </div>

          {/* Finer tags appear only inside the chosen group, keeping the bar short. */}
          {group && (
            <div className="border-t border-border/70">
              <div
                role="group"
                aria-label={`Filter ${group.t}`}
                className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-6 [scrollbar-width:none]"
              >
                {[{ key: group.key, label: group.all }, ...group.subs.map((k) => ({ key: k, label: catName[k] }))].map((t) => {
                  const on = cat === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setCat(t.key)}
                      className={`shrink-0 border-b-2 py-2.5 text-sm font-semibold transition-colors ${
                        on ? "border-accent text-primary" : "border-transparent text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {t.label} <span className="font-normal text-muted-foreground">({countOf(t.key)})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
            Showing <span className="font-semibold text-foreground">{results.length}</span>{" "}
            {results.length === 1 ? "resource" : "resources"}
            {cat !== "all" && (
              <>
                {" "}in <span className="font-semibold text-foreground">{filterName(cat)}</span>
              </>
            )}
            {query.trim() && (
              <>
                {" "}matching “<span className="font-semibold text-foreground">{query.trim()}</span>”
              </>
            )}
          </p>

          {results.length ? (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((r) => (
                <ResourceCard
                  key={r.id}
                  r={r}
                  onView={() => {
                    trackEvent("resource_view", {
                      resource_id: r.id,
                      resource_title: r.title,
                      resource_category: r.cat,
                      resource_type: r.type,
                    });
                    setOpen(r);
                  }}
                />
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                {cat === "learning" && !query.trim() ? <GraduationCap className="h-7 w-7" /> : <Search className="h-7 w-7" />}
              </span>
              <p className="mt-5 font-display text-lg font-bold">
                {cat === "learning" && !query.trim()
                  ? "No learning materials have been published yet."
                  : "No resources match your search."}
              </p>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {cat === "learning" && !query.trim()
                  ? "They will appear here as soon as READS publishes them."
                  : "Try another word or show every category."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCat("all");
                  setQuery("");
                }}
                className="mt-6 rounded-lg border bg-background px-5 py-2.5 text-sm font-bold hover:bg-secondary"
              >
                Show all resources
              </button>
            </div>
          )}

          <p className="mt-10 text-sm text-muted-foreground">
            More films on the{" "}
            <a href={youtubeChannel} target="_blank" rel="noreferrer noopener" className="font-semibold text-primary underline-offset-4 hover:underline">
              READS JASHPUR YouTube channel
            </a>
            .
          </p>
        </div>
      </section>

      {/* 04 — CLOSING CTA */}
      <section className="hero-rings text-hero-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Learn More About <span className="text-accent">Our Work.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-hero-muted">
              Explore READS' work, publications and community activities through our available resources.
            </p>
            <Link
              to="/our-work"
              className="mt-9 inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-display font-bold text-accent-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Explore Our Work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="hidden grid-cols-3 gap-3 lg:grid" aria-hidden>
            {["/images/gallery/gallery-wadi-3.jpg", "/images/beekeeping/beekeeping-programme-3.jpg", "/images/gallery/gallery-watershed-3.jpg"].map(
              (src, i) => (
                <SafeImage
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[3/4] w-full rounded-xl object-cover ring-1 ring-hero-foreground/20 bg-muted/30 ${i === 1 ? "translate-y-6" : ""}`}
                />
              ),
            )}
          </div>
        </div>
      </section>

      <Viewer item={open} onClose={() => setOpen(null)} />
    </SiteShell>
  );
}

function Chip({ id, on, onClick, label, count }: { id: string; on: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      data-chip={id}
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        on ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground hover:border-primary hover:text-primary"
      }`}
    >
      {label}
      <span className={`rounded-full px-1.5 text-xs ${on ? "bg-primary-foreground/20" : "bg-secondary text-muted-foreground"}`}>{count}</span>
    </button>
  );
}

function ResourceCard({ r, onView }: { r: ResourceItem; onView: () => void }) {
  const Icon = catIcons[r.cat];
  const isDoc = r.type === "PDF";
  const viewLabel = r.youtubeId ? "Watch" : r.images && r.images.length > 1 ? "View album" : "View";

  const thumb = (
    <div className={`relative overflow-hidden ${isDoc ? "bg-muted" : "bg-hero"} aspect-[16/10]`}>
      {r.thumb ? (
        <SafeImage
          src={r.thumb}
          alt=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 bg-muted/30 ${
            isDoc ? "mx-auto mt-4 w-auto max-w-[60%] rounded-sm object-cover object-top shadow-lg" : "object-cover"
          }`}
        />
      ) : (
        <div className="hero-rings flex h-full w-full items-center justify-center">
          <Icon className="h-14 w-14 text-accent" aria-hidden />
        </div>
      )}
      {r.youtubeId && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden />
          </span>
        </span>
      )}
      <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
        {catName[r.cat]}
      </span>
      {r.meta && (r.youtubeId || r.images) && (
        <span className="absolute bottom-3 right-3 rounded-md bg-hero/85 px-2 py-0.5 text-xs font-semibold text-hero-foreground">
          {r.meta}
        </span>
      )}
    </div>
  );

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      {opensViewer(r) ? (
        <button type="button" onClick={onView} className="block text-left" aria-label={`${viewLabel}: ${r.title}`}>
          {thumb}
        </button>
      ) : (
        <a href={r.href} target="_blank" rel="noreferrer noopener" aria-label={`Open ${r.title}`}>
          {thumb}
        </a>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          {isDoc ? <FileText className="h-3.5 w-3.5" aria-hidden /> : <Icon className="h-3.5 w-3.5" aria-hidden />}
          {r.type}
          {r.meta && !(r.youtubeId || r.images) && <span className="font-normal normal-case tracking-normal text-muted-foreground">· {r.meta}</span>}
        </p>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug">{r.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{r.d}</p>

        {(r.date || r.period || r.source) && (
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {(r.date || r.period) && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                {r.date ? formatDate(r.date) : r.period}
              </span>
            )}
            {r.source && <span>{r.source}</span>}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2 border-t pt-5">
          {opensViewer(r) ? (
            <button
              type="button"
              onClick={onView}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              {r.youtubeId ? <Play className="h-4 w-4" /> : r.cat === "stats" ? <BarChart3 className="h-4 w-4" /> : <Images className="h-4 w-4" />} {viewLabel}
            </button>
          ) : (
            r.href && (
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                <ExternalLink className="h-4 w-4" /> View
              </a>
            )
          )}
          {r.download && (
            <a
              href={r.download}
              download
              className="inline-flex items-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-bold hover:bg-secondary"
            >
              <Download className="h-4 w-4" /> Download
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function Viewer({ item, onClose }: { item: ResourceItem | null; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const images = item?.images ?? [];
  const current = images[Math.min(idx, Math.max(images.length - 1, 0))];

  return (
    <Dialog
      open={!!item}
      onOpenChange={(o) => {
        if (!o) {
          onClose();
          setIdx(0);
        }
      }}
    >
      <DialogContent className="max-h-[92vh] w-[calc(100vw-2rem)] max-w-4xl grid-cols-1 gap-0 overflow-x-hidden overflow-y-auto p-0 sm:rounded-2xl [&>button:last-child]:z-10 [&>button:last-child]:rounded-full [&>button:last-child]:bg-card [&>button:last-child]:p-1.5 [&>button:last-child]:opacity-100 [&>button:last-child]:shadow">
        {item && (
          <div className="min-w-0">
            {item.youtubeId && (
              <div className="aspect-video w-full bg-hero">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {current && (
              <div className="relative flex h-[min(60vh,520px)] w-full items-center justify-center overflow-hidden bg-hero">
                <SafeImage key={current.src} src={current.src} alt={current.alt} loading="eager" decoding="async" className="block h-full w-full object-contain" />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow hover:bg-card"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setIdx((i) => (i + 1) % images.length)}
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow hover:bg-card"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-hero/80 px-3 py-1 text-xs font-semibold text-hero-foreground">
                      {idx + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {catName[item.cat]} · {item.type}
                {item.meta && <span className="font-normal normal-case tracking-normal text-muted-foreground"> · {item.meta}</span>}
              </p>
              <DialogTitle className="mt-2 font-display text-2xl font-extrabold leading-tight">{item.title}</DialogTitle>
              <DialogDescription className="mt-2 text-base leading-relaxed text-muted-foreground">
                {item.d}
              </DialogDescription>

              {item.cat === "stats" && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {impactNotes.map((n) => {
                    const [label, ...rest] = n.split(":");
                    return (
                      <li key={n} className="rounded-xl border bg-secondary p-4 text-sm leading-relaxed">
                        <span className="block font-display font-bold text-primary">{label}</span>
                        {rest.join(":").trim()}
                      </li>
                    );
                  })}
                </ul>
              )}

              {images.length > 1 && (
                <div className="-mx-1 mt-6 flex gap-3 overflow-x-auto px-1 py-1">
                  {images.map((im, i) => (
                    <button
                      key={im.src}
                      type="button"
                      onClick={() => setIdx(i)}
                      aria-label={`Show photo ${i + 1}`}
                      aria-current={i === idx ? "true" : undefined}
                      className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 ${i === idx ? "ring-primary" : "ring-transparent opacity-70 hover:opacity-100"}`}
                    >
                      <SafeImage src={im.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {item.youtubeId && item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-bold hover:bg-secondary"
                  >
                    <ExternalLink className="h-4 w-4" /> Watch on YouTube
                  </a>
                )}
                {current && (
                  <a
                    href={current.src}
                    download
                    className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-bold hover:bg-secondary"
                  >
                    <Download className="h-4 w-4" /> Download photo
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" /> Close
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
