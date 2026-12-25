import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TextSections } from "@/components/TextSections";
import { SectionStar } from "@/components/SectionStar";
import { legalHero, legalSections } from "@/content/mentions-legales";

export const metadata: Metadata = { title: "Mentions légales", description: legalHero.text };

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero {...legalHero} links={legalSections.flatMap((s) => (s.id ? [{ label: s.title, href: `#${s.id}` }] : []))} />
      <div className="relative isolate overflow-hidden">
        <SectionStar className="top-5 sm:top-24" />
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <TextSections sections={legalSections} />
        </div>
      </div>
    </>
  );
}
