const STAR = "M16 6 18.65 12.96 26.08 13.32 20.28 17.99 22.23 25.18 16 21.1 9.77 25.18 11.72 17.99 5.92 13.32 13.35 12.96Z";
const ORBIT_FRONT = "M28.91 10.46A14.6 5.2 -24 0 1 2.5 22.22";
const ORBIT_BACK = "M2.5 22.22A14.6 5.2 -24 0 1 28.91 10.46";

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

type Props = { variant?: "full" | "mark"; className?: string; inverted?: boolean };

export function Logo({ variant = "full", className = "", inverted = false }: Props) {
  if (variant === "mark") {
    return (
      <span role="img" aria-label="StarBank" className={className}>
        <StarMark className="size-8" inverted={inverted} />
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <StarMark className="size-9 shrink-0" inverted={inverted} />
      <span className={`font-display text-[1.4rem] leading-none tracking-[-0.03em] ${inverted ? "text-white" : "text-sb-900"}`}>
        <span className="font-bold">Star</span>
        <span className="font-light">Bank</span>
      </span>
    </span>
  );
}
