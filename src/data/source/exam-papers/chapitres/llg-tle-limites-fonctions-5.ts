import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Limites de fonctions n°5 (défi grand lycée).
 * Limites fines avec racines et expressions conjuguées, famille de fonctions
 * rationnelles et asymptotes, croissances comparées en 0 et en l'infini,
 * développement asymptotique d'une racine carrée.
 */
const exam: Exam = {
  id: "llg-tle-limites-fonctions-5",
  levelId: "terminale",
  chapterId: "tle-limites-fonctions",
  title: "Devoir type LLG / Henry-IV — Limites de fonctions (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : limites fines avec racines et expressions conjuguées, famille de fonctions rationnelles et asymptotes, croissances comparées en 0 et en l'infini, développement asymptotique d'une racine carrée. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de fonctions",
    "Asymptotes",
    "Croissances comparées",
    "Développement asymptotique",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Limites fines avec racines carrées
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Limites fines avec racines carrées",
      statement: r`L'objectif de cet exercice est de calculer quatre limites en $+\infty$ ou en $-\infty$ faisant intervenir des différences de racines carrées, toujours de la forme indéterminée $+\infty-\infty$ ou $+\infty-\infty$ après un changement de signe. La méthode consiste à multiplier par l'expression conjuguée, puis à factoriser soigneusement en tenant compte du signe de $x$ (car $\sqrt{x^2}=|x|$).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x+\sqrt{x}}-\sqrt{x}\right)$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Quand $x\to+\infty$, $\sqrt{x+\sqrt{x}}\to+\infty$ et $\sqrt{x}\to+\infty$ : forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $\sqrt{x+\sqrt{x}}+\sqrt{x}$ (strictement positif pour $x>0$) :
$$\sqrt{x+\sqrt{x}}-\sqrt{x}=\frac{\left(\sqrt{x+\sqrt{x}}-\sqrt{x}\right)\left(\sqrt{x+\sqrt{x}}+\sqrt{x}\right)}{\sqrt{x+\sqrt{x}}+\sqrt{x}}=\frac{(x+\sqrt{x})-x}{\sqrt{x+\sqrt{x}}+\sqrt{x}}=\frac{\sqrt{x}}{\sqrt{x+\sqrt{x}}+\sqrt{x}}.$$
Pour $x>0$, factorisons par $\sqrt{x}$ au dénominateur :
$$\sqrt{x+\sqrt{x}}=\sqrt{x\left(1+\frac{\sqrt{x}}{x}\right)}=\sqrt{x}\sqrt{1+\frac{1}{\sqrt{x}}},$$
donc
$$\sqrt{x+\sqrt{x}}-\sqrt{x}=\frac{\sqrt{x}}{\sqrt{x}\left(\sqrt{1+\dfrac{1}{\sqrt{x}}}+1\right)}=\frac{1}{\sqrt{1+\dfrac{1}{\sqrt{x}}}+1}.$$
Comme $\dfrac{1}{\sqrt{x}}\to0$ quand $x\to+\infty$, le dénominateur tend vers $\sqrt1+1=2$. Par quotient,
$$\lim_{x\to+\infty}\left(\sqrt{x+\sqrt{x}}-\sqrt{x}\right)=\frac12.$$
**Réponse :** $\dfrac12=0{,}5$.`,
          skills: ["Expression conjuguée", "Forme indéterminée ∞−∞", "Limite en +∞"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right)$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x>0$, $\sqrt{x^2+2x}\to+\infty$ et $x\to+\infty$ : forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée :
$$\sqrt{x^2+2x}-x=\frac{\left(\sqrt{x^2+2x}-x\right)\left(\sqrt{x^2+2x}+x\right)}{\sqrt{x^2+2x}+x}=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x}=\frac{2x}{\sqrt{x^2+2x}+x}.$$
Pour $x>0$, $\sqrt{x^2+2x}=\sqrt{x^2\left(1+\dfrac2x\right)}=x\sqrt{1+\dfrac2x}$ (car $\sqrt{x^2}=x$), donc
$$\sqrt{x^2+2x}-x=\frac{2x}{x\left(\sqrt{1+\dfrac2x}+1\right)}=\frac{2}{\sqrt{1+\dfrac2x}+1}\xrightarrow[x\to+\infty]{}\frac{2}{\sqrt1+1}=1.$$
**Réponse :** la limite vaut $1$.`,
          skills: ["Expression conjuguée", "Racine carrée", "Limite en +∞"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x+1}-\sqrt{x^2-x+1}\right)$ ?`,
          options: [
            r`$0$`,
            r`$\dfrac12$`,
            r`$1$`,
            r`$2$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Quand $x\to+\infty$, les deux racines tendent vers $+\infty$ : forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $\sqrt{x^2+x+1}+\sqrt{x^2-x+1}>0$ :
$$\sqrt{x^2+x+1}-\sqrt{x^2-x+1}=\frac{\left(x^2+x+1\right)-\left(x^2-x+1\right)}{\sqrt{x^2+x+1}+\sqrt{x^2-x+1}}=\frac{2x}{\sqrt{x^2+x+1}+\sqrt{x^2-x+1}}.$$
Pour $x>0$, factorisons par $x$ dans chaque racine :
$$\sqrt{x^2+x+1}=x\sqrt{1+\frac1x+\frac{1}{x^2}},\qquad \sqrt{x^2-x+1}=x\sqrt{1-\frac1x+\frac{1}{x^2}}.$$
Ainsi
$$\sqrt{x^2+x+1}-\sqrt{x^2-x+1}=\frac{2x}{x\left(\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+\sqrt{1-\dfrac1x+\dfrac{1}{x^2}}\right)}=\frac{2}{\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+\sqrt{1-\dfrac1x+\dfrac{1}{x^2}}}.$$
Quand $x\to+\infty$, les deux racines du dénominateur tendent vers $1$, donc le dénominateur tend vers $1+1=2$ et la limite vaut $\dfrac22=1$. La bonne réponse est $1$ (troisième proposition).`,
          skills: ["Expression conjuguée", "Forme indéterminée ∞−∞", "Racine carrée"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+x}+x\right)$.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 1.75,
          solution: r`Pour $x\to-\infty$, $\sqrt{x^2+x}\to+\infty$ et $x\to-\infty$ : forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $\sqrt{x^2+x}-x$, qui est strictement positif pour $x<0$ (car $-x>0$) :
$$\sqrt{x^2+x}+x=\frac{\left(\sqrt{x^2+x}+x\right)\left(\sqrt{x^2+x}-x\right)}{\sqrt{x^2+x}-x}=\frac{(x^2+x)-x^2}{\sqrt{x^2+x}-x}=\frac{x}{\sqrt{x^2+x}-x}.$$
Attention au signe de $x$ ! Ici $x<0$, donc $\sqrt{x^2}=|x|=-x$ et
$$\sqrt{x^2+x}=\sqrt{x^2\left(1+\frac1x\right)}=-x\sqrt{1+\frac1x}.$$
Le dénominateur devient
$$\sqrt{x^2+x}-x=-x\sqrt{1+\frac1x}-x=-x\left(\sqrt{1+\frac1x}+1\right).$$
En reportant :
$$\sqrt{x^2+x}+x=\frac{x}{-x\left(\sqrt{1+\dfrac1x}+1\right)}=-\frac{1}{\sqrt{1+\dfrac1x}+1}.$$
Quand $x\to-\infty$, $\dfrac1x\to0$, donc le dénominateur tend vers $2$ et
$$\lim_{x\to-\infty}\left(\sqrt{x^2+x}+x\right)=-\frac12.$$
**Réponse :** $-\dfrac12=-0{,}5$.`,
          skills: ["Expression conjuguée", "Limite en −∞", "Valeur absolue", "Racine carrée"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Famille de fonctions rationnelles et asymptotes
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Famille de fonctions rationnelles et asymptotes",
      statement: r`Pour tout réel $m$, on considère la fonction $f_m$ définie sur $\mathbb{R}\setminus\{-1\}$ par
$$f_m(x)=\frac{x^2+(m-1)x+m}{x+1}.$$
On note $\mathcal{C}_m$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier, selon la valeur du paramètre $m$, l'asymptote oblique de $\mathcal{C}_m$ et la position de la courbe par rapport à celle-ci.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la valeur du réel $m$ pour laquelle l'asymptote oblique à $\mathcal{C}_m$ passe par l'origine $O$ du repère.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x\neq -1$, effectuons la division euclidienne du numérateur par $x+1$. Posons
$$x^2+(m-1)x+m=(x+1)(x+m-2)+2.$$
Vérifions en développant : $(x+1)(x+m-2)=x^2+(m-1)x+(m-2)$, et en ajoutant $2$ on obtient bien $x^2+(m-1)x+m$. Ainsi, pour tout réel $x\neq -1$,
$$f_m(x)=x+m-2+\frac{2}{x+1}.$$
Comme $\displaystyle\lim_{x\to\pm\infty}\frac{2}{x+1}=0$, la droite $\Delta_m\,:\,y=x+m-2$ est asymptote oblique à $\mathcal{C}_m$ en $+\infty$ et en $-\infty$. Cette droite passe par l'origine $O(0\,;\,0)$ si et seulement si son ordonnée à l'origine est nulle :
$$m-2=0\iff m=2.$$
**Réponse :** $m=2$.`,
          skills: ["Asymptote oblique", "Division euclidienne", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans cette question que $m=2$. Quelle est la position relative de $\mathcal{C}_2$ par rapport à son asymptote oblique $\Delta_2$ ?`,
          options: [
            r`$\mathcal{C}_2$ est strictement au-dessus de $\Delta_2$ pour $x>-1$ et strictement au-dessous pour $x<-1$.`,
            r`$\mathcal{C}_2$ est strictement au-dessous de $\Delta_2$ pour $x>-1$ et strictement au-dessus pour $x<-1$.`,
            r`$\mathcal{C}_2$ est strictement au-dessus de $\Delta_2$ pour tout $x\neq -1$.`,
            r`$\mathcal{C}_2$ coupe $\Delta_2$ au point d'abscisse $1$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour $m=2$, la question 1 donne, pour tout $x\neq -1$,
$$f_2(x)=x+\frac{2}{x+1}.$$
L'asymptote oblique est donc $\Delta_2\,:\,y=x$ (elle passe bien par l'origine), et
$$f_2(x)-x=\frac{2}{x+1}.$$
Le numérateur $2$ est strictement positif, donc le signe de cette différence est celui de $x+1$ :
- si $x>-1$, alors $x+1>0$, donc $f_2(x)>x$ : $\mathcal{C}_2$ est strictement au-dessus de $\Delta_2$ ;
- si $x<-1$, alors $x+1<0$, donc $f_2(x)<x$ : $\mathcal{C}_2$ est strictement au-dessous de $\Delta_2$.

De plus, $\dfrac{2}{x+1}$ ne s'annule jamais, donc $\mathcal{C}_2$ ne coupe pas $\Delta_2$. La bonne réponse est la première proposition.`,
          skills: ["Position relative", "Asymptote oblique", "Signe d'une expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra admettre l'identité $f_m(x)=x+m-2+\dfrac{2}{x+1}$ pour tout $x\neq -1$.)`,
          options: [
            r`Pour tout réel $m$, la droite d'équation $x=-1$ est asymptote verticale à $\mathcal{C}_m$.`,
            r`Pour tout réel $m$, la droite d'équation $y=x+m-2$ est asymptote oblique à $\mathcal{C}_m$.`,
            r`Il existe une valeur de $m$ pour laquelle $\mathcal{C}_m$ passe par le point de coordonnées $(1\,;\,2)$.`,
            r`Pour tout réel $m$ et tout réel $x\neq -1$, $f_m(x)=x+m-2+\dfrac{2}{x+1}$.`,
            r`Pour $m=2$, la courbe $\mathcal{C}_2$ coupe son asymptote oblique.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** Pour tout réel $m$ et tout $x\neq -1$,
$$f_m(x)=x+m-2+\frac{2}{x+1}.$$
Quand $x\to -1$, le terme $x+m-2$ tend vers $m-3$ (fini) et $\dfrac{2}{x+1}\to\pm\infty$ (le numérateur $2$ est non nul, indépendant de $m$). Donc $f_m(x)\to\pm\infty$ quand $x\to -1$ : la droite $x=-1$ est asymptote verticale à $\mathcal{C}_m$ pour tout $m$. Proposition vraie.

**Proposition 2.** Pour tout réel $m$, $\displaystyle\lim_{x\to\pm\infty}\frac{2}{x+1}=0$, donc $\displaystyle\lim_{x\to\pm\infty}\bigl(f_m(x)-(x+m-2)\bigr)=0$ : la droite $y=x+m-2$ est asymptote oblique à $\mathcal{C}_m$ en $+\infty$ et en $-\infty$. Proposition vraie.

**Proposition 3.** Calculons $f_m(1)$ : comme $1\neq -1$,
$$f_m(1)=\frac{1+(m-1)+m}{1+1}=\frac{2m}{2}=m.$$
La courbe $\mathcal{C}_m$ passe par le point $(1\,;\,2)$ si et seulement si $f_m(1)=2$, c'est-à-dire $m=2$. Une telle valeur existe. Proposition vraie.

**Proposition 4.** C'est l'identité obtenue à la question 1 par division euclidienne, valable pour tout $m$ et tout $x\neq -1$. Proposition vraie.

**Proposition 5.** Pour $m=2$, $f_2(x)-x=\dfrac{2}{x+1}$, qui ne s'annule jamais pour $x\neq -1$ : $\mathcal{C}_2$ ne coupe pas son asymptote oblique. Proposition fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Asymptote verticale", "Asymptote oblique", "Paramètre", "Position relative"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Croissances comparées en 0 et en l'infini
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Croissances comparées en 0 et en l'infini",
      statement: r`On rappelle les limites de croissance comparée suivantes, valables pour tout entier $n\geqslant 1$ :
$$\lim_{x\to+\infty}\frac{\ln x}{x^n}=0,\qquad \lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty,\qquad \lim_{x\to0^+}x\ln x=0.$$
L'objectif est de calculer trois limites où les puissances, le logarithme et l'exponentielle se combattent, en se ramenant par changement de variable ou factorisation aux formes de référence.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{(\ln x)^3}{x}$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $x>1$, posons $t=x^{\frac13}$ (c'est-à-dire $t=\sqrt[3]{x}$). Alors $x=t^3$ et, quand $x\to+\infty$, $t\to+\infty$. De plus,
$$\ln x=\ln(t^3)=3\ln t.$$
En remplaçant dans l'expression :
$$\frac{(\ln x)^3}{x}=\frac{(3\ln t)^3}{t^3}=27\left(\frac{\ln t}{t}\right)^3.$$
Or, par croissance comparée, $\displaystyle\lim_{t\to+\infty}\frac{\ln t}{t}=0$. Par passage au cube (la fonction cube est continue en $0$),
$$\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=27\times 0^3=0.$$
On pouvait aussi écrire $\dfrac{(\ln x)^3}{x}=\left(\dfrac{\ln x}{x^{1/3}}\right)^3$ et utiliser $\dfrac{\ln x}{x^{1/3}}\to0$ (conséquence de $\dfrac{\ln x}{x^n}\to0$ avec $n=1$ appliqué à $x^{1/3}$).
**Réponse :** la limite vaut $0$.`,
          skills: ["Croissances comparées", "Logarithme", "Changement de variable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to0^+}\sqrt{x}\,\ln x$ ?`,
          options: [
            r`$-\infty$`,
            r`$0$`,
            r`$\dfrac12$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Quand $x\to0^+$, $\sqrt{x}\to0$ et $\ln x\to-\infty$ : forme indéterminée $0\times\infty$. Posons $t=\sqrt{x}$ ; alors $x=t^2$ et, quand $x\to0^+$, $t\to0^+$. De plus, $\ln x=\ln(t^2)=2\ln t$, donc
$$\sqrt{x}\,\ln x=t\times 2\ln t=2\,t\ln t.$$
Or, par croissance comparée, $\displaystyle\lim_{t\to0^+}t\ln t=0$. Par conséquent,
$$\lim_{x\to0^+}\sqrt{x}\,\ln x=2\times 0=0.$$
La bonne réponse est $0$ (deuxième proposition).`,
          skills: ["Croissances comparées", "Limite en 0+", "Changement de variable", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{e^x-x^{100}}{e^x+x^{100}}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Quand $x\to+\infty$, $e^x-x^{100}$ et $e^x+x^{100}$ sont tous deux de la forme $\infty-\infty$ ou $\infty+\infty$ ; ne nous laissons pas tromper : factorisons par le terme dominant $e^x>0$ au numérateur et au dénominateur :
$$\frac{e^x-x^{100}}{e^x+x^{100}}=\frac{e^x\left(1-\dfrac{x^{100}}{e^x}\right)}{e^x\left(1+\dfrac{x^{100}}{e^x}\right)}=\frac{1-\dfrac{x^{100}}{e^x}}{1+\dfrac{x^{100}}{e^x}}.$$
Par croissance comparée (avec $n=100$), $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^{100}}=+\infty$, donc son inverse $\dfrac{x^{100}}{e^x}$ tend vers $0$. Le numérateur tend vers $1-0=1$ et le dénominateur vers $1+0=1\neq0$. Par quotient,
$$\lim_{x\to+\infty}\frac{e^x-x^{100}}{e^x+x^{100}}=\frac{1}{1}=1.$$
**Réponse :** la limite vaut $1$.`,
          skills: ["Croissances comparées", "Exponentielle", "Factorisation", "Puissances"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Pour aller plus loin : développement asymptotique d'une racine
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Développement asymptotique d'une racine carrée",
      statement: r`On considère la fonction $f$ définie par
$$f(x)=\sqrt{x^2+4x+1}.$$
Le polynôme $x^2+4x+1$ a pour racines $-2-\sqrt3$ et $-2+\sqrt3$, donc $f$ est définie sur
$$\mathcal{D}=\left]-\infty\,;\,-2-\sqrt3\right]\cup\left[-2+\sqrt3\,;\,+\infty\right[.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier le comportement de $f$ en $+\infty$ et en $-\infty$, de trouver une asymptote oblique en $+\infty$ et de préciser la position de $\mathcal{C}$ par rapport à cette asymptote à l'aide d'un développement asymptotique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelles sont les limites de $f$ en $+\infty$ et en $-\infty$ ?`,
          options: [
            r`$\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ et $\displaystyle\lim_{x\to-\infty}f(x)=+\infty$`,
            r`$\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ et $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$`,
            r`$\displaystyle\lim_{x\to+\infty}f(x)=0$ et $\displaystyle\lim_{x\to-\infty}f(x)=0$`,
            r`$f$ n'admet pas de limite en $-\infty$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`**En $+\infty$.** Pour $x>0$,
$$f(x)=\sqrt{x^2\left(1+\frac4x+\frac{1}{x^2}\right)}=x\sqrt{1+\frac4x+\frac{1}{x^2}},$$
car $\sqrt{x^2}=x$. Or $\dfrac4x\to0$ et $\dfrac{1}{x^2}\to0$, donc la racine tend vers $\sqrt1=1$ et, par produit, $f(x)\to+\infty$.

**En $-\infty$.** Pour $x<0$, on a $\sqrt{x^2}=|x|=-x$, donc
$$f(x)=-x\sqrt{1+\frac4x+\frac{1}{x^2}}.$$
Quand $x\to-\infty$, $-x\to+\infty$ et la racine tend vers $1$, donc par produit $f(x)\to+\infty$.

Ainsi $\displaystyle\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=+\infty$. La première proposition est la bonne.`,
          skills: ["Limites en l'infini", "Racine carrée", "Valeur absolue"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur du réel $a$ pour laquelle la droite d'équation $y=x+a$ est asymptote à $\mathcal{C}$ en $+\infty$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Pour $x$ assez grand, multiplions par l'expression conjuguée $\sqrt{x^2+4x+1}+x+a>0$ :
$$f(x)-(x+a)=\frac{\left(x^2+4x+1\right)-(x+a)^2}{\sqrt{x^2+4x+1}+x+a}=\frac{x^2+4x+1-\left(x^2+2ax+a^2\right)}{\sqrt{x^2+4x+1}+x+a}=\frac{(4-2a)x+1-a^2}{\sqrt{x^2+4x+1}+x+a}.$$
Quand $x\to+\infty$, le dénominateur tend vers $+\infty$ (car $\sqrt{x^2+4x+1}\sim x$ et $x+a\sim x$). Pour que le quotient tende vers $0$, il faut que le numérateur soit constant, c'est-à-dire que le coefficient de $x$ soit nul :
$$4-2a=0\iff a=2.$$
Réciproquement, pour $a=2$, le numérateur vaut $1-4=-3$ et le dénominateur tend vers $+\infty$, donc $f(x)-(x+2)\to0$. La droite $y=x+2$ est donc asymptote à $\mathcal{C}$ en $+\infty$.
**Réponse :** $a=2$.`,
          skills: ["Asymptote oblique", "Expression conjuguée", "Limite en +∞"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant le résultat de la question précédente, calculer $\displaystyle\lim_{x\to+\infty}x\bigl(f(x)-x-2\bigr)$.`,
          answer: { type: "numeric", value: -1.5, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $a=2$, le calcul de la question 2 donne, pour $x$ assez grand,
$$f(x)-(x+2)=\frac{-3}{\sqrt{x^2+4x+1}+x+2}.$$
Multiplions par $x>0$ :
$$x\bigl(f(x)-x-2\bigr)=\frac{-3x}{\sqrt{x^2+4x+1}+x+2}.$$
Pour lever l'indétermination $\dfrac{\infty}{\infty}$, factorisons par $x$ au dénominateur :
$$\sqrt{x^2+4x+1}+x+2=x\left(\sqrt{1+\frac4x+\frac{1}{x^2}}+1+\frac2x\right).$$
Ainsi
$$x\bigl(f(x)-x-2\bigr)=\frac{-3x}{x\left(\sqrt{1+\dfrac4x+\dfrac{1}{x^2}}+1+\dfrac2x\right)}=\frac{-3}{\sqrt{1+\dfrac4x+\dfrac{1}{x^2}}+1+\dfrac2x}.$$
Quand $x\to+\infty$, le dénominateur tend vers $\sqrt1+1+0=2$, donc la limite vaut $-\dfrac32$. On peut interpréter ce résultat ainsi : au voisinage de $+\infty$, $f(x)-x-2\sim-\dfrac{3}{2x}$, ce qui précise la position de la courbe sous son asymptote.
**Réponse :** $-\dfrac32=-1{,}5$.`,
          skills: ["Développement asymptotique", "Asymptote oblique", "Limite en +∞", "Expression conjuguée"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to-\infty}\bigl(f(x)+x\bigr)$ ?`,
          options: [
            r`$0$`,
            r`$-2$`,
            r`$2$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1,
          solution: r`Quand $x\to-\infty$, $f(x)\to+\infty$ et $x\to-\infty$ : forme indéterminée $+\infty-\infty$. Multiplions par l'expression conjuguée $f(x)-x>0$ (car $f(x)>0$ et $-x>0$) :
$$f(x)+x=\frac{\left(f(x)+x\right)\left(f(x)-x\right)}{f(x)-x}=\frac{f(x)^2-x^2}{f(x)-x}=\frac{(x^2+4x+1)-x^2}{f(x)-x}=\frac{4x+1}{f(x)-x}.$$
Divisons le numérateur et le dénominateur par $x<0$ :
$$f(x)+x=\frac{4+\dfrac1x}{\dfrac{f(x)}{x}-1}.$$
Or, pour $x<0$, on a vu à la question 1 que $f(x)=-x\sqrt{1+\dfrac4x+\dfrac{1}{x^2}}$, donc
$$\frac{f(x)}{x}=-\sqrt{1+\frac4x+\frac{1}{x^2}}\xrightarrow[x\to-\infty]{}-1.$$
Le dénominateur $\dfrac{f(x)}{x}-1$ tend vers $-1-1=-2$, et le numérateur tend vers $4$. Par quotient,
$$\lim_{x\to-\infty}\bigl(f(x)+x\bigr)=\frac{4}{-2}=-2.$$
La bonne réponse est $-2$ (deuxième proposition).`,
          skills: ["Limite en −∞", "Expression conjuguée", "Valeur absolue", "Racine carrée"],
        },
      ],
    },
  ],
};

export default exam;
