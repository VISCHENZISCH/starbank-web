import type { PriceGroup } from "@/content/types";

/**
 * One group of fees: title on the left, hairline rows on the right (label, then the amount).
 * Still a real table for assistive tech; the header row is visually hidden.
 */
export function PriceTable({ group }: { group: PriceGroup }) {
  return (
    <section id={group.id} aria-labelledby={`${group.id}-titre`} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
      <h2 id={`${group.id}-titre`} className="h-sub self-start lg:sticky lg:top-28">
        {group.title}
      </h2>
      <table className="w-full border-t border-line text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">Prestation</th>
            <th scope="col">Tarif</th>
          </tr>
        </thead>
        <tbody>
          {group.rows.map((r) => (
            <tr key={r.label} className="border-b border-line">
              <th scope="row" className="py-4 pr-6 align-top font-normal text-ink sm:py-5 sm:text-lg">
                {r.label}
              </th>
              <td className="py-4 text-right align-top whitespace-nowrap sm:py-5">
                <span className="amount block text-lg text-navy sm:text-xl">{r.value}</span>
                {r.note ? <span className="block text-sm whitespace-normal text-neutral-600">{r.note}</span> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
