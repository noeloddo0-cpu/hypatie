import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Limites de fonctions n°1 (prise en main).
 * Calculs de limites et formes indéterminées, asymptotes et position relative,
 * croissances comparées et théorème des gendarmes.
 */
const exam: Exam = {
  id: "llg-tle-limites-fonctions-1",
  levelId: "terminale",
  chapterId: "tle-limites-fonctions",
  title: "Devoir type LLG / Henry-IV — Limites de fonctions (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : calculs de limites et formes indéterminées, asymptotes et position relative d'une courbe, croissances comparées et théorème des gendarmes. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de fonctions",
    "Formes indéterminées",
    "Asymptotes",
    "Croissances comparées",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Calculs de limites et formes indéterminées
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Calculs de limites et formes indéterminées",
      statement: r`On considère les trois fonctions suivantes :
$$f(x)=\frac{2x^2-3x+1}{x^2+4}\quad (x\in\mathbb{R}),\qquad g(x)=\frac{x^2-9}{x-3}\quad (x\neq 3),\qquad h(x)=\sqrt{x^2+2x}-x\quad (x\leqslant -2\ \text{ou}\ x\geqslant 0).$$
On note $\mathcal{C}_f$ la courbe représentative de $f$ dans un repère orthonormé. L'objectif est de calculer les limites de ces trois fonctions aux bornes de leur domaine, en identifiant à chaque fois la forme indéterminée éventuelle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty} f(x)$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`En $+\infty$, le numérateur $2x^2-3x+1$ et le dénominateur $x^2+4$ tendent tous deux vers $+\infty$ : on est en présence d'une forme indéterminée $\dfrac{\infty}{\infty}$. Factorisons par le terme de plus haut degré, c'est-à-dire par $x^2$, au numérateur et au dénominateur. Pour tout réel $x\neq 0$ :
$$f(x)=\frac{x^2\left(2-\dfrac{3}{x}+\dfrac{1}{x^2}\right)}{x^2\left(1+\dfrac{4}{x^2}\right)}=\frac{2-\dfrac{3}{x}+\dfrac{1}{x^2}}{1+\dfrac{4}{x^2}}.$$
Or $\displaystyle\lim_{x\to+\infty}\frac{3}{x}=0$, $\displaystyle\lim_{x\to+\infty}\frac{1}{x^2}=0$ et $\displaystyle\lim_{x\to+\infty}\frac{4}{x^2}=0$. Par somme, le numérateur tend vers $2$ et le dénominateur tend vers $1\neq 0$. Par quotient de limites déterminées,
$$\lim_{x\to+\infty} f(x)=\frac{2}{1}=2.$$
**Réponse :** $\displaystyle\lim_{x\to+\infty} f(x)=2$.`,
          skills: ["Limites en +∞", "Fraction rationnelle", "Terme dominant"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to 3} g(x)$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1,
          solution: r`En $3$, le numérateur $x^2-9$ tend vers $9-9=0$ et le dénominateur $x-3$ tend vers $0$ : la forme est indéterminée $\dfrac{0}{0}$. Comme $3$ est une racine évidente du numérateur, on factorise à l'aide de l'identité $a^2-b^2=(a-b)(a+b)$ :
$$x^2-9=(x-3)(x+3).$$
Ainsi, pour tout réel $x\neq 3$,
$$g(x)=\frac{(x-3)(x+3)}{x-3}=x+3.$$
La simplification est licite car, dans la définition d'une limite en $3$, on ne considère que des valeurs $x\neq 3$. Or la fonction affine $x\mapsto x+3$ admet pour limite en $3$ sa valeur en $3$ :
$$\lim_{x\to 3} g(x)=\lim_{x\to 3}(x+3)=3+3=6.$$
**Réponse :** $\displaystyle\lim_{x\to 3} g(x)=6$.`,
          skills: ["Limite en un point", "Forme indéterminée 0/0", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty} h(x)$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$0$`,
            r`$\dfrac12$`,
            r`$1$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Quand $x\to+\infty$, $\sqrt{x^2+2x}\to+\infty$ et $-x\to-\infty$ : il y a une forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $\sqrt{x^2+2x}+x$, qui est strictement positif pour $x>0$ :
$$h(x)=\frac{\left(\sqrt{x^2+2x}-x\right)\left(\sqrt{x^2+2x}+x\right)}{\sqrt{x^2+2x}+x}=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x}=\frac{2x}{\sqrt{x^2+2x}+x}.$$
Pour $x>0$, on a $\sqrt{x^2+2x}=\sqrt{x^2\left(1+\dfrac{2}{x}\right)}=x\sqrt{1+\dfrac{2}{x}}$ (car $x>0$, donc $\sqrt{x^2}=x$). En factorisant par $x$ au dénominateur :
$$h(x)=\frac{2x}{x\left(\sqrt{1+\dfrac{2}{x}}+1\right)}=\frac{2}{\sqrt{1+\dfrac{2}{x}}+1}.$$
Comme $\dfrac{2}{x}\to 0$ et que la fonction racine carrée est continue en $1$, le dénominateur tend vers $\sqrt{1}+1=2$. Par quotient,
$$\lim_{x\to+\infty} h(x)=\frac{2}{2}=1.$$
La proposition correcte est donc la troisième ($1$).`,
          skills: ["Forme indéterminée ∞−∞", "Expression conjuguée", "Limite avec racine"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\displaystyle\lim_{x\to-\infty} h(x)=+\infty$.`,
            r`La courbe $\mathcal{C}_f$ admet une asymptote verticale.`,
            r`Pour tout réel $x\neq 3$, $g(x)=x+3$.`,
            r`$\displaystyle\lim_{x\to-\infty} f(x)=0$.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2.25,
          solution: r`Reprenons chaque proposition.

**Proposition 1.** Quand $x\to-\infty$, on a $x^2+2x=x^2\left(1+\dfrac{2}{x}\right)\to+\infty$, donc $\sqrt{x^2+2x}\to+\infty$ ; par ailleurs $-x\to+\infty$. La somme de deux quantités qui tendent vers $+\infty$ tend vers $+\infty$ (limite déterminée, sans forme indéterminée) :
$$\lim_{x\to-\infty} h(x)=+\infty.$$
La proposition est vraie.

**Proposition 2.** Une asymptote verticale ne peut exister qu'en une valeur interdite $a$ telle que $f(x)\to\pm\infty$ quand $x\to a$. Or le dénominateur de $f$ est $x^2+4$, qui ne s'annule jamais sur $\mathbb{R}$ (car $x^2+4\geqslant 4>0$). La fonction $f$ est définie et continue sur $\mathbb{R}$ tout entier : $\mathcal{C}_f$ n'a aucune asymptote verticale. La proposition est fausse.

**Proposition 3.** Pour tout réel $x\neq 3$, on a $x^2-9=(x-3)(x+3)$, donc en simplifiant par $x-3\neq 0$ :
$$g(x)=\frac{(x-3)(x+3)}{x-3}=x+3.$$
La proposition est vraie.

**Proposition 4.** En $-\infty$, la méthode de factorisation par le terme dominant reste valable (pour $x\neq 0$) :
$$f(x)=\frac{2-\dfrac{3}{x}+\dfrac{1}{x^2}}{1+\dfrac{4}{x^2}}\xrightarrow[x\to-\infty]{}\frac{2-0+0}{1+0}=2.$$
Donc $\displaystyle\lim_{x\to-\infty} f(x)=2$ et non $0$. La proposition est fausse.

Les propositions vraies sont les propositions 1 et 3 (indices 0 et 2).`,
          skills: ["Limites en −∞", "Asymptote verticale", "Forme indéterminée", "Valeur interdite"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Asymptotes et position relative
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Asymptotes et position relative",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par
$$f(x)=\frac{x^2+3x+1}{x-1}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est de déterminer les asymptotes de $\mathcal{C}$ et la position relative de la courbe par rapport à son asymptote oblique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelles sont les limites de $f$ à gauche et à droite en $1$ ?`,
          options: [
            r`$\displaystyle\lim_{x\to 1^-}f(x)=-\infty$ et $\displaystyle\lim_{x\to 1^+}f(x)=+\infty$`,
            r`$\displaystyle\lim_{x\to 1^-}f(x)=+\infty$ et $\displaystyle\lim_{x\to 1^+}f(x)=-\infty$`,
            r`$\displaystyle\lim_{x\to 1}f(x)=+\infty$`,
            r`$\displaystyle\lim_{x\to 1}f(x)=5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Quand $x\to 1$, le numérateur tend vers $1^2+3\times 1+1=5$ et le dénominateur $x-1$ tend vers $0$. Il faut étudier le signe du dénominateur de chaque côté de $1$.

- **À gauche de $1$** ($x<1$) : $x-1<0$. Le numérateur tend vers $5>0$, donc par quotient le numérateur reste positif et le dénominateur est négatif : $f(x)\to-\infty$.
- **À droite de $1$** ($x>1$) : $x-1>0$, le numérateur tend vers $5>0$, donc $f(x)\to+\infty$.

Ainsi,
$$\lim_{x\to 1^-}f(x)=-\infty\qquad\text{et}\qquad\lim_{x\to 1^+}f(x)=+\infty.$$
Les limites à gauche et à droite sont différentes : $\displaystyle\lim_{x\to 1}f(x)$ n'existe pas. La droite d'équation $x=1$ est donc une asymptote verticale à $\mathcal{C}$. La première proposition est la bonne.`,
          skills: ["Asymptote verticale", "Limites à gauche et à droite", "Signe du dénominateur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la droite $\Delta$ d'équation $y=x+4$ est une asymptote oblique à $\mathcal{C}$. Donner la valeur exacte du nombre réel $b$ tel que $f(x)-(x+b)=\dfrac{5}{x-1}$ pour tout $x\neq 1$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Effectuons la division euclidienne du numérateur $x^2+3x+1$ par $x-1$, ou cherchons directement la forme $x+b+\dfrac{c}{x-1}$. Pour tout $x\neq 1$,
$$x+4+\frac{5}{x-1}=\frac{(x+4)(x-1)+5}{x-1}=\frac{x^2+3x-4+5}{x-1}=\frac{x^2+3x+1}{x-1}=f(x).$$
On a donc, pour tout réel $x\neq 1$,
$$f(x)-(x+4)=\frac{5}{x-1}.$$
Quand $x\to+\infty$ (comme quand $x\to-\infty$), $\dfrac{5}{x-1}\to 0$. Ainsi,
$$\lim_{x\to+\infty}\bigl(f(x)-(x+4)\bigr)=\lim_{x\to-\infty}\bigl(f(x)-(x+4)\bigr)=0.$$
La droite $\Delta\,:\,y=x+4$ est donc asymptote oblique à $\mathcal{C}$ en $+\infty$ et en $-\infty$. L'identification donne $b=4$.`,
          skills: ["Asymptote oblique", "Division euclidienne", "Limite en l'infini"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x>1$, la courbe $\mathcal{C}$ est située au-dessus de $\Delta$.`,
            r`Pour tout $x<1$, la courbe $\mathcal{C}$ est située au-dessous de $\Delta$.`,
            r`La droite $\Delta$ coupe $\mathcal{C}$ en un point.`,
            r`La courbe $\mathcal{C}$ admet une asymptote horizontale en $+\infty$.`,
            r`Pour tout $x\neq 1$, $f(x)-(x+4)=\dfrac{5}{x-1}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 3,
          solution: r`La position relative de $\mathcal{C}$ par rapport à $\Delta$ est donnée par le signe de
$$f(x)-(x+4)=\frac{5}{x-1}.$$
Le numérateur $5$ est strictement positif, donc le signe de cette différence est celui de $x-1$.

- Si $x>1$, alors $x-1>0$, donc $f(x)-(x+4)>0$, c'est-à-dire $f(x)>x+4$ : la courbe $\mathcal{C}$ est strictement au-dessus de $\Delta$. La proposition 1 est vraie.
- Si $x<1$, alors $x-1<0$, donc $f(x)-(x+4)<0$, c'est-à-dire $f(x)<x+4$ : la courbe $\mathcal{C}$ est strictement au-dessous de $\Delta$. La proposition 2 est vraie.
- L'équation $f(x)=x+4$ équivaudrait à $\dfrac{5}{x-1}=0$, ce qui n'a pas de solution (un quotient de numérateur non nul n'est jamais nul). La courbe ne rencontre donc jamais $\Delta$ : la proposition 3 est fausse.
- En $+\infty$, $f(x)=x+4+\dfrac{5}{x-1}\to+\infty$ : il n'y a pas d'asymptote horizontale (une asymptote horizontale correspondrait à une limite finie). La proposition 4 est fausse.
- L'identité $f(x)-(x+4)=\dfrac{5}{x-1}$ a été établie à la question 2 pour tout $x\neq 1$. La proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Position relative", "Asymptote oblique", "Signe d'une expression"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Croissances comparées et théorème des gendarmes
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Croissances comparées et théorème des gendarmes",
      statement: r`Dans cet exercice, on utilise les limites de croissance comparée du programme :
$$\lim_{x\to+\infty}\frac{\ln x}{x}=0,\qquad \lim_{x\to+\infty}\frac{e^x}{x}=+\infty,\qquad \lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty,\qquad \lim_{x\to0^+}x\ln x=0.$$
L'objectif est de calculer quatre limites faisant intervenir des fonctions logarithmiques, exponentielles ou trigonométriques, en justifiant chaque levée d'indétermination.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{x+\ln x}{x}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Quand $x\to+\infty$, le numérateur $x+\ln x$ tend vers $+\infty$ et le dénominateur $x$ tend vers $+\infty$ : la forme est indéterminée $\dfrac{\infty}{\infty}$. Divisant chaque terme du numérateur par $x\neq 0$ :
$$\frac{x+\ln x}{x}=\frac{x}{x}+\frac{\ln x}{x}=1+\frac{\ln x}{x}.$$
Or, par croissance comparée, $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$. Par somme de limites,
$$\lim_{x\to+\infty}\frac{x+\ln x}{x}=1+0=1.$$
**Réponse :** la limite vaut $1$.`,
          skills: ["Croissances comparées", "Logarithme", "Limite en +∞"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\left(e^x-x^2\right)$. Quelle est la bonne réponse ?`,
          options: [
            r`$0$`,
            r`$1$`,
            r`$+\infty$`,
            r`$-\infty$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Quand $x\to+\infty$, $e^x\to+\infty$ et $x^2\to+\infty$ : la différence est une forme indéterminée $+\infty-\infty$. Mettons $x^2$ en facteur (ce qui est licite pour $x>0$, donc $x^2\neq 0$) :
$$e^x-x^2=x^2\left(\frac{e^x}{x^2}-1\right).$$
Par croissance comparée, $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty$, donc la parenthèse $\dfrac{e^x}{x^2}-1$ tend vers $+\infty$. Par produit d'une fonction qui tend vers $+\infty$ (la parenthèse) par $x^2$ qui tend vers $+\infty$, on obtient
$$\lim_{x\to+\infty}\left(e^x-x^2\right)=+\infty.$$
L'exponentielle l'emporte sur toute puissance : la bonne réponse est $+\infty$ (troisième proposition).`,
          skills: ["Croissances comparées", "Exponentielle", "Forme indéterminée ∞−∞"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\displaystyle\lim_{x\to0^+}x\ln x$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.75,
          solution: r`Quand $x\to0^+$, $x\to0$ et $\ln x\to-\infty$ : la forme est indéterminée $0\times\infty$. C'est précisément la limite de croissance comparée admise au programme :
$$\lim_{x\to0^+}x\ln x=0.$$
On peut la retrouver en posant $t=\dfrac1x$, de sorte que $t\to+\infty$ et $\ln x=-\ln t$ :
$$x\ln x=\frac1t\times(-\ln t)=-\frac{\ln t}{t}.$$
Or $\displaystyle\lim_{t\to+\infty}\frac{\ln t}{t}=0$ par croissance comparée, donc $\displaystyle\lim_{x\to0^+}x\ln x=-0=0$.
**Réponse :** la limite vaut $0$.`,
          skills: ["Croissances comparées", "Limite en 0+", "Changement de variable"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{x+\sin x}{x-\cos x}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2.5,
          solution: r`Quand $x\to+\infty$, le numérateur et le dénominateur tendent vers $+\infty$ : forme indéterminée $\dfrac{\infty}{\infty}$. Factorisons par $x$ (pour $x>0$) au numérateur et au dénominateur :
$$\frac{x+\sin x}{x-\cos x}=\frac{x\left(1+\dfrac{\sin x}{x}\right)}{x\left(1-\dfrac{\cos x}{x}\right)}=\frac{1+\dfrac{\sin x}{x}}{1-\dfrac{\cos x}{x}}.$$
Majorons maintenant les termes oscillants. Pour tout réel $x>0$, on a $-1\leqslant \sin x\leqslant 1$, donc
$$-\frac1x\leqslant \frac{\sin x}{x}\leqslant \frac1x.$$
Comme $\dfrac1x\to0$ et $-\dfrac1x\to0$ quand $x\to+\infty$, le théorème des gendarmes donne $\displaystyle\lim_{x\to+\infty}\frac{\sin x}{x}=0$. De même, $-1\leqslant \cos x\leqslant 1$ entraîne
$$-\frac1x\leqslant -\frac{\cos x}{x}\leqslant \frac1x,$$
donc $\displaystyle\lim_{x\to+\infty}\frac{\cos x}{x}=0$. Le numérateur tend donc vers $1+0=1$ et le dénominateur vers $1-0=1\neq 0$. Par quotient,
$$\lim_{x\to+\infty}\frac{x+\sin x}{x-\cos x}=\frac{1}{1}=1.$$
**Réponse :** la limite vaut $1$.`,
          skills: ["Théorème des gendarmes", "Fonctions trigonométriques", "Limite en +∞"],
        },
      ],
    },
  ],
};

export default exam;
