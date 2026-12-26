import type { FlagCode } from "@/components/Flag";
import type { MainNavItem, NavLink } from "./types";

export const site = {
  name: "StarBank",
  tagline: "Votre étoile pour avancer",
  phone: "+229 01 99 84 15 19",
  phoneHref: "tel:+2290199841519",
  email: "vischenzisch@gmail.com",
  emailHref: "mailto:vischenzisch@gmail.com",
  hours: "Du lundi au vendredi de 8 h à 18 h, le samedi de 9 h à 13 h",
  copyrightYear: 2026,
  fictionNotice: "StarBank est une banque fictive conçue pour le laboratoire Star Lab",
  approvalNotice: "Agrément bancaire fictif n° BJ-FICTIF-0000. Aucune autorité de contrôle réelle n'est concernée.",
};

export const openAccount: NavLink = { label: "Ouvrir un compte", href: "/ouvrir-un-compte" };

/**
 * Country selector (top bar). Only Bénin has a site; the other UEMOA countries are listed as upcoming.
 * Edit this list to change the countries shown.
 */
export const countries: { code: FlagCode; name: string; current?: boolean }[] = [
  { code: "bj", name: "Bénin", current: true },
  { code: "bf", name: "Burkina Faso" },
  { code: "ci", name: "Côte d'Ivoire" },
  { code: "gw", name: "Guinée-Bissau" },
  { code: "ml", name: "Mali" },
  { code: "ne", name: "Niger" },
  { code: "sn", name: "Sénégal" },
  { code: "tg", name: "Togo" },
];

export const utilityLinks: NavLink[] = [
  { label: "Actualités", href: "/actualites" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Agences", href: "/agences" },
  { label: "Sécurité", href: "/securite" },
  { label: "Tarifs", href: "/tarifs" },
];

export const mainNav: MainNavItem[] = [
  {
    label: "Particuliers",
    href: "/particuliers",
    menu: {
      links: [
        { icon: "wallet", label: "Comptes courants", href: "/particuliers#comptes", description: "Compte Étoile, Compte Jeune, Compte Essentiel" },
        { icon: "savings", label: "Épargne", href: "/particuliers#epargne", description: "Épargne Horizon, Plan Épargne Logement, Livret Étoile" },
        { icon: "card", label: "Cartes", href: "/particuliers#cartes", description: "Carte Étoile, Carte Étoile Premium" },
        { icon: "home", label: "Crédit immobilier", href: "/particuliers#credits", description: "Achat, construction, rénovation" },
        { icon: "receipt", label: "Crédit consommation", href: "/particuliers#credits", description: "Crédit Projet, Prêt Rentrée" },
        { icon: "globe", label: "Banque en ligne", href: "/banque-en-ligne", description: "Application, virements, factures" },
      ],
      promo: {
        title: "Compte Étoile",
        text: "Compte, carte et application pour 1 500 FCFA par mois.",
        cta: { label: "Voir le Compte Étoile", href: "/particuliers#comptes" },
        image: "/images/unsplash/menu-particuliers.webp",
      },
    },
  },
  {
    label: "Professionnels",
    href: "/professionnels",
    menu: {
      links: [
        { icon: "briefcase", label: "Comptes pro", href: "/professionnels#comptes", description: "Commerçants, artisans, PME" },
        { icon: "chart", label: "Crédit de trésorerie", href: "/professionnels#tresorerie", description: "Facilité de caisse, découvert autorisé" },
        { icon: "arrowUpRight", label: "Virements de masse", href: "/professionnels#virements", description: "Salaires et fournisseurs en un envoi" },
        { icon: "globe", label: "Commerce international", href: "/professionnels#international", description: "Crédit documentaire, change" },
      ],
      promo: {
        title: "Pack Pro Étoile",
        text: "Compte pro, terminal de paiement et virements de masse.",
        cta: { label: "Voir le Pack Pro", href: "/professionnels#comptes" },
        image: "/images/unsplash/menu-professionnels.webp",
      },
    },
  },
  { label: "À propos", href: "/a-propos" },
  {
    label: "Centre d'aide",
    href: "/contact",
    menu: {
      links: [
        { icon: "chat", label: "Nous contacter", href: "/contact", description: "Formulaire, téléphone, FAQ" },
        { icon: "pin", label: "Agences", href: "/agences", description: "Adresses, horaires, distributeurs" },
        { icon: "lock", label: "Sécurité", href: "/securite", description: "Hameçonnage, signalement" },
        { icon: "receipt", label: "Tarifs", href: "/tarifs", description: "Frais en FCFA et brochure PDF" },
      ],
      promo: {
        title: "Une fraude ?",
        text: "Bloquez votre carte dans l'application, puis appelez le service client pour faire opposition.",
        cta: { label: "Signaler une fraude", href: "/securite#signalement" },
        image: "/images/unsplash/menu-aide.webp",
      },
    },
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Informations utiles",
    links: [
      { label: "Comptes courants", href: "/particuliers#comptes" },
      { label: "Épargne", href: "/particuliers#epargne" },
      { label: "Cartes", href: "/particuliers#cartes" },
      { label: "FAQ", href: "/contact#faq" },
      { label: "Nous contacter", href: "/contact" },
    ],
  },
  {
    title: "Banque avec nous",
    links: [
      { label: "Particuliers", href: "/particuliers" },
      { label: "Professionnels", href: "/professionnels" },
      { label: "Banque en ligne", href: "/banque-en-ligne" },
      { label: "Agences", href: "/agences" },
    ],
  },
  {
    title: "À propos de StarBank",
    links: [
      { label: "Le projet", href: "/a-propos" },
      { label: "Gouvernance", href: "/a-propos#gouvernance" },
      { label: "Carrières", href: "/carrieres" },
      { label: "Actualités", href: "/actualites" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Tarifs", href: "/tarifs" },
      { label: "Rapport annuel", href: "/a-propos#rapport" },
      { label: "Sécurité", href: "/securite" },
      { label: "Mentions légales", href: "/mentions-legales" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/mentions-legales#confidentialite" },
  { label: "Cookies", href: "/mentions-legales#cookies" },
];
