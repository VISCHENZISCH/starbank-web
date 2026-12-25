import { StarMark } from "./Logo";

/**
 * Grey StarBank star behind the content of one section, cut by its right edge. It belongs to that section
 * and scrolls with it: the parent must be `relative isolate overflow-hidden`.
 * On phones it is smaller and sits at the top, beside the heading rather than under the text.
 */
export function SectionStar({ tone = "light", className = "top-5 sm:top-1/2 sm:-translate-y-1/2" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <StarMark
      tone={tone === "dark" ? "greyDark" : "grey"}
      className={`pointer-events-none absolute -right-14 -z-10 w-40 select-none sm:-right-24 sm:w-96 lg:-right-20 lg:w-[30rem] ${className}`}
    />
  );
}
