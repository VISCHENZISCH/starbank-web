import type { AccountComparison, BankCard, NavLink, Offer, ProductSection } from "./types";

const open: NavLink = { label: "Ouvrir ce compte", href: "/ouvrir-un-compte" };
const advisor: NavLink = { label: "Prendre rendez-vous", href: "/contact" };

export const compteEtoile: Offer = {
  id: "compte-etoile",
  icon: "wallet",
  title: "Compte Étoile",
  text: "Compte courant, Carte Étoile, application mobile et alertes SMS réunis dans une seule offre.",
  price: "1 500 FCFA",
  priceNote: "par mois, tout compris",
  cta: { label: "Ouvrir un Compte Étoile", href: "/ouvrir-un-compte" },
};

export const epargneHorizon: Offer = {
  id: "epargne-horizon",
  icon: "savings",
  title: "Épargne Horizon",
  text: "Mettez de côté à votre rythme avec des versements programmés.",
  price: "3,5 %",
  priceNote: "taux annuel brut indicatif",
  cta: { label: "Ouvrir une épargne", href: "/ouvrir-un-compte" },
};

export const creditHabitat: Offer = {
  id: "credit-habitat",
  icon: "home",
  title: "Crédit Habitat",
  text: "Achat, construction ou rénovation de votre logement.",
  price: "20 ans",
  priceNote: "de durée maximale",
  cta: { label: "Demander une simulation", href: "/contact" },
};

export const particuliersHero = {
  image: "/images/unsplash/banniere-particuliers.webp",
  eyebrow: "Particuliers",
  title: "Une banque simple pour chaque étape de votre vie",
  text: "Comptes, épargne, cartes et crédits. Des offres claires, des tarifs publiés en FCFA et un conseiller dans chacune de nos agences.",
  links: [
    { label: "Comptes", href: "#comptes" },
    { label: "Épargne", href: "#epargne" },
    { label: "Cartes", href: "#cartes" },
    { label: "Crédits", href: "#credits" },
  ] satisfies NavLink[],
};

/** Fees and options: same figures as the price list (content/tarifs.ts). */
export const accountComparison: AccountComparison = {
  id: "comptes",
  title: "Comptes courants",
  text: "Trois comptes, un prix clair pour chacun. Comparez et choisissez celui qui vous convient.",
  rows: ["Pour qui", "Carte Étoile", "Alertes SMS"],
  accounts: [
    { offer: compteEtoile, values: ["Pour tout avoir dans une seule offre, application mobile incluse", "Comprise", "Comprises"] },
    {
      offer: {
        id: "compte-jeune",
        icon: "user",
        title: "Compte Jeune",
        text: "Pour les 18 à 25 ans : application et virements en ligne, sans frais de tenue de compte.",
        price: "0 FCFA",
        priceNote: "de tenue de compte",
        cta: open,
      },
      values: ["Pour les 18 à 25 ans", "5 000 FCFA par an", "300 FCFA par mois"],
    },
    {
      offer: {
        id: "compte-essentiel",
        icon: "receipt",
        title: "Compte Essentiel",
        text: "Les services de base pour recevoir un salaire et payer vos factures.",
        price: "750 FCFA",
        priceNote: "par mois",
        cta: open,
      },
      values: ["Pour recevoir un salaire et payer vos factures", "5 000 FCFA par an", "300 FCFA par mois"],
    },
  ],
};

export const particuliersSections: ProductSection[] = [
  {
    id: "epargne",
    title: "Épargne",
    text: "Préparez vos projets et constituez une réserve disponible.",
    offers: [
      epargneHorizon,
      {
        id: "plan-logement",
        icon: "home",
        title: "Plan Épargne Logement",
        text: "Épargnez pendant quatre ans minimum et accédez à un taux préférentiel pour votre crédit.",
        price: "2,75 %",
        priceNote: "taux annuel brut indicatif",
        cta: advisor,
      },
      {
        id: "livret-etoile",
        icon: "savings",
        title: "Livret Étoile",
        text: "Une épargne disponible à tout moment, dès 10 000 FCFA.",
        price: "2,5 %",
        priceNote: "taux annuel brut indicatif",
        cta: { label: "Ouvrir un livret", href: "/ouvrir-un-compte" },
      },
    ],
  },
  {
    id: "credits",
    title: "Crédits",
    text: "Financez votre logement ou vos projets avec une mensualité adaptée à vos revenus.",
    offers: [
      creditHabitat,
      {
        id: "credit-conso",
        icon: "wallet",
        title: "Crédit Projet",
        text: "Équipement, véhicule, études : un prêt personnel de 200 000 à 10 000 000 FCFA.",
        price: "60 mois",
        priceNote: "de durée maximale",
        cta: { label: "Demander une simulation", href: "/contact" },
      },
      {
        id: "credit-scolaire",
        icon: "briefcase",
        title: "Prêt Rentrée",
        text: "Frais de scolarité et fournitures, remboursés en dix mois.",
        price: "10 mois",
        priceNote: "de durée de remboursement",
        cta: advisor,
      },
    ],
  },
];

export const cardsBlock = {
  id: "cartes",
  title: "Cartes bancaires",
  text: "Comparez les plafonds et la cotisation. Vous pouvez bloquer votre carte à tout moment depuis l'application.",
  cta: { label: "Demander une carte", href: "/ouvrir-un-compte" } satisfies NavLink,
};

export const bankCards: BankCard[] = [
  {
    id: "etoile",
    name: "Carte Étoile",
    tone: "white",
    annualFee: "5 000 FCFA",
    withdrawal: "300 000 FCFA",
    payment: "500 000 FCFA",
    pitch: "Pour les retraits et paiements du quotidien.",
  },
  {
    id: "premium",
    name: "Carte Étoile Premium",
    tone: "deep",
    annualFee: "25 000 FCFA",
    withdrawal: "1 000 000 FCFA",
    payment: "2 500 000 FCFA",
    pitch: "Plafonds relevés, pour voyager et régler de gros achats.",
  },
  {
    id: "pro",
    name: "Carte Pro",
    tone: "blue",
    annualFee: "15 000 FCFA",
    withdrawal: "750 000 FCFA",
    payment: "3 000 000 FCFA",
    pitch: "Pour séparer les dépenses de votre entreprise.",
  },
];
