"use client";

import { useCallback, useEffect, useState, type SubmitEvent } from "react";
import { clientArea as t } from "@/content/espace-client";
import { errorMessage, portal, PortalError, type Enrolment, type Session } from "@/lib/portal";
import { ClientAccounts } from "./ClientAccounts";
import { Icon } from "./Icon";
import { CodeField, Field, FormError, OtherWay, PortalScreen } from "./PortalForm";

const signedOut: Session = { etape: null, civilite: null, prenom: null, nom: null, inactiviteSecondes: null };

/** Espace client : l'écran suit l'étape donnée par le portail. */
export function ClientArea({ initial }: { initial: Session }) {
  const [session, setSession] = useState(initial);
  const [activating, setActivating] = useState(() => window.location.hash === "#activation");
  const [notice, setNotice] = useState("");

  const onExpired = useCallback(() => {
    setSession(signedOut);
    setActivating(false);
    setNotice(t.expired);
  }, []);

  /** Après chaque étape franchie, la session complète est relue (nom du client, durée d'inactivité). */
  async function onStep(next: Session) {
    setNotice("");
    setActivating(false); // le code est consommé : la prochaine fois, c'est une connexion
    // Code accepté : une coupure ici ne doit pas ramener à un code déjà utilisé.
    setSession(next.etape === "Ouverte" ? ((await portal.probe()) ?? next) : next);
  }

  /** Étape refusée : la session a expiré, ou elle est déjà plus loin (réponse perdue). Vrai si l'écran a changé. */
  const { etape } = session;
  const onLost = useCallback(async () => {
    const current = await portal.probe();
    if (!current || current.etape === etape) return false;
    if (current.etape === null) onExpired();
    else setSession(current);
    return true;
  }, [etape, onExpired]);

  async function signOut() {
    await portal.signOut();
    setNotice("");
    setSession(signedOut);
  }

  /** Avant la fin de la connexion, aucun compte n'est accessible : on revient au début même si le portail ne répond pas. */
  async function cancel() {
    await signOut().catch(() => setSession(signedOut));
  }

  if (session.etape === "Ouverte") return <ClientAccounts session={session} onSignOut={signOut} onExpired={onExpired} />;
  if (session.etape === "Enrolement") return <Enrol onStep={onStep} onLost={onLost} onCancel={cancel} />;
  if (session.etape === "SecondFacteur") return <Verify onStep={onStep} onLost={onLost} onCancel={cancel} />;
  return activating ? (
    <Activate onStep={onStep} onOther={() => setActivating(false)} />
  ) : (
    <SignIn notice={notice} onStep={onStep} onOther={() => setActivating(true)} />
  );
}

type StepProps = { onStep: (s: Session) => Promise<void> };
type CodeProps = StepProps & { onLost: () => Promise<boolean>; onCancel: () => void };

/** 401 : plus de session ; 403 : la session n'est pas à cette étape. */
const isLost = (e: unknown) => e instanceof PortalError && (e.status === 401 || e.status === 403);

/** Envoi d'un formulaire : bouton bloqué pendant l'appel, message en cas de refus. */
function useSend(onStep: StepProps["onStep"], onLost?: CodeProps["onLost"]) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const send = (action: (data: FormData) => Promise<Session>) => async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    setBusy(true);
    try {
      await onStep(await action(data));
    } catch (e) {
      if (!(isLost(e) && (await onLost?.()))) setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  return { error, busy, send };
}

const text = (data: FormData, name: string) => String(data.get(name) ?? "");
const code = (data: FormData) => text(data, "code").replace(/\s/g, "");

function Safety() {
  return (
    <ul className="space-y-3">
      {t.safety.map((s) => (
        <li key={s} className="flex items-start gap-3">
          <Icon name="lock" className="mt-0.5 size-5 shrink-0 text-orange" />
          {s}
        </li>
      ))}
    </ul>
  );
}

function SignIn({ notice, onStep, onOther }: StepProps & { notice: string; onOther: () => void }) {
  const { error, busy, send } = useSend(onStep);
  return (
    <PortalScreen image={t.image} title={t.signIn.title} text={t.signIn.text} aside={<Safety />}>
      <form onSubmit={send((d) => portal.signIn(text(d, "numero"), text(d, "motDePasse")))} className="grid gap-7">
        <p role="status" className="rounded-sm bg-tint p-4 empty:hidden">
          {error ? "" : notice}
        </p>
        <FormError>{error}</FormError>
        <Field label="Numéro de client" name="numero" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} placeholder="CLI123456789" />
        <Field label="Mot de passe" name="motDePasse" type="password" required maxLength={128} autoComplete="current-password" />
        <button type="submit" disabled={busy} className="btn-accent">
          {busy ? "Vérification…" : t.signIn.submit}
        </button>
        <OtherWay label={t.signIn.other} onClick={onOther} />
      </form>
    </PortalScreen>
  );
}

function Activate({ onStep, onOther }: StepProps & { onOther: () => void }) {
  const { error, busy, send } = useSend(onStep);
  return (
    <PortalScreen image={t.image} title={t.activate.title} text={t.activate.text} aside={<p>{t.activate.forgotten}</p>}>
      <form onSubmit={send((d) => portal.activate(text(d, "numero"), code(d), text(d, "motDePasse")))} className="grid gap-7">
        <FormError>{error}</FormError>
        <Field label="Numéro de client" name="numero" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} placeholder="CLI123456789" />
        <CodeField label="Code d'activation" name="code" />
        <Field label="Votre mot de passe" name="motDePasse" type="password" required minLength={12} maxLength={128} autoComplete="new-password" hint={t.activate.passwordHint} />
        <button type="submit" disabled={busy} className="btn-accent">
          {busy ? "Activation…" : t.activate.submit}
        </button>
        <OtherWay label={t.activate.other} onClick={onOther} />
      </form>
    </PortalScreen>
  );
}

function Enrol({ onStep, onLost, onCancel }: CodeProps) {
  const { error, busy, send } = useSend(onStep, onLost);
  const [enrolment, setEnrolment] = useState<Enrolment | null>(null);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    portal.enrolment().then(
      (e) => active && setEnrolment(e),
      async (e) => {
        if (active && !(isLost(e) && (await onLost())) && active) setLoadError(errorMessage(e));
      },
    );
    return () => {
      active = false;
    };
  }, [onLost, attempt]);

  function retry() {
    setLoadError("");
    setAttempt((n) => n + 1);
  }

  return (
    <PortalScreen image={t.image} title={t.enrol.title} text={t.enrol.text}>
      <form onSubmit={send((d) => portal.verify(code(d)))} className="grid gap-7">
        <FormError>{error || loadError}</FormError>
        {loadError ? (
          <button type="button" onClick={retry} className="btn-secondary justify-self-start">
            Réessayer
          </button>
        ) : null}
        <ol className="list-decimal space-y-6 pl-5 marker:font-semibold marker:text-orange">
          <li className="pl-1">{t.enrol.steps[0]}</li>
          <li className="pl-1">
            {t.enrol.steps[1]}
            {enrolment ? (
              <div className="mt-4">
                <img src={enrolment.imageQr} alt="QR code à scanner avec l'application d'authentification" width={184} height={184} className="size-46 ring-1 ring-line" />
                <a href={enrolment.adresse} className="text-link mt-4 inline-block lg:hidden">
                  {t.enrol.sameDevice}
                </a>
                <p className="mt-4 text-sm text-neutral-700">{t.enrol.key}</p>
                <p className="amount mt-1 text-navy">{enrolment.cle.match(/.{1,4}/g)?.join(" ")}</p>
              </div>
            ) : null}
          </li>
          <li className="pl-1">
            {t.enrol.steps[2]}
            <CodeField label="Code à 6 chiffres" name="code" className="mt-3" />
          </li>
        </ol>
        <Actions busy={busy || !enrolment} submit={t.enrol.submit} onCancel={onCancel} />
      </form>
    </PortalScreen>
  );
}

function Verify({ onStep, onLost, onCancel }: CodeProps) {
  const { error, busy, send } = useSend(onStep, onLost);
  return (
    <PortalScreen image={t.image} title={t.verify.title} text={t.verify.text} aside={<Safety />}>
      <form onSubmit={send((d) => portal.verify(code(d)))} className="grid gap-7">
        <FormError>{error}</FormError>
        <CodeField label="Code à 6 chiffres" name="code" />
        <Actions busy={busy} submit={t.verify.submit} onCancel={onCancel} />
      </form>
    </PortalScreen>
  );
}

function Actions({ busy, submit, onCancel }: { busy: boolean; submit: string; onCancel: () => void }) {
  return (
    <div className="flex flex-wrap justify-end gap-3">
      <button type="button" onClick={onCancel} className="btn-secondary">
        Annuler
      </button>
      <button type="submit" disabled={busy} className="btn-accent">
        {submit}
      </button>
    </div>
  );
}
