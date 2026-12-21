import Link from "next/link";
import { quickLinks } from "@/content/home";

/** Short list of shortcuts: one row per destination, a round arrow, hairlines in between. */
export function QuickLinks() {
  return (
    <section aria-labelledby="acces-titre" className="container-sb pb-12 sm:pb-16 lg:pb-20">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 id="acces-titre" className="h-sub">
          {quickLinks.title}
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {quickLinks.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex min-h-14 items-center gap-4 py-3 text-lg text-ink transition-colors hover:text-navy">
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors group-hover:bg-gold group-hover:text-night">
                  <svg viewBox="0 0 24 24" className="size-4">
                    <path d="M6.5 12h11M13 7.5l4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
