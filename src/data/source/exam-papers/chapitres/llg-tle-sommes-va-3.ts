import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Sommes de variables aléatoires n°3.
 * Somme de deux variables indépendantes, fréquence dans un grand
 * échantillon et échange de cadeaux (indicatrices non indépendantes).
 */
const exam: Exam = {
  id: "llg-tle-sommes-va-3",
  levelId: "terminale",
  chapterId: "tle-sommes-va",
  title: "Devoir type LLG / Henry-IV — Sommes de variables aléatoires (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : somme de capteurs indépendants, fréquence dans un échantillon de taille 100, échange de cadeaux et indicatrices non indépendantes. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Fréquence",
    "Indépendance",
    "Indicatrices",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Deux capteurs indépendants",
      statement: r`Deux capteurs $A$ et $B$ fonctionnent indépendamment l'un de l'autre. La variable $X$ désigne l'erreur de mesure (en dixièmes de degré) du capteur $A$ : elle prend les valeurs $0$, $1$ et $2$ avec les probabilités respectives
$$\dfrac{1}{4},\qquad \dfrac{1}{2},\qquad \dfrac{1}{4}.$$
La variable $Y$ désigne l'erreur de mesure (en dixièmes de degré) du capteur $B$ : elle prend les valeurs $1$ et $3$ avec les probabilités respectives
$$\dfrac{1}{3},\qquad \dfrac{2}{3}.$$
On pose $S=X+Y$ et $T=2X+Y$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(S)$ de l'erreur totale $S=X+Y$.`,
          answer: { type: "numeric", value: 10 / 3 },
          points: 1.5,
          solution: r`Calculons d'abord les espérances de $X$ et de $Y$ :
$$E(X)=0\times\dfrac{1}{4}+1\times\dfrac{1}{2}+2\times\dfrac{1}{4}=0+\dfrac{1}{2}+\dfrac{1}{2}=1,$$
$$E(Y)=1\times\dfrac{1}{3}+3\times\dfrac{2}{3}=\dfrac{1}{3}+2=\dfrac{7}{3}.$$
Par linéarité de l'espérance (sans condition d'indépendance),
$$E(S)=E(X+Y)=E(X)+E(Y)=1+\dfrac{7}{3}=\dfrac{10}{3}.$$
L'erreur totale moyenne vaut donc environ $3{,}33$ dixièmes de degré.
**Réponse :** $E(S)=\dfrac{10}{3}$.`,
          skills: ["Linéarité de l'espérance", "Espérance", "Loi discrète"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(Y)$ de l'erreur du capteur $B$.`,
          answer: { type: "numeric", value: 8 / 9 },
          points: 1.5,
          solution: r`Utilisons la formule de König : $V(Y)=E(Y^2)-\bigl(E(Y)\bigr)^2$. On a
$$E(Y^2)=1^2\times\dfrac{1}{3}+3^2\times\dfrac{2}{3}=\dfrac{1}{3}+9\times\dfrac{2}{3}=\dfrac{1}{3}+6=\dfrac{19}{3}.$$
D'après la question 1, $E(Y)=\dfrac{7}{3}$, donc $\bigl(E(Y)\bigr)^2=\dfrac{49}{9}$. Ainsi,
$$V(Y)=\dfrac{19}{3}-\dfrac{49}{9}=\dfrac{57}{9}-\dfrac{49}{9}=\dfrac{8}{9}.$$
On peut vérifier avec la définition : $Y$ prend les valeurs $1$ et $3$ avec les probabilités $\dfrac{1}{3}$ et $\dfrac{2}{3}$, et sa moyenne est $\dfrac{7}{3}$ ; on retrouve bien $\dfrac{8}{9}$.
**Réponse :** $V(Y)=\dfrac{8}{9}$.`,
          skills: ["Variance", "Formule de König", "Loi discrète"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(S)$ de l'erreur totale $S=X+Y$.`,
          answer: { type: "numeric", value: 25 / 18 },
          points: 2,
          solution: r`Commençons par la variance de $X$. On a $E(X)=1$ et
$$E(X^2)=0^2\times\dfrac{1}{4}+1^2\times\dfrac{1}{2}+2^2\times\dfrac{1}{4}=0+\dfrac{1}{2}+1=\dfrac{3}{2}.$$
Donc
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=\dfrac{3}{2}-1^2=\dfrac{1}{2}.$$
D'après la question 2, $V(Y)=\dfrac{8}{9}$. Les capteurs fonctionnant indépendamment, les variables $X$ et $Y$ sont indépendantes : les variances s'additionnent.
$$V(S)=V(X+Y)=V(X)+V(Y)=\dfrac{1}{2}+\dfrac{8}{9}=\dfrac{9}{18}+\dfrac{16}{18}=\dfrac{25}{18}.$$
On en déduit $\sigma(S)=\dfrac{5}{3\sqrt{2}}=\dfrac{5\sqrt{2}}{6}\approx 1{,}18$.
**Réponse :** $V(S)=\dfrac{25}{18}$.`,
          skills: ["Variance", "Additivité de la variance", "Indépendance", "Formule de König"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la variance $V(T)$ de la variable $T=2X+Y$.`,
          answer: { type: "numeric", value: 26 / 9 },
          points: 2,
          solution: r`Écrivons $T=2X+Y$. Comme $X$ et $Y$ sont indépendantes, les variables $2X$ et $Y$ sont aussi indépendantes, donc
$$V(T)=V(2X+Y)=V(2X)+V(Y).$$
Or $V(2X)=2^2V(X)=4V(X)$. D'après la question 3, $V(X)=\dfrac{1}{2}$ et, d'après la question 2, $V(Y)=\dfrac{8}{9}$. Ainsi,
$$V(T)=4\times\dfrac{1}{2}+\dfrac{8}{9}=2+\dfrac{8}{9}=\dfrac{18}{9}+\dfrac{8}{9}=\dfrac{26}{9}.$$
On peut contrôler l'espérance : $E(T)=2E(X)+E(Y)=2+\dfrac{7}{3}=\dfrac{13}{3}$.
**Réponse :** $V(T)=\dfrac{26}{9}$.`,
          skills: ["Variance", "Transformation affine", "Additivité de la variance", "Indépendance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fréquence dans un échantillon de taille 100",
      statement: r`Dans une population, $40\,\%$ des individus votent pour le candidat $A$. On interroge $n$ personnes choisies indépendamment les unes des autres, par tirages avec remise. Pour $i\in\{1\,;\,\dots\,;\,n\}$, on note $X_i$ la variable qui vaut $1$ si la $i$-ième personne interrogée vote pour $A$ et $0$ sinon. On pose
$$S_n=X_1+\cdots+X_n,\qquad F_n=\dfrac{S_n}{n}.$$
Ainsi, $F_n$ est la fréquence de votes pour $A$ dans l'échantillon. On s'intéresse au cas $n=100$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Pour $n=100$, calculer l'espérance $E(F_{100})$ de la fréquence observée.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.25,
          solution: r`Chaque variable $X_i$ suit la loi de Bernoulli de paramètre $p=0{,}4=\dfrac{2}{5}$, donc $E(X_i)=\dfrac{2}{5}$. Par linéarité,
$$E(S_{100})=100\times\dfrac{2}{5}=40,$$
puis, par linéarité de l'espérance (ou parce que $E(aS)=aE(S)$),
$$E(F_{100})=E\left(\dfrac{S_{100}}{100}\right)=\dfrac{1}{100}E(S_{100})=\dfrac{40}{100}=\dfrac{2}{5}=0{,}4.$$
La fréquence observée est une variable aléatoire d'espérance égale à la fréquence réelle $p$ dans la population.
**Réponse :** $E(F_{100})=\dfrac{2}{5}=0{,}4$.`,
          skills: ["Linéarité de l'espérance", "Fréquence", "Loi de Bernoulli", "Échantillon"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour $n=100$, calculer la variance $V(F_{100})$ de la fréquence observée.`,
          answer: { type: "numeric", value: 3 / 1250 },
          points: 1.75,
          solution: r`Chaque $X_i$ suit une loi de Bernoulli de paramètre $p=\dfrac{2}{5}$, donc
$$V(X_i)=p(1-p)=\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{6}{25}.$$
Les variables $X_1,\ldots,X_{100}$ sont indépendantes, donc
$$V(S_{100})=100\times\dfrac{6}{25}=4\times 6=24.$$
Enfin, $F_{100}=\dfrac{1}{100}S_{100}$, donc
$$V(F_{100})=\left(\dfrac{1}{100}\right)^2V(S_{100})=\dfrac{24}{10\,000}=\dfrac{3}{1250}=0{,}0024.$$
L'écart type de la fréquence est $\sigma(F_{100})=\sqrt{0{,}0024}\approx 0{,}049$, soit environ $4{,}9$ points de pourcentage.
**Réponse :** $V(F_{100})=\dfrac{3}{1250}=0{,}0024$.`,
          skills: ["Variance", "Additivité de la variance", "Fréquence", "Transformation affine"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour $n$ quelconque, exprimer la variance $V(F_n)$ de la fréquence $F_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "6/(25*n)", variable: "n" },
          points: 1.75,
          solution: r`Pour tout $n\geqslant 1$, les variables $X_1,\ldots,X_n$ sont indépendantes et de même variance $\dfrac{6}{25}$. Ainsi,
$$V(S_n)=n\times\dfrac{6}{25}=\dfrac{6n}{25}.$$
Comme $F_n=\dfrac{S_n}{n}$, on a
$$V(F_n)=V\left(\dfrac{1}{n}S_n\right)=\dfrac{1}{n^2}V(S_n)=\dfrac{1}{n^2}\times\dfrac{6n}{25}=\dfrac{6}{25n}.$$
En notant $n$ la variable, l'expression demandée est
$$\dfrac{6}{25n}.$$
Contrôle : pour $n=100$, on retrouve $\dfrac{6}{2500}=\dfrac{3}{1250}$, ce qui correspond à la question 6. La variance de la fréquence décroît comme $\dfrac{1}{n}$ lorsque la taille de l'échantillon augmente.`,
          skills: ["Variance", "Échantillon", "Fréquence", "Expression littérale"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Par quel facteur faut-il multiplier la taille $n$ de l'échantillon pour que l'écart type de $F_n$ soit divisé par $3$ ?`,
          options: [
            r`$3$`,
            r`$9$`,
            r`$\dfrac{1}{3}$`,
            r`$81$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`D'après la question 7, $V(F_n)=\dfrac{6}{25n}$, donc
$$\sigma(F_n)=\sqrt{\dfrac{6}{25n}}=\dfrac{\sqrt{6}}{5\sqrt{n}}.$$
Si la taille de l'échantillon devient $kn$ (avec $k>0$), alors
$$\sigma(F_{kn})=\dfrac{\sqrt{6}}{5\sqrt{kn}}=\dfrac{1}{\sqrt{k}}\times\dfrac{\sqrt{6}}{5\sqrt{n}}=\dfrac{1}{\sqrt{k}}\,\sigma(F_n).$$
Pour que l'écart type soit divisé par $3$, il faut donc $\sqrt{k}=3$, c'est-à-dire $k=9$. Multiplier la taille de l'échantillon par $9$ divise la variance par $9$ et l'écart type par $3$.

La bonne réponse est la deuxième proposition : $9$.`,
          skills: ["Écart type", "Variance", "Fréquence", "Proportionnalité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Échange de cadeaux et indicatrices",
      statement: r`Lors d'une fête, $6$ participants apportent chacun un cadeau. Tous les cadeaux sont mélangés puis chaque participant tire au hasard un cadeau, sans remise : on assimile cette distribution à une permutation aléatoire des $6$ cadeaux, toutes les permutations étant équiprobables.
Pour $i\in\{1\,;\,\dots\,;\,6\}$, on note $I_i$ la variable qui vaut $1$ si le $i$-ième participant reçoit son propre cadeau et $0$ sinon. On pose
$$X=I_1+I_2+\cdots+I_6,$$
le nombre de participants qui reçoivent leur propre cadeau.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Justifier que, pour chaque participant, la probabilité de recevoir son propre cadeau vaut $\dfrac{1}{6}$, et donner la loi de $I_i$.`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1.5,
          solution: r`Fixons un participant, disons le participant $1$. Les $6$ cadeaux étant répartis au hasard, le cadeau reçu par le participant $1$ est uniformément réparti parmi les $6$ cadeaux. Il y a donc une chance sur $6$ qu'il reçoive précisément son propre cadeau :
$$P(I_i=1)=\dfrac{1}{6}\qquad\text{pour tout }i\in\{1\,;\,\dots\,;\,6\}.$$
La variable $I_i$ ne prend que les valeurs $0$ et $1$. Elle suit donc la loi de Bernoulli de paramètre $\dfrac{1}{6}$, avec
$$P(I_i=0)=1-\dfrac{1}{6}=\dfrac{5}{6}.$$
La probabilité demandée est $P(I_i=1)=\dfrac{1}{6}$.
**Réponse :** $P(I_i=1)=\dfrac{1}{6}$.`,
          skills: ["Loi de Bernoulli", "Indicatrices", "Probabilité", "Symétrie"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`En déduire l'espérance $E(X)$ du nombre de participants qui reçoivent leur propre cadeau.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Par définition, $X=I_1+I_2+\cdots+I_6$. D'après la question 9, chaque $I_i$ suit une loi de Bernoulli de paramètre $\dfrac{1}{6}$, donc
$$E(I_i)=\dfrac{1}{6}.$$
Par linéarité de l'espérance, qui s'applique même si les variables ne sont pas indépendantes,
$$E(X)=E(I_1)+\cdots+E(I_6)=6\times\dfrac{1}{6}=1.$$
En moyenne, sur ce type d'échange, exactement un participant reçoit son propre cadeau. Ce résultat ne signifie pas que $X$ vaut toujours $1$ : $X$ peut valoir $0$, $1$, $2$, etc., mais sa moyenne vaut $1$.
**Réponse :** $E(X)=1$.`,
          skills: ["Linéarité de l'espérance", "Indicatrices", "Décomposition", "Interprétation"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes sur les indicatrices $I_1,\ldots,I_6$ et sur $X$, lesquelles sont vraies ?`,
          options: [
            r`Les variables $I_1,\ldots,I_6$ ne sont pas indépendantes.`,
            r`Si cinq participants sur six reçoivent leur propre cadeau, alors le sixième aussi.`,
            r`On peut affirmer que $V(X)=6\times\dfrac{1}{6}\times\dfrac{5}{6}=\dfrac{5}{6}$ d'après la formule $V(X)=\sum_{i=1}^{6}V(I_i)$.`,
            r`La linéarité de l'espérance permet d'affirmer que $E(X)=1$ sans supposer les indicatrices indépendantes.`,
            r`On a $V(X)=6\times\dfrac{1}{6}\times\dfrac{5}{6}$ car les indicatrices suivent toutes la même loi de Bernoulli.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 3,
          solution: r`Examinons chaque proposition.

**Proposition 1 (vraie).** Les indicatrices ne sont pas indépendantes. En effet, si le participant $1$ reçoit son propre cadeau, il ne reste que $5$ cadeaux pour les $5$ autres participants, dont les cadeaux sont répartis aléatoirement : pour le participant $2$, la probabilité de recevoir son propre cadeau devient $\dfrac{1}{5}$ (si le cadeau $1$ a bien été pris, ce qui est le cas), et non plus $\dfrac{1}{6}$. Plus simplement, on ne peut pas avoir exactement cinq participants qui reçoivent leur propre cadeau : si cinq cadeaux sont à leur place, le sixième l'est aussi.

**Proposition 2 (vraie).** C'est l'argument précédent. Si cinq participants ont reçu leur propre cadeau, il ne reste qu'un cadeau et qu'un participant, et ce cadeau est nécessairement le sien. Autrement dit, l'événement « exactement cinq cadeaux à leur place » est impossible. Plus directement, la dépendance se lit dans le calcul conditionnel : sachant que le participant $1$ a reçu son propre cadeau, il reste $5$ cadeaux pour les $5$ autres participants, donc $P(I_2=1\mid I_1=1)=\dfrac{1}{5}\neq\dfrac{1}{6}=P(I_2=1)$. Les indicatrices ne sont donc pas indépendantes.

**Proposition 3 (fausse).** L'égalité $V(X)=\sum V(I_i)$ n'est valable que pour des variables indépendantes (ou non corrélées). Ici, les indicatrices sont dépendantes, et l'on ne peut pas additionner les variances sans justification supplémentaire.

**Proposition 4 (vraie).** La linéarité de l'espérance $E(I_1+\cdots+I_6)=\sum E(I_i)$ est vraie pour toutes variables aléatoires ayant une espérance, sans hypothèse d'indépendance. C'est elle qui donne $E(X)=1$.

**Proposition 5 (fausse).** Le fait que les indicatrices aient la même loi (toutes de Bernoulli de paramètre $\dfrac{1}{6}$) permet de calculer chaque variance $V(I_i)=\dfrac{5}{36}$, mais ne permet pas de les additionner : l'additivité des variances exige l'indépendance, qui fait défaut ici.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Indépendance", "Indicatrices", "Variance", "Linéarité de l'espérance", "Démonstration"],
        },
      ],
    },
  ],
};

export default exam;
