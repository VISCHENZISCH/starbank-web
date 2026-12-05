"use client";

import Link from "next/link";
import { useState } from "react";
import type { BankCard, NavLink } from "@/content/types";
import { CardArt } from "./Visuals";

export function CardPicker({ cards, cta }: { cards: BankCard[]; cta: NavLink }) {
  const [active, setActive] = useState(0);
  const current = cards[active];
  const others = cards.filter((_, i) => i !== active);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
        {others.map((c, i) => (
          <div
            key={c.id}
            className={`absolute w-[68%] transition-all duration-500 ${i === 0 ? "top-[2%] left-[4%] -rotate-[10deg]" : "top-[10%] right-[2%] rotate-[8deg]"}`}
          >
            <CardArt card={c} />
          </div>
        ))}
        <div key={current.id} className="absolute bottom-[2%] left-1/2 w-[74%] -translate-x-1/2 animate-rise">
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
                className="cursor-pointer rounded-full px-4 py-2 font-semibold text-sb-900 ring-1 ring-sb-300 transition-colors has-checked:bg-sb-900 has-checked:text-white has-checked:ring-sb-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sb-500"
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
