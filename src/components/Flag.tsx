/** Small 3:2 flags of the UEMOA countries. Decorative: always label them next to the flag. */
const star = (cx: number, cy: number, r: number) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r * 0.4 : r;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  });
  return pts.join(" ");
};

const flags = {
  bj: (
    <>
      <rect width="15" height="10" fill="#e8112d" />
      <rect width="15" height="5" fill="#fcd116" />
      <rect width="6" height="10" fill="#008751" />
    </>
  ),
  bf: (
    <>
      <rect width="15" height="10" fill="#009e49" />
      <rect width="15" height="5" fill="#ef2b2d" />
      <polygon points={star(7.5, 5, 1.9)} fill="#fcd116" />
    </>
  ),
  ci: (
    <>
      <rect width="15" height="10" fill="#fff" />
      <rect width="5" height="10" fill="#f77f00" />
      <rect x="10" width="5" height="10" fill="#009e60" />
    </>
  ),
  gw: (
    <>
      <rect width="15" height="10" fill="#009e49" />
      <rect width="15" height="5" fill="#fcd116" />
      <rect width="5" height="10" fill="#ce1126" />
      <polygon points={star(2.5, 5, 1.6)} fill="#000" />
    </>
  ),
  ml: (
    <>
      <rect width="5" height="10" fill="#14b53a" />
      <rect x="5" width="5" height="10" fill="#fcd116" />
      <rect x="10" width="5" height="10" fill="#ce1126" />
    </>
  ),
  ne: (
    <>
      <rect width="15" height="10" fill="#fff" />
      <rect width="15" height="3.34" fill="#e05206" />
      <rect y="6.66" width="15" height="3.34" fill="#0db02b" />
      <circle cx="7.5" cy="5" r="1.2" fill="#e05206" />
    </>
  ),
  sn: (
    <>
      <rect width="5" height="10" fill="#00853f" />
      <rect x="5" width="5" height="10" fill="#fdef42" />
      <rect x="10" width="5" height="10" fill="#e31b23" />
      <polygon points={star(7.5, 5, 1.7)} fill="#00853f" />
    </>
  ),
  tg: (
    <>
      {[0, 2, 4].map((i) => (
        <rect key={i} y={i * 2} width="15" height="2" fill="#006a4e" />
      ))}
      {[1, 3].map((i) => (
        <rect key={i} y={i * 2} width="15" height="2" fill="#ffce00" />
      ))}
      <rect width="6" height="6" fill="#d21034" />
      <polygon points={star(3, 3, 1.9)} fill="#fff" />
    </>
  ),
} as const;

export type FlagCode = keyof typeof flags;

export function Flag({ code, className = "h-4 w-6" }: { code: FlagCode; className?: string }) {
  return (
    <svg viewBox="0 0 15 10" aria-hidden="true" className={`shrink-0 ${className}`}>
      {flags[code]}
    </svg>
  );
}
