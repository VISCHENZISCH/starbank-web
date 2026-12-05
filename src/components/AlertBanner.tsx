import Link from "next/link";
import { fraudAlert } from "@/content/home";
import { Icon } from "./Icon";

function ScamMessage() {
  const { sms } = fraudAlert;
  return (
    <figure className="relative mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[2rem] bg-sb-300" />
      <div className="relative -rotate-2 rounded-[2rem] bg-white p-5 shadow-lift sm:p-6">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-4">
          <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-neutral-200 font-display font-semibold text-neutral-600">
            ?
          </span>
          <div className="flex-1">
            <p className="font-semibold text-ink">{sms.sender}</p>
            <p className="text-sm text-neutral-600">SMS, {sms.time}</p>
          </div>
        </div>
        <div className="mt-4 space-y-2.5">
          <p className="rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-3 text-[0.95rem] leading-snug text-ink">
            {sms.messages[0]}
            <span className="mt-1 block font-semibold text-ink underline decoration-neutral-500 underline-offset-2">{sms.link}</span>
          </p>
          <p className="rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-3 text-[0.95rem] leading-snug text-ink">{sms.messages[1]}</p>
        </div>
      </div>
      <figcaption className="absolute right-2 -bottom-16 flex size-32 sm:size-36 rotate-[-14deg] flex-col items-center justify-center rounded-full bg-sb-50 text-center text-sb-900 shadow-card ring-[3px] ring-sb-900 outline-2 outline-offset-[5px] outline-sb-900 sm:-right-8 sm:-bottom-10">
        <Icon name="ban" className="size-7" />
        <span className="mt-1 font-display text-2xl leading-none font-bold">{sms.stamp}</span>
        <span className="mt-1 text-xs font-semibold">{sms.stampNote}</span>
      </figcaption>
    </figure>
  );
}

export function AlertBanner() {
  return (
    <section aria-labelledby="fraude-titre" className="bg-sb-50 py-16 lg:py-20">
      <div className="container-sb grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <ScamMessage />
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
