import type { Service } from "@/components/ServiceRow";
import { compteEtoile, epargneHorizon } from "./particuliers";
import { packPro } from "./professionnels";
import { site } from "./site";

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
      image: "/images/unsplash/hero-particuliers.webp",
    },
    {
      title: "StarBank ne vous demandera jamais votre code.",
      text: "Ni par téléphone, ni par SMS, ni par e‑mail. Apprenez à repérer les tentatives de fraude.",
      cta: { label: "Se protéger de la fraude", href: "/securite" },
      image: "/images/unsplash/hero-securite.webp",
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
  cta: { label: "Que faire en cas de fraude", href: "#signalement" },
  hotline: { label: "Service client et opposition", value: site.phone, href: site.phoneHref },
  sms: {
    title: "Message suspect",
    sender: "Numéro masqué",
    time: "09:41",
    messages: [
      {
        text: "StarBank : votre compte sera suspendu aujourd'hui. Confirmez votre code secret ici :",
        link: "starbank-verif.example/code",
        clue: "Ton urgent et lien à suivre",
      },
      { text: "Répondez avec le code reçu par SMS pour éviter le blocage.", clue: "Demande de code" },
    ],
    stamp: "Arnaque",
    stampNote: "Ne répondez pas",
  },
};

export const homeServices: Service[] = [
  {
    id: "comptes",
    lead: "Tout ce qu'il faut au quotidien, pour un seul prix.",
    leadLink: { label: "Ouvrir un compte", href: "/ouvrir-un-compte" },
    title: compteEtoile.title,
    text: compteEtoile.text,
    figure: { value: compteEtoile.price, label: compteEtoile.priceNote },
    cta: { label: "Découvrir nos comptes", href: "/particuliers#comptes" },
    image: "/images/unsplash/bloc-comptes.webp",
    focus: "50% 0%",
  },
  {
    id: "cartes",
    lead: "Bloquez et débloquez votre carte à tout moment.",
    leadLink: { label: "Voir les tarifs", href: "/tarifs" },
    title: "Une carte pour chaque usage",
    text: "Carte Étoile pour le quotidien, Premium pour voyager, Pro pour votre activité.",
    figure: { value: "Dès 5 000 FCFA", label: "par an, Carte Étoile" },
    cta: { label: "Comparer les cartes", href: "/particuliers#cartes" },
  },
  {
    id: "epargne",
    lead: "Avancez vers vos projets, un versement après l'autre.",
    leadLink: { label: "Parler à un conseiller", href: "/contact" },
    title: epargneHorizon.title,
    text: `${epargneHorizon.text} Vous ajustez ou suspendez vos versements quand vous le souhaitez.`,
    figure: { value: epargneHorizon.price, label: epargneHorizon.priceNote },
    cta: { label: "Découvrir l'épargne", href: "/particuliers#epargne" },
    image: "/images/unsplash/bloc-epargne.webp",
    focus: "50% 45%",
  },
  {
    id: "banque-en-ligne",
    lead: "Vos comptes avec vous, où que vous soyez.",
    leadLink: { label: "Se protéger de la fraude", href: "/securite" },
    title: "Votre banque, à toute heure",
    text: "Consultez vos comptes, faites vos virements et payez vos factures d'eau et d'électricité depuis votre téléphone. Chaque opération sensible est confirmée par un code à usage unique.",
    cta: { label: "Découvrir la banque en ligne", href: "/banque-en-ligne" },
    image: "/images/unsplash/bloc-en-ligne.webp",
    focus: "50% 25%",
  },
  {
    id: "professionnels",
    lead: "Une banque qui suit le rythme de votre commerce.",
    leadLink: { label: "Trouver une agence", href: "/agences" },
    title: packPro.title,
    text: `${packPro.text} Pour les commerçants, artisans et PME.`,
    figure: { value: packPro.price, label: packPro.priceNote },
    cta: { label: "Découvrir l'offre pro", href: "/professionnels" },
    image: "/images/unsplash/bloc-pro.webp",
    focus: "50% 25%",
  },
];

export const helpSection = {
  title: "Comment pouvons-nous vous aider ?",
  text: "Appelez le service client, ou écrivez-nous : nous répondons à chaque message sous 48 heures ouvrées.",
  hours: site.hours,
  form: {
    subjects: ["Ouvrir un compte", "Choisir une carte", "Épargne", "Crédit", "Solutions professionnelles", "Autre demande"],
    consent: { before: "J'accepte la ", label: "politique de confidentialité", href: "/mentions-legales#confidentialite" },
    submit: "Envoyer le message",
    action: "/api/contact",
    notSent: {
      title: "Votre message n'a pas été envoyé",
      text: `Ce formulaire n'envoie pas encore de message : aucune donnée n'a été transmise. Écrivez-nous à ${site.email} ou appelez le ${site.phone}.`,
      action: { label: "Nous écrire par e-mail", href: site.emailHref },
    },
  },
};

export const quickLinks = {
  title: "Accès rapides",
  links: [
    { label: "Banque en ligne et application", href: "/banque-en-ligne" },
    { label: "Choisir sa carte", href: "/particuliers#cartes" },
    { label: "Se protéger de la fraude", href: "/securite" },
    { label: "Agences", href: "/agences" },
    { label: "Tarifs en FCFA", href: "/tarifs" },
  ],
};

export const newsSection = {
  title: "Actualités",
  link: { label: "Toutes les actualités", href: "/actualites" },
};
