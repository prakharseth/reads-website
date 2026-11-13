import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@/lib/router";
import { ArrowRight, Check, ChevronRight, Mail } from "lucide-react";
import { B, contact, focusAreaPaths, focusAreas, navExtraActive, pillars, type SectionNavItem } from "@/lib/site";
import { isActivePath, useActivePath } from "@/hooks/use-active-section";
import { SafeImage } from "@/components/ui/safe-image";

/** Addresses a navigation item stays lit on, beyond its own page and its children. */
const extraActive = navExtraActive;

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-accent" : "text-primary"}`}>
      {children}
    </p>
  );
}

export function Section({
  id,
  tinted,
  children,
  className = "",
}: {
  id?: string | undefined;
  tinted?: boolean | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`${tinted ? "bg-secondary" : ""} py-20 scroll-mt-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

/** Standard heading for a section: eyebrow, heading and an optional short intro. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  light,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow light={light === true}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-hero-muted" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  );
}

/**
 * The shared page-top heading: eyebrow, large display heading with one accent
 * line, a short gold rule and a concise intro. Every inner page uses this so the
 * typography reads as one family.
 */
function IntroHead({
  eyebrow,
  title,
  intro,
  marker,
  compact,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  marker?: string | undefined;
  compact?: boolean | undefined;
  children?: ReactNode | undefined;
}) {
  if (compact) {
    // Short page top: one tight block so the page content shows without scrolling.
    return (
      <div className="hero-rise max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
    );
  }

  return (
    <div className="hero-rise max-w-2xl">
      {marker && (
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3.5 py-1.5 text-xs font-semibold text-primary">
          {marker}
        </p>
      )}
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h1>
      <span aria-hidden className="mt-6 block h-1 w-14 rounded-full bg-accent" />
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

/**
 * Side card for a focus-area page top: the pillar the page belongs to and its
 * sibling focus areas, with the current one marked, so the parent is always clear.
 */
export function PillarAside({ current }: { current: string }) {
  const area = focusAreas.find((f) => f.t === current);
  const pillar = area ? pillars[area.pillar - 1] : undefined;
  if (!area || !pillar) return null;
  const siblings = focusAreas.filter((f) => f.pillar === area.pillar);

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Pillar {pillar.roman}</p>
      <p className="mt-2 font-display text-xl font-extrabold leading-snug">{pillar.t}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{pillar.d}</p>
      <ol className="mt-5 divide-y border-t">
        {siblings.map((f) => {
          const to = focusAreaPaths[f.slug as keyof typeof focusAreaPaths];
          const num = <span className="font-display text-sm font-extrabold text-accent">{f.n}</span>;
          return (
            <li key={f.slug}>
              {f.slug === area.slug ? (
                <span aria-current="page" className="flex items-center gap-4 py-3.5">
                  {num}
                  <span className="min-w-0 flex-1 font-display font-bold leading-snug text-primary">{f.t}</span>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-primary">
                    You are here
                  </span>
                </span>
              ) : (
                <Link to={to} className="group flex items-center gap-4 py-3.5 transition-colors hover:text-primary">
                  {num}
                  <span className="min-w-0 flex-1 font-display font-bold leading-snug">{f.t}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <Link
        to="/our-work"
        hash={pillar.slug}
        className="mt-4 inline-flex items-center gap-2 border-t pt-4 text-sm font-semibold text-primary hover:underline"
      >
        All four pillars <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

/** A numbered index of links for the right-hand side of a page top. */
export function IndexAside({
  title,
  items,
}: {
  title: string;
  items: { label: string; to?: string | undefined; hash?: string | undefined; note?: string | undefined }[];
}) {
  const row = "group flex items-center gap-4 py-3.5 transition-colors hover:text-primary";
  const inner = (item: { label: string; note?: string | undefined }, i: number) => (
    <>
      <span className="font-display text-sm font-extrabold text-accent">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display font-bold leading-snug">{item.label}</span>
        {item.note && <span className="mt-0.5 block text-sm text-muted-foreground">{item.note}</span>}
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
    </>
  );

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{title}</p>
      <ol className="mt-4 divide-y">
        {items.map((item, i) => (
          <li key={item.label}>
            {item.to ? (
              <Link to={item.to} className={row}>
                {inner(item, i)}
              </Link>
            ) : (
              <a href={`#${item.hash}`} className={row}>
                {inner(item, i)}
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Short fact lines for the right-hand side of a page top. */
export function FactsAside({
  title,
  items,
}: {
  title: string;
  items: { t: string; d: string }[];
}) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{title}</p>
      <dl className="mt-4 divide-y">
        {items.map((f) => (
          <div key={f.t} className="py-3.5">
            <dt className="font-display text-lg font-extrabold text-primary">{f.t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.d}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Shared page-top frame: ruled background, soft glow, heading and an optional side card. */
function IntroShell({
  aside,
  compact,
  asideFrom = "lg",
  children,
}: {
  aside?: ReactNode | undefined;
  compact?: boolean | undefined;
  /** Breakpoint at which the side panel moves beside the text instead of below it. */
  asideFrom?: "md" | "lg" | undefined;
  children: ReactNode;
}) {
  const columns = !aside
    ? ""
    : asideFrom === "md"
      ? "md:grid-cols-[1.05fr_1fr]"
      : "lg:grid-cols-[1.05fr_1fr]";
  return (
    <section className="page-intro relative overflow-hidden border-b bg-secondary">
      <div className="home-hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:gap-14 ${
          compact ? "py-8 sm:py-10" : "py-12 sm:py-16 lg:py-20"
        } ${columns}`}
      >
        {children}
        {aside && <div className="w-full">{aside}</div>}
      </div>
    </section>
  );
}

/**
 * Text-led page top: heading and intro with an optional page-specific aside.
 * No page opens on a photograph; photos belong in the page content.
 */
export function EditorialIntro({
  eyebrow,
  titleLead,
  titleAccent,
  intro,
  marker,
  aside,
  asideFrom,
  children,
}: {
  eyebrow: string;
  titleLead: string;
  titleAccent?: string;
  intro: string;
  marker?: string | undefined;
  aside?: ReactNode | undefined;
  asideFrom?: "md" | "lg" | undefined;
  children?: ReactNode | undefined;
}) {
  return (
    <IntroShell aside={aside} asideFrom={asideFrom}>
      <IntroHead
        eyebrow={eyebrow}
        marker={marker}
        intro={intro}
        title={
          <>
            {titleLead}
            {titleAccent && (
              <>
                {" "}
                <span className="text-primary">{titleAccent}</span>
              </>
            )}
          </>
        }
      >
        {children}
      </IntroHead>
    </IntroShell>
  );
}

/** Page top with a free-form heading (e.g. a two-tone title) and an optional aside. */
export function PageIntroduction({
  eyebrow,
  title,
  intro,
  marker,
  aside,
  compact,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  marker?: string | undefined;
  aside?: ReactNode | undefined;
  /** Short page top for pages whose content should show straight away. */
  compact?: boolean | undefined;
  children?: ReactNode | undefined;
}) {
  return (
    <IntroShell aside={aside} compact={compact}>
      <IntroHead eyebrow={eyebrow} marker={marker} intro={intro} title={title} compact={compact}>
        {children}
      </IntroHead>
    </IntroShell>
  );
}

/** Older page-top API; renders the shared `PageIntroduction` so every page top matches. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <PageIntroduction eyebrow={eyebrow} title={title} intro={intro}>
      {children}
    </PageIntroduction>
  );
}

/**
 * Sticky secondary navigation under the main bar. Page items light up on their own
 * address and its children; section items light up as their section is read.
 */
export function SectionNav({
  items,
  activeHash,
  label = "Section navigation",
}: {
  items: readonly SectionNavItem[];
  activeHash?: string | null;
  label?: string | undefined;
}) {
  const path = useActivePath();
  // "About Us sections" → "About Us": the page name shown at the start of the bar.
  const title = label.replace(/\s+sections?$/i, "");
  const listRef = useRef<HTMLUListElement>(null);

  // On narrow screens, slide the lit item into view inside the bar (never moves the page).
  useEffect(() => {
    const list = listRef.current;
    // A lit page link carries aria-current="page" (the router's own value); a lit section carries "true".
    const lit = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !lit) return;
    const left = lit.offsetLeft; // the list is the positioned parent
    if (left < list.scrollLeft || left + lit.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: Math.max(0, left - 16), behavior: "smooth" });
    }
  }, [activeHash, path]);

  return (
    <nav
      aria-label={label}
      className="sticky top-16 z-40 border-b bg-card shadow-[0_8px_20px_-16px_color-mix(in_oklab,var(--foreground)_35%,transparent)]"
    >
      <div className="mx-auto flex max-w-7xl items-stretch px-6">
        {title !== label && (
          <p className="hidden shrink-0 items-center gap-3 pr-6 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-primary md:flex">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            {title}
            <span aria-hidden className="ml-3 h-5 w-px bg-border" />
          </p>
        )}
        <ul ref={listRef} className="relative -mx-3 flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] md:mx-0">
          {items.map((item) => {
            // A link to another page is lit on that page (or while its `spy` section is read); a section is lit while it is read.
            const reading = activeHash != null && (item.spy === activeHash || (!item.to && item.hash === activeHash));
            const on = reading || (!!item.to && !item.hash && isActivePath(path, item.to));
            const classes = `relative flex h-12 items-center whitespace-nowrap px-3 text-sm font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors sm:px-4 sm:after:inset-x-4 ${
              on
                ? "text-primary after:bg-accent"
                : "text-muted-foreground after:bg-transparent hover:text-primary hover:after:bg-border"
            }`;

            return (
              <li key={item.label} className="shrink-0">
                {item.to ? (
                  <Link
                    to={item.to}
                    {...(item.hash ? { hash: item.hash } : {})}
                    className={classes}
                    aria-current={on ? "true" : undefined}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a href={`#${item.hash}`} className={classes} aria-current={on ? "true" : undefined}>
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

/** "Parent › current" trail shown above a page so its place in the site is clear. */
export function PageBreadcrumb({
  parent,
  current,
}: {
  parent: { label: string; to: string };
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="bg-secondary">
      <ol className="mx-auto flex max-w-7xl items-center gap-1.5 px-6 pt-6 text-sm text-muted-foreground">
        <li>
          <Link to={parent.to} className="font-semibold hover:text-primary">
            {parent.label}
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight className="h-4 w-4" />
        </li>
        <li aria-current="page" className="font-semibold text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}

/** "Our Work › <current>" trail shown above a focus-area page. */
export function FocusBreadcrumb({ current }: { current: string }) {
  return <PageBreadcrumb parent={{ label: "Our Work", to: "/our-work" }} current={current} />;
}

/** Any address listed in `focusAreaPaths`, plus the Our Work landing page itself. */
export type FocusAreaPath = (typeof focusAreaPaths)[keyof typeof focusAreaPaths];

export type RelatedArea = {
  readonly t: string;
  readonly to: FocusAreaPath | "/our-work";
  readonly hash?: string;
  readonly photo: string;
  readonly photoAlt: string;
};

/** Closing "Explore Related Focus Areas." photo-card row shared by focus-area pages. */
export function RelatedFocusAreas({ title, areas }: { title: string; areas: readonly RelatedArea[] }) {
  return (
    <Section id="related-areas">
      <div className="max-w-3xl">
        <Eyebrow>Related Areas</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {areas.map((a) => (
          <li key={a.t}>
            <Link
              to={a.to}
              {...(a.hash ? { hash: a.hash } : {})}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] md:aspect-[4/5]"
            >
              <SafeImage
                src={a.photo}
                alt={a.photoAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 bg-muted/30"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-hero via-hero/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-hero-foreground">
                <span className="font-display text-2xl font-extrabold leading-tight">{a.t}</span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const partnerWays = [
  "Learn about our programmes",
  "Explore partnerships",
  "Share an idea for working together",
];

export function CtaBand() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-hero text-hero-foreground shadow-xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12 lg:p-14">
            <Eyebrow light>Partner With Us</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
              Be Part of Community-Led Rural Development
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-hero-muted">
              Connect with READS to learn about our programmes, explore partnerships or share an idea for working together.
            </p>
            <ul className="mt-8 space-y-3">
              {partnerWays.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-semibold">{w}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-display font-bold text-accent-foreground shadow-lg transition hover:brightness-105"
              >
                Contact READS <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={contact.emailHref} className="inline-flex items-center gap-2 text-sm font-semibold text-hero-muted transition hover:text-accent">
                <Mail className="h-4 w-4" /> {contact.email}
              </a>
            </div>
          </div>
          <div className="relative min-h-[18rem] lg:min-h-full">
            <SafeImage
              src="/images/hero/hero-slide-5-community.jpg"
              alt="Community members gathered in an open field"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover bg-muted/30"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
