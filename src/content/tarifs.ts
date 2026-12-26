import type { PriceGroup } from "./types";

export const tarifsHero = {
  image: "/images/unsplash/banniere-tarifs.webp",
  eyebrow: "Tarifs",
  title: "Nos tarifs, en toute transparence",
  text: "Tous les frais sont exprimés en FCFA, toutes taxes comprises. Ils s'appliquent à compter du 1er janvier 2026.",
};

export const priceGroups: PriceGroup[] = [
  {
    id: "tenue",
    title: "Tenue de compte",
    rows: [
      { label: "Compte Étoile (compte, carte, alertes SMS)", value: "1 500 FCFA", note: "par mois" },
      { label: "Compte Essentiel", value: "750 FCFA", note: "par mois" },
      { label: "Compte Jeune, 18 à 25 ans", value: "Gratuit" },
      { label: "Compte Pro", value: "4 000 FCFA", note: "par mois" },
      { label: "Pack Pro Étoile", value: "7 500 FCFA", note: "par mois" },
      { label: "Relevé de compte papier mensuel", value: "500 FCFA", note: "par relevé" },
    ],
  },
  {
    id: "cartes",
    title: "Cartes bancaires",
    rows: [
      { label: "Carte Étoile, hors Compte Étoile", value: "5 000 FCFA", note: "par an" },
      { label: "Carte Étoile Premium", value: "25 000 FCFA", note: "par an" },
      { label: "Carte Pro, hors Compte Pro", value: "15 000 FCFA", note: "par an" },
      { label: "Retrait aux DAB StarBank", value: "Gratuit" },
      { label: "Retrait aux DAB d'une autre banque au Bénin", value: "300 FCFA", note: "par retrait" },
      { label: "Remplacement de carte perdue ou volée", value: "3 000 FCFA" },
      { label: "Opposition sur carte", value: "Gratuit" },
    ],
  },
  {
    id: "virements",
    title: "Virements",
    rows: [
      { label: "Virement entre comptes StarBank", value: "Gratuit" },
      { label: "Virement vers une autre banque au Bénin, en ligne", value: "500 FCFA", note: "bientôt disponible" },
      { label: "Virement vers une autre banque au Bénin, en agence", value: "1 500 FCFA" },
      { label: "Virement dans la zone UEMOA", value: "2 500 FCFA" },
      { label: "Virement international", value: "0,3 %", note: "minimum 10 000 FCFA" },
      { label: "Virement de masse, salaires", value: "150 FCFA", note: "par bénéficiaire" },
      { label: "Virement de masse, fournisseurs", value: "250 FCFA", note: "par virement" },
    ],
  },
  {
    id: "operations",
    title: "Opérations courantes",
    rows: [
      { label: "Chéquier de 25 chèques", value: "2 500 FCFA" },
      { label: "Attestation de solde ou de domiciliation", value: "2 000 FCFA" },
      { label: "Frais de dossier de crédit", value: "1 %", note: "du montant, maximum 150 000 FCFA" },
      { label: "Alertes SMS hors Compte Étoile", value: "300 FCFA", note: "par mois" },
    ],
  },
];

export const brochureNote =
  "La brochure tarifaire complète au format PDF sera bientôt disponible en téléchargement. Elle est consultable dès aujourd'hui dans toutes nos agences.";
