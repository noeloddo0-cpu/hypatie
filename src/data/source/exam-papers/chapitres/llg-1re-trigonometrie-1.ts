import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Trigonométrie n°1.
 * 1. Radians, valeurs remarquables et angles associés ;
 * 2. Longueur d'arc, aire d'un secteur et triangle rectangle ;
 * 3. Équations trigonométriques cos x = 1/2, sin x = -sqrt(3)/2 et comptage de solutions.
 */
const exam: Exam = {
  id: "llg-1re-trigonometrie-1",
  levelId: "premiere",
  chapterId: "1re-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Trigonométrie (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : conversion degrés-radians, valeurs remarquables et angles associés, longueur d'arc, aire d'un secteur et triangle rectangle, résolution de cos x = a et sin x = a avec comptage de solutions. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Trigonométrie", "Cercle trigonométrique", "Équations trigonométriques"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Radians, valeurs remarquables et angles associés",
      statement: r`On munit le plan d'un repère orthonormé direct $(O\,;\,\vec{i}\,;\,\vec{j})$ et l'on note $\mathcal{C}$ le cercle trigonométrique de centre $O$ et de rayon $1$. Pour tout réel $x$, $M(x)$ est le point de $\mathcal{C}$ associé à $x$, de coordonnées $(\cos x\,;\,\sin x)$. On rappelle que $\pi$ radians correspondent à $180^\circ$ et que $\cos^2 x + \sin^2 x = 1$ pour tout réel $x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Convertir la mesure de l'angle de $150^\circ$ en radians. Donner la valeur exacte (le symbole pi est accepté dans la saisie).`,
          answer: { type: "numeric", value: (5 * Math.PI) / 6 },
          points: 1.5,
          solution: r`La mesure en radians s'obtient par proportionnalité : $180^\circ$ correspondent à $\pi$ radians, donc un angle de $\theta$ degrés correspond à $\theta \times \dfrac{\pi}{180}$ radians. Pour $\theta = 150$ :
$$150 \times \dfrac{\pi}{180} = \dfrac{150\pi}{180} = \dfrac{5\pi}{6}.$$
On peut simplifier en divisant numérateur et dénominateur par $30$. L'angle de $150^\circ$ correspond donc à $\dfrac{5\pi}{6}$ radians (soit environ $2{,}618$ rad). On vérifie que $\dfrac{5\pi}{6}$ est bien compris entre $\dfrac{\pi}{2}$ et $\pi$ : le point $M\left(\dfrac{5\pi}{6}\right)$ est dans le deuxième quadrant, avec $\cos\dfrac{5\pi}{6} = -\dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{5\pi}{6} = \dfrac{1}{2}$. La valeur demandée est $\dfrac{5\pi}{6}$.`,
          skills: ["Radians", "Conversion degrés-radians"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`La valeur exacte de $\cos\left(\dfrac{4\pi}{3}\right)$ est :`,
          options: [
            r`$-\dfrac{1}{2}$`,
            r`$\dfrac{1}{2}$`,
            r`$-\dfrac{\sqrt{3}}{2}$`,
            r`$\dfrac{\sqrt{3}}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On écrit $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$. Le point $M\left(\dfrac{4\pi}{3}\right)$ est donc le point diamétralement opposé à $M\left(\dfrac{\pi}{3}\right)$ : il se trouve dans le troisième quadrant, où le cosinus et le sinus sont négatifs. On utilise l'angle associé :
$$\cos\left(\pi + \dfrac{\pi}{3}\right) = -\cos\left(\dfrac{\pi}{3}\right) = -\dfrac{1}{2}.$$
Ainsi $\cos\left(\dfrac{4\pi}{3}\right) = -\dfrac{1}{2}$. On peut aussi vérifier que $\sin\left(\dfrac{4\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}$ et que
$$\left(-\dfrac{1}{2}\right)^2 + \left(-\dfrac{\sqrt{3}}{2}\right)^2 = \dfrac{1}{4} + \dfrac{3}{4} = 1.$$
La bonne réponse est la première proposition, $-\dfrac{1}{2}$.`,
          skills: ["Angles associés", "Valeurs remarquables", "Cercle trigonométrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de
$$A = \sin\left(\dfrac{7\pi}{6}\right) + \cos\left(\dfrac{11\pi}{6}\right).$$`,
          answer: { type: "numeric", value: (Math.sqrt(3) - 1) / 2 },
          points: 1.5,
          solution: r`Écrivons chaque angle à l'aide d'un angle associé du premier quadrant.
- $\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$, donc
$$\sin\left(\dfrac{7\pi}{6}\right) = -\sin\left(\dfrac{\pi}{6}\right) = -\dfrac{1}{2}.$$
Le point est dans le troisième quadrant, où le sinus est négatif, ce qui confirme le signe.
- $\dfrac{11\pi}{6} = 2\pi - \dfrac{\pi}{6}$, donc
$$\cos\left(\dfrac{11\pi}{6}\right) = \cos\left(\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}}{2}.$$
Le point est dans le quatrième quadrant, où le cosinus est positif.

En additionnant :
$$A = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{3} - 1}{2}.$$
La valeur exacte demandée est $\dfrac{\sqrt{3} - 1}{2}$ (soit environ $0{,}366$).`,
          skills: ["Angles associés", "Valeurs remarquables", "Signes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, quelles égalités parmi les suivantes sont vraies ?`,
          options: [
            r`$\cos(\pi - x) = -\cos x$`,
            r`$\sin(\pi + x) = \sin x$`,
            r`$\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$`,
            r`$\sin(-x) = \sin x$`,
            r`$\cos(x + 2\pi) = \cos x$`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Analysons chaque égalité à l'aide des symétries du cercle trigonométrique.
- $M(\pi - x)$ et $M(x)$ sont symétriques par rapport à l'axe des ordonnées : leurs abscisses sont opposées et leurs ordonnées égales, donc $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$. La première égalité est vraie.
- $M(\pi + x)$ est le point diamétralement opposé à $M(x)$ : $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$. La deuxième égalité est donc fausse (c'est $\sin(\pi - x)$ qui vaut $\sin x$, pas $\sin(\pi + x)$).
- $M\left(\dfrac{\pi}{2} - x\right)$ et $M(x)$ sont symétriques par rapport à la droite d'équation $y = x$ : $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$. La troisième égalité est vraie.
- La fonction sinus est impaire : $\sin(-x) = -\sin x$, donc la quatrième égalité est fausse (sauf pour les $x$ tels que $\sin x = 0$).
- Ajouter $2\pi$ revient à faire un tour complet du cercle : $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$. La cinquième égalité est vraie.

Les égalités vraies sont donc la première, la troisième et la cinquième.`,
          skills: ["Angles associés", "Parité", "Périodicité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Arc, secteur et triangle rectangle",
      statement: r`La première partie étudie un secteur angulaire de rayon $r = 6$ cm et d'angle au centre $120^\circ$. Dans la seconde partie, $ABC$ est un triangle rectangle en $A$ tel que $BC = 10$ cm et $\widehat{ABC} = \dfrac{\pi}{6}$. On rappelle que la longueur d'un arc de rayon $r$ et d'angle $\theta$ radians vaut $L = r\theta$, que l'aire d'un secteur est $\mathcal{A} = \dfrac{1}{2}r^2\theta$, et que dans un triangle rectangle $ABC$ en $A$, $\sin\widehat{ABC} = \dfrac{AC}{BC}$ et $\cos\widehat{ABC} = \dfrac{AB}{BC}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer la mesure de l'angle de $120^\circ$ en radians, puis calculer la longueur $L$ de l'arc intercepté par ce secteur sur un cercle de rayon $6$ cm. Donner la valeur exacte de $L$ en cm.`,
          answer: { type: "numeric", value: 4 * Math.PI },
          points: 1.5,
          solution: r`Conversion de l'angle en radians :
$$120^\circ = 120 \times \dfrac{\pi}{180}\ \text{rad} = \dfrac{2\pi}{3}\ \text{rad}.$$
La longueur de l'arc de rayon $r = 6$ cm et d'angle au centre $\theta = \dfrac{2\pi}{3}$ radians est
$$L = r\theta = 6 \times \dfrac{2\pi}{3} = 4\pi\ \text{cm}.$$
On peut contrôler la cohérence : l'angle $120^\circ$ représente le tiers d'un tour complet ($360^\circ$), donc l'arc mesure le tiers du périmètre du cercle, soit $\dfrac{1}{3} \times 2\pi \times 6 = 4\pi$ cm. La valeur exacte demandée est $L = 4\pi$ cm (soit environ $12{,}57$ cm).`,
          skills: ["Conversion degrés-radians", "Longueur d'arc"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire $\mathcal{A}$ du secteur angulaire de rayon $6$ cm et d'angle au centre $120^\circ$. Donner sa valeur exacte en cm$^2$.`,
          answer: { type: "numeric", value: 12 * Math.PI },
          points: 1.5,
          solution: r`L'angle au centre vaut $\theta = \dfrac{2\pi}{3}$ radians et le rayon vaut $r = 6$ cm. L'aire du secteur est
$$\mathcal{A} = \dfrac{1}{2}\,r^2\,\theta = \dfrac{1}{2} \times 6^2 \times \dfrac{2\pi}{3} = \dfrac{1}{2} \times 36 \times \dfrac{2\pi}{3} = 12\pi\ \text{cm}^2.$$
On peut retrouver ce résultat par proportionnalité : le secteur représente le tiers du disque de rayon $6$ cm, dont l'aire vaut $\pi r^2 = 36\pi$ cm$^2$, d'où $\dfrac{1}{3} \times 36\pi = 12\pi$ cm$^2$. On vérifie aussi la formule $\mathcal{A} = \dfrac{1}{2}rL$ : $\dfrac{1}{2} \times 6 \times 4\pi = 12\pi$ cm$^2$. La valeur exacte demandée est $\mathcal{A} = 12\pi$ cm$^2$ (soit environ $37{,}70$ cm$^2$).`,
          skills: ["Aire d'un secteur", "Radians"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Dans le triangle $ABC$ rectangle en $A$, avec $BC = 10$ cm et $\widehat{ABC} = \dfrac{\pi}{6}$, calculer $AC$ en cm.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Dans le triangle $ABC$ rectangle en $A$, le côté $[AC]$ est le côté opposé à l'angle $\widehat{ABC}$ et $[BC]$ est l'hypoténuse. Par définition du sinus :
$$\sin\left(\widehat{ABC}\right) = \dfrac{AC}{BC}.$$
Ainsi,
$$AC = BC \times \sin\left(\dfrac{\pi}{6}\right) = 10 \times \dfrac{1}{2} = 5\ \text{cm}.$$
On vérifie la cohérence : dans un triangle rectangle, le côté opposé à l'angle de $30^\circ$ mesure la moitié de l'hypoténuse. La longueur demandée est $AC = 5$ cm.`,
          skills: ["Triangle rectangle", "Sinus", "Longueur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Dans ce même triangle $ABC$ rectangle en $A$ avec $BC = 10$ cm et $\widehat{ABC} = \dfrac{\pi}{6}$, quelles affirmations sont vraies ?`,
          options: [
            r`$AB = 5\sqrt{3}$ cm`,
            r`$AC = 5\sqrt{3}$ cm`,
            r`L'aire du triangle $ABC$ est $\dfrac{25\sqrt{3}}{2}$ cm$^2$`,
            r`$\tan\left(\widehat{ABC}\right) = \sqrt{3}$`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`Calculons d'abord les longueurs des deux côtés de l'angle droit.
- Le côté $[AB]$ est adjacent à l'angle $\widehat{ABC} = \dfrac{\pi}{6}$, donc
$$AB = BC \times \cos\left(\dfrac{\pi}{6}\right) = 10 \times \dfrac{\sqrt{3}}{2} = 5\sqrt{3}\ \text{cm}.$$
La première affirmation est vraie.
- On a déjà trouvé $AC = BC \times \sin\left(\dfrac{\pi}{6}\right) = 5$ cm. Donc $AC \neq 5\sqrt{3}$ cm : la deuxième affirmation est fausse.
- L'aire du triangle rectangle $ABC$ vaut
$$\dfrac{AB \times AC}{2} = \dfrac{5\sqrt{3} \times 5}{2} = \dfrac{25\sqrt{3}}{2}\ \text{cm}^2.$$
La troisième affirmation est vraie.
- Enfin $\tan\left(\widehat{ABC}\right) = \tan\left(\dfrac{\pi}{6}\right) = \dfrac{\sin(\pi/6)}{\cos(\pi/6)} = \dfrac{1/2}{\sqrt{3}/2} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$, et non $\sqrt{3}$ (qui est la valeur de $\tan(\pi/3)$). La quatrième affirmation est fausse.

Les affirmations vraies sont la première et la troisième. On contrôle par le théorème de Pythagore : $AB^2 + AC^2 = 75 + 25 = 100 = BC^2$.`,
          skills: ["Cosinus", "Aire", "Tangente", "Pythagore"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équations trigonométriques",
      statement: r`Dans cet exercice, on résout des équations trigonométriques dans des intervalles donnés. On rappelle que, pour tout réel $x$ et tout entier relatif $k$ :
$$\cos x = \cos\alpha \iff x = \alpha + 2k\pi \text{ ou } x = -\alpha + 2k\pi,$$
$$\sin x = \sin\alpha \iff x = \alpha + 2k\pi \text{ ou } x = \pi - \alpha + 2k\pi.$$
On pourra s'aider du cercle trigonométrique pour sélectionner les solutions appartenant à l'intervalle demandé.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos x = \dfrac{1}{2}$, puis donner la somme des solutions (en radians).`,
          answer: { type: "numeric", value: 2 * Math.PI },
          points: 2.5,
          solution: r`On sait que $\cos\left(\dfrac{\pi}{3}\right) = \dfrac{1}{2}$. Les solutions dans $\mathbb{R}$ sont donc
$$x = \dfrac{\pi}{3} + 2k\pi \quad \text{ou} \quad x = -\dfrac{\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Sélectionnons celles qui appartiennent à $[0\,;\,2\pi[$ :
- pour la première famille : $x = \dfrac{\pi}{3}$ (pour $k = 0$) ; les valeurs $k = 1$ et $k = -1$ donnent $\dfrac{7\pi}{3}$ et $-\dfrac{5\pi}{3}$, hors de l'intervalle ;
- pour la seconde famille : $x = -\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$ (pour $k = 1$) ; pour $k = 0$ on obtient $-\dfrac{\pi}{3}$, hors de l'intervalle, et pour $k = 2$, $\dfrac{11\pi}{3}$ est trop grand.

L'ensemble des solutions dans $[0\,;\,2\pi[$ est donc $S = \left\{\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right\}$. Leur somme vaut
$$\dfrac{\pi}{3} + \dfrac{5\pi}{3} = \dfrac{6\pi}{3} = 2\pi.$$
La somme demandée est $2\pi$.`,
          skills: ["Équation cos x = a", "Cercle trigonométrique", "Sélection des solutions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est l'ensemble des solutions de l'équation $\sin x = -\dfrac{\sqrt{3}}{2}$ dans l'intervalle $]-\pi\,;\,\pi]$ ?`,
          options: [
            r`$\left\{-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right\}$`,
            r`$\left\{-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right\}$`,
            r`$\left\{-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right\}$`,
            r`$\left\{\dfrac{4\pi}{3}\,;\,\dfrac{5\pi}{3}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`On sait que $\sin\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$, donc $\sin\left(-\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}$ (la fonction sinus est impaire). Les solutions dans $\mathbb{R}$ de $\sin x = -\dfrac{\sqrt{3}}{2}$ sont donc
$$x = -\dfrac{\pi}{3} + 2k\pi \quad \text{ou} \quad x = \pi - \left(-\dfrac{\pi}{3}\right) + 2k\pi = \dfrac{4\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Sélectionnons les solutions dans $]-\pi\,;\,\pi]$ :
- première famille : $x = -\dfrac{\pi}{3}$ convient (pour $k = 0$) ; pour $k = 1$, $x = \dfrac{5\pi}{3} > \pi$, hors intervalle ; pour $k = -1$, $x = -\dfrac{7\pi}{3} < -\pi$ ;
- seconde famille : $x = \dfrac{4\pi}{3} - 2\pi = -\dfrac{2\pi}{3}$ convient (pour $k = -1$) ; pour $k = 0$, $\dfrac{4\pi}{3} > \pi$.

L'ensemble des solutions est donc $S = \left\{-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right\}$ : la première proposition est vraie.

Les autres sont fausses : $\left\{-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right\}$ contient $\dfrac{\pi}{3}$ dont le sinus vaut $+\dfrac{\sqrt{3}}{2}$ ; $\left\{-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right\}$ sont les solutions de $\sin x = -\dfrac{1}{2}$ ; $\left\{\dfrac{4\pi}{3}\,;\,\dfrac{5\pi}{3}\right\}$ sont deux solutions réelles mais aucune n'appartient à $]-\pi\,;\,\pi]$.`,
          skills: ["Équation sin x = a", "Angles associés", "Intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien de solutions l'équation $\sin x = \dfrac{1}{2}$ admet-elle dans l'intervalle $[0\,;\,4\pi]$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2.5,
          solution: r`Les solutions de $\sin x = \dfrac{1}{2}$ dans $\mathbb{R}$ sont
$$x = \dfrac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \dfrac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
Comptons celles qui appartiennent à $[0\,;\,4\pi]$, intervalle de longueur $4\pi$, soit deux périodes de $2\pi$.
- Dans $[0\,;\,2\pi]$ : première famille $k = 0$ donne $\dfrac{\pi}{6}$ ; seconde famille $k = 0$ donne $\dfrac{5\pi}{6}$.
- Dans $[2\pi\,;\,4\pi]$ : première famille $k = 1$ donne $\dfrac{\pi}{6} + 2\pi = \dfrac{13\pi}{6}$ ; seconde famille $k = 1$ donne $\dfrac{5\pi}{6} + 2\pi = \dfrac{17\pi}{6}$.
Les valeurs $k = 2$ donnent $\dfrac{25\pi}{6} > 4\pi$ et $\dfrac{29\pi}{6} > 4\pi$, et $k = -1$ donne des valeurs négatives.

Il y a donc exactement $2 \times 2 = 4$ solutions dans $[0\,;\,4\pi]$ : $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{13\pi}{6}$ et $\dfrac{17\pi}{6}$. La valeur demandée est $4$.`,
          skills: ["Équation trigonométrique", "Périodicité", "Comptage"],
        },
      ],
    },
  ],
};

export default exam;
