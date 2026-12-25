<p align="center">
  <img src="public/logo.svg" alt="StarBank" width="220">
</p>

<p align="center">Site vitrine d'une banque <strong>fictive</strong> basée au Bénin, conçue pour le laboratoire Star Lab.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white" alt="Zod">
  <img src="https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white" alt="Leaflet">
  <img src="https://img.shields.io/badge/OpenStreetMap-7EBC6F?logo=openstreetmap&logoColor=white" alt="OpenStreetMap">
  <img src="https://img.shields.io/badge/pino-687634?logo=pino&logoColor=white" alt="pino">
  <img src="https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white" alt="Vitest">
  <img src="https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white" alt="Playwright">
  <img src="https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white" alt="ESLint">
  <img src="https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white" alt="npm">
  <img src="https://img.shields.io/badge/PM2-2B037A?logo=pm2&logoColor=white" alt="PM2">
  <img src="https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white" alt="Nginx">
</p>

> Toutes les données sont inventées. Le site ne contient aucune donnée client et n'appelle aucune API bancaire.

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
| `npm run build && npm run start` | Build et serveur de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript |

## Configuration

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_ONLINE_BANKING_URL` | Cible du bouton « Ma banque en ligne » (seul lien vers le reste du SI) |

## Structure

```
src/
├── app/          # routes (App Router) et route handlers
├── components/   # composants d'interface
├── content/      # contenu typé (textes, offres, actualités…)
├── lib/          # utilitaires (env, logs, validation)
└── styles/       # thème Tailwind et palette
public/           # logos
```

Le contenu vit dans `src/content/` : les composants n'en contiennent jamais.

## Identité visuelle

Même logo, mêmes polices et mêmes transitions que le back-office (`starbank-core-api`, `docs/design/DESIGN.md`). Logo en Oxanium ExtraBold vectorisé (« Star » blanc ou bleu profond, anneau et « Bank » orange). Titres, menus et boutons en **Encode Sans**, texte et montants en **Roboto** (chiffres tabulaires via l'utilitaire `amount`). Les panneaux du menu, sur ordinateur et mobile, ont leur propre police, **Commissioner**. Icônes pleines, d'une seule couleur, avec les détails évidés (`Icon.tsx`). Survols en fondu de 0,5 s : seules les couleurs changent. Boutons et menus en capitales espacées. Défilement fluide avec [Lenis](https://lenis.darkroom.engineering/), désactivé si l'utilisateur préfère réduire les animations.

| Couleur | Jeton | Usage |
|---|---|---|
| ![#07182B](https://img.shields.io/badge/-07182B-07182B) | `night` | Bleu nuit : header, hero, en-têtes de page, footer |
| ![#0B2038](https://img.shields.io/badge/-0B2038-0B2038) | `navy` | Bleu profond : titres, boutons secondaires, surfaces sombres |
| ![#FF6A1F](https://img.shields.io/badge/-FF6A1F-FF6A1F) | `orange` | Orange du logo, accent unique : CTA principal (texte bleu nuit), filets, texte sur fond sombre |
| ![#A63307](https://img.shields.io/badge/-A63307-A63307) | `orange-deep` | Orange lisible sur fond clair : liens, petit texte, anneau de focus |
| ![#AAB6C5](https://img.shields.io/badge/-AAB6C5-AAB6C5) | `mist` | Texte secondaire sur fond sombre uniquement |
| ![#F2F4F7](https://img.shields.io/badge/-F2F4F7-F2F4F7) | `tint` / `line` | Fonds de section clairs, bordures |

Règles de contraste : `orange` (2,9:1 sur blanc) n'est jamais un texte sur fond clair ; on y utilise `orange-deep`. Les boutons reprennent ceux du back-office, adaptés au fond clair. L'étoile grise en filigrane (`SectionStar`) appartient à sa section et défile avec elle. Utilitaires du design system dans `src/styles/globals.css` : `btn-accent`, `btn-primary`, `btn-secondary`, `btn-on-dark`, `field`, `h-hero`, `h-section`, `h-sub`, `amount`.

Photos provisoires : `public/images/unsplash/` (Unsplash, à remplacer en gardant les mêmes noms). Elles sont référencées dans `src/content/home.ts` (`hero.slides`, `homeFeatures`), `src/content/site.ts` (`promo.image` des méga-menus) et dans le champ `image` des en-têtes de page (`src/content/*.ts`).

## Déploiement

VPS sans Docker : `next build`, processus géré par PM2, Nginx en reverse proxy.

---

<sub>StarBank est une banque fictive conçue pour le laboratoire Star Lab.</sub>
