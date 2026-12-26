import type { Feature } from "./types";

export const aboutHero = {
  image: "/images/unsplash/banniere-a-propos.webp",
  eyebrow: "À propos",
  title: "Une banque simulée pour le laboratoire Star Lab",
  text: "StarBank n'existe pas. Cette plateforme a été conçue pour le laboratoire Star Lab afin de simuler l'architecture du système d'information d'une banque.",
};

/** The Star Lab project: what this platform is and what it is not. */
export const project = {
  id: "projet",
  title: "Le projet",
  paragraphs: [
    "Une banque repose sur un ensemble de briques qui communiquent entre elles : un site public, une banque en ligne, des services internes. StarBank reproduit cet ensemble pour que le laboratoire Star Lab puisse l'étudier dans un cadre réaliste et maîtrisé.",
    "Ce site vitrine en est la partie publique : il présente les offres, les agences et les contacts, comme le ferait une vraie banque. Le bouton « Ma banque en ligne » mène vers les autres briques du laboratoire.",
  ],
  items: [
    { icon: "globe", title: "Un site public", text: "Offres, tarifs, agences et contacts, présentés comme sur le site d'une vraie banque." },
    { icon: "briefcase", title: "Des briques internes", text: "La banque en ligne et les services du laboratoire, accessibles par « Ma banque en ligne »." },
    { icon: "lock", title: "Des données fictives", text: "Noms, chiffres et agences sont inventés. Aucune donnée réelle de client n'est traitée." },
  ] satisfies Feature[],
};

export const history = {
  title: "Une histoire fictive",
  milestones: [
    { year: "2012", text: "Création de StarBank à Cotonou, avec une première agence boulevard de la Marina." },
    { year: "2015", text: "Ouverture des agences de Porto-Novo et d'Abomey-Calavi." },
    { year: "2019", text: "Lancement de la banque en ligne et de l'application mobile." },
    { year: "2023", text: "Arrivée à Parakou pour accompagner les entreprises du nord du pays." },
    { year: "2026", text: "Ouverture de l'agence de Bohicon et lancement du Pack Pro Étoile." },
  ],
};

export const governance = {
  id: "gouvernance",
  title: "Gouvernance",
  text: "Les décisions de StarBank sont encadrées par des instances indépendantes les unes des autres.",
  items: [
    { icon: "briefcase", title: "Conseil d'administration", text: "Neuf administrateurs, dont trois indépendants, fixent la stratégie et contrôlent la direction." },
    { icon: "user", title: "Direction générale", text: "Elle conduit l'activité au quotidien et rend compte au conseil chaque trimestre." },
    { icon: "receipt", title: "Comité d'audit", text: "Il examine les comptes et supervise le contrôle interne." },
    { icon: "lock", title: "Comité des risques", text: "Il suit les risques de crédit, de liquidité et de sécurité informatique." },
  ] satisfies Feature[],
};

export const annualReport = {
  id: "rapport",
  title: "Rapport annuel 2025",
  text: "Les chiffres clés de l'exercice 2025. Toutes les données sont fictives.",
  figures: [
    { value: "48 000", label: "clients particuliers et professionnels" },
    { value: "182 Mds FCFA", label: "de dépôts collectés" },
    { value: "126 Mds FCFA", label: "de crédits accordés" },
    { value: "310", label: "collaborateurs" },
  ],
  note: "Le rapport annuel complet est disponible sur demande auprès de nos agences.",
};
