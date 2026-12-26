"use client";

import { useCallback, useEffect, useState } from "react";
import { clientArea } from "@/content/espace-client";
import { errorMessage, portal, PortalError, type Account, type OperationPage, type Session } from "@/lib/portal";
import { FormError, useScrollTop } from "./PortalForm";

const t = clientArea.accounts;
const number = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
const day = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const moment = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

const money = (amount: number, currency: string) => `${number.format(amount)} ${currency === "XOF" ? "FCFA" : currency}`;
const signed = (amount: number, currency: string) => `${amount > 0 ? "+" : "−"} ${money(Math.abs(amount), currency)}`;

type Props = { session: Session; onSignOut: () => Promise<void>; onExpired: () => void };

export function ClientAccounts({ session, onSignOut, onExpired }: Props) {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [view, setView] = useState<{ id: string; page: number } | null>(null);
  const [data, setData] = useState<OperationPage | null>(null);
  const [error, setError] = useState("");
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
    portal.operations(view.id, view.page).then(
      (page) => {
        if (!active) return;
        setError("");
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

  const pages = data ? Math.max(1, Math.ceil(data.total / data.taille)) : 1;

  return (
    <div className="container-sb py-10 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="h-section">Bonjour {session.prenom}</h1>
        <button type="button" onClick={() => onSignOut().catch(onFailure)} className="btn-secondary">
          Se déconnecter
        </button>
      </div>
      <p className="mt-3 max-w-[60ch] text-neutral-700">{t.readOnly}</p>

      <div className="mt-6">
        <FormError>{error}</FormError>
      </div>

      {accounts ? (
        <fieldset className="mt-8">
          <legend className="sr-only">{t.legend}</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,13.5rem)] sm:gap-4">
            {accounts.map((a) => (
              <label
                key={a.id}
                className="flex aspect-square cursor-pointer flex-col justify-between rounded-sm bg-white p-4 ring-1 ring-neutral-300 transition-shadow hover:ring-neutral-500 has-checked:ring-2 has-checked:ring-orange has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-deep"
              >
                <span className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block leading-tight font-semibold text-navy">{a.intitule || t.types[a.type]}</span>
                    <span className="amount mt-1 block text-sm font-normal text-neutral-600">{a.numero}</span>
                  </span>
                  <input type="radio" name="compte" checked={view?.id === a.id} onChange={() => setView({ id: a.id, page: 1 })} className="mt-0.5 size-4 shrink-0 accent-orange-deep" />
                </span>
                <span>
                  {a.bloque ? <span className="mb-1 block text-sm font-semibold text-danger">{t.blocked}</span> : null}
                  <span className="amount block text-xl leading-tight text-navy sm:text-2xl">{money(a.solde, a.devise)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {data ? (
        <div className="mt-10 rounded-sm bg-white p-5 ring-1 ring-line sm:p-8" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-2xl">Opérations</h2>
            <p className="text-sm text-neutral-600">Solde relevé le {moment.format(new Date(data.compte.arreteLe))}</p>
          </div>
          {data.operations.length === 0 ? (
            <p className="mt-6 text-neutral-700">{t.empty}</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {data.operations.map((o) => (
                <li key={o.reference} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="min-w-0">
                    <span className="block font-semibold text-navy">{o.libelle}</span>
                    <span className="block text-sm text-neutral-600">
                      {day.format(new Date(o.date))}
                      <span className="hidden sm:inline">, référence {o.reference}</span>
                    </span>
                  </span>
                  <span className={`amount shrink-0 whitespace-nowrap ${o.montant > 0 ? "text-success" : "text-navy"}`}>{signed(o.montant, data.compte.devise)}</span>
                </li>
              ))}
            </ul>
          )}
          {pages > 1 ? (
            <nav aria-label="Pages des opérations" className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button type="button" disabled={data.page <= 1} onClick={() => setView({ id: data.compte.id, page: data.page - 1 })} className="btn-secondary">
                Plus récentes
              </button>
              <p className="order-first w-full text-center text-sm text-neutral-600 sm:order-none sm:w-auto">
                Page {data.page} sur {pages}
              </p>
              <button type="button" disabled={data.page >= pages} onClick={() => setView({ id: data.compte.id, page: data.page + 1 })} className="btn-secondary">
                Plus anciennes
              </button>
            </nav>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
