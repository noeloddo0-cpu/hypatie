import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites numériques n°4.
 * Trois exercices : suite explicite du second degré et réinvestissement du
 * chapitre « Second degré » (6 pts) ; suite géométrique définie par deux termes
 * et somme de termes (6 pts) ; problème long du nombre de places d'un
 * amphithéâtre, seuil et plafonnement (8 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-1re-suites-4",
  levelId: "premiere",
  chapterId: "1re-suites",
  title: "Devoir type LLG / Henry-IV — Suites numériques (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse en trois exercices et treize questions, type grands lycées (LLG, Henry-IV) : suite explicite du second degré et réinvestissement du chapitre Second degré (signe, forme canonique, maximum), suite géométrique définie par deux termes et somme de termes, problème long d'un amphithéâtre (suite arithmétique, seuil et plafonnement). Calculatrice autorisée. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites numériques",
    "Second degré",
    "Suites arithmétiques",
    "Suites géométriques",
    "Modélisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Une suite explicite du second degré
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Une suite explicite du second degré",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n = -n^2 + 12n - 20.$$
On étudie les termes de cette suite en réinvestissant les outils du chapitre sur le second degré : équation du second degré, forme canonique, signe d'un trinôme et maximum.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $-x^2 + 12x - 20 = 0$, puis donner la somme des entiers naturels $n$ tels que $u_n = 0$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`Considérons le trinôme $-x^2 + 12x - 20$, dont les coefficients sont $a = -1$, $b = 12$ et $c = -20$. Son discriminant vaut
$$\Delta = b^2 - 4ac = 12^2 - 4 \times (-1) \times (-20) = 144 - 80 = 64 = 8^2 > 0.$$
L'équation admet donc deux racines réelles distinctes :
$$x_1 = \dfrac{-b - \sqrt{\Delta}}{2a} = \dfrac{-12 - 8}{-2} = \dfrac{-20}{-2} = 10, \qquad x_2 = \dfrac{-b + \sqrt{\Delta}}{2a} = \dfrac{-12 + 8}{-2} = \dfrac{-4}{-2} = 2.$$
L'ensemble des solutions dans $\mathbb{R}$ est donc $\{2\,;\,10\}$. On peut aussi factoriser :
$$-x^2 + 12x - 20 = -(x - 2)(x - 10).$$
Les entiers naturels $n$ tels que $u_n = 0$ sont donc $n = 2$ et $n = 10$, et leur somme vaut
$$2 + 10 = 12.$$
La valeur demandée est $12$.`,
          skills: ["Second degré", "Discriminant", "Factorisation", "Suites numériques"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x$, $-x^2 + 12x - 20 = 16 - (x - 6)^2$. En déduire la valeur du maximum de la suite $(u_n)$ ainsi que le rang $n$ où il est atteint. Donner la valeur de ce maximum.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.5,
          solution: r`Développons le membre de droite :
$$16 - (x - 6)^2 = 16 - (x^2 - 12x + 36) = 16 - x^2 + 12x - 36 = -x^2 + 12x - 20.$$
On retrouve bien l'expression de $u_n$ avec $x = n$. Ainsi, pour tout entier naturel $n$,
$$u_n = 16 - (n - 6)^2.$$
Or, pour tout réel $n$, $(n - 6)^2 \geqslant 0$, donc $u_n = 16 - (n - 6)^2 \leqslant 16$, avec égalité si et seulement si $(n - 6)^2 = 0$, c'est-à-dire $n = 6$. Comme $6$ est un entier naturel, le maximum de la suite est bien atteint.
Le maximum de $(u_n)$ vaut donc
$$u_6 = -6^2 + 12 \times 6 - 20 = -36 + 72 - 20 = 16,$$
et il est atteint pour $n = 6$. La valeur demandée est $16$.`,
          skills: ["Forme canonique", "Maximum", "Second degré", "Suites numériques"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien existe-t-il d'entiers naturels $n$ tels que $u_n > 0$ ?`,
          options: [
            r`$5$`,
            r`$6$`,
            r`$7$`,
            r`$8$`,
            r`$9$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`D'après la question 1, le trinôme $u_n = -(n - 2)(n - 10)$ admet deux racines $2$ et $10$, et son coefficient dominant est $-1 < 0$. Le trinôme est donc positif entre ses racines, c'est-à-dire pour
$$2 < n < 10.$$
Les entiers naturels vérifiant cette condition sont
$$n \in \{3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}.$$
Il y en a $9 - 3 + 1 = 7$. On peut aussi raisonner avec la forme canonique : $u_n = 16 - (n - 6)^2 > 0 \iff (n - 6)^2 < 16 \iff -4 < n - 6 < 4 \iff 2 < n < 10$, ce qui redonne le même ensemble.
Le nombre demandé est donc $7$ : la bonne réponse est la troisième proposition.`,
          skills: ["Signe d'un trinôme", "Inéquation", "Second degré", "Suites numériques"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la somme $T = \sum u_n$ de tous les termes de la suite $(u_n)$ tels que $u_n > 0$. Donner la valeur exacte de $T$.`,
          answer: { type: "numeric", value: 84, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 3, les termes strictement positifs de la suite sont $u_3, u_4, \ldots, u_9$. Calculons-les à l'aide de la forme canonique $u_n = 16 - (n - 6)^2$ :
$$u_3 = 16 - 9 = 7, \quad u_4 = 16 - 4 = 12, \quad u_5 = 16 - 1 = 15, \quad u_6 = 16 - 0 = 16,$$
$$u_7 = 16 - 1 = 15, \quad u_8 = 16 - 4 = 12, \quad u_9 = 16 - 9 = 7.$$
La somme demandée vaut donc
$$T = 7 + 12 + 15 + 16 + 15 + 12 + 7 = 84.$$
On pouvait aussi calculer cette somme directement à partir de l'expression $u_n = -n^2 + 12n - 20$ en utilisant la symétrie des termes par rapport à $n = 6$ : $u_{6-k} = u_{6+k}$, donc
$$T = 16 + 2(7 + 12 + 15) = 16 + 2 \times 34 = 84.$$
La valeur exacte demandée est $T = 84$.`,
          skills: ["Somme de termes", "Symétrie", "Second degré", "Suites numériques"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Suite géométrique définie par deux termes
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite géométrique et somme de termes",
      statement: r`$(u_n)$ est une suite géométrique dont tous les termes sont strictement positifs. On sait que
$$u_1 = 6 \qquad \text{et} \qquad u_3 = 54.$$
Pour tout entier naturel $N \geqslant 1$, on note $T_N = u_0 + u_1 + \cdots + u_{N-1}$ la somme des $N$ premiers termes de la suite.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Déterminer la raison $q$ de la suite $(u_n)$ (on justifiera que $q > 0$), puis calculer $u_0$. Donner la valeur de $q$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`Soit $q$ la raison de la suite géométrique $(u_n)$. Pour tout entier naturel $n$, $u_n = u_0 q^n$, donc
$$u_3 = u_1 \times q^{3 - 1} = u_1 q^2.$$
En remplaçant par les valeurs connues :
$$54 = 6q^2 \iff q^2 = 9 \iff q = 3 \ \text{ou}\ q = -3.$$
Comme tous les termes de la suite sont strictement positifs, la raison est strictement positive : en effet, $u_2 = u_1 q = 6q > 0$ impose $q > 0$. On a donc $q = 3$.
Enfin, $u_1 = u_0 q$, donc
$$u_0 = \dfrac{u_1}{q} = \dfrac{6}{3} = 2.$$
La raison demandée est $q = 3$ (et $u_0 = 2$). Vérification : $u_3 = 2 \times 3^3 = 54$.`,
          skills: ["Suite géométrique", "Raison", "Racine carrée"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Donner l'expression de $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "2*3^n", variable: "n" },
          points: 1.5,
          solution: r`La suite $(u_n)$ est géométrique de premier terme $u_0 = 2$ et de raison $q = 3$. Pour tout entier naturel $n$,
$$u_n = u_0 \times q^n = 2 \times 3^n.$$
L'expression demandée est donc $2 \times 3^n$.
Vérification : $u_0 = 2 \times 3^0 = 2$, $u_1 = 2 \times 3 = 6$ et $u_3 = 2 \times 27 = 54$, ce qui correspond bien aux données.`,
          skills: ["Terme général", "Suite géométrique", "Puissances"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Calculer $T_6 = u_0 + u_1 + u_2 + u_3 + u_4 + u_5$. Donner la valeur exacte de $T_6$.`,
          answer: { type: "numeric", value: 728, tolerance: 0 },
          points: 1.5,
          solution: r`La somme $T_6 = u_0 + u_1 + \cdots + u_5$ comporte $6$ termes consécutifs de la suite géométrique de premier terme $u_0 = 2$ et de raison $q = 3 \neq 1$. D'après la formule de la somme des termes d'une suite géométrique,
$$T_6 = u_0 \times \dfrac{1 - q^6}{1 - q} = 2 \times \dfrac{1 - 3^6}{1 - 3} = 2 \times \dfrac{1 - 729}{-2} = 729 - 1 = 728.$$
Vérifions en calculant les termes : $u_0 = 2$, $u_1 = 6$, $u_2 = 18$, $u_3 = 54$, $u_4 = 162$ et $u_5 = 486$. Leur somme vaut
$$2 + 6 + 18 + 54 + 162 + 486 = 728.$$
La valeur exacte demandée est $T_6 = 728$.`,
          skills: ["Somme de termes", "Suite géométrique", "Puissances"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Déterminer le plus petit entier $N \geqslant 1$ tel que $T_N > 10\,000$. Donner la valeur de $N$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 2,
          solution: r`Pour tout entier $N \geqslant 1$, la somme des $N$ premiers termes vaut
$$T_N = u_0 \times \dfrac{1 - q^N}{1 - q} = 2 \times \dfrac{1 - 3^N}{1 - 3} = 2 \times \dfrac{3^N - 1}{2} = 3^N - 1.$$
L'inégalité $T_N > 10\,000$ équivaut donc à
$$3^N - 1 > 10\,000 \iff 3^N > 10\,001.$$
La suite $(3^N)$ est strictement croissante. Calculons les puissances de $3$ utiles :
$$3^8 = 6\,561 < 10\,001 \qquad \text{et} \qquad 3^9 = 19\,683 > 10\,001.$$
Ainsi $T_8 = 3^8 - 1 = 6\,560 < 10\,000$ et $T_9 = 3^9 - 1 = 19\,682 > 10\,000$, et pour tout $N \geqslant 9$, $T_N \geqslant T_9 > 10\,000$.
Le plus petit entier $N \geqslant 1$ tel que $T_N > 10\,000$ est donc $N = 9$.`,
          skills: ["Somme de termes", "Inéquation", "Puissances", "Seuil"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Le nombre de places d'un amphithéâtre
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Le nombre de places d'un amphithéâtre",
      statement: r`Un amphithéâtre comporte des rangées numérotées par les entiers naturels $n = 0, 1, 2, \ldots$ La rangée numéro $0$ comporte $24$ places, et chaque rangée comporte $2$ places de plus que la rangée précédente. On note $u_n$ le nombre de places de la rangée numéro $n$, et $S_N = u_0 + u_1 + \cdots + u_{N-1}$ le nombre total de places des $N$ premières rangées, pour $N \geqslant 1$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Justifier que $(u_n)$ est une suite arithmétique dont on précisera le premier terme et la raison, puis donner l'expression de $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "24+2*n", variable: "n" },
          points: 1,
          solution: r`Chaque rangée comporte $2$ places de plus que la précédente, donc pour tout entier naturel $n$,
$$u_{n+1} = u_n + 2.$$
La suite $(u_n)$ est donc une suite arithmétique de premier terme $u_0 = 24$ et de raison $r = 2$. Son terme général est, pour tout entier naturel $n$,
$$u_n = u_0 + nr = 24 + 2n.$$
L'expression demandée est donc $24 + 2n$.
Vérification : $u_0 = 24$, $u_1 = 26$, $u_2 = 28$, ce qui correspond à des rangées de $24$, $26$ puis $28$ places.`,
          skills: ["Suite arithmétique", "Terme général", "Modélisation"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Calculer le nombre total de places des $10$ premières rangées, c'est-à-dire $S_{10} = u_0 + u_1 + \cdots + u_9$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 330, tolerance: 0 },
          points: 1.5,
          solution: r`Les $10$ premières rangées correspondent aux indices $n = 0, 1, \ldots, 9$. Leurs nombres de places forment $10$ termes consécutifs de la suite arithmétique de premier terme $u_0 = 24$ et de raison $2$. Le dernier terme vaut
$$u_9 = 24 + 2 \times 9 = 42.$$
La somme de $10$ termes consécutifs d'une suite arithmétique est
$$S_{10} = 10 \times \dfrac{\text{premier terme} + \text{dernier terme}}{2} = 10 \times \dfrac{u_0 + u_9}{2} = 10 \times \dfrac{24 + 42}{2} = 10 \times 33 = 330.$$
L'amphithéâtre comporte donc $330$ places sur ses $10$ premières rangées.`,
          skills: ["Somme de termes", "Suite arithmétique", "Modélisation"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`L'amphithéâtre complet comporte $30$ rangées, numérotées de $0$ à $29$. Calculer le nombre total de places $S_{30}$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 1590, tolerance: 0 },
          points: 1.5,
          solution: r`La dernière rangée est la rangée numéro $29$, qui comporte
$$u_{29} = 24 + 2 \times 29 = 24 + 58 = 82 \text{ places}.$$
Le nombre total de places des $30$ rangées vaut donc
$$S_{30} = 30 \times \dfrac{u_0 + u_{29}}{2} = 30 \times \dfrac{24 + 82}{2} = 30 \times \dfrac{106}{2} = 30 \times 53 = 1\,590.$$
On peut aussi retrouver ce résultat avec la formule $S_N = N \times u_0 + r \times \dfrac{N(N-1)}{2}$ :
$$S_{30} = 30 \times 24 + 2 \times \dfrac{30 \times 29}{2} = 720 + 870 = 1\,590.$$
L'amphithéâtre comporte donc $1\,590$ places.`,
          skills: ["Somme de termes", "Suite arithmétique", "Calcul exact"],
        },
        {
          id: "12",
          label: "4.",
          prompt: r`On souhaite construire un nouvel amphithéâtre dont la première rangée comporte encore $24$ places et dont chaque rangée comporte toujours $2$ places de plus que la précédente, mais assez grand pour contenir au moins $2\,000$ places. Déterminer le nombre minimal $N$ de rangées nécessaires. Donner la valeur de $N$.`,
          answer: { type: "numeric", value: 35, tolerance: 0 },
          points: 2,
          solution: r`Commençons par exprimer $S_N$ en fonction de $N$. Les $N$ premiers termes $u_0, \ldots, u_{N-1}$ ont pour premier terme $u_0 = 24$ et pour dernier terme $u_{N-1} = 24 + 2(N - 1) = 22 + 2N$. Donc
$$S_N = N \times \dfrac{24 + (22 + 2N)}{2} = N \times \dfrac{46 + 2N}{2} = N(N + 23).$$
Il faut trouver le plus petit entier $N \geqslant 1$ tel que
$$N(N + 23) \geqslant 2\,000,$$
c'est-à-dire $N^2 + 23N - 2\,000 \geqslant 0$. Le trinôme $N^2 + 23N - 2\,000$ a pour discriminant
$$\Delta = 23^2 - 4 \times 1 \times (-2\,000) = 529 + 8\,000 = 8\,529.$$
Comme $\sqrt{8\,529} \approx 92{,}35$, ses racines sont
$$N_1 = \dfrac{-23 - \sqrt{8\,529}}{2} < 0 \qquad \text{et} \qquad N_2 = \dfrac{-23 + \sqrt{8\,529}}{2} \approx \dfrac{69{,}35}{2} \approx 34{,}68.$$
Le trinôme est positif à l'extérieur de ses racines, donc pour $N \geqslant 34{,}68$ (en se restreignant aux entiers $N \geqslant 1$). Le plus petit entier convenant est donc $N = 35$.
Vérifions directement :
$$S_{34} = 34 \times (34 + 23) = 34 \times 57 = 1\,938 < 2\,000, \qquad S_{35} = 35 \times (35 + 23) = 35 \times 58 = 2\,030 \geqslant 2\,000.$$
Il faut donc au moins $N = 35$ rangées pour dépasser $2\,000$ places.`,
          skills: ["Second degré", "Inéquation", "Somme de termes", "Seuil", "Modélisation"],
        },
        {
          id: "13",
          label: "5.",
          prompt: r`Pour des raisons de sécurité, la commission impose que chaque rangée ne dépasse pas $60$ places : dans un amphithéâtre de $30$ rangées conformes au modèle précédent, toute rangée qui compterait plus de $60$ places est donc ramenée à $60$ places. Calculer le nombre total de places de cet amphithéâtre ainsi modifié. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 1458, tolerance: 0 },
          points: 2,
          solution: r`Déterminons tout d'abord à partir de quelle rangée le plafond de $60$ places est dépassé. Pour tout entier naturel $n$,
$$u_n = 24 + 2n \leqslant 60 \iff 2n \leqslant 36 \iff n \leqslant 18.$$
Ainsi, les rangées numérotées de $0$ à $18$ (soit $19$ rangées) comptent au plus $60$ places, avec $u_{18} = 24 + 36 = 60$. Les rangées numérotées de $19$ à $29$ (soit $29 - 19 + 1 = 11$ rangées) dépassent $60$ places et sont ramenées à $60$ places chacune.

- Places des rangées $0$ à $18$ :
$$S_{19} = 19 \times \dfrac{u_0 + u_{18}}{2} = 19 \times \dfrac{24 + 60}{2} = 19 \times 42 = 798.$$
- Places des rangées $19$ à $29$, plafonnées :
$$11 \times 60 = 660.$$

Le nombre total de places de l'amphithéâtre modifié est donc
$$798 + 660 = 1\,458.$$
À titre de comparaison, l'amphithéâtre sans plafond comptait $1\,590$ places : la commission fait ainsi supprimer $1\,590 - 1\,458 = 132$ places.`,
          skills: ["Suite arithmétique", "Somme de termes", "Plafonnement", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
