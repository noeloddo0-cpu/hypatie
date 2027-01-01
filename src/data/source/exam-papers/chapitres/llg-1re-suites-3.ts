import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites numériques n°3.
 * Quatre exercices : suite définie par une somme de puissances de 1/2 (5 pts) ;
 * somme des entiers impairs et dénombrement (5 pts) ; modélisation d'un volume
 * avec suite arithmético-géométrique et seuil (5 pts) ; suite récurrente à
 * croissance exponentielle, somme et rang (5 pts). Quatorze questions.
 */
const exam: Exam = {
  id: "llg-1re-suites-3",
  levelId: "premiere",
  chapterId: "1re-suites",
  title: "Devoir type LLG / Henry-IV — Suites numériques (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée en quatre exercices et quatorze questions, type grands lycées (LLG, Henry-IV) : suite définie par une somme de puissances de 1/2, somme des entiers impairs et dénombrement, modélisation d'un volume par une suite arithmético-géométrique, suite récurrente affine, somme et franchissement d'un seuil. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites numériques",
    "Sommes de termes",
    "Suites arithmético-géométriques",
    "Modélisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Somme de puissances de 1/2
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Une suite définie par une somme de puissances de 1/2",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par
$$u_0 = 0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1} = u_n + \left(\dfrac{1}{2}\right)^{n+1}.$$
Ainsi, $u_1 = \dfrac{1}{2}$, $u_2 = \dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$ et $u_3 = \dfrac{7}{8}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_3$ puis donner sa valeur décimale exacte.`,
          answer: { type: "numeric", value: 0.875, tolerance: 0 },
          points: 1,
          solution: r`Par définition de la suite,
$$u_3 = u_2 + \left(\dfrac{1}{2}\right)^3 = \dfrac{3}{4} + \dfrac{1}{8} = \dfrac{6}{8} + \dfrac{1}{8} = \dfrac{7}{8}.$$
On peut aussi écrire directement
$$u_3 = \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} = \dfrac{4}{8} + \dfrac{2}{8} + \dfrac{1}{8} = \dfrac{7}{8}.$$
En écriture décimale exacte, $\dfrac{7}{8} = 0,875$. La valeur demandée est donc $u_3 = \dfrac{7}{8} = 0,875$.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier naturel $n$, $u_n = 1 - \left(\dfrac{1}{2}\right)^n$. Donner l'expression de $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "1-(1/2)^n", variable: "n" },
          points: 1.5,
          solution: r`En dépliant la relation de récurrence, on obtient pour tout entier naturel $n$ :
$$u_n = u_{n-1} + \left(\dfrac{1}{2}\right)^n = \cdots = \left(\dfrac{1}{2}\right)^1 + \left(\dfrac{1}{2}\right)^2 + \cdots + \left(\dfrac{1}{2}\right)^n.$$
Ainsi, $u_n$ est la somme des $n$ premiers termes de la suite géométrique de premier terme $\dfrac{1}{2}$ et de raison $\dfrac{1}{2}$ (pour $n = 0$, la somme est vide et vaut bien $u_0 = 0$). D'après la formule de la somme des termes consécutifs d'une suite géométrique de raison $q = \dfrac{1}{2} \neq 1$,
$$u_n = \dfrac{1}{2} \times \dfrac{1 - \left(\dfrac{1}{2}\right)^n}{1 - \dfrac{1}{2}} = \dfrac{1}{2} \times \dfrac{1 - \left(\dfrac{1}{2}\right)^n}{\dfrac{1}{2}} = 1 - \left(\dfrac{1}{2}\right)^n.$$
Cette formule est encore valable pour $n = 0$ : $1 - \left(\dfrac{1}{2}\right)^0 = 1 - 1 = 0 = u_0$.
L'expression demandée est donc $1 - (1/2)^n$. Vérification : pour $n = 3$, $1 - \dfrac{1}{8} = \dfrac{7}{8}$.`,
          skills: ["Somme de termes", "Suite géométrique", "Terme général"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes relatives à la suite $(u_n)$ définie ci-dessus, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_{n+1} - u_n = \left(\dfrac{1}{2}\right)^{n+1}$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`Pour tout entier naturel $n$, $u_n < 1$.`,
            r`La suite $(u_n)$ est majorée par $\dfrac{1}{2}$.`,
            r`La suite $(u_n)$ est géométrique.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`En admettant le résultat de la question 2, on a $u_n = 1 - \left(\dfrac{1}{2}\right)^n$ pour tout $n \in \mathbb{N}$.

- Affirmation 1 : c'est exactement la relation de récurrence, $u_{n+1} - u_n = \left(\dfrac{1}{2}\right)^{n+1}$. Vraie.
- Affirmation 2 : pour tout $n$, $\left(\dfrac{1}{2}\right)^{n+1} > 0$, donc $u_{n+1} - u_n > 0$ : la suite est strictement croissante. Vraie.
- Affirmation 3 : pour tout $n$, $\left(\dfrac{1}{2}\right)^n > 0$, donc $u_n = 1 - \left(\dfrac{1}{2}\right)^n < 1$. Vraie.
- Affirmation 4 : $u_2 = \dfrac{3}{4} > \dfrac{1}{2}$, donc la suite n'est pas majorée par $\dfrac{1}{2}$. Fausse (elle est en revanche majorée par $1$).
- Affirmation 5 : si $(u_n)$ était géométrique, le rapport $\dfrac{u_2}{u_1} = \dfrac{3/4}{1/2} = \dfrac{3}{2}$ serait égal à $\dfrac{u_3}{u_2} = \dfrac{7/8}{3/4} = \dfrac{7}{6}$, ce qui est faux ($\dfrac{3}{2} = \dfrac{9}{6} \neq \dfrac{7}{6}$). Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3. Comme $(u_n)$ est croissante et majorée par $1$, on conjecture que $u_n$ se rapproche de $1$ lorsque $n$ devient grand.`,
          skills: ["Sens de variation", "Majoration", "Suite géométrique", "Conjecture de limite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $S_3 = u_0 + u_1 + u_2 + u_3$. Calculer $S_3$ et donner sa valeur exacte (fraction irréductible ou écriture décimale exacte).`,
          answer: { type: "numeric", value: 2.125, tolerance: 0 },
          points: 1,
          solution: r`En utilisant $u_0 = 0$, $u_1 = \dfrac{1}{2}$, $u_2 = \dfrac{3}{4}$ et $u_3 = \dfrac{7}{8}$, on obtient
$$S_3 = 0 + \dfrac{1}{2} + \dfrac{3}{4} + \dfrac{7}{8} = \dfrac{4}{8} + \dfrac{6}{8} + \dfrac{7}{8} = \dfrac{17}{8}.$$
En écriture décimale exacte, $\dfrac{17}{8} = \dfrac{2125}{1000} = 2,125$. On peut vérifier avec la formule de la question 2 : $u_k = 1 - \left(\dfrac{1}{2}\right)^k$, donc
$$S_3 = \sum_{k=0}^{3}\left(1 - \left(\dfrac{1}{2}\right)^k\right) = 4 - \left(1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8}\right) = 4 - \dfrac{15}{8} = \dfrac{32 - 15}{8} = \dfrac{17}{8}.$$
La valeur exacte demandée est $S_3 = \dfrac{17}{8} = 2,125$.`,
          skills: ["Somme de termes", "Suites numériques", "Calcul fractionnaire"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Somme des entiers impairs
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Somme des entiers impairs et dénombrement",
      statement: r`Pour tout entier $n \geqslant 1$, on pose
$$S_n = 1 + 3 + 5 + \cdots + (2n - 1),$$
somme des $n$ premiers entiers impairs strictement positifs. Ainsi, $S_1 = 1$, $S_2 = 1 + 3 = 4$ et $S_3 = 1 + 3 + 5 = 9$.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Conjecturer, à partir des valeurs de $S_1$, $S_2$, $S_3$ et $S_4$, une expression de $S_n$ en fonction de $n$, puis la démontrer à l'aide de la formule de la somme des termes d'une suite arithmétique. Donner l'expression de $S_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "n^2", variable: "n" },
          points: 2,
          solution: r`Calculons les premières valeurs :
$$S_1 = 1, \qquad S_2 = 1 + 3 = 4, \qquad S_3 = 1 + 3 + 5 = 9, \qquad S_4 = 1 + 3 + 5 + 7 = 16.$$
On reconnaît les carrés des entiers : $S_1 = 1^2$, $S_2 = 2^2$, $S_3 = 3^2$, $S_4 = 4^2$. On conjecture que $S_n = n^2$ pour tout $n \geqslant 1$.

Démontrons-le. La somme $S_n = 1 + 3 + \cdots + (2n - 1)$ est la somme des $n$ premiers termes de la suite arithmétique de premier terme $1$ et de raison $2$, dont le $n$-ième terme est bien $1 + (n - 1) \times 2 = 2n - 1$. La somme de $n$ termes consécutifs d'une suite arithmétique vaut « premier terme plus dernier terme, multiplié par le nombre de termes, divisé par $2$ » :
$$S_n = n \times \dfrac{1 + (2n - 1)}{2} = n \times \dfrac{2n}{2} = n \times n = n^2.$$
L'expression demandée est donc $S_n = n^2$. La conjecture est ainsi démontrée pour tout entier $n \geqslant 1$.`,
          skills: ["Somme de termes", "Suite arithmétique", "Conjecture et démonstration"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`En déduire la somme de tous les nombres impairs compris entre $100$ et $200$ (bornes exclues). Donner la valeur exacte de cette somme.`,
          answer: { type: "numeric", value: 7500, tolerance: 0 },
          points: 1.5,
          solution: r`Les nombres impairs compris entre $100$ et $200$ sont
$$101,\ 103,\ 105,\ \ldots,\ 199.$$
Ils s'écrivent $2k - 1$ pour $k$ allant de $51$ (car $2 \times 51 - 1 = 101$) à $100$ (car $2 \times 100 - 1 = 199$). La somme cherchée vaut donc
$$101 + 103 + \cdots + 199 = S_{100} - S_{50}.$$
D'après la question précédente, $S_{100} = 100^2 = 10\,000$ et $S_{50} = 50^2 = 2\,500$. Ainsi,
$$101 + 103 + \cdots + 199 = 10\,000 - 2\,500 = 7\,500.$$
On peut vérifier le nombre de termes : de $k = 51$ à $k = 100$, il y a $100 - 51 + 1 = 50$ termes, et leur somme vaut $50 \times \dfrac{101 + 199}{2} = 50 \times 150 = 7\,500$.
La somme demandée est donc $7\,500$.`,
          skills: ["Somme de termes", "Dénombrement", "Suite arithmétique"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $S_n > 2\,026$. Donner la valeur de $n$.`,
          answer: { type: "numeric", value: 46, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, $S_n = n^2$. L'inégalité $S_n > 2\,026$ s'écrit donc
$$n^2 > 2\,026.$$
Comme $n$ est un entier strictement positif et que la fonction $x \mapsto x^2$ est strictement croissante sur $[0\,;+\infty[$, il suffit de localiser $2\,026$ entre deux carrés consécutifs. Or
$$45^2 = 2\,025 < 2\,026 \qquad \text{et} \qquad 46^2 = 2\,116 > 2\,026.$$
Ainsi, $S_{45} = 2\,025$ ne dépasse pas $2\,026$, tandis que $S_{46} = 2\,116 > 2\,026$, et pour tout $n \geqslant 46$, $S_n \geqslant S_{46} > 2\,026$.
Le plus petit entier $n \geqslant 1$ tel que $S_n > 2\,026$ est donc $n = 46$.`,
          skills: ["Inéquation", "Ordre", "Somme de termes"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Volume d'un lac : modélisation et seuil
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Le volume d'un lac",
      statement: r`Un lac artificiel contient $12\,000$ m$^3$ d'eau au 1er janvier 2026. Chaque année, $6\,\%$ du volume d'eau présent s'évapore, puis les pluies apportent $900$ m$^3$. On note $v_n$ le volume d'eau du lac, en m$^3$, au 1er janvier de l'année $2026 + n$. Ainsi, $v_0 = 12\,000$ et, pour tout entier naturel $n$,
$$v_{n+1} = 0,94\,v_n + 900.$$`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Déterminer le réel $\ell$ tel que $\ell = 0,94\,\ell + 900$. Donner la valeur de $\ell$.`,
          answer: { type: "numeric", value: 15000, tolerance: 0 },
          points: 1,
          solution: r`On résout l'équation
$$\ell = 0,94\,\ell + 900 \iff \ell - 0,94\,\ell = 900 \iff 0,06\,\ell = 900 \iff \ell = \dfrac{900}{0,06} = 15\,000.$$
Le réel cherché est donc $\ell = 15\,000$. Ce nombre est le point fixe de la relation de récurrence : si le lac contenait $15\,000$ m$^3$, il perdrait $6\,\%$ de ce volume, soit $0,06 \times 15\,000 = 900$ m$^3$, exactement compensés par l'apport des pluies.`,
          skills: ["Point fixe", "Suite arithmético-géométrique", "Équation"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`On pose $w_n = v_n - 15\,000$. Montrer que $(w_n)$ est une suite géométrique dont on précisera la raison et le premier terme, puis donner l'expression de $v_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "15000-3000*0.94^n", variable: "n" },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$,
$$w_{n+1} = v_{n+1} - 15\,000 = (0,94\,v_n + 900) - 15\,000 = 0,94\,v_n - 14\,100.$$
Or $0,94 \times 15\,000 = 14\,100$, donc
$$w_{n+1} = 0,94\,v_n - 0,94 \times 15\,000 = 0,94\,(v_n - 15\,000) = 0,94\,w_n.$$
La suite $(w_n)$ est donc géométrique de raison $0,94$ et de premier terme
$$w_0 = v_0 - 15\,000 = 12\,000 - 15\,000 = -3\,000.$$
Ainsi, pour tout entier naturel $n$, $w_n = -3\,000 \times 0,94^n$. Comme $v_n = w_n + 15\,000$, on obtient
$$v_n = 15\,000 - 3\,000 \times 0,94^n.$$
L'expression demandée est donc $15\,000 - 3\,000 \times 0,94^n$. Vérification : $v_0 = 15\,000 - 3\,000 = 12\,000$ ; $v_1 = 15\,000 - 2\,820 = 12\,180$, et $0,94 \times 12\,000 + 900 = 11\,280 + 900 = 12\,180$.`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Terme général", "Modélisation"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes concernant la suite $(v_n)$, lesquelles sont vraies ?`,
          options: [
            r`La suite $(v_n)$ est strictement croissante.`,
            r`Pour tout entier naturel $n$, $v_n < 15\,000$.`,
            r`Pour tout entier naturel $n$, $v_{n+1} - v_n = 180 \times 0,94^n$.`,
            r`La suite $(v_n)$ est une suite géométrique.`,
            r`Pour tout entier naturel $n$, $v_n > 15\,000$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`En admettant le résultat de la question 2, on a $v_n = 15\,000 - 3\,000 \times 0,94^n$ pour tout $n \in \mathbb{N}$.

- Pour tout $n$, $0,94^n > 0$, donc $3\,000 \times 0,94^n > 0$ et $v_n = 15\,000 - 3\,000 \times 0,94^n < 15\,000$ : l'affirmation 2 est vraie et l'affirmation 5 est fausse.
- Calculons la différence de deux termes consécutifs :
$$v_{n+1} - v_n = \left(15\,000 - 3\,000 \times 0,94^{n+1}\right) - \left(15\,000 - 3\,000 \times 0,94^n\right) = 3\,000 \times 0,94^n(1 - 0,94) = 180 \times 0,94^n.$$
Comme $180 \times 0,94^n > 0$ pour tout $n$, la suite $(v_n)$ est strictement croissante : l'affirmation 1 est vraie et l'affirmation 3 est vraie.
- L'affirmation 4 est fausse : les différences successives ne sont pas constantes (par exemple $v_1 - v_0 = 180$ tandis que $v_2 - v_1 = 180 \times 0,94 = 169,2$), et les rapports $\dfrac{v_{n+1}}{v_n}$ ne sont pas constants non plus.

Les affirmations vraies sont donc les affirmations 1, 2 et 3. Le volume augmente chaque année sans jamais atteindre $15\,000$ m$^3$ : on conjecture que $v_n$ se rapproche de $15\,000$ lorsque $n$ devient grand.`,
          skills: ["Sens de variation", "Majoration", "Suite géométrique", "Suite arithmético-géométrique"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $v_n > 14\,000$. Donner la valeur de $n$.`,
          answer: { type: "numeric", value: 18, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 2, l'inégalité $v_n > 14\,000$ s'écrit
$$15\,000 - 3\,000 \times 0,94^n > 14\,000 \iff 1\,000 > 3\,000 \times 0,94^n \iff 0,94^n < \dfrac{1}{3}.$$
La suite $(0,94^n)$ est strictement décroissante (car $0 < 0,94 < 1$), donc les entiers qui conviennent sont tous les entiers à partir d'un certain rang. Calculons les valeurs utiles :
$$0,94^{17} \approx 0,3493 > \dfrac{1}{3} \approx 0,3333, \qquad 0,94^{18} \approx 0,3284 < \dfrac{1}{3}.$$
Ainsi,
$$v_{17} \approx 15\,000 - 3\,000 \times 0,3493 \approx 13\,952,2 < 14\,000, \qquad v_{18} \approx 15\,000 - 3\,000 \times 0,3284 \approx 14\,014,8 > 14\,000.$$
Le plus petit entier naturel $n$ tel que $v_n > 14\,000$ est donc $n = 18$ : le volume du lac dépassera $14\,000$ m$^3$ au 1er janvier $2026 + 18 = 2044$.`,
          skills: ["Seuil", "Puissances", "Modélisation", "Suite géométrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Suite récurrente affine, somme et rang
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Une suite récurrente affine",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = 2u_n + 3.$$
On cherche à exprimer $u_n$ en fonction de $n$, à calculer une somme de termes et à déterminer un rang.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Déterminer le réel $\ell$ tel que $\ell = 2\ell + 3$, poser $v_n = u_n - \ell$ et montrer que $(v_n)$ est géométrique. En déduire l'expression de $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "4*2^n-3", variable: "n" },
          points: 2,
          solution: r`Résolvons l'équation $\ell = 2\ell + 3$ :
$$\ell - 2\ell = 3 \iff -\ell = 3 \iff \ell = -3.$$
Posons $v_n = u_n - (-3) = u_n + 3$. Pour tout entier naturel $n$,
$$v_{n+1} = u_{n+1} + 3 = (2u_n + 3) + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n.$$
La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme $v_0 = u_0 + 3 = 1 + 3 = 4$. Ainsi, pour tout entier naturel $n$,
$$v_n = v_0 \times 2^n = 4 \times 2^n.$$
Comme $v_n = u_n + 3$, on en déduit
$$u_n = v_n - 3 = 4 \times 2^n - 3.$$
L'expression demandée est donc $u_n = 4 \times 2^n - 3$ (soit aussi $2^{n+2} - 3$). Vérification : $u_0 = 4 - 3 = 1$, $u_1 = 8 - 3 = 5$ et $2 \times 1 + 3 = 5$.`,
          skills: ["Point fixe", "Suite auxiliaire", "Suite géométrique", "Terme général"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Calculer $S_5 = u_0 + u_1 + u_2 + u_3 + u_4 + u_5$. Donner la valeur exacte de $S_5$.`,
          answer: { type: "numeric", value: 234, tolerance: 0 },
          points: 2,
          solution: r`En utilisant l'expression $u_k = 4 \times 2^k - 3$ pour $k = 0, 1, \ldots, 5$,
$$S_5 = \sum_{k=0}^{5}\left(4 \times 2^k - 3\right) = 4\sum_{k=0}^{5} 2^k - 3 \times 6.$$
La somme $\sum_{k=0}^{5} 2^k = 1 + 2 + 4 + 8 + 16 + 32$ comporte $6$ termes et est la somme des termes consécutifs d'une suite géométrique de premier terme $1$ et de raison $2$ :
$$\sum_{k=0}^{5} 2^k = \dfrac{2^6 - 1}{2 - 1} = 64 - 1 = 63.$$
Ainsi,
$$S_5 = 4 \times 63 - 18 = 252 - 18 = 234.$$
Vérifions directement : $u_0 = 1$, $u_1 = 5$, $u_2 = 13$, $u_3 = 29$, $u_4 = 61$ et $u_5 = 125$ ; leur somme vaut $1 + 5 + 13 + 29 + 61 + 125 = 234$.
La valeur exacte demandée est donc $S_5 = 234$.`,
          skills: ["Somme de termes", "Suite géométrique", "Calcul exact"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n > 2\,026$. Donner la valeur de $n$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 1, $u_n = 4 \times 2^n - 3$. Ainsi,
$$u_n > 2\,026 \iff 4 \times 2^n > 2\,029 \iff 2^{n+2} > 2\,029.$$
Or les puissances de $2$ encadrant $2\,029$ sont
$$2^{10} = 1\,024 < 2\,029 < 2\,048 = 2^{11}.$$
La suite $(2^{n+2})$ étant strictement croissante, l'inégalité $2^{n+2} > 2\,029$ équivaut à $n + 2 \geqslant 11$, c'est-à-dire $n \geqslant 9$.
Vérifions :
$$u_8 = 4 \times 2^8 - 3 = 4 \times 256 - 3 = 1\,024 - 3 = 1\,021 < 2\,026,$$
$$u_9 = 4 \times 2^9 - 3 = 4 \times 512 - 3 = 2\,048 - 3 = 2\,045 > 2\,026.$$
Le plus petit entier naturel $n$ tel que $u_n > 2\,026$ est donc $n = 9$.`,
          skills: ["Inéquation", "Puissances de 2", "Suite géométrique"],
        },
      ],
    },
  ],
};

export default exam;
