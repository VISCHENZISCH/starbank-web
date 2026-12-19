import Link from "next/link";
import type { Offer } from "@/content/types";
import { Icon } from "./Icon";

export function OfferCard({ offer }: { offer: Offer }) {
  if (offer.featured) {
    return (
      <article className="on-dark flex h-full flex-col rounded-sm border-t-[3px] border-orange bg-night p-7 text-white sm:p-8">
        <Icon name={offer.icon} className="size-10 text-ivory" />
        <h3 className="mt-7 text-2xl font-semibold text-white">{offer.title}</h3>
        <p className="mt-3 leading-relaxed text-mist">{offer.text}</p>
        <p className="mt-auto border-t border-white/15 pt-6">
          <span className="amount block text-[2rem] leading-tight text-white">{offer.price}</span>
          <span className="text-sm text-mist">{offer.priceNote}</span>
        </p>
        <Link href={offer.cta.href} className="btn-accent mt-6">
          {offer.cta.label}
        </Link>
      </article>
    );
  }
  return (
    <article className="flex h-full flex-col rounded-sm border border-line bg-white p-7 transition-colors hover:border-neutral-300">
      <Icon name={offer.icon} className="size-10 text-navy" />
      <h3 className="mt-6 text-xl font-semibold">{offer.title}</h3>
      <p className="mt-2 text-neutral-700">{offer.text}</p>
      <p className="mt-auto border-t border-line pt-5">
        <span className="amount block text-2xl leading-tight text-navy">{offer.price}</span>
        <span className="text-sm text-neutral-600">{offer.priceNote}</span>
      </p>
      <Link href={offer.cta.href} className="text-link mt-5 self-start">
        {offer.cta.label}
      </Link>
    </article>
  );
}
