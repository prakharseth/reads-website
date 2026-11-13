import { Facebook, HeartHandshake, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Link } from "@/lib/router";
import { contact, focusAreaPaths, focusAreas, org, socials } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

const socialIcon: Record<string, typeof Instagram> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
  LinkedIn: Linkedin,
};

/** Where a reader goes next: the pages the top bar does not carry. */
export const getInvolved = [
  { label: "Donate", to: "/donate" },
  { label: "Career & Opportunities", to: "/career" },
  { label: "Our Partners", to: "/partners" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div aria-hidden className="h-1 bg-accent" />
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-14 px-6 py-16 lg:grid-cols-[1.35fr_1.5fr_0.85fr_1.05fr]">
        {/* Who we are */}
        <div>
          <div className="flex items-center gap-3">
            <SafeImage src={org.logo} alt={`${org.name} logo`} fallbackSrc="/images/reads-logo.png" loading="lazy" decoding="async" className="h-11 w-11 rounded-full object-cover" />
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-hero-foreground">
                {org.name}
              </span>
              <span className="block text-xs font-medium text-hero-muted">{org.fullName}</span>
            </span>
          </div>
          <p className="mt-5 max-w-sm leading-relaxed text-hero-muted">
            Working with tribal and farming communities to strengthen livelihoods, promote sustainable agriculture and
            support rural development.
          </p>
          <ul className="mt-7 flex gap-3">
            {socials.map((s) => {
              const Icon = socialIcon[s.label] ?? Mail;
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-hero-foreground/25 transition hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Every focus area, in the order the pillars run */}
        <nav aria-label="Focus areas">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Focus Areas</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
            {focusAreas.map((f) => (
              <li key={f.slug}>
                <Link
                  to={focusAreaPaths[f.slug as keyof typeof focusAreaPaths]}
                  className="text-hero-muted transition hover:text-accent"
                >
                  {f.t}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/our-work"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-hero-foreground transition hover:text-accent"
          >
            Our Work overview
            <span aria-hidden>→</span>
          </Link>
        </nav>

        {/* Where to go next */}
        <nav aria-label="Get involved">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Get Involved</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {getInvolved.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-hero-muted transition hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* How to reach the office */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="text-hero-muted">{contact.addressLines.join(", ")}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={contact.phoneHref} className="text-hero-muted transition hover:text-accent">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={contact.emailHref} className="text-hero-muted transition hover:text-accent">
                {contact.email}
              </a>
            </li>
          </ul>

          <Link
            to="/donate"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-display text-sm font-bold text-accent-foreground transition hover:brightness-105"
          >
            <HeartHandshake className="h-4 w-4" /> Support READS
          </Link>
        </div>
      </div>

      <div className="border-t border-hero-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-hero-muted">
          <p>© READS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
