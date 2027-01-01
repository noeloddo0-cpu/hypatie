import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités conditionnelles n°5.
 * Défi en quatre exercices (12 questions) : propriétés de l'indépendance et
 * indépendance mutuelle (pour aller plus loin), test de dépistage d'une maladie
 * rare, tirages sans remise dans une urne tricolore, répétition indépendante
 * et franchissement d'un seuil.
 */
const exam: Exam = {
  id: "llg-1re-probabilites-conditionnelles-5",
  levelId: "premiere",
  chapterId: "1re-probabilites-conditionnelles",
  title: "Devoir type LLG / Henry-IV — Probabilités conditionnelles (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi type grands lycées (LLG, Henry-IV) : quatre exercices et douze questions notées séparément (propriétés de l'indépendance avec question pour aller plus loin, dépistage d'une maladie rare, tirages sans remise et probabilité conditionnelle, seuil dans une répétition indépendante). Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Indépendance",
    "Bayes",
    "Probabilités conditionnelles",
    "Défi",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Propriétés de l'indépendance
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Propriétés de l'indépendance",
      statement: r`Dans tout l'exercice, $A$ et $B$ désignent deux événements d'un même univers muni d'une probabilité $P$, tels que
$$P(A) > 0, \qquad P(B) > 0, \qquad P(A) < 1, \qquad P(B) < 1,$$
et l'on suppose que $A$ et $B$ sont indépendants. On rappelle que deux événements $E$ et $F$ sont indépendants si et seulement si $P(E\cap F) = P(E)\times P(F)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les affirmations suivantes, quelle est la seule qui est toujours vraie ?`,
          options: [
            r`$A$ et $\overline{B}$ sont indépendants.`,
            r`$A$ et $B$ sont incompatibles.`,
            r`$P(A\cup B) = P(A) + P(B)$.`,
            r`$P(A\cap B) = 0$.`,
            r`$P_A(B) = P(A)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Montrons que $A$ et $\overline{B}$ sont indépendants. Les événements $A\cap B$ et $A\cap\overline{B}$ forment une partition de $A$ (selon que $B$ est réalisé ou non), donc
$$P(A\cap\overline{B}) = P(A) - P(A\cap B).$$
Comme $A$ et $B$ sont indépendants, $P(A\cap B) = P(A)P(B)$. Ainsi,
$$P(A\cap\overline{B}) = P(A) - P(A)P(B) = P(A)\bigl(1 - P(B)\bigr) = P(A)\times P(\overline{B}).$$
On a bien $P(A\cap\overline{B}) = P(A)\times P(\overline{B})$, donc $A$ et $\overline{B}$ sont indépendants : l'affirmation 1 est vraie.

Examinons les autres affirmations :
- si $A$ et $B$ étaient incompatibles, alors $P(A\cap B) = 0$, donc $P(A)P(B) = 0$, ce qui est exclu puisque $P(A) > 0$ et $P(B) > 0$ : l'affirmation 2 est fausse ;
- la formule $P(A\cup B) = P(A) + P(B)$ n'est valable que lorsque $A$ et $B$ sont incompatibles, ce qui n'est pas le cas ici : l'affirmation 3 est fausse ;
- de la même façon, $P(A\cap B) = P(A)P(B) > 0$ : l'affirmation 4 est fausse ;
- enfin, $P_A(B) = \dfrac{P(A\cap B)}{P(A)} = P(B)$, et rien ne garantit que $P(B) = P(A)$ : l'affirmation 5 n'est pas toujours vraie.

La seule affirmation toujours vraie est donc la première.`,
          skills: ["Indépendance", "Événement contraire", "Démonstration"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans cette question que $P(A) = \dfrac{1}{3}$ et $P(B) = \dfrac{1}{2}$. Calculer $P(A\cup B)$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`Comme $A$ et $B$ sont indépendants,
$$P(A\cap B) = P(A)\times P(B) = \frac{1}{3}\times\frac{1}{2} = \frac{1}{6}.$$
D'après la formule du crible,
$$P(A\cup B) = P(A) + P(B) - P(A\cap B) = \frac{1}{3} + \frac{1}{2} - \frac{1}{6}.$$
Mettons au dénominateur $6$ :
$$P(A\cup B) = \frac{2}{6} + \frac{3}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}.$$
La probabilité demandée est donc $P(A\cup B) = \dfrac{2}{3}$.`,
          skills: ["Indépendance", "Formule du crible", "Calcul de probabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`**Question pour aller plus loin.** On lance deux pièces de monnaie équilibrées et on considère les événements :
- $E$ : « la première pièce donne pile » ;
- $F$ : « la deuxième pièce donne pile » ;
- $G$ : « les deux pièces donnent le même résultat ».

Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$E$ et $F$ sont indépendants.`,
            r`$E$ et $G$ sont indépendants.`,
            r`$F$ et $G$ sont indépendants.`,
            r`Les événements $E$, $F$ et $G$ sont mutuellement indépendants, c'est-à-dire que $P(E\cap F\cap G) = P(E)\times P(F)\times P(G)$.`,
            r`$P(E\cap F\cap G) = \dfrac{1}{8}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`L'univers est formé des quatre issues équiprobables $(P,P)$, $(P,F)$, $(F,P)$, $(F,F)$, où la première lettre désigne le résultat de la première pièce et la seconde celui de la deuxième. Chacune a pour probabilité $\dfrac{1}{4}$.

On a
$$E = \{(P,P)\,;(P,F)\}, \qquad F = \{(P,P)\,;(F,P)\}, \qquad G = \{(P,P)\,;(F,F)\}.$$
Ainsi,
$$P(E) = \frac{1}{2}, \qquad P(F) = \frac{1}{2}, \qquad P(G) = \frac{1}{2}.$$

- $E\cap F = \{(P,P)\}$, donc $P(E\cap F) = \dfrac{1}{4} = \dfrac{1}{2}\times\dfrac{1}{2} = P(E)\times P(F)$ : $E$ et $F$ sont indépendants. L'affirmation 1 est vraie.
- $E\cap G = \{(P,P)\}$, donc $P(E\cap G) = \dfrac{1}{4} = P(E)\times P(G)$ : $E$ et $G$ sont indépendants. L'affirmation 2 est vraie.
- $F\cap G = \{(P,P)\}$, donc $P(F\cap G) = \dfrac{1}{4} = P(F)\times P(G)$ : $F$ et $G$ sont indépendants. L'affirmation 3 est vraie.
- $E\cap F\cap G = \{(P,P)\}$, donc $P(E\cap F\cap G) = \dfrac{1}{4}$. Or
$$P(E)\times P(F)\times P(G) = \frac{1}{2}\times\frac{1}{2}\times\frac{1}{2} = \frac{1}{8}.$$
Comme $\dfrac{1}{4}\neq\dfrac{1}{8}$, les trois événements ne sont pas mutuellement indépendants : l'affirmation 4 est fausse, et l'affirmation 5 est fausse.

Cet exemple montre que des événements peuvent être deux à deux indépendants sans être mutuellement indépendants. Les affirmations vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Indépendance", "Indépendance mutuelle", "Équiprobabilité", "Contre-exemple"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Dépistage d'une maladie rare
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Dépistage d'une maladie rare",
      statement: r`Dans une population, une maladie rare $M$ touche $1$ individu sur $1000$. Un test de dépistage est proposé à toute la population :
- si l'individu est malade, le test est positif dans $98\,\%$ des cas ;
- si l'individu est sain, le test est positif dans $5\,\%$ des cas (faux positif).

On choisit un individu au hasard dans la population et on lui fait passer le test. On note $M$ l'événement « l'individu est malade » et $T$ l'événement « le test est positif ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité qu'un individu ait un test positif, c'est-à-dire $P(T)$, sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 5093 / 100000 },
          points: 1.5,
          solution: r`La maladie touche $1$ individu sur $1000$, donc
$$P(M) = \frac{1}{1000} = 0{,}001, \qquad P(\overline{M}) = \frac{999}{1000} = 0{,}999.$$
Les données du test donnent
$$P_M(T) = \frac{98}{100} = 0{,}98, \qquad P_{\overline{M}}(T) = \frac{5}{100} = 0{,}05.$$
Les événements $M$ et $\overline{M}$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(T) = P(M)\times P_M(T) + P(\overline{M})\times P_{\overline{M}}(T).$$
Ainsi,
$$P(T) = 0{,}001\times 0{,}98 + 0{,}999\times 0{,}05 = 0{,}00098 + 0{,}04995 = 0{,}05093.$$
Sous forme de fraction irréductible,
$$P(T) = \frac{5093}{100000}.$$
Environ $5{,}09\,\%$ des individus testés ont un test positif.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Test de dépistage"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P_M(T)$, probabilité que le test soit positif sachant que l'individu est malade, et donner sa valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 49 / 50 },
          points: 1.5,
          solution: r`L'énoncé indique que si l'individu est malade, le test est positif dans $98\,\%$ des cas. Donc
$$P_M(T) = \frac{98}{100} = \frac{49}{50} = 0{,}98.$$
La fraction $\dfrac{49}{50}$ est irréductible, puisque $49 = 7^2$ et $50 = 2\times 5^2$ n'ont aucun facteur premier commun. La valeur demandée est donc
$$P_M(T) = \frac{49}{50}.$$
C'est la sensibilité du test : elle est élevée, proche de $1$.`,
          skills: ["Probabilité conditionnelle", "Lecture d'énoncé", "Fraction irréductible"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Un individu a un test positif. Calculer $P_T(M)$, probabilité qu'il soit réellement malade, et donner le résultat arrondi à $10^{-4}$ près.`,
          answer: { type: "numeric", value: 98 / 5093, tolerance: 0.0001 },
          points: 2,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_T(M) = \frac{P(M\cap T)}{P(T)}.$$
Calculons le numérateur :
$$P(M\cap T) = P(M)\times P_M(T) = 0{,}001\times 0{,}98 = 0{,}00098 = \frac{98}{100000}.$$
D'après la question 1, $P(T) = \dfrac{5093}{100000}$. Donc
$$P_T(M) = \frac{\frac{98}{100000}}{\frac{5093}{100000}} = \frac{98}{5093}.$$
La fraction $\dfrac{98}{5093}$ est irréductible (on peut vérifier que $5093 = 11\times 463$ et que ni $11$ ni $463$ ne divise $98$). Numériquement,
$$P_T(M) = \frac{98}{5093} \approx 0{,}019242 \approx 0{,}0192 \quad \text{à } 10^{-4} \text{ près}.$$
Ainsi, sachant que le test est positif, la probabilité que l'individu soit réellement malade n'est que d'environ $1{,}92\,\%$. Ce paradoxe s'explique par la faible prévalence de la maladie : les $5\,\%$ de faux positifs parmi les $999$ individus sains sur $1000$ produisent beaucoup plus de tests positifs que les vrais malades. C'est l'effet de base de la formule de Bayes.`,
          skills: ["Bayes", "Probabilité inverse", "Arrondi", "Interprétation"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Trois tirages sans remise
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Tirages sans remise dans une urne tricolore",
      statement: r`Une urne contient $4$ jetons rouges, $3$ jetons verts et $2$ jetons bleus, soit $9$ jetons au total, tous indiscernables au toucher. On tire successivement des jetons sans remise.

On note respectivement $R_i$, $V_i$ et $B_i$ les événements « le $i$-ième jeton tiré est rouge », « vert » et « bleu ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On tire deux jetons. Calculer la probabilité que les deux jetons soient de couleurs différentes.`,
          answer: { type: "numeric", value: 13 / 18 },
          points: 1.5,
          solution: r`Il est plus simple de calculer d'abord la probabilité que les deux jetons soient de la même couleur, puis d'utiliser l'événement contraire.

Les deux jetons sont de la même couleur s'ils sont tous les deux rouges, ou tous les deux verts, ou tous les deux bleus. Par la formule des probabilités composées :
$$P(R_1\cap R_2) = \frac{4}{9}\times\frac{3}{8} = \frac{12}{72},$$
$$P(V_1\cap V_2) = \frac{3}{9}\times\frac{2}{8} = \frac{6}{72},$$
$$P(B_1\cap B_2) = \frac{2}{9}\times\frac{1}{8} = \frac{2}{72}.$$
Ces trois événements sont incompatibles, donc
$$P(\text{même couleur}) = \frac{12 + 6 + 2}{72} = \frac{20}{72} = \frac{5}{18}.$$
Par passage à l'événement contraire,
$$P(\text{couleurs différentes}) = 1 - \frac{5}{18} = \frac{13}{18}.$$
La probabilité que les deux jetons soient de couleurs différentes vaut donc $\dfrac{13}{18}$.`,
          skills: ["Tirages sans remise", "Événement contraire", "Probabilités composées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On tire deux jetons. Calculer la probabilité $P(B_2)$ que le deuxième jeton tiré soit bleu.`,
          answer: { type: "numeric", value: 2 / 9 },
          points: 1.5,
          solution: r`Les événements $R_1$, $V_1$ et $B_1$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(B_2) = P(R_1\cap B_2) + P(V_1\cap B_2) + P(B_1\cap B_2).$$
Calculons chaque terme à l'aide de la formule des probabilités composées.
- Si le premier jeton est rouge, il reste $2$ jetons bleus sur $8$ jetons :
$$P(R_1\cap B_2) = \frac{4}{9}\times\frac{2}{8} = \frac{8}{72}.$$
- Si le premier jeton est vert, il reste $2$ jetons bleus sur $8$ jetons :
$$P(V_1\cap B_2) = \frac{3}{9}\times\frac{2}{8} = \frac{6}{72}.$$
- Si le premier jeton est bleu, il reste $1$ jeton bleu sur $8$ jetons :
$$P(B_1\cap B_2) = \frac{2}{9}\times\frac{1}{8} = \frac{2}{72}.$$
Ainsi,
$$P(B_2) = \frac{8 + 6 + 2}{72} = \frac{16}{72} = \frac{2}{9}.$$
On retrouve $P(B_2) = P(B_1) = \dfrac{2}{9}$ : par symétrie des tirages sans remise, la probabilité d'obtenir un jeton bleu au deuxième tirage est la même qu'au premier.`,
          skills: ["Probabilités totales", "Tirages sans remise", "Symétrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On tire maintenant trois jetons successivement, sans remise. Sachant que les deux premiers jetons tirés sont de couleurs différentes, calculer la probabilité que le troisième jeton soit bleu.`,
          answer: { type: "numeric", value: 19 / 91 },
          points: 2,
          solution: r`Notons $D$ l'événement « les deux premiers jetons sont de couleurs différentes ». On cherche $P_D(B_3)$.

Calculons d'abord $P(D)$ par dénombrement des couples ordonnés de couleurs différentes. Il y a $9\times 8 = 72$ tirages ordonnés équiprobables pour les deux premiers jetons. Les couples de couleurs différentes sont :
- un rouge puis un vert, ou un vert puis un rouge : $4\times 3 + 3\times 4 = 24$ couples, donc $24$ issues ;
- un rouge puis un bleu, ou un bleu puis un rouge : $4\times 2 + 2\times 4 = 16$ couples ;
- un vert puis un bleu, ou un bleu puis un vert : $3\times 2 + 2\times 3 = 12$ couples.

Le nombre total d'issues réalisant $D$ est donc $24 + 16 + 12 = 52$, et
$$P(D) = \frac{52}{72} = \frac{13}{18},$$
ce qui est cohérent avec la question 1. On peut aussi regrouper les issues de $D$ selon la présence ou non d'un jeton bleu :
- aucun bleu parmi les deux premiers : les deux premiers sont rouge et vert, dans un ordre ou dans l'autre, soit $24$ issues. Il reste alors $2$ jetons bleus sur les $7$ jetons restants, donc la probabilité conditionnelle que le troisième soit bleu est $\dfrac{2}{7}$ ;
- exactement un bleu parmi les deux premiers : il y a $16 + 12 = 28$ issues correspondantes. Il reste alors $1$ jeton bleu sur les $7$ jetons restants, donc la probabilité conditionnelle que le troisième soit bleu est $\dfrac{1}{7}$.

Ainsi,
$$P(D\cap B_3) = \frac{24}{72}\times\frac{2}{7} + \frac{28}{72}\times\frac{1}{7} = \frac{48}{504} + \frac{28}{504} = \frac{76}{504} = \frac{19}{126}.$$
On en déduit
$$P_D(B_3) = \frac{P(D\cap B_3)}{P(D)} = \frac{\frac{19}{126}}{\frac{52}{72}} = \frac{19}{126}\times\frac{72}{52} = \frac{19\times 72}{126\times 52}.$$
Or $72 = 18\times 4$ et $52 = 13\times 4$, donc
$$P_D(B_3) = \frac{19\times 18}{126\times 13} = \frac{19}{7\times 13} = \frac{19}{91}$$
(en divisant $18$ et $126$ par $18$). La probabilité demandée est donc
$$P_D(B_3) = \frac{19}{91} \approx 0{,}209.$$
On vérifie que ce nombre est compris entre $\dfrac{1}{7} \approx 0{,}143$ et $\dfrac{2}{7} \approx 0{,}286$, ce qui est conforme à l'analyse des deux cas.`,
          skills: ["Probabilité conditionnelle", "Tirages sans remise", "Dénombrement", "Probabilités totales"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Répétition indépendante et seuil
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Répétition indépendante et franchissement d'un seuil",
      statement: r`On répète $n$ fois, de façon indépendante, une même expérience aléatoire pour laquelle la probabilité de succès est $p = \dfrac{1}{4}$. On note $S_n$ l'événement « on obtient au moins un succès au cours des $n$ expériences ». Ainsi, $P(S_n) = 1 - \left(\dfrac{3}{4}\right)^n$.

Dans cet exercice, on pourra utiliser la calculatrice pour estimer les puissances de $\dfrac{3}{4}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(S_4)$, probabilité d'obtenir au moins un succès lors de $4$ expériences, sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 175 / 256 },
          points: 1.5,
          solution: r`En appliquant la formule rappelée dans l'énoncé avec $n = 4$,
$$P(S_4) = 1 - \left(\frac{3}{4}\right)^4 = 1 - \frac{3^4}{4^4} = 1 - \frac{81}{256} = \frac{256 - 81}{256} = \frac{175}{256}.$$
La fraction $\dfrac{175}{256}$ est irréductible, car $175 = 5^2\times 7$ est impair et $256 = 2^8$ est une puissance de $2$. Ainsi,
$$P(S_4) = \frac{175}{256} \approx 0{,}6836.$$
On peut vérifier directement : la probabilité de n'obtenir aucun succès en $4$ expériences est $\left(\dfrac{3}{4}\right)^4 = \dfrac{81}{256}$, et $1 - \dfrac{81}{256} = \dfrac{175}{256}$.`,
          skills: ["Répétition indépendante", "Événement contraire", "Fraction irréductible"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $P(S_n) \geqslant 0{,}9$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`La condition $P(S_n) \geqslant 0{,}9$ équivaut à
$$1 - \left(\frac{3}{4}\right)^n \geqslant 0{,}9 \iff \left(\frac{3}{4}\right)^n \leqslant 0{,}1.$$
Estimons les puissances successives de $\dfrac{3}{4}$ à l'aide de la calculatrice :
$$\left(\frac{3}{4}\right)^8 \approx 0{,}1001129 > 0{,}1,$$
$$\left(\frac{3}{4}\right)^9 \approx 0{,}0750847 \leqslant 0{,}1.$$
De plus, la suite des puissances $\left(\dfrac{3}{4}\right)^n$ est strictement décroissante (car $0 < \dfrac{3}{4} < 1$), donc pour tout $n \leqslant 8$, $\left(\dfrac{3}{4}\right)^n \geqslant \left(\dfrac{3}{4}\right)^8 > 0{,}1$, et pour tout $n \geqslant 9$, $\left(\dfrac{3}{4}\right)^n \leqslant \left(\dfrac{3}{4}\right)^9 \leqslant 0{,}1$.

Le plus petit entier naturel $n$ tel que $P(S_n) \geqslant 0{,}9$ est donc
$$n = 9.$$
On vérifie : $P(S_8) \approx 0{,}8999 < 0{,}9$ et $P(S_9) \approx 0{,}9249 \geqslant 0{,}9$. Le seuil de $90\,\%$ n'est franchi qu'à la neuvième expérience, ce qui illustre la lenteur de la convergence des puissances vers $0$.`,
          skills: ["Inéquation", "Puissances", "Seuil", "Calculatrice"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose $n \geqslant 1$. Calculer $P_{S_n}(S_1)$, probabilité que la première expérience soit un succès sachant que l'on a obtenu au moins un succès au cours des $n$ expériences, et donner son expression en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "(1/4)/(1-(3/4)^n)", variable: "n" },
          points: 2,
          solution: r`Notons $S_1$ l'événement « la première expérience est un succès ». On cherche $P_{S_n}(S_1)$.

Si la première expérience est un succès, alors il y a certainement au moins un succès au cours des $n$ expériences : $S_1 \subset S_n$, donc $S_1\cap S_n = S_1$. Ainsi,
$$P(S_1\cap S_n) = P(S_1) = \frac{1}{4}.$$
Par définition de la probabilité conditionnelle,
$$P_{S_n}(S_1) = \frac{P(S_1\cap S_n)}{P(S_n)} = \frac{\frac{1}{4}}{1 - \left(\frac{3}{4}\right)^n}.$$
L'expression demandée en fonction de $n$ est donc
$$\frac{\frac{1}{4}}{1 - \left(\frac{3}{4}\right)^n}.$$

Vérifions pour $n = 1$ : $P_{S_1}(S_1) = \dfrac{\frac{1}{4}}{1 - \frac{3}{4}} = \dfrac{\frac{1}{4}}{\frac{1}{4}} = 1$, ce qui est logique puisque $S_1 = S_1$. Pour $n = 4$, on obtient
$$\frac{\frac{1}{4}}{\frac{175}{256}} = \frac{1}{4}\times\frac{256}{175} = \frac{64}{175} \approx 0{,}366,$$
valeur supérieure à $\dfrac{1}{4}$ : savoir qu'au moins une expérience a réussi parmi quatre augmente la probabilité que la première ait réussi.`,
          skills: ["Probabilité conditionnelle", "Événement inclus", "Expression littérale"],
        },
      ],
    },
  ],
};

export default exam;
