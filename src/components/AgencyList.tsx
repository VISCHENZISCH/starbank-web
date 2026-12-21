import type { Agency } from "@/content/types";

/** Agencies as large hairline rows: city, address and hours, then the number of ATMs. */
export function AgencyList({ agencies }: { agencies: Agency[] }) {
  return (
    <ul className="border-t border-line">
      {agencies.map((a) => (
        <li key={a.slug} id={a.slug} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 border-b border-line py-5 sm:py-6">
          <div className="min-w-0">
            <p className="text-2xl leading-tight font-semibold text-navy sm:text-3xl">{a.city}</p>
            <p className="mt-1.5 text-neutral-700">{a.address}</p>
            <p className="text-sm text-neutral-600">{a.hours}</p>
          </div>
          <p className="text-right">
            <span className="amount block text-xl text-navy sm:text-2xl">{a.atms}</span>
            <span className="text-xs font-semibold tracking-[0.04em] text-neutral-600">DAB</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
