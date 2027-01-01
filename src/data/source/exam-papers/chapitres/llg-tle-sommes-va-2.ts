import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Sommes de variables aléatoires n°2.
 * Variance d'une somme de variables liées, échantillon et moyenne,
 * décomposition d'un nombre de défauts en indicatrices de Bernoulli.
 */
const exam: Exam = {
  id: "llg-tle-sommes-va-2",
  levelId: "terminale",
  chapterId: "tle-sommes-va",
  title: "Devoir type LLG / Henry-IV — Sommes de variables aléatoires (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : somme de deux variables liées, échantillon et variance de la moyenne, décomposition en indicatrices de Bernoulli. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Variance",
    "Échantillon",
    "Indépendance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Deux variables liées par $Y=2-X$",
      statement: r`Une variable aléatoire $X$ prend chacune des valeurs $0$, $1$ et $2$ avec la probabilité $\dfrac{1}{3}$. On définit une seconde variable aléatoire $Y$ par
$$Y=2-X.$$
Ainsi, lorsque $X$ vaut $0$, $1$ ou $2$, la variable $Y$ vaut respectivement $2$, $1$ ou $0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X+Y)$ de la somme $X+Y$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour chaque valeur possible de $X$, on a $X+Y=X+(2-X)=2$. La variable $X+Y$ est donc constante égale à $2$, et son espérance vaut
$$E(X+Y)=2.$$
On vérifie par la linéarité de l'espérance : $X$ prend les valeurs $0$, $1$, $2$ avec la probabilité $\dfrac{1}{3}$ chacune, donc
$$E(X)=\dfrac{0+1+2}{3}=1.$$
De même, $Y$ prend les valeurs $2$, $1$, $0$ avec la probabilité $\dfrac{1}{3}$ chacune, donc
$$E(Y)=\dfrac{2+1+0}{3}=1.$$
Ainsi $E(X+Y)=E(X)+E(Y)=1+1=2$.
**Réponse :** $E(X+Y)=2$.`,
          skills: ["Linéarité de l'espérance", "Loi uniforme discrète", "Variable aléatoire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X+Y)$ de la somme $X+Y$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $X+Y=2$ pour toute valeur prise par $X$, la variable aléatoire $X+Y$ est constante égale à $2$. Une variable constante n'a aucune dispersion autour de sa moyenne :
$$V(X+Y)=E\bigl((X+Y-2)^2\bigr)=E(0^2)=0.$$
Plus directement, $V(2)=0$. Il ne faut pas conclure ici que $V(X+Y)=V(X)+V(Y)$ : les variables $X$ et $Y$ sont fortement dépendantes (connaître $X$ détermine entièrement $Y$).
**Réponse :** $V(X+Y)=0$.`,
          skills: ["Variance", "Variable constante", "Dépendance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la somme des variances $V(X)+V(Y)$ et la comparer à $V(X+Y)$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1.5,
          solution: r`Calculons $V(X)$ avec la formule de König. On a $E(X)=1$ et
$$E(X^2)=\dfrac{0^2+1^2+2^2}{3}=\dfrac{0+1+4}{3}=\dfrac{5}{3},$$
donc
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=\dfrac{5}{3}-1^2=\dfrac{5}{3}-1=\dfrac{2}{3}.$$
La variable $Y=2-X$ a la même loi que $X$ (elle prend aussi $0$, $1$, $2$ avec la probabilité $\dfrac{1}{3}$ chacune), donc $V(Y)=V(X)=\dfrac{2}{3}$. Ainsi,
$$V(X)+V(Y)=\dfrac{2}{3}+\dfrac{2}{3}=\dfrac{4}{3}.$$
Or, d'après la question 2, $V(X+Y)=0$. On constate que
$$V(X+Y)=0\neq\dfrac{4}{3}=V(X)+V(Y).$$
L'additivité des variances est donc en défaut pour ces variables non indépendantes : la relation $V(X+Y)=V(X)+V(Y)$ n'est vraie que sous l'hypothèse d'indépendance (ou, plus généralement, lorsque la covariance est nulle).
**Réponse :** $V(X)+V(Y)=\dfrac{4}{3}$, alors que $V(X+Y)=0$.`,
          skills: ["Variance", "Formule de König", "Comparaison", "Dépendance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes concernant les variables $X$ et $Y$ de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`On a $E(X+Y)=E(X)+E(Y)$ sans avoir besoin de supposer $X$ et $Y$ indépendantes.`,
            r`Pour tout couple de variables aléatoires $(X\,;\,Y)$, on a $V(X+Y)=V(X)+V(Y)$.`,
            r`Ici, l'égalité $V(X+Y)=V(X)+V(Y)$ est fausse parce que $X$ et $Y$ ne sont pas indépendantes.`,
            r`Si $X$ et $Y$ étaient indépendantes, on aurait $V(X+Y)=V(X)+V(Y)$.`,
            r`Si $X$ et $Y$ sont indépendantes, alors $V(X-Y)=V(X)-V(Y)$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Analysons chaque affirmation.

**Affirmation 1 (vraie).** La linéarité de l'espérance $E(X+Y)=E(X)+E(Y)$ est valable pour toutes variables aléatoires ayant une espérance, indépendantes ou non. C'est ce que nous avons utilisé à la question 1.

**Affirmation 2 (fausse).** L'additivité des variances n'est pas universelle : l'exercice fournit précisément un contre-exemple, avec $V(X+Y)=0$ et $V(X)+V(Y)=\dfrac{4}{3}$. Ici $Y=2-X$ est une fonction affine de $X$, donc $X$ et $Y$ sont dépendantes.

**Affirmation 3 (vraie).** C'est le constat des questions 2 et 3 : $X$ et $Y$ ne sont pas indépendantes, et $V(X+Y)\neq V(X)+V(Y)$.

**Affirmation 4 (vraie).** C'est le théorème d'additivité de la variance pour deux variables indépendantes.

**Affirmation 5 (fausse).** Si $X$ et $Y$ sont indépendantes, alors $X$ et $-Y$ le sont aussi, donc
$$V(X-Y)=V(X+(-Y))=V(X)+V(-Y)=V(X)+(-1)^2V(Y)=V(X)+V(Y).$$
Les variances s'additionnent, que l'on somme ou que l'on retranche des variables indépendantes.

Les affirmations vraies sont les affirmations 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Linéarité de l'espérance", "Variance", "Indépendance", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Échantillon et variance de la moyenne",
      statement: r`Dans une grande population, un caractère est présent chez $25\,\%$ des individus. On prélève $n$ individus, assimilés à des tirages indépendants avec remise. Pour $i\in\{1\,;\,\dots\,;\,n\}$, on note $X_i$ la variable qui vaut $1$ si le $i$-ième individu présente le caractère et $0$ sinon. On pose
$$S_n=X_1+X_2+\cdots+X_n,\qquad M_n=\dfrac{S_n}{n}.$$
Ainsi, $S_n$ est le nombre d'individus présentant le caractère dans l'échantillon et $M_n$ en est la fréquence (ou proportion). On donne ci-dessous les valeurs numériques pour $n=48$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Pour $n=48$, calculer l'espérance $E(S_{48})$ du nombre d'individus présentant le caractère.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.25,
          solution: r`Chaque variable $X_i$ suit une loi de Bernoulli de paramètre $p=0{,}25=\dfrac{1}{4}$, donc
$$E(X_i)=p=\dfrac{1}{4}.$$
Par linéarité de l'espérance,
$$E(S_{48})=E(X_1+\cdots+X_{48})=\sum_{i=1}^{48}E(X_i)=48\times\dfrac{1}{4}=12.$$
En moyenne, sur $48$ individus prélevés, $12$ présentent le caractère.
**Réponse :** $E(S_{48})=12$.`,
          skills: ["Linéarité de l'espérance", "Loi de Bernoulli", "Échantillon"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour $n=48$, calculer la variance $V(S_{48})$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Pour chaque $i$, la variable $X_i$ suit la loi de Bernoulli de paramètre $p=\dfrac{1}{4}$, donc
$$V(X_i)=p(1-p)=\dfrac{1}{4}\times\dfrac{3}{4}=\dfrac{3}{16}.$$
Les variables $X_1,\ldots,X_{48}$ sont indépendantes, donc les variances s'additionnent :
$$V(S_{48})=\sum_{i=1}^{48}V(X_i)=48\times\dfrac{3}{16}=3\times 3=9.$$
On en déduit que l'écart type vaut $\sigma(S_{48})=\sqrt{9}=3$.
**Réponse :** $V(S_{48})=9$.`,
          skills: ["Variance", "Additivité de la variance", "Indépendance", "Échantillon"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`En déduire la variance $V(M_{48})$ de la fréquence $M_{48}=\dfrac{S_{48}}{48}$.`,
          answer: { type: "numeric", value: 1 / 256 },
          points: 1.5,
          solution: r`On a $M_{48}=\dfrac{S_{48}}{48}=\dfrac{1}{48}S_{48}$. La variance est multipliée par le carré du coefficient :
$$V(M_{48})=V\left(\dfrac{1}{48}S_{48}\right)=\left(\dfrac{1}{48}\right)^2V(S_{48})=\dfrac{9}{48^2}.$$
Or $48^2=2304$ et $9\times 256=2304$, donc
$$V(M_{48})=\dfrac{9}{2304}=\dfrac{1}{256}=0{,}00390625.$$
L'écart type de la fréquence vaut alors $\sigma(M_{48})=\dfrac{1}{16}=0{,}0625$.
**Réponse :** $V(M_{48})=\dfrac{1}{256}$.`,
          skills: ["Variance", "Transformation affine", "Fréquence", "Moyenne"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour $n$ quelconque, exprimer la variance $V(M_n)$ de la fréquence $M_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "3/(16*n)", variable: "n" },
          points: 1.75,
          solution: r`Pour tout $n\geqslant 1$, les variables $X_1,\ldots,X_n$ sont indépendantes et de variance $p(1-p)=\dfrac{3}{16}$. Donc
$$V(S_n)=n\times\dfrac{3}{16}=\dfrac{3n}{16}.$$
Comme $M_n=\dfrac{S_n}{n}=\dfrac{1}{n}S_n$, la variance est divisée par $n^2$ :
$$V(M_n)=\left(\dfrac{1}{n}\right)^2V(S_n)=\dfrac{1}{n^2}\times\dfrac{3n}{16}=\dfrac{3}{16n}.$$
En notant $n$ la variable, l'expression demandée est
$$\dfrac{3}{16n}.$$
Contrôle : pour $n=48$, on obtient $\dfrac{3}{16\times 48}=\dfrac{3}{768}=\dfrac{1}{256}$, ce qui correspond à la question 7. On remarque que la variance de la fréquence tend vers $0$ lorsque $n$ tend vers $+\infty$.`,
          skills: ["Variance", "Échantillon", "Fréquence", "Expression littérale"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Si l'on multiplie la taille de l'échantillon par $4$, que devient l'écart type de la fréquence $M_n$ ?`,
          options: [
            r`Il est divisé par $2$.`,
            r`Il est divisé par $4$.`,
            r`Il est multiplié par $2$.`,
            r`Il est inchangé.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question 8, $V(M_n)=\dfrac{3}{16n}$, donc l'écart type de $M_n$ vaut
$$\sigma(M_n)=\sqrt{\dfrac{3}{16n}}=\dfrac{\sqrt{3}}{4\sqrt{n}}.$$
Si l'on remplace $n$ par $4n$, on obtient
$$\sigma(M_{4n})=\dfrac{\sqrt{3}}{4\sqrt{4n}}=\dfrac{\sqrt{3}}{4\times 2\sqrt{n}}=\dfrac{1}{2}\times\dfrac{\sqrt{3}}{4\sqrt{n}}=\dfrac{1}{2}\sigma(M_n).$$
L'écart type est donc divisé par $2$ (et la variance est divisée par $4$). Plus généralement, pour diviser l'écart type de $M_n$ par $k$, il faut multiplier la taille de l'échantillon par $k^2$.

La bonne réponse est la première proposition.`,
          skills: ["Écart type", "Variance", "Fréquence", "Proportionnalité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Nombre de défauts et décomposition en indicatrices",
      statement: r`Un appareil électronique est constitué de trois composants indépendants : un composant $A$, un composant $B$ et un composant $C$. Les probabilités qu'un composant présente un défaut sont respectivement
$$p_A=\dfrac{1}{10},\qquad p_B=\dfrac{1}{5},\qquad p_C=\dfrac{3}{10}.$$
On note $X$ le nombre total de composants défectueux parmi les trois.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer l'espérance $E(X)$ du nombre total de composants défectueux.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 2,
          solution: r`Introduisons les variables indicatrices $I_A$, $I_B$ et $I_C$ définies par $I_A=1$ si le composant $A$ est défectueux et $I_A=0$ sinon, et de même pour $B$ et $C$. Alors
$$X=I_A+I_B+I_C.$$
Chaque indicatrice suit une loi de Bernoulli de paramètre la probabilité de défaut correspondante, donc
$$E(I_A)=\dfrac{1}{10},\qquad E(I_B)=\dfrac{1}{5},\qquad E(I_C)=\dfrac{3}{10}.$$
Par linéarité de l'espérance,
$$E(X)=E(I_A)+E(I_B)+E(I_C)=\dfrac{1}{10}+\dfrac{1}{5}+\dfrac{3}{10}=\dfrac{1+2+3}{10}=\dfrac{6}{10}=\dfrac{3}{5}.$$
En moyenne, cet appareil présente donc $0{,}6$ composant défectueux.
**Réponse :** $E(X)=\dfrac{3}{5}=0{,}6$.`,
          skills: ["Linéarité de l'espérance", "Variables indicatrices", "Loi de Bernoulli", "Décomposition"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer la variance $V(X)$ du nombre total de composants défectueux.`,
          answer: { type: "numeric", value: 23 / 50 },
          points: 2,
          solution: r`Reprenons $X=I_A+I_B+I_C$. Pour une variable de Bernoulli de paramètre $p$, la variance vaut $p(1-p)$. Ainsi,
$$V(I_A)=\dfrac{1}{10}\times\dfrac{9}{10}=\dfrac{9}{100},\qquad V(I_B)=\dfrac{1}{5}\times\dfrac{4}{5}=\dfrac{4}{25}=\dfrac{16}{100},$$
$$V(I_C)=\dfrac{3}{10}\times\dfrac{7}{10}=\dfrac{21}{100}.$$
Les composants sont indépendants, donc les indicatrices $I_A$, $I_B$ et $I_C$ sont indépendantes. Les variances s'additionnent :
$$V(X)=V(I_A)+V(I_B)+V(I_C)=\dfrac{9}{100}+\dfrac{16}{100}+\dfrac{21}{100}=\dfrac{46}{100}=\dfrac{23}{50}.$$
On en déduit $\sigma(X)=\sqrt{\dfrac{23}{50}}\approx 0{,}678$.
**Réponse :** $V(X)=\dfrac{23}{50}=0{,}46$.`,
          skills: ["Variance", "Additivité de la variance", "Variables indicatrices", "Indépendance"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour justifier que $V(X)=V(I_A)+V(I_B)+V(I_C)$, quelle hypothèse est indispensable parmi les suivantes ?`,
          options: [
            r`L'indépendance des trois indicatrices $I_A$, $I_B$ et $I_C$.`,
            r`Le fait que les trois indicatrices aient la même loi.`,
            r`Le fait que chaque indicatrice suive une loi de Bernoulli.`,
            r`Le fait que $E(X)=\dfrac{3}{5}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`La formule $V(X+Y)=V(X)+V(Y)$ n'est vraie en général que si $X$ et $Y$ sont indépendantes. Pour trois variables, l'additivité $V(I_A+I_B+I_C)=V(I_A)+V(I_B)+V(I_C)$ nécessite donc que les trois indicatrices soient indépendantes (ou, plus généralement, non corrélées deux à deux). C'est le cas ici puisque les composants sont indépendants. La bonne réponse est la première proposition.

Les autres propositions ne conviennent pas :
- les trois indicatrices n'ont pas la même loi, puisque leurs paramètres $\dfrac{1}{10}$, $\dfrac{1}{5}$ et $\dfrac{3}{10}$ sont différents ; l'additivité de la variance ne demande pas l'identité des lois, seulement l'indépendance ;
- le fait que chaque indicatrice suive une loi de Bernoulli permet de calculer chaque variance $p_i(1-p_i)$, mais ne suffit pas à additionner les variances sans indépendance ;
- la valeur de $E(X)$ n'intervient pas dans le calcul de la variance.

La bonne réponse est donc l'indépendance des trois indicatrices.`,
          skills: ["Variance", "Indépendance", "Additivité de la variance", "Hypothèses"],
        },
      ],
    },
  ],
};

export default exam;
