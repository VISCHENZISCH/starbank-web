import { useId } from "react";

const TILE = 24;
const HEIGHT = 10;

/** Un tour de tresse : chaque fil passe dessus, puis dessous. */
function Braid({ front, back }: { front: string; back: string }) {
  const id = useId();
  const over = (d: string, color: string) => (
    <>
      <path d={d} className="stroke-white" strokeWidth="4.6" />
      <path d={d} className={color} strokeWidth="2.4" />
    </>
  );
  return (
    <svg width="100%" height={HEIGHT} className="block">
      <pattern id={id} width={TILE} height={HEIGHT} patternUnits="userSpaceOnUse">
        <g fill="none">
          <path d="M-.5 8C6 8 6 2 12.5 2" className={back} strokeWidth="2.4" />
          <path d="M11.5 8C18 8 18 2 24.5 2" className={front} strokeWidth="2.4" />
          {over("M-.5 2C6 2 6 8 12.5 8", front)}
          {over("M11.5 2C18 2 18 8 24.5 8", back)}
        </g>
      </pattern>
      <rect width="100%" height={HEIGHT} fill={`url(#${id})`} />
    </svg>
  );
}

/** Avancement en fil tressé, qui se remplit comme une barre de téléchargement. */
export function BraidProgress({ value, max }: { value: number; max: number }) {
  return (
    <div aria-hidden="true" className="relative">
      <Braid front="stroke-neutral-300" back="stroke-neutral-200" />
      <div className="absolute inset-y-0 left-0 overflow-hidden bg-white transition-[width] duration-1000" style={{ width: `${(value / max) * 100}%` }}>
        <Braid front="stroke-orange" back="stroke-orange-deep" />
      </div>
    </div>
  );
}
