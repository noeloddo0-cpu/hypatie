import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie repérée n°4.
 * Trois exercices et treize questions : problème long de distance d'un point
 * d'une parabole à un point fixe (réinvestissement du second degré, Seconde),
 * projeté orthogonal et distance, ensemble de points défini par MF = d(M, D).
 */
const exam: Exam = {
  id: "llg-1re-geometrie-reperee-4",
  levelId: "premiere",
  chapterId: "1re-geometrie-reperee",
  title: "Devoir type LLG / Henry-IV — Géométrie repérée (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse : trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : distance minimale d'un point d'une parabole à un point fixe avec réinvestissement du second degré (Seconde), projeté orthogonal et optimisation, ensemble de points défini par une équidistance. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie repérée",
    "Second degré",
    "Parabole",
    "Synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Problème : distance d'un point de la parabole à un point fixe",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la parabole $\mathcal{P}$ d'équation $y = x^2$ et le point $A(0\ ;\ 2)$. Pour tout réel $t$, on note $M(t\ ;\ t^2)$ le point de $\mathcal{P}$ d'abscisse $t$.

Ce problème réinvestit l'étude des trinômes du second degré (programme de Seconde) : lorsqu'une quantité s'écrit comme un trinôme en $X = t^2$, on étudie d'abord ce trinôme sur $[0\ ;\ +\infty[$, en vérifiant que son sommet appartient bien à cet intervalle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soit $M(t\ ;\ t^2)$ un point de la parabole $\mathcal{P}$ d'équation $y = x^2$. Exprimer $AM^2$ en fonction de $t$.`,
          answer: { type: "expression", expected: "t^4-3*t^2+4", variable: "t" },
          points: 2,
          solution: r`Le point $A$ a pour coordonnées $(0\ ;\ 2)$ et le point $M$ a pour coordonnées $(t\ ;\ t^2)$. La distance au carré vaut
$$AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2 = (t - 0)^2 + (t^2 - 2)^2.$$
Développons le second terme à l'aide de l'identité $(a - b)^2 = a^2 - 2ab + b^2$ :
$$(t^2 - 2)^2 = t^4 - 4t^2 + 4.$$
Ainsi,
$$AM^2 = t^2 + t^4 - 4t^2 + 4 = t^4 - 3t^2 + 4.$$

**Contrôles.** Pour $t = 0$, $M(0\ ;\ 0)$ et $AM^2 = 4$, ce qui correspond à $AM = 2$ ; la formule donne $0 - 0 + 4 = 4$. Pour $t = 2$, $M(2\ ;\ 4)$ et $AM^2 = 2^2 + (4 - 2)^2 = 4 + 4 = 8$ ; la formule donne $2^4 - 3\times 2^2 + 4 = 16 - 12 + 4 = 8$. Pour $t = -1$, $M(-1\ ;\ 1)$ et $AM^2 = (-1)^2 + (1 - 2)^2 = 1 + 1 = 2$ ; la formule donne $1 - 3 + 4 = 2$.

L'expression demandée est donc
$$AM^2 = t^4 - 3t^2 + 4.$$`,
          skills: ["Distance", "Expression algébrique", "Développement", "Parabole"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $X = t^2$. Montrer que $AM^2 = X^2 - 3X + 4$. Pour quelle valeur de $X$ le trinôme $X^2 - 3X + 4$ atteint-il son minimum sur $[0\ ;\ +\infty[$ ?`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.5,
          solution: r`En posant $X = t^2$, l'expression $t^4 - 3t^2 + 4$ devient
$$AM^2 = X^2 - 3X + 4.$$
Comme $t$ est un réel, $X = t^2 \geqslant 0$ : on étudie donc le trinôme $g(X) = X^2 - 3X + 4$ sur $[0\ ;\ +\infty[$.

C'est un trinôme du second degré avec $a = 1$, $b = -3$, $c = 4$. Comme $a = 1 > 0$, il admet un minimum en
$$X_0 = -\frac{b}{2a} = -\frac{-3}{2\times 1} = \frac{3}{2}.$$
Vérifions par la forme canonique :
$$X^2 - 3X + 4 = \left(X - \frac{3}{2}\right)^2 - \frac{9}{4} + 4 = \left(X - \frac{3}{2}\right)^2 + \frac{7}{4}.$$
Le minimum est atteint en $X_0 = \dfrac{3}{2}$, et comme $\dfrac{3}{2} \geqslant 0$, ce sommet appartient bien à l'intervalle $[0\ ;\ +\infty[$. Le minimum de $g$ sur $[0\ ;\ +\infty[$ vaut alors $g\left(\dfrac{3}{2}\right) = \dfrac{7}{4}$.

La valeur de $X$ demandée est donc
$$X = \frac{3}{2} = 1{,}5.$$`,
          skills: ["Second degré", "Changement de variable", "Forme canonique", "Minimum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire la distance minimale du point $A(0\ ;\ 2)$ à la parabole $\mathcal{P}$ d'équation $y = x^2$.`,
          answer: { type: "numeric", value: Math.sqrt(7) / 2 },
          points: 2,
          solution: r`D'après la question précédente, pour tout réel $t$,
$$AM^2 = \left(t^2 - \frac{3}{2}\right)^2 + \frac{7}{4}.$$
Comme $\left(t^2 - \dfrac{3}{2}\right)^2 \geqslant 0$, on a
$$AM^2 \geqslant \frac{7}{4}.$$
L'égalité est atteinte lorsque $t^2 = \dfrac{3}{2}$, c'est-à-dire $t = \sqrt{\dfrac{3}{2}}$ ou $t = -\sqrt{\dfrac{3}{2}}$ : ces deux réels existent bien, donc le minimum $\dfrac{7}{4}$ est atteint.

La distance $AM$ est minimale lorsque $AM^2$ est minimale (la fonction racine carrée est croissante sur $[0\ ;\ +\infty[$). La distance minimale vaut donc
$$AM_{\min} = \sqrt{\frac{7}{4}} = \frac{\sqrt{7}}{2}.$$

**Contrôles.** $\dfrac{\sqrt{7}}{2} \approx 1{,}323$. Le point $A(0\ ;\ 2)$ n'appartient pas à la parabole ($2 \neq 0^2$), et la distance de $A$ aux points voisins de l'origine, comme $M(0\ ;\ 0)$ (distance $2$) ou $M(1\ ;\ 1)$ (distance $\sqrt{2} \approx 1{,}414$), est bien supérieure à $\dfrac{\sqrt{7}}{2}$. La distance minimale demandée est donc
$$AM_{\min} = \frac{\sqrt{7}}{2}.$$`,
          skills: ["Minimum", "Distance", "Racine carrée", "Second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quels sont les points de la parabole $\mathcal{P}$ d'équation $y = x^2$ qui réalisent ce minimum de distance ?`,
          options: [
            r`Les points de coordonnées $\left(\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$ et $\left(-\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$`,
            r`Les points de coordonnées $\left(\dfrac{3}{2}\ ;\ \dfrac{9}{4}\right)$ et $\left(-\dfrac{3}{2}\ ;\ \dfrac{9}{4}\right)$`,
            r`Le point de coordonnées $\left(\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$ uniquement`,
            r`Le point de coordonnées $(0\ ;\ 0)$ uniquement`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question 3, l'égalité $AM^2 = \dfrac{7}{4}$ est atteinte lorsque $t^2 = \dfrac{3}{2}$. Cette équation admet deux solutions réelles :
$$t = \sqrt{\frac{3}{2}} \qquad\text{et}\qquad t = -\sqrt{\frac{3}{2}}.$$
Pour chacune de ces deux valeurs, l'ordonnée du point de $\mathcal{P}$ est $y = t^2 = \dfrac{3}{2}$. Les deux points qui réalisent le minimum sont donc
$$\left(\sqrt{\frac{3}{2}}\ ;\ \frac{3}{2}\right) \qquad\text{et}\qquad \left(-\sqrt{\frac{3}{2}}\ ;\ \frac{3}{2}\right).$$

Analysons les propositions :
- $\left(\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$ et $\left(-\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$ : ce sont les deux points trouvés, symétriques par rapport à l'axe des ordonnées, proposition correcte ;
- $\left(\dfrac{3}{2}\ ;\ \dfrac{9}{4}\right)$ et $\left(-\dfrac{3}{2}\ ;\ \dfrac{9}{4}\right)$ : ils appartiennent à $\mathcal{P}$ mais correspondent à $t = \pm\dfrac{3}{2}$, donc $t^2 = \dfrac{9}{4} \neq \dfrac{3}{2}$ : ils ne réalisent pas le minimum (on a confondu $t$ et $t^2$), proposition fausse ;
- le point $\left(\sqrt{\dfrac{3}{2}}\ ;\ \dfrac{3}{2}\right)$ uniquement : on oublie la solution négative $t = -\sqrt{\dfrac{3}{2}}$, car $t^2 = \dfrac{3}{2}$ donne deux valeurs de $t$ : proposition fausse ;
- le point $(0\ ;\ 0)$ uniquement : il appartient à $\mathcal{P}$ mais $AM^2 = 4 > \dfrac{7}{4}$ : ce n'est pas un point de distance minimale, proposition fausse.

La bonne réponse est donc la première proposition.`,
          skills: ["Parabole", "Équation", "Symétrie", "Minimum", "Référence"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Soit $B(1\ ;\ 1)$. Vérifier que $B$ appartient à la parabole $\mathcal{P}$ d'équation $y = x^2$, puis calculer la distance $AB$.`,
          answer: { type: "numeric", value: Math.sqrt(2) },
          points: 1,
          solution: r`Le point $B(1\ ;\ 1)$ appartient à la parabole $\mathcal{P}$ d'équation $y = x^2$ car $1^2 = 1$. Sa distance au point $A(0\ ;\ 2)$ vaut
$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} = \sqrt{(1 - 0)^2 + (1 - 2)^2} = \sqrt{1^2 + (-1)^2} = \sqrt{2}.$$

**Contrôle.** On vérifie que cette distance est bien supérieure à la distance minimale trouvée à la question 3 : $\sqrt{2} \approx 1{,}414$ et $\dfrac{\sqrt{7}}{2} \approx 1{,}323$. En effet, $AB^2 = 2 = \dfrac{8}{4} > \dfrac{7}{4} = AM_{\min}^2$, ce qui est cohérent avec le fait que le minimum n'est pas atteint en $t = 1$ (on a $t^2 = 1 \neq \dfrac{3}{2}$).

La distance demandée est donc
$$AB = \sqrt{2}.$$`,
          skills: ["Parabole", "Appartenance", "Distance", "Contrôle"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Projeté orthogonal et optimisation sur l'axe des abscisses",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le point $A(4\ ;\ 1)$ et la droite $d$ d'équation $2x - y + 3 = 0$. On note $H$ le projeté orthogonal de $A$ sur $d$.

Pour tout réel $t$, on note $M(t\ ;\ 0)$ le point de l'axe des abscisses d'abscisse $t$. On rappelle que la distance de $A(x_A\ ;\ y_A)$ à $d\colon ax + by + c = 0$ vaut $\dfrac{|ax_A + by_A + c|}{\sqrt{a^2 + b^2}}$ et que le projeté orthogonal $H$ s'écrit $H = A + t_0\vec n$, où $\vec n(a\ ;\ b)$ est un vecteur normal de $d$ et où $t_0$ est déterminé par la condition $H \in d$.`,
      questions: [
        {
          id: "6",
          label: "1.",
          prompt: r`Quel est le projeté orthogonal $H$ de $A(4\ ;\ 1)$ sur la droite $d$ d'équation $2x - y + 3 = 0$ ?`,
          options: [
            r`$H(0\ ;\ 3)$`,
            r`$H(2\ ;\ 7)$`,
            r`$H(1\ ;\ 5)$`,
            r`$H(-2\ ;\ -1)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La droite $d\colon 2x - y + 3 = 0$ a pour vecteur normal $\vec n(2\ ;\ -1)$. La perpendiculaire à $d$ passant par $A$ est paramétrée par
$$A + t\vec n = (4 + 2t\ ;\ 1 - t), \qquad t \in \mathbb{R}.$$
Le projeté orthogonal $H$ est le point de cette perpendiculaire qui appartient à $d$ :
$$2(4 + 2t) - (1 - t) + 3 = 0 \iff 8 + 4t - 1 + t + 3 = 0 \iff 5t + 10 = 0 \iff t = -2.$$
Ainsi,
$$H = (4 + 2\times(-2)\ ;\ 1 - (-2)) = (0\ ;\ 3).$$
Vérifions : $2\times 0 - 3 + 3 = 0$, donc $H \in d$, et $\overrightarrow{AH} = (0 - 4\ ;\ 3 - 1) = (-4\ ;\ 2) = -2(2\ ;\ -1)$ est colinéaire à $\vec n$ : $(AH) \perp d$.

Analysons les propositions :
- $H(0\ ;\ 3)$ est le point trouvé : proposition correcte ;
- $H(2\ ;\ 7)$ appartient à $d$ ($4 - 7 + 3 = 0$) mais $\overrightarrow{AH} = (-2\ ;\ 6)$ n'est pas colinéaire à $(2\ ;\ -1)$ : faux ;
- $H(1\ ;\ 5)$ appartient à $d$ ($2 - 5 + 3 = 0$) mais $\overrightarrow{AH} = (-3\ ;\ 4)$ n'est pas colinéaire à $(2\ ;\ -1)$ : faux ;
- $H(-2\ ;\ -1)$ appartient à $d$ ($-4 + 1 + 3 = 0$) mais $\overrightarrow{AH} = (-6\ ;\ -2)$ n'est pas colinéaire à $(2\ ;\ -1)$ : faux.

La bonne réponse est donc $H(0\ ;\ 3)$.`,
          skills: ["Projeté orthogonal", "Vecteur normal", "Paramétrage"],
        },
        {
          id: "7",
          label: "2.",
          prompt: r`Calculer la distance $AH$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question précédente, $A(4\ ;\ 1)$ et $H(0\ ;\ 3)$, donc
$$\overrightarrow{AH} = (0 - 4\ ;\ 3 - 1) = (-4\ ;\ 2).$$
La longueur $AH$ vaut donc
$$AH = \sqrt{(-4)^2 + 2^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}.$$

**Contrôle par la formule de la distance.** Avec $A(4\ ;\ 1)$ et $d\colon 2x - y + 3 = 0$ :
$$\mathrm{dist}(A,d) = \frac{|2\times 4 - 1\times 1 + 3|}{\sqrt{2^2 + (-1)^2}} = \frac{|8 - 1 + 3|}{\sqrt{5}} = \frac{10}{\sqrt{5}} = 2\sqrt{5}.$$
On retrouve bien $AH = \mathrm{dist}(A,d)$. La distance demandée est donc
$$AH = 2\sqrt{5}.$$`,
          skills: ["Distance", "Projeté orthogonal", "Racine carrée"],
        },
        {
          id: "8",
          label: "3.",
          prompt: r`Soit $M(t\ ;\ 0)$ un point de l'axe des abscisses. Exprimer $AM^2$ en fonction de $t$.`,
          answer: { type: "expression", expected: "t^2-8*t+17", variable: "t" },
          points: 1.5,
          solution: r`Le point $A$ a pour coordonnées $(4\ ;\ 1)$ et le point $M$ a pour coordonnées $(t\ ;\ 0)$. La distance au carré vaut
$$AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2 = (t - 4)^2 + (0 - 1)^2 = (t - 4)^2 + 1.$$
Développons :
$$(t - 4)^2 = t^2 - 8t + 16.$$
Ainsi,
$$AM^2 = t^2 - 8t + 16 + 1 = t^2 - 8t + 17.$$

**Contrôles.** Pour $t = 4$, $M(4\ ;\ 0)$ et $AM^2 = 0^2 + (0 - 1)^2 = 1$ ; la formule donne $16 - 32 + 17 = 1$. Pour $t = 0$, $M(0\ ;\ 0)$ et $AM^2 = 4^2 + 1^2 = 17$ ; la formule donne $0 - 0 + 17 = 17$. Pour $t = 2$, $M(2\ ;\ 0)$ et $AM^2 = (2 - 4)^2 + 1 = 5$ ; la formule donne $4 - 16 + 17 = 5$.

L'expression demandée est donc
$$AM^2 = t^2 - 8t + 17.$$`,
          skills: ["Distance", "Expression algébrique", "Développement"],
        },
        {
          id: "9",
          label: "4.",
          prompt: r`Déterminer la valeur minimale de $AM^2$ lorsque $M$ décrit l'axe des abscisses.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour $M(t\ ;\ 0)$,
$$AM^2 = t^2 - 8t + 17.$$
Mettons ce trinôme sous forme canonique :
$$t^2 - 8t + 17 = (t - 4)^2 - 16 + 17 = (t - 4)^2 + 1.$$
Comme $(t - 4)^2 \geqslant 0$ pour tout réel $t$, on a
$$AM^2 \geqslant 1,$$
avec égalité si et seulement si $t = 4$, c'est-à-dire pour $M(4\ ;\ 0)$. La valeur minimale de $AM^2$ est donc $1$.

**Interprétation géométrique.** Le point $A(4\ ;\ 1)$ a pour projeté orthogonal sur l'axe des abscisses le point $M_0(4\ ;\ 0)$ (la distance de $A$ à cet axe vaut $|y_A| = 1$). Le minimum de $AM$ vaut donc $1$, atteint en $M_0(4\ ;\ 0)$, et le minimum de $AM^2$ vaut $1^2 = 1$, ce qui est cohérent avec le calcul.

La valeur minimale demandée est
$$1.$$`,
          skills: ["Second degré", "Forme canonique", "Minimum", "Distance", "Projeté orthogonal"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensemble de points défini par une équidistance",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le point $F(0\ ;\ 2)$ et la droite $\mathcal{D}$ d'équation $y = 0$ (l'axe des abscisses). Pour tout point $M(x\ ;\ y)$, on note $d(M,\mathcal{D})$ la distance de $M$ à $\mathcal{D}$ ; ici $d(M,\mathcal{D}) = |y|$. On appelle $\mathcal{E}$ l'ensemble des points $M$ du plan tels que
$$MF = d(M,\mathcal{D}).$$
On rappelle que deux quantités positives sont égales si et seulement si leurs carrés sont égaux, et que la distance $MF$ vaut $\sqrt{(x - x_F)^2 + (y - y_F)^2}$.`,
      questions: [
        {
          id: "10",
          label: "1.",
          prompt: r`Quelle équation caractérise l'ensemble $\mathcal{E}$ défini par $MF = d(M,\mathcal{D})$ ?`,
          options: [
            r`$y = \dfrac{x^2}{4} + 1$`,
            r`$y = \dfrac{x^2}{4} - 1$`,
            r`$y = -\dfrac{x^2}{4} + 1$`,
            r`$y = 4x^2 + 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Soit $M(x\ ;\ y)$ un point du plan. D'une part,
$$MF^2 = (x - 0)^2 + (y - 2)^2 = x^2 + y^2 - 4y + 4.$$
D'autre part, la distance de $M$ à la droite $\mathcal{D}\colon y = 0$ est $d(M,\mathcal{D}) = |y|$, donc
$$d(M,\mathcal{D})^2 = y^2.$$
Les deux quantités $MF$ et $d(M,\mathcal{D})$ sont positives ou nulles : elles sont égales si et seulement si leurs carrés sont égaux. Ainsi,
$$M \in \mathcal{E} \iff MF^2 = d(M,\mathcal{D})^2 \iff x^2 + y^2 - 4y + 4 = y^2.$$
Les termes $y^2$ se simplifient :
$$x^2 - 4y + 4 = 0 \iff 4y = x^2 + 4 \iff y = \frac{x^2}{4} + 1.$$
L'ensemble $\mathcal{E}$ a donc pour équation $y = \dfrac{x^2}{4} + 1$ : c'est une parabole de sommet $(0\ ;\ 1)$.

Analysons les propositions :
- $y = \dfrac{x^2}{4} + 1$ : c'est l'équation obtenue, proposition correcte ;
- $y = \dfrac{x^2}{4} - 1$ : le point $(2\ ;\ 0)$ vérifie $y = \dfrac{4}{4} - 1 = 0$, mais pour ce point $MF^2 = 2^2 + (0 - 2)^2 = 8$ et $d(M,\mathcal{D})^2 = 0$ : il n'appartient pas à $\mathcal{E}$, donc l'équation est fausse ;
- $y = -\dfrac{x^2}{4} + 1$ : le point $(2\ ;\ 0)$ vérifie aussi $y = -1 + 1 = 0$, mais $MF^2 = 8 \neq 0 = d(M,\mathcal{D})^2$ : cette équation ne convient pas ;
- $y = 4x^2 + 1$ : le point $(1\ ;\ 5)$ la vérifie, or $MF^2 = 1^2 + (5 - 2)^2 = 10$ et $d(M,\mathcal{D})^2 = 25$ : ce point n'appartient pas à $\mathcal{E}$, donc l'équation est fausse.

La bonne réponse est donc $y = \dfrac{x^2}{4} + 1$.`,
          skills: ["Distance", "Équation d'ensemble", "Parabole", "Équivalence"],
        },
        {
          id: "11",
          label: "2.",
          prompt: r`Parmi les points suivants, lesquels appartiennent à l'ensemble $\mathcal{E}$ ?`,
          options: [
            r`$A(2\ ;\ 2)$`,
            r`$B(-2\ ;\ 2)$`,
            r`$C(1\ ;\ 1)$`,
            r`$D(4\ ;\ 5)$`,
            r`$E\left(1\ ;\ \dfrac{3}{2}\right)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`D'après la question 1, un point $M(x\ ;\ y)$ appartient à $\mathcal{E}$ si et seulement si $y = \dfrac{x^2}{4} + 1$. Testons chaque point (on peut aussi vérifier directement que $MF = |y|$).

**Point $A(2\ ;\ 2)$.** $\dfrac{x_A^2}{4} + 1 = \dfrac{4}{4} + 1 = 2 = y_A$. Donc $A \in \mathcal{E}$. Vérification directe : $MF = \sqrt{(2-0)^2 + (2-2)^2} = 2$ et $d(A,\mathcal{D}) = |2| = 2$.

**Point $B(-2\ ;\ 2)$.** $\dfrac{(-2)^2}{4} + 1 = 1 + 1 = 2 = y_B$. Donc $B \in \mathcal{E}$. Vérification directe : $BF = \sqrt{(-2)^2 + 0^2} = 2 = |2|$.

**Point $C(1\ ;\ 1)$.** $\dfrac{1^2}{4} + 1 = \dfrac{5}{4} \neq 1 = y_C$. Donc $C \notin \mathcal{E}$. Vérification directe : $CF^2 = 1^2 + (1 - 2)^2 = 2$ alors que $d(C,\mathcal{D})^2 = 1$.

**Point $D(4\ ;\ 5)$.** $\dfrac{4^2}{4} + 1 = 4 + 1 = 5 = y_D$. Donc $D \in \mathcal{E}$. Vérification directe : $DF^2 = 4^2 + (5 - 2)^2 = 16 + 9 = 25$, donc $DF = 5 = |5|$.

**Point $E\left(1\ ;\ \dfrac{3}{2}\right)$.** $\dfrac{1^2}{4} + 1 = \dfrac{5}{4} \neq \dfrac{3}{2} = y_E$. Donc $E \notin \mathcal{E}$. Vérification directe : $EF^2 = 1^2 + \left(\dfrac{3}{2} - 2\right)^2 = 1 + \dfrac{1}{4} = \dfrac{5}{4}$ alors que $d(E,\mathcal{D})^2 = \dfrac{9}{4}$.

Les points qui appartiennent à $\mathcal{E}$ sont donc $A$, $B$ et $D$, c'est-à-dire les propositions 1, 2 et 4.`,
          skills: ["Appartenance", "Parabole", "Distance", "Test"],
        },
        {
          id: "12",
          label: "3.",
          prompt: r`Soit $M$ un point de l'ensemble $\mathcal{E}$ d'abscisse $2$ et d'ordonnée positive. Calculer la distance $MF$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $M$ appartient à $\mathcal{E}$, donc d'après la question 1 ses coordonnées vérifient $y = \dfrac{x^2}{4} + 1$. Avec $x = 2$, on obtient
$$y = \frac{2^2}{4} + 1 = 1 + 1 = 2.$$
Ainsi $M(2\ ;\ 2)$, et son ordonnée est bien positive.

Comme $M \in \mathcal{E}$, la définition de $\mathcal{E}$ donne directement
$$MF = d(M,\mathcal{D}) = |y_M| = |2| = 2.$$
On peut vérifier par le calcul direct :
$$MF = \sqrt{(2 - 0)^2 + (2 - 2)^2} = \sqrt{4 + 0} = 2.$$
Les deux méthodes donnent le même résultat. La distance demandée est donc
$$MF = 2.$$`,
          skills: ["Parabole", "Distance", "Définition d'un ensemble", "Contrôle"],
        },
        {
          id: "13",
          label: "4.",
          prompt: r`La droite $\Delta$ d'équation $y = x + 1$ coupe l'ensemble $\mathcal{E}$ en deux points. Calculer la distance entre ces deux points.`,
          answer: { type: "numeric", value: 4 * Math.sqrt(2) },
          points: 1.5,
          solution: r`Un point $M(x\ ;\ y)$ appartient à la fois à $\mathcal{E}$ et à $\Delta$ si et seulement si
$$y = \frac{x^2}{4} + 1 \qquad\text{et}\qquad y = x + 1.$$
En égalant les deux expressions de $y$ :
$$\frac{x^2}{4} + 1 = x + 1 \iff \frac{x^2}{4} = x \iff x^2 = 4x \iff x^2 - 4x = 0 \iff x(x - 4) = 0.$$
On obtient deux solutions : $x = 0$ et $x = 4$.
- Pour $x = 0$ : $y = 0 + 1 = 1$, d'où le point $P(0\ ;\ 1)$. Vérification : $\dfrac{0^2}{4} + 1 = 1$ et $0 + 1 = 1$.
- Pour $x = 4$ : $y = 4 + 1 = 5$, d'où le point $Q(4\ ;\ 5)$. Vérification : $\dfrac{4^2}{4} + 1 = 5$ et $4 + 1 = 5$.

La distance entre les deux points d'intersection est donc
$$PQ = \sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2} = \sqrt{(4 - 0)^2 + (5 - 1)^2} = \sqrt{16 + 16} = \sqrt{32} = 4\sqrt{2}.$$
La distance demandée est donc
$$PQ = 4\sqrt{2}.$$`,
          skills: ["Intersection", "Équation du second degré", "Distance", "Parabole"],
        },
      ],
    },
  ],
};

export default exam;
