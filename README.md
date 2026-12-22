# mcjordan.cloud

Le portfolio de Jordan Nandjo, DevOps & Platform Engineer. Le site est lui-même une démonstration : chaque push sur `main` passe par la CI, est signé, déployé sur mon VPS avec retour arrière automatique, puis supervisé par Prometheus. La page d'accueil affiche la trace du dernier déploiement et la page `/status` les relevés en direct.

Next.js 16 en export statique, TypeScript, Tailwind CSS v4, next-intl (FR/EN). Aucun serveur Node en production : nginx sert du HTML.

## Développer

```sh
npm install
npm run dev        # http://localhost:3000/fr/
npm run build      # export dans out/
```

Pour voir la trace et le statut en local, déposer des fichiers d'exemple dans `public/live/` (ignoré par git) au format décrit dans `lib/live.ts`.

## Où modifier

| Quoi | Où |
|---|---|
| Textes de l'interface, FR et EN | `messages/fr.json`, `messages/en.json` |
| Études de cas (texte et chiffres) | `content/cases.ts` |
| Parcours, certifications, liens | `content/site.ts` |
| Couleurs, typographie | `app/globals.css` |

Chaque chiffre des études de cas a une source, notée en tête de `content/cases.ts`. On n'en ajoute pas sans source.

## Déploiement

Voir [`deploy/README.md`](deploy/README.md) : image Docker, workflow GitHub Actions, supervision et mise en place sur le VPS.
