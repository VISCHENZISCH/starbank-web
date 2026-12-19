"use client";

import Link from "next/link";
import { useState } from "react";
import type { BankCard, NavLink } from "@/content/types";
import { CardArt } from "./Visuals";

type Props = { cards: BankCard[]; cta: NavLink; title?: string; text?: string };

export function CardPicker({ cards, cta, title, text }: Props) {
  const [active, setActive] = useState(0);
  const current = cards[active];
  const behind = cards[(active + 1) % cards.length];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[17rem] py-[14%] sm:max-w-md">
        <div aria-hidden="true" className="absolute inset-x-0 top-[6%] translate-x-[10%] rotate-[9deg] sm:translate-x-[18%] transition-transform duration-500">
          <CardArt card={behind} />
        </div>
        <div key={current.id} className="relative -translate-x-[6%] -rotate-[7deg] animate-rise">
          <CardArt card={current} />
        </div>
      </div>

      <div>
        {title ? <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3> : null}
        {text ? <p className="mt-3 max-w-[52ch] text-lg text-neutral-700">{text}</p> : null}
        <fieldset className={title || text ? "mt-7" : undefined}>
          <legend className="sr-only">Choisir une carte</legend>
          <div className="flex flex-wrap gap-2">
            {cards.map((c, i) => (
              <label
                key={c.id}
                className="cursor-pointer rounded-sm bg-white px-4 py-2.5 font-semibold text-navy ring-1 ring-line transition-colors hover:ring-navy has-checked:bg-navy has-checked:text-white has-checked:ring-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep"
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
        <dl className="mt-6 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Cotisation", current.annualFee, "par an"],
            ["Retraits", current.withdrawal, "par semaine"],
            ["Paiements", current.payment, "par mois"],
          ].map(([label, value, unit]) => (
            <div key={label} className="flex flex-col-reverse py-3 sm:px-4 sm:py-4 sm:first:pl-0">
              <dt className="text-sm text-neutral-600">
                {label}, {unit}
              </dt>
              <dd className="amount text-lg text-navy">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={cta.href} className="btn-primary mt-8">
          {cta.label}
        </Link>
      </div>
    </div>
  );
}
