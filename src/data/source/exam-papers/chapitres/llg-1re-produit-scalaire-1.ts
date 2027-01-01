import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Produit scalaire dans le plan n°1.
 * Trois exercices et dix questions : produit scalaire dans un repère orthonormé,
 * longueurs et angle dans un triangle (Al-Kashi, médiane), ensemble de points
 * défini par MA · MB = k.
 */
const exam: Exam = {
  id: "llg-1re-produit-scalaire-1",
  levelId: "premiere",
  chapterId: "1re-produit-scalaire",
  title: "Devoir type LLG / Henry-IV — Produit scalaire dans le plan (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Prise en main : trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : produit scalaire par les coordonnées et angle d'un triangle, longueurs et aire avec Al-Kashi et la médiane, ensemble de points défini par MA · MB = k. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Produit scalaire",
    "Al-Kashi",
    "Ensemble de points",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Produit scalaire dans un repère orthonormé",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les trois points
$$A(1\,;\,2),\qquad B(4\,;\,-1),\qquad C(-2\,;\,3).$$
On rappelle que dans un repère orthonormé, si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors $\vec u\cdot\vec v = xx' + yy'$ et $\|\vec u\|^2 = x^2 + y^2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
          answer: { type: "numeric", value: -12, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par déterminer les coordonnées des deux vecteurs :
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A) = (4 - 1\,;\,-1 - 2) = (3\,;\,-3),$$
$$\overrightarrow{AC} = (x_C - x_A\,;\,y_C - y_A) = (-2 - 1\,;\,3 - 2) = (-3\,;\,1).$$
Dans un repère orthonormé, le produit scalaire est la somme des produits des coordonnées homologues :
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 3 \times (-3) + (-3) \times 1 = -9 - 3 = -12.$$
Le produit scalaire est strictement négatif : l'angle $\widehat{BAC}$ est donc obtus. La valeur demandée est
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = -12.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Vecteurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire la valeur exacte de $\cos(\widehat{BAC})$.`,
          answer: { type: "numeric", value: -2 / Math.sqrt(5) },
          points: 1.5,
          solution: r`Par définition du produit scalaire, avec des vecteurs non nuls,
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos(\widehat{BAC}).$$
Calculons les deux longueurs à partir des coordonnées :
$$AB = \sqrt{3^2 + (-3)^2} = \sqrt{9 + 9} = \sqrt{18} = 3\sqrt{2},$$
$$AC = \sqrt{(-3)^2 + 1^2} = \sqrt{9 + 1} = \sqrt{10}.$$
On a donc
$$\cos(\widehat{BAC}) = \frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB \times AC} = \frac{-12}{3\sqrt{2}\times\sqrt{10}} = \frac{-12}{3\sqrt{20}}.$$
Or $\sqrt{20} = 2\sqrt{5}$, donc $3\sqrt{20} = 6\sqrt{5}$ et
$$\cos(\widehat{BAC}) = \frac{-12}{6\sqrt{5}} = -\frac{2}{\sqrt{5}} = -\frac{2\sqrt{5}}{5}.$$
On vérifie la cohérence avec la question précédente : le cosinus est négatif, donc l'angle $\widehat{BAC}$ est obtus. La valeur exacte demandée est
$$\cos(\widehat{BAC}) = -\frac{2}{\sqrt{5}} = -\frac{2\sqrt{5}}{5}.$$`,
          skills: ["Produit scalaire", "Angle géométrique", "Cosinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, laquelle décrit le mieux le triangle $ABC$ ?`,
          options: [
            r`Le triangle $ABC$ est rectangle en $A$.`,
            r`Le triangle $ABC$ est isocèle en $B$.`,
            r`Le triangle $ABC$ est obtus en $A$.`,
            r`Le triangle $ABC$ est équilatéral.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Calculons les carrés des trois longueurs du triangle :
$$AB^2 = 18,\qquad AC^2 = 10,\qquad BC^2 = (x_C - x_B)^2 + (y_C - y_B)^2 = (-6)^2 + 4^2 = 36 + 16 = 52.$$
Le plus grand côté est $[BC]$, c'est-à-dire le côté opposé au sommet $A$. Comparons son carré à la somme des carrés des deux autres côtés :
$$AB^2 + AC^2 = 18 + 10 = 28 < 52 = BC^2.$$
D'après la réciproque du théorème de Pythagore (ou la formule d'Al-Kashi), le triangle n'est pas rectangle en $A$ et l'angle $\widehat{BAC}$ est obtus. On retrouve d'ailleurs
$$\cos(\widehat{BAC}) = \frac{AB^2 + AC^2 - BC^2}{2\,AB\cdot AC} = \frac{28 - 52}{2\times 3\sqrt{2}\times\sqrt{10}} = \frac{-24}{12\sqrt{5}} = -\frac{2}{\sqrt{5}} < 0.$$

Analysons chaque proposition :
- la proposition 1 est fausse : $AB^2 + AC^2 \neq BC^2$, le triangle n'est pas rectangle en $A$ ;
- la proposition 2 est fausse : $BA^2 = 18$ et $BC^2 = 52$, donc $BA \neq BC$ ;
- la proposition 3 est vraie : le plus grand angle est $\widehat{BAC}$ et son cosinus est strictement négatif ;
- la proposition 4 est fausse : les trois côtés ont des carrés $18$, $10$ et $52$, tous différents.

La seule réponse correcte est donc la proposition 3.`,
          skills: ["Nature d'un triangle", "Al-Kashi", "Pythagore"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $I$ le milieu du segment $[BC]$. Calculer la longueur $AI$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Le milieu $I$ de $[BC]$ a pour coordonnées
$$I\left(\frac{x_B + x_C}{2}\,;\,\frac{y_B + y_C}{2}\right) = \left(\frac{4 + (-2)}{2}\,;\,\frac{-1 + 3}{2}\right) = (1\,;\,1).$$
On en déduit le vecteur
$$\overrightarrow{AI} = (x_I - x_A\,;\,y_I - y_A) = (1 - 1\,;\,1 - 2) = (0\,;\,-1).$$
Ainsi,
$$AI = \sqrt{0^2 + (-1)^2} = 1.$$

**Vérification par le théorème de la médiane.** Dans le triangle $ABC$, $I$ est le milieu de $[BC]$, donc
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
En remplaçant : $18 + 10 = 2AI^2 + \dfrac{52}{2}$, soit $28 = 2AI^2 + 26$, d'où $2AI^2 = 2$ et $AI^2 = 1$, donc $AI = 1$ (une longueur est positive). Les deux méthodes concordent.

La longueur demandée est
$$AI = 1.$$`,
          skills: ["Milieu", "Théorème de la médiane", "Distance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Longueurs et angle dans un triangle",
      statement: r`Soit $ABC$ un triangle tel que
$$AB = 5,\qquad AC = 7,\qquad BC = 8.$$
On note $I$ le milieu du segment $[BC]$. On rappelle le théorème d'Al-Kashi : dans un triangle $ABC$,
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}),$$
et le théorème de la médiane : si $I$ est le milieu de $[BC]$, alors
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Calculer $\cos(\widehat{ABC})$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 2,
          solution: r`Appliquons la formule d'Al-Kashi au sommet $B$. Le côté opposé à l'angle $\widehat{ABC}$ est $[AC]$, donc
$$AC^2 = BA^2 + BC^2 - 2\,BA\cdot BC\cos(\widehat{ABC}).$$
En remplaçant par les longueurs connues :
$$7^2 = 5^2 + 8^2 - 2 \times 5 \times 8 \times \cos(\widehat{ABC}),$$
$$49 = 25 + 64 - 80\cos(\widehat{ABC}),$$
$$49 = 89 - 80\cos(\widehat{ABC}).$$
On isole le cosinus :
$$80\cos(\widehat{ABC}) = 89 - 49 = 40, \qquad \text{donc} \qquad \cos(\widehat{ABC}) = \frac{40}{80} = \frac{1}{2}.$$
Le cosinus est positif, donc l'angle $\widehat{ABC}$ est aigu ; comme $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, on reconnaît même $\widehat{ABC} = \dfrac{\pi}{3}$ (soit $60^\circ$). La valeur demandée est
$$\cos(\widehat{ABC}) = \frac{1}{2} = 0{,}5.$$`,
          skills: ["Al-Kashi", "Angle géométrique", "Cosinus"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Calculer la longueur $AI$.`,
          answer: { type: "numeric", value: Math.sqrt(21) },
          points: 2,
          solution: r`Le point $I$ est le milieu de $[BC]$. D'après le théorème de la médiane appliqué au triangle $ABC$,
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
En remplaçant $AB = 5$, $AC = 7$ et $BC = 8$ :
$$5^2 + 7^2 = 2AI^2 + \frac{8^2}{2},$$
$$25 + 49 = 2AI^2 + \frac{64}{2},$$
$$74 = 2AI^2 + 32.$$
Ainsi,
$$2AI^2 = 74 - 32 = 42, \qquad AI^2 = 21, \qquad AI = \sqrt{21}$$
(une longueur est positive). La longueur demandée est donc
$$AI = \sqrt{21}.$$
On peut contrôler que $\sqrt{21} \approx 4{,}58$ : la médiane issue de $A$ est bien comprise entre la moitié de $BC$ (soit $4$) et $\dfrac{AB+AC}{2} = 6$, ce qui est cohérent.`,
          skills: ["Théorème de la médiane", "Distance", "Racine carrée"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Dans le triangle $ABC$ de côtés $AB = 5$, $AC = 7$ et $BC = 8$, quelles affirmations sont vraies ?`,
          options: [
            r`L'angle $\widehat{ABC}$ mesure $60^\circ$.`,
            r`On a $AI = \sqrt{21}$.`,
            r`L'aire du triangle $ABC$ vaut $10\sqrt{3}$.`,
            r`Le triangle $ABC$ est rectangle en $A$.`,
            r`On a $\cos(\widehat{ACB}) = \dfrac{11}{16}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

**Affirmation 1.** D'après la question 1, $\cos(\widehat{ABC}) = \dfrac{1}{2}$. Comme un angle géométrique d'un triangle appartient à $[0\,;\pi]$ et que $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, on a $\widehat{ABC} = \dfrac{\pi}{3}$, soit $60^\circ$. L'affirmation est vraie.

**Affirmation 2.** D'après la question 2, $AI^2 = 21$ et $AI = \sqrt{21}$. L'affirmation est vraie.

**Affirmation 3.** L'aire du triangle est
$$\mathcal{A} = \frac{1}{2}\times BA\times BC\times \sin(\widehat{ABC}) = \frac{1}{2}\times 5\times 8\times \sin\frac{\pi}{3} = 20\times \frac{\sqrt{3}}{2} = 10\sqrt{3}.$$
L'affirmation est vraie.

**Affirmation 4.** Le triangle serait rectangle en $A$ si et seulement si $BC^2 = AB^2 + AC^2$. Or $BC^2 = 64$ tandis que $AB^2 + AC^2 = 25 + 49 = 74$. Comme $64 \neq 74$, le triangle n'est pas rectangle en $A$ (l'angle $\widehat{BAC}$ est en fait aigu, car $BC^2 < AB^2 + AC^2$). L'affirmation est fausse.

**Affirmation 5.** Appliquons Al-Kashi au sommet $C$ :
$$\cos(\widehat{ACB}) = \frac{CA^2 + CB^2 - AB^2}{2\,CA\cdot CB} = \frac{49 + 64 - 25}{2\times 7\times 8} = \frac{88}{112} = \frac{11}{14}.$$
Ce nombre est différent de $\dfrac{11}{16}$ : l'affirmation est fausse.

Les affirmations vraies sont donc les trois premières.`,
          skills: ["Al-Kashi", "Aire d'un triangle", "Médiane", "Référence"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensemble de points défini par MA · MB = k",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,0),\qquad B(2\,;\,0),$$
et l'on note $I$ le milieu de $[AB]$. Pour tout réel $k$, on appelle $\mathcal{E}_k$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k.$$
On rappelle (ou l'on redémontrera) que pour tout point $M$ du plan,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Soit $M$ un point de la droite $\Delta$ d'équation $y = x - 1$. On note $t$ l'abscisse de $M$, de sorte que $M(t\,;\,t-1)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $t$.`,
          answer: { type: "expression", expected: "2*t^2-2*t-3", variable: "t" },
          points: 2.5,
          solution: r`Un point $M$ de $\Delta$ a pour coordonnées $(t\,;\,t-1)$. Calculons les coordonnées des vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ :
$$\overrightarrow{MA} = (x_A - t\,;\,y_A - (t-1)) = (-2 - t\,;\,1 - t),$$
$$\overrightarrow{MB} = (x_B - t\,;\,y_B - (t-1)) = (2 - t\,;\,1 - t).$$
Le produit scalaire vaut donc
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (-2 - t)(2 - t) + (1 - t)^2.$$
Développons chaque terme :
$$(-2 - t)(2 - t) = -4 + 2t - 2t + t^2 = t^2 - 4,$$
$$(1 - t)^2 = 1 - 2t + t^2.$$
En additionnant,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (t^2 - 4) + (1 - 2t + t^2) = 2t^2 - 2t - 3.$$

**Contrôle par la formule du milieu.** Ici $I$ est l'origine $O(0\,;\,0)$ et $\dfrac{AB^2}{4} = \dfrac{4^2}{4} = 4$. Or
$$MI^2 - 4 = (t^2 + (t-1)^2) - 4 = t^2 + t^2 - 2t + 1 - 4 = 2t^2 - 2t - 3,$$
ce qui confirme le résultat. L'expression demandée est donc
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = 2t^2 - 2t - 3.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Déterminer le réel $k$ tel que l'ensemble $\mathcal{E}_k$ soit un cercle de rayon $3$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2.5,
          solution: r`Soit $M$ un point quelconque du plan. Comme $I$ est le milieu de $[AB]$, on a $\overrightarrow{IA} = -\overrightarrow{IB}$ et, par la relation de Chasles,
$$\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}, \qquad \overrightarrow{MB} = \overrightarrow{MI} - \overrightarrow{IA}.$$
En développant le produit scalaire,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = \|\overrightarrow{MI}\|^2 - \|\overrightarrow{IA}\|^2 = MI^2 - IA^2,$$
car les termes croisés $\pm\,\overrightarrow{MI}\cdot\overrightarrow{IA}$ s'annulent. Ici $AB = 4$, donc $IA = 2$ et $IA^2 = 4$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - 4.$$
La condition $M \in \mathcal{E}_k$ équivaut donc à
$$MI^2 - 4 = k \iff MI^2 = k + 4.$$
L'ensemble $\mathcal{E}_k$ est un cercle de centre $I$ et de rayon $\sqrt{k+4}$ si et seulement si $k + 4 > 0$ (et un cercle de rayon $3$ si $\sqrt{k+4} = 3$). Ainsi,
$$\sqrt{k+4} = 3 \iff k + 4 = 9 \iff k = 5.$$
Pour $k = 5$, $\mathcal{E}_5$ est bien le cercle de centre $O$ et de rayon $3$, d'équation $x^2 + y^2 = 9$. Le réel demandé est
$$k = 5.$$`,
          skills: ["Ensemble de points", "Cercle", "Produit scalaire", "Milieu"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Parmi les ensembles $\mathcal{E}_k$ suivants, lequel est réduit à un seul point ?`,
          options: [
            r`$\mathcal{E}_{-5}$`,
            r`$\mathcal{E}_{-4}$`,
            r`$\mathcal{E}_{0}$`,
            r`$\mathcal{E}_{4}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 3,
          solution: r`D'après la question précédente, pour tout réel $k$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k \iff MI^2 = k + 4,$$
avec $MI \geqslant 0$. Distinguons trois cas selon le signe de $k + 4$ :
- si $k + 4 < 0$, l'équation $MI^2 = k + 4$ n'a aucune solution, donc $\mathcal{E}_k = \varnothing$ ;
- si $k + 4 = 0$, alors $MI = 0$, donc $M = I$ : l'ensemble $\mathcal{E}_k$ est le singleton $\{I\}$ ;
- si $k + 4 > 0$, alors $MI = \sqrt{k+4}$ : $\mathcal{E}_k$ est le cercle de centre $I$ et de rayon $\sqrt{k+4}$.

Testons les quatre valeurs proposées :
- pour $k = -5$ : $k + 4 = -1 < 0$, donc $\mathcal{E}_{-5} = \varnothing$ (ensemble vide) ;
- pour $k = -4$ : $k + 4 = 0$, donc $\mathcal{E}_{-4} = \{I\}$ : c'est un ensemble réduit à un seul point, le milieu $I$ ;
- pour $k = 0$ : $k + 4 = 4 > 0$, donc $\mathcal{E}_0$ est le cercle de centre $I$ et de rayon $2$ (le cercle de diamètre $[AB]$) ;
- pour $k = 4$ : $k + 4 = 8 > 0$, donc $\mathcal{E}_4$ est le cercle de centre $I$ et de rayon $2\sqrt{2}$.

Le seul ensemble réduit à un point est donc $\mathcal{E}_{-4}$, c'est-à-dire la deuxième proposition.`,
          skills: ["Ensemble de points", "Discussion", "Cercle", "Cas limites"],
        },
      ],
    },
  ],
};

export default exam;
