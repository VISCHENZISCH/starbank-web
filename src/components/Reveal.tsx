"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Sections fade and rise into place as they enter the viewport (the first one, hero or banner, only fades).
 * The `js-reveal` class is set on <html> before first paint by `revealBootScript` (see layout), so nothing
 * flashes; this component then reveals sections as they scroll in. Re-runs on each client navigation.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.revealReady = "";
    if (!root.classList.contains("js-reveal")) return;

    const sections = [...document.querySelectorAll<HTMLElement>("main section, main [data-reveal]")].filter(
      (el) => !el.parentElement?.closest("main section"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          observer.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

/**
 * Inline, before first paint: opt in to reveal animations unless motion is reduced.
 * Safety net: if the app has not hydrated after 2.5 s, drop the class so content never stays hidden.
 */
export const revealBootScript = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("js-reveal");setTimeout(function(){if(!("revealReady" in d.dataset))d.classList.remove("js-reveal")},2500)})();`;
