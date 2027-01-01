import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Produit scalaire dans le plan n°4.
 * Trois exercices et treize questions : triangle rectangle isocèle dans un
 * repère, cercle de diamètre et test d'appartenance, problème de synthèse
 * sur l'axe des abscisses (second degré, factorisation, minimum, ensemble vide).
 */
const exam: Exam = {
  id: "llg-1re-produit-scalaire-4",
  levelId: "premiere",
  chapterId: "1re-produit-scalaire",
  title: "Devoir type LLG / Henry-IV — Produit scalaire dans le plan (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse : trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : triangle rectangle isocèle et aire dans un repère, cercle de diamètre et appartenance de points, étude complète d'un produit scalaire le long de l'axe des abscisses avec réinvestissement du second degré (factorisation, forme canonique, ensemble vide). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Produit scalaire",
    "Second degré",
    "Cercle",
    "Synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un triangle rectangle isocèle dans un repère orthonormé",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,1),\qquad B(4\,;\,3),\qquad C(0\,;\,5).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Dans le repère orthonormé ci-dessus, calculer le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :
$$\overrightarrow{AB} = (4 - (-2)\,;\,3 - 1) = (6\,;\,2), \qquad \overrightarrow{AC} = (0 - (-2)\,;\,5 - 1) = (2\,;\,4).$$
Dans le repère orthonormé,
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 6\times 2 + 2\times 4 = 12 + 8 = 20.$$
La valeur demandée est
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 20.$$
On peut vérifier ce résultat par une autre voie : si l'on note $E$ le milieu de $[AB]$, alors $E(1\,;\,2)$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}$ n'est autre que $AB$ fois la projection de $\overrightarrow{AC}$ sur $(AB)$ ; le calcul par les coordonnées reste ici le plus direct.`,
          skills: ["Produit scalaire", "Coordonnées", "Vecteurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la nature exacte du triangle $ABC$ ?`,
          options: [
            r`Le triangle $ABC$ est rectangle et isocèle en $C$.`,
            r`Le triangle $ABC$ est rectangle en $A$ sans être isocèle.`,
            r`Le triangle $ABC$ est isocèle en $B$ sans être rectangle.`,
            r`Le triangle $ABC$ est équilatéral.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour tester la nature du triangle au sommet $C$, calculons les vecteurs $\overrightarrow{CA}$ et $\overrightarrow{CB}$ :
$$\overrightarrow{CA} = (-2 - 0\,;\,1 - 5) = (-2\,;\,-4), \qquad \overrightarrow{CB} = (4 - 0\,;\,3 - 5) = (4\,;\,-2).$$
Leur produit scalaire vaut
$$\overrightarrow{CA}\cdot\overrightarrow{CB} = (-2)\times 4 + (-4)\times(-2) = -8 + 8 = 0.$$
Les droites $(CA)$ et $(CB)$ sont donc perpendiculaires : le triangle $ABC$ est rectangle en $C$.

De plus,
$$CA^2 = (-2)^2 + (-4)^2 = 4 + 16 = 20, \qquad CB^2 = 4^2 + (-2)^2 = 16 + 4 = 20.$$
Ainsi $CA^2 = CB^2$, donc $CA = CB = 2\sqrt{5}$ : le triangle est isocèle en $C$.

Le triangle $ABC$ est donc rectangle et isocèle en $C$. C'est la première proposition.

**Vérification par les longueurs.** On a $AB^2 = (4-(-2))^2 + (3-1)^2 = 36 + 4 = 40 = CA^2 + CB^2$ : la réciproque du théorème de Pythagore confirme l'angle droit en $C$. Les autres propositions sont donc fausses : le triangle n'est ni rectangle en $A$, ni seulement isocèle en $B$, ni équilatéral (car $AB^2 = 40 \neq 20$).`,
          skills: ["Produit scalaire", "Orthogonalité", "Nature d'un triangle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'aire du triangle $ABC$ à l'aide des longueurs $CA$ et $CB$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Le triangle $ABC$ est rectangle en $C$. Son aire vaut donc la moitié du produit des longueurs des deux côtés de l'angle droit :
$$\mathcal{A}_{ABC} = \frac{1}{2}\times CA\times CB.$$
D'après la question précédente, $CA^2 = CB^2 = 20$, donc $CA = CB = \sqrt{20} = 2\sqrt{5}$. Ainsi,
$$\mathcal{A}_{ABC} = \frac{1}{2}\times 2\sqrt{5}\times 2\sqrt{5} = \frac{1}{2}\times 4\times 5 = 10.$$

**Contrôle par la formule de la hauteur.** La base $[AB]$ a pour longueur $AB = \sqrt{40} = 2\sqrt{10}$. Dans un triangle rectangle isocèle en $C$, la hauteur issue de $C$ mesure la moitié de l'hypoténuse, soit $h = \sqrt{10}$. Alors
$$\mathcal{A}_{ABC} = \frac{1}{2}\times AB\times h = \frac{1}{2}\times 2\sqrt{10}\times\sqrt{10} = 10.$$
Les deux calculs concordent. L'aire demandée est
$$\mathcal{A}_{ABC} = 10\ \text{unités d'aire}.$$`,
          skills: ["Aire d'un triangle", "Triangle rectangle", "Longueurs"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $M(t\,;\,0)$ un point de l'axe des abscisses. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $t$.`,
          answer: { type: "expression", expected: "t^2-2*t-5", variable: "t" },
          points: 1.5,
          solution: r`Les vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ ont pour coordonnées
$$\overrightarrow{MA} = (-2 - t\,;\,1 - 0) = (-2 - t\,;\,1), \qquad \overrightarrow{MB} = (4 - t\,;\,3 - 0) = (4 - t\,;\,3).$$
Le produit scalaire vaut donc
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (-2 - t)(4 - t) + 1\times 3.$$
Développons le premier produit :
$$(-2 - t)(4 - t) = -8 + 2t - 4t + t^2 = t^2 - 2t - 8.$$
En ajoutant $3$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = t^2 - 2t - 8 + 3 = t^2 - 2t - 5.$$

**Contrôle par le milieu.** Le milieu $I$ de $[AB]$ est $I(1\,;\,2)$ et $AB^2 = 40$, donc $\dfrac{AB^2}{4} = 10$. Pour $M(t\,;\,0)$,
$$MI^2 - 10 = (t-1)^2 + (0-2)^2 - 10 = t^2 - 2t + 1 + 4 - 10 = t^2 - 2t - 5,$$
ce qui confirme le résultat. L'expression demandée est
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = t^2 - 2t - 5.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Cercle de diamètre et appartenance de points",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(1\,;\,3),\qquad B(5\,;\,1),$$
et les quatre points
$$C(4\,;\,4),\qquad D(0\,;\,0),\qquad E(2\,;\,0),\qquad F(6\,;\,0).$$
On note $\Gamma$ l'ensemble des points $M$ du plan tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Montrer que $\Gamma$ est un cercle dont on précisera le centre et le rayon, puis calculer $AB^2$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $J$ le milieu de $[AB]$ :
$$J\left(\frac{1+5}{2}\,;\,\frac{3+1}{2}\right) = (3\,;\,2).$$
Pour tout point $M$ du plan, puisque $\overrightarrow{JA} + \overrightarrow{JB} = \vec 0$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (\overrightarrow{MJ} + \overrightarrow{JA})\cdot(\overrightarrow{MJ} + \overrightarrow{JB}) = (\overrightarrow{MJ} + \overrightarrow{JA})\cdot(\overrightarrow{MJ} - \overrightarrow{JA}) = MJ^2 - JA^2.$$
Or
$$AB^2 = (5-1)^2 + (1-3)^2 = 4^2 + (-2)^2 = 16 + 4 = 20,$$
donc $JA^2 = \dfrac{AB^2}{4} = 5$. Ainsi,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = 0 \iff MJ^2 = 5 \iff MJ = \sqrt{5}.$$
L'ensemble $\Gamma$ est donc le cercle de centre $J(3\,;\,2)$ et de rayon $\sqrt{5}$ : c'est le cercle de diamètre $[AB]$, d'équation
$$(x - 3)^2 + (y - 2)^2 = 5.$$
La valeur demandée est
$$AB^2 = 20.$$`,
          skills: ["Cercle de diamètre", "Milieu", "Produit scalaire", "Distance"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Quelle est une équation cartésienne du cercle $\Gamma$ ?`,
          options: [
            r`$(x - 3)^2 + (y - 2)^2 = 5$`,
            r`$(x - 3)^2 + (y - 2)^2 = 20$`,
            r`$(x + 3)^2 + (y + 2)^2 = 5$`,
            r`$x^2 + y^2 = 5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question précédente, le cercle $\Gamma$ a pour centre $J(3\,;\,2)$ et pour rayon $R = \sqrt{5}$. L'équation réduite d'un cercle de centre $(a\,;\,b)$ et de rayon $R$ est
$$(x - a)^2 + (y - b)^2 = R^2.$$
Ici $a = 3$, $b = 2$ et $R^2 = 5$, d'où
$$(x - 3)^2 + (y - 2)^2 = 5.$$

Analysons les propositions :
- $(x - 3)^2 + (y - 2)^2 = 5$ est l'équation obtenue : proposition correcte ;
- $(x - 3)^2 + (y - 2)^2 = 20$ utilise $AB^2 = 20$ au lieu de $R^2 = 5$ : fausse ;
- $(x + 3)^2 + (y + 2)^2 = 5$ correspond au centre $(-3\,;\,-2)$ : fausse ;
- $x^2 + y^2 = 5$ correspond au centre $O(0\,;\,0)$ : fausse.

La bonne réponse est la première proposition.`,
          skills: ["Équation de cercle", "Centre", "Rayon"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Parmi les points $C$, $D$, $E$ et $F$, lesquels appartiennent au cercle $\Gamma$ ?`,
          options: [
            r`$C(4\,;\,4)$`,
            r`$D(0\,;\,0)$`,
            r`$E(2\,;\,0)$`,
            r`$F(6\,;\,0)$`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 1.5,
          solution: r`Un point $M(x\,;\,y)$ appartient à $\Gamma$ si et seulement si $MJ^2 = 5$, c'est-à-dire
$$(x - 3)^2 + (y - 2)^2 = 5,$$
ou de façon équivalente $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$. Testons chaque point.

**Point $C(4\,;\,4)$.** $CJ^2 = (4-3)^2 + (4-2)^2 = 1^2 + 2^2 = 1 + 4 = 5$. Donc $C \in \Gamma$. Vérification directe : $\overrightarrow{CA} = (-3\,;\,-1)$ et $\overrightarrow{CB} = (1\,;\,-3)$, d'où $\overrightarrow{CA}\cdot\overrightarrow{CB} = -3 + 3 = 0$.

**Point $D(0\,;\,0)$.** $DJ^2 = (0-3)^2 + (0-2)^2 = 9 + 4 = 13 \neq 5$. Donc $D \notin \Gamma$. Vérification : $\overrightarrow{DA} = (1\,;\,3)$ et $\overrightarrow{DB} = (5\,;\,1)$, d'où $\overrightarrow{DA}\cdot\overrightarrow{DB} = 5 + 3 = 8 \neq 0$.

**Point $E(2\,;\,0)$.** $EJ^2 = (2-3)^2 + (0-2)^2 = 1 + 4 = 5$. Donc $E \in \Gamma$. Vérification : $\overrightarrow{EA} = (-1\,;\,3)$ et $\overrightarrow{EB} = (3\,;\,1)$, d'où $\overrightarrow{EA}\cdot\overrightarrow{EB} = -3 + 3 = 0$.

**Point $F(6\,;\,0)$.** $FJ^2 = (6-3)^2 + (0-2)^2 = 9 + 4 = 13 \neq 5$. Donc $F \notin \Gamma$.

Les points qui appartiennent à $\Gamma$ sont donc $C$ et $E$ (propositions 1 et 3).`,
          skills: ["Appartenance", "Équation de cercle", "Produit scalaire", "Test"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Calculer $\overrightarrow{DA}\cdot\overrightarrow{DB}$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1,
          solution: r`Le point $D$ est l'origine du repère. Ainsi,
$$\overrightarrow{DA} = (1 - 0\,;\,3 - 0) = (1\,;\,3), \qquad \overrightarrow{DB} = (5 - 0\,;\,1 - 0) = (5\,;\,1).$$
Le produit scalaire vaut
$$\overrightarrow{DA}\cdot\overrightarrow{DB} = 1\times 5 + 3\times 1 = 5 + 3 = 8.$$
On vérifie la cohérence avec le cercle $\Gamma$ : comme $J(3\,;\,2)$,
$$\overrightarrow{DA}\cdot\overrightarrow{DB} = DJ^2 - JA^2 = (3^2 + 2^2) - 5 = 13 - 5 = 8.$$
Comme $8 > 0$, le point $D$ est extérieur au cercle $\Gamma$, ce qui confirme qu'il n'y appartient pas. La valeur demandée est
$$\overrightarrow{DA}\cdot\overrightarrow{DB} = 8.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Cercle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : un produit scalaire sur l'axe des abscisses",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-3\,;\,1),\qquad B(2\,;\,4),$$
et l'on note $I$ le milieu de $[AB]$. Pour tout réel $k$, on appelle $\mathcal{E}_k$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k.$$
Enfin, pour tout réel $t$, on considère le point $M_t(t\,;\,0)$ de l'axe des abscisses et l'on pose
$$f(t) = \overrightarrow{M_tA}\cdot\overrightarrow{M_tB}.$$`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Exprimer $f(t)$ en fonction de $t$.`,
          answer: { type: "expression", expected: "t^2+t-2", variable: "t" },
          points: 1.5,
          solution: r`Calculons les coordonnées des vecteurs $\overrightarrow{M_tA}$ et $\overrightarrow{M_tB}$ :
$$\overrightarrow{M_tA} = (-3 - t\,;\,1 - 0) = (-3 - t\,;\,1), \qquad \overrightarrow{M_tB} = (2 - t\,;\,4 - 0) = (2 - t\,;\,4).$$
Ainsi,
$$f(t) = \overrightarrow{M_tA}\cdot\overrightarrow{M_tB} = (-3 - t)(2 - t) + 1\times 4.$$
Développons le premier produit :
$$(-3 - t)(2 - t) = -6 + 3t - 2t + t^2 = t^2 + t - 6.$$
En ajoutant $4$,
$$f(t) = t^2 + t - 6 + 4 = t^2 + t - 2.$$

**Contrôle par le milieu.** Le milieu de $[AB]$ est
$$I\left(\frac{-3 + 2}{2}\,;\,\frac{1 + 4}{2}\right) = \left(-\frac{1}{2}\,;\,\frac{5}{2}\right).$$
Or $AB^2 = (2 - (-3))^2 + (4 - 1)^2 = 25 + 9 = 34$, donc $\dfrac{AB^2}{4} = \dfrac{17}{2}$. Pour $M_t(t\,;\,0)$,
$$M_tI^2 - \frac{17}{2} = \left(t + \frac{1}{2}\right)^2 + \left(0 - \frac{5}{2}\right)^2 - \frac{17}{2} = t^2 + t + \frac{1}{4} + \frac{25}{4} - \frac{34}{4} = t^2 + t - 2,$$
ce qui confirme le résultat. L'expression demandée est donc
$$f(t) = t^2 + t - 2.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique", "Milieu"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Résoudre l'équation $f(t) = 0$ et donner la plus grande des deux solutions.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $f(t) = t^2 + t - 2$. Résolvons
$$t^2 + t - 2 = 0.$$
Le discriminant vaut
$$\Delta = b^2 - 4ac = 1^2 - 4\times 1\times (-2) = 1 + 8 = 9 = 3^2 > 0.$$
L'équation admet donc deux solutions réelles distinctes :
$$t_1 = \frac{-1 - 3}{2} = -2, \qquad t_2 = \frac{-1 + 3}{2} = 1.$$
On pouvait aussi factoriser directement :
$$t^2 + t - 2 = (t - 1)(t + 2),$$
car $1$ et $-2$ ont pour somme $-1$ (opposé du coefficient de $t$) et pour produit $-2$.

Les solutions sont donc $t = -2$ et $t = 1$ ; la plus grande est
$$t = 1.$$
Géométriquement, $M_{-2}(-2\,;\,0)$ et $M_1(1\,;\,0)$ sont les points de l'axe des abscisses à partir desquels le segment $[AB]$ est vu sous un angle droit : ce sont les intersections de l'axe avec le cercle de diamètre $[AB]$.`,
          skills: ["Second degré", "Discriminant", "Factorisation", "Équation"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Déterminer la valeur minimale de $f(t)$ lorsque $t$ décrit $\mathbb{R}$.`,
          answer: { type: "numeric", value: -2.25, tolerance: 0 },
          points: 2,
          solution: r`La fonction $f$ est un trinôme du second degré : $f(t) = t^2 + t - 2$, de coefficient dominant $a = 1 > 0$. Elle admet donc un minimum en
$$t_0 = -\frac{b}{2a} = -\frac{1}{2}.$$
Mettons $f(t)$ sous forme canonique :
$$f(t) = t^2 + t - 2 = \left(t + \frac{1}{2}\right)^2 - \frac{1}{4} - 2 = \left(t + \frac{1}{2}\right)^2 - \frac{9}{4}.$$
Comme $\left(t + \dfrac{1}{2}\right)^2 \geqslant 0$ pour tout réel $t$, on obtient
$$f(t) \geqslant -\frac{9}{4},$$
avec égalité si et seulement si $t = -\dfrac{1}{2}$. Le minimum de $f$ sur $\mathbb{R}$ est donc
$$-\frac{9}{4} = -2{,}25,$$
atteint au point $M_{-1/2}\left(-\dfrac{1}{2}\,;\,0\right)$.

**Interprétation géométrique.** On a $\overrightarrow{M_tA}\cdot\overrightarrow{M_tB} = M_tI^2 - \dfrac{17}{2}$. Le minimum est atteint lorsque $M_t$ est le point de l'axe des abscisses le plus proche de $I\left(-\dfrac{1}{2}\,;\,\dfrac{5}{2}\right)$, c'est-à-dire le projeté orthogonal de $I$ sur l'axe, de coordonnées $\left(-\dfrac{1}{2}\,;\,0\right)$. La valeur minimale vaut alors $\left(\dfrac{5}{2}\right)^2 - \dfrac{17}{2} = \dfrac{25}{4} - \dfrac{34}{4} = -\dfrac{9}{4}$.`,
          skills: ["Second degré", "Forme canonique", "Minimum", "Produit scalaire"],
        },
        {
          id: "12",
          label: "4.",
          prompt: r`Quels sont les points de l'axe des abscisses qui appartiennent à $\mathcal{E}_0$ ?`,
          options: [
            r`Les points de coordonnées $(1\,;\,0)$ et $(-2\,;\,0)$.`,
            r`Les points de coordonnées $(1\,;\,0)$ et $(2\,;\,0)$.`,
            r`Le point de coordonnées $(1\,;\,0)$ uniquement.`,
            r`Les points de coordonnées $(-1\,;\,0)$ et $(2\,;\,0)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Un point de l'axe des abscisses est de la forme $M_t(t\,;\,0)$. Il appartient à $\mathcal{E}_0$ si et seulement si
$$\overrightarrow{M_tA}\cdot\overrightarrow{M_tB} = 0, \qquad\text{c'est-à-dire}\qquad f(t) = 0.$$
D'après la question 2, les solutions de $f(t) = 0$ sont $t = -2$ et $t = 1$. Les points de l'axe des abscisses appartenant à $\mathcal{E}_0$ sont donc
$$M_{-2}(-2\,;\,0) \qquad\text{et}\qquad M_1(1\,;\,0).$$

Analysons les propositions :
- $(1\,;\,0)$ et $(-2\,;\,0)$ sont les deux points trouvés : proposition correcte ;
- $(1\,;\,0)$ et $(2\,;\,0)$ : $t = 2$ donne $f(2) = 4 + 2 - 2 = 4 \neq 0$, donc $(2\,;\,0) \notin \mathcal{E}_0$ : fausse ;
- $(1\,;\,0)$ uniquement : on oublie la solution $t = -2$ : fausse ;
- $(-1\,;\,0)$ et $(2\,;\,0)$ : $f(-1) = 1 - 1 - 2 = -2 \neq 0$ et $f(2) = 4 \neq 0$ : fausse (il s'agit d'une erreur de signe dans la factorisation).

La bonne réponse est la première proposition.`,
          skills: ["Équation", "Factorisation", "Ensemble de points", "Lecture graphique"],
        },
        {
          id: "13",
          label: "5.",
          prompt: r`Que peut-on dire de l'ensemble $\mathcal{E}_{-9}$ défini par $\overrightarrow{MA}\cdot\overrightarrow{MB} = -9$ ?`,
          options: [
            r`$\mathcal{E}_{-9}$ est l'ensemble vide.`,
            r`$\mathcal{E}_{-9}$ est réduit à un seul point.`,
            r`$\mathcal{E}_{-9}$ est le cercle de centre $I$ et de rayon $\dfrac{\sqrt{2}}{2}$.`,
            r`$\mathcal{E}_{-9}$ est le cercle de centre $I$ et de rayon $\dfrac{1}{2}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Pour tout point $M$ du plan, comme $I$ est le milieu de $[AB]$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA})\cdot(\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2.$$
Or $AB^2 = 34$, donc $IA^2 = \dfrac{AB^2}{4} = \dfrac{34}{4} = \dfrac{17}{2} = 8{,}5$. Ainsi,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{17}{2}.$$
La condition $M \in \mathcal{E}_{-9}$ équivaut donc à
$$MI^2 - \frac{17}{2} = -9 \iff MI^2 = -9 + \frac{17}{2} = -\frac{18}{2} + \frac{17}{2} = -\frac{1}{2}.$$
Or un carré de distance, $MI^2$, est toujours positif ou nul : l'équation $MI^2 = -\dfrac{1}{2}$ n'admet aucune solution réelle. Donc
$$\mathcal{E}_{-9} = \varnothing.$$

Analysons les propositions :
- $\mathcal{E}_{-9}$ est vide : c'est la bonne conclusion ;
- réduit à un seul point : ce serait le cas si $k + \dfrac{AB^2}{4} = 0$, soit $k = -\dfrac{17}{2} = -8{,}5$, et non $k = -9$ ;
- cercle de rayon $\dfrac{\sqrt{2}}{2}$ : on obtiendrait ce rayon en calculant par erreur $MI^2 = 9 - 8{,}5 = 0{,}5$, c'est-à-dire en changeant le signe de $k$ ; c'est faux ;
- cercle de rayon $\dfrac{1}{2}$ : on obtiendrait ce rayon en confondant $MI^2 = \dfrac{1}{2}$ avec $MI = \dfrac{1}{2}$ ; c'est faux également, et de toute façon $MI^2 = -\dfrac{1}{2}$ est impossible.

La bonne réponse est donc la première proposition : $\mathcal{E}_{-9}$ est l'ensemble vide.`,
          skills: ["Ensemble de points", "Discussion", "Cercle", "Cas limites", "Second degré"],
        },
      ],
    },
  ],
};

export default exam;
