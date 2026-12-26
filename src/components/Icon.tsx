import { useId } from "react";

const dot = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

// cut et cutFill évident le dessin, top se trace par-dessus.
type Drawing = { fill?: string; line?: string; lineWidth?: number; cap?: "butt" | "round"; cut?: string; cutWidth?: number; cutFill?: string; top?: string };

const CURSOR = "M15.04 14.03 21.47 17.12 20.16 18.23 21.42 19.68 19.34 21.42 18.09 19.87 16.83 20.98Z";

const EYE = `M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z${dot(12, 12, 3)}`;

const drawings = {
  eye: { line: EYE, lineWidth: 1.7 },
  eyeOff: { line: EYE, lineWidth: 1.7, cut: "M5.2 2.8 21.2 18.8", cutWidth: 2, top: "M3.29 4.71 4.71 3.29 20.71 19.29 19.29 20.71Z" },
  lock: {
    fill: "M6.63 10.17V7.38a5.37 5.37 0 0 1 10.74 0v2.79h1.88a1.17 1.17 0 0 1 1.17 1.17v9.49A1.17 1.17 0 0 1 19.25 22H4.75a1.17 1.17 0 0 1-1.17-1.17v-9.49a1.17 1.17 0 0 1 1.17-1.17ZM8.3 10.17h7.4V7.6a3.7 3.7 0 0 0-7.4 0ZM11.33 16.96v2.75h1.34v-2.75a1.61 1.61 0 1 0-1.34 0Z",
  },
  globe: {
    line: `${dot(12, 12, 9.4)}M12 2.6A4.7 9.4 0 0 0 12 21.4A4.7 9.4 0 0 0 12 2.6ZM12 2.6v18.8M3.9 7.3h16.2M2.6 12h18.8M3.9 16.7h16.2`,
    lineWidth: 1.25,
    cutFill: CURSOR,
    top: CURSOR,
  },
  clock: {
    fill: "M2 18.68 7.47 13.64V18.68ZM15.19 5.67 13.61 11.94 17.44 14.98 12.82 13.76C11.7 14.2 10.1 13.3 10.45 12.1 10.9 10.8 14 7.2 15.19 5.67Z",
    line: "M8.93 19.9A8.66 8.66 0 1 0 4.92 16.26",
    lineWidth: 1.8,
    cap: "butt",
  },
  mail: {
    fill: "M3.3 5.5h17.4A1.3 1.3 0 0 1 22 6.8v10.4a1.3 1.3 0 0 1-1.3 1.3H3.3A1.3 1.3 0 0 1 2 17.2V6.8a1.3 1.3 0 0 1 1.3-1.3Z",
    cut: "M1.8 5.3 10.17 13.6Q12 14.9 13.83 13.6L22.2 5.3M8.2 12.1 1.8 18.6M15.8 12.1 22.2 18.6",
    cutWidth: 0.95,
  },

  check: {
    fill: "M15.84 2.23A10.5 10.5 0 1 0 22.5 12H20.4A8.4 8.4 0 1 1 14.46 3.97ZM6.36 11.46 7.74 10.08 11.04 13.14 20.04 4.32 21.48 5.7 11.04 16.08Z",
  },
  refuse: {
    fill: "M6.7 2h10.6A4.7 4.7 0 0 1 22 6.7v10.6a4.7 4.7 0 0 1-4.7 4.7H6.7A4.7 4.7 0 0 1 2 17.3V6.7A4.7 4.7 0 0 1 6.7 2ZM6.9 4.5A2.4 2.4 0 0 0 4.5 6.9v10.2a2.4 2.4 0 0 0 2.4 2.4h10.2a2.4 2.4 0 0 0 2.4-2.4V6.9a2.4 2.4 0 0 0-2.4-2.4Z",
    line: "M8.45 8.45l7.1 7.1M15.55 8.45l-7.1 7.1",
    lineWidth: 2.7,
    cap: "butt",
  },

  protect: {
    fill: "M14.99 1.54C13.83 2.61 12.31 3.33 10.61 3.42V6.73C10.61 9.41 12.49 11.11 14.99 12.09C17.59 11.11 19.42 9.41 19.42 6.73V3.42C17.68 3.33 16.16 2.61 14.99 1.54ZM1.63 16.56L4 14.77C4.18 14.64 4.36 14.68 4.49 14.86L8.6 20.18C8.74 20.36 8.74 20.49 8.56 20.63L6.32 22.37C6.14 22.5 5.97 22.46 5.83 22.28L1.54 16.96C1.41 16.78 1.45 16.69 1.63 16.56ZM5.52 15.53L8.47 13.07C8.83 12.8 9.09 12.72 9.54 12.76L14.37 13.12C14.99 13.16 15.26 13.61 15.31 14.15L15.71 14.19L20.72 11.2C21.7 10.7 22.15 11.11 22.5 11.69L15.89 18.21C15.53 18.57 15.26 18.68 14.82 18.69L9.81 18.75C9.27 18.75 8.83 18.93 8.42 19.2Z",
    cut: "M10.61 15.17H14.19C14.99 15.17 15.49 14.68 15.44 13.79",
    cutWidth: 0.45,
    cutFill: "M13.49 7.15A.475 .475 0 0 1 14.17 6.47L14.73 7.04 16.13 5.63A.475 .475 0 0 1 16.81 6.31L15.07 8.05A.475 .475 0 0 1 14.39 8.05Z",
  },

  user: { fill: `${dot(12, 7, 4.5)}M3.5 21.5c0-4.9 3.4-8 8.5-8s8.5 3.1 8.5 8Z` },
  pin: { fill: `M12 22.5C7.2 17.6 4.2 13.7 4.2 9.6a7.8 7.8 0 0 1 15.6 0c0 4.1-3 8-7.8 12.9Z${dot(12, 9.6, 2.9)}` },
  chart: { fill: "M3 14h4.6v7.5H3ZM9.7 8.5h4.6v13H9.7ZM16.4 2.5H21v19h-4.6Z" },
  receipt: { fill: "M4.5 2h15v20.2L17 20.4l-2.5 1.8-2.5-1.8-2.5 1.8L7 20.4l-2.5 1.8Z", cut: "M8 7h8M8 11h8M8 15h4", cutWidth: 1.6 },
  wallet: { fill: `M4.6 3.5H18.5v3.2H2.7A2 2 0 0 1 4.6 3.5ZM2.5 8.2H20A1.5 1.5 0 0 1 21.5 9.7V19A1.5 1.5 0 0 1 20 20.5H4.5a2 2 0 0 1-2-2Z${dot(17.2, 14.3, 1.6)}` },
  savings: {
    fill: "M7.8 2h8.4l-1.9 3.8H9.7ZM9.3 7.3h5.4c3.3 2 5.8 5.3 5.8 8.9 0 3.7-3.2 5.8-8.5 5.8s-8.5-2.1-8.5-5.8c0-3.6 2.5-6.9 5.8-8.9Z",
    cut: "M10.4 18.8V11.4h4.1M10.4 14.9h3.3",
    cutWidth: 1.6,
  },
  home: { fill: "M12 2.4 1.5 11.6 3 13.3l1.5-1.3v9.5h5.3v-6.3h4.4v6.3h5.3V12l1.5 1.3 1.5-1.7Z" },
  briefcase: {
    fill: "M3.5 6.7h17A1.5 1.5 0 0 1 22 8.2v11a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 19.2v-11a1.5 1.5 0 0 1 1.5-1.5Z",
    cut: "M1.5 13h8.3M14.2 13h8.3",
    cutWidth: 1.3,
    top: "M8.6 7V4.9a1 1 0 0 1 1-1h4.8a1 1 0 0 1 1 1V7",
  },
  phone: {
    fill: "M6.2 10.6c1.6 3.1 4.1 5.6 7.2 7.2l2.4-2.4c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.9.6.6 0 1.1.5 1.1 1.1v3.8c0 .6-.5 1.1-1.1 1.1C10.6 21.7 2.3 13.4 2.3 3.2c0-.6.5-1.1 1.1-1.1h3.8c.6 0 1.1.5 1.1 1.1 0 1.4.2 2.7.6 3.9.1.4 0 .8-.3 1.1Z",
  },
  chat: { fill: `M4.8 2.8h14.4a2.6 2.6 0 0 1 2.6 2.6v8.9a2.6 2.6 0 0 1-2.6 2.6h-7.4L6.4 21.7v-4.8H4.8a2.6 2.6 0 0 1-2.6-2.6V5.4a2.6 2.6 0 0 1 2.6-2.6Z${dot(7.6, 9.9, 1.3)}${dot(12, 9.9, 1.3)}${dot(16.4, 9.9, 1.3)}` },
  alert: {}, // en deux couleurs : AlertSign
  card: { fill: "M4 4.3h16a2 2 0 0 1 2 2v1.6H2V6.3a2 2 0 0 1 2-2ZM2 10.6h20v7.1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z", cut: "M5.4 15.8h4.6", cutWidth: 1.6 },
  ban: { line: `${dot(12, 12, 8.9)}M5.8 5.8l12.4 12.4`, lineWidth: 2.3 },

  arrowUpRight: { line: "M6 18 17.5 6.5M8.5 6h9.5v9.5", lineWidth: 2.4 },
  menu: { line: "M3.5 6.5h17M3.5 12h17M3.5 17.5h11", lineWidth: 2.2 },
  close: { line: "M6 6l12 12M18 6 6 18", lineWidth: 2.2 },
  chevron: { line: "M9 5.5 15.5 12 9 18.5", lineWidth: 2.2 },
} satisfies Record<string, Drawing>;

export type IconName = keyof typeof drawings;

type Props = { name: IconName; className?: string };

const ALERT_TRIANGLE = "M12 3.3 3 20.7h18Z";

/** Panneau d'attention : toujours rouge et blanc, quelle que soit la couleur du texte voisin. */
function AlertSign({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" strokeLinejoin="round" className={className}>
      <path d={ALERT_TRIANGLE} className="fill-alert stroke-alert" strokeWidth="4.5" />
      <path d={ALERT_TRIANGLE} className="stroke-white" fill="none" strokeWidth="2.3" />
      <path d={ALERT_TRIANGLE} className="fill-alert stroke-alert" strokeWidth="0.9" />
      <path d="M10.5 8.8c0-1 .6-1.5 1.5-1.5s1.5.5 1.5 1.5l-.95 7.1h-1.1Z" className="fill-white" />
      <circle cx="12" cy="18.2" r="1.45" className="fill-white" />
    </svg>
  );
}

export function Icon({ name, className = "size-5" }: Props) {
  const id = useId();
  if (name === "alert") return <AlertSign className={className} />;
  const d: Drawing = drawings[name];
  const cut = Boolean(d.cut || d.cutFill);
  const cap = d.cap ?? "round";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" shapeRendering="geometricPrecision" className={className}>
      {cut ? (
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" />
          {d.cut ? <path d={d.cut} fill="none" stroke="#000" strokeWidth={d.cutWidth} /> : null}
          {d.cutFill ? <path d={d.cutFill} /> : null}
        </mask>
      ) : null}
      <g mask={cut ? `url(#${id})` : undefined}>
        {d.fill ? <path d={d.fill} fill="currentColor" fillRule="evenodd" /> : null}
        {d.line ? <path d={d.line} fill="none" stroke="currentColor" strokeWidth={d.lineWidth} strokeLinecap={cap} strokeLinejoin="round" /> : null}
      </g>
      {d.top ? <path d={d.top} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
}
