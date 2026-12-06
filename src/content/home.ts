import type { BankCard, NavLink, Offer } from "./types";
import { compteEtoile, creditHabitat, epargneHorizon } from "./particuliers";
import { packPro } from "./professionnels";
import { site } from "./site";

export const demoBalance = "1 250 000 FCFA";

export const heroSlides: { eyebrow: string; title: string; text: string; primary: NavLink; visual: "account" | "offer" | "terminal" | "security" }[] = [
  {
    eyebrow: "Banque de proximité au Bénin",
    title: "Votre étoile pour avancer, ici et maintenant.",
    text: "Comptes, cartes, crédits et banque en ligne, avec des tarifs clairs en FCFA.",
    primary: { label: "Ouvrir un compte", href: "/ouvrir-un-compte" },
    visual: "account",
  },
  {
    eyebrow: "Compte Étoile",
    title: "Tout votre quotidien pour 1 500 FCFA par mois.",
    text: "Compte courant, Carte Étoile, application mobile et alertes SMS réunis dans une seule offre.",
    primary: { label: "Découvrir l'offre", href: "/particuliers#comptes" },
    visual: "offer",
  },
  {
    eyebrow: "Professionnels",
    title: "Le Pack Pro Étoile pour faire grandir votre activité.",
    text: "Compte pro, terminal de paiement et virements de masse pour 7 500 FCFA par mois.",
    primary: { label: "Voir le Pack Pro", href: "/professionnels#comptes" },
    visual: "terminal",
  },
  {
    eyebrow: "Sécurité",
    title: "StarBank ne vous demandera jamais votre code.",
    text: "Ni par téléphone, ni par SMS, ni par e-mail. En cas de doute, raccrochez et appelez votre agence.",
    primary: { label: "Reconnaître une fraude", href: "/securite" },
    visual: "security",
  },
];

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

export const offersSection = {
  title: "Nos offres phares",
  text: "Les offres que nos clients choisissent le plus souvent pour démarrer. Tous les frais sont détaillés sur la page Tarifs.",
  link: { label: "Voir tous les tarifs", href: "/tarifs" },
};

export const offers: Offer[] = [epargneHorizon, { ...compteEtoile, featured: true }, creditHabitat, packPro];

export const cardsSection = {
  title: "Une carte pour chaque usage",
  text: "Comparez les plafonds et la cotisation, puis demandez votre carte en agence. Vous pouvez la bloquer à tout moment depuis l'application.",
  cta: { label: "Comparer les cartes", href: "/particuliers#cartes" },
};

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

export const onlineSection = {
  title: "Votre banque, à toute heure",
  paragraphs: [
    "Consultez vos comptes, faites vos virements et payez vos factures d'eau et d'électricité depuis votre téléphone ou votre ordinateur.",
    "Chaque opération sensible est confirmée par un code à usage unique envoyé sur votre téléphone.",
  ],
  question: { label: "Une question ? Contactez-nous", href: "/contact" },
  chart: {
    balanceLabel: "Solde du compte",
    balance: demoBalance,
    trend: "+4,2 % ce mois-ci",
    incoming: { label: "Virement reçu", value: "150 000 FCFA" },
    bill: { label: "Facture d'électricité payée", value: "18 500 FCFA" },
    months: ["Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
  },
};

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
  },
};

export const newsSection = {
  title: "Actualités",
  link: { label: "Toutes les actualités", href: "/actualites" },
};
