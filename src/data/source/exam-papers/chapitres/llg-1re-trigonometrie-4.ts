import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Trigonométrie n°4 (problème de synthèse).
 * 1. Réinvestissement du second degré : 2cos^2(x) + cos(x) - 1 = 0 ;
 * 2. Triangle quelconque : formule d'Al-Kashi, aire et synthèse ;
 * 3. Mise sous la forme A cos(x - phi) de f(x) = cos(x) + sin(x), maximum et équation f(x) = 1.
 */
const exam: Exam = {
  id: "llg-1re-trigonometrie-4",
  levelId: "premiere",
  chapterId: "1re-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Trigonométrie (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du second degré avec l'équation 2cos²x + cos x - 1 = 0, triangle quelconque étudié par la formule d'Al-Kashi et calcul d'aire, mise sous la forme A cos(x - φ) de cos x + sin x, maximum et équation f(x) = 1. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Trigonométrie", "Second degré", "Al-Kashi", "Formules d'addition"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : second degré et trigonométrie",
      statement: r`Cet exercice réinvestit la résolution des équations du second degré. On considère l'équation
$$(E) : \quad 2\cos^2 x + \cos x - 1 = 0.$$
Pour résoudre $(E)$, on pose $X = \cos x$ ; l'équation devient alors une équation du second degré en $X$. On rappelle que, pour tout réel $x$, $-1 \leqslant \cos x \leqslant 1$, que $\cos\left(\dfrac{\pi}{3}\right) = \dfrac{1}{2}$ et que $\cos\pi = -1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $2X^2 + X - 1 = 0$. Donner la plus grande des deux solutions.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons le discriminant du trinôme $2X^2 + X - 1$ :
$$\Delta = b^2 - 4ac = 1^2 - 4 \times 2 \times (-1) = 1 + 8 = 9.$$
Comme $\Delta = 9 > 0$, l'équation admet deux solutions réelles distinctes :
$$X_1 = \dfrac{-b - \sqrt{\Delta}}{2a} = \dfrac{-1 - 3}{2 \times 2} = \dfrac{-4}{4} = -1,$$
$$X_2 = \dfrac{-b + \sqrt{\Delta}}{2a} = \dfrac{-1 + 3}{2 \times 2} = \dfrac{2}{4} = \dfrac{1}{2}.$$
On peut vérifier par le produit et la somme des racines : $X_1 X_2 = -1 \times \dfrac{1}{2} = -\dfrac{1}{2} = \dfrac{c}{a}$ et $X_1 + X_2 = -1 + \dfrac{1}{2} = -\dfrac{1}{2} = -\dfrac{b}{a}$. Les solutions sont donc $-1$ et $\dfrac{1}{2}$ ; la plus grande est $\dfrac{1}{2}$.`,
          skills: ["Second degré", "Discriminant", "Réinvestissement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos x = -1$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left\{\pi\right\}$`,
            r`$\left\{0\right\}$`,
            r`$\left\{\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right\}$`,
            r`$\left\{0\,;\,\pi\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Sur le cercle trigonométrique, $\cos x = -1$ signifie que le point $M(x)$ a pour abscisse $-1$ : c'est le point de coordonnées $(-1\,;\,0)$, associé à l'angle $\pi$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \pi + 2k\pi, \qquad k \in \mathbb{Z}.$$
Dans l'intervalle $[0\,;\,2\pi[$, la seule valeur convenable est obtenue pour $k = 0$, soit $x = \pi$. Pour $k = -1$, on obtient $-\pi$, hors intervalle, et pour $k = 1$, on obtient $3\pi > 2\pi$. L'ensemble des solutions est donc $\left\{\pi\right\}$ : la première proposition est vraie.

Les autres propositions sont fausses : $\cos 0 = 1 \neq -1$ ; $\cos\dfrac{\pi}{2} = \cos\dfrac{3\pi}{2} = 0$ ; la quatrième contient $0$, qui ne convient pas.`,
          skills: ["Équation cos x = a", "Cercle trigonométrique", "Intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant les solutions de l'équation $2X^2 + X - 1 = 0$ obtenues à la question 1, parmi les valeurs suivantes, lesquelles sont solutions de l'équation $(E)$ dans l'intervalle $[0\,;\,2\pi[$ ?`,
          options: [
            r`$\dfrac{\pi}{3}$`,
            r`$\dfrac{\pi}{2}$`,
            r`$\pi$`,
            r`$\dfrac{5\pi}{3}$`,
            r`$\dfrac{3\pi}{2}$`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`Avec $X = \cos x$, l'équation $(E)$ s'écrit $2X^2 + X - 1 = 0$. D'après la question 1, les solutions en $X$ sont $X = -1$ et $X = \dfrac{1}{2}$. Il faut donc résoudre :
$$\cos x = -1 \quad \text{ou} \quad \cos x = \dfrac{1}{2}.$$
- $\cos x = -1$ donne $x = \pi + 2k\pi$ ; dans $[0\,;\,2\pi[$, la seule solution est $x = \pi$.
- $\cos x = \dfrac{1}{2}$ donne $x = \dfrac{\pi}{3} + 2k\pi$ ou $x = -\dfrac{\pi}{3} + 2k\pi$ ; dans $[0\,;\,2\pi[$, on obtient $x = \dfrac{\pi}{3}$ et $x = -\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$.

L'ensemble des solutions de $(E)$ dans $[0\,;\,2\pi[$ est donc
$$S = \left\{\dfrac{\pi}{3}\,;\,\pi\,;\,\dfrac{5\pi}{3}\right\}.$$
Parmi les valeurs proposées, les solutions sont $\dfrac{\pi}{3}$, $\pi$ et $\dfrac{5\pi}{3}$ : les première, troisième et quatrième propositions sont vraies.

Vérifions les deux autres : pour $x = \dfrac{\pi}{2}$, on a $\cos x = 0$ et $2 \times 0^2 + 0 - 1 = -1 \neq 0$ ; pour $x = \dfrac{3\pi}{2}$, on a aussi $\cos x = 0$, donc $2\cos^2 x + \cos x - 1 = -1 \neq 0$. Ces deux valeurs ne sont pas solutions.`,
          skills: ["Changement de variable", "Second degré", "Équation trigonométrique", "Sélection des solutions"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En admettant les solutions de l'équation $(E)$ obtenues à la question précédente, calculer la somme des solutions de $(E)$ appartenant à l'intervalle $[0\,;\,2\pi[$. Donner cette somme en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: 3 * Math.PI },
          points: 1.5,
          solution: r`D'après la question précédente, les solutions de $(E)$ dans $[0\,;\,2\pi[$ sont
$$x_1 = \dfrac{\pi}{3}, \qquad x_2 = \pi, \qquad x_3 = \dfrac{5\pi}{3}.$$
Leur somme vaut
$$x_1 + x_2 + x_3 = \dfrac{\pi}{3} + \pi + \dfrac{5\pi}{3} = \dfrac{\pi + 3\pi + 5\pi}{3} = \dfrac{9\pi}{3} = 3\pi.$$
On peut contrôler que les trois solutions sont bien distinctes et appartiennent à $[0\,;\,2\pi[$, et que $3\pi$ est cohérent avec l'ordre de grandeur ($\pi \approx 3{,}14$, donc $3\pi \approx 9{,}42$). La somme demandée est $3\pi$.`,
          skills: ["Somme", "Équation trigonométrique", "Réinvestissement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Triangle quelconque : Al-Kashi, aire et synthèse",
      statement: r`Soit $ABC$ un triangle tel que $AB = 8$ cm, $AC = 5$ cm et $\widehat{BAC} = 120^\circ$. On rappelle la formule d'Al-Kashi :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\left(\widehat{BAC}\right),$$
et l'expression de l'aire d'un triangle :
$$\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right).$$
On donne $\cos 120^\circ = -\dfrac{1}{2}$ et $\sin 120^\circ = \dfrac{\sqrt{3}}{2}$. Pour les valeurs approchées, la calculatrice est autorisée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Dans le triangle $ABC$, appliquer la formule d'Al-Kashi pour calculer $BC^2$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 129, tolerance: 0 },
          points: 1.5,
          solution: r`On applique la formule d'Al-Kashi avec $AB = 8$ cm, $AC = 5$ cm et $\widehat{BAC} = 120^\circ$ :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos 120^\circ.$$
En utilisant $\cos 120^\circ = -\dfrac{1}{2}$ :
$$BC^2 = 8^2 + 5^2 - 2 \times 8 \times 5 \times \left(-\dfrac{1}{2}\right).$$
On obtient
$$BC^2 = 64 + 25 + 40 = 129.$$
Le signe « $+$ » devant $40$ vient du fait que $\cos 120^\circ$ est négatif : l'angle obtus « agrandit » le côté opposé par rapport à un angle droit. La valeur exacte demandée est $BC^2 = 129$.`,
          skills: ["Formule d'Al-Kashi", "Cosinus", "Angle obtus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant la valeur de $BC^2$ obtenue à la question 1, déterminer la longueur $BC$, arrondie au dixième de centimètre près (c'est-à-dire à $0{,}1$ cm près).`,
          answer: { type: "numeric", value: 11.4, tolerance: 0.05 },
          points: 1.5,
          solution: r`Comme $BC$ est une longueur positive et $BC^2 = 129$, on a
$$BC = \sqrt{129}.$$
À la calculatrice, $\sqrt{129} \approx 11{,}357\,8$. Pour arrondir au dixième, on regarde le chiffre des centièmes : il vaut $5$, donc on arrondit au-dessus, ce qui donne
$$BC \approx 11{,}4\ \text{cm}.$$
On peut contrôler la cohérence avec l'inégalité triangulaire : $|AB - AC| = 3 < BC < 13 = AB + AC$, ce qui est bien vérifié. La longueur demandée, arrondie au dixième de centimètre, est $11{,}4$ cm.`,
          skills: ["Racine carrée", "Arrondi", "Longueur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'aire $\mathcal{A}$ du triangle $ABC$, en cm$^2$. Donner sa valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: 10 * Math.sqrt(3) },
          points: 1.5,
          solution: r`On utilise l'expression de l'aire rappelée dans l'énoncé :
$$\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right).$$
Avec $AB = 8$, $AC = 5$ et $\sin 120^\circ = \dfrac{\sqrt{3}}{2}$ :
$$\mathcal{A} = \dfrac{1}{2} \times 8 \times 5 \times \dfrac{\sqrt{3}}{2} = 20 \times \dfrac{\sqrt{3}}{2} = 10\sqrt{3}\ \text{cm}^2.$$
On peut contrôler la cohérence : $\mathcal{A} \approx 17{,}32$ cm$^2$, ce qui est raisonnable pour un triangle dont les côtés mesurent $5$ cm, $8$ cm et environ $11{,}36$ cm. La valeur exacte demandée est $10\sqrt{3}$ cm$^2$.`,
          skills: ["Aire d'un triangle", "Sinus", "Valeurs remarquables"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En vous appuyant sur les résultats des questions précédentes, parmi les affirmations suivantes sur le triangle $ABC$, lesquelles sont vraies ?`,
          options: [
            r`L'angle $\widehat{BAC}$ est obtus.`,
            r`$BC = 13$ cm.`,
            r`L'aire du triangle $ABC$ est égale à $10\sqrt{3}$ cm$^2$.`,
            r`$BC \approx 11{,}4$ cm à $0{,}1$ cm près.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`Reprenons chaque affirmation.
- Un angle est obtus lorsqu'il mesure plus de $90^\circ$. Ici $\widehat{BAC} = 120^\circ > 90^\circ$, donc l'angle $\widehat{BAC}$ est obtus : la première affirmation est vraie.
- On a calculé $BC^2 = 129$, donc $BC = \sqrt{129} \approx 11{,}36$ cm, et non $13$ cm (d'ailleurs $13^2 = 169 \neq 129$). La deuxième affirmation est fausse.
- L'aire a été calculée à la question 3 : $\mathcal{A} = \dfrac{1}{2} \times 8 \times 5 \times \sin 120^\circ = 10\sqrt{3}$ cm$^2$. La troisième affirmation est vraie.
- Enfin $\sqrt{129} \approx 11{,}357\,8$, qui s'arrondit à $11{,}4$ cm au dixième près. La quatrième affirmation est vraie.

Les affirmations vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Synthèse", "Al-Kashi", "Aire", "Arrondi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — La fonction f(x) = cos x + sin x",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \cos x + \sin x.$$
On rappelle la formule d'addition
$$\cos(a - b) = \cos a \cos b + \sin a \sin b,$$
et les valeurs $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$. L'objectif est d'écrire $f(x)$ sous la forme $A\cos(x - \varphi)$, avec $A > 0$ et $\varphi \in [0\,;\,\pi]$, puis d'utiliser cette écriture.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer $A > 0$ et $\varphi \in [0\,;\,\pi]$ tels que $f(x) = A\cos(x - \varphi)$ pour tout réel $x$, puis donner l'expression de $f(x)$ en fonction de $x$ (on écrira A*cos(x-phi) avec les valeurs trouvées ; sqrt et pi sont acceptés).`,
          answer: { type: "expression", expected: "sqrt(2)*cos(x-pi/4)", variable: "x" },
          points: 2,
          solution: r`Développons $A\cos(x - \varphi)$ à l'aide de la formule d'addition :
$$A\cos(x - \varphi) = A\left(\cos x \cos\varphi + \sin x \sin\varphi\right) = A\cos\varphi\,\cos x + A\sin\varphi\,\sin x.$$
On veut que cette expression soit égale à $\cos x + \sin x$ pour tout réel $x$. En identifiant les coefficients de $\cos x$ et de $\sin x$, on obtient le système :
$$A\cos\varphi = 1 \qquad \text{et} \qquad A\sin\varphi = 1.$$
En élevant chaque égalité au carré et en additionnant :
$$A^2\cos^2\varphi + A^2\sin^2\varphi = 1^2 + 1^2 = 2,$$
soit $A^2(\cos^2\varphi + \sin^2\varphi) = 2$. Comme $\cos^2\varphi + \sin^2\varphi = 1$ et $A > 0$, on en déduit
$$A = \sqrt{2}.$$
Alors $\cos\varphi = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$ et $\sin\varphi = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $\varphi = \dfrac{\pi}{4}$ (valeur appartenant bien à $[0\,;\,\pi]$).

Ainsi, pour tout réel $x$,
$$f(x) = \sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right).$$
L'expression demandée, en fonction de $x$, est donc $\sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right)$, que l'on saisit sous la forme sqrt(2)*cos(x-pi/4).`,
          skills: ["Formules d'addition", "Identification", "Expression trigonométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la question 1, calculer $f\left(\dfrac{\pi}{12}\right)$. Donner sa valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: Math.sqrt(6) / 2 },
          points: 1.5,
          solution: r`D'après la question 1, $f(x) = \sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right)$. Pour $x = \dfrac{\pi}{12}$ :
$$x - \dfrac{\pi}{4} = \dfrac{\pi}{12} - \dfrac{3\pi}{12} = -\dfrac{2\pi}{12} = -\dfrac{\pi}{6}.$$
La fonction cosinus étant paire,
$$f\left(\dfrac{\pi}{12}\right) = \sqrt{2}\cos\left(-\dfrac{\pi}{6}\right) = \sqrt{2}\cos\left(\dfrac{\pi}{6}\right) = \sqrt{2} \times \dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{6}}{2}.$$
On peut contrôler la cohérence : $\dfrac{\sqrt{6}}{2} \approx 1{,}225$, valeur bien comprise entre $-\sqrt{2}$ et $\sqrt{2}$. La valeur exacte demandée est $\dfrac{\sqrt{6}}{2}$.`,
          skills: ["Formules d'addition", "Valeurs remarquables", "Parité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant le résultat de la question 1, quelle est la valeur maximale de $f$ sur $\mathbb{R}$ ?`,
          options: [
            r`$\sqrt{2}$`,
            r`$2$`,
            r`$\sqrt{3}$`,
            r`$1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question 1, $f(x) = \sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right)$. Pour tout réel $x$, on sait que
$$-1 \leqslant \cos\left(x - \dfrac{\pi}{4}\right) \leqslant 1.$$
En multipliant par $\sqrt{2} > 0$ :
$$-\sqrt{2} \leqslant f(x) \leqslant \sqrt{2}.$$
La valeur $\sqrt{2}$ est atteinte lorsque $\cos\left(x - \dfrac{\pi}{4}\right) = 1$, c'est-à-dire $x - \dfrac{\pi}{4} = 2k\pi$ ($k \in \mathbb{Z}$), soit $x = \dfrac{\pi}{4} + 2k\pi$. Par exemple $f\left(\dfrac{\pi}{4}\right) = \cos\dfrac{\pi}{4} + \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{2}}{2} = \sqrt{2}$. Le maximum de $f$ sur $\mathbb{R}$ est donc $\sqrt{2}$.

La bonne réponse est la première proposition. Les valeurs $2$, $\sqrt{3}$ et $1$ sont fausses : $2$ et $\sqrt{3}$ dépassent $\sqrt{2}$ et ne peuvent pas être atteintes, tandis que $1$ est inférieur au maximum (par exemple $f(0) = 1$).`,
          skills: ["Maximum", "Formules d'addition", "Cosinus"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En admettant le résultat de la question 1, combien de solutions l'équation $f(x) = 1$ admet-elle dans l'intervalle $[0\,;\,2\pi[$ ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`En utilisant $f(x) = \sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right)$, l'équation $f(x) = 1$ devient
$$\sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right) = 1 \iff \cos\left(x - \dfrac{\pi}{4}\right) = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}.$$
Les solutions dans $\mathbb{R}$ de $\cos u = \dfrac{\sqrt{2}}{2}$ sont $u = \dfrac{\pi}{4} + 2k\pi$ ou $u = -\dfrac{\pi}{4} + 2k\pi$. Avec $u = x - \dfrac{\pi}{4}$, on obtient :
- $x - \dfrac{\pi}{4} = \dfrac{\pi}{4} + 2k\pi$, soit $x = \dfrac{\pi}{2} + 2k\pi$ ;
- $x - \dfrac{\pi}{4} = -\dfrac{\pi}{4} + 2k\pi$, soit $x = 2k\pi$.

Dans $[0\,;\,2\pi[$, la première famille donne $x = \dfrac{\pi}{2}$ (pour $k = 0$) et la seconde donne $x = 0$ (pour $k = 0$). Les autres valeurs de $k$ sortent de l'intervalle (pour $k = 1$, on obtient $\dfrac{5\pi}{2} > 2\pi$ et $2\pi$, exclu car l'intervalle est ouvert à droite).

Il y a donc exactement $2$ solutions dans $[0\,;\,2\pi[$ : $x = 0$ et $x = \dfrac{\pi}{2}$. On vérifie : $f(0) = 1 + 0 = 1$ et $f\left(\dfrac{\pi}{2}\right) = 0 + 1 = 1$. La valeur demandée est $2$.`,
          skills: ["Équation trigonométrique", "Formules d'addition", "Comptage"],
        },
      ],
    },
  ],
};

export default exam;
