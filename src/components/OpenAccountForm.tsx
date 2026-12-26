"use client";

import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
import { openingForm as t } from "@/content/espace-client";
import { countries } from "@/content/site";
import { errorMessage, portal, PortalError, type OpeningResult } from "@/lib/portal";
import { Flag } from "./Flag";
import { Icon } from "./Icon";
import { Field, FormError, PortalScreen } from "./PortalForm";
import { StepProgress } from "./StepProgress";

const country = countries.find((c) => c.current) ?? countries[0];
const empty = { pays: country.code as string, civilite: "", prenom: "", nom: "", dateNaissance: "", courriel: "", telephone: "", ville: "" };
type Values = typeof empty;

/** Le navigateur accepte sinon une année à cinq chiffres, que le portail ne peut pas lire. */
const today = new Date().toISOString().slice(0, 10);

/** Étape où corriger chaque champ refusé par le portail. */
const stepOf: Record<string, number> = { pays: 0, civilite: 1, prenom: 1, nom: 1, dateNaissance: 1, courriel: 2, telephone: 2, ville: 2, accords: 3 };

export function OpenAccountForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(empty);
  const [consents, setConsents] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<OpeningResult | null>(null);
  // Même clé tant que rien ne change : renvoyer après une coupure ne crée pas deux demandes. Une correction en demande une neuve,
  // sinon le portail rendrait la première demande sans la prendre.
  const key = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);

  const field = (name: keyof Values) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e: { target: { value: string } }) => {
      key.current = "";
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
      image={t.image}
      title={t.title}
      text={t.text}
    >
      <form onSubmit={onSubmit} className="grid gap-8">
        <div>
          <StepProgress value={step + 1} max={t.steps.length} />
          <p className="mt-6 text-neutral-600">
            Étape {step + 1} sur {t.steps.length}
          </p>
          <h2 ref={heading} tabIndex={-1} className="h-sub mt-1 outline-none">
            {step === 0 ? t.country.legend : t.steps[step]}
          </h2>
        </div>

        <FormError>{error}</FormError>

        {step === 0 ? (
          <div className="rounded-sm bg-tint p-5 sm:p-8">
            <p className="flex h-24 items-center justify-center gap-4 rounded-sm bg-white px-4 font-display text-xl font-semibold text-navy">
              <Flag code={country.code} className="h-10 w-15" />
              {country.name}
            </p>
            <button type="submit" className="btn-accent mt-5 min-h-13 w-full">
              {t.country.submit}
            </button>
            {errors.pays ? <p className="mt-3 text-danger">{errors.pays}</p> : null}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            <fieldset className="sm:col-span-2" aria-describedby={errors.civilite ? "civilite-erreur" : undefined}>
              <legend className="text-base font-semibold text-neutral-700">{t.civility.legend}</legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4">
                {t.civility.options.map((c) => (
                  <label
                    key={c}
                    className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-sm bg-tint font-display font-semibold text-navy transition-colors hover:bg-neutral-200 has-checked:bg-navy has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep"
                  >
                    <input type="radio" name="civilite" required value={c} checked={values.civilite === c} onChange={field("civilite").onChange} className="sr-only" />
                    {c}
                  </label>
                ))}
              </div>
              {errors.civilite ? (
                <p id="civilite-erreur" className="mt-2 text-danger">
                  {errors.civilite}
                </p>
              ) : null}
            </fieldset>
            <Field label="Prénom" dashed {...field("prenom")} required maxLength={100} autoComplete="given-name" />
            <Field label="Nom" dashed {...field("nom")} required maxLength={100} autoComplete="family-name" />
            <Field label="Date de naissance" dashed type="date" {...field("dateNaissance")} required min="1910-01-01" max={today} autoComplete="bday" hint="Il faut avoir 18 ans." className="sm:col-span-2" />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            <Field label="E-mail" dashed type="email" {...field("courriel")} required maxLength={254} autoComplete="email" hint="Votre code d'activation y sera envoyé." className="sm:col-span-2" />
            <Field label="Téléphone" dashed type="tel" {...field("telephone")} required maxLength={25} autoComplete="tel" placeholder="01 97 00 00 00" />
            <Field label="Ville" dashed {...field("ville")} required maxLength={100} autoComplete="address-level2" />
          </div>
        ) : null}

        {step === 3 ? (
          <fieldset className="grid gap-5">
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
            {errors.accords ? <p className="text-danger">{errors.accords}</p> : null}
          </fieldset>
        ) : null}

        {step > 0 ? (
          <p className="flex items-start gap-3 text-neutral-700">
            <Icon name="alert" className="size-6 shrink-0" />
            {t.fiction}
          </p>
        ) : null}

        {step > 0 ? (
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" onClick={() => goTo(step - 1)} disabled={sending} className="btn-secondary">
              Retour
            </button>
            <button type="submit" disabled={sending} className="btn-accent">
              {step < t.steps.length - 1 ? "Continuer" : sending ? "Envoi…" : t.submit}
            </button>
          </div>
        ) : null}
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
    <PortalScreen image={t.image} title={t.done.title} text={t.done.text}>
      <p className="text-neutral-600">Référence de la demande</p>
      <p className="h-sub amount mt-1 text-navy">{result.reference}</p>
      <h2 className="mt-8 text-2xl">La suite</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-semibold marker:text-orange">
        {t.done.next.map((n) => (
          <li key={n} className="pl-1">
            {n}
          </li>
        ))}
      </ol>
      {demo ? (
        <div className="mt-8 rounded-sm bg-tint p-5 sm:p-6">
          <p>{t.done.demo}</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-neutral-600">Numéro de client</dt>
              <dd className="amount text-2xl text-navy">{demo.numeroClient}</dd>
            </div>
            <div>
              <dt className="text-neutral-600">Code d&apos;activation</dt>
              <dd className="amount text-2xl text-navy">{demo.code}</dd>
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
