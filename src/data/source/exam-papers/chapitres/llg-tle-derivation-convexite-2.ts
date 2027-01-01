import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et convexité n°2.
 * Trois exercices : dérivées successives d'une fraction rationnelle (6,5 pts) ;
 * optimisation du volume et de l'aire d'un cylindre (6,5 pts) ;
 * concavité de la fonction sinus, tangente et inégalités (7 pts).
 * Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-tle-derivation-convexite-2",
  levelId: "terminale",
  chapterId: "tle-derivation-convexite",
  title: "Devoir type LLG / Henry-IV — Dérivation et convexité (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivées successives d'une fraction rationnelle et points d'inflexion, optimisation de l'aire d'un cylindre de volume fixé, concavité du sinus et inégalités. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dérivée seconde",
    "Convexité",
    "Optimisation",
    "Inégalités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivées successives et points d'inflexion d'une fraction rationnelle",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=\frac{x^2-1}{x^2+1}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est de calculer les deux premières dérivées de $f$ et d'en déduire sa convexité et ses points d'inflexion.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*x/(x^2+1)^2", variable: "x" },
          points: 1.5,
          solution: r`Le dénominateur $x^2+1$ est strictement positif pour tout réel $x$, donc ne s'annule pas sur $\mathbb{R}$. Les fonctions $x\mapsto x^2-1$ et $x\mapsto x^2+1$ sont des polynômes dérivables sur $\mathbb{R}$ : $f$ est donc dérivable sur $\mathbb{R}$ comme quotient de fonctions dérivables dont le dénominateur ne s'annule pas.

Pour tout réel $x$, la règle du quotient donne
$$f'(x)=\frac{(2x)(x^2+1)-(x^2-1)(2x)}{(x^2+1)^2}.$$
Développons le numérateur :
$$(2x)(x^2+1)-(x^2-1)(2x)=2x^3+2x-2x^3+2x=4x.$$
Ainsi, pour tout réel $x$,
$$f'(x)=\frac{4x}{(x^2+1)^2}.$$
**Réponse :** $f'(x)=\dfrac{4x}{(x^2+1)^2}$.`,
          skills: ["Dérivée d'un quotient", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f'$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*(1-3*x^2)/(x^2+1)^3", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto 4x$ est dérivable sur $\mathbb{R}$ et $x\mapsto(x^2+1)^2$ est dérivable et strictement positive sur $\mathbb{R}$. Donc $f'$ est dérivable sur $\mathbb{R}$ comme quotient, et pour tout réel $x$,
$$f''(x)=4\times\frac{1\times(x^2+1)^2-x\times 2(x^2+1)\times 2x}{(x^2+1)^4}.$$
Factorisons par $(x^2+1)$ au numérateur :
$$f''(x)=\frac{4(x^2+1)\bigl[(x^2+1)-4x^2\bigr]}{(x^2+1)^4}=\frac{4(1-3x^2)}{(x^2+1)^3}.$$
**Réponse :** $f''(x)=\dfrac{4(1-3x^2)}{(x^2+1)^3}$.`,
          skills: ["Dérivée seconde", "Dérivée d'un quotient", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f''(x)$ sur $\mathbb{R}$ et dresser le tableau de signes de $f''$. En déduire la convexité de $f$ et montrer que $\mathcal{C}$ admet deux points d'inflexion symétriques par rapport à l'axe des ordonnées. Donner l'ordonnée commune de ces deux points d'inflexion.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 1.75,
          solution: r`Pour tout réel $x$, le dénominateur $(x^2+1)^3$ est strictement positif et le facteur $4$ aussi : le signe de $f''(x)$ est donc celui de $1-3x^2$. Or
$$1-3x^2=0\iff x^2=\frac13\iff x=-\frac{1}{\sqrt3}\ \text{ou}\ x=\frac{1}{\sqrt3}.$$
Le trinôme $1-3x^2$ est du signe de l'opposé de $x^2$ coefficient, donc positif entre les racines et négatif à l'extérieur :
$$\begin{array}{c|ccccc}
x & -\infty & & -\frac{1}{\sqrt3} & & \frac{1}{\sqrt3} & & +\infty \\ \hline
f''(x) & & - & 0 & + & 0 & - & \\
\end{array}$$
Ainsi, $f$ est convexe sur $\left[-\dfrac{1}{\sqrt3}\,;\,\dfrac{1}{\sqrt3}\right]$ et concave sur $\left]-\infty\,;\,-\dfrac{1}{\sqrt3}\right]$ et sur $\left[\dfrac{1}{\sqrt3}\,;\,+\infty\right[$.

La dérivée seconde s'annule en changeant de signe en $x=-\dfrac{1}{\sqrt3}$ et en $x=\dfrac{1}{\sqrt3}$ : la courbe $\mathcal{C}$ admet donc exactement deux points d'inflexion. De plus $f$ est paire, donc ces deux points sont symétriques par rapport à l'axe des ordonnées.

Calculons leur ordonnée commune. Posons $x^2=\dfrac13$ :
$$f(x)=\frac{\frac13-1}{\frac13+1}=\frac{-\frac23}{\frac43}=-\frac12.$$
**Réponse :** l'ordonnée commune des deux points d'inflexion vaut $-\dfrac12$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Parité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide de l'étude précédente, sur quel intervalle la fonction $f$ est-elle convexe ?`,
          options: [
            r`$\left[-\dfrac{1}{\sqrt3}\,;\,\dfrac{1}{\sqrt3}\right]$`,
            r`$\left]-\infty\,;\,-\dfrac{1}{\sqrt3}\right]\cup\left[\dfrac{1}{\sqrt3}\,;\,+\infty\right[$`,
            r`$[-1\,;\,1]$`,
            r`$[0\,;\,+\infty[$`,
            r`$\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`D'après la question 3, $f''(x)\geqslant 0$ si et seulement si $1-3x^2\geqslant 0$, c'est-à-dire $x^2\leqslant\dfrac13$, ce qui équivaut à
$$-\frac{1}{\sqrt3}\leqslant x\leqslant\frac{1}{\sqrt3}.$$
La fonction $f$ est donc convexe sur $\left[-\dfrac{1}{\sqrt3}\,;\,\dfrac{1}{\sqrt3}\right]$ : la première proposition est correcte.

Les autres propositions sont fausses : sur $\left]-\infty\,;\,-\dfrac{1}{\sqrt3}\right]$ et sur $\left[\dfrac{1}{\sqrt3}\,;\,+\infty\right[$, on a $f''\leqslant 0$, donc $f$ y est concave et non convexe ; en particulier $f''(1)=\dfrac{4(1-3)}{2^3}=-1<0$, donc $f$ n'est ni convexe sur $[-1\,;\,1]$, ni sur $[0\,;\,+\infty[$, ni sur $\mathbb{R}$.
**Réponse :** $\left[-\dfrac{1}{\sqrt3}\,;\,\dfrac{1}{\sqrt3}\right]$ (proposition 1).`,
          skills: ["Convexité", "Signe de la dérivée seconde", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Optimisation de l'aire totale d'un cylindre de volume fixé",
      statement: r`On considère un cylindre de révolution de rayon $r>0$ et de hauteur $h>0$, exprimés en centimètres, dont le volume est fixé égal à
$$V=16\pi\ \text{cm}^3.$$
On note $S(r)$ l'aire totale du cylindre (somme des aires des deux disques de base et de l'aire latérale), exprimée en $\text{cm}^2$, lorsque le rayon vaut $r$. On rappelle que le volume d'un cylindre est $\pi r^2h$ et que son aire totale est $2\pi r^2+2\pi rh$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer la hauteur $h$ en fonction de $r$, puis montrer que
$$S(r)=2\pi\left(r^2+\frac{16}{r}\right).$$
Donner l'expression de $\dfrac{S(r)}{2\pi}$ en fonction de $r$.`,
          answer: { type: "expression", expected: "r^2+16/r", variable: "r" },
          points: 1.5,
          solution: r`Le volume du cylindre vaut $V=\pi r^2h=16\pi$. Comme $r>0$, on peut diviser par $\pi r^2$ :
$$h=\frac{16\pi}{\pi r^2}=\frac{16}{r^2}.$$
On peut maintenant remplacer $h$ dans l'expression de l'aire totale :
$$S(r)=2\pi r^2+2\pi r\times\frac{16}{r^2}=2\pi r^2+\frac{32\pi}{r}=2\pi\left(r^2+\frac{16}{r}\right).$$
En divisant par $2\pi$ non nul, on obtient, pour tout $r>0$,
$$\frac{S(r)}{2\pi}=r^2+\frac{16}{r}.$$
*Vérification.* Pour $r=2$, on a $h=\dfrac{16}{4}=4$ et $S(2)=2\pi(4+8)=24\pi$, ce qui correspond bien à $2\pi\times 2^2+2\pi\times 2\times 4=8\pi+16\pi=24\pi$.
**Réponse :** $\dfrac{S(r)}{2\pi}=r^2+\dfrac{16}{r}$.`,
          skills: ["Modélisation", "Géométrie de l'espace", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $S$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $S'(r)$ en fonction de $r$.`,
          answer: { type: "expression", expected: "4*pi*r-32*pi/r^2", variable: "r" },
          points: 1.5,
          solution: r`La fonction $r\mapsto 2\pi r^2$ est polynôme donc dérivable sur $\mathbb{R}$, et la fonction $r\mapsto\dfrac{32\pi}{r}$ est dérivable sur $]0\,;\,+\infty[$ (l'inverse d'une fonction dérivable qui ne s'annule pas). Par somme, $S$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $r>0$,
$$S'(r)=2\pi\times 2r+32\pi\times\left(-\frac{1}{r^2}\right)=4\pi r-\frac{32\pi}{r^2}.$$
En réduisant au même dénominateur,
$$S'(r)=\frac{4\pi r^3-32\pi}{r^2}=\frac{4\pi(r^3-8)}{r^2}=\frac{4\pi(r-2)(r^2+2r+4)}{r^2}.$$
**Réponse :** $S'(r)=4\pi r-\dfrac{32\pi}{r^2}$.`,
          skills: ["Dérivation", "Inverse", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $S'(r)$ pour $r>0$, dresser le tableau de variations de $S$ et montrer que $S$ admet un unique minimum sur $]0\,;\,+\infty[$. Quelle est la hauteur $h$, en centimètres, du cylindre d'aire totale minimale ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Pour tout $r>0$, le dénominateur $r^2$ et le facteur $4\pi$ sont strictement positifs. Le signe de $S'(r)=\dfrac{4\pi(r^3-8)}{r^2}$ est donc celui de $r^3-8$. Or, pour $r>0$,
$$r^3-8>0\iff r^3>8\iff r>2,$$
et $r^3-8<0\iff 0<r<2$, car la fonction $r\mapsto r^3$ est strictement croissante sur $]0\,;\,+\infty[$.

Ainsi $S$ est strictement décroissante sur $]0\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$. De plus, $\displaystyle\lim_{r\to 0^+}S(r)=+\infty$ (car $\dfrac{16}{r}\to+\infty$) et $\displaystyle\lim_{r\to+\infty}S(r)=+\infty$ (car $r^2\to+\infty$ et $\dfrac{16}{r}\to 0$). Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
r & 0 & & 2 & & +\infty \\ \hline
S'(r) & & - & 0 & + & \\ \hline
S(r) & +\infty & \searrow & 24\pi & \nearrow & +\infty
\end{array}$$
La fonction $S$ admet donc un unique minimum sur $]0\,;\,+\infty[$, atteint en $r=2$. La hauteur correspondante est
$$h=\frac{16}{r^2}=\frac{16}{2^2}=\frac{16}{4}=4.$$
Le cylindre optimal a donc pour rayon $2$ cm et pour hauteur $4$ cm.
**Réponse :** $h=4$ cm.`,
          skills: ["Signe de la dérivée", "Variations", "Optimisation", "Limites"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que $S''(r)=4\pi+\dfrac{64\pi}{r^3}$ pour tout $r>0$, puis justifier que $S$ est strictement convexe sur $]0\,;\,+\infty[$. Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`La fonction $S$ est strictement convexe sur $]0\,;\,+\infty[$.`,
            r`Pour tout réel $r>0$, $S(r)\geqslant 24\pi$.`,
            r`Le cylindre d'aire totale minimale a une aire latérale égale à $16\pi$.`,
            r`La courbe représentative de $S$ admet un point d'inflexion en $r=2$.`,
            r`Le minimum de $S$ sur $]0\,;\,+\infty[$ est atteint en $r=1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`En dérivant $S'(r)=4\pi r-32\pi r^{-2}$ sur $]0\,;\,+\infty[$, on obtient
$$S''(r)=4\pi-32\pi\times(-2)r^{-3}=4\pi+\frac{64\pi}{r^3}.$$
Pour tout $r>0$, on a $\dfrac{64\pi}{r^3}>0$, donc $S''(r)>4\pi>0$. La dérivée seconde de $S$ étant strictement positive sur $]0\,;\,+\infty[$, la fonction $S$ est strictement convexe sur $]0\,;\,+\infty[$ : la proposition 1 est vraie.

La tangente à la courbe de $S$ au point d'abscisse $2$ a pour coefficient directeur $S'(2)=0$ : elle est horizontale et a pour équation $y=S(2)=24\pi$. Une fonction convexe étant située au-dessus de chacune de ses tangentes, on a pour tout $r>0$ :
$$S(r)\geqslant 24\pi,$$
avec égalité si et seulement si $r=2$. La proposition 2 est donc vraie, et le minimum de $S$ est atteint en $r=2$ et non en $r=1$ : la proposition 5 est fausse.

Pour le cylindre optimal ($r=2$, $h=4$), l'aire latérale vaut
$$2\pi rh=2\pi\times 2\times 4=16\pi.$$
La proposition 3 est vraie. Enfin, $S''$ ne s'annule pas sur $]0\,;\,+\infty[$ (elle est toujours strictement positive) : la courbe de $S$ n'a aucun point d'inflexion, la proposition 4 est fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Dérivée seconde", "Convexité", "Inégalité de tangente", "Optimisation"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Concavité de la fonction sinus, tangente et inégalités",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\sin x$. On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Dans cet exercice, on étudie la concavité de $f$ sur $[0\,;\,\pi]$, puis on en déduit deux inégalités classiques et une limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est deux fois dérivable sur $\mathbb{R}$, donner l'expression de $f''(x)$ en fonction de $x$, puis montrer que $f$ est concave sur $[0\,;\,\pi]$.`,
          answer: { type: "expression", expected: "-sin(x)", variable: "x" },
          points: 1.75,
          solution: r`La fonction $f:x\mapsto\sin x$ est dérivable sur $\mathbb{R}$ et $f'(x)=\cos x$. La fonction $f'$ est elle-même dérivable sur $\mathbb{R}$ et $f''(x)=-\sin x$. Ainsi, pour tout réel $x$,
$$f''(x)=-\sin x.$$
Sur l'intervalle $[0\,;\,\pi]$, on sait que $\sin x\geqslant 0$. Par conséquent, pour tout $x\in[0\,;\,\pi]$,
$$f''(x)=-\sin x\leqslant 0.$$
La dérivée seconde de $f$ étant négative sur $[0\,;\,\pi]$, la fonction $f$ est concave sur $[0\,;\,\pi]$.
**Réponse :** $f''(x)=-\sin x$.`,
          skills: ["Dérivée seconde", "Trigonométrie", "Concavité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ en l'origine $O(0\,;\,0)$. En utilisant la concavité de $f$ sur $[0\,;\,\pi]$, montrer que $\sin x\leqslant x$ pour tout $x\in[0\,;\,\pi]$. Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout $x\in[0\,;\,\pi]$, $\sin x\leqslant x$.`,
            r`Pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\sin x\geqslant \dfrac{2}{\pi}x$.`,
            r`Pour tout $x\in[0\,;\,\pi]$, $\sin x\geqslant \dfrac{2}{\pi}x$.`,
            r`Sur $[0\,;\,\pi]$, la courbe $\mathcal{C}_f$ est située en dessous de chacune de ses tangentes.`,
            r`La corde joignant les points $(0\,;\,0)$ et $(\pi\,;\,0)$ est située au-dessus de $\mathcal{C}_f$ sur $[0\,;\,\pi]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.25,
          solution: r`On a $f(0)=\sin 0=0$ et $f'(0)=\cos 0=1$. La tangente $T$ en $O$ a donc pour équation
$$y=f'(0)(x-0)+f(0)=1\times x+0=x.$$
La fonction $f$ étant concave sur $[0\,;\,\pi]$, sa courbe est située en dessous de chacune de ses tangentes sur cet intervalle. En particulier, elle est en dessous de $T$, d'équation $y=x$, donc
$$\sin x\leqslant x\qquad\text{pour tout }x\in[0\,;\,\pi].$$
Cela démontre la proposition 1 et la proposition 4 (qui est précisément la traduction de la concavité).

Pour la proposition 2, considérons les points $A(0\,;\,0)$ et $B\left(\dfrac{\pi}{2}\,;\,1\right)$ de $\mathcal{C}_f$. La corde $[AB]$ a pour équation $y=\dfrac{2}{\pi}x$ (coefficient directeur $\dfrac{1-0}{\frac{\pi}{2}-0}=\dfrac{2}{\pi}$). La fonction $f$ étant concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, sa courbe est située au-dessus de la corde $[AB]$, donc
$$\sin x\geqslant \frac{2}{\pi}x\qquad\text{pour tout }x\in\left[0\,;\,\frac{\pi}{2}\right].$$
La proposition 2 est vraie.

La proposition 3 est fausse : pour $x=\pi$, elle affirmerait $0=\sin\pi\geqslant\dfrac{2}{\pi}\times\pi=2$, ce qui est absurde. Enfin, la proposition 5 est fausse : sur $[0\,;\,\pi]$, $\sin x\geqslant 0$, donc la courbe est au-dessus de la corde $y=0$ et non en dessous (sauf aux extrémités).

**Bilan :** les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Tangente", "Concavité", "Corde", "Inégalités"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant les deux inégalités établies à la question précédente (que l'on pourra admettre), montrer que pour tout $x\in\left]0\,;\,\dfrac{\pi}{2}\right]$,
$$\frac{2}{\pi}\leqslant \frac{\sin x}{x}\leqslant 1.$$
Déterminer ensuite la limite de $\dfrac{\sin x}{x}$ lorsque $x$ tend vers $0$ par valeurs supérieures (on pourra utiliser le nombre dérivé de la fonction sinus en $0$), et donner sa valeur.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 3,
          solution: r`Soit $x\in\left]0\,;\,\dfrac{\pi}{2}\right]$. Alors $x>0$, donc on peut diviser les deux membres des inégalités
$$\frac{2}{\pi}x\leqslant\sin x\leqslant x$$
par $x$ sans changer le sens des inégalités. On obtient
$$\frac{2}{\pi}\leqslant\frac{\sin x}{x}\leqslant 1.$$
Cet encadrement montre que $\dfrac{\sin x}{x}$ reste compris entre $\dfrac{2}{\pi}$ et $1$ ; les deux bornes étant des constantes distinctes, il ne permet pas à lui seul de déterminer la limite.

Pour conclure, on utilise la dérivabilité de $f$ en $0$. Pour $x\neq 0$, le taux de variation de $f$ entre $0$ et $x$ vaut
$$\frac{f(x)-f(0)}{x-0}=\frac{\sin x-0}{x}=\frac{\sin x}{x}.$$
Or $f$ est dérivable en $0$ et $f'(0)=\cos 0=1$, donc ce taux de variation admet pour limite $1$ lorsque $x$ tend vers $0$. Ainsi,
$$\lim_{x\to 0^+}\frac{\sin x}{x}=1.$$
On peut vérifier la cohérence avec l'encadrement : $\dfrac{2}{\pi}\approx 0{,}637\leqslant 1\leqslant 1$.
**Réponse :** $\displaystyle\lim_{x\to 0^+}\frac{\sin x}{x}=1$.`,
          skills: ["Inégalités", "Théorème des gendarmes", "Nombre dérivé", "Limite"],
        },
      ],
    },
  ],
};

export default exam;
