import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PriceTable } from "@/components/PriceTable";
import { brochureNote, priceGroups, tarifsHero } from "@/content/tarifs";

export const metadata: Metadata = { title: "Tarifs", description: tarifsHero.text };

export default function TarifsPage() {
  return (
    <>
      <PageHero {...tarifsHero} links={priceGroups.map((g) => ({ label: g.title, href: `#${g.id}` }))} />
      <div className="container-sb grid gap-14 py-12 sm:py-16 lg:py-20">
        {priceGroups.map((g) => (
          <PriceTable key={g.id} group={g} />
        ))}
        <p className="flex max-w-3xl items-start gap-3 rounded-sm border-l-[3px] border-orange bg-tint p-6 text-neutral-700">
          <Icon name="receipt" className="size-6 shrink-0 text-navy" />
          {brochureNote}
        </p>
      </div>
    </>
  );
}
