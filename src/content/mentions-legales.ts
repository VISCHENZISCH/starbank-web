import { mapSource } from "./carte-benin";
import { site } from "./site";
import type { TextSection } from "./types";

export const legalHero = {
  eyebrow: "Informations légales",
  title: "Mentions légales",
  text: `${site.fictionNotice}. Ce site ne propose aucun service bancaire réel.`,
};

export const legalSections: TextSection[] = [
  {
    id: "editeur",
    title: "Éditeur du site",
    paragraphs: [
      "StarBank SA, société anonyme fictive au capital de 10 000 000 000 FCFA.",
      "Siège social : boulevard de la Marina, immeuble Étoile, Cotonou, Bénin.",
      `Téléphone : ${site.phone}. E-mail : ${site.email}.`,
      site.approvalNotice,
    ],
  },
  {
    id: "hebergeur",
    title: "Hébergeur",
    paragraphs: [
      "Le site est hébergé sur un serveur privé virtuel exploité par le laboratoire Star Lab, à des fins de formation.",
      mapSource,
    ],
  },
  {
    id: "confidentialite",
    title: "Confidentialité",
    paragraphs: [
      "Les formulaires de contact et de candidature de ce site n'envoient aucune donnée : rien de ce que vous y saisissez n'est transmis ni conservé.",
      "La demande d'ouverture de compte, quand ce service est disponible, transmet à StarBank votre identité, votre date de naissance et vos coordonnées. Elles servent uniquement à étudier votre demande. Ce projet étant fictif, saisissez des informations inventées.",
      "L'espace client utilise un cookie technique, effacé à la déconnexion, pour garder votre session ouverte.",
      `Les messages que vous nous adressez par e-mail servent uniquement à traiter votre demande. Pour toute question sur vos données, écrivez à ${site.email}.`,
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
      `${site.fictionNotice}. Les noms, adresses, agences, tarifs et chiffres présentés sont inventés.`,
      "Toute ressemblance avec une banque existante serait fortuite.",
    ],
  },
];
