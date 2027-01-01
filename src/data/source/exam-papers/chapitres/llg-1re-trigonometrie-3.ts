import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Trigonométrie n°3.
 * 1. Cercle trigonométrique : réduction d'angle, signes, simplification ;
 * 2. Équations et inéquation trigonométriques, comptage de solutions ;
 * 3. Triangle non rectangle : formule d'Al-Kashi et aire ;
 * 4. Fonction f(x) = 2cos^2(x) - 1 : identité, période et valeur remarquable.
 */
const exam: Exam = {
  id: "llg-1re-trigonometrie-3",
  levelId: "premiere",
  chapterId: "1re-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Trigonométrie (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : réduction d'angle et signes sur le cercle trigonométrique, équations et inéquation trigonométriques avec comptage de solutions, triangle quelconque traité par la formule d'Al-Kashi, étude de la fonction 2cos²x - 1. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Trigonométrie", "Al-Kashi", "Périodicité", "Équations trigonométriques"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Cercle trigonométrique : réduction et signes",
      statement: r`On munit le plan d'un repère orthonormé direct et l'on considère le cercle trigonométrique $\mathcal{C}$ de centre $O$ et de rayon $1$. Pour tout réel $x$, on note $M(x)$ le point de $\mathcal{C}$ associé à $x$. On rappelle que $\cos$ et $\sin$ sont $2\pi$-périodiques, que $\sin(-x)=-\sin x$, $\cos(-x)=\cos x$, et que pour tout réel $x$, $\sin(\pi+x)=-\sin x$, $\cos(\pi+x)=-\cos x$ et $\sin\left(\dfrac{3\pi}{2}+x\right)=-\cos x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\sin\left(\dfrac{17\pi}{3}\right)$. Donner cette valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: -Math.sqrt(3) / 2 },
          points: 1.5,
          solution: r`Commençons par réduire l'angle $\dfrac{17\pi}{3}$ en lui retranchant un multiple de $2\pi$. On a $4\pi = \dfrac{12\pi}{3}$, donc
$$\dfrac{17\pi}{3} = 4\pi + \dfrac{5\pi}{3}.$$
La fonction sinus étant $2\pi$-périodique,
$$\sin\left(\dfrac{17\pi}{3}\right) = \sin\left(\dfrac{5\pi}{3}\right).$$
Or $\dfrac{5\pi}{3} = 2\pi - \dfrac{\pi}{3}$, donc
$$\sin\left(\dfrac{5\pi}{3}\right) = -\sin\left(\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}.$$
Le point $M\left(\dfrac{5\pi}{3}\right)$ se trouve dans le quatrième quadrant, où le sinus est négatif, ce qui confirme le signe. La valeur exacte demandée est $-\dfrac{\sqrt{3}}{2}$.`,
          skills: ["Périodicité", "Angles associés", "Valeurs remarquables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les nombres suivants, lesquels sont strictement positifs ?`,
          options: [
            r`$\cos\left(\dfrac{2\pi}{3}\right)$`,
            r`$\sin\left(\dfrac{5\pi}{6}\right)$`,
            r`$\cos\left(\dfrac{7\pi}{6}\right)$`,
            r`$\sin\left(\dfrac{4\pi}{3}\right)$`,
            r`$\tan\left(\dfrac{\pi}{3}\right)$`,
          ],
          answer: { type: "multi", correct: [1, 4] },
          points: 1.5,
          solution: r`Calculons chaque valeur ou déterminons son signe à l'aide du quadrant.
- $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$ : le point est dans le deuxième quadrant, son abscisse est négative. Plus précisément, $\cos\left(\dfrac{2\pi}{3}\right) = -\cos\left(\dfrac{\pi}{3}\right) = -\dfrac{1}{2} < 0$. La première proposition est fausse.
- $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$ : le point est dans le deuxième quadrant, son ordonnée est positive. On a $\sin\left(\dfrac{5\pi}{6}\right) = \sin\left(\dfrac{\pi}{6}\right) = \dfrac{1}{2} > 0$. La deuxième proposition est vraie.
- $\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$ : le point est dans le troisième quadrant, son abscisse est négative. On a $\cos\left(\dfrac{7\pi}{6}\right) = -\cos\left(\dfrac{\pi}{6}\right) = -\dfrac{\sqrt{3}}{2} < 0$. La troisième proposition est fausse.
- $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$ : le point est dans le troisième quadrant, son ordonnée est négative. On a $\sin\left(\dfrac{4\pi}{3}\right) = -\sin\left(\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2} < 0$. La quatrième proposition est fausse.
- $\tan\left(\dfrac{\pi}{3}\right) = \dfrac{\sin(\pi/3)}{\cos(\pi/3)} = \dfrac{\sqrt{3}/2}{1/2} = \sqrt{3} > 0$. La cinquième proposition est vraie.

Les nombres strictement positifs sont donc ceux des deuxième et cinquième propositions.`,
          skills: ["Cercle trigonométrique", "Signes", "Angles associés", "Tangente"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Simplifier, pour tout réel $x$, l'expression
$$B(x) = \cos(\pi - x) + \sin\left(\dfrac{3\pi}{2} + x\right).$$
Donner l'expression obtenue en fonction de $x$ (on écrira cos(x) et sin(x) pour les fonctions trigonométriques).`,
          answer: { type: "expression", expected: "-2*cos(x)", variable: "x" },
          points: 2,
          solution: r`Transformons chacun des deux termes.
- $M(\pi - x)$ et $M(x)$ sont symétriques par rapport à l'axe des ordonnées : leurs abscisses sont opposées, donc
$$\cos(\pi - x) = -\cos x.$$
- Pour le second terme, on peut écrire
$$\sin\left(\dfrac{3\pi}{2} + x\right) = \sin\left(\pi + \left(\dfrac{\pi}{2} + x\right)\right) = -\sin\left(\dfrac{\pi}{2} + x\right).$$
Or $\sin\left(\dfrac{\pi}{2} + x\right) = \cos x$ (ou directement, la rotation de $\dfrac{3\pi}{2}$ transforme $M(x)$ en un point d'ordonnée $-\cos x$). Ainsi
$$\sin\left(\dfrac{3\pi}{2} + x\right) = -\cos x.$$
On peut aussi utiliser la formule d'addition :
$$\sin\left(\dfrac{3\pi}{2} + x\right) = \sin\dfrac{3\pi}{2}\cos x + \cos\dfrac{3\pi}{2}\sin x = (-1)\cos x + 0 \times \sin x = -\cos x.$$

En additionnant :
$$B(x) = -\cos x + (-\cos x) = -2\cos x.$$
L'expression demandée est donc $B(x) = -2\cos x$, que l'on saisit sous la forme $-2*\cos(x)$.`,
          skills: ["Angles associés", "Simplification", "Cosinus"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquation",
      statement: r`Dans cet exercice, on résout des équations et une inéquation trigonométriques. On rappelle que, pour tout réel $x$ et tout entier relatif $k$ :
$$\cos x = \cos\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = -\alpha + 2k\pi,$$
$$\sin x = \sin\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = \pi - \alpha + 2k\pi.$$
On pourra s'aider du cercle trigonométrique pour déterminer les solutions appartenant à l'intervalle demandé.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $2\sin x - 1 = 0$, puis donner la somme des solutions en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: Math.PI },
          points: 1.5,
          solution: r`L'équation s'écrit
$$2\sin x - 1 = 0 \iff 2\sin x = 1 \iff \sin x = \dfrac{1}{2}.$$
Or $\sin\left(\dfrac{\pi}{6}\right) = \dfrac{1}{2}$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \dfrac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \pi - \dfrac{\pi}{6} + 2k\pi = \dfrac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Dans $[0\,;\,2\pi[$, seules conviennent les valeurs obtenues pour $k = 0$ :
$$x = \dfrac{\pi}{6} \quad \text{et} \quad x = \dfrac{5\pi}{6}.$$
En effet, pour $k = 1$, on obtient $\dfrac{13\pi}{6}$ et $\dfrac{17\pi}{6}$, tous deux supérieurs à $2\pi$, et pour $k = -1$ des valeurs négatives.

La somme des solutions vaut
$$\dfrac{\pi}{6} + \dfrac{5\pi}{6} = \dfrac{6\pi}{6} = \pi.$$
La valeur demandée est donc $\pi$.`,
          skills: ["Équation sin x = a", "Sélection des solutions", "Somme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos x = -\dfrac{1}{2}$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left\{\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right\}$`,
            r`$\left\{\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right\}$`,
            r`$\left\{-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$`,
            r`$\left\{\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On sait que $\cos\left(\dfrac{\pi}{3}\right) = \dfrac{1}{2}$, donc $\cos\left(\pi - \dfrac{\pi}{3}\right) = -\cos\dfrac{\pi}{3} = -\dfrac{1}{2}$, c'est-à-dire $\cos\left(\dfrac{2\pi}{3}\right) = -\dfrac{1}{2}$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \dfrac{2\pi}{3} + 2k\pi \quad \text{ou} \quad x = -\dfrac{2\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Dans $[0\,;\,2\pi[$ :
- la première famille donne $x = \dfrac{2\pi}{3}$ pour $k = 0$ ;
- la seconde famille donne $x = -\dfrac{2\pi}{3} + 2\pi = \dfrac{4\pi}{3}$ pour $k = 1$.
Les autres valeurs de $k$ donnent des réels hors de $[0\,;\,2\pi[$.

L'ensemble des solutions est donc $\left\{\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right\}$ : la première proposition est vraie.

Les autres propositions sont fausses : $\left\{\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right\}$ est l'ensemble des solutions de $\cos x = \dfrac{1}{2}$ ; la troisième contient une solution négative et oublie $\dfrac{4\pi}{3}$ ; $\left\{\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\right\}$ est l'ensemble des solutions de $\cos x = -\dfrac{\sqrt{3}}{2}$.`,
          skills: ["Équation cos x = a", "Angles associés", "Intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est l'ensemble des solutions de l'inéquation $\sin x \leqslant \dfrac{1}{2}$ dans l'intervalle $[0\,;\,\pi]$ ?`,
          options: [
            r`$\left[0\,;\,\dfrac{\pi}{6}\right] \cup \left[\dfrac{5\pi}{6}\,;\,\pi\right]$`,
            r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`,
            r`$\left[0\,;\,\dfrac{\pi}{6}\right[$`,
            r`$\left[\dfrac{5\pi}{6}\,;\,\pi\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Sur $[0\,;\,\pi]$, le sinus est l'ordonnée du point $M(x)$ du demi-cercle supérieur. L'équation $\sin x = \dfrac{1}{2}$ admet dans $[0\,;\,\pi]$ les deux solutions $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$.

Pour $x$ compris entre $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, le point du cercle est au-dessus (ou sur) la droite horizontale d'ordonnée $\dfrac{1}{2}$, donc $\sin x \geqslant \dfrac{1}{2}$. En revanche, pour $x \in \left[0\,;\,\dfrac{\pi}{6}\right]$ ou $x \in \left[\dfrac{5\pi}{6}\,;\,\pi\right]$, on a $\sin x \leqslant \dfrac{1}{2}$. Les bornes $0$ et $\pi$ donnent $\sin 0 = \sin\pi = 0 \leqslant \dfrac{1}{2}$, et les bornes $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$ donnent l'égalité $\sin x = \dfrac{1}{2}$ ; elles sont donc incluses.

Ainsi,
$$S = \left[0\,;\,\dfrac{\pi}{6}\right] \cup \left[\dfrac{5\pi}{6}\,;\,\pi\right].$$
La première proposition est vraie. La deuxième correspond à l'inéquation opposée $\sin x \geqslant \dfrac{1}{2}$ ; les troisième et quatrième oublient une partie des solutions (par exemple $x = 0$ pour la quatrième, $x = \pi$ pour la troisième).`,
          skills: ["Inéquation trigonométrique", "Sinus", "Cercle trigonométrique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de solutions l'équation $\sin x = \dfrac{1}{2}$ admet-elle dans l'intervalle $[-2\pi\,;\,2\pi]$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Les solutions de $\sin x = \dfrac{1}{2}$ dans $\mathbb{R}$ sont
$$x = \dfrac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \dfrac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Comptons celles qui appartiennent à $[-2\pi\,;\,2\pi]$.

Première famille :
- pour $k = -1$ : $x = \dfrac{\pi}{6} - 2\pi = -\dfrac{11\pi}{6}$ ; comme $-2\pi = -\dfrac{12\pi}{6}$, on a bien $-2\pi \leqslant -\dfrac{11\pi}{6} \leqslant 2\pi$ ;
- pour $k = 0$ : $x = \dfrac{\pi}{6}$, qui convient ;
- pour $k = 1$ : $x = \dfrac{13\pi}{6} > \dfrac{12\pi}{6} = 2\pi$, hors intervalle.

Seconde famille :
- pour $k = -1$ : $x = \dfrac{5\pi}{6} - 2\pi = -\dfrac{7\pi}{6}$, qui appartient bien à $[-2\pi\,;\,2\pi]$ ;
- pour $k = 0$ : $x = \dfrac{5\pi}{6}$, qui convient ;
- pour $k = 1$ : $x = \dfrac{17\pi}{6} > 2\pi$, hors intervalle.

Les solutions dans $[-2\pi\,;\,2\pi]$ sont donc $-\dfrac{11\pi}{6}$, $-\dfrac{7\pi}{6}$, $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$ : il y en a exactement $4$. La valeur demandée est $4$.`,
          skills: ["Équation trigonométrique", "Périodicité", "Comptage", "Intervalle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Triangle quelconque et formule d'Al-Kashi",
      statement: r`Soit $ABC$ un triangle tel que $AB = 5$ cm, $AC = 6$ cm et $\widehat{BAC} = 60^\circ$. On rappelle la formule d'Al-Kashi :
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\left(\widehat{BAC}\right),$$
et l'expression de l'aire d'un triangle :
$$\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right).$$
On rappelle également que si un triangle est rectangle, le carré de la longueur de son hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`À l'aide de la formule d'Al-Kashi, calculer $BC^2$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 31, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons la formule d'Al-Kashi avec $AB = 5$ cm, $AC = 6$ cm et $\widehat{BAC} = 60^\circ$. On sait que $\cos 60^\circ = \dfrac{1}{2}$. Ainsi,
$$BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos 60^\circ.$$
En remplaçant :
$$BC^2 = 5^2 + 6^2 - 2 \times 5 \times 6 \times \dfrac{1}{2} = 25 + 36 - 30 = 31.$$
On peut contrôler la cohérence : $BC = \sqrt{31} \approx 5{,}57$ cm. Le côté $BC$ est bien compris entre $|AC - AB| = 1$ cm et $AC + AB = 11$ cm (inégalité triangulaire). La valeur exacte demandée est $BC^2 = 31$.`,
          skills: ["Formule d'Al-Kashi", "Cosinus", "Calcul exact"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire $\mathcal{A}$ du triangle $ABC$ en cm$^2$. Donner sa valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: (15 * Math.sqrt(3)) / 2 },
          points: 1.5,
          solution: r`On utilise l'expression de l'aire rappelée dans l'énoncé :
$$\mathcal{A} = \dfrac{1}{2}\,AB \times AC \times \sin\left(\widehat{BAC}\right).$$
Or $\sin 60^\circ = \dfrac{\sqrt{3}}{2}$. En remplaçant $AB = 5$ et $AC = 6$ :
$$\mathcal{A} = \dfrac{1}{2} \times 5 \times 6 \times \dfrac{\sqrt{3}}{2} = \dfrac{30\sqrt{3}}{4} = \dfrac{15\sqrt{3}}{2}\ \text{cm}^2.$$
On peut vérifier que $\mathcal{A} \approx 12{,}99$ cm$^2$, ce qui est plausible pour un triangle dont les côtés mesurent $5$ cm, $6$ cm et environ $5{,}57$ cm. La valeur exacte demandée est $\dfrac{15\sqrt{3}}{2}$ cm$^2$.`,
          skills: ["Aire d'un triangle", "Sinus", "Valeurs remarquables"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant la valeur de $BC^2$ obtenue à la question 1, le triangle $ABC$ est-il rectangle ? Si oui, en quel sommet ?`,
          options: [
            r`Oui, il est rectangle en $A$.`,
            r`Oui, il est rectangle en $B$.`,
            r`Oui, il est rectangle en $C$.`,
            r`Non, le triangle $ABC$ n'est pas rectangle.`,
          ],
          answer: { type: "qcm", correct: [3] },
          points: 1.5,
          solution: r`On connaît les carrés des longueurs des trois côtés :
$$AB^2 = 25, \qquad AC^2 = 36, \qquad BC^2 = 31.$$
Pour que le triangle soit rectangle, il faudrait que le carré du plus grand côté soit égal à la somme des carrés des deux autres côtés (réciproque du théorème de Pythagore). Le plus grand côté est $[AC]$ (car $AC = 6$ et $BC = \sqrt{31} \approx 5{,}57 < 6$), donc le triangle ne pourrait être rectangle qu'en $B$. Or
$$AB^2 + BC^2 = 25 + 31 = 56 \neq 36 = AC^2.$$
De plus, aucune des autres égalités n'est vérifiée : $AB^2 + AC^2 = 61 \neq 31 = BC^2$ et $AC^2 + BC^2 = 67 \neq 25 = AB^2$. Le triangle n'est donc pas rectangle.

La bonne réponse est la quatrième proposition : le triangle $ABC$ n'est pas rectangle. On peut aussi le voir par les angles : l'angle $\widehat{BAC} = 60^\circ$ n'est pas droit, et l'inégalité $AC^2 < AB^2 + BC^2$ montre que l'angle en $B$ est aigu.`,
          skills: ["Réciproque de Pythagore", "Formule d'Al-Kashi", "Nature d'un triangle"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — La fonction f(x) = 2cos²x − 1",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = 2\cos^2 x - 1.$$
On rappelle les formules de duplication :
$$\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \qquad \sin(2x) = 2\sin x \cos x,$$
et l'identité fondamentale $\cos^2 x + \sin^2 x = 1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les expressions suivantes, laquelle est égale à $f(x)$ pour tout réel $x$ ?`,
          options: [
            r`$\cos(2x)$`,
            r`$\sin(2x)$`,
            r`$-\cos(2x)$`,
            r`$2\sin^2 x - 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La formule de duplication du cosinus donne directement
$$\cos(2x) = 2\cos^2 x - 1 = f(x).$$
La première proposition est donc vraie.

Vérifions les autres en prenant $x = 0$ : on a $f(0) = 2\cos^2 0 - 1 = 2 \times 1 - 1 = 1$.
- $\sin(2 \times 0) = \sin 0 = 0 \neq 1$ : la deuxième proposition est fausse.
- $-\cos(2 \times 0) = -\cos 0 = -1 \neq 1$ : la troisième proposition est fausse.
- $2\sin^2 0 - 1 = 0 - 1 = -1 \neq 1$ : la quatrième proposition est fausse. On peut remarquer plus généralement que $2\sin^2 x - 1 = -(1 - 2\sin^2 x) = -\cos(2x)$.

La bonne réponse est donc $\cos(2x)$.`,
          skills: ["Formules de duplication", "Cosinus", "Équivalence d'expressions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la période fondamentale de la fonction $f$, c'est-à-dire sa plus petite période strictement positive. Donner sa valeur en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: Math.PI },
          points: 1.5,
          solution: r`D'après la question précédente, $f(x) = \cos(2x)$ pour tout réel $x$. Pour tout réel $x$,
$$f(x + \pi) = \cos\left(2(x+\pi)\right) = \cos(2x + 2\pi) = \cos(2x) = f(x),$$
car la fonction cosinus est $2\pi$-périodique. Le nombre $\pi$ est donc une période de $f$.

Montrons que c'est la plus petite période strictement positive. Supposons que $T > 0$ soit une période de $f$. Alors, pour tout réel $x$, $f(x + T) = f(x)$. En particulier pour $x = 0$ :
$$f(T) = f(0) = 1, \quad \text{donc} \quad 2\cos^2 T - 1 = 1,$$
d'où $\cos^2 T = 1$, c'est-à-dire $\cos T = 1$ ou $\cos T = -1$. Ainsi $T$ est un multiple de $\pi$ : $T = k\pi$ avec $k \in \mathbb{N}^*$, et donc $T \geqslant \pi$. La plus petite période strictement positive est bien $\pi$.

La période fondamentale de $f$ est donc $\pi$.`,
          skills: ["Périodicité", "Formules de duplication", "Cosinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant l'écriture $f(x) = \cos(2x)$, calculer $f\left(\dfrac{\pi}{12}\right)$. Donner sa valeur exacte (le symbole sqrt est accepté dans la saisie).`,
          answer: { type: "numeric", value: Math.sqrt(3) / 2 },
          points: 1.5,
          solution: r`En utilisant l'égalité $f(x) = \cos(2x)$ établie à la question 1 :
$$f\left(\dfrac{\pi}{12}\right) = \cos\left(2 \times \dfrac{\pi}{12}\right) = \cos\left(\dfrac{\pi}{6}\right).$$
Or $\cos\left(\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}}{2}$. Ainsi,
$$f\left(\dfrac{\pi}{12}\right) = \dfrac{\sqrt{3}}{2}.$$
On peut contrôler la cohérence : $\dfrac{\pi}{12}$ est compris entre $0$ et $\dfrac{\pi}{6}$, et sur cet intervalle le cosinus est décroissant, donc $f\left(\dfrac{\pi}{12}\right) = \cos\dfrac{\pi}{6} < \cos 0 = 1$, ce qui est bien le cas puisque $\dfrac{\sqrt{3}}{2} \approx 0{,}866 < 1$. La valeur exacte demandée est $\dfrac{\sqrt{3}}{2}$.`,
          skills: ["Formules de duplication", "Valeurs remarquables", "Calcul d'image"],
        },
      ],
    },
  ],
};

export default exam;
