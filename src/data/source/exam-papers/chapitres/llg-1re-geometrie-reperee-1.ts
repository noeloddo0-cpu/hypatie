import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie repérée n°1.
 * Trois exercices et onze questions : vecteur normal et équations cartésiennes,
 * projeté orthogonal et distance d'un point à une droite, équation développée
 * d'un cercle et test d'appartenance de points.
 */
const exam: Exam = {
  id: "llg-1re-geometrie-reperee-1",
  levelId: "premiere",
  chapterId: "1re-geometrie-reperee",
  title: "Devoir type LLG / Henry-IV — Géométrie repérée (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Prise en main : trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations cartésiennes et vecteurs directeurs, projeté orthogonal et distance d'un point à une droite, reconnaissance d'un cercle et appartenance de points. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie repérée",
    "Vecteur normal",
    "Distance point-droite",
    "Cercle",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Vecteurs normaux et positions relatives de droites",
      statement: r`Le plan est muni d'un repère orthonormé $(O\ ;\ \vec i,\vec j)$. On considère le point $A(1\ ;\ 3)$ et le vecteur $\vec n(2\ ;\ -1)$. On note $d$ la droite passant par $A$ et de vecteur normal $\vec n$, et $\Delta$ la droite d'équation $x + y - 7 = 0$.

On rappelle que la droite passant par $A(x_A\ ;\ y_A)$ et de vecteur normal $\vec n(a\ ;\ b)$ a pour équation $a(x-x_A)+b(y-y_A)=0$, et que si $ax+by+c=0$ est une équation cartésienne de $d$, alors le vecteur $(-b\ ;\ a)$ est un vecteur directeur de $d$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est une équation cartésienne de la droite $d$ passant par $A(1\ ;\ 3)$ et de vecteur normal $\vec n(2\ ;\ -1)$ ?`,
          options: [
            r`$2x - y + 1 = 0$`,
            r`$2x + y - 5 = 0$`,
            r`$x + 2y - 7 = 0$`,
            r`$2x - y + 7 = 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Un point $M(x\ ;\ y)$ appartient à $d$ si et seulement si le vecteur $\overrightarrow{AM}(x-1\ ;\ y-3)$ est orthogonal au vecteur normal $\vec n(2\ ;\ -1)$. Ainsi,
$$M \in d \iff \vec n\cdot\overrightarrow{AM} = 0 \iff 2(x-1) + (-1)(y-3) = 0.$$
En développant :
$$2x - 2 - y + 3 = 0 \iff 2x - y + 1 = 0.$$
L'équation cartésienne cherchée est donc $2x - y + 1 = 0$.

Analysons les propositions :
- la proposition 1 est correcte : $2\times 1 - 3 + 1 = 0$ et son vecteur normal $(2\ ;\ -1)$ est bien $\vec n$ ;
- la proposition 2 passe par $A$ ($2 + 3 - 5 = 0$) mais son vecteur normal $(2\ ;\ 1)$ n'est pas colinéaire à $\vec n$ : fausse ;
- la proposition 3 passe par $A$ ($1 + 6 - 7 = 0$) mais son vecteur normal $(1\ ;\ 2)$ n'est pas colinéaire à $\vec n$ : fausse ;
- la proposition 4 ne passe pas par $A$ ($2 - 3 + 7 = 6 \neq 0$) : fausse.

La bonne réponse est donc la première proposition.`,
          skills: ["Équation cartésienne", "Vecteur normal", "Produit scalaire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est un vecteur directeur de la droite $d$ d'équation $2x - y + 1 = 0$ ?`,
          options: [
            r`$\vec u(2\ ;\ -1)$`,
            r`$\vec v(1\ ;\ 2)$`,
            r`$\vec w(-1\ ;\ 2)$`,
            r`$\vec s(2\ ;\ 1)$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Une droite d'équation $ax + by + c = 0$ admet pour vecteur normal $\vec n(a\ ;\ b)$ et pour vecteur directeur $\vec u(-b\ ;\ a)$. Ici $a = 2$ et $b = -1$, donc un vecteur directeur est
$$\vec u(-b\ ;\ a) = (1\ ;\ 2).$$
On peut vérifier directement que $\vec u(1\ ;\ 2)$ est orthogonal au vecteur normal $\vec n(2\ ;\ -1)$ :
$$\vec n\cdot\vec u = 2\times 1 + (-1)\times 2 = 0.$$

Analysons les propositions :
- $\vec u(2\ ;\ -1)$ est le vecteur normal, pas un vecteur directeur : sa direction est perpendiculaire à la droite, donc proposition fausse ;
- $\vec v(1\ ;\ 2)$ vérifie $\vec n\cdot\vec v = 2 - 2 = 0$ : c'est bien un vecteur directeur, proposition correcte ;
- $\vec w(-1\ ;\ 2)$ donne $\vec n\cdot\vec w = -2 - 2 = -4 \neq 0$ : il n'est pas orthogonal au vecteur normal, donc il ne dirige pas $d$ : fausse ;
- $\vec s(2\ ;\ 1)$ donne $\vec n\cdot\vec s = 4 - 1 = 3 \neq 0$ : fausse.

La bonne réponse est donc $\vec v(1\ ;\ 2)$.`,
          skills: ["Vecteur directeur", "Orthogonalité", "Équation cartésienne"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`La droite $\Delta$ a pour équation $x + y - 7 = 0$. Calculer l'abscisse du point d'intersection de $d$ et de $\Delta$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Le point d'intersection $I(x\ ;\ y)$ de $d$ et de $\Delta$ est l'unique solution du système
$$\begin{cases} 2x - y + 1 = 0, \\ x + y - 7 = 0. \end{cases}$$
Les droites ne sont pas parallèles : leurs vecteurs normaux $(2\ ;\ -1)$ et $(1\ ;\ 1)$ ne sont pas colinéaires (car $2\times 1 - 1\times (-1) = 3 \neq 0$). Le système admet donc une unique solution.

Exprimons $y$ en fonction de $x$ à l'aide de la seconde équation : $y = 7 - x$. En reportant dans la première équation :
$$2x - (7 - x) + 1 = 0 \iff 2x - 7 + x + 1 = 0 \iff 3x - 6 = 0 \iff x = 2.$$
On obtient alors $y = 7 - 2 = 5$, donc $I(2\ ;\ 5)$. Vérifions : $2\times 2 - 5 + 1 = 0$ et $2 + 5 - 7 = 0$ : le point $I$ appartient bien aux deux droites.

L'abscisse demandée est donc
$$x_I = 2.$$`,
          skills: ["Système linéaire", "Intersection de droites", "Coordonnées"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la distance du point $B(4\ ;\ -1)$ à la droite $d$ d'équation $2x - y + 1 = 0$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(5) },
          points: 2,
          solution: r`La distance d'un point $B(x_B\ ;\ y_B)$ à la droite $d\colon ax + by + c = 0$ est donnée par
$$\mathrm{dist}(B,d) = \frac{|ax_B + by_B + c|}{\sqrt{a^2 + b^2}}.$$
Ici $a = 2$, $b = -1$, $c = 1$, $x_B = 4$ et $y_B = -1$. Calculons le numérateur :
$$ax_B + by_B + c = 2\times 4 + (-1)\times(-1) + 1 = 8 + 1 + 1 = 10.$$
Le dénominateur vaut $\sqrt{a^2 + b^2} = \sqrt{2^2 + (-1)^2} = \sqrt{5}$. Ainsi,
$$\mathrm{dist}(B,d) = \frac{|10|}{\sqrt{5}} = \frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5}.$$

**Contrôle géométrique.** Le projeté orthogonal $H$ de $B$ sur $d$ s'obtient en écrivant $H = B + t\vec n$ avec $\vec n(2\ ;\ -1)$ : on trouve $H(2\ ;\ 5)$, qui est aussi le point d'intersection de $d$ et $\Delta$ de la question 3. Alors $BH = \sqrt{(2-4)^2 + (5-(-1))^2} = \sqrt{4 + 36} = \sqrt{40} = 2\sqrt{5}$, ce qui confirme le résultat.

La distance demandée est donc
$$\mathrm{dist}(B,d) = 2\sqrt{5}.$$`,
          skills: ["Distance point-droite", "Formule", "Projection"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Projeté orthogonal et distance",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la droite $d$ d'équation $x + 2y - 6 = 0$ et le point $M(5\ ;\ 3)$. On note $H$ le projeté orthogonal de $M$ sur $d$.

On rappelle que la distance de $M(x_0\ ;\ y_0)$ à $d\colon ax + by + c = 0$ vaut $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$, que $H$ est le point d'intersection de $d$ avec la perpendiculaire à $d$ passant par $M$, et que $MH = \mathrm{dist}(M,d)$.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Quel est le projeté orthogonal $H$ de $M(5\ ;\ 3)$ sur la droite $d$ d'équation $x + 2y - 6 = 0$ ?`,
          options: [
            r`$H(4\ ;\ 1)$`,
            r`$H(2\ ;\ 2)$`,
            r`$H(6\ ;\ 0)$`,
            r`$H(3\ ;\ 2)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Un vecteur normal de $d$ est $\vec n(1\ ;\ 2)$. La perpendiculaire à $d$ passant par $M$ est donc dirigée par $\vec n$, et son point courant s'écrit
$$H = M + t\vec n = (5 + t\ ;\ 3 + 2t), \qquad t \in \mathbb{R}.$$
Imposons que $H$ appartienne à $d$ :
$$(5 + t) + 2(3 + 2t) - 6 = 0 \iff 5 + t + 6 + 4t - 6 = 0 \iff 5t + 5 = 0 \iff t = -1.$$
On obtient donc
$$H = (5 - 1\ ;\ 3 - 2) = (4\ ;\ 1).$$
Vérifions que $H \in d$ : $4 + 2\times 1 - 6 = 0$. De plus $\overrightarrow{MH} = (-1\ ;\ -2) = -\vec n$ est colinéaire à $\vec n$, donc $(MH) \perp d$.

Analysons les propositions :
- $H(4\ ;\ 1)$ est le point trouvé : proposition correcte ;
- $(2\ ;\ 2)$ appartient à $d$ ($2 + 4 - 6 = 0$) mais $\overrightarrow{MH} = (-3\ ;\ -1)$ n'est pas colinéaire à $\vec n(1\ ;\ 2)$ : ce n'est pas le projeté orthogonal ;
- $(6\ ;\ 0)$ appartient à $d$ ($6 + 0 - 6 = 0$) mais $\overrightarrow{MH} = (1\ ;\ -3)$ n'est pas colinéaire à $\vec n$ : faux ;
- $(3\ ;\ 2)$ n'appartient même pas à $d$ car $3 + 4 - 6 = 1 \neq 0$ : faux.

La bonne réponse est donc $H(4\ ;\ 1)$.`,
          skills: ["Projeté orthogonal", "Vecteur normal", "Équation de droite"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Calculer la distance $MH$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question précédente, $M(5\ ;\ 3)$ et $H(4\ ;\ 1)$, donc
$$\overrightarrow{MH} = (4 - 5\ ;\ 1 - 3) = (-1\ ;\ -2).$$
La longueur $MH$ vaut donc
$$MH = \sqrt{(-1)^2 + (-2)^2} = \sqrt{1 + 4} = \sqrt{5}.$$

**Contrôle par la formule de la distance à une droite.** Ici $a = 1$, $b = 2$, $c = -6$, et
$$|ax_M + by_M + c| = |1\times 5 + 2\times 3 - 6| = |5 + 6 - 6| = 5, \qquad \sqrt{a^2 + b^2} = \sqrt{1 + 4} = \sqrt{5}.$$
Ainsi,
$$\mathrm{dist}(M,d) = \frac{5}{\sqrt{5}} = \sqrt{5} = MH,$$
ce qui est cohérent avec le fait que $H$ est le projeté orthogonal de $M$ sur $d$. La distance demandée est
$$MH = \sqrt{5}.$$`,
          skills: ["Distance", "Projeté orthogonal", "Coordonnées"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Calculer la distance du point $N(0\ ;\ 0)$ à la droite $d$ d'équation $x + 2y - 6 = 0$.`,
          answer: { type: "numeric", value: 6 / Math.sqrt(5) },
          points: 1.5,
          solution: r`Appliquons la formule de la distance d'un point à une droite avec $N(0\ ;\ 0)$, $a = 1$, $b = 2$ et $c = -6$ :
$$\mathrm{dist}(N,d) = \frac{|1\times 0 + 2\times 0 - 6|}{\sqrt{1^2 + 2^2}} = \frac{|-6|}{\sqrt{5}} = \frac{6}{\sqrt{5}}.$$
On peut écrire ce résultat sans radical au dénominateur :
$$\frac{6}{\sqrt{5}} = \frac{6\sqrt{5}}{5}.$$

**Contrôle par le projeté orthogonal.** Le projeté orthogonal de $O$ sur $d$ est $K = O + t\vec n = (t\ ;\ 2t)$ avec $t + 4t - 6 = 0$, soit $t = \dfrac{6}{5}$. Ainsi $K\left(\dfrac{6}{5}\ ;\ \dfrac{12}{5}\right)$ et
$$OK = \sqrt{\left(\frac{6}{5}\right)^2 + \left(\frac{12}{5}\right)^2} = \sqrt{\frac{36 + 144}{25}} = \sqrt{\frac{180}{25}} = \frac{6\sqrt{5}}{5} = \frac{6}{\sqrt{5}}.$$
La distance demandée est donc
$$\mathrm{dist}(N,d) = \frac{6}{\sqrt{5}} = \frac{6\sqrt{5}}{5}.$$`,
          skills: ["Distance point-droite", "Projection", "Racine carrée"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Parmi les points suivants, lesquels appartiennent à la droite $d$ d'équation $x + 2y - 6 = 0$ ?`,
          options: [
            r`$A_1(2\ ;\ 2)$`,
            r`$A_2(0\ ;\ 3)$`,
            r`$A_3(4\ ;\ 2)$`,
            r`$A_4(1\ ;\ 3)$`,
            r`$A_5(6\ ;\ 0)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Un point $P(x\ ;\ y)$ appartient à $d$ si et seulement si $x + 2y - 6 = 0$. Testons chaque point.

**Point $A_1(2\ ;\ 2)$.** $2 + 2\times 2 - 6 = 2 + 4 - 6 = 0$. Donc $A_1 \in d$.

**Point $A_2(0\ ;\ 3)$.** $0 + 2\times 3 - 6 = 6 - 6 = 0$. Donc $A_2 \in d$.

**Point $A_3(4\ ;\ 2)$.** $4 + 2\times 2 - 6 = 4 + 4 - 6 = 2 \neq 0$. Donc $A_3 \notin d$.

**Point $A_4(1\ ;\ 3)$.** $1 + 2\times 3 - 6 = 1 + 6 - 6 = 1 \neq 0$. Donc $A_4 \notin d$.

**Point $A_5(6\ ;\ 0)$.** $6 + 2\times 0 - 6 = 6 - 6 = 0$. Donc $A_5 \in d$.

Les points de $d$ sont donc $A_1$, $A_2$ et $A_5$, c'est-à-dire les propositions 1, 2 et 5.`,
          skills: ["Appartenance", "Équation cartésienne", "Calcul"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équation développée d'un cercle et appartenance de points",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le cercle $\mathcal{C}$ d'équation
$$x^2 + y^2 - 6x + 2y - 6 = 0,$$
la droite $\Delta$ d'équation $2x - y + 3 = 0$ et les cinq points
$$P_1(3\ ;\ 3),\quad P_2(7\ ;\ -1),\quad P_3(0\ ;\ 1),\quad P_4(6\ ;\ 1),\quad P_5(3\ ;\ -5).$$
On rappelle que l'équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ s'écrit, en regroupant les carrés,
$$\left(x + \frac{\alpha}{2}\right)^2 + \left(y + \frac{\beta}{2}\right)^2 = \frac{\alpha^2 + \beta^2 - 4\gamma}{4}.$$`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Quels sont le centre $\Omega$ et le rayon $r$ du cercle $\mathcal{C}$ d'équation $x^2 + y^2 - 6x + 2y - 6 = 0$ ?`,
          options: [
            r`$\Omega(3\ ;\ -1)$ et $r = 4$`,
            r`$\Omega(-3\ ;\ 1)$ et $r = 4$`,
            r`$\Omega(3\ ;\ -1)$ et $r = 16$`,
            r`$\Omega(6\ ;\ -2)$ et $r = 4$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Regroupons les termes en $x$ et les termes en $y$ pour faire apparaître des carrés :
$$x^2 - 6x + y^2 + 2y - 6 = (x - 3)^2 - 9 + (y + 1)^2 - 1 - 6 = 0.$$
Ainsi,
$$(x - 3)^2 + (y + 1)^2 = 9 + 1 + 6 = 16.$$
Cette équation est de la forme $(x - x_\Omega)^2 + (y - y_\Omega)^2 = r^2$ avec $x_\Omega = 3$, $y_\Omega = -1$ et $r^2 = 16$. Le cercle $\mathcal{C}$ a donc pour centre $\Omega(3\ ;\ -1)$ et pour rayon $r = \sqrt{16} = 4$.

On pouvait aussi appliquer la formule du cours avec $\alpha = -6$, $\beta = 2$, $\gamma = -6$ : le centre est $\left(-\dfrac{\alpha}{2}\ ;\ -\dfrac{\beta}{2}\right) = (3\ ;\ -1)$ et $\delta = \alpha^2 + \beta^2 - 4\gamma = 36 + 4 + 24 = 64$, d'où $r = \dfrac{\sqrt{64}}{2} = 4$.

Analysons les propositions :
- $\Omega(3\ ;\ -1)$ et $r = 4$ : proposition correcte ;
- $\Omega(-3\ ;\ 1)$ et $r = 4$ : on a choisi les signes opposés pour le centre, donc faux ;
- $\Omega(3\ ;\ -1)$ et $r = 16$ : on a confondu $r$ et $r^2$, donc faux ;
- $\Omega(6\ ;\ -2)$ et $r = 4$ : le centre serait le double de celui trouvé, donc faux.

La bonne réponse est donc $\Omega(3\ ;\ -1)$ et $r = 4$.`,
          skills: ["Équation de cercle", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Calculer la distance du centre $\Omega(3\ ;\ -1)$ à la droite $\Delta$ d'équation $2x - y + 3 = 0$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(5) },
          points: 2,
          solution: r`La distance de $\Omega(x_\Omega\ ;\ y_\Omega)$ à la droite $\Delta\colon ax + by + c = 0$ vaut
$$\mathrm{dist}(\Omega,\Delta) = \frac{|ax_\Omega + by_\Omega + c|}{\sqrt{a^2 + b^2}}.$$
Ici $a = 2$, $b = -1$, $c = 3$, $x_\Omega = 3$ et $y_\Omega = -1$. Calculons le numérateur :
$$2\times 3 + (-1)\times(-1) + 3 = 6 + 1 + 3 = 10.$$
Le dénominateur vaut $\sqrt{2^2 + (-1)^2} = \sqrt{5}$. Ainsi,
$$\mathrm{dist}(\Omega,\Delta) = \frac{|10|}{\sqrt{5}} = \frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5}.$$

**Interprétation.** Comme $r = 4$ et $2\sqrt{5} \approx 4{,}47 > 4$, la distance de $\Omega$ à $\Delta$ est strictement supérieure au rayon : la droite $\Delta$ ne coupe pas le cercle $\mathcal{C}$ (elle est extérieure au cercle). La valeur demandée est
$$\mathrm{dist}(\Omega,\Delta) = 2\sqrt{5}.$$`,
          skills: ["Distance point-droite", "Cercle", "Position relative"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Parmi les points $P_1$, $P_2$, $P_3$, $P_4$ et $P_5$ suivants, lesquels appartiennent au cercle $\mathcal{C}$ ?`,
          options: [
            r`$P_1(3\ ;\ 3)$`,
            r`$P_2(7\ ;\ -1)$`,
            r`$P_3(0\ ;\ 1)$`,
            r`$P_4(6\ ;\ 1)$`,
            r`$P_5(3\ ;\ -5)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.5,
          solution: r`D'après la question 1, le cercle $\mathcal{C}$ a pour centre $\Omega(3\ ;\ -1)$ et pour rayon $4$, donc
$$M(x\ ;\ y) \in \mathcal{C} \iff (x - 3)^2 + (y + 1)^2 = 16 \iff \Omega M^2 = 16.$$
Testons chaque point en calculant $\Omega P_i^2 = (x_i - 3)^2 + (y_i + 1)^2$.

**Point $P_1(3\ ;\ 3)$.** $\Omega P_1^2 = (3-3)^2 + (3+1)^2 = 0 + 16 = 16$. Donc $P_1 \in \mathcal{C}$.

**Point $P_2(7\ ;\ -1)$.** $\Omega P_2^2 = (7-3)^2 + (-1+1)^2 = 16 + 0 = 16$. Donc $P_2 \in \mathcal{C}$.

**Point $P_3(0\ ;\ 1)$.** $\Omega P_3^2 = (0-3)^2 + (1+1)^2 = 9 + 4 = 13 \neq 16$. Donc $P_3 \notin \mathcal{C}$.

**Point $P_4(6\ ;\ 1)$.** $\Omega P_4^2 = (6-3)^2 + (1+1)^2 = 9 + 4 = 13 \neq 16$. Donc $P_4 \notin \mathcal{C}$.

**Point $P_5(3\ ;\ -5)$.** $\Omega P_5^2 = (3-3)^2 + (-5+1)^2 = 0 + (-4)^2 = 16$. Donc $P_5 \in \mathcal{C}$.

Les points qui appartiennent à $\mathcal{C}$ sont donc $P_1$, $P_2$ et $P_5$, c'est-à-dire les propositions 1, 2 et 5.`,
          skills: ["Appartenance", "Cercle", "Distance", "Test"],
        },
      ],
    },
  ],
};

export default exam;
