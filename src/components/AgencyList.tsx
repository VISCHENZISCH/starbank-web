import type { Agency } from "@/content/types";

export function AgencyList({ agencies }: { agencies: Agency[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {agencies.map((a) => (
        <li key={a.slug} id={a.slug} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr_auto] sm:items-center sm:gap-6">
          <p className="font-display text-lg font-semibold text-navy">{a.city}</p>
          <p className="text-neutral-700">
            {a.address}
            <span className="block text-sm text-neutral-600">{a.hours}</span>
          </p>
          <p className="amount text-sm text-navy">{a.atms} DAB</p>
        </li>
      ))}
    </ul>
  );
}
