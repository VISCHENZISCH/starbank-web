"use client";

import { useCallback, useEffect, useState } from "react";
import { clientArea } from "@/content/espace-client";
import { errorMessage, portal, PortalError, type Account, type Operation, type OperationPage, type Session } from "@/lib/portal";
import { ClientCard } from "./ClientCard";
import { Icon } from "./Icon";
import { FormError, useScrollTop } from "./PortalForm";
import { SectionStar } from "./SectionStar";

const t = clientArea.accounts;
const number = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
const day = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long" });
const month = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
const moment = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

const money = (amount: number, currency: string) => `${number.format(amount)} ${currency === "XOF" ? "FCFA" : currency}`;
const signed = (amount: number, currency: string) => `${amount > 0 ? "+" : "−"} ${money(Math.abs(amount), currency)}`;

/** Montant caché : des points de longueur fixe, pour ne rien dire de la somme. */
function HiddenAmount() {
  return (
    <>
      <span aria-hidden="true" className="tracking-[0.12em]">
        ••••••
      </span>
      <span className="sr-only">{t.hidden}</span>
    </>
  );
}

/** Les opérations arrivent de la plus récente à la plus ancienne : on les coupe à chaque changement de mois. */
function byMonth(operations: Operation[]) {
  const groups: { label: string; operations: Operation[] }[] = [];
  for (const o of operations) {
    const label = month.format(new Date(o.date));
    if (groups.at(-1)?.label !== label) groups.push({ label, operations: [] });
    groups.at(-1)?.operations.push(o);
  }
  return groups;
}

type Props = { session: Session; onSignOut: () => Promise<void>; onExpired: () => void };

export function ClientAccounts({ session, onSignOut, onExpired }: Props) {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [view, setView] = useState<{ id: string; page: number } | null>(null);
  const [data, setData] = useState<OperationPage | null>(null);
  const [error, setError] = useState("");
  // Carte et montants cachés à chaque ouverture de l'espace : le choix n'est jamais gardé.
  const [visible, setVisible] = useState(false);
  useScrollTop();
  const idle = session.inactiviteSecondes ?? 300;

  const onFailure = useCallback((e: unknown) => (e instanceof PortalError && e.status === 401 ? onExpired() : setError(errorMessage(e))), [onExpired]);

  useEffect(() => {
    let active = true;
    portal.accounts().then(
      (list) => {
        if (!active) return;
        setAccounts(list);
        if (list.length > 0) setView({ id: list[0].id, page: 1 });
      },
      (e) => active && onFailure(e),
    );
    return () => {
      active = false;
    };
  }, [onFailure]);

  useEffect(() => {
    if (!view) return;
    let active = true;
    // Soldes et opérations relus ensemble : sinon une opération récente s'afficherait à côté d'un ancien solde.
    Promise.all([portal.operations(view.id, view.page), portal.accounts()]).then(
      ([page, list]) => {
        if (!active) return;
        setError("");
        setAccounts(list);
        setData(page);
      },
      (e) => active && onFailure(e),
    );
    // Sans nouvelle lecture d'ici la fin du délai, le portail a fermé la session : les comptes quittent l'écran.
    const timer = window.setTimeout(onExpired, idle * 1000);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [view, idle, onExpired, onFailure]);

  // Jamais les opérations d'un compte sous un autre, même si la lecture échoue.
  const shown = data && data.compte.id === view?.id ? data : null;
  const pages = shown ? Math.max(1, Math.ceil(shown.total / shown.taille)) : 1;

  // Un total n'a de sens que dans une seule monnaie.
  const total = accounts && accounts.length > 1 && accounts.every((a) => a.devise === accounts[0].devise) ? accounts.reduce((sum, a) => sum + a.solde, 0) : null;

  const selected = accounts?.find((a) => a.id === view?.id);

  return (
    <>
      <div className="on-dark relative isolate overflow-hidden bg-night text-white">
        <SectionStar tone="dark" />
        <div className="container-sb py-10 lg:py-14">
          <div className="flex flex-col-reverse items-start justify-between gap-x-6 gap-y-5 sm:flex-row">
            <h1 className="h-section text-white">Bonjour {[session.civilite, session.prenom, session.nom].filter(Boolean).join(" ")}</h1>
            <button type="button" onClick={() => onSignOut().catch(onFailure)} className="btn-on-dark shrink-0">
              Se déconnecter
            </button>
          </div>
          {total !== null && accounts ? (
            <p className="mt-5 text-lg text-mist">
              {t.total} : <span className="amount block text-4xl leading-tight whitespace-nowrap text-white sm:text-5xl lg:text-6xl">{visible ? money(total, accounts[0].devise) : <HiddenAmount />}</span>
            </p>
          ) : null}

          {accounts ? (
            <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-14">
              {accounts.length > 0 ? <ClientCard visible={visible} onToggle={() => setVisible((v) => !v)} professional={selected?.type === "Professionnel"} firstName={session.prenom ?? ""} lastName={session.nom ?? ""} /> : null}
              <fieldset className="min-w-0">
                <legend className="sr-only">{t.legend}</legend>
                <div className="grid gap-3 sm:gap-4 sm:max-lg:grid-cols-2">
                  {accounts.map((a) => (
                    <label
                      key={a.id}
                      className="group cursor-pointer rounded-sm bg-[#1a2d43] p-5 transition-colors duration-900 ease-in-out hover:bg-[#22384f] has-checked:bg-white has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange sm:p-6"
                    >
                      <input type="radio" name="compte" checked={view?.id === a.id} onChange={() => setView({ id: a.id, page: 1 })} className="sr-only" />
                      <span className="flex items-center gap-4">
                        <Icon name={a.type === "Epargne" ? "savings" : a.type === "Professionnel" ? "briefcase" : "wallet"} className="size-11 shrink-0 text-orange" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-lg leading-tight font-semibold">{a.intitule || t.types[a.type]}</span>
                          <span className="mt-1 block text-sm text-mist transition-colors duration-900 ease-in-out group-has-checked:text-neutral-600">{a.numero}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex size-6 shrink-0 items-center justify-center self-start rounded-full border-2 border-[#5d7590] transition-colors duration-900 ease-in-out group-has-checked:border-orange group-has-checked:bg-orange"
                        >
                          <span className="size-2.5 scale-0 rounded-full bg-night transition-transform duration-900 ease-in-out group-has-checked:scale-100" />
                        </span>
                      </span>
                      <span className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-white/15 pt-4 transition-colors duration-900 ease-in-out group-has-checked:border-line">
                        <span>
                          <span className="block text-sm text-mist transition-colors duration-900 ease-in-out group-has-checked:text-neutral-600">{t.balance}</span>
                          <span className="amount block text-3xl leading-tight">{visible ? money(a.solde, a.devise) : <HiddenAmount />}</span>
                        </span>
                        {a.bloque ? <span className="rounded-xs bg-danger px-2 py-0.5 text-sm font-semibold text-white">{t.blocked}</span> : null}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : null}
        </div>
      </div>

      <div className="container-sb py-10 lg:py-14">
        <FormError>{error}</FormError>
        <div aria-live="polite">
          {shown ? (
            <div key={`${shown.compte.id}-${shown.page}`} className="animate-fade">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="h-sub">Opérations</h2>
                <p className="text-sm text-neutral-600">Solde relevé le {moment.format(new Date(shown.compte.arreteLe))}</p>
              </div>
              {shown.operations.length === 0 ? <p className="mt-6 text-lg text-neutral-700">{t.empty}</p> : null}
              {byMonth(shown.operations).map((g) => (
                <div key={g.label} className="mt-8 grid gap-x-10 gap-y-2 lg:grid-cols-[11rem_minmax(0,1fr)]">
                  <h3 className="text-lg first-letter:uppercase lg:pt-4">{g.label}</h3>
                  <ul className="divide-y divide-line">
                    {g.operations.map((o) => (
                      <li key={o.reference} className="flex items-center gap-4 py-4">
                        <Icon name="arrowUpRight" className={`size-5 shrink-0 ${o.montant > 0 ? "rotate-180 text-success" : "text-neutral-500"}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug font-semibold text-navy">{o.libelle}</span>
                          <span className="block text-sm text-neutral-600">
                            {day.format(new Date(o.date))}
                            <span className="hidden sm:inline">, référence {o.reference}</span>
                          </span>
                        </span>
                        <span className={`amount shrink-0 text-lg whitespace-nowrap ${o.montant > 0 ? "text-success" : "text-navy"}`}>{visible ? signed(o.montant, shown.compte.devise) : <HiddenAmount />}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {pages > 1 ? (
                <nav aria-label="Pages des opérations" className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <button type="button" disabled={shown.page <= 1} onClick={() => setView({ id: shown.compte.id, page: shown.page - 1 })} className="btn-secondary">
                    Plus récentes
                  </button>
                  <p className="order-first w-full text-center text-sm text-neutral-600 sm:order-none sm:w-auto">
                    Page {shown.page} sur {pages}
                  </p>
                  <button type="button" disabled={shown.page >= pages} onClick={() => setView({ id: shown.compte.id, page: shown.page + 1 })} className="btn-secondary">
                    Plus anciennes
                  </button>
                </nav>
              ) : null}
            </div>
          ) : view && !error ? (
            <p className="text-lg text-neutral-700">Chargement des opérations…</p>
          ) : null}
        </div>
        <p className="mt-10 max-w-[60ch] text-sm text-neutral-600">{t.readOnly}</p>
      </div>
    </>
  );
}
