import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Continuité et TVI n°2 (entraînement).
 * Continuité et recherche d'un paramètre, fonctions définies par morceaux,
 * TVI et théorème de la bijection, fonction racine et équations.
 */
const exam: Exam = {
  id: "llg-tle-continuite-2",
  levelId: "terminale",
  chapterId: "tle-continuite",
  title: "Devoir type LLG / Henry-IV — Continuité et théorème des valeurs intermédiaires (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : continuité et détermination d'un paramètre, fonctions définies par morceaux et partie entière, TVI et théorème de la bijection, résolution d'équations avec racine carrée. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité",
    "Théorème des valeurs intermédiaires",
    "Théorème de la bijection",
    "Partie entière",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Continuité et détermination d'un paramètre
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Continuité et détermination d'un paramètre",
      statement: r`Soit $m$ un réel. On considère la fonction $f_m$ définie sur $[-3\,;\,+\infty[$ par
$$f_m(x)=\begin{cases}\dfrac{\sqrt{x+3}-2}{x-1} & \text{si } x\neq 1,\\[2mm] m & \text{si } x=1.\end{cases}$$
On considère également, pour tout réel $a$, la fonction $g_a$ définie sur $\mathbb{R}$ par
$$g_a(x)=\begin{cases}\dfrac{x^2-1}{x-1} & \text{si } x<1,\\[2mm] 2x-1+a & \text{si } x\geqslant 1.\end{cases}$$
L'objectif est de déterminer les valeurs des paramètres $m$ et $a$ pour lesquelles les fonctions $f_m$ et $g_a$ sont continues en $1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la valeur de $m$ pour laquelle $f_m$ est continue en $1$.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $f_m$ est continue en $1$ si et seulement si $\displaystyle\lim_{x\to1}f_m(x)=f_m(1)=m$. Calculons la limite en $1$ du quotient, qui se présente sous la forme indéterminée $\dfrac00$. Pour $x\neq1$ (et $x\geqslant-3$), multiplions par l'expression conjuguée :
$$\frac{\sqrt{x+3}-2}{x-1}=\frac{\left(\sqrt{x+3}-2\right)\left(\sqrt{x+3}+2\right)}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{(x+3)-4}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{x-1}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{1}{\sqrt{x+3}+2}.$$
Quand $x\to1$, $\sqrt{x+3}\to2$, donc
$$\lim_{x\to1}f_m(x)=\frac{1}{2+2}=\frac14.$$
Ainsi $f_m$ est continue en $1$ si et seulement si
$$m=\frac14.$$
**Réponse :** $m=\dfrac14=0{,}25$.`,
          skills: ["Continuité en un point", "Paramètre", "Expression conjuguée", "Forme indéterminée 0/0"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur de $a$ pour laquelle $g_a$ est continue en $1$.`,
          options: [
            r`$a=0$`,
            r`$a=1$`,
            r`$a=2$`,
            r`Aucune valeur de $a$ ne convient.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Étudions la continuité de $g_a$ en $1$ : il faut comparer la limite à gauche, la limite à droite et la valeur en $1$.

- **À gauche de $1$** ($x<1$) : $g_a(x)=\dfrac{x^2-1}{x-1}=\dfrac{(x-1)(x+1)}{x-1}=x+1$. Donc
$$\lim_{x\to1^-}g_a(x)=\lim_{x\to1^-}(x+1)=2.$$
- **À droite de $1$** ($x\geqslant1$) : $g_a(x)=2x-1+a$, donc
$$\lim_{x\to1^+}g_a(x)=2-1+a=1+a=g_a(1).$$

La fonction $g_a$ est continue en $1$ si et seulement si les limites à gauche et à droite existent, sont égales et valent $g_a(1)$ :
$$1+a=2\iff a=1.$$
La bonne réponse est $a=1$ (deuxième proposition).`,
          skills: ["Continuité en un point", "Limites à gauche et à droite", "Fonction définie par morceaux", "Paramètre"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $k$ la fonction définie pour $x\neq 2$ par $k(x)=\dfrac{x^3-8}{x-2}$. Cette fonction est prolongeable par continuité en $2$ ; que vaut $\tilde k(2)$ ?`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x\neq2$, factorisons le numérateur à l'aide de l'identité $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=x$ et $b=2$ :
$$x^3-8=x^3-2^3=(x-2)(x^2+2x+4).$$
Ainsi, pour $x\neq2$,
$$k(x)=\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4.$$
Quand $x\to2$, le polynôme $x^2+2x+4$ tend vers $2^2+2\times2+4=4+4+4=12$. Donc
$$\lim_{x\to2}k(x)=12,$$
et le prolongement par continuité vérifie $\tilde k(2)=12$.
**Réponse :** $12$.`,
          skills: ["Prolongement par continuité", "Factorisation", "Limite en un point"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $f_{1/4}$ est continue sur $[-3\,;\,1[\,\cup\,]1\,;\,+\infty[$.`,
            r`La fonction partie entière $x\mapsto\lfloor x\rfloor$ est continue en $0$.`,
            r`La fonction $x\mapsto|x|$ est continue en $0$.`,
            r`Si $u$ est une fonction continue sur un intervalle $[a\,;\,b]$, alors $u([a\,;\,b])$ est un intervalle.`,
            r`La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3, 4] },
          points: 2.25,
          solution: r`**Proposition 1.** Pour $m=\dfrac14$, la fonction $f_{1/4}$ coïncide avec $\dfrac{\sqrt{x+3}-2}{x-1}$ sur $[-3\,;\,1[\,\cup\,]1\,;\,+\infty[$. C'est un quotient de fonctions continues (composée de la racine carrée et d'une fonction affine au numérateur, fonction affine au dénominateur), dont le dénominateur $x-1$ ne s'annule pas sur ces intervalles. Proposition vraie.

**Proposition 2.** En $0$, on a $\lfloor0\rfloor=0$. Or $\displaystyle\lim_{x\to0^+}\lfloor x\rfloor=0$ (car pour $0\leqslant x<1$, $\lfloor x\rfloor=0$), tandis que pour $-1\leqslant x<0$, $\lfloor x\rfloor=-1$, donc $\displaystyle\lim_{x\to0^-}\lfloor x\rfloor=-1$. Les limites à gauche et à droite sont différentes : la fonction partie entière n'est pas continue en $0$. Proposition fausse.

**Proposition 3.** $\displaystyle\lim_{x\to0}|x|=0=|0|$, donc la valeur absolue est continue en $0$. Proposition vraie.

**Proposition 4.** C'est une conséquence directe du théorème des valeurs intermédiaires : l'image de l'intervalle $[a\,;\,b]$ par une fonction continue est un intervalle (elle contient toute valeur comprise entre $u(a)$ et $u(b)$). Proposition vraie.

**Proposition 5.** La fonction racine carrée est continue sur $[0\,;\,+\infty[$ (continuité à droite en $0$, et continue en tout point $a>0$ car $\lim_{x\to a}\sqrt{x}=\sqrt{a}$). Proposition vraie.

Les propositions vraies sont les propositions 1, 3, 4 et 5 (indices 0, 2, 3 et 4).`,
          skills: ["Continuité sur un intervalle", "Partie entière", "Valeur absolue", "TVI"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — TVI et théorème de la bijection
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — TVI et théorème de la bijection",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x^5+x^3+x-1.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On rappelle que $f$ est dérivable sur $\mathbb{R}$ et que $f'(x)=5x^4+3x^2+1$. L'objectif est d'étudier l'équation $f(x)=0$, d'encadrer sa solution et d'établir que $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que l'équation $f(x)=0$ possède une seule solution réelle $\alpha$, puis choisir ci-dessous l'intervalle auquel $\alpha$ appartient.`,
          options: [
            r`$\left]-1\,;\,0\right[$`,
            r`$\left]0\,;\,\dfrac12\right[$`,
            r`$\left]\dfrac12\,;\,\dfrac34\right[$`,
            r`$\left]\dfrac34\,;\,1\right[$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`**Continuité et stricte monotonie.** La fonction $f$ est une fonction polynôme, donc continue et dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x)=5x^4+3x^2+1.$$
Or $x^4\geqslant0$ et $x^2\geqslant0$, donc $f'(x)\geqslant 1>0$. La fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Existence et unicité.** On a $f(0)=-1<0$ et $f(1)=1+1+1-1=2>0$. La fonction $f$ est continue et strictement croissante sur $[0\,;\,1]$ ; comme $0$ est compris entre $f(0)$ et $f(1)$, le théorème des valeurs intermédiaires assure l'existence d'un réel $\alpha\in\,]0\,;\,1[$ tel que $f(\alpha)=0$. L'unicité résulte de la stricte monotonie : $f$ est strictement croissante, donc injective.

**Localisation.** Les calculs exacts de $f\left(\dfrac12\right)$ et de $f\left(\dfrac34\right)$ font l'objet des questions 2 et 3. Ils donnent $f\left(\dfrac12\right)<0$ et $f\left(\dfrac34\right)>0$.
Comme $f$ est strictement croissante et $f(\alpha)=0$, on a $f\left(\dfrac12\right)<f(\alpha)<f\left(\dfrac34\right)$, donc $\dfrac12<\alpha<\dfrac34$. La bonne réponse est la troisième proposition.`,
          skills: ["TVI", "Unicité", "Stricte monotonie", "Encadrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Donner la valeur exacte de $f\left(\dfrac12\right)$.`,
          answer: { type: "numeric", value: -0.34375, tolerance: 0 },
          points: 1.5,
          solution: r`En remplaçant $x$ par $\dfrac12$ :
$$f\left(\frac12\right)=\left(\frac12\right)^5+\left(\frac12\right)^3+\frac12-1=\frac{1}{32}+\frac18+\frac12-1.$$
Réduisons au dénominateur $32$ :
$$f\left(\frac12\right)=\frac{1}{32}+\frac{4}{32}+\frac{16}{32}-\frac{32}{32}=\frac{1+4+16-32}{32}=-\frac{11}{32}.$$
**Réponse :** $f\left(\dfrac12\right)=-\dfrac{11}{32}=-0{,}34375$.`,
          skills: ["Calcul de valeurs", "Fractions", "Fonction polynôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sans utiliser la calculatrice, donner la valeur exacte de $f\left(\dfrac34\right)$.`,
          answer: { type: "numeric", value: 419 / 1024, tolerance: 0 },
          points: 1.75,
          solution: r`En remplaçant $x$ par $\dfrac34$ :
$$f\left(\frac34\right)=\left(\frac34\right)^5+\left(\frac34\right)^3+\frac34-1.$$
Calculons chaque puissance :
$$\left(\frac34\right)^3=\frac{27}{64},\qquad \left(\frac34\right)^5=\frac{3^5}{4^5}=\frac{243}{1024}.$$
Réduisons au dénominateur $1024=4^5$ :
$$f\left(\frac34\right)=\frac{243}{1024}+\frac{27}{64}+\frac34-1=\frac{243}{1024}+\frac{432}{1024}+\frac{768}{1024}-\frac{1024}{1024}.$$
Ainsi
$$f\left(\frac34\right)=\frac{243+432+768-1024}{1024}=\frac{419}{1024}.$$
On vérifie que $419$ n'est pas divisible par $2$, donc la fraction est irréductible. Comme $1024=2^{10}$, le nombre $\dfrac{419}{1024}$ est dyadique et son écriture décimale exacte est $0{,}4091796875$. On remarque que $f\left(\dfrac34\right)>0$, ce qui est cohérent avec la localisation de $\alpha$ établie à la question 1 : $f$ est strictement croissante, donc $\alpha<\dfrac34$.
**Réponse :** $\dfrac{419}{1024}=0{,}4091796875$.`,
          skills: ["Calcul de valeurs", "Fractions", "Puissances", "Fonction polynôme"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra admettre que $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$, et que sa bijection réciproque $f^{-1}$ est continue sur $\mathbb{R}$.)`,
          options: [
            r`$f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`,
            r`Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $\mathbb{R}$.`,
            r`La bijection réciproque $f^{-1}$ est continue sur $\mathbb{R}$.`,
            r`$f^{-1}(-1)=0$.`,
            r`$f^{-1}(2)=2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** $f$ est continue et strictement croissante sur $\mathbb{R}$. De plus,
$$\lim_{x\to-\infty}f(x)=\lim_{x\to-\infty}x^5\left(1+\frac{1}{x^2}+\frac{1}{x^4}-\frac{1}{x^5}\right)=-\infty,\qquad \lim_{x\to+\infty}f(x)=+\infty.$$
La fonction $f$ est donc une bijection de $\mathbb{R}$ sur $f(\mathbb{R})=\mathbb{R}$. Proposition vraie.

**Proposition 2.** C'est la définition même de la bijectivité : tout réel $k$ possède exactement un antécédent par $f$. Proposition vraie.

**Proposition 3.** La bijection réciproque d'une fonction continue et strictement monotone sur un intervalle est continue sur l'intervalle image. Ici $f^{-1}:\mathbb{R}\to\mathbb{R}$ est continue. Proposition vraie.

**Proposition 4.** $f^{-1}(-1)=0$ signifie $f(0)=-1$. Or $f(0)=0+0+0-1=-1$ : c'est vrai. Proposition vraie.

**Proposition 5.** $f^{-1}(2)=2$ signifierait $f(2)=2$. Or $f(2)=32+8+2-1=41\neq2$. En réalité $f(1)=1+1+1-1=2$, donc $f^{-1}(2)=1$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Théorème de la bijection", "Bijection réciproque", "Continuité", "Stricte monotonie"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — TVI et équation avec racine carrée
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — TVI et équation avec racine carrée",
      statement: r`On considère la fonction $f$ définie sur $[-2\,;\,+\infty[$ par
$$f(x)=\sqrt{x+2}-x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. La fonction $x\mapsto\sqrt{x+2}$ est continue sur $[-2\,;\,+\infty[$ (composée de la fonction racine carrée, continue sur $[0\,;\,+\infty[$, et de la fonction affine $x\mapsto x+2$), et la fonction $x\mapsto -x$ l'est aussi. L'objectif est d'étudier les solutions de l'équation $f(x)=0$ sur $[-2\,;\,+\infty[$, en combinant le théorème des valeurs intermédiaires et un raisonnement algébrique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut $f(3)$ ?`,
          options: [
            r`$\sqrt5-3$`,
            r`$\sqrt5+3$`,
            r`$3-\sqrt5$`,
            r`$\sqrt5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`En remplaçant $x$ par $3$ dans l'expression $f(x)=\sqrt{x+2}-x$ :
$$f(3)=\sqrt{3+2}-3=\sqrt5-3.$$
Comme $2<\sqrt5<3$ (car $4<5<9$), on a $\sqrt5-3<0$. La bonne réponse est $\sqrt5-3$ (première proposition).`,
          skills: ["Calcul de valeurs", "Racine carrée", "Comparaison"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[-2\,;\,+\infty[$ l'équation $f(x)=0$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $x\in[-2\,;\,+\infty[$ tel que $f(x)=0$, c'est-à-dire $\sqrt{x+2}=x$. Le membre de gauche étant positif ou nul, une solution doit vérifier $x\geqslant 0$. Pour $x\geqslant 0$, les deux membres sont positifs et on peut élever au carré en conservant l'équivalence :
$$\sqrt{x+2}=x\iff x+2=x^2\iff x^2-x-2=0.$$
Le discriminant vaut $\Delta=(-1)^2-4\times1\times(-2)=1+8=9$, d'où les racines
$$x_1=\frac{1-3}{2}=-1\qquad\text{et}\qquad x_2=\frac{1+3}{2}=2.$$
La condition $x\geqslant 0$ élimine $x_1=-1$. On vérifie que $x=2$ convient : $f(2)=\sqrt{4}-2=2-2=0$. Ainsi $2$ est l'unique solution dans $[-2\,;\,+\infty[$.

*Argument par le TVI (existence).* La fonction $f$ est continue sur $[0\,;\,3]$, avec $f(0)=\sqrt2>0$ et $f(3)=\sqrt5-3<0$ : le TVI assure l'existence d'une solution dans $]0\,;\,3[$. Le calcul algébrique ci-dessus montre que cette solution est $x=2$ et qu'elle est unique dans tout $[-2\,;\,+\infty[$ (pour $x<0$, $f(x)=\sqrt{x+2}-x>0$).

**Réponse :** $x=2$.`,
          skills: ["TVI", "Racine carrée", "Équation du second degré", "Élévation au carré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Lesquelles de ces cinq affirmations sont vraies ?`,
          options: [
            r`La fonction $f$ est continue sur $[-2\,;\,+\infty[$.`,
            r`L'équation $f(x)=0$ admet une unique solution dans $[-2\,;\,+\infty[$.`,
            r`$f(0)=\sqrt2$.`,
            r`Pour tout $x\in[-2\,;\,0]$, on a $f(x)<0$.`,
            r`Sur $[0\,;\,3]$, le théorème des valeurs intermédiaires appliqué à $f$ assure l'existence d'une solution de $f(x)=0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 3,
          solution: r`**Affirmation 1.** La fonction $x\mapsto\sqrt{x+2}$ est continue sur $[-2\,;\,+\infty[$ comme composée de la racine carrée (continue sur $[0\,;\,+\infty[$) et de $x\mapsto x+2$. La fonction $x\mapsto -x$ est continue. Par somme, $f$ est continue sur $[-2\,;\,+\infty[$. Affirmation vraie.

**Affirmation 2.** C'est le résultat de la question 2 : la seule solution de $f(x)=0$ dans $[-2\,;\,+\infty[$ est $x=2$. Affirmation vraie.

**Affirmation 3.** $f(0)=\sqrt{0+2}-0=\sqrt2$. Affirmation vraie.

**Affirmation 4.** Pour $x\in[-2\,;\,0]$, on a $x+2\geqslant 0$, donc $\sqrt{x+2}\geqslant 0$, et $-x\geqslant 0$. Donc $f(x)=\sqrt{x+2}+(-x)\geqslant 0$, et même $f(x)>0$ (les deux termes ne peuvent pas être simultanément nuls). En particulier $f(x)$ n'est jamais strictement négatif sur $[-2\,;\,0]$. Affirmation fausse.

**Affirmation 5.** $f$ est continue sur $[0\,;\,3]$ ; de plus $f(0)=\sqrt2>0$ et $f(3)=\sqrt5-3<0$ (question 1). Le nombre $0$ est compris entre $f(0)$ et $f(3)$ : d'après le TVI, l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,3[$. Affirmation vraie.

Les affirmations vraies sont les affirmations 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Continuité", "TVI", "Racine carrée", "Signe d'une expression"],
        },
      ],
    },
  ],
};

export default exam;
