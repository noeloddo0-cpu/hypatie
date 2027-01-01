import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Sommes de variables aléatoires n°1.
 * Transformation affine d'une variable aléatoire, somme de deux variables
 * indépendantes et premiers calculs sur un échantillon de Bernoulli.
 */
const exam: Exam = {
  id: "llg-tle-sommes-va-1",
  levelId: "terminale",
  chapterId: "tle-sommes-va",
  title: "Devoir type LLG / Henry-IV — Sommes de variables aléatoires (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : gain d'un jeu et transformation affine, somme de deux variables indépendantes, échantillon de lancers de pièce. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Linéarité de l'espérance",
    "Variance",
    "Échantillon",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Gain d'un jeu et transformation affine",
      statement: r`Un jeu de foire propose le gain algébrique $X$, en euros, dont la loi est donnée par le tableau suivant :
$$P(X=-2)=\dfrac{1}{2},\qquad P(X=0)=\dfrac{1}{3},\qquad P(X=4)=\dfrac{1}{6}.$$
L'organisateur décide de modifier le jeu : le nouveau gain algébrique, en euros, est $Y=3X+5$.
On rappelle que pour une variable aléatoire $X$ et des réels $a$ et $b$,
$$E(aX+b)=aE(X)+b,\qquad V(aX+b)=a^2V(X),\qquad \sigma(aX+b)=\lvert a\rvert\,\sigma(X).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X)$ du gain initial.`,
          answer: { type: "numeric", value: -1 / 3 },
          points: 1.5,
          solution: r`Par définition, l'espérance d'une variable aléatoire discrète est la somme des valeurs pondérées par leurs probabilités :
$$E(X)=\sum_k k\,P(X=k)=(-2)\times\dfrac{1}{2}+0\times\dfrac{1}{3}+4\times\dfrac{1}{6}.$$
On calcule chaque terme : $(-2)\times\dfrac{1}{2}=-1$, $0\times\dfrac{1}{3}=0$ et $4\times\dfrac{1}{6}=\dfrac{4}{6}=\dfrac{2}{3}$. Ainsi,
$$E(X)=-1+\dfrac{2}{3}=-\dfrac{1}{3}.$$
Le gain moyen est donc négatif : en moyenne, le joueur perd environ $0{,}33$ € par partie.
**Réponse :** $E(X)=-\dfrac{1}{3}$.`,
          skills: ["Espérance", "Loi d'une variable aléatoire", "Calcul de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X)$ du gain initial.`,
          answer: { type: "numeric", value: 41 / 9 },
          points: 2,
          solution: r`Utilisons la formule de König : $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$. Commençons par calculer $E(X^2)$ :
$$E(X^2)=(-2)^2\times\dfrac{1}{2}+0^2\times\dfrac{1}{3}+4^2\times\dfrac{1}{6}=4\times\dfrac{1}{2}+16\times\dfrac{1}{6}.$$
Donc
$$E(X^2)=2+\dfrac{16}{6}=2+\dfrac{8}{3}=\dfrac{6}{3}+\dfrac{8}{3}=\dfrac{14}{3}.$$
D'après la question 1, $E(X)=-\dfrac{1}{3}$, donc $\bigl(E(X)\bigr)^2=\dfrac{1}{9}$. Ainsi,
$$V(X)=\dfrac{14}{3}-\dfrac{1}{9}=\dfrac{42}{9}-\dfrac{1}{9}=\dfrac{41}{9}.$$
La variance mesure la dispersion autour de la moyenne : sa racine carrée est l'écart type $\sigma(X)=\dfrac{\sqrt{41}}{3}\approx 2{,}13$.
**Réponse :** $V(X)=\dfrac{41}{9}$.`,
          skills: ["Variance", "Formule de König", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(Y)$ du nouveau gain $Y=3X+5$.`,
          answer: { type: "numeric", value: 41, tolerance: 0 },
          points: 2,
          solution: r`Pour une transformation affine $Y=aX+b$ avec $a=3$ et $b=5$, la variance est multipliée par $a^2$ et l'ajout d'une constante ne la modifie pas :
$$V(Y)=V(3X+5)=3^2\,V(X)=9V(X).$$
D'après la question 2, $V(X)=\dfrac{41}{9}$, donc
$$V(Y)=9\times\dfrac{41}{9}=41.$$
On peut vérifier ce résultat en déterminant la loi de $Y$ : lorsque $X=-2$, $Y=-1$ ; lorsque $X=0$, $Y=5$ ; lorsque $X=4$, $Y=17$. Alors
$$E(Y)=(-1)\times\dfrac{1}{2}+5\times\dfrac{1}{3}+17\times\dfrac{1}{6}=-\dfrac{1}{2}+\dfrac{5}{3}+\dfrac{17}{6}=\dfrac{-3+10+17}{6}=\dfrac{24}{6}=4,$$
puis $E(Y^2)=1\times\dfrac{1}{2}+25\times\dfrac{1}{3}+289\times\dfrac{1}{6}=\dfrac{3+50+289}{6}=\dfrac{342}{6}=57$, d'où $V(Y)=57-4^2=57-16=41$.
**Réponse :** $V(Y)=41$.`,
          skills: ["Variance", "Transformation affine", "Vérification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant le nouveau gain $Y=3X+5$, laquelle est vraie ?`,
          options: [
            r`$\sigma(Y)=3\sigma(X)$.`,
            r`$\sigma(Y)=9\sigma(X)$.`,
            r`$V(Y)=3V(X)+5$.`,
            r`$E(Y)=3E(X)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Rappelons les règles de transformation d'une variable aléatoire par $Y=aX+b$ : l'espérance est transformée par $E(aX+b)=aE(X)+b$, la variance par $V(aX+b)=a^2V(X)$ et l'écart type par $\sigma(aX+b)=\lvert a\rvert\,\sigma(X)$.

Ici $a=3$ et $b=5$. L'écart type est donc multiplié par $\lvert 3\rvert=3$ :
$$\sigma(Y)=\sigma(3X+5)=3\sigma(X).$$
La proposition 1 est vraie. La proposition 2 est fausse : $9$ est le facteur appliqué à la variance, pas à l'écart type (on a $\sigma(Y)=\sqrt{41}$ et $3\sigma(X)=3\times\dfrac{\sqrt{41}}{3}=\sqrt{41}$). La proposition 3 est fausse : $V(Y)=9V(X)=41$ et non $3V(X)+5$. La proposition 4 est fausse : $E(Y)=3E(X)+5=3\times\left(-\dfrac{1}{3}\right)+5=4$ et non $3E(X)=-1$.

La bonne réponse est la première proposition.`,
          skills: ["Écart type", "Transformation affine", "Variance", "Espérance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Somme de deux variables indépendantes",
      statement: r`On considère deux variables aléatoires $X$ et $Y$ indépendantes. La variable $X$ prend chacune des valeurs $1$, $2$, $3$, $4$ avec la probabilité $\dfrac{1}{4}$. La variable $Y$ prend les valeurs $-1$ et $1$ avec la probabilité $\dfrac{1}{2}$ chacune.
On pose $S=X+Y$ et $M=\dfrac{X+Y}{2}$. On rappelle que si $X$ et $Y$ sont indépendantes, alors
$$V(X+Y)=V(X)+V(Y).$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer l'espérance $E(S)$ de la somme $S=X+Y$.`,
          answer: { type: "numeric", value: 5 / 2 },
          points: 1.5,
          solution: r`Commençons par calculer les espérances de $X$ et de $Y$. Comme $X$ est uniforme sur $\{1\,;\,2\,;\,3\,;\,4\}$,
$$E(X)=\dfrac{1+2+3+4}{4}=\dfrac{10}{4}=\dfrac{5}{2}.$$
De même, $Y$ est uniforme sur $\{-1\,;\,1\}$, donc
$$E(Y)=\dfrac{-1+1}{2}=0.$$
Par linéarité de l'espérance (qui ne nécessite aucune hypothèse d'indépendance),
$$E(S)=E(X+Y)=E(X)+E(Y)=\dfrac{5}{2}+0=\dfrac{5}{2}.$$
**Réponse :** $E(S)=\dfrac{5}{2}=2{,}5$.`,
          skills: ["Linéarité de l'espérance", "Loi uniforme discrète", "Espérance"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la variance $V(S)$ de la somme $S=X+Y$.`,
          answer: { type: "numeric", value: 9 / 4 },
          points: 1.5,
          solution: r`Calculons les variances de $X$ et de $Y$.

Pour $X$ : $E(X)=\dfrac{5}{2}$ et
$$E(X^2)=\dfrac{1^2+2^2+3^2+4^2}{4}=\dfrac{1+4+9+16}{4}=\dfrac{30}{4}=\dfrac{15}{2}.$$
D'après la formule de König,
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=\dfrac{15}{2}-\left(\dfrac{5}{2}\right)^2=\dfrac{30}{4}-\dfrac{25}{4}=\dfrac{5}{4}.$$
Pour $Y$ : $E(Y)=0$ et $Y^2=1$ toujours, donc $E(Y^2)=1$ et
$$V(Y)=E(Y^2)-\bigl(E(Y)\bigr)^2=1-0=1.$$
Les variables $X$ et $Y$ sont indépendantes, donc les variances s'additionnent :
$$V(S)=V(X+Y)=V(X)+V(Y)=\dfrac{5}{4}+1=\dfrac{9}{4}.$$
**Réponse :** $V(S)=\dfrac{9}{4}=2{,}25$.`,
          skills: ["Variance", "Formule de König", "Indépendance", "Additivité de la variance"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer la variance $V(M)$ de la moyenne $M=\dfrac{X+Y}{2}$.`,
          answer: { type: "numeric", value: 9 / 16 },
          points: 1.5,
          solution: r`On a $M=\dfrac{1}{2}(X+Y)=\dfrac{1}{2}S$. Pour une transformation affine $aZ$ et une variance, la variance est multipliée par $a^2$. Ici $a=\dfrac{1}{2}$, donc
$$V(M)=V\left(\dfrac{1}{2}S\right)=\left(\dfrac{1}{2}\right)^2V(S)=\dfrac{1}{4}V(S).$$
D'après la question 6, $V(S)=\dfrac{9}{4}$, d'où
$$V(M)=\dfrac{1}{4}\times\dfrac{9}{4}=\dfrac{9}{16}.$$
L'écart type correspondant est $\sigma(M)=\dfrac{3}{4}=0{,}75$, contre $\sigma(S)=\dfrac{3}{2}=1{,}5$ : prendre la moyenne divise bien l'écart type par $2$.
**Réponse :** $V(M)=\dfrac{9}{16}=0{,}5625$.`,
          skills: ["Variance", "Transformation affine", "Écart type", "Moyenne"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes sur les variables $X$ et $Y$ de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`Même si $X$ et $Y$ n'étaient pas indépendantes, on aurait toujours $E(X+Y)=E(X)+E(Y)$.`,
            r`Même si $X$ et $Y$ n'étaient pas indépendantes, on aurait toujours $V(X+Y)=V(X)+V(Y)$.`,
            r`Pour tout réel $a$, on a $V(aX)=aV(X)$.`,
            r`Ici, on a $V(X+Y)=V(X)+V(Y)$ car $X$ et $Y$ sont indépendantes.`,
            r`On a $\sigma(2X)=2\sigma(X)$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 2.5,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (vraie).** La linéarité de l'espérance, $E(X+Y)=E(X)+E(Y)$, est vraie pour toutes variables aléatoires $X$ et $Y$ ayant une espérance, sans aucune hypothèse d'indépendance.

**Proposition 2 (fausse).** L'additivité des variances exige l'indépendance. Par exemple, si $X$ prend les valeurs $0$, $1$, $2$ avec la probabilité $\dfrac{1}{3}$ chacune et si $Y=2-X$, alors $V(X)=V(Y)=\dfrac{2}{3}$ mais $X+Y=2$ est constante, donc $V(X+Y)=0\neq\dfrac{4}{3}$.

**Proposition 3 (fausse).** La variance n'est pas linéaire : $V(aX)=a^2V(X)$ (et non $aV(X)$). L'ajout d'une constante ne change pas la variance : $V(aX+b)=a^2V(X)$.

**Proposition 4 (vraie).** C'est précisément le théorème d'additivité des variances pour des variables indépendantes, appliqué ici à $X$ et $Y$.

**Proposition 5 (vraie).** L'écart type est multiplié par $\lvert a\rvert$ : $\sigma(aX+b)=\lvert a\rvert\sigma(X)$. Pour $a=2$, on obtient $\sigma(2X)=2\sigma(X)$.

Les propositions vraies sont les propositions 1, 4 et 5 (indices 0, 3 et 4).`,
          skills: ["Linéarité de l'espérance", "Variance", "Indépendance", "Écart type"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Échantillon de lancers d'une pièce équilibrée",
      statement: r`On lance $n$ fois une pièce équilibrée, les lancers étant supposés indépendants. Pour $i\in\{1\,;\,\dots\,;\,n\}$, on note $X_i$ la variable qui vaut $1$ si le $i$-ième lancer donne Pile et $0$ s'il donne Face. On pose
$$S_n=X_1+X_2+\cdots+X_n.$$
Ainsi, $S_n$ est le nombre total de Pile obtenus en $n$ lancers.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $n=3$, calculer l'espérance $E(S_3)$.`,
          answer: { type: "numeric", value: 3 / 2 },
          points: 1.75,
          solution: r`Pour chaque lancer, la pièce est équilibrée : la variable $X_i$ vaut $1$ avec la probabilité $\dfrac{1}{2}$ et $0$ avec la probabilité $\dfrac{1}{2}$. Elle suit donc la loi de Bernoulli de paramètre $\dfrac{1}{2}$, d'espérance
$$E(X_i)=\dfrac{1}{2}.$$
Par linéarité de l'espérance,
$$E(S_3)=E(X_1+X_2+X_3)=E(X_1)+E(X_2)+E(X_3)=3\times\dfrac{1}{2}=\dfrac{3}{2}.$$
On retrouve le résultat connu : le nombre moyen de Pile en $3$ lancers équilibrés vaut $1{,}5$.
**Réponse :** $E(S_3)=\dfrac{3}{2}=1{,}5$.`,
          skills: ["Linéarité de l'espérance", "Loi de Bernoulli", "Échantillon"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour $n=3$, calculer la variance $V(S_3)$.`,
          answer: { type: "numeric", value: 3 / 4 },
          points: 1.75,
          solution: r`La variable $X_i$ suit la loi de Bernoulli de paramètre $p=\dfrac{1}{2}$, donc
$$V(X_i)=p(1-p)=\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}.$$
Les variables $X_1$, $X_2$ et $X_3$ sont indépendantes (les lancers le sont), donc les variances s'additionnent :
$$V(S_3)=V(X_1+X_2+X_3)=V(X_1)+V(X_2)+V(X_3)=3\times\dfrac{1}{4}=\dfrac{3}{4}.$$
On vérifie que $\sigma(S_3)=\dfrac{\sqrt{3}}{2}\approx 0{,}866$, ce qui est cohérent avec le fait que $S_3$ prend ses valeurs dans $\{0\,;\,1\,;\,2\,;\,3\}$ avec une dispersion modérée.
**Réponse :** $V(S_3)=\dfrac{3}{4}=0{,}75$.`,
          skills: ["Variance", "Additivité de la variance", "Indépendance", "Loi de Bernoulli"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour $n$ quelconque, exprimer la variance $V(S_n)$ en fonction de $n$.`,
          answer: { type: "expression", expected: "n/4", variable: "n" },
          points: 2.5,
          solution: r`Les variables $X_1,\ldots,X_n$ sont indépendantes et toutes de même loi de Bernoulli de paramètre $\dfrac{1}{2}$. Chacune a pour variance
$$V(X_i)=\dfrac{1}{2}\times\left(1-\dfrac{1}{2}\right)=\dfrac{1}{4}.$$
Par additivité de la variance pour des variables indépendantes,
$$V(S_n)=\sum_{i=1}^{n}V(X_i)=n\times\dfrac{1}{4}=\dfrac{n}{4}.$$
Ainsi, la variance de $S_n$ croît linéairement avec $n$ (et son écart type $\sigma(S_n)=\dfrac{\sqrt{n}}{2}$ croît comme $\sqrt{n}$). En notant $n$ la variable, l'expression demandée est
$$\dfrac{n}{4}.$$
Contrôle : pour $n=3$, on retrouve $\dfrac{3}{4}$, ce qui correspond à la question 10.`,
          skills: ["Variance", "Échantillon", "Expression littérale", "Indépendance"],
        },
      ],
    },
  ],
};

export default exam;
