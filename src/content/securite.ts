import { bankCards } from "./particuliers";
import { site } from "./site";
import type { Feature } from "./types";

export const securiteHero = {
  image: "/images/unsplash/banniere-securite.webp",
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

/** "Votre carte": the card details never to share, marked on its front and back. */
export const cardSecrets = {
  id: "carte",
  title: "Ce qui ne se communique jamais",
  text: "Ces informations suffisent à payer en ligne à votre place. StarBank ne vous les demandera jamais, ni par téléphone, ni par SMS, ni par e-mail.",
  card: bankCards[0],
  items: [
    { title: "Le numéro complet de la carte", text: "Les 16 chiffres au recto. Un conseiller n'en a jamais besoin pour vous aider." },
    { title: "La date de fin de validité", text: "Associée au numéro, elle permet déjà certains paiements en ligne." },
    { title: "Le code de sécurité au verso", text: "Les 3 chiffres près de la signature : ne le donnez à personne, ne le photographiez pas." },
    { title: "Votre code secret", text: "Il n'est écrit nulle part sur la carte. Composez-le à l'abri des regards et ne le notez jamais." },
  ],
};

export const reportSteps = {
  title: "Vous pensez être victime d'une fraude ?",
  text: "Agissez vite : plus l'opposition est rapide, plus les pertes sont limitées.",
  steps: [
    { title: "Bloquez votre carte", text: "Dans l'application, rubrique « Ma carte » : le blocage est immédiat, à toute heure." },
    { title: "Faites opposition", text: `Appelez le service client au ${site.phone}. Un conseiller confirme l'opposition et sécurise vos accès en ligne.` },
    { title: "Changez vos codes", text: "Modifiez votre code secret de banque en ligne dès que possible." },
    { title: "Signalez le message", text: `Transférez le SMS ou l'e-mail frauduleux à ${site.email}, sans cliquer sur ses liens.` },
  ],
  contacts: [
    { icon: "phone", label: "Service client et opposition", value: site.phone, href: site.phoneHref },
    { icon: "mail", label: "Signaler par e-mail", value: site.email, href: site.emailHref },
  ] as const,
};
