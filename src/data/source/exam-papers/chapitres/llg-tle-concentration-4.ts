import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Concentration et loi des grands nombres n°4.
 * Somme de variables de Bernoulli (réinvestissement des sommes de variables
 * aléatoires), contrôle qualité et taille d'échantillon, marche aléatoire biaisée.
 */
const exam: Exam = {
  id: "llg-tle-concentration-4",
  levelId: "terminale",
  chapterId: "tle-concentration",
  title:
    "Devoir type LLG / Henry-IV — Concentration et loi des grands nombres (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : variance d'une somme de variables de Bernoulli et fréquence empirique, problème de contrôle qualité avec comparaison de deux tailles d'échantillon, marche aléatoire biaisée et concentration de la vitesse moyenne. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Sommes de variables aléatoires",
    "Loi binomiale",
    "Inégalité de concentration",
    "Marche aléatoire",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Somme de variables de Bernoulli et fréquence empirique",
      statement: r`On répète $n$ fois, de façon indépendante, une même expérience aléatoire à deux issues : le succès, de probabilité $p=0{,}2$, et l'échec, de probabilité $1-p=0{,}8$. Pour $i\in\{1,\ldots,n\}$, on note $I_i$ la variable aléatoire qui vaut $1$ si la $i$-ième expérience est un succès et $0$ sinon. On pose
$$X_n=I_1+I_2+\cdots+I_n,\qquad F_n=\frac{X_n}{n}.$$
Ainsi, $X_n$ est le nombre de succès et $F_n$ la fréquence empirique des succès. On rappelle que chaque $I_i$ suit la loi de Bernoulli de paramètre $p$ : $E(I_i)=p$ et $V(I_i)=p(1-p)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour $n=300$, calculer la variance $V(X_{300})$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 1.5,
          solution: r`Les variables $I_1,\ldots,I_{300}$ sont indépendantes et de même loi de Bernoulli de paramètre $p=0{,}2$. Chacune a pour variance
$$V(I_i)=p(1-p)=0{,}2\times 0{,}8=0{,}16.$$
La variance d'une somme de variables aléatoires indépendantes est la somme des variances, donc
$$V(X_{300})=\sum_{i=1}^{300}V(I_i)=300\times 0{,}16=48.$$
On reconnaît la formule de la loi binomiale $\mathcal{B}(300\,;\,0{,}2)$ : $V(X_{300})=n\,p(1-p)=300\times 0{,}2\times 0{,}8=48$. Ainsi,
$$V(X_{300})=48.$$
L'écart type correspondant vaut $\sqrt{48}=4\sqrt3\approx 6{,}93$, pour une espérance $E(X_{300})=300\times 0{,}2=60$.`,
          skills: ["Loi binomiale", "Variance", "Somme de variables aléatoires"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre arguments suivants, lequel justifie correctement l'égalité $V(X_n)=n\,p(1-p)$ pour tout entier $n\geqslant 1$ ?`,
          options: [
            r`On écrit $X_n=I_1+\cdots+I_n$ avec les variables $I_i$ indépendantes et de même variance $p(1-p)$ ; la variance d'une somme de variables indépendantes est la somme des variances, d'où $V(X_n)=n\,p(1-p)$.`,
            r`On utilise la linéarité de la variance sans hypothèse d'indépendance : $V(X_n)=V(I_1)+\cdots+V(I_n)$ pour n'importe quelles variables $I_i$.`,
            r`Comme $E(X_n)=np$, on a $V(X_n)=E(X_n)^2-E(X_n^2)=n^2p^2-np$.`,
            r`Comme $X_n$ ne prend que les valeurs $0$ et $1$, sa variance vaut $p(1-p)$, indépendamment de $n$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La variance n'est pas linéaire en général : elle est additive pour des variables **indépendantes**. C'est précisément le cas ici.

Pour chaque $i$, $I_i$ suit la loi de Bernoulli de paramètre $p$, donc $E(I_i)=p$ et $E(I_i^2)=E(I_i)=p$ (car $I_i^2=I_i$), d'où
$$V(I_i)=E(I_i^2)-E(I_i)^2=p-p^2=p(1-p).$$
Les variables $I_1,\ldots,I_n$ étant indépendantes, la variance de leur somme est la somme de leurs variances :
$$V(X_n)=\sum_{i=1}^{n}V(I_i)=n\,p(1-p).$$
La proposition 1 (indice 0) est donc correcte.

Examinons les autres :
- la proposition 2 est fausse : l'additivité de la variance exige l'indépendance, ce qui précisément est le cas ici, mais l'argument tel qu'énoncé (« sans hypothèse d'indépendance ») est faux ;
- la proposition 3 est fausse : la formule de König–Huygens est $V(X_n)=E(X_n^2)-\big(E(X_n)\big)^2$, et non $E(X_n)^2-E(X_n^2)$ ; de plus $E(X_n^2)$ n'est pas égal à $np$ ;
- la proposition 4 est fausse : $X_n$ prend les valeurs $0,1,\ldots,n$, et non seulement $0$ et $1$ (seules les variables $I_i$ sont binaires).

La bonne réponse est donc la proposition 1 (indice 0).`,
          skills: ["Variance", "Indépendance", "Loi de Bernoulli"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner l'expression de la variance $V(F_n)$ de la fréquence empirique en fonction de $n$, pour $p=0{,}2$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "4/(25*n)", variable: "n" },
          points: 1.5,
          solution: r`On a $F_n=\dfrac{X_n}{n}$. Pour tout réel $a$, $V(aX)=a^2V(X)$ ; avec $a=\dfrac1n$ et $V(X_n)=n\,p(1-p)$, on obtient
$$V(F_n)=V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{n\,p(1-p)}{n^2}=\frac{p(1-p)}{n}.$$
Pour $p=0{,}2$, on a $p(1-p)=0{,}2\times 0{,}8=0{,}16=\dfrac{4}{25}$, donc
$$V(F_n)=\frac{4}{25n}=\frac{0{,}16}{n}.$$
L'expression demandée est donc $\dfrac{4}{25n}$ (soit 4/(25*n)). On vérifie que $V(F_n)$ diminue lorsque $n$ augmente et que $E(F_n)=p=0{,}2$ par linéarité de l'espérance.`,
          skills: ["Fréquence empirique", "Variance", "Loi binomiale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propriétés suivantes de $X_n$ et de $F_n$ (avec $p=0{,}2$), lesquelles sont vraies ?`,
          options: [
            r`$E(F_n)=0{,}2$ pour tout entier $n\geqslant 1$.`,
            r`$V(F_n)\leqslant \dfrac{1}{4n}$ pour tout entier $n\geqslant 1$.`,
            r`Pour $n=300$, l'écart type de $X_{300}$ vaut $4\sqrt3$.`,
            r`La variable $F_n$ suit la loi binomiale $\mathcal{B}(n\,;\,0{,}2)$.`,
            r`Pour tout réel $\delta>0$, $P\big(|F_n-0{,}2|\geqslant \delta\big)\leqslant \dfrac{0{,}16}{n\,\delta^2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2,
          solution: r`Reprenons chaque propriété.

- **Propriété 1.** Par linéarité de l'espérance,
$$E(F_n)=\frac{E(X_n)}{n}=\frac{n\times 0{,}2}{n}=0{,}2.$$
Vraie.

- **Propriété 2.** On a $V(F_n)=\dfrac{0{,}16}{n}$. Comme $0{,}16=\dfrac{4}{25}\leqslant \dfrac14$ (en effet $16\leqslant 25$), on a bien $V(F_n)\leqslant \dfrac{1}{4n}$. Plus généralement, $p(1-p)\leqslant \dfrac14$ pour tout $p\in[0\,;\,1]$. Vraie.

- **Propriété 3.** On a $V(X_{300})=48$, donc l'écart type vaut $\sigma(X_{300})=\sqrt{48}=\sqrt{16\times 3}=4\sqrt3$. Vraie.

- **Propriété 4.** $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,0{,}2)$, mais $F_n=\dfrac{X_n}{n}$ prend les valeurs $0,\dfrac1n,\ldots,1$ et ne suit pas une loi binomiale (sauf pour $n=1$). Fausse.

- **Propriété 5.** C'est l'inégalité de concentration appliquée à $F_n$, qui est la moyenne des $n$ variables de Bernoulli indépendantes $I_i$, d'espérance $0{,}2$ et de variance $0{,}16$ :
$$P(|F_n-0{,}2|\geqslant \delta)\leqslant \frac{V(F_n)}{\delta^2}=\frac{0{,}16}{n\,\delta^2}.$$
Vraie.

Les propriétés vraies sont donc les propriétés 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Espérance", "Variance", "Inégalité de concentration", "Loi binomiale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Problème : contrôle qualité d'un atelier",
      statement: r`Un atelier fabrique des ampoules. Une étude sur de très grandes séries montre qu'une ampoule produite est défectueuse avec la probabilité $p=0{,}1$, indépendamment des autres. On prélève $n$ ampoules au hasard dans la production, assimilée à un tirage avec remise, et l'on note $X_n$ le nombre d'ampoules défectueuses dans le prélèvement, puis
$$F_n=\frac{X_n}{n}$$
la fréquence des ampoules défectueuses dans l'échantillon. Ainsi, $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,0{,}1)$, $E(F_n)=0{,}1$ et
$$V(F_n)=\frac{p(1-p)}{n}=\frac{0{,}09}{n}.$$
Le responsable qualité veut garantir que $F_n$ s'écarte de $p=0{,}1$ de moins de $0{,}02$, avec un risque d'au plus $1\,\%$ : il cherche donc $n$ tel que
$$P\big(|F_n-0{,}1|\geqslant 0{,}02\big)\leqslant 0{,}01.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Pour $n=500$, appliquer l'inégalité de concentration à $F_{500}$ avec $\delta=0{,}02$ pour majorer $P\big(|F_{500}-0{,}1|\geqslant 0{,}02\big)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.45 },
          points: 1.5,
          solution: r`Avec $n=500$, on a
$$V(F_{500})=\frac{0{,}09}{500}=0{,}00018.$$
L'inégalité de concentration appliquée avec $\delta=0{,}02$ donne
$$P\big(|F_{500}-0{,}1|\geqslant 0{,}02\big)\leqslant \frac{V(F_{500})}{\delta^2}=\frac{0{,}00018}{0{,}0004}=0{,}45.$$
On peut aussi écrire directement
$$\frac{p(1-p)}{n\,\delta^2}=\frac{0{,}09}{500\times 0{,}0004}=\frac{0{,}09}{0{,}2}=0{,}45.$$
Ainsi,
$$P\big(|F_{500}-0{,}1|\geqslant 0{,}02\big)\leqslant 0{,}45.$$
Le majorant demandé est $0{,}45$. La garantie obtenue n'est que de $55\,\%$, très insuffisante pour le responsable qualité : l'inégalité de concentration est ici très grossière (la probabilité exacte est de l'ordre de $16\,\%$).`,
          skills: ["Inégalité de concentration", "Proportion", "Majoration"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En déduire une minoration de $P\big(|F_{500}-0{,}1|<0{,}02\big)$ et donner cette borne inférieure.`,
          answer: { type: "numeric", value: 0.55 },
          points: 1.5,
          solution: r`L'événement $\big\{|F_{500}-0{,}1|<0{,}02\big\}$ est l'événement contraire de $\big\{|F_{500}-0{,}1|\geqslant 0{,}02\big\}$. Donc
$$P\big(|F_{500}-0{,}1|<0{,}02\big)=1-P\big(|F_{500}-0{,}1|\geqslant 0{,}02\big).$$
D'après la question 5, $P\big(|F_{500}-0{,}1|\geqslant 0{,}02\big)\leqslant 0{,}45$, donc en multipliant par $-1$ et en ajoutant $1$ :
$$P\big(|F_{500}-0{,}1|<0{,}02\big)\geqslant 1-0{,}45=0{,}55.$$
La borne inférieure demandée est donc
$$0{,}55.$$
Autrement dit, avec $500$ ampoules, on garantit seulement que la fréquence observée est à moins de $2$ points de pourcentage de $0{,}1$ avec une probabilité d'au moins $55\,\%$.`,
          skills: ["Événement contraire", "Inégalité de concentration"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`En utilisant la valeur $p=0{,}1$, déterminer le plus petit entier naturel $n$ tel que l'inégalité de concentration donne
$$P\big(|F_n-0{,}1|\geqslant 0{,}02\big)\leqslant 0{,}01.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 22500, tolerance: 0 },
          points: 1.75,
          solution: r`L'inégalité de concentration donne, pour tout entier $n\geqslant 1$,
$$P\big(|F_n-0{,}1|\geqslant 0{,}02\big)\leqslant \frac{0{,}09}{n\times 0{,}02^2}=\frac{0{,}09}{0{,}0004\,n}=\frac{225}{n}.$$
En effet, $\dfrac{0{,}09}{0{,}0004}=\dfrac{900}{4}=225$. Il suffit donc que
$$\frac{225}{n}\leqslant 0{,}01=\frac{1}{100}.$$
Comme $n>0$, cette inéquation équivaut à
$$225\times 100\leqslant n,\qquad\text{c'est-à-dire}\qquad n\geqslant 22\,500.$$
Le plus petit entier naturel qui convient est donc
$$n=22\,500.$$
Vérifions : pour $n=22\,500$, le majorant vaut $\dfrac{0{,}09}{22\,500\times 0{,}0004}=\dfrac{0{,}09}{9}=0{,}01$. Pour $n=22\,499$, il vaut $\dfrac{0{,}09}{8{,}9996}\approx 0{,}0100004>0{,}01$.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Un ingénieur refuse de supposer que $p=0{,}1$ et veut une garantie valable pour toute proportion inconnue $p\in[0\,;\,1]$. En utilisant $p(1-p)\leqslant \dfrac14$, déterminer le plus petit entier naturel $n$ tel que, pour tout $p\in[0\,;\,1]$,
$$P\big(|F_n-p|\geqslant 0{,}02\big)\leqslant 0{,}01.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 62500, tolerance: 0 },
          points: 1.5,
          solution: r`Pour toute valeur de $p\in[0\,;\,1]$, on a $p(1-p)\leqslant \dfrac14$, donc l'inégalité de concentration donne
$$P\big(|F_n-p|\geqslant 0{,}02\big)\leqslant \frac{p(1-p)}{n\times 0{,}0004}\leqslant \frac{1}{4\times 0{,}0004\,n}=\frac{1}{0{,}0016\,n}=\frac{625}{n}.$$
Il suffit donc que
$$\frac{625}{n}\leqslant 0{,}01=\frac{1}{100}\iff n\geqslant 625\times 100=62\,500.$$
Le plus petit entier naturel qui convient est donc
$$n=62\,500.$$
Vérifions : pour $n=62\,500$, le majorant universel vaut $\dfrac{1}{4\times 62\,500\times 0{,}0004}=\dfrac{1}{100}=0{,}01$. Le prix de l'absence d'hypothèse sur $p$ est élevé : il faut $62\,500$ ampoules au lieu de $22\,500$, soit environ $2{,}78$ fois plus.`,
          skills: ["Majoration universelle", "Inégalité de concentration", "Taille de l'échantillon"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les affirmations suivantes sur ce contrôle qualité, lesquelles sont vraies ?`,
          options: [
            r`Pour $n=500$ et $\delta=0{,}02$, le majorant $\dfrac{0{,}09}{n\delta^2}$ vaut $0{,}45$.`,
            r`Pour $n=22\,500$ et $p=0{,}1$, l'inégalité de concentration donne $P\big(|F_n-0{,}1|\geqslant 0{,}02\big)\leqslant 0{,}01$.`,
            r`Sans hypothèse sur $p$, la taille $n=22\,500$ suffit à garantir $P\big(|F_n-p|\geqslant 0{,}02\big)\leqslant 0{,}01$ pour tout $p\in[0\,;\,1]$.`,
            r`Pour $n=22\,500$ et $p=0{,}1$, on a $P\big(|F_n-0{,}1|<0{,}02\big)\geqslant 0{,}99$.`,
            r`Le rapport entre la taille universelle $62\,500$ et la taille $22\,500$ obtenue avec $p=0{,}1$ vaut $\dfrac{25}{9}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2.25,
          solution: r`Reprenons chaque affirmation.

- **Affirmation 1.** C'est le calcul de la question 5 : $\dfrac{0{,}09}{500\times 0{,}0004}=\dfrac{0{,}09}{0{,}2}=0{,}45$. Vraie.

- **Affirmation 2.** D'après la question 7, pour $n=22\,500$,
$$\frac{0{,}09}{22\,500\times 0{,}0004}=\frac{0{,}09}{9}=0{,}01,$$
donc $P(|F_n-0{,}1|\geqslant 0{,}02)\leqslant 0{,}01$. Vraie.

- **Affirmation 3.** Sans hypothèse sur $p$, le majorant universel pour $n=22\,500$ vaut
$$\frac{1}{4\times 22\,500\times 0{,}0004}=\frac{1}{36}\approx 0{,}0278>0{,}01.$$
Il ne permet donc pas de garantir $0{,}01$ pour tout $p$ ; il aurait fallu $62\,500$ ampoules (question 8). Fausse.

- **Affirmation 4.** Immédiate par événement contraire à partir de l'affirmation 2 : $P(|F_n-0{,}1|<0{,}02)\geqslant 1-0{,}01=0{,}99$. Vraie.

- **Affirmation 5.** On a
$$\frac{62\,500}{22\,500}=\frac{625}{225}=\frac{25}{9}\approx 2{,}78.$$
En effet, le rapport des deux tailles est le rapport des variances $0{,}25/0{,}09=25/9$, puisque $n$ est proportionnel à $p(1-p)$ à seuil et risque fixés. Vraie.

Les affirmations vraies sont donc les affirmations 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Inégalité de concentration", "Majoration universelle", "Comparaison"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Marche aléatoire biaisée et vitesse moyenne",
      statement: r`Un mobile se déplace sur une droite graduée. À chaque étape, il fait un pas de $+1$ avec la probabilité $p=0{,}55$ et un pas de $-1$ avec la probabilité $q=0{,}45$, indépendamment des étapes précédentes. Pour $k\geqslant 1$, on note $X_k$ le pas de la $k$-ième étape, $S_n=X_1+\cdots+X_n$ la position après $n$ étapes et
$$M_n=\frac{S_n}{n}$$
la vitesse moyenne (déplacement moyen par étape).`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer $V(X_1)$, puis appliquer l'inégalité de concentration à $M_{2\,500}$ avec $\delta=0{,}1$ pour majorer $P\big(|M_{2\,500}-0{,}1|\geqslant 0{,}1\big)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.0396 },
          points: 1.5,
          solution: r`La variable $X_1$ prend les valeurs $+1$ et $-1$ avec les probabilités $0{,}55$ et $0{,}45$. Son espérance vaut
$$E(X_1)=0{,}55-0{,}45=0{,}1.$$
Comme $X_1^2=1$ toujours, $E(X_1^2)=1$, donc par König–Huygens,
$$V(X_1)=1-0{,}1^2=0{,}99.$$
(On retrouve $4p(1-p)=4\times 0{,}55\times 0{,}45=0{,}99$.)

Les pas $X_k$ étant indépendants et de même variance $0{,}99$, on a $V(S_n)=0{,}99\,n$ et
$$V(M_n)=\frac{V(S_n)}{n^2}=\frac{0{,}99}{n},\qquad E(M_n)=E(X_1)=0{,}1.$$
L'inégalité de concentration appliquée à $M_{2\,500}$ avec $\delta=0{,}1$ donne
$$P\big(|M_{2\,500}-0{,}1|\geqslant 0{,}1\big)\leqslant \frac{0{,}99}{2\,500\times 0{,}1^2}=\frac{0{,}99}{2\,500\times 0{,}01}=\frac{0{,}99}{25}=0{,}0396.$$
Le majorant demandé est $0{,}0396$.`,
          skills: ["Marche aléatoire", "Variance", "Inégalité de concentration"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`En déduire une minoration de $P\big(|M_{2\,500}-0{,}1|<0{,}1\big)$ et donner cette borne inférieure.`,
          answer: { type: "numeric", value: 0.9604 },
          points: 1.25,
          solution: r`L'événement $\big\{|M_{2\,500}-0{,}1|<0{,}1\big\}$ est le complémentaire de $\big\{|M_{2\,500}-0{,}1|\geqslant 0{,}1\big\}$. D'après la question 10,
$$P\big(|M_{2\,500}-0{,}1|\geqslant 0{,}1\big)\leqslant 0{,}0396,$$
donc
$$P\big(|M_{2\,500}-0{,}1|<0{,}1\big)=1-P\big(|M_{2\,500}-0{,}1|\geqslant 0{,}1\big)\geqslant 1-0{,}0396=0{,}9604.$$
La borne inférieure demandée est
$$0{,}9604.$$
Ainsi, la vitesse moyenne du mobile est comprise strictement entre $0$ et $0{,}2$ pas par étape avec une probabilité d'au moins $96{,}04\,\%$.`,
          skills: ["Événement contraire", "Inégalité de concentration"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les propriétés suivantes de cette marche aléatoire biaisée, lesquelles sont vraies ?`,
          options: [
            r`$E(M_n)=0{,}1$ et $V(M_n)=\dfrac{0{,}99}{n}$ pour tout entier $n\geqslant 1$.`,
            r`L'événement $\big\{|M_{2\,500}-0{,}1|<0{,}1\big\}$ équivaut à $0<S_{2\,500}<500$.`,
            r`L'inégalité de concentration appliquée directement à $S_{2\,500}$ avec un écart de $250$ donne le même majorant $0{,}0396$.`,
            r`La loi des grands nombres affirme que la position $S_n$ reste dans un intervalle borné indépendant de $n$ lorsque $n$ tend vers $+\infty$.`,
            r`$P\big(M_{2\,500}\geqslant 0{,}2\big)\leqslant 0{,}0396$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.25,
          solution: r`Reprenons chaque propriété.

- **Propriété 1.** On a établi $E(M_n)=0{,}1$ et $V(M_n)=\dfrac{0{,}99}{n}$ (par linéarité pour l'espérance, et $V(S_n)=n\times 0{,}99$, $V(M_n)=V(S_n)/n^2$ pour la variance). Vraie.

- **Propriété 2.** On a
$$\left|M_{2\,500}-0{,}1\right|<0{,}1\iff \left|\frac{S_{2\,500}}{2\,500}-0{,}1\right|<0{,}1\iff |S_{2\,500}-250|<250.$$
En effet, en multipliant par $2\,500>0$, l'inégalité devient $|S_{2\,500}-250|<250$, ce qui équivaut à $-250<S_{2\,500}-250<250$, soit $0<S_{2\,500}<500$. Vraie.

- **Propriété 3.** On a $E(S_{2\,500})=2\,500\times 0{,}1=250$ et $V(S_{2\,500})=2\,500\times 0{,}99=2\,475$. L'inégalité de concentration (ou Bienaymé–Tchebychev) appliquée directement à $S_{2\,500}$ avec $\delta=250$ donne
$$P(|S_{2\,500}-250|\geqslant 250)\leqslant \frac{V(S_{2\,500})}{250^2}=\frac{2\,475}{62\,500}=0{,}0396.$$
On obtient bien le même majorant, ce qui est cohérent puisque $|S_{2\,500}-250|\geqslant 250\iff |M_{2\,500}-0{,}1|\geqslant 0{,}1$. Vraie.

- **Propriété 4.** La loi des grands nombres porte sur la vitesse moyenne $M_n=S_n/n$, qui se concentre autour de $0{,}1$ : pour tout $\varepsilon>0$, $P(|M_n-0{,}1|\geqslant\varepsilon)\to 0$. La position $S_n$, elle, a pour espérance $0{,}1\,n$ et pour écart type $\sqrt{0{,}99\,n}$, qui tend vers $+\infty$ : elle ne reste pas bornée. Fausse.

- **Propriété 5.** L'événement $\{M_{2\,500}\geqslant 0{,}2\}$ est contenu dans l'événement $\{|M_{2\,500}-0{,}1|\geqslant 0{,}1\}$ (car $M_{2\,500}-0{,}1\geqslant 0{,}1$ entraîne $|M_{2\,500}-0{,}1|\geqslant 0{,}1$). Par croissance de la probabilité,
$$P(M_{2\,500}\geqslant 0{,}2)\leqslant P(|M_{2\,500}-0{,}1|\geqslant 0{,}1)\leqslant 0{,}0396.$$
Vraie.

Les propriétés vraies sont donc les propriétés 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Marche aléatoire", "Inégalité de concentration", "Loi des grands nombres"],
        },
      ],
    },
  ],
};

export default exam;
