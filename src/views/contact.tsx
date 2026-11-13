"use client";

import { createFileRoute, Link } from "@/lib/router";
import { useState } from "react";
import { ArrowRight, Briefcase, Check, Clock, Handshake, HeartHandshake, Mail, MapPin, Phone, Send } from "lucide-react";
import { Eyebrow, Section } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { contact, contactPage } from "@/lib/site";
import { buildContactMailto, type ContactMessage } from "@/lib/contact-mailto";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — READS, Jashpur" },
      {
        name: "description",
        content:
          "Have a question, want to know more about our work or explore opportunities to collaborate? Get in touch with READS in Jashpur, Chhattisgarh.",
      },
      { property: "og:title", content: "Contact Us — READS, Jashpur" },
      {
        property: "og:description",
        content: "Tiwari Colony, Darbari Toli, Block & District Jashpur, Chhattisgarh. +91-9406125101.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const input =
  "h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** The mark each enquiry desk carries on its card. */
function enquiryIcon(q: (typeof contactPage.enquiries)[number]) {
  if (q.href?.startsWith("mailto")) return Mail;
  switch (q.to) {
    case "/career":
      return Briefcase;
    case "/donate":
      return HeartHandshake;
    default:
      return Handshake;
  }
}

const mapsQuery = encodeURIComponent(
  "Rural Education and Development Society, Tiwari Colony, Darbari Toli, Jashpur, Chhattisgarh",
);

function ContactPage() {
  const [form, setForm] = useState<ContactMessage>({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("ready");
    window.location.assign(buildContactMailto(form));
  };

  return (
    <SiteShell>
      {/* SECTION 01 — Typography-led introduction with the essentials beside it */}
      <section className="page-intro relative overflow-hidden border-b bg-secondary">
        <div className="home-hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
          <div className="hero-rise max-w-2xl">
            <Eyebrow>{contactPage.eyebrow}</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              {contactPage.titleLead} <span className="text-primary">{contactPage.titleAccent}</span>
            </h1>
            <span aria-hidden className="mt-6 block h-1 w-14 rounded-full bg-accent" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {contactPage.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Call Us
              </a>
              <a
                href={contact.emailHref}
                className="inline-flex items-center gap-2 rounded-md border px-6 py-3 font-display font-bold hover:bg-background"
              >
                <Mail className="h-4 w-4" /> Email Us
              </a>
            </div>
          </div>

          {/* Office information, shown at the top so nothing essential needs scrolling */}
          <div className="rounded-2xl border bg-card p-7 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              READS Office
            </p>
            <dl className="mt-5 divide-y">
              <div className="flex gap-4 py-4 first:pt-0">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-sm font-bold">Office Address</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-sm font-bold">Phone</dt>
                  <dd className="mt-1 text-sm">
                    <a href={contact.phoneHref} className="font-semibold text-primary underline underline-offset-2">
                      {contact.phone}
                    </a>
                    <span className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> {contact.hours}
                    </span>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-4 last:pb-0">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-sm font-bold">Email</dt>
                  <dd className="mt-1 text-sm">
                    <a href={contact.emailHref} className="font-semibold text-primary underline underline-offset-2">
                      {contact.email}
                    </a>
                    <span className="mt-1 block text-muted-foreground">
                      For general enquiries &amp; partnerships
                    </span>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* SECTION 02 — Where to send what */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow>Where to send what</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Reach the right desk.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Four ways in, depending on what you need from us.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactPage.enquiries.map((q) => {
            const Icon = enquiryIcon(q);
            const link = "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4";
            return (
              <li key={q.t} className="rounded-2xl border bg-card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 font-display text-base font-extrabold">{q.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{q.d}</p>
                {q.href ? (
                  <a href={q.href} className={link}>
                    {q.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : (
                  <Link to={q.to ?? "/contact"} className={link}>
                    {q.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 
        ========================================================================
        SECTION 03 — Contact form
        (Commented out for frontend-only mode — can be renewed/restored easily)
        ========================================================================
      <Section tinted>
        <div className="max-w-2xl">
          <Eyebrow>Contact Form</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Send Us a Message.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Fill in the details below and we will get back to you.
          </p>
        </div>

        <form onSubmit={submit} className="mt-10 max-w-3xl rounded-2xl border bg-card p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Full Name <span className="text-destructive">*</span>
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={set("name")}
                placeholder="Your full name"
                className={`mt-1 ${input}`}
              />
            </label>
            <label className="text-sm font-semibold">
              Email Address <span className="text-destructive">*</span>
              <input
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                className={`mt-1 ${input}`}
              />
            </label>
            <label className="text-sm font-semibold">
              Phone Number
              <input
                type="tel"
                maxLength={20}
                value={form.phone}
                onChange={set("phone")}
                placeholder="+91-9876543210"
                className={`mt-1 ${input}`}
              />
            </label>
            <label className="text-sm font-semibold">
              Subject
              <input
                maxLength={150}
                value={form.subject}
                onChange={set("subject")}
                placeholder="What is this about?"
                className={`mt-1 ${input}`}
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold">
            Your Message <span className="text-destructive">*</span>
            <textarea
              required
              rows={5}
              maxLength={2000}
              value={form.message}
              onChange={set("message")}
              placeholder="Tell us about your query, partnership proposal, or visit request..."
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            Open Email App
          </button>
          {status === "ready" && (
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm font-semibold text-primary">
              <Check className="h-4 w-4" /> Your message is ready in your email app. Send it there to reach READS.
            </p>
          )}
        </form>
      </Section>
      */}

      {/* SECTION 04 — Find us */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow>Find Us</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Visit Our Office.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {contact.addressLines.join(", ")}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border shadow-sm">
          <iframe
            title="Map showing the READS office in Jashpur, Chhattisgarh"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-6 inline-flex items-center gap-2 font-display font-bold text-primary"
        >
          <MapPin className="h-4 w-4" /> Open in Google Maps
        </a>
      </Section>
    </SiteShell>
  );
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
