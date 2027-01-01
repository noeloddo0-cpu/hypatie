import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale n°5.
 * Étude du mode d'une loi binomiale, stabilité par somme, suite des
 * probabilités d'aucun succès et seuil, affiches défectueuses et coût.
 */
const exam: Exam = {
  id: "llg-tle-binomiale-5",
  levelId: "terminale",
  chapterId: "tle-binomiale",
  title: "Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : recherche du mode et cas limites, somme de variables binomiales indépendantes, suite des probabilités d'aucun succès et seuil, affiches défectueuses et variance d'un coût. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Loi binomiale",
    "Mode",
    "Somme",
    "Seuil",
    "Variance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Recherche du mode d'une loi binomiale",
      statement: r`Soit $X$ une variable aléatoire suivant la loi binomiale $\mathcal{B}(n\,;\,p)$, où $n\geqslant 1$ et $p\in\,]0\,;\,1[$. Pour tout entier $k\in\{0\,;\,\dots\,;\,n\}$,
$$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}.$$
Pour $0\leqslant k\leqslant n-1$, on considère le rapport
$$R_k=\dfrac{P(X=k+1)}{P(X=k)}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $R_k=\dfrac{n-k}{k+1}\times\dfrac{p}{1-p}$, puis que $R_k>1$ équivaut à $k+1<(n+1)p$.`,
          options: [
            r`$R_k>1\iff k+1<(n+1)p$`,
            r`$R_k>1\iff k+1>(n+1)p$`,
            r`$R_k>1\iff k<np$`,
            r`$R_k>1\iff k+1<np$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $0\leqslant k\leqslant n-1$, les probabilités $P(X=k)$ et $P(X=k+1)$ sont strictement positives. En utilisant $\binom{n}{k+1}=\dfrac{n!}{(k+1)!(n-k-1)!}$ et $\binom{n}{k}=\dfrac{n!}{k!(n-k)!}$, on obtient
$$\dfrac{\binom{n}{k+1}}{\binom{n}{k}}=\dfrac{k!(n-k)!}{(k+1)!(n-k-1)!}=\dfrac{n-k}{k+1}.$$
Par ailleurs,
$$\dfrac{p^{k+1}(1-p)^{n-k-1}}{p^k(1-p)^{n-k}}=\dfrac{p}{1-p}.$$
En multipliant :
$$R_k=\dfrac{n-k}{k+1}\times\dfrac{p}{1-p}.$$
Comme $k+1>0$ et $1-p>0$, on a, en multipliant par $(k+1)(1-p)>0$ :
$$R_k>1\iff (n-k)p>(k+1)(1-p)\iff np-kp>k+1-p-kp\iff np>k+1-p.$$
Or $np>k+1-p$ équivaut à $np+p>k+1$, c'est-à-dire $(n+1)p>k+1$. Ainsi
$$R_k>1\iff k+1<(n+1)p.$$
La bonne réponse est la première proposition.`,
          skills: ["Loi binomiale", "Coefficient binomial", "Inégalité", "Mode"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $n=10$ et $p=\dfrac{2}{5}$, quelle valeur de $k$ rend $P(X=k)$ maximale ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, $P(X=k+1)>P(X=k)$ équivaut à $k+1<(n+1)p$. Ici
$$(n+1)p=11\times\dfrac{2}{5}=\dfrac{22}{5}=4{,}4.$$
- Pour $k\leqslant 3$, on a $k+1\leqslant 4<4{,}4$, donc $P(X=k+1)>P(X=k)$ : la suite croît jusqu'à $k=4$.
- Pour $k\geqslant 4$, on a $k+1\geqslant 5>4{,}4$, donc $P(X=k+1)<P(X=k)$ : la suite décroît à partir de $k=4$.

Le maximum est donc atteint pour $k=4$. On peut vérifier les deux valeurs voisines : $P(X=4)/P(X=3)=R_3=\dfrac{7}{4}\times\dfrac{2}{3}=\dfrac{7}{6}>1$ et $P(X=5)/P(X=4)=R_4=\dfrac{6}{5}\times\dfrac{2}{3}=\dfrac{4}{5}<1$.
**Réponse :** $k=4$.`,
          skills: ["Loi binomiale", "Mode", "Comparaison de probabilités"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $n=9$ et $p=\dfrac{2}{5}$, combien de valeurs de $k$ rendent $P(X=k)$ maximale ?`,
          options: [
            r`$1$`,
            r`$2$`,
            r`$3$`,
            r`$4$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1,
          solution: r`Ici $(n+1)p=10\times\dfrac{2}{5}=4$, qui est un entier. D'après la question 1 :
- pour $k\leqslant 2$, $k+1\leqslant 3<4$, donc $P(X=k+1)>P(X=k)$ ;
- pour $k=3$, $k+1=4$, donc $R_3=1$, c'est-à-dire $P(X=4)=P(X=3)$ ;
- pour $k\geqslant 4$, $k+1\geqslant 5>4$, donc $P(X=k+1)<P(X=k)$.

La suite croît strictement jusqu'à $k=3$, reste constante entre $k=3$ et $k=4$, puis décroît strictement. Le maximum est donc atteint deux fois, pour $k=3$ et $k=4$.

Vérifions-le par le calcul :
$$P(X=3)=\binom{9}{3}\left(\dfrac{2}{5}\right)^3\left(\dfrac{3}{5}\right)^6,\qquad P(X=4)=\binom{9}{4}\left(\dfrac{2}{5}\right)^4\left(\dfrac{3}{5}\right)^5.$$
Or $\binom{9}{3}=84$ et $\binom{9}{4}=126$, donc
$$\dfrac{P(X=4)}{P(X=3)}=\dfrac{126}{84}\times\dfrac{2}{5}\times\dfrac{5}{3}=\dfrac{3}{2}\times\dfrac{2}{3}=1.$$
Les deux probabilités sont égales et maximales. Il y a donc $2$ valeurs de $k$ qui rendent $P(X=k)$ maximale (deuxième proposition).`,
          skills: ["Loi binomiale", "Mode", "Cas d'égalité", "Démonstration"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose $n=10$ et $p\in\,]0\,;\,1[$. Exprimer, en fonction de $p$, le plus grand entier $k$ qui rend $P(X=k)$ maximale.`,
          answer: { type: "expression", expected: "floor(11*p)", variable: "p" },
          points: 1.5,
          solution: r`D'après la question 1, la suite des probabilités $P(X=k)$ croît tant que $k+1<(n+1)p$, c'est-à-dire, avec $n=10$, tant que $k+1<11p$. Elle décroît dès que $k+1>11p$.

Notons $k_0=\lfloor 11p\rfloor$ la partie entière de $11p$. Alors $k_0\leqslant 11p<k_0+1$.
- Si $11p$ n'est pas entier, alors $k_0<11p<k_0+1$ : la suite croît jusqu'à $k=k_0$ (car pour $k=k_0-1$, $k+1=k_0<11p$) puis décroît, donc l'unique mode est $k_0$.
- Si $11p$ est entier, alors $k_0=11p$ : les deux valeurs $k_0-1$ et $k_0$ donnent le même maximum (comme à la question 3), et le plus grand des deux modes est $k_0$.

Dans tous les cas, le plus grand entier $k$ qui rend $P(X=k)$ maximale est donc
$$k=\lfloor 11p\rfloor.$$
Contrôle : pour $p=\dfrac{2}{5}$, on obtient $\lfloor 4{,}4\rfloor=4$, ce qui correspond à la question 2 ; pour $n=9$ et $p=\dfrac{2}{5}$, le même raisonnement donnerait $\lfloor 10p\rfloor=\lfloor 4\rfloor=4$, le plus grand des deux modes $3$ et $4$. En notant $p$ la variable, l'expression demandée est
$$\mathrm{floor}(11p).$$`,
          skills: ["Loi binomiale", "Mode", "Partie entière", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Somme de deux lois binomiales de même paramètre",
      statement: r`Soient $X$ et $Y$ deux variables aléatoires indépendantes suivant respectivement les lois binomiales $\mathcal{B}(n\,;\,p)$ et $\mathcal{B}(m\,;\,p)$, où $n$ et $m$ sont des entiers naturels non nuls et $p\in\,]0\,;\,1[$. On admet que $X+Y$ suit la loi binomiale $\mathcal{B}(n+m\,;\,p)$.
On rappelle que $\binom{5}{2}=10$ et $\binom{10}{4}=210$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Quelle est la justification de ce résultat ?`,
          options: [
            r`$X+Y$ compte le nombre total de succès dans $n+m$ épreuves de Bernoulli identiques et indépendantes de paramètre $p$.`,
            r`La somme de deux variables binomiales suit toujours une loi binomiale, quels que soient leurs paramètres.`,
            r`Parce que $E(X+Y)=E(X)+E(Y)$.`,
            r`Parce que $X$ et $Y$ sont indépendantes et que $V(X+Y)=V(X)+V(Y)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Interprétons $X$ et $Y$. La variable $X$ compte le nombre de succès dans $n$ épreuves de Bernoulli indépendantes de paramètre $p$ ; la variable $Y$ compte le nombre de succès dans $m$ autres épreuves de Bernoulli indépendantes de même paramètre $p$. Comme $X$ et $Y$ sont indépendantes, les $n$ premières épreuves et les $m$ suivantes le sont aussi, et toutes ont la même probabilité de succès $p$. La somme $X+Y$ compte donc le nombre total de succès dans $n+m$ épreuves identiques et indépendantes de paramètre $p$ : d'après la définition de la loi binomiale,
$$X+Y\sim\mathcal{B}(n+m\,;\,p).$$
La première proposition est vraie.

Les autres sont fausses ou insuffisantes :
- la somme de deux binomiales n'est pas toujours binomiale : si $X\sim\mathcal{B}(n\,;\,p)$ et $Y\sim\mathcal{B}(m\,;\,q)$ avec $p\neq q$, la somme n'est en général pas binomiale ;
- l'égalité $E(X+Y)=E(X)+E(Y)$ est toujours vraie (linéarité) et ne détermine pas la loi de $X+Y$ ;
- l'égalité $V(X+Y)=V(X)+V(Y)$ est vraie car $X$ et $Y$ sont indépendantes, mais elle ne suffit pas non plus à identifier la loi de $X+Y$ (elle ne dit rien sur le support ni sur la forme des probabilités).`,
          skills: ["Somme de variables aléatoires", "Loi binomiale", "Indépendance", "Modélisation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On suppose $X\sim\mathcal{B}\left(3\,;\,\dfrac{1}{3}\right)$ et $Y\sim\mathcal{B}\left(2\,;\,\dfrac{1}{3}\right)$, indépendantes. Calculer $P(X+Y=2)$.`,
          answer: { type: "numeric", value: 80 / 243 },
          points: 1.5,
          solution: r`D'après le résultat admis, $X+Y$ suit la loi binomiale $\mathcal{B}\left(3+2\,;\,\dfrac{1}{3}\right)=\mathcal{B}\left(5\,;\,\dfrac{1}{3}\right)$. Donc
$$P(X+Y=2)=\binom{5}{2}\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^3=10\times\dfrac{1}{9}\times\dfrac{8}{27}=\dfrac{80}{243}.$$
Vérifions directement, sans utiliser le résultat admis, en décomposant selon les valeurs de $X$ et $Y$ :
$$P(X+Y=2)=P(X=0)P(Y=2)+P(X=1)P(Y=1)+P(X=2)P(Y=0).$$
Or $P(X=0)=\dfrac{8}{27}$, $P(X=1)=\dfrac{12}{27}=\dfrac{4}{9}$, $P(X=2)=\dfrac{6}{27}=\dfrac{2}{9}$ ; $P(Y=0)=\dfrac{4}{9}$, $P(Y=1)=\dfrac{4}{9}$, $P(Y=2)=\dfrac{1}{9}$. Ainsi
$$P(X+Y=2)=\dfrac{8}{27}\times\dfrac{1}{9}+\dfrac{4}{9}\times\dfrac{4}{9}+\dfrac{2}{9}\times\dfrac{4}{9}=\dfrac{8+48+24}{243}=\dfrac{80}{243}.$$
**Réponse :** $P(X+Y=2)=\dfrac{80}{243}$ (environ $0{,}3292$).`,
          skills: ["Somme de variables aléatoires", "Loi binomiale", "Probabilité", "Indépendance"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Question pour aller plus loin. On suppose $X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{2}\right)$ et $Y\sim\mathcal{B}\left(6\,;\,\dfrac{1}{2}\right)$, indépendantes. Calculer $P(X=Y)$.`,
          answer: { type: "numeric", value: 105 / 512 },
          points: 1.5,
          solution: r`Les variables $X$ et $Y$ sont indépendantes, donc pour tout entier $k$ compris entre $0$ et $4$ :
$$P(X=k\text{ et }Y=k)=P(X=k)\,P(Y=k).$$
Les événements $(X=k\text{ et }Y=k)$ pour $k=0,1,2,3,4$ sont incompatibles et leur réunion est l'événement $(X=Y)$ (en effet, $X=Y$ impose $k\leqslant 4$ puisque $X\leqslant 4$). Ainsi,
$$P(X=Y)=\sum_{k=0}^{4}P(X=k)\,P(Y=k)=\sum_{k=0}^{4}\dfrac{\binom{4}{k}}{2^4}\times\dfrac{\binom{6}{k}}{2^6}=\dfrac{1}{2^{10}}\sum_{k=0}^{4}\binom{4}{k}\binom{6}{k}.$$
Calculons la somme :
$$\sum_{k=0}^{4}\binom{4}{k}\binom{6}{k}=1\times 1+4\times 6+6\times 15+4\times 20+1\times 15=1+24+90+80+15=210.$$
On peut aussi reconnaître la formule de Vandermonde, puisque $\binom{6}{k}=\binom{6}{6-k}$ et que la somme porte sur tous les $k$ :
$$\sum_{k=0}^{4}\binom{4}{k}\binom{6}{6-k}=\binom{10}{4}=210.$$
Par conséquent,
$$P(X=Y)=\dfrac{210}{2^{10}}=\dfrac{210}{1024}=\dfrac{105}{512}.$$
**Réponse :** $P(X=Y)=\dfrac{105}{512}$ (environ $0{,}2051$).`,
          skills: ["Somme de variables aléatoires", "Indépendance", "Coefficients binomiaux", "Vandermonde"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Probabilité d'aucun succès et seuil",
      statement: r`On répète $n$ fois, de manière indépendante, une épreuve de Bernoulli de paramètre $p=\dfrac{1}{3}$, et on note $X_n$ le nombre de succès obtenus. On pose
$$a_n=P(X_n=0).$$
On donne $\ln 2\approx 0{,}693$, $\ln 3\approx 1{,}099$ et $\ln 10\approx 2{,}303$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer $P(X_4=0)$, c'est-à-dire $a_4$.`,
          answer: { type: "numeric", value: 16 / 81 },
          points: 1.5,
          solution: r`La variable $X_4$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$, donc
$$a_4=P(X_4=0)=\binom{4}{0}\left(\dfrac{1}{3}\right)^0\left(1-\dfrac{1}{3}\right)^4=\left(\dfrac{2}{3}\right)^4=\dfrac{2^4}{3^4}=\dfrac{16}{81}.$$
**Réponse :** $a_4=\dfrac{16}{81}$ (environ $0{,}1975$).`,
          skills: ["Loi binomiale", "Probabilité", "Puissances"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Quelle est la nature de la suite $(a_n)_{n\geqslant 1}$ ?`,
          options: [
            r`Elle est géométrique de raison $\dfrac{2}{3}$ et de premier terme $a_1=\dfrac{2}{3}$.`,
            r`Elle est géométrique de raison $\dfrac{1}{3}$ et de premier terme $a_1=\dfrac{2}{3}$.`,
            r`Elle est arithmétique de raison $\dfrac{2}{3}$ et de premier terme $a_1=\dfrac{2}{3}$.`,
            r`Elle est géométrique de raison $\dfrac{2}{3}$ et de premier terme $a_1=\dfrac{1}{3}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour tout entier $n\geqslant 1$, $X_n$ suit la loi binomiale $\mathcal{B}\left(n\,;\,\dfrac{1}{3}\right)$. Donc
$$a_n=P(X_n=0)=\binom{n}{0}\left(\dfrac{1}{3}\right)^0\left(\dfrac{2}{3}\right)^n=\left(\dfrac{2}{3}\right)^n.$$
En particulier, $a_1=\dfrac{2}{3}$. Pour tout $n\geqslant 1$,
$$a_{n+1}=\left(\dfrac{2}{3}\right)^{n+1}=\dfrac{2}{3}\times\left(\dfrac{2}{3}\right)^n=\dfrac{2}{3}\,a_n.$$
La suite $(a_n)$ est donc géométrique de raison $q=\dfrac{2}{3}$ et de premier terme $a_1=\dfrac{2}{3}$. La première proposition est vraie.

Les autres sont fausses : la raison est $\dfrac{2}{3}$ (rapport de deux termes consécutifs) et non $\dfrac{1}{3}$, la suite n'est pas arithmétique (la différence $a_{n+1}-a_n=-\dfrac{1}{3}a_n$ n'est pas constante), et le premier terme $a_1=P(X_1=0)=\dfrac{2}{3}$ et non $\dfrac{1}{3}$ (qui est la probabilité du succès).`,
          skills: ["Suite géométrique", "Loi binomiale", "Probabilité"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer le plus petit entier $n$ tel que $P(X_n\geqslant 1)\geqslant 0{,}99$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 2,
          solution: r`L'événement $(X_n\geqslant 1)$ est le complémentaire de $(X_n=0)$, donc
$$P(X_n\geqslant 1)=1-P(X_n=0)=1-a_n=1-\left(\dfrac{2}{3}\right)^n.$$
La condition $P(X_n\geqslant 1)\geqslant 0{,}99$ équivaut à
$$1-\left(\dfrac{2}{3}\right)^n\geqslant 0{,}99\iff \left(\dfrac{2}{3}\right)^n\leqslant 0{,}01.$$
Comme $0<\dfrac{2}{3}<1$, on a $\ln\dfrac{2}{3}=\ln 2-\ln 3<0$, et en appliquant $\ln$ (strictement croissante) :
$$\left(\dfrac{2}{3}\right)^n\leqslant 0{,}01\iff n\ln\dfrac{2}{3}\leqslant\ln 0{,}01\iff n\geqslant\dfrac{\ln 0{,}01}{\ln 2-\ln 3}.$$
Or $\ln 0{,}01=-2\ln 10\approx -4{,}605$ et $\ln 2-\ln 3\approx 0{,}693-1{,}099=-0{,}406$. Donc
$$\dfrac{\ln 0{,}01}{\ln 2-\ln 3}\approx\dfrac{-4{,}605}{-0{,}406}\approx 11{,}34.$$
Le plus petit entier convenant est donc $n=12$. Vérifions : $\left(\dfrac{2}{3}\right)^{11}\approx 0{,}01156>0{,}01$ et $\left(\dfrac{2}{3}\right)^{12}\approx 0{,}00771\leqslant 0{,}01$.
**Réponse :** $n=12$.`,
          skills: ["Loi binomiale", "Suite géométrique", "Seuil", "Logarithme"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Affiches défectueuses et variance d'un coût",
      statement: r`Dans un atelier, chaque affiche présente, indépendamment des autres affiches et des deux types de défauts, un défaut de couleur avec la probabilité $\dfrac{1}{3}$ et un défaut de découpe avec la probabilité $\dfrac{1}{4}$. Une affiche est dite défectueuse si elle présente au moins l'un des deux défauts. On prélève $6$ affiches, assimilées à des tirages indépendants, et on note $X$ le nombre d'affiches défectueuses.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer la probabilité qu'une affiche prélevée soit défectueuse.`,
          answer: { type: "numeric", value: 1 / 2 },
          points: 1,
          solution: r`Notons $A$ l'événement « l'affiche présente un défaut de couleur » et $B$ l'événement « l'affiche présente un défaut de découpe ». On a $P(A)=\dfrac{1}{3}$ et $P(B)=\dfrac{1}{4}$. Les deux défauts étant indépendants, $A$ et $B$ sont indépendants, donc
$$P(A\cap B)=P(A)P(B)=\dfrac{1}{3}\times\dfrac{1}{4}=\dfrac{1}{12}.$$
L'événement « l'affiche est défectueuse » est $A\cup B$. D'après la formule de la réunion,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=\dfrac{1}{3}+\dfrac{1}{4}-\dfrac{1}{12}=\dfrac{4+3-1}{12}=\dfrac{6}{12}=\dfrac{1}{2}.$$
On pouvait aussi passer par l'événement contraire : l'affiche n'est pas défectueuse si elle n'a ni défaut de couleur ni défaut de découpe, ce qui a pour probabilité $\dfrac{2}{3}\times\dfrac{3}{4}=\dfrac{1}{2}$, d'où $P(A\cup B)=1-\dfrac{1}{2}=\dfrac{1}{2}$.
**Réponse :** $P(A\cup B)=\dfrac{1}{2}$.`,
          skills: ["Probabilités", "Indépendance", "Formule de la réunion", "Événement contraire"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Justifier que $X$ suit la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{2}\right)$, puis calculer $P(X=0)$.`,
          answer: { type: "numeric", value: 1 / 64 },
          points: 1.25,
          solution: r`Pour chaque affiche prélevée, l'épreuve a deux issues : « l'affiche est défectueuse » (succès), de probabilité $\dfrac{1}{2}$ d'après la question 11, et « l'affiche n'est pas défectueuse », de probabilité $1-\dfrac{1}{2}=\dfrac{1}{2}$. Les $6$ prélèvements sont indépendants et identiques. La variable $X$ compte le nombre de succès en $6$ épreuves : donc
$$X\sim\mathcal{B}\left(6\,;\,\dfrac{1}{2}\right).$$
Ensuite,
$$P(X=0)=\binom{6}{0}\left(\dfrac{1}{2}\right)^0\left(\dfrac{1}{2}\right)^6=\left(\dfrac{1}{2}\right)^6=\dfrac{1}{64}.$$
**Réponse :** $P(X=0)=\dfrac{1}{64}$.`,
          skills: ["Schéma de Bernoulli", "Loi binomiale", "Probabilité", "Modélisation"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Calculer $P(X\geqslant 2)$.`,
          answer: { type: "numeric", value: 57 / 64 },
          points: 1.5,
          solution: r`Passons par l'événement contraire : $(X\geqslant 2)$ est le complémentaire de $(X\leqslant 1)=(X=0)\cup(X=1)$. Donc
$$P(X\geqslant 2)=1-P(X=0)-P(X=1).$$
On sait que $P(X=0)=\dfrac{1}{64}$. Par ailleurs, avec $X\sim\mathcal{B}\left(6\,;\,\dfrac{1}{2}\right)$,
$$P(X=1)=\binom{6}{1}\left(\dfrac{1}{2}\right)^1\left(\dfrac{1}{2}\right)^5=6\times\dfrac{1}{64}=\dfrac{6}{64}.$$
Ainsi,
$$P(X\geqslant 2)=1-\dfrac{1}{64}-\dfrac{6}{64}=\dfrac{64-7}{64}=\dfrac{57}{64}.$$
**Réponse :** $P(X\geqslant 2)=\dfrac{57}{64}$ (soit $0{,}890625$).`,
          skills: ["Loi binomiale", "Événement contraire", "Probabilités cumulées"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`Chaque affiche défectueuse coûte $4$ € à l'atelier pour être réparée. On note $C=4X$ le coût total de réparation pour les $6$ affiches prélevées. Calculer la variance $V(C)$.`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $X\sim\mathcal{B}\left(6\,;\,\dfrac{1}{2}\right)$,
$$V(X)=np(1-p)=6\times\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{6}{4}=\dfrac{3}{2}.$$
Le coût $C=4X$ est une transformation affine de $X$, de la forme $aX+b$ avec $a=4$ et $b=0$. La variance est multipliée par $a^2$ :
$$V(C)=V(4X)=4^2\,V(X)=16\times\dfrac{3}{2}=24.$$
L'écart type du coût vaut $\sigma(C)=\sqrt{24}=2\sqrt{6}\approx 4{,}90$ €. Remarquons que $V(C)\neq 4V(X)=6$ : la variance n'est pas linéaire, c'est l'écart type qui est multiplié par $4$.
**Réponse :** $V(C)=24$ (en euros au carré).`,
          skills: ["Variance", "Transformation affine", "Loi binomiale", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
