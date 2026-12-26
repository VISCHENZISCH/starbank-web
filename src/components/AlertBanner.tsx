import { fraudAlert } from "@/content/home";
import { Icon } from "./Icon";
import { SectionWaves } from "./Wave";

/**
 * The scam as it arrives: a phone on a night stage, each message followed by the clue that gives it away,
 * and the verdict in a red bar across the phone. The phone runs out of the stage at the bottom.
 */
function ScamMessage() {
  const { sms } = fraudAlert;
  return (
    <figure className="on-dark relative -mx-5 overflow-hidden bg-night bg-[radial-gradient(70%_55%_at_50%_40%,#1d4a7d,transparent)] px-5 pt-10 sm:mx-auto sm:w-full sm:max-w-xl sm:rounded-lg sm:px-12 sm:pt-14">
      <div className="mx-auto max-w-[23.5rem] rounded-t-[2.75rem] bg-linear-to-br from-[#77818e] via-[#2a313b] to-[#59636f] p-[3px] pb-0">
        <div className="rounded-t-[2.6rem] bg-[#05070a] px-2 pt-2">
          <div className="overflow-hidden rounded-t-[2.15rem] bg-white pb-36">
            {/* Status bar */}
            <div aria-hidden="true" className="relative flex h-11 items-center justify-between px-7 text-sm font-semibold text-ink">
              {sms.time}
              <span className="absolute top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full bg-[#05070a]" />
              <svg viewBox="0 0 26 13" className="h-3 w-auto">
                <rect x="0.75" y="0.75" width="21.5" height="11.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <rect x="3" y="3" width="14" height="7" rx="1.3" fill="currentColor" />
                <path d="M24.5 4.5v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex items-center gap-3.5 border-b border-line px-4 pt-2 pb-4">
              <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                <Icon name="protect" className="size-10" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight font-semibold text-navy">{sms.title}</p>
                <p className="mt-0.5 text-sm text-neutral-600">
                  {sms.sender}, {sms.time}
                </p>
              </div>
            </div>

            <ul className="space-y-4 px-4 pt-5">
              {sms.messages.map((m) => (
                <li key={m.text}>
                  <p className="rounded-2xl rounded-bl-sm bg-neutral-100 px-4 py-3 leading-snug text-ink">
                    {m.text}
                    {"link" in m && m.link ? (
                      <span className="mt-1.5 block font-semibold text-danger underline underline-offset-3">
                        {/* On the narrowest phones the address wraps before the slash, not in a word. */}
                        {m.link.split("/")[0]}
                        <wbr />/{m.link.split("/")[1]}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-danger">
                    <Icon name="alert" className="size-4 shrink-0" />
                    {m.clue}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="absolute inset-x-5 bottom-6 mx-auto flex max-w-[26rem] items-center gap-4 rounded-lg bg-danger px-5 py-4 text-white shadow-[0_14px_28px_-12px_rgb(7_24_43/0.7)] sm:inset-x-8 sm:bottom-9">
        <Icon name="ban" className="size-9 shrink-0" />
        <span>
          <span className="block font-display text-2xl leading-none font-bold">{sms.stamp}</span>
          <span className="mt-1 block font-medium">{sms.stampNote}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function AlertBanner() {
  return (
    <section aria-labelledby="fraude-titre" className="relative isolate overflow-hidden bg-tint py-20 sm:py-24 lg:py-32">
      <SectionWaves />
      <div className="container-sb grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ScamMessage />
        </div>
        <div>
          <h2 id="fraude-titre" className="h-section max-w-[18ch]">
            {fraudAlert.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg text-neutral-700">{fraudAlert.text}</p>
          <ul className="mt-8 space-y-5">
            {fraudAlert.rules.map((r) => (
              <li key={r.title} className="flex gap-3.5">
                <Icon name="refuse" className="mt-0.5 size-7 shrink-0 text-danger" />
                <span>
                  <span className="block font-display text-lg font-semibold text-navy">{r.title}</span>
                  <span className="block text-neutral-700">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a href={fraudAlert.cta.href} className="btn-primary">
              {fraudAlert.cta.label}
            </a>
            <a href={fraudAlert.hotline.href} className="group flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-navy ring-1 ring-line">
                <Icon name="phone" className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-neutral-700">{fraudAlert.hotline.label}</span>
                <span className="amount block text-navy group-hover:underline">{fraudAlert.hotline.value}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
