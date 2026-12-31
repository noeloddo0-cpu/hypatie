import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-equations-differentielles (Équations différentielles). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-equations-differentielles-ay-s0": [
    { title: r`Fonction solution de l'équation $y'=3y$`, prompt: r`Parmi les quatre fonctions suivantes, laquelle est solution sur $\mathbb{R}$ de l'équation différentielle $y'=3y$ ?`, type: "qcm", options: [r`$\mathrm{e}^{3x}+1$`, r`$3\mathrm{e}^{x}$`, r`$5\mathrm{e}^{3x}$`, r`$\mathrm{e}^{x}+3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient $a$ pour $f(x)=7\mathrm{e}^{4x}$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=7\mathrm{e}^{4x}$ est solution d'une équation différentielle de la forme $y'=ay$, où $a$ est un réel. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4, tolerance: 0.0001 }, difficulty: 1 },
    { title: r`Ordre de l'équation $y''-5y'+6y=0$`, prompt: r`Quel est l'ordre de l'équation différentielle $y''-5y'+6y=0$ ?`, type: "short", answer: { type: "short", accepted: ["2", "deux", "ordre 2", "second ordre"] }, difficulty: 1 },
    { title: r`Dérivée de $f(x)=4\mathrm{e}^{-3x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=4\mathrm{e}^{-3x}$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-12*exp(-3*x)", variable: "x" }, difficulty: 1 },
    { title: r`Signification de « solution sur $I$ »`, prompt: r`Soit $a$ un réel fixé et $I$ un intervalle. Que signifie l'affirmation « la fonction $f$ est solution de l'équation différentielle $y'=ay$ sur $I$ » ?`, type: "qcm", options: [r`Pour tout réel $x$ de $I$, $f'(x)=a\,f(x)$.`, r`Pour tout réel $x$ de $I$, $f(x)=a\,x$.`, r`Il existe au moins un réel $x$ de $I$ tel que $f'(x)=a\,f(x)$.`, r`Pour tout réel $x$ de $I$, $f'(x)=a$, car la dérivée de $a\,y$ est $a$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Écart $f'(x)-2f(x)$ pour $f(x)=\mathrm{e}^{2x}+1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}+1$. Pour tout réel $x$, on pose $E(x)=f'(x)-2f(x)$. Quelle est la valeur de $E(x)$ ?`, type: "numeric", answer: { type: "numeric", value: -2, tolerance: 0.0001 }, difficulty: 2 },
    { title: r`Fonctions solutions de $y'=5y$`, prompt: r`Parmi les quatre fonctions suivantes, lesquelles sont solutions sur $\mathbb{R}$ de l'équation différentielle $y'=5y$ ?`, type: "multi", options: [r`$f(x)=3\mathrm{e}^{5x}$`, r`$f(x)=\mathrm{e}^{5x}+3$`, r`$f(x)=-\mathrm{e}^{5x}$`, r`$f(x)=\mathrm{e}^{5x}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Coefficient $a$ pour $f(x)=\mathrm{e}^{(k+1)x}$`, prompt: r`Soit $k$ un réel. On pose $f(x)=\mathrm{e}^{(k+1)x}$ pour tout réel $x$. Exprimer, en fonction de $k$, le réel $a$ tel que $f$ soit solution sur $\mathbb{R}$ de l'équation différentielle $y'=ay$.`, type: "expression", answer: { type: "expression", expected: "k+1", variable: "k" }, difficulty: 2 },
    { title: r`Reconnaître une équation linéaire du premier ordre`, prompt: r`Parmi les quatre équations suivantes, laquelle est une équation différentielle linéaire du premier ordre à coefficients constants ?`, type: "qcm", options: [r`$y'=3y^2$`, r`$y''+2y'=0$`, r`$y'=5y$`, r`$y'=\mathrm{e}^{x}y$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Coefficient $a$ sachant que $f'(0)=15$`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=5\mathrm{e}^{ax}$. On sait que $f'(0)=15$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3, tolerance: 0.0001 }, difficulty: 3 },
    { title: r`Existe-t-il un réel $a$ tel que $f$ soit solution ?`, prompt: r`Existe-t-il un réel $a$ tel que la fonction $f$ définie par $f(x)=\mathrm{e}^{2x}+\mathrm{e}^{3x}$ soit solution sur $\mathbb{R}$ de l'équation différentielle $y'=ay$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Reconnaître les équations différentielles`, prompt: r`Parmi les quatre équations suivantes, lesquelles sont des équations différentielles ?`, type: "multi", options: [r`$y'=2y$`, r`$y=3x+1$`, r`$y''+4y=0$`, r`$3y'-5y=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme, multiplication par un réel et fonction nulle`, prompt: r`Soit $a$ un réel non nul et $I$ un intervalle. Dans les propositions suivantes, « solution » signifie « solution de l'équation $y'=ay$ sur $I$ ». Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ et $g$ sont solutions, alors $f+g$ l'est aussi.`, r`Si $f$ est solution et $k$ un réel, alors $kf$ est solution.`, r`Si $f$ est solution, alors $f+1$ est solution.`, r`La fonction nulle est solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Signification de « résoudre $y'=ay$ sur $\mathbb{R}$ »`, prompt: r`Soit $a$ un réel fixé. Que signifie « résoudre l'équation différentielle $y'=ay$ sur $\mathbb{R}$ » ?`, type: "qcm", options: [r`Déterminer une fonction $f$ telle que $f'(x)=a\,f(x)$ pour tout réel $x$.`, r`Trouver la valeur du réel $a$ qui vérifie l'équation.`, r`Déterminer toutes les fonctions $f$, dérivables sur $\mathbb{R}$, telles que $f'(x)=a\,f(x)$ pour tout réel $x$.`, r`Résoudre l'équation algébrique $a\,x=0$, dont l'inconnue est le nombre $x$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Calculer $f'(x)-3f(x)$ pour $f(x)=(2x+1)\mathrm{e}^{3x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(2x+1)\mathrm{e}^{3x}$. Exprimer $f'(x)-3f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*exp(3*x)", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre $m>0$ pour $f(x)=\mathrm{e}^{(m^2-1)x}$`, prompt: r`Soit $m$ un réel strictement positif. On pose $f(x)=\mathrm{e}^{(m^2-1)x}$ pour tout réel $x$. Pour quelle valeur de $m$ la fonction $f$ est-elle solution sur $\mathbb{R}$ de l'équation différentielle $y'=3y$ ?`, type: "numeric", answer: { type: "numeric", value: 2, tolerance: 0.0001 }, difficulty: 4 },
    { title: r`Fonction solution d'aucune équation $y'=ay$`, prompt: r`Parmi les quatre fonctions suivantes, laquelle n'est solution d'aucune équation différentielle de la forme $y'=ay$, où $a$ est un réel ?`, type: "qcm", options: [r`$f(x)=5\mathrm{e}^{-x}$`, r`$f(x)=\mathrm{e}^{2x}+1$`, r`$f(x)=-\mathrm{e}^{x}$`, r`$f(x)=\mathrm{e}^{\pi x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Tangente en $0$ passant par $A(1\,;\,5)$`, prompt: r`Soit $a$ un réel non nul et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax}$. La tangente à la courbe de $f$ au point d'abscisse $0$ passe par le point $A(1\,;\,5)$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4, tolerance: 0.0001 }, difficulty: 5 },
    { title: r`Condition pour que $(ax+b)\mathrm{e}^{2x}$ soit solution`, prompt: r`Soit $a$ et $b$ deux réels. On pose $f(x)=(ax+b)\mathrm{e}^{2x}$ pour tout réel $x$. À quelle condition sur $a$ et $b$ la fonction $f$ est-elle solution sur $\mathbb{R}$ de l'équation différentielle $y'=2y$ ?`, type: "qcm", options: [r`$a=0$ et $b=0$`, r`$a=1$ et $b$ un réel quelconque`, r`$b=0$ et $a$ un réel quelconque`, r`$a=0$ et $b$ quelconque`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Calculer $f'(x)-f(x)$ pour $f(x)=(x^2+1)\mathrm{e}^{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+1)\mathrm{e}^{x}$. Exprimer $f'(x)-f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x*exp(x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ay-s1": [
    { title: r`Forme générale des solutions de l'équation y' = 4y`, prompt: r`Quelles sont toutes les solutions sur $\mathbb{R}$ de l'équation différentielle $y' = 4y$ ?`, type: "qcm", options: [r`Les fonctions $y(x) = C\mathrm{e}^{4x}$, où $C \in \mathbb{R}$.`, r`Les fonctions $y(x) = 4C\mathrm{e}^{x}$, où $C \in \mathbb{R}$.`, r`Les fonctions $y(x) = C\mathrm{e}^{x/4}$, où $C \in \mathbb{R}$.`, r`Les fonctions $y(x) = C\mathrm{e}^{4x} + k$, où $C \in \mathbb{R}$ et $k \in \mathbb{R}$ sont deux constantes.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de a pour la fonction exponentielle`, prompt: r`Pour quelle valeur du réel $a$ la fonction $f(x) = \mathrm{e}^{3x}$ est-elle solution sur $\mathbb{R}$ de l'équation $y' = ay$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 1 },
    { title: r`Valeur de f'(0) pour l'équation y' = -6y`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = -6y$ telle que $f(0) = 2$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -12, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Solution de y' = 3y vérifiant y(0) = 5`, prompt: r`Déterminer l'expression de l'unique solution $f$ de l'équation différentielle $y' = 3y$ telle que $f(0) = 5$.`, type: "expression", answer: { type: "expression", expected: "5*exp(3*x)", variable: "x" }, difficulty: 1 },
    { title: r`Équation y' = 0 avec condition initiale`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = 0$ pour tout réel $x$ et $f(2) = -5$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f(x) = -5x + 5$ pour tout $x \in \mathbb{R}$.`, r`$f(x) = -5\mathrm{e}^{2x}$ pour tout $x \in \mathbb{R}$.`, r`$f(x) = -5$ pour tout $x \in \mathbb{R}$.`, r`$f(x) = C$, où $C$ est une constante réelle quelconque, car la condition $f(2) = -5$ ne fixe pas $C$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés des solutions de l'équation y' = ay`, prompt: r`Soit $a$ un réel fixé. Quelles propriétés les solutions sur $\mathbb{R}$ de l'équation $y' = ay$ vérifient-elles ?`, type: "multi", options: [r`Pour tout réel $C$, la fonction $x \mapsto C\mathrm{e}^{ax}$ est solution.`, r`Si $y$ est solution, alors la fonction $x \mapsto y(x)\mathrm{e}^{-ax}$ est constante sur $\mathbb{R}$.`, r`Toute solution non nulle admet au moins un zéro sur $\mathbb{R}$.`, r`Lorsque $a = 0$, les solutions sont les fonctions constantes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Condition initiale en ln 2 pour y' = 2y`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = 2y$ telle que $f(\ln 2) = 3$. Quelle est la valeur de $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Solution de y' = -5y vérifiant y(ln 2) = 4`, prompt: r`Déterminer l'expression de l'unique solution $f$ de l'équation $y' = -5y$ telle que $f(\ln 2) = 4$.`, type: "expression", answer: { type: "expression", expected: "128*exp(-5*x)", variable: "x" }, difficulty: 2 },
    { title: r`Valeur exacte de f(ln 3) pour y' = 3y`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = 3y$ telle que $f(0) = 2$. Quelle est la valeur exacte de $f(\ln 3)$ ?`, type: "qcm", options: [r`$2\mathrm{e}^{3}$`, r`$54$`, r`$18$`, r`$27$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Évolution d'une population de bactéries`, prompt: r`Le nombre de bactéries d'une culture, en fonction du temps $t$ exprimé en heures, est modélisé par une fonction $N$ dérivable et strictement positive sur $[0\,;\,+\infty[$ vérifiant $N'(t) = 0{,}04\,N(t)$ et $N(0) = 500$. Quel est le nombre de bactéries à l'instant $t = 25\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 1000, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Solution nulle avec condition initiale nulle`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = 3y$ telle que $f(0) = 0$. Que vaut $f(1)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les solutions de y' = ay`, prompt: r`Soit $a$ un réel non nul. Quelles affirmations sont vraies au sujet des solutions sur $\mathbb{R}$ de l'équation $y' = ay$ ?`, type: "multi", options: [r`La fonction nulle est l'unique solution vérifiant $y(0) = 0$.`, r`Deux solutions qui prennent la même valeur en un réel $x_0$ sont égales sur $\mathbb{R}$.`, r`Si $f$ est solution, alors la fonction $x \mapsto f(x) + 1$ est aussi solution.`, r`Si $f$ et $g$ sont solutions, alors $f - g$ est solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Deux solutions de même paramètre a`, prompt: r`Soit $a$ un réel, $f$ et $g$ deux solutions sur $\mathbb{R}$ de l'équation $y' = ay$ telles que $f(0) = 1$, $g(0) = 2$ et $f(1) = \mathrm{e}^{-3}$. Quelle est la valeur de $g(-1)$ ?`, type: "qcm", options: [r`$2\mathrm{e}^{-3}$`, r`Impossible à déterminer : il faudrait connaître la valeur de $a$.`, r`$\mathrm{e}^{3}$`, r`$2\mathrm{e}^{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Solution déterminée par f(0) et f(ln 5)`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = a f(x)$ pour un réel $a$ constant, avec $f(0) = 3$ et $f(\ln 5) = 75$. Déterminer l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "3*exp(2*x)", variable: "x" }, difficulty: 4 },
    { title: r`Tangente à l'origine d'une solution de y' = -2y`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = -2y$ telle que $f(0) = 4$. La courbe de $f$ admet une tangente $T$ au point d'abscisse $0$. Quelle est l'abscisse du point où $T$ coupe l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 0.5, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Croissance et limite des solutions de y' = ay`, prompt: r`Soit $a$ un réel fixé. On s'intéresse au sens de variation et au comportement à l'infini des solutions sur $\mathbb{R}$ de l'équation $y' = ay$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a > 0$ et $C > 0$, la fonction $x \mapsto C\mathrm{e}^{ax}$ est strictement croissante sur $\mathbb{R}$.`, r`Si $a < 0$, toute solution non nulle tend vers $0$ quand $x$ tend vers $+\infty$.`, r`Si $a > 0$, toute solution non nulle tend vers $0$ quand $x$ tend vers $+\infty$.`, r`Pour $a = -2$, la fonction $x \mapsto \mathrm{e}^{4x}$ est solution.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Logarithme d'une solution de y' = -3y`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = -3y$ telle que $f(0) = 2$. On pose $g(x) = \ln(f(x))$ pour tout $x \in \mathbb{R}$. Quelle est la valeur de $g(2) - g(0)$ ?`, type: "qcm", options: [r`$-3$`, r`$-6$`, r`$6$`, r`$\ln 2 - 6$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Expression de g(x) = f(2x - 1)`, prompt: r`Soit $a$ un réel et $f$ la solution sur $\mathbb{R}$ de l'équation $y' = ay$ telle que $f(0) = 2$ et $f(1) = 2\mathrm{e}^{-3}$. On pose $g(x) = f(2x - 1)$ pour tout réel $x$. Déterminer l'expression de $g(x)$.`, type: "expression", answer: { type: "expression", expected: "2*exp(-6*x+3)", variable: "x" }, difficulty: 5 },
    { title: r`Masse d'une substance radioactive`, prompt: r`La masse $m(t)$, en grammes, d'une substance radioactive à l'instant $t$ (en années) vérifie sur $[0\,;\,+\infty[$ l'équation différentielle $m'(t) = -\lambda\,m(t)$, où $\lambda > 0$ est une constante, avec $m(0) = m_0 > 0$. On mesure $m(10) = 20$ et $m(20) = 5$. Quelle était la masse initiale $m_0$ ?`, type: "numeric", answer: { type: "numeric", value: 80, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Somme des termes f(k) d'une solution`, prompt: r`Soit $f$ la solution sur $\mathbb{R}$ de l'équation $y' = -2y$ telle que $f(0) = 3$. Pour tout entier naturel $n$, on pose $S_n = \sum_{k=0}^{n} f(k)$. Quelle est la valeur de $\lim_{n \to +\infty} S_n$ ?`, type: "qcm", options: [r`$\dfrac{3}{1-\mathrm{e}^{-2}}$`, r`$\dfrac{3}{1+\mathrm{e}^{-2}}$`, r`$\dfrac{3}{\mathrm{e}^{-2}-1}$`, r`$+\infty$, car les termes $f(n) = 3\mathrm{e}^{-2n}$ restent strictement positifs.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ay-s2": [
    { title: r`Solution de y' = 3y avec y(0) = 5`, prompt: r`Quelle est l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = 3y$ vérifiant la condition initiale $y(0) = 5$ ?`, type: "qcm", options: [r`$y(x) = 3\mathrm{e}^{5x}$`, r`$y(x) = 5\mathrm{e}^{3x}$`, r`$y(x) = 5\mathrm{e}^{3(x-5)}$`, r`$y(x) = 3x + 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de y'(1) pour y' = -4y avec y(1) = 3`, prompt: r`Soit $y$ l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = -4y$ vérifiant $y(1) = 3$. Quelle est la valeur de $y'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -12, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Nombre de solutions avec condition initiale`, prompt: r`Combien de solutions sur $\mathbb{R}$ l'équation différentielle $y' = 7y$ admet-elle si l'on impose la condition initiale $y(-2) = 5$ ? Donner le nombre en chiffres ou en toutes lettres.`, type: "short", answer: { type: "short", accepted: ["1", "une", "unique", "une seule"] }, difficulty: 1 },
    { title: r`Solution de y' = (1/2)y avec y(0) = 6`, prompt: r`Donner l'expression de l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = \frac{1}{2}y$ vérifiant la condition initiale $y(0) = 6$.`, type: "expression", answer: { type: "expression", expected: "6*exp(x/2)", variable: "x" }, difficulty: 1 },
    { title: r`Solution de y' = -2y avec y(1) = 4`, prompt: r`Quelle est l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = -2y$ vérifiant la condition initiale $y(1) = 4$ ?`, type: "qcm", options: [r`$y(x) = 4\mathrm{e}^{-2(x+1)}$`, r`$y(x) = 4\mathrm{e}^{-2x-1}$`, r`$y(x) = 4\mathrm{e}^{-2(x-1)}$`, r`$y(x) = \mathrm{e}^{-2(x-1)} + 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Déterminer a connaissant y(0) et y(2)`, prompt: r`Soit $a$ un réel. L'unique solution de l'équation $y' = ay$ vérifiant $y(0) = 3$ prend la valeur $3\mathrm{e}^{-6}$ en $x = 2$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -3, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Deux solutions distinctes en un même point`, prompt: r`Soit $a$ un réel. Deux solutions distinctes de l'équation différentielle $y' = ay$ peuvent-elles prendre la même valeur en un même réel $x_0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Solution de y' = 3y valant 1 en x = 2`, prompt: r`Donner l'expression de l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = 3y$ qui prend la valeur $1$ en $x = 2$.`, type: "expression", answer: { type: "expression", expected: "exp(3*(x-2))", variable: "x" }, difficulty: 2 },
    { title: r`Valeur de la constante C dans la démonstration`, prompt: r`Dans la démonstration du cours, une solution de $y' = ay$ s'écrit $y(x) = C\mathrm{e}^{ax}$, où $C$ est un réel. Si $y(x_0) = y_0$, quelle est la valeur de $C$ ?`, type: "qcm", options: [r`$C = y_0\mathrm{e}^{-ax_0}$`, r`$C = y_0\mathrm{e}^{ax_0}$`, r`$C = y_0\mathrm{e}^{-x_0}$`, r`$C = y_0\mathrm{e}^{-ax}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calculer y(ln 2) pour y' = -3y avec y(0) = 2`, prompt: r`Soit $y$ l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = -3y$ vérifiant $y(0) = 2$. Quelle est la valeur exacte de $y(\ln 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25, tolerance: 0.0001 }, difficulty: 3 },
    { title: r`Propriétés de la solution de y' = -2y avec f(1) = 4`, prompt: r`Soit $f$ l'unique solution sur $\mathbb{R}$ de $y' = -2y$ vérifiant $f(1) = 4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x) = 4\mathrm{e}^{-2(x-1)}$ pour tout réel $x$`, r`$f(0) = 4\mathrm{e}^{2}$`, r`$f'(1) = -8$`, r`$f(2) = 4\mathrm{e}^{-4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solution de y' = -5y avec y(-1) = 2`, prompt: r`Donner l'expression de l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = -5y$ vérifiant la condition initiale $y(-1) = 2$.`, type: "expression", answer: { type: "expression", expected: "2*exp(-5*(x+1))", variable: "x" }, difficulty: 3 },
    { title: r`Que déduire de f(1) = g(1) pour deux solutions ?`, prompt: r`Soit $a$ un réel non nul, et $f$ et $g$ deux solutions sur $\mathbb{R}$ de l'équation $y' = ay$. On sait que $f(1) = g(1)$. Que peut-on en déduire ?`, type: "qcm", options: [r`$f$ et $g$ se coupent uniquement au point d'abscisse $1$`, r`$f(x) - g(x) = \mathrm{e}^{a(x-1)}$ pour tout réel $x$`, r`On ne peut rien en déduire sans connaître la valeur de $a$`, r`$f(x) = g(x)$ pour tout réel $x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calculer y(0) sachant y(ln 2) = 4 pour y' = -2y`, prompt: r`Soit $y$ l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = -2y$ vérifiant $y(\ln 2) = 4$. Quelle est la valeur exacte de $y(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 16, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Vrai ou faux sur l'existence et l'unicité`, prompt: r`Soit $a$ un réel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto \mathrm{e}^{a(x-x_0)}$ est une solution de $y' = ay$ valant $y_0$ en $x_0$ pour tout $y_0$`, r`Pour tout $x_0$ réel, la fonction $x\mapsto \mathrm{e}^{a(x-x_0)}$ est l'unique solution de $y' = ay$ valant $1$ en $x_0$`, r`Deux solutions de $y' = ay$ qui prennent la même valeur en un point sont égales sur $\mathbb{R}$`, r`Deux courbes intégrales distinctes de $y' = ay$ ne se coupent jamais`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Solution de 2y' + y = 0 avec y(1/2) = 3`, prompt: r`Donner l'expression de l'unique solution sur $\mathbb{R}$ de l'équation différentielle $2y' + y = 0$ vérifiant la condition initiale $y\left(\frac{1}{2}\right) = 3$.`, type: "expression", answer: { type: "expression", expected: "3*exp(-(x-1/2)/2)", variable: "x" }, difficulty: 4 },
    { title: r`Calculer y(ln 3 + 1) pour y' = 2y avec y(1) = 1`, prompt: r`Soit $y$ l'unique solution sur $\mathbb{R}$ de l'équation différentielle $y' = 2y$ vérifiant $y(1) = 1$. Quelle est la valeur exacte de $y(1 + \ln 3)$ ?`, type: "numeric", answer: { type: "numeric", value: 9, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Rapport f(2)/g(2) pour deux solutions de y' = 2y`, prompt: r`Soient $f$ et $g$ deux solutions sur $\mathbb{R}$ de l'équation $y' = 2y$ telles que $f(0) = 1$ et $g(1) = 1$. Quelle est la valeur exacte du quotient $\dfrac{f(2)}{g(2)}$ ?`, type: "qcm", options: [r`$1$`, r`$\mathrm{e}^{2}$`, r`$\mathrm{e}^{4}$`, r`$\dfrac{\mathrm{e}^{4}}{\mathrm{e}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Datation au carbone 14 et équation différentielle`, prompt: r`À l'instant $t = 0$ (en années), un échantillon contient $8$ g de carbone 14. Sa masse $m(t)$ vérifie $m'(t) = -\lambda m(t)$ avec $\lambda = \dfrac{\ln 2}{5730}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$m(t) = 8\mathrm{e}^{-\lambda t}$ pour tout $t \ge 0$`, r`Au bout de $5730$ ans, il reste $2$ g`, r`$m'(0) = -8\lambda$`, r`Au bout de $11460$ ans, il reste $2$ g`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Égalité f(2) = g(2) pour deux solutions de y' = ay`, prompt: r`Soit $a$ un réel. On note $f$ l'unique solution de $y' = ay$ vérifiant $f(0) = 1$, et $g$ l'unique solution de $y' = ay$ vérifiant $g(1) = 1$. On suppose que $f(2) = g(2)$. Quelle est la valeur de $a$ ?`, type: "qcm", options: [r`$a = 0$`, r`$a = 1$`, r`$a = \ln 2$`, r`$a = 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ay-s3": [
    { title: r`Forme générale des solutions de y' = -5y`, prompt: r`Quelle est la forme générale des solutions de l'équation différentielle $y' = -5y$ ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{5x}$ avec $C\in\mathbb{R}$, car le coefficient est $a = 5$`, r`$y(x) = C\mathrm{e}^{-5x}$ avec $C\in\mathbb{R}$`, r`$y(x) = -5C\mathrm{e}^{x}$ avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{x} - 5$ avec $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de la constante C pour y' = 4y`, prompt: r`On considère l'équation différentielle $y' = 4y$. Ses solutions s'écrivent $y(x) = C\mathrm{e}^{4x}$ avec $C\in\mathbb{R}$. Pour la solution $f$ telle que $f(0) = 5$, quelle est la valeur de la constante $C$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Facteur multiplicatif en une unité pour a = ln 2`, prompt: r`On considère l'équation différentielle $y' = (\ln 2)y$. Par quel nombre la valeur de $y(x)$ est-elle multipliée lorsqu'on augmente $x$ d'une unité ?`, type: "short", answer: { type: "short", accepted: ["2", "facteur 2", "multiplie par 2", "fois 2"] }, difficulty: 1 },
    { title: r`Solution de y' = 0,5y avec f(0) = 4`, prompt: r`Déterminer la solution $f$ de l'équation différentielle $y' = 0{,}5y$ vérifiant $f(0) = 4$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "4*exp(0.5*x)", variable: "x" }, difficulty: 1 },
    { title: r`Taux de variation instantané relatif`, prompt: r`Soit $y$ une solution non nulle de l'équation différentielle $y' = ay$, où $a$ est un réel. Pour tout réel $x$, le coefficient $a$ est égal à :`, type: "qcm", options: [r`$\dfrac{y(x)}{y'(x)}$`, r`$y'(x) - y(x)$`, r`$\dfrac{y'(x)}{y(x)}$`, r`$y(x)\times y'(x)$, en multipliant la fonction par sa dérivée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre y' + 2y = 0 puis calculer f(1)`, prompt: r`On considère l'équation différentielle $y' + 2y = 0$ et la solution $f$ vérifiant $f(0) = 3$. Calculer $f(1)$, arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 0.41, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Constante C, signe et courbes intégrales`, prompt: r`Soit $a$ un réel non nul. À propos des solutions $y(x) = C\mathrm{e}^{ax}$ de l'équation $y' = ay$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Changer $C$ revient à multiplier la solution par une constante : les courbes intégrales se déduisent les unes des autres par affinité verticale.`, r`Si $C\neq 0$, la fonction $x\mapsto C\mathrm{e}^{ax}$ ne s'annule jamais et garde un signe constant sur $\mathbb{R}$.`, r`La constante $C$ doit être strictement positive pour que $C\mathrm{e}^{ax}$ soit définie.`, r`La solution correspondant à $C = 0$ est la fonction nulle.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Exprimer f(x+1) pour la solution de y' = 3y avec f(0) = 2`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = 3y$ telle que $f(0) = 2$. Exprimer $f(x+1)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*exp(3*(x+1))", variable: "x" }, difficulty: 2 },
    { title: r`Comportement des solutions de y' = -0,2y`, prompt: r`On considère l'équation différentielle $y' = -0{,}2y$ et sa solution $f$ telle que $f(0) = 50$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $\mathbb{R}$ et $\lim_{x\to+\infty} f(x) = 0$`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $\lim_{x\to+\infty} f(x) = +\infty$`, r`$f$ est strictement décroissante sur $\mathbb{R}$ et sa courbe coupe l'axe des abscisses au point d'abscisse $\dfrac{\ln 50}{0{,}2}$`, r`$f$ est constante sur $\mathbb{R}$, égale à $50$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Pourcentage d'augmentation en une unité pour y' = 0,08y`, prompt: r`Une grandeur positive $y$ vérifie l'équation différentielle $y' = 0{,}08y$. De quel pourcentage sa valeur augmente-t-elle lorsqu'on augmente $x$ d'une unité ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 8.33, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Solution de y' = 2y vérifiant f(1) = 3`, prompt: r`Déterminer la solution $f$ de l'équation différentielle $y' = 2y$ vérifiant $f(1) = 3$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "3*exp(2*x-2)", variable: "x" }, difficulty: 3 },
    { title: r`Plus petit entier n tel que f(n) dépasse 100`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = (\ln 2)y$ telle que $f(0) = 3$. Quelle est la plus petite valeur de l'entier naturel $n$ telle que $f(n) \ge 100$ ?`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 3 },
    { title: r`Solution de y' = -2y vérifiant f(2) = 4`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = -2y$ telle que $f(2) = 4$. Quelle est l'expression de $f(x)$ ?`, type: "qcm", options: [r`$f(x) = 4\mathrm{e}^{-2x}$, en prenant $C = f(2) = 4$`, r`$f(x) = 4\mathrm{e}^{-2(x+2)}$`, r`$f(x) = 4\mathrm{e}^{2(x-2)}$`, r`$f(x) = 4\mathrm{e}^{-2(x-2)}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Facteur multiplicatif e^a tel que f(2) = 9 f(0)`, prompt: r`Soit $a$ un réel et $f$ la solution de l'équation différentielle $y' = ay$ telle que $f(0) = 5$. On sait que $f(2) = 45$. Quelle est la valeur du facteur multiplicatif $\mathrm{e}^{a}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés du taux relatif et du signe des solutions`, prompt: r`Soit $y$ une solution non nulle de l'équation $y' = ay$, où $a$ est un réel non nul. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, le quotient $\dfrac{y'(x)}{y(x)}$ est constant et vaut $a$.`, r`Si $a > 0$, alors pour tout réel $x$, $y(x+1) = \mathrm{e}^{a}\,y(x)$.`, r`Si $a < 0$ et $C < 0$, alors $y$ est strictement croissante sur $\mathbb{R}$ et $\lim_{x\to+\infty} y(x) = 0$.`, r`Si $C = -3$ et $a = 2$, la courbe de $y(x) = C\mathrm{e}^{ax}$ change de signe en $x = 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Carré de la solution de y' = -2y avec f(0) = 3`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = -2y$ telle que $f(0) = 3$. Exprimer $f(x)^{2}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "9*exp(-4*x)", variable: "x" }, difficulty: 4 },
    { title: r`Combinaisons de solutions et équation y' + 3y = 0`, prompt: r`Soit $a$ un réel non nul. À propos des solutions de l'équation différentielle $y' = ay$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour deux solutions non nulles $f$ et $g$, il existe une constante $k$ telle que $g(x) = k\,f(x)$ pour tout réel $x$.`, r`Si $y$ est solution, alors la fonction $x\mapsto y(x) + 1$ est aussi solution.`, r`L'équation $y' + 3y = 0$ a pour solutions les fonctions $x\mapsto C\mathrm{e}^{-3x}$, avec $C\in\mathbb{R}$.`, r`La fonction $x\mapsto \mathrm{e}^{ax} + 2$ est solution de $y' = ay$ pour tout réel $a$ non nul.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Temps de doublement d'une solution de y' = ay`, prompt: r`Soit $a > 0$ et $y$ une solution non nulle de l'équation différentielle $y' = ay$. On note $T$ le temps, en unités de $x$, tel que $y(x+T) = 2\,y(x)$ pour tout réel $x$. Quelle expression donne $T$ ?`, type: "qcm", options: [r`$T = \dfrac{a}{\ln 2}$`, r`$T = \dfrac{2}{a}$`, r`$T = \dfrac{\ln 2}{a}$`, r`$T = \dfrac{\ln 2}{2a}$, car il faut deux unités pour que la valeur double`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Masse initiale d'une substance radioactive`, prompt: r`La masse $M(t)$, en milligrammes, d'une substance radioactive vérifie l'équation différentielle $M'(t) = a\,M(t)$, où $a$ est un réel strictement négatif et $t$ est le temps en jours. On mesure $M(5) = 450$ et $M(15) = 50$. Quelle est la masse initiale $M(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1350 }, difficulty: 6 },
    { title: r`Suite u_n = ln(f(n)) pour la solution de y' = 2y`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = 2y$ telle que $f(0) = 1$. Pour tout entier naturel $n$, on pose $u_n = \ln\left(f(n)\right)$. Quelle est la nature de la suite $(u_n)$ ?`, type: "qcm", options: [r`$(u_n)$ est arithmétique de raison $2$`, r`$(u_n)$ est géométrique de raison $2$`, r`$(u_n)$ est arithmétique de raison $\mathrm{e}^{2}$`, r`$(u_n)$ est géométrique de raison $\mathrm{e}^{2}$, car $f(n+1) = \mathrm{e}^{2}f(n)$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ayb-s0": [
    { title: r`Solution constante de $y' = 4y - 12$`, prompt: r`Soit l'équation différentielle $y' = 4y - 12$. Quelle est la solution particulière constante de cette équation ?`, type: "qcm", options: [r`$-3$, en calculant $\frac{b}{a}$`, r`$3$`, r`$\frac{1}{3}$, en inversant $a$ et $b$`, r`$12$, en oubliant de diviser par $a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution constante de $y' + 3y = 15$`, prompt: r`Déterminer la valeur de la solution particulière constante de l'équation différentielle $y' + 3y = 15$.`, type: "numeric", answer: { type: "numeric", value: 5, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Solution constante de $y' = -4y$`, prompt: r`L'équation différentielle $y' = -4y$ admet une solution particulière constante. Quelle est sa valeur ?`, type: "short", answer: { type: "short", accepted: ["0", "y=0"] }, difficulty: 1 },
    { title: r`Solution constante de $y' = 3y + b$ en fonction de $b$`, prompt: r`Soit $b$ un réel. L'équation différentielle $y' = 3y + b$ admet une solution particulière constante $y_p$. Exprimer $y_p(x)$ en fonction de $b$.`, type: "expression", answer: { type: "expression", expected: "-b/3", variable: "b" }, difficulty: 1 },
    { title: r`Équation admettant l'équilibre $2$`, prompt: r`Parmi les équations différentielles suivantes, laquelle admet pour solution constante la fonction $y(x) = 2$ ?`, type: "qcm", options: [r`$y' = 3y + 6$`, r`$y' = -3y - 6$`, r`$y' = 2y - 3$`, r`$y' = 3y - 6$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution constante de $2y' - 6y + 9 = 0$`, prompt: r`On considère l'équation différentielle $2y' - 6y + 9 = 0$. Quelle est la valeur de sa solution particulière constante ?`, type: "numeric", answer: { type: "numeric", value: 1.5, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Propriétés de la solution constante de $y' = ay + b$`, prompt: r`Soit $a$ et $b$ deux réels avec $a \neq 0$, et l'équation différentielle $y' = ay + b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation admet toujours une unique solution constante $y_p(x) = -\frac{b}{a}$.`, r`La valeur $-\frac{b}{a}$ est l'équilibre : si $y$ prend cette valeur, il y reste.`, r`Cette solution constante est la seule solution de l'équation différentielle.`, r`Une solution particulière est une solution explicite de l'équation complète, et il n'y a pas unicité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Cas $a = 0$ : solution de $y' = -2$ avec $y(0) = 5$`, prompt: r`On considère l'équation différentielle $y' = -2$. Exprimer la solution $y$ de cette équation qui vérifie la condition $y(0) = 5$.`, type: "expression", answer: { type: "expression", expected: "-2*x+5", variable: "x" }, difficulty: 2 },
    { title: r`Équation sans solution constante`, prompt: r`Parmi les équations différentielles suivantes, laquelle n'admet aucune solution constante ?`, type: "qcm", options: [r`$y' = 7$`, r`$y' = 2y$`, r`$y' = -y + 4$`, r`$y' = 3y - 3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Solution constante de $y' + 4y = 2y - 9$`, prompt: r`Déterminer la valeur de la solution particulière constante de l'équation différentielle $y' + 4y = 2y - 9$.`, type: "numeric", answer: { type: "numeric", value: -4.5, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Paramètre $m$ pour l'équilibre $y = -3$`, prompt: r`On considère l'équation différentielle $y' = 2y + m$, où $m$ est un réel. Pour quelle valeur de $m$ la fonction constante $y(x) = -3$ est-elle solution ?`, type: "qcm", options: [r`$m = -6$`, r`$m = 3$`, r`$m = 6$`, r`$m = 0$, car la fonction $y(x) = -3$ est constante`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Équilibre et condition initiale $y(0) = 4$`, prompt: r`L'équation différentielle $y' = -3y + 12$ admet une solution $y$ vérifiant $y(0) = 4$. Que vaut $y(10)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Autre solution de $y' = 4y - 8$`, prompt: r`L'équation différentielle $y' = 4y - 8$ admet la solution constante $y_0(x) = 2$. Parmi les fonctions suivantes, laquelle est aussi une solution de cette équation ?`, type: "qcm", options: [r`$y(x) = 2 + e^{2x}$`, r`$y(x) = 4 + e^{4x}$`, r`$y(x) = 2 + 4x$`, r`$y(x) = 2 + e^{4x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Déterminer $a$ connaissant l'équilibre et $a + b$`, prompt: r`Soit $a$ et $b$ deux réels avec $a \neq 0$. L'équation différentielle $y' = ay + b$ admet pour solution constante la fonction $y(x) = 5$, et l'on sait que $a + b = 12$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -3, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Cas $a = 0$ : fonction affine par deux valeurs`, prompt: r`Soit $b$ un réel. Les solutions de l'équation différentielle $y' = b$ sur $\mathbb{R}$ sont les fonctions affines $y(x) = bx + C$, où $C \in \mathbb{R}$. On cherche la solution $y$ telle que $y(1) = 3$ et $y(3) = 11$. Exprimer $y(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x-1", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre $m$ dans $y' = my + 2m$`, prompt: r`Soit $m$ un réel. On considère l'équation différentielle $(E_m) : y' = my + 2m$. Pour quelles valeurs de $m$ la fonction constante $y(x) = -2$ est-elle solution de $(E_m)$ ?`, type: "qcm", options: [r`$m = 2$ uniquement, car il faut que $2m = -4$`, r`$m = 0$ uniquement, car l'équation devient alors $y' = 0$`, r`Pour tout réel $m$`, r`Pour aucun réel $m$, car $m$ doit être non nul`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Discussion selon les valeurs de $a$ et $b$`, prompt: r`Soit $a$ et $b$ deux réels. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a = 0$ et $b = 0$, l'équation $y' = b$ admet exactement une solution constante.`, r`Si $a = 0$ et $b \neq 0$, l'équation $y' = b$ n'admet aucune solution constante.`, r`Si $a \neq 0$, l'équation $y' = ay + b$ admet une unique solution constante, égale à $-\frac{b}{a}$.`, r`Si $a \neq 0$ et $b = 0$, l'équation $y' = ay$ admet pour solution constante $y_p(x) = a$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Retrouver $a + b$ avec une seconde solution`, prompt: r`Soit $a$ et $b$ deux réels avec $a \neq 0$. L'équation différentielle $y' = ay + b$ admet la solution constante $y_0(x) = 4$. On sait de plus que la fonction $y(x) = 4 + e^{2x}$ est aussi une solution de cette équation. Quelle est la valeur de $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: -6, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Famille $y' = (m-2)y + m^2 - 4$`, prompt: r`Soit $m$ un réel. On considère l'équation différentielle $(E_m) : y' = (m - 2)y + m^2 - 4$. Pour $m \neq 2$, exprimer en fonction de $m$ la solution particulière constante $y_p(x)$ de $(E_m)$.`, type: "expression", answer: { type: "expression", expected: "-m-2", variable: "m" }, difficulty: 6 },
    { title: r`Température d'équilibre d'un objet`, prompt: r`La température $\theta$ (en degrés Celsius) d'un objet à l'instant $t$ (en minutes) vérifie l'équation différentielle $\theta' = -0{,}1\,\theta + 2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La température d'équilibre de l'objet est $20$ °C.`, r`La fonction constante $\theta(t) = -20$ est solution.`, r`Si l'objet est à $20$ °C à un instant, il reste à $20$ °C ensuite.`, r`La fonction $\theta(t) = 20 + 3e^{-0{,}1t}$ est une solution de l'équation.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ayb-s1": [
    { title: r`Solution générale de l'équation $y' = 3y - 6$`, prompt: r`On considère l'équation différentielle $y' = 3y - 6$. Quelles sont toutes les solutions de cette équation sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{3x} - 6$, où $C \in \mathbb{R}$`, r`$y(x) = C\mathrm{e}^{3x} + 2$, où $C \in \mathbb{R}$`, r`$y(x) = C\mathrm{e}^{3x} - 2$, où $C \in \mathbb{R}$`, r`$y(x) = C\mathrm{e}^{-6x} + 2$, où $C$ est un réel quelconque`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution constante de $y' = -4y + 12$`, prompt: r`L'équation différentielle $y' = -4y + 12$ admet une unique solution constante. Quelle est la valeur de cette constante ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Limite en $+\infty$ des solutions de $y' = -5y + 10$`, prompt: r`Toutes les solutions de l'équation différentielle $y' = -5y + 10$ tendent vers un même réel lorsque $x$ tend vers $+\infty$. Quel est ce réel ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Solution de $y' = 2y - 4$ avec $y(0) = 5$`, prompt: r`Déterminer l'unique solution $f$ de l'équation différentielle $y' = 2y - 4$ telle que $f(0) = 5$, et donner l'expression de $f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*exp(2*x)+2", variable: "x" }, difficulty: 1 },
    { title: r`Solution vérifiant $y(0) = 1$ pour $y' = -2y + 8$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -2y + 8$ telle que $f(0) = 1$. Quelle est l'expression de $f(x)$ ?`, type: "qcm", options: [r`$f(x) = 4 - 3\mathrm{e}^{-2x}$`, r`$f(x) = 4 + 3\mathrm{e}^{-2x}$`, r`$f(x) = -3 + 4\mathrm{e}^{-2x}$`, r`$f(x) = 4 - 3\mathrm{e}^{2x}$, en oubliant le signe de $a$ dans l'exponentielle`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Constante $C$ pour $2y' - y = 6$ avec $y(0) = 2$`, prompt: r`On considère l'équation différentielle $2y' - y = 6$. Sa solution générale s'écrit $y(x) = C\mathrm{e}^{\frac{x}{2}} - 6$, où $C$ est un réel. Quelle valeur de $C$ obtient-on pour la solution qui vérifie $y(0) = 2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Affirmations sur les solutions de $y' = -3y + 6$`, prompt: r`On considère l'équation différentielle $y' = -3y + 6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction constante $y = 2$ est solution.`, r`La solution générale est $y(x) = C\mathrm{e}^{-3x} + 2$, où $C \in \mathbb{R}$.`, r`La solution qui vérifie $y(0) = 6$ est $y(x) = 2 - 4\mathrm{e}^{-3x}$.`, r`Toutes les solutions tendent vers $+\infty$ quand $x$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Solution de $y' = -y + 4$ avec $f(2) = 3$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -y + 4$ telle que $f(2) = 3$. Exprimer $f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4-exp(2-x)", variable: "x" }, difficulty: 2 },
    { title: r`Paramètre $k$ pour que $f_k(x) = \mathrm{e}^{2x} + k$ soit solution`, prompt: r`Pour tout réel $k$, on pose $f_k(x) = \mathrm{e}^{2x} + k$. Pour quelle valeur de $k$ la fonction $f_k$ est-elle solution de l'équation différentielle $y' = 2y - 6$ ?`, type: "qcm", options: [r`$k = 6$, car il faut que $f_k(0)$ soit nul`, r`$k = -6$`, r`$k = -3$`, r`$k = 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de $f(0)$ sachant que $f(\ln 2) = 7$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = 2y - 6$ telle que $f(\ln 2) = 7$. Quelle est la valeur de $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Limite des solutions quand $a > 0$`, prompt: r`On considère l'équation $y' = ay + b$ avec $a > 0$ et $b \in \mathbb{R}$. Toute solution tend-elle vers la solution constante $-\frac{b}{a}$ lorsque $x$ tend vers $+\infty$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Démarche de résolution de $y' = ay + b$`, prompt: r`Soit $a \neq 0$ et $b$ deux réels. On pose $y_p = -\frac{b}{a}$ et on considère l'équation $(E) : y' = ay + b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $y$ est solution de $(E)$ et $g = y - y_p$, alors $g' = ag$.`, r`Les fonctions $x \mapsto C\mathrm{e}^{ax}$, avec $C \in \mathbb{R}$, sont les solutions de $g' = ag$.`, r`La fonction $g = y + y_p$ vérifie $g' = ag$ pour toute solution $y$ de $(E)$.`, r`Réciproquement, pour tout réel $C$, la fonction $x \mapsto C\mathrm{e}^{ax} - \frac{b}{a}$ est solution de $(E)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Tangente parallèle à une droite pour $y' = 2y - 6$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = 2y - 6$ telle que $f(0) = 5$. La courbe de $f$ admet en un point d'abscisse $x_0$ une tangente parallèle à la droite d'équation $y = 2x$. Quelle est la valeur de $f(x_0)$ ?`, type: "qcm", options: [r`$2$`, r`$3 + \ln 2$`, r`$4$`, r`$6$, en remplaçant $x_0$ par $\ln 2$ dans l'expression de $f$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Solution de $y' = 2y + b$ passant par deux points`, prompt: r`Soit $b$ un réel et soit $f$ une solution de l'équation différentielle $y' = 2y + b$ telle que $f(0) = 1$ et $f(\ln 2) = 5$. Exprimer $f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(4/3)*exp(2*x)-1/3", variable: "x" }, difficulty: 4 },
    { title: r`Retrouver $b$ à partir de la solution $2\mathrm{e}^{3x} - 5$`, prompt: r`Soit $a \neq 0$ et $b$ deux réels. La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = 2\mathrm{e}^{3x} - 5$ est solution de l'équation différentielle $y' = ay + b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Propriétés de la solution de $y' = -2y + 4$ avec $f(0) = 3$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -2y + 4$ telle que $f(0) = 3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $f(x) > 2$.`, r`La fonction $f$ est strictement croissante sur $\mathbb{R}$.`, r`La droite d'équation $y = 2$ est asymptote à la courbe de $f$ en $+\infty$.`, r`$f(\ln 2) = \frac{5}{2}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Solution caractérisée par $f(0)$, $f'(0)$ et sa limite`, prompt: r`Soit $f$ une solution de l'équation différentielle $y' = ay + b$ (avec $a \neq 0$) telle que $f(0) = 2$, $f'(0) = 6$ et $\lim_{x \to +\infty} f(x) = 5$. Quelle est la valeur de $f(1)$ ?`, type: "qcm", options: [r`$5 - 3\mathrm{e}^{-2}$`, r`$5 + 3\mathrm{e}^{-2}$`, r`$5 - 2\mathrm{e}^{-3}$`, r`$2 - 3\mathrm{e}^{-2}$, en prenant $f(0) = 2$ pour la solution constante`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Refroidissement : instant où la température atteint $30$ °C`, prompt: r`Un corps est placé dans une pièce maintenue à $20$ °C. Sa température $T(t)$, en degrés Celsius, vérifie pour tout $t \ge 0$ l'équation différentielle $T'(t) = -0{,}5T(t) + 10$, où $t$ est exprimé en heures, avec $T(0) = 60$. Au bout de combien d'heures la température du corps atteint-elle $30$ °C ? Donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 2.77, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Solution de $y' = 2y - 2$ dont une tangente passe par l'origine`, prompt: r`On considère l'équation différentielle $(E) : y' = 2y - 2$. Soit $f$ une solution de $(E)$ dont la courbe représentative admet, au point d'abscisse $1$, une tangente qui passe par l'origine du repère. Exprimer $f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "exp(2*x-2)+1", variable: "x" }, difficulty: 6 },
    { title: r`Analyse complète d'une solution de $y' = -2y + 6$`, prompt: r`On considère l'équation différentielle $(E) : y' = -2y + 6$ et $f$ l'unique solution de $(E)$ telle que $f(0) = 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`La courbe de $f$ admet la droite d'équation $y = 3$ comme asymptote en $-\infty$.`, r`$f(\ln 2) = \frac{5}{2}$ et la courbe de $f$ coupe la droite d'équation $y = 2$ au point d'abscisse $\frac{\ln 2}{2}$.`, r`La fonction $f$ est strictement décroissante sur $\mathbb{R}$.`, r`Pour tout réel $x$, $f(x) \ge 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ayb-s2": [
    { title: r`Solutions de l'équation homogène $y'=3y$`, prompt: r`Quelles sont toutes les solutions de l'équation différentielle $y'=3y$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$y(x)=3C\mathrm{e}^{x}$, où $C\in\mathbb{R}$`, r`$y(x)=C\mathrm{e}^{-3x}$, où $C\in\mathbb{R}$`, r`$y(x)=C\mathrm{e}^{3x}$, où $C\in\mathbb{R}$`, r`$y(x)=C\mathrm{e}^{3x}+3$, où $C\in\mathbb{R}$ (la constante $3$ vient du coefficient $a=3$)`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Solution particulière constante de $y'=4y+3$`, prompt: r`L'équation différentielle $y'=4y+3$ admet une unique solution particulière constante $y(x)=k$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 1 },
    { title: r`Vérifier une solution de $y'=2y+\mathrm{e}^{2x}$`, prompt: r`La fonction $y(x)=\mathrm{e}^{2x}$ est-elle une solution sur $\mathbb{R}$ de l'équation différentielle $y'=2y+\mathrm{e}^{2x}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Solution particulière de la forme $k\mathrm{e}^{2x}$`, prompt: r`On considère l'équation différentielle $y'=-y+\mathrm{e}^{2x}$. Montrer que cette équation admet une solution particulière de la forme $y_p(x)=k\mathrm{e}^{2x}$ et donner l'expression de $y_p(x)$.`, type: "expression", answer: { type: "expression", expected: "exp(2*x)/3", variable: "x" }, difficulty: 1 },
    { title: r`Solution générale de $y'=-2y+4$`, prompt: r`Quelles sont toutes les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=-2y+4$ ?`, type: "qcm", options: [r`$y(x)=2+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$`, r`$y(x)=2+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$`, r`$y(x)=-2+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$`, r`$y(x)=4+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$ (la solution particulière constante serait $4$)`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Solution vérifiant une condition initiale`, prompt: r`Résoudre l'équation différentielle $y'=3y+6$ et déterminer l'expression de l'unique solution $y$ telle que $y(0)=1$.`, type: "expression", answer: { type: "expression", expected: "3*exp(3*x)-2", variable: "x" }, difficulty: 2 },
    { title: r`Propriétés de la superposition des seconds membres`, prompt: r`À propos de la superposition des seconds membres pour l'équation $y'=ay+f$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $y_{p,1}$ est solution de $y'=ay+f_1$ et $y_{p,2}$ est solution de $y'=ay+f_2$, alors $y_{p,1}+y_{p,2}$ est solution de $y'=ay+f_1+f_2$.`, r`Si $y_p$ est solution de $y'=ay+f$, alors $2y_p$ est solution de $y'=ay+2f$.`, r`Si $y_1$ et $y_2$ sont solutions de $y'=ay+f$, alors $y_1+y_2$ est solution de $y'=ay+2f$.`, r`Si $y_p$ est solution de $y'=ay+f$, alors $y_p+1$ est solution de $y'=ay+f+1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Évaluer une solution en $\ln 2$`, prompt: r`On considère l'équation différentielle $y'=4y-8$. Calculer $y(\ln 2)$, où $y$ est l'unique solution de cette équation telle que $y(0)=0$.`, type: "numeric", answer: { type: "numeric", value: -30 }, difficulty: 2 },
    { title: r`Solution générale avec deux seconds membres`, prompt: r`Quelles sont toutes les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=-y+\mathrm{e}^{2x}+2$ ?`, type: "qcm", options: [r`$y(x)=\frac{1}{3}\mathrm{e}^{2x}+2+C\mathrm{e}^{x}$, où $C\in\mathbb{R}$`, r`$y(x)=\frac{1}{3}\mathrm{e}^{2x}-2+C\mathrm{e}^{-x}$, où $C\in\mathbb{R}$`, r`$y(x)=\frac{1}{2}\mathrm{e}^{2x}+2+C\mathrm{e}^{-x}$, où $C\in\mathbb{R}$ (en prenant $y_p=\frac{1}{2}\mathrm{e}^{2x}$)`, r`$y(x)=\frac{1}{3}\mathrm{e}^{2x}+2+C\mathrm{e}^{-x}$, où $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Condition initiale et évaluation en $\ln 2$`, prompt: r`On considère l'équation différentielle $y'=2y+\mathrm{e}^{x}$. Soit $y$ l'unique solution telle que $y(0)=3$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Sens de variation de la solution avec condition initiale`, prompt: r`On considère l'équation différentielle $y'=-2y+6$. Soit $y$ l'unique solution telle que $y(0)=1$. La fonction $y$ est-elle croissante ou décroissante sur $\mathbb{R}$ ? Répondre par « croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 3 },
    { title: r`Vraies et fausses affirmations sur $y'=3y-6$`, prompt: r`On considère l'équation différentielle $y'=3y-6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction constante $y(x)=2$ est une solution particulière de $y'=3y-6$.`, r`La fonction $y(x)=\mathrm{e}^{x}$ est une solution de $y'=3y-6$.`, r`Les solutions de $y'=3y-6$ sont les fonctions $y(x)=2+C\mathrm{e}^{3x}$, où $C\in\mathbb{R}$.`, r`Les solutions de $y'=3y-6$ sont les fonctions $y(x)=-2+C\mathrm{e}^{3x}$, où $C\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Solution générale avec un second membre affine`, prompt: r`Quelles sont toutes les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=-2y+4x+1$ ?`, type: "qcm", options: [r`$y(x)=2x+\frac{1}{2}+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$`, r`$y(x)=2x-\frac{1}{2}+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$`, r`$y(x)=2x-\frac{1}{2}+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$`, r`$y(x)=4x+1+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$ (en identifiant $y_p=ax+b$ avec $a=4$ et $b=1$)`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Superposition, condition initiale et évaluation`, prompt: r`On considère l'équation différentielle $y'=3y+\mathrm{e}^{2x}+6$. Soit $y$ l'unique solution telle que $y(0)=5$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 4 },
    { title: r`Solution avec second membre affine et condition initiale`, prompt: r`Déterminer l'expression de l'unique solution $y$ de l'équation différentielle $y'=-y+2x+1$ telle que $y(0)=3$.`, type: "expression", answer: { type: "expression", expected: "2*x-1+4*exp(-x)", variable: "x" }, difficulty: 4 },
    { title: r`Décomposition d'un second membre et solution générale`, prompt: r`On considère l'équation complète $y'=-2y+\mathrm{e}^{x}+4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $y_{p,1}(x)=\frac{1}{3}\mathrm{e}^{x}$ est une solution particulière de $y'=-2y+\mathrm{e}^{x}$.`, r`La fonction $y_{p,2}(x)=-2$ est une solution particulière de $y'=-2y+4$.`, r`Par superposition, $y_p(x)=\frac{1}{3}\mathrm{e}^{x}+2$ est une solution particulière de $y'=-2y+\mathrm{e}^{x}+4$.`, r`Les solutions de $y'=-2y+\mathrm{e}^{x}+4$ sont les fonctions $y(x)=\frac{1}{3}\mathrm{e}^{x}+2+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Existence d'une solution particulière de forme $k\mathrm{e}^{x}$`, prompt: r`Soit $a\in\mathbb{R}$. Pour quelles valeurs de $a$ l'équation différentielle $y'=ay+\mathrm{e}^{x}$ admet-elle une solution particulière de la forme $y_p(x)=k\mathrm{e}^{x}$, avec $k\in\mathbb{R}$ ?`, type: "qcm", options: [r`Pour tout réel $a\ne1$`, r`Pour tout réel $a$`, r`Seulement pour $a=1$`, r`Pour tout réel $a\ne0$ (il suffit que $a$ soit non nul pour diviser par $a$)`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Superposition de deux seconds membres et annulation`, prompt: r`On considère l'équation différentielle $y'=2y+3\mathrm{e}^{x}-4$. Soit $y$ l'unique solution telle que $y(0)=0$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Solution générale de $y'=2y+\mathrm{e}^{2x}$`, prompt: r`Quelles sont toutes les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=2y+\mathrm{e}^{2x}$ ?`, type: "qcm", options: [r`$y(x)=x\mathrm{e}^{2x}+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$`, r`$y(x)=\mathrm{e}^{3x}+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$`, r`$y(x)=(x+C)\mathrm{e}^{2x}$, où $C\in\mathbb{R}$`, r`$y(x)=\frac{1}{2}\mathrm{e}^{2x}+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$ (obtenue avec $y_p(x)=\frac{1}{2}\mathrm{e}^{2x}$)`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Solution avec second membre $x\mathrm{e}^{x}$`, prompt: r`Déterminer l'expression de l'unique solution $y$ de l'équation différentielle $y'=2y+x\mathrm{e}^{x}$ telle que $y(0)=1$.`, type: "expression", answer: { type: "expression", expected: "2*exp(2*x)-(x+1)*exp(x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-ayb-s3": [
    { title: r`Solution générale avec une solution particulière donnée`, prompt: r`On considère l'équation différentielle (E) : $y' = 3y + \mathrm{e}^{3x}$. On admet que la fonction $y_p(x) = x\mathrm{e}^{3x}$ est une solution particulière de (E). Quelle est la solution générale de (E) ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{3x}$, $C\in\mathbb{R}$ (solutions de $y' = 3y$ uniquement)`, r`$y(x) = (x + C)\mathrm{e}^{3x}$, $C\in\mathbb{R}$`, r`$y(x) = x\mathrm{e}^{3x} + C$, $C\in\mathbb{R}$`, r`$y(x) = (x + C)\mathrm{e}^{-3x}$, $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution particulière constante de y' + 2y = 6`, prompt: r`L'équation différentielle $y' + 2y = 6$ admet une unique solution particulière constante. Quelle est sa valeur ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solution constante de l'équation y' = 5`, prompt: r`L'équation différentielle $y' = 5$ admet-elle une solution constante sur $\mathbb{R}$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Condition initiale en zéro pour y' = 2y - 4`, prompt: r`On considère l'équation différentielle (E) : $y' = 2y - 4$. La fonction constante $y_p(x) = 2$ est une solution particulière de (E). Déterminer l'unique solution $y$ de (E) vérifiant $y(0) = 5$.`, type: "expression", answer: { type: "expression", expected: "2+3*exp(2*x)", variable: "x" }, difficulty: 1 },
    { title: r`Constante C avec une condition en x = 1`, prompt: r`Soit (E) l'équation différentielle $y' = -y + 2$. Sa solution particulière constante est $y_p(x) = 2$ et ses solutions s'écrivent $y(x) = 2 + C\mathrm{e}^{-x}$ avec $C\in\mathbb{R}$. Quelle est la valeur de $C$ pour la solution qui vérifie $y(1) = 3$ ?`, type: "qcm", options: [r`$C = 1$`, r`$C = \mathrm{e}^{-1}$`, r`$C = \mathrm{e}$`, r`$C = 3\mathrm{e} - 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur en 2 d'une solution de y' = y + e^x`, prompt: r`On considère (E) : $y' = y + \mathrm{e}^{x}$. La fonction $y_p(x) = x\mathrm{e}^{x}$ est une solution particulière de (E). Soit $y$ l'unique solution de (E) telle que $y(0) = 1$. Calculer $y(2)$ et donner son arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 22.17, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Solution particulière affine et condition y(0) = 0`, prompt: r`On considère (E) : $y' = 2y - 4x$. 1. Montrer que la fonction $y_p(x) = 2x + 1$ est une solution particulière de (E). 2. En déduire l'unique solution $y$ de (E) telle que $y(0) = 0$.`, type: "expression", answer: { type: "expression", expected: "2*x+1-exp(2*x)", variable: "x" }, difficulty: 2 },
    { title: r`Superposition et différence de deux solutions`, prompt: r`Soit $f$ une fonction et (E) l'équation différentielle $y' = 3y + f$, dont $y_p$ est une solution particulière. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions de (E) sont les fonctions $y(x) = y_p(x) + C\mathrm{e}^{3x}$ avec $C\in\mathbb{R}$.`, r`La différence de deux solutions de (E) est solution de $y' = 3y$.`, r`Toute solution de (E) s'écrit $y(x) = y_p(x) + C\mathrm{e}^{-3x}$ avec $C\in\mathbb{R}$.`, r`Si $y_p(0) = 1$, la solution de (E) telle que $y(0) = 2$ est $y(x) = y_p(x) + \mathrm{e}^{3x}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Reconnaître une solution particulière de y' = -2y + e^{-2x}`, prompt: r`L'équation différentielle (E) : $y' = -2y + \mathrm{e}^{-2x}$ admet une solution particulière de la forme $x\mathrm{e}^{-2x}$. Parmi les fonctions suivantes, laquelle est une solution particulière de (E) ?`, type: "qcm", options: [r`$y_p(x) = \mathrm{e}^{-2x}$`, r`$y_p(x) = x\mathrm{e}^{2x}$`, r`$y_p(x) = -\dfrac{1}{2}x\mathrm{e}^{-2x}$`, r`$y_p(x) = x\mathrm{e}^{-2x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Solution avec condition y(0) = 2 et valeur en 2`, prompt: r`On considère (E) : $y' = -y + 2x - 1$. 1. Vérifier que $y_p(x) = 2x - 3$ est une solution particulière de (E). 2. Déterminer l'unique solution $y$ de (E) telle que $y(0) = 2$. 3. Calculer $y(2)$ et donner son arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 1.68, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Solutions constantes : quatre équations à tester`, prompt: r`À propos des solutions particulières constantes d'équations différentielles, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $y' = 5$ admet une solution constante.`, r`L'équation $y' + 3y = 6$ admet pour solution constante $y_p(x) = 2$.`, r`L'équation $y' = -2y + 3$ admet pour solution constante $y_p(x) = \dfrac{3}{2}$.`, r`L'équation $y' = 2y - 4$ admet pour solution constante $y_p(x) = -2$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Sens de variation d'une solution avec condition initiale`, prompt: r`Soit $y$ l'unique solution de l'équation différentielle $y' = -2y + 4$ telle que $y(0) = 5$. La fonction $y$ est-elle croissante ou décroissante sur $[0\,;\,+\infty[$ ?`, type: "short", answer: { type: "short", accepted: ["décroissante", "strictement décroissante"] }, difficulty: 3 },
    { title: r`Condition y(1) = 2e pour y' = y + e^x`, prompt: r`On considère l'équation différentielle (E) : $y' = y + \mathrm{e}^{x}$, dont $y_p(x) = x\mathrm{e}^{x}$ est une solution particulière. Quelle est l'expression de l'unique solution $y$ de (E) vérifiant $y(1) = 2\mathrm{e}$ ?`, type: "qcm", options: [r`$y(x) = 2\mathrm{e}^{x}$`, r`$y(x) = (x + \mathrm{e})\mathrm{e}^{x}$`, r`$y(x) = (x - 1)\mathrm{e}^{x}$`, r`$y(x) = (x + 1)\mathrm{e}^{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Condition y(-1) = 0 pour y' = -3y + e^{-3x}`, prompt: r`On considère l'équation différentielle (E) : $y' = -3y + \mathrm{e}^{-3x}$. 1. Montrer que $y_p(x) = x\mathrm{e}^{-3x}$ est une solution particulière de (E). 2. Déterminer l'unique solution $y$ de (E) vérifiant $y(-1) = 0$.`, type: "expression", answer: { type: "expression", expected: "(x+1)*exp(-3*x)", variable: "x" }, difficulty: 4 },
    { title: r`Superposition, croisement et comportement en +infini`, prompt: r`Soit $a$ un réel non nul, $f$ une fonction et (E) l'équation différentielle $y' = ay + f$, admettant une solution particulière $y_p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $y_1$ et $y_2$ sont deux solutions de (E), alors $y_1 - y_2$ est solution de $y' = ay$.`, r`Si $y_p$ est solution de (E) et $z$ solution de $y' = ay$, alors $y_p + z$ est solution de (E).`, r`Deux solutions distinctes de (E) peuvent prendre la même valeur en un réel $x_0$.`, r`Si $a > 0$, la différence de deux solutions distinctes de (E) tend vers $0$ quand $x$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Équation $y' = ay + \mathrm{e}^{ax}$ avec $a = \ln 2$`, prompt: r`On pose $a = \ln 2$ et on considère l'équation (E) : $y' = ay + \mathrm{e}^{ax}$. 1. Vérifier que $y_p(x) = x\mathrm{e}^{ax}$ est une solution particulière de (E). 2. Déterminer l'unique solution $y$ de (E) telle que $y(1) = 8$. 3. En déduire la valeur exacte de $y(2)$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Solution particulière en $x^2\mathrm{e}^{2x}$ pour $y' = 2y + x\mathrm{e}^{2x}$`, prompt: r`On considère (E) : $y' = 2y + x\mathrm{e}^{2x}$. 1. On cherche une solution particulière de la forme $y_p(x) = (\alpha x^2 + \beta x)\mathrm{e}^{2x}$. Déterminer les réels $\alpha$ et $\beta$. 2. En déduire l'unique solution $y$ de (E) telle que $y(0) = 1$.`, type: "expression", answer: { type: "expression", expected: "(1+x^2/2)*exp(2*x)", variable: "x" }, difficulty: 5 },
    { title: r`Condition y(1) = 0 avec le paramètre a non nul`, prompt: r`Soit $a$ un réel non nul. On considère l'équation (E) : $y' = ay + \mathrm{e}^{ax}$, dont $y_p(x) = x\mathrm{e}^{ax}$ est une solution particulière. Quelle est l'expression de l'unique solution $y$ de (E) vérifiant $y(1) = 0$ ?`, type: "qcm", options: [r`$y(x) = (x - 1)\mathrm{e}^{ax}$`, r`$y(x) = (x + 1)\mathrm{e}^{ax}$`, r`$y(x) = x\mathrm{e}^{ax} - \mathrm{e}^{a}$`, r`$y(x) = (x - 1)\mathrm{e}^{a(x-1)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Refroidissement : instant où la température atteint 20 degrés`, prompt: r`La température $\theta(t)$ (en degrés Celsius) d'un corps à l'instant $t$ (en minutes) vérifie $\theta'(t) = -0{,}2\,\theta(t) + 6$ et $\theta(0) = 10$. Déterminer l'instant $t$ (en minutes, arrondi au centième) où la température du corps atteint $20$ degrés.`, type: "numeric", answer: { type: "numeric", value: 3.47, tolerance: 0.005 }, difficulty: 6 },
    { title: r`Famille de solutions avec paramètre a et condition y(0) = k`, prompt: r`Soit $a$ un réel non nul et $k$ un réel. On note $y_k$ l'unique solution de l'équation (E) : $y' = ay + \mathrm{e}^{ax}$ telle que $y_k(0) = k$. Quelle affirmation est vraie pour tout $a \neq 0$ et tout $k$ réel ?`, type: "qcm", options: [r`$y_k(x) = (k - x)\mathrm{e}^{ax}$ pour tout $x\in\mathbb{R}$`, r`$y_k(x) = x\mathrm{e}^{ax} + k$ pour tout $x\in\mathbb{R}$`, r`$y_k$ s'annule exactement en $x = -k$`, r`$y_k$ s'annule exactement en $x = k$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p7-s1": [
    { title: r`Déterminer la constante $C$`, prompt: r`Soit $y(x)=C\mathrm{e}^{3x}$ la solution de $y'=3y$ telle que $y(0)=5$. Que vaut $C$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Solutions de l'équation $y'=ay$`, prompt: r`Pour $a\in\mathbb{R}$, quelles sont les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=ay$ ?`, type: "qcm", options: [r`$x\mapsto \mathrm{e}^{ax}+C$`, r`$x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$`, r`$x\mapsto C\mathrm{e}^{x}$`, r`$x\mapsto Cx\,\mathrm{e}^{ax}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Vrai ou faux : la fonction $x\mapsto 2\mathrm{e}^{3x}$ est solution de $y'=3y$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître les solutions de $y'=2y$`, prompt: r`Lesquelles des fonctions suivantes sont solutions de $y'=2y$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x\mapsto \mathrm{e}^{2x}$`, r`$x\mapsto 5\mathrm{e}^{2x}$`, r`$x\mapsto \mathrm{e}^{x^2}$`, r`$x\mapsto -3\mathrm{e}^{2x}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calculer $y'(0)$`, prompt: r`Soit $y$ la solution de $y'=4y$ telle que $y(0)=3$. Que vaut $y'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Solution avec condition initiale`, prompt: r`La solution de $y'=ay$ telle que $y(0)=y_0$ est :`, type: "qcm", options: [r`$y_0\mathrm{e}^{x}$`, r`$a\mathrm{e}^{y_0x}$`, r`$y_0\mathrm{e}^{ax}$`, r`$y_0+ax$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $y'(0)$ avec $a=2$`, prompt: r`Soit $y$ la solution de $y'=2y$ telle que $y(0)=3$. Que vaut $y'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Vérifier une solution décalée`, prompt: r`Vrai ou faux : la fonction $x\mapsto \mathrm{e}^{3x}+2$ est solution de $y'=3y$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Propriétés des solutions`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout réel $a$, les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$.`, r`La solution de $y'=ay$ telle que $y(0)=y_0$ est $x\mapsto y_0\mathrm{e}^{ax}$.`, r`La fonction nulle est solution de $y'=ay$ pour tout réel $a$.`, r`Si $y(0)=0$ pour $y'=ay$, il existe une autre solution que la fonction nulle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $y'(0)$ avec $a=-3$`, prompt: r`Soit $y$ la solution de $y'=-3y$ telle que $y(0)=4$. Que vaut $y'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Solution avec $y(0)=5$`, prompt: r`Parmi les fonctions suivantes, laquelle est l'unique solution de $y'=2y$ vérifiant $y(0)=5$ ?`, type: "qcm", options: [r`$y=5\mathrm{e}^{x}$`, r`$y=2\mathrm{e}^{5x}$`, r`$y=5\mathrm{e}^{2x}+1$`, r`$y=5\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérifier une solution avec $a=-1$`, prompt: r`Vrai ou faux : la fonction $x\mapsto \mathrm{e}^{-x}$ est solution de $y'=-y$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Propriétés de $y'=4y$`, prompt: r`Pour l'équation différentielle $y'=4y$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Les solutions sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{4x}$, $C\in\mathbb{R}$.`, r`La solution vérifiant $y(0)=3$ est $x\mapsto 3\mathrm{e}^{4x}$.`, r`La solution vérifiant $y(0)=1$ est $x\mapsto \mathrm{e}^{x}$.`, r`La fonction nulle est solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Identifier la constante $a$`, prompt: r`Quel réel $a$ faut-il choisir pour que la fonction $x\mapsto \mathrm{e}^{5x}$ soit solution de $y'=ay$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Calculer $y'(0)$ avec $a=-1$`, prompt: r`Soit $y$ la solution de $y'=-y$ telle que $y(0)=3$. Que vaut $y'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Rôle de la condition initiale`, prompt: r`Pour l'équation $y'=ay$ avec $a\ne 0$, pourquoi la valeur de $y(0)$ détermine-t-elle l'unique solution ?`, type: "qcm", options: [r`Parce que $y(0)=C$, ce qui fixe l'unique constante $C$ dans $y(x)=C\mathrm{e}^{ax}$.`, r`Parce que $a$ dépend de $y(0)$.`, r`Parce que $y(0)=aC$.`, r`Parce que toutes les solutions sont égales à $y_0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vérifier la constante $a$`, prompt: r`Vrai ou faux : la fonction $x\mapsto 3\mathrm{e}^{2x}$ est solution de $y'=6y$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse sur $y'=ay$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$.`, r`La solution de $y'=ay$ vérifiant $y(0)=y_0$ est $x\mapsto y_0\mathrm{e}^{ax}$.`, r`La fonction $x\mapsto \mathrm{e}^{-2x}$ est solution de $y'=2y$.`, r`La fonction $x\mapsto C\mathrm{e}^{-2x}$ est solution de $y'=-2y$ pour tout réel $C$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver le coefficient $a$`, prompt: r`Soit $y$ la solution de $y'=ay$ telle que $y(0)=2$. Si $y(1)=2\mathrm{e}^{3}$, que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Solution avec $y(0)=-1$`, prompt: r`Soit $y$ la solution de $y'=2y$ telle que $y(0)=-1$. Laquelle des expressions suivantes est $y(x)$ ?`, type: "qcm", options: [r`$y(x)=\mathrm{e}^{-x}$`, r`$y(x)=-\mathrm{e}^{2x}$`, r`$y(x)=\mathrm{e}^{2x}$`, r`$y(x)=-\mathrm{e}^{-2x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s4": [
    { title: r`Constante d'une solution de $y'=5y$`, prompt: r`Quelle est la valeur de la constante $C$ pour l'unique solution de $y'=5y$ telle que $y(0)=4$, écrite sous la forme $y(x)=C\mathrm{e}^{5x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Solutions de $y'=ay$`, prompt: r`Les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=ay$ sont les fonctions :`, type: "qcm", options: [r`$x\mapsto C\mathrm{e}^{-ax}$`, r`$x\mapsto C\mathrm{e}^{ax}$`, r`$x\mapsto C a\mathrm{e}^{x}$`, r`$x\mapsto C x\mathrm{e}^{ax}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solutions de $y'=2y$`, prompt: r`A-t-on pour solutions de $y'=2y$ les fonctions $x\mapsto C\mathrm{e}^{2x}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{3x}$ en $0$`, prompt: r`Quelle est la valeur de la dérivée de $x\mapsto\mathrm{e}^{3x}$ en $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solution de $y'=2y$ avec $y(0)=3$`, prompt: r`L'unique solution de $y'=2y$ telle que $y(0)=3$ est :`, type: "qcm", options: [r`$x\mapsto\mathrm{e}^{6x}$`, r`$x\mapsto2\mathrm{e}^{3x}$`, r`$x\mapsto3\mathrm{e}^{2x}$`, r`$x\mapsto3\mathrm{e}^{x/2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en $0$ d'une solution de $y'=-3y$`, prompt: r`Soit $y$ l'unique solution de $y'=-3y$ telle que $y(0)=2$. Quelle est la valeur de $y'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Reconnaître une solution de $y'=4y$`, prompt: r`Laquelle de ces fonctions est solution de l'équation différentielle $y'=4y$ ?`, type: "qcm", options: [r`$x\mapsto\mathrm{e}^{4x}$`, r`$x\mapsto\mathrm{e}^{-4x}$`, r`$x\mapsto4x$`, r`$x\mapsto x^4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vérifier $y'=-y$`, prompt: r`A-t-on $x\mapsto\mathrm{e}^{-x}$ pour solution de $y'=-y$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Théorème des solutions de $y'=ay$`, prompt: r`Cocher les affirmations vraies sur les équations différentielles $y'=ay$.`, type: "multi", options: [r`les solutions sur $\mathbb{R}$ de $y'=ay$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$`, r`pour $y'=ay$ et $y(0)=y_0$, l'unique solution est $x\mapsto y_0\mathrm{e}^{ax}$`, r`si $z(x)=y(x)\mathrm{e}^{-ax}$, alors $z'(x)=(y'(x)-ay(x))\mathrm{e}^{-ax}$`, r`les solutions sur $\mathbb{R}$ de $y'=ay$ sont les fonctions $x\mapsto a\mathrm{e}^{Cx}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solution de $y'=3y$ avec $y(0)=-1$`, prompt: r`L'unique solution de $y'=3y$ telle que $y(0)=-1$ est :`, type: "qcm", options: [r`$x\mapsto\mathrm{e}^{-3x}$`, r`$x\mapsto3\mathrm{e}^{-x}$`, r`$x\mapsto\mathrm{e}^{3x}$`, r`$x\mapsto-\mathrm{e}^{3x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur en $\ln2$ d'une solution de $y'=2y$`, prompt: r`Soit $y$ l'unique solution de $y'=2y$ telle que $y(0)=3$. Quelle est la valeur de $y(\ln2)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Équation vérifiée par $z=y\mathrm{e}^{-ax}$`, prompt: r`Si $y$ est solution de $y'=ay$ et $z(x)=y(x)\mathrm{e}^{-ax}$, alors :`, type: "qcm", options: [r`$z'=az$`, r`$z'=\mathrm{e}^{-ax}$`, r`$z'=0$`, r`$z'=y$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solution nulle de $y'=2y$`, prompt: r`A-t-on pour unique solution de $y'=2y$ telle que $y(0)=0$ la fonction nulle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Solutions particulières de $y'=ay$`, prompt: r`Cocher les affirmations vraies sur les solutions de $y'=ay$.`, type: "multi", options: [r`l'unique solution de $y'=3y$ telle que $y(0)=1$ est $x\mapsto\mathrm{e}^{3x}$`, r`l'unique solution de $y'=-y$ telle que $y(0)=2$ est $x\mapsto2\mathrm{e}^{-x}$`, r`la solution générale de $y'=ay$ est $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$`, r`l'unique solution de $y'=2y$ telle que $y(0)=3$ est $x\mapsto3\mathrm{e}^{x/2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur en $\ln3$ d'une solution de $y'=y$`, prompt: r`Soit $y$ l'unique solution de $y'=y$ telle que $y(0)=2$. Quelle est la valeur de $y(\ln3)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Valeur en $\ln2$ d'une solution de $y'=-2y$`, prompt: r`Soit $y$ l'unique solution de $y'=-2y$ telle que $y(0)=4$. Quelle est la valeur de $y(\ln2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Antécédent de $12$ par une solution de $y'=2y$`, prompt: r`Soit $y$ l'unique solution de $y'=2y$ telle que $y(0)=3$. Pour quelle valeur de $x$ a-t-on $y(x)=12$ ?`, type: "qcm", options: [r`$x=\ln2$`, r`$x=\ln4$`, r`$x=\ln12$`, r`$x=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Vérifier $y'=-y$ et $y(0)=1$`, prompt: r`A-t-on pour unique solution de $y'=-y$ telle que $y(0)=1$ la fonction $x\mapsto\mathrm{e}^{-x}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur $y'=ay$`, prompt: r`Cocher les affirmations vraies sur les équations différentielles $y'=ay$.`, type: "multi", options: [r`pour $y'=ay$, la fonction $z(x)=y(x)\mathrm{e}^{-ax}$ vérifie $z'=0$`, r`l'unique solution de $y'=2y$ telle que $y(0)=3$ est $x\mapsto3\mathrm{e}^{2x}$`, r`l'unique solution de $y'=-y$ telle que $y(0)=1$ est $x\mapsto\mathrm{e}^{-x}$`, r`l'unique solution de $y'=2y$ telle que $y(0)=3$ est $x\mapsto3\mathrm{e}^{x/2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Valeur en $1$ d'une solution de $y'=y$`, prompt: r`Soit $y$ l'unique solution de $y'=y$ telle que $y(0)=\mathrm{e}^{-1}$. Quelle est la valeur de $y(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-equations-differentielles-ay-s0": [
    r`**Étape 1 — Dériver chaque fonction et comparer à $3f(x)$.**
Pour A, $f(x)=\mathrm{e}^{3x}+1$ donne $f'(x)=3\mathrm{e}^{3x}$, tandis que $3f(x)=3\mathrm{e}^{3x}+3$ : A n'est pas solution. Pour B, $f(x)=3\mathrm{e}^{x}$ donne $f'(x)=3\mathrm{e}^{x}$ et $3f(x)=9\mathrm{e}^{x}$ : B n'est pas solution.

**Étape 2 — Vérifier C et écarter D.**
Pour C, $f(x)=5\mathrm{e}^{3x}$ donne $f'(x)=15\mathrm{e}^{3x}=3\times 5\mathrm{e}^{3x}=3f(x)$ : C est solution. Pour D, $f(x)=\mathrm{e}^{x}+3$ donne $f'(x)=\mathrm{e}^{x}$ alors que $3f(x)=3\mathrm{e}^{x}+9$ : D n'est pas solution.

**Étape 3 — Conclure.**
Seule la fonction $x\mapsto 5\mathrm{e}^{3x}$ vérifie $f'(x)=3f(x)$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $5\mathrm{e}^{3x}$ ».`,
    r`**Étape 1 — Dériver la fonction $f$.**
On a $f(x)=7\mathrm{e}^{4x}$. La dérivée de $\mathrm{e}^{4x}$ est $4\mathrm{e}^{4x}$, donc
$$f'(x)=7\times 4\mathrm{e}^{4x}=28\mathrm{e}^{4x}.$$

**Étape 2 — Identifier le coefficient $a$.**
On veut $f'(x)=a\,f(x)$ pour tout réel $x$, soit $28\mathrm{e}^{4x}=7a\,\mathrm{e}^{4x}$. Comme $\mathrm{e}^{4x}$ n'est jamais nul, $28=7a$, d'où $a=4$.

**Étape 3 — Vérifier.**
Avec $a=4$, $4f(x)=4\times 7\mathrm{e}^{4x}=28\mathrm{e}^{4x}=f'(x)$. La fonction $f$ est bien solution de $y'=4y$ sur $\mathbb{R}$.

> **Conclusion.** Le coefficient vaut $\boxed{4}$.`,
    r`**Étape 1 — Repérer les dérivées présentes.**
L'équation $y''-5y'+6y=0$ fait intervenir la fonction $y$, sa dérivée première $y'$ et sa dérivée seconde $y''$.

**Étape 2 — Appliquer la définition de l'ordre.**
L'ordre d'une équation différentielle est l'ordre de la dérivée la plus élevée qui apparaît. Ici, la dérivée la plus élevée est $y''$, d'ordre $2$ : l'équation est du second ordre. Les termes $-5y'$ et $6y$ ne modifient pas cet ordre.

**Étape 3 — Conclure.**
Cette équation n'est pas du premier ordre, contrairement à $y'=ay$ : son ordre est $2$.

> **Conclusion.** L'ordre de cette équation différentielle est « 2 » (ordre deux).`,
    r`**Étape 1 — Reconnaître la forme de $f$.**
La fonction $f$ est de la forme $f(x)=\mathrm{e}^{u(x)}$ avec $u(x)=-3x$, multipliée par $4$. La dérivée de $\mathrm{e}^{u}$ est $u'\mathrm{e}^{u}$.

**Étape 2 — Calculer la dérivée.**
Ici $u'(x)=-3$, donc
$$f'(x)=4\times(-3)\mathrm{e}^{-3x}=-12\mathrm{e}^{-3x}.$$

**Étape 3 — Lien avec une équation $y'=ay$.**
On constate que $f'(x)=-3f(x)$ : la fonction $f$ est solution de l'équation différentielle $y'=-3y$ sur $\mathbb{R}$, avec $a=-3$.

> **Conclusion.** On obtient $f'(x)=\boxed{-12\mathrm{e}^{-3x}}$, soit [code]-12*exp(-3*x)[/code].`,
    r`**Étape 1 — Traduire la définition du cours.**
Dire que $f$ est solution de $y'=ay$ sur $I$ signifie que $f$ est dérivable sur $I$ et que, pour tout réel $x$ de $I$, $f'(x)=a\,f(x)$. L'égalité doit être vraie pour tous les éléments de $I$.

**Étape 2 — Valider A et éliminer C.**
La proposition A traduit exactement cette définition. La proposition C est fausse : elle affirme seulement qu'il existe au moins un réel $x$ de $I$ vérifiant l'égalité, ce qui est trop faible.

**Étape 3 — Éliminer B et D.**
La proposition B confond l'équation différentielle $y'=ay$, dont l'inconnue est une fonction, avec l'équation algébrique $f(x)=ax$. La proposition D est fausse car la dérivée de $a\,f(x)$ est $a\,f'(x)$, et non $a$.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout réel $x$ de $I$, $f'(x)=a\,f(x)$. »`,
    r`**Étape 1 — Dériver $f$.**
On a $f(x)=\mathrm{e}^{2x}+1$. La dérivée de $\mathrm{e}^{2x}$ est $2\mathrm{e}^{2x}$ et celle de la constante $1$ est $0$, donc $f'(x)=2\mathrm{e}^{2x}$.

**Étape 2 — Calculer $E(x)=f'(x)-2f(x)$.**
On a $2f(x)=2\mathrm{e}^{2x}+2$, puis
$$E(x)=2\mathrm{e}^{2x}-(2\mathrm{e}^{2x}+2)=2\mathrm{e}^{2x}-2\mathrm{e}^{2x}-2=-2.$$

**Étape 3 — Interpréter.**
$E(x)$ est constant et non nul : pour tout réel $x$, $f'(x)\ne 2f(x)$. La fonction $f$ n'est donc pas solution de $y'=2y$ sur $\mathbb{R}$ ; la constante $+1$ ajoutée à $\mathrm{e}^{2x}$ l'en empêche.

> **Conclusion.** Pour tout réel $x$, $E(x)=\boxed{-2}$.`,
    r`**Étape 1 — Tester les fonctions $C\mathrm{e}^{5x}$.**
Si $f(x)=C\mathrm{e}^{5x}$, alors $f'(x)=5C\mathrm{e}^{5x}=5f(x)$ : une telle fonction est solution de $y'=5y$. C'est le cas de A ($C=3$), de C ($C=-1$) et de D ($C=1$).

**Étape 2 — Tester la proposition B.**
Pour $f(x)=\mathrm{e}^{5x}+3$, on a $f'(x)=5\mathrm{e}^{5x}$ alors que $5f(x)=5\mathrm{e}^{5x}+15$. Les deux expressions diffèrent de $15$ : B est fausse. Ajouter une constante non nulle à une solution détruit l'égalité.

**Étape 3 — Récapituler.**
Les fonctions des propositions A, C et D vérifient toutes $f'(x)=5f(x)$ pour tout réel $x$.

> **Conclusion.** La proposition A est vraie (« $f(x)=3\mathrm{e}^{5x}$ »), la proposition C est vraie (« $f(x)=-\mathrm{e}^{5x}$ ») et la proposition D est vraie (« $f(x)=\mathrm{e}^{5x}$ ») ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver $f$.**
La fonction $f(x)=\mathrm{e}^{(k+1)x}$ est de la forme $\mathrm{e}^{ux}$ avec $u=k+1$ constant. Sa dérivée est $f'(x)=(k+1)\mathrm{e}^{(k+1)x}$.

**Étape 2 — Identifier $a$.**
Pour tout réel $x$,
$$f'(x)=(k+1)\mathrm{e}^{(k+1)x}=(k+1)f(x).$$
La fonction $f$ est donc solution de $y'=ay$ avec $a=k+1$. Ce réel ne dépend pas de $x$ : c'est un coefficient constant, même si sa valeur dépend du paramètre $k$.

**Étape 3 — Contrôler sur un exemple.**
Pour $k=2$, $f(x)=\mathrm{e}^{3x}$ et $f'(x)=3\mathrm{e}^{3x}=3f(x)$ : on retrouve $a=3=k+1$.

> **Conclusion.** Le réel cherché est $\boxed{k+1}$, soit [code]k+1[/code].`,
    r`**Étape 1 — Rappeler les critères.**
Une équation différentielle linéaire du premier ordre à coefficients constants s'écrit $y'=ay$ avec $a$ réel : seuls $y$ et $y'$ figurent, à la puissance $1$, et le coefficient $a$ ne dépend pas de $x$.

**Étape 2 — Écarter A, B et D.**
A contient $y^2$ : elle n'est pas linéaire en $y$. B fait intervenir $y''$, dérivée seconde : son ordre est $2$, pas $1$. D s'écrit $y'=\mathrm{e}^{x}y$ : le coefficient $\mathrm{e}^{x}$ dépend de $x$, il n'est pas constant.

**Étape 3 — Valider C.**
L'équation $y'=5y$ est de la forme $y'=ay$ avec $a=5$ : elle est linéaire du premier ordre à coefficients constants.

> **Conclusion.** La bonne réponse est la proposition C : « $y'=5y$ ».`,
    r`**Étape 1 — Dériver $f$.**
On a $f(x)=5\mathrm{e}^{ax}$, où $a$ est un réel constant. La dérivée de $\mathrm{e}^{ax}$ est $a\mathrm{e}^{ax}$, donc
$$f'(x)=5a\mathrm{e}^{ax}.$$

**Étape 2 — Utiliser la donnée $f'(0)=15$.**
En remplaçant $x$ par $0$, on obtient $f'(0)=5a\mathrm{e}^{0}=5a$, car $\mathrm{e}^{0}=1$. La condition $f'(0)=15$ donne donc $5a=15$, soit $a=3$.

**Étape 3 — Vérifier.**
Pour $a=3$, $f(x)=5\mathrm{e}^{3x}$ et $f'(x)=15\mathrm{e}^{3x}$, d'où $f'(0)=15$. De plus $f$ est solution de $y'=3y$ sur $\mathbb{R}$.

> **Conclusion.** La valeur de $a$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
On a $f(x)=\mathrm{e}^{2x}+\mathrm{e}^{3x}$, donc $f'(x)=2\mathrm{e}^{2x}+3\mathrm{e}^{3x}$. Si $f$ était solution de $y'=ay$ sur $\mathbb{R}$, on aurait, pour tout réel $x$,
$$2\mathrm{e}^{2x}+3\mathrm{e}^{3x}=a\mathrm{e}^{2x}+a\mathrm{e}^{3x}.$$

**Étape 2 — Déterminer $a$ en $x=0$.**
En $x=0$ : $2+3=a\times(1+1)$, donc $2a=5$ et $a=\frac{5}{2}$.

**Étape 3 — Tester cette valeur en $x=1$.**
En $x=1$, on devrait avoir $2\mathrm{e}^{2}+3\mathrm{e}^{3}=\frac{5}{2}(\mathrm{e}^{2}+\mathrm{e}^{3})$. En multipliant par $2$ : $4\mathrm{e}^{2}+6\mathrm{e}^{3}=5\mathrm{e}^{2}+5\mathrm{e}^{3}$, soit $\mathrm{e}^{3}=\mathrm{e}^{2}$, c'est-à-dire $\mathrm{e}=1$, ce qui est faux. Il n'existe donc aucun réel $a$ convenable.

> **Conclusion.** La réponse est « non » : aucun réel $a$ ne convient.`,
    r`**Étape 1 — Reconnaître une équation différentielle.**
Une équation différentielle a pour inconnue une fonction et fait intervenir ses dérivées. C'est le cas de A ($y'=2y$), de C ($y''+4y=0$) et de D ($3y'-5y=0$, qui équivaut à $y'=\frac{5}{3}y$).

**Étape 2 — Écarter B.**
L'équation $y=3x+1$ ne fait intervenir aucune dérivée : son inconnue est le nombre $x$, c'est une équation algébrique, pas une équation différentielle.

**Étape 3 — Récapituler.**
Les équations A, C et D sont différentielles ; A et D sont du premier ordre, C est du second ordre.

> **Conclusion.** La proposition A est vraie (« $y'=2y$ »), la proposition C est vraie (« $y''+4y=0$ ») et la proposition D est vraie (« $3y'-5y=0$ ») ; la proposition B est fausse.`,
    r`**Étape 1 — Vérifier A et B.**
Si $f'=af$ et $g'=ag$, alors $(f+g)'=f'+g'=af+ag=a(f+g)$ : A est vraie. Si $f'=af$ et $k$ est un réel, alors $(kf)'=kf'=kaf=a(kf)$ : B est vraie.

**Étape 2 — Écarter C.**
On a $(f+1)'=f'=af$, tandis que $a(f+1)=af+a$. Comme $a\ne 0$, ces deux expressions ne sont jamais égales : C est fausse.

**Étape 3 — Vérifier D.**
La fonction nulle a pour dérivée $0$, et $a\times 0=0$ : elle est solution de $y'=ay$ sur $I$, donc D est vraie.

> **Conclusion.** La proposition A est vraie (« Si $f$ et $g$ sont solutions, alors $f+g$ l'est aussi. »), la proposition B est vraie (« Si $f$ est solution et $k$ un réel, alors $kf$ est solution. ») et la proposition D est vraie (« La fonction nulle est solution. ») ; la proposition C est fausse.`,
    r`**Étape 1 — Rappeler ce que signifie « résoudre ».**
Résoudre une équation différentielle sur $\mathbb{R}$, c'est déterminer toutes les fonctions solutions sur $\mathbb{R}$, c'est-à-dire toutes les fonctions $f$ dérivables sur $\mathbb{R}$ telles que $f'(x)=a\,f(x)$ pour tout réel $x$.

**Étape 2 — Écarter A, B et D.**
A ne demande qu'une seule fonction : c'est insuffisant, puisque résoudre exige de les trouver toutes. B confond l'inconnue avec le coefficient $a$, qui est un réel fixé au départ. D revient à l'équation algébrique $ax=0$, dont l'inconnue est le nombre $x$.

**Étape 3 — Valider C.**
La proposition C exige bien toutes les fonctions et l'égalité $f'(x)=a\,f(x)$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition C : « Déterminer toutes les fonctions $f$, dérivables sur $\mathbb{R}$, telles que $f'(x)=a\,f(x)$ pour tout réel $x$. »`,
    r`**Étape 1 — Dériver le produit $(2x+1)\mathrm{e}^{3x}$.**
On a $f=uv$ avec $u(x)=2x+1$ et $v(x)=\mathrm{e}^{3x}$, donc $u'(x)=2$ et $v'(x)=3\mathrm{e}^{3x}$. La formule $(uv)'=u'v+uv'$ donne
$$f'(x)=2\mathrm{e}^{3x}+3(2x+1)\mathrm{e}^{3x}=(6x+5)\mathrm{e}^{3x}.$$

**Étape 2 — Retrancher $3f(x)$.**
On a $3f(x)=(6x+3)\mathrm{e}^{3x}$, donc
$$f'(x)-3f(x)=(6x+5)\mathrm{e}^{3x}-(6x+3)\mathrm{e}^{3x}=2\mathrm{e}^{3x}.$$

**Étape 3 — Interpréter.**
La différence n'est pas nulle : $f$ n'est pas solution de $y'=3y$. L'écart vaut constamment $2\mathrm{e}^{3x}$.

> **Conclusion.** On obtient $f'(x)-3f(x)=\boxed{2\mathrm{e}^{3x}}$, soit [code]2*exp(3*x)[/code].`,
    r`**Étape 1 — Dériver $f$.**
La fonction $f(x)=\mathrm{e}^{(m^2-1)x}$ est de la forme $\mathrm{e}^{ux}$ avec $u=m^2-1$ constant, donc
$$f'(x)=(m^2-1)\mathrm{e}^{(m^2-1)x}=(m^2-1)f(x).$$

**Étape 2 — Traduire la condition.**
On veut $f'(x)=3f(x)$ pour tout réel $x$. En $x=0$, comme $f(0)=\mathrm{e}^{0}=1$ et $f'(0)=m^2-1$, on obtient $m^2-1=3$, soit $m^2=4$. Les solutions sont $m=2$ ou $m=-2$.

**Étape 3 — Tenir compte de $m>0$ et vérifier.**
La condition $m>0$ élimine $-2$ : on garde $m=2$. Alors $f(x)=\mathrm{e}^{3x}$ et $f'(x)=3\mathrm{e}^{3x}=3f(x)$ : $f$ est bien solution de $y'=3y$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Traiter A, C et D.**
Pour une fonction de la forme $C\mathrm{e}^{kx}$, on a $f'(x)=kf(x)$ : elle est solution de $y'=ky$. Ainsi A ($f(x)=5\mathrm{e}^{-x}$) est solution de $y'=-y$ ; C ($f(x)=-\mathrm{e}^{x}$) est solution de $y'=y$ ; D ($f(x)=\mathrm{e}^{\pi x}$) est solution de $y'=\pi y$.

**Étape 2 — Montrer que B ne convient pas.**
Si $f(x)=\mathrm{e}^{2x}+1$ vérifiait $f'=af$ sur $\mathbb{R}$, alors en $x=0$ : $f'(0)=2$ et $f(0)=2$, donc $2=2a$, soit $a=1$. En $x=1$, on aurait $2\mathrm{e}^{2}=\mathrm{e}^{2}+1$, soit $\mathrm{e}^{2}=1$, ce qui est faux.

**Étape 3 — Conclure.**
La fonction B n'est solution d'aucune équation $y'=ay$, tandis que A, C et D le sont pour une valeur précise de $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)=\mathrm{e}^{2x}+1$ ».`,
    r`**Étape 1 — Calculer $f(0)$ et $f'(0)$.**
On a $f(x)=\mathrm{e}^{ax}$, donc $f(0)=\mathrm{e}^{0}=1$ et $f'(x)=a\mathrm{e}^{ax}$, d'où $f'(0)=a$. La fonction $f$ est d'ailleurs solution de $y'=ay$ sur $\mathbb{R}$.

**Étape 2 — Équation de la tangente.**
La tangente $T$ à la courbe de $f$ au point d'abscisse $0$ a pour équation $y=f(0)+f'(0)(x-0)$, soit $y=1+ax$.

**Étape 3 — Utiliser le point $A(1\,;\,5)$.**
Le point $A$ appartient à $T$ si et seulement si $5=1+a\times 1$, c'est-à-dire $a=4$.

**Étape 4 — Vérifier.**
Pour $a=4$, $f(x)=\mathrm{e}^{4x}$ et $T$ a pour équation $y=1+4x$ ; en $x=1$, on trouve bien $y=5$.

> **Conclusion.** La valeur de $a$ est $\boxed{4}$.`,
    r`**Étape 1 — Dériver $f$.**
Avec $f(x)=(ax+b)\mathrm{e}^{2x}$, la formule du produit donne
$$f'(x)=a\mathrm{e}^{2x}+2(ax+b)\mathrm{e}^{2x}=(2ax+2b+a)\mathrm{e}^{2x}.$$

**Étape 2 — Écrire la condition $f'=2f$.**
On a $2f(x)=(2ax+2b)\mathrm{e}^{2x}$. Comme $\mathrm{e}^{2x}>0$, l'égalité pour tout réel $x$ équivaut à $2ax+2b+a=2ax+2b$, c'est-à-dire $a=0$. Le réel $b$ reste quelconque.

**Étape 3 — Vérifier et écarter les autres choix.**
Si $a=0$, $f(x)=b\mathrm{e}^{2x}$ et $f'(x)=2b\mathrm{e}^{2x}=2f(x)$ : la condition est remplie quel que soit $b$. A impose en plus $b=0$ et C impose $b=0$. Pour B, $f'(x)-2f(x)=\mathrm{e}^{2x}\ne 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $a=0$ et $b$ quelconque ».`,
    r`**Étape 1 — Dériver $f(x)=(x^2+1)\mathrm{e}^{x}$.**
Avec $u(x)=x^2+1$ et $v(x)=\mathrm{e}^{x}$, on a $u'(x)=2x$ et $v'(x)=\mathrm{e}^{x}$. Donc
$$f'(x)=2x\mathrm{e}^{x}+(x^2+1)\mathrm{e}^{x}=(x^2+2x+1)\mathrm{e}^{x}.$$

**Étape 2 — Retrancher $f(x)$.**
$$f'(x)-f(x)=(x^2+2x+1)\mathrm{e}^{x}-(x^2+1)\mathrm{e}^{x}=2x\mathrm{e}^{x}.$$

**Étape 3 — Interpréter le résultat.**
La différence $2x\mathrm{e}^{x}$ n'est pas identiquement nulle : $f$ n'est donc pas solution de l'équation $y'=y$ sur $\mathbb{R}$. Elle s'annule seulement en $x=0$.

> **Conclusion.** On obtient $f'(x)-f(x)=\boxed{2x\mathrm{e}^{x}}$, soit [code]2*x*exp(x)[/code].`,
  ],
  "tle-equations-differentielles-ay-s1": [
    r`**Étape 1 — Reconnaître la forme $y' = ay$.**
L'équation $y' = 4y$ est de la forme $y' = ay$ avec $a = 4$. D'après le cours, ses solutions sur $\mathbb{R}$ sont les fonctions $y(x) = C\mathrm{e}^{4x}$, où $C \in \mathbb{R}$.

**Étape 2 — Vérifier la réciproque.**
Pour tout réel $C$, la fonction $x \mapsto C\mathrm{e}^{4x}$ est dérivable et sa dérivée vaut $4C\mathrm{e}^{4x} = 4y(x)$ : elle est bien solution.

**Étape 3 — Écarter les autres propositions.**
B donne $y' = 4C\mathrm{e}^{x}$ alors que $4y = 16C\mathrm{e}^{x}$ ; C donne $y' = \frac{C}{4}\mathrm{e}^{x/4}$ alors que $4y = 4C\mathrm{e}^{x/4}$ ; D ajoute une constante $k$ et $4y = 4C\mathrm{e}^{4x} + 4k \ne y'$ dès que $k \ne 0$.

> **Conclusion.** La bonne réponse est la proposition A : « Les fonctions $y(x) = C\mathrm{e}^{4x}$, où $C \in \mathbb{R}$. »`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $f(x) = \mathrm{e}^{3x}$ est dérivable sur $\mathbb{R}$. Avec $u(x) = 3x$, on a $f'(x) = 3\mathrm{e}^{3x}$.

**Étape 2 — Identifier $a$.**
On cherche $a$ tel que $f'(x) = a f(x)$ pour tout réel $x$, soit $3\mathrm{e}^{3x} = a\mathrm{e}^{3x}$. Comme $\mathrm{e}^{3x} \ne 0$, on obtient $a = 3$.

**Étape 3 — Conclure avec le cours.**
Pour $a = 3$, les solutions de $y' = 3y$ sont les fonctions $x \mapsto C\mathrm{e}^{3x}$ ; avec $C = 1$ on retrouve bien $f(x) = \mathrm{e}^{3x}$.

> **Conclusion.** La valeur cherchée est « 3 ».`,
    r`**Étape 1 — Utiliser l'équation différentielle.**
La fonction $f$ est solution de $y' = -6y$, donc pour tout réel $x$, $f'(x) = -6f(x)$.

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$, on obtient $f'(0) = -6f(0) = -6 \times 2 = -12$.

**Étape 3 — Vérifier avec la forme explicite.**
Les solutions de $y' = -6y$ sont $f(x) = C\mathrm{e}^{-6x}$. La condition $f(0) = 2$ donne $C = 2$, donc $f(x) = 2\mathrm{e}^{-6x}$ et $f'(x) = -12\mathrm{e}^{-6x}$. Ainsi $f'(0) = -12$.

> **Conclusion.** On obtient $f'(0) = \boxed{-12}$.`,
    r`**Étape 1 — Écrire la forme générale.**
L'équation $y' = 3y$ est de la forme $y' = ay$ avec $a = 3$. Ses solutions sur $\mathbb{R}$ sont les fonctions $y(x) = C\mathrm{e}^{3x}$, où $C \in \mathbb{R}$.

**Étape 2 — Déterminer la constante $C$.**
La condition $f(0) = 5$ donne $C\mathrm{e}^{3 \times 0} = C = 5$. Donc $f(x) = 5\mathrm{e}^{3x}$.

**Étape 3 — Vérifier.**
On a $f(0) = 5\mathrm{e}^{0} = 5$ et $f'(x) = 5 \times 3\mathrm{e}^{3x} = 3f(x)$. La fonction $f$ est bien l'unique solution demandée.

> **Conclusion.** La solution cherchée est $f(x) = \boxed{5\mathrm{e}^{3x}}$, soit [code]5*exp(3*x)[/code].`,
    r`**Étape 1 — Résoudre l'équation $y' = 0$.**
L'équation $f'(x) = 0$ sur l'intervalle $\mathbb{R}$ signifie que $f$ est constante. C'est le cas $a = 0$ de $y' = ay$ : il existe $C \in \mathbb{R}$ tel que $f(x) = C\mathrm{e}^{0x} = C$ pour tout $x$.

**Étape 2 — Utiliser la condition $f(2) = -5$.**
Comme $f$ est constante, $f(2) = C$, donc $C = -5$ et $f(x) = -5$ pour tout réel $x$.

**Étape 3 — Écarter les autres propositions.**
A n'est pas constante (sa dérivée vaut $-5$) ; pour B, $f'(x) = -10\mathrm{e}^{2x} \ne 0$ et $f(2) = -5\mathrm{e}^{4} \ne -5$ ; D est fausse car la condition $f(2) = -5$ impose justement $C = -5$.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x) = -5$ pour tout $x \in \mathbb{R}$. »`,
    r`**Étape 1 — Vérifier A et B.**
Pour $y(x) = C\mathrm{e}^{ax}$, $y'(x) = aC\mathrm{e}^{ax} = ay(x)$ : A est vraie. Si $g(x) = y(x)\mathrm{e}^{-ax}$ avec $y$ solution, alors $g'(x) = (y'(x) - ay(x))\mathrm{e}^{-ax} = 0$, donc $g$ est constante sur $\mathbb{R}$ : B est vraie.

**Étape 2 — Vérifier C et D.**
Une solution non nulle $C\mathrm{e}^{ax}$ avec $C \ne 0$ ne s'annule jamais puisque $\mathrm{e}^{ax} > 0$ : C est fausse. Pour $a = 0$, l'équation devient $y' = 0$, dont les solutions sont les fonctions constantes : D est vraie.

> **Conclusion.** La proposition A est vraie (« $x \mapsto C\mathrm{e}^{ax}$ est solution »), la proposition B est vraie (« $x \mapsto y(x)\mathrm{e}^{-ax}$ est constante ») et la proposition D est vraie (« si $a = 0$, les solutions sont constantes ») ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la forme générale.**
Les solutions de $y' = 2y$ sont les fonctions $f(x) = C\mathrm{e}^{2x}$, avec $C \in \mathbb{R}$.

**Étape 2 — Exploiter la condition $f(\ln 2) = 3$.**
On a $f(\ln 2) = C\mathrm{e}^{2\ln 2} = C\mathrm{e}^{\ln 4} = 4C$. Donc $4C = 3$, soit $C = \frac{3}{4}$.

**Étape 3 — Calculer $f(0)$.**
$f(0) = C\mathrm{e}^{0} = C = \frac{3}{4} = 0{,}75$. On vérifie que $f(\ln 2) = \frac{3}{4} \times 4 = 3$.

> **Conclusion.** On obtient $f(0) = \boxed{0{,}75}$.`,
    r`**Étape 1 — Écrire la forme générale.**
L'équation $y' = -5y$ a pour solutions les fonctions $f(x) = C\mathrm{e}^{-5x}$, où $C \in \mathbb{R}$.

**Étape 2 — Calculer $C$ avec la condition.**
$f(\ln 2) = C\mathrm{e}^{-5\ln 2} = C\mathrm{e}^{\ln(2^{-5})} = \dfrac{C}{32}$. Donc $\dfrac{C}{32} = 4$, d'où $C = 128$.

**Étape 3 — Vérifier.**
$f(x) = 128\mathrm{e}^{-5x}$ donne $f(\ln 2) = 128 \times \dfrac{1}{32} = 4$ et $f'(x) = -5 \times 128\mathrm{e}^{-5x} = -5f(x)$.

> **Conclusion.** La solution cherchée est $f(x) = \boxed{128\mathrm{e}^{-5x}}$, soit [code]128*exp(-5*x)[/code].`,
    r`**Étape 1 — Écrire la solution avec sa condition initiale.**
Les solutions de $y' = 3y$ sont $f(x) = C\mathrm{e}^{3x}$. La condition $f(0) = 2$ donne $C = 2$, donc $f(x) = 2\mathrm{e}^{3x}$.

**Étape 2 — Calculer $f(\ln 3)$.**
$f(\ln 3) = 2\mathrm{e}^{3\ln 3} = 2\mathrm{e}^{\ln(3^3)} = 2 \times 27 = 54$.

**Étape 3 — Écarter les distracteurs.**
A correspond à $x = 3$ au lieu de $x = \ln 3$ ; C donne $2 \times 3^2 = 18$ (exposant $2$ au lieu de $3$) ; D oublie le facteur $2$ et donne $27$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $54$ ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La fonction $N$ vérifie $N' = 0{,}04\,N$ sur $[0\,;\,+\infty[$ : c'est l'équation $y' = ay$ avec $a = 0{,}04$. Ses solutions sont les fonctions $N(t) = C\mathrm{e}^{0{,}04t}$, où $C \in \mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
$N(0) = 500$ donne $C\mathrm{e}^{0} = C = 500$, donc $N(t) = 500\mathrm{e}^{0{,}04t}$.

**Étape 3 — Calculer à l'instant demandé.**
$N(25\ln 2) = 500\mathrm{e}^{0{,}04 \times 25\ln 2} = 500\mathrm{e}^{\ln 2} = 500 \times 2 = 1000$.

> **Conclusion.** À cet instant, la culture compte $\boxed{1000}$ bactéries.`,
    r`**Étape 1 — Écrire la forme générale.**
Les solutions de $y' = 3y$ sont les fonctions $f(x) = C\mathrm{e}^{3x}$, avec $C \in \mathbb{R}$.

**Étape 2 — Déterminer $C$.**
La condition $f(0) = 0$ donne $C\mathrm{e}^{0} = C = 0$. La solution est donc la fonction nulle : $f(x) = 0$ pour tout réel $x$.

**Étape 3 — Calculer $f(1)$.**
Comme $f$ est identiquement nulle, $f(1) = 0 \times \mathrm{e}^{3} = 0$. L'équation $y' = 3y$ avec $y(0) = 0$ n'admet que la solution nulle.

> **Conclusion.** On obtient $f(1) = \boxed{0}$, donc la réponse est « 0 ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est solution, $f(x) = C\mathrm{e}^{ax}$ ; la condition $f(0) = 0$ impose $C = 0$, donc la fonction nulle est la seule solution vérifiant $f(0) = 0$ : A est vraie. Si $C_1\mathrm{e}^{ax_0} = C_2\mathrm{e}^{ax_0}$, comme $\mathrm{e}^{ax_0} \ne 0$, on a $C_1 = C_2$ : deux solutions qui coïncident en $x_0$ sont égales, B est vraie.

**Étape 2 — Vérifier C et D.**
Pour $h(x) = f(x) + 1$, $h'(x) = f'(x) = af(x)$ mais $a h(x) = af(x) + a \ne af(x)$ car $a \ne 0$ : C est fausse. Enfin $(f - g)' = af - ag = a(f - g)$, donc $f - g$ est solution : D est vraie.

> **Conclusion.** La proposition A est vraie (« la fonction nulle est l'unique solution vérifiant $y(0) = 0$ »), la proposition B est vraie (« deux solutions qui prennent la même valeur en $x_0$ sont égales ») et la proposition D est vraie (« $f - g$ est solution ») ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer $f$ et $g$ en fonction de $a$.**
Les solutions de $y' = ay$ sont $x \mapsto C\mathrm{e}^{ax}$. Les conditions $f(0) = 1$ et $g(0) = 2$ donnent $f(x) = \mathrm{e}^{ax}$ et $g(x) = 2\mathrm{e}^{ax}$.

**Étape 2 — Déterminer $a$ grâce à $f(1) = \mathrm{e}^{-3}$.**
On a $f(1) = \mathrm{e}^{a} = \mathrm{e}^{-3}$, donc $a = -3$. Ainsi $g(x) = 2\mathrm{e}^{-3x}$.

**Étape 3 — Calculer $g(-1)$ et écarter les distracteurs.**
$g(-1) = 2\mathrm{e}^{-3 \times (-1)} = 2\mathrm{e}^{3}$, proposition D. A confond $-3$ et $3$ dans l'exposant ; C oublie le facteur $2$ ; B est fausse car $a$ se déduit bien de $f(1)$.

> **Conclusion.** La bonne réponse est la proposition D : « $2\mathrm{e}^{3}$ ».`,
    r`**Étape 1 — Écrire la forme générale.**
Comme $f'(x) = a f(x)$, le cours donne $f(x) = C\mathrm{e}^{ax}$, où $C$ est une constante réelle.

**Étape 2 — Utiliser $f(0) = 3$.**
$f(0) = C\mathrm{e}^{0} = C = 3$, donc $f(x) = 3\mathrm{e}^{ax}$.

**Étape 3 — Déterminer $a$ avec $f(\ln 5) = 75$.**
$f(\ln 5) = 3\mathrm{e}^{a\ln 5} = 3\mathrm{e}^{\ln(5^a)} = 3 \times 5^a$. Donc $3 \times 5^a = 75$, soit $5^a = 25 = 5^2$, d'où $a = 2$.

**Étape 4 — Vérifier.**
$f(x) = 3\mathrm{e}^{2x}$ vérifie $f(0) = 3$, $f(\ln 5) = 3\mathrm{e}^{2\ln 5} = 3 \times 25 = 75$ et $f'(x) = 6\mathrm{e}^{2x} = 2f(x)$.

> **Conclusion.** La fonction cherchée est $f(x) = \boxed{3\mathrm{e}^{2x}}$, soit [code]3*exp(2*x)[/code].`,
    r`**Étape 1 — Déterminer la solution $f$.**
Les solutions de $y' = -2y$ sont $f(x) = C\mathrm{e}^{-2x}$. La condition $f(0) = 4$ donne $C = 4$, donc $f(x) = 4\mathrm{e}^{-2x}$.

**Étape 2 — Écrire l'équation de la tangente $T$.**
On a $f'(x) = -8\mathrm{e}^{-2x}$, donc $f'(0) = -8$. La tangente au point d'abscisse $0$ a pour équation $y = f(0) + f'(0)(x - 0) = 4 - 8x$.

**Étape 3 — Chercher l'intersection avec l'axe des abscisses.**
Sur l'axe des abscisses, $y = 0$ : $4 - 8x = 0$, soit $8x = 4$ et $x = \frac{1}{2} = 0{,}5$.

> **Conclusion.** La tangente $T$ coupe l'axe des abscisses au point d'abscisse $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $a > 0$ et $C > 0$, $y(x) = C\mathrm{e}^{ax}$ a pour dérivée $y'(x) = aC\mathrm{e}^{ax} > 0$ : $y$ est strictement croissante sur $\mathbb{R}$, A est vraie. Si $a < 0$, alors $ax \to -\infty$ quand $x \to +\infty$, donc $\mathrm{e}^{ax} \to 0$ et $C\mathrm{e}^{ax} \to 0$ : toute solution non nulle tend vers $0$ en $+\infty$, B est vraie.

**Étape 2 — Vérifier C et D.**
Si $a > 0$, $C\mathrm{e}^{ax}$ tend vers $+\infty$ ou $-\infty$ en $+\infty$ selon le signe de $C \ne 0$, et non vers $0$ : C est fausse. Pour $a = -2$, la dérivée de $x \mapsto \mathrm{e}^{4x}$ vaut $4\mathrm{e}^{4x} \ne -2\mathrm{e}^{4x}$ : D est fausse.

> **Conclusion.** La proposition A est vraie (« $x \mapsto C\mathrm{e}^{ax}$ est strictement croissante ») et la proposition B est vraie (« toute solution non nulle tend vers $0$ en $+\infty$ ») ; les propositions C et D sont fausses.`,
    r`**Étape 1 — Déterminer $f$ et vérifier que $g$ est définie.**
Les solutions de $y' = -3y$ sont $f(x) = C\mathrm{e}^{-3x}$. La condition $f(0) = 2$ donne $C = 2$, donc $f(x) = 2\mathrm{e}^{-3x} > 0$ pour tout réel $x$ : $g(x) = \ln(f(x))$ est bien définie.

**Étape 2 — Exprimer $g(x)$.**
$g(x) = \ln(2\mathrm{e}^{-3x}) = \ln 2 + \ln(\mathrm{e}^{-3x}) = \ln 2 - 3x$. On peut aussi écrire $g'(x) = \frac{f'(x)}{f(x)} = -3$.

**Étape 3 — Calculer la différence demandée.**
$g(2) - g(0) = (\ln 2 - 6) - (\ln 2 - 0) = -6$, proposition B. A oublie que la pente vaut $-3$ sur une longueur de $2$ ; C est l'opposé ; D oublie de retrancher $g(0) = \ln 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $-6$ ».`,
    r`**Étape 1 — Exprimer $f$ et déterminer $a$.**
Comme $f' = af$, on a $f(x) = C\mathrm{e}^{ax}$. La condition $f(0) = 2$ donne $C = 2$, donc $f(x) = 2\mathrm{e}^{ax}$. Puis $f(1) = 2\mathrm{e}^{a} = 2\mathrm{e}^{-3}$, d'où $a = -3$ et $f(x) = 2\mathrm{e}^{-3x}$.

**Étape 2 — Calculer $g(x)$.**
$g(x) = f(2x - 1) = 2\mathrm{e}^{-3(2x - 1)} = 2\mathrm{e}^{-6x + 3}$.

**Étape 3 — Vérifier.**
$g(0) = 2\mathrm{e}^{3} = f(-1)$ et $g'(x) = -12\mathrm{e}^{-6x + 3} = -6g(x)$ : $g$ est solution de $y' = -6y$, ce qui est cohérent avec la composition.

> **Conclusion.** On obtient $g(x) = \boxed{2\mathrm{e}^{-6x+3}}$, soit [code]2*exp(-6*x+3)[/code].`,
    r`**Étape 1 — Écrire la forme générale de $m$.**
L'équation $m' = -\lambda m$ est de la forme $y' = ay$ avec $a = -\lambda$. Il existe donc $C \in \mathbb{R}$ tel que $m(t) = C\mathrm{e}^{-\lambda t}$ pour tout $t \ge 0$. La condition $m(0) = m_0$ donne $C = m_0$, donc $m(t) = m_0\mathrm{e}^{-\lambda t}$.

**Étape 2 — Traduire les deux mesures.**
On a $m(10) = m_0\mathrm{e}^{-10\lambda} = 20$ et $m(20) = m_0\mathrm{e}^{-20\lambda} = 5$. En divisant :
$$\frac{m(20)}{m(10)} = \frac{m_0\mathrm{e}^{-20\lambda}}{m_0\mathrm{e}^{-10\lambda}} = \mathrm{e}^{-10\lambda} = \frac{5}{20} = \frac{1}{4}.$$

**Étape 3 — Retrouver $m_0$ et vérifier.**
Comme $m(10) = m_0\mathrm{e}^{-10\lambda} = \frac{m_0}{4} = 20$, on obtient $m_0 = 80$. On vérifie alors $m(20) = 80 \times \left(\frac{1}{4}\right)^2 = 5$.

> **Conclusion.** La masse initiale était $m_0 = \boxed{80}$ grammes.`,
    r`**Étape 1 — Déterminer $f$.**
Les solutions de $y' = -2y$ sont $f(x) = C\mathrm{e}^{-2x}$. La condition $f(0) = 3$ donne $C = 3$, donc $f(x) = 3\mathrm{e}^{-2x}$.

**Étape 2 — Reconnaître une somme géométrique.**
Pour tout entier $k \ge 0$, $f(k) = 3\mathrm{e}^{-2k} = 3\left(\mathrm{e}^{-2}\right)^k$. Les termes $f(k)$ forment une suite géométrique de premier terme $3$ et de raison $q = \mathrm{e}^{-2} \in ]0\,;\,1[$. Ainsi
$$S_n = \sum_{k=0}^{n} 3 q^k = 3\,\frac{1 - q^{n+1}}{1 - q}.$$

**Étape 3 — Passer à la limite.**
Comme $0 < q < 1$, $q^{n+1} \to 0$, donc $\lim_{n \to +\infty} S_n = \dfrac{3}{1 - \mathrm{e}^{-2}}$, proposition A. B correspond à la raison $-q$ ; C est négative alors que $S_n > 0$ ; D est fausse car la suite géométrique de raison $q \in ]0\,;\,1[$ converge vers $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{3}{1-\mathrm{e}^{-2}}$ ».`,
  ],
  "tle-equations-differentielles-ay-s2": [
    r`**Étape 1 — Appliquer la formule du cours.**
Pour l'équation $y' = ay$ avec la condition initiale $y(0) = y_0$, l'unique solution sur $\mathbb{R}$ est $y(x) = y_0\mathrm{e}^{ax}$.

**Étape 2 — Remplacer $a$ et $y_0$.**
Ici $a = 3$ et $y_0 = y(0) = 5$, donc $y(x) = 5\mathrm{e}^{3x}$ : c'est la proposition B.

**Étape 3 — Vérifier et écarter les distracteurs.**
On a $y(0) = 5\mathrm{e}^0 = 5$ et $y'(x) = 15\mathrm{e}^{3x} = 3y(x)$. La proposition A échange $a$ et $y_0$, la proposition C décale l'exposant avec $x_0 = 5$, et la proposition D n'est pas solution de $y' = 3y$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = 5\mathrm{e}^{3x}$ ».`,
    r`**Étape 1 — Utiliser l'équation différentielle.**
Comme $y$ est solution de $y' = -4y$, on a $y'(x) = -4y(x)$ pour tout réel $x$. En particulier, pour $x = 1$ : $y'(1) = -4y(1)$.

**Étape 2 — Remplacer la condition initiale.**
La condition initiale donne $y(1) = 3$, donc $y'(1) = -4\times 3 = -12$.

**Étape 3 — Vérifier avec l'expression de la solution.**
La solution est $y(x) = 3\mathrm{e}^{-4(x-1)}$. En dérivant : $y'(x) = 3\times(-4)\mathrm{e}^{-4(x-1)} = -12\mathrm{e}^{-4(x-1)}$, d'où $y'(1) = -12\mathrm{e}^{0} = -12$.

> **Conclusion.** On obtient $y'(1) = \boxed{-12}$.`,
    r`**Étape 1 — Identifier $a$, $x_0$ et $y_0$.**
L'équation $y' = 7y$ est de la forme $y' = ay$ avec $a = 7$. La condition initiale $y(-2) = 5$ donne $x_0 = -2$ et $y_0 = 5$.

**Étape 2 — Invoquer le théorème d'existence et d'unicité.**
Pour tout réel $a$, tout $x_0$ et tout $y_0$, l'équation $y' = ay$ admet une unique solution sur $\mathbb{R}$ vérifiant $y(x_0) = y_0$. Ici, cette unique solution est $y(x) = 5\mathrm{e}^{7(x+2)}$.

**Étape 3 — Conclure.**
Sans condition initiale, il existe une infinité de solutions $C\mathrm{e}^{7x}$ ; la condition initiale en sélectionne une seule.

> **Conclusion.** Il existe une seule solution : la réponse est « une seule ».`,
    r`**Étape 1 — Reconnaître une équation $y' = ay$.**
L'équation $y' = \frac{1}{2}y$ est de la forme $y' = ay$ avec $a = \frac{1}{2}$.

**Étape 2 — Appliquer le cas $x_0 = 0$.**
Lorsque $y(0) = y_0$, l'unique solution est $y(x) = y_0\mathrm{e}^{ax}$. Avec $y_0 = 6$ et $a = \frac{1}{2}$, on obtient $y(x) = 6\mathrm{e}^{\frac{x}{2}}$.

**Étape 3 — Vérifier.**
$y(0) = 6\mathrm{e}^0 = 6$ et $y'(x) = 6\times\frac{1}{2}\mathrm{e}^{\frac{x}{2}} = \frac{1}{2}y(x)$. La fonction convient et l'unicité est assurée par le cours.

> **Conclusion.** La solution est $y(x) = \boxed{6\mathrm{e}^{x/2}}$, soit [code]6*exp(x/2)[/code].`,
    r`**Étape 1 — Identifier $a$, $x_0$ et $y_0$.**
L'équation est $y' = ay$ avec $a = -2$. La condition initiale $y(1) = 4$ donne $x_0 = 1$ et $y_0 = 4$.

**Étape 2 — Appliquer la formule générale.**
L'unique solution est $y(x) = y_0\mathrm{e}^{a(x-x_0)} = 4\mathrm{e}^{-2(x-1)}$ : c'est la proposition C.

**Étape 3 — Vérifier et écarter les autres propositions.**
$y(1) = 4\mathrm{e}^0 = 4$ et $y'(x) = -8\mathrm{e}^{-2(x-1)} = -2y(x)$. La proposition A donne $y(1) = 4\mathrm{e}^{-4}$, la proposition B donne $y(1) = 4\mathrm{e}^{-3}$, et la proposition D vérifie $y(1) = 4$ mais $y'(x) = -2\mathrm{e}^{-2(x-1)} \ne -2y(x)$.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x) = 4\mathrm{e}^{-2(x-1)}$ ».`,
    r`**Étape 1 — Écrire la solution avec la condition initiale.**
Comme $y(0) = 3$, le cas particulier $x_0 = 0$ donne $y(x) = 3\mathrm{e}^{ax}$ pour tout réel $x$.

**Étape 2 — Exploiter la valeur en $x = 2$.**
On sait que $y(2) = 3\mathrm{e}^{-6}$, donc $3\mathrm{e}^{2a} = 3\mathrm{e}^{-6}$. En divisant par $3 > 0$, on obtient $\mathrm{e}^{2a} = \mathrm{e}^{-6}$.

**Étape 3 — Résoudre et vérifier.**
La fonction exponentielle est strictement croissante, donc $2a = -6$, soit $a = -3$. Vérification : $y(x) = 3\mathrm{e}^{-3x}$ donne bien $y(0) = 3$ et $y(2) = 3\mathrm{e}^{-6}$.

> **Conclusion.** On obtient $a = \boxed{-3}$.`,
    r`**Étape 1 — Rappeler la reformulation de l'unicité.**
D'après le cours, deux solutions de $y' = ay$ qui prennent la même valeur en un même point $x_0$ sont égales sur $\mathbb{R}$ tout entier.

**Étape 2 — Raisonner par l'absurde.**
Si deux solutions $f$ et $g$ vérifiaient $f(x_0) = g(x_0)$, alors l'unicité imposerait $f = g$ sur $\mathbb{R}$ : ces deux solutions ne seraient pas distinctes.

**Étape 3 — Conclure géométriquement.**
Deux courbes intégrales distinctes de $y' = ay$ ne se croisent donc jamais.

> **Conclusion.** La réponse est « non » : deux solutions distinctes de $y' = ay$ ne peuvent pas prendre la même valeur en $x_0$.`,
    r`**Étape 1 — Reconnaître le cas $y_0 = 1$.**
L'équation $y' = 3y$ a pour coefficient $a = 3$. La condition initiale est $y(2) = 1$, donc $x_0 = 2$ et $y_0 = 1$.

**Étape 2 — Appliquer la formule générale.**
Pour $y(x_0) = y_0$, l'unique solution est $y(x) = y_0\mathrm{e}^{a(x-x_0)}$, d'où $y(x) = \mathrm{e}^{3(x-2)}$. On retrouve le cas particulier du cours : $x\mapsto \mathrm{e}^{a(x-x_0)}$ est l'unique solution valant $1$ en $x_0$.

**Étape 3 — Vérifier.**
$y(2) = \mathrm{e}^{0} = 1$ et $y'(x) = 3\mathrm{e}^{3(x-2)} = 3y(x)$ : la solution convient.

> **Conclusion.** La solution est $y(x) = \boxed{\mathrm{e}^{3(x-2)}}$, soit [code]exp(3*(x-2))[/code].`,
    r`**Étape 1 — Traduire la condition initiale.**
La condition $y(x_0) = y_0$ signifie $C\mathrm{e}^{ax_0} = y_0$.

**Étape 2 — Isoler $C$.**
Comme $\mathrm{e}^{ax_0} > 0$, on divise par $\mathrm{e}^{ax_0}$ : $C = \dfrac{y_0}{\mathrm{e}^{ax_0}} = y_0\mathrm{e}^{-ax_0}$. C'est la proposition A.

**Étape 3 — Écarter les distracteurs et poursuivre le calcul.**
La proposition B omet le signe moins dans l'exposant, la proposition C oublie le facteur $a$, et la proposition D laisse la variable $x$ au lieu de $x_0$. En reportant $C$, on obtient $y(x) = y_0\mathrm{e}^{-ax_0}\mathrm{e}^{ax} = y_0\mathrm{e}^{a(x-x_0)}$.

> **Conclusion.** La bonne réponse est la proposition A : « $C = y_0\mathrm{e}^{-ax_0}$ ».`,
    r`**Étape 1 — Exprimer la solution.**
Avec $a = -3$ et $y(0) = 2$, la solution de $y' = -3y$ est $y(x) = 2\mathrm{e}^{-3x}$.

**Étape 2 — Évaluer en $x = \ln 2$.**
$y(\ln 2) = 2\mathrm{e}^{-3\ln 2} = 2\left(\mathrm{e}^{\ln 2}\right)^{-3} = 2\times 2^{-3} = \dfrac{2}{8} = \dfrac{1}{4}$.

**Étape 3 — Vérifier.**
On a $\dfrac{1}{4} = 0{,}25$. De plus $y(0) = 2$ et $y'(x) = -6\mathrm{e}^{-3x} = -3y(x)$ : la solution est bien celle du cours.

> **Conclusion.** On obtient $y(\ln 2) = \boxed{0.25}$.`,
    r`**Étape 1 — Exprimer $f$.**
Avec $a = -2$, $x_0 = 1$ et $y_0 = 4$, le cours donne $f(x) = 4\mathrm{e}^{-2(x-1)}$ pour tout réel $x$ : la proposition A est vraie.

**Étape 2 — Calculer $f(0)$ et $f'(1)$.**
$f(0) = 4\mathrm{e}^{-2(0-1)} = 4\mathrm{e}^{2}$ : la proposition B est vraie. Comme $f$ vérifie $y' = -2y$, $f'(1) = -2f(1) = -2\times 4 = -8$ : la proposition C est vraie.

**Étape 3 — Calculer $f(2)$.**
$f(2) = 4\mathrm{e}^{-2(2-1)} = 4\mathrm{e}^{-2}$, donc $f(2) \ne 4\mathrm{e}^{-4}$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $a = -5$. La condition initiale $y(x_0) = y_0$ donne $x_0 = -1$ et $y_0 = 2$.

**Étape 2 — Appliquer la formule.**
$y(x) = y_0\mathrm{e}^{a(x-x_0)} = 2\mathrm{e}^{-5(x-(-1))} = 2\mathrm{e}^{-5(x+1)}$.

**Étape 3 — Vérifier.**
$y(-1) = 2\mathrm{e}^{0} = 2$ et $y'(x) = 2\times(-5)\mathrm{e}^{-5(x+1)} = -5y(x)$ : la fonction vérifie l'équation et la condition initiale.

> **Conclusion.** La solution est $y(x) = \boxed{2\mathrm{e}^{-5(x+1)}}$, soit [code]2*exp(-5*(x+1))[/code].`,
    r`**Étape 1 — Traduire l'hypothèse.**
Les fonctions $f$ et $g$ sont deux solutions de la même équation $y' = ay$ et prennent la même valeur en $x_0 = 1$ : $f(1) = g(1)$.

**Étape 2 — Appliquer l'unicité.**
D'après le cours, deux solutions de $y' = ay$ qui prennent la même valeur en un point sont égales sur $\mathbb{R}$ tout entier. Donc $f(x) = g(x)$ pour tout réel $x$ : proposition D.

**Étape 3 — Écarter les distracteurs.**
Leur différence est nulle partout, pas seulement en $x = 1$ : A est fausse. La fonction $\mathrm{e}^{a(x-1)}$ vaut $1$ en $x = 1$ et non $0$ : B est fausse. Enfin, l'unicité ne dépend pas de la valeur de $a$ : C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x) = g(x)$ pour tout réel $x$ ».`,
    r`**Étape 1 — Écrire la solution.**
Ici $a = -2$, $x_0 = \ln 2$ et $y_0 = 4$. Le cours donne $y(x) = 4\mathrm{e}^{-2(x-\ln 2)}$.

**Étape 2 — Calculer $y(0)$.**
$y(0) = 4\mathrm{e}^{-2(0-\ln 2)} = 4\mathrm{e}^{2\ln 2} = 4\left(\mathrm{e}^{\ln 2}\right)^{2} = 4\times 2^{2} = 16$.

**Étape 3 — Vérifier.**
$y(\ln 2) = 16\mathrm{e}^{-2\ln 2} = 16\times 2^{-2} = 16\times\dfrac{1}{4} = 4$, donc la condition initiale est respectée, et $y'(x) = -32\mathrm{e}^{-2x} = -2y(x)$.

> **Conclusion.** On obtient $y(0) = \boxed{16}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Pour $x = x_0$, $\mathrm{e}^{a(x_0-x_0)} = \mathrm{e}^{0} = 1$. Cette fonction vaut donc $1$ en $x_0$ pour tout $y_0$ : la proposition A est fausse, sauf lorsque $y_0 = 1$.

**Étape 2 — Vérifier les propositions B et C.**
En prenant $y_0 = 1$ dans $y(x) = y_0\mathrm{e}^{a(x-x_0)}$, on obtient $x\mapsto \mathrm{e}^{a(x-x_0)}$, unique solution valant $1$ en $x_0$ : B est vraie. Deux solutions qui coïncident en un point coïncident sur $\mathbb{R}$ tout entier : C est vraie.

**Étape 3 — Vérifier la proposition D.**
Si deux courbes intégrales se coupaient en un point, les solutions correspondantes prendraient la même valeur en ce point, donc seraient égales : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay$.**
$2y' + y = 0$ équivaut à $2y' = -y$, soit $y' = -\dfrac{1}{2}y$. On a donc $a = -\dfrac{1}{2}$.

**Étape 2 — Appliquer la formule avec $x_0 = \frac{1}{2}$ et $y_0 = 3$.**
$y(x) = 3\mathrm{e}^{-\frac{1}{2}\left(x-\frac{1}{2}\right)} = 3\mathrm{e}^{-\frac{x-\frac{1}{2}}{2}}$.

**Étape 3 — Vérifier.**
$y\left(\frac{1}{2}\right) = 3\mathrm{e}^{0} = 3$ et $y'(x) = -\dfrac{3}{2}\mathrm{e}^{-\frac{x-\frac{1}{2}}{2}} = -\dfrac{1}{2}y(x)$, donc $2y' + y = 0$. L'unicité découle du cours.

> **Conclusion.** La solution est $y(x) = \boxed{3\mathrm{e}^{-\frac{x-\frac{1}{2}}{2}}}$, soit [code]3*exp(-(x-1/2)/2)[/code].`,
    r`**Étape 1 — Déterminer la solution.**
Ici $a = 2$, $x_0 = 1$ et $y_0 = 1$. La formule $y(x) = y_0\mathrm{e}^{a(x-x_0)}$ donne $y(x) = \mathrm{e}^{2(x-1)}$.

**Étape 2 — Évaluer en $x = 1 + \ln 3$.**
$y(1 + \ln 3) = \mathrm{e}^{2(1 + \ln 3 - 1)} = \mathrm{e}^{2\ln 3} = \left(\mathrm{e}^{\ln 3}\right)^{2} = 3^{2} = 9$.

**Étape 3 — Contrôler.**
La solution vérifie $y(1) = \mathrm{e}^{0} = 1$ et $y'(x) = 2\mathrm{e}^{2(x-1)} = 2y(x)$. L'exposant $2(1 + \ln 3 - 1)$ se simplifie bien en $2\ln 3$.

> **Conclusion.** On obtient $y(1 + \ln 3) = \boxed{9}$.`,
    r`**Étape 1 — Exprimer $f$ et $g$.**
Pour $f$ : $f(0) = 1$ et $a = 2$ donnent $f(x) = \mathrm{e}^{2x}$. Pour $g$ : $g(1) = 1$ donne $g(x) = \mathrm{e}^{2(x-1)}$.

**Étape 2 — Calculer le quotient.**
$f(2) = \mathrm{e}^{2\times 2} = \mathrm{e}^{4}$ et $g(2) = \mathrm{e}^{2(2-1)} = \mathrm{e}^{2}$, donc $\dfrac{f(2)}{g(2)} = \dfrac{\mathrm{e}^{4}}{\mathrm{e}^{2}} = \mathrm{e}^{4-2} = \mathrm{e}^{2}$, proposition B.

**Étape 3 — Écarter les distracteurs.**
La proposition A correspondrait à $f = g$ ; la proposition C à $f(2)$ seul ; la proposition D à $\mathrm{e}^{3}$, obtenu en prenant $g(2) = \mathrm{e}$ au lieu de $\mathrm{e}^{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{2}$ ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La masse $m$ est solution de $y' = ay$ avec $a = -\lambda$ et la condition initiale $m(0) = 8$. Donc $m(t) = 8\mathrm{e}^{-\lambda t}$ pour tout $t \ge 0$ : la proposition A est vraie.

**Étape 2 — Utiliser la demi-vie.**
Pour $t = 5730$, $\lambda t = \ln 2$, donc $m(5730) = 8\mathrm{e}^{-\ln 2} = 8\times\dfrac{1}{2} = 4$ g. Il reste $4$ g et non $2$ g : la proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
Comme $m'(t) = -\lambda m(t)$, on a $m'(0) = -\lambda m(0) = -8\lambda$ : C est vraie. Enfin $m(11460) = 8\mathrm{e}^{-2\ln 2} = 8\times\dfrac{1}{4} = 2$ g : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Exprimer $f$ et $g$ en fonction de $a$.**
Comme $f(0) = 1$, on a $f(x) = \mathrm{e}^{ax}$. Comme $g(1) = 1$, on a $g(x) = \mathrm{e}^{a(x-1)}$.

**Étape 2 — Traduire l'égalité $f(2) = g(2)$.**
On a $f(2) = \mathrm{e}^{2a}$ et $g(2) = \mathrm{e}^{a(2-1)} = \mathrm{e}^{a}$. Ainsi $\mathrm{e}^{2a} = \mathrm{e}^{a}$, soit $\mathrm{e}^{2a} - \mathrm{e}^{a} = 0$, c'est-à-dire $\mathrm{e}^{a}\left(\mathrm{e}^{a} - 1\right) = 0$.

**Étape 3 — Résoudre et vérifier.**
Comme $\mathrm{e}^{a} > 0$, on obtient $\mathrm{e}^{a} = 1$, donc $a = 0$. Pour $a = 0$, $f = g$ est la fonction constante égale à $1$ sur $\mathbb{R}$, qui vérifie bien $f(2) = g(2) = 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $a = 0$ ».`,
  ],
  "tle-equations-differentielles-ay-s3": [
    r`**Étape 1 — Identifier le coefficient $a$.**
L'équation $y' = -5y$ est déjà de la forme $y' = ay$ avec $a = -5$.

**Étape 2 — Appliquer le cours.**
Les solutions de $y' = ay$ sont les fonctions $y(x) = C\mathrm{e}^{ax}$ où $C$ est un réel quelconque. Ici, $y(x) = C\mathrm{e}^{-5x}$ avec $C\in\mathbb{R}$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
A correspond à $a = 5$ au lieu de $-5$. Pour C, $y(x) = -5C\mathrm{e}^{x}$ donne $y'(x) = -5C\mathrm{e}^{x}$, alors que $-5y(x) = 25C\mathrm{e}^{x}$ : ce n'est pas solution. Pour D, $y'(x) = C\mathrm{e}^{x}$ tandis que $-5y(x) = -5C\mathrm{e}^{x} + 25$ : ce n'est pas solution non plus.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = C\mathrm{e}^{-5x}$ avec $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Relier $C$ à la valeur en $0$.**
Pour $y(x) = C\mathrm{e}^{4x}$, on évalue en $x = 0$ : $y(0) = C\mathrm{e}^{0} = C\times 1 = C$. La constante $C$ est donc exactement la valeur initiale $y(0)$.

**Étape 2 — Utiliser la condition $f(0) = 5$.**
On a $f(0) = C\mathrm{e}^{4\times 0} = C$, donc $C = 5$. Ainsi $f(x) = 5\mathrm{e}^{4x}$.

**Étape 3 — Vérifier.**
$f(0) = 5\mathrm{e}^{0} = 5$ et $f'(x) = 5\times 4\mathrm{e}^{4x} = 4f(x)$. La solution trouvée convient bien.

> **Conclusion.** La constante vaut $\boxed{5}$.`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $y' = ay$ avec $a = \ln 2$, les solutions sont $y(x) = C\mathrm{e}^{(\ln 2)x} = C\,2^{x}$, car $\mathrm{e}^{(\ln 2)x} = 2^{x}$ pour tout réel $x$.

**Étape 2 — Calculer $y(x+1)$.**
$$y(x+1) = C\,2^{x+1} = C\,2^{x}\times 2 = 2\,y(x).$$
On retrouve aussi la formule du cours : $y(x+1) = \mathrm{e}^{a}y(x) = \mathrm{e}^{\ln 2}y(x) = 2\,y(x)$.

**Étape 3 — Interpréter.**
Quand $x$ augmente de $1$, la valeur de $y$ est donc multipliée par $2$ : la solution double à chaque unité.

> **Conclusion.** La réponse est « 2 » : en une unité, la valeur de $y(x)$ est multipliée par 2.`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 0{,}5y$ est de la forme $y' = ay$ avec $a = 0{,}5$. Ses solutions sont donc $y(x) = C\mathrm{e}^{0{,}5x}$, où $C\in\mathbb{R}$.

**Étape 2 — Déterminer $C$ avec $f(0) = 4$.**
On a $f(0) = C\mathrm{e}^{0{,}5\times 0} = C$. La condition $f(0) = 4$ donne donc $C = 4$, et
$$f(x) = 4\mathrm{e}^{0{,}5x}.$$

**Étape 3 — Vérifier en dérivant.**
$f'(x) = 4\times 0{,}5\,\mathrm{e}^{0{,}5x} = 2\mathrm{e}^{0{,}5x}$ et $0{,}5\,f(x) = 0{,}5\times 4\mathrm{e}^{0{,}5x} = 2\mathrm{e}^{0{,}5x}$. On a bien $f' = 0{,}5f$ et $f(0) = 4$.

> **Conclusion.** La solution cherchée est $\boxed{f(x) = 4\mathrm{e}^{0{,}5x}}$, soit [code]4*exp(0.5*x)[/code].`,
    r`**Étape 1 — Traduire l'équation.**
Dire que $y$ est solution de $y' = ay$ signifie que, pour tout réel $x$, $y'(x) = a\,y(x)$. Comme $y$ est non nulle, $y(x)\neq 0$ pour tout $x$ : on peut diviser par $y(x)$.

**Étape 2 — Isoler $a$.**
$$y'(x) = a\,y(x) \iff \frac{y'(x)}{y(x)} = a.$$
Le coefficient $a$ est le taux de variation instantané relatif de $y$ : c'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
A donne l'inverse du quotient : pour $y(x) = \mathrm{e}^{2x}$, $y'/y = 2$ alors que $y/y' = 1/2$. B n'est pas constant : pour $y(x) = \mathrm{e}^{2x}$, $y' - y = \mathrm{e}^{2x}\neq 2$. D dépend de $x$ : pour $y(x) = \mathrm{e}^{2x}$, $y\,y' = 2\mathrm{e}^{4x}\neq 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{y'(x)}{y(x)}$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay$.**
On isole $y'$ : $y' + 2y = 0$ équivaut à $y' = -2y$. On reconnaît $y' = ay$ avec $a = -2$ (attention au signe).

**Étape 2 — Écrire la solution et utiliser $f(0) = 3$.**
Les solutions sont $y(x) = C\mathrm{e}^{-2x}$. Or $f(0) = C\mathrm{e}^{0} = C$, donc $C = 3$ et
$$f(x) = 3\mathrm{e}^{-2x}.$$

**Étape 3 — Calculer $f(1)$ et arrondir.**
$f(1) = 3\mathrm{e}^{-2\times 1} = 3\mathrm{e}^{-2}$. Or $\mathrm{e}^{-2}\approx 0{,}135336$, donc $f(1)\approx 3\times 0{,}135336 \approx 0{,}4060$. L'arrondi au centième est $0{,}41$.

> **Conclusion.** On obtient $f(1)\approx\boxed{0{,}41}$ (arrondi au centième).`,
    r`**Étape 1 — Analyser la constante $C$.**
Pour deux solutions $y_1 = C_1\mathrm{e}^{ax}$ et $y_2 = C_2\mathrm{e}^{ax}$ avec $C_1\neq 0$, on a $y_2 = \dfrac{C_2}{C_1}\,y_1$ : les courbes se déduisent par affinité verticale, donc A est vraie. La constante $C$ est un réel quelconque, positif, nul ou négatif : C est fausse.

**Étape 2 — Étudier le signe et le cas $C = 0$.**
Comme $\mathrm{e}^{ax} > 0$ pour tout réel $x$, le signe de $C\mathrm{e}^{ax}$ est celui de $C$. Si $C\neq 0$, la fonction ne s'annule jamais et garde un signe constant : B est vraie. Pour $C = 0$, $y(x) = 0$ pour tout $x$ : c'est la fonction nulle, D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Déterminer la solution $f$.**
L'équation $y' = 3y$ a pour coefficient $a = 3$. Ses solutions sont $y(x) = C\mathrm{e}^{3x}$. La condition $f(0) = 2$ donne $C\mathrm{e}^{0} = C = 2$, donc
$$f(x) = 2\mathrm{e}^{3x}.$$

**Étape 2 — Remplacer $x$ par $x+1$.**
$$f(x+1) = 2\mathrm{e}^{3(x+1)} = 2\mathrm{e}^{3x+3} = 2\mathrm{e}^{3}\mathrm{e}^{3x}.$$

**Étape 3 — Contrôler avec la formule du cours.**
Pour $a = 3$, on sait que $f(x+1) = \mathrm{e}^{3}f(x)$. Or $2\mathrm{e}^{3}\mathrm{e}^{3x} = \mathrm{e}^{3}\times 2\mathrm{e}^{3x} = \mathrm{e}^{3}f(x)$ : le résultat est cohérent. Pour $x = 0$, on obtient $f(1) = 2\mathrm{e}^{3}$, ce qui est bien $\mathrm{e}^{3}f(0)$.

> **Conclusion.** On a $\boxed{f(x+1) = 2\mathrm{e}^{3(x+1)}}$, soit [code]2*exp(3*(x+1))[/code].`,
    r`**Étape 1 — Expliciter la solution $f$.**
Ici $a = -0{,}2$. Les solutions sont $y(x) = C\mathrm{e}^{-0{,}2x}$ et $f(0) = C = 50$, donc $f(x) = 50\mathrm{e}^{-0{,}2x}$.

**Étape 2 — Étudier les variations et la limite.**
$f'(x) = 50\times(-0{,}2)\mathrm{e}^{-0{,}2x} = -10\mathrm{e}^{-0{,}2x} < 0$ : $f$ est strictement décroissante sur $\mathbb{R}$. De plus, $\lim_{x\to+\infty}\mathrm{e}^{-0{,}2x} = 0$, donc $\lim_{x\to+\infty}f(x) = 0$. La proposition A est vraie et B est fausse.

**Étape 3 — Écarter C et D.**
Comme $C = 50\neq 0$, on a $f(x) > 0$ pour tout réel $x$ : la courbe ne coupe jamais l'axe des abscisses, donc C est fausse. Enfin $f(1) = 50\mathrm{e}^{-0{,}2}\approx 40{,}9\neq 50$, donc $f$ n'est pas constante : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement décroissante sur $\mathbb{R}$ et $\lim_{x\to+\infty} f(x) = 0$ ».`,
    r`**Étape 1 — Relier $y(x+1)$ à $y(x)$.**
Pour $y' = ay$ avec $a = 0{,}08$, les solutions sont $y(x) = C\mathrm{e}^{0{,}08x}$. Alors
$$y(x+1) = C\mathrm{e}^{0{,}08(x+1)} = \mathrm{e}^{0{,}08}\,C\mathrm{e}^{0{,}08x} = \mathrm{e}^{0{,}08}\,y(x).$$
En une unité, la valeur est donc multipliée par $\mathrm{e}^{0{,}08}$.

**Étape 2 — Calculer le coefficient multiplicateur.**
$\mathrm{e}^{0{,}08}\approx 1{,}083287$. Multiplier par $1{,}083287$ revient à ajouter $0{,}083287$ fois la valeur initiale, soit une hausse d'environ $8{,}3287\,\%$.

**Étape 3 — Arrondir et interpréter.**
L'arrondi au centième est $8{,}33\,\%$. Cette hausse dépasse légèrement $8\,\%$, car la croissance se compose en continu sur toute l'unité.

> **Conclusion.** La valeur augmente d'environ $\boxed{8{,}33}$ pour cent en une unité.`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 2y$ est de la forme $y' = ay$ avec $a = 2$. Ses solutions sont $y(x) = C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Traduire la condition $f(1) = 3$.**
On a $f(1) = C\mathrm{e}^{2\times 1} = C\mathrm{e}^{2}$. La condition donne $C\mathrm{e}^{2} = 3$, donc $C = 3\mathrm{e}^{-2}$ (et non $C = 3$, car le point de départ est $x_0 = 1\neq 0$).

**Étape 3 — Conclure et vérifier.**
$$f(x) = 3\mathrm{e}^{-2}\mathrm{e}^{2x} = 3\mathrm{e}^{2x-2} = 3\mathrm{e}^{2(x-1)}.$$
On contrôle : $f(1) = 3\mathrm{e}^{0} = 3$ et $f'(x) = 6\mathrm{e}^{2x-2} = 2f(x)$.

> **Conclusion.** La solution est $\boxed{f(x) = 3\mathrm{e}^{2x-2}}$, soit [code]3*exp(2*x-2)[/code].`,
    r`**Étape 1 — Expliciter $f(n)$ pour $n$ entier.**
Pour $a = \ln 2$, on a $\mathrm{e}^{ax} = 2^{x}$. Les solutions sont $y(x) = C\,2^{x}$ et $f(0) = 3$ donne $C = 3$, donc $f(x) = 3\times 2^{x}$. En particulier, pour tout entier naturel $n$, $f(n) = 3\times 2^{n}$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $n$ tel que $3\times 2^{n}\ge 100$, c'est-à-dire $2^{n}\ge \dfrac{100}{3}\approx 33{,}3$. Or $2^{4} = 16$, $2^{5} = 32$ et $2^{6} = 64$. Comme $32 < 33{,}3 \le 64$, le plus petit entier qui convient est $n = 6$.

**Étape 3 — Vérifier directement.**
$f(5) = 3\times 32 = 96 < 100$ et $f(6) = 3\times 64 = 192\ge 100$. La valeur $n = 6$ est donc bien la plus petite.

> **Conclusion.** La réponse est « 6 » : $f(5) = 96 < 100$ tandis que $f(6) = 192\ge 100$.`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = -2y$ a pour coefficient $a = -2$. Ses solutions sont $y(x) = C\mathrm{e}^{-2x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition $f(2) = 4$.**
On a $f(2) = C\mathrm{e}^{-2\times 2} = C\mathrm{e}^{-4}$. Donc $C\mathrm{e}^{-4} = 4$, d'où $C = 4\mathrm{e}^{4}$ : la constante n'est pas $4$, car le point de départ est $x_0 = 2$.

**Étape 3 — Conclure et vérifier.**
$$f(x) = 4\mathrm{e}^{4}\mathrm{e}^{-2x} = 4\mathrm{e}^{-2x+4} = 4\mathrm{e}^{-2(x-2)}.$$
On vérifie : $f(2) = 4\mathrm{e}^{0} = 4$ et $f'(x) = -2\times 4\mathrm{e}^{-2(x-2)} = -2f(x)$. La proposition D est donc vraie. A donne $f(2) = 4\mathrm{e}^{-4}\neq 4$ ; B donne $f(2) = 4\mathrm{e}^{-8}\neq 4$ ; C vérifie $y' = 2y$ et non $y' = -2y$.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x) = 4\mathrm{e}^{-2(x-2)}$ ».`,
    r`**Étape 1 — Écrire $f(x)$.**
Les solutions de $y' = ay$ sont $y(x) = C\mathrm{e}^{ax}$. La condition $f(0) = 5$ donne $C = 5$, donc $f(x) = 5\mathrm{e}^{ax}$.

**Étape 2 — Exploiter $f(2) = 45$.**
On a $f(2) = 5\mathrm{e}^{2a} = 45$, donc $\mathrm{e}^{2a} = \dfrac{45}{5} = 9$. Or $\mathrm{e}^{2a} = \left(\mathrm{e}^{a}\right)^{2}$.

**Étape 3 — Résoudre et vérifier.**
L'équation $\left(\mathrm{e}^{a}\right)^{2} = 9$ donne $\mathrm{e}^{a} = 3$ ou $\mathrm{e}^{a} = -3$. Comme $\mathrm{e}^{a} > 0$ pour tout réel $a$, on a nécessairement $\mathrm{e}^{a} = 3$. On contrôle : $f(x) = 5\times 3^{x}$ convient, car $f(0) = 5$ et $f(2) = 5\times 9 = 45$. En une unité, la valeur est multipliée par $3$.

> **Conclusion.** Le facteur multiplicatif vaut $\boxed{3}$, c'est-à-dire $\mathrm{e}^{a} = 3$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Comme $y(x) = C\mathrm{e}^{ax}$ avec $C\neq 0$, on a $y(x)\neq 0$ et $y'(x) = aC\mathrm{e}^{ax}$, donc $\dfrac{y'(x)}{y(x)} = \dfrac{aC\mathrm{e}^{ax}}{C\mathrm{e}^{ax}} = a$ : A est vraie. De plus, $y(x+1) = C\mathrm{e}^{a(x+1)} = \mathrm{e}^{a}y(x)$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $a < 0$ et $C < 0$, alors $y'(x) = aC\mathrm{e}^{ax} > 0$ pour tout réel $x$ : $y$ est strictement croissante. De plus, $\lim_{x\to+\infty}\mathrm{e}^{ax} = 0$, donc $\lim_{x\to+\infty}y(x) = 0$. C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $C = -3$ et $a = 2$, $y(x) = -3\mathrm{e}^{2x} < 0$ pour tout réel $x$ : la fonction ne s'annule jamais et ne change pas de signe. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Déterminer $f(x)$.**
L'équation $y' = -2y$ a pour coefficient $a = -2$. Ses solutions sont $y(x) = C\mathrm{e}^{-2x}$ et $f(0) = C = 3$, donc
$$f(x) = 3\mathrm{e}^{-2x}.$$

**Étape 2 — Élever au carré.**
Pour tout réel $x$,
$$f(x)^{2} = \left(3\mathrm{e}^{-2x}\right)^{2} = 3^{2}\times\left(\mathrm{e}^{-2x}\right)^{2} = 9\,\mathrm{e}^{-4x}.$$
En effet, $\left(\mathrm{e}^{u}\right)^{2} = \mathrm{e}^{2u}$ avec $u = -2x$.

**Étape 3 — Vérifier.**
$f(0)^{2} = 3^{2} = 9$ et la formule donne $9\mathrm{e}^{0} = 9$. La fonction $g(x) = f(x)^{2} = 9\mathrm{e}^{-4x}$ vérifie aussi $g' = -4g$ : élever une solution de $y' = -2y$ au carré donne une solution de $y' = -4y$.

> **Conclusion.** On obtient $\boxed{f(x)^{2} = 9\mathrm{e}^{-4x}}$, soit [code]9*exp(-4*x)[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Soient $f(x) = C_1\mathrm{e}^{ax}$ et $g(x) = C_2\mathrm{e}^{ax}$ deux solutions non nulles ($C_1\neq 0$, $C_2\neq 0$). En posant $k = \dfrac{C_2}{C_1}$, on obtient $g(x) = k\,f(x)$ : les courbes se déduisent par affinité verticale. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Si $y$ est solution, $h = y + 1$ vérifie $h'(x) = a\,y(x)$ alors que $a\,h(x) = a\,y(x) + a$. Comme $a\neq 0$, $h'\neq ah$ : B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
$y' + 3y = 0$ s'écrit $y' = -3y$, donc $a = -3$ et les solutions sont $C\mathrm{e}^{-3x}$ : C est vraie. Pour $h(x) = \mathrm{e}^{ax} + 2$, $h'(x) = a\mathrm{e}^{ax}$ et $a\,h(x) = a\mathrm{e}^{ax} + 2a$ diffèrent car $a\neq 0$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Écrire la condition de doublement.**
Soit $y(x) = C\mathrm{e}^{ax}$ avec $C\neq 0$. La condition $y(x+T) = 2\,y(x)$ donne, pour tout réel $x$ :
$$C\mathrm{e}^{a(x+T)} = 2C\mathrm{e}^{ax} \iff \mathrm{e}^{aT}\,\mathrm{e}^{ax} = 2\,\mathrm{e}^{ax} \iff \mathrm{e}^{aT} = 2.$$

**Étape 2 — Résoudre en $T$.**
Comme $\mathrm{e}^{aT} = 2 > 0$, on applique $\ln$ : $aT = \ln 2$. Puisque $a > 0$, on divise par $a$ et on obtient $T = \dfrac{\ln 2}{a}$. La proposition C est donc vraie.

**Étape 3 — Écarter les distracteurs et vérifier.**
A est l'inverse de la bonne expression ; B donnerait $\mathrm{e}^{aT} = \mathrm{e}^{2}\neq 2$ ; D divise par $2$ sans raison. Pour $a = \ln 2$, la valeur double en une unité, ce que redonne $\dfrac{\ln 2}{a} = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $T = \dfrac{\ln 2}{a}$ ».`,
    r`**Étape 1 — Écrire la forme de $M(t)$.**
Les solutions de $M' = aM$ sont $M(t) = C\mathrm{e}^{at}$, avec $C = M(0)$ et $a < 0$. On a donc $M(5) = C\mathrm{e}^{5a} = 450$ et $M(15) = C\mathrm{e}^{15a} = 50$.

**Étape 2 — Former le rapport pour éliminer $C$.**
$$\frac{M(15)}{M(5)} = \frac{C\mathrm{e}^{15a}}{C\mathrm{e}^{5a}} = \mathrm{e}^{10a} = \frac{50}{450} = \frac{1}{9}.$$
Comme $\mathrm{e}^{10a} = \left(\mathrm{e}^{5a}\right)^{2}$ et $\mathrm{e}^{5a} > 0$, on obtient $\mathrm{e}^{5a} = \sqrt{\dfrac{1}{9}} = \dfrac{1}{3}$.

**Étape 3 — Calculer $M(0)$ et vérifier.**
De $M(5) = M(0)\mathrm{e}^{5a} = 450$, on tire $M(0) = 450\times 3 = 1350$. Vérification : $M(15) = 1350\times\left(\dfrac{1}{3}\right)^{3} = \dfrac{1350}{27} = 50$ et $M(5) = \dfrac{1350}{3} = 450$. La masse diminue bien car $a < 0$.

> **Conclusion.** La masse initiale est $M(0) = \boxed{1350}$ milligrammes.`,
    r`**Étape 1 — Expliciter la solution $f$.**
L'équation $y' = 2y$ a pour coefficient $a = 2$. Ses solutions sont $y(x) = C\mathrm{e}^{2x}$ et $f(0) = C = 1$, donc $f(x) = \mathrm{e}^{2x}$.

**Étape 2 — Calculer $u_n$.**
Pour tout entier naturel $n$, $f(n) = \mathrm{e}^{2n}$, donc
$$u_n = \ln\left(\mathrm{e}^{2n}\right) = 2n.$$
On a ainsi $u_0 = 0$, $u_1 = 2$ et $u_2 = 4$.

**Étape 3 — Reconnaître la nature de la suite.**
On a $u_{n+1} - u_n = 2(n+1) - 2n = 2$, différence constante : $(u_n)$ est arithmétique de raison $2$. Ce n'est pas une suite géométrique, car le quotient $u_{n+1}/u_n$ n'est pas constant (il vaut $2$ pour $n=1$ et $3/2$ pour $n=2$). La proposition A est vraie ; C et D confondent la raison avec $\mathrm{e}^{2}$ ou avec le facteur multiplicatif de $f(n)$.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ est arithmétique de raison $2$ ».`,
  ],
  "tle-equations-differentielles-ayb-s0": [
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $y' = 4y - 12$ est de la forme $y' = ay + b$ avec $a = 4$ et $b = -12$. Comme $a \neq 0$, elle admet une solution particulière constante $y_p(x) = k$.

**Étape 2 — Résoudre $0 = ak + b$.**
Une fonction constante vérifie $y_p' = 0$, donc $0 = 4k - 12$, soit $4k = 12$ et $k = 3$. On retrouve la formule $y_p(x) = -\frac{b}{a} = -\frac{-12}{4} = 3$.

**Étape 3 — Vérifier et écarter les distracteurs.**
On a $y_p' = 0$ et $4y_p - 12 = 12 - 12 = 0$. La proposition A est l'erreur de signe $\frac{b}{a} = -3$, la proposition C inverse $a$ et $b$, la proposition D oublie la division par $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay + b$.**
On isole $y'$ : $y' + 3y = 15$ équivaut à $y' = -3y + 15$. On reconnaît $a = -3$ et $b = 15$.

**Étape 2 — Appliquer la formule de la solution constante.**
Pour $a \neq 0$, la solution particulière constante est $y_p(x) = -\frac{b}{a} = -\frac{15}{-3} = 5$.

**Étape 3 — Vérifier.**
Pour $y(x) = 5$, on a $y' = 0$ et $y' + 3y = 0 + 3 \times 5 = 15$ : l'équation est bien vérifiée.

> **Conclusion.** La solution particulière constante vaut $\boxed{5}$.`,
    r`**Étape 1 — Écrire la forme $y' = ay + b$.**
L'équation $y' = -4y$ s'écrit $y' = -4y + 0$, donc $a = -4$ et $b = 0$. Comme $a \neq 0$, il existe une unique solution constante $y_p(x) = -\frac{b}{a}$.

**Étape 2 — Calculer la solution constante.**
On obtient $y_p(x) = -\frac{0}{-4} = 0$. La fonction nulle est donc la solution particulière constante.

**Étape 3 — Vérifier.**
Si $y(x) = 0$ pour tout $x$, alors $y' = 0$ et $-4y = 0$ : l'égalité $y' = -4y$ est vérifiée. Toute autre constante $k$ donnerait $0 = -4k$, donc $k = 0$.

> **Conclusion.** La solution particulière constante de l'équation est la fonction nulle, de valeur « 0 ».`,
    r`**Étape 1 — Reconnaître les coefficients.**
L'équation $y' = 3y + b$ est de la forme $y' = ay + b_0$ avec $a = 3$ (non nul) et le terme constant $b_0 = b$.

**Étape 2 — Chercher une solution constante.**
Si $y_p(x) = k$ est constant, alors $y_p' = 0$ et l'équation devient $0 = 3k + b$. On en déduit $3k = -b$, puis $k = -\frac{b}{3}$.

**Étape 3 — Contrôler sur un exemple.**
Pour $b = 6$, la formule donne $y_p = -\frac{6}{3} = -2$. En effet, pour $y' = 3y + 6$, on a $3 \times (-2) + 6 = 0 = y_p'$. La formule $y_p(x) = -\frac{b}{a}$ est bien vérifiée.

> **Conclusion.** La solution particulière constante est $y_p(x) = \boxed{-\dfrac{b}{3}}$, soit [code]-b/3[/code].`,
    r`**Étape 1 — Traduire la condition.**
La fonction constante $y(x) = 2$ vérifie $y' = 0$. Elle est solution de $y' = ay + b$ si et seulement si $0 = a \times 2 + b$, c'est-à-dire $2a + b = 0$.

**Étape 2 — Tester chaque proposition.**
A : $2 \times 3 + 6 = 12 \neq 0$. B : $2 \times (-3) - 6 = -12 \neq 0$. C : $2 \times 2 - 3 = 1 \neq 0$. D : $2 \times 3 - 6 = 0$ : la condition est vérifiée.

**Étape 3 — Vérifier directement.**
Pour $y(x) = 2$ et l'équation $y' = 3y - 6$, on a $y' = 0$ et $3y - 6 = 6 - 6 = 0$. Seule l'équation de la proposition D convient ; les équilibres des autres valent respectivement $-2$, $-2$ et $\frac{3}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « $y' = 3y - 6$ ».`,
    r`**Étape 1 — Isoler $y'$.**
L'équation $2y' - 6y + 9 = 0$ donne $2y' = 6y - 9$, puis en divisant par $2$ : $y' = 3y - \frac{9}{2}$. On a donc $a = 3$ et $b = -\frac{9}{2}$.

**Étape 2 — Calculer la solution constante.**
Comme $a \neq 0$, la solution particulière constante est $y_p(x) = -\frac{b}{a} = -\frac{-9/2}{3} = \frac{9}{6} = \frac{3}{2} = 1{,}5$.

**Étape 3 — Vérifier.**
Pour $y(x) = 1{,}5$, on a $y' = 0$ et $2y' - 6y + 9 = 0 - 6 \times 1{,}5 + 9 = -9 + 9 = 0$. La valeur $1{,}5$ convient.

> **Conclusion.** La solution particulière constante vaut $\boxed{1.5}$.`,
    r`**Étape 1 — Résoudre $0 = ak + b$.**
Pour $y_p(x) = k$ constante, $y_p' = 0$, donc $0 = ak + b$. Comme $a \neq 0$, l'unique solution est $k = -\frac{b}{a}$ : A est vraie.

**Étape 2 — Interpréter l'équilibre et la non-unicité.**
Si $y$ prend la valeur $-\frac{b}{a}$, alors $y' = a\left(-\frac{b}{a}\right) + b = 0$ : $y$ y reste, donc B est vraie. La fonction $y(x) = -\frac{b}{a} + e^{ax}$ vérifie $y' = ae^{ax} = ay + b$ : c'est une solution, donc C est fausse et D est vraie.

> **Conclusion.** La proposition A est vraie (« L'équation admet toujours une unique solution constante $y_p(x) = -\frac{b}{a}$. »), la proposition B est vraie (« La valeur $-\frac{b}{a}$ est l'équilibre : si $y$ prend cette valeur, il y reste. ») et la proposition D est vraie (« Une solution particulière est une solution explicite de l'équation complète, et il n'y a pas unicité. ») ; la proposition C est fausse.`,
    r`**Étape 1 — Reconnaître le cas $a = 0$.**
L'équation $y' = -2$ est du type $y' = b$ avec $a = 0$ et $b = -2$. Ses solutions sur $\mathbb{R}$ sont donc les fonctions affines $y(x) = bx + C = -2x + C$, où $C \in \mathbb{R}$.

**Étape 2 — Déterminer la constante $C$.**
La condition $y(0) = 5$ donne $y(0) = -2 \times 0 + C = C$, donc $C = 5$. La solution cherchée est $y(x) = -2x + 5$.

**Étape 3 — Vérifier.**
On a $y'(x) = -2$, ce qui correspond bien à $b = -2$, et $y(0) = -2 \times 0 + 5 = 5$.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{-2x+5}$, soit [code]-2*x+5[/code].`,
    r`**Étape 1 — Condition d'existence d'une solution constante.**
Si $y(x) = k$ est constante, alors $y' = 0$. Elle est solution de $y' = ay + b$ si et seulement si $0 = ak + b$.

**Étape 2 — Traiter chaque équation.**
Pour A, $y' = 7$ correspond à $a = 0$ et $b = 7$ : la condition devient $0 = 7$, impossible, donc aucune solution constante. Pour B, $y' = 2y$ donne $0 = 2k$, soit $k = 0$. Pour C, $y' = -y + 4$ donne $k = 4$. Pour D, $y' = 3y - 3$ donne $k = 1$.

**Étape 3 — Conclure.**
Les équations B, C et D ont respectivement pour solutions constantes $0$, $4$ et $1$. Seule l'équation A, du type $y' = b$ avec $b \neq 0$, n'admet aucune solution constante.

> **Conclusion.** La bonne réponse est la proposition A : « $y' = 7$ ».`,
    r`**Étape 1 — Regrouper les termes en $y$.**
L'équation $y' + 4y = 2y - 9$ donne $y' = 2y - 4y - 9$, soit $y' = -2y - 9$. On identifie $a = -2$ et $b = -9$.

**Étape 2 — Calculer la solution constante.**
La solution particulière constante est $y_p(x) = -\frac{b}{a} = -\frac{-9}{-2} = -\frac{9}{2} = -4{,}5$.

**Étape 3 — Vérifier dans l'équation de départ.**
Pour $y(x) = -4{,}5$, on a $y' = 0$. Le membre de gauche vaut $y' + 4y = 0 + 4 \times (-4{,}5) = -18$ et le membre de droite vaut $2y - 9 = -9 - 9 = -18$. L'égalité est vérifiée.

> **Conclusion.** La solution particulière constante vaut $\boxed{-4.5}$.`,
    r`**Étape 1 — Traduire la condition.**
La fonction $y(x) = -3$ est constante, donc $y' = 0$. Elle est solution de $y' = 2y + m$ si et seulement si $0 = 2 \times (-3) + m$, soit $0 = -6 + m$.

**Étape 2 — Résoudre.**
On obtient $m = 6$. Avec cette valeur, l'équation est $y' = 2y + 6$ et son équilibre vaut $-\frac{6}{2} = -3$, ce qui correspond bien à la fonction constante $y(x) = -3$.

**Étape 3 — Écarter les distracteurs.**
Avec $m = -6$, l'équation $y' = 2y - 6$ a pour équilibre $3$. Avec $m = 3$, la condition donne $2 \times (-3) + 3 = -3 \neq 0$. La proposition D oublie que $y' = 0$ pour une fonction constante. Seule la valeur $m = 6$ convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m = 6$ ».`,
    r`**Étape 1 — Calculer l'équilibre.**
L'équation $y' = -3y + 12$ est de la forme $y' = ay + b$ avec $a = -3$ et $b = 12$. Son équilibre vaut $-\frac{b}{a} = -\frac{12}{-3} = 4$, associé à la fonction constante $y_0(x) = 4$.

**Étape 2 — Utiliser la propriété d'équilibre.**
La solution $y$ vérifie $y(0) = 4$, c'est-à-dire qu'elle prend la valeur d'équilibre à l'instant $0$. Or, si $y$ prend la valeur $-\frac{b}{a}$, il y reste : $y$ est donc constamment égale à $4$ sur $\mathbb{R}$.

**Étape 3 — Conclure pour $x = 10$.**
On a ainsi $y(x) = 4$ pour tout réel $x$, en particulier $y(10) = 4$. On vérifie que la fonction constante $4$ est solution : $y' = 0$ et $-3 \times 4 + 12 = 0$.

> **Conclusion.** Pour tout réel $x$, $y(x) = 4$, donc $y(10) = \boxed{4}$, réponse « 4 ».`,
    r`**Étape 1 — Calculer la dérivée de la fonction proposée.**
Pour $y(x) = 2 + e^{4x}$, on a $y'(x) = 4e^{4x}$. Le membre de droite de $y' = 4y - 8$ vaut $4(2 + e^{4x}) - 8 = 8 + 4e^{4x} - 8 = 4e^{4x}$. Les deux membres coïncident : D est correcte.

**Étape 2 — Écarter les autres propositions.**
Pour A, $y' = 2e^{2x}$ alors que $4y - 8 = 4e^{2x}$ : non. Pour B, $y' = 4e^{4x}$ alors que $4y - 8 = 8 + 4e^{4x}$ : non. Pour C, $y' = 4$ alors que $4y - 8 = 16x$ : non.

**Étape 3 — Interpréter.**
La solution constante $y_0(x) = 2$ n'est pas la seule solution : $y(x) = 2 + e^{4x}$ en est une autre, ce qui illustre la non-unicité des solutions d'une équation différentielle.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x) = 2 + e^{4x}$ ».`,
    r`**Étape 1 — Exploiter la solution constante.**
La fonction constante $y(x) = 5$ est solution de $y' = ay + b$ avec $a \neq 0$, donc son équilibre est $5$ : $5 = -\frac{b}{a}$, soit $b = -5a$.

**Étape 2 — Utiliser la seconde condition.**
On sait que $a + b = 12$. En remplaçant $b$ par $-5a$ : $a - 5a = 12$, soit $-4a = 12$, d'où $a = -3$. On en déduit $b = -5 \times (-3) = 15$.

**Étape 3 — Vérifier.**
L'équation est $y' = -3y + 15$. Son équilibre vaut $-\frac{15}{-3} = 5$ et $a + b = -3 + 15 = 12$. Les deux conditions sont bien satisfaites.

> **Conclusion.** On obtient $a = \boxed{-3}$.`,
    r`**Étape 1 — Traduire les deux conditions.**
Pour $y(x) = bx + C$, on a $y(1) = b + C = 3$ et $y(3) = 3b + C = 11$. On obtient le système $\begin{cases} b + C = 3 \\ 3b + C = 11 \end{cases}$.

**Étape 2 — Résoudre le système.**
En soustrayant la première équation à la seconde : $(3b + C) - (b + C) = 11 - 3$, soit $2b = 8$ et $b = 4$. Puis $C = 3 - b = 3 - 4 = -1$. Ainsi $y(x) = 4x - 1$.

**Étape 3 — Vérifier.**
On a $y(1) = 4 - 1 = 3$, $y(3) = 12 - 1 = 11$ et $y'(x) = 4$ : les conditions sont respectées.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{4x-1}$, soit [code]4*x-1[/code].`,
    r`**Étape 1 — Remplacer $y$ par la fonction constante.**
Pour $y(x) = -2$, on a $y' = 0$. L'équation $(E_m) : y' = my + 2m$ devient $0 = m \times (-2) + 2m$, c'est-à-dire $0 = -2m + 2m = 0$.

**Étape 2 — Conclure pour toute valeur de $m$.**
L'égalité $0 = 0$ est vraie pour tout réel $m$, que $m$ soit nul ou non nul. Par exemple, pour $m = 2$, $(E_2)$ est $y' = 2y + 4$ d'équilibre $-\frac{4}{2} = -2$ ; pour $m = 0$, $(E_0)$ est $y' = 0$ et toute fonction constante, dont $y = -2$, est solution.

**Étape 3 — Écarter les distracteurs.**
Les propositions A, B et D restreignent à tort les valeurs de $m$ : $m = 2$ et $m = 0$ ne sont que deux cas particuliers parmi d'autres. La condition $0 = 0$ ne dépend pas de $m$.

> **Conclusion.** La bonne réponse est la proposition C : « Pour tout réel $m$ ».`,
    r`**Étape 1 — Traiter le cas $a = 0$.**
Si $a = 0$, l'équation devient $y' = b$. Pour $y(x) = k$ constante, $y' = 0$, donc elle est solution si et seulement si $0 = b$. Si $b = 0$, toute fonction constante convient : il y en a une infinité, donc A est fausse. Si $b \neq 0$, $0 = b$ est impossible : aucune solution constante, donc B est vraie.

**Étape 2 — Traiter le cas $a \neq 0$.**
Alors $0 = ak + b$ équivaut à $k = -\frac{b}{a}$, valeur unique : C est vraie. Si de plus $b = 0$, alors $k = 0$ : la solution constante est $y_p(x) = 0$ et non $a$ : D est fausse.

> **Conclusion.** La proposition B est vraie (« Si $a = 0$ et $b \neq 0$, l'équation $y' = b$ n'admet aucune solution constante. ») et la proposition C est vraie (« Si $a \neq 0$, l'équation $y' = ay + b$ admet une unique solution constante, égale à $-\frac{b}{a}$. ») ; la proposition A est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Exploiter la solution constante.**
La fonction constante $y_0(x) = 4$ est solution de $y' = ay + b$ avec $a \neq 0$, donc $4 = -\frac{b}{a}$, soit $b = -4a$.

**Étape 2 — Exploiter la seconde solution.**
Pour $y(x) = 4 + e^{2x}$, on a $y'(x) = 2e^{2x}$. Or $ay + b = a(4 + e^{2x}) + b = 4a + b + ae^{2x} = ae^{2x}$ puisque $4a + b = 0$. L'égalité $y' = ay + b$ donne donc $2e^{2x} = ae^{2x}$ pour tout réel $x$, d'où $a = 2$.

**Étape 3 — Calculer $b$ puis $a + b$.**
On a $b = -4a = -8$, donc $a + b = 2 - 8 = -6$. Vérification : pour $y' = 2y - 8$, la solution constante est $-\frac{-8}{2} = 4$ et $y = 4 + e^{2x}$ donne $y' = 2e^{2x} = 2(4 + e^{2x}) - 8$.

> **Conclusion.** On obtient $a + b = \boxed{-6}$.`,
    r`**Étape 1 — Identifier $a$ et $b$ pour $m \neq 2$.**
L'équation $(E_m) : y' = (m - 2)y + m^2 - 4$ est de la forme $y' = ay + b$ avec $a = m - 2$ et $b = m^2 - 4$. Pour $m \neq 2$, on a $a \neq 0$.

**Étape 2 — Calculer la solution constante.**
La solution particulière constante vaut $y_p(x) = -\frac{b}{a} = -\frac{m^2 - 4}{m - 2}$. Or $m^2 - 4 = (m - 2)(m + 2)$, donc en simplifiant par $m - 2 \neq 0$ : $y_p(x) = -(m + 2) = -m - 2$.

**Étape 3 — Vérifier et examiner $m = 2$.**
Pour $m = 3$, l'équation est $y' = y + 5$, d'équilibre $-5$, et la formule donne $-3 - 2 = -5$. Pour $m = 2$, l'équation devient $y' = 0$ : toute fonction constante est solution, la formule précédente ne s'applique pas.

> **Conclusion.** Pour $m \neq 2$, la solution particulière constante est $y_p(x) = \boxed{-m-2}$, soit [code]-m-2[/code].`,
    r`**Étape 1 — Calculer l'équilibre et vérifier A, B, C.**
L'équilibre vaut $-\frac{2}{-0{,}1} = 20$ : A est vraie. Pour $\theta = -20$, $\theta' = 0 \neq -0{,}1 \times (-20) + 2 = 4$ : B est fausse. L'équilibre $20$ est la valeur que $\theta$ ne quitte pas : si $\theta = 20$ à un instant, elle y reste, donc C est vraie.

**Étape 2 — Vérifier la fonction proposée en D.**
Pour $\theta(t) = 20 + 3e^{-0{,}1t}$, $\theta'(t) = -0{,}3e^{-0{,}1t}$ et $-0{,}1\theta(t) + 2 = -2 - 0{,}3e^{-0{,}1t} + 2 = -0{,}3e^{-0{,}1t}$ : D est vraie.

> **Conclusion.** La proposition A est vraie (« La température d'équilibre de l'objet est $20$ °C. »), la proposition C est vraie (« Si l'objet est à $20$ °C à un instant, il reste à $20$ °C ensuite. ») et la proposition D est vraie (« La fonction $\theta(t) = 20 + 3e^{-0{,}1t}$ est une solution de l'équation. ») ; la proposition B est fausse.`,
  ],
  "tle-equations-differentielles-ayb-s1": [
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $y' = 3y - 6$ est de la forme $y' = ay + b$ avec $a = 3$ et $b = -6$.

**Étape 2 — Appliquer la formule du cours.**
Les solutions sont $y(x) = C\mathrm{e}^{ax} - \frac{b}{a} = C\mathrm{e}^{3x} - \frac{-6}{3} = C\mathrm{e}^{3x} + 2$, avec $C \in \mathbb{R}$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $y(x) = C\mathrm{e}^{3x} + 2$ : $y'(x) = 3C\mathrm{e}^{3x}$ et $3y - 6 = 3C\mathrm{e}^{3x} + 6 - 6 = 3C\mathrm{e}^{3x}$. La proposition A utilise $b$ au lieu de $-\frac{b}{a}$, la proposition C prend $\frac{b}{a}$ sans le signe moins, la proposition D échange $a$ et $b$ dans l'exponentielle.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = C\mathrm{e}^{3x} + 2$, où $C \in \mathbb{R}$ ».`,
    r`**Étape 1 — Traduire « solution constante ».**
Si $y$ est constante, alors $y' = 0$ pour tout $x$. L'équation $y' = -4y + 12$ devient donc $0 = -4y + 12$.

**Étape 2 — Résoudre et reconnaître la formule.**
On a $4y = 12$, soit $y = 3$. On retrouve la solution particulière constante du cours : $y_p = -\frac{b}{a} = -\frac{12}{-4} = 3$.

**Étape 3 — Vérifier.**
La fonction constante $y_p(x) = 3$ a pour dérivée $0$, et $-4 \times 3 + 12 = -12 + 12 = 0$. Elle est bien solution, et c'est la seule solution constante.

> **Conclusion.** La solution constante de l'équation est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la solution générale.**
Ici $a = -5$ et $b = 10$, donc $-\frac{b}{a} = -\frac{10}{-5} = 2$. Les solutions sont $y(x) = C\mathrm{e}^{-5x} + 2$, avec $C \in \mathbb{R}$.

**Étape 2 — Calculer la limite en $+\infty$.**
Comme $a = -5 < 0$, on a $\lim_{x \to +\infty} \mathrm{e}^{-5x} = 0$, donc $\lim_{x \to +\infty} y(x) = 2$ pour toute constante $C$. C'est le comportement annoncé par le cours lorsque $a < 0$ : toutes les solutions tendent vers la solution constante $-b/a$.

**Étape 3 — Vérifier.**
La solution constante $y_p = 2$ vérifie $y_p' = 0$ et $-5 \times 2 + 10 = 0$.

> **Conclusion.** Toutes les solutions tendent vers « 2 » quand $x$ tend vers $+\infty$.`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $y' = 2y - 4$, on a $a = 2$ et $b = -4$, donc $-\frac{b}{a} = 2$. Les solutions sont $y(x) = C\mathrm{e}^{2x} + 2$, avec $C \in \mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
$f(0) = C\mathrm{e}^{0} + 2 = C + 2 = 5$, donc $C = 3$. Ainsi $f(x) = 3\mathrm{e}^{2x} + 2$.

**Étape 3 — Vérifier.**
$f'(x) = 6\mathrm{e}^{2x}$ et $2f(x) - 4 = 6\mathrm{e}^{2x} + 4 - 4 = 6\mathrm{e}^{2x}$. De plus $f(0) = 3 + 2 = 5$.

> **Conclusion.** On obtient $f(x) = \boxed{3\mathrm{e}^{2x} + 2}$, soit [code]3*exp(2*x)+2[/code].`,
    r`**Étape 1 — Résoudre l'équation sans condition.**
Ici $a = -2$ et $b = 8$, donc $-\frac{b}{a} = -\frac{8}{-2} = 4$. La solution générale est $y(x) = C\mathrm{e}^{-2x} + 4$.

**Étape 2 — Déterminer $C$.**
$f(0) = C\mathrm{e}^{0} + 4 = C + 4 = 1$, donc $C = -3$ et $f(x) = 4 - 3\mathrm{e}^{-2x}$.

**Étape 3 — Vérifier et écarter les distracteurs.**
$f'(x) = 6\mathrm{e}^{-2x}$ et $-2f(x) + 8 = -8 + 6\mathrm{e}^{-2x} + 8 = 6\mathrm{e}^{-2x}$. La proposition B correspond à $C = 3$, la proposition C échange $C$ et $y_p$, la proposition D utilise $\mathrm{e}^{2x}$ au lieu de $\mathrm{e}^{-2x}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x) = 4 - 3\mathrm{e}^{-2x}$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay + b$.**
On isole $2y'$ : $2y' = y + 6$, puis on divise par $2$ : $y' = \frac{1}{2}y + 3$. Ainsi $a = \frac{1}{2}$ et $b = 3$.

**Étape 2 — Retrouver la solution générale.**
La solution constante vaut $-\frac{b}{a} = -\frac{3}{1/2} = -6$, donc $y(x) = C\mathrm{e}^{\frac{x}{2}} - 6$, ce qui confirme la forme donnée.

**Étape 3 — Utiliser la condition initiale.**
$y(0) = C\mathrm{e}^{0} - 6 = C - 6 = 2$, d'où $C = 8$. La solution est $y(x) = 8\mathrm{e}^{\frac{x}{2}} - 6$.

**Étape 4 — Vérifier.**
$y'(x) = 4\mathrm{e}^{\frac{x}{2}}$, donc $2y' - y = 8\mathrm{e}^{\frac{x}{2}} - 8\mathrm{e}^{\frac{x}{2}} + 6 = 6$ et $y(0) = 8 - 6 = 2$.

> **Conclusion.** La constante vaut $\boxed{8}$.`,
    r`**Étape 1 — Étudier la solution constante.**
Ici $a = -3$ et $b = 6$, donc $-\frac{b}{a} = -\frac{6}{-3} = 2$. La fonction constante $y_p(x) = 2$ vérifie $y_p' = 0$ et $-3 \times 2 + 6 = 0$ : la proposition A est vraie.

**Étape 2 — Écrire la solution générale.**
Les solutions sont $y(x) = C\mathrm{e}^{-3x} + 2$, avec $C \in \mathbb{R}$ : la proposition B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
$y(0) = C + 2 = 6$ donne $C = 4$, donc $y(x) = 2 + 4\mathrm{e}^{-3x}$ et non $2 - 4\mathrm{e}^{-3x}$ : C est fausse. Comme $-3 < 0$ et $\mathrm{e}^{-3x} \to 0$ quand $x \to +\infty$, les solutions tendent vers $2$ et non vers $+\infty$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $y' = -y + 4$, on a $a = -1$ et $b = 4$, donc $-\frac{b}{a} = 4$. Les solutions sont $y(x) = C\mathrm{e}^{-x} + 4$, avec $C \in \mathbb{R}$.

**Étape 2 — Utiliser la condition $f(2) = 3$.**
$f(2) = C\mathrm{e}^{-2} + 4 = 3$, donc $C\mathrm{e}^{-2} = -1$ et $C = -\mathrm{e}^{2}$. Ainsi
$$f(x) = -\mathrm{e}^{2}\mathrm{e}^{-x} + 4 = 4 - \mathrm{e}^{2-x}.$$

**Étape 3 — Vérifier.**
$f'(x) = \mathrm{e}^{2-x}$ et $-f(x) + 4 = -4 + \mathrm{e}^{2-x} + 4 = \mathrm{e}^{2-x}$ ; de plus $f(2) = 4 - \mathrm{e}^{0} = 3$.

> **Conclusion.** On obtient $f(x) = \boxed{4 - \mathrm{e}^{2-x}}$, soit [code]4-exp(2-x)[/code].`,
    r`**Étape 1 — Calculer la dérivée de $f_k$.**
Pour $f_k(x) = \mathrm{e}^{2x} + k$, on a $f_k'(x) = 2\mathrm{e}^{2x}$ (la constante $k$ disparaît).

**Étape 2 — Écrire l'équation pour $k$.**
$f_k$ est solution si et seulement si, pour tout réel $x$,
$$2\mathrm{e}^{2x} = 2(\mathrm{e}^{2x} + k) - 6 = 2\mathrm{e}^{2x} + 2k - 6.$$
Après simplification, $2k - 6 = 0$, donc $k = 3$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Avec $k = 3$, $f_3(x) = \mathrm{e}^{2x} + 3$, $f_3'(x) = 2\mathrm{e}^{2x}$ et $2f_3(x) - 6 = 2\mathrm{e}^{2x} + 6 - 6 = 2\mathrm{e}^{2x}$. Les valeurs $k = 6$, $k = -6$ et $k = -3$ donnent $2k - 6 \ne 0$, donc A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $k = 3$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
Ici $a = 2$ et $b = -6$, donc $-\frac{b}{a} = 3$. La solution générale est $y(x) = C\mathrm{e}^{2x} + 3$.

**Étape 2 — Exploiter la condition en $\ln 2$.**
On sait que $\mathrm{e}^{2\ln 2} = \mathrm{e}^{\ln 4} = 4$. Ainsi
$$f(\ln 2) = 4C + 3 = 7,$$
d'où $4C = 4$ et $C = 1$. Donc $f(x) = \mathrm{e}^{2x} + 3$.

**Étape 3 — Calculer $f(0)$.**
$f(0) = \mathrm{e}^{0} + 3 = 1 + 3 = 4$.

**Étape 4 — Vérifier.**
$f'(x) = 2\mathrm{e}^{2x}$ et $2f(x) - 6 = 2\mathrm{e}^{2x} + 6 - 6 = 2\mathrm{e}^{2x}$ ; de plus $f(\ln 2) = 4 + 3 = 7$.

> **Conclusion.** On obtient $f(0) = \boxed{4}$.`,
    r`**Étape 1 — Écrire la forme des solutions.**
Les solutions de $y' = ay + b$ sont $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$, avec $C \in \mathbb{R}$.

**Étape 2 — Étudier la limite quand $x \to +\infty$.**
Comme $a > 0$, $\lim_{x \to +\infty} \mathrm{e}^{ax} = +\infty$. Si $C > 0$, alors $y(x) \to +\infty$ ; si $C < 0$, alors $y(x) \to -\infty$ ; si $C = 0$, la solution est constante. Les solutions non constantes s'éloignent donc de la solution constante $-\frac{b}{a}$.

**Étape 3 — Préciser ce qui se passe en $-\infty$.**
Quand $x \to -\infty$, $\mathrm{e}^{ax} \to 0$ et $y(x) \to -\frac{b}{a}$ : c'est en $-\infty$ que les solutions se rapprochent de l'équilibre.

> **Conclusion.** La réponse est « non » : lorsque $a > 0$, les solutions s'éloignent de la solution constante quand $x$ tend vers $+\infty$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La fonction $y_p = -\frac{b}{a}$ est constante, donc $y_p' = 0$. Pour $g = y - y_p$ :
$$g' = y' = ay + b = a(g + y_p) + b = ag + (a y_p + b).$$
Or $a y_p + b = a\left(-\frac{b}{a}\right) + b = -b + b = 0$, donc $g' = ag$ : A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Les solutions de $g' = ag$ sont les fonctions $x \mapsto C\mathrm{e}^{ax}$, avec $C \in \mathbb{R}$ : B est vraie. Avec $g = y + y_p$, on obtient $g' = a(g - y_p) + b = ag + 2b$, qui n'est pas $ag$ quand $b \ne 0$ : C est fausse.

**Étape 3 — Vérifier la réciproque, proposition D.**
Pour $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$ : $y'(x) = aC\mathrm{e}^{ax}$ et $ay(x) + b = aC\mathrm{e}^{ax} - b + b = aC\mathrm{e}^{ax}$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Déterminer $f$.**
Ici $a = 2$, $b = -6$, donc $-\frac{b}{a} = 3$ et $y(x) = C\mathrm{e}^{2x} + 3$. La condition $f(0) = 5$ donne $C + 3 = 5$, soit $C = 2$. Ainsi $f(x) = 2\mathrm{e}^{2x} + 3$ et $f'(x) = 4\mathrm{e}^{2x}$.

**Étape 2 — Traduire la condition sur la tangente.**
La tangente en $x_0$ est parallèle à la droite $y = 2x$ si et seulement si $f'(x_0) = 2$. Donc $4\mathrm{e}^{2x_0} = 2$, soit $\mathrm{e}^{2x_0} = \frac{1}{2}$, et donc $2\mathrm{e}^{2x_0} = 1$.

**Étape 3 — Calculer $f(x_0)$ et écarter les distracteurs.**
$f(x_0) = 2\mathrm{e}^{2x_0} + 3 = 1 + 3 = 4$. La proposition A confond $f(x_0)$ avec la pente $2$, la proposition B ajoute $\ln 2$ à tort, la proposition D utilise une abscisse fausse. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 2y + b$ a pour solutions $y(x) = C\mathrm{e}^{2x} - \frac{b}{2}$, avec $C \in \mathbb{R}$.

**Étape 2 — Traduire les deux conditions.**
$f(0) = C - \frac{b}{2} = 1$. D'autre part $\mathrm{e}^{2\ln 2} = 4$, donc $f(\ln 2) = 4C - \frac{b}{2} = 5$.

**Étape 3 — Résoudre le système.**
En soustrayant les deux équations : $3C = 4$, donc $C = \frac{4}{3}$. Puis $\frac{b}{2} = C - 1 = \frac{1}{3}$, soit $b = \frac{2}{3}$. Ainsi
$$f(x) = \frac{4}{3}\mathrm{e}^{2x} - \frac{1}{3}.$$

**Étape 4 — Vérifier.**
$f(0) = \frac{4}{3} - \frac{1}{3} = 1$, $f(\ln 2) = \frac{16}{3} - \frac{1}{3} = 5$ et $f'(x) = \frac{8}{3}\mathrm{e}^{2x} = 2f(x) + \frac{2}{3}$.

> **Conclusion.** On obtient $f(x) = \boxed{\frac{4}{3}\mathrm{e}^{2x} - \frac{1}{3}}$, soit [code](4/3)*exp(2*x)-1/3[/code].`,
    r`**Étape 1 — Identifier $a$ et la solution constante.**
La solution générale de $y' = ay + b$ est $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$. En comparant avec $f(x) = 2\mathrm{e}^{3x} - 5$, on lit $a = 3$, $C = 2$ et $-\frac{b}{a} = -5$.

**Étape 2 — Calculer $b$.**
$-\frac{b}{3} = -5$ donne $\frac{b}{3} = 5$, donc $b = 15$.

**Étape 3 — Vérifier.**
$f'(x) = 6\mathrm{e}^{3x}$ et $3f(x) + 15 = 3(2\mathrm{e}^{3x} - 5) + 15 = 6\mathrm{e}^{3x} - 15 + 15 = 6\mathrm{e}^{3x}$. Les deux membres coïncident pour tout réel $x$ : $b = 15$ convient.

> **Conclusion.** On obtient $b = \boxed{15}$.`,
    r`**Étape 1 — Déterminer $f$.**
Pour $y' = -2y + 4$, on a $a = -2$, $b = 4$ et $-\frac{b}{a} = 2$. Donc $y(x) = C\mathrm{e}^{-2x} + 2$. La condition $f(0) = 3$ donne $C + 2 = 3$, soit $C = 1$. Ainsi $f(x) = \mathrm{e}^{-2x} + 2$.

**Étape 2 — Vérifier les propositions A, B et C.**
Pour tout réel $x$, $\mathrm{e}^{-2x} > 0$, donc $f(x) > 2$ : A est vraie. $f'(x) = -2\mathrm{e}^{-2x} < 0$, donc $f$ est strictement décroissante : B est fausse. Comme $\mathrm{e}^{-2x} \to 0$ quand $x \to +\infty$, $f(x) \to 2$ : la droite $y = 2$ est asymptote en $+\infty$, C est vraie.

**Étape 3 — Vérifier la proposition D.**
$\mathrm{e}^{-2\ln 2} = \mathrm{e}^{\ln \frac{1}{4}} = \frac{1}{4}$, donc $f(\ln 2) = 2 + \frac{1}{4} = \frac{9}{4} \ne \frac{5}{2}$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Identifier la solution constante.**
La solution générale est $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$. Pour que $f$ ait une limite finie en $+\infty$, il faut $a < 0$, et cette limite est la solution constante $y_p = -\frac{b}{a}$. Ainsi $-\frac{b}{a} = 5$ et $f(x) = C\mathrm{e}^{ax} + 5$.

**Étape 2 — Utiliser $f(0)$ puis $f'(0)$.**
$f(0) = C + 5 = 2$ donne $C = -3$. Alors $f'(x) = aC\mathrm{e}^{ax} = -3a\mathrm{e}^{ax}$, donc $f'(0) = -3a = 6$, d'où $a = -2$ (bien négatif). Ainsi $f(x) = 5 - 3\mathrm{e}^{-2x}$ et $b = -5a = 10$.

**Étape 3 — Calculer $f(1)$ et écarter les distracteurs.**
$f(1) = 5 - 3\mathrm{e}^{-2}$. La proposition B correspond à $C = 3$, la proposition C à $a = -3$, la proposition D utilise une mauvaise solution constante. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $5 - 3\mathrm{e}^{-2}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
Ici $a = -0{,}5$ et $b = 10$, donc $-\frac{b}{a} = -\frac{10}{-0{,}5} = 20$. Les solutions sont $T(t) = C\mathrm{e}^{-0{,}5t} + 20$. La condition $T(0) = 60$ donne $C + 20 = 60$, soit $C = 40$, et
$$T(t) = 40\mathrm{e}^{-0{,}5t} + 20.$$

**Étape 2 — Résoudre $T(t) = 30$.**
$40\mathrm{e}^{-0{,}5t} + 20 = 30$ équivaut à $40\mathrm{e}^{-0{,}5t} = 10$, soit $\mathrm{e}^{-0{,}5t} = \frac{1}{4}$. En passant au logarithme : $-0{,}5t = -\ln 4$, donc $t = 2\ln 4 = \ln 16$.

**Étape 3 — Arrondir et contrôler.**
$t = \ln 16 \approx 2{,}7726$, donc $t \approx 2{,}77$ heures. Comme $T$ décroît de $60$ vers $20$, la température passe par $30$ °C une seule fois.

> **Conclusion.** La température atteint $30$ °C au bout de $\ln 16 \approx \boxed{2{,}77}$ heures.`,
    r`**Étape 1 — Résoudre l'équation $(E)$.**
Ici $a = 2$, $b = -2$, donc $-\frac{b}{a} = 1$ : $f(x) = C\mathrm{e}^{2x} + 1$ et $f'(x) = 2C\mathrm{e}^{2x}$.

**Étape 2 — Traduire la condition géométrique.**
La tangente en $1$ a pour équation $y = f(1) + f'(1)(x - 1)$. Elle passe par l'origine $O(0\,;\,0)$ si et seulement si $0 = f(1) - f'(1)$, soit $f(1) = f'(1)$.

**Étape 3 — Déterminer $C$.**
$f(1) = C\mathrm{e}^{2} + 1$ et $f'(1) = 2C\mathrm{e}^{2}$. Donc $C\mathrm{e}^{2} + 1 = 2C\mathrm{e}^{2}$, soit $C\mathrm{e}^{2} = 1$ et $C = \mathrm{e}^{-2}$. Ainsi
$$f(x) = \mathrm{e}^{-2}\mathrm{e}^{2x} + 1 = \mathrm{e}^{2x-2} + 1.$$

**Étape 4 — Vérifier.**
$f'(x) = 2\mathrm{e}^{2x-2} = 2f(x) - 2$ ; de plus $f(1) = 2 = f'(1)$, donc la tangente en $1$ est $y = 2x$, qui passe par l'origine.

> **Conclusion.** On obtient $f(x) = \boxed{\mathrm{e}^{2x-2} + 1}$, soit [code]exp(2*x-2)+1[/code].`,
    r`**Étape 1 — Déterminer $f$.**
Pour $y' = -2y + 6$ : $a = -2$, $b = 6$, $-\frac{b}{a} = 3$, donc $y(x) = C\mathrm{e}^{-2x} + 3$. Comme $f(0) = 1$, on a $C = -2$, d'où $f(x) = 3 - 2\mathrm{e}^{-2x}$ et $f'(x) = 4\mathrm{e}^{-2x}$.

**Étape 2 — Étudier variations et limites.**
$f'(x) > 0$ : $f$ est strictement croissante, C est fausse. En $+\infty$, $f(x) \to 3$ : l'asymptote est en $+\infty$ et non en $-\infty$, A est fausse. En $-\infty$, $f(x) \to -\infty < 1$ : D est fausse.

**Étape 3 — Vérifier la proposition B.**
$f(\ln 2) = 3 - 2\mathrm{e}^{-2\ln 2} = 3 - \frac{1}{2} = \frac{5}{2}$. Puis $f(x) = 2$ équivaut à $\mathrm{e}^{-2x} = \frac{1}{2}$, soit $x = \frac{\ln 2}{2}$ : B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $f(\ln 2) = \frac{5}{2}$ et la courbe de $f$ coupe la droite d'équation $y = 2$ au point d'abscisse $\frac{\ln 2}{2}$. ».`,
  ],
  "tle-equations-differentielles-ayb-s2": [
    r`**Étape 1 — Reconnaître l'équation homogène.**
L'équation $y'=3y$ est de la forme $y'=ay$ avec $a=3$ : c'est une équation homogène, sans second membre.

**Étape 2 — Appliquer le cours.**
Les solutions de $y'=ay$ sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$. Ici, $a=3$, donc $y(x)=C\mathrm{e}^{3x}$.

**Étape 3 — Écarter les autres propositions.**
Pour A, $y'=3C\mathrm{e}^{x}=y$ et non $3y$ ; pour B, $y'=-3C\mathrm{e}^{-3x}=-3y$ ; pour D, $y'=3C\mathrm{e}^{3x}$ alors que $3y=3C\mathrm{e}^{3x}+9$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x)=C\mathrm{e}^{3x}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Traduire la condition « solution constante ».**
Si $y(x)=k$ pour tout $x$, alors $y$ est dérivable et $y'(x)=0$. La fonction $y$ est solution de $y'=4y+3$ si et seulement si $0=4k+3$ pour tout $x$.

**Étape 2 — Résoudre.**
$4k+3=0$ donne $4k=-3$, soit $k=-\frac{3}{4}=-0.75$. Il y a bien une unique solution particulière constante.

**Étape 3 — Vérifier.**
Pour $y(x)=-0.75$, on a $y'=0$ et $4y+3=4\times(-0.75)+3=-3+3=0$. L'égalité $y'=4y+3$ est donc vérifiée.

> **Conclusion.** La solution particulière constante est $y(x)=\boxed{-0.75}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $y(x)=\mathrm{e}^{2x}$ est dérivable sur $\mathbb{R}$ et $y'(x)=2\mathrm{e}^{2x}$.

**Étape 2 — Calculer le second membre.**
On remplace $y(x)$ par $\mathrm{e}^{2x}$ dans $2y+\mathrm{e}^{2x}$ : $2\mathrm{e}^{2x}+\mathrm{e}^{2x}=3\mathrm{e}^{2x}$.

**Étape 3 — Comparer.**
Pour tout réel $x$, $y'(x)=2\mathrm{e}^{2x}$ et $2y(x)+\mathrm{e}^{2x}=3\mathrm{e}^{2x}$. Comme $\mathrm{e}^{2x}>0$, ces deux expressions sont différentes pour tout $x$, donc $y$ n'est pas solution.

> **Conclusion.** La fonction proposée n'est pas une solution : la réponse est « non ».`,
    r`**Étape 1 — Dériver la fonction candidate.**
Pour $y_p(x)=k\mathrm{e}^{2x}$, on a $y_p'(x)=2k\mathrm{e}^{2x}$ sur $\mathbb{R}$.

**Étape 2 — Écrire l'équation et identifier.**
La fonction $y_p$ est solution de $y'=-y+\mathrm{e}^{2x}$ si et seulement si $2k\mathrm{e}^{2x}=-k\mathrm{e}^{2x}+\mathrm{e}^{2x}$ pour tout $x$, soit $2k=-k+1$. Ainsi $3k=1$, d'où $k=\frac13$.

**Étape 3 — Vérifier.**
Avec $y_p(x)=\frac13\mathrm{e}^{2x}$, on a $y_p'(x)=\frac23\mathrm{e}^{2x}$ et $-y_p(x)+\mathrm{e}^{2x}=-\frac13\mathrm{e}^{2x}+\mathrm{e}^{2x}=\frac23\mathrm{e}^{2x}$. L'égalité est vérifiée.

> **Conclusion.** On obtient $y_p(x)=\boxed{\dfrac{\mathrm{e}^{2x}}{3}}$, soit [code]exp(2*x)/3[/code].`,
    r`**Étape 1 — Chercher une solution particulière constante.**
Si $y(x)=k$, alors $y'=0$, donc $0=-2k+4$, soit $2k=4$ et $k=2$. La fonction constante $y_p(x)=2$ vérifie bien $-2\times2+4=0$.

**Étape 2 — Ajouter la solution générale de l'équation homogène.**
L'équation homogène est $y'=-2y$, de coefficient $a=-2$. Ses solutions sont les fonctions $C\mathrm{e}^{-2x}$, avec $C\in\mathbb{R}$. Par le principe de superposition, les solutions de l'équation complète sont donc $y(x)=2+C\mathrm{e}^{-2x}$.

**Étape 3 — Écarter les distracteurs.**
B utilise $\mathrm{e}^{2x}$ au lieu de $\mathrm{e}^{-2x}$ ; C propose $y_p=-2$, or $-2\times(-2)+4=8\ne0$ ; D oublie de diviser $4$ par $2$ dans $2k=4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x)=2+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Trouver une solution particulière constante.**
Si $y(x)=k$, alors $y'=0$, donc $0=3k+6$, soit $k=-2$. La fonction constante $y_p(x)=-2$ est donc solution de $y'=3y+6$.

**Étape 2 — Écrire la solution générale.**
L'équation homogène $y'=3y$ a pour solutions $C\mathrm{e}^{3x}$, avec $C\in\mathbb{R}$. Par superposition, $y(x)=-2+C\mathrm{e}^{3x}$.

**Étape 3 — Utiliser la condition initiale.**
$y(0)=1$ donne $-2+C=1$, donc $C=3$. Ainsi $y(x)=3\mathrm{e}^{3x}-2$.

**Étape 4 — Vérifier.**
$y'(x)=9\mathrm{e}^{3x}$ et $3y(x)+6=9\mathrm{e}^{3x}-6+6=9\mathrm{e}^{3x}$ ; de plus $y(0)=3-2=1$.

> **Conclusion.** On obtient $y(x)=\boxed{3\mathrm{e}^{3x}-2}$, soit [code]3*exp(3*x)-2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B par dérivation.**
Si $y_{p,1}$ et $y_{p,2}$ sont solutions, alors $(y_{p,1}+y_{p,2})'=ay_{p,1}+f_1+ay_{p,2}+f_2=a(y_{p,1}+y_{p,2})+f_1+f_2$ : A est vraie. De même, $(2y_p)'=2(ay_p+f)=a(2y_p)+2f$ : B est vraie.

**Étape 2 — Vérifier C et D.**
Pour C, $(y_1+y_2)'=ay_1+f+ay_2+f=a(y_1+y_2)+2f$ : C est vraie. Pour D, $(y_p+1)'=ay_p+f$, alors que $a(y_p+1)+f+1=ay_p+f+(a+1)$ : l'égalité n'a lieu que si $a=-1$, pas pour tout $a$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Solution particulière constante.**
Pour $y_p(x)=k$, $y'=0$, donc $0=4k-8$, soit $k=2$. Ainsi $y_p(x)=2$ est solution de $y'=4y-8$.

**Étape 2 — Solution générale et condition initiale.**
L'équation homogène $y'=4y$ a pour solutions $C\mathrm{e}^{4x}$. Donc $y(x)=2+C\mathrm{e}^{4x}$. La condition $y(0)=0$ donne $2+C=0$, soit $C=-2$, et $y(x)=2-2\mathrm{e}^{4x}$.

**Étape 3 — Calculer $y(\ln 2)$.**
On a $\mathrm{e}^{4\ln 2}=(\mathrm{e}^{\ln 2})^4=2^4=16$. Ainsi $y(\ln 2)=2-2\times16=2-32=-30$.

**Étape 4 — Vérifier.**
$y'(x)=-8\mathrm{e}^{4x}$ et $4y-8=8-8\mathrm{e}^{4x}-8=-8\mathrm{e}^{4x}$ ; de plus $y(0)=2-2=0$.

> **Conclusion.** On obtient $y(\ln 2)=\boxed{-30}$.`,
    r`**Étape 1 — Second membre $\mathrm{e}^{2x}$.**
Pour $y_{p,1}(x)=k\mathrm{e}^{2x}$, l'équation donne $2k=-k+1$, donc $k=\frac13$ et $y_{p,1}(x)=\frac13\mathrm{e}^{2x}$.

**Étape 2 — Second membre constant $2$.**
La fonction constante $y_{p,2}(x)=2$ vérifie $y'=0$ et $-y+2=-2+2=0$ : c'est une solution particulière de $y'=-y+2$.

**Étape 3 — Superposition et homogène.**
Ainsi $y_p=\frac13\mathrm{e}^{2x}+2$ est solution de l'équation complète. Les solutions de $y'=-y$ sont $C\mathrm{e}^{-x}$, donc $y(x)=\frac13\mathrm{e}^{2x}+2+C\mathrm{e}^{-x}$.

**Étape 4 — Distracteurs.**
A utilise $\mathrm{e}^{x}$ au lieu de $\mathrm{e}^{-x}$ ; B prend $-2$ comme solution particulière constante ; C oublie que $3k=1$ donne $k=\frac13$ et non $\frac12$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x)=\frac{1}{3}\mathrm{e}^{2x}+2+C\mathrm{e}^{-x}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Trouver une solution particulière.**
On cherche $y_p(x)=k\mathrm{e}^{x}$. Alors $k\mathrm{e}^{x}=2k\mathrm{e}^{x}+\mathrm{e}^{x}$, donc $k=2k+1$ et $k=-1$. Ainsi $y_p(x)=-\mathrm{e}^{x}$.

**Étape 2 — Solution générale.**
L'équation homogène $y'=2y$ a pour solutions $C\mathrm{e}^{2x}$. Par superposition, $y(x)=-\mathrm{e}^{x}+C\mathrm{e}^{2x}$.

**Étape 3 — Condition initiale.**
$y(0)=3$ donne $-1+C=3$, donc $C=4$. Ainsi $y(x)=-\mathrm{e}^{x}+4\mathrm{e}^{2x}$.

**Étape 4 — Évaluer en $\ln 2$.**
Comme $\mathrm{e}^{\ln 2}=2$ et $\mathrm{e}^{2\ln 2}=(\mathrm{e}^{\ln 2})^2=4$, on obtient $y(\ln 2)=-2+4\times4=-2+16=14$.

> **Conclusion.** On obtient $y(\ln 2)=\boxed{14}$.`,
    r`**Étape 1 — Solution particulière constante.**
Pour $y_p(x)=k$, on a $y'=0$, donc $0=-2k+6$, soit $k=3$. La fonction constante $y_p(x)=3$ est donc solution de l'équation.

**Étape 2 — Solution générale et condition initiale.**
L'équation homogène $y'=-2y$ a pour solutions $C\mathrm{e}^{-2x}$. Ainsi $y(x)=3+C\mathrm{e}^{-2x}$. La condition $y(0)=1$ donne $3+C=1$, donc $C=-2$, et $y(x)=3-2\mathrm{e}^{-2x}$.

**Étape 3 — Signe de la dérivée.**
On calcule $y'(x)=4\mathrm{e}^{-2x}$. Comme $\mathrm{e}^{-2x}>0$ pour tout réel $x$, on a $y'(x)>0$ sur $\mathbb{R}$. La fonction $y$ est donc strictement croissante.

> **Conclusion.** La fonction solution est « croissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, $y(x)=2$ est constante donc $y'=0$, et $3y-6=3\times2-6=0$ : A est vraie. Pour B, $y(x)=\mathrm{e}^{x}$ donne $y'=\mathrm{e}^{x}$ et $3y-6=3\mathrm{e}^{x}-6$ : ces expressions ne sont pas égales pour tout $x$ (en $x=0$, $1\ne-3$), donc B est fausse.

**Étape 2 — Résoudre l'équation et conclure sur C et D.**
La solution particulière constante $k$ vérifie $0=3k-6$, donc $k=2$. L'équation homogène $y'=3y$ a pour solutions $C\mathrm{e}^{3x}$. Ainsi $y(x)=2+C\mathrm{e}^{3x}$ : C est vraie. D, qui propose $-2$, est fausse car $3\times(-2)-6=-12\ne0$.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Chercher une solution particulière affine.**
Posons $y_p(x)=ax+b$, donc $y_p'(x)=a$. L'équation $y_p'=-2y_p+4x+1$ devient $a=-2(ax+b)+4x+1=(-2a+4)x+(1-2b)$.

**Étape 2 — Identifier les coefficients.**
Le coefficient de $x$ vérifie $0=-2a+4$, soit $a=2$. Le terme constant vérifie alors $2=1-2b$, soit $2b=-1$ et $b=-\frac12$. Ainsi $y_p(x)=2x-\frac12$.

**Étape 3 — Vérifier.**
$y_p'(x)=2$ et $-2y_p(x)+4x+1=-4x+1+4x+1=2$. L'égalité est bien vérifiée.

**Étape 4 — Solution générale et distracteurs.**
L'équation homogène $y'=-2y$ a pour solutions $C\mathrm{e}^{-2x}$. Donc $y(x)=2x-\frac12+C\mathrm{e}^{-2x}$, proposition B. A donne $b=\frac12$, C utilise $\mathrm{e}^{2x}$ et D omet que $y_p'$ n'a pas de terme en $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x)=2x-\frac{1}{2}+C\mathrm{e}^{-2x}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Deux solutions particulières.**
Pour le second membre $\mathrm{e}^{2x}$, posons $y_{p,1}(x)=k\mathrm{e}^{2x}$ : $2k\mathrm{e}^{2x}=3k\mathrm{e}^{2x}+\mathrm{e}^{2x}$, donc $k=-1$ et $y_{p,1}(x)=-\mathrm{e}^{2x}$. Pour le second membre constant $6$, $0=3k+6$ donne $k=-2$, donc $y_{p,2}(x)=-2$.

**Étape 2 — Superposition et solution générale.**
Par superposition, $y_p(x)=-\mathrm{e}^{2x}-2$ est solution de l'équation complète. L'équation homogène $y'=3y$ a pour solutions $C\mathrm{e}^{3x}$, donc $y(x)=-\mathrm{e}^{2x}-2+C\mathrm{e}^{3x}$.

**Étape 3 — Condition initiale.**
$y(0)=5$ donne $-1-2+C=5$, soit $C=8$. Ainsi $y(x)=-\mathrm{e}^{2x}-2+8\mathrm{e}^{3x}$.

**Étape 4 — Calculer $y(\ln 2)$.**
On a $\mathrm{e}^{2\ln 2}=4$ et $\mathrm{e}^{3\ln 2}=8$, donc $y(\ln 2)=-4-2+8\times8=60$.

> **Conclusion.** On obtient $y(\ln 2)=\boxed{60}$.`,
    r`**Étape 1 — Chercher une solution particulière affine.**
Posons $y_p(x)=ax+b$. Alors $y_p'(x)=a$ et l'équation $y_p'=-y_p+2x+1$ donne $a=-(ax+b)+2x+1=(-a+2)x+(1-b)$.

**Étape 2 — Identifier les coefficients.**
Le coefficient de $x$ donne $0=-a+2$, donc $a=2$. Le terme constant donne $a=1-b$, soit $2=1-b$ et $b=-1$. Ainsi $y_p(x)=2x-1$.

**Étape 3 — Solution générale et condition initiale.**
L'équation homogène $y'=-y$ a pour solutions $C\mathrm{e}^{-x}$, donc $y(x)=2x-1+C\mathrm{e}^{-x}$. La condition $y(0)=3$ donne $-1+C=3$, soit $C=4$. Ainsi $y(x)=2x-1+4\mathrm{e}^{-x}$.

**Étape 4 — Vérifier.**
$y'(x)=2-4\mathrm{e}^{-x}$ et $-y+2x+1=-(2x-1+4\mathrm{e}^{-x})+2x+1=2-4\mathrm{e}^{-x}$ ; de plus $y(0)=-1+4=3$.

> **Conclusion.** On obtient $y(x)=\boxed{2x-1+4\mathrm{e}^{-x}}$, soit [code]2*x-1+4*exp(-x)[/code].`,
    r`**Étape 1 — Vérifier A et B.**
Pour A, $y_{p,1}'=\frac13\mathrm{e}^{x}$ et $-2y_{p,1}+\mathrm{e}^{x}=(-\frac23+1)\mathrm{e}^{x}=\frac13\mathrm{e}^{x}$ : A est vraie. Pour B, avec $y_{p,2}(x)=-2$, on a $y_{p,2}'=0$ alors que $-2y_{p,2}+4=4+4=8$ : B est fausse.

**Étape 2 — Vérifier C par superposition.**
La fonction constante $2$ vérifie $0=-2\times2+4$ : c'est une solution particulière de $y'=-2y+4$. En sommant $y_{p,1}$ et $2$, on obtient $y_p(x)=\frac13\mathrm{e}^{x}+2$, solution de $y'=-2y+\mathrm{e}^{x}+4$ : C est vraie.

**Étape 3 — Vérifier D.**
L'équation homogène $y'=-2y$ a pour solutions $C\mathrm{e}^{-2x}$. Les solutions de l'équation complète sont donc $y(x)=\frac13\mathrm{e}^{x}+2+C\mathrm{e}^{-2x}$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver la fonction candidate.**
Si $y_p(x)=k\mathrm{e}^{x}$, alors $y_p'(x)=k\mathrm{e}^{x}$. L'équation $y_p'=ay_p+\mathrm{e}^{x}$ devient $k\mathrm{e}^{x}=ak\mathrm{e}^{x}+\mathrm{e}^{x}$.

**Étape 2 — Identifier et discuter.**
En divisant par $\mathrm{e}^{x}>0$, on obtient $k=ak+1$, soit $k(1-a)=1$. Si $a\ne1$, cette équation donne l'unique valeur $k=\frac{1}{1-a}$ : une solution particulière de la forme demandée existe. Si $a=1$, on obtient $0\times k=1$, impossible : aucun réel $k$ ne convient.

**Étape 3 — Conclure et écarter les distracteurs.**
Il y a donc existence si et seulement si $a\ne1$, proposition A. B et C incluent ou isolent le cas impossible $a=1$ ; D oublie que le coefficient à diviser est $1-a$, et non $a$.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout réel $a\ne1$ ».`,
    r`**Étape 1 — Solutions particulières des deux seconds membres.**
Pour $3\mathrm{e}^{x}$, la fonction $k\mathrm{e}^{x}$ vérifie $k\mathrm{e}^{x}=2k\mathrm{e}^{x}+3\mathrm{e}^{x}$, donc $k=-3$. Pour le second membre constant $-4$, la fonction constante $k$ vérifie $0=2k-4$, donc $k=2$.

**Étape 2 — Superposer et ajouter l'homogène.**
Par superposition, $y_p(x)=-3\mathrm{e}^{x}+2$ est solution de l'équation complète. L'équation homogène $y'=2y$ a pour solutions $C\mathrm{e}^{2x}$, donc $y(x)=-3\mathrm{e}^{x}+2+C\mathrm{e}^{2x}$.

**Étape 3 — Condition initiale.**
$y(0)=0$ donne $-3+2+C=0$, soit $C=1$. Ainsi $y(x)=-3\mathrm{e}^{x}+2+\mathrm{e}^{2x}$.

**Étape 4 — Calculer $y(\ln 2)$.**
Comme $\mathrm{e}^{\ln 2}=2$ et $\mathrm{e}^{2\ln 2}=4$, on obtient $y(\ln 2)=-3\times2+2+4=-6+6=0$.

> **Conclusion.** On obtient $y(\ln 2)=\boxed{0}$.`,
    r`**Étape 1 — Chercher une solution particulière.**
Comme $\mathrm{e}^{2x}$ est solution de $y'=2y$, essayons $y_p(x)=(ax+b)\mathrm{e}^{2x}$. Alors $y_p'(x)=(2ax+a+2b)\mathrm{e}^{2x}$ et $2y_p+\mathrm{e}^{2x}=(2ax+2b+1)\mathrm{e}^{2x}$.

**Étape 2 — Identifier les coefficients.**
En égalant : $2a=2a$ et $a+2b=2b+1$, donc $a=1$. Avec $b=0$, $y_p=x\mathrm{e}^{2x}$ convient. Vérification : $y_p'=(1+2x)\mathrm{e}^{2x}=2y_p+\mathrm{e}^{2x}$.

**Étape 3 — Solution générale et distracteurs.**
Les solutions de $y'=2y$ sont $C\mathrm{e}^{2x}$, donc $y(x)=x\mathrm{e}^{2x}+C\mathrm{e}^{2x}=(x+C)\mathrm{e}^{2x}$ : proposition C. A se trompe d'exposant dans l'homogène ; B correspondrait au second membre $\mathrm{e}^{3x}$ ; D utilise une fausse solution particulière $\frac12\mathrm{e}^{2x}$.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x)=(x+C)\mathrm{e}^{2x}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Chercher une solution particulière.**
Posons $y_p(x)=(ax+b)\mathrm{e}^{x}$. Alors $y_p'(x)=(ax+a+b)\mathrm{e}^{x}$ et $2y_p+x\mathrm{e}^{x}=((2a+1)x+2b)\mathrm{e}^{x}$.

**Étape 2 — Identifier les coefficients.**
En identifiant : $a=2a+1$, donc $a=-1$, puis $a+b=2b$, donc $b=-1$. Ainsi $y_p=(-x-1)\mathrm{e}^{x}$. Vérification : $y_p'=-(x+2)\mathrm{e}^{x}=2y_p+x\mathrm{e}^{x}$.

**Étape 3 — Solution générale et condition initiale.**
Les solutions de $y'=2y$ sont $C\mathrm{e}^{2x}$, donc $y(x)=(-x-1)\mathrm{e}^{x}+C\mathrm{e}^{2x}$. La condition $y(0)=1$ donne $-1+C=1$, soit $C=2$. Donc $y(x)=2\mathrm{e}^{2x}-(x+1)\mathrm{e}^{x}$.

**Étape 4 — Vérification finale.**
$y(0)=2-1=1$ et $y'(x)=4\mathrm{e}^{2x}-(x+2)\mathrm{e}^{x}=2y(x)+x\mathrm{e}^{x}$.

> **Conclusion.** On obtient $y(x)=\boxed{2\mathrm{e}^{2x}-(x+1)\mathrm{e}^{x}}$, soit [code]2*exp(2*x)-(x+1)*exp(x)[/code].`,
  ],
  "tle-equations-differentielles-ayb-s3": [
    r`**Étape 1 — Identifier la structure de l'équation.**
L'équation $y' = 3y + \mathrm{e}^{3x}$ est de la forme $y' = ay + f$ avec $a = 3$ et $f(x) = \mathrm{e}^{3x}$. La fonction $y_p(x) = x\mathrm{e}^{3x}$ est bien solution particulière : $y_p'(x) = \mathrm{e}^{3x} + 3x\mathrm{e}^{3x} = 3y_p(x) + \mathrm{e}^{3x}$.

**Étape 2 — Appliquer le principe de superposition.**
Les solutions de $y' = 3y$ sont $C\mathrm{e}^{3x}$ avec $C\in\mathbb{R}$. En ajoutant $y_p$, les solutions de (E) sont donc $y(x) = x\mathrm{e}^{3x} + C\mathrm{e}^{3x} = (x + C)\mathrm{e}^{3x}$.

**Étape 3 — Écarter les distracteurs.**
A oublie la solution particulière ; C ajoute une constante $C$ au lieu de $C\mathrm{e}^{3x}$ ; D utilise l'exposant $-3x$ au lieu de $3x$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = (x + C)\mathrm{e}^{3x}$, $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay + b$.**
En isolant $y'$, on obtient $y' = -2y + 6$, donc $a = -2$ et $b = 6$.

**Étape 2 — Chercher une solution constante.**
Si $y_p(x) = k$ est constante, alors $y_p'(x) = 0$ pour tout $x$. En remplaçant dans l'équation : $0 = -2k + 6$, d'où $2k = 6$ et $k = 3$.

**Étape 3 — Vérifier.**
La fonction constante $y_p(x) = 3$ vérifie $y_p'(x) = 0$ et $-2y_p(x) + 6 = -6 + 6 = 0$. Attention au signe : dans $y' + 2y = 6$, on a $a = -2$ et la solution constante vaut $-\frac{b}{a} = -\frac{6}{-2} = 3$, ce qui correspond aussi à $\frac{q}{p} = \frac{6}{2}$.

> **Conclusion.** La solution particulière constante vaut $\boxed{3}$.`,
    r`**Étape 1 — Traduire « solution constante ».**
Si $y$ est constante sur $\mathbb{R}$, sa dérivée est nulle : $y'(x) = 0$ pour tout réel $x$.

**Étape 2 — Remplacer dans l'équation.**
L'équation $y' = 5$ deviendrait alors $0 = 5$, ce qui est faux. Aucune fonction constante ne peut donc être solution de $y' = 5$.

**Étape 3 — Interpréter avec le cours.**
Les solutions de $y' = 5$ sont de la forme $y(x) = 5x + C$ avec $C\in\mathbb{R}$ : ce sont des fonctions affines non constantes. Le piège consistait à appliquer la formule $-\frac{b}{a}$ alors que $a = 0$ : cette formule ne s'applique pas ici.

> **Conclusion.** L'équation $y' = 5$ n'admet aucune solution constante : la réponse est « non ».`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 2y - 4$ est de la forme $y' = ay + b$ avec $a = 2$ et $b = -4$. La fonction constante $y_p(x) = 2$ vérifie $y_p' = 0$ et $2y_p - 4 = 4 - 4 = 0$ : c'est la solution particulière constante. Les solutions sont donc $y(x) = 2 + C\mathrm{e}^{2x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
On impose $y(0) = 5$ : $2 + C\mathrm{e}^{0} = 5$, donc $C = 3$. Ainsi $y(x) = 2 + 3\mathrm{e}^{2x}$.

**Étape 3 — Vérifier.**
On a $y(0) = 2 + 3 = 5$ et $y'(x) = 6\mathrm{e}^{2x}$, tandis que $2y(x) - 4 = 4 + 6\mathrm{e}^{2x} - 4 = 6\mathrm{e}^{2x}$. Les deux membres coïncident.

> **Conclusion.** La solution cherchée est $y(x) = 2 + 3\mathrm{e}^{2x}$, soit $\boxed{2 + 3\mathrm{e}^{2x}}$, c'est-à-dire [code]2+3*exp(2*x)[/code].`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = -y + 2$ a pour solution particulière constante $y_p(x) = 2$ (car $0 = -2 + 2$). Les solutions sont donc $y(x) = 2 + C\mathrm{e}^{-x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Traduire la condition $y(1) = 3$.**
On remplace $x$ par $1$ : $2 + C\mathrm{e}^{-1} = 3$, soit $C\mathrm{e}^{-1} = 1$. En multipliant par $\mathrm{e}$, on obtient $C = \mathrm{e}$.

**Étape 3 — Contrôler avec la formule du cours.**
Ici $a = -1$, $x_0 = 1$, $y_0 = 3$ et $y_p(1) = 2$. La formule $C = (y_0 - y_p(x_0))\mathrm{e}^{-ax_0}$ donne $C = (3 - 2)\mathrm{e}^{-(-1)\times1} = \mathrm{e}$. On vérifie : $y(1) = 2 + \mathrm{e}\times\mathrm{e}^{-1} = 3$. Les distracteurs A et B oublient ou inversent le facteur $\mathrm{e}^{-ax_0}$, et D applique mal la distributivité.

> **Conclusion.** La bonne réponse est la proposition C : « $C = \mathrm{e}$ ».`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = y + \mathrm{e}^{x}$ a pour solution particulière $y_p(x) = x\mathrm{e}^{x}$, car $y_p'(x) = \mathrm{e}^{x} + x\mathrm{e}^{x} = y_p(x) + \mathrm{e}^{x}$. Comme $a = 1$, les solutions sont $y(x) = (x + C)\mathrm{e}^{x}$.

**Étape 2 — Déterminer $C$.**
La condition $y(0) = 1$ donne $(0 + C)\mathrm{e}^{0} = 1$, donc $C = 1$. Ainsi $y(x) = (x + 1)\mathrm{e}^{x}$.

**Étape 3 — Calculer $y(2)$ et arrondir.**
On a $y(2) = 3\mathrm{e}^{2} = 3\times7{,}389056\ldots \approx 22{,}167$. L'arrondi au centième est $22{,}17$.

> **Conclusion.** $y(2) = 3\mathrm{e}^{2}$, dont l'arrondi au centième est $\boxed{22{,}17}$.`,
    r`**Étape 1 — Vérifier la solution particulière.**
Pour $y_p(x) = 2x + 1$, on a $y_p'(x) = 2$ et $2y_p(x) - 4x = 4x + 2 - 4x = 2$. Donc $y_p' = 2y_p - 4x$ : $y_p$ est bien solution de $y' = 2y - 4x$.

**Étape 2 — Écrire la solution générale.**
L'équation homogène $y' = 2y$ a pour solutions $C\mathrm{e}^{2x}$. La solution générale de (E) est donc $y(x) = 2x + 1 + C\mathrm{e}^{2x}$.

**Étape 3 — Utiliser $y(0) = 0$.**
On a $y(0) = 1 + C = 0$, donc $C = -1$. D'où $y(x) = 2x + 1 - \mathrm{e}^{2x}$.

**Étape 4 — Vérifier.**
$y(0) = 0 + 1 - 1 = 0$ et $y'(x) = 2 - 2\mathrm{e}^{2x} = 2(2x + 1 - \mathrm{e}^{2x}) - 4x = 2y(x) - 4x$.

> **Conclusion.** La solution cherchée est $y(x) = 2x + 1 - \mathrm{e}^{2x}$, soit $\boxed{2x + 1 - \mathrm{e}^{2x}}$, c'est-à-dire [code]2*x+1-exp(2*x)[/code].`,
    r`**Étape 1 — Analyser la proposition A.**
Si $y_p$ est une solution particulière de $y' = 3y + f$, le principe de superposition dit que toutes les solutions sont $y_p + C\mathrm{e}^{3x}$, où $C\mathrm{e}^{3x}$ décrit les solutions de $y' = 3y$. A est vraie.

**Étape 2 — Analyser la proposition B.**
Si $y_1' = 3y_1 + f$ et $y_2' = 3y_2 + f$, alors $(y_1 - y_2)' = 3(y_1 - y_2) + f - f = 3(y_1 - y_2)$. B est vraie.

**Étape 3 — Analyser les propositions C et D.**
Les solutions de $y' = 3y$ sont $C\mathrm{e}^{3x}$ et non $C\mathrm{e}^{-3x}$ : C est fausse. Pour D, $y(0) = y_p(0) + C = 1 + C = 2$ donne $C = 1$, donc $y = y_p + \mathrm{e}^{3x}$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Dériver la fonction proposée.**
Pour $y_p(x) = x\mathrm{e}^{-2x}$, la règle du produit donne $y_p'(x) = \mathrm{e}^{-2x} + x\times(-2)\mathrm{e}^{-2x} = (1 - 2x)\mathrm{e}^{-2x}$.

**Étape 2 — Comparer à $ay_p + f$ avec $a = -2$.**
On calcule $-2y_p(x) + \mathrm{e}^{-2x} = -2x\mathrm{e}^{-2x} + \mathrm{e}^{-2x} = (1 - 2x)\mathrm{e}^{-2x}$. On retrouve $y_p'(x)$ : la proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
Pour A, $y_p = \mathrm{e}^{-2x}$ donne $y_p' = -2\mathrm{e}^{-2x}$ alors que $-2y_p + \mathrm{e}^{-2x} = -\mathrm{e}^{-2x}$. Pour B, $x\mathrm{e}^{2x}$ utilise l'exposant $+2x$. Pour C, $-\frac{1}{2}x\mathrm{e}^{-2x}$ donne $y_p' = (-\frac{1}{2} + x)\mathrm{e}^{-2x}$, alors que $-2y_p + \mathrm{e}^{-2x} = (x + 1)\mathrm{e}^{-2x}$.

> **Conclusion.** La bonne réponse est la proposition D : « $y_p(x) = x\mathrm{e}^{-2x}$ ».`,
    r`**Étape 1 — Vérifier la solution particulière.**
Pour $y_p(x) = 2x - 3$, on a $y_p'(x) = 2$ et $-y_p(x) + 2x - 1 = -2x + 3 + 2x - 1 = 2$. Donc $y_p' = -y_p + 2x - 1$ : $y_p$ est solution de (E).

**Étape 2 — Écrire la solution générale.**
L'équation homogène $y' = -y$ a pour solutions $C\mathrm{e}^{-x}$. Les solutions de (E) sont donc $y(x) = 2x - 3 + C\mathrm{e}^{-x}$.

**Étape 3 — Utiliser $y(0) = 2$.**
$y(0) = -3 + C = 2$ donne $C = 5$, donc $y(x) = 2x - 3 + 5\mathrm{e}^{-x}$.

**Étape 4 — Calculer $y(2)$ et arrondir.**
$y(2) = 1 + 5\mathrm{e}^{-2} \approx 1 + 5\times0{,}135335 = 1{,}6767$, soit $1{,}68$ au centième.

> **Conclusion.** $y(2) = 1 + 5\mathrm{e}^{-2}$, dont l'arrondi au centième est $\boxed{1{,}68}$.`,
    r`**Étape 1 — Étudier les solutions constantes.**
Si $y_p$ est constante égale à $k$, alors $y_p' = 0$. Une solution constante de $y' = ay + b$ vérifie donc $0 = ak + b$.

**Étape 2 — Tester chaque équation.**
A : $y' = 5$ donnerait $0 = 5$, impossible, donc A est fausse.
B : $y_p = 2$ dans $y' + 3y = 6$ donne $0 + 3\times2 = 6$, vrai.
C : $y_p = \frac{3}{2}$ dans $y' = -2y + 3$ donne $0 = -2\times\frac{3}{2} + 3 = 0$, vrai.
D : pour $y' = 2y - 4$, la constante est $-\frac{b}{a} = -\frac{-4}{2} = 2$, et non $-2$ : D est fausse.

**Étape 3 — Conclure.**
Seules les propositions B et C sont vraies ; le piège de D est une erreur de signe dans $-\frac{b}{a}$.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie ; la proposition A est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $y' = -2y + 4$ a pour solution particulière constante $y_p(x) = 2$, car $0 = -2\times2 + 4$. Les solutions sont donc $y(x) = 2 + C\mathrm{e}^{-2x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Déterminer $C$.**
Avec $y(0) = 5$ : $2 + C = 5$, donc $C = 3$ et $y(x) = 2 + 3\mathrm{e}^{-2x}$.

**Étape 3 — Étudier le sens de variation.**
En dérivant : $y'(x) = 3\times(-2)\mathrm{e}^{-2x} = -6\mathrm{e}^{-2x}$. Pour tout réel $x$, $\mathrm{e}^{-2x} > 0$, donc $y'(x) < 0$. La fonction $y$ est strictement décroissante sur $[0\,;\,+\infty[$.

> **Conclusion.** La solution $y$ est strictement « décroissante » sur $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $y' = y + \mathrm{e}^{x}$, la fonction $y_p(x) = x\mathrm{e}^{x}$ est solution particulière : $y_p'(x) = \mathrm{e}^{x} + x\mathrm{e}^{x} = y_p(x) + \mathrm{e}^{x}$. Les solutions sont donc $y(x) = (x + C)\mathrm{e}^{x}$.

**Étape 2 — Utiliser $y(1) = 2\mathrm{e}$.**
$(1 + C)\mathrm{e} = 2\mathrm{e}$ donne $1 + C = 2$, soit $C = 1$. Ainsi $y(x) = (x + 1)\mathrm{e}^{x}$.

**Étape 3 — Écarter les distracteurs et vérifier.**
$y(1) = 2\mathrm{e}$ et $y'(x) = \mathrm{e}^{x} + (x + 1)\mathrm{e}^{x} = (x + 2)\mathrm{e}^{x} = y(x) + \mathrm{e}^{x}$ : la proposition D convient. A oublie $y_p$ ; B utilise $C = \mathrm{e}$ en omettant le facteur $\mathrm{e}^{-ax_0} = \mathrm{e}^{-1}$ ; C correspond à $C = -1$.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x) = (x + 1)\mathrm{e}^{x}$ ».`,
    r`**Étape 1 — Vérifier $y_p(x) = x\mathrm{e}^{-3x}$.**
Avec la règle du produit : $y_p'(x) = \mathrm{e}^{-3x} - 3x\mathrm{e}^{-3x}$. Par ailleurs $-3y_p(x) + \mathrm{e}^{-3x} = -3x\mathrm{e}^{-3x} + \mathrm{e}^{-3x}$. Les deux expressions sont égales : $y_p$ est solution particulière de (E).

**Étape 2 — Écrire la solution générale.**
Les solutions de $y' = -3y$ sont $C\mathrm{e}^{-3x}$, donc les solutions de (E) sont $y(x) = (x + C)\mathrm{e}^{-3x}$.

**Étape 3 — Utiliser $y(-1) = 0$.**
$y(-1) = (-1 + C)\mathrm{e}^{3} = 0$ donne $C = 1$. Donc $y(x) = (x + 1)\mathrm{e}^{-3x}$.

**Étape 4 — Vérifier.**
$y(-1) = 0$ et $y'(x) = \mathrm{e}^{-3x} - 3(x+1)\mathrm{e}^{-3x} = (-3x-2)\mathrm{e}^{-3x} = -3y(x) + \mathrm{e}^{-3x}$.

> **Conclusion.** La solution cherchée est $y(x) = (x + 1)\mathrm{e}^{-3x}$, soit $\boxed{(x+1)\mathrm{e}^{-3x}}$, c'est-à-dire [code](x+1)*exp(-3*x)[/code].`,
    r`**Étape 1 — Justifier les propositions A et B.**
Si $y_1' = ay_1 + f$ et $y_2' = ay_2 + f$, alors $(y_1 - y_2)' = a(y_1 - y_2) + f - f = a(y_1 - y_2)$ : A est vraie. De même, si $y_p' = ay_p + f$ et $z' = az$, alors $(y_p + z)' = a(y_p + z) + f$ : B est vraie.

**Étape 2 — Réfuter C.**
Toute solution s'écrit $y_p + C\mathrm{e}^{ax}$. Si deux solutions coïncident en $x_0$, alors $C_1\mathrm{e}^{ax_0} = C_2\mathrm{e}^{ax_0}$. Comme $\mathrm{e}^{ax_0} \neq 0$, $C_1 = C_2$ : deux solutions distinctes ne peuvent pas se croiser. C est fausse.

**Étape 3 — Réfuter D.**
La différence de deux solutions vaut $C\mathrm{e}^{ax}$ avec $C\neq0$. Si $a > 0$, elle tend vers $\pm\infty$ en $+\infty$ selon le signe de $C$, et jamais vers $0$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Vérifier la solution particulière.**
Ici $a = \ln 2$, donc $\mathrm{e}^{ax} = \mathrm{e}^{x\ln 2}$. Pour $y_p(x) = x\mathrm{e}^{ax}$, on a $y_p'(x) = \mathrm{e}^{ax} + ax\mathrm{e}^{ax} = ay_p(x) + \mathrm{e}^{ax}$. Donc $y_p$ est solution de (E).

**Étape 2 — Écrire la solution générale.**
Les solutions de $y' = ay$ sont $C\mathrm{e}^{ax}$, donc $y(x) = (x + C)\mathrm{e}^{ax}$.

**Étape 3 — Utiliser $y(1) = 8$.**
Comme $\mathrm{e}^{a} = \mathrm{e}^{\ln 2} = 2$, on a $y(1) = (1 + C)\times2 = 8$, d'où $C = 3$. Ainsi $y(x) = (x + 3)\mathrm{e}^{ax}$.

**Étape 4 — Calculer $y(2)$.**
$\mathrm{e}^{2a} = \mathrm{e}^{2\ln 2} = 4$, donc $y(2) = (2 + 3)\times4 = 20$.

> **Conclusion.** On obtient $y(2) = \boxed{20}$.`,
    r`**Étape 1 — Poser et dériver la solution particulière.**
On cherche $y_p(x) = (\alpha x^2 + \beta x)\mathrm{e}^{2x}$, donc $y_p'(x) = (2\alpha x^2 + (2\alpha + 2\beta)x + \beta)\mathrm{e}^{2x}$.

**Étape 2 — Identifier $\alpha$ et $\beta$.**
En reportant dans $y' = 2y + x\mathrm{e}^{2x}$ puis en divisant par $\mathrm{e}^{2x}$ : $\beta = 0$ et $2\alpha + 2\beta = 2\beta + 1$, d'où $\alpha = \frac{1}{2}$ et $y_p(x) = \frac{1}{2}x^2\mathrm{e}^{2x}$.

**Étape 3 — Solution générale et condition initiale.**
Les solutions sont $y(x) = \left(\frac{x^2}{2} + C\right)\mathrm{e}^{2x}$. La condition $y(0) = 1$ donne $C = 1$, donc $y(x) = \left(1 + \frac{x^2}{2}\right)\mathrm{e}^{2x}$. On vérifie : $y'(x) = (x^2 + x + 2)\mathrm{e}^{2x} = 2y(x) + x\mathrm{e}^{2x}$.

> **Conclusion.** La solution cherchée est $\boxed{\left(1+\frac{x^2}{2}\right)\mathrm{e}^{2x}}$, soit [code](1+x^2/2)*exp(2*x)[/code].`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $a \neq 0$, la fonction $y_p(x) = x\mathrm{e}^{ax}$ vérifie $y_p' = \mathrm{e}^{ax} + ax\mathrm{e}^{ax} = ay_p + \mathrm{e}^{ax}$. Les solutions de (E) sont donc $y(x) = (x + C)\mathrm{e}^{ax}$.

**Étape 2 — Utiliser $y(1) = 0$.**
$(1 + C)\mathrm{e}^{a} = 0$ et $\mathrm{e}^{a} \neq 0$ donnent $C = -1$. La solution est $y(x) = (x - 1)\mathrm{e}^{ax}$, proposition A.

**Étape 3 — Écarter les distracteurs.**
B donne $y(1) = 2\mathrm{e}^{a} \neq 0$. C et D vérifient $y(1) = 0$ sans être solutions : pour C, $y'(x) = (1 + ax)\mathrm{e}^{ax}$ mais $ay(x) + \mathrm{e}^{ax} = (1 + ax)\mathrm{e}^{ax} - a\mathrm{e}^{a}$ ; pour D, $y'(x) = (1 + a(x-1))\mathrm{e}^{a(x-1)}$ alors que $ay(x) + \mathrm{e}^{ax} = (a(x-1) + \mathrm{e}^{a})\mathrm{e}^{a(x-1)}$.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x) = (x - 1)\mathrm{e}^{ax}$ ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
L'équation $\theta' = -0{,}2\theta + 6$ a pour solution particulière constante $\theta_p = -\frac{6}{-0{,}2} = 30$, car $-0{,}2\times30 + 6 = 0$. Les solutions sont $\theta(t) = 30 + C\mathrm{e}^{-0{,}2t}$.

**Étape 2 — Utiliser $\theta(0) = 10$.**
$30 + C = 10$ donne $C = -20$, donc $\theta(t) = 30 - 20\mathrm{e}^{-0{,}2t}$.

**Étape 3 — Résoudre $\theta(t) = 20$.**
$30 - 20\mathrm{e}^{-0{,}2t} = 20$ équivaut à $20\mathrm{e}^{-0{,}2t} = 10$, soit $\mathrm{e}^{-0{,}2t} = \frac{1}{2}$. En appliquant $\ln$ : $-0{,}2t = -\ln 2$, d'où $t = 5\ln 2$.

**Étape 4 — Arrondir.**
$5\ln 2 \approx 5\times0{,}693147 = 3{,}4657$, soit $3{,}47$ au centième.

> **Conclusion.** La température atteint $20$ degrés au bout de $5\ln 2$ minutes, soit $\boxed{3{,}47}$ minutes (arrondi au centième).`,
    r`**Étape 1 — Écrire la solution générale.**
Pour $a \neq 0$, la fonction $y_p(x) = x\mathrm{e}^{ax}$ est solution particulière de $y' = ay + \mathrm{e}^{ax}$, car $y_p'(x) = \mathrm{e}^{ax} + ax\mathrm{e}^{ax} = ay_p(x) + \mathrm{e}^{ax}$. Les solutions de (E) sont donc $y(x) = (x + C)\mathrm{e}^{ax}$.

**Étape 2 — Traduire $y_k(0) = k$.**
$y_k(0) = (0 + C)\mathrm{e}^{0} = C$, donc $C = k$ et $y_k(x) = (x + k)\mathrm{e}^{ax}$.

**Étape 3 — Étudier le signe et écarter les distracteurs.**
Comme $\mathrm{e}^{ax} > 0$, $y_k(x) = 0$ équivaut à $x = -k$ : C est vraie. A vérifie $y(0) = k$ mais $y' - ay = -\mathrm{e}^{ax}$. B vérifie $y(0) = k$ mais $y' - ay = \mathrm{e}^{ax} - ak \neq \mathrm{e}^{ax}$ si $k \neq 0$. Enfin $y_k(k) = 2k\mathrm{e}^{ak} \neq 0$ si $k \neq 0$, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $y_k$ s'annule exactement en $x = -k$ ».`,
  ],
  "tle-exponentielle-p7-s1": [
    r`**Étape 1 — Utiliser la forme générale des solutions.** Les solutions de $y'=3y$ sur $\mathbb{R}$ sont les fonctions $y(x)=C\mathrm{e}^{3x}$, où $C$ est un réel.

**Étape 2 — Exploiter la condition initiale.** En $x=0$, on a $y(0)=C\mathrm{e}^{0}=C$ puisque $\mathrm{e}^0=1$. La condition $y(0)=5$ donne donc $C=5$.

**Étape 3 — Vérifier.** La fonction $y(x)=5\mathrm{e}^{3x}$ vérifie $y(0)=5$ et $y'(x)=15\mathrm{e}^{3x}=3y(x)$ : c'est bien la solution cherchée.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître un résultat de cours.** Les fonctions solutions de l'équation différentielle $y'=ay$ sur $\mathbb{R}$ (avec $a\in\mathbb{R}$) sont exactement les fonctions de la forme $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$.

**Étape 2 — Vérifier.** Pour $y(x)=C\mathrm{e}^{ax}$, on a $y'(x)=C\times a\mathrm{e}^{ax}=a\,y(x)$. La proposition B est correcte.

**Étape 3 — Écarter les autres.** Pour $y(x)=\mathrm{e}^{ax}+C$, on obtient $y'(x)=a\mathrm{e}^{ax}$, qui vaut $ay(x)$ seulement si $aC=0$. La fonction $C\mathrm{e}^{x}$ donne $y'=C\mathrm{e}^{x}=y$, soit $a=1$ seulement. Enfin $Cx\mathrm{e}^{ax}$ n'est pas solution : sa dérivée contient un terme en $C\mathrm{e}^{ax}$ en plus.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer la dérivée.** Posons $f(x)=2\mathrm{e}^{3x}$. En utilisant $(\mathrm{e}^{u})'=u'\mathrm{e}^{u}$ avec $u(x)=3x$, on obtient $f'(x)=2\times 3\mathrm{e}^{3x}=6\mathrm{e}^{3x}$.

**Étape 2 — Comparer à $3f(x)$.** On a $3f(x)=3\times 2\mathrm{e}^{3x}=6\mathrm{e}^{3x}$. Donc $f'(x)=3f(x)$ pour tout réel $x$.

**Étape 3 — Conclure.** La fonction $f$ vérifie l'équation $y'=3y$ sur $\mathbb{R}$ : c'est une solution (avec $C=2$). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la fonction $x\mapsto 2\mathrm{e}^{3x}$ est solution de $y'=3y$.`,
    r`**Étape 1 — Valider A, B et D.** Les solutions de $y'=2y$ sont les fonctions $x\mapsto C\mathrm{e}^{2x}$, $C\in\mathbb{R}$. Pour $C=1$, on obtient $\mathrm{e}^{2x}$ : A est vraie. Pour $C=5$, on obtient $5\mathrm{e}^{2x}$ : B est vraie. Pour $C=-3$, on obtient $-3\mathrm{e}^{2x}$ : D est vraie.

**Étape 2 — Réfuter C.** Pour $f(x)=\mathrm{e}^{x^2}$, la dérivée est $f'(x)=2x\,\mathrm{e}^{x^2}$ (avec $u(x)=x^2$, $u'(x)=2x$). Or $2f(x)=2\mathrm{e}^{x^2}$. Ces expressions ne sont égales que pour $x=1$, pas pour tout réel $x$.

**Étape 3 — Conclure.** La fonction $\mathrm{e}^{x^2}$ n'est pas solution de $y'=2y$. Seules A, B et D le sont.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto \mathrm{e}^{2x}$ », la proposition B : « $x\mapsto 5\mathrm{e}^{2x}$ » et la proposition D : « $x\mapsto -3\mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Résoudre l'équation.** Les solutions de $y'=4y$ sont les fonctions $y(x)=C\mathrm{e}^{4x}$. La condition $y(0)=3$ donne $C=3$, donc $y(x)=3\mathrm{e}^{4x}$.

**Étape 2 — Calculer la dérivée.** On a $y'(x)=3\times 4\mathrm{e}^{4x}=12\mathrm{e}^{4x}$, ce qui est cohérent avec $y'=4y$.

**Étape 3 — Évaluer en $0$.** On obtient $y'(0)=12\mathrm{e}^{0}=12$. On peut aussi utiliser directement $y'(0)=4y(0)=4\times 3=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Rappeler la forme générale.** Les solutions de $y'=ay$ sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C$ est un réel.

**Étape 2 — Utiliser la condition initiale.** En $x=0$, on a $y(0)=C\mathrm{e}^{a\times 0}=C$. La condition $y(0)=y_0$ impose donc $C=y_0$.

**Étape 3 — Conclure.** La solution est $x\mapsto y_0\mathrm{e}^{ax}$ : c'est la proposition C. Les propositions A, B et D ne vérifient pas l'équation pour $a\ne 1$ ou ne donnent pas $y(0)=y_0$.

> **Conclusion.** La bonne réponse est la proposition C : « $y_0\mathrm{e}^{ax}$ ».`,
    r`**Étape 1 — Déterminer la solution.** Les solutions de l'équation $y'=2y$ sur $\mathbb{R}$ sont les fonctions $y(x)=C\mathrm{e}^{2x}$, où $C$ est un réel. La condition initiale $y(0)=3$ donne $y(0)=C\mathrm{e}^{0}=C=3$, donc $y(x)=3\mathrm{e}^{2x}$.

**Étape 2 — Dériver la solution.** En utilisant $(\mathrm{e}^{u})'=u'\mathrm{e}^{u}$ avec $u(x)=2x$, on obtient $y'(x)=3\times 2\mathrm{e}^{2x}=6\mathrm{e}^{2x}$.

**Étape 3 — Évaluer en $0$.** On remplace $x$ par $0$ : $y'(0)=6\mathrm{e}^{0}=6\times 1=6$. On peut contrôler ce résultat directement avec l'équation : $y'(0)=2y(0)=2\times 3=6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée.** Posons $f(x)=\mathrm{e}^{3x}+2$. La dérivée de $\mathrm{e}^{3x}$ est $3\mathrm{e}^{3x}$ et la dérivée de la constante $2$ est $0$, donc $f'(x)=3\mathrm{e}^{3x}$.

**Étape 2 — Comparer à $3f(x)$.** On a $3f(x)=3\left(\mathrm{e}^{3x}+2\right)=3\mathrm{e}^{3x}+6$. Ainsi $f'(x)=3f(x)-6$, et non $3f(x)$.

**Étape 3 — Conclure avec un contre-exemple.** En $x=0$, $f'(0)=3$ tandis que $3f(0)=3\times 3=9$. La fonction proposée n'est pas solution de $y'=3y$ : l'ajout d'une constante non nulle détruit la solution. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la fonction $x\mapsto \mathrm{e}^{3x}+2$ n'est pas solution de $y'=3y$.`,
    r`**Étape 1 — Valider A, B et C.** Le cours affirme que les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$ : A est vraie. La condition $y(0)=C$ donne la solution $x\mapsto y_0\mathrm{e}^{ax}$ : B est vraie. Pour $C=0$, la fonction nulle vérifie $y'=0=ay$ : C est vraie.

**Étape 2 — Réfuter D.** Si $y$ est solution de $y'=ay$ et $y(0)=0$, alors $y(0)=C=0$, donc $y$ est la fonction nulle. Il n'existe aucune autre solution vérifiant $y(0)=0$. D est fausse.

**Étape 3 — Conclure.** Les affirmations A, B et C sont les seules vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $a$, les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$. », la proposition B : « La solution de $y'=ay$ telle que $y(0)=y_0$ est $x\mapsto y_0\mathrm{e}^{ax}$. » et la proposition C : « La fonction nulle est solution de $y'=ay$ pour tout réel $a$. ».`,
    r`**Étape 1 — Déterminer la solution.** Pour $y'=-3y$ avec $y(0)=4$, les solutions sont $y(x)=C\mathrm{e}^{-3x}$ et $y(0)=C=4$, donc $y(x)=4\mathrm{e}^{-3x}$.

**Étape 2 — Dériver.** On a $y'(x)=4\times(-3)\mathrm{e}^{-3x}=-12\mathrm{e}^{-3x}$.

**Étape 3 — Évaluer en $0$.** On obtient $y'(0)=-12\mathrm{e}^{0}=-12$. On vérifie directement $y'(0)=a\,y(0)=-3\times 4=-12$.

> **Conclusion.** La valeur cherchée est $\boxed{-12}$.`,
    r`**Étape 1 — Utiliser la forme des solutions.** Les solutions de $y'=2y$ sont les fonctions $y(x)=C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Imposer $y(0)=5$.** En $x=0$, $y(0)=C\mathrm{e}^{0}=C$. La condition $y(0)=5$ impose donc $C=5$, et la solution est $y(x)=5\mathrm{e}^{2x}$.

**Étape 3 — Choisir la proposition.** On obtient $y=5\mathrm{e}^{2x}$, ce qui correspond à la proposition D. Les propositions A, B et C ne vérifient pas toutes les deux $y'=2y$ et $y(0)=5$.

> **Conclusion.** La bonne réponse est la proposition D : « $y=5\mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Calculer la dérivée.** Posons $f(x)=\mathrm{e}^{-x}$. Avec $u(x)=-x$, $u'(x)=-1$, on obtient $f'(x)=-\mathrm{e}^{-x}$.

**Étape 2 — Comparer à $-f(x)$.** On a $-f(x)=-\mathrm{e}^{-x}$. Donc $f'(x)=-f(x)$ pour tout réel $x$.

**Étape 3 — Conclure.** La fonction $f$ est solution de $y'=-y$ sur $\mathbb{R}$ (c'est le cas $C=1$, $a=-1$). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la fonction $x\mapsto \mathrm{e}^{-x}$ est solution de $y'=-y$.`,
    r`**Étape 1 — Valider A.** Les solutions de $y'=4y$ sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{4x}$, $C\in\mathbb{R}$ : A est vraie.

**Étape 2 — Valider B.** Pour $y(x)=C\mathrm{e}^{4x}$, la condition $y(0)=3$ donne $C=3$, donc $y(x)=3\mathrm{e}^{4x}$ : B est vraie.

**Étape 3 — Réfuter C et valider D.** Pour $y(x)=\mathrm{e}^{x}$, on a $y'(x)=\mathrm{e}^{x}$ et $4y(x)=4\mathrm{e}^{x}$ : la fonction n'est pas solution de $y'=4y$. C est fausse. Enfin, pour $C=0$ dans la forme générale, la fonction nulle est solution : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les solutions sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{4x}$, $C\in\mathbb{R}$. », la proposition B : « La solution vérifiant $y(0)=3$ est $x\mapsto 3\mathrm{e}^{4x}$. » et la proposition D : « La fonction nulle est solution. ».`,
    r`**Étape 1 — Calculer la dérivée.** Posons $f(x)=\mathrm{e}^{5x}$. Sa dérivée est $f'(x)=5\mathrm{e}^{5x}$.

**Étape 2 — Écrire la condition.** Pour que $f$ soit solution de $y'=ay$, il faut que $f'(x)=a\,f(x)$ pour tout réel $x$, c'est-à-dire $5\mathrm{e}^{5x}=a\,\mathrm{e}^{5x}$ pour tout $x$.

**Étape 3 — Identifier $a$.** Comme $\mathrm{e}^{5x}>0$ pour tout $x$, on peut diviser par $\mathrm{e}^{5x}$ : on obtient $a=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer la solution.** Les solutions de $y'=-y$ sont les fonctions $y(x)=C\mathrm{e}^{-x}$. La condition $y(0)=3$ donne $C=3$, donc $y(x)=3\mathrm{e}^{-x}$.

**Étape 2 — Dériver.** On obtient $y'(x)=3\times(-1)\mathrm{e}^{-x}=-3\mathrm{e}^{-x}$.

**Étape 3 — Évaluer en $0$.** Ainsi $y'(0)=-3\mathrm{e}^{0}=-3$. On peut aussi écrire directement $y'(0)=a\,y(0)=(-1)\times 3=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Écrire la forme générale.** Pour l'équation $y'=ay$ avec $a\ne 0$, les solutions sur $\mathbb{R}$ sont les fonctions $y(x)=C\mathrm{e}^{ax}$, où $C$ est un réel.

**Étape 2 — Évaluer en $0$.** On a $y(0)=C\mathrm{e}^{a\times 0}=C\mathrm{e}^{0}=C$. La valeur de $y(0)$ est donc exactement la constante $C$.

**Étape 3 — Conclure.** Donner $y(0)=y_0$ fixe $C=y_0$ de manière unique, donc $y(x)=y_0\mathrm{e}^{ax}$ : c'est la proposition A. Les propositions B, C et D donnent une mauvaise valeur de $C$ ou une forme qui ne vérifie pas l'équation.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $y(0)=C$, ce qui fixe l'unique constante $C$ dans $y(x)=C\mathrm{e}^{ax}$. ».`,
    r`**Étape 1 — Calculer la dérivée.** Posons $f(x)=3\mathrm{e}^{2x}$. Alors $f'(x)=3\times 2\mathrm{e}^{2x}=6\mathrm{e}^{2x}$.

**Étape 2 — Comparer à $6f(x)$.** On a $6f(x)=6\times 3\mathrm{e}^{2x}=18\mathrm{e}^{2x}$. Or $6\mathrm{e}^{2x}\ne 18\mathrm{e}^{2x}$ pour tout $x$ (par exemple en $x=0$ : $6\ne 18$).

**Étape 3 — Conclure.** La fonction $f$ vérifie $f'=2f$ et non $f'=6f$ : elle n'est pas solution de $y'=6y$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la fonction $x\mapsto 3\mathrm{e}^{2x}$ est solution de $y'=2y$, pas de $y'=6y$.`,
    r`**Étape 1 — Valider A et B.** Les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$ : A est vraie. En $x=0$, $y(0)=C$, donc la condition $y(0)=y_0$ donne $C=y_0$ et $y(x)=y_0\mathrm{e}^{ax}$ : B est vraie.

**Étape 2 — Réfuter C.** Pour $f(x)=\mathrm{e}^{-2x}$, on a $f'(x)=-2\mathrm{e}^{-2x}$, tandis que $2f(x)=2\mathrm{e}^{-2x}$. Les deux expressions sont opposées, donc $f$ est solution de $y'=-2y$ et non de $y'=2y$. C est fausse.

**Étape 3 — Valider D.** Pour $g(x)=C\mathrm{e}^{-2x}$, on a $g'(x)=-2C\mathrm{e}^{-2x}=-2g(x)$ pour tout réel $C$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les solutions de $y'=ay$ sur $\mathbb{R}$ sont $x\mapsto C\mathrm{e}^{ax}$, $C\in\mathbb{R}$. », la proposition B : « La solution de $y'=ay$ vérifiant $y(0)=y_0$ est $x\mapsto y_0\mathrm{e}^{ax}$. » et la proposition D : « La fonction $x\mapsto C\mathrm{e}^{-2x}$ est solution de $y'=-2y$ pour tout réel $C$. ».`,
    r`**Étape 1 — Écrire la solution générale.** Les solutions de $y'=ay$ sont $y(x)=C\mathrm{e}^{ax}$. La condition $y(0)=2$ donne $C=2$, donc $y(x)=2\mathrm{e}^{ax}$.

**Étape 2 — Utiliser $y(1)=2\mathrm{e}^{3}$.** En $x=1$, on obtient $y(1)=2\mathrm{e}^{a\times 1}=2\mathrm{e}^{a}$. La condition s'écrit donc $2\mathrm{e}^{a}=2\mathrm{e}^{3}$.

**Étape 3 — Identifier $a$.** En divisant par $2>0$ : $\mathrm{e}^{a}=\mathrm{e}^{3}$. La fonction exponentielle étant strictement croissante (donc injective), on conclut $a=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule générale.** Les solutions de $y'=2y$ sont les fonctions $y(x)=C\mathrm{e}^{2x}$, $C\in\mathbb{R}$.

**Étape 2 — Utiliser $y(0)=-1$.** En $x=0$, $y(0)=C\mathrm{e}^{0}=C$. La condition donne donc $C=-1$, et $y(x)=-\mathrm{e}^{2x}$.

**Étape 3 — Choisir la proposition.** On obtient $y(x)=-\mathrm{e}^{2x}$, ce qui correspond à la proposition B. On vérifie : $y(0)=-1$ et $y'(x)=-2\mathrm{e}^{2x}=2y(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x)=-\mathrm{e}^{2x}$ ».`,
  ],
  "tle-exponentielle-p10-s4": [
    r`**Étape 1 — Écrire la forme générale des solutions.**
Pour l'équation $y'=5y$, le théorème donne $y(x)=C\mathrm{e}^{5x}$, où $C$ est un réel constant.

**Étape 2 — Utiliser la condition initiale.**
La condition $y(0)=4$ donne $C\mathrm{e}^{5\times0}=4$, c'est-à-dire $C\mathrm{e}^0=4$. Comme $\mathrm{e}^0=1$, on obtient $C=4$.

**Étape 3 — Conclure.**
La solution est $y(x)=4\mathrm{e}^{5x}$, donc la constante vaut $4$. On peut vérifier que $y(0)=4$ et que $y'=5y$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour tout réel $a$, les solutions sur $\mathbb{R}$ de l'équation différentielle $y'=ay$ sont exactement les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C$ parcourt $\mathbb{R}$.

**Étape 2 — Identifier la proposition.**
Cette forme correspond à la proposition B. Les propositions A, C et D sont incorrectes : elles utilisent $C\mathrm{e}^{-ax}$, $Ca\mathrm{e}^x$ ou $Cx\mathrm{e}^{ax}$, qui ne vérifient pas $y'=ay$ en général.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto C\mathrm{e}^{ax}$ ».`,
    r`**Étape 1 — Appliquer le théorème avec $a=2$.**
Pour l'équation $y'=2y$, les solutions sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$.

**Étape 2 — Vérifier la forme proposée.**
Les fonctions $x\mapsto C\mathrm{e}^{2x}$ sont donc bien exactement les solutions de $y'=2y$. En dérivant, on retrouve $y'=2C\mathrm{e}^{2x}=2y$.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie, la réponse est positive. On peut vérifier que $C=1$ redonne la solution $x\mapsto\mathrm{e}^{2x}$.

> **Conclusion.** La réponse est « oui » : les solutions de $y'=2y$ sont les fonctions $x\mapsto C\mathrm{e}^{2x}$.`,
    r`**Étape 1 — Dériver la fonction.**
La fonction $f(x)=\mathrm{e}^{3x}$ a pour dérivée $f'(x)=3\mathrm{e}^{3x}$, car la dérivée de $\mathrm{e}^{u}$ est $u'\mathrm{e}^{u}$ avec $u(x)=3x$.

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$, on obtient $f'(0)=3\mathrm{e}^{3\times0}=3\mathrm{e}^0=3\times1=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. On peut vérifier que $f$ est l'unique solution de $y'=3y$ telle que $y(0)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser le théorème.**
Les solutions de $y'=2y$ s'écrivent $y(x)=C\mathrm{e}^{2x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Déterminer $C$.**
La condition $y(0)=3$ donne $C\mathrm{e}^0=3$, donc $C=3$. La solution est donc $y(x)=3\mathrm{e}^{2x}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition C. Les propositions A, B et D sont incorrectes : elles ne vérifient ni $y'=2y$ ni $y(0)=3$.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto3\mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Écrire la solution.**
Pour $y'=-3y$ avec $y(0)=2$, le théorème donne $y(x)=2\mathrm{e}^{-3x}$.

**Étape 2 — Dériver.**
On dérive : $y'(x)=2\times(-3)\mathrm{e}^{-3x}=-6\mathrm{e}^{-3x}$. En $x=0$, on obtient $y'(0)=-6\mathrm{e}^0=-6$.

**Étape 3 — Conclure.**
La valeur cherchée est $-6$. On peut vérifier que $y'(0)=-3y(0)=-3\times2=-6$, ce qui est cohérent avec l'équation différentielle.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Tester la première fonction.**
Pour $f(x)=\mathrm{e}^{4x}$, on a $f'(x)=4\mathrm{e}^{4x}=4f(x)$. La fonction $f$ est donc solution de $y'=4y$, ce qui correspond à la proposition A.

**Étape 2 — Écarter les autres propositions.**
Pour $\mathrm{e}^{-4x}$, la dérivée vaut $-4\mathrm{e}^{-4x}\ne4\mathrm{e}^{-4x}$. Pour $4x$, la dérivée vaut $4$ et non $16x$. Pour $x^4$, la dérivée vaut $4x^3$ et non $4x^4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto\mathrm{e}^{4x}$ ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
Posons $f(x)=\mathrm{e}^{-x}$. La dérivée de $\mathrm{e}^{u}$ est $u'\mathrm{e}^{u}$ avec $u(x)=-x$ et $u'(x)=-1$. Donc $f'(x)=-\mathrm{e}^{-x}$.

**Étape 2 — Comparer à $-f$.**
On a $f'(x)=-\mathrm{e}^{-x}=-f(x)$. La fonction $f$ vérifie donc bien $y'=-y$.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie, la réponse est positive. On peut vérifier qu'il s'agit de l'unique solution telle que $y(0)=1$.

> **Conclusion.** La réponse est « oui » : $x\mapsto\mathrm{e}^{-x}$ est bien solution de $y'=-y$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le théorème du cours, les solutions de $y'=ay$ sont $x\mapsto C\mathrm{e}^{ax}$. B est vraie : la condition $y(0)=y_0$ donne $C\mathrm{e}^0=y_0$, donc $C=y_0$ et l'unique solution est $x\mapsto y_0\mathrm{e}^{ax}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en dérivant $z(x)=y(x)\mathrm{e}^{-ax}$ comme un produit, $z'(x)=y'(x)\mathrm{e}^{-ax}-ay(x)\mathrm{e}^{-ax}=(y'(x)-ay(x))\mathrm{e}^{-ax}$. D est fausse : les constantes $C$ et $a$ sont mal placées et $x\mapsto a\mathrm{e}^{Cx}$ ne vérifie pas $y'=ay$ en général.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les solutions sur $\mathbb{R}$ de $y'=ay$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$ », la proposition B : « pour $y'=ay$ et $y(0)=y_0$, l'unique solution est $x\mapsto y_0\mathrm{e}^{ax}$ » et la proposition C : « si $z(x)=y(x)\mathrm{e}^{-ax}$, alors $z'(x)=(y'(x)-ay(x))\mathrm{e}^{-ax}$ ».`,
    r`**Étape 1 — Utiliser la forme générale.**
Les solutions de $y'=3y$ sont $y(x)=C\mathrm{e}^{3x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $y(0)=-1$ donne $C\mathrm{e}^0=-1$, donc $C=-1$. Ainsi $y(x)=-\mathrm{e}^{3x}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition D. Les propositions A, B et C sont incorrectes : elles ne donnent pas $y(0)=-1$ ou ne vérifient pas l'équation.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto-\mathrm{e}^{3x}$ ».`,
    r`**Étape 1 — Écrire la solution.**
L'unique solution de $y'=2y$ telle que $y(0)=3$ est $y(x)=3\mathrm{e}^{2x}$.

**Étape 2 — Évaluer en $\ln2$.**
On remplace $x$ par $\ln2$ : $y(\ln2)=3\mathrm{e}^{2\ln2}$. Or $2\ln2=\ln(2^2)=\ln4$, donc $y(\ln2)=3\mathrm{e}^{\ln4}=3\times4=12$.

**Étape 3 — Conclure.**
La valeur cherchée est $12$. On peut vérifier que $\mathrm{e}^{\ln4}=4$ par la propriété fondamentale du logarithme.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Dériver $z$ comme un produit.**
On a $z(x)=y(x)\mathrm{e}^{-ax}$. En dérivant, $z'(x)=y'(x)\mathrm{e}^{-ax}+y(x)\times(-a)\mathrm{e}^{-ax}=(y'(x)-ay(x))\mathrm{e}^{-ax}$.

**Étape 2 — Utiliser l'équation différentielle.**
Comme $y$ est solution de $y'=ay$, on a $y'(x)-ay(x)=0$ pour tout $x$. Donc $z'(x)=0$ pour tout $x$.

**Étape 3 — Conclure.**
On obtient $z'=0$, ce qui correspond à la proposition C. Les propositions A, B et D sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=0$ ».`,
    r`**Étape 1 — Écrire la forme générale.**
Les solutions de $y'=2y$ sont les fonctions $y(x)=C\mathrm{e}^{2x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser $y(0)=0$.**
La condition $y(0)=0$ donne $C\mathrm{e}^0=0$, donc $C=0$. La solution est alors $y(x)=0\times\mathrm{e}^{2x}=0$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'unique solution est bien la fonction nulle, donc l'affirmation est vraie et la réponse est positive. La fonction nulle vérifie bien $y'=0=2y$.

> **Conclusion.** La réponse est « oui » : l'unique solution de $y'=2y$ telle que $y(0)=0$ est la fonction nulle.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $y(x)=\mathrm{e}^{3x}$ vérifie $y'=3\mathrm{e}^{3x}=3y$ et $y(0)=1$. B est vraie : $y(x)=2\mathrm{e}^{-x}$ vérifie $y'=-2\mathrm{e}^{-x}=-y$ et $y(0)=2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le théorème donnant toutes les solutions de $y'=ay$. D est fausse : la solution de $y'=2y$ telle que $y(0)=3$ est $x\mapsto3\mathrm{e}^{2x}$ et non $3\mathrm{e}^{x/2}$, car le coefficient dans l'exponentielle doit être $a=2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'unique solution de $y'=3y$ telle que $y(0)=1$ est $x\mapsto\mathrm{e}^{3x}$ », la proposition B : « l'unique solution de $y'=-y$ telle que $y(0)=2$ est $x\mapsto2\mathrm{e}^{-x}$ » et la proposition C : « la solution générale de $y'=ay$ est $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Écrire la solution.**
L'unique solution de $y'=y$ telle que $y(0)=2$ est $y(x)=2\mathrm{e}^{x}$.

**Étape 2 — Évaluer en $\ln3$.**
On obtient $y(\ln3)=2\mathrm{e}^{\ln3}=2\times3=6$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$. On peut vérifier que $y(\ln3)=2\times3$ par la propriété $\mathrm{e}^{\ln a}=a$ pour $a>0$. Le résultat est cohérent avec l'équation $y'=y$ : la fonction double lorsque $x$ augmente de $\ln2$, et ici on évalue en $\ln3$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Écrire la solution.**
L'unique solution de $y'=-2y$ telle que $y(0)=4$ est $y(x)=4\mathrm{e}^{-2x}$.

**Étape 2 — Évaluer en $\ln2$.**
On a $y(\ln2)=4\mathrm{e}^{-2\ln2}$. Or $-2\ln2=\ln(2^{-2})=\ln\frac14$, donc $y(\ln2)=4\times\frac14=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que $\mathrm{e}^{-2\ln2}=\frac{1}{\mathrm{e}^{2\ln2}}=\frac14$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la solution.**
L'unique solution de $y'=2y$ telle que $y(0)=3$ est $y(x)=3\mathrm{e}^{2x}$.

**Étape 2 — Résoudre $y(x)=12$.**
L'équation $3\mathrm{e}^{2x}=12$ équivaut à $\mathrm{e}^{2x}=4$. Or $4=\mathrm{e}^{\ln4}=\mathrm{e}^{2\ln2}$, donc $2x=2\ln2$ par injectivité de l'exponentielle.

**Étape 3 — Conclure.**
On obtient $x=\ln2$, ce qui correspond à la proposition A. Les valeurs $\ln4$, $\ln12$ et $2$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\ln2$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
Pour $y'=-y$ et $y(0)=1$, l'unique solution est $y(x)=1\times\mathrm{e}^{-x}=\mathrm{e}^{-x}$.

**Étape 2 — Vérifier.**
On a bien $y(0)=\mathrm{e}^0=1$ et $y'(x)=-\mathrm{e}^{-x}=-y(x)$. La fonction proposée est donc l'unique solution.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie et la réponse est positive. L'unicité vient de la condition initiale qui fixe la constante $C$ à $1$.

> **Conclusion.** La réponse est « oui » : l'unique solution de $y'=-y$ telle que $y(0)=1$ est $x\mapsto\mathrm{e}^{-x}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $z'=y'\mathrm{e}^{-ax}-ay\mathrm{e}^{-ax}=(y'-ay)\mathrm{e}^{-ax}=0$ pour une solution de $y'=ay$. B est vraie : la solution de $y'=2y$ telle que $y(0)=3$ est $y(x)=3\mathrm{e}^{2x}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $y(x)=\mathrm{e}^{-x}$ vérifie $y'=-\mathrm{e}^{-x}=-y$ et $y(0)=1$. D est fausse : la solution de $y'=2y$ telle que $y(0)=3$ est $3\mathrm{e}^{2x}$ et non $3\mathrm{e}^{x/2}$, car le coefficient de $x$ dans l'exponentielle doit être $a=2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $y'=ay$, la fonction $z(x)=y(x)\mathrm{e}^{-ax}$ vérifie $z'=0$ », la proposition B : « l'unique solution de $y'=2y$ telle que $y(0)=3$ est $x\mapsto3\mathrm{e}^{2x}$ » et la proposition C : « l'unique solution de $y'=-y$ telle que $y(0)=1$ est $x\mapsto\mathrm{e}^{-x}$ ».`,
    r`**Étape 1 — Écrire la solution.**
L'unique solution de $y'=y$ telle que $y(0)=\mathrm{e}^{-1}$ est $y(x)=\mathrm{e}^{-1}\mathrm{e}^{x}=\mathrm{e}^{x-1}$.

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $y(1)=\mathrm{e}^{1-1}=\mathrm{e}^0=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que $y(0)=\mathrm{e}^{-1}$ et que $y'=y$. Cette solution vérifie aussi $y(1)=1$, ce qui illustre la propriété $\mathrm{e}^{x-1}$ : la valeur en $1$ vaut $\mathrm{e}^0=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
};
