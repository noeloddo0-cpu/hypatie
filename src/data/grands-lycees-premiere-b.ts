import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Première spécialité.
 * Seconde moitié : chapitres 5 à 8.
 */
export const grandsLyceesPremiereB: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-trigonometrie": [
    {
      title: "Problème type LLG — Équation trigonométrique et somme des solutions",
      prompt: r`On cherche à résoudre dans $[0\,;\,2\pi[$ l'équation
$$2\sin^2 x - 3\sin x + 1 = 0.$$

1. On pose $X = \sin x$. Résoudre l'équation $2X^2 - 3X + 1 = 0$.
2. En déduire que l'équation initiale équivaut à $\sin x = \frac12$ ou $\sin x = 1$.
3. Résoudre chacune de ces deux équations dans $[0\,;\,2\pi[$ et donner l'ensemble $S$ des solutions.
4. Calculer la somme des éléments de $S$ divisée par $\pi$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.5, tolerance: 0 },
      hint: "2X² − 3X + 1 = (2X − 1)(X − 1). Attention : sin x = 1 n'a qu'une seule solution dans [0 ; 2π[, à savoir π/2.",
      solution: r`1. Le discriminant de $2X^2 - 3X + 1$ vaut $9 - 8 = 1$, d'où $X = \frac{3 - 1}{4} = \frac12$ ou $X = \frac{3 + 1}{4} = 1$. Donc $2X^2 - 3X + 1 = 2\left(X - \frac12\right)(X - 1)$.

2. L'équation $2\sin^2 x - 3\sin x + 1 = 0$ équivaut donc à $\sin x = \frac12$ ou $\sin x = 1$.

3. Dans $[0\,;\,2\pi[$ : $\sin x = \frac12$ équivaut à $x = \frac{\pi}{6}$ ou $x = \frac{5\pi}{6}$ ; $\sin x = 1$ équivaut à $x = \frac{\pi}{2}$. Ainsi
$$S = \left\{\frac{\pi}{6}\,;\,\frac{\pi}{2}\,;\,\frac{5\pi}{6}\right\}.$$

4. La somme des solutions vaut $\frac{\pi}{6} + \frac{\pi}{2} + \frac{5\pi}{6} = \frac{\pi + 3\pi + 5\pi}{6} = \frac{9\pi}{6} = \frac{3\pi}{2}$. Divisée par $\pi$, elle donne $\frac32 = 1{,}5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Trigonométrie", "Équation trigonométrique", "Changement de variable"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Calcul de sin(3x) à partir de cos x",
      prompt: r`Soit $x$ un réel appartenant à $[0\,;\,\pi]$ tel que $\cos x = \frac35$.

1. Justifier que $\sin x = \frac45$.
2. Calculer $\cos(2x)$ et $\sin(2x)$ en fonction de $\cos x$ et $\sin x$.
3. En utilisant $\sin(3x) = \sin(2x + x)$, montrer que
$$\sin(3x) = \sin(2x)\cos x + \cos(2x)\sin x,$$
puis calculer la valeur exacte de $\sin(3x)$.
4. Donner la valeur décimale de $\sin(3x)$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.352, tolerance: 0.002 },
      hint: "cos(2x) = 2cos²x − 1 et sin(2x) = 2 sin x cos x. Pour sin(3x), remplace par les valeurs exactes : (24/25)(3/5) + (−7/25)(4/5).",
      solution: r`1. On sait que $\cos^2 x + \sin^2 x = 1$, donc $\sin^2 x = 1 - \left(\frac35\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}$. Comme $x \in [0\,;\,\pi]$, on a $\sin x \ge 0$, d'où $\sin x = \frac45$.

2. $\cos(2x) = 2\cos^2 x - 1 = 2 \times \frac{9}{25} - 1 = \frac{18}{25} - \frac{25}{25} = -\frac{7}{25}$. Et $\sin(2x) = 2\sin x\cos x = 2 \times \frac45 \times \frac35 = \frac{24}{25}$.

3. $\sin(3x) = \sin(2x + x) = \sin(2x)\cos x + \cos(2x)\sin x = \frac{24}{25} \times \frac35 + \left(-\frac{7}{25}\right) \times \frac45 = \frac{72}{125} - \frac{28}{125} = \frac{44}{125}$.

4. $\frac{44}{125} = 0{,}352$. Donc $\sin(3x) = 0{,}352$.`,
      difficulty: 4,
      points: 5,
      skills: ["Trigonométrie", "Formules de duplication", "Formules d'addition"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-produit-scalaire": [
    {
      title: "Problème type LLG — Longueurs et angle dans un triangle",
      prompt: r`Soit $ABC$ un triangle tel que $AB = 5$, $AC = 3$ et $BC = 7$.

1. En utilisant l'identité $BC^2 = \|\overrightarrow{BC}\|^2$ avec $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, développer $BC^2$ et montrer que
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$
2. En déduire la valeur du produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.
3. Calculer $\cos\widehat{BAC}$, puis la mesure en radians de l'angle $\widehat{BAC}$.
4. Donner la valeur exacte (ou décimale) du produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -7.5, tolerance: 0 },
      hint: "BC² = (AC − AB)² = AC² + AB² − 2 AB·AC. Remplace par 49, 9 et 25, puis isole AB·AC.",
      solution: r`1. $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, donc
$$BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = AC^2 + AB^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

2. En remplaçant : $49 = 25 + 9 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$, soit $49 = 34 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$. Ainsi $2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 34 - 49 = -15$ et $\overrightarrow{AB}\cdot\overrightarrow{AC} = -\frac{15}{2} = -7{,}5$.

3. $\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC} = 5 \times 3 \times \cos\widehat{BAC} = 15\cos\widehat{BAC}$. Donc $\cos\widehat{BAC} = \frac{-7{,}5}{15} = -\frac12$. Dans $[0\,;\,\pi]$, l'angle dont le cosinus vaut $-\frac12$ est $\widehat{BAC} = \frac{2\pi}{3}$ (soit $120^\circ$).

4. Le produit scalaire vaut $\overrightarrow{AB}\cdot\overrightarrow{AC} = -\frac{15}{2} = -7{,}5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Produit scalaire", "Théorème d'Al-Kashi", "Angle géométrique"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Triangle rectangle isocèle et cercle circonscrit",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(4\,;\,1)$ et $C(2\,;\,5)$.

1. Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis leur produit scalaire. En déduire la nature du triangle $ABC$.
2. Calculer les longueurs $AB$ et $AC$, puis l'aire du triangle $ABC$.
3. Montrer que le milieu $O$ de $[BC]$ est le centre du cercle circonscrit au triangle $ABC$, et calculer le rayon $R$ de ce cercle.
4. Donner la valeur exacte de $R^2$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "AB = (3 ; −1), AC = (1 ; 3). Leur produit scalaire est nul. Dans un triangle rectangle, le cercle circonscrit a pour diamètre l'hypoténuse BC.",
      solution: r`1. $\overrightarrow{AB} = (4 - 1\,;\,1 - 2) = (3\,;\,-1)$ et $\overrightarrow{AC} = (2 - 1\,;\,5 - 2) = (1\,;\,3)$. Leur produit scalaire vaut $\overrightarrow{AB}\cdot\overrightarrow{AC} = 3 \times 1 + (-1) \times 3 = 0$. Les droites $(AB)$ et $(AC)$ sont donc perpendiculaires en $A$ : le triangle $ABC$ est rectangle en $A$. De plus $AB = \sqrt{9 + 1} = \sqrt{10}$ et $AC = \sqrt{1 + 9} = \sqrt{10}$, donc il est isocèle en $A$ : $ABC$ est un triangle rectangle isocèle en $A$.

2. $AB = AC = \sqrt{10}$. L'aire vaut $\mathcal{A} = \frac12 \times AB \times AC = \frac12 \times \sqrt{10} \times \sqrt{10} = 5$.

3. Le milieu de $[BC]$ est $O\left(\frac{4+2}{2}\,;\,\frac{1+5}{2}\right) = (3\,;\,3)$. Dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit. On vérifie : $OB = \sqrt{(4-3)^2 + (1-3)^2} = \sqrt{1 + 4} = \sqrt5$, $OC = \sqrt{(2-3)^2 + (5-3)^2} = \sqrt{1 + 4} = \sqrt5$ et $OA = \sqrt{(1-3)^2 + (2-3)^2} = \sqrt{4 + 1} = \sqrt5$. Les trois sommets sont à la même distance $\sqrt5$ de $O$. Le rayon vaut donc $R = \sqrt5$.

4. $R^2 = (\sqrt5)^2 = 5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Produit scalaire", "Géométrie repérée", "Cercle circonscrit", "Triangle rectangle"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-probabilites-conditionnelles": [
    {
      title: "Problème type LLG — Arbre pondéré et probabilité conditionnelle",
      prompt: r`Une usine produit des ampoules sur deux machines $A$ et $B$. La machine $A$ fournit $60\,\%$ de la production totale et la machine $B$ fournit le reste. On sait que $2\,\%$ des ampoules produites par $A$ sont défectueuses et que $5\,\%$ de celles produites par $B$ sont défectueuses. On prélève une ampoule au hasard dans la production. On note $A$ l'événement « l'ampoule provient de la machine $A$ » et $D$ l'événement « l'ampoule est défectueuse ».

1. Recopier et compléter un arbre pondéré décrivant la situation.
2. Calculer $P(A \cap D)$ et $P(B \cap D)$, puis en déduire $P(D)$.
3. L'ampoule prélevée est défectueuse. Calculer la probabilité qu'elle provienne de la machine $A$, c'est-à-dire $P_D(A)$.
4. Donner la valeur exacte (fraction ou décimale) de $P_D(A)$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.375, tolerance: 0 },
      hint: "P(D) = P(A ∩ D) + P(B ∩ D) = 0,6 × 0,02 + 0,4 × 0,05. Puis P_D(A) = P(A ∩ D)/P(D).",
      solution: r`1. Arbre pondéré : de la racine partent $A$ (probabilité $0{,}6$) et $B$ (probabilité $0{,}4$). De $A$ partent $D$ (probabilité $0{,}02$) et $\overline D$ (probabilité $0{,}98$). De $B$ partent $D$ (probabilité $0{,}05$) et $\overline D$ (probabilité $0{,}95$).

2. $P(A \cap D) = P(A) \times P_A(D) = 0{,}6 \times 0{,}02 = 0{,}012$. De même $P(B \cap D) = 0{,}4 \times 0{,}05 = 0{,}020$. Comme $A$ et $B$ forment une partition de l'univers, $P(D) = P(A \cap D) + P(B \cap D) = 0{,}012 + 0{,}020 = 0{,}032$.

3. Par définition d'une probabilité conditionnelle :
$$P_D(A) = \frac{P(A \cap D)}{P(D)} = \frac{0{,}012}{0{,}032} = \frac{12}{32} = \frac38.$$

4. $P_D(A) = \frac38 = 0{,}375$.`,
      difficulty: 4,
      points: 5,
      skills: ["Probabilités conditionnelles", "Arbre pondéré", "Formule des probabilités composées"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Trois lancers de dé, conditionnement",
      prompt: r`On lance trois fois de suite un dé cubique équilibré, de façon indépendante. On note $X$ la variable aléatoire égale au nombre de fois où le $6$ est apparu.

1. Justifier que $X$ suit une loi binomiale dont on précisera les paramètres.
2. Calculer $P(X = 0)$, $P(X = 2)$ et $P(X \ge 1)$.
3. On sait que le $6$ est apparu au moins une fois. Montrer que la probabilité que le $6$ soit apparu exactement deux fois vaut
$$\frac{P(X = 2)}{P(X \ge 1)}.$$
4. Donner la valeur de cette probabilité, arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.165, tolerance: 0.002 },
      hint: "P(X = k) = C(3, k)(1/6)^k(5/6)^(3−k). Pour la question 4, pense que l'événement {X = 2} est inclus dans {X ≥ 1}.",
      solution: r`1. On répète $3$ fois la même expérience (lancer un dé) de façon indépendante ; chaque lancer donne un succès (obtenir $6$) de probabilité $\frac16$. Donc $X$ suit la loi binomiale $\mathcal{B}\left(3\,;\,\frac16\right)$.

2. $P(X = 0) = \left(\frac56\right)^3 = \frac{125}{216}$. $P(X = 2) = \binom32\left(\frac16\right)^2\frac56 = 3 \times \frac{1}{36} \times \frac56 = \frac{15}{216} = \frac{5}{72}$. Enfin $P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{125}{216} = \frac{91}{216}$.

3. L'événement $\{X = 2\}$ est inclus dans $\{X \ge 1\}$, donc $\{X = 2\} \cap \{X \ge 1\} = \{X = 2\}$. La probabilité conditionnelle cherchée est donc
$$P_{\{X \ge 1\}}(X = 2) = \frac{P(X = 2 \cap X \ge 1)}{P(X \ge 1)} = \frac{P(X = 2)}{P(X \ge 1)} = \frac{5/72}{91/216} = \frac{5}{72} \times \frac{216}{91} = \frac{15}{91}.$$

4. $\frac{15}{91} \approx 0{,}1648$, soit environ $0{,}165$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Loi binomiale", "Probabilité conditionnelle", "Événements inclus"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-variables-aleatoires": [
    {
      title: "Problème type LLG — Loi binomiale, espérance et variance",
      prompt: r`On répète $5$ fois de façon indépendante une expérience qui réussit avec la probabilité $p = \frac13$. Soit $X$ la variable aléatoire égale au nombre de réussites.

1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.
2. Calculer la probabilité $P(X = 0)$, puis en déduire $P(X \ge 1)$.
3. Calculer l'espérance $E(X)$ et la variance $V(X)$.
4. Donner la valeur de $P(X \ge 1)$, arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.868, tolerance: 0.002 },
      hint: "P(X = 0) = (2/3)^5 = 32/243. Donc P(X ≥ 1) = 1 − 32/243 = 211/243.",
      solution: r`1. On répète $5$ fois la même expérience, de façon indépendante, avec la même probabilité de réussite $p = \frac13$. Donc $X$ suit la loi binomiale $\mathcal{B}\left(5\,;\,\frac13\right)$.

2. $P(X = 0) = \left(\frac23\right)^5 = \frac{32}{243}$. Comme les événements $\{X = 0\}$ et $\{X \ge 1\}$ sont contraires, $P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{32}{243} = \frac{211}{243}$.

3. $E(X) = np = 5 \times \frac13 = \frac53$ et $V(X) = np(1 - p) = 5 \times \frac13 \times \frac23 = \frac{10}{9}$.

4. $\frac{211}{243} \approx 0{,}8683$, donc $P(X \ge 1) \approx 0{,}868$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Loi binomiale", "Espérance", "Variance", "Événement contraire"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Loi d'un gain et jeu équitable",
      prompt: r`Une urne contient $2$ boules rouges et $3$ boules noires, indiscernables au toucher. Un joueur tire simultanément deux boules de l'urne. Il gagne $3$ euros par boule rouge obtenue et perd $1$ euro par boule noire obtenue. Soit $G$ la variable aléatoire égale au gain algébrique du joueur (en euros).

1. Quelles sont les valeurs possibles de $G$ ?
2. Montrer que $P(G = 6) = \frac{1}{10}$, $P(G = 2) = \frac{3}{5}$ et $P(G = -2) = \frac{3}{10}$.
3. Calculer l'espérance $E(G)$. Le jeu est-il favorable au joueur ?
4. Donner la valeur exacte (fraction ou décimale) de $E(G)$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.2, tolerance: 0 },
      hint: "Il y a C(5,2) = 10 paires possibles. Pour une rouge et une noire : 2 × 3 = 6 paires. Les gains sont 6 (deux rouges), 2 (une rouge, une noire) et −2 (deux noires).",
      solution: r`1. Avec deux boules rouges, le gain vaut $2 \times 3 = 6$ euros. Avec une rouge et une noire : $3 - 1 = 2$ euros. Avec deux noires : $-2$ euros. Donc $G$ prend les valeurs $6$, $2$ et $-2$.

2. Il y a $\binom52 = 10$ paires de boules équiprobables. Deux rouges : $\binom22 = 1$ paire, donc $P(G = 6) = \frac{1}{10}$. Une rouge et une noire : $2 \times 3 = 6$ paires, donc $P(G = 2) = \frac{6}{10} = \frac35$. Deux noires : $\binom32 = 3$ paires, donc $P(G = -2) = \frac{3}{10}$. On vérifie : $\frac{1}{10} + \frac{6}{10} + \frac{3}{10} = 1$.

3. $E(G) = 6 \times \frac{1}{10} + 2 \times \frac{6}{10} + (-2) \times \frac{3}{10} = \frac{6 + 12 - 6}{10} = \frac{12}{10} = 1{,}2$. Comme $E(G) > 0$, le jeu est favorable au joueur (il gagne en moyenne $1{,}20$ euro par partie).

4. $E(G) = \frac65 = 1{,}2$.`,
      difficulty: 4,
      points: 5,
      skills: ["Variable aléatoire", "Loi de probabilité", "Combinaisons", "Espérance"],
      source: SOURCE,
    },
  ],
};
