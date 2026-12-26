"use client";

import { useState } from "react";
import type { BankCard } from "@/content/types";
import { Icon } from "./Icon";
import { CardArt } from "./Visuals";

type Setting = { id: string; label: string; detail: string; on: boolean };
type Props = { card: Pick<BankCard, "name" | "tone">; settings: Setting[]; note: string };

/**
 * Card settings as they appear in the app: the realistic card beside a few switches. It is a front-end
 * demo only (nothing is saved); blocking the card greys it and shows a "Carte bloquée" badge.
 */
export function CardControls({ card, settings, note }: Props) {
  const [values, setValues] = useState(() => Object.fromEntries(settings.map((s) => [s.id, s.on])));
  const blocked = values.bloquer;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[22rem] py-[3%] sm:max-w-md sm:py-[8%]">
        <div className={`transition duration-500 ${blocked ? "grayscale-[85%] saturate-50" : ""}`}>
          <CardArt card={card} className="-rotate-3 sm:-rotate-[5deg]" />
        </div>
        <span
          aria-hidden="true"
          className={`absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 bg-night px-4 py-2.5 text-sm font-semibold tracking-wider text-white uppercase shadow-float transition duration-300 ${blocked ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
        >
          <Icon name="lock" className="size-5 text-orange" />
          Carte bloquée
        </span>
      </div>

      <div>
        <ul className="divide-y divide-line border-y border-line">
          {settings.map((s) => (
            <li key={s.id}>
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep">
                <span>
                  <span className="block text-lg font-semibold text-ink">{s.label}</span>
                  <span className="mt-1 block text-neutral-600">{s.detail}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className="peer sr-only"
                  checked={values[s.id]}
                  onChange={(e) => setValues((v) => ({ ...v, [s.id]: e.target.checked }))}
                />
                {/* Square switch, in line with the site's unrounded controls. */}
                <span
                  aria-hidden="true"
                  className="relative h-7 w-12 shrink-0 bg-neutral-300 transition-colors peer-checked:bg-navy after:absolute after:top-1 after:left-1 after:size-5 after:bg-white after:shadow-sm after:transition-transform peer-checked:after:translate-x-5"
                />
              </label>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-5 text-sm text-neutral-600">
          {blocked ? "Carte bloquée : paiements et retraits refusés jusqu'au déblocage." : note}
        </p>
      </div>
    </div>
  );
}
