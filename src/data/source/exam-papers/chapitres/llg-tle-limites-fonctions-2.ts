import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Limites de fonctions n°2 (entraînement).
 * Limites avec racines carrées, famille de fonctions rationnelles et asymptotes,
 * théorème des gendarmes et fonctions oscillantes.
 */
const exam: Exam = {
  id: "llg-tle-limites-fonctions-2",
  levelId: "terminale",
  chapterId: "tle-limites-fonctions",
  title: "Devoir type LLG / Henry-IV — Limites de fonctions (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : limites avec racines carrées et expressions conjuguées, famille de fonctions rationnelles et asymptotes obliques, théorème des gendarmes sur des fonctions oscillantes. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de fonctions",
    "Racines carrées",
    "Asymptotes",
    "Théorème des gendarmes",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Limites avec racines carrées
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Limites avec racines carrées",
      statement: r`On considère les fonctions
$$f(x)=\sqrt{x^2+1}-x\quad (x\in\mathbb{R}),\qquad g(x)=\sqrt{x^2+1}+x\quad (x\in\mathbb{R}),\qquad h(x)=\frac{\sqrt{x+3}-2}{x-1}\quad (x\geqslant -3,\ x\neq 1).$$
On note $\mathcal{C}_f$ et $\mathcal{C}_g$ les courbes représentatives de $f$ et de $g$ dans un repère orthonormé. On étudie leurs limites aux bornes de leurs domaines respectifs, en particulier les formes indéterminées faisant intervenir une racine carrée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty} f(x)$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Quand $x\to+\infty$, $\sqrt{x^2+1}\to+\infty$ et $-x\to-\infty$ : la forme est indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $\sqrt{x^2+1}+x$, qui est strictement positif pour $x>0$ :
$$f(x)=\frac{\left(\sqrt{x^2+1}-x\right)\left(\sqrt{x^2+1}+x\right)}{\sqrt{x^2+1}+x}=\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac{1}{\sqrt{x^2+1}+x}.$$
Or, quand $x\to+\infty$, $\sqrt{x^2+1}\to+\infty$ et $x\to+\infty$, donc le dénominateur tend vers $+\infty$. Par quotient d'une constante par une fonction qui tend vers $+\infty$,
$$\lim_{x\to+\infty} f(x)=0.$$
**Réponse :** $\displaystyle\lim_{x\to+\infty} f(x)=0$.`,
          skills: ["Expression conjuguée", "Forme indéterminée ∞−∞", "Limite en +∞"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to-\infty} g(x)$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x\to-\infty$, on peut utiliser l'expression conjuguée en remarquant que $\sqrt{x^2+1}-x>0$ pour tout réel $x$ (car $\sqrt{x^2+1}>\sqrt{x^2}=|x|\geqslant x$). Pour tout réel $x$,
$$g(x)=\frac{\left(\sqrt{x^2+1}+x\right)\left(\sqrt{x^2+1}-x\right)}{\sqrt{x^2+1}-x}=\frac{1}{\sqrt{x^2+1}-x}.$$
Quand $x\to-\infty$, $\sqrt{x^2+1}\to+\infty$ et $-x\to+\infty$, donc le dénominateur tend vers $+\infty$. Ainsi
$$\lim_{x\to-\infty} g(x)=0.$$
On pouvait aussi factoriser : pour $x<0$, $\sqrt{x^2+1}=|x|\sqrt{1+\dfrac{1}{x^2}}=-x\sqrt{1+\dfrac{1}{x^2}}$, d'où
$$g(x)=-x\sqrt{1+\frac{1}{x^2}}+x=-x\left(\sqrt{1+\frac{1}{x^2}}-1\right)=-x\cdot\frac{\dfrac{1}{x^2}}{\sqrt{1+\dfrac{1}{x^2}}+1}=\frac{-\dfrac1x}{\sqrt{1+\dfrac{1}{x^2}}+1}\xrightarrow[x\to-\infty]{}0.$$
**Réponse :** $\displaystyle\lim_{x\to-\infty} g(x)=0$.`,
          skills: ["Expression conjuguée", "Limite en −∞", "Racine carrée et valeur absolue"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\displaystyle\lim_{x\to 1} h(x)$.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1.75,
          solution: r`En $x=1$, le numérateur tend vers $\sqrt{1+3}-2=\sqrt4-2=0$ et le dénominateur tend vers $0$ : forme indéterminée $\dfrac{0}{0}$. Multiplions le numérateur et le dénominateur par l'expression conjuguée $\sqrt{x+3}+2$ du numérateur. Pour tout $x\neq 1$ (avec $x\geqslant -3$) :
$$h(x)=\frac{\left(\sqrt{x+3}-2\right)\left(\sqrt{x+3}+2\right)}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{(x+3)-4}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{x-1}{(x-1)\left(\sqrt{x+3}+2\right)}.$$
Comme $x\neq 1$, on peut simplifier par $x-1$ :
$$h(x)=\frac{1}{\sqrt{x+3}+2}.$$
Quand $x\to 1$, $\sqrt{x+3}\to\sqrt4=2$ (continuité de la racine carrée en $4$), donc le dénominateur tend vers $2+2=4$ et
$$\lim_{x\to 1} h(x)=\frac{1}{4}.$$
**Réponse :** $\displaystyle\lim_{x\to 1} h(x)=\frac14=0{,}25$.`,
          skills: ["Forme indéterminée 0/0", "Expression conjuguée", "Limite en un point"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La droite d'équation $y=0$ est asymptote à $\mathcal{C}_f$ en $+\infty$.`,
            r`La droite d'équation $y=2x$ est asymptote à $\mathcal{C}_g$ en $+\infty$.`,
            r`Pour tout réel $x$, $f(x)>0$.`,
            r`$\displaystyle\lim_{x\to-\infty} f(x)=0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`**Proposition 1.** D'après la question 1, $\displaystyle\lim_{x\to+\infty} f(x)=0$ : la droite $y=0$ (l'axe des abscisses) est bien asymptote horizontale à $\mathcal{C}_f$ en $+\infty$. Proposition vraie.

**Proposition 2.** Pour $x>0$,
$$\frac{g(x)}{x}=\frac{\sqrt{x^2+1}+x}{x}=\sqrt{1+\frac{1}{x^2}}+1\xrightarrow[x\to+\infty]{}2.$$
La seule asymptote oblique éventuelle en $+\infty$ a donc pour coefficient directeur $2$. Or, d'après la question 1,
$$g(x)-2x=\sqrt{x^2+1}-x=f(x)\xrightarrow[x\to+\infty]{}0.$$
La droite d'équation $y=2x$ est donc bien une asymptote à $\mathcal{C}_g$ en $+\infty$. Proposition vraie. *(En revanche, $\mathcal{C}_g$ n'a pas d'asymptote horizontale en $+\infty$ puisque $g(x)\to+\infty$.)*

**Proposition 3.** Pour tout réel $x$, $\sqrt{x^2+1}>\sqrt{x^2}=|x|\geqslant x$, donc $f(x)=\sqrt{x^2+1}-x>0$. Proposition vraie.

**Proposition 4.** Quand $x\to-\infty$, $\sqrt{x^2+1}\to+\infty$ et $-x\to+\infty$, donc par somme $f(x)\to+\infty$ (limite déterminée). En particulier $\displaystyle\lim_{x\to-\infty}f(x)\neq0$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Asymptote horizontale", "Asymptote oblique", "Position relative", "Limite en −∞"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Famille de fonctions et asymptotes
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Famille de fonctions rationnelles et asymptotes",
      statement: r`Pour tout réel $a$, on considère la fonction $f_a$ définie sur $\mathbb{R}\setminus\{1\}$ par
$$f_a(x)=\frac{x^2+ax+3}{x-1}.$$
On note $\mathcal{C}_a$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier, en fonction du paramètre $a$, l'existence d'une asymptote oblique et d'une asymptote verticale, ainsi que la position relative de $\mathcal{C}_a$ par rapport à son asymptote oblique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la valeur du réel $a$ pour laquelle la droite $\Delta\,:\,y=x+2$ est asymptote oblique à $\mathcal{C}_a$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x\neq 1$, effectuons la division euclidienne de $x^2+ax+3$ par $x-1$. On peut écrire
$$x^2+ax+3=(x-1)(x+a+1)+(a+4).$$
En effet, en développant : $(x-1)(x+a+1)=x^2+ax+x-x-a-1=x^2+ax-a-1$, et en ajoutant $a+4$ on retrouve bien $x^2+ax+3$. Ainsi, pour tout réel $x\neq 1$,
$$f_a(x)=x+a+1+\frac{a+4}{x-1}.$$
Quand $x\to+\infty$ ou $x\to-\infty$, le terme $\dfrac{a+4}{x-1}$ tend vers $0$, donc
$$\lim_{x\to\pm\infty}\bigl(f_a(x)-(x+a+1)\bigr)=0.$$
La droite d'équation $y=x+a+1$ est donc asymptote oblique à $\mathcal{C}_a$ en $+\infty$ et en $-\infty$. Pour que cette asymptote soit $\Delta\,:\,y=x+2$, il faut et il suffit que
$$a+1=2\iff a=1.$$
**Réponse :** $a=1$.`,
          skills: ["Asymptote oblique", "Division euclidienne", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans cette question que $a=1$. Quelle est la position relative de $\mathcal{C}_1$ par rapport à $\Delta\,:\,y=x+2$ ?`,
          options: [
            r`$\mathcal{C}_1$ est strictement au-dessus de $\Delta$ pour tout $x\neq 1$.`,
            r`$\mathcal{C}_1$ est strictement au-dessus de $\Delta$ pour $x>1$ et strictement au-dessous pour $x<1$.`,
            r`$\mathcal{C}_1$ est strictement au-dessous de $\Delta$ pour $x>1$ et strictement au-dessus pour $x<1$.`,
            r`$\mathcal{C}_1$ coupe $\Delta$ au point d'abscisse $2$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Pour $a=1$, la question 1 donne, pour tout $x\neq 1$,
$$f_1(x)=x+2+\frac{5}{x-1},$$
donc
$$f_1(x)-(x+2)=\frac{5}{x-1}.$$
Le numérateur $5$ est strictement positif : le signe de cette différence est donc celui de $x-1$.
- Si $x>1$, alors $x-1>0$, donc $f_1(x)-(x+2)>0$ et $f_1(x)>x+2$ : la courbe $\mathcal{C}_1$ est strictement au-dessus de $\Delta$.
- Si $x<1$, alors $x-1<0$, donc $f_1(x)-(x+2)<0$ et $f_1(x)<x+2$ : la courbe $\mathcal{C}_1$ est strictement au-dessous de $\Delta$.

De plus, $\dfrac{5}{x-1}$ ne s'annule jamais, donc $\mathcal{C}_1$ ne coupe pas $\Delta$. La bonne réponse est la deuxième proposition.`,
          skills: ["Position relative", "Asymptote oblique", "Signe d'une expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose maintenant que $a=-4$. Montrer que $f_{-4}(x)=x-3$ pour tout réel $x\neq 1$, puis donner la valeur de $\displaystyle\lim_{x\to 1}f_{-4}(x)$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $a=-4$, le numérateur devient
$$x^2-4x+3.$$
Or $x^2-4x+3=(x-1)(x-3)$ (on vérifie en développant : $(x-1)(x-3)=x^2-4x+3$). Ainsi, pour tout réel $x\neq 1$,
$$f_{-4}(x)=\frac{(x-1)(x-3)}{x-1}=x-3.$$
La fonction $f_{-4}$ coïncide donc avec la fonction affine $x\mapsto x-3$ sur $\mathbb{R}\setminus\{1\}$. Par conséquent, quand $x\to 1$,
$$\lim_{x\to 1}f_{-4}(x)=\lim_{x\to 1}(x-3)=1-3=-2.$$
**Réponse :** la limite vaut $-2$ (elle ne dépend pas de la valeur de $f_{-4}(1)$, qui n'est pas définie).`,
          skills: ["Limite en un point", "Factorisation", "Valeur interdite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra admettre l'identité $f_a(x)=x+a+1+\dfrac{a+4}{x-1}$ pour tout $x\neq 1$.)`,
          options: [
            r`Pour tout réel $a\neq -4$, la droite d'équation $x=1$ est asymptote verticale à $\mathcal{C}_a$.`,
            r`Pour tout réel $a$, la droite d'équation $y=x+a+1$ est asymptote oblique à $\mathcal{C}_a$.`,
            r`Il existe une valeur de $a$ pour laquelle $f_a$ admet une limite finie en $1$.`,
            r`Pour $a=0$, on a $\displaystyle\lim_{x\to+\infty}f_0(x)=1$.`,
            r`Pour tout réel $a$ et tout réel $x\neq 1$, $f_a(x)=x+a+1+\dfrac{a+4}{x-1}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.25,
          solution: r`**Proposition 1.** Si $a\neq -4$, alors $a+4\neq 0$ et, pour tout $x\neq 1$,
$$f_a(x)=x+a+1+\frac{a+4}{x-1}.$$
Quand $x\to 1$, le terme $x+a+1$ tend vers $a+2$ (fini) tandis que $\dfrac{a+4}{x-1}$ tend vers $\pm\infty$ selon le signe de $a+4$ et le côté. Donc $f_a(x)\to\pm\infty$ en $1$ : la droite $x=1$ est asymptote verticale à $\mathcal{C}_a$. Proposition vraie.

**Proposition 2.** Pour tout réel $a$ (y compris $a=-4$, où le quotient est identiquement nul), $\displaystyle\lim_{x\to\pm\infty}\frac{a+4}{x-1}=0$, donc $\displaystyle\lim_{x\to\pm\infty}\bigl(f_a(x)-(x+a+1)\bigr)=0$ : la droite $y=x+a+1$ est asymptote oblique à $\mathcal{C}_a$ en $+\infty$ et en $-\infty$. Proposition vraie.

**Proposition 3.** Pour $a=-4$, on a vu à la question 3 que $\displaystyle\lim_{x\to 1}f_{-4}(x)=-2$, limite finie. Proposition vraie.

**Proposition 4.** Pour $a=0$, l'asymptote oblique est $y=x+1$, donc $f_0(x)=x+1+\dfrac{4}{x-1}\to+\infty$ quand $x\to+\infty$. La limite vaut $+\infty$ et non $1$. Proposition fausse.

**Proposition 5.** C'est l'identité établie à la question 1 par division euclidienne, valable pour tout réel $a$ et tout $x\neq 1$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Asymptote verticale", "Asymptote oblique", "Paramètre", "Limite en l'infini"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Théorème des gendarmes et fonctions oscillantes
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Théorème des gendarmes et fonctions oscillantes",
      statement: r`On rappelle que, pour tout réel $t$, on a $-1\leqslant \sin t\leqslant 1$ et $-1\leqslant \cos t\leqslant 1$. L'objectif de l'exercice est d'étudier trois limites en $+\infty$ faisant intervenir des fonctions oscillantes, que l'on encadre entre deux fonctions tendant vers la même limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Démontrer que $\displaystyle\lim_{x\to+\infty}\frac{\sin x}{x}=0$, puis donner cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Soit $x>0$. Comme $-1\leqslant \sin x\leqslant 1$, en divisant par $x>0$ (qui ne change pas le sens des inégalités) :
$$-\frac{1}{x}\leqslant \frac{\sin x}{x}\leqslant \frac{1}{x}.$$
Or $\displaystyle\lim_{x\to+\infty}\frac{1}{x}=0$ et $\displaystyle\lim_{x\to+\infty}\left(-\frac{1}{x}\right)=0$. Les deux fonctions englobantes tendent vers la même limite finie $0$ : d'après le théorème des gendarmes,
$$\lim_{x\to+\infty}\frac{\sin x}{x}=0.$$
On peut aussi écrire $\left|\dfrac{\sin x}{x}\right|\leqslant\dfrac1x$ et utiliser la variante avec valeur absolue.
**Réponse :** la limite vaut $0$.`,
          skills: ["Théorème des gendarmes", "Fonctions trigonométriques", "Encadrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{x+\cos x}{x-\sin x}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x>0$, factorisons par $x$ au numérateur et au dénominateur :
$$\frac{x+\cos x}{x-\sin x}=\frac{x\left(1+\dfrac{\cos x}{x}\right)}{x\left(1-\dfrac{\sin x}{x}\right)}=\frac{1+\dfrac{\cos x}{x}}{1-\dfrac{\sin x}{x}}.$$
D'après la question 1 (appliquée aussi à $\cos x$, dont la valeur absolue est majorée par $1$ de la même façon), on a
$$\lim_{x\to+\infty}\frac{\cos x}{x}=0\qquad\text{et}\qquad\lim_{x\to+\infty}\frac{\sin x}{x}=0.$$
Ainsi le numérateur $1+\dfrac{\cos x}{x}$ tend vers $1$ et le dénominateur $1-\dfrac{\sin x}{x}$ tend vers $1\neq 0$. Par quotient de limites déterminées :
$$\lim_{x\to+\infty}\frac{x+\cos x}{x-\sin x}=\frac{1+0}{1-0}=1.$$
**Réponse :** la limite vaut $1$.`,
          skills: ["Théorème des gendarmes", "Factorisation", "Quotient de limites"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to+\infty}\frac{x\sin x}{x^2+1}$ ?`,
          options: [
            r`$0$`,
            r`$1$`,
            r`$+\infty$`,
            r`Cette limite n'existe pas, la fonction oscillant sans se stabiliser.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour tout réel $x$, on a $|\sin x|\leqslant 1$, donc
$$\left|\frac{x\sin x}{x^2+1}\right|=\frac{|x|\,|\sin x|}{x^2+1}\leqslant \frac{|x|}{x^2+1}.$$
Or, pour $x>0$, $\dfrac{x}{x^2+1}\leqslant\dfrac{x}{x^2}=\dfrac1x$ (car $x^2+1\geqslant x^2$), et de même pour $x<0$, $\dfrac{|x|}{x^2+1}\leqslant\dfrac1{|x|}$. Ainsi, pour tout $x\neq 0$,
$$0\leqslant\left|\frac{x\sin x}{x^2+1}\right|\leqslant\frac{1}{|x|}.$$
Comme $\displaystyle\lim_{x\to+\infty}\frac{1}{|x|}=\lim_{x\to+\infty}\frac1x=0$, le théorème des gendarmes donne
$$\lim_{x\to+\infty}\frac{x\sin x}{x^2+1}=0.$$
La bonne réponse est $0$ (première proposition).`,
          skills: ["Théorème des gendarmes", "Valeur absolue", "Fonctions oscillantes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\displaystyle\lim_{x\to+\infty}\frac{1+\sin x}{x}=0$.`,
            r`$\displaystyle\lim_{x\to+\infty}x\sin\frac1x=1$.`,
            r`$\displaystyle\lim_{x\to 0}\sin\frac1x=0$.`,
            r`Si $g(x)\leqslant f(x)\leqslant h(x)$ au voisinage de $+\infty$ avec $\displaystyle\lim_{x\to+\infty}g(x)=0$ et $\displaystyle\lim_{x\to+\infty}h(x)=1$, alors $\displaystyle\lim_{x\to+\infty}f(x)=\frac12$.`,
            r`$\displaystyle\lim_{x\to+\infty}\frac{3-\cos x}{x}=0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`**Proposition 1.** Pour $x>0$, $-1\leqslant\sin x\leqslant 1$ entraîne $0\leqslant 1+\sin x\leqslant 2$, donc
$$0\leqslant\frac{1+\sin x}{x}\leqslant\frac2x.$$
Comme $\dfrac2x\to0$ quand $x\to+\infty$, le théorème des gendarmes donne $\displaystyle\lim_{x\to+\infty}\frac{1+\sin x}{x}=0$. Proposition vraie.

**Proposition 2.** Posons $u=\dfrac1x$. Quand $x\to+\infty$, $u\to0^+$ et
$$x\sin\frac1x=\frac{1}{u}\sin u=\frac{\sin u}{u}.$$
Or $\displaystyle\lim_{u\to0}\frac{\sin u}{u}=1$ (c'est le nombre dérivé de la fonction sinus en $0$). Par composition des limites,
$$\lim_{x\to+\infty}x\sin\frac1x=1.$$
Proposition vraie.

**Proposition 3.** La fonction $x\mapsto\sin\dfrac1x$ n'admet pas de limite en $0$. En effet, pour $x_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}\to0^+$, on a $\sin\dfrac{1}{x_n}=\sin\left(\frac{\pi}{2}+2n\pi\right)=1$, tandis que pour $y_n=\dfrac{1}{2n\pi}\to0^+$, on a $\sin\dfrac{1}{y_n}=0$. Une fonction qui a une limite $L$ en $0$ vérifierait $f(x_n)\to L$ et $f(y_n)\to L$, d'où $L=1$ et $L=0$, contradiction. Proposition fausse.

**Proposition 4.** L'encadrement $g\leqslant f\leqslant h$ avec $g\to0$ et $h\to1$ ne permet pas de conclure : les deux bornes ne tendent pas vers la même limite. Par exemple, avec $g(x)=0$, $h(x)=1$ et $f(x)=\sin x$, on a bien $g\leqslant f\leqslant h$ et les limites annoncées, mais $f$ n'a pas de limite en $+\infty$. Proposition fausse.

**Proposition 5.** Pour $x>0$, $-1\leqslant\cos x\leqslant 1$ entraîne $2\leqslant 3-\cos x\leqslant 4$, donc
$$0\leqslant\frac{3-\cos x}{x}\leqslant\frac4x\xrightarrow[x\to+\infty]{}0.$$
Par le théorème des gendarmes, $\displaystyle\lim_{x\to+\infty}\frac{3-\cos x}{x}=0$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Théorème des gendarmes", "Taux d'accroissement", "Contre-exemple", "Fonctions oscillantes"],
        },
      ],
    },
  ],
};

export default exam;
