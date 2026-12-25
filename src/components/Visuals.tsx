import { useId } from "react";
import type { BankCard } from "@/content/types";
import { StarMark, Wordmark } from "./Logo";

/*
 * Bank card drawn to ISO ID-1 proportions (85.6 x 53.98 mm, viewBox 856 x 540) so every detail stays
 * sharp at any size: pearl/navy base, fine guilloche, metallic EMV chip, contactless mark and an
 * embossed number. Text sits in HTML on top, sized in container units (cqw) so it scales with the card.
 */
const cardTone = {
  white: {
    base: ["#fdfaf3", "#f1eadc", "#e9e0cd"],
    line: "#d9632b",
    lineOpacity: 0.16,
    orbit: "#ff6a1f",
    edge: "rgb(11 32 56 / 0.12)",
    ink: "text-navy",
    sub: "text-navy/60",
    emboss: "card-emboss-light",
    inverted: false,
    label: "Débit",
  },
  blue: {
    base: ["#163a63", "#0e2a4a", "#081a30"],
    line: "#8fb0d6",
    lineOpacity: 0.12,
    orbit: "#ff6a1f",
    edge: "rgb(255 255 255 / 0.10)",
    ink: "text-white",
    sub: "text-mist",
    emboss: "card-emboss-dark",
    inverted: true,
    label: "Pro",
  },
  deep: {
    base: ["#132a45", "#0a1a2e", "#040c17"],
    line: "#ff6a1f",
    lineOpacity: 0.13,
    orbit: "#ff6a1f",
    edge: "rgb(255 106 31 / 0.55)",
    ink: "text-white",
    sub: "text-mist",
    emboss: "card-emboss-orange",
    inverted: true,
    label: "Premium",
  },
};

/** Fine interlaced waves, the security print found on real cards. Built once at module load. */
const GUILLOCHE = Array.from({ length: 26 }, (_, i) => {
  const base = 40 + i * 19;
  const amp = 26 + (i % 5) * 3;
  const phase = i * 0.42;
  let d = "";
  for (let x = 0; x <= 856; x += 8) {
    const y = base + amp * Math.sin(x / 92 + phase) + 9 * Math.sin(x / 31 - phase * 2);
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
}).join("");

export function CardArt({ card, className = "" }: { card: Pick<BankCard, "name" | "tone">; className?: string }) {
  const t = cardTone[card.tone];
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `${uid}-${n}`;

  return (
    <div
      aria-hidden="true"
      className={`@container relative aspect-[856/540] w-full overflow-hidden rounded-[3.7%/5.9%] [backface-visibility:hidden] ${className}`}
      style={{ boxShadow: `0 0 0 1px ${t.edge}, 0 2px 3px rgb(7 24 43 / 0.12), 0 18px 34px -16px rgb(7 24 43 / 0.45), 0 40px 60px -40px rgb(7 24 43 / 0.35)` }}
    >
      <svg viewBox="0 0 856 540" className="absolute inset-0 size-full" shapeRendering="geometricPrecision">
        <defs>
          <linearGradient id={id("base")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.base[0]} />
            <stop offset="0.55" stopColor={t.base[1]} />
            <stop offset="1" stopColor={t.base[2]} />
          </linearGradient>
          <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.42" stopColor="#fff" stopOpacity={t.inverted ? 0.07 : 0.55} />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={id("glow")} cx="0.82" cy="0.12" r="0.75">
            <stop offset="0" stopColor={t.orbit} stopOpacity={t.inverted ? 0.18 : 0.12} />
            <stop offset="1" stopColor={t.orbit} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("chip")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f8e3a6" />
            <stop offset="0.3" stopColor="#d9a94c" />
            <stop offset="0.55" stopColor="#f3d488" />
            <stop offset="0.8" stopColor="#b7863a" />
            <stop offset="1" stopColor="#e6c172" />
          </linearGradient>
          <mask id={id("fade")}>
            <rect width="856" height="540" fill={`url(#${id("fadeg")})`} />
          </mask>
          <linearGradient id={id("fadeg")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.3" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>

        <rect width="856" height="540" fill={`url(#${id("base")})`} />
        <rect width="856" height="540" fill={`url(#${id("glow")})`} />
        <path d={GUILLOCHE} fill="none" stroke={t.line} strokeOpacity={t.lineOpacity} strokeWidth="1" mask={`url(#${id("fade")})`} />
        <ellipse cx="610" cy="210" rx="430" ry="118" transform="rotate(-22 610 210)" fill="none" stroke={t.orbit} strokeOpacity="0.55" strokeWidth="2" />
        <ellipse cx="610" cy="210" rx="452" ry="132" transform="rotate(-22 610 210)" fill="none" stroke={t.orbit} strokeOpacity="0.18" strokeWidth="1" />
        <rect width="856" height="540" fill={`url(#${id("sheen")})`} />

        {/* EMV chip: 11 x 8.5 mm, contact plate with the usual eight pads. */}
        <g transform="translate(92 190)">
          <rect width="112" height="86" rx="13" fill={`url(#${id("chip")})`} />
          <rect x="0.75" y="0.75" width="110.5" height="84.5" rx="12.3" fill="none" stroke="#7a5414" strokeOpacity="0.45" strokeWidth="1.5" />
          <g fill="none" stroke="#7a5414" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round">
            <path d="M0 29h34M0 57h34M78 29h34M78 57h34" />
            <path d="M34 0v29M34 57v29M78 0v29M78 57v29" />
            <rect x="34" y="20" width="44" height="46" rx="9" />
            <path d="M56 0v20M56 66v20" />
          </g>
          <rect x="4" y="3" width="104" height="22" rx="10" fill="#fff" fillOpacity="0.22" />
        </g>

        {/* Contactless (EMVCo-style waves, drawn generically). */}
        <g transform="translate(236 206)" fill="none" stroke={t.inverted ? "#f5f5f5" : "#0b2038"} strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round">
          <path d="M4 20a30 30 0 0 1 0 14" />
          <path d="M16 10a46 46 0 0 1 0 34" />
          <path d="M28 1a62 62 0 0 1 0 52" />
          <path d="M40 -8a78 78 0 0 1 0 70" />
        </g>
      </svg>

      <div className="relative flex h-full flex-col justify-between px-[7.5cqw] pt-[7cqw] pb-[5.5cqw]">
        <div className="flex items-start justify-between">
          <Wordmark inverted={t.inverted} className="text-[5.6cqw]" />
          <span className={`pt-[0.8cqw] text-[2.6cqw] font-semibold tracking-[0.18em] uppercase ${t.sub}`}>{t.label}</span>
        </div>

        <div className={`mt-auto ${t.ink}`}>
          {/* Leaves the chip band free: on a real card the number runs under the chip, not against it. */}
          <p className={`font-sans text-[6.4cqw] leading-none font-semibold tracking-[0.11em] whitespace-nowrap tabular-nums ${t.emboss}`}>
            4821 0000 0000 2026
          </p>
          <div className="mt-[3.2cqw] flex items-end justify-between gap-[4cqw]">
            <div className="min-w-0">
              <p className={`text-[3cqw] leading-none font-semibold tracking-[0.14em] uppercase ${t.emboss}`}>Votre nom</p>
              <p className={`mt-[1.6cqw] text-[2.4cqw] leading-none ${t.sub}`}>{card.name}</p>
            </div>
            <div className="flex items-end gap-[1.4cqw]">
              <span className={`text-[1.7cqw] leading-tight font-semibold tracking-wider uppercase ${t.sub}`}>
                Fin
                <br />
                valid.
              </span>
              <span className={`text-[3.4cqw] leading-none font-semibold tabular-nums ${t.emboss}`}>12/29</span>
            </div>
            <StarMark className="-mr-[1cqw] size-[13cqw] shrink-0" inverted={t.inverted} />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Back of the same card, drawn to the same ISO ID-1 grid as CardArt: magnetic stripe, signature panel
 * with the security code, a holographic star and the small print found on real cards.
 */
export function CardBack({ card, className = "" }: { card: Pick<BankCard, "name" | "tone">; className?: string }) {
  const t = cardTone[card.tone];
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const small = t.inverted ? "#aab6c5" : "#4b5563";

  return (
    <div
      aria-hidden="true"
      className={`@container relative aspect-[856/540] w-full overflow-hidden rounded-[3.7%/5.9%] [backface-visibility:hidden] ${className}`}
      style={{ boxShadow: `0 0 0 1px ${t.edge}, 0 2px 3px rgb(7 24 43 / 0.12), 0 18px 34px -16px rgb(7 24 43 / 0.45)` }}
    >
      <svg viewBox="0 0 856 540" className="absolute inset-0 size-full" shapeRendering="geometricPrecision">
        <defs>
          <linearGradient id={id("base")} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={t.base[0]} />
            <stop offset="0.55" stopColor={t.base[1]} />
            <stop offset="1" stopColor={t.base[2]} />
          </linearGradient>
          <linearGradient id={id("stripe")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1d22" />
            <stop offset="0.45" stopColor="#2c2f36" />
            <stop offset="1" stopColor="#121418" />
          </linearGradient>
          <linearGradient id={id("holo")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3d9a0" />
            <stop offset="0.25" stopColor="#bfe3e8" />
            <stop offset="0.5" stopColor="#e7c6ee" />
            <stop offset="0.75" stopColor="#f6e7b5" />
            <stop offset="1" stopColor="#b9cfe9" />
          </linearGradient>
          <pattern id={id("sign")} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="14" height="14" fill="#fbf8f1" />
            <path d="M0 3h14M0 10h14" stroke="#ff6a1f" strokeOpacity="0.35" strokeWidth="2" />
          </pattern>
          <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.62" stopColor="#fff" stopOpacity={t.inverted ? 0.06 : 0.5} />
            <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="856" height="540" fill={`url(#${id("base")})`} />
        <path d={GUILLOCHE} fill="none" stroke={t.line} strokeOpacity={t.lineOpacity * 0.8} strokeWidth="1" />

        {/* Magnetic stripe: 12.7 mm band, 5.5 mm from the top edge. */}
        <rect y="50" width="856" height="96" fill={`url(#${id("stripe")})`} />
        <rect y="50" width="856" height="2" fill="#fff" fillOpacity="0.08" />

        {/* Signature panel and security code box. */}
        <rect x="56" y="186" width="520" height="70" rx="3" fill={`url(#${id("sign")})`} />
        <rect x="586" y="186" width="98" height="70" rx="3" fill="#fbf8f1" />
        <text x="635" y="232" textAnchor="middle" fontSize="30" fontStyle="italic" fontWeight="600" fill="#0b2038" fontFamily="var(--font-body), sans-serif">
          123
        </text>

        {/* Holographic star sticker. */}
        <g transform="translate(704 290)">
          <rect width="104" height="104" rx="12" fill={`url(#${id("holo")})`} />
          <rect width="104" height="104" rx="12" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M52 18l9.6 20.8 22.6 2.6-16.8 15.4 4.6 22.4L52 67.8 32 79.2l4.6-22.4-16.8-15.4 22.6-2.6z" fill="#fff" fillOpacity="0.55" />
        </g>

        <rect width="856" height="540" fill={`url(#${id("sheen")})`} />
      </svg>

      <div className="absolute inset-x-[6.5cqw] top-[51cqw] bottom-[6cqw] flex flex-col justify-between">
        <p className="max-w-[76%] text-[1.85cqw] leading-snug" style={{ color: small }}>
          Cette carte reste la propriété de StarBank. Elle doit être signée et restituée sur simple demande. Carte perdue ou volée :
          faites opposition au plus vite auprès du service client.
        </p>
        <div className="flex items-end justify-between">
          <Wordmark inverted={t.inverted} className="text-[4.2cqw]" />
          <span className="text-[2cqw] font-semibold tracking-[0.16em] uppercase" style={{ color: small }}>
            {card.name}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * The three cards fanned out, front faces only: used beside the card fees on Tarifs. Each card is
 * 76% of the box and steps down and right, so every logo stays visible and nothing leaves the box.
 */
export function CardFan({ cards, className = "" }: { cards: Pick<BankCard, "id" | "name" | "tone">[]; className?: string }) {
  const place = [
    { left: "3%", top: "6%", rotate: "-7deg" },
    { left: "12%", top: "21%", rotate: "-2deg" },
    { left: "21%", top: "36%", rotate: "3deg" },
  ];
  return (
    <div aria-hidden="true" className={`relative mx-auto aspect-[1/0.8] w-full max-w-md ${className}`}>
      {cards.slice(0, 3).map((c, i) => (
        <div key={c.id} className="absolute w-[76%]" style={{ left: place[i].left, top: place[i].top, rotate: place[i].rotate }}>
          <CardArt card={c} />
        </div>
      ))}
    </div>
  );
}
