import { site } from "./site";
import type { Feature } from "./types";

export const securiteHero = {
  image: "/images/unsplash/banniere-securite.jpg",
  eyebrow: "Sécurité",
  title: "Protégez vos comptes contre la fraude",
  text: "Les fraudeurs imitent votre banque pour obtenir vos codes. Quelques réflexes simples suffisent à déjouer la plupart des tentatives.",
};

export const phishingTips = {
  title: "Reconnaître une tentative d'hameçonnage",
  text: "Un message qui vous presse, vous menace ou vous promet un gain doit toujours éveiller votre méfiance.",
  items: [
    { icon: "alert", title: "Un ton urgent", text: "« Votre compte sera bloqué aujourd'hui » : la pression est la première arme des fraudeurs." },
    { icon: "mail", title: "Un expéditeur douteux", text: "Adresse e-mail inhabituelle, numéro masqué ou fautes d'orthographe." },
    { icon: "lock", title: "Une demande de code", text: "Code secret, code reçu par SMS, numéro complet de carte : ne les communiquez jamais." },
    { icon: "arrowUpRight", title: "Un lien à suivre", text: "Saisissez toujours vous-même l'adresse de la banque plutôt que de cliquer." },
    { icon: "phone", title: "Un faux conseiller", text: "Raccrochez et rappelez le service client au numéro officiel." },
    { icon: "card", title: "Un remboursement inattendu", text: "Personne n'a besoin de vos codes pour vous rembourser." },
  ] satisfies Feature[],
};

export const reportSteps = {
  title: "Vous pensez être victime d'une fraude ?",
  text: "Agissez vite : plus l'opposition est rapide, plus les pertes sont limitées.",
  steps: [
    { title: "Faites opposition", text: `Appelez le ${site.fraudPhone}, 7 j/7 et 24 h/24, ou bloquez votre carte dans l'application.` },
    { title: "Prévenez votre conseiller", text: `Contactez le service client au ${site.phone} pour sécuriser vos accès en ligne.` },
    { title: "Changez vos codes", text: "Modifiez votre code secret de banque en ligne dès que possible." },
    { title: "Signalez le message", text: `Transférez le SMS ou l'e-mail frauduleux à ${site.email}, sans cliquer sur ses liens.` },
  ],
  contacts: [
    { icon: "shield", label: "Opposition carte, 7 j/7", value: site.fraudPhone, href: site.fraudPhoneHref },
    { icon: "phone", label: "Service client", value: site.phone, href: site.phoneHref },
    { icon: "mail", label: "Signaler par e-mail", value: site.email, href: site.emailHref },
  ] as const,
};
