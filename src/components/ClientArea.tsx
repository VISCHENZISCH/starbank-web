"use client";

import { useCallback, useEffect, useState, type SubmitEvent } from "react";
import { clientArea as t } from "@/content/espace-client";
import { errorMessage, portal, type Enrolment, type Session } from "@/lib/portal";
import { ClientAccounts } from "./ClientAccounts";
import { Icon } from "./Icon";
import { CodeField, Field, FormError, PortalScreen } from "./PortalForm";

const signedOut: Session = { etape: null, prenom: null, nom: null, inactiviteSecondes: null };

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
    setSession(next.etape === "Ouverte" ? await portal.session() : next);
  }

  async function signOut() {
    await portal.signOut();
    setNotice("");
    setSession(signedOut);
  }

  if (session.etape === "Ouverte") return <ClientAccounts session={session} onSignOut={signOut} onExpired={onExpired} />;
  if (session.etape === "Enrolement") return <Enrol onStep={onStep} onCancel={signOut} />;
  if (session.etape === "SecondFacteur") return <Verify onStep={onStep} onCancel={signOut} />;
  return activating ? (
    <Activate onStep={onStep} onOther={() => setActivating(false)} />
  ) : (
    <SignIn notice={notice} onStep={onStep} onOther={() => setActivating(true)} />
  );
}

type StepProps = { onStep: (s: Session) => Promise<void> };

/** Envoi d'un formulaire : bouton bloqué pendant l'appel, message en cas de refus. */
function useSend(onStep: StepProps["onStep"]) {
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
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  return { error, busy, send };
}

const text = (data: FormData, name: string) => String(data.get(name) ?? "");

function Safety() {
  return (
    <ul className="max-w-[46ch] space-y-3 text-neutral-700">
      {t.safety.map((s) => (
        <li key={s} className="flex items-start gap-3">
          <Icon name="lock" className="mt-0.5 size-5 shrink-0 text-orange-deep" />
          {s}
        </li>
      ))}
    </ul>
  );
}

function SignIn({ notice, onStep, onOther }: StepProps & { notice: string; onOther: () => void }) {
  const { error, busy, send } = useSend(onStep);
  return (
    <PortalScreen title={t.signIn.title} text={t.signIn.text} aside={<Safety />}>
      <form onSubmit={send((d) => portal.signIn(text(d, "numero"), text(d, "motDePasse")))} className="grid gap-5">
        <p role="status" className="rounded-sm bg-tint p-4 empty:hidden">
          {error ? "" : notice}
        </p>
        <FormError>{error}</FormError>
        <Field label="Numéro de client" name="numero" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} placeholder="CLI-" />
        <Field label="Mot de passe" name="motDePasse" type="password" required maxLength={128} autoComplete="current-password" />
        <button type="submit" disabled={busy} className="btn-accent">
          {busy ? "Vérification…" : t.signIn.submit}
        </button>
        <button type="button" onClick={onOther} className="text-link cursor-pointer justify-self-start text-left">
          {t.signIn.other}
        </button>
      </form>
    </PortalScreen>
  );
}

function Activate({ onStep, onOther }: StepProps & { onOther: () => void }) {
  const { error, busy, send } = useSend(onStep);
  return (
    <PortalScreen title={t.activate.title} text={t.activate.text} aside={<p className="max-w-[46ch] text-neutral-700">{t.activate.forgotten}</p>}>
      <form onSubmit={send((d) => portal.activate(text(d, "numero"), text(d, "code"), text(d, "motDePasse")))} className="grid gap-5">
        <FormError>{error}</FormError>
        <Field label="Numéro de client" name="numero" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} placeholder="CLI-" />
        <CodeField label="Code d'activation" name="code" />
        <Field label="Votre mot de passe" name="motDePasse" type="password" required minLength={12} maxLength={128} autoComplete="new-password" hint={t.activate.passwordHint} />
        <button type="submit" disabled={busy} className="btn-accent">
          {busy ? "Activation…" : t.activate.submit}
        </button>
        <button type="button" onClick={onOther} className="text-link cursor-pointer justify-self-start text-left">
          {t.activate.other}
        </button>
      </form>
    </PortalScreen>
  );
}

function Enrol({ onStep, onCancel }: StepProps & { onCancel: () => void }) {
  const { error, busy, send } = useSend(onStep);
  const [enrolment, setEnrolment] = useState<Enrolment | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    portal.enrolment().then(
      (e) => active && setEnrolment(e),
      (e) => active && setLoadError(errorMessage(e)),
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <PortalScreen title={t.enrol.title} text={t.enrol.text}>
      <form onSubmit={send((d) => portal.verify(text(d, "code")))} className="grid gap-6">
        <FormError>{error || loadError}</FormError>
        <ol className="list-decimal space-y-6 pl-5 marker:font-semibold marker:text-orange-deep">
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

function Verify({ onStep, onCancel }: StepProps & { onCancel: () => void }) {
  const { error, busy, send } = useSend(onStep);
  return (
    <PortalScreen title={t.verify.title} text={t.verify.text} aside={<Safety />}>
      <form onSubmit={send((d) => portal.verify(text(d, "code")))} className="grid gap-6">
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
