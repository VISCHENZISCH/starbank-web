import { useId } from "react";

/*
 * Same drawing as the back office (starbank-core-api, wwwroot/img/logo-starbank.svg): a regular star, a closed
 * orbit that passes behind then in front of it, and the name in Oxanium ExtraBold (OFL) converted to outlines.
 */
export const STAR = "M20.000 6.000L24.033 15.049L33.885 16.088L26.526 22.720L28.582 32.412L20.000 27.462L11.418 32.412L13.474 22.720L6.115 16.088L15.967 15.049Z";
const ORBIT_FRONT = "M37.290 10.907A18.4 5.8 -20 0 1 2.710 23.493";
const STAR_TEXT =
  "M46 28.26V25.45H55.01Q55.33 25.45 55.33 25.13V23.16Q55.33 22.75 54.99 22.7L49.62 21.59Q46 20.9 46 16.75V15.1Q46 10 51.1 10H57.54L59.8 11.74V14.55H51.36Q51.04 14.55 51.04 14.87V16.72Q51.04 17.1 51.39 17.19L56.75 18.23Q60.38 18.99 60.38 23.1V24.9Q60.38 30 55.28 30H48.26ZM63.62 25.13V10H68.46V14.58H73.19V18.78H68.46V25.42Q68.46 25.8 68.84 25.8H73.48V28.49L71.45 30H68.49Q63.62 30 63.62 25.13ZM80.55 30Q75.68 30 75.68 25.28Q75.68 20.55 80.55 20.55H83.88V19.16Q83.88 18.78 83.51 18.78H77.39V16.09L79.42 14.58H83.86Q88.72 14.58 88.72 19.45V30ZM80.52 25.42Q80.52 25.8 80.9 25.8H83.88V24.2H80.9Q80.52 24.2 80.52 24.58ZM92.43 30V16.67Q93.54 14.58 96.72 14.58H99.97L102 16.09V18.78H98.17Q97.48 18.78 97.28 19.1V30Z";
const BANK_TEXT =
  "M105.01 30V10H114.58Q119.68 10 119.68 15.1V16.7Q119.68 17.68 119.1 18.38L118.09 19.59L119.3 20.61Q120.26 21.39 120.26 22.93V24.9Q120.26 30 115.16 30ZM110.06 25.45H114.9Q115.22 25.45 115.22 25.13V22.41Q115.22 22.09 114.9 22.09H110.06ZM110.06 17.54H114.32Q114.64 17.54 114.64 17.22V14.87Q114.64 14.55 114.32 14.55H110.06ZM127.8 30Q122.93 30 122.93 25.28Q122.93 20.55 127.8 20.55H131.13V19.16Q131.13 18.78 130.75 18.78H124.64V16.09L126.67 14.58H131.1Q135.97 14.58 135.97 19.45V30ZM127.77 25.42Q127.77 25.8 128.14 25.8H131.13V24.2H128.14Q127.77 24.2 127.77 24.58ZM139.8 30V14.58H148.43Q153.3 14.58 153.3 19.45V30H148.46V19.16Q148.46 18.78 148.09 18.78H144.64V30ZM157.13 30V8.55H161.97V19.39L166.43 14.58H171.22L171.59 15.36L166.35 20.99L172 29.22L171.62 30H166.87L163.16 24.43L161.97 25.74V30Z";

type MarkProps = { className?: string; inverted?: boolean };

const markTones = {
  light: { star: "fill-navy", orbit: "stroke-orange", dot: "fill-orange" },
  dark: { star: "fill-[#f5f5f5]", orbit: "stroke-orange", dot: "fill-orange" },
  // Watermarks (SectionStar): one grey, pale enough for text to stay above 4.5:1 on top of it.
  grey: { star: "fill-[#d0d5db]", orbit: "stroke-[#d0d5db]", dot: "fill-[#d0d5db]" },
  greyDark: { star: "fill-[#2a394b]", orbit: "stroke-[#2a394b]", dot: "fill-[#2a394b]" },
};
type MarkTone = keyof typeof markTones;

const inkFill = (inverted: boolean) => (inverted ? "fill-[#f5f5f5]" : "fill-navy");

/** Star and orbit, drawn in a 40 x 40 box. Masks cut the gaps, so the mark sits on any background. */
export function MarkShapes({ tone }: { tone: MarkTone }) {
  const t = markTones[tone];
  const id = useId();
  const box = { maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 40, height: 40 } as const;
  return (
    <>
      <defs>
        <mask id={`${id}-gap`} {...box}>
          <path fill="#fff" d="M0 0h40v40H0z" />
          <path d={ORBIT_FRONT} fill="none" stroke="#000" strokeWidth="4.6" />
        </mask>
        <mask id={`${id}-behind`} {...box}>
          <path fill="#fff" d="M0 0h40v40H0z" />
          <path d={STAR} />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <ellipse cx="20" cy="17.2" rx="18.4" ry="5.8" transform="rotate(-20 20 17.2)" fill="none" className={t.orbit} strokeWidth="2.1" />
      </g>
      <path d={STAR} mask={`url(#${id}-gap)`} className={t.star} />
      <path d={ORBIT_FRONT} fill="none" className={t.orbit} strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="32.404" cy="8.885" r="2.5" className={t.dot} />
    </>
  );
}

export function NameShapes({ inverted }: { inverted: boolean }) {
  return (
    <>
      <path d={STAR_TEXT} className={inkFill(inverted)} />
      <path d={BANK_TEXT} className="fill-orange" />
    </>
  );
}

/** Star and orbit alone. `inverted` is for dark surfaces. */
export function StarMark({ className, inverted = false, tone = inverted ? "dark" : "light" }: MarkProps & { tone?: MarkTone }) {
  return (
    <svg viewBox="0 -0.8 40 40" aria-hidden="true" className={className}>
      <MarkShapes tone={tone} />
    </svg>
  );
}

/** The name alone. Its height follows the font size, so it is sized with a text-* class. */
export function Wordmark({ inverted = false, className = "" }: MarkProps) {
  return (
    <svg viewBox="46 8.55 126 21.45" role="img" aria-label="StarBank" className={`h-[0.9em] w-auto shrink-0 ${className}`}>
      <NameShapes inverted={inverted} />
    </svg>
  );
}

const sizes = {
  md: "w-44 xl:w-52",
  // Header: compact on mobile, from lg it spans the two rows of the header (top bar + navigation).
  header: "w-40 lg:w-48 xl:w-64",
  xl: "w-72 sm:w-[26rem] lg:w-[34rem]",
};

type Props = { size?: keyof typeof sizes; className?: string; inverted?: boolean };

export function Logo({ size = "md", className = "", inverted = false }: Props) {
  return (
    <svg viewBox="1 4 171.6 30" role="img" aria-label="StarBank" className={`h-auto max-w-full ${sizes[size]} ${className}`}>
      <MarkShapes tone={inverted ? "dark" : "light"} />
      <NameShapes inverted={inverted} />
    </svg>
  );
}
