"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Smooth, inertial page scrolling (Lenis). Anchor links (#comptes…) glide too, offset for the sticky header.
 * Skipped entirely under prefers-reduced-motion: the page then scrolls natively.
 * Scrollable panels that must keep native scrolling carry data-lenis-prevent.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      // Sticky header: 64 px stay on screen on mobile, 124 px from lg (two rows each).
      anchors: { offset: window.innerWidth < 1024 ? -80 : -140 },
      autoToggle: true,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
