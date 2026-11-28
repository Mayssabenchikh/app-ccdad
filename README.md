# app-ccdad

Petite API Node.js (Express) du mini-projet 11 « Chaîne CI/CD GitOps vers Kubernetes ».
Elle expose des métriques Prometheus utilisées par le déploiement canary (Argo Rollouts).

## Routes

| Route | Rôle |
| --- | --- |
| `/` | Nom de l'application et version (SHA du commit) |
| `/health` | Sonde de disponibilité pour Kubernetes |
| `/api/items` | Donnée métier (route cassée volontairement en v3) |
| `/metrics` | Compteur `http_requests_total` par chemin et code HTTP |

## Lancer en local

Prérequis : Node.js 22, Docker.

```bash
npm ci
npm run lint
npm test
npm start          # http://localhost:8080
```

## Image Docker

```bash
docker build -t app-ccdad:local .
docker run --rm -p 8080:8080 --read-only app-ccdad:local
```

Image multi-étapes, utilisateur non-root (UID 1000), sans npm dans l'image finale.

## Pipeline CI (`.github/workflows/ci.yml`)

Lint → tests → lint du Dockerfile → build → scan Trivy (bloque CRITICAL/HIGH) → push GHCR (tag = SHA)
→ mise à jour automatique de l'image dans le dépôt `config-ccdad`.

Secret requis dans GitHub (Settings → Secrets → Actions) : `CONFIG_REPO_TOKEN`
(jeton fine-grained limité au dépôt `config-ccdad`, Contents : Read and write).
Aucun secret n'est stocké dans ce dépôt.
