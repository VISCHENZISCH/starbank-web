import { agencyList, directionsHref } from "@/content/agences";
import { site } from "@/content/site";
import type { Agency } from "@/content/types";
import { Icon } from "./Icon";

type Props = { agencies: Agency[]; active: string | null; onActive: (slug: string) => void };

/** Agencies as hairline rows: city, address, hours and ATMs, then the two actions. */
export function AgencyList({ agencies, active, onActive }: Props) {
  return (
    <ul className="border-t border-line">
      {agencies.map((a) => (
        <li
          key={a.slug}
          id={a.slug}
          onPointerEnter={(e) => e.pointerType === "mouse" && onActive(a.slug)}
          onFocus={() => onActive(a.slug)}
          className={`-mx-5 scroll-mt-20 border-b border-line px-5 py-6 transition-colors sm:mx-0 lg:scroll-mt-36 ${active === a.slug ? "bg-tint" : ""}`}
        >
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <h3 className="text-2xl leading-tight font-semibold">{a.city}</h3>
              <p className="mt-1.5 text-neutral-700">{a.address}</p>
              <p className="text-neutral-600">{a.hours}</p>
            </div>
            <p className="shrink-0 text-right">
              <span className="amount block text-2xl leading-tight text-navy">{a.atms}</span>
              <span className="text-sm font-semibold text-neutral-600">DAB</span>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:flex">
            <a href={directionsHref(a)} target="_blank" rel="noopener noreferrer" aria-label={`${agencyList.directions} vers ${a.city} (nouvel onglet)`} className="btn-primary px-4">
              <Icon name="pin" className="size-4 shrink-0" />
              {agencyList.directions}
            </a>
            <a href={site.phoneHref} aria-label={`${agencyList.call} StarBank pour l'agence de ${a.city}`} className="btn-secondary px-4">
              <Icon name="phone" className="size-4 shrink-0" />
              {agencyList.call}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
