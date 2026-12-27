import { useId } from "react";

export const STAR = "M20.000 6.000L24.033 15.049L33.885 16.088L26.526 22.720L28.582 32.412L20.000 27.462L11.418 32.412L13.474 22.720L6.115 16.088L15.967 15.049Z";
const ORBIT_FRONT = "M37.290 10.907A18.4 5.8 -20 0 1 2.710 23.493";
// Nom : Fira Sans Bold Italic (OFL) vectorisée, penchée un peu plus, avec une fente dans le B.
const STAR_TEXT =
  "M66.26 10.95 63.26 13.68Q61.53 11.87 58.99 11.87Q57.47 11.87 56.5 12.52Q55.53 13.17 55.42 14.31Q55.32 15.27 56.03 15.84Q56.73 16.41 58.82 17.14Q61.55 18.06 62.82 19.52Q64.09 20.98 63.85 23.39Q63.65 25.36 62.51 27.12Q61.36 28.89 59.14 30.01Q56.92 31.14 53.68 31.14Q51.01 31.14 49.11 30.27Q47.22 29.39 46 27.93L49.24 25.01Q51.12 27.17 54.2 27.17Q56.01 27.17 57.12 26.38Q58.23 25.58 58.37 24.19Q58.48 23.11 57.8 22.44Q57.12 21.77 55.22 21.08Q52.21 20.03 50.99 18.57Q49.77 17.11 49.99 14.92Q50.16 13.17 51.27 11.6Q52.38 10.03 54.4 9.04Q56.42 8.06 59.21 8.06Q63.72 8.06 66.26 10.95ZM71.26 25.01Q71.14 25.58 71.12 25.77Q71.05 26.5 71.32 26.84Q71.59 27.17 72.19 27.17Q72.63 27.17 73.08 27.04Q73.52 26.92 74.15 26.63L75.12 29.9Q74.05 30.5 72.78 30.82Q71.51 31.14 70.4 31.14Q68.08 31.14 66.97 29.9Q65.85 28.66 66.08 26.35Q66.14 25.71 66.31 25.01L68.19 17.23H65.88L66.7 13.74H69.24L70.66 10L74.96 9.52L73.94 13.74H77.81L76.42 17.23H73.11L71.26 25.01ZM94.41 14.98 91.78 25.77Q91.66 26.35 91.64 26.5Q91.59 27.01 91.75 27.31Q91.91 27.62 92.4 27.81L90.65 31.04Q89.2 30.92 88.22 30.23Q87.24 29.55 87.03 28.25Q84.71 31.14 81.72 31.14Q79.09 31.14 77.85 29.35Q76.62 27.55 76.93 24.44Q77.19 21.77 78.43 19.2Q79.67 16.63 82.02 14.92Q84.36 13.2 87.7 13.2Q91.35 13.2 94.41 14.98ZM82.04 24.41Q81.87 26.09 82.3 26.77Q82.72 27.46 83.64 27.46Q85.33 27.46 87.08 25.11L89.06 17.08Q88.17 16.76 87.22 16.76Q85.69 16.76 84.57 17.93Q83.46 19.11 82.84 20.85Q82.22 22.6 82.04 24.41ZM108.86 13.52 106.95 18.35Q106.09 18.12 105.58 18.12Q104.12 18.12 103.03 19.33Q101.94 20.54 100.95 22.79L99.07 30.6H94.15L98.17 13.74H102.46L102.08 16.89Q103.11 15.14 104.46 14.2Q105.81 13.27 107.2 13.27Q108.03 13.27 108.86 13.52Z";
const BANK_TEXT =
  "M124.48 23.58Q124.17 26.76 121.55 28.68Q118.93 30.6 113.44 30.6H112.74L113.64 26.82H114.26Q116.89 26.82 118 25.87Q119.11 24.92 119.28 23.2Q119.37 22.39 119.01 21.85Q118.36 20.85 116.19 20.85H115.08L115.91 17.39H116.59Q118.5 17.39 119.49 16.5Q120.48 15.62 120.63 14.16Q120.73 13.14 120.03 12.71Q119.32 12.28 117.83 12.28H117.13L118.02 8.6H118.13Q124.06 8.6 125.51 11.15Q126.1 12.17 125.95 13.62Q125.73 15.81 124.24 17.14Q122.74 18.47 120.59 18.98Q122.5 19.33 123.6 20.39Q124.7 21.46 124.48 23.58ZM111.59 30.6H106.42L111.69 8.6H116.87L115.99 12.28H115.89L114.69 17.39H114.76L113.93 20.85H113.84L112.42 26.82H112.5L111.59 30.6ZM143.49 14.98 140.86 25.77Q140.74 26.35 140.72 26.5Q140.67 27.01 140.83 27.31Q140.99 27.62 141.48 27.81L139.73 31.04Q138.29 30.92 137.31 30.23Q136.33 29.55 136.11 28.25Q133.79 31.14 130.8 31.14Q128.17 31.14 126.93 29.35Q125.7 27.55 126.01 24.44Q126.27 21.77 127.51 19.2Q128.75 16.63 131.1 14.92Q133.44 13.2 136.78 13.2Q140.43 13.2 143.49 14.98ZM131.12 24.41Q130.96 26.09 131.38 26.77Q131.8 27.46 132.72 27.46Q134.41 27.46 136.16 25.11L138.14 17.08Q137.25 16.76 136.3 16.76Q134.77 16.76 133.66 17.93Q132.54 19.11 131.92 20.85Q131.3 22.6 131.12 24.41ZM160.65 17.27Q160.6 17.77 160.44 18.41L157.54 30.6H152.62L155.29 19.46Q155.41 18.82 155.43 18.66Q155.51 17.9 155.27 17.6Q155.03 17.3 154.52 17.3Q152.8 17.3 150.4 21.33L148.15 30.6H143.23L147.25 13.74H151.54L151.15 16.7Q152.42 15.08 154.01 14.14Q155.59 13.2 157.24 13.2Q159.02 13.2 159.93 14.28Q160.84 15.36 160.65 17.27ZM169.41 15.93Q172.06 13.2 175.27 13.2Q177.33 13.2 178.46 14.31Q179.58 15.43 179.4 17.23Q179.21 19.2 177.92 20.7Q176.63 22.19 174.22 23.11L176.61 30.6H171.22L168.95 22.47Q171.7 21.62 172.92 20.55Q174.13 19.49 174.27 18.09Q174.34 17.4 174.03 17.06Q173.71 16.7 172.98 16.7Q171.93 16.7 170.75 17.55Q169.57 18.41 168.38 20.16L165.92 30.6H160.96L166.61 7.04L171.68 6.5L169.41 15.93Z";

type MarkProps = { className?: string; inverted?: boolean };

const markTones = {
  light: { star: "fill-navy", orbit: "stroke-orange", dot: "fill-orange" },
  dark: { star: "fill-[#f5f5f5]", orbit: "stroke-orange", dot: "fill-orange" },
  grey: { star: "fill-[#d0d5db]", orbit: "stroke-[#d0d5db]", dot: "fill-[#d0d5db]" },
  greyDark: { star: "fill-[#2a394b]", orbit: "stroke-[#2a394b]", dot: "fill-[#2a394b]" },
};
type MarkTone = keyof typeof markTones;

const inkFill = (inverted: boolean) => (inverted ? "fill-[#f5f5f5]" : "fill-navy");

function MarkShapes({ tone }: { tone: MarkTone }) {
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

export function StarMark({ className, inverted = false, tone = inverted ? "dark" : "light" }: MarkProps & { tone?: MarkTone }) {
  return (
    <svg viewBox="0 -0.8 40 40" aria-hidden="true" className={className}>
      <MarkShapes tone={tone} />
    </svg>
  );
}

export function Wordmark({ inverted = false, className = "" }: MarkProps) {
  return (
    <svg viewBox="46 6.5 133.42 24.64" role="img" aria-label="StarBank" className={`h-[0.9em] w-auto shrink-0 ${className}`}>
      <NameShapes inverted={inverted} />
    </svg>
  );
}

const sizes = {
  md: "w-44 xl:w-52",
  header: "w-40 lg:w-48 xl:w-64",
  xl: "w-72 sm:w-[26rem] lg:w-[34rem]",
};

type Props = { size?: keyof typeof sizes; className?: string; inverted?: boolean };

export function Logo({ size = "md", className = "", inverted = false }: Props) {
  return (
    <svg viewBox="1 4 179.0 30" role="img" aria-label="StarBank" className={`h-auto max-w-full ${sizes[size]} ${className}`}>
      <MarkShapes tone={inverted ? "dark" : "light"} />
      <NameShapes inverted={inverted} />
    </svg>
  );
}
