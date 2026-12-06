import { agencyDepartments, beninDepartments, beninViewBox, departmentLabels, mapSource } from "@/content/carte-benin";
import type { Agency, MapLabel } from "@/content/types";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

function Label({ label, strong = false }: { label: MapLabel; strong?: boolean }) {
  const callout = !strong && label.from;
  const anchor = label.from ? (label.x < label.from[0] ? "end" : "start") : strong ? "start" : "middle";
  const tx = label.from ? label.x + (anchor === "end" ? -6 : 6) : label.x;
  return (
    <g className={callout ? "max-sm:hidden" : undefined}>
      {label.from ? (
        <path d={`M${label.from[0]} ${label.from[1]}L${label.x} ${label.y - 4}`} className={strong ? "stroke-sb-900" : "stroke-neutral-500"} strokeWidth="1" fill="none" {...crisp} />
      ) : null}
      <text
        x={tx}
        y={label.y}
        textAnchor={anchor}
        paintOrder="stroke"
        strokeWidth="4"
        strokeLinejoin="round"
        className={
          strong
            ? "fill-sb-900 stroke-white font-display text-[21px] font-bold sm:text-[18px]"
            : "fill-neutral-700 stroke-white font-sans text-[18px] font-semibold sm:text-[15px]"
        }
      >
        {label.text}
      </text>
    </g>
  );
}

export function BeninMap({ agencies, showSource = false }: { agencies: Agency[]; showSource?: boolean }) {
  return (
    <figure>
      <svg viewBox={beninViewBox} role="img" aria-label={`Carte des départements du Bénin et des agences StarBank : ${agencies.map((a) => a.city).join(", ")}`} className="h-auto w-full">
        {beninDepartments.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className={`${agencyDepartments.includes(d.name) ? "fill-sb-300" : "fill-white"} stroke-sb-900`}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinejoin="round"
            {...crisp}
          />
        ))}
        {departmentLabels.map((l) => (
          <Label key={l.text} label={l} />
        ))}
        {agencies.map((a) => (
          <Label key={a.slug} label={a.map.label} strong />
        ))}
        {agencies.map((a) => (
          <circle key={a.slug} cx={a.map.x} cy={a.map.y} r="4.5" className="fill-sb-900 stroke-white" strokeWidth="1.5" {...crisp} />
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-700">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-full bg-sb-900 ring-2 ring-white" />
          Agence StarBank
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-4 rounded-sm bg-sb-300 ring-1 ring-sb-900/40" />
          Département avec agence
        </span>
        {showSource ? <span className="w-full text-xs text-neutral-600">{mapSource}</span> : null}
      </figcaption>
    </figure>
  );
}
