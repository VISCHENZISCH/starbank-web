"use client";

import Link from "next/link";
import { useState } from "react";
import type { BankCard, NavLink } from "@/content/types";
import { CardArt } from "./Visuals";

const backTone: Record<BankCard["tone"], string> = {
  white: "bg-white ring-1 ring-sb-300",
  blue: "bg-sb-300",
  deep: "bg-sb-900/80",
};

export function CardPicker({ cards, cta }: { cards: BankCard[]; cta: NavLink }) {
  const [active, setActive] = useState(0);
  const current = cards[active];
  const others = cards.filter((_, i) => i !== active);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="relative mx-auto w-full max-w-md pt-[12%]">
        {others.map((c, i) => (
          <div
            key={c.id}
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 aspect-[1.586] origin-top rounded-2xl transition-transform duration-500 ${backTone[c.tone]} ${i === 0 ? "scale-[0.84]" : "translate-y-[6%] scale-[0.92]"}`}
          />
        ))}
        <div key={current.id} className="relative animate-rise">
          <CardArt card={current} />
        </div>
      </div>

      <div>
        <fieldset>
          <legend className="sr-only">Choisir une carte</legend>
          <div className="flex flex-wrap gap-2">
            {cards.map((c, i) => (
              <label
                key={c.id}
                className="cursor-pointer rounded-lg px-4 py-2 font-semibold text-sb-900 ring-1 ring-sb-300 transition-colors has-checked:bg-sb-900 has-checked:text-white has-checked:ring-sb-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sb-500"
              >
                <input type="radio" name="carte" className="sr-only" checked={i === active} onChange={() => setActive(i)} />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="mt-6 text-lg text-ink">
          {current.pitch}
        </p>
        <dl className="mt-6 grid grid-cols-1 divide-y divide-sb-300 rounded-2xl bg-white py-2 ring-1 ring-sb-300 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-4">
          {[
            ["Cotisation", current.annualFee, "par an"],
            ["Retraits", current.withdrawal, "par semaine"],
            ["Paiements", current.payment, "par mois"],
          ].map(([label, value, unit]) => (
            <div key={label} className="flex flex-col-reverse px-4 py-2 sm:py-0">
              <dt className="text-sm text-neutral-600">
                {label}, {unit}
              </dt>
              <dd className="font-display text-base font-semibold tracking-tight text-sb-900 sm:text-lg">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={cta.href} className="btn-outline mt-8">
          {cta.label}
        </Link>
      </div>
    </div>
  );
}
