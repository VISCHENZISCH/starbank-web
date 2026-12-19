import type { BankCard, Offer } from "./types";
import { compteEtoile, creditHabitat, epargneHorizon } from "./particuliers";
import { packPro } from "./professionnels";
import { site } from "./site";

export const demoBalance = "1 250 000 FCFA";

export const hero = {
  title: "Votre étoile pour avancer, ici et maintenant.",
  text: "StarBank est la banque de proximité du Bénin : comptes, cartes, crédits et banque en ligne, avec des tarifs clairs en FCFA.",
  primary: { label: "Ouvrir un compte", href: "/ouvrir-un-compte" },
  secondary: { label: "Découvrir nos offres", href: "/particuliers" },
  /** Decorative photo: put the file in public/images/hero.jpg (landscape, 2400 px wide, people on the right). */
  image: { src: "/images/hero.jpg", alt: "" },
  facts: [
    { icon: "pin", text: "5 agences, du nord au littoral" },
    { icon: "receipt", text: "Tous les tarifs publiés en FCFA" },
    { icon: "lock", text: "Virements confirmés par code" },
    { icon: "shield", text: "Opposition carte 7 j/7" },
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

export const offersSection = {
  title: "Nos offres phares",
  text: "Les offres que nos clients choisissent le plus souvent pour démarrer. Tous les frais sont détaillés sur la page Tarifs.",
  link: { label: "Voir tous les tarifs", href: "/tarifs" },
};

export const offers: Offer[] = [epargneHorizon, { ...compteEtoile, featured: true }, creditHabitat, packPro];

export const cardsSection = {
  title: "Une carte pour chaque usage",
  subtitle: "Choisissez votre carte",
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
