import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ScrollRestoration } from "@/components/layout/ScrollRestoration";
import "@/styles.css";

// Set NEXT_PUBLIC_SITE_URL to the address the site is served from, so share links and
// canonical addresses point at it.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.readsorg.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "READS — Rural Education & Development Society",
  description: "Building stronger livelihoods for rural and tribal communities in Northern Chhattisgarh.",
  openGraph: { type: "website", siteName: "READS" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <GoogleAnalytics />
        <ScrollRestoration />
        {children}
      </body>
    </html>
  );
}
