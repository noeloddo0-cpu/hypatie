import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites numériques n°2.
 * Trois exercices : suite arithmético-géométrique guidée (7 pts) ; suite
 * arithmétique définie par deux termes et somme de termes (6 pts) ; problème
 * de comparaison d'une progression arithmétique et d'une progression
 * géométrique (7 pts). Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-suites-2",
  levelId: "premiere",
  chapterId: "1re-suites",
  title: "Devoir type LLG / Henry-IV — Suites numériques (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : suite arithmético-géométrique et suite auxiliaire géométrique, suite arithmétique définie par deux termes et somme de termes, comparaison de deux progressions dans un problème de modélisation. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites arithmético-géométriques",
    "Suites arithmétiques",
    "Sommes de termes",
    "Modélisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Suite arithmético-géométrique guidée
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Suite arithmético-géométrique guidée",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par $u_0 = 4$ et, pour tout entier naturel $n$,
$$u_{n+1} = \dfrac{2}{3}u_n + \dfrac{5}{3}.$$
L'objectif est d'obtenir une expression explicite de $u_n$ en fonction de $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\ell = \dfrac{2}{3}\ell + \dfrac{5}{3}$. Donner la valeur de $\ell$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`On résout l'équation
$$\ell = \dfrac{2}{3}\ell + \dfrac{5}{3} \iff \ell - \dfrac{2}{3}\ell = \dfrac{5}{3} \iff \dfrac{1}{3}\ell = \dfrac{5}{3} \iff \ell = 5.$$
L'équation admet donc une unique solution, $\ell = 5$. Ce nombre est le point fixe de la relation de récurrence : en effet, $\dfrac{2}{3} \times 5 + \dfrac{5}{3} = \dfrac{10}{3} + \dfrac{5}{3} = \dfrac{15}{3} = 5$. La valeur demandée est $\ell = 5$.`,
          skills: ["Point fixe", "Suite arithmético-géométrique", "Équation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n = u_n - 5$ pour tout entier naturel $n$. Montrer que $(v_n)$ est une suite géométrique dont on précisera le premier terme et la raison, puis donner l'expression de $v_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "-(2/3)^n", variable: "n" },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$, on utilise la définition de $(u_n)$ :
$$v_{n+1} = u_{n+1} - 5 = \left(\dfrac{2}{3}u_n + \dfrac{5}{3}\right) - 5 = \dfrac{2}{3}u_n + \dfrac{5}{3} - \dfrac{15}{3} = \dfrac{2}{3}u_n - \dfrac{10}{3}.$$
On factorise par $\dfrac{2}{3}$ :
$$v_{n+1} = \dfrac{2}{3}(u_n - 5) = \dfrac{2}{3}v_n.$$
La suite $(v_n)$ est donc une suite géométrique de raison $q = \dfrac{2}{3}$ et de premier terme
$$v_0 = u_0 - 5 = 4 - 5 = -1.$$
On en déduit, pour tout entier naturel $n$,
$$v_n = v_0 \times q^n = -1 \times \left(\dfrac{2}{3}\right)^n = -\left(\dfrac{2}{3}\right)^n.$$
L'expression demandée est donc $v_n = -(2/3)^n$. Vérification : $v_1 = -\dfrac{2}{3}$ et $u_1 - 5 = \left(\dfrac{2}{3} \times 4 + \dfrac{5}{3}\right) - 5 = \dfrac{13}{3} - 5 = -\dfrac{2}{3}$.`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Terme général"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire l'expression de $u_n$ en fonction de $n$ pour tout entier naturel $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "5-(2/3)^n", variable: "n" },
          points: 2,
          solution: r`On sait que $v_n = u_n - 5$, donc $u_n = v_n + 5$. D'après la question précédente, $v_n = -\left(\dfrac{2}{3}\right)^n$. Ainsi, pour tout entier naturel $n$,
$$u_n = 5 - \left(\dfrac{2}{3}\right)^n.$$
L'expression demandée est donc $5 - (2/3)^n$.
Vérifions les premiers termes : $u_0 = 5 - 1 = 4$ ; $u_1 = 5 - \dfrac{2}{3} = \dfrac{13}{3}$, ce qui coïncide avec $\dfrac{2}{3} \times 4 + \dfrac{5}{3} = \dfrac{8}{3} + \dfrac{5}{3} = \dfrac{13}{3}$ ; $u_2 = 5 - \dfrac{4}{9} = \dfrac{41}{9}$, et $\dfrac{2}{3} \times \dfrac{13}{3} + \dfrac{5}{3} = \dfrac{26}{9} + \dfrac{15}{9} = \dfrac{41}{9}$.`,
          skills: ["Terme général", "Suite géométrique", "Suite auxiliaire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes concernant la suite $(u_n)$, lesquelles sont vraies ?`,
          options: [
            r`La suite $(u_n)$ est strictement croissante.`,
            r`Pour tout entier naturel $n$, $u_n < 5$.`,
            r`Pour tout entier naturel $n$, $u_n > 5$.`,
            r`La suite $(u_n)$ est majorée par $4$.`,
            r`La suite $(u_n)$ est strictement décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 2,
          solution: r`En admettant le résultat de la question 3, on a $u_n = 5 - \left(\dfrac{2}{3}\right)^n$ pour tout $n \in \mathbb{N}$.

- Pour tout $n$, $\left(\dfrac{2}{3}\right)^n > 0$, donc $u_n = 5 - \left(\dfrac{2}{3}\right)^n < 5$. L'affirmation 2 est vraie, et l'affirmation 3 est fausse.
- Calculons la différence de deux termes consécutifs :
$$u_{n+1} - u_n = \left(5 - \left(\dfrac{2}{3}\right)^{n+1}\right) - \left(5 - \left(\dfrac{2}{3}\right)^n\right) = \left(\dfrac{2}{3}\right)^n - \left(\dfrac{2}{3}\right)^{n+1} = \left(\dfrac{2}{3}\right)^n\left(1 - \dfrac{2}{3}\right) = \dfrac{1}{3}\left(\dfrac{2}{3}\right)^n.$$
Comme $\dfrac{1}{3}\left(\dfrac{2}{3}\right)^n > 0$ pour tout $n$, la suite $(u_n)$ est strictement croissante. L'affirmation 1 est vraie et l'affirmation 5 est fausse.
- On a $u_1 = \dfrac{13}{3} \approx 4,33 > 4$, donc la suite n'est pas majorée par $4$ : l'affirmation 4 est fausse.

Les seules affirmations vraies sont donc les affirmations 1 et 2. On retiendra que $(u_n)$ est croissante et majorée par $5$ : on conjecture que $u_n$ se rapproche de $5$ lorsque $n$ devient grand.`,
          skills: ["Sens de variation", "Majoration", "Suite géométrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Suite arithmétique définie par deux termes
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite arithmétique et somme de termes",
      statement: r`$(u_n)$ est une suite arithmétique définie sur $\mathbb{N}$. On ne connaît que deux de ses termes :
$$u_3 = 11 \qquad \text{et} \qquad u_9 = -7.$$
Pour tout entier naturel $N \geqslant 1$, on note $S_N = u_0 + u_1 + \cdots + u_{N-1}$ la somme des $N$ premiers termes de la suite.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Déterminer la raison $r$ de la suite $(u_n)$. Donner la valeur de $r$.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $(u_n)$ est arithmétique de raison $r$, pour tous entiers naturels $p$ et $q$,
$$u_q - u_p = (q - p)r.$$
En prenant $q = 9$ et $p = 3$, on obtient
$$u_9 - u_3 = (9 - 3)r = 6r.$$
Or $u_9 - u_3 = -7 - 11 = -18$, donc
$$6r = -18 \iff r = -3.$$
La raison de la suite est donc $r = -3$. On vérifie que $u_3 + 6r = 11 + 6 \times (-3) = 11 - 18 = -7 = u_9$.`,
          skills: ["Suite arithmétique", "Raison", "Système"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Déterminer le premier terme $u_0$, puis donner l'expression de $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "20-3*n", variable: "n" },
          points: 2,
          solution: r`Pour une suite arithmétique de raison $r$ et de premier terme $u_0$, on a $u_n = u_0 + nr$. En particulier, pour $n = 3$,
$$u_3 = u_0 + 3r.$$
On connaît $u_3 = 11$ et $r = -3$ (question précédente), donc
$$11 = u_0 + 3 \times (-3) = u_0 - 9 \iff u_0 = 20.$$
Ainsi, pour tout entier naturel $n$,
$$u_n = u_0 + nr = 20 - 3n.$$
L'expression demandée est donc $u_n = 20 - 3n$.
Vérification : $u_3 = 20 - 9 = 11$ et $u_9 = 20 - 27 = -7$, ce qui correspond bien aux données.`,
          skills: ["Terme général", "Suite arithmétique", "Premier terme"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Déterminer le plus petit entier $N \geqslant 1$ tel que $S_N < 0$. On donnera la valeur de $N$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 2.5,
          solution: r`La somme des $N$ premiers termes d'une suite arithmétique de premier terme $u_0$ et de raison $r$ vaut
$$S_N = u_0 + u_1 + \cdots + u_{N-1} = N \times \dfrac{u_0 + u_{N-1}}{2}.$$
Ici $u_0 = 20$, $r = -3$ et $u_{N-1} = 20 - 3(N - 1) = 23 - 3N$. Donc
$$S_N = N \times \dfrac{20 + (23 - 3N)}{2} = \dfrac{N(43 - 3N)}{2}.$$
Comme $N \geqslant 1$, le signe de $S_N$ est celui de $43 - 3N$. Ainsi,
$$S_N < 0 \iff 43 - 3N < 0 \iff 3N > 43 \iff N > \dfrac{43}{3} = 14,333\ldots$$
Le plus petit entier $N \geqslant 1$ vérifiant cette inégalité est donc $N = 15$.
Vérifions les valeurs voisines :
$$S_{14} = \dfrac{14 \times (43 - 42)}{2} = 7 > 0, \qquad S_{15} = \dfrac{15 \times (43 - 45)}{2} = \dfrac{15 \times (-2)}{2} = -15 < 0.$$
Le plus petit entier cherché est bien $N = 15$.`,
          skills: ["Somme de termes", "Suite arithmétique", "Inéquation"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Comparer deux progressions
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Deux programmes d'entraînement",
      statement: r`Deux coureurs, notés $A$ et $B$, préparent un semi-marathon. La semaine $1$ correspond à l'indice $n = 0$.
- Le coureur $A$ parcourt $30$ km la première semaine, puis augmente sa distance hebdomadaire de $4$ km chaque semaine. On note $a_n$ sa distance hebdomadaire (en km) la semaine $n + 1$.
- Le coureur $B$ parcourt $20$ km la première semaine, puis augmente sa distance hebdomadaire de $15\,\%$ chaque semaine par rapport à la semaine précédente. On note $b_n$ sa distance hebdomadaire (en km) la semaine $n + 1$.

Ainsi, $a_0 = 30$ et $b_0 = 20$.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Calculer $a_5$, la distance parcourue par le coureur $A$ lors de la $6$e semaine. Donner la valeur exacte en km.`,
          answer: { type: "numeric", value: 50, tolerance: 0 },
          points: 1.5,
          solution: r`La suite $(a_n)$ est arithmétique de premier terme $a_0 = 30$ et de raison $r = 4$ : en effet, ajouter $4$ km par semaine signifie $a_{n+1} = a_n + 4$ pour tout $n \in \mathbb{N}$. Par conséquent, pour tout entier naturel $n$,
$$a_n = a_0 + 4n = 30 + 4n.$$
La $6$e semaine correspond à l'indice $n = 5$ (puisque la semaine $1$ correspond à $n = 0$). Ainsi,
$$a_5 = 30 + 4 \times 5 = 30 + 20 = 50.$$
Le coureur $A$ parcourt donc $50$ km lors de la $6$e semaine.`,
          skills: ["Suite arithmétique", "Terme général", "Modélisation"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Justifier que $(b_n)$ est une suite géométrique dont on précisera la raison, puis donner l'expression de $b_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "20*1.15^n", variable: "n" },
          points: 2,
          solution: r`Augmenter une distance de $15\,\%$ revient à la multiplier par
$$1 + \dfrac{15}{100} = 1,15.$$
Ainsi, pour tout entier naturel $n$, $b_{n+1} = 1,15\,b_n$. La suite $(b_n)$ est donc une suite géométrique de raison $q = 1,15$ et de premier terme $b_0 = 20$.
Son terme général est, pour tout entier naturel $n$,
$$b_n = b_0 \times q^n = 20 \times 1,15^n.$$
L'expression demandée est donc $20 \times 1.15^n$.
Vérifions les premiers termes : $b_1 = 20 \times 1,15 = 23$ km ; $b_2 = 23 \times 1,15 = 26,45$ km.`,
          skills: ["Suite géométrique", "Pourcentages", "Terme général"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $b_n > a_n$, c'est-à-dire le rang de la semaine à partir de laquelle le coureur $B$ parcourt plus de kilomètres que le coureur $A$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 2,
          solution: r`On compare terme à terme les deux suites : $a_n = 30 + 4n$ et $b_n = 20 \times 1,15^n$. Calculons les valeurs pour les indices voisins de la semaine où le dépassement semble se produire.

- Pour $n = 7$ : $a_7 = 30 + 28 = 58$ et $b_7 = 20 \times 1,15^7 \approx 20 \times 2,6600 \approx 53,20$, donc $b_7 < a_7$.
- Pour $n = 8$ : $a_8 = 30 + 32 = 62$ et $b_8 = 20 \times 1,15^8 \approx 20 \times 3,0590 \approx 61,18$, donc $b_8 < a_8$.
- Pour $n = 9$ : $a_9 = 30 + 36 = 66$ et $b_9 = 20 \times 1,15^9 \approx 20 \times 3,5179 \approx 70,36$, donc $b_9 > a_9$.

Il reste à justifier que le dépassement ne se dément pas ensuite. Comparons les rapports de croissance : pour tout $n$,
$$\dfrac{a_{n+1}}{a_n} = 1 + \dfrac{4}{a_n} \leqslant 1 + \dfrac{4}{30} < 1,15 = \dfrac{b_{n+1}}{b_n},$$
car $a_n \geqslant 30$. Le terme $b_n$ croît donc proportionnellement plus vite que $a_n$. Plus précisément, si $b_n > a_n$, alors
$$b_{n+1} = 1,15\,b_n > 1,15\,a_n > a_n + 4 = a_{n+1}.$$
Comme $b_9 > a_9$, on en déduit, de proche en proche, que $b_n > a_n$ pour tout $n \geqslant 9$.
Le plus petit entier naturel cherché est donc $n = 9$ : à partir de la $10$e semaine, le coureur $B$ dépasse le coureur $A$.`,
          skills: ["Comparaison de suites", "Suite géométrique", "Suite arithmétique", "Seuil"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`Sur les $10$ premières semaines (de la semaine $1$ à la semaine $10$, soit $n = 0$ à $n = 9$), quelle proposition est vraie ?`,
          options: [
            r`Le coureur $A$ totalise $480$ km et le coureur $B$ environ $406$ km : $A$ a parcouru le plus de kilomètres.`,
            r`Le coureur $B$ totalise $480$ km et le coureur $A$ environ $406$ km : $B$ a parcouru le plus de kilomètres.`,
            r`Les deux coureurs totalisent exactement $480$ km.`,
            r`Le coureur $A$ totalise $480$ km et le coureur $B$ environ $476$ km : les deux totaux sont presque égaux.`,
            r`Le coureur $B$ totalise environ $480$ km et le coureur $A$ environ $406$ km : $B$ a parcouru le plus de kilomètres.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons la distance totale parcourue par chaque coureur sur les $10$ premières semaines.

**Coureur $A$.** Les distances $a_0, a_1, \ldots, a_9$ forment $10$ termes consécutifs d'une suite arithmétique de premier terme $a_0 = 30$ et de raison $4$. Le dernier terme vaut $a_9 = 30 + 4 \times 9 = 66$. La somme des $10$ termes est donc
$$T_A = a_0 + a_1 + \cdots + a_9 = 10 \times \dfrac{a_0 + a_9}{2} = 10 \times \dfrac{30 + 66}{2} = 10 \times 48 = 480.$$
Le coureur $A$ totalise donc exactement $480$ km.

**Coureur $B$.** Les distances $b_0, b_1, \ldots, b_9$ forment $10$ termes consécutifs d'une suite géométrique de premier terme $b_0 = 20$ et de raison $1,15$. La somme vaut
$$T_B = b_0 \times \dfrac{1 - 1,15^{10}}{1 - 1,15} = 20 \times \dfrac{1,15^{10} - 1}{0,15}.$$
Or $1,15^{10} \approx 4,0456$, donc
$$T_B \approx 20 \times \dfrac{4,0456 - 1}{0,15} = 20 \times \dfrac{3,0456}{0,15} \approx 20 \times 20,3037 \approx 406,07.$$
Le coureur $B$ totalise donc environ $406$ km.

Ainsi, sur ces $10$ semaines, $A$ a parcouru environ $74$ km de plus que $B$, même si $B$ a dépassé $A$ lors des deux dernières semaines : la première proposition est vraie. Les quatre autres sont fausses, car elles reposent sur des valeurs ou des comparaisons erronées.`,
          skills: ["Somme de termes", "Suite arithmétique", "Suite géométrique", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
