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
            <li key={o.id} className="grid grid-cols-[1fr_auto] gap-x-5 py-6 sm:items-end sm:gap-x-10 sm:py-7">
              {/* Phones: title and price share the first line, text and link take the full width under them. */}
              <div className="contents sm:block">
                <h3 className="text-xl font-semibold">{o.title}</h3>
                <p className="col-span-2 mt-2 max-w-[52ch] text-neutral-700">{o.text}</p>
                <Link href={o.cta.href} className="text-link col-span-2 mt-1 inline-flex min-h-11 items-center justify-self-start text-[0.94rem] sm:mt-2 sm:text-sm">
                  {o.cta.label}
                </Link>
              </div>
              <p className="col-start-2 row-start-1 max-w-[9.5rem] text-right leading-snug sm:max-w-none sm:leading-relaxed">
                <span className="amount block text-xl text-navy sm:text-2xl">{o.price}</span>
                <span className="text-sm text-neutral-600">{o.priceNote}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
