import Link from "next/link";
import { quickLinks } from "@/content/home";

/** Short list of shortcuts: one plain row per destination, hairlines in between. */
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
              <Link href={l.href} className="flex min-h-14 items-center py-3 text-lg text-ink transition-colors hover:text-orange-deep">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
