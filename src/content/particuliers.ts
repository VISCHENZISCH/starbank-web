import type { NavLink, Offer, ProductSection } from "./types";

const open: NavLink = { label: "Ouvrir ce compte", href: "/ouvrir-un-compte" };
const advisor: NavLink = { label: "Prendre rendez-vous", href: "/contact" };

export const compteEtoile: Offer = {
  id: "compte-etoile",
  icon: "wallet",
  title: "Compte Étoile",
  text: "Compte courant, Carte Étoile, application mobile et alertes SMS réunis dans une seule offre.",
  price: "1 500 FCFA",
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
  eyebrow: "Particuliers",
  title: "Une banque simple pour chaque étape de votre vie",
  text: "Comptes, épargne, cartes, crédits et assurance. Des offres claires, des tarifs publiés en FCFA et un conseiller dans chacune de nos agences.",
  links: [
    { label: "Comptes", href: "#comptes" },
    { label: "Épargne", href: "#epargne" },
    { label: "Cartes", href: "#cartes" },
    { label: "Crédits", href: "#credits" },
    { label: "Assurance", href: "#assurance" },
  ] satisfies NavLink[],
};

export const particuliersSections: ProductSection[] = [
  {
    id: "comptes",
    title: "Comptes courants",
    text: "Gérez votre argent au quotidien, en agence comme sur votre téléphone.",
    offers: [
      { ...compteEtoile, featured: true },
      {
        id: "compte-jeune",
        icon: "user",
        title: "Compte Jeune",
        text: "Pour les 18 à 25 ans : carte, application et virements sans frais de tenue de compte.",
        price: "0 FCFA",
        priceNote: "de tenue de compte jusqu'à 25 ans",
        cta: open,
      },
      {
        id: "compte-essentiel",
        icon: "receipt",
        title: "Compte Essentiel",
        text: "Les services de base pour recevoir un salaire et payer vos factures.",
        price: "750 FCFA",
        priceNote: "par mois",
        cta: open,
      },
    ],
  },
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
        text: "Une épargne disponible à tout moment, dès 10 000 FCFA.",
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
        text: "Équipement, véhicule, études : un prêt personnel de 200 000 à 10 000 000 FCFA.",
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
  {
    id: "assurance",
    title: "Assurance",
    text: "Protégez votre famille et vos remboursements de crédit.",
    offers: [
      {
        id: "prevoyance",
        icon: "shield",
        title: "Prévoyance Famille",
        text: "Un capital versé à vos proches en cas de décès ou d'invalidité.",
        price: "2 000 FCFA",
        priceNote: "par mois, dès",
        cta: advisor,
      },
      {
        id: "assurance-emprunteur",
        icon: "home",
        title: "Assurance emprunteur",
        text: "Vos mensualités de crédit sont prises en charge en cas d'incapacité de travail.",
        price: "0,30 %",
        priceNote: "du capital emprunté par an",
        cta: advisor,
      },
      {
        id: "assurance-moyens",
        icon: "card",
        title: "Assurance Moyens de paiement",
        text: "Remboursement des opérations frauduleuses après perte ou vol de votre carte.",
        price: "1 000 FCFA",
        priceNote: "par mois",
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
