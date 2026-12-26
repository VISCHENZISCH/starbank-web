"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { BankCard, NavLink } from "@/content/types";
import { CardArt, CardBack } from "./Visuals";

type Props = { cards: BankCard[]; cta: NavLink; title?: string; text?: string };

/** "Carte Étoile Premium" -> "Premium": the three names then fit side by side on the smallest phones. */
const shortName = (name: string) => name.split(" ").at(-1);

export function CardPicker({ cards, cta, title, text }: Props) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const current = cards[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      {/* Phones: the front card takes nearly the full width, and a swipe goes to the next card. */}
      <div
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchCancel={() => {
          touchX.current = null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) setActive((i) => Math.min(cards.length - 1, Math.max(0, i + (dx < 0 ? 1 : -1))));
        }}
        className="relative mx-auto w-full max-w-[23rem] touch-pan-y pt-[16%] pb-[4%] sm:max-w-md sm:py-[14%]"
      >
        {/* The tilt is on the card, the entrance on its wrapper: animating a tilted box makes its edges jagged. */}
        {/* Behind the chosen card: its own back, so the pair reads like a real card seen on both faces. */}
        <div key={`${current.id}-back`} aria-hidden="true" className="absolute top-[4%] right-0 w-[92%] animate-rise sm:inset-x-0 sm:top-[6%] sm:w-full">
          <CardBack card={current} className="rotate-[5deg] sm:translate-x-[18%] sm:rotate-[9deg]" />
        </div>
        <div key={current.id} className="relative w-[95%] animate-rise sm:w-full">
          <CardArt card={current} className="-rotate-3 sm:-translate-x-[6%] sm:-rotate-[7deg]" />
        </div>
      </div>

      <div className="min-w-0">
        {title ? <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3> : null}
        {text ? <p className="mt-3 max-w-[52ch] text-lg text-neutral-700">{text}</p> : null}
        {/* A single card needs no picker: its limits are shown directly. */}
        {cards.length > 1 ? (
          <fieldset className={`min-w-0 ${title || text ? "mt-7" : ""}`}>
            <legend className="sr-only">Choisir une carte</legend>
            <div className="grid auto-cols-fr grid-flow-col sm:flex sm:flex-wrap sm:gap-x-7">
              {cards.map((c, i) => (
                <label
                  key={c.id}
                  className="flex min-h-12 shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap max-sm:border-b-2 max-sm:border-line max-sm:text-[1.06rem] max-sm:has-checked:border-orange text-neutral-600 transition-colors hover:text-navy has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep"
                >
                  <input type="radio" name="carte" aria-label={c.name} className="peer sr-only" checked={i === active} onChange={() => setActive(i)} />
                  {/* Same thin dashed underline as the page links; the chosen card gets a solid orange one. */}
                  <span className="border-b border-dashed border-neutral-400 pb-0.5 transition-colors peer-checked:border-solid peer-checked:border-orange max-sm:hidden">{c.name}</span>
                  <span aria-hidden="true" className="sm:hidden">
                    {shortName(c.name)}
                  </span>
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
              <dt className="text-neutral-600 sm:text-sm">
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
