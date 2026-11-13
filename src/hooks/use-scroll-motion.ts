import { useEffect, type RefObject } from "react";

/**
 * GSAP scroll motion for a page section tree. Elements opt in with data attributes:
 * - data-reveal          fade + rise when scrolled into view
 * - data-reveal-stagger  its direct children rise one after another
 * - data-parallax="12"   image drifts vertically (yPercent) while scrolling
 * - data-count="20500"   number counts up from 0 (keeps any non-digit prefix/suffix of its text)
 * - data-split           words of the heading slide up one by one
 * Everything renders fully without JS; motion is skipped for prefers-reduced-motion.
 */
export function useScrollMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    let refreshTimer: NodeJS.Timeout | undefined;
    const pendingImgs: HTMLImageElement[] = [];
    let onImgLoad: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = <T extends Element = HTMLElement>(s: string) => Array.from(el.querySelectorAll<T & HTMLElement>(s));

        q("[data-split]").forEach((h) => {
          if (!h.dataset["splitDone"]) {
            const walk = (node: Node) => {
              Array.from(node.childNodes).forEach((c) => {
                if (c.nodeType === 3) {
                  const frag = document.createDocumentFragment();
                  (c.textContent ?? "").split(/(\s+)/).forEach((w) => {
                    if (!w) return;
                    if (/^\s+$/.test(w)) return frag.append(w);
                    const outer = document.createElement("span");
                    outer.className = "split-word";
                    const inner = document.createElement("span");
                    inner.className = "split-inner";
                    inner.textContent = w;
                    outer.append(inner);
                    frag.append(outer);
                  });
                  c.replaceWith(frag);
                } else walk(c);
              });
            };
            walk(h);
            h.dataset["splitDone"] = "1";
          }
          gsap.from(h.querySelectorAll(".split-inner"), {
            yPercent: 110,
            duration: 1,
            ease: "power4.out",
            stagger: 0.06,
            scrollTrigger: { trigger: h, start: "top 88%" },
          });
        });

        q("[data-reveal]").forEach((n) =>
          gsap.from(n, {
            y: 48,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            delay: Number(n.dataset["reveal"]) || 0,
            scrollTrigger: { trigger: n, start: "top 88%", once: true },
          }),
        );

        q("[data-reveal-stagger]").forEach((n) =>
          gsap.from(n.children, {
            y: 60,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: n, start: "top 85%", once: true },
          }),
        );

        q("[data-parallax]").forEach((n) =>
          gsap.fromTo(
            n,
            { yPercent: -Number(n.dataset["parallax"] || 10) },
            {
              yPercent: Number(n.dataset["parallax"] || 10),
              ease: "none",
              scrollTrigger: { trigger: n.parentElement ?? n, start: "top bottom", end: "bottom top", scrub: true },
            },
          ),
        );

        q("[data-count]").forEach((n) => {
          const target = Number(n.dataset["count"]);
          const text = n.textContent ?? "";
          const prefix = text.match(/^[^\d]*/)?.[0] ?? "";
          const suffix = text.match(/[^\d,]*$/)?.[0] ?? "";
          const obj = { v: 0 };
          n.textContent = `${prefix}0${suffix}`;
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: { trigger: n, start: "top 90%" },
            onUpdate: () => {
              n.textContent = `${prefix}${Math.round(obj.v).toLocaleString("en-US")}${suffix}`;
            },
          });
        });
      });

      if (cancelled) {
        mm.revert();
        return;
      }
      ctx = mm;

      const debouncedRefresh = () => {
        if (refreshTimer) clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 100);
      };
      onImgLoad = debouncedRefresh;
      el.querySelectorAll("img").forEach((img) => {
        if (!img.complete) {
          pendingImgs.push(img);
          img.addEventListener("load", debouncedRefresh, { once: true });
          img.addEventListener("error", debouncedRefresh, { once: true });
        }
      });

      ScrollTrigger.refresh();
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);
    })();

    return () => {
      cancelled = true;
      if (refreshTimer) clearTimeout(refreshTimer);
      if (onImgLoad) {
        const handler = onImgLoad;
        pendingImgs.forEach((img) => img.removeEventListener("load", handler));
      }
      ctx?.revert();
    };
  }, [root]);
}
