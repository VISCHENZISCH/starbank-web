import type { Feature as FeatureBlockData } from "@/components/FeatureBlock";
import { bankCards } from "./particuliers";
import type { Feature } from "./types";

export const onlineHero = {
  image: "/images/unsplash/banniere-banque-en-ligne.webp",
  eyebrow: "Banque en ligne",
  title: "Votre banque sur votre téléphone et votre ordinateur",
  text: "Consultez vos comptes et vos opérations à toute heure. Chaque connexion est confirmée par un code à usage unique.",
};

export const onlineServices = {
  title: "Ce que vous pouvez faire en ligne",
  text: "La consultation est ouverte. Les autres services arrivent.",
  items: [
    { icon: "chart", title: "Consulter vos comptes", text: "Le solde de chaque compte et la liste de vos opérations." },
    { icon: "arrowUpRight", title: "Faire un virement", text: "Vers un compte StarBank ou une autre banque de la zone UEMOA.", soon: true },
    { icon: "receipt", title: "Payer vos factures", text: "Eau, électricité, téléphone et frais de scolarité, sans vous déplacer.", soon: true },
    { icon: "card", title: "Gérer votre carte", text: "Blocage temporaire, plafonds et paiements à l'étranger en un geste.", soon: true },
    { icon: "mail", title: "Échanger avec un conseiller", text: "Une messagerie sécurisée, avec une réponse sous 48 heures ouvrées.", soon: true },
    { icon: "wallet", title: "Suivre votre épargne", text: "Versements programmés et suivi des intérêts de vos livrets.", soon: true },
  ] satisfies Feature[],
};

export const cardManagement = {
  id: "carte",
  title: "Gérer votre carte",
  text: "Bientôt disponible. En attendant, essayez les réglages sur cette carte de démonstration.",
  card: bankCards[0],
  settings: [
    { id: "bloquer", label: "Bloquer temporairement", detail: "Carte égarée ? Bloquez-la, puis débloquez-la si vous la retrouvez.", on: false },
    { id: "sans-contact", label: "Paiement sans contact", detail: "Payez en approchant la carte du terminal.", on: true },
    { id: "etranger", label: "Paiements à l'étranger", detail: "À activer avant un voyage hors de la zone UEMOA.", on: false },
  ],
};

export const mobileApp: FeatureBlockData = {
  id: "appli",
  eyebrow: "Bientôt disponible",
  title: "L'application StarBank",
  text: "Une application en préparation, pensée pour les connexions lentes : rapide même en 3G, elle consommera peu de données.",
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
    { icon: "lock", title: "Mot de passe personnel", text: "Choisi par vous, jamais demandé par un conseiller, ni par téléphone, ni par e-mail." },
    { icon: "phone", title: "Code à usage unique", text: "Votre application d'authentification donne un nouveau code à chaque connexion." },
    { icon: "clock", title: "Déconnexion automatique", text: "Votre session se ferme après 5 minutes d'inactivité." },
    { icon: "alert", title: "Blocage après 5 essais", text: "Après 5 mots de passe incorrects, l'accès est bloqué pendant 15 minutes." },
  ] satisfies Feature[],
};
