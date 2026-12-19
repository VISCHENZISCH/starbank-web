"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

const THRESHOLD = 24;

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * On the home page the header floats over the hero photo and turns solid once the page scrolls,
 * or as soon as a menu opens. Everywhere else it stays solid.
 */
export function HeaderBar({ children }: { children: ReactNode }) {
  const overlay = usePathname() === "/";
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > THRESHOLD, () => false);
  const solid = !overlay || scrolled;

  return (
    <header
      className={`on-dark sticky top-0 z-40 border-b text-white transition-colors duration-300 has-[#menu-mobile:not([hidden])]:border-white/10 has-[#menu-mobile:not([hidden])]:bg-night has-[[aria-expanded=true]]:bg-night ${
        solid ? "border-white/10 bg-night" : "border-transparent bg-transparent"
      }`}
    >
      {children}
    </header>
  );
}
