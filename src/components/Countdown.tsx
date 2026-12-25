"use client";

import { useSyncExternalStore } from "react";

// One shared 1 s tick; the snapshot is the current second, so it stays stable between ticks.
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const nowSecond = () => Math.floor(Date.now() / 1000);

const pad = (n: number) => String(n).padStart(2, "0");

const format = (to: string, timeZone?: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone }).format(new Date(to));

/**
 * Countdown to a fixed date, computed in the browser only (no server, no storage).
 * The date is written in UTC (same text at build time and everywhere), then in the visitor's own time zone when it differs.
 * It never restarts: once the date is past it says the service is being switched on.
 */
export function Countdown({ to, label }: { to: string; label: string }) {
  const now = useSyncExternalStore(subscribe, nowSecond, () => null);
  const target = Math.floor(new Date(to).getTime() / 1000);
  const left = now === null ? null : Math.max(0, target - now);
  const date = `${format(to, "UTC")} (UTC+0)`;
  // Only known in the browser, hence after hydration.
  const localDate = now !== null && new Date(to).getTimezoneOffset() !== 0 ? format(to) : null;

  if (left === 0) {
    return <p className="mt-10 text-lg font-semibold text-navy">Mise en service en cours : revenez dans quelques instants.</p>;
  }

  const parts = left === null ? null : [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60];
  const units = ["jours", "heures", "minutes", "secondes"];

  return (
    <div className="mt-10">
      <p className="text-xs font-semibold tracking-[0.12em] text-neutral-600 uppercase">{label}</p>
      <div role="timer" aria-label={`${label} : le ${date}`} className="mt-4 flex items-start justify-center gap-2 sm:gap-4">
        {units.map((u, i) => (
          <div key={u} className="flex items-start gap-2 sm:gap-4">
            {i > 0 ? (
              <span aria-hidden="true" className="amount hidden text-4xl text-orange-deep sm:block sm:pt-3">
                :
              </span>
            ) : null}
            <div className="w-16 sm:w-24">
              <span aria-hidden="true" className="amount block border-b border-dashed border-line pb-2 text-4xl leading-none text-navy sm:text-6xl">
                {parts ? pad(parts[i]) : "--"}
              </span>
              <span aria-hidden="true" className="mt-2 block text-xs font-semibold tracking-[0.08em] text-neutral-600 uppercase">
                {u}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-neutral-600">
        Ouverture prévue le {date}.
        {localDate ? <span className="block">À votre heure locale : {localDate}.</span> : null}
      </p>
    </div>
  );
}
