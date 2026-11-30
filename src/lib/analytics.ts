export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-RSVDE643P0";

type GtagCommand = "config" | "event" | "js" | "set";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: GtagCommand,
      targetOrDate: string | Date,
      params?: Record<string, string | number | boolean | undefined>,
    ) => void;
  }
}

/**
 * Safely forwards a custom event to Google Analytics 4 when gtag is ready.
 */
export function trackEvent(
  action: string,
  params?: Record<string, string | number | boolean | undefined>,
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", action, params);
}

