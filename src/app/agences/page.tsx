import type { Metadata } from "next";
import { AgencyExplorer } from "@/components/AgencyExplorer";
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
      <AgencyExplorer agencies={agencies} />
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
