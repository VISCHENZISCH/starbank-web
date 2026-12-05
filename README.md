<p align="center">
  <img src="public/logo.svg" alt="StarBank" width="220">
</p>

<p align="center">Site vitrine d'une banque <strong>fictive</strong> basée au Bénin, créée pour le labo Star Lab.</p>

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

## Palette

| Couleur | Usage |
|---|---|
| ![#F5F0E6](https://img.shields.io/badge/-F5F0E6-F5F0E6) `sb-50` | Crème : fonds de sections, cartes |
| ![#C8B48A](https://img.shields.io/badge/-C8B48A-C8B48A) `sb-300` | Sable : bordures, texte secondaire sur fond sombre |
| ![#7F8C6A](https://img.shields.io/badge/-7F8C6A-7F8C6A) `sb-500` | Sauge : accents, icônes |
| ![#1E3B2F](https://img.shields.io/badge/-1E3B2F-1E3B2F) `sb-900` | Vert forêt : titres, boutons, header, pied de page |

## Déploiement

VPS sans Docker : `next build`, processus géré par PM2, Nginx en reverse proxy.

---

<sub>StarBank est une banque fictive créée pour le labo Star Lab.</sub>
