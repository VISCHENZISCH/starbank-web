import type { Article } from "@/content/types";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

const hex = (cx: number, cy: number, r: number) => {
  const h = r * 0.866;
  return `M${cx + r} ${cy}L${cx + r / 2} ${cy + h}L${cx - r / 2} ${cy + h}L${cx - r} ${cy}L${cx - r / 2} ${cy - h}L${cx + r / 2} ${cy - h}Z`;
};

const pin = (x: number, y: number, r: number) =>
  `M${x} ${y}C${x - r * 0.45} ${y - r * 0.75} ${x - r} ${y - r * 1.15} ${x - r} ${y - r * 1.85}A${r} ${r} 0 1 1 ${x + r} ${y - r * 1.85}C${x + r} ${y - r * 1.15} ${x + r * 0.45} ${y - r * 0.75} ${x} ${y}Z`;

function FraudArt() {
  return (
    <>
      <rect width="400" height="250" className="fill-sb-50" />
      <circle cx="200" cy="130" r="112" className="fill-white" />
      <rect x="150" y="18" width="100" height="250" rx="18" className="fill-sb-900" />
      <rect x="157" y="25" width="86" height="240" rx="12" className="fill-white" fillOpacity="0.07" />
      <rect x="185" y="32" width="30" height="7" rx="3.5" className="fill-sb-900" />
      {[150, 180, 210].map((y, i) => (
        <g key={y}>
          <circle cx="176" cy={y} r="9" className={i === 0 ? "fill-sb-500" : "fill-sb-300"} />
          <rect x="191" y={y - 6} width="26" height="4" rx="2" className="fill-sb-300" />
          <rect x="191" y={y + 1} width="42" height="3" rx="1.5" className="fill-sb-300" fillOpacity="0.55" />
        </g>
      ))}
      <path d="M232 122h30l-30 26Z" className="fill-sb-500" />
      <rect x="108" y="50" width="170" height="76" rx="12" className="fill-sb-500" />
      <rect x="123" y="63" width="88" height="5" rx="2.5" className="fill-white" />
      <rect x="123" y="76" width="138" height="5" rx="2.5" className="fill-white" fillOpacity="0.85" />
      <rect x="123" y="89" width="118" height="5" rx="2.5" className="fill-white" fillOpacity="0.85" />
      <g transform="translate(131 108) rotate(-45)" className="stroke-white" fill="none" strokeWidth="2.2">
        <rect x="-9" y="-4" width="11" height="8" rx="4" />
        <rect x="-2" y="-4" width="11" height="8" rx="4" />
      </g>
      <rect x="146" y="105" width="104" height="5" rx="2.5" className="fill-white" fillOpacity="0.85" />
      <circle cx="278" cy="50" r="17" className="fill-sb-900 stroke-white" strokeWidth="3" />
      <rect x="276" y="40" width="4" height="13" rx="2" className="fill-white" />
      <circle cx="278" cy="58.5" r="2.4" className="fill-white" />
    </>
  );
}

function AgencyArt() {
  const roads = [
    "M0 42H400", "M0 98H400", "M0 156H400", "M0 212H400",
    "M58 0V250", "M132 0V250", "M214 0V250", "M292 0V250", "M356 0V250",
  ];
  const lanes = [
    "M0 70H58M132 70H214", "M214 126H292M292 184H400", "M58 184H132", "M95 98V156", "M253 0V42M253 156V212",
    "M174 156V250", "M324 42V98", "M0 128H58", "M132 18H214", "M292 236H400",
  ];
  return (
    <>
      <rect width="400" height="250" className="fill-white" />
      <rect x="140" y="106" width="66" height="42" rx="4" className="fill-sb-50" />
      <rect x="300" y="50" width="48" height="40" rx="4" className="fill-sb-50" />
      <rect x="66" y="164" width="58" height="40" rx="4" className="fill-sb-50" />
      {lanes.map((d) => (
        <path key={d} d={d} className="stroke-sb-300" strokeWidth="2" fill="none" {...crisp} />
      ))}
      {roads.map((d) => (
        <path key={d} d={d} className="stroke-sb-300" strokeWidth="5" fill="none" {...crisp} />
      ))}
      <path d="M95 98H132V156H292V184" className="stroke-sb-500" strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" {...crisp} />
      <ellipse cx="95" cy="98" rx="7" ry="2.5" className="fill-sb-900" fillOpacity="0.18" />
      <path d={pin(95, 98, 12)} className="fill-sb-500" />
      <circle cx="95" cy="75.8" r="4.6" className="fill-white" />
      <ellipse cx="292" cy="184" rx="9" ry="3" className="fill-sb-900" fillOpacity="0.18" />
      <path d={pin(292, 184, 18)} className="fill-sb-900" />
      <circle cx="292" cy="150.7" r="7" className="fill-white" />
    </>
  );
}

function OfferArt() {
  const cells = [
    { a: 90, icon: "chat" },
    { a: 30, icon: "pie" },
    { a: 330, icon: "bars" },
    { a: 270, icon: "percent" },
    { a: 210, icon: "coin" },
    { a: 150, icon: "trend" },
  ] as const;
  const at = (a: number) => [200 + 72 * Math.cos((a * Math.PI) / 180), 125 - 72 * Math.sin((a * Math.PI) / 180)] as const;
  const icon = (name: (typeof cells)[number]["icon"], x: number, y: number) => {
    switch (name) {
      case "chat":
        return (
          <>
            <path d={`M${x - 13} ${y - 9}h26a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-15l-7 6v-6h-4a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3Z`} className="fill-white" />
            {[-6, 0, 6].map((dx) => (
              <circle key={dx} cx={x + dx} cy={y} r="1.8" className="fill-sb-900" />
            ))}
          </>
        );
      case "pie":
        return (
          <>
            <circle cx={x} cy={y} r="13" className="fill-white" />
            <path d={`M${x} ${y}V${y - 13}A13 13 0 0 1 ${x + 12.4} ${y + 4}Z`} className="fill-sb-500" />
          </>
        );
      case "bars":
        return [0, 1, 2, 3].map((i) => <rect key={i} x={x - 14 + i * 8} y={y + 10 - (i + 1) * 6} width="5" height={(i + 1) * 6} rx="1" className="fill-white" />);
      case "trend":
        return <path d={`M${x - 14} ${y + 9}l9-9 6 5 13-13m-6 0h6v6`} className="stroke-white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...crisp} />;
      case "percent":
        return (
          <>
            <circle cx={x - 7} cy={y - 7} r="4" className="stroke-white" strokeWidth="2.5" fill="none" {...crisp} />
            <circle cx={x + 7} cy={y + 7} r="4" className="stroke-white" strokeWidth="2.5" fill="none" {...crisp} />
            <path d={`M${x + 10} ${y - 11}L${x - 10} ${y + 11}`} className="stroke-sb-500" strokeWidth="2.5" strokeLinecap="round" {...crisp} />
          </>
        );
      case "coin":
        return (
          <>
            <circle cx={x} cy={y} r="13" className="fill-sb-500" />
            <path d={`M${x - 3} ${y + 6}V${y - 6}h7M${x - 3} ${y}h5`} className="stroke-white" strokeWidth="2.5" fill="none" strokeLinecap="round" {...crisp} />
          </>
        );
    }
  };
  return (
    <>
      <rect width="400" height="250" className="fill-sb-900" />
      <circle cx="200" cy="125" r="150" className="fill-white" fillOpacity="0.04" />
      <path d="M20 70H60L80 90M380 180H340L320 160M18 190H64M336 56H384" className="stroke-sb-300" strokeOpacity="0.6" strokeWidth="1" fill="none" {...crisp} />
      {[[20, 70], [380, 180], [18, 190], [384, 56]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" className="fill-sb-500" />
      ))}
      {[[24, 82, 34], [24, 88, 26], [342, 192, 34], [350, 198, 26]].map(([x, y, w]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="2" rx="1" className="fill-sb-300" fillOpacity="0.6" />
      ))}
      {cells.map((c) => {
        const [x, y] = at(c.a);
        return (
          <g key={c.a}>
            <path d={hex(x, y, 31)} className="fill-white stroke-white" fillOpacity="0.05" strokeOpacity="0.75" strokeWidth="1.5" {...crisp} />
            {icon(c.icon, x, y)}
          </g>
        );
      })}
      <path d={hex(200, 125, 41)} className="fill-white stroke-white" fillOpacity="0.1" strokeWidth="2" {...crisp} />
      <path d="M190 110v-5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5" className="stroke-white" strokeWidth="3" fill="none" {...crisp} />
      <rect x="174" y="110" width="52" height="34" rx="5" className="fill-white" />
      <path d="M174 122q26 8 52 0" className="stroke-sb-900" strokeWidth="2" fill="none" {...crisp} />
      <rect x="195" y="120" width="10" height="8" rx="2" className="fill-sb-500" />
    </>
  );
}

function MaintenanceArt() {
  return (
    <>
      <rect width="400" height="250" className="fill-sb-50" />
      <circle cx="200" cy="125" r="112" className="fill-white" />
      <rect x="118" y="52" width="164" height="110" rx="9" className="fill-sb-900" />
      <rect x="126" y="60" width="148" height="94" rx="4" className="fill-white" fillOpacity="0.07" />
      <path d="M96 166h208l-14 16H110Z" className="fill-sb-300" />
      <rect x="182" y="166" width="36" height="5" rx="2.5" className="fill-white" />
      <g transform="translate(200 98)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <rect key={a} x="-4.5" y="-27" width="9" height="11" rx="2" transform={`rotate(${a})`} className="fill-sb-500" />
        ))}
        <circle r="19" className="fill-sb-500" />
        <circle r="7.5" className="fill-sb-900" />
      </g>
      <rect x="150" y="136" width="100" height="6" rx="3" className="fill-white" fillOpacity="0.2" />
      <rect x="150" y="136" width="62" height="6" rx="3" className="fill-sb-500" />
      <circle cx="284" cy="54" r="20" className="fill-white stroke-sb-900" strokeWidth="3" />
      <path d="M284 42v12l8 5" className="stroke-sb-900" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  );
}

const arts: Record<Article["category"], () => React.JSX.Element> = {
  "Alerte fraude": FraudArt,
  Agence: AgencyArt,
  Offre: OfferArt,
  Maintenance: MaintenanceArt,
};

export function ArticleArt({ category, className = "" }: { category: Article["category"]; className?: string }) {
  const Art = arts[category];
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <Art />
    </svg>
  );
}
