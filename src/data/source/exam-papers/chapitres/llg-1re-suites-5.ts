import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites numériques n°5.
 * Quatre exercices : suite récurrente affine avec terme en n (5 pts) ; sommes
 * télescopiques et majoration (5 pts) ; suite de Fibonacci et rapports
 * consécutifs (5 pts) ; suite d'itération u_{n+1} = u_n/2 + 1/u_n, minoration
 * et monotonie (5 pts). Quinze questions, dont une « pour aller plus loin ».
 */
const exam: Exam = {
  id: "llg-1re-suites-5",
  levelId: "premiere",
  chapterId: "1re-suites",
  title: "Devoir type LLG / Henry-IV — Suites numériques (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi en quatre exercices et quinze questions, type grands lycées (LLG, Henry-IV) : suite récurrente affine avec terme linéaire, sommes télescopiques et majoration, suite de Fibonacci et rapports consécutifs, suite d'itération et minoration par √2. Questions exigeantes, dont une « pour aller plus loin ». Calculatrice autorisée. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites numériques",
    "Sommes télescopiques",
    "Majoration",
    "Défi",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Suite récurrente affine avec terme linéaire
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Une récurrence affine avec terme linéaire",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = 2u_n + 3n + 1.$$
On cherche une expression explicite de $u_n$ en fonction de $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$, $u_2$ et $u_3$. Donner la valeur de $u_3$.`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1,
          solution: r`Appliquons la relation de récurrence pour $n = 0$, puis $n = 1$, puis $n = 2$ :
$$u_1 = 2u_0 + 3 \times 0 + 1 = 2 \times 1 + 1 = 3,$$
$$u_2 = 2u_1 + 3 \times 1 + 1 = 2 \times 3 + 3 + 1 = 10,$$
$$u_3 = 2u_2 + 3 \times 2 + 1 = 2 \times 10 + 6 + 1 = 27.$$
On obtient donc $u_1 = 3$, $u_2 = 10$ et $u_3 = 27$. La valeur demandée est $u_3 = 27$.`,
          skills: ["Suite récurrente", "Calcul de termes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n = u_n + 3n + 4$ pour tout entier naturel $n$. Montrer que $(v_n)$ est une suite géométrique dont on précisera le premier terme et la raison, puis donner l'expression de $v_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "5*2^n", variable: "n" },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$, on utilise la définition de $(u_n)$ et celle de $(v_n)$ :
$$v_{n+1} = u_{n+1} + 3(n + 1) + 4 = (2u_n + 3n + 1) + 3n + 3 + 4 = 2u_n + 6n + 8.$$
Or $v_n = u_n + 3n + 4$, donc $2v_n = 2u_n + 6n + 8$. Ainsi,
$$v_{n+1} = 2v_n.$$
La suite $(v_n)$ est donc une suite géométrique de raison $q = 2$. Son premier terme vaut
$$v_0 = u_0 + 3 \times 0 + 4 = 1 + 4 = 5.$$
On en déduit, pour tout entier naturel $n$,
$$v_n = v_0 \times q^n = 5 \times 2^n.$$
L'expression demandée est donc $v_n = 5 \times 2^n$.
Vérification : $v_1 = u_1 + 3 + 4 = 3 + 7 = 10 = 5 \times 2$ et $v_2 = u_2 + 6 + 4 = 10 + 10 = 20 = 5 \times 2^2$.`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Terme général"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déduire de la question précédente l'expression de $u_n$ en fonction de $n$ pour tout entier naturel $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "5*2^n-3*n-4", variable: "n" },
          points: 1.5,
          solution: r`Par définition de $(v_n)$, on a $u_n = v_n - 3n - 4$. D'après la question précédente, $v_n = 5 \times 2^n$. Donc, pour tout entier naturel $n$,
$$u_n = 5 \times 2^n - 3n - 4.$$
L'expression demandée est donc $5 \times 2^n - 3n - 4$.
Vérification pour les premières valeurs de $n$ :
- $n = 0$ : $u_0 = 5 \times 1 - 0 - 4 = 1$ ;
- $n = 1$ : $u_1 = 5 \times 2 - 3 - 4 = 3$ ;
- $n = 2$ : $u_2 = 5 \times 4 - 6 - 4 = 10$ ;
- $n = 3$ : $u_3 = 5 \times 8 - 9 - 4 = 27$.
On retrouve bien les valeurs de la question 1.`,
          skills: ["Terme général", "Suite géométrique", "Calcul littéral"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes concernant la suite $(u_n)$ étudiée dans cet exercice, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_n > 3n + 4$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`La suite $(u_n)$ est majorée.`,
            r`$u_4 = 64$.`,
            r`Il existe un entier naturel $n$ tel que $u_n < 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1,
          solution: r`En admettant le résultat de la question 3, on a $u_n = 5 \times 2^n - 3n - 4$ pour tout $n \in \mathbb{N}$.

- Affirmation 1 : pour tout $n$, $2^n > 0$, donc $u_n - (3n + 4) = 5 \times 2^n > 0$, c'est-à-dire $u_n > 3n + 4$. Vraie.
- Affirmation 2 : calculons la différence de deux termes consécutifs :
$$u_{n+1} - u_n = \left(5 \times 2^{n+1} - 3(n+1) - 4\right) - \left(5 \times 2^n - 3n - 4\right) = 5 \times 2^n - 3.$$
Pour tout $n \geqslant 0$, $2^n \geqslant 1$, donc $5 \times 2^n - 3 \geqslant 5 - 3 = 2 > 0$. La suite $(u_n)$ est strictement croissante. Vraie.
- Affirmation 3 : une suite strictement croissante n'est pas majorée (sinon elle serait convergente vers sa borne supérieure, ce qui contredirait la croissance stricte ; plus concrètement, $u_n \geqslant u_0 + 2n$ d'après l'inégalité précédente, donc $(u_n)$ tend vers $+\infty$). Fausse.
- Affirmation 4 : $u_4 = 5 \times 2^4 - 3 \times 4 - 4 = 5 \times 16 - 12 - 4 = 80 - 16 = 64$. Vraie.
- Affirmation 5 : pour tout $n$, $u_n = 5 \times 2^n - 3n - 4$ ; comme $2^n \geqslant n + 1$ pour tout $n \in \mathbb{N}$ (on le vérifie pour les petites valeurs et on l'admet), on a $u_n \geqslant 5(n + 1) - 3n - 4 = 2n + 1 > 0$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Sens de variation", "Majoration", "Calcul de termes", "Suite géométrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Sommes télescopiques et majoration
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Sommes télescopiques et majoration",
      statement: r`Pour tout entier $n \geqslant 1$, on pose
$$S_n = \sum_{k=1}^{n} \dfrac{1}{k(k+1)} = \dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \cdots + \dfrac{1}{n(n+1)}.$$
L'objectif est ici de calculer $S_n$ exactement, d'étudier la suite $(S_n)$ et de généraliser la méthode.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Vérifier que, pour tout entier $k \geqslant 1$, $\dfrac{1}{k(k+1)} = \dfrac{1}{k} - \dfrac{1}{k+1}$. En déduire la valeur exacte de $S_5$.`,
          answer: { type: "numeric", value: 5 / 6 },
          points: 1,
          solution: r`Pour tout entier $k \geqslant 1$, réduisons le membre de droite au même dénominateur $k(k+1)$ :
$$\dfrac{1}{k} - \dfrac{1}{k+1} = \dfrac{k+1}{k(k+1)} - \dfrac{k}{k(k+1)} = \dfrac{(k+1) - k}{k(k+1)} = \dfrac{1}{k(k+1)}.$$
L'égalité est donc établie. En l'appliquant pour $k = 1, 2, 3, 4, 5$, on obtient
$$S_5 = \left(\dfrac{1}{1} - \dfrac{1}{2}\right) + \left(\dfrac{1}{2} - \dfrac{1}{3}\right) + \left(\dfrac{1}{3} - \dfrac{1}{4}\right) + \left(\dfrac{1}{4} - \dfrac{1}{5}\right) + \left(\dfrac{1}{5} - \dfrac{1}{6}\right).$$
Les termes intermédiaires s'annulent deux à deux (télescopage) :
$$S_5 = 1 - \dfrac{1}{6} = \dfrac{5}{6}.$$
La valeur exacte demandée est donc $S_5 = \dfrac{5}{6}$.`,
          skills: ["Sommes télescopiques", "Somme de termes", "Calcul fractionnaire"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 1$, $S_n = 1 - \dfrac{1}{n+1}$. Donner l'expression de $S_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "1-1/(n+1)", variable: "n" },
          points: 1.5,
          solution: r`En utilisant l'égalité de la question précédente pour chaque terme de la somme, on obtient pour tout entier $n \geqslant 1$ :
$$S_n = \sum_{k=1}^{n}\left(\dfrac{1}{k} - \dfrac{1}{k+1}\right) = \left(1 - \dfrac{1}{2}\right) + \left(\dfrac{1}{2} - \dfrac{1}{3}\right) + \cdots + \left(\dfrac{1}{n} - \dfrac{1}{n+1}\right).$$
Cette somme est télescopique : chaque terme $\dfrac{1}{k}$ pour $2 \leqslant k \leqslant n$ apparaît une fois avec le signe $+$ (dans le terme d'indice $k$) et une fois avec le signe $-$ (dans le terme d'indice $k - 1$), donc ces termes s'annulent deux à deux. Il ne reste que le premier terme et le dernier terme :
$$S_n = 1 - \dfrac{1}{n+1}.$$
L'expression demandée est donc $1 - \dfrac{1}{n+1}$.
Vérification : pour $n = 5$, $S_5 = 1 - \dfrac{1}{6} = \dfrac{5}{6}$, ce qui est bien le résultat de la question 1.`,
          skills: ["Sommes télescopiques", "Somme de termes", "Calcul littéral"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes concernant la suite $(S_n)$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n \geqslant 1$, $S_n < 1$.`,
            r`La suite $(S_n)$ est strictement croissante.`,
            r`La suite $(S_n)$ est arithmétique.`,
            r`Pour tout entier $n \geqslant 1$, $S_n \geqslant 1$.`,
            r`Pour tout entier $n \geqslant 1$, $S_n = 1 - \dfrac{1}{n+1}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`En admettant le résultat de la question 2, on a $S_n = 1 - \dfrac{1}{n+1}$ pour tout entier $n \geqslant 1$.

- Affirmations 1 et 4 : pour tout $n \geqslant 1$, $\dfrac{1}{n+1} > 0$, donc $S_n = 1 - \dfrac{1}{n+1} < 1$. L'affirmation 1 est vraie et l'affirmation 4 est fausse.
- Affirmation 2 : pour tout $n \geqslant 1$,
$$S_{n+1} - S_n = \dfrac{1}{(n+1)(n+2)} > 0,$$
donc la suite $(S_n)$ est strictement croissante. L'affirmation 2 est vraie.
- Affirmation 3 : $S_1 = \dfrac{1}{2}$, $S_2 = \dfrac{2}{3}$ et $S_3 = \dfrac{3}{4}$. Les différences $S_2 - S_1 = \dfrac{1}{6}$ et $S_3 - S_2 = \dfrac{1}{12}$ ne sont pas égales, donc la suite n'est pas arithmétique. L'affirmation 3 est fausse.
- Affirmation 5 : c'est le résultat de la question 2. Vraie.

Les affirmations vraies sont donc les affirmations 1, 2 et 5. La suite $(S_n)$ est ainsi croissante et majorée par $1$ : on conjecture que $S_n$ se rapproche de $1$ lorsque $n$ devient grand.`,
          skills: ["Majoration", "Sens de variation", "Somme de termes", "Conjecture de limite"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Pour tout entier $n \geqslant 1$, on pose
$$T_n = \sum_{k=1}^{n} \dfrac{1}{k(k+2)} = \dfrac{1}{1 \times 3} + \dfrac{1}{2 \times 4} + \cdots + \dfrac{1}{n(n+2)}.$$
Montrer que, pour tout entier $k \geqslant 1$, $\dfrac{1}{k(k+2)} = \dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k+2}\right)$, en déduire une expression de $T_n$, puis calculer $T_{10}$ (valeur exacte ou arrondie à $10^{-3}$ près).`,
          answer: { type: "numeric", value: 175 / 264, tolerance: 0.001 },
          points: 1,
          solution: r`Pour tout entier $k \geqslant 1$,
$$\dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k+2}\right) = \dfrac{1}{2} \times \dfrac{(k+2) - k}{k(k+2)} = \dfrac{1}{2} \times \dfrac{2}{k(k+2)} = \dfrac{1}{k(k+2)}.$$
En sommant pour $k = 1, 2, \ldots, n$, la somme est cette fois « à décalage $2$ » : les termes se simplifient deux par deux en laissant les deux premiers termes positifs et les deux derniers négatifs :
$$T_n = \dfrac{1}{2}\left(1 + \dfrac{1}{2} - \dfrac{1}{n+1} - \dfrac{1}{n+2}\right) = \dfrac{3}{4} - \dfrac{1}{2(n+1)} - \dfrac{1}{2(n+2)}.$$
On vérifie par exemple pour $n = 1$ : $\dfrac{3}{4} - \dfrac{1}{4} - \dfrac{1}{6} = \dfrac{9 - 3 - 2}{12} = \dfrac{4}{12} = \dfrac{1}{3}$, ce qui est bien $\dfrac{1}{1 \times 3}$.

Pour $n = 10$,
$$T_{10} = \dfrac{3}{4} - \dfrac{1}{2 \times 11} - \dfrac{1}{2 \times 12} = \dfrac{3}{4} - \dfrac{1}{22} - \dfrac{1}{24}.$$
Réduisons au dénominateur commun $264$ :
$$T_{10} = \dfrac{3 \times 66}{264} - \dfrac{12}{264} - \dfrac{11}{264} = \dfrac{198 - 12 - 11}{264} = \dfrac{175}{264}.$$
Or $\dfrac{175}{264} \approx 0,662879$, soit environ $0,663$ à $10^{-3}$ près. La valeur exacte est donc $T_{10} = \dfrac{175}{264}$ (et l'on conjecture que $T_n$ se rapproche de $\dfrac{3}{4}$ lorsque $n$ devient grand).`,
          skills: ["Sommes télescopiques", "Somme de termes", "Majoration", "Calcul fractionnaire"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Suite de Fibonacci et rapports consécutifs
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Suite de Fibonacci et rapports consécutifs",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par
$$u_0 = 1, \qquad u_1 = 1, \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+2} = u_{n+1} + u_n.$$
Pour tout entier $n \geqslant 1$, on pose
$$q_n = \dfrac{u_{n+1}}{u_n}.$$
On étudie les termes de la suite $(u_n)$, puis les rapports $q_n$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Calculer les termes $u_2, u_3, \ldots, u_7$ et donner la valeur de $u_7$.`,
          answer: { type: "numeric", value: 21, tolerance: 0 },
          points: 1.5,
          solution: r`La relation $u_{n+2} = u_{n+1} + u_n$ permet de calculer chaque terme comme la somme des deux précédents. Partant de $u_0 = 1$ et $u_1 = 1$ :
$$u_2 = u_1 + u_0 = 1 + 1 = 2,$$
$$u_3 = u_2 + u_1 = 2 + 1 = 3,$$
$$u_4 = u_3 + u_2 = 3 + 2 = 5,$$
$$u_5 = u_4 + u_3 = 5 + 3 = 8,$$
$$u_6 = u_5 + u_4 = 8 + 5 = 13,$$
$$u_7 = u_6 + u_5 = 13 + 8 = 21.$$
Les premiers termes sont donc $1, 1, 2, 3, 5, 8, 13, 21, \ldots$ et la valeur demandée est $u_7 = 21$.`,
          skills: ["Suite récurrente", "Calcul de termes"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 1$, $q_{n+1} = 1 + \dfrac{1}{q_n}$. Donner l'expression de $q_{n+1}$ en fonction de $q_n$ (on utilisera la lettre $q$ comme variable).`,
          answer: { type: "expression", expected: "1+1/q", variable: "q" },
          points: 1.5,
          solution: r`Soit $n \geqslant 1$. Les termes $u_n$ et $u_{n+1}$ sont strictement positifs (les premiers termes le sont et la relation de récurrence ne fait que les additionner), donc $q_n = \dfrac{u_{n+1}}{u_n}$ est bien défini et non nul. Par définition,
$$q_{n+1} = \dfrac{u_{n+2}}{u_{n+1}}.$$
Or la relation de récurrence donne $u_{n+2} = u_{n+1} + u_n$, donc
$$q_{n+1} = \dfrac{u_{n+1} + u_n}{u_{n+1}} = \dfrac{u_{n+1}}{u_{n+1}} + \dfrac{u_n}{u_{n+1}} = 1 + \dfrac{1}{\dfrac{u_{n+1}}{u_n}} = 1 + \dfrac{1}{q_n}.$$
L'expression demandée en fonction de $q$ est donc $1 + \dfrac{1}{q}$, soit $1+1/q$.
Vérification : $q_1 = \dfrac{u_2}{u_1} = 2$ et $q_2 = \dfrac{u_3}{u_2} = \dfrac{3}{2} = 1,5$ ; or $1 + \dfrac{1}{q_1} = 1 + \dfrac{1}{2} = \dfrac{3}{2}$.`,
          skills: ["Suite récurrente", "Rapport", "Calcul littéral"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Calculer $q_{10} = \dfrac{u_{11}}{u_{10}}$. Donner la valeur exacte sous forme de fraction irréductible (une valeur approchée à $10^{-4}$ près est également acceptée).`,
          answer: { type: "numeric", value: 144 / 89 },
          points: 2,
          solution: r`Poursuivons le calcul des termes de la suite au-delà de $u_7 = 21$ :
$$u_8 = u_7 + u_6 = 21 + 13 = 34,$$
$$u_9 = u_8 + u_7 = 34 + 21 = 55,$$
$$u_{10} = u_9 + u_8 = 55 + 34 = 89,$$
$$u_{11} = u_{10} + u_9 = 89 + 55 = 144.$$
Ainsi,
$$q_{10} = \dfrac{u_{11}}{u_{10}} = \dfrac{144}{89}.$$
La fraction est irréductible car $89$ est un nombre premier qui ne divise pas $144$ (ou : $144 = 89 + 55$, et $\mathrm{PGCD}(144, 89) = \mathrm{PGCD}(89, 55) = \mathrm{PGCD}(55, 34) = \mathrm{PGCD}(34, 21) = \mathrm{PGCD}(21, 13) = \mathrm{PGCD}(13, 8) = \mathrm{PGCD}(8, 5) = \mathrm{PGCD}(5, 3) = \mathrm{PGCD}(3, 2) = \mathrm{PGCD}(2, 1) = 1$).
Numériquement, $q_{10} = \dfrac{144}{89} \approx 1,61798$. On peut aussi vérifier la formule de la question 2 : $q_9 = \dfrac{89}{55}$, donc $q_{10} = 1 + \dfrac{55}{89} = \dfrac{89 + 55}{89} = \dfrac{144}{89}$.
La valeur exacte demandée est donc $q_{10} = \dfrac{144}{89}$.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions irréductibles", "Rapport"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Une suite d'itération
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Une suite d'itération",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par
$$u_0 = 2 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1} = \dfrac{u_n}{2} + \dfrac{1}{u_n}.$$
On s'intéresse au comportement de cette suite : positivité, minoration, sens de variation et encadrement.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 17 / 12 },
          points: 1,
          solution: r`Pour $n = 0$, comme $u_0 = 2 \neq 0$,
$$u_1 = \dfrac{u_0}{2} + \dfrac{1}{u_0} = \dfrac{2}{2} + \dfrac{1}{2} = 1 + \dfrac{1}{2} = \dfrac{3}{2}.$$
Pour $n = 1$, comme $u_1 = \dfrac{3}{2} \neq 0$,
$$u_2 = \dfrac{u_1}{2} + \dfrac{1}{u_1} = \dfrac{3}{4} + \dfrac{2}{3} = \dfrac{9}{12} + \dfrac{8}{12} = \dfrac{17}{12}.$$
La fraction $\dfrac{17}{12}$ est irréductible car $17$ est premier et ne divise pas $12$. La valeur exacte demandée est donc $u_2 = \dfrac{17}{12} \approx 1,4167$.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Pour la suite $(u_n)$ étudiée dans cet exercice, parmi les quatre propositions suivantes, laquelle est vraie ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_n \geqslant \sqrt{2}$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`Pour tout entier naturel $n$, $u_n \geqslant 2$.`,
            r`La suite $(u_n)$ n'est pas minorée.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Commençons par remarquer que $u_n > 0$ pour tout $n \in \mathbb{N}$. C'est vrai au rang $0$ ($u_0 = 2 > 0$), et si $u_n > 0$, alors $\dfrac{u_n}{2} > 0$ et $\dfrac{1}{u_n} > 0$, donc $u_{n+1} > 0$. Ainsi, tous les termes de la suite sont définis et strictement positifs.

Pour tout entier naturel $n$, appliquons l'inégalité arithmético-géométrique (ou simplement l'inégalité $(a - b)^2 \geqslant 0$) aux réels strictement positifs $a = \dfrac{u_n}{2}$ et $b = \dfrac{1}{u_n}$ :
$$u_{n+1} = a + b \geqslant 2\sqrt{ab} = 2\sqrt{\dfrac{u_n}{2} \times \dfrac{1}{u_n}} = 2\sqrt{\dfrac{1}{2}} = \dfrac{2}{\sqrt{2}} = \sqrt{2}.$$
Plus élémentairement : $u_{n+1} - \sqrt{2} = \dfrac{u_n^2 - 2\sqrt{2}\,u_n + 2}{2u_n} = \dfrac{(u_n - \sqrt{2})^2}{2u_n} \geqslant 0$. Donc $u_n \geqslant \sqrt{2}$ pour tout $n \geqslant 1$ ; comme $u_0 = 2 \geqslant \sqrt{2}$, l'inégalité vaut pour tout $n \in \mathbb{N}$. La proposition 1 est vraie.

La proposition 4 est donc fausse, puisque $(u_n)$ est minorée par $\sqrt{2}$. La proposition 3 est fausse car $u_1 = \dfrac{3}{2} = 1,5 < 2$. Enfin, la proposition 2 est fausse : $u_1 = 1,5 < 2 = u_0$, donc la suite n'est pas croissante. La seule proposition vraie est la première.`,
          skills: ["Minoration", "Inégalité arithmético-géométrique", "Suite récurrente"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`Exprimer $u_{n+1} - u_n$ en fonction de $u_n$ (on utilisera la lettre $u$ comme variable).`,
          answer: { type: "expression", expected: "1/u-u/2", variable: "u" },
          points: 1.25,
          solution: r`Par définition de la suite, pour tout entier naturel $n$,
$$u_{n+1} - u_n = \left(\dfrac{u_n}{2} + \dfrac{1}{u_n}\right) - u_n = \dfrac{1}{u_n} - u_n + \dfrac{u_n}{2} = \dfrac{1}{u_n} - \dfrac{u_n}{2}.$$
L'expression demandée en fonction de $u$ est donc $\dfrac{1}{u} - \dfrac{u}{2}$, soit $1/u-u/2$.
On peut également l'écrire sous la forme
$$u_{n+1} - u_n = \dfrac{2 - u_n^2}{2u_n}.$$
Cette écriture sera utile pour étudier le sens de variation de la suite.`,
          skills: ["Suite récurrente", "Calcul littéral", "Expression algébrique"],
        },
        {
          id: "15",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Parmi les cinq affirmations suivantes concernant la suite $(u_n)$ et ses variations, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n \geqslant 1$, $u_n > \sqrt{2}$.`,
            r`La suite $(u_n)$ est strictement décroissante.`,
            r`Pour tout entier naturel $n$, $u_n \leqslant 2$.`,
            r`Pour tout entier naturel $n$, $u_n \geqslant 2$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Reprenons les résultats des questions précédentes.

- Affirmation 1 : on a vu que $u_n > 0$ pour tout $n$ et que, pour tout $n \in \mathbb{N}$,
$$u_{n+1} - \sqrt{2} = \dfrac{(u_n - \sqrt{2})^2}{2u_n} \geqslant 0.$$
Il y a égalité si et seulement si $u_n = \sqrt{2}$. Or $u_0 = 2 \neq \sqrt{2}$ : si l'on avait $u_N = \sqrt{2}$ pour un certain entier $N \geqslant 1$, la relation $u_N - \sqrt{2} = \dfrac{(u_{N-1} - \sqrt{2})^2}{2u_{N-1}} = 0$ impose $u_{N-1} = \sqrt{2}$, puis, de proche en proche, $u_0 = \sqrt{2}$, ce qui est absurde. Ainsi, tous les termes sont distincts de $\sqrt{2}$ et l'inégalité est stricte : $u_n > \sqrt{2}$ pour tout $n \geqslant 0$ (et en particulier pour tout $n \geqslant 1$). Vraie.
- Affirmation 2 : d'après la question 3,
$$u_{n+1} - u_n = \dfrac{2 - u_n^2}{2u_n}.$$
Or $u_n > \sqrt{2}$ pour tout $n$, donc $u_n^2 > 2$, donc $2 - u_n^2 < 0$. Comme $2u_n > 0$, on obtient $u_{n+1} - u_n < 0$ pour tout $n \in \mathbb{N}$. La suite $(u_n)$ est strictement décroissante. Vraie, et l'affirmation 5 est fausse.
- Affirmation 3 : la suite $(u_n)$ étant décroissante, pour tout entier naturel $n$, $u_n \leqslant u_0 = 2$. Vraie.
- Affirmation 4 : $u_1 = \dfrac{3}{2} < 2$, donc l'affirmation est fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3. La suite $(u_n)$ est décroissante et minorée par $\sqrt{2}$ : on conjecture qu'elle se rapproche de $\sqrt{2}$ lorsque $n$ devient grand, ce que confirment les valeurs $u_0 = 2$, $u_1 = 1,5$, $u_2 \approx 1,4167$, $u_3 = \dfrac{577}{408} \approx 1,41422$.`,
          skills: ["Minoration", "Sens de variation", "Démonstration", "Suite récurrente"],
        },
      ],
    },
  ],
};

export default exam;
