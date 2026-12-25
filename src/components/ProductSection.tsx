import Link from "next/link";
import type { ProductSection as Section } from "@/content/types";
import { SectionStar } from "./SectionStar";
import { SectionHeading } from "./SectionHeading";

/**
 * A product family (comptes, épargne…): heading on the left, offers as plain rows on the right,
 * separated by hairlines. No cards: one quiet, even layout for every section. Below lg every section
 * stays white (no grey bands), so the page scrolls as one continuous flow; the tint returns from lg.
 */
export function ProductSection({ section, tinted = false }: { section: Section; tinted?: boolean }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-titre`} className={tinted ? "relative isolate overflow-hidden lg:bg-tint" : undefined}>
      {tinted ? <SectionStar /> : null}
      <div className="container-sb grid gap-8 py-10 sm:py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-20">
        <SectionHeading id={`${section.id}-titre`} title={section.title} text={section.text} />
        <ul className="divide-y divide-line border-y border-line">
          {section.offers.map((o) => (
            <li key={o.id} className="grid gap-4 py-7 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10">
              <div>
                <h3 className="text-xl font-semibold">{o.title}</h3>
                <p className="mt-2 max-w-[52ch] text-neutral-700">{o.text}</p>
                <Link href={o.cta.href} className="text-link mt-4 inline-block text-sm">
                  {o.cta.label}
                </Link>
              </div>
              <p className="sm:text-right">
                <span className="amount block text-2xl text-navy">{o.price}</span>
                <span className="text-sm text-neutral-600">{o.priceNote}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
