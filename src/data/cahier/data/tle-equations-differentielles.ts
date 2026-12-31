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
  "tle-equations-differentielles-euler-s0": [
    { title: r`Formule d'itération d'Euler explicite`, prompt: r`Pour approcher la solution de l'équation différentielle $y'=f(x,y)$ avec un pas $h>0$, quelle relation définit la méthode d'Euler explicite ?`, type: "qcm", options: [r`$y_{k+1}=y_k+h\,f(x_k,y_k)$`, r`$y_{k+1}=y_k+h\,f(x_{k+1},y_{k+1})$`, r`$y_{k+1}=y_k+\dfrac{h}{2}\bigl(f(x_k,y_k)+f(x_{k+1},y_{k+1})\bigr)$`, r`$y_{k+1}=f(x_k,y_k)+h\,y_k$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Un pas d'Euler pour y' = 3x - 1`, prompt: r`On considère l'équation différentielle $y'=3x-1$ et la condition initiale $y(0)=2$. On applique la méthode d'Euler avec le pas $h=0{,}5$. Calculer $y_1$, la valeur approchée de $y(0{,}5)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Nature de l'approximation sur un intervalle`, prompt: r`Compléter la phrase suivante issue du principe de la méthode d'Euler : sur l'intervalle $[x_k\,;\,x_{k+1}]$, on remplace la solution $y$ par son approximation ... en $x_k$. Donner l'expression attendue en deux mots.`, type: "short", answer: { type: "short", accepted: ["affine tangente"] }, difficulty: 1 },
    { title: r`Récurrence d'Euler pour y' = 3y + 2`, prompt: r`On considère l'équation différentielle $y'=3y+2$ et un pas $h=0{,}2$. Exprimer $y_{k+1}$ en fonction de $y_k$ sous la forme $a\,y_k+b$, avec $a$ et $b$ réels.`, type: "expression", answer: { type: "expression", expected: "1.6*y+0.4", variable: "y" }, difficulty: 1 },
    { title: r`Deuxième itéré pour y' = x + y`, prompt: r`On considère l'équation différentielle $y'=x+y$ avec $y(0)=1$. On applique la méthode d'Euler avec le pas $h=0{,}5$. Quelle est la valeur de $y_2$ ?`, type: "qcm", options: [r`$1{,}5$`, r`$2{,}5$`, r`$2{,}25$`, r`$2{,}75$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés de la méthode d'Euler explicite`, prompt: r`À propos de la méthode d'Euler explicite pour une équation $y'=f(x,y)$ avec une condition initiale $y(x_0)=y_0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[x_k\,;\,x_{k+1}]$, on remplace la solution par son approximation affine tangente en $x_k$.`, r`Pour une équation de la forme $y'=f(x)$, la formule devient $y_{k+1}=y_k+h\,f(x_k)$.`, r`Lorsque $y'=ay+b$, la méthode d'Euler ne s'applique pas car le second membre ne dépend pas de $x$.`, r`La méthode d'Euler explicite construit des valeurs approchées $y_k$ par pas successifs.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Deux pas d'Euler pour y' = 1 - y`, prompt: r`On considère l'équation différentielle $y'=1-y$ et la condition initiale $y(0)=0$. On applique la méthode d'Euler avec le pas $h=0{,}25$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 2 },
    { title: r`Deux pas d'Euler pour y' = x - y`, prompt: r`On considère l'équation différentielle $y'=x-y$ et la condition initiale $y(0)=1$. On applique la méthode d'Euler avec le pas $h=0{,}5$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Comparaison d'Euler et de la solution exacte de y' = 2y`, prompt: r`On considère l'équation différentielle $y'=2y$ avec $y(0)=1$, dont la solution exacte est $y(x)=\mathrm{e}^{2x}$. On applique la méthode d'Euler avec le pas $h=0{,}25$ jusqu'à $x_4=1$. La valeur approchée $y_4$ est-elle inférieure ou supérieure à la valeur exacte $y(1)=\mathrm{e}^2\approx 7{,}389$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["inférieure"] }, difficulty: 3 },
    { title: r`Deux pas d'Euler pour y' = x² + y`, prompt: r`On considère l'équation différentielle $y'=x^2+y$ avec $y(0)=1$. On applique la méthode d'Euler avec le pas $h=0{,}2$. Quelle est la valeur de $y_2$ ?`, type: "qcm", options: [r`$1{,}2$`, r`$1{,}472$`, r`$1{,}448$`, r`$1{,}408$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Itéré d'Euler exprimé en fonction du pas`, prompt: r`On considère l'équation $y'=2y+1$. Pour un pas $h>0$, la méthode d'Euler donne $y_{k+1}=y_k+h(2y_k+1)$. En supposant que $y_k=3$, exprimer $y_{k+1}$ en fonction du pas $h$.`, type: "expression", answer: { type: "expression", expected: "3+7*h", variable: "h" }, difficulty: 3 },
    { title: r`Trois pas d'Euler pour y' = 3y`, prompt: r`On considère l'équation $y'=3y$ avec $y(0)=2$. On applique la méthode d'Euler avec le pas $h=0{,}2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La suite d'Euler vérifie $y_{k+1}=1{,}6\,y_k$.`, r`On a $y_2=5{,}12$.`, r`Pour obtenir une valeur approchée en $x=1$, il faut exactement $4$ pas.`, r`$y_2$ est une valeur approchée de $y(0{,}4)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Retrouver le pas connaissant le deuxième itéré`, prompt: r`On considère l'équation $y'=3y$ avec $y(0)=1$. On applique la méthode d'Euler avec un pas $h>0$ constant. On observe que $y_2=2{,}56$. Déterminer la valeur du pas $h$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Expression du n-ième itéré avec un pas 1/n`, prompt: r`On considère l'équation $y'=2y$ avec $y(0)=1$. On pose $h=\dfrac{1}{n}$ où $n$ est un entier strictement positif, et on note $y_k$ les valeurs obtenues par la méthode d'Euler. Quelle expression donne $y_n$, approximation de $y(1)$ ?`, type: "qcm", options: [r`$(1+h)^{2n}$`, r`$(1+2h)^{n-1}$`, r`$(1+h)^{n}$`, r`$(1+2h)^{n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule explicite des itérés pour y' = 3y`, prompt: r`On considère l'équation $y'=3y$ avec $y(0)=2$ et un pas constant $h=0{,}2$. Exprimer $y_k$ en fonction de l'entier $k$.`, type: "expression", answer: { type: "expression", expected: "2*1.6^k", variable: "k" }, difficulty: 4 },
    { title: r`Lecture d'un tableau d'itérés d'Euler`, prompt: r`On considère l'équation $y'=2y$ avec $y(0)=1$, de solution exacte $y(x)=\mathrm{e}^{2x}$. On applique la méthode d'Euler avec le pas $h=0{,}2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La relation de récurrence est $y_{k+1}=1{,}4\,y_k$.`, r`La valeur $y_5$ est une approximation de $y(1)$.`, r`On a $y_5=1{,}4^5$.`, r`On a $y_5>\mathrm{e}^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de pas pour dépasser un seuil`, prompt: r`On considère l'équation $y'=y+1$ avec $y(0)=0$. On applique la méthode d'Euler avec le pas $h=0{,}5$. Quel est le plus petit entier $k$ tel que $y_k>5$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Trois pas d'Euler pour y' = x² + y²`, prompt: r`On considère l'équation différentielle $y'=x^2+y^2$ avec $y(0)=0{,}5$. On applique la méthode d'Euler avec le pas $h=0{,}2$. Calculer $y_3$, puis donner sa valeur arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.727, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Somme d'Euler pour y' = 2x avec n pas égaux`, prompt: r`On considère l'équation $y'=2x$ avec $y(0)=0$. On découpe $[0\,;\,1]$ en $n$ pas égaux, avec $n\ge1$ et $h=\dfrac{1}{n}$. On note $y_n$ la valeur obtenue par la méthode d'Euler en $x_n=1$. Quelle expression donne $y_n$ ?`, type: "qcm", options: [r`$1+\dfrac{1}{n}$`, r`$1-\dfrac{1}{2n}$`, r`$\dfrac{n-1}{2n}$`, r`$1-\dfrac{1}{n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Formule explicite des itérés pour y' = 2y + 3`, prompt: r`On considère l'équation différentielle $y'=2y+3$ avec $y(0)=1$ et un pas constant $h=0{,}1$. Exprimer $y_k$ en fonction de l'entier $k$.`, type: "expression", answer: { type: "expression", expected: "(5/2)*1.2^k-3/2", variable: "k" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-euler-s1": [
    { title: r`Pas d'Euler pour une subdivision`, prompt: r`On approche $y(b)$ sur l'intervalle $[x_0\,;\,b]$ par la méthode d'Euler avec $x_0 = 1$, $b = 3$ et $N = 8$ pas. Quelle est la valeur du pas $h$ ?`, type: "qcm", options: [r`$\frac{1}{8}$`, r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier pas d'Euler pour y' = 2x + 1`, prompt: r`On considère la fonction $f$ définie par $f(x) = 2x + 1$ et la solution de $y' = f(x)$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h = 0{,}5$. Calculer $y_1$, première approximation après un pas.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Nombre de pas sur un intervalle donné`, prompt: r`On veut appliquer la méthode d'Euler sur l'intervalle $[0\,;\,2]$ avec un pas $h = 0{,}25$. Combien de pas $N$ faut-il choisir ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 1 },
    { title: r`y_1 en fonction du pas h`, prompt: r`On considère la solution de $y' = x + y$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h > 0$. Exprimer $y_1$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "1+h", variable: "h" }, difficulty: 1 },
    { title: r`Ordre des affectations dans la boucle`, prompt: r`Dans l'algorithme de la méthode d'Euler, à l'étape 3, on répète $N$ fois deux affectations. Laquelle des descriptions suivantes est correcte ?`, type: "qcm", options: [r`On calcule d'abord $y \leftarrow y + h\,f(x,y)$ avec l'ancienne valeur de $x$, puis on affecte $x \leftarrow x + h$`, r`On calcule d'abord $x \leftarrow x + h$, puis on affecte $y \leftarrow y + h\,f(x,y)$ en utilisant cette nouvelle valeur de $x$`, r`On peut effectuer les deux affectations dans n'importe quel ordre, car elles portent sur des variables différentes et sont donc indépendantes`, r`On calcule $y \leftarrow y + h\,f(x+h,y)$ puis on affecte $x \leftarrow x + h$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux pas d'Euler pour y' = x^2`, prompt: r`On applique la méthode d'Euler à l'équation $y' = x^2$ avec la condition initiale $y(0) = 0$, sur l'intervalle $[0\,;\,1]$ avec $N = 2$ pas. Calculer $y_2$, approximation de $y(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Deux pas d'Euler pour y' = y`, prompt: r`On considère la solution de $y' = y$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h = 0{,}5$. Quelle est la valeur de $y_2$ ?`, type: "qcm", options: [r`$2$`, r`$1{,}75$`, r`$2{,}25$`, r`$2{,}5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`y_2 en fonction du pas h pour y' = 2y`, prompt: r`On considère la solution de $y' = 2y$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h > 0$. Exprimer $y_2$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1+4*h+4*h^2", variable: "h" }, difficulty: 2 },
    { title: r`Vocabulaire et formules de la méthode d'Euler`, prompt: r`À propos de la méthode d'Euler pour approcher $y(b)$ sur $[x_0\,;\,b]$ avec $N$ pas, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le pas vaut $h = \frac{b - x_0}{N}$ et les abscisses sont $x_k = x_0 + kh$ pour $k = 0, 1, \ldots, N$`, r`La suite des approximations vérifie $y_0 = y(x_0)$ puis $y_{k+1} = y_k + h\,f(x_k,y_k)$ pour $k = 0, 1, \ldots, N-1$`, r`Le nombre $y_N$ est une valeur approchée de $y(b)$, c'est-à-dire de $y(x_0 + Nh)$`, r`Le nombre $y_N$ est une valeur approchée de $y(x_0)$, la condition initiale`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quatre pas d'Euler pour y' = 1 + x`, prompt: r`On applique la méthode d'Euler à l'équation $y' = 1 + x$ avec $y(0) = 0$, sur l'intervalle $[0\,;\,1]$, avec $N = 4$ pas. Calculer $y_4$, approximation de $y(1)$.`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 3 },
    { title: r`Euler ou valeur exacte pour y' = x`, prompt: r`On considère l'équation $y' = x$ avec $y(0) = 0$, dont la solution exacte est $y(x) = \frac{x^2}{2}$. On approche $y(2)$ par la méthode d'Euler avec $N = 4$ pas sur $[0\,;\,2]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La méthode d'Euler donne $y_4 = 2{,}5$, par excès, car $f(x) = x$ est croissante sur $[0\,;\,2]$`, r`La méthode d'Euler donne $y_4 = 1{,}5$, par excès, car $f(x) = x$ est croissante`, r`La méthode d'Euler coïncide avec la solution exacte, car $y' = x$ ne dépend pas de $y$ : elle donne $y_4 = 2$`, r`La méthode d'Euler donne $y_4 = 1{,}5$, par défaut, car $f(x) = x$ est croissante`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sens de l'erreur d'Euler pour f décroissante`, prompt: r`On approche $y(b)$ par la méthode d'Euler appliquée à $y' = f(x)$ avec $y_0 = y(x_0)$, où $f$ est une fonction décroissante sur $[x_0\,;\,b]$. L'approximation obtenue est-elle par défaut ou par excès ? Répondre « par défaut » ou « par excès ».`, type: "short", answer: { type: "short", accepted: ["par excès", "excès"] }, difficulty: 3 },
    { title: r`Deux pas d'Euler pour y' = x - y`, prompt: r`On considère la solution de $y' = x - y$ telle que $y(0) = 2$. On applique la méthode d'Euler avec un pas $h = 0{,}5$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`y_2 en fonction du pas h pour y' = xy`, prompt: r`On considère la solution de $y' = xy$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h > 0$. Exprimer $y_2$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1+h^2", variable: "h" }, difficulty: 4 },
    { title: r`Euler pour y' = 1/(1+x^2) avec deux pas`, prompt: r`On considère l'équation $y' = \frac{1}{1+x^2}$ avec $y(0) = 0$, dont la solution exacte est $y(x) = \arctan x$. On applique la méthode d'Euler avec $h = 0{,}5$ et $N = 2$ pas sur $[0\,;\,1]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La solution exacte vérifie $y(x) = y(0) + \int_0^x \frac{1}{1+t^2}\,\mathrm{d}t$, soit $y(x) = \arctan x$`, r`Avec $h = 0{,}5$, la méthode d'Euler donne $y_2 = 0{,}9$`, r`Cette approximation $y_2$ est supérieure à la valeur exacte $y(1) = \frac{\pi}{4}$, car $f$ est décroissante sur $[0\,;\,1]$`, r`La méthode d'Euler coïncide ici avec la méthode des rectangles à droite`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Sens de l'erreur d'Euler pour f croissante`, prompt: r`Soit $f$ une fonction croissante sur $[x_0\,;\,b]$. On approche $y(b)$ par la méthode d'Euler appliquée à $y' = f(x)$ avec $y_0 = y(x_0)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La méthode d'Euler sous-estime $y(b)$, car elle coïncide avec la méthode des rectangles à gauche et $f$ est croissante`, r`La méthode d'Euler surestime $y(b)$, car elle coïncide avec la méthode des rectangles à droite et $f$ est croissante sur $[x_0\,;\,b]$`, r`La méthode d'Euler sous-estime $y(b)$, car elle coïncide avec la méthode des rectangles à droite et $f$ est croissante`, r`La méthode d'Euler donne la valeur exacte, car $y' = f(x)$ ne dépend pas de $y$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`y_2 en fonction du pas h pour y' = x - y`, prompt: r`On considère la solution de $y' = x - y$ telle que $y(0) = 1$. On applique la méthode d'Euler avec un pas $h > 0$. Exprimer $y_2$ en fonction de $h$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1-2*h+2*h^2", variable: "h" }, difficulty: 5 },
    { title: r`Nombre de pas pour une précision donnée`, prompt: r`On approche $y(1)$ pour l'équation $y' = 2x$ avec $y(0) = 1$ par la méthode d'Euler sur $[0\,;\,1]$ avec $N$ pas de longueur $h = \frac{1}{N}$. On admet que $y_N = 2 - \frac{1}{N}$. Quel est le plus petit entier $N$ tel que $\lvert y_N - y(1) \rvert \le 0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 5 },
    { title: r`Formule de y_N pour y' = x^2 sur [0 ; 1]`, prompt: r`On applique la méthode d'Euler à l'équation $y' = x^2$ avec $y(0) = 0$ sur $[0\,;\,1]$, avec $N \ge 1$ pas de longueur $h = \frac{1}{N}$. Quelle est l'expression de $y_N$ ?`, type: "qcm", options: [r`$y_N = \frac{(N+1)N(2N+1)}{6N^3}$`, r`$y_N = \frac{(N-1)N(2N-1)}{6N^3}$`, r`$y_N = \frac{N(N-1)(2N-1)}{6N^2}$`, r`$y_N = \frac{1}{3N}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Lecture d'un algorithme d'Euler`, prompt: r`On exécute l'algorithme suivant, écrit en Python, où $y$ désigne une approximation de la solution de $y' = x - y$ :
[code]x = 0
y = 2
for k in range(4):
    y = y + 0.25 * (x - y)
    x = x + 0.25[/code]
Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'algorithme effectue $4$ pas de longueur $h = 0{,}25$ et $y$ approche $y(1)$ pour l'équation $y' = x - y$ avec $y(0) = 2$`, r`À la fin de l'exécution, la variable $y$ vaut $0{,}94921875$, soit $\frac{243}{256}$`, r`Si l'on intervertissait les deux lignes du corps de la boucle, la valeur finale de $y$ serait la même, car $h$ reste égal à $0{,}25$`, r`À la fin de l'exécution, la variable $x$ vaut $1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-euler-s2": [
    { title: r`Pente du premier segment d'Euler`, prompt: r`On considère l'équation différentielle $y'=x^2+y$ avec $y(0)=1$. On construit la ligne brisée d'Euler avec le pas $h=0{,}2$. Quelle est la pente du segment tracé depuis le point $(0\,;\,1)$ sur l'intervalle $[0\,;\,0{,}2]$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$1{,}2$`, r`$1$`, r`$0$, car $x_0=0$ et le segment part de l'axe des ordonnées`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Premier pas d'Euler pour y' = 3x - y`, prompt: r`On considère l'équation différentielle $y'=3x-y$ avec $y(0)=2$. En appliquant la méthode d'Euler avec le pas $h=0{,}5$, calculer la valeur approchée $y_1$ de $y(0{,}5)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Équation du premier segment d'Euler`, prompt: r`On considère l'équation différentielle $y'=4x-3$ avec $y(0)=2$. On applique la méthode d'Euler avec le pas $h=0{,}5$. Donner l'équation réduite du segment d'Euler tracé sur l'intervalle $[0\,;\,0{,}5]$, sous la forme $y=ax+b$.`, type: "expression", answer: { type: "expression", expected: "2-3*x", variable: "x" }, difficulty: 1 },
    { title: r`Convexité d'une solution explicite`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=2x-1$ telle que $y(0)=0$. La courbe de $y$ est-elle convexe ou concave sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["convexe"] }, difficulty: 1 },
    { title: r`Deux pas d'Euler pour y' = x^2 - y`, prompt: r`On considère l'équation différentielle $y'=x^2-y$ avec $y(0)=1$. En appliquant la méthode d'Euler avec le pas $h=0{,}5$, calculer $y_2$, valeur approchée de $y(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Deuxième segment d'Euler pour y' = x + y`, prompt: r`On considère l'équation différentielle $y'=x+y$ avec $y(0)=1$. On construit la ligne brisée d'Euler avec le pas $h=0{,}5$. Quelle est l'équation du segment d'Euler sur l'intervalle $[x_1\,;\,x_2]=[0{,}5\,;\,1]$ ?`, type: "qcm", options: [r`$y=2x+0{,}5$`, r`$y=2x+1{,}5$`, r`$y=1{,}5x+0{,}5$`, r`$y=2x+2{,}5$, car le segment passe par le point $(1\,;\,2{,}5)$ obtenu après le pas suivant`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée y_2 d'Euler en fonction du pas`, prompt: r`On considère l'équation différentielle $y'=2x+y$ avec $y(0)=1$. On applique la méthode d'Euler avec un pas $h>0$. Exprimer $y_2$, deuxième ordonnée de la ligne brisée, en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "3*h^2+2*h+1", variable: "h" }, difficulty: 2 },
    { title: r`Position de la ligne brisée pour y' = f(x)`, prompt: r`Pour chacune des équations différentielles suivantes, la solution exacte $y$ vérifie la condition initiale indiquée. Pour lesquelles la ligne brisée d'Euler reste-t-elle située sous la courbe de $y$ sur $\mathbb{R}$, quel que soit le pas $h>0$ ?`, type: "multi", options: [r`$y'=2x$ et $y(0)=1$`, r`$y'=-2x$ et $y(0)=1$`, r`$y'=\mathrm{e}^{x}$ et $y(0)=0$`, r`$y'=\mathrm{e}^{-x}$ et $y(0)=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Trois pas d'Euler pour y' = xy`, prompt: r`On considère l'équation différentielle $y'=xy$ avec $y(0)=1$. En appliquant la méthode d'Euler avec le pas $h=0{,}5$, calculer $y_3$, valeur approchée de $y(1{,}5)$.`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Convexité et position pour y' = -2y + 6`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=-2y+6$ telle que $y(0)=1$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La solution exacte est convexe et la ligne brisée passe en dessous de sa courbe.`, r`La solution exacte est convexe et la ligne brisée passe au-dessus de sa courbe.`, r`La solution exacte est concave et la ligne brisée passe en dessous de sa courbe.`, r`La solution exacte est concave et la ligne brisée passe au-dessus de sa courbe, car $y''(x)=-8\mathrm{e}^{-2x}<0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comparaison pour y' = 2y`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=2y$ telle que $y(0)=1$. On construit la ligne brisée d'Euler avec le pas $h=0{,}25$ sur $[0\,;\,1]$. La ligne brisée est-elle située au-dessus ou en dessous de la courbe exacte ?`, type: "short", answer: { type: "short", accepted: ["en dessous", "en-dessous", "dessous"] }, difficulty: 3 },
    { title: r`Équation du segment d'Euler sur [x_2 ; x_3]`, prompt: r`On considère l'équation différentielle $y'=2y$ avec $y(0)=1$. On applique la méthode d'Euler avec le pas $h=0{,}25$. Donner l'équation réduite du segment de la ligne brisée sur l'intervalle $[x_2\,;\,x_3]$, sous la forme $y=ax+b$.`, type: "expression", answer: { type: "expression", expected: "4.5*x", variable: "x" }, difficulty: 3 },
    { title: r`Comparaison pour une équation affine croissante en y`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=3y-1$ telle que $y(0)=2$. On note $(y_k)$ la suite obtenue par la méthode d'Euler avec un pas $h>0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La solution exacte est concave et la ligne brisée passe au-dessus de sa courbe.`, r`La solution exacte est convexe et la ligne brisée passe en dessous de sa courbe.`, r`La solution exacte est convexe et la ligne brisée passe au-dessus de sa courbe, car $f(x,y)=3y-1$ est croissante en $y$.`, r`La solution exacte est concave et la ligne brisée passe en dessous de sa courbe.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Écart d'Euler pour y' = 3 - y`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=3-y$ telle que $y(0)=1$. On construit la ligne brisée d'Euler avec le pas $h=0{,}25$ jusqu'à $x=1$. Donner l'écart $y_4-y(1)$ arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 0.103, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Comparaison, convexité et vérification numérique`, prompt: r`À propos de la méthode d'Euler et de la position de la ligne brisée par rapport à la solution exacte, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $y''\ge 0$ pour $y'=f(x)$, la ligne brisée est sous la courbe.`, r`Si $f$ est croissante en $y$ et la solution concave, la ligne brisée est au-dessus.`, r`Pour $y'=2y$, $y(0)=1$, la ligne brisée est en dessous de la solution pour tout $h>0$.`, r`Pour $y'=2y$, $y(0)=1$ et $h=0{,}25$, on a $y_4>y(1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart final d'Euler en fonction du pas`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=3x^2$ telle que $y(0)=1$. On applique la méthode d'Euler avec un pas $h>0$ et on note $y_3$ la troisième ordonnée obtenue. Exprimer l'écart $y(3h)-y_3$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "12*h^3", variable: "h" }, difficulty: 4 },
    { title: r`Tangentes, segments et condition de comparaison`, prompt: r`À propos de la construction de la ligne brisée d'Euler, quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[x_k\,;\,x_{k+1}]$, le segment d'Euler a pour équation $y=y_k+(x-x_k)f(x_k,y_k)$.`, r`Pour tout $k\ge 1$, la pente $f(x_k,y_k)$ est celle de la tangente à la solution exacte en $x_k$.`, r`Si $f$ est croissante en $y$ et la solution convexe, la ligne brisée reste sous la courbe.`, r`Pour $y'=-y+2$ et $y(0)=0$, la solution est concave et la ligne brisée passe en dessous de sa courbe.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Solution concave avec un second membre croissant en y`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=2y-4$ telle que $y(0)=1$. Quelle affirmation est vraie pour la ligne brisée d'Euler ?`, type: "qcm", options: [r`La solution est concave et la ligne brisée passe au-dessus de sa courbe.`, r`La solution est convexe et la ligne brisée passe en dessous de sa courbe.`, r`La solution est convexe et la ligne brisée passe au-dessus de sa courbe, car $f(x,y)=2y-4$ est croissante en $y$.`, r`La solution est concave et la ligne brisée passe en dessous de sa courbe, car $y(0)=1<2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Synthèse : écart d'Euler pour y' = 2y - 1`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=2y-1$ telle que $y(0)=1$. On construit la ligne brisée d'Euler avec le pas $h=0{,}25$ jusqu'à $x=1$. Donner l'écart $y(1)-y_4$ entre la solution exacte et la ligne brisée, arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 1.163, tolerance: 0.0005 }, difficulty: 6 },
    { title: r`Synthèse : position et écart final pour y' = -2x + 3`, prompt: r`Soit $y$ la solution de l'équation différentielle $y'=-2x+3$ telle que $y(0)=1$, et $(y_k)$ la suite obtenue par la méthode d'Euler avec le pas $h=0{,}5$ jusqu'à $x=2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La ligne brisée est en dessous de la courbe et $y_4-y(2)=0$.`, r`La ligne brisée est au-dessus de la courbe et $y_4-y(2)=0{,}5$.`, r`La ligne brisée est au-dessus de la courbe et $y_4-y(2)=1$.`, r`La ligne brisée est en dessous de la courbe et $y_4-y(2)=1$, car $y''(x)=-2<0$ signifie que la courbe est au-dessus de ses tangentes.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-euler-s3": [
    { title: r`Nombre de pas après division du pas par deux`, prompt: r`On approche sur l'intervalle $[0\,;\,1]$ la solution d'une équation différentielle par la méthode d'Euler. Avec un pas $h=0{,}1$, il faut $10$ pas. Si l'on remplace le pas par $h'=0{,}05$, combien de pas faut-il effectuer ?`, type: "qcm", options: [r`$5$ pas`, r`$10$ pas`, r`$20$ pas`, r`$40$ pas, car diviser le pas par $2$ revient à multiplier le nombre de pas par $4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Premier pas d'Euler pour y' = x - 2y`, prompt: r`On applique la méthode d'Euler à l'équation $y'=x-2y$ avec la condition initiale $y(0)=3$ et le pas $h=0{,}2$. Calculer la valeur approchée $y_1$ obtenue au premier pas.`, type: "numeric", answer: { type: "numeric", value: 1.8, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Calcul direct de y_1 avec un pas de 0,1`, prompt: r`On considère l'équation $y'=2y-x$ avec $y(0)=5$. La méthode d'Euler au pas $h=0{,}1$ fournit une suite $(y_k)$. Quelle est la valeur de $y_1$ ?`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 1 },
    { title: r`Nombre de pas en fonction de la borne x`, prompt: r`On souhaite approcher sur l'intervalle $[0\,;\,x]$, avec $x>0$, la solution d'une équation différentielle par la méthode d'Euler en utilisant un pas constant $h=0{,}1$. Exprimer le nombre de pas $N$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "10*x", variable: "x" }, difficulty: 1 },
    { title: r`Valeur d'Euler en x = 1 pour y' = 2y`, prompt: r`On applique la méthode d'Euler à l'équation $y'=2y$ avec $y(0)=1$ et le pas $h=0{,}5$. Quelle valeur approchée obtient-on pour $y(1)$ ?`, type: "qcm", options: [r`$2{,}25$`, r`$4$`, r`$6{,}25$`, r`$7{,}39$, la valeur exacte $\mathrm{e}^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Erreur d'Euler au millième pour y' = 2y`, prompt: r`On approxime la solution de $y'=2y$ avec $y(0)=1$ par la méthode d'Euler au pas $h=0{,}25$. On donne $\mathrm{e}^2\approx7{,}3891$. Calculer l'erreur commise en $x=1$, c'est-à-dire $\mathrm{e}^2-y(1)$, arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 2.327, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Influence du pas et ordre de la méthode d'Euler`, prompt: r`À propos de la méthode d'Euler appliquée à une équation différentielle, quelles affirmations sont vraies ?`, type: "multi", options: [r`Diviser le pas par $2$ double le nombre de pas.`, r`Diviser le pas par $10$ divise l'erreur à peu près par $10$.`, r`La ligne brisée d'Euler coïncide avec la courbe exacte.`, r`Un pas trop grand peut faire diverger la suite.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Premier pas d'Euler avec condition initiale x`, prompt: r`On considère l'équation $y'=2y+1$ avec la condition initiale $y(0)=x$, où $x$ est un réel. On applique la méthode d'Euler avec le pas $h=0{,}1$. Exprimer la valeur approchée $y_1$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1.2*x+0.1", variable: "x" }, difficulty: 2 },
    { title: r`Quatre pas d'Euler pour y' = 2x`, prompt: r`On considère l'équation $y'=2x$ avec $y(0)=1$. On applique la méthode d'Euler avec le pas $h=0{,}25$ pour approcher $y(1)$. Calculer la valeur approchée obtenue.`, type: "numeric", answer: { type: "numeric", value: 1.75, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Règles de calcul et pièges de la méthode d'Euler`, prompt: r`À propos de la mise en œuvre de la méthode d'Euler, quelles affirmations sont vraies ?`, type: "multi", options: [r`On évalue la pente en $x_k$, pas en $x_{k+1}$.`, r`Le nombre de pas vaut $N=\frac{b-x_0}{h}$.`, r`Il faut arrondir grossièrement chaque valeur.`, r`Un pas assez grand donne la solution exacte.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Divergence de la méthode d'Euler pour y' = -8y`, prompt: r`On considère l'équation $y'=-8y$ avec $y(0)=1$ et la suite $(y_k)$ obtenue par la méthode d'Euler au pas $h=0{,}3$. Que peut-on dire de la suite $(y_k)$ ?`, type: "qcm", options: [r`Elle converge vers $0$`, r`Elle oscille et diverge en valeur absolue`, r`Elle converge vers $0$, comme la solution exacte $\mathrm{e}^{-8x}$`, r`Elle reste constante égale à $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur approchée après trois pas en fonction du pas`, prompt: r`Pour l'équation $y'=y$ avec $y(0)=1$, la méthode d'Euler avec un pas $h$ donne $y_{k+1}=(1+h)y_k$. On note $x$ le pas choisi ($x>0$) et on effectue $3$ pas. Exprimer la valeur approchée $y_3$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1+3*x+3*x^2+x^3", variable: "x" }, difficulty: 3 },
    { title: r`Rapport des erreurs pour deux pas successifs`, prompt: r`On considère l'équation $y'=2y$ avec $y(0)=1$, dont la solution exacte est $f(x)=\mathrm{e}^{2x}$. On note $y(1)$ la valeur approchée obtenue par la méthode d'Euler au point $x=1$ avec le pas $h$. On donne $\mathrm{e}^2\approx7{,}38906$. Calculer le rapport de l'erreur commise avec le pas $h=0{,}25$ par l'erreur commise avec le pas $h=0{,}1$, arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 1.94, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Erreur d'ordre des instructions dans l'algorithme d'Euler`, prompt: r`Un élève applique la méthode d'Euler à l'équation $y'=2x+y$ avec $y(0)=1$ et le pas $h=0{,}1$. Par erreur, il met à jour $x$ avant de calculer $y$ : il écrit « $x\leftarrow x+h$ » puis « $y\leftarrow y+h(2x+y)$ ». En partant de $x=0$ et $y=1$, quelle valeur de $y$ obtient-il à l'issue de ce premier passage ?`, type: "qcm", options: [r`$1{,}1$`, r`$1{,}2$`, r`$1{,}02$`, r`$1{,}12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus grand pas conservant une suite bornée`, prompt: r`On considère l'équation $y'=-10y$ avec $y(0)=1$ et la suite $(y_k)$ obtenue par la méthode d'Euler au pas $h$. Parmi les valeurs $h=0{,}05$, $h=0{,}1$, $h=0{,}15$ et $h=0{,}2$, quelle est la plus grande valeur du pas pour laquelle la suite $(y_k)$ reste bornée ?`, type: "short", answer: { type: "short", accepted: ["0,2"] }, difficulty: 4 },
    { title: r`Deuxième pas d'Euler pour y' = x + y`, prompt: r`On applique la méthode d'Euler à l'équation $y'=x+y$ avec $y(0)=1$ et le pas $h=0{,}1$. Quelle valeur approchée obtient-on pour $y(0{,}2)$ ?`, type: "qcm", options: [r`$1{,}22$`, r`$1{,}21$`, r`$1{,}23$, en évaluant la pente en $x_2=0{,}2$ avec $y_1$`, r`$1{,}2$, en prenant une pente constante égale à $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur approchée de e par Euler en fonction du nombre de pas`, prompt: r`Pour l'équation $y'=y$ avec $y(0)=1$, la méthode d'Euler avec un pas $h$ tel que $N=\frac{1}{h}$ soit entier donne la valeur approchée $y_N=(1+h)^N$ au point d'abscisse $1$. On note $x=N$ le nombre de pas. Exprimer cette valeur approchée de $\mathrm{e}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(1+1/x)^x", variable: "x" }, difficulty: 5 },
    { title: r`Synthèse sur l'erreur, l'ordre et l'algorithme d'Euler`, prompt: r`Quelles affirmations concernant la méthode d'Euler sont vraies ?`, type: "multi", options: [r`Pour $y'=y$ et $y(0)=1$, Euler donne $y_N=(1+h)^{1/h}$ en $x=1$.`, r`Pour $y'=-10y$, $y(0)=1$ et $h=0{,}25$, la suite oscille et diverge.`, r`Euler est d'ordre $2$ : diviser $h$ par $10$ divise l'erreur par $100$.`, r`On calcule $y_{k+1}$ avant de mettre $x$ à jour.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Comportement de la suite d'Euler pour y' = -10y`, prompt: r`On considère l'équation $y'=-10y$ avec $y(0)=1$ et la suite $(y_k)$ obtenue par la méthode d'Euler au pas $h$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Pour $h=0{,}25$, la suite $(y_k)$ converge vers $0$ comme la solution exacte $\mathrm{e}^{-10x}$.`, r`Pour $h=0{,}15$, la suite $(y_k)$ oscille et diverge en valeur absolue.`, r`Pour $h=0{,}15$, la suite $(y_k)$ oscille et tend vers $0$, car $y_{k+1}=-0{,}5\,y_k$.`, r`Pour $h=0{,}05$, la suite $(y_k)$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Erreur d'Euler pour y' = x + y avec quatre pas`, prompt: r`On applique la méthode d'Euler à l'équation $y'=x+y$ avec $y(0)=1$ et le pas $h=0{,}25$ sur $[0\,;\,1]$. On admet que la solution exacte est $f(x)=2\mathrm{e}^{x}-x-1$. Calculer l'erreur commise en $x=1$, c'est-à-dire $f(1)-y(1)$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.55, tolerance: 0.005 }, difficulty: 6 },
  ],
  "tle-equations-differentielles-modelisation-s0": [
    { title: r`Taux d'accroissement instantané et unité`, prompt: r`Une grandeur positive $y(t)$, où $t$ est exprimé en années, vérifie l'équation différentielle $y'(t)=0{,}04\,y(t)$. Que représente le nombre $0{,}04$ pour cette grandeur ?`, type: "qcm", options: [r`Le temps de doublement de la grandeur, exprimé en années`, r`Le taux d'accroissement instantané, exprimé en $\text{an}^{-1}$`, r`La valeur initiale $y(0)$ de la grandeur, sans unité`, r`La valeur de la grandeur au bout d'une année, exprimée dans l'unité de $y$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Temps de doublement d'une population de levures`, prompt: r`Une population de levures croît de façon exponentielle : sa variation instantanée est proportionnelle à sa taille, avec un taux d'accroissement instantané égal à $0{,}15$ par heure. On note $t$ le temps en heures. Calculer le temps de doublement de cette population, arrondi au centième d'heure.`, type: "numeric", answer: { type: "numeric", value: 4.62, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Solution avec condition initiale`, prompt: r`Résoudre l'équation différentielle $y'=0{,}2\,y$ avec la condition initiale $y(0)=3$. Donner l'expression de $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "3*exp(0.2*t)", variable: "t" }, difficulty: 1 },
    { title: r`Sens de variation d'une exponentielle`, prompt: r`On considère une solution $y$ de l'équation $y'=a\,y$ telle que $a>0$ et $y(0)=y_0>0$. La fonction $y$ est-elle croissante ou décroissante sur $\mathbb{R}$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["croissante", "strictement croissante"] }, difficulty: 1 },
    { title: r`Traduire une variation proportionnelle à la taille`, prompt: r`Dans un milieu nutritif abondant, la variation instantanée d'une population de bactéries $y(t)$ est égale à $3\%$ de sa taille par minute. Quelle équation différentielle traduit cette loi d'évolution ?`, type: "qcm", options: [r`$y'(t)=0{,}03\,y(t)$`, r`$y'(t)=0{,}03\,t$`, r`$y'(t)=3\,y(t)$`, r`$y'(t)=y(t)+0{,}03$, car on ajoute $0{,}03$ à chaque instant`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Facteur multiplicatif au bout de 36 heures`, prompt: r`Une culture de cellules double toutes les $4$ heures. En supposant cette loi maintenue, par quel facteur l'effectif est-il multiplié au bout de $36$ heures ?`, type: "numeric", answer: { type: "numeric", value: 512 }, difficulty: 2 },
    { title: r`Étapes de la modélisation et limites du modèle`, prompt: r`À propos de la démarche de modélisation par une équation différentielle et de ses limites, quelles affirmations sont vraies ?`, type: "multi", options: [r`Nommer la grandeur étudiée $y(t)$ et préciser l'unité de temps fait partie de la démarche de modélisation.`, r`Traduire la loi d'évolution observée par une équation différentielle fait partie de la démarche.`, r`Résoudre l'équation avec la condition initiale, puis confronter la solution aux données, fait partie de la démarche.`, r`Si $a>0$, le modèle $y'=ay$ reste valable sans limite dans un milieu fermé, puisque $y$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre une équation différentielle normalisée`, prompt: r`On considère une grandeur $y$ vérifiant l'équation différentielle $2y'=6y$ et la condition initiale $y(0)=5$. Donner l'expression de $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "5*exp(3*t)", variable: "t" }, difficulty: 2 },
    { title: r`Équation d'un écart à une capacité limite`, prompt: r`Une population $y(t)$ évolue dans un milieu de capacité limite $L>0$. Sa variation instantanée est supposée proportionnelle à l'écart $L-y(t)$ à cette capacité, avec un coefficient de proportionnalité $k>0$. Quelle équation différentielle traduit cette hypothèse ?`, type: "qcm", options: [r`$y'(t)=k\,y(t)$, car la variation est proportionnelle à la population`, r`$y'(t)=k\,y(t)-L$`, r`$y'(t)=k\,(L-y(t))$`, r`$y'(t)=k\,(L-y(t))+L$, car il faut ensuite ajouter la capacité limite`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Instant où la population atteint un seuil`, prompt: r`Une population initiale de $1\,200$ bactéries double toutes les $5$ heures. Au bout de combien d'heures cette population atteint-elle pour la première fois $10\,000$ bactéries ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 15.29, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Indépendance du temps de doublement`, prompt: r`Deux élevages distincts suivent la même loi $y'=a\,y$ avec le même taux $a>0$, mais leurs effectifs initiaux sont différents. Leurs temps de doublement sont-ils égaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Modèle exponentiel à partir d'un doublement`, prompt: r`Une grandeur positive $y(t)$ double toutes les $5$ heures. On sait que $y(0)=80$. Donner l'expression de $y(t)$ en fonction de $t$, où $t$ est exprimé en heures.`, type: "expression", answer: { type: "expression", expected: "80*2^(t/5)", variable: "t" }, difficulty: 3 },
    { title: r`Critique d'un modèle en milieu fermé`, prompt: r`Dans un milieu fermé, on modélise le nombre de bactéries $N(t)$ par l'équation $N'(t)=0{,}8\,N(t)$, avec $N(0)>0$, tant que les ressources sont abondantes. Quelle critique est la plus pertinente ?`, type: "qcm", options: [r`Le modèle est irréaliste car le taux $0{,}8$ devrait être négatif dans un milieu fermé`, r`La croissance illimitée prévue est irréaliste à long terme dans un milieu fermé`, r`Le modèle ne peut pas s'appliquer car la condition initiale $N(0)$ n'est pas précisée dans l'énoncé`, r`Le modèle est valable sans restriction tant que $a>0$, car une exponentielle reste toujours positive`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taux instantané à partir d'une multiplication`, prompt: r`Une population vérifie la loi exponentielle $y'=a\,y$ avec $a>0$ ($t$ en années). Elle est multipliée par $5$ au bout de $8$ années. Calculer le taux d'accroissement instantané $a$, arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 0.201, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Évolution sur deux intervalles égaux`, prompt: r`Soit $y$ une solution de l'équation $y'=a\,y$, où $a$ est un réel constant. On sait que $y(0)=y_0>0$ et que $y(2)=3y_0$. Quelle est la valeur de $y(6)$ ?`, type: "qcm", options: [r`$3y_0$`, r`$9y_0$`, r`$18y_0$`, r`$27y_0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Déterminer un modèle à partir de deux valeurs`, prompt: r`Une grandeur positive $y$ vérifie $y'=a\,y$ pour un réel constant $a$. On observe $y(0)=20$ et $y(3)=160$. Donner l'expression de $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "20*2^t", variable: "t" }, difficulty: 4 },
    { title: r`Course entre deux populations exponentielles`, prompt: r`Deux populations $A$ et $B$ évoluent de façon exponentielle. À $t=0$, la population $A$ compte $100$ individus et double toutes les $10$ années ; la population $B$ compte $300$ individus et double toutes les $15$ années. Au bout de combien d'années, arrondi au centième, la population $A$ dépasse-t-elle strictement la population $B$ ?`, type: "numeric", answer: { type: "numeric", value: 47.55, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Exploiter deux observations d'un modèle exponentiel`, prompt: r`Une population $y(t)$ vérifie $y'=a\,y$ avec $a>0$. On sait que $y(0)=1\,000$ et que $y(10)=4\,000$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a=\dfrac{\ln 4}{10}$`, r`Le temps de doublement vaut $5$ unités de temps.`, r`$y(20)=16\,000$.`, r`Le temps de doublement dépend de la valeur initiale $1\,000$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Reconnaître la bonne interprétation d'un modèle`, prompt: r`On modélise l'évolution d'une population par $N(t)=800\mathrm{e}^{0{,}05t}$, où $t$ est exprimé en années. Quelle affirmation est exacte ?`, type: "qcm", options: [r`La population double exactement au bout de $20$ ans`, r`La population augmente de $5\%$ par an, c'est-à-dire que $N(t+1)=1{,}05\,N(t)$ pour tout $t$`, r`La population est multipliée par $\mathrm{e}$ au bout de $20$ ans`, r`La population atteint exactement $1\,600$ individus au bout de $14$ ans`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Bilan d'un modèle de population de saumons`, prompt: r`Une population de saumons dans un estuaire est modélisée par $N(t)=N_0\mathrm{e}^{0{,}06t}$, où $t$ est exprimé en années et $N_0=2\,000$, tant que les conditions restent favorables. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le temps de doublement est d'environ $11{,}6$ ans.`, r`Au bout de $25$ ans, la population est multipliée par $\mathrm{e}^{1{,}5}$.`, r`La population atteint exactement $4\,000$ individus au bout de $12$ ans.`, r`Le modèle ne peut pas rester valable indéfiniment dans un estuaire fermé, car les ressources y sont limitées.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-modelisation-s1": [
    { title: r`Solution de l'équation $y'=-0{,}4\,y$`, prompt: r`Parmi les quatre fonctions suivantes, laquelle est solution sur $[0\,;\,+\infty[$ de l'équation différentielle $y'=-0{,}4\,y$ ?`, type: "qcm", options: [r`$f(t)=3\,\mathrm{e}^{0{,}4t}$`, r`$f(t)=3\,\mathrm{e}^{-0{,}4t}+1$`, r`$f(t)=3\,\mathrm{e}^{-0{,}4t}$`, r`$f(t)=3t-0{,}4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Demi-vie d'une grandeur vérifiant $y'=-0{,}05\,y$`, prompt: r`Une grandeur positive $y(t)$ vérifie l'équation différentielle $y'=-0{,}05\,y$, où $t$ est exprimé en minutes. Calculer la demi-vie $T_{1/2}$ de cette grandeur, en minutes, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 13.86, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Sens de variation de $f(t)=6\,\mathrm{e}^{-0{,}25\,t}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=6\,\mathrm{e}^{-0{,}25\,t}$. La fonction $f$ est-elle croissante ou décroissante sur $[0\,;\,+\infty[$ ?`, type: "short", answer: { type: "short", accepted: ["décroissante", "strictement décroissante"] }, difficulty: 1 },
    { title: r`Dérivée de $f(t)=5\,\mathrm{e}^{-0{,}3\,t}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=5\,\mathrm{e}^{-0{,}3\,t}$. Exprimer $f'(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "-1.5*exp(-0.3*t)", variable: "t" }, difficulty: 1 },
    { title: r`Demi-vie d'une substance divisée par 8 en 30 ans`, prompt: r`La quantité d'une substance radioactive est divisée par $8$ en $30$ ans. Quelle est la demi-vie de cette substance ?`, type: "qcm", options: [r`$10$ ans`, r`$15$ ans`, r`$\dfrac{30}{\ln 8}$ ans, soit environ $14{,}4$ ans`, r`$\dfrac{\ln 8}{30}$ ans`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de clients restants au bout de 30 ans`, prompt: r`Le nombre de clients d'une entreprise, en milliers, est modélisé par une fonction $N$ vérifiant $N'=-0{,}04\,N$, où $t$ est le nombre d'années écoulées depuis 2026. En 2026, l'entreprise compte $N(0)=8$ milliers de clients. Combien de milliers de clients restera-t-il en 2056 ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 2.41, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Demi-vie en fonction du taux $k$`, prompt: r`Soit $k$ un réel strictement positif et $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=y_0\,\mathrm{e}^{-kt}$, où $y_0$ est un réel strictement positif. Exprimer la demi-vie $T_{1/2}$ de $f$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "ln(2)/k", variable: "k" }, difficulty: 2 },
    { title: r`Propriétés de $f(t)=y_0\,\mathrm{e}^{-\lambda t}$`, prompt: r`Soit $y_0>0$ et $\lambda>0$. On pose $f(t)=y_0\,\mathrm{e}^{-\lambda t}$ pour tout $t\ge0$, et on note $T_{1/2}$ la demi-vie de $f$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est strictement décroissante sur $[0\,;\,+\infty[$.`, r`$f$ s'annule pour $t=\dfrac{\ln 2}{\lambda}$.`, r`Pour tout réel $t\ge0$, $f(t+T_{1/2})=\dfrac{1}{2}\,f(t)$.`, r`$\lim_{t\to+\infty}f(t)=0$ et $f(t)>0$ pour tout $t\ge0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Proportion restante après quatre demi-vies`, prompt: r`Une substance radioactive a une demi-vie de $12$ heures. Quelle proportion de la substance initiale reste-t-il au bout de $48$ heures ?`, type: "qcm", options: [r`$\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{8}$, car $48$ heures représentent trois demi-vies`, r`$\dfrac{1}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Durée pour atteindre 10 % de la dose initiale`, prompt: r`La quantité d'un médicament dans le sang diminue de moitié toutes les $6$ heures. Au bout de combien d'heures la quantité restante est-elle égale à $10\,\%$ de la dose initiale ? Arrondir au dixième.`, type: "numeric", answer: { type: "numeric", value: 19.9, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Durée pour perdre 75 % en fonction du taux`, prompt: r`Soit $x$ un réel strictement positif. Une grandeur $y$, définie sur $[0\,;\,+\infty[$, vérifie $y'=-x\,y$ et $y(0)=y_0>0$. Exprimer, en fonction de $x$, la durée $D$ au bout de laquelle la grandeur $y$ a perdu $75\,\%$ de sa valeur initiale.`, type: "expression", answer: { type: "expression", expected: "2*ln(2)/x", variable: "x" }, difficulty: 3 },
    { title: r`Zéros de $f(t)=7\,\mathrm{e}^{-0{,}3\,t}$ sur $[0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=7\,\mathrm{e}^{-0{,}3\,t}$. La fonction $f$ s'annule-t-elle sur $[0\,;\,+\infty[$ ? Répondre par « jamais », « une fois » ou « deux fois ».`, type: "short", answer: { type: "short", accepted: ["jamais"] }, difficulty: 3 },
    { title: r`Demi-vie connaissant $f(0)$ et $f'(0)$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=y_0\,\mathrm{e}^{-\lambda t}$, avec $y_0>0$ et $\lambda>0$. On sait que $f(0)=2$ et $f'(0)=-1$. Quelle est la demi-vie de $f$ ?`, type: "qcm", options: [r`$\ln 2$`, r`$2\ln 2$`, r`$\dfrac{\ln 2}{2}$`, r`$\dfrac{1}{2}$, car $\lambda=f'(0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deux échantillons d'un même isotope radioactif`, prompt: r`Deux échantillons d'un même isotope radioactif, de masses initiales différentes $m_1$ et $m_2$ (avec $m_1\ne m_2$), suivent la loi de décroissance $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ avec $\lambda>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les deux échantillons ont la même demi-vie.`, r`Le rapport $\dfrac{N_2(t)}{N_1(t)}$ des masses restantes est constant au cours du temps.`, r`La datation par cette méthode dépend de la masse initiale de l'échantillon.`, r`Au bout d'une demi-vie, l'échantillon le plus lourd a perdu une masse égale à celle perdue par l'échantillon le plus léger.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Datation d'un fragment d'os au carbone 14`, prompt: r`Un fragment d'os ancien a perdu $64\,\%$ de son carbone 14. On donne la demi-vie du carbone 14 : $T_{1/2}=5730$ ans. En utilisant la loi de décroissance $N(t)=N_0\,\mathrm{e}^{-\lambda t}$, estimer l'âge de ce fragment, arrondi à l'année.`, type: "numeric", answer: { type: "numeric", value: 8446, tolerance: 0.5 }, difficulty: 4 },
    { title: r`Exprimer $g(t)=f(t+T_{1/2})$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=3\,\mathrm{e}^{-0{,}2\,t}$. On note $T_{1/2}$ la demi-vie de $f$ et on pose $g(t)=f(t+T_{1/2})$ pour tout $t\ge0$. Exprimer $g(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "1.5*exp(-0.2*t)", variable: "t" }, difficulty: 4 },
    { title: r`Logarithme d'une décroissance exponentielle`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(t)=6\,\mathrm{e}^{-0{,}5\,t}$, et $g$ la fonction définie par $g(t)=\ln\bigl(f(t)\bigr)$ pour tout $t\ge0$. Quelle est l'expression de $g(t)$ ?`, type: "qcm", options: [r`$g(t)=-\dfrac{1}{2}t-\ln 6$`, r`$g(t)=\ln 6-0{,}5\,t$`, r`$g(t)=(\ln 6)\,\mathrm{e}^{-0{,}5t}$`, r`$g(t)=\ln 6-\dfrac{1}{2}\ln t$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Proportions restantes et demi-vies successives`, prompt: r`Une substance radioactive suit la loi de décroissance $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ avec $\lambda>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Au bout de $3$ demi-vies, il reste $\dfrac{1}{8}$ de la quantité initiale.`, r`Au bout de $2$ demi-vies, la substance a perdu $75\,\%$ de sa quantité initiale.`, r`Pour que la quantité soit divisée par $100$, il faut attendre $100$ demi-vies.`, r`Au bout de $4$ demi-vies, il reste moins de $10\,\%$ de la quantité initiale.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Concentration après deux injections d'un médicament`, prompt: r`Un médicament injecté à un patient a une demi-vie de $5$ heures : entre deux instants séparés de $5$ heures, la concentration sanguine est divisée par $2$. Une première injection administrée à $t=0$ donne une concentration de $12$ mg/L. Une seconde injection, identique, est administrée à $t=3$ heures : elle ajoute $12$ mg/L à la concentration encore présente. Quelle est la concentration dans le sang à $t=7$ heures ? Arrondir au dixième.`, type: "numeric", answer: { type: "numeric", value: 11.4, tolerance: 0.05 }, difficulty: 6 },
    { title: r`Demi-vie d'une grandeur multipliée par $0{,}8$ chaque heure`, prompt: r`Une grandeur positive $y(t)$, où $t$ est exprimé en heures, est divisée par $1{,}25$ à chaque heure qui passe, c'est-à-dire que $y(t+1)=0{,}8\,y(t)$ pour tout $t\ge0$. Quelle est la demi-vie de cette grandeur, arrondie au dixième d'heure ?`, type: "qcm", options: [r`$\approx 0{,}22$ heure, car $\lambda=-\ln(0{,}8)$`, r`$\approx 3{,}5$ heures, en prenant $\lambda=1-0{,}8=0{,}2$`, r`$\approx 3{,}1$ heures`, r`$\approx 1{,}25$ heure, car $\dfrac{1}{0{,}8}=1{,}25$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-modelisation-s2": [
    { title: r`Équation de la loi de refroidissement de Newton`, prompt: r`Un corps de température $\theta(t)$ est placé dans un milieu de température constante $\theta_m$. Laquelle des équations différentielles traduit la loi de refroidissement de Newton ?`, type: "qcm", options: [r`$\theta'(t) = k\bigl(\theta(t) - \theta_m\bigr)$ avec $k > 0$`, r`$\theta'(t) = -k\bigl(\theta(t) - \theta_m\bigr)$ avec $k > 0$`, r`$\theta'(t) = -k\bigl(\theta(t) + \theta_m\bigr)$ avec $k > 0$`, r`$\theta'(t) = -k\,\theta(t)\,\theta_m$ avec $k > 0$, car la vitesse serait proportionnelle au produit des températures`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Température au bout de $10\ln 2$ minutes`, prompt: r`Un corps placé dans une pièce à $20\,^\circ\text{C}$ a pour température $\theta(t) = 20 + 60\,\mathrm{e}^{-0{,}1t}$, où $t$ est exprimé en minutes. Quelle est sa température, en degrés Celsius, au bout de $10\ln 2$ minutes ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 1 },
    { title: r`Facteur de division de l'écart à la température du milieu`, prompt: r`Dans le modèle de refroidissement de Newton, par quel facteur l'écart $\theta(t) - \theta_m$ à la température du milieu est-il divisé au bout de $\frac{\ln 2}{k}$ unités de temps ?`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 1 },
    { title: r`Expression de la température d'un corps qui refroidit`, prompt: r`Un corps à $60\,^\circ\text{C}$ est placé dans une pièce à $10\,^\circ\text{C}$. Sa température $\theta(t)$, en degrés Celsius, suit la loi de refroidissement de Newton avec $k = 0{,}05\ \text{min}^{-1}$ ($t$ en minutes). Donner l'expression de $\theta(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "10+50*exp(-0.05*t)", variable: "t" }, difficulty: 1 },
    { title: r`Identifier $a$ et $b$ dans $\theta' = a\theta + b$`, prompt: r`La température d'un corps placé dans un milieu à température constante $15\,^\circ\text{C}$ vérifie $\theta'(t) = -0{,}2\bigl(\theta(t) - 15\bigr)$ ($t$ en minutes). En écrivant cette équation sous la forme $\theta'(t) = a\,\theta(t) + b$, quelles sont les valeurs de $a$ et $b$ ?`, type: "qcm", options: [r`$a = 0{,}2$ et $b = 3$`, r`$a = -0{,}2$ et $b = -3$`, r`$a = -0{,}2$ et $b = 15$`, r`$a = -0{,}2$ et $b = 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Température dix minutes après le début du refroidissement`, prompt: r`Un liquide à $80\,^\circ\text{C}$ est placé dans une pièce à $20\,^\circ\text{C}$. Au bout de $5$ minutes, sa température est de $50\,^\circ\text{C}$. En supposant que sa température suit la loi de refroidissement de Newton, quelle est sa température, en degrés Celsius, au bout de $10$ minutes ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Exprimer la vitesse de refroidissement $\theta'(t)$`, prompt: r`La température d'un corps est donnée, pour $t \ge 0$ en minutes, par $\theta(t) = 15 + 45\,\mathrm{e}^{-0{,}2t}$. Exprimer la vitesse de refroidissement $\theta'(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "-9*exp(-0.2*t)", variable: "t" }, difficulty: 2 },
    { title: r`Propriétés de la solution du modèle de Newton`, prompt: r`Dans le modèle de refroidissement de Newton, la température d'un corps est donnée par $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$ avec $k > 0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\theta(t) \to \theta_m$ en $+\infty$.`, r`L'écart à $\theta_m$ est divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps.`, r`$\theta$ est solution de $y' = -ky + k\theta_m$.`, r`Si $\theta_0 > \theta_m$, alors $\theta(t) < \theta_m$ pour tout $t$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Instant où la température atteint $30\,^\circ\text{C}$`, prompt: r`Un corps à $100\,^\circ\text{C}$ est placé dans une pièce à $20\,^\circ\text{C}$. Au bout de $10$ minutes, sa température est de $60\,^\circ\text{C}$. En suivant la loi de refroidissement de Newton, au bout de combien de minutes sa température sera-t-elle de $30\,^\circ\text{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Durée pour diviser l'écart par deux avec $k = 0{,}05$`, prompt: r`La température d'un corps vérifie $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$ avec $k = 0{,}05\ \text{min}^{-1}$. Au bout de combien de temps l'écart à la température du milieu est-il divisé par $2$ ?`, type: "qcm", options: [r`$\dfrac{\ln 2}{0{,}05} = 20\ln 2 \approx 13{,}9$ minutes`, r`$\dfrac{1}{0{,}05\,\ln 2} \approx 28{,}9$ minutes, car on divise par $2$ en résolvant $1 - \mathrm{e}^{-kt} = \frac{1}{2}$`, r`$\dfrac{0{,}05}{\ln 2} \approx 0{,}07$ minute`, r`$\dfrac{\ln 0{,}05}{-0{,}05} \approx 59{,}9$ minutes`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur exacte du coefficient $k$ avec un logarithme`, prompt: r`Un corps à $70\,^\circ\text{C}$ est placé dans un milieu à $20\,^\circ\text{C}$. Au bout de $8$ minutes, sa température est de $45\,^\circ\text{C}$. En supposant que sa température suit la loi de refroidissement de Newton, donner la valeur exacte du coefficient $k$ sous la forme d'une expression utilisant le logarithme népérien.`, type: "expression", answer: { type: "expression", expected: "ln(2)/8", variable: "x" }, difficulty: 3 },
    { title: r`Vrai ou faux sur une température $\theta(t) = 30 + 70\mathrm{e}^{-0{,}1t}$`, prompt: r`On considère la température $\theta(t) = 30 + 70\,\mathrm{e}^{-0{,}1t}$, pour $t \ge 0$ en minutes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\theta(0) = 100$.`, r`$\theta$ est solution de $y' = -0{,}1y + 3$.`, r`La température du milieu est $70\,^\circ\text{C}$.`, r`L'écart à la température du milieu est divisé par $2$ au bout de $10\ln 2$ minutes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Retrouver la température de la pièce à partir de deux relevés`, prompt: r`Un corps est placé à l'instant $t = 0$ dans une pièce dont la température constante est $\theta_m$. Sa température initiale est de $90\,^\circ\text{C}$. Au bout de $10$ minutes, elle est de $65\,^\circ\text{C}$, et au bout de $20$ minutes, elle est de $50\,^\circ\text{C}$. En utilisant la loi de refroidissement de Newton, déterminer $\theta_m$ en degrés Celsius.`, type: "numeric", answer: { type: "numeric", value: 27.5 }, difficulty: 4 },
    { title: r`Comparer deux corps placés dans une même pièce`, prompt: r`Deux corps, notés A et B, ont tous deux une température initiale de $80\,^\circ\text{C}$ et sont placés dans une même pièce à $20\,^\circ\text{C}$. Le coefficient de refroidissement de A vaut $k_A = 0{,}2\ \text{min}^{-1}$ et celui de B vaut $k_B = 0{,}1\ \text{min}^{-1}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le corps A atteint $20\,^\circ\text{C}$ au bout d'un temps fini.`, r`Pour tout $t > 0$, la température du corps A est inférieure à celle du corps B.`, r`Le corps B refroidit plus vite que le corps A, car un coefficient $k_B$ plus petit signifie une décroissance plus rapide.`, r`L'écart à $20\,^\circ\text{C}$ est divisé par $2$ au bout de $5\ln 2$ minutes pour A comme pour B.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Temps pour passer de $50\,^\circ\text{C}$ à $35\,^\circ\text{C}$`, prompt: r`Un corps placé dans une pièce à $20\,^\circ\text{C}$ suit la loi de refroidissement de Newton. Il passe de $80\,^\circ\text{C}$ à $50\,^\circ\text{C}$ en $12$ minutes. En combien de minutes passe-t-il ensuite de $50\,^\circ\text{C}$ à $35\,^\circ\text{C}$ ?`, type: "short", answer: { type: "short", accepted: ["12"] }, difficulty: 4 },
    { title: r`Solution de $y' = -0{,}5y + 10$ avec $y(0) = 4$`, prompt: r`Résoudre l'équation différentielle $y' = -0{,}5y + 10$ en déterminant l'unique solution $y$ telle que $y(0) = 4$. Donner l'expression de $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "20-16*exp(-0.5*t)", variable: "t" }, difficulty: 4 },
    { title: r`Solution de $\theta' = -0{,}5(\theta - 20)$ avec $\theta(0) = 60$`, prompt: r`Quelle est l'unique solution de l'équation différentielle $\theta'(t) = -0{,}5\bigl(\theta(t) - 20\bigr)$ vérifiant $\theta(0) = 60$ ?`, type: "qcm", options: [r`$\theta(t) = 60\,\mathrm{e}^{-0{,}5t}$, car la température initiale est $60\,^\circ\text{C}$`, r`$\theta(t) = 20 - 40\,\mathrm{e}^{-0{,}5t}$`, r`$\theta(t) = 80 - 20\,\mathrm{e}^{-0{,}5t}$`, r`$\theta(t) = 20 + 40\,\mathrm{e}^{-0{,}5t}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Refroidissement d'un rôti : quatre affirmations à examiner`, prompt: r`Un rôti sort du four à $180\,^\circ\text{C}$ et est placé dans une pièce à $20\,^\circ\text{C}$. Au bout de $20$ minutes, sa température est de $100\,^\circ\text{C}$. On modélise sa température par $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$k = \dfrac{\ln 2}{20}$.`, r`La température du rôti tend vers $100\,^\circ\text{C}$.`, r`Le rôti atteint $40\,^\circ\text{C}$ au bout de $60$ minutes.`, r`La vitesse initiale vaut $\theta'(0) = -8\ln 2\,^\circ\text{C}\cdot\text{min}^{-1}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Température initiale inconnue d'un liquide`, prompt: r`Un liquide est placé à l'instant $t = 0$ dans une pièce à $25\,^\circ\text{C}$. On note $\theta_0$ sa température initiale, avec $\theta_0 > 25\,^\circ\text{C}$. Au bout de $5$ minutes, le liquide est à $85\,^\circ\text{C}$ et, au bout de $10$ minutes, il est à $55\,^\circ\text{C}$. En utilisant la loi de refroidissement de Newton, déterminer $\theta_0$ en degrés Celsius.`, type: "numeric", answer: { type: "numeric", value: 145 }, difficulty: 6 },
    { title: r`Durée supplémentaire pour atteindre $27\,^\circ\text{C}$`, prompt: r`Un corps à $90\,^\circ\text{C}$ est placé dans une pièce à $18\,^\circ\text{C}$. Au bout de $20$ minutes, sa température est de $54\,^\circ\text{C}$. En supposant que sa température suit la loi de refroidissement de Newton, au bout de combien de temps supplémentaire, compté après ces $20$ minutes, sa température sera-t-elle de $27\,^\circ\text{C}$ ?`, type: "qcm", options: [r`$20$ minutes, car il faut encore une durée de demi-refroidissement.`, r`$30$ minutes, car l'écart doit encore être divisé par $4$.`, r`$40$ minutes.`, r`$60$ minutes, car c'est la durée totale écoulée depuis le placement du corps.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-modelisation-s3": [
    { title: r`Temps de doublement d'une population`, prompt: r`La population d'une commune évolue selon le modèle malthusien $P'(t)=0{,}04\,P(t)$, où $t$ est exprimé en années. Quel est le temps de doublement $T_2$ de cette population ?`, type: "qcm", options: [r`$25$ ans`, r`$\dfrac{\ln 2}{25}$ ans`, r`$25\ln 2$ ans`, r`$0{,}04\ln 2$ ans, soit environ $0{,}03$ an`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Temps caractéristique d'une population insulaire`, prompt: r`La population d'une île évolue selon le modèle malthusien $P'(t)=0{,}025\,P(t)$, où $t$ est exprimé en années. Calculer le temps caractéristique $\tau=\frac{1}{a}$ de cette population, en années.`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 1 },
    { title: r`Nature de la croissance malthusienne`, prompt: r`Dans le modèle malthusien $P(t)=P_0\mathrm{e}^{at}$ avec $a>0$ et $P_0>0$, comment qualifie-t-on la croissance de la population ? Répondre par un adjectif.`, type: "short", answer: { type: "short", accepted: ["exponentielle", "croissance exponentielle"] }, difficulty: 1 },
    { title: r`Expression de la population en fonction du temps`, prompt: r`Une population évolue selon le modèle malthusien $P'(t)=0{,}03\,P(t)$ et compte $1500$ individus à l'instant $t=0$. Exprimer la population $P(t)$ en fonction de $t$ (donner l'expression avec la variable $x$ à la place de $t$).`, type: "expression", answer: { type: "expression", expected: "1500*exp(0.03*x)", variable: "x" }, difficulty: 1 },
    { title: r`Date d'atteinte d'un seuil de population`, prompt: r`Une population est modélisée par $P'(t)=0{,}02\,P(t)$ avec $P(0)=5\,000$ individus et $t$ en années. Au bout de combien d'années la population atteint-elle le seuil de $8\,000$ individus ? Donner l'arrondi au dixième.`, type: "numeric", answer: { type: "numeric", value: 23.5, tolerance: 0.05 }, difficulty: 2 },
    { title: r`Interprétation du taux a en pourcentage`, prompt: r`Dans un modèle continu $P'(t)=a\,P(t)$ avec $a=0{,}02$ et $t$ en années, de quel pourcentage la population augmente-t-elle en une année ?`, type: "qcm", options: [r`$2\,\%$ exactement`, r`$0{,}02\,\%$ par an`, r`$20{,}2\,\%$ par an`, r`environ $2{,}02\,\%$ par an, car $\mathrm{e}^{0{,}02}\approx 1{,}0202$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Temps de seuil exprimé avec un logarithme`, prompt: r`Une population vérifie $P'(t)=0{,}05\,P(t)$ et $P(0)=2\,000$ ($t$ en années). Exprimer le temps $t_S$ à partir duquel la population atteint ou dépasse $6\,000$ individus, sous la forme d'une expression exacte utilisant $\ln$.`, type: "expression", answer: { type: "expression", expected: "20*ln(3)", variable: "t" }, difficulty: 2 },
    { title: r`Propriétés du modèle malthusien`, prompt: r`Pour une population $P(t)=P_0\mathrm{e}^{at}$ avec $P_0>0$ et $a>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La population double au bout de $T_2=\dfrac{\ln 2}{a}$.`, r`La fonction $t\mapsto P_0\mathrm{e}^{at}$ est strictement croissante sur $\mathbb{R}$.`, r`Un taux annuel discret de $2\,\%$ correspond exactement à $a=0{,}02$ dans le modèle continu.`, r`Le temps caractéristique $\tau=\dfrac{1}{a}$ est la durée au bout de laquelle la population double.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Doublement avec un taux annuel discret de 4 %`, prompt: r`Une population augmente de $4\,\%$ par an au sens discret, c'est-à-dire que $P(t+1)=1{,}04\,P(t)$. On la modélise par $P'(t)=a\,P(t)$ avec $a=\ln(1{,}04)$ et $t$ en années. Au bout de combien d'années la population double-t-elle ? Donner l'arrondi au dixième.`, type: "numeric", answer: { type: "numeric", value: 17.7, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Équation de la loi de refroidissement de Newton`, prompt: r`Un corps de température $\theta(t)$ (en degrés Celsius) est placé dans une pièce maintenue à $20\,^\circ\mathrm{C}$. Sa vitesse de refroidissement est proportionnelle à l'écart entre sa température et celle de la pièce, avec le coefficient $k=0{,}05\,\mathrm{min}^{-1}$. Quelle équation différentielle vérifie $\theta$ ?`, type: "qcm", options: [r`$\theta'=-0{,}05(\theta-20)$`, r`$\theta'=-0{,}05\,\theta$, car la température de la pièce reste constante`, r`$\theta'=-0{,}05(\theta+20)$`, r`$\theta'=0{,}05\,\theta-20$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Population connaissant son temps de doublement`, prompt: r`Une population initiale de $3\,000$ individus a un temps de doublement constant de $12$ ans. Elle suit le modèle malthusien $P'(t)=a\,P(t)$. Donner l'expression de $P(t)$ en fonction de la variable $x$ (en années).`, type: "expression", answer: { type: "expression", expected: "3000*exp(ln(2)*x/12)", variable: "x" }, difficulty: 3 },
    { title: r`Nom de la durée de division par deux`, prompt: r`Une substance radioactive vérifie $N'(t)=-\lambda\,N(t)$ avec $\lambda>0$. Comment appelle-t-on la durée $\frac{\ln 2}{\lambda}$ au bout de laquelle la quantité est divisée par $2$ ?`, type: "short", answer: { type: "short", accepted: ["demi-vie", "demi vie", "temps de demi-vie"] }, difficulty: 3 },
    { title: r`Comparaison de deux modèles à 2 %`, prompt: r`Deux populations $A$ et $B$ partent du même effectif $P_0>0$. Pour $t\ge 0$ en années, $P_A(t)=P_0\mathrm{e}^{0{,}02t}$ et $P_B(t)=P_0(1{,}02)^{t}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Les deux populations ont le même effectif pour tout $t\ge 0$, car $1{,}02=\mathrm{e}^{0{,}02}$.`, r`Pour tout $t>0$, $P_A(t)>P_B(t)$ et $A$ double plus tôt que $B$.`, r`Pour tout $t>0$, $P_B(t)>P_A(t)$, car le taux annuel discret rapporte davantage.`, r`Les deux populations doublent exactement au même instant, car elles ont le même taux de $2\,\%$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Temps caractéristique et seuil dans le modèle malthusien`, prompt: r`Une population suit le modèle malthusien $P'(t)=a\,P(t)$ avec $a>0$ et $P(0)=P_0>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le temps caractéristique $\tau=\dfrac{1}{a}$ est la durée au bout de laquelle la population est multipliée par $\mathrm{e}$.`, r`Pour un seuil $S>P_0$, la population atteint ou dépasse $S$ à partir de l'instant $t=\dfrac{1}{a}\ln\dfrac{S}{P_0}$.`, r`Le temps caractéristique $\tau=\dfrac{1}{a}$ est la durée au bout de laquelle la population est multipliée par $2$.`, r`Si $0<S<P_0$, alors $P(t)\ge S$ pour tout $t\ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Passage sous un seuil pour une population qui décroît`, prompt: r`Une population d'abeilles décroît selon $P'(t)=-0{,}03\,P(t)$, avec $P(0)=8\,000$ et $t$ en années. Au bout de combien d'années la population est-elle passée sous le seuil de $5\,000$ individus ? Donner l'arrondi au dixième.`, type: "numeric", answer: { type: "numeric", value: 15.7, tolerance: 0.05 }, difficulty: 4 },
    { title: r`Inéquation de seuil pour 25 000 habitants`, prompt: r`Une population compte $25\,000$ habitants et croît selon $P'(t)=0{,}015\,P(t)$, avec $t$ en années. Pour $t\ge 0$, la population dépasse $40\,000$ habitants si et seulement si :`, type: "qcm", options: [r`$t\ge 0{,}015\ln\dfrac{8}{5}$`, r`$t\le \dfrac{\ln(8/5)}{0{,}015}$, car la population est croissante et l'inégalité garde son sens`, r`$t\ge \dfrac{\ln(8/5)}{0{,}015}$`, r`$t\ge \dfrac{\ln(8/5)}{\ln(1{,}015)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Multiplier une population par 100`, prompt: r`Le temps caractéristique d'une population malthusienne vaut $\tau=25$ ans. Au bout de combien d'années son effectif est-il multiplié par $100$ ? Donner l'arrondi au dixième.`, type: "numeric", answer: { type: "numeric", value: 115.1, tolerance: 0.05 }, difficulty: 5 },
    { title: r`Pièges de la décroissance et du taux continu`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour une population qui décroît selon $P'=-\lambda P$ avec $\lambda>0$, la demi-vie est $\dfrac{\ln 2}{\lambda}$.`, r`Dans la loi de refroidissement de Newton, on peut écrire $\theta'=-k\theta$ en oubliant la température du milieu.`, r`Si $a<0$, la durée au bout de laquelle la population est divisée par $2$ est $\dfrac{\ln 2}{a}$.`, r`Si $a=0{,}02$ avec $t$ en années, la population est multipliée par $\mathrm{e}$ au bout de $50$ ans.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Synthèse : effectif doublé en dix ans`, prompt: r`Une population $P$ (en milliers d'individus) évolue selon $P'(t)=a\,P(t)$ avec $a>0$ et $t$ en années. On sait que $P(0)=4$ et $P(10)=8$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$a=\dfrac{\ln 2}{10}$ et $P(30)=32$`, r`$a=0{,}2$ et $P(30)=32$`, r`$a=\dfrac{\ln 2}{10}$ et $P(30)=16$`, r`$a=\dfrac{10}{\ln 2}$ et $P(30)=64$, car la population est multipliée par $2$ à chaque décennie`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Rapport de deux populations de temps de doublement différents`, prompt: r`Deux populations $A$ et $B$ ont le même effectif initial $P_0>0$. La population $A$ double en $10$ ans et la population $B$ double en $20$ ans ; toutes deux suivent un modèle malthusien. Exprimer le rapport $\frac{P_A(x)}{P_B(x)}$ en fonction de $x$ (en années).`, type: "expression", answer: { type: "expression", expected: "exp(ln(2)*x/20)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-methodes-s0": [
    { title: r`Condition à vérifier pour une équation linéaire`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$. Pour montrer que $f$ est solution sur $\mathbb{R}$ de l'équation différentielle $y'-2y=0$, quelle égalité doit-on vérifier ?`, type: "qcm", options: [r`$f(x)-2f'(x)=0$ pour tout $x\in\mathbb{R}$`, r`$f'(x)+2f(x)=0$ pour tout $x\in\mathbb{R}$`, r`$f'(x)-2f(x)=0$ pour tout $x\in\mathbb{R}$`, r`$f'(x)-2f(x)=0$ pour la seule valeur $x=0$, car il suffit d'un point`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Solution exponentielle et valeur de la dérivée en 0`, prompt: r`On pose $f(x)=2\mathrm{e}^{3x}$. Montrer que $f$ est solution sur $\mathbb{R}$ de l'équation $y'-3y=0$, puis calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Reconnaître une solution avec un terme constant`, prompt: r`La fonction $f$ définie par $f(x)=\mathrm{e}^{2x}+1$ est-elle solution sur $\mathbb{R}$ de l'équation $y'-2y=-2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Solutions d'une équation homogène`, prompt: r`Parmi les fonctions suivantes, lesquelles sont solutions sur $\mathbb{R}$ de l'équation $y'+y=0$ ?`, type: "multi", options: [r`$x\mapsto 3\mathrm{e}^{-x}$`, r`$x\mapsto -2\mathrm{e}^{-x}$`, r`$x\mapsto \mathrm{e}^{x}$`, r`$x\mapsto x\mathrm{e}^{-x}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Équation vérifiée par un produit exponentiel`, prompt: r`On pose $f(x)=(x+2)\mathrm{e}^{-x}$. Quelle équation différentielle la fonction $f$ vérifie-t-elle sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$y'+y=\mathrm{e}^{-x}$`, r`$y'+y=2\mathrm{e}^{-x}$`, r`$y'-y=\mathrm{e}^{-x}$`, r`$y'+y=(x+3)\mathrm{e}^{-x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit polynôme-exponentielle et dérivée en 0`, prompt: r`On pose $f(x)=(x^2+3x)\mathrm{e}^{-x}$. Montrer que $f$ est solution sur $\mathbb{R}$ de $y'+y=(2x+3)\mathrm{e}^{-x}$, puis calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Solution avec condition initiale`, prompt: r`Parmi les fonctions suivantes, laquelle est solution sur $\mathbb{R}$ de $y'=2y$ et vérifie $y(0)=3$ ?`, type: "qcm", options: [r`$x\mapsto 3\mathrm{e}^{-2x}$`, r`$x\mapsto 2\mathrm{e}^{3x}$`, r`$x\mapsto 3\mathrm{e}^{x/2}$`, r`$x\mapsto 3\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dériver un produit quadratique-exponentielle`, prompt: r`On pose $f(x)=(x^2+2)\mathrm{e}^{-x}$. Montrer que $f$ est solution sur $\mathbb{R}$ de $y'+y=2x\mathrm{e}^{-x}$, puis donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(-x^2+2*x-2)*exp(-x)", variable: "x" }, difficulty: 2 },
    { title: r`Propriétés de la fonction x e^{-x}`, prompt: r`On pose $f(x)=x\mathrm{e}^{-x}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=(1-x)\mathrm{e}^{-x}$ pour tout $x\in\mathbb{R}$.`, r`$f$ est solution de $y'+y=\mathrm{e}^{-x}$ sur $\mathbb{R}$.`, r`$f$ est solution de $y'+y=0$ sur $\mathbb{R}$.`, r`$f(1)=\mathrm{e}^{-1}$ et $f'(1)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Contre-exemple pour une fonction non solution`, prompt: r`On veut montrer que $g(x)=\mathrm{e}^{x}+x$ n'est pas solution sur $\mathbb{R}$ de l'équation $y'-y=1$. Quelle valeur de $x$ permet de le prouver ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`toute valeur de $x$ convient, car $g$ n'est pas solution`, r`aucune valeur, car $g$ est solution de l'équation`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer un paramètre dans une solution`, prompt: r`Soit $a$ un réel et $f_a$ la fonction définie par $f_a(x)=a\mathrm{e}^{2x}-x-1$. Déterminer la valeur de $a$ pour laquelle $f_a$ est solution sur $\mathbb{R}$ de $y'+y=12\mathrm{e}^{2x}-x-2$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Dériver un quotient logarithmique`, prompt: r`Soit $f(x)=\dfrac{\ln x}{x}$ définie sur $]0\,;\,+\infty[$. Montrer que $f$ est solution de $x^2y'+xy=1$ sur $]0\,;\,+\infty[$, puis donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(1-ln(x))/x^2", variable: "x" }, difficulty: 3 },
    { title: r`Vérifier une solution logarithmique et évaluer en e`, prompt: r`On pose $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. Montrer que $f$ est solution de l'équation $xy'-y=x$ sur $]0\,;\,+\infty[$, puis calculer $f'(\mathrm{e})$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Trouver une solution parmi quatre fonctions usuelles`, prompt: r`Parmi les fonctions suivantes, définies sur $]0\,;\,+\infty[$, laquelle est solution de l'équation $xy'+y=2x$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$x\mapsto x$`, r`$x\mapsto \ln x$`, r`$x\mapsto x^2$`, r`$x\mapsto x\ln x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Méthode de vérification et condition initiale`, prompt: r`À propos de la vérification d'une solution d'équation différentielle, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour montrer que $f$ est solution sur un intervalle $I$, on vérifie l'égalité pour tout $x\in I$.`, r`Pour montrer que $f$ n'est pas solution sur $I$, il suffit de trouver une valeur de $x$ dans $I$ pour laquelle l'égalité est fausse.`, r`Si l'égalité est vraie pour $x=0$ et pour $x=1$, alors $f$ est solution sur $\mathbb{R}$.`, r`Vérifier la condition initiale $y(x_0)=y_0$ dispense de vérifier l'équation sur $I$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Produit exponentielle-trigonométrie`, prompt: r`On pose $f(x)=\mathrm{e}^{-x}\cos x$. Montrer que $f$ est solution sur $\mathbb{R}$ de $y'+y=-\mathrm{e}^{-x}\sin x$, puis donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-exp(-x)*(cos(x)+sin(x))", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre dans une solution trigonométrique exponentielle`, prompt: r`On considère $f(x)=\mathrm{e}^{-x}(a\cos x+b\sin x)$, où $a$ et $b$ sont des réels. Déterminer la valeur de $b$ pour que $f$ soit solution sur $\mathbb{R}$ de $y'+2y=10\mathrm{e}^{-x}\cos x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Existence d'une solution polynôme-exponentielle`, prompt: r`Existe-t-il des réels $a$ et $b$ tels que la fonction $f(x)=(ax+b)\mathrm{e}^{-x}$ soit solution sur $\mathbb{R}$ de $y'+y=x\mathrm{e}^{-x}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Deux conditions pour déterminer une solution`, prompt: r`On considère $f(x)=(ax+b)\mathrm{e}^{-x}$, où $a$ et $b$ sont des réels. On suppose que $f$ est solution sur $\mathbb{R}$ de $y'+y=2\mathrm{e}^{-x}$ et que $f(0)=3$. Quelle est la valeur de $f(1)$ ?`, type: "qcm", options: [r`$\dfrac{8}{\mathrm{e}^2}$`, r`$\dfrac{6}{\mathrm{e}}$`, r`$\dfrac{8}{\mathrm{e}}$`, r`$\dfrac{4}{\mathrm{e}}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse : déterminer une solution quadratique-exponentielle`, prompt: r`On cherche une fonction $f$ de la forme $f(x)=(ax^2+bx+c)\mathrm{e}^{-x}$, avec $a$, $b$ et $c$ réels, telle que $f$ soit solution sur $\mathbb{R}$ de $y'+y=(4x+1)\mathrm{e}^{-x}$ et vérifie $f(0)=f'(0)$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x^2+x+1/2)*exp(-x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-methodes-s1": [
    { title: r`Reconnaître la solution de y' = 4y avec y(0) = 3`, prompt: r`Quelle est l'unique solution de l'équation différentielle $y'=4y$ vérifiant $y(0)=3$ ?`, type: "qcm", options: [r`$y(x)=4\mathrm{e}^{3x}$`, r`$y(x)=3\mathrm{e}^{4x}$`, r`$y(x)=3\mathrm{e}^{x/4}$`, r`$y(x)=12\mathrm{e}^{4x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Constante d'une solution de y' = 5y`, prompt: r`La solution générale de l'équation $y'=5y$ s'écrit $y(x)=C\mathrm{e}^{5x}$, où $C$ est un réel. Déterminer la valeur de $C$ pour que la solution vérifie $y(0)=-2$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Condition initiale nulle et fonction nulle`, prompt: r`Soit $a$ et $x_0$ deux réels. L'unique solution de l'équation $y'=ay$ vérifiant $y(x_0)=0$ est-elle la fonction nulle ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Solution de y' = 3y avec y(0) = -2`, prompt: r`Déterminer l'expression de l'unique solution de l'équation différentielle $y'=3y$ vérifiant $y(0)=-2$.`, type: "expression", answer: { type: "expression", expected: "-2*exp(3*x)", variable: "x" }, difficulty: 1 },
    { title: r`Forme générale des solutions de y' = 2y + 6`, prompt: r`Quelle est la forme générale des solutions de l'équation différentielle $y'=2y+6$ ?`, type: "qcm", options: [r`$y(x)=-3+C\mathrm{e}^{2x}$`, r`$y(x)=3+C\mathrm{e}^{2x}$`, r`$y(x)=-3+C\mathrm{e}^{-2x}$`, r`$y(x)=6+C\mathrm{e}^{2x}$, car le second membre constant vaut $6$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur en ln 2 d'une solution de y' = 3y - 6`, prompt: r`On considère l'équation différentielle $y'=3y-6$ et son unique solution $y$ vérifiant $y(0)=5$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Solution de y' = -y + 4 avec y(0) = 1`, prompt: r`Quelle est l'unique solution de l'équation différentielle $y'=-y+4$ vérifiant $y(0)=1$ ?`, type: "qcm", options: [r`$y(x)=4+3\mathrm{e}^{-x}$, car $C=3$`, r`$y(x)=-4+5\mathrm{e}^{-x}$`, r`$y(x)=1+4\mathrm{e}^{-x}$`, r`$y(x)=4-3\mathrm{e}^{-x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Formules de la constante pour y' = ay`, prompt: r`Soit $a$ et $x_0$ deux réels, $y_0$ un réel, et $y$ l'unique solution de $y'=ay$ vérifiant $y(x_0)=y_0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$C=y_0\mathrm{e}^{-ax_0}$`, r`$C=y_0\mathrm{e}^{ax_0}$`, r`$y(x)=y_0\mathrm{e}^{a(x-x_0)}$`, r`Si $y_0=0$, alors $y(x)=0$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Constante avec une solution particulière affine`, prompt: r`On considère l'équation différentielle $y'=-2y+4x+2$. La fonction $y_p(x)=2x$ est une solution particulière. Quelle valeur de $C$ donne la solution $y=y_p+C\mathrm{e}^{-2x}$ vérifiant $y(1)=5$ ?`, type: "qcm", options: [r`$C=3\mathrm{e}^{-2}$`, r`$C=5\mathrm{e}^{2}$, en reportant $y(1)=5$ sans retrancher $y_p(1)$`, r`$C=3\mathrm{e}^{2}$`, r`$C=2\mathrm{e}^{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Évaluation d'une solution en ln 3 sur 4`, prompt: r`Soit $y$ l'unique solution de l'équation différentielle $y'=4y-8$ vérifiant $y(0)=1$. Calculer $y\left(\frac{\ln 3}{4}\right)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Condition initiale égale à la solution particulière`, prompt: r`Soit $a\neq0$ et $f$ une fonction, et soit $y_p$ une solution particulière de $y'=ay+f$. La solution générale s'écrit $y(x)=y_p(x)+C\mathrm{e}^{ax}$. Si $y(x_0)=y_p(x_0)$, que vaut $C$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Solution avec condition initiale en x = 1`, prompt: r`Déterminer l'expression de l'unique solution de l'équation différentielle $y'=-2y+8$ vérifiant $y(1)=3$.`, type: "expression", answer: { type: "expression", expected: "4-exp(2-2*x)", variable: "x" }, difficulty: 3 },
    { title: r`Solution particulière affine et valeur en zéro`, prompt: r`On considère l'équation différentielle $y'=-y+2x-1$. La fonction $y_p(x)=2x-3$ est une solution particulière. Soit $y$ l'unique solution de cette équation vérifiant $y(1)=2$. Que vaut $y(0)$ ?`, type: "qcm", options: [r`$3\mathrm{e}-3$`, r`$3\mathrm{e}+1$`, r`$2\mathrm{e}-3$`, r`$3\mathrm{e}$, en confondant la constante $C$ avec la valeur de la solution en $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude des solutions de y' = 2y - 4`, prompt: r`On considère l'équation différentielle $y'=2y-4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La solution générale est $y(x)=2+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$.`, r`La solution vérifiant $y(1)=0$ a pour constante $C=-2\mathrm{e}^{-2}$.`, r`La solution vérifiant $y(1)=0$ s'écrit $y(x)=2-2\mathrm{e}^{2(x-1)}$.`, r`La solution vérifiant $y(0)=2$ a pour constante $C=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Temps d'atteinte d'une température cible`, prompt: r`La température $\theta(t)$ (en degrés Celsius) d'un corps à l'instant $t\geq0$ (en minutes) vérifie l'équation différentielle $\theta'=-0{,}5\theta+2$, avec $\theta(0)=0$. Au bout de combien de minutes la température atteint-elle $3$ degrés Celsius ? Arrondir le résultat au centième.`, type: "numeric", answer: { type: "numeric", value: 2.77, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Solution avec solution particulière du second degré`, prompt: r`On considère l'équation différentielle $y'=2y-2x^2+1$. La fonction $y_p(x)=x^2+x$ est une solution particulière. Déterminer l'expression de l'unique solution $y$ vérifiant $y(1)=3$.`, type: "expression", answer: { type: "expression", expected: "x^2+x+exp(2*x-2)", variable: "x" }, difficulty: 4 },
    { title: r`Famille de solutions dépendant d'un paramètre`, prompt: r`Pour tout réel $\lambda$, on considère l'équation différentielle $(E_\lambda)$ : $y'=\lambda y+2\lambda$, et l'unique solution $y_\lambda$ vérifiant $y_\lambda(0)=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $\lambda$, $y_\lambda(x)=-2+3\mathrm{e}^{\lambda x}$.`, r`$y_\lambda$ est constante si et seulement si $\lambda=0$.`, r`Pour $\lambda=-2$, $y_{-2}(-1)=-2+3\mathrm{e}^{-2}$.`, r`Pour $\lambda=2$, $y_2$ est décroissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Déterminer le paramètre b à partir de deux conditions`, prompt: r`Soit $b$ un réel. On considère l'équation différentielle $y'=-2y+b$. L'unique solution $y$ vérifiant $y(0)=1$ vérifie aussi $y(\ln 2)=4$. Déterminer la valeur de $b$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Synthèse : solution particulière affine et valeur en ln 2`, prompt: r`On considère l'équation différentielle $y'=2y-4x$. La fonction $y_p(x)=2x+1$ est une solution particulière. Soit $y$ l'unique solution de cette équation vérifiant $y(0)=3$. Que vaut $y(\ln 2)$ ?`, type: "qcm", options: [r`$5+2\ln 2$`, r`$9+\ln 2$`, r`$13+2\ln 2$, en prenant $C=3$ dans l'expression $C\mathrm{e}^{2x}$`, r`$9+2\ln 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse : solution particulière du second degré et condition en x = 1`, prompt: r`On considère l'équation différentielle $(E)$ : $y'=-2y+4x^2-2x+1$. 1. Déterminer une solution particulière $y_p$ de $(E)$ sous la forme $ax^2+bx+c$. 2. En déduire l'expression de l'unique solution $y$ de $(E)$ vérifiant $y(1)=3$.`, type: "expression", answer: { type: "expression", expected: "2*x^2-3*x+2+2*exp(2-2*x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-methodes-s2": [
    { title: r`Facteur exponentiel et élimination de $ay$`, prompt: r`On considère une équation différentielle de la forme $y' = ay + f$, où $a$ est un réel non nul et $f$ une fonction définie sur $\mathbb{R}$. Quel changement de fonction inconnue $z$ permet d'éliminer le terme $ay$ et d'obtenir $z'(x) = f(x)\mathrm{e}^{-ax}$ ?`, type: "qcm", options: [r`$z(x) = y(x)\mathrm{e}^{ax}$`, r`$z(x) = y(x)\mathrm{e}^{-ax}$`, r`$z(x) = y(x) - f(x)$`, r`$z(x) = y(x) + \frac{f(x)}{a}$, en transposant le terme $ay$ à gauche`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Constante d'une solution avec translation`, prompt: r`On considère l'équation différentielle $y' = 5y + 10$. En posant $z = y + 2$, on obtient $z' = 5z$, donc $z(x) = C\mathrm{e}^{5x}$. Quelle est la valeur de la constante $C$ pour la solution $y$ vérifiant $y(0) = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Second membre en $\mathrm{e}^{4x}$ et condition initiale`, prompt: r`On considère l'équation différentielle $y' = 4y + \mathrm{e}^{4x}$. En posant $z(x) = y(x)\mathrm{e}^{-4x}$, déterminer l'expression de l'unique solution $y$ vérifiant $y(0) = 3$.`, type: "expression", answer: { type: "expression", expected: "(x+3)*exp(4*x)", variable: "x" }, difficulty: 1 },
    { title: r`Valeur du décalage pour $y' = -4y + 12$`, prompt: r`On considère l'équation différentielle $y' = -4y + 12$. On cherche un réel $c$ tel que le changement de fonction inconnue $z = y + c$ transforme cette équation en $z' = -4z$. Quelle est la valeur de $c$ ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 1 },
    { title: r`Forme générale des solutions de $y' = -2y + 6$`, prompt: r`Quelle est l'expression générale des solutions de l'équation différentielle $y' = -2y + 6$ ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{-2x} - 3$, en posant $z = y + 3$`, r`$y(x) = C\mathrm{e}^{-2x} + 6$`, r`$y(x) = C\mathrm{e}^{2x} + 3$`, r`$y(x) = C\mathrm{e}^{-2x} + 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vrai ou faux sur les changements de fonction`, prompt: r`À propos des changements de fonction inconnue pour les équations différentielles, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $y' = ay + b$ avec $a \neq 0$, poser $z = y + \frac{b}{a}$ conduit à $z' = az$.`, r`Pour $y' = ay + f$, poser $z(x) = y(x)\mathrm{e}^{ax}$ conduit à $z'(x) = f(x)\mathrm{e}^{-ax}$.`, r`Pour $y' = ay + f$, poser $z(x) = y(x)\mathrm{e}^{-ax}$ conduit à $z'(x) = f(x)\mathrm{e}^{-ax}$.`, r`L'équation $y' = ay + b$ avec $a \neq 0$ admet une unique solution constante, égale à $-\frac{b}{a}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Évaluation en $\ln 2$ après translation`, prompt: r`Soit $y$ l'unique solution de l'équation différentielle $y' = 3y + 6$ telle que $y(0) = 1$. On pose $z = y + 2$. Calculer $z(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`Résolution de $y' = -y + \mathrm{e}^{x}$ avec $y(0) = 1$`, prompt: r`On considère l'équation différentielle $y' = -y + \mathrm{e}^{x}$. En posant $z(x) = y(x)\mathrm{e}^{x}$, déterminer l'expression de l'unique solution $y$ vérifiant $y(0) = 1$.`, type: "expression", answer: { type: "expression", expected: "(exp(x)+exp(-x))/2", variable: "x" }, difficulty: 2 },
    { title: r`Solution particulière de $y' = 3y + 1$`, prompt: r`Quelle est l'unique solution de l'équation différentielle $y' = 3y + 1$ vérifiant $y(0) = \frac{2}{3}$ ?`, type: "qcm", options: [r`$y(x) = \mathrm{e}^{3x} - \frac{1}{3}$`, r`$y(x) = \frac{2}{3}\mathrm{e}^{3x} - \frac{1}{3}$`, r`$y(x) = \mathrm{e}^{3x} + \frac{1}{3}$`, r`$y(x) = \frac{2}{3}\mathrm{e}^{3x} + \frac{1}{3}$, car $C = y(0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résolution de $f(x) = 2$ avec un logarithme`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -y + 3$ telle que $f(0) = 1$. Résoudre l'équation $f(x) = 2$ et donner la valeur de la solution $x$, arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.693, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Résolution de $y' = -2y + \mathrm{e}^{x}$ avec $y(0) = 0$`, prompt: r`Résoudre l'équation différentielle $y' = -2y + \mathrm{e}^{x}$ et donner l'expression de l'unique solution $y$ vérifiant $y(0) = 0$.`, type: "expression", answer: { type: "expression", expected: "(exp(x)-exp(-2*x))/3", variable: "x" }, difficulty: 3 },
    { title: r`Une solution constante inattendue`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = y + 1$ vérifiant $f(0) = -1$. La fonction $f$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Identifier la bonne translation pour $y' = 2y + 1$`, prompt: r`On considère l'équation différentielle $y' = 2y + 1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`En posant $z = y - \frac{1}{2}$, on obtient $z' = 2z$, donc $y(x) = C\mathrm{e}^{2x} + \frac{1}{2}$.`, r`La fonction constante $y = 1$ est solution de l'équation.`, r`En posant $z = y + \frac{1}{2}$, on obtient $z' = 2z$, donc $y(x) = C\mathrm{e}^{2x} - \frac{1}{2}$.`, r`Les solutions sont $y(x) = C\mathrm{e}^{2x} - 1$, car la fonction constante $y = -1$ est solution de l'équation.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyse d'une solution de $y' = 2y - 4$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = 2y - 4$ vérifiant $f(0) = 1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $f(x) = 2 - \mathrm{e}^{2x}$.`, r`La courbe de $f$ coupe l'axe des abscisses au point d'abscisse $\ln 2$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$\lim_{x \to -\infty} f(x) = 2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Calcul de $f(\ln 2)$ par facteur exponentiel`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = y + \mathrm{e}^{-x}$ telle que $f(0) = 1$. Calculer $f(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 2.75 }, difficulty: 4 },
    { title: r`Second membre affine et intégration par parties`, prompt: r`On considère l'équation différentielle $y' = -y + 2x + 1$. En posant $z(x) = y(x)\mathrm{e}^{x}$, déterminer l'expression de l'unique solution $y$ vérifiant $y(0) = 1$.`, type: "expression", answer: { type: "expression", expected: "2*x-1+2*exp(-x)", variable: "x" }, difficulty: 4 },
    { title: r`Solution avec paramètre réel non nul`, prompt: r`Soit $\lambda$ un réel non nul et $f_\lambda$ l'unique solution de l'équation différentielle $y' = \lambda y + \mathrm{e}^{\lambda x}$ vérifiant $f_\lambda(0) = 0$. Quelle est l'expression de $f_\lambda(x)$ pour tout réel $x$ ?`, type: "qcm", options: [r`$\dfrac{\mathrm{e}^{\lambda x} - 1}{\lambda}$`, r`$\dfrac{x^2}{2}\mathrm{e}^{\lambda x}$`, r`$x\mathrm{e}^{\lambda x}$`, r`$\left(\dfrac{\mathrm{e}^{\lambda x} - 1}{\lambda}\right)\mathrm{e}^{\lambda x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Position du maximum d'une solution`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -y + 2\mathrm{e}^{-x}$ telle que $f(0) = 1$. En quel réel $x$ la fonction $f$ atteint-elle son maximum ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Étude complète de $f(x) = x\mathrm{e}^{x}$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = y + \mathrm{e}^{x}$ vérifiant $f(0) = 0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ admet un maximum local en $x = -1$, égal à $-\mathrm{e}^{-1}$.`, r`Pour tout réel $x$, $f(x) = x\mathrm{e}^{x}$.`, r`$f$ est décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$.`, r`$\lim_{x \to -\infty} f(x) = 0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Tangente horizontale et facteur exponentiel`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = 2y + \mathrm{e}^{x}$ vérifiant $f(0) = 1$. En quel réel $x$ la courbe de $f$ admet-elle une tangente parallèle à l'axe des abscisses ?`, type: "qcm", options: [r`$x = -2\ln 2$`, r`$x = -\ln 2$, car $\mathrm{e}^{x} = \frac{1}{2}$`, r`$x = \frac{\ln 2}{2}$`, r`$x = 2\ln 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-methodes-s3": [
    { title: r`Forme $y' = ay + b$ d'une équation`, prompt: r`L'équation différentielle $y' + 3y = 5$ peut s'écrire sous la forme $y' = ay + b$. Que valent les réels $a$ et $b$ ?`, type: "qcm", options: [r`$a = -3$ et $b = 5$`, r`$a = 3$ et $b = 5$`, r`$a = -3$ et $b = -5$`, r`$a = 5$ et $b = -3$, car on permute les rôles de $y$ et de $y'$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solution particulière constante de $y' - 5y = 10$`, prompt: r`On considère l'équation différentielle $y' - 5y = 10$. Quelle est la valeur de sa solution particulière constante $y_p$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Solutions de l'équation homogène $y' = 3y$`, prompt: r`Quelles sont toutes les solutions de l'équation différentielle $y' = 3y$ ?`, type: "qcm", options: [r`$y(x) = 3\mathrm{e}^{Cx}$, $C \in \mathbb{R}$`, r`$y(x) = C\mathrm{e}^{x/3}$, $C \in \mathbb{R}$`, r`$y(x) = C\mathrm{e}^{3x}$, $C \in \mathbb{R}$`, r`$y(x) = C + 3\mathrm{e}^{x}$, où $C$ est une constante réelle quelconque`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre $y' + 4y = 8$ avec $y(0) = 0$`, prompt: r`Résoudre l'équation différentielle $y' + 4y = 8$ avec la condition initiale $y(0) = 0$. Donner l'expression de $y(x)$.`, type: "expression", answer: { type: "expression", expected: "2-2*exp(-4*x)", variable: "x" }, difficulty: 1 },
    { title: r`Solution constante de $y' = 4y - 12$`, prompt: r`Quelle est la valeur de la solution constante de l'équation différentielle $y' = 4y - 12$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Fonctions solutions de $y' - 2y = 0$`, prompt: r`Parmi les fonctions proposées, lesquelles sont solutions de l'équation différentielle $y' - 2y = 0$ ?`, type: "multi", options: [r`$f(x) = 3\mathrm{e}^{2x}$`, r`$f(x) = \mathrm{e}^{2x} + 1$`, r`$f(x) = 0$`, r`$f(x) = -\mathrm{e}^{2x}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calculer $y(\ln 2)$ pour $y' = 3y - 9$`, prompt: r`Soit $y$ l'unique solution de l'équation différentielle $y' = 3y - 9$ telle que $y(0) = 4$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Constante $C$ avec condition en $x = 2$`, prompt: r`Soit $y$ la solution de l'équation $y' = -y + 4$ telle que $y(2) = 5$. Dans l'écriture $y(x) = 4 + C\mathrm{e}^{-x}$, quelle est la valeur de la constante $C$ ?`, type: "qcm", options: [r`$C = 1$`, r`$C = \mathrm{e}^{2}$`, r`$C = \mathrm{e}^{-2}$`, r`$C = 5\mathrm{e}^{2}$, car $C = y(2)\mathrm{e}^{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre $y' = 2y + 6$ avec $y(0) = -1$`, prompt: r`Résoudre l'équation différentielle $y' = 2y + 6$ avec la condition initiale $y(0) = -1$. Donner l'expression de $y(x)$.`, type: "expression", answer: { type: "expression", expected: "2*exp(2*x)-3", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée en $0$ d'une solution vérifiée`, prompt: r`On propose la fonction $y(x) = 1 + 3\mathrm{e}^{-2x}$ pour résoudre l'équation $y' + 2y = 2$. Après avoir vérifié que $y$ est bien solution, calculer $y'(0)$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Solution particulière affine de $y' + y = x + 1$`, prompt: r`Quelle fonction est une solution particulière de l'équation différentielle $y' + y = x + 1$ ?`, type: "qcm", options: [r`$y_p(x) = x - 1$`, r`$y_p(x) = x + 1$`, r`$y_p(x) = 2x + 1$`, r`$y_p(x) = x$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rédaction de $y' - 3y = 6$ avec $y(0) = 1$`, prompt: r`Dans la rédaction de la résolution de l'équation $y' - 3y = 6$ avec la condition $y(0) = 1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation s'écrit $y' = 3y + 6$, donc $a = 3$ et $b = 6$.`, r`La solution particulière constante est $y_p = 2$.`, r`Les solutions de l'équation homogène sont les fonctions $C\mathrm{e}^{3x}$, $C \in \mathbb{R}$.`, r`La condition $y(0) = 1$ donne $C = 3$, donc $y(x) = -2 + 3\mathrm{e}^{3x}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calculer $y(\ln 2)$ pour $y' = 2y + 4$`, prompt: r`Soit $y$ l'unique solution de l'équation différentielle $y' = 2y + 4$ telle que $y(0) = 1$. Calculer $y(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Résoudre $y' - 2y = 4x - 2$ avec $y(0) = 1$`, prompt: r`Résoudre l'équation différentielle $y' - 2y = 4x - 2$ avec la condition initiale $y(0) = 1$. On cherchera une solution particulière affine $y_p(x) = \alpha x + \beta$ et on donnera l'expression de $y(x)$.`, type: "expression", answer: { type: "expression", expected: "exp(2*x)-2*x", variable: "x" }, difficulty: 4 },
    { title: r`Sens de variation de $y' + y = 6$`, prompt: r`Soit $y$ l'unique solution de l'équation $y' + y = 6$ telle que $y(0) = 4$. En étudiant le signe de $y'$, déterminer le sens de variation de $y$ sur $\mathbb{R}$ (répondre « croissante » ou « décroissante »).`, type: "short", answer: { type: "short", accepted: ["croissante", "strictement croissante"] }, difficulty: 4 },
    { title: r`Changement de fonction $z = y\mathrm{e}^{-x}$`, prompt: r`On considère l'équation $y' - y = \mathrm{e}^{2x}$. En posant $z(x) = y(x)\mathrm{e}^{-x}$, on obtient $z'(x) = \mathrm{e}^{x}$. Quelle est l'unique solution de l'équation telle que $y(0) = 1$ ?`, type: "qcm", options: [r`$y(x) = \mathrm{e}^{2x} - \mathrm{e}^{x}$`, r`$y(x) = \mathrm{e}^{2x}$`, r`$y(x) = \mathrm{e}^{2x} + \mathrm{e}^{x}$, car $y(0) = 1$ impose $C = 1$`, r`$y(x) = 2\mathrm{e}^{2x} - \mathrm{e}^{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Plus petit entier tel que $y(x) \ge 1{,}9$`, prompt: r`Soit $y$ l'unique solution de l'équation $y' + 2y = 4$ telle que $y(0) = 1$. Déterminer la plus petite valeur entière de $x$ telle que $y(x) \ge 1{,}9$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Comportement des solutions de $y' = ay + b$`, prompt: r`Soient $a < 0$ et $b > 0$ deux réels fixés. On considère l'équation différentielle $y' = ay + b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La solution particulière constante est $y_p = -\dfrac{b}{a}$, qui est strictement positive.`, r`Toutes les solutions sont croissantes sur $\mathbb{R}$.`, r`La condition $y(0) = y_0$ donne directement $C = y_0$ dans l'écriture $y(x) = -\dfrac{b}{a} + C\mathrm{e}^{ax}$.`, r`Toute solution non constante tend vers $-\dfrac{b}{a}$ quand $x$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Masse de sel dans une cuve`, prompt: r`Une cuve contient initialement $100$ L d'eau pure. On y introduit à débit constant une solution salée contenant $20$ g de sel par litre, à raison de $5$ L par minute, et on soutire le mélange à la même vitesse. La masse $m(t)$ de sel (en grammes) à l'instant $t$ (en minutes) vérifie $m'(t) = 100 - 0{,}05\,m(t)$ et $m(0) = 0$. Quelle est l'expression de $m(t)$ ?`, type: "qcm", options: [r`$m(t) = 2000\mathrm{e}^{-0{,}05t}$`, r`$m(t) = 100 - 100\mathrm{e}^{-0{,}05t}$`, r`$m(t) = 2000 - 2000\mathrm{e}^{-0{,}05t}$`, r`$m(t) = 2000 - 2000\mathrm{e}^{-20t}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Résoudre $y' + 2y = 2\mathrm{e}^{-2x}$ avec $y(0) = 3$`, prompt: r`Résoudre l'équation différentielle $y' + 2y = 2\mathrm{e}^{-2x}$ avec la condition initiale $y(0) = 3$. On vérifiera que $y_p(x) = 2x\mathrm{e}^{-2x}$ est une solution particulière, puis on donnera l'expression de $y(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x+3)*exp(-2*x)", variable: "x" }, difficulty: 6 },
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
  "tle-equations-differentielles-logistique-s0": [
    { title: r`Calculer le taux de croissance pour 100 individus`, prompt: r`Une population $y$ (en nombre d'individus) suit l'équation logistique $y'=0{,}4\,y\left(1-\frac{y}{500}\right)$. Calculer $y'$ lorsque $y=100$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Reconnaître l'équation logistique de Verhulst`, prompt: r`Parmi les équations différentielles suivantes, laquelle est l'équation logistique, avec $a>0$ et $K>0$ ?`, type: "qcm", options: [r`$y'=ay$ avec $a>0$, le modèle malthusien à croissance sans borne`, r`$y'=ay+b$ avec $a$ et $b$ réels`, r`$y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$`, r`$y'=a\,y\left(\frac{y}{K}-1\right)$ avec $a>0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Signe de $y'$ lorsque $y$ dépasse $K$`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$, quel est le signe de $y'$ lorsque $y>K$ ? Répondre par un seul mot : « positif », « négatif » ou « nul ».`, type: "short", answer: { type: "short", accepted: ["négatif"] }, difficulty: 1 },
    { title: r`Développer le second membre d'une équation logistique`, prompt: r`Développer et réduire l'expression $0{,}3\,y\left(1-\frac{y}{400}\right)$ en fonction de $y$.`, type: "expression", answer: { type: "expression", expected: "0.3*y-0.00075*y^2", variable: "y" }, difficulty: 1 },
    { title: r`Taux de croissance d'une population au-delà de la capacité d'accueil`, prompt: r`Une population $y$ suit l'équation logistique $y'=0{,}25\,y\left(1-\frac{y}{800}\right)$. Calculer $y'$ lorsque $y=1200$.`, type: "numeric", answer: { type: "numeric", value: -150 }, difficulty: 2 },
    { title: r`Comportement d'une population petite devant $K$`, prompt: r`On considère l'équation logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Lorsque $y$ est très petit devant $K$, quelle affirmation décrit le mieux le comportement de la population ?`, type: "qcm", options: [r`La croissance est proche du modèle exponentiel $y'=ay$, car $1-\frac{y}{K}\approx 1$.`, r`La croissance est nulle, car la population a atteint la capacité d'accueil.`, r`La population décroît, car le terme quadratique l'emporte sur le terme linéaire.`, r`La croissance est linéaire : la population augmente du même nombre d'individus à chaque instant, car $y'=a\,y+b$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Modèle malthusien et modèle logistique : vrai ou faux`, prompt: r`À propos du modèle malthusien $y'=ay$ ($a>0$) et du modèle logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ ($a>0$, $K>0$), quelles affirmations sont vraies ?`, type: "multi", options: [r`Le modèle malthusien prévoit une croissance sans borne.`, r`L'équation logistique est linéaire, comme $y'=ay+b$.`, r`Dans le modèle logistique, le taux de croissance diminue lorsque $y$ augmente.`, r`Le modèle logistique s'écrit aussi $y'=ay-\frac{a}{K}y^2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Taux de croissance par individu d'une population`, prompt: r`Une population $y>0$ vérifie $y'=0{,}5\,y\left(1-\frac{y}{200}\right)$. Exprimer le quotient $\frac{y'}{y}$ en fonction de $y$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.5-0.0025*y", variable: "y" }, difficulty: 2 },
    { title: r`Deux populations différentes pour un même taux de croissance`, prompt: r`Une population suit l'équation logistique $y'=0{,}6\,y\left(1-\frac{y}{300}\right)$. Calculer $y'$ pour $y=50$ puis pour $y=250$, et vérifier que l'on obtient la même valeur. Quelle est cette valeur commune ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Population pour laquelle la croissance est la plus rapide`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$, pour quelle population $y$ (exprimée en fonction de $K$) le taux de croissance $y'$ est-il maximal ?`, type: "short", answer: { type: "short", accepted: ["K/2"] }, difficulty: 3 },
    { title: r`Retrouver une population de même taux de croissance`, prompt: r`On considère l'équation logistique $y'=0{,}4\,y\left(1-\frac{y}{600}\right)$. Pour $y=150$, on obtient $y'=45$. Pour quelle autre valeur de $y$ obtient-on le même taux $y'=45$ ?`, type: "qcm", options: [r`$y=300$`, r`$y=450$`, r`$y=500$`, r`$y=600$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mettre le taux de croissance sous forme canonique`, prompt: r`Pour l'équation logistique $y'=0{,}5\,y\left(1-\frac{y}{400}\right)$, exprimer $y'$ en fonction de $y$ sous la forme $A-B(y-200)^2$, où $A$ et $B$ sont des constantes à déterminer.`, type: "expression", answer: { type: "expression", expected: "50-0.00125*(y-200)^2", variable: "y" }, difficulty: 3 },
    { title: r`Propriétés du modèle logistique : vrai ou faux`, prompt: r`On considère l'équation logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0\,;\,K]$, le taux de croissance $y'$ est maximal lorsque $y=\frac{K}{2}$.`, r`Si $y>K$, alors $y'<0$ : la population diminue.`, r`L'équation logistique est linéaire, car $a$ et $K$ sont des constantes.`, r`Pour $0<y<K$, le facteur $1-\frac{y}{K}$ est strictement positif, donc $y'>0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Retrouver le taux intrinsèque à partir du maximum`, prompt: r`Une population suit l'équation logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Le taux de croissance $y'$ atteint son maximum, égal à $45$ individus par an, lorsque $y=300$. Calculer le taux de croissance intrinsèque $a$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Identifier le maximum du taux de croissance`, prompt: r`On considère l'équation logistique $y'=0{,}2\,y\left(1-\frac{y}{1000}\right)$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Le taux de croissance est maximal pour $y=1000$, où il vaut $50$.`, r`Le taux de croissance est maximal pour $y=500$, où il vaut $50$.`, r`Le taux de croissance est maximal pour $y=500$, où il vaut $200$.`, r`Le taux de croissance est maximal pour $y=200$, où il vaut $32$, car $0{,}2\times200\times(1-0{,}2)=32$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taux de croissance pour une population égale au quart de $K$`, prompt: r`Une population vérifie l'équation logistique $y'=0{,}4\,y\left(1-\frac{y}{K}\right)$ avec $K>0$. Exprimer $y'$ en fonction de $K$ lorsque $y=\frac{K}{4}$.`, type: "expression", answer: { type: "expression", expected: "0.075*k", variable: "k" }, difficulty: 4 },
    { title: r`Évolution d'une population entre 0 et K`, prompt: r`Une population $y>0$ suit l'équation logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$, $K>0$, et $0<y(0)<K$. Sachant que $y'$ s'annule uniquement pour $y=0$ et $y=K$, laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La population diminue tant que $0<y<K$.`, r`La population dépasse $K$ puis redescend vers $K$.`, r`La population croît de plus en plus vite et atteint $K$ en un temps fini, car le taux $y'$ augmente avec la population $y$.`, r`La population croît tant que $0<y<K$, et sa croissance est la plus rapide lorsque $y=\frac{K}{2}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Comportement qualitatif d'une solution logistique`, prompt: r`Soit $y$ une solution positive de l'équation $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $y(0)=K$, alors la population reste constante égale à $K$.`, r`Si $y(0)>K$, alors $y'<0$ tant que $y>K$.`, r`Si $0<y(0)<K$, alors la vitesse de croissance est maximale lorsque $y=\frac{K}{2}$.`, r`La fonction $y\mapsto y'$ est croissante sur $[0\,;\,K]$, car $a>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Capacité d'accueil et taux maximal`, prompt: r`Une population $y$ (en milliers d'individus) suit l'équation logistique $y'=0{,}2\,y\left(1-\frac{y}{K}\right)$. On observe que $y'=16$ lorsque $y=100$. Quelle est la valeur maximale du taux de croissance $y'$ ?`, type: "qcm", options: [r`$16$`, r`$20$`, r`$25$`, r`$100$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Déterminer la capacité d'accueil à partir de deux relevés`, prompt: r`Une population $y$ suit l'équation logistique $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Des relevés donnent $y'=18$ lorsque $y=60$ et $y'=24$ lorsque $y=120$. Déterminer la capacité d'accueil $K$.`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 6 },
  ],
  "tle-equations-differentielles-logistique-s1": [
    { title: r`Équilibres d'un modèle logistique`, prompt: r`On considère l'équation différentielle $y'=0{,}8\,y\left(1-\dfrac{y}{500}\right)$. Quelles sont les valeurs des solutions constantes (équilibres) de cette équation ?`, type: "qcm", options: [r`$y=0$ uniquement`, r`$y=500$ uniquement`, r`$y=0$ ou $y=500$`, r`$y=250$ ou $y=500$, car $250$ est le milieu de l'intervalle`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Pente initiale sous la capacité d'accueil`, prompt: r`Dans le modèle logistique $y'=0{,}4\,y\left(1-\dfrac{y}{200}\right)$, une solution vérifie $y(0)=50$. Calculer $y'(0)$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Stabilité de la capacité d'accueil`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a>0$ et $K>0$, l'équilibre $y=K$ est-il stable ou instable ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["stable"] }, difficulty: 1 },
    { title: r`Taux de croissance développé`, prompt: r`Pour $a=0{,}5$ et $K=200$, on pose $g(y)=a\,y\left(1-\dfrac{y}{K}\right)$. Exprimer $g(y)$ en fonction de $y$ sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.5*y-0.0025*y^2", variable: "y" }, difficulty: 1 },
    { title: r`Comportement entre $0$ et $K$`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a>0$ et $K>0$, une solution $y$ vérifie $0<y(0)<K$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$y$ est strictement croissante et se rapproche de $K$ en restant dans $]0\,;\,K[$`, r`$y$ est strictement décroissante et se rapproche de $0$ en restant positive.`, r`$y$ est constante et égale à $K$ pour tout $t\ge0$, car $K$ est un équilibre stable.`, r`$y$ est strictement croissante, dépasse $K$, puis redescend vers $K$ quand $t$ devient grand.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Pente initiale au-dessus de la capacité d'accueil`, prompt: r`Dans le modèle logistique $y'=0{,}25\,y\left(1-\dfrac{y}{800}\right)$, une solution vérifie $y(0)=1200$. Calculer $y'(0)$.`, type: "numeric", answer: { type: "numeric", value: -150 }, difficulty: 2 },
    { title: r`Taux maximal en fonction de la capacité d'accueil`, prompt: r`On considère le modèle logistique $y'=0{,}6\,y\left(1-\dfrac{y}{k}\right)$, où $k>0$ est la capacité d'accueil. Le taux de croissance $g(y)=0{,}6\,y\left(1-\dfrac{y}{k}\right)$ est maximal en $y=\dfrac{k}{2}$. Exprimer la valeur maximale de ce taux de croissance en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "0.15*k", variable: "k" }, difficulty: 2 },
    { title: r`Stabilité et sens de variation`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a>0$ et $K>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équilibre $y=K$ est stable (attractif).`, r`L'équilibre $y=0$ est instable (répulsif).`, r`Si $0<y(0)<K$, alors $y(t)$ finit par dépasser $K$ quand $t$ augmente.`, r`Si $y(0)>K$, alors la solution est strictement décroissante et reste au-dessus de $K$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Diagnostic de quatre solutions`, prompt: r`On considère l'équation différentielle $y'=0{,}5\,y\left(1-\dfrac{y}{200}\right)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Si $y(0)=-100$, alors la solution est croissante et se rapproche de $0$.`, r`Si $y(0)=100$, alors $y'(0)=50$.`, r`Si $y(0)=100$, alors la solution est décroissante et se rapproche de $0$.`, r`Si $y(0)=300$, alors la solution est strictement décroissante et se rapproche de $200$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Pente initiale pour une population négative`, prompt: r`Dans le modèle logistique $y'=0{,}5\,y\left(1-\dfrac{y}{200}\right)$, une solution vérifie $y(0)=-40$. Calculer $y'(0)$.`, type: "numeric", answer: { type: "numeric", value: -24 }, difficulty: 3 },
    { title: r`Confinement au-dessus de la capacité d'accueil`, prompt: r`On considère le modèle logistique $y'=0{,}5\,y\left(1-\dfrac{y}{200}\right)$ et une solution $y$ telle que $y(0)=300$. La courbe de $y$ reste-t-elle strictement au-dessus de la droite d'équation $y=200$ pour tout $t\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Taux maximal en fonction du paramètre a`, prompt: r`On considère le modèle logistique $y'=a\,y\left(1-\dfrac{y}{16}\right)$ avec $a>0$. Le taux de croissance $g(y)=a\,y\left(1-\dfrac{y}{16}\right)$ est maximal en $y=8$. Exprimer la valeur maximale de $g$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "4*a", variable: "a" }, difficulty: 3 },
    { title: r`Affirmation vraie pour toute solution`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a>0$ et $K>0$, laquelle des affirmations suivantes est vraie pour toute solution $y$ ?`, type: "qcm", options: [r`Si $y(0)<0$, alors $y$ est croissante et se rapproche de $0$ quand $t$ augmente.`, r`Si $y(0)=K$, alors $y$ est la fonction constante égale à $K$ sur $[0\,;\,+\infty[$.`, r`Si $0<y(0)<K$, alors $y$ est croissante et atteint exactement la valeur $K$ au bout d'un temps fini.`, r`Si $y(0)>K$, alors $y$ est croissante et s'éloigne de $K$ quand $t$ augmente.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taux maximal déduit de deux observations`, prompt: r`Un modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$, avec $a>0$ et $K>0$, admet $y=400$ pour équilibre stable. Pour la solution vérifiant $y(0)=100$, on mesure $y'(0)=15$. Calculer le taux de croissance maximal $\dfrac{aK}{4}$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Trois affirmations sur un modèle concret`, prompt: r`On considère le modèle logistique $y'=0{,}3\,y\left(1-\dfrac{y}{500}\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions constantes sont $t\mapsto0$ et $t\mapsto500$.`, r`Le taux de croissance est maximal lorsque $y=500$.`, r`Si $y(0)=100$, alors $y'(0)=24$.`, r`Si $y(0)=600$, alors $y$ est strictement décroissante et $y(t)>500$ pour tout $t\ge0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Forme canonique du taux de croissance`, prompt: r`Pour $a=0{,}8$ et $K=25$, on pose $g(y)=a\,y\left(1-\dfrac{y}{K}\right)$. Exprimer $g(y)$ sous la forme canonique $M-\alpha(y-\beta)^2$, où $M$, $\alpha$ et $\beta$ sont des constantes réelles.`, type: "expression", answer: { type: "expression", expected: "5-0.032*(y-12.5)^2", variable: "y" }, difficulty: 4 },
    { title: r`Double lecture d'un modèle logistique`, prompt: r`Un modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$, avec $a>0$ et $K>0$, possède un équilibre stable $K=150$ et son taux de croissance maximal vaut $18$. Pour la solution vérifiant $y(0)=50$, que vaut $y'(0)$ ?`, type: "qcm", options: [r`$16$`, r`$4$, en prenant $a=\dfrac{18}{150}$`, r`$24$, en oubliant le facteur $1-\dfrac{y}{K}$`, r`$9$, en prenant la moitié du taux maximal`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Population initiale négative pour une pente imposée`, prompt: r`Dans le modèle logistique $y'=0{,}5\,y\left(1-\dfrac{y}{100}\right)$, on cherche une valeur initiale $y_0<0$ telle que $y'(0)=-12$. Déterminer $y_0$.`, type: "numeric", answer: { type: "numeric", value: -20 }, difficulty: 5 },
    { title: r`Synthèse sur un modèle logistique`, prompt: r`On considère l'équation différentielle $y'=0{,}6\,y\left(1-\dfrac{y}{80}\right)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le taux de croissance maximal vaut $48$.`, r`Le taux de croissance est maximal lorsque $y=80$.`, r`Pour $y(0)=20$, la pente initiale vaut $12$.`, r`Pour $y(0)=100$, la solution est strictement décroissante, reste au-dessus de $80$ et $y'(0)=-15$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse par affirmations chiffrées`, prompt: r`On considère le modèle logistique $y'=0{,}5\,y\left(1-\dfrac{y}{120}\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le taux de croissance maximal est égal à $60$.`, r`Les solutions constantes sont $t\mapsto0$ et $t\mapsto120$.`, r`Pour $y(0)=30$, la pente initiale vaut $11{,}25$.`, r`Pour $y(0)=180$, la solution est strictement décroissante et reste strictement au-dessus de $120$ pour tout $t\ge0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-logistique-s2": [
    { title: r`Reconnaître les paramètres a et K d'une équation logistique`, prompt: r`On considère l'équation différentielle $y' = 0{,}4\,y\left(1 - \dfrac{y}{250}\right)$. Dans l'écriture $y' = a\,y\left(1 - \dfrac{y}{K}\right)$, quelles sont les valeurs de $a$ et de $K$ ?`, type: "qcm", options: [r`$a = 0{,}4$ et $K = \dfrac{1}{250}$`, r`$a = 0{,}4$ et $K = 250$`, r`$a = 250$ et $K = 0{,}4$`, r`$a = \dfrac{0{,}4}{250}$ et $K = 250$, car le terme en $y^2$ vaut $-\dfrac{a}{K}y^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer la constante A d'une solution logistique`, prompt: r`On considère l'équation logistique $y' = 0{,}5\,y\left(1 - \dfrac{y}{200}\right)$ avec la condition initiale $y(0) = 50$. On écrit sa solution sous la forme $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$. Calculer $A$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équation vérifiée par z = 1/y`, prompt: r`Soit $y$ une solution strictement positive de l'équation différentielle $y' = 2\,y\left(1 - \dfrac{y}{50}\right)$. On pose $z = \dfrac{1}{y}$. Exprimer $z'$ en fonction de $z$ uniquement.`, type: "expression", answer: { type: "expression", expected: "-2*z+1/25", variable: "z" }, difficulty: 1 },
    { title: r`Ensemble de définition de la solution logistique`, prompt: r`Soit $y$ la solution de l'équation logistique $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ vérifiant $y(0) = y_0$, avec $a > 0$, $K > 0$ et $0 < y_0 < K$. Sur quel ensemble la fonction $y$ est-elle définie ?`, type: "short", answer: { type: "short", accepted: ["R"] }, difficulty: 1 },
    { title: r`Solution générale de l'équation linéaire en z`, prompt: r`Soient $a > 0$ et $K > 0$. L'équation différentielle $z' = -a\,z + \dfrac{a}{K}$ a pour solutions générales, pour $C \in \mathbb{R}$ :`, type: "qcm", options: [r`$z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$`, r`$z(t) = \dfrac{1}{K} + C\mathrm{e}^{at}$`, r`$z(t) = -\dfrac{1}{K} + C\mathrm{e}^{-at}$`, r`$z(t) = C\mathrm{e}^{-at} - \dfrac{a}{K}$, où $C$ est une constante réelle`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer y(2) pour une solution logistique`, prompt: r`On considère la solution logistique $y(t) = \dfrac{100}{1 + 4\mathrm{e}^{-t\ln 2}}$, où $t$ est exprimé en heures. Calculer $y(2)$.`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Sens de variation de la solution logistique`, prompt: r`Soit $y$ la solution de l'équation logistique $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ avec $a > 0$, $K > 0$ et $y(0) = y_0 \in \,]0\,;\,K[$. La fonction $y$ est strictement ... sur $\mathbb{R}$. Compléter par un adjectif.`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 2 },
    { title: r`Propriétés de la solution et de z = 1/y`, prompt: r`Soit $y$ la solution de l'équation logistique $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ avec $a > 0$, $K > 0$ et $y(0) = y_0 \in \,]0\,;\,K[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$y$ est définie sur $\mathbb{R}$.`, r`$y$ est strictement croissante sur $\mathbb{R}$.`, r`En posant $z = \dfrac{1}{y}$, on obtient $z' = -az - \dfrac{a}{K}$.`, r`En posant $z = \dfrac{1}{y}$, on a $z(0) = \dfrac{1}{y_0}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Valeur initiale d'une solution logistique donnée`, prompt: r`On considère la fonction $y(t) = \dfrac{300}{1 + 4\mathrm{e}^{-0{,}5t}}$, solution d'une équation logistique. Quelle est la valeur de $y(0)$ ?`, type: "qcm", options: [r`$300$, car la valeur initiale est la capacité $K$`, r`$75$`, r`$150$`, r`$60$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dériver une solution logistique explicite`, prompt: r`Soit $y$ la fonction définie sur $\mathbb{R}$ par $y(t) = \dfrac{200}{1 + 3\mathrm{e}^{-0{,}2t}}$. Exprimer $y'(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "120*exp(-0.2*t)/(1+3*exp(-0.2*t))^2", variable: "t" }, difficulty: 3 },
    { title: r`Instant où la population atteint la moitié de K`, prompt: r`Une population est modélisée par la solution logistique $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ avec $K = 90$, $y(0) = 10$ et $a = \ln 2$ ($t$ en heures). Au bout de combien d'heures la population atteint-elle la moitié de $K$, soit $45$ individus ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Écrire la solution logistique d'un modèle`, prompt: r`On considère l'équation logistique $y' = 0{,}1\,y\left(1 - \dfrac{y}{80}\right)$ avec la condition initiale $y(0) = 20$. Donner l'expression de la solution $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "80/(1+3*exp(-0.1*t))", variable: "t" }, difficulty: 3 },
    { title: r`Constante C dans la solution de l'équation en z`, prompt: r`Soit $y$ la solution de l'équation logistique $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ avec $a > 0$, $K > 0$ et $y(0) = y_0 \in \,]0\,;\,K[$. On pose $z = \dfrac{1}{y}$ ; on sait que $z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$. Quelle est l'expression de $C$ ?`, type: "qcm", options: [r`$C = \dfrac{y_0 - K}{K y_0}$`, r`$C = \dfrac{K - y_0}{y_0}$`, r`$C = \dfrac{K - y_0}{K y_0}$`, r`$C = \dfrac{1}{y_0} + \dfrac{1}{K}$, car $z(0) = \dfrac{1}{y_0}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vérification directe de la solution logistique`, prompt: r`Soit $K > 0$, $a > 0$, $y_0 \in \,]0\,;\,K[$, et $A = \dfrac{K - y_0}{y_0}$. On pose $u(t) = 1 + A\mathrm{e}^{-at}$ et $y(t) = \dfrac{K}{u(t)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$u'(t) = -aA\mathrm{e}^{-at}$`, r`$y'(t) = \dfrac{aKA\mathrm{e}^{-at}}{u(t)}$`, r`$a\,y(t)\left(1 - \dfrac{y(t)}{K}\right) = \dfrac{aKA\mathrm{e}^{-at}}{u(t)^2}$`, r`$y(0) = \dfrac{K}{1 - A}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Pente à l'origine d'une solution logistique`, prompt: r`Soit $y$ la fonction définie sur $\mathbb{R}$ par $y(t) = \dfrac{500}{1 + 4\mathrm{e}^{-0{,}2t}}$. Calculer $y'(0)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Expression de z(t) pour une solution logistique`, prompt: r`On considère la solution logistique $y$ telle que $y(0) = 10$, associée à $K = 50$ et $a = 0{,}5$. On pose $z(t) = \dfrac{1}{y(t)}$. Exprimer $z(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "1/50+2/25*exp(-0.5*t)", variable: "t" }, difficulty: 4 },
    { title: r`Retrouver y0 à partir de la pente initiale`, prompt: r`Soit $y$ la solution de l'équation logistique $y' = 0{,}1\,y\left(1 - \dfrac{y}{200}\right)$ telle que $y(0) = y_0 \in \,]0\,;\,200[$ et $y'(0) = 5$. Déterminer $y_0$.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 5 },
    { title: r`Autre écriture de la solution logistique`, prompt: r`Soit $y$ la solution de l'équation logistique vérifiant $y(0) = y_0$, avec $a > 0$, $K > 0$ et $0 < y_0 < K$. Laquelle des expressions suivantes est égale à $y(t)$ pour tout réel $t$ ?`, type: "qcm", options: [r`$\dfrac{K y_0}{y_0 + (K - y_0)\mathrm{e}^{-at}}$`, r`$\dfrac{K y_0}{y_0 - (K - y_0)\mathrm{e}^{-at}}$`, r`$\dfrac{K y_0}{K + (K - y_0)\mathrm{e}^{-at}}$`, r`$\dfrac{K y_0}{y_0 + (K - y_0)\mathrm{e}^{at}}$, car multiplier par $y_0$ ne change pas le signe de l'exposant`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Modèle logistique d'une population de poissons`, prompt: r`La population de poissons d'un lac est modélisée par $y(t) = \dfrac{1200}{1 + 5\mathrm{e}^{-0{,}6t}}$, où $t$ est le temps en années et $y(t)$ le nombre d'individus. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La population initiale est $y(0) = 200$.`, r`La population tend vers $1200$ quand $t$ tend vers $+\infty$.`, r`La fonction $y$ est strictement décroissante sur $[0\,;\,+\infty[$.`, r`La population atteint $600$ individus au bout de $t = \dfrac{\ln 5}{0{,}6}$ années.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Déterminer a à partir de la valeur en t = 1`, prompt: r`Une fonction $y$ est la solution de l'équation logistique $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ avec $a > 0$ et $K > 0$. Sa courbe passe par le point $(0\,;\,40)$, admet pour asymptote horizontale la droite d'équation $y = 200$ en $+\infty$, et vérifie $y(1) = 100$. Quelle est la valeur exacte de $a$ ?`, type: "qcm", options: [r`$a = \ln 2$`, r`$a = \ln 8$, car $y(1) = 100$ conduit à $\mathrm{e}^{-a} = \dfrac{1}{8}$`, r`$a = \dfrac{\ln 2}{4}$`, r`$a = \ln 4$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-logistique-s3": [
    { title: r`Constante A d'un modèle logistique`, prompt: r`On modélise une population par la fonction logistique $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$, avec $K=800$, $a=0{,}4$ et $y(0)=y_0=200$. Quelle est la valeur de la constante $A=\dfrac{K-y_0}{y_0}$ ?`, type: "qcm", options: [r`$A=4$`, r`$A=\dfrac{1}{4}$`, r`$A=3$`, r`$A=\dfrac{1}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée du point d'inflexion`, prompt: r`Soit $y$ une fonction logistique de capacité d'accueil $K=900$, avec $0<y_0<K$. Quelle est l'ordonnée de son point d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 450 }, difficulty: 1 },
    { title: r`Sens de variation de la fonction logistique`, prompt: r`Soit $y$ une fonction logistique solution de $y'=a\,y\left(1-\dfrac{y}{K}\right)$, avec $a>0$ et $0<y_0<K$. Compléter : la fonction $y$ est strictement ... sur $\mathbb{R}$.`, type: "short", answer: { type: "short", accepted: ["croissante", "strictement croissante"] }, difficulty: 1 },
    { title: r`Solution explicite d'un modèle logistique`, prompt: r`Une population évolue selon le modèle logistique $y'=0{,}5\,y\left(1-\dfrac{y}{800}\right)$, avec $y(0)=200$. Exprimer $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "800/(1+3*exp(-0.5*t))", variable: "t" }, difficulty: 1 },
    { title: r`Propriétés générales de la courbe logistique`, prompt: r`Soit $y$ une fonction logistique solution de $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a>0$ et $0<y_0<K$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$A=\dfrac{K-y_0}{y_0}$ est strictement positif.`, r`La courbe de $y$ est convexe sur $\mathbb{R}$ tout entier.`, r`$\lim_{t\to-\infty}y(t)=0$ et $\lim_{t\to+\infty}y(t)=K$.`, r`$y$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion`, prompt: r`Soit $y$ la fonction logistique définie par $y(t)=\dfrac{900}{1+2\mathrm{e}^{-0{,}4t}}$. Donner l'abscisse $t_i$ de son point d'inflexion, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 1.73, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Pente maximale d'une courbe logistique`, prompt: r`Dans le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$, on donne $K=800$ et $a=0{,}4$. Quelle est la pente maximale de la courbe ?`, type: "qcm", options: [r`$320$ individus par an, soit $aK$`, r`$160$ individus par an, soit $\dfrac{aK}{2}$`, r`$40$ individus par an, soit $\dfrac{aK}{8}$`, r`$80$ individus par an`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Effectif à un instant donné`, prompt: r`Une population est modélisée par $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$ avec $K=1000$, $a=0{,}2$ et $y(0)=250$. Calculer $y(10)$, arrondi à l'unité.`, type: "numeric", answer: { type: "numeric", value: 711, tolerance: 0.5 }, difficulty: 2 },
    { title: r`Intervalle de concavité`, prompt: r`Soit $y$ une fonction logistique de point d'inflexion d'abscisse $t_i$. Sur quel intervalle la courbe est-elle concave ?`, type: "qcm", options: [r`$]-\infty\,;\,t_i]$, car la croissance y est accélérée`, r`$[t_i\,;\,+\infty[$`, r`$\mathbb{R}$ tout entier`, r`$[0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Symétrie et point d'inflexion`, prompt: r`Soit $y$ une fonction logistique (avec $0<y_0<K$) et $I\left(t_i\,;\,\dfrac{K}{2}\right)$ son point d'inflexion. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La tangente en $I$ a pour pente $\dfrac{aK}{2}$.`, r`La courbe est symétrique par rapport au point $I$.`, r`Pour tout réel $s$, $y(t_i+s)+y(t_i-s)=K$.`, r`En $t_i$, la dérivée $y'$ atteint son maximum $\dfrac{aK}{4}$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Changement de variable z = 1/y`, prompt: r`Quel changement de variable $z=\ldots$ permet de ramener l'équation logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ à une équation linéaire ?`, type: "short", answer: { type: "short", accepted: ["z=1/y", "1/y"] }, difficulty: 3 },
    { title: r`Solution de l'équation linéaire associée`, prompt: r`On pose $z=\dfrac{1}{y}$. Pour le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $K=400$, $a=0{,}2$ et $y(0)=100$, exprimer $z(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "0.0025+0.0075*exp(-0.2*t)", variable: "t" }, difficulty: 3 },
    { title: r`Instant de croissance la plus rapide`, prompt: r`On considère la fonction $y(t)=\dfrac{1200}{1+5\mathrm{e}^{-0{,}3t}}$. À quel instant la croissance de la population est-elle la plus rapide ?`, type: "qcm", options: [r`$t=\dfrac{10}{3}\ln 5$`, r`$t=\dfrac{3}{10}\ln 5$, en multipliant par $a$ au lieu de diviser`, r`$t=\dfrac{10}{3}\ln\dfrac{1}{5}$`, r`$t=\ln 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cas y0 supérieur à la capacité d'accueil`, prompt: r`Soit $y$ une fonction logistique solution de $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $y_0>K>0$ et $a>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$A=\dfrac{K-y_0}{y_0}$ appartient à $]-1\,;\,0[$.`, r`$\lim_{t\to+\infty}y(t)=0$.`, r`Pour tout $t\ge 0$, $y(t)\ge K$.`, r`Pour tout $t\ge 0$, la fonction $y$ est strictement croissante.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Instant d'atteinte d'un seuil`, prompt: r`Une population suit le modèle logistique $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$ avec $K=1000$, $a=0{,}5$ et $y(0)=200$. Au bout de combien de temps la population atteint-elle $800$ individus ? Donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 5.55, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Solution explicite quand y0 dépasse K`, prompt: r`Une population suit le modèle logistique $y'=0{,}2\,y\left(1-\dfrac{y}{600}\right)$ avec $y(0)=900$. Exprimer $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "600/(1-exp(-0.2*t)/3)", variable: "t" }, difficulty: 4 },
    { title: r`Retrouver y0 à partir de la pente maximale`, prompt: r`Une population suit un modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$ avec $a=0{,}5$ et $0<y_0<K$. Le point d'inflexion est atteint à l'instant $t_i=2\ln 3$ et la pente maximale vaut $125$ individus par an. Déterminer $y_0$.`, type: "numeric", answer: { type: "numeric", value: 250 }, difficulty: 5 },
    { title: r`Divergence quand y0 est négatif`, prompt: r`On considère $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$ avec $K=200$, $a=0{,}5$ et $y(0)=y_0=-50$. Pour quelle valeur de $t$ le dénominateur $1+A\mathrm{e}^{-at}$ s'annule-t-il ?`, type: "qcm", options: [r`$t=-2\ln 5$`, r`$t=\ln 5$, car on oublie le facteur $\dfrac{1}{a}$`, r`$t=2\ln 5$`, r`$t=2\ln 4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Modèle logistique reconstitué à partir de données`, prompt: r`Une population vérifie le modèle logistique $y'=a\,y\left(1-\dfrac{y}{K}\right)$. Sa capacité d'accueil est $K=1200$, la pente maximale vaut $150$ individus par an et elle est atteinte à l'instant $t_i=2\ln 3$. Exprimer $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "1200/(1+3*exp(-0.5*t))", variable: "t" }, difficulty: 6 },
    { title: r`Synthèse sur un modèle logistique complet`, prompt: r`On considère la fonction logistique $y(t)=\dfrac{900}{1+2\mathrm{e}^{-0{,}3t}}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La pente maximale vaut $270$ individus par an.`, r`Le point d'inflexion est atteint à l'instant $t_i=\dfrac{3}{10}\ln 2$.`, r`La pente maximale est atteinte lorsque $y=450$, et elle vaut $67{,}5$ individus par an.`, r`La courbe est convexe sur $[t_i\,;\,+\infty[$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-formulaire-s0": [
    { title: r`Solutions de l'équation $y' = 5$`, prompt: r`On considère l'équation différentielle $y' = 5$, où $y$ désigne une fonction dérivable sur $\mathbb{R}$. Quelle est la forme générale de ses solutions ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{5x}$, avec $C\in\mathbb{R}$`, r`$y(x) = 5x^2 + C$, avec $C\in\mathbb{R}$`, r`$y(x) = 5x + C$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{-5x}$, avec $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur en $\ln 2$ d'une solution de $y' = 2y$`, prompt: r`On considère l'équation différentielle $y' = 2y$ et l'unique solution $f$ telle que $f(0) = 3$. Quelle est la valeur exacte de $f(\ln 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Sens de variation des solutions de $y' = -3y$`, prompt: r`On considère l'équation différentielle $y' = -3y$. Les solutions strictement positives de cette équation sont-elles croissantes ou décroissantes sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["décroissante", "décroissantes"] }, difficulty: 1 },
    { title: r`Solution de $y' = 2y$ vérifiant $f(1) = 3$`, prompt: r`On considère l'équation différentielle $y' = 2y$. Donner l'expression de l'unique solution $f$ de cette équation telle que $f(1) = 3$.`, type: "expression", answer: { type: "expression", expected: "3*exp(2*(x-1))", variable: "x" }, difficulty: 1 },
    { title: r`Forme générale des solutions de $y' = 2y - 6$`, prompt: r`On considère l'équation différentielle $y' = 2y - 6$. Quelle est la forme générale de ses solutions sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{2x} - 3$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{-2x} + 3$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{2x} + 3$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{2x} - 6$, avec $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur en $\ln 2$ pour $y' + 3y = 6$ avec $f(0) = -1$`, prompt: r`On considère l'équation différentielle $y' + 3y = 6$ et l'unique solution $f$ telle que $f(0) = -1$. Calculer $f(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 1.625 }, difficulty: 2 },
    { title: r`Solution de $y' = -4y + 8$ vérifiant $f(0) = 5$`, prompt: r`On considère l'équation différentielle $y' = -4y + 8$. Donner l'expression de l'unique solution $f$ vérifiant $f(0) = 5$.`, type: "expression", answer: { type: "expression", expected: "3*exp(-4*x)+2", variable: "x" }, difficulty: 2 },
    { title: r`Propriétés qualitatives des solutions de $y' = ay$`, prompt: r`Soit $a$ un réel non nul. À propos des solutions de l'équation différentielle $y' = ay$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a > 0$, toute solution strictement positive est strictement croissante sur $\mathbb{R}$.`, r`Si $a < 0$, toute solution strictement positive est strictement décroissante sur $\mathbb{R}$.`, r`La fonction constante égale à $1$ est solution de l'équation pour tout réel $a$.`, r`Pour tout réel $C$, la fonction $x\mapsto C\mathrm{e}^{ax}$ est solution de l'équation.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Valeur en $\ln 2$ pour $y' + 5y = 20$ avec $f(0) = -2$`, prompt: r`On considère l'équation différentielle $y' + 5y = 20$ et l'unique solution $f$ telle que $f(0) = -2$. Calculer $f(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 3.8125 }, difficulty: 3 },
    { title: r`Retrouver $a$ et $b$ à partir de $f(x) = 3 - 2\mathrm{e}^{4x}$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = 3 - 2\mathrm{e}^{4x}$ est solution d'une équation différentielle de la forme $y' = ay + b$, où $a$ et $b$ sont des réels. Quel couple $(a\,;\,b)$ convient ?`, type: "qcm", options: [r`$(4\,;\,-12)$`, r`$(4\,;\,12)$`, r`$(-8\,;\,24)$`, r`$(-2\,;\,6)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés des solutions de $y' = ay + b$`, prompt: r`Soient $a\neq 0$ et $b$ deux réels. À propos de l'équation différentielle $y' = ay + b$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction constante $x\mapsto -\frac{b}{a}$ est une solution particulière de l'équation.`, r`Les solutions générales sont de la forme $y(x) = C\mathrm{e}^{ax} + b$, avec $C\in\mathbb{R}$.`, r`Pour toute solution $y$, la fonction $x\mapsto y(x) + \frac{b}{a}$ est solution de l'équation $z' = az$.`, r`Si $y(x_0) = y_0$, alors $y(x) = -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x-x_0)}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Solution de $y' = -y + 4$ vérifiant $f(2) = 3$`, prompt: r`On considère l'équation différentielle $y' = -y + 4$. Donner l'expression de l'unique solution $f$ telle que $f(2) = 3$.`, type: "expression", answer: { type: "expression", expected: "4-exp(2-x)", variable: "x" }, difficulty: 3 },
    { title: r`Solution de $y' = -2y + 6$ vérifiant $f(1) = 2$`, prompt: r`On considère l'équation différentielle $y' = -2y + 6$. Quelle est la solution $f$ de cette équation vérifiant $f(1) = 2$ ?`, type: "qcm", options: [r`$f(x) = 3 - \mathrm{e}^{-2(x+1)}$`, r`$f(x) = 3 + \mathrm{e}^{-2(x-1)}$`, r`$f(x) = 3 - \mathrm{e}^{-2x}$`, r`$f(x) = 3 - \mathrm{e}^{-2(x-1)}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Déterminer le paramètre $b$ dans $y' = -2y + b$`, prompt: r`Soit $b$ un réel. On considère l'équation différentielle $(E) : y' = -2y + b$. L'unique solution $f$ de $(E)$ telle que $f(0) = 3$ vérifie $f(\ln 2) = \frac{9}{4}$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Solution de $2y' - 4y = 8$ vérifiant $f(1) = 5$`, prompt: r`On considère l'équation différentielle $2y' - 4y = 8$. Donner l'expression de l'unique solution $f$ telle que $f(1) = 5$.`, type: "expression", answer: { type: "expression", expected: "-2+7*exp(2*(x-1))", variable: "x" }, difficulty: 4 },
    { title: r`Vraies ou fausses affirmations sur $y' = ay$ et $y' = ay + b$`, prompt: r`À propos des équations différentielles $y' = ay$ et $y' = ay + b$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $y' + py = q$ avec $p\neq 0$ admet pour solution constante $x\mapsto -\frac{q}{p}$.`, r`L'équation $y' = b$ (cas $a = 0$) a pour solutions les fonctions $x\mapsto bx + C$, où $C\in\mathbb{R}$.`, r`Si $a\neq 0$, la solution de $y' = ay + b$ telle que $y(x_0) = y_0$ est $x\mapsto -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x-x_0)}$.`, r`Pour $a < 0$, les solutions strictement positives de $y' = ay$ sont strictement décroissantes sur $\mathbb{R}$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Instant où une solution de $y' = -2y + 8$ vaut $3$`, prompt: r`On considère l'équation différentielle $y' = -2y + 8$ et l'unique solution $f$ telle que $f(0) = 1$. Pour quelle valeur de $x$ a-t-on $f(x) = 3$ ?`, type: "qcm", options: [r`$x = \frac{\ln 3}{2}$`, r`$x = -\frac{\ln 3}{2}$`, r`$x = \ln 3$`, r`$x = \frac{\ln 3}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Nature d'une solution de $y' = -4y + 12$ vérifiant $f(1) = 3$`, prompt: r`Soit $f$ l'unique solution de l'équation différentielle $y' = -4y + 12$ telle que $f(1) = 3$. La fonction $f$ est-elle constante, strictement croissante ou strictement décroissante sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["constante"] }, difficulty: 5 },
    { title: r`Refroidissement d'un corps et équation $T' = -0{,}5(T - 20)$`, prompt: r`Un corps chaud est placé dans une pièce maintenue à $20\,^\circ\mathrm{C}$. Sa température $T(t)$, en degrés Celsius, à l'instant $t$ en minutes, vérifie $T'(t) = -0{,}5\,(T(t) - 20)$ et $T(0) = 80$. Au bout de combien de minutes sa température atteint-elle $35\,^\circ\mathrm{C}$ ?`, type: "qcm", options: [r`$t = 2\ln 2$`, r`$t = 4\ln 2$`, r`$t = \ln 2$`, r`$t = 8\ln 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Résoudre $f(x) = \frac{5}{2}$ pour $y' = -3y + 6$`, prompt: r`On considère l'équation différentielle $(E) : y' = -3y + 6$. On note $f$ l'unique solution de $(E)$ telle que $f(0) = 5$. Résoudre l'équation $f(x) = \frac{5}{2}$ et donner la valeur de la solution $x$, arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.597, tolerance: 0.0005 }, difficulty: 6 },
  ],
  "tle-equations-differentielles-formulaire-s1": [
    { title: r`Solutions de l'équation homogène $y' = 3y$`, prompt: r`Résoudre sur $\mathbb{R}$ l'équation différentielle $y' = 3y$. Quelle est la forme générale des solutions ?`, type: "qcm", options: [r`$y(x) = C\mathrm{e}^{-3x}$, avec $C\in\mathbb{R}$`, r`$y(x) = 3C\mathrm{e}^{x}$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{3x}$, avec $C\in\mathbb{R}$`, r`$y(x) = C\mathrm{e}^{3x} + 3x$, avec $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient d'une solution exponentielle particulière`, prompt: r`Déterminer le réel $A$ tel que la fonction $y(x) = A\mathrm{e}^{4x}$ soit solution de l'équation différentielle $y' = 2y + 5\mathrm{e}^{4x}$.`, type: "numeric", answer: { type: "numeric", value: 2.5, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Solution particulière affine de $y' = 2y + 4x - 1$`, prompt: r`L'équation différentielle $y' = 2y + 4x - 1$ admet une solution particulière affine $y_p(x) = ax + b$. Déterminer l'expression de $y_p(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-2*x-1/2", variable: "x" }, difficulty: 1 },
    { title: r`Solution particulière constante de $y' = 4y + 12$`, prompt: r`L'équation différentielle $y' = 4y + 12$ admet une unique solution particulière constante. Quelle est sa valeur ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 1 },
    { title: r`Solution générale à partir d'une solution particulière`, prompt: r`On considère l'équation différentielle $y' = 2y + 4x$. On admet que la fonction $y_p(x) = -2x - 1$ en est une solution particulière. Quelle est la forme générale des solutions de cette équation ?`, type: "qcm", options: [r`$y(x) = -2x - 1 + C\mathrm{e}^{-2x}$, avec $C\in\mathbb{R}$`, r`$y(x) = 2x + 1 + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$`, r`$y(x) = -2x + 1 + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$`, r`$y(x) = -2x - 1 + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Constante $C$ et condition initiale`, prompt: r`On considère l'équation différentielle $y' = 5y + 10$. Ses solutions sont les fonctions $y(x) = -2 + C\mathrm{e}^{5x}$, où $C$ est un réel. Déterminer la valeur de $C$ telle que $y(0) = 3$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Propriétés de superposition`, prompt: r`Soit $a$ un réel et $f$, $f_1$, $f_2$ des fonctions définies sur $\mathbb{R}$. Quelles propositions sont vraies ?`, type: "multi", options: [r`Si $y_1$ est solution de $y' = ay + f_1$ et $y_2$ est solution de $y' = ay + f_2$, alors $y_1 + y_2$ est solution de $y' = ay + f_1 + f_2$.`, r`La somme de deux solutions de $y' = ay + f$ est encore solution de $y' = ay + f$.`, r`Si $y_p$ est solution de $y' = ay + f$ et $\lambda\in\mathbb{R}$, alors $\lambda y_p$ est solution de $y' = ay + \lambda f$.`, r`Si $y_p$ est solution de $y' = ay + f$, alors $2y_p$ est solution de $y' = ay + 2f$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Solution particulière avec second membre en $\mathrm{e}^{3x}$`, prompt: r`Déterminer une solution particulière de l'équation différentielle $y' = 3y + 2\mathrm{e}^{3x}$ de la forme $y_p(x) = Ax\mathrm{e}^{3x}$, où $A$ est un réel, et donner l'expression de $y_p(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x*exp(3*x)", variable: "x" }, difficulty: 2 },
    { title: r`Condition initiale en $x_0 = 1$`, prompt: r`L'équation différentielle $y' = 3y + 6x - 3$ admet la solution particulière $y_p(x) = -2x + \frac{1}{3}$. Quelle est la solution de cette équation vérifiant $y(1) = 4$ ?`, type: "qcm", options: [r`$y(x) = -2x + \frac{1}{3} + \frac{17}{3}\mathrm{e}^{3(x-1)}$`, r`$y(x) = -2x + \frac{1}{3} + \frac{17}{3}\mathrm{e}^{3x}$`, r`$y(x) = -2x + \frac{1}{3} + 4\mathrm{e}^{3(x-1)}$`, r`$y(x) = 2x - \frac{1}{3} + \frac{17}{3}\mathrm{e}^{3(x-1)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Superposition de trois seconds membres`, prompt: r`On considère l'équation différentielle $y' = 2y + (4x - 1) + 6\mathrm{e}^{5x}$. On admet qu'elle possède une solution particulière de la forme $y_p(x) = ax + b + c\mathrm{e}^{5x}$. Déterminer la valeur de $y_p(0)$.`, type: "numeric", answer: { type: "numeric", value: 1.5, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Condition initiale avec second membre en $\mathrm{e}^{3x}$`, prompt: r`L'équation différentielle $y' = 2y + \mathrm{e}^{3x}$ admet pour solution particulière la fonction $y_p(x) = \mathrm{e}^{3x}$. Quelle est la solution de cette équation vérifiant $y(0) = 2$ ?`, type: "qcm", options: [r`$y(x) = \mathrm{e}^{3x} + 2\mathrm{e}^{2x}$, en prenant $C = y(0)$`, r`$y(x) = \mathrm{e}^{3x} + \mathrm{e}^{2x}$`, r`$y(x) = \mathrm{e}^{3x} - \mathrm{e}^{2x}$`, r`$y(x) = 2\mathrm{e}^{3x} + \mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sens de variation d'une solution`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = -2y + 4$ vérifiant $f(0) = 0$. Quel est le sens de variation de $f$ sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["croissante", "strictement croissante"] }, difficulty: 3 },
    { title: r`Évaluation en $\ln 2$ d'une solution`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = 2y + 4x - 1$ vérifiant $f(0) = \frac{1}{2}$. On rappelle que $y_p(x) = -2x - \frac{1}{2}$ est une solution particulière. Quelle est la valeur exacte de $f(\ln 2)$ ?`, type: "qcm", options: [r`$\frac{3}{2} - 2\ln 2$`, r`$\frac{7}{2} + 2\ln 2$`, r`$\frac{7}{2} - 2\ln 2$`, r`$\frac{3}{2} + 2\ln 2$, car $\mathrm{e}^{2\ln 2} = 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeur approchée en $\ln 2$ d'une solution`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = y + 4x - 2$ vérifiant $f(0) = 2$. Calculer $f(\ln 2)$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.23, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Reconnaître des solutions et leur superposition`, prompt: r`On considère les équations différentielles $(E_1): y' = -y + 2$ et $(E_2): y' = -y + \mathrm{e}^{x}$. Quelles propositions sont vraies ?`, type: "multi", options: [r`La fonction $y_1(x) = 2$ est une solution particulière de $(E_1)$.`, r`La fonction $y_2(x) = \frac{1}{2}\mathrm{e}^{x}$ est une solution particulière de $(E_2)$.`, r`La fonction $y_1 + y_2$ est solution de l'équation $y' = -y + 2 + \mathrm{e}^{x}$.`, r`La fonction $2y_2$ est solution de l'équation $y' = -y + 4\mathrm{e}^{x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse : superposition et condition initiale`, prompt: r`On considère l'équation différentielle $(E): y' = -y + 2x + \mathrm{e}^{x}$. On pourra chercher une solution particulière somme d'une fonction affine et d'une fonction de la forme $A\mathrm{e}^{x}$. Déterminer l'expression de la solution $f$ de $(E)$ vérifiant $f(0) = 0$.`, type: "expression", answer: { type: "expression", expected: "2*x-2+1/2*exp(x)+3/2*exp(-x)", variable: "x" }, difficulty: 4 },
    { title: r`Paramètre initial et point imposé`, prompt: r`On considère l'équation différentielle $(E): y' = -y + 2x$, dont $y_p(x) = 2x - 2$ est une solution particulière. Pour chaque réel $k$, on note $f_k$ la solution de $(E)$ telle que $f_k(0) = k$. Pour quelle valeur de $k$ la courbe de $f_k$ passe-t-elle par le point de coordonnées $(1\,;\,2)$ ?`, type: "qcm", options: [r`$k = 2\mathrm{e}$`, r`$k = 2\mathrm{e}^{-1} - 2$`, r`$k = 2 - 2\mathrm{e}$`, r`$k = 2\mathrm{e} - 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse : trois seconds membres et condition initiale`, prompt: r`Soit $f$ la solution de l'équation différentielle $y' = -2y + 4x + 3 + \mathrm{e}^{3x}$ vérifiant $f(0) = 0$. Calculer $f(\ln 2)$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.31, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Famille de solutions et extremum en zéro`, prompt: r`On considère l'équation différentielle $(E): y' = -y + 4x - 2$, dont $y_p(x) = 4x - 6$ est une solution particulière. Pour tout réel $\lambda$, on note $f_\lambda$ la solution de $(E)$ telle que $f_\lambda(0) = \lambda$. Quelles propositions sont vraies ?`, type: "multi", options: [r`Pour $\lambda = 0$, on a $f_0(x) = 4x - 6 + 6\mathrm{e}^{-x}$.`, r`Pour tout réel $\lambda$, on a $f_\lambda'(0) = 4 - \lambda$.`, r`Il existe une unique valeur de $\lambda$ pour laquelle $f_\lambda$ admet un extremum en $0$.`, r`Pour $\lambda = -2$, la fonction $f_\lambda$ est croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Synthèse type bac : deux équations et superposition`, prompt: r`On considère les équations $(E_1): y' = y + \mathrm{e}^{2x}$ et $(E_2): y' = y + 4x - 1$. 1. Déterminer une solution particulière de $(E_1)$ de la forme $y_1(x) = A\mathrm{e}^{2x}$. 2. Déterminer une solution particulière de $(E_2)$ de la forme $y_2(x) = ax + b$. 3. En déduire une solution particulière de $(E): y' = y + \mathrm{e}^{2x} + 4x - 1$. 4. Donner l'expression de la solution $f$ de $(E)$ vérifiant $f(0) = 1$.`, type: "expression", answer: { type: "expression", expected: "exp(2*x)-4*x-3+3*exp(x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-equations-differentielles-formulaire-s2": [
    { title: r`Premier pas d'Euler pour y' = x + y`, prompt: r`On approche la solution de l'équation différentielle $y'=x+y$ vérifiant $y(0)=1$ par la méthode d'Euler avec le pas $h=0{,}2$. Quelle est la valeur de $y_1$ ?`, type: "qcm", options: [r`$1$`, r`$1{,}2$`, r`$1{,}24$, en évaluant $f$ en $x_1=0{,}2$`, r`$1{,}4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux pas d'Euler pour y' = x - y`, prompt: r`On approche la solution de $y'=x-y$ vérifiant $y(0)=2$ par la méthode d'Euler avec le pas $h=0{,}5$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Méthode d'intégration pour y' = f(x)`, prompt: r`Lorsque le second membre de $y'=f(x,y)$ ne dépend pas de $y$, la méthode d'Euler applique à la fonction $f$ une méthode d'intégration numérique classique. Quelle est cette méthode ?`, type: "short", answer: { type: "short", accepted: ["rectangles à gauche", "méthode des rectangles à gauche", "rectangles gauches"] }, difficulty: 1 },
    { title: r`Récurrence d'Euler pour y' = -2y + 5`, prompt: r`On approche les solutions de l'équation $y'=-2y+5$ par la méthode d'Euler avec le pas $h=0{,}25$. Exprimer $y_{k+1}$ en fonction de $y_k$.`, type: "expression", answer: { type: "expression", expected: "0.5*y+1.25", variable: "y" }, difficulty: 1 },
    { title: r`Formules générales de la méthode d'Euler`, prompt: r`Parmi les affirmations suivantes sur la méthode d'Euler, quelles sont les propositions vraies ?`, type: "multi", options: [r`Pour $y'=f(x)$, la récurrence est $y_{k+1}=y_k+h\,f(x_k)$.`, r`Pour $y'=ay+b$, la récurrence est $y_{k+1}=(1+ah)y_k+bh$.`, r`Pour $y'=ay+b$, la récurrence est $y_{k+1}=(1+bh)y_k+ah$.`, r`Pour $y'=ay+b$, on peut aussi écrire $y_{k+1}=y_k+h(ay_k+b)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Deux pas d'Euler avec un second membre non linéaire`, prompt: r`On approche la solution de $y'=x^2+y$ vérifiant $y(0)=1$ par la méthode d'Euler avec le pas $h=0{,}5$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 2.375 }, difficulty: 2 },
    { title: r`Position de la ligne brisée pour y' = 2x`, prompt: r`On approche sur $[0\,;\,1]$ la solution de $y'=2x$ vérifiant $y(0)=0$ par la méthode d'Euler. Comment se situe la ligne brisée obtenue par rapport à la solution exacte $y(x)=x^2$ ?`, type: "qcm", options: [r`Au-dessus, car $x^2$ est convexe sur $[0\,;\,1]$.`, r`Exactement confondue, car $x^2$ est un polynôme du second degré.`, r`En dessous, car $x^2$ est convexe sur $[0\,;\,1]$.`, r`En dessous, car $x^2$ est concave sur $[0\,;\,1]$, donc ses tangentes sont au-dessus de la courbe.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deuxième valeur y_2 en fonction du pas h`, prompt: r`On approche la solution de $y'=4y-3$ vérifiant $y(0)=1$ par la méthode d'Euler avec un pas $h>0$. Exprimer $y_2$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "4*h^2+2*h+1", variable: "h" }, difficulty: 2 },
    { title: r`Comportement des itérés pour y' = -10y`, prompt: r`On approche la solution de $y'=-10y$ vérifiant $y(0)=1$ par la méthode d'Euler avec le pas $h=0{,}25$. Quelle est l'expression de $y_k$ en fonction de $k$ ?`, type: "qcm", options: [r`$(-1{,}5)^k$`, r`$(-2{,}5)^k$`, r`$(-0{,}5)^k$`, r`$1-2{,}5k$, car on ajoute toujours $-2{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Trois pas d'Euler à partir de x = 1`, prompt: r`On approche la solution de $y'=x+y$ vérifiant $y(1)=0$ par la méthode d'Euler avec le pas $h=0{,}25$. Calculer la valeur exacte de $y_3$.`, type: "numeric", answer: { type: "numeric", value: 1.15625 }, difficulty: 3 },
    { title: r`Qualifier un procédé qui diverge`, prompt: r`Avec $y'=-10y$, $y(0)=1$ et $h=0{,}25$, les valeurs $y_k$ changent de signe à chaque étape et leur valeur absolue augmente. Quel adjectif qualifie ce comportement du procédé numérique ?`, type: "short", answer: { type: "short", accepted: ["instable", "procédé instable", "méthode instable", "divergent", "procédé divergent"] }, difficulty: 3 },
    { title: r`Valeur approchée y_N en fonction du pas h`, prompt: r`On approche $y(1)$ pour l'équation $y'=x$ avec $y(0)=0$ par la méthode d'Euler à $N$ pas égaux, de longueur $h=\dfrac{1}{N}$. Exprimer $y_N$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "(1-h)/2", variable: "h" }, difficulty: 3 },
    { title: r`Signe de l'erreur d'Euler pour y' = f(x)`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$ et $y$ la solution de $y'=f(x)$ telle que $y(x_0)=y_0$. On note $y_k$ les valeurs obtenues par la méthode d'Euler. Si $f$ est strictement croissante sur $I$, comment se situe la ligne brisée d'Euler par rapport à la courbe de $y$ ?`, type: "qcm", options: [r`Toujours au-dessus, car $y$ est convexe.`, r`Exactement sur la courbe, car la méthode d'Euler est exacte pour toute équation $y'=f(x)$.`, r`En dessous, car $y$ est concave.`, r`En dessous, car $y$ est convexe, ses tangentes restant sous la courbe.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Erreur d'Euler pour y' = x^2 avec quatre pas`, prompt: r`On approche $y(1)$ pour l'équation $y'=x^2$ avec $y(0)=0$ par la méthode d'Euler à quatre pas égaux, donc $h=0{,}25$. Calculer l'erreur $y(1)-y_4$ et donner sa valeur arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.115, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Suite d'Euler pour y' = ay + b : quatre affirmations`, prompt: r`Pour l'équation $y'=ay+b$ et un pas $h>0$, la méthode d'Euler donne $y_{k+1}=y_k+h(ay_k+b)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La suite $(y_k)$ vérifie $y_{k+1}-y_k=h(ay_k+b)$.`, r`Si $a=-10$ et $h=0{,}25$, alors $y_{k+2}=2{,}25\,y_k$ pour tout $k\ge 0$.`, r`Si $a=-10$, $h=0{,}25$ et $y_0>0$, alors la suite $(y_k)$ est décroissante.`, r`Si $a=2$, $b=0$ et $h=0{,}5$, alors $y_k=2^k y_0$ pour tout $k\ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Forme explicite des itérés pour y' = -y + 3`, prompt: r`On approche la solution de $y'=-y+3$ vérifiant $y(0)=1$ par la méthode d'Euler avec le pas $h=0{,}5$. Exprimer $y_k$ en fonction de $k$ pour tout entier $k\ge 0$.`, type: "expression", answer: { type: "expression", expected: "3-2*(0.5)^k", variable: "k" }, difficulty: 4 },
    { title: r`Limite de N fois l'erreur d'Euler pour y' = x^2`, prompt: r`On note $e_N=y(1)-y_N$ l'erreur commise par la méthode d'Euler avec $N$ pas égaux pour l'équation $y'=x^2$ et $y(0)=0$. Quelle est la valeur de $\lim_{N\to+\infty} N\,e_N$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$1$`, r`$\dfrac{1}{6}$`, r`$+\infty$, car l'erreur ne tend pas vers $0$ quand $N$ augmente`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Pas maximal pour une suite bornée`, prompt: r`On approche la solution de $y'=-5y$ vérifiant $y(0)=1$ par la méthode d'Euler avec un pas $h>0$. Pour quelle valeur maximale de $h$ la suite $(y_k)$ reste-t-elle bornée ?`, type: "numeric", answer: { type: "numeric", value: 0.4, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Suite d'Euler pour y' = -0,5y + 2 : synthèse`, prompt: r`On approche la solution de $y'=-0{,}5y+2$ vérifiant $y(0)=10$ par la méthode d'Euler avec le pas $h=1$, ce qui définit une suite $(y_k)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$y_3=4{,}75$.`, r`La suite $(y_k)$ est croissante.`, r`Pour tout entier $k\ge 0$, $y_k-4=6\times(0{,}5)^k$.`, r`Si l'on remplace le pas par $h=4$ en gardant $y_0=10$, la suite obtenue par la méthode d'Euler reste bornée.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Vraie ou fausse affirmation sur la méthode d'Euler`, prompt: r`Parmi les quatre affirmations suivantes sur la méthode d'Euler, laquelle est vraie ?`, type: "qcm", options: [r`Pour $y'=f(x)$ avec $f$ strictement croissante, la ligne brisée d'Euler est au-dessus de la solution exacte.`, r`Pour $y'=-10y$ et $h=0{,}2$, la suite $(y_k)$ est alternée et non bornée.`, r`Pour $y'=ay+b$ avec $b\ne 0$, la méthode d'Euler donne toujours une suite géométrique.`, r`Pour $y'=f(x)$, lorsque l'on divise le pas par $2$, l'erreur d'Euler est approximativement divisée par $2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-equations-differentielles-formulaire-s3": [
    { title: r`Solution d'une équation de croissance exponentielle`, prompt: r`Quelle est la solution de l'équation différentielle $y'=5y$ qui vérifie $y(0)=3$ ?`, type: "qcm", options: [r`$y(t)=5\mathrm{e}^{3t}$`, r`$y(t)=3\mathrm{e}^{5t}$`, r`$y(t)=3\mathrm{e}^{-5t}$`, r`$y(t)=15\mathrm{e}^{5t}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Temps caractéristique d'une croissance exponentielle`, prompt: r`On considère l'équation différentielle $y'=8y$. Quelle est la valeur exacte du temps caractéristique $\frac{1}{a}$ associé à cette équation ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Demi-vie d'une décroissance exponentielle`, prompt: r`Une grandeur positive $y$ vérifie $y'=-\lambda y$ avec $\lambda=2\ln 2$. Quelle est sa demi-vie $T_{1/2}=\frac{\ln 2}{\lambda}$ ? Donner la valeur exacte.`, type: "short", answer: { type: "short", accepted: ["1/2", "0,5"] }, difficulty: 1 },
    { title: r`Loi de refroidissement de Newton`, prompt: r`Un corps dont la température à l'instant $t$ est $\theta(t)$, en degrés Celsius, est placé dans une pièce à $25$ °C. Il vérifie $\theta'=-0{,}04(\theta-25)$ et $\theta(0)=90$. Exprimer $\theta(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "25+65*exp(-0.04*t)", variable: "t" }, difficulty: 1 },
    { title: r`Instant seuil d'une croissance exponentielle`, prompt: r`Soit $y$ la solution de $y'=2y$ telle que $y(0)=3$. Déterminer le plus petit instant $t$ tel que $y(t)\ge 12$, arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 0.693, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Écart divisé par quatre lors d'un refroidissement`, prompt: r`Un corps évolue selon $\theta'=-k(\theta-\theta_m)$ avec $k=\frac{\ln 2}{5}$ et $\theta_m$ constant. Au bout de combien d'unités de temps l'écart $\theta-\theta_m$ est-il divisé par $4$ ?`, type: "qcm", options: [r`$5$`, r`$2{,}5$`, r`$10$`, r`$20$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équilibres et stabilité du modèle logistique`, prompt: r`On considère le modèle logistique $y'=ay\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les équilibres du modèle sont $y=0$ et $y=K$.`, r`L'équilibre $y=0$ est stable et l'équilibre $y=K$ est instable.`, r`La solution qui vérifie $y(0)=K$ est constante égale à $K$.`, r`Pour $0<y_0<K$, la solution décroît vers $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Temps de doublement en fonction du taux a`, prompt: r`Pour une solution $y$ de l'équation $y'=ay$ avec $a>0$, exprimer le temps de doublement $T_2$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "ln(2)/a", variable: "a" }, difficulty: 2 },
    { title: r`Ensemble des instants où la solution dépasse S`, prompt: r`Soit $y$ la solution de $y'=ay$ vérifiant $y(0)=y_0$, avec $a>0$ et $S>y_0$. Quel est l'ensemble des réels $t$ tels que $y(t)\ge S$ ?`, type: "qcm", options: [r`$]-\infty\,;\,\frac{1}{a}\ln\frac{S}{y_0}]$`, r`$]-\infty\,;\,a\ln\frac{S}{y_0}]$`, r`$[\frac{1}{a}\ln\frac{y_0}{S}\,;\,+\infty[$`, r`$[\frac{1}{a}\ln\frac{S}{y_0}\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Pente maximale d'une solution logistique`, prompt: r`Dans le modèle logistique $y'=0{,}2\,y\left(1-\frac{y}{400}\right)$, quelle est la pente maximale $y'(t)$ atteinte par une solution vérifiant $0<y(0)<400$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Propriétés qualitatives du refroidissement de Newton`, prompt: r`Un corps de température initiale $\theta_0$ évolue dans une pièce de température $\theta_m$ selon $\theta'=-k(\theta-\theta_m)$ avec $k>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $\theta_0>\theta_m$, la fonction $\theta$ est décroissante et tend vers $\theta_m$ en $+\infty$.`, r`La solution est $\theta(t)=\theta_m+(\theta_0-\theta_m)\mathrm{e}^{-kt}$.`, r`L'écart $\theta(t)-\theta_m$ est divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps.`, r`Si $\theta_0<\theta_m$, aucun modèle de ce type n'existe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Refroidissement d'un four avec deux mesures`, prompt: r`Un four porté à $180$ °C est placé dans une pièce à $20$ °C. Sa température $\theta(t)$ vérifie $\theta'=-k(\theta-20)$ avec $k>0$. Au bout de $10$ minutes, sa température n'est plus que de $100$ °C. Exprimer $\theta(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "20+160*exp(-ln(2)*t/10)", variable: "t" }, difficulty: 3 },
    { title: r`Instant du point d'inflexion d'une logistique`, prompt: r`On considère le modèle logistique $y'=0{,}3\,y\left(1-\frac{y}{600}\right)$ avec $y(0)=150$. À quel instant $t$ la courbe de la solution admet-elle son point d'inflexion ?`, type: "qcm", options: [r`$\frac{10}{3}\ln 3$`, r`$\frac{10}{3}\ln\frac{1}{3}$`, r`$3\ln 3$`, r`$10\ln 3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Temps supplémentaire pour atteindre 40 degrés`, prompt: r`Un corps à $100$ °C est placé dans une pièce à $20$ °C. Sa température vérifie $\theta'=-k(\theta-20)$ avec $k>0$. Après $15$ minutes, elle vaut $60$ °C. Combien de minutes supplémentaires faut-il pour qu'elle atteigne $40$ °C ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Vrai ou faux sur la décroissance et la demi-vie`, prompt: r`À propos de l'équation $y'=-\lambda y$ avec $\lambda>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La demi-vie vaut $T_{1/2}=\frac{\ln 2}{\lambda}$.`, r`La demi-vie dépend de la valeur initiale $y_0$.`, r`Au bout de deux demi-vies, la grandeur $y$ a été divisée par $4$.`, r`La fonction $t\mapsto y_0\mathrm{e}^{-\lambda t}$ est strictement croissante.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Solution logistique avec capacité d'accueil 1000`, prompt: r`Une population $y(t)$ suit le modèle logistique $y'=0{,}2\,y\left(1-\frac{y}{1000}\right)$ et vérifie $y(0)=200$. Exprimer $y(t)$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "1000/(1+4*exp(-0.2*t))", variable: "t" }, difficulty: 4 },
    { title: r`Instant où la population logistique atteint 800`, prompt: r`Une population suit le modèle logistique $y'=0{,}02\,y\left(1-\frac{y}{1000}\right)$ avec $y(0)=200$. Au bout de combien de temps la population atteint-elle $800$ individus ?`, type: "qcm", options: [r`$100\ln 2$`, r`$150\ln 2$`, r`$200\ln 2$`, r`$400\ln 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Écart divisé par huit en trente minutes`, prompt: r`Un corps chaud évolue dans une pièce à $20$ °C selon $\theta'=-k(\theta-20)$ avec $k>0$. Son écart à la température de la pièce est divisé par $8$ en $30$ minutes. Quel est le temps de demi-refroidissement $\frac{\ln 2}{k}$, en minutes ?`, type: "short", answer: { type: "short", accepted: ["10", "10 minutes", "dix"] }, difficulty: 5 },
    { title: r`Retrouver le paramètre a d'un modèle logistique`, prompt: r`Une population $y$ suit le modèle logistique $y'=ay\left(1-\frac{y}{400}\right)$ avec $a>0$. On sait que $y(0)=50$ et que $y(10)=100$. Quelle est la valeur de $a$ ?`, type: "qcm", options: [r`$\frac{1}{10}\ln\frac{7}{3}$`, r`$\frac{1}{10}\ln\frac{3}{7}$`, r`$\frac{1}{10}\ln 7$`, r`$\frac{1}{5}\ln\frac{7}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Instant où la logistique atteint la moitié de K`, prompt: r`Une population $y(t)$ suit le modèle logistique $y'=0{,}1\,y\left(1-\frac{y}{500}\right)$ et vérifie $y(0)=100$. Au bout de combien de jours la population atteint-elle la moitié de la capacité d'accueil $K=500$ ? Arrondir au dixième.`, type: "numeric", answer: { type: "numeric", value: 13.9, tolerance: 0.05 }, difficulty: 6 },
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
  "tle-equations-differentielles-euler-s0": [
    r`**Étape 1 — Remplacer la solution par son approximation affine tangente.**
Sur $[x_k\,;\,x_{k+1}]$, avec $x_{k+1}=x_k+h$, on approche $y(x)$ par $y(x_k)+f(x_k,y(x_k))(x-x_k)$.
**Étape 2 — Évaluer en $x_{k+1}$.**
En notant $y_k$ la valeur approchée de $y(x_k)$, on obtient $y_{k+1}=y_k+h\,f(x_k,y_k)$ : c'est la proposition A.
**Étape 3 — Écarter les distracteurs.**
B utilise $x_{k+1}$ et $y_{k+1}$, inconnus avant le calcul ; C fait la moyenne des pentes aux deux bornes ; D échange le rôle de $y_k$ et de la pente. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $y_{k+1}=y_k+h\,f(x_k,y_k)$ ».`,
    r`**Étape 1 — Identifier $f$, $x_0$ et $y_0$.**
Ici $f(x,y)=3x-1$, $x_0=0$ et $y_0=2$. Le pas vaut $h=0{,}5$, donc $x_1=x_0+h=0{,}5$.
**Étape 2 — Appliquer la formule d'Euler.**
$y_1=y_0+h\,f(x_0,y_0)=2+0{,}5\times(3\times0-1)=2+0{,}5\times(-1)=2-0{,}5=1{,}5$.
**Étape 3 — Vérifier la cohérence.**
La pente initiale vaut $-1$ : en avançant de $0{,}5$, la valeur diminue de $0{,}5$, ce qui donne bien $2-0{,}5=1{,}5$.

> **Conclusion.** On obtient $y_1=\boxed{1{,}5}$.`,
    r`**Étape 1 — Se placer sur un intervalle de longueur $h$.**
La méthode d'Euler découpe le domaine en intervalles $[x_k\,;\,x_{k+1}]$ avec $x_{k+1}=x_k+h$. Sur chacun, on utilise la tangente à la courbe représentative de la solution au point d'abscisse $x_k$.
**Étape 2 — Écrire l'approximation.**
L'approximation utilisée est $y(x)\approx y(x_k)+y'(x_k)(x-x_k)$, c'est-à-dire l'approximation affine tangente en $x_k$.
**Étape 3 — Conclure sur les deux mots attendus.**
L'expression demandée est donc « affine tangente » (adjectif puis nom).

> **Conclusion.** L'approximation utilisée est « affine tangente ».`,
    r`**Étape 1 — Identifier la fonction $f$ dans $y'=f(y)$.**
Ici le second membre ne dépend que de $y$ : $f(x,y)=3y+2$. La formule d'Euler explicite donne $y_{k+1}=y_k+h(3y_k+2)$.
**Étape 2 — Développer et réduire.**
Avec $h=0{,}2$ :
$y_{k+1}=y_k+0{,}2\times3y_k+0{,}2\times2=y_k+0{,}6y_k+0{,}4=1{,}6y_k+0{,}4$.
**Étape 3 — Vérifier sur un exemple.**
Pour $y_k=0$, on obtient $y_{k+1}=0{,}4$ ; or $0+0{,}2\times(3\times0+2)=0{,}4$. Pour $y_k=1$, on obtient $2$ ; or $1+0{,}2\times5=2$.

> **Conclusion.** On obtient $y_{k+1}=\boxed{1{,}6y+0{,}4}$, soit [code]1.6*y+0.4[/code].`,
    r`**Étape 1 — Calculer $x_1$, $x_2$ et $y_1$.**
On a $f(x,y)=x+y$, $x_0=0$ et $x_1=0{,}5$. Donc $y_1=1+0{,}5\times(0+1)=1{,}5$.
**Étape 2 — Calculer $y_2$.**
Comme $x_2=1$, on évalue $f$ en $(x_1,y_1)$ : $y_2=y_1+0{,}5\times(x_1+y_1)=1{,}5+0{,}5\times(0{,}5+1{,}5)=1{,}5+1=2{,}5$.
**Étape 3 — Écarter les distracteurs.**
A est $y_1$ (un pas seulement) ; C remplace $y_1$ par $1$ dans $f(x_1,y_1)$ et donne $2{,}25$ ; D évalue $f$ en $x_2=1$ au lieu de $x_1$, ce qui donne $2{,}75$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2{,}5$ ».`,
    r`**Étape 1 — Vérifier A et D.**
Sur $[x_k\,;\,x_{k+1}]$, la solution est remplacée par son approximation affine tangente en $x_k$ : A est vraie. La relation $y_{k+1}=y_k+h\,f(x_k,y_k)$ permet de calculer les valeurs approchées de proche en proche : D est vraie.
**Étape 2 — Vérifier B.**
Si $y'=f(x)$, le second membre ne dépend que de $x$ ; en $x_k$ il vaut $f(x_k)$, donc $y_{k+1}=y_k+h\,f(x_k)$ : B est vraie.
**Étape 3 — Réfuter C.**
Pour $y'=ay+b$, le second membre s'écrit $f(y)=ay+b$ : c'est une équation de la forme $y'=f(y)$, à laquelle la méthode s'applique avec $y_{k+1}=y_k+h(ay_k+b)$. C est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $y_1$.**
Ici $f(x,y)=1-y$, $x_0=0$ et $y_0=0$. Donc $y_1=y_0+h\,f(x_0,y_0)=0+0{,}25\times(1-0)=0{,}25$.
**Étape 2 — Calculer $y_2$ après avoir repéré $x_1$.**
On a $x_1=0+0{,}25=0{,}25$. Comme le second membre ne dépend que de $y$, $y_2=y_1+0{,}25\times(1-y_1)=0{,}25+0{,}25\times(1-0{,}25)=0{,}25+0{,}1875=0{,}4375$.
**Étape 3 — Vérifier.**
En fractions, $0{,}25=\frac14$ et $0{,}1875=\frac{3}{16}$, donc $y_2=\frac4{16}+\frac3{16}=\frac7{16}=0{,}4375$.

> **Conclusion.** On obtient $y_2=\boxed{0{,}4375}$.`,
    r`**Étape 1 — Calculer $y_1$ en $x_0=0$.**
Ici $f(x,y)=x-y$. On obtient $y_1=1+0{,}5\times(0-1)=1-0{,}5=0{,}5$, et $x_1=0+0{,}5=0{,}5$.
**Étape 2 — Calculer $y_2$ en $x_1=0{,}5$.**
$y_2=y_1+0{,}5\times(x_1-y_1)=0{,}5+0{,}5\times(0{,}5-0{,}5)=0{,}5+0=0{,}5$.
**Étape 3 — Vérifier les indices.**
$x_2=1$, mais le calcul de $y_2$ utilise la pente en $x_1=0{,}5$, pas en $x_2$. La pente en $(0{,}5\,;\,0{,}5)$ est nulle, donc la valeur reste $0{,}5$.

> **Conclusion.** On obtient $y_2=\boxed{0{,}5}$.`,
    r`**Étape 1 — Établir la relation de récurrence.**
Pour $y'=2y$, on a $f(x,y)=2y$. Ainsi $y_{k+1}=y_k+0{,}25\times2y_k=1{,}5\,y_k$.
**Étape 2 — Calculer $y_4$.**
À partir de $y_0=1$, on obtient $y_1=1{,}5$, $y_2=2{,}25$, $y_3=3{,}375$ puis $y_4=1{,}5\times3{,}375=5{,}0625$.
**Étape 3 — Comparer à la valeur exacte.**
$5{,}0625<7{,}389\approx\mathrm{e}^2$. La valeur approchée est donc inférieure à la valeur exacte.

> **Conclusion.** La valeur approchée $y_4$ est « inférieure » à la valeur exacte $\mathrm{e}^2$.`,
    r`**Étape 1 — Calculer $y_1$ et repérer $x_1$.**
Avec $f(x,y)=x^2+y$, $x_0=0$ et $y_0=1$ : $y_1=1+0{,}2\times(0^2+1)=1{,}2$, et $x_1=0{,}2$.
**Étape 2 — Calculer $y_2$.**
$y_2=y_1+0{,}2\times(x_1^2+y_1)=1{,}2+0{,}2\times(0{,}2^2+1{,}2)=1{,}2+0{,}2\times1{,}24=1{,}448$. C'est la proposition C.
**Étape 3 — Écarter les distracteurs.**
A vaut $y_1$ ; B utilise $x_2^2=0{,}16$ au lieu de $x_1^2=0{,}04$ et donne $1{,}472$ ; D utilise $y_0=1$ au lieu de $y_1=1{,}2$ et donne $1{,}408$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1{,}448$ ».`,
    r`**Étape 1 — Remplacer $y_k$ par sa valeur.**
On sait que $y'=ay+b$ avec $a=2$ et $b=1$, donc $f(y)=2y+1$. En remplaçant $y_k$ par $3$ : $y_{k+1}=3+h(2\times3+1)$.
**Étape 2 — Simplifier l'expression.**
$2\times3+1=7$, donc $y_{k+1}=3+7h$.
**Étape 3 — Contrôler pour deux valeurs de $h$.**
Pour $h=0{,}1$, la formule donne $3+0{,}7=3{,}7$, ce qui correspond à $3+0{,}1\times7$. Pour $h=0$, on retrouve $y_{k+1}=y_k=3$, ce qui est cohérent.

> **Conclusion.** On obtient $y_{k+1}=\boxed{3+7h}$, soit [code]3+7*h[/code].`,
    r`**Étape 1 — Établir la récurrence.**
Ici $f(x,y)=3y$, donc $y_{k+1}=y_k+0{,}2\times3y_k=(1+0{,}6)y_k=1{,}6\,y_k$. La proposition A est vraie.
**Étape 2 — Calculer $y_2$.**
$y_1=1{,}6\times2=3{,}2$, puis $y_2=1{,}6\times3{,}2=5{,}12$. La proposition B est vraie.
**Étape 3 — Vérifier les abscisses et le nombre de pas.**
$x_k=0+0{,}2k$, donc $y_2$ correspond à $x_2=0{,}4$ : D est vraie. Pour atteindre $x=1$, il faut $k=1/0{,}2=5$ pas et non $4$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Exprimer $y_2$ en fonction de $h$.**
Pour $y'=3y$, $f(x,y)=3y$, donc $y_{k+1}=y_k+3h\,y_k=(1+3h)y_k$. Ainsi $y_2=(1+3h)^2y_0=(1+3h)^2$.
**Étape 2 — Résoudre l'équation en $h$.**
On a $(1+3h)^2=2{,}56$. Comme $h>0$, $1+3h>0$, donc $1+3h=\sqrt{2{,}56}=1{,}6$. D'où $3h=0{,}6$ et $h=0{,}2$.
**Étape 3 — Vérifier.**
Avec $h=0{,}2$, $y_1=1+0{,}2\times3\times1=1{,}6$ puis $y_2=1{,}6+0{,}2\times3\times1{,}6=1{,}6+0{,}96=2{,}56$.

> **Conclusion.** Le pas cherché est $h=\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer la relation de récurrence.**
Pour $y'=2y$, $f(x,y)=2y$, donc $y_{k+1}=y_k+h\times2y_k=(1+2h)y_k$.
**Étape 2 — Exprimer $y_n$ en fonction de $y_0$.**
La suite est géométrique de raison $1+2h$ et de premier terme $y_0=1$ : $y_k=(1+2h)^k$, donc $y_n=(1+2h)^n$. C'est la proposition D.
**Étape 3 — Écarter les distracteurs et contrôler.**
A et C utilisent la raison $1+h$, oubliant le facteur $2$ de $y'=2y$ ; B est décalée d'un indice. Pour $n=1$, $h=1$ et $y_1=1+2=3$, ce que donne bien $(1+2\times1)^1=3$.

> **Conclusion.** La bonne réponse est la proposition D : « $(1+2h)^{n}$ ».`,
    r`**Étape 1 — Établir la récurrence.**
Pour $y'=3y$, $y_{k+1}=y_k+0{,}2\times3y_k=(1+0{,}6)y_k$, soit $y_{k+1}=1{,}6\,y_k$.
**Étape 2 — Reconnaître une suite géométrique.**
La suite $(y_k)$ est géométrique de raison $1{,}6$ et de premier terme $y_0=2$. Donc $y_k=y_0\times1{,}6^k=2\times1{,}6^k$.
**Étape 3 — Vérifier aux premiers rangs.**
Pour $k=0$, on obtient $2$. Pour $k=1$, on obtient $2\times1{,}6=3{,}2$, ce qui est aussi $2+0{,}2\times3\times2=3{,}2$. Pour $k=2$, on obtient $2\times2{,}56=5{,}12$.

> **Conclusion.** On obtient $y_k=\boxed{2\times1{,}6^k}$, soit [code]2*1.6^k[/code].`,
    r`**Étape 1 — Vérifier la récurrence et l'indice.**
Pour $y'=2y$, $y_{k+1}=y_k+0{,}2\times2y_k=1{,}4\,y_k$ : A est vraie. Comme $x_k=0+0{,}2k$, on a $x_5=1$ et $y_5$ approche $y(1)$ : B est vraie.
**Étape 2 — Calculer $y_5$.**
De $y_0=1$ et $y_{k+1}=1{,}4\,y_k$, on tire $y_5=1{,}4^5$. Or $1{,}4^2=1{,}96$, $1{,}4^3=2{,}744$, $1{,}4^4=3{,}8416$ et $y_5=5{,}37824$ : C est vraie.
**Étape 3 — Comparer à la valeur exacte.**
On a $y(1)=\mathrm{e}^2\approx7{,}389$, donc $y_5\approx5{,}378<\mathrm{e}^2$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Établir la récurrence.**
Ici $f(x,y)=y+1$, donc $y_{k+1}=y_k+0{,}5(y_k+1)=1{,}5\,y_k+0{,}5$, avec $y_0=0$.
**Étape 2 — Calculer les itérés successifs.**
$y_1=0{,}5$ ; $y_2=1{,}5\times0{,}5+0{,}5=1{,}25$ ; $y_3=1{,}5\times1{,}25+0{,}5=2{,}375$ ; $y_4=1{,}5\times2{,}375+0{,}5=4{,}0625$ ; $y_5=1{,}5\times4{,}0625+0{,}5=6{,}59375$.
**Étape 3 — Repérer le premier dépassement.**
On a $y_4=4{,}0625\le5$ mais $y_5=6{,}59375>5$. Le plus petit entier convenable est donc $k=5$, proposition C. Les valeurs $3$ et $4$ sont trop petites et $6$ n'est pas le plus petit.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Calculer $y_1$.**
Avec $f(x,y)=x^2+y^2$, $x_0=0$ et $y_0=0{,}5$ : $y_1=0{,}5+0{,}2\times(0^2+0{,}5^2)=0{,}5+0{,}05=0{,}55$.
**Étape 2 — Calculer $y_2$.**
Comme $x_1=0{,}2$, $y_2=0{,}55+0{,}2\times(0{,}2^2+0{,}55^2)=0{,}55+0{,}2\times(0{,}04+0{,}3025)=0{,}55+0{,}0685=0{,}6185$.
**Étape 3 — Calculer $y_3$ et arrondir.**
Comme $x_2=0{,}4$, $y_3=0{,}6185+0{,}2\times(0{,}4^2+0{,}6185^2)$. Or $0{,}6185^2=0{,}38254225$, d'où $y_3=0{,}6185+0{,}2\times0{,}54254225=0{,}72700845$. Au millième, $y_3\approx0{,}727$.

> **Conclusion.** On obtient $y_3\approx\boxed{0{,}727}$ au millième.`,
    r`**Étape 1 — Écrire la récurrence.**
Ici $f(x,y)=2x$ ne dépend que de $x$. Pour $k$ compris entre $0$ et $n-1$, $x_k=kh=\dfrac{k}{n}$, donc $y_{k+1}=y_k+h\times2x_k=y_k+\dfrac{2k}{n^2}$.
**Étape 2 — Sommer les accroissements.**
Comme $y_0=0$, on additionne pour $k$ allant de $0$ à $n-1$ : $y_n=\dfrac{2}{n^2}(0+1+\cdots+(n-1))=\dfrac{2}{n^2}\times\dfrac{n(n-1)}{2}=\dfrac{n-1}{n}=1-\dfrac{1}{n}$.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $n=2$, $h=0{,}5$ : $y_1=0+0{,}5\times0=0$ puis $y_2=0+0{,}5\times(2\times0{,}5)=0{,}5$, et $1-\dfrac12=0{,}5$. A, B et C donnent respectivement $1{,}5$, $0{,}75$ et $0{,}25$ pour $n=2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $1-\dfrac{1}{n}$ ».`,
    r`**Étape 1 — Établir la récurrence affine.**
Pour $y'=2y+3$, $f(x,y)=2y+3$, donc $y_{k+1}=y_k+0{,}1(2y_k+3)=1{,}2\,y_k+0{,}3$.
**Étape 2 — Chercher un point fixe.**
On cherche le réel $L$ tel que $L=1{,}2L+0{,}3$. Alors $-0{,}2L=0{,}3$, d'où $L=-1{,}5$. En posant $z_k=y_k+1{,}5$, on obtient $z_{k+1}=y_{k+1}+1{,}5=1{,}2y_k+1{,}8=1{,}2(y_k+1{,}5)=1{,}2z_k$.
**Étape 3 — Exprimer $y_k$ et vérifier.**
La suite $(z_k)$ est géométrique de raison $1{,}2$ et de premier terme $z_0=1+1{,}5=2{,}5$. Ainsi $z_k=2{,}5\times1{,}2^k$, puis $y_k=2{,}5\times1{,}2^k-1{,}5=\dfrac52\times1{,}2^k-\dfrac32$. Pour $k=1$, on retrouve $2{,}5\times1{,}2-1{,}5=1{,}5$, ce qui correspond à $1+0{,}1\times(2\times1+3)=1{,}5$.

> **Conclusion.** On obtient $y_k=\boxed{\dfrac{5}{2}\times1{,}2^k-\dfrac{3}{2}}$, soit [code](5/2)*1.2^k-3/2[/code].`,
  ],
  "tle-equations-differentielles-euler-s1": [
    r`**Étape 1 — Rappeler la formule du pas.**
Pour approcher $y(b)$ avec $N$ pas égaux, on pose $h = \frac{b - x_0}{N}$ et $x_k = x_0 + kh$ pour $k = 0, 1, \ldots, N$.
**Étape 2 — Calculer.**
Ici $h = \frac{3 - 1}{8} = \frac{2}{8} = \frac{1}{4} = 0{,}25$.
**Étape 3 — Écarter les distracteurs.**
La proposition A donne $\frac{1}{8}$ (on a oublié de soustraire $x_0$) ; la proposition C donne $\frac{1}{2}$ ; la proposition D correspond à $b - x_0 = 2$ sans diviser par $N$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Identifier $x_0$, $y_0$ et $h$.**
On a $x_0 = 0$, $y_0 = y(0) = 1$ et $h = 0{,}5$, donc $x_1 = x_0 + h = 0{,}5$.
**Étape 2 — Appliquer la formule d'itération.**
$$y_1 = y_0 + h\,f(x_0) = 1 + 0{,}5 \times (2 \times 0 + 1) = 1 + 0{,}5 = 1{,}5.$$
**Étape 3 — Vérifier.**
La pente de la solution en $x_0 = 0$ vaut $f(0) = 1$ : en avançant de $0{,}5$ le long de la tangente, on monte de $0{,}5$, donc on passe bien de $1$ à $1{,}5$.

> **Conclusion.** On obtient $y_1 = \boxed{1{,}5}$.`,
    r`**Étape 1 — Relier $N$, $h$ et les bornes.**
La subdivision de $[x_0\,;\,b]$ en $N$ pas égaux a pour pas $h = \frac{b - x_0}{N}$, donc $N = \frac{b - x_0}{h}$.
**Étape 2 — Calculer.**
Ici $N = \frac{2 - 0}{0{,}25} = \frac{2}{0{,}25} = 8$.
**Étape 3 — Vérifier.**
Les points de la subdivision sont $x_k = 0 + 0{,}25\,k$ pour $k = 0, 1, \ldots, 8$, et $x_8 = 0{,}25 \times 8 = 2$ : on couvre bien tout l'intervalle $[0\,;\,2]$.

> **Conclusion.** Il faut choisir « 8 » pas pour couvrir $[0\,;\,2]$ avec $h = 0{,}25$.`,
    r`**Étape 1 — Repérer la fonction $f$.**
L'équation $y' = x + y$ s'écrit $y' = f(x,y)$ avec $f(x,y) = x + y$.
**Étape 2 — Appliquer la formule au rang $0$.**
On a $x_0 = 0$ et $y_0 = y(0) = 1$, donc
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + h \times (0 + 1) = 1 + h.$$
**Étape 3 — Contrôler.**
Pour $h = 0{,}1$, la formule donne $y_1 = 1{,}1$ : c'est cohérent, puisque la pente initiale vaut $f(0\,;\,1) = 0 + 1 = 1$ et qu'on avance de $0{,}1$.

> **Conclusion.** On obtient $y_1 = \boxed{1+h}$, soit [code]1+h[/code].`,
    r`**Étape 1 — Relire la formule d'itération.**
La suite d'Euler est définie par $y_{k+1} = y_k + h\,f(x_k,y_k)$ : le calcul de $y_{k+1}$ utilise la valeur $x_k$, et non la valeur suivante $x_{k+1}$.
**Étape 2 — Traduire en affectations.**
Il faut donc d'abord mettre à jour $y$ avec l'ancien $x$, puis seulement décaler $x$ de $h$ : c'est exactement l'ordre décrit par la proposition A.
**Étape 3 — Écarter les distracteurs.**
Les propositions B et D utilisent $x + h$ dans le calcul de $y$, ce qui donnerait $y_k + h\,f(x_{k+1},y_k)$ et non $y_{k+1}$. La proposition C est fausse : les deux affectations ne sont pas indépendantes puisque le calcul de $y$ fait intervenir $x$.

> **Conclusion.** La bonne réponse est la proposition A : « On calcule d'abord $y \leftarrow y + h\,f(x,y)$ avec l'ancienne valeur de $x$, puis on affecte $x \leftarrow x + h$ ».`,
    r`**Étape 1 — Calculer le pas et les abscisses.**
$h = \frac{1 - 0}{2} = 0{,}5$, donc $x_0 = 0$, $x_1 = 0{,}5$ et $x_2 = 1$.
**Étape 2 — Premier pas.**
$y_0 = y(0) = 0$ et $f(x_0) = 0^2 = 0$, donc $y_1 = y_0 + h\,f(x_0) = 0 + 0{,}5 \times 0 = 0$.
**Étape 3 — Deuxième pas.**
$f(x_1) = 0{,}5^2 = 0{,}25$, donc $y_2 = y_1 + h\,f(x_1) = 0 + 0{,}5 \times 0{,}25 = 0{,}125$.
**Étape 4 — Vérifier.**
La valeur exacte est $y(1) = \frac{1}{3} \approx 0{,}333$ : l'approximation $0{,}125$ est grossière, mais c'est bien celle que donne la méthode d'Euler avec seulement deux pas.

> **Conclusion.** On obtient $y_2 = \boxed{0{,}125}$.`,
    r`**Étape 1 — Préciser la fonction et le pas.**
Ici $y' = f(x,y)$ avec $f(x,y) = y$, $x_0 = 0$, $y_0 = y(0) = 1$ et $h = 0{,}5$.
**Étape 2 — Calculer $y_1$.**
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + 0{,}5 \times 1 = 1{,}5.$$
**Étape 3 — Calculer $y_2$.**
Le deuxième pas utilise $y_1 = 1{,}5$ :
$$y_2 = y_1 + h\,f(x_1,y_1) = 1{,}5 + 0{,}5 \times 1{,}5 = 1{,}5 + 0{,}75 = 2{,}25.$$
**Étape 4 — Écarter les distracteurs.**
La proposition B ($1{,}75$) correspond à $1 + 0{,}5 \times 1{,}5$, erreur d'indice ; la proposition A ($2$) correspond à $1 + 0{,}5 \times 2$, comme si $f$ valait constamment $2$ au lieu de $y$ ; la proposition D ($2{,}5$) ajoute un pas de trop. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}25$ ».`,
    r`**Étape 1 — Calculer $y_1$.**
Avec $f(x,y) = 2y$, $x_0 = 0$ et $y_0 = 1$ :
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + h \times 2 \times 1 = 1 + 2h.$$
**Étape 2 — Calculer $y_2$.**
Le deuxième pas part de $(x_1,y_1) = (h\,;\,1+2h)$ :
$$y_2 = y_1 + h\,f(x_1,y_1) = (1 + 2h) + h \times 2(1 + 2h) = (1 + 2h)(1 + 2h).$$
**Étape 3 — Développer et réduire.**
$$y_2 = (1 + 2h)^2 = 1 + 4h + 4h^2.$$
**Étape 4 — Contrôler.**
Pour $h = 0{,}5$, on trouve $1 + 2 + 1 = 4$ ; or les itérations donnent $y_1 = 2$ puis $y_2 = 2 + 0{,}5 \times 4 = 4$. C'est cohérent.

> **Conclusion.** On obtient $y_2 = \boxed{1+4h+4h^2}$, soit [code]1+4*h+4*h^2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La subdivision de $[x_0\,;\,b]$ en $N$ pas égaux donne $h = \frac{b - x_0}{N}$ et $x_k = x_0 + kh$ pour $k = 0, \ldots, N$ : la proposition A est vraie. La récurrence d'Euler part de $y_0 = y(x_0)$ et $y_{k+1} = y_k + h\,f(x_k,y_k)$ : la proposition B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Le dernier point de la subdivision est $x_N = x_0 + Nh = b$, donc $y_N$ approche $y(x_N) = y(b)$ : la proposition C est vraie. En revanche, $y(x_0) = y_0$ est la valeur de départ exacte, pas une approximation : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer le pas et les abscisses.**
$h = \frac{1 - 0}{4} = 0{,}25$ et $x_k = 0{,}25\,k$, donc $x_0 = 0$, $x_1 = 0{,}25$, $x_2 = 0{,}5$, $x_3 = 0{,}75$ et $x_4 = 1$.
**Étape 2 — Itérer avec $f(x) = 1 + x$.**
$y_0 = 0$ ; $y_1 = 0 + 0{,}25 \times 1 = 0{,}25$ ; $y_2 = 0{,}25 + 0{,}25 \times 1{,}25 = 0{,}5625$ ; $y_3 = 0{,}5625 + 0{,}25 \times 1{,}5 = 0{,}9375$ ; $y_4 = 0{,}9375 + 0{,}25 \times 1{,}75 = 1{,}375$.
**Étape 3 — Contrôler.**
La solution exacte est $y(x) = x + \frac{x^2}{2}$, donc $y(1) = 1{,}5$. La valeur d'Euler $1{,}375$ est une sous-estimation, cohérente avec le fait que $f(x) = 1 + x$ est croissante sur $[0\,;\,1]$.

> **Conclusion.** On obtient $y_4 = \boxed{1{,}375}$.`,
    r`**Étape 1 — Calculer le pas.**
$h = \frac{2 - 0}{4} = 0{,}5$, donc $x_0 = 0$, $x_1 = 0{,}5$, $x_2 = 1$ et $x_3 = 1{,}5$.
**Étape 2 — Itérer.**
$y_1 = 0 + 0{,}5 \times 0 = 0$ ; $y_2 = 0 + 0{,}5 \times 0{,}5 = 0{,}25$ ; $y_3 = 0{,}25 + 0{,}5 \times 1 = 0{,}75$ ; $y_4 = 0{,}75 + 0{,}5 \times 1{,}5 = 1{,}5$.
**Étape 3 — Comparer à la valeur exacte.**
$y(2) = 2$, donc $y_4 = 1{,}5 < 2$ : l'approximation est par défaut. Pour $y' = f(x)$, Euler coïncide avec les rectangles à gauche ; $f$ étant croissante, chaque rectangle est sous la courbe.
**Étape 4 — Écarter les distracteurs.**
La proposition A propose $2{,}5$ ; la proposition B annonce « par excès » à tort ; la proposition C affirme à tort que $y_4 = 2$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « La méthode d'Euler donne $y_4 = 1{,}5$, par défaut, car $f(x) = x$ est croissante ».`,
    r`**Étape 1 — Interpréter la méthode d'Euler.**
Pour $y' = f(x)$, la formule $y_{k+1} = y_k + h\,f(x_k)$ donne $y_N = y(x_0) + h\sum_{k=0}^{N-1} f(x_k)$ : c'est la méthode des rectangles à gauche appliquée à $y(x_0) + \int_{x_0}^{b} f(t)\,\mathrm{d}t$.
**Étape 2 — Comparer avec l'intégrale.**
Si $f$ est décroissante sur $[x_0\,;\,b]$, alors sur chaque intervalle $[x_k\,;\,x_{k+1}]$, on a $f(x_k) \ge f(t)$ pour tout $t \in [x_k\,;\,x_{k+1}]$, donc $h\,f(x_k) \ge \int_{x_k}^{x_{k+1}} f(t)\,\mathrm{d}t$. En sommant, $y_N \ge y(b)$.
**Étape 3 — Conclure sur le sens.**
L'approximation d'Euler est donc supérieure ou égale à la valeur exacte : elle est par excès.

> **Conclusion.** Lorsque $f$ est décroissante, la méthode d'Euler donne une approximation par excès de $y(b)$.`,
    r`**Étape 1 — Préciser $f$, $x_0$ et $y_0$.**
L'équation s'écrit $y' = f(x,y)$ avec $f(x,y) = x - y$. On a $x_0 = 0$, $y_0 = y(0) = 2$ et $h = 0{,}5$.
**Étape 2 — Calculer $y_1$ avec l'ancienne valeur de $x$.**
$$y_1 = y_0 + h\,f(x_0,y_0) = 2 + 0{,}5 \times (0 - 2) = 2 - 1 = 1.$$
On pose alors $x_1 = x_0 + h = 0{,}5$.
**Étape 3 — Calculer $y_2$.**
$$y_2 = y_1 + h\,f(x_1,y_1) = 1 + 0{,}5 \times (0{,}5 - 1) = 1 - 0{,}25 = 0{,}75.$$
**Étape 4 — Vérifier.**
La solution exacte de $y' = x - y$ avec $y(0) = 2$ est $y(x) = x - 1 + 3e^{-x}$. Avec seulement deux pas, l'approximation $y_2 = 0{,}75$ reste éloignée de $y(1) = 3e^{-1} \approx 1{,}10$, ce qui est attendu.

> **Conclusion.** On obtient $y_2 = \boxed{0{,}75}$.`,
    r`**Étape 1 — Identifier $f(x,y)$.**
Ici $y' = f(x,y)$ avec $f(x,y) = xy$. On a $x_0 = 0$ et $y_0 = y(0) = 1$.
**Étape 2 — Calculer $y_1$.**
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + h \times (0 \times 1) = 1.$$
Le terme $h\,f(x_0,y_0)$ s'annule car $x_0 = 0$. On pose $x_1 = x_0 + h = h$.
**Étape 3 — Calculer $y_2$.**
$$y_2 = y_1 + h\,f(x_1,y_1) = 1 + h \times (h \times 1) = 1 + h^2.$$
**Étape 4 — Contrôler.**
Pour $h = 0{,}5$, on trouve $1 + 0{,}25 = 1{,}25$ ; directement, $y_1 = 1$ puis $y_2 = 1 + 0{,}5 \times (0{,}5 \times 1) = 1{,}25$. C'est cohérent.

> **Conclusion.** On obtient $y_2 = \boxed{1+h^2}$, soit [code]1+h^2[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $y' = f(x)$, $y(x) = y(0) + \int_0^x \frac{1}{1+t^2}\,\mathrm{d}t$. Une primitive de $\frac{1}{1+t^2}$ est $\arctan t$, donc $y(x) = \arctan x$ : la proposition A est vraie.
**Étape 2 — Calculer $y_2$ (proposition B).**
$y_1 = 0 + 0{,}5 \times 1 = 0{,}5$, puis $y_2 = 0{,}5 + 0{,}5 \times \frac{1}{1{,}25} = 0{,}5 + 0{,}4 = 0{,}9$ : la proposition B est vraie.
**Étape 3 — Étudier l'erreur (propositions C et D).**
Euler coïncide avec les rectangles à gauche : la proposition D est fausse. Ici $f$ est décroissante sur $[0\,;\,1]$, donc chaque rectangle à gauche dépasse la courbe : $y_2 \ge y(1)$. Or $0{,}9 > \frac{\pi}{4} \approx 0{,}785$ : la proposition C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire $y_N$ comme une somme.**
Pour $y' = f(x)$, la récurrence $y_{k+1} = y_k + h\,f(x_k)$ se somme : $y_N = y(x_0) + h\sum_{k=0}^{N-1} f(x_k)$. Or $y(b) = y(x_0) + \int_{x_0}^{b} f(t)\,\mathrm{d}t$ : Euler coïncide avec les rectangles à gauche.
**Étape 2 — Comparer lorsque $f$ est croissante.**
Sur $[x_k\,;\,x_{k+1}]$, $f$ croissante donne $f(x_k) \le f(t)$, donc $h\,f(x_k) \le \int_{x_k}^{x_{k+1}} f(t)\,\mathrm{d}t$. En sommant : $y_N \le y(b)$.
**Étape 3 — Écarter les distracteurs.**
Les propositions B et C attribuent la méthode aux rectangles à droite (C donne même la bonne conclusion avec une justification fausse). La proposition D est fausse : la valeur exacte n'est en général pas obtenue.

> **Conclusion.** La bonne réponse est la proposition A : « La méthode d'Euler sous-estime $y(b)$, car elle coïncide avec la méthode des rectangles à gauche et $f$ est croissante ».`,
    r`**Étape 1 — Poser les données.**
Ici $f(x,y) = x - y$, $x_0 = 0$ et $y_0 = y(0) = 1$.
**Étape 2 — Calculer $y_1$ et $x_1$.**
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + h \times (0 - 1) = 1 - h, \qquad x_1 = x_0 + h = h.$$
**Étape 3 — Calculer $y_2$.**
On évalue $f(x_1,y_1) = x_1 - y_1 = h - (1 - h) = 2h - 1$, puis
$$y_2 = y_1 + h\,f(x_1,y_1) = (1 - h) + h(2h - 1) = 1 - h + 2h^2 - h = 1 - 2h + 2h^2.$$
**Étape 4 — Contrôler.**
Pour $h = 0{,}5$, la formule donne $1 - 1 + 0{,}5 = 0{,}5$. En itérant directement : $y_1 = 1 + 0{,}5 \times (-1) = 0{,}5$ et $y_2 = 0{,}5 + 0{,}5 \times (0{,}5 - 0{,}5) = 0{,}5$. C'est cohérent.

> **Conclusion.** On obtient $y_2 = \boxed{1-2h+2h^2}$, soit [code]1-2*h+2*h^2[/code].`,
    r`**Étape 1 — Vérifier la formule de $y_N$.**
Avec $h = \frac{1}{N}$, on a $x_k = \frac{k}{N}$ et $y_N = 1 + \sum_{k=0}^{N-1} h \times 2x_k = 1 + 2h^2 \sum_{k=0}^{N-1} k = 1 + \frac{2}{N^2} \times \frac{N(N-1)}{2} = 1 + \frac{N-1}{N} = 2 - \frac{1}{N}$.
**Étape 2 — Identifier la valeur exacte.**
Une primitive de $2x$ est $x^2$, donc $y(x) = 1 + x^2$ et $y(1) = 2$.
**Étape 3 — Résoudre l'inégalité.**
$\lvert y_N - y(1) \rvert = \lvert 2 - \frac{1}{N} - 2 \rvert = \frac{1}{N}$. On veut $\frac{1}{N} \le 0{,}01 = \frac{1}{100}$, ce qui équivaut, pour $N > 0$, à $N \ge 100$. Le plus petit entier convenable est donc $N = 100$.
**Étape 4 — Vérifier.**
Pour $N = 100$, $y_{100} = 2 - 0{,}01 = 1{,}99$, écart $0{,}01 \le 0{,}01$. Pour $N = 99$, l'écart vaut $\frac{1}{99} \approx 0{,}0101 > 0{,}01$.

> **Conclusion.** Le plus petit nombre de pas est $\boxed{100}$.`,
    r`**Étape 1 — Écrire $y_N$ comme une somme.**
Avec $x_k = kh$ et $f(x) = x^2$ : $y_{k+1} = y_k + h\,(kh)^2 = y_k + h^3 k^2$. Comme $y_0 = 0$, $y_N = h^3 \sum_{k=0}^{N-1} k^2$.
**Étape 2 — Utiliser la somme des carrés.**
On sait que $\sum_{k=0}^{N-1} k^2 = \frac{(N-1)N(2N-1)}{6}$. Donc $y_N = \frac{1}{N^3} \times \frac{(N-1)N(2N-1)}{6} = \frac{(N-1)N(2N-1)}{6N^3}$ : proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la somme des carrés de $1$ à $N$, décalée d'un rang ; la proposition C a perdu un facteur $N$ au dénominateur ; la proposition D donnerait pour $N = 1$ la valeur $\frac{1}{3}$ alors que $y_1 = 0 + 1 \times 0^2 = 0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $y_N = \frac{(N-1)N(2N-1)}{6N^3}$ ».`,
    r`**Étape 1 — Identifier la méthode.**
La boucle répète $4$ fois les deux affectations : c'est la méthode d'Euler pour $y' = x - y$, $y(0) = 2$ et $h = 0{,}25$. Après $4$ pas, $x = 1$ : A et D sont vraies.
**Étape 2 — Dérouler les calculs.**
Pas 1 : $y = 2 + 0{,}25(0 - 2) = 1{,}5$. Pas 2 : $y = 1{,}5 + 0{,}25(0{,}25 - 1{,}5) = 1{,}1875$. Aux pas 3 et 4 : $y = 1{,}015625$ puis $y = 1{,}015625 + 0{,}25(0{,}75 - 1{,}015625) = 0{,}94921875 = \frac{243}{256}$ : la proposition B est vraie.
**Étape 3 — Tester l'interversion (proposition C).**
En augmentant $x$ d'abord, le premier pas donnerait $y = 2 + 0{,}25(0{,}25 - 2) = 1{,}5625$ au lieu de $1{,}5$ : la valeur finale change (il faut calculer $y_{k+1}$ avec $x_k$). Donc la proposition C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
  ],
  "tle-equations-differentielles-euler-s2": [
    r`**Étape 1 — Appliquer la règle de la pente.**
Depuis le point $(x_0\,;\,y_0)=(0\,;\,1)$, le premier segment d'Euler a pour pente $f(x_0,y_0)=f(0,1)$.
**Étape 2 — Calculer la pente.**
Comme $f(x,y)=x^2+y$, on obtient $f(0,1)=0^2+1=1$. Le segment tracé sur $[0\,;\,0{,}2]$ a donc pour équation $y=1+1\times(x-0)=x+1$.
**Étape 3 — Écarter les distracteurs et vérifier.**
La proposition A confond la pente avec le pas $h=0{,}2$. La proposition B donne $y_1=1+0{,}2\times1=1{,}2$, l'ordonnée à l'arrivée et non la pente. La proposition D confond la pente avec l'abscisse initiale $x_0=0$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Identifier le point de départ et la fonction.**
Ici $x_0=0$, $y_0=2$, $h=0{,}5$ et $f(x,y)=3x-y$. Le premier pas fournit $x_1=0{,}5$ et $y_1=y_0+h\,f(x_0,y_0)$.
**Étape 2 — Calculer la pente puis $y_1$.**
La pente du premier segment est $f(0,2)=3\times0-2=-2$. Ainsi
$$y_1=2+0{,}5\times(-2)=2-1=1.$$
**Étape 3 — Contrôler le résultat.**
Le segment d'Euler sur $[0\,;\,0{,}5]$ a pour équation $y=2-2x$ ; en $x=0{,}5$, il donne bien $y=2-1=1$, donc $y_1=1$.

> **Conclusion.** La valeur approchée obtenue est $y_1=\boxed{1}$.`,
    r`**Étape 1 — Calculer la pente du segment.**
Le segment part de $(x_0\,;\,y_0)=(0\,;\,2)$ et $f(x,y)=4x-3$. Sa pente est $f(0,2)=4\times0-3=-3$.
**Étape 2 — Écrire l'équation du segment.**
Sur $[x_0\,;\,x_1]=[0\,;\,0{,}5]$, la ligne brisée a pour équation $y=y_0+(x-x_0)f(x_0,y_0)$, soit
$$y=2+(x-0)\times(-3)=2-3x.$$
**Étape 3 — Vérifier.**
On a $y_1=2+0{,}5\times(-3)=0{,}5$. Le point $(0{,}5\,;\,0{,}5)$ appartient bien à la droite d'équation $y=2-3x$, car $2-3\times0{,}5=0{,}5$.

> **Conclusion.** L'équation du segment est $\boxed{2-3x}$, soit [code]2-3*x[/code].`,
    r`**Étape 1 — Déterminer la solution exacte.**
Les primitives de $2x-1$ sont $x^2-x+C$. La condition $y(0)=0$ donne $C=0$, donc $y(x)=x^2-x$ pour tout réel $x$.
**Étape 2 — Calculer la dérivée seconde.**
On a $y'(x)=2x-1$ et $y''(x)=2$. Ainsi $y''(x)>0$ pour tout réel $x$.
**Étape 3 — Conclure sur la convexité.**
Une fonction dont la dérivée seconde est positive sur $\mathbb{R}$ est convexe sur $\mathbb{R}$ : sa courbe est située au-dessus de chacune de ses tangentes.

> **Conclusion.** La courbe de la solution exacte est convexe : la réponse est « convexe ».`,
    r`**Étape 1 — Calculer le premier pas.**
On a $x_0=0$, $y_0=1$ et $f(x,y)=x^2-y$. La pente initiale vaut $f(0,1)=0^2-1=-1$, donc
$$y_1=1+0{,}5\times(-1)=0{,}5.$$
**Étape 2 — Calculer le deuxième pas.**
Ici $x_1=0{,}5$ et $f(x_1,y_1)=0{,}5^2-0{,}5=0{,}25-0{,}5=-0{,}25$. Ainsi
$$y_2=y_1+0{,}5\times f(0{,}5\,;\,0{,}5)=0{,}5+0{,}5\times(-0{,}25)=0{,}5-0{,}125=0{,}375.$$
**Étape 3 — Vérifier la cohérence.**
La pente du premier segment vaut $-1$ et celle du second vaut $-0{,}25$ : la ligne brisée s'aplatit, ce qui est cohérent avec $y_2=0{,}375$.

> **Conclusion.** La valeur approchée obtenue est $y_2=\boxed{0{,}375}$.`,
    r`**Étape 1 — Calculer le point $(x_1\,;\,y_1)$.**
Avec $x_0=0$, $y_0=1$ et $h=0{,}5$, on a $f(0,1)=0+1=1$, donc $y_1=1+0{,}5\times1=1{,}5$ et $x_1=0{,}5$.
**Étape 2 — Déterminer la pente puis l'équation du segment.**
Sur $[0{,}5\,;\,1]$, la pente est $f(x_1,y_1)=f(0{,}5\,;\,1{,}5)=0{,}5+1{,}5=2$. L'équation est donc
$$y=1{,}5+2(x-0{,}5)=1{,}5+2x-1=2x+0{,}5.$$
**Étape 3 — Écarter les distracteurs.**
La proposition B oublie de retrancher $2\times0{,}5$ dans le développement. La proposition C échange la pente et l'ordonnée $y_1$. La proposition D utilise $y_2=1{,}5+0{,}5\times2=2{,}5$ comme ordonnée à l'origine ; or le segment passe par $(0{,}5\,;\,1{,}5)$ et $(1\,;\,2{,}5)$, ce qui donne bien $y=2x+0{,}5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x+0{,}5$ ».`,
    r`**Étape 1 — Exprimer $y_1$ en fonction de $h$.**
On a $x_0=0$, $y_0=1$ et $f(0,1)=0+1=1$, donc $y_1=1+h\times1=1+h$ et $x_1=h$.
**Étape 2 — Exprimer la pente du deuxième segment.**
La pente en $(x_1\,;\,y_1)$ est $f(h,1+h)=2h+(1+h)=1+3h$.
**Étape 3 — Calculer $y_2$ et développer.**
Ainsi $y_2=y_1+h(1+3h)=1+h+h+3h^2=3h^2+2h+1$.
**Étape 4 — Vérifier sur un exemple.**
Pour $h=1$, la formule donne $3+2+1=6$. En effet $y_1=2$ et $y_2=2+1\times(2\times1+2)=6$, ce qui confirme le calcul.

> **Conclusion.** On obtient $y_2=\boxed{3h^2+2h+1}$, soit [code]3*h^2+2*h+1[/code].`,
    r`**Étape 1 — Rappeler le critère.**
Pour $y'=f(x)$, on a $y''=f'(x)$ : si $y''\ge0$, la courbe est convexe et la ligne brisée reste en dessous ; si $y''\le0$, elle est au-dessus.
**Étape 2 — Étudier A et B.**
A : $y'=2x$ donne $y=x^2+1$, donc $y''=2>0$ : A est vraie. B : $y'=-2x$ donne $y=1-x^2$, donc $y''=-2<0$ : la ligne brisée est au-dessus, B est fausse.
**Étape 3 — Étudier C et D.**
C : $y'=\mathrm{e}^x$ donne $y=\mathrm{e}^x-1$, donc $y''=\mathrm{e}^x>0$ : C est vraie. D : $y'=\mathrm{e}^{-x}$ donne $y=1-\mathrm{e}^{-x}$, donc $y''=-\mathrm{e}^{-x}<0$ : la ligne brisée est au-dessus, D est fausse.

> **Conclusion.** La proposition A est vraie (« $y'=2x$ et $y(0)=1$ »), la proposition C est vraie (« $y'=\mathrm{e}^{x}$ et $y(0)=0$ ») ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer le premier pas.**
Ici $x_0=0$, $y_0=1$ et $h=0{,}5$. Comme $f(0,1)=0\times1=0$, on obtient $y_1=1+0{,}5\times0=1$ et $x_1=0{,}5$.
**Étape 2 — Calculer le deuxième pas.**
La pente en $(0{,}5\,;\,1)$ vaut $f(0{,}5\,;\,1)=0{,}5\times1=0{,}5$, donc $y_2=1+0{,}5\times0{,}5=1{,}25$.
**Étape 3 — Calculer le troisième pas.**
La pente en $(1\,;\,1{,}25)$ vaut $f(1\,;\,1{,}25)=1\times1{,}25=1{,}25$, donc
$$y_3=1{,}25+0{,}5\times1{,}25=1{,}25+0{,}625=1{,}875.$$
**Étape 4 — Vérifier.**
Les pentes successives sont $0$, $0{,}5$ et $1{,}25$ : elles augmentent, tout comme les accroissements $0$, $0{,}25$ et $0{,}625$.

> **Conclusion.** La valeur approchée obtenue est $y_3=\boxed{1{,}875}$.`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La solution particulière constante de $y'=-2y+6$ est $y=3$, donc $y(x)=3+C\mathrm{e}^{-2x}$. La condition $y(0)=1$ donne $C=-2$, soit $y(x)=3-2\mathrm{e}^{-2x}$.
**Étape 2 — Étudier la convexité.**
On a $y'(x)=4\mathrm{e}^{-2x}$ et $y''(x)=-8\mathrm{e}^{-2x}<0$ pour tout réel $x$ : la solution exacte est concave.
**Étape 3 — Conclure et écarter les distracteurs.**
Une courbe concave est située sous ses tangentes : chaque segment d'Euler passe au-dessus de la courbe, donc la ligne brisée aussi. Les propositions A et B supposent à tort la solution convexe ; la proposition C donne la bonne convexité mais la mauvaise position. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « La solution exacte est concave et la ligne brisée passe au-dessus de sa courbe, car $y''(x)=-8\mathrm{e}^{-2x}<0$ ».`,
    r`**Étape 1 — Identifier la solution exacte et sa convexité.**
La solution de $y'=2y$ avec $y(0)=1$ est $y(x)=\mathrm{e}^{2x}$. On a $y''(x)=4\mathrm{e}^{2x}>0$ : la solution exacte est convexe sur $\mathbb{R}$.
**Étape 2 — Appliquer la comparaison.**
Ici $f(x,y)=2y$ est croissante en $y$ (coefficient $2>0$) : le résultat de comparaison s'applique et, la solution étant convexe, la ligne brisée reste sous la courbe exacte.
**Étape 3 — Vérifier avec $h=0{,}25$.**
On obtient $y_1=1{,}5$, $y_2=2{,}25$, $y_3=3{,}375$ et $y_4=5{,}0625$, tandis que $y(1)=\mathrm{e}^2\approx7{,}389$. On a bien $y_4<y(1)$.

> **Conclusion.** La ligne brisée d'Euler est située « en dessous » de la courbe exacte.`,
    r`**Étape 1 — Calculer $y_1$ et $y_2$.**
Avec $y(0)=1$ et $h=0{,}25$ : $y_1=1+0{,}25\times(2\times1)=1{,}5$, puis $y_2=1{,}5+0{,}25\times(2\times1{,}5)=1{,}5+0{,}75=2{,}25$. On a $x_2=0{,}5$.
**Étape 2 — Déterminer la pente sur $[x_2\,;\,x_3]$.**
La pente est $f(x_2,y_2)=2y_2=2\times2{,}25=4{,}5$.
**Étape 3 — Écrire l'équation du segment.**
Sur $[0{,}5\,;\,0{,}75]$, le segment a pour équation $y=y_2+(x-x_2)f(x_2,y_2)$, soit
$$y=2{,}25+4{,}5(x-0{,}5)=2{,}25+4{,}5x-2{,}25=4{,}5x.$$
**Étape 4 — Vérifier.**
En $x=0{,}75$, on obtient $4{,}5\times0{,}75=3{,}375$, ce qui est bien $y_3=2{,}25+0{,}25\times4{,}5$.

> **Conclusion.** L'équation du segment est $\boxed{4{,}5x}$, soit [code]4.5*x[/code].`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La solution particulière constante de $y'=3y-1$ est $y=\frac{1}{3}$. Donc $y(x)=C\mathrm{e}^{3x}+\frac{1}{3}$. La condition $y(0)=2$ donne $C=\frac{5}{3}$, d'où $y(x)=\frac{5}{3}\mathrm{e}^{3x}+\frac{1}{3}$.
**Étape 2 — Étudier la convexité.**
On a $y'(x)=5\mathrm{e}^{3x}$ et $y''(x)=15\mathrm{e}^{3x}>0$ : la solution exacte est convexe sur $\mathbb{R}$.
**Étape 3 — Appliquer la comparaison et écarter les distracteurs.**
La fonction $f(x,y)=3y-1$ est croissante en $y$ (coefficient $3>0$) : la comparaison s'applique et, la solution étant convexe, la ligne brisée est en dessous de la courbe. A et D supposent à tort la solution concave ; C confond le sens de la comparaison. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La solution exacte est convexe et la ligne brisée passe en dessous de sa courbe ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La solution particulière constante de $y'=3-y$ est $y=3$. Donc $y(x)=3+C\mathrm{e}^{-x}$. La condition $y(0)=1$ donne $C=-2$, d'où $y(x)=3-2\mathrm{e}^{-x}$.
**Étape 2 — Calculer les quatre pas d'Euler ($h=0{,}25$).**
$y_0=1$ ; $y_1=1+0{,}25\times2=1{,}5$ ; $y_2=1{,}5+0{,}25\times1{,}5=1{,}875$ ; $y_3=1{,}875+0{,}25\times1{,}125=2{,}15625$ ; $y_4=2{,}15625+0{,}25\times0{,}84375=2{,}3671875$.
**Étape 3 — Calculer l'écart.**
$y(1)=3-2\mathrm{e}^{-1}\approx2{,}264241$. Donc $y_4-y(1)\approx2{,}3671875-2{,}264241=0{,}102946$, qui s'arrondit au millième à $0{,}103$.
**Étape 4 — Contrôler le signe.**
La solution est concave ($y''=-2\mathrm{e}^{-x}<0$), donc la ligne brisée est au-dessus : $y_4>y(1)$, ce qui confirme que l'écart $y_4-y(1)$ est positif.

> **Conclusion.** L'écart demandé est $y_4-y(1)\approx\boxed{0{,}103}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $y''\ge0$ rend la courbe convexe ; chaque segment d'Euler est dessous : A est vraie. B : $f$ croissante en $y$ permet la comparaison ; solution concave donne ligne brisée au-dessus : B est vraie.
**Étape 2 — Vérifier C.**
$y=\mathrm{e}^{2x}$ est convexe ($y''=4\mathrm{e}^{2x}>0$) et $f(x,y)=2y$ croît en $y$ : la ligne brisée est en dessous pour tout $h>0$, C est vraie.
**Étape 3 — Vérifier D.**
$y_4=(1+0{,}5)^4=5{,}0625<y(1)=\mathrm{e}^2\approx7{,}389$ : D est fausse.

> **Conclusion.** La proposition A est vraie (« Si $y''\ge 0$ pour $y'=f(x)$, la ligne brisée est sous la courbe. »), la proposition B est vraie (« Si $f$ est croissante en $y$ et la solution concave, la ligne brisée est au-dessus. ») et la proposition C est vraie (« Pour $y'=2y$, $y(0)=1$, la ligne brisée est en dessous de la solution pour tout $h>0$. ») ; la proposition D est fausse.`,
    r`**Étape 1 — Déterminer la solution exacte.**
Les primitives de $3x^2$ sont $x^3+C$. La condition $y(0)=1$ donne $C=1$, donc $y(x)=x^3+1$ et $y(3h)=27h^3+1$.
**Étape 2 — Calculer les trois pas d'Euler.**
$y_0=1$ et $f(0,1)=0$, donc $y_1=1$. Ensuite $x_1=h$ et $f(h,y_1)=f(h,1)=3h^2$, d'où $y_2=1+3h^3$. Puis $x_2=2h$ et $f(2h,y_2)=f(2h,1+3h^3)=3(2h)^2=12h^2$, d'où $y_3=1+3h^3+12h^3=1+15h^3$.
**Étape 3 — Calculer l'écart.**
$y(3h)-y_3=(27h^3+1)-(1+15h^3)=12h^3$.
**Étape 4 — Vérifier.**
Pour $h=1$, $y(3)=28$ et $y_3=16$, l'écart vaut $12$, ce qui correspond à $12\times1^3$. La solution est convexe sur $[0\,;\,3h]$ et l'écart est positif, donc la ligne brisée est bien en dessous.

> **Conclusion.** L'écart vaut $y(3h)-y_3=\boxed{12h^3}$, soit [code]12*h^3[/code].`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : le segment issu de $(x_k\,;\,y_k)$ a pour équation $y=y_k+(x-x_k)f(x_k,y_k)$. B est fausse : la pente $f(x_k,y_k)$ est celle de la tangente passant par le point approché $(x_k\,;\,y_k)$, pas celle de la solution exacte en $x_k$ en général.
**Étape 2 — Vérifier C et D.**
C est vraie : $f$ croissante en $y$ permet la comparaison, donc une solution convexe donne une ligne brisée en dessous. D est fausse : $y=2-2\mathrm{e}^{-x}$ est concave ($y''=-2\mathrm{e}^{-x}<0$), donc la ligne brisée est au-dessus.

> **Conclusion.** La proposition A est vraie (« Sur $[x_k\,;\,x_{k+1}]$, le segment d'Euler a pour équation $y=y_k+(x-x_k)f(x_k,y_k)$. ») et la proposition C est vraie (« Si $f$ est croissante en $y$ et la solution convexe, la ligne brisée reste sous la courbe. ») ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La solution particulière constante de $y'=2y-4$ est $y=2$. Donc $y(x)=2+C\mathrm{e}^{2x}$. La condition $y(0)=1$ donne $C=-1$, d'où $y(x)=2-\mathrm{e}^{2x}$.
**Étape 2 — Étudier la convexité.**
On a $y'(x)=-2\mathrm{e}^{2x}$ et $y''(x)=-4\mathrm{e}^{2x}<0$ pour tout réel $x$. La solution exacte est donc concave.
**Étape 3 — Appliquer la comparaison et écarter les distracteurs.**
La fonction $f(x,y)=2y-4$ est croissante en $y$ (coefficient $2>0$) : la comparaison s'applique et, la solution étant concave, la ligne brisée passe au-dessus de la courbe. B et C supposent à tort la solution convexe ; D donne la mauvaise position. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « La solution est concave et la ligne brisée passe au-dessus de sa courbe ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
La solution particulière constante de $y'=2y-1$ est $y=\frac{1}{2}$, donc $y(x)=\frac{1}{2}+C\mathrm{e}^{2x}$. La condition $y(0)=1$ donne $C=\frac{1}{2}$, d'où $y(x)=\frac{1+\mathrm{e}^{2x}}{2}$ et $y(1)\approx4{,}194528$.
**Étape 2 — Calculer les quatre pas d'Euler ($h=0{,}25$).**
$y_0=1$ ; $f(0,1)=1$ donc $y_1=1{,}25$ ; $f(0{,}25,1{,}25)=1{,}5$ donc $y_2=1{,}625$ ; $f(0{,}5,1{,}625)=2{,}25$ donc $y_3=2{,}1875$ ; $f(0{,}75,2{,}1875)=3{,}375$ donc $y_4=2{,}1875+0{,}84375=3{,}03125$.
**Étape 3 — Calculer l'écart et vérifier le signe.**
$y(1)-y_4\approx4{,}194528-3{,}03125=1{,}163278$, soit $1{,}163$ au millième. De plus $y''(x)=2\mathrm{e}^{2x}>0$ et $f$ est croissante en $y$ : la ligne brisée est en dessous, donc l'écart est positif.

> **Conclusion.** L'écart arrondi au millième est $y(1)-y_4\approx\boxed{1{,}163}$.`,
    r`**Étape 1 — Résoudre l'équation et déterminer la convexité.**
Les primitives de $-2x+3$ sont $-x^2+3x+C$. La condition $y(0)=1$ donne $C=1$, donc $y(x)=-x^2+3x+1$. Comme $y''(x)=-2<0$, la solution est concave : sa courbe est sous ses tangentes et chaque segment d'Euler passe au-dessus. La ligne brisée est donc au-dessus.
**Étape 2 — Calculer les quatre pas d'Euler ($h=0{,}5$).**
$y_0=1$ ; $f(0)=3$ donc $y_1=2{,}5$ ; $f(0{,}5)=2$ donc $y_2=3{,}5$ ; $f(1)=1$ donc $y_3=4$ ; $f(1{,}5)=0$ donc $y_4=4$.
**Étape 3 — Calculer l'écart et écarter les distracteurs.**
$y(2)=-4+6+1=3$, donc $y_4-y(2)=4-3=1$. A et B donnent un mauvais écart ou une mauvaise position ; D se trompe sur le sens de $y''<0$ (la courbe est sous ses tangentes, pas au-dessus). Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « La ligne brisée est au-dessus de la courbe et $y_4-y(2)=1$ ».`,
  ],
  "tle-equations-differentielles-euler-s3": [
    r`**Étape 1 — Relier le nombre de pas à la longueur de l'intervalle.**
Sur $[0\,;\,1]$, le nombre de pas est $N=\frac{1-0}{h}=\frac{1}{h}$. Avec $h'=0{,}05$, on obtient $N'=\frac{1}{0{,}05}=20$.

**Étape 2 — Interpréter.**
Diviser le pas par $2$ double le nombre de pas : $20=2\times10$. La proposition C est donc la bonne.

**Étape 3 — Écarter les distracteurs.**
A divise le nombre de pas par $2$, B le laisse inchangé et D le multiplie par $4$ : seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ pas ».`,
    r`**Étape 1 — Identifier $f$, $x_0$ et $y_0$.**
Ici $y'=f(x,y)$ avec $f(x,y)=x-2y$, et la condition initiale donne $x_0=0$, $y_0=3$.

**Étape 2 — Appliquer la relation de récurrence.**
La méthode d'Euler donne $y_1=y_0+h\,f(x_0,y_0)$. Or $f(0,3)=0-2\times3=-6$, donc
$$y_1=3+0{,}2\times(-6)=3-1{,}2=1{,}8.$$

**Étape 3 — Vérifier l'ordre des opérations.**
On a bien multiplié la pente par $h$ avant d'ajouter $y_0$, et la pente est évaluée en $x_0=0$ et non en $x_1=0{,}2$.

> **Conclusion.** On obtient $y_1=\boxed{1{,}8}$.`,
    r`**Étape 1 — Évaluer la pente au point initial.**
Ici $f(x,y)=2y-x$. En $x_0=0$ et $y_0=5$, on obtient $f(0,5)=2\times5-0=10$.

**Étape 2 — Calculer $y_1$.**
La relation d'Euler est $y_1=y_0+h\,f(x_0,y_0)$, donc
$$y_1=5+0{,}1\times10=5+1=6.$$

**Étape 3 — Contrôler.**
Le pas vaut $0{,}1$ et la pente initiale vaut $10$ : l'accroissement est $1$, ce qui est cohérent avec $y_1-y_0=6-5=1$.

> **Conclusion.** On obtient $y_1=\boxed{6}$, donc la réponse est « 6 ».`,
    r`**Étape 1 — Écrire la formule du nombre de pas.**
Pour aller de $x_0=0$ à $b=x$ avec un pas $h$, le nombre de pas est $N=\frac{b-x_0}{h}=\frac{x}{0{,}1}$.

**Étape 2 — Simplifier l'expression.**
Diviser par $0{,}1$ revient à multiplier par $10$, donc $N=\frac{x}{0{,}1}=10x$.

**Étape 3 — Contrôler sur un exemple.**
Pour $x=2$, on obtient $N=10\times2=20$, ce qui est bien le nombre de pas de longueur $0{,}1$ contenus dans un intervalle de longueur $2$.

> **Conclusion.** Le nombre de pas est $N=\boxed{10x}$, soit [code]10*x[/code].`,
    r`**Étape 1 — Écrire la récurrence d'Euler.**
Avec $f(x,y)=2y$ et $h=0{,}5$, on a $y_{k+1}=y_k+0{,}5\times2y_k=2y_k$. La suite double donc à chaque pas.

**Étape 2 — Effectuer les deux pas.**
Sur $[0\,;\,1]$ avec $h=0{,}5$, il faut $N=\frac{1}{0{,}5}=2$ pas : $y_1=2\times1=2$ puis $y_2=2\times2=4$. Ainsi $y(1)\approx4$, proposition B.

**Étape 3 — Écarter les distracteurs.**
A est la valeur obtenue pour $y'=y$ ; C ne respecte pas la récurrence $y_{k+1}=2y_k$ ; D est la valeur exacte $\mathrm{e}^2$, pas la valeur approchée d'Euler.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Calculer la valeur approchée.**
Avec $h=0{,}25$, le nombre de pas est $N=\frac{1}{0{,}25}=4$. La récurrence est $y_{k+1}=y_k+0{,}25\times2y_k=1{,}5\,y_k$, d'où $y_4=1{,}5^4=5{,}0625$.

**Étape 2 — Calculer l'erreur.**
L'erreur en $x=1$ vaut $\mathrm{e}^2-y_4\approx7{,}3891-5{,}0625=2{,}3266$.

**Étape 3 — Arrondir et contrôler.**
Au millième, $2{,}3266$ s'arrondit à $2{,}327$. L'erreur est positive : la méthode d'Euler sous-estime ici la solution exacte.

> **Conclusion.** L'erreur commise en $x=1$ est $\boxed{2{,}327}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le nombre de pas est $N=\frac{b-x_0}{h}$ : diviser $h$ par $2$ double $N$, donc A est vraie. La méthode d'Euler est d'ordre $1$ : pour des pas assez petits, l'erreur est à peu près proportionnelle à $h$, donc diviser $h$ par $10$ divise l'erreur par $10$ environ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
La méthode d'Euler remplace la courbe par une ligne brisée qui ne coïncide pas avec la solution : C est fausse. Un pas trop grand peut faire diverger la suite, comme pour $y'=-10y$ avec $h=0{,}25$ : D est vraie.

> **Conclusion.** La proposition A (« Diviser le pas par $2$ double le nombre de pas. ») est vraie, la proposition B (« Diviser le pas par $10$ divise l'erreur à peu près par $10$. ») est vraie et la proposition D (« Un pas trop grand peut faire diverger la suite. ») est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la relation d'Euler.**
Ici $f$ est définie par $f(u,y)=2y+1$ ; la pente initiale, en $y_0=x$, vaut $f(0,x)=2x+1$. La relation donne $y_1=y_0+h\,f(0,y_0)$.

**Étape 2 — Substituer et développer.**
On obtient
$$y_1=x+0{,}1(2x+1)=x+0{,}2x+0{,}1=1{,}2x+0{,}1.$$

**Étape 3 — Contrôler sur une valeur.**
Pour $x=3$, la formule donne $y_1=1{,}2\times3+0{,}1=3{,}7$. Directement : $y_1=3+0{,}1\times(2\times3+1)=3+0{,}7=3{,}7$.

> **Conclusion.** On obtient $y_1=\boxed{1{,}2x+0{,}1}$, soit [code]1.2*x+0.1[/code].`,
    r`**Étape 1 — Préparer les points.**
Ici $f(x,y)=2x$ ne dépend pas de $y$. Avec $x_0=0$ et $h=0{,}25$, les points successifs sont $x_1=0{,}25$, $x_2=0{,}5$, $x_3=0{,}75$ et $x_4=1$. La récurrence est $y_{k+1}=y_k+0{,}25\times2x_k=y_k+0{,}5x_k$.

**Étape 2 — Calculer les quatre pas.**
$y_1=1+0{,}5\times0=1$ ; $y_2=1+0{,}5\times0{,}25=1{,}125$ ; $y_3=1{,}125+0{,}5\times0{,}5=1{,}375$ ; $y_4=1{,}375+0{,}5\times0{,}75=1{,}75$.

**Étape 3 — Comparer à la solution exacte.**
La fonction $f(x)=x^2+1$ vérifie $f'(x)=2x$ et $f(0)=1$, donc $y(1)=2$. L'erreur d'Euler est $2-1{,}75=0{,}25$.

> **Conclusion.** La valeur approchée obtenue est $\boxed{1{,}75}$.`,
    r`**Étape 1 — Vérifier A et B.**
La méthode d'Euler utilise la pente au point de départ de chaque pas, donc en $x_k$ : utiliser $x_{k+1}$ évaluerait la pente à l'extrémité droite, sans connaître la valeur de la solution en ce point. A est vraie. Le nombre de pas s'obtient en divisant la longueur de l'intervalle par le pas : $N=\frac{b-x_0}{h}$, donc B est vraie.

**Étape 2 — Vérifier C et D.**
Des arrondis grossiers à chaque étape s'accumulent et faussent le résultat : il faut garder assez de décimales, C est fausse. Un pas grand éloigne la ligne brisée de la courbe exacte, et un pas trop grand peut même faire diverger la suite : D est fausse.

> **Conclusion.** La proposition A (« On évalue la pente en $x_k$, pas en $x_{k+1}$. ») est vraie et la proposition B (« Le nombre de pas vaut $N=\frac{b-x_0}{h}$. ») est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Écrire la récurrence.**
Ici $f(x,y)=-8y$. Avec $h=0{,}3$, on obtient $y_{k+1}=y_k+0{,}3\times(-8y_k)=(1-2{,}4)y_k=-1{,}4\,y_k$.

**Étape 2 — Identifier la suite.**
Comme $y_0=1$, on a $y_k=(-1{,}4)^k$. Le facteur $-1{,}4$ est négatif et de valeur absolue supérieure à $1$.

**Étape 3 — Conclure et écarter les distracteurs.**
La suite change de signe à chaque pas (elle oscille) et $\lvert y_k\rvert=1{,}4^k\to+\infty$ : elle diverge en valeur absolue, proposition B. La solution exacte $\mathrm{e}^{-8x}$ tend vers $0$, mais la suite d'Euler ne la suit plus : A et C sont fausses, D aussi puisque $y_1=-1{,}4$.

> **Conclusion.** La bonne réponse est la proposition B : « Elle oscille et diverge en valeur absolue ».`,
    r`**Étape 1 — Exprimer les premiers pas.**
On a $y_0=1$ et $y_{k+1}=(1+x)y_k$. Ainsi $y_1=1+x$ et $y_2=(1+x)y_1=(1+x)^2$.

**Étape 2 — Calculer $y_3$.**
Un pas de plus donne $y_3=(1+x)y_2=(1+x)^3$.

**Étape 3 — Développer.**
Avec la formule du binôme (ou en développant deux fois),
$$(1+x)^3=1+3x+3x^2+x^3.$$
Pour $x=0{,}1$, on retrouve $1{,}1^3=1{,}331$, cohérent avec $1+0{,}3+0{,}03+0{,}001$.

> **Conclusion.** On obtient $y_3=\boxed{1+3x+3x^2+x^3}$, soit [code]1+3*x+3*x^2+x^3[/code].`,
    r`**Étape 1 — Calculer la valeur approchée pour $h=0{,}25$.**
La récurrence est $y_{k+1}=1{,}5\,y_k$ et $N=\frac{1}{0{,}25}=4$, donc $y(1)=1{,}5^4=5{,}0625$. L'erreur vaut $e_1\approx7{,}38906-5{,}0625=2{,}32656$.

**Étape 2 — Calculer la valeur approchée pour $h=0{,}1$.**
Ici $y_{k+1}=1{,}2\,y_k$ et $N=10$, donc $y(1)=1{,}2^{10}\approx6{,}19174$. L'erreur vaut $e_2\approx7{,}38906-6{,}19174=1{,}19732$.

**Étape 3 — Former le rapport et interpréter.**
$\frac{e_1}{e_2}\approx\frac{2{,}32656}{1{,}19732}\approx1{,}9431$, soit $1{,}94$ au centième. Diviser le pas par $2{,}5$ n'a pas divisé l'erreur par $2{,}5$ : pour ces pas encore assez grands, l'erreur n'est pas proportionnelle à $h$.

> **Conclusion.** Le rapport des erreurs est $\boxed{1{,}94}$.`,
    r`**Étape 1 — Suivre l'algorithme erroné.**
On part de $x=0$ et $y=1$. La première instruction donne $x\leftarrow0+0{,}1=0{,}1$. La seconde utilise ce nouveau $x$ : $y\leftarrow1+0{,}1\times(2\times0{,}1+1)=1+0{,}1\times1{,}2=1{,}12$.

**Étape 2 — Comparer avec l'algorithme correct.**
Dans le bon ordre, on calcule $y$ avec $x=0$ : $y_1=1+0{,}1\times(0+1)=1{,}1$, puis on met $x$ à jour. C'est la valeur $1{,}1$, qui correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La valeur obtenue par l'élève est $1{,}12$, proposition D. B ($1{,}2$) et C ($1{,}02$) ne correspondent à aucun calcul cohérent de l'algorithme.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}12$ ».`,
    r`**Étape 1 — Exprimer la récurrence.**
Avec $f(x,y)=-10y$, on obtient $y_{k+1}=y_k+h\times(-10y_k)=(1-10h)y_k$. Donc $y_k=(1-10h)^k$ puisque $y_0=1$.

**Étape 2 — Étudier les quatre valeurs.**
Pour $h=0{,}05$, le facteur vaut $0{,}5$ et $y_k\to0$. Pour $h=0{,}1$, il vaut $0$ : $y_k=0$ pour $k\ge1$. Pour $h=0{,}15$, il vaut $-0{,}5$ : la suite oscille et tend vers $0$. Pour $h=0{,}2$, il vaut $-1$ : $y_k=(-1)^k$, donc $\lvert y_k\rvert=1$ pour tout $k$.

**Étape 3 — Comparer.**
Seule la valeur $h=0{,}2$ donne une suite qui ne tend pas vers $0$, mais elle reste bornée : $\lvert y_k\rvert=1$. Aucune des valeurs proposées ne fait diverger la suite, et $h=0{,}2$ est la plus grande d'entre elles.

> **Conclusion.** La plus grande valeur du pas est $\boxed{0{,}2}$, donc la réponse est « 0,2 ».`,
    r`**Étape 1 — Calculer $y_1$.**
En $x_0=0$ et $y_0=1$, la pente vaut $f(0,1)=0+1=1$. Donc $y_1=1+0{,}1\times1=1{,}1$, au point $x_1=0{,}1$.

**Étape 2 — Calculer $y_2$.**
En $x_1=0{,}1$ et $y_1=1{,}1$, la pente vaut $f(0{,}1,1{,}1)=0{,}1+1{,}1=1{,}2$. Donc $y_2=1{,}1+0{,}1\times1{,}2=1{,}1+0{,}12=1{,}22$.

**Étape 3 — Écarter les distracteurs.**
B ($1{,}21$) omet la contribution de $x$ dans la pente ; C ($1{,}23$) évalue la pente en $x_2$ au lieu de $x_1$ ; D ($1{,}2$) garde la pente initiale. La valeur correcte est $1{,}22$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}22$ ».`,
    r`**Étape 1 — Exprimer le pas en fonction du nombre de pas.**
Comme $N=\frac{1}{h}$ et que l'on note $x=N$, on a $h=\frac{1}{x}$.

**Étape 2 — Remplacer dans la formule d'Euler.**
La valeur approchée au point d'abscisse $1$ est $y_N=(1+h)^N$. En remplaçant $h$ par $\frac{1}{x}$ et $N$ par $x$, on obtient
$$y_N=\left(1+\frac{1}{x}\right)^{x}.$$

**Étape 3 — Contrôler et interpréter.**
Pour $x=10$, on retrouve $\left(1+\frac{1}{10}\right)^{10}=1{,}1^{10}\approx2{,}594$. Quand $x$ augmente, le pas diminue et cette expression tend vers $\mathrm{e}\approx2{,}718$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{\left(1+\frac{1}{x}\right)^{x}}$, soit [code](1+1/x)^x[/code].`,
    r`**Étape 1 — Vérifier A et B.**
Pour $y'=y$ et $y(0)=1$ avec $N=\frac{1}{h}$, la récurrence $y_{k+1}=(1+h)y_k$ donne $y_N=(1+h)^N=(1+h)^{1/h}$ : A est vraie. Pour $y'=-10y$ et $h=0{,}25$, on a $y_{k+1}=(1-2{,}5)y_k=-1{,}5\,y_k$ : la suite oscille et $\lvert y_k\rvert=1{,}5^k\to+\infty$, donc B est vraie.

**Étape 2 — Vérifier C et D.**
La méthode d'Euler est d'ordre $1$ : diviser $h$ par $10$ divise l'erreur par $10$ environ, pas par $100$ : C est fausse. Dans l'algorithme, il faut calculer $y_{k+1}$ avec le $x$ courant puis mettre $x$ à jour : D est vraie.

> **Conclusion.** La proposition A (« Pour $y'=y$ et $y(0)=1$, Euler donne $y_N=(1+h)^{1/h}$ en $x=1$. ») est vraie, la proposition B (« Pour $y'=-10y$, $y(0)=1$ et $h=0{,}25$, la suite oscille et diverge. ») est vraie et la proposition D (« On calcule $y_{k+1}$ avant de mettre $x$ à jour. ») est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la récurrence.**
Pour $y'=-10y$, la méthode d'Euler donne $y_{k+1}=y_k+h\times(-10y_k)=(1-10h)y_k$. La suite est donc géométrique de raison $q=1-10h$.

**Étape 2 — Étudier chaque pas proposé.**
Pour $h=0{,}25$, $q=1-2{,}5=-1{,}5$ : $\lvert q\rvert>1$, la suite oscille et diverge en valeur absolue ; A est fausse. Pour $h=0{,}15$, $q=1-1{,}5=-0{,}5$ : la suite oscille et tend vers $0$, donc B est fausse et C est vraie. Pour $h=0{,}05$, $q=0{,}5$ : la suite tend vers $0$, donc D est fausse.

**Étape 3 — Vérifier C.**
Avec $q=-0{,}5$, on a bien $y_{k+1}=-0{,}5\,y_k$ et $\lvert y_k\rvert=0{,}5^k\to0$, avec alternance de signe.

> **Conclusion.** La bonne réponse est la proposition C : « Pour $h=0{,}15$, la suite $(y_k)$ oscille et tend vers $0$, car $y_{k+1}=-0{,}5\,y_k$. ».`,
    r`**Étape 1 — Calculer les quatre pas.**
Ici $f(x,y)=x+y$ et $h=0{,}25$. Partant de $x_0=0$ et $y_0=1$ :
$y_1=1+0{,}25(0+1)=1{,}25$ en $x_1=0{,}25$ ;
$y_2=1{,}25+0{,}25(0{,}25+1{,}25)=1{,}625$ en $x_2=0{,}5$ ;
$y_3=1{,}625+0{,}25(0{,}5+1{,}625)=2{,}15625$ en $x_3=0{,}75$ ;
$y_4=2{,}15625+0{,}25(0{,}75+2{,}15625)=2{,}8828125$ en $x_4=1$.

**Étape 2 — Calculer la valeur exacte.**
$f(1)=2\mathrm{e}-1-1=2\mathrm{e}-2\approx2\times2{,}71828-2=3{,}43656$.

**Étape 3 — Calculer l'erreur.**
$f(1)-y_4\approx3{,}43656-2{,}88281=0{,}55375$, qui s'arrondit à $0{,}55$ au centième.

> **Conclusion.** L'erreur commise en $x=1$ est $\boxed{0{,}55}$.`,
  ],
  "tle-equations-differentielles-modelisation-s0": [
    r`**Étape 1 — Reconnaître la forme de l'équation.**
L'équation $y'(t)=0{,}04\,y(t)$ est de la forme $y'=a\,y$ avec $a=0{,}04>0$. Elle décrit une croissance exponentielle.

**Étape 2 — Interpréter le coefficient $a$.**
Dans ce modèle, $a$ est le taux d'accroissement instantané de $y$ : il s'exprime dans l'unité inverse de celle du temps, soit en $\text{an}^{-1}$. La solution est $y(t)=y(0)\mathrm{e}^{0{,}04t}$, strictement croissante si $y(0)>0$.

**Étape 3 — Écarter les autres propositions.**
Le temps de doublement vaut $T_2=\dfrac{\ln 2}{0{,}04}\approx 17{,}33$ ans, et non $0{,}04$ an : A est fausse. C confond $a$ avec $y(0)$, non fixé ici. D confond $a$ avec la valeur $y(1)=y(0)\mathrm{e}^{0{,}04}$, qui dépend de $y(0)$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Le taux d'accroissement instantané, exprimé en $\text{an}^{-1}$ ».`,
    r`**Étape 1 — Identifier le taux et la formule du temps de doublement.**
Pour une grandeur vérifiant $y'=a\,y$ avec $a>0$, le temps de doublement est $T_2=\dfrac{\ln 2}{a}$. Ici le taux instantané vaut $a=0{,}15\ \text{h}^{-1}$.

**Étape 2 — Calculer et arrondir.**
On obtient
$$T_2=\frac{\ln 2}{0{,}15}\approx \frac{0{,}693147}{0{,}15}\approx 4{,}62098\ \text{h}.$$
Le chiffre des millièmes est $0$, donc l'arrondi au centième est $4{,}62$ heures.

**Étape 3 — Vérifier la cohérence.**
Au bout de $4{,}62$ heures, le facteur vaut $\mathrm{e}^{0{,}15\times 4{,}62}=\mathrm{e}^{0{,}693}\approx 1{,}9997$, très proche de $2$. L'arrondi demandé est donc cohérent.

> **Conclusion.** Le temps de doublement vaut environ $\boxed{4{,}62}$ heures.`,
    r`**Étape 1 — Reconnaître une équation linéaire homogène.**
L'équation $y'=0{,}2\,y$ est de la forme $y'=a\,y$ avec $a=0{,}2$. Ses solutions sont les fonctions $y(t)=C\mathrm{e}^{0{,}2t}$, où $C$ est une constante réelle.

**Étape 2 — Utiliser la condition initiale.**
En $t=0$, on a $y(0)=C\mathrm{e}^{0}=C$. La condition $y(0)=3$ impose donc $C=3$, d'où
$$y(t)=3\mathrm{e}^{0{,}2t}=3\exp(0{,}2t).$$

**Étape 3 — Vérifier.**
On a $y(0)=3\mathrm{e}^{0}=3$ et $y'(t)=3\times 0{,}2\mathrm{e}^{0{,}2t}=0{,}2\,y(t)$. La fonction trouvée satisfait bien l'équation et la condition initiale.

> **Conclusion.** La solution est $\boxed{3\mathrm{e}^{0{,}2t}}$, soit [code]3*exp(0.2*t)[/code].`,
    r`**Étape 1 — Expliciter la solution.**
Pour $y'=a\,y$ avec $y(0)=y_0$, la solution est $y(t)=y_0\mathrm{e}^{at}$. Ici $a>0$ et $y_0>0$.

**Étape 2 — Étudier le sens de variation.**
La dérivée vaut $y'(t)=a\,y_0\mathrm{e}^{at}$. Comme $a>0$, $y_0>0$ et $\mathrm{e}^{at}>0$ pour tout réel $t$, on a $y'(t)>0$ sur $\mathbb{R}$. La fonction $y$ est donc strictement croissante. De plus, $y(t)>0$ pour tout $t$.

**Étape 3 — Interpréter.**
Le coefficient $a>0$ correspond bien à une croissance exponentielle : la grandeur augmente à chaque instant, sans changement de signe.

> **Conclusion.** La fonction $y$ est strictement « croissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Traduire la phrase en langage mathématique.**
« La variation instantanée de $y$ est égale à $3\%$ de sa taille » signifie que $y'(t)=3\%\times y(t)$. Il faut convertir le pourcentage en nombre décimal : $3\%=0{,}03$.

**Étape 2 — Écrire l'équation.**
On obtient donc $y'(t)=0{,}03\,y(t)$, ce qui correspond à la proposition A. Le taux d'accroissement instantané est $a=0{,}03$, exprimé en $\text{min}^{-1}$.

**Étape 3 — Écarter les distracteurs.**
B traduit une variation proportionnelle au temps $t$ et non à la population $y$ ; elle donnerait $y(t)=y(0)+0{,}015t^2$. C oublie la conversion du pourcentage et utilise $a=3$. D ajoute $0{,}03$ à $y$ au lieu de multiplier $y$ par $0{,}03$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $y'(t)=0{,}03\,y(t)$ ».`,
    r`**Étape 1 — Compter le nombre de doublements.**
La durée observée est de $36$ heures et chaque doublement dure $4$ heures. Le nombre de doublements est donc
$$\frac{36}{4}=9.$$

**Étape 2 — Calculer le facteur multiplicatif.**
Chaque doublement multiplie l'effectif par $2$. Après $9$ doublements, le facteur est $2^9=512$. Si $N_0$ désigne l'effectif initial, on a $N(36)=512\,N_0$.

**Étape 3 — Vérifier par la formule exponentielle.**
Le taux vaut $a=\dfrac{\ln 2}{4}$, donc $N(36)=N_0\mathrm{e}^{36a}=N_0\mathrm{e}^{9\ln 2}=N_0\times 2^9=512\,N_0$. Les deux méthodes donnent le même facteur.

> **Conclusion.** L'effectif est multiplié par $\boxed{512}$ au bout de $36$ heures.`,
    r`**Étape 1 — Vérifier les étapes de la démarche.**
La méthode comporte notamment : nommer la grandeur $y(t)$ et préciser l'unité de $t$ (A) ; traduire la loi observée en équation différentielle (B) ; résoudre avec la condition initiale puis confronter aux données (C). A, B et C sont donc vraies.

**Étape 2 — Examiner la proposition D.**
Lorsque $a>0$ et $y_0>0$, la solution $y(t)=y_0\mathrm{e}^{at}$ est croissante et tend vers $+\infty$. Dans un milieu fermé, les ressources sont limitées : une croissance sans limite est irréaliste à long terme. Le modèle n'est donc pas valable sans limite, et D est fausse.

**Étape 3 — Conclure sur la critique du modèle.**
La démarche inclut aussi la critique du modèle : domaine de validité et hypothèses simplificatrices.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Normaliser l'équation.**
On divise les deux membres de $2y'=6y$ par $2$ : on obtient $y'=3y$. C'est une équation de la forme $y'=a\,y$ avec $a=3$.

**Étape 2 — Résoudre avec la condition initiale.**
Les solutions sont $y(t)=C\mathrm{e}^{3t}$. La condition $y(0)=5$ donne $C\mathrm{e}^{0}=5$, donc $C=5$. Ainsi,
$$y(t)=5\mathrm{e}^{3t}=5\exp(3t).$$

**Étape 3 — Vérifier.**
On a $y(0)=5$ et $y'(t)=5\times 3\mathrm{e}^{3t}=15\mathrm{e}^{3t}$. Or $2y'(t)=30\mathrm{e}^{3t}=6\times 5\mathrm{e}^{3t}=6y(t)$. La solution vérifie bien l'équation initiale.

> **Conclusion.** La solution est $\boxed{5\mathrm{e}^{3t}}$, soit [code]5*exp(3*t)[/code].`,
    r`**Étape 1 — Traduire « proportionnelle à l'écart ».**
L'écart à la capacité limite est $L-y(t)$. La variation instantanée de $y$, c'est-à-dire $y'(t)$, est proportionnelle à cet écart avec le coefficient $k>0$. On écrit donc $y'(t)=k\,(L-y(t))$.

**Étape 2 — Reconnaître la proposition correcte.**
Cette équation correspond à la proposition C. En développant, $y'(t)=-k\,y(t)+kL$, ce qui est bien de la forme $y'=ay+b$ avec $a=-k<0$ et $b=kL$.

**Étape 3 — Écarter les distracteurs.**
A utilise $k\,y$, proportionnel à la population et non à l'écart. B retranche $L$ sans tenir compte du facteur $k$ ni du signe de l'écart. D ajoute $L$ après avoir appliqué $k$, ce qui modifie l'équation. Seule C traduit l'hypothèse.

> **Conclusion.** La bonne réponse est la proposition C : « $y'(t)=k\,(L-y(t))$ ».`,
    r`**Étape 1 — Exprimer la population en fonction du temps.**
La population double toutes les $5$ heures : $N(t)=N_0\,2^{t/5}$ avec $N_0=1\,200$. On cherche $t\ge 0$ tel que $N(t)=10\,000$.

**Étape 2 — Isoler le temps.**
On a $1\,200\times 2^{t/5}=10\,000$, donc $2^{t/5}=\dfrac{10\,000}{1\,200}=\dfrac{25}{3}$. En prenant le logarithme népérien :
$$t=\frac{5\ln(25/3)}{\ln 2}\approx \frac{5\times 2{,}120264}{0{,}693147}\approx 15{,}2945.$$

**Étape 3 — Arrondir et vérifier.**
L'arrondi au centième est $15{,}29$ heures. En effet, à $t=15{,}29$, $N(t)\approx 1\,200\times 2^{3{,}058}\approx 9\,994$, très proche de $10\,000$, et la fonction $N$ est strictement croissante.

> **Conclusion.** La population atteint $10\,000$ bactéries au bout d'environ $\boxed{15{,}29}$ heures.`,
    r`**Étape 1 — Rappeler l'expression du temps de doublement.**
Pour une grandeur positive vérifiant $y'=a\,y$ avec $a>0$, la solution est $y(t)=y_0\mathrm{e}^{at}$. Le temps de doublement est l'unique réel $T_2$ tel que $y(T_2)=2y_0$.

**Étape 2 — Montrer que $y_0$ disparaît.**
On résout $y_0\mathrm{e}^{aT_2}=2y_0$. Comme $y_0>0$, on peut diviser par $y_0$ : $\mathrm{e}^{aT_2}=2$, d'où $T_2=\dfrac{\ln 2}{a}$. Cette valeur ne dépend pas de $y_0$.

**Étape 3 — Répondre pour les deux élevages.**
Les deux élevages ont le même taux $a>0$. Leurs temps de doublement valent donc tous les deux $\dfrac{\ln 2}{a}$ : ils sont bien égaux, même si leurs effectifs initiaux diffèrent.

> **Conclusion.** La réponse est « oui » : le temps de doublement ne dépend pas de l'effectif initial.`,
    r`**Étape 1 — Traduire la loi de doublement.**
La grandeur double toutes les $5$ heures. En notant $t$ en heures, on a donc $y(t+5)=2y(t)$ pour tout $t$, avec $y(0)=80$. Ainsi, pour $t$ multiple de $5$, $y(t)=80\times 2^{t/5}$.

**Étape 2 — Obtenir l'expression pour tout $t$.**
Le taux d'accroissement instantané est $a=\dfrac{\ln 2}{5}$, donc la solution générale est $y(t)=80\mathrm{e}^{at}=80\mathrm{e}^{(\ln 2)t/5}=80\times 2^{t/5}$. Cette formule prolonge bien la relation de doublement à tout réel $t$.

**Étape 3 — Vérifier.**
À $t=0$, $y(0)=80\times 2^0=80$. À $t=5$, $y(5)=80\times 2^1=160=2y(0)$. À $t=10$, $y(10)=80\times 4=320$. La formule est cohérente.

> **Conclusion.** La solution est $\boxed{80\times 2^{t/5}}$, soit [code]80*2^(t/5)[/code].`,
    r`**Étape 1 — Analyser le modèle.**
L'équation $N'=0{,}8N$ a pour solution $N(t)=N(0)\mathrm{e}^{0{,}8t}$ avec $N(0)>0$. Elle est strictement croissante et tend vers $+\infty$.

**Étape 2 — Identifier la critique pertinente.**
Une croissance exponentielle n'a pas de plafond. Dans un milieu fermé, l'espace et les nutriments sont limités : une croissance illimitée à long terme est irréaliste. La proposition B est donc pertinente.

**Étape 3 — Écarter les autres propositions.**
A est fausse : $a>0$ décrit bien une croissance. C est fausse : il suffit de savoir $N(0)>0$, sans valeur numérique. D oublie les limites du milieu. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La croissance illimitée prévue est irréaliste à long terme dans un milieu fermé ».`,
    r`**Étape 1 — Écrire la relation entre les valeurs.**
Pour $y'=a\,y$, on a $y(t)=y(0)\mathrm{e}^{at}$. Ici $y(8)=5y(0)$, donc $y(0)\mathrm{e}^{8a}=5y(0)$. Comme $y(0)>0$, on obtient $\mathrm{e}^{8a}=5$.

**Étape 2 — Isoler $a$.**
En appliquant le logarithme népérien : $8a=\ln 5$, donc
$$a=\frac{\ln 5}{8}\approx \frac{1{,}609438}{8}\approx 0{,}201180\ \text{an}^{-1}.$$

**Étape 3 — Arrondir et vérifier.**
La quatrième décimale est $1$, donc l'arrondi au millième est $0{,}201$. On contrôle : $\mathrm{e}^{8\times 0{,}201}=\mathrm{e}^{1{,}608}\approx 4{,}993$, proche de $5$, l'écart venant de l'arrondi.

> **Conclusion.** Le taux d'accroissement instantané est $\boxed{0{,}201}$ (en $\text{an}^{-1}$).`,
    r`**Étape 1 — Exprimer la solution.**
Les solutions de $y'=a\,y$ sont $y(t)=C\mathrm{e}^{at}$. La condition $y(0)=y_0$ donne $C=y_0$, donc $y(t)=y_0\mathrm{e}^{at}$.

**Étape 2 — Exploiter l'information $y(2)=3y_0$.**
On a $y(2)=y_0\mathrm{e}^{2a}=3y_0$, donc $\mathrm{e}^{2a}=3$. Le coefficient multiplicateur sur un intervalle de longueur $2$ vaut donc toujours $3$.

**Étape 3 — Calculer $y(6)$.**
Comme $6=2+2+2$, on applique trois fois ce facteur $3$ :
$$y(6)=y_0\left(\mathrm{e}^{2a}\right)^3=y_0\times 3^3=27y_0.$$
On peut aussi écrire $\mathrm{e}^{6a}=(\mathrm{e}^{2a})^3=27$. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $27y_0$ ».`,
    r`**Étape 1 — Utiliser les deux valeurs pour trouver le facteur exponentiel.**
La solution s'écrit $y(t)=20\mathrm{e}^{at}$, car $y(0)=20$. En $t=3$, on a $y(3)=20\mathrm{e}^{3a}=160$, donc $\mathrm{e}^{3a}=8$.

**Étape 2 — Déterminer la base.**
Comme $8=2^3$, on a $\mathrm{e}^{a}=2$. En effet, $(\mathrm{e}^a)^3=8$ et $\mathrm{e}^a>0$ donne $\mathrm{e}^a=2$. Ainsi $a=\ln 2$ et
$$y(t)=20\mathrm{e}^{(\ln 2)t}=20\times 2^t.$$

**Étape 3 — Vérifier.**
À $t=0$, $y(0)=20\times 2^0=20$. À $t=3$, $y(3)=20\times 2^3=160$. La fonction vérifie aussi $y'(t)=20\ln 2\times 2^t=(\ln 2)y(t)$, ce qui correspond à $a=\ln 2$.

> **Conclusion.** La solution est $\boxed{20\times 2^t}$, soit [code]20*2^t[/code].`,
    r`**Étape 1 — Écrire les deux modèles.**
$A$ double toutes les $10$ années : $A(t)=100\times 2^{t/10}$. $B$ double toutes les $15$ années : $B(t)=300\times 2^{t/15}$.

**Étape 2 — Résoudre l'inégalité $A(t)>B(t)$.**
On divise par $100$ : $2^{t/10}>3\times 2^{t/15}$, soit $2^{\frac{t}{10}-\frac{t}{15}}>3$. Or $\frac{1}{10}-\frac{1}{15}=\frac{1}{30}$, donc $2^{t/30}>3$. En prenant le logarithme népérien : $\frac{t}{30}\ln 2>\ln 3$, d'où
$$t>30\,\frac{\ln 3}{\ln 2}\approx 30\times 1{,}584963\approx 47{,}5489.$$

**Étape 3 — Arrondir et vérifier.**
L'arrondi au centième est $47{,}55$ ans. À $t=47{,}55$, on a $A(t)\approx 2\,700{,}21$ et $B(t)\approx 2\,700{,}14$, donc $A$ dépasse strictement $B$. À $t=47{,}54$, on a $A(t)\approx 2\,698{,}34<B(t)\approx 2\,698{,}89$.

> **Conclusion.** La population $A$ dépasse strictement la population $B$ au bout d'environ $\boxed{47{,}55}$ années.`,
    r`**Étape 1 — Déterminer $a$ et vérifier A.**
Comme $y(t)=1\,000\mathrm{e}^{at}$, la condition $y(10)=4\,000$ donne $1\,000\mathrm{e}^{10a}=4\,000$, soit $\mathrm{e}^{10a}=4$. Donc $10a=\ln 4$ et $a=\dfrac{\ln 4}{10}$ : A est vraie.

**Étape 2 — Calculer le temps de doublement et vérifier B et D.**
Le temps de doublement vaut $T_2=\dfrac{\ln 2}{a}=\dfrac{10\ln 2}{\ln 4}=\dfrac{10\ln 2}{2\ln 2}=5$. Il ne dépend pas de $y(0)$ : B est vraie et D est fausse.

**Étape 3 — Calculer $y(20)$ et vérifier C.**
On a $y(20)=1\,000\mathrm{e}^{20a}=1\,000\left(\mathrm{e}^{10a}\right)^2=1\,000\times 4^2=16\,000$. C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Analyser la fonction $N$.**
Ici $N(t)=800\mathrm{e}^{0{,}05t}$ avec $a=0{,}05>0$. Le temps de doublement est $T_2=\dfrac{\ln 2}{0{,}05}\approx 13{,}86$ ans, non $20$ ans : A est fausse.

**Étape 2 — Comparer les facteurs sur un an et sur vingt ans.**
Pour tout $t$, $N(t+1)=N(t)\mathrm{e}^{0{,}05}$ et $\mathrm{e}^{0{,}05}\approx 1{,}05127\ne 1{,}05$ : la hausse annuelle n'est pas exactement de $5\%$, donc B est fausse. Mais $N(t+20)=N(t)\mathrm{e}^{0{,}05\times 20}=N(t)\mathrm{e}$ : la population est multipliée par $\mathrm{e}$ au bout de $20$ ans, C est vraie.

**Étape 3 — Vérifier la proposition D.**
À $t=14$, $N(14)=800\mathrm{e}^{0{,}7}\approx 800\times 2{,}01375\approx 1\,611\ne 1\,600$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « La population est multipliée par $\mathrm{e}$ au bout de $20$ ans ».`,
    r`**Étape 1 — Vérifier A et B.**
Le temps de doublement vaut $T_2=\dfrac{\ln 2}{0{,}06}\approx 11{,}552$, soit environ $11{,}6$ ans : A est vraie. Pour $t=25$, le facteur vaut $\mathrm{e}^{0{,}06\times 25}=\mathrm{e}^{1{,}5}$, donc $N(25)=N_0\mathrm{e}^{1{,}5}$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $t=12$, le facteur est $\mathrm{e}^{0{,}06\times 12}=\mathrm{e}^{0{,}72}\approx 2{,}0544$. Ainsi $N(12)\approx 2\,000\times 2{,}0544\approx 4\,109$, et non $4\,000$. La population double vers $t\approx 11{,}55$ ans : C est fausse.

**Étape 3 — Vérifier D.**
Le modèle exponentiel prévoit une croissance sans limite. Dans un estuaire fermé, l'espace et les ressources sont limités : le modèle ne peut pas rester valable indéfiniment. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
  ],
  "tle-equations-differentielles-modelisation-s1": [
    r`**Étape 1 — Reconnaître la forme générale des solutions.**
Pour $a=-0{,}4$, les solutions de $y'=a\,y$ sont les fonctions $t\mapsto C\,\mathrm{e}^{-0{,}4t}$ avec $C\in\mathbb{R}$. La proposition C correspond à $C=3$.

**Étape 2 — Vérifier la proposition C.**
Si $f(t)=3\,\mathrm{e}^{-0{,}4t}$, alors $f'(t)=3\times(-0{,}4)\,\mathrm{e}^{-0{,}4t}=-0{,}4\,f(t)$ : la fonction $f$ est bien solution sur $[0\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
A donne $f'(t)=0{,}4\,f(t)$ : le signe de l'exposant est faux. Pour D, $f'(t)=3$ alors que $-0{,}4\,f(t)=-1{,}2t+0{,}16$. Pour B, $f'(t)=-1{,}2\,\mathrm{e}^{-0{,}4t}$ alors que $-0{,}4\,f(t)=-1{,}2\,\mathrm{e}^{-0{,}4t}-0{,}4$ : la constante ajoutée empêche l'égalité.

> **Conclusion.** La bonne réponse est la proposition C : « $f(t)=3\,\mathrm{e}^{-0{,}4t}$ ».`,
    r`**Étape 1 — Identifier le taux de décroissance.**
L'équation $y'=-0{,}05\,y$ est de la forme $y'=-\lambda y$ avec $\lambda=0{,}05$ min$^{-1}$. La demi-vie est la durée au bout de laquelle la grandeur est divisée par $2$.

**Étape 2 — Appliquer la formule de la demi-vie.**
$$T_{1/2}=\frac{\ln 2}{\lambda}=\frac{\ln 2}{0{,}05}=20\ln 2\approx 13{,}8629\ \text{min}.$$
En effet $y(T_{1/2})=y_0\,\mathrm{e}^{-0{,}05\times 13{,}8629}\approx y_0\,\mathrm{e}^{-\ln 2}=\dfrac{y_0}{2}$.

**Étape 3 — Arrondir au centième.**
Comme $13{,}8629\ldots$ a pour chiffre des millièmes $2$, l'arrondi au centième est $13{,}86$.

> **Conclusion.** La demi-vie vaut environ $\boxed{13{,}86}$ minutes.`,
    r`**Étape 1 — Reconnaître une décroissance exponentielle.**
La fonction s'écrit $f(t)=6\,\mathrm{e}^{-0{,}25\,t}$ : c'est la forme $y_0\,\mathrm{e}^{-\lambda t}$ avec $y_0=6>0$ et $\lambda=0{,}25>0$. Elle vérifie donc l'équation $y'=-0{,}25\,y$.

**Étape 2 — Étudier le signe de la dérivée.**
On a $f'(t)=6\times(-0{,}25)\,\mathrm{e}^{-0{,}25\,t}=-1{,}5\,\mathrm{e}^{-0{,}25\,t}$. Comme $\mathrm{e}^{-0{,}25\,t}>0$ pour tout réel $t$, on a $f'(t)<0$ sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Une fonction dont la dérivée est strictement négative sur un intervalle est strictement décroissante sur cet intervalle. La fonction $f$ est donc « décroissante » sur $[0\,;\,+\infty[$.

> **Conclusion.** La fonction $f$ est « décroissante » sur $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Reconnaître la forme $C\,\mathrm{e}^{u(t)}$.**
La fonction $f(t)=5\,\mathrm{e}^{-0{,}3t}$ est de la forme $5\,\mathrm{e}^{u(t)}$ avec $u(t)=-0{,}3\,t$, dont la dérivée est $u'(t)=-0{,}3$.

**Étape 2 — Dériver.**
La dérivée de $\mathrm{e}^{u}$ est $u'\,\mathrm{e}^{u}$, donc
$$f'(t)=5\times(-0{,}3)\,\mathrm{e}^{-0{,}3t}=-1{,}5\,\mathrm{e}^{-0{,}3t}.$$
On vérifie que $f'(t)=-0{,}3\,f(t)$ : la fonction décrit bien une décroissance exponentielle de taux $0{,}3$.

**Étape 3 — Contrôler en $t=0$.**
On a $f(0)=5$ et $f'(0)=-1{,}5$, ce qui est cohérent avec $f'(0)=-0{,}3\times f(0)=-1{,}5$.

> **Conclusion.** On obtient $f'(t)=\boxed{-1{,}5\,\mathrm{e}^{-0{,}3t}}$, soit [code]-1.5*exp(-0.3*t)[/code].`,
    r`**Étape 1 — Traduire « divisée par 8 » avec les demi-vies.**
Chaque demi-vie divise la quantité par $2$. Or $8=2^3$ : diviser par $8$, c'est diviser par $2$ trois fois de suite, donc attendre $3$ demi-vies.

**Étape 2 — Calculer la demi-vie.**
Trois demi-vies durent $30$ ans, donc $T_{1/2}=\dfrac{30}{3}=10$ ans : proposition A. Vérification : $N(30)=N_0\times\left(\dfrac{1}{2}\right)^{3}=\dfrac{N_0}{8}$.

**Étape 3 — Écarter les distracteurs.**
B (15 ans) correspond à $2$ demi-vies en $30$ ans, ce qui ne divise que par $4$. C et D sont les valeurs de $\dfrac{30}{\ln 8}\approx 14{,}4$ et de $\lambda=\dfrac{\ln 8}{30}\approx 0{,}069$ : ce ne sont pas des demi-vies.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ans ».`,
    r`**Étape 1 — Écrire la solution de l'équation.**
L'équation $N'=-0{,}04\,N$ a pour solutions $N(t)=N(0)\,\mathrm{e}^{-0{,}04\,t}$. Avec $N(0)=8$, on obtient $N(t)=8\,\mathrm{e}^{-0{,}04\,t}$, où $N(t)$ est exprimé en milliers de clients.

**Étape 2 — Calculer $N(30)$.**
De 2026 à 2056, il s'écoule $30$ ans :
$$N(30)=8\,\mathrm{e}^{-0{,}04\times 30}=8\,\mathrm{e}^{-1{,}2}\approx 8\times 0{,}30119\approx 2{,}4096.$$

**Étape 3 — Arrondir au centième.**
Le chiffre des millièmes de $2{,}4096$ est $9$, donc l'arrondi au centième est $2{,}41$.

> **Conclusion.** En 2056, il restera environ $\boxed{2{,}41}$ milliers de clients.`,
    r`**Étape 1 — Traduire la demi-vie par une égalité.**
La demi-vie $T_{1/2}$ est la durée telle que $f(T_{1/2})=\dfrac{y_0}{2}$. Ici $y_0\,\mathrm{e}^{-k\,T_{1/2}}=\dfrac{y_0}{2}$ et, comme $y_0>0$, on simplifie par $y_0$ : $\mathrm{e}^{-k\,T_{1/2}}=\dfrac{1}{2}$.

**Étape 2 — Isoler $T_{1/2}$ avec le logarithme.**
Le logarithme est strictement croissant, donc $-k\,T_{1/2}=\ln\dfrac{1}{2}=-\ln 2$, d'où $k\,T_{1/2}=\ln 2$ et
$$T_{1/2}=\frac{\ln 2}{k}.$$
On retrouve la formule du cours $T_{1/2}=\dfrac{\ln 2}{\lambda}$ avec $\lambda=k$ : la demi-vie ne dépend pas de $y_0$.

**Étape 3 — Contrôler sur un exemple.**
Pour $k=0{,}1$, la formule donne $T_{1/2}=10\ln 2\approx 6{,}93$ et $f(T_{1/2})=y_0\,\mathrm{e}^{-0{,}1\times 10\ln 2}=y_0\,\mathrm{e}^{-\ln 2}=\dfrac{y_0}{2}$.

> **Conclusion.** On obtient $T_{1/2}=\boxed{\dfrac{\ln 2}{k}}$, soit [code]ln(2)/k[/code].`,
    r`**Étape 1 — Étudier les variations et le signe de $f$.**
On a $f'(t)=-\lambda y_0\,\mathrm{e}^{-\lambda t}<0$ car $\lambda>0$ et $y_0>0$ : $f$ est strictement décroissante, donc A est vraie. De plus $f(t)>0$ pour tout $t$ : la fonction ne s'annule jamais. En particulier $f\left(\dfrac{\ln 2}{\lambda}\right)=y_0\,\mathrm{e}^{-\ln 2}=\dfrac{y_0}{2}\ne0$ : B est fausse.

**Étape 2 — Vérifier la propriété de la demi-vie.**
Avec $T_{1/2}=\dfrac{\ln 2}{\lambda}$, pour tout réel $t\ge0$ :
$$f(t+T_{1/2})=y_0\,\mathrm{e}^{-\lambda(t+T_{1/2})}=y_0\,\mathrm{e}^{-\lambda t}\,\mathrm{e}^{-\ln 2}=\frac{1}{2}\,f(t),$$
donc C est vraie.

**Étape 3 — Vérifier la limite.**
Comme $\lambda>0$, $\lim_{t\to+\infty}f(t)=0$ sans que $f$ s'annule : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Compter les demi-vies écoulées.**
Entre $0$ et $48$ heures, il s'écoule $48\div 12=4$ demi-vies. Chaque demi-vie divise la quantité par $2$.

**Étape 2 — Calculer la proportion restante.**
Après $4$ demi-vies, la proportion restante est
$$\left(\frac{1}{2}\right)^{4}=\frac{1}{2^{4}}=\frac{1}{16}.$$
Ainsi $N(48)=N_0\times 2^{-4}=\dfrac{N_0}{16}$, ce qui confirme le calcul.

**Étape 3 — Écarter les distracteurs.**
$\dfrac{1}{2}$ correspond à une demi-vie, $\dfrac{1}{4}$ à deux demi-vies et $\dfrac{1}{8}$ à trois demi-vies, soit $36$ heures : la proposition C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{16}$ ».`,
    r`**Étape 1 — Relier la demi-vie au taux de décroissance.**
La quantité suit $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ avec $T_{1/2}=\dfrac{\ln 2}{\lambda}=6$ heures, donc $\lambda=\dfrac{\ln 2}{6}$.

**Étape 2 — Traduire la condition « 10 % » puis résoudre.**
On cherche $t$ tel que $N(t)=0{,}1\,N_0$, soit $\mathrm{e}^{-\lambda t}=0{,}1$. Donc
$$t=-\frac{\ln 0{,}1}{\lambda}=\frac{6\ln 10}{\ln 2}\approx\frac{6\times 2{,}302585}{0{,}693147}\approx 19{,}9316\ \text{h}.$$

**Étape 3 — Arrondir au dixième.**
Le chiffre des centièmes de $19{,}9316$ est $3$, donc l'arrondi au dixième est $19{,}9$.

> **Conclusion.** La quantité atteint $10\,\%$ de la dose initiale au bout d'environ $\boxed{19{,}9}$ heures.`,
    r`**Étape 1 — Écrire la loi de décroissance.**
Les solutions de $y'=-x\,y$ sont $y(t)=y_0\,\mathrm{e}^{-xt}$ : en effet $y'(t)=-x\,y_0\,\mathrm{e}^{-xt}=-x\,y(t)$ et $y(0)=y_0$.

**Étape 2 — Traduire « perdu 75 % ».**
Perdre $75\,\%$ de sa valeur initiale, c'est conserver $25\,\%$ de $y_0$, donc $y(D)=\dfrac{1}{4}\,y_0$ :
$$y_0\,\mathrm{e}^{-xD}=\frac{y_0}{4}\iff \mathrm{e}^{-xD}=\frac{1}{4}\iff -xD=-\ln 4.$$
Ainsi $D=\dfrac{\ln 4}{x}$. Or $\ln 4=\ln(2^2)=2\ln 2$.

**Étape 3 — Contrôler.**
On obtient $D=\dfrac{2\ln 2}{x}=2\times\dfrac{\ln 2}{x}=2\,T_{1/2}$ : perdre $75\,\%$ de la grandeur demande bien deux demi-vies.

> **Conclusion.** On obtient $D=\boxed{\dfrac{2\ln 2}{x}}$, soit [code]2*ln(2)/x[/code].`,
    r`**Étape 1 — Étudier le signe de $f(t)$.**
Pour tout réel $t$, $\mathrm{e}^{-0{,}3t}>0$, donc $f(t)=7\,\mathrm{e}^{-0{,}3t}>0$ : la fonction $f$ est strictement positive sur $[0\,;\,+\infty[$.

**Étape 2 — En déduire les zéros éventuels.**
Une fonction strictement positive ne peut pas s'annuler : l'équation $7\,\mathrm{e}^{-0{,}3t}=0$ n'a aucune solution. Pourtant $\lim_{t\to+\infty}f(t)=0$ : la courbe s'approche de l'axe des abscisses sans jamais le couper.

**Étape 3 — Répondre à la question posée.**
La fonction $f$ ne s'annule donc « jamais » sur $[0\,;\,+\infty[$.

> **Conclusion.** La fonction $f$ ne s'annule « jamais » sur $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Utiliser $f'(0)$ pour trouver $\lambda$.**
Pour $f(t)=y_0\,\mathrm{e}^{-\lambda t}$, on a $f'(t)=-\lambda y_0\,\mathrm{e}^{-\lambda t}$, donc $f'(0)=-\lambda y_0$. Ici $y_0=f(0)=2$ et $f'(0)=-1$ donnent $-2\lambda=-1$, soit $\lambda=\dfrac{1}{2}$.

**Étape 2 — Calculer la demi-vie.**
$$T_{1/2}=\frac{\ln 2}{\lambda}=\frac{\ln 2}{1/2}=2\ln 2\approx 1{,}386.$$

**Étape 3 — Écarter les distracteurs.**
A correspond à $\lambda=1$ (oubli de $y_0=2$ dans $f'(0)=-\lambda y_0$) ; C à $\lambda=2$ ; D confond la demi-vie avec $\lambda$ et oublie le facteur $y_0$.

> **Conclusion.** La bonne réponse est la proposition B : « $2\ln 2$ ».`,
    r`**Étape 1 — Comparer les demi-vies.**
Pour les deux échantillons, la demi-vie vaut $T_{1/2}=\dfrac{\ln 2}{\lambda}$ : elle ne dépend que de $\lambda$, donc pas de la masse initiale. Les deux demi-vies sont égales : A est vraie, et C, qui prétend le contraire, est fausse.

**Étape 2 — Étudier le rapport des masses.**
Pour tout $t\ge0$, $N_2(t)=m_2\,\mathrm{e}^{-\lambda t}$ et $N_1(t)=m_1\,\mathrm{e}^{-\lambda t}$, donc
$$\frac{N_2(t)}{N_1(t)}=\frac{m_2}{m_1}$$
car $\mathrm{e}^{-\lambda t}\ne0$ : ce rapport est constant, B est vraie.

**Étape 3 — Vérifier la proposition D.**
Au bout d'une demi-vie, le premier échantillon a perdu $\dfrac{m_1}{2}$ et le second $\dfrac{m_2}{2}$. Comme $m_1\ne m_2$, ces deux masses perdues sont différentes : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Exprimer la proportion restante.**
L'échantillon a perdu $64\,\%$ de son carbone 14, il en reste donc $100\,\%-64\,\%=36\,\%=0{,}36$. La loi $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ donne $\mathrm{e}^{-\lambda t}=0{,}36$.

**Étape 2 — Calculer $\lambda$ puis $t$.**
La demi-vie vaut $T_{1/2}=5730$ ans, donc $\lambda=\dfrac{\ln 2}{5730}$. Alors
$$t=-\frac{\ln 0{,}36}{\lambda}=-\frac{\ln 0{,}36}{\ln 2}\times 5730\approx\frac{1{,}021651}{0{,}693147}\times 5730\approx 8445{,}6.$$

**Étape 3 — Arrondir à l'année.**
Le nombre $8445{,}6$ est plus proche de $8446$ que de $8445$ : l'arrondi à l'année est $8446$.

> **Conclusion.** L'âge estimé du fragment est d'environ $\boxed{8446}$ ans.`,
    r`**Étape 1 — Calculer la demi-vie de $f$.**
La fonction $f(t)=3\,\mathrm{e}^{-0{,}2t}$ est une décroissance exponentielle de taux $\lambda=0{,}2$. Sa demi-vie vaut $T_{1/2}=\dfrac{\ln 2}{0{,}2}=5\ln 2$.

**Étape 2 — Calculer $g(t)=f(t+T_{1/2})$.**
$$g(t)=3\,\mathrm{e}^{-0{,}2(t+5\ln 2)}=3\,\mathrm{e}^{-0{,}2t}\,\mathrm{e}^{-\ln 2}=3\,\mathrm{e}^{-0{,}2t}\times\frac{1}{2}=1{,}5\,\mathrm{e}^{-0{,}2t}.$$

**Étape 3 — Interpréter et contrôler.**
On retrouve la propriété du cours $f(t+T_{1/2})=\dfrac{1}{2}f(t)$ : $g$ est la moitié de $f$, avec $g(0)=1{,}5$. Pour $t=0$, $f(T_{1/2})=3\,\mathrm{e}^{-0{,}2\times 5\ln 2}=3\,\mathrm{e}^{-\ln 2}=1{,}5$, ce qui confirme le calcul.

> **Conclusion.** On obtient $g(t)=\boxed{1{,}5\,\mathrm{e}^{-0{,}2t}}$, soit [code]1.5*exp(-0.2*t)[/code].`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
Pour $t\ge0$, $f(t)=6\,\mathrm{e}^{-0{,}5t}>0$, donc $g(t)=\ln\bigl(6\,\mathrm{e}^{-0{,}5t}\bigr)=\ln 6+\ln\bigl(\mathrm{e}^{-0{,}5t}\bigr)$ car $\ln(ab)=\ln a+\ln b$ pour $a>0$ et $b>0$.

**Étape 2 — Simplifier.**
Or $\ln\bigl(\mathrm{e}^{-0{,}5t}\bigr)=-0{,}5\,t$, donc
$$g(t)=\ln 6-0{,}5\,t.$$
Ainsi $g$ est une fonction affine décroissante : c'est la proposition B.

**Étape 3 — Écarter les distracteurs.**
A est fausse : pour $t=0$, $g(0)=\ln 6$ et non $-\ln 6$. C applique le logarithme à $6$ seulement et garde l'exponentielle. D remplace $-0{,}5t$ par $-0{,}5\ln t$, ce qui est faux (par exemple en $t=0$).

> **Conclusion.** La bonne réponse est la proposition B : « $g(t)=\ln 6-0{,}5\,t$ ».`,
    r`**Étape 1 — Traduire une demi-vie.**
Une demi-vie divise la quantité par $2$ : $N(t+T_{1/2})=\dfrac{1}{2}N(t)$. Au bout de $3$ demi-vies, il reste $\left(\dfrac{1}{2}\right)^{3}=\dfrac{1}{8}$ de la quantité initiale : A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Au bout de $2$ demi-vies, il reste $\left(\dfrac{1}{2}\right)^{2}=\dfrac{1}{4}=25\,\%$ : la substance a perdu $75\,\%$, B est vraie. Au bout de $4$ demi-vies, il reste $\left(\dfrac{1}{2}\right)^{4}=\dfrac{1}{16}=6{,}25\,\%$, inférieur à $10\,\%$ : D est vraie.

**Étape 3 — Réfuter la proposition C.**
Pour diviser par $100$, il faut résoudre $\left(\dfrac{1}{2}\right)^{n}=0{,}01$, soit $n=\dfrac{\ln 100}{\ln 2}\approx 6{,}64$ demi-vies, et non $100$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la loi de décroissance.**
La concentration suit $C'=-\lambda C$ avec $T_{1/2}=5$ h, donc $\lambda=\dfrac{\ln 2}{5}$. Une dose de $12$ mg/L donne, au temps $t$, la contribution $12\,\mathrm{e}^{-\lambda t}$.

**Étape 2 — Superposer les deux injections.**
À $t=7$ h, la première injection date de $7$ h et la seconde de $7-3=4$ h :
$$C(7)=12\,\mathrm{e}^{-7\lambda}+12\,\mathrm{e}^{-4\lambda}=12\times 2^{-7/5}+12\times 2^{-4/5}.$$

**Étape 3 — Calculer.**
On a $\mathrm{e}^{-7\lambda}=2^{-1{,}4}\approx 0{,}37893$ et $\mathrm{e}^{-4\lambda}=2^{-0{,}8}\approx 0{,}57435$, donc
$$C(7)\approx 12\times(0{,}37893+0{,}57435)\approx 12\times 0{,}95328\approx 11{,}439.$$

**Étape 4 — Arrondir au dixième.**
Ainsi $11{,}439$ mg/L s'arrondit à $11{,}4$ mg/L.

> **Conclusion.** À $t=7$ heures, la concentration vaut environ $\boxed{11{,}4}$ mg/L.`,
    r`**Étape 1 — Relier le facteur horaire à $\lambda$.**
La loi de décroissance s'écrit $y(t)=y_0\,\mathrm{e}^{-\lambda t}$. La condition $y(t+1)=0{,}8\,y(t)$ donne $\mathrm{e}^{-\lambda(t+1)}=0{,}8\,\mathrm{e}^{-\lambda t}$, soit $\mathrm{e}^{-\lambda}=0{,}8$.

**Étape 2 — Calculer $\lambda$ puis $T_{1/2}$.**
On a $\lambda=-\ln 0{,}8\approx 0{,}22314\ \mathrm{h}^{-1}$, puis
$$T_{1/2}=\frac{\ln 2}{\lambda}=\frac{\ln 2}{-\ln 0{,}8}\approx\frac{0{,}693147}{0{,}223144}\approx 3{,}106\ \text{h}.$$

**Étape 3 — Arrondir et écarter les distracteurs.**
L'arrondi au dixième est $3{,}1$ heures : proposition C. A donne $\lambda$ (environ $0{,}22$) et non la demi-vie ; B utilise $\lambda=0{,}2$ au lieu de $-\ln 0{,}8$ et trouve environ $3{,}47$ ; D confond la demi-vie avec l'inverse de $0{,}8$.

> **Conclusion.** La bonne réponse est la proposition C : « $\approx 3{,}1$ heures ».`,
  ],
  "tle-equations-differentielles-modelisation-s2": [
    r`**Étape 1 — Traduire la loi de refroidissement.**
La vitesse est $\theta'(t)$ et l'écart au milieu est $\theta(t) - \theta_m$. La loi de Newton dit que $\theta'(t)$ est proportionnel à cet écart, avec un signe négatif car le corps se refroidit lorsque $\theta > \theta_m$ : $\theta'(t) = -k\bigl(\theta(t) - \theta_m\bigr)$ avec $k > 0$.

**Étape 2 — Écarter les autres propositions.**
A propose un signe positif : la température augmenterait dès que $\theta > \theta_m$. C ajoute $\theta_m$ au lieu de le retrancher. D multiplie par $\theta_m$ : la vitesse ne serait plus proportionnelle à l'écart.

**Étape 3 — Vérifier sur un cas limite.**
Si $\theta(t) = \theta_m$, alors $\theta'(t) = 0$ : la température reste constante, ce que traduit la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\theta'(t) = -k\bigl(\theta(t) - \theta_m\bigr)$ avec $k > 0$ ».`,
    r`**Étape 1 — Remplacer $t$ par $10\ln 2$.**
On a $\theta(10\ln 2) = 20 + 60\,\mathrm{e}^{-0{,}1 \times 10\ln 2}$.

**Étape 2 — Simplifier l'exposant.**
$-0{,}1 \times 10\ln 2 = -\ln 2$, donc $\mathrm{e}^{-\ln 2} = \frac{1}{2}$.

**Étape 3 — Calculer la température.**
$\theta(10\ln 2) = 20 + 60 \times \frac{1}{2} = 20 + 30 = 50$.

**Étape 4 — Interpréter.**
La température a baissé : l'écart à $20\,^\circ\text{C}$ est passé de $60$ à $30$, il a été divisé par $2$ en $10\ln 2$ minutes, ce qui correspond bien à la durée $\frac{\ln 2}{0{,}1} = 10\ln 2$.

> **Conclusion.** La température au bout de $10\ln 2$ minutes est $\boxed{50}$ degrés Celsius.`,
    r`**Étape 1 — Écrire l'écart à la température du milieu.**
Avec $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$, l'écart vaut $u(t) = \theta(t) - \theta_m = (\theta_0 - \theta_m)\mathrm{e}^{-kt}$.

**Étape 2 — Calculer l'écart au bout de $\frac{\ln 2}{k}$.**
$$u\left(\frac{\ln 2}{k}\right) = (\theta_0 - \theta_m)\mathrm{e}^{-k \times \frac{\ln 2}{k}} = (\theta_0 - \theta_m)\mathrm{e}^{-\ln 2} = \frac{\theta_0 - \theta_m}{2}.$$

**Étape 3 — Conclure.**
L'écart est donc divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps, ce qui est cohérent avec $\mathrm{e}^{-\ln 2} = \frac{1}{2}$.

> **Conclusion.** L'écart à la température du milieu est divisé par « 2 » au bout de $\frac{\ln 2}{k}$ unités de temps.`,
    r`**Étape 1 — Identifier les paramètres.**
La température du milieu est $\theta_m = 10\,^\circ\text{C}$ et la température initiale est $\theta_0 = 60\,^\circ\text{C}$. L'écart initial vaut donc $\theta_0 - \theta_m = 60 - 10 = 50$.

**Étape 2 — Appliquer la formule du cours.**
La loi de refroidissement de Newton donne $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$. Avec $k = 0{,}05$ :
$$\theta(t) = 10 + 50\,\mathrm{e}^{-0{,}05t}.$$

**Étape 3 — Vérifier.**
Pour $t = 0$, $\theta(0) = 10 + 50 = 60$, ce qui correspond à la température initiale. Quand $t \to +\infty$, $\theta(t) \to 10 = \theta_m$.

> **Conclusion.** On obtient $\theta(t) = \boxed{10 + 50\,\mathrm{e}^{-0{,}05t}}$, soit [code]10+50*exp(-0.05*t)[/code].`,
    r`**Étape 1 — Développer l'expression.**
On développe :
$$\theta'(t) = -0{,}2\bigl(\theta(t) - 15\bigr) = -0{,}2\,\theta(t) + 0{,}2 \times 15 = -0{,}2\,\theta(t) + 3.$$

**Étape 2 — Identifier $a$ et $b$.**
En comparant avec $\theta'(t) = a\,\theta(t) + b$, on lit $a = -0{,}2$ et $b = 3$.

**Étape 3 — Écarter les distracteurs.**
A prend $a = 0{,}2$ : le signe de $-k$ a été oublié. B garde le bon $a$ mais donne $b = -3$, alors que $-0{,}2 \times (-15) = +3$. C confond $b$ avec la température du milieu $\theta_m = 15$ ; or $b = k\theta_m = 0{,}2 \times 15 = 3$.

> **Conclusion.** La bonne réponse est la proposition D : « $a = -0{,}2$ et $b = 3$ ».`,
    r`**Étape 1 — Écrire la loi avec les données.**
Ici $\theta_m = 20$ et $\theta_0 = 80$, donc $\theta(t) = 20 + (80 - 20)\mathrm{e}^{-kt} = 20 + 60\,\mathrm{e}^{-kt}$.

**Étape 2 — Utiliser la température à $5$ minutes.**
$\theta(5) = 50$ donne $20 + 60\,\mathrm{e}^{-5k} = 50$, soit $60\,\mathrm{e}^{-5k} = 30$ et $\mathrm{e}^{-5k} = \frac{1}{2}$.

**Étape 3 — Calculer $\theta(10)$.**
On remarque que $\mathrm{e}^{-10k} = \bigl(\mathrm{e}^{-5k}\bigr)^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$. Ainsi $\theta(10) = 20 + 60 \times \frac{1}{4} = 20 + 15 = 35$.

**Étape 4 — Interpréter.**
L'écart à $20\,^\circ\text{C}$ est divisé par $2$ toutes les $5$ minutes : il passe de $60$ à $30$ en $5$ minutes, puis de $30$ à $15$ en $10$ minutes. La température vaut donc $20 + 15 = 35$.

> **Conclusion.** Au bout de $10$ minutes, la température du liquide est $\boxed{35}$ degrés Celsius.`,
    r`**Étape 1 — Reconnaître la forme de $\theta$.**
$\theta(t) = 15 + 45\,\mathrm{e}^{-0{,}2t}$ est de la forme $\theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$ avec $\theta_m = 15$, $k = 0{,}2$ et $\theta_0 - \theta_m = 45$, donc $\theta_0 = 60$.

**Étape 2 — Dériver l'exponentielle.**
La dérivée de $\mathrm{e}^{-0{,}2t}$ est $-0{,}2\,\mathrm{e}^{-0{,}2t}$ et la constante $15$ disparaît :
$$\theta'(t) = 45 \times (-0{,}2)\,\mathrm{e}^{-0{,}2t} = -9\,\mathrm{e}^{-0{,}2t}.$$

**Étape 3 — Vérifier la loi de Newton.**
$-k\bigl(\theta(t) - \theta_m\bigr) = -0{,}2 \times 45\,\mathrm{e}^{-0{,}2t} = -9\,\mathrm{e}^{-0{,}2t} = \theta'(t)$. La vitesse est bien proportionnelle à l'écart, avec un signe négatif.

> **Conclusion.** On obtient $\theta'(t) = \boxed{-9\,\mathrm{e}^{-0{,}2t}}$, soit [code]-9*exp(-0.2*t)[/code].`,
    r`**Étape 1 — Limite et division de l'écart.**
Comme $k > 0$, $\theta(t) \to \theta_m$ en $+\infty$ : A est vraie. Et $\theta\left(t+\frac{\ln 2}{k}\right) - \theta_m = \mathrm{e}^{-\ln 2}(\theta(t) - \theta_m) = \frac{1}{2}(\theta(t) - \theta_m)$ : B est vraie.

**Étape 2 — Équation différentielle vérifiée.**
$\theta'(t) = -k(\theta_0 - \theta_m)\mathrm{e}^{-kt} = -k(\theta(t) - \theta_m)$ : C est vraie.

**Étape 3 — Signe de l'écart.**
Si $\theta_0 > \theta_m$, alors $\theta(t) - \theta_m = (\theta_0 - \theta_m)\mathrm{e}^{-kt} > 0$ : D est fausse.

> **Conclusion.** La proposition A est vraie (« $\theta(t) \to \theta_m$ en $+\infty$. »), la proposition B est vraie (« L'écart à $\theta_m$ est divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps. ») et la proposition C est vraie (« $\theta$ est solution de $y' = -ky + k\theta_m$. ») ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la loi de refroidissement.**
Avec $\theta_m = 20$ et $\theta_0 = 100$, on a $\theta(t) = 20 + 80\,\mathrm{e}^{-kt}$.

**Étape 2 — Exploiter la température à $10$ minutes.**
$\theta(10) = 60$ donne $20 + 80\,\mathrm{e}^{-10k} = 60$, donc $80\,\mathrm{e}^{-10k} = 40$ et $\mathrm{e}^{-10k} = \frac{1}{2}$. L'écart à $20\,^\circ\text{C}$ est divisé par $2$ en $10$ minutes.

**Étape 3 — Résoudre $\theta(t) = 30$.**
$20 + 80\,\mathrm{e}^{-kt} = 30$ équivaut à $\mathrm{e}^{-kt} = \frac{10}{80} = \frac{1}{8} = \left(\frac{1}{2}\right)^3$. Comme chaque division par $2$ prend $10$ minutes, il faut $3 \times 10 = 30$ minutes.

**Étape 4 — Vérification.**
$\theta(30) = 20 + 80\,\mathrm{e}^{-30k} = 20 + 80\left(\frac{1}{2}\right)^3 = 20 + 10 = 30$.

> **Conclusion.** La température atteint $30\,^\circ\text{C}$ au bout de $\boxed{30}$ minutes.`,
    r`**Étape 1 — Traduire « écart divisé par $2$ ».**
L'écart vaut $\theta(t) - \theta_m = (\theta_0 - \theta_m)\mathrm{e}^{-kt}$. Il est divisé par $2$ quand $\mathrm{e}^{-kt} = \frac{1}{2}$, c'est-à-dire $-kt = \ln\frac{1}{2} = -\ln 2$, donc $t = \frac{\ln 2}{k}$.

**Étape 2 — Calculer pour $k = 0{,}05$.**
$t = \frac{\ln 2}{0{,}05} = 20\ln 2 \approx 20 \times 0{,}693 \approx 13{,}9$ minutes.

**Étape 3 — Écarter les distracteurs.**
B inverse $k$ et $\ln 2$ et propose l'équation incorrecte $1 - \mathrm{e}^{-kt} = \frac{1}{2}$, qui donnerait environ $28{,}9$ minutes. C donne $\frac{k}{\ln 2} \approx 0{,}07$, l'inverse de la bonne durée. D résout $\mathrm{e}^{-kt} = 0{,}05$, ce qui correspond à un écart réduit à $5\,\%$ et non à la moitié.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\ln 2}{0{,}05} = 20\ln 2 \approx 13{,}9$ minutes ».`,
    r`**Étape 1 — Écrire la loi de refroidissement.**
$\theta_m = 20$ et $\theta_0 = 70$, donc $\theta(t) = 20 + 50\,\mathrm{e}^{-kt}$.

**Étape 2 — Utiliser $\theta(8) = 45$.**
$20 + 50\,\mathrm{e}^{-8k} = 45$, donc $50\,\mathrm{e}^{-8k} = 25$, puis $\mathrm{e}^{-8k} = \frac{25}{50} = \frac{1}{2}$.

**Étape 3 — Isoler $k$.**
En prenant le logarithme népérien : $-8k = \ln\frac{1}{2} = -\ln 2$, d'où $k = \frac{\ln 2}{8}$.

**Étape 4 — Vérification numérique.**
$k = \frac{\ln 2}{8} \approx 0{,}0866\ \text{min}^{-1} > 0$, ce qui est cohérent avec un refroidissement.

> **Conclusion.** Le coefficient vaut $\boxed{\frac{\ln 2}{8}}$, soit [code]ln(2)/8[/code].`,
    r`**Étape 1 — Valeur initiale et température du milieu.**
$\theta(0) = 30 + 70 = 100$, donc A est vraie. Quand $t \to +\infty$, $\theta(t) \to 30$ : la température du milieu est $30\,^\circ\text{C}$, donc C est fausse.

**Étape 2 — Équation différentielle.**
$\theta'(t) = -7\,\mathrm{e}^{-0{,}1t}$ et $-0{,}1\,\theta(t) + 3 = -3 - 7\,\mathrm{e}^{-0{,}1t} + 3 = -7\,\mathrm{e}^{-0{,}1t}$ : B est vraie.

**Étape 3 — Durée pour diviser l'écart par $2$.**
L'écart est divisé par $2$ quand $\mathrm{e}^{-0{,}1t} = \frac{1}{2}$, soit $t = \frac{\ln 2}{0{,}1} = 10\ln 2$ : D est vraie.

> **Conclusion.** La proposition A est vraie (« $\theta(0) = 100$. »), la proposition B est vraie (« $\theta$ est solution de $y' = -0{,}1y + 3$. ») et la proposition D est vraie (« L'écart à la température du milieu est divisé par $2$ au bout de $10\ln 2$ minutes. ») ; la proposition C est fausse.`,
    r`**Étape 1 — Poser la loi.**
$\theta(t) = \theta_m + (90 - \theta_m)\mathrm{e}^{-kt}$. Posons $A = 90 - \theta_m$ et $q = \mathrm{e}^{-10k}$. Alors $Aq = 65 - \theta_m$ et $Aq^2 = 50 - \theta_m$.

**Étape 2 — Éliminer $A$ et $q$.**
En divisant : $q = \frac{50 - \theta_m}{65 - \theta_m}$, puis en reportant dans $Aq = 65 - \theta_m$ :
$$(90 - \theta_m)\frac{50 - \theta_m}{65 - \theta_m} = 65 - \theta_m.$$

**Étape 3 — Résoudre en $\theta_m$.**
Comme $\theta_m < 50$, on multiplie par $65 - \theta_m > 0$ : $(90 - \theta_m)(50 - \theta_m) = (65 - \theta_m)^2$, soit $4500 - 140\theta_m + \theta_m^2 = 4225 - 130\theta_m + \theta_m^2$. Ainsi $275 = 10\theta_m$, donc $\theta_m = 27{,}5$.

**Étape 4 — Vérifier.**
$A = 62{,}5$ et $q = \frac{37{,}5}{62{,}5} = 0{,}6$, donc $\theta(20) = 27{,}5 + 62{,}5 \times 0{,}36 = 50$.

> **Conclusion.** On obtient $\theta_m = \boxed{27{,}5}$ degrés Celsius.`,
    r`**Étape 1 — Écrire les deux températures.**
Avec $\theta_0 = 80$ et $\theta_m = 20$ : $\theta_A(t) = 20 + 60\,\mathrm{e}^{-0{,}2t}$ et $\theta_B(t) = 20 + 60\,\mathrm{e}^{-0{,}1t}$.

**Étape 2 — Comparer les températures.**
Pour $t > 0$, $-0{,}2t < -0{,}1t$, donc $\mathrm{e}^{-0{,}2t} < \mathrm{e}^{-0{,}1t}$ et $\theta_A(t) < \theta_B(t)$ : B est vraie.

**Étape 3 — Écarter les autres propositions.**
$\mathrm{e}^{-kt}$ ne s'annule jamais, donc la température n'atteint jamais exactement $20\,^\circ\text{C}$ en un temps fini : A est fausse. Plus $k$ est grand, plus la décroissance est rapide : A refroidit plus vite que B, C est fausse. Enfin, $\frac{\ln 2}{0{,}2} = 5\ln 2$ min pour A contre $\frac{\ln 2}{0{,}1} = 10\ln 2$ min pour B : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $t > 0$, la température du corps A est inférieure à celle du corps B. »`,
    r`**Étape 1 — Traduire les données en écarts.**
La pièce est à $20\,^\circ\text{C}$. Le corps passe de $80\,^\circ\text{C}$ à $50\,^\circ\text{C}$, donc son écart à $20\,^\circ\text{C}$ passe de $60$ à $30$ : il est divisé par $2$ en $12$ minutes.

**Étape 2 — Calculer $k$.**
Avec $\theta(t) = 20 + (\theta_0 - 20)\mathrm{e}^{-kt}$, on a $\mathrm{e}^{-12k} = \frac{1}{2}$, donc $k = \frac{\ln 2}{12}$ et la durée pour diviser l'écart par $2$ est $\frac{\ln 2}{k} = 12$ minutes.

**Étape 3 — Appliquer à la deuxième baisse.**
De $50\,^\circ\text{C}$ à $35\,^\circ\text{C}$, l'écart passe de $30$ à $15$ : il est encore divisé par $2$, ce qui demande à nouveau $\frac{\ln 2}{k} = 12$ minutes.

> **Conclusion.** Le corps met « 12 » minutes pour passer de $50\,^\circ\text{C}$ à $35\,^\circ\text{C}$.`,
    r`**Étape 1 — Résoudre l'équation homogène.**
L'équation $y' = -0{,}5y + 10$ est de la forme $y' = ay + b$ avec $a = -0{,}5$ et $b = 10$. La fonction constante $y_0 = -\frac{b}{a} = \frac{10}{0{,}5} = 20$ est une solution particulière.

**Étape 2 — Écrire la solution générale.**
Les solutions de $y' = -0{,}5y$ sont $C\,\mathrm{e}^{-0{,}5t}$, donc les solutions de l'équation sont $y(t) = 20 + C\,\mathrm{e}^{-0{,}5t}$, où $C$ est un réel.

**Étape 3 — Déterminer $C$ avec $y(0) = 4$.**
$y(0) = 20 + C = 4$, donc $C = -16$. Ainsi $y(t) = 20 - 16\,\mathrm{e}^{-0{,}5t}$.

**Étape 4 — Vérifier.**
$y(0) = 20 - 16 = 4$ et $y'(t) = 8\,\mathrm{e}^{-0{,}5t} = -0{,}5\bigl(20 - 16\,\mathrm{e}^{-0{,}5t}\bigr) + 10$. La condition et l'équation sont bien vérifiées.

> **Conclusion.** La solution cherchée est $y(t) = \boxed{20 - 16\,\mathrm{e}^{-0{,}5t}}$, soit [code]20-16*exp(-0.5*t)[/code].`,
    r`**Étape 1 — Résoudre l'équation.**
$\theta'(t) = -0{,}5\bigl(\theta(t) - 20\bigr)$ s'écrit $\theta' = -0{,}5\,\theta + 10$. La solution constante est $\theta = \frac{10}{0{,}5} = 20$, donc la solution générale est $\theta(t) = 20 + C\,\mathrm{e}^{-0{,}5t}$.

**Étape 2 — Utiliser $\theta(0) = 60$.**
$20 + C = 60$, donc $C = 40$ et $\theta(t) = 20 + 40\,\mathrm{e}^{-0{,}5t}$ : proposition D.

**Étape 3 — Écarter les distracteurs.**
B donne $\theta(0) = 20 - 40 = -20$, ce qui est faux. A ne contient pas $\theta_m = 20$ et ne vérifie pas l'équation. C donne $\theta(0) = 80 - 20 = 60$, mais $\theta'(t) = 10\,\mathrm{e}^{-0{,}5t}$ alors que $-0{,}5\bigl(\theta(t) - 20\bigr) = -30 + 10\,\mathrm{e}^{-0{,}5t}$ : C échoue.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta(t) = 20 + 40\,\mathrm{e}^{-0{,}5t}$ ».`,
    r`**Étape 1 — Déterminer $k$ et la limite.**
$\theta(t) = 20 + 160\,\mathrm{e}^{-kt}$. $\theta(20) = 100$ donne $160\,\mathrm{e}^{-20k} = 80$, soit $\mathrm{e}^{-20k} = \frac{1}{2}$ et $k = \frac{\ln 2}{20}$ : A est vraie. La limite est $20\,^\circ\text{C}$ : B est fausse.

**Étape 2 — Température à $60$ minutes.**
$\theta(60) = 20 + 160\,\mathrm{e}^{-60k} = 20 + 160 \times \left(\frac{1}{2}\right)^3 = 20 + 20 = 40$ : C est vraie.

**Étape 3 — Vitesse initiale.**
$\theta'(0) = -k(\theta_0 - \theta_m) = -160k = -160 \times \frac{\ln 2}{20} = -8\ln 2$ : D est vraie.

> **Conclusion.** La proposition A est vraie (« $k = \dfrac{\ln 2}{20}$. »), la proposition C est vraie (« Le rôti atteint $40\,^\circ\text{C}$ au bout de $60$ minutes. ») et la proposition D est vraie (« La vitesse initiale vaut $\theta'(0) = -8\ln 2\,^\circ\text{C}\cdot\text{min}^{-1}$. ») ; la proposition B est fausse.`,
    r`**Étape 1 — Écrire la loi de refroidissement.**
$\theta(t) = 25 + (\theta_0 - 25)\mathrm{e}^{-kt}$. Posons $D = \theta_0 - 25$ et $q = \mathrm{e}^{-5k}$. Les données donnent $Dq = 85 - 25 = 60$ et $Dq^2 = 55 - 25 = 30$.

**Étape 2 — Trouver $q$ puis $D$.**
En divisant la seconde égalité par la première : $q = \frac{Dq^2}{Dq} = \frac{30}{60} = \frac{1}{2}$. Alors $D = \frac{60}{q} = 120$.

**Étape 3 — Revenir à $\theta_0$.**
$\theta_0 = 25 + D = 25 + 120 = 145$.

**Étape 4 — Vérifier.**
$\theta(5) = 25 + 120 \times \frac{1}{2} = 85$ et $\theta(10) = 25 + 120 \times \frac{1}{4} = 55$ : les deux relevés sont retrouvés.

> **Conclusion.** La température initiale du liquide est $\theta_0 = \boxed{145}$ degrés Celsius.`,
    r`**Étape 1 — Traduire les données en écarts.**
La pièce est à $18\,^\circ\text{C}$. À $t = 0$, l'écart vaut $90 - 18 = 72$. À $t = 20$ minutes, il vaut $54 - 18 = 36$ : il a été divisé par $2$ en $20$ minutes. Ainsi $\mathrm{e}^{-20k} = \frac{1}{2}$, soit $k = \frac{\ln 2}{20}$.

**Étape 2 — Chercher l'instant où la température vaut $27\,^\circ\text{C}$.**
L'écart vaut alors $27 - 18 = 9 = \frac{72}{8} = 72 \times \left(\frac{1}{2}\right)^3$. Il faut donc $3$ fois $20$ minutes, soit $60$ minutes depuis le début.

**Étape 3 — Répondre à la question posée.**
La durée supplémentaire après les $20$ premières minutes est $60 - 20 = 40$ minutes : proposition C. A oublie une division par $2$ ; B se trompe (de $36$ à $9$, l'écart est divisé par $4$, soit $40$ minutes et non $30$) ; D donne la durée totale.

> **Conclusion.** La bonne réponse est la proposition C : « $40$ minutes. »`,
  ],
  "tle-equations-differentielles-modelisation-s3": [
    r`**Étape 1 — Reconnaître le modèle malthusien.**
La population vérifie $P'=aP$ avec $a=0{,}04>0$ et $t$ en années. Le temps de doublement est donc $T_2=\dfrac{\ln 2}{a}$, la durée au bout de laquelle la population est multipliée par $2$.
**Étape 2 — Calculer et écarter les distracteurs.**
On obtient
$$T_2=\frac{\ln 2}{0{,}04}=25\ln 2\approx 17{,}3\ \text{ans}.$$
La proposition A est le temps caractéristique $\tau=\frac{1}{a}=25$ ans (multiplication par $\mathrm{e}$, pas par $2$) ; la proposition B inverse numérateur et dénominateur ; la proposition D multiplie $a$ par $\ln 2$ au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition C : « $25\ln 2$ ans ».`,
    r`**Étape 1 — Identifier le taux d'accroissement.**
L'équation $P'=aP$ est vérifiée avec $a=0{,}025$, en $\mathrm{an}^{-1}$. Le temps caractéristique est par définition $\tau=\frac{1}{a}$.
**Étape 2 — Calculer.**
$$\tau=\frac{1}{0{,}025}=40.$$
Au bout de $40$ ans, la population est multipliée par $\mathrm{e}\approx 2{,}718$ ; ce n'est pas la durée de doublement, qui vaudrait $\frac{\ln 2}{0{,}025}\approx 27{,}7$ ans.
**Étape 3 — Vérifier.**
$P(40)=P_0\mathrm{e}^{0{,}025\times 40}=P_0\mathrm{e}^{1}=\mathrm{e}P_0$ : la population est bien multipliée par $\mathrm{e}$ au bout de $40$ ans.

> **Conclusion.** Le temps caractéristique vaut $\boxed{40}$ années.`,
    r`**Étape 1 — Relier le modèle à la fonction exponentielle.**
La solution de $P'=aP$ avec $P(0)=P_0$ est $P(t)=P_0\mathrm{e}^{at}$. C'est le produit de $P_0$ par la fonction exponentielle composée avec $t\mapsto at$, où $a>0$.
**Étape 2 — Conclure sur la nature de la croissance.**
Comme $a>0$, la fonction est strictement croissante et sa croissance est de type exponentiel : elle n'est ni linéaire ni polynomiale, et le taux d'accroissement instantané $P'/P=a$ reste constant. On qualifie donc cette croissance d'« exponentielle ».

> **Conclusion.** La réponse est « exponentielle ».`,
    r`**Étape 1 — Écrire la solution générale.**
Les solutions de $P'=0{,}03P$ sont les fonctions $P(t)=C\mathrm{e}^{0{,}03t}$ avec $C\in\mathbb{R}$.
**Étape 2 — Utiliser la condition initiale.**
On a $P(0)=1500$, donc $C\mathrm{e}^{0}=1500$, c'est-à-dire $C=1500$. Ainsi
$$P(t)=1500\,\mathrm{e}^{0{,}03t}.$$
**Étape 3 — Contrôler.**
En $t=0$, on retrouve $1500$ ; la dérivée vaut $P'(t)=1500\times 0{,}03\,\mathrm{e}^{0{,}03t}=0{,}03P(t)$ : l'équation est bien vérifiée.

> **Conclusion.** On obtient $\boxed{P(x)=1500\,\mathrm{e}^{0{,}03x}}$, soit [code]1500*exp(0.03*x)[/code].`,
    r`**Étape 1 — Traduire l'inégalité.**
La fonction $t\mapsto 5\,000\,\mathrm{e}^{0{,}02t}$ est strictement croissante car $0{,}02>0$. Pour $S=8\,000>5\,000$ :
$$P(t)\ge 8\,000 \iff \mathrm{e}^{0{,}02t}\ge \frac{8\,000}{5\,000}=1{,}6 \iff t\ge \frac{\ln 1{,}6}{0{,}02}.$$
**Étape 2 — Calculer et arrondir.**
On obtient $t\ge 50\ln 1{,}6$. Or $\ln 1{,}6\approx 0{,}47000$, donc $t\ge 23{,}500\ldots$, soit environ $23{,}5$ ans.
**Étape 3 — Vérifier.**
$P(23{,}5)=5\,000\,\mathrm{e}^{0{,}02\times 23{,}5}=5\,000\,\mathrm{e}^{0{,}47}\approx 5\,000\times 1{,}59999\approx 8\,000$ : le seuil est bien atteint au bout d'environ $23{,}5$ ans.

> **Conclusion.** Le seuil est atteint au bout de $\boxed{23.5}$ années (valeur exacte $50\ln 1{,}6$).`,
    r`**Étape 1 — Relier $a$ au facteur multiplicatif annuel.**
Dans le modèle continu, $P(t)=P_0\mathrm{e}^{0{,}02t}$, donc $P(t+1)=P_0\mathrm{e}^{0{,}02(t+1)}=\mathrm{e}^{0{,}02}P(t)$. En une année, la population est donc multipliée par $\mathrm{e}^{0{,}02}\approx 1{,}0202$.
**Étape 2 — Traduire en pourcentage.**
Une multiplication par $1{,}0202$ correspond à une augmentation d'environ $0{,}0202$, c'est-à-dire $2{,}02\,\%$. Le coefficient $a=0{,}02$ n'est donc pas le pourcentage exact : il s'en approche seulement pour de petites valeurs.
**Étape 3 — Écarter les distracteurs.**
A confond taux continu et pourcentage exact ; B oublie de multiplier par $100$ ; C se trompe d'un facteur $10$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « environ $2{,}02\,\%$ par an, car $\mathrm{e}^{0{,}02}\approx 1{,}0202$ ».`,
    r`**Étape 1 — Écrire la population.**
La solution avec $P(0)=2\,000$ est $P(t)=2\,000\,\mathrm{e}^{0{,}05t}$. Elle est strictement croissante sur $\mathbb{R}$.
**Étape 2 — Résoudre l'inéquation de seuil.**
Comme $S=6\,000>2\,000$ :
$$P(t)\ge 6\,000 \iff \mathrm{e}^{0{,}05t}\ge \frac{6\,000}{2\,000}=3 \iff 0{,}05t\ge \ln 3 \iff t\ge \frac{\ln 3}{0{,}05}=20\ln 3.$$
**Étape 3 — Vérifier.**
Pour $t=20\ln 3$, $P(t)=2\,000\,\mathrm{e}^{0{,}05\times 20\ln 3}=2\,000\,\mathrm{e}^{\ln 3}=6\,000$. Comme $P$ est croissante, le seuil est atteint à partir de $t_S=20\ln 3\approx 21{,}97$ ans.

> **Conclusion.** On obtient $t_S=\boxed{20\ln 3}$, soit [code]20*ln(3)[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La population est multipliée par $2$ lorsque $\mathrm{e}^{at}=2$, soit $at=\ln 2$, donc $t=\frac{\ln 2}{a}$ : A est vraie. Comme $a>0$, la fonction $t\mapsto P_0\mathrm{e}^{at}$ a pour dérivée $aP_0\mathrm{e}^{at}>0$ : elle est strictement croissante sur $\mathbb{R}$, B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Un taux discret de $2\,\%$ donne $P(t)=P_0\times 1{,}02^{t}=P_0\mathrm{e}^{t\ln 1{,}02}$, donc $a=\ln 1{,}02\approx 0{,}0198\ne 0{,}02$ : C est fausse. Enfin $\tau=\frac{1}{a}$ est la durée au bout de laquelle la population est multipliée par $\mathrm{e}$, et non par $2$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Identifier le taux continu.**
Le modèle discret $P(t)=P_0\times 1{,}04^{t}$ s'écrit $P(t)=P_0\mathrm{e}^{t\ln 1{,}04}$, ce qui correspond au modèle continu $P'=aP$ avec $a=\ln 1{,}04\approx 0{,}03922$.
**Étape 2 — Calculer le temps de doublement.**
La population double lorsque $\mathrm{e}^{at}=2$, donc
$$T_2=\frac{\ln 2}{a}=\frac{\ln 2}{\ln 1{,}04}\approx\frac{0{,}69315}{0{,}03922}\approx 17{,}673.$$
**Étape 3 — Arrondir et vérifier.**
Au dixième près, $T_2\approx 17{,}7$ ans. On vérifie que $1{,}04^{17{,}673}\approx 2$ : la population est bien doublée.

> **Conclusion.** La population double au bout de $\boxed{17.7}$ années (valeur exacte $\frac{\ln 2}{\ln 1{,}04}$).`,
    r`**Étape 1 — Traduire la loi de Newton.**
La vitesse de refroidissement est $\theta'(t)$ et l'écart à la température du milieu est $\theta(t)-20$. La proportionnalité de coefficient $k=0{,}05$ donne $\theta'(t)=-k(\theta(t)-20)$, le signe moins traduisant le refroidissement lorsque $\theta>20$.
**Étape 2 — Écarter les distracteurs.**
B oublie la température du milieu $\theta_m=20$ : la solution serait $C\mathrm{e}^{-0{,}05t}$, qui tend vers $0$ et non vers $20$. C utilise $\theta+20$ au lieu de $\theta-20$ ; D développe mal $-0{,}05(\theta-20)$, qui vaut $-0{,}05\theta+1$ et non $0{,}05\theta-20$.

> **Conclusion.** La bonne réponse est la proposition A : « $\theta'=-0{,}05(\theta-20)$ ».`,
    r`**Étape 1 — Déterminer le taux $a$.**
Le temps de doublement vérifie $T_2=\frac{\ln 2}{a}=12$, donc $a=\frac{\ln 2}{12}$. Avec $P(0)=3\,000$, la population s'écrit
$$P(t)=3\,000\,\mathrm{e}^{at}=3\,000\,\mathrm{e}^{\frac{\ln 2}{12}t}.$$
**Étape 2 — Vérifier le doublement.**
Pour $t=12$ : $P(12)=3\,000\,\mathrm{e}^{\ln 2}=3\,000\times 2=6\,000$. La population a bien doublé en $12$ ans.
**Étape 3 — Contrôler l'équation.**
Comme $P(t)=3\,000\times 2^{t/12}$, la dérivée vaut $P'(t)=aP(t)$ avec $a=\frac{\ln 2}{12}$ : le modèle est respecté.

> **Conclusion.** On obtient $\boxed{P(x)=3\,000\,\mathrm{e}^{\frac{\ln 2}{12}x}}$, soit [code]3000*exp(ln(2)*x/12)[/code].`,
    r`**Étape 1 — Résoudre l'équation de décroissance.**
Les solutions de $N'=-\lambda N$ sont $N(t)=N_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$. La fonction est strictement décroissante.
**Étape 2 — Chercher la durée de division par deux.**
On cherche $t$ tel que $N(t)=\frac{N_0}{2}$ :
$$N_0\mathrm{e}^{-\lambda t}=\frac{N_0}{2} \iff \mathrm{e}^{-\lambda t}=\frac{1}{2} \iff -\lambda t=-\ln 2 \iff t=\frac{\ln 2}{\lambda}.$$
Cette durée porte un nom : c'est la demi-vie, ou temps de demi-vie. Attention : avec $a=-\lambda<0$, la formule $\frac{\ln 2}{a}$ donnerait un nombre négatif, ce qui est impossible.

> **Conclusion.** La réponse est « demi-vie ».`,
    r`**Étape 1 — Comparer les taux continus.**
On a $P_B(t)=P_0\times 1{,}02^{t}=P_0\mathrm{e}^{t\ln 1{,}02}$. Or $\ln 1{,}02\approx 0{,}01980<0{,}02$, donc pour tout $t>0$, $\mathrm{e}^{0{,}02t}>\mathrm{e}^{t\ln 1{,}02}$ et $P_A(t)>P_B(t)$.
**Étape 2 — Comparer les temps de doublement.**
$T_A=\frac{\ln 2}{0{,}02}\approx 34{,}66$ ans et $T_B=\frac{\ln 2}{\ln 1{,}02}\approx 35{,}00$ ans : $A$ double donc légèrement plus tôt que $B$. La proposition B est vraie.
**Étape 3 — Écarter les distracteurs.**
A et C affirment à tort une égalité ou une inégalité inverse ; D oublie que $\mathrm{e}^{0{,}02}\ne 1{,}02$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $t>0$, $P_A(t)>P_B(t)$ et $A$ double plus tôt que $B$ ».`,
    r`**Étape 1 — Étudier les propositions A et C.**
On a $P(t)=P_0\mathrm{e}^{at}$. Pour $t=\tau=\frac{1}{a}$, $P(\tau)=P_0\mathrm{e}^{1}=\mathrm{e}P_0$ : la population est multipliée par $\mathrm{e}$, donc A est vraie et C est fausse (le doublement correspond à $\frac{\ln 2}{a}$).
**Étape 2 — Étudier la proposition B.**
Comme $a>0$, la fonction $P$ est strictement croissante. Pour $S>P_0$ :
$$P(t)\ge S \iff \mathrm{e}^{at}\ge\frac{S}{P_0} \iff t\ge\frac{1}{a}\ln\frac{S}{P_0}.$$
La proposition B est vraie.
**Étape 3 — Étudier la proposition D.**
Si $0<S<P_0$, alors $P(t)\ge P(0)=P_0>S$ pour tout $t\ge 0$ car $P$ est croissante : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la population.**
La solution de $P'=-0{,}03P$ avec $P(0)=8\,000$ est $P(t)=8\,000\,\mathrm{e}^{-0{,}03t}$. Comme $-0{,}03<0$, $P$ est strictement décroissante.
**Étape 2 — Résoudre l'inéquation en tenant compte du sens de variation.**
Pour $t\ge 0$ :
$$P(t)\le 5\,000 \iff \mathrm{e}^{-0{,}03t}\le\frac{5}{8} \iff -0{,}03t\le\ln\frac{5}{8} \iff t\ge\frac{\ln(8/5)}{0{,}03}.$$
Le sens de l'inégalité change lorsqu'on divise par $-0{,}03$.
**Étape 3 — Calculer et arrondir.**
$t\ge\frac{0{,}47000}{0{,}03}\approx 15{,}667$, donc au dixième près $t\approx 15{,}7$ ans. On vérifie : $8\,000\,\mathrm{e}^{-0{,}03\times 15{,}7}\approx 4\,995<5\,000$.

> **Conclusion.** La population passe sous le seuil au bout de $\boxed{15.7}$ années (valeur exacte $\frac{\ln(8/5)}{0{,}03}$).`,
    r`**Étape 1 — Écrire la population.**
Avec $P(0)=25\,000$, on a $P(t)=25\,000\,\mathrm{e}^{0{,}015t}$. La fonction est strictement croissante puisque $0{,}015>0$.
**Étape 2 — Résoudre le problème de seuil.**
Pour $S=40\,000>25\,000$ :
$$P(t)\ge 40\,000 \iff \mathrm{e}^{0{,}015t}\ge\frac{40\,000}{25\,000}=\frac{8}{5} \iff 0{,}015t\ge\ln\frac{8}{5} \iff t\ge\frac{\ln(8/5)}{0{,}015}.$$
**Étape 3 — Écarter les distracteurs.**
A multiplie par $0{,}015$ au lieu de diviser ; B donne le mauvais sens d'inégalité ; D utilise un logarithme discret $\ln 1{,}015$ qui ne correspond pas au modèle continu. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $t\ge \dfrac{\ln(8/5)}{0{,}015}$ ».`,
    r`**Étape 1 — Retrouver le taux $a$.**
Le temps caractéristique est $\tau=\frac{1}{a}=25$, donc $a=\frac{1}{25}=0{,}04$, en $\mathrm{an}^{-1}$. La population vérifie $P(t)=P_0\mathrm{e}^{0{,}04t}$.
**Étape 2 — Résoudre l'équation de multiplication.**
On cherche $t$ tel que $\mathrm{e}^{0{,}04t}=100$. Ainsi
$$0{,}04t=\ln 100 \iff t=\frac{\ln 100}{0{,}04}=25\ln 100=50\ln 10.$$
**Étape 3 — Calculer et arrondir.**
Or $\ln 10\approx 2{,}30259$, donc $t\approx 50\times 2{,}30259\approx 115{,}129$, soit $115{,}1$ ans au dixième près. On vérifie : $\mathrm{e}^{0{,}04\times 115{,}129}=\mathrm{e}^{4{,}605}\approx 100$.

> **Conclusion.** L'effectif est multiplié par $100$ au bout de $\boxed{115.1}$ années (valeur exacte $25\ln 100$).`,
    r`**Étape 1 — Vérifier A et C.**
Les solutions de $P'=-\lambda P$ sont $P(t)=P_0\mathrm{e}^{-\lambda t}$. La division par $2$ a lieu quand $\mathrm{e}^{-\lambda t}=\frac{1}{2}$, soit $t=\frac{\ln 2}{\lambda}$ : A est vraie. Avec $a<0$, on a $\lambda=-a>0$, donc la durée est $\frac{\ln 2}{-a}$, positive ; $\frac{\ln 2}{a}$ serait négatif : C est fausse.
**Étape 2 — Vérifier B et D.**
La loi de Newton est $\theta'=-k(\theta-\theta_m)$ : oublier $\theta_m$ fausse le modèle, B est fausse. Pour D, $\frac{1}{a}=\frac{1}{0{,}02}=50$ ans : la population est bien multipliée par $\mathrm{e}$, D est vraie.

> **Conclusion.** La proposition A est vraie et la proposition D est vraie ; la proposition B est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Déterminer $a$.**
On a $P(t)=P(0)\mathrm{e}^{at}=4\mathrm{e}^{at}$. La condition $P(10)=8$ donne $4\mathrm{e}^{10a}=8$, soit $\mathrm{e}^{10a}=2$, donc $10a=\ln 2$ et $a=\frac{\ln 2}{10}\approx 0{,}0693$.
**Étape 2 — Calculer $P(30)$.**
$$P(30)=4\mathrm{e}^{30a}=4\mathrm{e}^{3\ln 2}=4\times 2^{3}=4\times 8=32.$$
La proposition A est vraie. Elle est cohérente avec le fait que $P$ double tous les $10$ ans : en $30$ ans, soit $3$ décennies, $P$ est multipliée par $2^3=8$.
**Étape 3 — Écarter les distracteurs.**
B prend $a=0{,}2$ (rapport $P(10)/P(0)$) au lieu du logarithme ; C divise par $4$ seulement ; D inverse $a$ et $\ln 2$ et conclut à tort à une multiplication par $64$.

> **Conclusion.** La bonne réponse est la proposition A : « $a=\dfrac{\ln 2}{10}$ et $P(30)=32$ ».`,
    r`**Étape 1 — Exprimer chaque population.**
Pour $A$, $T_2=10$ donne $a_A=\frac{\ln 2}{10}$ et $P_A(x)=P_0\mathrm{e}^{\frac{\ln 2}{10}x}$. Pour $B$, $T_2=20$ donne $a_B=\frac{\ln 2}{20}$ et $P_B(x)=P_0\mathrm{e}^{\frac{\ln 2}{20}x}$.
**Étape 2 — Former le rapport.**
Les $P_0$ se simplifient :
$$\frac{P_A(x)}{P_B(x)}=\mathrm{e}^{\left(\frac{\ln 2}{10}-\frac{\ln 2}{20}\right)x}=\mathrm{e}^{\frac{\ln 2}{20}x}=2^{x/20}.$$
**Étape 3 — Contrôler.**
En $x=20$, le rapport vaut $2^{1}=2$ : $A$ a doublé deux fois (facteur $4$) et $B$ une fois (facteur $2$), le rapport vaut bien $4/2=2$. En $x=0$, le rapport vaut $1$.

> **Conclusion.** On obtient $\frac{P_A(x)}{P_B(x)}=\boxed{\mathrm{e}^{\frac{\ln 2}{20}x}}$, soit [code]exp(ln(2)*x/20)[/code].`,
  ],
  "tle-equations-differentielles-methodes-s0": [
    r`**Étape 1 — Remplacer $y$ par $f$ et $y'$ par $f'$.**
L'équation $y'-2y=0$ devient $f'(x)-2f(x)=0$. Pour que $f$ soit solution sur $\mathbb{R}$, cette égalité doit être vraie pour tout $x\in\mathbb{R}$.
**Étape 2 — Écarter les autres propositions.**
A échange $f$ et $f'$ ; B utilise $+2f(x)$ au lieu de $-2f(x)$ ; D ne vérifie l'égalité qu'en $x=0$, ce qui ne prouve rien pour tout $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x)-2f(x)=0$ pour tout $x\in\mathbb{R}$ ».`,
    r`**Étape 1 — Dériver la fonction.**
$f(x)=2\mathrm{e}^{3x}$ est de la forme $k\mathrm{e}^{u(x)}$ avec $k=2$ et $u(x)=3x$. Donc $f'(x)=2\times 3\mathrm{e}^{3x}=6\mathrm{e}^{3x}$.
**Étape 2 — Vérifier l'équation.**
Pour tout $x\in\mathbb{R}$,
$$f'(x)-3f(x)=6\mathrm{e}^{3x}-3\times 2\mathrm{e}^{3x}=6\mathrm{e}^{3x}-6\mathrm{e}^{3x}=0.$$
Ainsi $f$ est bien solution de $y'-3y=0$ sur $\mathbb{R}$.
**Étape 3 — Calculer $f'(0)$.**
$f'(0)=6\mathrm{e}^{3\times 0}=6\times 1=6$.

> **Conclusion.** On obtient $f'(0)=\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x)=\mathrm{e}^{2x}+1$ a pour dérivée $f'(x)=2\mathrm{e}^{2x}$, car la dérivée de la constante $1$ est nulle.
**Étape 2 — Remplacer dans l'équation.**
Pour tout $x\in\mathbb{R}$,
$$f'(x)-2f(x)=2\mathrm{e}^{2x}-2(\mathrm{e}^{2x}+1)=2\mathrm{e}^{2x}-2\mathrm{e}^{2x}-2=-2.$$
L'égalité $y'-2y=-2$ est donc vérifiée pour tout $x\in\mathbb{R}$.
**Étape 3 — Contrôler sur un exemple.**
En $x=0$, $f(0)=1+1=2$ et $f'(0)=2$, donc $f'(0)-2f(0)=2-4=-2$, ce qui confirme le calcul.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Tester les propositions A et B.**
Pour $f(x)=k\mathrm{e}^{-x}$, on a $f'(x)=-k\mathrm{e}^{-x}$, donc $f'(x)+f(x)=0$ pour tout réel $k$. Ainsi A ($k=3$) et B ($k=-2$) sont vraies.
**Étape 2 — Tester les propositions C et D.**
Pour $f(x)=\mathrm{e}^{x}$, $f'(x)+f(x)=2\mathrm{e}^{x}\neq 0$ : C est fausse. Pour $f(x)=x\mathrm{e}^{-x}$, la dérivée vaut $f'(x)=(1-x)\mathrm{e}^{-x}$, donc $f'(x)+f(x)=\mathrm{e}^{-x}\neq 0$ : D est fausse.
**Étape 3 — Conclure.**
Les seules fonctions proposées qui annulent $y'+y$ sont $3\mathrm{e}^{-x}$ et $-2\mathrm{e}^{-x}$.

> **Conclusion.** La proposition A est vraie (« $x\mapsto 3\mathrm{e}^{-x}$ »), la proposition B est vraie (« $x\mapsto -2\mathrm{e}^{-x}$ ») ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Dériver $f$.**
$f(x)=(x+2)\mathrm{e}^{-x}$ est un produit $uv$ avec $u(x)=x+2$, $u'(x)=1$, $v(x)=\mathrm{e}^{-x}$ et $v'(x)=-\mathrm{e}^{-x}$.
$$f'(x)=1\times\mathrm{e}^{-x}+(x+2)(-\mathrm{e}^{-x})=(-x-1)\mathrm{e}^{-x}.$$
**Étape 2 — Calculer $f'+f$.**
$$f'(x)+f(x)=(-x-1)\mathrm{e}^{-x}+(x+2)\mathrm{e}^{-x}=\mathrm{e}^{-x}.$$
Donc $f$ est solution de $y'+y=\mathrm{e}^{-x}$, proposition A.
**Étape 3 — Écarter les distracteurs.**
B donnerait $2\mathrm{e}^{-x}$ au lieu de $\mathrm{e}^{-x}$, C utilise $y'-y$ et D donnerait $(x+3)\mathrm{e}^{-x}$, ce qui ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $y'+y=\mathrm{e}^{-x}$ ».`,
    r`**Étape 1 — Dériver le produit.**
Avec $u(x)=x^2+3x$ et $v(x)=\mathrm{e}^{-x}$, on a $u'(x)=2x+3$ et $v'(x)=-\mathrm{e}^{-x}$. Donc
$$f'(x)=(2x+3)\mathrm{e}^{-x}-(x^2+3x)\mathrm{e}^{-x}=(-x^2-x+3)\mathrm{e}^{-x}.$$
**Étape 2 — Vérifier l'équation.**
$$f'(x)+f(x)=(-x^2-x+3+x^2+3x)\mathrm{e}^{-x}=(2x+3)\mathrm{e}^{-x}.$$
L'égalité est vraie pour tout $x\in\mathbb{R}$ : $f$ est solution de l'équation proposée.
**Étape 3 — Calculer $f'(0)$.**
$f'(0)=(-0^2-0+3)\mathrm{e}^{0}=3$.

> **Conclusion.** On obtient $f'(0)=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la condition initiale $y(0)=3$.**
Pour $x\mapsto k\mathrm{e}^{ax}$, la valeur en $0$ est $k$. Donc A, C et D donnent $3$, tandis que B donne $2$ : B est éliminée.
**Étape 2 — Vérifier l'équation $y'=2y$ pour A, C et D.**
Pour A, $f(x)=3\mathrm{e}^{-2x}$ donne $f'(x)=-6\mathrm{e}^{-2x}$ et $2f(x)=6\mathrm{e}^{-2x}$ : A est fausse. Pour C, $f'(x)=\frac{3}{2}\mathrm{e}^{x/2}\neq 6\mathrm{e}^{x/2}=2f(x)$ : C est fausse. Pour D, $f(x)=3\mathrm{e}^{2x}$ donne $f'(x)=6\mathrm{e}^{2x}=2f(x)$ : D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto 3\mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Dériver $f$.**
On écrit $f=uv$ avec $u(x)=x^2+2$, $u'(x)=2x$, $v(x)=\mathrm{e}^{-x}$ et $v'(x)=-\mathrm{e}^{-x}$.
$$f'(x)=2x\mathrm{e}^{-x}-(x^2+2)\mathrm{e}^{-x}=(-x^2+2x-2)\mathrm{e}^{-x}.$$
**Étape 2 — Vérifier l'équation.**
$$f'(x)+f(x)=(-x^2+2x-2)\mathrm{e}^{-x}+(x^2+2)\mathrm{e}^{-x}=2x\mathrm{e}^{-x}.$$
L'égalité vaut pour tout $x\in\mathbb{R}$.
**Étape 3 — Conclure.**
L'expression obtenue est $f'(x)=(-x^2+2x-2)\mathrm{e}^{-x}$.

> **Conclusion.** On obtient $f'(x)=\boxed{(-x^2+2x-2)\mathrm{e}^{-x}}$, soit [code](-x^2+2*x-2)*exp(-x)[/code].`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
$f(x)=x\mathrm{e}^{-x}$ donne $f'(x)=1\times\mathrm{e}^{-x}+x(-\mathrm{e}^{-x})=(1-x)\mathrm{e}^{-x}$ : la proposition A est vraie.
**Étape 2 — Vérifier l'équation.**
$$f'(x)+f(x)=(1-x)\mathrm{e}^{-x}+x\mathrm{e}^{-x}=\mathrm{e}^{-x}.$$
Donc B est vraie. Comme $\mathrm{e}^{-x}\neq 0$, $f'+f$ n'est jamais nul : C est fausse.
**Étape 3 — Contrôler la proposition D.**
$f(1)=1\times\mathrm{e}^{-1}=\mathrm{e}^{-1}$ et $f'(1)=(1-1)\mathrm{e}^{-1}=0$ : D est vraie.

> **Conclusion.** La proposition A est vraie (« $f'(x)=(1-x)\mathrm{e}^{-x}$ pour tout $x\in\mathbb{R}$. »), la proposition B est vraie (« $f$ est solution de $y'+y=\mathrm{e}^{-x}$ sur $\mathbb{R}$. ») et la proposition D est vraie (« $f(1)=\mathrm{e}^{-1}$ et $f'(1)=0$. ») ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $g'-g$.**
$g(x)=\mathrm{e}^{x}+x$ donne $g'(x)=\mathrm{e}^{x}+1$, donc
$$g'(x)-g(x)=(\mathrm{e}^{x}+1)-(\mathrm{e}^{x}+x)=1-x.$$
**Étape 2 — Tester les valeurs proposées.**
En $x=0$, $g'(0)-g(0)=1-0=1$ : l'égalité $y'-y=1$ est vraie, donc $x=0$ ne fournit pas de contre-exemple. En $x=1$, $g'(1)-g(1)=1-1=0\neq 1$ : l'égalité est fausse, $x=1$ est un contre-exemple.
**Étape 3 — Écarter C et D.**
Toute valeur ne convient pas puisque $x=0$ vérifie l'égalité ; $g$ n'est pas solution car l'égalité échoue en $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=1$ ».`,
    r`**Étape 1 — Dériver $f_a$.**
$f_a(x)=a\mathrm{e}^{2x}-x-1$ donne $f_a'(x)=2a\mathrm{e}^{2x}-1$.
**Étape 2 — Calculer $f_a'+f_a$.**
$$f_a'(x)+f_a(x)=2a\mathrm{e}^{2x}-1+a\mathrm{e}^{2x}-x-1=3a\mathrm{e}^{2x}-x-2.$$
**Étape 3 — Identifier $a$.**
On veut $3a\mathrm{e}^{2x}-x-2=12\mathrm{e}^{2x}-x-2$ pour tout $x\in\mathbb{R}$, donc $3a=12$, soit $a=4$.
**Étape 4 — Vérifier.**
Avec $a=4$, $f_4(x)=4\mathrm{e}^{2x}-x-1$ et $f_4'(x)+f_4(x)=12\mathrm{e}^{2x}-x-2$, l'égalité est bien vérifiée pour tout $x$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Dériver le quotient.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{\ln x}{x}$ est de la forme $\dfrac{u}{v}$ avec $u(x)=\ln x$, $u'(x)=\dfrac{1}{x}$, $v(x)=x$ et $v'(x)=1$. Donc
$$f'(x)=\frac{\frac{1}{x}\times x-\ln x\times 1}{x^2}=\frac{1-\ln x}{x^2}.$$
**Étape 2 — Vérifier l'équation.**
Pour tout $x>0$,
$$x^2f'(x)+xf(x)=x^2\times\frac{1-\ln x}{x^2}+x\times\frac{\ln x}{x}=1-\ln x+\ln x=1.$$
**Étape 3 — Conclure.**
La fonction $f$ est solution sur $]0\,;\,+\infty[$ et sa dérivée vaut $f'(x)=\dfrac{1-\ln x}{x^2}$.

> **Conclusion.** On obtient $f'(x)=\boxed{\dfrac{1-\ln x}{x^2}}$, soit [code](1-ln(x))/x^2[/code].`,
    r`**Étape 1 — Dériver $f$.**
Sur $]0\,;\,+\infty[$, $f(x)=x\ln x$ est un produit avec $u(x)=x$, $u'(x)=1$, $v(x)=\ln x$ et $v'(x)=\dfrac{1}{x}$. Donc
$$f'(x)=\ln x+x\times\frac{1}{x}=\ln x+1.$$
**Étape 2 — Vérifier l'équation.**
$$xf'(x)-f(x)=x(\ln x+1)-x\ln x=x\ln x+x-x\ln x=x.$$
L'égalité est vraie pour tout $x>0$ : $f$ est solution sur $]0\,;\,+\infty[$.
**Étape 3 — Calculer $f'(\mathrm{e})$.**
$f'(\mathrm{e})=\ln\mathrm{e}+1=1+1=2$.

> **Conclusion.** On obtient $f'(\mathrm{e})=\boxed{2}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $f(x)=x$, $f'(x)=1$, donc $xf'(x)+f(x)=x\times 1+x=2x$ pour tout $x>0$ : A convient.
**Étape 2 — Calculer pour B, C et D.**
Pour $f(x)=\ln x$, $xf'(x)+f(x)=1+\ln x$. Pour $f(x)=x^2$, $xf'(x)+f(x)=2x^2+x^2=3x^2$. Pour $f(x)=x\ln x$, $f'(x)=\ln x+1$ et $xf'(x)+f(x)=2x\ln x+x$.
**Étape 3 — Utiliser un contre-exemple.**
En $x=1$, ces trois expressions valent respectivement $1$, $3$ et $1$, toutes différentes de $2x=2$. B, C et D ne sont donc pas solutions.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto x$ ».`,
    r`**Étape 1 — Analyser A et B.**
Par définition, $f$ est solution sur $I$ si l'égalité est vraie pour tout $x\in I$ : A est vraie. Pour montrer que $f$ n'est pas solution, un seul $x\in I$ où l'égalité échoue suffit : B est vraie.
**Étape 2 — Réfuter C et D.**
Deux valeurs particulières ne prouvent pas une égalité pour tout $x$ : C est fausse. La condition initiale est une vérification supplémentaire qui ne remplace pas celle de l'équation : D est fausse.

> **Conclusion.** La proposition A est vraie (« Pour montrer que $f$ est solution sur un intervalle $I$, on vérifie l'égalité pour tout $x\in I$. ») et la proposition B est vraie (« Pour montrer que $f$ n'est pas solution sur $I$, il suffit de trouver une valeur de $x$ dans $I$ pour laquelle l'égalité est fausse. ») ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Dériver le produit.**
$f(x)=\mathrm{e}^{-x}\cos x$ est de la forme $uv$ avec $u(x)=\mathrm{e}^{-x}$, $u'(x)=-\mathrm{e}^{-x}$, $v(x)=\cos x$ et $v'(x)=-\sin x$. Donc
$$f'(x)=-\mathrm{e}^{-x}\cos x-\mathrm{e}^{-x}\sin x=-\mathrm{e}^{-x}(\cos x+\sin x).$$
**Étape 2 — Vérifier l'équation.**
$$f'(x)+f(x)=-\mathrm{e}^{-x}(\cos x+\sin x)+\mathrm{e}^{-x}\cos x=-\mathrm{e}^{-x}\sin x.$$
L'égalité est vraie pour tout $x\in\mathbb{R}$.
**Étape 3 — Conclure.**
L'expression de la dérivée est $f'(x)=-\mathrm{e}^{-x}(\cos x+\sin x)$.

> **Conclusion.** On obtient $f'(x)=\boxed{-\mathrm{e}^{-x}(\cos x+\sin x)}$, soit [code]-exp(-x)*(cos(x)+sin(x))[/code].`,
    r`**Étape 1 — Dériver $f$.**
Posons $u(x)=a\cos x+b\sin x$. Alors $u'(x)=-a\sin x+b\cos x$ et $f'(x)=\mathrm{e}^{-x}(u'(x)-u(x))$.
**Étape 2 — Calculer $f'+2f$.**
$$f'(x)+2f(x)=\mathrm{e}^{-x}(u'(x)+u(x))=\mathrm{e}^{-x}\left((a+b)\cos x+(b-a)\sin x\right).$$
**Étape 3 — Identifier les coefficients.**
L'égalité avec $10\mathrm{e}^{-x}\cos x$ pour tout $x$ donne, en $x=0$, $a+b=10$, et en $x=\frac{\pi}{2}$, $b-a=0$. Ainsi $a=b=5$, donc $b=5$. La réciproque est immédiate.

> **Conclusion.** La valeur de $b$ est $\boxed{5}$.`,
    r`**Étape 1 — Dériver une fonction de la forme $(ax+b)\mathrm{e}^{-x}$.**
Avec $u(x)=ax+b$, $u'(x)=a$ et $v(x)=\mathrm{e}^{-x}$, $v'(x)=-\mathrm{e}^{-x}$, on obtient
$$f'(x)=a\mathrm{e}^{-x}-(ax+b)\mathrm{e}^{-x}=(-ax+a-b)\mathrm{e}^{-x}.$$
**Étape 2 — Calculer $f'+f$ et comparer.**
$$f'(x)+f(x)=(-ax+a-b+ax+b)\mathrm{e}^{-x}=(a-b)\mathrm{e}^{-x}.$$
Pour que $f$ soit solution de $y'+y=x\mathrm{e}^{-x}$ sur $\mathbb{R}$, il faudrait que $a-b=x$ pour tout $x\in\mathbb{R}$.
**Étape 3 — Raisonner par l'absurde.**
En $x=0$, on obtient $a-b=0$ ; en $x=1$, on obtient $a-b=1$. Ces deux égalités sont contradictoires. Aucun couple $(a\,;\,b)$ ne convient.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $f'+f$.**
Avec $f(x)=(ax+b)\mathrm{e}^{-x}$, on a $f'(x)=a\mathrm{e}^{-x}-(ax+b)\mathrm{e}^{-x}=(-ax+a-b)\mathrm{e}^{-x}$. Donc
$$f'(x)+f(x)=(a-b)\mathrm{e}^{-x}.$$
**Étape 2 — Utiliser les deux conditions.**
L'égalité $f'+f=2\mathrm{e}^{-x}$ pour tout $x$ donne $a-b=2$. La condition $f(0)=3$ donne $b=3$, donc $a=5$.
**Étape 3 — Calculer $f(1)$ et écarter les distracteurs.**
Ainsi $f(x)=(5x+3)\mathrm{e}^{-x}$ et $f(1)=(5+3)\mathrm{e}^{-1}=\dfrac{8}{\mathrm{e}}$, proposition C. Les valeurs $\dfrac{8}{\mathrm{e}^2}$, $\dfrac{6}{\mathrm{e}}$ et $\dfrac{4}{\mathrm{e}}$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{8}{\mathrm{e}}$ ».`,
    r`**Étape 1 — Calculer $f'+f$.**
Posons $u(x)=ax^2+bx+c$. Alors $f(x)=u(x)\mathrm{e}^{-x}$ et $f'(x)=(u'(x)-u(x))\mathrm{e}^{-x}$. Donc
$$f'(x)+f(x)=u'(x)\mathrm{e}^{-x}=(2ax+b)\mathrm{e}^{-x}.$$
**Étape 2 — Identifier $a$ et $b$.**
On veut $(2ax+b)\mathrm{e}^{-x}=(4x+1)\mathrm{e}^{-x}$ pour tout $x\in\mathbb{R}$, donc $2a=4$ et $b=1$, soit $a=2$ et $b=1$.
**Étape 3 — Utiliser la condition $f(0)=f'(0)$.**
On a $f(0)=c$. D'autre part, $f'(x)=\left(-ax^2+(2a-b)x+(b-c)\right)\mathrm{e}^{-x}$, donc $f'(0)=b-c=1-c$. La condition $f(0)=f'(0)$ donne $c=1-c$, soit $c=\dfrac{1}{2}$.
**Étape 4 — Vérifier.**
Pour $f(x)=\left(2x^2+x+\dfrac{1}{2}\right)\mathrm{e}^{-x}$, on obtient $f'+f=(4x+1)\mathrm{e}^{-x}$, $f(0)=\dfrac{1}{2}$ et $f'(0)=\dfrac{1}{2}$.

> **Conclusion.** On obtient $f(x)=\boxed{\left(2x^2+x+\dfrac{1}{2}\right)\mathrm{e}^{-x}}$, soit [code](2*x^2+x+1/2)*exp(-x)[/code].`,
  ],
  "tle-equations-differentielles-methodes-s1": [
    r`**Étape 1 — Écrire la solution générale.**
Pour l'équation $y'=4y$, la solution générale est $y(x)=C\mathrm{e}^{4x}$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $y(0)=3$ donne $C\mathrm{e}^{0}=3$. Or $\mathrm{e}^{0}=1$, donc $C=3$. Ainsi $y(x)=3\mathrm{e}^{4x}$.

**Étape 3 — Vérifier et écarter les distracteurs.**
On a $y(0)=3$ et $y'(x)=12\mathrm{e}^{4x}=4y(x)$. La proposition A échange $3$ et $4$ ; C divise l'exposant par $4$ ; D multiplie $C$ par $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x)=3\mathrm{e}^{4x}$ ».`,
    r`**Étape 1 — Identifier la forme de la solution.**
L'équation $y'=5y$ est de la forme $y'=ay$ avec $a=5$. Sa solution générale est donc $y(x)=C\mathrm{e}^{5x}$.

**Étape 2 — Traduire la condition initiale.**
En $x=0$, on a $y(0)=C\mathrm{e}^{0}=C$. La condition $y(0)=-2$ impose donc $C=-2$.

**Étape 3 — Vérifier la solution obtenue.**
La fonction $y(x)=-2\mathrm{e}^{5x}$ vérifie $y(0)=-2$ et $y'(x)=-10\mathrm{e}^{5x}=5y(x)$. C'est bien l'unique solution.

> **Conclusion.** La constante vaut $\boxed{-2}$.`,
    r`**Étape 1 — Écrire la solution générale.**
Comme $y'=ay$, la solution générale est $y(x)=C\mathrm{e}^{ax}$, où $C$ est un réel.

**Étape 2 — Exploiter $y(x_0)=0$.**
La condition donne $C\mathrm{e}^{ax_0}=0$. Or $\mathrm{e}^{ax_0}>0$, donc $\mathrm{e}^{ax_0}\neq0$ et nécessairement $C=0$.

**Étape 3 — Conclure sur la fonction.**
Avec $C=0$, on obtient $y(x)=0\cdot\mathrm{e}^{ax}=0$ pour tout réel $x$ : la solution est bien la fonction nulle. L'unicité vient de l'unicité de $C$.

> **Conclusion.** La réponse est « oui » : l'unique solution vérifiant $y(x_0)=0$ est la fonction nulle.`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y'=3y$ est de la forme $y'=ay$ avec $a=3$. Sa solution générale est $y(x)=C\mathrm{e}^{3x}$.

**Étape 2 — Déterminer $C$.**
La condition $y(0)=-2$ donne $C\mathrm{e}^{0}=-2$, donc $C=-2$. On obtient
$$y(x)=-2\mathrm{e}^{3x}.$$

**Étape 3 — Vérifier.**
On a $y(0)=-2$ et $y'(x)=-6\mathrm{e}^{3x}=3\times(-2\mathrm{e}^{3x})=3y(x)$. La solution convient.

> **Conclusion.** La solution est $\boxed{-2\mathrm{e}^{3x}}$, soit [code]-2*exp(3*x)[/code].`,
    r`**Étape 1 — Chercher une solution particulière constante.**
Pour $y'=2y+6$, ici $a=2$ et $b=6$. Une solution particulière constante est $y_p=-\frac{b}{a}=-\frac{6}{2}=-3$.

**Étape 2 — Écrire la solution générale.**
Les solutions sont $y(x)=y_p+C\mathrm{e}^{2x}=-3+C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$ : c'est la proposition A.

**Étape 3 — Vérifier et écarter les distracteurs.**
En dérivant, $y'(x)=2C\mathrm{e}^{2x}$ et $2y(x)+6=-6+2C\mathrm{e}^{2x}+6=2C\mathrm{e}^{2x}$. B prend $+3$ ; C utilise $\mathrm{e}^{-2x}$ ; D oublie de diviser $b$ par $a$.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x)=-3+C\mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Trouver une solution particulière constante.**
Pour $y'=3y-6$, on a $a=3$ et $b=-6$. La solution particulière constante est $y_p=-\frac{b}{a}=-\frac{-6}{3}=2$.

**Étape 2 — Utiliser la condition initiale.**
La solution générale est $y(x)=2+C\mathrm{e}^{3x}$. La condition $y(0)=5$ donne $2+C=5$, soit $C=3$. Ainsi $y(x)=2+3\mathrm{e}^{3x}$.

**Étape 3 — Calculer $y(\ln 2)$.**
On a $\mathrm{e}^{3\ln 2}=\mathrm{e}^{\ln(2^3)}=\mathrm{e}^{\ln 8}=8$, donc
$$y(\ln 2)=2+3\times8=26.$$
On vérifie que $y'(x)=9\mathrm{e}^{3x}=3y(x)-6$.

> **Conclusion.** On obtient $y(\ln 2)=\boxed{26}$.`,
    r`**Étape 1 — Solution particulière et solution générale.**
Pour $y'=-y+4$, on a $a=-1$ et $b=4$. La solution particulière constante est $y_p=-\frac{4}{-1}=4$. Donc $y(x)=4+C\mathrm{e}^{-x}$.

**Étape 2 — Déterminer $C$ avec $y(0)=1$.**
On a $y(0)=4+C=1$, d'où $C=-3$. La solution cherchée est $y(x)=4-3\mathrm{e}^{-x}$, proposition D.

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour D, $y(0)=4-3=1$ et $y'(x)=3\mathrm{e}^{-x}=-y(x)+4$. A donne $y(0)=7$ ; C donne $y(0)=5$ ; B donne $y(0)=1$ mais $y'=-5\mathrm{e}^{-x}\neq-y+4$.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x)=4-3\mathrm{e}^{-x}$ ».`,
    r`**Étape 1 — Traduire la condition initiale.**
La solution générale de $y'=ay$ est $y(x)=C\mathrm{e}^{ax}$. La condition $y(x_0)=y_0$ donne $C\mathrm{e}^{ax_0}=y_0$, donc $C=y_0\mathrm{e}^{-ax_0}$ : A est vraie, B est fausse (mauvais signe dans l'exposant).

**Étape 2 — Réécrire la solution.**
En remplaçant $C$, on obtient $y(x)=y_0\mathrm{e}^{-ax_0}\mathrm{e}^{ax}=y_0\mathrm{e}^{a(x-x_0)}$ : C est vraie.

**Étape 3 — Traiter le cas $y_0=0$.**
Si $y_0=0$, alors $C=0$ et $y(x)=0$ pour tout réel $x$ : D est vraie.

> **Conclusion.** La proposition A est vraie (« $C=y_0\mathrm{e}^{-ax_0}$ »), la proposition C est vraie (« $y(x)=y_0\mathrm{e}^{a(x-x_0)}$ ») et la proposition D est vraie (« Si $y_0=0$, alors $y(x)=0$ pour tout réel $x$. ») ; la proposition B est fausse.`,
    r`**Étape 1 — Vérifier la solution particulière.**
On a $y_p'(x)=2$ et $-2y_p(x)+4x+2=-4x+4x+2=2$. Donc $y_p(x)=2x$ est bien une solution particulière de $y'=-2y+4x+2$.

**Étape 2 — Écrire la solution générale.**
Avec $a=-2$, les solutions sont $y(x)=2x+C\mathrm{e}^{-2x}$. La condition $y(1)=5$ donne $2+C\mathrm{e}^{-2}=5$, donc $C\mathrm{e}^{-2}=3$ et $C=3\mathrm{e}^{2}$ : proposition C.

**Étape 3 — Contrôler et écarter les distracteurs.**
Alors $y(1)=2+3\mathrm{e}^{2}\mathrm{e}^{-2}=5$. A utilise $\mathrm{e}^{-2}$ au lieu de $\mathrm{e}^{2}$ ; B oublie de retrancher $y_p(1)=2$ ; D confond $C$ avec $y_p(1)$.

> **Conclusion.** La bonne réponse est la proposition C : « $C=3\mathrm{e}^{2}$ ».`,
    r`**Étape 1 — Solution particulière et solution générale.**
Pour $y'=4y-8$, on a $a=4$ et $b=-8$. La solution particulière constante est $y_p=-\frac{-8}{4}=2$. Les solutions s'écrivent $y(x)=2+C\mathrm{e}^{4x}$.

**Étape 2 — Déterminer $C$.**
La condition $y(0)=1$ donne $2+C=1$, donc $C=-1$ et $y(x)=2-\mathrm{e}^{4x}$.

**Étape 3 — Calculer la valeur demandée.**
Pour $x=\frac{\ln 3}{4}$, on a $4x=\ln 3$, donc $\mathrm{e}^{4x}=\mathrm{e}^{\ln 3}=3$. Ainsi
$$y\left(\frac{\ln 3}{4}\right)=2-3=-1.$$
Vérification : $y'(x)=-4\mathrm{e}^{4x}$ et $4y(x)-8=8-4\mathrm{e}^{4x}-8=-4\mathrm{e}^{4x}$.

> **Conclusion.** On obtient $y\left(\frac{\ln 3}{4}\right)=\boxed{-1}$.`,
    r`**Étape 1 — Écrire la solution générale.**
Comme $y_p$ est une solution particulière de $y'=ay+f$ avec $a\neq0$, la solution générale est $y(x)=y_p(x)+C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$.

**Étape 2 — Appliquer la condition initiale.**
La condition $y(x_0)=y_p(x_0)$ donne $y_p(x_0)+C\mathrm{e}^{ax_0}=y_p(x_0)$, donc $C\mathrm{e}^{ax_0}=0$. Comme $\mathrm{e}^{ax_0}\neq0$, on obtient $C=0$.

**Étape 3 — Interpréter le résultat.**
Avec $C=0$, la solution est $y(x)=y_p(x)$ pour tout réel $x$ : la solution particulière est la solution qui coïncide avec elle-même en $x_0$.

> **Conclusion.** La constante vaut « 0 » : la solution vérifiant $y(x_0)=y_p(x_0)$ est $y=y_p$.`,
    r`**Étape 1 — Trouver la solution générale.**
Pour $y'=-2y+8$, la solution particulière constante est $y_p=-\frac{8}{-2}=4$. Donc $y(x)=4+C\mathrm{e}^{-2x}$.

**Étape 2 — Utiliser la condition $y(1)=3$.**
On a $y(1)=4+C\mathrm{e}^{-2}=3$, d'où $C\mathrm{e}^{-2}=-1$ et $C=-\mathrm{e}^{2}$. Ainsi
$$y(x)=4-\mathrm{e}^{2}\mathrm{e}^{-2x}=4-\mathrm{e}^{2-2x}.$$

**Étape 3 — Vérifier.**
On a $y(1)=4-\mathrm{e}^{0}=3$ et $y'(x)=2\mathrm{e}^{2-2x}=-2(4-\mathrm{e}^{2-2x})+8$. La solution convient.

> **Conclusion.** La solution est $\boxed{4-\mathrm{e}^{2-2x}}$, soit [code]4-exp(2-2*x)[/code].`,
    r`**Étape 1 — Vérifier la solution particulière et écrire la solution générale.**
On a $y_p'(x)=2$ et $-y_p(x)+2x-1=-(2x-3)+2x-1=2$. Donc $y_p$ est solution et $y(x)=2x-3+C\mathrm{e}^{-x}$.

**Étape 2 — Déterminer $C$ avec $y(1)=2$.**
On a $y(1)=2-3+C\mathrm{e}^{-1}=-1+C\mathrm{e}^{-1}=2$, donc $C\mathrm{e}^{-1}=3$ et $C=3\mathrm{e}$. Ainsi $y(x)=2x-3+3\mathrm{e}^{1-x}$.

**Étape 3 — Calculer $y(0)$ et contrôler.**
On obtient $y(0)=-3+3\mathrm{e}^{1}=3\mathrm{e}-3$. De plus $y(1)=-1+3\mathrm{e}^{0}=2$ : la condition initiale est bien respectée. B, C et D proviennent d'erreurs de signe ou d'une confusion entre $C$ et $y(0)$.

> **Conclusion.** La bonne réponse est la proposition A : « $3\mathrm{e}-3$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $y'=2y-4$, la solution particulière constante est $y_p=-\frac{-4}{2}=2$, donc $y(x)=2+C\mathrm{e}^{2x}$ : A est vraie.

**Étape 2 — Vérifier B et C.**
La condition $y(1)=0$ donne $0=2+C\mathrm{e}^{2}$, soit $C=-2\mathrm{e}^{-2}$ : B est vraie. Alors
$$y(x)=2-2\mathrm{e}^{-2}\mathrm{e}^{2x}=2-2\mathrm{e}^{2(x-1)},$$
donc C est vraie.

**Étape 3 — Vérifier D.**
La condition $y(0)=2$ donne $2+C=2$, soit $C=0$ et non $C=2$ : D est fausse.

> **Conclusion.** La proposition A est vraie (« La solution générale est $y(x)=2+C\mathrm{e}^{2x}$, où $C\in\mathbb{R}$. »), la proposition B est vraie (« La solution vérifiant $y(1)=0$ a pour constante $C=-2\mathrm{e}^{-2}$. ») et la proposition C est vraie (« La solution vérifiant $y(1)=0$ s'écrit $y(x)=2-2\mathrm{e}^{2(x-1)}$. ») ; la proposition D est fausse.`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
L'équation $\theta'=-0{,}5\theta+2$ a pour solution particulière constante $\theta_p=-\frac{2}{-0{,}5}=4$. Donc $\theta(t)=4+C\mathrm{e}^{-0{,}5t}$.

**Étape 2 — Utiliser $\theta(0)=0$.**
On a $\theta(0)=4+C=0$, donc $C=-4$ et $\theta(t)=4-4\mathrm{e}^{-0{,}5t}$.

**Étape 3 — Résoudre $\theta(t)=3$.**
$$3=4-4\mathrm{e}^{-0{,}5t}\iff \mathrm{e}^{-0{,}5t}=\frac{1}{4}.$$
En passant au logarithme, $-0{,}5t=-\ln 4$, donc $t=2\ln 4=4\ln 2\approx2{,}7726$. L'arrondi au centième est $2{,}77$.

> **Conclusion.** La température atteint $3$ degrés au bout de $\boxed{2{,}77}$ minutes (valeur exacte $4\ln 2$).`,
    r`**Étape 1 — Vérifier la solution particulière.**
Pour $y_p(x)=x^2+x$, on a $y_p'(x)=2x+1$ et
$$2y_p(x)-2x^2+1=2x^2+2x-2x^2+1=2x+1.$$
Donc $y_p$ est bien une solution particulière de $(E)$.

**Étape 2 — Écrire la solution générale.**
Avec $a=2$, toute solution s'écrit $y(x)=x^2+x+C\mathrm{e}^{2x}$.

**Étape 3 — Déterminer $C$ avec $y(1)=3$.**
On a $y(1)=1+1+C\mathrm{e}^{2}=2+C\mathrm{e}^{2}=3$, donc $C\mathrm{e}^{2}=1$ et $C=\mathrm{e}^{-2}$. Ainsi
$$y(x)=x^2+x+\mathrm{e}^{-2}\mathrm{e}^{2x}=x^2+x+\mathrm{e}^{2x-2}.$$

**Étape 4 — Vérifier.**
On a $y(1)=2+1=3$ et $y'(x)=2x+1+2\mathrm{e}^{2x-2}=2y(x)-2x^2+1$.

> **Conclusion.** La solution est $\boxed{x^2+x+\mathrm{e}^{2x-2}}$, soit [code]x^2+x+exp(2*x-2)[/code].`,
    r`**Étape 1 — Résoudre et vérifier A.**
Pour $\lambda\neq0$, la solution particulière constante est $-2$, donc $y_\lambda(x)=-2+C\mathrm{e}^{\lambda x}$ et $y_\lambda(0)=1$ donne $C=3$. Pour $\lambda=0$, $y'=0$ et $y_0(0)=1$ donnent $y_0(x)=1=-2+3\mathrm{e}^{0}$. A est vraie.

**Étape 2 — Vérifier B, C et D.**
Pour $\lambda=0$, $y_0$ est constante ; pour $\lambda\neq0$, $y_\lambda'=3\lambda\mathrm{e}^{\lambda x}\neq0$ : B est vraie. De plus $y_{-2}(-1)=-2+3\mathrm{e}^{2}\neq-2+3\mathrm{e}^{-2}$ : C est fausse. Enfin $y_2'=6\mathrm{e}^{2x}>0$, donc $y_2$ est croissante : D est fausse.

> **Conclusion.** La proposition A est vraie (« Pour tout réel $\lambda$, $y_\lambda(x)=-2+3\mathrm{e}^{\lambda x}$. ») et la proposition B est vraie (« $y_\lambda$ est constante si et seulement si $\lambda=0$. ») ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Écrire la solution générale en fonction de $b$.**
Ici $a=-2\neq0$. La solution particulière constante est $y_p=-\frac{b}{a}=\frac{b}{2}$. Donc
$$y(x)=\frac{b}{2}+C\mathrm{e}^{-2x}.$$

**Étape 2 — Utiliser $y(0)=1$.**
On a $1=\frac{b}{2}+C$, donc $C=1-\frac{b}{2}$ et $y(x)=\frac{b}{2}+\left(1-\frac{b}{2}\right)\mathrm{e}^{-2x}$.

**Étape 3 — Utiliser $y(\ln 2)=4$.**
Comme $\mathrm{e}^{-2\ln 2}=\mathrm{e}^{\ln(1/4)}=\frac{1}{4}$,
$$4=\frac{b}{2}+\frac{1}{4}\left(1-\frac{b}{2}\right)=\frac{1}{4}+\frac{3b}{8}.$$
Ainsi $\frac{3b}{8}=\frac{15}{4}$, d'où $b=10$.

**Étape 4 — Vérifier.**
Pour $b=10$, $y(x)=5-4\mathrm{e}^{-2x}$ : $y(0)=1$, $y(\ln 2)=5-1=4$ et $y'=8\mathrm{e}^{-2x}=-2y+10$.

> **Conclusion.** Le paramètre vaut $\boxed{10}$.`,
    r`**Étape 1 — Vérifier la solution particulière.**
Pour $y_p(x)=2x+1$, on a $y_p'(x)=2$ et $2y_p(x)-4x=4x+2-4x=2$. Donc $y_p$ est bien solution de $y'=2y-4x$.

**Étape 2 — Déterminer la constante $C$.**
La solution générale est $y(x)=2x+1+C\mathrm{e}^{2x}$. La condition $y(0)=3$ donne $1+C=3$, donc $C=2$. Ainsi $y(x)=2x+1+2\mathrm{e}^{2x}$.

**Étape 3 — Calculer $y(\ln 2)$.**
On a $\mathrm{e}^{2\ln 2}=\mathrm{e}^{\ln 4}=4$, donc
$$y(\ln 2)=2\ln 2+1+2\times4=9+2\ln 2.$$
Les propositions A, B et C correspondent à $C=1$, à un oubli du facteur $2$ ou à $C=3$.

> **Conclusion.** La bonne réponse est la proposition D : « $9+2\ln 2$ ».`,
    r`**Étape 1 — Trouver la solution particulière.**
Posons $y_p(x)=ax^2+bx+c$, donc $y_p'(x)=2ax+b$. Or
$$-2y_p(x)+4x^2-2x+1=(-2a+4)x^2+(-2b-2)x+(1-2c).$$
En identifiant avec $2ax+b$ : le coefficient de $x^2$ donne $a=2$, celui de $x$ donne $-2b-2=4$ donc $b=-3$, et le terme constant donne $1-2c=-3$ donc $c=2$. Ainsi $y_p(x)=2x^2-3x+2$.

**Étape 2 — Déterminer la constante $C$.**
La solution générale est $y(x)=2x^2-3x+2+C\mathrm{e}^{-2x}$. La condition $y(1)=3$ donne $1+C\mathrm{e}^{-2}=3$, donc $C\mathrm{e}^{-2}=2$ et $C=2\mathrm{e}^{2}$. Ainsi
$$y(x)=2x^2-3x+2+2\mathrm{e}^{2}\mathrm{e}^{-2x}=2x^2-3x+2+2\mathrm{e}^{2-2x}.$$
On vérifie que $y(1)=3$ et que $y'=4x-3-4\mathrm{e}^{2-2x}=-2y+4x^2-2x+1$.

> **Conclusion.** La solution est $\boxed{2x^2-3x+2+2\mathrm{e}^{2-2x}}$, soit [code]2*x^2-3*x+2+2*exp(2-2*x)[/code].`,
  ],
  "tle-equations-differentielles-methodes-s2": [
    r`**Étape 1 — Dériver le produit $z(x) = y(x)\mathrm{e}^{-ax}$.**
On pose $z(x) = y(x)\mathrm{e}^{-ax}$. Par la formule de la dérivée d'un produit :
$$z'(x) = y'(x)\mathrm{e}^{-ax} + y(x)\left(-a\mathrm{e}^{-ax}\right) = \bigl(y'(x) - ay(x)\bigr)\mathrm{e}^{-ax}.$$
Comme $y' = ay + f$, on a $y' - ay = f$, donc $z'(x) = f(x)\mathrm{e}^{-ax}$.

**Étape 2 — Écarter les autres propositions.**
Avec la proposition A, on obtient $z'(x) = \bigl(y'(x) + ay(x)\bigr)\mathrm{e}^{ax}$, où $ay$ ne disparaît pas. La proposition C ne simplifie pas $y' - ay$. La proposition D est le principe de la translation, valable seulement si $f$ est constante.

**Étape 3 — Contrôler sur un exemple.**
Pour $y' = 2y + \mathrm{e}^{2x}$, le choix $z = y\mathrm{e}^{-2x}$ donne $z' = 1 = f(x)\mathrm{e}^{-2x}$.

> **Conclusion.** La bonne réponse est la proposition B : « $z(x) = y(x)\mathrm{e}^{-ax}$ ».`,
    r`**Étape 1 — Traduire la condition initiale sur $z$.**
On a $z = y + 2$, donc $y = z - 2$ et $z(0) = y(0) + 2 = 3 + 2 = 5$.

**Étape 2 — Utiliser la forme générale de $z$.**
L'équation $z' = 5z$ a pour solutions $z(x) = C\mathrm{e}^{5x}$. En $x = 0$ :
$$z(0) = C\mathrm{e}^{0} = C.$$
Donc $C = 5$, et $z(x) = 5\mathrm{e}^{5x}$.

**Étape 3 — Revenir à $y$ et vérifier.**
On obtient $y(x) = z(x) - 2 = 5\mathrm{e}^{5x} - 2$. Vérification : $y'(x) = 25\mathrm{e}^{5x}$ et $5y(x) + 10 = 25\mathrm{e}^{5x} - 10 + 10 = 25\mathrm{e}^{5x}$. De plus $y(0) = 5 - 2 = 3$.

> **Conclusion.** La constante vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer $z'$.**
Pour $z(x) = y(x)\mathrm{e}^{-4x}$, la règle du produit donne
$$z'(x) = \bigl(y'(x) - 4y(x)\bigr)\mathrm{e}^{-4x} = \mathrm{e}^{4x}\mathrm{e}^{-4x} = 1.$$

**Étape 2 — Intégrer puis utiliser la condition initiale.**
Donc $z(x) = x + C$, d'où $y(x) = z(x)\mathrm{e}^{4x} = (x + C)\mathrm{e}^{4x}$. La condition $y(0) = 3$ donne $C\mathrm{e}^{0} = 3$, soit $C = 3$. Ainsi $y(x) = (x + 3)\mathrm{e}^{4x}$.

**Étape 3 — Vérifier.**
On a $y'(x) = \mathrm{e}^{4x} + 4(x + 3)\mathrm{e}^{4x} = (4x + 13)\mathrm{e}^{4x}$ et $4y(x) + \mathrm{e}^{4x} = (4x + 12)\mathrm{e}^{4x} + \mathrm{e}^{4x} = (4x + 13)\mathrm{e}^{4x}$.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{(x+3)\mathrm{e}^{4x}}$, soit [code](x+3)*exp(4*x)[/code].`,
    r`**Étape 1 — Exprimer $z'$ en fonction de $z$.**
Comme $z = y + c$, on a $y = z - c$ et $z' = y'$. En remplaçant dans l'équation :
$$z' = y' = -4y + 12 = -4(z - c) + 12 = -4z + 4c + 12.$$

**Étape 2 — Imposer l'équation $z' = -4z$.**
Pour que $z' = -4z$ pour toute solution, il faut et il suffit que le terme constant soit nul : $4c + 12 = 0$, soit $c = -3$. On retrouve la formule $c = \frac{b}{a} = \frac{12}{-4} = -3$.

**Étape 3 — Vérifier.**
Avec $c = -3$, on pose $z = y - 3$, donc $y = z + 3$. L'équation $z' = -4z$ donne $z = C\mathrm{e}^{-4x}$ et $y = C\mathrm{e}^{-4x} + 3$. En effet $y' = -4C\mathrm{e}^{-4x}$ et $-4y + 12 = -4C\mathrm{e}^{-4x} - 12 + 12 = -4C\mathrm{e}^{-4x}$.

> **Conclusion.** La valeur cherchée est « -3 ».`,
    r`**Étape 1 — Appliquer la translation.**
Ici $a = -2$ et $b = 6$, donc $\frac{b}{a} = \frac{6}{-2} = -3$. On pose $z = y + \frac{b}{a} = y - 3$, c'est-à-dire $y = z + 3$. Alors
$$z' = y' = -2y + 6 = -2(z + 3) + 6 = -2z.$$

**Étape 2 — Résoudre en $z$ puis revenir à $y$.**
Les solutions de $z' = -2z$ sont $z(x) = C\mathrm{e}^{-2x}$, avec $C \in \mathbb{R}$. Donc $y(x) = z(x) + 3 = C\mathrm{e}^{-2x} + 3$.

**Étape 3 — Écarter les distracteurs et vérifier.**
A propose $z = y + 3$, qui donne $z' = -2z + 12$ et non $-2z$, avec en plus une constante $-3$ erronée. B oublie de diviser $b$ par $a$ et C utilise le mauvais signe dans l'exponentielle. Pour D : $y' = -2C\mathrm{e}^{-2x}$ et $-2y + 6 = -2C\mathrm{e}^{-2x} - 6 + 6 = -2C\mathrm{e}^{-2x}$.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x) = C\mathrm{e}^{-2x} + 3$ ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $z = y + \frac{b}{a}$, on a $y = z - \frac{b}{a}$, donc $z' = y' = a\left(z - \frac{b}{a}\right) + b = az - b + b = az$ : A est vraie. Pour $z(x) = y(x)\mathrm{e}^{-ax}$, on a $z'(x) = \bigl(y'(x) - ay(x)\bigr)\mathrm{e}^{-ax} = f(x)\mathrm{e}^{-ax}$ : C est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Avec $z(x) = y(x)\mathrm{e}^{ax}$, on obtient $z'(x) = \bigl(y'(x) + ay(x)\bigr)\mathrm{e}^{ax} = \bigl(2ay(x) + f(x)\bigr)\mathrm{e}^{ax}$, où $ay$ ne disparaît pas : B est fausse. Une solution constante $y = k$ vérifie $0 = ak + b$, donc $k = -\frac{b}{a}$ est l'unique solution constante : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Trouver l'équation vérifiée par $z$.**
On a $z = y + 2$, donc $y = z - 2$ et $z' = y' = 3(z - 2) + 6 = 3z$. Les solutions sont donc $z(x) = C\mathrm{e}^{3x}$.

**Étape 2 — Déterminer $C$ avec la condition initiale.**
Comme $z(0) = y(0) + 2 = 1 + 2 = 3$ et $z(0) = C\mathrm{e}^{0} = C$, on obtient $C = 3$. Ainsi $z(x) = 3\mathrm{e}^{3x}$ pour tout réel $x$.

**Étape 3 — Calculer $z(\ln 2)$.**
On sait que $\mathrm{e}^{3\ln 2} = \left(\mathrm{e}^{\ln 2}\right)^3 = 2^3 = 8$. Donc
$$z(\ln 2) = 3\mathrm{e}^{3\ln 2} = 3 \times 8 = 24.$$

> **Conclusion.** On obtient $z(\ln 2) = \boxed{24}$.`,
    r`**Étape 1 — Établir l'équation en $z$.**
Pour $z(x) = y(x)\mathrm{e}^{x}$, on a
$$z'(x) = \bigl(y'(x) + y(x)\bigr)\mathrm{e}^{x} = \mathrm{e}^{x}\mathrm{e}^{x} = \mathrm{e}^{2x}.$$

**Étape 2 — Intégrer et utiliser $y(0) = 1$.**
Une primitive de $\mathrm{e}^{2x}$ est $\frac{1}{2}\mathrm{e}^{2x}$, donc $z(x) = \frac{1}{2}\mathrm{e}^{2x} + C$. Or $z(0) = y(0) = 1$, donc $C = \frac{1}{2}$ et $z(x) = \frac{1}{2}(\mathrm{e}^{2x} + 1)$.

**Étape 3 — Revenir à $y$ et vérifier.**
$y(x) = z(x)\mathrm{e}^{-x} = \frac{1}{2}(\mathrm{e}^{x} + \mathrm{e}^{-x})$. Vérification : $y'(x) = \frac{1}{2}(\mathrm{e}^{x} - \mathrm{e}^{-x})$ et $-y(x) + \mathrm{e}^{x} = \frac{1}{2}(\mathrm{e}^{x} - \mathrm{e}^{-x})$. De plus $y(0) = 1$.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{\frac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{2}}$, soit [code](exp(x)+exp(-x))/2[/code].`,
    r`**Étape 1 — Résoudre l'équation sans condition initiale.**
On pose $z = y + \frac{1}{3}$, donc $y = z - \frac{1}{3}$. Alors $z' = y' = 3\left(z - \frac{1}{3}\right) + 1 = 3z$. Ainsi $z(x) = C\mathrm{e}^{3x}$ et
$$y(x) = C\mathrm{e}^{3x} - \frac{1}{3}.$$

**Étape 2 — Déterminer $C$.**
La condition $y(0) = \frac{2}{3}$ donne $C - \frac{1}{3} = \frac{2}{3}$, soit $C = 1$. Donc $y(x) = \mathrm{e}^{3x} - \frac{1}{3}$.

**Étape 3 — Écarter les distracteurs et vérifier.**
B et D prennent $C = y(0) = \frac{2}{3}$ en oubliant le décalage : B donne $y(0) = \frac{1}{3}$ et D donne $y(0) = 1$, au lieu de $\frac{2}{3}$. C a le signe opposé pour la solution constante. Pour A : $y' = 3\mathrm{e}^{3x} = 3y + 1$ et $y(0) = \frac{2}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x) = \mathrm{e}^{3x} - \frac{1}{3}$ ».`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
On pose $z = f - 3$, donc $f = z + 3$. Alors $z' = f' = -f + 3 = -(z + 3) + 3 = -z$. Ainsi $z(x) = C\mathrm{e}^{-x}$. La condition $f(0) = 1$ donne $z(0) = 1 - 3 = -2$, donc $C = -2$ et $f(x) = 3 - 2\mathrm{e}^{-x}$.

**Étape 2 — Résoudre $f(x) = 2$.**
$$3 - 2\mathrm{e}^{-x} = 2 \iff 2\mathrm{e}^{-x} = 1 \iff \mathrm{e}^{-x} = \frac{1}{2} \iff -x = -\ln 2 \iff x = \ln 2.$$

**Étape 3 — Donner l'arrondi demandé.**
À la calculatrice, $\ln 2 \approx 0{,}693147$, donc l'arrondi au millième est $0{,}693$. Vérification : $f(\ln 2) = 3 - 2 \times \frac{1}{2} = 2$.

> **Conclusion.** La solution de $f(x) = 2$ est $x = \ln 2 \approx \boxed{0.693}$.`,
    r`**Étape 1 — Choisir le changement de fonction.**
Ici $a = -2$ et $f(x) = \mathrm{e}^{x}$. On pose $z(x) = y(x)\mathrm{e}^{2x}$, d'où
$$z'(x) = \bigl(y'(x) + 2y(x)\bigr)\mathrm{e}^{2x} = \mathrm{e}^{x}\mathrm{e}^{2x} = \mathrm{e}^{3x}.$$

**Étape 2 — Intégrer et déterminer la constante.**
Une primitive de $\mathrm{e}^{3x}$ est $\frac{1}{3}\mathrm{e}^{3x}$, donc $z(x) = \frac{1}{3}\mathrm{e}^{3x} + C$ et $y(x) = \frac{1}{3}\mathrm{e}^{x} + C\mathrm{e}^{-2x}$. La condition $y(0) = 0$ donne $C = -\frac{1}{3}$, d'où $y(x) = \frac{1}{3}(\mathrm{e}^{x} - \mathrm{e}^{-2x})$.

**Étape 3 — Vérifier.**
$y'(x) = \frac{1}{3}\mathrm{e}^{x} + \frac{2}{3}\mathrm{e}^{-2x} = -2y(x) + \mathrm{e}^{x}$, et $y(0) = 0$.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{\frac{\mathrm{e}^{x} - \mathrm{e}^{-2x}}{3}}$, soit [code](exp(x)-exp(-2*x))/3[/code].`,
    r`**Étape 1 — Résoudre l'équation.**
On pose $z = y + 1$, donc $y = z - 1$. Alors $z' = y' = y + 1 = z$, d'où $z(x) = C\mathrm{e}^{x}$ et $f(x) = C\mathrm{e}^{x} - 1$.

**Étape 2 — Utiliser la condition initiale.**
La condition $f(0) = -1$ donne $C\mathrm{e}^{0} - 1 = -1$, soit $C = 0$. Ainsi $f(x) = -1$ pour tout réel $x$.

**Étape 3 — Étudier les variations.**
La fonction $f$ est constante, donc $f'(x) = 0$ pour tout réel $x$ : elle n'est pas strictement croissante. On vérifie que $f$ est bien solution : $f'(x) = 0$ et $f(x) + 1 = -1 + 1 = 0$.

> **Conclusion.** La réponse est « non » : $f$ est constante sur $\mathbb{R}$.`,
    r`**Étape 1 — Appliquer la translation $z = y + \frac{b}{a}$.**
Ici $a = 2$ et $b = 1$, donc $\frac{b}{a} = \frac{1}{2}$. On pose $z = y + \frac{1}{2}$, soit $y = z - \frac{1}{2}$. Alors
$$z' = y' = 2\left(z - \frac{1}{2}\right) + 1 = 2z.$$
Ainsi $y(x) = C\mathrm{e}^{2x} - \frac{1}{2}$, ce qui correspond à C.

**Étape 2 — Écarter les distracteurs.**
A inverse le signe du décalage : avec $z = y - \frac{1}{2}$, on obtient $z' = 2z + 2$ et non $2z$. B est fausse car pour $y = 1$, $y' = 0$ tandis que $2y + 1 = 3$. D est fausse car pour $y = -1$, $2y + 1 = -1 \neq 0$.

**Étape 3 — Vérifier la solution trouvée.**
Pour $y(x) = C\mathrm{e}^{2x} - \frac{1}{2}$, on a $y'(x) = 2C\mathrm{e}^{2x} = 2y(x) + 1$.

> **Conclusion.** La bonne réponse est la proposition C : « En posant $z = y + \frac{1}{2}$, on obtient $z' = 2z$, donc $y(x) = C\mathrm{e}^{2x} - \frac{1}{2}$. »`,
    r`**Étape 1 — Déterminer $f$.**
On pose $z = f - 2$, donc $f = z + 2$. Alors $z' = f' = 2(z + 2) - 4 = 2z$. Donc $z(x) = C\mathrm{e}^{2x}$ et $f(x) = C\mathrm{e}^{2x} + 2$. La condition $f(0) = 1$ donne $C = -1$, d'où $f(x) = 2 - \mathrm{e}^{2x}$ : A est vraie.

**Étape 2 — Étudier les variations et la limite.**
$f'(x) = -2\mathrm{e}^{2x} < 0$ pour tout réel $x$, donc $f$ est strictement décroissante : C est vraie. Quand $x \to -\infty$, $\mathrm{e}^{2x} \to 0$, donc $f(x) \to 2$ : D est vraie.

**Étape 3 — Chercher le zéro de $f$.**
$f(x) = 0 \iff \mathrm{e}^{2x} = 2 \iff 2x = \ln 2 \iff x = \frac{\ln 2}{2}$. La courbe coupe l'axe des abscisses en $x = \frac{\ln 2}{2}$ et non en $\ln 2$ (où $f(\ln 2) = 2 - 4 = -2$) : B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Poser le changement de fonction.**
Ici $a = 1$ et le second membre est $\mathrm{e}^{-x}$. On pose $z(x) = f(x)\mathrm{e}^{-x}$. Alors
$$z'(x) = \bigl(f'(x) - f(x)\bigr)\mathrm{e}^{-x} = \mathrm{e}^{-x}\mathrm{e}^{-x} = \mathrm{e}^{-2x}.$$

**Étape 2 — Intégrer et déterminer la constante.**
Une primitive de $\mathrm{e}^{-2x}$ est $-\frac{1}{2}\mathrm{e}^{-2x}$, donc $z(x) = -\frac{1}{2}\mathrm{e}^{-2x} + C$ et $f(x) = z(x)\mathrm{e}^{x} = -\frac{1}{2}\mathrm{e}^{-x} + C\mathrm{e}^{x}$. La condition $f(0) = 1$ donne $C = \frac{3}{2}$, d'où $f(x) = \frac{3}{2}\mathrm{e}^{x} - \frac{1}{2}\mathrm{e}^{-x}$.

**Étape 3 — Calculer $f(\ln 2)$.**
Comme $\mathrm{e}^{\ln 2} = 2$ et $\mathrm{e}^{-\ln 2} = \frac{1}{2}$,
$$f(\ln 2) = \frac{3}{2} \times 2 - \frac{1}{2} \times \frac{1}{2} = 3 - \frac{1}{4} = \frac{11}{4} = 2{,}75.$$

> **Conclusion.** On obtient $f(\ln 2) = \boxed{2.75}$.`,
    r`**Étape 1 — Établir l'équation en $z$.**
Avec $z(x) = y(x)\mathrm{e}^{x}$,
$$z'(x) = \bigl(y'(x) + y(x)\bigr)\mathrm{e}^{x} = (2x + 1)\mathrm{e}^{x}.$$

**Étape 2 — Intégrer par parties.**
On pose $u(x) = 2x + 1$ et $v'(x) = \mathrm{e}^{x}$, donc $u'(x) = 2$ et $v(x) = \mathrm{e}^{x}$ :
$$\int (2x + 1)\mathrm{e}^{x}\,\mathrm{d}x = (2x + 1)\mathrm{e}^{x} - \int 2\mathrm{e}^{x}\,\mathrm{d}x = (2x - 1)\mathrm{e}^{x}.$$
Ainsi $z(x) = (2x - 1)\mathrm{e}^{x} + C$ et $y(x) = z(x)\mathrm{e}^{-x} = 2x - 1 + C\mathrm{e}^{-x}$.

**Étape 3 — Condition initiale et vérification.**
$y(0) = -1 + C = 1$ donne $C = 2$, donc $y(x) = 2x - 1 + 2\mathrm{e}^{-x}$. On vérifie : $y'(x) = 2 - 2\mathrm{e}^{-x}$ et $-y(x) + 2x + 1 = -2x + 1 - 2\mathrm{e}^{-x} + 2x + 1 = 2 - 2\mathrm{e}^{-x}$.

> **Conclusion.** La solution cherchée est $y(x) = \boxed{2x - 1 + 2\mathrm{e}^{-x}}$, soit [code]2*x-1+2*exp(-x)[/code].`,
    r`**Étape 1 — Appliquer le facteur exponentiel.**
On pose $z(x) = f_\lambda(x)\mathrm{e}^{-\lambda x}$. Alors
$$z'(x) = \bigl(f_\lambda'(x) - \lambda f_\lambda(x)\bigr)\mathrm{e}^{-\lambda x} = \mathrm{e}^{\lambda x}\mathrm{e}^{-\lambda x} = 1.$$

**Étape 2 — Intégrer et utiliser la condition initiale.**
Donc $z(x) = x + C$, puis $f_\lambda(x) = (x + C)\mathrm{e}^{\lambda x}$. La condition $f_\lambda(0) = 0$ donne $C = 0$, d'où $f_\lambda(x) = x\mathrm{e}^{\lambda x}$ : proposition C.

**Étape 3 — Vérifier et écarter les distracteurs.**
On vérifie : $f_\lambda'(x) = (1 + \lambda x)\mathrm{e}^{\lambda x} = \lambda f_\lambda(x) + \mathrm{e}^{\lambda x}$. A est la solution de $y' = \lambda y + 1$, B vient d'une intégration erronée et D ne convient pas.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mathrm{e}^{\lambda x}$ ».`,
    r`**Étape 1 — Poser le changement de fonction.**
On pose $z(x) = f(x)\mathrm{e}^{x}$. Alors
$$z'(x) = \bigl(f'(x) + f(x)\bigr)\mathrm{e}^{x} = 2\mathrm{e}^{-x}\mathrm{e}^{x} = 2.$$

**Étape 2 — Déterminer $f$.**
Ainsi $z(x) = 2x + C$, donc $f(x) = (2x + C)\mathrm{e}^{-x}$. La condition $f(0) = 1$ donne $C = 1$, d'où $f(x) = (2x + 1)\mathrm{e}^{-x}$.

**Étape 3 — Étudier le signe de $f'$.**
Pour tout réel $x$,
$$f'(x) = 2\mathrm{e}^{-x} - (2x + 1)\mathrm{e}^{-x} = (1 - 2x)\mathrm{e}^{-x}.$$
Comme $\mathrm{e}^{-x} > 0$, $f'(x) > 0$ pour $x < \frac{1}{2}$ et $f'(x) < 0$ pour $x > \frac{1}{2}$. La fonction $f$ est donc croissante puis décroissante : elle atteint son maximum en $x = \frac{1}{2}$.

> **Conclusion.** La fonction $f$ atteint son maximum en $\boxed{0.5}$.`,
    r`**Étape 1 — Résoudre l'équation différentielle.**
On pose $z(x) = f(x)\mathrm{e}^{-x}$. Alors
$$z'(x) = \bigl(f'(x) - f(x)\bigr)\mathrm{e}^{-x} = \mathrm{e}^{x}\mathrm{e}^{-x} = 1.$$
Donc $z(x) = x + C$. Comme $z(0) = f(0) = 0$, on a $C = 0$, d'où $f(x) = x\mathrm{e}^{x}$ : B est vraie.

**Étape 2 — Étudier les variations.**
$f'(x) = \mathrm{e}^{x} + x\mathrm{e}^{x} = (x + 1)\mathrm{e}^{x}$. Le signe de $f'$ est celui de $x + 1$ : $f$ est décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$ : C est vraie. En $x = -1$, $f$ admet un minimum local égal à $-\mathrm{e}^{-1}$, non un maximum : A est fausse.

**Étape 3 — Calculer la limite en $-\infty$.**
Par croissances comparées, $\lim_{x \to -\infty} x\mathrm{e}^{x} = 0$ : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Résoudre l'équation.**
On pose $z(x) = f(x)\mathrm{e}^{-2x}$. Alors $z'(x) = \bigl(f'(x) - 2f(x)\bigr)\mathrm{e}^{-2x} = \mathrm{e}^{x}\mathrm{e}^{-2x} = \mathrm{e}^{-x}$, donc $z(x) = -\mathrm{e}^{-x} + C$ et $f(x) = z(x)\mathrm{e}^{2x} = -\mathrm{e}^{x} + C\mathrm{e}^{2x}$.

**Étape 2 — Utiliser la condition initiale.**
$f(0) = -1 + C = 1$ donne $C = 2$, donc $f(x) = 2\mathrm{e}^{2x} - \mathrm{e}^{x}$.

**Étape 3 — Tangente horizontale.**
La tangente est horizontale si et seulement si $f'(x) = 0$. Or $f'(x) = 4\mathrm{e}^{2x} - \mathrm{e}^{x} = \mathrm{e}^{x}(4\mathrm{e}^{x} - 1)$. Comme $\mathrm{e}^{x} > 0$, $f'(x) = 0 \iff \mathrm{e}^{x} = \frac{1}{4} \iff x = -\ln 4 = -2\ln 2$. B, C et D donnent $\mathrm{e}^{x} = \frac{1}{2}$, $\sqrt{2}$ et $4$, qui ne vérifient pas $4\mathrm{e}^{x} = 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $x = -2\ln 2$ ».`,
  ],
  "tle-equations-differentielles-methodes-s3": [
    r`**Étape 1 — Isoler $y'$.**
On retranche $3y$ aux deux membres de $y' + 3y = 5$ : on obtient $y' = -3y + 5$.
**Étape 2 — Identifier $a$ et $b$.**
En comparant avec $y' = ay + b$, on lit $a = -3$ et $b = 5$. Les propositions B et C se trompent sur le signe de $a$ ou de $b$, et la proposition D échange les rôles de $y$ et de $y'$.
**Étape 3 — Contrôler.**
En reportant, $y' = -3y + 5$ équivaut bien à $y' + 3y = 5$ : la solution particulière constante sera $-\frac{b}{a} = \frac{5}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $a = -3$ et $b = 5$ ».`,
    r`**Étape 1 — Écrire l'équation sous forme standard.**
On a $y' - 5y = 10$, donc $y' = 5y + 10$ : c'est $y' = ay + b$ avec $a = 5$ et $b = 10$.
**Étape 2 — Chercher la solution constante.**
Une solution constante $y_p$ vérifie $y_p' = 0$, donc $0 = 5y_p + 10$, d'où $5y_p = -10$ et $y_p = -2$. On retrouve la formule $y_p = -\frac{b}{a} = -\frac{10}{5} = -2$.
**Étape 3 — Vérifier.**
Pour $y_p(x) = -2$, on a $y_p'(x) = 0$ et $y_p'(x) - 5y_p(x) = 0 - 5 \times (-2) = 10$. La fonction constante $-2$ est bien solution.

> **Conclusion.** La solution particulière constante vaut $\boxed{-2}$.`,
    r`**Étape 1 — Reconnaître l'équation homogène.**
L'équation $y' = 3y$ est de la forme $y' = ay$ avec $a = 3$ : c'est une équation homogène, sans second membre constant.
**Étape 2 — Appliquer le cours.**
Les solutions de $y' = ay$ sont les fonctions $x \mapsto C\mathrm{e}^{ax}$ où $C \in \mathbb{R}$. Ici $a = 3$, donc $y(x) = C\mathrm{e}^{3x}$ avec $C \in \mathbb{R}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A place $C$ en exposant, ce qui n'est pas une constante multiplicative ; la proposition B utilise l'exposant $x/3$ au lieu de $3x$ ; la proposition D ajoute une constante $C$ au lieu de multiplier. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x) = C\mathrm{e}^{3x}$, $C \in \mathbb{R}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $y' + 4y = 8$ s'écrit $y' = -4y + 8$, de la forme $y' = ay + b$ avec $a = -4$ et $b = 8$.
**Étape 2 — Solution particulière et solution générale.**
La solution constante est $y_p = -\frac{b}{a} = -\frac{8}{-4} = 2$. Les solutions de l'équation homogène $y' = -4y$ sont les $C\mathrm{e}^{-4x}$, $C \in \mathbb{R}$. Les solutions sont donc $y(x) = 2 + C\mathrm{e}^{-4x}$, $C \in \mathbb{R}$.
**Étape 3 — Condition initiale.**
$y(0) = 0$ donne $2 + C = 0$, donc $C = -2$, d'où $y(x) = 2 - 2\mathrm{e}^{-4x}$.
**Étape 4 — Contrôle.**
$y'(x) = 8\mathrm{e}^{-4x}$ et $y' + 4y = 8\mathrm{e}^{-4x} + 8 - 8\mathrm{e}^{-4x} = 8$ ; de plus $y(0) = 2 - 2 = 0$.

> **Conclusion.** On obtient $y(x) = \boxed{2 - 2\mathrm{e}^{-4x}}$, soit [code]2-2*exp(-4*x)[/code].`,
    r`**Étape 1 — Traduire « solution constante ».**
Une fonction constante $y$ vérifie $y'(x) = 0$ pour tout réel $x$. L'équation $y' = 4y - 12$ devient donc $0 = 4y - 12$.
**Étape 2 — Résoudre.**
On isole $y$ : $4y = 12$, donc $y = 3$. La fonction constante $y(x) = 3$ est l'unique solution constante.
**Étape 3 — Vérifier.**
Pour $y(x) = 3$, on a $y'(x) = 0$ et $4y(x) - 12 = 4 \times 3 - 12 = 0$. L'égalité $y' = 4y - 12$ est bien satisfaite sur $\mathbb{R}$.

> **Conclusion.** La solution constante vaut « 3 ».`,
    r`**Étape 1 — Rappeler la forme des solutions.**
L'équation $y' - 2y = 0$ s'écrit $y' = 2y$ : ses solutions sont $x \mapsto C\mathrm{e}^{2x}$ avec $C \in \mathbb{R}$.
**Étape 2 — Tester chaque proposition.**
A : avec $C = 3$, $f(x) = 3\mathrm{e}^{2x}$ est solution. B : $f(x) = \mathrm{e}^{2x} + 1$ n'est pas de la forme $C\mathrm{e}^{2x}$ (la constante $1$ est ajoutée), donc fausse. C : $C = 0$ donne la fonction nulle, solution. D : $C = -1$ donne $-\mathrm{e}^{2x}$, solution.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Résoudre l'équation.**
$y' = 3y - 9$ est de la forme $y' = ay + b$ avec $a = 3$ et $b = -9$. La solution constante est $y_p = -\frac{b}{a} = \frac{9}{3} = 3$. Les solutions sont $y(x) = 3 + C\mathrm{e}^{3x}$, $C \in \mathbb{R}$.
**Étape 2 — Condition initiale.**
$y(0) = 4$ donne $3 + C = 4$, donc $C = 1$ et $y(x) = 3 + \mathrm{e}^{3x}$.
**Étape 3 — Calculer $y(\ln 2)$.**
$y(\ln 2) = 3 + \mathrm{e}^{3\ln 2} = 3 + (\mathrm{e}^{\ln 2})^3 = 3 + 2^3 = 11$.
**Étape 4 — Contrôle.**
$y'(x) = 3\mathrm{e}^{3x}$ et $3y(x) - 9 = 9 + 3\mathrm{e}^{3x} - 9 = 3\mathrm{e}^{3x}$ ; de plus $y(0) = 4$.

> **Conclusion.** On obtient $y(\ln 2) = \boxed{11}$.`,
    r`**Étape 1 — Écrire la solution générale.**
$y' = -y + 4$ est de la forme $y' = ay + b$ avec $a = -1$ et $b = 4$. La solution constante est $-\frac{b}{a} = 4$, donc $y(x) = 4 + C\mathrm{e}^{-x}$, $C \in \mathbb{R}$.
**Étape 2 — Utiliser la condition $y(2) = 5$.**
$4 + C\mathrm{e}^{-2} = 5$, donc $C\mathrm{e}^{-2} = 1$ et $C = \mathrm{e}^{2}$.
**Étape 3 — Écarter les distracteurs.**
A donne $y(x) = 4 + \mathrm{e}^{-x}$ et $y(2) = 4 + \mathrm{e}^{-2} \ne 5$. C est l'inverse de la bonne valeur. D applique la règle $C = y_0$, valable seulement en $x_0 = 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $C = \mathrm{e}^{2}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
$y' = 2y + 6$ est de la forme $y' = ay + b$ avec $a = 2$ et $b = 6$. La solution constante vaut $y_p = -\frac{b}{a} = -\frac{6}{2} = -3$.
**Étape 2 — Solution générale.**
Les solutions de $y' = 2y$ sont $C\mathrm{e}^{2x}$, $C \in \mathbb{R}$, donc les solutions sont $y(x) = -3 + C\mathrm{e}^{2x}$, $C \in \mathbb{R}$.
**Étape 3 — Condition initiale.**
$y(0) = -1$ donne $-3 + C = -1$, soit $C = 2$. Ainsi $y(x) = -3 + 2\mathrm{e}^{2x}$.
**Étape 4 — Contrôle.**
$y'(x) = 4\mathrm{e}^{2x}$ et $2y(x) + 6 = -6 + 4\mathrm{e}^{2x} + 6 = 4\mathrm{e}^{2x}$ ; de plus $y(0) = -1$.

> **Conclusion.** On obtient $y(x) = \boxed{-3 + 2\mathrm{e}^{2x}}$, soit [code]2*exp(2*x)-3[/code].`,
    r`**Étape 1 — Dériver la fonction proposée.**
$y(x) = 1 + 3\mathrm{e}^{-2x}$ se dérive en $y'(x) = 3 \times (-2)\mathrm{e}^{-2x} = -6\mathrm{e}^{-2x}$.
**Étape 2 — Vérifier l'équation.**
$y'(x) + 2y(x) = -6\mathrm{e}^{-2x} + 2(1 + 3\mathrm{e}^{-2x}) = -6\mathrm{e}^{-2x} + 2 + 6\mathrm{e}^{-2x} = 2$. La fonction $y$ est donc bien solution de $y' + 2y = 2$ sur $\mathbb{R}$.
**Étape 3 — Calculer $y'(0)$.**
$y'(0) = -6\mathrm{e}^{0} = -6$.

> **Conclusion.** On obtient $y'(0) = \boxed{-6}$.`,
    r`**Étape 1 — Tester la proposition D.**
Pour $y_p(x) = x$, on a $y_p'(x) = 1$, donc $y_p'(x) + y_p(x) = 1 + x = x + 1$ : la fonction $x \mapsto x$ est bien une solution particulière.
**Étape 2 — Écarter les autres propositions.**
A : pour $x - 1$, $(x-1)' + (x-1) = 1 + x - 1 = x \ne x + 1$. B : pour $x + 1$, $1 + x + 1 = x + 2 \ne x + 1$. C : pour $2x + 1$, $2 + 2x + 1 = 2x + 3 \ne x + 1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $y_p(x) = x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$y' - 3y = 6$ s'écrit $y' = 3y + 6$, donc $a = 3$ et $b = 6$ : A est vraie. La solution constante est $y_p = -\frac{b}{a} = -\frac{6}{3} = -2$, et non $2$ : B est fausse.
**Étape 2 — Vérifier C et D.**
L'équation homogène $y' = 3y$ a pour solutions $C\mathrm{e}^{3x}$, $C \in \mathbb{R}$ : C est vraie. La solution générale est $y(x) = -2 + C\mathrm{e}^{3x}$ ; $y(0) = 1$ donne $-2 + C = 1$, soit $C = 3$, d'où $y(x) = -2 + 3\mathrm{e}^{3x}$ : D est vraie. Contrôle : $y'(x) - 3y(x) = 9\mathrm{e}^{3x} + 6 - 9\mathrm{e}^{3x} = 6$.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Résoudre l'équation.**
$y' = 2y + 4$ est de la forme $y' = ay + b$ avec $a = 2$ et $b = 4$. La solution constante est $y_p = -\frac{b}{a} = -\frac{4}{2} = -2$. Les solutions sont $y(x) = -2 + C\mathrm{e}^{2x}$, $C \in \mathbb{R}$.
**Étape 2 — Condition initiale.**
$y(0) = 1$ donne $-2 + C = 1$, donc $C = 3$ et $y(x) = -2 + 3\mathrm{e}^{2x}$.
**Étape 3 — Calculer $y(\ln 2)$.**
$y(\ln 2) = -2 + 3\mathrm{e}^{2\ln 2} = -2 + 3 \times 2^2 = -2 + 12 = 10$.
**Étape 4 — Contrôle.**
$y'(x) = 6\mathrm{e}^{2x}$ et $2y(x) + 4 = -4 + 6\mathrm{e}^{2x} + 4 = 6\mathrm{e}^{2x}$, donc $y$ est bien solution.

> **Conclusion.** On obtient $y(\ln 2) = \boxed{10}$.`,
    r`**Étape 1 — Chercher une solution particulière affine.**
On pose $y_p(x) = \alpha x + \beta$, donc $y_p'(x) = \alpha$. L'équation $y_p' - 2y_p = 4x - 2$ donne $\alpha - 2\alpha x - 2\beta = 4x - 2$. En identifiant : $-2\alpha = 4$, donc $\alpha = -2$, puis $\alpha - 2\beta = -2$ donne $-2 - 2\beta = -2$, soit $\beta = 0$. Ainsi $y_p(x) = -2x$.
**Étape 2 — Solution générale.**
L'équation homogène $y' = 2y$ a pour solutions $C\mathrm{e}^{2x}$, $C \in \mathbb{R}$. Donc $y(x) = -2x + C\mathrm{e}^{2x}$, $C \in \mathbb{R}$.
**Étape 3 — Condition initiale et contrôle.**
$y(0) = 1$ donne $C = 1$, d'où $y(x) = \mathrm{e}^{2x} - 2x$. Contrôle : $y'(x) - 2y(x) = (2\mathrm{e}^{2x} - 2) - 2(\mathrm{e}^{2x} - 2x) = 4x - 2$.

> **Conclusion.** On obtient $y(x) = \boxed{\mathrm{e}^{2x} - 2x}$, soit [code]exp(2*x)-2*x[/code].`,
    r`**Étape 1 — Résoudre l'équation.**
$y' + y = 6$ s'écrit $y' = -y + 6$, avec $a = -1$ et $b = 6$. La solution constante est $-\frac{b}{a} = 6$, donc $y(x) = 6 + C\mathrm{e}^{-x}$, $C \in \mathbb{R}$.
**Étape 2 — Condition initiale.**
$y(0) = 4$ donne $6 + C = 4$, soit $C = -2$. Ainsi $y(x) = 6 - 2\mathrm{e}^{-x}$.
**Étape 3 — Signe de la dérivée.**
$y'(x) = 2\mathrm{e}^{-x} > 0$ pour tout réel $x$, car une exponentielle est strictement positive. La fonction $y$ est donc strictement croissante sur $\mathbb{R}$.

> **Conclusion.** La solution $y$ est « croissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Utiliser le changement de fonction.**
$z(x) = y(x)\mathrm{e}^{-x}$ donne $z'(x) = \mathrm{e}^{x}$, donc $z(x) = \mathrm{e}^{x} + C$, $C \in \mathbb{R}$. Ainsi $y(x) = z(x)\mathrm{e}^{x} = \mathrm{e}^{2x} + C\mathrm{e}^{x}$.
**Étape 2 — Condition initiale.**
$y(0) = 1$ donne $1 + C = 1$, donc $C = 0$ et $y(x) = \mathrm{e}^{2x}$.
**Étape 3 — Contrôle et distracteurs.**
$y'(x) - y(x) = 2\mathrm{e}^{2x} - \mathrm{e}^{2x} = \mathrm{e}^{2x}$ et $y(0) = 1$ : B convient. A ne vérifie pas $y(0) = 1$ ; C correspondrait à $y(0) = 2$ ; D ne vérifie pas l'équation.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = \mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$y' + 2y = 4$ s'écrit $y' = -2y + 4$ avec $a = -2$ et $b = 4$. La solution constante est $y_p = -\frac{b}{a} = -\frac{4}{-2} = 2$. Donc $y(x) = 2 + C\mathrm{e}^{-2x}$, $C \in \mathbb{R}$.
**Étape 2 — Condition initiale.**
$y(0) = 1$ donne $2 + C = 1$, donc $C = -1$ et $y(x) = 2 - \mathrm{e}^{-2x}$.
**Étape 3 — Résoudre l'inégalité.**
$y(x) \ge 1{,}9 \iff 2 - \mathrm{e}^{-2x} \ge 1{,}9 \iff \mathrm{e}^{-2x} \le 0{,}1 \iff -2x \le -\ln 10 \iff x \ge \frac{\ln 10}{2}$. Or $\frac{\ln 10}{2} \approx 1{,}15$. Le plus petit entier convenable est donc $2$ (pour $x = 1$, $y(1) \approx 1{,}86 < 1{,}9$).
**Étape 4 — Contrôle.**
$y(2) = 2 - \mathrm{e}^{-4} \approx 1{,}98 \ge 1{,}9$.

> **Conclusion.** La plus petite valeur entière cherchée est $\boxed{2}$.`,
    r`**Étape 1 — La solution particulière constante (A).**
Une solution constante vérifie $0 = ay_p + b$, donc $y_p = -\frac{b}{a}$. Comme $a < 0$ et $b > 0$, on a $-\frac{b}{a} > 0$ : A est vraie.
**Étape 2 — Les solutions et leur monotonie (B).**
Les solutions sont $y(x) = -\frac{b}{a} + C\mathrm{e}^{ax}$, $C \in \mathbb{R}$, de dérivée $y'(x) = Ca\mathrm{e}^{ax}$. Pour $C < 0$ et $a < 0$, $y' > 0$, mais pour $C > 0$, $y' < 0$ : toutes les solutions ne sont pas croissantes, B est fausse.
**Étape 3 — Condition initiale (C) et limite (D).**
$y(0) = -\frac{b}{a} + C = y_0$ donne $C = y_0 + \frac{b}{a}$, donc C est fausse. Enfin $a < 0$ impose $\mathrm{e}^{ax} \to 0$ quand $x \to +\infty$, donc $y(x) \to -\frac{b}{a}$ : D est vraie.

> **Conclusion.** La proposition A est vraie et la proposition D est vraie ; la proposition B est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
$m' = 100 - 0{,}05m$ s'écrit $m' = -0{,}05m + 100$, avec $a = -0{,}05$ et $b = 100$. La solution constante est $m_p = -\frac{b}{a} = -\frac{100}{-0{,}05} = 2000$. Les solutions sont $m(t) = 2000 + C\mathrm{e}^{-0{,}05t}$.
**Étape 2 — Condition initiale.**
$m(0) = 0$ donne $2000 + C = 0$, donc $C = -2000$ et $m(t) = 2000 - 2000\mathrm{e}^{-0{,}05t}$.
**Étape 3 — Contrôle et distracteurs.**
$m'(t) = 100\mathrm{e}^{-0{,}05t}$ et $100 - 0{,}05m(t) = 100 - 100 + 100\mathrm{e}^{-0{,}05t} = 100\mathrm{e}^{-0{,}05t}$ : C convient. A ne respecte pas $m(0) = 0$ ; B donne $m'(t) = 5\mathrm{e}^{-0{,}05t}$ ; D utilise un exposant $-20t$ au lieu de $-0{,}05t$.

> **Conclusion.** La bonne réponse est la proposition C : « $m(t) = 2000 - 2000\mathrm{e}^{-0{,}05t}$ ».`,
    r`**Étape 1 — Vérifier la solution particulière.**
$y_p(x) = 2x\mathrm{e}^{-2x}$ est un produit : $y_p'(x) = 2\mathrm{e}^{-2x} + 2x \times (-2)\mathrm{e}^{-2x} = (2 - 4x)\mathrm{e}^{-2x}$. Alors $y_p'(x) + 2y_p(x) = (2 - 4x)\mathrm{e}^{-2x} + 4x\mathrm{e}^{-2x} = 2\mathrm{e}^{-2x}$ : $y_p$ est bien solution particulière.
**Étape 2 — Solution générale.**
L'équation homogène $y' + 2y = 0$ s'écrit $y' = -2y$, de solutions $C\mathrm{e}^{-2x}$, $C \in \mathbb{R}$. Donc $y(x) = (2x + C)\mathrm{e}^{-2x}$, $C \in \mathbb{R}$.
**Étape 3 — Condition initiale et contrôle.**
$y(0) = 3$ donne $C = 3$, d'où $y(x) = (2x + 3)\mathrm{e}^{-2x}$. Contrôle : $y'(x) = (2 - 2(2x+3))\mathrm{e}^{-2x} = (-4x - 4)\mathrm{e}^{-2x}$, donc $y' + 2y = (-4x - 4 + 4x + 6)\mathrm{e}^{-2x} = 2\mathrm{e}^{-2x}$.

> **Conclusion.** On obtient $y(x) = \boxed{(2x + 3)\mathrm{e}^{-2x}}$, soit [code](2*x+3)*exp(-2*x)[/code].`,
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
  "tle-equations-differentielles-logistique-s0": [
    r`**Étape 1 — Repérer les paramètres.**
On a $a=0{,}4$ et $K=500$. Pour $y=100$, le quotient $\frac{y}{K}$ vaut $\frac{100}{500}=0{,}2$, donc le facteur entre parenthèses vaut $1-0{,}2=0{,}8$.

**Étape 2 — Calculer $y'$.**
$$y'=0{,}4\times 100\times 0{,}8=40\times 0{,}8=32.$$

**Étape 3 — Interpréter.**
Comme $y=100$ est bien inférieur à $K=500$, le facteur $1-\frac{y}{K}$ est positif et $y'>0$ : la population croît d'environ $32$ individus par an.

> **Conclusion.** On obtient $y'=\boxed{32}$.`,
    r`**Étape 1 — Se remémorer l'équation logistique.**
Verhulst propose $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ et $K>0$, où $K$ est la capacité d'accueil. C'est la proposition C.

**Étape 2 — Écarter les distracteurs.**
La proposition A est le modèle malthusien $y'=ay$, à croissance sans borne. La proposition B est une équation linéaire affine $y'=ay+b$. La proposition D change le signe du facteur : elle s'écrit $y'=\frac{a}{K}y^2-ay$ et devient négative pour $0<y<K$, ce qui est contraire au modèle.

**Étape 3 — Contrôler.**
Développée, la proposition C donne $y'=ay-\frac{a}{K}y^2$, avec un terme quadratique : l'équation est bien non linéaire.

> **Conclusion.** La bonne réponse est la proposition C : « $y'=a\,y\left(1-\frac{y}{K}\right)$ avec $a>0$ ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
Comme $a>0$ et $y>K>0$, on a $ay>0$. De plus $y>K$ entraîne $\frac{y}{K}>1$, donc $1-\frac{y}{K}<0$.

**Étape 2 — Appliquer la règle des signes.**
Le produit d'un nombre strictement positif $ay$ par un nombre strictement négatif $1-\frac{y}{K}$ est strictement négatif : $y'<0$.

**Étape 3 — Interpréter.**
Au-delà de la capacité d'accueil, la population ne peut plus croître : elle diminue, puisque sa dérivée est négative.

> **Conclusion.** Lorsque $y>K$, le taux de croissance $y'$ est « négatif ».`,
    r`**Étape 1 — Distribuer le facteur $0{,}3\,y$.**
$$0{,}3\,y\left(1-\frac{y}{400}\right)=0{,}3\,y-0{,}3\,y\times\frac{y}{400}=0{,}3\,y-\frac{0{,}3}{400}y^2.$$

**Étape 2 — Simplifier le coefficient de $y^2$.**
On a $\frac{0{,}3}{400}=\frac{3}{4000}=0{,}00075$. Ainsi l'expression vaut $0{,}3\,y-0{,}00075\,y^2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $y=200$ : $0{,}3\times200\times\left(1-\frac{200}{400}\right)=60\times0{,}5=30$, et $0{,}3\times200-0{,}00075\times200^2=60-30=30$. Les deux calculs coïncident.

> **Conclusion.** L'expression développée est $\boxed{0{,}3\,y-0{,}00075\,y^2}$, soit [code]0.3*y-0.00075*y^2[/code].`,
    r`**Étape 1 — Calculer le rapport $\frac{y}{K}$.**
Ici $y=1200$ et $K=800$, donc $\frac{y}{K}=\frac{1200}{800}=1{,}5$ et $1-\frac{y}{K}=1-1{,}5=-0{,}5$.

**Étape 2 — Effectuer le produit.**
$$y'=0{,}25\times1200\times(-0{,}5)=300\times(-0{,}5)=-150.$$

**Étape 3 — Interpréter le signe.**
Comme $y=1200>K=800$, on a $y'<0$ : la population diminue, conformément au cours (au-delà de $K$, la population décroît). La valeur négative $-150$ signifie une perte d'environ $150$ individus par an.

> **Conclusion.** Pour $y=1200$, on obtient $y'=\boxed{-150}$.`,
    r`**Étape 1 — Analyser le facteur correctif.**
Lorsque $y$ est très petit devant $K$, le quotient $\frac{y}{K}$ est proche de $0$, donc $1-\frac{y}{K}$ est proche de $1$. L'équation $y'=a\,y\left(1-\frac{y}{K}\right)$ se comporte alors comme $y'=ay$ : la proposition A est correcte.

**Étape 2 — Écarter les distracteurs.**
La proposition B décrit le cas $y=K$, pas le cas $y\ll K$. La proposition C est fausse : pour $0<y<K$, le facteur $1-\frac{y}{K}$ est positif, donc $y'>0$ et la population croît. La proposition D confond avec une équation linéaire $y'=ay+b$, qui ne correspond pas au modèle logistique.

**Étape 3 — Conclure.**
Le modèle logistique se comporte comme le modèle exponentiel tant que la population reste faible devant $K$.

> **Conclusion.** La bonne réponse est la proposition A : « La croissance est proche du modèle exponentiel $y'=ay$, car $1-\frac{y}{K}\approx 1$. »`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Pour $y'=ay$ avec $a>0$, le taux de croissance est proportionnel à $y$ et ne s'arrête jamais : la croissance est sans borne, A est vraie. En développant, $a\,y\left(1-\frac{y}{K}\right)=ay-\frac{a}{K}y^2$, donc D est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La présence du terme quadratique $-\frac{a}{K}y^2$ rend l'équation logistique non linéaire : B est fausse. Dans $y'=a\,y\left(1-\frac{y}{K}\right)$, le taux de croissance par individu est $a\left(1-\frac{y}{K}\right)$, qui diminue quand $y$ augmente : C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Diviser les deux membres par $y$.**
Comme $y>0$, on peut diviser par $y$ :
$$\frac{y'}{y}=0{,}5\left(1-\frac{y}{200}\right).$$

**Étape 2 — Développer et réduire.**
$$\frac{y'}{y}=0{,}5-\frac{0{,}5\,y}{200}=0{,}5-0{,}0025\,y.$$

**Étape 3 — Vérifier.**
Pour $y=100$ : $y'=0{,}5\times100\times(1-0{,}5)=25$, donc $\frac{y'}{y}=0{,}25$. La formule donne $0{,}5-0{,}0025\times100=0{,}5-0{,}25=0{,}25$. Pour $y=200$, on obtient $0$, ce qui traduit l'arrêt de la croissance à la capacité d'accueil.

> **Conclusion.** On obtient $\frac{y'}{y}=\boxed{0{,}5-0{,}0025\,y}$, soit [code]0.5-0.0025*y[/code].`,
    r`**Étape 1 — Calculer $y'$ pour $y=50$.**
On a $\frac{50}{300}=\frac{1}{6}$ et $1-\frac{1}{6}=\frac{5}{6}$, donc
$$y'=0{,}6\times50\times\frac{5}{6}=30\times\frac{5}{6}=25.$$

**Étape 2 — Calculer $y'$ pour $y=250$.**
On a $\frac{250}{300}=\frac{5}{6}$ et $1-\frac{5}{6}=\frac{1}{6}$, donc
$$y'=0{,}6\times250\times\frac{1}{6}=150\times\frac{1}{6}=25.$$

**Étape 3 — Interpréter.**
Les deux populations donnent le même taux $25$ : $50+250=300=K$. La parabole $y'=\frac{a}{K}y(K-y)$ est symétrique par rapport à $y=\frac{K}{2}=150$. La croissance est donc identique à $50$ et à $250$ individus de la capacité d'accueil.

> **Conclusion.** La valeur commune est $y'=\boxed{25}$.`,
    r`**Étape 1 — Développer $y'$ en fonction de $y$.**
$$y'=a\,y-\frac{a}{K}y^2.$$

**Étape 2 — Mettre sous forme canonique.**
On factorise par $-\frac{a}{K}$ :
$$y'=\frac{aK}{4}-\frac{a}{K}\left(y-\frac{K}{2}\right)^2.$$
Comme $\frac{a}{K}>0$, le terme $-\frac{a}{K}\left(y-\frac{K}{2}\right)^2$ est négatif ou nul, et il est nul lorsque $y=\frac{K}{2}$. Le maximum vaut alors $\frac{aK}{4}$.

**Étape 3 — Vérifier.**
Pour $y=\frac{K}{2}$ : $y'=a\times\frac{K}{2}\times\left(1-\frac{1}{2}\right)=\frac{aK}{4}$. Pour $y=0$ ou $y=K$, $y'=0$, ce qui est bien plus petit.

> **Conclusion.** Le taux de croissance est maximal pour $\boxed{\frac{K}{2}}$, c'est-à-dire pour la réponse « K/2 ».`,
    r`**Étape 1 — Poser l'équation.**
On cherche $y\ne150$ tel que $0{,}4\,y\left(1-\frac{y}{600}\right)=45$, soit $y-\frac{y^2}{600}=112{,}5$, ou encore $y^2-600y+67500=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $600^2-4\times67500=360000-270000=90000$, donc $\sqrt{\Delta}=300$. Les solutions sont $y=\frac{600-300}{2}=150$ et $y=\frac{600+300}{2}=450$. L'autre valeur est donc $450$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $y=450$ : $y'=0{,}4\times450\times(1-0{,}75)=180\times0{,}25=45$. Pour $y=300$, $y'=0{,}4\times300\times0{,}5=60$ ; pour $y=500$, $y'=\frac{100}{3}\approx33{,}3$ ; pour $y=600$, $y'=0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $y=450$ ».`,
    r`**Étape 1 — Développer $y'$.**
$$y'=0{,}5\,y-\frac{0{,}5}{400}y^2=0{,}5\,y-0{,}00125\,y^2.$$

**Étape 2 — Identifier $A$ et $B$.**
On cherche $A-B(y-200)^2=A-By^2+400By-40000B$. En identifiant les coefficients : $-B=-0{,}00125$, donc $B=0{,}00125$ ; $400B=0{,}5$, ce qui confirme $B$ ; $A-40000B=0$, donc $A=40000\times0{,}00125=50$.

**Étape 3 — Vérifier.**
$50-0{,}00125(y-200)^2=50-0{,}00125(y^2-400y+40000)=50-0{,}00125y^2+0{,}5y-50=0{,}5y-0{,}00125y^2$. On retrouve bien $y'$, dont le maximum vaut $50$ pour $y=200$.

> **Conclusion.** On obtient $y'=\boxed{50-0{,}00125\,(y-200)^2}$, soit [code]50-0.00125*(y-200)^2[/code].`,
    r`**Étape 1 — Étudier le signe de $y'$.**
Pour $0<y<K$, on a $y>0$ et $\frac{y}{K}<1$, donc $1-\frac{y}{K}>0$, d'où $y'>0$ : la proposition D est vraie. Pour $y>K$, on a $1-\frac{y}{K}<0$, donc $y'<0$ : la proposition B est vraie.

**Étape 2 — Chercher le maximum.**
En développant, $y'=a\,y-\frac{a}{K}y^2$. Cette expression est un trinôme du second degré en $y$, de la forme $A-B\left(y-\frac{K}{2}\right)^2$ avec $A=\frac{aK}{4}$ et $B=\frac{a}{K}>0$. Son maximum est atteint en $y=\frac{K}{2}$ : la proposition A est vraie.

**Étape 3 — Écarter la proposition C.**
La présence du terme quadratique $-\frac{a}{K}y^2$ rend l'équation non linéaire, même si $a$ et $K$ sont des constantes : la proposition C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Relier le maximum à $K$.**
En développant, $y'=a\,y-\frac{a}{K}y^2=\frac{aK}{4}-\frac{a}{K}\left(y-\frac{K}{2}\right)^2$. Le maximum est donc atteint pour $y=\frac{K}{2}$. Comme il est atteint en $y=300$, on a $\frac{K}{2}=300$, soit $K=600$.

**Étape 2 — Utiliser la valeur du maximum.**
La valeur maximale de $y'$ est $\frac{aK}{4}$. Elle vaut $45$, donc $\frac{a\times600}{4}=45$, c'est-à-dire $150a=45$.

**Étape 3 — Calculer $a$ et vérifier.**
On obtient $a=\frac{45}{150}=0{,}3$. Vérification : $y'=0{,}3\,y\left(1-\frac{y}{600}\right)$ et, pour $y=300$, $y'=0{,}3\times300\times(1-0{,}5)=90\times0{,}5=45$.

> **Conclusion.** Le taux de croissance intrinsèque est $a=\boxed{0{,}3}$.`,
    r`**Étape 1 — Calculer le maximum.**
Ici $a=0{,}2$ et $K=1000$. Pour $y'=a\,y-\frac{a}{K}y^2$, le maximum vaut $\frac{aK}{4}=\frac{0{,}2\times1000}{4}=50$ et il est atteint pour $y=\frac{K}{2}=500$. La proposition B est donc vraie.

**Étape 2 — Écarter les distracteurs.**
Pour $y=1000=K$, on a $y'=0$ et non $50$ : A est fausse. La valeur $200$ est $aK$, et non le maximum $\frac{aK}{4}$ : C est fausse. Pour $y=200$, le calcul $0{,}2\times200\times0{,}8=32$ est juste, mais $32<50$ : ce n'est pas le maximum, donc D est fausse.

**Étape 3 — Vérifier.**
Pour $y=500$ : $y'=0{,}2\times500\times(1-0{,}5)=100\times0{,}5=50$.

> **Conclusion.** La bonne réponse est la proposition B : « Le taux de croissance est maximal pour $y=500$, où il vaut $50$. ».`,
    r`**Étape 1 — Remplacer $y$ par $\frac{K}{4}$.**
$$y'=0{,}4\times\frac{K}{4}\times\left(1-\frac{1}{4}\right).$$

**Étape 2 — Simplifier.**
On a $0{,}4\times\frac{K}{4}=0{,}1\,K$ et $1-\frac{1}{4}=\frac{3}{4}$, donc
$$y'=0{,}1\,K\times\frac{3}{4}=0{,}075\,K=\frac{3}{40}K.$$

**Étape 3 — Vérifier avec $K=800$.**
Alors $y=200$ et $y'=0{,}4\times200\times(1-0{,}25)=80\times0{,}75=60$. La formule donne $0{,}075\times800=60$. Les deux résultats coïncident.

> **Conclusion.** Lorsque $y=\frac{K}{4}$, on obtient $y'=\boxed{0{,}075\,K}$, soit [code]0.075*k[/code].`,
    r`**Étape 1 — Étudier le signe de $y'$ sur $]0\,;\,K[$.**
Pour $0<y<K$, on a $y>0$, $a>0$ et $1-\frac{y}{K}>0$, donc $y'>0$. Comme $y'$ est une fonction continue de $y$ qui ne s'annule qu'en $0$ et $K$, la population croît tant qu'elle reste strictement entre $0$ et $K$ : elle ne peut ni diminuer, ni dépasser $K$. A et B sont fausses.

**Étape 2 — Localiser le maximum de $y'$.**
En développant, $y'=a\,y-\frac{a}{K}y^2$ est maximal en $y=\frac{K}{2}$, et non en $y=K$ où $y'=0$. La croissance ralentit donc après $y=\frac{K}{2}$ : C est fausse.

**Étape 3 — Conclure.**
La proposition D résume correctement le comportement : croissance sur $]0\,;\,K[$ et vitesse maximale en $y=\frac{K}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « La population croît tant que $0<y<K$, et sa croissance est la plus rapide lorsque $y=\frac{K}{2}$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $y=K$, alors $y'=0$ : la solution constante $y=K$ convient, donc si $y(0)=K$, la population reste égale à $K$, A est vraie. Si $y>K$, alors $ay>0$ et $1-\frac{y}{K}<0$, donc $y'<0$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $0<y<K$, on a $y'>0$ : la population croît. De plus $y'=a\,y-\frac{a}{K}y^2$ atteint son maximum en $y=\frac{K}{2}$, car $y'=\frac{aK}{4}-\frac{a}{K}\left(y-\frac{K}{2}\right)^2$. Si $0<y(0)<K$, la population croît vers $K$ et passe par $\frac{K}{2}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La fonction $y\mapsto y'$ croît sur $[0\,;\,\frac{K}{2}]$ puis décroît jusqu'à $K$ : elle n'est pas croissante sur tout $[0\,;\,K]$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Déterminer $K$.**
Pour $y=100$, on a $0{,}2\times100\times\left(1-\frac{100}{K}\right)=16$, soit $20\left(1-\frac{100}{K}\right)=16$. Donc $1-\frac{100}{K}=0{,}8$, puis $\frac{100}{K}=0{,}2$ et $K=\frac{100}{0{,}2}=500$.

**Étape 2 — Calculer le maximum.**
Le taux $y'=a\,y-\frac{a}{K}y^2$ atteint son maximum $\frac{aK}{4}$ en $y=\frac{K}{2}$. Ici $\frac{aK}{4}=\frac{0{,}2\times500}{4}=\frac{100}{4}=25$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Le maximum est atteint pour $y=250$ : $y'=0{,}2\times250\times(1-0{,}5)=50\times0{,}5=25$. La valeur $16$ est la valeur observée en $y=100$, $20$ vaut $ay$ pour $y=100$ et $100$ vaut $aK$. Seule la proposition C donne $25$.

> **Conclusion.** La bonne réponse est la proposition C : « $25$ ».`,
    r`**Étape 1 — Écrire le système.**
En développant, $y'=a\,y-\frac{a}{K}y^2$. Les deux relevés donnent :
$$\begin{cases}60a-\frac{3600a}{K}=18,\\120a-\frac{14400a}{K}=24.\end{cases}$$
En posant $u=a$ et $v=\frac{a}{K}$, ce système devient $60u-3600v=18$ et $120u-14400v=24$.

**Étape 2 — Résoudre le système.**
En divisant la première équation par $6$ : $10u-600v=3$. En divisant la seconde par $24$ : $5u-600v=1$. Par soustraction, $5u=2$, donc $u=a=0{,}4$. Alors $2-600v=1$, donc $v=\frac{1}{600}$.

**Étape 3 — Calculer $K$ et vérifier.**
Comme $v=\frac{a}{K}$, on a $K=\frac{a}{v}=\frac{0{,}4}{1/600}=0{,}4\times600=240$. Vérification : pour $y=60$, $0{,}4\times60\times(1-\frac{60}{240})=24\times0{,}75=18$ ; pour $y=120$, $0{,}4\times120\times(1-\frac{120}{240})=48\times0{,}5=24$.

> **Conclusion.** La capacité d'accueil est $K=\boxed{240}$.`,
  ],
  "tle-equations-differentielles-logistique-s1": [
    r`**Étape 1 — Annuler le second membre.**
Un équilibre est une solution constante, donc vérifie $y'=0$. Ici, cela donne $0{,}8\,y\left(1-\dfrac{y}{500}\right)=0$. Comme $0{,}8\ne0$, un produit de facteurs est nul si et seulement si $y=0$ ou $1-\dfrac{y}{500}=0$, c'est-à-dire $y=0$ ou $y=500$.

**Étape 2 — Conclure et écarter les distracteurs.**
Les fonctions constantes $t\mapsto0$ et $t\mapsto500$ sont bien solutions. La proposition A oublie $K=500$, la proposition B oublie $0$ et la proposition D invente un équilibre en $250$, qui est seulement le point où le taux de croissance est maximal.

> **Conclusion.** La bonne réponse est la proposition C : « $y=0$ ou $y=500$ ».`,
    r`**Étape 1 — Remplacer $y$ par $y(0)$ dans l'équation.**
La fonction $y$ vérifie $y'(t)=0{,}4\,y(t)\left(1-\dfrac{y(t)}{200}\right)$ pour tout $t$. En $t=0$, on obtient $y'(0)=0{,}4\,y(0)\left(1-\dfrac{y(0)}{200}\right)$.

**Étape 2 — Calculer la pente initiale.**
Avec $y(0)=50$, le rapport vaut $\dfrac{50}{200}=0{,}25$, donc $1-\dfrac{y(0)}{200}=0{,}75$. Ainsi $y'(0)=0{,}4\times50\times0{,}75=20\times0{,}75=15$.

**Étape 3 — Interpréter le signe.**
Comme $0<50<200$, on a $y'(0)>0$ : la population croît initialement et se rapproche de la capacité d'accueil $K=200$, ce qui est cohérent avec la valeur positive obtenue.

> **Conclusion.** On obtient $y'(0)=\boxed{15}$.`,
    r`**Étape 1 — Identifier les équilibres.**
Les solutions constantes vérifient $y'=0$, soit $a\,y\left(1-\dfrac{y}{K}\right)=0$. Comme $a>0$ et $K>0$, cela donne $y=0$ ou $y=K$. Les deux équilibres sont donc $0$ et $K$.

**Étape 2 — Étudier le signe autour de $K$.**
Pour $y$ strictement compris entre $0$ et $K$, on a $y>0$ et $1-\dfrac{y}{K}>0$, donc $y'>0$ : la solution croît vers $K$. Pour $y>K$, on a $y>0$ et $1-\dfrac{y}{K}<0$, donc $y'<0$ : la solution décroît vers $K$. Les solutions voisines sont donc attirées par $K$.

**Étape 3 — Comparer avec $0$.**
Au voisinage de $0$, une solution avec $0<y<K$ s'éloigne de $0$ en croissant, tandis qu'une solution avec $y<0$ décroît en s'éloignant encore plus de $0$. L'équilibre $0$ est donc instable.

> **Conclusion.** L'équilibre $y=K$ est « stable ».`,
    r`**Étape 1 — Remplacer $a$ et $K$.**
On a $g(y)=0{,}5\,y\left(1-\dfrac{y}{200}\right)$.

**Étape 2 — Distribuer.**
$g(y)=0{,}5\,y-\dfrac{0{,}5}{200}\,y^2$. Or $\dfrac{0{,}5}{200}=0{,}0025$, donc $g(y)=0{,}5\,y-0{,}0025\,y^2$.

**Étape 3 — Vérifier la cohérence avec le maximum.**
Le coefficient de $y^2$ est négatif, donc la fonction $g$ est maximale en $y=\dfrac{K}{2}=100$. On retrouve $g(100)=0{,}5\times100-0{,}0025\times100^2=50-25=25$, ce qui correspond bien à $\dfrac{aK}{4}=\dfrac{0{,}5\times200}{4}=25$.

> **Conclusion.** Le taux de croissance développé est $\boxed{0{,}5y-0{,}0025y^2}$, soit [code]0.5*y-0.0025*y^2[/code].`,
    r`**Étape 1 — Étudier le signe de $y'$.**
Si $0<y<K$, alors $y>0$ et $1-\dfrac{y}{K}>0$. Comme $a>0$, le produit $y'=a\,y\left(1-\dfrac{y}{K}\right)$ est strictement positif : la solution est strictement croissante.

**Étape 2 — Utiliser la stabilité de $K$.**
En croissant, la solution se rapproche de l'équilibre stable $K$. Tant que $0<y<K$, on a $y'>0$ : la solution ne peut pas franchir $K$ et reste confinée dans $]0\,;\,K[$. Elle ne peut pas non plus atteindre $0$, puisqu'elle croît à partir de $y(0)>0$.

**Étape 3 — Écarter les distracteurs.**
B est fausse car $y$ croît au lieu de décroître ; C est fausse car la solution n'est pas constante et n'atteint pas $K$ ; D est fausse car la solution ne dépasse jamais $K$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y$ est strictement croissante et se rapproche de $K$ en restant dans $]0\,;\,K[$ ».`,
    r`**Étape 1 — Évaluer le facteur logistique.**
Pour $y(0)=1200$, on a $\dfrac{y(0)}{800}=\dfrac{1200}{800}=1{,}5$, donc $1-\dfrac{y(0)}{800}=1-1{,}5=-0{,}5$.

**Étape 2 — Calculer $y'(0)$.**
$y'(0)=0{,}25\times1200\times(-0{,}5)=300\times(-0{,}5)=-150$.

**Étape 3 — Interpréter.**
Comme $y(0)=1200>K=800$, la pente initiale est négative : la population décroît et se rapproche de $K$ en restant au-dessus de $800$. Le signe de $-150$ est bien cohérent avec ce comportement.

> **Conclusion.** On obtient $y'(0)=\boxed{-150}$.`,
    r`**Étape 1 — Remplacer $y$ par $\dfrac{k}{2}$.**
Le taux de croissance vaut $g(y)=0{,}6\,y\left(1-\dfrac{y}{k}\right)$. Au point $y=\dfrac{k}{2}$, le rapport $\dfrac{y}{k}$ vaut $\dfrac{1}{2}$, donc $1-\dfrac{y}{k}=1-\dfrac{1}{2}=\dfrac{1}{2}$.

**Étape 2 — Calculer la valeur maximale.**
$g\left(\dfrac{k}{2}\right)=0{,}6\times\dfrac{k}{2}\times\dfrac{1}{2}=\dfrac{0{,}6\,k}{4}=0{,}15\,k$.

**Étape 3 — Contrôler avec la formule du cours.**
Le maximum vaut $\dfrac{ak}{4}$ avec $a=0{,}6$, soit $\dfrac{0{,}6\,k}{4}=0{,}15\,k$. Pour $k=200$, on obtient $30$, ce qui est cohérent avec $0{,}6\times200\div4=30$.

> **Conclusion.** Le taux de croissance maximal vaut $\boxed{0{,}15k}$, soit [code]0.15*k[/code].`,
    r`**Étape 1 — Vérifier les équilibres et leur stabilité.**
Les équilibres sont $0$ et $K$. Pour $0<y<K$, $y'>0$ : les solutions s'éloignent de $0$ et se rapprochent de $K$. Pour $y>K$, $y'<0$ : les solutions descendent vers $K$. Ainsi $K$ est stable (A est vraie) et $0$ est instable (B est vraie).

**Étape 2 — Vérifier les deux comportements dynamiques.**
Si $0<y(0)<K$, la solution croît et se rapproche de $K$ sans jamais l'atteindre : elle reste confinée dans $]0\,;\,K[$. Elle ne dépasse donc pas $K$, C est fausse. Si $y(0)>K$, alors $y>K$, donc $1-\dfrac{y}{K}<0$ et $y'<0$ : la solution décroît vers $K$ en restant au-dessus de $K$, D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Tester la proposition A.**
Si $y(0)=-100<0$, alors $y<0$ et $1-\dfrac{y}{200}>1>0$. Donc $y'=0{,}5\,y\left(1-\dfrac{y}{200}\right)<0$ : la solution décroît et s'éloigne de $0$. A est fausse.

**Étape 2 — Tester B et C.**
Pour $y(0)=100$, on a $y'(0)=0{,}5\times100\times\left(1-\dfrac{100}{200}\right)=50\times0{,}5=25\ne50$ : B est fausse. De plus $0<100<200$, donc $y'(0)>0$ et la solution croît vers $K=200$ : C est fausse.

**Étape 3 — Tester D.**
Pour $y(0)=300>200$, on a $y'(0)=0{,}5\times300\times\left(1-\dfrac{300}{200}\right)=150\times(-0{,}5)=-75<0$. La solution décroît et se rapproche de l'équilibre stable $200$ en restant au-dessus. D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Si $y(0)=300$, alors la solution est strictement décroissante et se rapproche de $200$. ».`,
    r`**Étape 1 — Évaluer le facteur logistique.**
Avec $y(0)=-40$, on a $\dfrac{y(0)}{200}=\dfrac{-40}{200}=-0{,}2$. Donc $1-\dfrac{y(0)}{200}=1-(-0{,}2)=1{,}2$.

**Étape 2 — Calculer $y'(0)$.**
$y'(0)=0{,}5\times(-40)\times1{,}2=-20\times1{,}2=-24$.

**Étape 3 — Interpréter le signe.**
Comme $y(0)=-40<0$, le second membre est négatif : $y'(0)<0$. La population décroît et s'éloigne de $0$, ce qui correspond au comportement des solutions négatives du modèle logistique.

> **Conclusion.** On obtient $y'(0)=\boxed{-24}$.`,
    r`**Étape 1 — Étudier le signe de $y'$ au départ.**
Ici $K=200$ et $y(0)=300>K$. On a $y(0)>0$ et $1-\dfrac{y(0)}{200}=1-\dfrac{300}{200}=-0{,}5<0$, donc $y'(0)=0{,}5\times300\times(-0{,}5)=-75<0$ : la solution commence par décroître.

**Étape 2 — Montrer que la courbe reste au-dessus de $y=200$.**
Tant qu'une solution vérifie $y>K=200$, on a $y>0$ et $1-\dfrac{y}{K}<0$, donc $y'<0$ : elle continue de décroître vers $K$. D'après le cours, pour $y_0>K$, la solution décroît vers $K$ en restant au-dessus de $K$ ; elle ne peut donc ni atteindre $200$ ni passer en dessous.

**Étape 3 — Conclure.**
La solution, initialement égale à $300$, reste strictement au-dessus de $200$ pour tout $t\ge0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Remplacer $y$ par le point de maximum.**
On a $g(y)=a\,y\left(1-\dfrac{y}{16}\right)$ et le maximum est atteint en $y=8$. Alors $\dfrac{y}{16}=\dfrac{8}{16}=\dfrac{1}{2}$, donc $1-\dfrac{y}{16}=\dfrac{1}{2}$.

**Étape 2 — Calculer la valeur maximale.**
$g(8)=a\times8\times\dfrac{1}{2}=4\,a$.

**Étape 3 — Vérifier avec la formule générale.**
Pour $K=16$, le maximum vaut $\dfrac{aK}{4}=\dfrac{16\,a}{4}=4\,a$. Pour $a=0{,}5$, on obtient $2$, et en effet $g(8)=0{,}5\times8\times0{,}5=2$.

> **Conclusion.** Le taux de croissance maximal vaut $\boxed{4a}$, soit [code]4*a[/code].`,
    r`**Étape 1 — Vérifier la proposition B.**
La fonction constante $t\mapsto K$ vérifie $y'=0$ et $a\,K\left(1-\dfrac{K}{K}\right)=0$ : elle est solution. Par unicité de la solution passant par $y(0)=K$, toute solution avec $y(0)=K$ est cette fonction constante. B est vraie.

**Étape 2 — Écarter A et D.**
Si $y(0)<0$, alors $y<0$ et $1-\dfrac{y}{K}>0$, donc $y'<0$ : la solution décroît et s'éloigne de $0$. A est fausse. Si $y(0)>K$, alors $1-\dfrac{y}{K}<0$, donc $y'<0$ : la solution décroît et se rapproche de $K$. D est fausse.

**Étape 3 — Écarter C.**
Si $0<y(0)<K$, la solution croît vers $K$ sans jamais l'atteindre : elle reste confinée dans $]0\,;\,K[$. C est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Si $y(0)=K$, alors $y$ est la fonction constante égale à $K$ sur $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Identifier $K$.**
L'équilibre stable non nul est la capacité d'accueil $K$. Ici, $y=400$ est un équilibre stable, donc $K=400$.

**Étape 2 — Déterminer $a$ grâce à $y'(0)$.**
Pour $y(0)=100$, on a $y'(0)=a\times100\times\left(1-\dfrac{100}{400}\right)=100a\times\dfrac{3}{4}=75a$. Donc $75a=15$, d'où $a=\dfrac{15}{75}=0{,}2$.

**Étape 3 — Calculer le taux de croissance maximal.**
Le maximum de $g(y)=a\,y\left(1-\dfrac{y}{K}\right)$ vaut $\dfrac{aK}{4}$. Ainsi $\dfrac{aK}{4}=\dfrac{0{,}2\times400}{4}=\dfrac{80}{4}=20$.

**Étape 4 — Contrôler.**
Le maximum est atteint en $y=\dfrac{K}{2}=200$ et vaut $g(200)=0{,}2\times200\times(1-0{,}5)=20$. On vérifie aussi que $y'(0)=0{,}2\times100\times0{,}75=15$.

> **Conclusion.** Le taux de croissance maximal vaut $\boxed{20}$.`,
    r`**Étape 1 — Vérifier les équilibres.**
Les solutions constantes annulent $y'=0{,}3\,y\left(1-\dfrac{y}{500}\right)$. On obtient $y=0$ ou $y=500$. A est vraie.

**Étape 2 — Vérifier le maximum et la pente en $y=100$.**
Le taux de croissance $g(y)$ est maximal en $y=\dfrac{K}{2}=250$, et non en $y=500$. B est fausse. Pour $y(0)=100$, $y'(0)=0{,}3\times100\times\left(1-\dfrac{100}{500}\right)=30\times0{,}8=24$. C est vraie.

**Étape 3 — Vérifier le cas $y(0)=600$.**
Comme $600>500$, on a $1-\dfrac{600}{500}=-0{,}2<0$ et $y'(0)=0{,}3\times600\times(-0{,}2)=-36<0$. La solution décroît vers $500$ en restant au-dessus de $500$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Développer $g(y)$.**
Avec $a=0{,}8$ et $K=25$, $g(y)=0{,}8\,y\left(1-\dfrac{y}{25}\right)=0{,}8\,y-0{,}032\,y^2$.

**Étape 2 — Identifier le sommet de la parabole.**
Le maximum de $g$ est atteint en $\beta=\dfrac{K}{2}=12{,}5$ et vaut $M=\dfrac{aK}{4}=\dfrac{0{,}8\times25}{4}=5$. Le coefficient de $y^2$ est $-\alpha=-\dfrac{a}{K}=-0{,}032$.

**Étape 3 — Écrire la forme canonique.**
Ainsi $g(y)=5-0{,}032(y-12{,}5)^2$. En développant : $5-0{,}032(y^2-25y+156{,}25)=5-0{,}032y^2+0{,}8y-5=0{,}8y-0{,}032y^2$, ce qui redonne bien $g(y)$.

> **Conclusion.** La forme canonique est $\boxed{5-0{,}032(y-12{,}5)^2}$, soit [code]5-0.032*(y-12.5)^2[/code].`,
    r`**Étape 1 — Utiliser le taux de croissance maximal.**
L'équilibre stable est $K=150$. Le maximum de $g(y)=a\,y\left(1-\dfrac{y}{K}\right)$ vaut $\dfrac{aK}{4}$ et est atteint en $y=\dfrac{K}{2}=75$. Donc $\dfrac{150a}{4}=18$, soit $37{,}5\,a=18$ et $a=\dfrac{18}{37{,}5}=0{,}48$.

**Étape 2 — Calculer $y'(0)$.**
Pour $y(0)=50$, $y'(0)=0{,}48\times50\times\left(1-\dfrac{50}{150}\right)=24\times\dfrac{2}{3}=16$.

**Étape 3 — Écarter les distracteurs.**
B correspond à l'oubli du facteur $4$ dans $\dfrac{aK}{4}$ : avec $a=0{,}12$, on trouve $4$. C oublie le facteur $1-\dfrac{y}{K}$ et donne $0{,}48\times50=24$. D est la moitié du maximum $18$, sans lien avec $y'(0)$. Seule A donne $16$.

> **Conclusion.** La bonne réponse est la proposition A : « $16$ ».`,
    r`**Étape 1 — Poser l'équation vérifiée par $y_0$.**
La pente initiale vaut $y'(0)=0{,}5\,y_0\left(1-\dfrac{y_0}{100}\right)$. On cherche $y_0<0$ tel que cette quantité égale $-12$, soit $0{,}5\,y_0\left(1-\dfrac{y_0}{100}\right)=-12$.

**Étape 2 — Se ramener à une équation du second degré.**
En divisant par $0{,}5$, on obtient $y_0\left(1-\dfrac{y_0}{100}\right)=-24$. En multipliant par $100$ : $100y_0-y_0^2=-2400$, soit $y_0^2-100y_0-2400=0$.

**Étape 3 — Résoudre.**
Le discriminant vaut $\Delta=(-100)^2-4\times1\times(-2400)=10000+9600=19600$, et $\sqrt{19600}=140$. Les solutions sont $y_0=\dfrac{100-140}{2}=-20$ et $y_0=\dfrac{100+140}{2}=120$.

**Étape 4 — Choisir la solution négative.**
On veut $y_0<0$, donc $y_0=-20$. Vérification : $0{,}5\times(-20)\times\left(1-\dfrac{-20}{100}\right)=-10\times1{,}2=-12$.

> **Conclusion.** La valeur initiale cherchée est $y_0=\boxed{-20}$.`,
    r`**Étape 1 — Calculer le maximum et l'étudier.**
Ici $a=0{,}6$ et $K=80$. Le taux de croissance $g(y)=0{,}6\,y\left(1-\dfrac{y}{80}\right)$ est maximal en $y=\dfrac{K}{2}=40$, et ce maximum vaut $\dfrac{aK}{4}=\dfrac{0{,}6\times80}{4}=12$. Donc A est fausse (elle donne $aK=48$) et B est fausse (le maximum est en $40$, pas en $80$).

**Étape 2 — Tester la pente pour $y(0)=20$.**
$y'(0)=0{,}6\times20\times\left(1-\dfrac{20}{80}\right)=12\times0{,}75=9\ne12$. C est fausse.

**Étape 3 — Tester $y(0)=100$.**
Comme $100>80$, on a $y'(0)=0{,}6\times100\times\left(1-\dfrac{100}{80}\right)=60\times(-0{,}25)=-15<0$. La solution décroît vers $80$ en restant au-dessus de $80$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Pour $y(0)=100$, la solution est strictement décroissante, reste au-dessus de $80$ et $y'(0)=-15$. ».`,
    r`**Étape 1 — Vérifier A et B.**
Les équilibres annulent $0{,}5\,y\left(1-\dfrac{y}{120}\right)$, donc $y=0$ ou $y=120$ : B est vraie. Le taux de croissance maximal vaut $\dfrac{aK}{4}=\dfrac{0{,}5\times120}{4}=\dfrac{60}{4}=15$, et non $60$ : A est fausse.

**Étape 2 — Vérifier C.**
Pour $y(0)=30$, on a $y'(0)=0{,}5\times30\times\left(1-\dfrac{30}{120}\right)=15\times\left(1-\dfrac{1}{4}\right)=15\times\dfrac{3}{4}=11{,}25$. C est vraie.

**Étape 3 — Vérifier D.**
Pour $y(0)=180>120$, on a $y'(0)=0{,}5\times180\times\left(1-\dfrac{180}{120}\right)=90\times(-0{,}5)=-45<0$. La solution est strictement décroissante et, d'après le cours, elle reste strictement au-dessus de $120$ pour tout $t\ge0$. D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
  ],
  "tle-equations-differentielles-logistique-s2": [
    r`**Étape 1 — Écrire la forme générale.**
L'équation logistique s'écrit $y' = a\,y\left(1 - \dfrac{y}{K}\right) = a\,y - \dfrac{a}{K}y^2$, avec $a > 0$ et $K > 0$.

**Étape 2 — Comparer les deux écritures.**
En identifiant $0{,}4\,y\left(1 - \dfrac{y}{250}\right)$ à $a\,y\left(1 - \dfrac{y}{K}\right)$, on lit directement $a = 0{,}4$ et $K = 250$.

**Étape 3 — Écarter les distracteurs.**
A confond $K$ avec son inverse $\dfrac{1}{K}$ ; C échange $a$ et $K$ ; D confond $a$ avec le rapport $\dfrac{a}{K}$, qui est le coefficient de $y^2$ au signe près. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a = 0{,}4$ et $K = 250$ ».`,
    r`**Étape 1 — Identifier K et y0.**
L'équation est de la forme $y' = a\,y\left(1 - \dfrac{y}{K}\right)$ avec $a = 0{,}5$ et $K = 200$. De plus $y_0 = y(0) = 50$, et l'on a bien $0 < y_0 < K$.

**Étape 2 — Appliquer la formule de A.**
$$A = \frac{K - y_0}{y_0} = \frac{200 - 50}{50} = \frac{150}{50} = 3.$$

**Étape 3 — Vérifier la condition initiale.**
$y(0) = \dfrac{K}{1 + A} = \dfrac{200}{1 + 3} = \dfrac{200}{4} = 50 = y_0$ : la valeur trouvée est cohérente.

> **Conclusion.** On obtient $A = \boxed{3}$.`,
    r`**Étape 1 — Dériver z = 1/y.**
Comme $y$ ne s'annule pas, $z = \dfrac{1}{y}$ est dérivable et
$$z' = -\frac{y'}{y^2}.$$

**Étape 2 — Remplacer y' puis simplifier.**
En utilisant $y' = 2\,y\left(1 - \dfrac{y}{50}\right)$ :
$$z' = -\frac{2\,y\left(1 - \dfrac{y}{50}\right)}{y^2} = -2\left(\frac{1}{y} - \frac{1}{50}\right) = -2z + \frac{2}{50}.$$

**Étape 3 — Reconnaître la forme du cours.**
On obtient $z' = -2z + \dfrac{1}{25}$, de la forme $z' = -az + \dfrac{a}{K}$ avec $a = 2$ et $K = 50$.

> **Conclusion.** On obtient $z' = \boxed{-2z+\dfrac{1}{25}}$, soit [code]-2*z+1/25[/code].`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Pour $y_0 \in \,]0\,;\,K[$, la solution de l'équation logistique est définie sur $\mathbb{R}$ tout entier et y est strictement croissante.

**Étape 2 — Justifier avec la formule.**
En effet, $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ avec $A = \dfrac{K - y_0}{y_0} > 0$. Pour tout réel $t$, le dénominateur $1 + A\mathrm{e}^{-at}$ est strictement positif, donc $y(t)$ existe pour tout $t \in \mathbb{R}$.

**Étape 3 — Conclure.**
Il n'y a aucune valeur interdite : l'ensemble de définition est $\mathbb{R}$.

> **Conclusion.** La solution est définie sur $\mathbb{R}$, c'est-à-dire sur « R ».`,
    r`**Étape 1 — Résoudre l'équation homogène.**
L'équation $z' = -az$ a pour solutions $z(t) = C\mathrm{e}^{-at}$, où $C$ est une constante réelle.

**Étape 2 — Trouver une solution particulière constante.**
On cherche $z = c$ constante : alors $z' = 0$ et $0 = -ac + \dfrac{a}{K}$, donc $c = \dfrac{1}{K}$.

**Étape 3 — Additionner et écarter les distracteurs.**
La solution générale est la somme de la solution particulière et de la solution homogène : $z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$, proposition A. B utilise $\mathrm{e}^{at}$ (signe de l'exposant faux) ; C prend $-\dfrac{1}{K}$ au lieu de $\dfrac{1}{K}$ ; D propose une expression qui ne vérifie pas l'équation.

> **Conclusion.** La bonne réponse est la proposition A : « $z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$ ».`,
    r`**Étape 1 — Remplacer t par 2.**
$$y(2) = \frac{100}{1 + 4\mathrm{e}^{-2\ln 2}}.$$

**Étape 2 — Simplifier l'exponentielle.**
Comme $-2\ln 2 = \ln\left(2^{-2}\right) = \ln\dfrac{1}{4}$, on a $\mathrm{e}^{-2\ln 2} = \dfrac{1}{4}$.

**Étape 3 — Calculer.**
$$y(2) = \frac{100}{1 + 4 \times \dfrac{1}{4}} = \frac{100}{1 + 1} = \frac{100}{2} = 50.$$
La population vaut donc $50$ individus à l'instant $t = 2$.

> **Conclusion.** On obtient $y(2) = \boxed{50}$.`,
    r`**Étape 1 — Utiliser la forme de la solution.**
On sait que $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ avec $A = \dfrac{K - y_0}{y_0} > 0$.

**Étape 2 — Établir la monotonie.**
La dérivée vaut $y'(t) = \dfrac{aKA\mathrm{e}^{-at}}{\left(1 + A\mathrm{e}^{-at}\right)^2}$. Tous les facteurs sont strictement positifs : $a > 0$, $K > 0$, $A > 0$ et $\mathrm{e}^{-at} > 0$. Donc $y'(t) > 0$ pour tout $t \in \mathbb{R}$.

**Étape 3 — Conclure.**
La fonction $y$ est strictement croissante sur $\mathbb{R}$, ce qui confirme le résultat du cours.

> **Conclusion.** La fonction $y$ est strictement « croissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $y_0 \in \,]0\,;\,K[$, la solution $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ est définie sur $\mathbb{R}$ tout entier : A est vraie. Sa dérivée $y'(t) = \dfrac{aKA\mathrm{e}^{-at}}{\left(1 + A\mathrm{e}^{-at}\right)^2}$ est du signe de $aKA > 0$, donc $y$ est strictement croissante : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Avec $z = \dfrac{1}{y}$, on obtient $z' = -\dfrac{y'}{y^2} = -az + \dfrac{a}{K}$ : le signe est $+$, donc C est fausse. En $t = 0$, $z(0) = \dfrac{1}{y_0}$ : D est vraie.

> **Conclusion.** La proposition A (« $y$ est définie sur $\mathbb{R}$. ») est vraie, la proposition B (« $y$ est strictement croissante sur $\mathbb{R}$. ») est vraie et la proposition D (« En posant $z = \dfrac{1}{y}$, on a $z(0) = \dfrac{1}{y_0}$. ») est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Remplacer t par 0.**
En $t = 0$, $\mathrm{e}^{-0{,}5 \times 0} = \mathrm{e}^0 = 1$, donc
$$y(0) = \frac{300}{1 + 4 \times 1} = \frac{300}{5}.$$

**Étape 2 — Calculer et interpréter.**
$y(0) = 60$. On reconnaît la forme $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ avec $K = 300$, $A = 4$ et $a = 0{,}5$.

**Étape 3 — Écarter les distracteurs.**
A confond valeur initiale et capacité $K$ ; B est le résultat de $\dfrac{300}{4}$, en oubliant le $1$ du dénominateur ; C correspondrait à $A = 1$. Seule D donne $60$.

> **Conclusion.** La bonne réponse est la proposition D : « $60$ ».`,
    r`**Étape 1 — Poser u(t) = 1 + 3e^{-0,2t}.**
On écrit $y = \dfrac{200}{u}$ avec $u(t) = 1 + 3\mathrm{e}^{-0{,}2t}$. Alors
$$u'(t) = 3 \times (-0{,}2)\mathrm{e}^{-0{,}2t} = -0{,}6\mathrm{e}^{-0{,}2t}.$$

**Étape 2 — Dériver un quotient.**
Comme $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$, on obtient
$$y'(t) = -\frac{200\,u'(t)}{u(t)^2} = \frac{200 \times 0{,}6\mathrm{e}^{-0{,}2t}}{\left(1 + 3\mathrm{e}^{-0{,}2t}\right)^2} = \frac{120\mathrm{e}^{-0{,}2t}}{\left(1 + 3\mathrm{e}^{-0{,}2t}\right)^2}.$$

**Étape 3 — Contrôler avec la formule du cours.**
On a $a = 0{,}2$, $K = 200$ et $A = 3$, donc $aKA = 0{,}2 \times 200 \times 3 = 120$ : le numérateur est bien $120\mathrm{e}^{-0{,}2t}$.

> **Conclusion.** On obtient $y'(t) = \boxed{\dfrac{120\mathrm{e}^{-0{,}2t}}{\left(1+3\mathrm{e}^{-0{,}2t}\right)^2}}$, soit [code]120*exp(-0.2*t)/(1+3*exp(-0.2*t))^2[/code].`,
    r`**Étape 1 — Calculer A.**
$A = \dfrac{K - y_0}{y_0} = \dfrac{90 - 10}{10} = 8$, donc $y(t) = \dfrac{90}{1 + 8\mathrm{e}^{-t\ln 2}}$.

**Étape 2 — Résoudre y(t) = 45.**
$$\frac{90}{1 + 8\mathrm{e}^{-t\ln 2}} = 45 \iff 1 + 8\mathrm{e}^{-t\ln 2} = 2 \iff 8\mathrm{e}^{-t\ln 2} = 1 \iff \mathrm{e}^{-t\ln 2} = \frac{1}{8}.$$

**Étape 3 — Isoler t.**
Comme $\dfrac{1}{8} = 2^{-3} = \mathrm{e}^{-3\ln 2}$, on a $-t\ln 2 = -3\ln 2$, donc $t = 3$ puisque $\ln 2 \ne 0$. La population atteint $45$ individus au bout de $3$ heures.

> **Conclusion.** La population atteint la moitié de $K$ au bout de $\boxed{3}$ heures.`,
    r`**Étape 1 — Lire les paramètres.**
On a $a = 0{,}1$, $K = 80$ et $y_0 = 20$, avec $0 < y_0 < K$.

**Étape 2 — Calculer A.**
$$A = \frac{K - y_0}{y_0} = \frac{80 - 20}{20} = \frac{60}{20} = 3.$$

**Étape 3 — Écrire la solution et vérifier.**
La solution est $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}} = \dfrac{80}{1 + 3\mathrm{e}^{-0{,}1t}}$. On vérifie $y(0) = \dfrac{80}{1 + 3} = 20 = y_0$.

> **Conclusion.** On obtient $y(t) = \boxed{\dfrac{80}{1+3\mathrm{e}^{-0{,}1t}}}$, soit [code]80/(1+3*exp(-0.1*t))[/code].`,
    r`**Étape 1 — Utiliser la condition initiale.**
En $t = 0$, $z(0) = \dfrac{1}{y(0)} = \dfrac{1}{y_0}$. La formule $z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$ donne aussi $z(0) = \dfrac{1}{K} + C$.

**Étape 2 — Isoler C.**
On obtient $C = \dfrac{1}{y_0} - \dfrac{1}{K} = \dfrac{K - y_0}{K y_0}$, proposition C.

**Étape 3 — Écarter les distracteurs.**
A est l'opposé de C (erreur de signe) ; B est la constante $A$ de la forme logistique $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$, pas $C$ ; D additionne $\dfrac{1}{y_0}$ et $\dfrac{1}{K}$ au lieu de soustraire.

> **Conclusion.** La bonne réponse est la proposition C : « $C = \dfrac{K - y_0}{K y_0}$ ».`,
    r`**Étape 1 — Calculer u' et y'.**
$u(t) = 1 + A\mathrm{e}^{-at}$ donne $u'(t) = -aA\mathrm{e}^{-at}$ : A est vraie. Comme $y = \dfrac{K}{u}$, on a $y' = -\dfrac{K u'}{u^2} = \dfrac{aKA\mathrm{e}^{-at}}{u(t)^2}$ : B est fausse car il manque le carré au dénominateur.

**Étape 2 — Vérifier l'équation pour C.**
$a\,y\left(1 - \dfrac{y}{K}\right) = \dfrac{aK}{u}\left(1 - \dfrac{1}{u}\right) = \dfrac{aK(u - 1)}{u^2} = \dfrac{aKA\mathrm{e}^{-at}}{u^2}$ car $u - 1 = A\mathrm{e}^{-at}$ : C est vraie.

**Étape 3 — Vérifier la condition initiale.**
$y(0) = \dfrac{K}{1 + A}$, qui vaut $y_0$ car $1 + A = \dfrac{K}{y_0}$. D est fausse (signe $-$ au lieu de $+$).

> **Conclusion.** La proposition A (« $u'(t) = -aA\mathrm{e}^{-at}$ ») est vraie et la proposition C (« $a\,y(t)\left(1 - \dfrac{y(t)}{K}\right) = \dfrac{aKA\mathrm{e}^{-at}}{u(t)^2}$ ») est vraie ; les propositions B et D sont fausses.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $K = 500$, $A = 4$ et $a = 0{,}2$. La condition initiale est $y(0) = \dfrac{500}{1 + 4} = 100$.

**Étape 2 — Dériver à l'aide de la formule du cours.**
Avec $u(t) = 1 + 4\mathrm{e}^{-0{,}2t}$, $y'(t) = \dfrac{aKA\mathrm{e}^{-at}}{u(t)^2}$. En $t = 0$, $u(0) = 5$, donc
$$y'(0) = \frac{0{,}2 \times 500 \times 4}{5^2} = \frac{400}{25} = 16.$$

**Étape 3 — Contrôler par l'équation différentielle.**
$y$ vérifie $y' = 0{,}2\,y\left(1 - \dfrac{y}{500}\right)$, donc $y'(0) = 0{,}2 \times 100 \times \left(1 - \dfrac{100}{500}\right) = 20 \times 0{,}8 = 16$. Les deux calculs concordent.

> **Conclusion.** On obtient $y'(0) = \boxed{16}$.`,
    r`**Étape 1 — Écrire la forme générale de z.**
La fonction $z = \dfrac{1}{y}$ vérifie $z' = -az + \dfrac{a}{K}$, donc $z(t) = \dfrac{1}{K} + C\mathrm{e}^{-at}$ avec $a = 0{,}5$ et $K = 50$.

**Étape 2 — Déterminer C.**
En $t = 0$, $z(0) = \dfrac{1}{y(0)} = \dfrac{1}{10}$. Donc $C = z(0) - \dfrac{1}{K} = \dfrac{1}{10} - \dfrac{1}{50} = \dfrac{5 - 1}{50} = \dfrac{4}{50} = \dfrac{2}{25}$.

**Étape 3 — Conclure et vérifier.**
Ainsi $z(t) = \dfrac{1}{50} + \dfrac{2}{25}\mathrm{e}^{-0{,}5t}$. On contrôle que $z(0) = \dfrac{1}{50} + \dfrac{4}{50} = \dfrac{1}{10} = \dfrac{1}{y_0}$.

> **Conclusion.** On obtient $z(t) = \boxed{\dfrac{1}{50}+\dfrac{2}{25}\mathrm{e}^{-0{,}5t}}$, soit [code]1/50+2/25*exp(-0.5*t)[/code].`,
    r`**Étape 1 — Traduire la condition sur la pente.**
La fonction $y$ vérifie l'équation différentielle, donc en $t = 0$ :
$$y'(0) = 0{,}1\,y_0\left(1 - \frac{y_0}{200}\right) = 5.$$

**Étape 2 — Résoudre l'équation en y0.**
En divisant par $0{,}1$ : $y_0\left(1 - \dfrac{y_0}{200}\right) = 50$. En multipliant par $200$ : $200y_0 - y_0^2 = 10\,000$, soit $y_0^2 - 200y_0 + 10\,000 = 0$. On reconnaît $(y_0 - 100)^2 = 0$, donc l'unique solution est $y_0 = 100$.

**Étape 3 — Vérifier.**
$100 \in \,]0\,;\,200[$ et $y'(0) = 0{,}1 \times 100 \times (1 - 0{,}5) = 5$. La constante $A$ vaut alors $\dfrac{200 - 100}{100} = 1$.

> **Conclusion.** On obtient $y_0 = \boxed{100}$.`,
    r`**Étape 1 — Partir de la forme du cours.**
On sait que $y(t) = \dfrac{K}{1 + A\mathrm{e}^{-at}}$ avec $A = \dfrac{K - y_0}{y_0}$.

**Étape 2 — Multiplier par y0 en haut et en bas.**
$$y(t) = \frac{K \times y_0}{y_0\left(1 + \dfrac{K - y_0}{y_0}\mathrm{e}^{-at}\right)} = \frac{K y_0}{y_0 + (K - y_0)\mathrm{e}^{-at}}.$$
C'est la proposition A.

**Étape 3 — Écarter les distracteurs.**
B a un signe $-$ devant $(K - y_0)\mathrm{e}^{-at}$ ; C remplace $y_0$ par $K$ au dénominateur ; D utilise $\mathrm{e}^{at}$ au lieu de $\mathrm{e}^{-at}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{K y_0}{y_0 + (K - y_0)\mathrm{e}^{-at}}$ ».`,
    r`**Étape 1 — Étudier la valeur initiale.**
$y(0) = \dfrac{1200}{1 + 5} = 200$ : A est vraie.

**Étape 2 — Trouver la limite et le sens de variation.**
Comme $a > 0$, $\mathrm{e}^{-0{,}6t} \to 0$ quand $t \to +\infty$, donc $y(t) \to 1200$ : B est vraie. De plus $y_0 = 200 \in \,]0\,;\,1200[$ et $a > 0$, donc $y$ est strictement croissante : C est fausse.

**Étape 3 — Résoudre y(t) = 600.**
L'équation $y(t) = 600$ donne
$$1 + 5\mathrm{e}^{-0{,}6t} = 2 \iff \mathrm{e}^{-0{,}6t} = \frac{1}{5} \iff t = \frac{\ln 5}{0{,}6}.$$
Donc D est vraie.

> **Conclusion.** La proposition A (« La population initiale est $y(0) = 200$. ») est vraie, la proposition B (« La population tend vers $1200$ quand $t$ tend vers $+\infty$. ») est vraie et la proposition D (« La population atteint $600$ individus au bout de $t = \dfrac{\ln 5}{0{,}6}$ années. ») est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier K, y0 et A.**
L'asymptote horizontale en $+\infty$ est $y = K$, donc $K = 200$. La courbe passe par $(0\,;\,40)$, donc $y_0 = 40$. Ainsi
$$A = \frac{K - y_0}{y_0} = \frac{200 - 40}{40} = \frac{160}{40} = 4.$$

**Étape 2 — Utiliser y(1) = 100.**
$y(t) = \dfrac{200}{1 + 4\mathrm{e}^{-at}}$, donc
$$\frac{200}{1 + 4\mathrm{e}^{-a}} = 100 \iff 1 + 4\mathrm{e}^{-a} = 2 \iff 4\mathrm{e}^{-a} = 1 \iff \mathrm{e}^{-a} = \frac{1}{4}.$$

**Étape 3 — Isoler a et écarter les distracteurs.**
Comme $\mathrm{e}^{-a} = \dfrac{1}{4}$, on a $-a = -\ln 4$, soit $a = \ln 4$, proposition D. A correspond à $\mathrm{e}^{-a} = \dfrac{1}{2}$, B à $\mathrm{e}^{-a} = \dfrac{1}{8}$, C à une division erronée par $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $a = \ln 4$ ».`,
  ],
  "tle-equations-differentielles-logistique-s3": [
    r`**Étape 1 — Identifier les paramètres.**
On a $K=800$ et $y_0=200$, avec $a=0{,}4$. La constante se calcule par la formule $A=\dfrac{K-y_0}{y_0}$.

**Étape 2 — Calculer $A$.**
$$A=\frac{800-200}{200}=\frac{600}{200}=3.$$
La solution s'écrit donc $y(t)=\dfrac{800}{1+3\mathrm{e}^{-0{,}4t}}$.

**Étape 3 — Écarter les distracteurs.**
La proposition A vaut $\frac{K}{y_0}=\frac{800}{200}=4$, la proposition B est son inverse $\frac{1}{4}$ et la proposition D est l'inverse de $A$, soit $\frac{1}{3}$. Seule la proposition C donne $A=3$.

> **Conclusion.** La bonne réponse est la proposition C : « $A=3$ ».`,
    r`**Étape 1 — Rappeler la condition du point d'inflexion.**
La dérivée seconde s'annule lorsque $y=\dfrac{K}{2}$ : le point d'inflexion est donc le point de la courbe dont l'ordonnée vaut la moitié de la capacité d'accueil.

**Étape 2 — Calculer l'ordonnée.**
Ici $K=900$, donc
$$y=\frac{K}{2}=\frac{900}{2}=450.$$

**Étape 3 — Vérifier la cohérence.**
La courbe croît de $0$ vers $900$ : la valeur $450$ est bien comprise entre $0$ et $K$, et c'est en ce point que la pente est maximale, égale à $\dfrac{aK}{4}$.

> **Conclusion.** L'ordonnée du point d'inflexion est $\boxed{450}$.`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
Pour $0<y_0<K$, on a $A=\dfrac{K-y_0}{y_0}>0$. La solution s'écrit $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$ avec $a>0$.

**Étape 2 — Justifier la croissance.**
Le dénominateur $1+A\mathrm{e}^{-at}$ est strictement positif et sa dérivée $-aA\mathrm{e}^{-at}$ est strictement négative : il décroît strictement sur $\mathbb{R}$. Comme $K>0$ est constant, $y$ est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Interpréter la limite.**
La fonction croît ainsi de $0$ vers $K$ : pour tout $t$, $y'(t)=a\,y(t)\left(1-\frac{y(t)}{K}\right)>0$ car $0<y(t)<K$.

> **Conclusion.** La fonction $y$ est strictement « croissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Identifier les paramètres du modèle.**
On lit $a=0{,}5$, $K=800$ et $y(0)=y_0=200$. La solution générale est $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$.

**Étape 2 — Calculer la constante $A$.**
$$A=\frac{K-y_0}{y_0}=\frac{800-200}{200}=\frac{600}{200}=3.$$

**Étape 3 — Écrire la solution.**
En remplaçant $K$, $A$ et $a$ : $y(t)=\dfrac{800}{1+3\mathrm{e}^{-0{,}5t}}$.

**Étape 4 — Vérifier.**
$y(0)=\dfrac{800}{1+3}=\dfrac{800}{4}=200$, ce qui correspond bien à la condition initiale $y(0)=200$.

> **Conclusion.** On obtient $y(t)=\boxed{\dfrac{800}{1+3\mathrm{e}^{-0{,}5t}}}$, soit [code]800/(1+3*exp(-0.5*t))[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Comme $0<y_0<K$, on a $K-y_0>0$ et $y_0>0$, donc $A=\dfrac{K-y_0}{y_0}>0$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Avec $A>0$ et $a>0$, $\mathrm{e}^{-at}\to+\infty$ quand $t\to-\infty$ et $\mathrm{e}^{-at}\to0$ quand $t\to+\infty$. Ainsi $\lim_{t\to-\infty}y(t)=0$ et $\lim_{t\to+\infty}y(t)=K$ : C est vraie. Le dénominateur $1+A\mathrm{e}^{-at}$ décroît, donc $y$ croît strictement : D est vraie.

**Étape 3 — Écarter la proposition B.**
La dérivée seconde $y''=a\,y'\left(1-\frac{2y}{K}\right)$ change de signe en $t_i$ : la courbe est convexe avant $t_i$ puis concave après. Elle n'est pas convexe sur tout $\mathbb{R}$ : B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Lire les paramètres.**
En comparant avec $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$, on identifie $K=900$, $A=2$ et $a=0{,}4$.

**Étape 2 — Appliquer la formule de l'abscisse.**
Le point d'inflexion est atteint lorsque $y=\frac{K}{2}$, soit $t_i=\dfrac{1}{a}\ln A$.
$$t_i=\frac{1}{0{,}4}\ln 2=2{,}5\ln 2.$$

**Étape 3 — Calculer l'arrondi.**
Comme $\ln 2\approx 0{,}6931$, on obtient $t_i\approx 2{,}5\times 0{,}6931\approx 1{,}7329$, soit $1{,}73$ au centième.

> **Conclusion.** L'abscisse du point d'inflexion est $t_i\approx\boxed{1{,}73}$ (valeur exacte $2{,}5\ln 2$).`,
    r`**Étape 1 — Localiser le maximum de la pente.**
La pente de la courbe est $y'$. La dérivée seconde $y''=a\,y'\left(1-\frac{2y}{K}\right)$ s'annule pour $y=\frac{K}{2}$, où $y'$ est maximal.

**Étape 2 — Calculer la pente maximale.**
En $y=\frac{K}{2}$, on a $y\left(1-\frac{y}{K}\right)=\frac{K}{2}\times\frac{1}{2}=\frac{K}{4}$, donc $y'_{\max}=a\times\frac{K}{4}=\frac{aK}{4}$.

**Étape 3 — Application numérique.**
$$\frac{aK}{4}=\frac{0{,}4\times 800}{4}=\frac{320}{4}=80.$$
La pente maximale vaut $80$ individus par an, ce qui correspond à la proposition D. Les propositions A, B et C correspondent à des erreurs de division.

> **Conclusion.** La bonne réponse est la proposition D : « $80$ individus par an ».`,
    r`**Étape 1 — Calculer la constante $A$.**
On a $y_0=250$ et $K=1000$, donc $A=\dfrac{1000-250}{250}=\dfrac{750}{250}=3$.

**Étape 2 — Évaluer $y(10)$.**
$$y(10)=\frac{1000}{1+3\mathrm{e}^{-0{,}2\times 10}}=\frac{1000}{1+3\mathrm{e}^{-2}}.$$
Comme $\mathrm{e}^{-2}\approx 0{,}1353$, le dénominateur vaut environ $1+0{,}4060=1{,}4060$.

**Étape 3 — Calculer et arrondir.**
$y(10)\approx\dfrac{1000}{1{,}4060}\approx 711{,}23$, donc $711$ à l'unité.

> **Conclusion.** On obtient $y(10)\approx\boxed{711}$ individus.`,
    r`**Étape 1 — Signe de la dérivée seconde.**
On sait que $y''=a\,y'\left(1-\frac{2y}{K}\right)$, avec $a>0$ et $y'>0$. Le signe de $y''$ est donc celui de $1-\frac{2y}{K}$.

**Étape 2 — Relier $y$ et $t$.**
La fonction $y$ est strictement croissante et $y(t_i)=\frac{K}{2}$. Ainsi $y(t)>\frac{K}{2}$ si et seulement si $t>t_i$, et alors $1-\frac{2y}{K}<0$, donc $y''<0$.

**Étape 3 — Conclure et écarter les distracteurs.**
La courbe est concave sur $[t_i\,;\,+\infty[$ : proposition B. Avant $t_i$, elle est convexe (A est fausse) ; elle n'est pas concave sur tout $\mathbb{R}$ (C fausse) ; le choix de $0$ dans D est arbitraire.

> **Conclusion.** La bonne réponse est la proposition B : « $[t_i\,;\,+\infty[$ ».`,
    r`**Étape 1 — Vérifier la proposition D.**
La dérivée seconde $y''=a\,y'\left(1-\frac{2y}{K}\right)$ s'annule en $t_i$ en changeant de signe : $y'$ y est maximal. En $y=\frac{K}{2}$, on a $y'=a\times\frac{K}{2}\left(1-\frac{1}{2}\right)=\frac{aK}{4}$. D est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La courbe est symétrique par rapport à $I$ : pour tout réel $s$, $y(t_i+s)+y(t_i-s)=K$. B et C sont vraies.

**Étape 3 — Écarter la proposition A.**
La pente de la tangente en $I$ est $y'(t_i)=\frac{aK}{4}$, et non $\frac{aK}{2}$ : A est fausse.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Se souvenir de la méthode du cours.**
Le cours indique que le changement de variable $z=\frac{1}{y}$ ramène l'équation logistique à une équation linéaire.

**Étape 2 — Vérifier le calcul.**
Comme $y=\frac{1}{z}$, on a $y'=-\frac{z'}{z^2}$. En remplaçant dans $y'=a\,y\left(1-\frac{y}{K}\right)$ :
$$-\frac{z'}{z^2}=a\,\frac{1}{z}\left(1-\frac{1}{Kz}\right).$$
En multipliant par $-z^2$, on obtient $z'=-az+\frac{a}{K}$, équation linéaire.

**Étape 3 — Conclure.**
Le changement de variable demandé est donc $z=\frac{1}{y}$.

> **Conclusion.** Le changement de variable est « z=1/y ».`,
    r`**Étape 1 — Équation vérifiée par $z$.**
Avec $z=\frac{1}{y}$, on obtient $z'=-az+\frac{a}{K}=-0{,}2z+\frac{0{,}2}{400}$, soit $z'+0{,}2z=0{,}0005$.

**Étape 2 — Résoudre l'équation linéaire.**
Les solutions sont $z(t)=\frac{1}{K}+C\mathrm{e}^{-at}=0{,}0025+C\mathrm{e}^{-0{,}2t}$. La condition $y(0)=100$ donne $z(0)=\frac{1}{100}=0{,}01$, donc $C=0{,}01-0{,}0025=0{,}0075$.

**Étape 3 — Vérifier.**
$z(0)=0{,}0025+0{,}0075=0{,}01=\frac{1}{100}$ et $z(t)\to 0{,}0025=\frac{1}{400}$ quand $t\to+\infty$. On en déduit $y(t)=\frac{1}{z(t)}=\frac{400}{1+3\mathrm{e}^{-0{,}2t}}$.

> **Conclusion.** On obtient $z(t)=\boxed{0{,}0025+0{,}0075\mathrm{e}^{-0{,}2t}}$, soit [code]0.0025+0.0075*exp(-0.2*t)[/code].`,
    r`**Étape 1 — Identifier $K$, $A$ et $a$.**
En comparant avec $y(t)=\dfrac{K}{1+A\mathrm{e}^{-at}}$, on lit $K=1200$, $A=5$ et $a=0{,}3$.

**Étape 2 — Utiliser la formule de l'abscisse du point d'inflexion.**
La croissance est la plus rapide au point d'inflexion, d'abscisse $t_i=\dfrac{1}{a}\ln A$ :
$$t_i=\frac{1}{0{,}3}\ln 5=\frac{10}{3}\ln 5.$$

**Étape 3 — Écarter les distracteurs.**
La proposition B utilise $a=\frac{3}{10}$ à la place de $\frac{1}{a}$, la proposition C donne un temps négatif et la proposition D oublie le facteur $\frac{1}{a}$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $t=\dfrac{10}{3}\ln 5$ ».`,
    r`**Étape 1 — Situer $A$.**
On a $K-y_0<0$ et $y_0>0$, donc $A=\dfrac{K-y_0}{y_0}<0$. De plus $A=\dfrac{K}{y_0}-1>-1$ car $\dfrac{K}{y_0}>0$. Ainsi $A\in\,]-1\,;\,0[$ : la proposition A est vraie.

**Étape 2 — Étudier le sens de variation.**
Avec $A\in\,]-1\,;\,0[$, pour $t\ge 0$ le dénominateur $1+A\mathrm{e}^{-at}$ est positif et croît vers $1$ : la fonction $y$ décroît strictement de $y_0$ vers $K$. La proposition D est fausse.

**Étape 3 — Limite et position par rapport à $K$.**
Comme $y$ décroît de $y_0>K$ vers $K$, on a $y(t)\ge K$ pour tout $t\ge 0$ (C vraie) et $\lim_{t\to+\infty}y(t)=K\ne 0$ (B fausse).

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer $A$.**
$A=\dfrac{1000-200}{200}=4$, donc $y(t)=\dfrac{1000}{1+4\mathrm{e}^{-0{,}5t}}$.

**Étape 2 — Résoudre $y(t)=800$.**
$$\frac{1000}{1+4\mathrm{e}^{-0{,}5t}}=800\iff 1+4\mathrm{e}^{-0{,}5t}=1{,}25\iff \mathrm{e}^{-0{,}5t}=\frac{1}{16}.$$
En prenant le logarithme : $-0{,}5t=-\ln 16$, donc $t=2\ln 16=8\ln 2$.

**Étape 3 — Arrondir.**
Comme $\ln 2\approx 0{,}6931$, on obtient $t\approx 5{,}5452$, soit $5{,}55$ au centième.

> **Conclusion.** La population atteint $800$ individus au bout de $t\approx\boxed{5{,}55}$ (soit $8\ln 2$).`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $a=0{,}2$, $K=600$ et $y_0=900$. Comme $y_0>K$, la constante $A$ est négative.

**Étape 2 — Calculer $A$.**
$$A=\frac{K-y_0}{y_0}=\frac{600-900}{900}=\frac{-300}{900}=-\frac{1}{3}.$$
On a bien $A\in\,]-1\,;\,0[$.

**Étape 3 — Écrire et vérifier la solution.**
$y(t)=\dfrac{600}{1-\frac{1}{3}\mathrm{e}^{-0{,}2t}}$. En $t=0$ : $y(0)=\dfrac{600}{1-\frac{1}{3}}=\dfrac{600}{\frac{2}{3}}=900$. Quand $t\to+\infty$, $\mathrm{e}^{-0{,}2t}\to 0$, donc $y(t)\to 600=K$.

> **Conclusion.** On obtient $y(t)=\boxed{\dfrac{600}{1-\frac{1}{3}\mathrm{e}^{-0{,}2t}}}$, soit [code]600/(1-exp(-0.2*t)/3)[/code].`,
    r`**Étape 1 — Trouver $K$ grâce à la pente maximale.**
La pente maximale vaut $\dfrac{aK}{4}=125$. Donc $K=\dfrac{4\times 125}{0{,}5}=1000$.

**Étape 2 — Trouver $A$ grâce à $t_i$.**
On a $t_i=\dfrac{1}{a}\ln A$, donc $\ln A=a\,t_i=0{,}5\times 2\ln 3=\ln 3$, d'où $A=3$.

**Étape 3 — Calculer $y_0$.**
De $A=\dfrac{K-y_0}{y_0}$, on tire $y_0=\dfrac{K}{1+A}=\dfrac{1000}{4}=250$.

**Étape 4 — Vérifier.**
$A=\dfrac{1000-250}{250}=3$ et $t_i=\dfrac{1}{0{,}5}\ln 3=2\ln 3$ : les données sont bien respectées.

> **Conclusion.** On obtient $y_0=\boxed{250}$.`,
    r`**Étape 1 — Calculer $A$.**
$A=\dfrac{K-y_0}{y_0}=\dfrac{200-(-50)}{-50}=\dfrac{250}{-50}=-5$. Ainsi $y(t)=\dfrac{200}{1-5\mathrm{e}^{-0{,}5t}}$.

**Étape 2 — Résoudre $1-5\mathrm{e}^{-0{,}5t}=0$.**
On isole l'exponentielle : $\mathrm{e}^{-0{,}5t}=\frac{1}{5}$, puis $-0{,}5t=-\ln 5$, d'où $t=\dfrac{\ln 5}{0{,}5}=2\ln 5$.

**Étape 3 — Écarter les distracteurs.**
La proposition A donne un temps négatif, la proposition B omet le facteur $\frac{1}{a}=2$ et la proposition D utilise le rapport $\frac{K}{\lvert y_0\rvert}=4$ au lieu de $\frac{K-y_0}{-y_0}=5$. La valeur cherchée est donc $2\ln 5$.

> **Conclusion.** La bonne réponse est la proposition C : « $t=2\ln 5$ ».`,
    r`**Étape 1 — Déterminer $a$.**
La pente maximale vaut $\dfrac{aK}{4}=150$, donc $a=\dfrac{4\times 150}{1200}=0{,}5$.

**Étape 2 — Déterminer $A$.**
L'abscisse du point d'inflexion vérifie $t_i=\dfrac{1}{a}\ln A$. Ainsi $\ln A=a\,t_i=0{,}5\times 2\ln 3=\ln 3$, d'où $A=3$.

**Étape 3 — Écrire et vérifier la solution.**
$y(t)=\dfrac{1200}{1+3\mathrm{e}^{-0{,}5t}}$. On vérifie $y_0=\dfrac{K}{1+A}=\dfrac{1200}{4}=300$, donc $A=\dfrac{1200-300}{300}=3$, et $t_i=\dfrac{1}{0{,}5}\ln 3=2\ln 3$.

> **Conclusion.** On obtient $y(t)=\boxed{\dfrac{1200}{1+3\mathrm{e}^{-0{,}5t}}}$, soit [code]1200/(1+3*exp(-0.5*t))[/code].`,
    r`**Étape 1 — Identifier les paramètres et la pente maximale.**
On a $K=900$, $A=2$ et $a=0{,}3$. La pente maximale vaut $\dfrac{aK}{4}=\dfrac{0{,}3\times 900}{4}=\dfrac{270}{4}=67{,}5$ individus par an, et elle est atteinte en $y=\frac{K}{2}=450$. La proposition C est vraie ; la proposition A confond avec $aK=270$.

**Étape 2 — Vérifier l'abscisse du point d'inflexion.**
$t_i=\dfrac{1}{a}\ln A=\dfrac{1}{0{,}3}\ln 2=\dfrac{10}{3}\ln 2$. La proposition B, qui donne $\frac{3}{10}\ln 2$, est fausse.

**Étape 3 — Vérifier la convexité.**
La courbe est convexe sur $]-\infty\,;\,t_i]$ et concave sur $[t_i\,;\,+\infty[$ : la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « La pente maximale est atteinte lorsque $y=450$, et elle vaut $67{,}5$ individus par an. »`,
  ],
  "tle-equations-differentielles-formulaire-s0": [
    r`**Étape 1 — Identifier le cas.**

L'équation $y' = 5$ est de la forme $y' = b$ avec $a = 0$ et $b = 5$. Ses solutions sur $\mathbb{R}$ sont les primitives de la fonction constante $x\mapsto 5$.

**Étape 2 — Intégrer.**

Une primitive de $5$ est $x\mapsto 5x$, donc les solutions sont $y(x) = 5x + C$, où $C\in\mathbb{R}$. On vérifie que la dérivée de $5x + C$ vaut bien $5$.

**Étape 3 — Écarter les distracteurs.**

La proposition A est la forme des solutions de $y' = 5y$ ; la proposition B est fausse car la dérivée de $5x^2 + C$ vaut $10x$ ; la proposition D est la forme des solutions de $y' = -5y$.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x) = 5x + C$, avec $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Appliquer la formule du cours.**

Les solutions de $y' = 2y$ sont de la forme $y(x) = C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$. La condition $f(0) = 3$ donne $C\mathrm{e}^{0} = 3$, donc $C = 3$ et $f(x) = 3\mathrm{e}^{2x}$.

**Étape 2 — Calculer $f(\ln 2)$.**

On remplace $x$ par $\ln 2$ en utilisant $\mathrm{e}^{2\ln 2} = \mathrm{e}^{\ln(2^2)} = 4$ :
$$f(\ln 2) = 3\mathrm{e}^{2\ln 2} = 3\times 4 = 12.$$

**Étape 3 — Vérifier.**

$f(0) = 3\mathrm{e}^{0} = 3$ et $f'(x) = 6\mathrm{e}^{2x} = 2f(x)$ : la fonction convient bien.

> **Conclusion.** On obtient $f(\ln 2) = \boxed{12}$.`,
    r`**Étape 1 — Écrire les solutions.**

Les solutions de $y' = -3y$ sont $y(x) = C\mathrm{e}^{-3x}$, avec $C\in\mathbb{R}$. Une solution est strictement positive si et seulement si $C > 0$.

**Étape 2 — Étudier le sens de variation.**

La dérivée vaut $y'(x) = -3C\mathrm{e}^{-3x}$. Pour $C > 0$, comme $\mathrm{e}^{-3x} > 0$ pour tout réel $x$, on a $y'(x) < 0$ sur $\mathbb{R}$.

**Étape 3 — Conclure.**

Une fonction dont la dérivée est strictement négative sur $\mathbb{R}$ est strictement décroissante sur $\mathbb{R}$. C'est le cas de toutes les solutions strictement positives de $y' = -3y$, ce qui correspond à la règle du cours lorsque $a < 0$.

> **Conclusion.** La réponse est « décroissante ».`,
    r`**Étape 1 — Utiliser la formule avec condition initiale en $x_0 = 1$.**

Les solutions de $y' = 2y$ sont $y(x) = C\mathrm{e}^{2x}$. La solution vérifiant $y(x_0) = y_0$ s'écrit $y(x) = y_0\mathrm{e}^{a(x-x_0)}$. Ici $a = 2$, $x_0 = 1$ et $y_0 = 3$.

**Étape 2 — Écrire la solution.**

On obtient
$$f(x) = 3\mathrm{e}^{2(x-1)}.$$

**Étape 3 — Vérifier.**

$f(1) = 3\mathrm{e}^{0} = 3$ et $f'(x) = 3\times 2\mathrm{e}^{2(x-1)} = 6\mathrm{e}^{2(x-1)} = 2f(x)$. La fonction $f$ vérifie donc bien l'équation et la condition initiale.

**Étape 4 — Traduire pour le correcteur.**

L'expression à saisir est [code]3*exp(2*(x-1))[/code], équivalente à $6\mathrm{e}^{2x-2}$.

> **Conclusion.** La solution est $f(x) = \boxed{3\mathrm{e}^{2(x-1)}}$, soit [code]3*exp(2*(x-1))[/code].`,
    r`**Étape 1 — Identifier $a$ et $b$.**

L'équation $y' = 2y - 6$ est de la forme $y' = ay + b$ avec $a = 2$ et $b = -6$. Comme $a\neq 0$, elle admet une solution particulière constante $y_p = -\frac{b}{a}$.

**Étape 2 — Calculer la solution particulière.**

$$y_p = -\frac{-6}{2} = 3.$$
Les solutions générales sont donc $y(x) = C\mathrm{e}^{2x} + 3$, avec $C\in\mathbb{R}$.

**Étape 3 — Écarter les distracteurs.**

A utilise $-3$ au lieu de $+3$ (erreur de signe) ; B utilise $\mathrm{e}^{-2x}$ au lieu de $\mathrm{e}^{2x}$ (erreur sur le signe de $a$) ; D utilise $b = -6$ comme solution particulière sans diviser par $a$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x) = C\mathrm{e}^{2x} + 3$, avec $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Réécrire l'équation.**

$y' + 3y = 6$ équivaut à $y' = -3y + 6$ : c'est $y' = ay + b$ avec $a = -3$ et $b = 6$. La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{6}{-3} = 2$.

**Étape 2 — Utiliser la condition initiale.**

Les solutions sont $y(x) = C\mathrm{e}^{-3x} + 2$. La condition $f(0) = -1$ donne $C + 2 = -1$, donc $C = -3$ et $f(x) = 2 - 3\mathrm{e}^{-3x}$.

**Étape 3 — Calculer $f(\ln 2)$.**

Comme $\mathrm{e}^{-3\ln 2} = \mathrm{e}^{\ln(2^{-3})} = \frac{1}{8}$ :
$$f(\ln 2) = 2 - 3\times\frac{1}{8} = \frac{16}{8} - \frac{3}{8} = \frac{13}{8} = 1{,}625.$$

**Étape 4 — Vérifier.**

$f(0) = 2 - 3 = -1$ et $f'(x) = 9\mathrm{e}^{-3x} = -3(2 - 3\mathrm{e}^{-3x}) + 6 = -3f(x) + 6$. La fonction trouvée convient.

> **Conclusion.** On obtient $f(\ln 2) = \frac{13}{8} = 1{,}625$, donc $\boxed{1{,}625}$.`,
    r`**Étape 1 — Chercher la solution particulière constante.**

L'équation $y' = -4y + 8$ est de la forme $y' = ay + b$ avec $a = -4$ et $b = 8$. La solution particulière constante vaut $y_p = -\frac{b}{a} = -\frac{8}{-4} = 2$.

**Étape 2 — Écrire la solution générale.**

Les solutions sont $y(x) = C\mathrm{e}^{-4x} + 2$, avec $C\in\mathbb{R}$.

**Étape 3 — Déterminer $C$.**

La condition $f(0) = 5$ donne $C\mathrm{e}^{0} + 2 = 5$, donc $C = 3$. Ainsi
$$f(x) = 3\mathrm{e}^{-4x} + 2.$$

**Étape 4 — Vérifier.**

$f(0) = 3 + 2 = 5$ et $f'(x) = -12\mathrm{e}^{-4x}$ ; or $-4f(x) + 8 = -12\mathrm{e}^{-4x} - 8 + 8 = -12\mathrm{e}^{-4x}$. La fonction convient.

> **Conclusion.** La solution est $f(x) = \boxed{3\mathrm{e}^{-4x}+2}$, soit [code]3*exp(-4*x)+2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**

Une solution de $y' = ay$ s'écrit $y(x) = C\mathrm{e}^{ax}$, de dérivée $y'(x) = aC\mathrm{e}^{ax}$. Si $C > 0$ et $a > 0$, alors $y'(x) > 0$ : la solution est strictement croissante, A est vraie. Si $C > 0$ et $a < 0$, alors $y'(x) < 0$ : la solution est strictement décroissante, B est vraie.

**Étape 2 — Vérifier la proposition C.**

La fonction constante égale à $1$ a pour dérivée $0$. Elle est solution de $y' = ay$ si et seulement si $0 = a\times 1$, soit $a = 0$. Comme $a$ est supposé non nul, C est fausse.

**Étape 3 — Vérifier la proposition D.**

Pour tout réel $C$, la fonction $x\mapsto C\mathrm{e}^{ax}$ est dérivable et sa dérivée vaut $aC\mathrm{e}^{ax} = a\,y(x)$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Réécrire l'équation.**

$y' + 5y = 20$ équivaut à $y' = -5y + 20$, donc $a = -5$ et $b = 20$. La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{20}{-5} = 4$.

**Étape 2 — Utiliser la condition initiale.**

Les solutions sont $y(x) = C\mathrm{e}^{-5x} + 4$. La condition $f(0) = -2$ donne $C + 4 = -2$, donc $C = -6$ et $f(x) = -6\mathrm{e}^{-5x} + 4$.

**Étape 3 — Calculer $f(\ln 2)$.**

On a $\mathrm{e}^{-5\ln 2} = \mathrm{e}^{\ln(2^{-5})} = \frac{1}{32}$, d'où
$$f(\ln 2) = 4 - 6\times\frac{1}{32} = 4 - \frac{3}{16} = \frac{64 - 3}{16} = \frac{61}{16} = 3{,}8125.$$

**Étape 4 — Vérifier.**

$f(0) = 4 - 6 = -2$ et $f'(x) = 30\mathrm{e}^{-5x} = -5(4 - 6\mathrm{e}^{-5x}) + 20 = -5f(x) + 20$. La solution convient.

> **Conclusion.** On obtient $f(\ln 2) = \frac{61}{16} = 3{,}8125$, donc $\boxed{3{,}8125}$.`,
    r`**Étape 1 — Calculer la dérivée de $f$.**

Pour $f(x) = 3 - 2\mathrm{e}^{4x}$, on a $f'(x) = -2\times 4\mathrm{e}^{4x} = -8\mathrm{e}^{4x}$.

**Étape 2 — Identifier $a$ et $b$.**

Si $f$ est solution de $y' = ay + b$, alors pour tout réel $x$ :
$$-8\mathrm{e}^{4x} = a\left(3 - 2\mathrm{e}^{4x}\right) + b = (3a + b) - 2a\mathrm{e}^{4x}.$$
En identifiant les termes en $\mathrm{e}^{4x}$ : $-2a = -8$, donc $a = 4$. En identifiant les termes constants : $3a + b = 0$, donc $b = -3a = -12$.

**Étape 3 — Vérifier et écarter les distracteurs.**

Avec $a = 4$ et $b = -12$, $4f(x) - 12 = 12 - 8\mathrm{e}^{4x} - 12 = -8\mathrm{e}^{4x} = f'(x)$ : le couple $(4\,;\,-12)$ convient. B est une erreur de signe sur $b$, C oublie le facteur $-2$, D confond $a$ avec le coefficient $-2$ de l'exponentielle.

> **Conclusion.** La bonne réponse est la proposition A : « $(4\,;\,-12)$ ».`,
    r`**Étape 1 — Étudier la solution constante (proposition A).**

Si $y$ est la fonction constante égale à $-\frac{b}{a}$, alors $y' = 0$ et $ay + b = a\left(-\frac{b}{a}\right) + b = -b + b = 0$. Donc A est vraie.

**Étape 2 — Vérifier la forme générale (proposition B).**

Les solutions de $y' = ay + b$ s'écrivent $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$ et non $C\mathrm{e}^{ax} + b$ : B est fausse, la solution particulière est $-\frac{b}{a}$ et non $b$.

**Étape 3 — Vérifier les propositions C et D.**

Si $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$, alors $y(x) + \frac{b}{a} = C\mathrm{e}^{ax}$ est solution de $z' = az$ : C est vraie. Enfin, la formule du cours avec condition initiale donne bien $y(x_0) = y_0$ et vérifie $y' = ay + b$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Utiliser la forme avec condition en $x_0 = 2$.**

L'équation $y' = -y + 4$ est de la forme $y' = ay + b$ avec $a = -1$ et $b = 4$. La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{4}{-1} = 4$.

**Étape 2 — Appliquer la formule de la solution avec condition initiale.**

Avec $x_0 = 2$ et $y_0 = 3$ :
$$f(x) = -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x-x_0)} = 4 + (3 - 4)\mathrm{e}^{-(x-2)} = 4 - \mathrm{e}^{2-x}.$$

**Étape 3 — Vérifier.**

$f(2) = 4 - \mathrm{e}^{0} = 3$ et $f'(x) = \mathrm{e}^{2-x}$. Or $-f(x) + 4 = -4 + \mathrm{e}^{2-x} + 4 = \mathrm{e}^{2-x}$. La fonction convient.

**Étape 4 — Traduire pour le correcteur.**

Comme $\mathrm{e}^{-(x-2)} = \mathrm{e}^{2-x}$, l'expression attendue est [code]4-exp(2-x)[/code].

> **Conclusion.** La solution est $f(x) = \boxed{4-\mathrm{e}^{2-x}}$, soit [code]4-exp(2-x)[/code].`,
    r`**Étape 1 — Solution particulière et solution générale.**

L'équation $y' = -2y + 6$ a pour coefficients $a = -2$ et $b = 6$. La solution particulière constante vaut $y_p = -\frac{b}{a} = -\frac{6}{-2} = 3$. Les solutions générales sont $y(x) = C\mathrm{e}^{-2x} + 3$.

**Étape 2 — Traduire la condition $f(1) = 2$.**

On peut écrire directement la solution sous la forme $f(x) = 3 + (y_0 - 3)\mathrm{e}^{-2(x-1)}$ avec $y_0 = 2$ :
$$f(x) = 3 + (2 - 3)\mathrm{e}^{-2(x-1)} = 3 - \mathrm{e}^{-2(x-1)}.$$

**Étape 3 — Vérifier la condition et écarter les distracteurs.**

$f(1) = 3 - \mathrm{e}^{0} = 2$ : la condition est vérifiée. A donne $f(1) = 3 - \mathrm{e}^{-4}\neq 2$, B donne $f(1) = 3 + 1 = 4$, C donne $f(1) = 3 - \mathrm{e}^{-2}\neq 2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x) = 3 - \mathrm{e}^{-2(x-1)}$ ».`,
    r`**Étape 1 — Écrire la solution générale.**

Pour $y' = -2y + b$, on a $a = -2$, donc la solution particulière constante est $y_p = \frac{b}{2}$. Les solutions sont $y(x) = C\mathrm{e}^{-2x} + \frac{b}{2}$.

**Étape 2 — Utiliser $f(0) = 3$.**

On a $f(0) = C + \frac{b}{2} = 3$, donc $C = 3 - \frac{b}{2}$ et
$$f(x) = \left(3 - \frac{b}{2}\right)\mathrm{e}^{-2x} + \frac{b}{2}.$$

**Étape 3 — Utiliser $f(\ln 2) = \frac{9}{4}$.**

Comme $\mathrm{e}^{-2\ln 2} = \frac{1}{4}$ :
$$f(\ln 2) = \frac{1}{4}\left(3 - \frac{b}{2}\right) + \frac{b}{2} = \frac{3}{4} + \frac{3b}{8}.$$
Ainsi $\frac{3}{4} + \frac{3b}{8} = \frac{9}{4}$, donc $\frac{3b}{8} = \frac{3}{2}$, d'où $b = \frac{3}{2}\times\frac{8}{3} = 4$.

**Étape 4 — Vérifier.**

Pour $b = 4$ : $f(x) = 2 + \mathrm{e}^{-2x}$, $f(0) = 3$ et $f(\ln 2) = \frac{9}{4}$. La valeur $b = 4$ convient.

> **Conclusion.** On obtient $b = \boxed{4}$.`,
    r`**Étape 1 — Mettre l'équation sous la forme $y' = ay + b$.**

$2y' - 4y = 8$ équivaut à $2y' = 4y + 8$, puis en divisant par $2$ : $y' = 2y + 4$. Donc $a = 2$ et $b = 4$.

**Étape 2 — Écrire la solution avec condition initiale en $x_0 = 1$.**

La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{4}{2} = -2$. Avec $f(1) = 5$ :
$$f(x) = -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x-1)} = -2 + (5 + 2)\mathrm{e}^{2(x-1)} = -2 + 7\mathrm{e}^{2(x-1)}.$$

**Étape 3 — Vérifier dans l'équation d'origine.**

$f(1) = -2 + 7 = 5$. De plus $f'(x) = 14\mathrm{e}^{2(x-1)}$, donc
$$2f'(x) - 4f(x) = 28\mathrm{e}^{2(x-1)} - 4\left(-2 + 7\mathrm{e}^{2(x-1)}\right) = 28\mathrm{e}^{2(x-1)} + 8 - 28\mathrm{e}^{2(x-1)} = 8.$$
La fonction convient.

> **Conclusion.** La solution est $f(x) = \boxed{-2+7\mathrm{e}^{2(x-1)}}$, soit [code]-2+7*exp(2*(x-1))[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**

Pour $y' + py = q$ avec $p\neq 0$, on réécrit $y' = -py + q$, soit $a = -p$ et $b = q$. La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{q}{-p} = \frac{q}{p}$, et non $-\frac{q}{p}$ : A est fausse.

**Étape 2 — Vérifier la proposition B.**

Si $a = 0$, l'équation $y' = b$ a pour solutions les primitives de la constante $b$, soit $y(x) = bx + C$ avec $C\in\mathbb{R}$ : B est vraie.

**Étape 3 — Vérifier les propositions C et D.**

La formule $y(x) = -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x-x_0)}$ donne $y(x_0) = y_0$ et vérifie $y' = ay + b$ : C est vraie. Pour $a < 0$ et $C > 0$, $y'(x) = aC\mathrm{e}^{ax} < 0$, donc la solution est strictement décroissante : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Résoudre l'équation différentielle.**

$y' = -2y + 8$ est de la forme $y' = ay + b$ avec $a = -2$ et $b = 8$. La solution particulière constante est $y_p = -\frac{8}{-2} = 4$. Les solutions sont $y(x) = C\mathrm{e}^{-2x} + 4$.

**Étape 2 — Utiliser $f(0) = 1$.**

$f(0) = C + 4 = 1$ donne $C = -3$, donc $f(x) = 4 - 3\mathrm{e}^{-2x}$.

**Étape 3 — Résoudre $f(x) = 3$.**

$$4 - 3\mathrm{e}^{-2x} = 3 \iff 3\mathrm{e}^{-2x} = 1 \iff \mathrm{e}^{-2x} = \frac{1}{3} \iff -2x = -\ln 3 \iff x = \frac{\ln 3}{2}.$$

**Étape 4 — Écarter les distracteurs.**

B est l'opposé de la solution (erreur de signe), C oublie la division par $2$, D divise par $3$ au lieu de $2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x = \frac{\ln 3}{2}$ ».`,
    r`**Étape 1 — Chercher la solution particulière constante.**

L'équation $y' = -4y + 12$ est de la forme $y' = ay + b$ avec $a = -4$ et $b = 12$. La solution particulière constante est $y_p = -\frac{b}{a} = -\frac{12}{-4} = 3$.

**Étape 2 — Utiliser la condition $f(1) = 3$.**

Les solutions sont $y(x) = C\mathrm{e}^{-4x} + 3$. La condition $f(1) = 3$ donne $C\mathrm{e}^{-4} + 3 = 3$, donc $C\mathrm{e}^{-4} = 0$ et $C = 0$.

**Étape 3 — Conclure sur $f$.**

Ainsi $f(x) = 3$ pour tout réel $x$ : la solution est la fonction constante égale à $3$. Sa dérivée est nulle, et $-4\times 3 + 12 = 0$, ce qui confirme le résultat. La condition initiale coïncide avec la solution particulière constante, donc la solution ne varie pas.

> **Conclusion.** La fonction $f$ est constante : la réponse est « constante ».`,
    r`**Étape 1 — Développer l'équation.**

$T' = -0{,}5(T - 20)$ se développe en $T' = -0{,}5\,T + 10$, donc $a = -0{,}5$ et $b = 10$. La solution particulière constante est $T_p = -\frac{b}{a} = -\frac{10}{-0{,}5} = 20$.

**Étape 2 — Utiliser $T(0) = 80$.**

Les solutions sont $T(t) = C\mathrm{e}^{-0{,}5t} + 20$. Alors $T(0) = C + 20 = 80$, donc $C = 60$ et $T(t) = 60\mathrm{e}^{-0{,}5t} + 20$.

**Étape 3 — Résoudre $T(t) = 35$.**

$$60\mathrm{e}^{-0{,}5t} + 20 = 35 \iff 60\mathrm{e}^{-0{,}5t} = 15 \iff \mathrm{e}^{-0{,}5t} = \frac{1}{4} \iff -0{,}5t = -\ln 4.$$
Donc $t = \frac{\ln 4}{0{,}5} = 2\ln 4 = 4\ln 2 \approx 2{,}77$ minutes.

**Étape 4 — Écarter les distracteurs.**

A donne $2\ln 2 = \ln 4$ (oubli du facteur $2$), C donne $\ln 2$ et D donne $8\ln 2$ (erreur sur le coefficient $0{,}5$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $t = 4\ln 2$ ».`,
    r`**Étape 1 — Résoudre l'équation.**

$y' = -3y + 6$ est de la forme $y' = ay + b$ avec $a = -3$ et $b = 6$. La solution particulière constante est $y_p = -\frac{b}{a} = 2$, donc les solutions sont $y(x) = C\mathrm{e}^{-3x} + 2$.

**Étape 2 — Utiliser $f(0) = 5$.**

$f(0) = C + 2 = 5$ donne $C = 3$, d'où $f(x) = 3\mathrm{e}^{-3x} + 2$.

**Étape 3 — Résoudre $f(x) = \frac{5}{2}$.**

$$3\mathrm{e}^{-3x} + 2 = \frac{5}{2} \iff 3\mathrm{e}^{-3x} = \frac{1}{2} \iff \mathrm{e}^{-3x} = \frac{1}{6} \iff -3x = -\ln 6 \iff x = \frac{\ln 6}{3}.$$

**Étape 4 — Arrondi au millième.**

Or $\ln 6 \approx 1{,}7918$, donc $x \approx 0{,}5973$. L'arrondi au millième est $0{,}597$.

**Étape 5 — Vérifier.**

$f\left(\frac{\ln 6}{3}\right) = 3\mathrm{e}^{-\ln 6} + 2 = 3\times\frac{1}{6} + 2 = \frac{5}{2}$ : la valeur convient.

> **Conclusion.** La solution est $x \approx \boxed{0{,}597}$, au millième.`,
  ],
  "tle-equations-differentielles-formulaire-s1": [
    r`**Étape 1 — Reconnaître l'équation homogène.**
L'équation $y' = 3y$ est de la forme $y' = ay$ avec $a = 3$. Ses solutions sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C$ est une constante réelle.

**Étape 2 — Appliquer la formule.**
On obtient donc $y(x) = C\mathrm{e}^{3x}$ avec $C\in\mathbb{R}$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\mathrm{e}^{-3x}$, solution de $y' = -3y$ et non de $y' = 3y$. La proposition B utilise $\mathrm{e}^{x}$ et non $\mathrm{e}^{3x}$. La proposition D ajoute $3x$ : en dérivant, on n'obtient pas $3y$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $y(x) = C\mathrm{e}^{3x}$, avec $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
Pour $y(x) = A\mathrm{e}^{4x}$, la dérivée vaut $y'(x) = 4A\mathrm{e}^{4x}$.

**Étape 2 — Écrire l'équation aux coefficients.**
La fonction $y$ est solution de $y' = 2y + 5\mathrm{e}^{4x}$ si et seulement si, pour tout réel $x$,
$$4A\mathrm{e}^{4x} = 2A\mathrm{e}^{4x} + 5\mathrm{e}^{4x}.$$
Comme $\mathrm{e}^{4x} > 0$, on divise par $\mathrm{e}^{4x}$ : $4A = 2A + 5$, donc $2A = 5$ et $A = \frac{5}{2}$.

**Étape 3 — Vérifier.**
Avec $A = \frac{5}{2}$, on a $y(x) = \frac{5}{2}\mathrm{e}^{4x}$ et $y'(x) = 10\mathrm{e}^{4x}$. Or $2y(x) + 5\mathrm{e}^{4x} = 5\mathrm{e}^{4x} + 5\mathrm{e}^{4x} = 10\mathrm{e}^{4x}$. On retrouve la formule du cours $\frac{A_0}{m-a} = \frac{5}{4-2}$.

> **Conclusion.** Le réel cherché est $\boxed{2.5}$.`,
    r`**Étape 1 — Traduire la condition « solution affine ».**
Posons $y_p(x) = ax + b$, donc $y_p'(x) = a$. La fonction $y_p$ est solution de $y' = 2y + 4x - 1$ si et seulement si, pour tout réel $x$,
$$a = 2(ax + b) + 4x - 1 = (2a + 4)x + 2b - 1.$$

**Étape 2 — Identifier les coefficients.**
Le coefficient de $x$ donne $0 = 2a + 4$, donc $a = -2$. Le terme constant donne $a = 2b - 1$, soit $b = \frac{a + 1}{2} = -\frac{1}{2}$.

**Étape 3 — Vérifier.**
Ainsi $y_p(x) = -2x - \frac{1}{2}$. En effet $y_p'(x) = -2$ et $2y_p(x) + 4x - 1 = -4x - 1 + 4x - 1 = -2$. La formule du cours $-\frac{p}{a}x - \frac{p}{a^2} - \frac{q}{a}$ avec $a = 2$, $p = 4$ et $q = -1$ redonne $-2x - 1 + \frac{1}{2} = -2x - \frac{1}{2}$.

> **Conclusion.** On obtient $y_p(x) = \boxed{-2x - \frac{1}{2}}$, soit [code]-2*x-1/2[/code].`,
    r`**Étape 1 — Traduire la condition « solution constante ».**
Une fonction constante $y(x) = k$ vérifie $y'(x) = 0$ pour tout réel $x$. Elle est solution de $y' = 4y + 12$ si et seulement si $0 = 4k + 12$.

**Étape 2 — Résoudre l'équation.**
On obtient $4k = -12$, donc $k = -3$. La fonction constante $y(x) = -3$ est donc l'unique solution constante de l'équation différentielle.

**Étape 3 — Vérifier.**
Pour $y(x) = -3$, le membre de gauche vaut $y'(x) = 0$ et le membre de droite vaut $4\times(-3) + 12 = -12 + 12 = 0$. L'égalité est bien vérifiée pour tout réel $x$.

> **Conclusion.** La solution constante vaut $\boxed{-3}$, donc la réponse est « -3 ».`,
    r`**Étape 1 — Appliquer le théorème général.**
L'équation $y' = 2y + 4x$ a pour coefficient $a = 2$. Si $y_p$ est une solution particulière, les solutions sont les fonctions $y(x) = y_p(x) + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Remplacer la solution particulière.**
Avec $y_p(x) = -2x - 1$, on obtient $y(x) = -2x - 1 + C\mathrm{e}^{2x}$ avec $C\in\mathbb{R}$, ce qui est la proposition D.

**Étape 3 — Écarter les distracteurs.**
La proposition A utilise $\mathrm{e}^{-2x}$, solution de l'équation homogène $y' = -2y$ et non de $y' = 2y$ : elle est fausse. La proposition B remplace $y_p$ par son opposée $2x + 1$, et la proposition C modifie le terme constant ($+1$ au lieu de $-1$). Vérification : $y_p'(x) = -2$ et $2y_p(x) + 4x = -4x - 2 + 4x = -2$.

> **Conclusion.** La bonne réponse est la proposition D : « $y(x) = -2x - 1 + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Trouver une solution particulière constante.**
Le second membre est constant. Cherchons $y_p(x) = k$ : alors $y_p'(x) = 0$ et la condition $0 = 5k + 10$ donne $k = -2$. La fonction $y_p(x) = -2$ est donc une solution particulière.

**Étape 2 — Écrire la solution générale.**
Les solutions de l'équation homogène $y' = 5y$ sont les fonctions $C\mathrm{e}^{5x}$. Les solutions de $y' = 5y + 10$ sont donc $y(x) = -2 + C\mathrm{e}^{5x}$, avec $C\in\mathbb{R}$.

**Étape 3 — Utiliser la condition initiale.**
La condition $y(0) = 3$ donne $-2 + C\mathrm{e}^{0} = -2 + C = 3$, donc $C = 5$. La solution cherchée est $y(x) = -2 + 5\mathrm{e}^{5x}$. On vérifie que $y(0) = 3$ et que $y'(x) = 25\mathrm{e}^{5x} = 5y(x) + 10$.

> **Conclusion.** La constante vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $y_1$ est solution de $y' = ay + f_1$ et $y_2$ de $y' = ay + f_2$, alors $(y_1 + y_2)' = ay_1 + f_1 + ay_2 + f_2 = a(y_1 + y_2) + f_1 + f_2$ : la proposition A est vraie.

**Étape 2 — Vérifier C et D.**
Pour $\lambda\in\mathbb{R}$ et $y = \lambda y_p$ avec $y_p' = ay_p + f$, on a $y' = \lambda(ay_p + f) = a(\lambda y_p) + \lambda f = ay + \lambda f$ : la proposition C est vraie. Avec $\lambda = 2$, $2y_p$ est solution de $y' = ay + 2f$ : la proposition D est vraie.

**Étape 3 — Écarter la proposition B.**
Si $y_1$ et $y_2$ sont solutions de $y' = ay + f$, alors $(y_1 + y_2)' = a(y_1 + y_2) + 2f$. La somme est solution de $y' = ay + 2f$, non de $y' = ay + f$ si $f$ n'est pas nulle : la proposition B est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver la fonction proposée.**
Pour $y_p(x) = Ax\mathrm{e}^{3x}$, la règle du produit donne
$$y_p'(x) = A\mathrm{e}^{3x} + 3Ax\mathrm{e}^{3x} = (A + 3Ax)\mathrm{e}^{3x}.$$

**Étape 2 — Écrire l'équation.**
La fonction $y_p$ est solution de $y' = 3y + 2\mathrm{e}^{3x}$ si et seulement si $(A + 3Ax)\mathrm{e}^{3x} = 3Ax\mathrm{e}^{3x} + 2\mathrm{e}^{3x}$. En simplifiant par $\mathrm{e}^{3x} > 0$ et par $3Ax$, on obtient $A = 2$.

**Étape 3 — Conclure et vérifier.**
Ainsi $y_p(x) = 2x\mathrm{e}^{3x}$. On vérifie : $y_p'(x) = 2\mathrm{e}^{3x} + 6x\mathrm{e}^{3x}$ et $3y_p(x) + 2\mathrm{e}^{3x} = 6x\mathrm{e}^{3x} + 2\mathrm{e}^{3x}$. On retrouve la forme $Ax\mathrm{e}^{ax}$ du cours lorsque $m = a$.

> **Conclusion.** On obtient $y_p(x) = \boxed{2x\mathrm{e}^{3x}}$, soit [code]2*x*exp(3*x)[/code].`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 3y + 6x - 3$ a pour coefficient $a = 3$ et pour solution particulière $y_p(x) = -2x + \frac{1}{3}$. Ses solutions sont donc $y(x) = -2x + \frac{1}{3} + C\mathrm{e}^{3x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition $y(1) = 4$.**
On a $y(1) = -\frac{5}{3} + C\mathrm{e}^{3}$. La condition $y(1) = 4$ donne $C\mathrm{e}^{3} = \frac{17}{3}$, soit $C = \frac{17}{3}\mathrm{e}^{-3}$.

**Étape 3 — Mettre sous la forme du cours.**
On obtient $y(x) = -2x + \frac{1}{3} + \frac{17}{3}\mathrm{e}^{3(x-1)}$, proposition A. La proposition B omet le décalage $x - x_0$, la proposition C prend $C = 4$ et la proposition D change le signe de $y_p$. Vérification : $y(1) = -2 + \frac{1}{3} + \frac{17}{3} = 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x) = -2x + \frac{1}{3} + \frac{17}{3}\mathrm{e}^{3(x-1)}$ ».`,
    r`**Étape 1 — Traiter le second membre affine.**
Pour $f_1(x) = 4x - 1$ avec $a = 2$, une solution particulière affine est $y_{p,1}(x) = -\frac{4}{2}x - \frac{4}{4} - \frac{-1}{2} = -2x - 1 + \frac{1}{2} = -2x - \frac{1}{2}$.

**Étape 2 — Traiter le second membre exponentiel.**
Pour $f_2(x) = 6\mathrm{e}^{5x}$, on a $m = 5 \ne 2$, donc $y_{p,2}(x) = \frac{6}{5 - 2}\mathrm{e}^{5x} = 2\mathrm{e}^{5x}$.

**Étape 3 — Superposer et évaluer en zéro.**
Par superposition, $y_p = y_{p,1} + y_{p,2}$ est solution de $y' = 2y + (4x - 1) + 6\mathrm{e}^{5x}$. Ainsi $y_p(x) = -2x - \frac{1}{2} + 2\mathrm{e}^{5x}$ et $y_p(0) = -\frac{1}{2} + 2 = \frac{3}{2}$. Vérification : $y_p'(x) = -2 + 10\mathrm{e}^{5x}$ et $2y_p(x) + 4x - 1 + 6\mathrm{e}^{5x} = -2 + 10\mathrm{e}^{5x}$.

> **Conclusion.** On obtient $y_p(0) = \boxed{1.5}$.`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 2y + \mathrm{e}^{3x}$ a pour coefficient $a = 2$ et pour solution particulière $y_p(x) = \mathrm{e}^{3x}$. Ses solutions sont $y(x) = \mathrm{e}^{3x} + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition $y(0) = 2$.**
On a $y(0) = \mathrm{e}^{0} + C\mathrm{e}^{0} = 1 + C$. Donc $1 + C = 2$, soit $C = 1$, et $y(x) = \mathrm{e}^{3x} + \mathrm{e}^{2x}$.

**Étape 3 — Vérifier et écarter les distracteurs.**
La proposition B est correcte : $y(0) = 1 + 1 = 2$ et $y'(x) = 3\mathrm{e}^{3x} + 2\mathrm{e}^{2x} = 2y(x) + \mathrm{e}^{3x}$. La proposition A donne $y(0) = 3$ (elle prend $C = 2$), la proposition C donne $y(0) = 0$ et la proposition D donne $y(0) = 3$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(x) = \mathrm{e}^{3x} + \mathrm{e}^{2x}$ ».`,
    r`**Étape 1 — Trouver une solution particulière.**
L'équation $y' = -2y + 4$ a pour second membre constant. La fonction constante $y_p(x) = k$ vérifie $0 = -2k + 4$, donc $k = 2$. Ainsi $y_p(x) = 2$.

**Étape 2 — Écrire la solution vérifiant $f(0) = 0$.**
Les solutions sont $y(x) = 2 + C\mathrm{e}^{-2x}$. La condition $f(0) = 0$ donne $2 + C = 0$, donc $C = -2$ et $f(x) = 2 - 2\mathrm{e}^{-2x}$.

**Étape 3 — Étudier le signe de la dérivée.**
On a $f'(x) = -2\times(-2)\mathrm{e}^{-2x} = 4\mathrm{e}^{-2x}$. Comme $4 > 0$ et $\mathrm{e}^{-2x} > 0$ pour tout réel $x$, on a $f'(x) > 0$ sur $\mathbb{R}$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$.

> **Conclusion.** La fonction $f$ est croissante sur $\mathbb{R}$ : la réponse est « croissante ».`,
    r`**Étape 1 — Écrire la solution générale.**
L'équation $y' = 2y + 4x - 1$ a pour coefficient $a = 2$ et pour solution particulière $y_p(x) = -2x - \frac{1}{2}$. Ses solutions sont $y(x) = -2x - \frac{1}{2} + C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.

**Étape 2 — Déterminer la constante $C$.**
La condition $f(0) = \frac{1}{2}$ donne $-\frac{1}{2} + C = \frac{1}{2}$, donc $C = 1$ et $f(x) = -2x - \frac{1}{2} + \mathrm{e}^{2x}$.

**Étape 3 — Évaluer en $\ln 2$.**
On a $f(\ln 2) = -2\ln 2 - \frac{1}{2} + \mathrm{e}^{2\ln 2}$. Or $\mathrm{e}^{2\ln 2} = 4$, donc $f(\ln 2) = -2\ln 2 - \frac{1}{2} + 4 = \frac{7}{2} - 2\ln 2$ : proposition C. La proposition A oublie $-y_p(0) = \frac{1}{2}$ dans $C$, la proposition B a un signe erroné devant $2\ln 2$ et la proposition D utilise $\mathrm{e}^{2\ln 2} = 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{7}{2} - 2\ln 2$ ».`,
    r`**Étape 1 — Trouver une solution particulière affine.**
Pour $y' = y + 4x - 2$, on a $a = 1$, $p = 4$ et $q = -2$. La formule du cours donne $y_p(x) = -\frac{4}{1}x - \frac{4}{1^2} - \frac{-2}{1} = -4x - 4 + 2 = -4x - 2$.

**Étape 2 — Déterminer la solution $f$.**
Les solutions sont $y(x) = -4x - 2 + C\mathrm{e}^{x}$. La condition $f(0) = 2$ donne $-2 + C = 2$, donc $C = 4$ et $f(x) = -4x - 2 + 4\mathrm{e}^{x}$.

**Étape 3 — Calculer $f(\ln 2)$ et arrondir.**
On a $f(\ln 2) = -4\ln 2 - 2 + 4\mathrm{e}^{\ln 2} = -4\ln 2 - 2 + 8 = 6 - 4\ln 2$. Or $\ln 2 \approx 0{,}6931$, donc $4\ln 2 \approx 2{,}7726$ et $f(\ln 2) \approx 6 - 2{,}7726 = 3{,}2274$. L'arrondi au centième est $3{,}23$.

> **Conclusion.** On obtient $f(\ln 2) = 6 - 4\ln 2 \approx \boxed{3.23}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $y_1(x) = 2$, $y_1'(x) = 0$ et $-y_1(x) + 2 = 0$ : A est vraie. Pour $y_2(x) = \frac{1}{2}\mathrm{e}^{x}$, $y_2'(x) = \frac{1}{2}\mathrm{e}^{x} = -y_2(x) + \mathrm{e}^{x}$ : B est vraie.

**Étape 2 — Vérifier C.**
Par superposition, la somme d'une solution de $y' = -y + 2$ et d'une solution de $y' = -y + \mathrm{e}^{x}$ est solution de $y' = -y + 2 + \mathrm{e}^{x}$ : C est vraie.

**Étape 3 — Écarter D.**
On a $2y_2(x) = \mathrm{e}^{x}$, donc $(2y_2)'(x) = \mathrm{e}^{x}$. Or $-2y_2(x) + 4\mathrm{e}^{x} = 3\mathrm{e}^{x} \ne \mathrm{e}^{x}$ : D est fausse. En réalité $2y_2$ est solution de $y' = -y + 2\mathrm{e}^{x}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Solution particulière.**
Pour $2x$ ($a = -1$), $y_{p,1}(x) = -\frac{2}{-1}x - \frac{2}{(-1)^2} = 2x - 2$. Pour $\mathrm{e}^{x}$ ($m = 1 \ne -1$), $y_{p,2}(x) = \frac{1}{1 - (-1)}\mathrm{e}^{x} = \frac{1}{2}\mathrm{e}^{x}$. Donc $y_p(x) = 2x - 2 + \frac{1}{2}\mathrm{e}^{x}$ est solution de $(E)$.

**Étape 2 — Condition initiale.**
Les solutions de $(E)$ sont $f(x) = 2x - 2 + \frac{1}{2}\mathrm{e}^{x} + C\mathrm{e}^{-x}$. $f(0) = 0$ donne $-2 + \frac{1}{2} + C = 0$, donc $C = \frac{3}{2}$.

**Étape 3 — Vérifier.**
Ainsi $f(x) = 2x - 2 + \frac{1}{2}\mathrm{e}^{x} + \frac{3}{2}\mathrm{e}^{-x}$. On vérifie $f(0) = 0$ et $f'(x) = 2 + \frac{1}{2}\mathrm{e}^{x} - \frac{3}{2}\mathrm{e}^{-x} = -f(x) + 2x + \mathrm{e}^{x}$.

> **Conclusion.** On obtient $f(x) = \boxed{2x - 2 + \frac{1}{2}\mathrm{e}^{x} + \frac{3}{2}\mathrm{e}^{-x}}$, soit [code]2*x-2+1/2*exp(x)+3/2*exp(-x)[/code].`,
    r`**Étape 1 — Écrire la solution $f_k$.**
L'équation $y' = -y + 2x$ a pour coefficient $a = -1$ et pour solution particulière $y_p(x) = 2x - 2$. Ses solutions sont $y(x) = 2x - 2 + C\mathrm{e}^{-x}$. La condition $f_k(0) = k$ donne $-2 + C = k$, donc $C = k + 2$ et
$$f_k(x) = 2x - 2 + (k + 2)\mathrm{e}^{-x}.$$

**Étape 2 — Traduire le passage par le point $(1\,;\,2)$.**
La courbe de $f_k$ passe par $(1\,;\,2)$ si et seulement si $f_k(1) = 2$. Or $f_k(1) = 2\times 1 - 2 + (k + 2)\mathrm{e}^{-1} = \frac{k + 2}{\mathrm{e}}$.

**Étape 3 — Résoudre en $k$.**
On obtient $\frac{k + 2}{\mathrm{e}} = 2$, donc $k + 2 = 2\mathrm{e}$ et $k = 2\mathrm{e} - 2$ : proposition D. La proposition A oublie le $-2$, la proposition B utilise $\mathrm{e}^{-1}$ au lieu de $\mathrm{e}$ et la proposition C a un signe erroné.

> **Conclusion.** La bonne réponse est la proposition D : « $k = 2\mathrm{e} - 2$ ».`,
    r`**Étape 1 — Superposer les solutions.**
Pour $4x + 3$ ($a = -2$) : $y_{p,1}(x) = 2x - 1 + \frac{3}{2} = 2x + \frac{1}{2}$. Pour $\mathrm{e}^{3x}$ ($m = 3 \ne -2$) : $y_{p,2}(x) = \frac{1}{3 - (-2)}\mathrm{e}^{3x} = \frac{1}{5}\mathrm{e}^{3x}$. Donc $y_p(x) = 2x + \frac{1}{2} + \frac{1}{5}\mathrm{e}^{3x}$.

**Étape 2 — Condition initiale.**
Les solutions sont $y(x) = y_p(x) + C\mathrm{e}^{-2x}$. $f(0) = 0$ donne $\frac{1}{2} + \frac{1}{5} + C = 0$, soit $C = -\frac{7}{10}$.

**Étape 3 — Calculer $f(\ln 2)$.**
On a $\mathrm{e}^{3\ln 2} = 8$ et $\mathrm{e}^{-2\ln 2} = \frac{1}{4}$. Donc $f(\ln 2) = 2\ln 2 + \frac{1}{2} + \frac{8}{5} - \frac{7}{40} = 2\ln 2 + \frac{77}{40}$. Or $2\ln 2 \approx 1{,}3863$ et $\frac{77}{40} = 1{,}925$, d'où $f(\ln 2) \approx 3{,}3113$. L'arrondi au centième est $3{,}31$.

> **Conclusion.** On obtient $f(\ln 2) = 2\ln 2 + \frac{77}{40} \approx \boxed{3.31}$.`,
    r`**Étape 1 — Exprimer $f_\lambda$.**
L'équation $y' = -y + 4x - 2$ a pour solution particulière $4x - 6$. Donc $f_\lambda(x) = 4x - 6 + C\mathrm{e}^{-x}$ ; $f_\lambda(0) = \lambda$ donne $C = \lambda + 6$, soit $f_\lambda(x) = 4x - 6 + (\lambda + 6)\mathrm{e}^{-x}$.

**Étape 2 — Tester A et B.**
Pour $\lambda = 0$, $f_0(x) = 4x - 6 + 6\mathrm{e}^{-x}$ : A est vraie. Or $f_\lambda'(x) = 4 - (\lambda + 6)\mathrm{e}^{-x}$, donc $f_\lambda'(0) = -\lambda - 2 \ne 4 - \lambda$ : B est fausse.

**Étape 3 — Tester C et D.**
L'extremum en $0$ impose $f_\lambda'(0) = 0$, soit $\lambda = -2$, valeur unique : C est vraie. Pour $\lambda = -2$, $f_{-2}'(x) = 4 - 4\mathrm{e}^{-x}$ est négatif puis positif : $f_{-2}$ n'est pas croissante sur $\mathbb{R}$, D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Question 1.**
Pour $y_1(x) = A\mathrm{e}^{2x}$, $y_1'(x) = 2A\mathrm{e}^{2x}$. La condition $y_1' = y_1 + \mathrm{e}^{2x}$ donne $2A = A + 1$, donc $A = 1$ et $y_1(x) = \mathrm{e}^{2x}$.

**Étape 2 — Question 2.**
Pour $y_2(x) = ax + b$, $y_2'(x) = a$. La condition $y_2' = y_2 + 4x - 1$ donne $a = (a + 4)x + b - 1$, donc $a = -4$ puis $b - 1 = -4$, soit $b = -3$. Ainsi $y_2(x) = -4x - 3$.

**Étape 3 — Questions 3 et 4.**
Par superposition, $y_p = y_1 + y_2$ est solution de $(E)$ : $y_p(x) = \mathrm{e}^{2x} - 4x - 3$. La condition $f(0) = 1$ donne $1 - 3 + C = 1$, soit $C = 3$, d'où $f(x) = \mathrm{e}^{2x} - 4x - 3 + 3\mathrm{e}^{x}$. Vérification : $f(0) = 1$ et $f'(x) = 2\mathrm{e}^{2x} - 4 + 3\mathrm{e}^{x} = f(x) + \mathrm{e}^{2x} + 4x - 1$.

> **Conclusion.** On obtient $f(x) = \boxed{\mathrm{e}^{2x} - 4x - 3 + 3\mathrm{e}^{x}}$, soit [code]exp(2*x)-4*x-3+3*exp(x)[/code].`,
  ],
  "tle-equations-differentielles-formulaire-s2": [
    r`**Étape 1 — Identifier $x_0$, $y_0$ et $f$.**
Ici $x_0=0$, $y_0=1$, $h=0{,}2$ et $f(x,y)=x+y$. La première valeur s'obtient par la formule $y_1=y_0+h\,f(x_0,y_0)$.

**Étape 2 — Calculer $y_1$.**
On a $f(0,1)=0+1=1$, donc $y_1=1+0{,}2\times1=1{,}2$.

**Étape 3 — Écarter les distracteurs.**
A oublie le terme $h\,f(x_0,y_0)$ ; C évalue $f$ en $x_1=0{,}2$ et donne $1+0{,}2(0{,}2+1)=1{,}24$, ce qui n'est pas la formule d'Euler ; D correspond à un pas de $0{,}4$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}2$ ».`,
    r`**Étape 1 — Calculer $y_1$.**
On a $x_0=0$, $y_0=2$, $h=0{,}5$ et $f(x,y)=x-y$. Donc $f(0,2)=0-2=-2$ et $y_1=2+0{,}5\times(-2)=1$, au point $x_1=0+0{,}5=0{,}5$.

**Étape 2 — Calculer $y_2$.**
On évalue $f$ au point courant $(x_1,y_1)$ : $f(0{,}5,1)=0{,}5-1=-0{,}5$. Ainsi $y_2=y_1+h\,f(x_1,y_1)=1+0{,}5\times(-0{,}5)=1-0{,}25=0{,}75$.

**Étape 3 — Vérifier la cohérence.**
L'abscisse finale est $x_2=0+2\times0{,}5=1$ : $y_2=0{,}75$ est bien la valeur approchée de $y(1)$ obtenue après deux pas.

> **Conclusion.** On obtient $y_2=\boxed{0{,}75}$.`,
    r`**Étape 1 — Écrire la récurrence quand $f$ ne dépend pas de $y$.**
Pour $y'=f(x)$, l'étape d'Euler devient $y_{k+1}=y_k+h\,f(x_k)$ avec $x_k=x_0+kh$. La quantité $h\,f(x_k)$ est l'aire d'un rectangle de largeur $h$ et de hauteur $f(x_k)$.

**Étape 2 — Relier à une intégrale.**
Comme $y(x)=y(x_0)+\int_{x_0}^{x}f(t)\,\mathrm{d}t$, la somme de ces aires approche l'intégrale de $f$ en évaluant $f$ au bord gauche de chaque intervalle $[x_k\,;\,x_{k+1}]$.

**Étape 3 — Conclure.**
On reconnaît la méthode des rectangles à gauche.

> **Conclusion.** La méthode utilisée est celle des « rectangles à gauche ».`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour $y'=ay+b$ avec $a=-2$ et $b=5$, la méthode d'Euler donne $y_{k+1}=y_k+h(ay_k+b)$.

**Étape 2 — Remplacer $h$ et développer.**
Avec $h=0{,}25$ :
$$y_{k+1}=y_k+0{,}25(-2y_k+5)=y_k-0{,}5y_k+1{,}25.$$

**Étape 3 — Réduire et contrôler.**
On obtient $y_{k+1}=0{,}5y_k+1{,}25$. On retrouve la forme $y_{k+1}=(1+ah)y_k+bh$ avec $1+ah=1-0{,}5=0{,}5$ et $bh=5\times0{,}25=1{,}25$.

> **Conclusion.** La récurrence d'Euler est $y_{k+1}=\boxed{0{,}5y_k+1{,}25}$, soit [code]0.5*y+1.25[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Quand $f$ ne dépend que de $x$, $y_{k+1}=y_k+h\,f(x_k)$ : A est vraie. Pour $y'=ay+b$, on a $f(x,y)=ay+b$, donc $y_{k+1}=y_k+h(ay_k+b)=(1+ah)y_k+bh$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
La proposition C échange les rôles de $a$ et $b$ : elle est fausse. La proposition D redonne $y_k+h(ay_k+b)$, qui se développe en $(1+ah)y_k+bh$ : elle est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $y_1$.**
On a $x_0=0$, $y_0=1$, $h=0{,}5$ et $f(x,y)=x^2+y$. Donc $f(0,1)=0^2+1=1$ et $y_1=1+0{,}5\times1=1{,}5$, avec $x_1=0{,}5$.

**Étape 2 — Calculer $y_2$.**
Au point courant $(x_1,y_1)$ : $f(0{,}5,1{,}5)=0{,}5^2+1{,}5=0{,}25+1{,}5=1{,}75$. Ainsi
$$y_2=y_1+h\,f(x_1,y_1)=1{,}5+0{,}5\times1{,}75=1{,}5+0{,}875=2{,}375.$$

**Étape 3 — Contrôler.**
On a bien évalué $f$ en $(x_1,y_1)$ et non au point suivant. L'abscisse atteinte est $x_2=0+2\times0{,}5=1$.

> **Conclusion.** On obtient $y_2=\boxed{2{,}375}$.`,
    r`**Étape 1 — Reconnaître le cas $y'=f(x)$.**
Ici $f(x)=2x$ ne dépend pas de $y$. La méthode d'Euler est donc la méthode des rectangles à gauche appliquée à $y(x)=\int_0^x 2t\,\mathrm{d}t=x^2$.

**Étape 2 — Utiliser la convexité.**
La fonction $x\mapsto x^2$ est convexe sur $[0\,;\,1]$, car $f(x)=2x$ est croissante. Pour une fonction convexe, chaque tangente reste sous la courbe ; or la ligne brisée d'Euler a pour pente $f(x_k)=y'(x_k)$, donc elle est portée par les tangentes aux points d'abscisse $x_k$.

**Étape 3 — Écarter les distracteurs.**
La ligne brisée est donc en dessous de la parabole, proposition C. A confond convexité et position au-dessus ; B est fausse car la méthode d'Euler n'est pas exacte en général ; D qualifie à tort $x^2$ de concave.

> **Conclusion.** La bonne réponse est la proposition C : « En dessous, car $x^2$ est convexe sur $[0\,;\,1]$. »`,
    r`**Étape 1 — Calculer $y_1$ en fonction de $h$.**
Avec $x_0=0$, $y_0=1$ et $f(y)=4y-3$, on a $y_1=1+h(4\times1-3)=1+h$.

**Étape 2 — Calculer $y_2$.**
On évalue $f(y_1)=4(1+h)-3=1+4h$, puis
$$y_2=y_1+h\,f(y_1)=1+h+h(1+4h)=1+2h+4h^2.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $h=0{,}5$ : $y_1=1{,}5$, puis $y_2=1{,}5+0{,}5(4\times1{,}5-3)=3$. La formule donne $4\times0{,}25+2\times0{,}5+1=3$, ce qui est cohérent.

> **Conclusion.** On obtient $y_2=\boxed{4h^2+2h+1}$, soit [code]4*h^2+2*h+1[/code].`,
    r`**Étape 1 — Former la récurrence.**
Pour $y'=ay$ avec $a=-10$, la méthode d'Euler donne $y_{k+1}=y_k+h(-10y_k)=(1-10h)y_k$.

**Étape 2 — Remplacer $h$ et reconnaître une suite géométrique.**
Avec $h=0{,}25$ : $y_{k+1}=(1-2{,}5)y_k=-1{,}5y_k$. Comme $y_0=1$, on obtient $y_k=(-1{,}5)^k$ pour tout $k\ge 0$.

**Étape 3 — Écarter les distracteurs et interpréter.**
B oublie le $1$ de $1+ah$ ; C se trompe dans le calcul de $1+ah$ ; D traite la suite comme arithmétique. La raison $-1{,}5$ a une valeur absolue supérieure à $1$ : les termes changent de signe et grandissent en valeur absolue, ce qui traduit l'instabilité du pas $h=0{,}25$.

> **Conclusion.** La bonne réponse est la proposition A : « $(-1{,}5)^k$ ».`,
    r`**Étape 1 — Calculer $y_1$ et $x_1$.**
On a $x_0=1$, $y_0=0$, $h=0{,}25$ et $f(x,y)=x+y$. Donc $f(1,0)=1$, $y_1=0+0{,}25\times1=0{,}25$ et $x_1=1{,}25$.

**Étape 2 — Calculer $y_2$.**
$f(1{,}25\,;\,0{,}25)=1{,}25+0{,}25=1{,}5$, donc $y_2=0{,}25+0{,}25\times1{,}5=0{,}25+0{,}375=0{,}625$, avec $x_2=1{,}5$.

**Étape 3 — Calculer $y_3$.**
$f(1{,}5\,;\,0{,}625)=1{,}5+0{,}625=2{,}125$, donc
$$y_3=0{,}625+0{,}25\times2{,}125=0{,}625+0{,}53125=1{,}15625.$$
L'abscisse atteinte est $x_3=1{,}75$.

> **Conclusion.** On obtient $y_3=\boxed{1{,}15625}$.`,
    r`**Étape 1 — Expliciter la suite.**
Pour $y'=-10y$ et $h=0{,}25$, la récurrence est $y_{k+1}=(1-10\times0{,}25)y_k=-1{,}5y_k$. Comme $y_0=1$, on a $y_k=(-1{,}5)^k$ pour tout $k\ge 0$.

**Étape 2 — Analyser le comportement.**
Le rapport $-1{,}5$ est négatif : les termes changent de signe à chaque étape. Sa valeur absolue $1{,}5$ est strictement supérieure à $1$, donc $\lvert y_k\rvert=1{,}5^k$ tend vers $+\infty$ quand $k$ tend vers $+\infty$.

**Étape 3 — Conclure sur la stabilité.**
Les valeurs approchées s'éloignent au lieu de se stabiliser : le procédé numérique est instable. Il faudrait choisir un pas plus petit pour retrouver un comportement contrôlé.

> **Conclusion.** Le procédé numérique est donc « instable ».`,
    r`**Étape 1 — Écrire la somme d'Euler.**
On a $h=\frac{1}{N}$ et $x_k=kh$ pour $k=0,\ldots,N-1$. Comme $y'=f(x)$ avec $f(x)=x$, la méthode donne $y_N=h\sum_{k=0}^{N-1}f(x_k)=h\sum_{k=0}^{N-1}kh$.

**Étape 2 — Calculer la somme.**
Or $\sum_{k=0}^{N-1}k=\frac{N(N-1)}{2}$, donc $y_N=h^2\frac{N(N-1)}{2}$. Comme $hN=1$, on a $Nh^2=h$ et
$$y_N=\frac{h(N-1)}{2}=\frac{hN-h}{2}=\frac{1-h}{2}.$$

**Étape 3 — Contrôler pour $N=4$.**
Avec $h=0{,}25$, la formule donne $\frac{0{,}75}{2}=0{,}375$. Directement, $y_4=0{,}25(0+0{,}25+0{,}5+0{,}75)=0{,}375$, ce qui confirme le résultat.

> **Conclusion.** On obtient $y_N=\boxed{\dfrac{1-h}{2}}$, soit [code](1-h)/2[/code].`,
    r`**Étape 1 — Relier la convexité de $y$ au signe de $f'$.**
Comme $y'=f(x)$, on a $y''=f'(x)$. Si $f$ est strictement croissante, alors $f'(x)>0$ (pour $f$ dérivable), donc $y$ est strictement convexe sur $I$.

**Étape 2 — Interpréter une étape d'Euler géométriquement.**
Sur $[x_k\,;\,x_{k+1}]$, la ligne brisée d'Euler a pour pente $f(x_k)=y'(x_k)$. Chaque segment est donc porté par la tangente à la courbe de $y$ au point d'abscisse $x_k$.

**Étape 3 — Conclure et écarter les distracteurs.**
Pour une fonction convexe, la courbe est au-dessus de chacune de ses tangentes. Ainsi la ligne brisée est en dessous de la courbe : proposition D. A inverse l'inégalité ; B est faux car la méthode n'est pas exacte en général ; C attribue à tort la concavité à $y$.

> **Conclusion.** La bonne réponse est la proposition D : « En dessous, car $y$ est convexe, ses tangentes restant sous la courbe. »`,
    r`**Étape 1 — Calculer $y_4$ pas à pas.**
On a $y_0=0$, $h=0{,}25$ et $f(x)=x^2$. Ainsi $y_1=0+0{,}25\times0^2=0$, $y_2=0+0{,}25\times0{,}25^2=\frac{1}{64}$, $y_3=\frac{1}{64}+0{,}25\times0{,}5^2=\frac{5}{64}$, puis
$$y_4=\frac{5}{64}+0{,}25\times0{,}75^2=\frac{5}{64}+\frac{9}{64}=\frac{14}{64}=\frac{7}{32}.$$

**Étape 2 — Calculer la valeur exacte de $y(1)$.**
Une primitive de $x^2$ est $\frac{x^3}{3}$, donc $y(1)=\frac{1}{3}$ puisque $y(0)=0$.

**Étape 3 — Calculer l'erreur et arrondir.**
On a $y(1)-y_4=\frac{1}{3}-\frac{7}{32}=\frac{32-21}{96}=\frac{11}{96}\approx0{,}11458$. Arrondie au millième, l'erreur vaut $0{,}115$.

> **Conclusion.** L'erreur d'Euler pour quatre pas est $\boxed{0{,}115}$ (valeur exacte $\frac{11}{96}$).`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule $y_{k+1}=y_k+h(ay_k+b)$ donne directement $y_{k+1}-y_k=h(ay_k+b)$ : A est vraie. Pour $a=-10$ et $h=0{,}25$, $y_{k+1}=(1-2{,}5)y_k=-1{,}5y_k$, donc $y_{k+2}=(-1{,}5)^2y_k=2{,}25y_k$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $y_0>0$, alors $y_1=-1{,}5y_0<0<y_0$. La suite n'est donc pas décroissante, puisqu'elle change de signe à chaque étape : C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $a=2$, $b=0$ et $h=0{,}5$, on a $y_{k+1}=(1+2\times0{,}5)y_k=2y_k$, d'où $y_k=2^k y_0$ pour tout $k\ge 0$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la récurrence d'Euler.**
Pour $y'=-y+3$ et $h=0{,}5$ :
$$y_{k+1}=y_k+0{,}5(-y_k+3)=(1-0{,}5)y_k+1{,}5=0{,}5y_k+1{,}5.$$

**Étape 2 — Chercher un point fixe.**
Un réel $\ell$ vérifie $\ell=0{,}5\ell+1{,}5$ si et seulement si $0{,}5\ell=1{,}5$, soit $\ell=3$. On obtient alors $y_{k+1}-3=0{,}5(y_k-3)$.

**Étape 3 — Expliciter la suite.**
La suite $(y_k-3)$ est géométrique de raison $0{,}5$ et de premier terme $y_0-3=1-3=-2$. Donc $y_k-3=-2\times(0{,}5)^k$, soit $y_k=3-2\times(0{,}5)^k$. Vérification : $k=0$ donne $1$ et $k=1$ donne $2$.

> **Conclusion.** On obtient $y_k=\boxed{3-2\times(0{,}5)^k}$, soit [code]3-2*(0.5)^k[/code].`,
    r`**Étape 1 — Calculer $y_N$ avec $N$ pas égaux.**
Ici $h=\frac{1}{N}$ et $x_k=kh$. Pour $y'=f(x)$ avec $f(x)=x^2$, on a $y_N=h\sum_{k=0}^{N-1}(kh)^2=h^3\sum_{k=0}^{N-1}k^2$.

**Étape 2 — Utiliser la somme des carrés.**
Comme $\sum_{k=0}^{N-1}k^2=\frac{(N-1)N(2N-1)}{6}$, on obtient
$$y_N=\frac{(N-1)N(2N-1)}{6N^3}=\frac{2N^2-3N+1}{6N^2}=\frac{1}{3}-\frac{1}{2N}+\frac{1}{6N^2}.$$

**Étape 3 — Calculer l'erreur et sa limite.**
La solution exacte est $y(x)=\frac{x^3}{3}$, donc $y(1)=\frac{1}{3}$ et $e_N=\frac{1}{3}-y_N=\frac{1}{2N}-\frac{1}{6N^2}$. Alors $N\,e_N=\frac{1}{2}-\frac{1}{6N}\to\frac{1}{2}$ : proposition A. B et C sont de mauvaises constantes, et D est faux car $e_N\to0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Expliciter la suite d'Euler.**
Pour $y'=ay$ avec $a=-5$, la récurrence est $y_{k+1}=y_k+h(-5y_k)=(1-5h)y_k$. Comme $y_0=1$, on a $y_k=(1-5h)^k$ pour tout $k\ge0$.

**Étape 2 — Traduire la condition « suite bornée ».**
Une suite géométrique de raison $q=1-5h$ est bornée si et seulement si $\lvert q\rvert\le1$. En effet, si $\lvert q\rvert>1$, alors $\lvert q\rvert^k\to+\infty$ ; si $\lvert q\rvert\le1$, alors $\lvert y_k\rvert\le1$.

**Étape 3 — Résoudre l'inéquation.**
$\lvert1-5h\rvert\le1$ équivaut à $-1\le1-5h\le1$, soit $-2\le-5h\le0$, donc $0\le h\le\frac{2}{5}=0{,}4$. Pour $h=0{,}4$, la raison vaut $-1$ et la suite alterne entre $1$ et $-1$ : elle reste bornée. La valeur maximale est donc $0{,}4$.

> **Conclusion.** Le pas maximal est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Former la récurrence pour $h=1$.**
Pour $y'=-0{,}5y+2$ et $h=1$, on a $y_{k+1}=y_k+1(-0{,}5y_k+2)=0{,}5y_k+2$. Le point fixe vérifie $\ell=0{,}5\ell+2$, donc $\ell=4$.

**Étape 2 — Expliciter la suite.**
On a $y_{k+1}-4=0{,}5(y_k-4)$, donc $y_k-4=(y_0-4)(0{,}5)^k=6\times(0{,}5)^k$, soit $y_k=4+6\times(0{,}5)^k$. En particulier $y_1=7$, $y_2=5{,}5$ et $y_3=4{,}75$ : A est vraie. La suite décroît strictement vers $4$ : B est fausse et C est vraie.

**Étape 3 — Étudier le pas $h=4$.**
Avec $h=4$, $y_{k+1}=y_k+4(-0{,}5y_k+2)=-y_k+8$. De $y_0=10$ on tire $y_1=-2$, puis $y_2=10$, et ainsi de suite : la suite alterne entre $10$ et $-2$, elle est donc bornée. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Analyser la proposition A.**
Pour $y'=f(x)$ avec $f$ croissante, $y''=f'\ge0$ : la solution est convexe et la ligne brisée d'Euler, portée par des tangentes, passe en dessous de la courbe. A est donc fausse.

**Étape 2 — Analyser les propositions B et C.**
Pour $y'=-10y$ et $h=0{,}2$, $y_{k+1}=(1-10\times0{,}2)y_k=-y_k$, donc $y_k=(-1)^k y_0$ : la suite est alternée mais bornée. B est fausse. La récurrence $y_{k+1}=(1+ah)y_k+bh$ est affine ; elle n'est pas géométrique en général si $b\ne0$. C est fausse.

**Étape 3 — Analyser la proposition D.**
L'erreur d'Euler pour $y'=f(x)$ est approximativement proportionnelle au pas $h$ : diviser $h$ par $2$ divise donc l'erreur par $2$ environ. D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Pour $y'=f(x)$, lorsque l'on divise le pas par $2$, l'erreur d'Euler est approximativement divisée par $2$. »`,
  ],
  "tle-equations-differentielles-formulaire-s3": [
    r`**Étape 1 — Reconnaître une équation $y'=ay$.**
L'équation $y'=5y$ est de la forme $y'=ay$ avec $a=5>0$. Ses solutions sont les fonctions $t\mapsto C\mathrm{e}^{5t}$, où $C$ est une constante réelle.

**Étape 2 — Utiliser la condition initiale.**
La condition $y(0)=3$ donne $C\mathrm{e}^{0}=3$, donc $C=3$. Ainsi $y(t)=3\mathrm{e}^{5t}$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
A donne $y(0)=5\ne3$ et confond $a$ avec $y_0$. C donne $y(0)=3$ mais $y'=-5y$, donc $y'\ne5y$. D donne $y(0)=15\ne3$. Seule B vérifie $y(0)=3$ et $y'=15\mathrm{e}^{5t}=5y$.

> **Conclusion.** La bonne réponse est la proposition B : « $y(t)=3\mathrm{e}^{5t}$ ».`,
    r`**Étape 1 — Identifier le coefficient $a$.**
L'équation $y'=8y$ est de la forme $y'=ay$ avec $a=8$. Comme $a>0$, on est dans le cas d'une croissance exponentielle, de solutions $y(t)=y_0\mathrm{e}^{8t}$.

**Étape 2 — Calculer le temps caractéristique.**
Par définition, le temps caractéristique est l'inverse du coefficient $a$ :
$$\tau=\frac{1}{a}=\frac{1}{8}=0.125.$$

**Étape 3 — Interpréter et vérifier.**
Au bout d'un temps caractéristique $\tau$, la grandeur est multipliée par $\mathrm{e}^{8\times0.125}=\mathrm{e}\approx2{,}72$. Ce contrôle confirme que $\tau$ correspond bien à une multiplication par le nombre $\mathrm{e}$.

> **Conclusion.** Le temps caractéristique vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Écrire la loi de décroissance.**
L'équation $y'=-\lambda y$ avec $\lambda>0$ a pour solutions $y(t)=y_0\mathrm{e}^{-\lambda t}$. La demi-vie $T_{1/2}$ est la durée au bout de laquelle la grandeur est divisée par $2$ :
$$y(T_{1/2})=\frac{y_0}{2}\iff \mathrm{e}^{-\lambda T_{1/2}}=\frac{1}{2}.$$

**Étape 2 — Isoler la demi-vie.**
En passant au logarithme, $-\lambda T_{1/2}=-\ln 2$, d'où $T_{1/2}=\frac{\ln 2}{\lambda}$. Avec $\lambda=2\ln 2$, on obtient :
$$T_{1/2}=\frac{\ln 2}{2\ln 2}=\frac{1}{2}.$$

**Étape 3 — Vérifier.**
On a bien $\mathrm{e}^{-(2\ln 2)\times\frac{1}{2}}=\mathrm{e}^{-\ln 2}=\frac{1}{2}$ : la grandeur est divisée par $2$ au bout de $\frac{1}{2}$ unité de temps.

> **Conclusion.** La demi-vie vaut $\boxed{\frac{1}{2}}$ unité de temps, soit « 1/2 ».`,
    r`**Étape 1 — Identifier les paramètres du modèle.**
La loi $\theta'=-0{,}04(\theta-25)$ est de la forme $\theta'=-k(\theta-\theta_m)$ avec $k=0{,}04>0$ et $\theta_m=25$. Ses solutions s'écrivent $\theta(t)=\theta_m+(\theta_0-\theta_m)\mathrm{e}^{-kt}$.

**Étape 2 — Remplacer les valeurs.**
Ici $\theta_0=90$, donc $\theta_0-\theta_m=90-25=65$. On obtient :
$$\theta(t)=25+65\mathrm{e}^{-0{,}04t}.$$

**Étape 3 — Vérifier la condition initiale.**
À $t=0$, $\theta(0)=25+65\mathrm{e}^{0}=90$, ce qui correspond bien à la température de départ. De plus $\theta'(t)=-65\times0{,}04\,\mathrm{e}^{-0{,}04t}=-0{,}04(\theta(t)-25)$.

> **Conclusion.** On obtient $\theta(t)=\boxed{25+65\mathrm{e}^{-0{,}04t}}$, soit [code]25+65*exp(-0.04*t)[/code].`,
    r`**Étape 1 — Écrire la solution.**
La solution de $y'=2y$ vérifiant $y(0)=3$ est $y(t)=3\mathrm{e}^{2t}$. Comme $3>0$ et $a=2>0$, cette fonction est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Résoudre l'inégalité.**
Pour $t$ réel :
$$3\mathrm{e}^{2t}\ge12\iff \mathrm{e}^{2t}\ge4\iff 2t\ge\ln 4\iff t\ge\frac{\ln 4}{2}=\ln 2.$$
Car $\ln$ est croissante sur $]0\,;\,+\infty[$. Le plus petit instant cherché est donc $t_0=\ln 2$.

**Étape 3 — Donner la valeur arrondie.**
Or $\ln 2\approx0{,}693147$, donc l'arrondi au millième est $0{,}693$. On vérifie que $3\mathrm{e}^{2\times0{,}693}\approx11{,}998$, proche de $12$, l'écart venant de l'arrondi.

> **Conclusion.** Le plus petit instant est $\boxed{0.693}$ (valeur exacte $\ln 2$).`,
    r`**Étape 1 — Écrire l'écart à la température d'équilibre.**
La solution de $\theta'=-k(\theta-\theta_m)$ est $\theta(t)=\theta_m+(\theta_0-\theta_m)\mathrm{e}^{-kt}$. L'écart $\theta(t)-\theta_m$ vaut donc $(\theta_0-\theta_m)\mathrm{e}^{-kt}$ : il est divisé par $4$ lorsque $\mathrm{e}^{-kt}=\frac{1}{4}$.

**Étape 2 — Résoudre en $t$.**
$$\mathrm{e}^{-kt}=\frac{1}{4}\iff -kt=-\ln 4\iff t=\frac{\ln 4}{k}=\frac{2\ln 2}{k}.$$
Avec $k=\frac{\ln 2}{5}$, il vient $t=2\ln 2\times\frac{5}{\ln 2}=10$. La proposition C est correcte.

**Étape 3 — Écarter les distracteurs.**
A correspond à une division par $2$ (une demi-vie de $\frac{\ln 2}{k}=5$). B est la moitié de cette demi-vie. D correspond à quatre demi-vies, soit une division par $16$. Seule C donne une division par $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Chercher les équilibres.**
Un équilibre est une solution constante $y=c$. Alors $y'=0$ et $ac\left(1-\frac{c}{K}\right)=0$. Comme $a>0$ et $K>0$, on obtient $c=0$ ou $c=K$. La proposition A est donc vraie.

**Étape 2 — Étudier le cas $y_0=K$.**
Si $y_0=K$, alors $A=\frac{K-y_0}{y_0}=0$ et $y(t)=\frac{K}{1+0}=K$ : la solution est constante égale à $K$, donc C est vraie.

**Étape 3 — Stabilité et sens de variation.**
Pour $0<y_0<K$, on a $A>0$ et $y(t)=\frac{K}{1+A\mathrm{e}^{-at}}$ croît strictement vers $K$ : D est fausse. L'équilibre $K$ attire les solutions, il est stable, tandis que $0$ est instable : B est fausse (les rôles sont inversés).

> **Conclusion.** La proposition A est vraie (« Les équilibres du modèle sont $y=0$ et $y=K$. »), la proposition C est vraie (« La solution qui vérifie $y(0)=K$ est constante égale à $K$. ») ; les propositions B et D sont fausses.`,
    r`**Étape 1 — Définir le temps de doublement.**
Pour $y(t)=y_0\mathrm{e}^{at}$ avec $y_0>0$ et $a>0$, le temps de doublement $T_2$ est défini par $y(T_2)=2y_0$.

**Étape 2 — Résoudre l'équation.**
$$y_0\mathrm{e}^{aT_2}=2y_0\iff \mathrm{e}^{aT_2}=2\iff aT_2=\ln 2\iff T_2=\frac{\ln 2}{a}.$$
On divise par $a>0$, ce qui ne change pas le sens.

**Étape 3 — Relier au temps caractéristique.**
Le temps caractéristique vaut $\frac{1}{a}$, donc $T_2=(\ln 2)\times\frac{1}{a}\approx0{,}693\,\tau$ : le temps de doublement est plus court que le temps caractéristique.

> **Conclusion.** On obtient $T_2=\boxed{\frac{\ln 2}{a}}$, soit [code]ln(2)/a[/code].`,
    r`**Étape 1 — Exprimer la solution.**
La solution de $y'=ay$ vérifiant $y(0)=y_0$ est $y(t)=y_0\mathrm{e}^{at}$. On cherche les $t$ tels que $y_0\mathrm{e}^{at}\ge S$.

**Étape 2 — Résoudre l'inéquation.**
Comme $S>y_0$, on a $y_0>0$ et on peut diviser par $y_0$ :
$$\mathrm{e}^{at}\ge\frac{S}{y_0}\iff at\ge\ln\frac{S}{y_0}\iff t\ge\frac{1}{a}\ln\frac{S}{y_0},$$
car $a>0$. L'ensemble cherché est donc $[\frac{1}{a}\ln\frac{S}{y_0}\,;\,+\infty[$, proposition D.

**Étape 3 — Écarter les distracteurs.**
A et B sont des intervalles vers $-\infty$, incompatibles avec une solution croissante. C utilise $\ln\frac{y_0}{S}<0$, ce qui donnerait un instant négatif. Seule D convient, conformément au seuil $t\ge\frac{1}{a}\ln\frac{S}{y_0}$ du cours.

> **Conclusion.** La bonne réponse est la proposition D : « $[\frac{1}{a}\ln\frac{S}{y_0}\,;\,+\infty[$ ».`,
    r`**Étape 1 — Reconnaître le modèle logistique.**
L'équation $y'=ay\left(1-\frac{y}{K}\right)$ est le modèle logistique avec $a=0{,}2$ et $K=400$. Pour une solution vérifiant $0<y_0<K$, la population croît de $y_0$ vers $K$ et sa vitesse est maximale au point d'inflexion.

**Étape 2 — Utiliser la pente maximale.**
Le cours indique que le point d'inflexion est atteint pour $y=\frac{K}{2}=200$ et que la pente maximale vaut
$$y'(t_i)=\frac{aK}{4}=\frac{0{,}2\times400}{4}=\frac{80}{4}=20.$$

**Étape 3 — Vérifier directement.**
Pour $y=200$, $y'=0{,}2\times200\times\left(1-\frac{200}{400}\right)=40\times0{,}5=20$. On retrouve bien la valeur annoncée.

> **Conclusion.** La pente maximale vaut $\boxed{20}$.`,
    r`**Étape 1 — Résoudre l'équation.**
Les solutions de $\theta'=-k(\theta-\theta_m)$ sont $\theta(t)=\theta_m+C\mathrm{e}^{-kt}$. Avec $\theta(0)=\theta_0$, on trouve $C=\theta_0-\theta_m$, d'où $\theta(t)=\theta_m+(\theta_0-\theta_m)\mathrm{e}^{-kt}$ : B est vraie.

**Étape 2 — Vérifier A et C.**
L'écart $\theta(t)-\theta_m=(\theta_0-\theta_m)\mathrm{e}^{-kt}$ est divisé par $2$ lorsque $kt=\ln 2$, soit $t=\frac{\ln 2}{k}$ : C est vraie. Si $\theta_0>\theta_m$, cet écart positif tend vers $0$, donc $\theta$ décroît vers $\theta_m$ : A est vraie.

**Étape 3 — Vérifier D.**
Si $\theta_0<\theta_m$, la même formule donne $\theta(t)=\theta_m-(\theta_m-\theta_0)\mathrm{e}^{-kt}$, fonction croissante qui tend vers $\theta_m$ : le modèle existe, D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la loi de refroidissement.**
La température vérifie $\theta'=-k(\theta-20)$, donc $\theta(t)=20+C\mathrm{e}^{-kt}$. Comme $\theta(0)=180$, on a $C=180-20=160$ et $\theta(t)=20+160\mathrm{e}^{-kt}$.

**Étape 2 — Déterminer $k$ avec la mesure à $t=10$.**
À $t=10$, $\theta(10)=100$, donc $20+160\mathrm{e}^{-10k}=100$, soit $160\mathrm{e}^{-10k}=80$, puis $\mathrm{e}^{-10k}=\frac{1}{2}$. Ainsi $-10k=-\ln 2$ et $k=\frac{\ln 2}{10}$.

**Étape 3 — Conclure et vérifier.**
On obtient $\theta(t)=20+160\mathrm{e}^{-\frac{\ln 2}{10}t}$. À $t=0$, $\theta(0)=180$ ; à $t=10$, l'exposant vaut $-\ln 2$ et $160\mathrm{e}^{-\ln 2}=80$, donc $\theta(10)=100$.

> **Conclusion.** On obtient $\theta(t)=\boxed{20+160\mathrm{e}^{-\frac{\ln 2}{10}t}}$, soit [code]20+160*exp(-ln(2)*t/10)[/code].`,
    r`**Étape 1 — Identifier les paramètres.**
Le modèle est $y'=ay\left(1-\frac{y}{K}\right)$ avec $a=0{,}3$ et $K=600$. On calcule $A=\frac{K-y_0}{y_0}=\frac{600-150}{150}=3$.

**Étape 2 — Calculer l'instant d'inflexion.**
Pour $0<y_0<K$, le point d'inflexion est atteint quand $y=\frac{K}{2}=300$, à l'instant
$$t_i=\frac{1}{a}\ln A=\frac{1}{0{,}3}\ln 3=\frac{10}{3}\ln 3.$$
La proposition A est correcte.

**Étape 3 — Contrôler et écarter les distracteurs.**
On vérifie : $y(t_i)=\frac{600}{1+3\mathrm{e}^{-0{,}3\times\frac{10}{3}\ln 3}}=\frac{600}{1+3\times\frac{1}{3}}=300$. B est négatif car $\ln\frac{1}{3}<0$, donc impossible pour un instant. C et D oublient le facteur $\frac{1}{a}=\frac{10}{3}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{10}{3}\ln 3$ ».`,
    r`**Étape 1 — Écrire la solution.**
La loi $\theta'=-k(\theta-20)$ donne $\theta(t)=20+(\theta_0-20)\mathrm{e}^{-kt}$. Avec $\theta_0=100$, on obtient $\theta(t)=20+80\mathrm{e}^{-kt}$.

**Étape 2 — Déterminer le temps de demi-refroidissement.**
À $t=15$, $\theta(15)=60$, donc $20+80\mathrm{e}^{-15k}=60$, soit $\mathrm{e}^{-15k}=\frac{1}{2}$. L'écart à $20$ °C est donc divisé par $2$ en $15$ minutes : le temps de demi-refroidissement vaut $15$ minutes.

**Étape 3 — Atteindre $40$ °C.**
On veut $\theta(t)=40$, soit $80\mathrm{e}^{-kt}=20$, c'est-à-dire $\mathrm{e}^{-kt}=\frac{1}{4}=\frac{1}{2^2}$. Il faut donc deux demi-refroidissements, soit $30$ minutes après le départ. Comme $15$ minutes se sont déjà écoulées, il faut $30-15=15$ minutes supplémentaires.

> **Conclusion.** Il faut $\boxed{15}$ minutes supplémentaires.`,
    r`**Étape 1 — Retrouver la demi-vie.**
La solution de $y'=-\lambda y$ est $y(t)=y_0\mathrm{e}^{-\lambda t}$. La demi-vie vérifie $\mathrm{e}^{-\lambda T_{1/2}}=\frac{1}{2}$, donc $T_{1/2}=\frac{\ln 2}{\lambda}$ : A est vraie.

**Étape 2 — Vérifier l'indépendance et la division par 4.**
La valeur de $y_0$ n'intervient pas dans $T_{1/2}$ : la demi-vie ne dépend pas de $y_0$, B est fausse. Au bout de deux demi-vies, $y(2T_{1/2})=y_0\mathrm{e}^{-2\ln 2}=\frac{y_0}{4}$ : C est vraie.

**Étape 3 — Étudier la croissance.**
Comme $\lambda>0$ et $y_0>0$, $\mathrm{e}^{-\lambda t}$ est strictement décroissante, donc $y$ décroît : D est fausse.

> **Conclusion.** La proposition A est vraie (« La demi-vie vaut $T_{1/2}=\frac{\ln 2}{\lambda}$. ») et la proposition C est vraie (« Au bout de deux demi-vies, la grandeur $y$ a été divisée par $4$. ») ; les propositions B et D sont fausses.`,
    r`**Étape 1 — Identifier le modèle et calculer $A$.**
On reconnaît $y'=ay\left(1-\frac{y}{K}\right)$ avec $a=0{,}2$ et $K=1000$. La constante vaut
$$A=\frac{K-y_0}{y_0}=\frac{1000-200}{200}=\frac{800}{200}=4.$$

**Étape 2 — Écrire la solution.**
Pour $y_0\ne0$, la solution est $y(t)=\frac{K}{1+A\mathrm{e}^{-at}}$, donc ici
$$y(t)=\frac{1000}{1+4\mathrm{e}^{-0{,}2t}}.$$

**Étape 3 — Vérifier les valeurs remarquables.**
À $t=0$, $y(0)=\frac{1000}{1+4}=\frac{1000}{5}=200$. Quand $t\to+\infty$, $\mathrm{e}^{-0{,}2t}\to0$, donc $y(t)\to1000=K$, ce qui est cohérent avec la croissance vers la capacité d'accueil.

> **Conclusion.** On obtient $y(t)=\boxed{\frac{1000}{1+4\mathrm{e}^{-0{,}2t}}}$, soit [code]1000/(1+4*exp(-0.2*t))[/code].`,
    r`**Étape 1 — Écrire la solution logistique.**
Ici $a=0{,}02$, $K=1000$ et $y_0=200$, donc $A=\frac{1000-200}{200}=4$ et
$$y(t)=\frac{1000}{1+4\mathrm{e}^{-0{,}02t}}.$$

**Étape 2 — Résoudre $y(t)=800$.**
$$800=\frac{1000}{1+4\mathrm{e}^{-0{,}02t}}\iff 1+4\mathrm{e}^{-0{,}02t}=\frac{1000}{800}=\frac{5}{4}\iff \mathrm{e}^{-0{,}02t}=\frac{1}{16}.$$
En passant au logarithme : $-0{,}02t=-\ln 16=-4\ln 2$, d'où $t=\frac{4\ln 2}{0{,}02}=200\ln 2$. C'est la proposition C.

**Étape 3 — Vérifier et écarter les distracteurs.**
À $t=200\ln 2$, $\mathrm{e}^{-0{,}02t}=\mathrm{e}^{-4\ln 2}=\frac{1}{16}$, donc $y(t)=\frac{1000}{1+\frac{4}{16}}=800$. A donne $t=100\ln 2$ et $y=500$ ; B donne $y\approx667$ ; D donne $y\approx985$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $200\ln 2$ ».`,
    r`**Étape 1 — Traduire la division par $8$.**
L'écart à la température de la pièce est $\theta(t)-20=(\theta_0-20)\mathrm{e}^{-kt}$. Dire qu'il est divisé par $8$ en $30$ minutes signifie :
$$(\theta_0-20)\mathrm{e}^{-30k}=\frac{\theta_0-20}{8}\iff \mathrm{e}^{-30k}=\frac{1}{8}.$$

**Étape 2 — Déterminer $k$.**
Comme $\frac{1}{8}=\mathrm{e}^{-3\ln 2}$, on a $-30k=-3\ln 2$, donc $k=\frac{3\ln 2}{30}=\frac{\ln 2}{10}$.

**Étape 3 — Calculer le temps de demi-refroidissement.**
Le temps demandé est $T=\frac{\ln 2}{k}=\frac{\ln 2}{\frac{\ln 2}{10}}=10$ minutes. On vérifie : en $30$ minutes, il s'écoule $3$ demi-vies, donc l'écart est divisé par $2^3=8$.

> **Conclusion.** Le temps de demi-refroidissement vaut $\boxed{10}$ minutes, soit « 10 ».`,
    r`**Étape 1 — Écrire la solution logistique.**
Avec $K=400$ et $y_0=50$, on a $A=\frac{400-50}{50}=\frac{350}{50}=7$, donc
$$y(t)=\frac{400}{1+7\mathrm{e}^{-at}}.$$

**Étape 2 — Exploiter la condition $y(10)=100$.**
$$100=\frac{400}{1+7\mathrm{e}^{-10a}}\iff 1+7\mathrm{e}^{-10a}=4\iff 7\mathrm{e}^{-10a}=3\iff \mathrm{e}^{-10a}=\frac{3}{7}.$$
En passant au logarithme : $-10a=\ln\frac{3}{7}=-\ln\frac{7}{3}$, d'où $a=\frac{1}{10}\ln\frac{7}{3}$ : la proposition A est correcte.

**Étape 3 — Écarter les distracteurs.**
B est négatif car $\ln\frac{3}{7}<0$, or $a>0$. Avec C, $\mathrm{e}^{-10a}=\frac{1}{7}$ donnerait $y(10)=\frac{400}{1+1}=200\ne100$. Avec D, $\mathrm{e}^{-10a}=\left(\frac{3}{7}\right)^2=\frac{9}{49}$, d'où $y(10)=\frac{400\times7}{16}=175\ne100$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{10}\ln\frac{7}{3}$ ».`,
    r`**Étape 1 — Identifier les paramètres du modèle.**
On a $a=0{,}1$ et $K=500$. La constante vaut $A=\frac{K-y_0}{y_0}=\frac{500-100}{100}=4$, donc
$$y(t)=\frac{500}{1+4\mathrm{e}^{-0{,}1t}}.$$

**Étape 2 — Résoudre $y(t)=250$.**
La moitié de la capacité d'accueil est $\frac{K}{2}=250$. Ainsi :
$$\frac{500}{1+4\mathrm{e}^{-0{,}1t}}=250\iff 1+4\mathrm{e}^{-0{,}1t}=2\iff \mathrm{e}^{-0{,}1t}=\frac{1}{4}.$$
D'où $-0{,}1t=-\ln 4$, soit $t=10\ln 4=20\ln 2$. C'est aussi l'instant d'inflexion $t_i=\frac{1}{0{,}1}\ln A$.

**Étape 3 — Donner l'arrondi demandé.**
Or $\ln 2\approx0{,}693147$, donc $t=20\ln 2\approx13{,}8629$. L'arrondi au dixième est $13{,}9$ jours.

> **Conclusion.** La population atteint la moitié de la capacité d'accueil au bout de $\boxed{13.9}$ jours.`,
  ],
};
