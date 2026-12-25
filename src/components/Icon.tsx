const spark = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}Q${cx} ${cy} ${cx + r} ${cy}Q${cx} ${cy} ${cx} ${cy + r}Q${cx} ${cy} ${cx - r} ${cy}Q${cx} ${cy} ${cx} ${cy - r}Z`;

const dot = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const icons = {
  arrow: { line: "M8.5 12h10.5M14.5 7.5 19 12l-4.5 4.5", accent: dot(4.5, 12, 1.8) },
  arrowUpRight: { line: "M8 16 16.5 7.5M9.5 7.5h7v7", accent: dot(6.5, 17.5, 1.6) },
  // Security, everywhere: solid padlock with the keyhole cut out.
  lock: {
    line: "",
    accent: "",
    solid: "M6.63 10.17V7.38a5.37 5.37 0 0 1 10.74 0v2.79h1.88a1.17 1.17 0 0 1 1.17 1.17v9.49A1.17 1.17 0 0 1 19.25 22H4.75a1.17 1.17 0 0 1-1.17-1.17v-9.49a1.17 1.17 0 0 1 1.17-1.17ZM8.3 10.17h7.4V7.6a3.7 3.7 0 0 0-7.4 0ZM11.33 16.96v2.75h1.34v-2.75a1.61 1.61 0 1 0-1.34 0Z",
  },
  user: { line: "M12 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5ZM4.75 20c.9-3.7 3.7-5.6 7.25-5.6 1.5 0 2.9.35 4 1", accent: spark(18.5, 18, 2.8) },
  pin: { line: "M12 21c4.2-4.3 6.75-7.75 6.75-11.25a6.75 6.75 0 1 0-13.5 0C5.25 13.25 7.8 16.7 12 21Z", accent: spark(12, 9.75, 3) },
  chart: { line: "M4 19.5h16M5.5 15.5l4-4.5 3.5 3 5.5-6.5", accent: dot(18.5, 7.5, 2) },
  receipt: { line: "M6.5 3.5h11v17l-2.75-1.6-2.75 1.6-2.75-1.6-2.75 1.6v-17ZM9.5 8h5M9.5 11.5h3", accent: spark(14.75, 15, 2.4) },
  wallet: {
    line: "M17 5.5H6.5a2.5 2.5 0 0 0 0 5H19.5v8a1.5 1.5 0 0 1-1.5 1.5H6.5A2.5 2.5 0 0 1 4 17.5V8M17 5.5v5",
    accent: dot(16, 15, 1.75),
  },
  savings: { line: "M8.5 4h7M8 7h8l-.8 2.4c1.9 1.2 2.8 3 2.8 4.9 0 3.4-2.7 5.7-6 5.7s-6-2.3-6-5.7c0-1.9.9-3.7 2.8-4.9L8 7Z", accent: spark(12, 14.25, 2.8) },
  home: { line: "M4 11 12 4.5l8 6.5M6.25 9.5V20h11.5V9.5", accent: spark(12, 14.75, 2.9) },
  briefcase: {
    line: "M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M5.5 8h13a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-8A1.5 1.5 0 0 1 5.5 8ZM4 12.5h5.5M14.5 12.5H20",
    accent: spark(12, 12.5, 2.4),
  },
  phone: {
    line: "M6.2 4.5h2.6l1.6 4-2 1.3a10.5 10.5 0 0 0 4.8 4.8l1.3-2 4 1.6v2.6a1.7 1.7 0 0 1-1.8 1.7C10.4 18.1 5.9 13.6 4.5 7.3a1.7 1.7 0 0 1 1.7-2.8Z",
    accent: spark(17.5, 6.5, 2.6),
  },
  mail: { line: "M5.5 6.5h9M4 9v8.5A1.5 1.5 0 0 0 5.5 19h13a1.5 1.5 0 0 0 1.5-1.5V12M4.5 8.5l7.5 5.5 3.5-2.6", accent: dot(19, 6.5, 2.4) },
  chat: { line: "M6.5 4.75h11a2.25 2.25 0 0 1 2.25 2.25v7.5a2.25 2.25 0 0 1-2.25 2.25H11l-4.25 3.5v-3.5h-.25A2.25 2.25 0 0 1 4.25 14.5V7A2.25 2.25 0 0 1 6.5 4.75Z", accent: `${dot(8.5, 10.75, 1.1)}${dot(12, 10.75, 1.1)}${dot(15.5, 10.75, 1.1)}` },
  alert: { line: "M10.3 4.6a2 2 0 0 1 3.4 0l6.9 11.9a2 2 0 0 1-1.7 3H5.1a2 2 0 0 1-1.7-3L10.3 4.6ZM12 9.5V13", accent: dot(12, 16.25, 1.3) },
  card: {
    line: "M5.5 5.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM3.5 9.5h17M6.5 14.5h4",
    accent: spark(16.5, 14.5, 2.2),
  },
  clock: { line: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2", accent: dot(12, 12, 1.4) },
  menu: { line: "M4 8h16M4 16h10", accent: spark(18.75, 16, 2.6) },
  ban: { line: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM6 6l12 12", accent: "" },
  close: { line: "M6.5 6.5l11 11M17.5 6.5l-11 11", accent: "" },
  check: { line: "M5 12.5l4.25 4.25L19 7", accent: "" },
  play: { line: "M8 5.5v13l10-6.5-10-6.5Z", accent: "" },
  pause: { line: "M8.5 5.5v13M15.5 5.5v13", accent: "" },
  chevron: { line: "M9 6l6 6-6 6", accent: "" },
  star: { line: "", accent: spark(12, 12, 9) },
} as const;

export type IconName = keyof typeof icons;

type Props = { name: IconName; className?: string };

export function Icon({ name, className = "size-5" }: Props) {
  const icon = icons[name];
  const { line, accent } = icon;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" shapeRendering="geometricPrecision" className={className}>
      {"solid" in icon ? <path d={icon.solid} fill="currentColor" fillRule="evenodd" /> : null}
      {line ? <path d={line} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {accent ? <path d={accent} className="fill-[var(--icon-accent,var(--color-orange))]" /> : null}
    </svg>
  );
}
