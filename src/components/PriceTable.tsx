import type { PriceGroup } from "@/content/types";

export function PriceTable({ group }: { group: PriceGroup }) {
  return (
    <section id={group.id} aria-labelledby={`${group.id}-titre`}>
      <h2 id={`${group.id}-titre`} className="text-2xl font-semibold sm:text-3xl">
        {group.title}
      </h2>
      <div className="-mx-5 mt-5 overflow-hidden border-y border-sb-300 sm:mx-0 sm:rounded-2xl sm:border-0 sm:ring-1 sm:ring-sb-300">
      <table className="w-full text-left">
        <thead className="bg-sb-900 text-sm text-white">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
              Prestation
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-6">
              Tarif
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-sb-300 bg-white">
          {group.rows.map((r) => (
            <tr key={r.label} className="even:bg-sb-50">
              <th scope="row" className="px-4 py-4 align-top font-normal text-ink sm:px-6">
                {r.label}
              </th>
              <td className="px-4 py-4 text-right align-top whitespace-nowrap sm:px-6">
                <span className="block font-display font-semibold text-sb-900">{r.value}</span>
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
