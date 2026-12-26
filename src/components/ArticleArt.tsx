import { useId, type ReactNode } from "react";
import type { Article } from "@/content/types";
import { MarkShapes, NameShapes } from "./Logo";

/*
 * One drawn scene per kind of news, about what the article says. Shared language: a studio backdrop, light
 * from the top left, soft ground shadows made of gradients (no filter), the brand colours. What matters stays
 * inside x 80-320, because thumbnails crop the sides (square on phones, 4:3, 16:9).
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

/** Pack Pro Étoile: the payment terminal of the pack, and the Pro card held over it. */
function OfferScene({ id }: SceneProps) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <>
      <defs>
        <Gradient id={id("bg")} stops={["#1d4a7d", "#0d2a4b", "#07182b"]} angle="diagonal" />
        <Gradient id={id("body")} stops={["#4a525e", "#262c35", "#14181e"]} angle="diagonal" />
        <Gradient id={id("screen")} stops={["#ffffff", "#e6edf5"]} />
        <Gradient id={id("key")} stops={["#fafbfc", "#cfd6de"]} />
        <Gradient id={id("card")} stops={["#3a76b8", "#1a4a80", "#0d2b50"]} angle="diagonal" />
        <Gradient id={id("chip")} stops={["#ffffff", "#aeb8c4", "#e9edf2"]} angle="diagonal" />
        <Gradient id={id("paper")} stops={["#d9dfe6", "#ffffff"]} />
        <radialGradient id={id("light")} cx="0.42" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#7fb0e6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7fb0e6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id("bg")})`} />
      <rect width="400" height="250" fill={`url(#${id("light")})`} />
      <Shadow id={id("s1")} cx={176} cy={229} rx={104} ry={15} opacity={0.75} />

      <g transform="rotate(-6 160 130)">
        {/* Receipt */}
        <path d="M128 40V14l5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 4 3V40Z" fill={`url(#${id("paper")})`} />
        <path d="M137 25h26M137 31h38" stroke="#8fa0b3" strokeWidth="2" strokeLinecap="round" />
        {/* Terminal */}
        <rect x="103" y="34" width="104" height="194" rx="17" fill="#0b0e12" />
        <rect x="103" y="32" width="104" height="193" rx="17" fill={`url(#${id("body")})`} />
        <rect x="124" y="38" width="62" height="4" rx="2" fill="#07090c" />
        <rect x="112" y="49" width="86" height="64" rx="7" fill="#07090c" />
        <rect x="115" y="52" width="80" height="58" rx="5" fill={`url(#${id("screen")})`} />
        <g transform="translate(155 69)">
          <circle r="9.5" fill="#067647" />
          <path d="M-4.3 0.3-1.2 3.4 4.6-3" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x="155" y="92" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#35455a" style={font}>
          Paiement accepté
        </text>
        <text x="155" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0b2038" style={font}>
          25 000 FCFA
        </text>
        {keys.map((k, i) => {
          const x = 115 + (i % 3) * 28;
          const y = 122 + Math.floor(i / 3) * 21;
          return (
            <g key={k}>
              <rect x={x} y={y + 1.5} width="24" height="16" rx="4.5" fill="#07090c" />
              <rect x={x} y={y} width="24" height="16" rx="4.5" fill={`url(#${id("key")})`} />
              <text x={x + 12} y={y + 11.8} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#13253b" style={font}>
                {k}
              </text>
            </g>
          );
        })}
        {["#d92d20", "#f0b429", "#12a150"].map((c, i) => (
          <g key={c}>
            <rect x={115 + i * 28} y="186.5" width="24" height="16" rx="4.5" fill="#07090c" />
            <rect x={115 + i * 28} y="185" width="24" height="16" rx="4.5" fill={c} />
          </g>
        ))}
        <Name x={134} y={209} width={42} inverted />
      </g>

      {/* Contactless waves, coming off the card */}
      <path d="M7.8 -7.8A11 11 0 0 1 7.8 7.8M14.1 -14.1A20 20 0 0 1 14.1 14.1M20.5 -20.5A29 29 0 0 1 20.5 20.5" transform="translate(268 82) rotate(-79)" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />

      {/* Pro card */}
      <g transform="translate(206 82) rotate(11)">
        <rect x="5" y="11" width="136" height="86" rx="6" fill="#04101f" fillOpacity="0.22" />
        <rect x="3" y="6" width="136" height="86" rx="6" fill="#04101f" fillOpacity="0.28" />
        <rect width="136" height="86" rx="6" fill={`url(#${id("card")})`} />
        <path d="M6 0H136V20C96 26 40 50 0 60V6A6 6 0 0 1 6 0Z" fill="#fff" fillOpacity="0.09" />
        <Name x={10} y={10} width={46} inverted />
        <text x="126" y="17" textAnchor="end" fontSize="7.5" fontWeight="600" fill="#d5e0ee" style={font}>
          Pro
        </text>
        <rect x="10" y="28" width="22" height="17" rx="3" fill={`url(#${id("chip")})`} />
        <path d="M10 33.5h7M10 39.5h7M25 33.5h7M25 39.5h7M17 28v17M25 28v17" stroke="#56616f" strokeWidth="0.8" fill="none" />
        <text x="10" y="60" fontSize="10.6" fontWeight="600" letterSpacing="0.6" fill="#fff" style={font}>
          4821 0000 0000 2026
        </text>
        <text x="10" y="76" fontSize="6.8" fontWeight="600" letterSpacing="0.4" fill="#fff" style={font}>
          VOTRE NOM
        </text>
        <g transform="translate(104 60) scale(0.6)">
          <MarkShapes tone="dark" />
        </g>
      </g>
    </>
  );
}

/** Fake SMS: a phone lock screen, the fraudulent message on it, and the warning. */
function FraudScene({ id }: SceneProps) {
  return (
    <>
      <defs>
        <Gradient id={id("bg")} stops={["#fdf1ec", "#f6d9cd", "#eebfad"]} angle="diagonal" />
        <Gradient id={id("frame")} stops={["#6b7480", "#1b2027", "#3b434e"]} angle="right" />
        <Gradient id={id("wall")} stops={["#24588f", "#0f2f55", "#07182b"]} />
        <Gradient id={id("red")} stops={["#e5483a", "#b42318"]} />
      </defs>
      <rect width="400" height="250" fill={`url(#${id("bg")})`} />
      <circle cx="200" cy="140" r="118" fill="#fff" fillOpacity="0.35" />
      <Shadow id={id("s1")} cx={206} cy={246} rx={110} ry={14} opacity={0.4} />

      {/* Phone, cut by the lower edge */}
      <rect x="137" y="17" width="126" height="262" rx="24" fill={`url(#${id("frame")})`} />
      <rect x="140" y="20" width="120" height="256" rx="21" fill="#05070a" />
      <rect x="144" y="24" width="112" height="248" rx="17.5" fill={`url(#${id("wall")})`} />
      <path d="M144 150C176 118 218 176 256 132V272H144Z" fill="#fff" fillOpacity="0.05" />
      <rect x="184" y="30" width="32" height="9" rx="4.5" fill="#05070a" />
      <text x="200" y="66" textAnchor="middle" fontSize="25" fontWeight="500" fill="#fff" style={font}>
        09:41
      </text>
      <text x="200" y="79" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#fff" fillOpacity="0.85" style={font}>
        jeudi 5 novembre
      </text>
      <rect x="153" y="180" width="94" height="30" rx="8" fill="#fff" fillOpacity="0.16" />
      <circle cx="166" cy="195" r="7" fill="#fff" fillOpacity="0.35" />
      <path d="M179 191h48M179 199h34" stroke="#fff" strokeOpacity="0.4" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="176" y="240" width="48" height="3" rx="1.5" fill="#fff" fillOpacity="0.7" />

      {/* The message, in front of the phone */}
      <rect x="103" y="98" width="200" height="76" rx="12" fill="#04101f" fillOpacity="0.1" />
      <rect x="101" y="95" width="200" height="76" rx="12" fill="#04101f" fillOpacity="0.14" />
      <rect x="100" y="91" width="200" height="76" rx="12" fill="#fff" />
      <circle cx="117" cy="108" r="9" fill="#66768a" />
      <text x="117" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff" style={font}>
        ?
      </text>
      <text x="132" y="112" fontSize="10.5" fontWeight="700" fill="#13253b" style={font}>
        Numéro inconnu
      </text>
      <text x="110" y="133" fontSize="11" fontWeight="500" fill="#35455a" style={font}>
        Votre compte est bloqué.
        <tspan x="110" dy="13.5">
          Débloquez-le ici :
        </tspan>
      </text>
      <text x="110" y="160" fontSize="11" fontWeight="600" fill="#b42318" textDecoration="underline" style={font}>
        starbank-verif.example
      </text>

      {/* Warning */}
      <circle cx="291" cy="94" r="25" fill="#04101f" fillOpacity="0.14" />
      <circle cx="290" cy="91" r="24" fill="#fff" />
      <circle cx="290" cy="91" r="20.5" fill={`url(#${id("red")})`} />
      <rect x="287.4" y="79" width="5.2" height="15" rx="2.6" fill="#fff" />
      <circle cx="290" cy="100.5" r="3.1" fill="#fff" />
    </>
  );
}

/** New agency: the front of the Bohicon branch, with its two cash machines. */
function AgencyScene({ id }: SceneProps) {
  const palm = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-2.5 0C-1 -30 -4 -55 1 -84L5 -84C2 -55 4 -30 4 0Z" fill="#8a6a4b" />
      {[-172, -146, -112, -68, -34, -8].map((a, i) => (
        <path key={a} d="M0 0C16 -10 36 -8 50 6C34 2 16 4 0 0Z" transform={`translate(3 -84) rotate(${a})`} fill={i % 2 ? "#3f7f5a" : "#2f6b49"} />
      ))}
    </g>
  );
  const atm = (x: number) => (
    <g key={x}>
      <rect x={x} y="146" width="27" height="54" rx="2.5" fill="#0b2038" />
      <rect x={x} y="146" width="27" height="10" rx="2.5" fill="#ff6a1f" />
      <text x={x + 13.5} y="153.8" textAnchor="middle" fontSize="7" fontWeight="700" fill="#07182b" style={font}>
        DAB
      </text>
      <rect x={x + 4.5} y="160" width="18" height="12" rx="1.2" fill="#bfe0f5" />
      <path d={`M${x + 4.5} 172l9-12h5l-9 12Z`} fill="#fff" fillOpacity="0.55" />
      <rect x={x + 6.5} y="176" width="14" height="6.5" rx="1" fill="#8fa0b3" />
      <rect x={x + 5.5} y="187" width="16" height="2.4" rx="1.2" fill="#04101f" />
    </g>
  );
  return (
    <>
      <defs>
        <Gradient id={id("sky")} stops={["#8fc0e8", "#cfe4f4", "#fbeee2"]} />
        <Gradient id={id("wall")} stops={["#ffffff", "#e9e6e0"]} />
        <Gradient id={id("side")} stops={["#d5d0c7", "#beb8ad"]} />
        <Gradient id={id("sign")} stops={["#17375c", "#0b2038"]} />
        <Gradient id={id("glass")} stops={["#8db7d6", "#4d7fa8", "#2c5478"]} angle="diagonal" />
        <Gradient id={id("ground")} stops={["#d7cfc4", "#bfb6a9"]} />
        <clipPath id={id("panes")}>
          <path d="M170 112h52v88h-52ZM228 112h72v70h-72Z" />
        </clipPath>
      </defs>
      <rect width="400" height="250" fill={`url(#${id("sky")})`} />
      <circle cx="330" cy="46" r="17" fill="#fff" fillOpacity="0.85" />
      <path d="M30 58a11 11 0 0 1 20-6 14 14 0 0 1 26 5 8 8 0 0 1 2 16H34a8 8 0 0 1-4-15ZM250 36a7 7 0 0 1 13-4 9 9 0 0 1 17 4 5 5 0 0 1 1 10h-29a5 5 0 0 1-2-10Z" fill="#fff" fillOpacity="0.75" />
      <path d="M0 170C40 150 70 162 96 152V205H0ZM400 160C366 146 340 160 312 150V205H400Z" fill="#9dbfa5" />
      <rect y="200" width="400" height="50" fill={`url(#${id("ground")})`} />
      <rect y="226" width="400" height="24" fill="#66707c" />
      <path d="M0 226H400" stroke="#f5f2ec" strokeWidth="2.5" />
      <path d="M16 239h40M96 239h40M176 239h40M256 239h40M336 239h40" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" />
      <Shadow id={id("s1")} cx={204} cy={203} rx={150} ry={10} opacity={0.5} />
      {palm(64, 204, 1.15)}

      {/* Building */}
      <path d="M314 72 334 80V200H314Z" fill={`url(#${id("side")})`} />
      <rect x="86" y="72" width="228" height="128" fill={`url(#${id("wall")})`} />
      <path d="M80 66H320L338 74V80H314V72H80Z" fill="#c9c3b8" />
      <rect x="80" y="62" width="240" height="10" fill="#fff" />
      <rect x="86" y="74" width="228" height="30" fill={`url(#${id("sign")})`} />
      <g transform="translate(142 75.5) scale(0.7)">
        <MarkShapes tone="dark" />
      </g>
      <Name x={174} y={82} width={84} inverted />
      <rect x="86" y="104" width="228" height="3" fill="#ff6a1f" />
      <rect x="86" y="107" width="228" height="5" fill="#04101f" fillOpacity="0.14" />

      {/* Two cash machines under their canopy */}
      <path d="M92 138h70l5 6H88Z" fill="#ff6a1f" />
      <path d="M88 144h79v3H88Z" fill="#c94a0c" />
      {atm(96)}
      {atm(131)}

      {/* Glass doors and window, with one reflection across all the panes */}
      <rect x="167" y="110" width="58" height="90" fill="#0b2038" />
      <rect x="226" y="110" width="77" height="75" fill="#0b2038" />
      <path d="M170 112h52v88h-52ZM228 112h72v70h-72Z" fill={`url(#${id("glass")})`} />
      <g clipPath={`url(#${id("panes")})`}>
        <path d="M150 204 212 104h18l-62 100ZM232 204l62-100h10l-62 100Z" fill="#fff" fillOpacity="0.22" />
        <path d="M228 168h72v14h-72Z" fill="#0b2038" fillOpacity="0.45" />
        <circle cx="246" cy="156" r="5" fill="#0b2038" fillOpacity="0.5" />
        <path d="M236 176c0-9 4-13 10-13s10 4 10 13Z" fill="#0b2038" fillOpacity="0.5" />
        <circle cx="282" cy="156" r="5" fill="#0b2038" fillOpacity="0.5" />
        <path d="M272 176c0-9 4-13 10-13s10 4 10 13Z" fill="#0b2038" fillOpacity="0.5" />
      </g>
      <path d="M196 112v88M264 112v70" stroke="#0b2038" strokeWidth="2.5" />
      <path d="M191.5 148v18M200.5 148v18" stroke="#f5f5f5" strokeWidth="2" strokeLinecap="round" />
      <rect x="182" y="124" width="28" height="11" rx="2" fill="#fff" />
      <text x="196" y="132" textAnchor="middle" fontSize="7" fontWeight="700" fill="#067647" style={font}>
        Ouvert
      </text>
      <path d="M162 200h68l5 5h-78Z" fill="#f5f2ec" />

      {/* Planters */}
      {[240, 278].map((x) => (
        <g key={x}>
          <path d={`M${x - 2} 194c-3-10 5-9 6-14 3 4 5 2 7-1 1 5 9 3 7 15Z`} fill="#2f6b49" />
          <path d={`M${x - 4} 192h26l-2.5 12h-21Z`} fill="#8b8478" />
        </g>
      ))}
      {palm(348, 214, 1.3)}
    </>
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

const scenes: Record<Article["category"], (props: SceneProps) => ReactNode> = {
  "Alerte fraude": FraudScene,
  Agence: AgencyScene,
  Offre: OfferScene,
  Maintenance: MaintenanceScene,
};

export function ArticleArt({ category, className = "" }: { category: Article["category"]; className?: string }) {
  const Scene = scenes[category];
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shapeRendering="geometricPrecision" textRendering="geometricPrecision" className={className}>
      <Scene id={(n) => `${uid}-${n}`} />
    </svg>
  );
}
