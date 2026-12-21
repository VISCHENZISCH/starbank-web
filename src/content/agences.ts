import type { Agency, Feature } from "./types";

export const agencies: Agency[] = [
  {
    slug: "parakou",
    city: "Parakou",
    address: "Avenue des Écoles, quartier Albarika",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 3,
    map: { x: 243, y: 235.3, label: { text: "Parakou", x: 251, y: 248 } },
  },
  {
    slug: "bohicon",
    city: "Bohicon",
    address: "Route de Zagnanado, face au marché",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 2,
    map: { x: 203, y: 390.8, label: { text: "Bohicon", x: 112, y: 372, from: [203, 390.8] } },
  },
  {
    slug: "abomey-calavi",
    city: "Abomey-Calavi",
    address: "Carrefour Kpota, rue de l'Université",
    hours: "Du lundi au samedi, de 8 h à 17 h",
    atms: 3,
    map: { x: 223.5, y: 443.3, label: { text: "Abomey-Calavi", x: 112, y: 472, from: [223.5, 443.3] } },
  },
  {
    slug: "cotonou",
    city: "Cotonou",
    address: "Boulevard de la Marina, immeuble Étoile",
    hours: "Du lundi au samedi, de 8 h à 18 h",
    atms: 4,
    map: { x: 228, y: 449.3, label: { text: "Cotonou", x: 340, y: 462, from: [228, 449.3] } },
  },
  {
    slug: "porto-novo",
    city: "Porto-Novo",
    address: "Place Jean Bayol, rue des Palmiers",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 2,
    map: { x: 242.9, y: 439.8, label: { text: "Porto-Novo", x: 340, y: 438, from: [242.9, 439.8] } },
  },
];

export const totalAtms = agencies.reduce((n, a) => n + a.atms, 0);

export const agenciesHero = {
  image: "/images/unsplash/banniere-agences.jpg",
  eyebrow: "Agences et DAB",
  title: "Cinq agences pour vous recevoir",
  text: `Cotonou, Porto-Novo, Abomey-Calavi, Bohicon et Parakou : nos conseillers vous accueillent avec ou sans rendez-vous. ${totalAtms} distributeurs sont accessibles 24 h/24.`,
};

export const agencyServices = {
  title: "Dans chaque agence",
  items: [
    { icon: "user", title: "Un conseiller dédié", text: "Pour ouvrir un compte, demander un crédit ou faire le point sur votre épargne." },
    { icon: "card", title: "Des DAB 24 h/24", text: "Retraits gratuits avec votre carte StarBank, dépôts d'espèces dans les agences de Cotonou et Parakou." },
    { icon: "briefcase", title: "Un espace professionnels", text: "Remise de chèques et d'espèces sans attente pour les titulaires d'un compte pro." },
  ],
} satisfies { title: string; items: Feature[] };
