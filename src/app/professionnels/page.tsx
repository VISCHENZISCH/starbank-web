import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductSection } from "@/components/ProductSection";
import { professionnelsHero, professionnelsSections } from "@/content/professionnels";

export const metadata: Metadata = { title: "Professionnels", description: professionnelsHero.text };

export default function ProfessionnelsPage() {
  return (
    <>
      <PageHero {...professionnelsHero} />
      {professionnelsSections.map((s, i) => (
        <ProductSection key={s.id} section={s} tinted={i % 2 === 1} />
      ))}
    </>
  );
}
