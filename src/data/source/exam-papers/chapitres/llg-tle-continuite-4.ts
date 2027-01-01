import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Continuité et TVI n°4 (problème de synthèse).
 * Étude complète de f(x) = e^x - x - 2 (réinvestissement de la dérivation et
 * de la convexité), point fixe de la fonction cosinus, méthode de la sécante.
 */
const exam: Exam = {
  id: "llg-tle-continuite-4",
  levelId: "terminale",
  chapterId: "tle-continuite",
  title: "Devoir type LLG / Henry-IV — Continuité et théorème des valeurs intermédiaires (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : étude complète de f(x)=e^x-x-2 avec réinvestissement de la dérivation et de la convexité, point fixe de la fonction cosinus, méthode de la sécante. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité",
    "Théorème des valeurs intermédiaires",
    "Dérivation et convexité",
    "Méthode de la sécante",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Étude complète de f(x) = e^x - x - 2
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Étude complète de f(x) = e^x - x - 2",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=e^x-x-2.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Cet exercice réinvestit les résultats de dérivation et de convexité de la classe de Terminale : on rappelle que $f$ est dérivable sur $\mathbb{R}$, que $(e^x)'=e^x$ et que $f$ est deux fois dérivable sur $\mathbb{R}$. L'objectif est de dresser le tableau de variations de $f$, de montrer que l'équation $f(x)=0$ admet exactement deux solutions réelles, puis d'en donner une valeur approchée. On rappelle enfin le résultat de convexité : si $f''>0$ sur un intervalle $I$, alors $f$ est convexe sur $I$ et sa courbe est située au-dessus de chacune de ses tangentes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "exp(x)-1", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto e^x$ est dérivable sur $\mathbb{R}$ et a pour dérivée elle-même. La fonction affine $x\mapsto -x-2$ est dérivable sur $\mathbb{R}$, de dérivée $-1$. Par somme, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=e^x-1.$$
**Réponse :** $f'(x)=e^x-1$.`,
          skills: ["Dérivation", "Fonction exponentielle", "Réinvestissement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est le sens de variation de $f$ sur $\mathbb{R}$ ?`,
          options: [
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`$f$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$, avec un minimum $f(0)=-1$.`,
            r`$f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$, avec un maximum $f(0)=-1$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Étudions le signe de $f'(x)=e^x-1$. La fonction exponentielle est strictement croissante sur $\mathbb{R}$ et $e^0=1$, donc :
$$e^x-1<0\iff e^x<1\iff x<0,\qquad e^x-1=0\iff x=0,\qquad e^x-1>0\iff x>0.$$
Ainsi $f'$ est strictement négative sur $]-\infty\,;\,0[$, nulle en $0$, et strictement positive sur $]0\,;\,+\infty[$. La fonction $f$ est donc strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$. Elle admet un minimum en $0$, et ce minimum vaut
$$f(0)=e^0-0-2=1-2=-1.$$
La bonne réponse est la troisième proposition.`,
          skills: ["Dérivation", "Signe de la dérivée", "Tableau de variations", "Fonction exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$\displaystyle\lim_{x\to-\infty}f(x)=+\infty$.`,
            r`$f(-2)=e^{-2}$.`,
            r`L'équation $f(x)=0$ admet exactement deux solutions dans $\mathbb{R}$, l'une strictement négative et l'autre strictement positive.`,
            r`$f(0)=0$.`,
            r`La fonction $f$ est strictement croissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`**Proposition 1.** Quand $x\to-\infty$, $e^x\to0$ et $-x-2\to+\infty$. Par somme, $f(x)=e^x-x-2\to+\infty$ (somme d'une quantité qui tend vers $0$ et d'une quantité qui tend vers $+\infty$ : limite déterminée). Proposition vraie.

**Proposition 2.** $f(-2)=e^{-2}-(-2)-2=e^{-2}+2-2=e^{-2}$. Proposition vraie.

**Proposition 3.** D'après la question 2, $f$ est strictement décroissante sur $]-\infty\,;\,0]$ et $f(0)=-1$. Or $\displaystyle\lim_{x\to-\infty}f(x)=+\infty$ : la fonction $f$ prend donc toutes les valeurs de $[-1\,;\,+\infty[$ sur $]-\infty\,;\,0]$ (théorème de la bijection), et en particulier la valeur $0$ une unique fois. Plus précisément, $f(-2)=e^{-2}>0$ et $f(-1)=e^{-1}+1-2=e^{-1}-1<0$ (car $e^{-1}<1$), donc le TVI appliqué à $f$, continue et strictement décroissante sur $[-2\,;\,-1]$, donne l'existence d'une unique solution $\alpha\in\,]-2\,;\,-1[$ à l'équation $f(x)=0$.

Sur $[0\,;\,+\infty[$, $f$ est continue et strictement croissante, avec $f(0)=-1<0$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ : il existe donc une unique solution $\beta\in\,]0\,;\,+\infty[$ à $f(x)=0$. Plus précisément, $f(1)=e-3<0$ (car $e<3$) et $f(2)=e^2-4>0$ (car $e>2$), donc $\beta\in\,]1\,;\,2[$.

Comme $f$ ne s'annule ni sur $]-\infty\,;\,0]$ en dehors de $\alpha$, ni sur $[0\,;\,+\infty[$ en dehors de $\beta$, l'équation admet exactement deux solutions, $\alpha<0<\beta$. Proposition vraie.

**Proposition 4.** $f(0)=e^0-0-2=1-2=-1\neq0$. Proposition fausse.

**Proposition 5.** $f$ est décroissante sur $]-\infty\,;\,0]$ puis croissante sur $[0\,;\,+\infty[$ (question 2) : elle n'est pas croissante sur $\mathbb{R}$ tout entier. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Limites en l'infini", "TVI", "Théorème de la bijection", "Tableau de variations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Donner une valeur approchée de la solution positive $\beta$ de l'équation $f(x)=0$, arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 1.15, tolerance: 0.005 },
          points: 2,
          solution: r`D'après la question 3, $\beta\in\,]1\,;\,2[$ et $f$ est strictement croissante sur $[1\,;\,2]$. Calculons, à l'aide de la calculatrice, les valeurs de $f$ :
$$f(1{,}14)=e^{1{,}14}-1{,}14-2\approx 3{,}1268-3{,}14=-0{,}0132<0,$$
$$f(1{,}15)=e^{1{,}15}-1{,}15-2\approx 3{,}1582-3{,}15=0{,}0082>0.$$
Comme $f$ est strictement croissante, $f(1{,}14)<f(\beta)<f(1{,}15)$ entraîne
$$1{,}14<\beta<1{,}15.$$
Pour préciser l'arrondi à $10^{-2}$, calculons $f(1{,}145)$ et $f(1{,}146)$ :
$$f(1{,}145)\approx 3{,}1424-3{,}145=-0{,}0026<0,\qquad f(1{,}146)\approx 3{,}1456-3{,}146=-0{,}0004<0,$$
$$f(1{,}1462)=e^{1{,}1462}-1{,}1462-2\approx 3{,}146215-3{,}1462\approx 0{,}000015>0.$$
Ainsi $1{,}146<\beta<1{,}1462$ (plus précisément $\beta\approx 1{,}14619$). Le chiffre des centièmes est $4$ et le chiffre des millièmes est $6\geqslant 5$, donc l'arrondi à $10^{-2}$ est
$$\beta\approx 1{,}15.$$
**Réponse :** $1{,}15$.`,
          skills: ["TVI", "Encadrement", "Arrondi", "Calculatrice"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`En utilisant la convexité de $f$, laquelle des affirmations suivantes est vraie ?`,
          options: [
            r`$f$ est concave sur $\mathbb{R}$.`,
            r`$f$ est convexe sur $\mathbb{R}$ et, pour tout réel $x$, $f(x)\geqslant -1$.`,
            r`La tangente à $\mathcal{C}_f$ au point d'abscisse $0$ a pour équation $y=x-1$.`,
            r`Pour tout réel $x$, $f(x)\leqslant -1$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`La fonction $f$ est deux fois dérivable sur $\mathbb{R}$, avec
$$f''(x)=(e^x-1)'=e^x.$$
Or $e^x>0$ pour tout réel $x$ : la fonction $f$ est donc strictement convexe sur $\mathbb{R}$. Sa courbe $\mathcal{C}_f$ est située au-dessus de chacune de ses tangentes. En particulier, la tangente au point d'abscisse $0$ a pour équation
$$y=f(0)+f'(0)(x-0)=-1+0\times x=-1,$$
donc pour tout réel $x$, $f(x)\geqslant -1$ (avec égalité seulement en $x=0$). La deuxième proposition est vraie.

Les autres sont fausses : $f$ n'est pas concave ($f''>0$), la tangente en $0$ est $y=-1$ et non $y=x-1$, et l'inégalité $f(x)\leqslant -1$ est contredite par $f(1)=e-3\approx-0{,}28>-1$ (ou par le fait que $f\to+\infty$ en $-\infty$).`,
          skills: ["Convexité", "Dérivée seconde", "Tangente", "Inégalité"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Point fixe de la fonction cosinus
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Point fixe de la fonction cosinus",
      statement: r`On s'intéresse à l'équation $\cos x=x$, c'est-à-dire à la recherche d'un point fixe de la fonction cosinus. Pour cela, on pose pour tout $x\in[0\,;\,1]$ :
$$g(x)=\cos x-x.$$
On rappelle que la fonction cosinus est dérivable sur $\mathbb{R}$, de dérivée $x\mapsto-\sin x$, et que pour tout réel $x\in[0\,;\,1]$, on a $\sin x\geqslant0$. L'objectif est de démontrer que l'équation $\cos x=x$ admet une unique solution $\alpha$ dans $[0\,;\,1]$, puis d'en donner une valeur approchée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, laquelle décrit correctement la fonction $g$ sur $[0\,;\,1]$ ?`,
          options: [
            r`$g$ est continue et strictement croissante sur $[0\,;\,1]$.`,
            r`$g$ est continue et strictement décroissante sur $[0\,;\,1]$.`,
            r`$g$ est continue mais non monotone sur $[0\,;\,1]$.`,
            r`$g$ n'est pas continue sur $[0\,;\,1]$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La fonction $x\mapsto\cos x$ est dérivable, donc continue, sur $\mathbb{R}$ ; la fonction $x\mapsto -x$ est continue. Par somme, $g$ est continue sur $[0\,;\,1]$.

Pour tout réel $x$, $g'(x)=-\sin x-1$. Or, pour $x\in[0\,;\,1]$, on a $\sin x\geqslant0$, donc $g'(x)=-\sin x-1\leqslant -1<0$. La fonction $g$ est donc strictement décroissante sur $[0\,;\,1]$.

La bonne réponse est la deuxième proposition.`,
          skills: ["Continuité", "Dérivation", "Stricte monotonie", "Fonctions trigonométriques"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que l'équation $\cos x=x$ admet une unique solution $\alpha$ dans $[0\,;\,1]$, puis donner une valeur approchée de $\alpha$ arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.739, tolerance: 0.0005 },
          points: 2.25,
          solution: r`**Existence.** La fonction $g$ est continue sur le segment $[0\,;\,1]$. Or
$$g(0)=\cos 0-0=1>0,\qquad g(1)=\cos 1-1.$$
Comme $0<1<\dfrac{\pi}{2}$ et que la fonction cosinus est strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, on a $\cos 1<\cos 0=1$, donc $g(1)<0$. Le nombre $0$ est compris entre $g(1)$ et $g(0)$ : d'après le théorème des valeurs intermédiaires, il existe au moins un réel $\alpha\in\,]0\,;\,1[$ tel que $g(\alpha)=0$, c'est-à-dire $\cos\alpha=\alpha$.

**Unicité.** La question 1 montre que $g$ est strictement décroissante sur $[0\,;\,1]$, donc injective : la solution $\alpha$ est unique.

**Valeur approchée.** Par dichotomie ou par balayage à la calculatrice, en utilisant la stricte décroissance de $g$ :
$$g(0{,}739)\approx 0{,}000142>0,\qquad g(0{,}7395)\approx -0{,}000694<0,$$
donc $0{,}739<\alpha<0{,}7395$. Plus précisément, $\alpha\approx 0{,}739085$. L'arrondi à $10^{-3}$ près est donc
$$\alpha\approx 0{,}739.$$
**Réponse :** $0{,}739$.`,
          skills: ["TVI", "Unicité", "Stricte monotonie", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$g(0)=1$.`,
            r`$g(1)=\cos 1-1<0$.`,
            r`Pour tout $x\in[0\,;\,1]$, on a $g(x)\geqslant0$.`,
            r`$\alpha\in\left]\dfrac12\,;\,1\right[$.`,
            r`$\cos\alpha=1-\alpha$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** $g(0)=\cos0-0=1$. Proposition vraie.

**Proposition 2.** $g(1)=\cos1-1$, et comme $\cos1<1$, $g(1)<0$. Proposition vraie.

**Proposition 3.** $g(0)=1>0$ et $g$ est strictement décroissante sur $[0\,;\,1]$ : pour tout $x\in[0\,;\,1]$, $g(x)\leqslant g(0)=1$ mais $g$ change de signe en $\alpha\approx0{,}739$. Par exemple $g(1)<0$, donc l'affirmation « $g(x)\geqslant0$ pour tout $x\in[0\,;\,1]$ » est fausse.

**Proposition 4.** On a $g\left(\dfrac12\right)=\cos\dfrac12-\dfrac12\approx0{,}8776-0{,}5=0{,}3776>0$ et $g(1)<0$. Comme $g$ est strictement décroissante, $\alpha\in\left]\dfrac12\,;\,1\right[$. Proposition vraie.

**Proposition 5.** $\alpha$ est défini par $g(\alpha)=0$, c'est-à-dire $\cos\alpha-\alpha=0$, soit $\cos\alpha=\alpha$ et non $1-\alpha$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["TVI", "Stricte monotonie", "Fonctions trigonométriques", "Équation"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Méthode de la sécante
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Méthode de la sécante",
      statement: r`On considère la fonction $h$ définie sur $\mathbb{R}$ par
$$h(x)=x^3-2.$$
L'unique solution de l'équation $h(x)=0$ est le réel $\sqrt[3]{2}$, noté $\gamma$. Lorsque la dérivée $h'$ est coûteuse à évaluer, on peut remplacer la tangente de la méthode de Newton par la sécante passant par deux points connus de la courbe. Étant donnés deux réels distincts $x_0$ et $x_1$ tels que $h(x_0)\neq h(x_1)$, la méthode de la sécante définit les termes suivants par
$$x_{n+1}=x_n-h(x_n)\,\frac{x_n-x_{n-1}}{h(x_n)-h(x_{n-1})}\qquad (n\geqslant 1).$$
Géométriquement, $x_{n+1}$ est l'abscisse du point d'intersection de la droite passant par les points de la courbe d'abscisses $x_{n-1}$ et $x_n$ avec l'axe des abscisses. On choisit $x_0=1$ et $x_1=2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut $x_2$ ?`,
          options: [
            r`$x_2=\dfrac67$`,
            r`$x_2=\dfrac87$`,
            r`$x_2=\dfrac97$`,
            r`$x_2=2$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`On applique la formule avec $n=1$ :
$$x_2=x_1-h(x_1)\,\frac{x_1-x_0}{h(x_1)-h(x_0)}.$$
Or $x_0=1$ et $x_1=2$, donc
$$h(1)=1^3-2=-1,\qquad h(2)=2^3-2=8-2=6,$$
$$x_1-x_0=2-1=1,\qquad h(x_1)-h(x_0)=6-(-1)=7.$$
Ainsi
$$x_2=2-6\times\frac{1}{7}=2-\frac67=\frac{14}{7}-\frac67=\frac87.$$
La bonne réponse est $x_2=\dfrac87$ (deuxième proposition).`,
          skills: ["Méthode de la sécante", "Calcul fractionnaire", "Fonction polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Donner une valeur approchée de $x_3$ arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 1.21, tolerance: 0.005 },
          points: 1.75,
          solution: r`On applique la formule avec $n=2$ :
$$x_3=x_2-h(x_2)\,\frac{x_2-x_1}{h(x_2)-h(x_1)}.$$
D'après la question 1, $x_2=\dfrac87$ et $x_1=2$. Calculons exactement :
$$h\left(\frac87\right)=\left(\frac87\right)^3-2=\frac{512}{343}-2=\frac{512-686}{343}=-\frac{174}{343},$$
$$x_2-x_1=\frac87-2=-\frac67,\qquad h(x_2)-h(x_1)=-\frac{174}{343}-6=\frac{-174-2058}{343}=-\frac{2232}{343}.$$
Le rapport vaut donc
$$\frac{x_2-x_1}{h(x_2)-h(x_1)}=\frac{-\frac67}{-\frac{2232}{343}}=\frac67\times\frac{343}{2232}=\frac{6\times49}{2232}=\frac{294}{2232}=\frac{49}{372}.$$
Puis
$$h(x_2)\,\frac{x_2-x_1}{h(x_2)-h(x_1)}=-\frac{174}{343}\times\frac{49}{372}=-\frac{174\times49}{343\times372}=-\frac{29}{434},$$
car $343=49\times7$ et $174\times49/(343\times372)=174/(7\times372)=29/434$ (en divisant numérateur et dénominateur par $6$). Ainsi
$$x_3=\frac87-\left(-\frac{29}{434}\right)=\frac87+\frac{29}{434}=\frac{8\times62}{434}+\frac{29}{434}=\frac{496+29}{434}=\frac{525}{434}.$$
Or
$$x_3=\frac{525}{434}\approx 1{,}209677.$$
Le chiffre des centièmes est $0$ et le chiffre des millièmes est $9\geqslant5$, donc l'arrondi à $10^{-2}$ est $1{,}21$.
**Réponse :** $x_3=\dfrac{525}{434}\approx 1{,}21$.`,
          skills: ["Méthode de la sécante", "Calcul fractionnaire", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À quel intervalle appartient la racine $\gamma=\sqrt[3]{2}$ de l'équation $h(x)=0$ ?`,
          options: [
            r`$\gamma\in\,]1\,;\,\dfrac87[$`,
            r`$\gamma=\dfrac87$`,
            r`$\gamma\in\,\left]\dfrac87\,;\,\dfrac32\right[$`,
            r`$\gamma\in\,\left]\dfrac32\,;\,2\right[$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`La fonction $h$ est strictement croissante sur $\mathbb{R}$ (sa dérivée $h'(x)=3x^2$ est positive et ne s'annule qu'en $0$, ou plus simplement : si $x<y$, alors $x^3<y^3$). On a
$$h\left(\frac87\right)=-\frac{174}{343}<0\qquad\text{(question 2)}$$
et
$$h\left(\frac32\right)=\left(\frac32\right)^3-2=\frac{27}{8}-2=\frac{27-16}{8}=\frac{11}{8}>0.$$
Comme $h$ est strictement croissante et que $h\left(\dfrac87\right)<0<h\left(\dfrac32\right)$, on a
$$\frac87<\gamma<\frac32.$$
La bonne réponse est la troisième proposition.`,
          skills: ["TVI", "Stricte monotonie", "Encadrement", "Racine cubique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`La méthode de la sécante utilise deux valeurs initiales distinctes.`,
            r`La méthode de Newton utilise la tangente à la courbe en un point, tandis que la méthode de la sécante utilise une droite passant par deux points de la courbe.`,
            r`Avec $x_0=1$ et $x_1=2$, la suite des approximations de la méthode de la sécante converge vers $\gamma=\sqrt[3]{2}$.`,
            r`La racine $\gamma$ de $h(x)=0$ est un nombre rationnel.`,
            r`La méthode de dichotomie ne nécessite qu'une seule valeur initiale.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`**Proposition 1.** La formule de la sécante fait intervenir $x_{n-1}$ et $x_n$, et le quotient $\dfrac{x_n-x_{n-1}}{h(x_n)-h(x_{n-1})}$ n'a de sens que si $x_n\neq x_{n-1}$ et $h(x_n)\neq h(x_{n-1})$ : il faut bien deux valeurs initiales distinctes. Proposition vraie.

**Proposition 2.** C'est la description géométrique des deux méthodes : Newton approche la courbe par sa tangente au point d'abscisse $x_n$, la sécante par la corde passant par les points d'abscisses $x_{n-1}$ et $x_n$. Proposition vraie.

**Proposition 3.** On admet le résultat classique de convergence de la méthode de la sécante : dans le cas présent, $x_0=1$, $x_1=2$, le terme $x_2\approx1{,}143$ puis $x_3\approx1{,}210$ se rapprochent de $\gamma\approx1{,}260$ (et $x_4\approx1{,}265$, $x_5\approx1{,}260$). La suite converge vers $\gamma=\sqrt[3]{2}$. Proposition vraie.

**Proposition 4.** Si $\gamma=\sqrt[3]{2}$ était rationnel, disons $\gamma=\dfrac pq$ avec $p,q$ entiers non nuls premiers entre eux, alors $p^3=2q^3$. Le nombre $p^3$ serait pair, donc $p$ serait pair ; écrivons $p=2k$. Alors $8k^3=2q^3$, soit $q^3=4k^3$, ce qui montre que $q^3$ est pair et donc $q$ pair. C'est absurde car $p$ et $q$ seraient tous deux pairs, contredisant qu'ils sont premiers entre eux. Ainsi $\gamma$ est irrationnel. Proposition fausse.

**Proposition 5.** La méthode de dichotomie nécessite deux valeurs initiales $a_0$ et $b_0$ encadrant la racine, avec $h(a_0)h(b_0)\leqslant0$ : il faut un intervalle de départ, donc deux bornes. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Méthode de la sécante", "Méthode de Newton", "Dichotomie", "Irrationalité"],
        },
      ],
    },
  ],
};

export default exam;
