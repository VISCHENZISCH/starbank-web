import Link from "next/link";
import type { ProductSection as Section } from "@/content/types";
import { SectionStar } from "./SectionStar";
import { SectionHeading } from "./SectionHeading";
import { SectionWaves } from "./Wave";

/**
 * A product family (comptes, épargne…): heading on the left, offers as plain rows on the right,
 * separated by hairlines. No cards: one quiet, even layout for every section. Below lg every section
 * stays white (no grey bands), so the page scrolls as one continuous flow; the tint returns from lg.
 */
export function ProductSection({ section, tinted = false }: { section: Section; tinted?: boolean }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-titre`} className={tinted ? "relative isolate overflow-hidden lg:bg-tint" : undefined}>
      {tinted ? <SectionWaves className="max-lg:hidden" /> : null}
      <div className={`container-sb grid gap-8 py-10 sm:py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 ${tinted ? "lg:py-32" : "lg:py-20"}`}>
        {/* From lg the star fills the empty space under the heading; below, it sits in the section corner. */}
        <div className="lg:relative">
          <SectionHeading id={`${section.id}-titre`} title={section.title} text={section.text} />
          {tinted ? <SectionStar className="lg:top-auto lg:right-auto lg:bottom-0 lg:left-0 lg:w-64" /> : null}
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {section.offers.map((o) => (
            <li key={o.id} className="grid grid-cols-[1fr_auto] gap-x-5 py-6 sm:items-end sm:gap-x-10 sm:py-7">
              {/* Phones: title and price share the first line, text and link take the full width under them. */}
              <div className="contents sm:block">
                <h3 className="text-xl font-semibold">{o.title}</h3>
                <p className="col-span-2 mt-2 max-w-[52ch] text-neutral-700">{o.text}</p>
                <Link href={o.cta.href} className="btn-secondary col-span-2 mt-5 justify-self-start">
                  {o.cta.label}
                </Link>
              </div>
              <p className="col-start-2 row-start-1 max-w-[9.5rem] text-right leading-snug sm:max-w-none sm:leading-relaxed">
                <span className="amount block text-xl text-navy sm:text-2xl">{o.price}</span>
                <span className="text-[0.9rem] text-neutral-600">{o.priceNote}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
