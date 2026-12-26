import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Première spécialité.
 * Chapitres 3 et 4 : dérivation et tangentes, applications de la dérivation.
 */
export const banquePremiere2: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-derivation": [
    {
      title: "Taux d'accroissement et limite",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+3x$. Pour $h\neq 0$, quelle est l'expression du taux d'accroissement $\frac{f(2+h)-f(2)}{h}$ ?`,
      type: "qcm",
      options: [r`$7+h$`, r`$7$`, r`$4+h$`, r`$10+h$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule séparément $f(2+h)$ et $f(2)$, puis développe et simplifie le quotient.`,
      solution: r`On développe le numérateur :
$$f(2+h)=(2+h)^2+3(2+h)=4+4h+h^2+6+3h=10+7h+h^2.$$
Par ailleurs, $f(2)=2^2+3\times 2=10$. Le taux d'accroissement vaut donc
$$\frac{f(2+h)-f(2)}{h}=\frac{(10+7h+h^2)-10}{h}=\frac{7h+h^2}{h}=7+h$$
pour tout $h\neq 0$. On vérifie que la limite quand $h$ tend vers $0$ est $7=f'(2)$, puisque $f'(x)=2x+3$.

**Réponse finale :** le taux d'accroissement vaut $7+h$.`,
      difficulty: 1,
      skills: ["Taux d'accroissement", "Nombre dérivé"],
    },
    {
      title: "Dérivée de l'inverse en un point",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{0\}$ par $f(x)=\frac{1}{x}$. Que vaut le nombre dérivé $f'(2)$ ?`,
      type: "qcm",
      options: [r`$-\frac14$`, r`$\frac14$`, r`$-\frac12$`, r`$-2$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule le taux d'accroissement $\frac{f(2+h)-f(2)}{h}$ puis sa limite quand $h$ tend vers $0$.`,
      solution: r`Pour $h\neq 0$ et $2+h\neq 0$,
$$\frac{f(2+h)-f(2)}{h}=\frac{\frac{1}{2+h}-\frac12}{h}=\frac{\frac{2-(2+h)}{2(2+h)}}{h}=\frac{-h}{2h(2+h)}=-\frac{1}{2(2+h)}.$$
Quand $h$ tend vers $0$, cette expression tend vers $-\frac{1}{2\times 2}=-\frac14$. On retrouve aussi la formule $\left(\frac1x\right)'=-\frac{1}{x^2}$, qui donne $f'(2)=-\frac14$.

**Réponse finale :** $f'(2)=-\frac14$.`,
      difficulty: 1,
      skills: ["Nombre dérivé", "Fonction inverse"],
    },
    {
      title: "Calculer un nombre dérivé",
      prompt: r`Soit $f(x)=2x^3-x^2+4x-7$. Calculer $f'(-1)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 12, tolerance: 0 },
      hint: r`Dérive terme à terme, puis remplace $x$ par $-1$ dans l'expression obtenue.`,
      solution: r`On dérive terme à terme :
$$f'(x)=2\times 3x^2-2x+4=6x^2-2x+4.$$
En remplaçant $x$ par $-1$ :
$$f'(-1)=6\times (-1)^2-2\times (-1)+4=6+2+4=12.$$

**Réponse finale :** $f'(-1)=12$.`,
      difficulty: 1,
      skills: ["Dérivée d'un polynôme", "Nombre dérivé"],
    },
    {
      title: "Orientation d'une tangente de pente nulle",
      prompt: r`Soit $f$ une fonction dérivable en $a$. La tangente à la courbe de $f$ au point d'abscisse $a$ a pour coefficient directeur $f'(a)$. Si $f'(a)=0$, cette tangente est-elle horizontale ou verticale ? Répondre par un seul mot.`,
      type: "short",
      answer: { type: "short", accepted: ["horizontale", "horizontal"] },
      hint: r`Une droite de coefficient directeur nul a pour équation $y=c$ avec $c$ constant.`,
      solution: r`L'équation de la tangente est
$$y=f'(a)(x-a)+f(a).$$
Si $f'(a)=0$, il reste $y=f(a)$ : la tangente est parallèle à l'axe des abscisses, donc horizontale. Une droite verticale n'est pas la représentation d'une fonction affine et son coefficient directeur n'est pas défini.

**Réponse finale :** la tangente est **horizontale**.`,
      difficulty: 1,
      skills: ["Tangente", "Nombre dérivé"],
    },
    {
      title: "Ordonnée à l'origine d'une tangente",
      prompt: r`Soit $f(x)=x^2-5x+2$. Quelle est l'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -7, tolerance: 0 },
      hint: r`Calcule $f(3)$ et $f'(3)$, puis écris la tangente sous la forme $y=f'(3)(x-3)+f(3)$.`,
      solution: r`On a $f(3)=3^2-5\times 3+2=9-15+2=-4$ et $f'(x)=2x-5$, donc $f'(3)=2\times 3-5=1$. La tangente au point d'abscisse $3$ a pour équation
$$y=f'(3)(x-3)+f(3)=1\times(x-3)-4=x-7.$$
Sous la forme $y=mx+p$, l'ordonnée à l'origine est $p=-7$.

**Réponse finale :** l'ordonnée à l'origine vaut $-7$.`,
      difficulty: 2,
      skills: ["Tangente", "Équation d'une droite"],
    },
    {
      title: "Dérivée d'un produit de polynômes",
      prompt: r`Soit $f(x)=(2x-1)(x^2+3)$. Donner l'expression développée de $f'(x)$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "6*x^2-2*x+6" },
      hint: r`Applique la formule du produit $(uv)'=u'v+uv'$ avec $u(x)=2x-1$ et $v(x)=x^2+3$, puis développe et réduis.`,
      solution: r`Posons $u(x)=2x-1$ et $v(x)=x^2+3$. Alors $u'(x)=2$ et $v'(x)=2x$. D'après la formule du produit :
$$f'(x)=u'(x)v(x)+u(x)v'(x)=2(x^2+3)+(2x-1)(2x).$$
On développe :
$$f'(x)=2x^2+6+4x^2-2x=6x^2-2x+6.$$
On peut vérifier en développant d'abord $f(x)=2x^3-x^2+6x-3$, dont la dérivée est bien $6x^2-2x+6$.

**Réponse finale :** $f'(x)=6x^2-2x+6$.`,
      difficulty: 2,
      skills: ["Dérivée d'un produit", "Développement"],
    },
    {
      title: "Nombre dérivé d'un quotient",
      prompt: r`Soit $f(x)=\frac{3x+2}{x^2+1}$ définie sur $\mathbb{R}$. Calculer $f'(1)$.`,
      type: "numeric",
      answer: { type: "numeric", value: -1, tolerance: 0 },
      hint: r`Applique $(u/v)'=\frac{u'v-uv'}{v^2}$ avec $u(x)=3x+2$ et $v(x)=x^2+1$, puis remplace $x$ par $1$.`,
      solution: r`On a $u(x)=3x+2$, $u'(x)=3$, $v(x)=x^2+1$ et $v'(x)=2x$. Donc
$$f'(x)=\frac{3(x^2+1)-(3x+2)(2x)}{(x^2+1)^2}=\frac{3x^2+3-6x^2-4x}{(x^2+1)^2}=\frac{-3x^2-4x+3}{(x^2+1)^2}.$$
En $x=1$ :
$$f'(1)=\frac{-3-4+3}{(1+1)^2}=\frac{-4}{4}=-1.$$

**Réponse finale :** $f'(1)=-1$.`,
      difficulty: 2,
      skills: ["Dérivée d'un quotient", "Nombre dérivé"],
    },
    {
      title: "Dérivée d'un produit avec racine carrée",
      prompt: r`Soit $f(x)=(2x-3)\sqrt{x}$ définie sur $]0\,;\,+\infty[$. Calculer $f'(4)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 5.25, tolerance: 0 },
      hint: r`Utilise $(uv)'=u'v+uv'$ avec $u(x)=2x-3$ et $v(x)=\sqrt{x}$, dont la dérivée est $\frac{1}{2\sqrt{x}}$.`,
      solution: r`On a $u(x)=2x-3$, $u'(x)=2$, $v(x)=\sqrt{x}$ et $v'(x)=\frac{1}{2\sqrt{x}}$ pour $x>0$. Ainsi
$$f'(x)=2\sqrt{x}+(2x-3)\times\frac{1}{2\sqrt{x}}.$$
En $x=4$, on a $\sqrt{4}=2$, donc
$$f'(4)=2\times 2+\frac{2\times 4-3}{2\times 2}=4+\frac{5}{4}=\frac{21}{4}=5{,}25.$$

**Réponse finale :** $f'(4)=\frac{21}{4}=5{,}25$.`,
      difficulty: 2,
      skills: ["Dérivée d'un produit", "Racines carrées"],
    },
    {
      title: "Propriétés du nombre dérivé",
      prompt: r`Soit $f$ une fonction et $a$ un réel. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $f$ est dérivable en $a$, alors $f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$.`,
        r`Le taux d'accroissement de $f$ entre $a$ et $a+h$ est $\frac{f(a+h)-f(a)}{h}$.`,
        r`Si $f'(a)=0$, alors la courbe de $f$ admet nécessairement un extremum local au point d'abscisse $a$.`,
        r`La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation $y=f'(a)x+f(a)$.`,
        r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Teste chaque affirmation sur des exemples simples, notamment $f(x)=x^3$ en $a=0$ pour l'histoire de l'extremum, et $f(x)=x^2$ en $a=1$ pour l'équation de la tangente.`,
      solution: r`Analysons chaque affirmation.

- **Affirmation 1 (vraie).** C'est l'interprétation graphique du nombre dérivé : $f'(a)$ est le coefficient directeur de la tangente au point de coordonnées $(a\,;\,f(a))$.
- **Affirmation 2 (vraie).** C'est la définition du taux d'accroissement entre $a$ et $a+h$, pour $h\neq 0$.
- **Affirmation 3 (fausse).** La condition $f'(a)=0$ ne suffit pas. Par exemple, $f(x)=x^3$ vérifie $f'(x)=3x^2$ donc $f'(0)=0$, mais $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $0$.
- **Affirmation 4 (fausse).** Il manque le terme $-f'(a)a$. La bonne formule est $y=f'(a)(x-a)+f(a)$. Par exemple, pour $f(x)=x^2$ et $a=1$, la tangente est $y=2(x-1)+1=2x-1$ et non $y=2x+1$.
- **Affirmation 5 (vraie).** La dérivabilité en $a$ implique la continuité en $a$ : c'est un théorème du cours.

**Réponse finale :** les affirmations 1, 2 et 5.`,
      difficulty: 2,
      skills: ["Nombre dérivé", "Tangente", "Propriétés"],
    },
    {
      title: "Étude rapide d'une fonction homographique",
      prompt: r`Soit $f(x)=\frac{2x-1}{x+2}$ définie sur $\mathbb{R}\setminus\{-2\}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Pour tout $x\neq -2$, $f'(x)=\frac{5}{(x+2)^2}$.`,
        r`Pour tout $x\neq -2$, $f'(x)=\frac{-5}{(x+2)^2}$.`,
        r`$f'(0)=\frac54$.`,
        r`$f$ est strictement croissante sur $\mathbb{R}\setminus\{-2\}$.`,
        r`La tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation $y=\frac54x-\frac12$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`Calcule $f'(x)$ avec la formule du quotient, puis $f(0)$ et $f'(0)$. Pour l'affirmation 4, compare $f(-3)$ et $f(0)$.`,
      solution: r`Posons $u(x)=2x-1$ et $v(x)=x+2$. Alors $u'(x)=2$, $v'(x)=1$ et
$$f'(x)=\frac{2(x+2)-(2x-1)\times 1}{(x+2)^2}=\frac{2x+4-2x+1}{(x+2)^2}=\frac{5}{(x+2)^2}.$$
Analysons les affirmations.

- **Affirmation 1 (vraie).** C'est le calcul ci-dessus, valable pour tout $x\neq -2$.
- **Affirmation 2 (fausse).** Le numérateur est $5$, positif, et non $-5$.
- **Affirmation 3 (vraie).** $f'(0)=\frac{5}{(0+2)^2}=\frac54$.
- **Affirmation 4 (fausse).** $f$ est strictement croissante sur chacun des intervalles $]-\infty\,;\,-2[$ et $]-2\,;\,+\infty[$, mais pas sur leur réunion. En effet, $f(-3)=\frac{-7}{-1}=7$ et $f(0)=-\frac12$ : on a $-3<0$ pourtant $f(-3)>f(0)$. La valeur interdite $-2$ sépare les deux branches.
- **Affirmation 5 (vraie).** On a $f(0)=-\frac12$ et $f'(0)=\frac54$, donc la tangente en $0$ est $y=\frac54(x-0)-\frac12=\frac54x-\frac12$.

**Réponse finale :** les affirmations 1, 3 et 5.`,
      difficulty: 2,
      skills: ["Dérivée d'un quotient", "Tangente", "Variations"],
    },
    {
      title: "Intersection d'une tangente avec l'axe des abscisses",
      prompt: r`Soit $f(x)=\frac{2x+3}{x+1}$ définie sur $\mathbb{R}\setminus\{-1\}$. La tangente à la courbe de $f$ au point d'abscisse $1$ coupe l'axe des abscisses au point d'abscisse :`,
      type: "qcm",
      options: [r`$11$`, r`$-11$`, r`$\frac{11}{4}$`, r`$\frac{4}{11}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f(1)$, $f'(x)$ puis $f'(1)$, écris l'équation de la tangente, et cherche enfin le $x$ tel que $y=0$.`,
      solution: r`On a
$$f(1)=\frac{2\times 1+3}{1+1}=\frac52.$$
Posons $u(x)=2x+3$ et $v(x)=x+1$. Alors $u'(x)=2$, $v'(x)=1$ et
$$f'(x)=\frac{2(x+1)-(2x+3)}{(x+1)^2}=\frac{2x+2-2x-3}{(x+1)^2}=\frac{-1}{(x+1)^2}.$$
Ainsi $f'(1)=-\frac{1}{(1+1)^2}=-\frac14$. La tangente au point d'abscisse $1$ a pour équation
$$y=f'(1)(x-1)+f(1)=-\frac14(x-1)+\frac52=-\frac14x+\frac14+\frac{10}{4}=-\frac14x+\frac{11}{4}.$$
Elle coupe l'axe des abscisses lorsque $y=0$ :
$$-\frac14x+\frac{11}{4}=0\iff x=11.$$
Les valeurs $-11$, $\frac{11}{4}$ et $\frac{4}{11}$ ne vérifient pas cette équation.

**Réponse finale :** la tangente coupe l'axe des abscisses en $x=11$.`,
      difficulty: 3,
      skills: ["Tangente", "Dérivée d'un quotient", "Équation"],
    },
    {
      title: "Signe strict de la dérivée et monotonie",
      prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x)>0$ pour tout $x\in I$, alors $f$ est strictement ... sur $I$. Compléter la phrase par un seul mot.`,
      type: "short",
      answer: { type: "short", accepted: ["croissante", "croissant"] },
      hint: r`Rappelle le lien entre le signe de la dérivée et le sens de variation : $f'>0$ donne la stricte croissance.`,
      solution: r`Par théorème du cours, si $f$ est dérivable sur $I$ et si $f'(x)>0$ pour tout $x\in I$, alors $f$ est strictement croissante sur $I$. En effet, une dérivée strictement positive exclut toute portion constante ou décroissante : dès que $x$ augmente, $f(x)$ augmente aussi.

**Réponse finale :** $f$ est strictement **croissante** sur $I$.`,
      difficulty: 1,
      skills: ["Variations", "Signe de la dérivée"],
    },
    {
      title: "Tangentes à une parabole issues d'un point",
      prompt: r`Dans un repère, on considère la parabole d'équation $y=x^2$ et le point $A(1\,;\,-3)$, qui n'appartient pas à la parabole. Il existe deux tangentes à la parabole passant par $A$. Quelle est la somme de leurs coefficients directeurs ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Si le point de tangence a pour abscisse $a$, la tangente a pour équation $y=2ax-a^2$. Écris qu'elle passe par $A(1\,;\,-3)$ pour trouver les valeurs possibles de $a$.`,
      solution: r`Soit $a$ l'abscisse d'un point de tangence. La fonction $f(x)=x^2$ vérifie $f(a)=a^2$ et $f'(a)=2a$. La tangente en ce point a donc pour équation
$$y=f'(a)(x-a)+f(a)=2a(x-a)+a^2=2ax-a^2.$$
Cette droite passe par $A(1\,;\,-3)$ si et seulement si
$$-3=2a\times 1-a^2\iff a^2-2a-3=0.$$
Le discriminant vaut $\Delta=(-2)^2-4\times 1\times(-3)=4+12=16$, donc
$$a=\frac{2-4}{2}=-1\quad\text{ou}\quad a=\frac{2+4}{2}=3.$$
Les coefficients directeurs correspondants sont $2a=-2$ et $2a=6$. Leur somme vaut $-2+6=4$.

**Réponse finale :** la somme des coefficients directeurs vaut $4$.`,
      difficulty: 3,
      skills: ["Tangente", "Second degré", "Modélisation"],
    },
    {
      title: "Abscisses des tangentes horizontales",
      prompt: r`Soit $f(x)=\frac{x^2+1}{x+1}$ définie sur $\mathbb{R}\setminus\{-1\}$. La courbe de $f$ admet deux tangentes horizontales. Quelle est la somme de leurs abscisses ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: r`Une tangente est horizontale lorsque $f'(x)=0$. Calcule $f'(x)$ avec la formule du quotient, puis résous l'équation du second degré obtenue.`,
      solution: r`Posons $u(x)=x^2+1$ et $v(x)=x+1$. Alors $u'(x)=2x$, $v'(x)=1$ et, pour $x\neq -1$,
$$f'(x)=\frac{2x(x+1)-(x^2+1)\times 1}{(x+1)^2}=\frac{2x^2+2x-x^2-1}{(x+1)^2}=\frac{x^2+2x-1}{(x+1)^2}.$$
La tangente est horizontale lorsque $f'(x)=0$, c'est-à-dire lorsque $x^2+2x-1=0$ (le dénominateur ne s'annule pas pour ces valeurs). Le discriminant est $\Delta=2^2-4\times 1\times(-1)=8$, donc les solutions sont
$$x_1=\frac{-2-\sqrt8}{2}=-1-\sqrt2\quad\text{et}\quad x_2=\frac{-2+\sqrt8}{2}=-1+\sqrt2.$$
Aucune n'est égale à $-1$. Leur somme vaut
$$x_1+x_2=(-1-\sqrt2)+(-1+\sqrt2)=-2.$$
On pouvait aussi utiliser directement la somme des racines $-b/a=-2$.

**Réponse finale :** la somme des abscisses vaut $-2$.`,
      difficulty: 3,
      skills: ["Dérivée d'un quotient", "Tangente horizontale", "Second degré"],
    },
    {
      title: "Nombre de tangentes de pente donnée",
      prompt: r`Soit $f(x)=\frac{x+1}{x-1}$ définie sur $\mathbb{R}\setminus\{1\}$. Combien de points de la courbe de $f$ ont une tangente parallèle à la droite d'équation $y=-x$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Deux droites non verticales sont parallèles si elles ont le même coefficient directeur. Résous $f'(x)=-1$ et vérifie que chaque solution appartient au domaine de définition.`,
      solution: r`Posons $u(x)=x+1$ et $v(x)=x-1$. Alors $u'(x)=1$, $v'(x)=1$ et, pour $x\neq 1$,
$$f'(x)=\frac{1\times(x-1)-(x+1)\times 1}{(x-1)^2}=\frac{x-1-x-1}{(x-1)^2}=\frac{-2}{(x-1)^2}.$$
La droite $y=-x$ a pour coefficient directeur $-1$. La tangente est parallèle à cette droite si et seulement si
$$f'(x)=-1\iff \frac{-2}{(x-1)^2}=-1\iff (x-1)^2=2.$$
Cette équation équivaut à $x-1=\sqrt2$ ou $x-1=-\sqrt2$, soit
$$x=1+\sqrt2\quad\text{ou}\quad x=1-\sqrt2.$$
Ces deux valeurs sont différentes de $1$, donc appartiennent au domaine de définition de $f$. Il y a bien deux points solutions. Les valeurs $0$, $1$ et $4$ ne correspondent pas au nombre de solutions.

**Réponse finale :** il y a $2$ points (réponse C).`,
      difficulty: 3,
      skills: ["Tangente", "Dérivée d'un quotient", "Équation"],
    },
  ],

  // -------------------------------------------------------------------------
  "1re-etude-fonctions": [
    {
      title: "Tableau de variations d'un polynôme cubique",
      prompt: r`Soit $f(x)=x^3-3x^2$ définie sur $\mathbb{R}$. Quelle description des variations de $f$ est exacte ?`,
      type: "qcm",
      options: [
        r`$f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.`,
        r`$f$ est décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,2]$ et décroissante sur $[2\,;\,+\infty[$.`,
        r`$f$ est croissante sur $]-\infty\,;\,2]$ puis décroissante sur $[2\,;\,+\infty[$.`,
        r`$f$ est décroissante sur $]-\infty\,;\,0]$ puis croissante sur $[0\,;\,+\infty[$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f'(x)=3x^2-6x$, factorise par $3x$, puis étudie le signe de ce produit.`,
      solution: r`On dérive :
$$f'(x)=3x^2-6x=3x(x-2).$$
Le produit $3x(x-2)$ s'annule en $0$ et en $2$. Comme $3>0$, il est positif à l'extérieur des racines et négatif entre elles :
- $f'(x)>0$ sur $]-\infty\,;\,0[$ et sur $]2\,;\,+\infty[$ ;
- $f'(x)<0$ sur $]0\,;\,2[$.

Donc $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. Les autres descriptions inversent ou oublient un changement de signe.

**Réponse finale :** $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$ (réponse A).`,
      difficulty: 1,
      skills: ["Variations", "Signe de la dérivée"],
    },
    {
      title: "Minimum d'une fonction du second degré",
      prompt: r`Soit $f(x)=x^2-6x+5$ définie sur $\mathbb{R}$. Quelle est la valeur du minimum de $f$ ?`,
      type: "qcm",
      options: [r`$-4$`, r`$3$`, r`$4$`, r`$5$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f'(x)=2x-6$, cherche en quelle valeur de $x$ la dérivée s'annule en changeant de signe, puis calcule $f$ en ce point.`,
      solution: r`On a $f'(x)=2x-6$. Ainsi $f'(x)<0$ pour $x<3$ et $f'(x)>0$ pour $x>3$ : $f$ est décroissante sur $]-\infty\,;\,3]$ et croissante sur $[3\,;\,+\infty[$. Le minimum est donc atteint en $x=3$ et vaut
$$f(3)=3^2-6\times 3+5=9-18+5=-4.$$
Les valeurs $3$, $4$ et $5$ ne sont pas ce minimum : $3$ est l'abscisse du sommet, $5=f(0)$ et $f(4)=-3\neq 4$.

**Réponse finale :** le minimum vaut $-4$ (réponse A).`,
      difficulty: 1,
      skills: ["Extremums", "Variations"],
    },
    {
      title: "Maximum d'un trinôme",
      prompt: r`Soit $f(x)=-x^2+4x+1$ définie sur $\mathbb{R}$. Quelle est la valeur du maximum de $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`Calcule $f'(x)=-2x+4$, détermine où la dérivée s'annule en changeant de signe, puis évalue $f$ en ce point.`,
      solution: r`On a $f'(x)=-2x+4$. Pour $x<2$, $f'(x)>0$ ; pour $x>2$, $f'(x)<0$. Donc $f$ est croissante sur $]-\infty\,;\,2]$ puis décroissante sur $[2\,;\,+\infty[$ : elle admet un maximum en $x=2$. Celui-ci vaut
$$f(2)=-2^2+4\times 2+1=-4+8+1=5.$$

**Réponse finale :** le maximum vaut $5$.`,
      difficulty: 1,
      skills: ["Extremums", "Signe de la dérivée"],
    },
    {
      title: "Décroissance et signe de la dérivée",
      prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x)\le 0$ pour tout $x\in I$, alors $f$ est ... sur $I$. Compléter la phrase par un seul mot.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["décroissante", "decroissante", "décroissant", "decroissant"],
      },
      hint: r`C'est la conséquence du lien entre le signe de la dérivée et le sens de variation : une dérivée négative ou nulle donne une fonction décroissante.`,
      solution: r`D'après le théorème du cours, si $f$ est dérivable sur $I$ et si $f'(x)\le 0$ pour tout $x\in I$, alors $f$ est décroissante sur $I$. Intuitivement, une dérivée négative signifie que la fonction « descend » lorsque $x$ augmente, et une dérivée nulle en certains points isolés ne change pas ce sens global.

**Réponse finale :** $f$ est **décroissante** sur $I$.`,
      difficulty: 1,
      skills: ["Variations", "Signe de la dérivée"],
    },
    {
      title: "Aire maximale d'un rectangle de périmètre fixé",
      prompt: r`Un rectangle a un périmètre égal à $24$ cm. On note $x$ sa largeur et $y$ sa longueur, en cm, avec $0<x<12$. Exprimer $y$ en fonction de $x$, puis déterminer l'aire maximale du rectangle, en cm².`,
      type: "numeric",
      answer: { type: "numeric", value: 36, tolerance: 0 },
      hint: r`Le périmètre vaut $2(x+y)=24$, donc $y=12-x$. L'aire est $A(x)=x(12-x)$ ; dérive $A$ pour trouver son maximum.`,
      solution: r`Le périmètre donne $2(x+y)=24$, donc $x+y=12$ et $y=12-x$. L'aire du rectangle est
$$A(x)=xy=x(12-x)=12x-x^2.$$
On dérive : $A'(x)=12-2x$. Ainsi $A'(x)>0$ pour $x<6$ et $A'(x)<0$ pour $x>6$. L'aire est donc maximale en $x=6$, et alors $y=12-6=6$. L'aire maximale vaut
$$A(6)=6\times 6=36\ \text{cm}^2.$$
Le rectangle optimal est en fait un carré de côté $6$ cm.

**Réponse finale :** l'aire maximale vaut $36\ \text{cm}^2$.`,
      difficulty: 1,
      skills: ["Optimisation", "Dérivation", "Géométrie"],
    },
    {
      title: "Minimum d'une somme polynôme et inverse",
      prompt: r`Soit $f(x)=x^2+\frac{2}{x}$ définie sur $]0\,;\,+\infty[$. Quelle est la valeur du minimum de $f$ sur cet intervalle ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Calcule $f'(x)=2x-\frac{2}{x^2}$, mets au même dénominateur, puis étudie le signe du numérateur $x^3-1$.`,
      solution: r`On dérive :
$$f'(x)=2x-\frac{2}{x^2}=\frac{2x^3-2}{x^2}=\frac{2(x^3-1)}{x^2}=\frac{2(x-1)(x^2+x+1)}{x^2}.$$
Pour tout $x>0$, on a $x^2>0$ et $x^2+x+1>0$ (discriminant $-3<0$ et coefficient de $x^2$ positif). Le signe de $f'(x)$ est donc celui de $x-1$ :
- si $0<x<1$, alors $f'(x)<0$ ;
- si $x>1$, alors $f'(x)>0$.

$f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Le minimum est atteint en $x=1$ et vaut
$$f(1)=1^2+\frac{2}{1}=3.$$

**Réponse finale :** le minimum vaut $3$.`,
      difficulty: 2,
      skills: ["Variations", "Extremums", "Dérivée d'un quotient"],
    },
    {
      title: "Nombre de solutions d'une équation du troisième degré",
      prompt: r`Soit $f(x)=x^3+3x^2-9x+1$ définie sur $\mathbb{R}$. Combien l'équation $f(x)=0$ admet-elle de solutions réelles ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Calcule $f'(x)=3x^2+6x-9=3(x-1)(x+3)$, dresse le tableau de variations, puis calcule $f(-3)$ et $f(1)$. Conclus avec le théorème des valeurs intermédiaires.`,
      solution: r`On dérive :
$$f'(x)=3x^2+6x-9=3(x^2+2x-3)=3(x-1)(x+3).$$
Le signe de $f'$ est positif sur $]-\infty\,;\,-3[$, négatif sur $]-3\,;\,1[$ et positif sur $]1\,;\,+\infty[$. Ainsi $f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

Calculons les valeurs remarquables :
$$f(-3)=-27+27+27+1=28,\qquad f(1)=1+3-9+1=-4.$$
De plus, $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. Sur chacun des intervalles $]-\infty\,;\,-3]$, $[-3\,;\,1]$ et $[1\,;\,+\infty[$, la fonction est continue et strictement monotone, et $0$ est compris entre les valeurs aux bornes :
- sur $]-\infty\,;\,-3]$ : entre $-\infty$ et $28$ ;
- sur $[-3\,;\,1]$ : entre $28$ et $-4$ ;
- sur $[1\,;\,+\infty[$ : entre $-4$ et $+\infty$.

D'après le théorème des valeurs intermédiaires, il y a exactement une solution dans chacun de ces trois intervalles. L'équation admet donc $3$ solutions réelles.

**Réponse finale :** l'équation admet $3$ solutions réelles.`,
      difficulty: 2,
      skills: ["Tableau de variations", "TVI", "Nombre de solutions"],
    },
    {
      title: "Propriétés des variations et des extremums",
      prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.`,
        r`Si $f'(a)=0$, alors $f$ admet nécessairement un extremum local en $a$.`,
        r`Si $f'$ s'annule en $a$ en changeant de signe de $+$ à $-$, alors $f$ admet un maximum local en $a$.`,
        r`Si $f'(x)<0$ pour tout $x\in I$, alors $f$ est strictement décroissante sur $I$.`,
        r`Si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est strictement croissante sur $I$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 3] },
      hint: r`Relis les théorèmes du cours. Pour réfuter une affirmation, un contre-exemple suffit : pense à $x^3$ en $0$ pour l'annulation de la dérivée, et à une fonction constante pour la croissance stricte.`,
      solution: r`Analysons chaque affirmation.

- **Affirmation 1 (vraie).** Pour une fonction dérivable, la croissance sur $I$ équivaut à $f'(x)\ge 0$ pour tout $x\in I$.
- **Affirmation 2 (fausse).** L'annulation de la dérivée est nécessaire mais pas suffisante. Par exemple, $f(x)=x^3$ a pour dérivée $3x^2$, qui s'annule en $0$, mais $f$ reste strictement croissante sur $\mathbb{R}$ : il n'y a pas d'extremum en $0$.
- **Affirmation 3 (vraie).** Si $f'$ passe de $+$ à $-$ en $a$, alors $f$ est croissante juste avant $a$ et décroissante juste après : $f(a)$ est un maximum local.
- **Affirmation 4 (vraie).** Une dérivée strictement négative sur $I$ entraîne la stricte décroissance de $f$ sur $I$.
- **Affirmation 5 (fausse).** La stricte croissance n'est pas garantie : la fonction constante $f(x)=2$ vérifie $f'(x)=0\ge 0$ pour tout $x$, mais elle n'est pas strictement croissante.

**Réponse finale :** les affirmations 1, 3 et 4.`,
      difficulty: 2,
      skills: ["Variations", "Extremums", "Théorèmes"],
    },
    {
      title: "Dérivée d'un polynôme de degré 3",
      prompt: r`Soit $f(x)=2x^3-9x^2+12x-5$. Donner l'expression développée de $f'(x)$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "6*x^2-18*x+12" },
      hint: r`Dérive chacun des quatre termes : la dérivée de $ax^n$ est $anx^{n-1}$ et celle d'une constante est nulle.`,
      solution: r`On dérive terme à terme :
- la dérivée de $2x^3$ est $2\times 3x^2=6x^2$ ;
- la dérivée de $-9x^2$ est $-9\times 2x=-18x$ ;
- la dérivée de $12x$ est $12$ ;
- la dérivée de la constante $-5$ est $0$.

Ainsi
$$f'(x)=6x^2-18x+12.$$
On peut vérifier en factorisant : $f'(x)=6(x^2-3x+2)=6(x-1)(x-2)$.

**Réponse finale :** $f'(x)=6x^2-18x+12$.`,
      difficulty: 2,
      skills: ["Dérivée d'un polynôme", "Calcul de dérivée"],
    },
    {
      title: "Théorème d'existence de solution",
      prompt: r`Quel théorème permet d'affirmer l'existence d'une solution de l'équation $f(x)=k$ sur $[a\,;\,b]$ lorsque $f$ est continue sur $[a\,;\,b]$ et que $k$ est compris entre $f(a)$ et $f(b)$ ? Répondre par le nom de ce théorème.`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "théorème des valeurs intermédiaires",
          "theoreme des valeurs intermediaires",
          "valeurs intermédiaires",
          "valeurs intermediaires",
          "tvi",
        ],
      },
      hint: r`Ce théorème fondamental d'analyse assure qu'une fonction continue sur un intervalle prend toutes les valeurs comprises entre les images des extrémités.`,
      solution: r`Il s'agit du théorème des valeurs intermédiaires : si $f$ est continue sur $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$. Si de plus $f$ est strictement monotone sur $[a\,;\,b]$, cette solution est unique.

**Réponse finale :** le théorème des valeurs intermédiaires.`,
      difficulty: 2,
      skills: ["TVI", "Continuité", "Existence de solution"],
    },
    {
      title: "Variations de la fonction x + 1/x",
      prompt: r`Soit $f(x)=x+\frac{1}{x}$ définie sur $]0\,;\,+\infty[$. Quelle affirmation est vraie ?`,
      type: "qcm",
      options: [
        r`$f$ est strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.`,
        r`$f$ est strictement croissante sur $]0\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$.`,
        r`$f$ est strictement croissante sur $]0\,;\,+\infty[$.`,
        r`$f$ admet un maximum local en $x=1$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f'(x)=1-\frac{1}{x^2}=\frac{x^2-1}{x^2}$, puis étudie le signe de $x^2-1$ sur $]0\,;\,+\infty[$.`,
      solution: r`On dérive :
$$f'(x)=1-\frac{1}{x^2}=\frac{x^2-1}{x^2}=\frac{(x-1)(x+1)}{x^2}.$$
Pour $x>0$, on a $x^2>0$ et $x+1>0$, donc $f'(x)$ a le signe de $x-1$ :
- sur $]0\,;\,1[$, $f'(x)<0$ et $f$ est strictement décroissante ;
- sur $]1\,;\,+\infty[$, $f'(x)>0$ et $f$ est strictement croissante.

$f$ admet donc un minimum local en $x=1$, égal à $f(1)=1+1=2$, et non un maximum. Les autres affirmations sont fausses.

**Réponse finale :** $f$ est strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$ (réponse A).`,
      difficulty: 2,
      skills: ["Variations", "Extremums", "Dérivée d'un quotient"],
    },
    {
      title: "Coût moyen minimal d'une production",
      prompt: r`Une entreprise fabrique entre $1$ et $30$ pièces par jour. Le coût total journalier, en euros, pour $x$ pièces est donné par
$$C(x)=x^3-4x^2+80x+150.$$
Le coût moyen d'une pièce est $C_m(x)=\frac{C(x)}{x}$. Quel est le coût moyen minimal, en euros ?`,
      type: "numeric",
      answer: { type: "numeric", value: 115, tolerance: 0 },
      hint: r`Développe $C_m(x)=\frac{C(x)}{x}$, calcule $C_m'(x)$, puis montre que $C_m'(x)$ a le signe de $x-5$ sur $[1\,;\,30]$.`,
      solution: r`Pour $x\in[1\,;\,30]$, on a
$$C_m(x)=\frac{x^3-4x^2+80x+150}{x}=x^2-4x+80+\frac{150}{x}.$$
On dérive :
$$C_m'(x)=2x-4-\frac{150}{x^2}=\frac{2x^3-4x^2-150}{x^2}.$$
Or $x=5$ est racine du numérateur : $2\times 5^3-4\times 5^2-150=250-100-150=0$. On factorise :
$$2x^3-4x^2-150=2(x-5)(x^2+3x+15).$$
Pour tout réel $x$, le trinôme $x^2+3x+15$ a pour discriminant $9-60=-51<0$ et un coefficient de $x^2$ positif, donc $x^2+3x+15>0$. Comme $x^2>0$ sur $[1\,;\,30]$, le signe de $C_m'(x)$ est celui de $x-5$ :
- $C_m'(x)<0$ pour $x\in[1\,;\,5[$ ;
- $C_m'(x)>0$ pour $x\in]5\,;\,30]$.

Le coût moyen est donc minimal pour $x=5$ pièces. Ce coût minimal vaut
$$C_m(5)=5^2-4\times 5+80+\frac{150}{5}=25-20+80+30=115.$$
On peut vérifier : $C(5)=125-100+400+150=575$ et $\frac{575}{5}=115$.

**Réponse finale :** le coût moyen minimal vaut $115$ euros.`,
      difficulty: 3,
      skills: ["Optimisation", "Dérivée d'un quotient", "Problème de coût"],
    },
    {
      title: "Volume maximal d'une boîte sans couvercle",
      prompt: r`Dans une plaque carrée de côté $12$ cm, on découpe un carré de côté $x$ à chaque coin, puis on replie les bords pour fabriquer une boîte sans couvercle. On a $0<x<6$. Montrer que le volume de la boîte est $V(x)=x(12-2x)^2$, puis déterminer le volume maximal, en cm³.`,
      type: "numeric",
      answer: { type: "numeric", value: 128, tolerance: 0 },
      hint: r`La base de la boîte est un carré de côté $12-2x$ et sa hauteur est $x$. Calcule $V'(x)$ avec la formule du produit, factorise, puis étudie le signe de $V'$ sur $]0\,;\,6[$.`,
      solution: r`Après découpe, la base carrée a pour côté $12-2x$ et la hauteur de la boîte est $x$. Son volume est donc
$$V(x)=x(12-2x)^2,\qquad 0<x<6.$$
Développons pour dériver plus facilement :
$$V(x)=x(144-48x+4x^2)=4x^3-48x^2+144x.$$
Ainsi
$$V'(x)=12x^2-96x+144=12(x^2-8x+12)=12(x-2)(x-6).$$
Sur $]0\,;\,6[$, on a $x-6<0$ et $12>0$, donc $V'(x)$ a le signe opposé à celui de $x-2$ :
- $V'(x)>0$ pour $0<x<2$ ;
- $V'(x)<0$ pour $2<x<6$.

Le volume est donc croissant sur $]0\,;\,2]$ et décroissant sur $[2\,;\,6[$. Il est maximal pour $x=2$ cm, et ce maximum vaut
$$V(2)=2(12-2\times 2)^2=2\times 8^2=2\times 64=128\ \text{cm}^3.$$

**Réponse finale :** le volume maximal vaut $128\ \text{cm}^3$.`,
      difficulty: 3,
      skills: ["Optimisation", "Géométrie", "Dérivation"],
    },
    {
      title: "Lecture du tableau de variations",
      prompt: r`Soit $f(x)=x^3-6x^2+9x+1$ définie sur $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`$f$ est strictement croissante sur $]-\infty\,;\,1]$.`,
        r`$f$ admet un maximum local égal à $5$ en $x=1$.`,
        r`$f$ est strictement croissante sur $[1\,;\,3]$.`,
        r`$f$ admet un minimum global égal à $1$ sur $\mathbb{R}$.`,
        r`$f'(x)$ est strictement négatif sur $]1\,;\,3[$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Calcule $f'(x)=3x^2-12x+9=3(x-1)(x-3)$, étudie son signe, puis calcule $f(1)$ et $f(3)$. Attention au comportement de $f$ quand $x$ tend vers $-\infty$.`,
      solution: r`On dérive :
$$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3).$$
Le signe de ce produit est positif sur $]-\infty\,;\,1[$, négatif sur $]1\,;\,3[$ et positif sur $]3\,;\,+\infty[$. Ainsi $f$ est strictement croissante sur $]-\infty\,;\,1]$, strictement décroissante sur $[1\,;\,3]$ et strictement croissante sur $[3\,;\,+\infty[$.

De plus,
$$f(1)=1-6+9+1=5,\qquad f(3)=27-54+27+1=1.$$
Analysons les affirmations.

- **Affirmation 1 (vraie).** $f'$ est strictement positif sur $]-\infty\,;\,1[$, donc $f$ est strictement croissante sur $]-\infty\,;\,1]$.
- **Affirmation 2 (vraie).** $f'$ passe de $+$ à $-$ en $1$, donc $f$ admet un maximum local en $1$, égal à $f(1)=5$.
- **Affirmation 3 (fausse).** $f$ est strictement décroissante sur $[1\,;\,3]$, et non croissante.
- **Affirmation 4 (fausse).** $1$ est un minimum local, mais pas un minimum global : quand $x$ tend vers $-\infty$, $f(x)$ tend vers $-\infty$, donc $f$ n'est pas minorée sur $\mathbb{R}$.
- **Affirmation 5 (vraie).** Sur $]1\,;\,3[$, le produit $3(x-1)(x-3)$ est strictement négatif.

**Réponse finale :** les affirmations 1, 2 et 5.`,
      difficulty: 3,
      skills: ["Tableau de variations", "Extremums", "Lecture graphique"],
    },
    {
      title: "Paramètre pour obtenir un extremum local",
      prompt: r`Soit $a$ un réel et $f_a$ la fonction définie sur $\mathbb{R}$ par $f_a(x)=x^3-3x^2+ax+1$. Pour quelle valeur de $a$ la courbe de $f_a$ admet-elle un extremum local au point d'abscisse $-1$ ?`,
      type: "qcm",
      options: [r`$a=-9$`, r`$a=9$`, r`$a=-3$`, r`$a=3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Une condition nécessaire pour avoir un extremum local en $-1$ est $f_a'(-1)=0$. Calcule $f_a'(x)=3x^2-6x+a$, déduis $a$, puis vérifie que $f_a'$ change bien de signe en $-1$.`,
      solution: r`On dérive :
$$f_a'(x)=3x^2-6x+a.$$
Si $f_a$ admet un extremum local en $-1$, alors $f_a'(-1)=0$. Or
$$f_a'(-1)=3\times(-1)^2-6\times(-1)+a=3+6+a=9+a.$$
Ainsi $9+a=0$, soit $a=-9$. Vérifions que cette valeur convient : pour $a=-9$,
$$f_{-9}'(x)=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1).$$
En $-1$, $f_{-9}'$ s'annule en changeant de signe : elle est positive pour $x<-1$ et négative pour $-1<x<3$. La fonction $f_{-9}$ admet donc bien un maximum local en $x=-1$. Les valeurs $9$, $-3$ et $3$ ne donnent pas $f_a'(-1)=0$.

**Réponse finale :** $a=-9$ (réponse A).`,
      difficulty: 3,
      skills: ["Extremums", "Paramètre", "Dérivation"],
    },
  ],
};
