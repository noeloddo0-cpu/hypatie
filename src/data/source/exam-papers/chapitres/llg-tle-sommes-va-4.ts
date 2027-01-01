import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Sommes de variables aléatoires n°4.
 * Synthèse : échantillon et moyenne, tirage sans remise et loi de la somme,
 * inégalité de concentration et limite de la variance de la moyenne.
 */
const exam: Exam = {
  id: "llg-tle-sommes-va-4",
  levelId: "terminale",
  chapterId: "tle-sommes-va",
  title: "Devoir type LLG / Henry-IV — Sommes de variables aléatoires (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : échantillon et moyenne, tirage sans remise et variance de la somme, inégalité de concentration et limite. Sujet original de synthèse qui réinvestit les suites, la concentration et la combinatoire, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Échantillon",
    "Concentration",
    "Synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Échantillon et moyenne d'une population",
      statement: r`Dans une population, on considère une variable aléatoire $X$ prenant les valeurs $1$, $3$ et $5$ avec les probabilités respectives
$$\dfrac{1}{4},\qquad \dfrac{1}{2},\qquad \dfrac{1}{4}.$$
On prélève un échantillon de taille $n=50$ : on note $X_1,\ldots,X_{50}$ des variables aléatoires indépendantes, toutes de même loi que $X$. On pose
$$S_{50}=X_1+\cdots+X_{50},\qquad M_{50}=\dfrac{S_{50}}{50}.$$
Ainsi, $S_{50}$ est la somme des valeurs observées et $M_{50}$ leur moyenne.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X)$ de la variable $X$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Par définition de l'espérance,
$$E(X)=1\times\dfrac{1}{4}+3\times\dfrac{1}{2}+5\times\dfrac{1}{4}=\dfrac{1}{4}+\dfrac{3}{2}+\dfrac{5}{4}.$$
Mettons tout au même dénominateur $4$ :
$$E(X)=\dfrac{1}{4}+\dfrac{6}{4}+\dfrac{5}{4}=\dfrac{12}{4}=3.$$
La valeur moyenne de $X$ dans la population est donc $3$.
**Réponse :** $E(X)=3$.`,
          skills: ["Espérance", "Loi discrète", "Calcul de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X)$ de la variable $X$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Utilisons la formule de König : $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$. Calculons d'abord $E(X^2)$ :
$$E(X^2)=1^2\times\dfrac{1}{4}+3^2\times\dfrac{1}{2}+5^2\times\dfrac{1}{4}=\dfrac{1}{4}+\dfrac{9}{2}+\dfrac{25}{4}.$$
Donc
$$E(X^2)=\dfrac{1}{4}+\dfrac{18}{4}+\dfrac{25}{4}=\dfrac{44}{4}=11.$$
D'après la question 1, $E(X)=3$, donc $\bigl(E(X)\bigr)^2=9$, et
$$V(X)=11-9=2.$$
L'écart type de $X$ dans la population vaut $\sigma(X)=\sqrt{2}\approx 1{,}41$.
**Réponse :** $V(X)=2$.`,
          skills: ["Variance", "Formule de König", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(S_{50})$ de la somme $S_{50}$.`,
          answer: { type: "numeric", value: 100, tolerance: 0 },
          points: 1.75,
          solution: r`Les variables $X_1,\ldots,X_{50}$ sont indépendantes et toutes de même loi que $X$. D'après la question 2, chacune a pour variance $V(X_i)=2$. Par additivité de la variance pour des variables indépendantes,
$$V(S_{50})=\sum_{i=1}^{50}V(X_i)=50\times 2=100.$$
On en déduit que l'écart type de la somme vaut $\sigma(S_{50})=\sqrt{100}=10$.
**Réponse :** $V(S_{50})=100$.`,
          skills: ["Variance", "Additivité de la variance", "Échantillon", "Indépendance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la variance $V(M_{50})$ de la moyenne $M_{50}$.`,
          answer: { type: "numeric", value: 1 / 25 },
          points: 2,
          solution: r`On a $M_{50}=\dfrac{S_{50}}{50}=\dfrac{1}{50}S_{50}$. La variance est multipliée par le carré du coefficient :
$$V(M_{50})=V\left(\dfrac{1}{50}S_{50}\right)=\left(\dfrac{1}{50}\right)^2V(S_{50})=\dfrac{100}{50^2}.$$
Or $50^2=2500$, donc
$$V(M_{50})=\dfrac{100}{2500}=\dfrac{1}{25}=0{,}04.$$
L'écart type de la moyenne vaut $\sigma(M_{50})=\dfrac{1}{5}=0{,}2$, alors que celui de la population vaut $\sqrt{2}\approx 1{,}41$ : la moyenne d'un échantillon de taille $50$ est beaucoup moins dispersée que la variable initiale.
**Réponse :** $V(M_{50})=\dfrac{1}{25}=0{,}04$.`,
          skills: ["Variance", "Transformation affine", "Moyenne", "Écart type"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Tirage sans remise et somme de deux variables",
      statement: r`Une urne contient trois jetons indiscernables portant les numéros $1$, $2$ et $3$. On tire successivement deux jetons, sans remise. On note $X$ le numéro du premier jeton tiré et $Y$ le numéro du second.
Les six couples ordonnés $(X\,;\,Y)$ possibles sont donc
$$(1\,;\,2),\ (1\,;\,3),\ (2\,;\,1),\ (2\,;\,3),\ (3\,;\,1),\ (3\,;\,2),$$
et ils sont équiprobables. On pose $S=X+Y$ et $D=X-Y$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer l'espérance $E(S)$ de la somme $S=X+Y$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Déterminons la loi de $S=X+Y$ à partir des six couples équiprobables :
- $(1\,;\,2)$ et $(2\,;\,1)$ donnent $S=3$ ;
- $(1\,;\,3)$ et $(3\,;\,1)$ donnent $S=4$ ;
- $(2\,;\,3)$ et $(3\,;\,2)$ donnent $S=5$.

Ainsi, $S$ prend les valeurs $3$, $4$ et $5$ avec la probabilité $\dfrac{2}{6}=\dfrac{1}{3}$ chacune. Donc
$$E(S)=3\times\dfrac{1}{3}+4\times\dfrac{1}{3}+5\times\dfrac{1}{3}=\dfrac{3+4+5}{3}=\dfrac{12}{3}=4.$$
On pouvait aussi utiliser la linéarité : par symétrie, $X$ et $Y$ ont la même loi uniforme sur $\{1\,;\,2\,;\,3\}$, d'espérance $E(X)=E(Y)=2$, donc $E(S)=E(X)+E(Y)=4$.
**Réponse :** $E(S)=4$.`,
          skills: ["Loi d'une somme", "Équiprobabilité", "Linéarité de l'espérance", "Espérance"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la variance $V(S)$ de la somme $S=X+Y$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.75,
          solution: r`D'après la question 5, $S$ prend les valeurs $3$, $4$, $5$ avec la probabilité $\dfrac{1}{3}$ chacune et $E(S)=4$. On a
$$E(S^2)=3^2\times\dfrac{1}{3}+4^2\times\dfrac{1}{3}+5^2\times\dfrac{1}{3}=\dfrac{9+16+25}{3}=\dfrac{50}{3}.$$
D'après la formule de König,
$$V(S)=E(S^2)-\bigl(E(S)\bigr)^2=\dfrac{50}{3}-4^2=\dfrac{50}{3}-\dfrac{48}{3}=\dfrac{2}{3}.$$
Remarquons que $X$ et $Y$ ne sont pas indépendantes (elles ne peuvent pas prendre la même valeur), donc on ne peut pas calculer $V(S)$ en additionnant $V(X)$ et $V(Y)$ ; on vérifiera à la question 8 que $V(X)+V(Y)=\dfrac{4}{3}\neq V(S)$.
**Réponse :** $V(S)=\dfrac{2}{3}$.`,
          skills: ["Variance", "Formule de König", "Loi d'une somme", "Dépendance"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer la variance $V(D)$ de la différence $D=X-Y$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons la loi de $D=X-Y$ à partir des six couples équiprobables :
- $(1\,;\,2)$ donne $D=-1$ et $(1\,;\,3)$ donne $D=-2$ ;
- $(2\,;\,1)$ donne $D=1$ et $(2\,;\,3)$ donne $D=-1$ ;
- $(3\,;\,1)$ donne $D=2$ et $(3\,;\,2)$ donne $D=1$.

Ainsi, $D$ prend les valeurs $-2$ et $2$ avec la probabilité $\dfrac{1}{6}$ chacune, et les valeurs $-1$ et $1$ avec la probabilité $\dfrac{1}{3}$ chacune. Par symétrie,
$$E(D)=-2\times\dfrac{1}{6}-1\times\dfrac{1}{3}+1\times\dfrac{1}{3}+2\times\dfrac{1}{6}=0.$$
Ensuite,
$$E(D^2)=(-2)^2\times\dfrac{1}{6}+(-1)^2\times\dfrac{1}{3}+1^2\times\dfrac{1}{3}+2^2\times\dfrac{1}{6}=\dfrac{4}{6}+\dfrac{1}{3}+\dfrac{1}{3}+\dfrac{4}{6}.$$
Donc
$$E(D^2)=\dfrac{2}{3}+\dfrac{1}{3}+\dfrac{1}{3}+\dfrac{2}{3}=2,$$
et, comme $E(D)=0$,
$$V(D)=E(D^2)-\bigl(E(D)\bigr)^2=2-0=2.$$
**Réponse :** $V(D)=2$.`,
          skills: ["Variance", "Loi d'une différence", "Formule de König", "Dénombrement"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant le tirage sans remise de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`Les variables $X$ et $Y$ sont indépendantes.`,
            r`On a $E(X+Y)=E(X)+E(Y)=4$.`,
            r`On a $V(X)+V(Y)=\dfrac{4}{3}$.`,
            r`On a $V(X+Y)=V(X)+V(Y)$.`,
            r`On a $V(X+Y)<V(X)+V(Y)$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 4] },
          points: 2,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (fausse).** Si $X=1$, alors le jeton $1$ est retiré et $Y$ ne peut prendre que les valeurs $2$ ou $3$. Ainsi, $P(Y=1\mid X=1)=0$, alors que $P(Y=1)=\dfrac{2}{6}=\dfrac{1}{3}$. Les variables $X$ et $Y$ ne sont pas indépendantes : c'est un tirage sans remise.

**Proposition 2 (vraie).** C'est la linéarité de l'espérance. Par symétrie, $X$ et $Y$ ont toutes deux la loi uniforme sur $\{1\,;\,2\,;\,3\}$, d'espérance $2$. Donc $E(X+Y)=2+2=4$, comme calculé à la question 5.

**Proposition 3 (vraie).** Pour la loi uniforme sur $\{1\,;\,2\,;\,3\}$, on a $E(X)=2$ et $E(X^2)=\dfrac{1+4+9}{3}=\dfrac{14}{3}$, d'où
$$V(X)=\dfrac{14}{3}-2^2=\dfrac{14}{3}-\dfrac{12}{3}=\dfrac{2}{3}.$$
De même $V(Y)=\dfrac{2}{3}$, donc $V(X)+V(Y)=\dfrac{4}{3}$.

**Proposition 4 (fausse) et proposition 5 (vraie).** D'après la question 6, $V(X+Y)=\dfrac{2}{3}$, tandis que $V(X)+V(Y)=\dfrac{4}{3}$. On a bien $V(X+Y)=\dfrac{2}{3}<\dfrac{4}{3}=V(X)+V(Y)$. L'additivité des variances est en défaut car les variables sont dépendantes (négativement corrélées : tirer un grand nombre au premier tirage diminue les valeurs possibles du second).

Les propositions vraies sont les propositions 2, 3 et 5 (indices 1, 2 et 4).`,
          skills: ["Indépendance", "Linéarité de l'espérance", "Variance", "Tirage sans remise"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Écart type de la moyenne, concentration et limite",
      statement: r`On reprend la population de l'exercice 1. On admet que la variable $X$ associée vérifie
$$E(X)=3\qquad\text{et}\qquad V(X)=2.$$
Pour tout entier $n\geqslant 1$, on considère un échantillon $X_1,\ldots,X_n$ de variables aléatoires indépendantes et de même loi que $X$, et on pose
$$S_n=X_1+\cdots+X_n,\qquad M_n=\dfrac{S_n}{n}.$$
On rappelle l'inégalité de concentration : pour tout réel $\delta>0$,
$$P\bigl(\lvert M_n-E(X)\rvert\geqslant\delta\bigr)\leqslant\dfrac{V(X)}{n\delta^2}.$$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $n$ quelconque, exprimer l'écart type $\sigma(M_n)$ de la moyenne $M_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "sqrt(2/n)", variable: "n" },
          points: 1.75,
          solution: r`Les variables $X_1,\ldots,X_n$ sont indépendantes et de variance $V(X)=2$. Donc
$$V(S_n)=n\,V(X)=2n.$$
Comme $M_n=\dfrac{S_n}{n}=\dfrac{1}{n}S_n$, on a
$$V(M_n)=\left(\dfrac{1}{n}\right)^2V(S_n)=\dfrac{2n}{n^2}=\dfrac{2}{n}.$$
L'écart type est la racine carrée de la variance :
$$\sigma(M_n)=\sqrt{V(M_n)}=\sqrt{\dfrac{2}{n}}.$$
En notant $n$ la variable, l'expression demandée est
$$\sqrt{\dfrac{2}{n}}.$$
Contrôle : pour $n=50$, on obtient $\sqrt{\dfrac{2}{50}}=\sqrt{\dfrac{1}{25}}=\dfrac{1}{5}$.
`,
          skills: ["Écart type", "Variance", "Moyenne", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`En déduire la valeur exacte de l'écart type $\sigma(M_{50})$ de la moyenne pour $n=50$.`,
          answer: { type: "numeric", value: 1 / 5 },
          points: 1.25,
          solution: r`D'après la question 9, avec $n=50$ :
$$\sigma(M_{50})=\sqrt{\dfrac{2}{50}}=\sqrt{\dfrac{1}{25}}=\dfrac{1}{\sqrt{25}}=\dfrac{1}{5}=0{,}2.$$
On retrouve le résultat de la question 4 par une autre voie : $V(M_{50})=\dfrac{1}{25}$, donc $\sigma(M_{50})=\sqrt{\dfrac{1}{25}}=\dfrac{1}{5}$.
**Réponse :** $\sigma(M_{50})=\dfrac{1}{5}=0{,}2$.`,
          skills: ["Écart type", "Variance", "Moyenne", "Calcul numérique"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le plus petit entier $n$ tel que la majoration de $P\bigl(\lvert M_n-3\rvert\geqslant 0{,}5\bigr)$ fournie par l'inégalité de concentration soit inférieure ou égale à $0{,}01$.`,
          answer: { type: "numeric", value: 800, tolerance: 0 },
          points: 2,
          solution: r`Appliquons l'inégalité de concentration avec $E(X)=3$, $V(X)=2$ et $\delta=0{,}5$ :
$$P\bigl(\lvert M_n-3\rvert\geqslant 0{,}5\bigr)\leqslant\dfrac{V(X)}{n\delta^2}=\dfrac{2}{n\times(0{,}5)^2}=\dfrac{2}{n\times 0{,}25}=\dfrac{8}{n}.$$
On cherche le plus petit entier $n\geqslant 1$ tel que
$$\dfrac{8}{n}\leqslant 0{,}01=\dfrac{1}{100}.$$
Comme $n>0$, en multipliant par $100n$ :
$$800\leqslant n.$$
Le plus petit entier convenant est donc $n=800$. Vérifions : pour $n=800$, la majoration vaut $\dfrac{8}{800}=0{,}01$, et pour $n=799$, elle vaut $\dfrac{8}{799}>0{,}01$. Ainsi, pour $n\geqslant 800$, la probabilité que la moyenne de l'échantillon s'écarte de $3$ d'au moins $0{,}5$ est majorée par $0{,}01$.
**Réponse :** $n=800$.`,
          skills: ["Inégalité de concentration", "Inéquation", "Seuil", "Moyenne"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Que vaut la limite de $V(M_n)$ lorsque $n$ tend vers $+\infty$ ?`,
          options: [
            r`$0$`,
            r`$2$`,
            r`$\dfrac{1}{25}$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour tout entier $n\geqslant 1$, on a établi à la question 9 que
$$V(M_n)=\dfrac{2}{n}.$$
Lorsque $n$ tend vers $+\infty$, le quotient $\dfrac{2}{n}$ tend vers $0$. Donc
$$\lim_{n\to+\infty}V(M_n)=0.$$
De même, $\lim_{n\to+\infty}\sigma(M_n)=\lim_{n\to+\infty}\sqrt{\dfrac{2}{n}}=0$. Ce résultat traduit la stabilité de la moyenne : lorsque la taille de l'échantillon augmente, la moyenne $M_n$ se concentre autour de l'espérance $E(X)=3$. C'est cohérent avec l'inégalité de concentration de la question 11, dont la majoration $\dfrac{8}{n}$ tend vers $0$.

La bonne réponse est la première proposition : $0$.`,
          skills: ["Limite de suite", "Variance", "Moyenne", "Concentration"],
        },
      ],
    },
  ],
};

export default exam;
