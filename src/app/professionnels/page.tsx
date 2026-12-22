import type { Metadata } from "next";
import { CardPicker } from "@/components/CardPicker";
import { PageHero } from "@/components/PageHero";
import { ProductSection } from "@/components/ProductSection";
import { SectionHeading } from "@/components/SectionHeading";
import { proCardsBlock, professionnelsHero, professionnelsSections } from "@/content/professionnels";

export const metadata: Metadata = { title: "Professionnels", description: professionnelsHero.text };

export default function ProfessionnelsPage() {
  const [comptes, ...rest] = professionnelsSections;
  return (
    <>
      <PageHero {...professionnelsHero} seamless />
      <ProductSection section={comptes} />
      <section id={proCardsBlock.id} aria-labelledby="carte-pro-titre" className="bg-white lg:bg-tint">
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <SectionHeading id="carte-pro-titre" title={proCardsBlock.title} text={proCardsBlock.text} />
          <div className="mt-10">
            <CardPicker cards={proCardsBlock.cards} cta={proCardsBlock.cta} />
          </div>
        </div>
      </section>
      {rest.map((s, i) => (
        <ProductSection key={s.id} section={s} tinted={i % 2 === 1} />
      ))}
    </>
  );
}
