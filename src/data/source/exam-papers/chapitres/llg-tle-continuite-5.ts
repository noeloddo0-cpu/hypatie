import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Continuité et TVI n°5 (défi grand lycée).
 * Continuité de x sin(1/x) et non-dérivabilité en 0, racines d'un polynôme
 * de degré 3, méthode de Newton, théorème du point fixe et nombre d'or.
 */
const exam: Exam = {
  id: "llg-tle-continuite-5",
  levelId: "terminale",
  chapterId: "tle-continuite",
  title: "Devoir type LLG / Henry-IV — Continuité et théorème des valeurs intermédiaires (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : continuité de x sin(1/x) et non-dérivabilité en 0, racines d'un polynôme de degré 3, méthode de Newton, point fixe et nombre d'or. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité",
    "Théorème des valeurs intermédiaires",
    "Méthode de Newton",
    "Point fixe",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Continuité de x sin(1/x) et non-dérivabilité en 0
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Continuité de x sin(1/x) et non-dérivabilité en 0",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x\sin\frac1x\quad\text{si }x\neq 0,\qquad f(0)=0.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que pour tout réel $t$, on a $|\sin t|\leqslant 1$. L'objectif est d'étudier la continuité de $f$ sur $\mathbb{R}$, en particulier en $0$, puis d'examiner une question plus délicate : la dérivabilité de $f$ en $0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Démontrer que $\displaystyle\lim_{x\to 0}f(x)=0$, puis donner cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout réel $x\neq 0$, on a $|\sin\frac1x|\leqslant 1$, donc en multipliant par $|x|>0$ :
$$\left|f(x)\right|=\left|x\sin\frac1x\right|=|x|\,\left|\sin\frac1x\right|\leqslant |x|.$$
On en déduit l'encadrement
$$-|x|\leqslant f(x)\leqslant |x|.$$
Or $\displaystyle\lim_{x\to0}\left(-|x|\right)=0$ et $\displaystyle\lim_{x\to0}|x|=0$. D'après le théorème des gendarmes,
$$\lim_{x\to0}f(x)=0.$$
**Réponse :** la limite vaut $0$.`,
          skills: ["Théorème des gendarmes", "Encadrement", "Limite en 0", "Fonctions oscillantes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, laquelle est vraie ?`,
          options: [
            r`$f$ est continue sur $\mathbb{R}$.`,
            r`$f$ est continue sur $\mathbb{R}^*$ mais pas en $0$.`,
            r`$f$ n'est continue sur aucun intervalle.`,
            r`$f$ est continue sur $\mathbb{R}$ sauf aux points où $\sin\frac1x=0$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`**En $0$.** D'après la question 1, $\displaystyle\lim_{x\to0}f(x)=0=f(0)$. La fonction $f$ est donc continue en $0$.

**En $x_0\neq 0$.** La fonction $x\mapsto\sin\frac1x$ est la composée de $x\mapsto\frac1x$ (définie et continue en $x_0\neq0$) et de la fonction sinus (continue sur $\mathbb{R}$) : elle est continue en $x_0$. La fonction $x\mapsto x$ est continue en $x_0$, donc par produit $f$ est continue en $x_0$.

Ainsi $f$ est continue en tout réel : $f$ est continue sur $\mathbb{R}$. La première proposition est la bonne.`,
          skills: ["Continuité en un point", "Composée", "Produit de fonctions continues"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`Pour tout $x\neq 0$, $|f(x)|\leqslant |x|$.`,
            r`La fonction $g$ définie par $g(0)=0$ et $g(x)=x^2\sin\frac1x$ pour $x\neq0$ est continue en $0$.`,
            r`La fonction $x\mapsto\sin\frac1x$ admet une limite en $0$.`,
            r`$\displaystyle\lim_{x\to+\infty}x\sin\frac1x=1$.`,
            r`La fonction $f$ est impaire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** Pour $x\neq0$, $|f(x)|=|x|\,\left|\sin\frac1x\right|\leqslant |x|$ car $\left|\sin\frac1x\right|\leqslant1$. Proposition vraie.

**Proposition 2.** Pour $x\neq0$, $|g(x)|=x^2\left|\sin\frac1x\right|\leqslant x^2$. Comme $\displaystyle\lim_{x\to0}x^2=0$, le théorème des gendarmes donne $\displaystyle\lim_{x\to0}g(x)=0=g(0)$. La fonction $g$ est donc continue en $0$. Proposition vraie.

**Proposition 3.** Notons $u(x)=\sin\frac1x$. Pour $x_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}$ ($n\in\mathbb{N}$), on a $x_n\to0^+$ et $u(x_n)=\sin\left(\frac{\pi}{2}+2n\pi\right)=1$. Pour $y_n=\dfrac{1}{n\pi}$ ($n\geqslant1$), on a $y_n\to0^+$ et $u(y_n)=\sin(n\pi)=0$. Si $u$ admettait une limite $L$ en $0$, on aurait à la fois $L=1$ et $L=0$, contradiction. Proposition fausse.

**Proposition 4.** Posons $t=\dfrac1x$ ; quand $x\to+\infty$, $t\to0^+$ et
$$x\sin\frac1x=\frac{1}{t}\sin t=\frac{\sin t}{t}.$$
Or $\displaystyle\lim_{t\to0}\frac{\sin t}{t}=1$ (nombre dérivé de la fonction sinus en $0$). Par composition, $\displaystyle\lim_{x\to+\infty}x\sin\frac1x=1$. Proposition vraie.

**Proposition 5.** Pour $x\neq0$,
$$f(-x)=(-x)\sin\left(-\frac1x\right)=(-x)\left(-\sin\frac1x\right)=x\sin\frac1x=f(x),$$
et $f(0)=0=f(-0)$. La fonction $f$ est paire, et non impaire (par exemple $f(1)=\sin1\neq0$). Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Théorème des gendarmes", "Continuité en 0", "Limite en +∞", "Parité", "Fonctions oscillantes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Question pour aller plus loin (sans bonus) : pour $h\neq0$, le taux d'accroissement de $f$ entre $0$ et $h$ vaut $\dfrac{f(h)-f(0)}{h}=\sin\dfrac1h$. Qu'en déduit-on pour la dérivabilité de $f$ en $0$ ?`,
          options: [
            r`$f$ est dérivable en $0$ et $f'(0)=0$.`,
            r`$f$ est dérivable en $0$ et $f'(0)=1$.`,
            r`$f$ n'est pas dérivable en $0$, car $\sin\dfrac1h$ n'a pas de limite quand $h$ tend vers $0$.`,
            r`$f$ n'est pas continue en $0$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Par définition, $f$ est dérivable en $0$ si et seulement si le taux d'accroissement $\dfrac{f(h)-f(0)}{h}$ admet une limite finie quand $h\to0$. Ici, pour $h\neq0$,
$$\frac{f(h)-f(0)}{h}=\frac{h\sin\frac1h-0}{h}=\sin\frac1h.$$
Or, d'après la question 3 (proposition 3), la fonction $h\mapsto\sin\frac1h$ n'a pas de limite quand $h\to0$ : elle prend la valeur $1$ en $h_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}\to0$ et la valeur $0$ en $k_n=\dfrac1{n\pi}\to0$. Le taux d'accroissement n'a donc pas de limite en $0$, et $f$ n'est pas dérivable en $0$.

La bonne réponse est la troisième proposition. On observe ainsi qu'une fonction peut être continue en un point sans y être dérivable.`,
          skills: ["Nombre dérivé", "Taux d'accroissement", "Fonctions oscillantes", "Continuité sans dérivabilité"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Les racines de P(x) = x^3 - 3x + 1
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Les racines de P(x) = x^3 - 3x + 1",
      statement: r`On considère la fonction polynôme $P$ définie sur $\mathbb{R}$ par
$$P(x)=x^3-3x+1.$$
On note $\mathcal{C}_P$ sa courbe représentative dans un repère orthonormé. On rappelle que $P$ est dérivable sur $\mathbb{R}$ et que, pour tout polynôme de degré $3$, l'équation $P(x)=0$ admet au plus trois solutions réelles. L'objectif est de déterminer le nombre exact de racines réelles de $P$, de les localiser puis d'en donner une valeur approchée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression de $P'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2-3", variable: "x" },
          points: 1,
          solution: r`La fonction $P$ est une fonction polynôme, dérivable sur $\mathbb{R}$. En dérivant terme à terme :
$$(x^3)'=3x^2,\qquad (-3x)'=-3,\qquad (1)'=0.$$
Ainsi, pour tout réel $x$,
$$P'(x)=3x^2-3.$$
On peut aussi factoriser : $P'(x)=3(x^2-1)=3(x-1)(x+1)$.
**Réponse :** $P'(x)=3x^2-3$.`,
          skills: ["Dérivation", "Fonction polynôme", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de racines réelles l'équation $P(x)=0$ admet-elle ?`,
          options: [
            r`Aucune racine réelle.`,
            r`Une seule racine réelle.`,
            r`Deux racines réelles.`,
            r`Trois racines réelles.`,
          ],
          answer: { type: "qcm", correct: [3] },
          points: 1.5,
          solution: r`**Signe de la dérivée.** $P'(x)=3(x-1)(x+1)$ est un trinôme du second degré de racines $-1$ et $1$, avec $3>0$ : il est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$ et positif sur $]1\,;\,+\infty[$. Ainsi $P$ est strictement croissante sur $]-\infty\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.

**Valeurs remarquables.** Calculons :
$$P(-2)=-8+6+1=-1,\qquad P(-1)=-1+3+1=3,$$
$$P(0)=1,\qquad P(1)=1-3+1=-1,\qquad P(2)=8-6+1=3.$$

**Localisation des racines.**
- Sur $]-\infty\,;\,-1]$, $P$ est continue et strictement croissante, avec $\displaystyle\lim_{x\to-\infty}P(x)=-\infty$ et $P(-1)=3>0$. Le théorème des valeurs intermédiaires donne une unique racine $\alpha\in\,]-\infty\,;\,-1[$ ; plus précisément, $P(-2)=-1<0$ et $P(-1)=3>0$, donc $\alpha\in\,]-2\,;\,-1[$.
- Sur $[-1\,;\,1]$, $P$ est continue et strictement décroissante, avec $P(-1)=3>0$ et $P(1)=-1<0$ : il existe une unique racine $\beta\in\,]-1\,;\,1[$. Comme $P(0)=1>0$ et $P(1)=-1<0$, on a en fait $\beta\in\,]0\,;\,1[$.
- Sur $[1\,;\,+\infty[$, $P$ est continue et strictement croissante, avec $P(1)=-1<0$ et $\displaystyle\lim_{x\to+\infty}P(x)=+\infty$ : il existe une unique racine $\gamma\in\,]1\,;\,+\infty[$ ; plus précisément, $P(1)=-1<0$ et $P(2)=3>0$, donc $\gamma\in\,]1\,;\,2[$.

On a donc trouvé trois racines réelles distinctes $\alpha<\beta<\gamma$. Un polynôme de degré $3$ ayant au plus trois racines, ce sont les trois seules racines de $P$. La bonne réponse est donc « trois racines réelles » (quatrième proposition).`,
          skills: ["Tableau de variations", "TVI", "Stricte monotonie", "Localisation des racines"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner une valeur approchée de la plus grande racine $\gamma$ de $P$, arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 1.53, tolerance: 0.005 },
          points: 1.75,
          solution: r`On sait que $\gamma\in\,]1\,;\,2[$ et que $P$ est strictement croissante sur $[1\,;\,+\infty[$. Calculons, à l'aide de la calculatrice, des valeurs de $P$ :
$$P(1{,}53)=1{,}53^3-3\times1{,}53+1\approx 3{,}5816-4{,}59+1\approx -0{,}0084<0,$$
$$P(1{,}54)=1{,}54^3-3\times1{,}54+1\approx 3{,}6523-4{,}62+1\approx 0{,}0323>0.$$
Comme $P$ est strictement croissante sur $[1\,;\,+\infty[$, $P(1{,}53)<P(\gamma)<P(1{,}54)$ entraîne
$$1{,}53<\gamma<1{,}54.$$
Pour déterminer l'arrondi à $10^{-2}$, il faut savoir si $\gamma$ est inférieur ou supérieur à $1{,}535$. Or
$$P(1{,}535)=1{,}535^3-3\times1{,}535+1\approx 3{,}6168-4{,}605+1\approx 0{,}0118>0.$$
Ainsi $1{,}53<\gamma<1{,}535$, donc $\gamma\approx 1{,}532$ et l'arrondi à $10^{-2}$ près est
$$\gamma\approx 1{,}53.$$
**Réponse :** $1{,}53$.`,
          skills: ["TVI", "Encadrement", "Arrondi", "Calculatrice"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$P(-2)=-1$.`,
            r`$P(1)=-1$.`,
            r`La plus petite racine de $P$ appartient à l'intervalle $]-2\,;\,-1[$.`,
            r`$P$ possède une racine dans $]-1\,;\,0[$.`,
            r`$P(2)=3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`**Proposition 1.** $P(-2)=(-2)^3-3\times(-2)+1=-8+6+1=-1$. Proposition vraie.

**Proposition 2.** $P(1)=1^3-3\times1+1=1-3+1=-1$. Proposition vraie.

**Proposition 3.** D'après la question 2, la plus petite racine $\alpha$ vérifie $P(-2)=-1<0$ et $P(-1)=3>0$ ; comme $P$ est continue et strictement croissante sur $]-\infty\,;\,-1]$, on a bien $\alpha\in\,]-2\,;\,-1[$. Proposition vraie.

**Proposition 4.** $P$ est strictement décroissante sur $[-1\,;\,1]$ et $P(-1)=3$, $P(0)=1$. Pour tout $x\in\,]-1\,;\,0[$, on a donc $P(0)<P(x)<P(-1)$, c'est-à-dire $1<P(x)<3$. En particulier $P(x)>0$ et $P(x)\neq0$ : $P$ ne possède aucune racine dans $]-1\,;\,0[$. Proposition fausse.

**Proposition 5.** $P(2)=2^3-3\times2+1=8-6+1=3$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Calcul de valeurs", "TVI", "Stricte monotonie", "Localisation des racines"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Méthode de Newton pour la plus grande racine
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Méthode de Newton pour la plus grande racine",
      statement: r`On reprend la fonction $P$ de l'exercice 2, définie par $P(x)=x^3-3x+1$, dont on sait que la plus grande racine $\gamma$ appartient à l'intervalle $]1\,;\,2[$ (on pourra admettre ce résultat). On rappelle que la méthode de Newton consiste à poser $x_0$ choisi et, pour tout entier $n\geqslant0$,
$$x_{n+1}=x_n-\frac{P(x_n)}{P'(x_n)}.$$
On choisit $x_0=2$. L'objectif est de calculer les premiers termes de cette suite et d'interpréter géométriquement la méthode.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut $x_1$ ?`,
          options: [
            r`$x_1=\dfrac32$`,
            r`$x_1=\dfrac53$`,
            r`$x_1=\dfrac74$`,
            r`$x_1=2$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`On a $x_0=2$, $P(2)=2^3-3\times2+1=8-6+1=3$ et $P'(x)=3x^2-3$, donc
$$P'(2)=3\times2^2-3=12-3=9.$$
Ainsi
$$x_1=x_0-\frac{P(x_0)}{P'(x_0)}=2-\frac39=2-\frac13=\frac63-\frac13=\frac53.$$
La bonne réponse est $x_1=\dfrac53$ (deuxième proposition).`,
          skills: ["Méthode de Newton", "Calcul fractionnaire", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Donner une valeur approchée de $x_2$ arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 1.549, tolerance: 0.0005 },
          points: 1.5,
          solution: r`On applique la formule de Newton au rang $1$ :
$$x_2=x_1-\frac{P(x_1)}{P'(x_1)},$$
avec $x_1=\dfrac53$. Calculons exactement :
$$P\left(\frac53\right)=\left(\frac53\right)^3-3\times\frac53+1=\frac{125}{27}-5+1=\frac{125}{27}-4=\frac{125-108}{27}=\frac{17}{27},$$
$$P'\left(\frac53\right)=3\times\left(\frac53\right)^2-3=3\times\frac{25}{9}-3=\frac{25}{3}-\frac93=\frac{16}{3}.$$
Ainsi
$$x_2=\frac53-\frac{\dfrac{17}{27}}{\dfrac{16}{3}}=\frac53-\frac{17}{27}\times\frac{3}{16}=\frac53-\frac{51}{432}=\frac53-\frac{17}{144}.$$
Réduisons au dénominateur $144$ :
$$x_2=\frac{5\times48}{144}-\frac{17}{144}=\frac{240-17}{144}=\frac{223}{144}.$$
Or
$$x_2=\frac{223}{144}\approx 1{,}548611.$$
Le chiffre des millièmes est $8$ et le chiffre suivant est $6\geqslant5$, donc l'arrondi à $10^{-3}$ est $1{,}549$.
**Réponse :** $x_2=\dfrac{223}{144}\approx 1{,}549$.`,
          skills: ["Méthode de Newton", "Calcul fractionnaire", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$P\left(\dfrac32\right)=-\dfrac18$.`,
            r`$x_2=\dfrac{223}{144}$.`,
            r`La racine $\gamma$ appartient à l'intervalle $\left]\dfrac53\,;\,2\right[$.`,
            r`La méthode de Newton remplace localement la courbe par sa tangente au point d'abscisse $x_n$.`,
            r`$P'(2)=9$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.5,
          solution: r`**Proposition 1.** $P\left(\dfrac32\right)=\left(\dfrac32\right)^3-3\times\dfrac32+1=\dfrac{27}{8}-\dfrac92+1=\dfrac{27}{8}-\dfrac{36}{8}+\dfrac{8}{8}=-\dfrac18$. Proposition vraie.

**Proposition 2.** C'est le calcul de la question 2 : $x_2=\dfrac{223}{144}$. Proposition vraie.

**Proposition 3.** On a $P\left(\dfrac32\right)=-\dfrac18<0$ et $P\left(\dfrac53\right)=\dfrac{17}{27}>0$ (question 2). Sur $[1\,;\,+\infty[$, $P$ est continue et strictement croissante (car $P'(x)=3(x-1)(x+1)>0$ pour $x>1$). Le théorème des valeurs intermédiaires, avec l'unicité due à la stricte monotonie, donne $\gamma\in\left]\dfrac32\,;\,\dfrac53\right[$ et non dans $\left]\dfrac53\,;\,2\right[$. Proposition fausse.

**Proposition 4.** C'est l'interprétation géométrique de la méthode de Newton : la tangente à la courbe de $P$ au point d'abscisse $x_n$ a pour équation $y=P(x_n)+P'(x_n)(x-x_n)$ ; son intersection avec l'axe des abscisses vérifie $P(x_n)+P'(x_n)(x-x_n)=0$, soit $x=x_n-\dfrac{P(x_n)}{P'(x_n)}=x_{n+1}$. Proposition vraie.

**Proposition 5.** $P'(2)=3\times2^2-3=12-3=9$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Méthode de Newton", "TVI", "Interprétation géométrique", "Stricte monotonie"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Point fixe et nombre d'or
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Point fixe et nombre d'or",
      statement: r`On considère la fonction $f$ définie sur $[0\,;\,1]$ par
$$f(x)=\frac{1}{1+x}.$$
L'objectif de cet exercice est d'étudier les points fixes de $f$, c'est-à-dire les réels $x$ tels que $f(x)=x$, de montrer qu'il en existe un unique dans $[0\,;\,1]$ et de relier ce résultat au nombre d'or. La dernière question élargit le propos à un théorème général.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est l'image de l'intervalle $[0\,;\,1]$ par la fonction $f$ ?`,
          options: [
            r`$f([0\,;\,1])=[0\,;\,1]$`,
            r`$f([0\,;\,1])=[1\,;\,2]$`,
            r`$f([0\,;\,1])=\left[\dfrac12\,;\,1\right]$`,
            r`$f([0\,;\,1])=\left]\dfrac12\,;\,1\right]$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1,
          solution: r`La fonction $f$ est continue sur $[0\,;\,1]$ et, pour tout $x\in[0\,;\,1]$, $x+1>0$ : $f(x)=\dfrac{1}{1+x}$ est bien défini.

Étudions ses variations : pour tout $x\in[0\,;\,1]$,
$$f'(x)=-\frac{1}{(1+x)^2}<0.$$
La fonction $f$ est donc strictement décroissante sur $[0\,;\,1]$. Par conséquent, pour tout $x\in[0\,;\,1]$,
$$f(1)\leqslant f(x)\leqslant f(0),$$
c'est-à-dire
$$\frac12\leqslant f(x)\leqslant 1.$$
De plus $f(0)=1$ et $f(1)=\dfrac12$, et $f$ est continue : $f$ prend toutes les valeurs entre $\dfrac12$ et $1$. Ainsi $f([0\,;\,1])=\left[\dfrac12\,;\,1\right]$. La bonne réponse est la troisième proposition.`,
          skills: ["Image d'un intervalle", "Continuité", "Stricte monotonie", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que l'équation $f(x)=x$ admet une unique solution $\alpha$ dans $[0\,;\,1]$, puis donner une valeur approchée de $\alpha$ arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.618, tolerance: 0.0005 },
          points: 1.25,
          solution: r`Posons $g(x)=f(x)-x=\dfrac{1}{1+x}-x$, définie et continue sur $[0\,;\,1]$ comme différence de deux fonctions continues. Pour tout $x\in[0\,;\,1]$,
$$g'(x)=-\frac{1}{(1+x)^2}-1<0.$$
La fonction $g$ est donc strictement décroissante sur $[0\,;\,1]$. De plus,
$$g(0)=f(0)-0=1-0=1>0,\qquad g(1)=f(1)-1=\frac12-1=-\frac12<0.$$
Le théorème des valeurs intermédiaires assure l'existence d'un réel $\alpha\in\,]0\,;\,1[$ tel que $g(\alpha)=0$, c'est-à-dire $f(\alpha)=\alpha$. La stricte monotonie de $g$ assure l'unicité de cette solution.

Pour obtenir une valeur approchée, on peut résoudre l'équation algébriquement : pour $x\in[0\,;\,1]$,
$$f(x)=x\iff \frac{1}{1+x}=x\iff x(1+x)=1\iff x^2+x-1=0.$$
Le discriminant vaut $\Delta=1^2-4\times1\times(-1)=5$, d'où les solutions
$$x=\frac{-1-\sqrt5}{2}<0\qquad\text{et}\qquad x=\frac{-1+\sqrt5}{2}.$$
Seule la seconde appartient à $[0\,;\,1]$. Or
$$\alpha=\frac{\sqrt5-1}{2}\approx 0{,}618034.$$
L'arrondi à $10^{-3}$ près est donc $\alpha\approx0{,}618$.
**Réponse :** $0{,}618$.`,
          skills: ["TVI", "Unicité", "Stricte monotonie", "Équation du second degré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$\alpha^2+\alpha-1=0$.`,
            r`$\alpha=\dfrac{\sqrt5-1}{2}$.`,
            r`$\alpha\in\left]\dfrac12\,;\,1\right[$.`,
            r`$\alpha=\dfrac12$.`,
            r`$f(\alpha)=1-\alpha$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`**Proposition 1.** Comme $f(\alpha)=\alpha$, on a $\dfrac{1}{1+\alpha}=\alpha$, donc $\alpha(1+\alpha)=1$, c'est-à-dire $\alpha^2+\alpha-1=0$. Proposition vraie.

**Proposition 2.** Les solutions de $x^2+x-1=0$ sont $\dfrac{-1\pm\sqrt5}{2}$. Comme $\alpha\in[0\,;\,1]$, $\alpha$ est la racine positive : $\alpha=\dfrac{\sqrt5-1}{2}$. Proposition vraie.

**Proposition 3.** On a $\alpha=\dfrac{\sqrt5-1}{2}\approx0{,}618$, donc $\dfrac12<\alpha<1$. Proposition vraie. (On peut aussi noter que $g\left(\dfrac12\right)=\dfrac{1}{\frac32}-\dfrac12=\dfrac23-\dfrac12=\dfrac16>0$ et $g(1)<0$, puis utiliser la stricte décroissance de $g$.)

**Proposition 4.** $\alpha\approx0{,}618\neq\dfrac12$ (d'ailleurs $f\left(\dfrac12\right)=\dfrac23\neq\dfrac12$). Proposition fausse.

**Proposition 5.** $f(\alpha)=\alpha$ par définition de $\alpha$, et non $1-\alpha$ (sauf si $\alpha=\dfrac12$, ce qui n'est pas le cas). Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Point fixe", "Équation du second degré", "Nombre d'or", "TVI"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Question pour aller plus loin (sans bonus) : soit $h$ une fonction continue sur $[0\,;\,1]$ telle que, pour tout $x\in[0\,;\,1]$, on ait $0\leqslant h(x)\leqslant 1$. Laquelle des affirmations suivantes est toujours vraie ?`,
          options: [
            r`L'équation $h(x)=x$ admet au moins une solution dans $[0\,;\,1]$.`,
            r`La fonction $h$ est strictement croissante sur $[0\,;\,1]$.`,
            r`L'équation $h(x)=x$ admet exactement une solution dans $[0\,;\,1]$.`,
            r`On a $h([0\,;\,1])=[0\,;\,1]$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Posons $k(x)=h(x)-x$. La fonction $k$ est continue sur $[0\,;\,1]$ comme différence de fonctions continues. Comme $0\leqslant h(x)\leqslant1$ pour tout $x\in[0\,;\,1]$, on a :
$$k(0)=h(0)-0=h(0)\geqslant0,\qquad k(1)=h(1)-1\leqslant0.$$

- Si $k(0)=0$, alors $h(0)=0$ : $0$ est solution de $h(x)=x$.
- Si $k(1)=0$, alors $h(1)=1$ : $1$ est solution de $h(x)=x$.
- Sinon, $k(0)>0$ et $k(1)<0$ : le nombre $0$ est compris entre $k(0)$ et $k(1)$ et le théorème des valeurs intermédiaires assure l'existence d'un réel $c\in\,]0\,;\,1[$ tel que $k(c)=0$, c'est-à-dire $h(c)=c$.

Dans tous les cas, l'équation $h(x)=x$ admet au moins une solution dans $[0\,;\,1]$. La première proposition est donc toujours vraie.

Les autres affirmations sont fausses en général :
- $h(x)=1-x$ est continue, à valeurs dans $[0\,;\,1]$, mais n'est pas croissante ;
- avec $h(x)=x$, l'équation $h(x)=x$ a une infinité de solutions ;
- avec $h(x)=\dfrac12$ (fonction constante), $h([0\,;\,1])=\left\{\dfrac12\right\}\neq[0\,;\,1]$.

La bonne réponse est la première proposition. C'est le théorème du point fixe pour les fonctions continues d'un intervalle dans lui-même.`,
          skills: ["TVI", "Point fixe", "Continuité", "Contre-exemple"],
        },
      ],
    },
  ],
};

export default exam;
