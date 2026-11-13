"use client";

import { createFileRoute } from "@/lib/router";
import { useState } from "react";
import { Check, Droplets, ExternalLink, Landmark, Sprout, Users } from "lucide-react";
import { DonateQrCard, donateSteps } from "@/components/layout/Donate";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { contact, donateCauses, donatePurposes, payment } from "@/lib/site";

const causeIcons = [Sprout, Droplets, Users];
const pillarIcons = [Sprout, Droplets, Users, Landmark];

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Support READS | Contribute to Community-Led Rural Development" },
      { name: "description", content: "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh." },
      { property: "og:title", content: "Support READS | Contribute to Community-Led Rural Development" },
      { property: "og:description", content: "Learn how to support READS' work with rural and tribal communities in Northern Chhattisgarh." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donate" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

const input =
  "h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

function DonatePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    amount: "",
    ref: "",
    purpose: donatePurposes[0].value,
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Donation Purpose: ${form.purpose}`,
      `Amount: ${form.amount || "not stated"}`,
      `UPI reference / UTR: ${form.ref || "not provided"}`,
      "",
      `Message / Notes:`,
      form.message || "(No additional note)",
    ].join("\n");
    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(
      `Donation Notification: ${form.purpose} [${form.name}]`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Support READS"
        title="Support Community-Led Rural Development"
        intro="Your support can help strengthen initiatives that respond to local priorities in sustainable agriculture, water security, women's livelihoods, community institutions and rural well-being. READS is committed to responsible use of contributions and transparent communication about supported activities."
      />

      <Section>
        <SectionHeading eyebrow="Our Work" title="Areas your support can strengthen" intro="Before making a contribution, please review the verified payment details and the applicable contribution terms. For information about a specific programme or the use of a contribution, contact READS directly." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {donateCauses.map((c, i) => {
            const Icon = causeIcons[i % causeIcons.length] ?? Sprout;
            return (
              <article key={c.t} className="rounded-2xl border bg-card p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold">{c.t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <section id="scan" className="support-band scroll-mt-24 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Donate via UPI"
              title="Payment details"
              intro={`Scan the READS UPI QR code with ${payment.apps}.`}
            />
            <ol className="mt-10 space-y-4">
              {/* Receipt step commented out while receipt form is hidden:
                  [...donateSteps, { icon: Check, t: "Share your details below for a receipt" }] */}
              {donateSteps.map((step, i) => (
                <li key={step.t} className="flex items-center gap-4 rounded-2xl border bg-card/80 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary font-display font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="font-display font-bold">{step.t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto w-full max-w-md">
            <DonateQrCard showSteps={false} />
          </div>
        </div>
      </section>

      {/* 
        ========================================================================
        DONATE RECEIPT NOTIFICATION FORM
        (Commented out for frontend-only mode — can be renewed/restored easily)
        ========================================================================
      <Section id="receipt">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contribution Receipts"
              title="Notify us of your contribution"
              intro="Already made a contribution via UPI? Share your transaction details so our accounts team can issue your receipt."
            />
          </div>
          <form onSubmit={submit} className="rounded-2xl border bg-card p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Name
                <input required value={form.name} onChange={set("name")} placeholder="Your name" className={`mt-1 ${input}`} />
              </label>
              <label className="text-sm font-semibold">
                Email
                <input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={`mt-1 ${input}`} />
              </label>
              <label className="text-sm font-semibold">
                Amount
                <input value={form.amount} onChange={set("amount")} placeholder="₹ 1,000" className={`mt-1 ${input}`} />
              </label>
              <label className="text-sm font-semibold">
                UPI reference / UTR
                <input value={form.ref} onChange={set("ref")} placeholder="Transaction reference number" className={`mt-1 ${input}`} />
              </label>
            </div>

            <div className="mt-5">
              <label className="block text-sm font-semibold">
                Select Programme Pillar
              </label>

              <div
                role="radiogroup"
                aria-label="Select Programme Pillar"
                className="mt-2.5 space-y-2"
              >
                {donatePurposes.map((p, i) => {
                  const isSelected = form.purpose === p.value;
                  const Icon = pillarIcons[i] ?? Sprout;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setForm((prev) => ({ ...prev, purpose: p.value }))}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/[0.06] shadow-xs ring-1 ring-primary"
                          : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"
                      }`}
                    >
                      <span
                        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground/30 bg-background"
                        }`}
                      >
                        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                      </span>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold transition-colors ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {p.pillar}
                      </span>

                      <span className="min-w-0 flex-1 font-display text-sm font-semibold text-foreground">
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="mt-5 block text-sm font-semibold">
              Message <span className="font-normal text-muted-foreground">(Optional)</span>
              <textarea
                rows={2}
                value={form.message}
                onChange={set("message")}
                placeholder="Optional notes or instructions..."
                className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground"
            >
              Send Contribution Details
            </button>
            {sent && (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                <Check className="h-4 w-4" /> Your email app should now be open with the details ready to send.
              </p>
            )}
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <ExternalLink className="h-4 w-4" /> Our annual report is published on the Resources page.
            </p>
          </form>
        </div>
      </Section>
      */}

      <CtaBand />
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
