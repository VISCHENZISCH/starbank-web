import { site } from "./site";
import { agencies } from "./agences";
import type { FaqItem } from "./types";

const head = agencies.find((a) => a.slug === "cotonou")!;

export const contactHero = {
  image: "/images/unsplash/banniere-contact.jpg",
  eyebrow: "Contact",
  title: "Nous contacter",
  text: `Notre service client vous répond au ${site.phone} et à ${site.email}. ${site.hours}.`,
};

/** "Contactez-nous" block: actions around a round photo, then the details in large rows. */
export const contactSection = {
  title: "Contactez-nous",
  text: "Une question sur un compte, une carte ou un crédit ? Choisissez le moyen qui vous convient, un conseiller vous répond.",
  image: "/images/unsplash/menu-aide.jpg",
  actions: [
    { icon: "phone", label: "Appeler", href: site.phoneHref },
    { icon: "mail", label: "E-mail", href: site.emailHref },
    { icon: "pin", label: "Agences", href: "/agences" },
    { icon: "shield", label: "Opposition", href: site.fraudPhoneHref },
    { icon: "chat", label: "Questions", href: "#faq" },
  ],
  details: [
    { label: "Téléphone", value: site.phone, href: site.phoneHref },
    { label: "E-mail", value: site.email, href: site.emailHref },
    { label: "Opposition carte", value: site.fraudPhone, href: site.fraudPhoneHref, note: "7 j/7, 24 h/24" },
    { label: "Siège", value: `${head.city}, Bénin`, href: "/agences", note: head.address },
    { label: "Horaires", value: "Lun-ven : 8 h - 18 h", note: "Samedi de 9 h à 13 h, dimanche fermé" },
  ],
} as const;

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
