import type { Metadata } from "next";
import { FeatureGrid } from "@/components/FeatureGrid";
import { KeyFigures } from "@/components/KeyFigures";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { SectionStar } from "@/components/SectionStar";
import { SectionWaves } from "@/components/Wave";
import { aboutHero, annualReport, governance, history, project } from "@/content/a-propos";

export const metadata: Metadata = { title: "À propos", description: aboutHero.text };

export default function AProposPage() {
  return (
    <>
      <PageHero {...aboutHero} />
      <section id={project.id} aria-labelledby="projet-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading id="projet-titre" title={project.title} />
          <div className="space-y-5 text-lg text-neutral-700">
            {project.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <FeatureGrid items={project.items} />
        </div>
      </section>
      <section aria-labelledby="histoire-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionStar />
        <SectionWaves />
        <div className="container-sb py-20 sm:py-24 lg:py-32">
          <SectionHeading id="histoire-titre" title={history.title} />
          <div className="mt-10">
            <Timeline items={history.milestones} />
          </div>
        </div>
      </section>
      <section id={governance.id} aria-labelledby="gouvernance-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="gouvernance-titre" title={governance.title} text={governance.text} />
        <div className="mt-10">
          <FeatureGrid items={governance.items} columns={4} />
        </div>
      </section>
      <section id={annualReport.id} aria-labelledby="rapport-titre" className="container-sb border-t border-line py-12 sm:py-16 lg:py-20">
        <SectionHeading id="rapport-titre" title={annualReport.title} text={annualReport.text} />
        <div className="mt-10">
          <KeyFigures figures={annualReport.figures} />
        </div>
        <p className="mt-6 text-neutral-700">{annualReport.note}</p>
      </section>
    </>
  );
}
