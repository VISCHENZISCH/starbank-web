import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PriceTable } from "@/components/PriceTable";
import { CardFan } from "@/components/Visuals";
import { bankCards } from "@/content/particuliers";
import { brochureNote, priceGroups, tarifsHero } from "@/content/tarifs";

export const metadata: Metadata = { title: "Tarifs", description: tarifsHero.text };

export default function TarifsPage() {
  return (
    <>
      <PageHero {...tarifsHero} links={priceGroups.map((g) => ({ label: g.title, href: `#${g.id}` }))} />
      <div className="container-sb py-12 sm:py-16 lg:py-24">
        <div className="grid gap-16 lg:gap-24">
          {priceGroups.map((g) => (
            <PriceTable key={g.id} group={g} aside={g.id === "cartes" ? <CardFan cards={bankCards} /> : undefined} />
          ))}
          <p className="flex max-w-3xl items-start gap-3 rounded-sm bg-tint p-6 text-neutral-700">
            <Icon name="receipt" className="size-6 shrink-0 text-navy" />
            {brochureNote}
          </p>
        </div>
      </div>
    </>
  );
}
