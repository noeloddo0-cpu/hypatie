import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Concentration et loi des grands nombres n°2.
 * Démonstration et optimalité de Markov, marche aléatoire biaisée et
 * inégalité de concentration, comparaison de majorants pour une proportion.
 */
const exam: Exam = {
  id: "llg-tle-concentration-2",
  levelId: "terminale",
  chapterId: "tle-concentration",
  title:
    "Devoir type LLG / Henry-IV — Concentration et loi des grands nombres (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : démonstration et cas d'égalité de l'inégalité de Markov, marche aléatoire biaisée et concentration de la vitesse moyenne, comparaison de majorants pour estimer une proportion inconnue. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Inégalité de Markov",
    "Marche aléatoire",
    "Inégalité de concentration",
    "Proportion",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Démonstration et optimalité de l'inégalité de Markov",
      statement: r`Dans tout l'exercice, $X$ désigne une variable aléatoire prenant un nombre fini de valeurs $x_1,\ldots,x_r$ positives ou nulles, d'espérance $E(X)$ finie. Pour tout réel $a>0$, on note $\mathbf{1}_{\{X\geqslant a\}}$ la variable aléatoire qui vaut $1$ lorsque $X\geqslant a$ et $0$ sinon. On rappelle que
$$E(X)=\sum_{i=1}^{r} x_i\,P(X=x_i).$$
L'objectif est de reconstituer la démonstration de l'inégalité de Markov, d'en étudier le cas d'égalité et de vérifier qu'elle est optimale.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre arguments suivants, lequel établit correctement l'inégalité de Markov $P(X\geqslant a)\leqslant \dfrac{E(X)}{a}$ ?`,
          options: [
            r`On a $E(X)=\displaystyle\sum_{x_i<a} x_i\,P(X=x_i)+\sum_{x_i\geqslant a} x_i\,P(X=x_i)$, et la première somme est nulle car $x_i<a$, donc $E(X)=a\,P(X\geqslant a)$.`,
            r`On a $E(X)=\displaystyle\sum_{x_i<a} x_i\,P(X=x_i)+\sum_{x_i\geqslant a} x_i\,P(X=x_i)\geqslant \sum_{x_i\geqslant a} a\,P(X=x_i)=a\,P(X\geqslant a)$, car $x_i\geqslant 0$ dans la première somme et $x_i\geqslant a$ dans la seconde.`,
            r`Comme $X$ est positive, $E(X)\leqslant a\,P(X\geqslant a)$, et l'on obtient l'inégalité en divisant par $a$.`,
            r`On applique l'inégalité de Markov à la variable $X^2$ avec le seuil $a^2$, ce qui donne directement $P(X\geqslant a)\leqslant \dfrac{E(X)}{a}$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Reprenons la démonstration. Séparons les valeurs de $X$ selon qu'elles sont strictement inférieures à $a$ ou supérieures ou égales à $a$ :
$$E(X)=\sum_{x_i<a} x_i\,P(X=x_i)+\sum_{x_i\geqslant a} x_i\,P(X=x_i).$$
Dans la première somme, chaque $x_i$ est positif ou nul (hypothèse sur $X$), donc chaque terme $x_i\,P(X=x_i)$ est positif ou nul, et la somme est positive ou nulle. Dans la seconde somme, chaque $x_i$ vérifie $x_i\geqslant a$, donc
$$\sum_{x_i\geqslant a} x_i\,P(X=x_i)\geqslant \sum_{x_i\geqslant a} a\,P(X=x_i)=a\,P(X\geqslant a).$$
En ajoutant les deux constatations :
$$E(X)\geqslant 0+a\,P(X\geqslant a).$$
Comme $a>0$, en divisant par $a$ on obtient bien
$$P(X\geqslant a)\leqslant \frac{E(X)}{a}.$$

Analysons les autres propositions :
- la proposition 1 est fausse : la première somme n'est pas nulle en général, elle est seulement positive ou nulle ; et l'égalité $E(X)=aP(X\geqslant a)$ n'est vraie que dans le cas d'égalité ;
- la proposition 3 est fausse : l'inégalité écrite est renversée ;
- la proposition 4 est fausse : appliquer Markov à $X^2$ avec le seuil $a^2$ donne $P(X^2\geqslant a^2)\leqslant E(X^2)/a^2$, ce qui fait intervenir $E(X^2)$ et non $E(X)$.

La bonne réponse est donc la proposition 2 (indice 1).`,
          skills: ["Inégalité de Markov", "Démonstration", "Espérance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $Y$ une variable aléatoire positive telle que $E(Y)=12$. Appliquer l'inégalité de Markov pour majorer $P(Y\geqslant 20)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.25,
          solution: r`La variable $Y$ est positive ou nulle et $20>0$. L'inégalité de Markov s'applique donc avec $a=20$ :
$$P(Y\geqslant 20)\leqslant \frac{E(Y)}{20}=\frac{12}{20}=\frac35=0{,}6.$$
Le majorant demandé est
$$\frac35=0{,}6.$$
On ne peut pas faire mieux sans information supplémentaire sur la loi de $Y$ : la question suivante montre que cette borne peut être atteinte.`,
          skills: ["Inégalité de Markov", "Application numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose maintenant que $Y$ ne prend que les valeurs $0$ et $20$, et que $E(Y)=12$. Déterminer la probabilité $P(Y=20)$.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.5,
          solution: r`Notons $p=P(Y=20)$. Comme $Y$ ne prend que les valeurs $0$ et $20$ et que la somme des probabilités vaut $1$, on a $P(Y=0)=1-p$. Calculons l'espérance :
$$E(Y)=0\times P(Y=0)+20\times P(Y=20)=20p.$$
Or $E(Y)=12$, donc
$$20p=12\iff p=\frac{12}{20}=\frac35=0{,}6.$$
Ainsi,
$$P(Y=20)=\frac35=0{,}6,\qquad P(Y=0)=\frac25=0{,}4.$$
On vérifie que $P(Y\geqslant 20)=P(Y=20)=\dfrac35=\dfrac{E(Y)}{20}$ : l'inégalité de Markov est ici une égalité. Cela prouve que le majorant $E(Y)/20$ ne peut pas être amélioré en général : pour toute valeur $m\geqslant 0$ et tout $a>0$, la variable prenant la valeur $a$ avec la probabilité $m/a$ (lorsque $m\leqslant a$) et $0$ sinon réalise l'égalité.`,
          skills: ["Inégalité de Markov", "Cas d'égalité", "Loi finie"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes sur l'inégalité de Markov, lesquelles sont vraies ?`,
          options: [
            r`Sans hypothèse de positivité, l'inégalité de Markov est fausse : si $P(X=5)=\dfrac12$ et $P(X=-4)=\dfrac12$, alors $E(X)=0{,}5$ et $P(X\geqslant 5)=0{,}5>\dfrac{0{,}5}{5}=0{,}1$.`,
            r`Si $X$ ne prend que les valeurs $0$ et $a$, alors $P(X\geqslant a)=\dfrac{E(X)}{a}$.`,
            r`Si $X$ est constante égale à $c>0$, alors l'inégalité de Markov est une égalité pour tout $a>0$.`,
            r`Pour tout réel $a>0$, $P(X\geqslant a)\leqslant \dfrac{E(X)}{a}$.`,
            r`Si $X\geqslant 0$ et $E(X)=0$, alors $P(X>0)=0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2.25,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Si $P(X=5)=\dfrac12$ et $P(X=-4)=\dfrac12$, alors $E(X)=5\times\dfrac12+(-4)\times\dfrac12=\dfrac12=0{,}5$. Or $P(X\geqslant 5)=P(X=5)=\dfrac12=0{,}5$, tandis que $\dfrac{E(X)}{5}=\dfrac{0{,}5}{5}=0{,}1$. On a bien $0{,}5>0{,}1$ : l'inégalité de Markov est en défaut lorsque $X$ prend des valeurs négatives. L'affirmation 1 est vraie.

- **Affirmation 2.** Si $X$ ne prend que les valeurs $0$ et $a$, alors $E(X)=0\times P(X=0)+a\,P(X=a)=a\,P(X\geqslant a)$, donc $P(X\geqslant a)=\dfrac{E(X)}{a}$. L'affirmation 2 est vraie.

- **Affirmation 3.** Si $X=c$ avec $c>0$, alors $E(X)=c$. Pour $a=2c$ par exemple, $P(X\geqslant a)=0$ tandis que $\dfrac{E(X)}{a}=\dfrac{c}{2c}=\dfrac12$ : il n'y a pas égalité. L'affirmation 3 est fausse (l'égalité n'a lieu que si $a=c$).

- **Affirmation 4.** C'est l'énoncé de l'inégalité de Markov, valable pour $X\geqslant 0$ et $a>0$. L'affirmation 4 est vraie.

- **Affirmation 5.** Supposons $X\geqslant 0$ et $E(X)=0$. Pour tout entier $k\geqslant 1$, l'inégalité de Markov appliquée avec $a=\dfrac1k$ donne
$$0\leqslant P\left(X\geqslant \frac1k\right)\leqslant \frac{E(X)}{1/k}=0,$$
donc $P\left(X\geqslant\dfrac1k\right)=0$. Or l'événement $\{X>0\}$ est la réunion des événements $\left\{X\geqslant\dfrac1k\right\}$ pour $k\geqslant 1$. Par croissance et continuité d'une probabilité,
$$P(X>0)=\lim_{k\to+\infty}P\left(X\geqslant\frac1k\right)=0.$$
L'affirmation 5 est vraie.

Les affirmations vraies sont donc les affirmations 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Inégalité de Markov", "Contre-exemple", "Cas d'égalité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Marche aléatoire biaisée et concentration",
      statement: r`Un mobile se déplace sur une droite graduée. À chaque étape, il effectue un pas de $+1$ avec la probabilité $p=0{,}6$ et un pas de $-1$ avec la probabilité $q=0{,}4$, indépendamment des étapes précédentes. Pour $k\geqslant 1$, on note $X_k$ le déplacement de la $k$-ième étape, et pour $n\geqslant 1$, on note
$$S_n=X_1+X_2+\cdots+X_n$$
la position du mobile après $n$ étapes, puis
$$M_n=\frac{S_n}{n}$$
le déplacement moyen par étape.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer $E(X_1)$, puis donner l'expression de $E(S_n)$ en fonction de $n$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "n/5", variable: "n" },
          points: 1.25,
          solution: r`La variable $X_1$ prend la valeur $+1$ avec la probabilité $p=0{,}6$ et la valeur $-1$ avec la probabilité $q=0{,}4$. Son espérance vaut donc
$$E(X_1)=1\times 0{,}6+(-1)\times 0{,}4=0{,}6-0{,}4=0{,}2=\frac15.$$
Par linéarité de l'espérance,
$$E(S_n)=E(X_1+\cdots+X_n)=\sum_{k=1}^{n}E(X_k)=n\times \frac15=\frac n5.$$
L'expression demandée est donc
$$E(S_n)=\frac{n}{5}=0{,}2\,n.$$
On vérifie que $E(S_n)$ est bien proportionnelle à $n$ : la dérive moyenne par étape est $E(X_1)=\dfrac15$, et non $0$, car la marche est biaisée vers la droite.`,
          skills: ["Marche aléatoire", "Espérance", "Linéarité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que $V(X_1)=0{,}96$, puis calculer la variance $V(S_{1\,000})$ de la position du mobile après $1\,000$ étapes.`,
          answer: { type: "numeric", value: 960, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par calculer $V(X_1)$. La variable $X_1^2$ vaut toujours $1$, car $X_1\in\{-1\,;\,1\}$. Donc $E(X_1^2)=1$. D'après la formule de König–Huygens,
$$V(X_1)=E(X_1^2)-\big(E(X_1)\big)^2=1-\left(\frac15\right)^2=1-\frac1{25}=\frac{24}{25}=0{,}96.$$
On pouvait aussi utiliser la formule $V(X_1)=4p(1-p)$, qui donne $4\times 0{,}6\times 0{,}4=0{,}96$.

Les variables $X_1,\ldots,X_{1\,000}$ sont indépendantes (les étapes le sont) et de même variance $0{,}96$. La variance d'une somme de variables indépendantes est la somme des variances, donc
$$V(S_{1\,000})=\sum_{k=1}^{1\,000}V(X_k)=1\,000\times 0{,}96=960.$$
Ainsi,
$$V(S_{1\,000})=960.$$
L'écart type correspondant vaut $\sqrt{960}\approx 30{,}98$ : l'écart type croît comme $\sqrt n$, alors que l'espérance croît comme $n$.`,
          skills: ["Marche aléatoire", "Variance", "Indépendance"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Quelle est l'espérance de $M_{1\,000}$ ? En appliquant l'inégalité de concentration à $M_{1\,000}$ avec $\delta=0{,}1$, majorer $P\left(\left|M_{1\,000}-\dfrac15\right|\geqslant 0{,}1\right)$ et donner ce majorant.`,
          answer: { type: "numeric", value: 12 / 125 },
          points: 1.75,
          solution: r`Comme $M_n=\dfrac{S_n}{n}$ et $E(S_n)=\dfrac n5$, la linéarité de l'espérance donne
$$E(M_n)=\frac{E(S_n)}{n}=\frac15=0{,}2\quad\text{pour tout }n\geqslant 1.$$
De même, $V(M_n)=V\left(\dfrac{S_n}{n}\right)=\dfrac{1}{n^2}V(S_n)=\dfrac{1}{n^2}\times n\times 0{,}96=\dfrac{0{,}96}{n}$. Pour $n=1\,000$,
$$V(M_{1\,000})=\frac{0{,}96}{1\,000}=0{,}00096.$$

La suite $(M_n)$ est la moyenne de variables $X_k$ indépendantes et de même loi, d'espérance $\dfrac15$ et de variance $0{,}96$. L'inégalité de concentration s'applique donc : pour tout $\delta>0$,
$$P\left(\left|M_{1\,000}-\frac15\right|\geqslant \delta\right)\leqslant \frac{V(M_{1\,000})}{\delta^2}=\frac{0{,}00096}{\delta^2}.$$
Avec $\delta=0{,}1$, on a $\delta^2=0{,}01$, donc
$$P\left(\left|M_{1\,000}-\frac15\right|\geqslant 0{,}1\right)\leqslant \frac{0{,}00096}{0{,}01}=0{,}096=\frac{12}{125}.$$
Le majorant demandé est
$$\frac{12}{125}=0{,}096=9{,}6\,\%.$$
On en déduit aussi que $P\left(\left|M_{1\,000}-\dfrac15\right|<0{,}1\right)\geqslant 1-0{,}096=0{,}904$, soit environ $90{,}4\,\%$ de chances que le déplacement moyen par étape soit compris strictement entre $0{,}1$ et $0{,}3$.`,
          skills: ["Marche aléatoire", "Inégalité de concentration", "Moyenne d'échantillon"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propriétés suivantes de la marche aléatoire et de la variable $M_n$, lesquelles sont vraies pour tout entier $n\geqslant 1$ ?`,
          options: [
            r`$E(M_n)=0{,}2$ et $V(M_n)=\dfrac{0{,}96}{n}$.`,
            r`$P\left(\left|M_{1\,000}-\dfrac15\right|<\dfrac1{10}\right)\geqslant 0{,}904$.`,
            r`La variance $V(S_n)$ diminue lorsque $n$ augmente.`,
            r`Pour tout réel $\varepsilon>0$, $\lim\limits_{n\to+\infty}P\left(\left|M_n-\dfrac15\right|\geqslant \varepsilon\right)=0$.`,
            r`L'événement $\left\{\left|M_{1\,000}-\dfrac15\right|<\dfrac1{10}\right\}$ équivaut à $100<S_{1\,000}<300$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2,
          solution: r`Reprenons chaque proposition.

- **Proposition 1.** On a établi $E(M_n)=\dfrac15=0{,}2$ et $V(M_n)=\dfrac{0{,}96}{n}$ pour tout $n\geqslant 1$. Vraie.

- **Proposition 2.** D'après la question 7, la probabilité de l'événement contraire est majorée par $0{,}096$, donc $P\left(\left|M_{1\,000}-\dfrac15\right|<\dfrac1{10}\right)\geqslant 1-0{,}096=0{,}904$. Vraie.

- **Proposition 3.** On a $V(S_n)=n\,V(X_1)=0{,}96\,n$, qui est une fonction croissante de $n$ : la position $S_n$ se disperse de plus en plus, même si sa vitesse moyenne $M_n$ se concentre. La proposition 3 est fausse.

- **Proposition 4.** C'est la loi faible des grands nombres appliquée aux variables $X_k$ indépendantes et de même loi d'espérance $\dfrac15$ : pour tout $\varepsilon>0$, $P\left(\left|M_n-\dfrac15\right|\geqslant\varepsilon\right)\leqslant \dfrac{0{,}96}{n\varepsilon^2}$, membre de droite qui tend vers $0$ quand $n\to+\infty$. Vraie.

- **Proposition 5.** On a
$$\left|M_{1\,000}-\frac15\right|<\frac1{10}\iff \left|\frac{S_{1\,000}}{1\,000}-0{,}2\right|<0{,}1\iff \left|S_{1\,000}-200\right|<100\iff 100<S_{1\,000}<300,$$
en multipliant par $1\,000>0$. Vraie.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5 (indices 0, 1, 3 et 4). La proposition 5 illustre la nuance essentielle : $S_n$ s'éloigne typiquement de $0$ (ici $E(S_n)=0{,}2n$ et $\sigma(S_n)\approx 0{,}98\sqrt n$), tandis que $S_n/n$ se concentre autour de $0{,}2$.`,
          skills: ["Marche aléatoire", "Loi des grands nombres", "Variance"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Comparaison de majorants pour une proportion",
      statement: r`Une entreprise souhaite estimer la proportion $p$ de clients satisfaits dans une population très grande. Elle interroge $n$ clients choisis de façon indépendante et note $X_n$ le nombre de clients satisfaits, puis
$$F_n=\frac{X_n}{n}$$
la fréquence observée. Ainsi, $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ et l'on rappelle que
$$E(F_n)=p\qquad\text{et}\qquad V(F_n)=\frac{p(1-p)}{n}.$$
L'entreprise veut garantir que la fréquence observée s'écarte de la proportion réelle de moins de $0{,}05$ avec une probabilité au moins égale à $0{,}98$, c'est-à-dire que
$$P\big(|F_n-p|\geqslant 0{,}05\big)\leqslant 0{,}02.$$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Dans cette question, on suppose que $p=0{,}8$ et l'on prend $n=400$. Appliquer l'inégalité de concentration à $F_{400}$ avec $\delta=0{,}05$ pour majorer $P\big(|F_{400}-0{,}8|\geqslant 0{,}05\big)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.16 },
          points: 1.5,
          solution: r`La fréquence $F_{400}$ est la moyenne de $400$ variables de Bernoulli indépendantes de paramètre $p=0{,}8$. Son espérance est $0{,}8$ et sa variance vaut
$$V(F_{400})=\frac{p(1-p)}{400}=\frac{0{,}8\times 0{,}2}{400}=\frac{0{,}16}{400}=0{,}0004.$$
L'inégalité de concentration appliquée à $F_{400}$ avec $\delta=0{,}05$ donne
$$P\big(|F_{400}-0{,}8|\geqslant 0{,}05\big)\leqslant \frac{V(F_{400})}{0{,}05^2}=\frac{0{,}0004}{0{,}0025}.$$
Or $\dfrac{0{,}0004}{0{,}0025}=0{,}16$ (en multipliant numérateur et dénominateur par $10\,000$ : $\dfrac{4}{25}=0{,}16$). Ainsi,
$$P\big(|F_{400}-0{,}8|\geqslant 0{,}05\big)\leqslant 0{,}16.$$
Le majorant demandé est $0{,}16$. La garantie obtenue n'est que de $84\,\%$, insuffisante pour l'entreprise.`,
          skills: ["Inégalité de concentration", "Proportion", "Variance"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`On conserve l'hypothèse $p=0{,}8$ et le seuil $\delta=0{,}05$. Déterminer le plus petit entier naturel $n$ tel que l'inégalité de concentration donne
$$P\big(|F_n-0{,}8|\geqslant 0{,}05\big)\leqslant 0{,}02.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 3200, tolerance: 0 },
          points: 1.75,
          solution: r`Avec $p=0{,}8$ et $\delta=0{,}05$, l'inégalité de concentration donne, pour tout entier $n\geqslant 1$,
$$P\big(|F_n-0{,}8|\geqslant 0{,}05\big)\leqslant \frac{p(1-p)}{n\,\delta^2}=\frac{0{,}16}{n\times 0{,}0025}=\frac{64}{n}.$$
En effet, $\dfrac{0{,}16}{0{,}0025}=\dfrac{1\,600}{25}=64$. Il suffit donc que
$$\frac{64}{n}\leqslant 0{,}02=\frac{1}{50}.$$
Comme $n>0$, cette inéquation équivaut à
$$64\times 50\leqslant n,\qquad\text{c'est-à-dire}\qquad n\geqslant 3\,200.$$
Le plus petit entier naturel qui convient est donc
$$n=3\,200.$$
Vérifions : pour $n=3\,200$, le majorant vaut $\dfrac{64}{3\,200}=0{,}02$. Pour $n=3\,199$, il vaut $\dfrac{64}{3\,199}\approx 0{,}020006>0{,}02$.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`L'entreprise ne connaît pas la valeur de $p$ et refuse de faire une hypothèse sur elle. En utilisant la majoration $p(1-p)\leqslant \dfrac14$ pour tout $p\in[0\,;\,1]$, déterminer le plus petit entier naturel $n$ tel que, pour toute valeur de $p\in[0\,;\,1]$,
$$P\big(|F_n-p|\geqslant 0{,}05\big)\leqslant 0{,}02.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 5000, tolerance: 0 },
          points: 1.75,
          solution: r`Comme $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leqslant \dfrac14$ pour tout $p\in[0\,;\,1]$, l'inégalité de concentration donne, pour tout $n\geqslant 1$ et toute valeur de $p$,
$$P\big(|F_n-p|\geqslant 0{,}05\big)\leqslant \frac{p(1-p)}{n\times 0{,}0025}\leqslant \frac{1}{4n\times 0{,}0025}=\frac{1}{0{,}01\,n}=\frac{100}{n}.$$
Il suffit donc que
$$\frac{100}{n}\leqslant 0{,}02=\frac{1}{50},$$
c'est-à-dire, puisque $n>0$,
$$100\times 50\leqslant n,\qquad\text{soit}\qquad n\geqslant 5\,000.$$
Le plus petit entier naturel qui convient est donc
$$n=5\,000.$$
Vérifions : pour $n=5\,000$, le majorant universel vaut $\dfrac{1}{4\times 5\,000\times 0{,}0025}=\dfrac{1}{50}=0{,}02$. Pour $n=4\,999$, il vaut $\dfrac{1}{4\times 4\,999\times 0{,}0025}=\dfrac{100}{4\,999}\approx 0{,}020004>0{,}02$. L'absence d'hypothèse sur $p$ coûte donc $1\,800$ clients supplémentaires par rapport à l'hypothèse $p=0{,}8$.`,
          skills: ["Inégalité de concentration", "Majoration universelle", "Taille de l'échantillon"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les affirmations suivantes sur la comparaison des deux majorants, lesquelles sont vraies ?`,
          options: [
            r`Le majorant $\dfrac{0{,}16}{n\times 0{,}0025}$ utilisé à la question 10 reste une majoration valable de $P\big(|F_n-p|\geqslant 0{,}05\big)$ si la proportion réelle vaut $p=0{,}5$.`,
            r`Pour garantir la majoration pour toute valeur de $p\in[0\,;\,1]$, la méthode de l'inégalité de concentration conduit à prendre au moins $n=5\,000$.`,
            r`La fonction $p\mapsto p(1-p)$ atteint son maximum $\dfrac14$ sur $[0\,;\,1]$ en $p=\dfrac12$.`,
            r`Pour une taille $n$ fixée, diviser le seuil $\delta$ par $2$ multiplie le majorant $\dfrac{p(1-p)}{n\delta^2}$ par $4$.`,
            r`Le majorant universel $\dfrac{1}{4n\delta^2}$ est en général égal à la probabilité exacte $P\big(|F_n-p|\geqslant\delta\big)$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Le majorant $\dfrac{0{,}16}{n\times 0{,}0025}$ a été obtenu en remplaçant $p(1-p)$ par $0{,}8\times 0{,}2=0{,}16$. Or pour $p=0{,}5$, on a $p(1-p)=0{,}25>0{,}16$ : le majorant $0{,}16/(n\times 0{,}0025)$ ne domine plus $p(1-p)/(n\delta^2)$ et ne permet donc pas de conclure. Par exemple, pour $n=3\,200$ et $p=0{,}5$, le majorant exact vaut $\dfrac{0{,}25}{3\,200\times 0{,}0025}=\dfrac{0{,}25}{8}=0{,}03125>0{,}02$. L'affirmation 1 est fausse.

- **Affirmation 2.** C'est le résultat de la question 11 : avec la majoration universelle $p(1-p)\leqslant \dfrac14$, il faut et il suffit que $n\geqslant 5\,000$ pour que le majorant de l'inégalité de concentration soit au plus $0{,}02$. L'affirmation 2 est vraie.

- **Affirmation 3.** On a $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2$, donc $p(1-p)\leqslant \dfrac14$ avec égalité si et seulement si $p=\dfrac12$. L'affirmation 3 est vraie.

- **Affirmation 4.** En remplaçant $\delta$ par $\dfrac{\delta}{2}$, le dénominateur $n\delta^2$ est divisé par $4$, donc le majorant $\dfrac{p(1-p)}{n\delta^2}$ est multiplié par $4$. L'affirmation 4 est vraie.

- **Affirmation 5.** L'inégalité de concentration fournit une majoration, pas une valeur exacte : pour $n=5\,000$, $p=0{,}5$ et $\delta=0{,}05$, le majorant vaut $0{,}02$ alors que la probabilité exacte $P(|F_n-p|\geqslant 0{,}05)$ est de l'ordre de $10^{-12}$. L'affirmation 5 est fausse.

Les affirmations vraies sont donc les affirmations 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Majoration universelle", "Comparaison de majorants", "Probabilité exacte"],
        },
      ],
    },
  ],
};

export default exam;
