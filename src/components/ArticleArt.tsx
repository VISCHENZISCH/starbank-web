import { useId } from "react";
import type { Article } from "@/content/types";
import { NameShapes } from "./Logo";

/*
 * Image of a news item: a supplied visual when there is one, otherwise a drawn scene (light from the top left,
 * soft shadows made of gradients, brand colours).
 */
type Ids = (name: string) => string;
type SceneProps = { id: Ids };

const font = { fontFamily: "var(--font-body), sans-serif" };

function Gradient({ id, stops, angle = "down" }: { id: string; stops: string[]; angle?: "down" | "diagonal" | "right" }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={angle === "down" ? 0 : 1} y2={angle === "right" ? 0 : 1}>
      {stops.map((c, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
}

/** Soft shadow under an object: fades to nothing on all sides. */
function Shadow({ id, cx, cy, rx, ry, opacity = 0.4 }: { id: string; cx: number; cy: number; rx: number; ry: number; opacity?: number }) {
  return (
    <>
      <radialGradient id={id}>
        <stop offset="0" stopColor="#04101f" stopOpacity={opacity} />
        <stop offset="0.6" stopColor="#04101f" stopOpacity={opacity * 0.35} />
        <stop offset="1" stopColor="#04101f" stopOpacity="0" />
      </radialGradient>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
    </>
  );
}

/** The bank's name, `width` units wide, from its top left corner. */
function Name({ x, y, width, inverted = false }: { x: number; y: number; width: number; inverted?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${width / 126}) translate(-46 -8.55)`}>
      <NameShapes inverted={inverted} />
    </g>
  );
}

/** Night maintenance: the online bank on a laptop, with the hours of the operation. */
function MaintenanceScene({ id }: SceneProps) {
  const r = 27;
  const around = 2 * Math.PI * r;
  return (
    <>
      <defs>
        <Gradient id={id("bg")} stops={["#0d2a4b", "#123a68", "#2c5f96"]} />
        <Gradient id={id("lid")} stops={["#e9edf2", "#a9b4c0"]} />
        <Gradient id={id("screen")} stops={["#ffffff", "#edf1f6"]} angle="diagonal" />
        <Gradient id={id("deck")} stops={["#c3ccd6", "#f4f6f8", "#aab5c1"]} />
        <Gradient id={id("desk")} stops={["#0b2038", "#07182b"]} />
      </defs>
      <rect width="400" height="250" fill={`url(#${id("bg")})`} />
      {/* Night outside */}
      <path d="M356 28a17 17 0 1 0 15 25 14 14 0 0 1-15-25Z" fill="#fff4dc" />
      {[[42, 40, 1.6], [84, 22, 1.2], [118, 48, 1], [300, 22, 1.2], [318, 74, 1.5], [28, 96, 1.1], [62, 74, 1], [376, 26, 1]].map(([x, y, s]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={s} fill="#fff" fillOpacity="0.8" />
      ))}
      <rect y="200" width="400" height="50" fill={`url(#${id("desk")})`} />
      <Shadow id={id("s1")} cx={200} cy={216} rx={150} ry={13} opacity={0.9} />

      {/* Laptop */}
      <rect x="98" y="40" width="204" height="142" rx="10" fill={`url(#${id("lid")})`} />
      <rect x="100.5" y="42.5" width="199" height="139" rx="8" fill="#0b0e12" />
      <rect x="107" y="50" width="186" height="122" rx="2.5" fill={`url(#${id("screen")})`} />
      <circle cx="200" cy="46.3" r="1.3" fill="#4a5a6d" />
      <rect x="107" y="50" width="186" height="19" rx="2.5" fill="#07182b" />
      <Name x={115} y={55.5} width={46} inverted />
      <circle cx="283" cy="59.5" r="4" fill="#ff6a1f" />

      <g transform="translate(149 119)">
        <circle r={r} fill="none" stroke="#d3dae3" strokeWidth="7" />
        <circle r={r} fill="none" stroke="#ff6a1f" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${around * 0.66} ${around}`} transform="rotate(-90)" />
        {[0, 45, 90, 135].map((a) => (
          <rect key={a} x="-3" y="-14.5" width="6" height="29" rx="1.8" transform={`rotate(${a})`} fill="#0b2038" />
        ))}
        <circle r="10.5" fill="#0b2038" />
        <circle r="4.6" fill="#f7f9fb" />
      </g>
      <text x="189" y="110" fontSize="13.5" fontWeight="700" fill="#0b2038" style={font}>
        Maintenance
      </text>
      <text x="189" y="126" fontSize="11" fontWeight="500" fill="#35455a" style={font}>
        de 1 h à 5 h
      </text>
      <rect x="189" y="136" width="88" height="6" rx="3" fill="#d3dae3" />
      <rect x="189" y="136" width="58" height="6" rx="3" fill="#ff6a1f" />
      <path d="M107 172 178 50h36l-71 122Z" fill="#fff" fillOpacity="0.1" />

      <path d="M74 182H326L342 201a5 5 0 0 1-4 7H62a5 5 0 0 1-4-7Z" fill={`url(#${id("deck")})`} />
      <path d="M94 185.500H306L313 194H87Z" fill="#2a313b" />
      <path d="M91 189.800H309M116 185.5 111 194M140 185.500l-4 8.500M164 185.500l-2.5 8.500M188 185.500l-1 8.500M212 185.500l1 8.500M236 185.500l2.5 8.500M260 185.500l4 8.500M284 185.500l5 8.5" stroke="#7d8896" strokeWidth="1" />
      <path d="M172 196h56l3 7h-62Z" fill="#c3ccd6" stroke="#98a4b1" strokeWidth="0.8" />
    </>
  );
}

/** Supplied visuals, 3:2 (1536 x 1024). Maintenance has none: its scene is drawn above. */
const photos: Partial<Record<Article["category"], string>> = {
  Offre: "/images/pack-pro-etoile.webp",
  "Alerte fraude": "/images/alerte-faux-sms.webp",
  Agence: "/images/agence-bohicon.webp",
};

/** Decorative image of a news item, cropped to fill its box. */
export function ArticleArt({ category, className = "" }: { category: Article["category"]; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const photo = photos[category];
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
    return <img src={photo} alt="" width={1536} height={1024} loading="lazy" className={`object-cover ${className}`} />;
  }
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shapeRendering="geometricPrecision" textRendering="geometricPrecision" className={className}>
      <MaintenanceScene id={(n) => `${uid}-${n}`} />
    </svg>
  );
}
