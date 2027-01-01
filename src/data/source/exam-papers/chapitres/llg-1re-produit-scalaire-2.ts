import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Produit scalaire dans le plan n°2.
 * Trois exercices et onze questions : identités de normes et polarisation,
 * triangle obtus (Al-Kashi, médiane, aire, projection), ensemble de points
 * et optimisation d'un produit scalaire le long d'une droite.
 */
const exam: Exam = {
  id: "llg-1re-produit-scalaire-2",
  levelId: "premiere",
  chapterId: "1re-produit-scalaire",
  title: "Devoir type LLG / Henry-IV — Produit scalaire dans le plan (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Entraînement : trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : identités de normes et polarisation, triangle obtus avec Al-Kashi, médiane, aire et projection, ensemble de points et optimisation d'un produit scalaire. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Produit scalaire",
    "Identités de normes",
    "Al-Kashi",
    "Ensemble de points",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Identités de normes et polarisation",
      statement: r`Soient $\vec u$ et $\vec v$ deux vecteurs du plan tels que
$$\|\vec u\| = 3,\qquad \|\vec v\| = 4,\qquad \vec u\cdot\vec v = 5.$$
On rappelle les identités de développement
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2, \qquad \|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\|\vec u + \vec v\|^2$.`,
          answer: { type: "numeric", value: 35, tolerance: 0 },
          points: 1.5,
          solution: r`En développant le carré scalaire par bilinéarité,
$$\|\vec u + \vec v\|^2 = (\vec u + \vec v)\cdot(\vec u + \vec v) = \vec u\cdot\vec u + 2\,\vec u\cdot\vec v + \vec v\cdot\vec v = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
En remplaçant $\|\vec u\|^2 = 3^2 = 9$, $\|\vec v\|^2 = 4^2 = 16$ et $\vec u\cdot\vec v = 5$ :
$$\|\vec u + \vec v\|^2 = 9 + 2\times 5 + 16 = 9 + 10 + 16 = 35.$$
La valeur demandée est donc
$$\|\vec u + \vec v\|^2 = 35.$$
On peut vérifier que c'est cohérent : $\|\vec u + \vec v\| = \sqrt{35} \approx 5{,}92$, valeur bien comprise entre $|\|\vec v\| - \|\vec u\|| = 1$ et $\|\vec u\| + \|\vec v\| = 7$.`,
          skills: ["Norme d'une somme", "Produit scalaire", "Développement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $(\vec u + \vec v)\cdot(\vec u - \vec v)$.`,
          answer: { type: "numeric", value: -7, tolerance: 0 },
          points: 1.5,
          solution: r`On développe le produit scalaire en utilisant la bilinéarité et la symétrie :
$$(\vec u + \vec v)\cdot(\vec u - \vec v) = \vec u\cdot\vec u - \vec u\cdot\vec v + \vec v\cdot\vec u - \vec v\cdot\vec v.$$
Comme $\vec u\cdot\vec v = \vec v\cdot\vec u$, les deux termes croisés s'annulent :
$$(\vec u + \vec v)\cdot(\vec u - \vec v) = \|\vec u\|^2 - \|\vec v\|^2.$$
Ainsi,
$$(\vec u + \vec v)\cdot(\vec u - \vec v) = 3^2 - 4^2 = 9 - 16 = -7.$$
Le résultat est négatif : les vecteurs $\vec u + \vec v$ et $\vec u - \vec v$ ne sont pas orthogonaux. La valeur demandée est
$$(\vec u + \vec v)\cdot(\vec u - \vec v) = -7.$$`,
          skills: ["Bilinéarité", "Produit scalaire", "Identité remarquable"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\|2\vec u + \vec v\|^2$.`,
          answer: { type: "numeric", value: 72, tolerance: 0 },
          points: 1.5,
          solution: r`Par bilinéarité du produit scalaire,
$$\|2\vec u + \vec v\|^2 = (2\vec u + \vec v)\cdot(2\vec u + \vec v) = 4\,\vec u\cdot\vec u + 4\,\vec u\cdot\vec v + \vec v\cdot\vec v.$$
En effet, les deux termes croisés valent chacun $2\,\vec u\cdot\vec v$, soit au total $4\,\vec u\cdot\vec v$. On remplace :
$$\|2\vec u + \vec v\|^2 = 4\|\vec u\|^2 + 4\,\vec u\cdot\vec v + \|\vec v\|^2 = 4\times 9 + 4\times 5 + 16 = 36 + 20 + 16 = 72.$$
On peut aussi écrire $2\vec u + \vec v = \vec u + (\vec u + \vec v)$ et utiliser les questions précédentes :
$$\|2\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot(\vec u + \vec v) + \|\vec u + \vec v\|^2 = 9 + 2(9 + 5) + 35 = 9 + 28 + 35 = 72,$$
ce qui confirme le calcul. La valeur demandée est donc
$$\|2\vec u + \vec v\|^2 = 72.$$`,
          skills: ["Norme d'une somme", "Bilinéarité", "Calcul vectoriel"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les quatre affirmations suivantes sur les vecteurs $\vec u$ et $\vec v$, lesquelles sont vraies ?`,
          options: [
            r`$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 50$`,
            r`$\vec u\cdot(\vec u + \vec v) = 14$`,
            r`Les vecteurs $\vec u + \vec v$ et $\vec u - \vec v$ sont orthogonaux.`,
            r`$\|\vec u - \vec v\| = \sqrt{15}$`,
            r`$\|\vec u + \vec v\| = 7$`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Calculons d'abord les quantités utiles. On a $\|\vec u + \vec v\|^2 = 35$ et
$$\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2 = 9 - 10 + 16 = 15.$$

**Affirmation 1.** $\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 35 + 15 = 50$. C'est l'identité du parallélogramme : $2(\|\vec u\|^2 + \|\vec v\|^2) = 2(9 + 16) = 50$. L'affirmation est vraie.

**Affirmation 2.** Par bilinéarité, $\vec u\cdot(\vec u + \vec v) = \|\vec u\|^2 + \vec u\cdot\vec v = 9 + 5 = 14$. L'affirmation est vraie.

**Affirmation 3.** D'après la question 2, $(\vec u + \vec v)\cdot(\vec u - \vec v) = -7 \neq 0$. Les deux vecteurs ne sont donc pas orthogonaux : l'affirmation est fausse.

**Affirmation 4.** On a $\|\vec u - \vec v\|^2 = 15$, donc $\|\vec u - \vec v\| = \sqrt{15}$ (une norme est positive). L'affirmation est vraie.

**Affirmation 5.** On a $\|\vec u + \vec v\|^2 = 35$, donc $\|\vec u + \vec v\| = \sqrt{35} \neq 7$ (car $7^2 = 49 \neq 35$). L'affirmation est fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Normes", "Bilinéarité", "Identité du parallélogramme", "Orthogonalité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un triangle obtus : Al-Kashi, médiane, aire et projection",
      statement: r`Soit $ABC$ un triangle tel que
$$AB = 4,\qquad AC = 7,\qquad BC = 9.$$
On note $I$ le milieu de $[BC]$ et $H$ le projeté orthogonal de $A$ sur la droite $(BC)$. On rappelle le théorème d'Al-Kashi et le théorème de la médiane :
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}), \qquad AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`À l'aide de la formule d'Al-Kashi, calculer $\cos(\widehat{BAC})$.`,
          answer: { type: "numeric", value: -2 / 7 },
          points: 1.5,
          solution: r`Le côté opposé au sommet $A$ est $[BC]$. La formule d'Al-Kashi donne
$$BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos(\widehat{BAC}).$$
En remplaçant $AB = 4$, $AC = 7$ et $BC = 9$ :
$$9^2 = 4^2 + 7^2 - 2\times 4\times 7\cos(\widehat{BAC}),$$
$$81 = 16 + 49 - 56\cos(\widehat{BAC}),$$
$$81 = 65 - 56\cos(\widehat{BAC}).$$
On en déduit
$$-56\cos(\widehat{BAC}) = 81 - 65 = 16, \qquad \cos(\widehat{BAC}) = -\frac{16}{56} = -\frac{2}{7}.$$
Le cosinus est strictement négatif, donc l'angle $\widehat{BAC}$ est obtus. La valeur exacte demandée est
$$\cos(\widehat{BAC}) = -\frac{2}{7}.$$`,
          skills: ["Al-Kashi", "Angle obtus", "Cosinus"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Calculer la longueur $AI$ de la médiane issue de $A$.`,
          answer: { type: "numeric", value: 3.5, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $I$ est le milieu de $[BC]$. Le théorème de la médiane donne
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
En remplaçant :
$$4^2 + 7^2 = 2AI^2 + \frac{9^2}{2},$$
$$16 + 49 = 2AI^2 + \frac{81}{2},$$
$$65 = 2AI^2 + 40{,}5.$$
Ainsi,
$$2AI^2 = 65 - 40{,}5 = 24{,}5 = \frac{49}{2}, \qquad AI^2 = \frac{49}{4}, \qquad AI = \frac{7}{2} = 3{,}5.$$
On peut contrôler la vraisemblance du résultat : $AI = 3{,}5 < 4{,}5 = \dfrac{BC}{2}$, ce qui est cohérent avec le fait que l'angle en $A$ est obtus (dans ce cas, $A$ est à l'intérieur du cercle de diamètre $[BC]$, donc $AI < \dfrac{BC}{2}$). La longueur demandée est
$$AI = \frac{7}{2} = 3{,}5.$$`,
          skills: ["Théorème de la médiane", "Distance", "Fractions"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Calculer l'aire du triangle $ABC$ en valeur exacte.`,
          answer: { type: "numeric", value: 6 * Math.sqrt(5) },
          points: 2,
          solution: r`L'aire du triangle est
$$\mathcal{A} = \frac{1}{2}\times AB\times AC\times \sin(\widehat{BAC}).$$
Il faut donc déterminer $\sin(\widehat{BAC})$. On sait que $\cos(\widehat{BAC}) = -\dfrac{2}{7}$ et que, pour tout réel $\theta$, $\cos^2\theta + \sin^2\theta = 1$. Comme $\widehat{BAC} \in [0\,;\pi]$, son sinus est positif :
$$\sin^2(\widehat{BAC}) = 1 - \left(-\frac{2}{7}\right)^2 = 1 - \frac{4}{49} = \frac{45}{49},$$
$$\sin(\widehat{BAC}) = \frac{\sqrt{45}}{7} = \frac{3\sqrt{5}}{7}.$$
On en déduit
$$\mathcal{A} = \frac{1}{2}\times 4\times 7\times \frac{3\sqrt{5}}{7} = \frac{1}{2}\times 4\times 3\sqrt{5} = 6\sqrt{5}.$$
La valeur exacte de l'aire est donc
$$\mathcal{A} = 6\sqrt{5}\ \text{cm}^2\ (\text{ou unités d'aire}).$$`,
          skills: ["Aire d'un triangle", "Trigonométrie", "Al-Kashi"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`En utilisant la projection de $\overrightarrow{BA}$ sur la droite $(BC)$, montrer que $\overrightarrow{BA}\cdot\overrightarrow{BC} = BH\times BC$, puis calculer $BH$.`,
          answer: { type: "numeric", value: 8 / 3 },
          points: 1.5,
          solution: r`Le point $H$ est le projeté orthogonal de $A$ sur la droite $(BC)$. Par définition du produit scalaire par la projection, si l'on oriente la droite $(BC)$ dans le sens de $B$ vers $C$,
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = BC\times \overline{BH} = BC\times BH,$$
car le triangle est obtus en $A$ et l'angle $\widehat{ABC}$ est aigu, donc $H$ est du côté de $C$ par rapport à $B$ et $\overline{BH} > 0$.

Calculons ce produit scalaire par la formule d'Al-Kashi au sommet $B$ :
$$AC^2 = BA^2 + BC^2 - 2\,\overrightarrow{BA}\cdot\overrightarrow{BC},$$
c'est-à-dire
$$2\,\overrightarrow{BA}\cdot\overrightarrow{BC} = BA^2 + BC^2 - AC^2 = 4^2 + 9^2 - 7^2 = 16 + 81 - 49 = 48.$$
Ainsi,
$$\overrightarrow{BA}\cdot\overrightarrow{BC} = 24,$$
et comme $BC = 9$,
$$BH = \frac{\overrightarrow{BA}\cdot\overrightarrow{BC}}{BC} = \frac{24}{9} = \frac{8}{3}.$$
On peut vérifier que $BH = \dfrac{8}{3} \approx 2{,}67 < 9 = BC$, ce qui est cohérent avec le fait que $H$ appartient au segment $[BC]$. La longueur demandée est
$$BH = \frac{8}{3}.$$`,
          skills: ["Projection orthogonale", "Produit scalaire", "Al-Kashi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensemble de points et optimisation le long d'une droite",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(1\,;\,2),\qquad B(5\,;\,4),$$
et l'on note $I$ le milieu de $[AB]$. Pour tout réel $k$, on appelle $\mathcal{E}_k$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k.$$
Enfin, on note $\Delta$ la droite d'équation $y = x$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Soit $M$ un point de $\Delta$ ; on note $t$ son abscisse, de sorte que $M(t\,;\,t)$. Exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $t$.`,
          answer: { type: "expression", expected: "2*t^2-12*t+13", variable: "t" },
          points: 2.5,
          solution: r`Les coordonnées des vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont
$$\overrightarrow{MA} = (1 - t\,;\,2 - t), \qquad \overrightarrow{MB} = (5 - t\,;\,4 - t).$$
Dans le repère orthonormé, leur produit scalaire vaut
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (1 - t)(5 - t) + (2 - t)(4 - t).$$
Développons chaque produit :
$$(1 - t)(5 - t) = 5 - t - 5t + t^2 = t^2 - 6t + 5,$$
$$(2 - t)(4 - t) = 8 - 2t - 4t + t^2 = t^2 - 6t + 8.$$
En additionnant,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (t^2 - 6t + 5) + (t^2 - 6t + 8) = 2t^2 - 12t + 13.$$

**Contrôle par le milieu.** On a $I(3\,;\,3)$ et $AB^2 = (5-1)^2 + (4-2)^2 = 16 + 4 = 20$, donc $\dfrac{AB^2}{4} = 5$. Pour $M(t\,;\,t)$,
$$MI^2 - 5 = (t-3)^2 + (t-3)^2 - 5 = 2(t^2 - 6t + 9) - 5 = 2t^2 - 12t + 13.$$
Les deux calculs concordent. L'expression demandée est donc
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = 2t^2 - 12t + 13.$$`,
          skills: ["Produit scalaire", "Coordonnées", "Expression algébrique"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`En déduire la valeur minimale de $\overrightarrow{MA}\cdot\overrightarrow{MB}$ lorsque $M$ décrit la droite $\Delta$ d'équation $y = x$.`,
          answer: { type: "numeric", value: -5, tolerance: 0 },
          points: 2.5,
          solution: r`D'après la question précédente, pour $M(t\,;\,t)$ sur $\Delta$,
$$f(t) = \overrightarrow{MA}\cdot\overrightarrow{MB} = 2t^2 - 12t + 13.$$
On reconnaît un trinôme du second degré de la forme $at^2 + bt + c$ avec $a = 2$, $b = -12$ et $c = 13$. Comme $a = 2 > 0$, ce trinôme admet un minimum en
$$t_0 = -\frac{b}{2a} = -\frac{-12}{2\times 2} = \frac{12}{4} = 3.$$
Mettons l'expression sous forme canonique pour le vérifier :
$$2t^2 - 12t + 13 = 2(t^2 - 6t) + 13 = 2\bigl((t-3)^2 - 9\bigr) + 13 = 2(t-3)^2 - 18 + 13 = 2(t-3)^2 - 5.$$
Comme $2(t-3)^2 \geqslant 0$ pour tout réel $t$, on a
$$f(t) \geqslant -5,$$
avec égalité si et seulement si $t = 3$. Le minimum est donc atteint au point $M(3\,;\,3)$, qui n'est autre que le milieu $I$ de $[AB]$, et la valeur minimale est
$$-5.$$
On retrouve le résultat général : $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - 5 \geqslant -5$, avec égalité si et seulement si $M = I$.`,
          skills: ["Second degré", "Forme canonique", "Minimum", "Produit scalaire"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Que représente l'ensemble $\mathcal{E}_{-1}$ ?`,
          options: [
            r`Le cercle de centre $I(3\,;\,3)$ et de rayon $2$.`,
            r`Le cercle de centre $I(3\,;\,3)$ et de rayon $4$.`,
            r`Le cercle de centre $O(0\,;\,0)$ et de rayon $2$.`,
            r`L'ensemble vide.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Pour tout point $M$ du plan, comme $I$ est le milieu de $[AB]$,
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA})\cdot(\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2.$$
Or $AB^2 = (5-1)^2 + (4-2)^2 = 20$, donc $IA^2 = \dfrac{AB^2}{4} = 5$ et
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - 5.$$
Ainsi,
$$M \in \mathcal{E}_{-1} \iff MI^2 - 5 = -1 \iff MI^2 = 4 \iff MI = 2.$$
L'ensemble $\mathcal{E}_{-1}$ est donc le cercle de centre $I(3\,;\,3)$ et de rayon $\sqrt{4} = 2$.

Analysons les propositions :
- la proposition 1 est vraie : centre $I(3\,;\,3)$, rayon $2$ ;
- la proposition 2 est fausse : elle confondrait $MI^2 = 4$ avec $MI = 4$ ;
- la proposition 3 est fausse : le centre est le milieu $I$ de $[AB]$, et non l'origine du repère ;
- la proposition 4 est fausse : $k + \dfrac{AB^2}{4} = -1 + 5 = 4 > 0$, donc l'ensemble n'est pas vide.

La bonne réponse est la première proposition.`,
          skills: ["Ensemble de points", "Cercle", "Produit scalaire", "Milieu"],
        },
      ],
    },
  ],
};

export default exam;
