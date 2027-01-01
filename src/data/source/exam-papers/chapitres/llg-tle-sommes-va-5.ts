import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Sommes de variables aléatoires n°5.
 * Défi : loi jointe, covariance et corrélation, variance d'un tirage sans
 * remise, combinaison linéaire optimale de deux estimateurs, covariance
 * d'indicatrices sans remise (« pour aller plus loin »).
 */
const exam: Exam = {
  id: "llg-tle-sommes-va-5",
  levelId: "terminale",
  chapterId: "tle-sommes-va",
  title: "Devoir type LLG / Henry-IV — Sommes de variables aléatoires (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : loi jointe, covariance et corrélation, tirage sans remise, combinaison linéaire optimale de deux estimateurs et question pour aller plus loin sur la covariance d'indicatrices. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Covariance",
    "Variance",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Loi jointe, covariance et corrélation",
      statement: r`Soient $X$ et $Y$ deux variables aléatoires prenant leurs valeurs dans $\{0\,;\,1\}$. Leur loi jointe est donnée par
$$P(X=0\,;\,Y=0)=0{,}3,\qquad P(X=0\,;\,Y=1)=0{,}2,$$
$$P(X=1\,;\,Y=0)=0{,}2,\qquad P(X=1\,;\,Y=1)=0{,}3.$$
On rappelle que la covariance de $X$ et $Y$ est définie par
$$\operatorname{Cov}(X\,;\,Y)=E(XY)-E(X)E(Y),$$
que le coefficient de corrélation linéaire est
$$\rho(X\,;\,Y)=\dfrac{\operatorname{Cov}(X\,;\,Y)}{\sigma(X)\,\sigma(Y)},$$
et que
$$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X\,;\,Y).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance du produit $E(XY)$.`,
          answer: { type: "numeric", value: 3 / 10 },
          points: 1.25,
          solution: r`La variable $XY$ prend ses valeurs dans $\{0\,;\,1\}$. Elle vaut $1$ uniquement lorsque $X=1$ et $Y=1$, et $0$ dans les trois autres cas. Donc
$$E(XY)=0\times\bigl(P(X=0\,;\,Y=0)+P(X=0\,;\,Y=1)+P(X=1\,;\,Y=0)\bigr)+1\times P(X=1\,;\,Y=1).$$
Ainsi,
$$E(XY)=0+1\times 0{,}3=0{,}3=\dfrac{3}{10}.$$
**Réponse :** $E(XY)=\dfrac{3}{10}=0{,}3$.`,
          skills: ["Loi jointe", "Espérance", "Produit de variables aléatoires"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la covariance $\operatorname{Cov}(X\,;\,Y)$.`,
          answer: { type: "numeric", value: 1 / 20 },
          points: 1.5,
          solution: r`Commençons par les lois marginales. En sommant sur les valeurs de $Y$ :
$$P(X=1)=P(X=1\,;\,Y=0)+P(X=1\,;\,Y=1)=0{,}2+0{,}3=0{,}5,$$
donc $P(X=0)=1-0{,}5=0{,}5$. De même, en sommant sur les valeurs de $X$ :
$$P(Y=1)=P(X=0\,;\,Y=1)+P(X=1\,;\,Y=1)=0{,}2+0{,}3=0{,}5,$$
donc $P(Y=0)=0{,}5$. Les variables $X$ et $Y$ suivent donc toutes deux la loi de Bernoulli de paramètre $\dfrac{1}{2}$, d'où
$$E(X)=0{,}5,\qquad E(Y)=0{,}5.$$
D'après la question 1, $E(XY)=0{,}3$. Ainsi,
$$\operatorname{Cov}(X\,;\,Y)=E(XY)-E(X)E(Y)=0{,}3-0{,}5\times 0{,}5=0{,}3-0{,}25=0{,}05=\dfrac{1}{20}.$$
La covariance est positive : $X$ et $Y$ tendent à prendre simultanément de grandes valeurs.
**Réponse :** $\operatorname{Cov}(X\,;\,Y)=\dfrac{1}{20}=0{,}05$.`,
          skills: ["Covariance", "Loi marginale", "Loi jointe", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(X+Y)$ de la somme $X+Y$.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.5,
          solution: r`Comme $X$ suit la loi de Bernoulli de paramètre $\dfrac{1}{2}$ (question 2),
$$V(X)=p(1-p)=\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}.$$
De même, $V(Y)=\dfrac{1}{4}$. La formule rappelée dans l'énoncé donne alors
$$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X\,;\,Y)=\dfrac{1}{4}+\dfrac{1}{4}+2\times\dfrac{1}{20}.$$
Donc
$$V(X+Y)=\dfrac{1}{2}+\dfrac{1}{10}=\dfrac{5}{10}+\dfrac{1}{10}=\dfrac{6}{10}=\dfrac{3}{5}.$$
On peut vérifier directement la loi de $X+Y$ : $X+Y$ vaut $0$ avec la probabilité $0{,}3$, $2$ avec la probabilité $0{,}3$, et $1$ avec la probabilité $0{,}2+0{,}2=0{,}4$. Alors $E(X+Y)=0+1\times 0{,}4+2\times 0{,}3=1$ et $E\bigl((X+Y)^2\bigr)=1\times 0{,}4+4\times 0{,}3=1{,}6$, d'où $V(X+Y)=1{,}6-1=0{,}6=\dfrac{3}{5}$.
**Réponse :** $V(X+Y)=\dfrac{3}{5}=0{,}6$.`,
          skills: ["Variance", "Covariance", "Loi d'une somme", "Vérification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer le coefficient de corrélation linéaire $\rho(X\,;\,Y)$.`,
          answer: { type: "numeric", value: 1 / 5 },
          points: 1.25,
          solution: r`On a vu que $X$ et $Y$ suivent la loi de Bernoulli de paramètre $\dfrac{1}{2}$, donc
$$\sigma(X)=\sigma(Y)=\sqrt{\dfrac{1}{4}}=\dfrac{1}{2}.$$
D'après la question 2, $\operatorname{Cov}(X\,;\,Y)=\dfrac{1}{20}$. Ainsi,
$$\rho(X\,;\,Y)=\dfrac{\operatorname{Cov}(X\,;\,Y)}{\sigma(X)\sigma(Y)}=\dfrac{\dfrac{1}{20}}{\dfrac{1}{2}\times\dfrac{1}{2}}=\dfrac{\dfrac{1}{20}}{\dfrac{1}{4}}=\dfrac{4}{20}=\dfrac{1}{5}=0{,}2.$$
Le coefficient de corrélation est bien compris entre $-1$ et $1$ ; sa valeur $0{,}2$ indique une corrélation linéaire positive mais faible.
**Réponse :** $\rho(X\,;\,Y)=\dfrac{1}{5}=0{,}2$.`,
          skills: ["Coefficient de corrélation", "Covariance", "Écart type", "Loi de Bernoulli"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les propositions suivantes concernant le couple $(X\,;\,Y)$ de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`Les variables $X$ et $Y$ ne sont pas indépendantes.`,
            r`On a $V(X+Y)=V(X)+V(Y)$.`,
            r`La covariance de $X$ et $Y$ est strictement positive.`,
            r`Le coefficient de corrélation linéaire vaut $5$.`,
            r`Si $X$ et $Y$ étaient indépendantes avec les mêmes lois marginales, on aurait $V(X+Y)=\dfrac{1}{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (vraie).** Si $X$ et $Y$ étaient indépendantes, on aurait
$$P(X=1\,;\,Y=1)=P(X=1)P(Y=1)=0{,}5\times 0{,}5=0{,}25.$$
Or $P(X=1\,;\,Y=1)=0{,}3\neq 0{,}25$. Donc $X$ et $Y$ ne sont pas indépendantes.

**Proposition 2 (fausse).** On a calculé $V(X+Y)=\dfrac{3}{5}=0{,}6$, alors que
$$V(X)+V(Y)=\dfrac{1}{4}+\dfrac{1}{4}=\dfrac{1}{2}=0{,}5.$$
Comme la covariance n'est pas nulle, l'additivité des variances est en défaut : $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X\,;\,Y)=\dfrac{1}{2}+\dfrac{1}{10}=\dfrac{3}{5}$.

**Proposition 3 (vraie).** D'après la question 2, $\operatorname{Cov}(X\,;\,Y)=\dfrac{1}{20}>0$.

**Proposition 4 (fausse).** Le coefficient de corrélation vaut $\rho=\dfrac{1}{5}=0{,}2$ (question 4), et non $5$. De plus, un coefficient de corrélation est toujours compris entre $-1$ et $1$.

**Proposition 5 (vraie).** Si $X$ et $Y$ étaient indépendantes avec les mêmes lois marginales, leurs variances resteraient égales à $\dfrac{1}{4}$ et la covariance serait nulle, donc
$$V(X+Y)=V(X)+V(Y)=\dfrac{1}{4}+\dfrac{1}{4}=\dfrac{1}{2}.$$

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Indépendance", "Covariance", "Variance", "Coefficient de corrélation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Variance d'un tirage sans remise",
      statement: r`Une urne contient $N=10$ boules indiscernables au toucher, dont $4$ boules rouges et $6$ boules bleues. On tire simultanément $n=3$ boules de l'urne, et on note $X$ le nombre de boules rouges obtenues.
On admet que, pour un tirage sans remise de $n$ boules dans une population de taille $N$ contenant une proportion $p$ d'éléments du type étudié, le nombre $X$ d'éléments de ce type vérifie
$$E(X)=np,\qquad V(X)=np(1-p)\times\dfrac{N-n}{N-1}.$$`,
      questions: [
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer l'espérance $E(X)$ du nombre de boules rouges tirées.`,
          answer: { type: "numeric", value: 6 / 5 },
          points: 1.5,
          solution: r`La proportion de boules rouges dans l'urne est
$$p=\dfrac{4}{10}=\dfrac{2}{5}.$$
Ici $n=3$ et $N=10$. D'après la formule admise,
$$E(X)=np=3\times\dfrac{2}{5}=\dfrac{6}{5}=1{,}2.$$
On retrouve le même résultat par la linéarité de l'espérance en écrivant $X=I_1+I_2+I_3$, où $I_j$ vaut $1$ si la $j$-ième boule tirée est rouge : par symétrie, chaque $I_j$ a pour espérance $\dfrac{4}{10}=\dfrac{2}{5}$, donc $E(X)=3\times\dfrac{2}{5}=\dfrac{6}{5}$.
**Réponse :** $E(X)=\dfrac{6}{5}=1{,}2$.`,
          skills: ["Tirage sans remise", "Espérance", "Linéarité de l'espérance", "Proportion"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer la variance $V(X)$ du nombre de boules rouges tirées.`,
          answer: { type: "numeric", value: 14 / 25 },
          points: 1.75,
          solution: r`Avec $n=3$, $N=10$ et $p=\dfrac{2}{5}$, on a $1-p=\dfrac{3}{5}$ et
$$\dfrac{N-n}{N-1}=\dfrac{10-3}{10-1}=\dfrac{7}{9}.$$
La formule admise donne
$$V(X)=np(1-p)\dfrac{N-n}{N-1}=3\times\dfrac{2}{5}\times\dfrac{3}{5}\times\dfrac{7}{9}.$$
Calculons :
$$3\times\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{18}{25},$$
puis
$$V(X)=\dfrac{18}{25}\times\dfrac{7}{9}=2\times\dfrac{7}{25}=\dfrac{14}{25}=0{,}56.$$
**Réponse :** $V(X)=\dfrac{14}{25}=0{,}56$.`,
          skills: ["Tirage sans remise", "Variance", "Calcul fractionnaire", "Formule"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Quelle est la valeur du facteur correctif $\dfrac{N-n}{N-1}$ et quelle interprétation peut-on en donner ?`,
          options: [
            r`$\dfrac{N-n}{N-1}=\dfrac{7}{9}$ : la variance est inférieure à celle d'un tirage avec remise de même taille.`,
            r`$\dfrac{N-n}{N-1}=\dfrac{7}{9}$ : la variance est supérieure à celle d'un tirage avec remise de même taille.`,
            r`$\dfrac{N-n}{N-1}=\dfrac{9}{7}$ : la variance est inférieure à celle d'un tirage avec remise de même taille.`,
            r`$\dfrac{N-n}{N-1}=1$ : la variance est la même que pour un tirage avec remise.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Avec $N=10$ et $n=3$,
$$\dfrac{N-n}{N-1}=\dfrac{10-3}{10-1}=\dfrac{7}{9}.$$
Ce facteur est strictement compris entre $0$ et $1$ dès que $1<n<N$, donc il réduit la variance par rapport à celle d'un tirage avec remise, qui vaut $np(1-p)=\dfrac{18}{25}$ :
$$V_{\text{sans remise}}=\dfrac{7}{9}\times\dfrac{18}{25}=\dfrac{14}{25}<\dfrac{18}{25}=V_{\text{avec remise}}.$$
Intuitivement, tirer sans remise appauvrit progressivement l'urne et introduit une dépendance négative entre les tirages : savoir qu'une boule rouge a déjà été tirée diminue la probabilité d'en tirer une autre, ce qui réduit la dispersion du nombre total de boules rouges. Lorsque $n=N$ (on tire toutes les boules), le facteur vaut $0$ et la variance est nulle, ce qui est cohérent puisque $X$ est alors constamment égal au nombre total de boules rouges.

La bonne réponse est la première proposition.`,
          skills: ["Tirage sans remise", "Variance", "Interprétation", "Comparaison"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Combinaison linéaire optimale de deux estimateurs",
      statement: r`Deux capteurs indépendants fournissent deux estimations $X$ et $Y$ d'une même grandeur inconnue $\mu$. On suppose que
$$E(X)=E(Y)=\mu,\qquad V(X)=4,\qquad V(Y)=1.$$
Pour un réel $x\in[0\,;\,1]$, on considère l'estimateur combiné
$$T_x=xX+(1-x)Y.$$
Ainsi, $x$ représente le poids accordé au capteur $X$ et $1-x$ le poids accordé au capteur $Y$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Que vaut l'espérance $E(T_x)$ pour $x\in[0\,;\,1]$ ?`,
          options: [
            r`$E(T_x)=\mu$ pour tout $x\in[0\,;\,1]$.`,
            r`$E(T_x)=x\mu$.`,
            r`$E(T_x)=(1-x)\mu$.`,
            r`$E(T_x)=\dfrac{\mu}{2}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Par linéarité de l'espérance,
$$E(T_x)=E\bigl(xX+(1-x)Y\bigr)=x E(X)+(1-x)E(Y).$$
Or $E(X)=E(Y)=\mu$, donc
$$E(T_x)=x\mu+(1-x)\mu=\bigl(x+1-x\bigr)\mu=\mu.$$
L'estimateur combiné $T_x$ est donc sans biais pour toute valeur de $x$ : son espérance est toujours $\mu$. Seule sa variance dépend de $x$.

La bonne réponse est la première proposition.`,
          skills: ["Linéarité de l'espérance", "Combinaison linéaire", "Estimateur", "Espérance"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Exprimer la variance $V(T_x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "5*x^2-2*x+1", variable: "x" },
          points: 1.75,
          solution: r`Les variables $X$ et $Y$ sont indépendantes, donc les variables $xX$ et $(1-x)Y$ le sont aussi, et les variances s'additionnent :
$$V(T_x)=V\bigl(xX+(1-x)Y\bigr)=V(xX)+V\bigl((1-x)Y\bigr).$$
Or $V(xX)=x^2V(X)=4x^2$ et $V\bigl((1-x)Y\bigr)=(1-x)^2V(Y)=(1-x)^2$. Ainsi,
$$V(T_x)=4x^2+(1-x)^2=4x^2+1-2x+x^2=5x^2-2x+1.$$
L'expression demandée est donc
$$5x^2-2x+1.$$
Contrôles : pour $x=0$, $T_0=Y$ et $V(T_0)=1$ ; pour $x=1$, $T_1=X$ et $V(T_1)=4$ ; pour $x=\dfrac{1}{2}$, on obtient $5\times\dfrac{1}{4}-1+1=\dfrac{5}{4}$.`,
          skills: ["Variance", "Combinaison linéaire", "Indépendance", "Expression littérale"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer la valeur de $x$ qui minimise la variance $V(T_x)$.`,
          answer: { type: "numeric", value: 1 / 5 },
          points: 1.25,
          solution: r`D'après la question 10, $V(T_x)=5x^2-2x+1$. Cette expression est un trinôme du second degré en $x$, de la forme $ax^2+bx+c$ avec $a=5>0$, $b=-2$ et $c=1$. La fonction est donc convexe et atteint son minimum au sommet d'abscisse
$$x_0=-\dfrac{b}{2a}=-\dfrac{-2}{2\times 5}=\dfrac{2}{10}=\dfrac{1}{5}.$$
On peut aussi écrire sous forme canonique :
$$V(T_x)=5\left(x-\dfrac{1}{5}\right)^2+\dfrac{4}{5},$$
ce qui montre que le minimum est atteint pour $x=\dfrac{1}{5}$. Cette valeur appartient bien à l'intervalle $[0\,;\,1]$.
**Réponse :** $x=\dfrac{1}{5}=0{,}2$.`,
          skills: ["Optimisation", "Second degré", "Variance", "Forme canonique"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer la variance minimale $V(T_{1/5})$.`,
          answer: { type: "numeric", value: 4 / 5 },
          points: 1.25,
          solution: r`D'après la question 11, le minimum de $V(T_x)$ vaut
$$V(T_{1/5})=5\left(\dfrac{1}{5}\right)^2-2\times\dfrac{1}{5}+1=\dfrac{5}{25}-\dfrac{2}{5}+1=\dfrac{1}{5}-\dfrac{2}{5}+\dfrac{5}{5}=\dfrac{4}{5}.$$
On retrouve aussi ce résultat avec la forme canonique $V(T_x)=5\left(x-\dfrac{1}{5}\right)^2+\dfrac{4}{5}$. La variance minimale est donc
$$V_{\min}=\dfrac{4}{5}=0{,}8.$$
À titre de comparaison, les variances des deux capteurs seuls valent $4$ et $1$ : la combinaison optimale, qui donne le poids $\dfrac{1}{5}$ au capteur le moins précis et $\dfrac{4}{5}$ au plus précis, divise la variance par rapport au meilleur des deux capteurs. Ce poids est inversement proportionnel aux variances : $\dfrac{1/4}{1/4+1}=\dfrac{1}{5}$ pour $X$ et $\dfrac{1}{1/4+1}=\dfrac{4}{5}$ pour $Y$.
**Réponse :** $V_{\min}=\dfrac{4}{5}=0{,}8$.`,
          skills: ["Variance", "Optimisation", "Combinaison linéaire", "Interprétation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Covariance de deux indicatrices sans remise",
      statement: r`On reprend l'urne de l'exercice 2 : elle contient $N=10$ boules, dont $4$ rouges et $6$ bleues. On tire maintenant successivement deux boules, sans remise. Pour $j\in\{1\,;\,2\}$, on note $I_j$ la variable qui vaut $1$ si la $j$-ième boule tirée est rouge et $0$ sinon.
On rappelle que
$$\operatorname{Cov}(I_1\,;\,I_2)=E(I_1I_2)-E(I_1)E(I_2)$$
et que
$$V(I_1+I_2)=V(I_1)+V(I_2)+2\operatorname{Cov}(I_1\,;\,I_2).$$`,
      questions: [
        {
          id: "13",
          label: "13.",
          prompt: r`Question pour aller plus loin. Calculer la covariance $\operatorname{Cov}(I_1\,;\,I_2)$ des deux indicatrices.`,
          answer: { type: "numeric", value: -2 / 75 },
          points: 1.5,
          solution: r`Commençons par les espérances. La première boule tirée est rouge avec la probabilité $p=\dfrac{4}{10}=\dfrac{2}{5}$, donc $E(I_1)=\dfrac{2}{5}$. Par symétrie, la seconde boule tirée est aussi rouge avec la probabilité $\dfrac{4}{10}$ (chaque boule a la même chance d'occuper la seconde place), donc $E(I_2)=\dfrac{2}{5}$.

Calculons $E(I_1I_2)$. La variable $I_1I_2$ vaut $1$ si et seulement si les deux boules tirées sont rouges, et $0$ sinon. Donc
$$E(I_1I_2)=P(I_1=1\text{ et }I_2=1)=P(I_1=1)\times P_{I_1=1}(I_2=1).$$
Or, si la première boule tirée est rouge, il reste $9$ boules dans l'urne, dont $3$ rouges, donc $P_{I_1=1}(I_2=1)=\dfrac{3}{9}=\dfrac{1}{3}$. Ainsi,
$$E(I_1I_2)=\dfrac{2}{5}\times\dfrac{1}{3}=\dfrac{2}{15}.$$
Par conséquent,
$$\operatorname{Cov}(I_1\,;\,I_2)=E(I_1I_2)-E(I_1)E(I_2)=\dfrac{2}{15}-\dfrac{2}{5}\times\dfrac{2}{5}=\dfrac{2}{15}-\dfrac{4}{25}.$$
Mettons au dénominateur $75$ :
$$\operatorname{Cov}(I_1\,;\,I_2)=\dfrac{10}{75}-\dfrac{12}{75}=-\dfrac{2}{75}.$$
La covariance est négative, ce qui traduit la dépendance négative due au tirage sans remise : savoir que la première boule est rouge réduit la probabilité que la seconde le soit.
**Réponse :** $\operatorname{Cov}(I_1\,;\,I_2)=-\dfrac{2}{75}$.`,
          skills: ["Covariance", "Tirage sans remise", "Indicatrices", "Probabilité conditionnelle"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`En déduire la variance $V(I_1+I_2)$, puis vérifier qu'elle coïncide avec la formule de l'exercice 2 pour $n=2$.`,
          answer: { type: "numeric", value: 32 / 75 },
          points: 1.5,
          solution: r`Chaque indicatrice $I_j$ suit la loi de Bernoulli de paramètre $p=\dfrac{2}{5}$, donc
$$V(I_1)=V(I_2)=p(1-p)=\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{6}{25}.$$
D'après la question 13, $\operatorname{Cov}(I_1\,;\,I_2)=-\dfrac{2}{75}$. Ainsi,
$$V(I_1+I_2)=V(I_1)+V(I_2)+2\operatorname{Cov}(I_1\,;\,I_2)=\dfrac{6}{25}+\dfrac{6}{25}+2\times\left(-\dfrac{2}{75}\right).$$
Donc
$$V(I_1+I_2)=\dfrac{12}{25}-\dfrac{4}{75}=\dfrac{36}{75}-\dfrac{4}{75}=\dfrac{32}{75}.$$
Vérifions avec la formule de l'exercice 2 pour $n=2$, $N=10$ et $p=\dfrac{2}{5}$ :
$$V(X)=np(1-p)\dfrac{N-n}{N-1}=2\times\dfrac{2}{5}\times\dfrac{3}{5}\times\dfrac{10-2}{10-1}=\dfrac{12}{25}\times\dfrac{8}{9}=\dfrac{96}{225}=\dfrac{32}{75}.$$
Les deux calculs coïncident. Plus généralement, pour deux tirages sans remise dans une population de taille $N$ et de proportion $p$, on obtient
$$\operatorname{Cov}(I_1\,;\,I_2)=-\dfrac{p(1-p)}{N-1},$$
ce qui, reporté dans la formule de la variance de $I_1+I_2$, redonne bien $2p(1-p)\dfrac{N-2}{N-1}$.
**Réponse :** $V(I_1+I_2)=\dfrac{32}{75}$.`,
          skills: ["Variance", "Covariance", "Tirage sans remise", "Vérification"],
        },
      ],
    },
  ],
};

export default exam;
