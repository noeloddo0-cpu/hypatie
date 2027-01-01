import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Primitives n°4.
 * Réinvestissement de la trigonométrie (primitive de sin x e^{cos x}),
 * formes composées mêlant exponentielle et logarithme, problème d'étude
 * de la primitive F(x) = ln x / x (logarithme, variations, convexité).
 */
const exam: Exam = {
  id: "llg-tle-primitives-4",
  levelId: "terminale",
  chapterId: "tle-primitives",
  title: "Devoir type LLG / Henry-IV — Primitives (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement de la trigonométrie avec la primitive de sinus x fois exponentielle de cosinus x, formes composées mêlant exponentielle et logarithme, problème complet d'étude de la primitive ln x sur x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Primitives",
    "Trigonométrie",
    "Logarithme",
    "Problème",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : trigonométrie et primitive d'une exponentielle composée",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\sin x\,\mathrm{e}^{\cos x}.$$
L'objectif de cet exercice, qui réinvestit le chapitre des fonctions trigonométriques, est de déterminer la primitive de $f$ qui s'annule en $0$, d'en calculer quelques valeurs remarquables et d'en étudier le sens de variation.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est continue sur $\mathbb{R}$, puis déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "exp(1)-exp(cos(x))" },
          points: 1.5,
          solution: r`La fonction $x\mapsto\cos x$ est dérivable (donc continue) sur $\mathbb{R}$, la fonction exponentielle est continue sur $\mathbb{R}$, et $x\mapsto\sin x$ est continue sur $\mathbb{R}$. Par produit et composition, $f$ est continue sur $\mathbb{R}$ : elle y admet donc des primitives.

Posons $u(x)=\cos x$. Alors $u'(x)=-\sin x$, donc
$$f(x)=\sin x\,\mathrm{e}^{\cos x}=-u'(x)\,\mathrm{e}^{u(x)}.$$
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$, donc une primitive de $-u'\mathrm{e}^u$ est $-\mathrm{e}^u$. Ainsi $F_0(x)=-\mathrm{e}^{\cos x}$ est une primitive de $f$ sur $\mathbb{R}$. Les primitives de $f$ sont $x\mapsto -\mathrm{e}^{\cos x}+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$F(0)=-\mathrm{e}^{\cos 0}+k=-\mathrm{e}+k=0\iff k=\mathrm{e}.$$
Ainsi, pour tout réel $x$,
$$F(x)=\mathrm{e}-\mathrm{e}^{\cos x}.$$
Contrôle : $F'(x)=0-\left(-\sin x\right)\mathrm{e}^{\cos x}=\sin x\,\mathrm{e}^{\cos x}=f(x)$ et $F(0)=\mathrm{e}-\mathrm{e}=0$.`,
          skills: ["Forme u'e^u", "Primitive", "Condition initiale", "Trigonométrie", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 1, calculer la valeur exacte de $F\left(\dfrac{\pi}{2}\right)$.`,
          answer: { type: "numeric", value: Math.E - 1 },
          points: 1.5,
          solution: r`D'après la question 1, $F(x)=\mathrm{e}-\mathrm{e}^{\cos x}$. En $x=\dfrac{\pi}{2}$ :
$$\cos\frac{\pi}{2}=0,\qquad\text{donc}\qquad F\left(\frac{\pi}{2}\right)=\mathrm{e}-\mathrm{e}^{0}=\mathrm{e}-1.$$
La valeur exacte demandée est donc
$$F\left(\frac{\pi}{2}\right)=\mathrm{e}-1\approx 1{,}7183.$$
On peut vérifier la cohérence avec $F(0)=0$ : sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, on a $\sin x\geqslant 0$, donc $f(x)\geqslant 0$ et $F$ est croissante ; ainsi $F\left(\dfrac{\pi}{2}\right)\geqslant F(0)=0$, ce qui est bien le cas.`,
          skills: ["Primitive", "Exponentielle", "Valeurs remarquables", "Calcul de valeur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 1, calculer la valeur exacte de $F(\pi)$.`,
          answer: { type: "numeric", value: Math.E - Math.exp(-1) },
          points: 1.5,
          solution: r`En $x=\pi$ :
$$\cos\pi=-1,\qquad\text{donc}\qquad F(\pi)=\mathrm{e}-\mathrm{e}^{-1}.$$
La valeur exacte demandée est donc
$$F(\pi)=\mathrm{e}-\frac{1}{\mathrm{e}}\approx 2{,}7183-0{,}3679=2{,}3504.$$
Contrôle : sur $[0\,;\,\pi]$, $F$ est croissante (car $f(x)=\sin x\,\mathrm{e}^{\cos x}\geqslant 0$ sur cet intervalle), donc $F(\pi)\geqslant F\left(\dfrac{\pi}{2}\right)$, c'est-à-dire $\mathrm{e}-\mathrm{e}^{-1}\geqslant \mathrm{e}-1$, ce qui équivaut à $\mathrm{e}^{-1}\leqslant 1$, vrai.`,
          skills: ["Primitive", "Exponentielle", "Valeurs remarquables", "Calcul de valeur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $F(x)\geqslant 0$.`,
            r`La fonction $F$ est strictement croissante sur $[0\,;\,\pi]$.`,
            r`La fonction $F$ est strictement croissante sur $\left[-\dfrac{\pi}{2}\,;\,0\right]$.`,
            r`$F(\pi)=\mathrm{e}-\mathrm{e}^{-1}$.`,
            r`Pour tout réel $x$, $F(x)\geqslant \mathrm{e}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`**Proposition 1.** Pour tout réel $x$, $\cos x\leqslant 1$, donc, la fonction exponentielle étant croissante, $\mathrm{e}^{\cos x}\leqslant \mathrm{e}^1=\mathrm{e}$. Ainsi $F(x)=\mathrm{e}-\mathrm{e}^{\cos x}\geqslant 0$ pour tout réel $x$, avec égalité lorsque $\cos x=1$, c'est-à-dire $x=2k\pi$, $k\in\mathbb{Z}$. La proposition est vraie.

**Proposition 2.** $F$ est dérivable sur $\mathbb{R}$ et $F'(x)=f(x)=\sin x\,\mathrm{e}^{\cos x}$. Sur $[0\,;\,\pi]$, $\sin x\geqslant 0$ et $\mathrm{e}^{\cos x}>0$, donc $F'(x)\geqslant 0$ ; de plus $F'(x)>0$ sur $]0\,;\,\pi[$. La fonction $F$ est donc strictement croissante sur $[0\,;\,\pi]$. La proposition est vraie.

**Proposition 3.** Sur $\left[-\dfrac{\pi}{2}\,;\,0\right]$, on a $\sin x\leqslant 0$, donc $F'(x)=\sin x\,\mathrm{e}^{\cos x}\leqslant 0$, avec $F'(x)<0$ sur $\left]-\dfrac{\pi}{2}\,;\,0\right[$. La fonction $F$ est donc strictement décroissante (et non croissante) sur $\left[-\dfrac{\pi}{2}\,;\,0\right]$. La proposition est fausse.

**Proposition 4.** C'est le résultat de la question 3 : $F(\pi)=\mathrm{e}-\mathrm{e}^{-1}$. La proposition est vraie.

**Proposition 5.** D'après la proposition 1, $F(x)\leqslant \mathrm{e}$ pour tout réel $x$ (et même $F(x)\leqslant \mathrm{e}-\mathrm{e}^{-1}<\mathrm{e}$). La proposition est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Primitive", "Signe de la dérivée", "Encadrement", "Trigonométrie", "Exponentielle"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes composées mêlant exponentielle et logarithme",
      statement: r`On considère les fonctions $g$ et $h$ définies sur $\mathbb{R}$ par
$$g(x)=\frac{\mathrm{e}^{2x}}{\mathrm{e}^{2x}+1}\qquad\text{et}\qquad h(x)=\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{\mathrm{e}^{x}+\mathrm{e}^{-x}}.$$
L'objectif est de déterminer une primitive de $g$ vérifiant une condition initiale, d'évaluer cette primitive en un point remarquable, puis de contrôler les primitives de $g$ et de $h$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $\mathrm{e}^{2x}+1>0$ pour tout réel $x$, puis déterminer, en fonction de $x$, l'expression de la primitive $G$ de $g$ sur $\mathbb{R}$ telle que $G(0)=0$.`,
          answer: { type: "expression", expected: "ln((exp(2*x)+1)/2)/2" },
          points: 1.75,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{2x}>0$, donc $\mathrm{e}^{2x}+1>1>0$ : $g$ est définie et continue sur $\mathbb{R}$.

Posons $u(x)=\mathrm{e}^{2x}+1$. Alors $u$ est dérivable sur $\mathbb{R}$, $u(x)>0$ et
$$u'(x)=2\mathrm{e}^{2x}.$$
On peut donc écrire
$$g(x)=\frac{\mathrm{e}^{2x}}{\mathrm{e}^{2x}+1}=\frac{1}{2}\times\frac{2\mathrm{e}^{2x}}{\mathrm{e}^{2x}+1}=\frac{1}{2}\cdot\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ (avec $u>0$) est $\ln u$. Ainsi $G_0(x)=\dfrac{1}{2}\ln(\mathrm{e}^{2x}+1)$ est une primitive de $g$ sur $\mathbb{R}$. Les primitives de $g$ sont $G_0+k$, $k\in\mathbb{R}$. La condition $G(0)=0$ donne
$$G(0)=\frac{1}{2}\ln(\mathrm{e}^{0}+1)+k=\frac{1}{2}\ln 2+k=0\iff k=-\frac{1}{2}\ln 2.$$
Ainsi, pour tout réel $x$,
$$G(x)=\frac{1}{2}\ln(\mathrm{e}^{2x}+1)-\frac{1}{2}\ln 2=\frac{1}{2}\ln\left(\frac{\mathrm{e}^{2x}+1}{2}\right).$$
Contrôle : $G(0)=\dfrac{1}{2}\ln 1=0$ et $G'(x)=\dfrac{1}{2}\times\dfrac{2\mathrm{e}^{2x}}{\mathrm{e}^{2x}+1}=\dfrac{\mathrm{e}^{2x}}{\mathrm{e}^{2x}+1}=g(x)$.`,
          skills: ["Forme u'/u", "Primitive", "Condition initiale", "Logarithme", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de l'expression de $G$ obtenue à la question 1, calculer la valeur exacte de $G(\ln 2)$.`,
          answer: { type: "numeric", value: Math.log(5 / 2) / 2 },
          points: 1.75,
          solution: r`D'après la question 1, $G(x)=\dfrac{1}{2}\ln\left(\dfrac{\mathrm{e}^{2x}+1}{2}\right)$. En $x=\ln 2$, on a
$$\mathrm{e}^{2x}=\mathrm{e}^{2\ln 2}=\left(\mathrm{e}^{\ln 2}\right)^2=2^2=4.$$
Ainsi,
$$G(\ln 2)=\frac{1}{2}\ln\left(\frac{4+1}{2}\right)=\frac{1}{2}\ln\frac{5}{2}.$$
La valeur exacte demandée est donc
$$G(\ln 2)=\frac{1}{2}\ln\frac{5}{2}\approx 0{,}4581.$$
On peut aussi l'écrire $\ln\sqrt{\dfrac{5}{2}}$. Contrôle : $\ln 2\approx 0{,}693>0$ et $g(x)>0$ sur $\mathbb{R}$, donc $G$ est strictement croissante et $G(\ln 2)>G(0)=0$.`,
          skills: ["Primitive", "Logarithme", "Exponentielle", "Calcul de valeur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto \ln(\mathrm{e}^{x}+\mathrm{e}^{-x})$ est une primitive de $h$ sur $\mathbb{R}$.`,
            r`La primitive de $h$ qui s'annule en $0$ est $x\longmapsto \ln\left(\dfrac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{2}\right)$.`,
            r`La fonction $x\longmapsto \ln(\mathrm{e}^{x}+\mathrm{e}^{-x})$ est strictement croissante sur $\mathbb{R}$.`,
            r`Les primitives de $g$ sur $\mathbb{R}$ sont les fonctions $x\longmapsto \dfrac{1}{2}\ln(\mathrm{e}^{2x}+1)+k$, avec $k\in\mathbb{R}$.`,
            r`La primitive de $g$ qui s'annule en $0$ est $x\longmapsto \dfrac{1}{2}\ln(\mathrm{e}^{2x}+1)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`**Proposition 1.** Posons $u(x)=\mathrm{e}^{x}+\mathrm{e}^{-x}$. Pour tout réel $x$, $u(x)>0$ et
$$u'(x)=\mathrm{e}^{x}-\mathrm{e}^{-x}.$$
Donc
$$\bigl(\ln u(x)\bigr)'=\frac{u'(x)}{u(x)}=\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{\mathrm{e}^{x}+\mathrm{e}^{-x}}=h(x).$$
La fonction $x\mapsto\ln(\mathrm{e}^{x}+\mathrm{e}^{-x})$ est une primitive de $h$ sur $\mathbb{R}$. La proposition est vraie.

**Proposition 2.** Les primitives de $h$ sont $x\mapsto\ln(\mathrm{e}^{x}+\mathrm{e}^{-x})+k$. En $x=0$, on obtient $\ln(1+1)+k=\ln 2+k$. La condition $k=-\ln 2$ donne la fonction $x\mapsto\ln(\mathrm{e}^{x}+\mathrm{e}^{-x})-\ln 2=\ln\left(\dfrac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{2}\right)$, qui s'annule bien en $0$. La proposition est vraie.

**Proposition 3.** La dérivée de $x\mapsto\ln(\mathrm{e}^{x}+\mathrm{e}^{-x})$ est $h(x)=\dfrac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{\mathrm{e}^{x}+\mathrm{e}^{-x}}$. En multipliant numérateur et dénominateur par $\mathrm{e}^{x}>0$ :
$$h(x)=\frac{\mathrm{e}^{2x}-1}{\mathrm{e}^{2x}+1}.$$
Pour $x<0$, $\mathrm{e}^{2x}<1$, donc $h(x)<0$ : la fonction est strictement décroissante sur $]-\infty\,;\,0]$ et non croissante sur $\mathbb{R}$. La proposition est fausse.

**Proposition 4.** C'est le résultat de la question 1 : $G_0(x)=\dfrac{1}{2}\ln(\mathrm{e}^{2x}+1)$ est une primitive de $g$, et on obtient toutes les primitives en ajoutant une constante réelle. La proposition est vraie.

**Proposition 5.** En $x=0$, $\dfrac{1}{2}\ln(\mathrm{e}^{0}+1)=\dfrac{1}{2}\ln 2\neq 0$ : cette fonction n'est pas la primitive qui s'annule en $0$ (celle-ci vaut $\dfrac{1}{2}\ln\left(\dfrac{\mathrm{e}^{2x}+1}{2}\right)$). La proposition est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Primitive", "Forme u'/u", "Vérification par dérivation", "Exponentielle", "Logarithme"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : étude de la primitive F(x) = ln x / x",
      statement: r`On considère la fonction $f$ définie sur $]0\,;\,+\infty[$ par
$$f(x)=\frac{1-\ln x}{x^2}.$$
Dans tout le problème, on étudie la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$, ainsi que ses variations et sa convexité. Ce problème réinvestit les chapitres sur le logarithme et sur la dérivation et la convexité.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $F_0(x)=\dfrac{\ln x}{x}$ pour $x\in]0\,;\,+\infty[$. Montrer que $F_0$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $F_0'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-ln(x))/x^2" },
          points: 1.5,
          solution: r`Sur $]0\,;\,+\infty[$, la fonction $x\mapsto\ln x$ est dérivable et la fonction $x\mapsto x$ est dérivable et ne s'annule pas. Par quotient, $F_0$ est donc dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$F_0'(x)=\frac{\frac{1}{x}\times x-\ln x\times 1}{x^2}=\frac{1-\ln x}{x^2}.$$
Ainsi,
$$F_0'(x)=\frac{1-\ln x}{x^2}=f(x).$$
La fonction $F_0$ est donc une primitive de $f$ sur $]0\,;\,+\infty[$.`,
          skills: ["Primitive", "Dérivation", "Quotient", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$.`,
          answer: { type: "expression", expected: "ln(x)/x" },
          points: 1.5,
          solution: r`D'après la question 1, $F_0(x)=\dfrac{\ln x}{x}$ est une primitive de $f$ sur $]0\,;\,+\infty[$. Les primitives de $f$ sont donc les fonctions
$$x\longmapsto \frac{\ln x}{x}+k,\qquad k\in\mathbb{R}.$$
La condition $F(1)=0$ donne
$$F(1)=\frac{\ln 1}{1}+k=0+k=0,$$
donc $k=0$. Ainsi, pour tout $x\in]0\,;\,+\infty[$,
$$F(x)=\frac{\ln x}{x}.$$
La primitive cherchée coïncide donc avec $F_0$. Contrôle : $F(1)=\dfrac{0}{1}=0$ et $F'(x)=\dfrac{1-\ln x}{x^2}=f(x)$.`,
          skills: ["Primitive", "Condition initiale", "Famille de primitives", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 2, calculer la valeur exacte de $F(\mathrm{e})$.`,
          answer: { type: "numeric", value: Math.exp(-1) },
          points: 1.5,
          solution: r`D'après la question 2, $F(x)=\dfrac{\ln x}{x}$. En $x=\mathrm{e}$ :
$$F(\mathrm{e})=\frac{\ln\mathrm{e}}{\mathrm{e}}=\frac{1}{\mathrm{e}}=\mathrm{e}^{-1}.$$
La valeur exacte demandée est donc
$$F(\mathrm{e})=\frac{1}{\mathrm{e}}\approx 0{,}3679.$$
Contrôle : $F'(x)=\dfrac{1-\ln x}{x^2}$ est positif pour $x<\mathrm{e}$ et négatif pour $x>\mathrm{e}$ (car $\ln x<1$ équivaut à $x<\mathrm{e}$). La fonction $F$ est donc croissante sur $]0\,;\,\mathrm{e}]$ et décroissante sur $[\mathrm{e}\,;\,+\infty[$ : $F(\mathrm{e})$ est bien le maximum de $F$ sur $]0\,;\,+\infty[$.`,
          skills: ["Primitive", "Logarithme", "Calcul de valeur", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On admet que $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$.)`,
          options: [
            r`La fonction $F$ est strictement croissante sur $]0\,;\,\mathrm{e}]$.`,
            r`La fonction $F$ est strictement décroissante sur $]0\,;\,\mathrm{e}]$.`,
            r`$F(\mathrm{e})=\mathrm{e}$.`,
            r`$F(1)=0$.`,
            r`$\displaystyle\lim_{x\to+\infty}F(x)=0$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 2,
          solution: r`**Propositions 1 et 2.** Pour tout $x>0$, $F'(x)=\dfrac{1-\ln x}{x^2}$. Le dénominateur $x^2$ est strictement positif, donc $F'(x)$ a le signe de $1-\ln x$. Or
$$1-\ln x>0\iff \ln x<1\iff 0<x<\mathrm{e}.$$
Ainsi $F'(x)>0$ sur $]0\,;\,\mathrm{e}[$ et $F$ est strictement croissante sur $]0\,;\,\mathrm{e}]$. La proposition 1 est vraie, la proposition 2 est fausse. (De même, $F$ est strictement décroissante sur $[\mathrm{e}\,;\,+\infty[$.)\n\n**Proposition 3.** D'après la question 3, $F(\mathrm{e})=\dfrac{1}{\mathrm{e}}\neq \mathrm{e}$. La proposition est fausse.\n\n**Proposition 4.** $F(1)=\dfrac{\ln 1}{1}=\dfrac{0}{1}=0$. La proposition est vraie.\n\n**Proposition 5.** Par hypothèse, $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$, c'est-à-dire $\displaystyle\lim_{x\to+\infty}F(x)=0$. La proposition est vraie.\n\nLes propositions vraies sont les propositions 1, 4 et 5 (indices 0, 3 et 4).`,
          skills: ["Primitive", "Signe de la dérivée", "Variations", "Limite", "Logarithme"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que $F$ est deux fois dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $F''(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(2*ln(x)-3)/x^3" },
          points: 1.5,
          solution: r`On a vu que $F$ est dérivable sur $]0\,;\,+\infty[$ avec
$$F'(x)=\frac{1-\ln x}{x^2}.$$
La fonction $F'$ est dérivable sur $]0\,;\,+\infty[$ comme quotient de fonctions dérivables (le dénominateur $x^2$ ne s'annule pas). Pour tout $x>0$,
$$F''(x)=\frac{\left(-\frac{1}{x}\right)x^2-(1-\ln x)\times 2x}{x^4}.$$
En développant le numérateur :
$$\left(-\frac{1}{x}\right)x^2-(1-\ln x)\times 2x=-x-2x+2x\ln x=x(2\ln x-3).$$
Ainsi,
$$F''(x)=\frac{x(2\ln x-3)}{x^4}=\frac{2\ln x-3}{x^3}.$$
L'expression demandée est donc
$$F''(x)=\frac{2\ln x-3}{x^3}.$$
On peut noter que $F''(x)\geqslant 0$ équivaut à $2\ln x-3\geqslant 0$, soit $\ln x\geqslant\dfrac{3}{2}$, c'est-à-dire $x\geqslant \mathrm{e}^{3/2}$ : $F$ est convexe sur $\left[\mathrm{e}^{3/2}\,;\,+\infty\right[$ et concave sur $\left]0\,;\,\mathrm{e}^{3/2}\right]$, avec un point d'inflexion d'abscisse $\mathrm{e}^{3/2}$.`,
          skills: ["Dérivée seconde", "Convexité", "Logarithme", "Quotient"],
        },
      ],
    },
  ],
};

export default exam;
