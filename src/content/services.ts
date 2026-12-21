import { site } from "./site";
import type { UnavailableService } from "./types";

const home = { label: "Retour à l'accueil", href: "/" };
const contact = { label: "Contacter un conseiller", href: "/contact" };

export const unavailable = {
  openAccount: {
    title: "Ouverture de compte en ligne",
    heading: "Ouvrez votre compte en agence",
    text: "L'ouverture de compte en ligne sera disponible d'ici 24 heures. En attendant, nos conseillers vous accueillent dans nos cinq agences pour ouvrir votre compte.",
    actions: [{ label: "Trouver une agence", href: "/agences" }, contact],
  },
  clientArea: {
    title: "Espace client",
    text: "La banque en ligne sera accessible d'ici 24 heures. D'ici là, aucun identifiant ni code ne vous sera demandé sur ce site.",
    actions: [home, { label: "Découvrir la banque en ligne", href: "/banque-en-ligne" }],
  },
  forms: {
    title: "Envoi en ligne",
    text: `L'envoi de formulaires en ligne sera disponible d'ici 24 heures. D'ici là, écrivez-nous à ${site.email}, appelez le ${site.phone} ou rendez-vous en agence.`,
    actions: [home, { label: "Nos agences", href: "/agences" }],
  },
} satisfies Record<string, UnavailableService>;
