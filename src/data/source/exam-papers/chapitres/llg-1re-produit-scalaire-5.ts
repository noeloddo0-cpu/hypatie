import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Produit scalaire dans le plan n°5.
 * Quatre exercices et quatorze questions : normes et orthogonalité, triangle
 * obtus (Al-Kashi, aire, angle), ensemble de points et seuil d'intersection
 * avec une droite, triangle équilatéral et maximum d'un produit scalaire
 * sur un cercle (question « pour aller plus loin »).
 */
const exam: Exam = {
  id: "llg-1re-produit-scalaire-5",
  levelId: "premiere",
  chapterId: "1re-produit-scalaire",
  title: "Devoir type LLG / Henry-IV — Produit scalaire dans le plan (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi grand lycée : quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : normes et orthogonalité, triangle obtus avec Al-Kashi et aire, ensemble de points et seuil d'intersection avec une droite, maximum d'un produit scalaire sur un cercle (question pour aller plus loin). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Produit scalaire",
    "Al-Kashi",
    "Ensemble de points",
    "Majoration",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Normes, orthogonalité et paramètre",
      statement: r`Soient $\vec u$ et $\vec v$ deux vecteurs du plan tels que
$$\|\vec u\| = 1,\qquad \|\vec v\| = 2,\qquad \vec u\cdot\vec v = 1.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer $\|\vec u + \vec v\|^2$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`En développant le carré scalaire,
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
Avec $\|\vec u\|^2 = 1$, $\|\vec v\|^2 = 4$ et $\vec u\cdot\vec v = 1$ :
$$\|\vec u + \vec v\|^2 = 1 + 2\times 1 + 4 = 7.$$
La valeur demandée est donc
$$\|\vec u + \vec v\|^2 = 7.$$
On peut vérifier la cohérence : $\|\vec u + \vec v\| = \sqrt{7} \approx 2{,}65$, ce qui est bien compris entre $\|\vec v\| - \|\vec u\| = 1$ et $\|\vec u\| + \|\vec v\| = 3$.`,
          skills: ["Norme d'une somme", "Produit scalaire", "Développement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\|\vec u - \vec v\|$.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.5,
          solution: r`De même,
$$\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2 = 1 - 2\times 1 + 4 = 3.$$
Comme une norme est positive,
$$\|\vec u - \vec v\| = \sqrt{3}.$$

**Contrôle par l'identité du parallélogramme.** On doit avoir
$$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 2\left(\|\vec u\|^2 + \|\vec v\|^2\right).$$
Ici, le membre de gauche vaut $7 + 3 = 10$ et le membre de droite vaut $2(1 + 4) = 10$ : l'égalité est bien vérifiée. La valeur demandée est
$$\|\vec u - \vec v\| = \sqrt{3}.$$`,
          skills: ["Norme d'une différence", "Produit scalaire", "Parallélogramme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le réel $\lambda$ tel que les vecteurs $\vec u + \vec v$ et $\vec u + \lambda\vec v$ soient orthogonaux.`,
          options: [
            r`$\lambda = -\dfrac{2}{5}$`,
            r`$\lambda = \dfrac{2}{5}$`,
            r`$\lambda = -\dfrac{5}{2}$`,
            r`$\lambda = -\dfrac{1}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Les vecteurs $\vec u + \vec v$ et $\vec u + \lambda\vec v$ sont orthogonaux si et seulement si leur produit scalaire est nul. Par bilinéarité,
$$(\vec u + \vec v)\cdot(\vec u + \lambda\vec v) = \vec u\cdot\vec u + \lambda\,\vec u\cdot\vec v + \vec v\cdot\vec u + \lambda\,\vec v\cdot\vec v.$$
Comme $\vec u\cdot\vec v = \vec v\cdot\vec u = 1$, $\|\vec u\|^2 = 1$ et $\|\vec v\|^2 = 4$, il vient
$$(\vec u + \vec v)\cdot(\vec u + \lambda\vec v) = 1 + \lambda + 1 + 4\lambda = 2 + 5\lambda.$$
Ainsi,
$$(\vec u + \vec v)\cdot(\vec u + \lambda\vec v) = 0 \iff 2 + 5\lambda = 0 \iff \lambda = -\frac{2}{5}.$$

Analysons les propositions :
- $\lambda = -\dfrac{2}{5}$ est la valeur trouvée : proposition correcte ;
- $\lambda = \dfrac{2}{5}$ donne $2 + 5\times\dfrac{2}{5} = 4 \neq 0$ : fausse (erreur de signe) ;
- $\lambda = -\dfrac{5}{2}$ est l'inverse de $-\dfrac{2}{5}$ : elle donne $2 - \dfrac{25}{2} \neq 0$ : fausse ;
- $\lambda = -\dfrac{1}{2}$ donne $2 - \dfrac{5}{2} = -\dfrac{1}{2} \neq 0$ : fausse.

La bonne réponse est $\lambda = -\dfrac{2}{5}$.`,
          skills: ["Bilinéarité", "Orthogonalité", "Équation", "Paramètre"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un triangle très obtus",
      statement: r`Soit $ABC$ un triangle tel que
$$AB = 7,\qquad AC = 3,\qquad BC = 8.$$
On note $I$ le milieu de $[BC]$. On rappelle les formules d'Al-Kashi et de la médiane :
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}), \qquad AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Déterminer $\cos(\widehat{BAC})$.`,
          answer: { type: "numeric", value: -1 / 7 },
          points: 1.5,
          solution: r`Le côté opposé au sommet $A$ est $[BC]$. La formule d'Al-Kashi donne
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}).$$
En remplaçant $AB = 7$, $AC = 3$ et $BC = 8$ :
$$8^2 = 7^2 + 3^2 - 2\times 7\times 3\cos(\widehat{BAC}),$$
$$64 = 49 + 9 - 42\cos(\widehat{BAC}),$$
$$64 = 58 - 42\cos(\widehat{BAC}).$$
Ainsi,
$$-42\cos(\widehat{BAC}) = 64 - 58 = 6, \qquad \cos(\widehat{BAC}) = -\frac{6}{42} = -\frac{1}{7}.$$
Le cosinus est négatif, donc l'angle $\widehat{BAC}$ est obtus. La valeur demandée est
$$\cos(\widehat{BAC}) = -\frac{1}{7}.$$`,
          skills: ["Al-Kashi", "Angle obtus", "Cosinus"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Calculer $AI^2$.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $I$ est le milieu de $[BC]$. D'après le théorème de la médiane,
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
En remplaçant :
$$7^2 + 3^2 = 2AI^2 + \frac{8^2}{2},$$
$$49 + 9 = 2AI^2 + \frac{64}{2},$$
$$58 = 2AI^2 + 32.$$
On en déduit
$$2AI^2 = 58 - 32 = 26, \qquad AI^2 = 13, \qquad AI = \sqrt{13}.$$
La valeur demandée est
$$AI^2 = 13.$$
On peut vérifier la vraisemblance : $AI = \sqrt{13} \approx 3{,}61 < 4 = \dfrac{BC}{2}$, ce qui est cohérent avec l'angle obtus en $A$.`,
          skills: ["Théorème de la médiane", "Distance", "Calcul"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Calculer l'aire du triangle $ABC$ à partir de $\sin(\widehat{BAC})$.`,
          answer: { type: "numeric", value: 6 * Math.sqrt(3) },
          points: 1.5,
          solution: r`L'aire du triangle vaut
$$\mathcal{A} = \frac{1}{2}\times AB\times AC\times \sin(\widehat{BAC}).$$
Déterminons $\sin(\widehat{BAC})$. On sait que $\cos(\widehat{BAC}) = -\dfrac{1}{7}$ et que $\cos^2\theta + \sin^2\theta = 1$. Comme $\widehat{BAC} \in [0\,;\pi]$, son sinus est positif :
$$\sin^2(\widehat{BAC}) = 1 - \left(-\frac{1}{7}\right)^2 = 1 - \frac{1}{49} = \frac{48}{49},$$
$$\sin(\widehat{BAC}) = \frac{\sqrt{48}}{7} = \frac{4\sqrt{3}}{7}.$$
On en déduit
$$\mathcal{A} = \frac{1}{2}\times 7\times 3\times \frac{4\sqrt{3}}{7} = \frac{1}{2}\times 3\times 4\sqrt{3} = 6\sqrt{3}.$$
La valeur exacte de l'aire est donc
$$\mathcal{A} = 6\sqrt{3}.$$`,
          skills: ["Aire d'un triangle", "Trigonométrie", "Al-Kashi"],
        },
        {
          id: "7",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes sur le triangle $ABC$ de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`L'angle $\widehat{BAC}$ est obtus.`,
            r`La médiane issue de $A$ a pour longueur $\sqrt{13}$.`,
            r`Le triangle $ABC$ est rectangle en $A$.`,
            r`On a $\cos(\widehat{ABC}) = \dfrac{13}{14}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1,
          solution: r`Reprenons chaque affirmation.

**Affirmation 1.** On a $\cos(\widehat{BAC}) = -\dfrac{1}{7} < 0$, donc l'angle $\widehat{BAC}$ est obtus. L'affirmation est vraie.

**Affirmation 2.** D'après la question 2, $AI^2 = 13$ donc $AI = \sqrt{13}$. L'affirmation est vraie.

**Affirmation 3.** Le triangle serait rectangle en $A$ si et seulement si $BC^2 = AB^2 + AC^2$. Or $BC^2 = 64$ et $AB^2 + AC^2 = 49 + 9 = 58$. Comme $64 \neq 58$, le triangle n'est pas rectangle en $A$ (en fait $BC^2 > AB^2 + AC^2$, donc $\widehat{BAC}$ est obtus). L'affirmation est fausse.

**Affirmation 4.** Appliquons Al-Kashi au sommet $B$ ; le côté opposé est $[AC]$ :
$$AC^2 = BA^2 + BC^2 - 2\,BA\cdot BC\cos(\widehat{ABC}).$$
Donc
$$\cos(\widehat{ABC}) = \frac{BA^2 + BC^2 - AC^2}{2\,BA\cdot BC} = \frac{49 + 64 - 9}{2\times 7\times 8} = \frac{104}{112} = \frac{13}{14}.$$
L'affirmation est vraie.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Al-Kashi", "Médiane", "Angle obtus", "Référence"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensemble de points et seuil d'intersection avec une droite",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,1),\qquad B(4\,;\,3),$$
et l'on note $I$ le milieu de $[AB]$. Pour tout réel $k$, on appelle $\mathcal{E}_k$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k.$$
On note enfin $\Delta$ la droite d'équation $y = x$.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Montrer que $\mathcal{E}_{-1}$ est un cercle dont on précisera le centre et le rayon. Donner la valeur du rayon.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Le milieu $I$ de $[AB]$ a pour coordonnées
$$I\left(\frac{-2 + 4}{2}\,;\,\frac{1 + 3}{2}\right) = (1\,;\,2).$$
Pour tout point $M$ du plan, puisque $I$ est le milieu de $[AB]$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA})\cdot(\overrightarrow{MI} + \overrightarrow{IB}) = (\overrightarrow{MI} + \overrightarrow{IA})\cdot(\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2.$$
Or
$$AB^2 = (4 - (-2))^2 + (3 - 1)^2 = 6^2 + 2^2 = 36 + 4 = 40,$$
donc $IA^2 = \dfrac{AB^2}{4} = 10$. Ainsi,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - 10.$$
La condition $M \in \mathcal{E}_{-1}$ équivaut donc à
$$MI^2 - 10 = -1 \iff MI^2 = 9 \iff MI = 3.$$
L'ensemble $\mathcal{E}_{-1}$ est donc le cercle de centre $I(1\,;\,2)$ et de rayon $3$. Son équation est
$$(x - 1)^2 + (y - 2)^2 = 9.$$
Le rayon demandé est
$$r = 3.$$`,
          skills: ["Ensemble de points", "Cercle", "Milieu", "Produit scalaire"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Soit $M$ un point de la droite $\Delta$ d'équation $y = x$, de coordonnées $(t\,;\,t)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $t$.`,
          answer: { type: "expression", expected: "2*t^2-6*t-5", variable: "t" },
          points: 1.5,
          solution: r`Pour $M(t\,;\,t)$, les coordonnées des vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont
$$\overrightarrow{MA} = (-2 - t\,;\,1 - t), \qquad \overrightarrow{MB} = (4 - t\,;\,3 - t).$$
Le produit scalaire vaut
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (-2 - t)(4 - t) + (1 - t)(3 - t).$$
Développons chaque terme :
$$(-2 - t)(4 - t) = -8 + 2t - 4t + t^2 = t^2 - 2t - 8,$$
$$(1 - t)(3 - t) = 3 - t - 3t + t^2 = t^2 - 4t + 3.$$
En additionnant,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (t^2 - 2t - 8) + (t^2 - 4t + 3) = 2t^2 - 6t - 5.$$

**Contrôle par le milieu.** Avec $I(1\,;\,2)$ et $IA^2 = 10$,
$$MI^2 - 10 = (t - 1)^2 + (t - 2)^2 - 10 = (t^2 - 2t + 1) + (t^2 - 4t + 4) - 10 = 2t^2 - 6t - 5,$$
ce qui confirme le résultat. L'expression demandée est
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = 2t^2 - 6t - 5.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Justifier que la droite $\Delta$ coupe $\mathcal{E}_0$ en deux points distincts, puis calculer la somme de leurs abscisses.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Un point $M(t\,;\,t)$ de $\Delta$ appartient à $\mathcal{E}_0$ si et seulement si
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = 0 \iff 2t^2 - 6t - 5 = 0.$$
Calculons le discriminant de cette équation du second degré :
$$\Delta' = (-6)^2 - 4\times 2\times (-5) = 36 + 40 = 76.$$
Comme $\Delta' = 76 > 0$, l'équation admet deux solutions réelles distinctes :
$$t_1 = \frac{6 - \sqrt{76}}{4} = \frac{6 - 2\sqrt{19}}{4} = \frac{3 - \sqrt{19}}{2}, \qquad t_2 = \frac{6 + \sqrt{76}}{4} = \frac{3 + \sqrt{19}}{2}.$$
La droite $\Delta$ coupe donc $\mathcal{E}_0$ en deux points distincts, de coordonnées $\left(t_1\,;\,t_1\right)$ et $\left(t_2\,;\,t_2\right)$.

La somme des abscisses vaut, d'après la somme des racines d'un trinôme du second degré ($t_1 + t_2 = -\dfrac{b}{a}$),
$$t_1 + t_2 = -\frac{-6}{2} = 3.$$
On vérifie directement :
$$\frac{3 - \sqrt{19}}{2} + \frac{3 + \sqrt{19}}{2} = \frac{6}{2} = 3.$$
La somme demandée est
$$t_1 + t_2 = 3.$$`,
          skills: ["Second degré", "Discriminant", "Somme des racines", "Intersection"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Déterminer la plus petite valeur du réel $k$ pour laquelle la droite $\Delta$ possède au moins un point commun avec l'ensemble $\mathcal{E}_k$.`,
          answer: { type: "numeric", value: -9.5, tolerance: 0 },
          points: 1,
          solution: r`Soit $k$ un réel. Un point $M(t\,;\,t)$ de $\Delta$ appartient à $\mathcal{E}_k$ si et seulement si
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k \iff 2t^2 - 6t - 5 = k \iff 2t^2 - 6t - 5 - k = 0.$$
La droite $\Delta$ possède au moins un point commun avec $\mathcal{E}_k$ si et seulement si cette équation du second degré admet au moins une solution réelle, c'est-à-dire si et seulement si son discriminant est positif ou nul :
$$\Delta' = (-6)^2 - 4\times 2\times (-5 - k) = 36 + 40 + 8k = 76 + 8k \geqslant 0.$$
Ainsi,
$$76 + 8k \geqslant 0 \iff 8k \geqslant -76 \iff k \geqslant -\frac{76}{8} = -\frac{19}{2}.$$
La plus petite valeur possible de $k$ est donc
$$k_{\min} = -\frac{19}{2} = -9{,}5.$$

**Interprétation par le minimum de $f$.** On pouvait aussi raisonner par les fonctions : pour $M(t\,;\,t)$ sur $\Delta$, on a $\overrightarrow{MA}\cdot\overrightarrow{MB} = f(t) = 2t^2 - 6t - 5$. Or
$$f(t) = 2\left(t - \frac{3}{2}\right)^2 - 2\times\frac{9}{4} - 5 = 2\left(t - \frac{3}{2}\right)^2 - \frac{9}{2} - 5 = 2\left(t - \frac{3}{2}\right)^2 - \frac{19}{2}.$$
Ainsi $f(t) \geqslant -\dfrac{19}{2}$ pour tout réel $t$, avec égalité pour $t = \dfrac{3}{2}$. L'équation $f(t) = k$ admet une solution si et seulement si $k \geqslant -\dfrac{19}{2}$. Pour $k = -\dfrac{19}{2}$, l'ensemble $\mathcal{E}_k$ est tangent à $\Delta$ au point $\left(\dfrac{3}{2}\,;\,\dfrac{3}{2}\right)$. La plus petite valeur de $k$ est donc
$$k = -\frac{19}{2} = -9{,}5.$$`,
          skills: ["Second degré", "Discriminant", "Minimum", "Intersection", "Tangence"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Triangle équilatéral et maximum d'un produit scalaire",
      statement: r`Soit $ABC$ un triangle équilatéral de côté $6$. On note $I$ le milieu du segment $[BC]$.

Pour tout réel $k$, on appelle $\mathcal{F}_k$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MB}\cdot\overrightarrow{MC} = k.$$
Enfin, on note $\mathcal{C}'$ le cercle de centre $A$ et de rayon $3$.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Calculer la longueur $AI$ dans le triangle équilatéral $ABC$ de côté $6$.`,
          answer: { type: "numeric", value: 3 * Math.sqrt(3) },
          points: 1.5,
          solution: r`Dans le triangle équilatéral $ABC$, le point $I$ est le milieu de $[BC]$. La médiane issue de $A$ est aussi la hauteur et la bissectrice issue de $A$. En particulier, le triangle $ABI$ est rectangle en $I$ et
$$BI = \frac{BC}{2} = 3.$$
Le théorème de Pythagore dans le triangle $ABI$ donne
$$AI^2 = AB^2 - BI^2 = 6^2 - 3^2 = 36 - 9 = 27.$$
Ainsi,
$$AI = \sqrt{27} = 3\sqrt{3}.$$

**Vérification par le produit scalaire.** Dans le triangle équilatéral, $\widehat{ABI} = 60^\circ$, donc
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = BA\times BC\times \cos 60^\circ = 6\times 6\times \frac{1}{2} = 18.$$
Par projection, $\overrightarrow{BA}\cdot\overrightarrow{BC} = BI\times BC = 3\times 6 = 18$, ce qui est cohérent. La longueur demandée est
$$AI = 3\sqrt{3}.$$`,
          skills: ["Triangle équilatéral", "Pythagore", "Médiane", "Produit scalaire"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Montrer que $\overrightarrow{MB}\cdot\overrightarrow{MC} = MI^2 - 9$, puis déterminer le rayon du cercle $\mathcal{F}_7$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $I$ est le milieu de $[BC]$, donc $\overrightarrow{IB} = -\overrightarrow{IC}$. Pour tout point $M$ du plan,
$$\overrightarrow{MB}\cdot\overrightarrow{MC} = (\overrightarrow{MI} + \overrightarrow{IB})\cdot(\overrightarrow{MI} + \overrightarrow{IC}) = (\overrightarrow{MI} + \overrightarrow{IB})\cdot(\overrightarrow{MI} - \overrightarrow{IB}) = MI^2 - IB^2.$$
Or $BC = 6$ et $I$ est le milieu de $[BC]$, donc $IB = 3$ et $IB^2 = 9$. Ainsi,
$$\overrightarrow{MB}\cdot\overrightarrow{MC} = MI^2 - 9.$$
Par conséquent,
$$M \in \mathcal{F}_7 \iff MI^2 - 9 = 7 \iff MI^2 = 16 \iff MI = 4.$$
L'ensemble $\mathcal{F}_7$ est donc le cercle de centre $I$ et de rayon $4$. Le rayon demandé est
$$r = 4.$$`,
          skills: ["Produit scalaire", "Milieu", "Cercle", "Ensemble de points"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`**Pour aller plus loin.** Pour tout point $M$ du cercle $\mathcal{C}'$ de centre $A$ et de rayon $3$, déterminer la valeur maximale de $\overrightarrow{MB}\cdot\overrightarrow{MC}$.`,
          answer: { type: "numeric", value: 27 + 18 * Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout point $M$ du plan,
$$\overrightarrow{MB}\cdot\overrightarrow{MC} = MI^2 - 9.$$
Maximiser $\overrightarrow{MB}\cdot\overrightarrow{MC}$ revient donc à maximiser la distance $MI$ lorsque $M$ décrit le cercle $\mathcal{C}'$ de centre $A$ et de rayon $3$.

Pour tout point $M$ de $\mathcal{C}'$, on a $MA = 3$. D'après l'inégalité triangulaire dans le triangle $AMI$ (éventuellement aplati),
$$MI \leqslant MA + AI = 3 + 3\sqrt{3}.$$
Montrons que cette borne est atteinte. Soit $M_0$ le point de $\mathcal{C}'$ diamétralement opposé au point d'intersection de la demi-droite $[AI)$ avec $\mathcal{C}'$ : autrement dit, $M_0$ est le point de $\mathcal{C}'$ situé sur la demi-droite d'origine $A$ de sens opposé à $\overrightarrow{AI}$. Alors $A$ appartient au segment $[M_0I]$, donc
$$M_0I = M_0A + AI = 3 + 3\sqrt{3},$$
et l'inégalité triangulaire est une égalité pour ce point. La distance $MI$ est donc maximale pour $M = M_0$, et sa valeur maximale est $3 + 3\sqrt{3}$.

On en déduit la valeur maximale du produit scalaire :
$$\left(\overrightarrow{MB}\cdot\overrightarrow{MC}\right)_{\max} = \left(3 + 3\sqrt{3}\right)^2 - 9.$$
Développons :
$$\left(3 + 3\sqrt{3}\right)^2 = 3^2 + 2\times 3\times 3\sqrt{3} + \left(3\sqrt{3}\right)^2 = 9 + 18\sqrt{3} + 27 = 36 + 18\sqrt{3}.$$
Ainsi,
$$\left(\overrightarrow{MB}\cdot\overrightarrow{MC}\right)_{\max} = 36 + 18\sqrt{3} - 9 = 27 + 18\sqrt{3}.$$
La valeur maximale demandée est donc
$$27 + 18\sqrt{3}.$$`,
          skills: ["Majoration", "Inégalité triangulaire", "Produit scalaire", "Cercle", "Cas d'égalité"],
        },
      ],
    },
  ],
};

export default exam;
