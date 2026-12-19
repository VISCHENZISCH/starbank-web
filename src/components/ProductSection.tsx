import type { ProductSection as Section } from "@/content/types";
import { OfferCard } from "./OfferCard";
import { SectionHeading } from "./SectionHeading";

export function ProductSection({ section, tinted = false }: { section: Section; tinted?: boolean }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-titre`} className={tinted ? "bg-tint" : "bg-white"}>
      <div className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id={`${section.id}-titre`} title={section.title} text={section.text} />
        <ul className="mt-8 -mx-5 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {section.offers.map((o) => (
            <li key={o.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <OfferCard offer={o} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
