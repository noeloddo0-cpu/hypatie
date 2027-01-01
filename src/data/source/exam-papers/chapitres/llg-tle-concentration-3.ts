import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Concentration et loi des grands nombres n°3.
 * Effet de la taille de l'échantillon, retards modélisés par une loi uniforme,
 * marche aléatoire symétrique et échantillonnage sans remise.
 */
const exam: Exam = {
  id: "llg-tle-concentration-3",
  levelId: "terminale",
  chapterId: "tle-concentration",
  title:
    "Devoir type LLG / Henry-IV — Concentration et loi des grands nombres (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : taille d'échantillon et risque, concentration pour une loi uniforme discrète, marche aléatoire symétrique, échantillonnage sans remise et comparaison avec le tirage avec remise. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Inégalité de concentration",
    "Loi uniforme",
    "Marche aléatoire",
    "Échantillonnage sans remise",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Effet de la taille de l'échantillon",
      statement: r`Une population très grande présente un caractère quantitatif de moyenne $\mu=60$ et de variance $\sigma^2=16$. On prélève $n$ individus de façon indépendante (tirages avec remise, ou population très grande devant $n$) et l'on note $X_1,\ldots,X_n$ les valeurs observées, puis
$$M_n=\frac{X_1+\cdots+X_n}{n}$$
la moyenne de l'échantillon. Ainsi, $E(M_n)=60$ et $V(M_n)=\dfrac{16}{n}$. On souhaite mesurer l'écart entre $M_n$ et la moyenne de la population à l'aide de l'inégalité de concentration :
$$P\big(|M_n-60|\geqslant \delta\big)\leqslant \frac{16}{n\,\delta^2}\qquad(\delta>0).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que l'inégalité de concentration donne
$$P\big(|M_n-60|\geqslant 2\big)\leqslant 0{,}05.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`Avec $\delta=2$, on a $\delta^2=4$, et le majorant de l'inégalité de concentration vaut
$$\frac{16}{n\times 4}=\frac{4}{n}.$$
On cherche le plus petit entier naturel $n\geqslant 1$ tel que
$$\frac{4}{n}\leqslant 0{,}05=\frac{1}{20}.$$
Comme $n>0$, cette inéquation équivaut à
$$4\times 20\leqslant n,\qquad\text{c'est-à-dire}\qquad n\geqslant 80.$$
Le plus petit entier qui convient est donc
$$n=80.$$
Vérifions : pour $n=80$, le majorant vaut $\dfrac{4}{80}=0{,}05$. Pour $n=79$, il vaut $\dfrac{4}{79}\approx 0{,}05063>0{,}05$. Ainsi, $80$ observations suffisent pour garantir, par l'inégalité de concentration, que la moyenne de l'échantillon s'écarte de $60$ de moins de $2$ unités avec une probabilité au moins égale à $0{,}95$.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On conserve le risque $0{,}05$ mais on exige désormais un écart maximal $\delta=1$. Combien d'individus faut-il au minimum, d'après l'inégalité de concentration ? Choisir la bonne réponse.`,
          options: [
            r`$80$`,
            r`$160$`,
            r`$320$`,
            r`$640$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Avec $\delta=1$, le majorant devient
$$\frac{16}{n\times 1^2}=\frac{16}{n}.$$
Il faut donc que
$$\frac{16}{n}\leqslant 0{,}05=\frac{1}{20}\iff n\geqslant 16\times 20=320.$$
Le plus petit entier qui convient est $n=320$, soit la troisième proposition (indice 2).

On vérifie la cohérence avec la question précédente : pour diviser l'écart maximal toléré par $2$ (de $2$ à $1$), il faut multiplier la taille de l'échantillon par $4$ (de $80$ à $320$), car le majorant fait intervenir $\delta^2$ au dénominateur. Pour $n=160$, le majorant vaudrait $\dfrac{16}{160}=0{,}1>0{,}05$, ce qui ne garantit pas le risque demandé.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Quadratique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les affirmations suivantes sur l'inégalité de concentration appliquée à $M_n$, lesquelles sont vraies ?`,
          options: [
            r`Pour $n=400$ et $\delta=2$, le majorant $\dfrac{16}{n\delta^2}$ vaut $0{,}01$.`,
            r`Pour $n=400$, on a $P\big(|M_{400}-60|<2\big)\geqslant 0{,}99$.`,
            r`Pour diviser le majorant par $4$ à seuil $\delta$ fixé, il suffit de multiplier $n$ par $2$.`,
            r`L'écart type de $M_n$ vaut $\dfrac{4}{\sqrt n}$.`,
            r`L'inégalité de concentration n'est valable que lorsque les variables $X_i$ suivent une loi normale.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

- **Affirmation 1.** Pour $n=400$ et $\delta=2$,
$$\frac{16}{400\times 2^2}=\frac{16}{1\,600}=0{,}01.$$
Vraie.

- **Affirmation 2.** D'après l'affirmation 1, $P(|M_{400}-60|\geqslant 2)\leqslant 0{,}01$. En passant à l'événement contraire,
$$P(|M_{400}-60|<2)\geqslant 1-0{,}01=0{,}99.$$
Vraie.

- **Affirmation 3.** À $\delta$ fixé, le majorant $\dfrac{16}{n\delta^2}$ est inversement proportionnel à $n$. Pour le diviser par $4$, il faut multiplier $n$ par $4$, et non par $2$ (multiplier $n$ par $2$ ne divise le majorant que par $2$). Fausse.

- **Affirmation 4.** On a $V(M_n)=\dfrac{\sigma^2}{n}=\dfrac{16}{n}$, donc l'écart type de $M_n$ est la racine carrée de la variance :
$$\sigma(M_n)=\sqrt{\frac{16}{n}}=\frac{4}{\sqrt n}.$$
Vraie.

- **Affirmation 5.** L'inégalité de concentration ne suppose aucune hypothèse de loi normale : elle ne demande que l'existence de l'espérance et de la variance, et l'indépendance des variables $X_i$ (pour obtenir $V(M_n)=\sigma^2/n$). Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Inégalité de concentration", "Écart type", "Événement contraire"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Retards de bus et loi uniforme discrète",
      statement: r`On modélise le retard $X$ d'un bus à un arrêt, exprimé en minutes, par une variable aléatoire prenant les valeurs $0,1,2,\ldots,10$, chacune avec la probabilité $\dfrac{1}{11}$. On admet que les retards observés sur $n$ jours distincts sont modélisés par des variables aléatoires $X_1,\ldots,X_n$ indépendantes et de même loi que $X$. On pose
$$M_n=\frac{X_1+\cdots+X_n}{n}.$$
On rappelle que
$$E(X)=\frac{0+1+\cdots+10}{11}=5\qquad\text{et}\qquad V(X)=\frac{1}{11}\sum_{k=0}^{10}k^2-5^2=10.$$`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Exprimer la variance $V(M_n)$ de la moyenne des retards en fonction de $n$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "10/n", variable: "n" },
          points: 1.5,
          solution: r`Les variables $X_1,\ldots,X_n$ sont indépendantes et de même variance $10$. Comme $M_n=\dfrac{1}{n}\sum_{i=1}^{n}X_i$ et que $V(aX)=a^2V(X)$ pour tout réel $a$, on a
$$V(M_n)=\frac{1}{n^2}\sum_{i=1}^{n}V(X_i)=\frac{1}{n^2}\times n\times 10=\frac{10}{n}.$$
Ainsi,
$$V(M_n)=\frac{10}{n}.$$
On vérifie que l'espérance de $M_n$ vaut $5$ (par linéarité, $E(M_n)=\dfrac{1}{n}\times n\times 5=5$) et que la variance diminue lorsque $n$ augmente, comme le $\dfrac{1}{n}$ l'indique.`,
          skills: ["Moyenne d'échantillon", "Variance", "Loi uniforme"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`On suppose $n=250$ et $\delta=1$. Appliquer l'inégalité de concentration à $M_{250}$ pour majorer $P\big(|M_{250}-5|\geqslant 1\big)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.04 },
          points: 1.5,
          solution: r`La variable $M_{250}$ vérifie $E(M_{250})=5$ et, d'après la question 4,
$$V(M_{250})=\frac{10}{250}=\frac{1}{25}=0{,}04.$$
L'inégalité de concentration appliquée avec $\delta=1$ donne
$$P\big(|M_{250}-5|\geqslant 1\big)\leqslant \frac{V(M_{250})}{\delta^2}=\frac{0{,}04}{1}=0{,}04.$$
On retrouve aussi directement
$$\frac{\sigma^2}{n\,\delta^2}=\frac{10}{250\times 1}=0{,}04.$$
Ainsi,
$$P\big(|M_{250}-5|\geqslant 1\big)\leqslant 0{,}04.$$
Le majorant demandé est $0{,}04$ (soit $4\,\%$). Autrement dit, la moyenne des retards sur $250$ jours s'écarte de $5$ minutes de moins d'une minute avec une probabilité au moins égale à $0{,}96$.`,
          skills: ["Inégalité de concentration", "Variance", "Majoration"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que l'inégalité de concentration donne
$$P\big(|M_n-5|\geqslant 1\big)\leqslant 0{,}01.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 1000, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout entier $n\geqslant 1$, l'inégalité de concentration appliquée à $M_n$ avec $\delta=1$ donne
$$P\big(|M_n-5|\geqslant 1\big)\leqslant \frac{10}{n\times 1^2}=\frac{10}{n}.$$
On veut que ce majorant soit au plus égal à $0{,}01$, soit
$$\frac{10}{n}\leqslant 0{,}01=\frac{1}{100}.$$
Comme $n>0$, cela équivaut à
$$10\times 100\leqslant n,\qquad\text{c'est-à-dire}\qquad n\geqslant 1\,000.$$
Le plus petit entier naturel qui convient est donc
$$n=1\,000.$$
Vérifions : pour $n=1\,000$, le majorant vaut $\dfrac{10}{1\,000}=0{,}01$ ; pour $n=999$, il vaut $\dfrac{10}{999}\approx 0{,}01001>0{,}01$. Il faut donc en moyenne $4$ fois plus de jours que pour une majoration à $4\,\%$ ($250\times 4=1\,000$), ce qui illustre la décroissance en $\dfrac{1}{n}$ du majorant.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les affirmations suivantes sur la moyenne $M_n$ des retards, lesquelles sont vraies ?`,
          options: [
            r`$P\big(|M_{250}-5|\geqslant 1\big)\leqslant 0{,}04$.`,
            r`$P\big(|M_{250}-5|<1\big)\geqslant 0{,}96$.`,
            r`Pour $n=1\,000$, le majorant $\dfrac{10}{n}$ vaut $0{,}01$.`,
            r`La probabilité exacte $P\big(|M_{250}-5|\geqslant 1\big)$ est égale à $0{,}04$.`,
            r`Pour $n=1\,000$ et $\delta=0{,}5$, le majorant $\dfrac{10}{n\delta^2}$ vaut $0{,}04$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`Examinons chaque affirmation.

- **Affirmations 1 et 2.** La question 5 donne $P(|M_{250}-5|\geqslant 1)\leqslant 0{,}04$, et par passage à l'événement contraire $P(|M_{250}-5|<1)\geqslant 1-0{,}04=0{,}96$. Les affirmations 1 et 2 sont vraies.

- **Affirmation 3.** Pour $n=1\,000$, le majorant vaut $\dfrac{10}{1\,000}=0{,}01$. Vraie.

- **Affirmation 4.** L'inégalité de concentration fournit une majoration, pas une valeur exacte. La probabilité exacte de l'événement est strictement inférieure à $0{,}04$ (les calculs par la loi de $M_{250}$ donnent une probabilité de l'ordre de $10^{-7}$). Affirmer qu'elle vaut exactement $0{,}04$ est faux.

- **Affirmation 5.** Pour $n=1\,000$ et $\delta=0{,}5$, on a $\delta^2=0{,}25$, donc
$$\frac{10}{1\,000\times 0{,}25}=\frac{10}{250}=0{,}04.$$
Vraie.

Les affirmations vraies sont donc les affirmations 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Inégalité de concentration", "Événement contraire", "Valeur exacte"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Marche aléatoire symétrique",
      statement: r`Un mobile part de l'origine sur une droite graduée. À chaque étape, il se déplace de $+1$ ou de $-1$, chacun avec la probabilité $\dfrac12$, indépendamment des étapes précédentes. Pour $k\geqslant 1$, on note $X_k$ le déplacement de la $k$-ième étape, $S_n=X_1+\cdots+X_n$ la position après $n$ étapes et
$$M_n=\frac{S_n}{n}$$
le déplacement moyen par étape. On rappelle que $E(X_k)=0$ et $V(X_k)=1$ pour tout $k\geqslant 1$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Donner l'expression de $V(M_n)$ en fonction de $n$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "1/n", variable: "n" },
          points: 1.5,
          solution: r`Les variables $X_1,\ldots,X_n$ sont indépendantes et de même variance $1$. De plus,
$$E(M_n)=\frac{1}{n}\sum_{k=1}^{n}E(X_k)=0.$$
Pour la variance, comme $M_n=\dfrac{1}{n}(X_1+\cdots+X_n)$ et que les variables $X_k$ sont indépendantes,
$$V(M_n)=\frac{1}{n^2}\sum_{k=1}^{n}V(X_k)=\frac{1}{n^2}\times n\times 1=\frac{1}{n}.$$
Ainsi,
$$V(M_n)=\frac{1}{n}.$$
On peut aussi remarquer que $V(S_n)=n$ et que $V(M_n)=\dfrac{V(S_n)}{n^2}=\dfrac{n}{n^2}=\dfrac{1}{n}$.`,
          skills: ["Marche aléatoire", "Variance", "Moyenne d'échantillon"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Appliquer l'inégalité de concentration à $M_{10\,000}$ avec $\delta=\dfrac{1}{10}$ pour majorer $P\left(\left|M_{10\,000}\right|\geqslant \dfrac{1}{10}\right)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.01 },
          points: 1.5,
          solution: r`La variable $M_{10\,000}$ a pour espérance $0$ et, d'après la question 8,
$$V(M_{10\,000})=\frac{1}{10\,000}.$$
L'inégalité de concentration, appliquée avec $\delta=\dfrac{1}{10}$, donne
$$P\left(|M_{10\,000}|\geqslant \frac{1}{10}\right)\leqslant \frac{V(M_{10\,000})}{\delta^2}=\frac{\frac{1}{10\,000}}{\frac{1}{100}}=\frac{100}{10\,000}=\frac{1}{100}=0{,}01.$$
Ainsi,
$$P\left(\left|\frac{S_{10\,000}}{10\,000}\right|\geqslant \frac{1}{10}\right)\leqslant 0{,}01.$$
Le majorant demandé est $0{,}01$. On en déduit que $P\left(|S_{10\,000}|<1\,000\right)\geqslant 0{,}99$, ce qui n'empêche pas $S_{10\,000}$ de s'écarter typiquement de l'origine d'environ $\sqrt{10\,000}=100$.`,
          skills: ["Marche aléatoire", "Inégalité de concentration", "Majoration"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les affirmations suivantes sur la marche aléatoire symétrique, lesquelles sont vraies pour tout entier $n\geqslant 1$ ?`,
          options: [
            r`$E(S_n)=0$ et $V(S_n)=n$.`,
            r`$E(M_n)=0$ et $V(M_n)=\dfrac{1}{n}$.`,
            r`Pour tout réel $\varepsilon>0$, $\lim\limits_{n\to+\infty}P\big(|M_n|\geqslant \varepsilon\big)=0$.`,
            r`La suite $(S_n)$ converge vers $0$ lorsque $n$ tend vers $+\infty$.`,
            r`Pour $n=10\,000$, on a $P\left(|M_{10\,000}|<0{,}1\right)\geqslant 0{,}99$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Par linéarité, $E(S_n)=\sum_{k=1}^{n}E(X_k)=0$. Comme les $X_k$ sont indépendantes de variance $1$, $V(S_n)=\sum_{k=1}^{n}V(X_k)=n$. Vraie.

- **Affirmation 2.** $E(M_n)=\dfrac{E(S_n)}{n}=0$ et $V(M_n)=\dfrac{V(S_n)}{n^2}=\dfrac{n}{n^2}=\dfrac1n$. Vraie.

- **Affirmation 3.** C'est la loi faible des grands nombres appliquée à $M_n$ : pour tout $\varepsilon>0$, $P(|M_n|\geqslant\varepsilon)\leqslant\dfrac{1}{n\varepsilon^2}$, qui tend vers $0$ quand $n\to+\infty$. Vraie.

- **Affirmation 4.** $E(S_n)=0$ ne signifie pas que $S_n$ tend vers $0$ : son écart type vaut $\sigma(S_n)=\sqrt n$, qui tend vers $+\infty$, et $S_n$ prend des valeurs d'autant plus grandes que $n$ est grand. Par exemple $P(S_n=0)$ tend vers $0$. Fausse.

- **Affirmation 5.** D'après la question 9, $P\left(|M_{10\,000}|\geqslant\dfrac{1}{10}\right)\leqslant 0{,}01$, donc $P\left(|M_{10\,000}|<0{,}1\right)\geqslant 0{,}99$. Vraie.

Les affirmations vraies sont donc les affirmations 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Marche aléatoire", "Loi des grands nombres", "Convergence"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Échantillonnage sans remise",
      statement: r`Une urne contient $8$ boules indiscernables au toucher : $2$ boules rouges et $6$ boules blanches. On tire au hasard, simultanément, $3$ boules de l'urne (ce qui revient à un tirage sans remise). On note $X$ le nombre de boules rouges obtenues. L'objectif est de comparer la loi de $X$ à celle obtenue si l'on remettait chaque boule dans l'urne avant le tirage suivant.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 3 / 28 },
          points: 1.25,
          solution: r`L'urne contient $8$ boules et l'on en tire $3$ simultanément. Comme les boules sont indiscernables au toucher, les $\binom83$ ensembles de $3$ boules sont équiprobables. Or
$$\binom83=\frac{8\times 7\times 6}{3\times 2\times 1}=56.$$
L'événement $\{X=2\}$ consiste à tirer les $2$ boules rouges et $1$ boule blanche parmi les $6$. Il y a
$$\binom22\times\binom61=1\times 6=6$$
tirages favorables. Donc
$$P(X=2)=\frac{\binom22\binom61}{\binom83}=\frac{6}{56}=\frac{3}{28}.$$
On vérifie que $\dfrac{3}{28}\approx 0{,}107$ est bien une probabilité. Pour la loi binomiale $\mathcal{B}\left(3\,;\,\dfrac14\right)$ obtenue avec remise, on aurait $P(X=2)=\binom32\left(\dfrac14\right)^2\left(\dfrac34\right)=\dfrac{9}{64}\approx 0{,}141$ : le tirage sans remise réduit la probabilité d'obtenir deux rouges.`,
          skills: ["Dénombrement", "Coefficients binomiaux", "Tirage sans remise"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer la variance $V(X)$ de $X$.`,
          answer: { type: "numeric", value: 45 / 112 },
          points: 1.25,
          solution: r`Déterminons d'abord la loi de $X$. Les valeurs possibles sont $0,1,2$ (il n'y a que $2$ boules rouges). On a
$$P(X=0)=\frac{\binom20\binom63}{\binom83}=\frac{20}{56}=\frac{5}{14},\qquad P(X=1)=\frac{\binom21\binom62}{\binom83}=\frac{2\times 15}{56}=\frac{15}{28},\qquad P(X=2)=\frac{3}{28}.$$
On vérifie que $\dfrac{10}{28}+\dfrac{15}{28}+\dfrac{3}{28}=1$. L'espérance vaut
$$E(X)=0\times\frac{10}{28}+1\times\frac{15}{28}+2\times\frac{3}{28}=\frac{15+6}{28}=\frac{21}{28}=\frac34.$$
(Cela correspond à $n\dfrac{K}{N}=3\times\dfrac28=\dfrac34$.) Calculons $E(X^2)$ :
$$E(X^2)=0^2\times\frac{10}{28}+1^2\times\frac{15}{28}+2^2\times\frac{3}{28}=\frac{15+12}{28}=\frac{27}{28}.$$
D'après la formule de König–Huygens,
$$V(X)=E(X^2)-\big(E(X)\big)^2=\frac{27}{28}-\left(\frac34\right)^2=\frac{27}{28}-\frac{9}{16}=\frac{108}{112}-\frac{63}{112}=\frac{45}{112}.$$
Ainsi,
$$V(X)=\frac{45}{112}\approx 0{,}402.$$
On peut vérifier la formule de la loi hypergéométrique : $V(X)=n\,p(1-p)\dfrac{N-n}{N-1}$ avec $n=3$, $p=\dfrac28=\dfrac14$, $N=8$, soit
$$V(X)=3\times\frac14\times\frac34\times\frac{8-3}{8-1}=\frac{9}{16}\times\frac57=\frac{45}{112}.$$`,
          skills: ["Loi hypergéométrique", "Variance", "König-Huygens"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Parmi les affirmations suivantes comparant tirage sans remise et tirage avec remise, lesquelles sont vraies ?`,
          options: [
            r`Dans le modèle sans remise, $E(X)=\dfrac34$.`,
            r`Dans le modèle sans remise, $V(X)=\dfrac{45}{112}$.`,
            r`Si l'on remettait chaque boule avant le tirage suivant, $X$ suivrait la loi binomiale $\mathcal{B}\left(3\,;\,\dfrac14\right)$, de variance $\dfrac{9}{16}>\dfrac{45}{112}$.`,
            r`Dans le modèle sans remise, les trois tirages sont indépendants les uns des autres.`,
            r`La probabilité $P(X=2)$ est plus grande dans le modèle sans remise que dans le modèle avec remise.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Reprenons chaque affirmation.

- **Affirmation 1.** Le calcul de la question 12 donne $E(X)=\dfrac34$. On peut aussi l'obtenir par linéarité : en notant $I_k$ l'indicateur « la $k$-ième boule tirée est rouge », on a $P(I_k=1)=\dfrac28=\dfrac14$ (par symétrie des tirages), donc $E(X)=E(I_1+I_2+I_3)=3\times\dfrac14=\dfrac34$. Vraie.

- **Affirmation 2.** C'est le résultat de la question 12 : $V(X)=\dfrac{45}{112}$. Vraie.

- **Affirmation 3.** Avec remise, les trois tirages sont indépendants et la probabilité de tirer une rouge est $\dfrac28=\dfrac14$ à chaque tirage. Donc $X$ suit $\mathcal{B}\left(3\,;\,\dfrac14\right)$, de variance
$$n\,p(1-p)=3\times\frac14\times\frac34=\frac{9}{16}=\frac{63}{112}.$$
On a bien $\dfrac{63}{112}>\dfrac{45}{112}$. Vraie.

- **Affirmation 4.** Sans remise, la composition de l'urne change après chaque tirage : si une boule rouge a été tirée, il n'en reste qu'une sur $7$ boules, donc la probabilité d'obtenir une rouge au tirage suivant vaut $\dfrac17$ et non $\dfrac28$. Les tirages ne sont pas indépendants. Fausse.

- **Affirmation 5.** On a calculé $P(X=2)=\dfrac{3}{28}\approx 0{,}107$ sans remise, contre $\binom32\left(\dfrac14\right)^2\left(\dfrac34\right)=\dfrac{9}{64}\approx 0{,}141$ avec remise. La probabilité est donc plus petite sans remise. Fausse (le tirage sans remise « épuise » les boules rouges, ce qui réduit la variance : $\dfrac{45}{112}<\dfrac{9}{16}$).

Les affirmations vraies sont donc les affirmations 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Loi hypergéométrique", "Loi binomiale", "Comparaison de variances"],
        },
      ],
    },
  ],
};

export default exam;
