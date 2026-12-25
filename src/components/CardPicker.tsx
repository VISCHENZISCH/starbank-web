"use client";

import Link from "next/link";
import { useState } from "react";
import type { BankCard, NavLink } from "@/content/types";
import { CardArt, CardBack } from "./Visuals";

type Props = { cards: BankCard[]; cta: NavLink; title?: string; text?: string };

export function CardPicker({ cards, cta, title, text }: Props) {
  const [active, setActive] = useState(0);
  const current = cards[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[15rem] py-[14%] min-[380px]:max-w-[17rem] sm:max-w-md">
        {/* Behind the chosen card: its own back, so the pair reads like a real card seen on both faces. */}
        <div key={`${current.id}-back`} aria-hidden="true" className="absolute inset-x-0 top-[6%] translate-x-[10%] rotate-[9deg] animate-rise sm:translate-x-[18%]">
          <CardBack card={current} />
        </div>
        <div key={current.id} className="relative -translate-x-[6%] -rotate-[7deg] animate-rise">
          <CardArt card={current} />
        </div>
      </div>

      <div className="min-w-0">
        {title ? <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3> : null}
        {text ? <p className="mt-3 max-w-[52ch] text-lg text-neutral-700">{text}</p> : null}
        {/* A single card needs no picker: its limits are shown directly. */}
        {cards.length > 1 ? (
          <fieldset className={`min-w-0 ${title || text ? "mt-7" : ""}`}>
            <legend className="sr-only">Choisir une carte</legend>
            <div className="-mx-5 flex gap-x-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-x-7 sm:px-0">
              {cards.map((c, i) => (
                <label
                  key={c.id}
                  className="flex min-h-11 shrink-0 cursor-pointer items-center font-semibold whitespace-nowrap text-neutral-600 transition-colors hover:text-navy has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep"
                >
                  <input type="radio" name="carte" className="peer sr-only" checked={i === active} onChange={() => setActive(i)} />
                  {/* Same thin dashed underline as the page links; the chosen card gets a solid orange one. */}
                  <span className="border-b border-dashed border-neutral-400 pb-0.5 transition-colors peer-checked:border-solid peer-checked:border-orange">{c.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        <p aria-live="polite" className="mt-6 text-lg text-ink">
          {current.pitch}
        </p>
        <dl className="mt-6 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Cotisation", current.annualFee, "par an"],
            ["Retraits", current.withdrawal, "par semaine"],
            ["Paiements", current.payment, "par mois"],
          ].map(([label, value, unit]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-3 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-0 sm:px-4 sm:py-4 sm:first:pl-0">
              <dt className="text-sm text-neutral-600">
                {label}, {unit}
              </dt>
              <dd className="amount text-lg text-navy">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={cta.href} className="btn-primary mt-8 max-sm:w-full">
          {cta.label}
        </Link>
      </div>
    </div>
  );
}
