import { StarMark } from "./Logo";

/**
 * Grey StarBank star behind the content of one section, cut by its right edge. It belongs to that section
 * and scrolls with it: the parent must be `relative isolate overflow-hidden`.
 */
export function SectionStar({ tone = "light", className = "top-1/2 -translate-y-1/2" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <StarMark
      tone={tone === "dark" ? "greyDark" : "grey"}
      className={`pointer-events-none absolute -right-20 -z-10 w-64 select-none sm:-right-24 sm:w-96 lg:-right-20 lg:w-[30rem] ${className}`}
    />
  );
}
