import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Trigonométrie n°2.
 * 1. Angles associés, valeurs remarquables et simplification ;
 * 2. Équations et inéquation trigonométriques, comptage de solutions ;
 * 3. Secteur circulaire (périmètre, aire) et triangle rectangle.
 */
const exam: Exam = {
  id: "llg-1re-trigonometrie-2",
  levelId: "premiere",
  chapterId: "1re-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Trigonométrie (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : angles associés et simplifications, équations et inéquation trigonométriques avec comptage de solutions, périmètre et aire d'un secteur circulaire, triangle rectangle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Trigonométrie", "Angles associés", "Équations trigonométriques"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Angles associés et simplifications",
      statement: r`Dans tout l'exercice, $x$ désigne un réel. On rappelle les valeurs remarquables $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, $\cos\dfrac{\pi}{6}=\dfrac{\sqrt{3}}{2}$, $\sin\dfrac{\pi}{4}=\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}$ et $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$, $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$. Les symétries du cercle trigonométrique donnent les relations entre $\sin$ et $\cos$ des angles associés $x$, $-x$, $\pi-x$, $\pi+x$, $\dfrac{\pi}{2}-x$ et $\dfrac{\pi}{2}+x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`La valeur exacte de $\sin\left(\dfrac{5\pi}{6}\right)$ est :`,
          options: [
            r`$-\dfrac{1}{2}$`,
            r`$\dfrac{1}{2}$`,
            r`$-\dfrac{\sqrt{3}}{2}$`,
            r`$\dfrac{\sqrt{3}}{2}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`On remarque que
$$\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}.$$
L'angle associé donne
$$\sin\left(\pi - \dfrac{\pi}{6}\right) = \sin\left(\dfrac{\pi}{6}\right) = \dfrac{1}{2}.$$
Le point $M\left(\dfrac{5\pi}{6}\right)$ se situe dans le deuxième quadrant du cercle trigonométrique : son ordonnée est positive, ce qui est cohérent avec $\dfrac{1}{2} > 0$.

Les autres propositions sont fausses : $-\dfrac{1}{2}$ est par exemple la valeur de $\sin\left(\dfrac{7\pi}{6}\right)$ ou de $\sin\left(\dfrac{11\pi}{6}\right)$ ; $-\dfrac{\sqrt{3}}{2}$ est la valeur de $\sin\left(\dfrac{4\pi}{3}\right)$ ; $\dfrac{\sqrt{3}}{2}$ est la valeur de $\sin\left(\dfrac{\pi}{3}\right)$ ou de $\sin\left(\dfrac{2\pi}{3}\right)$.

La bonne réponse est donc la deuxième proposition, $\dfrac{1}{2}$.`,
          skills: ["Angles associés", "Valeurs remarquables", "Sinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la valeur exacte de
$$C = \sin\left(\dfrac{\pi}{3}\right) + \cos\left(\dfrac{\pi}{6}\right) - \tan\left(\dfrac{\pi}{4}\right).$$
Donner la valeur exacte (le symbole sqrt et le symbole pi sont acceptés dans la saisie).`,
          answer: { type: "numeric", value: Math.sqrt(3) - 1 },
          points: 1.5,
          solution: r`On utilise les valeurs remarquables :
$$\sin\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}, \qquad \cos\left(\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}}{2}, \qquad \tan\left(\dfrac{\pi}{4}\right) = 1.$$
On rappelle que $\tan\dfrac{\pi}{4} = \dfrac{\sin(\pi/4)}{\cos(\pi/4)} = 1$. En remplaçant :
$$C = \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{3}}{2} - 1 = \sqrt{3} - 1.$$
On peut contrôler la cohérence : $\sqrt{3} \approx 1{,}732$, donc $C \approx 0{,}732 > 0$. La valeur exacte demandée est
$$C = \sqrt{3} - 1.$$`,
          skills: ["Valeurs remarquables", "Tangente", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Simplifier, pour tout réel $x$, l'expression
$$B(x) = \sin(\pi - x) - \cos\left(\dfrac{\pi}{2} + x\right).$$
Donner l'expression obtenue en fonction de $x$ (on écrira sin(x) et cos(x) pour les fonctions trigonométriques).`,
          answer: { type: "expression", expected: "2*sin(x)", variable: "x" },
          points: 2,
          solution: r`Transformons chaque terme à l'aide des angles associés.
- $M(\pi - x)$ et $M(x)$ sont symétriques par rapport à l'axe des ordonnées, donc
$$\sin(\pi - x) = \sin x.$$
- $M\left(\dfrac{\pi}{2} + x\right)$ est obtenu à partir de $M(x)$ par une rotation d'angle $\dfrac{\pi}{2}$ : son abscisse vaut $-\sin x$, donc
$$\cos\left(\dfrac{\pi}{2} + x\right) = -\sin x.$$
On peut aussi le voir avec la formule d'addition : $\cos\left(\dfrac{\pi}{2} + x\right) = \cos\dfrac{\pi}{2}\cos x - \sin\dfrac{\pi}{2}\sin x = -\sin x$.

En remplaçant dans $B(x)$ :
$$B(x) = \sin x - \left(-\sin x\right) = \sin x + \sin x = 2\sin x.$$
L'expression demandée est donc $B(x) = 2\sin x$, que l'on saisit sous la forme $2*\sin(x)$.`,
          skills: ["Angles associés", "Simplification", "Sinus"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$ (lorsque les expressions ont un sens), quelles égalités parmi les suivantes sont vraies ?`,
          options: [
            r`$\sin(-x) = -\sin x$`,
            r`$\cos(-x) = -\cos x$`,
            r`$\cos\left(\dfrac{\pi}{2}+x\right) = -\sin x$`,
            r`$\sin(\pi+x) = -\sin x$`,
            r`$\tan(-x) = \tan x$`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Analysons chaque égalité à l'aide du cercle trigonométrique.
- $M(-x)$ et $M(x)$ sont symétriques par rapport à l'axe des abscisses : leurs ordonnées sont opposées, donc $\sin(-x) = -\sin x$. La fonction sinus est impaire : la première égalité est vraie.
- Pour la même symétrie, les abscisses sont égales : $\cos(-x) = \cos x$ (la fonction cosinus est paire). La deuxième égalité est donc fausse.
- $M\left(\dfrac{\pi}{2}+x\right)$ a pour abscisse $-\sin x$, donc $\cos\left(\dfrac{\pi}{2}+x\right) = -\sin x$. La troisième égalité est vraie.
- $M(\pi+x)$ est le point diamétralement opposé à $M(x)$ : son ordonnée est l'opposée de celle de $M(x)$, donc $\sin(\pi+x) = -\sin x$. La quatrième égalité est vraie.
- La fonction tangente est impaire : $\tan(-x) = \dfrac{\sin(-x)}{\cos(-x)} = \dfrac{-\sin x}{\cos x} = -\tan x$, et non $\tan x$. La cinquième égalité est fausse.

Les égalités vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Angles associés", "Parité", "Tangente"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquation trigonométriques",
      statement: r`On résout dans cet exercice des équations et une inéquation trigonométriques. On rappelle que, pour tout réel $x$ et tout entier relatif $k$ :
$$\cos x = \cos\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = -\alpha + 2k\pi,$$
$$\sin x = \sin\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = \pi - \alpha + 2k\pi.$$
Le cercle trigonométrique permet de sélectionner les solutions appartenant à l'intervalle demandé.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\sin x = \dfrac{\sqrt{2}}{2}$, puis donner la plus grande solution en radians (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: (3 * Math.PI) / 4 },
          points: 1.5,
          solution: r`On sait que $\sin\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \dfrac{\pi}{4} + 2k\pi \quad \text{ou} \quad x = \pi - \dfrac{\pi}{4} + 2k\pi = \dfrac{3\pi}{4} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Sélectionnons les solutions dans $[0\,;\,2\pi[$ :
- pour la première famille, $k = 0$ donne $x = \dfrac{\pi}{4}$ ; pour $k = 1$, on obtient $\dfrac{9\pi}{4} > 2\pi$, et pour $k = -1$, une valeur négative ;
- pour la seconde famille, $k = 0$ donne $x = \dfrac{3\pi}{4}$ ; pour $k = 1$, on obtient $\dfrac{11\pi}{4} > 2\pi$, et pour $k = -1$, une valeur négative.

L'ensemble des solutions est donc $S = \left\{\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right\}$. La plus grande solution vaut
$$x = \dfrac{3\pi}{4}.$$
On peut vérifier que $\dfrac{3\pi}{4} \in [0\,;\,2\pi[$ et que $\sin\dfrac{3\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$. La valeur demandée est $\dfrac{3\pi}{4}$.`,
          skills: ["Équation sin x = a", "Sélection des solutions", "Valeurs remarquables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $]-\pi\,;\,\pi]$ l'équation $2\cos x + \sqrt{3} = 0$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left\{-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$`,
            r`$\left\{-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right\}$`,
            r`$\left\{-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$`,
            r`$\left\{\dfrac{5\pi}{6}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'équation s'écrit
$$2\cos x = -\sqrt{3} \iff \cos x = -\dfrac{\sqrt{3}}{2}.$$
Or $\cos\left(\dfrac{5\pi}{6}\right) = -\cos\left(\dfrac{\pi}{6}\right) = -\dfrac{\sqrt{3}}{2}$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \dfrac{5\pi}{6} + 2k\pi \quad \text{ou} \quad x = -\dfrac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Dans l'intervalle $]-\pi\,;\,\pi]$, seules conviennent les valeurs $-\dfrac{5\pi}{6}$ (avec $k = 0$ dans la seconde famille) et $\dfrac{5\pi}{6}$ (avec $k = 0$ dans la première famille). En effet, $-\pi < -\dfrac{5\pi}{6} < \dfrac{5\pi}{6} \leqslant \pi$, et les autres valeurs obtenues en changeant $k$ sortent de l'intervalle.

L'ensemble des solutions est donc $\left\{-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$ : la première proposition est vraie.

Les autres sont fausses : $\left\{-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right\}$ sont les solutions de $\cos x = \dfrac{\sqrt{3}}{2}$ ; $\left\{-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$ sont les solutions de $\cos x = -\dfrac{1}{2}$ ; la quatrième proposition oublie la solution négative $-\dfrac{5\pi}{6}$.`,
          skills: ["Équation cos x = a", "Angles associés", "Intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est l'ensemble des solutions de l'inéquation $\cos x \geqslant \dfrac{1}{2}$ dans l'intervalle $[-\pi\,;\,\pi]$ ?`,
          options: [
            r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`,
            r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`,
            r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right[$`,
            r`$\left[-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Sur le cercle trigonométrique, $\cos x$ est l'abscisse du point $M(x)$. L'inéquation $\cos x \geqslant \dfrac{1}{2}$ correspond aux points du cercle situés à droite (ou sur) la droite verticale d'équation $X = \dfrac{1}{2}$.

Or $\cos\left(\dfrac{\pi}{3}\right) = \dfrac{1}{2}$ et, dans $[-\pi\,;\,\pi]$, les solutions de l'équation $\cos x = \dfrac{1}{2}$ sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$. En parcourant le cercle de $-\pi$ à $\pi$, le cosinus est supérieur ou égal à $\dfrac{1}{2}$ précisément entre ces deux valeurs, bornes comprises. Ainsi
$$S = \left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right].$$
La première proposition est vraie.

Les autres sont fausses : $\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$ est l'ensemble des solutions de $\cos x \leqslant \dfrac{1}{2}$ dans $[0\,;\,2\pi]$ mais ne convient pas ici ; la troisième proposition exclut à tort les bornes $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$ pour lesquelles $\cos x = \dfrac{1}{2}$ ; la quatrième correspond à $\cos x \geqslant -\dfrac{\sqrt{3}}{2}$ et contient des valeurs comme $x = \dfrac{\pi}{2}$ où $\cos x = 0 < \dfrac{1}{2}$.`,
          skills: ["Inéquation trigonométrique", "Cercle trigonométrique", "Cosinus"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de solutions l'équation $\cos(2x) = \dfrac{1}{2}$ admet-elle dans l'intervalle $[0\,;\,2\pi[$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2.5,
          solution: r`Posons $u = 2x$. Lorsque $x$ décrit $[0\,;\,2\pi[$, l'angle $u$ décrit $[0\,;\,4\pi[$. Résolvons donc $\cos u = \dfrac{1}{2}$ dans $[0\,;\,4\pi[$.

On sait que $\cos\left(\dfrac{\pi}{3}\right) = \dfrac{1}{2}$. Les solutions dans $\mathbb{R}$ sont
$$u = \dfrac{\pi}{3} + 2k\pi \quad \text{ou} \quad u = -\dfrac{\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Sélectionnons celles qui appartiennent à $[0\,;\,4\pi[$ :
- pour la première famille : $k = 0$ donne $u = \dfrac{\pi}{3}$ et $k = 1$ donne $u = \dfrac{7\pi}{3}$ (car $\dfrac{\pi}{3} + 2\pi = \dfrac{7\pi}{3} < 4\pi$) ; $k = 2$ donne $\dfrac{13\pi}{3} > 4\pi$ ;
- pour la seconde famille : $k = 1$ donne $u = -\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$ et $k = 2$ donne $u = -\dfrac{\pi}{3} + 4\pi = \dfrac{11\pi}{3} < 4\pi$ ; $k = 0$ donne une valeur négative et $k = 3$ donne $\dfrac{17\pi}{3} > 4\pi$.

L'équation $\cos u = \dfrac{1}{2}$ admet donc quatre solutions dans $[0\,;\,4\pi[$ : $\dfrac{\pi}{3}$, $\dfrac{5\pi}{3}$, $\dfrac{7\pi}{3}$ et $\dfrac{11\pi}{3}$. En divisant par $2$, on obtient quatre solutions pour $x$ :
$$x = \dfrac{\pi}{6},\quad \dfrac{5\pi}{6},\quad \dfrac{7\pi}{6},\quad \dfrac{11\pi}{6}.$$
On peut vérifier que ces quatre valeurs appartiennent à $[0\,;\,2\pi[$ et sont distinctes. L'équation admet donc $4$ solutions.`,
          skills: ["Équation trigonométrique", "Changement de variable", "Périodicité", "Comptage"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Secteur circulaire et triangle rectangle",
      statement: r`La première partie porte sur un secteur angulaire de rayon $8$ cm et d'angle au centre $45^\circ$. On appelle périmètre du secteur la longueur de l'arc augmentée de celle des deux rayons qui le délimitent. La seconde partie porte sur un triangle $ABC$ rectangle en $A$ tel que $BC = 12$ cm et $\widehat{ABC} = 60^\circ$. On rappelle que la longueur d'un arc de rayon $r$ et d'angle $\theta$ radians vaut $L = r\theta$ et que l'aire d'un secteur angulaire vaut $\mathcal{A} = \dfrac{1}{2}r^2\theta$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le périmètre $P$ du secteur angulaire de rayon $8$ cm et d'angle au centre $45^\circ$. Donner sa valeur exacte en cm (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: 16 + 2 * Math.PI },
          points: 2,
          solution: r`Commençons par convertir l'angle en radians :
$$45^\circ = 45 \times \dfrac{\pi}{180} = \dfrac{\pi}{4}\ \text{rad}.$$
La longueur de l'arc correspondant, sur un cercle de rayon $r = 8$ cm, vaut
$$L = r\theta = 8 \times \dfrac{\pi}{4} = 2\pi\ \text{cm}.$$
Le périmètre du secteur est la longueur de cet arc augmentée de celle des deux rayons, chacun de longueur $8$ cm :
$$P = L + 2r = 2\pi + 2 \times 8 = 16 + 2\pi\ \text{cm}.$$
On peut contrôler : $16 + 2\pi \approx 22{,}28$ cm, ce qui est supérieur à $2r = 16$ cm et inférieur à la circonférence complète $2\pi r = 16\pi \approx 50{,}27$ cm. La valeur exacte demandée est $16 + 2\pi$ cm.`,
          skills: ["Conversion degrés-radians", "Longueur d'arc", "Périmètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est l'aire exacte, en cm$^2$, du secteur angulaire de rayon $8$ cm et d'angle au centre $45^\circ$ ?`,
          options: [
            r`$2\pi$ cm$^2$`,
            r`$4\pi$ cm$^2$`,
            r`$8\pi$ cm$^2$`,
            r`$16\pi$ cm$^2$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`L'angle au centre vaut $\theta = \dfrac{\pi}{4}$ radians et le rayon vaut $r = 8$ cm. L'aire du secteur est
$$\mathcal{A} = \dfrac{1}{2}\,r^2\,\theta = \dfrac{1}{2} \times 8^2 \times \dfrac{\pi}{4} = \dfrac{1}{2} \times 64 \times \dfrac{\pi}{4} = 8\pi\ \text{cm}^2.$$
On peut aussi remarquer que l'angle de $45^\circ$ représente $\dfrac{45}{360} = \dfrac{1}{8}$ du tour complet : l'aire du secteur est donc le huitième de l'aire du disque, soit $\dfrac{1}{8} \times \pi \times 8^2 = \dfrac{64\pi}{8} = 8\pi$ cm$^2$.

Les autres propositions correspondent à d'autres fractions du disque : $2\pi$ serait $\dfrac{1}{32}$ du disque, $4\pi$ son seizième et $16\pi$ son quart. La bonne réponse est donc $8\pi$ cm$^2$.`,
          skills: ["Aire d'un secteur", "Radians", "Proportionnalité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Dans le triangle $ABC$ rectangle en $A$ avec $BC = 12$ cm et $\widehat{ABC} = 60^\circ$, quelles affirmations sont vraies ?`,
          options: [
            r`$AB = 6$ cm`,
            r`$AC = 6\sqrt{3}$ cm`,
            r`L'aire du triangle $ABC$ est $36\sqrt{3}$ cm$^2$`,
            r`$\tan\left(\widehat{ABC}\right) = \sqrt{3}$`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Dans le triangle $ABC$ rectangle en $A$, l'hypoténuse est $[BC]$. Le côté $[AB]$ est adjacent à l'angle $\widehat{ABC}$ et le côté $[AC]$ lui est opposé.
- On a $\cos\left(\widehat{ABC}\right) = \dfrac{AB}{BC}$, donc
$$AB = BC \times \cos 60^\circ = 12 \times \dfrac{1}{2} = 6\ \text{cm}.$$
La première affirmation est vraie.
- On a $\sin\left(\widehat{ABC}\right) = \dfrac{AC}{BC}$, donc
$$AC = BC \times \sin 60^\circ = 12 \times \dfrac{\sqrt{3}}{2} = 6\sqrt{3}\ \text{cm}.$$
La deuxième affirmation est vraie.
- L'aire du triangle rectangle vaut
$$\dfrac{AB \times AC}{2} = \dfrac{6 \times 6\sqrt{3}}{2} = 18\sqrt{3}\ \text{cm}^2,$$
et non $36\sqrt{3}$ cm$^2$ (cette valeur est le double de l'aire). La troisième affirmation est fausse.
- Enfin $\tan\left(\widehat{ABC}\right) = \tan 60^\circ = \sqrt{3}$, ce qu'on vérifie aussi par $\dfrac{AC}{AB} = \dfrac{6\sqrt{3}}{6} = \sqrt{3}$. La quatrième affirmation est vraie.

Les affirmations vraies sont la première, la deuxième et la quatrième. On contrôle par le théorème de Pythagore : $AB^2 + AC^2 = 36 + 108 = 144 = 12^2 = BC^2$.`,
          skills: ["Triangle rectangle", "Cosinus", "Sinus", "Aire", "Tangente"],
        },
      ],
    },
  ],
};

export default exam;
