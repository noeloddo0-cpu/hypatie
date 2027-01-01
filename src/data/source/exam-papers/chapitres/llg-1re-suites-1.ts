import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites numériques n°1.
 * Trois exercices : suite explicite, variations et seuil (7 pts) ; placement
 * à intérêts composés et suite géométrique (6 pts) ; suite définie comme une
 * somme de puissances de 1/2 (7 pts). Dix questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-suites-1",
  levelId: "premiere",
  chapterId: "1re-suites",
  title: "Devoir type LLG / Henry-IV — Suites numériques (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : étude d'une suite explicite et franchissement d'un seuil, placement à intérêts composés et suite géométrique, suite définie comme une somme de puissances de 1/2. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites numériques",
    "Suites géométriques",
    "Sens de variation",
    "Sommes de termes",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Suite explicite, variations et seuil
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Suite explicite, variations et seuil",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n = \dfrac{3n - 1}{n + 2}.$$
On étudie les valeurs prises par cette suite, son sens de variation, puis le franchissement d'un seuil.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_3$. Donner la valeur exacte, sous forme de fraction irréductible ou d'écriture décimale exacte.`,
          answer: { type: "numeric", value: 1.6 },
          points: 2,
          solution: r`Pour $n = 3$, on remplace $n$ par $3$ dans l'expression de $u_n$ :
$$u_3 = \dfrac{3 \times 3 - 1}{3 + 2} = \dfrac{9 - 1}{5} = \dfrac{8}{5}.$$
Or $\dfrac{8}{5} = \dfrac{16}{10} = 1,6$. On peut vérifier les premiers termes pour se convaincre du calcul : $u_0 = \dfrac{-1}{2} = -0,5$, $u_1 = \dfrac{2}{3}$, $u_2 = \dfrac{5}{4} = 1,25$, $u_3 = \dfrac{8}{5} = 1,6$.
La valeur demandée est donc $u_3 = \dfrac{8}{5} = 1,6$.`,
          skills: ["Suites numériques", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier naturel $n$,
$$u_{n+1} - u_n = \dfrac{7}{(n+2)(n+3)}.$$
Donner ensuite l'expression de $u_{n+1} - u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "7/((n+2)*(n+3))", variable: "n" },
          points: 2.5,
          solution: r`Pour tout entier naturel $n$, on a
$$u_{n+1} = \dfrac{3(n+1) - 1}{(n+1) + 2} = \dfrac{3n + 2}{n + 3}.$$
On réduit alors la différence au même dénominateur $(n+2)(n+3)$, qui est un réel strictement positif pour tout $n \in \mathbb{N}$ :
$$u_{n+1} - u_n = \dfrac{3n + 2}{n + 3} - \dfrac{3n - 1}{n + 2} = \dfrac{(3n+2)(n+2) - (3n-1)(n+3)}{(n+3)(n+2)}.$$
Développons le numérateur :
$$(3n+2)(n+2) = 3n^2 + 6n + 2n + 4 = 3n^2 + 8n + 4,$$
$$(3n-1)(n+3) = 3n^2 + 9n - n - 3 = 3n^2 + 8n - 3.$$
Par soustraction,
$$(3n^2 + 8n + 4) - (3n^2 + 8n - 3) = 7.$$
Ainsi,
$$u_{n+1} - u_n = \dfrac{7}{(n+2)(n+3)}.$$
L'expression demandée en fonction de $n$ est donc $\dfrac{7}{(n+2)(n+3)}$, soit $7/((n+2)*(n+3))$.
Comme $7 > 0$ et $(n+2)(n+3) > 0$ pour tout $n \in \mathbb{N}$, on en déduit $u_{n+1} - u_n > 0$ : la suite $(u_n)$ est strictement croissante.`,
          skills: ["Sens de variation", "Calcul littéral", "Suites numériques"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n > 2,9$. On justifiera soigneusement la réponse.`,
          answer: { type: "numeric", value: 69, tolerance: 0 },
          points: 2.5,
          solution: r`Soit $n \in \mathbb{N}$. Comme $n + 2 > 0$, l'inégalité $u_n > 2,9$ équivaut à
$$3n - 1 > 2,9(n + 2) = 2,9n + 5,8.$$
En regroupant les termes en $n$ :
$$3n - 2,9n > 5,8 + 1 \iff 0,1n > 6,8 \iff n > 68.$$
Les entiers naturels solutions sont donc tous les entiers $n \geqslant 69$. Le plus petit d'entre eux est $n = 69$.
Vérifions les valeurs voisines : pour $n = 68$,
$$u_{68} = \dfrac{3 \times 68 - 1}{68 + 2} = \dfrac{203}{70} = 2,9,$$
donc $u_{68} > 2,9$ est faux (il y a égalité) ; pour $n = 69$,
$$u_{69} = \dfrac{3 \times 69 - 1}{69 + 2} = \dfrac{206}{71} \approx 2,9014 > 2,9.$$
Comme la suite est strictement croissante (question 2), tous les termes d'indice supérieur ou égal à $69$ vérifient aussi l'inégalité. Le plus petit entier cherché est donc $69$.`,
          skills: ["Inéquation", "Seuil", "Suites numériques"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Placement à intérêts composés
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Placement à intérêts composés",
      statement: r`Le 1er janvier 2026, une association place $1\,500$ € sur un livret rémunéré à intérêts composés, au taux annuel de $4\,\%$. Les intérêts de chaque année sont capitalisés le 1er janvier suivant, de sorte que le capital est multiplié par $1,04$ à chaque année écoulée. On note $u_n$ le capital, en euros, disponible le 1er janvier de l'année $2026 + n$. Ainsi, $u_0 = 1\,500$.`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Pour ce placement, parmi les quatre propositions suivantes, laquelle est vraie ?`,
          options: [
            r`La suite $(u_n)$ est arithmétique de raison $1,04$.`,
            r`La suite $(u_n)$ est géométrique de raison $1,04$.`,
            r`La suite $(u_n)$ est géométrique de raison $4$.`,
            r`La suite $(u_n)$ n'est ni arithmétique ni géométrique.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Par définition, le capital augmente de $4\,\%$ chaque année, donc pour tout entier naturel $n$,
$$u_{n+1} = u_n + \dfrac{4}{100}u_n = \left(1 + \dfrac{4}{100}\right)u_n = 1,04\,u_n.$$
Le rapport $\dfrac{u_{n+1}}{u_n} = 1,04$ est constant (et $u_n > 0$ pour tout $n$) : la suite $(u_n)$ est donc une suite géométrique de raison $q = 1,04$ et de premier terme $u_0 = 1\,500$. La proposition 2 est vraie.

Vérifions les autres propositions :
- la proposition 1 est fausse : $u_1 - u_0 = 1\,560 - 1\,500 = 60$, tandis que $u_2 - u_1 = 1\,622,40 - 1\,560 = 62,40 \neq 60$, donc la différence entre deux termes consécutifs n'est pas constante ;
- la proposition 3 est fausse : le rapport constant est $1,04$ et non $4$ (un taux de $4\,\%$ correspond à un coefficient multiplicateur de $1 + 0,04 = 1,04$) ;
- la proposition 4 est fausse puisque la suite est géométrique.

La seule proposition vraie est la deuxième.`,
          skills: ["Suite géométrique", "Pourcentages", "Modélisation"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Exprimer $u_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "1500*1.04^n", variable: "n" },
          points: 2,
          solution: r`La suite $(u_n)$ est géométrique de premier terme $u_0 = 1\,500$ et de raison $q = 1,04$. Pour tout entier naturel $n$,
$$u_n = u_0 \times q^n = 1\,500 \times 1,04^n.$$
L'expression demandée en fonction de $n$ est donc $1500*1.04^n$.
Vérification pour $n = 1$ : $1\,500 \times 1,04 = 1\,560$, ce qui correspond bien à une hausse de $4\,\%$ de $1\,500$ €. Pour $n = 2$ : $1\,500 \times 1,04^2 = 1\,500 \times 1,0816 = 1\,622,40$ €.`,
          skills: ["Terme général", "Suite géométrique"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n > 2\,500$. Interpréter ce résultat dans le contexte du placement.`,
          answer: { type: "numeric", value: 14, tolerance: 0 },
          points: 2.5,
          solution: r`Comme $1\,500 > 0$, l'inégalité $u_n > 2\,500$ équivaut à
$$1\,500 \times 1,04^n > 2\,500 \iff 1,04^n > \dfrac{2\,500}{1\,500} = \dfrac{5}{3}.$$
La suite $(1,04^n)$ est strictement croissante (car $1,04 > 1$), donc les entiers $n$ qui conviennent forment une classe de nombres consécutifs à partir d'un certain rang. Calculons les puissances de $1,04$ de proche en proche :
$$1,04^{10} \approx 1,4802, \qquad 1,04^{13} \approx 1,6651, \qquad 1,04^{14} \approx 1,7317.$$
Plus précisément,
$$u_{13} = 1\,500 \times 1,04^{13} \approx 2\,497,61 < 2\,500, \qquad u_{14} = 1\,500 \times 1,04^{14} \approx 2\,597,52 > 2\,500.$$
Le plus petit entier naturel $n$ tel que $u_n > 2\,500$ est donc $n = 14$.
Interprétation : c'est le 1er janvier de l'année $2026 + 14 = 2040$ que le capital dépassera pour la première fois $2\,500$ €.`,
          skills: ["Seuil", "Suite géométrique", "Modélisation"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Une suite définie comme une somme
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Une suite définie comme une somme",
      statement: r`Pour tout entier naturel $n$, on pose
$$w_n = 1 + \dfrac{1}{2} + \dfrac{1}{4} + \cdots + \dfrac{1}{2^n} = \sum_{k=0}^{n} \left(\dfrac{1}{2}\right)^k.$$
Ainsi, $w_0 = 1$, $w_1 = 1 + \dfrac{1}{2} = \dfrac{3}{2}$ et $w_2 = 1 + \dfrac{1}{2} + \dfrac{1}{4} = \dfrac{7}{4}$.`,
      questions: [
        {
          id: "7",
          label: "1.",
          prompt: r`Calculer $w_3$ sous forme de fraction irréductible, puis donner sa valeur décimale exacte.`,
          answer: { type: "numeric", value: 1.875, tolerance: 0 },
          points: 1.5,
          solution: r`Par définition,
$$w_3 = 1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8}.$$
On réduit au dénominateur commun $8$ :
$$w_3 = \dfrac{8}{8} + \dfrac{4}{8} + \dfrac{2}{8} + \dfrac{1}{8} = \dfrac{8 + 4 + 2 + 1}{8} = \dfrac{15}{8}.$$
La fraction est irréductible car $15 = 3 \times 5$ est premier avec $8 = 2^3$. Par ailleurs,
$$w_3 = \dfrac{15}{8} = \dfrac{1875}{1000} = 1,875.$$
La valeur exacte demandée est donc $\dfrac{15}{8} = 1,875$.`,
          skills: ["Somme de termes", "Fractions", "Puissances"],
        },
        {
          id: "8",
          label: "2.",
          prompt: r`Montrer que, pour tout entier naturel $n$, $w_n = 2 - \left(\dfrac{1}{2}\right)^n$. Donner l'expression de $w_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "2-(1/2)^n", variable: "n" },
          points: 2,
          solution: r`La somme $w_n = 1 + \dfrac{1}{2} + \cdots + \left(\dfrac{1}{2}\right)^n$ comporte $n + 1$ termes : ce sont les $n + 1$ premiers termes de la suite géométrique de premier terme $1$ et de raison $q = \dfrac{1}{2}$. Or, pour $q \neq 1$, la somme des termes consécutifs d'une suite géométrique de premier terme $u_0$ et de raison $q$ est
$$u_0 \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}.$$
Ici, le nombre de termes vaut $n + 1$, donc
$$w_n = 1 \times \dfrac{1 - \left(\dfrac{1}{2}\right)^{n+1}}{1 - \dfrac{1}{2}} = \dfrac{1 - \left(\dfrac{1}{2}\right)^{n+1}}{\dfrac{1}{2}} = 2\left(1 - \left(\dfrac{1}{2}\right)^{n+1}\right).$$
Or $\left(\dfrac{1}{2}\right)^{n+1} = \dfrac{1}{2} \times \left(\dfrac{1}{2}\right)^n$, donc
$$w_n = 2 - 2 \times \dfrac{1}{2} \times \left(\dfrac{1}{2}\right)^n = 2 - \left(\dfrac{1}{2}\right)^n.$$
L'expression demandée est donc $2 - (1/2)^n$.
Vérification : pour $n = 3$, on retrouve $2 - \left(\dfrac{1}{2}\right)^3 = 2 - \dfrac{1}{8} = \dfrac{15}{8}$, ce qui est bien $w_3$.`,
          skills: ["Somme de termes", "Suite géométrique", "Terme général"],
        },
        {
          id: "9",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes concernant la suite $(w_n)$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $w_{n+1} - w_n = \left(\dfrac{1}{2}\right)^{n+1}$.`,
            r`La suite $(w_n)$ est strictement croissante.`,
            r`La suite $(w_n)$ est majorée par $\dfrac{3}{2}$.`,
            r`Pour tout entier naturel $n$, $w_n < 2$.`,
            r`Pour tout entier naturel $n$, $w_n \geqslant 2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`En admettant le résultat de la question 2, on a $w_n = 2 - \left(\dfrac{1}{2}\right)^n$ pour tout $n \in \mathbb{N}$.

- Affirmation 1 : par définition de $w_{n+1}$,
$$w_{n+1} - w_n = \left(1 + \dfrac{1}{2} + \cdots + \left(\dfrac{1}{2}\right)^n + \left(\dfrac{1}{2}\right)^{n+1}\right) - \left(1 + \dfrac{1}{2} + \cdots + \left(\dfrac{1}{2}\right)^n\right) = \left(\dfrac{1}{2}\right)^{n+1}.$$
L'affirmation 1 est vraie.
- Affirmation 2 : pour tout $n$, $\left(\dfrac{1}{2}\right)^{n+1} > 0$, donc $w_{n+1} - w_n > 0$ : la suite $(w_n)$ est strictement croissante. L'affirmation 2 est vraie.
- Affirmation 3 : $w_2 = \dfrac{7}{4} = 1,75 > 1,5 = \dfrac{3}{2}$, donc la suite n'est pas majorée par $\dfrac{3}{2}$. L'affirmation 3 est fausse.
- Affirmation 4 : pour tout $n$, $\left(\dfrac{1}{2}\right)^n > 0$, donc $w_n = 2 - \left(\dfrac{1}{2}\right)^n < 2$. L'affirmation 4 est vraie.
- Affirmation 5 : $w_0 = 1 < 2$, donc l'affirmation est fausse (et plus généralement $w_n < 2$ pour tout $n$).

Les affirmations vraies sont donc les affirmations 1, 2 et 4. On observe ainsi que la suite $(w_n)$ est croissante et majorée par $2$ : on conjecture que $w_n$ s'approche de $2$ lorsque $n$ devient grand, sans jamais l'atteindre.`,
          skills: ["Sens de variation", "Majoration", "Conjecture de limite"],
        },
        {
          id: "10",
          label: "4.",
          prompt: r`On pose $S_n = w_0 + w_1 + \cdots + w_n$. En admettant que $w_k = 2 - \left(\dfrac{1}{2}\right)^k$ pour tout entier $k$, calculer $S_3$ (donner la valeur exacte).`,
          answer: { type: "numeric", value: 6.125, tolerance: 0 },
          points: 2,
          solution: r`On a $w_0 = 2 - 1 = 1$, $w_1 = 2 - \dfrac{1}{2} = \dfrac{3}{2}$, $w_2 = 2 - \dfrac{1}{4} = \dfrac{7}{4}$ et $w_3 = 2 - \dfrac{1}{8} = \dfrac{15}{8}$. Donc
$$S_3 = w_0 + w_1 + w_2 + w_3 = 1 + \dfrac{3}{2} + \dfrac{7}{4} + \dfrac{15}{8}.$$
Réduisons au dénominateur commun $8$ :
$$S_3 = \dfrac{8}{8} + \dfrac{12}{8} + \dfrac{14}{8} + \dfrac{15}{8} = \dfrac{8 + 12 + 14 + 15}{8} = \dfrac{49}{8}.$$
Or $\dfrac{49}{8} = \dfrac{6125}{1000} = 6,125$.
On peut aussi calculer plus rapidement : $S_3 = \sum_{k=0}^{3}\left(2 - \left(\dfrac{1}{2}\right)^k\right) = 4 \times 2 - \left(1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8}\right) = 8 - \dfrac{15}{8} = \dfrac{64 - 15}{8} = \dfrac{49}{8}$.
La valeur exacte demandée est donc $S_3 = \dfrac{49}{8} = 6,125$.`,
          skills: ["Somme de termes", "Suite géométrique", "Calcul fractionnaire"],
        },
      ],
    },
  ],
};

export default exam;
