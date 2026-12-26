"use client";

import Link from "next/link";
import { useState } from "react";
import { clientArea } from "@/content/espace-client";
import { DepositIcon, WithdrawIcon } from "./CashIcons";
import { CardArt } from "./Visuals";

const t = clientArea.cash;
const icons = { depot: DepositIcon, retrait: WithdrawIcon };

export function ClientCard({ professional }: { professional: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const action = t.actions.find((a) => a.id === open);

  return (
    <div className="w-full max-w-[34rem]">
      <div className="relative">
        <CardArt masked card={{ name: "Carte StarBank", tone: "white" }} />
        <CardArt masked card={{ name: "Carte StarBank", tone: "blue" }} className={`absolute! inset-0 transition-opacity duration-900 ease-in-out ${professional ? "" : "opacity-0"}`} />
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
