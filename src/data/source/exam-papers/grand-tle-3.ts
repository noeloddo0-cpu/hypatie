import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Terminale spécialité n°3 (type épreuve de spécialité).
 * Quatre exercices : suite récurrente avec racine carrée, fonction x² e^{-x} et intégration par parties,
 * géométrie dans l'espace (tétraèdre et orthogonalité), combinatoire et probabilités (tirage sans remise).
 */
export const grandTle3: Exam = {
  id: "grand-tle-3",
  levelId: "terminale",
  title: "Devoir type LLG / Henry-IV — Terminale spé n°3 (type épreuve de spécialité)",
  kind: "grand",
  durationMin: 240,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) et épreuve de spécialité : suite récurrente et convergence, étude de $x^2 e^{-x}$ et intégration par parties, géométrie dans l'espace, tirages combinatoires et probabilités. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites",
    "Intégration par parties",
    "Géométrie dans l'espace",
    "Probabilités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Suite récurrente et convergence",
      statement: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = \sqrt{u_n + 6}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On souhaite démontrer par récurrence que, pour tout $n \in \mathbb{N}$, on a $1 \leqslant u_n \leqslant 3$. Quelle est l'étape d'hérédité correcte ?`,
          options: [
            r`Si $1 \leqslant u_n \leqslant 3$, alors $7 \leqslant u_n + 6 \leqslant 9$, donc $\sqrt{7} \leqslant u_{n+1} \leqslant 3$, et en particulier $1 \leqslant u_{n+1} \leqslant 3$.`,
            r`Si $1 \leqslant u_n \leqslant 3$, alors $1 \leqslant u_n + 6 \leqslant 3$, donc $1 \leqslant u_{n+1} \leqslant 3$.`,
            r`Si $1 \leqslant u_n \leqslant 3$, alors $7 \leqslant u_n + 6 \leqslant 9$, donc $7 \leqslant u_{n+1} \leqslant 9$, et en particulier $1 \leqslant u_{n+1} \leqslant 3$.`,
            r`Si $1 \leqslant u_{n+1} \leqslant 3$, alors $7 \leqslant u_n + 6 \leqslant 9$, donc $1 \leqslant u_n \leqslant 3$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`**Initialisation.** Pour $n = 0$, $u_0 = 1$, donc $1 \leqslant u_0 \leqslant 3$ : la propriété est vraie au rang $0$.

**Hérédité.** Supposons que, pour un certain $n \in \mathbb{N}$, on ait $1 \leqslant u_n \leqslant 3$. En ajoutant $6$ à chaque membre, on obtient $7 \leqslant u_n + 6 \leqslant 9$. La fonction $x \mapsto \sqrt{x}$ étant strictement croissante sur $[0, +\infty[$, on en déduit
$$\sqrt{7} \leqslant \sqrt{u_n + 6} \leqslant \sqrt{9}, \quad \text{soit} \quad \sqrt{7} \leqslant u_{n+1} \leqslant 3.$$
Or $\sqrt{7} \geqslant 1$, donc $1 \leqslant u_{n+1} \leqslant 3$ : la propriété est vraie au rang $n+1$.

**Conclusion.** Par le principe de récurrence, $1 \leqslant u_n \leqslant 3$ pour tout $n \in \mathbb{N}$.

La deuxième proposition est fausse car elle ajoute $6$ aux bornes d'un encadrement sans en tenir compte ; la troisième oublie la racine carrée ; la quatrième inverse l'implication. La bonne réponse est donc la première proposition.`,
          skills: ["Suites", "Récurrence", "Racine carrée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`1) Montrer que, pour tout $n \in \mathbb{N}$,
$$u_{n+1}^2 - u_n^2 = 6 + u_n - u_n^2.$$
2) En posant $x = u_n$, donner une expression factorisée de $u_{n+1}^2 - u_n^2$ en fonction de $x$.
3) En déduire que la suite $(u_n)$ est croissante.`,
          answer: { type: "expression", expected: "-(x-3)*(x+2)" },
          points: 1.25,
          solution: r`**1)** Pour tout $n \in \mathbb{N}$, $u_n + 6 \geqslant 0$, donc $u_{n+1}^2 = \left(\sqrt{u_n + 6}\right)^2 = u_n + 6$. En soustrayant $u_n^2$ :
$$u_{n+1}^2 - u_n^2 = u_n + 6 - u_n^2 = 6 + u_n - u_n^2.$$

**2)** En posant $x = u_n$, on a $6 + x - x^2 = -(x^2 - x - 6)$. Or $(x - 3)(x + 2) = x^2 - x - 6$, donc
$$6 + x - x^2 = -(x - 3)(x + 2) = (3 - x)(x + 2).$$
Une expression factorisée est donc $-(x-3)(x+2)$.

**3)** D'après la question 1, $1 \leqslant u_n \leqslant 3$ pour tout $n$. Ainsi $3 - u_n \geqslant 0$ et $u_n + 2 \geqslant 3 > 0$, donc
$$u_{n+1}^2 - u_n^2 = (3 - u_n)(u_n + 2) \geqslant 0.$$
Comme $u_n > 0$ et $u_{n+1} > 0$, la comparaison des carrés donne $u_{n+1} \geqslant u_n$. La suite $(u_n)$ est donc croissante.`,
          skills: ["Suites", "Factorisation", "Sens de variation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. Donner la valeur exacte de $\ell$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 1, la suite $(u_n)$ est majorée par $3$ ; d'après la question 2, elle est croissante. Par le théorème de convergence monotone, elle converge donc vers un réel $\ell$.

Pour tout $n$, $1 \leqslant u_n \leqslant 3$, donc à la limite $1 \leqslant \ell \leqslant 3$ (en particulier $\ell \geqslant 0$). La fonction $x \mapsto \sqrt{x + 6}$ est continue sur $[0, +\infty[$, donc en passant à la limite dans l'égalité $u_{n+1} = \sqrt{u_n + 6}$ :
$$\ell = \sqrt{\ell + 6}.$$
En élevant au carré (les deux membres étant positifs) : $\ell^2 = \ell + 6$, soit
$$\ell^2 - \ell - 6 = 0, \quad \text{c'est-à-dire} \quad (\ell - 3)(\ell + 2) = 0.$$
Ainsi $\ell = 3$ ou $\ell = -2$. Comme $\ell \geqslant 1$, on exclut $\ell = -2$. Conclusion : $\ell = 3$.`,
          skills: ["Suites", "Convergence monotone", "Point fixe"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`1) Montrer que, pour tout $n \in \mathbb{N}$,
$$3 - u_{n+1} = \frac{3 - u_n}{3 + u_{n+1}}.$$
2) En déduire que, pour tout $n \in \mathbb{N}$, $0 \leqslant 3 - u_n \leqslant 2 \times \left(\dfrac{1}{4}\right)^n$.
3) Quel est le plus petit entier $N$ tel que $2 \times \left(\dfrac{1}{4}\right)^n \leqslant 10^{-3}$ pour tout $n \geqslant N$ ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`**1)** On remarque que $9 - u_{n+1}^2 = 9 - (u_n + 6) = 3 - u_n$. Or, par différence de deux carrés,
$$9 - u_{n+1}^2 = (3 - u_{n+1})(3 + u_{n+1}).$$
Comme $u_{n+1} \geqslant 1$, on a $3 + u_{n+1} \geqslant 4 > 0$ ; en divisant :
$$3 - u_{n+1} = \frac{3 - u_n}{3 + u_{n+1}}.$$

**2)** Pour tout $n$, $3 - u_n \geqslant 0$ (question 1) et $3 + u_{n+1} \geqslant 4$, donc
$$0 \leqslant 3 - u_{n+1} = \frac{3 - u_n}{3 + u_{n+1}} \leqslant \frac{3 - u_n}{4}.$$
Une récurrence immédiate (initialisation : $3 - u_0 = 2$) donne alors
$$0 \leqslant 3 - u_n \leqslant \frac{2}{4^n} = 2 \times \left(\frac{1}{4}\right)^n.$$

**3)** On cherche le plus petit entier $N$ tel que $2 \times \left(\dfrac{1}{4}\right)^n \leqslant 10^{-3}$ pour tout $n \geqslant N$. Cette inégalité équivaut à
$$4^n \geqslant 2 \times 10^3 = 2000.$$
Or $4^5 = 1024 < 2000$ et $4^6 = 4096 \geqslant 2000$. La suite $(4^n)$ étant croissante, le plus petit entier convenable est donc $N = 6$. Ainsi, pour tout $n \geqslant 6$, $0 \leqslant 3 - u_n \leqslant 10^{-3}$.`,
          skills: ["Suites", "Récurrence", "Inégalités"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de $f(x) = x^2 e^{-x}$ et intégration",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = x^2 e^{-x},$$
et $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On rappelle que, pour tout entier naturel $n$, $\lim_{x \to +\infty} x^n e^{-x} = 0$ (croissances comparées).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et que, pour tout $x \in \mathbb{R}$,
$$f'(x) = (2x - x^2)e^{-x}.$$
Donner une expression factorisée de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x*(2-x)*exp(-x)" },
          points: 1.25,
          solution: r`La fonction $x \mapsto x^2$ est dérivable sur $\mathbb{R}$, et la fonction $x \mapsto e^{-x}$ est dérivable sur $\mathbb{R}$ de dérivée $x \mapsto -e^{-x}$. Par produit, $f$ est dérivable sur $\mathbb{R}$ et, pour tout $x \in \mathbb{R}$,
$$f'(x) = 2x\,e^{-x} + x^2 \times (-e^{-x}) = (2x - x^2)e^{-x} = x(2 - x)e^{-x}.$$
Une expression factorisée est donc $x(2-x)e^{-x}$.

Comme $e^{-x} > 0$ pour tout réel $x$, le signe de $f'(x)$ est celui de $x(2 - x)$. Sur $[0, +\infty[$, $f'(x) \geqslant 0$ sur $[0, 2]$, $f'(x) \leqslant 0$ sur $[2, +\infty[$, et $f'(x) = 0$ en $x = 0$ et $x = 2$.`,
          skills: ["Dérivation", "Exponentielle", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Dresser le tableau de variations de $f$ sur $[0, +\infty[$, en justifiant la limite $\lim_{x \to +\infty} f(x)$ (on utilisera les croissances comparées) et la valeur de $f(0)$. En déduire la valeur exacte du maximum de $f$ sur $[0, +\infty[$.`,
          answer: { type: "numeric", value: 4 * Math.exp(-2) },
          points: 1.25,
          solution: r`On a $f(0) = 0^2 e^0 = 0$. De plus, par croissances comparées ($n = 2$),
$$\lim_{x \to +\infty} f(x) = \lim_{x \to +\infty} x^2 e^{-x} = 0.$$
D'après la question 1, $f'(x) = x(2 - x)e^{-x}$ : sur $]0, 2[$, $f'(x) > 0$ donc $f$ est strictement croissante ; sur $]2, +\infty[$, $f'(x) < 0$ donc $f$ est strictement décroissante.

Tableau de variations sur $[0, +\infty[$ :
- $f$ croît de $f(0) = 0$ jusqu'à $f(2) = 2^2 e^{-2} = 4e^{-2}$ ;
- puis $f$ décroît de $4e^{-2}$ vers $0$ quand $x \to +\infty$.

La fonction $f$ admet donc un maximum sur $[0, +\infty[$, atteint en $x = 2$, égal à
$$f(2) = 4e^{-2} = \frac{4}{e^2} \approx 0{,}541.$$
Conclusion : le maximum de $f$ sur $[0, +\infty[$ vaut $4e^{-2}$.`,
          skills: ["Variations", "Croissances comparées", "Maximum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une primitive $F$ de $f$ sur $\mathbb{R}$ (on pourra procéder à deux intégrations par parties). Donner l'expression de $F(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-(x^2+2*x+2)*exp(-x)" },
          points: 1.25,
          solution: r`Effectuons deux intégrations par parties. Posons d'abord $u(x) = x^2$ et $v'(x) = e^{-x}$, d'où $u'(x) = 2x$ et $v(x) = -e^{-x}$ :
$$\int x^2 e^{-x}\,\mathrm{d}x = -x^2 e^{-x} + 2\int x e^{-x}\,\mathrm{d}x.$$
Pour l'intégrale restante, posons $u(x) = x$ et $v'(x) = e^{-x}$, d'où $u'(x) = 1$ et $v(x) = -e^{-x}$ :
$$\int x e^{-x}\,\mathrm{d}x = -x e^{-x} + \int e^{-x}\,\mathrm{d}x = -x e^{-x} - e^{-x} = -(x + 1)e^{-x}.$$
En reportant :
$$F(x) = -x^2 e^{-x} - 2(x + 1)e^{-x} = -(x^2 + 2x + 2)e^{-x}.$$
Vérification : en dérivant $F$ comme produit, avec $P(x) = -(x^2 + 2x + 2)$ et $P'(x) = -(2x + 2)$,
$$F'(x) = (P'(x) - P(x))e^{-x} = (-2x - 2 + x^2 + 2x + 2)e^{-x} = x^2 e^{-x} = f(x).$$
Donc $F(x) = -(x^2+2x+2)e^{-x}$ est une primitive de $f$ sur $\mathbb{R}$.`,
          skills: ["Primitives", "Intégration par parties"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En déduire la valeur exacte de
$$I = \int_0^1 x^2 e^{-x}\,\mathrm{d}x.$$`,
          answer: { type: "numeric", value: 2 - 5 * Math.exp(-1) },
          points: 1.25,
          solution: r`La fonction $f$ est continue sur $[0, 1]$ et $F$ en est une primitive, donc par le théorème fondamental de l'analyse :
$$I = \int_0^1 x^2 e^{-x}\,\mathrm{d}x = F(1) - F(0).$$
Or $F(1) = -(1^2 + 2 \times 1 + 2)e^{-1} = -5e^{-1}$ et $F(0) = -(0 + 0 + 2)e^0 = -2$. Ainsi
$$I = -5e^{-1} - (-2) = 2 - 5e^{-1} = 2 - \frac{5}{e}.$$
Conclusion : $I = 2 - 5e^{-1} \approx 0{,}1606$. On vérifie que $I \geqslant 0$, ce qui est cohérent puisque $f(x) = x^2 e^{-x} \geqslant 0$ sur $[0, 1]$.`,
          skills: ["Intégrales", "Primitives", "Exponentielle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Géométrie dans l'espace",
      statement: r`L'espace est muni d'un repère orthonormé $(O; \vec{i}, \vec{j}, \vec{k})$. On considère les points
$$A(1; 0; 0), \quad B(0; 1; 0), \quad C(0; 0; 1), \quad S(1; 1; 1).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`1) Montrer que les points $A$, $B$ et $C$ définissent un plan $(ABC)$ dont on donnera une équation cartésienne.
2) Montrer que la droite $(OS)$ est orthogonale au plan $(ABC)$.
3) En déduire que $(OS)$ et $(ABC)$ se coupent au point $H\left(\dfrac{1}{3}; \dfrac{1}{3}; \dfrac{1}{3}\right)$, puis calculer la valeur exacte de la distance $SH$.`,
          answer: { type: "numeric", value: (2 * Math.sqrt(3)) / 3 },
          points: 1.25,
          solution: r`**1)** Les vecteurs $\overrightarrow{AB}(-1; 1; 0)$ et $\overrightarrow{AC}(-1; 0; 1)$ ne sont pas colinéaires (leurs deux premières coordonnées $(-1; 1)$ et $(-1; 0)$ ne sont pas proportionnelles). Les points $A$, $B$ et $C$ ne sont donc pas alignés et définissent un unique plan $(ABC)$.

Soit $\vec{n}(1; 1; 1)$. On a $\vec{n} \cdot \overrightarrow{AB} = -1 + 1 + 0 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -1 + 0 + 1 = 0$, donc $\vec{n}$ est un vecteur normal au plan $(ABC)$. Ce plan passe par $A(1; 0; 0)$, donc une équation cartésienne est
$$1(x - 1) + 1(y - 0) + 1(z - 0) = 0, \quad \text{soit} \quad x + y + z - 1 = 0.$$

**2)** Le vecteur $\overrightarrow{OS}(1; 1; 1)$ est égal au vecteur normal $\vec{n}$ : il est donc orthogonal au plan $(ABC)$. Ainsi la droite $(OS)$ est orthogonale au plan $(ABC)$.

**3)** Un point de $(OS)$ s'écrit $M(t; t; t)$. Il appartient à $(ABC)$ si et seulement si $t + t + t - 1 = 0$, c'est-à-dire $t = \dfrac{1}{3}$. Le point d'intersection est donc $H\left(\dfrac{1}{3}; \dfrac{1}{3}; \dfrac{1}{3}\right)$. Enfin
$$SH = \sqrt{\left(1 - \frac{1}{3}\right)^2 + \left(1 - \frac{1}{3}\right)^2 + \left(1 - \frac{1}{3}\right)^2} = \sqrt{3 \times \frac{4}{9}} = \sqrt{\frac{4}{3}} = \frac{2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}.$$
Conclusion : $SH = \dfrac{2\sqrt{3}}{3}$.`,
          skills: ["Géométrie dans l'espace", "Plan", "Orthogonalité", "Distance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`1) Montrer que le triangle $ABC$ est équilatéral de côté $\sqrt{2}$ et calculer son aire $\mathcal{A}$.
2) En déduire le volume $V$ du tétraèdre $SABC$.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.25,
          solution: r`**1)** On a
$$AB^2 = (-1)^2 + 1^2 + 0^2 = 2, \quad BC^2 = 0^2 + (-1)^2 + 1^2 = 2, \quad CA^2 = 1^2 + 0^2 + (-1)^2 = 2.$$
Donc $AB = BC = CA = \sqrt{2}$ : le triangle $ABC$ est équilatéral de côté $\sqrt{2}$. Son aire vaut
$$\mathcal{A} = \frac{\sqrt{3}}{4} \times AB^2 = \frac{\sqrt{3}}{4} \times 2 = \frac{\sqrt{3}}{2}.$$

**2)** La droite $(OS)$ est orthogonale au plan $(ABC)$ et coupe ce plan en $H$ : $H$ est donc le projeté orthogonal de $S$ sur $(ABC)$, et la hauteur du tétraèdre $SABC$ issue de $S$ vaut $SH = \dfrac{2\sqrt{3}}{3}$. Ainsi
$$V = \frac{1}{3} \times \mathcal{A} \times SH = \frac{1}{3} \times \frac{\sqrt{3}}{2} \times \frac{2\sqrt{3}}{3} = \frac{1}{3} \times 1 = \frac{1}{3}.$$
Conclusion : le volume du tétraèdre $SABC$ est $V = \dfrac{1}{3}$ (unités de volume).`,
          skills: ["Géométrie dans l'espace", "Produit scalaire", "Volume"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Les droites $(SA)$ et $(BC)$ sont orthogonales.`,
            r`Le triangle $SAB$ est équilatéral.`,
            r`Le point $H$ est le centre de gravité du triangle $ABC$.`,
            r`La droite $(SA)$ est perpendiculaire au plan $(ABC)$.`,
            r`Le point $S$ est le symétrique de $O$ par rapport à $H$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`Examinons chaque proposition.

- **Première proposition (vraie).** $\overrightarrow{SA} = A - S = (0; -1; -1)$ et $\overrightarrow{BC} = C - B = (0; -1; 1)$. Leur produit scalaire vaut $\overrightarrow{SA} \cdot \overrightarrow{BC} = 0 + 1 - 1 = 0$, donc les droites $(SA)$ et $(BC)$ sont orthogonales.
- **Deuxième proposition (vraie).** $SA^2 = 0^2 + (-1)^2 + (-1)^2 = 2$, $SB^2 = (-1)^2 + 0^2 + (-1)^2 = 2$ et $AB^2 = 2$. Ainsi $SA = SB = AB = \sqrt{2}$ : le triangle $SAB$ est équilatéral.
- **Troisième proposition (vraie).** Le point $\dfrac{1}{3}(A + B + C)$ a pour coordonnées $\left(\dfrac{1}{3}; \dfrac{1}{3}; \dfrac{1}{3}\right)$, donc $H = \dfrac{1}{3}(A + B + C)$ est l'isobarycentre du triangle $ABC$, c'est-à-dire son centre de gravité.
- **Quatrième proposition (fausse).** $\overrightarrow{SA}(0; -1; -1)$ n'est pas colinéaire au vecteur normal $\vec{n}(1; 1; 1)$ du plan $(ABC)$ : en effet $\overrightarrow{SA} \cdot \vec{n} = 0 - 1 - 1 = -2 \neq 0$. La droite $(SA)$ n'est pas perpendiculaire au plan $(ABC)$.
- **Cinquième proposition (fausse).** Le symétrique de $O$ par rapport à $H$ est le point $O' = 2H - O = \left(\dfrac{2}{3}; \dfrac{2}{3}; \dfrac{2}{3}\right)$, différent de $S(1; 1; 1)$.

Conclusion : seules les trois premières propositions sont vraies.`,
          skills: ["Géométrie dans l'espace", "Orthogonalité", "Barycentre"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On cherche les points $\Omega$ de l'espace équidistants de $A$, $B$, $C$ et $S$, c'est-à-dire tels que $\Omega A = \Omega B = \Omega C = \Omega S$.
1) Justifier que, si un tel point $\Omega$ existe, alors $\Omega$ appartient à la droite $(OS)$.
2) Montrer qu'il existe un unique point $\Omega$ vérifiant $\Omega A = \Omega B = \Omega C = \Omega S$ et préciser ses coordonnées.
3) Donner la valeur exacte de la distance commune $r = \Omega A$.`,
          answer: { type: "numeric", value: Math.sqrt(3) / 2 },
          points: 1.25,
          solution: r`**1)** Soit $\Omega(x; y; z)$ un point de l'espace. Les égalités $\Omega A^2 = \Omega B^2$ et $\Omega A^2 = \Omega C^2$ donnent respectivement
$$(x - 1)^2 + y^2 + z^2 = x^2 + (y - 1)^2 + z^2 \iff -2x + 1 = -2y + 1 \iff x = y,$$
$$(x - 1)^2 + y^2 + z^2 = x^2 + y^2 + (z - 1)^2 \iff -2x + 1 = -2z + 1 \iff x = z.$$
Ainsi $\Omega = (t; t; t)$ pour un certain réel $t$ : le point $\Omega$ appartient bien à la droite $(OS)$.

**2)** Avec $\Omega(t; t; t)$ :
$$\Omega A^2 = (t - 1)^2 + t^2 + t^2 = 3t^2 - 2t + 1, \qquad \Omega S^2 = 3(t - 1)^2 = 3t^2 - 6t + 3.$$
L'égalité $\Omega A = \Omega S$ équivaut à $\Omega A^2 = \Omega S^2$, soit
$$3t^2 - 2t + 1 = 3t^2 - 6t + 3 \iff 4t = 2 \iff t = \frac{1}{2}.$$
Il existe donc un unique point $\Omega\left(\dfrac{1}{2}; \dfrac{1}{2}; \dfrac{1}{2}\right)$. Pour ce point, $\Omega A^2 = \Omega B^2 = \Omega C^2 = \left(-\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{2}\right)^2 = \dfrac{3}{4}$ et $\Omega S^2 = 3 \times \left(\dfrac{1}{2}\right)^2 = \dfrac{3}{4}$ : les quatre distances sont bien égales.

**3)** La distance commune vaut
$$r = \Omega A = \sqrt{\frac{3}{4}} = \frac{\sqrt{3}}{2}.$$
Conclusion : $\Omega\left(\dfrac{1}{2}; \dfrac{1}{2}; \dfrac{1}{2}\right)$ et $r = \dfrac{\sqrt{3}}{2}$.`,
          skills: ["Géométrie dans l'espace", "Distances", "Système d'équations"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Tirages combinatoires et probabilités",
      statement: r`Une urne contient $6$ boules rouges et $4$ boules blanches, indiscernables au toucher. On tire simultanément $3$ boules de l'urne. On note $X$ la variable aléatoire égale au nombre de boules rouges tirées. Tous les tirages sont supposés équiprobables et les résultats seront donnés sous forme de fractions irréductibles.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le nombre total de tirages possibles, puis la probabilité $P(X = 3)$.`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1,
          solution: r`Un tirage simultané de $3$ boules parmi $10$ est une combinaison de $3$ boules parmi $10$ : il y a donc
$$\binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$$
tirages possibles.

L'événement $(X = 3)$ signifie que les trois boules tirées sont rouges : il y a $\binom{6}{3} = \dfrac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$ tirages favorables. Ainsi
$$P(X = 3) = \frac{20}{120} = \frac{1}{6}.$$
Conclusion : $P(X = 3) = \dfrac{1}{6}$.`,
          skills: ["Combinatoire", "Combinaisons", "Probabilités"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Sachant que le tirage ne contient pas trois boules rouges (c'est-à-dire $X \leqslant 2$), quelle est la probabilité qu'il contienne exactement deux boules rouges ?`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.5,
          solution: r`Commençons par calculer $P(X = 2)$. L'événement $(X = 2)$ consiste à choisir $2$ boules rouges parmi $6$ et $1$ boule blanche parmi $4$, d'où $\binom{6}{2} \times \binom{4}{1} = 15 \times 4 = 60$ tirages favorables. Donc
$$P(X = 2) = \frac{60}{120} = \frac{1}{2}.$$
De plus, $(X \leqslant 2)$ est l'événement contraire de $(X = 3)$, donc
$$P(X \leqslant 2) = 1 - P(X = 3) = 1 - \frac{1}{6} = \frac{5}{6}.$$
La probabilité conditionnelle cherchée est
$$P(X = 2 \mid X \leqslant 2) = \frac{P\big((X = 2) \cap (X \leqslant 2)\big)}{P(X \leqslant 2)} = \frac{P(X = 2)}{P(X \leqslant 2)} = \frac{1/2}{5/6} = \frac{1}{2} \times \frac{6}{5} = \frac{3}{5}.$$
Conclusion : sachant que le tirage ne contient pas trois boules rouges, la probabilité qu'il contienne exactement deux boules rouges est $\dfrac{3}{5}$.`,
          skills: ["Probabilités conditionnelles", "Combinaisons"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$X$ suit une loi binomiale de paramètres $n = 3$ et $p = \dfrac{3}{5}$.`,
            r`$P(X = 0) = \dfrac{1}{30}$.`,
            r`$P(X \geqslant 1) = \dfrac{29}{30}$.`,
            r`$E(X) = \dfrac{3}{5}$.`,
            r`Si les tirages étaient effectués avec remise, $X$ suivrait une loi binomiale de paramètres $n = 3$ et $p = \dfrac{3}{5}$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 4] },
          points: 1.25,
          solution: r`Étudions chaque proposition.

- **Première proposition (fausse).** Les tirages sont simultanés, donc effectués sans remise : les trois épreuves ne sont pas indépendantes et $X$ ne suit pas une loi binomiale. Par exemple, $P(X = 3) = \dfrac{1}{6} \neq \left(\dfrac{3}{5}\right)^3 = \dfrac{27}{125}$.
- **Deuxième proposition (vraie).** $P(X = 0) = \dfrac{\binom{4}{3}}{\binom{10}{3}} = \dfrac{4}{120} = \dfrac{1}{30}$.
- **Troisième proposition (vraie).** L'événement $(X \geqslant 1)$ est le contraire de $(X = 0)$, donc $P(X \geqslant 1) = 1 - \dfrac{1}{30} = \dfrac{29}{30}$.
- **Quatrième proposition (fausse).** La loi de $X$ est donnée par $P(X = 0) = \dfrac{1}{30}$, $P(X = 1) = \dfrac{\binom{6}{1}\binom{4}{2}}{120} = \dfrac{36}{120} = \dfrac{3}{10}$, $P(X = 2) = \dfrac{1}{2}$ et $P(X = 3) = \dfrac{1}{6}$. Donc $E(X) = 0 \times \dfrac{1}{30} + 1 \times \dfrac{3}{10} + 2 \times \dfrac{1}{2} + 3 \times \dfrac{1}{6} = \dfrac{3}{10} + 1 + \dfrac{1}{2} = \dfrac{9}{5} \neq \dfrac{3}{5}$.
- **Cinquième proposition (vraie).** Avec remise, chaque tirage est indépendant des autres et la probabilité de tirer une boule rouge vaut $\dfrac{6}{10} = \dfrac{3}{5}$ à chaque fois : $X$ suivrait alors la loi binomiale de paramètres $n = 3$ et $p = \dfrac{3}{5}$.

Conclusion : seules les deuxième, troisième et cinquième propositions sont vraies.`,
          skills: ["Probabilités", "Loi binomiale", "Espérance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Établir la loi de probabilité de $X$, puis calculer son espérance $E(X)$. Donner la valeur exacte de $E(X)$.`,
          answer: { type: "numeric", value: 9 / 5 },
          points: 1.25,
          solution: r`Établissons la loi de $X$. Les valeurs possibles de $X$ sont $0$, $1$, $2$ et $3$, et
$$P(X = 0) = \frac{\binom{4}{3}}{120} = \frac{4}{120} = \frac{1}{30}, \qquad P(X = 1) = \frac{\binom{6}{1}\binom{4}{2}}{120} = \frac{6 \times 6}{120} = \frac{3}{10},$$
$$P(X = 2) = \frac{\binom{6}{2}\binom{4}{1}}{120} = \frac{15 \times 4}{120} = \frac{1}{2}, \qquad P(X = 3) = \frac{\binom{6}{3}}{120} = \frac{20}{120} = \frac{1}{6}.$$
On vérifie que $\dfrac{1}{30} + \dfrac{3}{10} + \dfrac{1}{2} + \dfrac{1}{6} = \dfrac{1 + 9 + 15 + 5}{30} = 1$.

L'espérance de $X$ est alors
$$E(X) = \sum_{k=0}^{3} k\,P(X = k) = 0 \times \frac{1}{30} + 1 \times \frac{3}{10} + 2 \times \frac{1}{2} + 3 \times \frac{1}{6} = \frac{3}{10} + 1 + \frac{1}{2} = \frac{3 + 10 + 5}{10} = \frac{18}{10} = \frac{9}{5}.$$

Autre méthode : pour $i \in \{1; 2; 3\}$, notons $X_i$ la variable valant $1$ si la $i$-ième boule tirée est rouge et $0$ sinon. Par symétrie, $P(X_i = 1) = \dfrac{6}{10} = \dfrac{3}{5}$, donc $E(X_i) = \dfrac{3}{5}$. Par linéarité de l'espérance, $E(X) = E(X_1) + E(X_2) + E(X_3) = 3 \times \dfrac{3}{5} = \dfrac{9}{5}$. Conclusion : $E(X) = \dfrac{9}{5}$.`,
          skills: ["Probabilités", "Loi de probabilité", "Espérance"],
        },
      ],
    },
  ],
};
