import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Première spécialité mathématiques, n°3 (révision générale).
 * Quatre exercices : second degré et inégalités ; suites et sommes ;
 * trigonométrie et produit scalaire ; probabilités conditionnelles et loi binomiale.
 */
export const grand1re3: Exam = {
  id: "grand-1re-3",
  levelId: "premiere",
  title: "Devoir type LLG / Henry-IV — Première spé n°3 (révision générale)",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : second degré et inégalités, suites et sommes, trigonométrie et produit scalaire, probabilités conditionnelles et loi binomiale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Révision générale",
    "Second degré",
    "Suites",
    "Produit scalaire",
    "Probabilités",
    "Loi binomiale",
  ],
  paper: [
    // ------------------------------------------------------------------
    // Exercice 1 — Second degré et inégalités (5 points)
    // ------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Second degré et inégalités",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -2x^2 + 6x + 8$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la forme canonique de $f(x)$. On donnera l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*(x-3/2)^2+25/2" },
          points: 1.5,
          solution: r`On commence par factoriser par le coefficient de $x^2$, qui vaut $-2$ :

$$f(x) = -2\left(x^2 - 3x\right) + 8.$$

On reconnaît le début du développement de $\left(x - \dfrac{3}{2}\right)^2 = x^2 - 3x + \dfrac{9}{4}$. Ainsi,

$$f(x) = -2\left[\left(x - \dfrac{3}{2}\right)^2 - \dfrac{9}{4}\right] + 8 = -2\left(x - \dfrac{3}{2}\right)^2 + \dfrac{9}{2} + 8 = -2\left(x - \dfrac{3}{2}\right)^2 + \dfrac{25}{2}.$$

La forme canonique de $f(x)$ est donc

$$f(x) = -2\left(x - \dfrac{3}{2}\right)^2 + \dfrac{25}{2}.$$

On vérifie en développant : $-2\left(x^2 - 3x + \dfrac{9}{4}\right) + \dfrac{25}{2} = -2x^2 + 6x - \dfrac{9}{2} + \dfrac{25}{2} = -2x^2 + 6x + 8$.`,
          skills: ["Second degré", "Forme canonique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f(x) = 0$.`,
          options: [
            r`$\{-1\,;\,4\}$`,
            r`$\{1\,;\,-4\}$`,
            r`$\{-2\,;\,4\}$`,
            r`$\left\{-\dfrac{1}{2}\,;\,4\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Le discriminant du trinôme $-2x^2 + 6x + 8$ est

$$\Delta = b^2 - 4ac = 6^2 - 4 \times (-2) \times 8 = 36 + 64 = 100.$$

Comme $\Delta > 0$, l'équation admet deux solutions réelles distinctes :

$$x_1 = \dfrac{-6 - \sqrt{100}}{2 \times (-2)} = \dfrac{-6 - 10}{-4} = 4, \qquad x_2 = \dfrac{-6 + \sqrt{100}}{-4} = \dfrac{-6 + 10}{-4} = -1.$$

On peut aussi vérifier que $f(x) = -2(x - 4)(x + 1)$. L'ensemble des solutions de l'équation $f(x) = 0$ est donc $\{-1\,;\,4\}$.`,
          skills: ["Second degré", "Discriminant", "Équation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En résolvant dans $\mathbb{R}$ l'inéquation $f(x) \geqslant 0$, déterminer le nombre d'entiers relatifs $n$ tels que $f(n) \geqslant 0$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 2, les racines de $f$ sont $-1$ et $4$. Comme le coefficient de $x^2$ est $-2 < 0$, le trinôme est positif entre ses racines et négatif à l'extérieur :

$$f(x) \geqslant 0 \iff x \in [-1\,;\,4].$$

Les entiers relatifs $n$ tels que $f(n) \geqslant 0$ sont donc

$$n \in \{-1\,;\,0\,;\,1\,;\,2\,;\,3\,;\,4\},$$

soit exactement $6$ entiers. On peut aussi vérifier directement : $f(-1) = 0$, $f(0) = 8$, $f(1) = 12$, $f(2) = 12$, $f(3) = 8$ et $f(4) = 0$, tandis que $f(-2) = -12 < 0$ et $f(5) = -12 < 0$.`,
          skills: ["Second degré", "Signe d'un trinôme", "Inéquation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`1) Démontrer que, pour tout réel $x$, $f(x) \leqslant \dfrac{25}{2}$. 2) En déduire le plus petit entier $m$ tel que $f(x) \leqslant m$ pour tout réel $x$.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.25,
          solution: r`1) D'après la forme canonique obtenue à la question 1,

$$f(x) = -2\left(x - \dfrac{3}{2}\right)^2 + \dfrac{25}{2}.$$

Or, pour tout réel $x$, $\left(x - \dfrac{3}{2}\right)^2 \geqslant 0$, donc $-2\left(x - \dfrac{3}{2}\right)^2 \leqslant 0$. En ajoutant $\dfrac{25}{2}$ aux deux membres, on obtient

$$f(x) \leqslant \dfrac{25}{2}.$$

L'égalité est atteinte pour $x = \dfrac{3}{2}$, et pour cette valeur $f\left(\dfrac{3}{2}\right) = \dfrac{25}{2} = 12{,}5$.

2) Le plus petit entier $m$ tel que $f(x) \leqslant m$ pour tout réel $x$ doit vérifier $m \geqslant 12{,}5$. Le plus petit entier satisfaisant cette condition est donc $m = 13$. En effet, $13 \geqslant 12{,}5$ convient, alors que $12 < 12{,}5 = f\left(\dfrac{3}{2}\right)$ ne convient pas.`,
          skills: ["Second degré", "Inégalités", "Forme canonique"],
        },
      ],
    },

    // ------------------------------------------------------------------
    // Exercice 2 — Suites : raison, terme général et sommes (5 points)
    // ------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suites : raison, terme général et sommes",
      statement: r`Soit $(u_n)$ la suite définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n - 3$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose, pour tout entier naturel $n$, $v_n = u_n - 3$. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme, puis calculer $v_4$.`,
          answer: { type: "numeric", value: 32, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout entier naturel $n$,

$$v_{n+1} = u_{n+1} - 3 = (2u_n - 3) - 3 = 2u_n - 6 = 2(u_n - 3) = 2v_n.$$

La suite $(v_n)$ est donc géométrique de raison $q = 2$. Son premier terme est

$$v_0 = u_0 - 3 = 5 - 3 = 2.$$

Ainsi, pour tout entier naturel $n$, $v_n = v_0 \times q^n = 2 \times 2^n = 2^{n+1}$. En particulier,

$$v_4 = 2 \times 2^4 = 2^5 = 32.$$

On vérifie : $u_1 = 2 \times 5 - 3 = 7$, $u_2 = 11$, $u_3 = 19$, $u_4 = 35$, donc $v_4 = u_4 - 3 = 32$.`,
          skills: ["Suites", "Suite géométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire l'expression de $u_n$ en fonction de $n$ pour tout entier naturel $n$ (on écrira la lettre $n$ dans l'expression).`,
          answer: { type: "expression", expected: "3+2^(n+1)", variable: "n" },
          points: 1.5,
          solution: r`D'après la question 1, $v_n = u_n - 3$, donc $u_n = v_n + 3$. Or $v_n = 2 \times 2^n = 2^{n+1}$. On en déduit que, pour tout entier naturel $n$,

$$u_n = 3 + 2^{n+1}.$$

Vérifions les premiers termes : $u_0 = 3 + 2^1 = 5$, $u_1 = 3 + 2^2 = 7$, $u_2 = 3 + 2^3 = 11$, ce qui est conforme à la définition de la suite. L'expression $u_n = 3 + 2 \times 2^n$ est bien sûr équivalente.`,
          skills: ["Suites", "Terme général"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Exprimer, pour tout entier naturel $n$, la somme $S_n = u_0 + u_1 + \dots + u_n$ en fonction de $n$ (on écrira la lettre $n$ dans l'expression).`,
          answer: { type: "expression", expected: "3*n+1+2^(n+2)", variable: "n" },
          points: 1.25,
          solution: r`En utilisant l'expression $u_k = 3 + 2^{k+1}$ pour $0 \leqslant k \leqslant n$, on a

$$S_n = \sum_{k=0}^{n} u_k = \sum_{k=0}^{n} \left(3 + 2^{k+1}\right) = 3(n+1) + \sum_{k=0}^{n} 2^{k+1}.$$

La somme $\sum_{k=0}^{n} 2^{k+1} = 2 + 2^2 + \dots + 2^{n+1}$ est la somme des $n+1$ premiers termes de la suite géométrique de premier terme $2$ et de raison $2$. D'après la formule de la somme d'une suite géométrique,

$$\sum_{k=0}^{n} 2^{k+1} = 2 \times \dfrac{2^{n+1} - 1}{2 - 1} = 2\left(2^{n+1} - 1\right) = 2^{n+2} - 2.$$

Par conséquent,

$$S_n = 3(n+1) + 2^{n+2} - 2 = 3n + 1 + 2^{n+2}.$$

Contrôle pour $n = 2$ : $S_2 = u_0 + u_1 + u_2 = 5 + 7 + 11 = 23$, et la formule donne $3 \times 2 + 1 + 2^4 = 6 + 1 + 16 = 23$.`,
          skills: ["Suites", "Somme", "Suite géométrique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n \geqslant 1000$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 2, $u_n \geqslant 1000 \iff 3 + 2^{n+1} \geqslant 1000 \iff 2^{n+1} \geqslant 997$. Les puissances de $2$ encadrant $997$ sont

$$2^9 = 512 < 997 < 1024 = 2^{10}.$$

Comme la suite $\left(2^{n+1}\right)$ est strictement croissante, la condition $2^{n+1} \geqslant 997$ équivaut à $n + 1 \geqslant 10$, soit $n \geqslant 9$. Ainsi, le plus petit entier naturel convenant est $n = 9$. On vérifie : $u_8 = 3 + 2^9 = 515 < 1000$ et $u_9 = 3 + 2^{10} = 1027 \geqslant 1000$.`,
          skills: ["Suites", "Puissances", "Inéquation"],
        },
      ],
    },

    // ------------------------------------------------------------------
    // Exercice 3 — Trigonométrie et produit scalaire (5 points)
    // ------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Trigonométrie et produit scalaire",
      statement: r`Dans le plan, $ABC$ est un triangle tel que $AB = 5$, $AC = 8$ et $\widehat{BAC} = \dfrac{\pi}{3}$. On note $I$ le milieu du segment $[BC]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la longueur $BC$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1,
          solution: r`On applique la formule d'Al-Kashi (conséquence de la définition du produit scalaire) dans le triangle $ABC$ :

$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$

Or $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, donc

$$BC^2 = 5^2 + 8^2 - 2 \times 5 \times 8 \times \dfrac{1}{2} = 25 + 64 - 40 = 49.$$

Comme $BC > 0$, on obtient $BC = \sqrt{49} = 7$.`,
          skills: ["Produit scalaire", "Al-Kashi", "Triangle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant le produit scalaire, calculer $\cos\widehat{ABC}$.`,
          answer: { type: "numeric", value: 1 / 7 },
          points: 1.25,
          solution: r`Par la formule du produit scalaire,

$$\overrightarrow{BA} \cdot \overrightarrow{BC} = BA \times BC \times \cos\widehat{ABC}.$$

D'autre part, $\overrightarrow{BA} - \overrightarrow{BC} = \overrightarrow{CA}$, donc $\left\|\overrightarrow{BA} - \overrightarrow{BC}\right\|^2 = CA^2 = AC^2$. En développant le carré,

$$AC^2 = BA^2 + BC^2 - 2\,\overrightarrow{BA}\cdot\overrightarrow{BC},$$

d'où

$$\overrightarrow{BA}\cdot\overrightarrow{BC} = \dfrac{BA^2 + BC^2 - AC^2}{2} = \dfrac{5^2 + 7^2 - 8^2}{2} = \dfrac{25 + 49 - 64}{2} = \dfrac{10}{2} = 5.$$

Ainsi $5 = 5 \times 7 \times \cos\widehat{ABC}$, soit

$$\cos\widehat{ABC} = \dfrac{5}{35} = \dfrac{1}{7}.$$

Remarque : ce cosinus est bien compris entre $-1$ et $1$, ce qui est cohérent avec l'existence de l'angle $\widehat{ABC}$.`,
          skills: ["Produit scalaire", "Angle", "Triangle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant le produit scalaire, calculer la longueur $AI$ de la médiane issue de $A$.`,
          answer: { type: "numeric", value: Math.sqrt(129) / 2 },
          points: 1.5,
          solution: r`Comme $I$ est le milieu de $[BC]$, on a $\overrightarrow{IB} = -\overrightarrow{IC}$, donc $\overrightarrow{IB}\cdot\overrightarrow{IC} = -IB^2 = -\dfrac{BC^2}{4}$. En écrivant $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$ et $\overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IC}$, il vient

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AI^2 + \overrightarrow{AI}\cdot\left(\overrightarrow{IB} + \overrightarrow{IC}\right) + \overrightarrow{IB}\cdot\overrightarrow{IC} = AI^2 - \dfrac{BC^2}{4},$$

car $\overrightarrow{IB} + \overrightarrow{IC} = \overrightarrow{0}$. Or, par définition du produit scalaire,

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC} = 5 \times 8 \times \dfrac{1}{2} = 20.$$

On en déduit

$$AI^2 = 20 + \dfrac{BC^2}{4} = 20 + \dfrac{49}{4} = \dfrac{80 + 49}{4} = \dfrac{129}{4}.$$

Comme $AI > 0$,

$$AI = \sqrt{\dfrac{129}{4}} = \dfrac{\sqrt{129}}{2}.$$

Remarque : on reconnaît le théorème de la médiane $AB^2 + AC^2 = 2AI^2 + \dfrac{BC^2}{2}$.`,
          skills: ["Produit scalaire", "Médiane", "Longueur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $]-\pi\,;\,\pi]$ l'équation $\cos(2x) = \sin x$.`,
          options: [
            r`$\left\{-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$`,
            r`$\left\{\dfrac{\pi}{2}\,;\,\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$`,
            r`$\left\{-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$`,
            r`$\left\{-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`On exprime $\cos(2x)$ en fonction de $\sin x$ grâce à la formule de duplication $\cos(2x) = 1 - 2\sin^2 x$. L'équation devient

$$1 - 2\sin^2 x = \sin x \iff 2\sin^2 x + \sin x - 1 = 0.$$

En posant $t = \sin x$, on obtient l'équation du second degré $2t^2 + t - 1 = 0$, dont le discriminant vaut $\Delta = 1^2 - 4 \times 2 \times (-1) = 9$. Ses solutions sont $t = \dfrac{-1 + 3}{4} = \dfrac{1}{2}$ et $t = \dfrac{-1 - 3}{4} = -1$.

- $\sin x = \dfrac{1}{2}$ : dans $]-\pi\,;\,\pi]$, les solutions sont $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$.
- $\sin x = -1$ : dans $]-\pi\,;\,\pi]$, l'unique solution est $x = -\dfrac{\pi}{2}$.

L'ensemble des solutions est donc $\left\{-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$.`,
          skills: ["Trigonométrie", "Équation trigonométrique"],
        },
      ],
    },

    // ------------------------------------------------------------------
    // Exercice 4 — Probabilités conditionnelles et loi binomiale (5 points)
    // ------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Probabilités conditionnelles et loi binomiale",
      statement: r`Les deux parties de cet exercice sont indépendantes.

**Partie A.** Une entreprise produit des pièces électroniques sur deux machines $A$ et $B$. La machine $A$ fournit $60\,\%$ de la production et la machine $B$ fournit le reste. On sait que $2\,\%$ des pièces produites par la machine $A$ sont défectueuses et que $5\,\%$ des pièces produites par la machine $B$ le sont. On prélève une pièce au hasard dans la production. On note $A$ l'événement « la pièce provient de la machine $A$ », $B$ l'événement « la pièce provient de la machine $B$ » et $D$ l'événement « la pièce est défectueuse ».

**Partie B.** Un joueur participe à un jeu composé de $5$ manches indépendantes. À chaque manche, la probabilité que le joueur gagne est égale à $0{,}4$. On note $X$ le nombre de manches gagnées par le joueur.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Partie A. Recopier et compléter un arbre pondéré modélisant la situation, puis calculer $P(D)$.`,
          answer: { type: "numeric", value: 0.032, tolerance: 0.0001 },
          points: 1.25,
          solution: r`L'arbre pondéré est le suivant : au premier niveau, les branches $A$ et $B$ portent les probabilités $P(A) = 0{,}6$ et $P(B) = 0{,}4$. Au second niveau, les branches $D$ et $\overline{D}$ portent les probabilités conditionnelles :

- sous la branche $A$ : $P_A(D) = 0{,}02$ et $P_A\left(\overline{D}\right) = 0{,}98$ ;
- sous la branche $B$ : $P_B(D) = 0{,}05$ et $P_B\left(\overline{D}\right) = 0{,}95$.

D'après la formule des probabilités totales, appliquée à la partition de l'univers formée par $A$ et $B$,

$$P(D) = P(A \cap D) + P(B \cap D) = P(A) \times P_A(D) + P(B) \times P_B(D).$$

Ainsi,

$$P(D) = 0{,}6 \times 0{,}02 + 0{,}4 \times 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032.$$

La probabilité qu'une pièce prélevée au hasard soit défectueuse est donc $P(D) = 0{,}032$.`,
          skills: ["Probabilités conditionnelles", "Arbre pondéré", "Probabilités totales"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Partie A. Calculer $P_D(A)$, probabilité que la pièce provienne de la machine $A$ sachant qu'elle est défectueuse. Donner le résultat sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0.0001 },
          points: 1,
          solution: r`Par définition d'une probabilité conditionnelle,

$$P_D(A) = \dfrac{P(A \cap D)}{P(D)}.$$

Or, d'après l'arbre, $P(A \cap D) = P(A) \times P_A(D) = 0{,}6 \times 0{,}02 = 0{,}012$, et d'après la question 1, $P(D) = 0{,}032$. Donc

$$P_D(A) = \dfrac{0{,}012}{0{,}032} = \dfrac{12}{32} = \dfrac{3}{8} = 0{,}375.$$

Sachant que la pièce est défectueuse, la probabilité qu'elle provienne de la machine $A$ est donc $\dfrac{3}{8}$ (et celle qu'elle provienne de la machine $B$ est $\dfrac{5}{8}$).`,
          skills: ["Probabilités conditionnelles", "Bayes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Partie B. Justifier que $X$ suit une loi binomiale et préciser ses paramètres, puis calculer $P(X = 2)$.`,
          answer: { type: "numeric", value: 0.3456, tolerance: 0.0001 },
          points: 1.5,
          solution: r`Pour chaque manche, l'expérience n'a que deux issues : « le joueur gagne » (succès), de probabilité $p = 0{,}4$, et « le joueur perd », de probabilité $1 - p = 0{,}6$. Les $5$ manches sont indépendantes et identiques. Ainsi, $X$, qui compte le nombre de succès à l'issue de ces $5$ épreuves de Bernoulli, suit la loi binomiale de paramètres $n = 5$ et $p = 0{,}4$.

Pour tout entier $k$ compris entre $0$ et $5$,

$$P(X = k) = \binom{5}{k} \times 0{,}4^k \times 0{,}6^{5-k}.$$

En particulier, pour $k = 2$,

$$P(X = 2) = \binom{5}{2} \times 0{,}4^2 \times 0{,}6^3 = 10 \times 0{,}16 \times 0{,}216 = 0{,}3456.$$`,
          skills: ["Loi binomiale", "Probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Partie B. Lesquelles des propositions suivantes sont vraies ?`,
          options: [
            r`$E(X) = 2$`,
            r`$V(X) = 1{,}2$`,
            r`$E(X) = 0{,}4$`,
            r`$V(X) = 2$`,
            r`$V(X) = 0{,}24$`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1.25,
          solution: r`Si $X$ suit la loi binomiale de paramètres $n = 5$ et $p = 0{,}4$, alors son espérance et sa variance valent respectivement

$$E(X) = n \times p = 5 \times 0{,}4 = 2,$$

$$V(X) = n \times p \times (1 - p) = 5 \times 0{,}4 \times 0{,}6 = 1{,}2.$$

Ainsi, les propositions « $E(X) = 2$ » et « $V(X) = 1{,}2$ » sont vraies. Les propositions « $E(X) = 0{,}4$ » (on a oublié de multiplier par $n$), « $V(X) = 2$ » (on a confondu variance et espérance) et « $V(X) = 0{,}24$ » (soit $p(1-p)$, sans le facteur $n$) sont fausses.`,
          skills: ["Loi binomiale", "Espérance", "Variance"],
        },
      ],
    },
  ],
};
