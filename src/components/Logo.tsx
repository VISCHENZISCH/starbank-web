export const STAR = "M16 6 18.65 12.96 26.08 13.32 20.28 17.99 22.23 25.18 16 21.1 9.77 25.18 11.72 17.99 5.92 13.32 13.35 12.96Z";
export const ORBIT_FRONT = "M28.91 10.46A14.6 5.2 -24 0 1 2.5 22.22";
export const ORBIT_BACK = "M2.5 22.22A14.6 5.2 -24 0 1 28.91 10.46";

type MarkProps = { className?: string; inverted?: boolean };

export function StarMark({ className, inverted = false }: MarkProps) {
  const knockout = inverted ? "stroke-sb-900" : "stroke-white";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d={ORBIT_BACK} fill="none" className="stroke-sb-500" strokeWidth="1.6" strokeLinecap="round" />
      <path d={STAR} strokeWidth="1.4" strokeLinejoin="round" className={inverted ? "fill-white stroke-white" : "fill-sb-900 stroke-sb-900"} />
      <path d={ORBIT_FRONT} fill="none" className={knockout} strokeWidth="4.4" strokeLinecap="round" />
      <path d={ORBIT_FRONT} fill="none" className="stroke-sb-500" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="24.86" cy="17.88" r="2.1" strokeWidth="1.4" className={`fill-sb-500 ${knockout}`} />
    </svg>
  );
}

type Props = { variant?: "full" | "mark"; size?: "md" | "xl"; className?: string; inverted?: boolean };

const sizes = {
  md: { gap: "gap-2", mark: "size-9", text: "text-[1.4rem]" },
  xl: { gap: "gap-4 sm:gap-6", mark: "size-20 sm:size-28 lg:size-36", text: "text-5xl sm:text-7xl lg:text-8xl" },
};

export function Logo({ variant = "full", size = "md", className = "", inverted = false }: Props) {
  const s = sizes[size];
  if (variant === "mark") {
    return (
      <span role="img" aria-label="StarBank" className={className}>
        <StarMark className="size-8" inverted={inverted} />
      </span>
    );
  }
  return (
    <span role={size === "xl" ? "img" : undefined} aria-label={size === "xl" ? "StarBank" : undefined} className={`inline-flex items-center ${s.gap} ${className}`}>
      <StarMark className={`${s.mark} shrink-0`} inverted={inverted} />
      <span aria-hidden={size === "xl" ? true : undefined} className={`font-display ${s.text} leading-none tracking-[-0.03em] ${inverted ? "text-white" : "text-sb-900"}`}>
        <span className="font-bold">Star</span>
        <span className="font-light">Bank</span>
      </span>
    </span>
  );
}
