import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Trigonométrie n°5 (défi).
 * 1. Automatismes exigeants : cos(pi/12), simplification de sin(2x)/(2cos x), somme de solutions ;
 * 2. Triangle 5-7-8 : Al-Kashi, aire, cosinus d'un angle et classement des angles ;
 * 3. Équation avec duplication sin(2x) = cos x ;
 * 4. Pour aller plus loin : encadrement de cos x par 1 - x^2/2.
 */
const exam: Exam = {
  id: "llg-1re-trigonometrie-5",
  levelId: "premiere",
  chapterId: "1re-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Trigonométrie (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants avec cos(pi/12) et une simplification utilisant la duplication, triangle 5-7-8 traité par Al-Kashi, équation sin(2x) = cos x, et question pour aller plus loin établissant l'encadrement cos x >= 1 - x²/2. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Trigonométrie", "Défi", "Al-Kashi", "Formules de duplication", "Inégalités"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants",
      statement: r`Dans cet exercice, $x$ désigne un réel. On rappelle les formules d'addition
$$\cos(a-b) = \cos a\cos b + \sin a\sin b, \qquad \sin(a+b) = \sin a\cos b + \cos a\sin b,$$
la formule de duplication $\sin(2x) = 2\sin x\cos x$, et les valeurs remarquables
$$\cos\dfrac{\pi}{3} = \dfrac{1}{2}, \quad \sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}, \quad \cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`La valeur exacte de $\cos\left(\dfrac{\pi}{12}\right)$ est :`,
          options: [
            r`$\dfrac{\sqrt{6}+\sqrt{2}}{4}$`,
            r`$\dfrac{\sqrt{6}-\sqrt{2}}{4}$`,
            r`$\dfrac{\sqrt{2}}{2}$`,
            r`$\dfrac{\sqrt{3}+1}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On remarque que
$$\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4} = \dfrac{4\pi}{12} - \dfrac{3\pi}{12}.$$
En appliquant la formule d'addition $\cos(a-b) = \cos a\cos b + \sin a\sin b$ avec $a = \dfrac{\pi}{3}$ et $b = \dfrac{\pi}{4}$ :
$$\cos\left(\dfrac{\pi}{12}\right) = \cos\dfrac{\pi}{3}\cos\dfrac{\pi}{4} + \sin\dfrac{\pi}{3}\sin\dfrac{\pi}{4}.$$
En remplaçant par les valeurs remarquables :
$$\cos\left(\dfrac{\pi}{12}\right) = \dfrac{1}{2} \times \dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{3}}{2} \times \dfrac{\sqrt{2}}{2} = \dfrac{\sqrt{2}}{4} + \dfrac{\sqrt{6}}{4} = \dfrac{\sqrt{6}+\sqrt{2}}{4}.$$
La première proposition est donc vraie.

Les autres sont fausses : $\dfrac{\sqrt{6}-\sqrt{2}}{4}$ est la valeur de $\cos\left(\dfrac{5\pi}{12}\right)$ (on obtient un signe moins en utilisant $\dfrac{\pi}{4} + \dfrac{\pi}{6}$) ; $\dfrac{\sqrt{2}}{2}$ est $\cos\dfrac{\pi}{4}$, qui vaut environ $0{,}707$ alors que $\cos\dfrac{\pi}{12} \approx 0{,}966$ ; enfin $\dfrac{\sqrt{3}+1}{2} \approx 1{,}366 > 1$, ce qui est impossible pour un cosinus.`,
          skills: ["Formules d'addition", "Valeurs remarquables", "Cosinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x$ tel que $\cos x \neq 0$, simplifier l'expression
$$D(x) = \dfrac{\sin(2x)}{2\cos x}.$$
Donner l'expression obtenue en fonction de $x$ (on écrira sin(x) et cos(x) pour les fonctions trigonométriques).`,
          answer: { type: "expression", expected: "sin(x)", variable: "x" },
          points: 2,
          solution: r`La formule de duplication donne, pour tout réel $x$,
$$\sin(2x) = 2\sin x\cos x.$$
En remplaçant dans $D(x)$ :
$$D(x) = \dfrac{2\sin x\cos x}{2\cos x}.$$
Comme $x$ est tel que $\cos x \neq 0$, on peut simplifier par $2\cos x \neq 0$ :
$$D(x) = \sin x.$$
L'expression est donc définie sur l'ensemble des réels $x$ tels que $\cos x \neq 0$, et elle y vaut $\sin x$.

On peut contrôler sur un exemple : pour $x = \dfrac{\pi}{6}$, on a $\sin(2x) = \sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ et $2\cos x = 2 \times \dfrac{\sqrt{3}}{2} = \sqrt{3}$, donc $D\left(\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}/2}{\sqrt{3}} = \dfrac{1}{2} = \sin\dfrac{\pi}{6}$. L'expression demandée est donc sin(x).`,
          skills: ["Formules de duplication", "Simplification", "Sinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos(2x) = -\dfrac{1}{2}$, puis en déduire la somme des solutions en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: 4 * Math.PI },
          points: 2,
          solution: r`Posons $u = 2x$. Lorsque $x$ décrit $[0\,;\,2\pi[$, l'angle $u$ décrit $[0\,;\,4\pi[$. On sait que $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ et $\cos\dfrac{4\pi}{3} = -\dfrac{1}{2}$. Les solutions de $\cos u = -\dfrac{1}{2}$ dans $\mathbb{R}$ sont donc
$$u = \dfrac{2\pi}{3} + 2k\pi \quad \text{ou} \quad u = \dfrac{4\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Sélectionnons les valeurs de $u$ dans $[0\,;\,4\pi[$ :
- première famille : $k = 0$ donne $\dfrac{2\pi}{3}$ et $k = 1$ donne $\dfrac{2\pi}{3} + 2\pi = \dfrac{8\pi}{3} < 4\pi$ ; $k = 2$ donne $\dfrac{14\pi}{3} > 4\pi$ ;
- seconde famille : $k = 0$ donne $\dfrac{4\pi}{3}$ et $k = 1$ donne $\dfrac{4\pi}{3} + 2\pi = \dfrac{10\pi}{3} < 4\pi$ ; $k = 2$ donne $\dfrac{16\pi}{3} > 4\pi$.

En divisant par $2$, les solutions pour $x$ dans $[0\,;\,2\pi[$ sont donc
$$x = \dfrac{\pi}{3}, \quad \dfrac{2\pi}{3}, \quad \dfrac{4\pi}{3}, \quad \dfrac{5\pi}{3}.$$
Leur somme vaut
$$\dfrac{\pi}{3} + \dfrac{2\pi}{3} + \dfrac{4\pi}{3} + \dfrac{5\pi}{3} = \dfrac{12\pi}{3} = 4\pi.$$
On peut contrôler que les quatre valeurs sont distinctes et appartiennent à $[0\,;\,2\pi[$. La somme demandée est $4\pi$.`,
          skills: ["Équation trigonométrique", "Changement de variable", "Périodicité", "Somme"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Le triangle de côtés 5, 7 et 8",
      statement: r`Soit $ABC$ un triangle tel que $AB = 8$ cm, $AC = 5$ cm et $BC = 7$ cm. On rappelle la formule d'Al-Kashi :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\left(\widehat{BAC}\right),$$
et ses deux versions obtenues en permutant les sommets, par exemple
$$AC^2 = AB^2 + BC^2 - 2\,AB \times BC \times \cos\left(\widehat{ABC}\right).$$
On rappelle aussi que l'aire du triangle vaut $\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right)$, et que, dans un triangle, le plus grand angle est opposé au plus grand côté, le plus petit angle au plus petit côté.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut l'angle $\widehat{BAC}$ ?`,
          options: [
            r`$30^\circ$`,
            r`$45^\circ$`,
            r`$60^\circ$`,
            r`$90^\circ$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Appliquons la formule d'Al-Kashi au sommet $A$ :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\left(\widehat{BAC}\right).$$
En remplaçant $BC = 7$, $AB = 8$ et $AC = 5$ :
$$7^2 = 8^2 + 5^2 - 2 \times 8 \times 5 \times \cos\left(\widehat{BAC}\right),$$
$$49 = 64 + 25 - 80\cos\left(\widehat{BAC}\right),$$
$$49 = 89 - 80\cos\left(\widehat{BAC}\right).$$
On isole le cosinus :
$$80\cos\left(\widehat{BAC}\right) = 89 - 49 = 40, \qquad \text{donc} \qquad \cos\left(\widehat{BAC}\right) = \dfrac{40}{80} = \dfrac{1}{2}.$$
Comme $\widehat{BAC}$ est un angle d'un triangle, il appartient à $]0^\circ\,;\,180^\circ[$, et l'unique angle de cet intervalle dont le cosinus vaut $\dfrac{1}{2}$ est $60^\circ$ (on sait que $\cos 60^\circ = \dfrac{1}{2}$). Ainsi $\widehat{BAC} = 60^\circ$.

La bonne réponse est donc la troisième proposition. Les angles $30^\circ$, $45^\circ$ et $90^\circ$ auraient donné des cosinus respectifs $\dfrac{\sqrt{3}}{2}$, $\dfrac{\sqrt{2}}{2}$ et $0$, tous différents de $\dfrac{1}{2}$.`,
          skills: ["Formule d'Al-Kashi", "Cosinus", "Angle remarquable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'angle $\widehat{BAC}$ obtenu à la question 1, calculer l'aire du triangle $ABC$, en cm$^2$. Donner sa valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: 10 * Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question précédente, $\widehat{BAC} = 60^\circ$, donc $\sin\left(\widehat{BAC}\right) = \sin 60^\circ = \dfrac{\sqrt{3}}{2}$. L'aire du triangle est
$$\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right) = \dfrac{1}{2} \times 8 \times 5 \times \dfrac{\sqrt{3}}{2}.$$
On calcule :
$$\mathcal{A} = 20 \times \dfrac{\sqrt{3}}{2} = 10\sqrt{3}\ \text{cm}^2.$$
On peut contrôler la cohérence : $\mathcal{A} \approx 17{,}32$ cm$^2$, ce qui est plausible pour un triangle de côtés $5$, $7$ et $8$ cm. La valeur exacte demandée est $10\sqrt{3}$ cm$^2$.`,
          skills: ["Aire d'un triangle", "Sinus", "Angle remarquable"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\cos\left(\widehat{ABC}\right)$. Donner sa valeur exacte (une fraction du type a/b est acceptée dans la saisie).`,
          answer: { type: "numeric", value: 11 / 14 },
          points: 1.5,
          solution: r`Appliquons la formule d'Al-Kashi au sommet $B$ :
$$AC^2 = AB^2 + BC^2 - 2\,AB \times BC \times \cos\left(\widehat{ABC}\right).$$
Avec $AC = 5$, $AB = 8$ et $BC = 7$ :
$$5^2 = 8^2 + 7^2 - 2 \times 8 \times 7 \times \cos\left(\widehat{ABC}\right),$$
$$25 = 64 + 49 - 112\cos\left(\widehat{ABC}\right),$$
$$25 = 113 - 112\cos\left(\widehat{ABC}\right).$$
On isole le cosinus :
$$112\cos\left(\widehat{ABC}\right) = 113 - 25 = 88, \qquad \text{donc} \qquad \cos\left(\widehat{ABC}\right) = \dfrac{88}{112}.$$
En divisant le numérateur et le dénominateur par $8$ :
$$\cos\left(\widehat{ABC}\right) = \dfrac{11}{14}.$$
On peut contrôler que cette valeur est comprise entre $0$ et $1$ ($\dfrac{11}{14} \approx 0{,}786$) et que $\widehat{ABC}$ est donc un angle aigu. La valeur exacte demandée est $\dfrac{11}{14}$.`,
          skills: ["Formule d'Al-Kashi", "Cosinus", "Fraction irréductible"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant les résultats établis sur le triangle $ABC$ aux questions précédentes, lesquelles des affirmations suivantes sont vraies ?`,
          options: [
            r`Le triangle $ABC$ est rectangle.`,
            r`L'angle $\widehat{ABC}$ est le plus petit des trois angles.`,
            r`L'angle $\widehat{ACB}$ est le plus grand des trois angles.`,
            r`L'aire du triangle $ABC$ est égale à $10\sqrt{3}$ cm$^2$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`Reprenons chaque affirmation.
- Le plus grand côté du triangle est $[AB]$ de longueur $8$ cm. Si le triangle était rectangle, son hypoténuse serait $[AB]$ et l'on aurait $AB^2 = AC^2 + BC^2$. Or $AB^2 = 64$ tandis que $AC^2 + BC^2 = 25 + 49 = 74$. Comme $64 \neq 74$, le triangle n'est pas rectangle (l'angle $\widehat{ACB}$ est même aigu, puisque $AB^2 < AC^2 + BC^2$). La première affirmation est fausse.
- Les longueurs des côtés opposés aux angles sont : $BC = 7$ pour $\widehat{BAC}$, $AC = 5$ pour $\widehat{ABC}$ et $AB = 8$ pour $\widehat{ACB}$. Le plus petit côté est $[AC]$, de longueur $5$ cm, donc l'angle opposé $\widehat{ABC}$ est le plus petit des trois angles. La deuxième affirmation est vraie.
- Le plus grand côté est $[AB]$, de longueur $8$ cm, donc l'angle opposé $\widehat{ACB}$ est le plus grand des trois angles. La troisième affirmation est vraie. On peut le vérifier par les cosinus : $\cos\widehat{BAC} = \dfrac{1}{2}$ donne $\widehat{BAC} = 60^\circ$, $\cos\widehat{ABC} = \dfrac{11}{14} \approx 0{,}786 > \dfrac{1}{2}$ donne $\widehat{ABC} < 60^\circ$, et $\cos\widehat{ACB} = \dfrac{AC^2+BC^2-AB^2}{2\,AC\times BC} = \dfrac{25+49-64}{70} = \dfrac{1}{7} \approx 0{,}143 < \dfrac{1}{2}$ donne $\widehat{ACB} > 60^\circ$.
- L'aire a été calculée à la question 2 : $\mathcal{A} = 10\sqrt{3}$ cm$^2$. La quatrième affirmation est vraie.

Les affirmations vraies sont donc la deuxième, la troisième et la quatrième.`,
          skills: ["Synthèse", "Al-Kashi", "Classement des angles", "Réciproque de Pythagore"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Résolution de sin(2x) = cos x",
      statement: r`On souhaite résoudre dans l'intervalle $[-\pi\,;\,\pi]$ l'équation
$$(F) : \quad \sin(2x) = \cos x.$$
On rappelle la formule de duplication $\sin(2x) = 2\sin x\cos x$ et les solutions dans $\mathbb{R}$ de $\sin x = \dfrac{1}{2}$ :
$$x = \dfrac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \pi - \dfrac{\pi}{6} + 2k\pi = \dfrac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tout réel $x$, l'équation $\sin(2x) = \cos x$ équivaut à :`,
          options: [
            r`$\cos x\,(2\sin x - 1) = 0$`,
            r`$\cos x\,(2\sin x + 1) = 0$`,
            r`$\sin x\,(2\cos x - 1) = 0$`,
            r`$\cos x\,(2\cos x - 1) = 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`En utilisant la formule de duplication, l'équation $(F)$ s'écrit
$$2\sin x\cos x = \cos x.$$
En faisant tout passer dans le membre de gauche :
$$2\sin x\cos x - \cos x = 0.$$
On factorise par $\cos x$ :
$$\cos x\,(2\sin x - 1) = 0.$$
La première proposition est donc vraie.

Les autres sont fausses :
- $\cos x\,(2\sin x + 1) = 0$ donnerait $\cos x = 0$ ou $\sin x = -\dfrac{1}{2}$ ; par exemple $x = -\dfrac{\pi}{6}$ vérifierait cette équation, mais pour $x = -\dfrac{\pi}{6}$, $\sin(2x) = \sin\left(-\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}$ tandis que $\cos x = \dfrac{\sqrt{3}}{2}$, donc $x = -\dfrac{\pi}{6}$ n'est pas solution de $(F)$.
- $\sin x\,(2\cos x - 1) = 0$ donnerait $\sin x = 0$ ou $\cos x = \dfrac{1}{2}$ ; or $x = 0$ vérifie cette équation mais pas $(F)$ (on aurait $0 = 1$).
- $\cos x\,(2\cos x - 1) = 0$ donnerait $\cos x = 0$ ou $\cos x = \dfrac{1}{2}$ ; or $x = \dfrac{\pi}{3}$ vérifie cette équation mais pas $(F)$, car $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.

La bonne réponse est la première proposition.`,
          skills: ["Formules de duplication", "Factorisation", "Équation trigonométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant la factorisation obtenue à la question 1, parmi les valeurs suivantes, lesquelles sont solutions de l'équation $\sin(2x) = \cos x$ dans l'intervalle $[-\pi\,;\,\pi]$ ?`,
          options: [
            r`$-\dfrac{\pi}{2}$`,
            r`$-\dfrac{\pi}{6}$`,
            r`$\dfrac{\pi}{6}$`,
            r`$\dfrac{\pi}{2}$`,
            r`$\dfrac{5\pi}{6}$`,
          ],
          answer: { type: "multi", correct: [0, 2, 3, 4] },
          points: 1.5,
          solution: r`D'après la question 1, l'équation $(F)$ équivaut à
$$\cos x = 0 \quad \text{ou} \quad 2\sin x - 1 = 0, \quad \text{c'est-à-dire} \quad \cos x = 0 \quad \text{ou} \quad \sin x = \dfrac{1}{2}.$$
- $\cos x = 0$ équivaut à $x = \dfrac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$). Dans $[-\pi\,;\,\pi]$, on obtient $x = -\dfrac{\pi}{2}$ et $x = \dfrac{\pi}{2}$.
- $\sin x = \dfrac{1}{2}$ donne $x = \dfrac{\pi}{6} + 2k\pi$ ou $x = \dfrac{5\pi}{6} + 2k\pi$. Dans $[-\pi\,;\,\pi]$, on obtient $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$ (pour $k = 0$ ; les autres valeurs de $k$ donnent des réels hors de l'intervalle).

Les solutions de $(F)$ dans $[-\pi\,;\,\pi]$ sont donc $-\dfrac{\pi}{2}$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$ et $\dfrac{5\pi}{6}$.

Parmi les propositions, sont solutions $-\dfrac{\pi}{2}$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$ et $\dfrac{5\pi}{6}$. Vérifions la valeur restante $-\dfrac{\pi}{6}$ : $\sin\left(2 \times \left(-\dfrac{\pi}{6}\right)\right) = \sin\left(-\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}$, tandis que $\cos\left(-\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}}{2}$ ; les deux membres sont différents, donc $-\dfrac{\pi}{6}$ n'est pas solution. Les première, troisième, quatrième et cinquième propositions sont vraies.`,
          skills: ["Équation trigonométrique", "Sélection des solutions", "Vérification"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant les solutions de l'équation $(F)$ obtenues à la question 2, calculer la somme des solutions de $(F)$ dans l'intervalle $[-\pi\,;\,\pi]$, en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: Math.PI },
          points: 1.5,
          solution: r`D'après la question 2, les solutions de $(F)$ dans $[-\pi\,;\,\pi]$ sont
$$x_1 = -\dfrac{\pi}{2}, \qquad x_2 = \dfrac{\pi}{6}, \qquad x_3 = \dfrac{\pi}{2}, \qquad x_4 = \dfrac{5\pi}{6}.$$
Leur somme vaut
$$x_1 + x_2 + x_3 + x_4 = -\dfrac{\pi}{2} + \dfrac{\pi}{6} + \dfrac{\pi}{2} + \dfrac{5\pi}{6}.$$
Les termes $-\dfrac{\pi}{2}$ et $+\dfrac{\pi}{2}$ s'annulent, et
$$\dfrac{\pi}{6} + \dfrac{5\pi}{6} = \dfrac{6\pi}{6} = \pi.$$
La somme demandée est donc $\pi$. On peut contrôler que les quatre solutions sont bien distinctes et appartiennent à $[-\pi\,;\,\pi]$, et que le résultat $\pi \approx 3{,}14$ est cohérent avec l'ordre de grandeur des termes.`,
          skills: ["Somme", "Équation trigonométrique", "Calcul exact"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : encadrement de cos x",
      statement: r`On admet que, pour tout réel $t$,
$$|\sin t| \leqslant |t|,$$
avec égalité si et seulement si $t = 0$. On rappelle la formule de duplication
$$\cos(2t) = 1 - 2\sin^2 t,$$
valable pour tout réel $t$. L'objectif de l'exercice est d'obtenir une inégalité reliant $\cos x$ et $1 - \dfrac{x^2}{2}$, puis de l'utiliser.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soit $x \geqslant 0$. En appliquant l'inégalité admise au réel $t = \dfrac{x}{2}$ et la formule de duplication, quelle inégalité obtient-on ?`,
          options: [
            r`$\cos x \geqslant 1 - \dfrac{x^2}{2}$`,
            r`$\cos x \leqslant 1 - \dfrac{x^2}{2}$`,
            r`$\cos x \geqslant 1 - \dfrac{x^2}{4}$`,
            r`$\cos x \leqslant 1 - \dfrac{x^2}{4}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Pour $x \geqslant 0$, on a $\dfrac{x}{2} \geqslant 0$. En appliquant l'inégalité admise $|\sin t| \leqslant |t|$ avec $t = \dfrac{x}{2}$ :
$$\left|\sin\dfrac{x}{2}\right| \leqslant \left|\dfrac{x}{2}\right| = \dfrac{x}{2}.$$
Les deux membres sont positifs ; en élevant au carré, on obtient
$$\sin^2\dfrac{x}{2} \leqslant \dfrac{x^2}{4}.$$
La formule de duplication avec $t = \dfrac{x}{2}$ donne
$$\cos x = \cos\left(2 \times \dfrac{x}{2}\right) = 1 - 2\sin^2\dfrac{x}{2}.$$
Comme $\sin^2\dfrac{x}{2} \leqslant \dfrac{x^2}{4}$, on a $-2\sin^2\dfrac{x}{2} \geqslant -2 \times \dfrac{x^2}{4} = -\dfrac{x^2}{2}$. En ajoutant $1$ :
$$\cos x \geqslant 1 - \dfrac{x^2}{2}.$$
La première proposition est vraie.

La deuxième proposition est fausse : pour $x = 1$, on a $\cos 1 \approx 0{,}540 > 0{,}5 = 1 - \dfrac{1}{2}$, ce qui contredit l'inégalité $\cos x \leqslant 1 - \dfrac{x^2}{2}$.
La troisième proposition est fausse : pour $x = 1$, on a $1 - \dfrac{x^2}{4} = \dfrac{3}{4} = 0{,}75$, or $\cos 1 \approx 0{,}540 < 0{,}75$, donc l'inégalité $\cos x \geqslant 1 - \dfrac{x^2}{4}$ n'est pas vraie pour tout $x \geqslant 0$.
La quatrième proposition est fausse : pour $x = 3$, on a $1 - \dfrac{x^2}{4} = 1 - \dfrac{9}{4} = -\dfrac{5}{4} = -1{,}25$, tandis que $\cos 3 \approx -0{,}990 > -1{,}25$ (l'angle de $3$ radians est proche de $\pi$, où le cosinus vaut $-1$), donc l'inégalité $\cos x \leqslant 1 - \dfrac{x^2}{4}$ n'est pas vraie pour tout $x \geqslant 0$.`,
          skills: ["Encadrement", "Formules de duplication", "Inégalité |sin t| ≤ |t|"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $x = 0{,}5$, l'inégalité de la question 1 fournit $\cos(0{,}5) \geqslant L$. Donner la valeur exacte de $L$ (une fraction ou un nombre décimal exact sont acceptés).`,
          answer: { type: "numeric", value: 0.875, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 1, pour tout $x \geqslant 0$,
$$\cos x \geqslant 1 - \dfrac{x^2}{2}.$$
En remplaçant $x$ par $0{,}5$ :
$$L = 1 - \dfrac{0{,}5^2}{2} = 1 - \dfrac{0{,}25}{2} = 1 - 0{,}125 = 0{,}875.$$
On peut aussi écrire $0{,}875 = \dfrac{7}{8}$. Ainsi, l'inégalité fournit
$$\cos(0{,}5) \geqslant 0{,}875 = \dfrac{7}{8}.$$
On peut contrôler la cohérence : à la calculatrice, $\cos(0{,}5) \approx 0{,}877\,58$, qui est bien supérieur à $0{,}875$. La valeur exacte demandée est $L = 0{,}875$.`,
          skills: ["Application numérique", "Encadrement", "Calcul exact"],
        },
        {
          id: "3",
          label: "3. (pour aller plus loin)",
          prompt: r`Pour aller plus loin, quelles affirmations parmi les quatre suivantes sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $\cos x \geqslant 1 - \dfrac{x^2}{2}$.`,
            r`Pour tout réel $x$ non nul, $\cos x > 1 - \dfrac{x^2}{2}$.`,
            r`$\cos(1) > \dfrac{1}{2}$.`,
            r`$\cos(0{,}1) < 0{,}995$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`Reprenons chaque affirmation.
- La question 1 établit l'inégalité $\cos x \geqslant 1 - \dfrac{x^2}{2}$ pour $x \geqslant 0$. Pour $x = 0$, les deux membres valent $1$. Pour $x < 0$, posons $y = -x > 0$. La fonction cosinus est paire, donc $\cos x = \cos y$, et $y^2 = x^2$. L'inégalité appliquée à $y > 0$ donne
$$\cos x = \cos y \geqslant 1 - \dfrac{y^2}{2} = 1 - \dfrac{x^2}{2}.$$
Ainsi l'inégalité est vraie pour tout réel $x$ : la première affirmation est vraie.
- Montrons qu'elle est stricte pour $x \neq 0$. D'après l'énoncé, $|\sin t| \leqslant |t|$ avec égalité si et seulement si $t = 0$. Pour $x \neq 0$, on a $t = \dfrac{x}{2} \neq 0$, donc $\left|\sin\dfrac{x}{2}\right| < \left|\dfrac{x}{2}\right|$, et en élevant au carré : $\sin^2\dfrac{x}{2} < \dfrac{x^2}{4}$. En multipliant par $-2$ et en ajoutant $1$ :
$$\cos x = 1 - 2\sin^2\dfrac{x}{2} > 1 - 2 \times \dfrac{x^2}{4} = 1 - \dfrac{x^2}{2}.$$
La deuxième affirmation est vraie.
- Pour $x = 1 \neq 0$, l'inégalité stricte donne
$$\cos(1) > 1 - \dfrac{1^2}{2} = \dfrac{1}{2}.$$
La troisième affirmation est vraie (numériquement, $\cos 1 \approx 0{,}540 > 0{,}5$).
- Pour $x = 0{,}1 \neq 0$, l'inégalité stricte donne
$$\cos(0{,}1) > 1 - \dfrac{0{,}1^2}{2} = 1 - \dfrac{0{,}01}{2} = 1 - 0{,}005 = 0{,}995.$$
Donc $\cos(0{,}1) > 0{,}995$, et l'affirmation $\cos(0{,}1) < 0{,}995$ est fausse.

Les affirmations vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Inégalité", "Parité", "Cas d'égalité", "Réinvestissement"],
        },
      ],
    },
  ],
};

export default exam;
