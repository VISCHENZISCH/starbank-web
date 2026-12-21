import { site } from "./site";
import type { UnavailableService } from "./types";

const home = { label: "Retour à l'accueil", href: "/" };
const contact = { label: "Contacter un conseiller", href: "/contact" };

export const unavailable = {
  openAccount: {
    title: "Ouverture de compte en ligne bientôt disponible",
    heading: "Ouvrez votre compte en agence",
    text: "L'ouverture de compte en ligne arrive bientôt. En attendant, nos conseillers vous accueillent dans nos cinq agences pour ouvrir votre compte.",
    actions: [{ label: "Trouver une agence", href: "/agences" }, contact],
  },
  clientArea: {
    title: "Espace client",
    text: "L'accès à la banque en ligne n'est pas disponible sur ce site de démonstration. Aucun identifiant ni code ne vous sera demandé ici.",
    actions: [home, { label: "Découvrir la banque en ligne", href: "/banque-en-ligne" }],
  },
  forms: {
    title: "Envoi en ligne",
    text: `L'envoi de formulaires n'est pas encore disponible. Écrivez-nous à ${site.email}, appelez le ${site.phone} ou rendez-vous en agence.`,
    actions: [home, { label: "Nos agences", href: "/agences" }],
  },
} satisfies Record<string, UnavailableService>;
