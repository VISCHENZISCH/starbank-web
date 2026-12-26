import Link from "next/link";
import type { AccountComparison } from "@/content/types";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/**
 * Current accounts side by side, the first one highlighted on night. From lg it is a real table (one column
 * per account); below, each account is a block of its own, so nothing has to scroll sideways.
 */
export function AccountCompare({ comparison: c }: { comparison: AccountComparison }) {
  return (
    <section id={c.id} aria-labelledby={`${c.id}-titre`} className="container-sb py-10 sm:py-16 lg:py-20">
      <SectionHeading id={`${c.id}-titre`} title={c.title} text={c.text} />

      <table className="mt-10 hidden w-full table-fixed border-separate border-spacing-0 text-left lg:table">
        <caption className="sr-only">Comparaison des comptes courants</caption>
        <colgroup>
          <col className="w-[19%]" />
          <col className="w-[31%]" />
          <col className="w-[25%]" />
          <col className="w-[25%]" />
        </colgroup>
        <thead>
          <tr className="align-top">
            <td className="border-b border-line" />
            {c.accounts.map((a, i) => (
              <th key={a.offer.id} scope="col" className={`p-6 font-normal lg:p-8 ${i === 0 ? "rounded-t-lg border-b border-white/15 bg-night" : i === 1 ? "border-b border-line" : "border-b border-l border-line"}`}>
                <span className={`block font-display text-xl font-semibold ${i === 0 ? "text-white" : "text-navy"}`}>{a.offer.title}</span>
                <span className={`amount mt-3 block text-2xl lg:text-3xl ${i === 0 ? "text-orange" : "text-navy"}`}>{a.offer.price}</span>
                <span className={`block text-[0.94rem] ${i === 0 ? "text-mist" : "text-neutral-600"}`}>{a.offer.priceNote}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((label, r) => (
            <tr key={label} className="align-top">
              <th scope="row" className="border-b border-line py-5 pr-4 font-semibold text-navy">
                {label}
              </th>
              {c.accounts.map((a, i) => (
                <td key={a.offer.id} className={`border-b px-6 py-5 lg:px-8 ${i === 0 ? "border-white/15 bg-night text-white" : i === 1 ? "border-line text-neutral-700" : "border-l border-line text-neutral-700"}`}>
                  <Value text={a.values[r]} dark={i === 0} />
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td />
            {c.accounts.map((a, i) => (
              <td key={a.offer.id} className={`px-6 py-7 lg:px-8 ${i === 0 ? "on-dark rounded-b-lg bg-night" : ""}`}>
                <Link href={a.offer.cta.href} aria-label={`${a.offer.cta.label} : ${a.offer.title}`} className={`w-full px-3 text-center whitespace-normal ${i === 0 ? "btn-accent" : "btn-secondary"}`}>
                  {a.offer.cta.label}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <ul className="mt-8 lg:hidden">
        {c.accounts.map((a, i) => (
          <li key={a.offer.id} className={i === 0 ? "on-dark -mx-5 bg-night px-5 py-8 text-white sm:mx-0 sm:rounded-lg sm:px-8" : "border-b border-line py-8"}>
            <h3 className={`text-xl font-semibold ${i === 0 ? "text-white" : ""}`}>{a.offer.title}</h3>
            <p className="mt-2">
              <span className={`amount block text-3xl ${i === 0 ? "text-orange" : "text-navy"}`}>{a.offer.price}</span>
              <span className={i === 0 ? "text-mist" : "text-neutral-600"}>{a.offer.priceNote}</span>
            </p>
            <dl className={`mt-5 divide-y border-t ${i === 0 ? "divide-white/15 border-white/15" : "divide-line border-line"}`}>
              {c.rows.map((label, r) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
                  <dt className={i === 0 ? "text-mist" : "text-neutral-600"}>{label}</dt>
                  <dd className={i === 0 ? "text-white" : "text-ink"}>
                    <Value text={a.values[r]} dark={i === 0} />
                  </dd>
                </div>
              ))}
            </dl>
            <Link href={a.offer.cta.href} aria-label={`${a.offer.cta.label} : ${a.offer.title}`} className={`mt-5 w-full ${i === 0 ? "btn-accent" : "btn-secondary"}`}>
              {a.offer.cta.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Comprise(s)" gets a check mark, everything else is plain text. */
function Value({ text, dark }: { text: string; dark: boolean }) {
  if (!text.startsWith("Comprise")) return text;
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <Icon name="check" className={`size-6 shrink-0 ${dark ? "text-orange" : "text-orange-deep"}`} />
      {text}
    </span>
  );
}
