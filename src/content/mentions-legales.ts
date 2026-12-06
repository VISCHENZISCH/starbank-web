import { mapSource } from "./carte-benin";
import { site } from "./site";
import type { TextSection } from "./types";

export const legalHero = {
  eyebrow: "Informations légales",
  title: "Mentions légales",
  text: "Banque fictive, Star Lab. Ce site est une démonstration et ne propose aucun service bancaire réel.",
};

export const legalSections: TextSection[] = [
  {
    id: "editeur",
    title: "Éditeur du site",
    paragraphs: [
      "StarBank SA, société anonyme fictive au capital de 10 000 000 000 FCFA.",
      "Siège social : boulevard de la Marina, immeuble Étoile, Cotonou, Bénin.",
      `Téléphone : ${site.phone}.`,
      site.approvalNotice,
    ],
  },
  {
    id: "hebergeur",
    title: "Hébergeur",
    paragraphs: [
      "Le site est hébergé sur un serveur privé virtuel exploité par le labo Star Lab, à des fins de formation.",
      mapSource,
    ],
  },
  {
    id: "confidentialite",
    title: "Confidentialité",
    paragraphs: [
      "Les données saisies dans les formulaires de contact et de candidature servent uniquement à traiter votre demande.",
      "Elles sont conservées 12 mois pour les demandes de contact et 24 mois pour les candidatures, puis supprimées.",
      "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant au service client.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    paragraphs: [
      "Ce site n'utilise aucun cookie publicitaire ni outil de mesure d'audience.",
      "Seuls des cookies techniques, nécessaires au fonctionnement du site, peuvent être déposés.",
    ],
  },
  {
    id: "fiction",
    title: "Banque fictive",
    paragraphs: [
      `${site.fictionNotice}. Les noms, adresses, numéros de téléphone, tarifs et chiffres présentés sont inventés.`,
      "Toute ressemblance avec une banque existante serait fortuite.",
    ],
  },
];
