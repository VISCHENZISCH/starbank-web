import type { Metadata } from "next";
import { AgencyExplorer } from "@/components/AgencyExplorer";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionStar } from "@/components/SectionStar";
import { SectionWaves } from "@/components/Wave";
import { agencies, agenciesHero, agencyServices } from "@/content/agences";

export const metadata: Metadata = { title: "Agences", description: agenciesHero.text };

export default function AgencesPage() {
  return (
    <>
      <PageHero {...agenciesHero} />
      <AgencyExplorer agencies={agencies} />
      <section aria-labelledby="services-agence-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionStar />
        <SectionWaves />
        <div className="container-sb pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-20">
          <SectionHeading id="services-agence-titre" title={agencyServices.title} />
          <div className="mt-10">
            <FeatureGrid items={agencyServices.items} />
          </div>
        </div>
      </section>
    </>
  );
}
