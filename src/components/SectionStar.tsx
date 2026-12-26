import { StarMark } from "./Logo";

/**
 * Grey StarBank star of one section. It belongs to that section and scrolls with it: the parent must be
 * `relative isolate overflow-hidden`. By default it sits in the top right corner, in the empty space beside
 * the heading, never under the text or the prices. `place="side"` is the large one, for sections whose text
 * leaves the right side free.
 */
const places = {
  corner: "-top-3 -right-8 w-28 sm:w-40 lg:-top-6 lg:w-56",
  side: "-top-3 -right-8 w-28 sm:w-40 lg:-top-6 lg:w-56 xl:top-1/2 xl:-right-24 xl:w-[26rem] xl:-translate-y-1/2",
};

export function SectionStar({ tone = "light", place = "corner", className = "" }: { tone?: "light" | "dark"; place?: keyof typeof places; className?: string }) {
  return <StarMark tone={tone === "dark" ? "greyDark" : "grey"} className={`pointer-events-none absolute -z-10 select-none ${places[place]} ${className}`} />;
}
