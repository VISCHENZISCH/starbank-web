import type { Metadata } from "next";
import { AgencyList } from "@/components/AgencyList";
import { BeninMap } from "@/components/BeninMap";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionStar } from "@/components/SectionStar";
import { agencies, agenciesHero, agencyServices } from "@/content/agences";

export const metadata: Metadata = { title: "Agences", description: agenciesHero.text };

export default function AgencesPage() {
  return (
    <>
      <PageHero {...agenciesHero} />
      {/* Same layout as the fee groups: title (and map) on the left, large hairline rows on the right. */}
      <section aria-labelledby="liste-titre" className="container-sb grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16 lg:py-24">
        <div className="self-start lg:sticky lg:top-40">
          <SectionHeading id="liste-titre" title="Adresses et horaires" />
          <div className="-mx-5 mt-8 border-y border-line bg-tint px-3 py-6 sm:mx-auto sm:max-w-lg sm:rounded-md lg:mx-0 sm:border-0 sm:p-8 sm:ring-1 sm:ring-line lg:max-w-none">
            <BeninMap agencies={agencies} showSource />
          </div>
        </div>
        <AgencyList agencies={agencies} />
      </section>
      <section aria-labelledby="services-agence-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionStar />
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <SectionHeading id="services-agence-titre" title={agencyServices.title} />
          <div className="mt-10">
            <FeatureGrid items={agencyServices.items} />
          </div>
        </div>
      </section>
    </>
  );
}
