import { contactSection } from "@/content/contact";
import { ContactRing, SmartLink } from "./ContactRing";
import { EmailText } from "./EmailText";
import { Icon } from "./Icon";

export function ContactOrbit() {
  const c = contactSection;
  return (
    <section aria-labelledby="contactez-titre" className="on-dark bg-night pt-14 pb-16 text-white sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <div className="container-sb">
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end">
          <h1 id="contactez-titre" className="max-w-[10ch] text-[2.585rem] leading-[1.02] font-semibold text-white sm:text-6xl lg:text-7xl">
            {c.title}
            <span className="text-orange">.</span>
          </h1>
          <p className="max-w-md text-mist">{c.text}</p>
        </div>

        <ContactRing className="mt-14 justify-center" />

        <dl className="mx-auto mt-12 max-w-5xl border-t border-white/15 sm:mt-20">
          {c.details.map((d) => {
            const href = "href" in d ? d.href : undefined;
            const value = (
              <>
                <span className="amount block text-2xl leading-tight text-white sm:text-4xl">
                  {d.value.includes("@") ? <EmailText email={d.value} /> : d.value}
                </span>
                {"note" in d ? <span className="mt-1 block text-sm text-mist">{d.note}</span> : null}
              </>
            );
            return (
              <div key={d.label} className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:py-6">
                <dt className="field-label text-mist">{d.label}</dt>
                <dd className="min-w-0">
                  {href ? (
                    <SmartLink href={href} className="group flex min-h-11 items-center justify-between gap-4 [overflow-wrap:anywhere] hover:text-orange">
                      <span className="min-w-0">{value}</span>
                      <Icon name="arrowUpRight" className="size-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange" />
                    </SmartLink>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
