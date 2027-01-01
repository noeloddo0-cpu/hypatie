import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Limites de fonctions n°4 (problème de synthèse).
 * Limites et nombres dérivés (réinvestissement de la dérivation), étude complète
 * d'une fonction rationnelle avec asymptote oblique, fonction logarithmique et
 * développement asymptotique.
 */
const exam: Exam = {
  id: "llg-tle-limites-fonctions-4",
  levelId: "terminale",
  chapterId: "tle-limites-fonctions",
  title: "Devoir type LLG / Henry-IV — Limites de fonctions (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : limites et nombres dérivés (réinvestissement de la dérivation), étude complète d'une fonction rationnelle avec asymptote oblique, fonction logarithmique et développement asymptotique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de fonctions",
    "Dérivation",
    "Asymptotes",
    "Logarithme",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Limites et nombres dérivés (réinvestissement de la dérivation)
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Limites et nombres dérivés",
      statement: r`On rappelle que si $f$ est une fonction dérivable en un réel $a$, alors
$$\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=f'(a)\qquad\text{et}\qquad \lim_{x\to a}\frac{f(x)-f(a)}{x-a}=f'(a).$$
L'objectif de l'exercice est de reconnaître un nombre dérivé derrière certaines limites, ce qui permet de les calculer sans lever d'indétermination par des techniques algébriques lourdes. On rappelle les dérivées usuelles : $(x^n)'=nx^{n-1}$, $(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$, $(e^x)'=e^x$, $(\ln x)'=\dfrac1x$, $(\cos x)'=-\sin x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{h\to 0}\frac{\sqrt{9+2h}-3}{h}$.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.75,
          solution: r`Posons $f(x)=\sqrt{9+2x}$. La fonction $f$ est dérivable sur $]-\frac92\,;\,+\infty[$ et, pour tout $x>-\frac92$, en utilisant $\left(\sqrt{u}\right)'=\dfrac{u'}{2\sqrt{u}}$ avec $u(x)=9+2x$ (donc $u'(x)=2$) :
$$f'(x)=\frac{2}{2\sqrt{9+2x}}=\frac{1}{\sqrt{9+2x}}.$$
En particulier, $f$ est dérivable en $0$ et
$$f'(0)=\frac{1}{\sqrt{9}}=\frac13.$$
Or $\dfrac{\sqrt{9+2h}-3}{h}=\dfrac{f(h)-f(0)}{h}$ est exactement le taux d'accroissement de $f$ entre $0$ et $h$. Par définition du nombre dérivé,
$$\lim_{h\to 0}\frac{\sqrt{9+2h}-3}{h}=f'(0)=\frac13.$$
*Vérification par l'expression conjuguée :* pour $h\neq 0$ assez petit,
$$\frac{\sqrt{9+2h}-3}{h}=\frac{(9+2h)-9}{h\left(\sqrt{9+2h}+3\right)}=\frac{2}{\sqrt{9+2h}+3}\xrightarrow[h\to0]{}\frac{2}{3+3}=\frac13.$$
**Réponse :** $\dfrac13$.`,
          skills: ["Nombre dérivé", "Taux d'accroissement", "Racine carrée", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{h\to 0}\frac{(2+h)^3-8}{h}$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $f(x)=x^3$. La fonction $f$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2$. Le quotient
$$\frac{(2+h)^3-8}{h}=\frac{f(2+h)-f(2)}{h}$$
est le taux d'accroissement de $f$ entre $2$ et $2+h$. Par définition du nombre dérivé,
$$\lim_{h\to 0}\frac{(2+h)^3-8}{h}=f'(2)=3\times 2^2=12.$$
*Vérification par développement :* $(2+h)^3=8+12h+6h^2+h^3$, donc
$$\frac{(2+h)^3-8}{h}=\frac{12h+6h^2+h^3}{h}=12+6h+h^2\xrightarrow[h\to0]{}12.$$
**Réponse :** $12$.`,
          skills: ["Nombre dérivé", "Taux d'accroissement", "Développement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to 0}\frac{e^{3x}-1}{x}$ ?`,
          options: [
            r`$0$`,
            r`$1$`,
            r`$3$`,
            r`$e^3$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Posons $g(x)=e^{3x}$. La fonction $g$ est dérivable sur $\mathbb{R}$ et, par composition, $g'(x)=3e^{3x}$. En particulier $g(0)=e^0=1$ et $g'(0)=3e^0=3$. Or
$$\frac{e^{3x}-1}{x}=\frac{g(x)-g(0)}{x-0}$$
est le taux d'accroissement de $g$ entre $0$ et $x$. Ainsi
$$\lim_{x\to 0}\frac{e^{3x}-1}{x}=g'(0)=3.$$
On peut aussi poser $u=3x$ : quand $x\to0$, $u\to0$ et $\dfrac{e^{3x}-1}{x}=3\cdot\dfrac{e^u-1}{u}\to 3\times 1=3$. La bonne réponse est $3$ (troisième proposition).`,
          skills: ["Nombre dérivé", "Fonction exponentielle", "Composition"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\displaystyle\lim_{h\to 0}\frac{\ln(1+h)}{h}=1$.`,
            r`$\displaystyle\lim_{x\to 2}\frac{x^3-8}{x-2}=12$.`,
            r`$\displaystyle\lim_{x\to 1}\frac{\sqrt{x}-1}{x-1}=\frac12$.`,
            r`$\displaystyle\lim_{x\to 0}\frac{e^x-1}{x}=0$.`,
            r`$\displaystyle\lim_{h\to 0}\frac{\cos h-1}{h}=1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`**Proposition 1.** $\dfrac{\ln(1+h)}{h}=\dfrac{\ln(1+h)-\ln 1}{h}$ est le taux d'accroissement de $x\mapsto\ln x$ entre $1$ et $1+h$. Comme $(\ln x)'=\dfrac1x$, la limite vaut $\dfrac11=1$. Proposition vraie.

**Proposition 2.** $\dfrac{x^3-8}{x-2}=\dfrac{x^3-2^3}{x-2}$ est le taux d'accroissement de $x\mapsto x^3$ entre $2$ et $x$ ; la limite vaut $3\times 2^2=12$. (On peut aussi factoriser $x^3-8=(x-2)(x^2+2x+4)$ et obtenir $4+4+4=12$.) Proposition vraie.

**Proposition 3.** $\dfrac{\sqrt{x}-1}{x-1}=\dfrac{\sqrt{x}-\sqrt1}{x-1}$ est le taux d'accroissement de $x\mapsto\sqrt{x}$ entre $1$ et $x$ ; la dérivée en $1$ vaut $\dfrac{1}{2\sqrt1}=\dfrac12$. (Ou multiplier par l'expression conjuguée : $\dfrac{x-1}{(x-1)(\sqrt{x}+1)}=\dfrac{1}{\sqrt{x}+1}\to\dfrac12$.) Proposition vraie.

**Proposition 4.** $\dfrac{e^x-1}{x}$ est le taux d'accroissement de l'exponentielle entre $0$ et $x$ ; la limite vaut $e^0=1$ et non $0$. Proposition fausse.

**Proposition 5.** $\dfrac{\cos h-1}{h}=\dfrac{\cos h-\cos 0}{h}$ est le taux d'accroissement de $\cos$ entre $0$ et $h$ ; la dérivée de $\cos$ est $-\sin$, donc la limite vaut $-\sin 0=0$ et non $1$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Nombre dérivé", "Logarithme", "Fonctions trigonométriques", "Taux d'accroissement"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Étude d'une fonction rationnelle
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une fonction rationnelle et asymptote oblique",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{-1\,;\,1\}$ par
$$f(x)=\frac{x^3}{x^2-1}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On admet que $f$ est dérivable sur chacun des intervalles de son domaine de définition. L'objectif est d'étudier les limites de $f$ aux bornes de son domaine, ses variations et ses asymptotes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelles sont les limites de $f$ en $-1$ et en $1$ (à gauche et à droite) ?`,
          options: [
            r`$\displaystyle\lim_{1^+}f=+\infty$, $\displaystyle\lim_{1^-}f=-\infty$, $\displaystyle\lim_{-1^+}f=+\infty$, $\displaystyle\lim_{-1^-}f=-\infty$`,
            r`$\displaystyle\lim_{1^+}f=-\infty$, $\displaystyle\lim_{1^-}f=+\infty$, $\displaystyle\lim_{-1^+}f=-\infty$, $\displaystyle\lim_{-1^-}f=+\infty$`,
            r`$\displaystyle\lim_{1^+}f=+\infty$, $\displaystyle\lim_{1^-}f=+\infty$, $\displaystyle\lim_{-1^+}f=-\infty$, $\displaystyle\lim_{-1^-}f=-\infty$`,
            r`La courbe $\mathcal{C}$ n'admet aucune asymptote verticale.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Le dénominateur $x^2-1=(x-1)(x+1)$ s'annule en $1$ et en $-1$, et le numérateur $x^3$ ne s'y annule pas ($1^3=1$ et $(-1)^3=-1$). Étudions le signe du quotient de chaque côté.

**En $1$.** Le numérateur tend vers $1>0$.
- Si $x\to1^+$ : $x>1$, donc $x-1>0$ et $x+1>0$, d'où $x^2-1>0$ et $f(x)\to+\infty$.
- Si $x\to1^-$ : $0<x<1$, donc $x-1<0$ et $x+1>0$, d'où $x^2-1<0$ et $f(x)\to-\infty$.

**En $-1$.** Le numérateur tend vers $-1<0$.
- Si $x\to-1^+$ : $-1<x<0$, donc $x-1<0$ et $x+1>0$, d'où $x^2-1<0$. Le quotient d'un nombre négatif par un nombre négatif est positif : $f(x)\to+\infty$.
- Si $x\to-1^-$ : $x<-1$, donc $x-1<0$ et $x+1<0$, d'où $x^2-1>0$. Le quotient est négatif : $f(x)\to-\infty$.

Les droites $x=1$ et $x=-1$ sont donc deux asymptotes verticales à $\mathcal{C}$. La première proposition est la bonne.`,
          skills: ["Asymptote verticale", "Limites à gauche et à droite", "Signe d'un quotient"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $f'(x)$ pour tout $x\in\mathbb{R}\setminus\{-1\,;\,1\}$. Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2*(x^2-3)/(x^2-1)^2", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est le quotient de $u(x)=x^3$ et de $v(x)=x^2-1$. Les fonctions $u$ et $v$ sont dérivables sur $\mathbb{R}$, $u'(x)=3x^2$, $v'(x)=2x$, et $v$ ne s'annule pas sur $\mathbb{R}\setminus\{-1\,;\,1\}$. D'après la formule du quotient,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{3x^2(x^2-1)-x^3(2x)}{(x^2-1)^2}.$$
Développons le numérateur :
$$3x^2(x^2-1)-2x^4=3x^4-3x^2-2x^4=x^4-3x^2=x^2(x^2-3).$$
Ainsi, pour tout $x\neq\pm1$,
$$f'(x)=\frac{x^2(x^2-3)}{(x^2-1)^2}.$$
**Réponse :** $f'(x)=\dfrac{x^2(x^2-3)}{(x^2-1)^2}$.`,
          skills: ["Dérivation", "Quotient", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$. En déduire la valeur exacte du minimum local de $f$ sur $]1\,;\,+\infty[$.`,
          answer: { type: "numeric", value: (3 * Math.sqrt(3)) / 2 },
          points: 1.5,
          solution: r`Pour tout $x\neq\pm1$, le dénominateur $(x^2-1)^2$ est strictement positif et $x^2\geqslant 0$ (nul seulement en $0$). Le signe de $f'(x)$ est donc celui de $x^2-3$, sauf en $0$ où $f'(0)=0$.

Or $x^2-3>0\iff |x|>\sqrt3$ et $x^2-3<0\iff |x|<\sqrt3$. En tenant compte des valeurs interdites $-1$ et $1$ (qui sont comprises entre $-\sqrt3$ et $\sqrt3$), on obtient :
- $f'(x)>0$ sur $]-\infty\,;\,-\sqrt3[$ et sur $]\sqrt3\,;\,+\infty[$ ;
- $f'(x)<0$ sur $]-\sqrt3\,;\,-1[$, $]-1\,;\,1[$ et $]1\,;\,\sqrt3[$ (avec $f'(0)=0$) ;
- $f'(-\sqrt3)=f'(\sqrt3)=0$.

Ainsi $f$ est strictement croissante sur $]-\infty\,;\,-\sqrt3]$, strictement décroissante sur $[-\sqrt3\,;\,-1[$ et sur $]-1\,;\,1[$ et sur $]1\,;\,\sqrt3]$, puis strictement croissante sur $[\sqrt3\,;\,+\infty[$. Sur $]1\,;\,+\infty[$, $f$ décroît de $+\infty$ jusqu'à $f(\sqrt3)$ puis croît jusqu'à $+\infty$ : elle admet donc un minimum local en $x=\sqrt3$. Calculons-le :
$$f(\sqrt3)=\frac{(\sqrt3)^3}{(\sqrt3)^2-1}=\frac{3\sqrt3}{3-1}=\frac{3\sqrt3}{2}.$$
**Réponse :** le minimum local sur $]1\,;\,+\infty[$ vaut $\dfrac{3\sqrt3}{2}$ (soit environ $2{,}598$).`,
          skills: ["Tableau de variations", "Signe de la dérivée", "Minimum local"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La droite $\Delta\,:\,y=x$ est asymptote oblique à $\mathcal{C}$ en $+\infty$ et en $-\infty$.`,
            r`Pour tout $x>1$, la courbe $\mathcal{C}$ est située au-dessus de $\Delta$.`,
            r`Pour tout $x\in\,]-1\,;\,0[$, la courbe $\mathcal{C}$ est située au-dessous de $\Delta$.`,
            r`La courbe $\mathcal{C}$ admet une asymptote horizontale en $+\infty$.`,
            r`La fonction $f$ est impaire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`**Étude de l'asymptote oblique.** Pour $x\neq\pm1$,
$$f(x)-x=\frac{x^3}{x^2-1}-x=\frac{x^3-x(x^2-1)}{x^2-1}=\frac{x}{x^2-1}.$$
Quand $x\to+\infty$ ou $x\to-\infty$, le numérateur $x$ tend vers $\pm\infty$ et le dénominateur $x^2-1$ tend vers $+\infty$, donc $\dfrac{x}{x^2-1}\to0$. Ainsi
$$\lim_{x\to\pm\infty}\bigl(f(x)-x\bigr)=0.$$
La droite $\Delta\,:\,y=x$ est asymptote oblique à $\mathcal{C}$ en $+\infty$ et en $-\infty$. Proposition 1 vraie. Comme $f(x)\to\pm\infty$ en l'infini (puisque $f(x)=x+\dfrac{x}{x^2-1}$), il n'y a pas d'asymptote horizontale. Proposition 4 fausse.

**Position relative.** Le signe de $f(x)-x=\dfrac{x}{x^2-1}$ dépend du signe de $x$ et de celui de $x^2-1$.
- Si $x>1$ : $x>0$ et $x^2-1>0$, donc $f(x)-x>0$ : $\mathcal{C}$ est au-dessus de $\Delta$. Proposition 2 vraie.
- Si $-1<x<0$ : $x<0$ et $x^2-1<0$, donc le quotient est positif : $f(x)-x>0$ et $\mathcal{C}$ est au-dessus de $\Delta$. Proposition 3 fausse.

**Parité.** Le domaine $\mathbb{R}\setminus\{-1\,;\,1\}$ est symétrique par rapport à $0$ et, pour tout $x$ de ce domaine,
$$f(-x)=\frac{(-x)^3}{(-x)^2-1}=\frac{-x^3}{x^2-1}=-f(x).$$
La fonction $f$ est impaire. Proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Asymptote oblique", "Position relative", "Parité", "Limites en l'infini"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Fonction logarithmique et asymptote oblique
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Fonction logarithmique et asymptote oblique",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. On considère la fonction $f$ définie sur $]0\,;\,+\infty[$ par
$$f(x)=x-1+\frac{\ln x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé et $\Delta$ la droite d'équation $y=x-1$. On rappelle les limites de croissance comparée $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$ et $\displaystyle\lim_{x\to0^+}x\ln x=0$. L'objectif est d'étudier le comportement de $f$ aux bornes de $]0\,;\,+\infty[$, de déterminer ses variations et la position de $\mathcal{C}_f$ par rapport à $\Delta$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to0^+}f(x)$ ?`,
          options: [
            r`$0$`,
            r`$-1$`,
            r`$-\infty$`,
            r`$+\infty$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Quand $x\to0^+$, on a $x-1\to-1$ et $\ln x\to-\infty$. De plus, $\dfrac1x\to+\infty$. Par produit,
$$\frac{\ln x}{x}=\ln x\times\frac1x\xrightarrow[x\to0^+]{}(-\infty)\times(+\infty)=-\infty,$$
limite déterminée (le produit d'une quantité négative infinie et d'une quantité positive infinie est négatif infini). Par somme avec $x-1\to-1$,
$$\lim_{x\to0^+}f(x)=-1+(-\infty)=-\infty.$$
La droite $x=0$ (axe des ordonnées) est donc asymptote verticale à $\mathcal{C}_f$. La bonne réponse est $-\infty$ (troisième proposition).`,
          skills: ["Limite en 0+", "Logarithme", "Asymptote verticale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\bigl(f(x)-(x-1)\bigr)$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Par définition de $f$, pour tout $x>0$,
$$f(x)-(x-1)=\frac{\ln x}{x}.$$
Par croissance comparée, $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$. Ainsi
$$\lim_{x\to+\infty}\bigl(f(x)-(x-1)\bigr)=0.$$
La droite $\Delta\,:\,y=x-1$ est donc asymptote oblique à $\mathcal{C}_f$ en $+\infty$.
**Réponse :** $0$.`,
          skills: ["Asymptote oblique", "Croissances comparées", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $f$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1+(1-ln(x))/x^2", variable: "x" },
          points: 1.75,
          solution: r`La fonction $x\mapsto x-1$ est dérivable sur $]0\,;\,+\infty[$, de dérivée $1$. La fonction $x\mapsto\dfrac{\ln x}{x}$ est le quotient de $u(x)=\ln x$ et de $v(x)=x$, dérivables sur $]0\,;\,+\infty[$, avec $v$ qui ne s'annule pas. Sa dérivée est
$$\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{\dfrac1x\cdot x-\ln x\cdot 1}{x^2}=\frac{1-\ln x}{x^2}.$$
Par somme, $f$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$f'(x)=1+\frac{1-\ln x}{x^2}=\frac{x^2+1-\ln x}{x^2}.$$
**Réponse :** $f'(x)=1+\dfrac{1-\ln x}{x^2}$.`,
          skills: ["Dérivation", "Logarithme", "Quotient"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra utiliser l'inégalité $\ln x\leqslant x-1$ pour tout $x>0$.)`,
          options: [
            r`$f$ est strictement croissante sur $]0\,;\,+\infty[$.`,
            r`La droite $\Delta\,:\,y=x-1$ est asymptote oblique à $\mathcal{C}_f$ en $+\infty$.`,
            r`Pour tout $x>1$, la courbe $\mathcal{C}_f$ est située au-dessus de $\Delta$.`,
            r`Pour tout $x\in\,]0\,;\,1[$, la courbe $\mathcal{C}_f$ est située au-dessus de $\Delta$.`,
            r`$\displaystyle\lim_{x\to+\infty}\frac{f(x)}{x}=2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`**Proposition 1.** Pour tout $x>0$, $f'(x)=\dfrac{x^2+1-\ln x}{x^2}$. Le dénominateur est strictement positif ; majorons $\ln x$ grâce à l'inégalité $\ln x\leqslant x-1$ :
$$x^2+1-\ln x\geqslant x^2+1-(x-1)=x^2-x+2=\left(x-\frac12\right)^2+\frac74>0.$$
Le numérateur de $f'(x)$ est donc strictement positif pour tout $x>0$, donc $f'(x)>0$ : $f$ est strictement croissante sur $]0\,;\,+\infty[$. Proposition vraie.

**Proposition 2.** D'après la question 2, $\displaystyle\lim_{x\to+\infty}\bigl(f(x)-(x-1)\bigr)=0$ : $\Delta$ est bien asymptote oblique à $\mathcal{C}_f$ en $+\infty$. Proposition vraie.

**Position relative.** Pour tout $x>0$,
$$f(x)-(x-1)=\frac{\ln x}{x}.$$
Comme $x>0$, le signe de cette différence est celui de $\ln x$.
- Si $x>1$, alors $\ln x>0$, donc $f(x)>x-1$ : $\mathcal{C}_f$ est strictement au-dessus de $\Delta$. Proposition 3 vraie.
- Si $0<x<1$, alors $\ln x<0$, donc $f(x)<x-1$ : $\mathcal{C}_f$ est strictement au-dessous de $\Delta$. Proposition 4 fausse.

**Proposition 5.** Pour $x>0$,
$$\frac{f(x)}{x}=\frac{x-1}{x}+\frac{\ln x}{x^2}=1-\frac1x+\frac{\ln x}{x}\cdot\frac1x.$$
Or $\dfrac{\ln x}{x}\to0$ et $\dfrac1x\to0$, donc $\dfrac{\ln x}{x^2}\to0$, et $\dfrac1x\to0$. Ainsi $\displaystyle\lim_{x\to+\infty}\frac{f(x)}{x}=1$ et non $2$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Variations", "Asymptote oblique", "Position relative", "Croissances comparées"],
        },
      ],
    },
  ],
};

export default exam;
