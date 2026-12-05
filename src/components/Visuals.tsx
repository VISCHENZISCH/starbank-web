import type { ReactNode } from "react";
import type { Agency, BankCard } from "@/content/types";
import { Icon, type IconName } from "./Icon";
import { StarMark } from "./Logo";

export function Orbits({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={className}>
      <circle cx="300" cy="300" r="140" className="stroke-sb-500" strokeWidth="1" />
      <circle cx="300" cy="300" r="210" className="stroke-sb-500" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="300" cy="300" r="290" className="stroke-sb-500" strokeWidth="1" />
      <circle cx="160" cy="300" r="5" className="fill-sb-300" />
      <circle cx="449" cy="150" r="4" className="fill-sb-500" />
    </svg>
  );
}

function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`w-[13.5rem] rounded-[2.4rem] bg-ink p-[7px] shadow-float ring-1 ring-sb-500 ${className}`}>
      <div className="relative h-[27rem] overflow-hidden rounded-[2rem] bg-white p-4">
        <div className="mx-auto mb-4 h-5 w-20 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

export function AccountPhone({ balance, className = "" }: { balance: string; className?: string }) {
  const rows = [
    { label: "Virement reçu", amount: "+150 000" },
    { label: "Facture électricité", amount: "-18 500" },
    { label: "Retrait DAB Cotonou", amount: "-50 000" },
  ];
  return (
    <PhoneFrame className={className}>
      <div className="flex items-center justify-between">
        <p className="text-[0.7rem] text-neutral-600">Bonjour Afi</p>
        <StarMark className="size-6" />
      </div>
      <div className="on-dark relative mt-3 overflow-hidden rounded-2xl bg-sb-900 p-4 text-white">
        <svg viewBox="0 0 200 80" className="absolute -right-6 -bottom-4 w-40" aria-hidden="true">
          <ellipse cx="100" cy="40" rx="96" ry="26" fill="none" className="stroke-sb-500" strokeWidth="1.2" transform="rotate(-14 100 40)" />
        </svg>
        <p className="text-[0.65rem] text-sb-300">Compte Étoile</p>
        <p className="mt-1 font-display text-[1.05rem] font-semibold tracking-tight">{balance}</p>
        <p className="mt-2 text-[0.6rem] text-sb-300">BJ999 0000 0000 4821</p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.6rem] font-semibold text-sb-900">
        {(
          [
            ["arrowUpRight", "Virer"],
            ["receipt", "Payer"],
            ["card", "Carte"],
          ] as [IconName, string][]
        ).map(([icon, label]) => (
          <div key={label} className="rounded-xl bg-sb-50 py-2">
            <Icon name={icon} className="mx-auto size-5" />
            <span className="mt-1 block">{label}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.65rem] font-semibold text-ink">Dernières opérations</p>
      <ul className="mt-2 space-y-1.5">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between rounded-lg bg-neutral-50 px-2.5 py-2 text-[0.6rem]">
            <span className="text-neutral-700">{r.label}</span>
            <span className="font-semibold text-sb-900">{r.amount}</span>
          </li>
        ))}
      </ul>
    </PhoneFrame>
  );
}

export function LoginPhone({ className = "" }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="flex flex-col items-center pt-4 text-center">
        <StarMark className="size-14" />
        <p className="mt-4 font-display text-base font-semibold text-sb-900">Bon retour</p>
        <p className="mt-1 text-[0.65rem] text-neutral-600">Saisissez votre code secret</p>
        <div className="mt-5 flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className={`size-3 rounded-full ${n <= 4 ? "bg-sb-900" : "ring-1 ring-sb-300"}`} />
          ))}
        </div>
        <div className="mt-6 grid w-full grid-cols-3 gap-2 text-sm font-semibold text-sb-900">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((k) => (
            <span key={k} className="rounded-xl bg-sb-50 py-2">
              {k}
            </span>
          ))}
        </div>
        <span className="mt-3 w-full rounded-full bg-sb-900 py-2 text-[0.7rem] font-semibold text-white">Se connecter</span>
      </div>
    </PhoneFrame>
  );
}

export function HeroScene({ balance }: { balance: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[30rem] w-full max-w-[34rem] sm:h-[33rem]">
      <svg viewBox="0 0 500 520" fill="none" className="absolute inset-0 size-full">
        <ellipse cx="250" cy="270" rx="245" ry="88" transform="rotate(-18 250 270)" className="stroke-sb-500" strokeWidth="1.4" />
        <ellipse cx="250" cy="270" rx="195" ry="225" transform="rotate(24 250 270)" className="stroke-sb-500" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="478" cy="320" r="7" className="fill-sb-500" />
        <circle cx="30" cy="330" r="4" className="fill-white" />
      </svg>
      <LoginPhone className="absolute top-0 left-[8%] hidden -rotate-[9deg] sm:block" />
      <AccountPhone
        balance={balance}
        className="absolute top-[3%] left-1/2 -translate-x-1/2 rotate-[7deg] sm:top-[7%] sm:right-[8%] sm:left-auto sm:translate-x-0"
      />
    </div>
  );
}

const cardTone = {
  white: { box: "bg-white text-sb-900 ring-1 ring-sb-300", orbit: "stroke-sb-300", chip: "bg-sb-50 ring-1 ring-sb-300" },
  blue: { box: "bg-sb-50 text-sb-900 ring-1 ring-sb-300", orbit: "stroke-sb-500", chip: "bg-white ring-1 ring-sb-300" },
  deep: { box: "bg-sb-900 text-white ring-1 ring-sb-500", orbit: "stroke-sb-500", chip: "bg-sb-300" },
};

export function CardArt({ card }: { card: Pick<BankCard, "name" | "tone"> }) {
  const t = cardTone[card.tone];
  return (
    <div aria-hidden="true" className={`relative aspect-[1.586] w-full overflow-hidden rounded-[1.4rem] p-5 shadow-lift sm:p-6 ${t.box}`}>
      <svg viewBox="0 0 320 200" fill="none" className="absolute inset-0 size-full">
        <ellipse cx="230" cy="70" rx="170" ry="48" transform="rotate(-22 230 70)" className={t.orbit} strokeWidth="1.4" />
        <ellipse cx="230" cy="70" rx="120" ry="30" transform="rotate(-22 230 70)" className={t.orbit} strokeWidth="1" strokeDasharray="2 6" />
      </svg>
      <StarMark className="absolute top-5 right-5 size-10 sm:top-6 sm:right-6" inverted={card.tone === "deep"} />
      <div className="relative flex h-full flex-col justify-between">
        <p className="font-display text-sm tracking-tight">
          <span className="font-bold">Star</span>
          <span className="font-light">Bank</span>
        </p>
        <div className={`h-8 w-11 rounded-md ${t.chip}`} />
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-[0.95rem] tracking-[0.16em]">4821 0000 0000 2026</p>
            <p className="mt-1 text-xs">{card.name}</p>
          </div>
          <p className="text-xs">12/29</p>
        </div>
      </div>
    </div>
  );
}

export function BalanceChart({ data }: { data: { balanceLabel: string; balance: string; trend: string; incoming: { label: string; value: string }; bill: { label: string; value: string }; months: string[] } }) {
  return (
    <div aria-hidden="true" className="on-dark relative overflow-hidden rounded-[2rem] bg-sb-900 px-5 pt-28 pb-6 text-white sm:px-8">
      <svg viewBox="0 0 520 240" fill="none" className="w-full">
        <path d="M0 200 C 60 190 80 150 130 160 S 210 120 250 130 S 330 70 380 88 S 470 30 520 24" className="stroke-sb-300" strokeWidth="2.5" />
        <path d="M0 200 C 60 190 80 150 130 160 S 210 120 250 130 S 330 70 380 88 S 470 30 520 24" className="stroke-sb-500" strokeWidth="10" strokeOpacity="0.25" />
        {[
          [130, 160],
          [250, 130],
          [380, 88],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="13" className="fill-sb-900 stroke-sb-300" strokeWidth="2" />
            <path d={`M${x} ${y - 6}Q${x} ${y} ${x + 6} ${y}Q${x} ${y} ${x} ${y + 6}Q${x} ${y} ${x - 6} ${y}Q${x} ${y} ${x} ${y - 6}Z`} className="fill-white" />
          </g>
        ))}
      </svg>
      <div className="mt-3 flex justify-between text-xs text-sb-300">
        {data.months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="absolute top-6 left-5 rounded-2xl bg-white px-4 py-3 text-ink shadow-float sm:left-8">
        <p className="text-xs text-neutral-600">{data.balanceLabel}</p>
        <p className="font-display text-xl font-semibold tracking-tight text-sb-900">{data.balance}</p>
        <p className="mt-0.5 text-xs font-semibold text-sb-900">{data.trend}</p>
      </div>
      <div className="absolute top-8 right-5 hidden rounded-2xl bg-white px-4 py-3 shadow-float sm:right-8 md:block">
        <p className="flex items-center gap-1.5 text-xs text-neutral-600">
          <Icon name="arrowUpRight" className="size-4 text-sb-900" />
          {data.incoming.label}
        </p>
        <p className="font-display font-semibold text-sb-900">{data.incoming.value}</p>
      </div>
      <div className="absolute right-10 bottom-20 hidden rounded-2xl bg-white px-4 py-3 shadow-float lg:block">
        <p className="flex items-center gap-1.5 text-xs text-neutral-600">
          <Icon name="receipt" className="size-4 text-sb-900" />
          {data.bill.label}
        </p>
        <p className="font-display font-semibold text-sb-900">{data.bill.value}</p>
      </div>
    </div>
  );
}

const BENIN: [number, number][] = [
  [0.95, 10.95], [1.4, 11.3], [2.0, 11.4], [2.4, 11.9], [2.85, 12.35], [3.6, 11.7], [3.6, 11.0], [3.8, 10.4],
  [3.6, 10.0], [3.2, 9.1], [2.72, 8.5], [2.75, 7.8], [2.72, 6.38], [1.8, 6.25], [1.62, 6.9], [1.65, 7.6],
  [1.6, 9.0], [1.4, 9.3], [1.35, 9.7], [0.8, 10.3],
];

const project = ([lon, lat]: [number, number]) => [(lon - 0.6) * 100 + 10, (12.5 - lat) * 70 + 10] as const;

export function Constellation({ agencies }: { agencies: Agency[] }) {
  const outline = "M" + BENIN.map((p) => project(p).map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";
  const route = agencies.map((a) => `${a.map.x} ${a.map.y}`).join("L");
  return (
    <svg viewBox="0 0 340 470" role="img" aria-label="Schéma des agences StarBank au Bénin" className="h-auto w-full">
      <path d={outline} className="fill-white stroke-sb-300" strokeWidth="1.5" strokeDasharray="4 5" strokeLinejoin="round" />
      <path d={`M${route}Z`} fill="none" className="stroke-sb-500" strokeWidth="1.5" strokeLinejoin="round" />
      {agencies.map((a) => {
        const { x, y } = a.map;
        const left = x < 170;
        return (
          <g key={a.slug}>
            <circle cx={x} cy={y} r="11" className="fill-sb-50" />
            <path d={`M${x} ${y - 9}Q${x} ${y} ${x + 9} ${y}Q${x} ${y} ${x} ${y + 9}Q${x} ${y} ${x - 9} ${y}Q${x} ${y} ${x} ${y - 9}Z`} className="fill-sb-900" />
            <text
              x={left ? x - 16 : x + 16}
              y={y + 4}
              textAnchor={left ? "end" : "start"}
              className="fill-sb-900 font-display text-[13px] font-semibold"
            >
              {a.city}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function HeroStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 620" fill="none" aria-hidden="true" className={className}>
      <path d="M300.0 28.0L369.4 222.5L575.8 228.4L412.2 354.5L470.5 552.6L300.0 436.0L129.5 552.6L187.8 354.5L24.2 228.4L230.6 222.5Z" className="stroke-sb-500" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M300 318L300.0 28.0M300 318L369.4 222.5M300 318L575.8 228.4M300 318L412.2 354.5M300 318L470.5 552.6M300 318L300.0 436.0M300 318L129.5 552.6M300 318L187.8 354.5M300 318L24.2 228.4M300 318L230.6 222.5" className="stroke-sb-500" strokeWidth="1" strokeDasharray="2 7" />
    </svg>
  );
}
