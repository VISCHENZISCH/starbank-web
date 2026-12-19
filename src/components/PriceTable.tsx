import type { PriceGroup } from "@/content/types";

export function PriceTable({ group }: { group: PriceGroup }) {
  return (
    <section id={group.id} aria-labelledby={`${group.id}-titre`}>
      <h2 id={`${group.id}-titre`} className="title-rule text-2xl font-semibold sm:text-3xl">
        {group.title}
      </h2>
      <div className="-mx-5 mt-5 overflow-hidden border-y border-line sm:mx-0 sm:rounded-sm sm:border-0 sm:ring-1 sm:ring-line">
      <table className="w-full text-left">
        <thead className="bg-night text-sm text-ivory">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
              Prestation
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-6">
              Tarif
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-white">
          {group.rows.map((r) => (
            <tr key={r.label} className="transition-colors even:bg-neutral-50 hover:bg-tint">
              <th scope="row" className="px-4 py-4 align-top font-normal text-ink sm:px-6">
                {r.label}
              </th>
              <td className="px-4 py-4 text-right align-top whitespace-nowrap sm:px-6">
                <span className="amount block text-navy">{r.value}</span>
                {r.note ? <span className="block text-sm whitespace-normal text-neutral-600">{r.note}</span> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}
