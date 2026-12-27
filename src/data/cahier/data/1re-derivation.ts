import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-derivation (Dérivation et tangentes). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-derivation-p0-s0": [
    { title: r`Lire le signe de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. On suppose que $f'(x) \ge 0$ pour tout réel $x$ de $I$. Quelle conclusion peut-on en tirer ?`, type: "qcm", options: [r`$f$ est décroissante sur $I$.`, r`$f$ est croissante sur $I$.`, r`$f$ est constante sur $I$.`, r`$f$ est négative sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé par le taux d'accroissement`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. Calculer le nombre dérivé $f'(5)$ en utilisant la limite du taux d'accroissement.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Dérivée d'un polynôme du second degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 3x^2 - 5x + 2$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "6*x-5", variable: "x" }, difficulty: 1 },
    { title: r`Tangente horizontale et nombre dérivé nul`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ et $a$ un réel tel que $f'(a) = 0$. Vrai ou faux : la tangente à la courbe de $f$ au point d'abscisse $a$ est horizontale. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Propriétés du nombre dérivé`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$ et $a$ un réel de $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$.`, r`$f'(a)$ est le coefficient directeur de la droite joignant l'origine au point de la courbe d'abscisse $a$.`, r`Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x) \ge 0$ pour tout $x \in I$.`, r`$f'(a)$ est égal à $f(a)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Sens de variation d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 1$. Sur quel intervalle $f$ est-elle décroissante ?`, type: "qcm", options: [r`$[3\,;\,+\infty[$`, r`$]-\infty\,;\,-3]$`, r`$]-\infty\,;\,3]$`, r`$[-3\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vitesse instantanée d'un mobile`, prompt: r`Un mobile se déplace sur une droite. Sa position, en mètres, à l'instant $t$ en secondes ($t \ge 0$) est donnée par $d(t) = t^2 + 3t$. Quelle est sa vitesse instantanée à l'instant $t = 4$ s, en m/s ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Coût marginal d'une production`, prompt: r`Le coût total de production de $q$ centaines d'articles, pour $q \ge 0$, est donné en centaines d'euros par $C(q) = 2q^3 - 6q^2 + 10q + 50$. Le coût marginal est par définition le nombre dérivé $C'(q)$. Donner l'expression de $C'(q)$.`, type: "expression", answer: { type: "expression", expected: "6*q^2-12*q+10", variable: "q" }, difficulty: 2 },
    { title: r`Variations à partir d'une dérivée factorisée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = (x-1)(x+3)$ pour tout réel $x$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est croissante sur $]-\infty\,;\,-3]$.`, r`$f$ est décroissante sur $[-3\,;\,1]$.`, r`$f$ admet un maximum local en $x = 1$.`, r`$f'(-3) = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nature d'un extremum`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 7$. La fonction $f$ admet-elle un minimum ou un maximum sur $\mathbb{R}$ ? Répondre par « minimum » ou « maximum ».`, type: "short", answer: { type: "short", accepted: ["minimum"] }, difficulty: 3 },
    { title: r`Dérivée nulle sans changement de variation`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = (x-2)^2$ pour tout réel $x$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est décroissante sur $]-\infty\,;\,2]$ puis croissante sur $[2\,;\,+\infty[$.`, r`$f$ est croissante sur $\mathbb{R}$.`, r`$f$ admet un minimum local en $2$.`, r`$f$ admet un maximum local en $2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Tangente parallèle à une droite donnée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 3x + 2$. En quel réel $a$ la tangente à la courbe de $f$ au point d'abscisse $a$ est-elle parallèle à la droite d'équation $y = 2x + 1$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Dérivée factorisée d'un polynôme cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 2$. Donner l'expression de $f'(x)$ sous forme factorisée.`, type: "expression", answer: { type: "expression", expected: "3*x*(x-2)", variable: "x" }, difficulty: 4 },
    { title: r`Signe d'un trinôme sans racine réelle`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = x^2 - 4x + 5$ pour tout réel $x$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ admet un minimum sur $\mathbb{R}$.`, r`L'équation $f'(x) = 0$ n'admet aucune solution réelle.`, r`La tangente à la courbe de $f$ en $0$ est horizontale.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Optimisation d'un bénéfice`, prompt: r`Une entreprise produit entre $0$ et $10$ centaines d'objets par jour. Son bénéfice journalier, en euros, pour $x$ centaines d'objets fabriqués ($0 \le x \le 10$) est donné par $B(x) = -x^3 + 12x^2$. Pour quelle valeur de $x$ le bénéfice est-il maximal ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Paramètre pour une fonction croissante`, prompt: r`Soit $m$ un réel. On considère la fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x) = x^3 + mx + 1$. Pour quelles valeurs de $m$ la fonction $f_m$ est-elle croissante sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$m \le 0$`, r`$m \le 3$`, r`$m \ge 3$`, r`$m \ge 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Signe d'un produit de trois facteurs`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = (x-1)(x-2)^2(x-3)$ pour tout réel $x$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est croissante sur $]-\infty\,;\,1]$ et sur $[3\,;\,+\infty[$.`, r`$f$ est croissante sur $[1\,;\,3]$.`, r`$f$ admet un maximum local en $x = 3$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Nombre dérivé de la racine carrée`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. En revenant à la définition du nombre dérivé comme limite d'un taux d'accroissement, calculer $f'(9)$.`, type: "numeric", answer: { type: "numeric", value: 0.16666666666666666 }, difficulty: 5 },
    { title: r`Équation d'une tangente en un point`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Soit $T$ la tangente à la courbe de $f$ au point d'abscisse $2$. Donner une équation de $T$ sous la forme $y = ax + b$ (écrire uniquement le second membre $ax + b$).`, type: "expression", answer: { type: "expression", expected: "9*x-16", variable: "x" }, difficulty: 6 },
    { title: r`Croissance stricte malgré une dérivée nulle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. Que peut-on dire du sens de variation de $f$ sur $\mathbb{R}$ ? Répondre par « croissante », « strictement croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["strictement croissante"] }, difficulty: 6 },
  ],
  "1re-derivation-p1-s0": [
    { title: r`Taux d'accroissement d'un trinôme`, prompt: r`Pour $f(x)=x^2+3x$ et $a=2$, à quoi est égal le taux d'accroissement $\dfrac{f(2+h)-f(2)}{h}$ pour $h \ne 0$ ?`, type: "qcm", options: [r`$h+3$`, r`$2h+7$`, r`$h+7$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre dérivé d'un trinôme en 1`, prompt: r`Soit $f(x)=3x^2-2x$. En utilisant la définition du nombre dérivé, calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Taux d'accroissement d'une fonction affine`, prompt: r`Soit $f$ la fonction affine définie par $f(x)=5x-2$. Pour tous réels $a$ et $h$ avec $h\ne 0$, le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ est un nombre constant. Quel est ce nombre ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Taux d'accroissement d'un cube en 1`, prompt: r`Soit $f(x)=x^3$. Pour $h \ne 0$, exprimer le taux d'accroissement $\dfrac{f(1+h)-f(1)}{h}$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "h^2+3*h+3", variable: "h" }, difficulty: 1 },
    { title: r`Nombre dérivé de l'inverse en 2`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$ et $a=2$. En calculant le taux d'accroissement $\dfrac{f(2+h)-f(2)}{h}$ pour $h$ assez petit, déterminer $f'(2)$.`, type: "qcm", options: [r`$-\dfrac14$`, r`$\dfrac14$`, r`$-\dfrac12$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite d'un quotient de différences en 3`, prompt: r`Soit $f(x)=x^2-3x+1$. À quoi est égale la limite $\lim_{x \to 3}\dfrac{f(x)-f(3)}{x-3}$ ?`, type: "qcm", options: [r`$0$`, r`$3$`, r`$6$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de la racine carrée en 4`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$. Pour $h>0$, on note $T(h)=\dfrac{\sqrt{4+h}-2}{h}$ le taux d'accroissement de $f$ entre $4$ et $4+h$. En multipliant par l'expression conjuguée $\sqrt{4+h}+2$, montrer que $f$ est dérivable en $4$ et donner la valeur de $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Reconnaître des fonctions dérivables en un point`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables au point indiqué ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f(x)=x^2+1$ en $a=0$`, r`$f(x)=\dfrac{1}{x}$ en $a=1$`, r`$f(x)=\sqrt{x}$ en $a=0$`, r`$f(x)=\dfrac{1}{x}$ en $a=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nombre dérivé d'un polynôme de degré trois`, prompt: r`Soit $f(x)=x^3-2x$. En utilisant le taux d'accroissement entre $2$ et $2+h$, calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Interpréter une limite de taux d'accroissement`, prompt: r`Soit $f$ une fonction définie en $5$. On sait que $\lim_{x \to 5}\dfrac{f(x)-f(5)}{x-5}=4$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$f(5)=4$`, r`$f$ est dérivable en $5$ et $f'(5)=4$`, r`$f$ est dérivable en $5$ et $f'(5)=5$`, r`$f$ est dérivable en $4$ et $f'(4)=5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée d'une fonction rationnelle en 1`, prompt: r`Soit $f(x)=\dfrac{x+3}{x+1}$ définie sur $]-1\,;\,+\infty[$. Montrer que $f$ est dérivable en $1$ et calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Déterminer un paramètre par le nombre dérivé`, prompt: r`Soit $a$ un réel et $f(x)=x^2+ax+1$. On sait que $f'(2)=7$. En utilisant la définition du nombre dérivé en $2$, déterminer la valeur de $a$.`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$7$`, r`$11$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point où le nombre dérivé d'un cube vaut 12`, prompt: r`Soit $f(x)=x^3$. Pour $a$ réel et $h\ne 0$, développer $(a+h)^3$, en déduire que le taux d'accroissement de $f$ entre $a$ et $a+h$ vaut $3a^2+3ah+h^2$, puis déterminer l'unique réel $a>0$ tel que $f'(a)=12$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Vraies affirmations sur la dérivabilité en un point`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $h\ne 0$, le taux d'accroissement de $f$ entre $a$ et $a+h$ est $\dfrac{f(a+h)-f(a)}{h}$.`, r`En posant $x=a+h$, on peut écrire $f'(a)=\lim_{x \to a}\dfrac{f(x)-f(a)}{x-a}$.`, r`Pour toute fonction $f$ définie en $a$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ a une limite finie quand $h$ tend vers $0$.`, r`Dire que $f$ est dérivable en $a$, c'est dire que $\dfrac{f(a+h)-f(a)}{h}$ tend vers un nombre réel fini quand $h$ tend vers $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Simplifier un quotient de différences en (x-2)`, prompt: r`Soit $f(x)=x^3$. Pour tout réel $x\ne 2$, simplifier l'expression $\dfrac{f(x)-f(2)}{x-2}$ et donner le résultat sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2+2*x+4", variable: "x" }, difficulty: 4 },
    { title: r`Égalité entre nombre dérivé et valeur de la fonction`, prompt: r`Soit $f(x)=x^3$. Après avoir établi que $f'(a)=3a^2$ pour tout réel $a$, déterminer l'unique réel $a$ non nul tel que $f'(a)=f(a)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Paramètre pour obtenir un nombre dérivé donné`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $]-2\,;\,+\infty[$ par $f(x)=\dfrac{ax+1}{x+2}$. On veut que $f$ soit dérivable en $1$ avec $f'(1)=1$. En calculant le taux d'accroissement entre $1$ et $1+h$, déterminer la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Nombre dérivé d'un cube décalé, en fonction de a`, prompt: r`Soit $f(x)=x^3-3x$. Pour $a$ réel et $h\ne 0$, exprimer le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ en fonction de $a$ et $h$, sous forme développée et réduite. En déduire l'expression de $f'(a)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a^2-3", variable: "a" }, difficulty: 5 },
    { title: r`Limite infinie du taux d'accroissement`, prompt: r`Vrai ou faux : si le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ tend vers $+\infty$ quand $h$ tend vers $0$, alors $f$ n'est pas dérivable en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
    { title: r`Raccordement dérivable en 1`, prompt: r`Soit $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+2x$ si $x \le 1$, et $f(x)=ax+b$ si $x>1$. On suppose que $f$ est dérivable en $1$. Que vaut $a$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-derivation-p1-s1": [
    { title: r`Signification géométrique du taux d'accroissement`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$ contenant $a$, et $h\ne 0$ tel que $a+h \in I$. On note $A(a\,;\,f(a))$ et $M_h(a+h\,;\,f(a+h))$. Que représente le quotient $\dfrac{f(a+h)-f(a)}{h}$ pour la courbe de $f$ ?`, type: "qcm", options: [r`La pente de la tangente en $A$`, r`Le coefficient directeur de la sécante $(AM_h)$`, r`L'ordonnée du point $M_h$`, r`La longueur du segment $[AM_h]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Pente d'une sécante entre deux points`, prompt: r`Soit $f(x)=x^2$. On note $A(2\,;\,4)$ et $M(3\,;\,9)$ deux points de la courbe de $f$. Calculer le coefficient directeur de la droite $(AM)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Pente de la tangente à l'hyperbole en 1/2`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. En calculant la limite du taux d'accroissement en $a=\dfrac12$, déterminer la pente de la tangente à la courbe de $f$ au point $A\left(\dfrac12\,;\,2\right)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Pente de la tangente à la parabole en A(5;25)`, prompt: r`Soit $f(x)=x^2$ et $A(5\,;\,25)$ le point de la parabole d'abscisse $5$. Quelle est la pente de la tangente à la courbe de $f$ en $A$ ?`, type: "qcm", options: [r`$10$`, r`$5$`, r`$25$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Pente d'une sécante en a = -3`, prompt: r`Soit $f(x)=x^2$, $A(-3\,;\,9)$ et $M_h(-3+h\,;\,(-3+h)^2)$ pour $h\ne 0$. Exprimer le coefficient directeur de la sécante $(AM_h)$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "h-6", variable: "h" }, difficulty: 2 },
    { title: r`Retrouver h connaissant la pente de la sécante`, prompt: r`Soit $f(x)=x^2$ et $A(4\,;\,16)$. Pour $h\ne 0$, on note $M_h(4+h\,;\,(4+h)^2)$. Quelle valeur de $h$ faut-il choisir pour que la sécante $(AM_h)$ ait pour coefficient directeur $8{,}3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Pente de la tangente à l'hyperbole en 3`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. La courbe de $f$ admet au point $A\left(3\,;\,\dfrac13\right)$ une tangente. Quelle est la pente de cette tangente ?`, type: "qcm", options: [r`$-\dfrac13$`, r`$\dfrac19$`, r`$-\dfrac19$`, r`$-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ce que dit la sécante quand h tend vers 0`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Quand $h$ tend vers $0$, le point $M_h$ se rapproche de $A$ sur la courbe.`, r`Quand $h$ tend vers $0$, la sécante $(AM_h)$ tourne autour de $A$.`, r`La pente de la sécante $(AM_h)$ est égale à $f(a+h)-f(a)$.`, r`Si $f$ est dérivable en $a$, la pente de la tangente en $A$ est $f'(a)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Pente d'une sécante sur une courbe cubique`, prompt: r`Soit $f(x)=x^3$ et $A(1\,;\,1)$. Pour $h=0{,}1$, on note $M_h$ le point de la courbe d'abscisse $1+h$. Calculer le coefficient directeur de la sécante $(AM_h)$.`, type: "numeric", answer: { type: "numeric", value: 3.31 }, difficulty: 3 },
    { title: r`Tangente horizontale et nombre dérivé`, prompt: r`La courbe d'une fonction dérivable $f$ passe par le point $A(2\,;\,5)$ et admet en $A$ une tangente horizontale. Que vaut $f'(2)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Point anguleux d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x \le 1$, et $f(x)=3x-2$ si $x>1$. En calculant les taux d'accroissement à gauche et à droite en $1$, montrer que $f$ n'est pas dérivable en $1$. Quelle est la différence entre la pente de la demi-tangente à droite et celle de la demi-tangente à gauche en $A(1\,;\,1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivabilité de la valeur absolue en 0`, prompt: r`Soit $f(x)=\lvert x\rvert$ définie sur $\mathbb{R}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0)=1$`, r`$f$ est dérivable en $0$ et $f'(0)=-1$`, r`$f$ n'est pas dérivable en $0$ car le taux d'accroissement tend vers $1$ quand $h>0$ et vers $-1$ quand $h<0$`, r`$f$ n'est pas dérivable en $0$ parce que $f$ n'est pas continue en $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver l'abscisse pour une pente donnée`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. En un point $A\left(a\,;\,\dfrac1a\right)$ avec $a>0$, la tangente à la courbe de $f$ a pour pente $-\dfrac{1}{a^2}$. Déterminer la valeur de $a$ pour laquelle cette pente vaut $-\dfrac14$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Demi-tangentes de la valeur absolue en O`, prompt: r`Soit $f(x)=\lvert x\rvert$ définie sur $\mathbb{R}$ et $O(0\,;\,0)$ le point de sa courbe d'abscisse $0$. Parmi les propositions suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La courbe de $f$ présente en $O$ un point anguleux.`, r`La demi-tangente à droite en $O$ a pour pente $1$.`, r`La demi-tangente à gauche en $O$ a pour pente $1$.`, r`La courbe de $f$ admet en $O$ une unique tangente.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Pente d'une sécante sur $x^3$ en 2`, prompt: r`Soit $f(x)=x^3$ et $A(2\,;\,8)$. Pour $h\ne 0$, on note $M_h(2+h\,;\,(2+h)^3)$. Exprimer le coefficient directeur de la sécante $(AM_h)$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "h^2+6*h+12", variable: "h" }, difficulty: 4 },
    { title: r`Point anguleux de la fonction valeur absolue d'un trinôme`, prompt: r`Soit $f(x)=\lvert x^2-4\rvert$ définie sur $\mathbb{R}$ et $A(2\,;\,0)$ le point de sa courbe d'abscisse $2$. En étudiant le signe de $(2+h)^2-4$ selon le signe de $h$, déterminer la pente de la demi-tangente à droite de la courbe en $A$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Tangentes horizontales à une courbe cubique`, prompt: r`Soit $f(x)=x^3-3x$. Pour $a$ réel, la tangente à la courbe en $A(a\,;\,f(a))$ a pour pente $3a^2-3$. Déterminer les abscisses des points de la courbe où la tangente est horizontale, puis donner le produit de ces deux abscisses.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Raccordement de deux courbes avec la même tangente`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x \le 2$, et $f(x)=4x-4$ si $x>2$. Que peut-on affirmer au point $A(2\,;\,4)$ ?`, type: "qcm", options: [r`La courbe admet deux demi-tangentes de pentes $2$ et $4$ : elle présente un point anguleux en $A$.`, r`La courbe admet une tangente de pente $2$ en $A$.`, r`La courbe n'admet aucune tangente en $A$, car $f$ n'est pas continue en $2$.`, r`La courbe admet une tangente de pente $4$ en $A$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Deux demi-tangentes de pentes différentes`, prompt: r`Vrai ou faux : si la courbe d'une fonction $f$ présente en un point $A$ deux demi-tangentes de pentes différentes, alors $f$ n'est pas dérivable en l'abscisse de $A$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
    { title: r`Pentes des tangentes à l'hyperbole 1/x`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. Parmi les propositions suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout $a>0$, la tangente en $A\left(a\,;\,\dfrac1a\right)$ a pour pente $-\dfrac{1}{a^2}$.`, r`La tangente en $A\left(2\,;\,\dfrac12\right)$ a pour pente $\dfrac14$.`, r`La tangente en $A\left(\dfrac12\,;\,2\right)$ a pour pente $-4$.`, r`La tangente en $A(1\,;\,1)$ a pour pente $-1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-derivation-p1-s2": [
    { title: r`Conséquence directe de la dérivabilité en un point`, prompt: r`Soit $f$ une fonction dérivable en un réel $a$. Quelle proposition est toujours vraie ?`, type: "qcm", options: [r`$f$ est continue en $a$`, r`$f$ est continue sur $\mathbb{R}$`, r`$f$ est dérivable sur $\mathbb{R}$`, r`$f'(a)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Continue mais non dérivable en 0`, prompt: r`Parmi les fonctions suivantes, laquelle est continue en $0$ mais non dérivable en $0$ ?`, type: "qcm", options: [r`$x \mapsto x^2$`, r`$x \mapsto \lvert x \rvert$`, r`$x \mapsto \dfrac{1}{x}$`, r`$x \mapsto 2x+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de f en 2 connaissant f(2)`, prompt: r`Soit $f$ une fonction dérivable en $2$ telle que $f(2)=5$. Que vaut $\lim_{h \to 0} f(2+h)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Contraposée du théorème`, prompt: r`Vrai ou faux : si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Nombre dérivé de x² en 4 avec l'écriture en x`, prompt: r`Soit $f(x)=x^2$. En utilisant l'écriture $\dfrac{f(x)-f(a)}{x-a}$ avec $a=4$, calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Choisir la bonne implication`, prompt: r`Soit $f$ une fonction et $a$ un réel. Quelle implication est vraie ?`, type: "qcm", options: [r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`Si $f$ n'est pas dérivable en $a$, alors $f$ n'est pas continue en $a$.`, r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors $f'(a)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Étape clé de la démonstration du théorème`, prompt: r`Dans la démonstration du théorème « si $f$ est dérivable en $a$, alors $f$ est continue en $a$ », on écrit $f(a+h)-f(a)=h\times\dfrac{f(a+h)-f(a)}{h}$ pour $h\ne 0$. Quand $h$ tend vers $0$, vers quoi tend $f(a+h)-f(a)$ ?`, type: "qcm", options: [r`$f'(a)$`, r`$0$`, r`$f(a)$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Continuité d'un trinôme en 1`, prompt: r`Soit $f(x)=x^2+1$. En calculant $\lim_{h \to 0} f(1+h)$, montrer que $f$ est continue en $1$. Que vaut cette limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Continuité d'une fonction définie par morceaux en 0`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x+1$ si $x \ge 0$, et $f(x)=x$ si $x<0$. La fonction $f$ est-elle continue en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Théorème, réciproque et contraposée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`Si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$.`, r`Si $f$ n'est pas dérivable en $a$, alors $f$ n'est pas continue en $a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Continuité et dérivabilité d'une fraction rationnelle`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\dfrac{x^2-1}{x-1}$ si $x\ne 1$, et $f(1)=3$. Que vaut $\lim_{x \to 1} f(x)$ ? On expliquera ensuite pourquoi $f$ n'est pas continue en $1$, puis pourquoi elle n'y est pas dérivable.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Fonction par morceaux discontinue en 1`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x \le 1$, et $f(x)=x+3$ si $x>1$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est continue en $1$ mais n'est pas dérivable en $1$.`, r`$f$ n'est pas continue en $1$, donc $f$ n'est pas dérivable en $1$.`, r`$f$ n'est pas continue en $1$ mais $f$ est dérivable en $1$.`, r`$f$ n'est pas dérivable en $1$ car $f$ n'est pas définie en $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`La valeur absolue, contre-exemple à la réciproque`, prompt: r`Soit $f(x)=\lvert x\rvert$ définie sur $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f$ est continue en $0$.`, r`$f$ est dérivable en $0$.`, r`La réciproque du théorème « dérivable implique continue » est fausse, et $f$ en est un contre-exemple.`, r`Le taux d'accroissement de $f$ en $0$ tend vers $0$ quand $h$ tend vers $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Limite d'un accroissement avec le pas 3h`, prompt: r`Soit $f$ une fonction dérivable en $2$ telle que $f(2)=3$ et $f'(2)=-2$. Calculer $\lim_{h \to 0} \dfrac{f(2+3h)-f(2)}{h}$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Non-dérivable implique-t-il non-continue ?`, prompt: r`Vrai ou faux : si $f$ n'est pas dérivable en $a$, alors $f$ n'est pas continue en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Rétablir la continuité pour rendre dérivable`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\dfrac{x^2-9}{x-3}$ si $x\ne 3$, et $f(3)=5$. Calculer $\lim_{x \to 3} f(x)$, expliquer pourquoi $f$ n'est pas dérivable en $3$, puis déterminer la valeur qu'il faudrait donner à $f(3)$ pour que $f$ soit dérivable en $3$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Limite d'un quotient de carrés de f`, prompt: r`Soit $f$ une fonction dérivable en $a$ telle que $f(a)=4$ et $f'(a)=3$. En factorisant $f(a+h)^2-f(a)^2$, calculer $\lim_{h \to 0}\dfrac{f(a+h)^2-f(a)^2}{h}$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Justifier la continuité dans la démonstration`, prompt: r`Quel argument justifie correctement que, si $f$ est dérivable en $a$, alors $f(a+h)$ tend vers $f(a)$ quand $h$ tend vers $0$ ?`, type: "qcm", options: [r`$f(a+h)-f(a)$ tend vers $f'(a)$, car le quotient $\dfrac{f(a+h)-f(a)}{h}$ tend vers $f'(a)$.`, r`$f(a+h)-f(a)=h+\dfrac{f(a+h)-f(a)}{h}$, donc la somme tend vers $f'(a)$.`, r`$f(a+h)-f(a)=\dfrac{f(a+h)-f(a)}{h}$ car $h=1$ lorsque $h$ tend vers $0$.`, r`$f(a+h)-f(a)=h\times\dfrac{f(a+h)-f(a)}{h}$ ; le premier facteur tend vers $0$, le second vers $f'(a)$, nombre fini, donc le produit tend vers $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Situations qui excluent la dérivabilité`, prompt: r`Soit $f$ une fonction définie en $a$. Dans lesquelles des situations suivantes peut-on affirmer que $f$ n'est pas dérivable en $a$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f$ n'est pas continue en $a$.`, r`Le taux d'accroissement de $f$ en $a$ n'a pas de limite quand $h$ tend vers $0$.`, r`Le taux d'accroissement de $f$ en $a$ tend vers $+\infty$ quand $h$ tend vers $0$.`, r`$f$ est continue en $a$ et $f(a)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Déterminer le raccord affine pour obtenir la dérivabilité`, prompt: r`Soit $a$ et $b$ deux réels et $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x \le 1$, et $f(x)=ax+b$ si $x>1$. Déterminer les réels $a$ et $b$ pour que $f$ soit dérivable en $1$, puis donner la valeur de $b$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "1re-derivation-p2-s0": [
    { title: r`Formule de l'équation de la tangente`, prompt: r`Soit $f$ une fonction dérivable en $a$. Quelle est l'équation réduite de la tangente à la courbe de $f$ au point $A(a\,;\,f(a))$ ?`, type: "qcm", options: [r`$y=f'(a)(x-a)+f(a)$`, r`$y=f(a)(x-a)+f'(a)$`, r`$y=f'(a)x+f(a)$`, r`$y=f(a)x+f'(a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Tangente à la parabole en A(3;9)`, prompt: r`Soit $f(x)=x^2$. Donner l'équation réduite de la tangente à la courbe de $f$ au point $A(3\,;\,9)$, sous la forme $y=mx+p$ (on ne saisira que l'expression $mx+p$).`, type: "expression", answer: { type: "expression", expected: "6*x-9", variable: "x" }, difficulty: 1 },
    { title: r`Coefficient directeur de la tangente en 2`, prompt: r`Soit $f(x)=x^2-3x$. Calculer $f'(2)$, coefficient directeur de la tangente à la courbe de $f$ au point $A(2\,;\,f(2))$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Nombre dérivé et tangente horizontale`, prompt: r`Soit $f$ une fonction dérivable en $a$. Si la tangente à la courbe de $f$ en $A(a\,;\,f(a))$ est horizontale, que vaut $f'(a)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Tangente à l'hyperbole y = 1/x en A(1;1)`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. On sait que $f'(x)=-\dfrac{1}{x^2}$. Quelle est l'équation réduite de la tangente à la courbe de $f$ au point $A(1\,;\,1)$ ?`, type: "qcm", options: [r`$y=x$`, r`$y=-x+2$`, r`$y=-x$`, r`$y=x+2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente en A(3;9)`, prompt: r`Soit $f(x)=x^2$. La tangente à la courbe de $f$ en $A(3\,;\,9)$ a pour équation $y=6x+p$. Que vaut $p$ ?`, type: "qcm", options: [r`$9$`, r`$-3$`, r`$3$`, r`$-9$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Tangente au cube en A(-1;-1)`, prompt: r`Soit $f(x)=x^3$. Donner l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $a=-1$, sous la forme $y=mx+p$ (on ne saisira que l'expression $mx+p$).`, type: "expression", answer: { type: "expression", expected: "3*x+2", variable: "x" }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente à la racine carrée`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$. La tangente à la courbe de $f$ en $A(4\,;\,2)$ a pour équation $y=\dfrac14(x-4)+2$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Points appartenant à une tangente`, prompt: r`Soit $f(x)=x^2$. La tangente à la courbe de $f$ en $A(2\,;\,4)$ a pour équation $y=4x-4$. Parmi les points suivants, lesquels appartiennent à cette tangente ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$O(0\,;\,0)$`, r`$B(1\,;\,0)$`, r`$C(3\,;\,8)$`, r`$D(0\,;\,-4)$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Tangente parallèle à une droite donnée`, prompt: r`Soit $f(x)=x^2$. Déterminer l'abscisse $a$ du point $A(a\,;\,a^2)$ en lequel la tangente à la parabole est parallèle à la droite d'équation $y=6x+1$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Intersection de la tangente avec l'axe des abscisses`, prompt: r`Soit $f(x)=x^2$. La tangente à la courbe de $f$ au point $A(3\,;\,9)$ coupe l'axe des abscisses au point d'abscisse $x_0$. Que vaut $x_0$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Point remarquable d'une tangente`, prompt: r`Soit $f(x)=x^2$. La tangente à la courbe de $f$ au point $A(1\,;\,1)$ passe par lequel des points suivants ?`, type: "qcm", options: [r`$P(2\,;\,3)$`, r`$Q(2\,;\,5)$`, r`$R(0\,;\,1)$`, r`$S(3\,;\,4)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Paramètre pour obtenir une tangente imposée`, prompt: r`Soit $m$ un réel et $f(x)=x^2+mx+1$. La tangente à la courbe de $f$ au point d'abscisse $2$ a pour équation $y=2x-3$. Déterminer la valeur de $m$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Tangente au cube décalé en A(2;4)`, prompt: r`Soit $f(x)=x^3-2x$. Donner l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $2$, sous la forme $y=mx+p$ (on ne saisira que l'expression $mx+p$).`, type: "expression", answer: { type: "expression", expected: "10*x-16", variable: "x" }, difficulty: 4 },
    { title: r`Propriétés de la tangente en un point`, prompt: r`Soit $f$ une fonction dérivable en $a$ et $T$ la tangente à la courbe de $f$ au point $A(a\,;\,f(a))$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$T$ passe par le point $A(a\,;\,f(a))$.`, r`Le coefficient directeur de $T$ est $f'(a)$.`, r`L'ordonnée à l'origine de $T$ est toujours $f(a)$.`, r`$T$ a pour équation $y=f'(a)(x-a)+f(a)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Tangentes à la parabole passant par un point extérieur`, prompt: r`Soit $f(x)=x^2$ et $P(3\,;\,5)$. Une droite passant par $P$ est tangente à la parabole en un point d'abscisse $a$ si et seulement si $6a-a^2=5$. Déterminer les deux abscisses de contact possibles, puis donner la plus petite.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Tangente parallèle et ordonnée à l'origine`, prompt: r`Soit $f(x)=x^3-3x+1$. La tangente à la courbe de $f$ en un point d'abscisse $a>0$ est parallèle à la droite d'équation $y=9x$. Déterminer $a$, puis l'ordonnée à l'origine de cette tangente.`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 5 },
    { title: r`Tangente à la courbe de x³ - 3x en 2`, prompt: r`Soit $f(x)=x^3-3x$. Donner l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $2$, sous la forme $y=mx+p$ (on ne saisira que l'expression $mx+p$).`, type: "expression", answer: { type: "expression", expected: "9*x-16", variable: "x" }, difficulty: 5 },
    { title: r`Tangente passant par l'origine du repère`, prompt: r`Vrai ou faux : la tangente à la courbe de $f$ en $A(a\,;\,f(a))$ passe par l'origine du repère si et seulement si $f(a)=a\,f'(a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
    { title: r`Nombre de tangentes parallèles à une droite`, prompt: r`Soit $f(x)=x^3-3x$. Combien de tangentes à la courbe de $f$ sont parallèles à la droite d'équation $y=6x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-derivation-p2-s1": [
    { title: r`Racine carrée en 0 : dérivabilité et tangente`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$. Que peut-on affirmer en $0$ ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ car $f(0)=0$.`, r`$f$ n'est pas dérivable en $0$, mais sa courbe admet la tangente verticale d'équation $x=0$.`, r`$f$ n'est pas dérivable en $0$ et sa courbe n'admet aucune tangente en $0$.`, r`$f$ est dérivable en $0$ et $f'(0)=+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Taux d'accroissement égal à 5`, prompt: r`Soit $f(x)=\sqrt{x}$. Pour $h>0$, le taux d'accroissement de $f$ entre $0$ et $h$ vaut $\dfrac{1}{\sqrt{h}}$. Quelle valeur de $h$ donne un taux égal à $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.04 }, difficulty: 1 },
    { title: r`Équation de la tangente verticale en O`, prompt: r`Soit $f(x)=\sqrt{x}$. La courbe de $f$ admet en $O(0\,;\,0)$ une tangente verticale. Quelle est l'équation de cette droite ?`, type: "short", answer: { type: "short", accepted: ["x=0"] }, difficulty: 1 },
    { title: r`Limite -∞ du taux d'accroissement`, prompt: r`Soit $f$ une fonction telle que $\lim_{h \to 0}\dfrac{f(a+h)-f(a)}{h}=-\infty$. Que peut-on dire de la courbe de $f$ au point $A(a\,;\,f(a))$ ?`, type: "qcm", options: [r`Elle admet une tangente horizontale.`, r`Elle n'admet aucune tangente, car $f$ n'est pas dérivable en $a$.`, r`Elle admet une tangente verticale d'équation $x=a$.`, r`Elle admet une tangente oblique de coefficient directeur $-\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Abscisse de la tangente verticale de la racine carrée décalée`, prompt: r`Soit $f(x)=\sqrt{x+2}$ définie sur $[-2\,;\,+\infty[$. En quel réel la courbe de $f$ admet-elle une tangente verticale ? Donner l'abscisse de ce point.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Tangente verticale de la racine carrée de (4 - x)`, prompt: r`Soit $f(x)=\sqrt{4-x}$ définie sur $]-\infty\,;\,4]$. La courbe de $f$ admet une tangente verticale au point d'abscisse :`, type: "qcm", options: [r`$-4$`, r`$0$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur du taux d'accroissement pour h = 1/3`, prompt: r`Soit $f(x)=\sqrt{3x+6}$ définie sur $[-2\,;\,+\infty[$. Pour $h>0$, le taux d'accroissement de $f$ en $a=-2$ vaut $\dfrac{\sqrt{3}}{\sqrt{h}}$. Que vaut ce taux pour $h=\dfrac13$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Non-dérivabilité avec tangente verticale`, prompt: r`Parmi les fonctions suivantes, lesquelles ne sont pas dérivables au point indiqué mais leur courbe y admet une tangente verticale ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f(x)=\sqrt{x}$ en $a=0$`, r`$f(x)=\sqrt{x}$ en $a=4$`, r`$f(x)=\sqrt{1-x}$ en $a=1$`, r`$f(x)=\lvert x\rvert$ en $a=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Bord du domaine de définition de la racine carrée`, prompt: r`Soit $f(x)=\sqrt{2x+1}$ définie sur $\left[-\dfrac12\,;\,+\infty\right[$. Déterminer l'abscisse $a$ du point où la courbe de $f$ admet une tangente verticale.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Limite infinie d'un seul côté`, prompt: r`Vrai ou faux : si le taux d'accroissement de $f$ en $a$ tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives, alors la courbe de $f$ admet en $A(a\,;\,f(a))$ une tangente verticale. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limite du taux d'accroissement de racine de x moins x`, prompt: r`Soit $f(x)=\sqrt{x}-x$ définie sur $[0\,;\,+\infty[$. Que vaut $\lim_{h \to 0^+}\dfrac{f(0+h)-f(0)}{h}$ ?`, type: "qcm", options: [r`$0$`, r`$-\infty$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre dérivé de la racine carrée en a > 0`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$ et $a>0$. Pour $h$ assez petit, le taux d'accroissement entre $a$ et $a+h$ s'écrit $\dfrac{1}{\sqrt{a+h}+\sqrt{a}}$. En faisant tendre $h$ vers $0$, exprimer $f'(a)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1/(2*sqrt(a))", variable: "a" }, difficulty: 3 },
    { title: r`Coefficient k devant 1 sur racine de h`, prompt: r`Soit $f(x)=\sqrt{4x+8}$ définie sur $[-2\,;\,+\infty[$. Pour $h>0$, le taux d'accroissement de $f$ en $a=-2$ s'écrit $\dfrac{k}{\sqrt{h}}$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reconnaître les courbes à tangente verticale en O`, prompt: r`Parmi les fonctions suivantes, lesquelles ne sont pas dérivables en $0$ mais leur courbe admet en $O(0\,;\,0)$ une tangente verticale ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto x\sqrt{x}$`, r`$x \mapsto \sqrt{x}$`, r`$x \mapsto \lvert x \rvert$`, r`$x \mapsto -\sqrt{x}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Dérivabilité de x racine de x en 0`, prompt: r`Soit $f(x)=x\sqrt{x}$ définie sur $[0\,;\,+\infty[$. Que peut-on affirmer en $0$ ?`, type: "qcm", options: [r`$f$ n'est pas dérivable en $0$ mais sa courbe admet la tangente verticale $x=0$.`, r`$f$ est dérivable en $0$ et $f'(0)=0$ ; la tangente est horizontale.`, r`$f$ est dérivable en $0$ et $f'(0)=1$.`, r`$f$ n'est pas dérivable en $0$ car $\dfrac{\sqrt h}{h}$ n'a pas de limite.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre a et tangente verticale`, prompt: r`Soit $a>0$ et $f(x)=\sqrt{a-x}$ définie sur $]-\infty\,;\,a]$. La tangente à la courbe de $f$ au point d'abscisse $0$ a pour coefficient directeur $-\dfrac16$. Déterminer $a$, puis l'abscisse du point où la courbe admet une tangente verticale. Donner cette abscisse.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Tangente de pente 1/4 à la racine carrée`, prompt: r`Soit $f(x)=\sqrt{x+2}$ définie sur $[-2\,;\,+\infty[$, de dérivée $f'(a)=\dfrac{1}{2\sqrt{a+2}}$ pour $a>-2$. La tangente à la courbe en $A(a\,;\,f(a))$ a pour coefficient directeur $\dfrac14$. Déterminer $a$, puis l'ordonnée à l'origine de cette tangente.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Analyser le comportement de 1 sur racine de h`, prompt: r`Soit $f(x)=\sqrt{x}$. Pour $h>0$, le taux d'accroissement de $f$ en $0$ vaut $T(h)=\dfrac{1}{\sqrt h}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Quand $h \to 0^+$, $T(h) \to +\infty$ : $f$ n'est pas dérivable en $0$ et sa courbe admet la tangente verticale $x=0$.`, r`Quand $h \to 0^+$, $T(h) \to 0$ : $f$ est dérivable en $0$ et $f'(0)=0$.`, r`$T(h)$ tend vers $+\infty$, donc $f'(0)=+\infty$ et la tangente est horizontale.`, r`$T(h)$ tend vers $+\infty$, donc $f$ n'est pas continue en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Vraies affirmations sur les tangentes verticales`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{h \to 0}\dfrac{f(a+h)-f(a)}{h}=+\infty$, alors $f$ n'est pas dérivable en $a$ mais sa courbe admet une tangente verticale en $A(a\,;\,f(a))$.`, r`Si la courbe de $f$ admet une tangente verticale en $A(a\,;\,f(a))$, alors $f$ est dérivable en $a$.`, r`La courbe de $f(x)=\sqrt{x}$ admet en $O$ une tangente verticale d'équation $x=0$.`, r`Si $\lim_{h \to 0}\dfrac{f(a+h)-f(a)}{h}=-\infty$, alors la courbe de $f$ admet une tangente verticale en $A(a\,;\,f(a))$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Taux d'accroissement de racine de valeur absolue pour h négatif`, prompt: r`Soit $f(x)=\sqrt{\lvert x\rvert}$ définie sur $\mathbb{R}$. Pour $h<0$, le taux d'accroissement de $f$ en $0$ vaut $\dfrac{\sqrt{\lvert h\rvert}}{h}$. Calculer sa valeur pour $h=-0{,}04$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 6 },
  ],
  "1re-derivation-p2-s2": [
    { title: r`Formule de l'approximation affine`, prompt: r`Soit $f$ une fonction dérivable en $a$. Pour $h$ proche de $0$, quelle approximation affine peut-on utiliser ?`, type: "qcm", options: [r`$f(a+h) \approx f(a)+h\,f'(a)$`, r`$f(a+h) \approx f(a)+h\,f(a)$`, r`$f(a+h) \approx f(a)+a\,f'(a)$`, r`$f(a+h) \approx f'(a)+h\,f(a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Approximation affine de x² en 3`, prompt: r`Soit $f(x)=x^2$. En utilisant l'approximation affine de $f$ en $a=3$, calculer une valeur approchée de $f(3{,}1)$.`, type: "numeric", answer: { type: "numeric", value: 9.6 }, difficulty: 1 },
    { title: r`Approximation affine de la racine carrée en 4`, prompt: r`Pour $h$ proche de $0$, quelle est l'approximation affine de $\sqrt{4+h}$ ?`, type: "qcm", options: [r`$2+h$`, r`$2+\dfrac{h}{4}$`, r`$2+\dfrac{h}{2}$`, r`$4+\dfrac{h}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Approximation affine de (1,01)³`, prompt: r`En utilisant l'approximation affine de $f(x)=x^3$ en $a=1$, donner une valeur approchée de $(1{,}01)^3$.`, type: "numeric", answer: { type: "numeric", value: 1.03 }, difficulty: 1 },
    { title: r`Précision de l'approximation affine`, prompt: r`Vrai ou faux : pour $h$ proche de $0$, l'approximation affine s'écrit $f(a+h) \approx f(a)+h\,f'(a)$ et elle est d'autant plus précise que $h$ est petit. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Approximation affine de 1/(1,02)`, prompt: r`Soit $f(x)=\dfrac{1}{x}$. En utilisant l'approximation affine de $f$ en $a=1$, donner une valeur approchée de $\dfrac{1}{1{,}02}$.`, type: "numeric", answer: { type: "numeric", value: 0.98 }, difficulty: 2 },
    { title: r`Approximation affine de la racine carrée en 9`, prompt: r`Pour $h$ proche de $0$, quelle est l'approximation affine de $\sqrt{9+h}$ ?`, type: "qcm", options: [r`$3+\dfrac{h}{3}$`, r`$3+\dfrac{h}{9}$`, r`$3+\dfrac{h}{6}$`, r`$3+\dfrac{h}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Égalité exacte ou approchée`, prompt: r`Vrai ou faux : pour toute fonction $f$ dérivable en $a$ et tout réel $h$, on a l'égalité exacte $f(a+h)=f(a)+h\,f'(a)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reconnaître les approximations affines valables`, prompt: r`Parmi les approximations suivantes, lesquelles sont correctes pour $h$ proche de $0$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sqrt{1+h} \approx 1+\dfrac{h}{2}$`, r`$(1+h)^2 \approx 1+2h$`, r`$\dfrac{1}{1+h} \approx 1+h$`, r`$(1+h)^3 \approx 1+3h$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Approximation affine de x³ - x en 1`, prompt: r`Soit $f(x)=x^3-x$. En utilisant l'approximation affine de $f$ en $a=1$, donner une valeur approchée de $f(1{,}1)$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Approximation affine de la racine carrée en 16`, prompt: r`En utilisant l'approximation affine de $f(x)=\sqrt{x}$ en $a=16$, donner une valeur approchée de $\sqrt{16{,}08}$.`, type: "numeric", answer: { type: "numeric", value: 4.01 }, difficulty: 3 },
    { title: r`Calculer l'erreur d'une approximation affine`, prompt: r`Soit $f(x)=x^2$. L'approximation affine en $a=1$ donne $f(1+h) \approx 1+2h$. Pour $h=0{,}1$, quelle est l'erreur commise, définie par $f(1+h)-(1+2h)$ ?`, type: "qcm", options: [r`$0$`, r`$0{,}21$`, r`$0{,}1$`, r`$0{,}01$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Approximation affine de x⁴ en 1`, prompt: r`Soit $f(x)=x^4$. Pour $h$ proche de $0$, l'approximation affine de $f(1+h)$ s'écrit $A+B h$. Donner l'expression de cette approximation en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "4*h+1", variable: "h" }, difficulty: 4 },
    { title: r`Approximations affines à vérifier`, prompt: r`Parmi les approximations suivantes, lesquelles sont correctes pour $h$ proche de $0$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sqrt{1+h} \approx 1-\dfrac{h}{2}$`, r`$\dfrac{1}{2+h} \approx \dfrac{1}{2}-\dfrac{h}{4}$`, r`$(2+h)^3 \approx 8+12h$`, r`$\sqrt{1+h} \approx 1+2h$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Retrouver h à partir de la valeur approchée`, prompt: r`Soit $f(x)=x^2$. L'approximation affine de $f$ en $a=3$ s'écrit $f(3+h) \approx 9+6h$. Déterminer la valeur de $h$ pour laquelle cette valeur approchée vaut $9{,}3$.`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 4 },
    { title: r`Approximation affine de la racine carrée en 100`, prompt: r`En utilisant l'approximation affine de $f(x)=\sqrt{x}$ en $a=100$, donner une valeur approchée de $\sqrt{100{,}04}$.`, type: "numeric", answer: { type: "numeric", value: 10.002 }, difficulty: 4 },
    { title: r`Ordre de l'erreur d'une approximation affine`, prompt: r`Soit $f(x)=x^3$. L'approximation affine en $a=1$ donne $f(1+h) \approx 1+3h$. Pour $h=0{,}01$, l'erreur $f(1+h)-(1+3h)$ vaut environ $0{,}0003$. Quand $h$ est proche de $0$, cette erreur est de l'ordre de :`, type: "qcm", options: [r`$h$`, r`$h^2$`, r`$h^3$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Approximation affine de la racine carrée en 25`, prompt: r`Soit $f(x)=\sqrt{x}$. Donner l'approximation affine de $f(25+h)$ pour $h$ proche de $0$, sous la forme d'une expression en $h$.`, type: "expression", answer: { type: "expression", expected: "5+h/10", variable: "h" }, difficulty: 5 },
    { title: r`Vraies affirmations sur l'approximation affine`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $h$ proche de $0$, $f(a+h) \approx f(a)+h\,f'(a)$.`, r`La tangente en $A(a\,;\,f(a))$ a pour équation $y=f(a)+f'(a)(x-a)$ ; en remplaçant $x$ par $a+h$, on retrouve l'approximation affine.`, r`Pour toute fonction $f$ dérivable en $a$ et tout réel $h$, l'égalité $f(a+h)=f(a)+h\,f'(a)$ est exacte.`, r`Si $f$ est une fonction affine, $f(x)=mx+p$, alors l'approximation affine $f(a+h) \approx f(a)+h\,f'(a)$ est en fait une égalité exacte pour tout $h$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Erreur de l'approximation affine de x²`, prompt: r`Soit $f(x)=x^2$. L'approximation affine de $f$ en $a=5$ donne $f(5+h) \approx 25+10h$. Déterminer le réel $h>0$ tel que l'erreur $f(5+h)-(25+10h)$ soit égale à $0{,}04$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 6 },
  ],
  "1re-derivation-p2-s3": [
    { title: r`Ce que « tangente » ne signifie pas`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Une tangente à une courbe peut traverser cette courbe au point de contact.`, r`Une tangente à une courbe reste toujours du même côté de cette courbe.`, r`Une tangente à une courbe ne peut avoir qu'un seul point commun avec cette courbe.`, r`Toute droite qui coupe une courbe en un point est tangente à cette courbe en ce point.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Position de x³ par rapport à sa tangente en 0`, prompt: r`Vrai ou faux : la droite $y=0$ est tangente à la courbe de $f(x)=x^3$ en $0$, et la courbe reste du même côté de cette droite. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordonnée de x³ en -0,5`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe de $f$ en $0$, d'équation $y=0$. Calculer l'ordonnée du point de la courbe d'abscisse $-0{,}5$.`, type: "numeric", answer: { type: "numeric", value: -0.125 }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de la tangente en A`, prompt: r`Soit $f$ une fonction dérivable en $a$. L'ordonnée à l'origine de la tangente à la courbe de $f$ au point $A(a\,;\,f(a))$ vaut :`, type: "qcm", options: [r`$f(a)$`, r`$f'(a)$`, r`$a\,f'(a)-f(a)$`, r`$f(a)-a\,f'(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de la tangente à x² en 3`, prompt: r`Soit $f(x)=x^2$. Quelle est l'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $3$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente à x³ en 2`, prompt: r`Soit $f(x)=x^3$. La tangente à la courbe de $f$ au point $A(2\,;\,8)$ a pour équation $y=12x+p$. Que vaut $p$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 2 },
    { title: r`Droite sécante et non tangente à une parabole`, prompt: r`Laquelle de ces droites coupe la courbe de $f(x)=x^2$ en deux points distincts sans être tangente à cette courbe ?`, type: "qcm", options: [r`$y=2x-1$`, r`$y=x+1$`, r`$y=-1$`, r`$y=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Tangente en un point et sécante ailleurs`, prompt: r`Vrai ou faux : une droite peut être tangente à la courbe d'une fonction $f$ en un point $A$ et couper cette même courbe en un autre point. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Propriétés de la tangente à une parabole`, prompt: r`Soit $f(x)=x^2$ et $T$ la tangente à la courbe de $f$ en $A(a\,;\,a^2)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$T$ a pour équation $y=2ax-a^2$.`, r`$T$ coupe la parabole en un seul point, $A$.`, r`Pour tout réel $x$, on a $x^2-(2ax-a^2)=(x-a)^2\ge 0$ : la parabole est au-dessus de $T$.`, r`$T$ traverse la parabole en $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Second point d'intersection de la tangente à x³ en 1`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe de $f$ en $A(1\,;\,1)$, d'équation $y=3x-2$. $T$ coupe la courbe de $f$ en un autre point que $A$. Quelle est l'abscisse de ce point ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`La droite y = 1 est-elle tangente à x³ en (1;1) ?`, prompt: r`La droite $y=1$ coupe la courbe de $f(x)=x^3$ en un seul point, $B(1\,;\,1)$. Que peut-on affirmer ?`, type: "qcm", options: [r`La droite $y=1$ est tangente en $B$, car elle n'a qu'un seul point commun avec la courbe.`, r`La droite $y=1$ n'est pas tangente en $B$, car une tangente doit couper la courbe en deux points.`, r`La droite $y=1$ n'est pas tangente en $B$, car le coefficient directeur de la tangente en $B$ est $f'(1)=3$ et non $0$.`, r`La droite $y=1$ est la tangente en $B$, car elle reste du même côté de la courbe.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Tangente à x³ dont l'ordonnée à l'origine vaut -16`, prompt: r`Soit $f(x)=x^3$ et $a>0$. La tangente à la courbe de $f$ au point $A(a\,;\,a^3)$ coupe l'axe des ordonnées au point d'ordonnée $-16$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Ordonnée à l'origine de la tangente à x² en a`, prompt: r`Soit $f(x)=x^2$. Donner l'ordonnée à l'origine de la tangente à la courbe de $f$ au point $A(a\,;\,a^2)$, sous la forme d'une expression en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-a^2", variable: "a" }, difficulty: 4 },
    { title: r`Intersections de la tangente à x³ en 1`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe de $f$ en $A(1\,;\,1)$, d'équation $y=3x-2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$T$ est tangente à la courbe en $A$.`, r`$T$ coupe la courbe en un autre point, d'abscisse $-2$.`, r`$T$ reste du même côté de la courbe.`, r`L'équation $x^3=3x-2$ équivaut à $(x-1)^2(x+2)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine de la tangente à 1/x en 2`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. Quelle est l'ordonnée à l'origine de la tangente à la courbe de $f$ au point $A(2\,;\,\frac12)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Position de x⁴ par rapport à sa tangente en 1`, prompt: r`Soit $f(x)=x^4$ et $T$ la tangente à la courbe de $f$ en $A(1\,;\,1)$. Que peut-on affirmer ?`, type: "qcm", options: [r`$T$ a pour équation $y=4x-4$.`, r`$T$ traverse la courbe en $A$.`, r`$T$ recoupe la courbe au point d'abscisse $-3$.`, r`La courbe reste au-dessus de $T$ pour tout réel $x$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Seule tangente à x³ qui traverse en son point de contact`, prompt: r`Vrai ou faux : la tangente à la courbe de $f(x)=x^3$ en $0$ est la seule tangente à cette courbe qui traverse la courbe en son point de contact. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Tangente à x³ recoupant la courbe en x = 6`, prompt: r`Soit $f(x)=x^3$ et $a\ne 0$. La tangente à la courbe de $f$ au point $A(a\,;\,a^3)$ recoupe la courbe au point d'abscisse $6$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Tangentes, sécantes et positions relatives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La droite $y=2x+3$ coupe la parabole d'équation $y=x^2$ en deux points distincts et n'est pas tangente à cette parabole.`, r`La tangente à la parabole d'équation $y=x^2$ parallèle à la droite $y=2x+3$ est la droite $y=2x-1$.`, r`La tangente à la courbe de $f(x)=x^3$ en $A(-1\,;\,-1)$ ne coupe la courbe en aucun autre point.`, r`La tangente à la courbe de $f(x)=x^3$ en $A(1\,;\,1)$ coupe la courbe en un autre point que $A$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Ordonnée à l'origine de la tangente à la racine carrée`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $]0\,;\,+\infty[$ et $a>0$. La tangente à la courbe de $f$ en $A(a\,;\,\sqrt{a})$ coupe l'axe des ordonnées au point d'ordonnée $3$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
  ],
  "1re-derivation-derivabilite-s0": [
    { title: r`Définition du taux de variation`, prompt: r`Soit $f$ une fonction définie sur un intervalle contenant $a$, et $h$ un réel non nul tel que $a+h$ appartienne à cet intervalle. Le taux de variation de $f$ entre $a$ et $a+h$ est le quotient :`, type: "qcm", options: [r`$\dfrac{f(a+h)+f(a)}{h}$`, r`$\dfrac{f(a+h)-f(a)}{h}$`, r`$\dfrac{f(a+h)-f(a)}{a+h}$`, r`$\dfrac{f(h)-f(a)}{h}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Taux de variation de la valeur absolue pour h négatif`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. Calculer le taux de variation de $f$ entre $0$ et $-0{,}04$, c'est-à-dire le nombre $\dfrac{f(-0{,}04)-f(0)}{-0{,}04}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Écrire une valeur absolue sans barres`, prompt: r`Pour tout réel $x \le 0$, l'expression $\lvert x \rvert$ est égale à une expression simple en fonction de $x$. Quelle est cette expression ?`, type: "short", answer: { type: "short", accepted: ["-x"] }, difficulty: 1 },
    { title: r`Signification de « dérivable en a »`, prompt: r`Soit $f$ une fonction définie sur un intervalle ouvert contenant $a$. Dire que $f$ est dérivable en $a$ signifie que, lorsque $h$ tend vers $0$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ :`, type: "qcm", options: [r`tend vers un même nombre réel quand $h$ tend vers $0$`, r`tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives`, r`reste constant pour tout $h \neq 0$`, r`tend vers $f(a)$ quand $h$ tend vers $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Lecture géométrique du taux de variation`, prompt: r`Soit $f$ une fonction définie sur un intervalle contenant $a$ et $h \neq 0$. Le taux de variation $\dfrac{f(a+h)-f(a)}{h}$ est le coefficient directeur de la droite qui passe par les points de coordonnées :`, type: "qcm", options: [r`$(a\,;\,f(a+h))$ et $(a+h\,;\,f(a))$`, r`$(0\,;\,f(a))$ et $(h\,;\,f(a+h))$`, r`$(a\,;\,f(a))$ et $(a+h\,;\,f(a+h))$`, r`$(a\,;\,f(a))$ et $(h\,;\,f(a+h))$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Affirmations sur le nombre dérivé`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est dérivable en $a$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ tend vers un même nombre réel quand $h$ tend vers $0$.`, r`Ce nombre réel est noté $f'(a)$ et s'appelle le nombre dérivé de $f$ en $a$.`, r`Si le quotient vaut $1$ pour $h>0$ et $-1$ pour $h<0$, alors $f$ est dérivable en $a$.`, r`Si $f$ n'est pas dérivable en $a$, le quotient tend vers $+\infty$ quand $h$ tend vers $0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Taux de variation d'un carré entre 3 et 3+h`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Pour $h \neq 0$, exprimer le taux de variation de $f$ entre $3$ et $3+h$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "h+6", variable: "h" }, difficulty: 2 },
    { title: r`Somme de deux taux de variation opposés`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. On calcule le taux de variation de $f$ entre $0$ et $0{,}001$, puis le taux de variation de $f$ entre $0$ et $-0{,}001$. Quelle est la somme de ces deux nombres ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Premières propriétés de la valeur absolue en 0`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f(0)=0$.`, r`Pour tout $h \neq 0$, $\dfrac{f(0+h)-f(0)}{h}=\dfrac{\lvert h \rvert}{h}$.`, r`Pour $h<0$, ce quotient vaut $-1$.`, r`Quand $h$ tend vers $0$, ce quotient tend vers $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taux de variation de la valeur absolue entre -2 et 3`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. Calculer le taux de variation de $f$ entre $-2$ et $3$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Que vaut le nombre dérivé de la valeur absolue en 0 ?`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. Que peut-on dire de $f'(0)$ ?`, type: "qcm", options: [r`$f'(0)=0$, car $f(0)=0$`, r`$f'(0)=1$`, r`$f'(0)=-1$`, r`$f'(0)$ n'existe pas`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Taux de variation d'un carré entre -1 et -1+h`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Pour $h \neq 0$, exprimer le taux de variation de $f$ entre $-1$ et $-1+h$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "h-2", variable: "h" }, difficulty: 3 },
    { title: r`Compter les affirmations vraies sur la valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. On considère les quatre affirmations suivantes :
(1) $f$ est dérivable en $0$.
(2) Pour tout $h \neq 0$, le taux de variation de $f$ entre $0$ et $0+h$ vaut $1$ si $h>0$ et $-1$ si $h<0$.
(3) Le quotient $\dfrac{f(0+h)-f(0)}{h}$ tend vers $0$ quand $h$ tend vers $0$.
(4) $f(0)=0$.
Combien de ces affirmations sont vraies ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Dérivabilité : quatre affirmations à trier`, prompt: r`Soit $f$ une fonction définie sur un intervalle ouvert contenant $a$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est dérivable en $a$, alors $\dfrac{f(a+h)-f(a)}{h}$ tend vers $f'(a)$ quand $h$ tend vers $0$.`, r`Si le quotient tend vers $2$ pour $h>0$ et vers $-2$ pour $h<0$, alors $f$ est dérivable en $a$.`, r`Pour $f(x)=\lvert x \rvert$, le quotient $\dfrac{f(0+h)-f(0)}{h}$ est constant sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.`, r`Pour $f(x)=\lvert x \rvert$, on peut écrire $f'(0)=0$ car $f(0)=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre dérivé en 0 d'un polynôme de degré trois`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-2x^2+2x+5$. En calculant le taux de variation de $f$ entre $0$ et $0+h$ pour $h \neq 0$, montrer que $f$ est dérivable en $0$ et donner $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Interpréter un tableau de valeurs du taux de variation`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. On a calculé le quotient $T(h)=\dfrac{f(0+h)-f(0)}{h}$ pour quelques valeurs de $h$ :
pour $h=0{,}2$, $T(h)=1$ ; pour $h=0{,}001$, $T(h)=1$ ; pour $h=-0{,}2$, $T(h)=-1$ ; pour $h=-0{,}001$, $T(h)=-1$.
Que peut-on en conclure ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0)=1$, puisque le quotient vaut $1$ pour $h>0$.`, r`$f$ est dérivable en $0$ et $f'(0)=0$, car les valeurs du quotient se rapprochent de $0$.`, r`$f$ n'est pas dérivable en $0$, car le quotient ne tend pas vers un même nombre réel.`, r`$f$ n'est pas dérivable en $0$, car le quotient n'est pas défini pour $h=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Taux de variation de la valeur absolue entre -3 et b`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$ et $b$ un réel strictement positif. Exprimer le taux de variation de $f$ entre $-3$ et $b$ en fonction de $b$, sous la forme d'un quotient.`, type: "expression", answer: { type: "expression", expected: "(b-3)/(b+3)", variable: "b" }, difficulty: 5 },
    { title: r`Coefficient directeur d'une corde entre deux points`, prompt: r`Soit $f(x)=\lvert x \rvert$ et $h$ un réel strictement positif. On considère les points $A(-h\,;\,f(-h))$ et $B(3h\,;\,f(3h))$ dans un repère du plan. Montrer que le coefficient directeur de la droite $(AB)$ est un nombre indépendant de $h$ et donner sa valeur.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Étude complète de x au carré plus valeur absolue en 0`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+\lvert x \rvert$. Pour $h \neq 0$, on pose $T(h)=\dfrac{f(0+h)-f(0)}{h}$.
1. Justifier que $f(0)=0$.
2. Pour $h>0$, exprimer $T(h)$ en fonction de $h$.
3. Pour $h<0$, exprimer $T(h)$ en fonction de $h$.
4. La fonction $f$ est-elle dérivable en $0$ ? Justifier.
5. Calculer $T(0{,}1)\times T(-0{,}1)$.`, type: "numeric", answer: { type: "numeric", value: -1.21 }, difficulty: 6 },
    { title: r`Choisir la rédaction correcte de la non-dérivabilité`, prompt: r`Quatre élèves doivent justifier que la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$ n'est pas dérivable en $0$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`Pour $h \neq 0$, $\dfrac{f(0+h)-f(0)}{h}=\dfrac{\lvert h \rvert}{h}$. Ce quotient vaut $1$ si $h>0$ et $-1$ si $h<0$ ; il ne tend donc pas vers un même nombre réel quand $h$ tend vers $0$.`, r`Pour $h \neq 0$, $\dfrac{f(0+h)-f(0)}{h}=\dfrac{\lvert h \rvert}{h}$, et comme $\lvert h \rvert$ tend vers $0$, le quotient tend vers $0$.`, r`Pour $h>0$, $\dfrac{f(0+h)-f(0)}{h}=1$, donc $f$ n'est pas dérivable en $0$.`, r`Comme $f(0)=0$, le nombre dérivé en $0$ vaut $0$ : $f$ est dérivable en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-derivation-derivabilite-s1": [
    { title: r`Dérivée à droite d'un tronc de parabole en 1`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,+\infty[$ par $f(x) = x^2 + 3x$. En revenant à la définition du nombre dérivé à droite, calculer $f'_d(1)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Reconnaître la définition de la dérivée à droite`, prompt: r`Soit $f$ une fonction définie sur un intervalle de la forme $[a\,;\,a+\alpha[$ avec $\alpha > 0$. Dire que $f$ est dérivable à droite en $a$ signifie que :`, type: "qcm", options: [r`$\lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h}$ est un nombre réel fini.`, r`$\lim_{h \to 0^-} \frac{f(a+h)-f(a)}{h}$ est un nombre réel fini.`, r`$\lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h} = +\infty$.`, r`$f$ est continue en $a$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée à gauche de la fonction inverse en 2`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{1}{x}$. En revenant à la définition, calculer le nombre dérivé à gauche $f'_g(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 1 },
    { title: r`Dérivée à gauche en une borne du domaine`, prompt: r`Soit $f$ la fonction définie sur $[2\,;\,+\infty[$ par $f(x) = x^2$. La fonction $f$ admet-elle une dérivée à gauche en $2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivée à droite d'une fraction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = \dfrac{x}{x+1}$. Soit $a \ge 0$. En revenant à la définition, exprimer la dérivée à droite $f'_d(a)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1/(a+1)^2", variable: "a" }, difficulty: 2 },
    { title: r`Le théorème de dérivabilité en un point`, prompt: r`Soit $f$ une fonction définie sur un intervalle ouvert contenant un réel $a$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable en $a$, alors $f'_g(a) = f'_d(a)$.`, r`Si $f'_g(a)$ et $f'_d(a)$ existent, sont finies et différentes, alors $f$ n'est pas dérivable en $a$.`, r`Si $f'_g(a) = f'_d(a)$, alors $f$ est dérivable en $a$.`, r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Raccordement de deux morceaux en 0`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$ si $x \le 0$ et $f(x) = 2x$ si $x > 0$. Que peut-on dire de $f$ en $0$ ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0) = 0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 2$.`, r`$f$ n'est pas dérivable en $0$ car $f'_g(0) \neq f'_d(0)$.`, r`$f$ n'est pas dérivable en $0$ car $f$ n'est pas continue en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des nombres dérivés latéraux en 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + 2x$ si $x \le 1$ et $f(x) = 4x - 1$ si $x > 1$. Calculer $S = f'_g(1) + f'_d(1)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Limite infinie du quotient à droite en 0`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = x + \sqrt{x}$. Que peut-on dire de $f$ en $0$ ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0) = 1$.`, r`$f$ est dérivable en $0$ et $f'(0) = 0$.`, r`$f$ n'est pas dérivable en $0$, car le quotient $\frac{f(0+h)-f(0)}{h}$ tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives.`, r`$f$ n'est pas dérivable en $0$, car le quotient $\frac{f(0+h)-f(0)}{h}$ tend vers $-\infty$ quand $h$ tend vers $0$ par valeurs positives.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Déterminer un paramètre pour rendre $f$ dérivable en 3`, prompt: r`Soit $a$ et $b$ deux réels. On définit $f$ sur $\mathbb{R}$ par $f(x) = x^2 - 2x + 5$ si $x \le 3$ et $f(x) = a x + b$ si $x > 3$. Déterminer la valeur de $b$ pour que $f$ soit dérivable en $3$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Dérivabilité en 0 : tri de quatre fonctions`, prompt: r`Parmi les fonctions suivantes, définies sur $\mathbb{R}$, lesquelles sont dérivables en $0$ ?`, type: "multi", options: [r`$f(x) = \sqrt{x^2 + 1}$`, r`$g(x) = \lvert x \rvert + x^2$`, r`$h(x) = \dfrac{x}{1 + \lvert x \rvert}$`, r`$k(x) = (x + 1)\lvert x \rvert$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme des ordonnées à l'origine de deux demi-tangentes`, prompt: r`Soit $f$ une fonction définie et continue sur $\mathbb{R}$, dérivable sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$, telle que $f(1) = 2$, $f'_g(1) = -3$ et $f'_d(1) = 1$. La courbe de $f$ admet deux demi-tangentes au point d'abscisse $1$. Calculer la somme de leurs ordonnées à l'origine.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`La fonction $x \sin(1/x)$ en 0`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(0) = 0$ et, pour tout $x \neq 0$, $f(x) = x \sin\!\left(\dfrac{1}{x}\right)$. Que peut-on dire de $f$ en $0$ ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0) = 1$.`, r`$f$ n'est pas dérivable en $0$ car le quotient $\frac{f(0+h)-f(0)}{h}$ vaut $\sin\!\left(\frac{1}{h}\right)$ et n'a pas de limite quand $h$ tend vers $0$.`, r`$f$ n'est pas dérivable en $0$ car $f$ n'est pas continue en $0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étudier la dérivabilité en 0 de $x^2\sin(1/x)+3x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(0) = 0$ et, pour tout $x \neq 0$, $f(x) = x^2 \sin\!\left(\dfrac{1}{x}\right) + 3x$. Montrer que $f$ est dérivable en $0$, puis donner la valeur de $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Dérivée en 0 de $x\lvert x-a \rvert$ selon le paramètre $a$`, prompt: r`Soit $a$ un réel non nul. On définit $f_a$ sur $\mathbb{R}$ par $f_a(x) = x\lvert x - a \rvert$. Montrer que $f_a$ est dérivable en $0$, puis exprimer $f_a'(0)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "abs(a)", variable: "a" }, difficulty: 4 },
    { title: r`Compter les points de non-dérivabilité d'une somme de valeurs absolues`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \bigl\lvert \lvert x \rvert - 1 \bigr\rvert + \bigl\lvert \lvert x \rvert - 2 \bigr\rvert$. En combien de points de $\mathbb{R}$ la fonction $f$ n'est-elle pas dérivable ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`La fonction $x^2$ sur les rationnels et $0$ sur les irrationnels`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$ si $x$ est rationnel et $f(x) = 0$ si $x$ est irrationnel. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est continue en $0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 0$.`, r`$f$ est dérivable en $1$.`, r`$f$ est continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Quel couple $(a\,;\,b)$ rend $f$ dérivable en 0 ?`, prompt: r`Soit $a$ et $b$ deux réels. On définit $f$ sur $\mathbb{R}$ par $f(x) = x^2 + x$ si $x \le 0$ et $f(x) = a x^2 + b x$ si $x > 0$. Parmi les couples suivants, lequel rend $f$ dérivable en $0$ ?`, type: "qcm", options: [r`$(a\,;\,b) = (1\,;\,0)$`, r`$(a\,;\,b) = (2\,;\,-1)$`, r`$(a\,;\,b) = (0\,;\,0)$`, r`$(a\,;\,b) = (5\,;\,1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse : valeur de $m$ rendant $f_m$ dérivable en 1`, prompt: r`Pour tout réel $m$, on définit $f_m$ sur $\mathbb{R}$ par $f_m(x) = 2x^2 + m x - 1$ si $x \le 1$ et $f_m(x) = m x^2 + x$ si $x > 1$.
1. Montrer que $f_m$ est continue en $1$ pour tout réel $m$.
2. Calculer les nombres dérivés à gauche et à droite de $f_m$ en $1$, notés $f'_{m,g}(1)$ et $f'_{m,d}(1)$, en fonction de $m$.
3. Déterminer la valeur de $m$ pour laquelle $f_m$ est dérivable en $1$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Synthèse : fonction polynôme et racine carrée en 0`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + 2x + 1$ si $x \le 0$ et $f(x) = 1 + \sqrt{x}$ si $x > 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est continue en $0$.`, r`$f'_g(0) = 2$.`, r`Pour $h > 0$, le quotient $\frac{f(h)-f(0)}{h}$ vaut $\frac{1}{\sqrt{h}}$ et tend vers $+\infty$, donc $f$ n'est pas dérivable en $0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-derivation-derivabilite-s2": [
    { title: r`Nature du taux de variation`, prompt: r`Soit $f$ une fonction définie sur un intervalle contenant $a$ et $a+h$, avec $h \neq 0$. On note $A(a\,;\,f(a))$ et $M(a+h\,;\,f(a+h))$ les points correspondants de la courbe de $f$. Le taux de variation $\dfrac{f(a+h)-f(a)}{h}$ est égal à :`, type: "qcm", options: [r`l'ordonnée à l'origine de la droite $(AM)$`, r`le coefficient directeur de la droite $(AM)$`, r`la longueur du segment $[AM]$`, r`l'abscisse du point $M$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Taux de variation de la fonction carré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. On prend $a=1$ et $h=0{,}5$. Calculer le taux de variation $\dfrac{f(a+h)-f(a)}{h}$. Ce nombre est le coefficient directeur de la droite joignant $A(1\,;\,f(1))$ à $M(1{,}5\,;\,f(1{,}5))$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Nommer le point singulier de la valeur absolue`, prompt: r`La courbe de la fonction valeur absolue $x \mapsto \lvert x \rvert$ est formée de deux demi-droites qui forment un angle en $O(0\,;\,0)$. Comment appelle-t-on un point de la courbe où les deux demi-tangentes sont distinctes, comme le point $O$ ici ?`, type: "short", answer: { type: "short", accepted: ["point anguleux", "un point anguleux"] }, difficulty: 1 },
    { title: r`Équation de la tangente en A(1;1)`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. La tangente à la courbe de $f$ au point $A(1\,;\,1)$ a pour équation $y=f'(a)(x-a)+f(a)$ avec $a=1$. Donner l'expression développée et réduite de $mx+p$, où $y=mx+p$ est l'équation de cette tangente.`, type: "expression", answer: { type: "expression", expected: "2*x-1" }, difficulty: 1 },
    { title: r`Produit des coefficients directeurs pour $2\lvert x \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=2\lvert x \rvert$. Pour $x \ge 0$, $f(x)=2x$ ; pour $x \le 0$, $f(x)=-2x$. La courbe admet en $O$ deux demi-tangentes, portées par ces deux demi-droites. Calculer le produit du coefficient directeur de la demi-tangente de droite ($x \ge 0$) par celui de la demi-tangente de gauche ($x \le 0$).`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`La valeur absolue en zéro : ce qui est vrai`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est continue en $0$.`, r`$f$ est dérivable en $0$.`, r`$f'_g(0)=-1$ et $f'_d(0)=1$.`, r`La courbe de $f$ admet en $O$ une tangente d'équation $y=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Tangente horizontale à une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-4x+3$. Donner l'expression développée et réduite de $mx+p$, où $y=mx+p$ est l'équation de la tangente à la courbe de $f$ au point d'abscisse $2$.`, type: "expression", answer: { type: "expression", expected: "-1" }, difficulty: 2 },
    { title: r`Continuité sans dérivabilité`, prompt: r`Vrai ou faux : toute fonction $f$ continue en un réel $a$ est dérivable en $a$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Racine carrée en zéro : dérivabilité et demi-tangente`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}$. Pour $h>0$, le taux de variation de $f$ en $0$ vaut $\dfrac{\sqrt{h}-0}{h}=\dfrac{1}{\sqrt{h}}$. Que peut-on conclure ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0)=0$.`, r`$f$ n'est pas continue en $0$.`, r`$f$ n'est pas dérivable en $0$, mais sa courbe admet une demi-tangente verticale en $O$.`, r`$f$ est dérivable en $0$ et $f'(0)=+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Taux de variation de la racine carrée égal à 25`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}$. Pour $h>0$, le taux de variation de $f$ entre $0$ et $h$ vaut $\dfrac{f(h)-f(0)}{h}=\dfrac{1}{\sqrt{h}}$. Déterminer la valeur exacte de $h$ pour laquelle ce taux de variation est égal à $25$.`, type: "numeric", answer: { type: "numeric", value: 0.0016, tolerance: 0.000001 }, difficulty: 3 },
    { title: r`Point anguleux défini par deux demi-tangentes`, prompt: r`La courbe d'une fonction $f$ définie sur $\mathbb{R}$ présente en $A(-1\,;\,3)$ un point anguleux. La demi-tangente à gauche a pour équation $y=2x+5$ et la demi-tangente à droite a pour équation $y=-x+2$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f'_g(-1)=2$ et $f'_d(-1)=-1$.`, r`$f$ est dérivable en $-1$ et $f'(-1)=2$.`, r`$f$ est dérivable en $-1$ et $f'(-1)=-1$.`, r`Les deux demi-tangentes sont perpendiculaires.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point anguleux de la fonction $x \mapsto \lvert x^2-1 \rvert$ en 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x^2-1 \rvert$.
Pour $x$ dans l'intervalle $]0\,;\,2[$ : si $x<1$, alors $x^2-1<0$ et $f(x)=1-x^2$ ; si $x>1$, alors $x^2-1>0$ et $f(x)=x^2-1$.
Calculer $f'_g(1)$ et $f'_d(1)$, puis donner le produit $f'_g(1) \times f'_d(1)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Dérivabilité, continuité et tangente : vraies affirmations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`La fonction racine carrée n'est pas dérivable en $0$ car le taux de variation en $0$ tend vers $+\infty$.`, r`La courbe de la fonction valeur absolue admet une tangente en $O$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Quand les demi-tangentes sont-elles perpendiculaires ?`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert+ax$. En $O$, la courbe de $f$ présente un point anguleux et ses deux demi-tangentes ont pour coefficients directeurs $a+1$ et $a-1$. Pour quelle valeur de $a$ ces deux demi-tangentes sont-elles perpendiculaires ?`, type: "qcm", options: [r`$a=1$`, r`$a=-1$`, r`$a=\dfrac{1}{2}$`, r`$a=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Raccordement dérivable de deux morceaux`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x \le 2$ et $f(x)=ax+b$ si $x>2$, où $a$ et $b$ sont deux réels. Déterminer $a$ et $b$ pour que $f$ soit dérivable en $2$. Donner alors l'expression développée et réduite de $mx+p$, où $y=mx+p$ est l'équation de la demi-tangente à droite en $A(2\,;\,f(2))$.`, type: "expression", answer: { type: "expression", expected: "4*x-4" }, difficulty: 4 },
    { title: r`Dérivabilité en zéro par la quantité conjuguée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(0)=0$ et, pour $x \neq 0$, $f(x)=\dfrac{\sqrt{x^2+1}-1}{x}$. Montrer que $f$ est dérivable en $0$, puis donner la valeur de $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Paramètre $m$ et dérivabilité en $0$ de $x \mapsto \lvert x \rvert(x+m)$`, prompt: r`Pour tout réel $m$, on considère la fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x)=\lvert x \rvert(x+m)$. Pour quelle valeur de $m$ la fonction $f_m$ est-elle dérivable en $0$ ?`, type: "qcm", options: [r`$m=0$`, r`$m=1$`, r`$m=-1$`, r`Aucune valeur de $m$ ne convient.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Fonctions dérivables en zéro : tri parmi quatre`, prompt: r`Parmi les fonctions suivantes, définies sur $\mathbb{R}$, lesquelles sont dérivables en $0$ ?`, type: "multi", options: [r`$x \mapsto \lvert x \rvert$`, r`$x \mapsto x\lvert x \rvert$`, r`$x \mapsto \lvert x \rvert^3$`, r`$x \mapsto \sqrt{\lvert x \rvert}$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Synthèse : étude de $f(x)=\lvert x-1 \rvert+x^2$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x-1 \rvert+x^2$, et $\mathcal{C}$ sa courbe dans un repère.
1. Exprimer $f(x)$ sans valeur absolue selon que $x \le 1$ ou $x \ge 1$.
2. Montrer que $f$ est continue en $1$, puis calculer $f'_g(1)$ et $f'_d(1)$. La fonction $f$ est-elle dérivable en $1$ ?
3. En déduire que $\mathcal{C}$ présente un point anguleux en $A(1\,;\,1)$ et donner l'équation de chacune des deux demi-tangentes en $A$.
4. Donner l'expression développée et réduite de $mx+p$, où $y=mx+p$ est l'équation de la demi-tangente à droite en $A$.`, type: "expression", answer: { type: "expression", expected: "3*x-2" }, difficulty: 6 },
    { title: r`Synthèse : la courbe de $f(x)=\lvert x \rvert+x^2$ en $O$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x \rvert+x^2$, et $\mathcal{C}$ sa courbe dans un repère.
1. Exprimer $f(x)$ sans valeur absolue selon le signe de $x$.
2. Calculer $f'_g(0)$ et $f'_d(0)$. Que peut-on en déduire pour $\mathcal{C}$ en $O$ ?
3. Donner les équations des deux demi-tangentes en $O$ et vérifier qu'elles sont perpendiculaires.
4. La courbe $\mathcal{C}$ admet-elle une tangente en $O$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "1re-derivation-derivabilite-s3": [
    { title: r`Nombre dérivé à droite de la valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x - 3 \rvert$. Le nombre dérivé à droite $f'_d(3)$ vaut :`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé à gauche de $\lvert 2x - 6 \rvert$ en $3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert 2x - 6 \rvert$. Calculer le nombre dérivé à gauche $f'_g(3)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Dérivabilité de la valeur absolue en $0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x \rvert$. La fonction $f$ est-elle dérivable en $0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Valeur absolue neutralisée par un facteur`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x\lvert x + 1 \rvert$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Étude de $\lvert x^2 - 4 \rvert$ en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 4 \rvert$. Que peut-on dire de $f$ en $2$ ?`, type: "qcm", options: [r`$f$ est dérivable en $2$ et $f'(2) = 0$.`, r`$f$ est dérivable en $2$ et $f'(2) = 4$.`, r`$f$ n'est pas dérivable en $2$ : sa courbe présente un point anguleux en $(2\,;\,0)$.`, r`$f$ n'est pas continue en $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivabilité en $0$ de $\lvert x^2 - 2x - 3 \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 2x - 3 \rvert$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation d'une demi-tangente à droite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 3x + 2 \rvert$. Donner l'équation réduite de la demi-tangente à droite à la courbe de $f$ au point d'abscisse $1$.`, type: "expression", answer: { type: "expression", expected: "x-1", variable: "x" }, difficulty: 2 },
    { title: r`Continuité et dérivabilité en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x - 2 \rvert$. Vrai ou faux : « $f$ est continue en $2$ mais n'est pas dérivable en $2$. » Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Étude de $\lvert x + 1 \rvert + \lvert x - 1 \rvert$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x + 1 \rvert + \lvert x - 1 \rvert$. Que peut-on dire de $f$ en $1$ ?`, type: "qcm", options: [r`$f$ n'est pas dérivable en $1$ : sa courbe présente un point anguleux en $(1\,;\,2)$.`, r`$f$ est dérivable en $1$ et $f'(1) = 2$.`, r`$f$ est dérivable en $1$ et $f'(1) = 0$.`, r`$f$ n'est pas dérivable en $1$ : sa courbe présente une demi-tangente verticale en $(1\,;\,2)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Quatre fonctions à tester en $0$`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables en $0$ ?`, type: "multi", options: [r`$f_1(x) = x\lvert x - 2 \rvert$`, r`$f_2(x) = \lvert x \rvert + x$`, r`$f_3(x) = x^2\lvert x \rvert$`, r`$f_4(x) = \lvert x^2 - 1 \rvert$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Points de non-dérivabilité de $\lvert x^2 - x \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - x \rvert$. Combien de réels $a$ existe-t-il tels que $f$ ne soit pas dérivable en $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Un paramètre ne supprime pas un point anguleux`, prompt: r`Soit $m$ un réel et $g_m$ la fonction définie sur $\mathbb{R}$ par $g_m(x) = \lvert x^2 - 1 \rvert + m x$. Existe-t-il un réel $m$ tel que $g_m$ soit dérivable en $1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite d'un quotient avec racine carrée`, prompt: r`Soit $f$ la fonction définie sur $]-\infty\,;\,3]$ par $f(x) = \sqrt{3 - x}$. La limite, quand $h$ tend vers $0$ par valeurs strictement négatives, du quotient $\dfrac{f(3+h) - f(3)}{h}$ est :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-1$`, r`$-\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Étude de $\bigl\lvert \lvert x \rvert - 1 \bigr\rvert$ en quatre points`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \bigl\lvert \lvert x \rvert - 1 \bigr\rvert$. En quels points parmi les suivants $f$ n'est-elle pas dérivable ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée d'une somme de deux valeurs absolues`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 3x \rvert + \lvert x^2 - 4 \rvert$. Donner l'expression de $f'(x)$ pour $x \in ]0\,;\,1[$.`, type: "expression", answer: { type: "expression", expected: "-4*x+3", variable: "x" }, difficulty: 4 },
    { title: r`Nombre dérivé à droite d'un quotient avec valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{\lvert x - 1 \rvert}{x^2 + 1}$. Calculer le nombre dérivé à droite $f'_d(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Somme des nombres dérivés à droite de $\lvert x^3 - 3x \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^3 - 3x \rvert$. La fonction $f$ n'est pas dérivable en exactement trois réels. Calculer la somme de ses nombres dérivés à droite en ces trois réels.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Étude de $x\sqrt{\lvert x \rvert}$ en $0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x\sqrt{\lvert x \rvert}$. Que peut-on dire de $f$ en $0$ ?`, type: "qcm", options: [r`$f$ n'est pas dérivable en $0$ : sa courbe admet une demi-tangente verticale en l'origine.`, r`$f$ est dérivable en $0$ et $f'(0) = 0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 1$.`, r`$f$ n'est pas dérivable en $0$ : sa courbe présente un point anguleux en l'origine.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur $\lvert x^2 - 4x + 3 \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 4x + 3 \rvert$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est dérivable en $0$ et $f'(0) = 4$.`, r`$f$ est dérivable en $2$ et $f'(2) = 0$.`, r`$f$ n'est pas dérivable en $1$ et $f'_d(1) = 2$.`, r`$f$ est dérivable en $3$ et $f'(3) = 2$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
    { title: r`Synthèse sur $\lvert x^2 - 2x \rvert$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x^2 - 2x \rvert$.
1. Montrer que $f(x) = \lvert x \rvert\,\lvert x - 2 \rvert$ pour tout réel $x$.
2. Étudier la dérivabilité de $f$ en $0$ et en $2$.
3. Justifier que $f$ est dérivable en $1$ et en $3$, puis calculer $f'(1)$ et $f'(3)$.
4. Calculer $S = f'(1) + f'(3) + f'_d(0) + f'_g(2)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-derivation-p3-s0": [
    { title: r`Définition de la fonction dérivée`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. La fonction dérivée $f'$ de $f$ est :`, type: "qcm", options: [r`la fonction qui, à tout $x$ de $I$, associe le nombre dérivé $f'(x)$.`, r`la fonction qui, à tout $x$ de $I$, associe $f(x)$.`, r`un nombre constant indépendant de $x$.`, r`la fonction qui, à tout $x$ de $I$, associe le quotient $\frac{f(x+h)-f(x)}{h}$ pour tout $h \neq 0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de la fonction dérivée en un point`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$, et $f'$ sa fonction dérivée. Calculer $f'(-3)$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 1 },
    { title: r`Expression de la fonction dérivée d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 5x^2 - 7x$. Donner l'expression de la fonction dérivée $f'$.`, type: "expression", answer: { type: "expression", expected: "10*x-7", variable: "x" }, difficulty: 1 },
    { title: r`Domaine de définition de la fonction dérivée`, prompt: r`Vrai ou faux : si $f$ est dérivable sur un intervalle $I$, alors sa fonction dérivée $f'$ est définie sur tout l'intervalle $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Notations et statut de la fonction dérivée`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction dérivée de $f$ se note $f'$.`, r`En physique, on note aussi la dérivée de $f$ par $\frac{df}{dx}$.`, r`Si $f$ est dérivable sur $I$ privé d'un ensemble fini de points, sa fonction dérivée est définie sur $I$ tout entier.`, r`Pour tout réel $a$ de $I$, $f'(a)$ est l'image de $a$ par la fonction dérivée $f'$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Image d'un réel par la fonction dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ dont la fonction dérivée est donnée par $f'(x) = x^2 - 4$. Quelle est l'image de $3$ par $f'$ ?`, type: "qcm", options: [r`$-1$`, r`$5$`, r`$9$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme de deux nombres dérivés`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. On sait que $f'(a) = 3a^2$ pour tout réel $a$. Calculer $f'(2) + f'(-1)$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Fonction dérivée de l'inverse`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{1}{x}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-1/x^2", variable: "x" }, difficulty: 2 },
    { title: r`Intervalles de dérivabilité`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables sur l'intervalle indiqué tout entier ?`, type: "multi", options: [r`$x \mapsto \sqrt{x}$ sur $[0\,;\,+\infty[$`, r`$x \mapsto \frac{1}{x}$ sur $]0\,;\,+\infty[$`, r`$x \mapsto x^2$ sur $\mathbb{R}$`, r`$x \mapsto \lvert x \rvert$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Sens de variation de la fonction dérivée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. La fonction dérivée $f'$ de $f$ est-elle croissante ou décroissante sur $\mathbb{R}$ ? Répondre par « croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 3 },
    { title: r`Fonction dérivée de la valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x \rvert$. Quelle proposition décrit sa fonction dérivée $f'$ ?`, type: "qcm", options: [r`$f'(x) = 1$ pour tout réel $x$.`, r`$f'(x) = -1$ pour tout réel $x$.`, r`$f'(x) = 1$ si $x > 0$, $f'(x) = -1$ si $x < 0$, et $f'$ n'est pas définie en $0$.`, r`$f'(x) = x$ pour tout réel $x$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Fonction dérivée d'une fraction homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \frac{1}{x-2}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Dérivée d'un carré de binôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (2x-1)^2$. Donner l'expression de la fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "8*x-4", variable: "x" }, difficulty: 4 },
    { title: r`Dérivabilité d'une fonction définie par morceaux`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$ si $x \ge 0$ et $f(x) = -x^2$ si $x < 0$ (ainsi $f(x) = x\lvert x \rvert$). Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est dérivable en $0$.`, r`$f'(0) = 0$.`, r`Pour tout réel $x < 0$, $f'(x) = 2x$.`, r`$f'$ est définie sur $\mathbb{R}$ tout entier.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Débit de vidange d'un réservoir`, prompt: r`Le volume d'eau, en mètres cubes, contenu dans un réservoir à l'instant $t$ (en heures), pour $0 \le t \le 5$, est donné par $V(t) = 4t^3 - 30t^2 + 60t$. Calculer $V'(2)$, le nombre dérivé de $V$ en $2$.`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Paramètre pour que la courbe de $f'$ passe par un point`, prompt: r`Soit $m$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + mx + 1$. On note $f'$ sa fonction dérivée. Pour quelle valeur de $m$ la courbe de $f'$ passe-t-elle par le point $A(2\,;\,3)$ ?`, type: "qcm", options: [r`$m = -7$`, r`$m = 1$`, r`$m = 5$`, r`$m = -1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Dérivabilité de la valeur absolue en zéro`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \lvert x \rvert$. Que peut-on dire du nombre dérivé de $f$ en $0$ ?`, type: "qcm", options: [r`$f$ est dérivable en $0$ et $f'(0) = 0$.`, r`$f$ est dérivable en $0$ et $f'(0) = 1$.`, r`$f$ n'est pas dérivable en $0$ car le taux d'accroissement vaut $1$ pour $h > 0$ et $-1$ pour $h < 0$.`, r`$f$ n'est pas dérivable en $0$ car $f$ n'est pas continue en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Antécédents d'une valeur par la fonction dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ dont la fonction dérivée est $f'(x) = x^2 - 2x$. Combien de réels $a$ vérifient $f'(a) = f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Expression de la dérivée d'une fraction translatée`, prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par $f(x) = \frac{1}{x-1}$. Donner l'expression de la fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-1/(x-1)^2", variable: "x" }, difficulty: 6 },
    { title: r`Dérivabilité d'un produit avec valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 \lvert x \rvert$. La fonction $f$ est-elle dérivable sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-derivation-p3-s1": [
    { title: r`Dérivée d'une puissance cinquième`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^5$. Quelle est l'expression de sa fonction dérivée $f'(x)$ ?`, type: "qcm", options: [r`$5x^4$`, r`$5x^6$`, r`$x^4$`, r`$4x^5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de $x^7$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^7$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Expression de la dérivée de $x^3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2", variable: "x" }, difficulty: 1 },
    { title: r`Dérivabilité de la racine carrée en zéro`, prompt: r`Vrai ou faux : la fonction $x \mapsto \sqrt{x}$ est dérivable en $0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Reconnaître les dérivées de référence`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes sur tout intervalle où les expressions sont définies ?`, type: "multi", options: [r`$(x^3)' = 3x^2$`, r`$(x^4)' = 4x^3$`, r`$\left(\frac{1}{x}\right)' = \frac{1}{x^2}$`, r`$(\sqrt{x})' = \frac{1}{2\sqrt{x}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée de l'inverse de $x$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{1}{x}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{1}{x^2}$`, r`$-\frac{1}{x}$`, r`$-\frac{1}{x^2}$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de la racine carrée en $16$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Calculer $f'(16)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Expression de la dérivée de la racine carrée`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/(2*sqrt(x))", variable: "x" }, difficulty: 2 },
    { title: r`Domaines de validité des formules`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $(x^5)' = 5x^4$.`, r`Pour tout réel $x$, $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$.`, r`Pour tout réel $x > 0$, $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$.`, r`Pour tout réel $x$, $(x^2)' = 2x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Signe de la dérivée de l'inverse`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \frac{1}{x}$. La fonction dérivée $f'$ est-elle positive ou négative sur $]0\,;\,+\infty[$ ? Répondre par « positive » ou « négative ».`, type: "short", answer: { type: "short", accepted: ["négative"] }, difficulty: 3 },
    { title: r`Terme principal du binôme de Newton`, prompt: r`Pour démontrer que $(x^n)' = n\,x^{n-1}$, on développe $(a+h)^n$ avec la formule du binôme :
$$(a+h)^n = a^n + n\,a^{n-1}h + \binom{n}{2}a^{n-2}h^2 + \cdots + h^n.$$
Après avoir retranché $a^n$ et divisé par $h$, quel terme ne contient plus de facteur $h$ ?`, type: "qcm", options: [r`$a^n$`, r`$n\,a^{n-1}h$`, r`$\binom{n}{2}a^{n-2}h^2$`, r`$n\,a^{n-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivées de $x^6$ en $1$ et en $-1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^6$. Calculer $f'(1) + f'(-1)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Simplifier avant de dériver`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = (\sqrt{x})^2$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1", variable: "x" }, difficulty: 4 },
    { title: r`Propriétés de la dérivée de $x^n$`, prompt: r`Soit $n$ un entier supérieur ou égal à $2$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, la dérivée de $x^n$ est $n\,x^{n-1}$.`, r`La dérivée de $x^n$ en $0$ vaut $0$ pour tout entier $n \ge 2$.`, r`Pour tout réel $x$, $(x^n)' = n\,x^{n+1}$.`, r`$(x^2)' = 2x$ est le cas $n = 2$ de la formule.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite du taux d'accroissement de la racine carrée`, prompt: r`On démontre la formule $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ en $a > 0$ : pour $h$ assez petit, le taux d'accroissement vaut $\frac{1}{\sqrt{a+h}+\sqrt{a}}$. En faisant tendre $h$ vers $0$, calculer la valeur de ce taux limite pour $a = 25$.`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 4 },
    { title: r`Pente de la tangente à la courbe de la racine carrée`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a > 0$ vaut $f'(a) = \frac{1}{2\sqrt{a}}$. Pour quelle valeur de $a$ ce coefficient directeur vaut-il $\frac{1}{10}$ ?`, type: "qcm", options: [r`$5$`, r`$25$`, r`$100$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Tangente à la courbe de $x^4$ au point d'abscisse $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4$. Quelle est une équation de la tangente à la courbe de $f$ au point d'abscisse $1$ ?`, type: "qcm", options: [r`$y = 4x + 1$`, r`$y = 4x - 1$`, r`$y = 3x + 1$`, r`$y = 4x - 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme des dérivées en $1$ de $x^n$`, prompt: r`Pour tout entier $n \ge 1$, on pose $f_n(x) = x^n$ et $u_n = f_n'(1)$. Calculer $u_1 + u_2 + u_3 + u_4 + u_5$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Dérivée de l'inverse de la racine carrée`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{1}{\sqrt{x}}$. En revenant à la limite d'un taux d'accroissement, donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-1/(2*x*sqrt(x))", variable: "x" }, difficulty: 6 },
    { title: r`Tangente à l'origine de la courbe de $x^n$`, prompt: r`Soit $n$ un entier supérieur ou égal à $2$ et $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^n$. La tangente à la courbe de $f$ au point d'abscisse $0$ est-elle horizontale ou verticale ? Répondre par « horizontale » ou « verticale ».`, type: "short", answer: { type: "short", accepted: ["horizontale"] }, difficulty: 6 },
  ],
  "1re-derivation-p3-s2": [
    { title: r`Formule de linéarité de la dérivation`, prompt: r`Soit $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, et $\lambda$, $\mu$ deux réels. Quelle égalité est vraie ?`, type: "qcm", options: [r`$(\lambda u + \mu v)' = \lambda u' + v'$`, r`$(\lambda u + \mu v)' = \lambda u' + \mu v'$`, r`$(\lambda u + \mu v)' = \lambda\mu(u' + v')$`, r`$(\lambda u + \mu v)' = \lambda u' \times \mu v'$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée d'un binôme en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 7x^3 - 2x$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Dérivée terme à terme d'un polynôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 4x^3 - 5x^2 + 2x - 9$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "12*x^2-10*x+2", variable: "x" }, difficulty: 1 },
    { title: r`Nature de la fonction dérivée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 5x^2 - 3x$. La fonction dérivée $f'$ est-elle une fonction affine ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivées de combinaisons simples`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$(3x^2)' = 6x$`, r`$(-5x)' = -5$`, r`$(2x^3)' = 6x^2$`, r`$(x^2 + 1)' = 2x + 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée d'une somme avec un inverse`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \frac{3}{x} - 2x$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$-\frac{3}{x^2} - 2x$`, r`$\frac{3}{x^2} - 2$`, r`$-\frac{3}{x^2} - 2$`, r`$-\frac{3}{x^2} + 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée d'une somme racine et inverse en $4$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = 6\sqrt{x} - \frac{5}{x}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 1.8125 }, difficulty: 2 },
    { title: r`Dérivée d'un polynôme de degré $4$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -2x^4 + 3x^2 - 7$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-8*x^3+6*x", variable: "x" }, difficulty: 2 },
    { title: r`Linéarité de la dérivation`, prompt: r`Soit $u$ et $v$ deux fonctions dérivables sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(u+v)' = u' + v'$`, r`$(3u)' = 3u'$`, r`$(u - v)' = u' - v'$`, r`$(uv)' = u'v'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sens de variation de la fonction dérivée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -x^2 + 4x - 1$. La fonction dérivée $f'$ est-elle croissante ou décroissante sur $\mathbb{R}$ ? Répondre par « croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 3 },
    { title: r`Dérivée d'un cube développé`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (x-1)^3$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$3x^2 - 6x + 3$`, r`$3x^2 - 6x$`, r`$3(x - 1)^3$`, r`$x^2 - 2x + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée en $1$ d'une somme avec inverse`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = 2x^3 - 5x + \frac{3}{x}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Dérivée d'une différence inverse et racine`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{3}{x} - 2\sqrt{x}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-3/x^2-1/sqrt(x)", variable: "x" }, difficulty: 4 },
    { title: r`Vérifier une dérivée terme à terme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 4x^2 + 5x - 6$, et $f'$ sa fonction dérivée. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x) = 3x^2 - 8x + 5$`, r`$f'(0) = 5$`, r`$f'$ est définie sur $\mathbb{R}$.`, r`$f'(1) = 3 - 8 + 5 - 6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètres d'une somme inverse et racine`, prompt: r`Soit $a$ et $b$ deux réels et $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{a}{x} + b\sqrt{x}$. On sait que $f'(4) = 0$ et $f'(1) = -7$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Dérivabilité d'une somme avec racine`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = 2x - 3\sqrt{x}$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$f$ est dérivable sur $[0\,;\,+\infty[$ et $f'(x) = 2 - \frac{3}{2\sqrt{x}}$ pour tout $x \ge 0$.`, r`$f$ est dérivable sur $]0\,;\,+\infty[$ seulement, et $f'(x) = 2 - \frac{3}{2\sqrt{x}}$.`, r`$f$ est dérivable sur $]0\,;\,+\infty[$ seulement, et $f'(x) = 2 - \frac{3}{\sqrt{x}}$.`, r`$f$ est dérivable sur $[0\,;\,+\infty[$ et $f'(0) = 2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Dérivabilité d'une somme avec valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + \lvert x \rvert$. Sur quel ensemble $f$ est-elle dérivable ?`, type: "qcm", options: [r`sur $\mathbb{R}$`, r`sur $[0\,;\,+\infty[$`, r`sur $]0\,;\,+\infty[$`, r`sur $\mathbb{R} \setminus \{0\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Annulation de la dérivée d'une somme inverse et racine`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{4}{x} + \sqrt{x}$. Montrer que $f'$ s'annule en un unique réel $a > 0$ et donner la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Dérivée développée d'une combinaison de puissances`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (2x-1)^3 - 3(2x-1)^2$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "24*x^2-48*x+18", variable: "x" }, difficulty: 6 },
    { title: r`Dérivabilité en zéro de $x\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = x\sqrt{x}$. La fonction $f$ est-elle dérivable en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-derivation-p4-s0": [
    { title: r`Dérivée d'un trinôme en un point`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+3x-5$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Produit évalué en un point`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+2)(x-1)$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formules de dérivation correctes`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes pour des fonctions $u$ et $v$ dérivables sur un intervalle $I$ et $k \in \mathbb{R}$ ?`, type: "multi", options: [r`$(u+v)'=u'+v'$`, r`$(ku)'=k\,u'$`, r`$(uv)'=u'v'$`, r`$\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$ lorsque $v \neq 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Réflexe avant de dériver`, prompt: r`Avant de dériver un produit ou un quotient, le réflexe conseillé est de nommer $u$ et $v$, puis de calculer ... . Répondre par « u' et v' ».`, type: "short", answer: { type: "short", accepted: ["u' et v'", "u' v'", "u'et v'"] }, difficulty: 1 },
    { title: r`Formule du quotient`, prompt: r`Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, avec $v$ qui ne s'annule pas sur $I$. Quelle est la formule de la dérivée de $\frac{u}{v}$ ?`, type: "qcm", options: [r`$\frac{u'v-uv'}{v^2}$`, r`$\frac{u'v+uv'}{v^2}$`, r`$\frac{u'v-uv'}{v}$`, r`$\frac{uv'-u'v}{v^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée d'un produit de binômes`, prompt: r`Soit $f(x)=(3x+1)(x-2)$ définie sur $\mathbb{R}$. Laquelle de ces expressions est égale à $f'(x)$ ?`, type: "qcm", options: [r`$3 \times 1$`, r`$3(x-2)-(3x+1)$`, r`$3(x-2)+(3x+1)$`, r`$(3x+1)(x-2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quotient évalué en zéro`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x)=\frac{3x-2}{x+1}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Quotient avec $x^2+4$ au dénominateur`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x}{x^2+4}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Reconnaître les règles de dérivation`, prompt: r`Soient $f$ et $g$ deux fonctions dérivables sur un intervalle $I$, avec $g$ qui ne s'annule pas sur $I$. Quelles écritures sont correctes ?`, type: "multi", options: [r`$(f+g)'=f'+g'$`, r`$(3f)'=3f'$`, r`$(fg)'=f'g+fg'$`, r`$\left(\frac{f}{g}\right)'=\frac{f'g+fg'}{g^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'une somme`, prompt: r`La dérivée de la somme $u+v$ de deux fonctions dérivables est la ... de leurs dérivées. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["somme"] }, difficulty: 3 },
    { title: r`Pourquoi ajouter et retirer un terme`, prompt: r`Dans la démonstration de la dérivée du produit, on ajoute et on retire $u(a+h)v(a)$ au numérateur du taux d'accroissement de $uv$. Pourquoi ?`, type: "qcm", options: [r`Pour supprimer le dénominateur $h$.`, r`Pour faire apparaître deux taux d'accroissement, l'un en $u$, l'autre en $v$.`, r`Pour faire apparaître le carré $v(a)^2$.`, r`Pour prouver que $u+v$ est dérivable.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Produit avec un facteur affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+3)(2x-1)$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Dérivée réduite d'un produit`, prompt: r`Développer et réduire la dérivée de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(2x+1)(x-4)$.`, type: "expression", answer: { type: "expression", expected: "4*x-7", variable: "x" }, difficulty: 4 },
    { title: r`Quotient avec deux carrés`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x^2+1}{x^2+4}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$.`, r`$f'(x)=\frac{6x}{(x^2+4)^2}$`, r`$f'(x)=\frac{-6x}{(x^2+4)^2}$`, r`$f'(1)=\frac{6}{25}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Signe du numérateur dans un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x)=\frac{2x-3}{x-2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{1}{(x-2)^2}$`, r`$-\frac{1}{x-2}$`, r`$\frac{4x-7}{(x-2)^2}$`, r`$-\frac{1}{(x-2)^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre dans un quotient`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x)=\frac{x^2+ax}{x-1}$. Déterminer la valeur de $a$ telle que $f'(0)=2$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Démonstration du quotient via l'inverse`, prompt: r`On écrit $\frac{u}{v}=u \times \frac{1}{v}$ et on utilise $\left(\frac{1}{v}\right)'=-\frac{v'}{v^2}$ ainsi que la règle du produit. Quelle formule obtient-on pour $\left(\frac{u}{v}\right)'$ ?`, type: "qcm", options: [r`$\frac{u'v+uv'}{v^2}$`, r`$\frac{uv'-u'v}{v^2}$`, r`$\frac{u'v-uv'}{v^2}$`, r`$\frac{u'v-uv'}{v}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Maximum d'une fonction quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{3x}{x^2+9}$. Déterminer le maximum de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Limites dans la preuve du produit`, prompt: r`Dans la démonstration de $(uv)'(a)=u'(a)v(a)+u(a)v'(a)$ à partir du taux d'accroissement de $uv$ en $a$, quelles affirmations sont vraies ?`, type: "multi", options: [r`On ajoute et on retire $u(a+h)v(a)$ au numérateur.`, r`On utilise l'égalité $u(a+h)v(a+h)-u(a)v(a)=[u(a+h)-u(a)]v(a+h)+u(a)[v(a+h)-v(a)]$.`, r`On utilise le fait que $v(a+h)$ tend vers $v(a)$ quand $h$ tend vers $0$, car $v$ est dérivable donc continue en $a$.`, r`On utilise le fait que $u(a+h)$ tend vers $u'(a)$ quand $h$ tend vers $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Signe d'une dérivée quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x)=\frac{3x-1}{x+1}$. La dérivée $f'(x)$ est-elle toujours positive, toujours négative, ou change-t-elle de signe ? Répondre par « positive », « négative » ou « change de signe ».`, type: "short", answer: { type: "short", accepted: ["positive", "toujours positive"] }, difficulty: 6 },
  ],
  "1re-derivation-p4-s1": [
    { title: r`Produit de deux fonctions linéaires`, prompt: r`Soient $u$ et $v$ les fonctions définies sur $\mathbb{R}$ par $u(x)=2x$ et $v(x)=3x$. Que vaut $(uv)'(x)$ ?`, type: "qcm", options: [r`$6$`, r`$6x$`, r`$12x$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit évalué en zéro`, prompt: r`Soient $u(x)=2x+1$ et $v(x)=x-3$. Calculer $(uv)'(0)$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`La dérivée d'un produit est-elle un produit ?`, prompt: r`Pour des fonctions $u$ et $v$ dérivables sur un intervalle $I$, a-t-on toujours $(uv)'=u'v'$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Égalités fausses en général`, prompt: r`Parmi les égalités suivantes, lesquelles sont fausses en général pour des fonctions $u$ et $v$ dérivables sur un intervalle $I$ ?`, type: "multi", options: [r`$(uv)'=u'v'$`, r`$(u+v)'=u'+v'$`, r`$\left(\frac{u}{v}\right)'=\frac{u'}{v'}$`, r`$(u+v)'=u'v+uv'$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Dérivée du carré d'une fonction affine`, prompt: r`Soit $u$ la fonction définie sur $\mathbb{R}$ par $u(x)=x+2$. Calculer $(u^2)'(1)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Dérivée de $(x+1)^2$`, prompt: r`Soit $u$ la fonction définie sur $\mathbb{R}$ par $u(x)=x+1$. Laquelle de ces expressions est égale à la dérivée de $u^2$ ?`, type: "qcm", options: [r`$2$`, r`$2(x+1)$`, r`$2x+1$`, r`$(x+1)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Quotient évalué en zéro`, prompt: r`Soient $u(x)=x+2$ et $v(x)=2x+1$. Calculer $\left(\frac{u}{v}\right)'(0)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Formule de la dérivée de $u^2$`, prompt: r`Pour une fonction dérivable $u$, quelle égalité donne la dérivée de $u^2$ : $(u^2)'=2uu'$ ou $(u^2)'=2u'$ ? Répondre par « 2uu' » ou « 2u' ».`, type: "short", answer: { type: "short", accepted: ["2uu'", "2u u'", "2uu", "2u u"] }, difficulty: 2 },
    { title: r`Vraies affirmations sur un produit et une somme`, prompt: r`Soient $u(x)=x$ et $v(x)=x+1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$u'(x)v'(x)=1$`, r`$(uv)'(x)=2x+1$`, r`$(uv)'(x)=1$`, r`$(u+v)'(x)=2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Écart entre vraie et fausse formule`, prompt: r`Soient $u(x)=2x+1$ et $v(x)=3x-2$. Calculer la différence $(uv)'(0)-u'(0)v'(0)$.`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Quotient et fausse formule en un point`, prompt: r`Soient $u(x)=x$ et $v(x)=x+1$. Que valent $\left(\frac{u}{v}\right)'(1)$ et $\frac{u'(1)}{v'(1)}$ ?`, type: "qcm", options: [r`$\frac14$ et $1$`, r`$1$ et $\frac14$`, r`$1$ et $1$`, r`$2$ et $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Carré d'un trinôme évalué en un point`, prompt: r`Soit $u$ la fonction définie sur $\mathbb{R}$ par $u(x)=x^2+1$. Calculer $(u^2)'(1)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Dérivée réduite du carré d'une fonction affine`, prompt: r`Soit $u$ la fonction définie sur $\mathbb{R}$ par $u(x)=2x-3$. Donner l'expression développée et réduite de la dérivée de $u^2$.`, type: "expression", answer: { type: "expression", expected: "8*x-12", variable: "x" }, difficulty: 4 },
    { title: r`Étude d'un quotient avec la bonne formule`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x)=\frac{2x+1}{x-2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=\frac{2}{1}=2$`, r`$f'(x)=\frac{-5}{(x-2)^2}$`, r`$f'(x)=\frac{-5}{x-2}$`, r`$f'(3)=-5$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Somme et fausse formule du produit`, prompt: r`Soient $u(x)=x+1$ et $v(x)=x+2$. Calculer la différence $(u+v)'(0)-\big(u'(0)v(0)+u(0)v'(0)\big)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Quand la fausse formule donne le bon résultat`, prompt: r`Soient $u$ et $v$ les fonctions définies sur $\mathbb{R}$ par $u(x)=x+1$ et $v(x)=x+1$. Pour quelle valeur de $x$ a-t-on $(uv)'(x)=u'(x)v'(x)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Pourquoi $(u^2)'=2uu'$`, prompt: r`Soit $u$ une fonction dérivable. En écrivant $u^2=u \times u$, on obtient $(u^2)'=u'u+uu'$. Pourquoi cette expression est-elle égale à $2uu'$ ?`, type: "qcm", options: [r`Parce que $u'u+uu'=2uu'$ : les deux termes sont égaux et le produit est commutatif.`, r`Parce que $u'=u$ pour toute fonction dérivable $u$.`, r`Parce que la dérivée d'un produit est le produit des dérivées : $(u^2)'=u' \times u'$.`, r`Parce que la dérivée de $u^2$ est $2u'$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Carré d'une fonction dont on connaît les valeurs`, prompt: r`Soit $u$ une fonction dérivable sur $\mathbb{R}$ telle que $u(2)=-1$ et $u'(2)=2$. Calculer $(u^2)'(2)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Somme comparée à la fausse formule du produit`, prompt: r`Soient $u(x)=x$ et $v(x)=2x$. Que valent $(u+v)'(1)$ et $u'(1)v(1)+u(1)v'(1)$ ?`, type: "qcm", options: [r`$4$ et $3$`, r`$3$ et $3$`, r`$2$ et $3$`, r`$3$ et $4$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur les règles de dérivation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toutes fonctions $u$ et $v$ dérivables sur un intervalle $I$ (avec $v$ qui ne s'annule pas sur $I$) ?`, type: "multi", options: [r`$(uv)'=u'v+uv'$`, r`$(u^2)'=2uu'$`, r`$\left(\frac{u}{v}\right)'=\frac{u'}{v'}$`, r`$(u+v)'=u'v+uv'$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-derivation-p5-s0": [
    { title: r`Dérivée d'une puissance affine`, prompt: r`Soit $f(x) = (2x+1)^5$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "10*(2*x+1)^4", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de l'inverse d'une affine`, prompt: r`Soit $f(x) = \frac{1}{x+2}$ définie sur $]-2\,;\,+\infty[$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-1/(x+2)^2", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée d'une racine carrée affine`, prompt: r`Soit $f(x) = \sqrt{3x+4}$ définie sur $\left[-\frac{4}{3}\,;\,+\infty\right[$. Calculer l'expression de $f'(x)$ pour $x > -\frac{4}{3}$.`, type: "expression", answer: { type: "expression", expected: "3/(2*sqrt(3*x+4))", variable: "x" }, difficulty: 1 },
    { title: r`Dériver une puissance inverse`, prompt: r`La dérivée de $f(x) = \frac{1}{x^3}$ sur $\mathbb{R}^*$ est :`, type: "qcm", options: [r`$-\frac{3}{x^2}$`, r`$\frac{3}{x^4}$`, r`$-\frac{3}{x^4}$`, r`$-\frac{1}{x^4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre dérivé de la racine carrée en 4`, prompt: r`Soit $f(x) = \sqrt{x}$ définie sur $[0\,;\,+\infty[$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Puissance quatrième d'un trinôme`, prompt: r`Soit $f(x) = (x^2+3x)^4$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "4*(2*x+3)*(x^2+3*x)^3", variable: "x" }, difficulty: 2 },
    { title: r`Inverse d'un trinôme positif`, prompt: r`Soit $f(x) = \frac{1}{x^2+1}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "-2*x/(x^2+1)^2", variable: "x" }, difficulty: 2 },
    { title: r`Racine carrée d'un trinôme`, prompt: r`Soit $f(x) = \sqrt{x^2+9}$ définie sur $\mathbb{R}$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "x/sqrt(x^2+9)", variable: "x" }, difficulty: 2 },
    { title: r`Nombre dérivé d'une racine composée`, prompt: r`Soit $f(x) = \sqrt{x^2+7}$ définie sur $\mathbb{R}$. Calculer $f'(3)$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Dériver l'inverse d'un carré affine`, prompt: r`Soit $f(x) = \frac{1}{(2x-1)^2}$ définie sur $\mathbb{R} \setminus \left\{\frac{1}{2}\right\}$. La dérivée $f'(x)$ est :`, type: "qcm", options: [r`$-\frac{4}{(2x-1)^3}$`, r`$-\frac{2}{(2x-1)^3}$`, r`$\frac{4}{(2x-1)^3}$`, r`$-\frac{4}{(2x-1)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inverse d'un carré de trinôme`, prompt: r`Soit $f(x) = \frac{1}{(x^2+1)^2}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "-4*x/(x^2+1)^3", variable: "x" }, difficulty: 3 },
    { title: r`Nombre dérivé d'une racine affine en 3`, prompt: r`Soit $f(x) = \sqrt{5x+1}$ définie sur $\left[-\frac{1}{5}\,;\,+\infty\right[$. Calculer $f'(3)$.`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 3 },
    { title: r`Ensemble de dérivabilité d'une racine`, prompt: r`Sur quel ensemble la fonction $f(x) = \sqrt{x^2-4}$ est-elle dérivable ?`, type: "qcm", options: [r`$[-2\,;\,2]$`, r`$]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$`, r`$\mathbb{R}$`, r`$]-\infty\,;\,-2] \cup [2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre dérivé de l'inverse d'un trinôme`, prompt: r`Soit $f(x) = \frac{1}{x^2+3}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -0.125 }, difficulty: 4 },
    { title: r`Domaine de validité des formules`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et ne s'annule pas sur $I$, alors $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$ sur $I$.`, r`Si $u$ est dérivable et $u > 0$ sur $I$, alors $(\sqrt u)' = \frac{u'}{2\sqrt u}$ sur $I$.`, r`La formule $(u^n)' = n\,u'\,u^{n-1}$ exige que $u$ soit strictement positive sur $I$.`, r`Sur $\mathbb{R}^*$, la dérivée de $\frac{1}{x^n}$ est $-\frac{n}{x^{n+1}}$ pour tout entier $n \ge 2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Étape de récurrence pour la dérivée de $u^n$`, prompt: r`Dans la démonstration par récurrence de la formule $(u^n)' = n\,u'\,u^{n-1}$, quel calcul permet de passer du rang $n$ au rang $n+1$ ?`, type: "qcm", options: [r`$(u^{n+1})' = n\,u'\,u^{n-1} + n\,u'\,u^{n-1}$`, r`$(u^{n+1})' = u'\,u^n + u^n\,u'$`, r`$(u^{n+1})' = (n+1)\,u'\,u^{n-1}$`, r`$(u^{n+1})' = (u^n \cdot u)' = n\,u'\,u^{n-1}\cdot u + u^n\cdot u' = (n+1)\,u'\,u^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inverse du cube d'un trinôme`, prompt: r`Soit $f(x) = \frac{1}{(x^2+2x+2)^3}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "-6*(x+1)/(x^2+2*x+2)^4", variable: "x" }, difficulty: 5 },
    { title: r`Paramètre pour un nombre dérivé donné`, prompt: r`Soit $a$ un réel strictement positif et $f(x) = \sqrt{ax+1}$. Pour quelle valeur de $a$ a-t-on $f'(0) = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Dérivée de $1/x^n$ et parité`, prompt: r`Soit $n \ge 2$ un entier et $f(x) = \frac{1}{x^n}$ définie sur $\mathbb{R}^*$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x \neq 0$, $f'(x) = -\frac{n}{x^{n+1}}$.`, r`$f'(1) = -n$.`, r`Pour tout $n \ge 2$, $f'(-1) = n$.`, r`Pour $n = 2$, $f'(x) = -\frac{2}{x^3}$ et $f'(-1) = 2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Zéro de la dérivée d'une racine`, prompt: r`Soit $f(x) = \sqrt{x^2-6x+13}$ définie sur $\mathbb{R}$. Pour quelle valeur de $x$ a-t-on $f'(x) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-derivation-p5-s1": [
    { title: r`Dériver $g(3x-2)$`, prompt: r`Soit $g$ une fonction dérivable sur un intervalle $J$. La fonction $f(x) = g(3x-2)$ est dérivable pour les réels $x$ tels que $3x-2 \in J$. Sa dérivée est :`, type: "qcm", options: [r`$3g'(3x-2)$`, r`$g'(3x-2)$`, r`$3g'(3x)$`, r`$\frac{1}{3}g'(3x-2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Puissance d'une affine`, prompt: r`Soit $f(x) = (4x-3)^3$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "12*(4*x-3)^2", variable: "x" }, difficulty: 1 },
    { title: r`Racine carrée d'une affine`, prompt: r`Soit $f(x) = \sqrt{5x+3}$ définie sur $\left[-\frac{3}{5}\,;\,+\infty\right[$. Calculer l'expression de $f'(x)$ pour $x > -\frac{3}{5}$.`, type: "expression", answer: { type: "expression", expected: "5/(2*sqrt(5*x+3))", variable: "x" }, difficulty: 1 },
    { title: r`Nombre dérivé de $(2x+1)^4$ en 1`, prompt: r`Soit $f(x) = (2x+1)^4$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 216 }, difficulty: 1 },
    { title: r`Facteur de dérivation d'une composée affine`, prompt: r`Pour une fonction $g$ dérivable, la dérivée de $x \mapsto g(ax+b)$ est $a \times g'(ax+b)$. Si $f(x) = g(4x-7)$, par quel nombre faut-il multiplier $g'(4x-7)$ pour obtenir $f'(x)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 2 },
    { title: r`Inverse d'une affine`, prompt: r`Soit $f(x) = \frac{1}{3x+2}$ définie sur $\mathbb{R} \setminus \left\{-\frac{2}{3}\right\}$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-3/(3*x+2)^2", variable: "x" }, difficulty: 2 },
    { title: r`Racine d'une affine décroissante`, prompt: r`Soit $f(x) = \sqrt{3-4x}$ définie sur $\left]-\infty\,;\,\frac{3}{4}\right]$. Calculer l'expression de $f'(x)$ pour $x < \frac{3}{4}$.`, type: "expression", answer: { type: "expression", expected: "-2/sqrt(3-4*x)", variable: "x" }, difficulty: 2 },
    { title: r`Nombre dérivé de l'inverse d'une affine`, prompt: r`Soit $f(x) = \frac{1}{5x-4}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Dériver une affine à coefficient négatif`, prompt: r`Soit $f(x) = (2-5x)^3$. La dérivée $f'(x)$ est :`, type: "qcm", options: [r`$15(2-5x)^2$`, r`$-15(2-5x)^2$`, r`$-5(2-5x)^2$`, r`$-15(2-5x)^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reconnaître des fonctions dérivables sur un intervalle`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x) = \sqrt{3x-6}$ sur $]2\,;\,+\infty[$`, r`$f(x) = \sqrt{2x-1}$ sur $\left[\frac{1}{2}\,;\,+\infty\right[$`, r`$f(x) = \frac{1}{x-3}$ sur $]3\,;\,+\infty[$`, r`$f(x) = \frac{1}{x^2+1}$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Inverse du carré d'une affine décroissante`, prompt: r`Soit $f(x) = \frac{1}{(3-2x)^2}$ définie sur $\mathbb{R} \setminus \left\{\frac{3}{2}\right\}$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4/(3-2*x)^3", variable: "x" }, difficulty: 3 },
    { title: r`Zéro de la dérivée d'une puissance affine`, prompt: r`Soit $f(x) = (2x-3)^5$. Pour quelle valeur de $x$ la dérivée $f'(x)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Intervalle de dérivabilité de $\sqrt{4-3x}$`, prompt: r`Soit $f(x) = \sqrt{4-3x}$. Sur quel intervalle la fonction $f$ est-elle dérivable ?`, type: "qcm", options: [r`$]-\infty\,;\,\frac{4}{3}]$`, r`$]\frac{4}{3}\,;\,+\infty[$`, r`$\mathbb{R}$`, r`$]-\infty\,;\,\frac{4}{3}[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre dérivé de l'inverse d'une affine en 2`, prompt: r`Soit $f(x) = \frac{1}{4x-3}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.16 }, difficulty: 4 },
    { title: r`Propriétés de $g(2x+1)$`, prompt: r`Soit $g$ une fonction dérivable sur $\mathbb{R}$ et $f(x) = g(2x+1)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x) = 2\,g'(2x+1)$.`, r`$f'(x) = g'(2x+1)$.`, r`Si $g'(1) = 5$, alors $f'(0) = 10$.`, r`Si $g$ est croissante sur $\mathbb{R}$, alors $f$ est croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Contre-exemples sur les domaines de dérivabilité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $f(x) = \sqrt{2x+3}$ est dérivable en $x = -\frac{3}{2}$.`, r`La fonction $f(x) = \sqrt{2x+3}$ est dérivable sur $\left]-\frac{3}{2}\,;\,+\infty\right[$.`, r`La fonction $f(x) = \frac{1}{3x-1}$ est dérivable sur $\mathbb{R} \setminus \left\{\frac{1}{3}\right\}$.`, r`La fonction $f(x) = \frac{1}{(x-1)^2}$ est dérivable en $x = 1$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Nombre dérivé d'une composée affine en 1`, prompt: r`Soit $g$ une fonction dérivable sur $\mathbb{R}$ telle que $g'(1) = 4$ et $g'(3) = -2$. On pose $f(x) = g(5-2x)$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Paramètre pour un nombre dérivé imposé`, prompt: r`Soit $a$ un réel non nul et $f(x) = (ax+1)^3$. Pour quelle valeur de $a$ a-t-on $f'(0) = 6$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Inverse du cube d'une affine décroissante`, prompt: r`Soit $f(x) = \frac{1}{(5-2x)^3}$ définie sur $\mathbb{R} \setminus \left\{\frac{5}{2}\right\}$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "6/(5-2*x)^4", variable: "x" }, difficulty: 6 },
    { title: r`Pente de tangente d'une composée affine`, prompt: r`Soit $g$ une fonction dérivable sur $\mathbb{R}$ dont la courbe admet au point d'abscisse $3$ une tangente de coefficient directeur $4$. On pose $f(x) = g(2x+1)$. Le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $1$ est :`, type: "qcm", options: [r`$4$`, r`$2$`, r`$8$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-derivation-p6-s0": [
    { title: r`Première étape de la stratégie`, prompt: r`Dans la démarche fiable en quatre temps pour calculer une dérivée, quelle est la première étape ?`, type: "qcm", options: [r`Vérifier l'ensemble de validité et tester une valeur simple.`, r`Nommer les blocs $u$ et $v$ et écrire $u'$ et $v'$ séparément.`, r`Repérer la forme de l'expression : somme, produit, quotient, puissance, racine ou composée affine.`, r`Appliquer la formule du produit sans réfléchir à la forme.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Développer avant de dériver`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x(3x-1)^2$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Produit factorisé à dériver`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+2)(x^2-x+3)$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+2*x+1", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée d'un quotient affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\}$ par $f(x)=\frac{3x-1}{x+2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{5}{(x+2)^2}$`, r`$\frac{7}{(x+2)^2}$`, r`$\frac{7}{x+2}$`, r`$\frac{1}{(x+2)^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rédiger la conclusion d'une dérivée`, prompt: r`Dans la rédaction conseillée, on termine par : « donc $f$ est ... sur $I$ et $f'(x)=\ldots$ pour tout $x$ de $I$ ». Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["derivable"] }, difficulty: 2 },
    { title: r`Quotient avec dénominateur sans racine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x+1}{x^2+1}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Produit de $x$ par une racine carrée`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=x\sqrt{x}$. Donner l'expression de $f'(x)$ pour $x>0$.`, type: "expression", answer: { type: "expression", expected: "1.5*sqrt(x)", variable: "x" }, difficulty: 2 },
    { title: r`Justifier l'ensemble de dérivabilité`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{x}{x^2-x+1}$. Quelle justification permet d'affirmer que $f$ est dérivable sur $\mathbb{R}$ tout entier ?`, type: "qcm", options: [r`Le trinôme $x^2-x+1$ a pour discriminant $\Delta=-3<0$ : il ne s'annule jamais, donc $f$ est dérivable sur $\mathbb{R}$.`, r`Le trinôme $x^2-x+1$ s'annule en $0$ et en $1$ : $f$ est dérivable sur $\mathbb{R} \setminus \{0\,;\,1\}$.`, r`La racine carrée impose seulement $x>0$ : $f$ est dérivable sur $]0\,;\,+\infty[$.`, r`Il faut développer le dénominateur au carré avant de conclure : $f$ est dérivable sur $\mathbb{R} \setminus \{1\}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reconnaître une composée affine`, prompt: r`Dans la liste des formes à repérer (somme, produit, quotient, puissance, racine, composée affine), quelle forme reconnaît-on dans l'expression $\sqrt{3x-1}$, qui s'écrit $g(ax+b)$ avec $g=\sqrt{\cdot}$ ? Répondre par deux mots.`, type: "short", answer: { type: "short", accepted: ["composee affine"] }, difficulty: 3 },
    { title: r`Fonctions dérivables sur $\mathbb{R}$`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables sur $\mathbb{R}$ tout entier ?`, type: "multi", options: [r`$f(x)=\frac{x}{x^2+1}$`, r`$f(x)=\frac{2x-1}{x^2-x+1}$`, r`$f(x)=\sqrt{x}$`, r`$f(x)=\frac{x+1}{x-2}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Produit d'une affine et d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(2x-3)(x^2+x-1)$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Astuce de développement avant dérivation`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+1)(x^2-x+1)$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de $x^3\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=x^3\sqrt{x}$. Quelle est l'expression de $f'(x)$ pour $x>0$ ?`, type: "qcm", options: [r`$\frac{3}{2}x^2\sqrt{x}$`, r`$\frac{7}{2}x\sqrt{x}$`, r`$\frac{5}{2}x^2\sqrt{x}$`, r`$\frac{7}{2}x^2\sqrt{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Étude d'un quotient en $x^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-1}{x^2+1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$.`, r`$f'(x)=\frac{4x}{(x^2+1)^2}$`, r`$f'(x)=\frac{-4x}{(x^2+1)^2}$`, r`$f'(0)=4$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Paramètre dans un quotient affine`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x)=\frac{ax+1}{x+1}$. Déterminer la valeur de $a$ telle que $f'(0)=4$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Développer puis étudier le signe de la dérivée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(2x-1)^2(x+1)$. Après avoir développé $f(x)$, déterminer la plus grande solution de l'équation $f'(x)=0$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Produit astucieux de deux trinômes`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+x+1)(x^2-x+1)$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4*x^3+2*x", variable: "x" }, difficulty: 5 },
    { title: r`Synthèse sur un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x+2}{x^2+2x+3}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$.`, r`$f'(x)=\frac{-x^2-4x-1}{(x^2+2x+3)^2}$`, r`$f'(0)=-\frac19$`, r`$f'(x)=\frac{-x^2-4x-1}{x^2+2x+3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Quotient affine sur trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{3x-2}{x^2+4}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 6 },
    { title: r`Quotient d'un trinôme par une affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x)=\frac{x^2+1}{x+1}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{x^2+2x-1}{(x+1)^2}$`, r`$\frac{x^2+2x+1}{(x+1)^2}$`, r`$\frac{x^2+2x-1}{x+1}$`, r`$\frac{x^2-2x-1}{(x+1)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-derivation-p7-s0": [
    { title: r`Équation de la tangente à une parabole`, prompt: r`Quelle est l'équation de la tangente à la courbe de $f(x) = x^2 + 1$ au point d'abscisse $a = 2$ ?`, type: "qcm", options: [r`$y = 4x - 3$`, r`$y = 4x + 5$`, r`$y = 4x - 13$`, r`$y = 2x + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Lire un coefficient directeur de tangente`, prompt: r`Soit $f(x) = x^2 - 3x$. Quel est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a = 1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Compléter une caractérisation du parallélisme`, prompt: r`Deux droites non verticales d'équations $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si elles ont le même coefficient ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["directeur"] }, difficulty: 1 },
    { title: r`Reconnaître une droite parallèle à une droite donnée`, prompt: r`Parmi les droites suivantes, laquelle est parallèle à la droite d'équation $y = 3x - 7$ ?`, type: "qcm", options: [r`$y = -3x + 2$`, r`$y = 7x - 3$`, r`$y = \frac{x}{3} + 2$`, r`$y = 3x + 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`Soit $f(x) = x^3$. Quelle est l'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $a = -1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Point de contact d'une tangente parallèle`, prompt: r`Soit $f(x) = x^2 - 4x + 1$. En quel point la tangente à la courbe de $f$ est-elle parallèle à la droite d'équation $y = 2x + 5$ ?`, type: "qcm", options: [r`$(1\,;\,-2)$`, r`$(3\,;\,-2)$`, r`$(3\,;\,2)$`, r`$(-1\,;\,6)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse de contact d'une tangente imposée`, prompt: r`La droite d'équation $y = 6x - 9$ est tangente à la parabole d'équation $y = x^2$. En quelle abscisse a lieu ce contact ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Équation d'une tangente à une courbe cubique`, prompt: r`Quelle est l'équation de la tangente à la courbe de $f(x) = x^3$ au point d'abscisse $a = 2$ ?`, type: "qcm", options: [r`$y = 12x + 8$`, r`$y = 8x - 16$`, r`$y = 12x - 16$`, r`$y = 12x - 32$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine d'une tangente en un point d'abscisse négative`, prompt: r`Soit $f(x) = x^2 + 2x$. Quelle est l'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $a = -3$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 3 },
    { title: r`Repérer des droites parallèles à une droite donnée`, prompt: r`Parmi les droites suivantes, lesquelles sont parallèles à la droite d'équation $y = -2x + 5$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$y = -2x - 1$`, r`$y = 2x + 5$`, r`$y + 2x - 3 = 0$`, r`$y = -\frac{x}{2} + 5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Tangente parallèle avec une équation au second degré`, prompt: r`Soit $f(x) = x^3 - 3x^2$. En quel(s) point(s) la tangente à la courbe de $f$ est-elle parallèle à la droite d'équation $y = -3x + 1$ ?`, type: "qcm", options: [r`En aucun point`, r`En un seul point d'abscisse $1$`, r`En deux points d'abscisses $0$ et $2$`, r`En un seul point d'abscisse $-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des abscisses de tangentes passant par un point extérieur`, prompt: r`On considère la parabole d'équation $y = x^2$ et le point $P(1\,;\,-8)$. La parabole admet des tangentes passant par $P$. Quelle est la somme de leurs abscisses de contact ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Point appartenant à une tangente`, prompt: r`Soit $f(x) = x^2 - 1$. Lequel des points suivants appartient à la tangente à la courbe de $f$ au point d'abscisse $a = 2$ ?`, type: "qcm", options: [r`$(0\,;\,3)$`, r`$(0\,;\,-5)$`, r`$(1\,;\,3)$`, r`$(2\,;\,4)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Points appartenant à une tangente à une parabole`, prompt: r`Parmi les points suivants, lesquels appartiennent à la tangente à la parabole d'équation $y = x^2$ au point d'abscisse $a = 1$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(0\,;\,-1)$`, r`$(1\,;\,1)$`, r`$(2\,;\,2)$`, r`$(-1\,;\,-4)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Déterminer l'ordonnée à l'origine d'une tangente de pente donnée`, prompt: r`La droite d'équation $y = 4x + p$ est tangente à la parabole d'équation $y = x^2 + 1$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Tangentes parallèles à l'axe des abscisses`, prompt: r`Soit $f(x) = x^3 - 12x$. Quelles sont les abscisses des points où la tangente à la courbe de $f$ est parallèle à l'axe des abscisses ?`, type: "qcm", options: [r`$x = 0$ seulement`, r`$x = 2$ seulement`, r`$x = -3$ et $x = 3$`, r`$x = -2$ et $x = 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Tangente à une cubique passant par un point extérieur`, prompt: r`Soit $f(x) = x^3$. La tangente à la courbe de $f$ au point d'abscisse $a$ passe par le point $P(0\,;\,16)$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Vrai ou faux sur les tangentes et le parallélisme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La tangente à $\mathcal{C}_f$ au point d'abscisse $a$ a pour coefficient directeur $f'(a)$`, r`Deux points d'abscisses différentes peuvent avoir des tangentes parallèles`, r`La tangente à $\mathcal{C}_f$ au point d'abscisse $a$ a pour équation $y = f'(a)x + f(a)$`, r`Si $f'(a) \neq f'(b)$, alors les tangentes en $a$ et en $b$ sont parallèles`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Expression de l'équation d'une tangente`, prompt: r`Soit $f(x) = x^2 + x$. Donner l'expression développée et réduite de l'équation de la tangente à la courbe de $f$ au point d'abscisse $a = 2$, écrite sous la forme $y = mx + p$.`, type: "expression", answer: { type: "expression", expected: "5*x-4", variable: "x" }, difficulty: 6 },
    { title: r`Nombre de tangentes issues d'un point extérieur`, prompt: r`Soit $f(x) = x^2 - 2x + 3$. Combien de tangentes à la courbe de $f$ passent par le point $P(0\,;\,0)$ ?`, type: "qcm", options: [r`Aucune`, r`Une seule`, r`Deux`, r`Une infinité`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-derivation-p7-s1": [
    { title: r`Calculer $d(x)$ pour la parabole`, prompt: r`Soit $f(x) = x^2$. Pour tout réel $a$, on pose $d(x) = f(x) - \big(f'(a)(x - a) + f(a)\big)$. Quelle est l'expression de $d(x)$ ?`, type: "qcm", options: [r`$(x - a)^2$`, r`$(x + a)^2$`, r`$x^2 - a^2$`, r`$2a(x - a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Interpréter le signe de $d(x)$`, prompt: r`Lorsque $d(x) = f(x) - T_a(x)$ est positif ou nul pour tout réel $x$, la courbe $\mathcal{C}_f$ est ... de la tangente $T_a$. Compléter par « au-dessus » ou « au-dessous ».`, type: "short", answer: { type: "short", accepted: ["au-dessus"] }, difficulty: 1 },
    { title: r`Position relative de la courbe $y = x^3$ et de sa tangente en $0$`, prompt: r`Soit $f(x) = x^3$. Laquelle des affirmations suivantes décrit correctement la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 0$ et la position de la courbe par rapport à elle ?`, type: "qcm", options: [r`La tangente a pour équation $y = 0$ et la courbe est au-dessus pour tout réel $x$`, r`La tangente a pour équation $y = 0$ et la courbe est au-dessous pour tout réel $x$`, r`La tangente a pour équation $y = 0$ et la courbe est au-dessous pour $x < 0$, au-dessus pour $x > 0$`, r`La tangente a pour équation $y = x$ et la courbe est au-dessus pour tout réel $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Évaluer $d(x)$ pour une parabole tournée vers le bas`, prompt: r`Soit $f(x) = -x^2$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$. On pose $d(x) = f(x) - T(x)$, qui s'écrit $d(x) = -(x - 1)^2$. Que vaut $d(3)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Position de la parabole par rapport à sa tangente en $x = 1$`, prompt: r`Soit $f(x) = x^2$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La courbe est toujours au-dessous de la tangente`, r`La courbe est au-dessus de la tangente, avec égalité uniquement en $x = 1$`, r`La courbe traverse la tangente en $x = 1$`, r`La courbe et la tangente n'ont aucun point commun`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intersection d'une parabole et de sa tangente`, prompt: r`Pour $f(x) = x^2$, la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 3$ a pour équation $y = 6x - 9$. En quels points la courbe et cette tangente se rencontrent-elles ?`, type: "qcm", options: [r`En aucun point`, r`$(0\,;\,0)$ et $(3\,;\,9)$`, r`$(3\,;\,9)$ seulement`, r`$(-3\,;\,9)$ et $(3\,;\,9)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $d(1)$ pour une tangente à une parabole`, prompt: r`Soit $f(x) = -3x^2 + 2x - 1$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = -1$. On pose $d(x) = f(x) - T(x)$. Que vaut $d(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 2 },
    { title: r`Position d'une hyperbole par rapport à sa tangente en $a = 2$`, prompt: r`Soit $f(x) = \frac{1}{x}$ définie sur $]0\,;\,+\infty[$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 2$. La courbe est-elle au-dessus de $T$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Factoriser $f(x) - T(x)$ pour une cubique`, prompt: r`Soit $f(x) = x^3$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$. On pose $d(x) = f(x) - T(x)$. Donner l'expression factorisée de $d(x)$.`, type: "expression", answer: { type: "expression", expected: "(x-1)^2*(x+2)", variable: "x" }, difficulty: 3 },
    { title: r`Analyser $d(x)$ pour une parabole`, prompt: r`Soit $f(x) = 2x^2 - 4x + 1$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$. On pose $d(x) = f(x) - T(x)$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$d(x) = 2(x - 1)^2$`, r`$d(x) \ge 0$ pour tout réel $x$`, r`La courbe $\mathcal{C}_f$ est au-dessus de $T$`, r`$d(0) = 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Position relative pour la cubique $x^3 - 3x$`, prompt: r`Soit $f(x) = x^3 - 3x$. La tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$ a pour équation $y = -2$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La courbe est au-dessus de la tangente pour tout réel $x$`, r`La courbe est au-dessous de la tangente pour tout réel $x$`, r`La courbe est au-dessus de la tangente pour $x > -2$ (avec contact en $x = 1$) et au-dessous pour $x < -2$`, r`La courbe traverse la tangente en $x = 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Second point d'intersection d'une tangente à $x^3$`, prompt: r`Soit $f(x) = x^3$. La tangente à $\mathcal{C}_f$ au point d'abscisse $a = 2$ recoupe la courbe en un autre point. Quelle est l'abscisse de ce point ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Tangente et position relative pour $f(x) = \frac{1}{x}$ en $a = 3$`, prompt: r`Soit $f(x) = \frac{1}{x}$ définie sur $]0\,;\,+\infty[$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 3$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$T : y = \frac{x}{9} + \frac{2}{3}$ et la courbe est au-dessous de $T$`, r`$T : y = -\frac{x}{9} + \frac{2}{3}$ et la courbe est au-dessus de $T$, avec égalité en $x = 3$`, r`$T : y = -\frac{x}{9} + \frac{1}{3}$ et la courbe est au-dessus de $T$`, r`$T : y = -\frac{1}{9}x + \frac{1}{3}$ et la courbe est au-dessous de $T$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Évaluer $d(4)$ pour la fonction racine carrée`, prompt: r`Soit $f(x) = \sqrt{x}$ définie sur $]0\,;\,+\infty[$. On note $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$ et $d(x) = f(x) - T(x)$. Que vaut $d(4)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Reconnaître un contact d'ordre $2$`, prompt: r`Pour $f(x) = x^2$ et $a$ réel, on a $d(x) = (x - a)^2$. Que peut-on dire du contact entre la parabole et sa tangente au point d'abscisse $a$ ?`, type: "qcm", options: [r`La tangente traverse la courbe en $a$`, r`Le contact est d'ordre $1$`, r`Le contact est d'ordre $2$ : la courbe reste du même côté de la tangente au voisinage de $a$`, r`La courbe est au-dessous de la tangente au voisinage de $a$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Position relative de $\frac{1}{x}$ sur $]-\infty\,;\,0[$`, prompt: r`Soit $f(x) = \frac{1}{x}$ définie sur $]-\infty\,;\,0[$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = -2$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La courbe est au-dessus de la tangente, avec égalité en $x = -2$`, r`La courbe est au-dessous pour $x < -2$ et au-dessus pour $x > -2$`, r`La courbe est au-dessus pour $x < -2$ et au-dessous pour $x > -2$`, r`La courbe est au-dessous de la tangente, avec égalité en $x = -2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Autre intersection d'une tangente à $x^3 - 3x$`, prompt: r`Soit $f(x) = x^3 - 3x$. La tangente à $\mathcal{C}_f$ au point d'abscisse $a = -1$ a pour équation $y = 2$. En quelle autre abscisse cette tangente coupe-t-elle la courbe ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Factoriser $d(x)$ pour la fonction $x^4$`, prompt: r`Soit $f(x) = x^4$ et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$. On pose $d(x) = f(x) - T(x)$. Donner l'expression factorisée de $d(x)$ sous la forme $(x - 1)^2(ax^2 + bx + c)$.`, type: "expression", answer: { type: "expression", expected: "(x-1)^2*(x^2+2*x+3)", variable: "x" }, difficulty: 5 },
    { title: r`Vrai ou faux sur la position relative de courbes et de tangentes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f(x) = x^2$, la courbe est au-dessus de toutes ses tangentes`, r`Pour $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$, la courbe est au-dessus de toutes ses tangentes`, r`Pour $f(x) = x^3$, la tangente en $0$ est au-dessus de la courbe pour $x > 0$`, r`Pour $f(x) = \sqrt{x}$, la courbe est au-dessus de la tangente en $a = 1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Tangente passant par l'origine avec un paramètre`, prompt: r`Soit $m$ un réel et $f(x) = x^3 + mx^2$. Pour quelle valeur de $m$ la tangente à $\mathcal{C}_f$ au point d'abscisse $1$ passe-t-elle par l'origine $O(0\,;\,0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "1re-derivation-p8-s0": [
    { title: r`Signe de la dérivée et sens de variation`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x)\ge 0$ pour tout $x\in I$, que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $I$.`, r`$f$ est décroissante sur $I$.`, r`$f$ est croissante sur $I$.`, r`$f$ est constante sur $I$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée nulle et fonction constante`, prompt: r`Vrai ou faux : si $f'(x)=0$ pour tout $x$ d'un intervalle $I$, alors $f$ est constante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Annulation de la dérivée de x² - 6x`, prompt: r`Soit $f(x)=x^2-6x$ définie sur $\mathbb{R}$. Résoudre l'équation $f'(x)=0$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Dérivée positive sauf en des points isolés`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $f'(x)>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)\ge 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)=0$ en un point de $I$, alors $f$ est constante sur $I$.`, r`Si $f'(x)\le 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Fonction de dérivée nulle`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x)=0$ pour tout réel $x$, et $f(1)=4$. Que vaut $f(5)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Variations de x³ - 12x`, prompt: r`Soit $f(x)=x^3-12x$ définie sur $\mathbb{R}$. Laquelle de ces descriptions correspond aux variations de $f$ ?`, type: "qcm", options: [r`$f$ est décroissante sur $]-\infty\,;\,-2[$, croissante sur $]-2\,;\,2[$, décroissante sur $]2\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f$ est croissante sur $]-\infty\,;\,-2[$, décroissante sur $]-2\,;\,2[$, croissante sur $]2\,;\,+\infty[$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Expression de la dérivée de x³ - 6x² + 1`, prompt: r`Soit $f(x)=x^3-6x^2+1$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-12*x", variable: "x" }, difficulty: 2 },
    { title: r`Fonctions strictement croissantes sur R`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement croissantes sur $\mathbb{R}$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto x^3$`, r`$x \mapsto x^3-3x$`, r`$x \mapsto x^3+x$`, r`$x \mapsto -2x+1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Dérivée négative et stricte décroissance`, prompt: r`Vrai ou faux : si $f'(x)\le 0$ sur un intervalle $I$, alors $f$ est strictement décroissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Changement de sens de variation de x² - 4x + 7`, prompt: r`Soit $f(x)=x^2-4x+7$ définie sur $\mathbb{R}$. En étudiant le signe de $f'(x)=2x-4$, déterminer la valeur de $x$ en laquelle $f$ change de sens de variation.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Plus petit paramètre pour une fonction croissante`, prompt: r`Soit $a$ un réel et $f(x)=x^3+ax+1$. Déterminer la plus petite valeur de $a$ telle que $f$ soit croissante sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Variations de x + 1/x sur ]0 ; +∞[`, prompt: r`Soit $f(x)=x+\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. Laquelle de ces descriptions correspond aux variations de $f$ ?`, type: "qcm", options: [r`$f$ est croissante sur $]0\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.`, r`$f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $]0\,;\,+\infty[$.`, r`$f$ est strictement décroissante sur $]0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calcul de f'(2) pour x³ - 6x² + 1`, prompt: r`Soit $f(x)=x^3-6x^2+1$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Fonctions strictement croissantes sur un intervalle`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement croissantes sur l'intervalle indiqué ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto \dfrac{1}{x}$ sur $]0\,;\,+\infty[$`, r`$x \mapsto x^2$ sur $[0\,;\,+\infty[$`, r`$x \mapsto \dfrac{1}{x}$ sur $]-\infty\,;\,0[$`, r`$x \mapsto x^3-3x^2+3x$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Dérivée nulle en 0 et stricte croissance de x³`, prompt: r`Vrai ou faux : la fonction $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Plus grand paramètre pour une dérivée positive`, prompt: r`Soit $a$ un réel et $f(x)=x^3+ax^2+3x$. Déterminer la plus grande valeur de $a$ pour laquelle $f'(x)\ge 0$ pour tout $x\in\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Dérivée positive sauf en un seul point`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. On suppose que $f'(x)\ge 0$ pour tout $x\in I$ et que $f'(x)=0$ en un seul point $a$ de $I$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est constante sur $I$.`, r`$f$ est croissante sur $I$ mais pas strictement croissante.`, r`$f$ est strictement croissante sur $I$.`, r`$f$ est décroissante sur $I$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Simplifier une expression pour reconnaître une constante`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=(x+2)^2-x^2-4x+3$. Montrer que $f$ est constante, puis calculer $f(5)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Vraies affirmations sur le théorème`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f'(x)\ge 0$ sur $I$ et $f'(x)=0$ en un seul point de $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)\le 0$ sur $I$, alors $f$ est strictement décroissante sur $I$.`, r`Si $f'(x)=0$ pour tout $x$ de $I$, alors $f$ est constante sur $I$.`, r`Si $f'(x)>0$ sur $I$ sauf en un point isolé, alors $f$ est strictement croissante sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Dérivée de x + 1/x`, prompt: r`Soit $f(x)=x+\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-1/x^2", variable: "x" }, difficulty: 6 },
  ],
  "1re-derivation-p8-s1": [
    { title: r`Réciproque partielle du théorème`, prompt: r`Soit $f$ une fonction dérivable et croissante sur un intervalle $I$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f'(x)>0$ pour tout $x\in I$.`, r`$f'(x)\ge 0$ pour tout $x\in I$.`, r`$f'(x)\le 0$ pour tout $x\in I$.`, r`$f'(x)=0$ pour tout $x\in I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Réciproque partielle pour une fonction décroissante`, prompt: r`Vrai ou faux : si $f$ est dérivable et décroissante sur un intervalle $I$, alors $f'(x)\le 0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de 2x + 3 en 1`, prompt: r`Soit $f(x)=2x+3$ définie sur $\mathbb{R}$. Cette fonction est croissante sur $\mathbb{R}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Stricte croissance et dérivée strictement positive`, prompt: r`Vrai ou faux : si $f$ est dérivable et strictement croissante sur un intervalle $I$, alors $f'(x)>0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Dérivée de x³ en 0`, prompt: r`Soit $f(x)=x^3$ définie sur $\mathbb{R}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Signe du taux d'accroissement pour h > 0`, prompt: r`Soit $f$ dérivable et croissante sur un intervalle $I$, et $a\in I$. Pour $h>0$ tel que $a+h\in I$, pourquoi le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ est-il positif ou nul ?`, type: "qcm", options: [r`Car $f(a+h)\ge f(a)$ par croissance et $h>0$.`, r`Car $f(a+h)\le f(a)$ par croissance et $h>0$.`, r`Car $f$ est dérivable en $a$.`, r`Car $f'(a)\ge 0$ d'après le théorème.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe du taux d'accroissement pour h < 0`, prompt: r`Soit $f$ dérivable et croissante sur un intervalle $I$, et $a\in I$. On prend $h<0$ tel que $a+h\in I$. Que peut-on dire du taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ ?`, type: "qcm", options: [r`Il est négatif, car $h<0$.`, r`Il est négatif, car $f(a+h)\le f(a)$.`, r`Son signe n'est pas déterminable.`, r`Il est positif ou nul, car le numérateur et le dénominateur sont négatifs ou nuls.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Signe de f'(2) pour un cube`, prompt: r`Soit $f(x)=x^3-6x^2+9x$ définie sur $\mathbb{R}$. On sait que $f$ est décroissante sur $[1\,;\,3]$. Que peut-on dire du signe de $f'(2)$ ? Calculer $f'(2)$ pour vérifier.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Contraposée de la réciproque partielle`, prompt: r`Soit $f$ dérivable sur un intervalle $I$ et $a\in I$. Vrai ou faux : si $f'(a)<0$, alors $f$ n'est pas croissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Dérivée de 1/x en 2`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $]0\,;\,+\infty[$. Cette fonction est décroissante sur cet intervalle. Calculer $f'(2)$ et vérifier que le résultat est cohérent avec cette décroissance.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Passage à la limite dans la démonstration`, prompt: r`Dans la démonstration de la réciproque partielle, on a montré que le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul pour $h\ne 0$ assez petit. Pourquoi peut-on alors affirmer que $f'(a)\ge 0$ ?`, type: "qcm", options: [r`Parce que $f$ est dérivable en $a$, donc $f'(a)$ est un nombre positif.`, r`Parce que $h$ tend vers $0$ par valeurs positives.`, r`Parce que la limite, quand $h$ tend vers $0$, d'une fonction positive ou nulle est positive ou nulle.`, r`Parce que le taux d'accroissement est constant et égal à $f'(a)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Implications vraies pour une fonction dérivable`, prompt: r`Soit $f$ dérivable sur un intervalle $I$. Parmi les implications suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.`, r`Si $f$ est strictement croissante sur $I$, alors $f'(x)>0$ pour tout $x\in I$.`, r`Si $f$ est décroissante sur $I$, alors $f'(x)\le 0$ pour tout $x\in I$.`, r`Si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est croissante sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Plus petite valeur entière d'un nombre dérivé`, prompt: r`Soit $f$ dérivable et croissante sur $[-2\,;\,5]$. On sait que $f'(-1)=m$ et que $f'(3)=2$. Quelle est la plus petite valeur entière possible pour $m$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Tangente horizontale et croissance`, prompt: r`Vrai ou faux : si $f$ est dérivable et croissante sur un intervalle $I$, sa courbe peut admettre une tangente horizontale en un point de $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Situations compatibles avec la croissance`, prompt: r`Parmi les situations suivantes, lesquelles sont compatibles avec le fait que $f$ est dérivable et croissante sur un intervalle $I$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f'(a)=0$ pour un point $a\in I$.`, r`$f'(a)=-1$ pour un point $a\in I$.`, r`$f'(x)\ge 0$ pour tout $x\in I$.`, r`$f'(x)>0$ pour tout $x\in I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Plus grand entier pour une fonction croissante`, prompt: r`Soit $f(x)=x^3+ax^2+x$. Déterminer le plus grand entier $a$ tel que $f$ soit croissante sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Ligne de signe de la dérivée de x³ + 3x²`, prompt: r`Soit $f(x)=x^3+3x^2$ définie sur $\mathbb{R}$. Sa dérivée est $f'(x)=3x(x+2)$. Quelle ligne de signe correspond à $f'(x)$ ?`, type: "qcm", options: [r`$f'(x)>0$ sur $]-2\,;\,0[$, $f'(x)<0$ sur $]-\infty\,;\,-2[$ et sur $]0\,;\,+\infty[$.`, r`$f'(x)>0$ sur $]-\infty\,;\,-2[$ et sur $]0\,;\,+\infty[$, $f'(x)<0$ sur $]-2\,;\,0[$.`, r`$f'(x)>0$ sur $]-\infty\,;\,-2[$ et sur $]-2\,;\,0[$, $f'(x)<0$ sur $]0\,;\,+\infty[$.`, r`$f'(x)>0$ sur $\mathbb{R}$ tout entier.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Décroissance de 2x³ - 3x² sur [0 ; 1]`, prompt: r`Soit $f(x)=2x^3-3x^2$ définie sur $\mathbb{R}$. Montrer que $f$ est décroissante sur $[0\,;\,1]$, puis calculer $f'\left(\dfrac12\right)$ et vérifier la cohérence du signe.`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 5 },
    { title: r`Taux d'accroissement et signe de f'`, prompt: r`Soit $f$ dérivable et croissante sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout $a\in I$ et tout $h>0$ tel que $a+h\in I$, le taux $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul.`, r`Pour tout $a\in I$ et tout $h<0$ tel que $a+h\in I$, le taux $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul.`, r`Il est possible que $f'(a)=-1$ en un point $a\in I$.`, r`Il est possible que $f'(a)=0$ en un point $a\in I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Dérivée de x³ - 3x² + 3x - 1`, prompt: r`Soit $f(x)=x^3-3x^2+3x-1$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x+3", variable: "x" }, difficulty: 6 },
  ],
  "1re-derivation-p8-s2": [
    { title: r`Signe de f' de + à - en a`, prompt: r`Soit $f$ dérivable sur un intervalle $I$ et $a\in I$. Si $f'$ s'annule en $a$ en passant du signe $+$ au signe $-$, que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un minimum local en $a$.`, r`$f$ admet un maximum local en $a$.`, r`$f$ n'admet pas d'extremum local en $a$.`, r`$f$ est constante sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signe de f' de - à + en a`, prompt: r`Soit $f$ dérivable sur un intervalle $I$ et $a\in I$. Si $f'$ s'annule en $a$ en passant du signe $-$ au signe $+$, que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $a$.`, r`$f$ n'admet pas d'extremum local en $a$.`, r`$f$ est décroissante sur $I$.`, r`$f$ admet un minimum local en $a$.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Minimum local de x² - 6x + 5`, prompt: r`Soit $f(x)=x^2-6x+5$ définie sur $\mathbb{R}$. La fonction $f$ admet un extremum local. Calculer la valeur de cet extremum local.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Maximum local de -x² + 4x + 1`, prompt: r`Soit $f(x)=-x^2+4x+1$ définie sur $\mathbb{R}$. La fonction $f$ admet un extremum local. Calculer la valeur de cet extremum local.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Passage de + à - et nature de l'extremum`, prompt: r`Vrai ou faux : si $f'$ s'annule en $a$ en passant du signe $+$ au signe $-$, alors $f$ admet un minimum local en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur du minimum local de x³ - 3x²`, prompt: r`Soit $f(x)=x^3-3x^2$ définie sur $\mathbb{R}$. Calculer la valeur du minimum local de $f$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Lire une ligne de signe de f'`, prompt: r`Le signe de $f'(x)$ est positif sur $]-\infty\,;\,1[$, nul en $1$, et négatif sur $]1\,;\,+\infty[$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un minimum local en $1$.`, r`$f$ admet un maximum local en $1$.`, r`$f$ n'admet pas d'extremum local en $1$.`, r`$f$ est constante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Situations donnant un extremum local`, prompt: r`Dans lesquels des cas suivants peut-on affirmer que $f$ admet un extremum local en $a$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f'$ s'annule en $a$ en passant de $+$ à $-$.`, r`$f'$ s'annule en $a$ en passant de $-$ à $+$.`, r`$f'$ s'annule en $a$ sans changer de signe.`, r`$f'$ ne s'annule pas en $a$ mais change de signe.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Valeur du maximum local de -x³ + 3x²`, prompt: r`Soit $f(x)=-x^3+3x^2$ définie sur $\mathbb{R}$. Calculer la valeur du maximum local de $f$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Extremum local et extremum global`, prompt: r`Vrai ou faux : si $f'$ s'annule en $a$ en changeant de signe, alors $f(a)$ est toujours un extremum global de $f$ sur son ensemble de définition. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Valeur du maximum local de 2x³ - 3x² - 12x`, prompt: r`Soit $f(x)=2x^3-3x^2-12x$ définie sur $\mathbb{R}$. Calculer la valeur du maximum local de $f$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Extremums locaux de x⁴ - 2x²`, prompt: r`Soit $f(x)=x^4-2x^2$ définie sur $\mathbb{R}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $0$ et deux minima locaux en $-1$ et en $1$.`, r`$f$ admet un minimum local en $0$ et deux maxima locaux en $-1$ et en $1$.`, r`$f$ admet un seul extremum local, en $0$.`, r`$f$ n'admet aucun extremum local.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Extremum local de x⁴ - 4x³`, prompt: r`Soit $f(x)=x^4-4x^3$ définie sur $\mathbb{R}$. Après avoir étudié le signe de $f'(x)=4x^2(x-3)$, déterminer la valeur de l'extremum local de $f$.`, type: "numeric", answer: { type: "numeric", value: -27 }, difficulty: 4 },
    { title: r`Fonctions ayant un extremum local en 0`, prompt: r`Parmi les fonctions suivantes, lesquelles admettent un extremum local en $0$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto x^2$`, r`$x \mapsto x^3$`, r`$x \mapsto x^4$`, r`$x \mapsto -x^2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Minimum local de x + 4/x`, prompt: r`Soit $f(x)=x+\dfrac{4}{x}$ définie sur $]0\,;\,+\infty[$. Calculer la valeur du minimum local de $f$ sur cet intervalle.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Maximum local de x/(x² + 1)`, prompt: r`Soit $f(x)=\dfrac{x}{x^2+1}$ définie sur $\mathbb{R}$. Calculer la valeur du maximum local de $f$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Lire une ligne de signe avec deux changements`, prompt: r`Le signe de $f'(x)$ est négatif sur $]-\infty\,;\,-2[$, nul en $-2$, positif sur $]-2\,;\,3[$, nul en $3$, et négatif sur $]3\,;\,+\infty[$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $-2$ et un minimum local en $3$.`, r`$f$ admet deux maxima locaux.`, r`$f$ admet un minimum local en $-2$ et un maximum local en $3$.`, r`$f$ n'admet aucun extremum local.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Déterminer a et b à partir des extrema`, prompt: r`Soit $f(x)=x^3+ax^2+bx$. La dérivée $f'$ s'annule en changeant de signe en $0$ et en $2$. Déterminer $a$ et $b$, puis calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Extremums locaux et extremums globaux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ admet un maximum local en $a$.`, r`Si $f'$ s'annule en $a$ en passant de $-$ à $+$, alors $f$ admet un minimum local en $a$.`, r`Tout extremum local est un extremum global.`, r`Un extremum local n'est pas nécessairement un extremum global.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Expression de la dérivée de x³ - 3x² - 9x + 5`, prompt: r`Soit $f(x)=x^3-3x^2-9x+5$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x-9", variable: "x" }, difficulty: 6 },
  ],
  "1re-derivation-p8-s3": [
    { title: r`Annulation de la dérivée et extremum`, prompt: r`Soit $f$ une fonction dérivable en un réel $a$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f'(a)=0$ ne suffit pas pour avoir un extremum local en $a$.`, r`Si $f'(a)=0$, alors $f$ admet toujours un extremum local en $a$, que ce soit un maximum ou un minimum.`, r`Si $f'(a)=0$, alors $f$ est constante sur son ensemble de définition.`, r`Si $f'(a)=0$, alors $f$ admet toujours un maximum local en $a$, quelle que soit la fonction $f$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`f'(a) = 0 donne-t-il un extremum ?`, prompt: r`Vrai ou faux : si $f$ est dérivable et si $f'(a)=0$, alors $f$ admet un extremum local en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Dérivée de x⁵ en 0`, prompt: r`Soit $f(x)=x^5$ définie sur $\mathbb{R}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Extremum de x³ en 0`, prompt: r`Soit $f(x)=x^3$ définie sur $\mathbb{R}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $0$, car $f'(0)=0$ et $f$ change de signe en $0$.`, r`$f$ admet un minimum local en $0$, car $f$ est décroissante puis croissante autour de $0$.`, r`$f$ est décroissante sur $\mathbb{R}$, car sa dérivée $f'(x)=3x^2$ est négative ou nulle pour tout réel $x$.`, r`$f'(0)=0$ mais $f$ n'admet pas d'extremum local en $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Décroissance de 1/x sur les réels non nuls`, prompt: r`Vrai ou faux : la fonction $f(x)=\dfrac{1}{x}$ est strictement décroissante sur $\mathbb{R}^*$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Comparaison de f(2) et f(-2) pour 1/x`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $\mathbb{R}^*$. Calculer $f(2)-f(-2)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée négative de 1/x sur deux intervalles`, prompt: r`Soit $f(x)=\dfrac{1}{x}$. On a $f'(x)=-\dfrac{1}{x^2}<0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$. Que peut-on en conclure ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $\mathbb{R}^*$ tout entier, car sa dérivée est négative sur $\mathbb{R}^*$.`, r`$f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$.`, r`$f$ est strictement croissante sur $\mathbb{R}^*$, car $f(-1)=-1$ et $f(1)=1$.`, r`$f$ n'est décroissante sur aucun intervalle, car elle n'est pas définie en $0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée nulle en 0 sans extremum`, prompt: r`Parmi les fonctions suivantes, lesquelles vérifient $f'(0)=0$ sans admettre d'extremum local en $0$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto x^3$`, r`$x \mapsto x^4$`, r`$x \mapsto x^5$`, r`$x \mapsto x^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Minimum local de x⁴ en 0`, prompt: r`Vrai ou faux : pour $f(x)=x^4$, on a $f'(0)=0$ et $f$ admet un minimum local en $0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Annulation de la dérivée d'un cube translaté`, prompt: r`Soit $f(x)=x^3-3x^2+3x+2$ définie sur $\mathbb{R}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée de x³ + 3x² + 3x - 1`, prompt: r`Soit $f(x)=x^3+3x^2+3x-1$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+6*x+3", variable: "x" }, difficulty: 3 },
    { title: r`Tangente horizontale de x³ en 0`, prompt: r`Soit $f(x)=x^3$. On a $f'(0)=0$. Laquelle des affirmations suivantes est exacte ?`, type: "qcm", options: [r`La tangente en $0$ est horizontale, mais $f$ ne change pas de sens de variation en $0$.`, r`$f$ admet un maximum local en $0$, car $f'(0)=0$ et $f(x)\le f(0)$ pour tout réel $x$.`, r`$f$ admet un minimum local en $0$, car $f'(0)=0$ et $f(x)\ge f(0)$ pour tout réel $x$.`, r`$f$ change de sens de variation en $0$, donc $f$ admet un extremum local en $0$, qui est un minimum.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Affirmations vraies sur la fonction inverse`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x)=\dfrac{1}{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f'(x)=-\dfrac{1}{x^2}<0$ pour tout $x\ne 0$.`, r`$f$ est strictement décroissante sur $]-\infty\,;\,0[$.`, r`$f$ est strictement décroissante sur $]0\,;\,+\infty[$.`, r`$f$ est strictement décroissante sur $\mathbb{R}^*$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Croissance de -1/x sur deux intervalles`, prompt: r`Vrai ou faux : la fonction $f(x)=-\dfrac{1}{x}$ est strictement croissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Dérivée d'un cube translaté en 2`, prompt: r`Soit $f(x)=x^3-3x^2+3x$ définie sur $\mathbb{R}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus grand paramètre pour une dérivée positive ou nulle`, prompt: r`Soit $m$ un réel et $f(x)=x^3+mx^2+3x-1$. Déterminer la plus grande valeur de $m$ telle que $f'(x)\ge 0$ pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Dérivée positive ou nulle et annulation isolée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x)\ge 0$ pour tout réel $x$. Il existe un réel $a$ tel que $f'(a)=0$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet forcément un extremum local en $a$, puisque sa dérivée s'y annule.`, r`$f$ est constante sur $\mathbb{R}$, puisque sa dérivée s'annule au moins une fois en $a$.`, r`$f$ est croissante sur $\mathbb{R}$ et peut n'avoir aucun extremum local en $a$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$, puisque sa dérivée s'annule au point $a$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vraies affirmations sur les deux mises en garde`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f'(a)=0$, alors $f$ admet un extremum local en $a$.`, r`La fonction $x\mapsto x^3$ vérifie $f'(0)=0$ et n'admet pas d'extremum local en $0$.`, r`La fonction $x\mapsto \dfrac{1}{x}$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$.`, r`Si $f$ est dérivable et strictement décroissante sur un intervalle $I$, alors $f'(x)<0$ pour tout $x\in I$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Dérivée de (x + 1)³ - 3x`, prompt: r`Soit $f(x)=(x+1)^3-3x$. Développer $f(x)$, puis donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+6*x", variable: "x" }, difficulty: 6 },
    { title: r`Décroissance stricte avec une annulation isolée`, prompt: r`Vrai ou faux : si $f$ est dérivable sur un intervalle $I$, si $f'(x)\le 0$ pour tout $x\in I$ et si $f'(x)=0$ en un seul point de $I$, alors $f$ est strictement décroissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
  ],
  "1re-derivation-p9-s0": [
    { title: r`Formule de la dérivée d'un produit`, prompt: r`Pour deux fonctions $u$ et $v$ dérivables, quelle est la formule de la dérivée du produit $uv$ ?`, type: "qcm", options: [r`$u'v'$`, r`$u'v - uv'$`, r`$u'v + uv'$`, r`$\frac{u'}{v'}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Tester la fausse règle sur x au carré`, prompt: r`En prenant $u=v=x$, la règle $(uv)'=u'v'$ donnerait $(x^2)'=1$. Cette valeur $1$ est-elle correcte ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Dériver un cube composé`, prompt: r`Dériver la fonction $f(x)=(x^2+1)^3$ sur $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "6*x*(x^2+1)^2", variable: "x" }, difficulty: 1 },
    { title: r`Coefficient oublié dans une puissance affine`, prompt: r`La dérivée de $(3x-1)^4$ s'écrit $k(3x-1)^3$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Dérivabilité de la racine carrée en zéro`, prompt: r`La fonction $f(x)=\sqrt{x}$ est-elle dérivable en $0$ ?`, type: "qcm", options: [r`Oui, de nombre dérivé $0$`, r`Non, la tangente est verticale`, r`Oui, de nombre dérivé $1$`, r`Non, car $\sqrt{0}$ n'existe pas`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dériver un quotient de fonctions affines`, prompt: r`Dériver la fonction $f(x)=\frac{x+1}{x-1}$ sur $]1\,;\,+\infty[$ puis sur $]-\infty\,;\,1[$.`, type: "expression", answer: { type: "expression", expected: "-2/(x-1)^2", variable: "x" }, difficulty: 2 },
    { title: r`Formule de la dérivée d'un quotient`, prompt: r`Pour deux fonctions $u$ et $v$ dérivables avec $v \neq 0$, quelle est la formule de la dérivée de $\frac{u}{v}$ ?`, type: "qcm", options: [r`$\frac{u'v - uv'}{v^2}$`, r`$\frac{uv' - u'v}{v^2}$`, r`$\frac{u'v'}{v^2}$`, r`$\frac{u'}{v'}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de l'inverse en un point`, prompt: r`Soit $f(x)=\frac{1}{x}$ définie sur $\mathbb{R}^*$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 2 },
    { title: r`Dérivabilité de l'inverse en zéro`, prompt: r`La fonction $f(x)=\frac{1}{x}$ est-elle dérivable en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 3 },
    { title: r`Ensemble de dérivabilité d'une racine affine`, prompt: r`Pour $f(x)=\sqrt{2x+5}$, quel est l'ensemble de dérivabilité de $f$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]-\frac{5}{2}\,;\,+\infty[$`, r`$[-\frac{5}{2}\,;\,+\infty[$`, r`$]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dériver une racine carrée composée`, prompt: r`Dériver la fonction $f(x)=\sqrt{x^2+1}$ sur $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "x/sqrt(x^2+1)", variable: "x" }, difficulty: 3 },
    { title: r`Ordre du numérateur dans un quotient`, prompt: r`Pour $f(x)=\frac{2x+1}{x^2+1}$, quelle est l'expression correcte de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{-2x^2-2x+2}{(x^2+1)^2}$`, r`$\frac{2x^2+2x-2}{(x^2+1)^2}$`, r`$\frac{2x^2+2x+2}{(x^2+1)^2}$`, r`$\frac{2}{2x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`Soit $f(x)=x^2$. La tangente à la parabole au point d'abscisse $3$ a pour équation $y=f'(3)(x-3)+f(3)$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Annulation de la dérivée sans extremum`, prompt: r`La fonction $f(x)=x^3$ vérifie $f'(0)=0$. Le point d'abscisse $0$ est-il un extremum de $f$ sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
    { title: r`Dérivée négative sur R étoile`, prompt: r`Un élève écrit : « $f'<0$ sur $\mathbb{R}^*$ donc $f$ est décroissante sur $\mathbb{R}^*$. » Pour $f(x)=\frac{1}{x}$, pourquoi est-ce faux ?`, type: "qcm", options: [r`Parce que $f'$ est en fait positive sur $\mathbb{R}^*$`, r`Parce que $f$ n'est pas dérivable sur $\mathbb{R}^*$`, r`Parce que $\mathbb{R}^*$ n'est pas un intervalle : $f$ est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ séparément`, r`Parce que $f$ est croissante sur $\mathbb{R}^*$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dériver un produit avec une racine`, prompt: r`Dériver la fonction $f(x)=x\sqrt{x+1}$ sur $]-1\,;\,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "(3*x+2)/(2*sqrt(x+1))", variable: "x" }, difficulty: 4 },
    { title: r`Rôle de la ligne de la dérivée dans un tableau`, prompt: r`Dans un tableau de variations d'une fonction $f$, à quoi sert la ligne où figurent les signes de $f'$ ?`, type: "qcm", options: [r`À donner les valeurs des extremums de $f$`, r`À donner le sens de variation de $f$`, r`À donner les ordonnées des points de la courbe`, r`À donner l'ordonnée à l'origine de la tangente`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Conserver la condition après simplification`, prompt: r`Après avoir simplifié $f'(x)=\frac{2x(x-2)}{x^2}$ en $\frac{2(x-2)}{x}$, doit-on conserver la condition $x \neq 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 5 },
    { title: r`Erreur d'ordonnée à l'origine dans l'équation d'une tangente`, prompt: r`Pour $f(x)=x^2$, la tangente en $a=2$ a pour équation $y=f'(2)(x-2)+f(2)=4x-4$. Un élève écrit $y=f'(2)x+f(2)=4x+4$. Quelle erreur a-t-il commise ?`, type: "qcm", options: [r`Il a oublié que $f'(2)=0$`, r`Il a confondu $f(2)$ avec $f'(2)$`, r`Il a remplacé $x-2$ par $x+2$`, r`Il a pris $f(a)$ pour l'ordonnée à l'origine au lieu de $f(a)-af'(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur les pièges de la dérivation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La dérivée d'un produit est $(uv)' = u'v + uv'$`, r`Si $f'(a) = 0$, alors $f$ admet un extremum en $a$`, r`La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation $y = f'(a)(x-a) + f(a)$`, r`La fonction $x \mapsto \sqrt{x}$ est dérivable sur $[0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-derivation-p10-s0": [
    { title: r`Formule de la composée`, prompt: r`Soient $u$ dérivable sur un intervalle $I$ et $v$ dérivable sur un intervalle contenant $u(I)$. Quelle est la formule donnant la dérivée de $v \circ u$ ?`, type: "qcm", options: [r`$(v \circ u)'(x)=u'(x) \times v'(x)$`, r`$(v \circ u)'(x)=v'(x) \times u'(v(x))$`, r`$(v \circ u)'(x)=u'(x) \times v'(u(x))$`, r`$(v \circ u)'(x)=u'(x) \times v(u(x))$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Racine carrée d'une affine`, prompt: r`Soit $f$ la fonction définie sur $]-\frac13\,;\,+\infty[$ par $f(x)=\sqrt{3x+1}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Fonction extérieure ou intérieure`, prompt: r`Pour dériver $f=v \circ u$, on dérive d'abord la fonction ... (extérieure ou intérieure), puis on multiplie par la dérivée de l'autre. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["exterieure"] }, difficulty: 1 },
    { title: r`Puissance d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+1)^3$. Donner l'expression factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "6*x*(x^2+1)^2", variable: "x" }, difficulty: 1 },
    { title: r`Racine d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+1}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{x}{\sqrt{x^2+1}}$`, r`$\frac{2x}{\sqrt{x^2+1}}$`, r`$\frac{1}{2\sqrt{x^2+1}}$`, r`$\frac{x}{2\sqrt{x^2+1}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Carré d'un trinôme évalué en un point`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+2x-1)^2$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Quatrième puissance d'une affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(3x-2)^4$. Donner l'expression factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "12*(3*x-2)^3", variable: "x" }, difficulty: 2 },
    { title: r`Cinquième puissance d'une affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(2x+3)^5$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$5(2x+3)^4$`, r`$10(2x+3)^4$`, r`$2(2x+3)^4$`, r`$10(2x+3)^5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Condition de validité de $(\sqrt u)'$`, prompt: r`La formule $(\sqrt u)'=\frac{u'}{2\sqrt u}$ n'est valable que sur un intervalle où $u(x)$ est strictement ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["positive"] }, difficulty: 3 },
    { title: r`Dérivées exactes de composées`, prompt: r`Parmi les égalités suivantes, lesquelles sont exactes sur un intervalle bien choisi ?`, type: "multi", options: [r`$(\sqrt{x^2+1})'=\frac{x}{\sqrt{x^2+1}}$`, r`$((x^2+1)^3)'=3(x^2+1)^2$`, r`$((2x+1)^4)'=8(2x+1)^3$`, r`$(\sqrt{5x+1})'=\frac{5}{\sqrt{5x+1}}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Produit de $x$ par une racine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x\sqrt{x^2+1}$. Calculer $f'(\sqrt{3})$.`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 3 },
    { title: r`Produit $x(2x+1)^3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x(2x+1)^3$. Donner l'expression factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x+1)^2*(8*x+1)", variable: "x" }, difficulty: 3 },
    { title: r`Tangente à la courbe de $\sqrt{3x^2+2}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\sqrt{3x^2+2}$. Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $1$ ?`, type: "qcm", options: [r`$y=\frac{3}{\sqrt5}x+\frac{2}{\sqrt5}$`, r`$y=\frac{3}{\sqrt5}x+\sqrt5$`, r`$y=\frac{6}{\sqrt5}x+\frac{2}{\sqrt5}$`, r`$y=\frac{3}{\sqrt5}x+\frac{3}{\sqrt5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de $\sqrt{x^2-2x+2}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2-2x+2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$.`, r`$f'(x)=\frac{x-1}{\sqrt{x^2-2x+2}}$`, r`$f'(1)=0$`, r`$f'(0)=\frac{1}{\sqrt2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre sous une racine`, prompt: r`Soit $a$ un réel tel que la fonction $f$ définie par $f(x)=\sqrt{x^2+ax+1}$ soit dérivable sur $\mathbb{R}$. Déterminer la valeur de $a$ telle que $f'(0)=\frac12$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Zéros de la dérivée de $x^2\sqrt{x+1}$`, prompt: r`Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par $f(x)=x^2\sqrt{x+1}$. Combien de solutions l'équation $f'(x)=0$ admet-elle sur $]-1\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Tangente à la courbe de $\sqrt{x^2+3x+4}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+3x+4}$. Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $0$ ?`, type: "qcm", options: [r`$y=\frac32 x+2$`, r`$y=\frac34 x+4$`, r`$y=\frac34 x$`, r`$y=\frac34 x+2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Puissance $n$-ième d'un trinôme`, prompt: r`Soit $n$ un entier naturel non nul et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+1)^n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=2nx(x^2+1)^{n-1}$`, r`$f'(x)=n(x^2+1)^{n-1}$`, r`$f'(1)=n \times 2^n$`, r`$f'(0)=2n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Quotient $x$ sur racine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x}{\sqrt{x^2+1}}$. Calculer $f'(\sqrt{3})$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 6 },
    { title: r`Produit de $\sqrt{x}$ par une affine`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\sqrt{x}(x-1)$. Donner l'expression de $f'(x)$ pour $x>0$.`, type: "expression", answer: { type: "expression", expected: "(3*x-1)/(2*sqrt(x))", variable: "x" }, difficulty: 6 },
  ],
  "1re-derivation-p10-s1": [
    { title: r`Définition de la dérivée seconde`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Quelle est la définition de la dérivée seconde $f''$ ?`, type: "qcm", options: [r`$f''=(f')'$`, r`$f''=2f'$`, r`$f''=(f')^2$`, r`$f''=f \times f'$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée seconde d'un trinôme cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+2x^2-5x+1$. Calculer $f''(1)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Expression de la dérivée seconde`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+x$. Donner l'expression développée et réduite de $f''(x)$.`, type: "expression", answer: { type: "expression", expected: "6*x-6", variable: "x" }, difficulty: 1 },
    { title: r`Signe de $f''$ et convexité`, prompt: r`Si pour tout $x$ d'un intervalle $I$, $f''(x) \ge 0$, alors la fonction $f$ est ... sur $I$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["convexe"] }, difficulty: 1 },
    { title: r`Dérivée seconde de l'inverse`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\frac1x$. Quelle est l'expression de $f''(x)$ ?`, type: "qcm", options: [r`$-\frac{2}{x^3}$`, r`$\frac{2}{x^3}$`, r`$\frac{1}{x^3}$`, r`$\frac{2}{x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée seconde d'un degré quatre`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^4-2x^3+x$. Calculer $f''(2)$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`Seconde dérivée d'un polynôme de degré trois`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=2x^3-3x^2+4x-1$. Donner l'expression développée et réduite de $f''(x)$.`, type: "expression", answer: { type: "expression", expected: "12*x-6", variable: "x" }, difficulty: 2 },
    { title: r`Position de la parabole par rapport à sa tangente`, prompt: r`Soit $f(x)=x^2$ et $a$ un réel. La tangente à la parabole au point d'abscisse $a$ a pour équation $y=2ax-a^2$. Quelle égalité montre que la courbe est au-dessus de cette tangente ?`, type: "qcm", options: [r`$x^2-(2ax-a^2)=a^2 \ge 0$`, r`$x^2-(2ax-a^2)=-(x-a)^2 \ge 0$`, r`$x^2-(2ax-a^2)=(x-a)^2 \ge 0$`, r`$x^2-(2ax-a^2)=x^2+a^2 \ge 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vocabulaire du signe de $f''$`, prompt: r`Dire que $f$ est convexe sur $I$ revient à dire que $f''(x) \ge 0$ pour tout $x \in I$, c'est-à-dire que $f''$ est ... ou nulle sur $I$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["positive"] }, difficulty: 3 },
    { title: r`Fonctions convexes`, prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x)=x^2$ sur $\mathbb{R}$`, r`$f(x)=\frac1x$ sur $]0\,;\,+\infty[$`, r`$f(x)=-x^2$ sur $\mathbb{R}$`, r`$f(x)=x^3$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Écart entre l'hyperbole et sa tangente`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\frac1x$. La tangente à la courbe au point d'abscisse $2$ a pour équation $y=-\frac{x}{4}+1$. Calculer l'écart $f(1)-\left(-\frac{1}{4}+1\right)$ et vérifier qu'il est positif.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Intervalle de convexité de $x^3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3$. Sur quel intervalle $f$ est-elle convexe ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[0\,;\,+\infty[$`, r`$]-\infty\,;\,0]$`, r`$[1\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée seconde d'un degré quatre`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=3x^4-2x^3+5x$. Donner l'expression développée et réduite de $f''(x)$.`, type: "expression", answer: { type: "expression", expected: "36*x^2-12*x", variable: "x" }, difficulty: 4 },
    { title: r`Étude complète d'un degré trois`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-6x^2+5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f''(x)=6x-12$`, r`$f$ est convexe sur $[2\,;\,+\infty[$`, r`$f$ est convexe sur $\mathbb{R}$`, r`$f''(2)=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nombre de points d'inflexion`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^4-2x^2$. Combien de points la courbe de $f$ admet-elle là où $f''$ s'annule en changeant de signe ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Paramètre pour une convexité globale`, prompt: r`Soit $a$ un entier relatif et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^4+ax^3+x^2$. Quel est le plus grand entier relatif $a$ tel que $f$ soit convexe sur $\mathbb{R}$ tout entier ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+1$. Sa courbe admet un unique point d'inflexion, d'abscisse $a$ telle que $f''$ s'annule en changeant de signe. Calculer l'ordonnée $f(a)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Ensemble de convexité d'un degré quatre`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^4-2x^2$. Sur quel ensemble $f$ est-elle convexe ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[-\frac{1}{\sqrt3}\,;\,\frac{1}{\sqrt3}]$`, r`$[0\,;\,+\infty[$`, r`$]-\infty\,;\,-\frac{1}{\sqrt3}] \cup [\frac{1}{\sqrt3}\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Propriétés globales d'une fonction convexe`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$, telle que $f''(x) \ge 0$ pour tout $x \in I$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous $x,y \in I$ et tout $t \in [0\,;\,1]$, $f(tx+(1-t)y) \le t f(x)+(1-t)f(y)$.`, r`La courbe de $f$ est située au-dessus de chacune de ses tangentes.`, r`Pour tous $x,y \in I$, $f\left(\frac{x+y}{2}\right) \le \frac{f(x)+f(y)}{2}$.`, r`La fonction $f$ est décroissante sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Minimum de la dérivée seconde`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x^4}{12}-\frac{x^3}{6}+\frac{x^2}{2}$. Déterminer le minimum de $f''(x)$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 6 },
  ],
  "1re-derivation-p10-s2": [
    { title: r`Formule de dérivation des puissances négatives`, prompt: r`Soit $n$ un entier tel que $n \ge 1$ et $x$ un réel non nul. À quoi est égale la dérivée de $x^{-n}$ ?`, type: "qcm", options: [r`$-n\,x^{-n-1}$`, r`$n\,x^{-n-1}$`, r`$-n\,x^{-n+1}$`, r`$-n\,x^{n-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de l'inverse d'une puissance quatrième`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^4}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Règle de dérivation et exposants négatifs`, prompt: r`La règle « $n$ fois, exposant diminué de $1$ » reste-t-elle vraie pour les exposants entiers négatifs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $x^{-3}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^3}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-3/x^4", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de l'inverse d'un carré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{2}{x^3}$`, r`$-\frac{1}{x^3}$`, r`$-\frac{2}{x^3}$`, r`$-\frac{2}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Puissance négative évaluée en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^3}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.1875 }, difficulty: 2 },
    { title: r`Somme d'une affine et d'une puissance négative`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=x+\frac{1}{x^2}$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1-2/x^3", variable: "x" }, difficulty: 2 },
    { title: r`Somme de deux puissances négatives`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^2}+\frac{1}{x}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{2}{x^3}+\frac{1}{x^2}$`, r`$-\frac{2}{x^3}-\frac{1}{x^2}$`, r`$-\frac{2}{x^3}-\frac{1}{x}$`, r`$-\frac{1}{x^3}-\frac{2}{x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Signe de la dérivée pour $x>0$`, prompt: r`Pour $n \ge 1$ et $x>0$, la dérivée de $x^{-n}$, égale à $-\frac{n}{x^{n+1}}$, est-elle positive ou négative ? Répondre par « positif » ou « négatif ».`, type: "short", answer: { type: "short", accepted: ["negatif"] }, difficulty: 3 },
    { title: r`Dérivées de puissances négatives`, prompt: r`Parmi les égalités suivantes, lesquelles sont exactes pour $x \ne 0$ ?`, type: "multi", options: [r`$(x^{-4})'=-4x^{-5}$`, r`$\left(\frac{1}{x^2}\right)'=\frac{2}{x^3}$`, r`$(x^{-1})'=-\frac{1}{x^2}$`, r`$(x^{-3})'=-3x^{-2}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\frac{1}{x^2}$. La tangente à la courbe de $f$ au point d'abscisse $2$ coupe l'axe des ordonnées en un point. Quelle est l'ordonnée de ce point ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Simplifier avant de dériver un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{x+1}{x^2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{x+2}{x^3}$`, r`$-\frac{x-2}{x^3}$`, r`$-\frac{x+2}{x^3}$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Différence de deux puissances négatives`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^3}-\frac{1}{x}$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-3/x^4+1/x^2", variable: "x" }, difficulty: 4 },
    { title: r`Étude de l'inverse d'un carré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R} \setminus \{0\}$.`, r`$f'(x)=-\frac{2}{x^3}$`, r`$f'(x)=-\frac{2}{x}$`, r`$f'(-1)=2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver l'exposant à partir de la dérivée`, prompt: r`Soit $n \ge 1$ un entier et $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=x^{-n}$. Déterminer l'entier $n$ tel que $f'(2)=-\frac{3}{16}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Minimum de $x^2+\frac{2}{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=x^2+\frac{2}{x}$. Déterminer le minimum de $f$ sur $]0\,;\,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Tangentes passant par un point extérieur`, prompt: r`Combien de tangentes à la courbe de $f(x)=\frac1x$ (définie sur $\mathbb{R} \setminus \{0\}$) passent par le point $A(0\,;\,2)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Variations de $x+\frac1x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=x+\frac1x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=1-\frac{1}{x^2}$`, r`$f'(1)=0$`, r`$f$ est décroissante sur $]0\,;\,1]$.`, r`$f'(x)>0$ pour tout $x \in ]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Tangentes passant par $A(0\,;\,3)$`, prompt: r`Combien de tangentes à la courbe de $f(x)=\frac{1}{x^2}$ (définie sur $\mathbb{R} \setminus \{0\}$) passent par le point $A(0\,;\,3)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Tangente parallèle à une droite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac{1}{x^2}$. Quelle est l'abscisse du point de la courbe de $f$ en lequel la tangente est parallèle à la droite d'équation $y=2x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "1re-derivation-p10-s3": [
    { title: r`Ensemble de définition d'un quotient`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{x^2-1}{x-1}$. Quel est son ensemble de définition ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{-1\}$`, r`$\mathbb{R} \setminus \{1\}$`, r`$]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Simplifier puis évaluer la dérivée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x)=\frac{x^3-8}{x-2}$. Calculer $f'(3)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Simplifier un quotient cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x)=\frac{x^3+1}{x+1}$. Donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x-1", variable: "x" }, difficulty: 1 },
    { title: r`Valeur interdite après simplification`, prompt: r`Pour $f(x)=\frac{(x-1)(x+3)}{(x-1)^2}$, la simplification de $f(x)$ en $\frac{x+3}{x-1}$ n'est valable que pour $x \ne \ldots$. Donner la valeur interdite.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Ce que l'on peut affirmer après simplification`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{x^2-1}{x-1}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est la fonction affine $x \mapsto x+1$ sur $\mathbb{R}$.`, r`$f$ est la fonction affine $x \mapsto x+1$ sur $\mathbb{R} \setminus \{1\}$.`, r`$f$ n'est dérivable sur aucun intervalle.`, r`$f'(x)=0$ pour tout $x \ne 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Quotient cubique évalué en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{3\}$ par $f(x)=\frac{x^3-27}{x-3}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Dériver après avoir simplifié`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x)=\frac{(x-1)(x+3)}{(x-1)^2}$. Donner l'expression simplifiée de $f'(x)$ pour $x \ne 1$.`, type: "expression", answer: { type: "expression", expected: "-4/(x-1)^2", variable: "x" }, difficulty: 2 },
    { title: r`Dérivée de l'inverse d'un carré`, prompt: r`Soit $u$ une fonction dérivable et strictement positive sur un intervalle $I$. Quelle est la dérivée de $f(x)=\frac{1}{u(x)^2}$ ?`, type: "qcm", options: [r`$-\frac{2u'}{u^4}$`, r`$\frac{2u'}{u^3}$`, r`$-\frac{2u'}{u^3}$`, r`$-\frac{2uu'}{u^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Exposant du dénominateur`, prompt: r`Pour $f(x)=\frac{1}{u(x)^2}$, on obtient $f'(x)=\frac{-2u'(x)}{u(x)^n}$. Donner l'entier $n$.`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 3 },
    { title: r`Domaine et dérivée d'un quotient simplifié`, prompt: r`Soit $f(x)=\frac{x^2-1}{x-1}$ et $g(x)=x+2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$.`, r`$f$ vérifie $f'(x)=1$ pour tout $x \ne 1$.`, r`$f$ et $g$ ont la même dérivée sur $\mathbb{R}$.`, r`La courbe de $x \mapsto \frac{x^2-4}{x-2}$ est la droite d'équation $y=x+2$ privée du point $(2\,;\,4)$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Quotient cubique à simplifier`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x)=\frac{x^3-x^2-4x+4}{x-1}$. Calculer $f'(3)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Quotient de deux différences de cubes`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$ par $f(x)=\frac{x^3-1}{x^2-1}$. Donner l'expression simplifiée de $f'(x)$ pour $x \notin \{-1\,;\,1\}$.`, type: "expression", answer: { type: "expression", expected: "(x^2+2*x)/(x+1)^2", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de l'inverse d'un carré affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-\frac12\}$ par $f(x)=\frac{1}{(2x+1)^2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$-\frac{4}{(2x+1)^3}$`, r`$-\frac{4}{(2x+1)^4}$`, r`$-\frac{2}{(2x+1)^3}$`, r`$\frac{4}{(2x+1)^3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude complète après simplification`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{x^2-3x+2}{x^2-1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$.`, r`Pour tout $x \in \mathbb{R} \setminus \{-1\,;\,1\}$, $f(x)=\frac{x-2}{x+1}$.`, r`Pour tout $x \in \mathbb{R} \setminus \{-1\,;\,1\}$, $f'(x)=\frac{3}{(x+1)^2}$.`, r`$f'(0)=-3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre pour une tangente horizontale`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x)=\frac{x^2+ax+1}{x-1}$. La courbe de $f$ admet une tangente horizontale au point d'abscisse $2$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Identifier un quotient par sa forme simplifiée`, prompt: r`Soit $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x)=\frac{x^3-2x^2+ax+b}{x-1}$. On veut que $f(x)=x^2-x+2$ pour tout $x \ne 1$. Déterminer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Simplification d'un quotient de degré trois`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\,;\,1\}$ par $f(x)=\frac{x^3-2x^2-x+2}{x^2+x-2}$. Donner l'expression simplifiée de $f'(x)$ pour $x \notin \{-2\,;\,1\}$.`, type: "expression", answer: { type: "expression", expected: "(x^2+4*x)/(x+2)^2", variable: "x" }, difficulty: 5 },
    { title: r`Inverse d'un carré de trinôme`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{1}{(x^2-1)^2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le domaine de définition de $f$ est $\mathbb{R} \setminus \{-1\,;\,1\}$.`, r`Pour tout $x \ne \pm 1$, $f'(x)=\frac{-4x}{(x^2-1)^3}$.`, r`Pour tout $x \ne \pm 1$, $f'(x)=\frac{-4x}{(x^2-1)^4}$.`, r`$f'(2)=-\frac{8}{27}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Courbe privée de deux points`, prompt: r`Soit $f$ la fonction définie par $f(x)=\frac{x^3-4x}{x^2-2x}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est définie sur $\mathbb{R} \setminus \{2\}$.`, r`Pour tout $x \in \mathbb{R} \setminus \{0\,;\,2\}$, $f(x)=x+2$ et $f'(x)=1$.`, r`$f$ est la fonction affine $x \mapsto x+2$ sur $\mathbb{R}$.`, r`La courbe de $f$ est la droite d'équation $y=x+2$ privée du seul point de coordonnées $(2\,;\,4)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Somme des ordonnées de deux points exclus`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$ par $f(x)=\frac{x^3-2x^2-x+2}{x^2-1}$. Sa courbe est une droite privée de deux points. Calculer la somme des ordonnées de ces deux points.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
  ],
  "1re-derivation-p10-s4": [
    { title: r`Traduction de $f'(a)=L$ en quantificateurs`, prompt: r`Soit $f$ une fonction définie au voisinage de $a$. Quelle écriture quantifiée signifie exactement que $f$ est dérivable en $a$ de nombre dérivé $L$ ?`, type: "qcm", options: [r`$\exists \varepsilon>0,\ \forall \delta>0,\ \forall h,\ 0<|h|<\delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$`, r`$\forall \varepsilon>0,\ \forall \delta>0,\ \forall h,\ 0<|h|<\delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$`, r`$\forall \varepsilon>0,\ \exists \delta>0,\ \forall h,\ 0<|h|<\delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$`, r`$\forall \varepsilon>0,\ \exists \delta>0,\ \forall h,\ |h|<\delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite du taux d'accroissement de $x^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Calculer la limite quand $h$ tend vers $0$ de $\frac{f(2+h)-f(2)}{h}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Caractère local de la dérivabilité`, prompt: r`La dérivabilité en $a$ est une propriété ... : seule compte le comportement de $f$ au voisinage immédiat de $a$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["locale"] }, difficulty: 1 },
    { title: r`Retrouver $f'$ par la limite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+3x$. En calculant la limite du taux d'accroissement en $x$, donner l'expression développée et réduite de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x+3", variable: "x" }, difficulty: 1 },
    { title: r`Signification du nombre dérivé`, prompt: r`Soit $f$ une fonction définie au voisinage de $a$ et $L$ un réel. Quelle affirmation est équivalente à $f'(a)=L$ ?`, type: "qcm", options: [r`Le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ est défini pour tout $h \ne 0$ et vaut $L$.`, r`Le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ tend vers $L$ quand $h$ tend vers $0$.`, r`$f(a+h)=f(a)$ pour tout $h$ assez petit.`, r`$f$ est définie en $a$ seulement.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taux d'accroissement de $x^3$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3$. Calculer la limite quand $h$ tend vers $0$ de $\frac{f(1+h)-f(1)}{h}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Dérivée de la racine par la limite`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\sqrt{x}$. En utilisant le taux d'accroissement en $x>0$, donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/(2*sqrt(x))", variable: "x" }, difficulty: 2 },
    { title: r`Rôle de $\delta$ dans la définition`, prompt: r`Dans la définition quantifiée de $f'(a)=L$, quel est le rôle de $\delta$ ?`, type: "qcm", options: [r`$\delta$ dépend de $\varepsilon$ et donne un voisinage de $a$ dans lequel le taux d'accroissement reste proche de $L$.`, r`$\delta$ est un réel fixé une fois pour toutes, indépendant de $\varepsilon$.`, r`$\delta$ est la valeur de la limite $L$.`, r`$\delta$ doit être strictement négatif.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Voisinage immédiat du point`, prompt: r`Pour montrer que $f$ est dérivable en $a$, on étudie le comportement de $f$ au ... immédiat de $a$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["voisinage"] }, difficulty: 3 },
    { title: r`Dérivabilité en un point`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables au point indiqué ?`, type: "multi", options: [r`$f(x)=|x|$ en $a=0$`, r`$f(x)=x^2$ en $a=3$`, r`$f(x)=\sqrt{x}$ en $a=0$`, r`$f(x)=\frac1x$ en $a=2$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Puissance cinquième et limite`, prompt: r`Calculer $\lim_{h \to 0}\frac{(1+h)^5-1}{h}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Dérivée de l'inverse par la limite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x)=\frac1x$. En utilisant le taux d'accroissement en $a \ne 0$, donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-1/x^2", variable: "x" }, difficulty: 3 },
    { title: r`Propriété locale de la dérivée`, prompt: r`Soit $f$ et $g$ deux fonctions qui coïncident sur un intervalle ouvert contenant $a$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f'(a)$ dépend des valeurs de $f$ loin de $a$.`, r`Si $f$ est dérivable en $a$, alors $g$ est dérivable en $a$ et $f'(a)=g'(a)$.`, r`$f$ est dérivable en $a$ si et seulement si $f$ est définie sur $\mathbb{R}$.`, r`$f(a)=0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taux d'accroissement d'un carré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $h \ne 0$, le taux d'accroissement en $a$ vaut $2a+h$.`, r`$f'(a)=2a$.`, r`$f'(a)=a^2$.`, r`Le taux d'accroissement en $a$ tend vers $2a$ quand $h$ tend vers $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite d'un taux d'accroissement fractionnaire`, prompt: r`Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par $f(x)=\frac{x}{x+1}$. Calculer la limite quand $h$ tend vers $0$ de $\frac{f(1+h)-f(1)}{h}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Tangente parallèle à l'axe des abscisses`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x$, et $a$ la plus grande abscisse telle que la tangente à la courbe de $f$ au point d'abscisse $a$ soit parallèle à l'axe des abscisses. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite par multiplication par le conjugué`, prompt: r`Calculer $\lim_{h \to 0}\frac{\sqrt{16+h}-4}{h}$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 5 },
    { title: r`Taux d'accroissement de l'inverse`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\frac1x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $a>0$ et tout $h$ tel que $a+h>0$, le taux d'accroissement en $a$ vaut $-\frac{1}{a(a+h)}$.`, r`Pour tout $a>0$, $f'(a)=-\frac{1}{a^2}$.`, r`Pour tout $a>0$, $f'(a)=\frac{1}{a^2}$.`, r`$f'(1)=-1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Paramètre pour un nombre dérivé nul`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+ax$. Déterminer $a$ tel que $\lim_{h \to 0}\frac{f(1+h)-f(1)}{h}=0$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Dérivée en $0$ de $x\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=x\sqrt{x}$. Que vaut $f'(0)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\frac12$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-derivation-p10-s5": [
    { title: r`Tangente à la parabole en $a$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $a$ ?`, type: "qcm", options: [r`$y=2ax-a^2$`, r`$y=2ax+a^2$`, r`$y=ax-a^2$`, r`$y=2ax$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Pente de la tangente en $3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Quelle est la pente de la tangente à la courbe de $f$ au point d'abscisse $3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Condition de coïncidence de deux droites`, prompt: r`Pour deux droites d'équations $y=mx+p$ et $y=m'x+p'$, elles coïncident si et seulement si $m=m'$ et si elles ont la même ... à l'origine. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["ordonnee"] }, difficulty: 1 },
    { title: r`Équation de la tangente en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. La tangente à la courbe de $f$ au point d'abscisse $2$ a pour équation $y=T(x)$. Donner l'expression de $T(x)$.`, type: "expression", answer: { type: "expression", expected: "4*x-4", variable: "x" }, difficulty: 1 },
    { title: r`Pente de la tangente à l'hyperbole en $2$`, prompt: r`Soit $g$ la fonction définie sur $]0\,;\,+\infty[$ par $g(x)=\frac1x$. Quel est le coefficient directeur de la tangente à la courbe de $g$ au point d'abscisse $2$ ?`, type: "qcm", options: [r`$-4$`, r`$-\frac14$`, r`$\frac14$`, r`$-\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente en $1$`, prompt: r`Soit $g$ la fonction définie sur $]0\,;\,+\infty[$ par $g(x)=\frac1x$. La tangente à la courbe de $g$ au point d'abscisse $1$ coupe l'axe des ordonnées en un point. Quelle est l'ordonnée de ce point ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation de la tangente à l'hyperbole en $2$`, prompt: r`Soit $g$ la fonction définie sur $]0\,;\,+\infty[$ par $g(x)=\frac1x$. La tangente à la courbe de $g$ au point d'abscisse $2$ a pour équation $y=T(x)$. Donner l'expression de $T(x)$.`, type: "expression", answer: { type: "expression", expected: "-x/4+1", variable: "x" }, difficulty: 2 },
    { title: r`Système d'une tangente commune`, prompt: r`On cherche une tangente commune à la parabole d'équation $y=x^2$ (point de contact d'abscisse $a$) et à l'hyperbole d'équation $y=\frac1x$ sur $]0\,;\,+\infty[$ (point de contact d'abscisse $b>0$). Quel système vérifient $a$ et $b$ ?`, type: "qcm", options: [r`$2a=-\frac{1}{b^2}$ et $-a^2=\frac{2}{b}$`, r`$2a=\frac{1}{b^2}$ et $-a^2=\frac{2}{b}$`, r`$2a=-\frac{1}{b^2}$ et $a^2=\frac{2}{b}$`, r`$2a=-\frac{1}{b}$ et $-a^2=\frac{2}{b}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe de la pente de la tangente à l'hyperbole`, prompt: r`Pour $g(x)=\frac1x$ sur $]0\,;\,+\infty[$ et $b>0$, le coefficient directeur de la tangente en $b$, égal à $-\frac{1}{b^2}$, est strictement ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["negatif"] }, difficulty: 3 },
    { title: r`Droites tangentes à une parabole`, prompt: r`Parmi les droites suivantes, lesquelles sont tangentes à la parabole d'équation $y=x^2$ ?`, type: "multi", options: [r`$y=2x-1$`, r`$y=-2x-1$`, r`$y=x-1$`, r`$y=4x-4$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Tangente commune à deux paraboles`, prompt: r`Soit $f(x)=x^2$ et $g(x)=x^2-2x+2$. Les courbes de $f$ et $g$ admettent une tangente commune, tangente à celle de $f$ au point d'abscisse $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Intersection de la tangente avec l'axe des abscisses`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. La tangente à la courbe de $f$ au point d'abscisse $a$ (avec $a \ne 0$) coupe l'axe des abscisses au point d'abscisse $x_0$. Donner l'expression de $x_0$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a/2", variable: "a" }, difficulty: 3 },
    { title: r`Nombre de tangentes communes sur $\mathbb{R}^*$`, prompt: r`Combien de tangentes communes la parabole d'équation $y=x^2$ et l'hyperbole d'équation $y=\frac1x$ (définie sur $\mathbb{R} \setminus \{0\}$) admettent-elles ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`une infinité`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyse d'un système sans solution positive`, prompt: r`On cherche une tangente commune à la parabole $y=x^2$ (contact en $a$) et à l'hyperbole $y=\frac1x$ restreinte à $]0\,;\,+\infty[$ (contact en $b>0$). Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système vérifié par $a$ et $b$ conduit à $b^3=-\frac18$.`, r`La résolution donne $b=-\frac12$, ce qui est incompatible avec $b>0$.`, r`Il n'existe aucune tangente commune à la parabole et à cette branche de l'hyperbole.`, r`La droite $y=-4x-4$ est une tangente commune à la parabole et à l'hyperbole sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tangente commune à deux paraboles décalées`, prompt: r`Soit $f(x)=x^2$ et $g(x)=x^2-4x+5$. Les courbes de $f$ et $g$ admettent une tangente commune, tangente à celle de $f$ au point d'abscisse $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Somme des ordonnées à l'origine`, prompt: r`Soit $f(x)=x^2$ et $g(x)=2x^2-2$. Les deux paraboles admettent deux tangentes communes. Calculer la somme de leurs ordonnées à l'origine.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
    { title: r`Équation de l'unique tangente commune`, prompt: r`Soit $f(x)=x^2$ et $g(x)=\frac1x$ définie sur $\mathbb{R} \setminus \{0\}$. Les courbes de $f$ et $g$ admettent une unique tangente commune, d'équation $y=T(x)$. Donner l'expression de $T(x)$.`, type: "expression", answer: { type: "expression", expected: "-4*x-4", variable: "x" }, difficulty: 5 },
    { title: r`Deux tangentes communes à deux paraboles`, prompt: r`Soit $f(x)=x^2$ et $g(x)=2x^2-2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La droite $y=4x-4$ est tangente commune aux deux paraboles.`, r`La droite $y=-4x-4$ est tangente commune aux deux paraboles.`, r`Les abscisses des points de contact sur la parabole de $f$ sont $2$ et $-2$.`, r`Il existe une troisième tangente commune aux deux paraboles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Tangentes passant par un point extérieur`, prompt: r`Combien de tangentes à la parabole d'équation $y=x^2$ passent par le point $A(1\,;\,-3)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Aucune tangente commune sur la branche positive`, prompt: r`Que peut-on dire des tangentes communes à la parabole $y=x^2$ et à l'hyperbole $y=\frac1x$ restreinte à $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`Il n'en existe aucune, car le système conduit à $b=-\frac12$, incompatible avec $b>0$.`, r`Il en existe exactement une, d'équation $y=-4x-4$.`, r`Il en existe exactement deux.`, r`Il en existe une infinité.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-derivation-p11-s0": [
    { title: r`Définition du nombre dérivé`, prompt: r`Soit $f$ une fonction définie sur un intervalle contenant $a$. Le nombre dérivé $f'(a)$ est, lorsqu'elle existe, la limite finie de :`, type: "qcm", options: [r`$\frac{f(a+h)-f(a)}{h}$ lorsque $h$ tend vers $0$`, r`$\frac{f(a+h)-f(a)}{a}$ lorsque $h$ tend vers $0$`, r`$\frac{f(a+h)+f(a)}{h}$ lorsque $h$ tend vers $0$`, r`$f(a+h)-f(a)$ lorsque $h$ tend vers $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre dérivé de la fonction carré en 3`, prompt: r`Soit $f(x) = x^2$. Calculer le nombre dérivé $f'(3)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Dérivabilité et continuité`, prompt: r`Si une fonction $f$ est dérivable en un réel $a$, est-elle nécessairement continue en $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Approximation affine d'une valeur`, prompt: r`Soit $f$ une fonction dérivable en $a$ telle que $f(a) = 5$ et $f'(a) = 3$. En utilisant l'approximation affine, donner une valeur approchée de $f(a+0,1)$.`, type: "numeric", answer: { type: "numeric", value: 5.3 }, difficulty: 1 },
    { title: r`Équation de la tangente à une parabole`, prompt: r`Soit $f(x) = x^2$. Donner l'expression du membre de droite de l'équation de la tangente à la courbe de $f$ au point d'abscisse $1$, c'est-à-dire l'expression de $y$ en fonction de $x$ sous la forme $y = \ldots$`, type: "expression", answer: { type: "expression", expected: "2*x-1", variable: "x" }, difficulty: 2 },
    { title: r`Nombre dérivé de la fonction cube en 2`, prompt: r`Soit $f(x) = x^3$. Calculer le nombre dérivé $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Tangente à la courbe de la fonction cube`, prompt: r`Soit $f(x) = x^3$. Donner l'expression de $y$ en fonction de $x$ dans l'équation de la tangente à la courbe de $f$ au point d'abscisse $1$.`, type: "expression", answer: { type: "expression", expected: "3*x-2", variable: "x" }, difficulty: 2 },
    { title: r`Caractériser une tangente verticale`, prompt: r`La courbe représentative d'une fonction $f$ admet une tangente verticale au point d'abscisse $a$ lorsque :`, type: "qcm", options: [r`le taux d'accroissement entre $a$ et $a+h$ tend vers un réel fini`, r`le taux d'accroissement entre $a$ et $a+h$ tend vers $+\infty$ ou $-\infty$`, r`$f'(a) = 0$`, r`$f$ n'est pas continue en $a$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Approximation affine de $(3,02)^2$`, prompt: r`En utilisant l'approximation affine de $f(x) = x^2$ en $a = 3$, donner une valeur approchée de $f(3,02)$.`, type: "numeric", answer: { type: "numeric", value: 9.12 }, difficulty: 3 },
    { title: r`Continuité et dérivabilité : vrai ou faux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`La fonction $f(x) = \lvert x \rvert$ est continue en $0$ mais n'est pas dérivable en $0$.`, r`Si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Tangente verticale de la fonction racine carrée en 0`, prompt: r`Soit $f(x) = \sqrt{x}$ définie sur $[0\,;\,+\infty[$. Quelle est la nature de la tangente à la courbe de $f$ au point d'abscisse $0$ ?`, type: "qcm", options: [r`La tangente est horizontale, d'équation $y = 0$.`, r`La tangente est oblique, d'équation $y = x$.`, r`La tangente est verticale, d'équation $x = 0$.`, r`La courbe n'admet aucune tangente en ce point.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver $f(2)$ à partir de la tangente`, prompt: r`La tangente à la courbe d'une fonction dérivable $f$ au point $A$ d'abscisse $2$ a pour équation $y = -2x + 7$. Calculer $f(2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Tangente parallèle à une droite donnée`, prompt: r`Soit $f(x) = x^2$. Pour quelle valeur de l'abscisse $a$ la tangente à la courbe de $f$ au point d'abscisse $a$ est-elle parallèle à la droite d'équation $y = 4x + 1$ ?`, type: "qcm", options: [r`$a = -2$`, r`$a = 0$`, r`$a = 4$`, r`$a = 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Approximation affine de $\sqrt{4,08}$`, prompt: r`En utilisant l'approximation affine de $f(x) = \sqrt{x}$ en $a = 4$, donner une valeur approchée de $\sqrt{4,08}$.`, type: "numeric", answer: { type: "numeric", value: 2.02 }, difficulty: 4 },
    { title: r`Propriétés de la tangente en un point`, prompt: r`Soit $f$ une fonction dérivable en $a$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La tangente à la courbe de $f$ en $A(a\,;\,f(a))$ a pour équation $y = f'(a)(x-a) + f(a)$.`, r`L'ordonnée à l'origine de cette tangente est toujours $f(a)$.`, r`Si $f'(a) = 0$, la tangente en $A$ est horizontale.`, r`La tangente en $A$ passe par le point $A(a\,;\,f(a))$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Nombre dérivé à partir d'un développement`, prompt: r`Soit $f$ une fonction définie pour tout réel $h$ par $f(2+h) = 5 + 4h - 3h^2 + h^3$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Tangentes à la parabole passant par un point`, prompt: r`Combien de tangentes à la courbe d'équation $y = x^2$ passent par le point $P(0\,;\,-4)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Continue sans être dérivable : trouver la fonction`, prompt: r`Parmi les fonctions suivantes, laquelle est continue en $0$ sans être dérivable en $0$ ?`, type: "qcm", options: [r`$f(x) = x^2$`, r`$f(x) = x^3$`, r`$f(x) = \sqrt{x}$`, r`$f(x) = \frac{1}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse sur le nombre dérivé et la tangente`, prompt: r`Soit $f$ une fonction définie sur un intervalle contenant $a$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ admet un nombre dérivé fini en $a$, sa courbe admet une tangente non verticale au point $A(a\,;\,f(a))$.`, r`Si le taux d'accroissement entre $a$ et $a+h$ tend vers $+\infty$ quand $h$ tend vers $0$, la courbe admet une tangente verticale en $a$.`, r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`L'approximation affine $f(a+h) \approx f(a) + h\,f'(a)$ est d'autant plus précise que $h$ est proche de $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Retrouver $h$ à partir de l'approximation affine`, prompt: r`On approxime $\sqrt{9+h}$ par $3 + \frac{h}{6}$ pour $h$ proche de $0$. Pour quelle valeur de $h$ cette approximation affine vaut-elle $3,01$ ?`, type: "numeric", answer: { type: "numeric", value: 0.06 }, difficulty: 6 },
  ],
  "1re-derivation-p11-s1": [
    { title: r`Dérivée d'une puissance cinquième`, prompt: r`La dérivée de la fonction $f(x) = x^5$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$x^4$`, r`$5x^5$`, r`$5x^4$`, r`$4x^5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée d'une fonction constante`, prompt: r`Soit $k$ un réel fixé. La dérivée de la fonction constante $f(x) = k$ est égale à quel nombre ?`, type: "short", answer: { type: "short", accepted: ["0", "zero"] }, difficulty: 1 },
    { title: r`Nombre dérivé de $x^4$ en 2`, prompt: r`Soit $f(x) = x^4$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Dérivée de la racine carrée`, prompt: r`Soit $f(x) = \sqrt{x}$ définie sur $[0\,;\,+\infty[$. Calculer l'expression de $f'(x)$ pour $x > 0$.`, type: "expression", answer: { type: "expression", expected: "1/(2*sqrt(x))", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de l'inverse`, prompt: r`La dérivée de la fonction $f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$ est :`, type: "qcm", options: [r`$\frac{1}{x^2}$`, r`$-\frac{1}{x^2}$`, r`$-\frac{1}{x}$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre dérivé de l'inverse en 2`, prompt: r`Soit $f(x) = \frac{1}{x}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 2 },
    { title: r`Nombre dérivé de la racine carrée en 16`, prompt: r`Soit $f(x) = \sqrt{x}$. Calculer $f'(16)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Dérivée d'un monôme à coefficient`, prompt: r`Soit $f(x) = \frac{2}{3}x^3$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x^2", variable: "x" }, difficulty: 2 },
    { title: r`Repérer la formule fausse`, prompt: r`Parmi les quatre affirmations suivantes, laquelle est fausse ?`, type: "qcm", options: [r`$(x^3)' = 3x^2$ pour tout réel $x$`, r`$(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour $x > 0$`, r`$\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$`, r`$(\sqrt{x})' = \frac{1}{\sqrt{x}}$ pour $x > 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérifier les dérivées de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(x^5)' = 5x^4$ pour tout réel $x$`, r`$(x)' = 0$ pour tout réel $x$`, r`$\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$`, r`$(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour $x > 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Tangente à l'hyperbole en 1`, prompt: r`Soit $f(x) = \frac{1}{x}$. Donner l'expression de $y$ en fonction de $x$ dans l'équation de la tangente à la courbe de $f$ au point d'abscisse $1$.`, type: "expression", answer: { type: "expression", expected: "-x+2", variable: "x" }, difficulty: 3 },
    { title: r`Abscisse pour une pente donnée (racine)`, prompt: r`Soit $f(x) = \sqrt{x}$. Pour quelle valeur de $x > 0$ a-t-on $f'(x) = \frac{1}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Nombre de solutions de $f'(x) = -\frac{1}{4}$`, prompt: r`Soit $f(x) = \frac{1}{x}$ définie sur $\mathbb{R}^*$. Combien de réels $x$ non nuls vérifient $f'(x) = -\frac{1}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Domaine de validité de $(x^n)'$`, prompt: r`Soit $n$ un entier tel que $n \ge 1$. La formule $(x^n)' = n\,x^{n-1}$ est valable :`, type: "qcm", options: [r`Seulement pour $n \ge 2$`, r`Pour tout entier $n \ge 1$`, r`Seulement pour $x > 0$`, r`Seulement pour $x \neq 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Fonctions dérivables sur un intervalle donné`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x) = x^3$ sur $\mathbb{R}$`, r`$f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$`, r`$f(x) = \sqrt{x}$ sur $[0\,;\,+\infty[$`, r`$f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver un exposant à partir de $f'(1)$`, prompt: r`Soit $f(x) = x^n$ avec $n \ge 1$ un entier tel que $f'(1) = 7$. Que vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 448 }, difficulty: 4 },
    { title: r`Tangente à la racine carrée en 9`, prompt: r`Soit $f(x) = \sqrt{x}$. Donner l'expression de $y$ en fonction de $x$ dans l'équation de la tangente à la courbe de $f$ au point d'abscisse $9$.`, type: "expression", answer: { type: "expression", expected: "x/6+3/2", variable: "x" }, difficulty: 5 },
    { title: r`Tangente à $x^n$ au point d'abscisse 1`, prompt: r`Soit $n \ge 1$ un entier et $f(x) = x^n$. La tangente à la courbe de $f$ au point d'abscisse $1$ a pour équation :`, type: "qcm", options: [r`$y = nx - n + 1$`, r`$y = nx$`, r`$y = nx + 1$`, r`$y = x^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Synthèse sur les dérivées de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(x^4)' = 4x^3$ pour tout réel $x$`, r`$(x^2)' = 2x$, donc la tangente à la parabole d'équation $y = x^2$ au point d'abscisse $0$ est horizontale.`, r`$(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour tout $x \ge 0$`, r`$\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour tout $x \neq 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Intersection d'une tangente avec l'axe des abscisses`, prompt: r`Soit $f(x) = \sqrt{x}$. La tangente à la courbe de $f$ au point d'abscisse $4$ coupe l'axe des abscisses au point d'abscisse $x_0$. Calculer $x_0$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
  ],
  "1re-derivation-p11-s2": [
    { title: r`Dérivée d'un multiple`, prompt: r`Soit $f(x) = 5x^3$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "qcm", options: [r`$5x^2$`, r`$15x^2$`, r`$15x^3$`, r`$3x^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé d'une somme`, prompt: r`Soit $f(x) = x^2 + 3x - 1$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Dérivée d'un produit`, prompt: r`Soit $f(x) = (x+1)(x+2)$. Calculer l'expression de $f'(x)$.`, type: "qcm", options: [r`$1$`, r`$2x+2$`, r`$x^2+3x+2$`, r`$2x+3$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Dérivée d'une puissance affine`, prompt: r`Soit $f(x) = (x+1)^3$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "3*(x+1)^2", variable: "x" }, difficulty: 1 },
    { title: r`Nombre dérivé d'une racine affine`, prompt: r`Soit $f(x) = \sqrt{3x+13}$ définie sur $\left[-\frac{13}{3}\,;\,+\infty\right[$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Dérivée d'un produit de polynômes`, prompt: r`Soit $f(x) = (2x+1)(x^2+3)$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "6*x^2+2*x+6", variable: "x" }, difficulty: 2 },
    { title: r`Dérivée d'un quotient affine`, prompt: r`Soit $f(x) = \frac{3x+1}{x-2}$ définie sur $\mathbb{R} \setminus \{2\}$. La dérivée $f'(x)$ est :`, type: "qcm", options: [r`$-\frac{7}{(x-2)^2}$`, r`$\frac{7}{(x-2)^2}$`, r`$-\frac{7}{x-2}$`, r`$\frac{2}{(x-2)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre dérivé d'un quotient en 1`, prompt: r`Soit $f(x) = \frac{x^2+1}{x+1}$ définie sur $\mathbb{R} \setminus \{-1\}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Reconnaître les règles d'opération`, prompt: r`Pour $u$ et $v$ dérivables et $k$ réel, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(uv)' = u'v + uv'$`, r`$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$`, r`$(ku)' = k\,u'$`, r`$(u+v)' = u'v'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'une puissance affine à coefficient`, prompt: r`Soit $f(x) = (3x-2)^4$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "12*(3*x-2)^3", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée d'un quotient en $x^2$`, prompt: r`Soit $f(x) = \frac{x^2+1}{x-1}$ définie sur $\mathbb{R} \setminus \{1\}$. Calculer l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(x^2-2*x-1)/(x-1)^2", variable: "x" }, difficulty: 3 },
    { title: r`Nombre dérivé d'une racine en 4`, prompt: r`Soit $f(x) = \sqrt{x^2+9}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Dérivée d'une puissance de trinôme`, prompt: r`Soit $f(x) = (x^2+1)^3$. La dérivée $f'(x)$ est :`, type: "qcm", options: [r`$3(x^2+1)^2$`, r`$6x(x^2+1)^3$`, r`$6x(x^2+1)^2$`, r`$2x(x^2+1)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée d'un quotient mixte`, prompt: r`Soit $f(x) = \frac{2x+1}{x^2+1}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "(-2*x^2-2*x+2)/(x^2+1)^2", variable: "x" }, difficulty: 4 },
    { title: r`Nombre dérivé d'un quotient en 1`, prompt: r`Soit $f(x) = \frac{x+2}{x^2+1}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Dérivée d'une racine composée`, prompt: r`Soit $f(x) = \sqrt{x^2+4x+5}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "(x+2)/sqrt(x^2+4*x+5)", variable: "x" }, difficulty: 4 },
    { title: r`Nombre dérivé d'un produit avec une racine`, prompt: r`Soit $f(x) = (x^2+1)\sqrt{x}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 20.25 }, difficulty: 5 },
    { title: r`Formule générale de la composée`, prompt: r`Soit $u$ et $v$ deux fonctions dérivables. La dérivée de la composée $v \circ u$ est :`, type: "qcm", options: [r`$(v \circ u)' = v' \circ u$`, r`$(v \circ u)' = u' \times (v' \circ u)$`, r`$(v \circ u)' = u' \times v'$`, r`$(v \circ u)' = v' \times (u' \circ v)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Produit, quotient et composée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(uv)' = u'v'$`, r`$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$`, r`$(v \circ u)' = u' \times (v' \circ u)$`, r`$(ku)' = k\,u'$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Dérivée d'un quotient de polynômes`, prompt: r`Soit $f(x) = \frac{x^3+1}{x^2+1}$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "(x^4+3*x^2-2*x)/(x^2+1)^2", variable: "x" }, difficulty: 6 },
  ],
  "1re-derivation-p11-s3": [
    { title: r`Signe de la dérivée et variations`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x) \ge 0$ pour tout $x$ de $I$, alors :`, type: "qcm", options: [r`$f$ est croissante sur $I$`, r`$f$ est décroissante sur $I$`, r`$f$ est constante sur $I$`, r`$f$ est négative sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée négative et décroissance`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x) \le 0$ pour tout $x$ de $I$, alors :`, type: "qcm", options: [r`$f$ est strictement croissante sur $I$`, r`$f$ est constante sur $I$`, r`$f$ est décroissante sur $I$`, r`$f$ change de signe sur $I$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Signe de la dérivée d'une fonction croissante`, prompt: r`Soit $f$ une fonction croissante et dérivable sur un intervalle $I$. Que peut-on dire du signe de $f'(x)$ sur $I$ ? Répondre par « positif » ou « négatif ».`, type: "short", answer: { type: "short", accepted: ["positif"] }, difficulty: 1 },
    { title: r`Zéro de la dérivée d'un trinôme`, prompt: r`Soit $f(x) = x^2 - 4x + 1$. Pour quelle valeur de $x$ la dérivée $f'(x)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Premières conséquences du signe de $f'$`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) \ge 0$ sur $I$, alors $f$ est croissante sur $I$.`, r`Si $f'(x) \le 0$ sur $I$, alors $f$ est décroissante sur $I$.`, r`Si $f'(x) = 0$ sur $I$, alors $f$ est constante sur $I$.`, r`Si $f'(x) > 0$ sur $I$, alors $f$ est croissante mais pas nécessairement strictement.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de zéros de la dérivée`, prompt: r`Soit $f(x) = x^3 - 3x^2 + 1$. Combien de réels $x$ vérifient $f'(x) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Variations données par le signe de $f'$`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = (x-1)(x-3)$. Laquelle des descriptions suivantes est correcte ?`, type: "qcm", options: [r`$f$ est décroissante sur $]1\,;\,3[$ et croissante sur chacun des intervalles $]-\infty\,;\,1]$ et $[3\,;\,+\infty[$`, r`$f$ est croissante sur $]1\,;\,3[$ et décroissante sur $]-\infty\,;\,1]$ et sur $[3\,;\,+\infty[$`, r`$f$ est décroissante sur $\mathbb{R}$`, r`$f$ est croissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée d'un trinôme`, prompt: r`Soit $f(x) = x^3 - 3x^2 + 1$. Calculer l'expression de $f'(x)$ pour tout réel $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x", variable: "x" }, difficulty: 2 },
    { title: r`Condition nécessaire ou suffisante`, prompt: r`Vrai ou faux : si $f'(a) = 0$, alors $f$ admet nécessairement un extremum local en $a$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Monotonie stricte et zéros isolés de $f'$`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x) \ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f$ est strictement croissante sur $I$, alors $f'(x) > 0$ pour tout $x$ de $I$.`, r`Si $f'(x) = 0$ pour tout $x$ de $I$, alors $f$ est constante sur $I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur du maximum local`, prompt: r`Soit $f(x) = x^3 - 3x^2 + 1$. Calculer la valeur du maximum local de $f$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Annulation sans extremum`, prompt: r`Parmi les fonctions suivantes, laquelle vérifie $f'(0) = 0$ sans admettre d'extremum local en $0$ ?`, type: "qcm", options: [r`$f(x) = x^2$`, r`$f(x) = x^3$`, r`$f(x) = x^4$`, r`$f(x) = -x^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Changement de signe et extremum`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$ et $a$ un point intérieur à $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'$ passe de $+$ à $-$ en $a$, alors $f$ admet un maximum local en $a$.`, r`Si $f'$ passe de $-$ à $+$ en $a$, alors $f$ admet un minimum local en $a$.`, r`Si $f'$ s'annule en $a$ sans changer de signe, alors $f$ admet un extremum local en $a$.`, r`Si $f'(a) = 0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur du maximum local d'un cube`, prompt: r`Soit $f(x) = x^3 - 3x$. Calculer la valeur du maximum local de $f$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Signe de $f'$ pour une fonction croissante`, prompt: r`Soit $f$ une fonction croissante et dérivable sur un intervalle $I$. Alors, pour tout $x$ de $I$ :`, type: "qcm", options: [r`$f'(x) < 0$`, r`$f'(x) = 0$`, r`$f'(x) \le 0$`, r`$f'(x) \ge 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Erreurs sur le produit et le quotient`, prompt: r`Pour $u$ et $v$ dérivables, parmi les égalités suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$(uv)' = u'v'$`, r`$(uv)' = u'v + uv'$`, r`$\left(\frac{u}{v}\right)' = \frac{u'}{v'}$`, r`$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ pour $v \neq 0$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine de la tangente`, prompt: r`Soit $f$ une fonction dérivable en $a$. L'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $a$ est :`, type: "qcm", options: [r`$f(a)$`, r`$f'(a)$`, r`$f(a) - a\,f'(a)$`, r`$a\,f'(a) - f(a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`Soit $f(x) = x^2 - 3x + 2$. Calculer l'ordonnée à l'origine de la tangente à la courbe de $f$ au point d'abscisse $2$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Monotonie sur une réunion d'intervalles`, prompt: r`Soit $f(x) = \frac{1}{x}$ définie sur $\mathbb{R}^*$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est décroissante sur $\mathbb{R}^*$.`, r`$f$ est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais on ne peut pas en déduire qu'elle est décroissante sur $\mathbb{R}^*$ tout entier.`, r`$f$ est croissante sur $\mathbb{R}^*$.`, r`$f'(x) = \frac{1}{x^2}$ pour tout $x \neq 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Ensemble de dérivabilité`, prompt: r`Parmi les couples fonction et ensemble de dérivabilité suivants, lesquels sont corrects ?`, type: "multi", options: [r`$f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$`, r`$f(x) = \sqrt{x}$ sur $[0\,;\,+\infty[$`, r`$f(x) = \sqrt{x^2-1}$ sur $]-\infty\,;\,-1[ \cup ]1\,;\,+\infty[$`, r`$f(x) = \frac{1}{x-3}$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-derivation-p0-s0": [
    r`**Étape 1 — Rappeler le lien entre signe de la dérivée et variations.**
Pour une fonction $f$ dérivable sur un intervalle $I$, le signe de $f'(x)$ donne le sens de variation de $f$ : si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est croissante sur $I$.

**Étape 2 — Éliminer les autres propositions.**
- A est faux : $f$ serait décroissante si $f'(x) \le 0$ sur $I$.
- C est faux : $f$ serait constante si $f'(x) = 0$ sur $I$.
- D est faux : le signe de $f'$ renseigne sur les variations de $f$, pas sur le signe de $f(x)$.

**Étape 3 — Conclure.**
L'hypothèse $f'(x) \ge 0$ sur $I$ entraîne que $f$ est croissante sur $I$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est croissante sur $I$. »`,
    r`**Étape 1 — Écrire le taux d'accroissement.**
Pour $h \neq 0$, le taux d'accroissement de $f(x) = x^2$ entre $5$ et $5 + h$ vaut
$$\frac{f(5+h) - f(5)}{h} = \frac{(5+h)^2 - 25}{h}.$$

**Étape 2 — Développer et simplifier.**
On développe $(5+h)^2 = 25 + 10h + h^2$, donc
$$\frac{25 + 10h + h^2 - 25}{h} = \frac{10h + h^2}{h} = 10 + h.$$

**Étape 3 — Passer à la limite.**
Lorsque $h$ tend vers $0$, $10 + h$ tend vers $10$. Le nombre dérivé est la limite du taux d'accroissement.

> **Conclusion.** $f'(5) = \boxed{10}$.`,
    r`**Étape 1 — Dériver chaque terme.**
La dérivée de $x^2$ est $2x$, donc celle de $3x^2$ est $3 \times 2x = 6x$. La dérivée de $-5x$ est $-5$ et celle de la constante $2$ est $0$.

**Étape 2 — Additionner terme à terme.**
Par linéarité de la dérivation, on obtient
$$f'(x) = 6x - 5.$$

**Étape 3 — Vérifier sur un exemple.**
$f(0) = 2$ et $f(0{,}01) = 3 \times 0{,}0001 - 0{,}05 + 2 = 1{,}9503$. Le taux d'accroissement entre $0$ et $0{,}01$ vaut $\frac{1{,}9503 - 2}{0{,}01} = -4{,}97$, proche de $f'(0) = -5$.

> **Conclusion.** On a $\boxed{f'(x) = 6x - 5}$.`,
    r`**Étape 1 — Interpréter le nombre dérivé $f'(a)$.**
Le nombre dérivé $f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point de coordonnées $(a\,;\,f(a))$.

**Étape 2 — Utiliser l'hypothèse $f'(a) = 0$.**
La tangente a donc pour coefficient directeur $m = f'(a) = 0$. Une droite d'équation $y = mx + p$ avec $m = 0$ s'écrit $y = p$ : c'est une droite horizontale. Ici elle passe par le point $(a\,;\,f(a))$, donc son équation est $y = f(a)$.

**Étape 3 — Conclure.**
La tangente à la courbe de $f$ au point d'abscisse $a$ est bien horizontale : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser la proposition A.**
Par définition, $f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$ : A est vraie.

**Étape 2 — Étudier B et D.**
La droite joignant l'origine $O$ au point $A(a\,;\,f(a))$ a pour coefficient directeur $\frac{f(a) - 0}{a - 0} = \frac{f(a)}{a}$ (pour $a \neq 0$), qui n'a aucune raison d'être égal à $f'(a)$ : B est fausse. De même, $f'(a)$ est un nombre dérivé, pas la valeur de $f$ en $a$ : D est fausse. Par exemple pour $f(x) = x^2$ et $a = 3$, $f'(3) = 6$ alors que $f(3) = 9$.

**Étape 3 — Justifier C.**
Si $f$ est dérivable et croissante sur $I$, pour $h$ tel que $a+h \in I$ le taux d'accroissement est positif ou nul (le signe s'inverse quand $h < 0$), donc sa limite $f'(a)$ est positive ou nulle. Ainsi C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$. » et la proposition C : « Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x) \ge 0$ pour tout $x \in I$. »`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x) = x^2 - 6x + 1$, on a
$$f'(x) = 2x - 6.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
On résout $2x - 6 \le 0 \iff 2x \le 6 \iff x \le 3$. Ainsi $f'(x) \le 0$ sur $]-\infty\,;\,3]$ et $f'(x) \ge 0$ sur $[3\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions et conclure.**
D'après le lien entre signe de $f'$ et variations, $f$ est décroissante sur $]-\infty\,;\,3]$ puis croissante sur $[3\,;\,+\infty[$. A et D annoncent la croissance, B donne un mauvais intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,3]$ ».`,
    r`**Étape 1 — Relier vitesse et position.**
La vitesse instantanée est la dérivée de la position par rapport au temps : $v(t) = d'(t)$.

**Étape 2 — Calculer la dérivée.**
Pour $d(t) = t^2 + 3t$, on obtient
$$d'(t) = 2t + 3.$$

**Étape 3 — Évaluer à $t = 4$.**
On remplace $t$ par $4$ : $v(4) = 2 \times 4 + 3 = 8 + 3 = 11$.

**Étape 4 — Vérifier par un taux d'accroissement.**
Entre $4$ et $4+h$ : $\frac{d(4+h)-d(4)}{h} = \frac{(4+h)^2 + 3(4+h) - 28}{h} = \frac{16 + 8h + h^2 + 12 + 3h - 28}{h} = 11 + h$, qui tend vers $11$ quand $h$ tend vers $0$.

> **Conclusion.** La vitesse instantanée à $t = 4$ s est $\boxed{11}$ m/s.`,
    r`**Étape 1 — Identifier la fonction à dériver.**
Le coût marginal est la dérivée du coût total : $C'(q)$. Ici
$$C(q) = 2q^3 - 6q^2 + 10q + 50.$$

**Étape 2 — Dériver terme à terme.**
La dérivée de $2q^3$ est $2 \times 3q^2 = 6q^2$ ; celle de $-6q^2$ est $-6 \times 2q = -12q$ ; celle de $10q$ est $10$ ; la constante $50$ a pour dérivée $0$. Donc
$$C'(q) = 6q^2 - 12q + 10.$$

**Étape 3 — Vérifier.**
Pour $q = 1$, $C'(1) = 6 - 12 + 10 = 4$. Or $C(1+h) - C(1) = 2(1+h)^3 - 6(1+h)^2 + 10(1+h) - 6 = 4h + 2h^3$, donc le taux d'accroissement vaut $4 + 2h^2$, qui tend vers $4$ quand $h$ tend vers $0$.

> **Conclusion.** Le coût marginal vaut $\boxed{C'(q) = 6q^2 - 12q + 10}$.`,
    r`**Étape 1 — Étudier le signe de $f'(x) = (x-1)(x+3)$.**
Le produit s'annule en $x = 1$ et $x = -3$. Le facteur $x - 1$ est négatif pour $x < 1$, positif pour $x > 1$ ; le facteur $x + 3$ est négatif pour $x < -3$, positif pour $x > -3$. On en déduit :
- $f'(x) \ge 0$ sur $]-\infty\,;\,-3]$ ;
- $f'(x) \le 0$ sur $[-3\,;\,1]$ ;
- $f'(x) \ge 0$ sur $[1\,;\,+\infty[$.

**Étape 2 — Traduire en variations.**
$f$ est donc croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$, puis croissante sur $[1\,;\,+\infty[$ : A et B sont vraies. En $x = 1$, la dérivée change de signe de $-$ en $+$ : $f$ admet un minimum local en $1$, donc C est fausse.

**Étape 3 — Vérifier D.**
En remplaçant $x$ par $-3$ : $f'(-3) = (-3-1)(-3+3) = (-4) \times 0 = 0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est croissante sur $]-\infty\,;\,-3]$. », la proposition B : « $f$ est décroissante sur $[-3\,;\,1]$. » et la proposition D : « $f'(-3) = 0$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x) = x^2 - 4x + 7$, on a $f'(x) = 2x - 4$.

**Étape 2 — Étudier le signe.**
$2x - 4 \le 0 \iff x \le 2$. Donc $f$ est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

**Étape 3 — Identifier l'extremum.**
La fonction commence par diminuer puis augmente : elle admet un minimum en $x = 2$. Sa valeur est $f(2) = 2^2 - 4 \times 2 + 7 = 4 - 8 + 7 = 3$. Il n'y a pas de maximum puisque $f(x) = x^2 - 4x + 7$ tend vers $+\infty$ quand $x$ tend vers $+\infty$ comme vers $-\infty$.

> **Conclusion.** La fonction $f$ admet un **minimum** sur $\mathbb{R}$ (égal à $3$, atteint en $x = 2$).`,
    r`**Étape 1 — Étudier le signe de $f'(x)$.**
Pour tout réel $x$, $(x-2)^2 \ge 0$, avec égalité seulement en $x = 2$. Ainsi $f'(x) \ge 0$ sur $\mathbb{R}$ et $f'(2) = 0$.

**Étape 2 — En déduire les variations.**
Comme $f'(x) \ge 0$ sur $\mathbb{R}$, la fonction $f$ est croissante sur $\mathbb{R}$ : la proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
La dérivée ne change pas de signe en $2$ : elle reste positive de part et d'autre. Il n'y a donc ni minimum local (C) ni maximum local (D) en $2$. La proposition A est fausse pour la même raison : $f$ n'est jamais décroissante. Le fait que $f'(2) = 0$ signifie seulement que la tangente en $2$ est horizontale, pas que $f$ cesse de croître.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Traduire la condition de parallélisme.**
Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $y = 2x + 1$ a pour coefficient directeur $2$, donc la tangente en $a$ doit vérifier $f'(a) = 2$.

**Étape 2 — Calculer $f'(x)$.**
Pour $f(x) = x^2 - 3x + 2$, on a $f'(x) = 2x - 3$.

**Étape 3 — Résoudre l'équation.**
On résout
$$2a - 3 = 2 \iff 2a = 5 \iff a = \frac{5}{2} = 2{,}5.$$

**Étape 4 — Vérifier.**
$f'(2{,}5) = 2 \times 2{,}5 - 3 = 5 - 3 = 2$. La tangente au point d'abscisse $2{,}5$ a bien pour coefficient directeur $2$, égal à celui de la droite donnée.

> **Conclusion.** La tangente est parallèle à la droite donnée au point d'abscisse $\boxed{2{,}5}$.`,
    r`**Étape 1 — Calculer la dérivée terme à terme.**
La dérivée de $x^3$ est $3x^2$, celle de $-3x^2$ est $-6x$, et la constante $2$ disparaît :
$$f'(x) = 3x^2 - 6x.$$

**Étape 2 — Factoriser par le facteur commun.**
Les deux termes admettent le facteur commun $3x$ :
$$f'(x) = 3x(x - 2).$$

**Étape 3 — Vérifier en développant.**
$3x(x - 2) = 3x^2 - 6x$, ce qui redonne bien l'expression de la dérivée ; la forme factorisée est donc correcte.

> **Conclusion.** La dérivée factorisée est $\boxed{3x(x - 2)}$.`,
    r`**Étape 1 — Étudier le signe du trinôme $x^2 - 4x + 5$.**
On calcule le discriminant :
$$\Delta = (-4)^2 - 4 \times 1 \times 5 = 16 - 20 = -4.$$
Comme $\Delta < 0$ et que le coefficient de $x^2$ est $a = 1 > 0$, le trinôme $x^2 - 4x + 5$ est strictement positif pour tout réel $x$.

**Étape 2 — En déduire les variations de $f$.**
On a donc $f'(x) > 0$ pour tout $x \in \mathbb{R}$ : la proposition A est vraie et $f$ est strictement croissante sur $\mathbb{R}$. Une fonction strictement croissante sur $\mathbb{R}$ n'admet pas de minimum, donc B est fausse. Comme $f'(x) > 0$ partout, l'équation $f'(x) = 0$ n'a aucune solution : C est vraie.

**Étape 3 — Étudier la tangente en $0$.**
On a $f'(0) = 0^2 - 4 \times 0 + 5 = 5 \neq 0$ : la tangente en $0$ a pour coefficient directeur $5$, elle n'est pas horizontale. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement croissante sur $\mathbb{R}$. » et la proposition C : « L'équation $f'(x) = 0$ n'admet aucune solution réelle. ».`,
    r`**Étape 1 — Calculer la dérivée du bénéfice.**
Pour $B(x) = -x^3 + 12x^2$ sur $[0\,;\,10]$, on a
$$B'(x) = -3x^2 + 24x.$$

**Étape 2 — Factoriser et étudier le signe.**
$B'(x) = 3x(-x + 8) = 3x(8 - x)$. Sur $[0\,;\,10]$, $3x \ge 0$, donc $B'(x)$ a le signe de $8 - x$ : positif pour $0 \le x < 8$, nul en $8$, négatif pour $8 < x \le 10$.

**Étape 3 — En déduire les variations.**
$B$ est croissante sur $[0\,;\,8]$ puis décroissante sur $[8\,;\,10]$. Le bénéfice est donc maximal en $x = 8$, et ce maximum vaut $B(8) = -8^3 + 12 \times 8^2 = -512 + 768 = 256$ euros. On vérifie que $B(0) = 0$ et $B(10) = -1000 + 1200 = 200 < 256$.

> **Conclusion.** Le bénéfice est maximal pour $\boxed{8}$ centaines d'objets fabriqués.`,
    r`**Étape 1 — Calculer la dérivée de $f_m$.**
Pour $f_m(x) = x^3 + mx + 1$, on a
$$f_m'(x) = 3x^2 + m.$$

**Étape 2 — Condition nécessaire.**
Si $f_m$ est croissante sur $\mathbb{R}$, alors $f_m'(x) \ge 0$ pour tout réel $x$. En particulier en $x = 0$ : $f_m'(0) = m \ge 0$. La condition $m \ge 0$ est donc nécessaire : A et B sont éliminées, et C est trop restrictive.

**Étape 3 — Condition suffisante.**
Réciproquement, si $m \ge 0$, alors pour tout réel $x$, $3x^2 \ge 0$ donc $f_m'(x) = 3x^2 + m \ge m \ge 0$. La fonction $f_m$ est donc croissante sur $\mathbb{R}$.

**Étape 4 — Vérifier le cas $m < 0$.**
Si $m < 0$, alors $f_m'(0) = m < 0$ : la pente de la tangente en $0$ est négative, $f_m$ n'est pas croissante sur $\mathbb{R}$. Seul $m \ge 0$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $m \ge 0$ ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
Le facteur $(x-2)^2$ est toujours positif ou nul, et nul seulement en $x = 2$ : il ne change pas le signe de $f'(x)$. Le produit $(x-1)(x-3)$ est un trinôme du second degré dont les racines sont $1$ et $3$ ; il est positif à l'extérieur des racines et négatif entre elles.

**Étape 2 — Dresser le tableau de signes de $f'(x)$.**
- Sur $]-\infty\,;\,1]$ : $x-1 \le 0$ et $x-3 < 0$, donc $f'(x) \ge 0$.
- Sur $[1\,;\,3]$ : $x-1 \ge 0$ et $x-3 \le 0$, donc $f'(x) \le 0$ (avec $f'(2) = 0$).
- Sur $[3\,;\,+\infty[$ : $x-1 \ge 0$ et $x-3 \ge 0$, donc $f'(x) \ge 0$.

**Étape 3 — En déduire les variations et éliminer les autres propositions.**
$f$ est croissante sur $]-\infty\,;\,1]$, décroissante sur $[1\,;\,3]$, croissante sur $[3\,;\,+\infty[$ : A est vraie, B est fausse. En $1$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $1$. En $3$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $3$, donc C est fausse. Enfin $f$ n'est pas décroissante sur $\mathbb{R}$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-\infty\,;\,1]$ et sur $[3\,;\,+\infty[$. ».`,
    r`**Étape 1 — Écrire le taux d'accroissement en $9$.**
Pour $h > 0$ (assez petit pour que $9 + h \ge 0$), le taux d'accroissement de $f(x) = \sqrt{x}$ entre $9$ et $9 + h$ vaut
$$\frac{f(9+h) - f(9)}{h} = \frac{\sqrt{9+h} - 3}{h}.$$

**Étape 2 — Multiplier par l'expression conjuguée.**
On multiplie numérateur et dénominateur par $\sqrt{9+h} + 3$ :
$$\frac{(\sqrt{9+h} - 3)(\sqrt{9+h} + 3)}{h(\sqrt{9+h} + 3)} = \frac{(9+h) - 9}{h(\sqrt{9+h} + 3)} = \frac{h}{h(\sqrt{9+h} + 3)} = \frac{1}{\sqrt{9+h} + 3}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $\sqrt{9+h}$ tend vers $\sqrt{9} = 3$, donc le taux tend vers $\frac{1}{3 + 3} = \frac{1}{6}$.

**Étape 4 — Vérifier.**
Le taux est bien défini pour $h \neq 0$ avec $9 + h > 0$, et la simplification par $h$ est licite. On obtient $f'(9) = \frac{1}{6} \approx 0{,}167$.

> **Conclusion.** $f'(9) = \boxed{\dfrac{1}{6}}$.`,
    r`**Étape 1 — Calculer la dérivée et le coefficient directeur.**
Pour $f(x) = x^3 - 3x$, on a $f'(x) = 3x^2 - 3$. Le coefficient directeur de la tangente au point d'abscisse $2$ est
$$f'(2) = 3 \times 2^2 - 3 = 12 - 3 = 9.$$

**Étape 2 — Calculer l'ordonnée du point de contact.**
$f(2) = 2^3 - 3 \times 2 = 8 - 6 = 2$. Le point de contact est donc $A(2\,;\,2)$.

**Étape 3 — Écrire l'équation de la tangente.**
La tangente passe par $A(2\,;\,2)$ avec le coefficient directeur $9$ :
$$T : y = 9(x - 2) + 2 = 9x - 18 + 2 = 9x - 16.$$

**Étape 4 — Vérifier.**
Pour $x = 2$, $9 \times 2 - 16 = 2 = f(2)$ : la droite passe bien par $A$. Pour $x = 2{,}01$, $f(2{,}01) \approx 2{,}0906$ et $9 \times 2{,}01 - 16 = 2{,}09$, ce qui correspond à la tangente.

> **Conclusion.** Une équation de la tangente est $y = \boxed{9x - 16}$.`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
Pour $f(x) = x^3$, le taux d'accroissement en $x$ vaut $\frac{(x+h)^3 - x^3}{h} = \frac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2$, qui tend vers $3x^2$ quand $h$ tend vers $0$. Donc $f'(x) = 3x^2$ pour tout réel $x$, et en particulier $f'(0) = 0$.

**Étape 2 — Étudier le signe de $f'(x)$.**
Pour tout $x \neq 0$, $x^2 > 0$ donc $f'(x) = 3x^2 > 0$. En $x = 0$, $f'(0) = 0$. La dérivée est donc positive ou nulle sur $\mathbb{R}$, et ne s'annule qu'en un seul point.

**Étape 3 — Justifier la stricte croissance.**
Soient $a < b$ deux réels. On a
$$f(b) - f(a) = b^3 - a^3 = (b - a)(b^2 + ab + a^2).$$
Or $b^2 + ab + a^2 = \left(b + \frac{a}{2}\right)^2 + \frac{3a^2}{4} > 0$ : les deux carrés ne peuvent être nuls simultanément, car $a < b$. Comme $b - a > 0$, on obtient $f(b) - f(a) > 0$, soit $f(a) < f(b)$.

**Étape 4 — Interpréter le cas $f'(0) = 0$.**
L'annulation de la dérivée en $0$ ne crée pas de palier : la fonction continue de croître partout, simplement avec une tangente horizontale en $0$. La réponse attendue est donc « strictement croissante ».

> **Conclusion.** La fonction $f$ est **strictement croissante** sur $\mathbb{R}$.`,
  ],
  "1re-derivation-p1-s0": [
    r`**Étape 1 — Calculer $f(2)$ et $f(2+h)$.**
On a $f(2)=2^2+3\times 2=4+6=10$. Pour $h\ne 0$ :
$$f(2+h)=(2+h)^2+3(2+h)=4+4h+h^2+6+3h=10+7h+h^2.$$

**Étape 2 — Former et simplifier le quotient.**
$$\frac{f(2+h)-f(2)}{h}=\frac{10+7h+h^2-10}{h}=\frac{7h+h^2}{h}=\frac{h(7+h)}{h}=7+h.$$
La simplification par $h$ est licite car $h\ne 0$.

**Étape 3 — Écarter les autres propositions.**
A donne $h+3$, qui oublie une partie du terme en $h$ ; B donne $2h+7$, ce qui revient à écrire $(2+h)^2=4+2h+h^2$, erreur sur le double produit ; D donne $7$, qui est la valeur du quotient pour $h=0$ et non le quotient lui-même. La proposition C est la bonne.

**Étape 4 — Vérification.**
Pour $h=1$ : $f(3)-f(2)=18-10=8$, et $7+1=8$, ce qui confirme le résultat.

> **Conclusion.** La bonne réponse est la proposition C : « $h+7$ ».`,
    r`**Étape 1 — Calculer $f(1+h)$.**
On a $f(1)=3\times 1^2-2\times 1=1$. Pour $h\ne 0$ :
$$f(1+h)=3(1+h)^2-2(1+h)=3(1+2h+h^2)-2-2h=3+6h+3h^2-2-2h=1+4h+3h^2.$$

**Étape 2 — Former le taux d'accroissement.**
$$\frac{f(1+h)-f(1)}{h}=\frac{1+4h+3h^2-1}{h}=\frac{h(4+3h)}{h}=4+3h.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $4+3h \to 4$. Le quotient tend donc vers le nombre fini $4$ : $f$ est dérivable en $1$ et $f'(1)=4$.

**Étape 4 — Vérification par la seconde écriture.**
Pour $x\ne 1$, $f(x)-f(1)=3x^2-2x-1=(x-1)(3x+1)$, donc $\frac{f(x)-f(1)}{x-1}=3x+1$, qui tend bien vers $3\times 1+1=4$ quand $x \to 1$.

> **Conclusion.** On obtient $f'(1)=\boxed{4}$.`,
    r`**Étape 1 — Écrire $f(a+h)$ et $f(a)$.**
Pour tout réel $a$ et tout réel $h$ :
$$f(a+h)=5(a+h)-2=5a+5h-2 \qquad\text{et}\qquad f(a)=5a-2.$$

**Étape 2 — Calculer la différence.**
$$f(a+h)-f(a)=(5a+5h-2)-(5a-2)=5a+5h-2-5a+2=5h.$$

**Étape 3 — Diviser par $h$ et simplifier.**
Pour $h\ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=\frac{5h}{h}=5.$$
Le quotient ne dépend ni de $a$ ni de $h$ : c'est le coefficient directeur de la droite représentant $f$. La fonction affine $f$ est donc dérivable en tout réel $a$ avec $f'(a)=5$.

> **Conclusion.** Le taux d'accroissement constant vaut $\boxed{5}$ ; la réponse est « 5 ».`,
    r`**Étape 1 — Développer $f(1+h)$.**
On a $f(1)=1^3=1$ et, d'après l'identité $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ :
$$f(1+h)=(1+h)^3=1+3h+3h^2+h^3.$$

**Étape 2 — Former la différence puis le quotient.**
$$f(1+h)-f(1)=3h+3h^2+h^3=h(3+3h+h^2).$$
Pour $h\ne 0$, en simplifiant par $h$ :
$$\frac{f(1+h)-f(1)}{h}=h^2+3h+3.$$

**Étape 3 — Vérification.**
Pour $h=1$ : $\frac{f(2)-f(1)}{1}=8-1=7$ et $1^2+3\times 1+3=7$. Pour $h=-0{,}5$ : $f(0{,}5)-f(1)=0{,}125-1=-0{,}875$ et, divisé par $-0{,}5$, cela donne $1{,}75$ ; or $0{,}25-1{,}5+3=1{,}75$. Le calcul est cohérent.

**Étape 4 — Remarque.**
Quand $h \to 0$, ce quotient tend vers $3$, ce qui donnera $f'(1)=3$.

> **Conclusion.** Le taux d'accroissement vaut $\boxed{h^2+3h+3}$.`,
    r`**Étape 1 — Mettre les deux fractions au même dénominateur.**
Pour $h\ne 0$ et $2+h>0$ :
$$f(2+h)-f(2)=\frac{1}{2+h}-\frac12=\frac{2-(2+h)}{2(2+h)}=\frac{-h}{2(2+h)}.$$

**Étape 2 — Diviser par $h$ et simplifier.**
$$\frac{f(2+h)-f(2)}{h}=\frac{-h}{2h(2+h)}=-\frac{1}{2(2+h)}.$$
La simplification par $h$ est justifiée car $h\ne 0$.

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $2+h \to 2$, donc le quotient tend vers $-\frac{1}{2\times 2}=-\frac14$. Le quotient admet une limite finie : $f$ est dérivable en $2$ et $f'(2)=-\frac14$.

**Étape 4 — Écarter les autres propositions.**
B est l'opposé de la bonne valeur (erreur de signe dans la différence $2-(2+h)$) ; C correspondrait à $-\frac{1}{a}$ au lieu de $-\frac{1}{a^2}$ ; D est l'inverse de la bonne valeur, avec un signe contraire. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac14$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et factoriser la différence.**
On a $f(3)=3^2-3\times 3+1=9-9+1=1$. Donc
$$f(x)-f(3)=x^2-3x+1-1=x^2-3x=x(x-3).$$

**Étape 2 — Simplifier le quotient pour $x\ne 3$.**
$$\frac{f(x)-f(3)}{x-3}=\frac{x(x-3)}{x-3}=x.$$
La simplification par $x-3$ est licite car $x\ne 3$.

**Étape 3 — Passer à la limite.**
Quand $x \to 3$, le quotient $x$ tend vers $3$. Ainsi $f$ est dérivable en $3$ et $f'(3)=3$.

**Étape 4 — Écarter les autres propositions.**
A ($0$) est la valeur qui annule $x(x-3)$ en $x=0$, pas la limite en $3$ ; C ($6$) s'obtient en dérivant $x^2-3x+1$ en oubliant le terme $-3$ : $2x$ donne $6$ en $x=3$ ; D ($1$) est la valeur $f(3)$, pas la limite du quotient.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $h>0$ :
$$T(h)=\frac{\sqrt{4+h}-2}{h}=\frac{(\sqrt{4+h}-2)(\sqrt{4+h}+2)}{h(\sqrt{4+h}+2)}.$$
Au numérateur, l'identité $(a-b)(a+b)=a^2-b^2$ donne $(\sqrt{4+h})^2-2^2=4+h-4=h$.

**Étape 2 — Simplifier.**
$$T(h)=\frac{h}{h(\sqrt{4+h}+2)}=\frac{1}{\sqrt{4+h}+2}.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$ (donc $h \to 0^+$), $\sqrt{4+h} \to \sqrt4=2$, donc
$$\lim_{h \to 0} T(h)=\frac{1}{2+2}=\frac14=0{,}25.$$
La limite est un nombre fini : $f$ est dérivable en $4$ et $f'(4)=\frac14$.

**Étape 4 — Vérification numérique.**
Pour $h=0{,}01$, $T(h)=\frac{1}{\sqrt{4{,}01}+2}\approx\frac{1}{4{,}0025}\approx 0{,}2498$, très proche de $0{,}25$.

> **Conclusion.** On obtient $f'(4)=\boxed{0.25}$, c'est-à-dire $\frac14$.`,
    r`**Étape 1 — Tester A.**
Pour $f(x)=x^2+1$ en $a=0$ : $\frac{f(0+h)-f(0)}{h}=\frac{h^2+1-1}{h}=\frac{h^2}{h}=h$, qui tend vers $0$ quand $h \to 0$. La limite est finie, donc A est dérivable en $0$.

**Étape 2 — Tester B et D.**
Pour B, $f(x)=\frac1x$ en $a=1$ : $\frac{\frac{1}{1+h}-1}{h}=\frac{\frac{1-(1+h)}{1+h}}{h}=\frac{-1}{1+h}$, qui tend vers $-1$ : B est dérivable en $1$.
Pour D, $f(x)=\frac1x$ n'est pas définie en $0$ : la fonction n'est pas définie sur un intervalle contenant $0$, donc elle ne peut pas être dérivable en $0$.

**Étape 3 — Tester C.**
Pour $f(x)=\sqrt{x}$ en $a=0$ et $h>0$ : $\frac{f(0+h)-f(0)}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$. Quand $h \to 0^+$, ce quotient tend vers $+\infty$, ce n'est pas un nombre fini : C n'est pas dérivable en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^2+1$ en $a=0$ » et la proposition B : « $f(x)=\dfrac{1}{x}$ en $a=1$ ».`,
    r`**Étape 1 — Calculer $f(2+h)$.**
On a $f(2)=2^3-2\times 2=8-4=4$. Pour $h\ne 0$ :
$$(2+h)^3=8+12h+6h^2+h^3,$$
donc
$$f(2+h)=8+12h+6h^2+h^3-2(2+h)=8+12h+6h^2+h^3-4-2h=4+10h+6h^2+h^3.$$

**Étape 2 — Former et simplifier le quotient.**
$$\frac{f(2+h)-f(2)}{h}=\frac{4+10h+6h^2+h^3-4}{h}=\frac{h(10+6h+h^2)}{h}=10+6h+h^2.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $10+6h+h^2 \to 10$. Le quotient tend vers un nombre fini : $f$ est dérivable en $2$ et $f'(2)=10$.

**Étape 4 — Vérification par la seconde écriture.**
On a $x^3-2x-4=(x-2)(x^2+2x+2)$ : en développant, $x^3+2x^2+2x-2x^2-4x-4=x^3-2x-4$. Donc $\frac{f(x)-f(2)}{x-2}=x^2+2x+2$, qui tend vers $4+4+2=10$ quand $x \to 2$.

> **Conclusion.** On obtient $f'(2)=\boxed{10}$.`,
    r`**Étape 1 — Reconnaître la définition du nombre dérivé.**
En posant $x=5+h$, on a $x-5=h$, et quand $x \to 5$, on a $h \to 0$. Le quotient $\frac{f(x)-f(5)}{x-5}$ s'écrit alors $\frac{f(5+h)-f(5)}{h}$.

**Étape 2 — Appliquer la définition.**
L'énoncé dit que ce quotient tend vers $4$, un nombre réel fini, quand $h \to 0$. Par définition, $f$ est donc dérivable en $5$ et $f'(5)=4$.

**Étape 3 — Écarter les autres propositions.**
A confond la valeur de la limite avec $f(5)$ : la limite donne le comportement de $f$ autour de $5$, pas sa valeur en $5$. C échange l'abscisse $5$ et la valeur de la limite $4$ : le nombre dérivé est la limite, c'est-à-dire $4$, et non $5$. D permute le point d'étude et la valeur de la dérivée : c'est en $5$ que $f$ est dérivable, avec $f'(5)=4$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est dérivable en $5$ et $f'(5)=4$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f(1+h)$.**
On a $f(1)=\frac{1+3}{1+1}=\frac42=2$. Pour $h$ assez petit tel que $1+h>-1$ et $h\ne 0$ :
$$f(1+h)=\frac{4+h}{2+h}.$$

**Étape 2 — Calculer la différence $f(1+h)-f(1)$.**
$$f(1+h)-f(1)=\frac{4+h}{2+h}-2=\frac{4+h-2(2+h)}{2+h}=\frac{4+h-4-2h}{2+h}=\frac{-h}{2+h}.$$

**Étape 3 — Diviser par $h$ et passer à la limite.**
$$\frac{f(1+h)-f(1)}{h}=\frac{-h}{h(2+h)}=-\frac{1}{2+h}.$$
Quand $h \to 0$, $-\frac{1}{2+h} \to -\frac12=-0{,}5$. La limite est finie : $f$ est dérivable en $1$ et $f'(1)=-\frac12$.

**Étape 4 — Vérification par la seconde écriture.**
Pour $x\ne 1$, $f(x)-2=\frac{x+3-2(x+1)}{x+1}=\frac{1-x}{x+1}=-\frac{x-1}{x+1}$, donc $\frac{f(x)-f(1)}{x-1}=-\frac{1}{x+1}$, qui tend vers $-\frac12$ quand $x \to 1$.

> **Conclusion.** On obtient $f'(1)=\boxed{-0.5}$, c'est-à-dire $-\frac12$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f(2+h)$.**
On a $f(2)=4+2a+1=5+2a$. Pour $h\ne 0$ :
$$f(2+h)=(2+h)^2+a(2+h)+1=4+4h+h^2+2a+ah+1=5+2a+4h+ah+h^2.$$

**Étape 2 — Former et simplifier le taux d'accroissement.**
$$\frac{f(2+h)-f(2)}{h}=\frac{h(4+a+h)}{h}=4+a+h.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $4+a+h \to 4+a$. Donc $f$ est dérivable en $2$ et $f'(2)=4+a$.

**Étape 4 — Résoudre et vérifier.**
$f'(2)=7$ donne $4+a=7$, soit $a=3$. Vérification : avec $a=3$, $f(x)=x^2+3x+1$ et le taux vaut $7+h$, de limite $7$.
Distracteurs : B ($-3$) vient de l'erreur $a=4-7$ ; C ($7$) confond $a$ avec $f'(2)$ ; D ($11$) vient de $a=7+4$ au lieu de $7-4$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Développer $(a+h)^3$ et former le taux d'accroissement.**
Pour tous réels $a$ et $h$ :
$$(a+h)^3=a^3+3a^2h+3ah^2+h^3.$$
Comme $f(a)=a^3$ :
$$f(a+h)-f(a)=3a^2h+3ah^2+h^3=h(3a^2+3ah+h^2).$$
Pour $h\ne 0$, en simplifiant par $h$ :
$$\frac{f(a+h)-f(a)}{h}=3a^2+3ah+h^2.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0$, $3ah \to 0$ et $h^2 \to 0$, donc le quotient tend vers $3a^2$. Ainsi $f$ est dérivable en tout réel $a$ et $f'(a)=3a^2$.

**Étape 3 — Résoudre $f'(a)=12$.**
$$3a^2=12 \iff a^2=4 \iff a=2 \text{ ou } a=-2.$$
La condition $a>0$ ne retient que $a=2$.

**Étape 4 — Vérification.**
Pour $a=2$, $f'(2)=3\times 2^2=12$. De plus, le quotient vaut $12+6h+h^2$, qui tend bien vers $12$.

> **Conclusion.** Le réel cherché est $\boxed{2}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Pour $h\ne 0$, la définition du taux d'accroissement de $f$ entre $a$ et $a+h$ est bien
$$\frac{f(a+h)-f(a)}{h}.$$
La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
Posons $x=a+h$, donc $h=x-a$. Quand $h \to 0$, $x \to a$, et le quotient devient $\frac{f(x)-f(a)}{x-a}$. Donc $f'(a)=\lim_{x \to a}\frac{f(x)-f(a)}{x-a}$. La proposition B est vraie.

**Étape 3 — Analyser la proposition C.**
Elle est fausse : l'existence d'une limite finie n'est pas automatique. Contre-exemple : $f(x)=\sqrt{x}$ en $a=0$ donne $\frac{f(h)-f(0)}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$ pour $h>0$, qui tend vers $+\infty$ et non vers un réel fini.

**Étape 4 — Analyser la proposition D.**
Dire que $f$ est dérivable en $a$, c'est exactement dire que $\frac{f(a+h)-f(a)}{h}$ tend vers un nombre réel fini quand $h \to 0$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $h\ne 0$, le taux d'accroissement de $f$ entre $a$ et $a+h$ est $\dfrac{f(a+h)-f(a)}{h}$. », la proposition B : « En posant $x=a+h$, on peut écrire $f'(a)=\lim_{x \to a}\dfrac{f(x)-f(a)}{x-a}$. » et la proposition D : « Dire que $f$ est dérivable en $a$, c'est dire que $\dfrac{f(a+h)-f(a)}{h}$ tend vers un nombre réel fini quand $h$ tend vers $0$. ».`,
    r`**Étape 1 — Calculer $f(2)$ et factoriser $x^3-8$.**
On a $f(2)=2^3=8$, donc $f(x)-f(2)=x^3-8$. Cherche-t-on une factorisation par $x-2$ : en développant
$$(x-2)(x^2+2x+4)=x^3+2x^2+4x-2x^2-4x-8=x^3-8.$$
L'égalité est vérifiée pour tout réel $x$.

**Étape 2 — Simplifier le quotient.**
Pour $x\ne 2$, $x-2\ne 0$ et
$$\frac{f(x)-f(2)}{x-2}=\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4.$$
Le résultat demandé, développé et réduit, est donc $x^2+2x+4$.

**Étape 3 — Vérification et conséquence.**
Pour $x=3$ : $\frac{f(3)-f(2)}{3-2}=\frac{27-8}{1}=19$ et $3^2+2\times 3+4=9+6+4=19$. En faisant tendre $x$ vers $2$, on obtient $f'(2)=2^2+2\times 2+4=12$.

> **Conclusion.** L'expression simplifiée est $\boxed{x^2+2x+4}$.`,
    r`**Étape 1 — Établir $f'(a)=3a^2$.**
Pour $a$ réel et $h\ne 0$ :
$$(a+h)^3=a^3+3a^2h+3ah^2+h^3,$$
donc
$$\frac{f(a+h)-f(a)}{h}=\frac{3a^2h+3ah^2+h^3}{h}=3a^2+3ah+h^2.$$
Quand $h \to 0$, ce quotient tend vers $3a^2$. Donc $f$ est dérivable en $a$ et $f'(a)=3a^2$.

**Étape 2 — Écrire l'équation $f'(a)=f(a)$.**
Comme $f(a)=a^3$, l'équation devient
$$3a^2=a^3 \iff a^3-3a^2=0 \iff a^2(a-3)=0.$$

**Étape 3 — Résoudre et tenir compte de la condition.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul : $a=0$ ou $a=3$. L'énoncé impose $a\ne 0$, donc la seule solution est $a=3$.

**Étape 4 — Vérification.**
Pour $a=3$ : $f'(3)=3\times 3^2=27$ et $f(3)=3^3=27$. L'égalité $f'(3)=f(3)$ est bien vérifiée.

> **Conclusion.** L'unique réel non nul solution est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $f(1+h)$ et $f(1+h)-f(1)$.**
On a $f(1)=\frac{a+1}{3}$. Pour $h\ne 0$ et $1+h>-2$ :
$$f(1+h)=\frac{a(1+h)+1}{1+h+2}=\frac{a+1+ah}{3+h}.$$
En réduisant au même dénominateur :
$$f(1+h)-f(1)=\frac{3(a+1+ah)-(a+1)(3+h)}{3(3+h)}.$$
Le numérateur vaut $3a+3+3ah-3a-3-ah-h=2ah-h=h(2a-1)$.

**Étape 2 — Diviser par $h$ et simplifier.**
$$\frac{f(1+h)-f(1)}{h}=\frac{h(2a-1)}{3h(3+h)}=\frac{2a-1}{3(3+h)}.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $3+h \to 3$, donc le quotient tend vers $\frac{2a-1}{9}$. Ainsi $f$ est dérivable en $1$ et $f'(1)=\frac{2a-1}{9}$.

**Étape 4 — Résoudre et vérifier.**
$$f'(1)=1 \iff \frac{2a-1}{9}=1 \iff 2a-1=9 \iff 2a=10 \iff a=5.$$
Vérification : pour $a=5$, $f(x)=\frac{5x+1}{x+2}$, $f(1)=2$ et $f(1{,}1)=\frac{6{,}5}{3{,}1}\approx 2{,}0968$, donc le taux vaut environ $\frac{0{,}0968}{0{,}1}=0{,}968$, proche de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Développer $f(a+h)$.**
Pour tous réels $a$ et $h$ :
$$(a+h)^3=a^3+3a^2h+3ah^2+h^3.$$
Donc
$$f(a+h)=(a+h)^3-3(a+h)=a^3+3a^2h+3ah^2+h^3-3a-3h.$$

**Étape 2 — Former et simplifier le taux d'accroissement.**
Comme $f(a)=a^3-3a$ :
$$f(a+h)-f(a)=3a^2h+3ah^2+h^3-3h=h(3a^2+3ah+h^2-3).$$
Pour $h\ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=3a^2+3ah+h^2-3.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $3ah \to 0$ et $h^2 \to 0$, donc le quotient tend vers $3a^2-3$. Ainsi $f$ est dérivable en $a$ et $f'(a)=3a^2-3$.

**Étape 4 — Vérification.**
Pour $a=1$ : $f(1)=-2$ et $f(1+h)=-2+3h^2+h^3$, donc le quotient vaut $3h+h^2$, de limite $0$ ; or $3\times 1^2-3=0$. Pour $a=0$ : $f(h)-f(0)=h^3-3h$, le quotient vaut $h^2-3$, de limite $-3$, et $3\times 0^2-3=-3$.

> **Conclusion.** L'expression du nombre dérivé est $\boxed{3a^2-3}$.`,
    r`**Étape 1 — Rappeler la définition.**
Pour $h\ne 0$, le taux d'accroissement de $f$ entre $a$ et $a+h$ est $\frac{f(a+h)-f(a)}{h}$. Dire que $f$ est dérivable en $a$ signifie que ce quotient tend vers un nombre réel fini $L$ quand $h \to 0$.

**Étape 2 — Analyser l'hypothèse.**
Ici, le quotient tend vers $+\infty$ quand $h \to 0$. Ce n'est pas un nombre réel fini, donc la condition de dérivabilité n'est pas satisfaite : $f$ n'est pas dérivable en $a$.

**Étape 3 — Illustrer par un exemple.**
Pour $f(x)=\sqrt{x}$ en $a=0$ et $h>0$ : $\frac{f(0+h)-f(0)}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h \to 0^+$. On a bien vu que $f$ n'est pas dérivable en $0$ : la courbe admet en $0$ une demi-tangente verticale.

**Étape 4 — Conclure sur l'affirmation.**
L'implication « limite infinie du taux d'accroissement donc non dérivable » est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite du quotient à gauche.**
On a $f(1)=1^2+2\times 1=3$. Pour $h<0$ assez proche de $0$, $1+h \le 1$, donc $f(1+h)=(1+h)^2+2(1+h)=1+2h+h^2+2+2h=3+4h+h^2$.
$$\frac{f(1+h)-f(1)}{h}=\frac{3+4h+h^2-3}{h}=\frac{h(4+h)}{h}=4+h.$$
Quand $h \to 0^-$, ce quotient tend vers $4$.

**Étape 2 — Calculer la limite du quotient à droite.**
Pour $h>0$, $1+h>1$, donc $f(1+h)=a(1+h)+b$. Ainsi
$$\frac{f(1+h)-f(1)}{h}=\frac{a+ah+b-3}{h}=a+\frac{a+b-3}{h}.$$
Pour que ce quotient ait une limite finie quand $h \to 0^+$, il faut que $a+b-3=0$, et cette limite vaut alors $a$.

**Étape 3 — Égaler les deux limites.**
Si $f$ est dérivable en $1$, le quotient $\frac{f(1+h)-f(1)}{h}$ a la même limite à gauche et à droite. Donc $a=4$ (et alors $b=3-4=-1$).

**Étape 4 — Vérification et élimination des autres propositions.**
Avec $a=4$ et $b=-1$, pour $x>1$, $f(x)=4x-1$ et $f(1+h)=4(1+h)-1=3+4h$, donc le quotient à droite vaut $4$, égal à la limite à gauche. A ($1$), B ($2$) et C ($3$) ne donnent pas cette égalité : avec $a=3$ par exemple, le quotient à droite vaudrait $3$ (pour $b=0$) et sa limite serait différente de $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
  ],
  "1re-derivation-p1-s1": [
    r`**Étape 1 — Se rappeler la formule du coefficient directeur.**
Pour deux points $A(a\,;\,f(a))$ et $M_h(a+h\,;\,f(a+h))$, le coefficient directeur de la droite $(AM_h)$ est
$$\frac{y_{M_h}-y_A}{x_{M_h}-x_A}=\frac{f(a+h)-f(a)}{(a+h)-a}=\frac{f(a+h)-f(a)}{h}.$$

**Étape 2 — Interpréter ce quotient.**
Le quotient est donc exactement la pente de la sécante $(AM_h)$. Ce n'est qu'à la limite, quand $h \to 0$ et que $M_h$ se rapproche de $A$ sur la courbe, que cette pente tend vers celle de la tangente en $A$.

**Étape 3 — Écarter les autres propositions.**
A décrit la limite du quotient (la pente de la tangente), et non le quotient lui-même ; C donne l'ordonnée $f(a+h)$ de $M_h$ ; D donne une longueur, alors que le quotient est un coefficient directeur, qui peut être négatif et n'a pas d'unité.

> **Conclusion.** La bonne réponse est la proposition B : « Le coefficient directeur de la sécante $(AM_h)$ ».`,
    r`**Étape 1 — Identifier les coordonnées utiles.**
Ici $A(2\,;\,4)$ et $M(3\,;\,9)$ sont deux points de la courbe de $f(x)=x^2$. On reconnaît $M = M_h$ avec $a=2$ et $h=1$.

**Étape 2 — Calculer le coefficient directeur de $(AM)$.**
$$m=\frac{y_M-y_A}{x_M-x_A}=\frac{9-4}{3-2}=\frac51=5.$$

**Étape 3 — Vérification par le taux d'accroissement.**
Pour $f(x)=x^2$ et $a=2$, le taux d'accroissement vaut $\frac{(2+h)^2-4}{h}=\frac{4h+h^2}{h}=4+h$. Pour $h=1$, on obtient bien $4+1=5$. Quand $h \to 0$, ce taux tend vers $4$ : la tangente en $A$ aura pour pente $4$, tandis que la sécante $(AM)$ a une pente plus forte.

> **Conclusion.** Le coefficient directeur de la droite $(AM)$ est $\boxed{5}$.`,
    r`**Étape 1 — Écrire le taux d'accroissement en $a=\dfrac12$.**
On a $f\left(\frac12\right)=2$. Pour $h\ne 0$ assez petit tel que $\frac12+h>0$ :
$$f\left(\tfrac12+h\right)-f\left(\tfrac12\right)=\frac{1}{\frac12+h}-2=\frac{1-2\left(\frac12+h\right)}{\frac12+h}=\frac{1-1-2h}{\frac12+h}=\frac{-2h}{\frac12+h}.$$

**Étape 2 — Diviser par $h$ et simplifier.**
$$\frac{f\left(\frac12+h\right)-f\left(\frac12\right)}{h}=\frac{-2h}{h\left(\frac12+h\right)}=-\frac{2}{\frac12+h}.$$

**Étape 3 — Passer à la limite.**
Quand $h \to 0$, $\frac12+h \to \frac12$, donc le quotient tend vers $-\frac{2}{\frac12}=-4$. La limite est finie : $f$ est dérivable en $\frac12$ et la tangente en $A\left(\frac12\,;\,2\right)$ a pour pente $f'\left(\frac12\right)=-4$.

**Étape 4 — Vérification.**
Pour $a>0$, la formule du cours $f'(a)=-\frac{1}{a^2}$ donne ici $-\frac{1}{(1/2)^2}=-\frac{1}{1/4}=-4$.

> **Conclusion.** La pente de la tangente en $A$ est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $a=5$.**
On a $f(5)=5^2=25$ et $f(5+h)=(5+h)^2=25+10h+h^2$. Donc
$$\frac{f(5+h)-f(5)}{h}=\frac{25+10h+h^2-25}{h}=\frac{h(10+h)}{h}=10+h.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0$, $10+h \to 10$. La pente de la sécante $(AM_h)$ tend vers $10$ : la tangente en $A(5\,;\,25)$ a pour pente $f'(5)=10$.

**Étape 3 — Écarter les autres propositions.**
B ($5$) est l'abscisse du point $A$ ; C ($25$) est son ordonnée ; D ($0$) serait la pente d'une tangente horizontale, ce qui n'est pas le cas ici puisque la courbe monte en $A$.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Calculer $f(-3)$ et $f(-3+h)$.**
Ici $f(x)=x^2$ et $a=-3$, donc $f(-3)=(-3)^2=9$ et
$$f(-3+h)=(-3+h)^2=9-6h+h^2.$$

**Étape 2 — Former la différence.**
$$f(-3+h)-f(-3)=9-6h+h^2-9=-6h+h^2=h(h-6).$$

**Étape 3 — Diviser par $h$.**
Pour $h\ne 0$ :
$$\frac{f(-3+h)-f(-3)}{h}=\frac{h(h-6)}{h}=h-6.$$
C'est le coefficient directeur de la sécante $(AM_h)$, où $A(-3\,;\,9)$ et $M_h(-3+h\,;\,(-3+h)^2)$.

**Étape 4 — Vérification et limite.**
Pour $h=1$ : $\frac{f(-2)-f(-3)}{1}=4-9=-5$ et $1-6=-5$. Quand $h \to 0$, $h-6 \to -6$ : la tangente en $A(-3\,;\,9)$ a pour pente $-6$.

> **Conclusion.** Le coefficient directeur de la sécante est $\boxed{h-6}$.`,
    r`**Étape 1 — Exprimer la pente de la sécante.**
Pour $f(x)=x^2$ et $a=4$ : $f(4)=16$ et $f(4+h)=(4+h)^2=16+8h+h^2$. La pente de $(AM_h)$ est donc
$$\frac{f(4+h)-f(4)}{h}=\frac{16+8h+h^2-16}{h}=\frac{h(8+h)}{h}=8+h.$$

**Étape 2 — Résoudre l'équation.**
On cherche $h\ne 0$ tel que $8+h=8{,}3$, ce qui donne $h=0{,}3$.

**Étape 3 — Vérification.**
Pour $h=0{,}3$, $M_h$ a pour coordonnées $(4{,}3\,;\,4{,}3^2)=(4{,}3\,;\,18{,}49)$ et
$$\frac{18{,}49-16}{4{,}3-4}=\frac{2{,}49}{0{,}3}=8{,}3.$$
La sécante a bien la pente demandée ; la tangente en $A(4\,;\,16)$, elle, a pour pente la limite $8$.

> **Conclusion.** La valeur cherchée est $\boxed{0.3}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $a=3$.**
On a $f(3)=\frac13$ et
$$f(3+h)-f(3)=\frac{1}{3+h}-\frac13=\frac{3-(3+h)}{3(3+h)}=\frac{-h}{3(3+h)}.$$

**Étape 2 — Diviser par $h$ puis passer à la limite.**
Pour $h\ne 0$ :
$$\frac{f(3+h)-f(3)}{h}=\frac{-h}{3h(3+h)}=-\frac{1}{3(3+h)}.$$
Quand $h \to 0$, $3+h \to 3$, donc le quotient tend vers $-\frac{1}{3\times 3}=-\frac19$. La tangente en $A\left(3\,;\,\frac13\right)$ a pour pente $-\frac19$.

**Étape 3 — Écarter les autres propositions.**
A ($-\frac13$) oublie un facteur $3$ : c'est $-\frac{1}{a}$ et non $-\frac{1}{a^2}$ ; B ($\frac19$) est la bonne valeur avec un signe contraire ; D ($-3$) est l'opposé de l'abscisse $3$, sans lien avec la pente.

> **Conclusion.** La bonne réponse est la proposition C : « $-\dfrac19$ ».`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : le point $M_h$ a pour abscisse $a+h$, qui tend vers $a$ quand $h \to 0$ ; comme $M_h$ est sur la courbe, il se rapproche de $A(a\,;\,f(a))$. B est vraie : la droite $(AM_h)$ passe par $A$ et son second point $M_h$ se rapproche de $A$, donc la sécante pivote autour de $A$ ; sa position limite est la tangente en $A$.

**Étape 2 — Analyser C.**
C est fausse : la pente de $(AM_h)$ est $\frac{f(a+h)-f(a)}{h}$, et non $f(a+h)-f(a)$. La quantité $f(a+h)-f(a)$ est seulement l'accroissement des ordonnées, qu'il faut diviser par l'accroissement des abscisses $h$.

**Étape 3 — Analyser D.**
D est vraie : si $f$ est dérivable en $a$, la pente de la sécante tend vers $f'(a)$ quand $h \to 0$. La tangente étant la position limite de la sécante, sa pente est $f'(a)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Quand $h$ tend vers $0$, le point $M_h$ se rapproche de $A$ sur la courbe. », la proposition B : « Quand $h$ tend vers $0$, la sécante $(AM_h)$ tourne autour de $A$. » et la proposition D : « Si $f$ est dérivable en $a$, la pente de la tangente en $A$ est $f'(a)$. ».`,
    r`**Étape 1 — Calculer les coordonnées de $A$ et de $M_h$.**
On a $A(1\,;\,1^3)$, soit $A(1\,;\,1)$. Pour $h=0{,}1$, $M_h$ a pour abscisse $1{,}1$ et pour ordonnée $1{,}1^3=1{,}331$.

**Étape 2 — Calculer le coefficient directeur de la sécante.**
$$m=\frac{y_{M_h}-y_A}{x_{M_h}-x_A}=\frac{1{,}331-1}{1{,}1-1}=\frac{0{,}331}{0{,}1}=3{,}31.$$

**Étape 3 — Vérification par le calcul algébrique.**
Pour $h\ne 0$ : $\frac{(1+h)^3-1}{h}=\frac{1+3h+3h^2+h^3-1}{h}=\frac{h(3+3h+h^2)}{h}=3+3h+h^2$. Pour $h=0{,}1$, on retrouve $3+0{,}3+0{,}01=3{,}31$. Quand $h \to 0$, cette expression tend vers $3$ : la tangente en $A(1\,;\,1)$ a pour pente $3$.

> **Conclusion.** Le coefficient directeur de la sécante est $\boxed{3.31}$.`,
    r`**Étape 1 — Interpréter « tangente horizontale ».**
Une droite horizontale a un coefficient directeur égal à $0$. La tangente à la courbe en $A(2\,;\,5)$ a donc pour pente $0$.

**Étape 2 — Relier la pente de la tangente au nombre dérivé.**
Si $f$ est dérivable en $a$, la pente de la tangente en $A(a\,;\,f(a))$ est la limite de la pente de la sécante $(AM_h)$ quand $h \to 0$, c'est-à-dire $f'(a)$.

**Étape 3 — Conclure.**
Ici $a=2$ et la pente de la tangente vaut $0$, donc $f'(2)=0$. Autrement dit, le taux d'accroissement $\frac{f(2+h)-f(2)}{h}$ tend vers $0$ quand $h \to 0$.

> **Conclusion.** On a $f'(2)=0$ ; la réponse est « 0 ».`,
    r`**Étape 1 — Calculer le taux d'accroissement à gauche de $1$.**
Pour $h<0$ assez proche de $0$, on a $1+h<1$, donc $f(1+h)=(1+h)^2=1+2h+h^2$. Comme $f(1)=1^2=1$ :
$$\frac{f(1+h)-f(1)}{h}=\frac{1+2h+h^2-1}{h}=\frac{h(2+h)}{h}=2+h.$$
Quand $h \to 0^-$, ce quotient tend vers $2$ : la demi-tangente à gauche en $A(1\,;\,1)$ a pour pente $2$.

**Étape 2 — Calculer le taux d'accroissement à droite de $1$.**
Pour $h>0$, on a $1+h>1$, donc $f(1+h)=3(1+h)-2=1+3h$. Ainsi
$$\frac{f(1+h)-f(1)}{h}=\frac{1+3h-1}{h}=\frac{3h}{h}=3.$$
La demi-tangente à droite a pour pente $3$.

**Étape 3 — Conclure sur la dérivabilité et la différence.**
Les limites à gauche ($2$) et à droite ($3$) sont différentes : le quotient n'a pas de limite unique quand $h \to 0$, donc $f$ n'est pas dérivable en $1$. La courbe présente un point anguleux en $A(1\,;\,1)$. La différence demandée est $3-2=1$.

> **Conclusion.** La différence des pentes vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement de $f(x)=\lvert x\rvert$ en $0$.**
Pour $h\ne 0$ :
$$\frac{f(0+h)-f(0)}{h}=\frac{\lvert h\rvert}{h}.$$
Si $h>0$, alors $\lvert h\rvert=h$ et le quotient vaut $1$. Si $h<0$, alors $\lvert h\rvert=-h$ et le quotient vaut $-1$.

**Étape 2 — Conclure sur la dérivabilité.**
Quand $h \to 0$, le quotient ne tend pas vers un même nombre : il tend vers $1$ pour $h>0$ et vers $-1$ pour $h<0$. Il n'a donc pas de limite quand $h \to 0$, et $f$ n'est pas dérivable en $0$. La proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
A et B supposent que $f$ est dérivable en $0$ et ne retiennent qu'une seule des deux limites, ce qui est faux. D est fausse : $f$ est continue en $0$ car $\lvert h\rvert \to 0=f(0)$ quand $h \to 0$ ; c'est la dérivabilité, et non la continuité, qui échoue.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$ car le taux d'accroissement tend vers $1$ quand $h>0$ et vers $-1$ quand $h<0$ ».`,
    r`**Étape 1 — Établir la pente de la tangente en $A\left(a\,;\,\frac1a\right)$.**
Pour $a>0$ et $h$ assez petit tel que $a+h>0$ :
$$\frac{\frac{1}{a+h}-\frac1a}{h}=\frac{\frac{a-(a+h)}{a(a+h)}}{h}=\frac{-h}{ah(a+h)}=-\frac{1}{a(a+h)}.$$
Quand $h \to 0$, $a+h \to a$, donc la pente de la tangente en $A$ vaut $-\frac{1}{a^2}$.

**Étape 2 — Résoudre l'équation.**
On veut $-\frac{1}{a^2}=-\frac14$, ce qui équivaut à $a^2=4$. Comme $a>0$, la seule solution est $a=2$.

**Étape 3 — Vérification.**
Pour $a=2$ : $-\frac{1}{2^2}=-\frac14$. Le point cherché est donc $A\left(2\,;\,\frac12\right)$, et la tangente à l'hyperbole en ce point a bien pour pente $-\frac14$.

> **Conclusion.** L'abscisse cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le quotient en $0$.**
Pour $f(x)=\lvert x\rvert$ et $h\ne 0$ :
$$\frac{f(h)-f(0)}{h}=\frac{\lvert h\rvert}{h}.$$
Ce quotient vaut $1$ si $h>0$ et $-1$ si $h<0$.

**Étape 2 — Interpréter les demi-tangentes.**
La limite à droite vaut $1$ : la demi-tangente à droite en $O$ a pour pente $1$, donc B est vraie. La limite à gauche vaut $-1$ : la demi-tangente à gauche a pour pente $-1$, donc C est fausse.

**Étape 3 — Conclure sur A et D.**
Les deux demi-tangentes ont des pentes différentes ($1$ et $-1$) : la courbe présente en $O$ un point anguleux, donc A est vraie. Comme les pentes à gauche et à droite diffèrent, aucune tangente unique ne peut être définie en $O$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La courbe de $f$ présente en $O$ un point anguleux. » et la proposition B : « La demi-tangente à droite en $O$ a pour pente $1$. ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f(2+h)$.**
On a $f(2)=2^3=8$ et, d'après $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ :
$$f(2+h)=(2+h)^3=8+12h+6h^2+h^3.$$

**Étape 2 — Former la différence.**
$$f(2+h)-f(2)=8+12h+6h^2+h^3-8=12h+6h^2+h^3=h(12+6h+h^2).$$

**Étape 3 — Diviser par $h$.**
Pour $h\ne 0$ :
$$\frac{f(2+h)-f(2)}{h}=\frac{h(12+6h+h^2)}{h}=h^2+6h+12.$$
C'est le coefficient directeur de la sécante $(AM_h)$, avec $A(2\,;\,8)$.

**Étape 4 — Vérification et limite.**
Pour $h=1$ : $\frac{f(3)-f(2)}{1}=27-8=19$ et $1+6+12=19$. Quand $h \to 0$, le quotient tend vers $12$ : la tangente en $A(2\,;\,8)$ a pour pente $12$.

> **Conclusion.** Le coefficient directeur de la sécante est $\boxed{h^2+6h+12}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f(2+h)$.**
On a $f(2)=\lvert 2^2-4\rvert=0$ et
$$f(2+h)=\lvert(2+h)^2-4\rvert=\lvert 4+4h+h^2-4\rvert=\lvert 4h+h^2\rvert=\lvert h(4+h)\rvert.$$

**Étape 2 — Étudier le signe pour $h>0$ assez petit.**
Pour $h>0$ petit, $h>0$ et $4+h>0$, donc $4h+h^2>0$ et $\lvert 4h+h^2\rvert=4h+h^2$. Ainsi
$$\frac{f(2+h)-f(2)}{h}=\frac{4h+h^2}{h}=4+h.$$
Quand $h \to 0^+$, ce quotient tend vers $4$ : la demi-tangente à droite en $A(2\,;\,0)$ a pour pente $4$.

**Étape 3 — Comparer avec la limite à gauche.**
Pour $h<0$ petit, $4+h>0$ donc $h(4+h)<0$ et $\lvert 4h+h^2\rvert=-4h-h^2$. Le quotient vaut alors $\frac{-4h-h^2}{h}=-4-h$, de limite $-4$ quand $h \to 0^-$. Les deux limites sont différentes : $f$ n'est pas dérivable en $2$ (point anguleux), et la pente de la demi-tangente à droite vaut bien $4$.

> **Conclusion.** La pente de la demi-tangente à droite en $A$ est $\boxed{4}$.`,
    r`**Étape 1 — Obtenir la pente de la tangente en $A(a\,;\,f(a))$.**
Pour $f(x)=x^3-3x$ :
$$f(a+h)-f(a)=(a+h)^3-3(a+h)-a^3+3a=3a^2h+3ah^2+h^3-3h=h(3a^2+3ah+h^2-3).$$
Pour $h\ne 0$, le taux d'accroissement vaut $3a^2+3ah+h^2-3$, de limite $3a^2-3$ quand $h \to 0$. La tangente en $A$ a donc pour pente $3a^2-3$.

**Étape 2 — Traduire « tangente horizontale ».**
Une tangente horizontale a pour pente $0$ :
$$3a^2-3=0 \iff a^2=1 \iff a=-1 \text{ ou } a=1.$$

**Étape 3 — Calculer le produit demandé.**
Les deux abscisses sont $-1$ et $1$, et leur produit vaut $(-1)\times 1=-1$.

**Étape 4 — Vérification.**
Les points sont $A(1\,;\,-2)$ et $B(-1\,;\,2)$. En $a=1$ : $3\times 1^2-3=0$ ; en $a=-1$ : $3\times (-1)^2-3=0$. Les tangentes en ces deux points sont bien horizontales.

> **Conclusion.** Le produit des abscisses est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement à gauche de $2$.**
On a $f(2)=2^2=4$. Pour $h<0$ assez proche de $0$, $2+h<2$, donc $f(2+h)=(2+h)^2=4+4h+h^2$ et
$$\frac{f(2+h)-f(2)}{h}=\frac{4+4h+h^2-4}{h}=\frac{h(4+h)}{h}=4+h.$$
Quand $h \to 0^-$, ce quotient tend vers $4$.

**Étape 2 — Calculer le taux d'accroissement à droite de $2$.**
Pour $h>0$, $2+h>2$, donc $f(2+h)=4(2+h)-4=4+4h$ et
$$\frac{f(2+h)-f(2)}{h}=\frac{4+4h-4}{h}=\frac{4h}{h}=4.$$
La limite à droite vaut aussi $4$.

**Étape 3 — Conclure et écarter les autres propositions.**
Les limites à gauche et à droite sont égales à $4$ : $f$ est dérivable en $2$ et $f'(2)=4$. La courbe admet donc en $A(2\,;\,4)$ une tangente unique de pente $4$, ce qui correspond à D. A est faux car les deux demi-tangentes ont la même pente $4$ (pas de point anguleux) ; B est faux (pente $2$ au lieu de $4$) ; C est faux car $f(2+h) \to 4=f(2)$, donc $f$ est continue en $2$.

> **Conclusion.** La bonne réponse est la proposition D : « La courbe admet une tangente de pente $4$ en $A$. ».`,
    r`**Étape 1 — Relier les demi-tangentes aux limites du quotient.**
Soit $a$ l'abscisse de $A$. La pente de la demi-tangente à droite en $A$ est la limite de $\frac{f(a+h)-f(a)}{h}$ quand $h \to 0^+$ ; la pente de la demi-tangente à gauche est la limite du même quotient quand $h \to 0^-$.

**Étape 2 — Utiliser l'hypothèse.**
Si ces deux pentes sont différentes, les limites du quotient à droite et à gauche sont différentes. Le quotient n'a donc pas de limite unique quand $h \to 0$, et il ne peut pas tendre vers un nombre réel fini $L$.

**Étape 3 — Conclure.**
Par définition, $f$ n'est pas dérivable en $a$. C'est exactement ce qui se passe pour $f(x)=\lvert x\rvert$ en $0$, où les demi-tangentes ont pour pentes $-1$ et $1$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Établir la formule générale.**
Pour $a>0$ et $h$ assez petit tel que $a+h>0$ :
$$\frac{\frac{1}{a+h}-\frac1a}{h}=\frac{a-(a+h)}{ah(a+h)}=\frac{-h}{ah(a+h)}=-\frac{1}{a(a+h)}.$$
Quand $h \to 0$, $a+h \to a$, donc la pente de la tangente en $A\left(a\,;\,\frac1a\right)$ est $f'(a)=-\frac{1}{a^2}$. La proposition A est vraie.

**Étape 2 — Tester B et C.**
En $a=2$ : $-\frac{1}{2^2}=-\frac14$, et non $\frac14$ : B est fausse (erreur de signe). En $a=\frac12$ :
$$-\frac{1}{(1/2)^2}=-\frac{1}{1/4}=-4,$$
donc C est vraie.

**Étape 3 — Tester D.**
En $a=1$ : $-\frac{1}{1^2}=-1$, donc la tangente en $A(1\,;\,1)$ a pour pente $-1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $a>0$, la tangente en $A\left(a\,;\,\dfrac1a\right)$ a pour pente $-\dfrac{1}{a^2}$. », la proposition C : « La tangente en $A\left(\dfrac12\,;\,2\right)$ a pour pente $-4$. » et la proposition D : « La tangente en $A(1\,;\,1)$ a pour pente $-1$. ».`,
  ],
  "1re-derivation-p1-s2": [
    r`**Étape 1 — Énoncer le théorème du cours.**
Le cours affirme : si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La proposition A est donc toujours vraie.

**Étape 2 — Écarter B et C.**
La dérivabilité (ou la continuité) en $a$ est une information locale : elle ne dit rien sur les autres réels. Contre-exemple : $f(x)=\frac{1}{x}$ est dérivable en $1$, donc continue en $1$, mais n'est pas définie en $0$ : elle n'est ni continue ni dérivable sur $\mathbb{R}$.

**Étape 3 — Écarter D.**
La dérivabilité n'impose pas $f'(a)=0$. Pour $f(x)=x^2$ en $a=1$, $f$ est dérivable en $1$ et $f'(1)=2\ne 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue en $a$ ».`,
    r`**Étape 1 — Étudier $x \mapsto x^2$, $x \mapsto 2x+1$ et $x \mapsto \frac1x$ en $0$.**
Pour $f(x)=x^2$ : $\frac{f(0+h)-f(0)}{h}=\frac{h^2}{h}=h \to 0$, donc $f$ est dérivable en $0$, donc continue en $0$. Pour $g(x)=2x+1$ : $\frac{g(0+h)-g(0)}{h}=\frac{2h}{h}=2$, donc $g$ est dérivable en $0$. Pour $x \mapsto \frac1x$, la fonction n'est pas définie en $0$, donc elle n'est pas continue en $0$.

**Étape 2 — Étudier la valeur absolue en $0$.**
Pour $f(x)=\lvert x\rvert$ : $f(0+h)=\lvert h\rvert$ tend vers $0=f(0)$ quand $h \to 0$, donc $f$ est continue en $0$. En revanche, pour $h\ne 0$ :
$$\frac{f(0+h)-f(0)}{h}=\frac{\lvert h\rvert}{h}=\begin{cases} 1 & \text{si } h>0, \\ -1 & \text{si } h<0. \end{cases}$$
Ce quotient ne tend pas vers un même nombre quand $h \to 0$ : $f$ n'est pas dérivable en $0$.

**Étape 3 — Conclure.**
Seule la fonction $x \mapsto \lvert x\rvert$ est continue et non dérivable en $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $x \mapsto \lvert x \rvert$ ».`,
    r`**Étape 1 — Utiliser le théorème « dérivable implique continue ».**
La fonction $f$ est dérivable en $2$. D'après le théorème du cours, $f$ est donc continue en $2$.

**Étape 2 — Traduire la continuité en $2$.**
La continuité de $f$ en $2$ signifie exactement que $\lim_{h \to 0} f(2+h)=f(2)$.

**Étape 3 — Conclure et vérifier.**
Comme $f(2)=5$, on obtient $\lim_{h \to 0} f(2+h)=5$. On retrouve ce résultat par la démonstration du théorème : $f(2+h)-f(2)=h\times\frac{f(2+h)-f(2)}{h}$, produit de $h$ (qui tend vers $0$) par le taux d'accroissement (qui tend vers $f'(2)$, nombre fini), donc $f(2+h)-5$ tend vers $0$.

> **Conclusion.** On a $\lim_{h \to 0} f(2+h)=\boxed{5}$.`,
    r`**Étape 1 — Identifier la forme logique.**
L'énoncé demande la contraposée du théorème « si $f$ est dérivable en $a$, alors $f$ est continue en $a$ ».

**Étape 2 — Écrire la contraposée.**
La contraposée de « si $P$ alors $Q$ » est « si non $Q$ alors non $P$ ». Ici, cela donne : « si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$ ». Cette implication est logiquement équivalente au théorème, donc vraie.

**Étape 3 — Illustrer.**
Prenons $f(x)=1$ si $x \ge 0$ et $f(x)=0$ si $x<0$. Alors $f(0)=1$ mais, pour $h<0$, $f(h)=0$ tend vers $0\ne 1$ : $f$ n'est pas continue en $0$. Le quotient $\frac{f(h)-f(0)}{h}$ vaut $0$ pour $h>0$ et $\frac{-1}{h}$ pour $h<0$, qui tend vers $+\infty$ : aucune limite finie, donc $f$ n'est pas dérivable en $0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le quotient avec $a=4$.**
Pour $x\ne 4$ :
$$\frac{f(x)-f(4)}{x-4}=\frac{x^2-16}{x-4}.$$

**Étape 2 — Factoriser et simplifier.**
On reconnaît une différence de deux carrés : $x^2-16=x^2-4^2=(x-4)(x+4)$. Pour $x\ne 4$, $x-4\ne 0$ et
$$\frac{f(x)-f(4)}{x-4}=\frac{(x-4)(x+4)}{x-4}=x+4.$$

**Étape 3 — Passer à la limite.**
Quand $x \to 4$, $x+4 \to 8$. Donc $f$ est dérivable en $4$ et $f'(4)=8$. Vérification avec l'autre écriture : $\frac{f(4+h)-f(4)}{h}=\frac{(4+h)^2-16}{h}=\frac{8h+h^2}{h}=8+h$, qui tend aussi vers $8$.

> **Conclusion.** On obtient $f'(4)=\boxed{8}$.`,
    r`**Étape 1 — Appliquer le théorème du cours.**
Le théorème « dérivable implique continue » dit exactement : si $f$ est dérivable en $a$, alors $f$ est continue en $a$. C'est la proposition C.

**Étape 2 — Réfuter la réciproque (A).**
La réciproque est fausse : $f(x)=\lvert x\rvert$ est continue en $0$ mais n'est pas dérivable en $0$. Donc A est faux.

**Étape 3 — Analyser B et D.**
B est la contraposée de la réciproque (« non dérivable $\Rightarrow$ non continue ») ; elle est fausse elle aussi, avec le même contre-exemple $\lvert x\rvert$ en $0$. D est faux : pour $f(x)=x^2+1$, $f$ est continue en $1$ et $f'(1)=2\ne 0$ ; la continuité n'impose pas une tangente horizontale.

> **Conclusion.** La bonne réponse est la proposition C : « Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Se placer dans les hypothèses de la démonstration.**
$f$ est dérivable en $a$ : quand $h \to 0$, le quotient $T(h)=\frac{f(a+h)-f(a)}{h}$ tend vers $f'(a)$, un nombre réel fini.

**Étape 2 — Utiliser la factorisation.**
Pour $h\ne 0$ :
$$f(a+h)-f(a)=h\times T(h).$$
Or $\lim_{h \to 0} h=0$ et $\lim_{h \to 0} T(h)=f'(a)$. Par limite d'un produit :
$$\lim_{h \to 0}\bigl(f(a+h)-f(a)\bigr)=0\times f'(a)=0.$$

**Étape 3 — Écarter les autres propositions.**
A ($f'(a)$) est la limite du quotient $T(h)$, pas celle de $f(a+h)-f(a)$. C ($f(a)$) est la limite de $f(a+h)$, pas de la différence. D ($+\infty$) est absurde : le produit d'une quantité qui tend vers $0$ par une quantité de limite finie tend vers $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Calculer $f(1+h)$.**
Pour tout réel $h$ :
$$f(1+h)=(1+h)^2+1=1+2h+h^2+1=2+2h+h^2.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0$, $2h \to 0$ et $h^2 \to 0$, donc
$$\lim_{h \to 0} f(1+h)=2.$$

**Étape 3 — Conclure sur la continuité.**
On a $f(1)=1^2+1=2$. Comme $\lim_{h \to 0} f(1+h)=2=f(1)$, la fonction $f$ est continue en $1$. (Elle y est même dérivable, mais la continuité suffit ici.)

> **Conclusion.** La limite vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer $f(0)$.**
Comme $0 \ge 0$, on utilise la première expression : $f(0)=0+1=1$.

**Étape 2 — Calculer la limite à gauche.**
Pour $h<0$, $f(h)=h$. Donc quand $h \to 0^-$, $f(h) \to 0$.

**Étape 3 — Comparer et conclure.**
La limite à gauche vaut $0$, alors que $f(0)=1$ : elles sont différentes. Donc $f$ n'est pas continue en $0$ (la limite à droite vaut $1=f(0)$, mais cela ne suffit pas). Par contraposée du théorème « dérivable implique continue », $f$ n'est pas non plus dérivable en $0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Analyser A et C.**
A est vraie : c'est le théorème « dérivable implique continue ». C est vraie : c'est la contraposée de ce théorème ; si $f$ n'est pas continue en $a$, elle ne peut pas être dérivable en $a$.

**Étape 2 — Analyser B.**
B est fausse : la réciproque n'est pas vraie. Contre-exemple : $f(x)=\lvert x\rvert$ est continue en $0$ (car $\lvert h\rvert \to 0$ quand $h \to 0$), mais n'est pas dérivable en $0$, car $\frac{\lvert h\rvert}{h}$ vaut $1$ pour $h>0$ et $-1$ pour $h<0$.

**Étape 3 — Analyser D.**
D est fausse : « non dérivable $\Rightarrow$ non continue » est la contraposée de la réciproque. Elle est réfutée par le même exemple : $f(x)=\lvert x\rvert$ n'est pas dérivable en $0$ mais y est continue.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. » et la proposition C : « Si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$. ».`,
    r`**Étape 1 — Calculer la limite en $1$.**
Pour $x\ne 1$, on factorise $x^2-1=(x-1)(x+1)$, donc
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$
Quand $x \to 1$ (avec $x\ne 1$), $f(x)$ tend vers $1+1=2$. Ainsi $\lim_{x \to 1} f(x)=2$.

**Étape 2 — Montrer que $f$ n'est pas continue en $1$.**
L'énoncé donne $f(1)=3$, alors que la limite en $1$ vaut $2$. On a $\lim_{x \to 1} f(x)\ne f(1)$ : $f$ n'est pas continue en $1$.

**Étape 3 — En déduire que $f$ n'est pas dérivable en $1$.**
Par contraposée du théorème « dérivable implique continue », $f$ n'est pas dérivable en $1$. On le vérifie directement : pour $h\ne 0$, $f(1+h)=\frac{(1+h)^2-1}{h}=\frac{2h+h^2}{h}=2+h$, donc
$$\frac{f(1+h)-f(1)}{h}=\frac{2+h-3}{h}=\frac{h-1}{h}=1-\frac{1}{h}.$$
Quand $h \to 0^+$, cela tend vers $-\infty$ ; quand $h \to 0^-$, cela tend vers $+\infty$ : aucune limite finie.

> **Conclusion.** On a $\lim_{x \to 1} f(x)=\boxed{2}$.`,
    r`**Étape 1 — Étudier la continuité en $1$.**
On a $f(1)=1^2=1$. À gauche, pour $x<1$ proche de $1$, $f(x)=x^2$, donc $\lim_{x \to 1^-} f(x)=1$. À droite, pour $x>1$, $f(x)=x+3$, donc $\lim_{x \to 1^+} f(x)=4$. Les limites à gauche et à droite diffèrent : $f$ n'est pas continue en $1$.

**Étape 2 — En déduire la non-dérivabilité.**
Par contraposée du théorème « dérivable implique continue », si $f$ n'est pas continue en $1$, alors $f$ n'est pas dérivable en $1$. La proposition B est donc correcte.

**Étape 3 — Écarter les autres propositions.**
A est faux puisque $f$ n'est pas continue en $1$ ; C est faux car la dérivabilité exigerait la continuité ; D est faux car $f(1)=1$ est bien défini. On peut aussi voir directement que le quotient $\frac{f(1+h)-f(1)}{h}$ tend vers $+\infty$ quand $h \to 0^+$ (numérateur $4-1=3$ environ, dénominateur $h$).

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas continue en $1$, donc $f$ n'est pas dérivable en $1$. ».`,
    r`**Étape 1 — Continuité de $f(x)=\lvert x\rvert$ en $0$.**
Pour tout réel $h$, $f(0+h)=\lvert h\rvert$ tend vers $0$ quand $h \to 0$, et $f(0)=\lvert 0\rvert=0$. Donc $f$ est continue en $0$ : A est vraie.

**Étape 2 — Dérivabilité en $0$.**
Pour $h\ne 0$ :
$$\frac{f(0+h)-f(0)}{h}=\frac{\lvert h\rvert}{h}=\begin{cases} 1 & \text{si } h>0, \\ -1 & \text{si } h<0. \end{cases}$$
Ce quotient ne tend ni vers $0$ ni vers une limite unique quand $h \to 0$. Donc B et D sont fausses, et $f$ n'est pas dérivable en $0$.

**Étape 3 — Conclure sur la réciproque.**
$f$ est continue en $0$ mais non dérivable en $0$ : la réciproque du théorème « dérivable implique continue » est fausse, et $f$ en est un contre-exemple. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue en $0$. » et la proposition C : « La réciproque du théorème « dérivable implique continue » est fausse, et $f$ en est un contre-exemple. ».`,
    r`**Étape 1 — Faire apparaître le taux d'accroissement en $2$.**
Posons $k=3h$. Quand $h \to 0$, on a $k \to 0$, et $k\ne 0$ dès que $h\ne 0$. Alors
$$\frac{f(2+3h)-f(2)}{h}=\frac{f(2+k)-f(2)}{k/3}=3\times\frac{f(2+k)-f(2)}{k}.$$

**Étape 2 — Passer à la limite.**
Comme $f$ est dérivable en $2$ avec $f'(2)=-2$, le quotient $\frac{f(2+k)-f(2)}{k}$ tend vers $-2$ quand $k \to 0$. En multipliant par $3$ :
$$\lim_{h \to 0}\frac{f(2+3h)-f(2)}{h}=3\times(-2)=-6.$$
La valeur de $f(2)=3$ ne joue aucun rôle dans ce calcul.

**Étape 3 — Vérification sur un exemple.**
Pour $f(x)=-2x+7$ : $f(2)=3$, $f(2+3h)=3-6h$, donc $\frac{f(2+3h)-f(2)}{h}=\frac{-6h}{h}=-6$. La formule est cohérente.

> **Conclusion.** La limite cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Identifier la forme logique.**
L'affirmation « si $f$ n'est pas dérivable en $a$, alors $f$ n'est pas continue en $a$ » est la contraposée de « si $f$ est continue en $a$, alors $f$ est dérivable en $a$ », c'est-à-dire la réciproque du théorème du cours. Cette réciproque est fausse.

**Étape 2 — Donner un contre-exemple.**
La fonction $f(x)=\lvert x\rvert$ est continue en $0$, car $\lvert h\rvert \to 0=f(0)$ quand $h \to 0$. En revanche, pour $h\ne 0$,
$$\frac{f(h)-f(0)}{h}=\frac{\lvert h\rvert}{h}$$
vaut $1$ si $h>0$ et $-1$ si $h<0$ : ce quotient n'a pas de limite unique, donc $f$ n'est pas dérivable en $0$.

**Étape 3 — Conclure.**
On a donc une fonction non dérivable en $0$ mais continue en $0$ : l'implication « non dérivable $\Rightarrow$ non continue » est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $\lim_{x \to 3} f(x)$.**
Pour $x\ne 3$, $x^2-9=(x-3)(x+3)$, donc
$$f(x)=\frac{(x-3)(x+3)}{x-3}=x+3 \qquad\text{et}\qquad \lim_{x \to 3} f(x)=3+3=6.$$

**Étape 2 — Étudier la continuité et la dérivabilité avec $f(3)=5$.**
On a $\lim_{x \to 3} f(x)=6\ne 5=f(3)$ : $f$ n'est pas continue en $3$. Par contraposée du théorème « dérivable implique continue », $f$ n'est pas dérivable en $3$.

**Étape 3 — Choisir la valeur de $f(3)$ qui rend $f$ dérivable.**
Pour rendre $f$ continue en $3$, il faut et il suffit de poser $f(3)=6$. Vérifions qu'alors $f$ est dérivable en $3$ : pour $h\ne 0$,
$$f(3+h)=\frac{(3+h)^2-9}{3+h-3}=\frac{9+6h+h^2-9}{h}=6+h,$$
donc
$$\frac{f(3+h)-f(3)}{h}=\frac{(6+h)-6}{h}=\frac{h}{h}=1.$$
Le quotient est constamment égal à $1$, donc tend vers $1$ : $f'(3)=1$. La valeur convenable est bien $6$.

> **Conclusion.** Il faut poser $f(3)=\boxed{6}$.`,
    r`**Étape 1 — Factoriser la différence de carrés.**
Pour tout réel $h$, avec $A=f(a+h)$ et $B=f(a)$ :
$$f(a+h)^2-f(a)^2=(A-B)(A+B)=\bigl(f(a+h)-f(a)\bigr)\bigl(f(a+h)+f(a)\bigr).$$
En divisant par $h\ne 0$ :
$$\frac{f(a+h)^2-f(a)^2}{h}=\frac{f(a+h)-f(a)}{h}\times\bigl(f(a+h)+f(a)\bigr).$$

**Étape 2 — Déterminer la limite de chaque facteur.**
D'une part, par définition du nombre dérivé en $a$ :
$$\lim_{h \to 0}\frac{f(a+h)-f(a)}{h}=f'(a)=3.$$
D'autre part, $f$ est dérivable en $a$, donc continue en $a$ (théorème du cours) : $f(a+h) \to f(a)=4$ quand $h \to 0$. Ainsi $f(a+h)+f(a) \to 4+4=8$.

**Étape 3 — Multiplier les limites.**
Par limite d'un produit :
$$\lim_{h \to 0}\frac{f(a+h)^2-f(a)^2}{h}=3\times 8=24.$$

**Étape 4 — Vérification sur un exemple.**
Pour $f(x)=3x-8$ et $a=4$ : $f(4)=4$, $f(4+h)=4+3h$, donc $(4+3h)^2-16=24h+9h^2$ et, divisé par $h$, on obtient $24+9h$, de limite $24$.

> **Conclusion.** La limite cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Rappeler la démonstration du cours.**
Si $f$ est dérivable en $a$, alors pour $h\ne 0$ :
$$f(a+h)-f(a)=h\times\frac{f(a+h)-f(a)}{h}.$$

**Étape 2 — Passer à la limite dans le produit.**
Quand $h \to 0$, le premier facteur $h$ tend vers $0$ et le second, le taux d'accroissement, tend vers $f'(a)$, un nombre réel fini. Par limite d'un produit, $f(a+h)-f(a)$ tend vers $0\times f'(a)=0$, donc $f(a+h)$ tend vers $f(a)$. L'argument D est donc correct.

**Étape 3 — Écarter A, B et C.**
A est faux : $f(a+h)-f(a)$ est un accroissement, il tend vers $0$ et non vers $f'(a)$ ; c'est le quotient qui tend vers $f'(a)$. B est faux : la somme $h+T(h)$ n'est pas égale à $f(a+h)-f(a)$ et, elle, tendrait vers $f'(a)$. C est faux : $h$ tend vers $0$ et n'est jamais remplacé par $1$ dans cette limite.

> **Conclusion.** La bonne réponse est la proposition D : « $f(a+h)-f(a)=h\times\dfrac{f(a+h)-f(a)}{h}$ ; le premier facteur tend vers $0$, le second vers $f'(a)$, nombre fini, donc le produit tend vers $0$. ».`,
    r`**Étape 1 — Analyser A.**
A est vraie : c'est la contraposée du théorème « dérivable implique continue ». Si $f$ n'est pas continue en $a$, elle ne peut pas être dérivable en $a$.

**Étape 2 — Analyser B et C.**
B est vraie : par définition, $f$ est dérivable en $a$ si et seulement si le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ tend vers un nombre réel fini quand $h \to 0$. S'il n'a pas de limite, $f$ n'est pas dérivable en $a$.
C est vraie aussi : $+\infty$ n'est pas un nombre réel fini, donc la condition de dérivabilité n'est pas remplie. Exemple : pour $f(x)=\sqrt{x}$ en $a=0$, le taux vaut $\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h \to 0^+$.

**Étape 3 — Analyser D.**
D est fausse : être continue en $a$ avec $f(a)=0$ n'empêche pas la dérivabilité. Par exemple $f(x)=x$ est dérivable en $0$, avec $f(0)=0$ et $f'(0)=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ n'est pas continue en $a$. », la proposition B : « Le taux d'accroissement de $f$ en $a$ n'a pas de limite quand $h$ tend vers $0$. » et la proposition C : « Le taux d'accroissement de $f$ en $a$ tend vers $+\infty$ quand $h$ tend vers $0$. ».`,
    r`**Étape 1 — Traduire la continuité en $1$.**
On a $f(1)=1^2=1$. Pour $h>0$, $f(1+h)=a(1+h)+b$, donc $\lim_{h \to 0^+} f(1+h)=a+b$. La dérivabilité en $1$ impose la continuité en $1$ (théorème du cours), d'où
$$a+b=1.$$

**Étape 2 — Calculer le taux d'accroissement à gauche.**
Pour $h<0$ assez proche de $0$, on a $1+h<1$, donc $f(1+h)=(1+h)^2=1+2h+h^2$. Ainsi
$$\frac{f(1+h)-f(1)}{h}=\frac{1+2h+h^2-1}{h}=\frac{h(2+h)}{h}=2+h,$$
qui tend vers $2$ quand $h \to 0^-$.

**Étape 3 — Calculer le taux d'accroissement à droite.**
Pour $h>0$, $1+h>1$, donc $f(1+h)=a(1+h)+b=a+b+ah$. Comme $a+b=1$, il vient $f(1+h)=1+ah$, et
$$\frac{f(1+h)-f(1)}{h}=\frac{1+ah-1}{h}=\frac{ah}{h}=a.$$

**Étape 4 — Conclure.**
Pour que $f$ soit dérivable en $1$, les limites à gauche et à droite du taux d'accroissement doivent être égales : $a=2$. Alors $b=1-a=1-2=-1$. Vérification : $f(x)=2x-1$ pour $x>1$, et $f(1)=1=2\times 1-1$ : la continuité et le raccord des pentes sont bien assurés.

> **Conclusion.** La valeur cherchée est $b=\boxed{-1}$.`,
  ],
  "1re-derivation-p2-s0": [
    r`**Étape 1 — Retrouver la formule.**
La droite passant par $A(a\,;\,f(a))$ et de coefficient directeur $m$ a pour équation $y-f(a)=m(x-a)$, soit $y=m(x-a)+f(a)$. Pour la tangente, le coefficient directeur est $m=f'(a)$, d'où
$$y=f'(a)(x-a)+f(a).$$

**Étape 2 — Écarter les autres propositions.**
B échange $f(a)$ et $f'(a)$ ; C oublie le « $-a$ » dans $x-a$ : en développant, l'ordonnée à l'origine de la tangente est $f(a)-af'(a)$ et non $f(a)$ ; D cumule les deux erreurs. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $y=f'(a)(x-a)+f(a)$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
On a $f(3)=3^2=9$. Comme $f'(x)=2x$, on obtient $f'(3)=2\times 3=6$.

**Étape 2 — Appliquer la formule de la tangente.**
La tangente en $A(3\,;\,9)$ a pour coefficient directeur $6$ et passe par $A$ :
$$y=6(x-3)+9=6x-18+9=6x-9.$$

**Étape 3 — Vérification.**
Le point $A(3\,;\,9)$ vérifie l'équation : $6\times 3-9=18-9=9$. Le coefficient directeur est bien $6$.

> **Conclusion.** L'équation réduite de la tangente est $\boxed{y=6x-9}$.`,
    r`**Étape 1 — Calculer $f(2)$.**
On a $f(2)=2^2-3\times 2=4-6=-2$. Le point de contact est donc $A(2\,;\,-2)$.

**Étape 2 — Calculer $f'(2)$.**
La fonction $f(x)=x^2-3x$ a pour dérivée $f'(x)=2x-3$. Donc $f'(2)=2\times 2-3=4-3=1$.

**Étape 3 — Interpréter et vérifier.**
Le coefficient directeur de la tangente en $A$ est $f'(2)=1$, et son équation est $y=1(x-2)-2=x-4$. On vérifie qu'elle passe par $A$ : $2-4=-2$.

> **Conclusion.** On obtient $f'(2)=\boxed{1}$.`,
    r`**Étape 1 — Traduire « tangente horizontale ».**
Une droite horizontale a pour coefficient directeur $0$. La tangente en $A(a\,;\,f(a))$ a donc pour pente $0$.

**Étape 2 — Relier la pente à $f'(a)$.**
Par définition, la tangente en $A(a\,;\,f(a))$ a pour coefficient directeur $f'(a)$. Si elle est horizontale, alors $f'(a)=0$.

**Étape 3 — Illustration.**
Pour $f(x)=x^2$, au point $A(0\,;\,0)$, on a $f'(0)=0$ et la tangente est la droite $y=0$, horizontale. Au contraire, en $A(1\,;\,1)$, $f'(1)=2\ne 0$ et la tangente est oblique.

> **Conclusion.** On a $f'(a)=0$ ; la réponse est « 0 ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=\frac11=1$. Comme $f'(x)=-\frac{1}{x^2}$, on obtient $f'(1)=-\frac{1}{1^2}=-1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $A(1\,;\,1)$ a pour coefficient directeur $-1$ et passe par $A$ :
$$y=-1(x-1)+1=-x+1+1=-x+2.$$

**Étape 3 — Écarter les autres propositions.**
A ($y=x$) et C ($y=-x$) passent par l'origine et ne vérifient pas $y(1)=1$ ; de plus leur pente vaut $1$ ou $-1$, mais A ne passe pas par $A(1\,;\,1)$. D ($y=x+2$) a pour pente $1$, ce qui est le mauvais signe. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $y=-x+2$ ».`,
    r`**Étape 1 — Calculer l'équation de la tangente.**
On a $f(3)=3^2=9$ et $f'(3)=2\times 3=6$, donc
$$y=6(x-3)+9=6x-18+9=6x-9.$$

**Étape 2 — Lire l'ordonnée à l'origine.**
Dans l'équation réduite $y=6x+p$, on lit $p=-9$.

**Étape 3 — Éviter le piège et écarter les distracteurs.**
L'ordonnée à l'origine n'est pas $f(3)=9$ (proposition A) : il faut développer $6(x-3)+9$ ; le terme constant vaut $f(a)-af'(a)=9-3\times 6=-9$. C ($3$) est l'abscisse du point de contact, B ($-3$) est une erreur de signe.

> **Conclusion.** La bonne réponse est la proposition D : « $-9$ ».`,
    r`**Étape 1 — Calculer $f(-1)$.**
On a $f(-1)=(-1)^3=-1$, donc le point de contact est $A(-1\,;\,-1)$.

**Étape 2 — Calculer $f'(-1)$.**
La fonction $f(x)=x^3$ a pour dérivée $f'(x)=3x^2$, donc $f'(-1)=3\times(-1)^2=3$.

**Étape 3 — Écrire l'équation de la tangente.**
$$y=3\bigl(x-(-1)\bigr)+(-1)=3(x+1)-1=3x+3-1=3x+2.$$

**Étape 4 — Vérification.**
En $x=-1$ : $3\times(-1)+2=-1=f(-1)$ ; la droite passe bien par $A$ et son coefficient directeur est $3$.

> **Conclusion.** L'équation réduite de la tangente est $\boxed{y=3x+2}$.`,
    r`**Étape 1 — Calculer $f(4)$ et $f'(4)$.**
On a $f(4)=\sqrt4=2$. La dérivée de $f(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$ est $f'(x)=\frac{1}{2\sqrt{x}}$, donc $f'(4)=\frac{1}{2\sqrt4}=\frac14$.

**Étape 2 — Développer l'équation donnée.**
$$y=\frac14(x-4)+2=\frac14 x-1+2=\frac14 x+1.$$

**Étape 3 — Lire l'ordonnée à l'origine et vérifier.**
L'ordonnée à l'origine est $p=1$. Vérification : pour $x=4$, $\frac14\times 4+1=1+1=2=f(4)$, la tangente passe bien par $A(4\,;\,2)$.

> **Conclusion.** L'ordonnée à l'origine vaut $\boxed{1}$.`,
    r`**Étape 1 — Tester le point $O(0\,;\,0)$.**
Pour $x=0$, l'équation $y=4x-4$ donne $y=-4\ne 0$. Donc $O$ n'appartient pas à la tangente.

**Étape 2 — Tester $B$, $C$ et $D$.**
Pour $B(1\,;\,0)$ : $4\times 1-4=0$, donc $B$ appartient à la tangente.
Pour $C(3\,;\,8)$ : $4\times 3-4=12-4=8$, donc $C$ appartient à la tangente.
Pour $D(0\,;\,-4)$ : $4\times 0-4=-4$, donc $D$ appartient à la tangente.

**Étape 3 — Vérification.**
Deux points suffisent à déterminer la droite : $B(1\,;\,0)$ et $D(0\,;\,-4)$ donnent bien un coefficient directeur de $\frac{0-(-4)}{1-0}=4$. $C$ est aligné avec $B$ et $D$ car ses coordonnées vérifient l'équation.

> **Conclusion.** Les points appartenant à la tangente sont la proposition B : « $B(1\,;\,0)$ », la proposition C : « $C(3\,;\,8)$ » et la proposition D : « $D(0\,;\,-4)$ ».`,
    r`**Étape 1 — Exprimer la pente de la tangente en $A(a\,;\,a^2)$.**
Pour $f(x)=x^2$, on a $f'(x)=2x$, donc la tangente en $A(a\,;\,a^2)$ a pour coefficient directeur $2a$.

**Étape 2 — Traduire la condition de parallélisme.**
Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $y=6x+1$ a pour coefficient directeur $6$, donc
$$2a=6 \iff a=3.$$

**Étape 3 — Vérification.**
Pour $a=3$, la tangente est $y=6(x-3)+9=6x-9$ : son coefficient directeur est bien $6$, comme celui de $y=6x+1$.

> **Conclusion.** L'abscisse cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer l'équation de la tangente.**
Pour $f(x)=x^2$ en $a=3$ : $f(3)=9$, $f'(3)=6$, donc
$$y=6(x-3)+9=6x-9.$$

**Étape 2 — Chercher l'intersection avec l'axe des abscisses.**
Un point de l'axe des abscisses a pour ordonnée $0$. On résout donc
$$6x-9=0 \iff 6x=9 \iff x=\frac96=\frac32=1{,}5.$$

**Étape 3 — Vérification.**
Le point obtenu est $\left(\frac32\,;\,0\right)$. Il vérifie l'équation : $6\times\frac32-9=9-9=0$.

> **Conclusion.** La tangente coupe l'axe des abscisses en $x_0=\boxed{1.5}$.`,
    r`**Étape 1 — Déterminer l'équation de la tangente.**
Pour $f(x)=x^2$ en $a=1$ : $f(1)=1$ et $f'(1)=2$, donc
$$y=2(x-1)+1=2x-2+1=2x-1.$$

**Étape 2 — Tester les quatre points.**
Pour $P(2\,;\,3)$ : $2\times 2-1=3$, donc $P$ appartient à la tangente.
Pour $Q(2\,;\,5)$ : $2\times 2-1=3\ne 5$.
Pour $R(0\,;\,1)$ : $2\times 0-1=-1\ne 1$.
Pour $S(3\,;\,4)$ : $2\times 3-1=5\ne 4$.

**Étape 3 — Conclure.**
Seul $P(2\,;\,3)$ vérifie l'équation de la tangente.

> **Conclusion.** La bonne réponse est la proposition A : « $P(2\,;\,3)$ ».`,
    r`**Étape 1 — Exprimer la pente de la tangente en $2$.**
On a $f'(x)=2x+m$, donc le coefficient directeur de la tangente au point d'abscisse $2$ est $f'(2)=4+m$.

**Étape 2 — Lire la pente dans l'équation donnée.**
La droite $y=2x-3$ a pour coefficient directeur $2$. On doit donc avoir
$$4+m=2 \iff m=-2.$$

**Étape 3 — Vérification complète.**
Avec $m=-2$, $f(x)=x^2-2x+1$, donc $f(2)=4-4+1=1$ et $f'(2)=4-2=2$. La tangente est $y=2(x-2)+1=2x-3$, ce qui correspond bien à l'équation annoncée.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=2^3-2\times 2=8-4=4$. La dérivée est $f'(x)=3x^2-2$, donc $f'(2)=3\times 4-2=12-2=10$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $A(2\,;\,4)$ a pour coefficient directeur $10$ :
$$y=10(x-2)+4=10x-20+4=10x-16.$$

**Étape 3 — Vérification.**
En $x=2$ : $10\times 2-16=20-16=4=f(2)$. La droite passe par $A$ et sa pente vaut $10$.

> **Conclusion.** L'équation réduite de la tangente est $\boxed{10x-16}$.`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : par définition, la tangente en $A$ est la droite passant par $A(a\,;\,f(a))$. B est vraie : son coefficient directeur est $f'(a)$.

**Étape 2 — Analyser C.**
C est fausse. En développant l'équation :
$$y=f'(a)(x-a)+f(a)=f'(a)x+\bigl(f(a)-af'(a)\bigr),$$
donc l'ordonnée à l'origine vaut $f(a)-af'(a)$, qui n'est pas $f(a)$ en général. Exemple : pour $f(x)=x^2$ en $a=2$, $f(2)=4$ mais la tangente $y=4x-4$ a pour ordonnée à l'origine $-4$.

**Étape 3 — Analyser D.**
D est vraie : c'est la formule du cours $y=f'(a)(x-a)+f(a)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T$ passe par le point $A(a\,;\,f(a))$. », la proposition B : « Le coefficient directeur de $T$ est $f'(a)$. » et la proposition D : « $T$ a pour équation $y=f'(a)(x-a)+f(a)$. ».`,
    r`**Étape 1 — Équation de la tangente en $A(a\,;\,a^2)$.**
Pour $f(x)=x^2$, on a $f(a)=a^2$ et $f'(a)=2a$, donc la tangente en $A$ a pour équation
$$y=2a(x-a)+a^2=2ax-a^2.$$

**Étape 2 — Imposer le passage par $P(3\,;\,5)$.**
Le point $P(3\,;\,5)$ appartient à cette tangente si et seulement si
$$5=2a\times 3-a^2 \iff a^2-6a+5=0.$$
Le discriminant vaut $\Delta=36-20=16$, donc $a=\frac{6-4}{2}=1$ ou $a=\frac{6+4}{2}=5$.

**Étape 3 — Vérifier et choisir la plus petite abscisse.**
Pour $a=1$ : tangente $y=2x-1$, et $2\times 3-1=5$ ✓. Pour $a=5$ : tangente $y=10x-25$, et $10\times 3-25=5$ ✓. La plus petite abscisse de contact est donc $1$.

> **Conclusion.** La plus petite abscisse de contact est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le parallélisme pour trouver $a$.**
On a $f'(x)=3x^2-3$. La tangente en $a$ est parallèle à $y=9x$ si et seulement si
$$3a^2-3=9 \iff 3a^2=12 \iff a^2=4.$$
Comme $a>0$, on obtient $a=2$.

**Étape 2 — Calculer le point de contact et l'équation.**
$f(2)=2^3-3\times 2+1=8-6+1=3$, et $f'(2)=9$. La tangente est
$$y=9(x-2)+3=9x-18+3=9x-15.$$

**Étape 3 — Lire et vérifier.**
L'ordonnée à l'origine vaut $-15$. Vérification : en $x=2$, $9\times 2-15=3=f(2)$, et la pente est $9$, comme celle de $y=9x$.

> **Conclusion.** L'ordonnée à l'origine vaut $\boxed{-15}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=2^3-3\times 2=8-6=2$. La dérivée est $f'(x)=3x^2-3$, donc $f'(2)=3\times 4-3=12-3=9$.

**Étape 2 — Écrire l'équation de la tangente.**
$$y=9(x-2)+2=9x-18+2=9x-16.$$

**Étape 3 — Vérification.**
En $x=2$ : $9\times 2-16=18-16=2=f(2)$. La tangente passe par $A(2\,;\,2)$ et son coefficient directeur est $9$.

> **Conclusion.** L'équation réduite de la tangente est $\boxed{9x-16}$.`,
    r`**Étape 1 — Développer l'équation de la tangente.**
Pour tout réel $x$ :
$$y=f'(a)(x-a)+f(a)=f'(a)x+\bigl(f(a)-af'(a)\bigr).$$
L'ordonnée à l'origine de la tangente est donc $p=f(a)-af'(a)$.

**Étape 2 — Traduire « passe par l'origine ».**
La tangente passe par $O(0\,;\,0)$ si et seulement si $p=0$, c'est-à-dire
$$f(a)-af'(a)=0 \iff f(a)=af'(a).$$
L'équivalence est donc vraie.

**Étape 3 — Illustration.**
Pour $f(x)=x^2$ en $a=2$ : $f(2)=4$ et $2f'(2)=2\times 4=8\ne 4$ ; la tangente $y=4x-4$ ne passe pas par $O$. En $a=0$ : $f(0)=0=0\times f'(0)$, et la tangente $y=0$ passe bien par $O$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer la pente des tangentes.**
Pour $f(x)=x^3-3x$, on a $f'(x)=3x^2-3$. La tangente au point d'abscisse $a$ a pour coefficient directeur $3a^2-3$.

**Étape 2 — Imposer le parallélisme avec $y=6x$.**
Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur. On résout donc
$$3a^2-3=6 \iff 3a^2=9 \iff a^2=3 \iff a=\sqrt3 \text{ ou } a=-\sqrt3.$$

**Étape 3 — Compter les tangentes.**
Les deux valeurs $a=\sqrt3$ et $a=-\sqrt3$ sont distinctes et donnent deux points de contact différents (car $f(\sqrt3)\ne f(-\sqrt3)$ : la fonction n'est pas paire). Il y a donc exactement deux tangentes parallèles à $y=6x$.

**Étape 4 — Écarter les autres propositions.**
L'équation $a^2=3$ admet exactement deux solutions réelles : ni $0$, ni $1$, ni $3$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
  ],
  "1re-derivation-p2-s1": [
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h>0$ :
$$\frac{f(0+h)-f(0)}{h}=\frac{\sqrt{h}-0}{h}=\frac{\sqrt h}{h}=\frac{1}{\sqrt h}.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0^+$, $\sqrt h \to 0^+$, donc $\frac{1}{\sqrt h} \to +\infty$. La limite n'est pas un nombre réel fini : $f$ n'est pas dérivable en $0$.

**Étape 3 — Identifier la tangente.**
Quand le taux d'accroissement tend vers $+\infty$, la courbe admet une tangente verticale en $O(0\,;\,0)$. Cette droite passe par $O$ et est parallèle à l'axe des ordonnées : son équation est $x=0$.
On écarte A ($f(0)=0$ ne donne pas la dérivabilité), C (une tangente existe bien) et D ($+\infty$ n'est pas un nombre, donc pas une dérivée).

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas dérivable en $0$, mais sa courbe admet la tangente verticale d'équation $x=0$. ».`,
    r`**Étape 1 — Écrire le taux d'accroissement.**
Pour $h>0$ :
$$\frac{f(0+h)-f(0)}{h}=\frac{\sqrt h}{h}=\frac{1}{\sqrt h}.$$
On cherche $h>0$ tel que $\frac{1}{\sqrt h}=5$.

**Étape 2 — Résoudre l'équation.**
$$\frac{1}{\sqrt h}=5 \iff \sqrt h=\frac15 \iff h=\left(\frac15\right)^2=\frac{1}{25}=0{,}04.$$

**Étape 3 — Vérifier.**
Pour $h=0{,}04$, $\sqrt h=\sqrt{0{,}04}=0{,}2$, donc $\frac{1}{\sqrt h}=\frac{1}{0{,}2}=5$. Pour cette valeur, la pente de la sécante $(OM_h)$ vaut $5$, alors que pour $h$ encore plus petit elle continue d'augmenter vers $+\infty$.

> **Conclusion.** La valeur cherchée est $h=\boxed{0.04}$.`,
    r`**Étape 1 — Reconnaître la situation.**
Pour $f(x)=\sqrt{x}$ en $0$ : $\frac{f(0+h)-f(0)}{h}=\frac{\sqrt h}{h}=\frac{1}{\sqrt h}$, qui tend vers $+\infty$ quand $h \to 0^+$. Le taux d'accroissement tend vers $+\infty$ : la courbe admet une tangente verticale en $O(0\,;\,0)$.

**Étape 2 — Écrire l'équation de cette droite.**
Une droite verticale passant par $O(0\,;\,0)$ est l'axe des ordonnées, d'équation $x=0$. Elle n'a pas d'équation réduite de la forme $y=mx+p$, car son coefficient directeur n'existe pas.

**Étape 3 — Vérifier.**
Tous les points de la droite $x=0$ ont pour abscisse $0$ ; elle est bien verticale et passe par $O$.

> **Conclusion.** L'équation de la tangente verticale est $x=0$ ; la réponse est « x=0 ».`,
    r`**Étape 1 — Interpréter la limite.**
Le quotient $\frac{f(a+h)-f(a)}{h}$ tend vers $-\infty$ : la pente de la sécante $(AM_h)$ devient infinie en valeur absolue. Ce n'est pas un nombre fini, donc $f$ n'est pas dérivable en $a$.

**Étape 2 — En déduire la tangente.**
D'après le cours, lorsque le taux d'accroissement tend vers $+\infty$ ou $-\infty$ quand $h \to 0$, la courbe admet en $A(a\,;\,f(a))$ une tangente verticale. Cette droite est parallèle à l'axe des ordonnées et passe par $A$ : son équation est $x=a$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
A correspondrait à un taux tendant vers $0$ (pente nulle). B est faux : la tangente verticale existe bien, même si $f$ n'est pas dérivable. D est faux : une tangente verticale n'a pas de coefficient directeur réel, on ne peut pas écrire $y=mx+p$.

> **Conclusion.** La bonne réponse est la proposition C : « Elle admet une tangente verticale d'équation $x=a$. ».`,
    r`**Étape 1 — Repérer le domaine de définition.**
$f(x)=\sqrt{x+2}$ est définie si $x+2\ge 0$, soit $x\ge -2$. Pour $a>-2$, on a $f'(a)=\frac{1}{2\sqrt{a+2}}$ : limite finie, la tangente n'est pas verticale.

**Étape 2 — Étudier le bord du domaine, $a=-2$.**
Pour $h>0$ :
$$\frac{f(-2+h)-f(-2)}{h}=\frac{\sqrt{(-2+h)+2}-\sqrt 0}{h}=\frac{\sqrt h}{h}=\frac{1}{\sqrt h}.$$
Quand $h \to 0^+$, ce quotient tend vers $+\infty$ : la courbe admet une tangente verticale en $A(-2\,;\,0)$, d'équation $x=-2$.

**Étape 3 — Vérifier.**
La courbe de $f$ est la demi-parabole d'axe horizontal $y^2=x+2$ ($y\ge 0$), de sommet $A(-2\,;\,0)$ ; en ce sommet, la tangente est bien la droite verticale $x=-2$.

> **Conclusion.** L'abscisse cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Repérer le bord du domaine.**
$f(x)=\sqrt{4-x}$ est définie pour $4-x\ge 0$, soit $x\le 4$. Pour $x<4$, la fonction est dérivable avec $f'(x)=-\frac{1}{2\sqrt{4-x}}$ finie : la tangente n'est pas verticale. Le candidat est donc le bord $a=4$.

**Étape 2 — Calculer le taux d'accroissement en $a=4$.**
Pour $h<0$ : $f(4+h)=\sqrt{4-(4+h)}=\sqrt{-h}$ et $f(4)=0$, donc
$$\frac{f(4+h)-f(4)}{h}=\frac{\sqrt{-h}}{h}=-\frac{\sqrt{-h}}{-h}=-\frac{1}{\sqrt{-h}}.$$
Quand $h \to 0^-$, $\sqrt{-h} \to 0^+$, donc ce quotient tend vers $-\infty$ : la courbe admet une tangente verticale en $A(4\,;\,0)$, d'équation $x=4$.

**Étape 3 — Écarter les autres propositions.**
Pour $a=-4$, $a=0$ ou $a=2$, on a $a<4$ : $f$ est dérivable en $a$ et la tangente y est oblique, pas verticale.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $a=-2$.**
Pour $h>0$ : $f(-2+h)=\sqrt{3(-2+h)+6}=\sqrt{3h}=\sqrt3\,\sqrt h$ et $f(-2)=0$. Donc
$$T(h)=\frac{f(-2+h)-f(-2)}{h}=\frac{\sqrt3\,\sqrt h}{h}=\frac{\sqrt3}{\sqrt h}.$$
Quand $h \to 0^+$, $T(h) \to +\infty$ : la courbe admet une tangente verticale en $A(-2\,;\,0)$, d'équation $x=-2$.

**Étape 2 — Évaluer pour $h=\frac13$.**
$$T\left(\frac13\right)=\frac{\sqrt3}{\sqrt{1/3}}=\sqrt3\times\sqrt3=3.$$

**Étape 3 — Vérification directe.**
Pour $h=\frac13$, $f\left(-2+\frac13\right)=f\left(-\frac53\right)=\sqrt{-5+6}=1$ et $f(-2)=0$, donc le taux vaut $\frac{1-0}{1/3}=3$.

> **Conclusion.** Pour $h=\dfrac13$, le taux vaut $\boxed{3}$.`,
    r`**Étape 1 — Tester A et B.**
A : en $0$, $\frac{\sqrt h-0}{h}=\frac{1}{\sqrt h}\to +\infty$ quand $h \to 0^+$ : $f$ n'est pas dérivable en $0$ et la courbe admet la tangente verticale $x=0$. A convient.
B : en $4$, $f'(4)=\frac{1}{2\sqrt4}=\frac14$, limite finie : $f$ est dérivable en $4$, la tangente est oblique. B ne convient pas.

**Étape 2 — Tester C et D.**
C : pour $f(x)=\sqrt{1-x}$ en $a=1$ et $h<0$, $f(1+h)=\sqrt{-h}$, donc
$$\frac{f(1+h)-f(1)}{h}=\frac{\sqrt{-h}}{h}=-\frac{1}{\sqrt{-h}}\to -\infty \quad\text{quand } h \to 0^-.$$
$f$ n'est pas dérivable en $1$ et la courbe admet la tangente verticale $x=1$. C convient.
D : pour $\lvert x\rvert$ en $0$, le quotient vaut $1$ si $h>0$ et $-1$ si $h<0$ : limites finies différentes, point anguleux, aucune tangente verticale. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=\sqrt{x}$ en $a=0$ » et la proposition C : « $f(x)=\sqrt{1-x}$ en $a=1$ ».`,
    r`**Étape 1 — Déterminer le domaine de définition.**
$f(x)=\sqrt{2x+1}$ est définie si $2x+1\ge 0$, soit $x\ge -\frac12$. Pour $a>-\frac12$, la fonction est dérivable avec $f'(a)=\frac{1}{\sqrt{2a+1}}$ (limite finie) : la tangente n'est pas verticale.

**Étape 2 — Étudier le bord du domaine $a=-\frac12$.**
Pour $h>0$ :
$$\frac{f\left(-\frac12+h\right)-f\left(-\frac12\right)}{h}=\frac{\sqrt{2\left(-\frac12+h\right)+1}-\sqrt 0}{h}=\frac{\sqrt{2h}}{h}=\frac{\sqrt2}{\sqrt h}.$$
Quand $h \to 0^+$, ce quotient tend vers $+\infty$ : la courbe admet une tangente verticale en $A\left(-\frac12\,;\,0\right)$, d'équation $x=-\frac12$.

> **Conclusion.** L'abscisse cherchée est $\boxed{-0.5}$.`,
    r`**Étape 1 — Rappeler le critère du cours.**
Le cours énonce : lorsque le taux d'accroissement tend vers $+\infty$ ou $-\infty$ quand $h$ tend vers $0$, la courbe admet une tangente verticale en $A(a\,;\,f(a))$. L'exemple de référence est $f(x)=\sqrt x$ en $0$, où la limite $+\infty$ n'est atteinte que pour $h>0$.

**Étape 2 — Appliquer aux hypothèses.**
Ici le quotient tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives : c'est exactement la situation décrite dans le cours. La courbe admet donc en $A(a\,;\,f(a))$ une tangente verticale, d'équation $x=a$.

**Étape 3 — Nuancer.**
$f$ n'est pas dérivable en $a$ pour autant, puisque la limite n'est pas un nombre fini : tangente verticale et dérivabilité sont deux notions distinctes.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Former le taux d'accroissement.**
Pour $h>0$ : $f(h)=\sqrt h-h$ et $f(0)=0$, donc
$$\frac{f(0+h)-f(0)}{h}=\frac{\sqrt h-h}{h}=\frac{\sqrt h}{h}-\frac{h}{h}=\frac{1}{\sqrt h}-1.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0^+$, $\frac{1}{\sqrt h}\to +\infty$ et $-1$ est négligeable devant cette quantité : la limite est $+\infty$. La courbe admet donc en $O$ une tangente verticale d'équation $x=0$, bien que le terme $-h$ « freine » la fonction.

**Étape 3 — Écarter les autres propositions.**
A ($0$) correspondrait à une tangente horizontale ; B ($-\infty$) a le mauvais signe ; C ($1$) est la limite de $1+h$ en $0$, pas celle de notre quotient.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Faire tendre $h$ vers $0$.**
Le taux d'accroissement donné est
$$T(h)=\frac{1}{\sqrt{a+h}+\sqrt a}.$$
Quand $h \to 0$, $\sqrt{a+h} \to \sqrt a$ (car $a>0$), donc, par continuité de la somme et de la racine,
$$\lim_{h \to 0} T(h)=\frac{1}{\sqrt a+\sqrt a}=\frac{1}{2\sqrt a}.$$

**Étape 2 — Conclure.**
La limite est un nombre réel fini : $f$ est dérivable en $a$ et
$$f'(a)=\frac{1}{2\sqrt a}.$$
On peut le retrouver avec l'expression conjuguée : $\frac{\sqrt{a+h}-\sqrt a}{h}=\frac{a+h-a}{h(\sqrt{a+h}+\sqrt a)}=\frac{1}{\sqrt{a+h}+\sqrt a}$.

**Étape 3 — Vérification pour $a=4$.**
$f'(4)=\frac{1}{2\sqrt4}=\frac14$, résultat conforme à la pente de la tangente en $A(4\,;\,2)$.

> **Conclusion.** L'expression cherchée est $\boxed{1/(2\sqrt{a})}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $a=-2$.**
Pour $h>0$ : $f(-2+h)=\sqrt{4(-2+h)+8}=\sqrt{4h}=2\sqrt h$ et $f(-2)=\sqrt 0=0$. Donc
$$T(h)=\frac{f(-2+h)-f(-2)}{h}=\frac{2\sqrt h}{h}=\frac{2}{\sqrt h}.$$
Quand $h \to 0^+$, $T(h)\to +\infty$ : la courbe admet une tangente verticale en $A(-2\,;\,0)$.

**Étape 2 — Identifier $k$.**
En comparant avec $T(h)=\frac{k}{\sqrt h}$, on lit $k=2$.

**Étape 3 — Contrôle numérique.**
Pour $h=0{,}04$ : $T(h)=\frac{2}{0{,}2}=10$ et $f(-1{,}96)=\sqrt{4\times(-1{,}96)+8}=\sqrt{0{,}16}=0{,}4$, donc $\frac{0{,}4-0}{0{,}04}=10$ ✓.

> **Conclusion.** On obtient $k=\boxed{2}$.`,
    r`**Étape 1 — Tester A et B.**
A : pour $f(x)=x\sqrt x$ sur $[0\,;\,+\infty[$ et $h>0$, $\frac{f(h)-f(0)}{h}=\frac{h\sqrt h}{h}=\sqrt h\to 0$. $f$ est dérivable en $0$ : pas de tangente verticale. A ne convient pas.
B : pour $\sqrt x$ en $0$, $\frac{\sqrt h-0}{h}=\frac{1}{\sqrt h}\to +\infty$ : $f$ n'est pas dérivable en $0$ et la courbe admet la tangente verticale $x=0$. B convient.

**Étape 2 — Tester C et D.**
C : pour $\lvert x\rvert$ en $0$, $\frac{\lvert h\rvert}{h}=1$ si $h>0$ et $-1$ si $h<0$ : limites finies différentes, point anguleux, pas de tangente verticale. C ne convient pas.
D : pour $-\sqrt x$ en $0$, $\frac{-\sqrt h-0}{h}=-\frac{1}{\sqrt h}\to -\infty$ quand $h\to 0^+$ : $f$ n'est pas dérivable en $0$ et la courbe admet la tangente verticale $x=0$. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \mapsto \sqrt{x}$ » et la proposition D : « $x \mapsto -\sqrt{x}$ ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h>0$, $f(0+h)=h\sqrt h$, donc
$$\frac{f(0+h)-f(0)}{h}=\frac{h\sqrt h}{h}=\sqrt h.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0^+$, $\sqrt h \to 0$. La limite est le nombre fini $0$ : $f$ est dérivable en $0$ et $f'(0)=0$. La tangente en $O$ a pour équation $y=0\times(x-0)+0=0$ : c'est une tangente horizontale (l'axe des abscisses).

**Étape 3 — Écarter les autres propositions.**
A et D sont faux puisque $f$ est dérivable en $0$ ; de plus le quotient vaut $\sqrt h$ et non $\frac{\sqrt h}{h}$. C est faux : la limite vaut $0$ et non $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est dérivable en $0$ et $f'(0)=0$ ; la tangente est horizontale. ».`,
    r`**Étape 1 — Exprimer $f'(0)$.**
Pour $f(x)=\sqrt{a-x}$, on admet $f'(x)=-\frac{1}{2\sqrt{a-x}}$. Le coefficient directeur de la tangente en $0$ vaut donc
$$f'(0)=-\frac{1}{2\sqrt a}.$$

**Étape 2 — Résoudre l'équation.**
Ce coefficient vaut $-\frac16$, donc
$$-\frac{1}{2\sqrt a}=-\frac16 \iff 2\sqrt a=6 \iff \sqrt a=3 \iff a=9.$$

**Étape 3 — Situer la tangente verticale.**
Le domaine de définition est $]-\infty\,;\,9]$. En $a_0=9$, pour $h<0$ :
$$\frac{f(9+h)-f(9)}{h}=\frac{\sqrt{9-(9+h)}-0}{h}=\frac{\sqrt{-h}}{h}=-\frac{1}{\sqrt{-h}}.$$
Quand $h \to 0^-$, ce quotient tend vers $-\infty$ : la courbe admet une tangente verticale au point d'abscisse $9$, d'équation $x=9$.

> **Conclusion.** L'abscisse de la tangente verticale est $\boxed{9}$.`,
    r`**Étape 1 — Déterminer $a$.**
Pour $f(x)=\sqrt{x+2}$ et $a>-2$, on a $f'(a)=\frac{1}{2\sqrt{a+2}}$. Le coefficient directeur vaut $\frac14$ :
$$\frac{1}{2\sqrt{a+2}}=\frac14 \iff 2\sqrt{a+2}=4 \iff \sqrt{a+2}=2 \iff a+2=4 \iff a=2.$$

**Étape 2 — Écrire l'équation de la tangente.**
On a $f(2)=\sqrt4=2$ et $f'(2)=\frac14$, donc
$$y=\frac14(x-2)+2=\frac14x-\frac12+2=\frac14x+\frac32.$$

**Étape 3 — Lire l'ordonnée à l'origine et vérifier.**
L'ordonnée à l'origine est $\frac32=1{,}5$. Vérification : en $x=2$, $\frac14\times 2+\frac32=0{,}5+1{,}5=2=f(2)$.

> **Conclusion.** L'ordonnée à l'origine vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Étudier $T(h)=\frac{1}{\sqrt h}$ quand $h \to 0^+$.**
Quand $h \to 0^+$, $\sqrt h \to 0^+$, donc $T(h) \to +\infty$. La limite n'est pas un nombre fini : $f$ n'est pas dérivable en $0$.

**Étape 2 — Identifier la tangente.**
Le cours indique que lorsque le taux d'accroissement tend vers $+\infty$, la courbe admet une tangente verticale en $A$. Ici $A=O(0\,;\,0)$ : la tangente verticale est l'axe des ordonnées, d'équation $x=0$. La proposition A est correcte.

**Étape 3 — Écarter B, C et D.**
B est faux : $T(h)$ ne tend pas vers $0$. C est faux : on n'écrit pas $f'(0)=+\infty$ (une dérivée est un nombre fini) et une tangente verticale n'est pas horizontale. D est faux : $f$ est continue en $0$ puisque $\sqrt h \to 0=f(0)$.

> **Conclusion.** La bonne réponse est la proposition A : « Quand $h \to 0^+$, $T(h) \to +\infty$ : $f$ n'est pas dérivable en $0$ et sa courbe admet la tangente verticale $x=0$. ».`,
    r`**Étape 1 — Analyser A et D.**
A est vraie : quand le taux d'accroissement tend vers $+\infty$, la limite n'est pas finie, donc $f$ n'est pas dérivable en $a$, et le cours affirme que la courbe admet une tangente verticale en $A$. D est vraie de même avec $-\infty$ : pour $f(x)=-\sqrt x$ en $0$, le quotient vaut $-\frac{1}{\sqrt h}\to -\infty$ et la tangente est $x=0$.

**Étape 2 — Analyser B.**
B est fausse : une tangente verticale correspond à une limite infinie du taux d'accroissement, donc à une non-dérivabilité. C'est le cas de $\sqrt x$ en $0$, qui n'est pas dérivable en $0$.

**Étape 3 — Analyser C.**
C est vraie : pour $f(x)=\sqrt x$ en $0$, le quotient vaut $\frac{1}{\sqrt h}\to +\infty$ ; la tangente verticale passant par $O(0\,;\,0)$ est la droite d'équation $x=0$. Une droite verticale n'a pas d'équation de la forme $y=mx+p$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{h \to 0}\dfrac{f(a+h)-f(a)}{h}=+\infty$, alors $f$ n'est pas dérivable en $a$ mais sa courbe admet une tangente verticale en $A(a\,;\,f(a))$. », la proposition C : « La courbe de $f(x)=\sqrt{x}$ admet en $O$ une tangente verticale d'équation $x=0$. » et la proposition D : « Si $\lim_{h \to 0}\dfrac{f(a+h)-f(a)}{h}=-\infty$, alors la courbe de $f$ admet une tangente verticale en $A(a\,;\,f(a))$. ».`,
    r`**Étape 1 — Calculer $f(0)$ et $f(h)$ pour $h<0$.**
On a $f(0)=\sqrt{\lvert 0\rvert}=0$. Pour $h<0$, $\lvert h\rvert=-h>0$, donc $f(h)=\sqrt{-h}$ et
$$\frac{f(0+h)-f(0)}{h}=\frac{\sqrt{-h}}{h}=-\frac{\sqrt{-h}}{-h}=-\frac{1}{\sqrt{-h}}.$$

**Étape 2 — Évaluer pour $h=-0{,}04$.**
On a $-h=0{,}04$, donc $\sqrt{-h}=\sqrt{0{,}04}=0{,}2$ et
$$\frac{f(-0{,}04)-f(0)}{-0{,}04}=-\frac{1}{0{,}2}=-5.$$

**Étape 3 — Interpréter.**
Pour $h \to 0^-$, ce quotient tend vers $-\infty$ ; pour $h>0$, il vaut $\frac{\sqrt h}{h}=\frac{1}{\sqrt h}\to +\infty$. Dans les deux cas la valeur absolue tend vers $+\infty$ : la courbe admet en $O$ une tangente verticale d'équation $x=0$.

> **Conclusion.** Pour $h=-0{,}04$, le taux d'accroissement vaut $\boxed{-5}$.`,
  ],
  "1re-derivation-p2-s2": [
    r`**Étape 1 — Retrouver l'approximation à partir de la tangente.**
La tangente en $A(a\,;\,f(a))$ a pour équation $y=f'(a)(x-a)+f(a)$. Pour $x=a+h$, l'ordonnée correspondante vaut $y=f'(a)h+f(a)$.

**Étape 2 — Interpréter le voisinage de $A$.**
Pour $h$ proche de $0$, la courbe est très proche de sa tangente au voisinage de $A$, donc
$$f(a+h)\approx f(a)+h\,f'(a).$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
B utilise $f(a)$ au lieu de $f'(a)$ comme pente ; C utilise $a$ au lieu de $h$ ; D échange $f(a)$ et $f'(a)$ et omet $h$ dans le premier terme. Aucune de ces formules ne redonne l'ordonnée de la tangente en $x=a+h$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(a+h) \approx f(a)+h\,f'(a)$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
On a $f(3)=3^2=9$. La dérivée est $f'(x)=2x$, donc $f'(3)=2\times 3=6$.

**Étape 2 — Appliquer l'approximation affine.**
On écrit $3{,}1=3+0{,}1$, donc $h=0{,}1$. Pour $h$ proche de $0$ :
$$f(3+h)\approx f(3)+h\,f'(3)=9+0{,}1\times 6=9+0{,}6=9{,}6.$$

**Étape 3 — Vérifier la vraisemblance.**
La valeur exacte est $(3{,}1)^2=9{,}61$. L'erreur commise vaut $9{,}61-9{,}6=0{,}01=h^2$ : elle est bien petite, à l'ordre de $h^2$, comme annoncé dans le cours.

> **Conclusion.** La valeur approchée cherchée est $\boxed{9.6}$.`,
    r`**Étape 1 — Calculer $f(4)$.**
Ici $f(x)=\sqrt{x}$ et $a=4$. On a $f(4)=\sqrt4=2$.

**Étape 2 — Calculer $f'(4)$.**
Pour $x>0$, la dérivée de la racine carrée est $f'(x)=\dfrac{1}{2\sqrt{x}}$. Donc
$$f'(4)=\frac{1}{2\sqrt4}=\frac{1}{2\times 2}=\frac14.$$

**Étape 3 — Écrire l'approximation affine.**
Pour $h$ proche de $0$ :
$$\sqrt{4+h}=f(4+h)\approx f(4)+h\,f'(4)=2+\frac{h}{4}.$$
C'est la proposition B. A proposerait une pente $1$ au lieu de $\frac14$, C une pente $\frac12$, et D une valeur initiale $4$ au lieu de $2$ : ces trois propositions sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $2+\dfrac{h}{4}$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=1^3=1$. La dérivée de $f(x)=x^3$ est $f'(x)=3x^2$, donc $f'(1)=3\times 1^2=3$.

**Étape 2 — Appliquer l'approximation affine.**
On écrit $1{,}01=1+0{,}01$, donc $h=0{,}01$. On obtient
$$(1{,}01)^3=f(1+0{,}01)\approx f(1)+0{,}01\,f'(1)=1+0{,}01\times 3=1{,}03.$$

**Étape 3 — Comparer avec la valeur exacte.**
Le calcul direct donne $(1{,}01)^3=1{,}030301$. L'erreur vaut $0{,}000301$, de l'ordre de $h^2=0{,}0001$ (plus précisément $3h^2+h^3$). L'approximation est donc très bonne.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1.03}$.`,
    r`**Étape 1 — Rappeler l'origine de la formule.**
La tangente en $A(a\,;\,f(a))$ a pour équation $y=f'(a)(x-a)+f(a)$. Pour $x=a+h$, on lit $y=f(a)+h\,f'(a)$, qui approche $f(a+h)$ quand $h$ est proche de $0$.

**Étape 2 — Justifier la précision.**
L'écart vaut
$$f(a+h)-\bigl(f(a)+h\,f'(a)\bigr)=h\left(\frac{f(a+h)-f(a)}{h}-f'(a)\right).$$
Quand $h$ tend vers $0$, le quotient entre parenthèses tend vers $f'(a)$, donc l'écart est négligeable devant $h$ : l'approximation est d'autant plus précise que $h$ est petit.

**Étape 3 — Conclure.**
La formule et l'affirmation sur la précision sont bien celles du cours. La réponse est donc « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=\dfrac11=1$. La dérivée de $f(x)=\dfrac1x$ est $f'(x)=-\dfrac{1}{x^2}$, donc $f'(1)=-\dfrac{1}{1^2}=-1$.

**Étape 2 — Appliquer l'approximation affine.**
On écrit $1{,}02=1+0{,}02$, donc $h=0{,}02$. Pour $h$ proche de $0$ :
$$\frac{1}{1{,}02}=f(1+0{,}02)\approx f(1)+0{,}02\,f'(1)=1+0{,}02\times(-1)=1-0{,}02=0{,}98.$$

**Étape 3 — Vérifier.**
La valeur exacte est $\dfrac{1}{1{,}02}\approx 0{,}980392$. L'approximation $0{,}98$ est très proche ; l'erreur, environ $0{,}000392$, est de l'ordre de $h^2=0{,}0004$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0.98}$.`,
    r`**Étape 1 — Calculer $f(9)$ et $f'(9)$.**
Pour $f(x)=\sqrt{x}$, on a $f(9)=\sqrt9=3$. Pour $x>0$, $f'(x)=\dfrac{1}{2\sqrt{x}}$, donc
$$f'(9)=\frac{1}{2\sqrt9}=\frac{1}{2\times 3}=\frac16.$$

**Étape 2 — Écrire l'approximation affine.**
Pour $h$ proche de $0$ :
$$\sqrt{9+h}=f(9+h)\approx f(9)+h\,f'(9)=3+\frac{h}{6}.$$

**Étape 3 — Identifier la proposition.**
La proposition C donne exactement $3+\dfrac{h}{6}$. A et D utilisent une pente trop grande ($\frac13$ ou $\frac12$), B une pente trop petite ($\frac19$).

> **Conclusion.** La bonne réponse est la proposition C : « $3+\dfrac{h}{6}$ ».`,
    r`**Étape 1 — Distinguer approximation et égalité.**
L'approximation affine $f(a+h)\approx f(a)+h\,f'(a)$ est valable pour $h$ proche de $0$ : c'est une valeur approchée, pas une égalité pour tout $h$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^2$ et $a=1$. Alors $f(1)=1$, $f'(x)=2x$ et $f'(1)=2$. Pour tout $h$ :
$$f(1+h)=(1+h)^2=1+2h+h^2,$$
alors que
$$f(1)+h\,f'(1)=1+2h.$$
Les deux expressions diffèrent de $h^2$, qui n'est pas nul lorsque $h\ne 0$.

**Étape 3 — Conclure.**
L'égalité n'est vraie que pour $h=0$ dans cet exemple, et non pour tout réel $h$. L'affirmation qui prétend qu'elle est exacte pour toute fonction et tout $h$ est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester la proposition A.**
Pour $f(x)=\sqrt{x}$ en $a=1$ : $f(1)=1$ et $f'(1)=\dfrac{1}{2\sqrt1}=\dfrac12$. Donc $\sqrt{1+h}\approx 1+\dfrac{h}{2}$ : A est vraie.

**Étape 2 — Tester les propositions B et D.**
Pour B : $(1+h)^2=1+2h+h^2$, donc l'approximation affine en $1$ est $1+2h$ : B est vraie.
Pour D : $(1+h)^3=1+3h+3h^2+h^3$, donc l'approximation affine en $1$ est $1+3h$ : D est vraie.

**Étape 3 — Tester la proposition C.**
Pour $f(x)=\dfrac1x$ en $a=1$ : $f(1)=1$ et $f'(1)=-1$, donc $\dfrac{1}{1+h}\approx 1-h$ et non $1+h$. C est fausse. Seules A, B et D sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{1+h} \approx 1+\dfrac{h}{2}$ », la proposition B : « $(1+h)^2 \approx 1+2h$ » et la proposition D : « $(1+h)^3 \approx 1+3h$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=1^3-1=0$. La dérivée est $f'(x)=3x^2-1$, donc $f'(1)=3\times 1^2-1=2$.

**Étape 2 — Appliquer l'approximation affine.**
On écrit $1{,}1=1+0{,}1$, donc $h=0{,}1$. Pour $h$ proche de $0$ :
$$f(1+h)\approx f(1)+h\,f'(1)=0+0{,}1\times 2=0{,}2.$$

**Étape 3 — Vérifier avec la valeur exacte.**
La valeur exacte est $f(1{,}1)=1{,}1^3-1{,}1=1{,}331-1{,}1=0{,}231$. L'approximation $0{,}2$ est raisonnable ; l'erreur $0{,}031$ reste de l'ordre de $h^2=0{,}01$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer $f(16)$ et $f'(16)$.**
On a $f(16)=\sqrt{16}=4$. Pour $x>0$, $f'(x)=\dfrac{1}{2\sqrt{x}}$, donc
$$f'(16)=\frac{1}{2\sqrt{16}}=\frac{1}{2\times 4}=\frac18.$$

**Étape 2 — Appliquer l'approximation affine.**
On écrit $16{,}08=16+0{,}08$, donc $h=0{,}08$. Alors
$$\sqrt{16{,}08}\approx f(16)+0{,}08\,f'(16)=4+\frac{0{,}08}{8}=4+0{,}01=4{,}01.$$

**Étape 3 — Vérifier.**
La valeur exacte est $\sqrt{16{,}08}\approx 4{,}0099875$. L'approximation $4{,}01$ est très proche ; l'erreur, environ $1{,}25\times 10^{-5}$, est bien plus petite que $h=0{,}08$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{4.01}$.`,
    r`**Étape 1 — Calculer la valeur exacte.**
Pour $h=0{,}1$, on a $f(1+h)=f(1{,}1)=1{,}1^2=1{,}21$.

**Étape 2 — Calculer la valeur approchée.**
L'approximation affine donne
$$1+2h=1+2\times 0{,}1=1+0{,}2=1{,}2.$$

**Étape 3 — Former l'erreur.**
L'erreur définie par $f(1+h)-(1+2h)$ vaut
$$1{,}21-1{,}2=0{,}01.$$
On retrouve $h^2=0{,}1^2=0{,}01$ : c'est bien la proposition D. Les valeurs $0$, $0{,}21$ et $0{,}1$ ne correspondent pas à cette différence.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}01$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=1^4=1$. La dérivée de $f(x)=x^4$ est $f'(x)=4x^3$, donc $f'(1)=4\times 1^3=4$.

**Étape 2 — Écrire l'approximation affine.**
Pour $h$ proche de $0$ :
$$f(1+h)\approx f(1)+h\,f'(1)=1+4h.$$
L'approximation demandée en fonction de $h$ est donc $4h+1$.

**Étape 3 — Vérification numérique.**
Pour $h=0{,}1$, l'approximation vaut $1+4\times 0{,}1=1{,}4$, tandis que la valeur exacte est $1{,}1^4=1{,}4641$. L'erreur $0{,}0641$ est de l'ordre de $h^2$, ce qui est cohérent avec une approximation affine.

> **Conclusion.** L'expression cherchée est $\boxed{4h+1}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $f(x)=\sqrt{x}$ en $a=1$ : $f(1)=1$ et $f'(1)=\dfrac12$, donc $\sqrt{1+h}\approx 1+\dfrac{h}{2}$. La proposition A donne $1-\dfrac{h}{2}$ : elle est fausse.

**Étape 2 — Tester la proposition B.**
Pour $f(x)=\dfrac1x$ en $a=2$ : $f(2)=\dfrac12$ et $f'(x)=-\dfrac{1}{x^2}$, donc $f'(2)=-\dfrac14$. Ainsi
$$\frac{1}{2+h}\approx \frac12-\frac{h}{4}.$$
La proposition B est vraie.

**Étape 3 — Tester C et D.**
Pour $g(x)=x^3$ en $a=2$ : $g(2)=8$ et $g'(2)=3\times 2^2=12$, donc $(2+h)^3\approx 8+12h$ : C est vraie.
Pour D, on a déjà vu que $\sqrt{1+h}\approx 1+\dfrac{h}{2}$ et non $1+2h$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\dfrac{1}{2+h} \approx \dfrac{1}{2}-\dfrac{h}{4}$ » et la proposition C : « $(2+h)^3 \approx 8+12h$ ».`,
    r`**Étape 1 — Poser l'équation.**
L'approximation affine donne $f(3+h)\approx 9+6h$. On cherche $h$ tel que cette valeur approchée vaille $9{,}3$ :
$$9+6h=9{,}3.$$

**Étape 2 — Résoudre.**
En retranchant $9$ aux deux membres :
$$6h=0{,}3,$$
puis en divisant par $6$ :
$$h=\frac{0{,}3}{6}=0{,}05=\frac{1}{20}.$$

**Étape 3 — Vérifier.**
Pour $h=0{,}05$, la valeur approchée vaut $9+6\times 0{,}05=9+0{,}3=9{,}3$. La valeur exacte est $(3{,}05)^2=9{,}3025$ : l'erreur $0{,}0025=h^2$ est faible, ce qui valide la démarche.

> **Conclusion.** La valeur cherchée est $h=\boxed{0.05}$.`,
    r`**Étape 1 — Calculer $f(100)$ et $f'(100)$.**
On a $f(100)=\sqrt{100}=10$. Pour $x>0$, $f'(x)=\dfrac{1}{2\sqrt{x}}$, donc
$$f'(100)=\frac{1}{2\sqrt{100}}=\frac{1}{2\times 10}=\frac{1}{20}.$$

**Étape 2 — Appliquer l'approximation affine.**
On écrit $100{,}04=100+0{,}04$, donc $h=0{,}04$. Alors
$$\sqrt{100{,}04}\approx f(100)+0{,}04\,f'(100)=10+\frac{0{,}04}{20}=10+0{,}002=10{,}002.$$

**Étape 3 — Vérifier.**
La calculatrice donne $\sqrt{100{,}04}\approx 10{,}0019998$. L'erreur est d'environ $2\times 10^{-7}$, très petite devant $h=0{,}04$ : l'approximation affine est excellente.

> **Conclusion.** La valeur approchée cherchée est $\boxed{10.002}$.`,
    r`**Étape 1 — Développer la valeur exacte.**
Pour $f(x)=x^3$ et $a=1$ :
$$f(1+h)=(1+h)^3=1+3h+3h^2+h^3.$$

**Étape 2 — Former l'erreur.**
En retranchant la valeur approchée $1+3h$ :
$$f(1+h)-(1+3h)=3h^2+h^3=h^2(3+h).$$
Quand $h$ est proche de $0$, $3+h$ est proche de $3$, donc l'erreur est de l'ordre de $h^2$ (plus précisément environ $3h^2$).

**Étape 3 — Vérifier pour $h=0{,}01$.**
On obtient $3\times 0{,}0001+0{,}000001=0{,}000301$, soit environ $0{,}0003$. C'est bien l'ordre de $h^2$, et non celui de $h$ ou de $h^3$ : la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $h^2$ ».`,
    r`**Étape 1 — Calculer $f(25)$ et $f'(25)$.**
On a $f(25)=\sqrt{25}=5$. Pour $x>0$, $f'(x)=\dfrac{1}{2\sqrt{x}}$, donc
$$f'(25)=\frac{1}{2\sqrt{25}}=\frac{1}{2\times 5}=\frac{1}{10}.$$

**Étape 2 — Écrire l'approximation affine.**
Pour $h$ proche de $0$ :
$$f(25+h)\approx f(25)+h\,f'(25)=5+\frac{h}{10}.$$

**Étape 3 — Vérification numérique.**
Pour $h=0{,}1$, l'approximation vaut $5+\dfrac{0{,}1}{10}=5{,}01$, alors que la valeur exacte est $\sqrt{25{,}1}\approx 5{,}00999$. L'erreur est très petite, de l'ordre de $h^2$.

> **Conclusion.** L'expression cherchée est $\boxed{5+h/10}$.`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est la formule de l'approximation affine $f(a+h)\approx f(a)+h\,f'(a)$ pour $h$ proche de $0$.
B est vraie : la tangente a pour équation $y=f(a)+f'(a)(x-a)$ ; en $x=a+h$, on obtient $y=f(a)+h\,f'(a)$, qui est la valeur approchée de $f(a+h)$.

**Étape 2 — Analyser C.**
C est fausse. Prenons $f(x)=x^2$ et $a=1$ : $f(1)=1$, $f'(1)=2$, et
$$f(1+h)=(1+h)^2=1+2h+h^2,$$
qui n'est pas égal à $1+2h$ lorsque $h\ne 0$.

**Étape 3 — Analyser D.**
D est vraie. Si $f(x)=mx+p$, alors $f$ est dérivable avec $f'(a)=m$, et
$$f(a+h)=m(a+h)+p=ma+p+mh=f(a)+h\,f'(a).$$
L'égalité est donc exacte pour tout $h$. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $h$ proche de $0$, $f(a+h) \approx f(a)+h\,f'(a)$. », la proposition B : « La tangente en $A(a\,;\,f(a))$ a pour équation $y=f(a)+f'(a)(x-a)$ ; en remplaçant $x$ par $a+h$, on retrouve l'approximation affine. » et la proposition D : « Si $f$ est une fonction affine, $f(x)=mx+p$, alors l'approximation affine $f(a+h) \approx f(a)+h\,f'(a)$ est en fait une égalité exacte pour tout $h$. ».`,
    r`**Étape 1 — Calculer l'erreur exacte.**
Pour $f(x)=x^2$ et $a=5$ :
$$f(5+h)=(5+h)^2=25+10h+h^2.$$
L'erreur définie par $f(5+h)-(25+10h)$ vaut donc exactement $h^2$.

**Étape 2 — Résoudre l'équation.**
On cherche $h>0$ tel que $h^2=0{,}04$. Donc
$$h=\sqrt{0{,}04}=0{,}2.$$
On écarte la solution négative $-0{,}2$ puisque l'énoncé impose $h>0$.

**Étape 3 — Vérifier.**
Pour $h=0{,}2$ : la valeur exacte est $f(5{,}2)=5{,}2^2=27{,}04$ ; la valeur approchée est $25+10\times 0{,}2=25+2=27$. L'erreur est $27{,}04-27=0{,}04$, comme demandé.

> **Conclusion.** La valeur cherchée est $h=\boxed{0.2}$.`,
  ],
  "1re-derivation-p2-s3": [
    r`**Étape 1 — Reconnaître le contre-exemple du cours.**
Pour $f(x)=x^3$, on a $f(0)=0$ et $f'(x)=3x^2$, donc $f'(0)=0$. La tangente en $O(0\,;\,0)$ est $y=0$. Or $f(x)=x^3$ est négatif pour $x<0$ et positif pour $x>0$ : la courbe est en dessous de la tangente à gauche de $0$, au-dessus à droite. Elle traverse donc la tangente en $O$. La proposition A est vraie.

**Étape 2 — Écarter B et C.**
B est fausse : le même exemple $x^3$ en $0$ montre qu'une tangente ne reste pas forcément du même côté de la courbe. C est fausse aussi : la tangente à $x^3$ en $A(1\,;\,1)$ est $y=3x-2$, et elle coupe la courbe au point d'abscisse $-2$, car $(-2)^3=-8=3\times(-2)-2$.

**Étape 3 — Écarter D.**
Une droite peut couper une courbe sans être tangente. Par exemple, la droite $y=1$ coupe la courbe de $x^3$ au seul point $B(1\,;\,1)$, mais la tangente en $B$ a pour coefficient directeur $f'(1)=3$ et non $0$ : la droite $y=1$ n'est pas la tangente en $B$.

> **Conclusion.** La bonne réponse est la proposition A : « Une tangente à une courbe peut traverser cette courbe au point de contact. ».`,
    r`**Étape 1 — Déterminer la tangente en $0$.**
On a $f(0)=0^3=0$ et $f'(x)=3x^2$, donc $f'(0)=0$. La tangente à la courbe de $f$ en $O(0\,;\,0)$ a pour équation $y=f'(0)(x-0)+f(0)=0$, c'est-à-dire $y=0$.

**Étape 2 — Étudier la position de la courbe.**
Pour comparer la courbe et la tangente, on étudie le signe de $f(x)-0=x^3$.
Si $x<0$, alors $x^3<0$ : la courbe est en dessous de la droite $y=0$.
Si $x>0$, alors $x^3>0$ : la courbe est au-dessus de la droite $y=0$.

**Étape 3 — Conclure.**
La courbe passe donc d'un côté à l'autre de la tangente en $O$ : elle ne reste pas du même côté, elle traverse la tangente. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier la tangente.**
Pour $f(x)=x^3$, on a $f(0)=0$ et $f'(0)=0$. La tangente $T$ en $0$ est donc la droite horizontale d'équation $y=0$, c'est-à-dire l'axe des abscisses.

**Étape 2 — Calculer l'ordonnée demandée.**
Le point de la courbe d'abscisse $-0{,}5$ a pour ordonnée
$$f(-0{,}5)=(-0{,}5)^3=-0{,}125.$$

**Étape 3 — Interpréter le résultat.**
Le point $(-0{,}5\,;\,-0{,}125)$ est en dessous de la tangente $T$, puisque son ordonnée est négative. En revanche, pour $x=0{,}5$, on a $f(0{,}5)=0{,}125>0$ : le point correspondant est au-dessus de $T$. La courbe change donc de côté par rapport à sa tangente en $0$ : elle la traverse.

> **Conclusion.** L'ordonnée cherchée est $\boxed{-0.125}$.`,
    r`**Étape 1 — Développer l'équation de la tangente.**
La tangente en $A(a\,;\,f(a))$ a pour équation $y=f'(a)(x-a)+f(a)$. En développant :
$$y=f'(a)x-af'(a)+f(a)=f'(a)x+\bigl(f(a)-a\,f'(a)\bigr).$$

**Étape 2 — Lire l'ordonnée à l'origine.**
Dans l'écriture $y=mx+p$, le nombre $p$ est l'ordonnée à l'origine. Ici,
$$p=f(a)-a\,f'(a).$$
C'est la proposition D. Le piège consiste à répondre $f(a)$ : ce n'est vrai que si $a\,f'(a)=0$.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=x^2$ et $a=3$ : $f(3)=9$, $f'(3)=6$, et la tangente est $y=6(x-3)+9=6x-9$. Son ordonnée à l'origine vaut $-9=9-3\times 6=f(3)-3f'(3)$, et non $f(3)=9$.

> **Conclusion.** La bonne réponse est la proposition D : « $f(a)-a\,f'(a)$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
On a $f(3)=3^2=9$. La dérivée est $f'(x)=2x$, donc $f'(3)=2\times 3=6$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $3$ a pour équation
$$y=f'(3)(x-3)+f(3)=6(x-3)+9=6x-18+9=6x-9.$$

**Étape 3 — Lire l'ordonnée à l'origine.**
Dans $y=6x-9$, l'ordonnée à l'origine vaut $-9$. On vérifie la formule du cours : $f(3)-3f'(3)=9-3\times 6=9-18=-9$. L'ordonnée à l'origine n'est donc pas $f(3)=9$.

> **Conclusion.** L'ordonnée à l'origine vaut $\boxed{-9}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=2^3=8$. La dérivée de $f(x)=x^3$ est $f'(x)=3x^2$, donc $f'(2)=3\times 2^2=12$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $A(2\,;\,8)$ a pour équation
$$y=12(x-2)+8=12x-24+8=12x-16.$$

**Étape 3 — Identifier $p$ et vérifier.**
On lit $p=-16$. On retrouve bien la formule $p=f(2)-2f'(2)=8-2\times 12=8-24=-16$. L'ordonnée à l'origine n'est pas $f(2)=8$ : c'est le piège classique signalé dans le cours.

> **Conclusion.** On obtient $p=\boxed{-16}$.`,
    r`**Étape 1 — Étudier la droite $y=x+1$.**
L'intersection avec la parabole $y=x^2$ vérifie $x^2=x+1$, soit $x^2-x-1=0$. Le discriminant vaut $\Delta=(-1)^2-4\times 1\times(-1)=5>0$ : la droite coupe la parabole en deux points distincts. De plus, une tangente à la parabole en $a$ a pour coefficient directeur $2a$ ; une tangente de coefficient directeur $1$ serait en $a=\frac12$, avec pour équation $y=x-\frac14$, et non $y=x+1$. La droite $y=x+1$ n'est donc pas tangente. La proposition B convient.

**Étape 2 — Écarter A et D.**
Pour A, $x^2=2x-1$ équivaut à $(x-1)^2=0$ : un seul point, double, c'est la tangente en $a=1$.
Pour D, $x^2=0$ donne $x=0$ : c'est la tangente en $a=0$, la droite $y=0$.

**Étape 3 — Écarter C.**
Pour $y=-1$, l'équation $x^2=-1$ n'a aucune solution : la droite ne coupe pas la parabole. Seule B coupe la courbe en deux points distincts sans être tangente.

> **Conclusion.** La bonne réponse est la proposition B : « $y=x+1$ ».`,
    r`**Étape 1 — Construire un exemple.**
Prenons $f(x)=x^3$ et sa tangente au point $A(1\,;\,1)$. On a $f(1)=1$ et $f'(1)=3\times 1^2=3$, donc la tangente est
$$T: y=3(x-1)+1=3x-2.$$

**Étape 2 — Chercher les autres intersections.**
Un point d'abscisse $x$ appartient à la courbe et à $T$ si et seulement si
$$x^3=3x-2 \iff x^3-3x+2=0 \iff (x-1)^2(x+2)=0.$$
Les solutions sont $x=1$ (racine double, point de tangence $A$) et $x=-2$. Le point correspondant est $(-2\,;\,-8)$ : il appartient bien à $T$, car $3\times(-2)-2=-8$.

**Étape 3 — Conclure.**
La droite $T$ est tangente à la courbe en $A$ et la coupe en un autre point. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser A.**
Pour $f(x)=x^2$ en $A(a\,;\,a^2)$ : $f(a)=a^2$ et $f'(a)=2a$, donc
$$T: y=2a(x-a)+a^2=2ax-2a^2+a^2=2ax-a^2.$$
La proposition A est vraie.

**Étape 2 — Analyser B et C.**
L'intersection de $T$ et de la parabole vérifie
$$x^2=2ax-a^2 \iff x^2-2ax+a^2=0 \iff (x-a)^2=0.$$
La seule solution est $x=a$ : $T$ coupe la parabole en un seul point, $A$. B est vraie.
De plus, pour tout réel $x$, $x^2-(2ax-a^2)=(x-a)^2\ge 0$ : la parabole est au-dessus de $T$. C est vraie.

**Étape 3 — Analyser D.**
Comme $(x-a)^2$ ne change pas de signe de part et d'autre de $a$, la parabole reste du même côté de $T$ au voisinage de $A$ : elle touche la tangente sans la traverser. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T$ a pour équation $y=2ax-a^2$. », la proposition B : « $T$ coupe la parabole en un seul point, $A$. » et la proposition C : « Pour tout réel $x$, on a $x^2-(2ax-a^2)=(x-a)^2\ge 0$ : la parabole est au-dessus de $T$. ».`,
    r`**Étape 1 — Poser l'équation aux abscisses.**
La tangente $T$ en $A(1\,;\,1)$ a pour équation $y=3x-2$. Un point d'abscisse $x$ appartient à la courbe et à $T$ si et seulement si
$$x^3=3x-2 \iff x^3-3x+2=0.$$

**Étape 2 — Factoriser.**
On sait que $x=1$ est solution (point de contact). En factorisant par $(x-1)^2$, on vérifie que
$$x^3-3x+2=(x-1)^2(x+2).$$
L'équation devient donc $(x-1)^2(x+2)=0$. Ses solutions sont $x=1$ (racine double, point de tangence) et $x=-2$.

**Étape 3 — Interpréter.**
La tangente $T$ recoupe donc la courbe au point d'abscisse $-2$, qui a pour coordonnées $(-2\,;\,-8)$. Le point $A$ n'est pas le seul point commun entre $T$ et la courbe.

> **Conclusion.** L'abscisse du second point d'intersection est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier le point commun.**
On a $f(1)=1^3=1$, donc $B(1\,;\,1)$ appartient à la courbe et à la droite $y=1$. L'équation $x^3=1$ n'a que $x=1$ pour solution réelle : la droite $y=1$ ne coupe la courbe qu'en $B$.

**Étape 2 — Calculer la tangente en $B$.**
La dérivée de $f(x)=x^3$ est $f'(x)=3x^2$, donc $f'(1)=3$. La tangente en $B$ a pour équation
$$y=f'(1)(x-1)+f(1)=3(x-1)+1=3x-2.$$
Son coefficient directeur est $3$, alors que celui de la droite $y=1$ est $0$. La droite $y=1$ n'est donc pas la tangente en $B$.

**Étape 3 — Écarter les autres propositions.**
A et D sont fausses puisque $y=1$ n'est pas tangente en $B$. B est fausse dans sa justification : une tangente peut n'avoir qu'un seul point commun avec la courbe, comme la tangente à une parabole en son sommet. Seule C donne la bonne raison : le coefficient directeur de la tangente en $B$ est $3$ et non $0$.

> **Conclusion.** La bonne réponse est la proposition C : « La droite $y=1$ n'est pas tangente en $B$, car le coefficient directeur de la tangente en $B$ est $f'(1)=3$ et non $0$. ».`,
    r`**Étape 1 — Exprimer l'ordonnée à l'origine de la tangente.**
Pour $f(x)=x^3$ en $a$ : $f(a)=a^3$ et $f'(a)=3a^2$. La tangente a pour équation
$$y=3a^2(x-a)+a^3=3a^2x-3a^3+a^3=3a^2x-2a^3.$$
Son ordonnée à l'origine vaut donc $p=-2a^3$.

**Étape 2 — Résoudre l'équation.**
On impose $p=-16$ :
$$-2a^3=-16 \iff a^3=8 \iff a=2.$$
La condition $a>0$ est bien respectée.

**Étape 3 — Vérifier.**
Pour $a=2$, $f(2)=8$ et $f'(2)=12$, donc la tangente est $y=12(x-2)+8=12x-16$. Son ordonnée à l'origine vaut bien $-16$.

> **Conclusion.** La valeur cherchée est $a=\boxed{2}$.`,
    r`**Étape 1 — Calculer $f(a)$ et $f'(a)$.**
Pour $f(x)=x^2$, on a $f(a)=a^2$ et $f'(x)=2x$, donc $f'(a)=2a$.

**Étape 2 — Écrire la tangente et développer.**
La tangente en $A(a\,;\,a^2)$ a pour équation
$$y=f'(a)(x-a)+f(a)=2a(x-a)+a^2=2ax-2a^2+a^2=2ax-a^2.$$

**Étape 3 — Lire l'ordonnée à l'origine.**
Dans $y=2ax-a^2$, le terme constant est $-a^2$. L'ordonnée à l'origine de la tangente est donc $-a^2$. On vérifie que ce n'est pas $f(a)=a^2$ en général : pour $a=3$, on obtient $-9$ alors que $f(3)=9$.

> **Conclusion.** L'ordonnée à l'origine cherchée est $\boxed{-a^2}$.`,
    r`**Étape 1 — Analyser A et D.**
Pour $f(x)=x^3$ en $A(1\,;\,1)$, on a $f(1)=1$ et $f'(1)=3$, donc la tangente est $y=3(x-1)+1=3x-2$. Elle est bien tangente en $A$ : A est vraie.
L'équation des intersections est $x^3=3x-2$, soit $x^3-3x+2=0$. Or
$$x^3-3x+2=(x-1)^2(x+2),$$
donc l'équation équivaut à $(x-1)^2(x+2)=0$ : D est vraie.

**Étape 2 — Analyser B.**
La factorisation précédente donne les solutions $x=1$ (racine double) et $x=-2$. La tangente $T$ coupe donc la courbe en un autre point, d'abscisse $-2$ : B est vraie.

**Étape 3 — Analyser C.**
Le signe de $x^3-(3x-2)=(x-1)^2(x+2)$ change en $x=-2$ : pour $x<-2$ il est négatif, pour $-2<x<1$ il est positif. La courbe passe donc de l'autre côté de $T$ en $x=-2$. $T$ ne reste pas du même côté de la courbe : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T$ est tangente à la courbe en $A$. », la proposition B : « $T$ coupe la courbe en un autre point, d'abscisse $-2$. » et la proposition D : « L'équation $x^3=3x-2$ équivaut à $(x-1)^2(x+2)=0$. ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=\frac12$. La dérivée de $f(x)=\frac1x$ est $f'(x)=-\frac{1}{x^2}$, donc
$$f'(2)=-\frac{1}{2^2}=-\frac14.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $A\left(2\,;\,\frac12\right)$ a pour équation
$$y=-\frac14(x-2)+\frac12=-\frac14x+\frac12+\frac12=-\frac14x+1.$$

**Étape 3 — Lire l'ordonnée à l'origine.**
L'ordonnée à l'origine vaut $1$. Ce n'est pas $f(2)=\frac12$ : on vérifie la formule $p=f(2)-2f'(2)=\frac12-2\times\left(-\frac14\right)=\frac12+\frac12=1$.

> **Conclusion.** L'ordonnée à l'origine vaut $\boxed{1}$.`,
    r`**Étape 1 — Déterminer l'équation de $T$.**
Pour $f(x)=x^4$ en $a=1$ : $f(1)=1$ et $f'(x)=4x^3$, donc $f'(1)=4$. La tangente est
$$T: y=4(x-1)+1=4x-4+1=4x-3.$$
La proposition A, qui donne $y=4x-4$, est donc fausse.

**Étape 2 — Chercher les intersections avec la courbe.**
On résout $x^4=4x-3$, soit $x^4-4x+3=0$. On factorise :
$$x^4-4x+3=(x-1)^2(x^2+2x+3).$$
Or $x^2+2x+3=(x+1)^2+2>0$ pour tout réel $x$. La seule solution est donc $x=1$ : la tangente ne recoupe pas la courbe ailleurs. B et C sont fausses.

**Étape 3 — Étudier la position relative.**
Pour tout réel $x$,
$$x^4-(4x-3)=(x-1)^2(x^2+2x+3)\ge 0.$$
La courbe est donc toujours au-dessus de $T$ (avec contact uniquement en $x=1$) : elle ne traverse pas la tangente en $A$. La proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « La courbe reste au-dessus de $T$ pour tout réel $x$. ».`,
    r`**Étape 1 — Étudier le cas $a=0$.**
Pour $f(x)=x^3$, la tangente en $0$ est $y=0$. La différence $f(x)-0=x^3$ change de signe en $0$ : négative pour $x<0$, positive pour $x>0$. La courbe traverse donc la tangente en son point de contact $O$.

**Étape 2 — Étudier le cas $a\ne 0$.**
Pour $a\ne 0$, la tangente en $A(a\,;\,a^3)$ a pour équation $y=3a^2x-2a^3$. La différence vaut
$$x^3-(3a^2x-2a^3)=(x-a)^2(x+2a).$$
Pour $x$ assez proche de $a$, le facteur $x+2a$ est proche de $3a$, qui est non nul : il garde un signe constant. Comme $(x-a)^2\ge 0$, la différence garde le même signe de part et d'autre de $a$ : la courbe ne traverse pas la tangente en $A$.

**Étape 3 — Conclure.**
Seule la tangente en $0$ traverse la courbe en son point de contact. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer la tangente en $a$.**
Pour $f(x)=x^3$ : $f(a)=a^3$ et $f'(a)=3a^2$. La tangente en $A(a\,;\,a^3)$ a pour équation
$$y=3a^2(x-a)+a^3=3a^2x-2a^3.$$

**Étape 2 — Chercher les intersections.**
Un point d'abscisse $x$ est commun à la courbe et à la tangente si et seulement si
$$x^3=3a^2x-2a^3 \iff x^3-3a^2x+2a^3=0 \iff (x-a)^2(x+2a)=0.$$
On retrouve $x=a$ (racine double, point de contact) et l'autre intersection $x=-2a$.

**Étape 3 — Résoudre avec la condition donnée.**
Le second point d'intersection a pour abscisse $6$, donc
$$-2a=6 \iff a=-3.$$
Vérification : pour $a=-3$, la tangente est $y=27x+54$ ; en $x=6$, elle vaut $27\times 6+54=216=f(6)$.

> **Conclusion.** La valeur cherchée est $a=\boxed{-3}$.`,
    r`**Étape 1 — Analyser A.**
L'intersection de $y=2x+3$ et de $y=x^2$ vérifie $x^2=2x+3$, soit $x^2-2x-3=0$. Le discriminant vaut $\Delta=4+12=16>0$, donc deux solutions distinctes : $x=-1$ et $x=3$. En ces points, la parabole a pour coefficients directeurs $2x=-2$ et $6$, différents de $2$ : la droite n'est tangente ni en l'un ni en l'autre. A est vraie.

**Étape 2 — Analyser B.**
Une tangente à $y=x^2$ en $a$ a pour coefficient directeur $2a$. Le parallélisme avec $y=2x+3$ impose $2a=2$, soit $a=1$. La tangente en $a=1$ est $y=2(x-1)+1=2x-1$. B est vraie.

**Étape 3 — Analyser C et D.**
Pour $f(x)=x^3$ en $a=-1$ : $f(-1)=-1$ et $f'(-1)=3$, donc la tangente est $y=3(x+1)-1=3x+2$. L'équation $x^3=3x+2$ s'écrit $x^3-3x-2=0=(x+1)^2(x-2)$ : la tangente recoupe la courbe en $x=2$. C est fausse.
Pour $a=1$, la tangente est $y=3x-2$ et $x^3=3x-2$ équivaut à $(x-1)^2(x+2)=0$ : elle recoupe la courbe en $x=-2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite $y=2x+3$ coupe la parabole d'équation $y=x^2$ en deux points distincts et n'est pas tangente à cette parabole. », la proposition B : « La tangente à la parabole d'équation $y=x^2$ parallèle à la droite $y=2x+3$ est la droite $y=2x-1$. » et la proposition D : « La tangente à la courbe de $f(x)=x^3$ en $A(1\,;\,1)$ coupe la courbe en un autre point que $A$. ».`,
    r`**Étape 1 — Calculer $f(a)$ et $f'(a)$.**
Pour $f(x)=\sqrt{x}$ et $a>0$ : $f(a)=\sqrt{a}$ et $f'(x)=\dfrac{1}{2\sqrt{x}}$, donc
$$f'(a)=\frac{1}{2\sqrt{a}}.$$

**Étape 2 — Exprimer l'ordonnée à l'origine de la tangente.**
La tangente en $A(a\,;\,\sqrt{a})$ a pour équation
$$y=\frac{1}{2\sqrt{a}}(x-a)+\sqrt{a}=\frac{x}{2\sqrt{a}}-\frac{\sqrt{a}}{2}+\sqrt{a}=\frac{x}{2\sqrt{a}}+\frac{\sqrt{a}}{2}.$$
Son ordonnée à l'origine vaut donc $p=\dfrac{\sqrt{a}}{2}$.

**Étape 3 — Résoudre l'équation.**
On impose $p=3$ :
$$\frac{\sqrt{a}}{2}=3 \iff \sqrt{a}=6 \iff a=36.$$
La condition $a>0$ est respectée.

**Étape 4 — Vérifier.**
Pour $a=36$ : $f(36)=6$ et $f'(36)=\frac{1}{2\sqrt{36}}=\frac{1}{12}$. La tangente est $y=\frac{1}{12}(x-36)+6=\frac{x}{12}-3+6=\frac{x}{12}+3$, d'ordonnée à l'origine $3$.

> **Conclusion.** La valeur cherchée est $a=\boxed{36}$.`,
  ],
  "1re-derivation-derivabilite-s0": [
    r`**Étape 1 — Rappeler la définition.**
Le taux de variation de $f$ entre $a$ et $a+h$ mesure la variation de $f$ rapportée à la variation de la variable :
$$\frac{f(a+h)-f(a)}{h}=\frac{f(a+h)-f(a)}{(a+h)-a}.$$

**Étape 2 — Éliminer les distracteurs.**
La proposition A additionne $f(a+h)$ et $f(a)$ au lieu de les soustraire. La proposition C divise par $a+h$ au lieu de $h$. La proposition D remplace $f(a+h)$ par $f(h)$, ce qui ne coïncide avec le bon quotient que si $a=0$.

**Étape 3 — Conclure.**
La seule expression correcte est $\dfrac{f(a+h)-f(a)}{h}$, qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{f(a+h)-f(a)}{h}$ ».`,
    r`**Étape 1 — Calculer les valeurs de $f$.**
On a $f(0)=\lvert 0 \rvert=0$ et $f(-0{,}04)=\lvert -0{,}04 \rvert=0{,}04$, car $-0{,}04 \le 0$ donc $\lvert -0{,}04 \rvert=-(-0{,}04)=0{,}04$.

**Étape 2 — Former le quotient.**
$$\frac{f(-0{,}04)-f(0)}{-0{,}04}=\frac{0{,}04-0}{-0{,}04}=\frac{0{,}04}{-0{,}04}=-1.$$

**Étape 3 — Interpréter.**
Le résultat est négatif : c'est cohérent avec $h=-0{,}04<0$, pour lequel $\lvert h \rvert=-h$ et donc $\dfrac{\lvert h \rvert}{h}=\dfrac{-h}{h}=-1$. Pour tout $h<0$, le taux de variation de la valeur absolue entre $0$ et $h$ vaut ainsi $-1$.

> **Conclusion.** Le taux de variation vaut $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la définition de la valeur absolue.**
Par définition, pour tout réel $x$, on a $\lvert x \rvert=x$ si $x \ge 0$ et $\lvert x \rvert=-x$ si $x \le 0$.

**Étape 2 — Appliquer au cas $x \le 0$.**
Ici $x$ est négatif ou nul, donc on est dans le second cas : $\lvert x \rvert=-x$. Par exemple, pour $x=-7$, on obtient $\lvert -7 \rvert=7=-(-7)$.

**Étape 3 — Vérifier la cohérence.**
L'expression $-x$ est bien positive ou nulle lorsque $x \le 0$, comme doit l'être une valeur absolue. Le signe moins ne signifie pas que le résultat est négatif : il sert seulement à prendre l'opposé de $x$.

> **Conclusion.** Pour $x \le 0$, on a $\lvert x \rvert=$ « $-x$ ».`,
    r`**Étape 1 — Relire la définition du cours.**
La fonction $f$ est dérivable en $a$ si, lorsque $h$ tend vers $0$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ tend vers un même nombre réel. Ce nombre est alors noté $f'(a)$ et appelé nombre dérivé de $f$ en $a$.

**Étape 2 — Analyser les distracteurs.**
La proposition B décrit une limite infinie : dans ce cas, $f$ n'est pas dérivable en $a$. La proposition C est trop forte, car le quotient dépend en général de $h$ (pour $f(x)=x^2$ en $a=0$, il vaut $h$). La proposition D confond le quotient avec $f(a+h)$, qui tend vers $f(a)$ lorsque $f$ est continue en $a$.

**Étape 3 — Conclure.**
Seule la proposition A traduit exactement la définition de la dérivabilité en $a$.

> **Conclusion.** La bonne réponse est la proposition A : « tend vers un même nombre réel quand $h$ tend vers $0$ ».`,
    r`**Étape 1 — Se souvenir de l'interprétation graphique.**
Le quotient s'écrit
$$\frac{f(a+h)-f(a)}{h}=\frac{f(a+h)-f(a)}{(a+h)-a}.$$
C'est une différence d'ordonnées divisée par la différence des abscisses correspondantes : c'est le coefficient directeur de la droite passant par $A(a\,;\,f(a))$ et $B(a+h\,;\,f(a+h))$.

**Étape 2 — Éliminer les autres propositions.**
La proposition A échange les ordonnées des deux points. La proposition B utilise les abscisses $0$ et $h$ au lieu de $a$ et $a+h$. La proposition D mélange l'abscisse $h$ et l'ordonnée $f(a+h)$.

**Étape 3 — Conclure.**
La droite qui convient passe par les points $(a\,;\,f(a))$ et $(a+h\,;\,f(a+h))$ : c'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(a\,;\,f(a))$ et $(a+h\,;\,f(a+h))$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La proposition A est la définition même de la dérivabilité en $a$ : le quotient $\frac{f(a+h)-f(a)}{h}$ doit tendre vers un même nombre réel quand $h$ tend vers $0$. La proposition B est la définition du nombre dérivé : ce réel est noté $f'(a)$. A et B sont vraies.

**Étape 2 — Analyser C.**
Si le quotient vaut $1$ pour $h>0$ et $-1$ pour $h<0$, il ne tend pas vers un même nombre réel quand $h$ tend vers $0$. C'est exactement ce qui se passe pour $f(x)=\lvert x \rvert$ en $0$. C est donc fausse.

**Étape 3 — Analyser D.**
« Non dérivable » ne signifie pas « le quotient tend vers $+\infty$ ». Pour $f(x)=\lvert x \rvert$ en $0$, le quotient ne tend ni vers $+\infty$ ni vers $-\infty$ : il vaut $1$ ou $-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ tend vers un même nombre réel quand $h$ tend vers $0$. » et la proposition B : « Ce nombre réel est noté $f'(a)$ et s'appelle le nombre dérivé de $f$ en $a$. ».`,
    r`**Étape 1 — Écrire le quotient.**
Le taux de variation de $f$ entre $3$ et $3+h$ est
$$T(h)=\frac{f(3+h)-f(3)}{h}=\frac{(3+h)^2-9}{h}.$$

**Étape 2 — Développer le numérateur.**
On a $(3+h)^2=9+6h+h^2$, donc
$$(3+h)^2-9=6h+h^2=h(6+h).$$

**Étape 3 — Simplifier par $h$.**
Comme $h \neq 0$, on peut diviser par $h$ :
$$T(h)=\frac{h(6+h)}{h}=h+6.$$
Vérification : pour $h=1$, $T(1)=7$ et $\frac{4^2-3^2}{1}=16-9=7$.

> **Conclusion.** Le taux de variation vaut $\boxed{h+6}$.`,
    r`**Étape 1 — Calculer le premier taux de variation.**
Pour $h=0{,}001>0$, on a $\lvert h \rvert=h$, donc
$$\frac{f(0{,}001)-f(0)}{0{,}001}=\frac{0{,}001-0}{0{,}001}=\frac{h}{h}=1.$$

**Étape 2 — Calculer le second taux de variation.**
Pour $h=-0{,}001<0$, on a $\lvert h \rvert=-h=0{,}001$, donc
$$\frac{f(-0{,}001)-f(0)}{-0{,}001}=\frac{0{,}001-0}{-0{,}001}=\frac{-h}{h}=-1.$$

**Étape 3 — Additionner.**
La somme cherchée vaut $1+(-1)=0$. Ces deux valeurs opposées illustrent le fait que le quotient $\frac{\lvert h \rvert}{h}$ ne tend pas vers un même nombre réel quand $h$ tend vers $0$.

> **Conclusion.** La somme des deux taux de variation vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer $f(0)$ et le quotient.**
On a $f(0)=\lvert 0 \rvert=0$, donc la proposition A est vraie. Pour tout $h \neq 0$,
$$\frac{f(0+h)-f(0)}{h}=\frac{\lvert h \rvert-0}{h}=\frac{\lvert h \rvert}{h},$$
donc la proposition B est vraie.

**Étape 2 — Étudier le signe de $h$.**
Si $h<0$, alors $\lvert h \rvert=-h$ et le quotient vaut $\frac{-h}{h}=-1$ : la proposition C est vraie. Si $h>0$, le quotient vaut $\frac{h}{h}=1$.

**Étape 3 — Étudier la limite.**
Le quotient prend la valeur $1$ pour $h>0$ et $-1$ pour $h<0$ : il ne tend pas vers $0$ quand $h$ tend vers $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(0)=0$. », la proposition B : « Pour tout $h \neq 0$, $\dfrac{f(0+h)-f(0)}{h}=\dfrac{\lvert h \rvert}{h}$. » et la proposition C : « Pour $h<0$, ce quotient vaut $-1$. ».`,
    r`**Étape 1 — Identifier $a$ et $h$.**
Ici $a=-2$ et $a+h=3$, donc $h=3-(-2)=5$. Le taux de variation cherché est
$$\frac{f(3)-f(-2)}{3-(-2)}=\frac{f(3)-f(-2)}{5}.$$

**Étape 2 — Calculer les images.**
On a $f(3)=\lvert 3 \rvert=3$ et $f(-2)=\lvert -2 \rvert=2$, car $-2 \le 0$ donc $\lvert -2 \rvert=-(-2)=2$.

**Étape 3 — Calculer le quotient.**
$$\frac{f(3)-f(-2)}{5}=\frac{3-2}{5}=\frac{1}{5}=0{,}2.$$
Point de vigilance : la valeur absolue change d'expression entre $-2$ et $3$, mais la formule du taux de variation reste valable telle quelle.

> **Conclusion.** Le taux de variation vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer le taux de variation en $0$.**
Pour $h \neq 0$, on a $f(0+h)-f(0)=\lvert h \rvert-0=\lvert h \rvert$, donc
$$\frac{f(0+h)-f(0)}{h}=\frac{\lvert h \rvert}{h}=\begin{cases}1 & \text{si } h>0,\\ -1 & \text{si } h<0.\end{cases}$$

**Étape 2 — Étudier la limite quand $h$ tend vers $0$.**
Pour $h>0$, le quotient reste constamment égal à $1$ ; pour $h<0$, il reste constamment égal à $-1$. Il ne tend donc pas vers un même nombre réel quand $h$ tend vers $0$ : $f$ n'est pas dérivable en $0$.

**Étape 3 — Écarter les autres propositions.**
La proposition A confond la valeur de $f$ en $0$ avec celle de $f'$ en $0$. La proposition B ne retient que le comportement pour $h>0$ et la proposition C que celui pour $h<0$. Aucun nombre dérivé n'existe : $f'(0)$ ne peut pas s'écrire.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(0)$ n'existe pas ».`,
    r`**Étape 1 — Écrire le quotient.**
Le taux de variation de $f$ entre $-1$ et $-1+h$ est
$$T(h)=\frac{f(-1+h)-f(-1)}{h}=\frac{(-1+h)^2-1}{h}.$$

**Étape 2 — Développer le carré.**
On a $(-1+h)^2=1-2h+h^2$, donc
$$(-1+h)^2-1=-2h+h^2=h(h-2).$$

**Étape 3 — Simplifier par $h$.**
Comme $h \neq 0$,
$$T(h)=\frac{h(h-2)}{h}=h-2.$$
Vérification : pour $h=1$, $T(1)=-1$ et $\frac{f(0)-f(-1)}{1}=\frac{0-1}{1}=-1$.

> **Conclusion.** Le taux de variation vaut $\boxed{h-2}$.`,
    r`**Étape 1 — Étudier les affirmations (1) et (2).**
Pour $h \neq 0$, le taux de variation vaut $\frac{f(0+h)-f(0)}{h}=\frac{\lvert h \rvert}{h}$. Si $h>0$, alors $\lvert h \rvert=h$ et le quotient vaut $1$ ; si $h<0$, alors $\lvert h \rvert=-h$ et le quotient vaut $-1$. L'affirmation (2) est donc vraie. Comme le quotient ne tend pas vers un même réel quand $h$ tend vers $0$, $f$ n'est pas dérivable en $0$ : l'affirmation (1) est fausse.

**Étape 2 — Étudier les affirmations (3) et (4).**
Le quotient vaut constamment $1$ ou $-1$ : il ne tend pas vers $0$, donc (3) est fausse. Enfin $f(0)=\lvert 0 \rvert=0$, donc (4) est vraie.

**Étape 3 — Compter les affirmations vraies.**
Seules les affirmations (2) et (4) sont vraies : il y a donc $2$ affirmations vraies.

> **Conclusion.** Le nombre d'affirmations vraies est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
Si $f$ est dérivable en $a$, le quotient $\frac{f(a+h)-f(a)}{h}$ tend vers le nombre dérivé $f'(a)$ quand $h$ tend vers $0$. La proposition A est vraie.

**Étape 2 — Réfuter B.**
Si le quotient tend vers $2$ quand $h$ tend vers $0$ par valeurs positives et vers $-2$ par valeurs négatives, il ne tend pas vers un même nombre réel quand $h$ tend vers $0$. La fonction $f$ n'est donc pas dérivable en $a$ : la proposition B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
Pour $f(x)=\lvert x \rvert$, le quotient vaut $\frac{\lvert h \rvert}{h}$ : il est constamment égal à $1$ pour $h>0$ et à $-1$ pour $h<0$, donc constant sur chacun des deux intervalles. La proposition C est vraie. La proposition D est fausse : la valeur de $f(0)$ ne détermine pas $f'(0)$, et ici $f'(0)$ n'existe pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $\dfrac{f(a+h)-f(a)}{h}$ tend vers $f'(a)$ quand $h$ tend vers $0$. » et la proposition C : « Pour $f(x)=\lvert x \rvert$, le quotient $\dfrac{f(0+h)-f(0)}{h}$ est constant sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$. ».`,
    r`**Étape 1 — Calculer $f(0)$.**
On a $f(0)=0^3-2\times 0^2+2\times 0+5=5$.

**Étape 2 — Simplifier le taux de variation.**
Pour $h \neq 0$,
$$f(0+h)-f(0)=h^3-2h^2+2h+5-5=h^3-2h^2+2h=h(h^2-2h+2).$$
En divisant par $h$ :
$$\frac{f(0+h)-f(0)}{h}=h^2-2h+2.$$

**Étape 3 — Étudier la limite quand $h$ tend vers $0$.**
Quand $h$ tend vers $0$, $h^2-2h+2$ tend vers $0-0+2=2$. Le quotient tend donc vers un même nombre réel, $2$ : la fonction $f$ est dérivable en $0$ et $f'(0)=2$.

> **Conclusion.** On a $f'(0)=\boxed{2}$.`,
    r`**Étape 1 — Lire les valeurs du tableau.**
Pour $h>0$, le quotient $T(h)$ reste égal à $1$, même pour $h=0{,}001$ : il tend vers $1$ quand $h$ tend vers $0$ par valeurs positives. Pour $h<0$, $T(h)$ reste égal à $-1$ : il tend vers $-1$ quand $h$ tend vers $0$ par valeurs négatives.

**Étape 2 — Confronter à la définition.**
La fonction $f$ serait dérivable en $0$ si le quotient tendait vers un même nombre réel quand $h$ tend vers $0$, quel que soit le signe de $h$. Ici les deux comportements donnent des limites différentes, $1$ et $-1$ : $f$ n'est pas dérivable en $0$.

**Étape 3 — Écarter les distracteurs.**
La proposition A ne regarde que $h>0$. La proposition B interprète mal des valeurs qui restent égales à $1$ ou à $-1$. La proposition D est fausse : le quotient est défini pour tout $h \neq 0$, et l'absence de valeur pour $h=0$ n'empêche pas la limite d'exister.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$, car le quotient ne tend pas vers un même nombre réel. ».`,
    r`**Étape 1 — Écrire le quotient.**
Le taux de variation de $f$ entre $-3$ et $b$ est
$$\frac{f(b)-f(-3)}{b-(-3)}=\frac{\lvert b \rvert-\lvert -3 \rvert}{b+3}.$$

**Étape 2 — Simplifier les valeurs absolues.**
Comme $b>0$, on a $\lvert b \rvert=b$. D'autre part, $-3 \le 0$ donc $\lvert -3 \rvert=-(-3)=3$. Ainsi
$$\frac{f(b)-f(-3)}{b+3}=\frac{b-3}{b+3}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $b=1$, la formule donne $\frac{1-3}{1+3}=-\frac{1}{2}$, et directement $\frac{f(1)-f(-3)}{1-(-3)}=\frac{1-3}{4}=-\frac{1}{2}$. Le résultat dépend de $b$ : il n'est pas constant.

> **Conclusion.** Le taux de variation vaut $\boxed{(b-3)/(b+3)}$.`,
    r`**Étape 1 — Calculer les ordonnées des deux points.**
Comme $h>0$, on a $-h<0$, donc $f(-h)=\lvert -h \rvert=h$, et $3h>0$, donc $f(3h)=\lvert 3h \rvert=3h$. Ainsi $A(-h\,;\,h)$ et $B(3h\,;\,3h)$.

**Étape 2 — Calculer le coefficient directeur.**
Le coefficient directeur de la droite $(AB)$ est le taux de variation de $f$ entre $-h$ et $3h$ :
$$\frac{f(3h)-f(-h)}{3h-(-h)}=\frac{3h-h}{3h+h}=\frac{2h}{4h}.$$

**Étape 3 — Simplifier.**
Comme $h \neq 0$, on peut diviser numérateur et dénominateur par $2h$ :
$$\frac{2h}{4h}=\frac{1}{2}=0{,}5.$$
Le résultat ne dépend pas de $h$ : toutes les cordes joignant un point d'abscisse $-h$ à un point d'abscisse $3h$ ont le même coefficient directeur $0{,}5$.

> **Conclusion.** Le coefficient directeur de $(AB)$ vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $f(0)$ et $T(h)$.**
On a $f(0)=0^2+\lvert 0 \rvert=0$. Pour $h \neq 0$,
$$T(h)=\frac{f(0+h)-f(0)}{h}=\frac{h^2+\lvert h \rvert}{h}=h+\frac{\lvert h \rvert}{h}.$$

**Étape 2 — Distinguer les signes de $h$.**
Si $h>0$, alors $\lvert h \rvert=h$ et $T(h)=h+1$. Si $h<0$, alors $\lvert h \rvert=-h$ et $T(h)=h-1$.

**Étape 3 — Conclure sur la dérivabilité.**
Quand $h$ tend vers $0$ par valeurs positives, $T(h)=h+1$ tend vers $1$. Quand $h$ tend vers $0$ par valeurs négatives, $T(h)=h-1$ tend vers $-1$. Les deux limites sont différentes : $f$ n'est pas dérivable en $0$.

**Étape 4 — Calculer le produit demandé.**
On a $T(0{,}1)=0{,}1+1=1{,}1$ et $T(-0{,}1)=-0{,}1-1=-1{,}1$, donc
$$T(0{,}1)\times T(-0{,}1)=1{,}1\times(-1{,}1)=-1{,}21.$$

> **Conclusion.** On a $T(0{,}1)\times T(-0{,}1)=\boxed{-1.21}$.`,
    r`**Étape 1 — Rappeler ce qu'il faut démontrer.**
Pour prouver que $f$ n'est pas dérivable en $0$, il faut montrer que le quotient $\frac{f(0+h)-f(0)}{h}$ ne tend pas vers un même nombre réel quand $h$ tend vers $0$. Il faut donc étudier les deux signes de $h$.

**Étape 2 — Analyser la rédaction A.**
On a $f(0+h)-f(0)=\lvert h \rvert$, donc le quotient vaut $\frac{\lvert h \rvert}{h}$, égal à $1$ si $h>0$ et à $-1$ si $h<0$. Les valeurs restent $1$ d'un côté et $-1$ de l'autre : le quotient ne tend pas vers un même réel. La rédaction A est rigoureuse et complète.

**Étape 3 — Repérer les erreurs des autres rédactions.**
La rédaction B confond $\lvert h \rvert$ et le quotient $\frac{\lvert h \rvert}{h}$. La rédaction C n'étudie que le cas $h>0$ et ne peut donc pas conclure à la non-dérivabilité. La rédaction D confond la valeur de $f$ en $0$ avec le nombre dérivé : ici $f'(0)$ n'existe pas.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $h \neq 0$, $\dfrac{f(0+h)-f(0)}{h}=\dfrac{\lvert h \rvert}{h}$. Ce quotient vaut $1$ si $h>0$ et $-1$ si $h<0$ ; il ne tend donc pas vers un même nombre réel quand $h$ tend vers $0$. ».`,
  ],
  "1re-derivation-derivabilite-s1": [
    r`**Étape 1 — Calculer $f(1)$ et $f(1+h)$.**
On a $f(1) = 1^2 + 3 \times 1 = 4$. Pour $h > 0$, $1+h$ appartient à l'intervalle de définition et
$$f(1+h) = (1+h)^2 + 3(1+h) = 1 + 2h + h^2 + 3 + 3h = 4 + 5h + h^2.$$

**Étape 2 — Former le quotient et simplifier.**
Pour $h > 0$,
$$\frac{f(1+h) - f(1)}{h} = \frac{(4 + 5h + h^2) - 4}{h} = \frac{5h + h^2}{h} = 5 + h.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$ par valeurs strictement positives, $5 + h$ tend vers $5$. Le quotient tend donc vers le nombre fini $5$ : $f'_d(1) = 5$. On vérifie que $f'(x) = 2x + 3$ donne bien $f'(1) = 5$.

> **Conclusion.** La dérivée à droite vaut $f'_d(1) = \boxed{5}$.`,
    r`**Étape 1 — Relire la définition.**
$f$ est dérivable à droite en $a$ lorsque le quotient $\frac{f(a+h)-f(a)}{h}$, défini pour $h > 0$ assez petit, tend vers un nombre réel fini quand $h$ tend vers $0$ par valeurs strictement positives. Ce nombre est $f'_d(a)$.

**Étape 2 — Identifier la bonne proposition.**
La proposition A traduit exactement cette définition.

**Étape 3 — Éliminer les autres propositions.**
B décrit la dérivée à gauche ($h$ tend vers $0$ par valeurs négatives, ce qui suppose $f$ définie à gauche de $a$). C décrit une limite infinie, qui ne donne pas un nombre dérivé (penser à $\sqrt{x}$ en $0$). D est une condition nécessaire mais non suffisante : $\lvert x \rvert$ est continue en $0$ sans y être dérivable.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h}$ est un nombre réel fini. ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f(2+h)$.**
On a $f(2) = \frac{1}{2}$. Pour $h < 0$ assez proche de $0$, on a $2 + h > 0$, donc $f(2+h) = \frac{1}{2+h}$.

**Étape 2 — Former et simplifier le quotient.**
Pour $h \neq 0$,
$$\frac{f(2+h)-f(2)}{h} = \frac{1}{h}\left(\frac{1}{2+h} - \frac{1}{2}\right) = \frac{2 - (2+h)}{2h(2+h)} = \frac{-h}{2h(2+h)} = -\frac{1}{2(2+h)}.$$

**Étape 3 — Calculer la limite à gauche.**
Quand $h$ tend vers $0$ par valeurs négatives, $2(2+h)$ tend vers $4$, donc le quotient tend vers $-\frac{1}{4}$. Ainsi $f'_g(2) = -\frac{1}{4} = -0.25$.

> **Conclusion.** Le nombre dérivé à gauche vaut $f'_g(2) = \boxed{-0.25}$.`,
    r`**Étape 1 — Rappeler la définition de la dérivée à gauche.**
$f'_g(a)$ est la limite du quotient $\frac{f(a+h)-f(a)}{h}$ quand $h$ tend vers $0$ par valeurs strictement négatives. Il faut donc que $f(a+h)$ soit défini pour tout $h < 0$ assez proche de $0$, autrement dit que $f$ soit définie sur un intervalle du type $]a-\alpha\,;\,a]$.

**Étape 2 — Examiner le domaine de $f$.**
Ici $f$ n'est définie que sur $[2\,;\,+\infty[$. Pour $h < 0$, le réel $2 + h$ est strictement inférieur à $2$ et n'appartient pas au domaine : le quotient $\frac{f(2+h)-f(2)}{h}$ n'existe pas.

**Étape 3 — Conclure.**
On ne peut pas faire tendre $h$ vers $0$ par valeurs négatives : $f$ n'admet pas de dérivée à gauche en $2$. Elle possède en revanche une dérivée à droite en $2$, égale à $4$.

> **Conclusion.** La fonction $f$ n'admet pas de dérivée à gauche en $2$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer $f(a)$ et $f(a+h)$.**
Pour $h > 0$ (donc $a + h \ge 0$), on a $f(a) = \frac{a}{a+1}$ et $f(a+h) = \frac{a+h}{a+h+1}$.

**Étape 2 — Simplifier le quotient.**
Pour $h \neq 0$,
$$\frac{f(a+h)-f(a)}{h} = \frac{1}{h}\left(\frac{a+h}{a+h+1} - \frac{a}{a+1}\right) = \frac{(a+h)(a+1) - a(a+h+1)}{h(a+1)(a+h+1)}.$$
Or $(a+h)(a+1) - a(a+h+1) = a^2 + a + ah + h - a^2 - ah - a = h$, donc le quotient vaut $\frac{1}{(a+1)(a+h+1)}$.

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $(a+1)(a+h+1)$ tend vers $(a+1)^2$, donc $f'_d(a) = \frac{1}{(a+1)^2}$.

> **Conclusion.** Pour tout $a \ge 0$, $f'_d(a) = \boxed{1/(a+1)^2}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Pour $f$ définie sur un intervalle ouvert contenant $a$ : $f$ est dérivable en $a$ si et seulement si $f$ est dérivable à droite et à gauche en $a$ et si $f'_g(a) = f'_d(a)$.

**Étape 2 — Valider A, B et C.**
Si $f$ est dérivable en $a$, les deux nombres dérivés latéraux existent et sont égaux : A est vraie. Deux limites finies mais différentes ne peuvent pas être égales : B est vraie. Si $f'_g(a) = f'_d(a)$, les deux nombres existent et sont égaux, donc $f$ est dérivable en $a$ : C est vraie.

**Étape 3 — Réfuter D.**
La continuité est nécessaire mais non suffisante : $f(x) = \lvert x \rvert$ est continue en $0$ avec $f'_g(0) = -1 \neq 1 = f'_d(0)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $f'_g(a) = f'_d(a)$. », la proposition B : « Si $f'_g(a)$ et $f'_d(a)$ existent, sont finies et différentes, alors $f$ n'est pas dérivable en $a$. » et la proposition C : « Si $f'_g(a) = f'_d(a)$, alors $f$ est dérivable en $a$. ».`,
    r`**Étape 1 — Vérifier la continuité en $0$.**
On a $f(0) = 0^2 = 0$. Pour $x < 0$, $f(x) = x^2$ tend vers $0$ ; pour $x > 0$, $f(x) = 2x$ tend vers $0$. Les limites à gauche et à droite valent $f(0)$ : $f$ est continue en $0$, donc la proposition D est fausse.

**Étape 2 — Calculer les nombres dérivés latéraux.**
Pour $h < 0$, $\frac{f(h)-f(0)}{h} = \frac{h^2}{h} = h$, qui tend vers $0$ : $f'_g(0) = 0$.
Pour $h > 0$, $\frac{f(h)-f(0)}{h} = \frac{2h}{h} = 2$, donc $f'_d(0) = 2$.

**Étape 3 — Conclure.**
Les deux limites existent et sont finies, mais $0 \neq 2$ : $f$ n'est pas dérivable en $0$. La proposition C est correcte ; A et B ne retiennent qu'un seul des deux nombres dérivés latéraux.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$ car $f'_g(0) \neq f'_d(0)$. ».`,
    r`**Étape 1 — Calculer $f(1)$ et vérifier la continuité.**
On a $f(1) = 1^2 + 2 = 3$. Pour $h < 0$, $f(1+h) = (1+h)^2 + 2(1+h) = 3 + 4h + h^2$. Pour $h > 0$, $f(1+h) = 4(1+h) - 1 = 3 + 4h$. Dans les deux cas, $f(1+h)$ tend vers $3 = f(1)$ : $f$ est continue en $1$.

**Étape 2 — Nombre dérivé à gauche.**
Pour $h < 0$, $\frac{f(1+h)-f(1)}{h} = \frac{4h + h^2}{h} = 4 + h$, qui tend vers $4$. Donc $f'_g(1) = 4$.

**Étape 3 — Nombre dérivé à droite.**
Pour $h > 0$, $\frac{f(1+h)-f(1)}{h} = \frac{4h}{h} = 4$. Donc $f'_d(1) = 4$.

**Étape 4 — Sommer.**
$S = f'_g(1) + f'_d(1) = 4 + 4 = 8$. Les deux nombres dérivés latéraux sont égaux : $f$ est dérivable en $1$ et $f'(1) = 4$.

> **Conclusion.** On obtient $S = \boxed{8}$.`,
    r`**Étape 1 — Former le quotient à droite.**
On a $f(0) = 0 + \sqrt{0} = 0$. Pour $h > 0$, $f(0+h) = h + \sqrt{h}$, donc
$$\frac{f(0+h)-f(0)}{h} = \frac{h + \sqrt{h}}{h} = 1 + \frac{\sqrt{h}}{h} = 1 + \frac{1}{\sqrt{h}}.$$

**Étape 2 — Calculer la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$ par valeurs positives, donc $\frac{1}{\sqrt{h}}$ tend vers $+\infty$. Le quotient tend vers $+\infty$ : sa limite n'est pas un nombre réel fini, donc $f$ n'est pas dérivable en $0$ et $f'_d(0)$ n'existe pas. Comme $f$ n'est pas définie à gauche de $0$, on n'étudie que la limite à droite.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent une limite finie : fausses. D se trompe de signe : pour $h > 0$, le quotient est positif et tend vers $+\infty$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$, car le quotient $\frac{f(0+h)-f(0)}{h}$ tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives. ».`,
    r`**Étape 1 — Utiliser la continuité en $3$.**
On a $f(3) = 9 - 6 + 5 = 8$. Pour $x > 3$, $f(x) = ax + b$ doit tendre vers $8$ quand $x$ tend vers $3$, sinon $f$ n'est pas continue en $3$ et donc pas dérivable. Ainsi $3a + b = 8$.

**Étape 2 — Nombre dérivé à gauche en $3$.**
Pour $h < 0$,
$$f(3+h) = (3+h)^2 - 2(3+h) + 5 = 8 + 4h + h^2,$$
donc $\frac{f(3+h)-f(3)}{h} = \frac{4h + h^2}{h} = 4 + h$, qui tend vers $4$ : $f'_g(3) = 4$.

**Étape 3 — Nombre dérivé à droite en $3$.**
Pour $h > 0$, en utilisant $3a + b = 8$ : $f(3+h) = a(3+h) + b = 8 + ah$, donc $\frac{f(3+h)-f(3)}{h} = \frac{ah}{h} = a$ : $f'_d(3) = a$.

**Étape 4 — Égaler les nombres dérivés.**
$f$ est dérivable en $3$ si et seulement si $a = 4$. Alors $3 \times 4 + b = 8$, soit $b = -4$. Vérification : $f(x) = 4x - 4$ pour $x > 3$, et $f'(3) = 4$ à gauche comme à droite.

> **Conclusion.** Pour que $f$ soit dérivable en $3$, il faut $b = \boxed{-4}$.`,
    r`**Étape 1 — Tester $f$ en $0$.**
$f(0) = 1$ et, pour $h \neq 0$,
$$\frac{f(h)-f(0)}{h} = \frac{\sqrt{1+h^2}-1}{h} = \frac{h^2}{h(\sqrt{1+h^2}+1)} = \frac{h}{\sqrt{1+h^2}+1}.$$
Quand $h$ tend vers $0$, ce quotient tend vers $\frac{0}{2} = 0$, des deux côtés : $f$ est dérivable en $0$ avec $f'(0) = 0$. A est vraie.

**Étape 2 — Tester $g$.**
$g(0) = 0$ et $\frac{g(h)-g(0)}{h} = \frac{\lvert h \rvert}{h} + h$. Pour $h > 0$ cela vaut $1 + h$, de limite $1$ ; pour $h < 0$ cela vaut $-1 + h$, de limite $-1$. Les limites diffèrent : $g$ n'est pas dérivable en $0$. B est fausse.

**Étape 3 — Tester $h$.**
$h(0) = 0$ et, pour $h \neq 0$, $\frac{h(h)-h(0)}{h} = \frac{1}{1+\lvert h \rvert}$. Pour $h > 0$ cela vaut $\frac{1}{1+h}$, pour $h < 0$ cela vaut $\frac{1}{1-h}$ ; dans les deux cas la limite est $1$. $h$ est dérivable en $0$ avec $h'(0) = 1$. C est vraie.

**Étape 4 — Tester $k$.**
$k(0) = 0$ et $\frac{k(h)-k(0)}{h} = \frac{(h+1)\lvert h \rvert}{h}$. Pour $h > 0$ cela vaut $1 + h$, de limite $1$ ; pour $h < 0$ cela vaut $-(1+h)$, de limite $-1$. $k$ n'est pas dérivable en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = \sqrt{x^2 + 1}$ » et la proposition C : « $h(x) = \dfrac{x}{1 + \lvert x \rvert}$ ».`,
    r`**Étape 1 — Équation de la demi-tangente à gauche.**
Elle passe par le point $(1\,;\,f(1)) = (1\,;\,2)$ et son coefficient directeur est $f'_g(1) = -3$. Son équation est donc
$$y = -3(x - 1) + 2 = -3x + 5.$$
Son ordonnée à l'origine est $5$.

**Étape 2 — Équation de la demi-tangente à droite.**
Elle passe par $(1\,;\,2)$ et son coefficient directeur est $f'_d(1) = 1$. Son équation est
$$y = 1 \times (x - 1) + 2 = x + 1.$$
Son ordonnée à l'origine est $1$.

**Étape 3 — Sommer et interpréter.**
La somme demandée vaut $5 + 1 = 6$. Comme $f'_g(1) \neq f'_d(1)$, $f$ n'est pas dérivable en $1$ : la courbe présente un point anguleux en $(1\,;\,2)$ et n'admet pas de tangente unique en ce point.

> **Conclusion.** La somme des ordonnées à l'origine vaut $\boxed{6}$.`,
    r`**Étape 1 — Former le quotient en $0$.**
On a $f(0) = 0$. Pour $h \neq 0$,
$$\frac{f(0+h)-f(0)}{h} = \frac{h\sin\!\left(\frac{1}{h}\right)}{h} = \sin\!\left(\frac{1}{h}\right).$$

**Étape 2 — Montrer que ce quotient n'a pas de limite.**
Pour $n \ge 0$, posons $h_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ ; alors $h_n$ tend vers $0$ et $\sin\!\left(\frac{1}{h_n}\right) = \sin\!\left(\frac{\pi}{2} + 2n\pi\right) = 1$. Posons $h'_n = \frac{1}{-\frac{\pi}{2} + 2n\pi}$ pour $n \ge 1$ ; alors $h'_n$ tend vers $0$ et $\sin\!\left(\frac{1}{h'_n}\right) = \sin\!\left(-\frac{\pi}{2} + 2n\pi\right) = -1$. Le quotient ne peut donc avoir aucune limite quand $h$ tend vers $0$ : ni $f'_d(0)$ ni $f'_g(0)$ n'existent.

**Étape 3 — Éliminer les autres propositions.**
A et D supposent une limite finie : fausses. C est fausse : pour $x \neq 0$, $\lvert f(x) \rvert \le \lvert x \rvert$, donc $f(x)$ tend vers $0 = f(0)$ : $f$ est continue en $0$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas dérivable en $0$ car le quotient $\frac{f(0+h)-f(0)}{h}$ vaut $\sin\!\left(\frac{1}{h}\right)$ et n'a pas de limite quand $h$ tend vers $0$. ».`,
    r`**Étape 1 — Former le quotient en $0$.**
On a $f(0) = 0$. Pour $h \neq 0$,
$$\frac{f(0+h)-f(0)}{h} = \frac{h^2\sin\!\left(\frac{1}{h}\right) + 3h}{h} = h\sin\!\left(\frac{1}{h}\right) + 3.$$

**Étape 2 — Encadrer le terme oscillant.**
Pour tout $h \neq 0$, $\left\lvert \sin\!\left(\frac{1}{h}\right) \right\rvert \le 1$, donc
$$\left\lvert h\sin\!\left(\frac{1}{h}\right) \right\rvert \le \lvert h \rvert.$$
Comme $\lvert h \rvert$ tend vers $0$ quand $h$ tend vers $0$, le théorème d'encadrement donne $\lim_{h \to 0} h\sin\!\left(\frac{1}{h}\right) = 0$, que $h$ soit positif ou négatif.

**Étape 3 — Conclure.**
Le quotient tend vers $0 + 3 = 3$ quand $h$ tend vers $0$. Les limites à droite et à gauche existent, sont finies et égales à $3$ : $f$ est dérivable en $0$ et $f'(0) = 3$. Le facteur $h$ neutralise l'oscillation de $\sin(1/h)$.

> **Conclusion.** La fonction $f$ est dérivable en $0$ et $f'(0) = \boxed{3}$.`,
    r`**Étape 1 — Former le quotient.**
On a $f_a(0) = 0 \times \lvert -a \rvert = 0$. Pour $h \neq 0$,
$$\frac{f_a(0+h)-f_a(0)}{h} = \frac{h\lvert h-a \rvert}{h} = \lvert h-a \rvert.$$

**Étape 2 — Étudier le signe de $h-a$ au voisinage de $0$.**
Comme $a \neq 0$ :
- si $a > 0$, pour $\lvert h \rvert < a$ on a $h - a < 0$, donc $\lvert h-a \rvert = a - h$, qui tend vers $a = \lvert a \rvert$ ;
- si $a < 0$, pour $\lvert h \rvert < -a$ on a $h - a > 0$, donc $\lvert h-a \rvert = h - a$, qui tend vers $-a = \lvert a \rvert$.

Dans les deux cas, la limite est $\lvert a \rvert$, que $h$ tende vers $0$ par valeurs positives ou négatives.

**Étape 3 — Conclure.**
Les deux limites latérales sont finies et égales à $\lvert a \rvert$ : $f_a$ est dérivable en $0$ et $f_a'(0) = \lvert a \rvert$.

> **Conclusion.** Pour tout réel $a$ non nul, $f_a$ est dérivable en $0$ et $f_a'(0) = \boxed{\operatorname{abs}(a)}$ (c'est-à-dire $\lvert a \rvert$).`,
    r`**Étape 1 — Simplifier sur $[0\,;\,+\infty[$.**
Pour $x \ge 0$, $\lvert x \rvert = x$, donc $f(x) = \lvert x-1 \rvert + \lvert x-2 \rvert$. En discutant le signe de $x-1$ et $x-2$ :
- si $0 \le x \le 1$ : $f(x) = (1-x) + (2-x) = 3 - 2x$, de pente $-2$ ;
- si $1 \le x \le 2$ : $f(x) = (x-1) + (2-x) = 1$, de pente $0$ ;
- si $x \ge 2$ : $f(x) = (x-1) + (x-2) = 2x - 3$, de pente $2$.

**Étape 2 — Tester les jonctions.**
Sur $]0\,;\,1[$, $]1\,;\,2[$ et $]2\,;\,+\infty[$, $f$ est affine donc dérivable. En $1$ : $f'_g(1) = -2$ et $f'_d(1) = 0$, limites différentes, donc $f$ n'est pas dérivable en $1$. En $2$ : $f'_g(2) = 0$ et $f'_d(2) = 2$, donc $f$ n'est pas dérivable en $2$. En $0$ : $f'_d(0) = -2$ ; pour $x \le 0$ proche de $0$, $f(x) = 3 + 2x$, donc $f'_g(0) = 2 \neq -2$ : $f$ n'est pas dérivable en $0$ non plus.

**Étape 3 — Utiliser la parité.**
$f(-x) = f(x)$ : la fonction est paire, donc elle n'est pas dérivable en $-1$ ni en $-2$. Elle l'est partout ailleurs. Il y a donc exactement $5$ points de non-dérivabilité : $-2$, $-1$, $0$, $1$ et $2$.

> **Conclusion.** La fonction $f$ n'est pas dérivable en exactement $\boxed{5}$ points de $\mathbb{R}$.`,
    r`**Étape 1 — Continuité en $0$.**
$f(0) = 0^2 = 0$. Pour tout réel $x$, $f(x)$ vaut soit $x^2$, soit $0$ ; dans les deux cas $\lvert f(x) - f(0) \rvert = \lvert f(x) \rvert \le x^2$. Comme $x^2$ tend vers $0$ quand $x$ tend vers $0$, $f(x)$ tend vers $0 = f(0)$ : $f$ est continue en $0$. A est vraie.

**Étape 2 — Dérivabilité en $0$.**
Pour $h \neq 0$, le quotient $\frac{f(h)-f(0)}{h}$ vaut $h$ si $h$ est rationnel et $0$ si $h$ est irrationnel. Dans tous les cas, $\left\lvert \frac{f(h)-f(0)}{h} \right\rvert \le \lvert h \rvert$. Quand $h$ tend vers $0$, le quotient tend donc vers $0$, des deux côtés : $f'_g(0) = f'_d(0) = 0$. $f$ est dérivable en $0$ et $f'(0) = 0$. B est vraie.

**Étape 3 — Réfuter C et D.**
$f(1) = 1$. La suite $x_n = 1 + \frac{\sqrt{2}}{n}$ est irrationnelle et tend vers $1$, avec $f(x_n) = 0$, qui tend vers $0 \neq 1 = f(1)$. $f$ n'est pas continue en $1$, donc pas dérivable en $1$ : C est fausse. $f$ n'est pas continue sur $\mathbb{R}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue en $0$. » et la proposition B : « $f$ est dérivable en $0$ et $f'(0) = 0$. ».`,
    r`**Étape 1 — Vérifier la continuité en $0$.**
$f(0) = 0^2 + 0 = 0$. Pour $x < 0$, $f(x) = x^2 + x$ tend vers $0$ ; pour $x > 0$, $f(x) = ax^2 + bx$ tend vers $0$. $f$ est donc continue en $0$ quels que soient $a$ et $b$.

**Étape 2 — Nombre dérivé à gauche.**
Pour $h < 0$, $\frac{f(h)-f(0)}{h} = \frac{h^2 + h}{h} = h + 1$, qui tend vers $1$ quand $h$ tend vers $0^-$. Donc $f'_g(0) = 1$.

**Étape 3 — Nombre dérivé à droite.**
Pour $h > 0$, $\frac{f(h)-f(0)}{h} = \frac{ah^2 + bh}{h} = ah + b$, qui tend vers $b$ quand $h$ tend vers $0^+$. Donc $f'_d(0) = b$.

**Étape 4 — Conclure.**
D'après le théorème, $f$ est dérivable en $0$ si et seulement si $f'_g(0) = f'_d(0)$, soit $b = 1$ ; le coefficient $a$ n'intervient pas. Seul le couple $(5\,;\,1)$ vérifie $b = 1$. A donne $f'_d(0) = 0$, B donne $f'_d(0) = -1$ et C donne $f'_d(0) = 0$, tous différents de $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $(a\,;\,b) = (5\,;\,1)$ ».`,
    r`**Étape 1 — Question 1 : continuité en $1$.**
On a $f_m(1) = 2 + m - 1 = m + 1$. Pour $x < 1$, $f_m(x) = 2x^2 + mx - 1$ tend vers $2 + m - 1 = m + 1$ ; pour $x > 1$, $f_m(x) = mx^2 + x$ tend vers $m + 1$. Les deux limites valent $f_m(1)$ : $f_m$ est continue en $1$ pour tout réel $m$.

**Étape 2 — Question 2 : nombres dérivés latéraux.**
Pour $h < 0$,
$$f_m(1+h) = 2(1+h)^2 + m(1+h) - 1 = (m+1) + (4+m)h + 2h^2,$$
donc $\frac{f_m(1+h)-f_m(1)}{h} = 4 + m + 2h$, qui tend vers $4 + m$ : $f'_{m,g}(1) = 4 + m$.
Pour $h > 0$,
$$f_m(1+h) = m(1+h)^2 + (1+h) = (m+1) + (2m+1)h + mh^2,$$
donc le quotient vaut $2m + 1 + mh$, qui tend vers $2m + 1$ : $f'_{m,d}(1) = 2m + 1$.

**Étape 3 — Question 3 : égalité des nombres dérivés.**
$f_m$ est dérivable en $1$ si et seulement si $4 + m = 2m + 1$, c'est-à-dire $m = 3$. Pour $m = 3$, les deux nombres dérivés valent $7$ et $f_3'(1) = 7$.

> **Conclusion.** La fonction $f_m$ est dérivable en $1$ pour $m = \boxed{3}$.`,
    r`**Étape 1 — Continuité en $0$.**
$f(0) = 0^2 + 0 + 1 = 1$. Pour $x < 0$, $f(x) = (x+1)^2$ tend vers $1$ ; pour $x > 0$, $f(x) = 1 + \sqrt{x}$ tend vers $1$. Donc $f(x)$ tend vers $1 = f(0)$ : $f$ est continue en $0$. A est vraie.

**Étape 2 — Nombre dérivé à gauche.**
Pour $h < 0$, $f(h) = h^2 + 2h + 1$, donc
$$\frac{f(h)-f(0)}{h} = \frac{h^2 + 2h}{h} = h + 2,$$
qui tend vers $2$ quand $h$ tend vers $0^-$. Ainsi $f'_g(0) = 2$. B est vraie.

**Étape 3 — Quotient à droite.**
Pour $h > 0$, $f(h) = 1 + \sqrt{h}$, donc
$$\frac{f(h)-f(0)}{h} = \frac{1 + \sqrt{h} - 1}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}},$$
qui tend vers $+\infty$ quand $h$ tend vers $0^+$. La limite à droite n'est pas finie : $f'_d(0)$ n'existe pas comme nombre réel et $f$ n'est pas dérivable en $0$. C est vraie ; D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue en $0$. », la proposition B : « $f'_g(0) = 2$. » et la proposition C : « Pour $h > 0$, le quotient $\frac{f(h)-f(0)}{h}$ vaut $\frac{1}{\sqrt{h}}$ et tend vers $+\infty$, donc $f$ n'est pas dérivable en $0$. ».`,
  ],
  "1re-derivation-derivabilite-s2": [
    r`**Étape 1 — Relier le quotient aux coordonnées de $A$ et de $M$.**
Pour deux points $A(x_A\,;\,y_A)$ et $M(x_M\,;\,y_M)$ tels que $x_M \neq x_A$, le coefficient directeur de la droite $(AM)$ vaut $\dfrac{y_M-y_A}{x_M-x_A}$. Ici, $y_M-y_A=f(a+h)-f(a)$ et $x_M-x_A=(a+h)-a=h$. Le quotient $\dfrac{f(a+h)-f(a)}{h}$ est donc exactement le coefficient directeur de la droite $(AM)$.

**Étape 2 — Éliminer les autres propositions.**
L'ordonnée à l'origine de $(AM)$ est l'ordonnée de son point d'intersection avec l'axe des ordonnées : ce n'est pas le quotient étudié, donc A est fausse. La longueur $AM$ vaut $\sqrt{h^2+(f(a+h)-f(a))^2}$, ce qui n'est pas le quotient : C est fausse. Enfin, l'abscisse de $M$ est $a+h$, et non le quotient : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « le coefficient directeur de la droite $(AM)$ ».`,
    r`**Étape 1 — Calculer les images de $a$ et de $a+h$.**
On a $f(a)=f(1)=1^2=1$ et $f(a+h)=f(1{,}5)=1{,}5^2=2{,}25$.

**Étape 2 — Appliquer la définition du taux de variation.**
$$\frac{f(1{,}5)-f(1)}{0{,}5}=\frac{2{,}25-1}{0{,}5}=\frac{1{,}25}{0{,}5}=2{,}5.$$

**Étape 3 — Vérifier par le coefficient directeur.**
Avec $A(1\,;\,1)$ et $M(1{,}5\,;\,2{,}25)$, on retrouve $\dfrac{y_M-y_A}{x_M-x_A}=\dfrac{2{,}25-1}{1{,}5-1}=2{,}5$.

> **Conclusion.** Le taux de variation vaut $\boxed{2{,}5}$.`,
    r`**Étape 1 — Décrire la courbe de la valeur absolue en $O$.**
Pour $x \ge 0$, la courbe est la demi-droite d'équation $y=x$, de coefficient directeur $1$. Pour $x \le 0$, c'est la demi-droite d'équation $y=-x$, de coefficient directeur $-1$.

**Étape 2 — Interpréter avec les dérivées à gauche et à droite.**
On a $f'_d(0)=1$ et $f'_g(0)=-1$. Ces deux nombres finis sont différents : la courbe présente en $O$ deux demi-tangentes distinctes, $y=x$ pour $x \ge 0$ et $y=-x$ pour $x \le 0$. Aucune droite unique n'est tangente à la courbe en $O$ : celle-ci n'est pas lisse. Un tel point, où la courbe forme une cassure, s'appelle un point anguleux.

> **Conclusion.** Le point $O$ est un point anguleux : la réponse est « point anguleux ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=1^2=1$. La fonction carré est dérivable sur $\mathbb{R}$ avec $f'(x)=2x$, donc $f'(1)=2\times 1=2$. Le coefficient directeur de la tangente est $m=f'(1)=2$.

**Étape 2 — Appliquer la formule de la tangente.**
$$y=f'(1)(x-1)+f(1)=2(x-1)+1=2x-2+1=2x-1.$$

**Étape 3 — Vérifier.**
La droite d'équation $y=2x-1$ passe par $A(1\,;\,1)$ car $2\times 1-1=1$, et son coefficient directeur vaut $2=f'(1)$.

> **Conclusion.** L'équation de la tangente est $y=\boxed{2x-1}$.`,
    r`**Étape 1 — Lire le coefficient directeur de chaque demi-droite.**
Pour $x \ge 0$, $f(x)=2x$ : la demi-droite a pour coefficient directeur $2$, donc $f'_d(0)=2$. Pour $x \le 0$, $f(x)=-2x$ : la demi-droite a pour coefficient directeur $-2$, donc $f'_g(0)=-2$.

**Étape 2 — Multiplier les deux coefficients directeurs.**
$$2\times(-2)=-4.$$

**Étape 3 — Interpréter.**
Les deux demi-tangentes en $O$ ont pour équations $y=2x$ à droite et $y=-2x$ à gauche. Leur produit vaut $-4\neq -1$ : elles ne sont pas perpendiculaires, contrairement à celles de la fonction $x \mapsto \lvert x \rvert$, dont les coefficients directeurs $1$ et $-1$ ont pour produit $-1$.

> **Conclusion.** Le produit demandé vaut $\boxed{-4}$.`,
    r`**Étape 1 — Étudier la continuité et les dérivées à gauche et à droite.**
Pour tout réel $h$, $\lvert h \rvert$ tend vers $0=f(0)$ quand $h$ tend vers $0$ : $f$ est continue en $0$, donc A est vraie.
Pour $h>0$ : $\dfrac{f(h)-f(0)}{h}=\dfrac{h}{h}=1$, donc $f'_d(0)=1$. Pour $h<0$ : $\dfrac{f(h)-f(0)}{h}=\dfrac{-h}{h}=-1$, donc $f'_g(0)=-1$. La proposition C est vraie.

**Étape 2 — Conclure sur la dérivabilité et la tangente.**
Comme $f'_g(0)=-1 \neq 1=f'_d(0)$, $f$ n'est pas dérivable en $0$ : B est fausse. La courbe présente un point anguleux en $O$, avec deux demi-tangentes distinctes $y=x$ et $y=-x$. Aucune droite unique n'est tangente à la courbe en $O$ ; en particulier, la droite d'équation $y=0$ n'est ni l'une ni l'autre de ces demi-tangentes, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue en $0$. » et la proposition C : « $f'_g(0)=-1$ et $f'_d(0)=1$. ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=2^2-4\times 2+3=4-8+3=-1$. La fonction $f$ est dérivable sur $\mathbb{R}$ avec $f'(x)=2x-4$, donc $f'(2)=2\times 2-4=0$.

**Étape 2 — Appliquer la formule de la tangente.**
$$y=f'(2)(x-2)+f(2)=0\times(x-2)+(-1)=-1.$$

**Étape 3 — Interpréter.**
Le coefficient directeur est nul : la tangente en $A(2\,;\,-1)$ est horizontale. Elle a pour équation $y=-1$, ce qui correspond à $m=0$ et $p=-1$.

> **Conclusion.** L'équation de la tangente est $y=\boxed{-1}$.`,
    r`**Étape 1 — Rappeler le sens de l'implication connue.**
Si $f$ est dérivable en $a$, alors $f$ est continue en $a$ : la dérivabilité entraîne la continuité. L'affirmation proposée énonce la réciproque, « la continuité entraîne la dérivabilité ».

**Étape 2 — Chercher un contre-exemple.**
La fonction valeur absolue $f(x)=\lvert x \rvert$ est continue en $0$ car $\lvert h \rvert$ tend vers $0=f(0)$. Pourtant $f'_g(0)=-1$ et $f'_d(0)=1$ : ces deux nombres finis sont différents, donc $f$ n'est pas dérivable en $0$.

**Étape 3 — Conclure.**
La réciproque est fausse : la fonction valeur absolue en $0$ est un contre-exemple.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Étudier la limite du taux de variation.**
Quand $h$ tend vers $0$ par valeurs strictement positives, $\sqrt{h}$ tend vers $0$ par valeurs positives, donc $\dfrac{1}{\sqrt{h}}$ tend vers $+\infty$. Le taux de variation n'a pas de limite finie : $f$ n'est pas dérivable en $0$.

**Étape 2 — Interpréter graphiquement.**
Le coefficient directeur de la droite $(OM)$ devient arbitrairement grand : quand $h$ tend vers $0$, la droite $(OM)$ pivote autour de $O$ et se rapproche de la droite verticale $x=0$. La courbe admet donc en $O$ une demi-tangente verticale, sans que $f$ soit dérivable en $0$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse puisque le quotient ne tend pas vers un réel fini. B est fausse car $\sqrt{h}$ tend vers $0=f(0)$, donc $f$ est continue en $0$. D est fausse car un nombre dérivé est un réel fini, jamais $+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$, mais sa courbe admet une demi-tangente verticale en $O$. ».`,
    r`**Étape 1 — Écrire l'équation vérifiée par $h$.**
On cherche $h>0$ tel que $\dfrac{1}{\sqrt{h}}=25$, c'est-à-dire $\sqrt{h}=\dfrac{1}{25}$.

**Étape 2 — Isoler $h$.**
En élevant au carré les deux membres, qui sont positifs :
$$h=\left(\frac{1}{25}\right)^2=\frac{1}{625}=0{,}0016.$$

**Étape 3 — Vérifier.**
Pour $h=0{,}0016$, on a $\sqrt{h}=0{,}04$ et $\dfrac{1}{0{,}04}=25$. On retrouve bien le taux de variation demandé. On remarque que $h$ est très petit : le taux de variation devient grand quand $h$ s'approche de $0$, ce qui est cohérent avec la demi-tangente verticale de la courbe de la racine carrée en $O$.

> **Conclusion.** La valeur cherchée est $h=\boxed{0{,}0016}$.`,
    r`**Étape 1 — Lire les coefficients directeurs.**
Une droite d'équation $y=mx+p$ a pour coefficient directeur $m$. La demi-tangente à gauche, $y=2x+5$, a pour coefficient directeur $2$, donc $f'_g(-1)=2$. La demi-tangente à droite, $y=-x+2$, a pour coefficient directeur $-1$, donc $f'_d(-1)=-1$. La proposition A est vraie.

**Étape 2 — Écarter B et C.**
Comme $f'_g(-1)=2 \neq -1=f'_d(-1)$, la fonction $f$ n'admet pas de nombre dérivé en $-1$ : elle n'est pas dérivable en $-1$. Les propositions B et C sont donc fausses.

**Étape 3 — Tester la perpendicularité et vérifier la cohérence.**
Le produit des coefficients directeurs vaut $2\times(-1)=-2\neq -1$ : les demi-tangentes ne sont pas perpendiculaires, D est fausse. Enfin, $2\times(-1)+5=3$ et $-(-1)+2=3$ : les deux demi-droites passent bien par $A(-1\,;\,3)$.

> **Conclusion.** La bonne réponse est la proposition A : « $f'_g(-1)=2$ et $f'_d(-1)=-1$. ».`,
    r`**Étape 1 — Dériver à gauche de $1$.**
Pour $x<1$ assez proche de $1$, $f(x)=1-x^2$. Cette expression est dérivable et sa dérivée vaut $-2x$. En $1$, on obtient $f'_g(1)=-2\times 1=-2$.

**Étape 2 — Dériver à droite de $1$.**
Pour $x>1$ assez proche de $1$, $f(x)=x^2-1$, de dérivée $2x$. En $1$, on obtient $f'_d(1)=2\times 1=2$.

**Étape 3 — Interpréter et calculer le produit.**
Comme $f'_g(1)=-2 \neq 2=f'_d(1)$, la fonction $f$ n'est pas dérivable en $1$ et sa courbe présente un point anguleux en $(1\,;\,0)$. Le produit demandé vaut
$$f'_g(1)\times f'_d(1)=(-2)\times 2=-4.$$
Ce produit étant différent de $-1$, les deux demi-tangentes ne sont pas perpendiculaires.

> **Conclusion.** Le produit demandé vaut $\boxed{-4}$.`,
    r`**Étape 1 — Analyser l'implication de la proposition A.**
Le cours affirme que si $f$ est dérivable en $a$, alors $f$ est continue en $a$ : la dérivabilité entraîne la continuité. La proposition A est vraie.

**Étape 2 — Réfuter B par un contre-exemple.**
La réciproque est fausse. La fonction valeur absolue est continue en $0$ car $\lvert h \rvert$ tend vers $0$, mais $f'_g(0)=-1 \neq 1=f'_d(0)$ : elle n'est pas dérivable en $0$. La proposition B est fausse.

**Étape 3 — Vérifier C et D.**
Pour $f(x)=\sqrt{x}$ et $h>0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{\sqrt{h}}{h}=\dfrac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives. Il n'y a pas de limite finie, donc $f$ n'est pas dérivable en $0$ : C est vraie. En $O$, la courbe de la valeur absolue présente un point anguleux avec deux demi-tangentes distinctes $y=x$ et $y=-x$ : aucune droite unique n'est tangente, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. » et la proposition C : « La fonction racine carrée n'est pas dérivable en $0$ car le taux de variation en $0$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Traduire la perpendicularité.**
Deux droites de coefficients directeurs $m_1$ et $m_2$ non nuls sont perpendiculaires si et seulement si $m_1 m_2=-1$. Ici les coefficients directeurs sont $a+1$ et $a-1$.

**Étape 2 — Résoudre l'équation.**
$$(a+1)(a-1)=-1 \iff a^2-1=-1 \iff a^2=0 \iff a=0.$$

**Étape 3 — Vérifier et éliminer les autres valeurs.**
Pour $a=0$, $f(x)=\lvert x \rvert$ et les coefficients directeurs valent $1$ et $-1$, dont le produit vaut bien $-1$ : les demi-tangentes $y=x$ et $y=-x$ sont perpendiculaires. Pour $a=1$, les coefficients sont $2$ et $0$ (produit $0$). Pour $a=-1$, ils valent $0$ et $-2$ (produit $0$). Pour $a=\dfrac{1}{2}$, ils valent $\dfrac{3}{2}$ et $-\dfrac{1}{2}$ (produit $-\dfrac{3}{4}$). Aucune de ces trois valeurs ne convient.

> **Conclusion.** La bonne réponse est la proposition D : « $a=0$ ».`,
    r`**Étape 1 — Calculer la dérivée à gauche en $2$.**
Pour $x \le 2$, $f(x)=x^2$, donc $f'(x)=2x$ et $f'_g(2)=2\times 2=4$. De plus $f(2)=2^2=4$.

**Étape 2 — Calculer la dérivée à droite en $2$.**
Pour $h>0$, $f(2+h)=a(2+h)+b$, donc
$$\frac{f(2+h)-f(2)}{h}=\frac{2a+b-4}{h}+a.$$
Pour que cette quantité ait une limite finie quand $h$ tend vers $0$ par valeurs positives, il faut déjà $2a+b-4=0$ (continuité en $2$), et la limite vaut alors $a$. Ainsi, lorsque $2a+b=4$, on a $f'_d(2)=a$.

**Étape 3 — Imposer la dérivabilité en $2$.**
La fonction $f$ est dérivable en $2$ si et seulement si $f'_g(2)=f'_d(2)$, soit $a=4$. Alors $2\times 4+b=4$, d'où $b=-4$.

**Étape 4 — Écrire la demi-tangente à droite.**
Elle passe par $A(2\,;\,4)$ avec le coefficient directeur $f'_d(2)=4$ :
$$y=4(x-2)+4=4x-8+4=4x-4.$$

> **Conclusion.** La demi-tangente à droite a pour équation $y=\boxed{4x-4}$.`,
    r`**Étape 1 — Écrire le taux de variation en $0$.**
Pour $h \neq 0$, on a $f(0)=0$ donc
$$\frac{f(h)-f(0)}{h}=\frac{\sqrt{h^2+1}-1}{h^2}.$$

**Étape 2 — Multiplier par la quantité conjuguée.**
Pour $h \neq 0$, on a $h^2+1>0$ et
$$\frac{\sqrt{h^2+1}-1}{h^2}=\frac{\left(\sqrt{h^2+1}-1\right)\left(\sqrt{h^2+1}+1\right)}{h^2\left(\sqrt{h^2+1}+1\right)}=\frac{h^2+1-1}{h^2\left(\sqrt{h^2+1}+1\right)}=\frac{1}{\sqrt{h^2+1}+1}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$ (à droite comme à gauche), $h^2+1$ tend vers $1$, donc $\sqrt{h^2+1}+1$ tend vers $2$ et le quotient tend vers $\dfrac{1}{2}$. La limite est finie et ne dépend pas du signe de $h$ : $f$ est dérivable en $0$ et $f'(0)=\dfrac{1}{2}$.

> **Conclusion.** On a $f'(0)=\boxed{\dfrac{1}{2}}$, soit $0{,}5$.`,
    r`**Étape 1 — Calculer le taux de variation à droite en $0$.**
On a $f_m(0)=0$. Pour $h>0$, $\lvert h \rvert=h$, donc
$$\frac{f_m(h)-f_m(0)}{h}=\frac{h(h+m)}{h}=h+m.$$
Quand $h$ tend vers $0$ par valeurs positives, ce quotient tend vers $m$ : ainsi $(f_m)'_d(0)=m$.

**Étape 2 — Calculer le taux de variation à gauche en $0$.**
Pour $h<0$, $\lvert h \rvert=-h$, donc
$$\frac{f_m(h)-f_m(0)}{h}=\frac{-h(h+m)}{h}=-(h+m).$$
Quand $h$ tend vers $0$ par valeurs négatives, ce quotient tend vers $-m$ : ainsi $(f_m)'_g(0)=-m$.

**Étape 3 — Imposer l'égalité des dérivées à gauche et à droite.**
Les deux limites sont finies pour tout réel $m$. La fonction $f_m$ est dérivable en $0$ si et seulement si $(f_m)'_g(0)=(f_m)'_d(0)$, c'est-à-dire $-m=m$, soit $2m=0$, donc $m=0$.

**Étape 4 — Vérifier et éliminer les autres valeurs.**
Pour $m=0$, $f_0(x)=\lvert x \rvert x$ (soit $x^2$ pour $x \ge 0$ et $-x^2$ pour $x \le 0$) et $f_0'(0)=0$. Pour $m=1$, on a $(f_m)'_g(0)=-1$ et $(f_m)'_d(0)=1$ : point anguleux, pas de dérivée. Pour $m=-1$, on a $(f_m)'_g(0)=1$ et $(f_m)'_d(0)=-1$ : même conclusion. La proposition D est donc fausse puisque $m=0$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m=0$ ».`,
    r`**Étape 1 — Tester la proposition A.**
Pour $f(x)=\lvert x \rvert$ : si $h>0$, $\dfrac{f(h)-f(0)}{h}=1$ ; si $h<0$, ce quotient vaut $-1$. Les limites à droite et à gauche sont différentes : $f$ n'est pas dérivable en $0$.

**Étape 2 — Tester les propositions B et C.**
Pour $f(x)=x\lvert x \rvert$ : si $h>0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{h^2}{h}=h$, qui tend vers $0$ ; si $h<0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{-h^2}{h}=-h$, qui tend vers $0$. Donc $f$ est dérivable en $0$ avec $f'(0)=0$ : B convient.
Pour $f(x)=\lvert x \rvert^3$ : si $h>0$, $\dfrac{\lvert h \rvert^3}{h}=h^2$, qui tend vers $0$ ; si $h<0$, $\dfrac{\lvert h \rvert^3}{h}=\dfrac{-h^3}{h}=-h^2$, qui tend vers $0$. Donc $f$ est dérivable en $0$ avec $f'(0)=0$ : C convient.

**Étape 3 — Tester la proposition D.**
Pour $f(x)=\sqrt{\lvert x \rvert}$ et $h>0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{\sqrt{h}}{h}=\dfrac{1}{\sqrt{h}}$, qui tend vers $+\infty$ : il n'y a pas de limite finie, donc $f$ n'est pas dérivable en $0$ (sa courbe admet une demi-tangente verticale à droite).

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \mapsto x\lvert x \rvert$ » et la proposition C : « $x \mapsto \lvert x \rvert^3$ ».`,
    r`**Question 1 — Exprimer $f$ sans valeur absolue.**

**Étape 1 — Étudier le signe de $x-1$.**
Si $x \le 1$, alors $x-1 \le 0$, donc $\lvert x-1 \rvert=1-x$ et $f(x)=1-x+x^2=x^2-x+1$.
Si $x \ge 1$, alors $x-1 \ge 0$, donc $\lvert x-1 \rvert=x-1$ et $f(x)=x-1+x^2=x^2+x-1$.

**Question 2 — Continuité et dérivées à gauche et à droite en $1$.**

**Étape 2 — Montrer la continuité en $1$.**
On a $f(1)=\lvert 0 \rvert+1^2=1$. À gauche, $x^2-x+1$ tend vers $1$ ; à droite, $x^2+x-1$ tend vers $1$. Donc $f$ est continue en $1$.

**Étape 3 — Calculer $f'_g(1)$ et $f'_d(1)$.**
Pour $x \le 1$, $f(x)=x^2-x+1$ et $f'(x)=2x-1$, donc $f'_g(1)=2\times 1-1=1$.
Pour $x \ge 1$, $f(x)=x^2+x-1$ et $f'(x)=2x+1$, donc $f'_d(1)=2\times 1+1=3$.
Comme $f'_g(1)=1 \neq 3=f'_d(1)$, la fonction $f$ n'est pas dérivable en $1$.

**Question 3 — Point anguleux et demi-tangentes en $A(1\,;\,1)$.**

**Étape 4 — Interpréter et écrire les demi-tangentes.**
Les dérivées à gauche et à droite en $1$ sont finies mais différentes : $\mathcal{C}$ présente un point anguleux en $A(1\,;\,1)$, avec deux demi-tangentes distinctes.
À gauche : $y=f'_g(1)(x-1)+f(1)=1\times(x-1)+1=x$.
À droite : $y=f'_d(1)(x-1)+f(1)=3(x-1)+1=3x-3+1=3x-2$.

**Question 4 — Équation réduite de la demi-tangente à droite.**

**Étape 5 — Conclure et vérifier.**
La demi-tangente à droite a pour équation $y=3x-2$. Elle passe par $A(1\,;\,1)$ car $3\times 1-2=1$, et son coefficient directeur $3$ est bien $f'_d(1)$.

> **Conclusion.** La demi-tangente à droite en $A$ a pour équation $y=\boxed{3x-2}$.`,
    r`**Question 1 — Exprimer $f$ sans valeur absolue.**

**Étape 1 — Étudier le signe de $x$.**
Si $x \ge 0$, alors $\lvert x \rvert=x$ et $f(x)=x^2+x$.
Si $x \le 0$, alors $\lvert x \rvert=-x$ et $f(x)=x^2-x$.

**Question 2 — Dérivées à gauche et à droite en $0$.**

**Étape 2 — Calculer $f'_d(0)$ et $f'_g(0)$.**
Pour $x \ge 0$, $f(x)=x^2+x$ et $f'(x)=2x+1$, donc $f'_d(0)=1$.
Pour $x \le 0$, $f(x)=x^2-x$ et $f'(x)=2x-1$, donc $f'_g(0)=-1$.
On peut aussi vérifier avec les taux de variation : pour $h>0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{h+h^2}{h}=1+h$, qui tend vers $1$ ; pour $h<0$, $\dfrac{f(h)-f(0)}{h}=\dfrac{-h+h^2}{h}=-1+h$, qui tend vers $-1$.
Les dérivées à gauche et à droite sont finies mais différentes : $\mathcal{C}$ présente un point anguleux en $O(0\,;\,0)$ et $f$ n'est pas dérivable en $0$.

**Question 3 — Demi-tangentes en $O$.**

**Étape 3 — Écrire et comparer les deux demi-tangentes.**
À droite : $y=f'_d(0)(x-0)+f(0)=1\times x+0=x$.
À gauche : $y=f'_g(0)(x-0)+f(0)=-1\times x+0=-x$.
Le produit de leurs coefficients directeurs vaut $1\times(-1)=-1$ : les deux demi-tangentes sont perpendiculaires et forment un angle droit en $O$.

**Question 4 — Existence d'une tangente en $O$.**

**Étape 4 — Conclure.**
Les deux demi-tangentes sont distinctes, l'une de coefficient directeur $1$ et l'autre de coefficient directeur $-1$ : aucune droite passant par $O$ ne peut être la position limite de $(OM)$ quand $h$ tend vers $0$. La courbe $\mathcal{C}$ n'admet pas de tangente en $O$.

> **Conclusion.** La courbe $\mathcal{C}$ n'admet pas de tangente en $O$ : la réponse est « non ».`,
  ],
  "1re-derivation-derivabilite-s3": [
    r`**Étape 1 — Calculer $f(3)$ et $f(3+h)$.**
On a $f(3) = \lvert 3 - 3 \rvert = 0$, puis, pour tout réel $h$,
$$f(3+h) = \lvert (3+h) - 3 \rvert = \lvert h \rvert.$$

**Étape 2 — Former et simplifier le quotient.**
Pour $h \neq 0$,
$$\frac{f(3+h) - f(3)}{h} = \frac{\lvert h \rvert - 0}{h} = \frac{\lvert h \rvert}{h}.$$
Si $h > 0$, alors $\lvert h \rvert = h$ et le quotient vaut $1$. Si $h < 0$, alors $\lvert h \rvert = -h$ et le quotient vaut $-1$.

**Étape 3 — Conclure et éliminer les autres propositions.**
La limite à droite vaut $f'_d(3) = 1$, ce qui correspond à la proposition B. La limite à gauche vaut $f'_g(3) = -1$ (proposition A) : les deux limites sont différentes, donc $f$ n'est pas dérivable en $3$ et sa courbe présente un point anguleux en $(3\,;\,0)$. La valeur $0$ (proposition C) est $f(3)$, pas un nombre dérivé ; $3$ (proposition D) est l'abscisse du point.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f(3+h)$.**
On a $f(3) = \lvert 2 \times 3 - 6 \rvert = 0$. Pour tout réel $h$,
$$f(3+h) = \lvert 2(3+h) - 6 \rvert = \lvert 6 + 2h - 6 \rvert = \lvert 2h \rvert = 2\lvert h \rvert.$$

**Étape 2 — Simplifier le quotient pour $h < 0$.**
Pour $h \neq 0$,
$$\frac{f(3+h) - f(3)}{h} = \frac{2\lvert h \rvert}{h}.$$
On cherche la limite à gauche, donc on prend $h < 0$ : dans ce cas $\lvert h \rvert = -h$, et le quotient vaut
$$\frac{2(-h)}{h} = -2.$$
Le quotient est donc constamment égal à $-2$ pour $h < 0$, et sa limite quand $h$ tend vers $0$ par valeurs négatives est $-2$.

**Étape 3 — Vérifier.**
Pour $h > 0$, on obtient $\frac{2h}{h} = 2$, donc $f'_d(3) = 2$. Les nombres dérivés à gauche et à droite diffèrent : $f$ n'est pas dérivable en $3$, mais le nombre dérivé à gauche demandé est bien $-2$.

> **Conclusion.** Le nombre dérivé à gauche est $f'_g(3) = \boxed{-2}$.`,
    r`**Étape 1 — Calculer $f(0)$ et le quotient.**
Ici $f(0) = \lvert 0 \rvert = 0$. Pour $h \neq 0$,
$$\frac{f(0+h) - f(0)}{h} = \frac{\lvert h \rvert}{h}.$$

**Étape 2 — Étudier les deux côtés.**
Si $h > 0$, alors $\lvert h \rvert = h$ et le quotient vaut $1$, donc la limite à droite est $f'_d(0) = 1$. Si $h < 0$, alors $\lvert h \rvert = -h$ et le quotient vaut $-1$, donc la limite à gauche est $f'_g(0) = -1$.

**Étape 3 — Conclure.**
Les deux limites existent et sont finies, mais elles sont différentes ($1 \neq -1$). La fonction $f$ n'est donc pas dérivable en $0$ : sa courbe présente un point anguleux à l'origine. Attention, $f$ reste continue en $0$ : non dérivable ne signifie pas non continue.

> **Conclusion.** La fonction $f$ n'est pas dérivable en $0$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer $f(0)$ et $f(h)$.**
On a $f(0) = 0 \times \lvert 0 + 1 \rvert = 0$. Pour tout réel $h$,
$$f(h) = h\lvert h + 1 \rvert.$$

**Étape 2 — Simplifier le quotient.**
Pour $h \neq 0$,
$$\frac{f(h) - f(0)}{h} = \frac{h\lvert h + 1 \rvert}{h} = \lvert h + 1 \rvert.$$
Le facteur $h$ se simplifie : la valeur absolue ne porte pas sur $h$, mais sur $h + 1$.

**Étape 3 — Calculer la limite.**
Quand $h$ tend vers $0$, $h + 1$ tend vers $1 > 0$. Pour $h$ assez proche de $0$ (par exemple $\lvert h \rvert < 1$), on a $h + 1 > 0$, donc $\lvert h + 1 \rvert = h + 1$. Ainsi le quotient tend vers $1$ quand $h$ tend vers $0$, que $h$ soit positif ou négatif.

**Étape 4 — Conclure.**
Les limites à droite et à gauche sont finies et égales à $1$ : $f$ est dérivable en $0$ et $f'(0) = 1$.

> **Conclusion.** $f'(0) = \boxed{1}$.`,
    r`**Étape 1 — Calculer $f(2)$ et simplifier l'expression dans la valeur absolue.**
On a $f(2) = \lvert 2^2 - 4 \rvert = 0$. Pour tout réel $h$,
$$(2+h)^2 - 4 = 4 + 4h + h^2 - 4 = h(4+h).$$
Pour $\lvert h \rvert < 4$, on a $4 + h > 0$, donc $\lvert (2+h)^2 - 4 \rvert = \lvert h \rvert(4+h)$.

**Étape 2 — Former le quotient et calculer les limites.**
Pour $h \neq 0$ (avec $\lvert h \rvert < 4$),
$$\frac{f(2+h) - f(2)}{h} = \frac{\lvert h \rvert(4+h)}{h}.$$
Si $h > 0$, le quotient vaut $4 + h$ et tend vers $4$ : $f'_d(2) = 4$. Si $h < 0$, il vaut $-(4+h)$ et tend vers $-4$ : $f'_g(2) = -4$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Les limites à droite et à gauche sont finies mais différentes : $f$ n'est pas dérivable en $2$ et sa courbe présente un point anguleux en $(2\,;\,0)$, ce qui correspond à la proposition C. A confond nombre dérivé et valeur de $f$ (ou oublie le côté gauche) ; B ne regarde que la limite à droite ; D est faux car $f$ est continue en $2$ (sa limite en $2$ vaut $f(2) = 0$).

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $2$ : sa courbe présente un point anguleux en $(2\,;\,0)$. ».`,
    r`**Étape 1 — Calculer $f(0)$ et déterminer le signe de l'expression.**
On a $f(0) = \lvert 0^2 - 2 \times 0 - 3 \rvert = \lvert -3 \rvert = 3$. Pour $h$ assez proche de $0$ (par exemple $\lvert h \rvert < 1$), on a
$$h^2 - 2h - 3 = (h - 3)(h + 1) < 0,$$
car $h - 3 < 0$ et $h + 1 > 0$. Donc $\lvert h^2 - 2h - 3 \rvert = -(h^2 - 2h - 3) = -h^2 + 2h + 3$.

**Étape 2 — Former le quotient.**
Pour $h \neq 0$ et $\lvert h \rvert < 1$,
$$f(h) - f(0) = (-h^2 + 2h + 3) - 3 = 2h - h^2,$$
d'où
$$\frac{f(h) - f(0)}{h} = \frac{2h - h^2}{h} = 2 - h.$$

**Étape 3 — Calculer la limite.**
Quand $h$ tend vers $0$, $2 - h$ tend vers $2$, que $h$ soit positif ou négatif. Les deux limites sont finies et égales à $2$.

> **Conclusion.** La fonction $f$ est dérivable en $0$ et $f'(0) = \boxed{2}$.`,
    r`**Étape 1 — Calculer $f(1)$ et simplifier l'expression dans la valeur absolue.**
On a $f(1) = \lvert 1 - 3 + 2 \rvert = 0$. Pour tout réel $h$,
$$(1+h)^2 - 3(1+h) + 2 = 1 + 2h + h^2 - 3 - 3h + 2 = h^2 - h = h(h - 1).$$
Pour $0 < \lvert h \rvert < 1$, on a $h - 1 < 0$, donc $\lvert h(h-1) \rvert = \lvert h \rvert(1 - h)$.

**Étape 2 — Calculer le nombre dérivé à droite.**
Pour $h > 0$ (et $h$ assez petit),
$$\frac{f(1+h) - f(1)}{h} = \frac{\lvert h \rvert(1-h)}{h} = \frac{h(1-h)}{h} = 1 - h.$$
Quand $h$ tend vers $0$ par valeurs positives, ce quotient tend vers $1$. Donc $f'_d(1) = 1$.

**Étape 3 — Écrire l'équation de la demi-tangente.**
La demi-tangente à droite passe par le point $(1\,;\,f(1)) = (1\,;\,0)$ et a pour coefficient directeur $f'_d(1) = 1$. Son équation réduite est
$$y = 1 \times (x - 1) + 0 = x - 1.$$
Remarque : à gauche, le quotient vaut $-(1-h)$ et tend vers $-1$, donc $f$ n'est pas dérivable en $1$ et la demi-tangente à gauche a pour équation $y = -x + 1$.

> **Conclusion.** L'équation réduite de la demi-tangente à droite est $y = \boxed{x-1}$.`,
    r`**Étape 1 — Étudier la continuité en $2$.**
On a $f(2) = \lvert 2 - 2 \rvert = 0$ et, pour tout réel $h$, $f(2+h) = \lvert h \rvert$. Or $\lvert h \rvert$ tend vers $0$ quand $h$ tend vers $0$. Donc $\lim_{x \to 2} f(x) = 0 = f(2)$ : la fonction $f$ est continue en $2$.

**Étape 2 — Étudier la dérivabilité en $2$.**
Pour $h \neq 0$,
$$\frac{f(2+h) - f(2)}{h} = \frac{\lvert h \rvert - 0}{h} = \frac{\lvert h \rvert}{h}.$$
Si $h > 0$, ce quotient vaut $1$ ; si $h < 0$, il vaut $-1$. Les limites à droite et à gauche valent donc $1$ et $-1$ : elles sont différentes, donc $f$ n'est pas dérivable en $2$ (point anguleux en $(2\,;\,0)$).

**Étape 3 — Conclure sur l'affirmation.**
L'affirmation est vraie : $f$ est bien continue en $2$ tout en étant non dérivable en $2$. C'est le contre-exemple classique au raisonnement faux « non dérivable donc non continue ».

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f(1)$ et simplifier $f(1+h)$.**
On a $f(1) = \lvert 1 + 1 \rvert + \lvert 1 - 1 \rvert = 2 + 0 = 2$. Pour $\lvert h \rvert < 1$, on a $2 + h > 0$ et donc
$$f(1+h) = \lvert 2+h \rvert + \lvert h \rvert = 2 + h + \lvert h \rvert.$$

**Étape 2 — Former le quotient et calculer les limites.**
Pour $h \neq 0$ (et $\lvert h \rvert < 1$),
$$\frac{f(1+h) - f(1)}{h} = \frac{2 + h + \lvert h \rvert - 2}{h} = \frac{h + \lvert h \rvert}{h} = 1 + \frac{\lvert h \rvert}{h}.$$
Si $h > 0$, le quotient vaut $2$ et tend vers $2$ : $f'_d(1) = 2$. Si $h < 0$, il vaut $0$ : $f'_g(1) = 0$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Les limites à droite et à gauche sont finies et différentes ($2 \neq 0$) : $f$ n'est pas dérivable en $1$ et sa courbe présente un point anguleux en $(1\,;\,2)$, proposition A. B oublie le côté gauche ; C confond avec $f'(0) = 0$ (sur $]-1\,;\,1[$, $f$ est constante égale à $2$) ; D est faux car les limites sont finies, pas infinies.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ n'est pas dérivable en $1$ : sa courbe présente un point anguleux en $(1\,;\,2)$. ».`,
    r`**Étape 1 — Tester $f_1$ en $0$.**
$f_1(0) = 0$ et, pour $h \neq 0$,
$$\frac{f_1(h) - f_1(0)}{h} = \frac{h\lvert h - 2 \rvert}{h} = \lvert h - 2 \rvert.$$
Pour $\lvert h \rvert < 2$, $\lvert h - 2 \rvert = 2 - h$, qui tend vers $2$ quand $h$ tend vers $0$. Les deux limites sont égales à $2$ : $f_1$ est dérivable en $0$ (avec $f_1'(0) = 2$). A est vraie.

**Étape 2 — Tester $f_2$ en $0$.**
$f_2(0) = 0$ et, pour $h \neq 0$,
$$\frac{f_2(h) - f_2(0)}{h} = \frac{\lvert h \rvert + h}{h} = \frac{\lvert h \rvert}{h} + 1.$$
Cette quantité tend vers $2$ si $h > 0$ et vers $0$ si $h < 0$ : les limites diffèrent, $f_2$ n'est pas dérivable en $0$. B est fausse.

**Étape 3 — Tester $f_3$ et $f_4$ en $0$.**
Pour $f_3$ : $f_3(0) = 0$ et, pour $h \neq 0$, $\frac{f_3(h) - f_3(0)}{h} = \frac{h^2\lvert h \rvert}{h} = h\lvert h \rvert$, qui tend vers $0$ des deux côtés : $f_3$ est dérivable en $0$ avec $f_3'(0) = 0$. C est vraie.
Pour $f_4$ : $f_4(0) = 1$ et, pour $\lvert h \rvert < 1$, $h^2 - 1 < 0$, donc $f_4(h) = 1 - h^2$. Ainsi $\frac{f_4(h) - f_4(0)}{h} = \frac{-h^2}{h} = -h$, qui tend vers $0$ des deux côtés : $f_4$ est dérivable en $0$ avec $f_4'(0) = 0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f_1(x) = x\lvert x - 2 \rvert$ », la proposition C : « $f_3(x) = x^2\lvert x \rvert$ » et la proposition D : « $f_4(x) = \lvert x^2 - 1 \rvert$ ».`,
    r`**Étape 1 — Repérer les points où l'expression s'annule.**
On factorise $x^2 - x = x(x - 1)$. Les seuls points où le polynôme $x^2 - x$ s'annule sont $0$ et $1$. Pour tout réel $a$ distinct de $0$ et de $1$, on a $a^2 - a \neq 0$ et, par continuité, $x^2 - x$ garde un signe constant au voisinage de $a$. Sur cet intervalle, $f(x)$ est donc soit $x^2 - x$, soit $-x^2 + x$ : c'est un polynôme, dérivable en $a$. Les seuls candidats sont donc $0$ et $1$.

**Étape 2 — Étudier $f$ en $0$.**
$f(0) = 0$ et, pour $0 < \lvert h \rvert < 1$, $f(h) = \lvert h(h-1) \rvert = \lvert h \rvert(1-h)$ car $h - 1 < 0$. Donc
$$\frac{f(h) - f(0)}{h} = \frac{\lvert h \rvert(1-h)}{h}.$$
Si $h > 0$, ce quotient vaut $1 - h$ et tend vers $1$ ; si $h < 0$, il vaut $-(1-h)$ et tend vers $-1$. Les limites à droite et à gauche sont différentes : $f$ n'est pas dérivable en $0$.

**Étape 3 — Étudier $f$ en $1$.**
$f(1) = 0$ et, pour $0 < \lvert h \rvert < 1$, $f(1+h) = \lvert (1+h)h \rvert = \lvert h \rvert(1+h)$ car $1 + h > 0$. Le quotient vaut $1 + h$ pour $h > 0$ (limite $1$) et $-(1+h)$ pour $h < 0$ (limite $-1$). $f$ n'est pas dérivable en $1$.

**Étape 4 — Conclure.**
La fonction $f$ n'est pas dérivable en $0$ ni en $1$, et elle est dérivable partout ailleurs : il existe exactement $2$ réels $a$ tels que $f$ ne soit pas dérivable en $a$.

> **Conclusion.** Il existe exactement $\boxed{2}$ réels $a$ tels que $f$ ne soit pas dérivable en $a$ (ce sont $0$ et $1$).`,
    r`**Étape 1 — Calculer $g_m(1)$ et $g_m(1+h)$.**
On a $g_m(1) = \lvert 1^2 - 1 \rvert + m \times 1 = m$. Pour tout réel $h$,
$$g_m(1+h) = \lvert (1+h)^2 - 1 \rvert + m(1+h) = \lvert 2h + h^2 \rvert + m + mh.$$
Or $2h + h^2 = h(2+h)$ et, pour $\lvert h \rvert < 2$, on a $2 + h > 0$, donc $\lvert h(2+h) \rvert = \lvert h \rvert(2+h)$.

**Étape 2 — Former le quotient.**
Pour $h \neq 0$ (et $\lvert h \rvert < 2$),
$$\frac{g_m(1+h) - g_m(1)}{h} = \frac{\lvert h \rvert(2+h) + mh}{h} = \frac{\lvert h \rvert(2+h)}{h} + m.$$

**Étape 3 — Comparer les limites à droite et à gauche.**
Si $h > 0$, le quotient vaut $2 + h + m$ et tend vers $2 + m$ : $g'_{m,d}(1) = 2 + m$. Si $h < 0$, il vaut $-(2+h) + m$ et tend vers $-2 + m$ : $g'_{m,g}(1) = -2 + m$.
Les deux limites seraient égales si et seulement si $2 + m = -2 + m$, c'est-à-dire $2 = -2$, ce qui est impossible. Quel que soit $m$, l'écart entre les deux limites vaut $4$ : le point anguleux imposé par $\lvert x^2 - 1 \rvert$ en $1$ ne peut pas être effacé par le terme $mx$, qui est dérivable.

**Étape 4 — Conclure.**
Aucun réel $m$ ne rend $g_m$ dérivable en $1$.

> **Conclusion.** Il n'existe aucun réel $m$ tel que $g_m$ soit dérivable en $1$ : la réponse est « non ».`,
    r`**Étape 1 — Vérifier le domaine de définition et calculer $f(3)$.**
La fonction $f$ est définie sur $]-\infty\,;\,3]$ seulement : elle n'est pas définie à droite de $3$. On a $f(3) = \sqrt{3 - 3} = 0$. Pour $h < 0$, le réel $3 + h$ appartient bien au domaine et
$$f(3+h) = \sqrt{3 - (3+h)} = \sqrt{-h}.$$

**Étape 2 — Simplifier le quotient.**
Pour $h < 0$,
$$\frac{f(3+h) - f(3)}{h} = \frac{\sqrt{-h}}{h}.$$
Posons $t = -h > 0$. Alors $h = -t$ et le quotient devient
$$\frac{\sqrt{t}}{-t} = -\frac{1}{\sqrt{t}}.$$
Le signe moins est essentiel : le numérateur est positif, mais le dénominateur $h$ est négatif.

**Étape 3 — Calculer la limite et interpréter.**
Quand $h$ tend vers $0$ par valeurs négatives, $t$ tend vers $0$ par valeurs positives, donc $\sqrt{t}$ tend vers $0$ et $-\frac{1}{\sqrt{t}}$ tend vers $-\infty$. La bonne réponse est donc la proposition D. Les propositions A, B et C sont fausses : en particulier $+\infty$ correspondrait à la limite à droite, mais $f$ n'est pas définie à droite de $3$. Géométriquement, la courbe admet en $(3\,;\,0)$ une demi-tangente verticale (dirigée vers le bas) et $f$ n'est pas dérivable en $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\infty$ ».`,
    r`**Étape 1 — Étudier $f$ en $0$.**
On a $f(0) = \lvert \lvert 0 \rvert - 1 \rvert = 1$. Pour $0 < \lvert h \rvert < 1$, on a $\lvert h \rvert - 1 < 0$, donc $f(h) = \lvert \lvert h \rvert - 1 \rvert = 1 - \lvert h \rvert$. Ainsi
$$\frac{f(h) - f(0)}{h} = \frac{-\lvert h \rvert}{h},$$
qui vaut $-1$ si $h > 0$ et $1$ si $h < 0$. Les limites diffèrent : $f$ n'est pas dérivable en $0$. Le point $0$ (proposition B) est donc à retenir.

**Étape 2 — Étudier $f$ en $1$ et en $-1$.**
En $1$ : $f(1) = 0$ et, pour $\lvert h \rvert < 1$, $1 + h > 0$, donc $f(1+h) = \lvert (1+h) - 1 \rvert = \lvert h \rvert$. Le quotient vaut $\frac{\lvert h \rvert}{h}$, de limite $1$ à droite et $-1$ à gauche : $f$ n'est pas dérivable en $1$ (proposition C à retenir).
En $-1$ : $f(-1) = 0$ et, pour $\lvert h \rvert < 1$, $-1 + h < 0$, donc $\lvert -1 + h \rvert = 1 - h$ et $f(-1+h) = \lvert (1-h) - 1 \rvert = \lvert h \rvert$. Le quotient vaut encore $\frac{\lvert h \rvert}{h}$ : $f$ n'est pas dérivable en $-1$ (proposition A à retenir).

**Étape 3 — Étudier $f$ en $2$.**
On a $f(2) = \lvert 2 - 1 \rvert = 1$. Pour $h$ assez proche de $0$, $2 + h > 0$ et $2 + h - 1 = 1 + h > 0$, donc $f(2+h) = 1 + h$. Ainsi
$$\frac{f(2+h) - f(2)}{h} = \frac{h}{h} = 1,$$
donc $f$ est dérivable en $2$ avec $f'(2) = 1$. Le point $2$ (proposition D) n'est pas à retenir.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1$ », la proposition B : « $0$ » et la proposition C : « $1$ ».`,
    r`**Étape 1 — Étudier le signe de $x^2 - 3x$ sur $]0\,;\,1[$.**
On factorise $x^2 - 3x = x(x - 3)$. Pour $x \in ]0\,;\,1[$, on a $x > 0$ et $x - 3 < 0$, donc $x^2 - 3x < 0$. Par conséquent,
$$\lvert x^2 - 3x \rvert = -(x^2 - 3x) = -x^2 + 3x.$$

**Étape 2 — Étudier le signe de $x^2 - 4$ sur $]0\,;\,1[$.**
Pour $x \in ]0\,;\,1[$, on a $0 < x^2 < 1$, donc $x^2 - 4 < 0$. Par conséquent,
$$\lvert x^2 - 4 \rvert = -(x^2 - 4) = -x^2 + 4.$$

**Étape 3 — Exprimer $f(x)$ sans valeur absolue, puis dériver.**
Pour tout $x \in ]0\,;\,1[$,
$$f(x) = (-x^2 + 3x) + (-x^2 + 4) = -2x^2 + 3x + 4.$$
Sur l'intervalle $]0\,;\,1[$, $f$ coïncide avec une fonction polynôme : elle y est dérivable et
$$f'(x) = -2 \times 2x + 3 = -4x + 3.$$

**Étape 4 — Vérifier.**
Par exemple, pour $x = \frac{1}{2}$ : $f\left(\frac{1}{2}\right) = \left\lvert \frac{1}{4} - \frac{3}{2} \right\rvert + \left\lvert \frac{1}{4} - 4 \right\rvert = \frac{5}{4} + \frac{15}{4} = 5$, et la formule donne $f'\left(\frac{1}{2}\right) = -2 + 3 = 1$. La fonction $f$ est croissante puis décroissante sur $]0\,;\,1[$, avec un maximum en $x = \frac{3}{4}$, ce qui est cohérent avec $f'(x) = -4x + 3$ qui s'annule en $\frac{3}{4}$.

> **Conclusion.** Pour $x \in ]0\,;\,1[$, on a $f'(x) = \boxed{-4x+3}$.`,
    r`**Étape 1 — Calculer $f(1)$ et $f(1+h)$.**
On a $f(1) = \frac{\lvert 1 - 1 \rvert}{1^2 + 1} = 0$. Pour tout réel $h$,
$$f(1+h) = \frac{\lvert (1+h) - 1 \rvert}{(1+h)^2 + 1} = \frac{\lvert h \rvert}{h^2 + 2h + 2}.$$

**Étape 2 — Former le quotient pour $h > 0$.**
Pour $h \neq 0$,
$$\frac{f(1+h) - f(1)}{h} = \frac{\lvert h \rvert}{h(h^2 + 2h + 2)}.$$
On cherche la limite à droite : pour $h > 0$, on a $\lvert h \rvert = h$, donc le quotient se simplifie en
$$\frac{1}{h^2 + 2h + 2}.$$

**Étape 3 — Calculer la limite.**
Quand $h$ tend vers $0$ par valeurs positives, le dénominateur $h^2 + 2h + 2$ tend vers $2$, donc le quotient tend vers $\frac{1}{2} = 0.5$. Ainsi $f'_d(1) = 0.5$.
Remarque : pour $h < 0$, $\lvert h \rvert = -h$ et le quotient vaut $-\frac{1}{h^2 + 2h + 2}$, de limite $-0.5$. Les deux limites diffèrent : $f$ n'est pas dérivable en $1$ et sa courbe présente un point anguleux en $(1\,;\,0)$.

> **Conclusion.** Le nombre dérivé à droite vaut $f'_d(1) = \boxed{0.5}$.`,
    r`**Étape 1 — Identifier les trois réels où $f$ n'est pas dérivable.**
On factorise $x^3 - 3x = x(x^2 - 3) = x(x - \sqrt{3})(x + \sqrt{3})$. Les zéros sont $-\sqrt{3}$, $0$ et $\sqrt{3}$, et en chacun d'eux l'expression change de signe : la valeur absolue crée un point anguleux. Ce sont les trois réels annoncés par l'énoncé. Notons $r = \sqrt{3}$.

**Étape 2 — Nombre dérivé à droite en $0$.**
$f(0) = 0$ et, pour $h > 0$ assez petit ($h < r$), $h^3 - 3h = h(h^2 - 3) < 0$, donc
$$f(h) = \lvert h^3 - 3h \rvert = h(3 - h^2) \qquad\text{et}\qquad \frac{f(h) - f(0)}{h} = 3 - h^2.$$
Quand $h$ tend vers $0$ par valeurs positives, ce quotient tend vers $3$ : $f'_d(0) = 3$.

**Étape 3 — Nombre dérivé à droite en $r = \sqrt{3}$.**
En utilisant $r^2 = 3$ et $r^3 = 3r$,
$$(r+h)^3 - 3(r+h) = r^3 + 3r^2h + 3rh^2 + h^3 - 3r - 3h = 6h + 3rh^2 + h^3 = h(6 + 3rh + h^2).$$
Pour $h > 0$ assez petit, le facteur $6 + 3rh + h^2$ est strictement positif, donc
$$\frac{f(r+h) - f(r)}{h} = 6 + 3rh + h^2 \xrightarrow[h \to 0^+]{} 6.$$
Ainsi $f'_d(r) = 6$.

**Étape 4 — Nombre dérivé à droite en $-r$.**
De même, avec $(-r)^2 = 3$ et $(-r)^3 = -3r$,
$$(-r+h)^3 - 3(-r+h) = -r^3 + 3r^2h - 3rh^2 + h^3 + 3r - 3h = 6h - 3rh^2 + h^3 = h(6 - 3rh + h^2).$$
Pour $h > 0$ assez petit, le facteur $6 - 3rh + h^2$ est strictement positif, donc le quotient vaut $6 - 3rh + h^2$ et tend vers $6$ : $f'_d(-r) = 6$.

**Étape 5 — Additionner.**
La somme demandée vaut
$$f'_d(-r) + f'_d(0) + f'_d(r) = 6 + 3 + 6 = 15.$$

> **Conclusion.** La somme des nombres dérivés à droite en les trois points de non-dérivabilité vaut $\boxed{15}$.`,
    r`**Étape 1 — Calculer $f(0)$ et former le quotient.**
On a $f(0) = 0 \times \sqrt{\lvert 0 \rvert} = 0$. Pour $h \neq 0$,
$$f(h) = h\sqrt{\lvert h \rvert},$$
donc
$$\frac{f(h) - f(0)}{h} = \frac{h\sqrt{\lvert h \rvert}}{h} = \sqrt{\lvert h \rvert}.$$
Le facteur $h$ du numérateur se simplifie avec le $h$ du dénominateur : la valeur absolue est neutralisée, comme dans le cas de $x\lvert x \rvert$.

**Étape 2 — Calculer les limites à droite et à gauche.**
Quand $h$ tend vers $0$ par valeurs positives, $\lvert h \rvert = h$ tend vers $0$, donc $\sqrt{\lvert h \rvert}$ tend vers $0$. Quand $h$ tend vers $0$ par valeurs négatives, $\lvert h \rvert = -h$ tend encore vers $0$, donc $\sqrt{\lvert h \rvert}$ tend vers $0$. Les deux limites existent, sont finies et égales à $0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Les limites à droite et à gauche sont égales à $0$ : $f$ est dérivable en $0$ et $f'(0) = 0$, ce qui correspond à la proposition B. A et D sont fausses : le quotient tend vers $0$, et non vers $\pm\infty$ (la racine carrée est compensée par le facteur $h$) ni vers deux limites différentes. C est fausse : le quotient vaut $\sqrt{\lvert h \rvert}$, qui tend vers $0$ et non vers $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est dérivable en $0$ et $f'(0) = 0$. ».`,
    r`**Étape 1 — Factoriser et étudier le signe de $x^2 - 4x + 3$.**
On a $x^2 - 4x + 3 = (x - 1)(x - 3)$. Ce trinôme est positif ou nul sur $]-\infty\,;\,1] \cup [3\,;\,+\infty[$ et négatif ou nul sur $[1\,;\,3]$.

**Étape 2 — Vérifier l'affirmation A en $0$.**
Au voisinage de $0$, le trinôme est strictement positif, donc $f(x) = x^2 - 4x + 3$. Pour $h$ assez petit,
$$\frac{f(h) - f(0)}{h} = \frac{(h^2 - 4h + 3) - 3}{h} = \frac{h^2 - 4h}{h} = h - 4 \xrightarrow[h \to 0]{} -4.$$
Ainsi $f$ est dérivable en $0$ avec $f'(0) = -4$ : l'affirmation A est fausse (elle donne $+4$).

**Étape 3 — Vérifier l'affirmation B en $2$.**
Comme $2 \in ]1\,;\,3[$, au voisinage de $2$ on a $x^2 - 4x + 3 < 0$, donc $f(x) = -x^2 + 4x - 3$. Cette fonction polynôme est dérivable en $2$ et $f'(2) = -2 \times 2 + 4 = 0$. L'affirmation B est vraie.

**Étape 4 — Vérifier l'affirmation C en $1$.**
$f(1) = 0$ et, pour $\lvert h \rvert < 2$,
$$f(1+h) = \lvert (1+h-1)(1+h-3) \rvert = \lvert h(h-2) \rvert = \lvert h \rvert(2-h),$$
car $h - 2 < 0$. Pour $h > 0$, le quotient vaut $\frac{h(2-h)}{h} = 2 - h$, de limite $2$ : $f'_d(1) = 2$. Pour $h < 0$, il vaut $\frac{(-h)(2-h)}{h} = -(2-h)$, de limite $-2$. Les limites diffèrent : $f$ n'est pas dérivable en $1$ et $f'_d(1) = 2$. L'affirmation C est vraie.

**Étape 5 — Vérifier l'affirmation D en $3$.**
$f(3) = 0$ et, pour $\lvert h \rvert < 2$, $f(3+h) = \lvert (3+h-1)(3+h-3) \rvert = \lvert (2+h)h \rvert = \lvert h \rvert(2+h)$. Le quotient vaut $2 + h$ pour $h > 0$ (limite $2$) et $-(2+h)$ pour $h < 0$ (limite $-2$). Les limites diffèrent : $f$ n'est pas dérivable en $3$, seule la dérivée à droite $f'_d(3) = 2$ existe. L'affirmation D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $f$ est dérivable en $2$ et $f'(2) = 0$. » et la proposition C : « $f$ n'est pas dérivable en $1$ et $f'_d(1) = 2$. ».`,
    r`**Étape 1 — Question 1 : factoriser.**
Pour tout réel $x$, $x^2 - 2x = x(x - 2)$, donc
$$f(x) = \lvert x(x-2) \rvert = \lvert x \rvert\,\lvert x - 2 \rvert.$$

**Étape 2 — Question 2 : dérivabilité en $0$.**
$f(0) = 0$ et, pour $\lvert h \rvert < 2$, $\lvert h - 2 \rvert = 2 - h$, donc
$$\frac{f(h) - f(0)}{h} = \frac{\lvert h \rvert(2-h)}{h}.$$
Pour $h > 0$, ce quotient vaut $2 - h$ et tend vers $2$ : $f'_d(0) = 2$. Pour $h < 0$, il vaut $-(2-h)$ et tend vers $-2$ : $f'_g(0) = -2$. Les limites diffèrent : $f$ n'est pas dérivable en $0$ (point anguleux en $(0\,;\,0)$).

**Étape 3 — Question 2 : dérivabilité en $2$.**
$f(2) = 0$ et, pour $\lvert h \rvert < 2$, $2 + h > 0$, donc $\lvert 2 + h \rvert = 2 + h$ et
$$\frac{f(2+h) - f(2)}{h} = \frac{(2+h)\lvert h \rvert}{h}.$$
Pour $h > 0$, le quotient vaut $2 + h$, de limite $2$ : $f'_d(2) = 2$. Pour $h < 0$, il vaut $-(2+h)$, de limite $-2$ : $f'_g(2) = -2$. Les limites diffèrent : $f$ n'est pas dérivable en $2$ (point anguleux en $(2\,;\,0)$).

**Étape 4 — Question 3 : dérivabilité en $1$ et en $3$.**
En $1$ : $f(1) = 1 \times 1 = 1$ et, pour $\lvert h \rvert < 1$, $1 + h > 0$ et $h - 1 < 0$, donc
$$f(1+h) = (1+h)(1-h) = 1 - h^2.$$
Ainsi $\frac{f(1+h) - f(1)}{h} = \frac{-h^2}{h} = -h$, qui tend vers $0$ des deux côtés : $f$ est dérivable en $1$ et $f'(1) = 0$.
En $3$ : $f(3) = 3 \times 1 = 3$ et, pour $h$ voisin de $0$, $3 + h > 0$ et $1 + h > 0$, donc $f(3+h) = (3+h)(1+h) = 3 + 4h + h^2$. Le quotient vaut $\frac{4h + h^2}{h} = 4 + h$, de limite $4$ : $f$ est dérivable en $3$ et $f'(3) = 4$.

**Étape 5 — Question 4 : calculer $S$.**
On rassemble : $S = f'(1) + f'(3) + f'_d(0) + f'_g(2) = 0 + 4 + 2 + (-2) = 4$.

> **Conclusion.** On obtient $S = \boxed{4}$.`,
  ],
  "1re-derivation-p3-s0": [
    r`**Étape 1 — Relire la définition.**
Lorsque $f$ est dérivable en tout point d'un intervalle $I$, on peut associer à chaque $x \in I$ le nombre dérivé $f'(x)$. La fonction ainsi obtenue s'appelle la fonction dérivée de $f$ et se note $f'$.

**Étape 2 — Éliminer les autres propositions.**
- B est faux : la fonction qui à $x$ associe $f(x)$ est $f$ elle-même, pas sa dérivée.
- C est faux : $f'(x)$ dépend de $x$ en général ; seule la fonction dérivée d'une fonction constante est constante.
- D est faux : le quotient $\frac{f(x+h)-f(x)}{h}$ est le taux d'accroissement, qui dépend de $h$ ; $f'(x)$ est la limite de ce quotient lorsque $h$ tend vers $0$.

> **Conclusion.** La bonne réponse est la proposition A : « la fonction qui, à tout $x$ de $I$, associe le nombre dérivé $f'(x)$. ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $-3$.**
Pour $h \neq 0$,
$$\frac{f(-3+h) - f(-3)}{h} = \frac{(-3+h)^2 - (-3)^2}{h} = \frac{9 - 6h + h^2 - 9}{h} = \frac{-6h + h^2}{h} = -6 + h.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $-6 + h$ tend vers $-6$. Donc $f'(-3) = -6$.

**Étape 3 — Vérifier avec la fonction dérivée.**
On sait que $(x^2)' = 2x$, donc $f'(x) = 2x$ pour tout $x$, et $f'(-3) = 2 \times (-3) = -6$.

> **Conclusion.** $f'(-3) = \boxed{-6}$.`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction dérivée associe à $x$ le nombre $f'(x)$. Par linéarité, $(5x^2)' = 5 \times 2x = 10x$ et $(-7x)' = -7$.

**Étape 2 — Écrire la fonction dérivée.**
Pour tout réel $x$,
$$f'(x) = 10x - 7.$$

**Étape 3 — Contrôler.**
En $x = 0$, $f'(0) = -7$. Le taux d'accroissement entre $0$ et $h$ vaut $\frac{5h^2 - 7h}{h} = 5h - 7$, qui tend bien vers $-7$ quand $h$ tend vers $0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{10x - 7}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $f$ est dérivable en tout point d'un intervalle $I$, alors pour chaque $x \in I$ le nombre dérivé $f'(x)$ existe : la fonction dérivée $f'$ est donc définie sur $I$ tout entier.

**Étape 2 — Justifier sur un exemple.**
Pour $f(x) = x^2$, dérivable sur $\mathbb{R}$, on a $f'(x) = 2x$ pour tout réel $x$ : $f'$ est bien définie sur $\mathbb{R}$.

**Étape 3 — Conclure.**
L'affirmation est vraie : le domaine de définition de $f'$ est l'ensemble des points où $f$ est dérivable, ici l'intervalle $I$ en entier.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A, B et D.**
La fonction dérivée se note $f'$ : A est vraie. En physique, on utilise aussi la notation $\frac{df}{dx}$ : B est vraie. Pour tout $a$ de $I$, $f'(a)$ est bien l'image de $a$ par la fonction $x \mapsto f'(x)$ : D est vraie.

**Étape 2 — Analyser C.**
Si $f$ est seulement dérivable sur $I$ privé d'un ensemble fini de points, alors $f'$ n'est pas définie aux points exclus. Par exemple $f(x) = \lvert x \rvert$ est dérivable sur $\mathbb{R} \setminus \{0\}$ : la fonction dérivée n'est pas définie sur $\mathbb{R}$ tout entier, mais seulement sur $\mathbb{R} \setminus \{0\}$. C est donc fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction dérivée de $f$ se note $f'$. », la proposition B : « En physique, on note aussi la dérivée de $f$ par $\frac{df}{dx}$. » et la proposition D : « Pour tout réel $a$ de $I$, $f'(a)$ est l'image de $a$ par la fonction dérivée $f'$. ».`,
    r`**Étape 1 — Comprendre « image de $3$ par $f'$ ».**
L'image de $3$ par la fonction dérivée $f'$ est le nombre $f'(3)$. Il s'obtient en remplaçant $x$ par $3$ dans l'expression de $f'(x)$.

**Étape 2 — Calculer.**
$$f'(3) = 3^2 - 4 = 9 - 4 = 5.$$

**Étape 3 — Éliminer les autres propositions.**
- A correspond à $3 - 4 = -1$ : on a oublié le carré.
- C correspond à $3^2 = 9$ : on a oublié de retrancher $4$.
- D correspond à $2 \times 3 = 6$ : c'est la valeur en $3$ de la dérivée de $x^2$, pas celle de $f'$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Calculer $f'(2)$.**
Pour tout $a$, $f'(a) = 3a^2$, donc $f'(2) = 3 \times 2^2 = 3 \times 4 = 12$.

**Étape 2 — Calculer $f'(-1)$.**
$f'(-1) = 3 \times (-1)^2 = 3 \times 1 = 3$.

**Étape 3 — Additionner et vérifier.**
$$f'(2) + f'(-1) = 12 + 3 = 15.$$
Contrôle par le taux d'accroissement en $-1$ : $\frac{(-1+h)^3 - (-1)^3}{h} = \frac{-1 + 3h - 3h^2 + h^3 + 1}{h} = 3 - 3h + h^2$, qui tend vers $3$.

> **Conclusion.** $f'(2) + f'(-1) = \boxed{15}$.`,
    r`**Étape 1 — Revenir au taux d'accroissement.**
Soit $a > 0$. Pour $h \neq 0$ assez petit pour que $a + h > 0$,
$$\frac{\frac{1}{a+h} - \frac{1}{a}}{h} = \frac{\frac{a - (a+h)}{a(a+h)}}{h} = \frac{-h}{h\,a(a+h)} = \frac{-1}{a(a+h)}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $a(a+h)$ tend vers $a^2$, donc le taux tend vers $\frac{-1}{a^2}$. Ainsi $f'(a) = -\frac{1}{a^2}$ pour tout $a > 0$.

**Étape 3 — Vérifier.**
Pour $a = 1$, le taux vaut $\frac{-1}{1+h}$, qui tend vers $-1$ : cohérent avec $f'(1) = -\frac{1}{1^2} = -1$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{-\dfrac{1}{x^2}}$, ce qui s'écrit aussi $f'(x) = -1/x^2$.`,
    r`**Étape 1 — Analyser A.**
La fonction $x \mapsto \sqrt{x}$ est définie sur $[0\,;\,+\infty[$ mais en $0$, le taux d'accroissement vaut $\frac{\sqrt{0+h} - \sqrt{0}}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h$ tend vers $0^+$. Elle n'est donc pas dérivable en $0$ : A est fausse.

**Étape 2 — Analyser B et C.**
Sur $]0\,;\,+\infty[$, $x \mapsto \frac{1}{x}$ est dérivable de dérivée $-\frac{1}{x^2}$ : B est vraie. La fonction $x \mapsto x^2$ est dérivable sur $\mathbb{R}$ de dérivée $2x$ : C est vraie.

**Étape 3 — Analyser D.**
Pour $f(x) = \lvert x \rvert$, le taux d'accroissement en $0$ vaut $1$ pour $h > 0$ et $-1$ pour $h < 0$ : il n'a pas de limite en $0$, donc $f$ n'est pas dérivable en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \mapsto \frac{1}{x}$ sur $]0\,;\,+\infty[$ » et la proposition C : « $x \mapsto x^2$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer la fonction dérivée.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$ pour tout réel $x$.

**Étape 2 — Étudier $f'$.**
La fonction $f' : x \mapsto 2x$ est une fonction affine de coefficient $2 > 0$ : elle est donc strictement croissante sur $\mathbb{R}$. Par exemple $f'(-1) = -2 < f'(0) = 0 < f'(1) = 2$.

**Étape 3 — Conclure.**
La fonction dérivée de $f$ est bien croissante sur $\mathbb{R}$.

> **Conclusion.** La fonction dérivée $f'$ est **croissante** sur $\mathbb{R}$.`,
    r`**Étape 1 — Étudier $f$ sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $f(x) = x$. Le taux d'accroissement en $x$ vaut $\frac{(x+h) - x}{h} = 1$, donc $f'(x) = 1$.

**Étape 2 — Étudier $f$ sur $]-\infty\,;\,0[$.**
Pour $x < 0$, $f(x) = -x$. Le taux d'accroissement vaut $\frac{-(x+h) + x}{h} = -1$, donc $f'(x) = -1$.

**Étape 3 — Étudier le point $0$.**
En $0$, pour $h > 0$, $\frac{f(h) - f(0)}{h} = \frac{h}{h} = 1$ ; pour $h < 0$, $\frac{f(h) - f(0)}{h} = \frac{-h}{h} = -1$. Les limites à droite et à gauche sont différentes : $f$ n'est pas dérivable en $0$.

**Étape 4 — Éliminer les autres propositions.**
A et B ne décrivent qu'une moitié de la dérivée ; D confond la dérivée de $\lvert x \rvert$ avec celle de $x^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x) = 1$ si $x > 0$, $f'(x) = -1$ si $x < 0$, et $f'$ n'est pas définie en $0$. ».`,
    r`**Étape 1 — Écrire le taux d'accroissement en $a \neq 2$.**
Pour $h \neq 0$ tel que $a + h \neq 2$,
$$\frac{\frac{1}{a+h-2} - \frac{1}{a-2}}{h} = \frac{(a-2) - (a+h-2)}{h(a+h-2)(a-2)} = \frac{-h}{h(a+h-2)(a-2)} = \frac{-1}{(a+h-2)(a-2)}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $a+h-2$ tend vers $a-2$, donc le taux tend vers $\frac{-1}{(a-2)^2}$. Ainsi $f'(x) = -\frac{1}{(x-2)^2}$ pour tout $x \neq 2$.

**Étape 3 — Calculer $f'(4)$.**
$$f'(4) = -\frac{1}{(4-2)^2} = -\frac{1}{4} = -0{,}25.$$

> **Conclusion.** $f'(4) = \boxed{-0{,}25}$.`,
    r`**Étape 1 — Développer $f(x)$.**
$$f(x) = (2x-1)^2 = 4x^2 - 4x + 1.$$

**Étape 2 — Dériver terme à terme.**
$$f'(x) = 4 \times 2x - 4 = 8x - 4.$$

**Étape 3 — Vérifier.**
En $x = 1$, $f(1) = 1$ et $f(1+h) - f(1) = (2(1+h)-1)^2 - 1 = (1+2h)^2 - 1 = 4h + 4h^2$. Le taux d'accroissement vaut donc $4 + 4h$ et tend vers $4$. Or $f'(1) = 8 \times 1 - 4 = 4$ : c'est cohérent.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{8x - 4}$.`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.**
Pour $x > 0$, $f(x) = x^2$ donc $f'(x) = 2x$. Pour $x < 0$, $f(x) = -x^2$ donc $f'(x) = -2x$. Ainsi pour $x < 0$, $f'(x) = -2x$ et non $2x$ : la proposition C est fausse.

**Étape 2 — Étudier la dérivabilité en $0$.**
Pour $h > 0$, $f(h) = h^2$ et $\frac{f(h) - f(0)}{h} = \frac{h^2}{h} = h$, qui tend vers $0$ quand $h$ tend vers $0^+$. Pour $h < 0$, $f(h) = -h^2$ et $\frac{f(h) - f(0)}{h} = \frac{-h^2}{h} = -h$, qui tend aussi vers $0$ quand $h$ tend vers $0^-$. Les deux limites sont égales à $0$ : $f$ est dérivable en $0$ et $f'(0) = 0$.

**Étape 3 — Conclure.**
$f$ est dérivable sur $\mathbb{R}$ : A et D sont vraies, et $f'(0) = 0$ : B est vraie. Au total $f'(x) = 2x$ si $x \ge 0$ et $f'(x) = -2x$ si $x < 0$, c'est-à-dire $f'(x) = 2\lvert x \rvert$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est dérivable en $0$. », la proposition B : « $f'(0) = 0$. » et la proposition D : « $f'$ est définie sur $\mathbb{R}$ tout entier. ».`,
    r`**Étape 1 — Calculer la fonction dérivée $V'$.**
Pour $V(t) = 4t^3 - 30t^2 + 60t$, on dérive terme à terme :
$$V'(t) = 4 \times 3t^2 - 30 \times 2t + 60 = 12t^2 - 60t + 60.$$

**Étape 2 — Évaluer en $t = 2$.**
$$V'(2) = 12 \times 2^2 - 60 \times 2 + 60 = 48 - 120 + 60 = -12.$$

**Étape 3 — Interpréter et vérifier.**
$V'(2) = -12$ signifie qu'à l'instant $t = 2$ h, le volume diminue au rythme de $12$ m$^3$ par heure. Contrôle par un taux d'accroissement : $V(2+h) - V(2) = 4(8 + 12h + 6h^2 + h^3) - 30(4 + 4h + h^2) + 60(2+h) - 32 = -12h - 6h^2 + 4h^3$, donc le taux vaut $-12 - 6h + 4h^2$, qui tend vers $-12$.

> **Conclusion.** $V'(2) = \boxed{-12}$.`,
    r`**Étape 1 — Calculer la fonction dérivée $f'$.**
Pour $f(x) = x^2 + mx + 1$, on a $f'(x) = 2x + m$.

**Étape 2 — Traduire le passage par $A(2\,;\,3)$.**
Le point $A(2\,;\,3)$ appartient à la courbe de $f'$ si et seulement si $f'(2) = 3$. Or
$$f'(2) = 2 \times 2 + m = 4 + m.$$

**Étape 3 — Résoudre et éliminer les distracteurs.**
On résout $4 + m = 3$, d'où $m = 3 - 4 = -1$. A correspond à $-4 - 3 = -7$, B à $3 - 2 = 1$ (erreur sur le terme $2x$) et C à $3 + 2 = 5$ (erreur de signe).

**Étape 4 — Vérifier.**
Pour $m = -1$, $f'(x) = 2x - 1$ et $f'(2) = 4 - 1 = 3$ : la courbe de $f'$ passe bien par $A(2\,;\,3)$.

> **Conclusion.** La bonne réponse est la proposition D : « $m = -1$ ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h > 0$, $f(h) = h$ et $f(0) = 0$, donc $\frac{f(0+h) - f(0)}{h} = \frac{h}{h} = 1$.
Pour $h < 0$, $f(h) = -h$, donc $\frac{f(h) - f(0)}{h} = \frac{-h}{h} = -1$.

**Étape 2 — Comparer les limites.**
La limite du taux d'accroissement quand $h$ tend vers $0$ par valeurs positives vaut $1$, et par valeurs négatives vaut $-1$. Ces deux limites sont différentes : le taux n'a pas de limite en $0$, donc $f$ n'est pas dérivable en $0$.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent que $f$ est dérivable en $0$, ce qui est faux. D est faux : $f$ est continue en $0$ car $\lvert x \rvert$ tend vers $0 = f(0)$ quand $x$ tend vers $0$ ; c'est la dérivabilité, et non la continuité, qui échoue.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $0$ car le taux d'accroissement vaut $1$ pour $h > 0$ et $-1$ pour $h < 0$. ».`,
    r`**Étape 1 — Calculer $f'(0)$.**
On remplace $x$ par $0$ dans $f'(x) = x^2 - 2x$ : $f'(0) = 0^2 - 2 \times 0 = 0$.

**Étape 2 — Poser l'équation.**
L'équation $f'(a) = f'(0)$ devient
$$a^2 - 2a = 0.$$

**Étape 3 — Factoriser et résoudre.**
$a^2 - 2a = a(a - 2)$, donc l'équation équivaut à $a = 0$ ou $a - 2 = 0$, soit $a = 0$ ou $a = 2$.

**Étape 4 — Vérifier.**
$f'(0) = 0$ et $f'(2) = 2^2 - 2 \times 2 = 4 - 4 = 0$. Il y a donc exactement deux réels solutions.

> **Conclusion.** Il existe $\boxed{2}$ réels $a$ tels que $f'(a) = f'(0)$.`,
    r`**Étape 1 — Écrire le taux d'accroissement pour $a > 1$.**
Pour $h \neq 0$ assez petit tel que $a + h > 1$,
$$\frac{\frac{1}{a+h-1} - \frac{1}{a-1}}{h} = \frac{(a-1) - (a+h-1)}{h(a+h-1)(a-1)} = \frac{-h}{h(a+h-1)(a-1)} = \frac{-1}{(a+h-1)(a-1)}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $a+h-1$ tend vers $a-1$, donc le taux tend vers $\frac{-1}{(a-1)^2}$. Ainsi, pour tout $x > 1$,
$$f'(x) = -\frac{1}{(x-1)^2}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 2$ : $f(2) = 1$ et $f(2+h) = \frac{1}{1+h}$. Le taux d'accroissement vaut $\frac{\frac{1}{1+h} - 1}{h} = \frac{-1}{1+h}$, qui tend vers $-1$ ; or $-\frac{1}{(2-1)^2} = -1$. Cohérent.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{-\dfrac{1}{(x-1)^2}}$, ce qui s'écrit aussi $f'(x) = -1/(x-1)^2$.`,
    r`**Étape 1 — Étudier $f$ sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.**
Pour $x > 0$, $\lvert x \rvert = x$ donc $f(x) = x^3$ et $f'(x) = 3x^2$. Pour $x < 0$, $\lvert x \rvert = -x$ donc $f(x) = -x^3$ et $f'(x) = -3x^2$. La fonction $f$ est donc dérivable sur $\mathbb{R} \setminus \{0\}$.

**Étape 2 — Étudier la dérivabilité en $0$.**
Pour $h \neq 0$, $f(h) = h^2\lvert h \rvert$, donc
$$\frac{f(h) - f(0)}{h} = \frac{h^2\lvert h \rvert}{h} = h\lvert h \rvert.$$
Quand $h$ tend vers $0$, $h\lvert h \rvert$ tend vers $0$ (que $h$ soit positif ou négatif). Donc $f$ est dérivable en $0$ et $f'(0) = 0$.

**Étape 3 — Conclure.**
$f$ est dérivable en $0$ ainsi qu'en tout point non nul : $f$ est dérivable sur $\mathbb{R}$ tout entier. On a même $f'(x) = 3x\lvert x \rvert$ pour tout réel $x$.

> **Conclusion.** La réponse est « oui ».`,
  ],
  "1re-derivation-p3-s1": [
    r`**Étape 1 — Identifier la formule de référence.**
Pour tout entier $n \ge 1$, $(x^n)' = n\,x^{n-1}$. Ici $n = 5$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = 5x^{5-1} = 5x^4.$$

**Étape 3 — Éliminer les autres propositions.**
- B multiplie à tort l'exposant par $5$ : $5x^6$ a pour dérivée $30x^5$, pas $x^5$.
- C oublie le facteur $n = 5$.
- D échange l'exposant et le coefficient.

**Étape 4 — Vérifier par le taux d'accroissement en $1$.**
$\frac{(1+h)^5 - 1}{h} = 5 + 10h + 10h^2 + 5h^3 + h^4$, qui tend vers $5 = f'(1) = 5 \times 1^4$.

> **Conclusion.** La bonne réponse est la proposition A : « $5x^4$ ».`,
    r`**Étape 1 — Appliquer la formule de référence.**
Pour tout entier $n \ge 1$, la fonction $x \mapsto x^n$ est dérivable sur $\mathbb{R}$ et $(x^n)' = n\,x^{n-1}$. Avec $n = 7$, on obtient $f'(x) = 7x^6$ pour tout réel $x$.

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ dans l'expression de $f'$ :
$$f'(1) = 7 \times 1^6 = 7 \times 1 = 7.$$

**Étape 3 — Vérifier par le taux d'accroissement en $1$.**
Pour $h \neq 0$, $\frac{(1+h)^7 - 1}{h} = 7 + 21h + 35h^2 + \cdots + h^6$ d'après la formule du binôme. Quand $h$ tend vers $0$, ce quotient tend vers $7$ : on retrouve bien $f'(1) = 7$.

> **Conclusion.** $f'(1) = \boxed{7}$.`,
    r`**Étape 1 — Choisir la formule de référence.**
La fonction $f(x) = x^3$ est de la forme $x^n$ avec $n = 3$. La formule de référence donne $(x^n)' = n\,x^{n-1}$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = 3x^{3-1} = 3x^2.$$

**Étape 3 — Vérifier par le binôme.**
$(a+h)^3 - a^3 = 3a^2h + 3ah^2 + h^3$, donc le taux d'accroissement vaut $3a^2 + 3ah + h^2$, qui tend vers $3a^2$ quand $h$ tend vers $0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{3x^2}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h > 0$, $f(h) = \sqrt{h}$ et $f(0) = 0$, donc
$$\frac{f(0+h) - f(0)}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}.$$

**Étape 2 — Étudier la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$ et $\frac{1}{\sqrt{h}}$ tend vers $+\infty$. Le taux n'a pas de limite finie : $f$ n'est pas dérivable en $0$.

**Étape 3 — Interpréter.**
La formule $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ n'est valable que pour $x > 0$. À l'origine, la courbe admet une demi-tangente verticale.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout entier $n \ge 1$, $(x^n)' = n x^{n-1}$. Avec $n = 3$ : $(x^3)' = 3x^2$, A est vraie. Avec $n = 4$ : $(x^4)' = 4x^3$, B est vraie.

**Étape 2 — Vérifier D.**
Pour $x > 0$, $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$, D est vraie.

**Étape 3 — Éliminer C.**
La dérivée de $\frac{1}{x}$ est $-\frac{1}{x^2}$ pour $x \neq 0$ : la proposition C a oublié le signe moins, elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x^3)' = 3x^2$ », la proposition B : « $(x^4)' = 4x^3$ » et la proposition D : « $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ ».`,
    r`**Étape 1 — Utiliser la formule de référence.**
Pour tout réel $x \neq 0$, $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$. Ainsi, sur $]0\,;\,+\infty[$, $f'(x) = -\frac{1}{x^2}$.

**Étape 2 — Éliminer les autres propositions.**
- A est la dérivée sans le signe moins : faux.
- B est de l'ordre de $\frac{1}{x}$ et non de $\frac{1}{x^2}$ : faux.
- D est la dérivée de $\frac{1}{x^2}$, pas celle de $\frac{1}{x}$ : faux.

**Étape 3 — Vérifier par le taux d'accroissement.**
$\frac{\frac{1}{a+h} - \frac{1}{a}}{h} = \frac{-1}{a(a+h)}$, qui tend vers $-\frac{1}{a^2}$ quand $h$ tend vers $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{1}{x^2}$ ».`,
    r`**Étape 1 — Appliquer la formule de référence.**
Pour $x > 0$, $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$. Donc $f'(x) = \frac{1}{2\sqrt{x}}$.

**Étape 2 — Évaluer en $16$.**
$$f'(16) = \frac{1}{2\sqrt{16}} = \frac{1}{2 \times 4} = \frac{1}{8} = 0{,}125.$$

**Étape 3 — Vérifier par le taux d'accroissement.**
$\frac{\sqrt{16+h} - 4}{h} = \frac{1}{\sqrt{16+h} + 4}$, qui tend vers $\frac{1}{4+4} = \frac{1}{8}$ quand $h$ tend vers $0$.

> **Conclusion.** $f'(16) = \boxed{0{,}125}$.`,
    r`**Étape 1 — Utiliser la formule de référence.**
Pour tout réel $x > 0$, la dérivée de $\sqrt{x}$ est $\frac{1}{2\sqrt{x}}$. Donc
$$f'(x) = \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Vérifier par l'expression conjuguée.**
Pour $a > 0$ et $h$ assez petit, $\frac{\sqrt{a+h} - \sqrt{a}}{h} = \frac{(a+h) - a}{h(\sqrt{a+h} + \sqrt{a})} = \frac{1}{\sqrt{a+h} + \sqrt{a}}$, qui tend vers $\frac{1}{2\sqrt{a}}$ quand $h$ tend vers $0$.

**Étape 3 — Préciser le domaine.**
Cette écriture n'a de sens que pour $x > 0$ : la fonction $\sqrt{x}$ n'est pas dérivable en $0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{\dfrac{1}{2\sqrt{x}}}$, ce qui s'écrit aussi $f'(x) = 1/(2\sqrt{x})$.`,
    r`**Étape 1 — Vérifier A, C et D.**
Pour $n = 5$, $(x^5)' = 5x^4$ sur $\mathbb{R}$ : A est vraie. Pour $x > 0$, $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ : C est vraie. Pour $n = 2$, $(x^2)' = 2x$ sur $\mathbb{R}$ : D est vraie.

**Étape 2 — Éliminer B.**
La formule $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ n'est valable que pour $x \neq 0$. En $x = 0$, la fonction $\frac{1}{x}$ n'est même pas définie : la proposition B, qui affirme l'égalité pour tout réel $x$, est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $(x^5)' = 5x^4$. », la proposition C : « Pour tout réel $x > 0$, $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$. » et la proposition D : « Pour tout réel $x$, $(x^2)' = 2x$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour tout réel $x \neq 0$, $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$. Donc $f'(x) = -\frac{1}{x^2}$.

**Étape 2 — Étudier le signe sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $x^2 > 0$, donc $\frac{1}{x^2} > 0$ et $f'(x) = -\frac{1}{x^2} < 0$.

**Étape 3 — Conclure.**
La fonction dérivée $f'$ est strictement négative sur $]0\,;\,+\infty[$ ; d'ailleurs $f$ y est décroissante, ce qui est cohérent.

> **Conclusion.** La fonction dérivée $f'$ est **négative** sur $]0\,;\,+\infty[$.`,
    r`**Étape 1 — Retrancher $a^n$.**
En retranchant $a^n$ du développement, il reste
$$(a+h)^n - a^n = n\,a^{n-1}h + \binom{n}{2}a^{n-2}h^2 + \cdots + h^n.$$
Le terme $a^n$ a disparu : la proposition A est éliminée.

**Étape 2 — Diviser par $h$.**
Comme $h \neq 0$,
$$\frac{(a+h)^n - a^n}{h} = n\,a^{n-1} + h\left(\binom{n}{2}a^{n-2} + \cdots + h^{n-2}\right).$$
Le seul terme qui ne contient plus de facteur $h$ est $n\,a^{n-1}$. Les termes B et C contenaient encore $h$ (respectivement $h$ et $h^2$) avant la division et disparaissent à la limite.

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, la parenthèse tend vers une constante, donc le quotient tend vers $n\,a^{n-1}$.

> **Conclusion.** La bonne réponse est la proposition D : « $n\,a^{n-1}$ ».`,
    r`**Étape 1 — Calculer la fonction dérivée.**
Pour tout entier $n \ge 1$, $(x^n)' = n\,x^{n-1}$. Avec $n = 6$ : $f'(x) = 6x^5$ pour tout réel $x$.

**Étape 2 — Calculer $f'(1)$.**
$$f'(1) = 6 \times 1^5 = 6.$$

**Étape 3 — Calculer $f'(-1)$.**
$$f'(-1) = 6 \times (-1)^5 = 6 \times (-1) = -6.$$

**Étape 4 — Additionner.**
$$f'(1) + f'(-1) = 6 + (-6) = 0.$$
On pouvait aussi remarquer que $f' : x \mapsto 6x^5$ est une fonction impaire, donc $f'(-1) = -f'(1)$.

> **Conclusion.** $f'(1) + f'(-1) = \boxed{0}$.`,
    r`**Étape 1 — Simplifier l'expression de $f(x)$.**
Pour tout réel $x > 0$, $(\sqrt{x})^2 = x$. Donc $f(x) = x$ sur $]0\,;\,+\infty[$.

**Étape 2 — Dériver.**
La dérivée de la fonction $x \mapsto x$ est la fonction constante égale à $1$. Ainsi $f'(x) = 1$ pour tout $x > 0$.

**Étape 3 — Vérifier par le taux d'accroissement.**
$\frac{f(x+h) - f(x)}{h} = \frac{(x+h) - x}{h} = 1$ pour $h \neq 0$, ce qui confirme $f'(x) = 1$.

> **Conclusion.** La fonction dérivée est constante : $\boxed{f'(x) = 1}$.`,
    r`**Étape 1 — Vérifier A et D.**
La formule de référence $(x^n)' = n\,x^{n-1}$ est vraie pour tout réel $x$ et tout entier $n \ge 1$ : A est vraie. Pour $n = 2$, elle donne $(x^2)' = 2x^{2-1} = 2x$ : D est vraie.

**Étape 2 — Vérifier B.**
Pour $n \ge 2$, on a $n - 1 \ge 1$, donc $0^{n-1} = 0$ et $f'(0) = n \times 0^{n-1} = 0$. B est vraie.

**Étape 3 — Éliminer C.**
La formule donne l'exposant $n - 1$ et non $n + 1$. Par exemple pour $n = 2$, $(x^2)' = 2x$ et non $2x^3$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, la dérivée de $x^n$ est $n\,x^{n-1}$. », la proposition B : « La dérivée de $x^n$ en $0$ vaut $0$ pour tout entier $n \ge 2$. » et la proposition D : « $(x^2)' = 2x$ est le cas $n = 2$ de la formule. ».`,
    r`**Étape 1 — Passer à la limite dans le taux d'accroissement.**
Pour $a > 0$, quand $h$ tend vers $0$, $\sqrt{a+h}$ tend vers $\sqrt{a}$. Donc
$$\lim_{h \to 0} \frac{1}{\sqrt{a+h} + \sqrt{a}} = \frac{1}{\sqrt{a} + \sqrt{a}} = \frac{1}{2\sqrt{a}}.$$

**Étape 2 — Remplacer $a$ par $25$.**
$$\frac{1}{2\sqrt{25}} = \frac{1}{2 \times 5} = \frac{1}{10} = 0{,}1.$$

**Étape 3 — Vérifier.**
On retrouve bien la formule $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ appliquée en $x = 25$.

> **Conclusion.** La valeur de ce taux limite est $\boxed{0{,}1}$.`,
    r`**Étape 1 — Poser l'équation.**
On cherche $a > 0$ tel que
$$\frac{1}{2\sqrt{a}} = \frac{1}{10}.$$

**Étape 2 — Résoudre.**
Les nombres $2\sqrt{a}$ et $10$ sont strictement positifs, donc $\frac{1}{2\sqrt{a}} = \frac{1}{10}$ équivaut à $2\sqrt{a} = 10$, soit $\sqrt{a} = 5$, puis $a = 5^2 = 25$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
$f'(25) = \frac{1}{2\sqrt{25}} = \frac{1}{10}$ : la solution convient. A ($5$) est la valeur de $\sqrt{a}$ et non de $a$ ; D ($20$) donne $2\sqrt{20} \neq 10$ ; C ($100$) donne $f'(100) = \frac{1}{20} \neq \frac{1}{10}$.

> **Conclusion.** La bonne réponse est la proposition B : « $25$ ».`,
    r`**Étape 1 — Calculer la dérivée et le coefficient directeur.**
Pour $f(x) = x^4$, on a $f'(x) = 4x^3$. Le coefficient directeur de la tangente au point d'abscisse $1$ est
$$f'(1) = 4 \times 1^3 = 4.$$

**Étape 2 — Calculer l'ordonnée du point de contact.**
$f(1) = 1^4 = 1$. La tangente passe donc par le point $(1\,;\,1)$.

**Étape 3 — Écrire l'équation de la tangente.**
$$y = f'(1)(x - 1) + f(1) = 4(x - 1) + 1 = 4x - 4 + 1 = 4x - 3.$$

**Étape 4 — Vérifier et éliminer les distracteurs.**
Pour $x = 1$, $4 \times 1 - 3 = 1 = f(1)$ : la droite passe bien par le point de contact. A et B ont un mauvais second terme, C a un coefficient directeur $3$ au lieu de $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $y = 4x - 3$ ».`,
    r`**Étape 1 — Calculer $f_n'(x)$.**
Pour tout entier $n \ge 1$, la formule de référence donne $f_n'(x) = n\,x^{n-1}$.

**Étape 2 — Calculer $u_n$.**
En $x = 1$ : $u_n = f_n'(1) = n \times 1^{n-1} = n$.

**Étape 3 — Sommer les cinq premiers termes.**
$$u_1 + u_2 + u_3 + u_4 + u_5 = 1 + 2 + 3 + 4 + 5 = 15.$$
Vérification : le calcul de la somme donne $5 \times 6 \div 2 = 15$.

> **Conclusion.** $u_1 + u_2 + u_3 + u_4 + u_5 = \boxed{15}$.`,
    r`**Étape 1 — Écrire le taux d'accroissement en $a > 0$.**
Pour $h \neq 0$ assez petit tel que $a + h > 0$,
$$\frac{f(a+h) - f(a)}{h} = \frac{\frac{1}{\sqrt{a+h}} - \frac{1}{\sqrt{a}}}{h} = \frac{\sqrt{a} - \sqrt{a+h}}{h\sqrt{a+h}\sqrt{a}}.$$

**Étape 2 — Multiplier par l'expression conjuguée.**
$$\frac{\sqrt{a} - \sqrt{a+h}}{h\sqrt{a+h}\sqrt{a}} \times \frac{\sqrt{a} + \sqrt{a+h}}{\sqrt{a} + \sqrt{a+h}} = \frac{a - (a+h)}{h\sqrt{a+h}\sqrt{a}(\sqrt{a} + \sqrt{a+h})} = \frac{-1}{\sqrt{a+h}\sqrt{a}(\sqrt{a} + \sqrt{a+h})}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $\sqrt{a+h}$ tend vers $\sqrt{a}$, donc le quotient tend vers
$$\frac{-1}{\sqrt{a}\sqrt{a}(2\sqrt{a})} = -\frac{1}{2a\sqrt{a}}.$$
Ainsi $f'(x) = -\frac{1}{2x\sqrt{x}}$ pour tout $x > 0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{-\dfrac{1}{2x\sqrt{x}}}$, ce qui s'écrit aussi $f'(x) = -1/(2x\sqrt{x})$.`,
    r`**Étape 1 — Calculer la dérivée en $0$.**
Pour $n \ge 2$, $f'(x) = n\,x^{n-1}$, donc $f'(0) = n \times 0^{n-1} = 0$ car $n - 1 \ge 1$.

**Étape 2 — En déduire la tangente.**
La tangente à la courbe de $f$ au point d'abscisse $0$ passe par l'origine $(0\,;\,0)$ et a pour coefficient directeur $f'(0) = 0$. Son équation est donc $y = 0$, l'axe des abscisses : elle est horizontale.

**Étape 3 — Comparer avec la racine carrée.**
Pour $f(x) = \sqrt{x}$, la dérivée n'existe pas en $0$ et le taux d'accroissement y tend vers $+\infty$ : la tangente à l'origine serait verticale. Pour $x^n$ avec $n \ge 2$, il n'en est rien.

> **Conclusion.** La tangente à la courbe de $f$ en $0$ est **horizontale**.`,
  ],
  "1re-derivation-p3-s2": [
    r`**Étape 1 — Énoncer la propriété de linéarité.**
Si $u$ et $v$ sont dérivables sur un intervalle $I$ et si $\lambda, \mu$ sont deux réels, alors $\lambda u + \mu v$ est dérivable sur $I$ et
$$(\lambda u + \mu v)' = \lambda u' + \mu v'.$$

**Étape 2 — Éliminer les autres propositions.**
- A oublie le facteur $\mu$ devant $v'$.
- C multiplie les coefficients entre eux et mélange les dérivées.
- D remplace la somme par un produit.

**Étape 3 — Vérifier sur un exemple.**
Avec $u(x) = x^2$, $v(x) = x$, $\lambda = 3$ et $\mu = 2$ : $(3x^2 + 2x)' = 6x + 2 = 3 \times 2x + 2 \times 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $(\lambda u + \mu v)' = \lambda u' + \mu v'$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = 7x^3 - 2x$ est dérivable sur $\mathbb{R}$ comme somme de fonctions dérivables. Par linéarité :
$$f'(x) = 7 \times 3x^2 - 2 \times 1 = 21x^2 - 2.$$

**Étape 2 — Évaluer en $1$.**
$$f'(1) = 21 \times 1^2 - 2 = 21 - 2 = 19.$$

**Étape 3 — Vérifier par le taux d'accroissement en $1$.**
$f(1) = 7 - 2 = 5$ et $f(1+h) - f(1) = 7(1+3h+3h^2+h^3) - 2 - 2h - 5 = 19h + 21h^2 + 7h^3$. Le quotient par $h$ vaut $19 + 21h + 7h^2$, qui tend vers $19$.

> **Conclusion.** $f'(1) = \boxed{19}$.`,
    r`**Étape 1 — Dériver chaque terme.**
La fonction $f$ est un polynôme, donc dérivable sur $\mathbb{R}$. Par linéarité de la dérivation :
- $(4x^3)' = 4 \times 3x^2 = 12x^2$ ;
- $(-5x^2)' = -5 \times 2x = -10x$ ;
- $(2x)' = 2$ ;
- $(-9)' = 0$.

**Étape 2 — Additionner.**
$$f'(x) = 12x^2 - 10x + 2.$$

**Étape 3 — Contrôler.**
En $x = 0$, $f'(0) = 2$. Le taux d'accroissement entre $0$ et $h$ vaut $\frac{4h^3 - 5h^2 + 2h - 9 + 9}{h} = 4h^2 - 5h + 2$, qui tend vers $2$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{12x^2 - 10x + 2}$.`,
    r`**Étape 1 — Calculer la fonction dérivée.**
Pour $f(x) = 5x^2 - 3x$, on dérive terme à terme :
$$f'(x) = 5 \times 2x - 3 = 10x - 3.$$

**Étape 2 — Reconnaître la nature de $f'$.**
La fonction $f' : x \mapsto 10x - 3$ est de la forme $ax + b$ avec $a = 10$ et $b = -3$ : c'est une fonction affine, et même strictement croissante puisque $a = 10 > 0$.

**Étape 3 — Vérifier sur un exemple.**
$f(0) = 0$ et $f(2) = 5 \times 4 - 6 = 14$. Le taux d'accroissement entre $0$ et $2$ vaut $\frac{14 - 0}{2} = 7$. Pour une fonction du second degré, ce taux coïncide avec le nombre dérivé au milieu de l'intervalle, ici en $x = 1$ : on vérifie bien $f'(1) = 10 \times 1 - 3 = 7$.

**Étape 4 — Conclure.**
La fonction dérivée $f'$ est bien une fonction affine.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Par linéarité, $(3x^2)' = 3 \times 2x = 6x$ : A est vraie. $(-5x)' = -5 \times 1 = -5$ : B est vraie. $(2x^3)' = 2 \times 3x^2 = 6x^2$ : C est vraie.

**Étape 2 — Éliminer D.**
La dérivée d'une constante est nulle : $(x^2 + 1)' = 2x + 0 = 2x$, et non $2x + 1$. D est fausse.

**Étape 3 — Conclure.**
Seules A, B et C sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(3x^2)' = 6x$ », la proposition B : « $(-5x)' = -5$ » et la proposition C : « $(2x^3)' = 6x^2$ ».`,
    r`**Étape 1 — Dériver $\frac{3}{x}$.**
Pour $x \neq 0$, $\left(\frac{3}{x}\right)' = 3 \times \left(-\frac{1}{x^2}\right) = -\frac{3}{x^2}$.

**Étape 2 — Dériver $-2x$.**
$(-2x)' = -2$. Par linéarité,
$$f'(x) = -\frac{3}{x^2} - 2.$$

**Étape 3 — Éliminer les autres propositions.**
A dérive $-2x$ en $-2x$ au lieu de $-2$ ; B a perdu le signe moins de la dérivée de $\frac{3}{x}$ ; D donne $+2$ au lieu de $-2$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{3}{x^2} - 2$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
Sur $]0\,;\,+\infty[$, $f(x) = 6\sqrt{x} - \frac{5}{x}$ est dérivable et
$$f'(x) = 6 \times \frac{1}{2\sqrt{x}} - 5 \times \left(-\frac{1}{x^2}\right) = \frac{3}{\sqrt{x}} + \frac{5}{x^2}.$$

**Étape 2 — Évaluer en $4$.**
$$f'(4) = \frac{3}{\sqrt{4}} + \frac{5}{4^2} = \frac{3}{2} + \frac{5}{16} = \frac{24}{16} + \frac{5}{16} = \frac{29}{16} = 1{,}8125.$$

**Étape 3 — Vérifier.**
$\frac{3}{\sqrt{4}} = 1{,}5$ et $\frac{5}{16} = 0{,}3125$, dont la somme vaut bien $1{,}8125$.

> **Conclusion.** $f'(4) = \boxed{1{,}8125}$.`,
    r`**Étape 1 — Dériver chaque terme.**
- $(-2x^4)' = -2 \times 4x^3 = -8x^3$ ;
- $(3x^2)' = 3 \times 2x = 6x$ ;
- $(-7)' = 0$.

**Étape 2 — Additionner.**
$$f'(x) = -8x^3 + 6x.$$

**Étape 3 — Vérifier en $x = 1$.**
$f(1) = -6$ et $f'(1) = -8 + 6 = -2$. Or $f(1+h) - f(1) = -2(1+h)^4 + 3(1+h)^2 - 7 + 6 = -2h - 9h^2 - 8h^3 - 2h^4$, donc le taux d'accroissement vaut $-2 - 9h - 8h^2 - 2h^3$ et tend vers $-2$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{-8x^3 + 6x}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
La linéarité donne $(u+v)' = u' + v'$, $(3u)' = 3u'$ et, avec $\lambda = 1$ et $\mu = -1$, $(u-v)' = u' - v'$ : A, B et C sont vraies.

**Étape 2 — Éliminer D.**
La dérivée d'un produit n'est pas le produit des dérivées. Contre-exemple : $u(x) = x$ et $v(x) = x$, dérivables sur $\mathbb{R}$. Alors $(uv)(x) = x^2$ donc $(uv)' = 2x$, tandis que $u'v' = 1 \times 1 = 1$. En $x = 0$, $2x = 0 \neq 1$. D est fausse.

**Étape 3 — Conclure.**
Seules A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(u+v)' = u' + v'$ », la proposition B : « $(3u)' = 3u'$ » et la proposition C : « $(u - v)' = u' - v'$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = -x^2 + 4x - 1$, on a $f'(x) = -2x + 4$.

**Étape 2 — Étudier les variations de $f'$.**
La fonction $f' : x \mapsto -2x + 4$ est affine de coefficient $-2 < 0$ : elle est strictement décroissante sur $\mathbb{R}$. Par exemple $f'(-1) = 6 > f'(0) = 4 > f'(3) = -2$.

**Étape 3 — Conclure.**
La fonction dérivée $f'$ est décroissante sur $\mathbb{R}$.

> **Conclusion.** La fonction dérivée $f'$ est **décroissante** sur $\mathbb{R}$.`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x) = x^3 - 3x^2 + 3x - 1$ :
$$f'(x) = 3x^2 - 3 \times 2x + 3 - 0 = 3x^2 - 6x + 3.$$

**Étape 2 — Vérifier en factorisant.**
$3x^2 - 6x + 3 = 3(x^2 - 2x + 1) = 3(x-1)^2$, ce qui est cohérent avec $f(x) = (x-1)^3$.

**Étape 3 — Éliminer les autres propositions.**
- B oublie la dérivée de $3x$, qui vaut $3$.
- C confond $f'$ avec $f$ et garde le cube.
- D a divisé tous les coefficients par $3$ sans raison.

> **Conclusion.** La bonne réponse est la proposition A : « $3x^2 - 6x + 3$ ».`,
    r`**Étape 1 — Dériver terme à terme sur $\mathbb{R} \setminus \{0\}$.**
$$f'(x) = 2 \times 3x^2 - 5 + 3 \times \left(-\frac{1}{x^2}\right) = 6x^2 - 5 - \frac{3}{x^2}.$$

**Étape 2 — Évaluer en $1$.**
$$f'(1) = 6 \times 1^2 - 5 - \frac{3}{1^2} = 6 - 5 - 3 = -2.$$

**Étape 3 — Vérifier.**
Chaque terme est dérivable sur $\mathbb{R} \setminus \{0\}$ : $2x^3$ et $-5x$ sont des polynômes, et $\frac{3}{x}$ a pour dérivée $-\frac{3}{x^2}$. Le calcul en $x = 1$ est immédiat.

> **Conclusion.** $f'(1) = \boxed{-2}$.`,
    r`**Étape 1 — Dériver $\frac{3}{x}$.**
Sur $]0\,;\,+\infty[$, $\left(\frac{3}{x}\right)' = 3 \times \left(-\frac{1}{x^2}\right) = -\frac{3}{x^2}$.

**Étape 2 — Dériver $-2\sqrt{x}$.**
Sur $]0\,;\,+\infty[$, $(-2\sqrt{x})' = -2 \times \frac{1}{2\sqrt{x}} = -\frac{1}{\sqrt{x}}$.

**Étape 3 — Additionner.**
Par linéarité,
$$f'(x) = -\frac{3}{x^2} - \frac{1}{\sqrt{x}}.$$

**Étape 4 — Vérifier en $x = 1$.**
$\frac{f(1+h)-f(1)}{h} = \frac{3}{h}\left(\frac{1}{1+h} - 1\right) - 2\frac{\sqrt{1+h} - 1}{h} = -\frac{3}{1+h} - \frac{2}{\sqrt{1+h}+1}$, qui tend vers $-3 - 1 = -4$. Or $-\frac{3}{1^2} - \frac{1}{\sqrt{1}} = -4$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{-\dfrac{3}{x^2} - \dfrac{1}{\sqrt{x}}}$, ce qui s'écrit aussi $f'(x) = -3/x^2 - 1/\sqrt{x}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = x^3 - 4x^2 + 5x - 6$, on dérive terme à terme :
$$f'(x) = 3x^2 - 4 \times 2x + 5 - 0 = 3x^2 - 8x + 5.$$
La proposition A est vraie.

**Étape 2 — Calculer $f'(0)$ et vérifier le domaine.**
$f'(0) = 3 \times 0^2 - 8 \times 0 + 5 = 5$ : la proposition B est vraie. $f$ est un polynôme, donc dérivable sur $\mathbb{R}$ : C est vraie.

**Étape 3 — Éliminer D.**
La dérivée de la constante $-6$ est $0$, donc $f'(1) = 3 - 8 + 5 = 0$, et non $3 - 8 + 5 - 6 = -6$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x) = 3x^2 - 8x + 5$ », la proposition B : « $f'(0) = 5$ » et la proposition C : « $f'$ est définie sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Sur $]0\,;\,+\infty[$,
$$f'(x) = a\left(-\frac{1}{x^2}\right) + b \times \frac{1}{2\sqrt{x}} = -\frac{a}{x^2} + \frac{b}{2\sqrt{x}}.$$

**Étape 2 — Exploiter $f'(4) = 0$.**
$$-\frac{a}{16} + \frac{b}{2\sqrt{4}} = 0 \iff -\frac{a}{16} + \frac{b}{4} = 0 \iff -a + 4b = 0 \iff a = 4b.$$

**Étape 3 — Exploiter $f'(1) = -7$.**
$$f'(1) = -a + \frac{b}{2} = -7.$$
En remplaçant $a$ par $4b$ : $-4b + \frac{b}{2} = -7$, soit $-\frac{7b}{2} = -7$, d'où $b = 2$ et $a = 4 \times 2 = 8$.

**Étape 4 — Vérifier.**
Pour $a = 8$ et $b = 2$ : $f'(x) = -\frac{8}{x^2} + \frac{1}{\sqrt{x}}$, donc $f'(4) = -\frac{8}{16} + \frac{1}{2} = -\frac{1}{2} + \frac{1}{2} = 0$ et $f'(1) = -8 + 1 = -7$. Les deux conditions sont satisfaites.

> **Conclusion.** On a $a = \boxed{8}$.`,
    r`**Étape 1 — Étudier la dérivabilité sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $f(x) = 2x - 3\sqrt{x}$ est dérivable par linéarité et
$$f'(x) = 2 - 3 \times \frac{1}{2\sqrt{x}} = 2 - \frac{3}{2\sqrt{x}}.$$

**Étape 2 — Étudier la dérivabilité en $0$.**
Pour $h > 0$, $\frac{f(h) - f(0)}{h} = \frac{2h - 3\sqrt{h}}{h} = 2 - \frac{3}{\sqrt{h}}$, qui tend vers $-\infty$ quand $h$ tend vers $0^+$. Donc $f$ n'est pas dérivable en $0$ : le domaine de dérivabilité est $]0\,;\,+\infty[$ seulement.

**Étape 3 — Éliminer les autres propositions.**
A et D supposent à tort que $f$ est dérivable en $0$. C donne une dérivée fausse : $(-3\sqrt{x})' = -\frac{3}{2\sqrt{x}}$ et non $-\frac{3}{\sqrt{x}}$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est dérivable sur $]0\,;\,+\infty[$ seulement, et $f'(x) = 2 - \frac{3}{2\sqrt{x}}$. ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.**
Pour $x > 0$, $\lvert x \rvert = x$ donc $f(x) = x^2 + x$ et $f'(x) = 2x + 1$. Pour $x < 0$, $\lvert x \rvert = -x$ donc $f(x) = x^2 - x$ et $f'(x) = 2x - 1$. Ainsi $f$ est dérivable sur $\mathbb{R} \setminus \{0\}$.

**Étape 2 — Étudier le point $0$.**
$f(0) = 0$. Pour $h > 0$, $\frac{f(h) - f(0)}{h} = \frac{h^2 + h}{h} = h + 1$, qui tend vers $1$. Pour $h < 0$, $\frac{h^2 - h}{h} = h - 1$, qui tend vers $-1$. Les limites à droite et à gauche sont différentes : $f$ n'est pas dérivable en $0$.

**Étape 3 — Éliminer les autres propositions.**
A est faux car $0$ est exclu ; B est faux car $f$ n'est pas dérivable en $0$ ; C est faux car $f$ est dérivable aussi sur $]-\infty\,;\,0[$.

> **Conclusion.** La bonne réponse est la proposition D : « sur $\mathbb{R} \setminus \{0\}$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x > 0$,
$$f'(x) = 4 \times \left(-\frac{1}{x^2}\right) + \frac{1}{2\sqrt{x}} = -\frac{4}{x^2} + \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Résoudre $f'(x) = 0$.**
Pour $x > 0$,
$$-\frac{4}{x^2} + \frac{1}{2\sqrt{x}} = 0 \iff \frac{1}{2\sqrt{x}} = \frac{4}{x^2} \iff x^2 = 8\sqrt{x}.$$
Posons $t = \sqrt{x} > 0$, de sorte que $x = t^2$ et $x^2 = t^4$. L'équation devient $t^4 = 8t$, soit $t(t^3 - 8) = 0$. Comme $t > 0$, on obtient $t^3 = 8$, donc $t = 2$ et $x = t^2 = 4$.

**Étape 3 — Vérifier et conclure à l'unicité.**
$f'(4) = -\frac{4}{16} + \frac{1}{2\sqrt{4}} = -\frac{1}{4} + \frac{1}{4} = 0$. L'équation $t^3 = 8$ n'a qu'une solution réelle, donc $x = 4$ est l'unique réel positif où $f'$ s'annule.

> **Conclusion.** La dérivée $f'$ s'annule en $\boxed{4}$.`,
    r`**Étape 1 — Développer $f(x)$.**
On utilise $(2x-1)^2 = 4x^2 - 4x + 1$ et $(2x-1)^3 = (2x-1)(4x^2 - 4x + 1) = 8x^3 - 12x^2 + 6x - 1$. Ainsi
$$f(x) = (8x^3 - 12x^2 + 6x - 1) - 3(4x^2 - 4x + 1) = 8x^3 - 24x^2 + 18x - 4.$$

**Étape 2 — Dériver terme à terme.**
$$f'(x) = 8 \times 3x^2 - 24 \times 2x + 18 = 24x^2 - 48x + 18.$$

**Étape 3 — Vérifier par factorisation.**
$24x^2 - 48x + 18 = 6(4x^2 - 8x + 3) = 6(2x-1)(2x-3)$. En $x = 1$, $f'(1) = 24 - 48 + 18 = -6$, et la forme factorisée donne $6 \times 1 \times (-1) = -6$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{24x^2 - 48x + 18}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
$f(0) = 0\sqrt{0} = 0$. Pour $h > 0$,
$$\frac{f(h) - f(0)}{h} = \frac{h\sqrt{h}}{h} = \sqrt{h}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$. Donc le taux d'accroissement admet la limite finie $0$ : $f$ est dérivable en $0$ et $f'(0) = 0$.

**Étape 3 — Comparer avec la racine carrée.**
Pour $x > 0$, $f(x) = x\sqrt{x}$ : on est dans le domaine de dérivabilité $]0\,;\,+\infty[$ et la fonction y est dérivable. Le facteur $x$ supplémentaire « écrase » le taux d'accroissement en $0$, contrairement à $\sqrt{x}$ dont le taux tend vers $+\infty$. L'obstacle en $0$ disparaît donc ici.

> **Conclusion.** La réponse est « oui ».`,
  ],
  "1re-derivation-p4-s0": [
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f$ est une somme de fonctions dérivables sur $\mathbb{R}$ : $f=f_1+f_2+f_3$ avec $f_1(x)=x^2$, $f_2(x)=3x$ et $f_3(x)=-5$. On utilise $(u+v)'=u'+v'$ et $(ku)'=k\,u'$ :
$$f'(x)=2x+3.$$
La dérivée de la constante $-5$ est $0$.

**Étape 2 — Évaluer en $2$.**
$$f'(2)=2 \times 2+3=4+3=7.$$

**Étape 3 — Vérification.**
En calculant directement le taux d'accroissement entre $2$ et $2+h$ : $f(2+h)-f(2)=(2+h)^2+3(2+h)-5-5=4+4h+h^2+6+3h-10=7h+h^2$, donc le taux vaut $7+h$ et tend vers $7$. Le résultat est cohérent.

> **Conclusion.** On obtient $f'(2)=\boxed{7}$.`,
    r`**Étape 1 — Nommer $u$, $v$ et leurs dérivées.**
On pose $u(x)=x^2+2$ et $v(x)=x-1$. Alors $u'(x)=2x$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=2x(x-1)+(x^2+2) \times 1.$$
En développant : $f'(x)=2x^2-2x+x^2+2=3x^2-2x+2$.

**Étape 3 — Évaluer en $1$ et vérifier.**
$$f'(1)=3 \times 1^2-2 \times 1+2=3-2+2=3.$$
En développant $f(x)=x^3-x^2+2x-2$, on retrouve $f'(x)=3x^2-2x+2$ : le calcul est confirmé.

> **Conclusion.** On obtient $f'(1)=\boxed{3}$.`,
    r`**Étape 1 — Valider la somme et le multiple.**
Pour $u$ et $v$ dérivables sur $I$, la dérivée de la somme est la somme des dérivées : $(u+v)'=u'+v'$. La proposition A est correcte. Pour $k \in \mathbb{R}$, $(ku)'=k\,u'$ : la proposition B est correcte.

**Étape 2 — Éliminer le produit.**
La dérivée d'un produit n'est pas le produit des dérivées : la formule correcte est $(uv)'=u'v+uv'$. Par exemple, avec $u(x)=v(x)=x$, on a $(uv)'=(x^2)'=2x$ alors que $u'v'=1 \times 1=1$. La proposition C est fausse.

**Étape 3 — Valider le quotient.**
Pour $v$ qui ne s'annule pas sur $I$, la règle du quotient est $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$. La proposition D est correcte.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(u+v)'=u'+v'$ », B : « $(ku)'=k\,u'$ » et D : « $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$ lorsque $v \neq 0$ ».`,
    r`**Étape 1 — Se souvenir du conseil de méthode.**
Avant d'appliquer une formule de produit ou de quotient, on identifie clairement les deux fonctions $u$ et $v$, puis on calcule séparément leurs dérivées $u'$ et $v'$.

**Étape 2 — Écrire les quatre lignes.**
On écrit par exemple sur quatre lignes : $u(x)=\ldots$, $v(x)=\ldots$, $u'(x)=\ldots$, $v'(x)=\ldots$. On peut ensuite appliquer sans erreur $(uv)'=u'v+uv'$ ou $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$.

**Étape 3 — Conclure.**
Ce réflexe est surtout utile pour la formule du quotient, où il évite les erreurs de signe. Les réponses « u' et v' », « u' v' » et « u'et v' » désignent bien les dérivées de $u$ et de $v$.

> **Conclusion.** La réponse est « u' et v' » : on nomme $u$, $v$, puis on calcule $u'$ et $v'$.`,
    r`**Étape 1 — Supposer $u$ et $v$ dérivables.**
Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, avec $v(x) \neq 0$ pour tout $x \in I$. Alors $\frac{u}{v}$ est dérivable sur $I$ et
$$\left(\frac{u}{v}\right)'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}.$$

**Étape 2 — Comparer avec les propositions.**
A reproduit exactement cette formule : c'est la bonne réponse. B a un signe $+$ au numérateur au lieu de $-$, ce qui donnerait la dérivée d'un produit. C oublie le carré au dénominateur. D est l'opposé du numérateur correct.

**Étape 3 — Vérification sur un exemple.**
Pour $u(x)=x$ et $v(x)=x^2+1$, la formule donne $\frac{1 \times (x^2+1)-x \times 2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$. La proposition A est bien la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{u'v-uv'}{v^2}$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=3x+1$ et $v(x)=x-2$. Alors $u'(x)=3$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=3(x-2)+(3x+1) \times 1=3(x-2)+(3x+1).$$
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions et vérifier.**
A donnerait $u'v'=3 \times 1=3$, ce qui est faux : en $x=0$, $f'(0)=3(-2)+(1)=-5 \neq 3$. B remplace le $+$ par un $-$. D recopie $f(x)$ au lieu de sa dérivée. En développant $f(x)=3x^2-5x-2$, on retrouve $f'(x)=6x-5$, ce qui correspond bien à $3(x-2)+(3x+1)=6x-5$.

> **Conclusion.** La bonne réponse est la proposition C : « $3(x-2)+(3x+1)$ ».`,
    r`**Étape 1 — Nommer les fonctions.**
On pose $u(x)=3x-2$ et $v(x)=x+1$, définies et dérivables sur $\mathbb{R}$. Alors $u'(x)=3$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{3(x+1)-(3x-2) \times 1}{(x+1)^2}.$$
En développant le numérateur : $3x+3-3x+2=5$, donc
$$f'(x)=\frac{5}{(x+1)^2}.$$

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{5}{(0+1)^2}=\frac{5}{1}=5.$$
Le numérateur $5$ est constant : la dérivée ne s'annule jamais et reste strictement positive sur chaque intervalle de définition.

> **Conclusion.** On obtient $f'(0)=\boxed{5}$.`,
    r`**Étape 1 — Nommer les fonctions.**
On pose $u(x)=x$ et $v(x)=x^2+4$. Ces fonctions sont dérivables sur $\mathbb{R}$ et $v(x) \ge 4>0$, donc $f$ est dérivable sur $\mathbb{R}$. On a $u'(x)=1$ et $v'(x)=2x$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{1 \times (x^2+4)-x \times 2x}{(x^2+4)^2}=\frac{x^2+4-2x^2}{(x^2+4)^2}=\frac{4-x^2}{(x^2+4)^2}.$$

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{4-0^2}{(0^2+4)^2}=\frac{4}{16}=\frac14=0.25.$$

> **Conclusion.** On obtient $f'(0)=\boxed{0.25}$.`,
    r`**Étape 1 — Vérifier la somme et le multiple.**
A est la règle de dérivation d'une somme : $(f+g)'=f'+g'$, correcte. B est la règle du multiple : $(3f)'=3f'$, correcte.

**Étape 2 — Vérifier le produit.**
La règle du produit est $(fg)'=f'g+fg'$. La proposition C est donc correcte.

**Étape 3 — Éliminer le quotient.**
La règle du quotient est $\left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}$, avec un signe moins au numérateur. La proposition D utilise un signe plus : elle est fausse. Par exemple, avec $f(x)=g(x)=x$ sur $\mathbb{R}^*$, $\left(\frac{f}{g}\right)'=(1)'=0$ alors que $\frac{f'g+fg'}{g^2}=\frac{x+x}{x^2}=\frac{2}{x} \neq 0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(f+g)'=f'+g'$ », B : « $(3f)'=3f'$ » et C : « $(fg)'=f'g+fg'$ ».`,
    r`**Étape 1 — Énoncer la règle de la somme.**
Si $u$ et $v$ sont deux fonctions dérivables sur un intervalle $I$, alors $u+v$ est dérivable sur $I$ et
$$(u+v)'=u'+v'.$$

**Étape 2 — Lire la formule.**
La dérivée de la somme est donc la somme des dérivées : c'est le seul cas où la dérivation se fait terme à terme, sans terme croisé.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=x^2$ et $g(x)=3x$, on a $f'(x)=2x$ et $g'(x)=3$, donc $(f+g)'(x)=2x+3$, ce qui est bien la dérivée de $x^2+3x$. Le mot attendu est « somme ».

> **Conclusion.** La réponse est « somme » : la dérivée d'une somme est la somme des dérivées.`,
    r`**Étape 1 — Écrire le taux d'accroissement.**
Soit $a \in I$. Le taux d'accroissement de $uv$ en $a$ est
$$\frac{u(a+h)v(a+h)-u(a)v(a)}{h}.$$
On ajoute et on retire $u(a+h)v(a)$ au numérateur, ce qui ne change pas sa valeur :
$$u(a+h)v(a+h)-u(a)v(a)=[u(a+h)v(a+h)-u(a+h)v(a)]+[u(a+h)v(a)-u(a)v(a)].$$

**Étape 2 — Faire apparaître deux taux d'accroissement.**
En factorisant :
$$\frac{u(a+h)v(a+h)-u(a)v(a)}{h}=\frac{u(a+h)-u(a)}{h}\,v(a+h)+u(a)\,\frac{v(a+h)-v(a)}{h}.$$
Le choix de retirer $u(a+h)v(a)$ permet donc de faire apparaître le taux d'accroissement de $u$ et celui de $v$. C'est la raison de l'étape B.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : le dénominateur $h$ disparaît par passage à la limite, pas par cette manipulation. C est fausse : aucun carré $v(a)^2$ n'apparaît dans la preuve du produit (c'est la preuve du quotient). D est fausse : on démontre ici la dérivée de $uv$, pas celle de $u+v$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour faire apparaître deux taux d'accroissement, l'un en $u$, l'autre en $v$. »`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=x^2+3$ et $v(x)=2x-1$. Alors $u'(x)=2x$ et $v'(x)=2$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=2x(2x-1)+(x^2+3) \times 2.$$
En développant : $f'(x)=4x^2-2x+2x^2+6=6x^2-2x+6$.

**Étape 3 — Évaluer en $1$ et vérifier.**
$$f'(1)=6 \times 1^2-2 \times 1+6=6-2+6=10.$$
Vérification par développement : $f(x)=2x^3-x^2+6x-3$, donc $f'(x)=6x^2-2x+6$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(1)=\boxed{10}$.`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=2x+1$ et $v(x)=x-4$. Alors $u'(x)=2$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=2(x-4)+(2x+1) \times 1.$$
En développant et en réduisant :
$$f'(x)=2x-8+2x+1=4x-7.$$

**Étape 3 — Vérification.**
En développant $f(x)=(2x+1)(x-4)=2x^2-7x-4$, on obtient $f'(x)=4x-7$. Pour $x=0$, les deux méthodes donnent $-7$.

> **Conclusion.** La dérivée réduite est $\boxed{4x-7}$.`,
    r`**Étape 1 — Vérifier la dérivabilité et nommer les fonctions.**
On pose $u(x)=x^2+1$ et $v(x)=x^2+4$. Ces fonctions sont dérivables sur $\mathbb{R}$ et $v(x) \ge 4>0$ : $f$ est dérivable sur $\mathbb{R}$. A est vraie. On a $u'(x)=2x$ et $v'(x)=2x$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{2x(x^2+4)-(x^2+1) \times 2x}{(x^2+4)^2}=\frac{2x^3+8x-2x^3-2x}{(x^2+4)^2}=\frac{6x}{(x^2+4)^2}.$$
B est vraie ; C est fausse (le numérateur est $+6x$, pas $-6x$).

**Étape 3 — Évaluer en $1$.**
$$f'(1)=\frac{6 \times 1}{(1^2+4)^2}=\frac{6}{25}.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R}$. », B : « $f'(x)=\frac{6x}{(x^2+4)^2}$ » et D : « $f'(1)=\frac{6}{25}$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=2x-3$ et $v(x)=x-2$, dérivables sur $\mathbb{R} \setminus \{2\}$. Alors $u'(x)=2$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{2(x-2)-(2x-3) \times 1}{(x-2)^2}=\frac{2x-4-2x+3}{(x-2)^2}=\frac{-1}{(x-2)^2}.$$
C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est l'opposé du bon résultat : en $x=0$, $f'(0)=\frac{-1}{4}$ alors que A donnerait $\frac14$. B n'a pas le dénominateur au carré. C vient d'une erreur de développement du numérateur. Le numérateur constant $-1$ montre que $f'(x)<0$ sur chaque intervalle de définition.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{1}{(x-2)^2}$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=x^2+ax$ et $v(x)=x-1$, dérivables sur $\mathbb{R} \setminus \{1\}$. Alors $u'(x)=2x+a$ et $v'(x)=1$.

**Étape 2 — Calculer $f'(x)$ en fonction de $a$.**
$$f'(x)=\frac{(2x+a)(x-1)-(x^2+ax) \times 1}{(x-1)^2}.$$
Développons le numérateur :
$$(2x+a)(x-1)-x^2-ax=2x^2-2x+ax-a-x^2-ax=x^2-2x-a.$$
Donc $f'(x)=\frac{x^2-2x-a}{(x-1)^2}$.

**Étape 3 — Évaluer en $0$ et résoudre.**
$$f'(0)=\frac{0^2-2 \times 0-a}{(0-1)^2}=\frac{-a}{1}=-a.$$
La condition $f'(0)=2$ donne donc $-a=2$, soit $a=-2$.

> **Conclusion.** La valeur cherchée est $a=\boxed{-2}$.`,
    r`**Étape 1 — Écrire le produit.**
On a $\frac{u}{v}=u \times \frac{1}{v}$. En appliquant la règle du produit avec $u$ et $\frac{1}{v}$ :
$$\left(u \times \frac{1}{v}\right)'=u' \times \frac{1}{v}+u \times \left(\frac{1}{v}\right)'.$$

**Étape 2 — Remplacer $\left(\frac{1}{v}\right)'$ par $-\frac{v'}{v^2}$.**
$$\left(\frac{u}{v}\right)'=\frac{u'}{v}+u \times \left(-\frac{v'}{v^2}\right)=\frac{u'}{v}-\frac{uv'}{v^2}.$$

**Étape 3 — Mettre au même dénominateur.**
En multipliant le premier terme par $\frac{v}{v}$ :
$$\frac{u'}{v}-\frac{uv'}{v^2}=\frac{u'v}{v^2}-\frac{uv'}{v^2}=\frac{u'v-uv'}{v^2}.$$
C'est la proposition C. A correspondrait à un signe $+$ entre les deux termes du numérateur, B est l'opposé du numérateur et D oublie le carré au dénominateur.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u'v-uv'}{v^2}$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=3x$ et $v(x)=x^2+9$. Ces fonctions sont dérivables sur $\mathbb{R}$ et $v(x) \ge 9>0$. Alors $u'(x)=3$ et $v'(x)=2x$.

**Étape 2 — Calculer et étudier le signe de $f'(x)$.**
$$f'(x)=\frac{3(x^2+9)-3x \times 2x}{(x^2+9)^2}=\frac{3x^2+27-6x^2}{(x^2+9)^2}=\frac{27-3x^2}{(x^2+9)^2}=\frac{3(9-x^2)}{(x^2+9)^2}.$$
Le dénominateur est strictement positif. Le numérateur $3(9-x^2)=3(3-x)(3+x)$ est positif pour $-3<x<3$, nul en $x=\pm 3$, négatif pour $|x|>3$. Ainsi $f$ croît sur $[-3\,;\,3]$ puis décroît sur $[3\,;\,+\infty[$ : le maximum est atteint en $x=3$.

**Étape 3 — Calculer le maximum.**
$$f(3)=\frac{3 \times 3}{3^2+9}=\frac{9}{18}=\frac12=0.5.$$

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{0.5}$.`,
    r`**Étape 1 — Justifier l'ajout et le retrait.**
Le taux d'accroissement de $uv$ en $a$ est $\frac{u(a+h)v(a+h)-u(a)v(a)}{h}$. En ajoutant et en retirant $u(a+h)v(a)$ au numérateur, on obtient l'égalité
$$u(a+h)v(a+h)-u(a)v(a)=[u(a+h)-u(a)]v(a+h)+u(a)[v(a+h)-v(a)].$$
La proposition A est vraie et la proposition B aussi.

**Étape 2 — Passer à la limite.**
En divisant par $h$, on fait apparaître les taux d'accroissement de $u$ et de $v$. Quand $h$ tend vers $0$ : $\frac{u(a+h)-u(a)}{h}$ tend vers $u'(a)$ et $\frac{v(a+h)-v(a)}{h}$ tend vers $v'(a)$. De plus, $v(a+h)$ tend vers $v(a)$ car $v$ est dérivable donc continue en $a$. La proposition C est vraie.

**Étape 3 — Éliminer D.**
Quand $h$ tend vers $0$, $u(a+h)$ tend vers $u(a)$ (continuité de $u$), et non vers $u'(a)$. La proposition D est fausse. On obtient alors $(uv)'(a)=u'(a)v(a)+u(a)v'(a)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On ajoute et on retire $u(a+h)v(a)$ au numérateur. », B : « On utilise l'égalité $u(a+h)v(a+h)-u(a)v(a)=[u(a+h)-u(a)]v(a+h)+u(a)[v(a+h)-v(a)]$. » et C : « On utilise le fait que $v(a+h)$ tend vers $v(a)$ quand $h$ tend vers $0$, car $v$ est dérivable donc continue en $a$. »`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=3x-1$ et $v(x)=x+1$, dérivables sur $\mathbb{R} \setminus \{-1\}$. Alors $u'(x)=3$ et $v'(x)=1$.

**Étape 2 — Calculer $f'(x)$ et simplifier le numérateur.**
$$f'(x)=\frac{3(x+1)-(3x-1) \times 1}{(x+1)^2}=\frac{3x+3-3x+1}{(x+1)^2}=\frac{4}{(x+1)^2}.$$

**Étape 3 — Étudier le signe.**
Pour tout réel $x \neq -1$, $(x+1)^2>0$ et le numérateur vaut $4>0$. Donc $f'(x)>0$ sur chacun des intervalles $]-\infty\,;\,-1[$ et $]-1\,;\,+\infty[$. La dérivée ne s'annule jamais et n'est jamais négative.

> **Conclusion.** La réponse est « positive » : la dérivée $f'(x)=\frac{4}{(x+1)^2}$ est toujours strictement positive sur chaque intervalle de définition.`,
  ],
  "1re-derivation-p4-s1": [
    r`**Étape 1 — Calculer $uv$ puis sa dérivée.**
On a $u(x)v(x)=(2x)(3x)=6x^2$. La dérivée de $6x^2$ est
$$(uv)'(x)=12x.$$

**Étape 2 — Comparer avec le produit des dérivées.**
On a $u'(x)=2$ et $v'(x)=3$, donc $u'(x)v'(x)=6$. Ce n'est pas égal à $12x$ : la dérivée n'est pas multiplicative.

**Étape 3 — Retrouver le résultat par la règle du produit.**
$$(uv)'(x)=u'(x)v(x)+u(x)v'(x)=2 \times 3x+2x \times 3=6x+6x=12x.$$
Les propositions A ($6$) et D ($12$) oublient $x$, B ($6x$) est fausse. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $12x$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=2x+1$ et $v(x)=x-3$. Alors $u'(x)=2$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du produit.**
$$(uv)'(x)=u'(x)v(x)+u(x)v'(x)=2(x-3)+(2x+1) \times 1=2x-6+2x+1=4x-5.$$

**Étape 3 — Évaluer en $0$ et vérifier.**
$$(uv)'(0)=4 \times 0-5=-5.$$
En développant $u(x)v(x)=(2x+1)(x-3)=2x^2-5x-3$, on retrouve la dérivée $4x-5$. Le résultat est cohérent.

> **Conclusion.** On obtient $(uv)'(0)=\boxed{-5}$.`,
    r`**Étape 1 — Se souvenir de la règle du produit.**
Pour $u$ et $v$ dérivables sur $I$, la règle correcte est
$$(uv)'=u'v+uv'.$$
La dérivée d'un produit n'est donc pas le produit des dérivées : l'égalité $(uv)'=u'v'$ est fausse en général.

**Étape 2 — Donner un contre-exemple.**
Prenons $u(x)=2x$ et $v(x)=3x$ sur $\mathbb{R}$. Alors $(uv)(x)=6x^2$, donc $(uv)'(x)=12x$, tandis que $u'(x)v'(x)=2 \times 3=6$. Pour $x=0$, on obtient $0$ d'un côté et $6$ de l'autre.

**Étape 3 — Conclure.**
Un seul contre-exemple suffit à montrer que l'égalité n'est pas vraie pour toutes les fonctions. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : on n'a pas toujours $(uv)'=u'v'$.`,
    r`**Étape 1 — Valider la dérivée de la somme.**
Pour $u$ et $v$ dérivables sur $I$, $(u+v)'=u'+v'$ : la proposition B est vraie, donc elle n'est pas à sélectionner.

**Étape 2 — Éliminer le produit des dérivées.**
La proposition A affirme $(uv)'=u'v'$. C'est faux : avec $u(x)=2x$ et $v(x)=3x$, $(uv)'(x)=12x$ alors que $u'v'=6$. La proposition A est fausse en général.

**Étape 3 — Éliminer les deux autres égalités.**
La proposition C affirme $\left(\frac{u}{v}\right)'=\frac{u'}{v'}$. C'est faux : avec $u(x)=x$ et $v(x)=x+1$, $\left(\frac{u}{v}\right)'(1)=\frac14$ alors que $\frac{u'(1)}{v'(1)}=1$. La proposition D, $(u+v)'=u'v+uv'$, est fausse : pour $u(x)=x$ et $v(x)=2x$, $(u+v)'(x)=3$ alors que $u'v+uv'=2x+2x=4x$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(uv)'=u'v'$ », C : « $\left(\frac{u}{v}\right)'=\frac{u'}{v'}$ » et D : « $(u+v)'=u'v+uv'$ ».`,
    r`**Étape 1 — Utiliser la formule $(u^2)'=2uu'$.**
Pour $u$ dérivable, en écrivant $u^2=u \times u$, la règle du produit donne
$$(u^2)'=u'u+uu'=2uu'.$$

**Étape 2 — Calculer $u$ et $u'$ en $1$.**
Ici $u(x)=x+2$, donc $u'(x)=1$. En $x=1$ : $u(1)=1+2=3$ et $u'(1)=1$.

**Étape 3 — Appliquer la formule et vérifier.**
$$(u^2)'(1)=2 \times u(1) \times u'(1)=2 \times 3 \times 1=6.$$
Vérification : $u^2(x)=(x+2)^2=x^2+4x+4$, dont la dérivée est $2x+4$, qui vaut $6$ en $x=1$.

> **Conclusion.** On obtient $(u^2)'(1)=\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée de $u^2$.**
On pose $u(x)=x+1$, donc $u'(x)=1$. D'après la formule $(u^2)'=2uu'$ :
$$(u^2)'(x)=2(x+1) \times 1=2(x+1).$$

**Étape 2 — Retrouver le résultat par développement.**
$u^2(x)=(x+1)^2=x^2+2x+1$, de dérivée $2x+2=2(x+1)$. Le résultat est confirmé.

**Étape 3 — Éliminer les autres propositions.**
A ($2$) est la dérivée de $2x$, pas celle de $(x+1)^2$. C ($2x+1$) vient d'une erreur dans le développement de $(x+1)^2$. D ($(x+1)^2$) recopie la fonction au lieu de sa dérivée. Seule B est correcte. Attention : la dérivée de $u^2$ n'est pas $2u'=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2(x+1)$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=x+2$ et $v(x)=2x+1$. Alors $u'(x)=1$ et $v'(x)=2$.

**Étape 2 — Appliquer la règle du quotient.**
$$\left(\frac{u}{v}\right)'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{1 \times (2x+1)-(x+2) \times 2}{(2x+1)^2}.$$
Le numérateur vaut $2x+1-2x-4=-3$, donc
$$\left(\frac{u}{v}\right)'(x)=\frac{-3}{(2x+1)^2}.$$

**Étape 3 — Évaluer en $0$.**
$$\left(\frac{u}{v}\right)'(0)=\frac{-3}{(2 \times 0+1)^2}=\frac{-3}{1}=-3.$$
Remarquons que $\frac{u'(0)}{v'(0)}=\frac12$ : la fausse formule donnerait un tout autre résultat.

> **Conclusion.** On obtient $\left(\frac{u}{v}\right)'(0)=\boxed{-3}$.`,
    r`**Étape 1 — Dériver $u^2$ par la règle du produit.**
On écrit $u^2=u \times u$. La règle du produit donne
$$(u^2)'=u' \times u+u \times u'=2uu'.$$
La bonne formule est donc $(u^2)'=2uu'$, et non $(u^2)'=2u'$.

**Étape 2 — Vérifier sur un exemple.**
Prenons $u(x)=x+1$. Alors $2uu'=2(x+1) \times 1=2x+2$, ce qui est bien la dérivée de $(x+1)^2=x^2+2x+1$. En revanche, $2u'=2$ ne correspond pas.

**Étape 3 — Conclure.**
Les réponses « 2uu' », « 2u u' », « 2uu » et « 2u u » désignent toutes le produit $2uu'$. La réponse attendue est donc « 2uu' ».

> **Conclusion.** La réponse est « 2uu' » : pour toute fonction dérivable $u$, $(u^2)'=2uu'$.`,
    r`**Étape 1 — Calculer $u'$, $v'$ et le produit $uv$.**
Avec $u(x)=x$ et $v(x)=x+1$ : $u'(x)=1$, $v'(x)=1$, donc $u'(x)v'(x)=1$ : la proposition A est vraie.
De plus $u(x)v(x)=x(x+1)=x^2+x$, donc $(uv)'(x)=2x+1$ : la proposition B est vraie.

**Étape 2 — Éliminer C.**
La proposition C affirme $(uv)'(x)=1$, ce qui est faux : la dérivée de $x^2+x$ est $2x+1$, pas $1$. On reconnaît l'erreur qui consiste à remplacer $(uv)'$ par $u'v'=1$.

**Étape 3 — Vérifier D.**
$u(x)+v(x)=x+(x+1)=2x+1$, donc $(u+v)'(x)=2$. La proposition D est vraie. On vérifie au passage que $u'v+uv'=1 \times (x+1)+x \times 1=2x+1$, qui n'est pas égal à $(u+v)'=2$ : la dérivée d'une somme n'est pas $u'v+uv'$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u'(x)v'(x)=1$ », B : « $(uv)'(x)=2x+1$ » et D : « $(u+v)'(x)=2$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=2x+1$ et $v(x)=3x-2$. Alors $u'(x)=2$ et $v'(x)=3$, donc $u'(0)v'(0)=2 \times 3=6$.

**Étape 2 — Calculer $(uv)'(0)$ avec la bonne formule.**
$$(uv)'(x)=u'(x)v(x)+u(x)v'(x)=2(3x-2)+(2x+1) \times 3=6x-4+6x+3=12x-1.$$
Ainsi $(uv)'(0)=12 \times 0-1=-1$.

**Étape 3 — Calculer la différence.**
$$(uv)'(0)-u'(0)v'(0)=-1-6=-7.$$
Vérification par développement : $u(x)v(x)=6x^2-x-2$, de dérivée $12x-1$. L'écart $7$ montre bien que $(uv)' \neq u'v'$.

> **Conclusion.** La différence vaut $\boxed{-7}$.`,
    r`**Étape 1 — Calculer $\left(\frac{u}{v}\right)'(1)$ avec la bonne formule.**
On pose $u(x)=x$, $v(x)=x+1$, donc $u'(x)=1$ et $v'(x)=1$. La règle du quotient donne
$$\left(\frac{u}{v}\right)'(x)=\frac{1 \times (x+1)-x \times 1}{(x+1)^2}=\frac{1}{(x+1)^2}.$$
En $x=1$ : $\left(\frac{u}{v}\right)'(1)=\frac{1}{(1+1)^2}=\frac14$.

**Étape 2 — Calculer la fausse formule.**
$$\frac{u'(1)}{v'(1)}=\frac{1}{1}=1.$$

**Étape 3 — Conclure.**
On obtient $\frac14$ et $1$ : les deux résultats sont différents, ce qui montre que $\left(\frac{u}{v}\right)' \neq \frac{u'}{v'}$. Seule la proposition A donne ces deux valeurs dans le bon ordre.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac14$ et $1$ ».`,
    r`**Étape 1 — Calculer $u$ et $u'$ en $1$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. En $x=1$ : $u(1)=1^2+1=2$ et $u'(1)=2 \times 1=2$.

**Étape 2 — Appliquer $(u^2)'=2uu'$.**
$$(u^2)'(1)=2 \times u(1) \times u'(1)=2 \times 2 \times 2=8.$$

**Étape 3 — Vérification.**
On a $u^2(x)=(x^2+1)^2=x^4+2x^2+1$, de dérivée $4x^3+4x$. En $x=1$, on obtient $4+4=8$. Le résultat est confirmé.

> **Conclusion.** On obtient $(u^2)'(1)=\boxed{8}$.`,
    r`**Étape 1 — Calculer $u'$.**
On pose $u(x)=2x-3$, donc $u'(x)=2$. D'après la formule $(u^2)'=2uu'$ :
$$(u^2)'(x)=2(2x-3) \times 2.$$

**Étape 2 — Développer et réduire.**
$$(u^2)'(x)=4(2x-3)=8x-12.$$

**Étape 3 — Vérification.**
En développant $u^2(x)=(2x-3)^2=4x^2-12x+9$, on obtient la dérivée $8x-12$. Pour $x=0$, les deux calculs donnent $-12$ ; pour $x=2$, ils donnent $4$. L'expression réduite est correcte.

> **Conclusion.** La dérivée réduite est $\boxed{8x-12}$.`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=2x+1$ et $v(x)=x-2$, dérivables sur $\mathbb{R} \setminus \{2\}$. Alors $u'(x)=2$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{2(x-2)-(2x+1) \times 1}{(x-2)^2}=\frac{2x-4-2x-1}{(x-2)^2}=\frac{-5}{(x-2)^2}.$$
La proposition B est vraie. A correspond à la fausse formule $\frac{u'}{v'}=\frac21=2$ et C oublie le carré au dénominateur : elles sont fausses.

**Étape 3 — Évaluer en $3$.**
$$f'(3)=\frac{-5}{(3-2)^2}=\frac{-5}{1}=-5.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $f'(x)=\frac{-5}{(x-2)^2}$ » et D : « $f'(3)=-5$ ».`,
    r`**Étape 1 — Calculer $(u+v)'(0)$.**
On a $(u+v)(x)=(x+1)+(x+2)=2x+3$, donc $(u+v)'(x)=2$ et $(u+v)'(0)=2$.

**Étape 2 — Calculer $u'(0)v(0)+u(0)v'(0)$.**
Avec $u'(x)=1$ et $v'(x)=1$ : $u'(0)v(0)+u(0)v'(0)=1 \times 2+1 \times 1=3$.

**Étape 3 — Calculer la différence.**
$$(u+v)'(0)-\big(u'(0)v(0)+u(0)v'(0)\big)=2-3=-1.$$
Cette différence non nulle illustre le fait que $(u+v)' \neq u'v+uv'$ : la formule $u'v+uv'$ est celle du produit $uv$, pas celle de la somme.

> **Conclusion.** La différence vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les deux membres.**
Ici $u(x)=v(x)=x+1$, donc $u'(x)=v'(x)=1$ et $u'(x)v'(x)=1$.
D'autre part, $(uv)(x)=(x+1)^2$, donc $(uv)'(x)=2(x+1)=2x+2$.

**Étape 2 — Résoudre l'équation.**
On cherche $x$ tel que
$$(uv)'(x)=u'(x)v'(x) \iff 2x+2=1 \iff 2x=-1 \iff x=-\frac12=-0.5.$$

**Étape 3 — Vérification.**
Pour $x=-\frac12$ : $(uv)'(-\frac12)=2 \times (-\frac12)+2=-1+2=1$ et $u'v'=1$. L'égalité est bien vérifiée en ce point. En revanche, pour $x=0$, $(uv)'(0)=2 \neq 1$ : l'égalité n'a pas lieu pour tout $x$.

> **Conclusion.** L'égalité est vraie pour $x=\boxed{-0.5}$.`,
    r`**Étape 1 — Développer la dérivée de $u^2$.**
En écrivant $u^2=u \times u$ et en appliquant la règle du produit :
$$(u^2)'=u' \times u+u \times u'=u'u+uu'.$$

**Étape 2 — Utiliser la commutativité du produit.**
Dans $\mathbb{R}$, $u'u=uu'$, donc les deux termes de la somme sont égaux :
$$u'u+uu'=uu'+uu'=2uu'.$$
La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : on n'a pas $u'=u$ pour toute fonction dérivable (par exemple $u(x)=x$ donne $u'=1$). C est fausse : la dérivée d'un produit n'est pas le produit des dérivées, et $u' \times u'$ n'est pas $2uu'$ en général. D est fausse : la dérivée de $u^2$ est $2uu'$, pas $2u'$ (pour $u(x)=x+1$, $2uu'=2x+2$ alors que $2u'=2$).

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $u'u+uu'=2uu'$ : les deux termes sont égaux et le produit est commutatif. »`,
    r`**Étape 1 — Écrire la formule du carré.**
Pour toute fonction $u$ dérivable, en écrivant $u^2=u \times u$, la règle du produit donne
$$(u^2)'=u'u+uu'=2uu'.$$

**Étape 2 — Utiliser les valeurs connues en $2$.**
On sait que $u(2)=-1$ et $u'(2)=2$. En remplaçant $x$ par $2$ dans la formule :
$$(u^2)'(2)=2 \times u(2) \times u'(2)=2 \times (-1) \times 2=-4.$$

**Étape 3 — Vérification sur un exemple.**
La fonction affine $u(x)=2x-5$ vérifie bien $u(2)=-1$ et $u'(x)=2$. Alors $u^2(x)=(2x-5)^2$, de dérivée $2 \times 2 \times (2x-5)=8x-20$. En $x=2$, on obtient $16-20=-4$, ce qui confirme le résultat.

> **Conclusion.** On obtient $(u^2)'(2)=\boxed{-4}$.`,
    r`**Étape 1 — Calculer $(u+v)'(1)$.**
On a $(u+v)(x)=x+2x=3x$, donc $(u+v)'(x)=3$ et $(u+v)'(1)=3$.

**Étape 2 — Calculer $u'(1)v(1)+u(1)v'(1)$.**
Avec $u'(x)=1$ et $v'(x)=2$ : $u(1)=1$, $v(1)=2$, donc
$$u'(1)v(1)+u(1)v'(1)=1 \times 2+1 \times 2=4.$$

**Étape 3 — Conclure.**
On obtient $(u+v)'(1)=3$ et $u'(1)v(1)+u(1)v'(1)=4$. Les deux valeurs sont différentes, ce qui illustre $(u+v)' \neq u'v+uv'$. La proposition D donne bien $3$ puis $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ et $4$ ».`,
    r`**Étape 1 — Valider A et B.**
A est la règle du produit : $(uv)'=u'v+uv'$, vraie pour $u$ et $v$ dérivables. Pour B, en écrivant $u^2=u \times u$, on obtient $(u^2)'=u'u+uu'=2uu'$, vraie pour toute fonction dérivable $u$.

**Étape 2 — Éliminer C.**
C affirme $\left(\frac{u}{v}\right)'=\frac{u'}{v'}$. C'est faux en général : avec $u(x)=x$ et $v(x)=x+1$, $\left(\frac{u}{v}\right)'(1)=\frac{1}{(1+1)^2}=\frac14$ alors que $\frac{u'(1)}{v'(1)}=1$.

**Étape 3 — Éliminer D.**
D affirme $(u+v)'=u'v+uv'$. C'est faux : $u'v+uv'$ est la dérivée du produit $uv$, pas celle de la somme. Avec $u(x)=x$ et $v(x)=2x$, $(u+v)'(x)=3$ alors que $u'v+uv'=4x$. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(uv)'=u'v+uv'$ » et B : « $(u^2)'=2uu'$ ».`,
  ],
  "1re-derivation-p5-s0": [
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = (2x+1)^5$, de la forme $u^5$ avec $u(x) = 2x+1$. La fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x) = 2$.

**Étape 2 — Appliquer la formule $(u^n)' = n\,u'\,u^{n-1}$.**
Avec $n = 5$ :
$$f'(x) = 5 \times 2 \times (2x+1)^4 = 10(2x+1)^4.$$

**Étape 3 — Vérifier.**
La puissance $u^4$ reste définie sur $\mathbb{R}$, donc $f$ est dérivable sur $\mathbb{R}$. Pour $x = 0$, on trouve $f'(0) = 10$, ce qui correspond à $5 \times 2 \times 1^4$.

> **Conclusion.** La dérivée est $\boxed{10(2x+1)^4}$.`,
    r`**Étape 1 — Identifier $u$.**
On a $f(x) = \frac{1}{x+2} = \frac{1}{u(x)}$ avec $u(x) = x+2$. Sur $]-2\,;\,+\infty[$, $u(x) > 0$ donc $u$ ne s'annule pas, et $u'(x) = 1$.

**Étape 2 — Appliquer la formule $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$.**
On obtient :
$$f'(x) = -\frac{1}{(x+2)^2}.$$

**Étape 3 — Vérifier.**
Le dénominateur $(x+2)^2$ ne s'annule pas sur $]-2\,;\,+\infty[$, et $f'(x) < 0$ sur cet intervalle, ce qui est cohérent avec la décroissance de $x \mapsto \frac{1}{x+2}$.

> **Conclusion.** La dérivée est $\boxed{-1/(x+2)^2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse du cours.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = 3x+4$. Sur $]-\frac{4}{3}\,;\,+\infty[$, on a $u(x) > 0$, donc la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ s'applique. De plus $u'(x) = 3$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = \frac{3}{2\sqrt{3x+4}}.$$

**Étape 3 — Préciser le domaine de validité.**
La formule est valable pour $x > -\frac{4}{3}$ (en $x = -\frac{4}{3}$, la racine s'annule et la fonction racine n'est pas dérivable). La racine au dénominateur ne s'annule pas sur cet intervalle ouvert.

> **Conclusion.** La dérivée est $\boxed{3/(2\sqrt{3x+4})}$.`,
    r`**Étape 1 — Écrire $f$ comme l'inverse d'une puissance.**
Sur $\mathbb{R}^*$, on a $f(x) = \frac{1}{x^3} = \frac{1}{u(x)^n}$ avec $u(x) = x$, $u'(x) = 1$ et $n = 3$.

**Étape 2 — Appliquer la formule $\left(\frac{1}{u^n}\right)' = -\frac{n\,u'}{u^{n+1}}$.**
On obtient :
$$f'(x) = -\frac{3 \times 1}{x^{3+1}} = -\frac{3}{x^4}.$$

**Étape 3 — Éliminer les autres propositions.**
A, $-\frac{3}{x^2}$, oublie un facteur $x$ au dénominateur. B a le mauvais signe : la fonction $x \mapsto \frac{1}{x^3}$ est décroissante sur $]0\,;\,+\infty[$, sa dérivée y est négative. D oublie le facteur $n = 3$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{3}{x^4}$ ».`,
    r`**Étape 1 — Calculer la dérivée de $f(x) = \sqrt{x}$.**
Ici $u(x) = x$, donc $u'(x) = 1$. Pour $x > 0$ :
$$f'(x) = \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Évaluer en $x = 4$.**
On a $\sqrt{4} = 2$, donc
$$f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{2 \times 2} = \frac{1}{4} = 0,25.$$

**Étape 3 — Vérifier.**
Le nombre $4$ appartient bien à $]0\,;\,+\infty[$, intervalle sur lequel $\sqrt{x}$ est dérivable. La valeur $\frac{1}{4}$ est cohérente avec la concavité de la racine carrée.

> **Conclusion.** On a $f'(4) = \boxed{0.25}$.`,
    r`**Étape 1 — Identifier $u$ et sa dérivée.**
On a $f(x) = (u(x))^4$ avec $u(x) = x^2+3x$. Cette fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x) = 2x+3$.

**Étape 2 — Appliquer $(u^n)' = n\,u'\,u^{n-1}$ avec $n = 4$.**
$$f'(x) = 4 \times (2x+3) \times (x^2+3x)^3 = 4(2x+3)(x^2+3x)^3.$$

**Étape 3 — Vérifier.**
La fonction $u$ est dérivable sur $\mathbb{R}$ et la puissance $u^3$ l'est aussi, donc $f$ est dérivable sur $\mathbb{R}$. On peut contrôler le degré : $f$ est de degré $8$, sa dérivée doit être de degré $7$, ce qui est le cas du produit $(2x+3)(x^2+3x)^3$.

> **Conclusion.** La dérivée est $\boxed{4(2x+3)(x^2+3x)^3}$.`,
    r`**Étape 1 — Identifier $u$ et vérifier l'hypothèse.**
On a $f(x) = \frac{1}{u(x)}$ avec $u(x) = x^2+1$. Pour tout réel $x$, $x^2+1 \ge 1 > 0$, donc $u$ ne s'annule pas sur $\mathbb{R}$. De plus $u'(x) = 2x$.

**Étape 2 — Appliquer $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$.**
$$f'(x) = -\frac{2x}{(x^2+1)^2}.$$

**Étape 3 — Vérifier.**
Le signe de $f'(x)$ est l'opposé de celui de $x$ : $f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$, ce qui est cohérent avec le fait que $f(0) = 1$ est un maximum.

> **Conclusion.** La dérivée est $\boxed{-2x/(x^2+1)^2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse $u > 0$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = x^2+9$. Pour tout réel $x$, $x^2+9 \ge 9 > 0$, donc $u > 0$ sur $\mathbb{R}$ et $u'(x) = 2x$.

**Étape 2 — Appliquer $(\sqrt u)' = \frac{u'}{2\sqrt u}$.**
$$f'(x) = \frac{2x}{2\sqrt{x^2+9}} = \frac{x}{\sqrt{x^2+9}}.$$

**Étape 3 — Vérifier.**
La simplification par $2$ est licite car le numérateur et le dénominateur sont divisés par $2$. Le dénominateur $\sqrt{x^2+9}$ ne s'annule jamais, donc $f$ est dérivable sur $\mathbb{R}$.

> **Conclusion.** La dérivée est $\boxed{x/\sqrt{x^2+9}}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Avec $u(x) = x^2+7 > 0$ sur $\mathbb{R}$ et $u'(x) = 2x$, la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ donne :
$$f'(x) = \frac{2x}{2\sqrt{x^2+7}} = \frac{x}{\sqrt{x^2+7}}.$$

**Étape 2 — Évaluer en $x = 3$.**
On a $3^2+7 = 9+7 = 16$, donc $\sqrt{16} = 4$, puis
$$f'(3) = \frac{3}{4} = 0,75.$$

**Étape 3 — Vérifier.**
Le réel $3$ est bien dans $\mathbb{R}$, domaine de dérivabilité de $f$. La valeur $\frac{3}{4}$ est positive, cohérent avec $f$ croissante pour $x > 0$.

> **Conclusion.** On a $f'(3) = \boxed{0.75}$.`,
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = \frac{1}{(2x-1)^2} = \frac{1}{u(x)^2}$ avec $u(x) = 2x-1$, $u'(x) = 2$ et $n = 2$. Sur $\mathbb{R}\setminus\{\frac{1}{2}\}$, $u$ ne s'annule pas.

**Étape 2 — Appliquer $\left(\frac{1}{u^n}\right)' = -\frac{n\,u'}{u^{n+1}}$.**
$$f'(x) = -\frac{2 \times 2}{(2x-1)^{2+1}} = -\frac{4}{(2x-1)^3}.$$

**Étape 3 — Éliminer les autres propositions.**
B oublie le facteur $u' = 2$ : c'est faux. C a un signe positif, alors que la dérivée de $\frac{1}{u^2}$ est négative dès que $u' > 0$ : c'est faux. D laisse exposant $2$ au dénominateur au lieu de $3$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{4}{(2x-1)^3}$ ».`,
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = \frac{1}{(x^2+1)^2} = \frac{1}{u(x)^n}$ avec $u(x) = x^2+1$, qui ne s'annule pas sur $\mathbb{R}$, $u'(x) = 2x$ et $n = 2$.

**Étape 2 — Appliquer $-\frac{n\,u'}{u^{n+1}}$.**
$$f'(x) = -\frac{2 \times 2x}{(x^2+1)^{2+1}} = -\frac{4x}{(x^2+1)^3}.$$

**Étape 3 — Vérifier.**
On peut aussi voir $f = (u^{-1})^2$ avec $u^{-1} = \frac{1}{u}$, mais le calcul direct par la formule de $\frac{1}{u^n}$ est le plus rapide. Le signe de $f'$ est l'opposé de celui de $x$, ce qui est cohérent avec un maximum de $f$ en $0$.

> **Conclusion.** La dérivée est $\boxed{-4x/(x^2+1)^3}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = 5x+1 > 0$ pour $x > -\frac{1}{5}$ et $u'(x) = 5$. Ainsi
$$f'(x) = \frac{5}{2\sqrt{5x+1}}.$$

**Étape 2 — Évaluer en $x = 3$.**
On a $5 \times 3 + 1 = 16$, donc $\sqrt{16} = 4$, puis
$$f'(3) = \frac{5}{2 \times 4} = \frac{5}{8} = 0,625.$$

**Étape 3 — Vérifier.**
Le réel $3$ vérifie $x > -\frac{1}{5}$ : la dérivée existe bien en $3$. La valeur $\frac{5}{8}$ est positive, cohérente avec la croissance de $f$ sur son domaine.

> **Conclusion.** On a $f'(3) = \boxed{0.625}$.`,
    r`**Étape 1 — Déterminer le domaine de définition.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = x^2-4$. La racine est définie lorsque $u(x) \ge 0$, c'est-à-dire $x \le -2$ ou $x \ge 2$. Ainsi $f$ est définie sur $]-\infty\,;\,-2] \cup [2\,;\,+\infty[$.

**Étape 2 — Appliquer la condition de dérivabilité.**
La formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ exige $u(x) > 0$, donc $x^2-4 > 0$, soit $x \in ]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$. De plus $u'(x) = 2x$ ne pose pas de problème sur cet ensemble.

**Étape 3 — Éliminer les autres propositions et vérifier aux bornes.**
En $x = 2$ ou $x = -2$, $u$ s'annule et $\sqrt u$ n'est pas dérivable (comme $\sqrt{x}$ en $0$) : D est donc fausse. A et C ne correspondent même pas au domaine de définition. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \frac{1}{u(x)}$ avec $u(x) = x^2+3 > 0$ sur $\mathbb{R}$ et $u'(x) = 2x$. Donc
$$f'(x) = -\frac{2x}{(x^2+3)^2}.$$

**Étape 2 — Évaluer en $x = 1$.**
On obtient
$$f'(1) = -\frac{2 \times 1}{(1^2+3)^2} = -\frac{2}{4^2} = -\frac{2}{16} = -\frac{1}{8} = -0,125.$$

**Étape 3 — Vérifier.**
Le réel $1$ est dans $\mathbb{R}$, où $u$ ne s'annule pas. La valeur est négative, cohérent avec la décroissance de $f$ sur $[0\,;\,+\infty[$.

> **Conclusion.** On a $f'(1) = \boxed{-0.125}$.`,
    r`**Étape 1 — Vérifier les deux premières formules.**
A : si $u$ est dérivable et ne s'annule pas sur $I$, alors $\frac{1}{u}$ est dérivable sur $I$ et $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$ : c'est la formule du cours, A est vraie. B : si $u$ est dérivable et strictement positive sur $I$, alors $\sqrt u$ est dérivable sur $I$ et $(\sqrt u)' = \frac{u'}{2\sqrt u}$ : B est vraie.

**Étape 2 — Examiner C.**
La formule $(u^n)' = n\,u'\,u^{n-1}$ ne demande aucune condition de signe sur $u$ : elle est valable pour toute fonction $u$ dérivable et tout entier $n \ge 1$. Par exemple avec $u(x) = x$ et $n = 2$, on obtient $(x^2)' = 2x$, ce qui ne nécessite pas $x > 0$. C est fausse.

**Étape 3 — Vérifier D.**
Pour $u(x) = x$ sur $\mathbb{R}^*$ et $n \ge 2$, $u' = 1$ et $u \neq 0$, donc $\left(\frac{1}{x^n}\right)' = -\frac{n}{x^{n+1}}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ est dérivable et ne s'annule pas sur $I$, alors $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$ sur $I$. », la proposition B : « Si $u$ est dérivable et $u > 0$ sur $I$, alors $(\sqrt u)' = \frac{u'}{2\sqrt u}$ sur $I$. » et la proposition D : « Sur $\mathbb{R}^*$, la dérivée de $\frac{1}{x^n}$ est $-\frac{n}{x^{n+1}}$ pour tout entier $n \ge 2$. ».`,
    r`**Étape 1 — Écrire la décomposition $u^{n+1} = u^n \cdot u$.**
Pour passer du rang $n$ au rang $n+1$, on utilise la règle du produit avec les fonctions dérivables $u^n$ et $u$ :
$$(u^{n+1})' = (u^n \cdot u)' = (u^n)' \cdot u + u^n \cdot u'.$$

**Étape 2 — Utiliser l'hypothèse de récurrence.**
Si $(u^n)' = n\,u'\,u^{n-1}$, alors en remplaçant :
$$(u^{n+1})' = n\,u'\,u^{n-1}\cdot u + u^n\cdot u' = n\,u'\,u^n + u'\,u^n = (n+1)\,u'\,u^n.$$
On obtient bien la formule au rang $n+1$.

**Étape 3 — Éliminer les autres propositions.**
A additionne deux fois le même terme sans utiliser correctement la règle du produit : c'est faux. B correspondrait à la dérivée de $u^2$ et non de $u^{n+1}$ en général : c'est faux. C donne l'exposant $n-1$ au lieu de $n$ : c'est faux. Seule D détaille correctement le calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $(u^{n+1})' = (u^n \cdot u)' = n\,u'\,u^{n-1}\cdot u + u^n\cdot u' = (n+1)\,u'\,u^n$ ».`,
    r`**Étape 1 — Vérifier que $u$ ne s'annule pas.**
On a $f(x) = \frac{1}{u(x)^3}$ avec $u(x) = x^2+2x+2$. Or $x^2+2x+2 = (x+1)^2+1 \ge 1 > 0$ pour tout réel $x$, donc $u$ ne s'annule pas sur $\mathbb{R}$. De plus $u'(x) = 2x+2$.

**Étape 2 — Appliquer $\left(\frac{1}{u^n}\right)' = -\frac{n\,u'}{u^{n+1}}$ avec $n = 3$.**
$$f'(x) = -\frac{3(2x+2)}{(x^2+2x+2)^4} = -\frac{6(x+1)}{(x^2+2x+2)^4}.$$

**Étape 3 — Vérifier.**
La factorisation $3(2x+2) = 6(x+1)$ simplifie l'écriture. Le signe de $f'$ est l'opposé de celui de $x+1$, ce qui est cohérent avec un maximum de $f$ en $x = -1$.

> **Conclusion.** La dérivée est $\boxed{-6(x+1)/(x^2+2x+2)^4}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = ax+1$ et $u'(x) = a$. Pour $x > -\frac{1}{a}$ (ce qui est le cas autour de $0$ puisque $a > 0$ et $u(0) = 1 > 0$) :
$$f'(x) = \frac{a}{2\sqrt{ax+1}}.$$

**Étape 2 — Évaluer en $x = 0$.**
On obtient
$$f'(0) = \frac{a}{2\sqrt{1}} = \frac{a}{2}.$$

**Étape 3 — Résoudre $f'(0) = 3$.**
L'équation $\frac{a}{2} = 3$ donne $a = 6$. Vérification : pour $a = 6$, $f(x) = \sqrt{6x+1}$ et $f'(x) = \frac{6}{2\sqrt{6x+1}}$, donc $f'(0) = \frac{6}{2} = 3$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Dériver $f(x) = \frac{1}{x^n}$.**
Sur $\mathbb{R}^*$, on applique $\left(\frac{1}{u^n}\right)' = -\frac{n\,u'}{u^{n+1}}$ avec $u(x) = x$, $u'(x) = 1$ et $n \ge 2$ :
$$f'(x) = -\frac{n \times 1}{x^{n+1}} = -\frac{n}{x^{n+1}}.$$
A est donc vraie.

**Étape 2 — Vérifier B et D.**
B : en $x = 1$, $f'(1) = -\frac{n}{1^{n+1}} = -n$ : B est vraie. D : pour $n = 2$, la formule donne $f'(x) = -\frac{2}{x^3}$ ; en $x = -1$, $f'(-1) = -\frac{2}{(-1)^3} = -\frac{2}{-1} = 2$ : D est vraie.

**Étape 3 — Réfuter C.**
C affirme $f'(-1) = n$ pour tout $n \ge 2$. Or $f'(-1) = -\frac{n}{(-1)^{n+1}}$. Pour $n = 2$, on obtient $2$ ; mais pour $n = 3$, $(-1)^4 = 1$, donc $f'(-1) = -3 \neq 3$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x \neq 0$, $f'(x) = -\frac{n}{x^{n+1}}$. », la proposition B : « $f'(1) = -n$. » et la proposition D : « Pour $n = 2$, $f'(x) = -\frac{2}{x^3}$ et $f'(-1) = 2$. ».`,
    r`**Étape 1 — Vérifier l'hypothèse $u > 0$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = x^2-6x+13$. La forme canonique donne $u(x) = (x-3)^2+4 \ge 4 > 0$ pour tout réel $x$. Ainsi $f$ est dérivable sur $\mathbb{R}$ et $u'(x) = 2x-6$.

**Étape 2 — Calculer $f'(x)$.**
$$f'(x) = \frac{2x-6}{2\sqrt{x^2-6x+13}} = \frac{x-3}{\sqrt{x^2-6x+13}}.$$

**Étape 3 — Résoudre $f'(x) = 0$.**
Le dénominateur $\sqrt{x^2-6x+13}$ est toujours strictement positif, donc $f'(x) = 0$ équivaut à $x-3 = 0$, soit $x = 3$. Vérification : en $x = 3$, $u(3) = 4$ et $f'(3) = \frac{0}{2} = 0$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "1re-derivation-p5-s1": [
    r`**Étape 1 — Identifier la fonction extérieure et la fonction affine intérieure.**
La fonction $f$ est de la forme $g(ax+b)$ avec $a = 3$ et $b = -2$. La fonction intérieure est $u(x) = 3x-2$, de dérivée $u'(x) = 3$.

**Étape 2 — Appliquer la formule $(g(ax+b))' = a \times g'(ax+b)$.**
On dérive l'extérieur $g$ en laissant l'intérieur $3x-2$ intact, puis on multiplie par la dérivée de l'intérieur, qui vaut $a = 3$ :
$$f'(x) = 3\,g'(3x-2).$$

**Étape 3 — Éliminer les autres propositions.**
B oublie de multiplier par $a = 3$ : c'est faux. C modifie l'intérieur en $3x$ au lieu de $3x-2$ : c'est faux. D divise par $3$ au lieu de multiplier : c'est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $3g'(3x-2)$ ».`,
    r`**Étape 1 — Identifier $g$ et l'intérieur affine.**
On a $f(x) = (4x-3)^3$. Posons $u(x) = 4x-3$ et $g(t) = t^3$. Alors $f = g \circ u$ et $u'(x) = 4$, $g'(t) = 3t^2$.

**Étape 2 — Appliquer la formule de la composée affine.**
$$f'(x) = 4 \times g'(4x-3) = 4 \times 3(4x-3)^2 = 12(4x-3)^2.$$

**Étape 3 — Vérifier.**
On peut aussi appliquer directement $(u^n)' = n\,u'\,u^{n-1}$ avec $n = 3$ : $3 \times 4 \times (4x-3)^2 = 12(4x-3)^2$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La dérivée est $\boxed{12(4x-3)^2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = 5x+3$. Pour $x > -\frac{3}{5}$, on a $u(x) > 0$, donc la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ s'applique. Ici $u'(x) = 5$.

**Étape 2 — Calculer $f'(x)$.**
$$f'(x) = \frac{5}{2\sqrt{5x+3}}.$$

**Étape 3 — Préciser le domaine de validité.**
La fonction $f$ est définie sur $\left[-\frac{3}{5}\,;\,+\infty\right[$ mais dérivable seulement sur $\left]-\frac{3}{5}\,;\,+\infty\right[$ : en $x = -\frac{3}{5}$, la quantité sous la racine s'annule et la racine n'est pas dérivable en $0$.

> **Conclusion.** La dérivée est $\boxed{5/(2\sqrt{5x+3})}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = (2x+1)^4$. Avec $u(x) = 2x+1$, $u'(x) = 2$ et $n = 4$ :
$$f'(x) = 4 \times 2 \times (2x+1)^3 = 8(2x+1)^3.$$

**Étape 2 — Évaluer en $x = 1$.**
On a $2 \times 1 + 1 = 3$, donc
$$f'(1) = 8 \times 3^3 = 8 \times 27 = 216.$$

**Étape 3 — Vérifier.**
Le réel $1$ est bien dans $\mathbb{R}$, domaine de dérivabilité de $f$. La valeur $216$ est positive, ce qui est cohérent avec la croissance de $f$ sur $[-\frac{1}{2}\,;\,+\infty[$.

> **Conclusion.** On a $f'(1) = \boxed{216}$.`,
    r`**Étape 1 — Identifier $a$ dans l'expression affine.**
Pour $f(x) = g(4x-7)$, l'intérieur est $u(x) = 4x-7$. C'est une fonction affine de coefficient directeur $a = 4$.

**Étape 2 — Appliquer la formule du cours.**
La dérivée de $x \mapsto g(ax+b)$ est $a \times g'(ax+b)$. Ici $a = 4$, donc
$$f'(x) = 4\,g'(4x-7).$$

**Étape 3 — Conclure sur le facteur.**
Il faut donc multiplier $g'(4x-7)$ par $4$ pour obtenir $f'(x)$. On ne confondra pas avec l'ajout de $b = -7$, qui ne joue aucun rôle dans la dérivation.

> **Conclusion.** La réponse est « 4 ».`,
    r`**Étape 1 — Identifier la fonction extérieure.**
On a $f(x) = \frac{1}{3x+2}$. Posons $u(x) = 3x+2$ et $g(t) = \frac{1}{t}$. Sur $\mathbb{R}\setminus\{-\frac{2}{3}\}$, $u(x) \neq 0$ et $u'(x) = 3$.

**Étape 2 — Appliquer la formule.**
Comme $g'(t) = -\frac{1}{t^2}$, la formule $(g(ax+b))' = a\,g'(ax+b)$ donne :
$$f'(x) = 3 \times \left(-\frac{1}{(3x+2)^2}\right) = -\frac{3}{(3x+2)^2}.$$

**Étape 3 — Vérifier.**
On retrouve aussi $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2} = -\frac{3}{(3x+2)^2}$. Le signe est négatif sur chaque intervalle du domaine, ce qui est cohérent avec la décroissance de $f$.

> **Conclusion.** La dérivée est $\boxed{-3/(3x+2)^2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse $u > 0$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = 3-4x$. Pour $x < \frac{3}{4}$, on a $3-4x > 0$, donc la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ s'applique. Ici $u'(x) = -4$.

**Étape 2 — Calculer $f'(x)$.**
$$f'(x) = \frac{-4}{2\sqrt{3-4x}} = -\frac{2}{\sqrt{3-4x}}.$$

**Étape 3 — Vérifier le signe.**
Le coefficient $a = -4$ est négatif : $f$ est décroissante sur $\left]-\infty\,;\,\frac{3}{4}\right[$, ce qui est cohérent avec $f'(x) < 0$. La formule n'est valable que pour $x < \frac{3}{4}$ (et non en $\frac{3}{4}$).

> **Conclusion.** La dérivée est $\boxed{-2/\sqrt{3-4x}}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \frac{1}{u(x)}$ avec $u(x) = 5x-4$, donc $u'(x) = 5$. Sur $\mathbb{R}\setminus\{\frac{4}{5}\}$ :
$$f'(x) = -\frac{5}{(5x-4)^2}.$$

**Étape 2 — Évaluer en $x = 1$.**
On a $5 \times 1 - 4 = 1$, donc
$$f'(1) = -\frac{5}{1^2} = -5.$$

**Étape 3 — Vérifier.**
Le réel $1$ n'annule pas $5x-4$, donc $f$ est bien dérivable en $1$. La valeur négative est cohérente avec la décroissance de $f$ sur chaque intervalle de son domaine.

> **Conclusion.** On a $f'(1) = \boxed{-5}$.`,
    r`**Étape 1 — Identifier $g$ et $a$.**
On a $f(x) = (2-5x)^3$. Posons $u(x) = 2-5x$ et $g(t) = t^3$. Alors $a = -5$ et $g'(t) = 3t^2$.

**Étape 2 — Appliquer la formule $(g(ax+b))' = a\,g'(ax+b)$.**
$$f'(x) = (-5) \times 3(2-5x)^2 = -15(2-5x)^2.$$

**Étape 3 — Éliminer les autres propositions.**
A oublie le signe négatif de $a = -5$ : c'est faux. C oublie le facteur $3$ venant de la dérivation de la puissance : c'est faux. D laisse l'exposant $3$ au lieu de $2$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $-15(2-5x)^2$ ».`,
    r`**Étape 1 — Rappeler les conditions de dérivabilité.**
Pour $\sqrt u$, il faut $u > 0$ sur l'intervalle considéré. Pour $\frac{1}{u}$, il faut $u \neq 0$ sur l'intervalle considéré. Les fonctions polynômes et $x^2+1$ sont dérivables partout.

**Étape 2 — Examiner chaque fonction.**
- A : pour $x > 2$, $3x-6 > 0$, donc $\sqrt{3x-6}$ est dérivable sur $]2\,;\,+\infty[$ : A est vraie.
- B : sur $\left[\frac{1}{2}\,;\,+\infty\right[$, la quantité $2x-1$ s'annule en $x = \frac{1}{2}$. La fonction racine n'est pas dérivable en $0$, donc $f$ n'est pas dérivable en $\frac{1}{2}$ : B est fausse.
- C : sur $]3\,;\,+\infty[$, $x-3 \neq 0$, donc $\frac{1}{x-3}$ est dérivable sur cet intervalle : C est vraie.
- D : pour tout réel $x$, $x^2+1 \ge 1 > 0$, donc $\frac{1}{x^2+1}$ est dérivable sur $\mathbb{R}$ : D est vraie.

**Étape 3 — Conclure.**
Les fonctions dérivables sur l'intervalle indiqué sont celles des propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = \sqrt{3x-6}$ sur $]2\,;\,+\infty[$ », la proposition C : « $f(x) = \frac{1}{x-3}$ sur $]3\,;\,+\infty[$ » et la proposition D : « $f(x) = \frac{1}{x^2+1}$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Identifier $g$ et l'intérieur affine.**
On a $f(x) = \frac{1}{(3-2x)^2} = (3-2x)^{-2}$. Posons $u(x) = 3-2x$ et $g(t) = \frac{1}{t^2} = t^{-2}$. Alors $a = -2$ et $g'(t) = -2t^{-3} = -\frac{2}{t^3}$.

**Étape 2 — Appliquer la formule de la composée affine.**
$$f'(x) = (-2) \times g'(3-2x) = (-2) \times \left(-\frac{2}{(3-2x)^3}\right) = \frac{4}{(3-2x)^3}.$$

**Étape 3 — Vérifier.**
On peut aussi utiliser $\left(\frac{1}{u^2}\right)' = -\frac{2u'}{u^3}$ avec $u' = -2$ : $-\frac{2(-2)}{(3-2x)^3} = \frac{4}{(3-2x)^3}$. Les deux signes négatifs se compensent, le résultat est positif.

> **Conclusion.** La dérivée est $\boxed{4/(3-2x)^3}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = (2x-3)^5$. Avec $u(x) = 2x-3$, $u'(x) = 2$ et $n = 5$ :
$$f'(x) = 5 \times 2 \times (2x-3)^4 = 10(2x-3)^4.$$

**Étape 2 — Résoudre $f'(x) = 0$.**
Le facteur $10$ est non nul, donc $f'(x) = 0$ équivaut à $(2x-3)^4 = 0$, c'est-à-dire $2x-3 = 0$.

**Étape 3 — Conclure.**
On obtient $x = \frac{3}{2} = 1,5$. La dérivée est d'ailleurs positive ou nulle partout (puissance quatrième), et elle s'annule uniquement en ce point.

> **Conclusion.** La valeur cherchée est $\boxed{1.5}$.`,
    r`**Étape 1 — Déterminer le domaine de définition de $f$.**
On a $f(x) = \sqrt{4-3x}$. La racine est définie lorsque $4-3x \ge 0$, c'est-à-dire $3x \le 4$, soit $x \le \frac{4}{3}$. Ainsi $f$ est définie sur $\left]-\infty\,;\,\frac{4}{3}\right]$.

**Étape 2 — Appliquer la condition de dérivabilité.**
La formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ exige $u(x) > 0$, donc $4-3x > 0$, soit $x < \frac{4}{3}$. La fonction $f$ est donc dérivable sur $\left]-\infty\,;\,\frac{4}{3}\right[$.

**Étape 3 — Éliminer les autres propositions.**
A inclut la borne $\frac{4}{3}$ où la racine s'annule et où $f$ n'est pas dérivable : c'est faux. B est du mauvais côté de la borne (pour $x > \frac{4}{3}$, $4-3x < 0$ et $f$ n'est même pas définie). C est faux car $f$ n'est pas définie sur tout $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,\frac{4}{3}[$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \frac{1}{u(x)}$ avec $u(x) = 4x-3$ et $u'(x) = 4$. Sur $\mathbb{R}\setminus\{\frac{3}{4}\}$ :
$$f'(x) = -\frac{4}{(4x-3)^2}.$$

**Étape 2 — Évaluer en $x = 2$.**
On a $4 \times 2 - 3 = 5$, donc
$$f'(2) = -\frac{4}{5^2} = -\frac{4}{25} = -0,16.$$

**Étape 3 — Vérifier.**
Le réel $2$ n'annule pas $4x-3$, donc $f$ est dérivable en $2$. La valeur $-0,16$ est bien négative, cohérente avec la décroissance de $f$ sur $]\frac{3}{4}\,;\,+\infty[$.

> **Conclusion.** On a $f'(2) = \boxed{-0.16}$.`,
    r`**Étape 1 — Dériver $f(x) = g(2x+1)$.**
La fonction intérieure est $u(x) = 2x+1$, de dérivée $u'(x) = 2$. La formule $(g(ax+b))' = a\,g'(ax+b)$ donne
$$f'(x) = 2\,g'(2x+1).$$
A est donc vraie et B est fausse (il manque le facteur $2$).

**Étape 2 — Vérifier C.**
En $x = 0$, on a $f'(0) = 2\,g'(2 \times 0 + 1) = 2\,g'(1)$. Si $g'(1) = 5$, alors $f'(0) = 2 \times 5 = 10$. C est vraie.

**Étape 3 — Vérifier D.**
Si $g$ est croissante sur $\mathbb{R}$, alors pour $x_1 < x_2$, on a $2x_1+1 < 2x_2+1$, donc $g(2x_1+1) \le g(2x_2+1)$ : $f$ est croissante sur $\mathbb{R}$. On peut aussi voir que $f'(x) = 2g'(2x+1) \ge 0$ lorsque $g$ est dérivable et croissante. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x) = 2\,g'(2x+1)$. », la proposition C : « Si $g'(1) = 5$, alors $f'(0) = 10$. » et la proposition D : « Si $g$ est croissante sur $\mathbb{R}$, alors $f$ est croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Rappeler les conditions de dérivabilité.**
La formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ exige $u > 0$ sur l'intervalle considéré : en un point où $u$ s'annule, la fonction $\sqrt u$ n'est pas dérivable. La formule $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$ exige $u \neq 0$.

**Étape 2 — Examiner les deux premières affirmations.**
Pour $f(x) = \sqrt{2x+3}$, la quantité sous la racine vaut $0$ en $x = -\frac{3}{2}$. La fonction $f$ n'est donc pas dérivable en $-\frac{3}{2}$ (elle n'est même pas définie à gauche de ce point) : A est fausse. En revanche, pour $x > -\frac{3}{2}$, on a $2x+3 > 0$, donc $f$ est dérivable sur $\left]-\frac{3}{2}\,;\,+\infty\right[$ : B est vraie.

**Étape 3 — Examiner les deux dernières affirmations.**
Pour $f(x) = \frac{1}{3x-1}$, le dénominateur s'annule en $x = \frac{1}{3}$, et seulement en ce point. La fonction est donc dérivable sur $\mathbb{R}\setminus\{\frac{1}{3}\}$ : C est vraie. Pour $f(x) = \frac{1}{(x-1)^2}$, la fonction n'est pas définie en $x = 1$ (division par $0$), donc elle n'y est pas dérivable : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La fonction $f(x) = \sqrt{2x+3}$ est dérivable sur $\left]-\frac{3}{2}\,;\,+\infty\right[$. » et la proposition C : « La fonction $f(x) = \frac{1}{3x-1}$ est dérivable sur $\mathbb{R} \setminus \left\{\frac{1}{3}\right\}$. ».`,
    r`**Étape 1 — Exprimer $f'(x)$ à l'aide de $g'$.**
On a $f(x) = g(5-2x)$, de la forme $g(ax+b)$ avec $a = -2$ et $b = 5$. Donc
$$f'(x) = -2\,g'(5-2x).$$

**Étape 2 — Évaluer en $x = 1$.**
On a $5 - 2 \times 1 = 3$, donc
$$f'(1) = -2\,g'(3).$$
L'énoncé donne $g'(3) = -2$ (la valeur $g'(1) = 4$ est une donnée inutile ici).

**Étape 3 — Calculer et vérifier.**
$$f'(1) = -2 \times (-2) = 4.$$
Le produit de deux nombres négatifs est positif ; le résultat est cohérent.

> **Conclusion.** On a $f'(1) = \boxed{4}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = (ax+1)^3$. Posons $u(x) = ax+1$ et $g(t) = t^3$. Alors $u'(x) = a$ et $g'(t) = 3t^2$, donc
$$f'(x) = a \times 3(ax+1)^2 = 3a(ax+1)^2.$$

**Étape 2 — Évaluer en $x = 0$.**
On a $f'(0) = 3a(a \times 0 + 1)^2 = 3a \times 1^2 = 3a$.

**Étape 3 — Résoudre $f'(0) = 6$.**
L'équation $3a = 6$ donne $a = 2$, qui est bien non nul. Vérification : pour $a = 2$, $f(x) = (2x+1)^3$ et $f'(x) = 6(2x+1)^2$, donc $f'(0) = 6$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier $g$ et l'intérieur affine.**
On a $f(x) = \frac{1}{(5-2x)^3} = (5-2x)^{-3}$. Posons $u(x) = 5-2x$ et $g(t) = t^{-3} = \frac{1}{t^3}$. Alors $a = -2$ et $g'(t) = -3t^{-4} = -\frac{3}{t^4}$.

**Étape 2 — Appliquer la formule de la composée affine.**
$$f'(x) = (-2) \times \left(-\frac{3}{(5-2x)^4}\right) = \frac{6}{(5-2x)^4}.$$

**Étape 3 — Vérifier.**
Avec la formule $\left(\frac{1}{u^3}\right)' = -\frac{3u'}{u^4}$ et $u' = -2$, on obtient $-\frac{3 \times (-2)}{(5-2x)^4} = \frac{6}{(5-2x)^4}$, ce qui confirme le résultat. Le dénominateur ne s'annule pas sur $\mathbb{R}\setminus\{\frac{5}{2}\}$.

> **Conclusion.** La dérivée est $\boxed{6/(5-2x)^4}$.`,
    r`**Étape 1 — Relier le coefficient directeur à un nombre dérivé.**
Le coefficient directeur de la tangente à la courbe de $g$ au point d'abscisse $3$ est $g'(3)$. L'énoncé donne donc $g'(3) = 4$.

**Étape 2 — Calculer $f'(1)$.**
On a $f(x) = g(2x+1)$, de la forme $g(ax+b)$ avec $a = 2$ et $b = 1$. Ainsi
$$f'(x) = 2\,g'(2x+1).$$
En $x = 1$, on a $2 \times 1 + 1 = 3$, donc
$$f'(1) = 2\,g'(3) = 2 \times 4 = 8.$$

**Étape 3 — Éliminer les autres propositions et vérifier.**
Le coefficient directeur cherché est $f'(1) = 8$. A, $4$, oublie le facteur $a = 2$ ; B, $2$, ne correspond qu'au facteur $a$ ; D, $16$, multiplierait deux fois par $2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
  ],
  "1re-derivation-p6-s0": [
    r`**Étape 1 — Rappeler les quatre temps de la démarche.**
La méthode fiable consiste à : 1. repérer la forme de l'expression (somme, produit, quotient, puissance, racine, composée affine) ; 2. nommer les blocs $u$, $v$ et écrire $u'$, $v'$ séparément ; 3. appliquer la formule ; 4. vérifier l'ensemble de validité et la cohérence du résultat.

**Étape 2 — Identifier la première étape.**
Avant tout calcul, il faut savoir à quelle forme on a affaire : c'est la proposition C. En effet, on ne dérive pas un produit comme une somme ni comme un quotient.

**Étape 3 — Éliminer les autres propositions.**
A correspond à la vérification, c'est-à-dire au quatrième temps. B est le deuxième temps : on nomme les blocs après avoir reconnu la forme. D est contraire à la démarche : la formule se choisit précisément après le repérage de la forme.

> **Conclusion.** La bonne réponse est la proposition C : « Repérer la forme de l'expression : somme, produit, quotient, puissance, racine ou composée affine. »`,
    r`**Étape 1 — Développer d'abord.**
Le facteur $x(3x-1)^2$ invite à développer avant de dériver. On a $(3x-1)^2=9x^2-6x+1$, donc
$$f(x)=x(9x^2-6x+1)=9x^3-6x^2+x.$$

**Étape 2 — Dériver l'expression développée.**
La dérivée terme à terme donne
$$f'(x)=27x^2-12x+1.$$

**Étape 3 — Évaluer en $1$ et vérifier.**
$$f'(1)=27 \times 1^2-12 \times 1+1=27-12+1=16.$$
On contrôle en $x=0$ : la règle du produit donne $f'(0)=(3 \times 0-1)^2+0=1$, ce qui correspond bien au terme constant de $27x^2-12x+1$.

> **Conclusion.** On obtient $f'(1)=\boxed{16}$.`,
    r`**Étape 1 — Nommer les blocs.**
On pose $u(x)=x+2$ et $v(x)=x^2-x+3$. Alors $u'(x)=1$ et $v'(x)=2x-1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1 \times (x^2-x+3)+(x+2)(2x-1).$$
On développe : $(x+2)(2x-1)=2x^2-x+4x-2=2x^2+3x-2$, donc
$$f'(x)=x^2-x+3+2x^2+3x-2=3x^2+2x+1.$$

**Étape 3 — Vérifier en développant.**
$f(x)=x^3-x^2+3x+2x^2-2x+6=x^3+x^2+x+6$, donc $f'(x)=3x^2+2x+1$. Les deux méthodes concordent.

> **Conclusion.** La dérivée réduite est $\boxed{3x^2+2x+1}$.`,
    r`**Étape 1 — Nommer $u$, $v$ et leurs dérivées.**
On pose $u(x)=3x-1$ et $v(x)=x+2$. Alors $u'(x)=3$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{3(x+2)-(3x-1) \times 1}{(x+2)^2}.$$
Le numérateur vaut $3x+6-3x+1=7$, donc
$$f'(x)=\frac{7}{(x+2)^2}.$$
C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A vient d'une erreur de signe dans le numérateur : $3x+6-3x-1=5$ au lieu de $7$. C oublie de mettre le dénominateur au carré. D ne correspond à aucun calcul correct du numérateur. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{7}{(x+2)^2}$ ».`,
    r`**Étape 1 — Se rappeler le conseil de rédaction.**
Pour conclure un calcul de dérivée, on écrit : « donc $f$ est dérivable sur $I$ et $f'(x)=\ldots$ pour tout $x$ de $I$ ». Le mot qui manque est donc « dérivable ».

**Étape 2 — Pourquoi préciser l'intervalle avant la formule.**
La formule de dérivation n'a de sens que sur un ensemble où $f$ est dérivable. Par exemple, pour $f(x)=\frac1x$, on écrit que $f$ est dérivable sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$, et que $f'(x)=-\frac{1}{x^2}$. Les barèmes accordent plusieurs points à cette seule justification.

**Étape 3 — Exemple complet.**
Pour $f(x)=x^2$ définie sur $\mathbb{R}$ : « donc $f$ est dérivable sur $\mathbb{R}$ et $f'(x)=2x$ pour tout $x \in \mathbb{R}$ ».

> **Conclusion.** La réponse est « dérivable » : on précise toujours que $f$ est dérivable sur $I$ avant de donner $f'(x)$.`,
    r`**Étape 1 — Justifier la dérivabilité et nommer les blocs.**
Pour tout réel $x$, $x^2+1 \ge 1>0$ : le dénominateur ne s'annule jamais, donc $f$ est dérivable sur $\mathbb{R}$. On pose $u(x)=x+1$ et $v(x)=x^2+1$, d'où $u'(x)=1$ et $v'(x)=2x$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{1 \times (x^2+1)-(x+1) \times 2x}{(x^2+1)^2}=\frac{x^2+1-2x^2-2x}{(x^2+1)^2}=\frac{1-2x-x^2}{(x^2+1)^2}.$$

**Étape 3 — Évaluer en $1$.**
$$f'(1)=\frac{1-2 \times 1-1^2}{(1^2+1)^2}=\frac{1-2-1}{4}=\frac{-2}{4}=-\frac12=-0.5.$$

> **Conclusion.** On obtient $f'(1)=\boxed{-0.5}$.`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=x$ et $v(x)=\sqrt{x}$. Alors $u'(x)=1$ et $v'(x)=\frac{1}{2\sqrt{x}}$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1 \times \sqrt{x}+x \times \frac{1}{2\sqrt{x}}.$$
Pour $x>0$, $\frac{x}{\sqrt{x}}=\sqrt{x}$, donc
$$f'(x)=\sqrt{x}+\frac{\sqrt{x}}{2}=\frac{3}{2}\sqrt{x}=1.5\sqrt{x}.$$

**Étape 3 — Vérifier avec les exposants.**
$f(x)=x \times x^{1/2}=x^{3/2}$, donc $f'(x)=\frac{3}{2}x^{1/2}=\frac{3}{2}\sqrt{x}$. Les deux calculs concordent.

> **Conclusion.** Pour $x>0$, on a $f'(x)=\boxed{1.5\sqrt{x}}$.`,
    r`**Étape 1 — Rappeler la condition de dérivabilité d'un quotient.**
Un quotient $\frac{u}{v}$ est dérivable sur tout intervalle où $u$ et $v$ sont dérivables et où $v$ ne s'annule pas. Ici le numérateur $u(x)=x$ est dérivable sur $\mathbb{R}$ ; étudions le dénominateur $v(x)=x^2-x+1$.

**Étape 2 — Montrer que le dénominateur ne s'annule jamais.**
Le discriminant de $x^2-x+1$ vaut $\Delta=(-1)^2-4 \times 1 \times 1=1-4=-3<0$. Comme le coefficient de $x^2$ est $1>0$, le trinôme est strictement positif pour tout réel $x$. Il ne s'annule donc jamais et $f$ est dérivable sur $\mathbb{R}$ : la proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : $x^2-x+1$ vaut $1$ en $0$ et en $1$, il ne s'y annule pas. C est fausse : l'expression ne contient aucune racine carrée et $x$ peut être négatif. D est fausse : il est inutile de développer le dénominateur, et $1$ n'est pas une valeur interdite.

> **Conclusion.** La bonne réponse est la proposition A : « Le trinôme $x^2-x+1$ a pour discriminant $\Delta=-3<0$ : il ne s'annule jamais, donc $f$ est dérivable sur $\mathbb{R}$. »`,
    r`**Étape 1 — Identifier la fonction extérieure et la fonction affine.**
L'expression $\sqrt{3x-1}$ s'écrit $g(3x-1)$ avec $g(u)=\sqrt{u}$, c'est-à-dire $a=3$ et $b=-1$ dans $g(ax+b)$. La racine carrée est appliquée à la quantité affine $3x-1$.

**Étape 2 — Nommer la forme.**
Il s'agit donc d'une composée de la fonction affine $x \mapsto 3x-1$ et de la fonction racine carrée : on parle de composée affine.

**Étape 3 — La distinguer des autres formes.**
Ce n'est pas une somme, ni un produit, ni un quotient, ni une puissance, ni la racine seule $\sqrt{x}$. C'est bien la présence de $3x-1$ sous la racine qui impose de reconnaître la forme $g(ax+b)$.

> **Conclusion.** La réponse est « composée affine » : l'expression $\sqrt{3x-1}$ est de la forme $g(ax+b)$ avec $g(u)=\sqrt{u}$.`,
    r`**Étape 1 — Étudier A.**
$f(x)=\frac{x}{x^2+1}$ est un quotient de fonctions dérivables sur $\mathbb{R}$. Pour tout réel $x$, $x^2+1 \ge 1>0$ : le dénominateur ne s'annule jamais. Donc $f$ est dérivable sur $\mathbb{R}$. A est vraie.

**Étape 2 — Étudier B.**
Pour $f(x)=\frac{2x-1}{x^2-x+1}$, le dénominateur a pour discriminant $\Delta=(-1)^2-4 \times 1 \times 1=-3<0$ et ne s'annule jamais. $f$ est donc dérivable sur $\mathbb{R}$. B est vraie.

**Étape 3 — Éliminer C et D.**
$f(x)=\sqrt{x}$ n'est dérivable que sur $]0\,;\,+\infty[$ : elle n'est pas dérivable en $0$ et n'est pas définie pour $x<0$. C est fausse. Pour $f(x)=\frac{x+1}{x-2}$, le dénominateur s'annule en $2$ : $f$ est dérivable sur $\mathbb{R} \setminus \{2\}$, pas sur $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=\frac{x}{x^2+1}$ » et B : « $f(x)=\frac{2x-1}{x^2-x+1}$ ».`,
    r`**Étape 1 — Nommer les blocs.**
On pose $u(x)=2x-3$ et $v(x)=x^2+x-1$. Alors $u'(x)=2$ et $v'(x)=2x+1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=2(x^2+x-1)+(2x-3)(2x+1).$$
Or $(2x-3)(2x+1)=4x^2+2x-6x-3=4x^2-4x-3$, donc
$$f'(x)=2x^2+2x-2+4x^2-4x-3=6x^2-2x-5.$$

**Étape 3 — Évaluer en $2$ et vérifier.**
$$f'(2)=6 \times 2^2-2 \times 2-5=24-4-5=15.$$
En développant, $f(x)=2x^3-x^2-5x+3$, de dérivée $6x^2-2x-5$ : le calcul est confirmé.

> **Conclusion.** On obtient $f'(2)=\boxed{15}$.`,
    r`**Étape 1 — Développer d'abord.**
Le produit se développe simplement :
$$(x+1)(x^2-x+1)=x^3-x^2+x+x^2-x+1=x^3+1.$$
Ainsi $f(x)=x^3+1$.

**Étape 2 — Dériver l'expression simplifiée.**
La dérivée de $x^3$ est $3x^2$ et celle de la constante $1$ est $0$, donc
$$f'(x)=3x^2.$$

**Étape 3 — Vérifier par la règle du produit.**
Avec $u(x)=x+1$ et $v(x)=x^2-x+1$ : $u'(x)=1$, $v'(x)=2x-1$, et
$$f'(x)=(x^2-x+1)+(x+1)(2x-1)=x^2-x+1+2x^2+x-1=3x^2.$$
Les deux méthodes donnent bien le même résultat.

> **Conclusion.** La dérivée réduite est $\boxed{3x^2}$.`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=x^3$ et $v(x)=\sqrt{x}$. Alors $u'(x)=3x^2$ et $v'(x)=\frac{1}{2\sqrt{x}}$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=3x^2\sqrt{x}+x^3 \times \frac{1}{2\sqrt{x}}.$$
Pour $x>0$, $\frac{x^3}{\sqrt{x}}=x^2\sqrt{x}$ (car $x^3=x^2 \times x$ et $\frac{x}{\sqrt{x}}=\sqrt{x}$). Donc
$$f'(x)=3x^2\sqrt{x}+\frac{1}{2}x^2\sqrt{x}=\frac{7}{2}x^2\sqrt{x}.$$
C'est la proposition D.

**Étape 3 — Vérifier avec les exposants et éliminer.**
$f(x)=x^{7/2}$, donc $f'(x)=\frac{7}{2}x^{5/2}=\frac{7}{2}x^2\sqrt{x}$. A et C oublient une partie du calcul (coefficient $\frac32$ ou $\frac52$) ; B donne la mauvaise puissance de $x$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{7}{2}x^2\sqrt{x}$ ».`,
    r`**Étape 1 — Justifier la dérivabilité.**
Le numérateur $x^2-1$ et le dénominateur $x^2+1$ sont dérivables sur $\mathbb{R}$. Pour tout réel $x$, $x^2+1 \ge 1>0$, donc le dénominateur ne s'annule jamais : $f$ est dérivable sur $\mathbb{R}$. A est vraie.

**Étape 2 — Calculer $f'(x)$.**
On pose $u(x)=x^2-1$ et $v(x)=x^2+1$, d'où $u'(x)=2x$ et $v'(x)=2x$. Alors
$$f'(x)=\frac{2x(x^2+1)-(x^2-1) \times 2x}{(x^2+1)^2}=\frac{2x^3+2x-2x^3+2x}{(x^2+1)^2}=\frac{4x}{(x^2+1)^2}.$$
B est vraie et C est fausse (le signe du numérateur est $+$).

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{4 \times 0}{(0^2+1)^2}=0 \neq 4.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R}$. » et B : « $f'(x)=\frac{4x}{(x^2+1)^2}$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=ax+1$ et $v(x)=x+1$, dérivables sur $\mathbb{R} \setminus \{-1\}$. Alors $u'(x)=a$ et $v'(x)=1$.

**Étape 2 — Calculer $f'(x)$ en fonction de $a$.**
$$f'(x)=\frac{a(x+1)-(ax+1) \times 1}{(x+1)^2}=\frac{ax+a-ax-1}{(x+1)^2}=\frac{a-1}{(x+1)^2}.$$

**Étape 3 — Utiliser la condition $f'(0)=4$.**
En $x=0$ : $f'(0)=\frac{a-1}{(0+1)^2}=a-1$. La condition $f'(0)=4$ donne $a-1=4$, soit $a=5$. Vérification : pour $a=5$, $f(x)=\frac{5x+1}{x+1}$ et $f'(x)=\frac{4}{(x+1)^2}$, donc $f'(0)=4$.

> **Conclusion.** La valeur cherchée est $a=\boxed{5}$.`,
    r`**Étape 1 — Développer $f(x)$.**
On commence par développer le carré : $(2x-1)^2=4x^2-4x+1$. En multipliant par $x+1$ :
$$f(x)=(4x^2-4x+1)(x+1)=4x^3+4x^2-4x^2-4x+x+1=4x^3-3x+1.$$

**Étape 2 — Calculer et factoriser $f'(x)$.**
La dérivée terme à terme donne
$$f'(x)=12x^2-3=3(4x^2-1)=3(2x-1)(2x+1).$$

**Étape 3 — Résoudre $f'(x)=0$.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $2x-1=0$ donne $x=\frac12$ et $2x+1=0$ donne $x=-\frac12$. La plus grande solution est donc $\frac12=0.5$.

> **Conclusion.** La plus grande solution de $f'(x)=0$ est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser une identité remarquable.**
Posons $A=x^2+1$ et $B=x$. Alors $f(x)=(A+B)(A-B)=A^2-B^2$, donc
$$f(x)=(x^2+1)^2-x^2=x^4+2x^2+1-x^2=x^4+x^2+1.$$

**Étape 2 — Dériver l'expression développée.**
La dérivée terme à terme donne
$$f'(x)=4x^3+2x.$$

**Étape 3 — Vérifier par la règle du produit.**
Avec $u(x)=x^2+x+1$ et $v(x)=x^2-x+1$ : $u'(x)=2x+1$ et $v'(x)=2x-1$. Alors
$$f'(x)=(2x+1)(x^2-x+1)+(x^2+x+1)(2x-1)=2x^3-x^2+x+1+2x^3+x^2+x-1=4x^3+2x.$$
Le calcul est confirmé.

> **Conclusion.** La dérivée réduite est $\boxed{4x^3+2x}$.`,
    r`**Étape 1 — Justifier la dérivabilité.**
Le dénominateur $x^2+2x+3$ s'écrit $(x+1)^2+2 \ge 2>0$ pour tout réel $x$ : il ne s'annule jamais. Le numérateur et le dénominateur sont dérivables sur $\mathbb{R}$, donc $f$ est dérivable sur $\mathbb{R}$. A est vraie.

**Étape 2 — Appliquer la règle du quotient.**
On pose $u(x)=x+2$ et $v(x)=x^2+2x+3$, d'où $u'(x)=1$ et $v'(x)=2x+2$. Alors
$$f'(x)=\frac{(x^2+2x+3)-(x+2)(2x+2)}{(x^2+2x+3)^2}.$$
Or $(x+2)(2x+2)=2x^2+6x+4$, donc le numérateur vaut $x^2+2x+3-2x^2-6x-4=-x^2-4x-1$. Ainsi $f'(x)=\frac{-x^2-4x-1}{(x^2+2x+3)^2}$ : B est vraie et D est fausse (il manque le carré au dénominateur).

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{-0^2-4 \times 0-1}{(0^2+2 \times 0+3)^2}=\frac{-1}{9}=-\frac19.$$
C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R}$. », B : « $f'(x)=\frac{-x^2-4x-1}{(x^2+2x+3)^2}$ » et C : « $f'(0)=-\frac19$ ».`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=3x-2$ et $v(x)=x^2+4$. Ces fonctions sont dérivables sur $\mathbb{R}$ et $v(x) \ge 4>0$, donc $f$ est dérivable sur $\mathbb{R}$. On a $u'(x)=3$ et $v'(x)=2x$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{3(x^2+4)-(3x-2) \times 2x}{(x^2+4)^2}=\frac{3x^2+12-6x^2+4x}{(x^2+4)^2}=\frac{-3x^2+4x+12}{(x^2+4)^2}.$$

**Étape 3 — Évaluer en $2$.**
$$f'(2)=\frac{-3 \times 2^2+4 \times 2+12}{(2^2+4)^2}=\frac{-12+8+12}{8^2}=\frac{8}{64}=\frac18=0.125.$$

> **Conclusion.** On obtient $f'(2)=\boxed{0.125}$.`,
    r`**Étape 1 — Nommer $u$, $v$, $u'$, $v'$.**
On pose $u(x)=x^2+1$ et $v(x)=x+1$, dérivables sur $\mathbb{R} \setminus \{-1\}$. Alors $u'(x)=2x$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{2x(x+1)-(x^2+1) \times 1}{(x+1)^2}=\frac{2x^2+2x-x^2-1}{(x+1)^2}=\frac{x^2+2x-1}{(x+1)^2}.$$
C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B vient d'une erreur de signe : le numérateur serait $x^2+2x+1$. C oublie le carré au dénominateur. D correspond à une erreur de signe sur le terme $2x$. Vérification en $x=1$ : $f'(1)=\frac{1+2-1}{2^2}=\frac12$, alors que B donne $1$ et D donne $-\frac12$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{x^2+2x-1}{(x+1)^2}$ ».`,
  ],
  "1re-derivation-p7-s0": [
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**\nPour $f(x) = x^2 + 1$, on a $f(2) = 2^2 + 1 = 5$. La dérivée est $f'(x) = 2x$, donc $f'(2) = 2 \times 2 = 4$.

**Étape 2 — Appliquer la formule de la tangente.**\nLa tangente en $a = 2$ a pour équation $y = f'(2)(x - 2) + f(2)$, soit $y = 4(x - 2) + 5 = 4x - 8 + 5 = 4x - 3$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**\nB oublie de retrancher $4 \times 2 = 8$ et confond $p$ avec $f(2) = 5$. C correspond à $4(x - 2) - 5 = 4x - 13$ (erreur de signe sur $f(2)$). D utilise le coefficient $2$ au lieu de $f'(2) = 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $y = 4x - 3$ ».`,
    r`**Étape 1 — Dériver $f$.**\n$f(x) = x^2 - 3x$, donc $f'(x) = 2x - 3$.

**Étape 2 — Évaluer en $a = 1$.**\nLe coefficient directeur de la tangente à $\mathcal{C}_f$ au point d'abscisse $a = 1$ est le nombre dérivé $f'(1)$. On calcule $f'(1) = 2 \times 1 - 3 = -1$.

**Étape 3 — Vérifier.**\nPour $x = 1$, la tangente a bien pour pente $-1$ : comme $f(1) = 1 - 3 = -2$, son équation est $y = -(x - 1) - 2 = -x - 1$, de coefficient directeur $-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la caractérisation des droites parallèles.**\nDeux droites non verticales d'équations $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si $m = m'$ : elles ont le même coefficient directeur.

**Étape 2 — Appliquer au vocabulaire.**\nDans la phrase « elles ont le même coefficient ... », le mot qui complète « coefficient » est donc « directeur ». Ce résultat sert ensuite à reconnaître deux tangentes parallèles.

**Étape 3 — Conclure.**\nLe mot attendu est « directeur ».

> **Conclusion.** La réponse est « directeur ».`,
    r`**Étape 1 — Lire le coefficient directeur de la droite de référence.**\nLa droite $y = 3x - 7$ est de la forme $y = mx + p$ avec $m = 3$.

**Étape 2 — Comparer les coefficients directeurs.**\nA : $m = -3$. B : $m = 7$. C : $m = \frac{1}{3}$. D : $m = 3$. Une droite est parallèle à $y = 3x - 7$ si et seulement si elle a le même coefficient directeur, donc ici $m = 3$.

**Étape 3 — Conclure.**\nSeule la proposition D, $y = 3x + 2$, a le coefficient directeur $3$. Les ordonnées à l'origine n'interviennent pas dans le parallélisme.

> **Conclusion.** La bonne réponse est la proposition D : « $y = 3x + 2$ ».`,
    r`**Étape 1 — Dériver et calculer $f'(-1)$.**\n$f(x) = x^3$, donc $f'(x) = 3x^2$ et $f'(-1) = 3 \times (-1)^2 = 3$.

**Étape 2 — Écrire la tangente.**\nOn a $f(-1) = (-1)^3 = -1$. La tangente en $a = -1$ a pour équation $y = f'(-1)(x + 1) + f(-1) = 3(x + 1) - 1 = 3x + 3 - 1 = 3x + 2$.

**Étape 3 — Lire l'ordonnée à l'origine.**\nL'équation obtenue est de la forme $y = mx + p$ avec $m = 3$ et $p = 2$. L'ordonnée à l'origine vaut donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Traduire le parallélisme.**\nDeux droites sont parallèles si et seulement si elles ont le même coefficient directeur. La tangente en $a$ a pour coefficient directeur $f'(a)$ ; il faut donc résoudre $f'(a) = 2$.

**Étape 2 — Résoudre et calculer l'ordonnée.**\n$f(x) = x^2 - 4x + 1$ donne $f'(x) = 2x - 4$. Ainsi $2a - 4 = 2$, donc $2a = 6$ et $a = 3$. Puis $f(3) = 9 - 12 + 1 = -2$. Le point est $(3\,;\,-2)$.

**Étape 3 — Éliminer les autres propositions.**\nA $(1\,;\,-2)$ vérifie $f(1) = -2$ mais $f'(1) = -2 \neq 2$. C $(3\,;\,2)$ a une ordonnée fausse. D $(-1\,;\,6)$ vérifie $f(-1) = 6$ mais $f'(-1) = -6$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(3\,;\,-2)$ ».`,
    r`**Étape 1 — Utiliser le coefficient directeur.**\nSi la droite $y = 6x - 9$ est tangente à la parabole $y = x^2$ au point d'abscisse $a$, alors son coefficient directeur vaut $f'(a)$, soit $2a = 6$, d'où $a = 3$.

**Étape 2 — Vérifier l'ordonnée à l'origine.**\nLa tangente en $a = 3$ a pour équation $y = 2 \times 3(x - 3) + 3^2 = 6x - 18 + 9 = 6x - 9$. C'est bien la droite donnée.

**Étape 3 — Conclure.**\nLa droite est tangente à la parabole au point d'abscisse $3$, c'est-à-dire au point de coordonnées $(3\,;\,9)$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**\nPour $f(x) = x^3$, on a $f(2) = 2^3 = 8$ et $f'(x) = 3x^2$, donc $f'(2) = 3 \times 4 = 12$.

**Étape 2 — Écrire la tangente.**\n$y = f'(2)(x - 2) + f(2) = 12(x - 2) + 8 = 12x - 24 + 8 = 12x - 16$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**\nA $y = 12x + 8$ oublie la translation de $-24$. B $y = 8x - 16$ prend $f(2) = 8$ comme coefficient directeur. D $y = 12x - 32$ revient à écrire $12(x - 2) - 8$, avec $f(2)$ de signe faux.

> **Conclusion.** La bonne réponse est la proposition C : « $y = 12x - 16$ ».`,
    r`**Étape 1 — Calculer $f(-3)$ et $f'(-3)$.**\n$f(x) = x^2 + 2x$, donc $f(-3) = 9 - 6 = 3$. De plus $f'(x) = 2x + 2$, d'où $f'(-3) = -6 + 2 = -4$.

**Étape 2 — Écrire l'équation de la tangente.**\n$y = f'(-3)(x + 3) + f(-3) = -4(x + 3) + 3 = -4x - 12 + 3 = -4x - 9$.

**Étape 3 — Lire l'ordonnée à l'origine.**\nL'équation $y = -4x - 9$ est de la forme $y = mx + p$ avec $p = -9$. On vérifie que la tangente passe par $(-3\,;\,3)$ : $-4 \times (-3) - 9 = 12 - 9 = 3$.

> **Conclusion.** La réponse est $\boxed{-9}$.`,
    r`**Étape 1 — Lire les coefficients directeurs.**\nLa droite de référence $y = -2x + 5$ a pour coefficient directeur $-2$. A : $y = -2x - 1$ a pour coefficient $-2$, donc A est parallèle. B : $y = 2x + 5$ a pour coefficient $2$, donc B ne convient pas.

**Étape 2 — Mettre C sous la forme $y = mx + p$.**\nC : $y + 2x - 3 = 0$ équivaut à $y = -2x + 3$, de coefficient directeur $-2$ : C est parallèle. D : $y = -\frac{x}{2} + 5$ a pour coefficient $-\frac{1}{2} \neq -2$, donc D ne convient pas.

**Étape 3 — Conclure.**\nSeules les droites des propositions A et C ont le même coefficient directeur que $y = -2x + 5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $y = -2x - 1$ » et la proposition C : « $y + 2x - 3 = 0$ ».`,
    r`**Étape 1 — Écrire la condition de parallélisme.**\nLa droite $y = -3x + 1$ a pour coefficient directeur $-3$. La tangente en $a$ y est parallèle si et seulement si $f'(a) = -3$.

**Étape 2 — Résoudre l'équation.**\n$f(x) = x^3 - 3x^2$ donne $f'(x) = 3x^2 - 6x$. Alors $3a^2 - 6a = -3$ équivaut à $3a^2 - 6a + 3 = 0$, soit $3(a - 1)^2 = 0$, d'où $a = 1$, solution unique.

**Étape 3 — Éliminer les autres propositions.**\nA est faux car $a = 1$ convient. C est faux : $f'(0) = 0$ et $f'(2) = 0$, et non $-3$. D est faux : $f'(-1) = 3 + 6 = 9$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « En un seul point d'abscisse $1$ ».`,
    r`**Étape 1 — Écrire la tangente en $a$.**\nPour $f(x) = x^2$, la tangente en $a$ a pour équation $y = f'(a)(x - a) + f(a) = 2a(x - a) + a^2 = 2ax - a^2$.

**Étape 2 — Traduire le passage par $P(1\,;\,-8)$.**\nLa tangente passe par $P$ si et seulement si $-8 = 2a \times 1 - a^2$, soit $a^2 - 2a - 8 = 0$.

**Étape 3 — Résoudre et calculer la somme.**\nLe discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-8) = 4 + 32 = 36$, donc $a = \frac{2 - 6}{2} = -2$ ou $a = \frac{2 + 6}{2} = 4$. La somme des abscisses de contact est $-2 + 4 = 2$.

> **Conclusion.** La somme cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**\n$f(x) = x^2 - 1$, donc $f(2) = 4 - 1 = 3$ et $f'(x) = 2x$, d'où $f'(2) = 4$.

**Étape 2 — Écrire la tangente.**\n$y = f'(2)(x - 2) + f(2) = 4(x - 2) + 3 = 4x - 8 + 3 = 4x - 5$.

**Étape 3 — Tester chaque point.**\nA $(0\,;\,3)$ : $4 \times 0 - 5 = -5 \neq 3$. B $(0\,;\,-5)$ : $4 \times 0 - 5 = -5$, donc B appartient à la tangente. C $(1\,;\,3)$ : $4 \times 1 - 5 = -1 \neq 3$. D $(2\,;\,4)$ : $4 \times 2 - 5 = 3 \neq 4$. Seul B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(0\,;\,-5)$ ».`,
    r`**Étape 1 — Calculer la tangente.**\nPour $f(x) = x^2$ et $a = 1$ : $f(1) = 1$ et $f'(1) = 2 \times 1 = 2$. La tangente a pour équation $y = 2(x - 1) + 1 = 2x - 1$.

**Étape 2 — Tester les points de A et B.**\nA $(0\,;\,-1)$ : $2 \times 0 - 1 = -1$, donc A appartient à la tangente. B $(1\,;\,1)$ : $2 \times 1 - 1 = 1$, donc B appartient à la tangente (c'est le point de contact).

**Étape 3 — Tester les points de C et D.**\nC $(2\,;\,2)$ : $2 \times 2 - 1 = 3 \neq 2$, donc C n'appartient pas à la tangente. D $(-1\,;\,-4)$ : $2 \times (-1) - 1 = -3 \neq -4$, donc D n'appartient pas à la tangente.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(0\,;\,-1)$ » et la proposition B : « $(1\,;\,1)$ ».`,
    r`**Étape 1 — Identifier le coefficient directeur imposé.**\nLa tangente cherchée est la droite $y = 4x + p$, de coefficient directeur $4$. Si elle est tangente à $\mathcal{C}_f$ en $a$, avec $f(x) = x^2 + 1$, alors $f'(a) = 4$.

**Étape 2 — Trouver l'abscisse de contact.**\n$f'(x) = 2x$, donc $2a = 4$ et $a = 2$. On a $f(2) = 2^2 + 1 = 5$.

**Étape 3 — Calculer $p$ et vérifier.**\nLa tangente en $a = 2$ est $y = f'(2)(x - 2) + f(2) = 4(x - 2) + 5 = 4x - 3$. Donc $p = -3$. On peut aussi écrire $p = f(a) - a f'(a) = 5 - 2 \times 4 = -3$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Traduire le parallélisme à l'axe des abscisses.**\nLa droite $y = 0$ a pour coefficient directeur $0$. La tangente en $a$ lui est parallèle si et seulement si $f'(a) = 0$.

**Étape 2 — Résoudre.**\n$f(x) = x^3 - 12x$ donne $f'(x) = 3x^2 - 12$. Alors $3a^2 - 12 = 0$ équivaut à $a^2 = 4$, donc $a = -2$ ou $a = 2$.

**Étape 3 — Éliminer les autres propositions.**\nA $a = 0$ donne $f'(0) = -12 \neq 0$. B oublie la solution négative $a = -2$. C $a = -3$ ou $a = 3$ donne $f'(a) = 15 \neq 0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x = -2$ et $x = 2$ ».`,
    r`**Étape 1 — Équation de la tangente en $a$.**\nPour $f(x) = x^3$, on a $f(a) = a^3$ et $f'(a) = 3a^2$. La tangente est $y = 3a^2(x - a) + a^3 = 3a^2x - 3a^3 + a^3 = 3a^2x - 2a^3$.

**Étape 2 — Traduire le passage par $P(0\,;\,16)$.**\nEn $x = 0$, l'ordonnée de la tangente vaut $-2a^3$. Elle passe par $P$ si et seulement si $-2a^3 = 16$, soit $a^3 = -8$.

**Étape 3 — Résoudre et vérifier.**\nLa seule solution réelle est $a = -2$. Pour $a = -2$, la tangente est $y = 3 \times 4x - 2 \times (-8) = 12x + 16$, qui passe bien par $(0\,;\,16)$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier A.**\nLe nombre dérivé $f'(a)$ est le coefficient directeur de la tangente à $\mathcal{C}_f$ au point d'abscisse $a$. A est vraie.

**Étape 2 — Vérifier B.**\nLa condition de parallélisme porte sur les coefficients directeurs, pas sur les points de contact. Pour $f(x) = x^3$, les tangentes en $a = 1$ et $a = -1$ ont toutes deux pour coefficient directeur $f'(1) = f'(-1) = 3$ : elles sont parallèles. B est vraie.

**Étape 3 — Réfuter C et D.**\nC omet le décalage : l'équation est $y = f'(a)(x - a) + f(a)$, et non $y = f'(a)x + f(a)$. C est fausse. D contredit la caractérisation du parallélisme : deux tangentes sont parallèles si et seulement si $f'(a) = f'(b)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La tangente à $\mathcal{C}_f$ au point d'abscisse $a$ a pour coefficient directeur $f'(a)$ » et la proposition B : « Deux points d'abscisses différentes peuvent avoir des tangentes parallèles ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**\n$f(x) = x^2 + x$, donc $f(2) = 2^2 + 2 = 6$ et $f'(x) = 2x + 1$, d'où $f'(2) = 2 \times 2 + 1 = 5$.

**Étape 2 — Appliquer la formule de la tangente.**\n$y = f'(2)(x - 2) + f(2) = 5(x - 2) + 6 = 5x - 10 + 6 = 5x - 4$.

**Étape 3 — Vérifier.**\nLa tangente passe par le point de contact $(2\,;\,6)$ : $5 \times 2 - 4 = 6$. Son coefficient directeur vaut $5 = f'(2)$. L'expression développée et réduite est donc $5x - 4$.

> **Conclusion.** La réponse est $\boxed{5x - 4}$.`,
    r`**Étape 1 — Écrire la tangente en $a$.**\n$f(x) = x^2 - 2x + 3$ donne $f(a) = a^2 - 2a + 3$ et $f'(a) = 2a - 2$. La tangente est $y = (2a - 2)(x - a) + a^2 - 2a + 3$. En développant : $y = (2a - 2)x - 2a^2 + 2a + a^2 - 2a + 3 = (2a - 2)x - a^2 + 3$.

**Étape 2 — Imposer le passage par $P(0\,;\,0)$.**\nEn $x = 0$, l'ordonnée de la tangente vaut $-a^2 + 3$. Elle passe par l'origine si et seulement si $-a^2 + 3 = 0$, soit $a^2 = 3$.

**Étape 3 — Compter les solutions et éliminer.**\nL'équation $a^2 = 3$ admet deux solutions distinctes $a = \sqrt{3}$ et $a = -\sqrt{3}$ : il y a donc deux tangentes, ce qui élimine A, B et D. On vérifie que $P$ n'est pas sur la courbe : $f(0) = 3 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition C : « Deux ».`,
  ],
  "1re-derivation-p7-s1": [
    r`**Étape 1 — Calculer $f(a)$ et $f'(a)$.**
Pour $f(x) = x^2$, on a $f(a) = a^2$ et $f'(x) = 2x$, donc $f'(a) = 2a$.

**Étape 2 — Développer le membre de la tangente.**
$f'(a)(x - a) + f(a) = 2a(x - a) + a^2 = 2ax - 2a^2 + a^2 = 2ax - a^2$.

**Étape 3 — Soustraire et reconnaître une identité.**
$d(x) = x^2 - (2ax - a^2) = x^2 - 2ax + a^2 = (x - a)^2$. C'est la proposition A. B développe $(x + a)^2 = x^2 + 2ax + a^2$ (signe faux) ; C est $x^2 - a^2 = (x - a)(x + a)$ ; D est seulement le terme $2a(x - a)$, sans $f(a)$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x - a)^2$ ».`,
    r`**Étape 1 — Relier $d(x)$ à la position des courbes.**
Par définition, $d(x) = f(x) - T_a(x)$. Si $d(x) \ge 0$ pour tout réel $x$, alors $f(x) \ge T_a(x)$ pour tout réel $x$ : le point de $\mathcal{C}_f$ d'abscisse $x$ est au-dessus du point de même abscisse de la tangente.

**Étape 2 — Conclure sur le vocabulaire.**
La courbe $\mathcal{C}_f$ est donc située au-dessus de la droite $T_a$ sur tout son domaine. Le mot à compléter est « au-dessus ».

**Étape 3 — Vérification sur un exemple.**
Pour $f(x) = x^2$ et $a = 1$, $d(x) = (x - 1)^2 \ge 0$ et la parabole est bien au-dessus de sa tangente $y = 2x - 1$.

> **Conclusion.** La réponse est « au-dessus ».`,
    r`**Étape 1 — Déterminer la tangente en $a = 0$.**
$f(x) = x^3$, donc $f(0) = 0$ et $f'(x) = 3x^2$, d'où $f'(0) = 0$. La tangente a pour équation $y = 0(x - 0) + 0 = 0$.

**Étape 2 — Étudier le signe de $d(x)$.**
Ici $d(x) = f(x) - 0 = x^3$. Pour $x < 0$, $x^3 < 0$ : la courbe est au-dessous de la tangente. Pour $x > 0$, $x^3 > 0$ : la courbe est au-dessus. La tangente traverse donc la courbe en $(0\,;\,0)$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont fausses puisque $x^3$ change de signe en $0$. D est fausse car la tangente en $0$ a pour équation $y = 0$ et non $y = x$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « La tangente a pour équation $y = 0$ et la courbe est au-dessous pour $x < 0$, au-dessus pour $x > 0$ ».`,
    r`**Étape 1 — Écrire la tangente.**
$f(x) = -x^2$, donc $f(1) = -1$ et $f'(x) = -2x$, d'où $f'(1) = -2$. La tangente est $T : y = -2(x - 1) - 1 = -2x + 2 - 1 = -2x + 1$.

**Étape 2 — Calculer $d(x)$.**
$d(x) = f(x) - T(x) = -x^2 - (-2x + 1) = -x^2 + 2x - 1 = -(x - 1)^2$.

**Étape 3 — Évaluer en $x = 3$.**
$d(3) = -(3 - 1)^2 = -4$. On vérifie : $f(3) = -9$ et $T(3) = -2 \times 3 + 1 = -5$, donc $d(3) = -9 - (-5) = -4$.

> **Conclusion.** La réponse est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer la tangente en $a = 1$.**
$f(1) = 1$ et $f'(x) = 2x$, donc $f'(1) = 2$. La tangente est $T : y = 2(x - 1) + 1 = 2x - 1$.

**Étape 2 — Former $d(x)$.**
$d(x) = x^2 - (2x - 1) = x^2 - 2x + 1 = (x - 1)^2$.

**Étape 3 — Étudier le signe et éliminer.**
Un carré est positif ou nul et s'annule seulement pour $x = 1$. Donc la courbe est au-dessus de $T$, avec égalité uniquement en $x = 1$ : c'est B. Le signe ne change pas en $1$, donc la courbe ne traverse pas la tangente (C faux) et les deux courbes se rencontrent en $(1\,;\,1)$ (D faux). A est l'inverse de la position réelle.

> **Conclusion.** La bonne réponse est la proposition B : « La courbe est au-dessus de la tangente, avec égalité uniquement en $x = 1$ ».`,
    r`**Étape 1 — Poser l'équation de l'intersection.**
$f(x) = x^2$ et la tangente en $a = 3$ a pour équation $T(x) = 6(x - 3) + 9 = 6x - 9$. Les points communs vérifient $x^2 = 6x - 9$.

**Étape 2 — Résoudre.**
$x^2 - 6x + 9 = 0$, soit $(x - 3)^2 = 0$, donc $x = 3$. L'ordonnée correspondante est $f(3) = 9$. Le seul point commun est $(3\,;\,9)$.

**Étape 3 — Éliminer les autres propositions.**
A est faux puisque $(3\,;\,9)$ convient. B est faux : pour $x = 0$, la tangente vaut $6 \times 0 - 9 = -9 \neq 0$. D est faux : pour $x = -3$, la tangente vaut $-18 - 9 = -27 \neq 9$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,9)$ seulement ».`,
    r`**Étape 1 — Calculer $f(-1)$ et $f'(-1)$.**
$f(x) = -3x^2 + 2x - 1$, donc $f(-1) = -3 - 2 - 1 = -6$. De plus $f'(x) = -6x + 2$, d'où $f'(-1) = 6 + 2 = 8$.

**Étape 2 — Écrire la tangente et $d(x)$.**
$T(x) = 8(x + 1) - 6 = 8x + 2$. Alors $d(x) = (-3x^2 + 2x - 1) - (8x + 2) = -3x^2 - 6x - 3 = -3(x + 1)^2$.

**Étape 3 — Évaluer en $x = 1$.**
$d(1) = -3(1 + 1)^2 = -3 \times 4 = -12$. On vérifie : $f(1) = -2$ et $T(1) = 10$, donc $d(1) = -2 - 10 = -12$.

> **Conclusion.** La réponse est $\boxed{-12}$.`,
    r`**Étape 1 — Écrire la tangente en $a = 2$.**
$f(x) = \frac{1}{x}$, donc $f(2) = \frac{1}{2}$ et $f'(x) = -\frac{1}{x^2}$, d'où $f'(2) = -\frac{1}{4}$. La tangente est $T : y = -\frac{1}{4}(x - 2) + \frac{1}{2} = 1 - \frac{x}{4}$.

**Étape 2 — Calculer $d(x)$ et déterminer son signe.**
$d(x) = \frac{1}{x} - \left(1 - \frac{x}{4}\right) = \frac{4 - 4x + x^2}{4x} = \frac{(x - 2)^2}{4x}$. Pour $x > 0$, le numérateur est positif ou nul et le dénominateur est strictement positif : $d(x) \ge 0$.

**Étape 3 — Conclure.**
Comme $d(x) \ge 0$, on a $f(x) \ge T(x)$ : la courbe est au-dessus de la tangente, avec égalité en $x = 2$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire la tangente en $a = 1$.**
$f(1) = 1$ et $f'(x) = 3x^2$, donc $f'(1) = 3$. La tangente est $T : y = 3(x - 1) + 1 = 3x - 2$.

**Étape 2 — Former $d(x)$ et factoriser.**
$d(x) = x^3 - (3x - 2) = x^3 - 3x + 2$. On remarque $d(1) = 0$ et $d'(x) = 3x^2 - 3$ s'annule aussi en $1$ : $x - 1$ est donc facteur double. En développant $(x - 1)^2(x + 2) = (x^2 - 2x + 1)(x + 2) = x^3 - 3x + 2$, on obtient la factorisation.

**Étape 3 — Conclure.**
$d(x) = (x - 1)^2(x + 2)$. Le carré $(x - 1)^2$ est positif ou nul, donc le signe de $d(x)$ est celui de $x + 2$.

> **Conclusion.** La réponse est $\boxed{(x - 1)^2(x + 2)}$.`,
    r`**Étape 1 — Calculer la tangente en $a = 1$.**
$f(1) = 2 - 4 + 1 = -1$ et $f'(x) = 4x - 4$, donc $f'(1) = 0$. La tangente est $T : y = -1$.

**Étape 2 — Calculer $d(x)$.**
$d(x) = f(x) - T(x) = 2x^2 - 4x + 1 - (-1) = 2x^2 - 4x + 2 = 2(x^2 - 2x + 1) = 2(x - 1)^2$. A est vraie.

**Étape 3 — Signe et élimination.**
Un carré est positif ou nul, donc $d(x) \ge 0$ pour tout réel $x$ : B est vraie. Comme $d(x) \ge 0$ équivaut à $f(x) \ge T(x)$, la courbe est au-dessus de $T$ : C est vraie. Enfin $d(0) = 2(0 - 1)^2 = 2 \neq 0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(x) = 2(x - 1)^2$ », la proposition B : « $d(x) \ge 0$ pour tout réel $x$ » et la proposition C : « La courbe $\mathcal{C}_f$ est au-dessus de $T$ ».`,
    r`**Étape 1 — Former $d(x)$.**
$f(x) = x^3 - 3x$ et $T(x) = -2$, donc $d(x) = x^3 - 3x + 2$. On vérifie que $x = 1$ est racine double : $d(1) = 0$ et $d'(x) = 3x^2 - 3$ donne $d'(1) = 0$.

**Étape 2 — Factoriser.**
$d(x) = (x - 1)^2(x + 2)$. En développant : $(x^2 - 2x + 1)(x + 2) = x^3 - 3x + 2$, ce qui confirme la factorisation.

**Étape 3 — Étudier le signe et éliminer.**
$(x - 1)^2 \ge 0$, donc $d(x)$ a le signe de $x + 2$ : $d(x) > 0$ pour $x > -2$ (sauf en $x = 1$ où $d = 0$) et $d(x) < 0$ pour $x < -2$. La courbe est donc au-dessus de $T$ pour $x > -2$ avec un contact en $x = 1$, et au-dessous pour $x < -2$. A et B sont fausses (la position change en $-2$) ; D est fausse car $(x - 1)^2$ ne change pas de signe : la courbe touche la tangente en $x = 1$ sans la traverser.

> **Conclusion.** La bonne réponse est la proposition C : « La courbe est au-dessus de la tangente pour $x > -2$ (avec contact en $x = 1$) et au-dessous pour $x < -2$ ».`,
    r`**Étape 1 — Écrire la tangente en $a = 2$.**
$f(2) = 8$ et $f'(x) = 3x^2$, donc $f'(2) = 12$. La tangente est $T(x) = 12(x - 2) + 8 = 12x - 16$.

**Étape 2 — Résoudre $f(x) = T(x)$.**
$x^3 = 12x - 16$ équivaut à $x^3 - 12x + 16 = 0$. Comme $x = 2$ est le point de contact, $x - 2$ est racine double ; on factorise $x^3 - 12x + 16 = (x - 2)^2(x + 4)$.

**Étape 3 — Conclure.**
Les solutions sont $x = 2$ et $x = -4$. Le second point d'intersection a pour abscisse $-4$. Vérification : $f(-4) = (-4)^3 = -64$ et $T(-4) = 12 \times (-4) - 16 = -48 - 16 = -64$.

> **Conclusion.** La réponse est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
$f(x) = \frac{1}{x}$, donc $f(3) = \frac{1}{3}$ et $f'(x) = -\frac{1}{x^2}$, d'où $f'(3) = -\frac{1}{9}$.

**Étape 2 — Écrire la tangente.**
$T : y = -\frac{1}{9}(x - 3) + \frac{1}{3} = -\frac{x}{9} + \frac{1}{3} + \frac{1}{3} = -\frac{x}{9} + \frac{2}{3}$. Cela élimine A, C et D, dont les équations sont incorrectes.

**Étape 3 — Justifier la position relative.**
$d(x) = \frac{1}{x} - \left(-\frac{x}{9} + \frac{2}{3}\right) = \frac{9 + x^2 - 6x}{9x} = \frac{(x - 3)^2}{9x}$. Pour $x > 0$, $d(x) \ge 0$, avec égalité en $x = 3$ : la courbe est au-dessus de $T$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $T : y = -\frac{x}{9} + \frac{2}{3}$ et la courbe est au-dessus de $T$, avec égalité en $x = 3$ ».`,
    r`**Étape 1 — Écrire la tangente en $a = 1$.**
$f(x) = \sqrt{x}$, donc $f(1) = 1$ et $f'(x) = \frac{1}{2\sqrt{x}}$, d'où $f'(1) = \frac{1}{2}$. La tangente est $T(x) = \frac{1}{2}(x - 1) + 1 = \frac{x}{2} + \frac{1}{2}$.

**Étape 2 — Calculer $d(4)$ directement.**
$f(4) = \sqrt{4} = 2$ et $T(4) = \frac{4}{2} + \frac{1}{2} = 2 + \frac{1}{2} = \frac{5}{2}$. Donc $d(4) = 2 - \frac{5}{2} = -\frac{1}{2} = -0{,}5$.

**Étape 3 — Interpréter.**
On peut vérifier que $d(x) = \sqrt{x} - \frac{x}{2} - \frac{1}{2} = -\frac{(\sqrt{x} - 1)^2}{2} \le 0$ : la courbe est au-dessous de sa tangente en $a = 1$, avec égalité en $x = 1$.

> **Conclusion.** La réponse est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Rappeler l'expression de $d(x)$.**
Pour $f(x) = x^2$ et $a$ réel, on a $d(x) = (x - a)^2$. Cette expression est un carré, donc $d(x) \ge 0$ pour tout réel $x$, avec égalité uniquement en $x = a$.

**Étape 2 — Interpréter le signe.**
Comme $d(x) \ge 0$, la parabole est au-dessus de sa tangente de part et d'autre de $a$. Le signe ne change pas au voisinage de $a$ : la tangente ne traverse pas la courbe, elle la touche.

**Étape 3 — Conclure sur l'ordre du contact.**
Le facteur $(x - a)$ est élevé au carré, donc le contact est d'ordre $2$ : c'est C. A et B sont fausses (pas de traversée, ordre $1$ exclu) ; D est fausse puisque la courbe est au-dessus de la tangente, non au-dessous.

> **Conclusion.** La bonne réponse est la proposition C : « Le contact est d'ordre $2$ : la courbe reste du même côté de la tangente au voisinage de $a$ ».`,
    r`**Étape 1 — Écrire la tangente en $a = -2$.**
$f(-2) = -\frac{1}{2}$ et $f'(x) = -\frac{1}{x^2}$, donc $f'(-2) = -\frac{1}{4}$. La tangente est $T(x) = -\frac{1}{4}(x + 2) - \frac{1}{2} = -\frac{x}{4} - 1$.

**Étape 2 — Calculer $d(x)$.**
$d(x) = \frac{1}{x} - \left(-\frac{x}{4} - 1\right) = \frac{4 + x^2 + 4x}{4x} = \frac{(x + 2)^2}{4x}$.

**Étape 3 — Étudier le signe sur $]-\infty\,;\,0[$.**
Pour $x < 0$, le numérateur $(x + 2)^2$ est positif ou nul et le dénominateur $4x$ est strictement négatif. Donc $d(x) \le 0$ pour tout $x < 0$, avec égalité seulement en $x = -2$ : la courbe est au-dessous de la tangente, avec égalité en $x = -2$. C'est D. A est fausse (la courbe n'est jamais strictement au-dessus) ; B et C supposent un changement de signe en $-2$, or $(x + 2)^2$ ne change pas de signe et $4x$ reste négatif sur tout $]-\infty\,;\,0[$.

> **Conclusion.** La bonne réponse est la proposition D : « La courbe est au-dessous de la tangente, avec égalité en $x = -2$ ».`,
    r`**Étape 1 — Vérifier la tangente en $a = -1$.**
$f(-1) = -1 + 3 = 2$ et $f'(-1) = 3 - 3 = 0$ : la tangente est bien la droite horizontale $y = 2$.

**Étape 2 — Résoudre $f(x) = 2$.**
$x^3 - 3x = 2$ équivaut à $x^3 - 3x - 2 = 0$. On factorise : $x^3 - 3x - 2 = (x + 1)^2(x - 2)$. En développant, $(x + 1)^2(x - 2) = (x^2 + 2x + 1)(x - 2) = x^3 - 3x - 2$.

**Étape 3 — Conclure.**
Les solutions sont $x = -1$ (point de contact, racine double) et $x = 2$. La tangente recoupe donc la courbe en $x = 2$. Vérification : $f(2) = 8 - 6 = 2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Écrire la tangente en $a = 1$.**
$f(1) = 1$ et $f'(x) = 4x^3$, donc $f'(1) = 4$. La tangente est $T(x) = 4(x - 1) + 1 = 4x - 3$.

**Étape 2 — Former $d(x)$ et factoriser.**
$d(x) = x^4 - (4x - 3) = x^4 - 4x + 3$. On développe $(x - 1)^2(x^2 + 2x + 3) = (x^2 - 2x + 1)(x^2 + 2x + 3) = x^4 + 0x^3 + 0x^2 - 4x + 3 = x^4 - 4x + 3$.

**Étape 3 — Conclure.**
La forme factorisée est $d(x) = (x - 1)^2(x^2 + 2x + 3)$. On peut remarquer que $x^2 + 2x + 3 = (x + 1)^2 + 2 > 0$, donc $d(x) \ge 0$ : la courbe est au-dessus de sa tangente en $a = 1$.

> **Conclusion.** La réponse est $\boxed{(x - 1)^2(x^2 + 2x + 3)}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $f(x) = x^2$, $d(x) = (x - a)^2 \ge 0$ pour tout $a$, donc la parabole est au-dessus de toutes ses tangentes. A est vraie. B : pour $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$, $d(x) = \frac{(x - a)^2}{a^2x} \ge 0$ car $x > 0$ et $a > 0$, donc l'hyperbole est au-dessus de toutes ses tangentes sur cet intervalle. B est vraie.

**Étape 2 — Réfuter C.**
Pour $f(x) = x^3$ et $a = 0$, $T(x) = 0$ et $d(x) = x^3$. Pour $x > 0$, $d(x) > 0$, donc la courbe est au-dessus de la tangente : la tangente est au-dessous, et non au-dessus. C est fausse.

**Étape 3 — Réfuter D.**
Pour $f(x) = \sqrt{x}$ et $a = 1$, on a $d(x) = -\frac{(\sqrt{x} - 1)^2}{2} \le 0$ : la courbe est au-dessous de sa tangente en $a = 1$, pas au-dessus. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x) = x^2$, la courbe est au-dessus de toutes ses tangentes » et la proposition B : « Pour $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$, la courbe est au-dessus de toutes ses tangentes ».`,
    r`**Étape 1 — Écrire la tangente en $a = 1$.**
Pour $f(x) = x^3 + mx^2$, on a $f(1) = 1 + m$ et $f'(x) = 3x^2 + 2mx$, d'où $f'(1) = 3 + 2m$. La tangente est $T(x) = (3 + 2m)(x - 1) + 1 + m$.

**Étape 2 — Imposer le passage par l'origine.**
La tangente passe par $O(0\,;\,0)$ si et seulement si $T(0) = 0$, soit $(3 + 2m)(0 - 1) + 1 + m = 0$. En développant : $-3 - 2m + 1 + m = 0$, donc $-2 - m = 0$ et $m = -2$.

**Étape 3 — Vérifier.**
Pour $m = -2$, $f(x) = x^3 - 2x^2$ et $T(x) = (-1)(x - 1) - 1 = -x$. Cette droite passe bien par l'origine et est tangente en $a = 1$ puisque $T(1) = -1 = f(1)$ et que son coefficient directeur vaut $-1 = f'(1)$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
  ],
  "1re-derivation-p8-s0": [
    r`**Étape 1 — Rappeler le théorème du cours.**
Si $f$ est dérivable sur un intervalle $I$ et si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est croissante sur $I$. C'est la proposition C.

**Étape 2 — Écarter la stricte croissance.**
Le théorème donne seulement la croissance au sens large. Par exemple, la fonction constante $f(x)=2$ a pour dérivée $f'(x)=0\ge 0$ sur $\mathbb{R}$ : elle est croissante, mais pas strictement croissante. La proposition A est donc fausse en général.

**Étape 3 — Écarter B et D.**
Une dérivée positive ou nulle ne donne pas une fonction décroissante (B) ; $f$ n'est constante que si $f'(x)=0$ pour tout $x$ de $I$, ce qui n'est pas supposé ici (D).

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est croissante sur $I$. ».`,
    r`**Étape 1 — Utiliser le théorème du cours.**
Le cours affirme que si $f$ est dérivable sur un intervalle $I$ et si $f'(x)=0$ pour tout $x\in I$, alors $f$ est constante sur $I$.

**Étape 2 — Comprendre pourquoi.**
Une fonction constante $f(x)=k$ a une dérivée nulle sur $I$. Réciproquement, une dérivée identiquement nulle signifie que la fonction ne varie ni à la hausse ni à la baisse sur l'intervalle : elle garde la même valeur en tout point de $I$.

**Étape 3 — Conclure.**
L'affirmation est exactement celle du théorème : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^2-6x$, on a $f'(x)=2x-6$.

**Étape 2 — Résoudre $f'(x)=0$.**
$$2x-6=0 \iff 2x=6 \iff x=3.$$

**Étape 3 — Interpréter le signe.**
Pour $x<3$, $f'(x)<0$ donc $f$ est décroissante ; pour $x>3$, $f'(x)>0$ donc $f$ est croissante. La dérivée s'annule bien en $x=3$, où le sens de variation change. Ainsi $f$ décroît sur $]-\infty\,;\,3]$ puis croît sur $[3\,;\,+\infty[$.

> **Conclusion.** La solution est $x=\boxed{3}$.`,
    r`**Étape 1 — Reconnaître le théorème de stricte monotonie.**
Le cours énonce : si $f'(x)>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement croissante sur $I$. C'est exactement la proposition A. Un exemple typique est $f(x)=x^3$ sur $\mathbb{R}$ : $f'(x)=3x^2$ est strictement positive sauf en $0$.

**Étape 2 — Réfuter B.**
La condition $f'(x)\ge 0$ ne suffit pas pour la stricte croissance : la fonction constante $f(x)=2$ a $f'(x)=0\ge 0$ sur $\mathbb{R}$, mais elle n'est pas strictement croissante.

**Étape 3 — Réfuter C et D.**
C est fausse : pour $f(x)=x^2$, $f'(0)=0$ alors que $f$ n'est pas constante. D est fausse : si $f'(x)\le 0$, $f$ est décroissante (au sens large), pas strictement croissante. Seule A est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f'(x)>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Appliquer le théorème.**
$f$ est dérivable sur l'intervalle $\mathbb{R}$ et $f'(x)=0$ pour tout réel $x$. Le cours permet donc d'affirmer que $f$ est constante sur $\mathbb{R}$.

**Étape 2 — Utiliser la valeur donnée.**
Puisque $f$ est constante, pour tout réel $x$, $f(x)=f(1)$. Or $f(1)=4$, donc $f(x)=4$ pour tout $x$.

**Étape 3 — Calculer $f(5)$.**
En remplaçant $x$ par $5$, on obtient $f(5)=4$. On n'a pas besoin de connaître l'expression de $f$.

> **Conclusion.** On a $f(5)=\boxed{4}$.`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3-12x$, on a
$$f'(x)=3x^2-12=3(x^2-4)=3(x-2)(x+2).$$

**Étape 2 — Étudier le signe.**
Le trinôme $3(x-2)(x+2)$ a pour racines $-2$ et $2$. Comme le coefficient de $x^2$ est positif, il est positif à l'extérieur des racines et négatif entre elles :
$f'(x)>0$ sur $]-\infty\,;\,-2[$, $f'(x)<0$ sur $]-2\,;\,2[$, $f'(x)>0$ sur $]2\,;\,+\infty[$.

**Étape 3 — En déduire les variations.**
$f$ est donc croissante sur $]-\infty\,;\,-2[$, décroissante sur $]-2\,;\,2[$, puis croissante sur $]2\,;\,+\infty[$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est croissante sur $]-\infty\,;\,-2[$, décroissante sur $]-2\,;\,2[$, croissante sur $]2\,;\,+\infty[$. ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3-6x^2+1$, la dérivée de $x^3$ est $3x^2$, celle de $-6x^2$ est $-12x$, et celle de la constante $1$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=3x^2-12x.$$
On peut aussi factoriser $f'(x)=3x(x-4)$ pour étudier son signe.

**Étape 3 — Vérification.**
En $x=2$, la formule donne $f'(2)=3\times 4-12\times 2=12-24=-12$, résultat cohérent avec un calcul direct terme à terme.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2-12x}$.`,
    r`**Étape 1 — Tester $x \mapsto x^3$.**
Sa dérivée est $3x^2\ge 0$ pour tout réel $x$, et elle ne s'annule qu'en $0$, point isolé. D'après le théorème, $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$. La proposition A est vraie.

**Étape 2 — Tester $x \mapsto x^3-3x$ et $x \mapsto -2x+1$.**
Pour $x^3-3x$, la dérivée vaut $3x^2-3=3(x-1)(x+1)$, qui est négative sur $]-1\,;\,1[$ : la fonction n'est pas croissante sur $\mathbb{R}$. B est fausse.
Pour $-2x+1$, la dérivée vaut $-2<0$ : la fonction est décroissante. D est fausse.

**Étape 3 — Tester $x \mapsto x^3+x$.**
Sa dérivée est $3x^2+1>0$ pour tout réel $x$, donc la fonction est strictement croissante sur $\mathbb{R}$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto x^3$ » et la proposition C : « $x \mapsto x^3+x$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f'(x)\le 0$ sur un intervalle $I$, alors $f$ est décroissante sur $I$ (au sens large). Le théorème ne garantit pas la stricte décroissance.

**Étape 2 — Donner un contre-exemple.**
Prenons la fonction constante $f(x)=3$ sur $\mathbb{R}$. Sa dérivée est $f'(x)=0\le 0$ pour tout $x$, et pourtant $f$ n'est pas strictement décroissante : pour $x_1<x_2$, on a $f(x_1)=f(x_2)$ et non $f(x_1)>f(x_2)$.

**Étape 3 — Conclure.**
L'implication annoncée est donc fausse en général : il faudrait une dérivée strictement négative (sauf éventuellement en des points isolés) pour obtenir la stricte décroissance.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^2-4x+7$, on a $f'(x)=2x-4$.

**Étape 2 — Étudier le signe.**
$$2x-4=0 \iff x=2.$$
Pour $x<2$, $f'(x)<0$ : $f$ est décroissante. Pour $x>2$, $f'(x)>0$ : $f$ est croissante.

**Étape 3 — Conclure et vérifier.**
Le sens de variation change en $x=2$ : $f$ décroît sur $]-\infty\,;\,2]$ puis croît sur $[2\,;\,+\infty[$. Par exemple, $f(1)=4$, $f(2)=3$ et $f(3)=4$ : la fonction diminue bien jusqu'en $x=2$ puis remonte, ce qui confirme le résultat.

> **Conclusion.** La valeur cherchée est $x=\boxed{2}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3+ax+1$, on a $f'(x)=3x^2+a$.

**Étape 2 — Condition pour que $f'\ge 0$ sur $\mathbb{R}$.**
Pour tout réel $x$, $3x^2\ge 0$, donc $3x^2+a\ge a$. Ainsi, si $a\ge 0$, alors $f'(x)\ge 0$ pour tout $x\in\mathbb{R}$ et $f$ est croissante sur $\mathbb{R}$ par le théorème du cours.
Si $a<0$, alors $f'(0)=a<0$ et $f'$ est négative au voisinage de $0$ : $f$ n'est pas croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Les valeurs convenables de $a$ sont donc les réels $a\ge 0$. La plus petite d'entre elles est $0$. Pour $a=0$, $f'(x)=3x^2$ s'annule seulement en $0$, point isolé, donc $f(x)=x^3+1$ est même strictement croissante sur $\mathbb{R}$.

> **Conclusion.** La plus petite valeur cherchée est $a=\boxed{0}$.`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x+\dfrac1x$ et $x>0$ :
$$f'(x)=1-\frac{1}{x^2}=\frac{x^2-1}{x^2}=\frac{(x-1)(x+1)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Sur $]0\,;\,+\infty[$, le dénominateur $x^2$ est strictement positif et $x+1>0$. Le signe de $f'(x)$ est donc celui de $x-1$.
Pour $0<x<1$, $f'(x)<0$ : $f$ est décroissante. Pour $x>1$, $f'(x)>0$ : $f$ est croissante. En $x=1$, $f'(1)=0$.

**Étape 3 — Conclure.**
$f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. C'est la proposition B. On peut vérifier que $f(1)=2$, tandis que $f(0{,}5)=0{,}5+2=2{,}5>2$ et $f(2)=2+0{,}5=2{,}5>2$ : la fonction décroît bien jusqu'en $x=1$ puis remonte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-6x^2+1$, on a $f'(x)=3x^2-12x$.

**Étape 2 — Évaluer en $x=2$.**
$$f'(2)=3\times 2^2-12\times 2=3\times 4-24=12-24=-12.$$

**Étape 3 — Vérifier le signe.**
La valeur $-12$ est négative : en $x=2$, la fonction $f$ est localement décroissante. On peut aussi écrire $f'(x)=3x(x-4)$ ; en $x=2$, $3\times 2\times(2-4)=6\times(-2)=-12$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(2)=\boxed{-12}$.`,
    r`**Étape 1 — Tester $x \mapsto \frac1x$ sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.**
Sur chacun de ces intervalles, la dérivée de $\frac1x$ est $-\frac{1}{x^2}<0$. La fonction $x\mapsto \frac1x$ est donc strictement décroissante sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$. Les propositions A et C sont fausses.

**Étape 2 — Tester $x \mapsto x^2$ sur $[0\,;\,+\infty[$.**
Sa dérivée est $2x$, qui est strictement positive sur $]0\,;\,+\infty[$ et nulle seulement en $0$. Le théorème de stricte monotonie s'applique : $x\mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$. B est vraie.

**Étape 3 — Tester $x \mapsto x^3-3x^2+3x$ sur $\mathbb{R}$.**
Sa dérivée vaut
$$3x^2-6x+3=3(x^2-2x+1)=3(x-1)^2\ge 0.$$
Elle ne s'annule qu'en $1$, point isolé. La fonction est donc strictement croissante sur $\mathbb{R}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \mapsto x^2$ sur $[0\,;\,+\infty[$ » et la proposition D : « $x \mapsto x^3-3x^2+3x$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$. En particulier, $f'(0)=3\times 0^2=0$.

**Étape 2 — Appliquer le théorème de stricte monotonie.**
Sur $\mathbb{R}$, $f'(x)=3x^2>0$ pour tout $x\ne 0$, et $f'$ s'annule seulement en $0$, qui est un point isolé. Le cours affirme alors que $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Le fait que la dérivée s'annule en un point isolé n'empêche donc pas la stricte croissance : l'affirmation est vraie. On peut aussi le vérifier directement : si $x_1<x_2$, alors $x_1^3<x_2^3$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3+ax^2+3x$, on a
$$f'(x)=3x^2+2ax+3.$$

**Étape 2 — Condition pour que ce trinôme soit positif ou nul partout.**
Le coefficient de $x^2$ vaut $3>0$, donc le trinôme $f'(x)$ est positif ou nul pour tout réel $x$ si et seulement si son discriminant est négatif ou nul :
$$\Delta=(2a)^2-4\times 3\times 3=4a^2-36\le 0.$$
Ainsi $a^2\le 9$, c'est-à-dire $-3\le a\le 3$.

**Étape 3 — Conclure pour la plus grande valeur.**
La plus grande valeur de $a$ vérifiant cette condition est $a=3$. Pour $a=3$, $f'(x)=3x^2+6x+3=3(x+1)^2\ge 0$, avec une annulation seulement en $-1$ : $f$ est strictement croissante sur $\mathbb{R}$.

> **Conclusion.** La plus grande valeur cherchée est $a=\boxed{3}$.`,
    r`**Étape 1 — Exploiter les hypothèses.**
$f'(x)\ge 0$ pour tout $x\in I$, et $f'(x)=0$ en un seul point $a$ de $I$. Par conséquent, pour tout $x\in I$ avec $x\ne a$, on a $f'(x)>0$.

**Étape 2 — Appliquer le théorème de stricte monotonie.**
La dérivée $f'$ est donc strictement positive sur $I$ sauf éventuellement au point isolé $a$. Le théorème du cours affirme alors que $f$ est strictement croissante sur $I$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
A et B sont fausses puisque $f$ est strictement croissante, donc ni constante ni seulement croissante au sens large. D est fausse : une fonction strictement croissante n'est pas décroissante.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Développer $(x+2)^2$.**
Pour tout réel $x$ :
$$(x+2)^2=x^2+4x+4.$$
Donc
$$f(x)=(x^2+4x+4)-x^2-4x+3.$$

**Étape 2 — Simplifier.**
Les termes $x^2$, $4x$ et $-4x$ s'annulent :
$$f(x)=4+3=7.$$
La fonction $f$ est donc constante sur $\mathbb{R}$. On peut aussi le vérifier avec la dérivée : $f'(x)=2(x+2)-2x-4=2x+4-2x-4=0$ pour tout réel $x$.

**Étape 3 — Calculer $f(5)$.**
Puisque $f$ est constante de valeur $7$, on a $f(x)=7$ pour tout réel $x$, en particulier $f(5)=7$.

> **Conclusion.** On obtient $f(5)=\boxed{7}$.`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : $f'(x)\ge 0$ sur $I$ et $f'(x)=0$ en un seul point signifie que $f'(x)>0$ partout ailleurs, donc $f$ est strictement croissante sur $I$ d'après le théorème.
B est fausse : $f'(x)\le 0$ donne seulement que $f$ est décroissante. Par exemple, la fonction constante $f(x)=2$ a $f'=0\le 0$ mais n'est pas strictement décroissante.

**Étape 2 — Analyser C.**
C est vraie : c'est le troisième point du théorème du cours. Si $f'(x)=0$ pour tout $x\in I$, alors $f$ est constante sur $I$.

**Étape 3 — Analyser D.**
D est vraie : c'est le quatrième point du théorème. Si $f'$ est strictement positive sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement croissante sur $I$. L'hypothèse de A est d'ailleurs un cas particulier de D, avec un seul point d'annulation. Seules A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x)\ge 0$ sur $I$ et $f'(x)=0$ en un seul point de $I$, alors $f$ est strictement croissante sur $I$. », la proposition C : « Si $f'(x)=0$ pour tout $x$ de $I$, alors $f$ est constante sur $I$. » et la proposition D : « Si $f'(x)>0$ sur $I$ sauf en un point isolé, alors $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Dériver chaque terme.**
Pour $x>0$, la dérivée de $x$ est $1$. La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$.

**Étape 2 — Additionner.**
Par linéarité de la dérivation :
$$f'(x)=1-\frac{1}{x^2}.$$
On peut aussi écrire $f'(x)=\dfrac{x^2-1}{x^2}=\dfrac{(x-1)(x+1)}{x^2}$ pour étudier le signe.

**Étape 3 — Vérification.**
En $x=1$, la formule donne $f'(1)=1-1=0$. En $x=2$, elle donne $f'(2)=1-\dfrac14=\dfrac34>0$ : cohérent avec la croissance de $f$ sur $]1\,;\,+\infty[$.

> **Conclusion.** L'expression cherchée est $\boxed{1-1/x^2}$.`,
  ],
  "1re-derivation-p8-s1": [
    r`**Étape 1 — Énoncer la réciproque partielle.**
Le cours affirme : si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. C'est la proposition B.

**Étape 2 — Écarter la stricte positivité.**
La stricte croissance n'impose pas $f'(x)>0$ partout. Par exemple $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$, pourtant $f'(0)=0$. La proposition A est donc trop forte.

**Étape 3 — Écarter C et D.**
Une fonction croissante non constante n'a pas une dérivée négative ou nulle partout : C et D contredisent le résultat. D correspondrait à une fonction constante.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(x)\ge 0$ pour tout $x\in I$. ».`,
    r`**Étape 1 — Adapter la réciproque partielle.**
Le cours énonce la propriété pour une fonction croissante : $f$ croissante et dérivable sur $I$ donne $f'(x)\ge 0$ sur $I$. Pour une fonction décroissante, le résultat analogue s'obtient en appliquant le premier à $-f$, qui est croissante, ou en refaisant la démonstration avec les inégalités renversées.

**Étape 2 — Vérifier le signe du taux d'accroissement.**
Soit $a\in I$. Si $h>0$ et $a+h\in I$, la décroissance donne $f(a+h)\le f(a)$, donc le numérateur est négatif ou nul et $h>0$ : le quotient est négatif ou nul. Si $h<0$, alors $f(a+h)\ge f(a)$ : le numérateur est positif ou nul et le dénominateur négatif, donc le quotient est encore négatif ou nul.

**Étape 3 — Passer à la limite.**
La limite du quotient, qui est $f'(a)$, est donc négative ou nulle. Ainsi $f'(a)\le 0$ pour tout $a\in I$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=2x+3$, la dérivée est constante : $f'(x)=2$ pour tout réel $x$.

**Étape 2 — Évaluer en $x=1$.**
On a donc $f'(1)=2$.

**Étape 3 — Vérifier la cohérence.**
La dérivée vaut $2>0$ sur $\mathbb{R}$ : la fonction $f$ est bien strictement croissante sur $\mathbb{R}$, ce qui est cohérent avec la réciproque partielle qui exige seulement $f'(x)\ge 0$.

> **Conclusion.** On obtient $f'(1)=\boxed{2}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
La fonction $f(x)=x^3$ est dérivable sur $\mathbb{R}$ et strictement croissante sur $\mathbb{R}$ : si $x_1<x_2$, alors $x_1^3<x_2^3$.

**Étape 2 — Calculer la dérivée.**
On a $f'(x)=3x^2$, donc $f'(0)=0$. Ainsi $f'(0)$ n'est pas strictement positif, alors que $f$ est strictement croissante.

**Étape 3 — Conclure.**
La réciproque partielle du cours donne seulement $f'(x)\ge 0$ pour une fonction croissante ; elle ne permet pas d'exiger $f'(x)>0$ partout. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$ :
$$f'(0)=3\times 0^2=0.$$

**Étape 3 — Interpréter.**
La dérivée s'annule en $0$. Pourtant $f$ est strictement croissante sur $\mathbb{R}$ : la tangente en $O$ est horizontale (d'équation $y=0$), mais la courbe continue de monter en traversant cette tangente. Cela illustre qu'une fonction strictement croissante peut avoir un nombre dérivé nul.

> **Conclusion.** On obtient $f'(0)=\boxed{0}$.`,
    r`**Étape 1 — Utiliser la croissance.**
Comme $h>0$, on a $a+h>a$. La fonction $f$ étant croissante sur $I$, elle conserve l'ordre : $f(a+h)\ge f(a)$.

**Étape 2 — Étudier le quotient.**
Le numérateur $f(a+h)-f(a)$ est donc positif ou nul, et le dénominateur $h$ est strictement positif. Le quotient d'une quantité positive ou nulle par une quantité strictement positive est positif ou nul. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
B donne le mauvais sens d'inégalité. C est vrai mais ne justifie pas le signe du quotient. D utiliserait le résultat que l'on cherche à démontrer : le raisonnement serait circulaire.

> **Conclusion.** La bonne réponse est la proposition A : « Car $f(a+h)\ge f(a)$ par croissance et $h>0$. ».`,
    r`**Étape 1 — Utiliser la croissance avec $h<0$.**
Ici $h<0$, donc $a+h<a$. La fonction $f$ étant croissante, on en déduit $f(a+h)\le f(a)$.

**Étape 2 — Étudier les signes du quotient.**
Le numérateur $f(a+h)-f(a)$ est donc négatif ou nul. Le dénominateur $h$ est strictement négatif. Le quotient de deux quantités négatives (ou d'un numérateur nul par un dénominateur négatif) est positif ou nul. C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
A et B donnent un quotient négatif, ce qui est faux : le numérateur et le dénominateur ont le même signe. C est faux : le signe est bien déterminé, il est positif ou nul.

> **Conclusion.** La bonne réponse est la proposition D : « Il est positif ou nul, car le numérateur et le dénominateur sont négatifs ou nuls. ».`,
    r`**Étape 1 — Utiliser la réciproque partielle.**
$f$ est dérivable et décroissante sur $[1\,;\,3]$. La réciproque partielle (version décroissante) donne $f'(x)\le 0$ pour tout $x\in[1\,;\,3]$. En particulier, $f'(2)\le 0$.

**Étape 2 — Calculer $f'(x)$.**
Pour $f(x)=x^3-6x^2+9x$ :
$$f'(x)=3x^2-12x+9.$$

**Étape 3 — Calculer $f'(2)$.**
$$f'(2)=3\times 2^2-12\times 2+9=12-24+9=-3.$$
On obtient bien $f'(2)=-3\le 0$, ce qui est cohérent avec la décroissance de $f$ sur $[1\,;\,3]$.

> **Conclusion.** On obtient $f'(2)=\boxed{-3}$.`,
    r`**Étape 1 — Énoncer la réciproque partielle.**
Si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.

**Étape 2 — Prendre la contraposée.**
La contraposée de « si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$ » est : « s'il existe $a\in I$ tel que $f'(a)<0$, alors $f$ n'est pas croissante sur $I$ ».

**Étape 3 — Conclure.**
L'énoncé correspond exactement à cette contraposée : l'affirmation est donc vraie. Avec $f'(a)<0$, le taux d'accroissement est négatif pour $h$ assez petit, ce qui empêche la croissance sur $I$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=\dfrac1x$, la dérivée est $f'(x)=-\dfrac{1}{x^2}$ pour tout $x>0$.

**Étape 2 — Évaluer en $x=2$.**
$$f'(2)=-\frac{1}{2^2}=-\frac14=-0{,}25.$$

**Étape 3 — Vérifier la cohérence.**
On obtient $f'(2)=-0{,}25<0$. Plus généralement, $f'(x)<0$ pour tout $x\in]0\,;\,+\infty[$, donc $f$ est strictement décroissante sur cet intervalle, ce qui est bien compatible avec la réciproque partielle qui impose $f'(x)\le 0$.

> **Conclusion.** On obtient $f'(2)=\boxed{-0.25}$.`,
    r`**Étape 1 — Rappeler la situation.**
Dans la démonstration, pour $h\ne 0$ assez petit, on a établi que $T(h)=\dfrac{f(a+h)-f(a)}{h}\ge 0$.

**Étape 2 — Passer à la limite.**
Comme $f$ est dérivable en $a$, la fonction $T$ admet pour limite $f'(a)$ quand $h$ tend vers $0$. Le théorème sur les limites affirme que la limite d'une fonction positive ou nulle est positive ou nulle. Donc $f'(a)\ge 0$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
A est faux : la dérivabilité donne l'existence de la limite, pas son signe. B est faux : le signe de $h$ n'intervient pas dans le passage à la limite. D est faux : le taux d'accroissement n'est pas constant en général, il tend vers $f'(a)$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que la limite, quand $h$ tend vers $0$, d'une fonction positive ou nulle est positive ou nulle. ».`,
    r`**Étape 1 — Analyser A, C et D.**
A est vraie : c'est la réciproque partielle du cours (fonction croissante et dérivable $\Rightarrow$ dérivée positive ou nulle).
C est vraie : c'est la version analogue pour une fonction décroissante.
D est vraie : c'est le théorème du cours (dérivée positive ou nulle $\Rightarrow$ fonction croissante).

**Étape 2 — Réfuter B.**
B est fausse : la stricte croissance n'impose pas une dérivée strictement positive partout. Par exemple $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$, mais $f'(0)=0$.

**Étape 3 — Conclure.**
Les seules implications toujours vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. », la proposition C : « Si $f$ est décroissante sur $I$, alors $f'(x)\le 0$ pour tout $x\in I$. » et la proposition D : « Si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est croissante sur $I$. ».`,
    r`**Étape 1 — Appliquer la réciproque partielle.**
$f$ est dérivable et croissante sur $[-2\,;\,5]$. Donc $f'(x)\ge 0$ pour tout $x\in[-2\,;\,5]$. En particulier, $m=f'(-1)\ge 0$.

**Étape 2 — En déduire la plus petite valeur entière.**
Les nombres entiers positifs ou nuls sont $0,1,2,\ldots$. La plus petite valeur entière possible pour $m$ est donc $0$.

**Étape 3 — Vérifier que $0$ est atteignable.**
Prenons par exemple $f(x)=\dfrac{(x+1)^3}{24}$ sur $[-2\,;\,5]$. Sa dérivée vaut $f'(x)=\dfrac{3(x+1)^2}{24}=\dfrac{(x+1)^2}{8}\ge 0$, donc $f$ est croissante. On a $f'(-1)=0$ et $f'(3)=\dfrac{16}{8}=2$. Les conditions sont bien compatibles avec $m=0$.

> **Conclusion.** La plus petite valeur entière possible est $m=\boxed{0}$.`,
    r`**Étape 1 — Utiliser la réciproque partielle.**
Si $f$ est dérivable et croissante sur $I$, alors $f'(a)\ge 0$ pour tout $a\in I$.

**Étape 2 — Voir que la valeur $0$ est autorisée.**
Rien n'interdit à $f'$ de s'annuler en un point : la condition est $f'(a)\ge 0$, pas $f'(a)>0$. Si $f'(a)=0$, la tangente en $A(a\,;\,f(a))$ a pour coefficient directeur $0$ : elle est horizontale.

**Étape 3 — Donner un exemple.**
Pour $f(x)=x^3$ sur $\mathbb{R}$, $f$ est strictement croissante et $f'(0)=0$ : la tangente en $O(0\,;\,0)$ est la droite horizontale $y=0$. La courbe admet donc bien une tangente horizontale en un point de $I$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser A et B.**
A est compatible : une fonction croissante peut avoir $f'(a)=0$ en un point, par exemple $f(x)=x^3$ sur $\mathbb{R}$ avec $a=0$.
B est incompatible : si $f$ est dérivable et croissante sur $I$, la réciproque partielle impose $f'(a)\ge 0$ en tout point $a\in I$. On ne peut donc pas avoir $f'(a)=-1$.

**Étape 2 — Analyser C.**
C est compatible, et même toujours vraie : c'est précisément la conclusion de la réciproque partielle.

**Étape 3 — Analyser D.**
D est compatible : par exemple $f(x)=x^3+x$ a pour dérivée $f'(x)=3x^2+1>0$ pour tout réel $x$ et est croissante sur $\mathbb{R}$. Seules les situations A, C et D sont compatibles.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(a)=0$ pour un point $a\in I$. », la proposition C : « $f'(x)\ge 0$ pour tout $x\in I$. » et la proposition D : « $f'(x)>0$ pour tout $x\in I$. ».`,
    r`**Étape 1 — Traduire la croissance en condition sur $f'$.**
Pour $f(x)=x^3+ax^2+x$, on a
$$f'(x)=3x^2+2ax+1.$$
La réciproque partielle dit que si $f$ est croissante sur $\mathbb{R}$, alors $f'(x)\ge 0$ pour tout $x\in\mathbb{R}$. Réciproquement, si $f'(x)\ge 0$ pour tout $x$, le théorème du cours donne que $f$ est croissante sur $\mathbb{R}$. Les deux conditions sont donc équivalentes.

**Étape 2 — Condition sur le discriminant.**
Le trinôme $f'(x)=3x^2+2ax+1$ a un coefficient de $x^2$ égal à $3>0$. Il est positif ou nul pour tout réel $x$ si et seulement si son discriminant est négatif ou nul :
$$\Delta=(2a)^2-4\times 3\times 1=4a^2-12\le 0.$$
Donc $a^2\le 3$, soit $-\sqrt3\le a\le\sqrt3$.

**Étape 3 — Choisir le plus grand entier.**
Or $\sqrt3\approx 1{,}732$. Les entiers compris entre $-\sqrt3$ et $\sqrt3$ sont $-1$, $0$ et $1$. Le plus grand est $1$.

**Étape 4 — Vérification.**
Pour $a=1$, $f'(x)=3x^2+2x+1=3\left(x+\dfrac13\right)^2+\dfrac23>0$ : $f$ est bien croissante sur $\mathbb{R}$.

> **Conclusion.** Le plus grand entier cherché est $a=\boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
On a $f'(x)=3x(x+2)$. Le facteur $3$ est positif. Le facteur $x$ est négatif sur $]-\infty\,;\,0[$ et positif sur $]0\,;\,+\infty[$ ; le facteur $x+2$ est négatif sur $]-\infty\,;\,-2[$ et positif sur $]-2\,;\,+\infty[$.

**Étape 2 — Dresser le signe du produit.**
Sur $]-\infty\,;\,-2[$, les deux facteurs $x$ et $x+2$ sont négatifs, leur produit est positif.
Sur $]-2\,;\,0[$, $x<0$ et $x+2>0$, le produit est négatif.
Sur $]0\,;\,+\infty[$, les deux facteurs sont positifs, le produit est positif.
Ainsi $f'(x)>0$ sur $]-\infty\,;\,-2[\cup]0\,;\,+\infty[$ et $f'(x)<0$ sur $]-2\,;\,0[$.

**Étape 3 — Conclure.**
C'est la proposition B : $f$ est croissante sur $]-\infty\,;\,-2[$, décroissante sur $]-2\,;\,0[$, puis croissante sur $]0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(x)>0$ sur $]-\infty\,;\,-2[$ et sur $]0\,;\,+\infty[$, $f'(x)<0$ sur $]-2\,;\,0[$. ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=2x^3-3x^2$ :
$$f'(x)=6x^2-6x=6x(x-1).$$

**Étape 2 — Montrer que $f$ est décroissante sur $[0\,;\,1]$.**
Pour $x\in[0\,;\,1]$, on a $x\ge 0$ et $x-1\le 0$, donc $f'(x)=6x(x-1)\le 0$. D'après le théorème du cours, $f$ est décroissante sur $[0\,;\,1]$.

**Étape 3 — Calculer $f'\left(\dfrac12\right)$ et vérifier.**
$$f'\left(\frac12\right)=6\times\left(\frac12\right)^2-6\times\frac12=6\times\frac14-3=\frac32-3=-\frac32=-1{,}5.$$
On obtient $f'\left(\dfrac12\right)=-1{,}5\le 0$, ce qui est cohérent avec la décroissance de $f$ sur $[0\,;\,1]$ : la réciproque partielle imposait en effet $f'\le 0$ sur cet intervalle.

> **Conclusion.** On obtient $f'\left(\dfrac12\right)=\boxed{-1.5}$.`,
    r`**Étape 1 — Analyser A et B.**
Soit $a\in I$.
Si $h>0$ et $a+h\in I$, alors $a+h>a$ et la croissance donne $f(a+h)\ge f(a)$. Le numérateur est positif ou nul et $h>0$, donc le quotient est positif ou nul : A est vraie.
Si $h<0$ et $a+h\in I$, alors $a+h<a$ et $f(a+h)\le f(a)$. Le numérateur est négatif ou nul et $h<0$ : le quotient est encore positif ou nul. B est vraie.

**Étape 2 — Analyser C.**
En faisant tendre $h$ vers $0$, le quotient tend vers $f'(a)$. Comme il est toujours positif ou nul, sa limite est positive ou nulle : $f'(a)\ge 0$ pour tout $a\in I$. Il est donc impossible d'avoir $f'(a)=-1$. C est fausse.

**Étape 3 — Analyser D.**
D est vraie : la valeur $0$ est autorisée, par exemple pour $f(x)=x^3$ sur $\mathbb{R}$, qui est croissante et vérifie $f'(0)=0$. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $a\in I$ et tout $h>0$ tel que $a+h\in I$, le taux $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul. », la proposition B : « Pour tout $a\in I$ et tout $h<0$ tel que $a+h\in I$, le taux $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul. » et la proposition D : « Il est possible que $f'(a)=0$ en un point $a\in I$. ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3-3x^2+3x-1$ :
la dérivée de $x^3$ est $3x^2$, celle de $-3x^2$ est $-6x$, celle de $3x$ est $3$, et celle de la constante $-1$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=3x^2-6x+3.$$
On peut aussi factoriser : $f'(x)=3(x^2-2x+1)=3(x-1)^2$.

**Étape 3 — Vérification.**
La forme factorisée montre que $f'(x)\ge 0$ pour tout réel $x$, avec une annulation en $x=1$ seulement. Ainsi $f$ est strictement croissante sur $\mathbb{R}$, ce qui est cohérent avec $f(x)=(x-1)^3$.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2-6x+3}$.`,
  ],
  "1re-derivation-p8-s2": [
    r`**Étape 1 — Interpréter le signe de $f'$ avant et après $a$.**
Si $f'$ passe du signe $+$ au signe $-$ en $a$, alors $f$ est croissante juste avant $a$ et décroissante juste après $a$.

**Étape 2 — Appliquer le lien avec les extremums.**
La fonction $f$ monte jusqu'au point d'abscisse $a$, puis redescend : elle est donc plus grande en $a$ qu'aux points voisins. $f$ admet un maximum local en $a$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
A décrit le cas d'un passage de $-$ à $+$, pas de $+$ à $-$. C est faux puisque le changement de signe garantit un extremum local. D est faux : une fonction constante a une dérivée nulle partout, elle ne change pas de signe.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un maximum local en $a$. ».`,
    r`**Étape 1 — Interpréter le signe de $f'$ avant et après $a$.**
Si $f'$ passe du signe $-$ au signe $+$ en $a$, alors $f$ est décroissante juste avant $a$ et croissante juste après $a$.

**Étape 2 — Appliquer la règle du cours.**
La fonction $f$ descend jusqu'au point d'abscisse $a$, puis remonte : elle est donc plus petite en $a$ qu'aux points voisins. $f$ admet un minimum local en $a$. C'est la proposition D. On pense à l'exemple $f(x)=x^2$ en $a=0$ : $f'$ est négative pour $x<0$, positive pour $x>0$, et $f(0)=0$ est un minimum local.

**Étape 3 — Écarter les autres propositions.**
A correspond au passage de $+$ à $-$ (maximum local). B est faux puisque le changement de signe donne bien un extremum. C est faux : $f$ n'est pas décroissante sur tout $I$, elle décroît seulement avant $a$ puis croît après $a$.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ admet un minimum local en $a$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^2-6x+5$, on a $f'(x)=2x-6$.

**Étape 2 — Étudier le signe de $f'(x)$.**
$$2x-6=0 \iff x=3.$$
Pour $x<3$, $f'(x)<0$ : $f$ est décroissante. Pour $x>3$, $f'(x)>0$ : $f$ est croissante. La dérivée s'annule donc en $3$ en passant de $-$ à $+$ : $f$ admet un minimum local en $3$.

**Étape 3 — Calculer la valeur de l'extremum.**
$$f(3)=3^2-6\times 3+5=9-18+5=-4.$$
Le minimum local vaut $-4$.

> **Conclusion.** La valeur de l'extremum local est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=-x^2+4x+1$, on a $f'(x)=-2x+4$.

**Étape 2 — Étudier le signe de $f'(x)$.**
$$-2x+4=0 \iff x=2.$$
Comme le coefficient de $x$ est $-2<0$, $f'(x)>0$ pour $x<2$ et $f'(x)<0$ pour $x>2$. La dérivée s'annule en $2$ en passant de $+$ à $-$ : $f$ admet un maximum local en $2$.

**Étape 3 — Calculer la valeur de l'extremum.**
$$f(2)=-2^2+4\times 2+1=-4+8+1=5.$$
Le maximum local vaut $5$.

> **Conclusion.** La valeur de l'extremum local est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ est croissante avant $a$ et décroissante après $a$ : $f$ admet un maximum local en $a$, pas un minimum local.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=-x^2$ et $a=0$. On a $f'(x)=-2x$ : $f'$ est positive pour $x<0$, nulle en $0$ et négative pour $x>0$. Elle passe bien de $+$ à $-$ en $0$. Or $f(0)=0$ est un maximum local (et même global) de $f$, ce n'est pas un minimum local.

**Étape 3 — Conclure.**
L'affirmation échange maximum et minimum : elle est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3-3x^2$ :
$$f'(x)=3x^2-6x=3x(x-2).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Les racines sont $0$ et $2$ ; le coefficient de $x^2$ dans $3x(x-2)$ est positif, donc $f'(x)>0$ à l'extérieur des racines et $f'(x)<0$ entre les racines.
Ainsi $f'$ s'annule en $0$ en passant de $+$ à $-$ (maximum local) et en $2$ en passant de $-$ à $+$ (minimum local).

**Étape 3 — Calculer la valeur du minimum local.**
Le minimum local est atteint en $x=2$ :
$$f(2)=2^3-3\times 2^2=8-12=-4.$$

> **Conclusion.** La valeur du minimum local est $\boxed{-4}$.`,
    r`**Étape 1 — Lire le signe avant $1$.**
Pour $x<1$, $f'(x)>0$ : la fonction $f$ est croissante avant $1$.

**Étape 2 — Lire le signe après $1$.**
Pour $x>1$, $f'(x)<0$ : la fonction $f$ est décroissante après $1$.

**Étape 3 — Conclure.**
La dérivée s'annule en $1$ en passant du signe $+$ au signe $-$. D'après le cours, $f$ admet un maximum local en $1$. C'est la proposition B. Les autres propositions contredisent cette règle : il ne s'agit ni d'un minimum, ni d'une absence d'extremum, ni d'une fonction constante.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un maximum local en $1$. ».`,
    r`**Étape 1 — Analyser les cas A et B.**
A : si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ admet un maximum local en $a$ : c'est vrai.
B : si $f'$ s'annule en $a$ en passant de $-$ à $+$, alors $f$ admet un minimum local en $a$ : c'est vrai.

**Étape 2 — Analyser le cas C.**
C : si $f'$ s'annule en $a$ sans changer de signe, le cours ne permet pas de conclure à un extremum ; c'est faux en général. Par exemple, pour $f(x)=x^3$, $f'(x)=3x^2$ s'annule en $0$ sans changer de signe, et $f$ n'a pas d'extremum en $0$.

**Étape 3 — Analyser le cas D.**
D : la règle du cours exige que $f'$ s'annule en $a$ en changeant de signe. Si $f'$ ne s'annule pas en $a$, on n'est pas dans cette situation ; de plus, pour une fonction dérivable, un changement de signe de $f'$ se fait par une annulation. D est faux. Seuls A et B donnent un extremum local.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'$ s'annule en $a$ en passant de $+$ à $-$. » et la proposition B : « $f'$ s'annule en $a$ en passant de $-$ à $+$. ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=-x^3+3x^2$ :
$$f'(x)=-3x^2+6x=-3x(x-2).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Les racines sont $0$ et $2$. Le coefficient de $x^2$ est $-3<0$, donc le trinôme est négatif à l'extérieur des racines et positif entre elles :
$f'(x)<0$ sur $]-\infty\,;\,0[$, $f'(x)>0$ sur $]0\,;\,2[$, $f'(x)<0$ sur $]2\,;\,+\infty[$.
La dérivée passe de $-$ à $+$ en $0$ (minimum local) et de $+$ à $-$ en $2$ (maximum local).

**Étape 3 — Calculer la valeur du maximum local.**
Le maximum local est atteint en $x=2$ :
$$f(2)=-2^3+3\times 2^2=-8+12=4.$$

> **Conclusion.** La valeur du maximum local est $\boxed{4}$.`,
    r`**Étape 1 — Distinguer local et global.**
Le changement de signe de $f'$ en $a$ donne un extremum local : $f(a)$ est plus grand (ou plus petit) que les valeurs prises au voisinage de $a$, mais pas nécessairement sur tout l'ensemble de définition.

**Étape 2 — Donner un exemple.**
Pour $f(x)=x^3-3x^2$, on a $f'(x)=3x(x-2)$. La dérivée s'annule en $0$ en passant de $+$ à $-$ : $f(0)=0$ est un maximum local. Pourtant, quand $x$ tend vers $+\infty$, $f(x)$ tend vers $+\infty$, donc $0$ n'est pas un maximum global de $f$ sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Un extremum local n'est pas forcément global : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=2x^3-3x^2-12x$ :
$$f'(x)=6x^2-6x-12=6(x^2-x-2)=6(x-2)(x+1).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Les racines sont $-1$ et $2$. Le coefficient de $x^2$ est positif, donc $f'(x)>0$ sur $]-\infty\,;\,-1[$, $f'(x)<0$ sur $]-1\,;\,2[$ et $f'(x)>0$ sur $]2\,;\,+\infty[$.
En $-1$, $f'$ passe de $+$ à $-$ : maximum local. En $2$, $f'$ passe de $-$ à $+$ : minimum local.

**Étape 3 — Calculer la valeur du maximum local.**
$$f(-1)=2(-1)^3-3(-1)^2-12(-1)=-2-3+12=7.$$

> **Conclusion.** La valeur du maximum local est $\boxed{7}$.`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^4-2x^2$ :
$$f'(x)=4x^3-4x=4x(x^2-1)=4x(x-1)(x+1).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Les racines sont $-1$, $0$ et $1$. En testant le signe de chaque facteur sur les intervalles, on obtient : $f'(x)<0$ sur $]-\infty\,;\,-1[$, $f'(x)>0$ sur $]-1\,;\,0[$, $f'(x)<0$ sur $]0\,;\,1[$ et $f'(x)>0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Identifier les extrema locaux.**
En $-1$, $f'$ passe de $-$ à $+$ : minimum local, de valeur $f(-1)=1-2=-1$.
En $0$, $f'$ passe de $+$ à $-$ : maximum local, de valeur $f(0)=0$.
En $1$, $f'$ passe de $-$ à $+$ : minimum local, de valeur $f(1)=1-2=-1$.
La proposition A est donc vraie : maximum local en $0$, minima locaux en $-1$ et en $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un maximum local en $0$ et deux minima locaux en $-1$ et en $1$. ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^4-4x^3$ :
$$f'(x)=4x^3-12x^2=4x^2(x-3).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le facteur $4x^2$ est positif ou nul, et il s'annule en $0$. Le signe de $f'(x)$ est donc celui de $x-3$ pour $x\ne 0$ :
$f'(x)<0$ pour $x<3$ avec $x\ne 0$, $f'(x)=0$ en $0$ et en $3$, $f'(x)>0$ pour $x>3$.

**Étape 3 — Identifier les extrema locaux.**
En $0$, $f'$ s'annule sans changer de signe (négative avant et après) : pas d'extremum local en $0$.
En $3$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $3$.
Sa valeur est
$$f(3)=3^4-4\times 3^3=81-108=-27.$$

> **Conclusion.** La valeur de l'extremum local est $\boxed{-27}$.`,
    r`**Étape 1 — Étudier $x \mapsto x^2$ et $x \mapsto x^3$ en $0$.**
Pour $x^2$, la dérivée $2x$ est négative pour $x<0$ et positive pour $x>0$ : elle passe de $-$ à $+$ en $0$, donc $x^2$ admet un minimum local en $0$. La proposition A est vraie.
Pour $x^3$, la dérivée $3x^2$ est positive ou nulle et ne change pas de signe en $0$ : pas d'extremum local en $0$. B est fausse.

**Étape 2 — Étudier $x \mapsto x^4$ et $x \mapsto -x^2$ en $0$.**
Pour $x^4$, la dérivée $4x^3$ est négative pour $x<0$ et positive pour $x>0$ : minimum local en $0$. C est vraie.
Pour $-x^2$, la dérivée $-2x$ est positive pour $x<0$ et négative pour $x>0$ : maximum local en $0$. D est vraie.

**Étape 3 — Conclure.**
Les fonctions qui admettent un extremum local en $0$ sont $x^2$, $x^4$ et $-x^2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto x^2$ », la proposition C : « $x \mapsto x^4$ » et la proposition D : « $x \mapsto -x^2$ ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x+\dfrac4x$ et $x>0$ :
$$f'(x)=1-\frac{4}{x^2}=\frac{x^2-4}{x^2}=\frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$.**
Sur $]0\,;\,+\infty[$, le dénominateur $x^2$ est strictement positif et $x+2>0$. Le signe de $f'(x)$ est donc celui de $x-2$ :
$f'(x)<0$ sur $]0\,;\,2[$, $f'(x)=0$ en $2$, $f'(x)>0$ sur $]2\,;\,+\infty[$.
La dérivée passe de $-$ à $+$ en $2$ : $f$ admet un minimum local en $2$.

**Étape 3 — Calculer la valeur de ce minimum.**
$$f(2)=2+\frac42=2+2=4.$$

> **Conclusion.** La valeur du minimum local est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $f'(x)$ à l'aide de la dérivée d'un quotient.**
Pour $f(x)=\dfrac{x}{x^2+1}$, posons $u(x)=x$ et $v(x)=x^2+1$, donc $u'(x)=1$ et $v'(x)=2x$ :
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{1\times(x^2+1)-x\times 2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le dénominateur $(x^2+1)^2$ est strictement positif. Le signe de $f'(x)$ est donc celui de $1-x^2=(1-x)(1+x)$ :
$f'(x)<0$ sur $]-\infty\,;\,-1[$, $f'(x)>0$ sur $]-1\,;\,1[$, $f'(x)<0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Identifier le maximum local et sa valeur.**
En $-1$, $f'$ passe de $-$ à $+$ : minimum local. En $1$, $f'$ passe de $+$ à $-$ : maximum local. Sa valeur est
$$f(1)=\frac{1}{1^2+1}=\frac12=0{,}5.$$

> **Conclusion.** La valeur du maximum local est $\boxed{0.5}$.`,
    r`**Étape 1 — Lire le signe avant et après $-2$.**
Pour $x<-2$, $f'(x)<0$ : $f$ est décroissante. Pour $-2<x<3$, $f'(x)>0$ : $f$ est croissante. En $-2$, $f'$ s'annule en passant de $-$ à $+$ : $f$ admet un minimum local en $-2$.

**Étape 2 — Lire le signe avant et après $3$.**
Pour $-2<x<3$, $f'(x)>0$ : $f$ est croissante. Pour $x>3$, $f'(x)<0$ : $f$ est décroissante. En $3$, $f'$ s'annule en passant de $+$ à $-$ : $f$ admet un maximum local en $3$.

**Étape 3 — Conclure.**
$f$ admet un minimum local en $-2$ et un maximum local en $3$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ admet un minimum local en $-2$ et un maximum local en $3$. ».`,
    r`**Étape 1 — Exprimer $f'(x)$.**
Pour $f(x)=x^3+ax^2+bx$ :
$$f'(x)=3x^2+2ax+b.$$

**Étape 2 — Utiliser les annulations de $f'$.**
$f'$ s'annule en $0$ en changeant de signe, donc en particulier $f'(0)=0$ :
$$f'(0)=b=0.$$
$f'$ s'annule aussi en $2$ en changeant de signe, donc $f'(2)=0$ :
$$f'(2)=3\times 2^2+2a\times 2+b=12+4a+b=0.$$
Comme $b=0$, on obtient $12+4a=0$, soit $a=-3$.

**Étape 3 — Vérifier et calculer $a+b$.**
Avec $a=-3$ et $b=0$, $f'(x)=3x^2-6x=3x(x-2)$. Cette dérivée s'annule bien en $0$ (passage de $+$ à $-$) et en $2$ (passage de $-$ à $+$). On a donc
$$a+b=-3+0=-3.$$

> **Conclusion.** On obtient $a+b=\boxed{-3}$.`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est la règle du cours pour un maximum local ($f'$ passe de $+$ à $-$).
B est vraie : c'est la règle du cours pour un minimum local ($f'$ passe de $-$ à $+$).

**Étape 2 — Analyser C.**
C est fausse : un extremum local ne compare $f(a)$ qu'aux valeurs prises au voisinage de $a$. Par exemple, pour $f(x)=x^3-3x^2$, $f(0)=0$ est un maximum local, mais $f(x)$ tend vers $+\infty$ quand $x$ tend vers $+\infty$ : $0$ n'est pas un maximum global.

**Étape 3 — Analyser D.**
D est vraie : c'est exactement l'idée de l'exemple précédent. Un extremum local peut ne pas être global. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ admet un maximum local en $a$. », la proposition B : « Si $f'$ s'annule en $a$ en passant de $-$ à $+$, alors $f$ admet un minimum local en $a$. » et la proposition D : « Un extremum local n'est pas nécessairement un extremum global. ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3-3x^2-9x+5$ :
la dérivée de $x^3$ est $3x^2$, celle de $-3x^2$ est $-6x$, celle de $-9x$ est $-9$, et celle de la constante $5$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=3x^2-6x-9.$$
On peut factoriser : $f'(x)=3(x^2-2x-3)=3(x-3)(x+1)$.

**Étape 3 — Vérification et lien avec les extremums.**
La forme factorisée s'annule en $-1$ et en $3$, et $f'$ passe de $+$ à $-$ en $-1$ (maximum local) puis de $-$ à $+$ en $3$ (minimum local). L'expression développée demandée est bien $3x^2-6x-9$.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2-6x-9}$.`,
  ],
  "1re-derivation-p8-s3": [
    r`**Étape 1 — Chercher un contre-exemple à « $f'(a)=0$ donne un extremum ».**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$. Pourtant $f'(x)>0$ pour $x<0$ comme pour $x>0$ : la dérivée ne change pas de signe en $0$. La fonction $f$ est strictement croissante sur $\mathbb{R}$ et n'admet ni maximum local ni minimum local en $0$. L'annulation de la dérivée ne suffit donc pas.

**Étape 2 — Justifier la proposition A.**
Le contre-exemple précédent montre que l'implication « $f'(a)=0$ implique un extremum local en $a$ » est fausse. Il faut de plus que $f'$ change de signe en $a$. La proposition A est donc vraie.

**Étape 3 — Écarter B, C et D.**
B et D affirment qu'un extremum (respectivement un maximum) existe toujours : c'est faux avec $x^3$ en $0$. C est fausse : pour $f(x)=x^3$, on a bien $f'(0)=0$ mais $f$ n'est pas constante.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(a)=0$ ne suffit pas pour avoir un extremum local en $a$. ».`,
    r`**Étape 1 — Tester l'affirmation sur un exemple.**
Prenons $f(x)=x^3$. Sa dérivée est $f'(x)=3x^2$, donc $f'(0)=0$. La fonction $f$ est strictement croissante sur $\mathbb{R}$ : si $x_1<x_2$, alors $x_1^3<x_2^3$.

**Étape 2 — Vérifier l'absence d'extremum.**
Pour $x<0$, on a $f(x)=x^3<0=f(0)$ ; pour $x>0$, on a $f(x)=x^3>0=f(0)$. Au voisinage de $0$, la fonction prend donc des valeurs plus petites à gauche et plus grandes à droite : $f(0)=0$ n'est ni un maximum local ni un minimum local.

**Étape 3 — Conclure.**
L'annulation $f'(0)=0$ ne suffit pas à donner un extremum : l'affirmation est fausse. Pour obtenir un extremum, il faut que $f'$ s'annule en changeant de signe, comme pour $f(x)=x^2$ en $0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x)=x^5$, la dérivée est $f'(x)=5x^4$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$ :
$$f'(0)=5\times 0^4=0.$$

**Étape 3 — Interpréter le résultat.**
Pour $x\ne 0$, on a $f'(x)=5x^4>0$ : la dérivée est strictement positive partout sauf en $0$, où elle s'annule en un point isolé. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $0$. La tangente en $O$ est pourtant horizontale, d'équation $y=0$ : c'est la mise en garde du cours, $f'(0)=0$ ne suffit pas pour conclure à un extremum.

> **Conclusion.** On obtient $f'(0)=\boxed{0}$.`,
    r`**Étape 1 — Calculer $f'(x)$ et l'étudier en $0$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$. Pour tout $x\ne 0$, $f'(x)>0$ : la dérivée ne change pas de signe en $0$.

**Étape 2 — Étudier les variations de $f$.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$. En particulier, pour $x<0$, $f(x)=x^3<0=f(0)$, et pour $x>0$, $f(x)=x^3>0=f(0)$. La valeur $f(0)=0$ n'est donc ni un maximum local ni un minimum local.

**Étape 3 — Écarter les autres propositions.**
A et B sont fausses puisque $f$ n'a pas d'extremum en $0$. C est fausse : $f'(x)=3x^2\ge 0$ montre que $f$ est croissante, pas décroissante. Seule D est exacte : $f'(0)=0$ sans extremum local en $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(0)=0$ mais $f$ n'admet pas d'extremum local en $0$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=\dfrac{1}{x}$ définie sur $\mathbb{R}^*$, la dérivée est $f'(x)=-\dfrac{1}{x^2}$. Pour tout $x\ne 0$, $f'(x)<0$.

**Étape 2 — Appliquer le théorème sur chaque intervalle.**
Sur $]-\infty\,;\,0[$, la dérivée est strictement négative : $f$ est strictement décroissante sur cet intervalle. De même, sur $]0\,;\,+\infty[$, $f$ est strictement décroissante.

**Étape 3 — Prendre deux points de part et d'autre de $0$.**
On a $-1<1$, mais $f(-1)=-1$ et $f(1)=1$, donc $f(-1)<f(1)$. Une fonction décroissante sur $\mathbb{R}^*$ aurait dû renverser l'ordre : $f(-1)>f(1)$. Ce n'est pas le cas : $f$ n'est pas décroissante sur $\mathbb{R}^*$. La décroissance doit s'entendre sur un intervalle, pas sur une réunion d'intervalles.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les deux images.**
Pour $f(x)=\dfrac{1}{x}$ :
$$f(2)=\frac{1}{2}=0{,}5 \qquad\text{et}\qquad f(-2)=\frac{1}{-2}=-\frac{1}{2}=-0{,}5.$$

**Étape 2 — Calculer la différence demandée.**
$$f(2)-f(-2)=\frac12-\left(-\frac12\right)=\frac12+\frac12=1.$$

**Étape 3 — Interpréter.**
On a $-2<2$ et pourtant $f(-2)=-0{,}5<0{,}5=f(2)$ : l'ordre n'est pas renversé, donc $f$ n'est pas décroissante sur $\mathbb{R}^*$. Ce n'est pas contradictoire avec $f'(x)=-\dfrac{1}{x^2}<0$ : le théorème de décroissance s'applique séparément sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, pas sur leur réunion $\mathbb{R}^*$, qui n'est pas un intervalle.

> **Conclusion.** On obtient $f(2)-f(-2)=\boxed{1}$.`,
    r`**Étape 1 — Utiliser le théorème sur chaque intervalle.**
Sur $]-\infty\,;\,0[$, on a $f'(x)=-\dfrac{1}{x^2}<0$ : par le théorème du cours, $f$ est strictement décroissante sur cet intervalle. Sur $]0\,;\,+\infty[$, de même, $f'$ est strictement négative, donc $f$ est strictement décroissante sur cet intervalle.

**Étape 2 — Montrer que la conclusion ne s'étend pas à la réunion.**
On a $-1<1$, mais $f(-1)=-1$ et $f(1)=1$, donc $f(-1)<f(1)$. L'ordre n'est pas renversé : $f$ n'est pas décroissante sur $\mathbb{R}^*$. Le théorème ne s'applique pas sur $\mathbb{R}^*$ car cet ensemble n'est pas un intervalle et $f$ n'y est pas dérivable en $0$.

**Étape 3 — Conclure.**
A est fausse, C est fausse puisqu'on a un contre-exemple à la décroissance sur $\mathbb{R}^*$, D est fausse puisque $f$ décroît sur chaque intervalle. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Analyser $x\mapsto x^3$ et $x\mapsto x^5$.**
Pour $f(x)=x^3$, $f'(x)=3x^2$, donc $f'(0)=0$. La dérivée est positive ou nulle et ne s'annule qu'en $0$ sans changer de signe : $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum local en $0$. La proposition A convient.
Pour $f(x)=x^5$, $f'(x)=5x^4$, donc $f'(0)=0$. De même, $f'$ ne change pas de signe en $0$ et $f$ est strictement croissante sur $\mathbb{R}$ : pas d'extremum en $0$. La proposition C convient.

**Étape 2 — Analyser $x\mapsto x^4$ et $x\mapsto x^2$.**
Pour $x^4$, $f'(x)=4x^3$ est négative pour $x<0$ et positive pour $x>0$ : elle passe de $-$ à $+$ en $0$, donc $x^4$ admet un minimum local en $0$. La proposition B est exclue.
Pour $x^2$, $f'(x)=2x$ change aussi de signe en $0$ (de $-$ à $+$) : $x^2$ admet un minimum local en $0$. La proposition D est exclue.

**Étape 3 — Conclure.**
Seules $x\mapsto x^3$ et $x\mapsto x^5$ vérifient $f'(0)=0$ sans extremum local en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto x^3$ » et la proposition C : « $x \mapsto x^5$ ».`,
    r`**Étape 1 — Calculer $f'(x)$ et $f'(0)$.**
Pour $f(x)=x^4$, la dérivée est $f'(x)=4x^3$. En $0$, on obtient $f'(0)=4\times 0^3=0$.

**Étape 2 — Étudier le signe de $f'(x)$.**
Si $x<0$, alors $x^3<0$ et $f'(x)<0$ : $f$ est décroissante sur $]-\infty\,;\,0]$. Si $x>0$, alors $x^3>0$ et $f'(x)>0$ : $f$ est croissante sur $[0\,;\,+\infty[$. La dérivée s'annule en $0$ en passant du signe $-$ au signe $+$.

**Étape 3 — Conclure sur l'extremum.**
La fonction $f$ admet donc un minimum local en $0$ (c'est même un minimum global). On peut aussi le voir directement : pour tout réel $x\ne 0$, $x^4>0=f(0)$. L'affirmation est vraie : ici $f'(0)=0$ donne bien un extremum, car la dérivée change de signe.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2+3x+2$, on dérive terme à terme :
$$f'(x)=3x^2-6x+3.$$

**Étape 2 — Évaluer en $x=1$.**
$$f'(1)=3\times 1^2-6\times 1+3=3-6+3=0.$$

**Étape 3 — Interpréter.**
On factorise : $f'(x)=3(x^2-2x+1)=3(x-1)^2\ge 0$. La dérivée s'annule seulement en $1$, sans changer de signe : $f$ est strictement croissante sur $\mathbb{R}$. En effet, $f(x)=(x-1)^3+3$, donc $f(x)<3$ pour $x<1$ et $f(x)>3$ pour $x>1$ : $f(1)=3$ n'est pas un extremum. On vérifie ainsi la mise en garde : $f'(1)=0$ ne suffit pas pour avoir un extremum.

> **Conclusion.** On obtient $f'(1)=\boxed{0}$.`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3+3x^2+3x-1$, la dérivée de $x^3$ est $3x^2$, celle de $3x^2$ est $6x$, celle de $3x$ est $3$, et celle de la constante $-1$ est $0$.

**Étape 2 — Écrire et factoriser le résultat.**
On obtient
$$f'(x)=3x^2+6x+3=3(x^2+2x+1)=3(x+1)^2.$$

**Étape 3 — Vérifier la mise en garde.**
La forme factorisée montre que $f'(x)\ge 0$ pour tout réel $x$, avec une annulation en $x=-1$ seulement. La dérivée ne change pas de signe en $-1$ : $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $-1$. On peut aussi écrire $f(x)=(x+1)^3-2$. L'expression développée demandée est $3x^2+6x+3$.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2+6x+3}$.`,
    r`**Étape 1 — Déterminer la tangente en $0$.**
Pour $f(x)=x^3$, on a $f(0)=0$ et $f'(x)=3x^2$, donc $f'(0)=0$. La tangente en $O(0\,;\,0)$ a pour équation $y=0$ : elle est horizontale.

**Étape 2 — Étudier le signe de $f'(x)$.**
Pour tout $x\ne 0$, $f'(x)=3x^2>0$. La dérivée s'annule en $0$ sans changer de signe : $f$ est strictement croissante sur $\mathbb{R}$, elle ne change pas de sens de variation en $0$.

**Étape 3 — Conclure sur l'extremum.**
Pour $x<0$, $f(x)<0=f(0)$ ; pour $x>0$, $f(x)>0=f(0)$. Donc $f(0)=0$ n'est ni un maximum local ni un minimum local. La proposition A est exacte. B, C et D sont fausses : il n'y a pas d'extremum en $0$. L'erreur serait de croire que $f'(0)=0$ suffit pour conclure à un extremum.

> **Conclusion.** La bonne réponse est la proposition A : « La tangente en $0$ est horizontale, mais $f$ ne change pas de sens de variation en $0$. ».`,
    r`**Étape 1 — Analyser la proposition A.**
La dérivée de $f(x)=\dfrac{1}{x}$ est $f'(x)=-\dfrac{1}{x^2}$. Pour tout $x\ne 0$, $x^2>0$ donc $f'(x)<0$. La proposition A est vraie.

**Étape 2 — Analyser les propositions B et C.**
Sur $]-\infty\,;\,0[$, la dérivée est strictement négative : par le théorème du cours, $f$ est strictement décroissante sur cet intervalle. La proposition B est vraie.
Sur $]0\,;\,+\infty[$, de même, $f'<0$ donc $f$ est strictement décroissante sur cet intervalle. La proposition C est vraie.

**Étape 3 — Analyser la proposition D.**
Prenons $-1<1$. On a $f(-1)=-1$ et $f(1)=1$, donc $f(-1)<f(1)$ : l'ordre n'est pas renversé. La fonction $f$ n'est donc pas décroissante sur $\mathbb{R}^*$, qui n'est pas un intervalle. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x)=-\dfrac{1}{x^2}<0$ pour tout $x\ne 0$. », la proposition B : « $f$ est strictement décroissante sur $]-\infty\,;\,0[$. » et la proposition C : « $f$ est strictement décroissante sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=-\dfrac{1}{x}$ définie sur $\mathbb{R}^*$, la dérivée est $f'(x)=\dfrac{1}{x^2}$. Pour tout $x\ne 0$, $f'(x)>0$.

**Étape 2 — Appliquer le théorème sur chaque intervalle.**
Sur $]-\infty\,;\,0[$, $f'(x)>0$ : $f$ est strictement croissante sur cet intervalle. Sur $]0\,;\,+\infty[$, $f'(x)>0$ également : $f$ est strictement croissante sur cet intervalle aussi.

**Étape 3 — Étudier la réunion $\mathbb{R}^*$.**
On a $-1<1$, mais $f(-1)=1$ et $f(1)=-1$, donc $f(-1)>f(1)$. L'ordre est renversé, ce qui interdit à $f$ d'être croissante sur $\mathbb{R}^*$. Le théorème ne s'applique pas sur la réunion car elle n'est pas un intervalle. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2+3x$, on a
$$f'(x)=3x^2-6x+3.$$

**Étape 2 — Évaluer en $x=2$.**
$$f'(2)=3\times 2^2-6\times 2+3=3\times 4-12+3=12-12+3=3.$$

**Étape 3 — Vérifier.**
On peut écrire $f'(x)=3(x-1)^2$, d'où $f'(2)=3\times(2-1)^2=3\times 1=3$. Cette valeur est strictement positive : en $2$, la fonction $f$ est localement croissante, ce qui est cohérent avec le fait que $f'(x)\ge 0$ pour tout réel $x$ et que $f$ est strictement croissante sur $\mathbb{R}$.

> **Conclusion.** On obtient $f'(2)=\boxed{3}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3+mx^2+3x-1$ :
$$f'(x)=3x^2+2mx+3.$$

**Étape 2 — Condition pour que $f'(x)\ge 0$ partout.**
Le coefficient de $x^2$ dans $f'(x)$ vaut $3>0$. Le trinôme $3x^2+2mx+3$ est donc positif ou nul pour tout réel $x$ si et seulement si son discriminant est négatif ou nul :
$$\Delta=(2m)^2-4\times 3\times 3=4m^2-36\le 0.$$
Ainsi $m^2\le 9$, c'est-à-dire $-3\le m\le 3$. La plus grande valeur possible est $m=3$.

**Étape 3 — Vérifier pour $m=3$.**
Pour $m=3$, $f'(x)=3x^2+6x+3=3(x+1)^2\ge 0$, avec une annulation en $-1$ seulement. La dérivée ne change pas de signe en $-1$ : $f$ est strictement croissante sur $\mathbb{R}$ et n'admet aucun extremum local en $-1$. On illustre ainsi les deux mises en garde : signe de $f'$ sur un intervalle, et annulation de $f'$ sans changement de signe.

> **Conclusion.** La plus grande valeur cherchée est $m=\boxed{3}$.`,
    r`**Étape 1 — Utiliser le théorème du cours.**
$f$ est dérivable sur $\mathbb{R}$ et $f'(x)\ge 0$ pour tout réel $x$ : d'après le théorème, $f$ est croissante sur $\mathbb{R}$. La proposition D est fausse (elle affirme une stricte décroissance) et la proposition B est fausse : $f'$ n'est pas identiquement nulle, rien n'oblige $f$ à être constante.

**Étape 2 — Exploiter $f'(a)=0$.**
L'annulation de $f'$ en $a$ ne force pas un extremum local. C'est la première mise en garde : avec $f(x)=x^3$, on a $f'(x)=3x^2\ge 0$, $f'(0)=0$, et pourtant $f$ n'admet pas d'extremum en $0$. La proposition A est donc fausse.

**Étape 3 — Valider la proposition C.**
La fonction $f$ est bien croissante sur $\mathbb{R}$, et l'exemple $x^3$ montre qu'avec $f'(a)=0$ elle peut n'admettre aucun extremum local en $a$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est croissante sur $\mathbb{R}$ et peut n'avoir aucun extremum local en $a$. ».`,
    r`**Étape 1 — Analyser les propositions A et B.**
A est fausse : la première mise en garde rappelle que $f'(a)=0$ ne suffit pas. Avec $f(x)=x^3$, $f'(0)=0$ mais $f$ est strictement croissante et n'a pas d'extremum en $0$.
B est vraie : pour $f(x)=x^3$, $f'(x)=3x^2$ donc $f'(0)=0$, et $f$ n'admet pas d'extremum local en $0$ puisque $f(x)<0$ pour $x<0$ et $f(x)>0$ pour $x>0$.

**Étape 2 — Analyser la proposition C.**
Pour $f(x)=\dfrac{1}{x}$, on a $f'(x)=-\dfrac{1}{x^2}<0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ : $f$ est strictement décroissante sur chacun de ces deux intervalles. En revanche, $-1<1$ donne $f(-1)=-1<1=f(1)$ : $f$ n'est pas décroissante sur $\mathbb{R}^*$. C est vraie.

**Étape 3 — Analyser la proposition D.**
D est fausse : la réciproque partielle donne seulement $f'(x)\le 0$. Par exemple $f(x)=-x^3$ est strictement décroissante sur $\mathbb{R}$, mais $f'(0)=-3\times 0^2=0$, et non strictement négatif. Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La fonction $x\mapsto x^3$ vérifie $f'(0)=0$ et n'admet pas d'extremum local en $0$. » et la proposition C : « La fonction $x\mapsto \dfrac{1}{x}$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Développer $f(x)$.**
On développe le cube : $(x+1)^3=x^3+3x^2+3x+1$. Donc
$$f(x)=(x^3+3x^2+3x+1)-3x=x^3+3x^2+1.$$

**Étape 2 — Dériver l'expression obtenue.**
La dérivée de $x^3$ est $3x^2$, celle de $3x^2$ est $6x$, et celle de la constante $1$ est $0$ :
$$f'(x)=3x^2+6x.$$

**Étape 3 — Vérifier et interpréter.**
On peut factoriser $f'(x)=3x(x+2)$. La dérivée s'annule en $0$ et en $-2$ en changeant de signe : en $0$, $f'$ passe de $-$ à $+$, donc $f$ admet un minimum local en $0$ (de valeur $f(0)=1$). Ici $f'(0)=0$ donne bien un extremum, précisément parce que $f'$ change de signe. L'expression demandée est $3x^2+6x$.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2+6x}$.`,
    r`**Étape 1 — Analyser les hypothèses.**
$f$ est dérivable sur l'intervalle $I$ et $f'(x)\le 0$ pour tout $x\in I$. De plus, $f'$ s'annule en un seul point $a$ de $I$, donc pour tout $x\in I$ avec $x\ne a$, on a $f'(x)<0$.

**Étape 2 — Appliquer le théorème de stricte monotonie.**
La dérivée $f'$ est strictement négative sur $I$ sauf éventuellement au point isolé $a$. L'énoncé analogue du théorème pour la stricte décroissance affirme alors que $f$ est strictement décroissante sur $I$. L'affirmation est donc vraie.

**Étape 3 — Exemple de vérification.**
Prenons $f(x)=-x^3$ sur $I=\mathbb{R}$. Sa dérivée $f'(x)=-3x^2$ est négative ou nulle, et nulle seulement en $0$. La fonction $f$ est bien strictement décroissante sur $\mathbb{R}$ : si $x_1<x_2$, alors $x_1^3<x_2^3$ donc $-x_1^3>-x_2^3$.

> **Conclusion.** La réponse est « vrai ».`,
  ],
  "1re-derivation-p9-s0": [
    r`**Étape 1 — Énoncer la règle du produit.**
Pour deux fonctions dérivables $u$ et $v$, la dérivée du produit est
$$(uv)' = u'v + uv'.$$
On dérive l'un des facteurs en laissant l'autre, puis on additionne.

**Étape 2 — Contrôler sur un cas connu.**
Avec $u=v=x$, on a $u'=v'=1$, donc $(x^2)' = 1 \times x + x \times 1 = 2x$, ce qui est le bon résultat.

**Étape 3 — Éliminer les distracteurs.**
$u'v'$ donnerait $1$ au lieu de $2x$ ; $u'v - uv'$ est le numérateur de la dérivée d'un quotient ; $\frac{u'}{v'}$ n'a aucun sens ici.

> **Conclusion.** La bonne réponse est la proposition C : « $u'v + uv'$ ».`,
    r`**Étape 1 — Appliquer la vraie règle.**
On sait que $(x^2)' = 2x$. Avec la règle du produit : $(x \times x)' = 1 \times x + x \times 1 = 2x$.

**Étape 2 — Comparer à la valeur proposée.**
La fausse règle $(uv)'=u'v'$ donnerait $(x^2)' = 1 \times 1 = 1$, qui est différent de $2x$ (par exemple $2$ pour $x=1$).

**Étape 3 — Conclure.**
La valeur $1$ n'est pas la dérivée de $x^2$ : le test sur $u=v=x$ réfute bien la règle $(uv)'=u'v'$.

> **Conclusion.** La réponse est « non » : $(x^2)' = 2x \neq 1$.`,
    r`**Étape 1 — Identifier la forme.**
$f(x) = (x^2+1)^3$ est de la forme $u^3$ avec $u(x) = x^2+1$, donc $u'(x) = 2x$.

**Étape 2 — Appliquer la dérivée de $u^n$.**
$$(u^n)' = n\,u^{n-1} \times u'.$$
Ici $n=3$ :
$$f'(x) = 3(x^2+1)^2 \times 2x = 6x(x^2+1)^2.$$

**Étape 3 — Éviter le piège.**
Oublier le facteur $u' = 2x$ donnerait $3(x^2+1)^2$, qui est faux. La factorisation $6x(x^2+1)^2$ est développée dans la réponse attendue.

> **Conclusion.** On a $f'(x) = \boxed{6x(x^2+1)^2}$.`,
    r`**Étape 1 — Identifier la forme composée.**
$(3x-1)^4$ est de la forme $u^4$ avec $u(x) = 3x-1$ et $u'(x) = 3$.

**Étape 2 — Dériver.**
$$f'(x) = 4(3x-1)^3 \times u'(x) = 4(3x-1)^3 \times 3 = 12(3x-1)^3.$$

**Étape 3 — Lire le coefficient.**
En comparant à $k(3x-1)^3$, on lit $k = 12$. L'erreur classique consiste à oublier le coefficient $a=3$ de la forme $ax+b$ et à répondre $4$.

> **Conclusion.** Le coefficient vaut $\boxed{12}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h > 0$,
$$\frac{\sqrt{0+h} - \sqrt{0}}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}.$$

**Étape 2 — Étudier la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $\frac{1}{\sqrt{h}}$ tend vers $+\infty$ : il n'y a pas de limite finie.

**Étape 3 — Interpréter graphiquement.**
La courbe de $\sqrt{x}$ admet une tangente verticale à l'origine : la fonction n'est pas dérivable en $0$, bien que $\sqrt{0} = 0$ existe.

> **Conclusion.** La bonne réponse est la proposition B : « Non, la tangente est verticale ».`,
    r`**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
$u(x) = x+1$ donc $u'(x) = 1$ ; $v(x) = x-1$ donc $v'(x) = 1$, avec $v(x) \neq 0$ pour $x \neq 1$.

**Étape 2 — Appliquer la formule du quotient.**
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{1 \times (x-1) - (x+1) \times 1}{(x-1)^2} = \frac{x-1-x-1}{(x-1)^2} = \frac{-2}{(x-1)^2}.$$

**Étape 3 — Vérifier.**
Le numérateur est bien constant égal à $-2$ ; la dérivée garde le signe négatif sur chaque intervalle de définition. L'ordre $u'v - uv'$ est essentiel.

> **Conclusion.** On a $f'(x) = \boxed{-2/(x-1)^2}$.`,
    r`**Étape 1 — Énoncer la formule du quotient.**
Pour $v \neq 0$,
$$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}.$$
On retrouve l'ordre « dérivée du haut fois le bas, moins le haut fois la dérivée du bas ».

**Étape 2 — Valider la proposition A.**
La proposition A reproduit exactement cette formule : c'est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B est l'opposé de la bonne formule (l'ordre est inversé) ; C est un faux produit de dérivées ; D divise $u'$ par $v'$, ce qui n'a aucun sens pour une dérivée de quotient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{u'v - uv'}{v^2}$ ».`,
    r`**Étape 1 — Dériver $f(x)=\frac{1}{x}$.**
On peut écrire $f(x) = \frac{1}{x}$ avec $u=1$ ($u'=0$) et $v=x$ ($v'=1$) :
$$f'(x) = \frac{0 \times x - 1 \times 1}{x^2} = -\frac{1}{x^2}.$$

**Étape 2 — Évaluer en $x=2$.**
$$f'(2) = -\frac{1}{2^2} = -\frac{1}{4} = -0{,}25.$$

**Étape 3 — Vérifier.**
$2 \neq 0$ donc $f$ est bien dérivable en $2$ ; le résultat est négatif, cohérent avec la décroissance de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $f'(2) = \boxed{-0.25}$.`,
    r`**Étape 1 — Vérifier l'hypothèse de définition.**
Pour étudier la dérivabilité de $f(x)=\frac{1}{x}$ en $0$, il faudrait déjà que $f(0)$ existe. Or $0$ n'appartient pas à l'ensemble de définition $\mathbb{R}^*$ de $f$.

**Étape 2 — Conclure sur la dérivabilité.**
$f$ n'est donc pas définie en $0$, donc pas dérivable en $0$ ; de plus, $\frac{1}{h}$ n'a pas de limite finie quand $h$ tend vers $0$.

**Étape 3 — Situer le domaine.**
$f$ est dérivable sur $\mathbb{R}^* = ]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$, avec $f'(x) = -\frac{1}{x^2}$ sur chacun de ces intervalles.

> **Conclusion.** La réponse est « non » : $\frac{1}{x}$ n'est pas dérivable en $0$.`,
    r`**Étape 1 — Condition pour dériver $\sqrt{u}$.**
La dérivée de $\sqrt{u}$ vaut $\frac{u'}{2\sqrt{u}}$ et n'existe que lorsque $u > 0$ (strictement).

**Étape 2 — Appliquer à $u(x)=2x+5$.**
Il faut $2x+5 > 0$, c'est-à-dire $x > -\frac{5}{2}$. De plus $f'(x) = \frac{2}{2\sqrt{2x+5}} = \frac{1}{\sqrt{2x+5}}$.

**Étape 3 — Choisir le bon crochet.**
En $x = -\frac{5}{2}$, la racine s'annule et $f$ n'est pas dérivable (tangente verticale) : la borne est exclue, donc $f$ est dérivable sur $]-\frac{5}{2}\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\frac{5}{2}\,;\,+\infty[$ ».`,
    r`**Étape 1 — Identifier la forme.**
$f(x) = \sqrt{x^2+1}$ est de la forme $\sqrt{u}$ avec $u(x) = x^2+1$. Pour tout réel $x$, $x^2 \ge 0$ donc $u(x) \ge 1 > 0$ : $f$ est dérivable sur $\mathbb{R}$ tout entier.

**Étape 2 — Dériver.**
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Contrôler.**
Le facteur $u' = 2x$ ne doit pas être oublié : sans lui on obtiendrait $\frac{1}{2\sqrt{x^2+1}}$, qui est faux. La simplification par $2$ est valable pour tout $x$.

> **Conclusion.** On a $f'(x) = \boxed{x/\sqrt{x^2+1}}$.`,
    r`**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
$u(x) = 2x+1$ donc $u'(x) = 2$ ; $v(x) = x^2+1$ donc $v'(x) = 2x$. Le dénominateur $v^2 = (x^2+1)^2$ ne s'annule jamais.

**Étape 2 — Appliquer la formule du quotient.**
$$u'v - uv' = 2(x^2+1) - (2x+1)(2x) = 2x^2+2 - (4x^2+2x) = -2x^2-2x+2.$$
Donc $f'(x) = \frac{-2x^2-2x+2}{(x^2+1)^2}$.

**Étape 3 — Éliminer les autres options.**
B et C ont un numérateur de signe opposé ou faux : ils viennent d'une erreur sur l'ordre $u'v - uv'$. D est un quotient de dérivées, sans rapport avec la dérivée d'un quotient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{-2x^2-2x+2}{(x^2+1)^2}$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
$f(x) = x^2$, donc $f(3) = 9$ et $f'(x) = 2x$, d'où $f'(3) = 6$.

**Étape 2 — Écrire l'équation de la tangente.**
$$y = f'(3)(x-3) + f(3) = 6(x-3) + 9 = 6x - 18 + 9 = 6x - 9.$$
L'ordonnée à l'origine (valeur en $x=0$) est $-9$.

**Étape 3 — Contrôler avec la formule directe.**
L'ordonnée à l'origine vaut $f(a) - a f'(a) = 9 - 3 \times 6 = 9 - 18 = -9$. On ne confond pas avec $f(3) = 9$.

> **Conclusion.** L'ordonnée à l'origine de la tangente est $\boxed{-9}$.`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x) = x^3$ donc $f'(x) = 3x^2$, et en particulier $f'(0) = 0$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $3x^2 \ge 0$, avec $f'(x) > 0$ pour $x \neq 0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
$f$ ne change de sens de variation ni en $0$ ni ailleurs : $f'(0)=0$ mais $0$ n'est pas un extremum. L'annulation de la dérivée est une condition nécessaire, pas suffisante, pour un extremum intérieur.

> **Conclusion.** La réponse est « non » : $f'(0)=0$ mais $0$ n'est pas un extremum de $f$.`,
    r`**Étape 1 — Calculer la dérivée de $f(x)=\frac{1}{x}$.**
Sur $\mathbb{R}^*$, $f'(x) = -\frac{1}{x^2} < 0$. Le signe négatif est exact.

**Étape 2 — Rappeler l'hypothèse du théorème.**
Le lien « $f'<0$ donc $f$ décroissante » s'applique sur un intervalle. Or $\mathbb{R}^*$ n'est pas un intervalle : c'est la réunion de deux intervalles disjoints $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$.

**Étape 3 — Vérifier le contre-exemple.**
$f$ décroît sur chaque intervalle séparément, mais $-1 < 1$ et $f(-1) = -1 < 1 = f(1)$ : $f$ n'est pas décroissante sur $\mathbb{R}^*$. La proposition C explique correctement le piège.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $\mathbb{R}^*$ n'est pas un intervalle : $f$ est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ séparément ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
$f(x) = x\sqrt{x+1}$ est le produit de $u(x)=x$ (de dérivée $1$) et de $v(x)=\sqrt{x+1}$ (de dérivée $\frac{1}{2\sqrt{x+1}}$ pour $x>-1$).
$$f'(x) = 1 \times \sqrt{x+1} + x \times \frac{1}{2\sqrt{x+1}}.$$

**Étape 2 — Mettre au même dénominateur.**
$$f'(x) = \frac{2(x+1) + x}{2\sqrt{x+1}} = \frac{2x+2+x}{2\sqrt{x+1}} = \frac{3x+2}{2\sqrt{x+1}}.$$

**Étape 3 — Préciser le domaine.**
La racine impose $x+1>0$, donc $f'$ est définie sur $]-1\,;\,+\infty[$. Le facteur $x$ ne s'oublie pas dans le second terme du produit.

> **Conclusion.** On a $f'(x) = \boxed{(3x+2)/(2\sqrt{x+1})}$.`,
    r`**Étape 1 — Distinguer les deux lignes.**
Dans un tableau de variations, la ligne de $f$ contient les valeurs de la fonction, en particulier les valeurs des extremums et les limites.

**Étape 2 — Rôle de la ligne de $f'$.**
La ligne de $f'$ contient les signes de la dérivée : $f'>0$ sur un intervalle signifie que $f$ est croissante, $f'<0$ qu'elle est décroissante. Elle donne donc le sens de variation de $f$.

**Étape 3 — Éliminer les distracteurs.**
A, C et D parlent des valeurs ou de la tangente : ce sont des informations portées par $f$, pas par $f'$.

> **Conclusion.** La bonne réponse est la proposition B : « À donner le sens de variation de $f$ ».`,
    r`**Étape 1 — Comprendre l'origine de la simplification.**
$f'(x) = \frac{2x(x-2)}{x^2}$ n'est définie que pour $x \neq 0$, car on ne divise pas par $x^2 = 0$.

**Étape 2 — Simplifier en gardant le domaine.**
Pour $x \neq 0$, on peut simplifier par $x$ : $f'(x) = \frac{2(x-2)}{x}$. Cette écriture garde encore $x$ au dénominateur, donc reste définie seulement pour $x \neq 0$.

**Étape 3 — Conclure.**
Simplifier par un facteur qui peut s'annuler ne fait pas disparaître la condition : il faut conserver $x \neq 0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : on doit conserver la condition $x \neq 0$.`,
    r`**Étape 1 — Écrire l'équation correcte de la tangente.**
Pour une fonction $f$ dérivable en $a$, la tangente en $a$ a pour équation $y = f'(a)(x-a) + f(a)$. Son ordonnée à l'origine est $f(a) - a f'(a)$.

**Étape 2 — Appliquer à $f(x)=x^2$ en $a=2$.**
$f(2)=4$ et $f'(2)=4$. La tangente est $y = 4(x-2)+4 = 4x-8+4 = 4x-4$.

**Étape 3 — Analyser l'erreur de l'élève.**
L'élève écrit $y = 4x + 4$ : il a pris $f(2)=4$ comme ordonnée à l'origine. Or l'ordonnée à l'origine vaut $f(2) - 2 f'(2) = 4 - 8 = -4$, et non $4$. L'erreur est décrite par la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Il a pris $f(a)$ pour l'ordonnée à l'origine au lieu de $f(a)-af'(a)$ ».`,
    r`**Étape 1 — Valider A.**
La dérivée d'un produit est $(uv)' = u'v + uv'$ : A est vraie.

**Étape 2 — Valider C et réfuter B.**
L'équation de la tangente en $a$ est $y = f'(a)(x-a) + f(a)$ : C est vraie. B est fausse : $f'(a)=0$ est seulement nécessaire ; $f(x)=x^3$ vérifie $f'(0)=0$ sans extremum en $0$.

**Étape 3 — Réfuter D.**
$x \mapsto \sqrt{x}$ n'est pas dérivable en $0$ (tangente verticale) : son ensemble de dérivabilité est $]0\,;\,+\infty[$, pas $[0\,;\,+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée d'un produit est $(uv)' = u'v + uv'$ » et la proposition C : « La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation $y = f'(a)(x-a) + f(a)$ ».`,
  ],
  "1re-derivation-p10-s0": [
    r`**Étape 1 — Énoncer la formule de dérivation d'une composée.**
Si $u$ est dérivable sur $I$ et $v$ dérivable sur un intervalle contenant $u(I)$, alors $v \circ u$ est dérivable sur $I$ et
$$(v \circ u)'(x)=u'(x) \times v'\big(u(x)\big).$$

**Étape 2 — Identifier la bonne proposition.**
On dérive la fonction extérieure $v$ en l'évaluant en $u(x)$, puis on multiplie par la dérivée de la fonction intérieure $u$. C'est exactement la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A et B inversent l'ordre des dérivées ou évaluent $u'$ en $v(x)$ : la formule est fausse. D oublie de dériver $v$ puisqu'elle fait intervenir $v(u(x))$ et non $v'(u(x))$.

> **Conclusion.** La bonne réponse est la proposition C : « $(v \circ u)'(x)=u'(x) \times v'(u(x))$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On écrit $f(x)=\sqrt{u(x)}$ avec $u(x)=3x+1$. Alors $u'(x)=3$. Sur $]-\frac13\,;\,+\infty[$, $u(x)>0$, donc $f$ est dérivable et
$$f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{3}{2\sqrt{3x+1}}.$$

**Étape 2 — Évaluer en $1$.**
Le réel $1$ appartient bien à $]-\frac13\,;\,+\infty[$ et
$$f'(1)=\frac{3}{2\sqrt{3 \times 1+1}}=\frac{3}{2\sqrt4}=\frac{3}{2 \times 2}=\frac34=0.75.$$

**Étape 3 — Vérification.**
Pour $x=1$, $f(1)=\sqrt4=2$. Le taux d'accroissement en $1$ vaut $\frac{\sqrt{3(1+h)+1}-2}{h}$ et tend bien vers $\frac{3}{4}$ quand $h$ tend vers $0$.

> **Conclusion.** On obtient $f'(1)=\boxed{0.75}$.`,
    r`**Étape 1 — Comprendre la formule.**
Pour dériver $f=v \circ u$, la formule est
$$(v \circ u)'(x)=u'(x) \times v'\big(u(x)\big).$$
On commence donc par dériver la fonction extérieure $v$, évaluée en $u(x)$.

**Étape 2 — Illustrer par un exemple.**
Pour $f(x)=\sqrt{3x+1}$, la fonction extérieure est $v(t)=\sqrt{t}$, de dérivée $v'(t)=\frac{1}{2\sqrt{t}}$. On obtient $f'(x)=3 \times \frac{1}{2\sqrt{3x+1}}$ : la racine, fonction extérieure, est bien dérivée en premier.

**Étape 3 — Conclure.**
La fonction que l'on dérive en premier est donc la fonction extérieure. La réponse attendue est « extérieure ».

> **Conclusion.** La réponse est « extérieure » : dans $v \circ u$, on dérive d'abord la fonction extérieure $v$, puis on multiplie par $u'$.`,
    r`**Étape 1 — Identifier $u$, $u'$ et l'exposant.**
On écrit $f(x)=u(x)^3$ avec $u(x)=x^2+1$. Alors $u'(x)=2x$. La formule $(u^n)'=n\,u'\,u^{n-1}$ avec $n=3$ donne
$$f'(x)=3 \times 2x \times (x^2+1)^2=6x(x^2+1)^2.$$

**Étape 2 — Vérifier en développant.**
On a $(x^2+1)^3=x^6+3x^4+3x^2+1$, dont la dérivée est
$$6x^5+12x^3+6x=6x(x^4+2x^2+1)=6x(x^2+1)^2.$$

**Étape 3 — Contrôler en un point.**
En $x=1$ : la formule donne $6 \times 1 \times 2^2=24$ ; la forme développée donne $6+12+6=24$. Les deux expressions concordent.

> **Conclusion.** L'expression factorisée de la dérivée est $\boxed{6x(x^2+1)^2}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On écrit $f(x)=\sqrt{u(x)}$ avec $u(x)=x^2+1$. Pour tout réel $x$, $u(x) \ge 1>0$, donc $f$ est dérivable sur $\mathbb{R}$ et $u'(x)=2x$.

**Étape 2 — Appliquer la formule $(\sqrt u)'=\frac{u'}{2\sqrt u}$.**
$$f'(x)=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$
C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B a oublié la division par $2$ : le numérateur $2x$ n'a pas été simplifié avec le $2$ du dénominateur. C a oublié le facteur $u'=2x$ au numérateur. D a simplifié $2x$ par $2$ sans retirer le $2$ du dénominateur. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{x}{\sqrt{x^2+1}}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On écrit $f(x)=u(x)^2$ avec $u(x)=x^2+2x-1$. Alors $u'(x)=2x+2$. La formule $(u^2)'=2uu'$ donne
$$f'(x)=2(x^2+2x-1)(2x+2)=4(x+1)(x^2+2x-1).$$

**Étape 2 — Évaluer en $1$.**
En $x=1$ : $x+1=2$ et $x^2+2x-1=1+2-1=2$, donc
$$f'(1)=4 \times 2 \times 2=16.$$

**Étape 3 — Vérification par développement.**
$(x^2+2x-1)^2=x^4+4x^3+2x^2-4x+1$, de dérivée $4x^3+12x^2+4x-4$. En $x=1$, on obtient $4+12+4-4=16$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(1)=\boxed{16}$.`,
    r`**Étape 1 — Identifier $u$, $u'$ et l'exposant.**
On écrit $f(x)=u(x)^4$ avec $u(x)=3x-2$. Alors $u'(x)=3$. D'après $(u^n)'=n\,u'\,u^{n-1}$ avec $n=4$ :
$$f'(x)=4 \times 3 \times (3x-2)^3=12(3x-2)^3.$$

**Étape 2 — Vérification par une valeur simple.**
En $x=1$ : $f'(1)=12 \times 1^3=12$. En développant, $(3x-2)^4=81x^4-216x^3+216x^2-96x+16$, de dérivée $324x^3-648x^2+432x-96$. En $x=1$ : $324-648+432-96=12$.

**Étape 3 — Conclure.**
La forme factorisée $12(3x-2)^3$ est préférable à la forme développée : elle met en évidence le zéro de la dérivée en $x=\frac23$.

> **Conclusion.** L'expression factorisée de la dérivée est $\boxed{12(3x-2)^3}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On écrit $f(x)=u(x)^5$ avec $u(x)=2x+3$. Alors $u'(x)=2$.

**Étape 2 — Appliquer la formule $(u^n)'=n\,u'\,u^{n-1}$.**
$$f'(x)=5 \times 2 \times (2x+3)^4=10(2x+3)^4.$$
C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A a oublié le facteur $u'=2$ : le coefficient serait $5$ au lieu de $10$. C a confondu le coefficient $n=5$ avec $u'=2$. D a conservé l'exposant $5$ au lieu de le diminuer de $1$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $10(2x+3)^4$ ».`,
    r`**Étape 1 — Rappeler la formule et son domaine.**
Pour $f(x)=\sqrt{u(x)}$, on a
$$f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}.$$
Cette formule exige que $u(x)$ soit strictement positif : c'est à cette condition que $\sqrt{u(x)}$ est défini et que la racine est dérivable.

**Étape 2 — Expliquer le problème en $0$.**
Si $u(x)=0$, le dénominateur $2\sqrt{u(x)}$ s'annule : la formule n'a pas de sens. De plus, la fonction racine carrée n'est pas dérivable en $0$, car son taux d'accroissement $\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$ tend vers $+\infty$ quand $h$ tend vers $0$.

**Étape 3 — Illustrer.**
Pour $f(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$, on a $f'(x)=\frac{1}{2\sqrt{x}}$, qui n'est pas défini en $0$. Le mot attendu est « positive ».

> **Conclusion.** La réponse est « positive » : la formule $(\sqrt u)'=\frac{u'}{2\sqrt u}$ n'est valable que là où $u(x)>0$.`,
    r`**Étape 1 — Vérifier A.**
On écrit $\sqrt{x^2+1}=\sqrt{u(x)}$ avec $u(x)=x^2+1$ et $u'(x)=2x$. Alors
$$(\sqrt{x^2+1})'=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$
A est vraie.

**Étape 2 — Vérifier B et C.**
Pour B : $((x^2+1)^3)'=3 \times 2x \times (x^2+1)^2=6x(x^2+1)^2$, et non $3(x^2+1)^2$ : B est fausse (il manque $u'=2x$). Pour C : $((2x+1)^4)'=4 \times 2 \times (2x+1)^3=8(2x+1)^3$ : C est vraie.

**Étape 3 — Vérifier D.**
Pour D : $(\sqrt{5x+1})'=\frac{5}{2\sqrt{5x+1}}$ et non $\frac{5}{\sqrt{5x+1}}$ : il manque le $2$ au dénominateur. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sqrt{x^2+1})'=\frac{x}{\sqrt{x^2+1}}$ » et C : « $((2x+1)^4)'=8(2x+1)^3$ ».`,
    r`**Étape 1 — Dériver $\sqrt{x^2+1}$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Alors
$$\left(\sqrt{x^2+1}\right)'=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

**Étape 2 — Appliquer la règle du produit.**
Avec $f(x)=x\sqrt{x^2+1}$ :
$$f'(x)=1 \times \sqrt{x^2+1}+x \times \frac{x}{\sqrt{x^2+1}}=\frac{x^2+1+x^2}{\sqrt{x^2+1}}=\frac{2x^2+1}{\sqrt{x^2+1}}.$$

**Étape 3 — Évaluer en $\sqrt{3}$.**
$$f'(\sqrt{3})=\frac{2 \times 3+1}{\sqrt{3+1}}=\frac{7}{\sqrt4}=\frac72=3.5.$$

> **Conclusion.** On obtient $f'(\sqrt{3})=\boxed{3.5}$.`,
    r`**Étape 1 — Dériver le second facteur.**
On pose $v(x)=(2x+1)^3$. Avec $u(x)=2x+1$ et $u'(x)=2$, on obtient
$$v'(x)=3 \times 2 \times (2x+1)^2=6(2x+1)^2.$$

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=1 \times (2x+1)^3+x \times 6(2x+1)^2=(2x+1)^2\big[(2x+1)+6x\big].$$

**Étape 3 — Factoriser et vérifier.**
$$f'(x)=(2x+1)^2(8x+1).$$
En $x=0$ : $f'(0)=1 \times 1=1$. En développant $f(x)=8x^4+12x^3+6x^2+x$, on retrouve $32x^3+36x^2+12x+1$, qui vaut bien $1$ en $0$.

> **Conclusion.** L'expression factorisée de la dérivée est $\boxed{(2x+1)^2(8x+1)}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On pose $u(x)=3x^2+2$, donc $u'(x)=6x$. Alors, pour tout réel $x$,
$$f'(x)=\frac{6x}{2\sqrt{3x^2+2}}=\frac{3x}{\sqrt{3x^2+2}}.$$

**Étape 2 — Calculer $f(1)$ et $f'(1)$.**
$$f(1)=\sqrt{3+2}=\sqrt5, \qquad f'(1)=\frac{3}{\sqrt{3+2}}=\frac{3}{\sqrt5}.$$

**Étape 3 — Écrire l'équation de la tangente.**
La tangente en $1$ a pour équation $y=f'(1)(x-1)+f(1)$ :
$$y=\frac{3}{\sqrt5}(x-1)+\sqrt5=\frac{3}{\sqrt5}x-\frac{3}{\sqrt5}+\frac{5}{\sqrt5}=\frac{3}{\sqrt5}x+\frac{2}{\sqrt5}.$$
C'est la proposition A. B a oublié de retrancher $f'(1)$, C utilise la pente $6/\sqrt5$ sans simplifier par $2$, D ajoute $f'(1)$ au lieu de le retrancher.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\frac{3}{\sqrt5}x+\frac{2}{\sqrt5}$ ».`,
    r`**Étape 1 — Justifier la dérivabilité.**
On a $x^2-2x+2=(x-1)^2+1 \ge 1>0$ pour tout réel $x$. La fonction $u(x)=x^2-2x+2$ est dérivable et strictement positive sur $\mathbb{R}$ : $f=\sqrt u$ est donc dérivable sur $\mathbb{R}$. A est vraie.

**Étape 2 — Calculer $f'(x)$.**
Avec $u'(x)=2x-2$ :
$$f'(x)=\frac{2x-2}{2\sqrt{x^2-2x+2}}=\frac{x-1}{\sqrt{x^2-2x+2}}.$$
B est vraie. En $x=1$, le numérateur vaut $0$ et le dénominateur vaut $1$ : $f'(1)=0$. C est vraie.

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{0-1}{\sqrt{0-0+2}}=-\frac{1}{\sqrt2} \neq \frac{1}{\sqrt2}.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R}$. », B : « $f'(x)=\frac{x-1}{\sqrt{x^2-2x+2}}$ » et C : « $f'(1)=0$ ».`,
    r`**Étape 1 — Condition de dérivabilité sur $\mathbb{R}$.**
Pour que $f(x)=\sqrt{x^2+ax+1}$ soit dérivable sur $\mathbb{R}$, il faut que le radicande $u(x)=x^2+ax+1$ soit strictement positif pour tout réel $x$. Son discriminant vaut $\Delta=a^2-4$ ; comme le coefficient de $x^2$ est positif, $u(x)>0$ pour tout $x$ si et seulement si $\Delta<0$, c'est-à-dire $-2<a<2$.

**Étape 2 — Calculer $f'(x)$ et $f'(0)$.**
Avec $u'(x)=2x+a$ :
$$f'(x)=\frac{2x+a}{2\sqrt{x^2+ax+1}}, \qquad f'(0)=\frac{a}{2\sqrt1}=\frac{a}{2}.$$

**Étape 3 — Résoudre et vérifier.**
La condition $f'(0)=\frac12$ donne $\frac{a}{2}=\frac12$, soit $a=1$. Ce réel vérifie bien $-2<1<2$, donc $f$ est dérivable sur $\mathbb{R}$.

> **Conclusion.** La valeur cherchée est $a=\boxed{1}$.`,
    r`**Étape 1 — Dériver $\sqrt{x+1}$.**
Sur $]-1\,;\,+\infty[$, on a $\left(\sqrt{x+1}\right)'=\frac{1}{2\sqrt{x+1}}$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=2x\sqrt{x+1}+x^2 \times \frac{1}{2\sqrt{x+1}}.$$
En réduisant au même dénominateur $2\sqrt{x+1}$ :
$$f'(x)=\frac{4x(x+1)+x^2}{2\sqrt{x+1}}=\frac{5x^2+4x}{2\sqrt{x+1}}=\frac{x(5x+4)}{2\sqrt{x+1}}.$$

**Étape 3 — Résoudre $f'(x)=0$.**
Sur $]-1\,;\,+\infty[$, le dénominateur est strictement positif. Donc $f'(x)=0$ équivaut à $x(5x+4)=0$, soit $x=0$ ou $x=-\frac45$. Ces deux valeurs appartiennent à $]-1\,;\,+\infty[$ : il y a deux solutions.

> **Conclusion.** L'équation $f'(x)=0$ admet $\boxed{2}$ solutions sur $]-1\,;\,+\infty[$.`,
    r`**Étape 1 — Calculer $f(0)$ et $f'(0)$.**
On pose $u(x)=x^2+3x+4$, donc $u'(x)=2x+3$. Alors
$$f'(x)=\frac{2x+3}{2\sqrt{x^2+3x+4}}.$$
En $x=0$ : $f(0)=\sqrt4=2$ et $f'(0)=\frac{3}{2\sqrt4}=\frac34$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $0$ a pour équation $y=f'(0)(x-0)+f(0)$, soit
$$y=\frac34 x+2.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise la pente $\frac32$ (oubli du $2$ au dénominateur), B confond $f(0)=\sqrt4=2$ avec $u(0)=4$, C oublie l'ordonnée à l'origine $f(0)=2$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $y=\frac34 x+2$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On écrit $f(x)=u(x)^n$ avec $u(x)=x^2+1$ et $u'(x)=2x$. Alors
$$f'(x)=n \times 2x \times (x^2+1)^{n-1}=2nx(x^2+1)^{n-1}.$$
A est vraie ; B est fausse (il manque le facteur $u'=2x$).

**Étape 2 — Évaluer en $1$.**
$$f'(1)=2n \times 1 \times (1^2+1)^{n-1}=2n \times 2^{n-1}=n \times 2^n.$$
C est vraie.

**Étape 3 — Évaluer en $0$.**
$$f'(0)=2n \times 0 \times (0^2+1)^{n-1}=0 \neq 2n.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f'(x)=2nx(x^2+1)^{n-1}$ » et C : « $f'(1)=n \times 2^n$ ».`,
    r`**Étape 1 — Dériver $\sqrt{x^2+1}$.**
On a $\left(\sqrt{x^2+1}\right)'=\frac{x}{\sqrt{x^2+1}}$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x)=\frac{1 \times \sqrt{x^2+1}-x \times \frac{x}{\sqrt{x^2+1}}}{\left(\sqrt{x^2+1}\right)^2}.$$
Le numérateur vaut $\frac{x^2+1-x^2}{\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}$, et le dénominateur vaut $x^2+1$. Donc
$$f'(x)=\frac{1}{(x^2+1)\sqrt{x^2+1}}=\frac{1}{(x^2+1)^{3/2}}.$$

**Étape 3 — Évaluer en $\sqrt{3}$.**
$$f'(\sqrt{3})=\frac{1}{(3+1)^{3/2}}=\frac{1}{4^{3/2}}=\frac{1}{8}=0.125.$$

> **Conclusion.** On obtient $f'(\sqrt{3})=\boxed{0.125}$.`,
    r`**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
On pose $u(x)=\sqrt{x}$ et $v(x)=x-1$ sur $]0\,;\,+\infty[$. Alors $u'(x)=\frac{1}{2\sqrt{x}}$ et $v'(x)=1$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=\frac{1}{2\sqrt{x}}(x-1)+\sqrt{x} \times 1.$$
En mettant au même dénominateur $2\sqrt{x}$ :
$$f'(x)=\frac{x-1+2x}{2\sqrt{x}}=\frac{3x-1}{2\sqrt{x}}.$$

**Étape 3 — Vérification.**
En $x=1$ : $f'(1)=\frac{3-1}{2}=1$. Or $f(x)=\sqrt{x}(x-1)=\frac{x-1}{\sqrt{x}}$... Le calcul direct par développement de $f(x+h)$ confirme la limite $1$ en $x=1$, et la formule est valable pour tout $x>0$.

> **Conclusion.** Pour $x>0$, on a $f'(x)=\boxed{(3x-1)/(2\sqrt{x})}$.`,
  ],
  "1re-derivation-p10-s1": [
    r`**Étape 1 — Dériver une première fois.**
La dérivée de $f$ est la fonction $f'$. La dérivée seconde est la dérivée de cette dérivée.

**Étape 2 — Écrire la définition.**
On note $f''$ la fonction obtenue en dérivant $f'$ : pour tout $x$ où $f'$ est dérivable,
$$f''(x)=(f')'(x).$$

**Étape 3 — Éliminer les autres propositions.**
B confond dérivée seconde et double de la dérivée. C prend le carré de la dérivée. D multiplie $f$ par $f'$. Aucune de ces expressions ne correspond à la dérivée de la dérivée. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f''=(f')'$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On dérive $f(x)=x^3+2x^2-5x+1$ terme à terme : la dérivée de $x^3$ est $3x^2$, celle de $2x^2$ est $4x$, celle de $-5x$ est $-5$ et celle de la constante $1$ est $0$. Ainsi
$$f'(x)=3x^2+4x-5.$$

**Étape 2 — Dériver $f'$ pour obtenir $f''$.**
On dérive maintenant $f'(x)=3x^2+4x-5$ : la dérivée de $3x^2$ est $6x$, celle de $4x$ est $4$ et celle de $-5$ est $0$. Donc
$$f''(x)=6x+4.$$

**Étape 3 — Évaluer en $1$ et vérifier.**
$$f''(1)=6 \times 1+4=10.$$
Vérification : en $x=0$, la formule donne $f''(0)=4$, ce qui correspond bien à la dérivée de $3x^2+4x-5$ en $0$.

> **Conclusion.** On obtient $f''(1)=\boxed{10}$.`,
    r`**Étape 1 — Dériver une première fois.**
On dérive $f(x)=x^3-3x^2+x$ terme à terme : $x^3$ donne $3x^2$, $-3x^2$ donne $-6x$ et $x$ donne $1$. Ainsi
$$f'(x)=3x^2-6x+1.$$

**Étape 2 — Dériver $f'$ pour obtenir $f''$.**
On dérive $f'(x)=3x^2-6x+1$ : la dérivée de $3x^2$ est $6x$, celle de $-6x$ est $-6$ et celle de $1$ est $0$. Donc
$$f''(x)=6x-6.$$

**Étape 3 — Vérification et interprétation.**
La dérivée seconde est une fonction affine, de coefficient directeur $6$. En $x=0$, $f''(0)=-6$ ; en $x=1$, $f''(1)=0$. La dérivée seconde s'annule en changeant de signe en $x=1$ : la courbe de $f$ admet un point d'inflexion en $1$ et $f$ change de convexité en ce point.

> **Conclusion.** La dérivée seconde est $f''(x)=\boxed{6x-6}$.`,
    r`**Étape 1 — Rappeler le lien entre $f''$ et la convexité.**
Pour une fonction deux fois dérivable sur un intervalle $I$, si $f''(x) \ge 0$ pour tout $x \in I$, alors $f$ est convexe sur $I$ : sa courbe est située au-dessus de chacune de ses tangentes.

**Étape 2 — Illustrer.**
Pour $f(x)=x^2$, on a $f''(x)=2>0$ : la fonction est convexe sur $\mathbb{R}$, ce que confirme l'inégalité $x^2-(2ax-a^2)=(x-a)^2 \ge 0$ pour tout réel $a$.

**Étape 3 — Conclure.**
Le mot attendu est « convexe ». La condition $f'' \ge 0$ est une condition suffisante de convexité.

> **Conclusion.** La réponse est « convexe » : si $f'' \ge 0$ sur $I$, alors $f$ est convexe sur $I$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x>0$, $f(x)=\frac1x=x^{-1}$ a pour dérivée
$$f'(x)=-\frac{1}{x^2}.$$

**Étape 2 — Dériver $f'$ pour obtenir $f''$.**
On dérive $-\frac{1}{x^2}=-x^{-2}$ :
$$f''(x)=-(-2)x^{-3}=\frac{2}{x^3}.$$

**Étape 3 — Éliminer les autres propositions et vérifier.**
Pour $x>0$, $f''(x)>0$ : la fonction inverse est convexe sur $]0\,;\,+\infty[$, ce qui est cohérent avec le cours. A donne le signe opposé, C oublie le facteur $2$ et D donne un exposant $2$ au lieu de $3$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{2}{x^3}$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On dérive $f(x)=x^4-2x^3+x$ terme à terme : $x^4$ donne $4x^3$, $-2x^3$ donne $-6x^2$ et $x$ donne $1$. Ainsi
$$f'(x)=4x^3-6x^2+1.$$

**Étape 2 — Calculer $f''(x)$.**
On dérive $f'(x)=4x^3-6x^2+1$ : $4x^3$ donne $12x^2$, $-6x^2$ donne $-12x$ et la constante $1$ donne $0$. Donc
$$f''(x)=12x^2-12x=12x(x-1).$$

**Étape 3 — Évaluer en $2$.**
$$f''(2)=12 \times 2^2-12 \times 2=48-24=24.$$
Contrôle : $f''(0)=0$ et $f''(1)=0$, ce qui est cohérent avec la forme factorisée $12x(x-1)$. En $x=2$, le signe est bien positif.

> **Conclusion.** On obtient $f''(2)=\boxed{24}$.`,
    r`**Étape 1 — Dériver une première fois.**
On dérive $f(x)=2x^3-3x^2+4x-1$ terme à terme : $2x^3$ donne $6x^2$, $-3x^2$ donne $-6x$, $4x$ donne $4$ et la constante $-1$ donne $0$. Ainsi
$$f'(x)=6x^2-6x+4.$$

**Étape 2 — Dériver $f'$ pour obtenir $f''$.**
On dérive $f'(x)=6x^2-6x+4$ : $6x^2$ donne $12x$, $-6x$ donne $-6$ et $4$ donne $0$. Donc
$$f''(x)=12x-6.$$

**Étape 3 — Vérification et interprétation.**
En $x=0$, $f''(0)=-6$ ; en $x=\frac12$, $f''(\frac12)=6-6=0$. La dérivée seconde s'annule en changeant de signe pour $x=\frac12$ : la fonction change de convexité en ce point.

> **Conclusion.** La dérivée seconde est $f''(x)=\boxed{12x-6}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $f(x)=x^2$ et la tangente $y=2ax-a^2$ en $a$ :
$$x^2-(2ax-a^2)=x^2-2ax+a^2.$$

**Étape 2 — Reconnaître une identité remarquable.**
$$x^2-2ax+a^2=(x-a)^2.$$
Un carré est toujours positif ou nul, donc $(x-a)^2 \ge 0$ pour tout réel $x$. La courbe est donc au-dessus de sa tangente en $a$ : c'est la convexité de $x^2$.

**Étape 3 — Éliminer les autres propositions.**
A donne $a^2$ au lieu de $(x-a)^2$. B est négatif ou nul, ce qui donnerait la courbe sous la tangente. D ne correspond à aucun développement correct. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x^2-(2ax-a^2)=(x-a)^2 \ge 0$ ».`,
    r`**Étape 1 — Rappeler la caractérisation.**
Une fonction deux fois dérivable sur $I$ est convexe sur $I$ lorsque sa dérivée seconde est positive ou nulle sur $I$ : $f''(x) \ge 0$ pour tout $x \in I$.

**Étape 2 — Illustrer.**
Pour $f(x)=x^2$, $f''(x)=2>0$ : $f''$ est strictement positive sur $\mathbb{R}$ et $f$ est convexe. Pour $f(x)=x^3$, $f''(x)=6x$ change de signe en $0$ : $f$ n'est convexe que sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Le mot attendu est « positive ». La condition $f'' \ge 0$ signifie que $f''$ est positive ou nulle.

> **Conclusion.** La réponse est « positive » : $f$ est convexe sur $I$ lorsque $f''$ est positive ou nulle sur $I$.`,
    r`**Étape 1 — Étudier A et B.**
Pour A : $f(x)=x^2$ donne $f''(x)=2 \ge 0$ sur $\mathbb{R}$ : $f$ est convexe sur $\mathbb{R}$. A est vraie.
Pour B : $f(x)=\frac1x$ donne $f'(x)=-\frac{1}{x^2}$ puis $f''(x)=\frac{2}{x^3}>0$ sur $]0\,;\,+\infty[$ : $f$ est convexe sur cet intervalle. B est vraie.

**Étape 2 — Éliminer C.**
Pour $f(x)=-x^2$, $f''(x)=-2<0$ sur $\mathbb{R}$ : la fonction n'est pas convexe sur $\mathbb{R}$. C est fausse.

**Étape 3 — Éliminer D.**
Pour $f(x)=x^3$, $f''(x)=6x$ est négatif pour $x<0$ et positif pour $x>0$. La fonction n'est donc pas convexe sur $\mathbb{R}$ tout entier (elle l'est seulement sur $[0\,;\,+\infty[$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=x^2$ sur $\mathbb{R}$ » et B : « $f(x)=\frac1x$ sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Vérifier l'équation de la tangente.**
Pour $f(x)=\frac1x$, on a $f'(x)=-\frac{1}{x^2}$, donc $f(2)=\frac12$ et $f'(2)=-\frac14$. La tangente en $2$ est
$$y=f'(2)(x-2)+f(2)=-\frac14(x-2)+\frac12=-\frac{x}{4}+1.$$

**Étape 2 — Calculer l'écart en $x=1$.**
$$f(1)=1, \qquad T(1)=-\frac14+1=\frac34, \qquad f(1)-T(1)=1-\frac34=\frac14=0.25.$$

**Étape 3 — Interpréter par la convexité.**
On retrouve l'identité du cours : $f(x)-T(x)=\frac{(x-a)^2}{a^2x}$ avec $a=2$ et $x=1$, soit $\frac{1}{4} \ge 0$. La courbe est bien au-dessus de sa tangente.

> **Conclusion.** L'écart vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ puis $f''(x)=6x$.

**Étape 2 — Étudier le signe de $f''$.**
$f''(x) \ge 0$ équivaut à $6x \ge 0$, c'est-à-dire $x \ge 0$. Sur $[0\,;\,+\infty[$, $f''$ est positive ou nulle : $f$ est convexe sur cet intervalle.

**Étape 3 — Éliminer les autres propositions.**
Sur $\mathbb{R}$, $f''$ change de signe : $f$ n'est pas convexe sur $\mathbb{R}$. Sur $]-\infty\,;\,0]$, $f''(x) \le 0$ : $f$ n'y est pas convexe. $[1\,;\,+\infty[$ est inclus dans $[0\,;\,+\infty[$ mais n'est pas l'intervalle maximal ; la réponse attendue est $[0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $[0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Dériver une première fois.**
On dérive $f(x)=3x^4-2x^3+5x$ terme à terme : $3x^4$ donne $12x^3$, $-2x^3$ donne $-6x^2$ et $5x$ donne $5$. Ainsi
$$f'(x)=12x^3-6x^2+5.$$

**Étape 2 — Dériver $f'$ pour obtenir $f''$.**
On dérive $f'(x)=12x^3-6x^2+5$ : $12x^3$ donne $36x^2$, $-6x^2$ donne $-12x$ et la constante $5$ donne $0$. Donc
$$f''(x)=36x^2-12x.$$

**Étape 3 — Vérification.**
On peut factoriser $f''(x)=12x(3x-1)$, qui s'annule en $0$ et en $\frac13$. En $x=1$, la formule donne $f''(1)=36-12=24$, ce qui est cohérent avec la dérivation de $f'$.

> **Conclusion.** La dérivée seconde est $f''(x)=\boxed{36x^2-12x}$.`,
    r`**Étape 1 — Calculer $f'$ et $f''$.**
Pour $f(x)=x^3-6x^2+5$ :
$$f'(x)=3x^2-12x, \qquad f''(x)=6x-12.$$
A est vraie.

**Étape 2 — Étudier la convexité.**
$f''(x) \ge 0$ équivaut à $6x-12 \ge 0$, soit $x \ge 2$. Donc $f$ est convexe sur $[2\,;\,+\infty[$ : B est vraie. Sur $\mathbb{R}$, $f''$ prend des valeurs négatives (par exemple $f''(0)=-12$) : C est fausse.

**Étape 3 — Évaluer en $2$.**
$$f''(2)=6 \times 2-12=0.$$
D est vraie. Le point d'abscisse $2$ est un point d'inflexion.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f''(x)=6x-12$ », B : « $f$ est convexe sur $[2\,;\,+\infty[$ » et D : « $f''(2)=0$ ».`,
    r`**Étape 1 — Calculer $f''(x)$.**
Pour $f(x)=x^4-2x^2$ :
$$f'(x)=4x^3-4x, \qquad f''(x)=12x^2-4.$$

**Étape 2 — Résoudre $f''(x)=0$.**
$$12x^2-4=0 \iff x^2=\frac13 \iff x=\frac{1}{\sqrt3} \ \text{ou}\ x=-\frac{1}{\sqrt3}.$$

**Étape 3 — Vérifier le changement de signe.**
$f''(x)=4(3x^2-1)$ est du signe de $3x^2-1$, donc positif à l'extérieur des racines et négatif entre elles. En chacun des deux points d'abscisse $\pm\frac{1}{\sqrt3}$, $f''$ s'annule en changeant de signe : la courbe admet deux points d'inflexion.

> **Conclusion.** La courbe admet $\boxed{2}$ points d'inflexion.`,
    r`**Étape 1 — Calculer $f''(x)$.**
Pour $f(x)=x^4+ax^3+x^2$ :
$$f'(x)=4x^3+3ax^2+2x, \qquad f''(x)=12x^2+6ax+2.$$

**Étape 2 — Condition de convexité sur $\mathbb{R}$.**
$f$ est convexe sur $\mathbb{R}$ si et seulement si $f''(x) \ge 0$ pour tout réel $x$. Comme $12>0$, le trinôme $12x^2+6ax+2$ est positif ou nul partout si et seulement si son discriminant est négatif ou nul :
$$\Delta=(6a)^2-4 \times 12 \times 2=36a^2-96 \le 0 \iff a^2 \le \frac{96}{36}=\frac83.$$

**Étape 3 — Chercher le plus grand entier.**
Comme $\frac83 \approx 2.67$, les entiers relatifs tels que $a^2 \le \frac83$ sont $-1$, $0$ et $1$. Le plus grand est $1$ (pour $a=2$, $a^2=4>\frac83$).

> **Conclusion.** Le plus grand entier relatif $a$ tel que $f$ soit convexe sur $\mathbb{R}$ est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $f''$ et trouver $a$.**
Pour $f(x)=x^3-3x^2+1$ :
$$f'(x)=3x^2-6x, \qquad f''(x)=6x-6.$$
$f''(x)=0$ équivaut à $x=1$. De plus $f''(x)<0$ pour $x<1$ et $f''(x)>0$ pour $x>1$ : $f''$ change bien de signe en $1$. Ainsi $a=1$.

**Étape 2 — Calculer l'ordonnée.**
$$f(1)=1^3-3 \times 1^2+1=1-3+1=-1.$$

**Étape 3 — Vérification.**
Le point d'inflexion est $I(1\,;\,-1)$. En $0$, $f''(0)=-6<0$ (courbe sous les tangentes) ; en $2$, $f''(2)=6>0$ (courbe au-dessus des tangentes) : la convexité change bien en $1$.

> **Conclusion.** L'ordonnée du point d'inflexion est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=x^4-2x^2$ :
$$f'(x)=4x^3-4x, \qquad f''(x)=12x^2-4=4(3x^2-1).$$

**Étape 2 — Étudier le signe de $f''$.**
$f''(x) \ge 0 \iff 3x^2-1 \ge 0 \iff x^2 \ge \frac13$, ce qui équivaut à
$$x \le -\frac{1}{\sqrt3} \qquad\text{ou}\qquad x \ge \frac{1}{\sqrt3}.$$

**Étape 3 — Éliminer les autres propositions.**
$f$ n'est pas convexe sur $\mathbb{R}$ car $f''(0)=-4<0$. Sur $[-\frac{1}{\sqrt3}\,;\,\frac{1}{\sqrt3}]$, $f'' \le 0$ : la fonction n'y est pas convexe. $[0\,;\,+\infty[$ contient des valeurs où $f''<0$ (par exemple $x=\frac12$). Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-\frac{1}{\sqrt3}] \cup [\frac{1}{\sqrt3}\,;\,+\infty[$ ».`,
    r`**Étape 1 — Valider A, B et C.**
A est l'inégalité de convexité du cours, valable pour $f'' \ge 0$. B est la traduction géométrique : la courbe est au-dessus de chacune de ses tangentes. En prenant $t=\frac12$ dans A, on obtient $f\left(\frac{x+y}{2}\right) \le \frac{f(x)+f(y)}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
La convexité ne dit rien sur le sens de variation : $f(x)=x^2$ est convexe sur $\mathbb{R}$ mais n'est pas décroissante (elle décroît puis croît). D est fausse.

**Étape 3 — Conclure.**
Les propriétés A, B et C caractérisent la convexité et sont équivalentes entre elles. Seule D ne découle pas de l'hypothèse $f'' \ge 0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tous $x,y \in I$ et tout $t \in [0\,;\,1]$, $f(tx+(1-t)y) \le t f(x)+(1-t)f(y)$. », B : « La courbe de $f$ est située au-dessus de chacune de ses tangentes. » et C : « Pour tous $x,y \in I$, $f\left(\frac{x+y}{2}\right) \le \frac{f(x)+f(y)}{2}$. ».`,
    r`**Étape 1 — Calculer $f'$ et $f''$.**
Pour $f(x)=\frac{x^4}{12}-\frac{x^3}{6}+\frac{x^2}{2}$ :
$$f'(x)=\frac{4x^3}{12}-\frac{3x^2}{6}+x=\frac{x^3}{3}-\frac{x^2}{2}+x,$$
puis
$$f''(x)=x^2-x+1.$$

**Étape 2 — Mettre $f''$ sous forme canonique.**
$$x^2-x+1=\left(x-\frac12\right)^2-\frac14+1=\left(x-\frac12\right)^2+\frac34.$$

**Étape 3 — Lire le minimum.**
Un carré est positif ou nul, donc $f''(x) \ge \frac34$, avec égalité en $x=\frac12$. Le minimum de $f''$ vaut donc $\frac34=0.75$, et $f''>0$ partout : $f$ est convexe sur $\mathbb{R}$.

> **Conclusion.** Le minimum de $f''$ sur $\mathbb{R}$ est $\boxed{0.75}$.`,
  ],
  "1re-derivation-p10-s2": [
    r`**Étape 1 — Écrire la puissance négative comme un quotient.**
Pour $n \ge 1$ et $x \ne 0$, on a $x^{-n}=\frac{1}{x^n}$. En dérivant l'inverse d'une puissance :
$$\left(x^{-n}\right)'=-\frac{(x^n)'}{(x^n)^2}=-\frac{nx^{n-1}}{x^{2n}}=-n\,x^{-n-1}.$$

**Étape 2 — Comparer avec les propositions.**
On obtient $-n\,x^{-n-1}$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donne le signe opposé. C diminue l'exposant de $1$ au lieu de l'augmenter (l'exposant devient $-n+1$ au lieu de $-n-1$). D oublie le signe moins de l'exposant. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $-n\,x^{-n-1}$ ».`,
    r`**Étape 1 — Écrire $f$ avec un exposant négatif.**
Pour $x \ne 0$, $f(x)=\frac{1}{x^4}=x^{-4}$. La formule $(x^{-n})'=-n\,x^{-n-1}$ avec $n=4$ donne
$$f'(x)=-4x^{-5}=-\frac{4}{x^5}.$$

**Étape 2 — Évaluer en $1$.**
$$f'(1)=-\frac{4}{1^5}=-4.$$

**Étape 3 — Vérification.**
En $x=-1$, la formule donne $f'(-1)=-\frac{4}{(-1)^5}=4$. On contrôle que la règle « $4$ fois, exposant diminué de $1$ » donne bien $-4x^{-5}$ : le coefficient est $-4$ et l'exposant passe de $-4$ à $-5$.

> **Conclusion.** On obtient $f'(1)=\boxed{-4}$.`,
    r`**Étape 1 — Rappeler la règle pour les exposants positifs.**
Pour $n \ge 1$, la dérivée de $x^n$ est $n\,x^{n-1}$ : on multiplie par l'exposant $n$ et on diminue l'exposant de $1$.

**Étape 2 — Vérifier pour les exposants négatifs.**
Pour $x \ne 0$, $x^{-n}=\frac{1}{x^n}$ et
$$\left(x^{-n}\right)'=-n\,x^{-n-1}.$$
Le coefficient est bien l'exposant $-n$ (car $-n=-1 \times n$), et le nouvel exposant vaut $-n-1$, c'est-à-dire l'exposant initial diminué de $1$. La règle reste donc valable.

**Étape 3 — Exemple.**
Pour $n=3$ : $(x^{-3})'=-3x^{-4}=-\frac{3}{x^4}$, ce qui suit bien la règle « $3$ fois, exposant diminué de $1$ ».

> **Conclusion.** La réponse est « oui » : la règle « $n$ fois, exposant diminué de $1$ » reste vraie pour les exposants entiers négatifs.`,
    r`**Étape 1 — Écrire avec un exposant négatif.**
Pour $x \ne 0$, $f(x)=\frac{1}{x^3}=x^{-3}$. On applique $(x^{-n})'=-n\,x^{-n-1}$ avec $n=3$ :
$$f'(x)=-3x^{-4}=-\frac{3}{x^4}.$$

**Étape 2 — Vérification par le quotient.**
On peut aussi écrire $f=\frac{1}{v}$ avec $v(x)=x^3$ et $v'(x)=3x^2$ :
$$f'(x)=-\frac{v'(x)}{v(x)^2}=-\frac{3x^2}{(x^3)^2}=-\frac{3x^2}{x^6}=-\frac{3}{x^4}.$$

**Étape 3 — Contrôle en un point.**
En $x=1$, $f'(1)=-\frac{3}{1}=-3$. En $x=-1$, $f'(-1)=-\frac{3}{(-1)^4}=-3$. La formule est cohérente.

> **Conclusion.** La dérivée est $f'(x)=\boxed{-3/x^4}$.`,
    r`**Étape 1 — Écrire avec un exposant négatif.**
Pour $x \ne 0$, $f(x)=\frac{1}{x^2}=x^{-2}$. La formule $(x^{-n})'=-n\,x^{-n-1}$ avec $n=2$ donne
$$f'(x)=-2x^{-3}=-\frac{2}{x^3}.$$

**Étape 2 — Comparer avec les propositions.**
On retrouve $-\frac{2}{x^3}$, qui est la proposition C.

**Étape 3 — Éliminer les autres propositions et vérifier.**
A donne le signe opposé. B oublie le facteur $2$ (ou divise par $x$ au lieu de $x^3$). D oublie de diminuer l'exposant : l'exposant doit passer de $-2$ à $-3$ et non rester égal à $1$. Seule C est correcte ; pour $x=1$, $f'(1)=-2$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{2}{x^3}$ ».`,
    r`**Étape 1 — Écrire $f$ avec un exposant négatif.**
Pour $x \ne 0$, $f(x)=\frac{1}{x^3}=x^{-3}$. Alors
$$f'(x)=-3x^{-4}=-\frac{3}{x^4}.$$

**Étape 2 — Évaluer en $2$.**
$$f'(2)=-\frac{3}{2^4}=-\frac{3}{16}=-0.1875.$$

**Étape 3 — Vérification.**
On contrôle que $16 \times 0.1875=3$, donc $-\frac{3}{16}=-0.1875$. De plus, pour $x>0$, $f'(x)<0$ : la fonction $x \mapsto \frac{1}{x^3}$ est strictement décroissante sur $]0\,;\,+\infty[$, ce qui est cohérent avec le signe obtenu.

> **Conclusion.** On obtient $f'(2)=\boxed{-0.1875}$.`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $x \ne 0$, $f(x)=x+\frac{1}{x^2}=x+x^{-2}$. La dérivée de $x$ est $1$ et celle de $x^{-2}$ est $-2x^{-3}$. Donc
$$f'(x)=1-2x^{-3}=1-\frac{2}{x^3}.$$

**Étape 2 — Vérification par un exemple numérique.**
En $x=1$ : $f'(1)=1-\frac{2}{1}=-1$. En calculant directement la dérivée de $f(x)=x+\frac{1}{x^2}$ en $1$, on retrouve $1-2=-1$.

**Étape 3 — Contrôle du domaine.**
La formule est valable sur $\mathbb{R} \setminus \{0\}$, comme $f$ elle-même. La présence du terme $-\frac{2}{x^3}$ rappelle que la puissance négative fait apparaître un exposant encore plus négatif.

> **Conclusion.** La dérivée réduite est $\boxed{1-2/x^3}$.`,
    r`**Étape 1 — Dériver chaque terme.**
Pour $x \ne 0$ :
$$\left(\frac{1}{x^2}\right)'=\left(x^{-2}\right)'=-2x^{-3}=-\frac{2}{x^3},$$
$$\left(\frac{1}{x}\right)'=\left(x^{-1}\right)'=-x^{-2}=-\frac{1}{x^2}.$$

**Étape 2 — Additionner les dérivées.**
La dérivée d'une somme est la somme des dérivées :
$$f'(x)=-\frac{2}{x^3}-\frac{1}{x^2}.$$
C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A donne les signes opposés. C attribue à tort l'exposant $1$ au dénominateur du second terme. D échange les coefficients $1$ et $2$ entre les deux termes. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{2}{x^3}-\frac{1}{x^2}$ ».`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
Pour $n \ge 1$ et $x>0$, on a $x^{n+1}>0$ et $n>0$, donc le quotient $\frac{n}{x^{n+1}}$ est strictement positif.

**Étape 2 — Tenir compte du signe moins.**
La dérivée vaut $-\frac{n}{x^{n+1}}$ : c'est l'opposé d'un nombre strictement positif, donc elle est strictement négative.

**Étape 3 — Interpréter.**
Pour tout $x>0$, la fonction $x \mapsto x^{-n}=\frac{1}{x^n}$ est donc strictement décroissante sur $]0\,;\,+\infty[$, ce qui est cohérent avec l'allure de l'hyperbole $y=\frac{1}{x^n}$. Le mot attendu est « négatif ».

> **Conclusion.** La réponse est « négatif » : pour $x>0$ et $n \ge 1$, la dérivée $-\frac{n}{x^{n+1}}$ est strictement négative.`,
    r`**Étape 1 — Vérifier A et B.**
A : $(x^{-4})'=-4x^{-4-1}=-4x^{-5}$ : A est vraie.
B : $\left(\frac{1}{x^2}\right)'=(x^{-2})'=-2x^{-3}=-\frac{2}{x^3}$, et non $\frac{2}{x^3}$ : B est fausse (erreur de signe).

**Étape 2 — Vérifier C.**
C : $(x^{-1})'=-1 \times x^{-1-1}=-x^{-2}=-\frac{1}{x^2}$ : C est vraie.

**Étape 3 — Vérifier D.**
D : $(x^{-3})'=-3x^{-3-1}=-3x^{-4}=-\frac{3}{x^4}$, et non $-3x^{-2}$ : l'exposant doit diminuer de $1$, donc passer de $-3$ à $-4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(x^{-4})'=-4x^{-5}$ » et C : « $(x^{-1})'=-\frac{1}{x^2}$ ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
Pour $f(x)=\frac{1}{x^2}=x^{-2}$ sur $]0\,;\,+\infty[$ :
$$f'(x)=-2x^{-3}=-\frac{2}{x^3}.$$
En $x=2$ : $f(2)=\frac{1}{4}$ et $f'(2)=-\frac{2}{2^3}=-\frac{2}{8}=-\frac14$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $2$ a pour équation $y=f'(2)(x-2)+f(2)$ :
$$y=-\frac14(x-2)+\frac14=-\frac{x}{4}+\frac12+\frac14=-\frac{x}{4}+\frac34.$$

**Étape 3 — Lire l'ordonnée à l'origine.**
Pour $x=0$, $y=\frac34=0.75$. La tangente coupe l'axe des ordonnées au point de coordonnées $(0\,;\,0.75)$.

> **Conclusion.** L'ordonnée à l'origine de cette tangente est $\boxed{0.75}$.`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \ne 0$ :
$$f(x)=\frac{x+1}{x^2}=\frac{x}{x^2}+\frac{1}{x^2}=\frac1x+\frac{1}{x^2}=x^{-1}+x^{-2}.$$

**Étape 2 — Dériver terme à terme.**
$$f'(x)=-x^{-2}-2x^{-3}=-\frac{1}{x^2}-\frac{2}{x^3}=\frac{-x-2}{x^3}=-\frac{x+2}{x^3}.$$
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A donne le signe opposé. B vient d'une erreur de signe sur le terme $\frac{1}{x^2}$. D oublie la dérivée de $\frac1x$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{x+2}{x^3}$ ».`,
    r`**Étape 1 — Dériver chaque terme.**
Pour $x \ne 0$ :
$$\left(\frac{1}{x^3}\right)'=\left(x^{-3}\right)'=-3x^{-4}=-\frac{3}{x^4},$$
$$\left(\frac{1}{x}\right)'=\left(x^{-1}\right)'=-x^{-2}=-\frac{1}{x^2}.$$

**Étape 2 — Soustraire les dérivées.**
$$f'(x)=-\frac{3}{x^4}-\left(-\frac{1}{x^2}\right)=-\frac{3}{x^4}+\frac{1}{x^2}.$$

**Étape 3 — Vérification.**
En $x=1$ : $f'(1)=-3+1=-2$. En $x=2$ : $-\frac{3}{16}+\frac14=\frac{-3+4}{16}=\frac{1}{16}>0$. La formule est cohérente avec le signe de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La dérivée réduite est $\boxed{-3/x^4+1/x^2}$.`,
    r`**Étape 1 — Justifier A et calculer $f'$.**
$f(x)=\frac{1}{x^2}$ est un quotient de fonctions dérivables sur $\mathbb{R} \setminus \{0\}$ dont le dénominateur ne s'annule pas : $f$ est dérivable sur $\mathbb{R} \setminus \{0\}$. A est vraie. De plus $f(x)=x^{-2}$, donc
$$f'(x)=-2x^{-3}=-\frac{2}{x^3}.$$
B est vraie, C est fausse (l'exposant doit être $3$, pas $1$).

**Étape 2 — Évaluer en $-1$.**
$$f'(-1)=-\frac{2}{(-1)^3}=-\frac{2}{-1}=2.$$
D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies ; C est la seule fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R} \setminus \{0\}$. », B : « $f'(x)=-\frac{2}{x^3}$ » et D : « $f'(-1)=2$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^{-n}=\frac{1}{x^n}$ avec $n \ge 1$ :
$$f'(x)=-n\,x^{-n-1}=-\frac{n}{x^{n+1}}.$$

**Étape 2 — Évaluer en $2$.**
$$f'(2)=-\frac{n}{2^{n+1}}.$$
La condition $f'(2)=-\frac{3}{16}$ donne
$$\frac{n}{2^{n+1}}=\frac{3}{16}=3 \times 2^{-4}, \qquad\text{soit}\qquad n \times 2^{3-n}=3.$$

**Étape 3 — Trouver $n$.**
En essayant les petits entiers : $n=1$ donne $1 \times 2^2=4$ ; $n=2$ donne $2 \times 2=4$ ; $n=3$ donne $3 \times 2^0=3$ ; $n=4$ donne $4 \times 2^{-1}=2$. Pour $n \ge 4$, l'expression $n \times 2^{3-n}$ décroît strictement. La seule solution est donc $n=3$.

> **Conclusion.** L'entier cherché est $n=\boxed{3}$.`,
    r`**Étape 1 — Calculer $f'(x)$ et étudier son signe.**
Pour $x>0$, $f(x)=x^2+\frac{2}{x}=x^2+2x^{-1}$, donc
$$f'(x)=2x-2x^{-2}=2x-\frac{2}{x^2}=\frac{2(x^3-1)}{x^2}.$$
Comme $x^2>0$, $f'(x)$ a le signe de $x^3-1$. Or $x^3-1<0$ pour $0<x<1$, $x^3-1=0$ pour $x=1$, et $x^3-1>0$ pour $x>1$.

**Étape 2 — En déduire le sens de variation.**
$f$ est strictement décroissante sur $]0\,;\,1]$ puis strictement croissante sur $[1\,;\,+\infty[$. Elle admet donc un minimum en $x=1$.

**Étape 3 — Calculer ce minimum.**
$$f(1)=1^2+\frac{2}{1}=1+2=3.$$

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation d'une tangente en $a$.**
Soit $a \ne 0$. Pour $f(x)=\frac1x$, on a $f(a)=\frac1a$ et $f'(a)=-\frac{1}{a^2}$. La tangente en $a$ a pour équation
$$y=-\frac{1}{a^2}(x-a)+\frac1a=-\frac{x}{a^2}+\frac{2}{a}.$$

**Étape 2 — Imposer le passage par $A(0\,;\,2)$.**
En $x=0$, on doit avoir $y=2$, soit $\frac{2}{a}=2$, ce qui donne $a=1$.

**Étape 3 — Conclure.**
Il existe donc une seule abscisse de contact $a=1$ : la tangente correspondante est $y=-x+2$, qui passe bien par $A(0\,;\,2)$. Les autres valeurs de $a$ donnent une ordonnée à l'origine $\frac{2}{a} \ne 2$. Il y a exactement une tangente.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x \ne 0$ :
$$f(x)=x+x^{-1} \implies f'(x)=1-x^{-2}=1-\frac{1}{x^2}=\frac{x^2-1}{x^2}.$$
A est vraie. En $x=1$ : $f'(1)=1-1=0$. B est vraie.

**Étape 2 — Étudier le signe sur $]0\,;\,+\infty[$.**
Pour $x>0$, $f'(x)$ a le signe de $x^2-1=(x-1)(x+1)$. Sur $]0\,;\,1[$, $x^2-1<0$ donc $f'(x)<0$ : $f$ est décroissante sur $]0\,;\,1]$. C est vraie. Pour $x>1$, $f'(x)>0$. Ainsi $f'(x)>0$ sur tout $]0\,;\,+\infty[$ est faux : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f'(x)=1-\frac{1}{x^2}$ », B : « $f'(1)=0$ » et C : « $f$ est décroissante sur $]0\,;\,1]$. ».`,
    r`**Étape 1 — Écrire l'équation d'une tangente en $a$.**
Soit $a \ne 0$. Pour $f(x)=\frac{1}{x^2}=x^{-2}$, on a $f(a)=\frac{1}{a^2}$ et $f'(a)=-\frac{2}{a^3}$. La tangente en $a$ est
$$y=-\frac{2}{a^3}(x-a)+\frac{1}{a^2}=-\frac{2x}{a^3}+\frac{2}{a^2}+\frac{1}{a^2}=-\frac{2x}{a^3}+\frac{3}{a^2}.$$

**Étape 2 — Imposer le passage par $A(0\,;\,3)$.**
En $x=0$, l'ordonnée vaut $\frac{3}{a^2}$. On veut $\frac{3}{a^2}=3$, donc $a^2=1$, soit $a=1$ ou $a=-1$.

**Étape 3 — Vérifier et compter.**
Pour $a=1$ : $y=-2x+3$, qui passe par $A(0\,;\,3)$. Pour $a=-1$ : $y=2x+3$, qui passe aussi par $A$. Il y a donc exactement deux tangentes.

> **Conclusion.** Il existe $\boxed{2}$ tangentes à la courbe de $f$ passant par $A(0\,;\,3)$.`,
    r`**Étape 1 — Traduire la condition de parallélisme.**
La tangente à la courbe de $f(x)=\frac{1}{x^2}$ au point d'abscisse $a \ne 0$ a pour coefficient directeur $f'(a)$. Pour $f(x)=x^{-2}$ :
$$f'(a)=-2a^{-3}=-\frac{2}{a^3}.$$
Elle est parallèle à la droite $y=2x$ si et seulement si $f'(a)=2$.

**Étape 2 — Résoudre l'équation.**
$$-\frac{2}{a^3}=2 \iff a^3=-1 \iff a=-1.$$

**Étape 3 — Vérification.**
Pour $a=-1$, $f'(-1)=-\frac{2}{(-1)^3}=2$. La tangente a pour équation $y=2(x+1)+1=2x+3$, de pente $2$ : elle est bien parallèle à $y=2x$.

> **Conclusion.** L'abscisse cherchée est $\boxed{-1}$.`,
  ],
  "1re-derivation-p10-s3": [
    r`**Étape 1 — Poser la condition d'existence.**
Un quotient n'est défini que si son dénominateur est non nul. Ici, $f(x)=\frac{x^2-1}{x-1}$ existe si et seulement si
$$x-1 \ne 0 \iff x \ne 1.$$

**Étape 2 — Conclure sur l'ensemble de définition.**
Le numérateur $x^2-1$ est défini pour tout réel $x$. Seule la valeur $x=1$ est donc interdite : l'ensemble de définition est $\mathbb{R} \setminus \{1\}$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A oublie la valeur interdite $1$. B interdit $-1$, qui n'annule pas le dénominateur : en $x=-1$, $f(-1)=\frac{0}{-2}=0$ est bien définie. D ne décrit qu'une demi-droite, alors que $f$ est définie pour $x<1$ aussi.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{R} \setminus \{1\}$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de cubes :
$$x^3-8=x^3-2^3=(x-2)(x^2+2x+4).$$
Pour $x \ne 2$, on peut simplifier par $x-2$ :
$$f(x)=\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4.$$

**Étape 2 — Dériver l'expression simplifiée.**
Sur $\mathbb{R} \setminus \{2\}$, $f$ coïncide avec le trinôme $x^2+2x+4$, donc
$$f'(x)=2x+2.$$

**Étape 3 — Évaluer en $3$.**
Le réel $3$ appartient bien à $\mathbb{R} \setminus \{2\}$ et
$$f'(3)=2 \times 3+2=8.$$

> **Conclusion.** On obtient $f'(3)=\boxed{8}$.`,
    r`**Étape 1 — Factoriser $x^3+1$.**
On utilise l'identité $a^3+b^3=(a+b)(a^2-ab+b^2)$ avec $a=x$ et $b=1$ :
$$x^3+1=(x+1)(x^2-x+1).$$
Pour $x \ne -1$, $f(x)=\frac{(x+1)(x^2-x+1)}{x+1}=x^2-x+1$.

**Étape 2 — Dériver.**
Sur $\mathbb{R} \setminus \{-1\}$ :
$$f'(x)=2x-1.$$

**Étape 3 — Vérification en deux points.**
En $x=0$ : $f(0)=1$ et la formule donne $f'(0)=-1$. En $x=1$ : $f(1)=1$ et $f'(1)=1$. La simplification conserve bien la dérivée sur le domaine.

> **Conclusion.** La dérivée réduite est $\boxed{2x-1}$.`,
    r`**Étape 1 — Identifier la simplification.**
Pour $x \ne 1$, on peut simplifier par $x-1$ :
$$f(x)=\frac{(x-1)(x+3)}{(x-1)^2}=\frac{x+3}{x-1}.$$
Cette égalité n'est vraie que si le facteur $x-1$ est non nul, c'est-à-dire $x \ne 1$.

**Étape 2 — Pourquoi la valeur $1$ est interdite.**
En $x=1$, l'expression initiale $\frac{(x-1)(x+3)}{(x-1)^2}$ s'écrit $\frac{0}{0}$ : elle n'a pas de sens. La fonction $f$ n'est pas définie en $1$.

**Étape 3 — Conclure.**
La simplification est valable sur $\mathbb{R} \setminus \{1\}$ : la valeur interdite est $1$.

> **Conclusion.** La réponse est « $1$ » : la simplification n'est valable que pour $x \ne 1$.`,
    r`**Étape 1 — Simplifier sur le domaine.**
Pour $x \ne 1$, $x^2-1=(x-1)(x+1)$, donc
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$
La fonction $f$ n'est pas définie en $1$ : elle coïncide avec la fonction affine $x \mapsto x+1$ sur $\mathbb{R} \setminus \{1\}$ seulement. C'est la proposition B.

**Étape 2 — Éliminer A et C.**
A est fausse : en $x=1$, $x+1=2$ alors que $f(1)$ n'existe pas. C est fausse : $f$ est dérivable sur tout intervalle ne contenant pas $1$ (par exemple $]1\,;\,+\infty[$), avec $f'(x)=1$.

**Étape 3 — Éliminer D.**
La dérivée de $f$ vaut $1$ sur $\mathbb{R} \setminus \{1\}$ et non $0$ : D est fausse. Géométriquement, la courbe de $f$ est la droite $y=x+1$ privée du point $(1\,;\,2)$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est la fonction affine $x \mapsto x+1$ sur $\mathbb{R} \setminus \{1\}$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de cubes :
$$x^3-27=x^3-3^3=(x-3)(x^2+3x+9).$$
Pour $x \ne 3$ :
$$f(x)=\frac{(x-3)(x^2+3x+9)}{x-3}=x^2+3x+9.$$

**Étape 2 — Dériver.**
Sur $\mathbb{R} \setminus \{3\}$, $f$ coïncide avec le trinôme $x^2+3x+9$, donc
$$f'(x)=2x+3.$$

**Étape 3 — Évaluer en $2$.**
Le réel $2$ n'est pas la valeur interdite et
$$f'(2)=2 \times 2+3=7.$$

> **Conclusion.** On obtient $f'(2)=\boxed{7}$.`,
    r`**Étape 1 — Simplifier $f(x)$ sur le domaine.**
Pour $x \ne 1$, le facteur $x-1$ est non nul et on peut simplifier :
$$f(x)=\frac{(x-1)(x+3)}{(x-1)^2}=\frac{x+3}{x-1}.$$

**Étape 2 — Dériver le quotient obtenu.**
On pose $u(x)=x+3$ et $v(x)=x-1$, d'où $u'(x)=v'(x)=1$. Pour $x \ne 1$ :
$$f'(x)=\frac{1 \times (x-1)-(x+3) \times 1}{(x-1)^2}=\frac{x-1-x-3}{(x-1)^2}=\frac{-4}{(x-1)^2}.$$

**Étape 3 — Vérification.**
En $x=0$ : $f(0)=\frac{3}{-1}=-3$ et $f'(0)=\frac{-4}{1}=-4$. En $x=2$ : $f(2)=5$ et $f'(2)=\frac{-4}{1}=-4$. La dérivée est bien strictement négative sur chaque intervalle du domaine.

> **Conclusion.** Pour $x \ne 1$, on a $f'(x)=\boxed{-4/(x-1)^2}$.`,
    r`**Étape 1 — Appliquer la règle de l'inverse.**
On écrit $f=\frac{1}{v}$ avec $v=u^2$. Alors $f'=-\frac{v'}{v^2}$.

**Étape 2 — Calculer $v'$ puis simplifier.**
On a $v'=(u^2)'=2uu'$. Donc
$$f'(x)=-\frac{2uu'}{(u^2)^2}=-\frac{2uu'}{u^4}=-\frac{2u'}{u^3}.$$
On simplifie par $u$ car $u>0$ sur $I$ : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A oublie de simplifier le facteur $u$ entre le numérateur et $u^4$. B donne le signe opposé. D a simplifié $u^4$ en $u^3$ sans retirer le facteur $u$ du numérateur $2uu'$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{2u'}{u^3}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
On écrit $f=\frac{1}{u^2}$ avec $u>0$. Alors
$$f'=-\frac{(u^2)'}{(u^2)^2}=-\frac{2uu'}{u^4}=-\frac{2u'}{u^3}.$$

**Étape 2 — Lire l'exposant.**
Le résultat s'écrit $\frac{-2u'}{u^n}$ avec $n=3$. L'exposant $4$ du dénominateur a été diminué de $1$ après simplification par $u$.

**Étape 3 — Vérification sur un exemple.**
Pour $u(x)=x$ sur $]0\,;\,+\infty[$ : $f(x)=\frac{1}{x^2}$ et $f'(x)=-\frac{2}{x^3}$, ce qui correspond bien à $n=3$ et non $n=4$ (qui donnerait $-\frac{2}{x^4}$).

> **Conclusion.** La réponse est « $3$ » : l'exposant au dénominateur est $n=3$.`,
    r`**Étape 1 — Étudier A et B.**
A est fausse : $f(x)=\frac{x^2-1}{x-1}$ n'est pas définie en $1$, donc pas dérivable sur $\mathbb{R}$. Pour $x \ne 1$, $f(x)=x+1$, donc $f'(x)=1$ sur $\mathbb{R} \setminus \{1\}$ : B est vraie.

**Étape 2 — Étudier C.**
$g(x)=x+2$ est dérivable sur $\mathbb{R}$ de dérivée $g'(x)=1$. La fonction $f$ n'est pas définie en $1$ : on ne peut pas dire que $f$ et $g$ ont la même dérivée sur $\mathbb{R}$. C est fausse.

**Étape 3 — Étudier D.**
Pour $x \ne 2$, $\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2$. La courbe est donc la droite $y=x+2$ privée du point d'abscisse $2$, soit $(2\,;\,4)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $f$ vérifie $f'(x)=1$ pour tout $x \ne 1$. » et D : « La courbe de $x \mapsto \frac{x^2-4}{x-2}$ est la droite d'équation $y=x+2$ privée du point $(2\,;\,4)$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On regroupe les termes :
$$x^3-x^2-4x+4=x^2(x-1)-4(x-1)=(x-1)(x^2-4).$$
Pour $x \ne 1$ :
$$f(x)=\frac{(x-1)(x^2-4)}{x-1}=x^2-4.$$

**Étape 2 — Dériver.**
Sur $\mathbb{R} \setminus \{1\}$ :
$$f'(x)=2x.$$

**Étape 3 — Évaluer en $3$ et vérifier.**
Le réel $3$ appartient à $\mathbb{R} \setminus \{1\}$, donc
$$f'(3)=2 \times 3=6.$$
Contrôle : en $x=0$, $f(0)=4$ et $f'(0)=0$, ce qui est cohérent avec la tangente horizontale de la parabole $y=x^2-4$ en $0$.

> **Conclusion.** On obtient $f'(3)=\boxed{6}$.`,
    r`**Étape 1 — Simplifier sur le domaine.**
On factorise numérateur et dénominateur :
$$x^3-1=(x-1)(x^2+x+1), \qquad x^2-1=(x-1)(x+1).$$
Pour $x \notin \{-1\,;\,1\}$ :
$$f(x)=\frac{(x-1)(x^2+x+1)}{(x-1)(x+1)}=\frac{x^2+x+1}{x+1}.$$

**Étape 2 — Dériver le quotient.**
Avec $u(x)=x^2+x+1$ et $v(x)=x+1$, on a $u'(x)=2x+1$ et $v'(x)=1$. Donc
$$f'(x)=\frac{(2x+1)(x+1)-(x^2+x+1)}{(x+1)^2}=\frac{2x^2+3x+1-x^2-x-1}{(x+1)^2}=\frac{x^2+2x}{(x+1)^2}.$$

**Étape 3 — Vérification en $0$.**
$f'(0)=\frac{0}{1}=0$. En calculant directement avec $f(x)=\frac{x^3-1}{x^2-1}$, on vérifie de même que la tangente en $0$ est horizontale.

> **Conclusion.** Pour $x \notin \{-1\,;\,1\}$, on a $f'(x)=\boxed{(x^2+2x)/(x+1)^2}$.`,
    r`**Étape 1 — Appliquer la règle de l'inverse d'un carré.**
On écrit $f=\frac{1}{u^2}$ avec $u(x)=2x+1$ et $u'(x)=2$. La formule $\left(\frac{1}{u^2}\right)'=-\frac{2u'}{u^3}$ donne
$$f'(x)=-\frac{2 \times 2}{(2x+1)^3}=-\frac{4}{(2x+1)^3}.$$
C'est la proposition A.

**Étape 2 — Éliminer B et C.**
B conserve l'exposant $4$ au dénominateur : c'est l'erreur classique qui consiste à oublier de simplifier par $u=(2x+1)$. C oublie le facteur $u'=2$ au numérateur.

**Étape 3 — Éliminer D et vérifier.**
D donne le signe opposé : la dérivée de $\frac{1}{u^2}$ est négative. En $x=0$, $f'(0)=-\frac{4}{1}=-4$, ce qui est bien négatif. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{4}{(2x+1)^3}$ ».`,
    r`**Étape 1 — Déterminer le domaine et simplifier.**
Le dénominateur $x^2-1=(x-1)(x+1)$ s'annule en $1$ et $-1$ : $f$ est définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$. Pour $x \notin \{-1\,;\,1\}$ :
$$f(x)=\frac{(x-1)(x-2)}{(x-1)(x+1)}=\frac{x-2}{x+1}.$$
A et B sont vraies.

**Étape 2 — Calculer $f'(x)$.**
Avec $u(x)=x-2$ et $v(x)=x+1$ :
$$f'(x)=\frac{1 \times (x+1)-(x-2) \times 1}{(x+1)^2}=\frac{x+1-x+2}{(x+1)^2}=\frac{3}{(x+1)^2}.$$
C est vraie.

**Étape 3 — Évaluer en $0$.**
$$f'(0)=\frac{3}{(0+1)^2}=3 \neq -3.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$. », B : « Pour tout $x \in \mathbb{R} \setminus \{-1\,;\,1\}$, $f(x)=\frac{x-2}{x+1}$. » et C : « Pour tout $x \in \mathbb{R} \setminus \{-1\,;\,1\}$, $f'(x)=\frac{3}{(x+1)^2}$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On pose $u(x)=x^2+ax+1$ et $v(x)=x-1$, d'où $u'(x)=2x+a$ et $v'(x)=1$. Sur $\mathbb{R} \setminus \{1\}$ :
$$f'(x)=\frac{(2x+a)(x-1)-(x^2+ax+1)}{(x-1)^2}=\frac{x^2-2x-a-1}{(x-1)^2}.$$

**Étape 2 — Traduire la tangente horizontale.**
La tangente en $x=2$ est horizontale si et seulement si $f'(2)=0$. Or
$$f'(2)=\frac{2^2-2 \times 2-a-1}{(2-1)^2}=-a-1.$$

**Étape 3 — Résoudre et vérifier.**
$-a-1=0$ donne $a=-1$. Pour $a=-1$, $f'(x)=\frac{x^2-2x}{(x-1)^2}$, qui s'annule bien en $x=2$ (et en $x=0$).

> **Conclusion.** La valeur cherchée est $a=\boxed{-1}$.`,
    r`**Étape 1 — Développer le produit.**
Pour que $f(x)=x^2-x+2$ sur $\mathbb{R} \setminus \{1\}$, il faut que le numérateur soit divisible par $x-1$ et que
$$x^3-2x^2+ax+b=(x-1)(x^2-x+2).$$
On développe le second membre :
$$(x-1)(x^2-x+2)=x^3-x^2+2x-x^2+x-2=x^3-2x^2+3x-2.$$

**Étape 2 — Identifier $a$ et $b$.**
En comparant les coefficients : $a=3$ et $b=-2$. Le numérateur s'annule bien en $1$ (il vaut $1-2+3-2=0$), donc la simplification par $x-1$ est légitime pour $x \ne 1$.

**Étape 3 — Calculer la somme.**
$$a+b=3+(-2)=1.$$

> **Conclusion.** On obtient $a+b=\boxed{1}$.`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
Le numérateur se factorise par regroupement :
$$x^3-2x^2-x+2=x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1).$$
Le dénominateur vaut $x^2+x-2=(x-1)(x+2)$. Pour $x \notin \{-2\,;\,1\}$ :
$$f(x)=\frac{(x-2)(x-1)(x+1)}{(x-1)(x+2)}=\frac{(x-2)(x+1)}{x+2}=\frac{x^2-x-2}{x+2}.$$

**Étape 2 — Dériver.**
Avec $u(x)=x^2-x-2$ et $v(x)=x+2$, on a $u'(x)=2x-1$ et $v'(x)=1$ :
$$f'(x)=\frac{(2x-1)(x+2)-(x^2-x-2)}{(x+2)^2}=\frac{2x^2+3x-2-x^2+x+2}{(x+2)^2}=\frac{x^2+4x}{(x+2)^2}.$$
On peut aussi écrire $f(x)=x-3+\frac{4}{x+2}$, d'où $f'(x)=1-\frac{4}{(x+2)^2}$, qui redonne le même résultat.

**Étape 3 — Vérification en $0$.**
$f'(0)=\frac{0}{4}=0$ : la tangente en $0$ est horizontale, ce que confirme $1-\frac{4}{4}=0$.

> **Conclusion.** Pour $x \notin \{-2\,;\,1\}$, on a $f'(x)=\boxed{(x^2+4x)/(x+2)^2}$.`,
    r`**Étape 1 — Domaine et calcul de $f'(x)$.**
$(x^2-1)^2=0$ équivaut à $x=1$ ou $x=-1$ : le domaine est $\mathbb{R} \setminus \{-1\,;\,1\}$. A est vraie. On écrit $f=u^{-2}$ avec $u(x)=x^2-1$ et $u'(x)=2x$. Alors
$$f'(x)=-2u^{-3}u'=-\frac{4x}{(x^2-1)^3}.$$
B est vraie ; C est fausse car l'exposant au dénominateur est $3$ et non $4$.

**Étape 2 — Évaluer en $2$.**
$$f'(2)=-\frac{4 \times 2}{(2^2-1)^3}=-\frac{8}{3^3}=-\frac{8}{27}.$$
D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies ; C est la seule fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le domaine de définition de $f$ est $\mathbb{R} \setminus \{-1\,;\,1\}$. », B : « Pour tout $x \ne \pm 1$, $f'(x)=\frac{-4x}{(x^2-1)^3}$. » et D : « $f'(2)=-\frac{8}{27}$. ».`,
    r`**Étape 1 — Déterminer le domaine.**
Le dénominateur $x^2-2x=x(x-2)$ s'annule en $0$ et en $2$ : $f$ est définie sur $\mathbb{R} \setminus \{0\,;\,2\}$, et non sur $\mathbb{R} \setminus \{2\}$. A est fausse.

**Étape 2 — Simplifier sur le domaine.**
Pour $x \notin \{0\,;\,2\}$ :
$$f(x)=\frac{x(x^2-4)}{x(x-2)}=\frac{x(x-2)(x+2)}{x(x-2)}=x+2, \qquad f'(x)=1.$$
B est vraie. En revanche, $f$ n'est pas définie sur $\mathbb{R}$ : C est fausse.

**Étape 3 — Décrire la courbe.**
La courbe est la droite $y=x+2$ privée des points d'abscisses $0$ et $2$, soit $(0\,;\,2)$ et $(2\,;\,4)$. Il y a deux points exclus et non un seul : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $x \in \mathbb{R} \setminus \{0\,;\,2\}$, $f(x)=x+2$ et $f'(x)=1$. ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Le numérateur se factorise par regroupement :
$$x^3-2x^2-x+2=x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1).$$
Le dénominateur vaut $x^2-1=(x-1)(x+1)$. Pour $x \notin \{-1\,;\,1\}$ :
$$f(x)=\frac{(x-2)(x-1)(x+1)}{(x-1)(x+1)}=x-2.$$

**Étape 2 — Identifier les points exclus.**
La courbe de $f$ est donc la droite $y=x-2$ privée des points d'abscisses $1$ et $-1$. Leurs ordonnées sont respectivement
$$1-2=-1 \qquad\text{et}\qquad -1-2=-3.$$

**Étape 3 — Calculer la somme.**
$$(-1)+(-3)=-4.$$

> **Conclusion.** La somme des ordonnées des deux points exclus est $\boxed{-4}$.`,
  ],
  "1re-derivation-p10-s4": [
    r`**Étape 1 — Traduire la convergence du taux d'accroissement.**
Dire que $f'(a)=L$ signifie que le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ devient aussi proche que l'on veut de $L$ dès que $h$ est assez petit et non nul. Pour chaque $\varepsilon>0$, il doit donc exister un $\delta>0$ tel que $0<|h|<\delta$ entraîne la proximité voulue.

**Étape 2 — Respecter l'ordre des quantificateurs.**
Le choix de $\delta$ dépend de $\varepsilon$ : on écrit donc $\forall \varepsilon>0,\ \exists \delta>0$. De plus $h$ doit être non nul, d'où $0<|h|<\delta$. On obtient exactement la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A inverse l'ordre de $\forall \varepsilon$ et $\exists \delta$. B oublie que $\delta$ doit être choisi en fonction de $\varepsilon$. D oublie d'exclure $h=0$, valeur pour laquelle le taux n'est pas défini.

> **Conclusion.** La bonne réponse est la proposition C : « $\forall \varepsilon>0,\ \exists \delta>0,\ \forall h,\ 0<|h|<\delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$ ».`,
    r`**Étape 1 — Calculer $f(2+h)$ et $f(2)$.**
Pour $f(x)=x^2$ :
$$f(2+h)=(2+h)^2=4+4h+h^2, \qquad f(2)=4.$$
Donc
$$f(2+h)-f(2)=4h+h^2=h(4+h).$$

**Étape 2 — Former le taux d'accroissement.**
Pour $h \ne 0$ :
$$\frac{f(2+h)-f(2)}{h}=\frac{h(4+h)}{h}=4+h.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $4+h$ tend vers $4$. Ainsi
$$\lim_{h \to 0}\frac{f(2+h)-f(2)}{h}=4,$$
ce qui confirme que $f'(2)=2 \times 2=4$.

> **Conclusion.** La limite cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Comprendre la définition.**
Dire que $f$ est dérivable en $a$ signifie que le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ admet une limite finie quand $h$ tend vers $0$. Cette limite ne fait intervenir que les valeurs de $f$ pour $x$ proche de $a$, c'est-à-dire sur un intervalle ouvert contenant $a$.

**Étape 2 — Expliquer le caractère local.**
La valeur de $f$ en des points éloignés de $a$ n'intervient jamais dans le quotient : seul compte le comportement de $f$ au voisinage immédiat de $a$. Modifier $f$ loin de $a$ ne change ni la dérivabilité en $a$ ni le nombre dérivé $f'(a)$.

**Étape 3 — Conclure.**
On dit que la dérivabilité (et le nombre dérivé) est une propriété locale. Le mot attendu est « locale ».

> **Conclusion.** La réponse est « locale » : la dérivabilité en $a$ ne dépend que du comportement de $f$ au voisinage immédiat de $a$.`,
    r`**Étape 1 — Former le taux d'accroissement.**
Pour $f(x)=x^2+3x$ :
$$f(x+h)-f(x)=(x+h)^2+3(x+h)-(x^2+3x).$$
En développant :
$$x^2+2xh+h^2+3x+3h-x^2-3x=2xh+h^2+3h=h(2x+3+h).$$

**Étape 2 — Simplifier puis passer à la limite.**
Pour $h \ne 0$ :
$$\frac{f(x+h)-f(x)}{h}=2x+3+h.$$
Quand $h$ tend vers $0$, cette expression tend vers $2x+3$. Donc $f'(x)=2x+3$ pour tout réel $x$.

**Étape 3 — Vérification.**
On retrouve bien la dérivée terme à terme : $(x^2)'=2x$ et $(3x)'=3$. En $x=0$, la limite vaut $3=f'(0)$.

> **Conclusion.** L'expression de la dérivée est $\boxed{2x+3}$.`,
    r`**Étape 1 — Relier $f'(a)$ au taux d'accroissement.**
Par définition, $f'(a)$ est la limite, quand $h$ tend vers $0$, du taux d'accroissement $\frac{f(a+h)-f(a)}{h}$. Dire que $f'(a)=L$ signifie donc exactement que ce taux tend vers $L$ quand $h$ tend vers $0$. C'est la proposition B.

**Étape 2 — Éliminer A et C.**
A exige que le taux soit constant égal à $L$ pour tout $h \ne 0$ : c'est beaucoup trop fort, une fonction comme $x^2$ ne vérifie pas cela. C imposerait $f(a+h)=f(a)$ au voisinage de $a$, c'est-à-dire une fonction constante autour de $a$.

**Étape 3 — Éliminer D.**
D ne demande que la définition de $f$ en $a$, ce qui ne dit rien sur la limite du taux. Seule B traduit correctement la définition.

> **Conclusion.** La bonne réponse est la proposition B : « Le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ tend vers $L$ quand $h$ tend vers $0$. ».`,
    r`**Étape 1 — Développer $f(1+h)$.**
Pour $f(x)=x^3$ :
$$f(1+h)=(1+h)^3=1+3h+3h^2+h^3, \qquad f(1)=1.$$
Donc
$$f(1+h)-f(1)=3h+3h^2+h^3=h(3+3h+h^2).$$

**Étape 2 — Simplifier le taux.**
Pour $h \ne 0$ :
$$\frac{f(1+h)-f(1)}{h}=3+3h+h^2.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $3+3h+h^2$ tend vers $3$. Ainsi
$$\lim_{h \to 0}\frac{f(1+h)-f(1)}{h}=3,$$
ce qui correspond à $f'(1)=3 \times 1^2=3$.

> **Conclusion.** La limite cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Former le taux d'accroissement.**
Pour $x>0$ et $h$ tel que $x+h>0$ :
$$\frac{\sqrt{x+h}-\sqrt{x}}{h}.$$
On multiplie numérateur et dénominateur par l'expression conjuguée $\sqrt{x+h}+\sqrt{x}$ :
$$\frac{(\sqrt{x+h}-\sqrt{x})(\sqrt{x+h}+\sqrt{x})}{h(\sqrt{x+h}+\sqrt{x})}=\frac{x+h-x}{h(\sqrt{x+h}+\sqrt{x})}.$$

**Étape 2 — Simplifier.**
Le numérateur vaut $h$, donc pour $h \ne 0$ :
$$\frac{\sqrt{x+h}-\sqrt{x}}{h}=\frac{1}{\sqrt{x+h}+\sqrt{x}}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $\sqrt{x+h}$ tend vers $\sqrt{x}$, donc le quotient tend vers $\frac{1}{2\sqrt{x}}$. Ainsi $f'(x)=\frac{1}{2\sqrt{x}}$ pour tout $x>0$.

> **Conclusion.** Pour $x>0$, on a $f'(x)=\boxed{1/(2\sqrt{x})}$.`,
    r`**Étape 1 — Lire la définition.**
Pour $f'(a)=L$, on écrit : pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<|h|<\delta$ entraîne $\left|\frac{f(a+h)-f(a)}{h}-L\right| \le \varepsilon$. Le nombre $\delta$ fixe la taille du voisinage de $a$ autour duquel on travaille.

**Étape 2 — Analyser la dépendance.**
Le quantificateur $\exists \delta>0$ vient après $\forall \varepsilon>0$ : $\delta$ est donc choisi en fonction de $\varepsilon$. Plus $\varepsilon$ est petit, plus $\delta$ doit généralement être petit pour que le taux reste dans la marge imposée. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B contredit cette dépendance : $\delta$ n'est pas fixé une fois pour toutes. C confond $\delta$ avec la limite $L$. D est absurde : une distance $\delta$ est strictement positive.

> **Conclusion.** La bonne réponse est la proposition A : « $\delta$ dépend de $\varepsilon$ et donne un voisinage de $a$ dans lequel le taux d'accroissement reste proche de $L$. ».`,
    r`**Étape 1 — Rappeler la définition locale.**
$f$ est dérivable en $a$ si le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ admet une limite finie quand $h$ tend vers $0$. Ce quotient ne fait intervenir que $f(a)$ et les valeurs $f(a+h)$ pour $h$ arbitrairement petit.

**Étape 2 — Justifier le mot « voisinage ».**
Il suffit donc de connaître $f$ sur un intervalle ouvert contenant $a$, c'est-à-dire au voisinage de $a$. Les valeurs de $f$ prises loin de $a$ n'ont aucune influence sur l'existence ou la valeur de $f'(a)$.

**Étape 3 — Conclure.**
On dit que la dérivabilité est une propriété locale : seule compte l'allure de la courbe au voisinage immédiat du point. Le mot attendu est « voisinage ».

> **Conclusion.** La réponse est « voisinage » : on étudie le comportement de $f$ au voisinage immédiat de $a$.`,
    r`**Étape 1 — Étudier A.**
Pour $f(x)=|x|$ en $0$, le taux d'accroissement vaut $\frac{|h|-0}{h}=\frac{|h|}{h}$. Il vaut $1$ pour $h>0$ et $-1$ pour $h<0$ : il n'a pas de limite quand $h$ tend vers $0$. $f$ n'est pas dérivable en $0$. A est fausse.

**Étape 2 — Étudier B et C.**
$f(x)=x^2$ est un polynôme, donc dérivable partout, en particulier en $a=3$ (avec $f'(3)=6$). B est vraie. Pour $f(x)=\sqrt{x}$ en $0$, le taux vaut $\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$ pour $h>0$ et tend vers $+\infty$ : $f$ n'est pas dérivable en $0$. C est fausse.

**Étape 3 — Étudier D.**
$f(x)=\frac1x$ est un quotient dérivable sur son domaine $\mathbb{R} \setminus \{0\}$, donc en $a=2$ (avec $f'(2)=-\frac14$). D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $f(x)=x^2$ en $a=3$ » et D : « $f(x)=\frac1x$ en $a=2$ ».`,
    r`**Étape 1 — Développer $(1+h)^5$.**
D'après la formule du binôme :
$$(1+h)^5=1+5h+10h^2+10h^3+5h^4+h^5.$$
Donc
$$(1+h)^5-1=h(5+10h+10h^2+5h^3+h^4).$$

**Étape 2 — Simplifier puis passer à la limite.**
Pour $h \ne 0$ :
$$\frac{(1+h)^5-1}{h}=5+10h+10h^2+5h^3+h^4.$$
Quand $h$ tend vers $0$, les termes en $h$, $h^2$, etc. tendent vers $0$ et il reste $5$.

**Étape 3 — Interprétation.**
Ce quotient est le taux d'accroissement de $f(x)=x^5$ en $a=1$. On retrouve $f'(1)=5 \times 1^4=5$.

> **Conclusion.** La limite cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Former le taux d'accroissement.**
Pour $f(x)=\frac1x$ et $a \ne 0$, avec $a+h \ne 0$ :
$$f(a+h)-f(a)=\frac{1}{a+h}-\frac1a=\frac{a-(a+h)}{a(a+h)}=\frac{-h}{a(a+h)}.$$

**Étape 2 — Simplifier.**
Pour $h \ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=\frac{-h}{h\,a(a+h)}=-\frac{1}{a(a+h)}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $a+h$ tend vers $a$, donc le quotient tend vers $-\frac{1}{a \times a}=-\frac{1}{a^2}$. Ainsi $f'(x)=-\frac{1}{x^2}$ pour tout $x \ne 0$.

> **Conclusion.** Pour $x \ne 0$, on a $f'(x)=\boxed{-1/x^2}$.`,
    r`**Étape 1 — Utiliser la coïncidence locale.**
Si $f$ et $g$ coïncident sur un intervalle ouvert $J$ contenant $a$, alors pour $h$ assez petit, $a+h \in J$ et $f(a+h)=g(a+h)$, $f(a)=g(a)$. Les taux d'accroissement de $f$ et de $g$ en $a$ sont donc égaux pour tout $h$ assez petit non nul.

**Étape 2 — Conclure sur la dérivabilité.**
Ces deux taux ont la même limite quand $h$ tend vers $0$ : si $f$ est dérivable en $a$, alors $g$ l'est aussi et $f'(a)=g'(a)$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est contraire au caractère local de la dérivée. C est absurde : une fonction peut être dérivable en $a$ sans être définie sur $\mathbb{R}$ (par exemple $\sqrt{x}$ en $a=1$). D est sans rapport avec la dérivabilité.

> **Conclusion.** La bonne réponse est la proposition B : « Si $f$ est dérivable en $a$, alors $g$ est dérivable en $a$ et $f'(a)=g'(a)$. ».`,
    r`**Étape 1 — Calculer le taux d'accroissement.**
Pour $f(x)=x^2$ :
$$f(a+h)-f(a)=(a+h)^2-a^2=2ah+h^2=h(2a+h).$$
Pour $h \ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=2a+h.$$
A est vraie.

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $2a+h$ tend vers $2a$. Donc $f'(a)=2a$ : B est vraie, C est fausse. L'affirmation D est vraie puisqu'elle traduit exactement ce passage à la limite.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies ; C est la seule fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $h \ne 0$, le taux d'accroissement en $a$ vaut $2a+h$. », B : « $f'(a)=2a$. » et D : « Le taux d'accroissement en $a$ tend vers $2a$ quand $h$ tend vers $0$. ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f(1+h)$.**
Pour $f(x)=\frac{x}{x+1}$ :
$$f(1)=\frac12, \qquad f(1+h)=\frac{1+h}{2+h}.$$

**Étape 2 — Simplifier le taux d'accroissement.**
$$f(1+h)-f(1)=\frac{1+h}{2+h}-\frac12=\frac{2(1+h)-(2+h)}{2(2+h)}=\frac{2+2h-2-h}{2(2+h)}=\frac{h}{2(2+h)}.$$
Pour $h \ne 0$ :
$$\frac{f(1+h)-f(1)}{h}=\frac{1}{2(2+h)}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $2+h$ tend vers $2$, donc le quotient tend vers $\frac{1}{2 \times 2}=\frac14=0.25$.

> **Conclusion.** La limite cherchée est $\boxed{0.25}$.`,
    r`**Étape 1 — Calculer le nombre dérivé en $a$.**
Pour $f(x)=x^3-3x$ :
$$f(a+h)-f(a)=(a+h)^3-3(a+h)-(a^3-3a)=3a^2h+3ah^2+h^3-3h.$$
Pour $h \ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=3a^2+3ah+h^2-3 \longrightarrow 3a^2-3.$$
Donc $f'(a)=3a^2-3$.

**Étape 2 — Traduire la condition.**
La tangente en $a$ est parallèle à l'axe des abscisses si et seulement si son coefficient directeur est nul, c'est-à-dire $f'(a)=0$ :
$$3a^2-3=0 \iff a^2=1 \iff a=1 \ \text{ou}\ a=-1.$$

**Étape 3 — Choisir la plus grande abscisse.**
Les deux abscisses possibles sont $-1$ et $1$ ; la plus grande est $a=1$.

> **Conclusion.** La plus grande abscisse cherchée est $a=\boxed{1}$.`,
    r`**Étape 1 — Multiplier par le conjugué.**
Pour $h$ assez petit non nul :
$$\frac{\sqrt{16+h}-4}{h}=\frac{(\sqrt{16+h}-4)(\sqrt{16+h}+4)}{h(\sqrt{16+h}+4)}=\frac{16+h-16}{h(\sqrt{16+h}+4)}.$$

**Étape 2 — Simplifier.**
Le numérateur vaut $h$, donc pour $h \ne 0$ :
$$\frac{\sqrt{16+h}-4}{h}=\frac{1}{\sqrt{16+h}+4}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $\sqrt{16+h}$ tend vers $\sqrt{16}=4$, donc le quotient tend vers
$$\frac{1}{4+4}=\frac18=0.125.$$
On reconnaît le nombre dérivé de $x \mapsto \sqrt{x}$ en $a=16$.

> **Conclusion.** La limite cherchée est $\boxed{0.125}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement.**
Pour $f(x)=\frac1x$ et $a>0$ :
$$f(a+h)-f(a)=\frac{1}{a+h}-\frac1a=\frac{a-(a+h)}{a(a+h)}=\frac{-h}{a(a+h)}.$$
Pour $h \ne 0$ :
$$\frac{f(a+h)-f(a)}{h}=-\frac{1}{a(a+h)}.$$
A est vraie.

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $a+h$ tend vers $a$, donc le taux tend vers $-\frac{1}{a^2}$. Ainsi $f'(a)=-\frac{1}{a^2}$ : B est vraie et C est fausse.

**Étape 3 — Évaluer en $1$.**
$$f'(1)=-\frac{1}{1^2}=-1.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $a>0$ et tout $h$ tel que $a+h>0$, le taux d'accroissement en $a$ vaut $-\frac{1}{a(a+h)}$. », B : « Pour tout $a>0$, $f'(a)=-\frac{1}{a^2}$. » et D : « $f'(1)=-1$. ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $1$.**
Pour $f(x)=x^3+ax$ :
$$f(1+h)-f(1)=\big((1+h)^3+a(1+h)\big)-(1+a)=3h+3h^2+h^3+ah.$$
Pour $h \ne 0$ :
$$\frac{f(1+h)-f(1)}{h}=3+3h+h^2+a.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, on obtient
$$\lim_{h \to 0}\frac{f(1+h)-f(1)}{h}=3+a.$$
C'est le nombre dérivé $f'(1)$.

**Étape 3 — Résoudre.**
La condition $f'(1)=0$ donne $3+a=0$, soit $a=-3$. Vérification : pour $a=-3$, $f(x)=x^3-3x$ et $f'(1)=3 \times 1^2-3=0$.

> **Conclusion.** La valeur cherchée est $a=\boxed{-3}$.`,
    r`**Étape 1 — Former le taux d'accroissement en $0$.**
Pour $f(x)=x\sqrt{x}$ sur $[0\,;\,+\infty[$ et $h>0$ :
$$f(h)-f(0)=h\sqrt{h}-0=h\sqrt{h}.$$
Le taux d'accroissement en $0$ vaut donc
$$\frac{f(0+h)-f(0)}{h}=\frac{h\sqrt{h}}{h}=\sqrt{h}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$. La limite existe et vaut $0$ : c'est la proposition A. Ainsi $f'(0)=0$.

**Étape 3 — Éliminer les autres propositions.**
B et C confondent avec la dérivée de $x$ ou de $\sqrt{x}$ en $0$ (qui, elle, n'existe pas). D est fausse puisque la limite $\sqrt{h} \to 0$ existe bien.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
  ],
  "1re-derivation-p10-s5": [
    r`**Étape 1 — Calculer $f(a)$ et $f'(a)$.**
Pour $f(x)=x^2$, on a $f'(x)=2x$. Donc $f(a)=a^2$ et $f'(a)=2a$ : le coefficient directeur de la tangente en $a$ vaut $2a$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $a$ a pour équation $y=f'(a)(x-a)+f(a)$ :
$$y=2a(x-a)+a^2=2ax-2a^2+a^2=2ax-a^2.$$
C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B a un signe opposé pour le terme constant. C oublie le facteur $2$ dans la pente $f'(a)=2a$. D oublie le terme constant $-a^2$, donc la droite passe par l'origine au lieu de passer par $(a\,;\,a^2)$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2ax-a^2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2$, on a $f'(x)=2x$. Le coefficient directeur de la tangente au point d'abscisse $a$ est donc $f'(a)=2a$.
**Étape 2 — Évaluer en $a=3$.**
$$f'(3)=2 \times 3=6.$$
La tangente en $3$ a pour équation $y=6(x-3)+9=6x-9$, de pente $6$.
**Étape 3 — Vérification.**
Le point de contact est $(3\,;\,9)$ : on vérifie que $6 \times 3-9=9$. La pente est bien $6$.
> **Conclusion.** La pente cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Écrire deux droites du plan.**
Deux droites non verticales ont pour équations $y=mx+p$ et $y=m'x+p'$, où $m$ et $m'$ sont leurs coefficients directeurs et $p$, $p'$ leurs ordonnées à l'origine.
**Étape 2 — Traduire la coïncidence.**
Si les deux droites coïncident, elles ont le même coefficient directeur $m=m'$ et coupent l'axe des ordonnées au même point : $p=p'$. Réciproquement, si $m=m'$ et $p=p'$, les deux équations sont identiques, donc les droites coïncident.
**Étape 3 — Conclure.**
La condition porte donc sur le coefficient directeur et sur l'ordonnée à l'origine. Le mot attendu est « ordonnée ».
> **Conclusion.** La réponse est « ordonnée » : deux droites coïncident si et seulement si elles ont le même coefficient directeur et la même ordonnée à l'origine.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
Pour $f(x)=x^2$ :
$$f(2)=2^2=4, \qquad f'(2)=2 \times 2=4.$$
**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $2$ est $y=f'(2)(x-2)+f(2)$ :
$$T(x)=4(x-2)+4=4x-8+4=4x-4.$$
**Étape 3 — Vérification.**\nEn $x=2$, $T(2)=4 \times 2-4=4=f(2)$ : la tangente passe par le point de contact $(2\,;\,4)$. Sa pente vaut $4=f'(2)$.
> **Conclusion.** L'équation de la tangente est $T(x)=\boxed{4x-4}$.`,
    r`**Étape 1 — Calculer $g'(x)$.**
Pour $g(x)=\frac1x=x^{-1}$ sur $]0\,;\,+\infty[$ :
$$g'(x)=-x^{-2}=-\frac{1}{x^2}.$$
**Étape 2 — Évaluer en $2$.**
$$g'(2)=-\frac{1}{2^2}=-\frac14.$$
La tangente en $2$ a donc pour coefficient directeur $-\frac14$ : c'est la proposition B.
**Étape 3 — Éliminer les autres propositions.**
La pente est négative car $g$ est décroissante sur $]0\,;\,+\infty[$ : A et C sont exclues (C est positive). D omet le carré de $b$ dans la formule $g'(b)=-\frac{1}{b^2}$, ce qui donnerait $-\frac12$.
> **Conclusion.** La bonne réponse est la proposition B : « $-\frac14$ ».`,
    r`**Étape 1 — Calculer $g(1)$ et $g'(1)$.**
Pour $g(x)=\frac1x$ sur $]0\,;\,+\infty[$ :
$$g(1)=1, \qquad g'(x)=-\frac{1}{x^2}, \qquad g'(1)=-1.$$
**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $1$ est
$$y=g'(1)(x-1)+g(1)=-(x-1)+1=-x+1+1=-x+2.$$
**Étape 3 — Lire l'ordonnée à l'origine.**
Pour $x=0$, $y=2$. La tangente coupe l'axe des ordonnées au point $(0\,;\,2)$ : l'ordonnée cherchée est $2$.
> **Conclusion.** L'ordonnée cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $g(2)$ et $g'(2)$.**
Pour $g(x)=\frac1x$ sur $]0\,;\,+\infty[$ :
$$g(2)=\frac12, \qquad g'(2)=-\frac14.$$
**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $2$ est $y=g'(2)(x-2)+g(2)$ :
$$T(x)=-\frac14(x-2)+\frac12=-\frac{x}{4}+\frac12+\frac12=-\frac{x}{4}+1.$$
**Étape 3 — Vérification.**\nEn $x=2$, $T(2)=-\frac12+1=\frac12=g(2)$ : la tangente passe bien par $(2\,;\,\frac12)$. Sa pente vaut $-\frac14=g'(2)$.
> **Conclusion.** L'équation de la tangente est $T(x)=\boxed{-x/4+1}$.`,
    r`**Étape 1 — Écrire les deux tangentes.**
La tangente à la parabole $y=x^2$ en $a$ est $y=2ax-a^2$ (pente $2a$, ordonnée à l'origine $-a^2$). Pour $g(x)=\frac1x$ et $b>0$ : $g'(b)=-\frac{1}{b^2}$ et
$$y=-\frac{1}{b^2}(x-b)+\frac1b=-\frac{x}{b^2}+\frac{2}{b}.$$
**Étape 2 — Identifier pentes et ordonnées à l'origine.**
Deux droites coïncident si et seulement si elles ont le même coefficient directeur et la même ordonnée à l'origine. On obtient donc
$$2a=-\frac{1}{b^2} \qquad\text{et}\qquad -a^2=\frac{2}{b}.$$
C'est la proposition A.
**Étape 3 — Éliminer les autres propositions.**
B et C comportent une erreur de signe sur l'un des deux membres. D confond $-\frac{1}{b^2}$ avec $-\frac1b$ dans l'expression de la pente.
> **Conclusion.** La bonne réponse est la proposition A : « $2a=-\frac{1}{b^2}$ et $-a^2=\frac{2}{b}$ ».`,
    r`**Étape 1 — Calculer la dérivée de $g$.**
Pour $g(x)=\frac1x$ sur $]0\,;\,+\infty[$ :
$$g'(x)=-\frac{1}{x^2}.$$
**Étape 2 — Étudier le signe en $b>0$.**
Si $b>0$, alors $b^2>0$, donc $\frac{1}{b^2}>0$ et son opposé $-\frac{1}{b^2}$ est strictement négatif. La tangente à l'hyperbole sur la branche positive « descend » donc toujours.
**Étape 3 — Conclure.**
Le mot attendu est « négatif ». C'est cohérent avec la décroissance de $x \mapsto \frac1x$ sur $]0\,;\,+\infty[$.
> **Conclusion.** La réponse est « négatif » : pour $b>0$, le coefficient directeur $-\frac{1}{b^2}$ est strictement négatif.`,
    r`**Étape 1 — Critère de tangence.**
La droite $y=mx+p$ est tangente à la parabole $y=x^2$ si l'équation $x^2=mx+p$, soit $x^2-mx-p=0$, admet une racine double. Son discriminant vaut $\Delta=m^2+4p$ : la tangence équivaut à $m^2+4p=0$, c'est-à-dire $p=-\frac{m^2}{4}$.
**Étape 2 — Tester A et B.**
A : $y=2x-1$ donne $\Delta=2^2+4 \times (-1)=0$ : tangente en $a=1$. B : $y=-2x-1$ donne $\Delta=(-2)^2-4=0$ : tangente en $a=-1$. A et B sont vraies.
**Étape 3 — Tester C et D.**
C : $y=x-1$ donne $\Delta=1^2-4=-3 \ne 0$ : la droite coupe la parabole en deux points, elle n'est pas tangente. C est fausse. D : $y=4x-4$ donne $\Delta=16-16=0$ : tangente en $a=2$. D est vraie.
> **Conclusion.** Les bonnes réponses sont les propositions A : « $y=2x-1$ », B : « $y=-2x-1$ » et D : « $y=4x-4$ ».`,
    r`**Étape 1 — Écrire les deux tangentes.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=x^2-2x+2$, on a $g'(x)=2x-2$ ; la tangente en $c$ est
$$y=(2c-2)(x-c)+c^2-2c+2=(2c-2)x-c^2+2.$$
**Étape 2 — Égaler pentes et ordonnées à l'origine.**
On obtient le système
$$2a=2c-2, \qquad -a^2=-c^2+2,$$\nsoit $c=a+1$ et $a^2=c^2-2$.
**Étape 3 — Résoudre.**\nEn remplaçant $c$ par $a+1$ : $a^2=(a+1)^2-2=a^2+2a-1$, donc $2a-1=0$ et $a=\frac12=0.5$. La tangente commune est $y=x-\frac14$.
> **Conclusion.** L'abscisse cherchée est $a=\boxed{0.5}$.`,
    r`**Étape 1 — Écrire l'équation de la tangente en $a$.**
Pour $f(x)=x^2$, on a $f(a)=a^2$ et $f'(a)=2a$. La tangente en $a$ a pour équation
$$y=2a(x-a)+a^2=2ax-a^2.$$
**Étape 2 — Chercher l'intersection avec l'axe des abscisses.**
L'axe des abscisses a pour équation $y=0$. On résout
$$2ax-a^2=0 \iff a(2x-a)=0.$$
Comme $a \ne 0$, on obtient $2x=a$, soit $x=\frac{a}{2}$.
**Étape 3 — Vérification.**
Pour $a=2$, la tangente est $y=4x-4$ et coupe l'axe des abscisses en $x=1=\frac{2}{2}$ : le point $(1\,;\,0)$ appartient bien à la tangente étudiée.
> **Conclusion.** L'abscisse cherchée est $x_0=\boxed{a/2}$.`,
    r`**Étape 1 — Poser le système.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=\frac1x$ (définie sur $\mathbb{R} \setminus \{0\}$), la tangente en $b \ne 0$ est $y=-\frac{x}{b^2}+\frac{2}{b}$. Les deux droites coïncident si et seulement si
$$2a=-\frac{1}{b^2}, \qquad -a^2=\frac{2}{b}.$$
**Étape 2 — Résoudre le système.**
La première équation donne $a=-\frac{1}{2b^2}$. En reportant :
$$-\frac{1}{4b^4}=\frac{2}{b} \iff -1=8b^3 \iff b^3=-\frac18 \iff b=-\frac12.$$
Alors $a=-\frac{1}{2 \times \frac14}=-2$.
**Étape 3 — Conclure et vérifier.**
Sur $\mathbb{R} \setminus \{0\}$, $b=-\frac12$ est autorisé : la tangente commune est $y=-4x-4$. Il y a exactement une tangente commune, ce qui correspond à la proposition C.
> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Obtenir la condition sur $b$.**
Les tangentes en $a$ et $b>0$ coïncident si et seulement si $2a=-\frac{1}{b^2}$ et $-a^2=\frac{2}{b}$. La première donne $a=-\frac{1}{2b^2}$ ; en reportant dans la seconde :
$$-\frac{1}{4b^4}=\frac{2}{b} \iff -1=8b^3 \iff b^3=-\frac18.$$
A est vraie.
**Étape 2 — Résoudre et discuter le signe.**
La racine réelle de $b^3=-\frac18$ est $b=-\frac12$, qui est strictement négatif. C'est incompatible avec l'hypothèse $b>0$ : B est vraie et il n'existe aucune tangente commune à la parabole et à la branche positive de l'hyperbole. C est vraie.
**Étape 3 — Éliminer D.**
La droite $y=-4x-4$ est bien tangente à la parabole en $a=-2$ et à l'hyperbole en $b=-\frac12$, mais ce point de contact est sur la branche $x<0$, pas sur $]0\,;\,+\infty[$. D est fausse.
> **Conclusion.** Les bonnes réponses sont les propositions A : « Le système vérifié par $a$ et $b$ conduit à $b^3=-\frac18$. », B : « La résolution donne $b=-\frac12$, ce qui est incompatible avec $b>0$. » et C : « Il n'existe aucune tangente commune à la parabole et à cette branche de l'hyperbole. ».`,
    r`**Étape 1 — Écrire les deux tangentes.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=x^2-4x+5$, on a $g'(x)=2x-4$ et la tangente en $c$ vaut
$$y=(2c-4)(x-c)+c^2-4c+5=(2c-4)x-c^2+5.$$
**Étape 2 — Égaler les coefficients.**
On obtient $2a=2c-4$ et $-a^2=-c^2+5$, soit $c=a+2$ et $a^2=c^2-5$.
**Étape 3 — Résoudre.**\nEn remplaçant $c$ par $a+2$ : $a^2=(a+2)^2-5=a^2+4a-1$, donc $4a-1=0$ et $a=\frac14=0.25$. La tangente commune est $y=\frac{x}{2}-\frac{1}{16}$.
> **Conclusion.** L'abscisse cherchée est $a=\boxed{0.25}$.`,
    r`**Étape 1 — Écrire les tangentes en $a$ et $c$.**
Pour $f(x)=x^2$ : la tangente en $a$ est $y=2ax-a^2$. Pour $g(x)=2x^2-2$ : $g'(x)=4x$ et la tangente en $c$ est
$$y=4c(x-c)+2c^2-2=4cx-2c^2-2.$$
**Étape 2 — Égaler pentes et ordonnées à l'origine.**
On obtient $2a=4c$, soit $a=2c$, et $-a^2=-2c^2-2$, soit $a^2=2c^2+2$. En remplaçant :
$$4c^2=2c^2+2 \iff 2c^2=2 \iff c^2=1 \iff c=1 \ \text{ou}\ c=-1.$$
**Étape 3 — Calculer les ordonnées à l'origine.**
Pour $c=1$ : $y=4x-4$, ordonnée à l'origine $-4$. Pour $c=-1$ : $y=-4x-4$, ordonnée à l'origine $-4$. La somme vaut $(-4)+(-4)=-8$.
> **Conclusion.** La somme cherchée est $\boxed{-8}$.`,
    r`**Étape 1 — Écrire les tangentes.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=\frac1x$ et $b \ne 0$, la tangente en $b$ est $y=-\frac{x}{b^2}+\frac{2}{b}$.
**Étape 2 — Résoudre le système.**
L'identification donne $2a=-\frac{1}{b^2}$ et $-a^2=\frac{2}{b}$. Donc $a=-\frac{1}{2b^2}$ puis
$$-\frac{1}{4b^4}=\frac{2}{b} \iff -1=8b^3 \iff b=-\frac12.$$
On en déduit $a=-\frac{1}{2 \times \frac14}=-2$.
**Étape 3 — Écrire l'équation de la tangente.**
Pour $a=-2$ :
$$T(x)=2 \times (-2)x-(-2)^2=-4x-4.$$ Vérification : pour $b=-\frac12$, $-\frac{x}{1/4}+\frac{2}{-1/2}=-4x-4$ : les deux tangentes coïncident bien.
> **Conclusion.** L'équation de la tangente commune est $T(x)=\boxed{-4x-4}$.`,
    r`**Étape 1 — Déterminer les tangentes communes.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=2x^2-2$, la tangente en $c$ est $y=4cx-2c^2-2$. En égalant pentes et ordonnées à l'origine : $a=2c$ et $a^2=2c^2+2$, d'où $4c^2=2c^2+2$, soit $c=\pm 1$.
**Étape 2 — Vérifier A, B et C.**
Pour $c=1$, la tangente est $y=4x-4$ : elle est tangente à $g$ en $1$ et à $f$ en $a=2$ (car $f'(2)=4$ et $f(2)=4$). A est vraie. Pour $c=-1$, la tangente est $y=-4x-4$ : tangente à $g$ en $-1$ et à $f$ en $a=-2$. B est vraie. Les abscisses de contact sur la parabole de $f$ sont $2$ et $-2$ : C est vraie.
**Étape 3 — Éliminer D.**
L'équation $c^2=1$ n'a que deux solutions : il n'existe que deux tangentes communes. D est fausse.
> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite $y=4x-4$ est tangente commune aux deux paraboles. », B : « La droite $y=-4x-4$ est tangente commune aux deux paraboles. » et C : « Les abscisses des points de contact sur la parabole de $f$ sont $2$ et $-2$. ».`,
    r`**Étape 1 — Écrire l'équation d'une tangente en $a$.**
Pour $f(x)=x^2$ : $f(a)=a^2$, $f'(a)=2a$, donc la tangente en $a$ est
$$y=2ax-a^2.$$
**Étape 2 — Imposer le passage par $A(1\,;\,-3)$.**\nEn remplaçant $x$ par $1$ et $y$ par $-3$ :
$$-3=2a-a^2 \iff a^2-2a-3=0.$$
Le discriminant vaut $\Delta=4+12=16$, d'où $a=\frac{2-4}{2}=-1$ ou $a=\frac{2+4}{2}=3$.
**Étape 3 — Vérifier et compter.**
Pour $a=3$ : $y=6x-9$, qui passe par $A$ car $6-9=-3$. Pour $a=-1$ : $y=-2x-1$, qui passe par $A$ car $-2-1=-3$. Il y a exactement deux tangentes.
> **Conclusion.** Il existe $\boxed{2}$ tangentes passant par $A$.`,
    r`**Étape 1 — Poser le système.**
La tangente à $y=x^2$ en $a$ est $y=2ax-a^2$. Pour $g(x)=\frac1x$ et $b>0$, la tangente en $b$ est $y=-\frac{x}{b^2}+\frac{2}{b}$. Les droites coïncident si et seulement si
$$2a=-\frac{1}{b^2}, \qquad -a^2=\frac{2}{b}.$$
**Étape 2 — Résoudre.**
La première équation donne $a=-\frac{1}{2b^2}$. En reportant dans la seconde :
$$-\frac{1}{4b^4}=\frac{2}{b} \iff -1=8b^3 \iff b^3=-\frac18 \iff b=-\frac12.$$
Cette valeur est strictement négative, donc incompatible avec $b>0$.
**Étape 3 — Conclure.**
Il n'existe aucune tangente commune à la parabole et à l'hyperbole sur $]0\,;\,+\infty[$. C'est la proposition A. B décrit la tangente commune à la branche $x<0$ de l'hyperbole, pas à la branche positive.
> **Conclusion.** La bonne réponse est la proposition A : « Il n'en existe aucune, car le système conduit à $b=-\frac12$, incompatible avec $b>0$. ».`,
  ],
  "1re-derivation-p11-s0": [
    r`**Étape 1 — Se rappeler la définition du nombre dérivé.**
Le nombre dérivé de $f$ en $a$ est la limite, lorsque $h$ tend vers $0$, du taux d'accroissement entre $a$ et $a+h$ :
$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}.$$
Cette limite doit être finie pour que $f$ soit dérivable en $a$.

**Étape 2 — Éliminer les autres propositions.**
B divise par $a$ au lieu de $h$ : c'est faux. C ajoute $f(a)$ au lieu de le retrancher : c'est faux. D omet la division par $h$ : le quotient tendrait vers $0$ et non vers $f'(a)$. Seule A correspond à la définition.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{f(a+h)-f(a)}{h}$ lorsque $h$ tend vers $0$ ».`,
    r`**Étape 1 — Écrire le taux d'accroissement.**
Pour $f(x) = x^2$ et $a = 3$, le taux d'accroissement entre $3$ et $3+h$ vaut :
$$\frac{f(3+h)-f(3)}{h} = \frac{(3+h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h \quad (h \neq 0).$$

**Étape 2 — Passer à la limite.**
Lorsque $h$ tend vers $0$, $6 + h$ tend vers $6$. Donc $f'(3) = 6$.

**Étape 3 — Vérifier.**
On sait que la dérivée de $x \mapsto x^2$ est $x \mapsto 2x$, ce qui donne $2 \times 3 = 6$. Les deux méthodes concordent.

> **Conclusion.** On a $f'(3) = \boxed{6}$.`,
    r`**Étape 1 — Rappeler l'implication du cours.**
Le formulaire indique : si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La dérivabilité est une condition plus forte que la continuité.

**Étape 2 — Justifier par le taux d'accroissement.**
Si $f'(a)$ existe, alors $f(a+h) = f(a) + h \times \frac{f(a+h)-f(a)}{h}$. Quand $h$ tend vers $0$, le quotient tend vers $f'(a)$, donc $h \times \frac{f(a+h)-f(a)}{h}$ tend vers $0 \times f'(a) = 0$. Ainsi $f(a+h)$ tend vers $f(a)$, ce qui est la définition de la continuité en $a$.

**Étape 3 — Conclure.**
La réponse est oui. Attention, la réciproque est fausse : $\lvert x \rvert$ est continue en $0$ mais n'est pas dérivable en $0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler la formule d'approximation affine.**
Pour $h$ proche de $0$, on approxime $f(a+h)$ par $f(a) + h\,f'(a)$.

**Étape 2 — Remplacer par les valeurs données.**
Ici $a$ est fixé, $f(a) = 5$, $f'(a) = 3$ et $h = 0,1$. Donc
$$f(a+0,1) \approx f(a) + 0,1 \times f'(a) = 5 + 0,1 \times 3 = 5 + 0,3 = 5,3.$$

**Étape 3 — Vérifier.**
L'approximation affine est une approximation au premier ordre : on ajoute à $f(a)$ la variation prévue par la tangente, soit $h\,f'(a) = 0,3$. Le résultat $5,3$ est cohérent.

> **Conclusion.** La valeur approchée est $\boxed{5.3}$.`,
    r`**Étape 1 — Calculer la valeur de $f$ et de $f'$ en $a = 1$.**
On a $f(x) = x^2$, donc $f(1) = 1^2 = 1$ et $f'(x) = 2x$, d'où $f'(1) = 2$.

**Étape 2 — Appliquer la formule de la tangente.**
La tangente en $A(1\,;\,1)$ a pour équation :
$$y = f'(1)(x-1) + f(1) = 2(x-1) + 1 = 2x - 2 + 1 = 2x - 1.$$

**Étape 3 — Vérifier.**
Le point $A(1\,;\,1)$ appartient bien à la droite : $2 \times 1 - 1 = 1$. Le coefficient directeur $2$ correspond à $f'(1)$.

> **Conclusion.** L'équation de la tangente est $y = \boxed{2x-1}$.`,
    r`**Étape 1 — Écrire le taux d'accroissement.**
Pour $f(x) = x^3$ et $a = 2$ :
$$\frac{f(2+h)-f(2)}{h} = \frac{(2+h)^3 - 8}{h}.$$
On développe $(2+h)^3 = 8 + 12h + 6h^2 + h^3$. Donc le quotient vaut $\frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2$ pour $h \neq 0$.

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $12 + 6h + h^2$ tend vers $12$. Ainsi $f'(2) = 12$.

**Étape 3 — Vérifier.**
La dérivée de $x \mapsto x^3$ est $x \mapsto 3x^2$, ce qui donne $3 \times 2^2 = 12$. Le résultat est confirmé.

> **Conclusion.** On a $f'(2) = \boxed{12}$.`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(x) = x^3$, donc $f(1) = 1^3 = 1$ et $f'(x) = 3x^2$, d'où $f'(1) = 3$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point $A(1\,;\,1)$ a pour équation :
$$y = f'(1)(x-1) + f(1) = 3(x-1) + 1 = 3x - 3 + 1 = 3x - 2.$$

**Étape 3 — Vérifier.**
En $x = 1$, on obtient $y = 3 \times 1 - 2 = 1 = f(1)$ : la tangente passe par $A$. Son coefficient directeur est $3 = f'(1)$.

> **Conclusion.** L'équation de la tangente est $y = \boxed{3x-2}$.`,
    r`**Étape 1 — Interpréter le taux d'accroissement.**
Le taux d'accroissement entre $a$ et $a+h$ est $\frac{f(a+h)-f(a)}{h}$. Géométriquement, c'est le coefficient directeur de la droite joignant les points d'abscisses $a$ et $a+h$.

**Étape 2 — Distinguer les cas.**
- Si ce taux tend vers un réel fini $L$, alors $f$ est dérivable en $a$ avec $f'(a) = L$ : la tangente est la droite de pente $L$, non verticale.
- Si ce taux tend vers $+\infty$ ou $-\infty$, la courbe admet une tangente verticale en $a$ (cas de $\sqrt{x}$ en $0$).
- Si $f'(a) = 0$, la tangente est horizontale, pas verticale.
- Si $f$ n'est pas continue en $a$, elle n'est pas dérivable en $a$ et le taux n'a pas de limite finie.

**Étape 3 — Éliminer les autres propositions.**
A décrit une tangente non verticale, C une tangente horizontale, D un cas où le taux ne tend pas vers $\pm\infty$ de façon standard. Seule B caractérise la tangente verticale.

> **Conclusion.** La bonne réponse est la proposition B : « le taux d'accroissement entre $a$ et $a+h$ tend vers $+\infty$ ou $-\infty$ ».`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
Pour $f(x) = x^2$, on a $f(3) = 9$ et $f'(x) = 2x$, donc $f'(3) = 6$.

**Étape 2 — Appliquer l'approximation affine.**
Ici $h = 0,02$. Pour $h$ proche de $0$ :
$$f(3+h) \approx f(3) + h\,f'(3) = 9 + 0,02 \times 6 = 9 + 0,12 = 9,12.$$

**Étape 3 — Comparer avec la valeur exacte.**
On a exactement $(3,02)^2 = 9,1204$. L'approximation affine $9,12$ est très proche de la valeur exacte, l'erreur $0,0004$ étant de l'ordre de $h^2$.

> **Conclusion.** La valeur approchée est $\boxed{9.12}$.`,
    r`**Étape 1 — Vérifier les implications.**
A : si $f$ est dérivable en $a$, alors $f$ est continue en $a$ : c'est la propriété du cours, A est vraie. D : c'est la contraposée de cette implication ; si $f$ n'est pas continue en $a$, elle ne peut pas être dérivable en $a$. D est vraie.

**Étape 2 — Réfuter B.**
La réciproque de A est fausse. Le contre-exemple du cours est $f(x) = \lvert x \rvert$ en $0$ : cette fonction est continue en $0$ (car $\lvert x \rvert$ tend vers $0$ quand $x$ tend vers $0$) mais n'est pas dérivable en $0$. B est fausse.

**Étape 3 — Justifier C.**
Pour $f(x) = \lvert x \rvert$, le taux d'accroissement en $0$ vaut $\frac{\lvert h \rvert}{h}$, égal à $1$ pour $h > 0$ et à $-1$ pour $h < 0$. Les limites à droite et à gauche sont différentes, donc $f$ n'est pas dérivable en $0$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. », la proposition C : « La fonction $f(x) = \lvert x \rvert$ est continue en $0$ mais n'est pas dérivable en $0$. » et la proposition D : « Si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$. ».`,
    r`**Étape 1 — Étudier le taux d'accroissement en $0$.**
Pour $f(x) = \sqrt{x}$ et $a = 0$, le taux d'accroissement pour $h > 0$ vaut :
$$\frac{f(0+h)-f(0)}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}.$$

**Étape 2 — Passer à la limite.**
Lorsque $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$ et $\frac{1}{\sqrt{h}}$ tend vers $+\infty$. Le taux d'accroissement n'a pas de limite finie : $f$ n'est pas dérivable en $0$, mais la courbe admet une tangente verticale en $0$.

**Étape 3 — Éliminer les autres propositions et conclure.**
La tangente verticale passant par l'origine $O(0\,;\,0)$ a pour équation $x = 0$. Ce n'est ni la droite horizontale $y = 0$ (A), ni la droite oblique $y = x$ (B). La courbe admet bien une tangente, donc D est faux.

> **Conclusion.** La bonne réponse est la proposition C : « La tangente est verticale, d'équation $x = 0$. ».`,
    r`**Étape 1 — Utiliser l'appartenance du point $A$ à sa tangente.**
La tangente à la courbe de $f$ au point $A$ d'abscisse $2$ passe par $A(2\,;\,f(2))$. Son équation est $y = -2x + 7$, donc les coordonnées de $A$ vérifient cette équation.

**Étape 2 — Calculer $f(2)$.**
En remplaçant $x$ par $2$ dans l'équation de la tangente :
$$f(2) = -2 \times 2 + 7 = -4 + 7 = 3.$$

**Étape 3 — Vérifier.**
Le point $A(2\,;\,3)$ appartient bien à la droite d'équation $y = -2x + 7$ puisque $-2 \times 2 + 7 = 3$. On peut aussi remarquer que le coefficient directeur de la tangente est $-2$, donc $f'(2) = -2$, ce qui est cohérent avec l'équation $y = f'(2)(x-2) + f(2) = -2(x-2) + 3 = -2x + 7$.

> **Conclusion.** On a $f(2) = \boxed{3}$.`,
    r`**Étape 1 — Traduire la condition de parallélisme.**
Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $y = 4x + 1$ a pour coefficient directeur $4$.

**Étape 2 — Exprimer le coefficient directeur de la tangente.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$. Le coefficient directeur de la tangente au point d'abscisse $a$ est donc $f'(a) = 2a$.

**Étape 3 — Résoudre et éliminer les autres propositions.**
La condition de parallélisme donne $2a = 4$, soit $a = 2$. Les valeurs $-2$, $0$ et $4$ donnent respectivement des pentes $-4$, $0$ et $8$, différentes de $4$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $a = 2$ ».`,
    r`**Étape 1 — Calculer $f(4)$ et $f'(4)$.**
Pour $f(x) = \sqrt{x}$, on a $f(4) = 2$. Pour $x > 0$, $f'(x) = \frac{1}{2\sqrt{x}}$, donc $f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{4}$.

**Étape 2 — Appliquer l'approximation affine.**
Ici $h = 0,08$. Pour $h$ proche de $0$ :
$$\sqrt{4+h} \approx f(4) + h\,f'(4) = 2 + 0,08 \times \frac{1}{4} = 2 + 0,02 = 2,02.$$

**Étape 3 — Comparer avec la valeur exacte.**
La calculatrice donne $\sqrt{4,08} \approx 2,0199$, donc l'approximation $2,02$ est très proche de la valeur exacte. L'erreur est de l'ordre de $h^2$.

> **Conclusion.** La valeur approchée est $\boxed{2.02}$.`,
    r`**Étape 1 — Vérifier la formule de la tangente.**
A est la formule du cours : la tangente en $A(a\,;\,f(a))$ a pour équation $y = f'(a)(x-a) + f(a)$. A est vraie. En développant, $y = f'(a)x + (f(a) - a f'(a))$, donc la tangente passe par $A$ pour $x = a$ : D est vraie.

**Étape 2 — Examiner B.**
L'ordonnée à l'origine s'obtient en $x = 0$ : $y = f'(a)(0-a) + f(a) = f(a) - a f'(a)$. Ce n'est pas $f(a)$ en général (cela ne le serait que si $a f'(a) = 0$). B est donc fausse : c'est une erreur classique signalée dans le formulaire.

**Étape 3 — Examiner C.**
Si $f'(a) = 0$, l'équation devient $y = f(a)$, qui est bien l'équation d'une droite horizontale. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La tangente à la courbe de $f$ en $A(a\,;\,f(a))$ a pour équation $y = f'(a)(x-a) + f(a)$. », la proposition C : « Si $f'(a) = 0$, la tangente en $A$ est horizontale. » et la proposition D : « La tangente en $A$ passe par le point $A(a\,;\,f(a))$. ».`,
    r`**Étape 1 — Écrire le taux d'accroissement en $2$.**
Par définition,
$$f'(2) = \lim_{h \to 0} \frac{f(2+h)-f(2)}{h}.$$
L'énoncé donne $f(2+h) = 5 + 4h - 3h^2 + h^3$. Pour $h = 0$, on lit $f(2) = 5$.

**Étape 2 — Simplifier le quotient.**
Pour $h \neq 0$ :
$$\frac{f(2+h)-f(2)}{h} = \frac{(5 + 4h - 3h^2 + h^3) - 5}{h} = \frac{4h - 3h^2 + h^3}{h} = 4 - 3h + h^2.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $-3h + h^2$ tend vers $0$, donc le quotient tend vers $4$. Ainsi $f'(2) = 4$.

> **Conclusion.** On a $f'(2) = \boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation d'une tangente à la parabole.**
Soit $a$ l'abscisse du point de contact. Pour $f(x) = x^2$, on a $f(a) = a^2$ et $f'(a) = 2a$. La tangente en $a$ a pour équation :
$$y = f'(a)(x-a) + f(a) = 2a(x-a) + a^2 = 2ax - 2a^2 + a^2 = 2ax - a^2.$$

**Étape 2 — Imposer le passage par $P(0\,;\,-4)$.**
La tangente passe par $P(0\,;\,-4)$ si et seulement si ses coordonnées vérifient l'équation :
$$-4 = 2a \times 0 - a^2 = -a^2.$$
Ainsi $a^2 = 4$, ce qui donne $a = 2$ ou $a = -2$.

**Étape 3 — Vérifier et compter.**
Pour $a = 2$, la tangente est $y = 4x - 4$ ; en $x = 0$, $y = -4$. Pour $a = -2$, la tangente est $y = -4x - 4$ ; en $x = 0$, $y = -4$. Ces deux tangentes sont distinctes et passent par $P$. Il y en a donc exactement deux.

> **Conclusion.** Le nombre de tangentes est $\boxed{2}$.`,
    r`**Étape 1 — Éliminer les fonctions dérivables en $0$.**
La fonction $f(x) = x^2$ est dérivable en $0$ (de nombre dérivé $f'(0) = 0$), de même que $f(x) = x^3$ (de nombre dérivé $0$). A et B ne conviennent pas.

**Étape 2 — Examiner $f(x) = \frac{1}{x}$.**
Cette fonction n'est pas définie en $0$, donc elle n'est pas continue en $0$ : D ne convient pas.

**Étape 3 — Vérifier $f(x) = \sqrt{x}$.**
La fonction $f(x) = \sqrt{x}$ est définie sur $[0\,;\,+\infty[$ et $\lim_{h \to 0^+} \sqrt{h} = 0 = f(0)$ : elle est continue en $0$. En revanche, le taux d'accroissement $\frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$ quand $h$ tend vers $0^+$, donc $f$ n'est pas dérivable en $0$. C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x) = \sqrt{x}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f$ admet un nombre dérivé fini $f'(a)$, la tangente en $A(a\,;\,f(a))$ a pour équation $y = f'(a)(x-a) + f(a)$ : c'est une droite de coefficient directeur $f'(a)$, donc non verticale. A est vraie. B : si le taux d'accroissement tend vers $+\infty$ (ou $-\infty$), la courbe admet une tangente verticale en $a$, comme $\sqrt{x}$ en $0$. B est vraie.

**Étape 2 — Réfuter C.**
La réciproque de « dérivable implique continue » est fausse : la fonction $\lvert x \rvert$ est continue en $0$ sans être dérivable en $0$. C est fausse.

**Étape 3 — Vérifier D.**
L'approximation affine $f(a+h) \approx f(a) + h\,f'(a)$ est obtenue en remplaçant la courbe par sa tangente au voisinage de $a$. L'erreur est d'autant plus petite que $h$ est proche de $0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un nombre dérivé fini en $a$, sa courbe admet une tangente non verticale au point $A(a\,;\,f(a))$. », la proposition B : « Si le taux d'accroissement entre $a$ et $a+h$ tend vers $+\infty$ quand $h$ tend vers $0$, la courbe admet une tangente verticale en $a$. » et la proposition D : « L'approximation affine $f(a+h) \approx f(a) + h\,f'(a)$ est d'autant plus précise que $h$ est proche de $0$. ».`,
    r`**Étape 1 — Identifier $a$ et $f'(a)$.**
On approxime $\sqrt{9+h}$ par $3 + \frac{h}{6}$. Cela correspond à l'approximation affine $f(a+h) \approx f(a) + h\,f'(a)$ avec $a = 9$, $f(9) = \sqrt{9} = 3$ et $f'(9) = \frac{1}{2\sqrt{9}} = \frac{1}{6}$.

**Étape 2 — Écrire l'équation en $h$.**
On cherche $h$ tel que
$$3 + \frac{h}{6} = 3,01.$$
En retranchant $3$ : $\frac{h}{6} = 0,01$, puis en multipliant par $6$ : $h = 0,06$.

**Étape 3 — Vérifier.**
Pour $h = 0,06$, l'approximation affine vaut $3 + \frac{0,06}{6} = 3 + 0,01 = 3,01$. La valeur exacte $\sqrt{9,06}$ est légèrement différente, mais c'est bien l'approximation affine qui est demandée.

> **Conclusion.** La valeur cherchée est $\boxed{0.06}$.`,
  ],
  "1re-derivation-p11-s1": [
    r`**Étape 1 — Identifier la formule de référence.**
Pour tout entier $n \ge 1$, on a $(x^n)' = n\,x^{n-1}$. Ici $f(x) = x^5$, donc $n = 5$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = 5\,x^{5-1} = 5x^4.$$

**Étape 3 — Éliminer les autres propositions.**
A, $x^4$, oublie le facteur $n = 5$. B, $5x^5$, n'a pas diminué l'exposant de $1$. D, $4x^5$, échange le rôle de l'exposant et du coefficient. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5x^4$ ».`,
    r`**Étape 1 — Comprendre la fonction constante.**
La fonction $f(x) = k$ prend la même valeur $k$ quel que soit $x$. Sa courbe est une droite horizontale.

**Étape 2 — Appliquer la formule $(k)' = 0$.**
Le taux d'accroissement vaut $\frac{f(a+h)-f(a)}{h} = \frac{k-k}{h} = 0$ pour tout $h \neq 0$, donc sa limite est $0$. Ainsi $f'(x) = 0$ pour tout réel $x$.

**Étape 3 — Vérifier graphiquement.**
Une droite horizontale a un coefficient directeur nul : la dérivée d'une fonction constante est bien nulle.

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = x^4$, la formule $(x^n)' = n\,x^{n-1}$ avec $n = 4$ donne :
$$f'(x) = 4x^3.$$

**Étape 2 — Évaluer en $x = 2$.**
$$f'(2) = 4 \times 2^3 = 4 \times 8 = 32.$$

**Étape 3 — Vérifier.**
Le réel $2$ appartient bien à $\mathbb{R}$, domaine de dérivabilité de $f$. La valeur $32$ est positive, cohérente avec la croissance de $x \mapsto x^4$ sur $[0\,;\,+\infty[$.

> **Conclusion.** On a $f'(2) = \boxed{32}$.`,
    r`**Étape 1 — Identifier la fonction de référence.**
On a $f(x) = \sqrt{x}$. La formule du cours donne, pour $x > 0$ :
$$(\sqrt{x})' = \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Préciser le domaine de validité.**
La fonction racine carrée est définie sur $[0\,;\,+\infty[$ mais dérivable seulement sur $]0\,;\,+\infty[$ : en $0$, le taux d'accroissement $\frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$. La formule n'est donc valable que pour $x > 0$.

**Étape 3 — Conclure.**
L'expression de la dérivée est $\frac{1}{2\sqrt{x}}$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La dérivée est $\boxed{1/(2\sqrt{x})}$.`,
    r`**Étape 1 — Se rappeler la dérivée de l'inverse.**
Pour $x \neq 0$, la fonction $x \mapsto \frac{1}{x}$ est dérivable et sa dérivée est :
$$\left(\frac{1}{x}\right)' = -\frac{1}{x^2}.$$

**Étape 2 — Éliminer les autres propositions.**
A, $\frac{1}{x^2}$, oublie le signe moins. C, $-\frac{1}{x}$, n'est pas la bonne puissance au dénominateur. D, $-\frac{2}{x^3}$, correspondrait à la dérivée de $\frac{1}{x^2}$ et non de $\frac{1}{x}$. Seule B est correcte.

**Étape 3 — Vérifier le signe.**
Sur $]0\,;\,+\infty[$, la fonction $x \mapsto \frac{1}{x}$ est décroissante, donc sa dérivée est négative : le signe moins est cohérent.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{1}{x^2}$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \frac{1}{x}$, on a $f'(x) = -\frac{1}{x^2}$ pour tout $x \neq 0$.

**Étape 2 — Évaluer en $x = 2$.**
$$f'(2) = -\frac{1}{2^2} = -\frac{1}{4} = -0,25.$$

**Étape 3 — Vérifier.**
Le réel $2$ est non nul, donc $f$ est dérivable en $2$. La valeur est négative, cohérente avec la décroissance de $f$ sur $]0\,;\,+\infty[$. On peut aussi contrôler avec le taux d'accroissement : $\frac{\frac{1}{2+h}-\frac{1}{2}}{h} = \frac{2-(2+h)}{2h(2+h)} = -\frac{1}{2(2+h)}$, qui tend vers $-\frac{1}{4}$ quand $h$ tend vers $0$.

> **Conclusion.** On a $f'(2) = \boxed{-0.25}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \sqrt{x}$, on a $f'(x) = \frac{1}{2\sqrt{x}}$ pour $x > 0$.

**Étape 2 — Évaluer en $x = 16$.**
On a $\sqrt{16} = 4$, donc
$$f'(16) = \frac{1}{2 \times 4} = \frac{1}{8} = 0,125.$$

**Étape 3 — Vérifier.**
Le réel $16$ est strictement positif, donc $f$ est dérivable en $16$. La valeur est positive, cohérente avec la croissance de la racine carrée.

> **Conclusion.** On a $f'(16) = \boxed{0.125}$.`,
    r`**Étape 1 — Reconnaître un monôme.**
On a $f(x) = \frac{2}{3}x^3$. La constante multiplicative $\frac{2}{3}$ reste en facteur lors de la dérivation, et la dérivée de $x^3$ est $3x^2$.

**Étape 2 — Calculer $f'(x)$.**
$$f'(x) = \frac{2}{3} \times 3x^2 = 2x^2.$$

**Étape 3 — Vérifier.**
En dérivant terme à terme, $\frac{2}{3} \times 3 = 2$, donc on obtient bien $2x^2$, définie sur $\mathbb{R}$.

> **Conclusion.** La dérivée est $\boxed{2x^2}$.`,
    r`**Étape 1 — Vérifier les trois premières formules.**
A : $(x^3)' = 3x^2$ pour tout réel $x$, c'est la formule $(x^n)' = n\,x^{n-1}$ avec $n = 3$ : A est vraie. B : $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour $x > 0$ : B est vraie. C : $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$ : C est vraie.

**Étape 2 — Repérer l'erreur dans D.**
La dérivée de $\sqrt{x}$ est $\frac{1}{2\sqrt{x}}$ et non $\frac{1}{\sqrt{x}}$ : le facteur $2$ au dénominateur a été oublié. D est donc fausse.

**Étape 3 — Conclure.**
La seule affirmation fausse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $(\sqrt{x})' = \frac{1}{\sqrt{x}}$ pour $x > 0$ ».`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $(x^5)' = 5x^4$ pour tout réel $x$ : A est vraie. C : $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$ : C est vraie. D : $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour $x > 0$ : D est vraie.

**Étape 2 — Réfuter B.**
La dérivée de la fonction $x \mapsto x$ est $1$, et non $0$ : le taux d'accroissement $\frac{(a+h)-a}{h} = 1$ a pour limite $1$. B est fausse. (C'est la fonction constante $x \mapsto k$ qui a pour dérivée $0$.)

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x^5)' = 5x^4$ pour tout réel $x$ », la proposition C : « $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$ » et la proposition D : « $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ pour $x > 0$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(x) = \frac{1}{x}$, donc $f(1) = 1$. Sa dérivée est $f'(x) = -\frac{1}{x^2}$, d'où $f'(1) = -1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point $A(1\,;\,1)$ a pour équation :
$$y = f'(1)(x-1) + f(1) = -1(x-1) + 1 = -x + 1 + 1 = -x + 2.$$

**Étape 3 — Vérifier.**
En $x = 1$, on trouve $y = -1 + 2 = 1 = f(1)$ : la tangente passe par $A$. Le coefficient directeur est $-1$, ce qui correspond à $f'(1)$.

> **Conclusion.** L'équation de la tangente est $y = \boxed{-x+2}$.`,
    r`**Étape 1 — Écrire $f'(x)$.**
Pour $f(x) = \sqrt{x}$, on a $f'(x) = \frac{1}{2\sqrt{x}}$ pour $x > 0$.

**Étape 2 — Résoudre l'équation $f'(x) = \frac{1}{4}$.**
On cherche $x > 0$ tel que
$$\frac{1}{2\sqrt{x}} = \frac{1}{4}.$$
En inversant les deux membres (tous deux strictement positifs) : $2\sqrt{x} = 4$, puis $\sqrt{x} = 2$, et enfin $x = 4$.

**Étape 3 — Vérifier.**
Pour $x = 4$, $f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{4}$. La solution est bien $x = 4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire $f'(x)$.**
Pour $f(x) = \frac{1}{x}$ définie sur $\mathbb{R}^*$, on a $f'(x) = -\frac{1}{x^2}$.

**Étape 2 — Résoudre $f'(x) = -\frac{1}{4}$.**
L'équation $-\frac{1}{x^2} = -\frac{1}{4}$ équivaut à $\frac{1}{x^2} = \frac{1}{4}$, puis à $x^2 = 4$. Les solutions sont $x = 2$ et $x = -2$.

**Étape 3 — Vérifier.**
Pour $x = 2$ ou $x = -2$, $x^2 = 4$ donc $f'(x) = -\frac{1}{4}$. Les deux solutions sont non nulles et distinctes : il y en a exactement deux.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule pour $n \ge 1$.**
La formule $(x^n)' = n\,x^{n-1}$ est valable pour tout entier $n \ge 1$ et pour tout réel $x$. En particulier, pour $n = 1$, elle donne $(x)' = 1 \times x^0 = 1$, ce qui est correct.

**Étape 2 — Éliminer les autres propositions.**
A est faux : le cas $n = 1$ fonctionne. C et D sont faux : une fonction polynôme $x \mapsto x^n$ est dérivable sur $\mathbb{R}$, donc la formule ne se limite ni à $x > 0$ ni à $x \neq 0$. Seule B convient.

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 2$, $(x^2)' = 2x$ sur $\mathbb{R}$ ; pour $n = 3$, $(x^3)' = 3x^2$ sur $\mathbb{R}$. La formule vaut bien pour tout $n \ge 1$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout entier $n \ge 1$ ».`,
    r`**Étape 1 — Vérifier A, B et D.**
A : $x \mapsto x^3$ est un polynôme, donc dérivable sur $\mathbb{R}$ : A est vraie. B : $\frac{1}{x}$ est dérivable sur son ensemble de définition $\mathbb{R}^*$ : B est vraie. D : $\sqrt{x}$ est dérivable sur $]0\,;\,+\infty[$ : D est vraie.

**Étape 2 — Réfuter C.**
La fonction $\sqrt{x}$ n'est pas dérivable en $0$ : le taux d'accroissement $\frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$ quand $h$ tend vers $0^+$. Elle est seulement dérivable sur $]0\,;\,+\infty[$, pas sur l'intervalle fermé $[0\,;\,+\infty[$. C est fausse.

**Étape 3 — Conclure.**
Les fonctions dérivables sur l'intervalle indiqué sont celles des propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = x^3$ sur $\mathbb{R}$ », la proposition B : « $f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$ » et la proposition D : « $f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Exprimer $f'(x)$ et $f'(1)$.**
Pour $f(x) = x^n$, on a $f'(x) = n\,x^{n-1}$. Donc $f'(1) = n \times 1^{n-1} = n$.

**Étape 2 — Identifier $n$.**
L'énoncé donne $f'(1) = 7$, donc $n = 7$ et $f(x) = x^7$.

**Étape 3 — Calculer $f'(2)$.**
On a $f'(x) = 7x^6$, donc
$$f'(2) = 7 \times 2^6 = 7 \times 64 = 448.$$
On vérifie que $n = 7$ est bien un entier supérieur ou égal à $1$ : la formule $(x^n)' = n\,x^{n-1}$ s'applique donc sur $\mathbb{R}$. De plus $f'(1) = 7 \times 1^6 = 7$, ce qui confirme la valeur de $n$.

> **Conclusion.** On a $f'(2) = \boxed{448}$.`,
    r`**Étape 1 — Calculer $f(9)$ et $f'(9)$.**
Pour $f(x) = \sqrt{x}$, on a $f(9) = 3$ et $f'(x) = \frac{1}{2\sqrt{x}}$, donc $f'(9) = \frac{1}{2 \times 3} = \frac{1}{6}$.

**Étape 2 — Écrire l'équation de la tangente.**
$$y = f'(9)(x-9) + f(9) = \frac{1}{6}(x-9) + 3 = \frac{x}{6} - \frac{9}{6} + 3 = \frac{x}{6} - \frac{3}{2} + \frac{6}{2} = \frac{x}{6} + \frac{3}{2}.$$

**Étape 3 — Vérifier.**
En $x = 9$, on obtient $\frac{9}{6} + \frac{3}{2} = \frac{3}{2} + \frac{3}{2} = 3 = f(9)$ : la tangente passe bien par le point de contact. En $x = 0$, elle coupe l'axe des ordonnées en $y = \frac{3}{2}$. Son coefficient directeur est $\frac{1}{6} = f'(9)$, ce qui est cohérent avec la concavité de la racine carrée : la courbe est sous sa tangente.

> **Conclusion.** L'équation de la tangente est $y = \boxed{x/6+3/2}$.`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
Pour $f(x) = x^n$, on a $f(1) = 1^n = 1$ et $f'(x) = n\,x^{n-1}$, donc $f'(1) = n$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point $A(1\,;\,1)$ a pour équation :
$$y = f'(1)(x-1) + f(1) = n(x-1) + 1 = nx - n + 1.$$

**Étape 3 — Éliminer les autres propositions.**
B, $y = nx$, passe par l'origine et non par $A(1\,;\,1)$ : c'est faux. C, $y = nx + 1$, donne $y = n+1$ en $x = 1$, différent de $1$ : c'est faux. D, $y = x^n$, n'est pas une droite en général (sauf $n = 1$) : ce n'est pas l'équation d'une tangente. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y = nx - n + 1$ ».`,
    r`**Étape 1 — Vérifier A et D.**
A : $(x^4)' = 4x^3$ pour tout réel $x$ : c'est la formule $(x^n)' = n\,x^{n-1}$ avec $n = 4$. A est vraie. D : $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour $x \neq 0$ : D est vraie.

**Étape 2 — Vérifier B.**
On a $(x^2)' = 2x$, donc le nombre dérivé en $0$ est $0$. La tangente à la parabole $y = x^2$ au point d'abscisse $0$ a pour équation $y = 0(x-0) + 0 = 0$ : elle est horizontale. B est vraie.

**Étape 3 — Réfuter C.**
La formule $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ exige $x > 0$ et non $x \ge 0$ : en $x = 0$, la racine carrée n'est pas dérivable et le dénominateur s'annule. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x^4)' = 4x^3$ pour tout réel $x$ », la proposition B : « $(x^2)' = 2x$, donc la tangente à la parabole d'équation $y = x^2$ au point d'abscisse $0$ est horizontale. » et la proposition D : « $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ pour tout $x \neq 0$ ».`,
    r`**Étape 1 — Calculer $f(4)$ et $f'(4)$.**
Pour $f(x) = \sqrt{x}$, on a $f(4) = 2$ et $f'(x) = \frac{1}{2\sqrt{x}}$, donc $f'(4) = \frac{1}{2 \times 2} = \frac{1}{4}$.

**Étape 2 — Écrire l'équation de la tangente.**
$$y = f'(4)(x-4) + f(4) = \frac{1}{4}(x-4) + 2 = \frac{x}{4} - 1 + 2 = \frac{x}{4} + 1.$$

**Étape 3 — Chercher l'intersection avec l'axe des abscisses.**
L'axe des abscisses a pour équation $y = 0$. On résout donc $\frac{x}{4} + 1 = 0$, ce qui donne $\frac{x}{4} = -1$, puis $x = -4$. Le point d'intersection est $(-4\,;\,0)$.

> **Conclusion.** On a $x_0 = \boxed{-4}$.`,
  ],
  "1re-derivation-p11-s2": [
    r`**Étape 1 — Identifier la règle à appliquer.**
On a $f(x) = 5x^3 = k\,u(x)$ avec $k = 5$ et $u(x) = x^3$. La règle de la constante multiplicative donne $(ku)' = k\,u'$. Or $u'(x) = 3x^2$.

**Étape 2 — Calculer $f'(x)$.**
$$f'(x) = 5 \times 3x^2 = 15x^2.$$

**Étape 3 — Éliminer les autres propositions.**
A, $5x^2$, oublie le facteur $3$ provenant de la dérivée de $x^3$. C, $15x^3$, n'a pas abaissé l'exposant de $1$. D, $3x^2$, oublie le facteur $k = 5$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $15x^2$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
La dérivée d'une somme s'obtient en dérivant chaque terme : $(u+v)' = u'+v'$. Ici, la dérivée de $x^2$ est $2x$, celle de $3x$ est $3$ et celle de la constante $-1$ est $0$.

**Étape 2 — Calculer $f'(x)$ puis $f'(2)$.**
$$f'(x) = 2x + 3.$$
En remplaçant $x$ par $2$ :
$$f'(2) = 2 \times 2 + 3 = 4 + 3 = 7.$$

**Étape 3 — Vérifier.**
Le réel $2$ est dans $\mathbb{R}$, domaine de dérivabilité du polynôme $f$. En $x = 2$, le taux d'accroissement a pour limite $7$, ce qui est cohérent avec la valeur trouvée.

> **Conclusion.** On a $f'(2) = \boxed{7}$.`,
    r`**Étape 1 — Identifier les deux facteurs.**
On a $f(x) = u(x)v(x)$ avec $u(x) = x+1$ et $v(x) = x+2$. Ainsi $u'(x) = 1$ et $v'(x) = 1$.

**Étape 2 — Appliquer la règle du produit $(uv)' = u'v + uv'$.**
$$f'(x) = 1 \times (x+2) + (x+1) \times 1 = x + 2 + x + 1 = 2x + 3.$$

**Étape 3 — Éliminer les autres propositions.**
A, $1$, ne correspond qu'au produit $u'v'$ et non à la somme demandée par la règle du produit. B, $2x+2$, oublie une partie de la somme. C, $x^2+3x+2$, est le développement de $f(x)$ lui-même, pas sa dérivée. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2x+3$ ».`,
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = (x+1)^3 = u(x)^3$ avec $u(x) = x+1$ et $n = 3$. La fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x) = 1$.

**Étape 2 — Appliquer $(u^n)' = n\,u'\,u^{n-1}$.**
$$f'(x) = 3 \times 1 \times (x+1)^2 = 3(x+1)^2.$$

**Étape 3 — Vérifier.**
En développant $f(x) = x^3 + 3x^2 + 3x + 1$, on obtient $f'(x) = 3x^2 + 6x + 3 = 3(x^2+2x+1) = 3(x+1)^2$ : le résultat est confirmé.

> **Conclusion.** La dérivée est $\boxed{3(x+1)^2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse $u > 0$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = 3x+13$. En $x = 1$, on a $u(1) = 16 > 0$, donc $f$ est dérivable en $1$ et la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ s'applique. Ici $u'(x) = 3$.

**Étape 2 — Calculer $f'(x)$ puis $f'(1)$.**
$$f'(x) = \frac{3}{2\sqrt{3x+13}}.$$
En $x = 1$, comme $\sqrt{16} = 4$ :
$$f'(1) = \frac{3}{2 \times 4} = \frac{3}{8} = 0,375.$$

**Étape 3 — Vérifier.**
Le réel $1$ vérifie $3x+13 > 0$ : la dérivée existe bien en $1$. La valeur positive est cohérente avec la croissance de la fonction racine carrée composée avec l'affine croissante $x \mapsto 3x+13$.

> **Conclusion.** On a $f'(1) = \boxed{0.375}$.`,
    r`**Étape 1 — Identifier les deux facteurs.**
On a $f(x) = u(x)v(x)$ avec $u(x) = 2x+1$ et $v(x) = x^2+3$. Donc $u'(x) = 2$ et $v'(x) = 2x$.

**Étape 2 — Appliquer $(uv)' = u'v + uv'$.**
$$f'(x) = 2(x^2+3) + (2x+1)(2x) = 2x^2 + 6 + 4x^2 + 2x = 6x^2 + 2x + 6.$$

**Étape 3 — Vérifier en développant.**
On a $f(x) = 2x^3 + x^2 + 6x + 3$, dont la dérivée est $6x^2 + 2x + 6$. Les deux méthodes donnent bien le même résultat.

> **Conclusion.** La dérivée est $\boxed{6x^2+2x+6}$.`,
    r`**Étape 1 — Identifier $u$ et $v$.**
On a $f(x) = \frac{u(x)}{v(x)}$ avec $u(x) = 3x+1$, $u'(x) = 3$, et $v(x) = x-2$, $v'(x) = 1$. Sur $\mathbb{R} \setminus \{2\}$, $v$ ne s'annule pas.

**Étape 2 — Appliquer $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$.**
$$f'(x) = \frac{3(x-2) - (3x+1) \times 1}{(x-2)^2} = \frac{3x - 6 - 3x - 1}{(x-2)^2} = -\frac{7}{(x-2)^2}.$$

**Étape 3 — Éliminer les autres propositions.**
B a un signe positif alors que le numérateur vaut $-7$ : c'est faux. C oublie d'élever le dénominateur au carré : c'est faux. D, $\frac{2}{(x-2)^2}$, correspondrait à une erreur dans le calcul du numérateur. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{7}{(x-2)^2}$ ».`,
    r`**Étape 1 — Calculer $f'(x)$ avec la règle du quotient.**
On a $u(x) = x^2+1$, $u'(x) = 2x$, et $v(x) = x+1$, $v'(x) = 1$. Pour $x \neq -1$ :
$$f'(x) = \frac{2x(x+1) - (x^2+1)}{(x+1)^2} = \frac{2x^2 + 2x - x^2 - 1}{(x+1)^2} = \frac{x^2 + 2x - 1}{(x+1)^2}.$$

**Étape 2 — Évaluer en $x = 1$.**
Le numérateur vaut $1^2 + 2 \times 1 - 1 = 2$ et le dénominateur vaut $(1+1)^2 = 4$. Donc
$$f'(1) = \frac{2}{4} = \frac{1}{2} = 0,5.$$

**Étape 3 — Vérifier.**
Le réel $1$ n'annule pas $x+1$, donc $f$ est dérivable en $1$. Le résultat positif est cohérent avec le fait que $f$ croît autour de $1$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $f'(1) = \boxed{0.5}$.`,
    r`**Étape 1 — Vérifier les trois premières règles.**
A est la règle du produit : $(uv)' = u'v + uv'$, vraie. B est la règle du quotient, valable lorsque $v$ ne s'annule pas : vraie. C traduit la linéarité pour une constante multiplicative : $(ku)' = k\,u'$, vraie.

**Étape 2 — Réfuter la dernière proposition.**
La dérivée d'une somme est $(u+v)' = u' + v'$ et non $u'v'$. Par exemple, avec $u(x) = x$ et $v(x) = x^2$, on a $(u+v)(x) = x+x^2$, de dérivée $1+2x$, alors que $u'v' = 1 \times 2x = 2x$. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(uv)' = u'v + uv'$ », la proposition B : « $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ » et la proposition C : « $(ku)' = k\,u'$ ».`,
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = (3x-2)^4 = u(x)^4$ avec $u(x) = 3x-2$, dérivable sur $\mathbb{R}$, et $u'(x) = 3$.

**Étape 2 — Appliquer $(u^n)' = n\,u'\,u^{n-1}$ avec $n = 4$.**
$$f'(x) = 4 \times 3 \times (3x-2)^3 = 12(3x-2)^3.$$

**Étape 3 — Vérifier.**
On peut aussi voir $f$ comme la composée $g(ax+b)$ avec $g(t) = t^4$, $a = 3$ et $b = -2$ : la dérivée vaut $3 \times 4(3x-2)^3 = 12(3x-2)^3$, ce qui confirme le calcul.

> **Conclusion.** La dérivée est $\boxed{12(3x-2)^3}$.`,
    r`**Étape 1 — Identifier $u$ et $v$.**
On a $f(x) = \frac{u(x)}{v(x)}$ avec $u(x) = x^2+1$, $u'(x) = 2x$, et $v(x) = x-1$, $v'(x) = 1$. Le dénominateur ne s'annule pas sur $\mathbb{R} \setminus \{1\}$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x) = \frac{2x(x-1) - (x^2+1) \times 1}{(x-1)^2} = \frac{2x^2 - 2x - x^2 - 1}{(x-1)^2} = \frac{x^2 - 2x - 1}{(x-1)^2}.$$

**Étape 3 — Vérifier.**
Le calcul est cohérent avec le domaine de dérivabilité $\mathbb{R} \setminus \{1\}$. En $x = 0$, la formule donne $f'(0) = \frac{-1}{1} = -1$, ce qui correspond à la décroissance de $f$ autour de $0$.

> **Conclusion.** La dérivée est $\boxed{(x^2-2x-1)/(x-1)^2}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = \sqrt{u(x)}$ avec $u(x) = x^2+9 > 0$ sur $\mathbb{R}$ et $u'(x) = 2x$. Donc, pour tout réel $x$ :
$$f'(x) = \frac{2x}{2\sqrt{x^2+9}} = \frac{x}{\sqrt{x^2+9}}.$$

**Étape 2 — Évaluer en $x = 4$.**
On a $4^2+9 = 16+9 = 25$, donc $\sqrt{25} = 5$, puis
$$f'(4) = \frac{4}{5} = 0,8.$$

**Étape 3 — Vérifier.**
Le réel $4$ appartient à $\mathbb{R}$, intervalle sur lequel $u > 0$ : $f$ est dérivable en $4$. La valeur positive est cohérente avec la croissance de $f$ sur $[0\,;\,+\infty[$.

> **Conclusion.** On a $f'(4) = \boxed{0.8}$.`,
    r`**Étape 1 — Identifier $u$ et $n$.**
On a $f(x) = (x^2+1)^3 = u(x)^3$ avec $u(x) = x^2+1$, dérivable sur $\mathbb{R}$, et $u'(x) = 2x$.

**Étape 2 — Appliquer $(u^n)' = n\,u'\,u^{n-1}$.**
$$f'(x) = 3 \times 2x \times (x^2+1)^2 = 6x(x^2+1)^2.$$

**Étape 3 — Éliminer les autres propositions.**
A, $3(x^2+1)^2$, oublie le facteur $u' = 2x$. B, $6x(x^2+1)^3$, laisse l'exposant $3$ au lieu de $2$. D, $2x(x^2+1)^2$, oublie le facteur $n = 3$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $6x(x^2+1)^2$ ».`,
    r`**Étape 1 — Identifier $u$ et $v$.**
On a $f(x) = \frac{u(x)}{v(x)}$ avec $u(x) = 2x+1$, $u'(x) = 2$, et $v(x) = x^2+1$, $v'(x) = 2x$. Le dénominateur ne s'annule jamais sur $\mathbb{R}$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x) = \frac{2(x^2+1) - (2x+1)(2x)}{(x^2+1)^2} = \frac{2x^2 + 2 - 4x^2 - 2x}{(x^2+1)^2} = \frac{-2x^2 - 2x + 2}{(x^2+1)^2}.$$

**Étape 3 — Vérifier.**
En $x = 0$, la formule donne $f'(0) = \frac{2}{1} = 2$. Or $f(0) = 1$ et, pour $h$ proche de $0$, $f(h) = \frac{2h+1}{h^2+1} \approx (2h+1)(1-h^2) \approx 1 + 2h$ : le nombre dérivé en $0$ est bien $2$.

> **Conclusion.** La dérivée est $\boxed{(-2x^2-2x+2)/(x^2+1)^2}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $u(x) = x+2$, $u'(x) = 1$, et $v(x) = x^2+1$, $v'(x) = 2x$. Donc
$$f'(x) = \frac{1 \times (x^2+1) - (x+2) \times 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2 - 4x}{(x^2+1)^2} = \frac{-x^2 - 4x + 1}{(x^2+1)^2}.$$

**Étape 2 — Évaluer en $x = 1$.**
Le numérateur vaut $-1 - 4 + 1 = -4$ et le dénominateur vaut $(1+1)^2 = 4$. Ainsi
$$f'(1) = \frac{-4}{4} = -1.$$

**Étape 3 — Vérifier.**
Le réel $1$ n'annule pas $x^2+1$, donc $f$ est dérivable en $1$. La valeur négative est cohérente avec la décroissance locale de $f$ autour de $1$.

> **Conclusion.** On a $f'(1) = \boxed{-1}$.`,
    r`**Étape 1 — Vérifier l'hypothèse et identifier la composée.**
On a $f(x) = \sqrt{x^2+4x+5}$. Posons $u(x) = x^2+4x+5$ et $v(t) = \sqrt{t}$. La forme canonique donne $u(x) = (x+2)^2 + 1 \ge 1 > 0$, donc $f = v \circ u$ est dérivable sur $\mathbb{R}$. De plus $u'(x) = 2x+4$ et $v'(t) = \frac{1}{2\sqrt{t}}$.

**Étape 2 — Appliquer $(v \circ u)' = u' \times (v' \circ u)$.**
$$f'(x) = (2x+4) \times \frac{1}{2\sqrt{x^2+4x+5}} = \frac{x+2}{\sqrt{x^2+4x+5}}.$$

**Étape 3 — Vérifier.**
On retrouve aussi la formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ : $\frac{2x+4}{2\sqrt{x^2+4x+5}} = \frac{x+2}{\sqrt{x^2+4x+5}}$. Le dénominateur ne s'annule jamais puisque $u \ge 1$.

> **Conclusion.** La dérivée est $\boxed{(x+2)/sqrt(x^2+4x+5)}$.`,
    r`**Étape 1 — Identifier les deux facteurs.**
On a $f(x) = u(x)v(x)$ avec $u(x) = x^2+1$, $u'(x) = 2x$, et $v(x) = \sqrt{x}$, $v'(x) = \frac{1}{2\sqrt{x}}$ pour $x > 0$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x) = 2x\sqrt{x} + (x^2+1) \times \frac{1}{2\sqrt{x}}.$$
En $x = 4$, on a $\sqrt{4} = 2$ et $x^2+1 = 17$, donc
$$f'(4) = 2 \times 4 \times 2 + \frac{17}{2 \times 2} = 16 + \frac{17}{4} = \frac{64}{4} + \frac{17}{4} = \frac{81}{4} = 20,25.$$

**Étape 3 — Vérifier.**
Le réel $4$ est strictement positif, donc $u$, $v$ et le produit $f$ sont dérivables en $4$. Les deux contributions $16$ et $4,25$ sont positives, ce qui est cohérent avec la croissance de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $f'(4) = \boxed{20.25}$.`,
    r`**Étape 1 — Énoncer la formule de la composée.**
Si $u$ est dérivable en $x$ et $v$ est dérivable en $u(x)$, alors $v \circ u$ est dérivable en $x$ et
$$(v \circ u)'(x) = u'(x) \times v'(u(x)).$$
On note $v' \circ u$ la fonction $x \mapsto v'(u(x))$.

**Étape 2 — Tester sur un exemple.**
Prenons $u(x) = x^2+1$ et $v(t) = \sqrt{t}$. Alors $(v \circ u)(x) = \sqrt{x^2+1}$, de dérivée $\frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$. Or $u'(x) \times (v' \circ u)(x) = 2x \times \frac{1}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$ : la formule est confirmée.

**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $u'$. C oublie d'évaluer $v'$ en $u(x)$. D inverse les rôles de $u$ et $v$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(v \circ u)' = u' \times (v' \circ u)$ ».`,
    r`**Étape 1 — Vérifier B, C et D.**
B est la règle du quotient pour $v \neq 0$ : vraie. C est la formule de dérivation d'une composée $(v \circ u)' = u' \times (v' \circ u)$ : vraie. D est la règle de la constante multiplicative $(ku)' = k\,u'$ : vraie.

**Étape 2 — Réfuter A.**
La dérivée d'un produit est $(uv)' = u'v + uv'$ et non $u'v'$. Avec $u(x) = x$ et $v(x) = x^2$, on a $(uv)(x) = x^3$, de dérivée $3x^2$, tandis que $u'v' = 1 \times 2x = 2x$. A est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ », la proposition C : « $(v \circ u)' = u' \times (v' \circ u)$ » et la proposition D : « $(ku)' = k\,u'$ ».`,
    r`**Étape 1 — Identifier $u$ et $v$.**
On a $f(x) = \frac{u(x)}{v(x)}$ avec $u(x) = x^3+1$, $u'(x) = 3x^2$, et $v(x) = x^2+1$, $v'(x) = 2x$. Le dénominateur ne s'annule pas sur $\mathbb{R}$.

**Étape 2 — Appliquer la règle du quotient.**
$$f'(x) = \frac{3x^2(x^2+1) - (x^3+1)(2x)}{(x^2+1)^2} = \frac{3x^4 + 3x^2 - 2x^4 - 2x}{(x^2+1)^2} = \frac{x^4 + 3x^2 - 2x}{(x^2+1)^2}.$$

**Étape 3 — Vérifier.**
En $x = 0$, la formule donne $f'(0) = 0$. Or $f(0) = 1$ et, pour $h$ proche de $0$, $f(h) \approx (1+h^3)(1-h^2) \approx 1 - h^2$ : le nombre dérivé en $0$ est bien nul, ce qui confirme le calcul.

> **Conclusion.** La dérivée est $\boxed{(x^4+3x^2-2x)/(x^2+1)^2}$.`,
  ],
  "1re-derivation-p11-s3": [
    r`**Étape 1 — Rappeler le lien entre signe de $f'$ et variations.**
Le formulaire indique que si $f' \ge 0$ sur un intervalle $I$, alors $f$ est croissante sur $I$.

**Étape 2 — Interpréter le taux de variation.**
Pour $a < b$ dans $I$, le théorème des accroissements finis garantit l'existence d'un $c$ tel que $f(b)-f(a) = f'(c)(b-a)$. Comme $f'(c) \ge 0$ et $b-a > 0$, on obtient $f(b) \ge f(a)$ : l'ordre est conservé.

**Étape 3 — Éliminer les autres propositions.**
B décrit le cas $f' \le 0$. C n'est vraie que si $f' = 0$ sur $I$. D concerne le signe de la fonction $f$ et non celui de sa dérivée. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $I$ ».`,
    r`**Étape 1 — Rappeler le lien entre signe de $f'$ et variations.**
Si $f' \le 0$ sur un intervalle $I$, alors $f$ est décroissante sur $I$ : l'ordre des images est renversé.

**Étape 2 — Vérifier avec des accroissements.**
Pour $a < b$ dans $I$, on a $f(b)-f(a) = f'(c)(b-a)$ pour un certain $c$ entre $a$ et $b$. Ici $f'(c) \le 0$ et $b-a > 0$, donc $f(b) \le f(a)$ : $f$ est bien décroissante.

**Étape 3 — Éliminer les autres propositions.**
A et B demanderaient $f' \ge 0$ ou $f' = 0$. D est sans rapport avec le signe constant de $f'$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est décroissante sur $I$ ».`,
    r`**Étape 1 — Utiliser la propriété réciproque du formulaire.**
Le formulaire précise : si $f$ est croissante et dérivable sur $I$, alors $f'(x) \ge 0$ pour tout $x$ de $I$.

**Étape 2 — Justifier la réponse.**
La dérivée $f'(x)$ est la limite du taux d'accroissement $\frac{f(x+h)-f(x)}{h}$. Si $f$ est croissante, le numérateur garde le signe de $h$, donc le quotient est positif ou nul pour $h$ assez petit. Sa limite est donc positive ou nulle.

**Étape 3 — Conclure.**
Le signe de $f'(x)$ sur $I$ est positif (au sens large : $f'(x) \ge 0$). La réponse attendue est « positif ».

> **Conclusion.** La réponse est « positif ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = x^2 - 4x + 1$. La dérivée d'une somme se calcule terme à terme : la dérivée de $x^2$ est $2x$, celle de $-4x$ est $-4$ et celle de la constante $1$ est $0$. Ainsi $f'(x) = 2x - 4$.

**Étape 2 — Résoudre $f'(x) = 0$.**
$$2x - 4 = 0 \iff 2x = 4 \iff x = 2.$$

**Étape 3 — Vérifier.**
En $x = 2$, on a bien $f'(2) = 2 \times 2 - 4 = 0$. Le réel $2$ appartient à $\mathbb{R}$, domaine de dérivabilité de $f$. La dérivée change d'ailleurs de signe en $2$ : $f' < 0$ avant et $f' > 0$ après, ce qui correspond à un minimum.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la propriété du formulaire : si $f' \ge 0$ sur $I$, alors $f$ est croissante sur $I$. A est vraie. B est la propriété analogue avec $f' \le 0$ : $f$ est décroissante sur $I$. B est vraie.

**Étape 2 — Vérifier C.**
Si $f'(x) = 0$ pour tout $x$ de l'intervalle $I$, alors $f$ est constante sur $I$. En effet, pour $a < b$ dans $I$, $f(b)-f(a) = f'(c)(b-a) = 0$, donc $f(a) = f(b)$. C est vraie.

**Étape 3 — Réfuter D.**
Si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$ : pour $a < b$, $f(b)-f(a) = f'(c)(b-a) > 0$, donc $f(a) < f(b)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) \ge 0$ sur $I$, alors $f$ est croissante sur $I$. », la proposition B : « Si $f'(x) \le 0$ sur $I$, alors $f$ est décroissante sur $I$. » et la proposition C : « Si $f'(x) = 0$ sur $I$, alors $f$ est constante sur $I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x) = x^3 - 3x^2 + 1$, donc $f'(x) = 3x^2 - 6x$.

**Étape 2 — Factoriser et résoudre.**
$$f'(x) = 3x^2 - 6x = 3x(x - 2).$$
Le produit $3x(x-2)$ s'annule si et seulement si $x = 0$ ou $x = 2$. Il y a donc deux valeurs distinctes.

**Étape 3 — Vérifier.**
En $x = 0$, $f'(0) = 0$ ; en $x = 2$, $f'(2) = 3 \times 2 \times 0 = 0$. Aucune autre valeur n'annule l'un des facteurs $x$ ou $x-2$. Le nombre de solutions est bien $2$.

> **Conclusion.** Le nombre cherché est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe de $f'(x) = (x-1)(x-3)$.**
Le produit de deux facteurs est positif lorsque les deux facteurs ont le même signe. Pour $x < 1$, les deux facteurs sont négatifs, donc $f'(x) > 0$. Pour $1 < x < 3$, le premier est positif et le second négatif, donc $f'(x) < 0$. Pour $x > 3$, les deux sont positifs, donc $f'(x) > 0$.

**Étape 2 — Traduire en variations.**
Comme $f' \ge 0$ sur $]-\infty\,;\,1]$ et sur $[3\,;\,+\infty[$, $f$ est croissante sur chacun de ces intervalles. Comme $f' \le 0$ sur $[1\,;\,3]$, $f$ est décroissante sur $[1\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
B inverse les variations. C et D supposent un signe constant de $f'$ sur $\mathbb{R}$, ce qui est faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est décroissante sur $]1\,;\,3[$ et croissante sur chacun des intervalles $]-\infty\,;\,1]$ et $[3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
On a $f(x) = x^3 - 3x^2 + 1$. La dérivée de $x^3$ est $3x^2$, celle de $-3x^2$ est $-6x$ et celle de la constante $1$ est $0$.

**Étape 2 — Écrire le résultat.**
$$f'(x) = 3x^2 - 6x.$$

**Étape 3 — Vérifier.**
On peut factoriser $f'(x) = 3x(x-2)$ : la dérivée s'annule en $0$ et en $2$, ce qui est cohérent avec les deux changements de variation du polynôme de degré $3$. La fonction $f$ est dérivable sur $\mathbb{R}$, sa dérivée est bien définie partout.

> **Conclusion.** La dérivée est $\boxed{3x^2-6x}$.`,
    r`**Étape 1 — Rappeler la condition nécessaire.**
Si $f$ admet un extremum local en un point intérieur $a$ où elle est dérivable, alors $f'(a) = 0$. Cette condition est nécessaire mais pas suffisante.

**Étape 2 — Donner un contre-exemple.**
La fonction $f(x) = x^3$ vérifie $f'(x) = 3x^2$, donc $f'(0) = 0$. Pourtant $f$ est strictement croissante sur $\mathbb{R}$ : elle n'admet ni maximum ni minimum local en $0$.

**Étape 3 — Conclure.**
L'affirmation est donc fausse : $f'(a) = 0$ ne garantit pas un extremum local en $a$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et D.**
A : si $f'(x) > 0$ sur l'intervalle $I$, alors pour $a < b$, $f(b)-f(a) = f'(c)(b-a) > 0$, donc $f$ est strictement croissante : A est vraie. D : si $f' = 0$ sur $I$, alors $f$ est constante sur $I$ : D est vraie.

**Étape 2 — Vérifier B.**
Si $f' \ge 0$ sur $I$ et si $f'$ ne s'annule qu'en un seul point $x_0$, alors sur tout intervalle $[a\,;\,b]$ non réduit à un point, $f'$ est positive ou nulle et non identiquement nulle. L'intégration (ou le théorème des accroissements finis sur un sous-intervalle évitant $x_0$) montre que $f$ est strictement croissante sur $I$. B est vraie.

**Étape 3 — Réfuter C.**
La fonction $f(x) = x^3$ est strictement croissante sur $\mathbb{R}$, mais $f'(0) = 0$. Une fonction strictement croissante n'a donc pas forcément une dérivée strictement positive partout. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$. », la proposition B : « Si $f'(x) \ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$. » et la proposition D : « Si $f'(x) = 0$ pour tout $x$ de $I$, alors $f$ est constante sur $I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$ et étudier son signe.**
On a $f(x) = x^3 - 3x^2 + 1$ et $f'(x) = 3x^2 - 6x = 3x(x-2)$. Le signe de ce produit est : positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,2[$, positif sur $]2\,;\,+\infty[$.

**Étape 2 — Identifier le maximum local.**
En $x = 0$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $0$. Sa valeur est
$$f(0) = 0^3 - 3 \times 0^2 + 1 = 1.$$
En $x = 2$, $f'$ passe de $-$ à $+$ : c'est un minimum local, de valeur $f(2) = 8 - 12 + 1 = -3$.

**Étape 3 — Vérifier.**
Le maximum local vaut $1$, obtenu en $x = 0$. Le minimum local vaut $-3$, obtenu en $x = 2$. Les variations sont donc cohérentes avec le signe de $f'$ : croissante, puis décroissante, puis croissante.

> **Conclusion.** La valeur du maximum local est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $f'(x)$ pour chaque fonction.**
Pour $f(x) = x^2$, $f'(x) = 2x$ et $f'(0) = 0$. Pour $f(x) = x^3$, $f'(x) = 3x^2$ et $f'(0) = 0$. Pour $f(x) = x^4$, $f'(x) = 4x^3$ et $f'(0) = 0$. Pour $f(x) = -x^2$, $f'(x) = -2x$ et $f'(0) = 0$. Les quatre fonctions vérifient donc $f'(0) = 0$.

**Étape 2 — Examiner le comportement en $0$.**
$x^2$, $x^4$ et $-x^2$ gardent un signe constant de part et d'autre de $0$ : $x^2 \ge 0$ et $x^4 \ge 0$ donnent un minimum local en $0$, tandis que $-x^2 \le 0$ donne un maximum local en $0$. En revanche, $x^3$ change de signe en $0$ : négatif pour $x < 0$, positif pour $x > 0$, sans extremum.

**Étape 3 — Éliminer les autres propositions.**
A, C et D correspondent à des extremums locaux en $0$. Seule B donne une fonction sans extremum en $0$ malgré $f'(0) = 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x) = x^3$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f'$ passe de $+$ à $-$ en $a$, alors $f$ est croissante avant $a$ et décroissante après $a$ : $f$ admet un maximum local en $a$. A est vraie. B : si $f'$ passe de $-$ à $+$ en $a$, alors $f$ est décroissante avant $a$ et croissante après $a$ : $f$ admet un minimum local en $a$. B est vraie.

**Étape 2 — Examiner C.**
Si $f'$ s'annule en $a$ sans changer de signe, alors $f$ continue de croître (ou de décroître) de part et d'autre de $a$ : il n'y a pas d'extremum. L'exemple $f(x) = x^3$ en $0$ confirme que C est fausse.

**Étape 3 — Vérifier D.**
Si $f'(a) = 0$ et si $f'$ change de signe en $a$, alors on est dans l'un des deux cas A ou B selon le sens du changement : $f$ admet bien un extremum local en $a$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'$ passe de $+$ à $-$ en $a$, alors $f$ admet un maximum local en $a$. », la proposition B : « Si $f'$ passe de $-$ à $+$ en $a$, alors $f$ admet un minimum local en $a$. » et la proposition D : « Si $f'(a) = 0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$. ».`,
    r`**Étape 1 — Calculer $f'(x)$ et factoriser.**
On a $f(x) = x^3 - 3x$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Le signe de $f'$ est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$, positif sur $]1\,;\,+\infty[$.

**Étape 2 — Identifier le maximum local.**
En $x = -1$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $-1$. Sa valeur est
$$f(-1) = (-1)^3 - 3 \times (-1) = -1 + 3 = 2.$$
En $x = 1$, $f'$ passe de $-$ à $+$ : c'est un minimum local, de valeur $f(1) = 1 - 3 = -2$.

**Étape 3 — Vérifier.**
Le maximum local vaut $2$ en $x = -1$ et le minimum local vaut $-2$ en $x = 1$. Ces valeurs sont cohérentes avec les variations déduites du signe de $f'$.

> **Conclusion.** La valeur du maximum local est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Le formulaire indique que si $f$ est croissante et dérivable sur un intervalle $I$, alors $f'(x) \ge 0$ pour tout $x$ de $I$. C'est l'une des implications du lien entre variations et signe de la dérivée.

**Étape 2 — Justifier.**
Pour $h > 0$ assez petit, $f(x+h) \ge f(x)$ puisque $f$ est croissante, donc $\frac{f(x+h)-f(x)}{h} \ge 0$. En faisant tendre $h$ vers $0$, on obtient $f'(x) \ge 0$.

**Étape 3 — Éliminer les autres propositions.**
A et C sont exclues : une fonction croissante peut avoir une dérivée positive ou nulle, mais pas strictement négative sur tout l'intervalle. B n'est vraie que si $f$ est constante. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(x) \ge 0$ ».`,
    r`**Étape 1 — Vérifier les bonnes formules.**
B est la règle du produit : $(uv)' = u'v + uv'$, vraie. D est la règle du quotient pour $v \neq 0$ : $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, vraie.

**Étape 2 — Réfuter les erreurs classiques.**
A est l'erreur qui consiste à dériver séparément les deux facteurs : avec $u(x) = x$ et $v(x) = x^2$, on a $(uv)(x) = x^3$ de dérivée $3x^2$, alors que $u'v' = 1 \times 2x = 2x \neq 3x^2$. A est fausse. De même, C est l'erreur qui consiste à dériver le numérateur et le dénominateur séparément : avec $u(x) = x^2$ et $v(x) = x$, $\frac{u}{v} = x$ de dérivée $1$, alors que $\frac{u'}{v'} = \frac{2x}{1} = 2x \neq 1$. C est fausse.

**Étape 3 — Conclure.**
Les égalités correctes sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(uv)' = u'v + uv'$ » et la proposition D : « $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ pour $v \neq 0$ ».`,
    r`**Étape 1 — Écrire l'équation de la tangente.**
La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation :
$$y = f'(a)(x-a) + f(a).$$
En développant : $y = f'(a)\,x + \big(f(a) - a\,f'(a)\big)$.

**Étape 2 — Identifier l'ordonnée à l'origine.**
L'ordonnée à l'origine est la valeur de $y$ lorsque $x = 0$. On remplace donc $x$ par $0$ dans l'équation :
$$y = f'(a)(0-a) + f(a) = f(a) - a\,f'(a).$$

**Étape 3 — Éliminer les autres propositions.**
A, $f(a)$, est l'ordonnée du point de contact, pas l'ordonnée à l'origine de la tangente (sauf si $a f'(a) = 0$). B, $f'(a)$, est le coefficient directeur de la tangente. D a le mauvais signe. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f(a) - a\,f'(a)$ ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(x) = x^2 - 3x + 2$, donc $f(2) = 4 - 6 + 2 = 0$ et $f'(x) = 2x - 3$, d'où $f'(2) = 4 - 3 = 1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $2$ a pour équation :
$$y = f'(2)(x-2) + f(2) = 1 \times (x-2) + 0 = x - 2.$$

**Étape 3 — Lire l'ordonnée à l'origine.**
En $x = 0$, on obtient $y = 0 - 2 = -2$. On retrouve la formule du formulaire : $f(2) - 2\,f'(2) = 0 - 2 \times 1 = -2$. L'ordonnée à l'origine est donc bien $-2$.

> **Conclusion.** L'ordonnée à l'origine est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $f'(x)$ et étudier son signe.**
Sur $\mathbb{R}^*$, $f(x) = \frac{1}{x}$ a pour dérivée $f'(x) = -\frac{1}{x^2}$. Comme $x^2 > 0$, on a $f'(x) < 0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$. Donc $f$ est décroissante sur chacun de ces deux intervalles.

**Étape 2 — Réfuter la conclusion sur la réunion.**
On ne peut pas conclure que $f$ est décroissante sur $\mathbb{R}^*$ tout entier. En effet, prenons $a = -1$ et $b = 1$ : on a $a < b$ mais $f(a) = -1 < 1 = f(b)$, ce qui contredit la décroissance. La fonction n'est pas définie en $0$, et sa courbe présente deux branches séparées.

**Étape 3 — Éliminer les autres propositions.**
A est fausse d'après le contre-exemple précédent. C est fausse car $f$ décroît sur chaque intervalle. D est fausse : la dérivée est $-\frac{1}{x^2}$ et non $\frac{1}{x^2}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais on ne peut pas en déduire qu'elle est décroissante sur $\mathbb{R}^*$ tout entier. ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $f(x) = \frac{1}{x}$ est définie et dérivable sur $\mathbb{R}^*$, de dérivée $-\frac{1}{x^2}$. Le couple proposé en A est correct.

**Étape 2 — Vérifier B et D.**
La fonction $f(x) = \sqrt{x}$ est définie sur $[0\,;\,+\infty[$ mais dérivable seulement sur $]0\,;\,+\infty[$ : en $0$, le taux d'accroissement $\frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$. B est incorrect. La fonction $f(x) = \frac{1}{x-3}$ n'est pas définie en $3$, donc elle n'est pas dérivable sur $\mathbb{R}$ mais sur $\mathbb{R} \setminus \{3\}$. D est incorrect.

**Étape 3 — Vérifier C.**
Pour $f(x) = \sqrt{x^2-1}$, la quantité sous la racine est positive si et seulement si $x^2 - 1 > 0$ pour la dérivabilité, soit $x < -1$ ou $x > 1$. Ainsi $f$ est dérivable sur $]-\infty\,;\,-1[ \cup ]1\,;\,+\infty[$ : C est correct.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$ » et la proposition C : « $f(x) = \sqrt{x^2-1}$ sur $]-\infty\,;\,-1[ \cup ]1\,;\,+\infty[$ ».`,
  ],
};
