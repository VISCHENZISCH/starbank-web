"use client";

import { useSyncExternalStore } from "react";

// One shared 1 s tick; the snapshot is the current second, so it stays stable between ticks.
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const nowSecond = () => Math.floor(Date.now() / 1000);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Countdown to a fixed date, computed in the browser only (no server, no storage).
 * It never restarts: once the date is past it says the service is being switched on.
 */
export function Countdown({ to, label }: { to: string; label: string }) {
  const now = useSyncExternalStore(subscribe, nowSecond, () => null);
  const target = Math.floor(new Date(to).getTime() / 1000);
  const left = now === null ? null : Math.max(0, target - now);
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Africa/Porto-Novo" }).format(new Date(to));

  if (left === 0) {
    return <p className="mt-10 text-lg font-semibold text-navy">Mise en service en cours : revenez dans quelques instants.</p>;
  }

  const parts = left === null ? null : [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60];
  const units = ["heures", "minutes", "secondes"];

  return (
    <div className="mt-10">
      <p className="text-xs font-semibold tracking-[0.12em] text-neutral-600 uppercase">{label}</p>
      <div role="timer" aria-label={`${label} : le ${date}`} className="mt-4 flex items-start justify-center gap-3 sm:gap-5">
        {units.map((u, i) => (
          <div key={u} className="flex items-start gap-3 sm:gap-5">
            {i > 0 ? (
              <span aria-hidden="true" className="amount pt-3 text-3xl text-gold-deep sm:pt-4 sm:text-4xl">
                :
              </span>
            ) : null}
            <div className="w-20 sm:w-28">
              <span aria-hidden="true" className="amount block border-b border-dashed border-line pb-2 text-5xl leading-none text-navy sm:text-7xl">
                {parts ? pad(parts[i]) : "--"}
              </span>
              <span aria-hidden="true" className="mt-2 block text-xs font-semibold tracking-[0.08em] text-neutral-600 uppercase">
                {u}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-neutral-600">Ouverture prévue le {date}.</p>
    </div>
  );
}
