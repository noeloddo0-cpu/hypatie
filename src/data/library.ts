import type { LevelId } from "./types";

export type SourceKind = "officiel" | "annales" | "cours" | "outils" | "culture";

export interface SourceItem {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: SourceKind;
  levels: LevelId[];
  description: string;
}

export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  officiel: "Textes officiels",
  annales: "Annales & sujets",
  cours: "Cours & exercices",
  outils: "Outils",
  culture: "Culture mathématique",
};

/**
 * Bibliothèque de sources publiques. Hypatie ne recopie pas les sujets protégés :
 * les DS et exercices de l'application sont originaux, calibrés au niveau des
 * grands lycées, et renvoient vers ces ressources pour s'entraîner sur de vrais sujets.
 */
export const library: SourceItem[] = [
  {
    id: "bo-2026",
    title: "Bulletin officiel 2026 — programmes de mathématiques",
    publisher: "Ministère de l'Éducation nationale",
    url: "https://www.education.gouv.fr/bo/2026/Hebdo14",
    kind: "officiel",
    levels: ["seconde", "premiere", "terminale"],
    description:
      "Textes des nouveaux programmes de Seconde, Première et Terminale (publiés au BO du 2 avril 2026, applicables en Seconde et Première à la rentrée 2026, en Terminale à la rentrée 2027).",
  },
  {
    id: "eduscol",
    title: "Éduscol — Mathématiques, voie générale",
    publisher: "Éduscol",
    url: "https://eduscol.education.fr/",
    kind: "officiel",
    levels: ["seconde", "premiere", "terminale", "expertes"],
    description:
      "Ressources d'accompagnement, programmes et documents officiels pour la voie générale, y compris l'option Maths expertes.",
  },
  {
    id: "bo-expertes-2019",
    title: "Programme de Maths expertes (BO spécial n° 8, 2019)",
    publisher: "Ministère de l'Éducation nationale",
    url: "https://www.education.gouv.fr/bo/19/Special8/MENE1921270A.htm",
    kind: "officiel",
    levels: ["expertes"],
    description:
      "Programme de l'enseignement optionnel de mathématiques expertes : nombres complexes, arithmétique, graphes et matrices. Toujours en vigueur.",
  },
  {
    id: "apmep",
    title: "APMEP — annales du baccalauréat",
    publisher: "Association des professeurs de mathématiques de l'enseignement public",
    url: "https://www.apmep.fr/-Annales-Bac-",
    kind: "annales",
    levels: ["seconde", "premiere", "terminale"],
    description:
      "Annales des épreuves de mathématiques du baccalauréat (spécialité, épreuve anticipée pour les anciens programmes) avec corrigés : idéal pour prolonger les DS blancs d'Hypatie.",
  },
  {
    id: "llg",
    title: "Lycée Louis-le-Grand — « Mathématiques : du lycée aux CPGE scientifiques »",
    publisher: "Lycée Louis-le-Grand (Paris)",
    url: "https://louislegrand.fr/wp-content/uploads/2023/09/EXOS-TERMINALE3-3-AVECDESSIN-2-1.pdf",
    kind: "annales",
    levels: ["seconde", "premiere", "terminale", "expertes"],
    description:
      "Document libre rédigé par des professeurs de Louis-le-Grand pour les élèves qui veulent dépasser le programme de Terminale : exercices d'approfondissement avec dessins et corrigés, dans l'esprit des devoirs des grands lycées. Les problèmes « type LLG / Henry-IV » d'Hypatie sont des créations originales calibrées sur ce niveau, sans recopier de sujets protégés.",
  },
  {
    id: "henri4",
    title: "Lycée Henri-IV — livrets de travail et lectures conseillées",
    publisher: "Lycée Henri-IV (Paris)",
    url: "https://lycee-henri4.com/lectures-conseillees",
    kind: "cours",
    levels: ["seconde", "premiere", "terminale", "expertes"],
    description:
      "La page officielle de Henri-IV met en ligne les livrets de travail conseillés avant l'entrée en Seconde, en Première et en Terminale (spécialité mathématiques) : exercices classés par étoiles, souvent avec corrigés. Ce sont de vrais sujets d'entraînement du niveau des grands lycées, à compléter par les problèmes inédits d'Hypatie.",
  },
  {
    id: "livret-henri4-llg-3e-2nde",
    title: "Livret 3e → 2nde — Henri-IV et Louis-le-Grand",
    publisher: "Lycées Henri-IV et Louis-le-Grand (Paris)",
    url: "https://lycee-henri4.com/wp-content/uploads/2023/06/Livret-3eme-2nde.pdf",
    kind: "annales",
    levels: ["seconde"],
    description:
      "Livret d'exercices de mathématiques proposé aux futurs élèves de Seconde des lycées Henri-IV et Louis-le-Grand : une sélection d'exercices exigeants classés par thèmes et par difficulté (de une à quatre étoiles), avec les corrections de presque tous les exercices. Idéal pour tester son niveau « grand lycée » avant la Seconde.",
  },
  {
    id: "livret-henri4-2nde-1re",
    title: "Livret 2nde → 1re — Lycée Henri-IV",
    publisher: "Lycée Henri-IV (Paris)",
    url: "https://lycee-henri4.com/wp-content/uploads/2024/07/Livret-2nde-1ere-2024-07.pdf",
    kind: "annales",
    levels: ["premiere"],
    description:
      "Livret de travail pour l'entrée en Première spécialité mathématiques à Henri-IV : exercices de calcul, d'algèbre, de géométrie et d'analyse, avec corrigés, pour consolider la Seconde et prendre de l'avance sur le programme de Première.",
  },
  {
    id: "livret-henri4-1re-tle",
    title: "Livret 1re → Terminale — Lycée Henri-IV",
    publisher: "Lycée Henri-IV (Paris)",
    url: "https://lycee-henri4.com/wp-content/uploads/2024/07/Livret-1ere-Term-Finale-2024-.pdf",
    kind: "annales",
    levels: ["terminale"],
    description:
      "Livret de travail pour l'entrée en Terminale spécialité mathématiques à Henri-IV : exercices exigeants sur les suites, l'analyse, la trigonométrie, la géométrie dans l'espace et les probabilités, avec corrigés, pour réviser tout le programme de Première avant la Terminale.",
  },
  {
    id: "maths-et-tiques",
    title: "Maths et tiques — cours et exercices en vidéo",
    publisher: "Yvan Monka",
    url: "https://www.maths-et-tiques.fr/",
    kind: "cours",
    levels: ["seconde", "premiere", "terminale"],
    description:
      "Cours structurés, exercices corrigés et vidéos pour tous les niveaux du lycée. Très utile pour revoir une méthode d'un chapitre en autonomie.",
  },
  {
    id: "bibmath",
    title: "Bibm@th — mathématiques pour tous",
    publisher: "Bibm@th",
    url: "https://www.bibmath.net/",
    kind: "cours",
    levels: ["premiere", "terminale", "expertes"],
    description:
      "Encyclopédie mathématique, cours, exercices et forums : pour approfondir les notions de Terminale et de Maths expertes (complexes, arithmétique, matrices).",
  },
  {
    id: "geogebra",
    title: "GeoGebra — calculatrice graphique et géométrie dynamique",
    publisher: "GeoGebra",
    url: "https://www.geogebra.org/",
    kind: "outils",
    levels: ["seconde", "premiere", "terminale"],
    description:
      "Pour conjecturer le signe d'un trinôme, étudier une fonction, visualiser un produit scalaire ou une figure dans l'espace. À utiliser après avoir cherché par soi-même.",
  },
  {
    id: "wolframalpha",
    title: "WolframAlpha — moteur de calcul symbolique",
    publisher: "Wolfram Research",
    url: "https://www.wolframalpha.com/",
    kind: "outils",
    levels: ["premiere", "terminale", "expertes"],
    description:
      "Pour vérifier une dérivée, une factorisation, une limite ou une intégrale. À réserver à la vérification : en DS, seule la rédaction compte.",
  },
  {
    id: "france-ioi",
    title: "France-IOI — apprendre la programmation",
    publisher: "France-IOI",
    url: "https://www.france-ioi.org/",
    kind: "outils",
    levels: ["seconde", "premiere", "terminale"],
    description:
      "Parcours progressifs en Python et en algorithmique pour compléter le chapitre d'algorithmique de Seconde et les automatismes de Première.",
  },
  {
    id: "animath",
    title: "Animath — pour aller plus loin en maths",
    publisher: "Association Animath",
    url: "https://www.animath.fr/",
    kind: "culture",
    levels: ["seconde", "premiere", "terminale", "expertes"],
    description:
      "Olympiades, stages, rallyes et problèmes de recherche : pour les élèves qui veulent se dépasser et préparer les concours ou les CPGE.",
  },
  {
    id: "culturemaths",
    title: "CultureMATH — la culture mathématique au quotidien",
    publisher: "ENS Paris / DGESCO",
    url: "https://culturemath.ens.fr/",
    kind: "culture",
    levels: ["seconde", "premiere", "terminale", "expertes"],
    description:
      "Articles, dossiers et conférences sur l'histoire et les applications des mathématiques : de quoi nourrir l'oral, les TPE et la curiosité.",
  },
  {
    id: "oeis",
    title: "OEIS — encyclopédie en ligne des suites d'entiers",
    publisher: "The OEIS Foundation",
    url: "https://oeis.org/",
    kind: "culture",
    levels: ["premiere", "terminale", "expertes"],
    description:
      "Pour reconnaître une suite de nombres et découvrir les mathématiques qui se cachent derrière : un complément idéal au chapitre sur les suites.",
  },
  {
    id: "llg-poly-corrige",
    title: "Poly LLG — corrigé complet (561 exercices)",
    publisher: "Collectif d'élèves et de professeurs — hébergé par WikiPrépa",
    url: "https://wikiprepa.fr/poly-llg-corrige",
    kind: "annales",
    levels: ["terminale", "expertes"],
    description:
      "Corrigé complet du polycopié « Mathématiques : du lycée aux CPGE scientifiques » des lycées Louis-le-Grand et Henri-IV : 12 chapitres (bases, analyse, probabilités, complexes, arithmétique) et 561 exercices classés de 1 à 5 étoiles, à travailler en Terminale pour viser le niveau des meilleurs élèves et des CPGE.",
  },
  {
    id: "poly-saint-louis",
    title: "Polycopié Saint-Louis — transition Terminale → CPGE (MPSI, MP2I, PCSI)",
    publisher: "Lycée Saint-Louis (Paris) — hébergé par WikiPrépa",
    url: "https://wikiprepa.fr/poly-saint-louis-corrige-transition-mpsi-pcsi-mp2i",
    kind: "annales",
    levels: ["terminale"],
    description:
      "Exercices de rentrée du lycée Saint-Louis, entièrement au programme de Terminale (algèbre, inégalités, limites, suites, fonctions usuelles, géométrie), avec corrigé officiel : une excellente étape intermédiaire entre les exercices de Terminale et le poly LLG.",
  },
  {
    id: "troesch-llg",
    title: "Cours de mathématiques de CPGE — Alain Troesch (Louis-le-Grand)",
    publisher: "Alain Troesch, professeur au lycée Louis-le-Grand",
    url: "http://alain.troesch.free.fr/",
    kind: "cours",
    levels: ["terminale", "expertes"],
    description:
      "Cours complets et rigoureux de MPSI et MP2I rédigés à Louis-le-Grand et librement consultables : fondements et logique, algèbre, analyse. Pour les élèves de Terminale ou de Maths expertes qui veulent découvrir le niveau et le style des grands lycées et des CPGE.",
  },
];
