"use client";

import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
import { openingForm as t } from "@/content/espace-client";
import { countries } from "@/content/site";
import { errorMessage, portal, PortalError, type OpeningResult } from "@/lib/portal";
import { Flag } from "./Flag";
import { Icon } from "./Icon";
import { Field, FormError, PortalScreen } from "./PortalForm";

const empty = { pays: "bj", prenom: "", nom: "", dateNaissance: "", courriel: "", telephone: "", ville: "" };
type Values = typeof empty;

/** Étape où corriger chaque champ refusé par le portail. */
const stepOf: Record<string, number> = { pays: 0, prenom: 1, nom: 1, dateNaissance: 1, courriel: 2, telephone: 2, ville: 2, accords: 3 };

export function OpenAccountForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(empty);
  const [consents, setConsents] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<OpeningResult | null>(null);
  // Même clé pour tous les envois de ce formulaire : un double clic ne crée pas deux demandes.
  const key = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);

  const field = (name: keyof Values) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setErrors((x) => ({ ...x, [name]: "" }));
    },
  });

  function goTo(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (step < t.steps.length - 1) return goTo(step + 1);

    setSending(true);
    key.current ||= newKey();
    try {
      setResult(await portal.open({ cle: key.current, ...values, dateNaissance: values.dateNaissance || null, ...consents }));
    } catch (e) {
      setError(errorMessage(e));
      if (e instanceof PortalError) {
        setErrors(e.fields);
        const steps = Object.keys(e.fields).map((f) => stepOf[f] ?? step);
        if (steps.length > 0) goTo(Math.min(...steps));
      }
    } finally {
      setSending(false);
    }
  }

  if (result) return <Done result={result} />;

  return (
    <PortalScreen
      logo
      title={t.title}
      text={t.text}
      aside={
        <p className="flex max-w-[46ch] items-start gap-3 text-neutral-700">
          <Icon name="alert" className="mt-0.5 size-5 shrink-0 text-orange-deep" />
          {t.fiction}
        </p>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-6">
        <div>
          <p className="text-sm text-neutral-600">
            Étape {step + 1} sur {t.steps.length}
          </p>
          <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl outline-none">
            {t.steps[step]}
          </h2>
          <div aria-hidden="true" className="mt-4 h-1 bg-neutral-200">
            <div className="h-full bg-orange transition-[width]" style={{ width: `${((step + 1) / t.steps.length) * 100}%` }} />
          </div>
        </div>

        <FormError>{error}</FormError>

        {step === 0 ? (
          <fieldset>
            <legend className="font-semibold text-navy">{t.country.legend}</legend>
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {countries.map((c) => (
                <label
                  key={c.code}
                  className={`flex aspect-square flex-col justify-between rounded-sm p-3 ring-1 transition-shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep ${
                    c.current ? "cursor-pointer ring-neutral-300 hover:ring-neutral-500 has-checked:ring-2 has-checked:ring-orange" : "cursor-not-allowed bg-neutral-50 text-neutral-600 ring-line"
                  }`}
                >
                  <span className="flex items-start justify-between">
                    <Flag code={c.code} className={`h-5 w-7.5 ${c.current ? "" : "opacity-60"}`} />
                    <input
                      type="radio"
                      name="pays"
                      value={c.code}
                      disabled={!c.current}
                      checked={values.pays === c.code}
                      onChange={() => setValues((v) => ({ ...v, pays: c.code }))}
                      className={c.current ? "size-4 accent-orange-deep" : "sr-only"}
                    />
                  </span>
                  <span className="text-sm leading-tight font-semibold">
                    {c.name}
                    {c.current ? null : <span className="block text-xs font-normal">{t.country.soon}</span>}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Prénom" {...field("prenom")} required maxLength={100} autoComplete="given-name" />
            <Field label="Nom" {...field("nom")} required maxLength={100} autoComplete="family-name" />
            <Field label="Date de naissance" type="date" {...field("dateNaissance")} required min="1910-01-01" autoComplete="bday" hint="Il faut avoir 18 ans." className="sm:col-span-2" />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="E-mail" type="email" {...field("courriel")} required maxLength={254} autoComplete="email" hint="Votre code d'activation y sera envoyé." className="sm:col-span-2" />
            <Field label="Téléphone" type="tel" {...field("telephone")} required maxLength={25} autoComplete="tel" placeholder="01 97 00 00 00" />
            <Field label="Ville" {...field("ville")} required maxLength={100} autoComplete="address-level2" />
          </div>
        ) : null}

        {step === 3 ? (
          <fieldset className="grid gap-4">
            <legend className="sr-only">{t.steps[3]}</legend>
            {t.consents.map((c) => (
              <label key={c.name} className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  required
                  checked={consents[c.name] ?? false}
                  onChange={(e) => setConsents((v) => ({ ...v, [c.name]: e.target.checked }))}
                  className="mt-0.5 size-5 shrink-0 accent-navy"
                />
                <span>
                  {c.text}
                  {c.link ? (
                    <Link href={c.link.href} target="_blank" className="text-link">
                      {c.link.label}
                    </Link>
                  ) : null}
                  {c.after}
                </span>
              </label>
            ))}
            {errors.accords ? <p className="text-sm text-danger">{errors.accords}</p> : null}
          </fieldset>
        ) : null}

        <div className="flex flex-wrap justify-end gap-3">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} disabled={sending} className="btn-secondary">
              Retour
            </button>
          ) : null}
          <button type="submit" disabled={sending} className="btn-accent">
            {step < t.steps.length - 1 ? "Continuer" : sending ? "Envoi…" : t.submit}
          </button>
        </div>
      </form>
    </PortalScreen>
  );
}

/** crypto.randomUUID n'existe pas sans HTTPS (essai depuis un téléphone) : même format, tiré avec getRandomValues. */
function newKey() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join("-");
}

function Done({ result }: { result: OpeningResult }) {
  const demo = result.demonstration;
  return (
    <PortalScreen logo title={t.done.title} text={t.done.text}>
      <p className="text-sm text-neutral-600">Référence de la demande</p>
      <p className="amount mt-1 text-3xl text-navy">{result.reference}</p>
      <h2 className="mt-8 text-xl">La suite</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-orange-deep">
        {t.done.next.map((n) => (
          <li key={n} className="pl-1">
            {n}
          </li>
        ))}
      </ol>
      {demo ? (
        <div className="mt-8 rounded-sm bg-tint p-5">
          <p>{t.done.demo}</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-neutral-600">Numéro de client</dt>
              <dd className="amount text-xl text-navy">{demo.numeroClient}</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-600">Code d&apos;activation</dt>
              <dd className="amount text-xl text-navy">{demo.code}</dd>
            </div>
          </dl>
          <Link href="/espace-client#activation" className="btn-accent mt-5">
            {t.done.activate}
          </Link>
        </div>
      ) : null}
    </PortalScreen>
  );
}
