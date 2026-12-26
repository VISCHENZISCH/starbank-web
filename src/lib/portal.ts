/** Appels au portail client, en JSON, sur la même adresse que le site (/bff). */

export type Step = "Enrolement" | "SecondFacteur" | "Ouverte";
export type Session = { etape: Step | null; civilite: string | null; prenom: string | null; nom: string | null; inactiviteSecondes: number | null };
export type Enrolment = { cle: string; adresse: string; imageQr: string };
export type Account = {
  id: string;
  numero: string;
  intitule: string;
  type: "Courant" | "Epargne" | "Professionnel";
  solde: number;
  devise: string;
  bloque: boolean;
  arreteLe: string;
};
export type Operation = { reference: string; libelle: string; type: "Depot" | "Retrait" | "Virement"; montant: number; date: string };
export type OperationPage = { compte: Account; page: number; taille: number; total: number; operations: Operation[] };
export type OpeningResult = { reference: string; demonstration: { numeroClient: string; code: string } | null };

const TIMEOUT_MS = 10_000;
const PROBE_TIMEOUT_MS = 4_000;

export class PortalError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

/** Saisie que le portail n'a pas pu lire (date impossible, par exemple) : ce n'est pas une panne. */
const unreadable = "Une information n'a pas pu être lue. Vérifiez votre saisie, puis réessayez.";
const unreachable = "Le service ne répond pas. Réessayez dans quelques instants.";

async function call<T>(path: string, init: RequestInit = {}, timeout = TIMEOUT_MS): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/bff${path}`, { ...init, cache: "no-store", credentials: "same-origin", redirect: "error", signal: AbortSignal.timeout(timeout) });
  } catch {
    throw new PortalError(unreachable, 0);
  }
  // Une page HTML à la place du JSON : le portail n'est pas derrière cette adresse.
  const body = response.headers.get("content-type")?.includes("json") ? await response.json().catch(() => null) : null;
  if (!response.ok) throw new PortalError(body?.detail ?? (body && response.status === 400 ? unreadable : unreachable), response.status, body?.champs);
  if (body === null) throw new PortalError(unreachable, 0);
  return body as T;
}

const post = <T>(path: string, data: unknown = {}) =>
  call<T>(path, {
    method: "POST",
    // Exigé par le portail : un autre site ne peut pas ajouter cet en-tête.
    headers: { "Content-Type": "application/json", "X-StarBank-Portail": "1" },
    body: JSON.stringify(data),
  });

export const portal = {
  /** Session en cours, ou null si le service n'est pas disponible. */
  probe: async (): Promise<Session | null> => {
    try {
      const session = await call<Session>("/session", {}, PROBE_TIMEOUT_MS);
      return "etape" in session ? session : null;
    } catch {
      return null;
    }
  },
  session: () => call<Session>("/session"),
  open: (request: Record<string, unknown>) => post<OpeningResult>("/demandes", request),
  activate: (numeroClient: string, code: string, motDePasse: string) => post<Session>("/activation", { numeroClient, code, motDePasse }),
  signIn: (numeroClient: string, motDePasse: string) => post<Session>("/connexion", { numeroClient, motDePasse }),
  enrolment: () => post<Enrolment>("/second-facteur/installation"),
  verify: (code: string) => post<Session>("/second-facteur", { code }),
  signOut: () => post<Session>("/deconnexion"),
  accounts: () => call<Account[]>("/comptes"),
  operations: (id: string, page: number) => call<OperationPage>(`/comptes/${id}/operations?page=${page}`),
};

export const errorMessage = (e: unknown) => (e instanceof PortalError ? e.message : unreachable);
