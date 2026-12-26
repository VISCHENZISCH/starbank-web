"use client";

import { useEffect, useState, type ReactNode } from "react";
import { portal, type Session } from "@/lib/portal";
import { ClientArea } from "./ClientArea";
import { OpenAccountForm } from "./OpenAccountForm";

type State = { status: "checking" } | { status: "down" } | { status: "up"; session: Session };

/** Montre l'écran demandé si le portail répond, sinon la page « service non disponible » passée en enfant. */
export function PortalGate({ screen, children }: { screen: "client-area" | "open-account"; children: ReactNode }) {
  const [state, setState] = useState<State>({ status: "checking" });

  useEffect(() => {
    let active = true;
    portal.probe().then((session) => {
      if (active) setState(session ? { status: "up", session } : { status: "down" });
    });
    return () => {
      active = false;
    };
  }, []);

  // Section unique et stable : l'apparition au défilement (Reveal) n'observe que celles présentes au chargement.
  return (
    <section className={`flex flex-1 flex-col ${state.status === "up" ? "bg-white" : "bg-tint"}`} aria-busy={state.status === "checking"}>
      <noscript>{children}</noscript>
      {state.status === "checking" ? (
        <p role="status" className="container-sb py-32 text-center text-neutral-600">
          Un instant…
        </p>
      ) : null}
      {state.status === "down" ? children : null}
      {state.status === "up" ? screen === "client-area" ? <ClientArea initial={state.session} /> : <OpenAccountForm /> : null}
    </section>
  );
}
