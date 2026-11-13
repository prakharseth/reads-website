"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Ensures page scroll is reset to top on client-side route transitions,
 * mimicking TanStack Router's built-in scroll restoration and resolving
 * Next.js client-side lazy image intersection observer calculation bugs.
 */
export function ScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
    // If navigation targets a section anchor (#...), let the browser jump there.
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    // Trigger scroll and resize events after layout stabilizes to wake up
    // browser native lazy-loading and recalculate intersection boundaries.
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("scroll"));
      window.dispatchEvent(new Event("resize"));
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

