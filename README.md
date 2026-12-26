<p align="center">
  <img src="public/logo.svg" alt="StarBank" width="220">
</p>

<p align="center">Site vitrine d'une banque <strong>fictive</strong> basée au Bénin, conçue pour le laboratoire Star Lab.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white" alt="ESLint">
  <img src="https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white" alt="npm">
  <img src="https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white" alt="Nginx">
</p>

> Toutes les données sont inventées. Le site ne contient aucune donnée client et n'appelle jamais l'API bancaire. L'espace client et la demande de compte passent par le portail (`/bff/`), dans le dépôt `starbank-core-api`.

## Démarrage

Prérequis : Node.js 20 ou plus.

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Export statique dans `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript |

## Configuration

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_ONLINE_BANKING_URL` | Cible du bouton « Ma banque en ligne » |
| `NEXT_PUBLIC_SERVICES_OPEN_AT` | Date du compte à rebours, sur les pages des services pas encore ouverts |

Pour la mise en ligne, ces variables vont dans `.env.production.local`, non versionné.

Si le portail ne répond pas, « Espace client » et « Ouvrir un compte » affichent « Service non disponible ». En ligne, le portail exige HTTPS.

## Structure

```
src/
├── app/          # routes (App Router)
├── components/   # composants d'interface
├── content/      # contenu typé (textes, offres, actualités…)
├── lib/          # variables d'environnement et appels au portail
└── styles/       # thème Tailwind et palette
public/           # logo et photos
```

Le contenu vit dans `src/content/` : les composants n'en contiennent jamais.

## Identité visuelle

Texte et montants en chiffres tabulaires (utilitaire `amount`). Icônes pleines, d'une seule couleur, avec les détails évidés (`Icon.tsx`). Survols en fondu de 0,5 s. Défilement fluide, désactivé si l'utilisateur préfère réduire les animations.

| Couleur | Jeton | Usage |
|---|---|---|
| ![#07182B](https://img.shields.io/badge/-07182B-07182B) | `night` | Bleu nuit : header, hero, en-têtes de page, footer |
| ![#0B2038](https://img.shields.io/badge/-0B2038-0B2038) | `navy` | Bleu profond : titres, boutons secondaires, surfaces sombres |
| ![#FF6A1F](https://img.shields.io/badge/-FF6A1F-FF6A1F) | `orange` | Orange du logo, accent unique : CTA principal (texte bleu nuit), filets, texte sur fond sombre |
| ![#A63307](https://img.shields.io/badge/-A63307-A63307) | `orange-deep` | Orange lisible sur fond clair : liens, petit texte, anneau de focus |
| ![#AAB6C5](https://img.shields.io/badge/-AAB6C5-AAB6C5) | `mist` | Texte secondaire sur fond sombre uniquement |
| ![#F2F4F7](https://img.shields.io/badge/-F2F4F7-F2F4F7) | `tint` / `line` | Fonds de section clairs, bordures |

Règles de contraste : `orange` (2,9:1 sur blanc) n'est jamais un texte sur fond clair ; on y utilise `orange-deep`. L'étoile grise en filigrane (`SectionStar`) appartient à sa section et défile avec elle. Utilitaires du design system dans `src/styles/globals.css` : `btn-accent`, `btn-primary`, `btn-secondary`, `btn-on-dark`, `field`, `h-section`, `h-sub`, `amount`.

Photos provisoires : `public/images/`, à remplacer en gardant les mêmes noms. Elles sont référencées dans `src/content/home.ts` (`hero.slides`, `homeFeatures`), `src/content/site.ts` (`promo.image` des méga-menus) et dans le champ `image` des en-têtes de page (`src/content/*.ts`).

## Déploiement

Site statique : `next build` produit `out/`, publié en Release puis servi par Nginx.

1. Activer une fois le contrôle avant envoi : `git config core.hooksPath .githooks`.
2. `git push` sur `main` lance le lint, les types et la construction. Un échec annule l'envoi.
3. La Release est créée depuis le PC. Le serveur l'installe tout seul (`deploy/starbank-sync`, toutes les 2 minutes).

Pousser sans mettre en ligne : `STARBANK_NO_DEPLOY=1 git push`.

La configuration Nginx proposée et les en-têtes de sécurité sont dans `deploy/nginx/`. Ce qui reste à faire est suivi dans `SUIVI.md` du dépôt `starbank-core-api` (tâche P1).

---

<sub>StarBank est une banque fictive conçue pour le laboratoire Star Lab.</sub>
