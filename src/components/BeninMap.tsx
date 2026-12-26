import { beninDepartments, beninViewBox, departmentLabels, mapSource, mapSurroundings } from "@/content/carte-benin";
import type { Agency } from "@/content/types";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

type PinProps = { agency: Agency; active: boolean; onActive: (slug: string) => void };

/** One agency: a marker, its name, and a link to its row in the list. The invisible shapes widen the tap area. */
function Pin({ agency: a, active, onActive }: PinProps) {
  const { x, y, label } = a.map;
  const toLeft = Boolean(label.from) && label.x < x;
  const tx = label.from ? label.x + (toLeft ? -5 : 5) : label.x;
  const width = label.text.length * 9 + 10;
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
        y={label.y - 20}
        width={width}
        height="30"
        rx="3"
        className="fill-transparent group-focus-visible:stroke-orange-deep"
        strokeWidth="2"
        {...crisp}
      />
      <circle cx={x} cy={y} r="8" className="fill-transparent" />
      {label.from ? (
        <path d={`M${x} ${y}L${label.x} ${label.y - 5}`} className={`transition-colors ${active ? "stroke-orange-deep" : "stroke-navy"}`} strokeWidth={active ? 2 : 1.25} fill="none" {...crisp} />
      ) : null}
      <circle cx={x} cy={y} r={active ? 6.4 : 4.6} className={`stroke-white transition-[r,fill] ${active ? "fill-orange-deep" : "fill-navy"}`} strokeWidth="2" {...crisp} />
      <circle cx={x} cy={y} r={active ? 2.2 : 1.5} className="fill-white transition-[r]" />
      <text
        x={tx}
        y={label.y}
        textAnchor={toLeft ? "end" : "start"}
        paintOrder="stroke"
        strokeWidth="3.5"
        strokeLinejoin="round"
        className={`stroke-white font-display text-[16px] font-bold transition-colors sm:text-[14px] ${active ? "fill-orange-deep" : "fill-navy"}`}
      >
        {label.text}
      </text>
    </a>
  );
}

type Props = { agencies: Agency[]; active: string | null; onActive: (slug: string) => void };

/** Political map of Benin: one tint per department, the neighbours and the ocean around, a scale and the agencies. */
export function BeninMap({ agencies, active, onActive }: Props) {
  const activeDepartment = agencies.find((a) => a.slug === active)?.department;
  const { neighbours, sea, coast, scale } = mapSurroundings;
  return (
    <figure>
      <svg viewBox={beninViewBox} role="group" aria-label="Carte du Bénin : les cinq agences StarBank" shapeRendering="geometricPrecision" className="h-auto w-full bg-neutral-100 sm:rounded-lg">
        <defs>
          <linearGradient id="carte-mer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c3dff0" />
            <stop offset="1" stopColor="#9cc6e2" />
          </linearGradient>
        </defs>

        {/* Surroundings */}
        <path d={coast} fill="url(#carte-mer)" />
        <path d={coast} fill="none" stroke="#fff" strokeWidth="2" {...crisp} />
        <g aria-hidden="true" textAnchor="middle" className="fill-neutral-600 font-sans text-[11px] tracking-[0.06em] sm:text-[9.5px]">
          {neighbours.map((n) => (
            <text key={n.text} x={n.x} y={n.y}>
              {n.text}
            </text>
          ))}
          <text x={sea.x} y={sea.y} className="fill-[#1f4f73] italic">
            {sea.text}
          </text>
        </g>

        {/* The country: a soft shadow, one outline, then the departments separated by white lines */}
        <g strokeLinejoin="round">
          {[[7, 0.05], [4.5, 0.07], [2, 0.09]].map(([offset, opacity]) => (
            <g key={offset} transform={`translate(${offset * 0.5} ${offset})`} fill="#07182b" stroke="#07182b" strokeWidth={offset * 0.6} opacity={opacity}>
              {beninDepartments.map((d) => (
                <path key={d.name} d={d.d} />
              ))}
            </g>
          ))}
          {beninDepartments.map((d) => (
            <path key={d.name} d={d.d} fill="none" stroke="#35455a" strokeWidth="4" {...crisp} />
          ))}
          {beninDepartments.map((d) => (
            <path
              key={d.name}
              d={d.d}
              stroke="#fff"
              strokeWidth="1.25"
              className="transition-[fill]"
              style={{ fill: d.name === activeDepartment ? "#ff9c6b" : d.color }}
              {...crisp}
            >
              <title>{d.name}</title>
            </path>
          ))}
        </g>
        <g aria-hidden="true" textAnchor="middle" className="pointer-events-none fill-[#24364d] font-sans font-medium">
          {departmentLabels.map((l) => (
            <text key={l.text} x={l.x} y={l.y} transform={l.turn ? `rotate(${l.turn} ${l.x} ${l.y})` : undefined} className={l.small ? "text-[7px] max-sm:hidden" : "text-[13px] sm:text-[11.5px]"}>
              {l.text}
            </text>
          ))}
        </g>

        {/* Scale and north */}
        <g aria-hidden="true" className="fill-neutral-700 font-sans text-[10px] sm:text-[8.5px]">
          <path d={`M${scale.x} ${scale.y - 4}v4h${scale.length}v-4M${scale.x + scale.length / 2} ${scale.y - 3}v3`} fill="none" className="stroke-neutral-700" strokeWidth="1.5" {...crisp} />
          <text x={scale.x + scale.length / 2} y={scale.y + 12} textAnchor="middle">
            {scale.km} km
          </text>
          <path d="M372 62l5.5 15-5.5-3.5-5.5 3.5Z" className="fill-navy" />
          <text x="372" y="57" textAnchor="middle" fontWeight="600">
            N
          </text>
        </g>

        {agencies.map((a) => (
          <Pin key={a.slug} agency={a} active={a.slug === active} onActive={onActive} />
        ))}
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.9rem] text-neutral-700 max-sm:px-5">
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3.5">
            <circle cx="6" cy="6" r="6" className="fill-navy" />
            <circle cx="6" cy="6" r="2" className="fill-white" />
          </svg>
          Agence StarBank
        </span>
        <span className="text-xs text-neutral-600">{mapSource}</span>
      </figcaption>
    </figure>
  );
}
