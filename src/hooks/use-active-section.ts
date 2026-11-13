import { useEffect, useState } from "react";
import { useRouterState } from "@/lib/router";

/**
 * Which in-page section is currently being read. Pass a module-level array so the
 * observer is not rebuilt on every render.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  return active;
}

/** The address currently showing, for highlighting navigation items. */
export function useActivePath() {
  return useRouterState({ select: (s) => s.location.pathname });
}

/** A navigation item is lit on its own address and on every address below it. */
export function isActivePath(path: string, to: string) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}
