"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * Floating shortcut to the contact page, bottom right on every page. Below lg it steps aside while the
 * page scrolls down, so it never sits on the text being read, and comes back as soon as it scrolls up.
 */
export function ChatButton() {
  const [away, setAway] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setAway(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/contact"
      aria-label="Nous écrire"
      title="Nous écrire"
      className={`fixed right-4 bottom-4 z-30 flex size-13 items-center justify-center rounded-full bg-orange text-night shadow-float ring-4 ring-white/80 transition-[background-color,translate,opacity] hover:bg-orange-bright focus-visible:translate-y-0 focus-visible:opacity-100 active:translate-y-px sm:right-8 sm:bottom-8 sm:size-14 ${
        away ? "max-lg:translate-y-24 max-lg:opacity-0" : ""
      }`}
    >
      <Icon name="chat" className="size-7" />
    </Link>
  );
}
