# Déploiement de mcjordan.cloud

Le site est un export statique de Next.js, servi par un nginx non privilégié dans une image Docker. Sur le VPS, le nginx d'entrée (`yds_nginx`, dans `/opt/magazinBobo`) termine le TLS et renvoie `mcjordan.cloud` vers `172.17.0.1:8095`. Rien de ce projet n'écoute sur une adresse publique.

## Ce qui tourne

| Service | Rôle | Accès |
|---|---|---|
| `web` | le site (image `ghcr.io/mc-jordan/portfolio-jordan`) | `172.17.0.1:8095`, via `yds_nginx` |
| `prometheus` | métriques, 35 jours d'historique | réseau Docker interne |
| `blackbox` | sondes HTTPS sur `/fr/` et `/en/` | réseau Docker interne |
| `alertmanager` | alertes par e-mail | réseau Docker interne |
| `grafana` | tableau de bord | `127.0.0.1:3300`, par tunnel SSH |
| `status` | écrit `live/status.json` chaque minute | réseau Docker interne |

`live/` contient les deux fichiers que le site lit côté navigateur : `trace.json` (envoyé par la CI après chaque déploiement) et `status.json` (écrit par `status`).

## Chaîne CI

`.github/workflows/ci-deploy.yml`, à chaque push sur `main` :

1. `verify` : install, lint et types, build, Lighthouse (seuils dans `lighthouserc.json`), gitleaks et Trivy sur les sources.
2. `image` : build de l'image, scan Trivy de l'image, push sur GHCR, signature cosign sans clé (OIDC GitHub).
3. `deploy` : vérification de la signature, puis `ssh deploy sha-<commit>` sur le VPS. `deploy.sh` change l'image, attend que la page serve le bon commit et remet l'ancienne image sinon. La CI vérifie ensuite l'URL publique.
4. `trace` : lit les durées des étapes via l'API GitHub (`scripts/trace.mjs`) et envoie `trace.json` au VPS, même quand une étape a échoué.

Les noms d'étapes du workflow sont ceux que la trace affiche. Si on en renomme un, il faut aussi changer `STEPS` dans `scripts/trace.mjs` et la liste de `components/deploy-trace.tsx`.

## Mise en place sur le VPS (une fois)

1. DNS : enregistrement A de `mcjordan.cloud` vers `72.62.178.129`. Le CNAME `www` suit.
2. Dossier : copier `deploy/vps/` dans `~/mcjordan-cloud`, puis :
   ```sh
   cd ~/mcjordan-cloud
   cp .env.example .env && chmod 600 .env        # mot de passe Grafana
   cp alertmanager/alertmanager.yml.example alertmanager/alertmanager.yml
   # remplacer ADRESSE (compte d'envoi) et DESTINATAIRE dans alertmanager.yml
   mkdir -p live
   ```
3. Certificat (sudo) :
   ```sh
   sudo certbot certonly --webroot -w /opt/magazinBobo/certbot-webroot \
     -d mcjordan.cloud -d www.mcjordan.cloud
   ```
4. Entrée : ajouter le contenu de `vhost-mcjordan.conf` au bloc `http` de `/opt/magazinBobo/nginx/nginx.conf`, tester puis recharger :
   ```sh
   docker exec yds_nginx nginx -t && docker exec yds_nginx nginx -s reload
   ```
5. Clé de déploiement : une clé ed25519 dédiée, limitée par `ci-gate.sh`. Dans `~/.ssh/authorized_keys` :
   ```
   command="/home/mcjordan/mcjordan-cloud/ci-gate.sh",restrict ssh-ed25519 AAAA... ci@mcjordan.cloud
   ```
   Cette clé ne peut que lancer `deploy sha-<commit>` ou remplacer `live/trace.json`.
6. Secrets GitHub du dépôt : `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` (clé privée), `VPS_KNOWN_HOSTS` (`ssh-keyscan 72.62.178.129`).
7. Image : rendre le paquet GHCR public après le premier push, ou faire un `docker login ghcr.io` sur le VPS avec un jeton en lecture seule.
8. Mot de passe SMTP, saisi sans écho et hors de l'historique (pour Gmail, un mot de passe d'application) :
   ```sh
   cd alertmanager
   ( umask 077; read -rsp 'Mot de passe SMTP : ' P; printf '%s' "$P" > smtp_password; unset P; echo )
   ```
   Alertmanager tourne avec l'uid du propriétaire du dossier (`LIVE_UID`) pour lire ce fichier.
9. Démarrer la supervision : `docker compose up -d prometheus blackbox alertmanager grafana status`.
10. Tester l'envoi : `docker compose exec alertmanager amtool --alertmanager.url=http://localhost:9093 alert add TestAlerte severity=info`.

## Exploitation

- Grafana : `ssh -L 3300:127.0.0.1:3300 mcjordan@72.62.178.129`, puis `http://localhost:3300`.
- Revenir à une version : `./deploy.sh sha-<commit>` dans `~/mcjordan-cloud`.
- Version en ligne : `grep WEB_TAG .env`, ou le pied de page du site.
- Les alertes (site injoignable, lenteur, certificat à moins de 14 jours) sont dans `prometheus/rules.yml`.

La sonde tourne sur le même serveur que le site : elle ne voit pas une coupure réseau du VPS lui-même.
