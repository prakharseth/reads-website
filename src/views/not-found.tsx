"use client";

import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router";

export default function NotFoundView() {
  return (
    <SiteShell>
      <Section>
        <p className="font-display text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild className="mt-8 font-display font-bold">
          <Link to="/"><ArrowLeft /> Back to home</Link>
        </Button>
      </Section>
    </SiteShell>
  );
}
