"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { countries } from "@/content/site";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

/** Country switcher of the top bar: the current site, then the other countries (not online yet). */
export function CountrySelect({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = countries.find((c) => c.current) ?? countries[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-10 cursor-pointer items-center gap-2 text-[0.8rem] font-semibold tracking-[0.04em] text-white/85 uppercase transition-colors hover:text-white aria-expanded:text-white lg:text-xs lg:tracking-[0.08em]"
      >
        <Flag code={current.code} />
        {current.name}
        <span className="sr-only">, changer de pays</span>
        <Icon name="chevron" className={`size-3.5 transition-transform ${open ? "-rotate-90" : "rotate-90"}`} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="absolute top-full right-0 z-50 mt-1 w-[min(34rem,calc(100vw-2.5rem))] bg-white p-5 text-left font-normal tracking-normal text-ink normal-case shadow-lift ring-1 ring-neutral-200 [--focus:var(--color-orange-deep)]"
      >
        <p className="text-xs font-semibold tracking-[0.1em] text-neutral-600 uppercase">StarBank dans la zone UEMOA</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
          {countries.map((c) => (
            <li key={c.code}>
              {c.current ? (
                <Link href="/" aria-current="true" onClick={() => setOpen(false)} className="flex min-h-10 items-center gap-2.5 text-sm font-semibold text-navy">
                  <Flag code={c.code} />
                  {c.name}
                </Link>
              ) : (
                <span className="flex min-h-10 items-center gap-2.5 text-sm text-neutral-700">
                  <Flag code={c.code} className="h-4 w-6 opacity-70" />
                  <span>
                    {c.name}
                    <span className="block text-xs leading-tight text-neutral-600">Bientôt</span>
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
