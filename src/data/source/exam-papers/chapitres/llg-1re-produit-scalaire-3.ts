import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Produit scalaire dans le plan n°3.
 * Quatre exercices et treize questions : triangle d'angle 120°, configuration
 * repérée (triangle rectangle isocèle et cercle circonscrit), normes et
 * polarisation, puissance d'un point par rapport à un cercle.
 */
const exam: Exam = {
  id: "llg-1re-produit-scalaire-3",
  levelId: "premiere",
  chapterId: "1re-produit-scalaire",
  title: "Devoir type LLG / Henry-IV — Produit scalaire dans le plan (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée : quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : triangle d'angle 120° (Al-Kashi, aire, médiane), triangle rectangle isocèle en repère orthonormé et cercle circonscrit, identités de normes, produit scalaire constant le long des cordes d'un cercle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Produit scalaire",
    "Al-Kashi",
    "Cercle circonscrit",
    "Puissance d'un point",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un triangle d'angle 120°",
      statement: r`Soit $ABC$ un triangle tel que
$$AB = 3,\qquad AC = 5,\qquad BC = 7.$$
On note $I$ le milieu de $[BC]$. On rappelle les formules d'Al-Kashi et de la médiane :
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}), \qquad AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\cos(\widehat{BAC})$.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Le côté opposé au sommet $A$ est $[BC]$. D'après la formule d'Al-Kashi,
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}).$$
En remplaçant $AB = 3$, $AC = 5$ et $BC = 7$ :
$$7^2 = 3^2 + 5^2 - 2\times 3\times 5\cos(\widehat{BAC}),$$
$$49 = 9 + 25 - 30\cos(\widehat{BAC}),$$
$$49 = 34 - 30\cos(\widehat{BAC}).$$
On isole le cosinus :
$$-30\cos(\widehat{BAC}) = 49 - 34 = 15, \qquad \cos(\widehat{BAC}) = -\frac{15}{30} = -\frac{1}{2}.$$
Comme $\widehat{BAC} \in [0\,;\pi]$ et $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$, on reconnaît $\widehat{BAC} = \dfrac{2\pi}{3}$ (soit $120^\circ$). La valeur demandée est
$$\cos(\widehat{BAC}) = -\frac{1}{2} = -0{,}5.$$`,
          skills: ["Al-Kashi", "Angle obtus", "Cosinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre affirmations suivantes relatives au triangle $ABC$, lesquelles sont vraies ?`,
          options: [
            r`$\overrightarrow{AB}\cdot\overrightarrow{AC} = -\dfrac{15}{2}$`,
            r`L'aire du triangle $ABC$ vaut $\dfrac{15\sqrt{3}}{4}$`,
            r`Le triangle $ABC$ est rectangle en $A$.`,
            r`La médiane issue de $A$ mesure $\dfrac{\sqrt{19}}{2}$`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

**Affirmation 1.** Par définition du produit scalaire,
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB\times AC\times \cos(\widehat{BAC}) = 3\times 5\times\left(-\frac{1}{2}\right) = -\frac{15}{2}.$$
L'affirmation est vraie. On peut aussi retrouver ce résultat avec Al-Kashi :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2 + AC^2 - BC^2}{2} = \frac{9 + 25 - 49}{2} = \frac{-15}{2}.$$

**Affirmation 2.** L'aire du triangle est
$$\mathcal{A} = \frac{1}{2}\times AB\times AC\times \sin(\widehat{BAC}) = \frac{1}{2}\times 3\times 5\times \sin\frac{2\pi}{3}.$$
Or $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$, donc
$$\mathcal{A} = \frac{15}{2}\times\frac{\sqrt{3}}{2} = \frac{15\sqrt{3}}{4}.$$
L'affirmation est vraie.

**Affirmation 3.** Le triangle serait rectangle en $A$ si et seulement si $BC^2 = AB^2 + AC^2$. Or $BC^2 = 49$ et $AB^2 + AC^2 = 9 + 25 = 34$. Comme $49 \neq 34$, le triangle n'est pas rectangle en $A$ (il est obtus en $A$). L'affirmation est fausse.

**Affirmation 4.** Le théorème de la médiane appliqué en $A$ donne
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2},$$
soit
$$9 + 25 = 2AI^2 + \frac{49}{2}, \qquad 34 = 2AI^2 + \frac{49}{2}.$$
Ainsi,
$$2AI^2 = 34 - \frac{49}{2} = \frac{68 - 49}{2} = \frac{19}{2}, \qquad AI^2 = \frac{19}{4}, \qquad AI = \frac{\sqrt{19}}{2}.$$
L'affirmation est vraie.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Produit scalaire", "Aire", "Théorème de la médiane", "Al-Kashi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\cos(\widehat{ABC})$. Quelle est la bonne réponse ?`,
          options: [
            r`$\cos(\widehat{ABC}) = \dfrac{11}{14}$`,
            r`$\cos(\widehat{ABC}) = \dfrac{11}{21}$`,
            r`$\cos(\widehat{ABC}) = \dfrac{1}{2}$`,
            r`$\cos(\widehat{ABC}) = \dfrac{33}{49}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Appliquons la formule d'Al-Kashi au sommet $B$. Le côté opposé à l'angle $\widehat{ABC}$ est $[AC]$, donc
$$AC^2 = BA^2 + BC^2 - 2\,BA\cdot BC\cos(\widehat{ABC}).$$
En remplaçant $AB = 3$, $BC = 7$ et $AC = 5$ :
$$5^2 = 3^2 + 7^2 - 2\times 3\times 7\cos(\widehat{ABC}),$$
$$25 = 9 + 49 - 42\cos(\widehat{ABC}),$$
$$25 = 58 - 42\cos(\widehat{ABC}).$$
Ainsi,
$$42\cos(\widehat{ABC}) = 58 - 25 = 33, \qquad \cos(\widehat{ABC}) = \frac{33}{42} = \frac{11}{14}.$$
On peut vérifier la vraisemblance : $\dfrac{11}{14} \approx 0{,}786$, donc $\widehat{ABC} \approx 38{,}2^\circ$. Comme $\widehat{BAC} = 120^\circ$, l'angle $\widehat{ACB}$ vaut environ $21{,}8^\circ$, et sa somme avec $\widehat{ABC}$ donne bien $60^\circ$.

Examinons les propositions :
- $\dfrac{11}{14}$ est la valeur exacte obtenue : proposition correcte ;
- $\dfrac{11}{21}$ et $\dfrac{33}{49}$ résultent d'erreurs de simplification ou de calcul ;
- $\dfrac{1}{2}$ correspondrait à un angle de $60^\circ$ et à un côté opposé $AC$ vérifiant $AC^2 = 9 + 49 - 21 = 37$, ce qui est faux ici.

La bonne réponse est donc $\cos(\widehat{ABC}) = \dfrac{11}{14}$.`,
          skills: ["Al-Kashi", "Cosinus", "Angle géométrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Configuration repérée : triangle rectangle isocèle et cercle circonscrit",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(1\,;\,2),\qquad B(4\,;\,1),\qquad C(2\,;\,5).$$`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Quelle est la nature du triangle $ABC$ dans ce repère orthonormé ?`,
          options: [
            r`Le triangle $ABC$ est rectangle et isocèle en $A$.`,
            r`Le triangle $ABC$ est rectangle en $B$.`,
            r`Le triangle $ABC$ est isocèle en $C$ mais n'est pas rectangle.`,
            r`Le triangle $ABC$ est équilatéral.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons les vecteurs issus de $A$ :
$$\overrightarrow{AB} = (4 - 1\,;\,1 - 2) = (3\,;\,-1), \qquad \overrightarrow{AC} = (2 - 1\,;\,5 - 2) = (1\,;\,3).$$
Leur produit scalaire vaut
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 3\times 1 + (-1)\times 3 = 3 - 3 = 0.$$
Les droites $(AB)$ et $(AC)$ sont donc perpendiculaires : le triangle $ABC$ est rectangle en $A$.

De plus,
$$AB^2 = 3^2 + (-1)^2 = 9 + 1 = 10, \qquad AC^2 = 1^2 + 3^2 = 1 + 9 = 10.$$
Ainsi $AB^2 = AC^2$, donc $AB = AC = \sqrt{10}$ : le triangle est isocèle en $A$.

Le triangle $ABC$ est donc rectangle et isocèle en $A$. C'est la première proposition.`,
          skills: ["Produit scalaire", "Orthogonalité", "Nature d'un triangle"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Soit $M(t\,;\,0)$ un point de l'axe des abscisses. Montrer que $\overrightarrow{MA}\cdot\overrightarrow{MB} = t^2 - 5t + 6$, et donner l'expression de $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $t$.`,
          answer: { type: "expression", expected: "t^2-5*t+6", variable: "t" },
          points: 1.5,
          solution: r`Les coordonnées des vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont
$$\overrightarrow{MA} = (1 - t\,;\,2 - 0) = (1 - t\,;\,2), \qquad \overrightarrow{MB} = (4 - t\,;\,1 - 0) = (4 - t\,;\,1).$$
Dans le repère orthonormé,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (1 - t)(4 - t) + 2\times 1.$$
Développons :
$$(1 - t)(4 - t) = 4 - t - 4t + t^2 = t^2 - 5t + 4,$$
d'où
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = t^2 - 5t + 4 + 2 = t^2 - 5t + 6.$$
L'expression demandée en fonction de $t$ est donc
$$t^2 - 5t + 6.$$
Remarquons que $t^2 - 5t + 6 = (t - 2)(t - 3)$ : le produit scalaire s'annule pour $t = 2$ et $t = 3$, c'est-à-dire lorsque $M$ est le pied de la hauteur issue de $A$ ou celui de la hauteur issue de $B$ dans le triangle $ABM$ (angles droits en $M$).`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`En déduire la valeur minimale de $\overrightarrow{MA}\cdot\overrightarrow{MB}$ lorsque $M$ décrit l'axe des abscisses.`,
          answer: { type: "numeric", value: -0.25, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour $M(t\,;\,0)$,
$$f(t) = \overrightarrow{MA}\cdot\overrightarrow{MB} = t^2 - 5t + 6.$$
C'est un trinôme du second degré de coefficient dominant $1 > 0$, qui admet donc un minimum en
$$t_0 = -\frac{b}{2a} = -\frac{-5}{2\times 1} = \frac{5}{2}.$$
Vérifions par la forme canonique :
$$t^2 - 5t + 6 = \left(t - \frac{5}{2}\right)^2 - \frac{25}{4} + 6 = \left(t - \frac{5}{2}\right)^2 - \frac{25}{4} + \frac{24}{4} = \left(t - \frac{5}{2}\right)^2 - \frac{1}{4}.$$
Comme $\left(t - \dfrac{5}{2}\right)^2 \geqslant 0$ pour tout réel $t$, on a
$$f(t) \geqslant -\frac{1}{4},$$
avec égalité si et seulement si $t = \dfrac{5}{2}$. Le minimum est donc atteint pour $M\left(\dfrac{5}{2}\,;\,0\right)$ et vaut
$$-\frac{1}{4} = -0{,}25.$$
**Interprétation géométrique.** Soit $J$ le milieu de $[AB]$, de coordonnées $\left(\dfrac{5}{2}\,;\,\dfrac{3}{2}\right)$. On a $\overrightarrow{MA}\cdot\overrightarrow{MB} = MJ^2 - \dfrac{AB^2}{4} = MJ^2 - \dfrac{10}{4} = MJ^2 - \dfrac{5}{2}$. Le minimum sur l'axe des abscisses est atteint au point de l'axe le plus proche de $J$, c'est-à-dire au projeté orthogonal de $J$ sur l'axe, le point $\left(\dfrac{5}{2}\,;\,0\right)$ ; la valeur minimale est alors $\left(\dfrac{3}{2}\right)^2 - \dfrac{5}{2} = \dfrac{9}{4} - \dfrac{10}{4} = -\dfrac{1}{4}$.`,
          skills: ["Second degré", "Forme canonique", "Minimum", "Produit scalaire"],
        },
        {
          id: "7",
          label: "4.",
          prompt: r`Quelle est une équation du cercle circonscrit au triangle $ABC$ ?`,
          options: [
            r`$(x - 3)^2 + (y - 3)^2 = 5$`,
            r`$(x - 3)^2 + (y - 3)^2 = 20$`,
            r`$(x + 3)^2 + (y + 3)^2 = 5$`,
            r`$(x - 1)^2 + (y - 2)^2 = 5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Le triangle $ABC$ est rectangle en $A$. Or le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse : ici $[BC]$. Son centre est donc le milieu $J$ de $[BC]$ :
$$J\left(\frac{4 + 2}{2}\,;\,\frac{1 + 5}{2}\right) = (3\,;\,3).$$
Son rayon $R$ vérifie
$$R^2 = JB^2 = (4 - 3)^2 + (1 - 3)^2 = 1^2 + (-2)^2 = 1 + 4 = 5.$$
Le cercle circonscrit a donc pour équation
$$(x - 3)^2 + (y - 3)^2 = 5.$$
Vérifions que $A(1\,;\,2)$ appartient bien à ce cercle : $(1 - 3)^2 + (2 - 3)^2 = 4 + 1 = 5$.

Analysons les propositions :
- $(x - 3)^2 + (y - 3)^2 = 5$ est l'équation trouvée : proposition correcte ;
- $(x - 3)^2 + (y - 3)^2 = 20$ confond $R^2$ avec $BC^2 = 20$ : fausse ;
- $(x + 3)^2 + (y + 3)^2 = 5$ correspond au centre $(-3\,;\,-3)$ : fausse ;
- $(x - 1)^2 + (y - 2)^2 = 5$ correspond au centre $A$ : fausse.

La bonne réponse est la première proposition.`,
          skills: ["Cercle circonscrit", "Triangle rectangle", "Équation de cercle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Normes, angle et identités vectorielles",
      statement: r`Soient $\vec u$ et $\vec v$ deux vecteurs du plan tels que
$$\|\vec u\| = 2,\qquad \|\vec v\| = 3,\qquad \|\vec u + \vec v\| = 4.$$
On rappelle que pour tous vecteurs $\vec u$ et $\vec v$,
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2 \qquad\text{et}\qquad \|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Calculer $\vec u\cdot\vec v$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.5,
          solution: r`En développant $\|\vec u + \vec v\|^2$,
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
En remplaçant $\|\vec u + \vec v\| = 4$, $\|\vec u\| = 2$ et $\|\vec v\| = 3$ :
$$4^2 = 2^2 + 2\,\vec u\cdot\vec v + 3^2,$$
$$16 = 4 + 2\,\vec u\cdot\vec v + 9,$$
$$16 = 13 + 2\,\vec u\cdot\vec v.$$
Ainsi,
$$2\,\vec u\cdot\vec v = 16 - 13 = 3, \qquad \vec u\cdot\vec v = \frac{3}{2} = 1{,}5.$$
Le produit scalaire est positif, donc l'angle entre $\vec u$ et $\vec v$ est aigu. On peut vérifier la cohérence avec l'inégalité de Cauchy-Schwarz : $\left|\vec u\cdot\vec v\right| = 1{,}5 \leqslant \|\vec u\|\,\|\vec v\| = 6$. La valeur demandée est
$$\vec u\cdot\vec v = \frac{3}{2}.$$`,
          skills: ["Norme d'une somme", "Produit scalaire", "Polarisation"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Calculer la norme $\|\vec u - \vec v\|$.`,
          answer: { type: "numeric", value: Math.sqrt(10) },
          points: 1.5,
          solution: r`En développant $\|\vec u - \vec v\|^2$,
$$\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
En utilisant les données et le résultat de la question précédente :
$$\|\vec u - \vec v\|^2 = 2^2 - 2\times\frac{3}{2} + 3^2 = 4 - 3 + 9 = 10.$$
Comme une norme est un nombre positif,
$$\|\vec u - \vec v\| = \sqrt{10}.$$

**Contrôle par l'identité du parallélogramme.** On doit avoir
$$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 2\left(\|\vec u\|^2 + \|\vec v\|^2\right).$$
Or le membre de gauche vaut $4^2 + 10 = 16 + 10 = 26$ et le membre de droite vaut $2(4 + 9) = 26$ : l'identité est bien vérifiée. La valeur demandée est
$$\|\vec u - \vec v\| = \sqrt{10}.$$`,
          skills: ["Norme d'une différence", "Produit scalaire", "Parallélogramme"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Parmi les égalités suivantes, laquelle est vraie pour tous vecteurs $\vec u$ et $\vec v$ du plan ?`,
          options: [
            r`$(\vec u + \vec v)\cdot(\vec u - \vec v) = \|\vec u\|^2 - \|\vec v\|^2$`,
            r`$\|\vec u + \vec v\| = \|\vec u\| + \|\vec v\|$`,
            r`$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = \|\vec u\|^2 + \|\vec v\|^2$`,
            r`$\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Développons le produit scalaire de la première proposition en utilisant la bilinéarité et la symétrie :
$$(\vec u + \vec v)\cdot(\vec u - \vec v) = \vec u\cdot\vec u - \vec u\cdot\vec v + \vec v\cdot\vec u - \vec v\cdot\vec v = \|\vec u\|^2 - \|\vec v\|^2,$$
car $\vec u\cdot\vec v = \vec v\cdot\vec u$. La première proposition est donc vraie.

Étudions les autres propositions.
- Deuxième proposition : elle est fausse en général. Par exemple, avec les vecteurs de l'énoncé, $\|\vec u + \vec v\| = 4$ alors que $\|\vec u\| + \|\vec v\| = 2 + 3 = 5$. L'égalité n'a lieu que lorsque $\vec u$ et $\vec v$ sont colinéaires de même sens (inégalité triangulaire).
- Troisième proposition : en additionnant les développements de $\|\vec u + \vec v\|^2$ et $\|\vec u - \vec v\|^2$, on obtient
$$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 2\left(\|\vec u\|^2 + \|\vec v\|^2\right),$$
et non $\|\vec u\|^2 + \|\vec v\|^2$. Avec les vecteurs de l'énoncé, le membre de gauche vaut $26$ et $\|\vec u\|^2 + \|\vec v\|^2 = 13$ : la proposition est fausse.
- Quatrième proposition : $\vec u\cdot\vec v = \|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$, qui n'est égal à $\|\vec u\|\,\|\vec v\|$ que lorsque les vecteurs sont colinéaires de même sens. Ici $\vec u\cdot\vec v = 1{,}5$ alors que $\|\vec u\|\,\|\vec v\| = 6$. La proposition est fausse.

La seule égalité toujours vraie est donc la première.`,
          skills: ["Bilinéarité", "Identités de normes", "Inégalité triangulaire"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Un produit scalaire constant : la puissance d'un point",
      statement: r`Soit $\mathcal{C}$ le cercle de centre $O$ et de rayon $5$. Soit $A$ un point du plan tel que $OA \neq 5$. Une droite $\Delta$ passant par $A$ coupe le cercle $\mathcal{C}$ en deux points $M$ et $N$. On note $H$ le milieu de la corde $[MN]$.

On rappelle que, dans un triangle, la médiane issue d'un sommet est la droite passant par ce sommet et par le milieu du côté opposé.`,
      questions: [
        {
          id: "11",
          label: "1.",
          prompt: r`Montrer que $\overrightarrow{AM}\cdot\overrightarrow{AN} = AH^2 - HM^2$, puis que $\overrightarrow{AM}\cdot\overrightarrow{AN} = OA^2 - 25$. En déduire la valeur de $\overrightarrow{AM}\cdot\overrightarrow{AN}$ lorsque $OA = 3$.`,
          answer: { type: "numeric", value: -16, tolerance: 0 },
          points: 2,
          solution: r`Le point $H$ est le milieu de $[MN]$, donc $\overrightarrow{HN} = -\overrightarrow{HM}$. Par la relation de Chasles,
$$\overrightarrow{AM} = \overrightarrow{AH} + \overrightarrow{HM}, \qquad \overrightarrow{AN} = \overrightarrow{AH} + \overrightarrow{HN} = \overrightarrow{AH} - \overrightarrow{HM}.$$
En développant le produit scalaire,
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = (\overrightarrow{AH} + \overrightarrow{HM})\cdot(\overrightarrow{AH} - \overrightarrow{HM}) = AH^2 - HM^2.$$

Déterminons maintenant $AH^2 - HM^2$. Le point $H$ est le milieu de la corde $[MN]$ du cercle $\mathcal{C}$ : la médiane issue de $O$ dans le triangle isocèle $OMN$ (car $OM = ON = 5$) est aussi la hauteur issue de $O$. Donc $(OH) \perp (MN)$. Comme $A$, $M$, $N$ sont alignés, le triangle $AHO$ est rectangle en $H$ (si $A \neq H$, sinon $AH = 0$ et la formule reste vraie). De même, le triangle $OHM$ est rectangle en $H$, avec $OM = 5$. Le théorème de Pythagore donne
$$OA^2 = OH^2 + AH^2 \qquad\text{et}\qquad OM^2 = OH^2 + HM^2.$$
En soustrayant la seconde égalité de la première,
$$OA^2 - OM^2 = AH^2 - HM^2.$$
Comme $OM = 5$, on obtient
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = AH^2 - HM^2 = OA^2 - 25.$$
Cette quantité ne dépend pas de la droite $\Delta$ choisie : elle ne dépend que du point $A$ et du cercle. On l'appelle la puissance de $A$ par rapport à $\mathcal{C}$.

Pour $OA = 3$, on obtient
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = 3^2 - 25 = 9 - 25 = -16.$$
Le résultat est négatif : c'est cohérent avec le fait que $A$ est à l'intérieur du cercle, donc les vecteurs $\overrightarrow{AM}$ et $\overrightarrow{AN}$ sont de sens contraires. La valeur demandée est
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = -16.$$`,
          skills: ["Produit scalaire", "Cercle", "Pythagore", "Médiane"],
        },
        {
          id: "12",
          label: "2.",
          prompt: r`On suppose maintenant que $A$ est un point extérieur au cercle $\mathcal{C}$ tel que $OA = 7$. Une droite passant par $A$ coupe $\mathcal{C}$ en $M$ puis en $N$ (le point $M$ est entre $A$ et $N$). En utilisant le résultat de la question précédente, calculer $\overrightarrow{AM}\cdot\overrightarrow{AN}$.`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 2,
          solution: r`La démonstration de la question précédente n'utilise que le fait que $A$, $M$, $N$ sont alignés et que $H$ est le milieu de la corde $[MN]$ : elle reste valable lorsque $A$ est à l'extérieur du cercle. On a donc encore
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = OA^2 - 25.$$
Avec $OA = 7$ :
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = 7^2 - 25 = 49 - 25 = 24.$$

**Interprétation géométrique.** Ici $A$ est à l'extérieur du cercle et le point $M$ est entre $A$ et $N$ : les vecteurs $\overrightarrow{AM}$ et $\overrightarrow{AN}$ ont la même direction et le même sens, donc
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = AM\times AN > 0.$$
On retrouve bien $AM\times AN = 24$, ce qui généralise le résultat classique sur la puissance d'un point extérieur : $AM\times AN = OA^2 - r^2$. La valeur demandée est
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = 24.$$`,
          skills: ["Produit scalaire", "Puissance d'un point", "Cercle", "Projection"],
        },
        {
          id: "13",
          label: "3.",
          prompt: r`Pour quelle valeur de $OA$ le produit scalaire $\overrightarrow{AM}\cdot\overrightarrow{AN}$ est-il nul (le point $A$ étant distinct de $O$ et la droite $\Delta$ coupant $\mathcal{C}$ en $M$ et $N$) ?`,
          options: [
            r`$OA = 0$`,
            r`$OA = 2{,}5$`,
            r`$OA = 5$`,
            r`$OA = 25$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1,
          solution: r`D'après la question 1, pour tout point $A$ tel que la droite $\Delta$ coupe $\mathcal{C}$ en $M$ et $N$,
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = OA^2 - 25.$$
Ainsi,
$$\overrightarrow{AM}\cdot\overrightarrow{AN} = 0 \iff OA^2 = 25 \iff OA = 5$$
(une distance est positive). Géométriquement, lorsque $OA = 5$, le point $A$ appartient au cercle $\mathcal{C}$ : l'une des intersections de $\Delta$ avec $\mathcal{C}$ est alors le point $A$ lui-même (par exemple $M = A$), et le produit scalaire $\overrightarrow{AM}\cdot\overrightarrow{AN}$ est nul car l'un des vecteurs est nul.

Analysons les propositions :
- $OA = 0$ donnerait $OA^2 - 25 = -25 \neq 0$ : faux ;
- $OA = 2{,}5$ donnerait $6{,}25 - 25 = -18{,}75 \neq 0$ : faux (on aurait confondu $OA$ avec le rayon ou sa moitié) ;
- $OA = 5$ donne bien $OA^2 - 25 = 0$ : correct ;
- $OA = 25$ donnerait $625 - 25 = 600 \neq 0$ : faux (on aurait confondu $OA$ et $OA^2$).

La bonne réponse est donc $OA = 5$.`,
          skills: ["Produit scalaire", "Équation", "Cercle", "Cas limite"],
        },
      ],
    },
  ],
};

export default exam;
