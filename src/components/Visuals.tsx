import type { BankCard } from "@/content/types";
import { StarMark, Wordmark } from "./Logo";

const cardTone = {
  white: { box: "bg-ivory text-navy ring-1 ring-line", orbit: "stroke-gold", sub: "text-neutral-600", inverted: false },
  blue: { box: "bg-navy text-ivory ring-1 ring-white/10", orbit: "stroke-gold", sub: "text-mist", inverted: true },
  deep: { box: "bg-night text-ivory ring-1 ring-gold/60", orbit: "stroke-gold", sub: "text-mist", inverted: true },
};

export function CardArt({ card, className = "" }: { card: Pick<BankCard, "name" | "tone">; className?: string }) {
  const t = cardTone[card.tone];
  return (
    <div aria-hidden="true" className={`relative aspect-[1.586] w-full overflow-hidden rounded-[0.9rem] p-5 shadow-float sm:p-6 ${t.box} ${className}`}>
      <svg viewBox="0 0 320 200" fill="none" className="absolute inset-0 size-full">
        <ellipse cx="230" cy="70" rx="170" ry="48" transform="rotate(-22 230 70)" className={t.orbit} strokeOpacity="0.7" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
      <StarMark className="absolute top-5 right-5 size-10 sm:top-6 sm:right-6" inverted={t.inverted} />
      <div className="relative flex h-full flex-col justify-between">
        <Wordmark inverted={t.inverted} className="text-lg" />
        <div className="grid h-8 w-11 grid-cols-3 gap-px overflow-hidden rounded-[5px] bg-gold/80 p-px">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="bg-gold" />
          ))}
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-sans text-[0.85rem] font-semibold tracking-[0.16em] whitespace-nowrap tabular-nums sm:text-base">4821 0000 0000 2026</p>
            <p className={`mt-1 text-xs ${t.sub}`}>{card.name}</p>
          </div>
          <p className={`text-xs tabular-nums ${t.sub}`}>12/29</p>
        </div>
      </div>
    </div>
  );
}
