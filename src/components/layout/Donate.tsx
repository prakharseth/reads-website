import { Link } from "@/lib/router";
import {
  ArrowRight,
  Droplets,
  HeartHandshake,
  ScanLine,
  Smartphone,
  Sprout,
  Users,
  Wallet,
} from "lucide-react";
import { Eyebrow } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { donateCauses, homePage, org, payment } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

const causeIcons = [Sprout, Droplets, Users];

export const donateSteps = [
  { icon: Smartphone, t: "Open any UPI app" },
  { icon: ScanLine, t: "Scan the QR code" },
  { icon: Wallet, t: "Enter an amount and pay" },
] as const;

/** The READS UPI QR code — the only payment detail shown anywhere on the site. */
export function DonateQrCard({
  className = "",
  showSteps = true,
}: {
  className?: string;
  showSteps?: boolean;
}) {
  return (
    <div
      className={`donate-qr-card relative rounded-[2rem] border bg-card p-6 text-center sm:p-8 ${className}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 font-display text-sm font-bold text-primary-foreground">
        <ScanLine className="h-4 w-4" /> {payment.heading}
      </span>
      <div className="mx-auto mt-6 w-full max-w-[16rem] rounded-2xl border-2 border-dashed border-primary/30 bg-background p-3">
        <SafeImage
          src={payment.qr}
          alt={`${org.name} donation QR code`}
          fallbackSrc="/images/pnb-upi-qr.png"
          className="aspect-square w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
      <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
        Works with {payment.apps}.
      </p>
      {showSteps && (
        <ol className="mt-6 grid grid-cols-3 gap-2 border-t pt-6">
          {donateSteps.map((s, i) => (
            <li
              key={s.t}
              className="flex flex-col items-center gap-2 text-xs font-semibold leading-snug text-foreground"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft text-primary">
                <s.icon className="h-4 w-4" />
              </span>
              <span>
                <span className="text-primary">{i + 1}.</span> {s.t}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** Home-page donation section: why to give (what it funds) beside where to give (the QR code), in one framed panel. */
export function SupportSection() {
  const s = homePage.support;
  return (
    <section id="support" aria-labelledby="support-title" className="scroll-mt-24 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div
          data-reveal
          className="support-frame grid overflow-hidden rounded-[2rem] border bg-card lg:grid-cols-[1.25fr_1fr]"
        >
          {/* Why to give */}
          <div className="p-7 sm:p-10 lg:p-14">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h2 id="support-title" className="mt-3 text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
              {s.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{s.intro}</p>

            <h3 className="mt-9 text-xs font-bold uppercase tracking-[0.16em] text-primary">Where your gift goes</h3>
            <ul data-reveal-stagger className="mt-3 divide-y border-y">
              {donateCauses.map((c, i) => {
                const Icon = causeIcons[i % causeIcons.length] ?? Sprout;
                return (
                  <li key={c.t} className="flex gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display font-bold">{c.t}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{c.d}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild size="lg" className="h-12 px-7 font-display font-bold">
                <Link to="/donate">
                  <HeartHandshake /> Donate to READS
                </Link>
              </Button>
              {/* Receipt request link (commented out for frontend-only mode - can be re-enabled in the future)
              <Link
                to="/donate"
                hash="receipt"
                className="group inline-flex items-center gap-2 font-display text-sm font-bold text-primary"
              >
                Already donated? Get a receipt
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              */}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{s.trust}</p>
          </div>

          {/* Where to give */}
          <div className="support-panel flex flex-col items-center justify-center px-7 py-10 text-center text-hero-foreground sm:px-10 lg:py-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/20 bg-hero-foreground/10 px-4 py-1.5 font-display text-sm font-bold">
              <ScanLine className="h-4 w-4 text-accent" /> {payment.heading}
            </span>
            <div className="mt-6 w-full max-w-[15rem] rounded-2xl bg-card p-3 shadow-xl">
              <SafeImage
                src={payment.qr}
                alt={`${org.name} donation QR code`}
                fallbackSrc="/images/pnb-upi-qr.png"
                className="aspect-square w-full object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-hero-muted">Works with {payment.apps}.</p>
            <ol className="mt-7 grid w-full max-w-sm grid-cols-3 gap-3 border-t border-hero-foreground/15 pt-6">
              {donateSteps.map((step, i) => (
                <li key={step.t} className="flex flex-col items-center gap-2 text-xs font-semibold leading-snug">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground">
                    <step.icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="text-accent">{i + 1}.</span> {step.t}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
