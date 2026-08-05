# Portfolio — Jordan Nandjo

Portfolio bilingue (EN/FR) de Jordan Nandjo, développeur fullstack Java et ingénieur DevOps.
Next.js 16 (App Router), TypeScript strict, Tailwind CSS v4, entièrement statique.

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000 → redirige vers /en
npm run build && npm run start
```

Node 20+ requis (développé sur Node 24).

## Variables d'environnement

Une seule, optionnelle en local :

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://ton-domaine.com
```

Elle alimente le `canonical`, les balises `hreflang`, l'Open Graph, le `sitemap.xml`
et le `robots.txt`. **Sans elle, ces URLs pointent vers la valeur par défaut**
(`https://jordan-nandjo.vercel.app`, définie dans `content/profile.ts`). À renseigner
avant la mise en production, sinon Google indexe des canonicals vers le mauvais domaine.

## Où modifier le contenu

| Quoi | Où |
| --- | --- |
| Projets, compétences, parcours, liens sociaux | `content/profile.ts` |
| Tous les textes, EN et FR | `messages/en.json`, `messages/fr.json` |
| Couleurs, typographie, thèmes | `app/globals.css` |
| Langues disponibles | `i18n/routing.ts` |

Les données sont séparées des textes : `content/profile.ts` ne contient aucune copie
traduisible, seulement des identifiants qui pointent vers les fichiers de messages.
Ajouter un projet = une entrée dans `projects` + une entrée `projects.items.<id>`
dans **chacun** des deux fichiers de messages.

### Parcours

Les entrées sont renseignées depuis le profil LinkedIn (expériences Chillo Tech
et CRM LTN, formations PKFokam, IUT-FV Bandjoun et ESSET Nkongsamba).
`content/profile.ts` ne garde que l'`id` et le `kind` (`work` ou `education`) ;
titres, organismes, **dates** et descriptions sont dans les fichiers de messages,
parce que « Apr 2025 — Present » et « avr. 2025 — aujourd'hui » sont deux chaînes
différentes. Pour ajouter une ligne : une entrée dans `journey` + un bloc
`journey.items.<id>` dans les deux fichiers.

### Portrait

`public/jordan-nandjo.jpg` — 300×300, recadré en buste depuis la photo de profil
LinkedIn. Il est branché par la constante `avatar` de `content/profile.ts` ;
la mettre à `null` retire proprement le portrait (la section repasse en pleine
largeur, sans image cassée ni espace réservé). L'affichage est plafonné à 180 px
pour rester net avec une source de 300 px. Son URL alimente aussi le JSON-LD
`Person`.

## Architecture

```
app/
  [locale]/            layout (fonts, thèmes, JSON-LD), page, 404, image OG
  globals.css          tokens de couleur, thèmes clair/sombre, animations
  robots.ts, sitemap.ts
components/
  layout/              header (scrollspy, menu mobile), footer, bascules thème/langue
  sections/            hero, about, skills, projects, journey, contact
  ui/                  button, section, reveal, starfield, icônes de marque
content/profile.ts     données typées, sans texte traduisible
i18n/                  routing, navigation, config de requête next-intl
messages/              en.json, fr.json
proxy.ts               routage de langue (ex-middleware.ts, renommé en Next 16)
```

## Choix techniques

**Champ d'étoiles en Canvas 2D, pas en WebGL.** `react-three-fiber` + `drei` coûtent
~150 kB gzip et un contexte WebGL pour ce qui est une couche décorative.
`components/ui/starfield.tsx` fait ~3 kB, sans dépendance. Il se met en pause quand
l'onglet est masqué ou quand le canvas sort du viewport, et ne dessine qu'une frame
statique sous `prefers-reduced-motion`.

**Animations d'entrée sans JavaScript bloquant.** Le hero utilise une animation CSS
avec `animation-fill-mode: both` : le `<h1>` est l'élément LCP et ne doit jamais
dépendre de l'hydratation pour devenir visible. Les révélations au scroll sont en
amélioration progressive — le HTML est visible par défaut, l'état masqué ne s'applique
qu'après confirmation par un script inline (`.js-reveal`), et un `<noscript>` le
rétablit. Une version en `animation-timeline: view()` a été essayée puis abandonnée :
elle fige l'animation à 0 % — donc invisible — quand la page ne défile pas.

**`motion` (ex-Framer Motion) n'est utilisé que dans `Projects`**, pour l'animation de
layout au changement de filtre. Partout ailleurs le CSS suffit et coûte moins cher.

**Formulaire de contact en `mailto:`.** Pas de backend, pas de service tiers, pas de
clé API à exposer : le site reste 100 % statique et rien n'est proxifié. En échange,
il ouvre le client mail du visiteur au lieu d'envoyer directement.
Pour passer à un envoi serveur, remplacer le `handleSubmit` de
`components/sections/contact.tsx` par un appel à une route API (Resend, par exemple)
— ce qui suppose d'accepter une clé API et de sortir du tout-statique.

**Icônes de marque en SVG local.** `lucide-react` v1 a supprimé les icônes de marque ;
`components/ui/brand-icons.tsx` embarque les tracés officiels GitHub et LinkedIn
plutôt que de détourner un glyphe générique.

## Accessibilité et thèmes

Toutes les paires de couleurs sont vérifiées WCAG AA **dans les deux thèmes** — les
ratios sont documentés en commentaire en tête de `app/globals.css`. `#7C5CFF` est
réservé aux lueurs décoratives : à 4,5:1 il est trop juste pour porter du texte,
c'est `#A594FF` (sombre) et `#5B2FD9` (clair) qui sont utilisés.

Vérifié : cibles tactiles ≥ 44 px, navigation clavier complète, `prefers-reduced-motion`
respecté, aucun défilement horizontal à 375 px, contenu lisible sans JavaScript.

## Scores Lighthouse

Mesurés sur le build de production, `NEXT_PUBLIC_SITE_URL` aligné sur l'origine testée :

| | Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 97 | 100 | 100 | 100 |

LCP 0,6 s (desktop) / 2,4 s (mobile) · CLS 0 · TBT 0 ms (desktop).

Reproduire :

```bash
npm run build && npm run start
npx lighthouse http://localhost:3000/en --preset=desktop \
  --chrome-flags="--headless=new"
```

Testé sur localhost, `NEXT_PUBLIC_SITE_URL` doit valoir `http://localhost:3000`,
sinon l'audit `canonical` échoue (il pointerait vers le domaine de production).

## Déploiement

### Vercel — recommandé

```bash
npx vercel
```

Définir `NEXT_PUBLIC_SITE_URL` sur l'URL finale dans les variables du projet.
Vercel gère nativement le `proxy.ts` (routage de langue), la génération des images OG
et le rendu statique.

### GitHub Pages — non recommandé ici

`Mc-Jordan.github.io` demanderait `output: "export"`, ce qui supprime `proxy.ts`.
La redirection `/` → `/en` devrait alors être gérée côté client, et l'image OG
générée à la build plutôt qu'à la demande. C'est faisable mais on perd la détection
de langue par en-tête `Accept-Language`.

**Pour le référencement, un domaine personnalisé sur Vercel est le meilleur choix** :
Google traite `nom-prenom.dev` comme une entité de marque, là où un sous-domaine
`*.vercel.app` ou `*.github.io` hérite de l'autorité du domaine parent et est plus
difficile à faire ressortir sur une recherche du nom.

## SEO

- Metadata API par route, titres et descriptions traduits
- JSON-LD `Person` et `WebSite`, avec `sameAs` vers GitHub et LinkedIn
- `canonical` + `hreflang` en / fr / x-default
- Open Graph et Twitter Card, image générée par `next/og`
- `sitemap.xml` avec alternates de langue, `robots.txt`
- Un seul `<h1>` par page, hiérarchie de titres continue
