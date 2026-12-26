import { site } from "./site";
import type { JobOffer } from "./types";

export const careersHero = {
  image: "/images/unsplash/banniere-carrieres.webp",
  eyebrow: "Carrières",
  title: "Rejoignez les équipes StarBank",
  text: "Conseillers, analystes, ingénieurs : nous recrutons des talents dans nos cinq agences et au siège de Cotonou.",
};

export const jobOffers: JobOffer[] = [
  {
    slug: "conseiller-clientele-cotonou",
    title: "Conseiller clientèle particuliers",
    city: "Cotonou",
    contract: "CDI",
    summary: "Vous accompagnez un portefeuille de clients particuliers dans leurs projets.",
    missions: ["Accueillir et conseiller les clients en agence", "Proposer les offres adaptées à chaque situation", "Instruire les demandes de crédit"],
  },
  {
    slug: "charge-affaires-pro-parakou",
    title: "Chargé d'affaires professionnels",
    city: "Parakou",
    contract: "CDI",
    summary: "Vous développez la relation avec les commerçants, artisans et PME du nord du pays.",
    missions: ["Suivre un portefeuille d'entreprises", "Analyser les besoins de trésorerie", "Présenter les dossiers de financement"],
  },
  {
    slug: "analyste-soc-cotonou",
    title: "Analyste en cybersécurité",
    city: "Cotonou",
    contract: "CDI",
    summary: "Au sein du centre de sécurité, vous surveillez et analysez les événements du système d'information.",
    missions: ["Analyser les alertes de sécurité", "Participer à la réponse aux incidents", "Améliorer les règles de détection"],
  },
  {
    slug: "stage-marketing-digital",
    title: "Stage en marketing numérique",
    city: "Cotonou",
    contract: "Stage de 6 mois",
    summary: "Vous participez aux campagnes de lancement des nouvelles offres.",
    missions: ["Rédiger les contenus du site et des réseaux", "Suivre les indicateurs des campagnes", "Préparer les supports des agences"],
  },
];

export const applicationForm = {
  title: "Déposer votre candidature",
  text: "Joignez votre CV au format PDF, 2 Mo maximum. Nous répondons à chaque candidature sous trois semaines.",
  spontaneous: "Candidature spontanée",
  submit: "Envoyer ma candidature",
  action: "/api/candidature",
  file: {
    label: "CV au format PDF, 2 Mo maximum",
    button: "Choisir un fichier",
    empty: "Aucun fichier choisi",
    maxBytes: 2 * 1024 * 1024,
    errors: {
      type: "Le CV doit être un fichier PDF.",
      size: "Le fichier dépasse 2 Mo. Réduisez sa taille puis choisissez-le à nouveau.",
    },
  },
  notSent: {
    title: "Votre candidature n'a pas été envoyée",
    text: `Ce formulaire n'envoie pas encore de candidature : aucune donnée n'a été transmise. Envoyez votre CV à ${site.email} en précisant l'offre visée.`,
    action: { label: "Envoyer mon CV par e-mail", href: site.emailHref },
  },
  consent: { before: "J'accepte que mes données soient traitées selon la ", label: "politique de confidentialité", href: "/mentions-legales#confidentialite" },
};
