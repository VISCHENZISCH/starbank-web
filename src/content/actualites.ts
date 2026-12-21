import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "lancement-pack-pro-etoile",
    title: "Lancement du Pack Pro Étoile pour les entreprises",
    date: "2026-11-18",
    category: "Offre",
    excerpt: "Une offre tout-en-un pour les commerçants, artisans et PME : compte, terminal de paiement et virements de masse.",
    body: [
      "StarBank lance le Pack Pro Étoile, une offre pensée pour simplifier la gestion bancaire des professionnels.",
      "Le pack comprend un compte professionnel, un terminal de paiement et l'accès aux virements de masse pour 7 500 FCFA par mois.",
    ],
  },
  {
    slug: "alerte-faux-sms",
    title: "Alerte : vague de faux SMS au nom de StarBank",
    date: "2026-11-05",
    category: "Alerte fraude",
    excerpt: "Des SMS frauduleux invitent à « débloquer un compte » via un lien. Ne cliquez pas et ne communiquez jamais vos codes.",
    body: [
      "Des clients nous signalent des SMS frauduleux qui imitent StarBank et renvoient vers un faux site.",
      "StarBank ne vous demandera jamais votre code. En cas de doute, contactez le service client.",
    ],
  },
  {
    slug: "nouvelle-agence-bohicon",
    title: "Une nouvelle agence ouvre ses portes à Bohicon",
    date: "2026-10-21",
    category: "Agence",
    excerpt: "Notre cinquième agence accueille particuliers et professionnels, avec deux DAB accessibles 24 h/24.",
    body: [
      "StarBank poursuit son développement avec l'ouverture d'une agence à Bohicon.",
      "L'agence dispose de deux distributeurs automatiques accessibles 24 h/24.",
    ],
  },
  {
    slug: "maintenance-services-en-ligne",
    title: "Maintenance programmée des services en ligne",
    date: "2026-10-02",
    category: "Maintenance",
    excerpt: "La banque en ligne et l'application seront indisponibles dans la nuit du samedi 10 au dimanche 11 octobre, de 1 h à 5 h.",
    body: [
      "Une opération de maintenance améliorera la stabilité de nos services en ligne.",
      "Pendant l'intervention, vos cartes restent utilisables pour les paiements et les retraits aux DAB.",
    ],
  },
];

export function latestArticles(count: number): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso + "T00:00:00Z"),
  );
}
