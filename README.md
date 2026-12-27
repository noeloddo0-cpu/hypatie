# Hypatie — Maths du lycée

Carnet de révision de mathématiques pour tout le lycée, de la Seconde à la Terminale et aux Maths expertes. Application de bureau Windows (Tauri 2 + Rust) avec une interface React 19, TypeScript, Tailwind 4 et Animate UI. Tout fonctionne hors ligne : le compte, la progression et les réglages restent sur l'ordinateur.

## Ce que contient l'application

- **4 niveaux, 34 chapitres, 998 exercices de parcours + 34 260 exercices de cahier** : Seconde (programme 2026), Première spécialité (épreuve anticipée de juin 2027 : 2 h, coefficient 2, sans calculatrice, 6 points d'automatismes et 14 points d'exercices), Terminale spécialité (nouveau programme de la rentrée 2027) et Maths expertes (programme 2019). Chaque chapitre comporte 29 à 30 exercices de parcours : les exercices d'origine, 6 ajoutés une première fois, 2 problèmes « type LLG / Henry-IV », puis 15 exercices de la banque d'entraînement (QCM, choix multiples, réponses numériques, expressions, réponses courtes), sans changer la numérotation existante. S'y ajoutent les exercices du cahier d'entraînement (voir ci-dessous), soit 35 258 exercices au total.
- **Cours complets de niveau grands lycées, méthodes et exercices corrigés** pour chaque chapitre. Chaque leçon (10 à 12 sections, environ 25 000 à 90 000 caractères, soit plus de 1,8 million de caractères de cours au total) enchaîne introduction, définitions, propriétés et démonstrations rédigées, exemples et contre-exemples, « Erreurs fréquentes et pièges », une section « Approfondissement — niveau grands lycées (LLG / Henry-IV) » signalée par un badge, un « Formulaire — l'essentiel à connaître par cœur » et 7 fiches méthodes détaillées avec exemple rédigé. Les exercices (QCM, choix multiples, réponses numériques, expressions algébriques et réponses courtes) ont indices et **corrigés détaillés étape par étape** : chaque exercice dispose d'un corrigé rédigé qui refait le calcul, élimine les distracteurs d'un QCM, signale les pièges et se termine par une conclusion encadrée (998 corrigés, environ 1,21 million de caractères, répartis dans un fichier par chapitre sous `src/data/corriges/`).
- **Cahier d'entraînement par sous-partie** (onglet « Cahier » d'un chapitre) : le cours est repris tel quel, partie par partie puis sous-partie par sous-partie (chaque notion, chaque méthode, les approfondissements et les formulaires). Le cahier est **complet** : les 1 713 sous-parties des 34 chapitres sont couvertes, soit **34 260 exercices inédits** (20 par sous-partie : 5 par niveau, difficulté croissante de 1 à 4, dont 5 problèmes de niveau « grands lycées ») et leurs **34 260 corrigés détaillés séparés**, rangés à la fin de la sous-partie pour chercher seul avant de consulter. L'élève rédige sur feuille et ne saisit que la réponse finale (QCM, choix multiples, nombre, expression ou mot court) ; la série se lance en un clic et alimente la progression et les révisions espacées. Le compteur de l'onglet indique les sous-parties disponibles dans le chapitre (toutes le sont). Les données sont dans `src/data/cahier/` (plan `outline.ts`, banque et corrigés par chapitre dans `data/`, registre généré).
- **68 problèmes « type LLG / Henry-IV »** (2 par chapitre, difficulté à 4 barres) : des problèmes de synthèse inédits à questions enchaînées, rédigés dans l'esprit des devoirs des grands lycées parisiens (raisonnement par disjonction de cas, récurrence, TVI, convexité, intégration par parties, combinatoire, nombres complexes, matrices, graphes…). Ce sont des créations originales calibrées sur ce niveau, et non des copies de sujets officiels.
- **107 sujets chronométrés** : 68 DS de chapitre (deux par chapitre, le second construit avec les exercices les plus exigeants), 22 DS blancs, 4 épreuves anticipées blanches au format juin 2027, 3 concours blancs de Maths expertes et 10 devoirs types LLG / Henry-IV (2 en Seconde, 3 en Première, 3 en Terminale, 2 en Maths expertes), avec copie auto-sauvegardée, reprise possible et correction question par question.
- **Révisions espacées** : les exercices échoués ou réussis sont revus à 3, 7, 14, 30 puis 60 jours ; un échec ramène la révision au lendemain.
- **Statistiques** : activité sur 30 jours, précision, progression par niveau et par thème, chapitres à consolider.
- **Bibliothèque** de liens publics (textes officiels, annales APMEP, Éduscol, livrets de travail de Henri-IV et de Louis-le-Grand, ressources culturelles).
- **Compte local** protégé par un code secret (Argon2 côté Rust, empreinte FNV dans le repli navigateur) et **sauvegarde JSON** exportable / importable.
- **Réglages Animate UI** : rythme des animations (vif, naturel, posé) et réduction du mouvement, appliqués à toute l'interface.

## Développement

Prérequis : Node.js 20 ou plus, Rust stable (MSVC sur Windows) et les dépendances Tauri (WebView2 est présent sur Windows 11).

```bash
npm install            # dépendances front
npm run dev            # interface seule dans le navigateur (http://localhost:1420)
npm run tauri dev      # application de bureau complète (Rust + interface)
npm run build          # vérification TypeScript + build de production du front
npm run tauri build    # installeur Windows
```

Tests du moteur Rust (correction des réponses et révisions espacées) :

```bash
cd src-tauri
cargo test --lib
```

## Données

- En application de bureau : base SQLite `hypatie.db` dans le dossier de données de l'application (`%APPDATA%\fr.hypatie.app`).
- En mode navigateur (`npm run dev` sans Tauri) : clé `localStorage` `hypatie.local.v1`, avec un correcteur TypeScript équivalent à celui du Rust.

## Architecture

```
src/
  App.tsx              coquille : AnimateUIProvider, routes, transitions, boot
  state/AppContext.tsx contexte global (profil, routes, runner, réglages, actions)
  data/                programmes, chapitres, exercices, examens, bibliothèque
  data/corriges/       corrigés détaillés (un fichier par chapitre) et index global
  data/cahier/         cahier par sous-partie : plan du cours, banque et corrigés par chapitre
  lib/                 api Tauri/localStorage, correction, statistiques, examens
  components/          UI, overlays (Dialog, AlertDialog), MathText, Sidebar, runners
  screens/             Aujourd'hui, Parcours, Chapitre, Examens, Révisions, Stats,
                       Bibliothèque, Réglages, Onboarding
  styles.css           thème « carnet de maths » (Tailwind 4 + tokens)
src-tauri/
  src/lib.rs           commandes Tauri, SQLite, profil, révisions, sauvegarde
  src/grading.rs       moteur de correction (QCM, numérique, expression, texte)
```

Les animations suivent les règles Animate UI : press sur `scale.press` avec `spring.press`, jamais de mise à l'échelle au survol, transitions nommées, sorties animées avec `AnimatePresence`, mouvement réduit respecté via `useShouldReduceMotion`.
