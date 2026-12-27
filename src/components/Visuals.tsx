import { useId, type ReactNode } from "react";
import { site } from "@/content/site";
import type { BankCard } from "@/content/types";
import { STAR, StarMark, Wordmark } from "./Logo";

type Tone = {
  base: [string, string, string];
  print: string;
  printOpacity: number;
  face: string;
  shade: string;
  sub: string;
  chip: [string, string, string, string];
  chipLine: string;
  inverted: boolean;
  label: string;
};

const gold: Tone["chip"] = ["#fbe9b4", "#dcae52", "#f4d78e", "#bd8c3c"];
const silver: Tone["chip"] = ["#ffffff", "#b9c2cd", "#eef1f5", "#929dab"];

const cardTone: Record<BankCard["tone"], Tone> = {
  white: {
    base: ["#ffffff", "#f8f6f2", "#ece8e0"],
    print: "#0b2038",
    printOpacity: 0.05,
    face: "#0b2038",
    shade: "#b7ae9e",
    sub: "#35455a",
    chip: gold,
    chipLine: "#7d5819",
    inverted: false,
    label: "Débit",
  },
  blue: {
    base: ["#2a66a8", "#1c4d86", "#133a69"],
    print: "#ffffff",
    printOpacity: 0.055,
    face: "#ffffff",
    shade: "#04101f",
    sub: "#d5e0ee",
    chip: silver,
    chipLine: "#56616f",
    inverted: true,
    label: "Pro",
  },
  deep: {
    base: ["#3b4049", "#262a31", "#181b20"],
    print: "#ffffff",
    printOpacity: 0.045,
    face: "#ffdcc6",
    shade: "#000000",
    sub: "#ffc3a3",
    chip: gold,
    chipLine: "#7d5819",
    inverted: true,
    label: "Premium",
  },
};

const CONTACTLESS = [16, 32, 48, 64]
  .map((r) => {
    const x = (r * Math.cos(Math.PI / 4)).toFixed(1);
    const y = (r * Math.sin(Math.PI / 4)).toFixed(1);
    return `M${x} -${y}A${r} ${r} 0 0 1 ${x} ${y}`;
  })
  .join("");

const fontBody = { fontFamily: "var(--font-body), sans-serif" };

type Ids = (name: string) => string;

function useIds(): Ids {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (n) => `${uid}-${n}`;
}

function Plastic({ tone: t, className, children, overlay }: { tone: Tone; className: string; children: ReactNode; overlay?: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={`@container relative aspect-[856/540] w-full rounded-[3.74%/5.93%] ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${t.base.join(", ")})`,
        boxShadow: "0 1px 2px rgb(7 24 43 / 0.18), 0 10px 22px -8px rgb(7 24 43 / 0.34)",
      }}
    >
      <svg viewBox="0 0 856 540" className="absolute inset-0 size-full" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        {children}
      </svg>
      {overlay}
    </div>
  );
}

function Embossed({ x, y, size, spacing = 0, tone: t, children }: { x: number; y: number; size: number; spacing?: number; tone: Tone; children: string }) {
  const text = { x, fontSize: size, fontWeight: 600, letterSpacing: spacing, style: fontBody } as const;
  const d = Math.max(1.2, size / 32);
  return (
    <>
      <text {...text} y={y + d} fill={t.shade}>
        {children}
      </text>
      <text {...text} y={y} fill={t.face}>
        {children}
      </text>
    </>
  );
}

function Chip({ tone: t, id }: { tone: Tone; id: Ids }) {
  const grooves = "M0 34H40M0 70H40M96 34H136M96 70H136M40 0V104M96 0V104M68 0V22M68 82V104";
  return (
    <g transform="translate(66 166)">
      <defs>
        <linearGradient id={id("chip")} x1="0" y1="0" x2="1" y2="1">
          {t.chip.map((c, i) => (
            <stop key={c} offset={[0, 0.38, 0.62, 1][i]} stopColor={c} />
          ))}
        </linearGradient>
        <clipPath id={id("plate")}>
          <rect width="136" height="104" rx="17" />
        </clipPath>
      </defs>
      <rect x="-1.5" y="-1.5" width="139" height="107" rx="18.5" fill="#000" fillOpacity="0.28" />
      <g clipPath={`url(#${id("plate")})`}>
        <rect width="136" height="104" fill={`url(#${id("chip")})`} />
        <path d={grooves} transform="translate(1.4 1.4)" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
        <path d={grooves} fill="none" stroke={t.chipLine} strokeWidth="2.6" />
        <rect x="40" y="22" width="56" height="60" rx="13" fill={`url(#${id("chip")})`} stroke={t.chipLine} strokeWidth="2.6" />
        <path d="M44 34a10 10 0 0 1 9-9H83" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      </g>
      <rect x="1" y="1" width="134" height="102" rx="16" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.6" />
    </g>
  );
}

type CardArtProps = { card: Pick<BankCard, "name" | "tone">; masked?: boolean; holder?: string; className?: string };

/** Numéro et date de démonstration : la banque ne délivre pas encore de carte. */
export const demoCard = { number: ["4821", "0000", "0000", "2026"], expiry: "12/29" };

export function CardArt({ card, masked = false, holder = "VOTRE NOM", className = "" }: CardArtProps) {
  const t = cardTone[card.tone];
  const id = useIds();
  return (
    <Plastic
      tone={t}
      className={className}
      overlay={
        <>
          <Wordmark inverted={t.inverted} className="absolute top-[7cqw] left-[7.7cqw] text-[6.8cqw]" />
          <StarMark inverted={t.inverted} className="absolute right-[6.6cqw] bottom-[3.8cqw] size-[14.5cqw]" />
        </>
      }
    >
      <path d={STAR} transform="translate(470 34) scale(9)" fill={t.print} fillOpacity={t.printOpacity} />
      <text x="790" y="92" textAnchor="end" fontSize="30" fontWeight="600" letterSpacing="3" fill={t.sub} style={fontBody}>
        {t.label}
      </text>
      <Chip tone={t} id={id} />
      <path d={CONTACTLESS} transform="translate(222 218)" fill="none" stroke={t.face} strokeWidth="7" strokeLinecap="round" />
      {(masked ? Array<string>(4).fill("••••") : demoCard.number).map((group, i) => (
        <Embossed key={i} x={64 + i * 182} y={362} size={63} spacing={3} tone={t}>
          {group}
        </Embossed>
      ))}
      <text x="65" y="424" fontSize="24" fontWeight="500" fill={t.sub} style={fontBody}>
        Expire fin
      </text>
      <Embossed x={190} y={426} size={36} spacing={1.5} tone={t}>
        {masked ? "••/••" : demoCard.expiry}
      </Embossed>
      <Embossed x={64} y={486} size={36} spacing={3} tone={t}>
        {masked ? "•••••• ••••••" : holder}
      </Embossed>
    </Plastic>
  );
}

export function CardBack({ card, className = "" }: { card: Pick<BankCard, "name" | "tone">; className?: string }) {
  const t = cardTone[card.tone];
  const id = useIds();
  return (
    <Plastic tone={t} className={className} overlay={<Wordmark inverted={t.inverted} className="absolute bottom-[6.4cqw] left-[7.5cqw] text-[5.4cqw]" />}>
      <defs>
        <linearGradient id={id("stripe")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0f12" />
          <stop offset="0.35" stopColor="#30343b" />
          <stop offset="1" stopColor="#101216" />
        </linearGradient>
        <linearGradient id={id("holo")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dfe6ec" />
          <stop offset="0.25" stopColor="#9fd3dc" />
          <stop offset="0.5" stopColor="#d9b8e6" />
          <stop offset="0.75" stopColor="#f3dfa0" />
          <stop offset="1" stopColor="#a8c4e6" />
        </linearGradient>
        <pattern id={id("sign")} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <rect width="16" height="16" fill="#ffffff" />
          <path d="M0 4h16M0 12h16" stroke="#ff6a1f" strokeOpacity="0.3" strokeWidth="2" />
        </pattern>
      </defs>
      <rect y="50" width="856" height="118" fill={`url(#${id("stripe")})`} />

      <rect x="64" y="204" width="500" height="80" rx="5" fill={`url(#${id("sign")})`} stroke="#0b2038" strokeOpacity="0.18" strokeWidth="1.5" />
      <rect x="576" y="204" width="116" height="80" rx="5" fill="#ffffff" stroke="#0b2038" strokeOpacity="0.3" strokeWidth="1.5" />
      <text x="634" y="260" textAnchor="middle" fontSize="44" fontWeight="600" letterSpacing="2" fill="#0b2038" style={fontBody}>
        123
      </text>

      <text x="64" y="338" fontSize="26" fontWeight="500" fill={t.sub} style={fontBody}>
        Carte perdue ou volée ?
        <tspan x="64" dy="36" fontWeight="600">
          {site.phone}
        </tspan>
      </text>

      <g transform="translate(676 322)">
        <rect width="116" height="88" rx="10" fill={`url(#${id("holo")})`} />
        <path d={STAR} transform="translate(18 1) scale(2)" fill="#fff" fillOpacity="0.75" />
        <rect x="1" y="1" width="114" height="86" rx="9" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      </g>
      <text x="792" y="482" textAnchor="end" fontSize="28" fontWeight="600" letterSpacing="1" fill={t.sub} style={fontBody}>
        {card.name}
      </text>
    </Plastic>
  );
}

export function CardFan({ cards, className = "" }: { cards: Pick<BankCard, "id" | "name" | "tone">[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative mx-auto aspect-[1/0.88] w-full max-w-[34rem] [--decalage:3%] max-sm:-mx-3 max-sm:w-auto max-sm:max-w-none sm:aspect-[1/0.83] sm:[--decalage:7%] ${className}`}>
      {cards.slice(0, 3).map((c, i) => (
        <div key={c.id} className="absolute w-[94%] sm:w-[86%]" style={{ left: `calc(var(--decalage) * ${i})`, top: `${i * 17.2}%` }}>
          <CardArt card={c} />
        </div>
      ))}
    </div>
  );
}
