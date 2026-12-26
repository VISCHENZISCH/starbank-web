import type { Metadata } from "next";
import { AccountCompare } from "@/components/AccountCompare";
import { CardPicker } from "@/components/CardPicker";
import { PageHero } from "@/components/PageHero";
import { ProductSection } from "@/components/ProductSection";
import { SectionHeading } from "@/components/SectionHeading";
import { accountComparison, bankCards, cardsBlock, particuliersHero, particuliersSections } from "@/content/particuliers";

export const metadata: Metadata = { title: "Particuliers", description: particuliersHero.text };

export default function ParticuliersPage() {
  const [epargne, ...rest] = particuliersSections;
  return (
    <>
      <PageHero {...particuliersHero} />
      <AccountCompare comparison={accountComparison} />
      <ProductSection section={epargne} tinted />
      <section id={cardsBlock.id} aria-labelledby="cartes-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="cartes-titre" title={cardsBlock.title} text={cardsBlock.text} />
        <div className="mt-10">
          <CardPicker cards={bankCards} cta={cardsBlock.cta} />
        </div>
      </section>
      {rest.map((s, i) => (
        <ProductSection key={s.id} section={s} tinted={i % 2 === 0} />
      ))}
    </>
  );
}
