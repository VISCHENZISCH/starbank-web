"use client";

import Link from "next/link";
import { useState } from "react";
import { clientArea } from "@/content/espace-client";
import { DepositIcon, WithdrawIcon } from "./CashIcons";
import { Icon } from "./Icon";
import { CardArt, demoCard } from "./Visuals";

const t = clientArea.cash;
const c = clientArea.card;
const icons = { depot: DepositIcon, retrait: WithdrawIcon };

/** Nom gravé : 22 caractères au plus, sinon il passerait sous l'étoile. Trop long, le prénom se réduit à son initiale. */
function engraved(firstName: string, lastName: string) {
  const full = `${firstName} ${lastName}`.trim().toLocaleUpperCase("fr");
  return (full.length <= 22 ? full : `${firstName.charAt(0)}. ${lastName}`.toLocaleUpperCase("fr")).slice(0, 22);
}

type Props = { professional: boolean; firstName: string; lastName: string };

export function ClientCard({ professional, firstName, lastName }: Props) {
  // Cachées à chaque ouverture de l'espace : le choix n'est jamais gardé.
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const holder = engraved(firstName, lastName);
  const action = t.actions.find((a) => a.id === open);

  return (
    <div className="w-full max-w-[34rem]">
      <div className="relative">
        <CardArt masked={!visible} holder={holder} card={{ name: "Carte StarBank", tone: "white" }} />
        <CardArt masked={!visible} holder={holder} card={{ name: "Carte StarBank", tone: "blue" }} className={`absolute! inset-0 transition-opacity duration-900 ease-in-out ${professional ? "" : "opacity-0"}`} />
        <button
          type="button"
          aria-label={c.show}
          aria-pressed={visible}
          title={visible ? "Cacher" : "Afficher"}
          onClick={() => setVisible((v) => !v)}
          className="absolute top-[31%] right-[7%] flex size-11 cursor-pointer items-center justify-center rounded-full bg-night text-white ring-1 ring-white/25 transition-colors duration-300 hover:bg-[#22384f] sm:size-12"
        >
          <Icon name={visible ? "eye" : "eyeOff"} className="size-6" />
        </button>
      </div>
      <div role="status">
        {visible ? (
          <p className="mt-3 text-sm text-mist">
            <span className="sr-only">
              {c.number} {demoCard.number.join(" ")}, {c.expiry} {demoCard.expiry}, {holder}.{" "}
            </span>
            {c.note}
          </p>
        ) : null}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {t.actions.map((a) => {
          const Art = icons[a.id];
          return (
            <button
              key={a.id}
              type="button"
              aria-expanded={open === a.id}
              onClick={() => setOpen(open === a.id ? null : a.id)}
              className="flex cursor-pointer flex-col items-center gap-3 rounded-sm bg-[#1a2d43] px-4 py-5 font-display text-xl font-semibold text-white ring-2 ring-transparent transition duration-900 ease-in-out hover:bg-[#22384f] aria-expanded:ring-orange"
            >
              <Art className="size-20 sm:size-24" />
              {a.label}
            </button>
          );
        })}
      </div>
      <div role="status">
        {action ? (
          <div key={action.id} className="mt-4 animate-fade rounded-sm bg-white p-5 text-ink">
            <p>{action.text}</p>
            <Link href={t.link.href} className="text-link mt-3 inline-block">
              {t.link.label}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
