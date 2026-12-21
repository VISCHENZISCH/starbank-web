import { bankCards } from "./particuliers";
import type { NavLink, Offer, ProductSection } from "./types";

const advisor: NavLink = { label: "Rencontrer un conseiller", href: "/contact" };

export const packPro: Offer = {
  id: "pack-pro",
  icon: "briefcase",
  title: "Pack Pro Étoile",
  text: "Compte pro, terminal de paiement et virements de masse.",
  price: "7 500 FCFA",
  priceNote: "par mois",
  cta: { label: "Ouvrir un compte pro", href: "/ouvrir-un-compte" },
};

export const professionnelsHero = {
  image: "/images/unsplash/banniere-professionnels.jpg",
  eyebrow: "Professionnels",
  title: "Les services bancaires de votre activité",
  text: "Commerçants, artisans, professions libérales et PME : un conseiller dédié vous accompagne pour vos encaissements, votre trésorerie et vos échanges avec l'étranger.",
  links: [
    { label: "Comptes pro", href: "#comptes" },
    { label: "Carte Pro", href: "#carte-pro" },
    { label: "Trésorerie", href: "#tresorerie" },
    { label: "Virements de masse", href: "#virements" },
    { label: "International", href: "#international" },
  ] satisfies NavLink[],
};

export const professionnelsSections: ProductSection[] = [
  {
    id: "comptes",
    title: "Comptes professionnels",
    text: "Séparez vos finances personnelles et professionnelles dès le premier jour.",
    offers: [
      packPro,
      {
        id: "compte-pro",
        icon: "wallet",
        title: "Compte Pro",
        text: "Compte courant, Carte Pro et banque en ligne multi-utilisateurs.",
        price: "4 000 FCFA",
        priceNote: "par mois",
        cta: { label: "Ouvrir un compte pro", href: "/ouvrir-un-compte" },
      },
      {
        id: "terminal",
        icon: "card",
        title: "Terminal de paiement",
        text: "Encaissez les cartes en boutique, avec un versement sur votre compte en 24 heures.",
        price: "1,2 %",
        priceNote: "par transaction",
        cta: advisor,
      },
    ],
  },
  {
    id: "tresorerie",
    title: "Crédit de trésorerie",
    text: "Faites face aux décalages entre vos dépenses et vos encaissements.",
    offers: [
      {
        id: "facilite-caisse",
        icon: "clock",
        title: "Facilité de caisse",
        text: "Un découvert court pour couvrir les fins de mois, sans démarche à chaque utilisation.",
        price: "15 jours",
        priceNote: "d'utilisation par mois",
        cta: advisor,
      },
      {
        id: "decouvert",
        icon: "chart",
        title: "Découvert autorisé",
        text: "Une réserve de trésorerie fixée selon votre chiffre d'affaires.",
        price: "12 mois",
        priceNote: "renouvelables",
        cta: advisor,
      },
      {
        id: "credit-equipement",
        icon: "briefcase",
        title: "Crédit équipement",
        text: "Financez vos machines, véhicules ou aménagements de local.",
        price: "7 ans",
        priceNote: "de durée maximale",
        cta: advisor,
      },
    ],
  },
  {
    id: "virements",
    title: "Virements de masse",
    text: "Payez salaires et fournisseurs en un seul envoi, avec une validation à deux personnes.",
    offers: [
      {
        id: "virements-salaires",
        icon: "user",
        title: "Paiement des salaires",
        text: "Importez un fichier et payez toute votre équipe à la date choisie.",
        price: "150 FCFA",
        priceNote: "par bénéficiaire",
        cta: advisor,
      },
      {
        id: "virements-fournisseurs",
        icon: "receipt",
        title: "Règlement fournisseurs",
        text: "Préparez vos paiements à l'avance et suivez leur exécution en ligne.",
        price: "250 FCFA",
        priceNote: "par virement",
        cta: advisor,
      },
    ],
  },
  {
    id: "international",
    title: "Commerce international",
    text: "Sécurisez vos importations et exportations dans la zone UEMOA et au-delà.",
    offers: [
      {
        id: "credit-documentaire",
        icon: "shield",
        title: "Crédit documentaire",
        text: "Votre fournisseur est payé uniquement sur présentation des documents prévus.",
        price: "0,5 %",
        priceNote: "du montant, minimum 50 000 FCFA",
        cta: advisor,
      },
      {
        id: "change",
        icon: "arrowUpRight",
        title: "Virements et change",
        text: "Envoyez et recevez des fonds en euros ou en dollars au cours du jour.",
        price: "0,3 %",
        priceNote: "de commission de change",
        cta: advisor,
      },
    ],
  },
];

/** Carte Pro block: the same card stack as on Particuliers, with the professional card only. */
export const proCardsBlock = {
  id: "carte-pro",
  title: "Carte Pro",
  text: "Une carte au nom de votre entreprise pour régler vos achats et retirer des espèces, avec des plafonds adaptés à votre activité.",
  cta: { label: "Demander une Carte Pro", href: "/ouvrir-un-compte" } satisfies NavLink,
  cards: bankCards.filter((c) => c.id === "pro"),
};
