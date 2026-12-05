import Link from "next/link";
import type { Offer } from "@/content/types";
import { Icon } from "./Icon";
import { Orbits } from "./Visuals";

export function OfferCard({ offer }: { offer: Offer }) {
  if (offer.featured) {
    return (
      <article className="on-dark relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-sb-900 p-7 text-white shadow-lift sm:p-8 lg:-my-6">
        <Orbits className="absolute -top-48 -right-48 -z-10 size-[30rem]" />
        <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-sb-900">
          <Icon name={offer.icon} className="size-8" />
        </span>
        <h3 className="mt-8 text-2xl font-semibold text-white">{offer.title}</h3>
        <p className="mt-3 leading-relaxed">{offer.text}</p>
        <p className="mt-auto pt-8">
          <span className="block font-display text-4xl font-semibold tracking-tight">{offer.price}</span>
          <span className="text-sm text-sb-300">{offer.priceNote}</span>
        </p>
        <Link href={offer.cta.href} className="btn-light mt-6">
          {offer.cta.label}
        </Link>
      </article>
    );
  }
  return (
    <article className="flex h-full flex-col rounded-[1.5rem] bg-white p-7 ring-1 ring-sb-300">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-sb-50 text-sb-900">
        <Icon name={offer.icon} className="size-7" />
      </span>
      <h3 className="mt-6 text-xl font-semibold">{offer.title}</h3>
      <p className="mt-2 text-neutral-700">{offer.text}</p>
      <p className="mt-auto pt-6">
        <span className="block font-display text-2xl font-semibold tracking-tight text-sb-900">{offer.price}</span>
        <span className="text-sm text-neutral-600">{offer.priceNote}</span>
      </p>
      <Link href={offer.cta.href} className="text-link mt-5 self-start">
        {offer.cta.label}
      </Link>
    </article>
  );
}
