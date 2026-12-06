import type { ReactNode } from "react";
import type { BankCard } from "@/content/types";
import { Icon, type IconName } from "./Icon";
import { StarMark } from "./Logo";

function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`w-[13.5rem] rounded-[2.4rem] bg-ink p-[7px] ring-1 ring-sb-300 ${className}`}>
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
          <ellipse cx="100" cy="40" rx="96" ry="26" fill="none" className="stroke-sb-500" strokeWidth="1.2" vectorEffect="non-scaling-stroke" transform="rotate(-14 100 40)" />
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
      <LoginPhone className="absolute top-[4%] left-[6%] hidden sm:block" />
      <AccountPhone
        balance={balance}
        className="absolute top-[3%] left-1/2 -translate-x-1/2 sm:top-[10%] sm:right-[8%] sm:left-auto sm:translate-x-0"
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
    <div aria-hidden="true" className={`relative aspect-[1.586] w-full overflow-hidden rounded-2xl p-5 shadow-float sm:p-6 ${t.box}`}>
      <svg viewBox="0 0 320 200" fill="none" className="absolute inset-0 size-full">
        <ellipse cx="230" cy="70" rx="170" ry="48" transform="rotate(-22 230 70)" className={t.orbit} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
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
            <p className="font-display text-[0.8rem] tracking-[0.14em] whitespace-nowrap sm:text-[0.95rem] sm:tracking-[0.16em]">4821 0000 0000 2026</p>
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
    <div aria-hidden="true" className="on-dark relative -mx-5 overflow-hidden bg-sb-900 px-5 pt-28 sm:mx-0 sm:rounded-2xl pb-6 text-white sm:px-8">
      <svg viewBox="0 0 520 240" fill="none" className="w-full">
        <path d="M0 200 C 60 190 80 150 130 160 S 210 120 250 130 S 330 70 380 88 S 470 30 520 24" className="stroke-sb-300" strokeWidth="2.5" />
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
