import Link from "next/link";
import { fraudAlert } from "@/content/home";
import { Icon } from "./Icon";
import { StarMark } from "./Logo";

const sparkles = [
  "top-6 left-[3%] size-4 fill-sb-500",
  "top-[18%] left-[49%] size-3 fill-sb-300 hidden lg:block",
  "top-10 right-[4%] size-5 fill-sb-300 hidden sm:block",
  "top-[44%] right-[2.5%] size-3 fill-sb-500 hidden xl:block",
  "bottom-[30%] left-[48.5%] size-4 fill-sb-500 hidden lg:block",
  "bottom-8 left-[6%] size-3 fill-sb-300",
  "bottom-12 right-[30%] size-3 fill-sb-300 hidden lg:block",
];

function Sparkles() {
  return sparkles.map((c) => (
    <svg key={c} viewBox="0 0 12 12" aria-hidden="true" className={`pointer-events-none absolute ${c}`}>
      <path d="M6 0Q6 6 12 6Q6 6 6 12Q6 6 0 6Q6 6 6 0Z" />
    </svg>
  ));
}

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

function ScamScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className={className}>
      <circle cx="200" cy="250" r="230" className="fill-white" fillOpacity="0.04" />
      <circle cx="200" cy="250" r="160" className="fill-white" fillOpacity="0.04" />
      <rect x="62" y="22" width="276" height="560" rx="42" className="fill-white stroke-white" fillOpacity="0.05" strokeOpacity="0.25" strokeWidth="1.5" {...crisp} />
      <rect x="165" y="40" width="70" height="14" rx="7" className="fill-white" fillOpacity="0.18" />
      {[430, 462, 494].map((y) => (
        <g key={y}>
          <circle cx="100" cy={y} r="10" className="fill-white" fillOpacity="0.15" />
          <rect x="120" y={y - 6} width="70" height="5" rx="2.5" className="fill-white" fillOpacity="0.18" />
          <rect x="120" y={y + 3} width="110" height="4" rx="2" className="fill-white" fillOpacity="0.1" />
        </g>
      ))}
    </svg>
  );
}

function ScamMessage() {
  const { sms } = fraudAlert;
  return (
    <figure className="relative -mx-5 sm:mx-auto sm:w-full sm:max-w-xl">
      <div className="relative overflow-hidden bg-sb-900 px-5 pt-12 pb-32 sm:rounded-3xl sm:px-12 sm:pt-20 sm:pb-36">
        <ScamScene className="absolute inset-0 size-full" />
        <div className="relative rounded-2xl bg-white p-5 shadow-lift sm:p-7">
          <div className="flex items-center gap-4 border-b border-neutral-200 pb-4">
            <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-neutral-200 font-display text-lg font-semibold text-neutral-600">
              ?
            </span>
            <div className="flex-1">
              <p className="text-lg font-semibold text-ink">{sms.sender}</p>
              <p className="text-sm text-neutral-600">SMS, {sms.time}</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <p className="rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-3.5 leading-snug text-ink sm:text-lg">
              {sms.messages[0]}
              <span className="mt-1.5 block font-semibold break-all text-ink underline decoration-neutral-500 underline-offset-2">{sms.link}</span>
            </p>
            <p className="rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-3.5 leading-snug text-ink sm:text-lg">{sms.messages[1]}</p>
          </div>
        </div>
      </div>
      <figcaption className="absolute right-5 bottom-6 flex size-32 flex-col items-center justify-center rounded-full bg-white text-center text-sb-900 ring-[3px] ring-sb-900 outline-2 outline-offset-[5px] outline-sb-500 sm:right-10 sm:bottom-8 sm:size-40">
        <Icon name="ban" className="size-7 sm:size-8" />
        <span className="mt-1 font-display text-2xl leading-none font-bold sm:text-3xl">{sms.stamp}</span>
        <span className="mt-1 text-xs font-semibold sm:text-sm">{sms.stampNote}</span>
      </figcaption>
    </figure>
  );
}

export function AlertBanner() {
  return (
    <section aria-labelledby="fraude-titre" className="relative isolate overflow-hidden bg-sb-50 pt-10 pb-16 lg:pt-12 lg:pb-36">
      <Sparkles />
      <p aria-hidden="true" className="pointer-events-none absolute right-[-0.5rem] bottom-[-2rem] -z-10 hidden font-display text-[8rem] leading-none font-bold tracking-[-0.04em] text-white select-none lg:block xl:text-[9rem]">
        StarBank
      </p>
      <div className="container-sb grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ScamMessage />
          <p aria-hidden="true" className="mt-8 flex items-center justify-center gap-2.5 font-display text-xl tracking-[-0.03em] text-sb-900 select-none">
            <StarMark className="size-8" />
            <span>
              <span className="font-bold">Star</span>
              <span className="font-light">Bank</span>
            </span>
            <span className="ml-1 border-l border-sb-300 pl-3 font-sans text-sm tracking-normal text-neutral-700">ne vous écrit jamais ainsi</span>
          </p>
        </div>
        <div>
          <h2 id="fraude-titre" className="max-w-[18ch] text-4xl leading-tight font-semibold sm:text-5xl">
            {fraudAlert.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg text-neutral-700">{fraudAlert.text}</p>
          <ul className="mt-8 space-y-5">
            {fraudAlert.rules.map((r) => (
              <li key={r.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-sb-900 ring-1 ring-sb-300">
                  <Icon name="ban" className="size-6" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-sb-900">{r.title}</span>
                  <span className="block text-neutral-700">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link href={fraudAlert.cta.href} className="btn-primary on-dark">
              {fraudAlert.cta.label}
            </Link>
            <a href={fraudAlert.hotline.href} className="group flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-sb-900 ring-1 ring-sb-300">
                <Icon name="phone" className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-neutral-700">{fraudAlert.hotline.label}</span>
                <span className="block font-display font-semibold text-sb-900 group-hover:underline">{fraudAlert.hotline.value}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
