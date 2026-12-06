import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TextSections } from "@/components/TextSections";
import { Watermark } from "@/components/Watermark";
import { legalHero, legalSections } from "@/content/mentions-legales";

export const metadata: Metadata = { title: "Mentions légales", description: legalHero.text };

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero {...legalHero} links={legalSections.flatMap((s) => (s.id ? [{ label: s.title, href: `#${s.id}` }] : []))} />
      <div className="container-sb grid gap-16 py-12 sm:py-16 lg:py-20 xl:grid-cols-[1fr_20rem]">
        <TextSections sections={legalSections} />
        <Watermark className="sticky top-32 hidden w-full self-start xl:block" />
      </div>
    </>
  );
}
