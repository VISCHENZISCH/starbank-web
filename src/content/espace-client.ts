export const openingForm = {
  image: "/images/hero.jpg",
  title: "Ouvrir un compte",
  text: "Quatre étapes, environ trois minutes. Un conseiller vérifie ensuite votre identité avec vous.",
  fiction: "StarBank est une banque fictive : utilisez des informations inventées.",
  steps: ["Votre pays", "Votre identité", "Vos coordonnées", "Vos accords"],
  country: { legend: "Où habitez-vous ?", submit: "Commencer" },
  civility: { legend: "Civilité", options: ["Monsieur", "Madame"] },
  consents: [
    { name: "accepteConditions", text: "J'ai lu et j'accepte les ", link: { label: "mentions légales", href: "/mentions-legales" }, after: "." },
    {
      name: "accepteDonnees",
      text: "J'accepte que StarBank utilise ces informations pour étudier ma demande. Lire la ",
      link: { label: "politique de confidentialité", href: "/mentions-legales#confidentialite" },
      after: ".",
    },
    { name: "certifieExact", text: "Je certifie que les informations saisies sont exactes." },
  ],
  submit: "Envoyer ma demande",
  done: {
    title: "Votre demande est envoyée",
    text: "Gardez cette référence, elle vous sera demandée en agence.",
    next: [
      "Un conseiller étudie votre demande et vous contacte.",
      "Vous présentez votre pièce d'identité dans une agence StarBank.",
      "Vous recevez votre numéro de client et votre code d'activation.",
    ],
    demo: "Démonstration : la banque a déjà accepté cette demande. Voici ce que vous recevriez par e-mail.",
    activate: "Activer mon accès",
  },
};

export const clientArea = {
  image: "/images/unsplash/menu-particuliers.webp",
  signIn: {
    title: "Espace client",
    text: "Consultez vos comptes et vos opérations.",
    submit: "Continuer",
    other: "Première connexion ou mot de passe oublié ?",
  },
  activate: {
    title: "Activer mon accès",
    text: "Utilisez le code à 6 chiffres reçu par e-mail. Il ne sert qu'une fois.",
    forgotten: "Mot de passe oublié ou téléphone perdu ? Demandez un nouveau code à votre conseiller, puis revenez ici.",
    passwordHint: "12 caractères au moins. Une phrase est plus facile à retenir.",
    submit: "Activer mon accès",
    other: "J'ai déjà un mot de passe",
  },
  enrol: {
    title: "Protéger votre accès",
    text: "Votre téléphone donnera un code à chaque connexion. Personne ne peut entrer avec le mot de passe seul.",
    steps: [
      "Installez une application d'authentification, par exemple Google Authenticator ou FreeOTP.",
      "Scannez ce code avec l'application.",
      "Saisissez le code à 6 chiffres qu'elle affiche.",
    ],
    sameDevice: "Vous êtes sur votre téléphone ? Ouvrir l'application",
    key: "Ou saisissez cette clé dans l'application :",
    submit: "Terminer",
  },
  verify: {
    title: "Votre code de connexion",
    text: "Ouvrez votre application d'authentification et saisissez le code à 6 chiffres.",
    submit: "Se connecter",
  },
  safety: ["StarBank ne demande jamais votre mot de passe ni vos codes, ni par téléphone, ni par e-mail.", "La session se ferme après 5 minutes sans activité."],
  expired: "Votre session s'est fermée. Reconnectez-vous pour continuer.",
  cash: {
    actions: [
      { id: "depot", label: "Dépôt", text: "Le dépôt se fait au guichet. Présentez-vous en agence avec une pièce d'identité et votre numéro de compte." },
      { id: "retrait", label: "Retrait", text: "Retirez à un distributeur StarBank avec votre carte, ou au guichet avec une pièce d'identité." },
    ] satisfies { id: "depot" | "retrait"; label: string; text: string }[],
    link: { label: "Trouver une agence", href: "/agences" },
  },
  card: {
    show: "Afficher les informations",
    hide: "Masquer les informations",
    note: "Carte de démonstration : ce numéro ne permet aucun paiement.",
    number: "Numéro",
    expiry: "Expire fin",
  },
  accounts: {
    legend: "Choisissez un compte",
    total: "Total de vos comptes",
    balance: "Solde",
    hidden: "Montant masqué",
    empty: "Aucune opération sur ce compte pour le moment.",
    readOnly: "Cet espace sert à consulter vos comptes. Pour un virement, adressez-vous à votre conseiller.",
    types: { Courant: "Compte courant", Epargne: "Compte d'épargne", Professionnel: "Compte professionnel" },
    blocked: "Compte bloqué",
  },
};
