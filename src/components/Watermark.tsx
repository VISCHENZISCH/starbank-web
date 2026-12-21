import { STAR } from "./Logo";

const tones = {
  light: { line: "stroke-line", dot: "fill-line", surface: "fill-white" },
  tinted: { line: "stroke-line", dot: "fill-line", surface: "fill-tint" },
  dark: { line: "stroke-white/15", dot: "fill-gold/70", surface: "fill-night" },
};

// Three concentric rings around the star (the logo's tilted orbit would read as a skewed oval at this size).
const C = 16;
const RINGS = [13.5, 18.5, 22.5];
const DOT_ANGLE = (-32 * Math.PI) / 180;

export function Watermark({ className = "", tone = "light" }: { className?: string; tone?: keyof typeof tones }) {
  const t = tones[tone];
  const stroke = { fill: "none", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke", className: t.line } as const;
  return (
    <svg viewBox="-8 -8 48 48" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      {RINGS.map((r) => (
        <circle key={r} cx={C} cy={C} r={r} {...stroke} />
      ))}
      <path d={STAR} strokeLinejoin="round" {...stroke} fill={undefined} className={`${t.line} ${t.surface}`} />
      <circle cx={C + RINGS[0] * Math.cos(DOT_ANGLE)} cy={C + RINGS[0] * Math.sin(DOT_ANGLE)} r="1.4" className={t.dot} />
    </svg>
  );
}
