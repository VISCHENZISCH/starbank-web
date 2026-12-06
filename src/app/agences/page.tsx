import type { Metadata } from "next";
import { AgencyList } from "@/components/AgencyList";
import { BeninMap } from "@/components/BeninMap";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { agencies, agenciesHero, agencyServices } from "@/content/agences";

export const metadata: Metadata = { title: "Agences et DAB", description: agenciesHero.text };

export default function AgencesPage() {
  return (
    <>
      <PageHero {...agenciesHero} />
      <section aria-labelledby="liste-titre" className="container-sb grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <SectionHeading id="liste-titre" title="Adresses et horaires" />
          <div className="mt-8">
            <AgencyList agencies={agencies} />
          </div>
        </div>
        <div className="-mx-5 w-auto self-start border-y border-sb-300 bg-sb-50 px-3 py-6 sm:mx-auto sm:w-full sm:max-w-lg sm:rounded-2xl sm:border-0 sm:p-8 sm:ring-1 sm:ring-sb-300">
          <BeninMap agencies={agencies} showSource />
        </div>
      </section>
      <section aria-labelledby="services-agence-titre" className="bg-sb-50">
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
