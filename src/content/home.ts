import type { Feature } from "@/components/FeatureBlock";
import type { BankCard } from "./types";
import { compteEtoile, epargneHorizon } from "./particuliers";
import { packPro } from "./professionnels";
import { site } from "./site";

export const demoBalance = "1 250 000 FCFA";

/**
 * Home hero: full-width photo carousel. Images are placeholders from Unsplash (public/images/unsplash/),
 * landscape ~2400×1200, subject on the right: the left side darkens for the text.
 */
export const hero = {
  slides: [
    {
      title: "Votre étoile pour avancer, ici et maintenant.",
      text: "StarBank est la banque de proximité du Bénin : comptes, cartes, crédits et banque en ligne, avec des tarifs clairs en FCFA.",
      cta: { label: "Ouvrir un compte", href: "/ouvrir-un-compte" },
      image: "/images/hero.jpg",
    },
    {
      title: "Un compte pour chaque étape de votre vie.",
      text: "Compte Jeune, Compte Étoile, épargne et crédit : trouvez l'offre qui vous ressemble.",
      cta: { label: "Découvrir nos offres", href: "/particuliers" },
      image: "/images/unsplash/hero-particuliers.jpg",
    },
    {
      title: "StarBank ne vous demandera jamais votre code.",
      text: "Ni par téléphone, ni par SMS, ni par e-mail. Apprenez à repérer les tentatives de fraude.",
      cta: { label: "Se protéger de la fraude", href: "/securite" },
      image: "/images/unsplash/hero-securite.jpg",
    },
  ],
} as const;

export const segmentsSection = {
  title: "Une banque pour chacun",
  slides: [
    {
      audience: "Étudiants et jeunes actifs",
      title: "Compte Jeune",
      text: "Pour les 18 à 25 ans : carte, application et virements sans frais de tenue de compte.",
      cta: { label: "Découvrir le Compte Jeune", href: "/particuliers#comptes" },
      visual: "phone",
    },
    {
      audience: "Particuliers",
      title: "Compte Étoile",
      text: "Compte courant, Carte Étoile, application mobile et alertes SMS réunis pour 1 500 FCFA par mois.",
      cta: { label: "Découvrir l'offre", href: "/particuliers#comptes" },
      visual: "offer",
    },
    {
      audience: "Professionnels",
      title: "Pack Pro Étoile",
      text: "Compte pro, terminal de paiement et virements de masse pour 7 500 FCFA par mois.",
      cta: { label: "Voir le Pack Pro", href: "/professionnels#comptes" },
      visual: "terminal",
    },
  ],
} as const;

export const fraudAlert = {
  title: "StarBank ne vous demandera jamais votre code.",
  text: "Les fraudeurs se font passer pour votre banque par téléphone, SMS ou e-mail. Un message qui vous presse d'agir est déjà un signal d'alerte.",
  rules: [
    { title: "Jamais votre code secret", detail: "Ni au téléphone, ni par SMS, ni par e-mail." },
    { title: "Jamais les codes reçus par SMS", detail: "Ils servent à valider vos opérations : gardez-les pour vous." },
    { title: "Jamais de lien pour « débloquer » un compte", detail: "Tapez toujours vous-même l'adresse de la banque." },
  ],
  cta: { label: "Reconnaître une fraude", href: "/securite" },
  hotline: { label: "Opposition et signalement, 7 j/7", value: site.fraudPhone, href: site.fraudPhoneHref },
  sms: {
    sender: "Numéro masqué",
    time: "09:41",
    messages: [
      "StarBank : votre compte sera suspendu aujourd'hui. Confirmez votre code secret ici :",
      "Répondez avec le code reçu par SMS pour éviter le blocage.",
    ],
    link: "starbank-verif.example/code",
    stamp: "Arnaque",
    stampNote: "Ne répondez pas",
  },
};

/**
 * Home page body: one block per offer, all in the same image + panel layout (side alternates).
 * Photos are Unsplash placeholders in public/images/unsplash/ (landscape ~1400×1000).
 */
export const homeFeatures: Feature[] = [
  {
    id: "comptes",
    eyebrow: "Comptes",
    title: compteEtoile.title,
    text: `${compteEtoile.text} Un seul prix, sans frais cachés.`,
    figure: { value: compteEtoile.price, label: compteEtoile.priceNote },
    cta: { label: "Découvrir nos comptes", href: "/particuliers#comptes" },
    image: "/images/unsplash/bloc-comptes.jpg",
  },
  {
    id: "epargne",
    eyebrow: "Épargne",
    title: epargneHorizon.title,
    text: `${epargneHorizon.text} Vous gardez la main sur votre argent à tout moment.`,
    figure: { value: epargneHorizon.price, label: epargneHorizon.priceNote },
    cta: { label: "Découvrir l'épargne", href: "/particuliers#epargne" },
    image: "/images/unsplash/bloc-epargne.jpg",
  },
  {
    id: "banque-en-ligne",
    eyebrow: "Banque en ligne",
    title: "Votre banque, à toute heure",
    text: "Consultez vos comptes, faites vos virements et payez vos factures d'eau et d'électricité depuis votre téléphone. Chaque opération sensible est confirmée par un code à usage unique.",
    cta: { label: "Découvrir la banque en ligne", href: "/banque-en-ligne" },
    image: "/images/unsplash/bloc-en-ligne.jpg",
  },
  {
    id: "professionnels",
    eyebrow: "Professionnels",
    title: packPro.title,
    text: `${packPro.text} Pour les commerçants, artisans et PME.`,
    figure: { value: packPro.price, label: packPro.priceNote },
    cta: { label: "Découvrir l'offre pro", href: "/professionnels" },
    image: "/images/unsplash/bloc-pro.jpg",
  },
];

export const bankCards: BankCard[] = [
  {
    id: "etoile",
    name: "Carte Étoile",
    tone: "white",
    annualFee: "5 000 FCFA",
    withdrawal: "300 000 FCFA",
    payment: "500 000 FCFA",
    pitch: "Pour les retraits et paiements du quotidien au Bénin.",
  },
  {
    id: "premium",
    name: "Carte Étoile Premium",
    tone: "deep",
    annualFee: "25 000 FCFA",
    withdrawal: "1 000 000 FCFA",
    payment: "2 500 000 FCFA",
    pitch: "Plafonds relevés et paiements à l'étranger.",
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

export const agenciesSection = {
  title: "Cinq agences, une même constellation",
  text: "Du nord au littoral, nos conseillers vous reçoivent avec ou sans rendez-vous.",
  link: { label: "Horaires et carte des agences", href: "/agences" },
};

export const helpSection = {
  title: "Comment pouvons-nous vous aider ?",
  text: "Laissez-nous un message, un conseiller vous répond sous 48 heures ouvrées.",
  channels: [
    { icon: "phone", label: "Service client", value: site.phone, href: site.phoneHref },
    { icon: "shield", label: "Opposition carte, 7 j/7", value: site.fraudPhone, href: site.fraudPhoneHref },
  ] as const,
  hours: site.hours,
  form: {
    subjects: ["Ouvrir un compte", "Choisir une carte", "Épargne", "Crédit", "Solutions professionnelles", "Autre demande"],
    consent: { before: "J'accepte la ", label: "politique de confidentialité", href: "/mentions-legales#confidentialite" },
    submit: "Envoyer le message",
    action: "/api/contact",
    notSent: {
      title: "Votre message n'a pas été envoyé",
      text: "L'envoi en ligne n'est pas encore disponible sur ce site de démonstration : aucune donnée n'a été transmise. Appelez le service client ou rendez-vous dans l'une de nos agences.",
      action: { label: "Trouver une agence", href: "/agences" },
    },
  },
};

export const newsSection = {
  title: "Actualités",
  link: { label: "Toutes les actualités", href: "/actualites" },
};
