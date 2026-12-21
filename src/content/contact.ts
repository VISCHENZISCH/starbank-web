import { site } from "./site";
import type { FaqItem } from "./types";

export const contactHero = {
  image: "/images/unsplash/banniere-contact.jpg",
  eyebrow: "Contact",
  title: "Nous contacter",
  text: `Notre service client vous répond au ${site.phone} et à ${site.email}. ${site.hours}.`,
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Questions fréquentes",
  items: [
    {
      question: "Quels documents faut-il pour ouvrir un compte ?",
      answer: "Une pièce d'identité en cours de validité, un justificatif de domicile de moins de trois mois et une photo d'identité. Les professionnels ajoutent leur registre de commerce.",
    },
    {
      question: "Que faire en cas de perte ou de vol de ma carte ?",
      answer: `Faites immédiatement opposition au ${site.fraudPhone}, 7 j/7 et 24 h/24, ou bloquez votre carte depuis l'application.`,
    },
    {
      question: "Comment modifier mes plafonds de carte ?",
      answer: "Depuis la banque en ligne, rubrique « Ma carte », ou auprès de votre conseiller en agence.",
    },
    {
      question: "StarBank peut-elle me demander mon code par téléphone ?",
      answer: "Jamais. Aucun conseiller ne vous demandera votre code secret ni les codes reçus par SMS. Raccrochez et signalez l'appel.",
    },
    {
      question: "Dans quel délai mon virement est-il reçu ?",
      answer: "Le jour même entre comptes StarBank, sous 24 heures ouvrées vers une autre banque au Bénin, sous 48 heures dans la zone UEMOA.",
    },
    {
      question: "Comment clôturer mon compte ?",
      answer: "Adressez une demande signée à votre agence. La clôture est gratuite et intervient sous 30 jours.",
    },
  ],
};
