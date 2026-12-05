import type { Agency } from "./types";

export const agencies: Agency[] = [
  {
    slug: "parakou",
    city: "Parakou",
    address: "Avenue des Écoles, quartier Albarika",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 3,
    map: { x: 213, y: 231 },
  },
  {
    slug: "bohicon",
    city: "Bohicon",
    address: "Route de Zagnanado, face au marché",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 2,
    map: { x: 140, y: 372 },
  },
  {
    slug: "abomey-calavi",
    city: "Abomey-Calavi",
    address: "Carrefour Kpota, rue de l'Université",
    hours: "Du lundi au samedi, de 8 h à 17 h",
    atms: 3,
    map: { x: 158, y: 418 },
  },
  {
    slug: "cotonou",
    city: "Cotonou",
    address: "Boulevard de la Marina, immeuble Étoile",
    hours: "Du lundi au samedi, de 8 h à 18 h",
    atms: 4,
    map: { x: 192, y: 440 },
  },
  {
    slug: "porto-novo",
    city: "Porto-Novo",
    address: "Place Jean Bayol, rue des Palmiers",
    hours: "Du lundi au vendredi, de 8 h à 17 h",
    atms: 2,
    map: { x: 222, y: 416 },
  },
];

export const totalAtms = agencies.reduce((n, a) => n + a.atms, 0);
