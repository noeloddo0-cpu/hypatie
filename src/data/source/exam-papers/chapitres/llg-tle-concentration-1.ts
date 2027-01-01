import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Concentration et loi des grands nombres n°1.
 * Markov et Bienaymé-Tchebychev sur une loi finie, moyenne d'un échantillon
 * (dé tétraédrique), estimation universelle d'une proportion.
 */
const exam: Exam = {
  id: "llg-tle-concentration-1",
  levelId: "terminale",
  chapterId: "tle-concentration",
  title:
    "Devoir type LLG / Henry-IV — Concentration et loi des grands nombres (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : inégalités de Markov et de Bienaymé-Tchebychev sur une loi finie, moyenne d'un échantillon de lancers d'un dé tétraédrique, majoration universelle de l'écart d'une fréquence à une proportion. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Inégalité de Markov",
    "Bienaymé-Tchebychev",
    "Échantillonnage",
    "Loi des grands nombres",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Markov et Bienaymé–Tchebychev sur une loi finie",
      statement: r`Une usine fabrique des cartes électroniques. On prélève une carte au hasard et l'on note $X$ le nombre de défauts qu'elle présente. Une étude statistique conduit au modèle suivant : $X$ prend les valeurs $0$, $1$, $2$ et $3$, chacune avec la probabilité $\dfrac14$.
L'objectif de l'exercice est de comparer les majorations fournies par l'inégalité de Markov et par l'inégalité de Bienaymé–Tchebychev à la valeur exacte de certaines probabilités.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 3 / 2 },
          points: 1,
          solution: r`La loi de $X$ est donnée par $P(X=0)=P(X=1)=P(X=2)=P(X=3)=\dfrac14$. Par définition de l'espérance d'une variable aléatoire finie,
$$E(X)=\sum_{k=0}^{3} k\,P(X=k)=0\times\frac14+1\times\frac14+2\times\frac14+3\times\frac14=\frac{0+1+2+3}{4}=\frac64=\frac32.$$
Ainsi,
$$E(X)=\frac32=1{,}5.$$
On vérifie que cette valeur est cohérente : elle est bien comprise entre la plus petite valeur $0$ et la plus grande valeur $3$ prises par $X$.`,
          skills: ["Espérance", "Loi finie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X)$.`,
          answer: { type: "numeric", value: 5 / 4 },
          points: 1.25,
          solution: r`Utilisons la formule de König–Huygens : $V(X)=E(X^2)-\big(E(X)\big)^2$. Commençons par calculer $E(X^2)$ :
$$E(X^2)=\sum_{k=0}^{3} k^2\,P(X=k)=0^2\times\frac14+1^2\times\frac14+2^2\times\frac14+3^2\times\frac14=\frac{0+1+4+9}{4}=\frac{14}{4}=\frac72.$$
Comme $E(X)=\dfrac32$, on a $\big(E(X)\big)^2=\dfrac94$, donc
$$V(X)=\frac72-\frac94=\frac{14}{4}-\frac94=\frac54=1{,}25.$$
La variance vaut donc
$$V(X)=\frac54.$$`,
          skills: ["Variance", "Formule de König-Huygens"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Appliquer l'inégalité de Markov à la variable $X$ pour majorer $P(X\geqslant 2)$. Quelle est la meilleure majoration parmi les propositions suivantes ?`,
          options: [
            r`$\dfrac12$`,
            r`$\dfrac34$`,
            r`$\dfrac58$`,
            r`$\dfrac23$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La variable $X$ est à valeurs positives ou nulles et $2>0$. L'inégalité de Markov s'applique donc et donne
$$P(X\geqslant 2)\leqslant \frac{E(X)}{2}.$$
Or $E(X)=\dfrac32$ d'après la question 1, donc
$$P(X\geqslant 2)\leqslant \frac{\frac32}{2}=\frac34.$$
La majoration obtenue par l'inégalité de Markov est donc $\dfrac34$.

Vérifions qu'aucune des autres propositions ne correspond à une majoration correcte issue de Markov. La valeur exacte est $P(X\geqslant 2)=P(X=2)+P(X=3)=\dfrac14+\dfrac14=\dfrac12$, ce qui est bien inférieur à $\dfrac34$ : l'inégalité de Markov est vérifiée mais n'est pas une égalité. Les valeurs $\dfrac12$, $\dfrac58$ et $\dfrac23$ ne proviennent pas de la formule $E(X)/2$ ; en particulier $\dfrac12$ est la valeur exacte de la probabilité, pas la majoration donnée par Markov.

La bonne réponse est donc la proposition 2 (indice 1) : $\dfrac34$.`,
          skills: ["Inégalité de Markov", "Majoration"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On applique maintenant l'inégalité de Bienaymé–Tchebychev à $X$ avec $\delta=\dfrac32$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P\left(\left|X-\dfrac32\right|\geqslant \dfrac32\right)\leqslant \dfrac59$.`,
            r`La probabilité exacte $P\left(\left|X-\dfrac32\right|\geqslant \dfrac32\right)$ vaut $\dfrac12$.`,
            r`$P\left(\left|X-\dfrac32\right|<\dfrac32\right)\geqslant \dfrac49$.`,
            r`$P\left(\left|X-\dfrac32\right|\geqslant \dfrac32\right)=\dfrac59$.`,
            r`$P\left(\left|X-\dfrac32\right|<\dfrac32\right)\geqslant \dfrac59$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`D'après la question 2, $V(X)=\dfrac54$, et $\delta^2=\left(\dfrac32\right)^2=\dfrac94$. L'inégalité de Bienaymé–Tchebychev affirme que
$$P\left(\left|X-E(X)\right|\geqslant \delta\right)\leqslant \frac{V(X)}{\delta^2}.$$
Avec $E(X)=\dfrac32$ et $\delta=\dfrac32$, le membre de droite vaut
$$\frac{\frac54}{\frac94}=\frac54\times\frac49=\frac59.$$
Ainsi,
$$P\left(\left|X-\frac32\right|\geqslant \frac32\right)\leqslant \frac59.$$
La proposition 1 est vraie. La proposition 4 est fausse : l'inégalité fournit une majoration, pas une égalité (nous allons voir que la probabilité exacte vaut $\dfrac12\neq\dfrac59$).

Calculons la probabilité exacte. Pour $X\in\{0,1,2,3\}$, la condition $\left|X-\dfrac32\right|\geqslant\dfrac32$ équivaut à $X\leqslant 0$ ou $X\geqslant 3$, c'est-à-dire $X=0$ ou $X=3$. Donc
$$P\left(\left|X-\frac32\right|\geqslant \frac32\right)=P(X=0)+P(X=3)=\frac14+\frac14=\frac12.$$
La proposition 2 est vraie.

Par passage à l'événement contraire,
$$P\left(\left|X-\frac32\right|<\frac32\right)=1-P\left(\left|X-\frac32\right|\geqslant \frac32\right)\geqslant 1-\frac59=\frac49.$$
La proposition 3 est vraie. La proposition 5 est fausse : la minoration correcte est $\dfrac49$, et non $\dfrac59$ (d'ailleurs $\dfrac59>\dfrac12$, alors que la probabilité exacte de l'événement $|X-\frac32|<\frac32$ vaut $P(X=1)+P(X=2)=\dfrac12$).

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2). On observe que la majoration $\dfrac59\approx 0{,}556$ est ici très proche de la valeur exacte $\dfrac12$, ce qui est rare pour une inégalité de concentration.`,
          skills: ["Bienaymé-Tchebychev", "Probabilité exacte", "Événement contraire"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Moyenne d'un échantillon de lancers",
      statement: r`On dispose d'un dé tétraédrique équilibré dont les faces sont numérotées $1$, $2$, $3$ et $4$. On lance ce dé $n$ fois de façon indépendante, où $n$ est un entier naturel non nul. Pour $i\in\{1,\ldots,n\}$, on note $X_i$ le numéro obtenu au $i$-ième lancer, et l'on pose
$$M_n=\frac{X_1+X_2+\cdots+X_n}{n}.$$
Ainsi, $M_n$ est la moyenne des $n$ résultats obtenus. On rappelle que $X_1,\ldots,X_n$ sont des variables aléatoires indépendantes et de même loi, et l'on note $\mu=E(X_1)$ et $\sigma^2=V(X_1)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $E(M_n)=\mu$ et que $V(M_n)=\dfrac{\sigma^2}{n}$, puis calculer $\sigma^2$ et donner l'expression de $V(M_n)$ en fonction de $n$. (Écrire l'expression avec la variable $n$.)`,
          answer: { type: "expression", expected: "5/(4*n)", variable: "n" },
          points: 1.5,
          solution: r`Le dé étant équilibré, $X_1$ prend les valeurs $1,2,3,4$ avec la probabilité $\dfrac14$ chacune. Son espérance vaut
$$\mu=E(X_1)=\frac{1+2+3+4}{4}=\frac{10}{4}=\frac52,$$
et son moment d'ordre deux vaut
$$E(X_1^2)=\frac{1^2+2^2+3^2+4^2}{4}=\frac{1+4+9+16}{4}=\frac{30}{4}=\frac{15}{2}.$$
D'après la formule de König–Huygens,
$$\sigma^2=V(X_1)=E(X_1^2)-\mu^2=\frac{15}{2}-\left(\frac52\right)^2=\frac{30}{4}-\frac{25}{4}=\frac54.$$

Par linéarité de l'espérance (qui ne demande pas l'indépendance),
$$E(M_n)=\frac1n\sum_{i=1}^{n}E(X_i)=\frac1n\times n\mu=\mu=\frac52.$$
Pour la variance, on utilise l'indépendance des variables $X_1,\ldots,X_n$ : la variance d'une somme de variables indépendantes est la somme des variances. Comme $V(aX)=a^2V(X)$ pour tout réel $a$, on obtient avec $a=\dfrac1n$ :
$$V(M_n)=V\left(\frac1n\sum_{i=1}^{n}X_i\right)=\frac{1}{n^2}\sum_{i=1}^{n}V(X_i)=\frac{1}{n^2}\times n\sigma^2=\frac{\sigma^2}{n}.$$
Ici $\sigma^2=\dfrac54$, donc
$$V(M_n)=\frac{5}{4n}.$$
L'expression demandée, en fonction de $n$, est donc $\dfrac{5}{4n}$ (soit 5/(4*n)).`,
          skills: ["Espérance", "Variance", "Échantillon", "Indépendance"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On suppose $n=100$ et l'on pose $\delta=\dfrac12$. En appliquant l'inégalité de concentration à $M_{100}$, majorer $P\left(\left|M_{100}-\dfrac52\right|\geqslant \dfrac12\right)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 1 / 20 },
          points: 1.5,
          solution: r`Les variables $X_1,\ldots,X_{100}$ sont indépendantes, de même loi, d'espérance $\mu=\dfrac52$ et de variance $\sigma^2=\dfrac54$. L'inégalité de concentration s'applique donc à $M_{100}$ : pour tout réel $\delta>0$,
$$P\big(|M_{100}-\mu|\geqslant \delta\big)\leqslant \frac{\sigma^2}{100\,\delta^2}.$$
Avec $\delta=\dfrac12$, on a $\delta^2=\dfrac14$, donc
$$\frac{\sigma^2}{100\,\delta^2}=\frac{\frac54}{100\times\frac14}=\frac{\frac54}{25}=\frac{5}{4}\times\frac{1}{25}=\frac{5}{100}=\frac{1}{20}=0{,}05.$$
Ainsi,
$$P\left(\left|M_{100}-\frac52\right|\geqslant\frac12\right)\leqslant \frac{1}{20}=0{,}05.$$
Le majorant demandé est
$$\frac{1}{20}=0{,}05.$$
On peut vérifier l'ordre de grandeur : la variance de $M_{100}$ vaut $\dfrac{5}{400}=0{,}0125$ et son écart type vaut environ $0{,}112$ ; l'écart $\delta=0{,}5$ représente donc environ $4{,}5$ écarts types, et la probabilité exacte correspondante est très petite devant $0{,}05$.`,
          skills: ["Inégalité de concentration", "Échantillon"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`On souhaite que $P\left(\left|M_n-\dfrac52\right|\geqslant 0{,}3\right)\leqslant 0{,}01$. En utilisant l'inégalité de concentration, déterminer le plus petit entier naturel $n$ qui convient.`,
          answer: { type: "numeric", value: 1389, tolerance: 0 },
          points: 2,
          solution: r`D'après l'inégalité de concentration appliquée à $M_n$, pour tout réel $\delta>0$,
$$P\left(\left|M_n-\frac52\right|\geqslant \delta\right)\leqslant \frac{\sigma^2}{n\,\delta^2}=\frac{5}{4n\,\delta^2}.$$
Prenons $\delta=0{,}3$. Alors $\delta^2=0{,}09=\dfrac{9}{100}$, et le majorant vaut
$$\frac{\frac54}{n\times\frac{9}{100}}=\frac{5}{4}\times\frac{100}{9n}=\frac{125}{9n}.$$
Il suffit donc que
$$\frac{125}{9n}\leqslant 0{,}01=\frac{1}{100}.$$
Comme $n>0$, cette inégalité équivaut à
$$125\times 100\leqslant 9n,\qquad\text{c'est-à-dire}\qquad n\geqslant \frac{12\,500}{9}.$$
Or $\dfrac{12\,500}{9}=1\,388{,}888\ldots$ : le plus petit entier naturel $n$ vérifiant cette condition est donc
$$n=1\,389.$$
Vérifions : pour $n=1\,389$, le majorant vaut $\dfrac{125}{9\times 1\,389}=\dfrac{125}{12\,501}\approx 0{,}009999<0{,}01$, tandis que pour $n=1\,388$, il vaut $\dfrac{125}{12\,492}\approx 0{,}010006>0{,}01$. Ainsi $1\,389$ lancers suffisent à garantir la majoration demandée, et $1\,388$ ne la garantissent pas au sens de cette inégalité.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant la moyenne $M_n$ et l'inégalité de concentration, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 1$, $P\left(\left|M_n-\dfrac52\right|\geqslant 0{,}3\right)\leqslant \dfrac{125}{9n}$.`,
            r`Le résultat de la question précédente montre que $n=1\,389$ suffit, mais n'affirme pas que $n=1\,389$ soit nécessaire pour qu'un industriel obtienne une probabilité réelle inférieure ou égale à $0{,}01$.`,
            r`Pour tout entier $n\geqslant 1$, $P\left(\left|M_n-\dfrac52\right|\geqslant 0{,}3\right)\leqslant 0{,}01$.`,
            r`Lorsque $n$ augmente, le majorant $\dfrac{\sigma^2}{n\delta^2}$ augmente.`,
            r`Pour $n=100$ et $\delta=\dfrac12$, on a $P\left(\left|M_{100}-\dfrac52\right|<\dfrac12\right)\geqslant 0{,}95$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.25,
          solution: r`Reprenons chaque proposition.

- **Proposition 1.** Le calcul de la question 3 donne, pour tout entier $n\geqslant 1$ et avec $\delta=0{,}3$,
$$P\left(\left|M_n-\frac52\right|\geqslant 0{,}3\right)\leqslant \frac{125}{9n}.$$
La proposition 1 est vraie.

- **Proposition 2.** L'inégalité de concentration est une condition **suffisante**. Le fait que $n=1\,389$ garantisse la majoration ne signifie pas qu'un nombre plus petit ne pourrait pas convenir pour la loi particulière du dé : la probabilité exacte est très inférieure au majorant. La proposition 2 est vraie.

- **Proposition 3.** Pour $n=1$, le majorant vaut $\dfrac{125}{9}\approx 13{,}9$, ce qui est très supérieur à $0{,}01$ ; et pour $n=1$, $M_1=X_1$ prend la valeur $1$ avec la probabilité $\dfrac14$, donc $P(|M_1-2{,}5|\geqslant 0{,}3)\geqslant P(X_1=1)=\dfrac14>0{,}01$. La proposition 3 est donc fausse.

- **Proposition 4.** Le majorant $\dfrac{\sigma^2}{n\delta^2}$ diminue lorsque $n$ augmente, puisque $n$ est au dénominateur. La proposition 4 est fausse.

- **Proposition 5.** D'après la question 2, $P\left(\left|M_{100}-\dfrac52\right|\geqslant\dfrac12\right)\leqslant 0{,}05$. En passant à l'événement contraire,
$$P\left(\left|M_{100}-\frac52\right|<\frac12\right)\geqslant 1-0{,}05=0{,}95.$$
La proposition 5 est vraie.

Les propositions vraies sont donc les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Inégalité de concentration", "Condition suffisante", "Événement contraire"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Majoration universelle d'une proportion",
      statement: r`Dans une grande population, une proportion inconnue $p\in[0\,;\,1]$ des individus présente un caractère donné. On prélève au hasard $n$ individus de façon indépendante (tirages avec remise, ou population très grande devant $n$) et l'on note $X_n$ le nombre d'individus présentant le caractère, puis
$$F_n=\frac{X_n}{n}$$
la fréquence observée dans l'échantillon. Ainsi, $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. L'objectif est de majorer la probabilité que la fréquence observée s'écarte de la proportion $p$ de plus d'un seuil fixé, sans connaître la valeur de $p$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`On sait que $E(F_n)=p$ et $V(F_n)=\dfrac{p(1-p)}{n}$. Pour tout $p\in[0\,;\,1]$, on admet que $p(1-p)\leqslant \dfrac14$. En appliquant l'inégalité de concentration à $F_n$ avec $n=2\,500$ et $\varepsilon=0{,}04$, majorer $P\left(|F_{2\,500}-p|\geqslant 0{,}04\right)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.0625, tolerance: 0 },
          points: 1.5,
          solution: r`La variable $F_n$ s'écrit comme la moyenne de $n$ variables de Bernoulli indépendantes de paramètre $p$ (les indicateurs des succès successifs). Son espérance est $p$ et sa variance est $\dfrac{p(1-p)}{n}$. L'inégalité de concentration donne donc, pour tout réel $\varepsilon>0$,
$$P\left(|F_n-p|\geqslant \varepsilon\right)\leqslant \frac{p(1-p)}{n\,\varepsilon^2}.$$
Comme $p\in[0\,;\,1]$, on a $p(1-p)\leqslant \dfrac14$ (le maximum du trinôme $p(1-p)$ est atteint en $p=\dfrac12$ et vaut $\dfrac14$). Ainsi, on peut majorer sans connaître $p$ :
$$P\left(|F_n-p|\geqslant \varepsilon\right)\leqslant \frac{1}{4n\,\varepsilon^2}.$$
Avec $n=2\,500$ et $\varepsilon=0{,}04$, on a $\varepsilon^2=0{,}0016=\dfrac{16}{10\,000}$, donc
$$\frac{1}{4\times 2\,500\times 0{,}0016}=\frac{1}{10\,000\times 0{,}0016}=\frac{1}{16}=0{,}0625.$$
Ainsi,
$$P\left(|F_{2\,500}-p|\geqslant 0{,}04\right)\leqslant \frac{1}{16}=0{,}0625.$$
Le majorant demandé est $0{,}0625$ (soit $6{,}25\,\%$).`,
          skills: ["Inégalité de concentration", "Proportion", "Majoration universelle"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`En utilisant la majoration universelle de la question précédente (c'est-à-dire le majorant $\dfrac{1}{4n\varepsilon^2}$), déterminer le plus petit entier naturel $n$ tel que, quelle que soit la valeur de $p\in[0\,;\,1]$,
$$P\left(|F_n-p|\geqslant 0{,}04\right)\leqslant 0{,}01.$$
Donner cet entier $n$.`,
          answer: { type: "numeric", value: 15625, tolerance: 0 },
          points: 2.25,
          solution: r`D'après l'inégalité de concentration et la majoration $p(1-p)\leqslant \dfrac14$, pour tout entier $n\geqslant 1$ et pour tout $p\in[0\,;\,1]$,
$$P\left(|F_n-p|\geqslant 0{,}04\right)\leqslant \frac{1}{4n\times 0{,}04^2}=\frac{1}{4n\times 0{,}0016}=\frac{1}{0{,}0064\,n}=\frac{156{,}25}{n}.$$
Plus précisément, $\dfrac{1}{0{,}0064}=156{,}25=\dfrac{625}{4}$. Il suffit donc que
$$\frac{1}{0{,}0064\,n}\leqslant 0{,}01=\frac{1}{100}.$$
Comme $n>0$, cette inéquation équivaut à
$$100\leqslant 0{,}0064\,n,\qquad\text{c'est-à-dire}\qquad n\geqslant \frac{100}{0{,}0064}.$$
Or
$$\frac{100}{0{,}0064}=\frac{1\,000\,000}{64}=\frac{125\,000}{8}=15\,625.$$
Le plus petit entier naturel qui convient est donc exactement
$$n=15\,625.$$
Vérifions : pour $n=15\,625$, le majorant vaut $\dfrac{1}{4\times 15\,625\times 0{,}0016}=\dfrac{1}{100}=0{,}01$. Pour $n=15\,624$, le majorant vaut $\dfrac{1}{4\times 15\,624\times 0{,}0016}\approx 0{,}01000064>0{,}01$. Notons que $15\,625=125^2$ : c'est le nombre d'individus qu'il faut interroger pour garantir, sans aucune hypothèse sur $p$, une erreur d'au plus $4$ points de pourcentage avec un risque d'au plus $1\,\%$.`,
          skills: ["Inégalité de concentration", "Taille de l'échantillon", "Majoration universelle"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La majoration $P\left(|F_n-p|\geqslant \varepsilon\right)\leqslant \dfrac{1}{4n\varepsilon^2}$ est valable pour toute valeur de $p\in[0\,;\,1]$.`,
            r`Pour $n=15\,625$ et $p=\dfrac12$, la probabilité exacte $P\left(|F_n-p|\geqslant 0{,}04\right)$ peut être très inférieure à $0{,}01$ bien que l'inégalité de concentration donne seulement la majoration $0{,}01$.`,
            r`Pour $n=15\,624$ et $\varepsilon=0{,}04$, le membre de droite de l'inégalité $\dfrac{1}{4n\varepsilon^2}$ obtenu en majorant $p(1-p)$ par $\dfrac14$ est strictement supérieur à $0{,}01$.`,
            r`La loi des grands nombres affirme que, pour tout $\varepsilon>0$ fixé, $\lim\limits_{n\to+\infty}P\left(|F_n-p|\geqslant \varepsilon\right)=0$.`,
            r`La majoration universelle donne la valeur exacte de $P\left(|F_n-p|\geqslant \varepsilon\right)$ lorsque $p=\dfrac12$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 3,
          solution: r`Examinons chaque proposition.

- **Proposition 1.** L'inégalité de concentration donne $P(|F_n-p|\geqslant\varepsilon)\leqslant \dfrac{p(1-p)}{n\varepsilon^2}$, et l'on a $p(1-p)\leqslant \dfrac14$ pour tout $p\in[0\,;\,1]$ (car $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leqslant\dfrac14$). La majoration $\dfrac{1}{4n\varepsilon^2}$ est donc valable pour tout $p\in[0\,;\,1]$. Vraie.

- **Proposition 2.** L'inégalité de concentration fournit une majoration, pas une valeur exacte. Pour $n=15\,625$, $p=\dfrac12$ et $\varepsilon=0{,}04$, elle donne $P(|F_n-p|\geqslant 0{,}04)\leqslant 0{,}01$, mais la probabilité exacte est en réalité très petite devant $0{,}01$ (de l'ordre de $10^{-23}$). Il est donc tout à fait possible que la probabilité exacte soit très inférieure au majorant. Vraie.

- **Proposition 3.** C'est le même calcul : pour $n=15\,624$, le majorant universel $\dfrac{1}{4n\varepsilon^2}$ vaut environ $0{,}01000064$, strictement supérieur à $0{,}01$. Vraie.

- **Proposition 4.** C'est l'énoncé de la loi faible des grands nombres : pour $\varepsilon>0$ fixé, $\lim_{n\to+\infty}P(|F_n-p|\geqslant\varepsilon)=0$. Elle se démontre à partir de l'inégalité précédente, dont le membre de droite $\dfrac{p(1-p)}{n\varepsilon^2}$ tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.

- **Proposition 5.** L'inégalité de concentration fournit une majoration, jamais une valeur exacte en général. Pour $p=\dfrac12$, $n=2\,500$ et $\varepsilon=0{,}04$, la valeur exacte de $P(|F_n-p|\geqslant\varepsilon)$ est bien inférieure au majorant $\dfrac{1}{4n\varepsilon^2}$ (elle vaut environ $6{,}8\times 10^{-5}$). Fausse.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Loi des grands nombres", "Majoration universelle", "Probabilité exacte"],
        },
      ],
    },
  ],
};

export default exam;
