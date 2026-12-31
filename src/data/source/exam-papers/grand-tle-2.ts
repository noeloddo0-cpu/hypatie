import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Terminale spé n°2.
 * Quatre exercices : exponentielle et changement de variable, intégration par parties
 * et suite d'intégrales, géométrie dans l'espace (tétraèdre), loi binomiale.
 */
export const grandTle2: Exam = {
  id: "grand-tle-2",
  levelId: "terminale",
  title: "Devoir type LLG / Henry-IV — Terminale spé n°2",
  kind: "grand",
  durationMin: 180,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : exponentielle et changement de variable, intégration par parties et suite d'intégrales, géométrie dans l'espace, loi binomiale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Exponentielle",
    "Intégration par parties",
    "Géométrie dans l'espace",
    "Loi binomiale",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Exponentielle et changement de variable",
      statement: r`On considère l'équation $(E)$ : $e^{2x} - 3e^x + 2 = 0$ et l'inéquation $(I)$ : $e^{2x} - 3e^x + 2 \leqslant 0$, d'inconnue réelle $x$.

Pour tout réel $x$, on pose $f(x) = e^x + 2e^{-x} - 3$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre l'équation $(E)$ dans $\mathbb{R}$ après avoir posé $X = e^x$. Donner la valeur exacte de la plus grande des solutions.`,
          answer: { type: "numeric", value: Math.LN2 },
          points: 1,
          solution: r`On pose $X = e^x$. Comme la fonction exponentielle est strictement positive sur $\mathbb{R}$, on a $X > 0$, et $e^{2x} = (e^x)^2 = X^2$. L'équation $(E)$ devient
$$X^2 - 3X + 2 = 0.$$
Le discriminant vaut $\Delta = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1 > 0$, donc cette équation du second degré admet deux solutions réelles :
$$X_1 = \dfrac{3 - 1}{2} = 1 \qquad \text{et} \qquad X_2 = \dfrac{3 + 1}{2} = 2.$$
Les deux valeurs sont strictement positives, donc compatibles avec $X = e^x > 0$.

On revient à $x$ :
- $e^x = 1 \iff x = 0$ ;
- $e^x = 2 \iff x = \ln 2$.

L'ensemble des solutions de $(E)$ est donc $S = \{0\,;\,\ln 2\}$. Comme $\ln 2 > \ln 1 = 0$, la plus grande solution est $\ln 2$.
**Réponse :** $\ln 2$ (soit environ $0{,}693$).`,
          skills: ["Changement de variable", "Équation exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre l'inéquation $(I)$ dans $\mathbb{R}$, puis en déduire le plus grand entier solution de $(I)$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1,
          solution: r`On factorise le trinôme en $X = e^x$ :
$$e^{2x} - 3e^x + 2 = (e^x)^2 - 3e^x + 2 = (e^x - 1)(e^x - 2).$$
L'inéquation $(I)$ équivaut donc à $(e^x - 1)(e^x - 2) \leqslant 0$. Comme $e^x > 0$, le nombre $e^x$ doit appartenir à l'intervalle fermé compris entre les racines $1$ et $2$ :
$$1 \leqslant e^x \leqslant 2.$$
La fonction exponentielle étant strictement croissante sur $\mathbb{R}$, on applique $\ln$ membre à membre :
$$\ln 1 \leqslant x \leqslant \ln 2, \qquad \text{c'est-à-dire} \qquad 0 \leqslant x \leqslant \ln 2.$$
L'ensemble des solutions de $(I)$ est donc $S_{(I)} = [0\,;\,\ln 2]$.

Cherchons les entiers appartenant à cet intervalle. On a $0 \in [0\,;\,\ln 2]$ et, comme $2 < e$, on a $\ln 2 < 1$ : aucun entier strictement positif ne convient, et aucun entier négatif n'appartient à $[0\,;\,\ln 2]$. Le seul entier solution est donc $0$.
**Réponse :** $0$.`,
          skills: ["Inéquation exponentielle", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et déterminer l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "exp(x)-2*exp(-x)" },
          points: 1.5,
          solution: r`La fonction $x \mapsto e^x$ est dérivable sur $\mathbb{R}$ et vaut sa propre dérivée. La fonction $x \mapsto e^{-x}$ est la composée de $x \mapsto -x$ (dérivable) et de l'exponentielle (dérivable), donc elle est dérivable sur $\mathbb{R}$, de dérivée
$$\left(e^{-x}\right)' = -e^{-x}.$$
La fonction $f(x) = e^x + 2e^{-x} - 3$ est donc dérivable sur $\mathbb{R}$ comme somme de fonctions dérivables, et pour tout réel $x$ :
$$f'(x) = e^x + 2 \times \left(-e^{-x}\right) - 0 = e^x - 2e^{-x}.$$
**Réponse :** $f'(x) = e^x - 2e^{-x}$.`,
          skills: ["Dérivation", "Fonction exponentielle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant l'expression de $f'(x)$ obtenue à la question précédente (ou en admettant que $f'(x) = e^x - 2e^{-x}$), dresser le tableau de variations de $f$ sur $\mathbb{R}$. En déduire la valeur exacte du minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 2 * Math.SQRT2 - 3 },
          points: 1.5,
          solution: r`Pour tout réel $x$, on a $e^x > 0$ et
$$f'(x) = e^x - 2e^{-x} = \dfrac{e^{2x} - 2}{e^x}.$$
Le signe de $f'(x)$ est donc celui de $e^{2x} - 2$. Or
$$e^{2x} - 2 > 0 \iff e^{2x} > 2 \iff 2x > \ln 2 \iff x > \dfrac{\ln 2}{2},$$
par stricte croissance de la fonction $\ln$. Ainsi :
- $f'(x) < 0$ sur $\left]-\infty\,;\,\dfrac{\ln 2}{2}\right[$ ;
- $f'\left(\dfrac{\ln 2}{2}\right) = 0$ ;
- $f'(x) > 0$ sur $\left]\dfrac{\ln 2}{2}\,;\,+\infty\right[$.

La fonction $f$ est donc strictement décroissante sur $\left]-\infty\,;\,\dfrac{\ln 2}{2}\right]$ et strictement croissante sur $\left[\dfrac{\ln 2}{2}\,;\,+\infty\right[$. Elle admet donc un unique minimum sur $\mathbb{R}$, atteint en $x_0 = \dfrac{\ln 2}{2}$.

Calculons cette valeur minimale. On a $e^{x_0} = e^{\frac{1}{2}\ln 2} = \sqrt{2}$ et $e^{-x_0} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc
$$f(x_0) = \sqrt{2} + 2 \times \dfrac{\sqrt{2}}{2} - 3 = \sqrt{2} + \sqrt{2} - 3 = 2\sqrt{2} - 3.$$
**Réponse :** le minimum de $f$ sur $\mathbb{R}$ vaut $2\sqrt{2} - 3$ (environ $-0{,}1716$), atteint en $x = \dfrac{\ln 2}{2}$.

*Remarque.* On vérifie la cohérence avec la question 2 : $f(x) = \dfrac{e^{2x} - 3e^x + 2}{e^x}$, donc $f(x) \leqslant 0$ équivaut à $x \in [0\,;\,\ln 2]$, ce qui correspond bien au fait que le minimum de $f$ est négatif.`,
          skills: ["Tableau de variations", "Minimum d'une fonction"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Intégration par parties et suite d'intégrales",
      statement: r`Pour tout entier $n \geqslant 0$, on pose
$$I_n = \int_0^1 x^n e^{-x}\,dx.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`À l'aide d'une intégration par parties, calculer la valeur exacte de $I_1 = \int_0^1 x\,e^{-x}\,dx$.`,
          answer: { type: "numeric", value: 1 - 2 * Math.exp(-1) },
          points: 1,
          solution: r`Les fonctions $u : x \mapsto x$ et $v : x \mapsto -e^{-x}$ sont de classe $\mathcal{C}^1$ sur $[0\,;\,1]$, avec $u'(x) = 1$ et $v'(x) = e^{-x}$. Par intégration par parties :
$$I_1 = \int_0^1 x\,e^{-x}\,dx = \Big[-x\,e^{-x}\Big]_0^1 + \int_0^1 e^{-x}\,dx.$$
Le terme tout intégré vaut
$$\Big[-x\,e^{-x}\Big]_0^1 = -1 \times e^{-1} - \left(-0 \times e^{0}\right) = -e^{-1}.$$
Et la seconde intégrale vaut
$$\int_0^1 e^{-x}\,dx = \Big[-e^{-x}\Big]_0^1 = -e^{-1} + e^{0} = 1 - e^{-1}.$$
En additionnant :
$$I_1 = -e^{-1} + 1 - e^{-1} = 1 - 2e^{-1} = 1 - \dfrac{2}{e}.$$
**Réponse :** $I_1 = 1 - \dfrac{2}{e}$ (environ $0{,}2642$).`,
          skills: ["Intégration par parties", "Calcul intégral"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En procédant à une intégration par parties, déterminer l'expression de $I_{n+1}$ en fonction de $I_n$ et de $n$, pour tout entier $n \geqslant 0$.`,
          options: [
            r`$I_{n+1} = (n+1)I_n - \dfrac{1}{e}$`,
            r`$I_{n+1} = (n+1)I_n + \dfrac{1}{e}$`,
            r`$I_{n+1} = n\,I_n - \dfrac{1}{e}$`,
            r`$I_{n+1} = (n+1)I_n - 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Soit $n \geqslant 0$. Dans l'intégrale $I_{n+1} = \int_0^1 x^{n+1}e^{-x}\,dx$, posons
$$u(x) = x^{n+1}, \qquad v'(x) = e^{-x},$$
de sorte que $u'(x) = (n+1)x^n$ et $v(x) = -e^{-x}$. Les fonctions $u$ et $v$ sont de classe $\mathcal{C}^1$ sur $[0\,;\,1]$. L'intégration par parties donne
$$I_{n+1} = \Big[-x^{n+1}e^{-x}\Big]_0^1 + (n+1)\int_0^1 x^n e^{-x}\,dx.$$
Or $\Big[-x^{n+1}e^{-x}\Big]_0^1 = -1^{n+1}e^{-1} - \left(-0^{n+1}e^{0}\right) = -e^{-1}$, puisque $n+1 \geqslant 1$ donc $0^{n+1} = 0$. En reconnaissant $I_n$ dans l'intégrale restante :
$$I_{n+1} = (n+1)I_n - \dfrac{1}{e}.$$
**Réponse :** $I_{n+1} = (n+1)I_n - \dfrac{1}{e}$ (première proposition).`,
          skills: ["Intégration par parties", "Relation de récurrence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 0$ et tout réel $x \in [0\,;\,1]$, on a $0 \leqslant x^n e^{-x} \leqslant x^n$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$I_2 = 2 - \dfrac{5}{e}$`,
            r`$I_2 = 2 + \dfrac{5}{e}$`,
            r`Pour tout entier $n \geqslant 0$, $0 \leqslant I_n \leqslant \dfrac{1}{n+1}$.`,
            r`La suite $(I_n)$ est croissante.`,
            r`$\lim\limits_{n \to +\infty} n\,I_n = \dfrac{1}{e}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`**Calcul de $I_2$.** En appliquant la relation de la question 2 avec $n = 1$, puis le résultat de la question 1 :
$$I_2 = 2I_1 - \dfrac{1}{e} = 2\left(1 - \dfrac{2}{e}\right) - \dfrac{1}{e} = 2 - \dfrac{4}{e} - \dfrac{1}{e} = 2 - \dfrac{5}{e}.$$
La proposition 1 est vraie, la proposition 2 est fausse.

**Encadrement.** Pour $x \in [0\,;\,1]$, on a $-1 \leqslant -x \leqslant 0$, donc $0 < e^{-x} \leqslant 1$ par croissance de l'exponentielle. En multipliant par $x^n \geqslant 0$ :
$$0 \leqslant x^n e^{-x} \leqslant x^n.$$
Par positivité de l'intégrale et linéarité, en intégrant sur $[0\,;\,1]$ :
$$0 \leqslant I_n \leqslant \int_0^1 x^n\,dx = \left[\dfrac{x^{n+1}}{n+1}\right]_0^1 = \dfrac{1}{n+1}.$$
La proposition 3 est vraie.

**Sens de variation.** Pour $x \in [0\,;\,1]$ et $n \geqslant 0$, on a $x^{n+1} \leqslant x^n$, donc $x^{n+1}e^{-x} \leqslant x^n e^{-x}$ ; en intégrant, $I_{n+1} \leqslant I_n$. La suite $(I_n)$ est décroissante (par exemple $I_1 \approx 0{,}264$ et $I_2 \approx 0{,}161$). La proposition 4 est fausse.

**Limite de $n\,I_n$.** D'après l'encadrement précédent, $0 \leqslant I_n \leqslant \dfrac{1}{n+1}$ et $\lim\limits_{n \to +\infty} \dfrac{1}{n+1} = 0$ : par le théorème des gendarmes, $\lim\limits_{n \to +\infty} I_n = 0$. La relation de récurrence s'écrit aussi
$$(n+1)I_n = I_{n+1} + \dfrac{1}{e}.$$
En passant à la limite quand $n \to +\infty$ : $\lim\limits_{n \to +\infty}(n+1)I_n = 0 + \dfrac{1}{e} = \dfrac{1}{e}$. Enfin
$$n\,I_n = \dfrac{n}{n+1} \times (n+1)I_n \xrightarrow[n \to +\infty]{} 1 \times \dfrac{1}{e} = \dfrac{1}{e}.$$
La proposition 5 est vraie.

**Réponse :** propositions 1, 3 et 5 (donc les indices 0, 2 et 4).`,
          skills: ["Encadrement d'intégrale", "Théorème des gendarmes", "Suite d'intégrales"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, on pose $F(x) = \int_0^x t\,e^{-t}\,dt$. Exprimer $F(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-(x+1)*exp(-x)" },
          points: 1.5,
          solution: r`Cherchons une primitive de la fonction $t \mapsto t\,e^{-t}$ sur $\mathbb{R}$. Posons $u(t) = t$ et $v(t) = -e^{-t}$, de sorte que $u'(t) = 1$ et $v'(t) = e^{-t}$. Alors
$$\dfrac{d}{dt}\Big[-(t+1)e^{-t}\Big] = -e^{-t} + (t+1)e^{-t} = t\,e^{-t}.$$
La fonction $t \mapsto -(t+1)e^{-t}$ est donc une primitive de $t \mapsto t\,e^{-t}$ sur $\mathbb{R}$ (on retrouve ce résultat par intégration par parties). Ainsi, pour tout réel $x$ :
$$F(x) = \Big[-(t+1)e^{-t}\Big]_0^x = -(x+1)e^{-x} - \left(-(0+1)e^{0}\right) = 1 - (x+1)e^{-x}.$$
**Réponse :** $F(x) = 1 - (x+1)e^{-x}$.

*Vérification.* $F(0) = 1 - 1 = 0$ et, pour $x = 1$, $F(1) = 1 - 2e^{-1} = I_1$, ce qui est cohérent avec la question 1.`,
          skills: ["Intégrale à borne variable", "Primitive"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tétraèdre et géométrie dans l'espace",
      statement: r`L'espace est muni d'un repère orthonormé $(O\,;\,\vec{i},\,\vec{j},\,\vec{k})$. On considère les points
$$A(0\,;\,0\,;\,0), \qquad B(1\,;\,0\,;\,0), \qquad C(0\,;\,2\,;\,0), \qquad D(0\,;\,0\,;\,3).$$
On note $(BCD)$ le plan passant par les points $B$, $C$ et $D$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le vecteur $\vec{n}(6\,;\,3\,;\,2)$ est un vecteur normal au plan $(BCD)$.`,
            r`Une équation cartésienne du plan $(BCD)$ est $6x + 3y + 2z - 6 = 0$.`,
            r`Une équation cartésienne du plan $(BCD)$ est $x + 2y + 3z - 1 = 0$.`,
            r`La droite $(AB)$ est orthogonale au plan $(BCD)$.`,
            r`$\vec{n} \cdot \overrightarrow{BC} = 0$ et $\vec{n} \cdot \overrightarrow{BD} = 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`Calculons d'abord les coordonnées des vecteurs :
$$\overrightarrow{BC} = C - B = (-1\,;\,2\,;\,0), \qquad \overrightarrow{BD} = D - B = (-1\,;\,0\,;\,3).$$
Les vecteurs $\overrightarrow{BC}$ et $\overrightarrow{BD}$ ne sont pas colinéaires (leurs trois coordonnées ne sont pas proportionnelles), donc ils dirigent bien le plan $(BCD)$.

Calculons les produits scalaires avec $\vec{n}(6\,;\,3\,;\,2)$ :
$$\vec{n} \cdot \overrightarrow{BC} = 6 \times (-1) + 3 \times 2 + 2 \times 0 = -6 + 6 + 0 = 0,$$
$$\vec{n} \cdot \overrightarrow{BD} = 6 \times (-1) + 3 \times 0 + 2 \times 3 = -6 + 0 + 6 = 0.$$
Ainsi $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(BCD)$ : $\vec{n}$ est donc un vecteur normal au plan $(BCD)$. Les propositions 1 et 5 sont vraies.

Un point $M(x\,;\,y\,;\,z)$ appartient à $(BCD)$ si et seulement si $\vec{n} \cdot \overrightarrow{BM} = 0$, c'est-à-dire
$$6(x - 1) + 3(y - 0) + 2(z - 0) = 0 \iff 6x + 3y + 2z - 6 = 0.$$
On vérifie que $B$, $C$ et $D$ satisfont bien cette équation : $6 \times 1 - 6 = 0$, $3 \times 2 - 6 = 0$ et $2 \times 3 - 6 = 0$. La proposition 2 est vraie.

La proposition 3 est fausse : par exemple, $C(0\,;\,2\,;\,0)$ ne vérifie pas $x + 2y + 3z - 1 = 0$ puisque $0 + 4 + 0 - 1 = 3 \neq 0$ (le vecteur $(1\,;\,2\,;\,3)$ n'est d'ailleurs pas colinéaire à $\vec{n}$).

Enfin, $\overrightarrow{AB} = (1\,;\,0\,;\,0)$ n'est pas colinéaire à $\vec{n}(6\,;\,3\,;\,2)$, donc la droite $(AB)$ n'est pas orthogonale au plan $(BCD)$. La proposition 4 est fausse.

**Réponse :** propositions 1, 2 et 5 (donc les indices 0, 1 et 4).`,
          skills: ["Vecteur normal", "Équation cartésienne de plan", "Produit scalaire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $(\Delta)$ la droite passant par $A$ et de vecteur directeur $\vec{n}(6\,;\,3\,;\,2)$. Un point $M$ de $(\Delta)$ a pour coordonnées $(6x\,;\,3x\,;\,2x)$, où $x$ est un réel. Exprimer $AM^2$ en fonction de $x$.`,
          answer: { type: "expression", expected: "49*x^2" },
          points: 1,
          solution: r`Comme $A$ est l'origine du repère, le vecteur $\overrightarrow{AM}$ a pour coordonnées $(6x\,;\,3x\,;\,2x)$. Le repère étant orthonormé, le carré de la norme est la somme des carrés des coordonnées :
$$AM^2 = (6x)^2 + (3x)^2 + (2x)^2 = 36x^2 + 9x^2 + 4x^2 = 49x^2.$$
**Réponse :** $AM^2 = 49x^2$ (et donc $AM = 7|x|$).`,
          skills: ["Norme d'un vecteur", "Repère orthonormé"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On note $H$ le point d'intersection de la droite $(\Delta)$ et du plan $(BCD)$. Déterminer la valeur du réel $x$ pour laquelle le point $M(6x\,;\,3x\,;\,2x)$ appartient au plan $(BCD)$.`,
          answer: { type: "numeric", value: 6 / 49 },
          points: 1.5,
          solution: r`Un point $M(6x\,;\,3x\,;\,2x)$ appartient au plan $(BCD)$ si et seulement si ses coordonnées vérifient l'équation cartésienne $6X + 3Y + 2Z - 6 = 0$ trouvée à la question 1. En remplaçant :
$$6(6x) + 3(3x) + 2(2x) - 6 = 0 \iff 36x + 9x + 4x = 6 \iff 49x = 6 \iff x = \dfrac{6}{49}.$$
Cette solution est unique, donc la droite $(\Delta)$ perce bien le plan $(BCD)$ en un unique point $H$ (son vecteur directeur $\vec{n}$ n'est pas parallèle au plan). Le point d'intersection a pour coordonnées
$$H\left(\dfrac{36}{49}\,;\,\dfrac{18}{49}\,;\,\dfrac{12}{49}\right).$$
**Réponse :** $x = \dfrac{6}{49}$ (environ $0{,}1224$).`,
          skills: ["Intersection droite-plan", "Système et géométrie"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant le résultat de la question précédente (ou en admettant que la distance de $A$ au plan $(BCD)$ vaut $AH = \dfrac{6}{7}$), calculer le volume du tétraèdre $ABCD$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`La hauteur du tétraèdre issue de $A$ est la distance $AH$ de $A$ au plan $(BCD)$. D'après la question 2, avec $x = \dfrac{6}{49}$ :
$$AH^2 = 49x^2 = 49 \times \left(\dfrac{6}{49}\right)^2 = \dfrac{36}{49}, \qquad \text{donc} \qquad AH = \dfrac{6}{7}.$$

Calculons l'aire du triangle $BCD$, base du tétraèdre. On a
$$BC^2 = (-1)^2 + 2^2 + 0^2 = 5, \qquad BD^2 = (-1)^2 + 0^2 + 3^2 = 10,$$
et
$$\overrightarrow{BC} \cdot \overrightarrow{BD} = (-1)(-1) + 2 \times 0 + 0 \times 3 = 1.$$
Si $\theta$ désigne l'angle $\widehat{CBD}$, alors
$$\cos \theta = \dfrac{\overrightarrow{BC} \cdot \overrightarrow{BD}}{BC \times BD} = \dfrac{1}{\sqrt{5}\sqrt{10}} = \dfrac{1}{5\sqrt{2}}.$$
Comme $\sin^2 \theta + \cos^2 \theta = 1$ et $\sin \theta > 0$ :
$$\sin^2 \theta = 1 - \dfrac{1}{50} = \dfrac{49}{50}, \qquad \sin \theta = \dfrac{7}{5\sqrt{2}}.$$
L'aire du triangle $BCD$ vaut donc
$$\mathcal{A}_{BCD} = \dfrac{1}{2}\,BC \times BD \times \sin \theta = \dfrac{1}{2} \times \sqrt{5} \times \sqrt{10} \times \dfrac{7}{5\sqrt{2}} = \dfrac{1}{2} \times 5\sqrt{2} \times \dfrac{7}{5\sqrt{2}} = \dfrac{7}{2}.$$
Enfin, le volume du tétraèdre est
$$V = \dfrac{1}{3} \times \mathcal{A}_{BCD} \times AH = \dfrac{1}{3} \times \dfrac{7}{2} \times \dfrac{6}{7} = \dfrac{6}{6} = 1.$$
**Réponse :** le volume du tétraèdre $ABCD$ vaut $1$ unité de volume.`,
          skills: ["Volume d'un tétraèdre", "Distance d'un point à un plan", "Aire d'un triangle"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Loi binomiale et QCM au hasard",
      statement: r`Un questionnaire à choix multiples comporte $6$ questions indépendantes. Pour chaque question, une seule des trois réponses proposées est correcte. Un élève qui n'a pas révisé répond au hasard à chacune des questions ; on admet que les réponses aux différentes questions sont indépendantes les unes des autres. On note $X$ le nombre de bonnes réponses obtenues par cet élève.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $X$ suit une loi binomiale dont on précisera les paramètres, puis calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Pour chaque question, l'élève choisit une réponse au hasard parmi trois réponses possibles, dont une seule est correcte. L'issue « la réponse est correcte » a donc pour probabilité $p = \dfrac{1}{3}$, et l'issue « la réponse est fausse » a pour probabilité $1 - p = \dfrac{2}{3}$. Chaque question constitue ainsi une épreuve de Bernoulli de paramètre $p = \dfrac{1}{3}$.

Les $6$ questions sont indépendantes et identiques : l'expérience est la répétition de $n = 6$ épreuves de Bernoulli indépendantes de même paramètre $p = \dfrac{1}{3}$. La variable aléatoire $X$, qui compte le nombre de succès (nombre de bonnes réponses), suit donc la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{3}\right)$.

Son espérance vaut
$$E(X) = n\,p = 6 \times \dfrac{1}{3} = 2.$$
**Réponse :** $X \sim \mathcal{B}\left(6\,;\,\dfrac{1}{3}\right)$ et $E(X) = 2$.`,
          skills: ["Loi binomiale", "Espérance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité que l'élève obtienne exactement deux bonnes réponses, c'est-à-dire $P(X = 2)$.`,
          answer: { type: "numeric", value: 80 / 243 },
          points: 1.5,
          solution: r`Comme $X$ suit la loi binomiale de paramètres $n = 6$ et $p = \dfrac{1}{3}$, pour tout entier $k$ compris entre $0$ et $6$ :
$$P(X = k) = \binom{6}{k}\left(\dfrac{1}{3}\right)^k\left(\dfrac{2}{3}\right)^{6-k}.$$
En particulier, pour $k = 2$ :
$$P(X = 2) = \binom{6}{2}\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^4 = 15 \times \dfrac{1}{9} \times \dfrac{16}{81} = \dfrac{240}{729} = \dfrac{80}{243}.$$
**Réponse :** $P(X = 2) = \dfrac{80}{243}$ (environ $0{,}3292$).`,
          skills: ["Loi binomiale", "Probabilité d'un événement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité que l'élève obtienne au moins une bonne réponse, c'est-à-dire $P(X \geqslant 1)$.`,
          answer: { type: "numeric", value: 665 / 729 },
          points: 1.5,
          solution: r`Passons par l'événement contraire. L'événement « l'élève obtient au moins une bonne réponse » est le complémentaire de l'événement « l'élève n'obtient aucune bonne réponse », c'est-à-dire $X = 0$. On a donc
$$P(X \geqslant 1) = 1 - P(X = 0).$$
Or
$$P(X = 0) = \binom{6}{0}\left(\dfrac{1}{3}\right)^0\left(\dfrac{2}{3}\right)^{6} = \left(\dfrac{2}{3}\right)^6 = \dfrac{2^6}{3^6} = \dfrac{64}{729}.$$
Ainsi
$$P(X \geqslant 1) = 1 - \dfrac{64}{729} = \dfrac{729 - 64}{729} = \dfrac{665}{729}.$$
**Réponse :** $P(X \geqslant 1) = \dfrac{665}{729}$ (environ $0{,}9122$).`,
          skills: ["Événement contraire", "Loi binomiale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la variance $V(X)$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1,
          solution: r`Pour une variable aléatoire $X$ suivant la loi binomiale de paramètres $n$ et $p$, la variance vaut
$$V(X) = n\,p\,(1 - p).$$
Ici $n = 6$ et $p = \dfrac{1}{3}$, donc $1 - p = \dfrac{2}{3}$ et
$$V(X) = 6 \times \dfrac{1}{3} \times \dfrac{2}{3} = 2 \times \dfrac{2}{3} = \dfrac{4}{3}.$$
**Réponse :** $V(X) = \dfrac{4}{3}$ (environ $1{,}3333$).`,
          skills: ["Loi binomiale", "Variance"],
        },
      ],
    },
  ],
};
