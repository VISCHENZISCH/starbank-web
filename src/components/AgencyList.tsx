import type { Agency } from "@/content/types";

export function AgencyList({ agencies }: { agencies: Agency[] }) {
  return (
    <ul className="divide-y divide-sb-300 border-y border-sb-300">
      {agencies.map((a) => (
        <li key={a.slug} id={a.slug} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr_auto] sm:items-center sm:gap-6">
          <p className="font-display text-lg font-semibold text-sb-900">{a.city}</p>
          <p className="text-neutral-700">
            {a.address}
            <span className="block text-sm text-neutral-600">{a.hours}</span>
          </p>
          <p className="text-sm font-semibold text-sb-900">{a.atms} DAB</p>
        </li>
      ))}
    </ul>
  );
}
