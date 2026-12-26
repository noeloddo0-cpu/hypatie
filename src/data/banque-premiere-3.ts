import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Première spécialité.
 * Chapitres : Trigonométrie et Produit scalaire dans le plan.
 */
export const banquePremiere3: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-trigonometrie": [
    {
      title: "Quadrant d'un angle en radians",
      prompt: r`Dans quel quadrant du cercle trigonométrique se trouve le point associé au réel $\frac{4\pi}{5}$ ?`,
      type: "qcm",
      options: [
        "Premier quadrant",
        "Deuxième quadrant",
        "Troisième quadrant",
        "Quatrième quadrant",
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`Encadre $\frac{4\pi}{5}$ entre $\frac{\pi}{2}$ et $\pi$ : $\frac{\pi}{2} = \frac{5\pi}{10}$ et $\pi = \frac{10\pi}{10}$.`,
      solution: r`On compare $\frac{4\pi}{5} = \frac{8\pi}{10}$ à $\frac{\pi}{2} = \frac{5\pi}{10}$ et à $\pi = \frac{10\pi}{10}$. On a donc
$$\frac{\pi}{2} < \frac{4\pi}{5} < \pi.$$
Le point correspondant est situé dans la partie haute du cercle, à gauche de l'axe des ordonnées : son abscisse (le cosinus) est négative et son ordonnée (le sinus) est positive. Il se trouve donc dans le deuxième quadrant du cercle trigonométrique.`,
      difficulty: 1,
      skills: ["Cercle trigonométrique", "Quadrants"],
    },
    {
      title: "240° en radians",
      prompt: r`À combien de radians correspondent $240^\circ$ ? (Donner la valeur exacte sous la forme d'une fraction de $\pi$, par exemple 2pi/3.)`,
      type: "expression",
      answer: { type: "expression", expected: "4*pi/3", variable: "x" },
      hint: r`$180^\circ = \pi$ rad, donc on multiplie $240$ par $\frac{\pi}{180}$.`,
      solution: r`Un angle de $180^\circ$ correspond à $\pi$ radians, donc
$$240^\circ = 240 \times \frac{\pi}{180} \text{ rad}.$$
On simplifie la fraction en divisant le numérateur et le dénominateur par $60$ : $\frac{240}{180} = \frac{4}{3}$. Ainsi
$$240^\circ = \frac{4\pi}{3} \text{ radians}.$$`,
      difficulty: 1,
      skills: ["Radians", "Conversion degrés – radians"],
    },
    {
      title: "Valeur décimale de cos(π/6)",
      prompt: r`Donner la valeur décimale de $\cos\left(\frac{\pi}{6}\right)$, arrondie à $10^{-3}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.866, tolerance: 0.001 },
      hint: r`$\frac{\pi}{6}$ correspond à $30^\circ$, et $\cos 30^\circ = \frac{\sqrt3}{2}$.`,
      solution: r`$30^\circ$ correspond à $\frac{\pi}{6}$ radians, donc
$$\cos\left(\frac{\pi}{6}\right) = \frac{\sqrt3}{2}.$$
Or $\sqrt3 \approx 1{,}73205$, d'où $\frac{\sqrt3}{2} \approx 0{,}86603$. Arrondie à $10^{-3}$, la valeur décimale de $\cos\left(\frac{\pi}{6}\right)$ est donc $0{,}866$.`,
      difficulty: 1,
      skills: ["Valeurs remarquables", "Cosinus"],
    },
    {
      title: "Somme de deux valeurs remarquables",
      prompt: r`Que vaut $\sin\left(\frac{\pi}{6}\right) + \cos\left(\frac{\pi}{3}\right)$ ?`,
      type: "qcm",
      options: [
        r`$1$`,
        r`$\frac12$`,
        r`$\frac{\sqrt3}{2}$`,
        r`$\sqrt2$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\sin\frac{\pi}{6} = \frac12$ et $\cos\frac{\pi}{3} = \frac12$.`,
      solution: r`On sait que $\sin\left(\frac{\pi}{6}\right) = \frac12$ (c'est $\sin 30^\circ$) et que $\cos\left(\frac{\pi}{3}\right) = \frac12$ (c'est $\cos 60^\circ$). Donc
$$\sin\left(\frac{\pi}{6}\right) + \cos\left(\frac{\pi}{3}\right) = \frac12 + \frac12 = 1.$$`,
      difficulty: 1,
      skills: ["Valeurs remarquables", "Cosinus", "Sinus"],
    },
    {
      title: "Signe d'un sinus",
      prompt: r`Le réel $\sin\left(\frac{4\pi}{5}\right)$ est-il positif ou négatif ? (Répondre par un seul mot.)`,
      type: "short",
      answer: { type: "short", accepted: ["positif", "positive", "strictement positif"] },
      hint: r`Écris $\frac{4\pi}{5} = \pi - \frac{\pi}{5}$ et utilise $\sin(\pi - x) = \sin x$.`,
      solution: r`Comme $\frac{4\pi}{5} = \pi - \frac{\pi}{5}$, on a
$$\sin\left(\frac{4\pi}{5}\right) = \sin\left(\pi - \frac{\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right).$$
Or $0 < \frac{\pi}{5} < \pi$ : le point associé à $\frac{\pi}{5}$ est sur la partie supérieure du cercle trigonométrique, donc son ordonnée $\sin\left(\frac{\pi}{5}\right)$ est strictement positive. Ainsi $\sin\left(\frac{4\pi}{5}\right)$ est positif.`,
      difficulty: 1,
      skills: ["Angles associés", "Signe du sinus"],
    },
    {
      title: "Angles de même sinus",
      prompt: r`Parmi les réels suivants, lesquels ont le même sinus que $\frac{\pi}{5}$ ?`,
      type: "multi",
      options: [
        r`$\frac{4\pi}{5}$`,
        r`$\frac{11\pi}{5}$`,
        r`$\frac{6\pi}{5}$`,
        r`$-\frac{\pi}{5}$`,
        r`$\frac{9\pi}{5}$`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: r`$\sin x = \sin\alpha$ équivaut à $x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$, avec $k \in \mathbb{Z}$.`,
      solution: r`Posons $\alpha = \frac{\pi}{5}$. Les réels ayant le même sinus que $\alpha$ sont de la forme $\alpha + 2k\pi$ ou $\pi - \alpha + 2k\pi$, avec $k \in \mathbb{Z}$. On examine chaque proposition.
- $\frac{4\pi}{5} = \pi - \frac{\pi}{5}$ : on a $\sin\left(\frac{4\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right)$, donc ce réel convient.
- $\frac{11\pi}{5} = \frac{\pi}{5} + 2\pi$ : le sinus est $2\pi$-périodique, donc $\sin\left(\frac{11\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right)$ ; ce réel convient.
- $\frac{6\pi}{5} = \pi + \frac{\pi}{5}$ : $\sin\left(\frac{6\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right)$, donc il ne convient pas.
- $-\frac{\pi}{5}$ : le sinus est impair, donc $\sin\left(-\frac{\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right)$ ; il ne convient pas.
- $\frac{9\pi}{5} = 2\pi - \frac{\pi}{5}$ : $\sin\left(\frac{9\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right)$ ; il ne convient pas.
Les deux seuls réels ayant le même sinus que $\frac{\pi}{5}$ sont donc $\frac{4\pi}{5}$ et $\frac{11\pi}{5}$.`,
      difficulty: 2,
      skills: ["Angles associés", "Équation sin x = sin α", "Cercle trigonométrique"],
    },
    {
      title: "Propriétés de cos et sin",
      prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ?`,
      type: "multi",
      options: [
        r`$\cos^2 x + \sin^2 x = 1$`,
        r`$\cos(-x) = -\cos x$`,
        r`$\sin(\pi - x) = \sin x$`,
        r`$\cos(\pi + x) = \cos x$`,
        r`$\sin(x + \pi) = -\sin x$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`La fonction cosinus est paire, la fonction sinus est impaire ; utilise aussi les symétries du cercle trigonométrique.`,
      solution: r`On examine chaque égalité pour un réel $x$ quelconque.
- $\cos^2 x + \sin^2 x = 1$ : c'est la formule fondamentale de la trigonométrie, vraie pour tout réel $x$.
- $\cos(-x) = -\cos x$ : faux. La fonction $\cos$ est paire, donc $\cos(-x) = \cos x$.
- $\sin(\pi - x) = \sin x$ : vrai. Les points associés à $x$ et à $\pi - x$ ont la même ordonnée.
- $\cos(\pi + x) = \cos x$ : faux. Le point associé à $\pi + x$ est le point diamétralement opposé à celui de $x$, donc $\cos(\pi + x) = -\cos x$.
- $\sin(x + \pi) = -\sin x$ : vrai, pour la même raison : $\sin(x + \pi) = -\sin x$.
Les égalités vraies sont donc la première, la troisième et la cinquième.`,
      difficulty: 2,
      skills: ["Formule fondamentale", "Parité", "Angles associés"],
    },
    {
      title: "Cosinus dans le troisième quadrant",
      prompt: r`Soit $x \in \left]\pi\,;\,\frac{3\pi}{2}\right[$ tel que $\sin x = -\frac{12}{13}$. Quelle est la valeur décimale de $\cos x$, arrondie à $10^{-3}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -0.3846, tolerance: 0.001 },
      hint: r`Calcule $\cos^2 x = 1 - \sin^2 x$, puis détermine le signe de $\cos x$ dans le troisième quadrant.`,
      solution: r`La formule fondamentale $\cos^2 x + \sin^2 x = 1$ donne
$$\cos^2 x = 1 - \sin^2 x = 1 - \left(-\frac{12}{13}\right)^2 = 1 - \frac{144}{169} = \frac{25}{169}.$$
Donc $\cos x = \frac{5}{13}$ ou $\cos x = -\frac{5}{13}$. Or $x \in \left]\pi\,;\,\frac{3\pi}{2}\right[$ : le point associé est dans le troisième quadrant, où l'abscisse est strictement négative, donc $\cos x < 0$. Ainsi
$$\cos x = -\frac{5}{13} \approx -0{,}3846.$$
À $10^{-3}$ près, $\cos x \approx -0{,}385$.`,
      difficulty: 2,
      skills: ["Formule fondamentale", "Signes de cos", "Quadrants"],
    },
    {
      title: "Solutions de cos x = 0 sur un intervalle",
      prompt: r`Combien l'équation $\cos x = 0$ admet-elle de solutions dans l'intervalle $[-\pi\,;\,2\pi]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Sur le cercle trigonométrique, $\cos x = 0$ correspond aux points de l'axe des ordonnées, c'est-à-dire $x = \frac{\pi}{2} + k\pi$ avec $k \in \mathbb{Z}$.`,
      solution: r`Sur le cercle trigonométrique, $\cos x = 0$ lorsque le point associé est sur l'axe des ordonnées, c'est-à-dire
$$x = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}.$$
On cherche les entiers $k$ tels que $-\pi \le \frac{\pi}{2} + k\pi \le 2\pi$. En divisant par $\pi$ : $-1 \le \frac12 + k \le 2$, soit $-\frac32 \le k \le \frac32$. Les entiers possibles sont $k = -1$, $k = 0$ et $k = 1$, ce qui donne les solutions $x = -\frac{\pi}{2}$, $x = \frac{\pi}{2}$ et $x = \frac{3\pi}{2}$. Toutes appartiennent bien à $[-\pi\,;\,2\pi]$. L'équation admet donc $3$ solutions dans cet intervalle.`,
      difficulty: 2,
      skills: ["Équation cos x = 0", "Cercle trigonométrique", "Intervalle"],
    },
    {
      title: "Sinus de π/12",
      prompt: r`En écrivant $\frac{\pi}{12} = \frac{\pi}{3} - \frac{\pi}{4}$, quelle est la valeur exacte de $\sin\left(\frac{\pi}{12}\right)$ ?`,
      type: "qcm",
      options: [
        r`$\frac{\sqrt6 - \sqrt2}{4}$`,
        r`$\frac{\sqrt6 + \sqrt2}{4}$`,
        r`$\frac{\sqrt2 - \sqrt6}{4}$`,
        r`$\frac{\sqrt3 - \sqrt2}{4}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Utilise $\sin(a-b) = \sin a\cos b - \cos a\sin b$.`,
      solution: r`Avec $a = \frac{\pi}{3}$ et $b = \frac{\pi}{4}$, la formule d'addition donne
$$\sin\left(\frac{\pi}{12}\right) = \sin\left(\frac{\pi}{3} - \frac{\pi}{4}\right) = \sin\frac{\pi}{3}\cos\frac{\pi}{4} - \cos\frac{\pi}{3}\sin\frac{\pi}{4}.$$
On remplace par les valeurs remarquables :
$$\sin\left(\frac{\pi}{12}\right) = \frac{\sqrt3}{2} \times \frac{\sqrt2}{2} - \frac12 \times \frac{\sqrt2}{2} = \frac{\sqrt6}{4} - \frac{\sqrt2}{4} = \frac{\sqrt6 - \sqrt2}{4}.$$
Cette valeur est positive, ce qui est cohérent avec $\frac{\pi}{12} \in \left]0\,;\,\frac{\pi}{2}\right[$ ; en effet $\frac{\sqrt6 - \sqrt2}{4} \approx 0{,}259 > 0$.`,
      difficulty: 3,
      skills: ["Formules d'addition", "Valeurs remarquables"],
    },
    {
      title: "Résoudre 2cos²x − 1 = 0",
      prompt: r`Quelles sont les solutions dans $\mathbb{R}$ de l'équation $2\cos^2 x - 1 = 0$ ?`,
      type: "qcm",
      options: [
        r`$x = \frac{\pi}{4} + k\pi$, avec $k \in \mathbb{Z}$`,
        r`$x = \frac{\pi}{4} + \frac{k\pi}{2}$, avec $k \in \mathbb{Z}$`,
        r`$x = \frac{\pi}{2} + k\pi$, avec $k \in \mathbb{Z}$`,
        r`$x = \frac{\pi}{2} + \frac{k\pi}{2}$, avec $k \in \mathbb{Z}$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`Reconnais la formule de duplication $\cos(2x) = 2\cos^2 x - 1$.`,
      solution: r`La formule de duplication donne $\cos(2x) = 2\cos^2 x - 1$. L'équation devient donc
$$\cos(2x) = 0.$$
Or $\cos X = 0$ équivaut à $X = \frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$. En posant $X = 2x$ :
$$2x = \frac{\pi}{2} + k\pi \iff x = \frac{\pi}{4} + \frac{k\pi}{2}, \qquad k \in \mathbb{Z}.$$
On vérifie sur les premiers entiers : pour $k = 0$, $x = \frac{\pi}{4}$ et $2\cos^2\frac{\pi}{4} - 1 = 2 \times \frac12 - 1 = 0$ ; pour $k = 1$, $x = \frac{3\pi}{4}$ et $2\cos^2\frac{3\pi}{4} - 1 = 0$ ; pour $k = 2$, $x = \frac{5\pi}{4}$ ; pour $k = 3$, $x = \frac{7\pi}{4}$. Les quatre solutions d'une période $[0\,;\,2\pi[$ sont bien obtenues, ce qui exclut les autres propositions (l'une oublie $\frac{3\pi}{4}$ et $\frac{7\pi}{4}$, les deux autres ne contiennent que des multiples de $\frac{\pi}{2}$).`,
      difficulty: 3,
      skills: ["Formules de duplication", "Équation trigonométrique", "Résolution dans R"],
    },
    {
      title: "Sinus dans le quatrième quadrant",
      prompt: r`Soit $x \in \left]\frac{3\pi}{2}\,;\,2\pi\right[$ tel que $\cos x = \frac{8}{17}$. Quelle est la valeur décimale de $\sin x$, arrondie à $10^{-3}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -0.8824, tolerance: 0.001 },
      hint: r`Calcule $\sin^2 x = 1 - \cos^2 x$, puis détermine le signe de $\sin x$ dans le quatrième quadrant.`,
      solution: r`La formule fondamentale $\cos^2 x + \sin^2 x = 1$ donne
$$\sin^2 x = 1 - \cos^2 x = 1 - \left(\frac{8}{17}\right)^2 = 1 - \frac{64}{289} = \frac{225}{289}.$$
Donc $\sin x = \frac{15}{17}$ ou $\sin x = -\frac{15}{17}$. Or $x \in \left]\frac{3\pi}{2}\,;\,2\pi\right[$ : le point associé est dans le quatrième quadrant, où l'ordonnée est strictement négative, donc $\sin x < 0$. Ainsi
$$\sin x = -\frac{15}{17} \approx -0{,}8824.$$
À $10^{-3}$ près, $\sin x \approx -0{,}882$.`,
      difficulty: 2,
      skills: ["Formule fondamentale", "Signes de sin", "Quadrants"],
    },
    {
      title: "Calculer sin³x + cos³x",
      prompt: r`Soit $x$ un réel tel que $\sin x + \cos x = \frac75$. Quelle est la valeur décimale de $\sin^3 x + \cos^3 x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.728, tolerance: 0 },
      hint: r`Développe $\left(\sin x + \cos x\right)^2$ pour trouver $\sin x\cos x$, puis factorise $a^3 + b^3$.`,
      solution: r`En élevant $\sin x + \cos x = \frac75$ au carré :
$$\left(\sin x + \cos x\right)^2 = \sin^2 x + \cos^2 x + 2\sin x\cos x = 1 + 2\sin x\cos x.$$
Donc $\frac{49}{25} = 1 + 2\sin x\cos x$, d'où $2\sin x\cos x = \frac{49}{25} - 1 = \frac{24}{25}$, soit $\sin x\cos x = \frac{12}{25}$.
On factorise ensuite la somme des cubes :
$$\sin^3 x + \cos^3 x = (\sin x + \cos x)\left(\sin^2 x - \sin x\cos x + \cos^2 x\right) = (\sin x + \cos x)\left(1 - \sin x\cos x\right).$$
En remplaçant :
$$\sin^3 x + \cos^3 x = \frac75 \times \left(1 - \frac{12}{25}\right) = \frac75 \times \frac{13}{25} = \frac{91}{125} = 0{,}728.$$`,
      difficulty: 3,
      skills: ["Formule fondamentale", "Identités remarquables", "Calcul algébrique"],
    },
    {
      title: "Solutions de 2cos²x − cos x = 0",
      prompt: r`Combien l'équation $2\cos^2 x - \cos x = 0$ admet-elle de solutions dans l'intervalle $[-\pi\,;\,\pi]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Factorise le membre de gauche par $\cos x$, puis résous $\cos x = 0$ et $\cos x = \frac12$ sur $[-\pi\,;\,\pi]$.`,
      solution: r`On factorise le membre de gauche :
$$2\cos^2 x - \cos x = \cos x\,(2\cos x - 1).$$
L'équation équivaut donc à $\cos x = 0$ ou $\cos x = \frac12$.
- $\cos x = 0$ donne $x = -\frac{\pi}{2}$ ou $x = \frac{\pi}{2}$ dans $[-\pi\,;\,\pi]$ : deux solutions.
- $\cos x = \frac12$ donne $x = -\frac{\pi}{3}$ ou $x = \frac{\pi}{3}$ dans $[-\pi\,;\,\pi]$ : deux solutions.
Les quatre réels $-\frac{\pi}{2}$, $-\frac{\pi}{3}$, $\frac{\pi}{3}$ et $\frac{\pi}{2}$ sont deux à deux distincts et appartiennent tous à $[-\pi\,;\,\pi]$. L'équation admet donc $4$ solutions dans cet intervalle.`,
      difficulty: 3,
      skills: ["Équation trigonométrique", "Factorisation", "Cercle trigonométrique"],
    },
    {
      title: "Exprimer cos(π − x)",
      prompt: r`Exprimer $\cos(\pi - x)$ en fonction de $\cos x$. (Écrire l'expression la plus simple possible.)`,
      type: "short",
      answer: { type: "short", accepted: ["-cos x", "-cos(x)", "-cosx"] },
      hint: r`Le point associé à $\pi - x$ est le symétrique par rapport à l'axe des ordonnées du point associé à $x$.`,
      solution: r`Sur le cercle trigonométrique, les points associés à $x$ et à $\pi - x$ ont la même ordonnée, donc $\sin(\pi - x) = \sin x$, et des abscisses opposées. Par conséquent
$$\cos(\pi - x) = -\cos x.$$
On peut aussi le retrouver avec la formule d'addition :
$$\cos(\pi - x) = \cos\pi\cos x + \sin\pi\sin x = (-1)\times\cos x + 0 \times \sin x = -\cos x.$$`,
      difficulty: 2,
      skills: ["Angles associés", "Cosinus"],
    },
  ],

  // -------------------------------------------------------------------------
  "1re-produit-scalaire": [
    {
      title: "Signe du produit scalaire",
      prompt: r`Soient $\vec u$ et $\vec v$ deux vecteurs non nuls tels que $\vec u \cdot \vec v = -6$. Que peut-on dire de l'angle $(\vec u,\vec v)$ ?`,
      type: "qcm",
      options: [
        "Il est aigu",
        "Il est droit",
        "Il est obtus",
        "Il est nul",
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`$\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$, avec $\|\vec u\| > 0$ et $\|\vec v\| > 0$.`,
      solution: r`On a
$$\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v).$$
Comme $\vec u$ et $\vec v$ sont non nuls, $\|\vec u\| > 0$ et $\|\vec v\| > 0$. Le signe de $\vec u\cdot\vec v$ est donc celui de $\cos(\vec u,\vec v)$. Ici $\vec u\cdot\vec v = -6 < 0$, donc $\cos(\vec u,\vec v) < 0$ : l'angle $(\vec u,\vec v)$ est obtus, c'est-à-dire strictement compris entre $\frac{\pi}{2}$ et $\pi$.`,
      difficulty: 1,
      skills: ["Produit scalaire", "Angle géométrique", "Signe"],
    },
    {
      title: "Produit scalaire de vecteurs coordonnés",
      prompt: r`Dans un repère orthonormé, $\vec u(-3\,;\,2)$ et $\vec v(4\,;\,5)$. Que vaut $\vec u \cdot \vec v$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: r`Dans un repère orthonormé, si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors $\vec u\cdot\vec v = xx' + yy'$.`,
      solution: r`Dans un repère orthonormé, le produit scalaire se calcule par la formule $\vec u\cdot\vec v = xx' + yy'$. Ici $x = -3$, $y = 2$, $x' = 4$ et $y' = 5$, donc
$$\vec u \cdot \vec v = (-3) \times 4 + 2 \times 5 = -12 + 10 = -2.$$`,
      difficulty: 1,
      skills: ["Coordonnées", "Produit scalaire"],
    },
    {
      title: "Carré scalaire d'un vecteur",
      prompt: r`Dans un repère orthonormé, $\vec u(4\,;\,-7)$. Que vaut $\vec u \cdot \vec u$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 65, tolerance: 0 },
      hint: r`$\vec u\cdot\vec u = \|\vec u\|^2$ et, avec les coordonnées, $\vec u\cdot\vec u = x^2 + y^2$.`,
      solution: r`Avec les coordonnées dans un repère orthonormé,
$$\vec u \cdot \vec u = 4 \times 4 + (-7) \times (-7) = 16 + 49 = 65.$$
On peut vérifier que c'est cohérent avec $\vec u\cdot\vec u = \|\vec u\|^2$ : $\|\vec u\| = \sqrt{4^2 + (-7)^2} = \sqrt{65}$, donc $\|\vec u\|^2 = 65$.`,
      difficulty: 1,
      skills: ["Carré scalaire", "Norme", "Coordonnées"],
    },
    {
      title: "Produit scalaire par les normes et l'angle",
      prompt: r`On sait que $\|\vec u\| = 4$, $\|\vec v\| = 6$ et que l'angle $(\vec u,\vec v)$ vaut $\frac{\pi}{3}$. Que vaut $\vec u \cdot \vec v$ ?`,
      type: "qcm",
      options: [
        r`$24$`,
        r`$12\sqrt3$`,
        r`$12$`,
        r`$6$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`$\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$ et $\cos\frac{\pi}{3} = \frac12$.`,
      solution: r`Par la définition du produit scalaire avec le cosinus :
$$\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v) = 4 \times 6 \times \cos\frac{\pi}{3}.$$
Or $\frac{\pi}{3}$ correspond à $60^\circ$ et $\cos\frac{\pi}{3} = \frac12$. Donc
$$\vec u\cdot\vec v = 24 \times \frac12 = 12.$$`,
      difficulty: 1,
      skills: ["Normes", "Angle", "Produit scalaire"],
    },
    {
      title: "Norme d'un vecteur dans un repère",
      prompt: r`Dans un repère orthonormé, $\vec u(9\,;\,12)$. Que vaut $\|\vec u\|$ ?`,
      type: "short",
      answer: { type: "short", accepted: ["15", "quinze"] },
      hint: r`Dans un repère orthonormé, $\|\vec u\| = \sqrt{x^2 + y^2}$.`,
      solution: r`Dans un repère orthonormé, la norme du vecteur $\vec u(x\,;\,y)$ vaut $\|\vec u\| = \sqrt{x^2 + y^2}$. Ici
$$\|\vec u\| = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15.$$`,
      difficulty: 1,
      skills: ["Norme", "Coordonnées"],
    },
    {
      title: "Point appartenant à un cercle",
      prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $(x - 2)^2 + (y + 1)^2 = 25$. Lequel des points suivants appartient à $\mathcal{C}$ ?`,
      type: "qcm",
      options: [
        r`$A(5\,;\,3)$`,
        r`$B(2\,;\,5)$`,
        r`$C(-1\,;\,-3)$`,
        r`$D(6\,;\,1)$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Remplace $x$ et $y$ par les coordonnées de chaque point dans le membre de gauche et regarde si le résultat vaut $25$.`,
      solution: r`On teste chaque point dans l'équation $(x - 2)^2 + (y + 1)^2 = 25$.
- Pour $A(5\,;\,3)$ : $(5 - 2)^2 + (3 + 1)^2 = 3^2 + 4^2 = 9 + 16 = 25$. Donc $A \in \mathcal{C}$.
- Pour $B(2\,;\,5)$ : $(2 - 2)^2 + (5 + 1)^2 = 0 + 36 = 36 \ne 25$.
- Pour $C(-1\,;\,-3)$ : $(-1 - 2)^2 + (-3 + 1)^2 = 9 + 4 = 13 \ne 25$.
- Pour $D(6\,;\,1)$ : $(6 - 2)^2 + (1 + 1)^2 = 16 + 4 = 20 \ne 25$.
Seul le point $A(5\,;\,3)$ appartient au cercle $\mathcal{C}$. On peut le vérifier autrement : $\mathcal{C}$ a pour centre $\Omega(2\,;\,-1)$ et pour rayon $5$, et $\Omega A = \sqrt{(5-2)^2 + (3+1)^2} = \sqrt{9 + 16} = 5$.`,
      difficulty: 2,
      skills: ["Équation de cercle", "Géométrie repérée"],
    },
    {
      title: "Reconnaître des vecteurs orthogonaux",
      prompt: r`Dans un repère orthonormé, parmi les couples de vecteurs suivants, lesquels sont orthogonaux ?`,
      type: "multi",
      options: [
        r`$\vec u(2\,;\,3)$ et $\vec v(3\,;\,-2)$`,
        r`$\vec u(1\,;\,-4)$ et $\vec v(4\,;\,1)$`,
        r`$\vec u(3\,;\,5)$ et $\vec v(2\,;\,-1)$`,
        r`$\vec u(-2\,;\,6)$ et $\vec v(3\,;\,1)$`,
        r`$\vec u(4\,;\,1)$ et $\vec v(-2\,;\,3)$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire $xx' + yy'$ est nul.`,
      solution: r`Deux vecteurs non nuls sont orthogonaux si et seulement si leur produit scalaire est nul. On calcule donc $xx' + yy'$ pour chaque couple.
- $(2\,;\,3)\cdot(3\,;\,-2) = 2 \times 3 + 3 \times (-2) = 6 - 6 = 0$ : orthogonaux.
- $(1\,;\,-4)\cdot(4\,;\,1) = 1 \times 4 + (-4) \times 1 = 4 - 4 = 0$ : orthogonaux.
- $(3\,;\,5)\cdot(2\,;\,-1) = 3 \times 2 + 5 \times (-1) = 6 - 5 = 1 \ne 0$ : non orthogonaux.
- $(-2\,;\,6)\cdot(3\,;\,1) = (-2) \times 3 + 6 \times 1 = -6 + 6 = 0$ : orthogonaux.
- $(4\,;\,1)\cdot(-2\,;\,3) = 4 \times (-2) + 1 \times 3 = -8 + 3 = -5 \ne 0$ : non orthogonaux.
Les couples orthogonaux sont donc le premier, le deuxième et le quatrième.`,
      difficulty: 2,
      skills: ["Orthogonalité", "Produit scalaire", "Coordonnées"],
    },
    {
      title: "Propriétés du produit scalaire",
      prompt: r`Parmi les égalités suivantes, lesquelles sont vraies quels que soient les vecteurs $\vec u$, $\vec v$ et $\vec w$ ?`,
      type: "multi",
      options: [
        r`$\vec u \cdot \vec v = \vec v \cdot \vec u$`,
        r`$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2$`,
        r`$\vec u \cdot \vec v = \|\vec u\|\times\|\vec v\|$`,
        r`$\|\vec u + \vec v\| = \|\vec u\| + \|\vec v\|$`,
        r`$\vec u \cdot (\vec v + \vec w) = \vec u\cdot\vec v + \vec u\cdot\vec w$`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Pense à la symétrie, à la distributivité et au développement de $\|\vec u + \vec v\|^2 = (\vec u + \vec v)\cdot(\vec u + \vec v)$. Cherche un contre-exemple pour les autres.`,
      solution: r`On examine chaque égalité.
- $\vec u \cdot \vec v = \vec v \cdot \vec u$ : vrai, le produit scalaire est symétrique.
- $\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2$ : vrai, car
$$\|\vec u + \vec v\|^2 = (\vec u + \vec v)\cdot(\vec u + \vec v) = \vec u\cdot\vec u + 2\,\vec u\cdot\vec v + \vec v\cdot\vec v = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
- $\vec u \cdot \vec v = \|\vec u\|\times\|\vec v\|$ : faux en général. On a $\vec u\cdot\vec v = \|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$, et le cosinus n'est pas toujours égal à $1$. Contre-exemple : $\vec u(1\,;\,0)$ et $\vec v(0\,;\,1)$ donnent $\vec u\cdot\vec v = 0 \ne 1$.
- $\|\vec u + \vec v\| = \|\vec u\| + \|\vec v\|$ : faux en général. Avec le même contre-exemple, $\|\vec u + \vec v\| = \|(1\,;\,1)\| = \sqrt2 \ne 1 + 1 = 2$. L'égalité n'a lieu que si $\vec u$ et $\vec v$ sont colinéaires de même sens.
- $\vec u \cdot (\vec v + \vec w) = \vec u\cdot\vec v + \vec u\cdot\vec w$ : vrai, par distributivité (linéarité à droite) du produit scalaire.
Les égalités vraies sont donc la première, la deuxième et la cinquième.`,
      difficulty: 2,
      skills: ["Propriétés du produit scalaire", "Distributivité", "Normes"],
    },
    {
      title: "Exprimer un produit scalaire avec un paramètre",
      prompt: r`Dans un repère orthonormé, $\vec u(x\,;\,2)$ et $\vec v(3\,;\,x - 1)$. Exprimer $\vec u \cdot \vec v$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "5x-2", variable: "x" },
      hint: r`Applique $\vec u\cdot\vec v = xx' + yy'$ avec $x' = 3$ et $y' = x - 1$.`,
      solution: r`Dans le repère orthonormé, on multiplie les abscisses puis les ordonnées :
$$\vec u \cdot \vec v = x \times 3 + 2 \times (x - 1) = 3x + 2x - 2 = 5x - 2.$$
Ainsi $\vec u\cdot\vec v = 5x - 2$.`,
      difficulty: 2,
      skills: ["Coordonnées", "Expression algébrique", "Produit scalaire"],
    },
    {
      title: "Angle entre deux vecteurs",
      prompt: r`Dans un repère orthonormé, $\vec u(1\,;\,3)$ et $\vec v(2\,;\,1)$. Quelle est la mesure en degrés de l'angle $(\vec u,\vec v)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 45, tolerance: 0 },
      hint: r`Calcule $\vec u\cdot\vec v$, $\|\vec u\|$ et $\|\vec v\|$, puis $\cos(\vec u,\vec v) = \frac{\vec u\cdot\vec v}{\|\vec u\|\times\|\vec v\|}$.`,
      solution: r`On calcule d'abord le produit scalaire et les normes :
$$\vec u\cdot\vec v = 1 \times 2 + 3 \times 1 = 5, \qquad \|\vec u\| = \sqrt{1^2 + 3^2} = \sqrt{10}, \qquad \|\vec v\| = \sqrt{2^2 + 1^2} = \sqrt5.$$
On en déduit
$$\cos(\vec u,\vec v) = \frac{\vec u\cdot\vec v}{\|\vec u\|\times\|\vec v\|} = \frac{5}{\sqrt{10}\times\sqrt5} = \frac{5}{\sqrt{50}}.$$
Or $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt2$, donc
$$\cos(\vec u,\vec v) = \frac{5}{5\sqrt2} = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}.$$
L'angle géométrique $(\vec u,\vec v)$ appartient à $[0\,;\,\pi]$. Le seul angle de cet intervalle dont le cosinus vaut $\frac{\sqrt2}{2}$ est $\frac{\pi}{4}$, soit $45^\circ$.`,
      difficulty: 2,
      skills: ["Angle entre deux vecteurs", "Normes", "Coordonnées"],
    },
    {
      title: "Théorème de la médiane",
      prompt: r`Dans un triangle $ABC$, on a $AB = 6$, $AC = 4$ et $BC = 8$. Soit $I$ le milieu du segment $[BC]$. Que vaut $AI^2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: r`Utilise le théorème de la médiane : $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$.`,
      solution: r`Le théorème de la médiane appliqué à la médiane $[AI]$ du triangle $ABC$ donne
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
En remplaçant par les données :
$$6^2 + 4^2 = 2AI^2 + \frac{8^2}{2}, \quad \text{soit} \quad 36 + 16 = 2AI^2 + \frac{64}{2} = 2AI^2 + 32.$$
Ainsi $52 = 2AI^2 + 32$, d'où $2AI^2 = 52 - 32 = 20$ et
$$AI^2 = 10 \quad (\text{et } AI = \sqrt{10}).$$`,
      difficulty: 2,
      skills: ["Théorème de la médiane", "Produit scalaire", "Longueurs"],
    },
    {
      title: "Centre et rayon d'un cercle",
      prompt: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2 + y^2 - 6x + 4y - 3 = 0$. Quel est son centre et quel est son rayon ?`,
      type: "qcm",
      options: [
        r`Centre $(3\,;\,-2)$, rayon $4$`,
        r`Centre $(-3\,;\,2)$, rayon $4$`,
        r`Centre $(3\,;\,-2)$, rayon $16$`,
        r`Centre $(-3\,;\,2)$, rayon $16$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Regroupe les termes en $x$ et en $y$, puis écris $x^2 - 6x = (x - 3)^2 - 9$ et $y^2 + 4y = (y + 2)^2 - 4$.`,
      solution: r`On regroupe les termes en $x$ et en $y$ :
$$x^2 - 6x + y^2 + 4y - 3 = 0.$$
On reconnaît le début de deux carrés :
$$x^2 - 6x = (x - 3)^2 - 9, \qquad y^2 + 4y = (y + 2)^2 - 4.$$
L'équation devient donc
$$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0,$$
soit
$$(x - 3)^2 + (y + 2)^2 = 16.$$
On reconnaît l'équation d'un cercle de centre $\Omega(3\,;\,-2)$ et de rayon $r = \sqrt{16} = 4$. Attention : $16$ est le carré du rayon, pas le rayon lui-même.`,
      difficulty: 3,
      skills: ["Équation de cercle", "Forme canonique", "Géométrie repérée"],
    },
    {
      title: "Al-Kashi avec un angle obtus",
      prompt: r`Dans un triangle $ABC$, on a $AB = 7$, $AC = 5$ et $\widehat{BAC} = 120^\circ$. Que vaut $BC^2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 109, tolerance: 0 },
      hint: r`Applique la formule d'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2\times AB\times AC\times\cos\widehat{BAC}$, avec $\cos 120^\circ = -\frac12$.`,
      solution: r`La formule d'Al-Kashi donne
$$BC^2 = AB^2 + AC^2 - 2\times AB\times AC\times\cos\widehat{BAC}.$$
Or $\cos 120^\circ = \cos(\pi - 60^\circ) = -\cos 60^\circ = -\frac12$. Donc
$$BC^2 = 7^2 + 5^2 - 2\times 7\times 5\times\left(-\frac12\right) = 49 + 25 + 35 = 109.$$
L'angle en $A$ étant obtus, le côté $[BC]$ est le plus long des trois : on obtient bien $BC = \sqrt{109} \approx 10{,}44$, supérieur à $AB = 7$ et à $AC = 5$.`,
      difficulty: 3,
      skills: ["Théorème d'Al-Kashi", "Angle obtus", "Longueurs"],
    },
    {
      title: "Ensemble de points et produit scalaire",
      prompt: r`Dans un repère orthonormé, on donne $A(2\,;\,1)$ et $B(6\,;\,3)$. L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 3$ est un cercle. Quel est le carré de son rayon ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: r`Introduis le milieu $I$ de $[AB]$ et écris $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$. Utilise $\overrightarrow{IB} = -\overrightarrow{IA}$.`,
      solution: r`Soit $I$ le milieu de $[AB]$. Ses coordonnées sont
$$I\left(\frac{2+6}{2}\,;\,\frac{1+3}{2}\right) = (4\,;\,2).$$
Écrivons $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$, avec $\overrightarrow{IB} = -\overrightarrow{IA}$. Alors
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = \left(\overrightarrow{MI} + \overrightarrow{IA}\right)\cdot\left(\overrightarrow{MI} - \overrightarrow{IA}\right) = MI^2 - IA^2.$$
Calculons $IA^2$. On a $\overrightarrow{AB} = (6 - 2\,;\,3 - 1) = (4\,;\,2)$, donc $AB^2 = 4^2 + 2^2 = 20$. Comme $I$ est le milieu de $[AB]$, $IA = \frac{AB}{2}$ et
$$IA^2 = \frac{AB^2}{4} = \frac{20}{4} = 5.$$
La condition $\overrightarrow{MA}\cdot\overrightarrow{MB} = 3$ devient donc $MI^2 - 5 = 3$, soit $MI^2 = 8$. L'ensemble cherché est le cercle de centre $I(4\,;\,2)$ et de rayon $\sqrt8 = 2\sqrt2$. Le carré de son rayon vaut donc $8$.`,
      difficulty: 3,
      skills: ["Ensemble de points", "Produit scalaire", "Cercle", "Milieu"],
    },
    {
      title: "Reconnaître un triangle particulier",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,1)$, $B(5\,;\,2)$ et $C(0\,;\,5)$. Quelle est la nature du triangle $ABC$ ? (Répondre par « rectangle en A », « rectangle en B », « rectangle en C », « équilatéral » ou « quelconque ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "rectangle en a",
          "rectangle isocele en a",
          "rectangle et isocele en a",
          "triangle rectangle isocele en a",
          "isocele rectangle en a",
        ],
      },
      hint: r`Calcule les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis leur produit scalaire. Regarde aussi si deux côtés ont la même longueur.`,
      solution: r`On calcule les coordonnées des vecteurs :
$$\overrightarrow{AB} = (5 - 1\,;\,2 - 1) = (4\,;\,1), \qquad \overrightarrow{AC} = (0 - 1\,;\,5 - 1) = (-1\,;\,4).$$
Leur produit scalaire vaut
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 4 \times (-1) + 1 \times 4 = -4 + 4 = 0.$$
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont donc orthogonaux : les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$. Le triangle $ABC$ est rectangle en $A$.
De plus,
$$AB^2 = 4^2 + 1^2 = 17 \quad \text{et} \quad AC^2 = (-1)^2 + 4^2 = 17,$$
donc $AB = AC = \sqrt{17}$ : le triangle est aussi isocèle en $A$. (On peut vérifier que $BC^2 = (0-5)^2 + (5-2)^2 = 25 + 9 = 34 = AB^2 + AC^2$, ce qui confirme le théorème de Pythagore.)
En conclusion, $ABC$ est un triangle rectangle isocèle en $A$. La réponse attendue est donc « rectangle en A » (ou « rectangle isocèle en A »).`,
      difficulty: 3,
      skills: ["Orthogonalité", "Produit scalaire", "Géométrie repérée", "Nature d'un triangle"],
    },
  ],
};
