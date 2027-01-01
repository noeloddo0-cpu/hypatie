# Hypatie — Maths du lycée

Carnet de révision de mathématiques pour tout le lycée, de la Seconde à la Terminale et aux Maths expertes. Application de bureau Windows (Tauri 2 + Rust) avec une interface React 19, TypeScript, Tailwind 4 et Animate UI. Tout fonctionne hors ligne : le compte, la progression et les réglages restent sur l'ordinateur.

## Ce que contient l'application

- **4 niveaux, 46 chapitres, 998 exercices de parcours + 41 500 exercices de cahier** : Seconde (programme 2026), Première spécialité (épreuve anticipée de juin 2027 : 2 h, coefficient 2, sans calculatrice, 6 points d'automatismes et 14 points d'exercices), Terminale spécialité (nouveau programme de la rentrée 2027) et Maths expertes (programme 2019). Les 46 chapitres suivent la réorganisation conforme aux programmes en vigueur (BO 2026 pour la Seconde, la Première et la Terminale, programme 2019 pour les Maths expertes). 29 chapitres disposent d'un parcours de 29 à 60 exercices : les exercices d'origine, 6 ajoutés une première fois, 2 problèmes « type LLG / Henry-IV », puis 15 exercices de la banque d'entraînement (QCM, choix multiples, réponses numériques, expressions, réponses courtes), sans changer la numérotation existante. Les 17 chapitres créés par la réorganisation sont couverts par le cahier d'entraînement (voir ci-dessous). Au total, l'application réunit **42 498 exercices corrigés**.
- **Cours complets de niveau grands lycées, méthodes et exercices corrigés** pour chaque chapitre, soit plus de 2,4 millions de caractères de cours au total. Les 29 chapitres historiques enchaînent introduction, définitions, propriétés et démonstrations rédigées, exemples et contre-exemples, « Erreurs fréquentes et pièges », une section « Approfondissement — niveau grands lycées (LLG / Henry-IV) » signalée par un badge, un « Formulaire — l'essentiel à connaître par cœur » et 7 fiches méthodes détaillées avec exemple rédigé. Les 17 chapitres neufs proposent un cours rédigé multi-notions (parties, sous-parties, formulaire), complété par les exercices du cahier. Les exercices de parcours (QCM, choix multiples, réponses numériques, expressions algébriques et réponses courtes) ont indices et **corrigés détaillés étape par étape** : chaque exercice dispose d'un corrigé rédigé qui refait le calcul, élimine les distracteurs d'un QCM, signale les pièges et se termine par une conclusion encadrée (998 corrigés, environ 1,21 million de caractères, répartis dans un fichier par chapitre sous `src/data/corriges/`).
- **Cahier d'entraînement par sous-partie** (onglet « Cahier » d'un chapitre) : le cours est repris tel quel, partie par partie puis sous-partie par sous-partie (chaque notion, chaque méthode, les approfondissements et les formulaires). Le cahier est **complet** : les **2 075 sous-parties des 46 chapitres** sont couvertes, soit **41 500 exercices inédits** (20 par sous-partie, répartis sur 6 niveaux de difficulté : 4 exercices de difficulté 1, 4 de difficulté 2, 4 de difficulté 3, 4 de difficulté 4, 2 de difficulté 5 et 2 de difficulté 6 « Synthèse type bac ») et leurs **41 500 corrigés détaillés séparés** (environ 28 millions de caractères), rangés à la fin de la sous-partie pour chercher seul avant de consulter. L'élève rédige sur feuille et ne saisit que la réponse finale (QCM, choix multiples, nombre, expression ou mot court) ; la série se lance en un clic et alimente la progression et les révisions espacées. Le compteur de l'onglet indique les sous-parties disponibles dans le chapitre (toutes le sont). Les données sont dans `src/data/cahier/` (plan `outline.ts`, banque et corrigés par chapitre dans `data/`, registre généré). **Chargement à la demande** : le paquet JavaScript de l'application ne contient aucune donnée volumineuse. À la compilation, `vite-plugins/data-assets.mjs` sérialise les sources en fichiers JSON (`dist/data/`) : un catalogue (parcours, cours, exercices et examens, ≈ 6,3 Mo) et la banque d'énoncés du cahier (≈ 13,4 Mo), préchargés dans `index.html` et demandés en parallèle au démarrage, puis un fichier de corrigés par chapitre du cahier (46 fichiers, ≈ 28 Mo au total) et un fichier de corrigés par devoir type LLG / Henry-IV (240 fichiers, ≈ 2,6 Mo au total), téléchargés et mis en cache uniquement quand un corrigé est consulté (runner, onglet Corrigés, résultats d'examen, carnet d'erreurs).
- **68 problèmes « type LLG / Henry-IV »** dans les chapitres historiques : des problèmes de synthèse inédits à questions enchaînées, rédigés dans l'esprit des devoirs des grands lycées parisiens (raisonnement par disjonction de cas, récurrence, TVI, convexité, intégration par parties, combinatoire, nombres complexes, matrices, graphes…). Ce sont des créations originales calibrées sur ce niveau, et non des copies de sujets officiels. Dans le cahier, les deux exercices de difficulté 6 par sous-partie jouent le rôle de problèmes de synthèse type bac.
- **361 sujets chronométrés** : **230 devoirs type LLG / Henry-IV par chapitre** (cinq par chapitre, pour les 46 chapitres), 92 DS de chapitre (deux pour chacun des 46 chapitres ; pour les 17 chapitres neufs, les DS sont composés d'exercices du cahier d'entraînement, sans réutiliser ceux du premier DS), 22 DS blancs, 4 épreuves anticipées blanches au format juin 2027, 3 concours blancs de Maths expertes et 10 grands devoirs types LLG / Henry-IV transversaux (2 en Seconde, 3 en Première, 3 en Terminale, 2 en Maths expertes), avec copie auto-sauvegardée, reprise possible et correction question par question. L'écran Examens réunit les 230 devoirs de chapitre par niveau (un sélecteur de chapitre par niveau) et les 39 épreuves transversales (DS blancs, épreuves anticipées, concours blancs et grands devoirs) ; l'onglet « DS du chapitre » de chaque chapitre propose ses 5 devoirs LLG / Henry-IV et ses 2 DS express de 55 minutes.
- **230 devoirs type LLG / Henry-IV par chapitre (5 par chapitre)** : pour chaque chapitre, cinq sujets complets et progressifs — n°1 prise en main, n°2 entraînement, n°3 épreuve équilibrée, n°4 problème de synthèse avec réinvestissement d'un chapitre antérieur, n°5 défi grand lycée avec question « pour aller plus loin ». Chaque devoir comporte 3 ou 4 exercices, 10 à 15 questions notées séparément (barème de 0,5 à 4 points), 20 points au total, 75 à 150 minutes (192 sans calculatrice, 38 avec calculatrice), soit **2 782 questions** et leurs corrigés détaillés rédigés, embarqués dans l'application (`src/data/source/exam-papers/chapitres/`). Avec les 10 grands devoirs transversaux, l'application compte **240 devoirs type LLG / Henry-IV** (47 en Seconde, 63 en Première, 83 en Terminale, 47 en Maths expertes).
- **10 grands devoirs type LLG / Henry-IV transversaux au format « vraie copie »** : 3 exercices pour les deux sujets de Seconde, 4 pour les huit autres, soit **158 questions notées séparément** sur 20 points (barème par question, de 0,5 à 2 points) et 120 à 240 minutes selon le sujet. Chaque exercice suit un fil conducteur (logique et ensembles, suite homographique et suite auxiliaire, étude de $x^2 e^{-x}$ et intégration par parties, complexes et triangle équilatéral, congruences chinoises, matrices de Fibonacci, marche aléatoire sur un pentagone…) : un énoncé commun ouvre l'exercice, les questions s'enchaînent et peuvent être traitées dans l'ordre choisi, puis la copie est corrigée question par question (score acquis par exercice, réponse attendue, corrigé détaillé rédigé). Ce sont des **sujets originaux, non officiels**, calibrés sur le niveau des grands lycées parisiens : les énoncés réels protégés ne sont pas recopiés.
- **Explorer — tous les exercices au même endroit** : un écran unique regroupe les 42 498 exercices (parcours et cahier). La recherche plein texte ignore accents et majuscules et porte sur le titre, le chapitre, la sous-partie, le thème, le niveau, le type et l'énoncé ; les résultats sont classés par pertinence (titre, chapitre, thème, sous-partie, puis énoncé) et affichent un aperçu lisible de la question. Des tuiles par thème (Algèbre, Analyse, Géométrie, Probabilités, Algorithmique, Transversal) et des filtres (niveau, source, chapitre, difficulté, type, statut de maîtrise) affinent la sélection. Chaque exercice se fait seul, en séance au hasard (10, 20 ou 30) ou en composant sa propre séance (« Ajouter ») ; tout alimente la progression et les révisions.
- **Révisions espacées** : les exercices échoués ou réussis sont revus à 3, 7, 14, 30 puis 60 jours ; un échec ramène la révision au lendemain.
- **Statistiques** : activité sur 30 jours, précision, progression par niveau et par thème, chapitres à consolider.
- **Bibliothèque** de liens publics (textes officiels, annales APMEP, Éduscol, livrets de travail de Henri-IV et de Louis-le-Grand, ressources culturelles).
- **Compte local** (un prénom, aucune donnée envoyée en ligne) et **sauvegarde JSON** exportable / importable.
- **Réglages Animate UI** : thème clair, sombre ou qui suit le système (appliqué dès l'ouverture, sans éclair blanc), rythme des animations (vif, naturel, posé) et réduction du mouvement, appliqués à toute l'interface.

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
  data/index.ts        façade runtime : niveaux, chapitres, exercices, examens (données JSON)
  data/runtime/        chargement des instantanés JSON (catalogue et banque du cahier, en parallèle)
  data/paper-solutions.ts  corrigés des devoirs type LLG / Henry-IV, chargés à la demande par épreuve
  data/source/         sources de compilation (levels, exams, cahier) utilisées par le plugin Vite
  data/source/exam-papers/  devoirs type LLG / Henry-IV embarqués : 230 devoirs de chapitre
                       (chapitres/) et 10 grands devoirs transversaux (énoncés, barème, corrigés)
  data/exams.ts        alias des DS et résolution d'identifiants d'examen
  data/reorg/          réorganisation en 46 chapitres : réservoirs, plan, assemblage, cours neufs
  data/corriges/       corrigés détaillés du parcours (un fichier par chapitre) et index global
  data/cahier/         cahier par sous-partie : plan du cours, banque d'énoncés, solutions.ts
                       (corrigés chargés à la demande par chapitre) et registre généré
  lib/                 api Tauri/localStorage, correction, statistiques, examens, useExerciseSolution,
                       index et filtres de l'explorateur d'exercices
  components/          UI, overlays (Dialog, AlertDialog), MathText, SolutionText, Sidebar, runners
vite-plugins/
  data-assets.mjs      génère les instantanés JSON (catalogue, banque, corrigés par chapitre
                       et par devoir), précharge catalogue et banque dans index.html
                       et expose leurs URL via des modules virtuels virtual:hypatie-data/*
  screens/             Aujourd'hui, Explorer, Parcours, Chapitre, Examens, Révisions,
                       Stats, Bibliothèque, Réglages, Onboarding
  styles.css           thème « carnet de maths » (Tailwind 4 + tokens), thèmes clair et sombre
src-tauri/
  src/lib.rs           commandes Tauri, SQLite, profil, révisions, sauvegarde
  src/grading.rs       moteur de correction (QCM, numérique, expression, texte)
```

Les animations suivent les règles Animate UI : press sur `scale.press` avec `spring.press`, jamais de mise à l'échelle au survol, transitions nommées, sorties animées avec `AnimatePresence`, mouvement réduit respecté via `useShouldReduceMotion`.
