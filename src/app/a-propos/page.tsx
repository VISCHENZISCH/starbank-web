import type { Metadata } from "next";
import { FeatureGrid } from "@/components/FeatureGrid";
import { KeyFigures } from "@/components/KeyFigures";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { TextSections } from "@/components/TextSections";
import { Timeline } from "@/components/Timeline";
import { Watermark } from "@/components/Watermark";
import { aboutHero, annualReport, approval, governance, history } from "@/content/a-propos";

export const metadata: Metadata = { title: "À propos", description: aboutHero.text };

export default function AProposPage() {
  return (
    <>
      <PageHero {...aboutHero} />
      <section aria-labelledby="histoire-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="histoire-titre" title={history.title} />
        <div className="mt-10">
          <Timeline items={history.milestones} />
        </div>
      </section>
      <section id={governance.id} aria-labelledby="gouvernance-titre" className="bg-sb-50">
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <SectionHeading id="gouvernance-titre" title={governance.title} text={governance.text} />
          <div className="mt-10">
            <FeatureGrid items={governance.items} columns={4} />
          </div>
        </div>
      </section>
      <section id={annualReport.id} aria-labelledby="rapport-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="rapport-titre" title={annualReport.title} text={annualReport.text} />
        <div className="mt-10">
          <KeyFigures figures={annualReport.figures} />
        </div>
        <p className="mt-6 text-neutral-700">{annualReport.note}</p>
      </section>
      <div className="container-sb relative overflow-hidden border-t border-neutral-200 py-12 sm:py-16 lg:py-20">
        <Watermark className="absolute top-1/2 right-8 hidden w-64 -translate-y-1/2 lg:block" />
        <TextSections sections={[approval]} />
      </div>
    </>
  );
}
