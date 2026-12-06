import { site } from "./site";
import type { Feature, TextSection } from "./types";

export const aboutHero = {
  eyebrow: "À propos",
  title: "Une banque béninoise, proche de ses clients",
  text: "StarBank accompagne les particuliers et les entreprises du Bénin avec des services simples, des tarifs publiés et cinq agences du nord au littoral.",
};

export const history = {
  title: "Notre histoire",
  milestones: [
    { year: "2012", text: "Création de StarBank à Cotonou, avec une première agence boulevard de la Marina." },
    { year: "2015", text: "Ouverture des agences de Porto-Novo et d'Abomey-Calavi." },
    { year: "2019", text: "Lancement de la banque en ligne et de l'application mobile." },
    { year: "2023", text: "Arrivée à Parakou pour accompagner les entreprises du nord du pays." },
    { year: "2026", text: "Ouverture de l'agence de Bohicon et lancement du Pack Pro Étoile." },
  ],
};

export const governance = {
  id: "gouvernance",
  title: "Gouvernance",
  text: "Les décisions de StarBank sont encadrées par des instances indépendantes les unes des autres.",
  items: [
    { icon: "briefcase", title: "Conseil d'administration", text: "Neuf administrateurs, dont trois indépendants, fixent la stratégie et contrôlent la direction." },
    { icon: "user", title: "Direction générale", text: "Elle conduit l'activité au quotidien et rend compte au conseil chaque trimestre." },
    { icon: "receipt", title: "Comité d'audit", text: "Il examine les comptes et supervise le contrôle interne." },
    { icon: "shield", title: "Comité des risques", text: "Il suit les risques de crédit, de liquidité et de sécurité informatique." },
  ] satisfies Feature[],
};

export const annualReport = {
  id: "rapport",
  title: "Rapport annuel 2025",
  text: "Les chiffres clés de l'exercice 2025. Toutes les données sont fictives.",
  figures: [
    { value: "48 000", label: "clients particuliers et professionnels" },
    { value: "182 Mds FCFA", label: "de dépôts collectés" },
    { value: "126 Mds FCFA", label: "de crédits accordés" },
    { value: "310", label: "collaborateurs" },
  ],
  note: "Le rapport annuel complet est disponible sur demande auprès de nos agences.",
};

export const approval: TextSection = {
  id: "agrement",
  title: "Agrément",
  paragraphs: [
    `${site.approvalNotice}`,
    `${site.fictionNotice}. Aucune donnée réelle de client n'est traitée sur ce site.`,
  ],
};
