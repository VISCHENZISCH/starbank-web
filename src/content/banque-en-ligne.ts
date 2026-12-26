import type { Feature as FeatureBlockData } from "@/components/FeatureBlock";
import { bankCards } from "./particuliers";
import type { Feature } from "./types";

export const onlineHero = {
  image: "/images/unsplash/banniere-banque-en-ligne.webp",
  eyebrow: "Banque en ligne",
  title: "Votre banque sur votre téléphone et votre ordinateur",
  text: "Consultez vos comptes, faites vos virements et payez vos factures à toute heure. Chaque opération sensible est confirmée par un code à usage unique.",
};

export const onlineServices = {
  title: "Ce que vous pouvez faire en ligne",
  text: "Les services les plus utilisés au guichet, disponibles 24 h/24.",
  items: [
    { icon: "chart", title: "Consulter vos comptes", text: "Soldes et opérations en temps réel, relevés téléchargeables sur 24 mois." },
    { icon: "arrowUpRight", title: "Faire un virement", text: "Vers un compte StarBank ou une autre banque de la zone UEMOA." },
    { icon: "receipt", title: "Payer vos factures", text: "Eau, électricité, téléphone et frais de scolarité, sans vous déplacer." },
    { icon: "card", title: "Gérer votre carte", text: "Blocage temporaire, plafonds et paiements à l'étranger en un geste." },
    { icon: "mail", title: "Échanger avec un conseiller", text: "Une messagerie sécurisée, avec une réponse sous 48 heures ouvrées." },
    { icon: "wallet", title: "Suivre votre épargne", text: "Versements programmés et suivi des intérêts de vos livrets." },
  ] satisfies Feature[],
};

/** "Gérer votre carte": the card with its in-app switches (front-end demo, nothing is saved). */
export const cardManagement = {
  id: "carte",
  title: "Gérer votre carte",
  text: "Bloquez, débloquez et réglez votre carte depuis l'application, sans passer en agence.",
  card: bankCards[0],
  note: "Démonstration : essayez les réglages, rien n'est enregistré.",
  settings: [
    { id: "bloquer", label: "Bloquer temporairement", detail: "Carte égarée ? Bloquez-la, puis débloquez-la si vous la retrouvez.", on: false },
    { id: "sans-contact", label: "Paiement sans contact", detail: "Payez en approchant la carte du terminal.", on: true },
    { id: "etranger", label: "Paiements à l'étranger", detail: "À activer avant un voyage hors de la zone UEMOA.", on: false },
  ],
};

export const mobileApp: FeatureBlockData = {
  id: "appli",
  eyebrow: "Application mobile",
  title: "L'application StarBank",
  text: "Une application pensée pour les connexions lentes : elle reste rapide même en 3G et consomme peu de données.",
  points: [
    "Connexion par code secret à 6 chiffres ou empreinte digitale",
    "Alertes à chaque paiement par carte",
    "Mode hors ligne pour consulter votre dernier solde",
  ],
  note: "Application fictive : elle n'est publiée sur aucune boutique d'applications.",
  image: "/images/unsplash/bloc-application.webp",
};

export const loginSecurity = {
  title: "Une connexion protégée",
  text: "Votre sécurité repose sur plusieurs protections cumulées.",
  items: [
    { icon: "lock", title: "Code secret personnel", text: "Choisi par vous, jamais demandé par un conseiller, ni par téléphone, ni par e-mail." },
    { icon: "phone", title: "Code de validation par SMS", text: "Chaque nouveau bénéficiaire et chaque virement important est confirmé par un code unique." },
    { icon: "clock", title: "Déconnexion automatique", text: "Votre session se ferme après 5 minutes d'inactivité." },
    { icon: "alert", title: "Alerte de nouvel appareil", text: "Vous êtes prévenu dès qu'un appareil inconnu se connecte à votre compte." },
  ] satisfies Feature[],
};
