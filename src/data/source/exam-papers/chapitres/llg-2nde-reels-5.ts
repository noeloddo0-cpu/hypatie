import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres et calculs n°5.
 * Trois exercices : automatismes exigeants sur les radicaux (4,5 pts) ;
 * majorations, inéquation avec valeur absolue et inégalité triangulaire
 * (6,5 pts) ; problème sur le nombre d'or avec une question pour aller plus
 * loin (9 pts). Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-reels-5",
  levelId: "seconde",
  chapterId: "2nde-reels",
  title: "Devoir type LLG / Henry-IV — Nombres et calculs (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : radicaux et automatismes exigeants, majorations et inégalité triangulaire, problème sur le nombre d'or avec une question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racines carrées",
    "Valeur absolue",
    "Majoration",
    "Nombre d'or",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants : radicaux et valeur absolue",
      statement: r`Cet exercice demande de la précision dans le calcul et dans le signe des expressions. On rappelle que pour tout réel $u$, $\sqrt{u^{2}} = |u|$, et que pour tous réels $a$ et $b$ avec $b \neq 0$, $\dfrac{\sqrt{a^{2}}}{\sqrt{b^{2}}} = \left|\dfrac{a}{b}\right|$. Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tous réels $a$ et $b$ avec $b \neq 0$, le nombre $\sqrt{\dfrac{a^{2}}{b^{2}}}$ est égal à :`,
          options: [
            r`$\dfrac{a}{b}$`,
            r`$\left|\dfrac{a}{b}\right|$`,
            r`$\dfrac{|a|}{b}$`,
            r`$-\dfrac{a}{b}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Pour $b \neq 0$, le quotient $\dfrac{a^{2}}{b^{2}}$ est positif ou nul (c'est le carré de $\dfrac{a}{b}$). Écrivons
$$\dfrac{a^{2}}{b^{2}} = \left(\dfrac{a}{b}\right)^{2}.$$
Pour tout réel $u$, $\sqrt{u^{2}} = |u|$, donc en prenant $u = \dfrac{a}{b}$ :
$$\sqrt{\dfrac{a^{2}}{b^{2}}} = \left|\dfrac{a}{b}\right|.$$

Testons les autres propositions avec $a = 2$ et $b = -3$ : alors $\sqrt{\dfrac{a^{2}}{b^{2}}} = \sqrt{\dfrac{4}{9}} = \dfrac{2}{3}$.
- $\dfrac{a}{b} = -\dfrac{2}{3} \neq \dfrac{2}{3}$ : la première proposition est fausse.
- $\dfrac{|a|}{b} = \dfrac{2}{-3} = -\dfrac{2}{3} \neq \dfrac{2}{3}$ : la troisième proposition est fausse (elle oublie que $b$ peut être négatif).
- Pour la quatrième proposition, prenons cette fois $a = 2$ et $b = 3$ : alors $-\dfrac{a}{b} = -\dfrac{2}{3}$, tandis que $\sqrt{\dfrac{a^{2}}{b^{2}}} = \dfrac{2}{3}$. La quatrième proposition est donc fausse elle aussi.

La bonne réponse est donc $\left|\dfrac{a}{b}\right|$.`,
          skills: ["Racines carrées", "Valeur absolue", "Quotient"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Simplifier le nombre $\sqrt{7 - 4\sqrt{3}} + \sqrt{7 + 4\sqrt{3}}$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons à écrire $7 - 4\sqrt{3}$ et $7 + 4\sqrt{3}$ comme des carrés. Posons $a = 2$ et $b = \sqrt{3}$ : alors $a^{2} + b^{2} = 4 + 3 = 7$ et $2ab = 4\sqrt{3}$. Ainsi
$$\left(2 - \sqrt{3}\right)^{2} = 4 - 4\sqrt{3} + 3 = 7 - 4\sqrt{3}, \qquad \left(2 + \sqrt{3}\right)^{2} = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}.$$

Comme $2 > \sqrt{3}$ (car $4 > 3$), on a $2 - \sqrt{3} > 0$, et bien sûr $2 + \sqrt{3} > 0$. Donc
$$\sqrt{7 - 4\sqrt{3}} = \sqrt{\left(2 - \sqrt{3}\right)^{2}} = 2 - \sqrt{3}, \qquad \sqrt{7 + 4\sqrt{3}} = \sqrt{\left(2 + \sqrt{3}\right)^{2}} = 2 + \sqrt{3}.$$

En additionnant :
$$\sqrt{7 - 4\sqrt{3}} + \sqrt{7 + 4\sqrt{3}} = \left(2 - \sqrt{3}\right) + \left(2 + \sqrt{3}\right) = 4.$$

Contrôle numérique : $\sqrt{3} \approx 1{,}732$, donc $7 - 4\sqrt{3} \approx 0{,}072$ et $7 + 4\sqrt{3} \approx 13{,}928$ ; leurs racines valent environ $0{,}268$ et $3{,}732$, dont la somme est bien $4$. La valeur exacte cherchée est $4$.`,
          skills: ["Radicaux imbriqués", "Identités remarquables", "Valeur absolue"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x \geqslant 3$, simplifier l'expression $\sqrt{(x - 2)^{2}} + |x - 3|$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-5", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x$, $\sqrt{(x - 2)^{2}} = |x - 2|$. L'expression devient donc
$$|x - 2| + |x - 3|.$$

Pour tout réel $x \geqslant 3$ :
- $x - 2 \geqslant 1 > 0$, donc $|x - 2| = x - 2$ ;
- $x - 3 \geqslant 0$, donc $|x - 3| = x - 3$.

En additionnant :
$$\sqrt{(x - 2)^{2}} + |x - 3| = (x - 2) + (x - 3) = 2x - 5.$$

Contrôle pour $x = 3$ : $\sqrt{1^{2}} + |0| = 1$ et $2 \times 3 - 5 = 1$. Pour $x = 5$ : $\sqrt{3^{2}} + |2| = 3 + 2 = 5$ et $2 \times 5 - 5 = 5$.

L'expression simplifiée est donc $2x - 5$.`,
          skills: ["Racines carrées", "Valeur absolue", "Simplification"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Majorations, inégalité triangulaire et valeur absolue",
      statement: r`Dans cet exercice, $x$, $u$ et $v$ désignent des réels. On rappelle l'inégalité triangulaire : pour tous réels $u$ et $v$,
$$|u + v| \leqslant |u| + |v|,$$
et l'inégalité triangulaire renversée : pour tous réels $u$ et $v$,
$$|u| - |v| \leqslant |u - v|.$$
On rappelle enfin que $|uv| = |u| \times |v|$ pour tous réels $u$ et $v$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la plus petite constante $M$ telle que $|x^{2} - 4| \leqslant M$ pour tout réel $x$ vérifiant $|x - 2| \leqslant 0{,}1$.`,
          answer: { type: "numeric", value: 0.41 },
          points: 1.75,
          solution: r`Factorisons $x^{2} - 4$ à l'aide de l'identité $u^{2} - v^{2} = (u - v)(u + v)$ :
$$x^{2} - 4 = (x - 2)(x + 2).$$
En passant aux valeurs absolues et en utilisant $|uv| = |u| \times |v|$ :
$$\left|x^{2} - 4\right| = |x - 2| \times |x + 2|.$$

Par hypothèse, $|x - 2| \leqslant 0{,}1$. Majorons le second facteur en écrivant $x + 2 = (x - 2) + 4$ et en utilisant l'inégalité triangulaire :
$$|x + 2| = |(x - 2) + 4| \leqslant |x - 2| + |4| \leqslant 0{,}1 + 4 = 4{,}1.$$
On en déduit
$$\left|x^{2} - 4\right| = |x - 2| \times |x + 2| \leqslant 0{,}1 \times 4{,}1 = 0{,}41.$$
Donc $M = 0{,}41$ convient.

Montrons que c'est la plus petite constante possible : pour $x = 2{,}1$, on a $|x - 2| = |0{,}1| = 0{,}1 \leqslant 0{,}1$, et
$$\left|x^{2} - 4\right| = |2{,}1^{2} - 4| = |4{,}41 - 4| = 0{,}41.$$
La valeur $0{,}41$ est donc atteinte, ce qui interdit toute majoration par une constante strictement inférieure. La plus petite constante $M$ est donc $M = 0{,}41$.

Remarquons que la majoration $|x + 2| \leqslant 4{,}1$ est elle-même optimale, et que la valeur $x = 2{,}1$ correspond au bord de l'intervalle $\left[1{,}9\,;\,2{,}1\right]$.`,
          skills: ["Majoration", "Valeur absolue", "Inégalité triangulaire", "Optimalité"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x + 2| \leqslant 3x - 1$, puis donner le plus petit entier relatif solution.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Une valeur absolue étant toujours positive ou nulle, l'inéquation ne peut être vérifiée que si le second membre est positif ou nul :
$$3x - 1 \geqslant 0 \iff x \geqslant \dfrac{1}{3}.$$

Sous cette condition, l'inéquation $|x + 2| \leqslant 3x - 1$ équivaut à l'encadrement
$$-(3x - 1) \leqslant x + 2 \leqslant 3x - 1.$$

Étudions les deux inégalités séparément.

- À gauche : $-3x + 1 \leqslant x + 2$, soit $-1 \leqslant 4x$, c'est-à-dire $x \geqslant -\dfrac{1}{4}$.
- À droite : $x + 2 \leqslant 3x - 1$, soit $3 \leqslant 2x$, c'est-à-dire $x \geqslant \dfrac{3}{2}$.

Les conditions à réunir sont donc $x \geqslant \dfrac{1}{3}$, $x \geqslant -\dfrac{1}{4}$ et $x \geqslant \dfrac{3}{2}$. Comme $\dfrac{3}{2} > \dfrac{1}{3} > -\dfrac{1}{4}$, elles équivalent à la seule condition
$$x \geqslant \dfrac{3}{2}.$$
L'ensemble des solutions est donc $S = \left[\dfrac{3}{2}\,;\,+\infty\right[$.

Le plus petit entier relatif appartenant à $S$ est donc $2$.

Vérification : pour $x = 2$, $|2 + 2| = 4$ et $3 \times 2 - 1 = 5$, donc $4 \leqslant 5$ : $x = 2$ convient. Pour $x = 1$, $|1 + 2| = 3$ et $3 \times 1 - 1 = 2$, donc $3 \leqslant 2$ est faux : $x = 1$ ne convient pas.`,
          skills: ["Valeur absolue", "Inéquation", "Disjonction de cas"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout réel $x$, on pose $h(x) = |x - 1| - |x + 3|$. Déterminer la valeur maximale de $h(x)$ lorsque $x$ décrit $\mathbb{R}$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Écrivons $x - 1 = (x + 3) - 4$. L'inégalité triangulaire donne
$$|x - 1| = |(x + 3) + (-4)| \leqslant |x + 3| + |-4| = |x + 3| + 4,$$
d'où, en retranchant $|x + 3|$ aux deux membres :
$$h(x) = |x - 1| - |x + 3| \leqslant 4.$$
Ainsi $4$ majore $h(x)$ pour tout réel $x$.

Montrons que la valeur $4$ est atteinte : pour tout réel $x \leqslant -3$, on a $x - 1 \leqslant -4 < 0$ et $x + 3 \leqslant 0$, donc
$$h(x) = (1 - x) - (-x - 3) = 1 - x + x + 3 = 4.$$
Par exemple $h(-3) = |-4| - |0| = 4$.

La valeur maximale de $h(x)$ sur $\mathbb{R}$ est donc $4$. (On montrerait de même que la valeur minimale est $-4$, atteinte pour $x \geqslant 1$.)`,
          skills: ["Valeur absolue", "Inégalité triangulaire", "Majoration", "Disjonction de cas"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tous réels $x$ et $y$, l'égalité $|x + y| = |x| + |y|$ est vraie si et seulement si :`,
          options: [
            r`$xy \geqslant 0$`,
            r`$xy > 0$`,
            r`$x = y$`,
            r`$xy \leqslant 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Les deux membres de l'égalité $|x + y| = |x| + |y|$ sont positifs ou nuls. Deux nombres positifs sont égaux si et seulement si leurs carrés sont égaux. Or
$$|x + y|^{2} = (x + y)^{2} = x^{2} + 2xy + y^{2}$$
et
$$\left(|x| + |y|\right)^{2} = |x|^{2} + 2|x||y| + |y|^{2} = x^{2} + 2|xy| + y^{2}.$$
Ainsi
$$|x + y| = |x| + |y| \iff x^{2} + 2xy + y^{2} = x^{2} + 2|xy| + y^{2} \iff xy = |xy|.$$

Or $xy = |xy|$ signifie que $xy \geqslant 0$ (si $xy$ est négatif, $|xy| = -xy > xy$). L'égalité est donc vraie si et seulement si $xy \geqslant 0$.

Examinons les autres propositions :
- $xy > 0$ est une condition suffisante mais pas nécessaire : pour $x = 0$ et $y = 2$, on a $xy = 0$ et pourtant $|0 + 2| = 2 = |0| + |2|$.
- $x = y$ n'est pas nécessaire : avec $x = 1$ et $y = 2$, on a $|1 + 2| = 3 = |1| + |2|$ alors que $x \neq y$.
- $xy \leqslant 0$ est la condition d'égalité de l'inégalité triangulaire « dans l'autre sens » : si $xy < 0$, alors $|x + y| < |x| + |y|$ (sauf si l'un des deux est nul).

La bonne réponse est donc $xy \geqslant 0$.`,
          skills: ["Valeur absolue", "Inégalité triangulaire", "Équivalence"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : le nombre d'or",
      statement: r`Dans tout ce problème, on pose
$$\varphi = \dfrac{1 + \sqrt{5}}{2}$$
(le nombre d'or). On admet que $\sqrt{5}$ est irrationnel. On rappelle que pour tous réels $a, b \geqslant 0$, $\sqrt{a}\sqrt{b} = \sqrt{ab}$ et que $\left(\sqrt{5}\right)^{2} = 5$. Sauf mention contraire, les valeurs demandées seront données sous forme exacte.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que $\varphi^{2} = \varphi + 1$, puis en déduire l'écriture de $\varphi^{4}$ sous la forme $a\varphi + b$ avec $a$ et $b$ entiers. Donner la valeur exacte de $\varphi^{4}$.`,
          answer: { type: "numeric", value: (7 + 3 * Math.sqrt(5)) / 2 },
          points: 1.5,
          solution: r`Calculons $\varphi^{2}$ :
$$\varphi^{2} = \left(\dfrac{1 + \sqrt{5}}{2}\right)^{2} = \dfrac{1 + 2\sqrt{5} + \left(\sqrt{5}\right)^{2}}{4} = \dfrac{1 + 2\sqrt{5} + 5}{4} = \dfrac{6 + 2\sqrt{5}}{4} = \dfrac{3 + \sqrt{5}}{2}.$$
D'autre part,
$$\varphi + 1 = \dfrac{1 + \sqrt{5}}{2} + 1 = \dfrac{1 + \sqrt{5} + 2}{2} = \dfrac{3 + \sqrt{5}}{2}.$$
Ainsi $\varphi^{2} = \varphi + 1$.

Pour $\varphi^{4}$, élevons cette égalité au carré :
$$\varphi^{4} = \left(\varphi^{2}\right)^{2} = (\varphi + 1)^{2} = \varphi^{2} + 2\varphi + 1.$$
En remplaçant $\varphi^{2}$ par $\varphi + 1$ :
$$\varphi^{4} = (\varphi + 1) + 2\varphi + 1 = 3\varphi + 2.$$
Ainsi $a = 3$ et $b = 2$. La valeur exacte de $\varphi^{4}$ est donc
$$\varphi^{4} = 3 \times \dfrac{1 + \sqrt{5}}{2} + 2 = \dfrac{3 + 3\sqrt{5} + 4}{2} = \dfrac{7 + 3\sqrt{5}}{2}.$$

Contrôle numérique : $\sqrt{5} \approx 2{,}236$, donc $\varphi^{4} \approx \dfrac{7 + 6{,}708}{2} \approx 6{,}854$. On vérifie aussi que $\varphi \approx 1{,}618$ et $\varphi^{4} \approx 1{,}618^{4} \approx 6{,}854$.`,
          skills: ["Calcul algébrique", "Identités remarquables", "Puissances"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $\dfrac{1}{\varphi} = \varphi - 1$, puis calculer la valeur exacte de $\dfrac{1}{\varphi^{2}}$.`,
          answer: { type: "numeric", value: (3 - Math.sqrt(5)) / 2 },
          points: 1.5,
          solution: r`D'après la question 8, $\varphi^{2} = \varphi + 1$, donc en retranchant $\varphi$ :
$$\varphi^{2} - \varphi = 1, \qquad \text{soit} \qquad \varphi(\varphi - 1) = 1.$$
Comme $\varphi > 0$ (c'est le quotient de deux nombres strictement positifs), on peut diviser par $\varphi$ :
$$\varphi - 1 = \dfrac{1}{\varphi}.$$

Pour $\dfrac{1}{\varphi^{2}}$, élevons cette égalité au carré :
$$\dfrac{1}{\varphi^{2}} = (\varphi - 1)^{2} = \varphi^{2} - 2\varphi + 1.$$
En remplaçant $\varphi^{2}$ par $\varphi + 1$ :
$$\dfrac{1}{\varphi^{2}} = (\varphi + 1) - 2\varphi + 1 = 2 - \varphi.$$
Enfin,
$$\dfrac{1}{\varphi^{2}} = 2 - \dfrac{1 + \sqrt{5}}{2} = \dfrac{4 - 1 - \sqrt{5}}{2} = \dfrac{3 - \sqrt{5}}{2}.$$

Contrôle numérique : $\varphi^{-2} \approx \dfrac{3 - 2{,}236}{2} \approx 0{,}382$, et $1 / 1{,}618^{2} \approx 0{,}382$. La valeur exacte cherchée est $\dfrac{3 - \sqrt{5}}{2}$.`,
          skills: ["Calcul algébrique", "Inverse", "Valeur exacte"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies.`,
          options: [
            r`$\varphi^{2} = \varphi + 1$`,
            r`$\varphi^{3} = 2\varphi + 1$`,
            r`$\varphi^{4} = 3\varphi + 2$`,
            r`$\varphi = \dfrac{\sqrt{5} - 1}{2}$`,
            r`$\varphi < \dfrac{8}{5}$`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Reprenons les résultats des questions 8 et 9.

- Proposition 1 (vraie) : c'est l'identité $\varphi^{2} = \varphi + 1$ démontrée à la question 8.

- Proposition 2 (vraie) : $\varphi^{3} = \varphi \times \varphi^{2} = \varphi(\varphi + 1) = \varphi^{2} + \varphi = (\varphi + 1) + \varphi = 2\varphi + 1$.

- Proposition 3 (vraie) : c'est l'identité $\varphi^{4} = 3\varphi + 2$ démontrée à la question 8.

- Proposition 4 (fausse) : d'après la question 9, $\dfrac{\sqrt{5} - 1}{2} = \dfrac{1 + \sqrt{5}}{2} - 1 = \varphi - 1 = \dfrac{1}{\varphi}$, et non $\varphi$. Numériquement, $\dfrac{\sqrt{5} - 1}{2} \approx 0{,}618$ alors que $\varphi \approx 1{,}618$.

- Proposition 5 (fausse) : comparons $\varphi$ et $\dfrac{8}{5}$. Comme les deux nombres sont positifs,
$$\varphi > \dfrac{8}{5} \iff \dfrac{1 + \sqrt{5}}{2} > \dfrac{8}{5} \iff 5\left(1 + \sqrt{5}\right) > 16 \iff 5\sqrt{5} > 11.$$
En élevant au carré (les deux membres sont positifs) : $25 \times 5 = 125 > 121 = 11^{2}$. Cette dernière inégalité est vraie, donc $\varphi > \dfrac{8}{5} = 1{,}6$. La proposition $\varphi < \dfrac{8}{5}$ est fausse (on vérifie bien que $\varphi \approx 1{,}618 > 1{,}6$).

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Calcul algébrique", "Puissances", "Comparaison"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On veut démontrer que $\varphi$ est irrationnel. On suppose par l'absurde que $\varphi = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^{*}$. Laquelle des égalités suivantes permet de conclure que $\sqrt{5}$ est rationnel, en contradiction avec le résultat admis ?`,
          options: [
            r`$\sqrt{5} = \dfrac{2p - q}{q}$`,
            r`$\sqrt{5} = \dfrac{2p + q}{q}$`,
            r`$\sqrt{5} = \dfrac{p - 2q}{q}$`,
            r`$\sqrt{5} = \dfrac{2q - p}{q}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Partons de l'hypothèse $\varphi = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^{*}$ (donc $q \neq 0$). Par définition de $\varphi$ :
$$\dfrac{1 + \sqrt{5}}{2} = \dfrac{p}{q}.$$
Multiplions les deux membres par $2$ :
$$1 + \sqrt{5} = \dfrac{2p}{q}.$$
Isolons $\sqrt{5}$ :
$$\sqrt{5} = \dfrac{2p}{q} - 1 = \dfrac{2p}{q} - \dfrac{q}{q} = \dfrac{2p - q}{q}.$$

Ainsi $\sqrt{5}$ s'écrit comme le quotient de deux entiers, avec un dénominateur $q$ non nul : $\sqrt{5}$ serait rationnel, ce qui contredit le résultat admis. L'hypothèse $\varphi \in \mathbb{Q}$ est donc absurde, et $\varphi$ est irrationnel. C'est la première proposition qui permet cette conclusion.

Vérifions que les autres égalités ne peuvent pas être vraies : puisque $\varphi = \dfrac{p}{q}$ et $\varphi^{2} = \varphi + 1$,
- $\dfrac{2p + q}{q} = 2\varphi + 1 = \varphi^{3} = 2 + \sqrt{5} \neq \sqrt{5}$ ;
- $\dfrac{p - 2q}{q} = \varphi - 2 = \dfrac{\sqrt{5} - 3}{2} \neq \sqrt{5}$ ;
- $\dfrac{2q - p}{q} = 2 - \varphi = \dfrac{3 - \sqrt{5}}{2} \neq \sqrt{5}$.

Seule la première égalité est donc correcte.`,
          skills: ["Raisonnement par l'absurde", "Rationnels et irrationnels", "Calcul algébrique"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour aller plus loin. Pour tout entier $n \geqslant 1$, on peut écrire $\varphi^{n} = a_n \varphi + b_n$ où $a_n$ et $b_n$ sont des entiers naturels ; ainsi $a_1 = 1$, $b_1 = 0$ et $a_2 = 1$, $b_2 = 1$. Déterminer le plus petit entier $n \geqslant 1$ tel que $\varphi^{n} > 100$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2.75,
          solution: r`Cherchons d'abord comment passent les coefficients $(a_n\,;\,b_n)$ à l'étape suivante. Si $\varphi^{n} = a_n\varphi + b_n$, alors, en multipliant par $\varphi$ et en utilisant $\varphi^{2} = \varphi + 1$ :
$$\varphi^{n+1} = \varphi^{n} \times \varphi = \left(a_n\varphi + b_n\right)\varphi = a_n\varphi^{2} + b_n\varphi = a_n(\varphi + 1) + b_n\varphi = (a_n + b_n)\varphi + a_n.$$
Ainsi
$$a_{n+1} = a_n + b_n \qquad \text{et} \qquad b_{n+1} = a_n.$$

Calculons de proche en proche, en partant de $(a_1\,;\,b_1) = (1\,;\,0)$ :

- $n = 1$ : $(a_1\,;\,b_1) = (1\,;\,0)$, $\varphi^{1} \approx 1{,}618$ ;
- $n = 2$ : $(a_2\,;\,b_2) = (1\,;\,1)$, $\varphi^{2} \approx 2{,}618$ ;
- $n = 3$ : $(a_3\,;\,b_3) = (2\,;\,1)$, $\varphi^{3} \approx 4{,}236$ ;
- $n = 4$ : $(a_4\,;\,b_4) = (3\,;\,2)$, $\varphi^{4} \approx 6{,}854$ ;
- $n = 5$ : $(a_5\,;\,b_5) = (5\,;\,3)$, $\varphi^{5} \approx 11{,}090$ ;
- $n = 6$ : $(a_6\,;\,b_6) = (8\,;\,5)$, $\varphi^{6} \approx 17{,}944$ ;
- $n = 7$ : $(a_7\,;\,b_7) = (13\,;\,8)$, $\varphi^{7} \approx 29{,}034$ ;
- $n = 8$ : $(a_8\,;\,b_8) = (21\,;\,13)$, $\varphi^{8} \approx 46{,}979$ ;
- $n = 9$ : $(a_9\,;\,b_9) = (34\,;\,21)$, $\varphi^{9} \approx 76{,}013$ ;
- $n = 10$ : $(a_{10}\,;\,b_{10}) = (55\,;\,34)$, $\varphi^{10} \approx 122{,}992$.

Justifions les comparaisons avec $100$ sans calculatrice. D'une part, $\varphi < 1{,}62$, car $1 + \sqrt{5} < 3{,}24 \iff \sqrt{5} < 2{,}24$, ce qui est vrai puisque $2{,}24^{2} = 5{,}0176 > 5$. Donc
$$\varphi^{9} = 34\varphi + 21 < 34 \times 1{,}62 + 21 = 55{,}08 + 21 = 76{,}08 < 100.$$
D'autre part, $\varphi > 1{,}6$, car $1 + \sqrt{5} > 3{,}2 \iff \sqrt{5} > 2{,}2$, ce qui est vrai puisque $2{,}2^{2} = 4{,}84 < 5$. Donc
$$\varphi^{10} = 55\varphi + 34 > 55 \times 1{,}6 + 34 = 88 + 34 = 122 > 100.$$

Enfin, comme $\varphi > 1$, la suite des puissances $\varphi^{n}$ est strictement croissante : pour tout $n \leqslant 9$, $\varphi^{n} \leqslant \varphi^{9} < 100$. Le plus petit entier $n$ tel que $\varphi^{n} > 100$ est donc $n = 10$.`,
          skills: ["Récurrence", "Majoration", "Puissances", "Comparaison"],
        },
      ],
    },
  ],
};

export default exam;
