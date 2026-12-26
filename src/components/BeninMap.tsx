import { beninDepartments, beninViewBox, departmentLabels, mapSource } from "@/content/carte-benin";
import type { Agency } from "@/content/types";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

type PinProps = { agency: Agency; active: boolean; onActive: (slug: string) => void };

/** One agency: a pin, its name, and a link to its row in the list. The invisible shapes widen the tap area. */
function Pin({ agency: a, active, onActive }: PinProps) {
  const { x, y, label } = a.map;
  const toLeft = Boolean(label.from) && label.x < x;
  const tx = label.from ? label.x + (toLeft ? -6 : 6) : label.x;
  const width = label.text.length * 12 + 12;
  return (
    <a
      href={`#${a.slug}`}
      aria-label={`${a.city} : voir l'adresse et les horaires`}
      onPointerEnter={(e) => e.pointerType === "mouse" && onActive(a.slug)}
      onFocus={() => onActive(a.slug)}
      onClick={() => onActive(a.slug)}
      className="group cursor-pointer outline-none"
    >
      <rect
        x={toLeft ? tx - width + 4 : tx - 4}
        y={label.y - 25}
        width={width}
        height="38"
        rx="4"
        className="fill-transparent group-focus-visible:stroke-orange-deep"
        strokeWidth="2"
        {...crisp}
      />
      <circle cx={x} cy={y} r="9" className="fill-transparent" />
      {label.from ? (
        <path d={`M${x} ${y}L${label.x} ${label.y - 6}`} className={`transition-colors ${active ? "stroke-orange-deep" : "stroke-navy"}`} strokeWidth={active ? 2 : 1} fill="none" {...crisp} />
      ) : null}
      <circle cx={x} cy={y} r={active ? 7.5 : 5} className={`stroke-white transition-[r,fill] ${active ? "fill-orange" : "fill-navy"}`} strokeWidth="1.5" {...crisp} />
      <text
        x={tx}
        y={label.y}
        textAnchor={toLeft ? "end" : "start"}
        paintOrder="stroke"
        strokeWidth="4"
        strokeLinejoin="round"
        className={`stroke-tint font-display text-[22px] font-bold transition-colors sm:text-[19px] ${active ? "fill-orange-deep" : "fill-navy"}`}
      >
        {label.text}
      </text>
    </a>
  );
}

type Props = { agencies: Agency[]; active: string | null; onActive: (slug: string) => void };

export function BeninMap({ agencies, active, onActive }: Props) {
  const activeDepartment = agencies.find((a) => a.slug === active)?.department;
  return (
    <figure>
      <svg
        viewBox={beninViewBox}
        role="group"
        aria-label="Carte du Bénin : les cinq agences StarBank"
        className="h-auto w-full lg:max-h-[calc(100svh-17rem)]"
      >
        {beninDepartments.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className={`stroke-navy transition-colors ${d.name === activeDepartment ? "fill-[#ffd9c4]" : agencies.some((a) => a.department === d.name) ? "fill-line" : "fill-white"}`}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinejoin="round"
            {...crisp}
          />
        ))}
        {departmentLabels.map((l) => (
          <text key={l.text} x={l.x} y={l.y} textAnchor="middle" aria-hidden="true" className="fill-neutral-600 font-sans text-[17px] sm:text-[14px]">
            {l.text}
          </text>
        ))}
        {agencies.map((a) => (
          <Pin key={a.slug} agency={a} active={a.slug === active} onActive={onActive} />
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.9rem] text-neutral-700">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-full bg-navy ring-2 ring-white" />
          Agence StarBank
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-4 rounded-xs bg-line ring-1 ring-navy/40" />
          Département avec agence
        </span>
        <span className="w-full text-xs text-neutral-600">{mapSource}</span>
      </figcaption>
    </figure>
  );
}
