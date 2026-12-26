import type { BankCard } from "@/content/types";
import { CardArt, CardBack } from "./Visuals";

type Item = { title: string; text: string };
type Props = { card: Pick<BankCard, "name" | "tone">; items: Item[] };

/*
 * Marker positions in % of the card, on the CardArt / CardBack ISO grid (856 x 540):
 * after the number and the expiry date on the front, beside the security code box on the back,
 * so a marker never covers what it points at.
 */
const front = [
  { left: "94.5%", top: "63%" },
  { left: "41%", top: "76.5%" },
];
const back = { left: "88%", top: "45%" };

function Marker({ n, at }: { n: number; at: { left: string; top: string } }) {
  return (
    <span
      className="absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange-deep font-display text-base leading-none font-bold text-white ring-2 ring-white sm:size-9 sm:text-xl"
      style={at}
    >
      {n}
    </span>
  );
}

/** Front and back of a card with numbered markers on the details never to share, beside their explanation. */
export function CardAnatomy({ card, items }: Props) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div aria-hidden="true" className="mx-auto grid w-full max-w-md gap-7 sm:gap-10">
        <div className="relative -rotate-2">
          <CardArt card={card} />
          {front.map((at, i) => (
            <Marker key={i} n={i + 1} at={at} />
          ))}
        </div>
        <div className="relative rotate-2 sm:ml-[8%]">
          <CardBack card={card} />
          <Marker n={3} at={back} />
        </div>
      </div>

      <ol className="divide-y divide-line border-y border-line">
        {items.map((it, i) => (
          <li key={it.title} className="flex gap-5 py-6">
            <span className="w-6 shrink-0 font-display text-2xl leading-7 font-semibold text-orange-deep tabular-nums">{i + 1}</span>
            <span>
              <span className="block font-display text-lg font-semibold text-ink">{it.title}</span>
              <span className="mt-1 block text-neutral-700">{it.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
