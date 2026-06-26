
# 🐳 Dockerfile de zéro à prod : les 7 erreurs des débutants

> Le Dockerfile que tout débutant écrit naturellement fonctionne — c'est justement le piège. Il est lent à reconstruire, trop lourd, et dangereux en production. Ce dépôt corrige ces 7 erreurs une par une, avec un avant/après concret pour chacune, expliqué pour quelqu'un qui n'a **jamais touché Docker**.

## 📊 Le résultat en un coup d'œil

| | Avant | Après | Gain |
|---|---|---|---|
| **Poids de l'image** | ~1,1 Go | ~90 Mo | -92% |
| **Rebuild après un changement de code** | ~30 secondes | ~0,1 seconde | -99% |
| **Secrets dans l'image** | Exposés en clair | Aucun | ✅ |
| **Utilisateur d'exécution** | `root` (administrateur) | utilisateur dédié, sans privilège | ✅ |
| **Outils de build dans l'image finale** | Présents | Absents (multi-stage) | ✅ |

## 🎯 À qui s'adresse ce dépôt

À toute personne qui sait qu'un Dockerfile "qui marche" n'est pas la même chose qu'un Dockerfile "bien fait", et qui veut comprendre *pourquoi*, pas seulement copier-coller une solution.

Aucun prérequis Docker n'est nécessaire — seulement Docker Desktop installé sur ta machine ([guide d'installation officiel](https://www.docker.com/products/docker-desktop/)).

## 📖 Le guide complet

👉 **[Lire le guide pas-à-pas (GUIDE.md)](./GUIDE.md)** — les 7 erreurs expliquées une par une, avec analogies, code commenté ligne par ligne, et commandes à reproduire chez toi.

## 🗂️ Structure du dépôt

```
.
├── GUIDE.md              ← Le tutoriel complet, niveau zéro absolu
├── before/               ← Le Dockerfile naïf, avec les 7 erreurs (testable)
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── after/                ← Le Dockerfile corrigé, multi-stage (testable)
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── app.js
│   └── package.json
└── articles/             ← Versions adaptées pour Dev.to/Hashnode et LinkedIn
```

## 🚀 Tester toi-même en 2 minutes

```bash
# Cloner le dépôt
git clone https://github.com/TON-USERNAME/dockerfile-7-erreurs.git
cd dockerfile-7-erreurs

# Tester la version naïve (avant)
cd before
docker build -t mon-app-naive .
docker image ls mon-app-naive
docker run -p 3000:3000 mon-app-naive
# → ouvre http://localhost:3000

# Tester la version corrigée (après)
cd ../after
docker build -t mon-app-final .
docker image ls mon-app-final
docker run -p 3000:3000 mon-app-final
# → ouvre http://localhost:3000
```

Compare les deux résultats de `docker image ls` pour voir la différence de poids de tes propres yeux.

## 🧩 Les 7 erreurs couvertes

1. **Mauvais ordre des instructions** — le `COPY` du code source casse le cache à chaque modification
2. **`npm install` mal placé** — conséquence directe de l'erreur 1
3. **Absence de `.dockerignore`** — `node_modules`, `.git`, `.env` copiés dans l'image sans le vouloir
4. **Secrets écrits en dur** — une clé API dans le Dockerfile reste visible pour toujours, même après suppression
5. **Exécution en `root`** — l'application tourne avec les pleins pouvoirs administrateur par défaut
6. **Image de base trop lourde** — `node:20` (~1,1 Go) au lieu d'une alternative minimaliste
7. **Pas de multi-stage build** — les outils de développement restent dans l'image de production

Le détail de chaque erreur, son risque réel, et sa correction commentée ligne par ligne sont dans **[GUIDE.md](./GUIDE.md)**.

## 📝 Articles associés

Ce projet a aussi été rédigé sous forme d'articles : voir le dossier [`articles/`](./articles) pour les versions Dev.to/Hashnode et LinkedIn.

## 🔄 Pour aller plus loin

- Intégrer [Hadolint](https://github.com/hadolint/hadolint) (linter Dockerfile officiel) dans une pipeline CI/CD
- Scanner l'image finale avec [Trivy](https://github.com/aquasecurity/trivy) pour détecter les vulnérabilités connues (CVE)
- Explorer les images [Google Distroless](https://github.com/GoogleContainerTools/distroless), qui vont encore plus loin qu'Alpine

## 👤 Auteur

Alex — Cloud & DevSecOps Engineer, basé au Bénin. Je documente mes projets DevOps sur YouTube en français pour les ingénieurs francophones d'Afrique.

## 📄 Licence

Ce projet est sous licence MIT — voir [LICENSE](./LICENSE).

---

⭐ Si ce guide t'a aidé à comprendre Docker, n'hésite pas à mettre une étoile au dépôt !