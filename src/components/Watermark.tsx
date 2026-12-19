import { ORBIT_BACK, ORBIT_FRONT, STAR } from "./Logo";

const tones = {
  light: { line: "stroke-line", dot: "fill-line", surface: "fill-white" },
  tinted: { line: "stroke-line", dot: "fill-line", surface: "fill-tint" },
  dark: { line: "stroke-white/15", dot: "fill-orange/70", surface: "fill-night" },
};

export function Watermark({ className = "", tone = "light" }: { className?: string; tone?: keyof typeof tones }) {
  const t = tones[tone];
  const stroke = { fill: "none", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke", className: t.line } as const;
  return (
    <svg viewBox="-8 -8 48 48" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <circle cx="16" cy="16" r="22.5" {...stroke} />
      <circle cx="16" cy="16" r="18.5" {...stroke} />
      <path d={ORBIT_BACK} strokeLinecap="round" {...stroke} />
      <path d={STAR} strokeLinejoin="round" {...stroke} fill={undefined} className={`${t.line} ${t.surface}`} />
      <path d={ORBIT_FRONT} strokeLinecap="round" {...stroke} />
      <circle cx="24.86" cy="17.88" r="1.4" className={t.dot} />
    </svg>
  );
}
