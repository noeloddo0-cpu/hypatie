import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-continuite (Continuité et théorème des valeurs intermédiaires). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-continuite-p6-s0": [
    { title: r`Limite de $f(x)=x^2+3x$ en $2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+3x$. Que vaut $\lim_{x\to 2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Définition de la continuité en un point`, prompt: r`Vrai ou faux : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Condition nécessaire et suffisante de continuité en $a$`, prompt: r`Pour qu'une fonction $f$ soit continue en un réel $a$, il faut et il suffit que :`, type: "qcm", options: [r`$f$ soit définie en $a$.`, r`$\lim_{x\to a}f(x)$ existe.`, r`$f$ soit définie en $a$ et $\lim_{x\to a}f(x)=f(a)$.`, r`$\lim_{x\to a}f(x)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{x^2-9}{x-3}$ en $3$`, prompt: r`Pour $x\ne 3$, on pose $f(x)=\frac{x^2-9}{x-3}$. Que vaut $\lim_{x\to 3}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Continuité de $x\mapsto\frac{1}{x}$ en $0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$. Peut-on dire que $f$ est continue en $0$ ?`, type: "qcm", options: [r`Oui, car $\lim_{x\to 0}f(x)=0$.`, r`Non, car $f$ n'est pas définie en $0$.`, r`Oui, car $f$ est continue sur $]0\,;\,+\infty[$.`, r`Non, car $\lim_{x\to 0}f(x)=+\infty$ et $f(0)=0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite en $1$ d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\le 1$ et $f(x)=2x-1$ si $x>1$. Que vaut $\lim_{x\to 1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Continuité de la valeur absolue en $0$`, prompt: r`Vrai ou faux : la fonction $f(x)=|x|$ est continue en $0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Limite de $\frac{\sqrt{x+1}-1}{x}$ en $0$`, prompt: r`Pour $x\ne 0$, on pose $f(x)=\frac{\sqrt{x+1}-1}{x}$. Que vaut $\lim_{x\to 0}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Affirmations vraies sur la continuité en un point`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $f$ est définie en $a$.`, r`Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Toute fonction polynôme est continue en tout réel.`, r`Si $f$ n'est pas définie en $a$, on peut encore dire que $f$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Continuité de $f(x)=x^2$ si $x\le 0$, $f(x)=x$ si $x>0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\le 0$ et $f(x)=x$ si $x>0$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$f$ n'est pas continue en $0$ car $f(0)=0$.`, r`$f$ n'est pas continue en $0$ car les expressions diffèrent à gauche et à droite.`, r`$f$ est continue en $0$ car $f$ est définie en $0$.`, r`$f$ est continue en $0$ car $\lim_{x\to 0}f(x)=0=f(0)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Prolonger une fonction en $2$ pour la rendre continue`, prompt: r`Soit $f$ définie pour $x\ne 2$ par $f(x)=\frac{x^2-4}{x-2}$ et $f(2)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Principe de conservation du signe`, prompt: r`Vrai ou faux : si $f$ est continue en $a$ et $f(a)=3$, alors $f(x)>0$ pour tout réel $x$ assez proche de $a$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Paramètre $m$ pour assurer la continuité en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+1$ si $x<1$ et $f(x)=3x+m$ si $x\ge 1$. Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Propriétés vraies de la continuité en $a$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)$ existe.`, r`Si $f$ est continue en $a$, alors $f(a)$ est un nombre réel fini.`, r`Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Il suffit que $f$ soit définie en $a$ pour être continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur à donner à $f(1)$ pour la continuité`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-1}{x-1}$ si $x\ne 1$ et $f(1)=3$. Quelle valeur faudrait-il donner à $f(1)$ pour que $f$ soit continue en $1$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trouver $\delta$ pour $f(x)=2x+1$ avec $\varepsilon=0,1$`, prompt: r`Soit $f(x)=2x+1$. Pour $\varepsilon=0,1$, quel est le plus grand réel $\delta>0$ tel que $|x-3|<\delta$ entraîne $|f(x)-f(3)|<\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 4 },
    { title: r`Continuité de la partie entière`, prompt: r`Vrai ou faux : la fonction partie entière $x\mapsto\lfloor x\rfloor$ est continue en tout réel non entier.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Plus grand $\delta$ pour $f(x)=x^2$ avec $\varepsilon=0,2$`, prompt: r`Soit $f(x)=x^2$. Donner le plus grand réel $\delta>0$ tel que $|x-2|<\delta$ entraîne $|x^2-4|<0,2$, arrondi à $10^{-3}$.`, type: "numeric", answer: { type: "numeric", value: 0.049, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Valeur de $f(0)$ pour la continuité de $\frac{\sqrt{x+3}-\sqrt{3}}{x}$`, prompt: r`Soit $f$ définie pour $x\ne 0$ par $f(x)=\frac{\sqrt{x+3}-\sqrt{3}}{x}$. Quelle valeur faut-il donner à $f(0)$ pour que $f$ soit continue en $0$ ?`, type: "qcm", options: [r`$\frac{\sqrt{3}}{3}$`, r`$\frac{\sqrt{3}}{6}$`, r`$\frac{1}{6}$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur la continuité en un point`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$.`, r`Si $f$ est continue en $a$, alors $f$ est définie en $a$.`, r`Si $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Toute fonction est continue en tout point de son domaine de définition.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p6-s1": [
    { title: r`Continuité à droite de $x^2$ en $0$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=x^2$. Que vaut $\lim_{x\to 0^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Reconnaître la continuité à droite en $a$`, prompt: r`Vrai ou faux : si $f$ est définie sur $[a\,;\,a+r[$ avec $r>0$ et si $\lim_{x\to a^+}f(x)=f(a)$, alors $f$ est continue à droite en $a$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Définition de la continuité à gauche en $b$`, prompt: r`Soit $f$ définie sur $]b-r\,;\,b]$ avec $r>0$. La fonction $f$ est continue à gauche en $b$ si et seulement si :`, type: "qcm", options: [r`$\lim_{x\to b^+}f(x)=f(b)$`, r`$\lim_{x\to b^-}f(x)=f(b)$`, r`$\lim_{x\to b}f(x)=0$`, r`$f(b)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite à droite de $x^2+1$ en $0$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=x^2+1$. Que vaut $\lim_{x\to 0^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Fonction continue sur l'intervalle $[0\,;\,1]$`, prompt: r`Parmi les fonctions suivantes, laquelle est continue sur l'intervalle $[0\,;\,1]$ ?`, type: "qcm", options: [r`$x\mapsto\frac{1}{x}$`, r`$x\mapsto\lfloor x\rfloor$`, r`$x\mapsto\sqrt{x}$`, r`$x\mapsto\frac{1}{x-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Prolonger $\frac{x^2-4}{x-2}$ à droite en $2$`, prompt: r`Soit $f$ définie sur $[2\,;\,+\infty[$ par $f(x)=\frac{x^2-4}{x-2}$ pour $x>2$ et $f(2)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue à droite en $2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Continuité à droite de la partie entière en un entier`, prompt: r`Vrai ou faux : la fonction partie entière $x\mapsto\lfloor x\rfloor$ est continue à droite en tout entier $n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Limite à gauche de $3x-1$ en $2$`, prompt: r`Soit $f$ la fonction définie sur $]-\infty\,;\,2]$ par $f(x)=3x-1$. Que vaut $\lim_{x\to 2^-}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Continuité sur un intervalle : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue en tout point de $]a\,;\,b[$.`, r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$.`, r`Si $f$ est continue à droite et à gauche en $a$ avec la même valeur $f(a)$, alors $f$ est continue en $a$.`, r`Si $f$ est continue à droite en $a$, alors $f$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Continuité sur $[0\,;\,2]$ d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(x)=x^2$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le 2$. La fonction $f$ est-elle continue sur $[0\,;\,2]$ ?`, type: "qcm", options: [r`Oui, car $f$ est continue à droite en $0$ et à gauche en $2$.`, r`Oui, car $f(1)=2$.`, r`Non, car $f$ n'est pas définie en $1$.`, r`Non, car $\lim_{x\to 1^-}f(x)=1\ne 2=f(1)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Prolongement à droite de $\frac{\sqrt{x+1}-1}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x+1}-1}{x}$ pour $x>0$ et $f(0)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue à droite en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Caractérisation de la continuité sur $[a\,;\,b]$`, prompt: r`Vrai ou faux : une fonction $f$ définie sur $[a\,;\,b]$ est continue sur $[a\,;\,b]$ si et seulement si elle est continue à droite en $a$, à gauche en $b$ et continue en tout point de $]a\,;\,b[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Prolongement de $\frac{x\sqrt{x}-1}{\sqrt{x}-1}$ en $1$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{x\sqrt{x}-1}{\sqrt{x}-1}$ pour $x\ne 1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Continuité sur un intervalle : synthèse`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue sur tout intervalle fermé $[c\,;\,d]$ contenu dans $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$.`, r`Une fonction définie sur $[a\,;\,b]$ et continue en tout point de $]a\,;\,b[$ est continue sur $[a\,;\,b]$.`, r`La fonction $x\mapsto\frac{1}{x}$ est continue sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Justifier la continuité de $\sqrt{1-x^2}$ sur $[-1\,;\,1]$`, prompt: r`Soit $f$ définie sur $[-1\,;\,1]$ par $f(x)=\sqrt{1-x^2}$. Laquelle de ces affirmations justifie que $f$ est continue sur $[-1\,;\,1]$ ?`, type: "qcm", options: [r`$f$ est continue à droite en $-1$, continue à gauche en $1$ et continue sur $]-1\,;\,1[$.`, r`$f(-1)=f(1)=0$.`, r`$f$ est définie sur $[-1\,;\,1]$.`, r`$f$ est continue à droite en $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Prolongement à droite de $\frac{\sqrt{x+4}-2}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x+4}-2}{x}$ pour $x>0$ et $f(0)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue à droite en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Continuité à droite de $x\sin\left(\frac{1}{x}\right)$ en $0$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=x\sin\left(\frac{1}{x}\right)$ si $x>0$ et $f(0)=0$ est continue à droite en $0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Paramètres $a$ et $b$ pour une continuité sur $[0\,;\,2]$`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(x)=x^2$ si $0\le x<1$ et $f(x)=ax+b$ si $1\le x\le 2$, avec $f(2)=7$. On suppose $f$ continue sur $[0\,;\,2]$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Prolongement par continuité à droite de $\frac{\sqrt{x^2+1}-1}{x}$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x^2+1}-1}{x}$ pour $x>0$ et $f(0)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue à droite en $0$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`Aucune valeur de $a$ ne convient.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur la continuité à droite, à gauche et sur un intervalle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$.`, r`La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$.`, r`La fonction $x\mapsto\lfloor x\rfloor$ est continue à droite en chaque entier, mais pas à gauche en ces points.`, r`Si $f$ est continue à droite en $a$ et à gauche en $a$, alors $f$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p6-s2": [
    { title: r`Limite à gauche en $1$ d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+1$ si $x<1$ et $f(x)=2x+1$ si $x\ge 1$. Que vaut $\lim_{x\to 1^-}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Continuité et limites latérales`, prompt: r`Vrai ou faux : si $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ existent et sont toutes deux égales à $f(a)$, alors $f$ est continue en $a$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Condition nécessaire et suffisante avec les limites latérales`, prompt: r`Pour que $f$ soit continue en un réel $a$, il faut et il suffit que :`, type: "qcm", options: [r`les limites à gauche et à droite en $a$ existent.`, r`$\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$.`, r`$f(a)=0$.`, r`$\lim_{x\to a^-}f(x)=0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite à droite en $0$ d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x<0$ et $f(x)=2x+2$ si $x\ge 0$. Que vaut $\lim_{x\to 0^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Justifier la continuité de $|x|$ en $0$`, prompt: r`La fonction $f(x)=|x|$ est continue en $0$ car :`, type: "qcm", options: [r`$\lim_{x\to 0^+}|x|=0$ et $\lim_{x\to 0^-}|x|=0$, valeurs égales à $|0|=0$.`, r`$|x|\ge 0$ pour tout réel $x$.`, r`$f$ est définie en $0$.`, r`$\lim_{x\to 0}|x|=+\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Paramètre $m$ pour la continuité en $1$`, prompt: r`Soit $m$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+m$ si $x\le 1$ et $f(x)=2x$ si $x>1$. Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Continuité de $f(x)=x^2$ si $x\le 0$, $f(x)=x$ si $x>0$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\le 0$ et $f(x)=x$ si $x>0$ est continue en $0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Limite en $2$ d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=2x-1$ si $x<2$ et $f(x)=x+1$ si $x\ge 2$. Que vaut $\lim_{x\to 2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Limites latérales et continuité : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors $\lim_{x\to a^-}f(x)=f(a)$.`, r`Toute fonction polynôme est continue sur $\mathbb{R}$.`, r`Si les limites à gauche et à droite en $a$ existent, alors $f$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Continuité en $1$ de $f(x)=x+2$ si $x<1$, $f(x)=2x+1$ si $x\ge 1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x+2$ si $x<1$ et $f(x)=2x+1$ si $x\ge 1$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$f$ n'est pas continue en $1$ car les expressions changent en $1$.`, r`$f$ n'est pas continue en $1$ car $f(1)=3$.`, r`$f$ est continue en $1$ car $\lim_{x\to 1^-}f(x)=\lim_{x\to 1^+}f(x)=3=f(1)$.`, r`$f$ est continue en $1$ car $f$ est définie en $1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètres $a$ et $b$ pour une continuité en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x<1$ et $f(x)=ax+b$ si $x\ge 1$. On sait que $f$ est continue en $1$ et que $f(2)=5$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Continuité en $2$ après simplification`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-4}{x-2}$ si $x\ne 2$ et $f(2)=4$ est continue en $2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Prolongement de $\frac{\sin x}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{\sin x}{x}$ si $x\ne 0$ et $f(0)=m$. Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limites latérales : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ existent et valent $f(a)$.`, r`Si $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ existent et sont égales, alors $f$ est continue en $a$.`, r`La fonction $x\mapsto|x|$ est continue sur $\mathbb{R}$.`, r`La fonction $x\mapsto\frac{1}{x}$ est continue en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Continuité en $3$ de $\frac{x^2-9}{x-3}$ prolongée`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-9}{x-3}$ si $x\ne 3$ et $f(3)=6$. La fonction $f$ est-elle continue en $3$ ?`, type: "qcm", options: [r`Non, car $f$ n'est pas définie en $3$.`, r`Non, car $\lim_{x\to 3}f(x)=0$.`, r`Oui, car $f(3)=6$.`, r`Oui, car $\lim_{x\to 3}f(x)=6=f(3)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Prolongement de $\frac{\sqrt{x}-1}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x}-1}{x-1}$ si $x\ne 1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Discontinuité de $\lfloor x\rfloor+x$ en chaque entier`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\lfloor x\rfloor+x$ n'est continue en aucun entier.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Prolongement de $\frac{\sqrt{x^2+3}-2}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{\sqrt{x^2+3}-2}{x-1}$ si $x\ne 1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Nombre de points de discontinuité de $\frac{|x|}{x}$ prolongée`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{|x|}{x}$ si $x\ne 0$ et $f(0)=1$. Combien de points de discontinuité $f$ admet-elle sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur les limites latérales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors ses limites à gauche et à droite en $a$ existent et valent $f(a)$.`, r`La fonction $x\mapsto|x|$ est continue en $0$.`, r`La fonction $x\mapsto\lfloor x\rfloor$ est continue sur $\mathbb{R}$.`, r`Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)$, alors $f$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-continuite-p6-s3": [
    { title: r`Limite de $x^2+3x-1$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+3x-1$. Que vaut $\lim_{x\to 2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Continuité d'une somme en $a$`, prompt: r`Vrai ou faux : si $f$ et $g$ sont continues en $a$, alors $f+g$ est continue en $a$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Justifier la continuité d'un quotient en $a$`, prompt: r`Si $f$ et $g$ sont continues en $a$ et $g(a)\ne 0$, alors $\frac{f}{g}$ est continue en $a$ car :`, type: "qcm", options: [r`$f$ et $g$ sont définies en $a$.`, r`le quotient de deux nombres est toujours défini.`, r`c'est un quotient de fonctions continues en $a$ dont le dénominateur ne s'annule pas en $a$.`, r`toute fonction est continue en $a$ par quotient.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{x+1}{x-3}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\frac{x+1}{x-3}$. Que vaut $\lim_{x\to 2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Fonction continue sur $[0\,;\,+\infty[$`, prompt: r`Parmi les fonctions suivantes, laquelle est continue sur $[0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$x\mapsto\sqrt{x}$`, r`$x\mapsto\frac{1}{x}$`, r`$x\mapsto\sqrt{x-1}$`, r`$x\mapsto\frac{1}{x-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $\frac{2x+1}{x^2+1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{2x+1}{x^2+1}$. Que vaut $f(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Continuité d'une composée sur un intervalle`, prompt: r`Vrai ou faux : si $f$ est continue sur $I$ et $g$ est continue sur un intervalle contenant $f(I)$, alors $g\circ f$ est continue sur $I$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Limite de $\sqrt{x}+x^2$ en $4$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}+x^2$. Que vaut $\lim_{x\to 4}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Opérations sur les fonctions continues`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La somme de deux fonctions continues sur un intervalle est continue sur cet intervalle.`, r`Le produit de deux fonctions continues en $a$ est continu en $a$.`, r`Le quotient de deux fonctions continues en $a$ est continu en $a$.`, r`Toute fonction polynôme est continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Continuité de $\frac{x+2}{x-1}$`, prompt: r`La fonction $f$ définie par $f(x)=\frac{x+2}{x-1}$ est continue :`, type: "qcm", options: [r`sur $\mathbb{R}$.`, r`sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$.`, r`seulement en $0$.`, r`sur aucun intervalle.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac{x^2-1}{\sqrt{x}-1}$ en $1$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[\setminus\{1\}$ par $f(x)=\frac{x^2-1}{\sqrt{x}-1}$. Que vaut $\lim_{x\to 1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Continuité de $\sqrt{x^2+1}$ sur $\mathbb{R}$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+1}$ est continue sur $\mathbb{R}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Limite de $\frac{\sqrt{x^2+16}-4}{x^2}$ en $0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac{\sqrt{x^2+16}-4}{x^2}$. Que vaut $\lim_{x\to 0}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Composition et quotient : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$ et $g$ continue en $f(a)$, alors $g\circ f$ est continue en $a$.`, r`La fonction $x\mapsto\sqrt{x^2+1}$ est continue sur $\mathbb{R}$.`, r`Si $f$ et $g$ sont continues en $a$, alors $f/g$ est continue en $a$.`, r`La fonction $x\mapsto\frac{1}{x-2}$ est continue sur $]2\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Ensemble de continuité de $\sqrt{x-1}$`, prompt: r`Sur quel ensemble la fonction $f(x)=\sqrt{x-1}$ est-elle définie et continue ?`, type: "qcm", options: [r`$[0\,;\,+\infty[$`, r`$\mathbb{R}$`, r`$]1\,;\,+\infty[$`, r`$[1\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Prolongement de $\frac{\sqrt{x+3}-2}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x+3}-2}{x-1}$ si $x\ne 1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Continuité de $\sqrt{x^2+x+1}$ sur $\mathbb{R}$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+x+1}$ est continue sur $\mathbb{R}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Limite de $\frac{x\sqrt{x}-8}{x-4}$ en $4$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[\setminus\{4\}$ par $f(x)=\frac{x\sqrt{x}-8}{x-4}$. Que vaut $\lim_{x\to 4}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Intervalle de continuité de $\frac{x^2+1}{x^2-3x+2}$`, prompt: r`Sur lequel des ensembles suivants la fonction $f$ définie par $f(x)=\frac{x^2+1}{x^2-3x+2}$ est-elle continue ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[0\,;\,1]$`, r`$]1\,;\,2[$`, r`$[1\,;\,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur les opérations et la composition`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La composée de deux fonctions continues sur des intervalles adaptés est continue.`, r`Si $f$ est continue en $a$ et $f(a)\ne 0$, alors $1/f$ est continue en $a$.`, r`La fonction $x\mapsto\sqrt{x^2+x+1}$ est continue sur $\mathbb{R}$.`, r`Toute fonction rationnelle est continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p6-s4": [
    { title: r`Prolongement par continuité de $\frac{x^2-1}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2-1}{x-1}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Condition d'existence d'un prolongement par continuité`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=\ell$ existe et est finie, alors la fonction $f$ admet un prolongement par continuité en $a$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Prolongement de $\frac{x^2-1}{x-1}$ : expression`, prompt: r`Le prolongement par continuité en $1$ de la fonction $f(x)=\frac{x^2-1}{x-1}$ définie sur $\mathbb{R}\setminus\{1\}$ est la fonction :`, type: "qcm", options: [r`$x\mapsto x-1$`, r`$x\mapsto x+1$`, r`$x\mapsto x^2+1$`, r`$x\mapsto 2x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Prolongement par continuité de $\frac{x^2-3x+2}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2-3x+2}{x-1}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Prolongement par continuité de $\frac{1}{x}$ en $0$`, prompt: r`La fonction $f(x)=\frac{1}{x}$, définie sur $\mathbb{R}^*$, admet-elle un prolongement par continuité en $0$ ?`, type: "qcm", options: [r`Oui, avec $\tilde f(0)=0$.`, r`Oui, avec $\tilde f(0)=1$.`, r`Non, car $\lim_{x\to 0^+}f(x)=+\infty$.`, r`Oui, car $f$ est définie sur $\mathbb{R}^*$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Prolongement par continuité de $\frac{\sqrt{2x+1}-1}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $[-\frac{1}{2}\,;\,+\infty[\setminus\{0\}$ par $f(x)=\frac{\sqrt{2x+1}-1}{x}$. Que vaut le prolongement par continuité $\tilde f(0)$ de $f$ en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Prolongement par continuité de $\sin\left(\frac{1}{x}\right)$ en $0$`, prompt: r`Vrai ou faux : la fonction $f(x)=\sin\left(\frac{1}{x}\right)$, définie sur $\mathbb{R}^*$, admet un prolongement par continuité en $0$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Prolongement par continuité de $\frac{x^3-1}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^3-1}{x-1}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Prolongement par continuité : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ admet un prolongement par continuité en $a$, alors $\lim_{x\to a}f(x)$ existe et est finie.`, r`Le prolongement par continuité de $f$ en $a$, s'il existe, est unique.`, r`Si $f$ n'est pas définie en $a$, elle ne peut pas avoir de prolongement par continuité en $a$.`, r`Le prolongement $\tilde f$ coïncide avec $f$ sur son domaine de définition.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Prolongement par continuité de $\frac{\sqrt{x+2}-\sqrt{2}}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $[-2\,;\,+\infty[\setminus\{0\}$ par $f(x)=\frac{\sqrt{x+2}-\sqrt{2}}{x}$. Que vaut le prolongement par continuité $\tilde f(0)$ de $f$ en $0$ ?`, type: "qcm", options: [r`$\frac{\sqrt{2}}{4}$`, r`$\frac{\sqrt{2}}{2}$`, r`$\frac{1}{2}$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Prolongement par continuité de $\frac{2x^2+x-3}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{2x^2+x-3}{x-1}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Prolongement de $\frac{x^3-1}{x-1}$ sur $\mathbb{R}$`, prompt: r`Vrai ou faux : la fonction $f(x)=\frac{x^3-1}{x-1}$ définie sur $\mathbb{R}\setminus\{1\}$ admet un prolongement par continuité sur $\mathbb{R}$, à savoir $\tilde f(x)=x^2+x+1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Prolongement par continuité de $\frac{\sqrt{x+16}-4}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $[-16\,;\,+\infty[\setminus\{0\}$ par $f(x)=\frac{\sqrt{x+16}-4}{x}$. Que vaut le prolongement par continuité $\tilde f(0)$ de $f$ en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Prolongement par continuité : cas d'école`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=\ell$ finie, alors le prolongement par continuité de $f$ en $a$ vaut $\ell$ en $a$.`, r`La fonction $x\mapsto\frac{|x|}{x}$ définie sur $\mathbb{R}^*$ admet un prolongement par continuité en $0$.`, r`La fonction $x\mapsto\frac{x^2-4}{x-2}$ définie sur $\mathbb{R}\setminus\{2\}$ admet un prolongement par continuité en $2$, et $\tilde f(2)=4$.`, r`Toute fonction définie sur $\mathbb{R}\setminus\{a\}$ admet un prolongement par continuité en $a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Prolongement par continuité de $\frac{x^2+x-2}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2+x-2}{x-1}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Prolongement par continuité de $\frac{\sqrt{3x+1}-4}{x-5}$ en $5$`, prompt: r`Soit $f$ définie sur $[-\frac{1}{3}\,;\,+\infty[\setminus\{5\}$ par $f(x)=\frac{\sqrt{3x+1}-4}{x-5}$. Que vaut le prolongement par continuité $\tilde f(5)$ de $f$ en $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Prolongement par continuité de $x\sin\left(\frac{1}{x}\right)$ en $0$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=x\sin\left(\frac{1}{x}\right)$ admet un prolongement par continuité en $0$, donné par $\tilde f(0)=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Prolongement par continuité de $\frac{x-1}{1-\sqrt{x}}$ en $1$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[\setminus\{1\}$ par $f(x)=\frac{x-1}{1-\sqrt{x}}$. Que vaut le prolongement par continuité $\tilde f(1)$ de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Nombre de prolongements par continuité de $\frac{\sin x}{x}$ en $0$`, prompt: r`Combien de prolongements par continuité en $0$ la fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac{\sin x}{x}$ admet-elle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur le prolongement par continuité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ n'admet pas de prolongement par continuité en $a$.`, r`Le prolongement par continuité en $1$ de $x\mapsto\frac{x^2-1}{x-1}$ est $x\mapsto x+1$.`, r`La fonction $x\mapsto\sin\left(\frac{1}{x}\right)$ admet un prolongement par continuité en $0$.`, r`Le prolongement par continuité en $2$ de $x\mapsto\frac{x^2-4}{x-2}$ vérifie $\tilde f(2)=4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p7-s0": [
    { title: r`Solution de $x^2=4$ sur $[0\,;\,3]$`, prompt: r`Soit $f(x)=x^2$ définie sur $[0\,;\,3]$. Le théorème des valeurs intermédiaires garantit une solution de $f(x)=4$ dans $[0\,;\,3]$. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Énoncé du théorème des valeurs intermédiaires`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Hypothèses du TVI`, prompt: r`Le théorème des valeurs intermédiaires s'applique à une fonction $f$ sur un segment $[a\,;\,b]$ lorsque :`, type: "qcm", options: [r`$f$ est définie sur $[a\,;\,b]$.`, r`$f$ est continue sur $[a\,;\,b]$.`, r`$f$ est croissante sur $[a\,;\,b]$.`, r`$f(a)\,f(b)<0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution de $2x-3=3$ sur $[1\,;\,5]$`, prompt: r`Soit $f(x)=2x-3$ définie sur $[1\,;\,5]$. Que vaut la solution de $f(x)=3$ dans $[1\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Conséquence du TVI pour $f(0)=-1$ et $f(2)=5$`, prompt: r`Soit $f$ continue sur $[0\,;\,2]$ avec $f(0)=-1$ et $f(2)=5$. Laquelle des affirmations suivantes est garantie par le TVI ?`, type: "qcm", options: [r`L'équation $f(x)=0$ admet au moins une solution dans $[0\,;\,2]$.`, r`$f$ est croissante sur $[0\,;\,2]$.`, r`$f(1)=2$.`, r`L'équation $f(x)=6$ admet une solution dans $[0\,;\,2]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Solution de $x^2+1=10$ sur $[0\,;\,4]$`, prompt: r`Soit $f(x)=x^2+1$ définie sur $[0\,;\,4]$. Que vaut la solution de $f(x)=10$ dans $[0\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Position de la solution quand $k$ est strictement entre $f(a)$ et $f(b)$`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$ et si $k$ est strictement compris entre $f(a)$ et $f(b)$, alors il existe $c\in\,]a\,;\,b[$ tel que $f(c)=k$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Nombre de solutions de $x^2=5$ sur $[-3\,;\,3]$`, prompt: r`Soit $f(x)=x^2$ définie sur $[-3\,;\,3]$. Combien l'équation $f(x)=5$ admet-elle de solutions dans $[-3\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`TVI : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors $f([a\,;\,b])$ est un intervalle.`, r`Si $f$ est continue sur $[a\,;\,b]$, alors $f([a\,;\,b])$ contient tout réel entre $f(a)$ et $f(b)$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $k$ entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$.`, r`Le TVI exige que $f(a)$ et $f(b)$ soient de signes contraires.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Conséquence du TVI pour $f(1)=2$ et $f(4)=10$`, prompt: r`Soit $f$ continue sur $[1\,;\,4]$ telle que $f(1)=2$ et $f(4)=10$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f(2)=4$.`, r`$f$ est croissante sur $[1\,;\,4]$.`, r`L'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$.`, r`L'équation $f(x)=12$ admet une solution dans $[1\,;\,4]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre minimal de solutions de $f(x)=0$`, prompt: r`Soit $f$ continue sur $[0\,;\,5]$ avec $f(0)=-3$, $f(2)=4$ et $f(5)=1$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[0\,;\,5]$ au minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Hypothèses du TVI pour la partie entière`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $[0\,;\,2]$ par $f(x)=\lfloor x\rfloor$ vérifie les hypothèses du théorème des valeurs intermédiaires sur $[0\,;\,2]$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Résoudre $x^3-3x^2+3x=1$ sur $[0\,;\,2]$`, prompt: r`Soit $f(x)=x^3-3x^2+3x$ définie sur $[0\,;\,2]$. Que vaut la solution de $f(x)=1$ dans $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`TVI : existence, image et unicité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors l'image de $[a\,;\,b]$ par $f$ est un intervalle.`, r`Le TVI permet de calculer la solution exacte d'une équation.`, r`Le TVI est un théorème d'existence.`, r`Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Valeur de $k$ non garantie par le TVI`, prompt: r`Soit $f$ continue sur $[0\,;\,4]$ avec $f(0)=1$ et $f(4)=3$. Pour laquelle des valeurs de $k$ le TVI ne garantit-il pas l'existence d'une solution de $f(x)=k$ dans $[0\,;\,4]$ ?`, type: "qcm", options: [r`$1,5$`, r`$2$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de solutions avec stricte monotonie`, prompt: r`Soit $f$ continue et strictement croissante sur $[a\,;\,b]$, avec $f(a)=-2$ et $f(b)=4$. Combien l'équation $f(x)=1$ admet-elle de solutions dans $[a\,;\,b]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Image d'un intervalle par une fonction continue`, prompt: r`Vrai ou faux : toute fonction continue sur un intervalle $I$ a pour image un intervalle.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Nombre minimal de solutions de $f(x)=0$ sur $[0\,;\,3]$`, prompt: r`Soit $f$ continue sur $[0\,;\,3]$ avec $f(0)=-1$, $f(1)=2$, $f(2)=-1$ et $f(3)=3$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[0\,;\,3]$ au minimum ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Pourquoi le TVI ne s'applique pas à une fonction en escalier`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=0$ si $x<\frac{1}{2}$ et $f(x)=1$ si $x\ge\frac{1}{2}$. On a $f(0)=0<\frac{1}{2}<1=f(1)$, mais l'équation $f(x)=\frac{1}{2}$ n'a pas de solution. Pourquoi ?`, type: "qcm", options: [r`$f$ n'est pas définie en $\frac{1}{2}$.`, r`$f$ n'est pas continue en $\frac{1}{2}$.`, r`$f$ n'est pas croissante.`, r`$f(0)\,f(1)>0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur le théorème des valeurs intermédiaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le TVI exige la continuité sur tout $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$, l'équation $f(x)=k$ peut avoir plusieurs solutions même si $k$ est entre $f(a)$ et $f(b)$.`, r`L'image de $[a\,;\,b]$ par une fonction continue $f$ est un intervalle.`, r`Si $f(a)\,f(b)<0$ et $f$ continue sur $[a\,;\,b]$, l'équation $f(x)=0$ admet exactement une solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p7-s1": [
    { title: r`Solution de $x^2-4=0$ sur $[0\,;\,3]$`, prompt: r`Soit $f(x)=x^2-4$ définie sur $[0\,;\,3]$. Le théorème de la valeur nulle garantit une solution de $f(x)=0$ dans $[0\,;\,3]$. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Énoncé du théorème de la valeur nulle`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$ et si $f(a)\,f(b)\le 0$, alors l'équation $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Hypothèses du théorème de la valeur nulle`, prompt: r`Le théorème de la valeur nulle s'applique à une fonction $f$ sur $[a\,;\,b]$ lorsque :`, type: "qcm", options: [r`$f$ est croissante sur $[a\,;\,b]$.`, r`$f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)\le 0$.`, r`$f(a)=f(b)$.`, r`$f$ est définie sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution de $x^3-1=0$ sur $[0\,;\,2]$`, prompt: r`Soit $f(x)=x^3-1$ définie sur $[0\,;\,2]$. Que vaut la solution de $f(x)=0$ dans $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Conséquence du corollaire pour $f(1)=-2$ et $f(3)=5$`, prompt: r`Soit $f$ continue sur $[1\,;\,3]$ avec $f(1)=-2$ et $f(3)=5$. Que garantit le théorème de la valeur nulle ?`, type: "qcm", options: [r`une solution de $f(x)=0$ dans $]1\,;\,3[$.`, r`$f(2)=0$.`, r`$f$ est croissante sur $[1\,;\,3]$.`, r`$f(x)=0$ admet exactement une solution dans $[1\,;\,3]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre minimal de solutions de $f(x)=0$ sur $[0\,;\,1]$`, prompt: r`Soit $f$ continue sur $[0\,;\,1]$ avec $f(0)=-1$ et $f(1)=1$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[0\,;\,1]$ au minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Position de la solution quand $f(a)\,f(b)<0$`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Solution de $x^2+x-2=0$ sur $[0\,;\,2]$`, prompt: r`Soit $f(x)=x^2+x-2$ définie sur $[0\,;\,2]$. Que vaut la solution de $f(x)=0$ dans $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Théorème de la valeur nulle : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)\le 0$, alors $f(x)=0$ a au moins une solution dans $[a\,;\,b]$.`, r`Si $f(a)=0$, alors l'équation $f(x)=0$ a une solution dans $[a\,;\,b]$.`, r`Si $f$ continue et $f(a)\,f(b)<0$, la solution est dans $]a\,;\,b[$.`, r`Si $f(a)\,f(b)>0$, alors $f(x)=0$ n'a aucune solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cas $f(0)\,f(2)>0$ avec une solution en $1$`, prompt: r`Soit $f(x)=(x-1)^2$ définie sur $[0\,;\,2]$. Que peut-on dire ?`, type: "qcm", options: [r`Le corollaire s'applique car $f(0)\,f(2)\le 0$.`, r`$f(x)=0$ n'a pas de solution car $f(0)\,f(2)>0$.`, r`$f(x)=0$ admet une solution en $1$ bien que $f(0)\,f(2)>0$.`, r`$f$ n'est pas continue en $1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3-3x=0$ sur $[1\,;\,2]$`, prompt: r`Soit $f(x)=x^3-3x$ définie sur $[1\,;\,2]$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[1\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Valeur nulle avec stricte monotonie`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$, $f(a)\,f(b)<0$ et $f$ est strictement monotone sur $[a\,;\,b]$, alors l'équation $f(x)=0$ admet une unique solution dans $]a\,;\,b[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Solution de $x^3+2x-3=0$ sur $[0\,;\,2]$`, prompt: r`Soit $f(x)=x^3+2x-3$ définie sur $[0\,;\,2]$. Que vaut la solution de $f(x)=0$ dans $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Valeur nulle : affirmations vraies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ continue sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, alors $f$ s'annule au moins une fois sur $]a\,;\,b[$.`, r`Si $f$ continue sur $[a\,;\,b]$ avec $f(a)\,f(b)>0$, alors $f$ ne s'annule pas sur $[a\,;\,b]$.`, r`Le théorème de la valeur nulle est le TVI appliqué à $k=0$.`, r`Si $f(a)=0$, le corollaire donne une solution dans $]a\,;\,b[$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions quand $f(0)\,f(4)<0$`, prompt: r`Soit $f$ continue sur $[0\,;\,4]$ telle que $f(0)\,f(4)<0$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[0\,;\,4]$ ?`, type: "qcm", options: [r`exactement $1$`, r`au moins $1$`, r`aucune`, r`exactement $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre minimal de solutions de $x^3-3x+1=0$ sur $[-2\,;\,2]$`, prompt: r`Soit $f(x)=x^3-3x+1$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[-2\,;\,2]$ au minimum, d'après le théorème de la valeur nulle appliqué à des intervalles bien choisis ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Annulation aux deux bornes`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$, $f(a)=0$ et $f(b)=0$, alors le théorème de la valeur nulle garantit une solution de $f(x)=0$ dans $]a\,;\,b[$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Produit $g(0)\,g(2)$ pour un point fixe`, prompt: r`Soit $f$ continue sur $[0\,;\,2]$ telle que $f(0)=2$ et $f(2)=0$. On pose $g(x)=f(x)-x$. Que vaut $g(0)\,g(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Condition non suffisante pour une solution`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$. Laquelle des conditions suivantes ne suffit pas à garantir une solution de $f(x)=0$ dans $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f(a)\,f(b)<0$`, r`$f(a)=0$`, r`$f(b)=0$`, r`$f(a)\,f(b)>0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur le théorème de la valeur nulle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le théorème de la valeur nulle est le TVI appliqué à $k=0$.`, r`Si $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, alors $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Si $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)>0$, alors $f$ ne s'annule pas sur $[a\,;\,b]$.`, r`Si $f(a)\,f(b)\le 0$ et $f$ continue sur $[a\,;\,b]$, alors $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p7-s2": [
    { title: r`Nombre de solutions de $f(x)=2$ sur $[0\,;\,3]$`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,3]$, telle que $f(0)=-1$ et $f(3)=5$. Combien l'équation $f(x)=2$ admet-elle de solutions dans $[0\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unicité avec stricte monotonie`, prompt: r`Vrai ou faux : si $f$ est continue et strictement croissante sur $[a\,;\,b]$ avec $f(a)\le 0\le f(b)$, alors l'équation $f(x)=0$ admet exactement une solution dans $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Hypothèse donnant l'unicité`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$. Laquelle de ces conditions supplémentaires garantit l'unicité de la solution de $f(x)=0$ dans $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f$ est strictement monotone sur $[a\,;\,b]$.`, r`$f$ est continue sur $[a\,;\,b]$.`, r`$f(a)<0$ et $f(b)>0$.`, r`$f$ est bornée sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solution unique de $2x+1=5$ sur $[0\,;\,4]$`, prompt: r`Soit $f(x)=2x+1$ définie sur $[0\,;\,4]$. L'équation $f(x)=5$ admet une unique solution. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Pourquoi $x^2=1$ a deux solutions sur $[-1\,;\,2]$`, prompt: r`L'équation $x^2=1$ admet deux solutions dans $[-1\,;\,2]$, alors que $x\mapsto x^2$ est continue. Pourquoi le TVI muni de la stricte monotonie ne permet-il pas de conclure à l'unicité ?`, type: "qcm", options: [r`Parce que $f$ n'est pas continue sur $[-1\,;\,2]$.`, r`Parce que $f$ n'est pas strictement monotone sur $[-1\,;\,2]$.`, r`Parce que $f$ est strictement décroissante sur $[-1\,;\,2]$.`, r`Parce que $f(x)=1$ n'admet aucune solution dans $[-1\,;\,2]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de solutions de $f(x)=2$ sur $[1\,;\,5]$`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[1\,;\,5]$, avec $f(1)=7$ et $f(5)=-1$. Combien l'équation $f(x)=2$ admet-elle de solutions dans $[1\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Stricte monotonie et existence`, prompt: r`Vrai ou faux : si $f$ est strictement monotone sur $[a\,;\,b]$ et si $f(a)\,f(b)<0$, alors l'équation $f(x)=0$ admet exactement une solution dans $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Unicité pour $x^3+x-1=0$ sur $[0\,;\,1]$`, prompt: r`Soit $f(x)=x^3+x-1$ sur $[0\,;\,1]$. On a $f(0)=-1$ et $f(1)=1$. Pourquoi l'équation $f(x)=0$ admet-elle une unique solution dans $[0\,;\,1]$ ?`, type: "qcm", options: [r`car $f$ est continue sur $[0\,;\,1]$ seulement.`, r`car $f(0)\,f(1)<0$ seulement.`, r`car $f$ est continue et strictement croissante sur $[0\,;\,1]$, avec $f(0)<0<f(1)$.`, r`car $f$ est dérivable en tout point de $[0\,;\,1]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solution unique de $x^3=8$ sur $\mathbb{R}$`, prompt: r`Soit $f(x)=x^3$ définie sur $\mathbb{R}$. L'équation $f(x)=8$ admet une unique solution réelle. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Unicité de la solution : affirmations`, prompt: r`Parmi les affirmations suivantes portant sur l'équation $f(x)=0$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, alors $f(x)=0$ admet une unique solution dans $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, alors $f(x)=0$ admet une unique solution dans $[a\,;\,b]$.`, r`Si $f$ est strictement croissante sur $[a\,;\,b]$ et si $c<c'$ sont deux solutions de $f(x)=k$, alors $f(c)<f(c')$, ce qui contredit $f(c)=f(c')$.`, r`La stricte monotonie de $f$ sur $[a\,;\,b]$ suffit à garantir l'existence d'une solution de $f(x)=0$ dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3-3x=0$ sur $[1\,;\,2]$`, prompt: r`Soit $f(x)=x^3-3x$ définie sur $[1\,;\,2]$. Combien l'équation $f(x)=0$ admet-elle de solutions dans $[1\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`TVI et calcul de la solution`, prompt: r`Vrai ou faux : le théorème des valeurs intermédiaires permet de calculer la valeur exacte de l'unique solution de l'équation $f(x)=0$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Équation $f(x)=1$ pour $f$ strictement décroissante`, prompt: r`Soit $f$ continue et strictement décroissante sur $[0\,;\,4]$, avec $f(0)=5$ et $f(4)=-3$. Combien l'équation $f(x)=1$ admet-elle de solutions dans $[0\,;\,4]$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`une infinité`, r`exactement $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Unique solution de $x^3+x=10$ sur $\mathbb{R}$`, prompt: r`Soit $f(x)=x^3+x$ définie sur $\mathbb{R}$. L'équation $f(x)=10$ admet une unique solution réelle. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Stricte monotonie et unicité : synthèse`, prompt: r`Parmi les affirmations suivantes sur l'équation $f(x)=k$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $[a\,;\,b]$, l'équation $f(x)=k$ admet au plus une solution dans $[a\,;\,b]$.`, r`Si $f$ est strictement monotone sur $[a\,;\,b]$, alors $f$ est continue sur $[a\,;\,b]$.`, r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et si $k$ est strictement compris entre $f(a)$ et $f(b)$, alors $f(x)=k$ admet une unique solution dans $]a\,;\,b[$.`, r`Si $f(x)=k$ admet deux solutions distinctes dans $[a\,;\,b]$, alors $f$ n'est pas strictement monotone sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Encadrement de la racine de $x^3+x-1=0$`, prompt: r`Soit $f(x)=x^3+x-1$, dont on note $\alpha$ l'unique racine dans $[0\,;\,1]$. Sachant que $f(0,6)<0$ et $f(0,7)>0$, que vaut $\lfloor 10\alpha\rfloor$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Existence et unicité sous les hypothèses du TVI`, prompt: r`Vrai ou faux : si $f$ est continue et strictement croissante sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Nombre de solutions de $x^3-3x=1$ sur $[-2\,;\,2]$`, prompt: r`Combien l'équation $x^3-3x=1$ admet-elle de solutions dans $[-2\,;\,2]$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`une infinité`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse : unicité et stricte monotonie`, prompt: r`Parmi les affirmations suivantes sur l'équation $f(x)=k$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$.`, r`Une fonction strictement monotone sur $[a\,;\,b]$ est nécessairement continue sur $[a\,;\,b]$.`, r`Si $f$ est continue et strictement croissante sur $[a\,;\,b]$ et si $f(x)=k$ admet deux solutions dans $[a\,;\,b]$, alors ces deux solutions sont égales.`, r`Le TVI permet de localiser la solution d'une équation mais ne donne pas sa valeur exacte.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Unique solution de $2x^3+3x^2+6x=11$`, prompt: r`Soit $f(x)=2x^3+3x^2+6x$ définie sur $\mathbb{R}$. L'équation $f(x)=11$ admet une unique solution réelle. Que vaut cette solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-continuite-p7-s3": [
    { title: r`Premier milieu de la dichotomie sur $[0\,;\,2]$`, prompt: r`Soit $f$ continue sur $[0\,;\,2]$ avec $f(0)<0$ et $f(2)>0$. On applique la méthode de dichotomie. Que vaut le premier milieu $m_0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Conservation d'un intervalle contenant une solution`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, la méthode de dichotomie construit à chaque étape un intervalle $[a_n\,;\,b_n]$ contenant au moins une solution de $f(x)=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Longueur de l'intervalle après $n$ étapes`, prompt: r`Soit $[a_0\,;\,b_0]=[a\,;\,b]$ l'intervalle de départ de la méthode de dichotomie. Que vaut la longueur $b_n-a_n$ de l'intervalle obtenu après $n$ étapes ?`, type: "qcm", options: [r`$\frac{b-a}{2^n}$`, r`$\frac{b-a}{2n}$`, r`$\frac{b-a}{n}$`, r`$\frac{b-a}{2^{n+1}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Longueur après deux étapes sur $[1\,;\,5]$`, prompt: r`On applique la méthode de dichotomie à une fonction continue sur $[1\,;\,5]$ vérifiant $f(1)\,f(5)<0$. Quelle est la longueur de l'intervalle obtenu après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Choix du demi-intervalle après $m_0=2$`, prompt: r`On applique la dichotomie sur $[1\,;\,3]$ à une fonction continue $f$ telle que $f(1)<0$, $f(2)>0$ et $f(3)>0$. Quel intervalle conserve-t-on après la première étape ?`, type: "qcm", options: [r`$[2\,;\,3]$`, r`$[1\,;\,2]$`, r`$[1\,;\,3]$`, r`$[1\,;\,1,5]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Longueur après deux étapes sur $[0\,;\,3]$`, prompt: r`On applique la méthode de dichotomie sur l'intervalle $[0\,;\,3]$. Quelle est la longueur de l'intervalle obtenu après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`La dichotomie donne-t-elle la valeur exacte ?`, prompt: r`Vrai ou faux : la méthode de dichotomie permet d'obtenir la valeur exacte de la solution de l'équation $f(x)=0$ sur $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Longueur après trois étapes sur $[1\,;\,9]$`, prompt: r`On applique la méthode de dichotomie à une fonction continue sur $[1\,;\,9]$ vérifiant $f(1)\,f(9)<0$. Quelle est la longueur de l'intervalle obtenu après trois étapes ?`, type: "qcm", options: [r`$0,5$`, r`$2$`, r`$1$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deuxième milieu pour $x^2-2=0$ sur $[1\,;\,2]$`, prompt: r`Soit $f(x)=x^2-2$ sur $[1\,;\,2]$. On a $f(1)=-1<0$ et $f(2)=2>0$. Que vaut le deuxième milieu $m_1$ calculé par la méthode de dichotomie ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 3 },
    { title: r`Propriétés de la méthode de dichotomie`, prompt: r`Parmi les affirmations suivantes sur la méthode de dichotomie appliquée à l'équation $f(x)=0$ sur $[a\,;\,b]$, lesquelles sont vraies ?`, type: "multi", options: [r`Chaque intervalle $[a_n\,;\,b_n]$ contient au moins une solution de $f(x)=0$.`, r`La longueur $b_n-a_n$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`Le milieu $m_n$ tend vers une solution $\alpha$ de $f(x)=0$.`, r`La méthode exige que $f$ soit strictement monotone sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre d'étapes pour $x^3+x-5=0$ à $10^{-2}$`, prompt: r`Soit $f(x)=x^3+x-5$, continue sur $[1\,;\,2]$, avec $f(1)=-3<0$ et $f(2)=5>0$. Combien d'étapes $n$ faut-il au minimum pour que la longueur $b_n-a_n$ de l'intervalle de dichotomie soit inférieure ou égale à $10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Limite des intervalles et racine`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$, si $f(a_n)\,f(b_n)\le 0$ pour tout $n$ et si $a_n$ et $b_n$ convergent vers un même réel $\alpha$, alors $f(\alpha)=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Erreur du milieu $m_n$`, prompt: r`Soit $\alpha$ la solution de $f(x)=0$ dans $[a\,;\,b]$ et $m_n$ le milieu de l'intervalle $[a_n\,;\,b_n]$ obtenu après $n$ étapes de dichotomie. Quelle majoration de $|\alpha-m_n|$ est valable ?`, type: "qcm", options: [r`$\frac{b-a}{2^n}$`, r`$\frac{b-a}{2^{n+1}}$`, r`$\frac{b-a}{n}$`, r`$\frac{b-a}{2^{n+2}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Milieux successifs pour $x^3-x-1=0$ sur $[1\,;\,2]$`, prompt: r`Soit $f(x)=x^3-x-1$ sur $[1\,;\,2]$, avec $f(1)=-1<0$ et $f(2)=5>0$. En appliquant la méthode de dichotomie, que vaut le milieu $m_2$ testé à la troisième étape ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 4 },
    { title: r`Convergence de la dichotomie : synthèse`, prompt: r`Parmi les affirmations suivantes sur les suites $(a_n)$, $(b_n)$ et $(m_n)$ de la méthode de dichotomie, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a_n\le\alpha\le b_n$ pour tout $n$ et si $b_n-a_n\to 0$, alors $a_n\to\alpha$ et $b_n\to\alpha$.`, r`La longueur vérifie $b_n-a_n=\frac{b-a}{2^n}$.`, r`La solution $\alpha$ est égale au milieu $m_n$ de $[a_n\,;\,b_n]$ pour tout $n$.`, r`Pour une largeur visée $10^{-p}$, il suffit de choisir $n$ tel que $\frac{b-a}{2^n}\le 10^{-p}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Étapes nécessaires pour $x^3+x-1=0$ à $10^{-3}$`, prompt: r`Soit $f(x)=x^3+x-1$, continue sur $[0\,;\,1]$, avec $f(0)=-1<0$ et $f(1)=1>0$. Combien d'étapes $n$ faut-il au minimum pour que la longueur $b_n-a_n$ de l'intervalle de dichotomie soit inférieure ou égale à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Continuité nécessaire pour la convergence`, prompt: r`Vrai ou faux : si $f(a)\,f(b)<0$, la méthode de dichotomie converge vers une solution de $f(x)=0$ dans $[a\,;\,b]$ même lorsque $f$ n'est pas continue sur $[a\,;\,b]$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Encadrement après trois étapes pour $x^3+x-5=0$`, prompt: r`Soit $f(x)=x^3+x-5$ sur $[1\,;\,2]$. On rappelle que $f(1,5)<0$, $f(1,75)>0$ et $f(1,625)>0$. Quel intervalle obtient-on après trois étapes de la méthode de dichotomie ?`, type: "qcm", options: [r`$[1\,;\,1,5]$`, r`$[1,625\,;\,1,75]$`, r`$[1,5\,;\,1,75]$`, r`$[1,5\,;\,1,625]$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Bilan sur la méthode de dichotomie`, prompt: r`Parmi les affirmations suivantes sur la méthode de dichotomie pour l'équation $f(x)=0$, lesquelles sont vraies ?`, type: "multi", options: [r`La méthode est fondée sur le théorème des valeurs intermédiaires.`, r`Avec $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, la suite $(m_n)$ converge vers une solution de $f(x)=0$.`, r`La longueur de l'intervalle est divisée par $2$ à chaque étape.`, r`L'erreur $|\alpha-m_n|$ est exactement égale à $\frac{b-a}{2^n}$ pour tout $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Étapes nécessaires pour atteindre $10^{-5}$`, prompt: r`Soit $\alpha$ l'unique racine de $x^3+x-5=0$ dans $[1\,;\,2]$. Pour obtenir un encadrement de $\alpha$ de largeur inférieure ou égale à $10^{-5}$ par dichotomie, combien d'étapes faut-il au minimum ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 6 },
  ],
  "tle-continuite-p8-s0": [
    { title: r`Énoncé du théorème de la bijection`, prompt: r`Si $f$ est continue et strictement croissante sur un intervalle $I$, alors :`, type: "qcm", options: [r`pour tout $k\in f(I)$, l'équation $f(x)=k$ admet une unique solution dans $I$`, r`pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $I$`, r`l'équation $f(x)=k$ admet au moins une solution dans $I$ pour tout $k\in f(I)$, sans garantie d'unicité`, r`$f$ est strictement décroissante sur $f(I)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solution unique sur un intervalle`, prompt: r`La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$. Quelle est l'unique solution dans $[0,+\infty[$ de l'équation $f(x)=9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Propriétés de la bijection réciproque`, prompt: r`Si $f$ est continue et strictement croissante sur un intervalle $I$, alors sa bijection réciproque $f^{-1}$ :`, type: "qcm", options: [r`est strictement décroissante sur $f(I)$`, r`est continue et strictement croissante sur $f(I)$`, r`n'est pas nécessairement continue sur $f(I)$`, r`est définie sur $I$ tout entier`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître les conséquences du théorème`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur $I$, alors $f$ réalise une bijection de $I$ sur $f(I)$.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement croissante sur $f(I)$.`, r`Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$.`, r`Si $f$ est strictement monotone sur $I$, alors $f$ est continue sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Bijectivité de la fonction cube`, prompt: r`La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$, et $f(\mathbb{R})=\mathbb{R}$. Pour tout réel $k$, l'équation $f(x)=k$ admet-elle une unique solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équation avec la fonction cube plus identité`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+3x$. On admet que $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to\pm\infty}f(x)=\pm\infty$. Quelle est l'unique solution de l'équation $f(x)=4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Fonction carré sur R`, prompt: r`On considère la fonction $f(x)=x^2$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $\mathbb{R}$`, r`$f$ réalise une bijection de $\mathbb{R}$ sur $[0,+\infty[$`, r`$f$ n'est pas injective sur $\mathbb{R}$ car $f(-2)=f(2)$`, r`$f$ est strictement monotone sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Fonctions réalisant une bijection`, prompt: r`Quelles fonctions réalisent une bijection de l'intervalle indiqué sur son image ?`, type: "multi", options: [r`$x\mapsto x^2$ sur $[0,+\infty[$`, r`$x\mapsto x^3$ sur $\mathbb{R}$`, r`$x\mapsto \frac{1}{x}$ sur $]0,+\infty[$`, r`$x\mapsto x^2$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation du type x au cube`, prompt: r`La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$. Quelle est l'unique solution réelle de l'équation $x^3=-27$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Sens de variation de la réciproque`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur un intervalle $I$. La fonction réciproque $f^{-1}$ est strictement ... sur $f(I)$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 3 },
    { title: r`Résolution de f(x) = 10`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x$. On admet que $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to\pm\infty}f(x)=\pm\infty$. Montrer que l'équation $f(x)=10$ admet une unique solution réelle, puis donner cette solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Bijectivité de x au cube plus x`, prompt: r`On considère la fonction $f(x)=x^3+x$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ n'est pas strictement monotone sur $\mathbb{R}$`, r`$f$ n'est pas continue sur $\mathbb{R}$`, r`l'équation $f(x)=k$ admet au moins deux solutions pour certains réels $k$`, r`$f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Continuité et monotonie de la réciproque`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue sur $f(I)$.`, r`Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement croissante sur $f(I)$.`, r`La réciproque d'une fonction continue sur $I$ est toujours continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racine cubique d'un nombre négatif`, prompt: r`La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$, et sa bijection réciproque est $f^{-1}(y)=\sqrt[3]{y}$. Quelle est la valeur de $f^{-1}(-64)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Sens de variation de la réciproque`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur un intervalle $I$. La fonction $f^{-1}$ est-elle strictement croissante ou strictement décroissante sur $f(I)$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 4 },
    { title: r`Argumentation d'une bijectivité`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+x$. On veut montrer que $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Quelle argumentation est correcte ?`, type: "qcm", options: [r`$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$`, r`$f$ est continue sur $\mathbb{R}$ et $f(0)=0$`, r`$f$ est dérivable sur $\mathbb{R}$, donc elle est bijective`, r`$f$ est impaire, donc elle est bijective`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de la bijection réciproque`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ a exactement une solution dans $I$.`, r`Si $f$ est strictement croissante sur $I$ et $x\ne y$, alors $f(x)\ne f(y)$.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ a le même sens de variation que $f$.`, r`Si $f$ est continue et strictement monotone sur $I$, alors $f^{-1}$ est définie sur $I$ tout entier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Réciproque de la fonction inverse`, prompt: r`La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$, d'image $]0,+\infty[$. Quelle est la valeur de $f^{-1}(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Réciproque de la fonction carré`, prompt: r`La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$, d'image $[0,+\infty[$. Sa bijection réciproque est $f^{-1}(y)=\sqrt{y}$. Quelle est la valeur de $f^{-1}(49)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Réciproque d'une fonction décroissante`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[0,3]$, avec $f(0)=5$ et $f(3)=-1$. L'équation $f(x)=2$ admet une unique solution dans $[0,3]$. La fonction $f^{-1}$ est-elle croissante ou décroissante sur $[-1,5]$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 6 },
  ],
  "tle-continuite-p8-s1": [
    { title: r`Image d'un segment par une fonction croissante`, prompt: r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])$ est égal à :`, type: "qcm", options: [r`$[f(a),f(b)]$`, r`$[f(b),f(a)]$`, r`$]f(a),f(b)[$`, r`$[a,b]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Image d'un segment par une fonction affine`, prompt: r`La fonction $f(x)=2x+1$ est continue et strictement croissante sur $[0,3]$. Quelle est la borne supérieure de $f([0,3])$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Image d'un segment par une fonction décroissante`, prompt: r`Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])$ est égal à :`, type: "qcm", options: [r`$[f(a),f(b)]$`, r`$[f(b),f(a)]$`, r`$[a,b]$`, r`$]f(b),f(a)[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de l'image d'un segment`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$.`, r`Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$.`, r`L'image d'un intervalle par une fonction continue est un intervalle.`, r`Si $f$ est strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$ même si $f$ est discontinue.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Image d'un segment par la fonction cube`, prompt: r`La fonction $f(x)=x^3$ est continue et strictement croissante sur $[-1,2]$. Quelle est la borne inférieure de $f([-1,2])$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Image d'un segment par la fonction carré`, prompt: r`On considère la fonction $f(x)=x^2$ sur $[-2,3]$. Quelle est l'image de $[-2,3]$ par $f$ ?`, type: "qcm", options: [r`$[4,9]$`, r`$[-4,9]$`, r`$[0,9]$`, r`$[0,4]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Images d'intervalles par la fonction carré`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'image de $[0,2]$ par $x\mapsto x^2$ est $[0,4]$.`, r`L'image de $[-2,2]$ par $x\mapsto x^2$ est $[0,4]$.`, r`L'image de $[-2,2]$ par $x\mapsto x^2$ est $[4,4]$.`, r`L'image de $[0,+\infty[$ par $x\mapsto x^2$ est $[0,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Borne inférieure d'une image`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[1,5]$, telle que $f(1)=7$ et $f(5)=-2$. Quelle est la borne inférieure de $f([1,5])$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Cas particulier d'une équation`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[a,b]$. Pour $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$. Si $k=f(a)$, quelle est cette solution ?`, type: "short", answer: { type: "short", accepted: ["a"] }, difficulty: 3 },
    { title: r`Image d'un segment par x au cube plus x`, prompt: r`La fonction $f(x)=x^3+x$ est continue et strictement croissante sur $[0,1]$. Quelle est la borne supérieure de $f([0,1])$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Image par la fonction racine carrée`, prompt: r`La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$, d'image $[0,+\infty[$. Sa réciproque est $f^{-1}(y)=\sqrt{y}$. Quelle est la borne supérieure de l'image de $[4,25]$ par $f^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Image et équation f(x) = 0`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[0,4]$, avec $f(0)=3$ et $f(4)=-5$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f([0,4])=[3,-5]$`, r`$f([0,4])=[-5,3]$ et l'équation $f(x)=0$ admet deux solutions dans $[0,4]$`, r`$f([0,4])=[-5,3]$ et l'équation $f(x)=0$ n'admet aucune solution dans $[0,4]$`, r`$f([0,4])=[-5,3]$ et l'équation $f(x)=0$ admet une unique solution dans $[0,4]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Conséquences du théorème sur un segment`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors pour tout $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$.`, r`Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$.`, r`Si $f$ est continue sur $[a,b]$ mais pas strictement monotone, alors $f([a,b])$ n'est jamais un intervalle.`, r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f$ réalise une bijection de $[a,b]$ sur $[f(a),f(b)]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Borne supérieure d'une image`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[a,b]$. La borne supérieure de $f([a,b])$ est $f(a)$ ou $f(b)$ ? Répondre par $f(a)$ ou $f(b)$.`, type: "short", answer: { type: "short", accepted: ["f(a)"] }, difficulty: 4 },
    { title: r`Monotonie de la fonction carré sur R`, prompt: r`La fonction $f(x)=x^2$ est-elle strictement monotone sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Réciproque sur l'image d'un segment`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0,3]$, telle que $f(0)=-2$ et $f(3)=5$. On note $g=f^{-1}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$g$ est définie sur $[-2,5]$, continue et strictement croissante`, r`$g$ est définie sur $[0,3]$ et strictement décroissante`, r`$g$ est définie sur $[-2,5]$ et strictement décroissante`, r`$g$ est définie sur $[0,3]$ et strictement croissante`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Image d'un segment par x au cube plus x`, prompt: r`La fonction $f(x)=x^3+x$ est continue et strictement croissante sur $[0,2]$. Quelle est la borne supérieure de $f([0,2])$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Valeur de la réciproque en un point`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[1,4]$, avec $f(1)=2$ et $f(4)=11$. On note $g=f^{-1}$. Quelle est la valeur de $g(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Bijectivité sur l'image d'un segment`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0,1]$. La fonction $f$ réalise-t-elle une bijection de $[0,1]$ sur $[f(0),f(1)]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Propriétés de l'image et de la réciproque`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f^{-1}$ est continue et strictement croissante sur $[f(a),f(b)]$.`, r`Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f^{-1}$ est strictement décroissante sur $[f(b),f(a)]$.`, r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$.`, r`L'image de $[-2,2]$ par $x\mapsto x^2$ est $[-4,4]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p8-s2": [
    { title: r`Monotonie de x puissance n`, prompt: r`Pour $n\ge1$, la fonction $x\mapsto x^n$ est continue et strictement croissante sur :`, type: "qcm", options: [r`$[0,+\infty[$`, r`$\mathbb{R}$ pour tout $n\ge1$`, r`$]-\infty,0]$`, r`$\mathbb{R}$ si $n$ est pair`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racine cubique de 27`, prompt: r`Quelle est la valeur de $\sqrt[3]{27}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Bijectivité pour n impair`, prompt: r`Si $n$ est impair, la fonction $x\mapsto x^n$ réalise une bijection de :`, type: "qcm", options: [r`$[0,+\infty[$ sur $[0,+\infty[$`, r`$\mathbb{R}$ sur $\mathbb{R}$`, r`$\mathbb{R}$ sur $[0,+\infty[$`, r`$]0,+\infty[$ sur $]0,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculs de racines n-ièmes`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\sqrt[3]{27}=3$`, r`$\sqrt[4]{16}=2$`, r`$\sqrt[3]{-8}=-2$`, r`$\sqrt[4]{-16}=-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Racine cubique d'un nombre négatif`, prompt: r`Quelle est la valeur de $\sqrt[3]{-8}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Cas n pair sur R`, prompt: r`Pour $n$ pair, $n\ge2$, la fonction $x\mapsto x^n$ sur $\mathbb{R}$ :`, type: "qcm", options: [r`est strictement croissante sur $\mathbb{R}$`, r`est strictement décroissante sur $\mathbb{R}$`, r`n'est pas injective sur $\mathbb{R}$`, r`est une bijection de $\mathbb{R}$ sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés des racines n-ièmes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $n\ge1$, $x\mapsto x^n$ est continue et strictement croissante sur $[0,+\infty[$.`, r`Pour $n$ impair, $x\mapsto x^n$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`, r`Pour $n$ pair, la racine $n$-ième est définie sur $\mathbb{R}$ tout entier.`, r`Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est continue et strictement croissante sur $[0,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme de racines`, prompt: r`Quelle est la valeur de $\sqrt[3]{-27}+\sqrt{25}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation x puissance n égale -1`, prompt: r`Pour $n$ pair, $n\ge2$, l'équation $x^n=-1$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Résolution de x puissance 5 égale 32`, prompt: r`Quelle est l'unique solution réelle de l'équation $x^5=32$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Produit de racines`, prompt: r`Quelle est la valeur de $\sqrt[4]{81}\times\sqrt[3]{-8}$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Équation x puissance n pour n pair`, prompt: r`Soit $n\ge2$ un entier pair. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $x^n=k$ admet une unique solution réelle pour tout réel $k$.`, r`La fonction $x\mapsto x^n$ est strictement décroissante sur $[0,+\infty[$.`, r`La fonction $x\mapsto \sqrt[n]{x}$ est définie sur $\mathbb{R}$.`, r`L'équation $x^n=k$ admet une unique solution dans $[0,+\infty[$ pour tout $k\ge0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Racines n-ièmes et parité de n`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est continue et strictement croissante sur $[0,+\infty[$.`, r`Pour $n$ impair, $x\mapsto \sqrt[n]{x}$ est définie et continue sur $\mathbb{R}$.`, r`Pour $n$ pair, $x\mapsto \sqrt[n]{x}$ est définie sur $\mathbb{R}$.`, r`Pour $n$ impair, $x\mapsto x^n$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Monotonie pour n impair`, prompt: r`Pour $n$ impair, la fonction $x\mapsto x^n$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Racine cinquième d'un nombre négatif`, prompt: r`Quelle est la valeur de $\sqrt[5]{-32}$ ?`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 4 },
    { title: r`Réciproque de x puissance n`, prompt: r`Soit $n\ge1$. On considère la fonction $f(x)=x^n$ sur $[0,+\infty[$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ réalise une bijection de $[0,+\infty[$ sur $[0,+\infty[$ et $f^{-1}(y)=\sqrt[n]{y}$`, r`$f$ n'est pas injective sur $[0,+\infty[$`, r`$f^{-1}(y)=y^n$ pour tout $y\ge0$`, r`$f$ est strictement décroissante sur $[0,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit de racines`, prompt: r`Quelle est la valeur de $\sqrt[3]{-64}\times\sqrt[4]{16}$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 5 },
    { title: r`Somme de trois racines`, prompt: r`Quelle est la valeur de $\sqrt[3]{27}+\sqrt[3]{-125}+\sqrt[4]{81}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Nombre de solutions de x puissance 4 égale 16`, prompt: r`Combien de solutions réelles l'équation $x^4=16$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 6 },
    { title: r`Équations x puissance n égale k`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $n$ pair, l'équation $x^n=k$ admet une unique solution dans $[0,+\infty[$ pour tout $k\ge0$.`, r`Pour $n$ impair, l'équation $x^n=k$ admet une unique solution réelle pour tout réel $k$.`, r`Pour $n$ pair et $k>0$, l'équation $x^n=k$ admet deux solutions réelles opposées.`, r`Pour $n$ pair, la fonction $x\mapsto x^n$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p8-s3": [
    { title: r`Étudier une fonction définie par morceaux`, prompt: r`La fonction $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$ est :`, type: "qcm", options: [r`strictement croissante et discontinue en $1$`, r`continue mais pas strictement croissante sur $[0,2]$`, r`continue et strictement croissante sur $[0,2]$`, r`décroissante sur $[0,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur en un point de raccordement`, prompt: r`La fonction $f$ est définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle est la valeur de $f(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Image d'un segment par une fonction discontinue`, prompt: r`Pour la fonction $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$, l'image $f([0,2])$ est :`, type: "qcm", options: [r`$[0,3]$`, r`$[0,1[\cup[2,3]$`, r`$[0,1]\cup[2,3]$`, r`$[1,2]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Continuité et monotonie sur un intervalle`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$.`, r`La fonction $f(x)=x^2$ est strictement monotone sur $\mathbb{R}$.`, r`La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$.`, r`La fonction $f(x)=\frac{1}{x}$ est définie et continue sur $]-\infty,0[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Valeur en l'extrémité droite`, prompt: r`La fonction $f$ est définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle est la valeur de $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Monotonie de la fonction inverse`, prompt: r`La fonction $f(x)=\frac{1}{x}$ est :`, type: "qcm", options: [r`continue et strictement décroissante sur $\mathbb{R}^*$`, r`continue et strictement croissante sur $]0,+\infty[$`, r`continue et strictement décroissante sur $]0,+\infty[$`, r`définie et continue sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`La fonction inverse sur R étoile`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$.`, r`La fonction $f(x)=\frac{1}{x}$ est strictement décroissante sur $\mathbb{R}^*$.`, r`L'image de $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$ est $\mathbb{R}^*$, qui n'est pas un intervalle.`, r`La fonction $f(x)=\frac{1}{x}$ est continue sur $]-\infty,0[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Comparer deux images`, prompt: r`Pour la fonction $f(x)=\frac{1}{x}$, quelle est la valeur de $f(1)-f(-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Décroissance sur R étoile`, prompt: r`La fonction $f(x)=\frac{1}{x}$ est-elle strictement décroissante sur $\mathbb{R}^*$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite à droite en 1`, prompt: r`La fonction $f$ est définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle est la limite de $f(x)$ quand $x$ tend vers $1$ par valeurs supérieures ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Analyse d'une fonction par morceaux`, prompt: r`Soit $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $[0,2]$.`, r`$f$ est continue en $1$.`, r`$f([0,2])=[0,1[\cup[2,3]$.`, r`Le réel $1.5$ n'a pas d'antécédent dans $[0,2]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Échec du théorème de la bijection sur R étoile`, prompt: r`Pourquoi la fonction $f(x)=\frac{1}{x}$ ne permet-elle pas d'appliquer le théorème de la bijection sur $\mathbb{R}^*$ ?`, type: "qcm", options: [r`Parce que $f$ n'est pas continue sur $\mathbb{R}^*$`, r`Parce que $f$ n'est pas définie en $0$`, r`Parce que $f(\mathbb{R}^*)=\mathbb{R}^*$`, r`Parce que $\mathbb{R}^*$ n'est pas un intervalle et $f$ n'est pas strictement monotone sur $\mathbb{R}^*$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite à gauche en 1`, prompt: r`La fonction $f$ est définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle est la limite de $f(x)$ quand $x$ tend vers $1$ par valeurs inférieures ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Stricte monotonie malgré la discontinuité`, prompt: r`La fonction $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$ est-elle strictement croissante sur $[0,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Continuité sur un intervalle négatif`, prompt: r`La fonction $f(x)=\frac{1}{x}$ est-elle continue sur $]-\infty,0[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la fonction par morceaux`, prompt: r`Soit $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $[0,2]$ mais $f([0,2])$ n'est pas un intervalle`, r`$f$ est continue sur $[0,2]$ et $f([0,2])=[0,3]$`, r`$f$ n'est pas strictement croissante sur $[0,2]$`, r`$f([0,2])=[0,1[\cup[2,3]$ est un intervalle`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de la fonction inverse en 4`, prompt: r`Pour la fonction $f(x)=\frac{1}{x}$ définie sur $]0,+\infty[$, quelle est la valeur de $f(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Résolution de f(x) égale 2,5`, prompt: r`Soit $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Quelle est la solution de l'équation $f(x)=2.5$ dans $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Antécédent d'une valeur interdite`, prompt: r`Soit $f$ définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Le réel $1.5$ admet-il un antécédent dans $[0,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Rôle des hypothèses du théorème`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La continuité est indispensable pour que l'image d'un intervalle soit un intervalle.`, r`La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur chacun des intervalles $]-\infty,0[$ et $]0,+\infty[$.`, r`La fonction $f(x)=\frac{1}{x}$ est strictement décroissante sur $\mathbb{R}^*$.`, r`Travailler sur un intervalle est indispensable pour appliquer le théorème de la bijection.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-methodes-s0": [
    { title: r`Caractériser la continuité en un point`, prompt: r`Soit $f$ une fonction définie sur un intervalle ouvert contenant $a$. Laquelle des affirmations suivantes caractérise la continuité de $f$ en $a$ ?`, type: "qcm", options: [r`$f(a)$ existe et $f$ est croissante au voisinage de $a$`, r`$f(a)$ existe et $\lim_{x\to a} f(x)$ existe`, r`$f$ est définie en $a$ et $f(a)=0$`, r`$\lim_{x\to a} f(x)=f(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Continuité d'une fonction polynôme`, prompt: r`Soit $f$ la fonction définie par $f(x)=3x^4-5x^2+7x-2$. Sur quel ensemble $f$ est-elle continue ? Répondre par la lettre usuelle de cet ensemble (par exemple R, Q ou N).`, type: "short", answer: { type: "short", accepted: ["R"] }, difficulty: 1 },
    { title: r`Prolongement par continuité d'un quotient`, prompt: r`Soit $f(x)=\dfrac{x^2-9}{x-3}$, définie sur $\mathbb{R}\setminus\{3\}$. Quelle valeur faut-il donner à $f(3)$ pour prolonger $f$ par continuité en $3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Continuité sur R d'une fonction`, prompt: r`Parmi les fonctions suivantes, laquelle n'est pas continue sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x\mapsto \dfrac{1}{x^2-1}$`, r`$x\mapsto \dfrac{x}{x^2+1}$`, r`$x\mapsto \sqrt{x^2+1}$`, r`$x\mapsto \cos(2x)+x^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Fonctions continues sur R`, prompt: r`Lesquelles des fonctions suivantes sont continues sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x\mapsto \dfrac{2x+1}{x^2+4}$`, r`$x\mapsto \sqrt{x-3}$`, r`$x\mapsto (x^2+1)\sqrt{x^2+3}$`, r`$x\mapsto \dfrac{\lvert x-1 \rvert}{x-1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Prolongement par l'expression conjuguée`, prompt: r`Soit $f(x)=\dfrac{\sqrt{x+7}-3}{x-2}$, définie sur $[-7\,;\,+\infty[\setminus\{2\}$. Quelle valeur faut-il donner à $f(2)$ pour prolonger $f$ par continuité en $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16666666666666666 }, difficulty: 2 },
    { title: r`Simplifier un quotient de polynômes`, prompt: r`Soit $f(x)=\dfrac{x^3-8}{x-2}$, définie sur $\mathbb{R}\setminus\{2\}$. Pour $x\neq 2$, l'expression simplifiée de $f(x)$ est un polynôme $P(x)$. Donner l'expression développée et réduite de $P(x)$.`, type: "expression", answer: { type: "expression", expected: "x^2+2*x+4", variable: "x" }, difficulty: 2 },
    { title: r`Limites à droite et à gauche en 2`, prompt: r`Soit $f(x)=\dfrac{\lvert x-2 \rvert}{x-2}$, définie sur $\mathbb{R}\setminus\{2\}$. Que peut-on dire de $f$ en $2$ ?`, type: "qcm", options: [r`$f$ est prolongeable par continuité en $2$ en posant $f(2)=1$`, r`$f$ n'est pas prolongeable par continuité en $2$, car ses limites à droite et à gauche sont différentes : $1$ et $-1$`, r`$f$ est déjà continue en $2$`, r`$f$ n'est pas prolongeable par continuité en $2$, car $f$ n'a ni limite à droite ni limite à gauche en $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Continuité d'une fonction définie par morceaux`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\le 1$ et $f(x)=2x-1$ si $x>1$. La fonction $f$ est-elle continue en $1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Domaine de continuité d'une racine carrée`, prompt: r`Soit $f(x)=\sqrt{x^2-4}$. Sur lequel des ensembles suivants $f$ est-elle définie et continue ?`, type: "qcm", options: [r`$[-2\,;\,2]$`, r`$]-\infty\,;\,-2[\,\cup\,]2\,;\,+\infty[$`, r`$]-\infty\,;\,-2]\,\cup\,[2\,;\,+\infty[$`, r`$\mathbb{R}\setminus\{-2\,;\,2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un prolongement par continuité`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\dfrac{x^2+ax-3}{x-1}$. Pour quelle valeur de $a$ la fonction $f$ admet-elle un prolongement par continuité en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Expression d'une composée`, prompt: r`Soit $f(x)=x^2-2x$ et $g(x)=3x+1$. Donner l'expression développée et réduite de $(f\circ g)(x)=f(g(x))$.`, type: "expression", answer: { type: "expression", expected: "9*x^2-1", variable: "x" }, difficulty: 3 },
    { title: r`Reconnaître des fonctions continues`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f:x\mapsto \dfrac{\sqrt{x+1}}{x}$ est continue sur $]-1\,;\,0[\,\cup\,]0\,;\,+\infty[$`, r`$g:x\mapsto \sqrt{x^2-6x+10}$ est continue sur $\mathbb{R}$`, r`$h:x\mapsto \dfrac{\lvert x \rvert}{x}$ est prolongeable par continuité en $0$`, r`$k:x\mapsto \cos\left(\dfrac{1}{x}\right)$ est continue en $0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Prolongement de cosinus moins un sur x carré`, prompt: r`Soit $f(x)=\dfrac{\cos x-1}{x^2}$, définie sur $\mathbb{R}^*$. Quelle valeur faut-il donner à $f(0)$ pour que $f$ soit prolongée par continuité en $0$ ?`, type: "qcm", options: [r`$0$`, r`$-\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{1}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme de paramètres pour une fonction continue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+ax+b$ si $x\le 1$ et $f(x)=\dfrac{x^2+2x-3}{x-1}$ si $x>1$, où $a$ et $b$ sont des réels. Déterminer la valeur de $a+b$ pour que $f$ soit continue sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés stables par continuité`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $f$ est continue sur $\mathbb{R}$, alors $x\mapsto \sqrt{f(x)}$ est continue sur $\mathbb{R}$`, r`Si $f$ est continue sur $\mathbb{R}$ et ne s'annule jamais, alors $x\mapsto \dfrac{1}{f(x)}$ est continue sur $\mathbb{R}$`, r`Si $f$ est continue sur $\mathbb{R}$, alors $x\mapsto \lvert f(x) \rvert$ n'est pas nécessairement continue sur $\mathbb{R}$`, r`Si $f$ et $g$ sont continues sur $\mathbb{R}$, alors $x\mapsto \dfrac{f(x)}{g(x)}$ est continue sur $\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Factorisation et grand quotient`, prompt: r`Soit $f(x)=\dfrac{(x^2-1)^3-(x-1)^3}{(x-1)^3}$, définie sur $\mathbb{R}\setminus\{1\}$. Pour $x\neq 1$, $f(x)$ est égal à un polynôme $P(x)$. Donner l'expression développée et réduite de $P(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3+3*x^2+3*x", variable: "x" }, difficulty: 5 },
    { title: r`Continuité en zéro de x sinus de un sur x`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x\sin\left(\dfrac{1}{x}\right)$ si $x\neq 0$ et $f(0)=0$. La fonction $f$ est-elle continue en $0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Fonction continue sur R en trois morceaux`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\dfrac{x^2-1}{x+1}$ si $x<-1$, $f(x)=ax^2+bx$ si $-1\le x\le 1$ et $f(x)=\dfrac{\sqrt{x+3}-2}{x-1}$ si $x>1$, où $a$ et $b$ sont des réels. Déterminer la valeur de $a$ pour que $f$ soit continue sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: -0.875 }, difficulty: 6 },
    { title: r`Continuité et paramètres dans une fonction par morceaux`, prompt: r`Soit $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+ax+b$ si $x\le 1$ et $f(x)=\dfrac{x^2-1}{x-1}$ si $x>1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f$ est continue en $1$ si et seulement si $a+b=1$`, r`$f$ est continue en $1$ si et seulement si $a=1$ et $b=0$`, r`Pour $a=3$ et $b=-2$, $f$ est continue sur $\mathbb{R}$`, r`Si $a+b\neq 1$, alors $f$ n'est pas continue en $1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-continuite-methodes-s1": [
    { title: r`Hypothèses et conclusion du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction continue sur un intervalle fermé borné $[a\,;\,b]$, et soit $k$ un réel compris entre $f(a)$ et $f(b)$. Quelle conclusion le théorème des valeurs intermédiaires permet-il d'obtenir ?`, type: "qcm", options: [r`$f$ est strictement monotone sur $[a\,;\,b]$`, r`il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=k$`, r`il existe un unique réel $c\in[a\,;\,b]$ tel que $f(c)=k$, car $f$ est continue sur $[a\,;\,b]$`, r`pour tout réel $c\in[a\,;\,b]$, on a $f(c)=k$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution positive de l'équation x² - 2 = 0`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=x^2-2$. On a $f(0)=-2<0$ et $f(2)=2>0$, donc le théorème des valeurs intermédiaires garantit que l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,2[$. Donner la valeur exacte de cette solution positive, puis son arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 1.41, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Signes contraires sans continuité`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,1]$ par $f(x)=x-3$ si $x\le0$ et $f(x)=x+3$ si $x>0$. On a $f(-1)=-4<0$ et $f(1)=4>0$. L'équation $f(x)=0$ admet-elle une solution dans $[-1\,;\,1]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Prolongement par continuité en 2`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\dfrac{x^2-4}{x-2}$. Pour $x\neq2$, donner l'expression simplifiée de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "x+2", variable: "x" }, difficulty: 1 },
    { title: r`Quand k sort de l'intervalle des valeurs aux bornes`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,3]$, avec $f(0)=1$ et $f(3)=5$. Que peut-on affirmer au sujet de l'équation $f(x)=7$ ?`, type: "qcm", options: [r`Elle admet certainement au moins une solution dans $]0\,;\,3[$`, r`Elle admet exactement une solution dans $]0\,;\,3[$`, r`Le théorème des valeurs intermédiaires ne permet pas de conclure, car $7$ n'est pas compris entre $f(0)=1$ et $f(3)=5$`, r`Elle n'admet aucune solution dans $[0\,;\,3]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Fonctions continues sur un segment`, prompt: r`Lesquelles des fonctions suivantes sont continues sur l'intervalle fermé borné indiqué ?`, type: "multi", options: [r`$x\mapsto \dfrac{1}{x}$ sur $[-1\,;\,1]$`, r`$x\mapsto \sqrt{x+1}$ sur $[0\,;\,3]$`, r`$x\mapsto \dfrac{x^2-9}{x-3}$ sur $[2\,;\,4]$`, r`$x\mapsto x^3-2x+1$ sur $[-2\,;\,2]$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Encadrement d'une racine de x³ + 2x - 5`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,2]$ par $f(x)=x^3+2x-5$. On admet que $f(1{,}325)\approx-0{,}024$ et $f(1{,}33)\approx0{,}01$. Justifier que l'équation $f(x)=0$ admet une solution $\alpha$ dans $]1{,}325\,;\,1{,}33[$, puis donner l'arrondi de $\alpha$ au centième.`, type: "numeric", answer: { type: "numeric", value: 1.33, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Existence garantie pour une valeur intermédiaire`, prompt: r`Soit $f$ une fonction continue sur $[-2\,;\,3]$ telle que $f(-2)=4$ et $f(3)=-1$. L'équation $f(x)=2$ admet-elle au moins une solution dans $[-2\,;\,3]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Rédiger une preuve d'existence et d'unicité`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=x^3+2x$. On veut montrer que l'équation $f(x)=2$ admet une unique solution dans $[0\,;\,2]$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`$f$ est continue sur $[0\,;\,2]$ avec $f(0)=0$ et $f(2)=12$, donc le théorème des valeurs intermédiaires donne directement l'existence et l'unicité de la solution.`, r`$f$ est strictement croissante sur $[0\,;\,2]$ : l'équation $f(x)=2$ admet donc une unique solution, sans avoir besoin de la continuité.`, r`Comme $f(0)=0<2<12=f(2)$, l'équation $f(x)=2$ admet exactement deux solutions dans $[0\,;\,2]$.`, r`$f$ est polynomiale, donc continue sur $[0\,;\,2]$, avec $f(0)=0<2<12=f(2)$ : le théorème des valeurs intermédiaires donne l'existence, et la stricte croissance de $f$ donne l'unicité.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Analyse d'une fonction discontinue`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,1]$ par $f(x)=x-1$ si $x\le0$ et $f(x)=x+1$ si $x>0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f(-1)=-2$ et $f(1)=2$`, r`$f$ est continue en $0$`, r`L'équation $f(x)=0$ admet une solution dans $]-1\,;\,1[$`, r`Le théorème des valeurs intermédiaires ne s'applique pas sur $[-1\,;\,1]$ car $f$ n'est pas continue sur $[-1\,;\,1]$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Paramètre pour un prolongement continu en 1`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\dfrac{x^2+ax-3}{x-1}$. Déterminer la valeur de $a$ pour laquelle $f$ admet un prolongement par continuité en $1$, c'est-à-dire une valeur $L$ telle que la fonction prolongée par $f(1)=L$ soit continue en $1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Nombre de solutions d'une équation f(x) = 1`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,3]$, telle que $f(0)=-2$ et $f(3)=4$. Combien de solutions l'équation $f(x)=1$ admet-elle dans $[0\,;\,3]$ ? Donner ce nombre.`, type: "short", answer: { type: "short", accepted: ["1", "une"] }, difficulty: 3 },
    { title: r`Point fixe d'une fonction à valeurs dans [0,1]`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$ telle que $0\le f(x)\le1$ pour tout $x\in[0\,;\,1]$. On veut montrer que l'équation $f(x)=x$ admet au moins une solution dans $[0\,;\,1]$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`On pose $g(x)=f(x)-x$, continue sur $[0\,;\,1]$, avec $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$. Si $g(0)=0$ ou $g(1)=0$, c'est fini ; sinon $g(0)>0>g(1)$ et le TVI donne $c\in]0\,;\,1[$ tel que $g(c)=0$, donc $f(c)=c$.`, r`On pose $g(x)=f(x)-x$. Alors $g(0)=f(0)>0$ et $g(1)=f(1)-1<0$ : le théorème des valeurs intermédiaires s'applique directement.`, r`Il suffit d'appliquer le théorème des valeurs intermédiaires à $f$ sur $[0\,;\,1]$ avec $k=0$ : il existe $c\in[0\,;\,1]$ tel que $f(c)=0$, donc $f(c)=c$.`, r`Le théorème des valeurs intermédiaires ne s'applique pas, car on ne connaît pas les valeurs exactes de $f(0)$ et $f(1)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de zéros d'un polynôme de degré 3`, prompt: r`Soit $f$ la fonction définie sur $[-2\,;\,2]$ par $f(x)=x^3-3x+1$. Déterminer le nombre de solutions de l'équation $f(x)=0$ dans $[-2\,;\,2]$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Vrai ou faux sur le signe aux bornes`, prompt: r`Soit $f$ une fonction continue sur un segment $[a\,;\,b]$ avec $a<b$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f(a)$ et $f(b)$ sont de signes contraires, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$`, r`Si $f(a)f(b)>0$, alors l'équation $f(x)=0$ n'admet aucune solution dans $[a\,;\,b]$`, r`Si $f(a)$ et $f(b)$ sont de même signe, l'équation $f(x)=0$ peut tout de même avoir des solutions dans $]a\,;\,b[$`, r`Si $f$ n'est pas continue sur $[a\,;\,b]$, alors l'équation $f(x)=0$ n'admet aucune solution dans $]a\,;\,b[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Point fixe non garanti par le TVI`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,2]$ telle que $f(0)=-1$ et $f(2)=1$. L'équation $f(x)=x$ admet-elle nécessairement une solution dans $[0\,;\,2]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Existence de deux points distants de 1 au même niveau`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,2]$ telle que $f(0)=f(2)$. On veut montrer qu'il existe un réel $c\in[0\,;\,1]$ tel que $f(c)=f(c+1)$. Quelle démonstration est correcte ?`, type: "qcm", options: [r`On applique le théorème des valeurs intermédiaires à $f$ sur $[0\,;\,2]$ avec $k=f(0)$ : il existe $c\in[0\,;\,2]$ tel que $f(c)=f(0)=f(2)$, ce qui donne $f(c)=f(c+1)$.`, r`On pose $g(x)=f(x+1)-f(x)$. On a $g(0)<0$ et $g(1)>0$, donc le théorème des valeurs intermédiaires donne $c\in]0\,;\,1[$ tel que $g(c)=0$.`, r`On pose $g(x)=f(x+1)-f(x)$, continue sur $[0\,;\,1]$. Si $g(0)=0$, $c=0$ convient ; sinon $g(1)=f(0)-f(1)=-g(0)$, donc $g(0)$ et $g(1)$ sont de signes contraires et le théorème des valeurs intermédiaires donne $c\in]0\,;\,1[$ tel que $g(c)=0$.`, r`On pose $g(x)=f(x+1)-f(x)$. Comme $g(0)=g(1)$, la fonction $g$ s'annule nécessairement dans $[0\,;\,1]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Simplification par l'expression conjuguée`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[\setminus\{1\}$ par $f(x)=\dfrac{\sqrt{x+3}-2}{x-1}$. En multipliant le numérateur et le dénominateur par l'expression conjuguée $\sqrt{x+3}+2$, donner l'expression simplifiée de $f(x)$ pour $x\neq1$.`, type: "expression", answer: { type: "expression", expected: "1/(sqrt(x+3)+2)", variable: "x" }, difficulty: 5 },
    { title: r`Nombre de solutions de f(x) = k selon l'entier k`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,4]$ par $f(x)=x^3-3x^2+1$. On admet que $f'(x)=3x(x-2)$. Déterminer la somme des nombres entiers $k$ pour lesquels l'équation $f(x)=k$ admet exactement trois solutions distinctes dans $[-1\,;\,4]$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Point fixe d'une fonction homographique`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=\dfrac{2x+3}{x+2}$. 1. Montrer que $f([0\,;\,2])\subset[0\,;\,2]$. 2. Montrer que l'équation $f(x)=x$ admet une unique solution $\alpha$ dans $[0\,;\,2]$. 3. Donner la valeur exacte de $\alpha^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-continuite-methodes-s2": [
    { title: r`Nombre de solutions d'une équation sur un intervalle`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,2]$, telle que $f(0)=-1$ et $f(2)=3$. Combien l'équation $f(x)=1$ admet-elle de solutions dans $[0\,;\,2]$ ?`, type: "qcm", options: [r`Aucune solution`, r`Deux solutions`, r`Une unique solution`, r`Impossible à déterminer`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Localiser une solution entre deux entiers`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,4]$, telle que $f(1)=2$, $f(2)=4{,}5$ et $f(3)=8$. L'équation $f(x)=5$ admet une unique solution $\alpha$ dans $[0\,;\,4]$. Déterminer l'entier $n$ tel que $n<\alpha<n+1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Propriété d'unicité à compléter`, prompt: r`Si $f$ est continue et strictement monotone sur un intervalle $I$, alors pour toute valeur $k$ comprise entre les valeurs de $f$ aux bornes de $I$, l'équation $f(x)=k$ admet ... solution dans $I$. Compléter la propriété par l'expression qui convient.`, type: "short", answer: { type: "short", accepted: ["une unique"] }, difficulty: 1 },
    { title: r`Dérivée d'un trinôme cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+2x-5$. Pour montrer que $f$ est strictement croissante sur $\mathbb{R}$, donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+2", variable: "x" }, difficulty: 1 },
    { title: r`Équation x carré moins 2 sur les positifs`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=x^2-2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=0$ n'a pas de solution dans $[0\,;\,+\infty[$.`, r`La fonction $f$ est strictement décroissante sur $[0\,;\,+\infty[$.`, r`L'équation $f(x)=0$ admet deux solutions dans $[0\,;\,+\infty[$.`, r`La fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$, donc l'équation $f(x)=0$ admet une unique solution dans $[0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution entière d'une équation cubique`, prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=x^3+x-10$. Montrer que $g$ est strictement croissante sur $\mathbb{R}$, puis déterminer l'unique solution de l'équation $g(x)=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Fonctions strictement monotones`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement monotones sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x)=x^2$ sur $[0\,;\,+\infty[$`, r`$f(x)=x^3$ sur $\mathbb{R}$`, r`$f(x)=\dfrac1x$ sur $]0\,;\,+\infty[$`, r`$f(x)=x^2$ sur $[-1\,;\,1]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée d'un polynôme sur un intervalle`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,1]$ par $f(x)=-2x^3+3x^2+1$. Pour montrer que $f$ est strictement croissante sur $[0\,;\,1]$, donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-6*x^2+6*x", variable: "x" }, difficulty: 2 },
    { title: r`Arrondi au centième d'une racine cubique`, prompt: r`L'équation $x^3+x-3=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$. Donner la valeur de $\alpha$ arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 1.21, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Étude de x cube plus 3x plus 1`, prompt: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par $h(x)=x^3+3x+1$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$h'(x)=3x^2+3>0$, $h$ strictement croissante sur $\mathbb{R}$ ; les limites aux bornes sont $-\infty$ et $+\infty$, donc $h(x)=0$ admet une unique solution dans $\mathbb{R}$.`, r`$h$ est strictement décroissante sur $\mathbb{R}$ car $h'(x)=3x^2+3>0$.`, r`$h'(x)=3x^2+3>0$ et $h$ strictement croissante ; par continuité, $h(x)=0$ admet au moins une solution mais pas forcément unique.`, r`$h(x)=0$ admet exactement deux solutions réelles.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Conséquences de la stricte croissance sur un intervalle`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,2]$, telle que $f(0)=-2$ et $f(2)=5$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $k\in]-2\,;\,5[$, l'équation $f(x)=k$ admet une unique solution dans $[0\,;\,2]$.`, r`L'équation $f(x)=5$ admet une unique solution dans $[0\,;\,2]$, qui est $x=2$.`, r`L'équation $f(x)=-3$ admet une solution dans $[0\,;\,2]$.`, r`L'équation $f(x)=1$ admet exactement deux solutions dans $[0\,;\,2]$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Dérivée d'un cube développé`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+3x$. Pour montrer que $f$ est strictement croissante sur $\mathbb{R}$, donner l'expression développée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x+3", variable: "x" }, difficulty: 3 },
    { title: r`Encadrement de la racine de x cube moins x moins 1`, prompt: r`L'équation $x^3-x-1=0$ admet une unique solution $\alpha$ dans $[1\,;\,2]$. Donner la valeur de $\alpha$ arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 1.32, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Hypothèse de stricte monotonie mise en défaut`, prompt: r`La fonction $f(x)=\cos x$ est continue sur $[0\,;\,3\pi]$ et l'équation $f(x)=0$ admet trois solutions dans cet intervalle. Pourquoi le théorème « continue et strictement monotone donne une solution unique » ne s'applique-t-il pas ici ?`, type: "qcm", options: [r`Parce que $f$ n'est pas continue sur $[0\,;\,3\pi]$.`, r`Parce que $f$ n'est pas strictement monotone sur $[0\,;\,3\pi]$ : elle change de sens de variation.`, r`Parce que $0$ n'est pas compris entre $f(0)$ et $f(3\pi)$.`, r`Parce que l'équation $f(x)=0$ n'admet en réalité qu'une seule solution dans cet intervalle.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étude complète de x cube plus x plus 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x+1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f'(x)=3x^2+1>0$ pour tout réel $x$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`L'équation $f(x)=0$ admet exactement une solution réelle.`, r`L'équation $f(x)=0$ admet deux solutions réelles distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation x plus un sur x égale cinq demis`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=x+\dfrac1x$. On admet que $f$ est strictement croissante sur $[1\,;\,+\infty[$. Résoudre l'équation $f(x)=\dfrac52$, puis donner l'unique solution de cette équation dans $[1\,;\,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Plus petit paramètre rendant un polynôme croissant`, prompt: r`Soit $m$ un réel et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x)=x^3+mx+1$. Déterminer le plus petit réel $m$ tel que $f_m$ soit strictement croissante sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`La stricte monotonie ne donne pas la valeur de la solution`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,4]$, telle que $f(0)=1$ et $f(4)=9$. L'équation $f(x)=5$ admet une unique solution $\alpha$ dans $[0\,;\,4]$. Peut-on affirmer que $\alpha=2$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Encadrement de la racine de x cube plus x moins 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x-1$. On note $\alpha$ son unique racine réelle. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ n'est pas strictement monotone sur $\mathbb{R}$, donc $\alpha$ n'est pas unique.`, r`L'équation $f(x)=0$ admet trois solutions réelles.`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $0{,}69<\alpha<0{,}70$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $0{,}68<\alpha<0{,}69$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Unique racine réelle d'un polynôme de degré 3`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x^2+x+1$. Montrer que $f$ est strictement croissante sur $\mathbb{R}$, puis déterminer l'unique solution réelle de l'équation $f(x)=0$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "tle-continuite-methodes-s3": [
    { title: r`Principe de la méthode de dichotomie`, prompt: r`Dans la méthode de dichotomie appliquée à une fonction $f$ continue sur $[a\,;\,b]$ telle que $f(a)$ et $f(b)$ soient de signes contraires, que fait-on à chaque étape ?`, type: "qcm", options: [r`On calcule $f(a)+f(b)$ puis on divise par $2$.`, r`On partage l'intervalle en deux en son milieu et on conserve le demi-intervalle où $f$ change de signe.`, r`On calcule la dérivée $f'$ pour déterminer le signe de $f$.`, r`On conserve toujours le demi-intervalle de droite.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier milieu en dichotomie`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$. Quelle valeur de $m$ calcule-t-on à la première étape ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Choix du demi-intervalle`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,4]$, telle que $f(0)=-1$ et $f(4)=5$. Après une première étape de dichotomie, on calcule $m=2$ et $f(2)=3$. Le nouveau intervalle contenant la solution est-il $[2\,;\,4]$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Longueur de l'intervalle après n étapes`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$ telle que $f(a)$ et $f(b)$ soient de signes contraires. Après $n$ étapes de dichotomie, l'intervalle obtenu a pour longueur $\dfrac{b-a}{2^n}$. Pour $[a\,;\,b]=[0\,;\,1]$, exprimer cette longueur en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/2^n", variable: "n" }, difficulty: 1 },
    { title: r`Nouvel intervalle après une étape`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[1\,;\,2]$ par $f(x)=x^2-2$. On calcule $m=1{,}5$ et $f(1{,}5)=0{,}25>0$, tandis que $f(1)=-1<0$. Quel est le nouvel intervalle contenant la solution ?`, type: "qcm", options: [r`$[1\,;\,1{,}5]$`, r`$[1{,}5\,;\,2]$`, r`$[1\,;\,2]$`, r`$[1{,}25\,;\,1{,}75]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deuxième milieu en dichotomie`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$. Après la première étape, on a $m=0{,}5$ et $f(0{,}5)=-0{,}375<0$, donc le nouvel intervalle est $[0{,}5\,;\,1]$. Quelle valeur de $m$ calcule-t-on à la deuxième étape ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Propriétés de la méthode de dichotomie`, prompt: r`Parmi les affirmations suivantes sur la méthode de dichotomie appliquée à une fonction $f$ continue sur $[a\,;\,b]$ avec $f(a)$ et $f(b)$ de signes contraires, lesquelles sont vraies ?`, type: "multi", options: [r`Elle nécessite que $f$ soit continue sur $[a\,;\,b]$ et que $f(a)$ et $f(b)$ soient de signes contraires.`, r`À chaque étape, on divise la longueur de l'intervalle par $2$.`, r`Après $n$ étapes, la longueur de l'intervalle est $\dfrac{b-a}{n}$.`, r`Si $f(m)=0$ au milieu $m$ d'une étape, alors $m$ est une solution exacte et on peut s'arrêter.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Milieu de la deuxième étape`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[1\,;\,2]$ par $f(x)=x^2-2$. Après une première étape, l'intervalle obtenu est $[1\,;\,1{,}5]$. Exprimer le milieu $m$ calculé à la deuxième étape sous forme de fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "5/4", variable: "x" }, difficulty: 2 },
    { title: r`Borne inférieure après trois étapes`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$. Après trois étapes, l'intervalle obtenu est $[0{,}625\,;\,0{,}75]$. Donner la borne inférieure de cet intervalle.`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 3 },
    { title: r`Nombre d'étapes pour une précision de 10⁻²`, prompt: r`Pour garantir une précision de $10^{-2}$ sur $[0\,;\,1]$, combien d'étapes au minimum faut-il choisir dans la méthode de dichotomie ?`, type: "qcm", options: [r`$6$ étapes, car $2^6=64$`, r`$7$ étapes, car $2^6=64<100\le128=2^7$`, r`$9$ étapes, car $2^9=512$`, r`$100$ étapes, car il faut diviser la longueur de l'intervalle par $100$ une étape à la fois.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Lecture de l'intervalle obtenu`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$, dont l'équation $f(x)=0$ admet une unique solution $\alpha$. Après trois étapes, l'intervalle obtenu est $[0{,}625\,;\,0{,}75]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La solution $\alpha$ appartient à $[0{,}625\,;\,0{,}75]$.`, r`La longueur de cet intervalle est $\dfrac18$.`, r`On a $f(0{,}625)<0$ et $f(0{,}75)>0$.`, r`La solution $\alpha$ est nécessairement égale au milieu $0{,}6875$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Milieu de la troisième étape`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$. Après une étape, l'intervalle est $[0{,}5\,;\,1]$ ; après deux étapes, il est $[0{,}5\,;\,0{,}75]$. Exprimer le milieu calculé à la troisième étape sous forme de fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "5/8", variable: "x" }, difficulty: 3 },
    { title: r`Borne supérieure après quatre étapes`, prompt: r`On applique la méthode de dichotomie à la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+x-1$. Après quatre étapes, on obtient l'intervalle $[0{,}625\,;\,0{,}6875]$. Donner la borne supérieure de cet intervalle.`, type: "numeric", answer: { type: "numeric", value: 0.6875 }, difficulty: 4 },
    { title: r`Précision de 10⁻² par dichotomie`, prompt: r`On souhaite encadrer la solution $\alpha$ de l'équation $x^3+x-1=0$ dans $[0\,;\,1]$ par la méthode de dichotomie, avec une amplitude finale inférieure ou égale à $10^{-2}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Il suffit de $6$ étapes car $2^6=64$ et $64<100$.`, r`Il faut exactement $100$ étapes car la longueur initiale de l'intervalle est $1$.`, r`Il faut au moins $8$ étapes car $2^7=128$ ne suffit pas.`, r`Il faut $7$ étapes car après $n$ étapes la longueur vaut $\dfrac{1}{2^n}$ et $2^6=64<100\le128=2^7$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Suivi de la racine dans les demi-intervalles`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,1]$, telle que $f(0)=-2$ et $f(1)=3$. On note $\alpha$ l'unique solution de $f(x)=0$ dans $[0\,;\,1]$ et on l'approche par dichotomie. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\alpha\in]0\,;\,1[$.`, r`Après une étape, le milieu testé est $m=0{,}5$.`, r`Si $f(0{,}5)>0$, alors $\alpha\in]0\,;\,0{,}5[$.`, r`Après $n$ étapes, l'intervalle obtenu a pour longueur $\dfrac{1}{n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'étapes pour une précision de 10⁻⁶`, prompt: r`On encadre par dichotomie une racine située dans $[0\,;\,1]$ et on veut obtenir un intervalle de largeur inférieure ou égale à $10^{-6}$. Combien d'étapes au minimum faut-il prévoir ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Majoration de l'erreur au milieu de l'intervalle`, prompt: r`Soit $f$ continue et strictement croissante sur $[0\,;\,1]$, avec $f(0)<0<f(1)$. On note $\alpha$ l'unique solution de $f(x)=0$ dans $[0\,;\,1]$. Après $n$ étapes de dichotomie, l'intervalle obtenu est $[a_n\,;\,b_n]$ et on pose $m_n=\dfrac{a_n+b_n}{2}$. Quelle inégalité est toujours vraie ?`, type: "qcm", options: [r`$|\alpha-m_n|=\dfrac{1}{2^{n+1}}$ pour tout $n$.`, r`$|\alpha-m_n|\le\dfrac{1}{2^{n+1}}$.`, r`$|\alpha-m_n|\le\dfrac{1}{n}$.`, r`$|\alpha-m_n|\ge\dfrac{1}{2^{n+1}}$ pour tout $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Sens du changement de signe`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,1]$, telle que $f(0)=-1$ et $f(1)=2$. Après une étape de dichotomie, on calcule $f(0{,}5)=-0{,}2$. Le nouvel intervalle contenant la solution est-il $[0{,}5\,;\,1]$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse : localisation de la racine de x cube plus 3x moins 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+3x-1$. On admet que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$. On applique la méthode de dichotomie sur $[0\,;\,1]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $\mathbb{R}$ et $0{,}3<\alpha<0{,}4$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $0{,}2<\alpha<0{,}3$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $0{,}3<\alpha<0{,}4$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ et $0{,}4<\alpha<0{,}5$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Borne supérieure après quatre étapes pour x cube plus 3x moins 1`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+3x-1$. On applique la méthode de dichotomie sur $[0\,;\,1]$ pour approcher l'unique solution $\alpha$ de $f(x)=0$. Après quatre étapes, on obtient un intervalle $[a\,;\,b]$. Donner la valeur de $b$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 6 },
  ],
  "tle-continuite-newton-s0": [
    { title: r`Courbe remplacée par sa tangente`, prompt: r`Dans la méthode de Newton, pour approcher une solution de $f(x)=0$, on remplace localement la courbe de $f$ au voisinage de $x_n$ par :`, type: "qcm", options: [r`la tangente à la courbe au point d'abscisse $x_n$`, r`la sécante passant par les deux points d'abscisses $x_{n-1}$ et $x_n$`, r`la droite verticale d'équation $x=x_n$`, r`la droite horizontale d'équation $y=f(x_n)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Première itération de Newton pour x carré moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et $x_0=1$. En appliquant la formule de Newton $x_1=x_0-\dfrac{f(x_0)}{f'(x_0)}$, calculer $x_1$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Tangente horizontale`, prompt: r`Dans la méthode de Newton, si $f'(x_n)=0$, la tangente à la courbe au point d'abscisse $x_n$ est horizontale. Cette tangente coupe-t-elle l'axe des abscisses ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Formule de Newton pour x carré moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$. En utilisant la formule de Newton, exprimer $x_{n+1}$ en fonction de $x_n$ (on notera $x$ la valeur de $x_n$ dans l'expression demandée).`, type: "expression", answer: { type: "expression", expected: "x-(x^2-2)/(2*x)", variable: "x" }, difficulty: 1 },
    { title: r`Équation de la tangente en x zéro égale 1`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$. Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $x_0=1$ ?`, type: "qcm", options: [r`$y=x-2$`, r`$y=2x-1$`, r`$y=2x-3$`, r`$y=-2x+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Itération depuis x zéro égale 1,5`, prompt: r`On reprend $f(x)=x^2-2$ et on choisit cette fois $x_0=1{,}5$. En appliquant la formule de Newton, donner $x_1$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.417, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Deux premières itérations pour x carré moins 2`, prompt: r`On applique la méthode de Newton à $f(x)=x^2-2$ avec $x_0=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x_1=\dfrac32$`, r`$x_2=\dfrac{17}{12}$`, r`$x_1=1$`, r`$x_2=\dfrac32$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Intersection de la tangente avec l'axe des abscisses`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-5$. On choisit $x_0=2$. La tangente à la courbe de $f$ au point d'abscisse $2$ coupe l'axe des abscisses au point d'abscisse $x_1$. Donner la valeur exacte de $x_1$ sous forme de fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "9/4", variable: "x" }, difficulty: 2 },
    { title: r`Deux itérations pour x cube moins 2`, prompt: r`On applique la méthode de Newton à $f(x)=x^3-2$ avec $x_0=2$. Calculer $x_1$, puis $x_2$. Donner $x_2$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.296, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Retrouver la formule de Newton`, prompt: r`La tangente à la courbe de $f$ au point $A_n\bigl(x_n\,;\,f(x_n)\bigr)$ a pour équation $y=f(x_n)+f'(x_n)(x-x_n)$, avec $f'(x_n)\ne0$. En résolvant $y=0$, quelle expression obtient-on pour $x_{n+1}$ ?`, type: "qcm", options: [r`$x_{n+1}=x_n+\dfrac{f(x_n)}{f'(x_n)}$`, r`$x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$`, r`$x_{n+1}=\dfrac{f(x_n)}{f'(x_n)}$`, r`$x_{n+1}=x_n-\dfrac{f'(x_n)}{f(x_n)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Tangentes et itérations pour x carré moins 2`, prompt: r`On considère $f(x)=x^2-2$ et la méthode de Newton. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Avec $x_0=2$, on a $x_1=\dfrac32$.`, r`Avec $x_0=1$, on a $x_1=\dfrac32$.`, r`La tangente en $x_0=2$ a pour équation $y=4x-6$.`, r`Quel que soit $x_0\ne0$, la suite $(x_n)$ converge vers $\sqrt2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation de la tangente en x zéro égale 3`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$. Donner l'expression de l'équation de la tangente à la courbe de $f$ au point d'abscisse $x_0=3$, sous la forme $y=ax+b$ ; on donnera l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "6*x-11", variable: "x" }, difficulty: 3 },
    { title: r`Troisième itération pour x cube moins 2`, prompt: r`On applique la méthode de Newton à $f(x)=x^3-2$ avec $x_0=1{,}5$. Donner $x_2$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.261, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Vitesse de convergence de la suite de Newton`, prompt: r`On considère $f(x)=x^2-2$ et la suite de Newton définie par $x_0=1$ et $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$x_1=\dfrac32$ et $x_2=\dfrac{17}{12}$, avec $x_0<\sqrt2<x_2<x_1$.`, r`$x_1=\dfrac32$ et $x_2=\dfrac{17}{12}$, avec $x_0<x_1<x_2<\sqrt2$.`, r`$x_1=\dfrac{17}{12}$ et $x_2=\dfrac32$, avec $x_0<\sqrt2<x_2<x_1$.`, r`La suite $(x_n)$ ne converge pas car $f(1)\ne0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Point de départ x zéro égale 2`, prompt: r`On considère $f(x)=x^2-2$ et la suite de Newton de terme initial $x_0=2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x_1=\dfrac32$.`, r`La tangente en $A_0$ a pour équation $y=4x-6$.`, r`$x_2=\dfrac{17}{12}$.`, r`La suite $(x_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Position de x deux par rapport à racine de 2`, prompt: r`En partant de $x_0=3$, la méthode de Newton appliquée à $f(x)=x^2-2$ donne $x_2=\dfrac{193}{132}$. Comparer $x_2$ et $\sqrt2$ : la valeur $x_2$ est-elle supérieure ou inférieure à $\sqrt2$ ?`, type: "short", answer: { type: "short", accepted: ["superieur"] }, difficulty: 4 },
    { title: r`Newton pour x cube plus x moins 1`, prompt: r`On applique la méthode de Newton à $f(x)=x^3+x-1$ avec $x_0=1$. Donner $x_2$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.686, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Estimation de l'erreur par convergence quadratique`, prompt: r`Soit $f(x)=x^2-2$ et $x_0=1$. On note $e_n=\lvert x_n-\sqrt2\rvert$. On donne $e_2\approx2{,}5\times10^{-3}$ et on admet que $e_{n+1}\approx0{,}35\,e_n^2$ pour $n$ assez grand. Quelle valeur approche le mieux $e_3$ ?`, type: "qcm", options: [r`$8{,}8\times10^{-4}$`, r`$2{,}2\times10^{-3}$`, r`$2{,}2\times10^{-6}$`, r`$6{,}3\times10^{-6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Tangente en A un pour x carré moins 2`, prompt: r`Soit $f(x)=x^2-2$ et $x_0=1$. La tangente à la courbe au point $A_1$ d'abscisse $x_1=\dfrac32$ a pour équation $y=3x-\dfrac{17}{4}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Elle coupe l'axe des abscisses en $x_2=\dfrac{17}{12}$ et $x_2<\sqrt2$.`, r`Elle coupe l'axe des abscisses en $x_2=\dfrac{17}{12}$ et $x_2>\sqrt2$.`, r`Elle coupe l'axe des abscisses en $x_2=\dfrac43$.`, r`Elle ne coupe pas l'axe des abscisses car $f'\left(\dfrac32\right)\ne0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Nombre d'itérations pour atteindre 10 puissance moins 6`, prompt: r`On considère $f(x)=x^2-2$ et la suite de Newton définie par $x_0=1$ et $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. Combien d'itérations au minimum faut-il pour que $\lvert x_n-\sqrt2\rvert<10^{-6}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-continuite-newton-s1": [
    { title: r`Dérivée de la fonction d'itération en la racine`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$ et $\alpha$ une racine simple de $f$ ($f(\alpha)=0$ et $f'(\alpha)\ne0$). On pose $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Que vaut $\varphi'(\alpha)$ ?`, type: "qcm", options: [r`$\varphi'(\alpha)=1$`, r`$\varphi'(\alpha)=0$`, r`$\varphi'(\alpha)=f'(\alpha)$`, r`$\varphi'(\alpha)=-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient de convergence pour racine de 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et $\alpha=\sqrt2$. Calculer le coefficient $C=\dfrac{f''(\alpha)}{2f'(\alpha)}$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.354, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Convergence lorsque phi prime s'annule`, prompt: r`Soit $\varphi$ une fonction dérivable et $\alpha$ un point fixe tel que $\varphi'(\alpha)=0$. La convergence de la suite définie par $x_{n+1}=\varphi(x_n)$ est alors dite ... (donner l'adjectif).`, type: "short", answer: { type: "short", accepted: ["quadratique"] }, difficulty: 1 },
    { title: r`Fonction d'itération pour x cube moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$. On pose $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Exprimer $\varphi(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x-(x^3-2)/(3*x^2)", variable: "x" }, difficulty: 1 },
    { title: r`Forme simplifiée de la fonction d'itération`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Quelle est l'expression simplifiée de $\varphi(x)$ pour $x\ne0$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}\left(x-\dfrac{2}{x}\right)$`, r`$x+\dfrac{2}{x}$`, r`$\dfrac{1}{2}\left(x+\dfrac{2}{x}\right)$`, r`$\dfrac{x^2+2}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur de phi prime en 1`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Calculer $\varphi'(1)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Propriétés de la fonction d'itération de Newton`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$, $\alpha$ une racine simple de $f$, et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\varphi(\alpha)=\alpha$.`, r`$\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$.`, r`$\varphi'(\alpha)=0$.`, r`$\varphi'(x)=\dfrac{f'(x)f''(x)}{(f(x))^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de phi pour x cube moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$ et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. En utilisant la formule $\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$, donner l'expression simplifiée de $\varphi'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*(x^3-2)/(3*x^3)", variable: "x" }, difficulty: 2 },
    { title: r`Estimation de l'erreur suivante`, prompt: r`Pour $f(x)=x^2-2$ et $\alpha=\sqrt2$, on a $e_{n+1}\approx C\,e_n^2$ avec $C=\dfrac{1}{2\sqrt2}$. Si $e_n=10^{-2}$, alors $e_{n+1}\approx k\times10^{-5}$ : donner la valeur de $k$ arrondie à $10^{-1}$ près.`, type: "numeric", answer: { type: "numeric", value: 3.5, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Rapport entre deux erreurs successives`, prompt: r`On applique la méthode de Newton à $f(x)=x^2-2$ avec $x_0=1$. On note $e_n=\lvert x_n-\sqrt2\rvert$ ; on a $e_1\approx8{,}6\times10^{-2}$ et $e_2\approx2{,}5\times10^{-3}$. Que vaut environ le rapport $\dfrac{e_2}{e_1^2}$ ?`, type: "qcm", options: [r`$3{,}5$`, r`$0{,}035$`, r`$0{,}35$`, r`$1{,}15$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Convergence quadratique de la méthode de Newton`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$, $\alpha\in I$ une racine simple de $f$, et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\varphi(\alpha)=\alpha$.`, r`$\varphi'(\alpha)=0$.`, r`La convergence de $x_{n+1}=\varphi(x_n)$ est quadratique quand $x_n$ est proche de $\alpha$.`, r`L'erreur vérifie $e_{n+1}\approx C\,e_n$ avec $C=\dfrac{f''(\alpha)}{2f'(\alpha)}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient exact pour racine de 2`, prompt: r`Pour $f(x)=x^2-2$ et $\alpha=\sqrt2$, calculer $f'(\alpha)$ et $f''(\alpha)$, puis donner la valeur exacte du coefficient $C=\dfrac{f''(\alpha)}{2f'(\alpha)}$.`, type: "expression", answer: { type: "expression", expected: "sqrt(2)/4", variable: "x" }, difficulty: 3 },
    { title: r`Coefficient de convergence pour racine cubique de 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$ et $\alpha=\sqrt[3]{2}$ la racine réelle de $f$. Calculer le coefficient $C=\dfrac{f''(\alpha)}{2f'(\alpha)}$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.794, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Évolution des erreurs de Newton`, prompt: r`On considère $f(x)=x^2-2$ et la suite de Newton partant de $x_0=1$. On note $e_n=\lvert x_n-\sqrt2\rvert$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$e_2\approx2{,}5\times10^{-3}$ et $e_3\approx2{,}1\times10^{-6}$.`, r`$e_2\approx2{,}5\times10^{-3}$ et $e_3\approx1{,}2\times10^{-3}$.`, r`$e_2\approx8{,}6\times10^{-2}$ et $e_3\approx2{,}5\times10^{-3}$.`, r`$e_2\approx2{,}1\times10^{-6}$ et $e_3\approx4\times10^{-12}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Développement asymptotique de l'erreur`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$ contenant $\alpha$, racine simple de $f$, et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$.`, r`$\varphi'(\alpha)=0$.`, r`Au voisinage de $\alpha$, $x_{n+1}-\alpha\approx\dfrac{f''(\alpha)}{2f'(\alpha)}(x_n-\alpha)^2$.`, r`La convergence quadratique est valable pour tout choix de $x_0$ dans $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient de convergence pour x cube moins x moins 1`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-x-1$ et $\alpha$ son unique racine réelle ($\alpha\approx1{,}3247$). Calculer $C=\dfrac{f''(\alpha)}{2f'(\alpha)}$ et donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.93, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Prévision de l'erreur suivante`, prompt: r`On approche $\sqrt2$ par la méthode de Newton avec $x_0=1$. Après trois itérations, l'erreur vaut $e_3\approx2{,}1\times10^{-6}$ et l'on admet que $e_{n+1}\approx0{,}354\,e_n^2$. Quelle valeur approche le mieux $e_4$ ?`, type: "qcm", options: [r`$1{,}6\times10^{-12}$`, r`$7{,}4\times10^{-13}$`, r`$4{,}4\times10^{-12}$`, r`$1{,}6\times10^{-9}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Une itération supplémentaire suffit-elle ?`, prompt: r`On approche $\sqrt2$ par la méthode de Newton avec $x_0=1$. Après quatre itérations, l'erreur vaut $e_4\approx1{,}6\times10^{-12}$ et l'on admet que $e_{n+1}\approx0{,}354\,e_n^2$. L'erreur $e_5$ est-elle inférieure à $10^{-15}$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la convergence quadratique`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$, $\alpha$ une racine simple de $f$, et $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. On note $e_n=x_n-\alpha$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$ et $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n$.`, r`$\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$ et $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$.`, r`$\varphi'(x)=\dfrac{f'(x)f''(x)}{(f(x))^2}$ et $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$.`, r`$\varphi'(\alpha)=1$ et la convergence est linéaire.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Deux itérations pour x cube moins 2x moins 5`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2x-5$. On applique la méthode de Newton avec $x_0=2$. Donner $x_2$ arrondi à $10^{-4}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.0946, tolerance: 0.00005 }, difficulty: 6 },
  ],
  "tle-continuite-newton-s2": [
    { title: r`Remplacement de la tangente par une sécante`, prompt: r`Dans la méthode de la sécante, on remplace la tangente utilisée par Newton par :`, type: "qcm", options: [r`la sécante passant par les deux points précédents de la courbe`, r`la tangente au point d'abscisse $x_{n-1}$`, r`la droite verticale d'équation $x=x_n$`, r`la droite horizontale d'équation $y=f(x_n)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deuxième itéré de la sécante pour x carré moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$. On applique la méthode de la sécante avec $x_0=1$ et $x_1=2$. Calculer $x_2$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.333, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Utilisation de la dérivée par la sécante`, prompt: r`La méthode de la sécante nécessite-t-elle de connaître l'expression de $f'$, la dérivée de $f$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Équation de la sécante passant par deux points`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$. Donner l'équation de la sécante à la courbe de $f$ passant par les points d'abscisses $1$ et $2$, sous la forme $y=ax+b$ ; on donnera l'expression de $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x-4", variable: "x" }, difficulty: 1 },
    { title: r`Formule de récurrence de la méthode de la sécante`, prompt: r`Pour deux valeurs initiales distinctes $x_0$ et $x_1$ telles que $f(x_0)\ne f(x_1)$, quelle est la formule de récurrence de la méthode de la sécante ?`, type: "qcm", options: [r`$x_{n+1}=x_n+\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$`, r`$x_{n+1}=x_n-\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$`, r`$x_{n+1}=x_n-\dfrac{f'(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$`, r`$x_{n+1}=x_{n-1}-\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Troisième itéré de la sécante pour x carré moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et la suite de la sécante définie par $x_0=1$ et $x_1=2$. Calculer $x_3$.`, type: "numeric", answer: { type: "numeric", value: 1.4 }, difficulty: 2 },
    { title: r`Quatrième itéré de la sécante pour x carré moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ et la suite de la sécante définie par $x_0=1$ et $x_1=2$. Calculer $x_4$ et donner sa valeur arrondie à $10^{-4}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.4146, tolerance: 0.00005 }, difficulty: 2 },
    { title: r`Propriétés de la méthode de la sécante`, prompt: r`Concernant la méthode de la sécante, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle nécessite deux valeurs initiales distinctes.`, r`Elle remplace $f'(x_n)$ par le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$.`, r`Elle exige de connaître l'expression de $f'$.`, r`Si $f(x_n)=f(x_{n-1})$, la formule usuelle ne s'applique pas car le dénominateur est nul.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Sécante pour x cube moins 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$. On applique la méthode de la sécante avec $x_0=1$ et $x_1=2$. Calculer $x_2$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.143, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Ordre de convergence de la méthode de la sécante`, prompt: r`Lorsqu'elle converge, la méthode de la sécante a un ordre de convergence égal à :`, type: "qcm", options: [r`$1$`, r`$\dfrac32$`, r`$\dfrac{1+\sqrt5}{2}\approx1{,}618$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparaison de Newton et de la sécante`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Lorsqu'elle converge, la méthode de Newton est d'ordre $2$.`, r`La méthode de la sécante n'utilise pas l'expression de $f'$.`, r`La méthode de la sécante converge pour tout choix de deux points de départ distincts.`, r`Lorsqu'elle converge, la méthode de la sécante est plus rapide que la dichotomie.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Deuxième itéré de la sécante pour x carré moins 5`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-5$. On applique la méthode de la sécante avec $x_0=2$ et $x_1=3$. Calculer $x_2$ et donner sa valeur exacte sous forme de fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "11/5", variable: "x" }, difficulty: 3 },
    { title: r`Itérés successifs de la sécante pour racine de 2`, prompt: r`On applique la méthode de la sécante à $f(x)=x^2-2$ avec $x_0=1$ et $x_1=2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$x_3=\dfrac75$, $x_4=\dfrac{58}{41}$ et $x_4>\sqrt2$.`, r`$x_3=\dfrac75$, $x_4=\dfrac{58}{41}$ et $x_3>\sqrt2$.`, r`$x_3=\dfrac75$, $x_4=\dfrac{17}{12}$ et $x_4>\sqrt2$.`, r`$x_3=\dfrac{10}{7}$, $x_4=\dfrac{58}{41}$ et $x_4>\sqrt2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trois itérations de la sécante pour x carré moins 3`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-3$. On applique la méthode de la sécante avec $x_0=1$ et $x_1=2$. Calculer $x_3$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.727, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Limites de la méthode de la sécante`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f(x_n)=f(x_{n-1})$, la formule de la sécante fait intervenir une division par zéro.`, r`La méthode de la sécante peut diverger.`, r`La convergence de la sécante est garantie dès que $f$ change de signe sur $[x_0\,;\,x_1]$.`, r`La méthode de la sécante est une approximation de Newton où $f'(x_n)$ est remplacé par un taux d'accroissement.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Troisième itéré de la sécante pour x carré moins 5`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-5$. On applique la méthode de la sécante avec $x_0=2$ et $x_1=3$. Calculer $x_3$ et donner sa valeur exacte sous forme de fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "29/13", variable: "x" }, difficulty: 4 },
    { title: r`Troisième itéré de la sécante pour racine cubique de 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$. On applique la méthode de la sécante avec $x_0=1$ et $x_1=2$. Calculer $x_3$ et donner sa valeur arrondie à $10^{-4}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.2097, tolerance: 0.00005 }, difficulty: 5 },
    { title: r`Ordre de convergence et décimales exactes`, prompt: r`Lorsqu'elle converge, la méthode de la sécante vérifie $e_{n+1}\approx C\,e_n^{r}$ avec $r=\dfrac{1+\sqrt5}{2}\approx1{,}618$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Asymptotiquement, le nombre de décimales exactes est multiplié par environ $1{,}618$ à chaque itération.`, r`La méthode de Newton, d'ordre $2$, est asymptotiquement plus rapide que la sécante.`, r`La dichotomie est d'ordre $1$ : elle gagne environ $0{,}3$ chiffre décimal par étape.`, r`La méthode de la sécante est asymptotiquement plus lente que la dichotomie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Synthèse sur la sécante appliquée à racine de 2`, prompt: r`On applique la méthode de la sécante à $f(x)=x^2-2$ avec $x_0=1$ et $x_1=2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$x_2=\dfrac43$ et $x_3=\dfrac75$, et la suite converge vers $\sqrt2$.`, r`$x_2=\dfrac32$ et $x_3=\dfrac{17}{12}$, et la suite converge vers $\sqrt2$.`, r`$x_2=\dfrac43$ et $x_3=\dfrac75$, mais la suite converge vers $-\sqrt2$.`, r`La suite ne peut pas converger car $f(1)<0<f(2)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Quatrième itéré de la sécante pour racine cubique de 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2$. On applique la méthode de la sécante avec $x_0=1$ et $x_1=2$. Calculer $x_4$ et donner sa valeur arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.265, tolerance: 0.0005 }, difficulty: 6 },
  ],
  "tle-continuite-newton-s3": [
    { title: r`Hypothèses de la dichotomie`, prompt: r`Quelles hypothèses suffisent pour appliquer la méthode de la dichotomie à une fonction $f$ sur un intervalle $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$`, r`$f$ est dérivable sur $[a\,;\,b]$ et $f'(x)\ne0$ sur $[a\,;\,b]$`, r`$f$ est deux fois dérivable sur $[a\,;\,b]$ et $f'(a)\ne0$`, r`$f(a)$ et $f(b)$ sont de même signe et $f$ est croissante`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Convergence globale de la méthode de Newton`, prompt: r`La méthode de Newton converge-t-elle pour tout choix de la valeur initiale $x_0$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Longueur après dix étapes de dichotomie`, prompt: r`On applique la méthode de la dichotomie sur un intervalle $[a_0\,;\,b_0]$ de longueur $1$. Quelle est la longueur de l'intervalle $[a_{10}\,;\,b_{10}]$ après $10$ étapes ? Donner la valeur arrondie à $10^{-4}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.001, tolerance: 0.00005 }, difficulty: 1 },
    { title: r`Majoration de l'erreur par le résidu`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ sur $[1\,;\,2]$. On a $\lvert f'(x)\rvert\ge m=2$ sur $[1\,;\,2]$. En notant $x$ le résidu $\lvert f(x_n)\rvert$, exprimer la majoration $\dfrac{\lvert f(x_n)\rvert}{m}$ de l'erreur $\lvert x_n-\sqrt2\rvert$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x/2", variable: "x" }, difficulty: 1 },
    { title: r`Vitesse de convergence de la dichotomie`, prompt: r`Quelle affirmation décrit la convergence de la méthode de la dichotomie ?`, type: "qcm", options: [r`Elle est quadratique : le nombre de décimales exactes double à chaque étape.`, r`Elle est d'ordre $\dfrac{1+\sqrt5}{2}\approx1{,}618$.`, r`Elle est linéaire : chaque étape divise la longueur de l'intervalle par $2$.`, r`Elle n'est pas garantie lorsque $f$ change de signe sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre d'étapes pour atteindre 10 puissance moins 3`, prompt: r`On applique la méthode de la dichotomie sur l'intervalle $[1\,;\,2]$. Combien d'étapes au minimum faut-il pour que la longueur de l'intervalle soit inférieure ou égale à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Hypothèses des trois méthodes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La dichotomie n'utilise que le signe de $f$ et la continuité.`, r`La méthode de Newton utilise $f$ et $f'$.`, r`La méthode de la sécante nécessite deux valeurs de départ.`, r`Les trois méthodes convergent pour tout choix des valeurs initiales.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Cycle de Newton pour x cube moins 2x plus 2`, prompt: r`On applique la méthode de Newton à $f(x)=x^3-2x+2$ avec $x_0=0$. On obtient $x_1=1$. Que vaut $x_2$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Majoration numérique de l'erreur`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ sur $[1\,;\,2]$, avec $\lvert f'(x)\rvert\ge m=2$ sur cet intervalle. Si $\lvert f(x_n)\rvert\le5\times10^{-7}$, la majoration $\dfrac{\lvert f(x_n)\rvert}{m}$ de l'erreur $\lvert x_n-\sqrt2\rvert$ s'écrit $k\times10^{-7}$. Donner la valeur de $k$.`, type: "numeric", answer: { type: "numeric", value: 2.5, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Portée du critère sur le pas`, prompt: r`À propos du critère d'arrêt sur le pas $\lvert x_{n+1}-x_n\rvert\le\varepsilon$, quelle affirmation est vraie ?`, type: "qcm", options: [r`Il garantit toujours $\lvert x_n-\alpha\rvert\le\varepsilon$ pour toute suite convergente.`, r`Il est simple, mais ne contrôle l'erreur que si la convergence est rapide et régulière.`, r`Il est équivalent au critère sur le résidu $\lvert f(x_n)\rvert\le\varepsilon'$.`, r`Il ne s'applique qu'à la méthode de la dichotomie.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Critères d'arrêt et rigueur`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le critère $\lvert f(x_n)\rvert\le\varepsilon'$ devient rigoureux si $\lvert f'\rvert\ge m>0$ sur un intervalle contenant $x_n$ et $\alpha$.`, r`Avec $\lvert f'\rvert\ge m>0$, l'inégalité des accroissements finis donne $\lvert x_n-\alpha\rvert\le\dfrac{\lvert f(x_n)\rvert}{m}$.`, r`Le critère sur le pas $\lvert x_{n+1}-x_n\rvert\le\varepsilon$ garantit une erreur inférieure à $\varepsilon$ sans aucune hypothèse.`, r`Des arrondis prématurés des itérés peuvent fausser la convergence.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Longueur de l'intervalle après n dichotomies`, prompt: r`On applique la méthode de la dichotomie à partir de l'intervalle $[1\,;\,2]$, de longueur $1$. Exprimer la longueur $L_n$ de l'intervalle obtenu après $n$ étapes en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/2^n", variable: "n" }, difficulty: 3 },
    { title: r`Échec de Newton par oscillation`, prompt: r`On considère $f(x)=x^3-2x+2$ et la suite de Newton définie par $x_0=0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$x_1=-1$ et $x_2=0$, la suite alterne $-1$ et $0$.`, r`$x_1=1$ et $x_2=2$, la suite converge vers une racine.`, r`L'algorithme s'arrête dès la première étape car $f'(0)=0$.`, r`$x_1=1$ et $x_2=0$, la suite alterne $0$ et $1$ et ne converge pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre d'étapes pour atteindre 10 puissance moins 6`, prompt: r`On applique la méthode de la dichotomie sur l'intervalle $[1\,;\,2]$. Combien d'étapes au minimum faut-il pour que la longueur de l'intervalle soit inférieure ou égale à $10^{-6}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Encadrement garanti et convergence locale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La dichotomie fournit un encadrement garanti de la racine.`, r`La méthode de Newton peut osciller si $x_0$ est mal choisi.`, r`La méthode de la sécante nécessite de connaître $f'$ mais une seule valeur initiale.`, r`La méthode de la sécante partage avec Newton la rapidité locale mais pas la garantie globale.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Fonction d'itération de Newton pour x cube moins 2x plus 2`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-2x+2$. On pose $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. Exprimer $\varphi(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x-(x^3-2*x+2)/(3*x^2-2)", variable: "x" }, difficulty: 4 },
    { title: r`Comparaison des trois méthodes`, prompt: r`On compare la dichotomie, la méthode de Newton et la méthode de la sécante pour approcher une racine simple $\alpha$ d'une fonction $f$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La méthode de Newton converge quadratiquement même si $f'(\alpha)=0$ ou si $x_0$ est très éloigné de $\alpha$.`, r`La dichotomie converge linéairement, Newton quadratiquement au voisinage de $\alpha$, et la sécante avec un ordre d'environ $1{,}618$ lorsqu'elle converge.`, r`La méthode de la sécante est asymptotiquement plus lente que la dichotomie.`, r`La dichotomie exige la connaissance de $f'$ et de deux points de départ.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Majoration de l'erreur à partir du résidu`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^2-2$ sur $[1\,;\,2]$, avec $\lvert f'(x)\rvert\ge m=2$. On donne $\lvert f(x_4)\rvert\approx4{,}5\times10^{-12}$. La majoration $\lvert x_4-\sqrt2\rvert\le\dfrac{\lvert f(x_4)\rvert}{2}$ vaut environ $k\times10^{-12}$. Donner $k$ arrondi à $0{,}1$ près.`, type: "numeric", answer: { type: "numeric", value: 2.3, tolerance: 0.1 }, difficulty: 5 },
    { title: r`Critère sur le résidu et minoration de la dérivée`, prompt: r`Pour approcher une racine $\alpha$ d'une fonction $f$ deux fois dérivable sur $[a\,;\,b]$, avec $f(\alpha)=0$, $f'(\alpha)\ne0$ et $\lvert f'(x)\rvert\ge m>0$ sur $[a\,;\,b]$, quelle affirmation est vraie ?`, type: "qcm", options: [r`Le critère $\lvert x_{n+1}-x_n\rvert\le\varepsilon$ garantit toujours $\lvert x_n-\alpha\rvert\le\varepsilon$.`, r`Le critère $\lvert f(x_n)\rvert\le\varepsilon'$ est rigoureux sans aucune hypothèse sur $f'$.`, r`Le critère $\lvert f(x_n)\rvert\le\varepsilon'$ donne $\lvert x_n-\alpha\rvert\le\dfrac{\varepsilon'}{m}$, tandis que le critère sur le pas ne contrôle l'erreur que si la convergence est rapide et régulière.`, r`La méthode de Newton converge pour tout $x_0\in[a\,;\,b]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Dichotomie contre Newton : écart du nombre d'étapes`, prompt: r`Pour obtenir une erreur inférieure à $10^{-6}$ à partir d'un intervalle de longueur $1$, la dichotomie nécessite $N_D$ étapes. La méthode de Newton, partant d'une erreur $e_0=10^{-1}$ telle que $e_{n+1}\approx0{,}5\,e_n^2$, nécessite $N_N$ itérations pour obtenir une erreur inférieure à $10^{-6}$. Calculer $N_D-N_N$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 6 },
  ],
  "tle-continuite-p10-s5": [
    { title: r`Caractérisation séquentielle de la continuité`, prompt: r`Soit $f$ définie sur un intervalle contenant $a$. Quelle affirmation caractérise la continuité de $f$ en $a$ ?`, type: "qcm", options: [r`Pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to0$.`, r`Il existe une suite $(x_n)$ telle que $x_n\to a$ et $f(x_n)\to f(a)$.`, r`Pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$.`, r`Pour toute suite $(x_n)$ telle que $f(x_n)\to f(a)$, on a $x_n\to a$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Continuité d'un polynôme en $2$`, prompt: r`On pose $f(x)=3x^2-2x+1$. En utilisant la continuité des polynômes, déterminer $f(2)$, qui est aussi $\lim_{x\to2}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Suite convergente et fonction continue`, prompt: r`Vrai ou faux : si $f$ est continue en $a$ et si $(x_n)$ est une suite telle que $x_n\to a$, alors $f(x_n)\to f(a)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Image de la suite $1/n$ par $\sqrt{x+1}$`, prompt: r`On pose $x_n=\dfrac1n$ pour $n\ge1$ et $f(x)=\sqrt{x+1}$. Déterminer $\lim_{n\to+\infty}f(x_n)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Continuité en $0$ et prolongement`, prompt: r`Parmi les fonctions suivantes, lesquelles sont continues en $0$ avec la valeur indiquée en $0$ ?`, type: "multi", options: [r`$f(x)=x\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f(0)=0$`, r`$f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f(0)=0$`, r`$f(x)=\lvert x\rvert$`, r`$f(x)=\dfrac1x$ pour $x\neq0$ et $f(0)=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Fonction indicatrice des rationnels`, prompt: r`On définit $f(x)=1$ si $x$ est rationnel et $f(x)=0$ si $x$ est irrationnel. Que peut-on affirmer sur la continuité de $f$ ?`, type: "qcm", options: [r`$f$ est continue en $0$ seulement.`, r`$f$ n'est continue en aucun point.`, r`$f$ est continue en tout point.`, r`$f$ est continue en $1$ seulement.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Prolongement de $x^2\sin(1/x)$ en $0$`, prompt: r`On pose $f(x)=x^2\sin\left(\dfrac1x\right)$ pour $x\neq0$. Quelle valeur faut-il donner à $f(0)$ pour que $f$ soit continue en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Discontinuité et suite témoin`, prompt: r`Vrai ou faux : si $f$ est discontinue en $a$, alors il existe une suite $(x_n)$ telle que $x_n\to a$ et $f(x_n)$ ne tende pas vers $f(a)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Image de $x_n=1+1/n$ par $2x+3$`, prompt: r`On pose $x_n=1+\dfrac1n$ et $f(x)=2x+3$. Déterminer $\lim_{n\to+\infty}f(x_n)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Équivalences séquentielles de la continuité`, prompt: r`Parmi les affirmations suivantes portant sur $f$ définie au voisinage de $a$, lesquelles sont vraies ?`, type: "multi", options: [r`Si pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$, alors $f$ est continue en $a$.`, r`Si $f$ est continue en $a$, alors pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$.`, r`Pour montrer que $f$ est discontinue en $a$, il suffit de trouver une suite $(x_n)$ telle que $x_n\to a$ et $f(x_n)\to f(a)$.`, r`Pour montrer que $f$ est discontinue en $a$, il suffit de trouver une suite $(x_n)$ telle que $x_n\to a$ et $f(x_n)$ ne tende pas vers $f(a)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Discontinuité d'une fraction rationnelle prolongée`, prompt: r`On pose $f(x)=\dfrac{x^2-1}{x-1}$ pour $x\neq1$ et $f(1)=1$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est continue en $1$ car $f(1)=1$.`, r`$f$ n'est pas continue en $1$ : pour $x_n=1+\dfrac1n$, on a $f(x_n)=2+\dfrac1n\to2\neq f(1)$.`, r`$f$ n'est pas continue en $1$ car $f$ n'est pas définie en $1$.`, r`$f$ est continue en $1$ car $\lim_{x\to1}f(x)=f(1)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Image de $1/(2n\pi)$ par $\sin(1/x)$`, prompt: r`On pose $x_n=\dfrac1{2n\pi}$ pour $n\ge1$ et $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$. Déterminer $\lim_{n\to+\infty}f(x_n)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Prolongement de $\sin(1/x)$ par $0$`, prompt: r`Vrai ou faux : la fonction définie par $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f(0)=0$ est continue en $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Suites témoins pour $\sin(1/x)$`, prompt: r`On pose $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$. Parmi les suites suivantes, lesquelles peuvent servir à montrer que $f$ n'admet pas de limite en $0$ ?`, type: "multi", options: [r`$x_n=\dfrac1{2n\pi}$`, r`$y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$`, r`$z_n=2n\pi$`, r`$w_n=\dfrac1{2n\pi-\frac{\pi}{2}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Prolongement par continuité en $1$`, prompt: r`On pose $f(x)=\dfrac{\sqrt{x+3}-2}{x-1}$ pour $x\neq1$ et $f(1)=a$. Quelle valeur faut-il donner à $a$ pour que $f$ soit continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Fonction égale à $x$ sur les rationnels`, prompt: r`On définit $f(x)=x$ si $x$ est rationnel et $f(x)=0$ si $x$ est irrationnel. En quels points $f$ est-elle continue ?`, type: "qcm", options: [r`En $0$ seulement`, r`En tout point`, r`En aucun point`, r`En chaque rationnel`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Exposant minimal pour $\lvert x\rvert^\alpha\sin(1/x)$`, prompt: r`Pour un entier naturel $\alpha$, on pose $f_\alpha(x)=\lvert x\rvert^\alpha\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f_\alpha(0)=0$. Quel est le plus petit entier naturel $\alpha$ pour lequel $f_\alpha$ est continue en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Réciproque séquentielle erronée`, prompt: r`Vrai ou faux : si $f$ est continue en $a$ et si une suite $(x_n)$ vérifie $f(x_n)\to f(a)$, alors nécessairement $x_n\to a$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Portée de la caractérisation séquentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour montrer que $f$ est continue en $a$, il suffit de vérifier que $f(a+1/n)\to f(a)$.`, r`Si $f$ est continue en $a$, alors pour toute suite $(x_n)$ tendant vers $a$, on a $f(x_n)\to f(a)$.`, r`S'il existe une suite $(x_n)$ tendant vers $a$ telle que $f(x_n)$ ne tende pas vers $f(a)$, alors $f$ est discontinue en $a$.`, r`Si pour toute suite $(x_n)$ tendant vers $a$, on a $f(x_n)\to f(a)$, alors $f$ est continue en $a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Preuve séquentielle de la continuité de $x\sin(1/x)$`, prompt: r`On pose $f(x)=x\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f(0)=0$. Quelle affirmation justifie rigoureusement la continuité de $f$ en $0$ ?`, type: "qcm", options: [r`Pour toute suite $(x_n)$ telle que $x_n\to0$, on a $\lvert f(x_n)\rvert\le\lvert x_n\rvert\to0=f(0)$, donc $f(x_n)\to f(0)$.`, r`Il suffit de vérifier la propriété pour la suite $x_n=\dfrac1n$.`, r`Comme $\sin\left(\dfrac1{x_n}\right)$ n'a pas de limite, $f(x_n)$ n'a pas de limite.`, r`$f$ n'est pas continue en $0$ car $\sin\left(\dfrac1x\right)$ n'est pas définie en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s6": [
    { title: r`Énoncé de la caractérisation séquentielle`, prompt: r`Soit $f$ définie sur une partie $D$ de $\mathbb{R}$, $a$ adhérent à $D$ et $L\in\mathbb{R}$. Quelle écriture traduit exactement $\lim_{x\to a}f(x)=L$ ?`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=L$ si et seulement s'il existe une suite $(u_n)$ de $D$ telle que $u_n\to a$ et $f(u_n)\to L$`, r`$\lim_{x\to a}f(x)=L$ si et seulement si pour toute suite $(u_n)$ de $D$ telle que $u_n\neq a$ pour tout $n$ et $u_n\to a$, on a $f(u_n)\to L$`, r`$\lim_{x\to a}f(x)=L$ si et seulement si pour toute suite $(u_n)$ de $D$ telle que $u_n\to a$, on a $f(u_n)\to L$`, r`$\lim_{x\to a}f(x)=L$ si et seulement si pour toute suite $(u_n)$ de $D$ telle que $u_n\neq a$ et $u_n\to L$, on a $f(u_n)\to a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Condition $u_n\neq a$`, prompt: r`Dans la caractérisation séquentielle de $\lim_{x\to a}f(x)=L$, demande-t-on que $u_n\neq a$ pour tout $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Image de la suite $1+\frac1n$ par $x^2+1$`, prompt: r`Soit $f(x)=x^2+1$ et $u_n=1+\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Suite associée à $\sin\left(\frac1x\right)$`, prompt: r`Soit $f(x)=\sin\left(\dfrac1x\right)$ pour $x>0$ et $u_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}$ pour $n\ge0$. Que vaut $\lim f(u_n)$ ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie entière de $-\frac1n$`, prompt: r`Soit $f(x)=\lfloor x\rfloor$ et $u_n=-\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Taux d'accroissement déguisé`, prompt: r`Soit $f(x)=\dfrac{x^2-1}{x-1}$ pour $x\neq1$ et $u_n=1+\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Portée de la caractérisation séquentielle`, prompt: r`Soit $f$ une fonction définie sur $D$ et $a$ adhérent à $D$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=L$, alors pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to L$.`, r`Pour prouver que $\lim_{x\to a}f(x)=L$, il suffit de vérifier $f(u_n)\to L$ pour une seule suite $(u_n)$ tendant vers $a$.`, r`Si pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to L$, alors $\lim_{x\to a}f(x)=L$.`, r`Si deux suites $(u_n)$ et $(v_n)$ de $D\setminus\{a\}$ tendent vers $a$ avec $f(u_n)\to L$, $f(v_n)\to L'$ et $L\neq L'$, alors $f$ n'a pas de limite en $a$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Discontinuité de la partie entière`, prompt: r`Soit $f(x)=\lfloor x\rfloor$. Laquelle de ces suites permet de montrer que $f$ n'est pas continue en $0$ ?`, type: "qcm", options: [r`$u_n=\dfrac1n$`, r`$u_n=-\dfrac1n$`, r`$u_n=\dfrac1{n^2}$`, r`$u_n=n^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Existence de la limite de $\sin\left(\frac1x\right)$ en $0$`, prompt: r`La fonction $f$ définie par $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$ admet-elle une limite en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Suite alternée $2+\frac{(-1)^n}{n}$`, prompt: r`Soit $f(x)=x^2$ et $u_n=2+\dfrac{(-1)^n}{n}$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Limite de $x^2\sin\left(\frac1x\right)$ en $0$`, prompt: r`Déterminer $\lim_{x\to0}x^2\sin\left(\dfrac1x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Pourquoi $\sin\left(\frac1x\right)$ n'a pas de limite en $0$`, prompt: r`Pourquoi la fonction $f(x)=\sin\left(\dfrac1x\right)$ n'admet-elle pas de limite en $0$ ?`, type: "qcm", options: [r`parce que $f$ n'est pas définie en $0$`, r`parce que $\sin\left(\dfrac1x\right)$ n'est pas bornée au voisinage de $0$`, r`parce que $\lim_{x\to+\infty}\sin\left(\dfrac1x\right)$ n'existe pas`, r`parce que les suites $u_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}$ et $v_n=\dfrac{1}{-\frac{\pi}{2}+2n\pi}$ tendent vers $0$ et vérifient $f(u_n)=1$ et $f(v_n)=-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite $1/n$ et fonction $\frac{\sin x}{x}$`, prompt: r`Soit $f(x)=\dfrac{\sin x}{x}$ pour $x\neq0$ et $u_n=\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Situations excluant une limite finie`, prompt: r`Soit $f$ une fonction définie sur $D$ et $a$ adhérent à $D$. Lesquelles de ces situations prouvent que $f$ n'admet pas de limite finie en $a$ ?`, type: "multi", options: [r`Il existe une suite $(u_n)$ de $D\setminus\{a\}$ telle que $u_n\to a$ et $f(u_n)\to+\infty$.`, r`Il existe deux suites $(u_n)$ et $(v_n)$ de $D\setminus\{a\}$ telles que $u_n\to a$, $v_n\to a$, $f(u_n)\to1$ et $f(v_n)\to2$.`, r`Il existe une suite $(u_n)$ de $D\setminus\{a\}$ telle que $u_n\to a$ et $f(u_n)$ n'a pas de limite.`, r`Il existe une suite $(u_n)$ de $D\setminus\{a\}$ telle que $u_n\to a$ et $f(u_n)\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite finie de $x\sin\left(\frac1x\right)$ en $0$`, prompt: r`La fonction $f$ définie par $f(x)=x\sin\left(\dfrac1x\right)$ pour $x\neq0$ admet-elle une limite finie en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Construction de la suite par contraposée`, prompt: r`Dans la démonstration de la réciproque de la caractérisation séquentielle par contraposée, on suppose que $\lim_{x\to a}f(x)\neq L$. Comment construit-on la suite $(u_n)$ ?`, type: "qcm", options: [r`On choisit $u_n$ tel que $0<\lvert u_n-a\rvert<\dfrac{1}{n+1}$ et $\lvert f(u_n)-L\rvert\ge\varepsilon$.`, r`On choisit $u_n=a+\dfrac1n$ pour tout $n$.`, r`On choisit $u_n$ tel que $\lvert u_n-a\rvert<\dfrac{1}{n+1}$ et $\lvert f(u_n)-L\rvert<\varepsilon$.`, r`On suppose que $f$ est continue en $a$ et on applique le théorème des valeurs intermédiaires.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil quantifié pour $x^2$ en $1$`, prompt: r`Soit $f(x)=x^2$ et $u_n=1+\dfrac1n$ pour $n\ge1$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert f(u_n)-1\rvert<\dfrac{1}{100}$ ?`, type: "numeric", answer: { type: "numeric", value: 201 }, difficulty: 5 },
    { title: r`Limite en $0$ de $f(x)=x$ ou $-x$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x$ si $x\in\mathbb{Q}$ et $f(x)=-x$ si $x\notin\mathbb{Q}$. Déterminer $\lim_{x\to0}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Limite en $0$ de l'indicatrice des rationnels`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=1$ si $x\in\mathbb{Q}$ et $f(x)=0$ si $x\notin\mathbb{Q}$. La fonction $f$ admet-elle une limite en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Caractérisation séquentielle de la limite $+\infty$`, prompt: r`Soit $f$ définie sur $D$ et $a$ adhérent à $D$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=+\infty$, alors pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to+\infty$.`, r`Si pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to+\infty$, alors $\lim_{x\to a}f(x)=+\infty$.`, r`Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ est définie en $a$.`, r`Si $f(u_n)\to+\infty$ pour une seule suite $(u_n)$ tendant vers $a$, alors $\lim_{x\to a}f(x)=+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s7": [
    { title: r`Caractérisation séquentielle de la continuité`, prompt: r`Soit $f$ une fonction définie sur une partie $D$ de $\mathbb{R}$ et $a\in D$. Quelle écriture traduit exactement la continuité de $f$ en $a$ ?`, type: "qcm", options: [r`$f$ est continue en $a$ si et seulement si pour toute suite $(u_n)$ du domaine de $f$ telle que $u_n\to a$, on a $f(u_n)\to f(a)$.`, r`$f$ est continue en $a$ si et seulement s'il existe une suite $(u_n)$ du domaine de $f$ telle que $u_n\to a$ et $f(u_n)\to f(a)$.`, r`$f$ est continue en $a$ si et seulement si pour toute suite $(u_n)$ du domaine de $f$ telle que $f(u_n)\to f(a)$, on a $u_n\to a$.`, r`$f$ est continue en $a$ si et seulement si pour toute suite $(u_n)$ du domaine de $f$ telle que $u_n\neq a$ et $u_n\to a$, on a $f(u_n)\neq f(a)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Continuité et convergence des images`, prompt: r`Soit $f$ continue en $a$ et $(u_n)$ une suite du domaine de $f$ telle que $u_n\to a$. Peut-on affirmer que $f(u_n)\to f(a)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite $2+\frac1n$ par un polynôme`, prompt: r`Soit $f(x)=x^2+3x$ et $u_n=2+\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Ce que prouve une seule suite`, prompt: r`Soit $f(x)=\lfloor x\rfloor$ et $u_n=\dfrac1n$ pour $n\ge1$. Que permet de conclure le calcul $f(u_n)\to f(0)$ ?`, type: "qcm", options: [r`que $f$ est continue en $0$`, r`que $f$ est discontinue en $0$`, r`seulement que $f(u_n)\to f(0)$ pour cette suite, pas la continuité de $f$ en $0$`, r`que $f$ n'a pas de limite en $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Racine carrée de $\frac1{n^2}$`, prompt: r`Soit $f(x)=\sqrt{x}$ pour $x\ge0$ et $u_n=\dfrac1{n^2}$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Sinus de $\frac\pi6+\frac1n$`, prompt: r`Soit $f(x)=\sin x$ et $u_n=\dfrac\pi6+\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Équivalence séquentielle de la continuité`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$, alors pour toute suite $(u_n)$ du domaine tendant vers $a$, $f(u_n)\to f(a)$.`, r`Si pour toute suite $(u_n)$ du domaine tendant vers $a$, $f(u_n)\to f(a)$, alors $f$ est continue en $a$.`, r`Pour montrer que $f$ est continue en $a$, il suffit de trouver une suite $(u_n)$ tendant vers $a$ telle que $f(u_n)\to f(a)$.`, r`Si $g$ est continue en $a$ et $f$ est continue en $g(a)$, alors $f\circ g$ est continue en $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Continuité de $x\sin\left(\frac1x\right)$ en $0$`, prompt: r`Soit $f$ définie par $f(0)=0$ et $f(x)=x\sin\left(\dfrac1x\right)$ pour $x\neq0$. Pourquoi $f$ est-elle continue en $0$ ?`, type: "qcm", options: [r`non car $\sin\left(\dfrac1x\right)$ n'a pas de limite en $0$`, r`oui car $\left\lvert x\sin\left(\dfrac1x\right)\right\rvert\le\lvert x\rvert$ et $\lvert x\rvert\to0=f(0)$`, r`non car $f$ n'est pas définie en $0$`, r`oui car toute suite $(u_n)$ tendant vers $0$ vérifie $f(u_n)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Continuité de la partie entière en $0$`, prompt: r`La fonction $f$ définie par $f(x)=\lfloor x\rfloor$ est-elle continue en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Cosinus de $\pi-\frac1n$`, prompt: r`Soit $f(x)=\cos x$ et $u_n=\pi-\dfrac1n$ pour $n\ge1$. Que vaut $\lim f(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Limite de $x^2\lfloor\frac1x\rfloor$ en $0$`, prompt: r`Déterminer $\lim_{x\to0}x^2\left\lfloor\dfrac1x\right\rfloor$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Composée racine carrée et carré`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to1$. On pose $g(x)=x^2+3$ et $f(x)=\sqrt{x}$. Vers quel réel la suite $(f\circ g)(u_n)$ converge-t-elle ?`, type: "qcm", options: [r`vers $1$`, r`vers $4$`, r`on ne peut rien dire`, r`vers $2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Continuité en $0$ de $x^2$ ou $-x^2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\in\mathbb{Q}$ et $f(x)=-x^2$ si $x\notin\mathbb{Q}$. La fonction $f$ est-elle continue en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Continuité en $0$ de fonctions usuelles`, prompt: r`Lesquelles de ces fonctions sont continues en $0$ ?`, type: "multi", options: [r`$x\mapsto x\sin\left(\dfrac1x\right)$ prolongée par $f(0)=0$`, r`$x\mapsto \lfloor x\rfloor$`, r`$x\mapsto x^2\sin\left(\dfrac1x\right)$ prolongée par $f(0)=0$`, r`la fonction qui vaut $1$ sur $\mathbb{Q}$ et $0$ sur $\mathbb{R}\setminus\mathbb{Q}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Composée $(f\circ g)(u_n)$`, prompt: r`Soit $u_n=4+\dfrac1n$ pour $n\ge1$. On pose $g(x)=\sqrt{x}$ et $f(x)=x^2+1$. Que vaut $\lim (f\circ g)(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Affirmation fausse sur la continuité`, prompt: r`Soit $f$ une fonction continue en $a$. Laquelle de ces affirmations est fausse ?`, type: "qcm", options: [r`Pour toute suite $(u_n)$ du domaine tendant vers $a$, $f(u_n)\to f(a)$.`, r`Si $(u_n)$ est une suite du domaine tendant vers $a$, alors la suite $(f(u_n))$ est bornée.`, r`Si $(u_n)$ est une suite du domaine telle que $u_n\to a$ et $u_n\neq a$, alors $f(u_n)\neq f(a)$ pour tout $n$.`, r`Si $(u_n)$ et $(v_n)$ sont des suites du domaine tendant vers $a$, alors $f(u_n)-f(v_n)\to0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Un unique point de continuité`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x$ si $x\in\mathbb{Q}$ et $f(x)=0$ si $x\notin\mathbb{Q}$. En quel réel $a$ la fonction $f$ est-elle continue ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Discontinuité en $1$ de $x^2$ ou $-x^2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\in\mathbb{Q}$ et $f(x)=-x^2$ si $x\notin\mathbb{Q}$. La fonction $f$ est-elle continue en $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Composition et négation de la continuité`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue en $a$ et $g$ est continue en $f(a)$, alors $g\circ f$ est continue en $a$.`, r`Si $f$ et $g$ sont continues en $a$, alors $f+g$ et $fg$ sont continues en $a$.`, r`Si $f\circ g$ est continue en $a$, alors $g$ est continue en $a$ et $f$ est continue en $g(a)$.`, r`Si $f$ n'est pas continue en $a$, alors pour toute suite $(u_n)$ tendant vers $a$, $f(u_n)$ ne tend pas vers $f(a)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Prolongement par continuité en $1$`, prompt: r`Soit $a$ un réel et $f$ définie sur $[-3,+\infty[$ par $f(x)=\dfrac{\sqrt{x+3}-2}{x-1}$ pour $x\neq1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "tle-continuite-p10-s8": [
    { title: r`Propriété fondamentale de $\mathbb{R}$`, prompt: r`Quelle propriété fondamentale de $\mathbb{R}$ est utilisée dans la démonstration du théorème des valeurs intermédiaires par borne supérieure ?`, type: "qcm", options: [r`Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure.`, r`Toute partie non vide de $\mathbb{R}$ possède un plus grand élément.`, r`$\mathbb{R}$ est un ensemble fini.`, r`Toute partie majorée de $\mathbb{R}$ possède un plus grand élément.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Existence de la borne supérieure`, prompt: r`Toute partie non vide et majorée de $\mathbb{R}$ possède-t-elle une borne supérieure ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Borne supérieure de $[0,2[$`, prompt: r`Quel est le plus petit majorant de l'ensemble $A=[0,2[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Borne supérieure de $1-\frac1n$`, prompt: r`Soit $A=\left\{1-\dfrac1n\mid n\ge1\right\}$. Quelle est la borne supérieure de $A$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Borne supérieure dans $\mathbb{Q}$`, prompt: r`L'ensemble des rationnels $q$ tels que $q^2<2$ possède-t-il une borne supérieure dans $\mathbb{Q}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Borne supérieure de $\frac{n}{n+1}$`, prompt: r`Quelle est la borne supérieure de l'ensemble $A=\left\{\dfrac{n}{n+1}\mid n\ge0\right\}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Propriétés de la borne supérieure`, prompt: r`Soit $A$ une partie non vide et majorée de $\mathbb{R}$ et $M=\sup A$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$M$ est un majorant de $A$.`, r`Pour tout réel $m<M$, il existe $a\in A$ tel que $a>m$.`, r`$M$ appartient toujours à $A$.`, r`Si $M\in A$, alors $M$ est le maximum de $A$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Pourquoi l'ensemble $A$ est-il non vide ?`, prompt: r`Dans la démonstration du théorème des valeurs intermédiaires par borne supérieure, on pose $A=\{x\in[a,b]\mid f(x)\le k\}$ après avoir supposé $f(a)\le k\le f(b)$. Pourquoi $A$ est-il non vide ?`, type: "qcm", options: [r`car $b\in A$`, r`car $a\in A$`, r`car $f$ est continue`, r`car $0\in A$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Borne supérieure et racine carrée`, prompt: r`Soit $A=\{x\in[0,3]\mid x^2\le2\}$. La borne supérieure de $A$ vaut-elle $\sqrt2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Carré de la borne supérieure`, prompt: r`Soit $A=\left\{x\in[0,1]\mid x^2<\dfrac12\right\}$. Que vaut $(\sup A)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Borne supérieure d'un ensemble défini par une inéquation`, prompt: r`Soit $A=\{x\in[0,3]\mid x^2-2x\le0\}$. Que vaut $\sup A$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Obtention de $f(c)\le k$`, prompt: r`Dans la démonstration par borne supérieure, comment obtient-on l'inégalité $f(c)\le k$ pour $c=\sup A$ ?`, type: "qcm", options: [r`On applique directement le théorème des valeurs intermédiaires.`, r`On utilise que $c\in A$.`, r`On choisit pour chaque $n$ un $x_n\in A$ tel que $c-\dfrac1n<x_n\le c$, on a $x_n\to c$, puis $f(x_n)\to f(c)$ par continuité et $f(x_n)\le k$.`, r`On utilise que $f$ est croissante.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Borne supérieure de $x^2\le3$`, prompt: r`Soit $A=\{x\in[0,2]\mid x^2\le3\}$. Que vaut $(\sup A)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Borne supérieure dans $\mathbb{R}$ et dans $\mathbb{Q}$`, prompt: r`Soit $A$ une partie non vide et majorée de $\mathbb{R}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Dans $\mathbb{R}$, toute partie non vide et majorée possède une borne supérieure.`, r`Dans $\mathbb{Q}$, toute partie non vide et majorée possède une borne supérieure dans $\mathbb{Q}$.`, r`L'ensemble des rationnels $q$ tels que $q^2<2$ est non vide et majoré dans $\mathbb{Q}$, mais n'a pas de borne supérieure dans $\mathbb{Q}$.`, r`Si $M=\sup A$ et $M\notin A$, il existe une suite d'éléments de $A$ qui tend vers $M$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`La borne supérieure appartient-elle à $A$ ?`, prompt: r`Dans la démonstration du théorème des valeurs intermédiaires par borne supérieure, le réel $c=\sup A$ appartient-il nécessairement à $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Équation $\alpha^2+\alpha=1$`, prompt: r`Soit $A=\{x\in[0,1]\mid x^2+x<1\}$ et $\alpha=\sup A$. Que vaut $\alpha^2+\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Valeur de $f(\sup A)$ pour $x^3+x-1$`, prompt: r`Soit $f(x)=x^3+x-1$ sur $[0,1]$ et $A=\{x\in[0,1]\mid f(x)\le0\}$. Que vaut $f(\sup A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Ensemble majoré dans $\mathbb{Q}$`, prompt: r`L'ensemble des rationnels $q$ tels que $q^2<2$ est-il majoré dans $\mathbb{Q}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Contradiction dans la preuve de $f(c)\ge k$`, prompt: r`Dans la seconde étape de la preuve ($f(c)\ge k$), on suppose $f(c)<k$ et on pose $\varepsilon=k-f(c)>0$. Pourquoi cette hypothèse mène-t-elle à une contradiction ?`, type: "qcm", options: [r`Parce que $f(c)=k$.`, r`Parce que $c=b$ nécessairement.`, r`Parce que $A$ est vide.`, r`La continuité donne $\delta>0$ tel que $f(x)<k$ pour $x\in\,]c,c+\delta[$, donc un $x\in A$ avec $x>c$, ce qui contredit que $c$ majore $A$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Étapes de la démonstration par borne supérieure`, prompt: r`Lesquelles de ces affirmations interviennent dans la démonstration du théorème des valeurs intermédiaires par borne supérieure ?`, type: "multi", options: [r`On considère $A=\{x\in[a,b]\mid f(x)\le k\}$, qui est non vide car $a\in A$ et majoré par $b$.`, r`On pose $c=\sup A$, qui appartient à $[a,b]$, et on choisit $x_n\in A$ avec $c-\dfrac1n<x_n\le c$ pour obtenir $f(c)\le k$.`, r`On suppose $f(c)<k$, on utilise la continuité en $c$ pour trouver $x\in A$ avec $x>c$, ce qui contredit $c=\sup A$.`, r`On utilise le théorème des gendarmes pour montrer directement que $f(c)=k$ sans continuité.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s9": [
    { title: r`Énoncé du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ continue sur $[a,b]$ avec $a<b$, et $k$ compris entre $f(a)$ et $f(b)$. Que peut-on affirmer ?`, type: "qcm", options: [r`il existe $c\in[a,b]$ tel que $f(c)=k$`, r`il existe $c\in\,]a,b[$ tel que $f(c)=k$ dans tous les cas`, r`$f(c)=k$ pour tout $c\in[a,b]$`, r`$f$ n'est pas bornée sur $[a,b]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur intermédiaire entre $1$ et $5$`, prompt: r`Soit $f$ continue sur $[0,2]$ telle que $f(0)=1$ et $f(2)=5$. La valeur $3$ est-elle nécessairement atteinte par $f$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Antécédent de $4$ par $x^2$`, prompt: r`Soit $f(x)=x^2$ sur $[0,3]$. Que vaut l'unique réel $c\in[0,3]$ tel que $f(c)=4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Signes contraires et zéro`, prompt: r`Soit $f$ continue sur $[0,1]$ avec $f(0)=-1$ et $f(1)=1$. Que peut-on affirmer de l'équation $f(x)=0$ ?`, type: "qcm", options: [r`elle n'a aucune solution dans $[0,1]$`, r`elle admet au moins une solution dans $[0,1]$`, r`elle admet exactement une solution dans $[0,1]$ dans tous les cas`, r`elle admet une solution seulement dans $]1,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Antécédent de $4$ par $2x-1$`, prompt: r`Soit $f(x)=2x-1$ sur $[0,3]$. Que vaut l'unique réel $c\in[0,3]$ tel que $f(c)=4$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Antécédent de $2$ par $x^3+x$`, prompt: r`Soit $f(x)=x^3+x$ sur $[0,2]$. Que vaut l'unique réel $c\in[0,2]$ tel que $f(c)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Conséquences du TVI`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$ et $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c\in[a,b]$ tel que $f(c)=k$.`, r`Si $f$ est continue sur $[a,b]$ et $f(a)f(b)\le0$, alors l'équation $f(x)=0$ admet au moins une solution dans $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$ et $f(a)f(b)<0$, la solution de $f(x)=0$ est unique dans $[a,b]$.`, r`Si $f$ est continue et strictement monotone sur $[a,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Échec du TVI pour $\frac1x$`, prompt: r`Pourquoi le théorème des valeurs intermédiaires ne permet-il pas d'affirmer que la fonction $f(x)=\dfrac1x$ prend la valeur $0$ sur $[-1,1]$ ?`, type: "qcm", options: [r`parce que $f(-1)$ et $f(1)$ ne sont pas de signes contraires`, r`parce que $0$ n'est pas compris entre $f(-1)$ et $f(1)$`, r`parce que $f$ n'est pas continue sur $[-1,1]$ (elle n'est pas définie en $0$)`, r`parce que $f$ est décroissante`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur $3$ hors de l'intervalle des images`, prompt: r`Soit $f$ continue sur $[0,1]$ avec $f(0)=2$ et $f(1)=2$. Le théorème des valeurs intermédiaires permet-il d'affirmer que $f$ prend la valeur $3$ sur $[0,1]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Antécédent de $2$ par $x^2+1$`, prompt: r`Soit $f(x)=x^2+1$ sur $[0,2]$. Que vaut l'unique réel $c\in[0,2]$ tel que $f(c)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Nombre minimal de zéros garantis`, prompt: r`Soit $f$ continue sur $[0,3]$ telle que $f(0)=1$, $f(1)=3$, $f(2)=-1$ et $f(3)=2$. Quel est le nombre minimal de solutions de l'équation $f(x)=0$ que le TVI garantit sur $[0,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur non nécessairement atteinte`, prompt: r`Soit $f$ continue sur $[0,4]$ avec $f(0)=1$ et $f(4)=5$. Laquelle de ces valeurs n'est pas nécessairement atteinte par $f$ sur $[0,4]$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Unicité d'une valeur intermédiaire`, prompt: r`Soit $f$ continue et strictement croissante sur $[0,1]$, avec $f(0)=0$ et $f(1)=1$. Existe-t-il un unique $c\in[0,1]$ tel que $f(c)=\dfrac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur le TVI`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$ et $f(a)f(b)<0$, alors $f$ s'annule au moins une fois sur $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$ et $f(a)f(b)<0$, alors $f$ s'annule exactement une fois sur $[a,b]$.`, r`Si $f$ est continue et strictement croissante sur $[a,b]$, alors pour tout $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$ et $f(a)=f(b)$, alors $f$ est constante sur $[a,b]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Partie entière d'une solution de $x^3+x+1=2$`, prompt: r`Soit $f(x)=x^3+x+1$. On admet que $f$ est strictement croissante sur $\mathbb{R}$. Quelle est la partie entière de l'unique solution de l'équation $f(x)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Valeurs entières garanties par le TVI`, prompt: r`Soit $f$ continue sur $[0,2]$ telle que $f(0)=-3$ et $f(2)=5$. Combien y a-t-il de valeurs entières $k$ pour lesquelles le théorème des valeurs intermédiaires garantit l'existence d'un réel $c\in[0,2]$ tel que $f(c)=k$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Point fixe garanti par le TVI`, prompt: r`Soit $f$ continue sur $[0,1]$ telle que $f(0)=1$ et $f(1)=0$. On pose $g(x)=f(x)-x$. Combien de points fixes de $f$ le théorème des valeurs intermédiaires garantit-il au minimum sur $[0,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Point intermédiaire dans l'intervalle ouvert`, prompt: r`Soit $f$ continue sur $[a,b]$ et $k$ compris entre $f(a)$ et $f(b)$ au sens large. Peut-on toujours trouver $c\in\,]a,b[$ tel que $f(c)=k$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Affirmation vraie sur le TVI`, prompt: r`Soit $f$ continue sur $[a,b]$ avec $a<b$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`Si $f(a)f(b)>0$, alors $f$ ne s'annule pas sur $[a,b]$.`, r`Si $f$ change de signe sur $[a,b]$, alors $f(x)=0$ admet exactement une solution dans $[a,b]$.`, r`Si $f(a)=f(b)$, alors $f$ est constante sur $[a,b]$.`, r`Si $f(a)$ et $f(b)$ sont de signes contraires, alors $f(x)=0$ admet au moins une solution dans $[a,b]$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`TVI, stricte monotonie et valeurs de $k$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$ et $k$ compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution dans $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$, $f(a)=-1$, $f(b)=1$ et $f$ est strictement croissante sur $[a,b]$, alors $f(x)=0$ admet une unique solution dans $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$ et $f(a)=f(b)=0$, alors $f(x)=0$ admet une unique solution dans $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$, $f(a)=1$, $f(b)=2$ et $k=3$, alors le TVI garantit une solution de $f(x)=k$ dans $[a,b]$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s10": [
    { title: r`Image d'un intervalle par une fonction continue`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$. Que peut-on affirmer de l'image $f(I)$ ?`, type: "qcm", options: [r`$f(I)$ est un intervalle.`, r`$f(I)$ est toujours un segment fermé borné.`, r`$f(I)$ est toujours un intervalle ouvert.`, r`$f(I)$ est toujours un singleton.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Image de $[0,3]$ par $2x+1$`, prompt: r`La fonction $f(x)=2x+1$ est continue sur $I=[0,3]$. L'image $f(I)$ est-elle un intervalle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Maximum de l'image de $x^2$ sur $[1,3]$`, prompt: r`Soit $f(x)=x^2$ sur $I=[1,3]$. Que vaut le maximum de l'image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Ensemble qui n'est pas un intervalle`, prompt: r`Parmi ces ensembles, lequel ne peut pas être l'image d'un intervalle par une fonction continue ?`, type: "qcm", options: [r`$[0,1]$`, r`$]0,1[$`, r`$[0,1]\cup[2,3]$`, r`$]-\infty,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Longueur de l'image de $3x-2$`, prompt: r`Soit $f(x)=3x-2$ sur $I=[1,4]$. L'image $f(I)$ est un intervalle $[m,M]$. Que vaut la longueur $M-m$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Image de $]0,+\infty[$ par l'inverse`, prompt: r`Soit $f(x)=\dfrac1x$ sur $I=]0,+\infty[$. Quelle est l'image $f(I)$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]0,+\infty[$`, r`$[0,+\infty[$`, r`$\mathbb{R}\setminus\{0\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés de l'image d'un intervalle`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`L'image d'un intervalle par une fonction continue est un intervalle.`, r`L'image d'un intervalle fermé borné par une fonction continue est un intervalle fermé borné.`, r`L'image d'un intervalle ouvert par une fonction continue est toujours un intervalle ouvert.`, r`Si $f$ est continue sur $I$, alors $f(I)$ contient tout segment dont les extrémités appartiennent à $f(I)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Longueur de l'image de $x^2-2x$`, prompt: r`Soit $f(x)=x^2-2x$ sur $I=[-1,3]$. Quelle est la longueur de l'image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Image de $]-2,2[$ par $x^2$`, prompt: r`Soit $f(x)=x^2$ sur $I=]-2,2[$. L'image $f(I)$ est-elle un intervalle ouvert ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Longueur de l'image de $\sqrt{x+1}$`, prompt: r`Soit $f(x)=\sqrt{x+1}$ sur $I=[0,8]$. Quelle est la longueur de l'image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Image de $[-2,1]$ par $x^2$`, prompt: r`Soit $f(x)=x^2$ sur $I=[-2,1]$. Quelle est l'image $f(I)$ ?`, type: "qcm", options: [r`$[-2,1]$`, r`$[0,4]$`, r`$[1,4]$`, r`$[0,1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les images d'intervalles`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$, alors $f([a,b])$ est un intervalle fermé borné.`, r`Si $f$ est continue sur $]a,b[$, alors $f(]a,b[)$ est nécessairement borné.`, r`Si $f$ est continue sur un intervalle $I$ et $y_1,y_2\in f(I)$ avec $y_1<y_2$, alors tout $y\in[y_1,y_2]$ appartient à $f(I)$.`, r`L'image d'un intervalle par une fonction discontinue peut ne pas être un intervalle.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Longueur de l'image de $x+\dfrac4x$`, prompt: r`Soit $f(x)=x+\dfrac4x$ sur $I=[1,4]$. Quelle est la longueur de l'image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Image de $]-1,2[$ par $x^2$`, prompt: r`Soit $f(x)=x^2$ sur $I=]-1,2[$. Quelle est l'image $f(I)$ ?`, type: "qcm", options: [r`$[0,4]$`, r`$]0,4[$`, r`$]-1,4[$`, r`$[0,4[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur de l'image de $\lvert x-1\rvert+\lvert x+1\rvert$`, prompt: r`Soit $f(x)=\lvert x-1\rvert+\lvert x+1\rvert$ sur $I=[-2,2]$. Quelle est la longueur de l'image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Longueur maximale de l'image d'un trinôme paramétré`, prompt: r`Soit $m\in[0,1]$ et $f_m(x)=x^2-2mx+1$ sur $I=[0,2]$. On note $L(m)$ la longueur de l'image $f_m(I)$. Quelle est la valeur maximale de $L(m)$ sur $[0,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Continuité et image non intervalle`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`L'image de $[0,2]$ par la fonction $f$ définie par $f(x)=0$ si $x<1$ et $f(x)=2$ si $x\ge1$ n'est pas un intervalle.`, r`L'image d'un intervalle par une fonction continue est toujours un intervalle fermé.`, r`Si $f$ est continue sur un intervalle $I$ et si $f(I)$ est un singleton, alors $f$ est constante sur $I$.`, r`Si $f$ est continue sur $[a,b]$ et si $f(a)=f(b)$, alors $f([a,b])=\{f(a)\}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Point fixe d'une fonction dont l'image est $[0,1]$`, prompt: r`Soit $f$ continue sur $[0,1]$ telle que $f([0,1])=[0,1]$. Existe-t-il nécessairement un réel $c\in[0,1]$ tel que $f(c)=c$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Longueur de l'image d'une fonction bornée`, prompt: r`Soit $f$ continue sur $[0,2]$, telle que $0\le f(x)\le4$ pour tout $x\in[0,2]$, $f(0)=0$, $f(1)=4$ et $f(2)=3$. Quelle est la longueur de l'intervalle $f([0,2])$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Image ouverte d'un intervalle ouvert`, prompt: r`Soit $f$ continue et strictement croissante sur $[0,1]$. L'image $f(]0,1[)$ est-elle nécessairement un intervalle ouvert ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s11": [
    { title: r`Principe de la dichotomie`, prompt: r`Dans la construction de la dichotomie, on part de $[a_0,b_0]=[a,b]$ avec $f(a_0)f(b_0)\le0$. Que fait-on à chaque étape pour obtenir $[a_{n+1},b_{n+1}]$ ?`, type: "qcm", options: [r`On garde la moitié de gauche $[a_n,\frac{a_n+b_n}{2}]$ sans condition.`, r`On garde une moitié dont le produit des images des extrémités est négatif ou nul.`, r`On divise l'intervalle en trois parties égales.`, r`On remplace $[a_n,b_n]$ par $[f(a_n),f(b_n)]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Monotonie de la suite $(a_n)$`, prompt: r`Dans la construction de la dichotomie, la suite $(a_n)$ est-elle croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Largeur après une étape`, prompt: r`On part de $[a_0,b_0]=[0,4]$. Quelle est la largeur $b_1-a_1$ après une étape ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Limite de la largeur $b_n-a_n$`, prompt: r`Dans la dichotomie, quelle est la limite de $b_n-a_n$ lorsque $n\to+\infty$ ?`, type: "qcm", options: [r`$b-a$`, r`$0$`, r`$+\infty$`, r`$\dfrac{b-a}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Largeur après trois étapes`, prompt: r`On part de $[a_0,b_0]=[1,9]$. Que vaut $b_3-a_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Convergence de la suite $(a_n)$`, prompt: r`Dans la construction de la dichotomie, la suite $(a_n)$ est croissante et majorée par $b_0$. Que peut-on en déduire ?`, type: "qcm", options: [r`Elle est croissante et non majorée.`, r`Elle est constante.`, r`Elle diverge vers $+\infty$.`, r`Elle converge.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés des suites de la dichotomie`, prompt: r`Dans la construction de la dichotomie, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$(a_n)$ est croissante.`, r`$(b_n)$ est croissante.`, r`Pour tout $n$, $a_n\le b_n$ et $b_n-a_n=\dfrac{b-a}{2^n}$.`, r`Les suites $(a_n)$ et $(b_n)$ convergent vers la même limite.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Largeur à la quatrième étape`, prompt: r`On part de $[a_0,b_0]=[0,1]$. Que vaut $b_4-a_4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 2 },
    { title: r`Passage à la limite du produit des images`, prompt: r`Soit $f$ continue en $\alpha$, avec $f(a_n)f(b_n)\le0$ pour tout $n$, $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$. A-t-on nécessairement $f(\alpha)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Racine de $x^3-1$ par dichotomie`, prompt: r`On applique la dichotomie à $f(x)=x^3-1$ sur $[0,2]$. La limite de la construction est notée $\alpha$. Que vaut $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Justification de $f(\alpha)=0$`, prompt: r`Pourquoi la limite $\alpha$ de la dichotomie vérifie-t-elle $f(\alpha)=0$ ?`, type: "qcm", options: [r`Parce que $\alpha$ est le milieu de $[a_0,b_0]$.`, r`Parce que $(a_n)$ est croissante.`, r`Parce que $f(a_n)f(b_n)\le0$ pour tout $n$, $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$, donc $f(\alpha)^2\le0$, d'où $f(\alpha)=0$.`, r`Parce que $b_n-a_n\to0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calcul de $m_3$ pour $x^2-2$`, prompt: r`On applique la dichotomie à $f(x)=x^2-2$ sur $[1,2]$, en conservant à chaque étape la moitié où $f$ change de signe. On note $m_n=\dfrac{a_n+b_n}{2}$. Que vaut $m_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1.4375 }, difficulty: 3 },
    { title: r`Encadrement et erreur du milieu`, prompt: r`Dans la construction de la dichotomie, $\alpha$ est la limite commune de $(a_n)$ et $(b_n)$, et $m_n=\dfrac{a_n+b_n}{2}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n$, $a_n\le\alpha\le b_n$.`, r`Pour tout $n$, $\lvert\alpha-m_n\rvert\le\dfrac{b-a}{2^{n+1}}$.`, r`Pour tout $n$, $\lvert a_n-\alpha\rvert\le\dfrac{b-a}{2^n}$.`, r`L'erreur $\lvert\alpha-m_n\rvert$ est toujours exactement égale à $\dfrac{b-a}{2^{n+1}}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'étapes pour $10^{-2}$`, prompt: r`On part de $[a_0,b_0]=[0,1]$. Quel est le nombre minimal d'étapes $n$ pour que $b_n-a_n\le10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Unicité de la racine par stricte monotonie`, prompt: r`Soit $f$ continue et strictement monotone sur $[a,b]$, avec $f(a)f(b)\le0$. La limite $\alpha$ de la dichotomie est-elle l'unique solution de $f(x)=0$ sur $[a,b]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Nombre minimal d'étapes pour $10^{-4}$`, prompt: r`On part de $[a_0,b_0]=[0,3]$. Quel est le nombre minimal d'étapes $n$ pour que $b_n-a_n\le10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Calcul de $m_4$ pour $x^3-x-1$`, prompt: r`On applique la dichotomie à $f(x)=x^3-x-1$ sur $[1,2]$, en conservant à chaque étape la moitié où $f$ change de signe. On note $m_n=\dfrac{a_n+b_n}{2}$. Que vaut $m_4$ ?`, type: "numeric", answer: { type: "numeric", value: 1.34375 }, difficulty: 5 },
    { title: r`Coût logarithmique de la dichotomie`, prompt: r`Pour atteindre une précision $10^{-p}$ sur un intervalle de longueur $b-a$, quel nombre d'étapes $n$ suffit-il de choisir ?`, type: "qcm", options: [r`$n=\left\lceil p\log_2 10+\log_2(b-a)\right\rceil$`, r`$n=\left\lceil p\ln 10+\ln(b-a)\right\rceil$`, r`$n=p(b-a)$`, r`$n=\left\lceil\dfrac{10^p}{b-a}\right\rceil$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Limite, choix des moitiés et stricte monotonie`, prompt: r`Lesquelles de ces affirmations sur la dichotomie sont vraies ?`, type: "multi", options: [r`Si $f(a)f(b)=0$, la limite $\alpha$ de la dichotomie peut dépendre des choix de moitiés effectués.`, r`Si $f$ est continue et strictement monotone sur $[a,b]$ avec $f(a)f(b)\le0$, alors la limite $\alpha$ est l'unique solution de $f(x)=0$ sur $[a,b]$.`, r`La convergence de la dichotomie vers $\alpha$ utilise la continuité de $f$ en $\alpha$ pour obtenir $f(\alpha)=0$.`, r`La largeur $b_n-a_n$ décroît géométriquement de raison $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Unicité du zéro dans chaque intervalle`, prompt: r`Soit $f$ continue sur $[a,b]$ avec $f(a)f(b)<0$. La construction de la dichotomie garantit-elle que chaque intervalle $[a_n,b_n]$ contient un unique zéro de $f$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s12": [
    { title: r`Réciproque d'une fonction strictement croissante`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur un intervalle $I$, et soit $J=f(I)$. La fonction $f$ réalise une bijection de $I$ sur $J$. Quelle affirmation est vraie pour $f^{-1}$ ?`, type: "qcm", options: [r`$f^{-1}$ est continue et strictement croissante sur $J$.`, r`$f^{-1}$ est continue et strictement décroissante sur $J$.`, r`$f^{-1}$ est continue mais non monotone sur $J$.`, r`$f^{-1}$ n'est définie que sur $I$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $f^{-1}(7)$ pour une fonction affine`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=2x+1$. La fonction $f$ est continue et strictement croissante sur $\mathbb{R}$. Calculer $f^{-1}(7)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Réciproque d'une fonction strictement décroissante`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur un intervalle $I$, et soit $J=f(I)$. On note $g=f^{-1}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$g$ est continue et strictement croissante sur $J$.`, r`$g$ est continue et strictement décroissante sur $J$.`, r`$g$ est continue mais non monotone sur $J$.`, r`$g$ est strictement décroissante mais pas nécessairement continue sur $J$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Réciproque de la fonction carré sur les positifs`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=x^2$. Elle est continue et strictement croissante sur cet intervalle. Calculer $f^{-1}(25)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Réciproque de la racine carrée`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}$ est la fonction réciproque de la fonction $g(x)=x^2$ sur $[0\,;\,+\infty[$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Résolution de $x^2+2x=8$ sur les positifs`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=x^2+2x$. On admet que $f$ est continue et strictement croissante sur cet intervalle. Calculer $f^{-1}(8)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Intervalle de bijection pour la fonction carré`, prompt: r`Parmi les intervalles suivants, lequel est un intervalle $I$ tel que la fonction $f(x)=x^2$ réalise une bijection de $I$ sur $f(I)$, avec une fonction réciproque continue sur $f(I)$ ?`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$\mathbb{R}$`, r`$[-1\,;\,0]$`, r`$[-1\,;\,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Expression de la réciproque de $\sqrt{x-1}$`, prompt: r`Soit $f$ définie sur $[1\,;\,+\infty[$ par $f(x)=\sqrt{x-1}$. Elle est continue et strictement croissante sur cet intervalle. Donner l'expression de $f^{-1}(x)$ pour $x\in[0\,;\,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "x^2+1", variable: "x" }, difficulty: 2 },
    { title: r`Réciproque d'une fonction homographique`, prompt: r`Soit $f$ définie sur $]1\,;\,+\infty[$ par $f(x)=\dfrac{1}{x-1}$. La fonction $f$ est continue et strictement décroissante sur cet intervalle. Calculer $f^{-1}(2)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Propriétés de la réciproque d'une fonction monotone`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue et strictement croissante sur $f(I)$.`, r`Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est continue et strictement décroissante sur $f(I)$.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f$ est une bijection de $I$ sur $f(I)$.`, r`Si $f$ est continue sur $I$ sans être monotone, alors $f$ est une bijection de $I$ sur $f(I)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Unique solution de $x^3+x=10$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+x$. On admet que $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. Quelle est l'unique solution de l'équation $f(x)=10$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$\sqrt{10}$`, r`$\dfrac{10}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Réciproque de $x^3-3x$ sur $[1\,;\,+\infty[$`, prompt: r`Soit $f$ définie sur $[1\,;\,+\infty[$ par $f(x)=x^3-3x$. Montrer que $f$ réalise une bijection de $[1\,;\,+\infty[$ sur $[-2\,;\,+\infty[$, puis calculer $f^{-1}(2)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Rôle de $\eta$ dans la démonstration`, prompt: r`Dans la démonstration de la continuité de $f^{-1}$ en $y_0=f(x_0)$, on choisit $x_1<x_0<x_2$ dans $I$ et on pose $\eta=\min\bigl(f(x_0)-f(x_1),\,f(x_2)-f(x_0)\bigr)$. Pourquoi a-t-on $\eta>0$ ?`, type: "qcm", options: [r`Parce que $f$ est strictement croissante et que $x_1<x_0<x_2$.`, r`Parce que $f$ est seulement continue en $x_0$.`, r`Parce que $f^{-1}$ est continue en $y_0$.`, r`Parce que $x_1$ et $x_2$ appartiennent à $J$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Réciproque d'une fonction homographique croissante`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\dfrac{2x+1}{x+1}$. La fonction $f$ est continue et strictement croissante sur cet intervalle. Donner l'expression de $f^{-1}(x)$ pour $x\in[1\,;\,2[$.`, type: "expression", answer: { type: "expression", expected: "(x-1)/(2-x)", variable: "x" }, difficulty: 4 },
    { title: r`Longueur de l'image réciproque d'un intervalle`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=x^2$. L'image réciproque par $f$ de l'intervalle $[1\,;\,4]$ est un intervalle $[a\,;\,b]$. Calculer $b-a$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Nombre de paramètres entiers pour une solution`, prompt: r`Pour chaque entier $m$, on pose $f_m(x)=x^3-3x+m$ sur $[-1\,;\,1]$. La fonction $f_m$ est continue et strictement décroissante sur $[-1\,;\,1]$. Combien d'entiers $m$ sont tels que l'équation $f_m(x)=0$ admette une solution dans $[-1\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Encadrement de $y$ dans la démonstration`, prompt: r`Soit $f$ continue et strictement croissante sur un intervalle $I$, $y_0=f(x_0)$, et $x_1<x_0<x_2$ dans $I$. On pose $\eta=\min\bigl(f(x_0)-f(x_1),\,f(x_2)-f(x_0)\bigr)$. Si $y$ vérifie $\lvert y-y_0\rvert<\eta$, quel encadrement est vrai ?`, type: "qcm", options: [r`$f(x_0)-\eta<f(x_1)<y<f(x_2)<f(x_0)+\eta$`, r`$f(x_2)\le f(x_0)-\eta<y<f(x_0)+\eta\le f(x_1)$`, r`$f(x_0)-\eta\le f(x_1)<y<f(x_2)\le f(x_0)+\eta$`, r`$f(x_1)\le f(x_0)-\eta<y<f(x_0)+\eta\le f(x_2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Équation $x+\sqrt{x}=6$`, prompt: r`Soit $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=x+\sqrt{x}$. La fonction $f$ est continue et strictement croissante sur cet intervalle. Calculer $f^{-1}(6)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Vrai ou faux sur monotonie et continuité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement croissante sur un intervalle $I$, alors $f$ est une bijection de $I$ sur $f(I)$.`, r`Si $f$ est strictement monotone sur un intervalle $I$, alors $f$ est continue sur $I$.`, r`Si $f$ est continue sur un intervalle $I$ et possède un point fixe dans $I$, alors $f$ est strictement monotone sur $I$.`, r`Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est continue et strictement décroissante sur $f(I)$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
    { title: r`Synthèse sur le théorème de la bijection`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $f^{-1}$ est continue sur $f(I)$ et a le même sens de variation que $f$.`, r`L'image d'un intervalle par une fonction continue est toujours un intervalle.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$.`, r`Une fonction strictement monotone sur un intervalle est nécessairement continue sur cet intervalle.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s13": [
    { title: r`Conséquence de $k\in f(I)$ pour une fonction continue`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$ et soit $k\in f(I)$. Que peut-on affirmer sur l'équation $f(x)=k$ ?`, type: "qcm", options: [r`L'équation $f(x)=k$ admet toujours une unique solution dans $I$.`, r`L'équation $f(x)=k$ n'admet aucune solution dans $I$.`, r`L'équation $f(x)=k$ admet au moins une solution dans $I$.`, r`L'équation $f(x)=k$ admet exactement deux solutions dans $I$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résolution de $x^3+1=9$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+1$ est continue et strictement croissante sur $\mathbb{R}$. Résoudre l'équation $f(x)=9$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nombre de solutions par stricte monotonie`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,2]$, telle que $f(0)=-1$ et $f(2)=3$. Combien de solutions l'équation $f(x)=0$ admet-elle dans $[0\,;\,2]$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résolution de $2x-3=5$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=2x-3$ est continue et strictement croissante sur $\mathbb{R}$. Résoudre l'équation $f(x)=5$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Unicité pour $k\in f(I)$`, prompt: r`Vrai ou faux : si $f$ est continue et strictement monotone sur un intervalle $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ admet une unique solution dans $I$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Unique solution de $x^3+3x=4$`, prompt: r`Justifier que l'équation $x^3+3x=4$ admet une unique solution dans $\mathbb{R}$, puis donner cette solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Condition d'existence d'une solution`, prompt: r`Soit $f$ une fonction définie sur $[a\,;\,b]$. Laquelle des conditions suivantes garantit l'existence d'au moins une solution à l'équation $f(x)=0$ dans $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)>0$.`, r`$f$ est seulement définie sur $[a\,;\,b]$.`, r`$f$ est strictement monotone sur $[a\,;\,b]$ avec $f(a)f(b)>0$.`, r`$f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)\le0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Unique solution de $x^3+x=-10$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+x$ est continue et strictement croissante sur $\mathbb{R}$. Résoudre l'équation $f(x)=-10$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Unicité sans monotonicité`, prompt: r`L'équation $x^2=2$ admet-elle une unique solution dans l'intervalle $[-2\,;\,2]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Lien entre solutions et image`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $I$ et $k\in f(I)$, alors l'équation $f(x)=k$ admet au moins une solution dans $I$.`, r`Si $f(x)=k$ admet une solution dans $I$, alors $k\in f(I)$.`, r`Si $f$ est continue et strictement monotone sur $I$, alors l'équation $f(x)=k$ admet au plus une solution dans $I$.`, r`Si l'équation $f(x)=k$ admet une unique solution dans $I$, alors $f$ est strictement monotone sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3-3x=1$ sur $[-2\,;\,2]$`, prompt: r`Combien de solutions l'équation $x^3-3x=1$ admet-elle dans l'intervalle $[-2\,;\,2]$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Partie entière de la racine de $x^3+x-3=0$`, prompt: r`L'équation $x^3+x-3=0$ admet une unique solution réelle $\alpha$. Quelle est la partie entière de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Paramètre $k$ pour $x^3+x=k$`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+x$. Pour quelles valeurs de $k$ l'équation $f(x)=k$ admet-elle une unique solution dans $\mathbb{R}$ ?`, type: "qcm", options: [r`$k\ge0$`, r`$0\le k\le1$`, r`$k\neq0$`, r`pour tout $k\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Entiers $k$ donnant une solution dans $[-1\,;\,2]$`, prompt: r`Combien d'entiers $k$ sont tels que l'équation $x^3+x=k$ admette une solution dans l'intervalle $[-1\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Unicité de $x^2=m$ sur $[-1\,;\,1]$`, prompt: r`Pour quelles valeurs de $m$ l'équation $x^2=m$ admet-elle une unique solution dans l'intervalle $[-1\,;\,1]$ ?`, type: "qcm", options: [r`$m=0$`, r`$m\ge0$`, r`$0\le m\le1$`, r`$m=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de racines de $x^3-3x+1$`, prompt: r`Combien de solutions réelles l'équation $x^3-3x+1=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Solutions de $x^3-3x+1=3$`, prompt: r`Combien de solutions réelles distinctes l'équation $x^3-3x+1=3$ admet-elle ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Valeurs entières de $m$ pour trois solutions`, prompt: r`Pour combien d'entiers $m$ l'équation $x^3-3x+1=m$ admet-elle exactement trois solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Conditions d'existence et d'unicité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet une unique solution dans $]a\,;\,b[$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)\le0$, alors l'équation $f(x)=0$ admet exactement une solution dans $[a\,;\,b]$.`, r`Si $f$ est strictement monotone sur $[a\,;\,b]$, alors l'équation $f(x)=0$ admet au plus une solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Bilan sur l'unicité et la monotonie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $x^2=4$ admet deux solutions dans $[-3\,;\,3]$ et une seule dans $[0\,;\,3]$.`, r`Une fonction continue sur un intervalle $I$ est toujours strictement monotone sur $I$.`, r`Si $f$ est continue et strictement monotone sur $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ admet exactement une solution dans $I$.`, r`Si l'équation $f(x)=k$ admet une unique solution dans $I$, alors $f$ est nécessairement strictement monotone sur $I$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s14": [
    { title: r`Définition d'un point fixe`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Qu'appelle-t-on point fixe de $f$ ?`, type: "qcm", options: [r`Un réel $x\in I$ tel que $f(x)=x$.`, r`Un réel $x\in I$ tel que $f(x)=0$.`, r`Un réel $x\in I$ tel que $f'(x)=0$.`, r`Un réel $x\in I$ tel que $f(x)=-x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point fixe d'une fonction affine`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=3x-2$. Calculer le point fixe de $f$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Points fixes de $x^2-2$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-2$ admet-elle des points fixes ? Si oui, lesquels ?`, type: "qcm", options: [r`$-1$ et $2$`, r`$1$ et $-2$`, r`$2$ seulement`, r`aucun point fixe`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des points fixes d'un trinôme`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-4x+5$. Calculer la somme des points fixes de $f$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Condition d'invariance et point fixe`, prompt: r`Vrai ou faux : si $f$ est continue sur $[0\,;\,1]$, avec $f(0)=\frac12$ et $f(1)=2$, alors $f$ admet nécessairement un point fixe dans $[0\,;\,1]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Énoncé du théorème du point fixe`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$ et à valeurs dans $[a\,;\,b]$. Que garantit le théorème du point fixe ?`, type: "qcm", options: [r`$f$ est constante sur $[a\,;\,b]$.`, r`Il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=c$.`, r`Il existe un unique réel $c\in[a\,;\,b]$ tel que $f(c)=c$.`, r`$f$ est strictement croissante sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Point fixe de $x\mapsto \frac{x}{2}+1$`, prompt: r`Soit $f$ définie sur $[0\,;\,3]$ par $f(x)=\dfrac{x}{2}+1$. La fonction $f$ envoie bien $[0\,;\,3]$ dans lui-même. Calculer son point fixe.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Points fixes de $x^3$ sur $[0\,;\,1]$`, prompt: r`La fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3$ admet pour point(s) fixe(s) :`, type: "qcm", options: [r`$0$ seulement`, r`$1$ seulement`, r`$0$ et $1$`, r`$\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Troisième terme d'une suite récurrente`, prompt: r`On considère la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n}{2}+1$. Calculer $u_3$.`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 3 },
    { title: r`Propriétés du point fixe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, alors $f$ admet au moins un point fixe dans $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ admet toujours un point fixe dans $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, le point fixe est nécessairement unique.`, r`Un point fixe de $f$ est une solution de l'équation $f(x)-x=0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Point fixe d'une fonction homographique`, prompt: r`Soit $f$ définie sur $]-1\,;\,+\infty[$ par $f(x)=\dfrac{x+2}{x+1}$. Quel est le point fixe de $f$ ?`, type: "qcm", options: [r`$-\sqrt{2}$`, r`$\sqrt{2}$`, r`$2$`, r`aucun point fixe`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Paramètre pour un point fixe unique`, prompt: r`Pour quelle valeur réelle de $m$ la fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x)=x^2-m$ admet-elle exactement un point fixe réel ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Limite d'une suite récurrente quadratique`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=x^2$. On pose $u_0=\frac34$ et $u_{n+1}=f(u_n)$. Quelle est la limite de la suite $(u_n)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\frac12$`, r`$\frac34$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de points fixes et itération`, prompt: r`La fonction $f$ définie sur $[1\,;\,2]$ par $f(x)=\dfrac{x^2+2}{3}$ vérifie $f([1\,;\,2])\subset[1\,;\,2]$. Combien de points fixes $f$ possède-t-elle sur $[1\,;\,2]$ ? Répondre par un nombre en toutes lettres ou en chiffres.`, type: "short", answer: { type: "short", accepted: ["deux", "2"] }, difficulty: 4 },
    { title: r`Point fixe et identité remarquable`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-5x+7$ possède un unique point fixe $c$ dans $[0\,;\,2]$. Calculer $(c-3)^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de points fixes d'un polynôme`, prompt: r`Combien de points fixes réels la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3-3x+3$ possède-t-elle ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite d'une suite bornée`, prompt: r`Soit $f$ définie sur $[1\,;\,2]$ par $f(x)=\dfrac{x^2+2}{3}$. La suite $(u_n)$ est définie par $u_0=\frac32$ et $u_{n+1}=f(u_n)$. Montrer que $(u_n)$ converge et calculer sa limite.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Itérations et hypothèses`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=1-x$ vérifie $f([0\,;\,1])\subset[0\,;\,1]$, mais la suite définie par $u_0=0$ et $u_{n+1}=1-u_n$ ne converge pas.`, r`Si $f$ est continue sur $[a\,;\,b]$, $f([a\,;\,b])\subset[a\,;\,b]$, et si la suite $u_{n+1}=f(u_n)$ converge, alors sa limite est un point fixe de $f$.`, r`La fonction $f(x)=x^2$ vérifie $f([0\,;\,1])\subset[0\,;\,1]$, et la suite $u_{n+1}=u_n^2$ partant de $u_0=\frac12$ converge vers $0$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, la suite $u_{n+1}=f(u_n)$ converge pour toute valeur de $u_0\in[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Entiers donnant trois points fixes`, prompt: r`Pour combien d'entiers $m$ compris entre $-10$ et $10$ la fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x)=x^3-3x+m$ admet-elle exactement trois points fixes réels distincts ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Point fixe et existence globale`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=x^2+1$ n'admet aucun point fixe réel.`, r`La fonction $f(x)=x^3$ admet exactement un point fixe réel.`, r`La fonction $f(x)=2x+1$ admet un unique point fixe réel.`, r`Toute fonction continue sur $\mathbb{R}$ admet au moins un point fixe réel.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s15": [
    { title: r`Signe de $g(x)=f(x)-x$ aux bornes`, prompt: r`Soit $f$ une fonction continue de $[a\,;\,b]$ dans $[a\,;\,b]$, et soit $g(x)=f(x)-x$. Quelles inégalités vérifie nécessairement $g$ aux bornes ?`, type: "qcm", options: [r`$g(a)\ge0$ et $g(b)\le0$`, r`$g(a)\le0$ et $g(b)\ge0$`, r`$g(a)>0$ et $g(b)>0$`, r`$g(a)=0$ et $g(b)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point fixe de $x\mapsto \frac{x}{3}+1$`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(x)=\dfrac{x}{3}+1$. Calculer le point fixe de $f$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Vérifier les hypothèses de Brouwer`, prompt: r`Parmi les fonctions suivantes, laquelle est continue et vérifie $f([0\,;\,1])\subset[0\,;\,1]$ ?`, type: "qcm", options: [r`$f(x)=x+1$`, r`$f(x)=2x$`, r`$f(x)=1-x$`, r`$f(x)=x^2+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Point fixe de $x\mapsto \frac{2x+1}{3}$`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=\dfrac{2x+1}{3}$. Calculer le point fixe de $f$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Point fixe et invariance`, prompt: r`Vrai ou faux : si $f$ est continue sur $[0\,;\,1]$ et possède un point fixe dans $[0\,;\,1]$, alors $f([0\,;\,1])\subset[0\,;\,1]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Nombre de points fixes garanti`, prompt: r`Soit $f$ une fonction continue de $[0\,;\,1]$ dans $[0\,;\,1]$. Combien de points fixes le théorème de Brouwer garantit-il ?`, type: "qcm", options: [r`aucun`, r`au moins un`, r`exactement un`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Point fixe de $x\mapsto \frac{x^2}{2}+\frac12$`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=\dfrac{x^2}{2}+\dfrac12$. Calculer le point fixe de $f$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Point fixe de $x\mapsto 1-x$`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=1-x$. Quel est le point fixe de $f$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`aucun`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Points fixes de $x^3+1$ sur $[0\,;\,1]$`, prompt: r`Combien de points fixes la fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x^3+1$ possède-t-elle dans $[0\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Hypothèses et conclusions du théorème`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, alors l'équation $f(x)=x$ admet au moins une solution dans $[a\,;\,b]$.`, r`L'hypothèse $f([a\,;\,b])\subset[a\,;\,b]$ est indispensable : $f(x)=x+1$ est continue sur $[0\,;\,1]$ et n'a aucun point fixe.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, le point fixe est nécessairement dans $]a\,;\,b[$.`, r`Si $f$ est continue sur $[a\,;\,b]$ avec $f(a)>a$ et $f(b)<b$, alors il existe $c\in]a\,;\,b[$ tel que $f(c)=c$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de points fixes de $x^3-x+1$`, prompt: r`Combien de points fixes la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3-x+1$ possède-t-elle dans $[0\,;\,1]$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Point fixe de $x\mapsto \frac{x^3+2}{3}$`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=\dfrac{x^3+2}{3}$. Le théorème du point fixe assure l'existence d'un point fixe. Calculer ce point fixe.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Points fixes avec extrémités échangées`, prompt: r`Soit $f$ une fonction continue de $[0\,;\,1]$ dans $[0\,;\,1]$ telle que $f(0)=1$ et $f(1)=0$. Que peut-on affirmer sur ses points fixes ?`, type: "qcm", options: [r`Il en existe au moins un dans $]0\,;\,1[$.`, r`Il n'en existe aucun.`, r`Il en existe exactement un.`, r`Il en existe un seulement en $0$ ou en $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Limite d'une suite récurrente`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=2x-x^2$. On considère la suite définie par $u_0=\frac14$ et $u_{n+1}=f(u_n)$. Montrer que $(u_n)$ converge et calculer sa limite.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Signes de $g$ et existence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)=a$, alors $a$ est un point fixe de $f$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)>a$, alors nécessairement $f(b)<b$.`, r`Si $f$ est continue sur $[a\,;\,b]$, $f(a)\ge a$ et $f(b)\le b$, alors $f$ admet un point fixe dans $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, alors $f$ est nécessairement surjective de $[a\,;\,b]$ sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Unicité sous stricte décroissance`, prompt: r`Soit $f$ une fonction continue de $[0\,;\,1]$ dans $[0\,;\,1]$ telle que $f(0)=1$, $f(1)=0$, et telle que $x\mapsto f(x)-x$ soit strictement décroissante sur $[0\,;\,1]$. Combien de points fixes $f$ possède-t-elle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Suite définie par une racine`, prompt: r`La suite $(u_n)$ est définie par $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. Montrer que $(u_n)$ converge et calculer sa limite.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Point fixe d'une composée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et vérifie $f(0)=1$ et $f(1)=0$, alors $f$ admet au moins un point fixe dans $]0\,;\,1[$.`, r`Si $f$ est continue et strictement décroissante de $[0\,;\,1]$ dans $[0\,;\,1]$, alors $f$ admet un unique point fixe dans $[0\,;\,1]$.`, r`Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$, alors $f$ possède un unique point fixe dans $[0\,;\,1]$.`, r`Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et si $f\circ f$ admet un point fixe dans $[0\,;\,1]$, alors $f$ admet un point fixe dans $[0\,;\,1]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Entiers donnant deux points fixes`, prompt: r`Pour combien d'entiers $m$ la fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x)=x^3-3x+m$ admet-elle exactement deux points fixes réels distincts dans $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Limites du théorème de Brouwer`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe une fonction $f$ de $[0\,;\,1]$ dans $[0\,;\,1]$, non continue, sans aucun point fixe.`, r`Toute fonction continue de $]0\,;\,1[$ dans $]0\,;\,1[$ possède un point fixe.`, r`Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et si $f\circ f$ possède un point fixe, alors $f$ possède un point fixe.`, r`Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et vérifie $f(x)>x$ pour tout $x\in[0\,;\,1[$, alors $f(1)=1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s16": [
    { title: r`Définition d'une fonction contractante`, prompt: r`Quelle définition correspond à une fonction $f$ contractante sur un intervalle $[a\,;\,b]$ ?`, type: "qcm", options: [r`Il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in[a\,;\,b]$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$.`, r`Il existe $k>1$ tel que, pour tous $x,y\in[a\,;\,b]$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$.`, r`Pour tous $x,y\in[a\,;\,b]$, on a $\lvert f(x)-f(y)\rvert\le\lvert x-y\rvert$.`, r`$f$ est strictement croissante et il existe $k\in[0\,;\,1[$ tel que $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rapport de contraction d'une affine`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\dfrac{x}{5}+3$. Quel est le rapport de contraction de $f$, c'est-à-dire la plus petite constante $k$ telle que $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ pour tous $x,y$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Contractance de $x\mapsto \frac{2x+1}{3}$`, prompt: r`La fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=\dfrac{2x+1}{3}$ est-elle contractante sur $[0\,;\,1]$ ? Si oui, avec quel rapport ?`, type: "qcm", options: [r`oui, avec le rapport $\frac23$`, r`oui, avec le rapport $\frac13$`, r`non`, r`oui, avec le rapport $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point fixe de $x\mapsto \frac{x}{4}+3$`, prompt: r`Soit $f$ définie sur $[0\,;\,8]$ par $f(x)=\dfrac{x}{4}+3$. Calculer le point fixe de $f$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Continuité d'une contractante`, prompt: r`Vrai ou faux : toute fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ est continue sur $[a\,;\,b]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Majoration de l'erreur d'itération`, prompt: r`Soit $f$ une fonction contractante de rapport $k\in[0\,;\,1[$ sur $[a\,;\,b]$, de point fixe $c$. On définit $u_{n+1}=f(u_n)$ avec $u_0\in[a\,;\,b]$. Quelle majoration est vraie pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$\lvert u_n-c\rvert\le k\lvert u_0-c\rvert$`, r`$\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$`, r`$\lvert u_n-c\rvert\le nk\lvert u_0-c\rvert$`, r`$\lvert u_n-c\rvert\ge\lvert u_0-c\rvert$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul de $u_2$`, prompt: r`Soit $f$ définie sur $[0\,;\,4]$ par $f(x)=\dfrac{x}{2}+2$. On considère la suite définie par $u_0=0$ et $u_{n+1}=f(u_n)$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Unicité du point fixe`, prompt: r`Soit $f$ une fonction contractante de rapport $k\in[0\,;\,1[$ sur $[a\,;\,b]$. On suppose que $c$ et $d$ sont deux points fixes de $f$. Quelle conclusion peut-on obtenir ?`, type: "qcm", options: [r`$\lvert c-d\rvert=1$`, r`$c=-d$`, r`$c$ et $d$ peuvent être distincts`, r`$c=d$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Troisième terme d'une itération`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(x)=\dfrac{2x+3}{5}$. On pose $u_0=0$ et $u_{n+1}=f(u_n)$. Calculer $u_3$.`, type: "numeric", answer: { type: "numeric", value: 0.936 }, difficulty: 3 },
    { title: r`Propriétés d'une contractante`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ est continue sur $[a\,;\,b]$.`, r`Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ possède un unique point fixe dans $[a\,;\,b]$.`, r`Si $f$ est contractante de rapport $k$ et $c$ est son point fixe, alors $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$.`, r`Toute fonction continue de $[a\,;\,b]$ dans $[a\,;\,b]$ est contractante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reconnaître une fonction contractante`, prompt: r`Laquelle des fonctions suivantes est contractante sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f(x)=x^2$`, r`$f(x)=\sin x$`, r`$f(x)=\dfrac{x}{3}+2$`, r`$f(x)=\sqrt{x^2+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Contractance et point fixe`, prompt: r`Soit $f$ définie sur $[0\,;\,1]$ par $f(x)=\dfrac{x^2+3}{4}$. Justifier que $f$ est contractante de rapport $\frac12$ sur $[0\,;\,1]$, puis calculer son point fixe.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Point fixe unique sans contractance`, prompt: r`La fonction $f$ définie sur $[0\,;\,1]$ par $f(x)=x-x^3$ possède-t-elle des points fixes ? Est-elle contractante sur $[0\,;\,1]$ ?`, type: "qcm", options: [r`Unique point fixe $0$, et $f$ est contractante.`, r`Unique point fixe $0$, mais $f$ n'est pas contractante.`, r`Trois points fixes, et $f$ n'est pas contractante.`, r`Aucun point fixe.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Majoration de l'erreur au rang 3`, prompt: r`Soit $f$ une fonction contractante de rapport $k=\dfrac34$ sur $[a\,;\,b]$, de point fixe $c$. Une suite itérative vérifie $u_0\in[a\,;\,b]$ et $\lvert u_0-c\rvert=8$. Calculer le majorant $k^3\lvert u_0-c\rvert$ de $\lvert u_3-c\rvert$.`, type: "numeric", answer: { type: "numeric", value: 3.375 }, difficulty: 4 },
    { title: r`Critères de contractance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est contractante de rapport $k$ sur $[a\,;\,b]$, alors pour tous $x,y\in[a\,;\,b]$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ avec $k\in[0\,;\,1[$.`, r`Si $f$ est dérivable sur $[a\,;\,b]$ et s'il existe $k\in[0\,;\,1[$ tel que $\lvert f'(x)\rvert\le k$ pour tout $x\in[a\,;\,b]$, alors $f$ est contractante de rapport $k$.`, r`Si $f$ est dérivable sur $[a\,;\,b]$ et vérifie $\lvert f'(x)\rvert<1$ pour tout $x\in]a\,;\,b[$, alors $f$ est nécessairement contractante sur $[a\,;\,b]$.`, r`Si $f$ est contractante sur $[a\,;\,b]$, alors $f$ est dérivable sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Nombre d'itérations pour une précision`, prompt: r`Soit $f$ contractante de rapport $k=\dfrac12$ sur $[a\,;\,b]$, de point fixe $c$. On suppose $\lvert u_0-c\rvert\le2$. Quel est le plus petit entier $n$ tel que la majoration $k^n\lvert u_0-c\rvert\le10^{-3}$ garantisse $\lvert u_n-c\rvert\le10^{-3}$ ?`, type: "qcm", options: [r`$9$`, r`$10$`, r`$12$`, r`$11$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre d'itérations pour $x\mapsto \frac{2x+3}{5}$`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(x)=\dfrac{2x+3}{5}$. On pose $u_0=0$ et $u_{n+1}=f(u_n)$. Le point fixe de $f$ est $c=1$. Calculer le plus petit entier $n$ tel que $\lvert u_n-1\rvert\le10^{-3}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Convergence et contrat de Lipschitz`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est contractante de rapport $k$ sur $[a\,;\,b]$ et si $c$ est son point fixe, alors $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$ pour tout $n\in\mathbb{N}$.`, r`Si $f$ est contractante de $[a\,;\,b]$ dans $[a\,;\,b]$, alors la suite $u_{n+1}=f(u_n)$ converge vers l'unique point fixe de $f$ pour toute valeur de $u_0\in[a\,;\,b]$.`, r`Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ peut posséder plusieurs points fixes si son rapport $k$ est proche de $1$.`, r`Si $f$ est dérivable sur $[a\,;\,b]$ et si $\lvert f'(x)\rvert\le\frac12$ pour tout $x\in[a\,;\,b]$, alors $f$ est contractante de rapport $\frac12$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Point fixe d'une homographie itérée`, prompt: r`Soit $f$ définie sur $[1\,;\,2]$ par $f(x)=\dfrac{x+2}{x+1}$. On pose $u_0=1$ et $u_{n+1}=f(u_n)$. On admet que $(u_n)$ converge vers le point fixe $c$ de $f$ dans $[1\,;\,2]$. Calculer $c^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Limites de l'hypothèse de contraction`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f:[a\,;\,b]\to[a\,;\,b]$ vérifie $\lvert f(x)-f(y)\rvert\le\lvert x-y\rvert$ pour tous $x,y$, alors $f$ admet au plus un point fixe.`, r`Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ peut être constante.`, r`Si $f:[a\,;\,b]\to[a\,;\,b]$ est contractante de rapport $k\in]0\,;\,1[$ et si $u_{n+1}=f(u_n)$, alors la suite $(u_n)$ est décroissante.`, r`Si $f:[a\,;\,b]\to[a\,;\,b]$ est contractante de rapport $k$ et si $c$ est son point fixe, alors $\lvert u_{n+1}-c\rvert\le k\lvert u_n-c\rvert$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s7": [
    { title: r`Fonction continue sur R`, prompt: r`Laquelle des fonctions suivantes est continue sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f(x)=\dfrac{1}{x}$`, r`$f(x)=x^2+3x-1$`, r`$f(x)=\sqrt{x}$`, r`$f(x)=\dfrac{1}{x-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Prolongement par continuité en 3`, prompt: r`Quelle valeur faut-il donner à $g(3)$ pour prolonger par continuité $g(x)=\dfrac{x^2-9}{x-3}$ en $3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Continuité en zéro de l'inverse`, prompt: r`La fonction $f(x)=\dfrac{1}{x}$ est-elle continue en $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Continuité sur R`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=3x^2-2x+1$ est continue sur $\mathbb{R}$.`, r`La fonction $f(x)=\dfrac{x+1}{x^2+1}$ est continue sur $\mathbb{R}$.`, r`La fonction $f(x)=\sqrt{x}$ est continue sur $\mathbb{R}$.`, r`La fonction $f(x)=\dfrac{1}{x-2}$ est continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Limite d'un quotient factorisable`, prompt: r`Que vaut $\lim_{x\to1}\dfrac{x^2-1}{x-1}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Définition de la continuité`, prompt: r`Quelle condition caractérise la continuité de $f$ en $a$ ?`, type: "qcm", options: [r`$f$ est définie en $a$`, r`$\lim_{x\to a^-}f(x)$ existe`, r`$f(a)$ est un nombre fini`, r`$\lim_{x\to a}f(x)=f(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Prolongement avec racine carrée`, prompt: r`Quelle valeur faut-il donner à $f(0)$ pour prolonger par continuité $f(x)=\dfrac{\sqrt{x+4}-2}{x}$ en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Partie entière en un`, prompt: r`La fonction partie entière $x\mapsto\lfloor x\rfloor$ est-elle continue en $1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Opérations et continuité`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Tout polynôme est continu sur $\mathbb{R}$.`, r`Toute fraction rationnelle est continue sur $\mathbb{R}$.`, r`La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$.`, r`La somme de deux fonctions continues sur un intervalle $I$ est continue sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Limite d'un quotient en 1`, prompt: r`Quelle est la valeur de $\lim_{x\to1}\dfrac{2x^2+x-3}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Limite à droite d'une fonction affine`, prompt: r`Soit $f$ définie par $f(x)=x^2$ si $x\leq1$ et $f(x)=2x-1$ si $x>1$. Que vaut $\lim_{x\to1^+}f(x)$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Paramètre de raccordement`, prompt: r`Pour quelle valeur de $a$ la fonction définie par $f(x)=x^2$ si $x\leq1$ et $f(x)=ax+1$ si $x>1$ est-elle continue en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Prolongement en moins un`, prompt: r`La fonction $f(x)=\dfrac{x^2-1}{x+1}$ est-elle prolongeable par continuité en $-1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la partie entière`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto\lfloor x\rfloor$ est continue à droite en $0$.`, r`La fonction $x\mapsto\lfloor x\rfloor$ est discontinue à gauche en $0$.`, r`La fonction $x\mapsto\lfloor x\rfloor$ est continue sur $\mathbb{R}\setminus\mathbb{Z}$.`, r`La fonction $x\mapsto\lfloor x\rfloor$ est continue en $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Fraction rationnelle sur un intervalle`, prompt: r`La fonction $f(x)=\dfrac{1}{x^2-1}$ est-elle continue sur $]-1\,;\,1[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Raccordement en 2`, prompt: r`Soit $f(x)=\dfrac{x^2-4}{x-2}$ pour $x\neq2$ et $f(2)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $2$ ?`, type: "qcm", options: [r`$a=0$`, r`$a=4$`, r`$a=2$`, r`$a$ ne peut pas être choisi`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Prolongement en 2 avec facteur`, prompt: r`Quelle valeur faut-il donner à $f(2)$ pour prolonger par continuité $f(x)=\dfrac{x^2-5x+6}{x-2}$ en $2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Continuité d'un quotient en zéro`, prompt: r`Soit $f(x)=\dfrac{x^2+x}{x}$ pour $x\neq0$ et $f(0)=0$. La fonction $f$ est-elle continue en $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Prolongement et extrémités`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=\ell$ et si $f$ n'est pas définie en $a$, le prolongement par continuité de $f$ en $a$ vaut $\tilde f(a)=\ell$.`, r`La fonction $x\mapsto\dfrac{x^2-1}{x-1}$ admet un prolongement par continuité en $1$.`, r`Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$.`, r`Une fonction définie en $a$ qui admet une limite finie en $a$ est toujours continue en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Continuité sur un intervalle`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=\dfrac{1}{x-3}$ est continue sur $]3\,;\,+\infty[$.`, r`La fonction $f(x)=\sqrt{x}$ est continue sur $\mathbb{R}$.`, r`La fonction $f(x)=\lfloor x\rfloor$ est continue en $0{,}5$.`, r`La fonction $f(x)=\dfrac{|x|}{x}$ est continue en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s8": [
    { title: r`Application directe du TVI`, prompt: r`Soit $f$ continue sur $[0\,;\,2]$ avec $f(0)=-1$ et $f(2)=3$. Que peut-on affirmer pour l'équation $f(x)=1$ ?`, type: "qcm", options: [r`L'équation $f(x)=1$ n'a aucune solution dans $[0\,;\,2]$.`, r`L'équation $f(x)=1$ admet au moins une solution dans $[0\,;\,2]$.`, r`On a forcément $f(1)=1$.`, r`L'équation $f(x)=1$ admet exactement une solution dans $[0\,;\,2]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Borne supérieure d'une image`, prompt: r`La fonction $f(x)=x^3$ est strictement croissante et continue sur $[1\,;\,2]$. Quelle est la borne supérieure de $f([1\,;\,2])$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Signe contraire aux bornes`, prompt: r`Soit $f$ continue sur $[0\,;\,1]$ avec $f(0)=-2$ et $f(1)=1$. L'équation $f(x)=0$ admet-elle au moins une solution dans $]0\,;\,1[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Hypothèses du TVI`, prompt: r`Lesquelles des conditions font partie des hypothèses du théorème des valeurs intermédiaires ?`, type: "multi", options: [r`$f$ est continue sur $[a\,;\,b]$`, r`$k$ est compris entre $f(a)$ et $f(b)$`, r`$f$ est strictement monotone sur $[a\,;\,b]$`, r`$f$ est dérivable sur $[a\,;\,b]$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Image d'un intervalle par le carré`, prompt: r`Quelle est l'image de l'intervalle $[1\,;\,3]$ par $f(x)=x^2$ ?`, type: "qcm", options: [r`$[0\,;\,9]$`, r`$[1\,;\,3]$`, r`$[1\,;\,9]$`, r`$[3\,;\,9]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de solutions d'une équation`, prompt: r`Combien de solutions l'équation $x^3+x=1$ admet-elle dans $[0\,;\,1]$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$3$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Réciproque de la racine carrée`, prompt: r`La fonction $f(x)=x^2$ est une bijection strictement croissante de $[0\,;\,+\infty[$ sur $[0\,;\,+\infty[$. Quelle est la valeur de $f^{-1}(9)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Unicité garantie ou non`, prompt: r`Soit $f$ continue sur $[0\,;\,2]$ avec $f(0)=-1$ et $f(2)=3$. L'équation $f(x)=1$ admet-elle forcément une unique solution dans $[0\,;\,2]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Conséquences du TVI`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $k$ est strictement compris entre $f(a)$ et $f(b)$, alors il existe $c\in\,]a\,;\,b[$ tel que $f(c)=k$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors l'équation $f(x)=k$ a une unique solution dans $[a\,;\,b]$ pour tout $k$ compris entre $f(a)$ et $f(b)$.`, r`Le théorème des valeurs intermédiaires permet de conclure que $f$ est dérivable sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Réciproque de la racine cubique`, prompt: r`La fonction $f(x)=x^3$ est une bijection strictement croissante de $\mathbb{R}$ sur $\mathbb{R}$. Quelle est la valeur de $f^{-1}(-8)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Localiser une racine`, prompt: r`La fonction $f(x)=x^2-2$ est continue et strictement croissante sur $[0\,;\,2]$. Où se situe l'unique solution de $f(x)=0$ dans $[0\,;\,2]$ ?`, type: "qcm", options: [r`entre $1$ et $2$`, r`entre $0$ et $1$`, r`elle vaut exactement $2$`, r`il n'y en a aucune`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Longueur après trois dichotomies`, prompt: r`Soit $f$ continue sur $[0\,;\,4]$ avec $f(0)f(4)<0$. Après $3$ étapes de dichotomie, quelle est la longueur de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`TVI hors des bornes`, prompt: r`Soit $f(x)=x^2+1$ sur $[-1\,;\,1]$. L'équation $f(x)=3$ admet-elle une solution dans $[-1\,;\,1]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bijection et fonction réciproque`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur $f(I)$.`, r`Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue et strictement croissante sur $f(I)$.`, r`L'image d'un intervalle par une fonction continue est un intervalle.`, r`La fonction $x\mapsto x^2$ est une bijection de $\mathbb{R}$ sur $[0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racine cubique unique`, prompt: r`L'équation $x^3=-8$ admet-elle une unique solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Point fixe d'une fonction affine`, prompt: r`Soit $f(x)=\dfrac{x+1}{2}$ sur $[0\,;\,1]$. Quel est le point fixe de $f$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\dfrac{1}{2}$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Erreur après quatre dichotomies`, prompt: r`Soit $f$ continue sur $[0\,;\,1]$ avec $f(0)f(1)<0$ et $\alpha$ l'unique racine. Après $4$ étapes de dichotomie, quelle borne supérieure théorique obtient-on pour $|\alpha-m_4|$ ?`, type: "numeric", answer: { type: "numeric", value: 0.03125 }, difficulty: 5 },
    { title: r`Application contractante`, prompt: r`Soit $f(x)=\dfrac{x}{2}+1$ sur $[0\,;\,2]$. La fonction $f$ vérifie-t-elle $|f(x)-f(y)|\leq\dfrac{1}{2}|x-y|$ pour tous $x$ et $y$ dans $[0\,;\,2]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Dichotomie et point fixe`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[0\,;\,1]$ avec $f(0)f(1)<0$, après $n$ étapes de dichotomie, l'intervalle restant a pour longueur $\dfrac{1}{2^n}$.`, r`Si $f:[a\,;\,b]\to[a\,;\,b]$ est continue, alors $f$ admet au moins un point fixe dans $[a\,;\,b]$.`, r`Si $|f(x)-f(y)|\leq k|x-y|$ avec $0\leq k<1$, alors le point fixe est unique.`, r`La méthode de dichotomie fournit la valeur exacte de la racine en un nombre fini d'étapes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Bijections et racines n-ièmes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=x^3$ est une bijection continue de $\mathbb{R}$ sur $\mathbb{R}$.`, r`La fonction $f(x)=x^2$ est strictement croissante sur $\mathbb{R}$.`, r`La fonction réciproque de $x\mapsto x^3$ est $x\mapsto\sqrt[3]{x}$.`, r`Toute fonction continue sur $[a\,;\,b]$ est strictement monotone sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s9": [
    { title: r`Égalité correcte en zéro`, prompt: r`Laquelle des égalités suivantes est correcte ?`, type: "qcm", options: [r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$`, r`$\lim_{x\to0^+}\dfrac{1}{x}=+\infty$`, r`$\lim_{x\to0}\dfrac{1}{x}=0$`, r`$\lim_{x\to0^-}\dfrac{1}{x}=+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient de polynômes en plus l'infini`, prompt: r`Quelle est la valeur de $\lim_{x\to+\infty}\dfrac{3x^2+1}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Écriture interdite en zéro`, prompt: r`Peut-on écrire $\lim_{x\to0}\dfrac{1}{x}=+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Écritures correctes et incorrectes`, prompt: r`Lesquelles des écritures suivantes sont correctes ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\dfrac{1}{x}=0$`, r`$\lim_{x\to0^+}\dfrac{1}{x}=+\infty$`, r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$`, r`$+\infty-\infty=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Quotient affine en plus l'infini`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{2x+1}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Repérer l'écriture fausse`, prompt: r`Laquelle des écritures suivantes est fausse ?`, type: "qcm", options: [r`$\lim_{x\to+\infty}\dfrac{1}{x}=0$`, r`$\lim_{x\to0^+}\dfrac{1}{x}=+\infty$`, r`$\lim_{x\to+\infty}\dfrac{x^2+1}{x^2}=1$`, r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quotient cubique en plus l'infini`, prompt: r`Quelle est la valeur de $\lim_{x\to+\infty}\dfrac{5x^3+2x}{x^3-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Produit zéro fois infini`, prompt: r`L'écriture $0\times\infty=0$ est-elle correcte ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Formes indéterminées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Une forme indéterminée $0\times\infty$ ne permet pas de conclure directement.`, r`L'égalité $\dfrac{\infty}{\infty}=1$ est toujours vraie.`, r`Pour lever une indétermination, on peut factoriser par le terme dominant.`, r`L'égalité $+\infty-\infty=0$ est toujours vraie.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Racine carrée moins x`, prompt: r`Quelle est la valeur de $\lim_{x\to+\infty}\left(\sqrt{x^2+1}-x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Condition de continuité en a`, prompt: r`Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`Si $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`La limite en $a$ vaut toujours $f(a)$.`, r`Si $f$ n'est pas définie en $a$, alors $\lim_{x\to a}f(x)=f(a)$.`, r`Toute fonction admet une limite en tout point.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Racine carrée et quotient`, prompt: r`Quelle est la valeur de $\lim_{x\to0}\dfrac{\sqrt{1+x}-1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Équivalence sans continuité`, prompt: r`L'énoncé « $f(a)f(b)<0$ équivaut à l'existence d'une solution de $f(x)=0$ » est-il correct sans autre hypothèse ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Repérer les affirmations incorrectes`, prompt: r`Lesquelles des écritures ou affirmations suivantes sont incorrectes ?`, type: "multi", options: [r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$`, r`$\dfrac{0}{0}=1$`, r`Si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$ sans hypothèse de continuité.`, r`$\lim_{x\to+\infty}\dfrac{1}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Inverse du carré en zéro`, prompt: r`L'écriture $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$ est-elle correcte ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Ce que dit vraiment le corollaire du TVI`, prompt: r`Laquelle des affirmations suivantes est correcte ?`, type: "qcm", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet une unique solution dans $]a\,;\,b[$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Si l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$, alors forcément $f(a)f(b)<0$.`, r`Si $f(a)f(b)<0$, alors $f$ est nécessairement continue sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Racine carrée de quatre x au carré`, prompt: r`Quelle est la valeur de $\lim_{x\to+\infty}\left(\sqrt{4x^2+x}-2x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Équivalence du TVI`, prompt: r`L'équivalence $f(a)f(b)<0 \iff$ l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$ est-elle vraie pour toute fonction $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Erreurs à éviter`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Si $f$ n'est pas continue en $a$, la limite $\lim_{x\to a}f(x)$ peut néanmoins exister.`, r`Face à une forme indéterminée, il faut transformer l'expression avant de conclure.`, r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$ car $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Bilan des écritures correctes`, prompt: r`Lesquelles des affirmations suivantes sont correctes ?`, type: "multi", options: [r`$\lim_{x\to0^+}x\ln x=0$ s'obtient par croissance comparée et non en écrivant $0\times(-\infty)=0$.`, r`L'écriture $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$ est correcte.`, r`L'écriture $\lim_{x\to0}\dfrac{1}{x}=+\infty$ est correcte.`, r`Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, l'équation $f(x)=0$ peut avoir plusieurs solutions dans $]a\,;\,b[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-continuite-p6-s0": [
    r`**Étape 1 — Calculer $f(2)$.**
On a $f(2)=2^2+3\times 2=4+6=10$.

**Étape 2 — Utiliser la continuité des polynômes.**
La fonction $f$ est un polynôme, donc elle est continue sur $\mathbb{R}$, et en particulier en $2$. Ainsi $\lim_{x\to 2}f(x)=f(2)$.

**Étape 3 — Conclure.**
On obtient
$$\lim_{x\to 2}(x^2+3x)=2^2+3\times 2=10.$$
On peut aussi le vérifier directement : $x\mapsto x^2$ et $x\mapsto 3x$ sont continues en $2$, donc leur somme l'est aussi.

> **Conclusion.** On a $\lim_{x\to 2}f(x)=\boxed{10}$.`,
    r`**Étape 1 — Énoncer la définition.**
Soit $f$ définie sur un intervalle contenant $a$ (ou dont $a$ est une extrémité, avec la définition adaptée). $f$ est continue en $a$ si et seulement si $\lim_{x\to a}f(x)=f(a)$.

**Étape 2 — Interpréter les deux membres.**
La continuité en $a$ exige que $f$ soit définie en $a$, que la limite en $a$ existe et que cette limite soit égale à la valeur $f(a)$.

**Étape 3 — Conclure.**
L'égalité $\lim_{x\to a}f(x)=f(a)$ est exactement la définition de la continuité en $a$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la définition.**
$f$ est continue en $a$ si et seulement si $\lim_{x\to a}f(x)=f(a)$.

**Étape 2 — Analyser les conditions.**
Cette égalité suppose que $f$ est définie en $a$ (pour que $f(a)$ existe) et que la limite $\lim_{x\to a}f(x)$ existe et vaut $f(a)$. Les propositions A et B ne donnent qu'une partie des conditions.

**Étape 3 — Éliminer la proposition D.**
La condition $\lim_{x\to a}f(x)=0$ n'a rien à voir avec la continuité : par exemple $f(x)=x+1$ est continue en $2$ et $\lim_{x\to 2}f(x)=3\ne 0$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ soit définie en $a$ et $\lim_{x\to a}f(x)=f(a)$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
Pour tout réel $x$, $x^2-9=(x-3)(x+3)$.

**Étape 2 — Simplifier pour $x\ne 3$.**
Si $x\ne 3$, alors $x-3\ne 0$ et
$$f(x)=\frac{(x-3)(x+3)}{x-3}=x+3.$$

**Étape 3 — Calculer la limite.**
La fonction $x\mapsto x+3$ est polynomiale, donc continue, et
$$\lim_{x\to 3}f(x)=\lim_{x\to 3}(x+3)=3+3=6.$$
La fonction $f$ n'est pas définie en $3$, mais cela n'empêche pas de calculer sa limite en $3$.

> **Conclusion.** On a $\lim_{x\to 3}f(x)=\boxed{6}$.`,
    r`**Étape 1 — Vérifier la définition en $0$.**
La fonction $f(x)=\frac{1}{x}$ est définie sur $\mathbb{R}^*$, donc $f(0)$ n'existe pas : on ne peut pas écrire $f(0)$.

**Étape 2 — Appliquer la définition de la continuité en $0$.**
Pour être continue en $0$, il faudrait que $f$ soit définie en $0$ et que $\lim_{x\to 0}f(x)=f(0)$. La première condition n'est pas remplie.

**Étape 3 — Éliminer les autres propositions.**
La proposition A confond limite nulle et continuité, la proposition C parle de la continuité sur $]0\,;\,+\infty[$ qui ne dit rien sur $0$, et la proposition D suppose à tort $f(0)=0$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « Non, car $f$ n'est pas définie en $0$. ».`,
    r`**Étape 1 — Calculer $f(1)$.**
D'après la première expression, $f(1)=1^2=1$.

**Étape 2 — Calculer la limite à gauche.**
Pour $x<1$, $f(x)=x^2$, donc $\lim_{x\to 1^-}f(x)=1^2=1$.

**Étape 3 — Calculer la limite à droite.**
Pour $x>1$, $f(x)=2x-1$, donc $\lim_{x\to 1^+}f(x)=2\times 1-1=1$.

**Étape 4 — Conclure.**
Les limites à gauche et à droite en $1$ existent et valent toutes deux $f(1)=1$, donc $\lim_{x\to 1}f(x)=1$.

> **Conclusion.** On a $\lim_{x\to 1}f(x)=\boxed{1}$.`,
    r`**Étape 1 — Calculer $f(0)$.**
On a $f(0)=|0|=0$.

**Étape 2 — Calculer les limites latérales en $0$.**
Pour $x>0$, $|x|=x$, donc $\lim_{x\to 0^+}|x|=0$. Pour $x<0$, $|x|=-x$, donc $\lim_{x\to 0^-}|x|=0$.

**Étape 3 — Conclure.**
Les deux limites latérales existent et valent $0=f(0)$, donc $\lim_{x\to 0}|x|=0=|0|$ : la fonction valeur absolue est continue en $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$ et $x\ge -1$,
$$f(x)=\frac{\bigl(\sqrt{x+1}-1\bigr)\bigl(\sqrt{x+1}+1\bigr)}{x\bigl(\sqrt{x+1}+1\bigr)}=\frac{x+1-1}{x\bigl(\sqrt{x+1}+1\bigr)}.$$

**Étape 2 — Simplifier.**
Comme $x\ne 0$, on simplifie par $x$ :
$$f(x)=\frac{1}{\sqrt{x+1}+1}.$$

**Étape 3 — Calculer la limite.**
Par quotient, $\lim_{x\to 0}f(x)=\frac{1}{\sqrt{1}+1}=\frac12=0,5$.

> **Conclusion.** On a $\lim_{x\to 0}f(x)=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue en $a$, alors $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la définition de la continuité en $a$. Vraie.
C : toute fonction polynôme est continue sur $\mathbb{R}$, donc en tout réel. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $f$ n'est pas définie en $a$, $f(a)$ n'existe pas et la continuité en $a$ n'a pas de sens, comme pour $f(x)=\frac{1}{x}$ en $0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $f$ est définie en $a$. », la proposition B : « Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$. » et la proposition C : « Toute fonction polynôme est continue en tout réel. ».`,
    r`**Étape 1 — Calculer $f(0)$.**
D'après la première expression, $f(0)=0^2=0$.

**Étape 2 — Calculer les limites latérales.**
Pour $x<0$, $f(x)=x^2$, donc $\lim_{x\to 0^-}f(x)=0$. Pour $x>0$, $f(x)=x$, donc $\lim_{x\to 0^+}f(x)=0$.

**Étape 3 — Comparer à $f(0)$ et choisir.**
Les limites à gauche et à droite valent $0=f(0)$, donc $\lim_{x\to 0}f(x)=0=f(0)$ : $f$ est continue en $0$. Les propositions A et B sont fausses, la proposition C donne une condition insuffisante. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est continue en $0$ car $\lim_{x\to 0}f(x)=0=f(0)$. ».`,
    r`**Étape 1 — Simplifier $f(x)$ pour $x\ne 2$.**
On a $x^2-4=(x-2)(x+2)$, donc pour $x\ne 2$,
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Calculer la limite en $2$.**
La fonction $x\mapsto x+2$ est continue, donc
$$\lim_{x\to 2}f(x)=\lim_{x\to 2}(x+2)=2+2=4.$$

**Étape 3 — Traduire la continuité.**
$f$ est continue en $2$ si et seulement si $\lim_{x\to 2}f(x)=f(2)=a$, c'est-à-dire $a=4$.

> **Conclusion.** On a $a=\boxed{4}$.`,
    r`**Étape 1 — Appliquer la définition avec $\varepsilon=\frac{3}{2}$.**
Comme $f$ est continue en $a$ et $f(a)=3$, pour $\varepsilon=\frac32>0$ il existe $\delta>0$ tel que, pour tout $x$ de l'intervalle de définition, $|x-a|<\delta$ entraîne $|f(x)-3|<\frac32$.

**Étape 2 — Encadrer $f(x)$.**
L'inégalité $|f(x)-3|<\frac32$ équivaut à $\frac32<f(x)<\frac92$.

**Étape 3 — Conclure.**
Pour tout $x$ assez proche de $a$, on a $f(x)>\frac32>0$, donc $f(x)>0$. L'affirmation est vraie : c'est le principe de conservation du signe.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite à gauche et $f(1)$.**
Pour $x<1$, $f(x)=x^2+1$, donc $\lim_{x\to 1^-}f(x)=1^2+1=2$. De plus $f(1)=3\times 1+m=3+m$.

**Étape 2 — Calculer la limite à droite.**
Pour $x>1$, $f(x)=3x+m$, donc $\lim_{x\to 1^+}f(x)=3+m$, qui est aussi la valeur $f(1)$.

**Étape 3 — Imposer la continuité.**
$f$ est continue en $1$ si et seulement si les limites à gauche et à droite en $1$ valent $f(1)$. Il faut donc $3+m=2$, soit $m=-1$.

> **Conclusion.** On a $m=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$, donc la limite existe et est finie. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la continuité en $a$ exige que $f(a)$ existe, et $f(a)$ est un nombre réel fini. Vraie.
C : c'est la définition même de la continuité en $a$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : il suffit que $f$ soit définie en $a$ pour que $f(a)$ existe, mais pas pour que la limite en $a$ existe ni qu'elle vaille $f(a)$ : la fonction partie entière en $1$ est définie mais discontinue. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)$ existe. », la proposition B : « Si $f$ est continue en $a$, alors $f(a)$ est un nombre réel fini. » et la proposition C : « Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Simplifier $f(x)$ pour $x\ne 1$.**
On a $x^2-1=(x-1)(x+1)$, donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction $x\mapsto x+1$ est continue, donc $\lim_{x\to 1}f(x)=1+1=2$.

**Étape 3 — Choisir la valeur de $f(1)$.**
Pour que $f$ soit continue en $1$, il faut et il suffit que $f(1)=\lim_{x\to 1}f(x)=2$. La valeur actuelle $f(1)=3$ rend la fonction discontinue en $1$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Calculer $f(3)$.**
On a $f(3)=2\times 3+1=7$.

**Étape 2 — Écrire l'inégalité à réaliser.**
Pour tout réel $x$,
$$|f(x)-f(3)|=|(2x+1)-7|=|2x-6|=2|x-3|.$$
On veut $2|x-3|<0,1$, c'est-à-dire $|x-3|<0,05$.

**Étape 3 — Conclure.**
Le plus grand $\delta$ possible est donc $\delta=0,05$ : dès que $|x-3|<0,05$, on a $|f(x)-7|<0,1$. On retrouve ainsi la continuité de la fonction affine $f$ en $3$, qui assure l'existence d'un tel $\delta$ pour tout $\varepsilon>0$.

> **Conclusion.** On a $\delta=\boxed{0.05}$.`,
    r`**Étape 1 — Se placer autour d'un réel non entier $a$.**
Soit $a$ un réel non entier et $n=\lfloor a\rfloor$. Alors $n<a<n+1$.

**Étape 2 — Trouver un voisinage où la partie entière est constante.**
Sur l'intervalle $[n\,;\,n+1[$, la partie entière vaut $n$. Comme $n<a<n+1$, il existe un intervalle ouvert contenant $a$ et contenu dans $[n\,;\,n+1[$ sur lequel $\lfloor x\rfloor=n$.

**Étape 3 — Conclure.**
Sur ce voisinage, la fonction partie entière est constante égale à $n=\lfloor a\rfloor$, donc $\lim_{x\to a}\lfloor x\rfloor=\lfloor a\rfloor$ : elle est continue en $a$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus grand $\delta>0$ tel que, pour tout $x$ vérifiant $|x-2|<\delta$, on ait $|x^2-4|<0,2$.

**Étape 2 — Étudier la fonction $x\mapsto x^2$ sur $(2-\delta\,;\,2+\delta)$.**
Pour $\delta<1$, tous les $x$ considérés sont positifs et la fonction $x\mapsto x^2$ y est strictement croissante. L'écart maximal est donc atteint au bord droit : il faut $(2+\delta)^2-4\le 0,2$, soit $(2+\delta)^2\le 4,2$.

**Étape 3 — Résoudre et arrondir.**
On obtient $2+\delta\le\sqrt{4,2}$, donc $\delta\le\sqrt{4,2}-2\approx 0,04939$. Le bord gauche donne une condition moins contraignante ($\delta\le 2-\sqrt{3,8}\approx 0,05064$). Le plus grand $\delta$ vaut donc $\sqrt{4,2}-2\approx 0,049$ à $10^{-3}$ près. En effet, avec $\delta=0,0494$, on a $(2+\delta)^2-4\approx 0,20004>0,2$, donc la condition n'est plus vérifiée.

> **Conclusion.** On a $\delta\approx\boxed{0.049}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$,
$$f(x)=\frac{\bigl(\sqrt{x+3}-\sqrt{3}\bigr)\bigl(\sqrt{x+3}+\sqrt{3}\bigr)}{x\bigl(\sqrt{x+3}+\sqrt{3}\bigr)}=\frac{x+3-3}{x\bigl(\sqrt{x+3}+\sqrt{3}\bigr)}.$$

**Étape 2 — Simplifier puis calculer la limite.**
Comme $x\ne 0$, $f(x)=\frac{1}{\sqrt{x+3}+\sqrt{3}}$, donc
$$\lim_{x\to 0}f(x)=\frac{1}{\sqrt{3}+\sqrt{3}}=\frac{1}{2\sqrt{3}}=\frac{\sqrt{3}}{6}.$$

**Étape 3 — Choisir la proposition.**
Pour que $f$ soit continue en $0$, il faut poser $f(0)=\frac{\sqrt{3}}{6}$. Les autres valeurs ne correspondent pas au calcul. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt{3}}{6}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est la définition de la continuité en $a$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la continuité en $a$ exige que $f$ soit définie en $a$. Vraie.
C : c'est la condition nécessaire et suffisante de continuité en $a$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : être définie en $a$ ne suffit pas ; par exemple la fonction partie entière est définie en $1$ mais $\lim_{x\to 1^-}\lfloor x\rfloor=0\ne 1=\lfloor 1\rfloor$, elle est discontinue en $1$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$. », la proposition B : « Si $f$ est continue en $a$, alors $f$ est définie en $a$. » et la proposition C : « Si $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$. ».`,
  ],
  "tle-continuite-p6-s1": [
    r`**Étape 1 — Rappeler la définition de la continuité à droite.**
$f$ est définie sur $[0\,;\,+\infty[$ : on étudie la limite quand $x$ tend vers $0$ par valeurs supérieures, c'est-à-dire $x>0$.

**Étape 2 — Calculer la limite.**
La fonction $f$ est un polynôme, donc continue sur $[0\,;\,+\infty[$ et en particulier à droite en $0$. On obtient
$$\lim_{x\to 0^+}f(x)=f(0)=0^2=0.$$

**Étape 3 — Conclure.**
Comme $\lim_{x\to 0^+}f(x)=f(0)$, la fonction $f$ est bien continue à droite en $0$.

> **Conclusion.** On a $\lim_{x\to 0^+}f(x)=\boxed{0}$.`,
    r`**Étape 1 — Énoncer la définition.**
Si $f$ est définie sur $[a\,;\,a+r[$ avec $r>0$, on dit que $f$ est continue à droite en $a$ si et seulement si
$$\lim_{x\to a^+}f(x)=f(a).$$

**Étape 2 — Comparer avec l'hypothèse.**
L'hypothèse donne exactement l'égalité $\lim_{x\to a^+}f(x)=f(a)$, et la fonction est bien définie à droite de $a$, sur $[a\,;\,a+r[$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : c'est la définition même de la continuité à droite en $a$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se placer à gauche de $b$.**
Quand on approche $b$ par valeurs inférieures, on écrit $x\to b^-$. La continuité à gauche en $b$ compare la limite à gauche à la valeur $f(b)$.

**Étape 2 — Écrire la définition.**
$f$ est continue à gauche en $b$ si et seulement si
$$\lim_{x\to b^-}f(x)=f(b).$$

**Étape 3 — Éliminer les autres propositions.**
A utilise la limite à droite, qui correspond à la continuité à droite. C impose une limite nulle sans rapport, et D impose $f(b)=0$, ce qui n'a rien à voir avec la continuité. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to b^-}f(x)=f(b)$ ».`,
    r`**Étape 1 — Utiliser la continuité des polynômes.**
La fonction $f$ est un polynôme, donc elle est continue sur $\mathbb{R}$, et en particulier sur $[0\,;\,+\infty[$.

**Étape 2 — Calculer la limite à droite.**
Pour un polynôme, la limite en $0$ par valeurs supérieures s'obtient en évaluant en $0$ :
$$\lim_{x\to 0^+}f(x)=f(0)=0^2+1=1.$$

**Étape 3 — Conclure.**
On a $\lim_{x\to 0^+}f(x)=1=f(0)$ : la fonction $f$ est donc continue à droite en $0$.

> **Conclusion.** On a $\lim_{x\to 0^+}f(x)=\boxed{1}$.`,
    r`**Étape 1 — Éliminer les fonctions non définies sur tout $[0\,;\,1]$.**
La fonction $x\mapsto\frac{1}{x}$ n'est pas définie en $0$, et $x\mapsto\frac{1}{x-1}$ n'est pas définie en $1$ : elles ne peuvent pas être continues sur $[0\,;\,1]$.

**Étape 2 — Étudier la partie entière.**
La fonction $x\mapsto\lfloor x\rfloor$ vaut $0$ sur $[0\,;\,1[$ et $1$ en $1$. Sa limite à gauche en $1$ vaut $0\ne 1=\lfloor 1\rfloor$ : elle n'est pas continue à gauche en $1$, donc pas continue sur $[0\,;\,1]$.

**Étape 3 — Reconnaître la fonction racine carrée.**
La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$ : elle est continue à droite en $0$ et continue en tout point de $]0\,;\,+\infty[$. Elle est donc continue sur $[0\,;\,1]$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto\sqrt{x}$ ».`,
    r`**Étape 1 — Simplifier pour $x>2$.**
Pour $x>2$, on a $x\ne 2$ et $x^2-4=(x-2)(x+2)$, donc
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Calculer la limite à droite en $2$.**
La fonction $x\mapsto x+2$ est polynomiale, donc continue, et
$$\lim_{x\to 2^+}f(x)=\lim_{x\to 2^+}(x+2)=2+2=4.$$

**Étape 3 — Imposer la continuité à droite.**
$f$ est continue à droite en $2$ si et seulement si $\lim_{x\to 2^+}f(x)=f(2)$, c'est-à-dire $a=4$.

> **Conclusion.** On a $a=\boxed{4}$.`,
    r`**Étape 1 — Se placer sur $[n\,;\,n+1[$.**
Soit $n$ un entier. Pour tout réel $x\in[n\,;\,n+1[$, le plus grand entier inférieur ou égal à $x$ est $n$, donc $\lfloor x\rfloor=n$.

**Étape 2 — Calculer la limite à droite en $n$.**
Quand $x$ tend vers $n$ par valeurs supérieures, $x$ reste dans $[n\,;\,n+1[$ pour $x$ assez proche de $n$. Ainsi
$$\lim_{x\to n^+}\lfloor x\rfloor=n=\lfloor n\rfloor.$$

**Étape 3 — Conclure.**
La limite à droite en $n$ existe et vaut $f(n)$ : la partie entière est continue à droite en chaque entier $n$. En revanche, elle n'est pas continue à gauche en $n$, car la limite à gauche vaut $n-1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le domaine de définition.**
La fonction affine $f(x)=3x-1$ est définie sur $]-\infty\,;\,2]$ : en $2$, on ne peut approcher que par valeurs inférieures, d'où la limite à gauche $x\to 2^-$.

**Étape 2 — Calculer la limite.**
Une fonction affine est continue sur $\mathbb{R}$, donc en $2$ :
$$\lim_{x\to 2^-}f(x)=f(2)=3\times 2-1=5.$$

**Étape 3 — Conclure.**
On obtient $\lim_{x\to 2^-}f(x)=f(2)$ : la fonction $f$ est continue à gauche en $2$.

> **Conclusion.** On a $\lim_{x\to 2^-}f(x)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : être continue sur $[a\,;\,b]$ signifie être continue en tout point de $]a\,;\,b[$, continue à droite en $a$ et continue à gauche en $b$. Donc $f$ est bien continue en tout point de $]a\,;\,b[$. Vraie. B : c'est la seconde partie de la même définition. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : si les limites à droite et à gauche en $a$ existent et valent toutes deux $f(a)$, alors la limite globale en $a$ existe et vaut $f(a)$, donc $f$ est continue en $a$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la continuité à droite seule ne suffit pas. Par exemple, $x\mapsto\lfloor x\rfloor$ est continue à droite en $0$ mais pas à gauche en $0$, donc pas continue en $0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue en tout point de $]a\,;\,b[$. », la proposition B : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$. » et la proposition C : « Si $f$ est continue à droite et à gauche en $a$ avec la même valeur $f(a)$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Calculer $f(1)$ et la limite à droite en $1$.**
D'après la seconde expression, $f(1)=1+1=2$, et pour $x\ge 1$ on a $\lim_{x\to 1^+}f(x)=2$.

**Étape 2 — Calculer la limite à gauche en $1$.**
Pour $0\le x<1$, $f(x)=x^2$, donc $\lim_{x\to 1^-}f(x)=1^2=1$. Cette limite est différente de $f(1)=2$.

**Étape 3 — Conclure et éliminer.**
La fonction $f$ n'est pas continue à gauche en $1$, donc pas continue sur $[0\,;\,2]$. Les propositions A et B sont fausses et C aussi car $f(1)=2$ est bien défini. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « Non, car $\lim_{x\to 1^-}f(x)=1\ne 2=f(1)$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$,
$$f(x)=\frac{\bigl(\sqrt{x+1}-1\bigr)\bigl(\sqrt{x+1}+1\bigr)}{x\bigl(\sqrt{x+1}+1\bigr)}=\frac{x+1-1}{x\bigl(\sqrt{x+1}+1\bigr)}.$$

**Étape 2 — Simplifier et calculer la limite à droite.**
Comme $x>0$, on simplifie par $x$ : $f(x)=\frac{1}{\sqrt{x+1}+1}$, donc
$$\lim_{x\to 0^+}f(x)=\frac{1}{\sqrt{1}+1}=\frac{1}{2}.$$

**Étape 3 — Imposer la continuité à droite.**
La fonction est continue à droite en $0$ si et seulement si $f(0)=a$ est égal à cette limite, soit $a=\frac{1}{2}=0,5$.

> **Conclusion.** On a $a=\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la définition sur un segment.**
Par définition, $f$ est continue sur l'intervalle $[a\,;\,b]$ si elle est continue en tout point de cet intervalle.

**Étape 2 — Traduire point par point.**
Pour $x\in]a\,;\,b[$, $x$ est intérieur à l'intervalle : la continuité en $x$ est la définition habituelle. En $a$, on ne peut approcher $a$ que par la droite, donc la continuité en $a$ signifie la continuité à droite en $a$. En $b$, de même, elle signifie la continuité à gauche en $b$.

**Étape 3 — Conclure.**
Les deux formulations décrivent exactement les mêmes conditions : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser $t=\sqrt{x}$.**
Pour $x\ge 0$ et $x\ne 1$, on a $t=\sqrt{x}\ne 1$, $x=t^2$ et $x\sqrt{x}=t^3$. Ainsi
$$f(x)=\frac{t^3-1}{t-1}.$$

**Étape 2 — Factoriser et simplifier.**
On a $t^3-1=(t-1)(t^2+t+1)$, donc pour $t\ne 1$,
$$f(x)=t^2+t+1.$$

**Étape 3 — Calculer la limite en $1$ et imposer la continuité.**
Quand $x\to 1$, on a $t\to 1$, donc $\lim_{x\to 1}f(x)=1^2+1+1=3$. La continuité en $1$ impose $f(1)=a=3$.

> **Conclusion.** On a $a=\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : si $[c\,;\,d]\subset[a\,;\,b]$, tout point de $[c\,;\,d]$ est un point de $[a\,;\,b]$ où $f$ est continue. Vraie. B : la continuité sur $[a\,;\,b]$ comprend la continuité à droite en l'extrémité $a$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : la continuité aux extrémités n'est pas automatique. Par exemple, sur $[0\,;\,1]$, la fonction définie par $f(x)=0$ si $x<1$ et $f(1)=1$ est continue sur $]0\,;\,1[$ mais pas à gauche en $1$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : la fonction $x\mapsto\frac{1}{x}$ est définie et continue sur $]0\,;\,+\infty[$ comme quotient de fonctions continues dont le dénominateur ne s'annule pas. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue sur tout intervalle fermé $[c\,;\,d]$ contenu dans $[a\,;\,b]$. », la proposition B : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$. » et la proposition D : « La fonction $x\mapsto\frac{1}{x}$ est continue sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Identifier la fonction.**
La fonction $f(x)=\sqrt{1-x^2}$ est définie sur $[-1\,;\,1]$. Elle s'écrit comme composée de $x\mapsto 1-x^2$, polynôme continu, et de la racine carrée, continue sur $[0\,;\,+\infty[$.

**Étape 2 — Analyser la continuité sur l'intervalle.**
Sur $]-1\,;\,1[$, on a $1-x^2>0$ et $f$ est continue. En $-1$, $x$ approche $-1$ par la droite et $\lim_{x\to -1^+}\sqrt{1-x^2}=0=f(-1)$. En $1$, $\lim_{x\to 1^-}\sqrt{1-x^2}=0=f(1)$.

**Étape 3 — Choisir la proposition.**
La proposition A rassemble exactement ces trois conditions, qui caractérisent la continuité sur $[-1\,;\,1]$. Les propositions B et C donnent des conditions insuffisantes et D ne concerne qu'un côté de $1$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue à droite en $-1$, continue à gauche en $1$ et continue sur $]-1\,;\,1[$. ».`,
    r`**Étape 1 — Lever l'indétermination par conjugaison.**
Pour $x>0$,
$$f(x)=\frac{\bigl(\sqrt{x+4}-2\bigr)\bigl(\sqrt{x+4}+2\bigr)}{x\bigl(\sqrt{x+4}+2\bigr)}=\frac{x+4-4}{x\bigl(\sqrt{x+4}+2\bigr)}.$$

**Étape 2 — Simplifier.**
Comme $x>0$, on obtient $f(x)=\frac{1}{\sqrt{x+4}+2}$, d'où
$$\lim_{x\to 0^+}f(x)=\frac{1}{\sqrt{4}+2}=\frac{1}{4}=0,25.$$

**Étape 3 — Conclure.**
La fonction est continue à droite en $0$ si et seulement si $f(0)=a$ vaut cette limite, soit $a=\frac{1}{4}$.

> **Conclusion.** On a $a=\boxed{0.25}$.`,
    r`**Étape 1 — Majorer la fonction.**
Pour $x>0$, on a $\left|\sin\left(\frac{1}{x}\right)\right|\le 1$, donc
$$|f(x)|=\left|x\sin\left(\frac{1}{x}\right)\right|=x\left|\sin\left(\frac{1}{x}\right)\right|\le x.$$

**Étape 2 — Encadrer et comparer.**
On a $0\le |f(x)|\le x$ pour tout $x>0$. Or $\lim_{x\to 0^+}x=0$, donc par comparaison,
$$\lim_{x\to 0^+}|f(x)|=0, \quad \text{et donc} \quad \lim_{x\to 0^+}f(x)=0.$$

**Étape 3 — Conclure.**
Comme $f(0)=0$, on a $\lim_{x\to 0^+}f(x)=f(0)$ : la fonction $f$ est continue à droite en $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la continuité en $1$.**
En $1$, la limite à gauche vaut $\lim_{x\to 1^-}x^2=1$ et $f(1)=a+b$. La continuité en $1$ impose donc
$$a+b=1.$$

**Étape 2 — Traduire la continuité en $2$.**
La fonction $x\mapsto ax+b$ est continue, donc la continuité à gauche en $2$ donne $f(2)=2a+b$. Comme $f(2)=7$,
$$2a+b=7.$$

**Étape 3 — Résoudre le système.**
En soustrayant $a+b=1$ de $2a+b=7$, on obtient $a=6$, puis $b=1-6=-5$. La fonction $f$ est bien continue sur $[0\,;\,2]$ avec $a=6$ et $b=-5$.

> **Conclusion.** On a $a=\boxed{6}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$,
$$f(x)=\frac{\bigl(\sqrt{x^2+1}-1\bigr)\bigl(\sqrt{x^2+1}+1\bigr)}{x\bigl(\sqrt{x^2+1}+1\bigr)}=\frac{x^2+1-1}{x\bigl(\sqrt{x^2+1}+1\bigr)}.$$

**Étape 2 — Simplifier et calculer la limite.**
Comme $x>0$, $f(x)=\frac{x}{\sqrt{x^2+1}+1}$, donc
$$\lim_{x\to 0^+}f(x)=\frac{0}{\sqrt{1}+1}=0.$$

**Étape 3 — Choisir la proposition.**
La fonction est continue à droite en $0$ si et seulement si $f(0)=a=0$. Les valeurs $\frac{1}{2}$ et $1$ ne correspondent pas au calcul, et une valeur convient bien, donc la proposition D est fausse. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : c'est la définition de la continuité sur un segment, qui exige la continuité aux deux extrémités du bon côté. Vraie. B : la racine carrée est continue à droite en $0$ et continue sur $]0\,;\,+\infty[$, donc sur $[0\,;\,+\infty[$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : pour tout entier $n$, $\lim_{x\to n^+}\lfloor x\rfloor=n=\lfloor n\rfloor$, mais $\lim_{x\to n^-}\lfloor x\rfloor=n-1\ne n$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : il faut que les deux limites latérales soient égales à $f(a)$. Par exemple, la partie entière est continue à droite en $0$ mais pas à gauche en $0$, donc pas continue en $0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$. », la proposition B : « La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$. » et la proposition C : « La fonction $x\mapsto\lfloor x\rfloor$ est continue à droite en chaque entier, mais pas à gauche en ces points. ».`,
  ],
  "tle-continuite-p6-s2": [
    r`**Étape 1 — Identifier l'expression à utiliser.**
Pour calculer la limite à gauche en $1$, on prend $x<1$ : c'est la première expression qui s'applique, $f(x)=x^2+1$.

**Étape 2 — Calculer la limite.**
La fonction $x\mapsto x^2+1$ est un polynôme, donc continue, et
$$\lim_{x\to 1^-}f(x)=\lim_{x\to 1^-}(x^2+1)=1^2+1=2.$$

**Étape 3 — Comparer avec la limite à droite et $f(1)$.**
Pour $x\ge 1$, $f(x)=2x+1$, donc $\lim_{x\to 1^+}f(x)=3$ et $f(1)=3$. Les limites latérales diffèrent, la fonction n'est pas continue en $1$, mais cela ne change pas la limite à gauche demandée.

> **Conclusion.** On a $\lim_{x\to 1^-}f(x)=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le critère des limites latérales.**
$f$ est continue en $a$ si et seulement si ses limites à gauche et à droite en $a$ existent et valent toutes deux $f(a)$.

**Étape 2 — Appliquer l'hypothèse.**
On suppose que $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ existent et sont toutes deux égales à $f(a)$. Les deux limites latérales coïncident, donc la limite globale $\lim_{x\to a}f(x)$ existe et vaut $f(a)$.

**Étape 3 — Conclure.**
L'égalité $\lim_{x\to a}f(x)=f(a)$ est exactement la définition de la continuité en $a$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le critère.**
$f$ est continue en $a$ si et seulement si ses limites à gauche et à droite en $a$ existent et valent $f(a)$.

**Étape 2 — Analyser les propositions.**
A est incomplète : l'existence des limites latérales ne suffit pas, il faut qu'elles soient égales à $f(a)$. C et D imposent des valeurs particulières ($0$) sans rapport avec la définition.

**Étape 3 — Choisir.**
La proposition B traduit exactement l'égalité des deux limites latérales à $f(a)$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$. ».`,
    r`**Étape 1 — Choisir l'expression pour $x>0$.**
Pour la limite à droite en $0$, on prend $x>0$ : on utilise $f(x)=2x+2$.

**Étape 2 — Calculer la limite.**
La fonction $x\mapsto 2x+2$ est affine, donc continue, et
$$\lim_{x\to 0^+}f(x)=2\times 0+2=2.$$

**Étape 3 — Comparer avec $f(0)$.**
Comme $f(0)=2\times 0+2=2$, on a $\lim_{x\to 0^+}f(x)=f(0)$ : la fonction est continue à droite en $0$. La limite à gauche vaudrait $0^2=0\ne 2$.

> **Conclusion.** On a $\lim_{x\to 0^+}f(x)=\boxed{2}$.`,
    r`**Étape 1 — Calculer les limites latérales.**
Pour $x>0$, $|x|=x$, donc $\lim_{x\to 0^+}|x|=0$. Pour $x<0$, $|x|=-x$, donc $\lim_{x\to 0^-}|x|=0$.

**Étape 2 — Comparer à la valeur en $0$.**
Les deux limites latérales existent et valent $0$, et $|0|=0$. On a donc
$$\lim_{x\to 0^-}|x|=\lim_{x\to 0^+}|x|=|0|=0.$$

**Étape 3 — Choisir la proposition.**
C'est la proposition A qui donne la justification complète. La positivité (B) ou la définition en $0$ (C) ne suffisent pas, et D confond limite finie et limite infinie. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to 0^+}|x|=0$ et $\lim_{x\to 0^-}|x|=0$, valeurs égales à $|0|=0$. ».`,
    r`**Étape 1 — Calculer la limite à gauche et $f(1)$.**
Pour $x<1$, $f(x)=x^2+m$, donc $\lim_{x\to 1^-}f(x)=1+m$. D'autre part $f(1)=1^2+m=1+m$.

**Étape 2 — Calculer la limite à droite.**
Pour $x>1$, $f(x)=2x$, donc $\lim_{x\to 1^+}f(x)=2$.

**Étape 3 — Imposer la continuité.**
$f$ est continue en $1$ si et seulement si les deux limites latérales valent $f(1)$ : il faut $1+m=2$, soit $m=1$.

> **Conclusion.** On a $m=\boxed{1}$.`,
    r`**Étape 1 — Calculer $f(0)$ et les limites latérales.**
On a $f(0)=0^2=0$. Pour $x<0$, $f(x)=x^2$, donc $\lim_{x\to 0^-}f(x)=0$. Pour $x>0$, $f(x)=x$, donc $\lim_{x\to 0^+}f(x)=0$.

**Étape 2 — Comparer.**
Les limites à gauche et à droite en $0$ existent et sont égales :
$$\lim_{x\to 0^-}f(x)=\lim_{x\to 0^+}f(x)=0=f(0).$$

**Étape 3 — Conclure.**
Le critère des limites latérales est vérifié : $f$ est continue en $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite à gauche en $2$.**
Pour $x<2$, $f(x)=2x-1$, donc $\lim_{x\to 2^-}f(x)=2\times 2-1=3$.

**Étape 2 — Calculer la limite à droite en $2$.**
Pour $x\ge 2$, $f(x)=x+1$, donc $\lim_{x\to 2^+}f(x)=2+1=3$.

**Étape 3 — Conclure.**
Les deux limites latérales existent et sont égales à $3$, donc $\lim_{x\to 2}f(x)=3$. De plus $f(2)=3$, donc la fonction $f$ est continue en $2$.

> **Conclusion.** On a $\lim_{x\to 2}f(x)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : c'est le critère des limites latérales, qui caractérise la continuité en $a$. Vraie. B : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$, et en particulier la limite à gauche vaut $f(a)$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : tout polynôme est continu sur $\mathbb{R}$, comme somme et produit de fonctions affines continues. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : l'existence des limites latérales ne suffit pas ; il faut qu'elles soient égales à $f(a)$. Par exemple, $f(x)=x$ si $x\ne 0$ et $f(0)=1$ admet pour limites latérales $0$ en $0$, mais $f(0)=1$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$, alors $f$ est continue en $a$. », la proposition B : « Si $f$ est continue en $a$, alors $\lim_{x\to a^-}f(x)=f(a)$. » et la proposition C : « Toute fonction polynôme est continue sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer $f(1)$ et la limite à droite.**
Pour $x\ge 1$, $f(x)=2x+1$, donc $f(1)=3$ et $\lim_{x\to 1^+}f(x)=3$.

**Étape 2 — Calculer la limite à gauche.**
Pour $x<1$, $f(x)=x+2$, donc $\lim_{x\to 1^-}f(x)=1+2=3$.

**Étape 3 — Choisir la proposition.**
Les limites latérales existent et valent $f(1)=3$, donc $f$ est continue en $1$. Les propositions A et B sont fausses, et D invoque une condition insuffisante. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est continue en $1$ car $\lim_{x\to 1^-}f(x)=\lim_{x\to 1^+}f(x)=3=f(1)$. ».`,
    r`**Étape 1 — Traduire la continuité en $1$.**
Pour $x<1$, $f(x)=x^2$, donc $\lim_{x\to 1^-}f(x)=1$. Pour $x\ge 1$, $f(x)=ax+b$ et $f(1)=a+b$. La continuité en $1$ impose
$$a+b=1.$$

**Étape 2 — Utiliser $f(2)=5$.**
Comme $2\ge 1$, on a $f(2)=2a+b=5$.

**Étape 3 — Résoudre.**
En soustrayant $a+b=1$ de $2a+b=5$, on obtient $a=4$, puis $b=1-4=-3$. La fonction définie par $f(x)=x^2$ si $x<1$ et $f(x)=4x-3$ si $x\ge 1$ vérifie bien les deux conditions.

> **Conclusion.** On a $a=\boxed{4}$.`,
    r`**Étape 1 — Simplifier pour $x\ne 2$.**
On a $x^2-4=(x-2)(x+2)$, donc pour $x\ne 2$,
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Calculer la limite en $2$.**
La fonction $x\mapsto x+2$ est polynomiale, donc continue, et $\lim_{x\to 2}f(x)=2+2=4$.

**Étape 3 — Comparer à $f(2)$.**
On a $\lim_{x\to 2}f(x)=4=f(2)$, donc la limite en $2$ existe et coïncide avec la valeur de $f$ en $2$ : la fonction $f$ est continue en $2$. La valeur $f(2)=4$ comble exactement le trou laissé par le quotient. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une limite de référence.**
On sait que $\lim_{x\to 0}\frac{\sin x}{x}=1$, ce qui correspond à la dérivée de $\sin$ en $0$ et donne la même limite à gauche et à droite.

**Étape 2 — Comparer à $f(0)$.**
On a $f(0)=m$ et $\lim_{x\to 0}f(x)=1$. La fonction est continue en $0$ si et seulement si la limite en $0$ existe et vaut $f(0)$.

**Étape 3 — Conclure.**
Il faut donc $m=1$. Pour cette valeur, les limites latérales valent $1=f(0)$.

> **Conclusion.** On a $m=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$, donc les limites à gauche et à droite existent et valent toutes deux $f(a)$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : l'égalité des limites latérales ne suffit pas ; il faut encore que leur valeur commune soit $f(a)$. Par exemple, $f(x)=x$ si $x\ne 0$ et $f(0)=1$ a deux limites latérales égales à $0$ en $0$, mais $f(0)=1$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : la valeur absolue est continue à droite et à gauche en $0$ (les deux limites y valent $0$) et continue ailleurs. Vraie. D : $x\mapsto\frac{1}{x}$ n'est même pas définie en $0$. Fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ existent et valent $f(a)$. » et la proposition C : « La fonction $x\mapsto|x|$ est continue sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Simplifier pour $x\ne 3$.**
On a $x^2-9=(x-3)(x+3)$, donc pour $x\ne 3$, $f(x)=x+3$.

**Étape 2 — Calculer la limite en $3$.**
La fonction $x\mapsto x+3$ est polynomiale, donc $\lim_{x\to 3}f(x)=3+3=6$.

**Étape 3 — Choisir la proposition.**
On a $\lim_{x\to 3}f(x)=6=f(3)$, donc $f$ est continue en $3$. A et B sont fausses, et C donne une condition insuffisante. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « Oui, car $\lim_{x\to 3}f(x)=6=f(3)$. ».`,
    r`**Étape 1 — Poser $t=\sqrt{x}$.**
Pour $x>0$ et $x\ne 1$, $t=\sqrt{x}\ne 1$ et $x=t^2$, donc
$$f(x)=\frac{t-1}{t^2-1}=\frac{t-1}{(t-1)(t+1)}=\frac{1}{t+1}.$$

**Étape 2 — Calculer la limite en $1$.**
Quand $x\to 1$, $t\to 1$, donc
$$\lim_{x\to 1}f(x)=\frac{1}{1+1}=\frac{1}{2}.$$

**Étape 3 — Imposer la continuité.**
La fonction est continue en $1$ si et seulement si $f(1)=a$ est égal à cette limite : $a=\frac{1}{2}=0,5$.

> **Conclusion.** On a $a=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer les limites latérales en un entier $n$.**
Soit $n\in\mathbb{Z}$. Pour $x\in[n-1\,;\,n[$, $\lfloor x\rfloor=n-1$ et $\lfloor x\rfloor+x=n-1+x\to 2n-1$ quand $x\to n^-$. Pour $x\in[n\,;\,n+1[$, $\lfloor x\rfloor+x=n+x\to 2n$ quand $x\to n^+$.

**Étape 2 — Comparer à $f(n)$.**
On a $f(n)=n+n=2n$. La limite à gauche vaut $2n-1$ et la limite à droite vaut $2n$.

**Étape 3 — Conclure.**
Comme $\lim_{x\to n^-}f(x)=2n-1\ne 2n=f(n)$, la fonction $f$ n'est pas continue à gauche en $n$, donc pas continue en $n$. C'est vrai pour tout entier $n$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 1$,
$$f(x)=\frac{\bigl(\sqrt{x^2+3}-2\bigr)\bigl(\sqrt{x^2+3}+2\bigr)}{(x-1)\bigl(\sqrt{x^2+3}+2\bigr)}=\frac{x^2-1}{(x-1)\bigl(\sqrt{x^2+3}+2\bigr)}.$$

**Étape 2 — Simplifier et calculer la limite.**
Or $x^2-1=(x-1)(x+1)$, donc pour $x\ne 1$, $f(x)=\frac{x+1}{\sqrt{x^2+3}+2}$. Ainsi
$$\lim_{x\to 1}f(x)=\frac{1+1}{\sqrt{4}+2}=\frac{2}{4}=\frac{1}{2}.$$

**Étape 3 — Imposer la continuité.**
La continuité en $1$ impose $f(1)=a=\frac{1}{2}=0,5$.

> **Conclusion.** On a $a=\boxed{0.5}$.`,
    r`**Étape 1 — Étudier la continuité sur $\mathbb{R}^*$.**
Pour $x>0$, $f(x)=\frac{x}{x}=1$ ; pour $x<0$, $f(x)=\frac{-x}{x}=-1$. Sur chacun des intervalles $]0\,;\,+\infty[$ et $]-\infty\,;\,0[$, $f$ est constante, donc continue.

**Étape 2 — Étudier le point $0$.**
On a $\lim_{x\to 0^+}f(x)=1$ et $\lim_{x\to 0^-}f(x)=-1$. Ces limites latérales sont différentes, donc $f$ n'est pas continue en $0$, même si $f(0)=1$.

**Étape 3 — Compter les points de discontinuité.**
Le seul point de discontinuité est $0$ : il y en a exactement $1$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$, donc les limites à gauche et à droite existent et valent $f(a)$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : en $0$, $\lim_{x\to 0^+}|x|=0$ et $\lim_{x\to 0^-}|x|=0$, valeurs égales à $|0|=0$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : la partie entière est discontinue en chaque entier ($\lim_{x\to n^-}\lfloor x\rfloor=n-1\ne n$). Fausse. D : il manque l'égalité avec $f(a)$ ; par exemple $f(x)=x$ si $x\ne 0$ et $f(0)=1$ a deux limites latérales égales à $0$ mais $f(0)=1$. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors ses limites à gauche et à droite en $a$ existent et valent $f(a)$. » et la proposition B : « La fonction $x\mapsto|x|$ est continue en $0$. ».`,
  ],
  "tle-continuite-p6-s3": [
    r`**Étape 1 — Reconnaître un polynôme.**
La fonction $f(x)=x^2+3x-1$ est une fonction polynôme, donc elle est continue sur $\mathbb{R}$.

**Étape 2 — Calculer la limite.**
Pour une fonction continue en $2$, la limite s'obtient en évaluant :
$$\lim_{x\to 2}f(x)=f(2)=2^2+3\times 2-1=4+6-1=9.$$

**Étape 3 — Conclure.**
On a bien $\lim_{x\to 2}f(x)=9$. On peut aussi le voir par opérations : $x\mapsto x^2$, $x\mapsto 3x$ et la constante $-1$ sont continues en $2$, donc leur somme l'est aussi.

> **Conclusion.** On a $\lim_{x\to 2}f(x)=\boxed{9}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ et $g$ sont continues en $a$, alors $f+g$ est continue en $a$.

**Étape 2 — Vérifier avec les limites.**
Par opérations sur les limites,
$$\lim_{x\to a}(f+g)(x)=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=f(a)+g(a)=(f+g)(a).$$

**Étape 3 — Conclure.**
La fonction $f+g$ vérifie donc la définition de la continuité en $a$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Énoncer le théorème sur le quotient.**
Si $f$ et $g$ sont continues en $a$ et si $g(a)\ne 0$, alors $\frac{f}{g}$ est continue en $a$.

**Étape 2 — Justifier.**
La limite du quotient est le quotient des limites :
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{f(a)}{g(a)},$$
car $g(a)\ne 0$.

**Étape 3 — Choisir la proposition.**
A et B sont des conditions trop faibles ou fausses, et D est absurde. Seule la proposition C correspond au théorème.

> **Conclusion.** La bonne réponse est la proposition C : « c'est un quotient de fonctions continues en $a$ dont le dénominateur ne s'annule pas en $a$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du quotient.**
Le numérateur $x\mapsto x+1$ et le dénominateur $x\mapsto x-3$ sont des polynômes, donc continus en $2$. De plus $2-3=-1\ne 0$.

**Étape 2 — Calculer la limite.**
Par quotient de limites,
$$\lim_{x\to 2}f(x)=\frac{2+1}{2-3}=\frac{3}{-1}=-3.$$

**Étape 3 — Conclure.**
La fonction $f$ est continue en $2$ et $\lim_{x\to 2}f(x)=f(2)=-3$.

> **Conclusion.** On a $\lim_{x\to 2}f(x)=\boxed{-3}$.`,
    r`**Étape 1 — Éliminer les quotients.**
$x\mapsto\frac{1}{x}$ n'est pas définie en $0$ et $x\mapsto\frac{1}{x-1}$ n'est pas définie en $1$ : elles ne sont pas continues sur $[0\,;\,+\infty[$.

**Étape 2 — Éliminer $\sqrt{x-1}$.**
$x\mapsto\sqrt{x-1}$ n'est définie que sur $[1\,;\,+\infty[$ : elle non plus n'est pas continue sur tout $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$ : c'est une conséquence du théorème sur la racine carrée. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto\sqrt{x}$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Le numérateur $2x+1$ et le dénominateur $x^2+1$ sont des polynômes, donc continus en $1$. De plus $1^2+1=2\ne 0$.

**Étape 2 — Calculer.**
Par continuité du quotient en $1$,
$$f(1)=\frac{2\times 1+1}{1^2+1}=\frac{3}{2}=1,5.$$

**Étape 3 — Conclure.**
La fonction $f$ est continue sur $\mathbb{R}$ car $x^2+1>0$ pour tout réel $x$, donc $\lim_{x\to 1}f(x)=f(1)=1,5$.

> **Conclusion.** On a $f(1)=\boxed{1.5}$.`,
    r`**Étape 1 — Énoncer le théorème de composition.**
Si $f$ est continue sur $I$ et $g$ est continue sur un intervalle contenant $f(I)$, alors $g\circ f$ est continue sur $I$.

**Étape 2 — Vérifier point par point.**
Pour $a\in I$, $f$ est continue en $a$, donc $\lim_{x\to a}f(x)=f(a)$. La fonction $g$ étant continue en $f(a)$, on obtient $\lim_{x\to a}g(f(x))=g(f(a))$.

**Étape 3 — Conclure.**
Ainsi $g\circ f$ est continue en tout point $a$ de $I$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier la continuité.**
Sur $[0\,;\,+\infty[$, la fonction $x\mapsto\sqrt{x}$ est continue et la fonction $x\mapsto x^2$ est un polynôme, donc continue.

**Étape 2 — Utiliser la somme.**
La somme de deux fonctions continues sur $[0\,;\,+\infty[$ est continue sur cet intervalle. Ainsi $f$ est continue en $4$, et
$$f(4)=\sqrt{4}+4^2=2+16=18.$$

**Étape 3 — Conclure.**
On a $\lim_{x\to 4}f(x)=f(4)=18$.

> **Conclusion.** On a $\lim_{x\to 4}f(x)=\boxed{18}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : la somme de deux fonctions continues sur un intervalle est continue sur cet intervalle. Vraie. B : le produit de deux fonctions continues en $a$ est continu en $a$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : le quotient $f/g$ n'est continu en $a$ que si $g(a)\ne 0$. Par exemple $x\mapsto\frac{1}{x}$ n'est pas continue en $0$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : toute fonction polynôme est continue sur $\mathbb{R}$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de deux fonctions continues sur un intervalle est continue sur cet intervalle. », la proposition B : « Le produit de deux fonctions continues en $a$ est continu en $a$. » et la proposition D : « Toute fonction polynôme est continue sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Chercher l'ensemble de définition.**
La fonction $f(x)=\frac{x+2}{x-1}$ est définie si et seulement si $x\ne 1$, donc sur $]-\infty\,;\,1[\cup]1\,;\,+\infty[$.

**Étape 2 — Appliquer le théorème du quotient.**
Sur chacun des intervalles $]-\infty\,;\,1[$ et $]1\,;\,+\infty[$, le numérateur et le dénominateur sont continus et le dénominateur ne s'annule pas. Donc $f$ est continue sur chacun de ces intervalles.

**Étape 3 — Choisir la proposition.**
$f$ n'est pas définie en $1$, donc pas continue sur $\mathbb{R}$, et elle n'est pas continue seulement en $0$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
Pour $x\ge 0$, $x^2-1=(x-1)(x+1)=(\sqrt{x}-1)(\sqrt{x}+1)(x+1)$.

**Étape 2 — Simplifier pour $x\ne 1$.**
En divisant par $\sqrt{x}-1\ne 0$,
$$f(x)=(\sqrt{x}+1)(x+1).$$

**Étape 3 — Calculer la limite.**
La fonction obtenue est continue en $1$ (produit de fonctions continues), donc
$$\lim_{x\to 1}f(x)=(\sqrt{1}+1)(1+1)=2\times 2=4.$$

> **Conclusion.** On a $\lim_{x\to 1}f(x)=\boxed{4}$.`,
    r`**Étape 1 — Décomposer la fonction.**
La fonction $u(x)=x^2+1$ est un polynôme, donc continue sur $\mathbb{R}$, et $u(x)\ge 1>0$ pour tout réel $x$.

**Étape 2 — Composer avec la racine carrée.**
La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$, intervalle qui contient $u(\mathbb{R})\subset[1\,;\,+\infty[$. Par composition, $f=\sqrt{\cdot}\circ u$ est continue sur $\mathbb{R}$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : $f$ est continue sur $\mathbb{R}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$,
$$f(x)=\frac{\bigl(\sqrt{x^2+16}-4\bigr)\bigl(\sqrt{x^2+16}+4\bigr)}{x^2\bigl(\sqrt{x^2+16}+4\bigr)}=\frac{x^2}{x^2\bigl(\sqrt{x^2+16}+4\bigr)}.$$

**Étape 2 — Simplifier.**
Comme $x\ne 0$, on simplifie par $x^2$ : $f(x)=\frac{1}{\sqrt{x^2+16}+4}$.

**Étape 3 — Calculer la limite.**
La fonction obtenue est continue en $0$ et vaut $\frac{1}{\sqrt{16}+4}=\frac{1}{8}=0,125$.

> **Conclusion.** On a $\lim_{x\to 0}f(x)=\boxed{0.125}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est le théorème de composition des fonctions continues. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $x\mapsto x^2+1$ est continue sur $\mathbb{R}$ à valeurs dans $[1\,;\,+\infty[$, et la racine carrée est continue sur $[0\,;\,+\infty[$ : par composition, $x\mapsto\sqrt{x^2+1}$ est continue sur $\mathbb{R}$. Vraie. D : $x\mapsto\frac{1}{x-2}$ est un quotient de fonctions continues dont le dénominateur ne s'annule pas sur $]2\,;\,+\infty[$ : elle y est continue. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : le quotient $f/g$ exige $g(a)\ne 0$ ; sans cette condition, rien ne garantit la continuité. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$ et $g$ continue en $f(a)$, alors $g\circ f$ est continue en $a$. », la proposition B : « La fonction $x\mapsto\sqrt{x^2+1}$ est continue sur $\mathbb{R}$. » et la proposition D : « La fonction $x\mapsto\frac{1}{x-2}$ est continue sur $]2\,;\,+\infty[$. ».`,
    r`**Étape 1 — Déterminer l'ensemble de définition.**
La fonction $f(x)=\sqrt{x-1}$ est définie si et seulement si $x-1\ge 0$, c'est-à-dire $x\ge 1$ : son domaine est $[1\,;\,+\infty[$.

**Étape 2 — Justifier la continuité.**
Sur $[1\,;\,+\infty[$, $f$ est la composée de $x\mapsto x-1$, polynôme continu, et de la racine carrée, continue sur $[0\,;\,+\infty[$, avec $x-1\ge 0$. Par composition, $f$ est continue sur $[1\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.**
Le plus grand intervalle sur lequel $f$ est définie et continue est donc $[1\,;\,+\infty[$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ge 0$ et $x\ne 1$,
$$f(x)=\frac{\bigl(\sqrt{x+3}-2\bigr)\bigl(\sqrt{x+3}+2\bigr)}{(x-1)\bigl(\sqrt{x+3}+2\bigr)}=\frac{x+3-4}{(x-1)\bigl(\sqrt{x+3}+2\bigr)}.$$

**Étape 2 — Simplifier.**
Or $x+3-4=x-1$, donc pour $x\ne 1$,
$$f(x)=\frac{1}{\sqrt{x+3}+2}.$$

**Étape 3 — Calculer la limite et conclure.**
La fonction obtenue est continue en $1$, donc $\lim_{x\to 1}f(x)=\frac{1}{\sqrt{4}+2}=\frac{1}{4}=0,25$. La continuité en $1$ impose $a=0,25$.

> **Conclusion.** On a $a=\boxed{0.25}$.`,
    r`**Étape 1 — Étudier le signe de $x^2+x+1$.**
Le discriminant de $x^2+x+1$ est $\Delta=1^2-4\times 1\times 1=-3<0$, et le coefficient de $x^2$ est $1>0$. Donc $x^2+x+1>0$ pour tout réel $x$.

**Étape 2 — Composer avec la racine carrée.**
Le polynôme $u(x)=x^2+x+1$ est continu sur $\mathbb{R}$ et à valeurs dans $]0\,;\,+\infty[$. Comme la racine carrée est continue sur $[0\,;\,+\infty[$, la composée $f=\sqrt{\cdot}\circ u$ est continue sur $\mathbb{R}$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : $f$ est continue sur $\mathbb{R}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser $t=\sqrt{x}$.**
Pour $x\ge 0$ et $x\ne 4$, $t=\sqrt{x}\ne 2$, $x=t^2$ et $x\sqrt{x}=t^3$. Ainsi
$$f(x)=\frac{t^3-8}{t^2-4}.$$

**Étape 2 — Factoriser.**
On a $t^3-8=(t-2)(t^2+2t+4)$ et $t^2-4=(t-2)(t+2)$, donc pour $t\ne 2$,
$$f(x)=\frac{t^2+2t+4}{t+2}.$$

**Étape 3 — Calculer la limite en $4$.**
Quand $x\to 4$, $t\to 2$, donc $\lim_{x\to 4}f(x)=\frac{4+4+4}{2+2}=\frac{12}{4}=3$.

> **Conclusion.** On a $\lim_{x\to 4}f(x)=\boxed{3}$.`,
    r`**Étape 1 — Factoriser le dénominateur.**
On a $x^2-3x+2=(x-1)(x-2)$. La fonction $f(x)=\frac{x^2+1}{x^2-3x+2}$ est donc définie sur $\mathbb{R}\setminus\{1\,;\,2\}$.

**Étape 2 — Appliquer le théorème du quotient.**
Sur chaque intervalle de son domaine, le numérateur et le dénominateur sont continus et le dénominateur ne s'annule pas : $f$ est continue sur $]-\infty\,;\,1[$, sur $]1\,;\,2[$ et sur $]2\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.**
Les propositions A, B et D contiennent $1$ ou $2$, où $f$ n'est pas définie. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $]1\,;\,2[$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : c'est le théorème de composition des fonctions continues. Vraie. B : si $f$ est continue en $a$ et $f(a)\ne 0$, alors $1/f$ est un quotient de fonctions continues dont le dénominateur ne s'annule pas en $a$, donc $1/f$ est continue en $a$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : $x^2+x+1$ a pour discriminant $-3<0$, donc il est strictement positif sur $\mathbb{R}$ ; par composition avec la racine carrée, $x\mapsto\sqrt{x^2+x+1}$ est continue sur $\mathbb{R}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : une fonction rationnelle n'est pas forcément définie sur $\mathbb{R}$ ; par exemple $x\mapsto\frac{1}{x}$ n'est pas définie en $0$. Elle est seulement continue sur chaque intervalle de son domaine. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La composée de deux fonctions continues sur des intervalles adaptés est continue. », la proposition B : « Si $f$ est continue en $a$ et $f(a)\ne 0$, alors $1/f$ est continue en $a$. » et la proposition C : « La fonction $x\mapsto\sqrt{x^2+x+1}$ est continue sur $\mathbb{R}$. ».`,
  ],
  "tle-continuite-p6-s4": [
    r`**Étape 1 — Simplifier pour $x\ne 1$.**
On a $x^2-1=(x-1)(x+1)$, donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction $x\mapsto x+1$ est polynomiale, donc continue, et
$$\lim_{x\to 1}f(x)=1+1=2.$$

**Étape 3 — Définir le prolongement.**
La limite en $1$ existe et est finie : le prolongement par continuité de $f$ en $1$ est $\tilde f(1)=2$, avec $\tilde f(x)=x+1$ sur $\mathbb{R}$.

> **Conclusion.** On a $\tilde f(1)=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition.**
Soit $f$ définie sur un intervalle privé de $a$. Si $\lim_{x\to a}f(x)=\ell$ existe et est finie, on prolonge $f$ en posant $\tilde f(a)=\ell$ et $\tilde f(x)=f(x)$ pour $x\ne a$.

**Étape 2 — Vérifier la continuité du prolongement.**
Alors $\lim_{x\to a}\tilde f(x)=\lim_{x\to a}f(x)=\ell=\tilde f(a)$, donc $\tilde f$ est continue en $a$.

**Étape 3 — Conclure.**
L'existence d'une limite finie en $a$ suffit à assurer un prolongement par continuité. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Simplifier $f$.**
Pour $x\ne 1$, $x^2-1=(x-1)(x+1)$, donc $f(x)=x+1$.

**Étape 2 — Identifier le prolongement.**
La fonction $x\mapsto x+1$ est définie et continue en $1$, et coïncide avec $f$ pour $x\ne 1$. C'est donc le prolongement par continuité de $f$ en $1$.

**Étape 3 — Choisir la proposition.**
Les fonctions $x\mapsto x-1$, $x\mapsto x^2+1$ et $x\mapsto 2x$ ne coïncident pas avec $f(x)$ pour tout $x\ne 1$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto x+1$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On a $x^2-3x+2=(x-1)(x-2)$, donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(x-2)}{x-1}=x-2.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction $x\mapsto x-2$ est affine, donc continue, et
$$\lim_{x\to 1}f(x)=1-2=-1.$$

**Étape 3 — Conclure.**
Le prolongement par continuité en $1$ vaut $\tilde f(1)=-1$, et $\tilde f(x)=x-2$ pour tout réel $x$.

> **Conclusion.** On a $\tilde f(1)=\boxed{-1}$.`,
    r`**Étape 1 — Chercher la limite en $0$.**
La fonction $f(x)=\frac{1}{x}$ est définie sur $\mathbb{R}^*$. Quand $x\to 0^+$, $\frac{1}{x}\to+\infty$ ; quand $x\to 0^-$, $\frac{1}{x}\to-\infty$.

**Étape 2 — Appliquer le critère de prolongement.**
Un prolongement par continuité en $0$ exigerait que $\lim_{x\to 0}f(x)$ existe et soit finie. Ce n'est pas le cas ici.

**Étape 3 — Choisir la proposition.**
A et B proposent une valeur finie, ce qui est impossible ; D invoque la définition sur $\mathbb{R}^*$, qui ne suffit pas. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « Non, car $\lim_{x\to 0^+}f(x)=+\infty$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$ et $x\ge -\frac{1}{2}$,
$$f(x)=\frac{\bigl(\sqrt{2x+1}-1\bigr)\bigl(\sqrt{2x+1}+1\bigr)}{x\bigl(\sqrt{2x+1}+1\bigr)}=\frac{2x+1-1}{x\bigl(\sqrt{2x+1}+1\bigr)}.$$

**Étape 2 — Simplifier et calculer la limite.**
Comme $x\ne 0$, $f(x)=\frac{2}{\sqrt{2x+1}+1}$, donc
$$\lim_{x\to 0}f(x)=\frac{2}{\sqrt{1}+1}=1.$$

**Étape 3 — Conclure.**
La limite en $0$ existe et vaut $1$ : le prolongement par continuité vérifie $\tilde f(0)=1$.

> **Conclusion.** On a $\tilde f(0)=\boxed{1}$.`,
    r`**Étape 1 — Étudier le comportement en $0$.**
Quand $x\to 0$, la quantité $\frac{1}{x}$ prend des valeurs aussi grandes que l'on veut en valeur absolue, et $\sin\left(\frac{1}{x}\right)$ oscille entre $-1$ et $1$.

**Étape 2 — Exhiber deux suites.**
Pour $u_n=\frac{1}{\frac{\pi}{2}+2n\pi}$ et $v_n=\frac{1}{-\frac{\pi}{2}+2n\pi}$, on a $u_n\to 0$ et $v_n\to 0$, mais $f(u_n)=1$ et $f(v_n)=-1$.

**Étape 3 — Conclure.**
Les images par $f$ ne tendent pas vers une même valeur : $\lim_{x\to 0}f(x)$ n'existe pas. Aucun prolongement par continuité en $0$ n'est possible. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Factoriser $x^3-1$.**
On a $x^3-1=(x-1)(x^2+x+1)$, donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(x^2+x+1)}{x-1}=x^2+x+1.$$

**Étape 2 — Calculer la limite en $1$.**
Le polynôme $x^2+x+1$ est continu, donc
$$\lim_{x\to 1}f(x)=1^2+1+1=3.$$

**Étape 3 — Conclure.**
Le prolongement par continuité en $1$ est $\tilde f(x)=x^2+x+1$ sur $\mathbb{R}$, et $\tilde f(1)=3$. Ce prolongement est un polynôme, donc continu sur $\mathbb{R}$, et il coïncide avec $f$ pour tout $x\ne 1$.

> **Conclusion.** On a $\tilde f(1)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'existence d'un prolongement par continuité $\tilde f$ en $a$ donne $\lim_{x\to a}f(x)=\lim_{x\to a}\tilde f(x)=\tilde f(a)$, une limite finie. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : si $\tilde f$ et $\tilde g$ prolongent $f$ par continuité en $a$, alors $\tilde f(a)=\lim_{x\to a}f(x)=\tilde g(a)$, et elles coïncident ailleurs avec $f$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : au contraire, le prolongement sert précisément à rendre continue une fonction non définie en $a$. Fausse. D : par définition, $\tilde f(x)=f(x)$ pour tout $x$ du domaine de $f$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un prolongement par continuité en $a$, alors $\lim_{x\to a}f(x)$ existe et est finie. », la proposition B : « Le prolongement par continuité de $f$ en $a$, s'il existe, est unique. » et la proposition D : « Le prolongement $\tilde f$ coïncide avec $f$ sur son domaine de définition. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$ et $x\ge -2$,
$$f(x)=\frac{\bigl(\sqrt{x+2}-\sqrt{2}\bigr)\bigl(\sqrt{x+2}+\sqrt{2}\bigr)}{x\bigl(\sqrt{x+2}+\sqrt{2}\bigr)}=\frac{x}{x\bigl(\sqrt{x+2}+\sqrt{2}\bigr)}.$$

**Étape 2 — Simplifier et calculer la limite.**
Pour $x\ne 0$, $f(x)=\frac{1}{\sqrt{x+2}+\sqrt{2}}$, donc
$$\lim_{x\to 0}f(x)=\frac{1}{2\sqrt{2}}=\frac{\sqrt{2}}{4}.$$

**Étape 3 — Choisir la proposition.**
Le prolongement par continuité vérifie $\tilde f(0)=\frac{\sqrt{2}}{4}$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt{2}}{4}$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On a $2x^2+x-3=(x-1)(2x+3)$ : en développant, $2x^2+3x-2x-3=2x^2+x-3$. Donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(2x+3)}{x-1}=2x+3.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction affine $x\mapsto 2x+3$ est continue, et
$$\lim_{x\to 1}f(x)=2\times 1+3=5.$$

**Étape 3 — Conclure.**
Le prolongement par continuité en $1$ vaut $\tilde f(1)=5$.

> **Conclusion.** On a $\tilde f(1)=\boxed{5}$.`,
    r`**Étape 1 — Simplifier $f$ pour $x\ne 1$.**
On a $x^3-1=(x-1)(x^2+x+1)$, donc pour $x\ne 1$, $f(x)=x^2+x+1$.

**Étape 2 — Vérifier la continuité du prolongement.**
La fonction $\tilde f(x)=x^2+x+1$, définie sur $\mathbb{R}$, est un polynôme donc continue, et elle coïncide avec $f$ pour $x\ne 1$.

**Étape 3 — Conclure.**
En $1$, $\tilde f(1)=3$ et $\lim_{x\to 1}f(x)=3$, donc $\tilde f$ est bien le prolongement par continuité de $f$ sur $\mathbb{R}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne 0$ et $x\ge -16$,
$$f(x)=\frac{\bigl(\sqrt{x+16}-4\bigr)\bigl(\sqrt{x+16}+4\bigr)}{x\bigl(\sqrt{x+16}+4\bigr)}=\frac{x}{x\bigl(\sqrt{x+16}+4\bigr)}.$$

**Étape 2 — Simplifier.**
Comme $x\ne 0$, $f(x)=\frac{1}{\sqrt{x+16}+4}$, donc
$$\lim_{x\to 0}f(x)=\frac{1}{\sqrt{16}+4}=\frac{1}{8}=0,125.$$

**Étape 3 — Conclure.**
Le prolongement par continuité en $0$ vaut $\tilde f(0)=0,125$.

> **Conclusion.** On a $\tilde f(0)=\boxed{0.125}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $\lim_{x\to a}f(x)=\ell$ est finie, le prolongement par continuité est défini par $\tilde f(a)=\ell$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : pour $x>0$, $\frac{|x|}{x}=1$, et pour $x<0$, $\frac{|x|}{x}=-1$. Les limites à droite et à gauche en $0$ diffèrent, donc la limite en $0$ n'existe pas : pas de prolongement par continuité. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : pour $x\ne 2$, $\frac{x^2-4}{x-2}=x+2\to 4$, donc le prolongement existe et vaut $4$ en $2$. Vraie. D : c'est faux, comme le montrent $x\mapsto\sin\left(\frac{1}{x}\right)$ ou $x\mapsto\frac{|x|}{x}$. Fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=\ell$ finie, alors le prolongement par continuité de $f$ en $a$ vaut $\ell$ en $a$. » et la proposition C : « La fonction $x\mapsto\frac{x^2-4}{x-2}$ définie sur $\mathbb{R}\setminus\{2\}$ admet un prolongement par continuité en $2$, et $\tilde f(2)=4$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On a $x^2+x-2=(x-1)(x+2)$, donc pour $x\ne 1$,
$$f(x)=\frac{(x-1)(x+2)}{x-1}=x+2.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction $x\mapsto x+2$ est continue, donc $\lim_{x\to 1}f(x)=1+2=3$.

**Étape 3 — Choisir la proposition.**
Le prolongement par continuité en $1$ est $\tilde f(1)=3$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ge -\frac{1}{3}$ et $x\ne 5$,
$$f(x)=\frac{\bigl(\sqrt{3x+1}-4\bigr)\bigl(\sqrt{3x+1}+4\bigr)}{(x-5)\bigl(\sqrt{3x+1}+4\bigr)}=\frac{3x+1-16}{(x-5)\bigl(\sqrt{3x+1}+4\bigr)}.$$

**Étape 2 — Simplifier.**
Or $3x-15=3(x-5)$, donc pour $x\ne 5$,
$$f(x)=\frac{3}{\sqrt{3x+1}+4}.$$

**Étape 3 — Calculer la limite et conclure.**
La fonction obtenue est continue en $5$, donc $\lim_{x\to 5}f(x)=\frac{3}{\sqrt{16}+4}=\frac{3}{8}=0,375$. Le prolongement vérifie $\tilde f(5)=0,375$.

> **Conclusion.** On a $\tilde f(5)=\boxed{0.375}$.`,
    r`**Étape 1 — Majorer la fonction.**
Pour $x\ne 0$, $\left|\sin\left(\frac{1}{x}\right)\right|\le 1$, donc
$$|f(x)|=\left|x\sin\left(\frac{1}{x}\right)\right|\le |x|.$$

**Étape 2 — Calculer la limite en $0$.**
Comme $\lim_{x\to 0}|x|=0$, le théorème des gendarmes donne $\lim_{x\to 0}|f(x)|=0$, donc $\lim_{x\to 0}f(x)=0$.

**Étape 3 — Conclure.**
La limite en $0$ existe et vaut $0$ : en posant $\tilde f(0)=0$ et $\tilde f(x)=f(x)$ pour $x\ne 0$, on obtient le prolongement par continuité de $f$ en $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser avec $\sqrt{x}$.**
Pour $x\ge 0$ et $x\ne 1$, on a $x-1=(\sqrt{x}-1)(\sqrt{x}+1)$ et $1-\sqrt{x}=-(\sqrt{x}-1)$.

**Étape 2 — Simplifier.**
En divisant par $\sqrt{x}-1\ne 0$,
$$f(x)=\frac{(\sqrt{x}-1)(\sqrt{x}+1)}{-(\sqrt{x}-1)}=-(\sqrt{x}+1).$$

**Étape 3 — Calculer la limite et conclure.**
La fonction $x\mapsto -(\sqrt{x}+1)$ est continue en $1$, donc
$$\lim_{x\to 1}f(x)=-(1+1)=-2.$$
Le prolongement par continuité vérifie $\tilde f(1)=-2$.

> **Conclusion.** On a $\tilde f(1)=\boxed{-2}$.`,
    r`**Étape 1 — Calculer la limite en $0$.**
On sait que $\lim_{x\to 0}\frac{\sin x}{x}=1$ : cette limite existe et est finie.

**Étape 2 — Construire le prolongement.**
En posant $\tilde f(0)=1$ et $\tilde f(x)=\frac{\sin x}{x}$ pour $x\ne 0$, on obtient une fonction continue en $0$, donc un prolongement par continuité.

**Étape 3 — Compter les prolongements.**
Un prolongement par continuité doit prendre en $0$ la valeur de la limite, ici $1$ : il n'y a qu'une seule valeur possible, donc un seul prolongement. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : un prolongement par continuité exige une limite finie en $a$ ; une limite infinie l'interdit. Vraie. B : pour $x\ne 1$, $\frac{x^2-1}{x-1}=x+1$, et cette fonction affine est continue en $1$ avec la valeur $2$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : quand $x\to 0$, $\frac{1}{x}$ devient arbitrairement grand et $\sin\left(\frac{1}{x}\right)$ oscille entre $-1$ et $1$ : la limite en $0$ n'existe pas. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : pour $x\ne 2$, $\frac{x^2-4}{x-2}=x+2$, qui tend vers $4$ quand $x\to 2$. Le prolongement vérifie donc $\tilde f(2)=4$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ n'admet pas de prolongement par continuité en $a$. », la proposition B : « Le prolongement par continuité en $1$ de $x\mapsto\frac{x^2-1}{x-1}$ est $x\mapsto x+1$. » et la proposition D : « Le prolongement par continuité en $2$ de $x\mapsto\frac{x^2-4}{x-2}$ vérifie $\tilde f(2)=4$. ».`,
  ],
  "tle-continuite-p7-s0": [
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
La fonction $f(x)=x^2$ est un polynôme, donc continue sur $[0\,;\,3]$. On a $f(0)=0$ et $f(3)=9$.

**Étape 2 — Vérifier que $4$ est entre $f(0)$ et $f(3)$.**
On a $0\le 4\le 9$, donc le TVI garantit l'existence d'au moins un $c\in[0\,;\,3]$ tel que $f(c)=4$.

**Étape 3 — Résoudre.**
L'équation $x^2=4$ donne $x=2$ ou $x=-2$ ; seul $2$ appartient à $[0\,;\,3]$. La solution est donc $c=2$.

> **Conclusion.** On a $c=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le TVI.**
Si $f$ est continue sur $[a\,;\,b]$ avec $a<b$, alors pour tout réel $k$ tel que $\min(f(a),f(b))\le k\le\max(f(a),f(b))$, il existe au moins un $c\in[a\,;\,b]$ avec $f(c)=k$.

**Étape 2 — Reconnaître l'énoncé.**
« $k$ compris entre $f(a)$ et $f(b)$ » signifie exactement que $k$ est compris entre le minimum et le maximum de $f(a)$ et $f(b)$.

**Étape 3 — Conclure.**
L'affirmation est donc la formulation même du théorème des valeurs intermédiaires. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler les hypothèses.**
Le TVI s'applique à une fonction définie sur un segment $[a\,;\,b]$ et continue sur tout ce segment.

**Étape 2 — Analyser les propositions.**
La définition en $[a\,;\,b]$ (A) ne suffit pas, la croissance (C) n'est pas nécessaire, et la condition $f(a)\,f(b)<0$ (D) concerne seulement le corollaire pour $k=0$.

**Étape 3 — Choisir.**
Seule la proposition B donne l'hypothèse correcte du TVI.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est continue sur $[a\,;\,b]$. ».`,
    r`**Étape 1 — Vérifier la continuité.**
La fonction affine $f(x)=2x-3$ est continue sur $[1\,;\,5]$, avec $f(1)=-1$ et $f(5)=7$.

**Étape 2 — Vérifier que $3$ est entre les valeurs aux bornes.**
On a $-1\le 3\le 7$, donc le TVI assure l'existence d'une solution de $f(x)=3$ dans $[1\,;\,5]$.

**Étape 3 — Résoudre.**
$2x-3=3$ donne $2x=6$, soit $x=3$, qui appartient bien à $[1\,;\,5]$.

> **Conclusion.** On a $x=\boxed{3}$.`,
    r`**Étape 1 — Appliquer le TVI avec $k=0$.**
$f$ est continue sur $[0\,;\,2]$, et $f(0)=-1\le 0\le 5=f(2)$. Le TVI garantit donc une solution de $f(x)=0$ dans $[0\,;\,2]$.

**Étape 2 — Éliminer les autres propositions.**
Le TVI n'apporte aucune information sur la croissance (B) ni sur la valeur en $1$ (C). Pour $k=6$, on a $6>5=f(2)$, donc le TVI ne s'applique pas (D).

**Étape 3 — Choisir.**
Seule la proposition A est garantie par le théorème.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $f(x)=0$ admet au moins une solution dans $[0\,;\,2]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^2+1$ est un polynôme, donc continue sur $[0\,;\,4]$. On a $f(0)=1$ et $f(4)=17$.

**Étape 2 — Encadrer $k=10$.**
Comme $1\le 10\le 17$, le TVI garantit une solution de $f(x)=10$ dans $[0\,;\,4]$.

**Étape 3 — Résoudre.**
$x^2+1=10$ donne $x^2=9$, soit $x=3$ ou $x=-3$. Seul $3$ est dans $[0\,;\,4]$ : la valeur $-3$ est écartée car elle n'appartient pas au segment de travail.

> **Conclusion.** On a $x=\boxed{3}$.`,
    r`**Étape 1 — Rappeler le TVI.**
Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, il existe $c\in[a\,;\,b]$ tel que $f(c)=k$.

**Étape 2 — Pourquoi $c$ n'est-il pas une borne ?**
Si $k$ est strictement entre $f(a)$ et $f(b)$, alors $k\ne f(a)$ et $k\ne f(b)$. Or si $c=a$ alors $f(c)=f(a)$, ce qui donnerait $k=f(a)$, exclu ; le même raisonnement vaut pour $b$. Donc $c$ ne peut être ni $a$ ni $b$, et $c\in\,]a\,;\,b[$.

**Étape 3 — Conclure.**
L'affirmation est vraie : c'est la précision apportée par le TVI lorsque $k$ est strictement compris entre les valeurs aux bornes.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^2$ est continue sur $[-3\,;\,3]$, avec $f(-3)=9$ et $f(3)=9$. La valeur $k=5$ est bien comprise entre $f(-3)$ et $f(3)$.

**Étape 2 — Résoudre l'équation.**
$$x^2=5 \quad \text{équivaut à} \quad x=\sqrt{5} \quad \text{ou} \quad x=-\sqrt{5}.$$

**Étape 3 — Compter les solutions.**
Or $\sqrt{5}\approx 2,24$, donc $\sqrt{5}$ et $-\sqrt{5}$ appartiennent tous deux à $[-3\,;\,3]$ : l'équation admet $2$ solutions, alors que le TVI n'en garantissait qu'une au moins.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'image d'un intervalle par une fonction continue est un intervalle. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : c'est exactement le contenu du TVI : tout réel compris entre $f(a)$ et $f(b)$ a un antécédent dans $[a\,;\,b]$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : sans stricte monotonie, il peut y avoir plusieurs solutions (par exemple $x^2=1$ sur $[-2\,;\,2]$). Fausse. D : le TVI ne demande aucun signe particulier pour $f(a)$ et $f(b)$ ; c'est le corollaire pour $k=0$ qui utilise $f(a)\,f(b)\le 0$. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors $f([a\,;\,b])$ est un intervalle. » et la proposition B : « Si $f$ est continue sur $[a\,;\,b]$, alors $f([a\,;\,b])$ contient tout réel entre $f(a)$ et $f(b)$. ».`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[1\,;\,4]$, avec $f(1)=2$ et $f(4)=10$. Le réel $6$ vérifie $2\le 6\le 10$, donc l'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$.

**Étape 2 — Éliminer les autres propositions.**
Le TVI ne donne pas la valeur $f(2)$ (A), ni la croissance de $f$ (B). Pour $k=12>10$, le théorème ne s'applique pas (D).

**Étape 3 — Choisir.**
Seule la proposition C est garantie.

> **Conclusion.** La bonne réponse est la proposition C : « L'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$. ».`,
    r`**Étape 1 — Exploiter les valeurs connues.**
$f$ est continue sur $[0\,;\,5]$, donc en particulier sur le segment $[0\,;\,2]$. On a $f(0)=-3<0$ et $f(2)=4>0$.

**Étape 2 — Appliquer le TVI sur $[0\,;\,2]$.**
Le réel $0$ est compris entre $f(0)=-3$ et $f(2)=4$ : il existe au moins un $c\in[0\,;\,2]$ tel que $f(c)=0$.

**Étape 3 — Conclure sur le minimum.**
L'équation $f(x)=0$ admet donc au moins une solution dans $[0\,;\,5]$. Comme on ne sait rien de plus sur le signe de $f$ entre $2$ et $5$, le nombre minimum garanti est $1$.

> **Conclusion.** Le minimum garanti est $\boxed{1}$.`,
    r`**Étape 1 — Identifier la fonction.**
La fonction partie entière $f(x)=\lfloor x\rfloor$ vaut $0$ sur $[0\,;\,1[$ et $1$ sur $[1\,;\,2]$.

**Étape 2 — Vérifier la continuité.**
En $1$, la limite à gauche vaut $0$ alors que $f(1)=1$ : la fonction est discontinue en $1$. Elle n'est donc pas continue sur tout le segment $[0\,;\,2]$.

**Étape 3 — Conclure.**
Les hypothèses du TVI ne sont pas réunies : par exemple $f(0)=0<\frac{1}{2}<1=f(2)$ mais l'équation $f(x)=\frac{1}{2}$ n'a aucune solution. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
$f$ est un polynôme, donc continue sur $[0\,;\,2]$. On a $f(0)=0$ et $f(2)=8-12+6=2$, donc $1$ est compris entre $f(0)$ et $f(2)$.

**Étape 2 — Reconnaître une identité.**
On remarque que $x^3-3x^2+3x=(x-1)^3+1$ : en développant $(x-1)^3=x^3-3x^2+3x-1$, on retrouve bien l'expression de $f(x)$ en ajoutant $1$.

**Étape 3 — Résoudre.**
$f(x)=1$ équivaut à $(x-1)^3=0$, soit $x=1$. Cette valeur appartient bien à $[0\,;\,2]$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'image d'un intervalle par une fonction continue est un intervalle. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : le TVI est un théorème d'existence, il ne fournit pas la valeur exacte de la solution. Fausse. C : c'est précisément sa nature : il affirme l'existence d'au moins un antécédent. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : c'est l'énoncé même du TVI. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors l'image de $[a\,;\,b]$ par $f$ est un intervalle. », la proposition C : « Le TVI est un théorème d'existence. » et la proposition D : « Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[0\,;\,4]$, avec $f(0)=1$ et $f(4)=3$. Comme $1<3$, les valeurs aux bornes encadrent l'intervalle $[1\,;\,3]$. Le TVI garantit ainsi une solution de $f(x)=k$ pour tout réel $k$ tel que $1\le k\le 3$.

**Étape 2 — Examiner les valeurs proposées.**
$1,5$, $2$ et $3$ appartiennent tous à $[1\,;\,3]$ : l'existence d'une solution est garantie pour ces trois valeurs.

**Étape 3 — Choisir.**
Pour $k=5$, on a $5>3=f(4)$ : le TVI ne s'applique pas. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[a\,;\,b]$ avec $f(a)=-2$ et $f(b)=4$. Comme $-2\le 1\le 4$, le TVI garantit au moins une solution à $f(x)=1$ dans $[a\,;\,b]$.

**Étape 2 — Unicité.**
$f$ est strictement croissante sur $[a\,;\,b]$ : si $x<x'$, alors $f(x)<f(x')$. Deux solutions distinctes donneraient donc deux valeurs distinctes de $f$, ce qui est impossible puisque $f(x)=1=f(x')$.

**Étape 3 — Conclure.**
L'équation $f(x)=1$ admet donc exactement une solution dans $[a\,;\,b]$.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le résultat.**
L'image d'un intervalle $I$ par une fonction continue $f$ sur $I$ est un intervalle. C'est une conséquence du TVI.

**Étape 2 — Le vérifier sur deux points de l'image.**
Si $y_1=f(x_1)$ et $y_2=f(x_2)$ avec $x_1,x_2\in I$, tout réel $k$ compris entre $f(x_1)$ et $f(x_2)$ est atteint sur le segment d'extrémités $x_1$ et $x_2$, contenu dans $I$, d'après le TVI.

**Étape 3 — Conclure.**
Ainsi $f(I)$ contient tout segment joignant deux de ses points : c'est un intervalle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier le premier segment $[0\,;\,1]$.**
$f$ est continue sur $[0\,;\,1]$, avec $f(0)=-1<0$ et $f(1)=2>0$. Le TVI donne au moins une solution de $f(x)=0$ dans $]0\,;\,1[$.

**Étape 2 — Étudier les segments $[1\,;\,2]$ et $[2\,;\,3]$.**
Sur $[1\,;\,2]$, $f(1)=2>0$ et $f(2)=-1<0$ : au moins une solution dans $]1\,;\,2[$. Sur $[2\,;\,3]$, $f(2)=-1<0$ et $f(3)=3>0$ : au moins une solution dans $]2\,;\,3[$.

**Étape 3 — Additionner.**
Ces trois intervalles sont disjoints deux à deux, donc les solutions correspondantes sont distinctes. L'équation admet au moins $3$ solutions dans $[0\,;\,3]$.

> **Conclusion.** Le minimum garanti est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les valeurs aux bornes.**
On a $f(0)=0$ et $f(1)=1$, donc $\frac{1}{2}$ est bien compris entre $f(0)$ et $f(1)$.

**Étape 2 — Chercher la continuité.**
En $\frac{1}{2}$, la limite à gauche vaut $0$ et la limite à droite vaut $1$ : $f$ est discontinue en $\frac{1}{2}$.

**Étape 3 — Choisir la proposition.**
La fonction est bien définie en $\frac{1}{2}$ (A faux), la croissance n'est pas requise (C hors sujet) et $f(0)\,f(1)=0$ (D faux). Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas continue en $\frac{1}{2}$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la continuité sur tout le segment $[a\,;\,b]$ est une hypothèse indispensable du TVI. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : sans stricte monotonie, plusieurs solutions sont possibles, comme pour $x^2=1$ sur $[-2\,;\,2]$. Vraie. C : c'est la traduction du TVI en termes d'image. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : le corollaire garantit au moins une solution, pas l'unicité ; celle-ci exige en plus la stricte monotonie. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le TVI exige la continuité sur tout $[a\,;\,b]$. », la proposition B : « Si $f$ est continue sur $[a\,;\,b]$, l'équation $f(x)=k$ peut avoir plusieurs solutions même si $k$ est entre $f(a)$ et $f(b)$. » et la proposition C : « L'image de $[a\,;\,b]$ par une fonction continue $f$ est un intervalle. ».`,
  ],
  "tle-continuite-p7-s1": [
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^2-4$ est un polynôme, donc continu sur $[0\,;\,3]$. On a $f(0)=-4$ et $f(3)=5$, donc $f(0)\,f(3)<0$.

**Étape 2 — Appliquer le corollaire.**
D'après le théorème de la valeur nulle, l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,3[$.

**Étape 3 — Résoudre.**
$x^2-4=0$ donne $x=2$ ou $x=-2$. Seul $2$ appartient à $[0\,;\,3]$, donc la solution est $2$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le corollaire.**
Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)\,f(b)\le 0$, alors l'équation $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$.

**Étape 2 — Cas d'égalité.**
Si $f(a)=0$ ou $f(b)=0$, la solution est respectivement $a$ ou $b$. Sinon $f(a)$ et $f(b)$ sont de signes contraires, donc $0$ est strictement entre $f(a)$ et $f(b)$ et le TVI donne une solution.

**Étape 3 — Conclure.**
L'affirmation est exactement l'énoncé du corollaire. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le corollaire.**
Le théorème de la valeur nulle dit : si $f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)\le 0$, alors l'équation $f(x)=0$ a au moins une solution dans $[a\,;\,b]$.

**Étape 2 — Analyser les propositions.**
A est une condition de monotonie inutile, C ne dit rien sur le signe et D est une simple condition de définition.

**Étape 3 — Choisir.**
Seule la proposition B réunit les deux hypothèses du corollaire.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)\le 0$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^3-1$ est un polynôme, donc continu sur $[0\,;\,2]$. On a $f(0)=-1<0$ et $f(2)=7>0$.

**Étape 2 — Appliquer le corollaire.**
Comme $f(0)\,f(2)<0$, le théorème de la valeur nulle garantit une solution de $f(x)=0$ dans $]0\,;\,2[$.

**Étape 3 — Résoudre.**
$x^3-1=0$ équivaut à $x^3=1$, soit $x=1$. Cette valeur est bien dans $]0\,;\,2[$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Appliquer le corollaire.**
$f$ est continue sur $[1\,;\,3]$, avec $f(1)=-2<0$ et $f(3)=5>0$. Donc $f(1)\,f(3)<0$.

**Étape 2 — Conclure à l'existence.**
Le théorème de la valeur nulle garantit au moins une solution de $f(x)=0$ dans $]1\,;\,3[$.

**Étape 3 — Éliminer les autres propositions.**
Rien ne garantit $f(2)=0$ (B) ni la croissance (C) ; l'unicité (D) n'est pas assurée sans stricte monotonie. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « une solution de $f(x)=0$ dans $]1\,;\,3[$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue sur $[0\,;\,1]$, avec $f(0)=-1<0$ et $f(1)=1>0$.

**Étape 2 — Appliquer le corollaire.**
Comme $f(0)\,f(1)<0$, le théorème de la valeur nulle affirme que l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,1[$.

**Étape 3 — Conclure.**
Le nombre minimum de solutions garanties dans $[0\,;\,1]$ est donc $1$. Il pourrait y en avoir davantage, mais le théorème n'en garantit qu'une.

> **Conclusion.** Le minimum garanti est $\boxed{1}$.`,
    r`**Étape 1 — Écrire le corollaire.**
Si $f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, alors $f(a)$ et $f(b)$ sont de signes contraires.

**Étape 2 — Appliquer le TVI.**
Le réel $0$ est alors strictement compris entre $f(a)$ et $f(b)$. Le TVI donne un $c\in[a\,;\,b]$ tel que $f(c)=0$. Comme $k=0$ est strictement entre les valeurs aux bornes, ce $c$ n'est ni $a$ ni $b$, donc $c\in\,]a\,;\,b[$.

**Étape 3 — Conclure.**
L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^2+x-2$ est un polynôme, donc continu sur $[0\,;\,2]$. On a $f(0)=-2<0$ et $f(2)=4+2-2=4>0$.

**Étape 2 — Appliquer le corollaire.**
Comme $f(0)\,f(2)<0$ (leur produit vaut $(-2)\times 4=-8$), l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,2[$.

**Étape 3 — Résoudre.**
$x^2+x-2=(x-1)(x+2)=0$ donne $x=1$ ou $x=-2$. Seul $1$ appartient à $[0\,;\,2]$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : c'est l'énoncé du théorème de la valeur nulle. Vraie. B : si $f(a)=0$, alors $a$ est une solution de $f(x)=0$ dans $[a\,;\,b]$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : si $f(a)\,f(b)<0$, alors $0$ est strictement entre $f(a)$ et $f(b)$ et le TVI donne une solution dans l'intérieur $]a\,;\,b[$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $f(a)\,f(b)>0$ n'interdit pas une solution : par exemple $f(x)=(x-1)^2$ sur $[0\,;\,2]$ vérifie $f(0)\,f(2)=1>0$ et pourtant $f(1)=0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)\le 0$, alors $f(x)=0$ a au moins une solution dans $[a\,;\,b]$. », la proposition B : « Si $f(a)=0$, alors l'équation $f(x)=0$ a une solution dans $[a\,;\,b]$. » et la proposition C : « Si $f$ continue et $f(a)\,f(b)<0$, la solution est dans $]a\,;\,b[$. ».`,
    r`**Étape 1 — Vérifier le signe aux bornes.**
Pour $f(x)=(x-1)^2$, on a $f(0)=1$ et $f(2)=1$, donc $f(0)\,f(2)=1>0$. Le corollaire ne s'applique pas avec ces bornes.

**Étape 2 — Chercher les solutions.**
L'équation $(x-1)^2=0$ équivaut à $x=1$, et $1\in[0\,;\,2]$. Il existe donc bien une solution.

**Étape 3 — Choisir la proposition.**
A est faux car $f(0)\,f(2)>0$ ; B est faux car $f(1)=0$ ; D est faux car $f$ est continue en $1$. Seule la proposition C correspond. Cet exemple montre que l'hypothèse $f(0)\,f(2)\le 0$ est suffisante mais non nécessaire.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=0$ admet une solution en $1$ bien que $f(0)\,f(2)>0$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^3-3x$ est un polynôme, donc continu sur $[1\,;\,2]$. On a $f(1)=1-3=-2<0$ et $f(2)=8-6=2>0$.

**Étape 2 — Appliquer le corollaire.**
Le théorème de la valeur nulle garantit au moins une solution de $f(x)=0$ dans $]1\,;\,2[$.

**Étape 3 — Chercher toutes les solutions.**
$f(x)=x(x^2-3)$ s'annule en $0$, $\sqrt{3}$ et $-\sqrt{3}$. Or $\sqrt{3}\approx 1,73$ est le seul de ces nombres dans $[1\,;\,2]$. Il y a donc exactement une solution.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$ : d'après le théorème de la valeur nulle, l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.

**Étape 2 — Unicité.**
$f$ est strictement monotone sur $[a\,;\,b]$ : deux solutions distinctes $c<c'$ donneraient $f(c)<f(c')$ (ou $f(c)>f(c')$), ce qui contredit $f(c)=0=f(c')$.

**Étape 3 — Conclure.**
L'équation admet donc une unique solution dans $]a\,;\,b[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^3+2x-3$ est un polynôme, donc continu sur $[0\,;\,2]$. On a $f(0)=-3<0$ et $f(2)=8+4-3=9>0$.

**Étape 2 — Appliquer le corollaire.**
Comme $f(0)\,f(2)<0$, l'équation $f(x)=0$ admet au moins une solution dans $]0\,;\,2[$.

**Étape 3 — Résoudre.**
On remarque que $f(1)=1+2-3=0$, donc $x=1$ est solution. Elle appartient bien à $[0\,;\,2]$.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f(a)\,f(b)<0$, les valeurs aux bornes sont de signes contraires et le TVI appliqué à $k=0$ donne une solution dans $]a\,;\,b[$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $f(a)\,f(b)>0$ n'empêche pas $f$ de s'annuler. Par exemple $f(x)=(x-1)^2$ sur $[0\,;\,2]$ vérifie $f(0)\,f(2)=1>0$ et $f(1)=0$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : le corollaire est exactement le TVI avec $k=0$. Vraie. D : si $f(a)=0$, la solution est $a$ elle-même ; le corollaire ne garantit rien dans $]a\,;\,b[$ (par exemple $f(x)=x$ sur $[0\,;\,1]$). Fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ continue sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, alors $f$ s'annule au moins une fois sur $]a\,;\,b[$. » et la proposition C : « Le théorème de la valeur nulle est le TVI appliqué à $k=0$. ».`,
    r`**Étape 1 — Appliquer le corollaire.**
$f$ est continue sur $[0\,;\,4]$ et $f(0)\,f(4)<0$ : les valeurs aux bornes sont de signes contraires.

**Étape 2 — Conclure.**
Le théorème de la valeur nulle garantit au moins une solution de $f(x)=0$ dans $]0\,;\,4[$.

**Étape 3 — Choisir.**
Le théorème ne donne ni l'unicité (A), ni un nombre exact de solutions (D), et C est contraire au résultat. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « au moins $1$ ».`,
    r`**Étape 1 — Étudier le signe sur $[-2\,;\,-1]$.**
$f$ est un polynôme, donc continu. On a $f(-2)=-8+6+1=-1<0$ et $f(-1)=-1+3+1=3>0$ : le corollaire donne une solution dans $]-2\,;\,-1[$.

**Étape 2 — Étudier le signe sur $[0\,;\,1]$ et $[1\,;\,2]$.**
$f(0)=1>0$ et $f(1)=1-3+1=-1<0$ : une solution dans $]0\,;\,1[$. De plus $f(1)=-1<0$ et $f(2)=8-6+1=3>0$ : une solution dans $]1\,;\,2[$.

**Étape 3 — Additionner.**
Ces trois intervalles sont disjoints, donc les solutions sont distinctes : $f(x)=0$ admet au moins $3$ solutions dans $[-2\,;\,2]$.

> **Conclusion.** Le minimum garanti est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler ce que dit le corollaire.**
Si $f(a)=0$ et $f(b)=0$, alors $f(a)\,f(b)=0\le 0$ : le théorème de la valeur nulle garantit une solution dans $[a\,;\,b]$, mais cette solution peut être l'une des bornes $a$ ou $b$.

**Étape 2 — Chercher un contre-exemple.**
Pour $f(x)=x(x-1)$ sur $[0\,;\,1]$, on a $f(0)=f(1)=0$ et $f$ est continue. Or les seules solutions de $f(x)=0$ dans $[0\,;\,1]$ sont $0$ et $1$.

**Étape 3 — Conclure.**
Il n'y a aucune solution dans $]0\,;\,1[$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $g(0)$.**
On a $g(x)=f(x)-x$. La fonction $g$ est continue sur $[0\,;\,2]$ comme différence de fonctions continues. Donc $g(0)=f(0)-0=2$.

**Étape 2 — Calculer $g(2)$.**
De même $g(2)=f(2)-2=0-2=-2$.

**Étape 3 — Conclure.**
Ainsi $g(0)\,g(2)=2\times(-2)=-4<0$. Par le corollaire, $g$ s'annule dans $]0\,;\,2[$, ce qui signifie que $f$ admet un point fixe dans $]0\,;\,2[$.

> **Conclusion.** On a $g(0)\,g(2)=\boxed{-4}$.`,
    r`**Étape 1 — Tester les conditions suffisantes.**
A : si $f(a)\,f(b)<0$, le corollaire garantit une solution. B et C : si $f(a)=0$ ou $f(b)=0$, la borne correspondante est solution.

**Étape 2 — Étudier la condition $f(a)\,f(b)>0$.**
Elle ne suffit pas : pour $f(x)=(x-1)^2$ sur $[0\,;\,2]$, on a $f(0)=f(2)=1$, donc $f(0)\,f(2)>0$, et pourtant $f(1)=0$.

**Étape 3 — Choisir.**
Seule la proposition D ne suffit pas à garantir une solution.

> **Conclusion.** La bonne réponse est la proposition D : « $f(a)\,f(b)>0$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le théorème de la valeur nulle s'obtient en prenant $k=0$ dans le TVI. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : si $f(a)\,f(b)<0$, alors $0$ est strictement entre $f(a)$ et $f(b)$ et la solution est dans $]a\,;\,b[$. Vraie. D : si $f(a)\,f(b)\le 0$, l'une des bornes est solution ou les valeurs sont de signes contraires : dans tous les cas il y a une solution dans $[a\,;\,b]$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $f(a)\,f(b)>0$ n'interdit pas une solution, par exemple $(x-1)^2$ sur $[0\,;\,2]$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le théorème de la valeur nulle est le TVI appliqué à $k=0$. », la proposition B : « Si $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, alors $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. » et la proposition D : « Si $f(a)\,f(b)\le 0$ et $f$ continue sur $[a\,;\,b]$, alors $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$. ».`,
  ],
  "tle-continuite-p7-s2": [
    r`**Étape 1 — Existence de la solution.**
La fonction $f$ est continue sur $[0\,;\,3]$, avec $f(0)=-1$ et $f(3)=5$. Or $2$ est compris entre $-1$ et $5$ : d'après le théorème des valeurs intermédiaires, l'équation $f(x)=2$ admet au moins une solution dans $[0\,;\,3]$.

**Étape 2 — Unicité de la solution.**
Supposons deux solutions $c<c'$ dans $[0\,;\,3]$. Comme $f$ est strictement croissante, $c<c'$ entraîne $f(c)<f(c')$, ce qui contredit $f(c)=2=f(c')$. Il y a donc au plus une solution.

**Étape 3 — Conclure.**
L'équation $f(x)=2$ admet exactement une solution dans $[0\,;\,3]$.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[a\,;\,b]$ et $0$ est compris entre $f(a)$ et $f(b)$ puisque $f(a)\le 0\le f(b)$. D'après le TVI, l'équation $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$.

**Étape 2 — Unicité.**
Si $c<c'$ étaient deux solutions, la stricte croissance de $f$ donnerait $f(c)<f(c')$, soit $0<0$, ce qui est absurde. Il existe donc au plus une solution.

**Étape 3 — Conclure.**
Existence et unicité sont réunies : l'équation admet exactement une solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester la proposition A.**
A : si $f$ est continue sur $[a\,;\,b]$, $f(a)\,f(b)<0$ et $f$ strictement monotone, le corollaire donne l'existence et la stricte monotonie donne l'unicité. La proposition A convient.

**Étape 2 — Écarter les propositions B et C.**
B : la continuité fait déjà partie des hypothèses, elle ne suffit pas à assurer l'unicité (penser à $x^3-x$ sur $[-2\,;\,2]$). C : les signes de $f(a)$ et $f(b)$ orientent seulement la position, sans garantir l'unicité.

**Étape 3 — Écarter la proposition D.**
D : le caractère borné de $f$ n'empêche pas plusieurs annulations, comme pour $x^3-x$ sur $[-2\,;\,2]$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement monotone sur $[a\,;\,b]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction affine $f(x)=2x+1$ est continue sur $[0\,;\,4]$. Son coefficient $2$ est strictement positif, donc $f$ est strictement croissante sur $[0\,;\,4]$. De plus $f(0)=1$ et $f(4)=9$.

**Étape 2 — Existence et unicité.**
Comme $1\le 5\le 9$, le TVI garantit une solution de $f(x)=5$ dans $[0\,;\,4]$. La stricte monotonie de $f$ garantit l'unicité de cette solution.

**Étape 3 — Résoudre.**
$2x+1=5$ équivaut à $2x=4$, soit $x=2$. Cette valeur appartient bien à $[0\,;\,4]$.

> **Conclusion.** L'unique solution est $x=\boxed{2}$.`,
    r`**Étape 1 — Identifier les solutions.**
L'équation $x^2=1$ admet deux solutions dans $[-1\,;\,2]$ : $x=-1$ et $x=1$. La fonction $f(x)=x^2$ est pourtant continue sur $[-1\,;\,2]$.

**Étape 2 — Étudier la monotonie.**
Sur $[-1\,;\,0]$, $x\mapsto x^2$ est strictement décroissante, tandis que sur $[0\,;\,2]$, elle est strictement croissante. Elle n'est donc pas strictement monotone sur tout l'intervalle $[-1\,;\,2]$ : le TVI donne l'existence mais pas l'unicité.

**Étape 3 — Écarter les autres propositions.**
A est faux car $x\mapsto x^2$ est un polynôme donc continu. C est faux car $f$ croît sur $[0\,;\,2]$, et D est faux car $-1$ et $1$ sont solutions. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $f$ n'est pas strictement monotone sur $[-1\,;\,2]$. ».`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[1\,;\,5]$, avec $f(1)=7$ et $f(5)=-1$. Le réel $2$ vérifie $-1\le 2\le 7$, donc le théorème des valeurs intermédiaires assure l'existence d'au moins une solution de $f(x)=2$ dans $[1\,;\,5]$.

**Étape 2 — Unicité.**
$f$ est strictement décroissante sur $[1\,;\,5]$. Si $c<c'$ étaient deux solutions, on aurait $f(c)>f(c')$, ce qui contredit $f(c)=2=f(c')$. Il y a donc au plus une solution.

**Étape 3 — Conclure.**
Les deux arguments donnent exactement une solution dans $[1\,;\,5]$.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Ce que donne la stricte monotonie.**
Si $f$ est strictement monotone sur $[a\,;\,b]$, deux réels distincts ont des images distinctes : l'équation $f(x)=0$ admet donc au plus une solution.

**Étape 2 — Ce qui manque.**
Pour garantir l'existence, il faut la continuité de $f$ sur $[a\,;\,b]$ afin d'appliquer le théorème des valeurs intermédiaires. Sans elle, $f$ peut « sauter » par-dessus $0$.

**Étape 3 — Contre-exemple.**
Sur $[-1\,;\,1]$, posons $f(x)=x$ si $x<0$ et $f(x)=x+1$ si $x\ge 0$. La fonction $f$ est strictement croissante, $f(-1)=-1<0$ et $f(1)=2>0$, pourtant $f(x)=0$ n'a aucune solution : pour $x<0$, $f(x)=x<0$ et pour $x\ge 0$, $f(x)\ge 1$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Établir la stricte croissance.**
$f(x)=x^3+x-1$ est dérivable sur $[0\,;\,1]$ et $f'(x)=3x^2+1>0$ pour tout réel $x$. La fonction $f$ est donc strictement croissante sur $[0\,;\,1]$.

**Étape 2 — Existence de la solution.**
On a $f(0)=-1<0$ et $f(1)=1>0$. Comme $f$ est continue sur $[0\,;\,1]$, le TVI appliqué à $k=0$ donne une solution dans $]0\,;\,1[$.

**Étape 3 — Unicité et choix.**
La stricte croissance de $f$ rend cette solution unique. Seule la proposition C réunit la continuité, la stricte croissance et le changement de signe.

> **Conclusion.** La bonne réponse est la proposition C : « car $f$ est continue et strictement croissante sur $[0\,;\,1]$, avec $f(0)<0<f(1)$. ».`,
    r`**Étape 1 — Continuité et stricte monotonie.**
La fonction $f(x)=x^3$ est un polynôme, donc continue sur $\mathbb{R}$. Pour $u<v$, on a $v^3-u^3=(v-u)(v^2+uv+u^2)$ avec $v^2+uv+u^2=\left(u+\frac{v}{2}\right)^2+\frac{3v^2}{4}>0$ (car $u\ne v$). Donc $f(v)-f(u)>0$ : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Conséquence pour l'équation.**
Si $f(x)=8$ avait deux solutions $c<c'$, on aurait $f(c)<f(c')$, soit $8<8$, absurde. L'équation admet donc au plus une solution. Or $2^3=8$, donc $x=2$ est solution.

**Étape 3 — Conclure.**
L'unique solution réelle de $x^3=8$ est $x=2$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue et strictement monotone sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, le théorème de la valeur nulle donne l'existence et la stricte monotonie donne l'unicité. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : la seule continuité ne suffit pas. Par exemple $f(x)=x^3-x$ est continue sur $[-2\,;\,2]$, $f(-2)=-6<0$ et $f(2)=6>0$, mais $f(x)=0$ admet trois solutions : $-1$, $0$ et $1$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : si $c<c'$ et $f$ strictement croissante, alors $f(c)<f(c')$, ce qui est incompatible avec $f(c)=f(c')=k$. Vraie. D : la stricte monotonie n'assure pas l'existence, comme le montre $f(x)=x+1$ strictement croissante sur $[0\,;\,1]$ et qui ne s'annule pas. Fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ avec $f(a)\,f(b)<0$, alors $f(x)=0$ admet une unique solution dans $[a\,;\,b]$. » et la proposition C : « Si $f$ est strictement croissante sur $[a\,;\,b]$ et si $c<c'$ sont deux solutions de $f(x)=k$, alors $f(c)<f(c')$, ce qui contredit $f(c)=f(c')$. ».`,
    r`**Étape 1 — Existence d'une solution.**
$f(x)=x^3-3x$ est un polynôme, donc continu sur $[1\,;\,2]$. On a $f(1)=1-3=-2<0$ et $f(2)=8-6=2>0$. Le théorème de la valeur nulle garantit une solution de $f(x)=0$ dans $]1\,;\,2[$.

**Étape 2 — Unicité sur $[1\,;\,2]$.**
$f$ est dérivable et $f'(x)=3x^2-3=3(x^2-1)$. Pour $x\in\,]1\,;\,2]$, on a $x^2-1>0$, donc $f'(x)>0$ : $f$ est strictement croissante sur $[1\,;\,2]$. La solution est donc unique.

**Étape 3 — Identifier la solution.**
$x^3-3x=x(x^2-3)=0$ donne $x=0$, $x=\sqrt{3}$ ou $x=-\sqrt{3}$. Seul $\sqrt{3}\approx 1,73$ appartient à $[1\,;\,2]$.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Nature du théorème.**
Le théorème des valeurs intermédiaires est un théorème d'existence : sous ses hypothèses, il affirme qu'il existe au moins un réel $c$ tel que $f(c)=k$, sans fournir la valeur de $c$.

**Étape 2 — Unicité n'est pas calcul.**
La stricte monotonie permet seulement d'affirmer que cette solution est unique. Elle ne donne aucune formule permettant de calculer sa valeur exacte.

**Étape 3 — Exemple.**
La fonction $f(x)=x^3+x-1$ est strictement croissante sur $[0\,;\,1]$, avec $f(0)=-1$ et $f(1)=1$ : l'équation $f(x)=0$ admet une unique solution $\alpha\in\,]0\,;\,1[$. Le TVI montre son existence, mais on ne peut en déduire la valeur exacte de $\alpha$ sans calcul supplémentaire.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Existence de la solution.**
$f$ est continue sur $[0\,;\,4]$, avec $f(0)=5$ et $f(4)=-3$. Le réel $1$ vérifie $-3\le 1\le 5$, donc le théorème des valeurs intermédiaires garantit au moins une solution de $f(x)=1$ dans $[0\,;\,4]$.

**Étape 2 — Unicité.**
$f$ est strictement décroissante sur $[0\,;\,4]$ : si $c<c'$ étaient deux solutions, on aurait $f(c)>f(c')$, ce qui contredit $f(c)=1=f(c')$. Il y a donc au plus une solution.

**Étape 3 — Choisir.**
L'équation $f(x)=1$ admet exactement une solution dans $[0\,;\,4]$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « exactement $1$ ».`,
    r`**Étape 1 — Stricte monotonie.**
Pour $u<v$, on a
$$f(v)-f(u)=(v^3-u^3)+(v-u)=(v-u)(v^2+uv+u^2+1).$$
Or $v^2+uv+u^2=\left(u+\frac{v}{2}\right)^2+\frac{3v^2}{4}\ge 0$, donc $v^2+uv+u^2+1\ge 1>0$ et $f(v)-f(u)>0$. Ainsi $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Unicité.**
Il en résulte que l'équation $f(x)=10$ admet au plus une solution réelle. De plus $f(2)=2^3+2=8+2=10$, donc $x=2$ est solution.

**Étape 3 — Conclure.**
L'unique solution réelle de $x^3+x=10$ est donc $2$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est strictement croissante, deux réels distincts ont des images distinctes, donc $f(x)=k$ admet au plus une solution dans $[a\,;\,b]$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : une fonction strictement monotone n'est pas nécessairement continue. Par exemple, sur $[0\,;\,2]$, la fonction égale à $x$ pour $x<1$ et à $x+1$ pour $x\ge 1$ est strictement croissante mais discontinue en $1$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : le TVI assure l'existence pour $k$ strictement entre $f(a)$ et $f(b)$, et la stricte monotonie donne l'unicité ; de plus $c$ n'est pas une borne, donc $c\in\,]a\,;\,b[$. Vraie. D : si $f$ admettait deux solutions distinctes, elle ne pourrait pas être strictement monotone. C'est la contraposée de l'étape 1. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement croissante sur $[a\,;\,b]$, l'équation $f(x)=k$ admet au plus une solution dans $[a\,;\,b]$. », la proposition C : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et si $k$ est strictement compris entre $f(a)$ et $f(b)$, alors $f(x)=k$ admet une unique solution dans $]a\,;\,b[$. » et la proposition D : « Si $f(x)=k$ admet deux solutions distinctes dans $[a\,;\,b]$, alors $f$ n'est pas strictement monotone sur $[a\,;\,b]$. ».`,
    r`**Étape 1 — Existence et unicité de $\alpha$.**
$f(x)=x^3+x-1$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+1>0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$, en particulier sur $[0\,;\,1]$. Comme $f(0)=-1<0$ et $f(1)=1>0$, le TVI donne une unique solution $\alpha\in\,]0\,;\,1[$ à $f(x)=0$.

**Étape 2 — Localiser $\alpha$ entre $0,6$ et $0,7$.**
On a $f(0,6)=0,216+0,6-1=-0,184<0$ et $f(0,7)=0,343+0,7-1=0,043>0$. La stricte croissance de $f$ sur $[0\,;\,1]$ assure qu'il n'y a qu'une racine et qu'elle se trouve dans $]0,6\,;\,0,7[$ (on peut aussi invoquer le théorème de la valeur nulle sur chacun de ces intervalles, ce qui confirme l'encadrement).

**Étape 3 — En déduire la partie entière.**
Ainsi $0,6<\alpha<0,7$, donc $6<10\alpha<7$ et $\lfloor 10\alpha\rfloor=6$.

> **Conclusion.** On a $\lfloor 10\alpha\rfloor=\boxed{6}$.`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[a\,;\,b]$ et $k$ est compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires garantit l'existence d'au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=k$.

**Étape 2 — Unicité.**
$f$ est strictement croissante sur $[a\,;\,b]$. Si $c<c'$ étaient deux solutions de $f(x)=k$, on aurait $f(c)<f(c')$, c'est-à-dire $k<k$, ce qui est impossible. L'équation admet donc au plus une solution.

**Étape 3 — Conclure.**
Existence et unicité sont établies : l'équation $f(x)=k$ admet exactement une solution dans $[a\,;\,b]$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Localiser les variations de $f(x)=x^3-3x$.**
$f$ est un polynôme, donc continu sur $[-2\,;\,2]$, et $f'(x)=3x^2-3=3(x-1)(x+1)$. Le signe de $f'(x)$ montre que $f$ est strictement croissante sur $[-2\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,2]$.

**Étape 2 — Appliquer le TVI sur chaque intervalle.**
On a $f(-2)=-2$, $f(-1)=2$, $f(1)=-2$ et $f(2)=2$. L'équation $f(x)=1$ a donc une unique solution dans chacun des intervalles $]-2\,;\,-1[$, $]-1\,;\,1[$ et $]1\,;\,2[$ : en effet, $1$ est entre les valeurs aux bornes et $f$ y est strictement monotone.

**Étape 3 — Conclure.**
Ces trois intervalles sont disjoints, donc l'équation $x^3-3x=1$ admet exactement trois solutions dans $[-2\,;\,2]$, bien que $f$ ne soit pas monotone sur tout le segment.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, le TVI donne l'existence et la stricte monotonie donne l'unicité. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : une fonction strictement monotone peut être discontinue, par exemple $x\mapsto x$ sur $[0\,;\,1[$ prolongée par $x+1$ sur $[1\,;\,2]$. Fausse. C : si $f$ est strictement croissante et si $c<c'$, alors $f(c)<f(c')$, donc deux solutions de $f(x)=k$ ne peuvent être distinctes : elles sont égales. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : le TVI est un théorème d'existence ; il permet de localiser la solution par encadrements successifs, mais ne fournit pas sa valeur exacte. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$. », la proposition C : « Si $f$ est continue et strictement croissante sur $[a\,;\,b]$ et si $f(x)=k$ admet deux solutions dans $[a\,;\,b]$, alors ces deux solutions sont égales. » et la proposition D : « Le TVI permet de localiser la solution d'une équation mais ne donne pas sa valeur exacte. ».`,
    r`**Étape 1 — Stricte monotonie de $f$.**
La fonction $f(x)=2x^3+3x^2+6x$ est dérivable sur $\mathbb{R}$ et
$$f'(x)=6x^2+6x+6=6\left(x^2+x+1\right)=6\left(\left(x+\frac{1}{2}\right)^2+\frac{3}{4}\right)>0.$$
La fonction $f$ est donc strictement croissante sur $\mathbb{R}$. Par conséquent, l'équation $f(x)=11$ admet au plus une solution réelle.

**Étape 2 — Vérifier la valeur $1$.**
On calcule $f(1)=2\times 1^3+3\times 1^2+6\times 1=2+3+6=11$. Donc $x=1$ est solution de l'équation.

**Étape 3 — Conclure.**
Puisque $1$ est solution et que l'équation admet au plus une solution, $1$ est l'unique solution réelle de $f(x)=11$.

> **Conclusion.** On a $x=\boxed{1}$.`,
  ],
  "tle-continuite-p7-s3": [
    r`**Étape 1 — Poser les bornes initiales.**
On a $a_0=0$ et $b_0=2$. La méthode de dichotomie s'applique car $f$ est continue sur $[0\,;\,2]$ et $f(0)\,f(2)<0$.

**Étape 2 — Calculer le milieu.**
Par définition, $m_0=\frac{a_0+b_0}{2}=\frac{0+2}{2}=1$. C'est le centre du segment initial $[0\,;\,2]$.

**Étape 3 — Conclure.**
Le premier point testé est donc $m_0=1$. On calcule ensuite $f(1)$ pour choisir le demi-intervalle contenant une solution.

> **Conclusion.** On a $m_0=\boxed{1}$.`,
    r`**Étape 1 — Initialisation.**
On a $f(a_0)\,f(b_0)=f(a)\,f(b)<0$. Le théorème de la valeur nulle donne au moins une solution $\alpha$ de $f(x)=0$ dans $[a_0\,;\,b_0]$.

**Étape 2 — Hérédité.**
Supposons $f(a_n)\,f(b_n)\le 0$. On pose $m_n=\frac{a_n+b_n}{2}$. Si $f(a_n)\,f(m_n)\le 0$, on garde $[a_n\,;\,m_n]$, qui contient une solution d'après le corollaire. Sinon, $f(m_n)$ et $f(b_n)$ sont de signes contraires et on garde $[m_n\,;\,b_n]$, qui en contient aussi une.

**Étape 3 — Conclure.**
Par récurrence, chaque intervalle $[a_n\,;\,b_n]$ contient au moins une solution de $f(x)=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Observer le partage.**
À chaque étape, on remplace l'intervalle courant par l'une de ses deux moitiés, obtenues en coupant au milieu $m_n=\frac{a_n+b_n}{2}$.

**Étape 2 — Itérer.**
Ainsi $b_{n+1}-a_{n+1}=\frac{b_n-a_n}{2}$. En partant de $b_0-a_0=b-a$, on obtient par récurrence
$$b_n-a_n=\frac{b-a}{2^n}.$$

**Étape 3 — Choisir la proposition.**
La longueur est divisée par $2$ à chaque étape, donc après $n$ étapes elle vaut $\frac{b-a}{2^n}$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{b-a}{2^n}$ ».`,
    r`**Étape 1 — Donnée initiale.**
L'intervalle de départ est $[a_0\,;\,b_0]=[1\,;\,5]$, de longueur $b_0-a_0=5-1=4$.

**Étape 2 — Appliquer la division par deux.**
Après une étape, la longueur vaut $\frac{4}{2}=2$. Après deux étapes, elle vaut $\frac{2}{2}=1$ : en effet, $b_n-a_n=\frac{b-a}{2^n}$ avec $n=2$.

**Étape 3 — Conclure.**
L'intervalle obtenu après deux étapes est $[a_2\,;\,b_2]$, dont la longueur vaut exactement le quart de celle de $[1\,;\,5]$, soit $1$.

> **Conclusion.** La longueur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le milieu.**
On a $a_0=1$, $b_0=3$, donc $m_0=\frac{1+3}{2}=2$.

**Étape 2 — Regarder les signes.**
On sait que $f(a_0)=f(1)<0$ et $f(m_0)=f(2)>0$. Le produit $f(a_0)\,f(m_0)$ est donc strictement négatif.

**Étape 3 — Choisir le demi-intervalle.**
La règle de la dichotomie impose alors $a_1=a_0=1$ et $b_1=m_0=2$ : on conserve $[1\,;\,2]$, où $f$ change encore de signe. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $[1\,;\,2]$ ».`,
    r`**Étape 1 — Longueur initiale.**
L'intervalle de départ est $[a_0\,;\,b_0]=[0\,;\,3]$, donc $b_0-a_0=3$.

**Étape 2 — Appliquer la formule.**
La longueur est divisée par $2$ à chaque étape : après $n$ étapes, $b_n-a_n=\frac{b_0-a_0}{2^n}$. Pour $n=2$, on obtient
$$b_2-a_2=\frac{3}{2^2}=\frac{3}{4}=0,75.$$

**Étape 3 — Conclure.**
L'intervalle obtenu après deux étapes a pour longueur $0,75$.

> **Conclusion.** La longueur est $\boxed{0.75}$.`,
    r`**Étape 1 — Ce que produit la dichotomie.**
La méthode construit des intervalles $[a_n\,;\,b_n]$ emboîtés dont la longueur $b_n-a_n=\frac{b-a}{2^n}$ tend vers $0$. Elle fournit donc des encadrements de plus en plus précis de la solution $\alpha$.

**Étape 2 — Pourquoi pas la valeur exacte.**
À chaque étape, on ne garde qu'une approximation : le milieu $m_n$ vérifie seulement $|\alpha-m_n|\le\frac{b-a}{2^{n+1}}$. Pour obtenir la valeur exacte, il faudrait une longueur nulle, ce qui n'arrive jamais en un nombre fini d'étapes.

**Étape 3 — Conclure.**
La dichotomie donne une valeur approchée à précision contrôlée, pas la valeur exacte. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la longueur initiale.**
On a $a_0=1$ et $b_0=9$, donc $b_0-a_0=9-1=8$.

**Étape 2 — Diviser trois fois par deux.**
La longueur est divisée par $2$ à chaque étape. On a donc $b_1-a_1=4$, $b_2-a_2=2$, puis
$$b_3-a_3=\frac{b_0-a_0}{2^3}=\frac{8}{8}=1.$$

**Étape 3 — Choisir la proposition.**
La longueur obtenue vaut $1$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Premier milieu et choix du demi-intervalle.**
On commence par $m_0=\frac{1+2}{2}=1,5$. Or $f(1,5)=1,5^2-2=2,25-2=0,25>0$ et $f(1)=-1<0$. Comme $f(1)\,f(1,5)<0$, le nouvel intervalle est $[a_1\,;\,b_1]=[1\,;\,1,5]$.

**Étape 2 — Deuxième milieu.**
On calcule alors
$$m_1=\frac{a_1+b_1}{2}=\frac{1+1,5}{2}=1,25.$$

**Étape 3 — Conclure.**
Le deuxième milieu testé par la méthode de dichotomie est donc $m_1=1,25$.

> **Conclusion.** On a $m_1=\boxed{1.25}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : par construction, on conserve à chaque étape un demi-intervalle où $f$ change de signe ; le théorème de la valeur nulle garantit donc une solution dans $[a_n\,;\,b_n]$. Vraie. B : $b_n-a_n=\frac{b-a}{2^n}$ et $\frac{1}{2^n}\to 0$, donc la longueur tend vers $0$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : $a_n\le\alpha\le b_n$ et $b_n-a_n\to 0$, donc $a_n\to\alpha$, $b_n\to\alpha$ et $m_n=\frac{a_n+b_n}{2}\to\alpha$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la stricte monotonie n'est pas nécessaire pour que la méthode fonctionne ; elle sert seulement à garantir l'unicité de la solution. Une fonction continue changeant plusieurs fois de signe convient encore. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque intervalle $[a_n\,;\,b_n]$ contient au moins une solution de $f(x)=0$. », la proposition B : « La longueur $b_n-a_n$ tend vers $0$ quand $n$ tend vers $+\infty$. » et la proposition C : « Le milieu $m_n$ tend vers une solution $\alpha$ de $f(x)=0$. ».`,
    r`**Étape 1 — Écrire la longueur après $n$ étapes.**
L'intervalle initial est $[1\,;\,2]$, de longueur $b-a=1$. Après $n$ étapes, la longueur vaut
$$b_n-a_n=\frac{1}{2^n}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{1}{2^n}\le 10^{-2}$, ce qui équivaut à $2^n\ge 100$. Or $2^6=64<100$ et $2^7=128\ge 100$.

**Étape 3 — Conclure.**
Le plus petit entier $n$ convenable est donc $n=7$ : après $7$ étapes, la largeur est $\frac{1}{128}\approx 0,0078\le 0,01$.

> **Conclusion.** Le nombre minimal d'étapes est $\boxed{7}$.`,
    r`**Étape 1 — Utiliser la continuité en $\alpha$.**
Comme $a_n\to\alpha$ et $b_n\to\alpha$, la continuité de $f$ en $\alpha$ donne
$$\lim_{n\to+\infty}f(a_n)=f(\alpha)=\lim_{n\to+\infty}f(b_n).$$

**Étape 2 — Passer à la limite dans le produit.**
Or $f(a_n)\,f(b_n)\le 0$ pour tout $n$. Par passage à la limite dans cette inégalité, on obtient $f(\alpha)^2\le 0$.

**Étape 3 — Conclure.**
Comme un carré est toujours positif ou nul, $f(\alpha)^2\le 0$ impose $f(\alpha)^2=0$, soit $f(\alpha)=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Encadrer $\alpha$.**
À l'étape $n$, on sait que $a_n\le\alpha\le b_n$. Le milieu $m_n=\frac{a_n+b_n}{2}$ est le centre de cet intervalle.

**Étape 2 — Majorer l'écart.**
La distance de $\alpha$ au centre $m_n$ est au plus la moitié de la longueur :
$$|\alpha-m_n|\le\frac{b_n-a_n}{2}.$$
Or $b_n-a_n=\frac{b-a}{2^n}$, d'où
$$|\alpha-m_n|\le\frac{b-a}{2^{n+1}}.$$

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne cette majoration, soit $\frac{b-a}{2^{n+1}}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{b-a}{2^{n+1}}$ ».`,
    r`**Étape 1 — Calculer $m_0$ et choisir le demi-intervalle.**
$m_0=\frac{1+2}{2}=1,5$ et $f(1,5)=3,375-1,5-1=0,875>0$. Comme $f(1)=-1<0$, on a $f(1)\,f(1,5)<0$ : le nouvel intervalle est $[a_1\,;\,b_1]=[1\,;\,1,5]$.

**Étape 2 — Calculer $m_1$ et choisir.**
$m_1=\frac{1+1,5}{2}=1,25$ et $f(1,25)=1,953125-1,25-1=-0,296875<0$. Comme $f(1,5)>0$, on a $f(1,25)\,f(1,5)<0$ : le nouvel intervalle est $[a_2\,;\,b_2]=[1,25\,;\,1,5]$.

**Étape 3 — Calculer $m_2$.**
$m_2=\frac{1,25+1,5}{2}=\frac{2,75}{2}=1,375$.

> **Conclusion.** On a $m_2=\boxed{1.375}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : des encadrements $a_n\le\alpha\le b_n$ donnent $0\le\alpha-a_n\le b_n-a_n$ et $b_n-a_n\to 0$, donc $a_n\to\alpha$ ; de même $b_n\to\alpha$. Vraie. B : la longueur est divisée par $2$ à chaque étape et part de $b-a$, donc $b_n-a_n=\frac{b-a}{2^n}$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : en général $\alpha$ n'est pas au centre de $[a_n\,;\,b_n]$ ; on sait seulement que $|\alpha-m_n|\le\frac{b_n-a_n}{2}$. Par exemple, avec $a_0=1$, $b_0=2$ et $\alpha\approx 1,52$, on a $m_0=1,5\ne\alpha$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : il suffit effectivement que $\frac{b-a}{2^n}\le 10^{-p}$ pour que la largeur de l'encadrement soit au plus $10^{-p}$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a_n\le\alpha\le b_n$ pour tout $n$ et si $b_n-a_n\to 0$, alors $a_n\to\alpha$ et $b_n\to\alpha$. », la proposition B : « La longueur vérifie $b_n-a_n=\frac{b-a}{2^n}$. » et la proposition D : « Pour une largeur visée $10^{-p}$, il suffit de choisir $n$ tel que $\frac{b-a}{2^n}\le 10^{-p}$. ».`,
    r`**Étape 1 — Expression de la longueur.**
Ici $a=0$ et $b=1$, donc $b-a=1$. Après $n$ étapes de dichotomie,
$$b_n-a_n=\frac{b-a}{2^n}=\frac{1}{2^n}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{1}{2^n}\le 10^{-3}$, soit $2^n\ge 1000$. On compare les puissances de $2$ : $2^9=512<1000$ et $2^{10}=1024\ge 1000$. Le plus petit entier convenable est donc $n=10$.

**Étape 3 — Conclure.**
Après $10$ étapes, la largeur vaut $\frac{1}{1024}\approx 0,00098\le 0,001$.

> **Conclusion.** Le nombre minimal d'étapes est $\boxed{10}$.`,
    r`**Étape 1 — Ce que donne la construction.**
Les intervalles $[a_n\,;\,b_n]$ sont emboîtés et leur longueur $\frac{b-a}{2^n}$ tend vers $0$. Les suites $(a_n)$ et $(b_n)$ convergent donc vers un même réel $\alpha$.

**Étape 2 — Où intervient la continuité.**
Pour conclure que $f(\alpha)=0$, on passe à la limite dans $f(a_n)\,f(b_n)\le 0$ : il faut écrire $\lim f(a_n)=f(\alpha)$ et $\lim f(b_n)=f(\alpha)$, ce qui utilise la continuité de $f$ en $\alpha$. Sans elle, on sait seulement que les points $a_n$ et $b_n$ encadrent $\alpha$.

**Étape 3 — Contre-exemple.**
Sur $[0\,;\,2]$, posons $f(x)=-1$ si $x<1$ et $f(x)=1$ si $x\ge 1$. On a $f(0)\,f(2)=-1<0$, mais $f$ ne s'annule jamais ; la dichotomie converge vers $\alpha=1$, où $f(1)=1\ne 0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Première étape.**
$m_0=\frac{1+2}{2}=1,5$ et $f(1,5)<0$ tandis que $f(2)=5>0$ : on garde $[a_1\,;\,b_1]=[1,5\,;\,2]$.

**Étape 2 — Deuxième étape.**
$m_1=\frac{1,5+2}{2}=1,75$ et $f(1,75)>0$ tandis que $f(1,5)<0$ : on garde $[a_2\,;\,b_2]=[1,5\,;\,1,75]$.

**Étape 3 — Troisième étape.**
$m_2=\frac{1,5+1,75}{2}=1,625$ et $f(1,625)>0$ tandis que $f(1,5)<0$ : on garde $[a_3\,;\,b_3]=[1,5\,;\,1,625]$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $[1,5\,;\,1,625]$ ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
A : la dichotomie repose sur le théorème des valeurs intermédiaires, qui assure l'existence d'une solution dans l'intervalle où $f$ change de signe. Vraie. C : à chaque étape on coupe l'intervalle en deux et on n'en garde qu'une moitié, donc la longueur est divisée par $2$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $a_n\le\alpha\le b_n$ avec $b_n-a_n=\frac{b-a}{2^n}\to 0$, donc $a_n\to\alpha$ et $b_n\to\alpha$. Comme $m_n=\frac{a_n+b_n}{2}$, on a aussi $m_n\to\alpha$, et la continuité donne $f(\alpha)=0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : on sait seulement que $|\alpha-m_n|\le\frac{b_n-a_n}{2}=\frac{b-a}{2^{n+1}}$, et cette inégalité n'est pas une égalité en général. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La méthode est fondée sur le théorème des valeurs intermédiaires. », la proposition B : « Avec $f$ continue sur $[a\,;\,b]$ et $f(a)\,f(b)<0$, la suite $(m_n)$ converge vers une solution de $f(x)=0$. » et la proposition C : « La longueur de l'intervalle est divisée par $2$ à chaque étape. ».`,
    r`**Étape 1 — Formule de la largeur.**
L'intervalle de départ est $[1\,;\,2]$, de longueur $1$. Après $n$ étapes de dichotomie, la largeur de l'encadrement vaut
$$b_n-a_n=\frac{1}{2^n}.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche le plus petit entier $n$ tel que $\frac{1}{2^n}\le 10^{-5}$, c'est-à-dire $2^n\ge 10^5=100\,000$. Or $2^{16}=65\,536<100\,000$ et $2^{17}=131\,072\ge 100\,000$.

**Étape 3 — Conclure.**
Le nombre minimal d'étapes est donc $n=17$. Pour une largeur visée $10^{-p}$, on retient de façon générale le plus petit $n$ tel que $\frac{b-a}{2^n}\le 10^{-p}$.

> **Conclusion.** Le nombre minimal d'étapes est $\boxed{17}$.`,
  ],
  "tle-continuite-p8-s0": [
    r`**Étape 1 — Rappeler le théorème de la bijection.**
Si $f$ est continue et strictement monotone sur un intervalle $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ admet une unique solution dans $I$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « pour tout $k\in f(I)$, l'équation $f(x)=k$ admet une unique solution dans $I$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $k$ doit appartenir à $f(I)$, pas à $\mathbb{R}$ tout entier. La proposition C oublie l'unicité, qui vient de la stricte monotonie. La proposition D est fausse : $f^{-1}$ a le même sens de variation que $f$, donc elle est strictement croissante. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $k\in f(I)$, l'équation $f(x)=k$ admet une unique solution dans $I$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$. Son image est $[0,+\infty[$.

**Étape 2 — Appliquer le théorème de la bijection.**
Comme $9\in[0,+\infty[$, l'équation $x^2=9$ admet une unique solution dans $[0,+\infty[$.

**Étape 3 — Résoudre.**
$x^2=9$ équivaut à $x=3$ ou $x=-3$. Seule la solution positive appartient à $[0,+\infty[$, donc l'unique solution est $x=3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la propriété de la réciproque.**
Si $f$ est continue et strictement monotone sur $I$, alors $f^{-1}$ est continue sur $f(I)$ et strictement monotone dans le même sens que $f$.

**Étape 2 — Identifier la proposition correcte.**
Pour $f$ strictement croissante, $f^{-1}$ est continue et strictement croissante sur $f(I)$. C'est la proposition B : « est continue et strictement croissante sur $f(I)$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $f^{-1}$ varie dans le même sens que $f$, pas en sens contraire. La proposition C est fausse : la continuité de $f^{-1}$ est garantie par le théorème. La proposition D est fausse : $f^{-1}$ est définie sur $f(I)$, qui n'est pas forcément $I$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « est continue et strictement croissante sur $f(I)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement monotone sur $I$, elle réalise une bijection de $I$ sur $f(I)$ : A est vraie. Si $f$ est strictement croissante, $f^{-1}$ l'est aussi : B est vraie.

**Étape 2 — Vérifier C.**
Si $f$ est strictement décroissante, $f^{-1}$ est aussi strictement décroissante : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la stricte monotonie n'entraîne pas la continuité. Par exemple, la fonction définie sur $[0,2]$ par $f(x)=x$ pour $x<1$ et $f(x)=x+1$ pour $x\ge1$ est strictement croissante mais discontinue en $1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement monotone sur $I$, alors $f$ réalise une bijection de $I$ sur $f(I)$. », B : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement croissante sur $f(I)$. » et C : « Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$. De plus $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$, donc $f(\mathbb{R})=\mathbb{R}$.

**Étape 2 — Appliquer le théorème de la bijection.**
Pour tout réel $k$, l'équation $x^3=k$ admet donc une unique solution réelle.

**Étape 3 — Conclure.**
En particulier pour $k=8$, l'équation $x^3=8$ a une unique solution, $x=2$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier la stricte monotonie.**
Soit $f(x)=x^3+3x$. Pour $u<v$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+3)$. Or $v^2+uv+u^2=\left(v+\frac{u}{2}\right)^2+\frac{3u^2}{4}\ge0$, donc $f(v)-f(u)>0$ : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Justifier l'existence et l'unicité.**
$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to\pm\infty}f(x)=\pm\infty$. D'après le théorème de la bijection, l'équation $f(x)=4$ admet une unique solution dans $\mathbb{R}$.

**Étape 3 — Résoudre.**
On remarque que $f(1)=1^3+3\times1=4$, donc l'unique solution est $x=1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la monotonie de $f$.**
La fonction $f(x)=x^2$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$ : elle n'est pas strictement monotone sur $\mathbb{R}$.

**Étape 2 — Identifier la proposition correcte.**
On a $f(-2)=4=f(2)$ avec $-2\ne2$, donc $f$ n'est pas injective sur $\mathbb{R}$. C'est la proposition C : « $f$ n'est pas injective sur $\mathbb{R}$ car $f(-2)=f(2)$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $f$ décroît sur $]-\infty,0]$. La proposition B est fausse : $f$ n'est pas injective sur $\mathbb{R}$, donc pas bijective. La proposition D est fausse : $f$ change de sens de variation en $0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas injective sur $\mathbb{R}$ car $f(-2)=f(2)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$x\mapsto x^2$ est continue et strictement croissante sur $[0,+\infty[$ : elle réalise une bijection de $[0,+\infty[$ sur $[0,+\infty[$ : A est vraie. $x\mapsto x^3$ est continue et strictement croissante sur $\mathbb{R}$, avec $x^3\to\pm\infty$ quand $x\to\pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : B est vraie.

**Étape 2 — Vérifier C.**
$x\mapsto\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$, d'image $]0,+\infty[$ : c'est une bijection de $]0,+\infty[$ sur $]0,+\infty[$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $x\mapsto x^2$ n'est pas injective sur $\mathbb{R}$ car $(-2)^2=2^2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x\mapsto x^2$ sur $[0,+\infty[$ », B : « $x\mapsto x^3$ sur $\mathbb{R}$ » et C : « $x\mapsto \frac{1}{x}$ sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$, et $f(\mathbb{R})=\mathbb{R}$.

**Étape 2 — Appliquer le théorème de la bijection.**
Comme $-27\in\mathbb{R}$, l'équation $x^3=-27$ admet une unique solution réelle.

**Étape 3 — Résoudre.**
On a $(-3)^3=-27$, donc l'unique solution est $x=-3$. On vérifie que $(-3)^3=-27$.

> **Conclusion.** La valeur est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $f^{-1}$ est strictement monotone sur $f(I)$, dans le même sens que $f$.

**Étape 2 — Appliquer au cas décroissant.**
Ici $f$ est strictement décroissante sur $I$. Si $y_1<y_2$ dans $f(I)$, avec $y_1=f(x_1)$ et $y_2=f(x_2)$, alors $x_1>x_2$, donc $f^{-1}(y_1)>f^{-1}(y_2)$ : $f^{-1}$ est strictement décroissante.

**Étape 3 — Conclure.**
La fonction réciproque est donc strictement décroissante sur $f(I)$. La réponse est « décroissante ».

> **Conclusion.** La réponse est « décroissante ».`,
    r`**Étape 1 — Justifier la stricte monotonie.**
Soit $f(x)=x^3+x$. Pour $u<v$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+1)$. Or $v^2+uv+u^2=\left(v+\frac{u}{2}\right)^2+\frac{3u^2}{4}\ge0$, donc $v^2+uv+u^2+1>0$ et $f(v)-f(u)>0$ : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Justifier l'existence et l'unicité.**
$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. D'après le théorème de la bijection, l'équation $f(x)=10$ admet une unique solution dans $\mathbb{R}$.

**Étape 3 — Résoudre.**
On calcule $f(2)=2^3+2=10$, donc l'unique solution est $x=2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Étudier $f(x)=x^3+x$.**
Pour $u<v$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0$ car $v^2+uv+u^2\ge0$. Donc $f$ est strictement croissante sur $\mathbb{R}$. De plus $f$ est continue sur $\mathbb{R}$ et $\lim_{x\to\pm\infty}f(x)=\pm\infty$.

**Étape 2 — Identifier la proposition correcte.**
D'après le théorème de la bijection, $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. C'est la proposition D : « $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $f$ est strictement croissante. La proposition B est fausse : $f$ est une fonction polynôme, donc continue sur $\mathbb{R}$. La proposition C est fausse : l'équation $f(x)=k$ admet exactement une solution pour tout réel $k$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier A et C.**
Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue sur $f(I)$ : A est vraie. Elle est de plus strictement croissante sur $f(I)$, dans le même sens que $f$ : C est vraie.

**Étape 2 — Vérifier B.**
Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$ : B est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la réciproque n'est définie que sur $f(I)$, et sa continuité sur $f(I)$ suppose que $f$ est continue et strictement monotone sur l'intervalle $I$. Elle n'est pas définie sur $\mathbb{R}$ en général.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue sur $f(I)$. », B : « Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est strictement décroissante sur $f(I)$. » et C : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement croissante sur $f(I)$. ».`,
    r`**Étape 1 — Identifier la fonction réciproque.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$, avec $f(\mathbb{R})=\mathbb{R}$. Sa réciproque est la fonction racine cubique : $f^{-1}(y)=\sqrt[3]{y}$.

**Étape 2 — Calculer.**
On cherche $f^{-1}(-64)$, c'est-à-dire l'unique réel $x$ tel que $x^3=-64$.

**Étape 3 — Résoudre.**
On a $(-4)^3=-64$, donc $f^{-1}(-64)=-4$. On vérifie que $f(-4)=(-4)^3=-64$.

> **Conclusion.** La valeur est $\boxed{-4}$.`,
    r`**Étape 1 — Rappeler le sens de variation de la réciproque.**
Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est strictement croissante sur $f(I)$ : le sens de variation est conservé.

**Étape 2 — Le vérifier.**
Si $y_1<y_2$ dans $f(I)$, écrivons $y_1=f(x_1)$ et $y_2=f(x_2)$. Comme $f$ est strictement croissante, $y_1<y_2$ entraîne $x_1<x_2$, c'est-à-dire $f^{-1}(y_1)<f^{-1}(y_2)$.

**Étape 3 — Conclure.**
La fonction $f^{-1}$ est donc strictement croissante sur $f(I)$. La réponse est « croissante ».

> **Conclusion.** La réponse est « croissante ».`,
    r`**Étape 1 — Analyser la fonction $f(x)=x^3+x$.**
Pour $u<v$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0$, donc $f$ est strictement croissante sur $\mathbb{R}$. Elle est continue sur $\mathbb{R}$ et $\lim_{x\to-\infty}f(x)=-\infty$, $\lim_{x\to+\infty}f(x)=+\infty$.

**Étape 2 — Identifier la proposition correcte.**
Ces arguments montrent que $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. C'est la proposition A : « $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est insuffisante : $f(0)=0$ ne donne ni la stricte monotonie ni les limites. La proposition C est fausse : la dérivabilité ne garantit pas la bijectivité (par exemple $x\mapsto x^2$ est dérivable sur $\mathbb{R}$ mais pas injective). La proposition D est fausse : la parité n'entraîne pas la bijectivité. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement monotone sur $I$, le théorème de la bijection donne, pour tout $k\in f(I)$, une unique solution à $f(x)=k$ : A est vraie. Si $f$ est strictement croissante et $x<y$, alors $f(x)<f(y)$, donc $f(x)\ne f(y)$ : $f$ est injective, B est vraie.

**Étape 2 — Vérifier C.**
La réciproque $f^{-1}$ est strictement monotone dans le même sens que $f$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $f^{-1}$ est définie sur $f(I)$, pas nécessairement sur $I$. Par exemple, pour $f(x)=x^2$ sur $[0,+\infty[$, $f^{-1}(y)=\sqrt{y}$ est définie sur $[0,+\infty[$, qui n'est pas l'intervalle de départ.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement monotone sur $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ a exactement une solution dans $I$. », B : « Si $f$ est strictement croissante sur $I$ et $x\ne y$, alors $f(x)\ne f(y)$. » et C : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ a le même sens de variation que $f$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$, et son image est $]0,+\infty[$.

**Étape 2 — Identifier la réciproque.**
Pour $y>0$, $f^{-1}(y)$ est l'unique $x>0$ tel que $\frac{1}{x}=y$, c'est-à-dire $x=\frac{1}{y}$. Donc $f^{-1}(y)=\frac{1}{y}$.

**Étape 3 — Calculer.**
On obtient $f^{-1}(4)=\frac{1}{4}=0.25$. On vérifie que $f(0.25)=\frac{1}{0.25}=4$.

> **Conclusion.** La valeur est $\boxed{0.25}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$, d'image $[0,+\infty[$.

**Étape 2 — Identifier la réciproque.**
D'après le théorème de la bijection, $f$ réalise une bijection de $[0,+\infty[$ sur $[0,+\infty[$ et sa réciproque est $f^{-1}(y)=\sqrt{y}$.

**Étape 3 — Calculer.**
On obtient $f^{-1}(49)=\sqrt{49}=7$. On vérifie que $f(7)=7^2=49$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue et strictement décroissante sur $[0,3]$, avec $f(0)=5$ et $f(3)=-1$. Son image est $f([0,3])=[-1,5]$.

**Étape 2 — Existence et unicité.**
Comme $2\in[-1,5]$, le théorème de la bijection donne une unique solution à $f(x)=2$ dans $[0,3]$.

**Étape 3 — Sens de variation de la réciproque.**
La bijection réciproque $f^{-1}$ est définie sur $[-1,5]$ et strictement monotone dans le même sens que $f$, donc strictement décroissante. La réponse est « décroissante ».

> **Conclusion.** La réponse est « décroissante ».`,
  ],
  "tle-continuite-p8-s1": [
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $[f(a),f(b)]$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B correspond au cas d'une fonction strictement décroissante. La proposition C est fausse : l'image est un intervalle fermé, car $f(a)$ et $f(b)$ sont atteints. La proposition D est fausse : $[a,b]$ est l'intervalle de départ, pas l'image en général. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[f(a),f(b)]$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=2x+1$ est continue et strictement croissante sur $[0,3]$.

**Étape 2 — Appliquer le théorème.**
Son image est $f([0,3])=[f(0),f(3)]$.

**Étape 3 — Calculer.**
On a $f(0)=1$ et $f(3)=2\times3+1=7$, donc $f([0,3])=[1,7]$. On vérifie que $f(1)=3$ et $f(2)=5$ appartiennent bien à $[1,7]$. Comme $f$ est croissante, la plus grande valeur de l'image est $f(3)=7$. La borne supérieure est $7$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $[f(b),f(a)]$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond au cas d'une fonction strictement croissante. La proposition C est fausse : $[a,b]$ est l'intervalle de départ. La proposition D est fausse : l'image est un intervalle fermé, car les valeurs $f(a)$ et $f(b)$ sont atteintes. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[f(b),f(a)]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$ : A est vraie. Si $f$ est continue et strictement décroissante, $f([a,b])=[f(b),f(a)]$ : B est vraie.

**Étape 2 — Vérifier C.**
L'image d'un intervalle par une fonction continue est un intervalle : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la continuité est indispensable. Par exemple, la fonction définie sur $[0,2]$ par $f(x)=x$ pour $x<1$ et $f(x)=x+1$ pour $x\ge1$ est strictement croissante mais discontinue en $1$, et $f([0,2])=[0,1[\cup[2,3]$ n'est pas un intervalle.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$. », B : « Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$. » et C : « L'image d'un intervalle par une fonction continue est un intervalle. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $[-1,2]$.

**Étape 2 — Appliquer le théorème.**
Son image est $f([-1,2])=[f(-1),f(2)]$.

**Étape 3 — Calculer.**
On a $f(-1)=(-1)^3=-1$ et $f(2)=2^3=8$, donc $f([-1,2])=[-1,8]$. On vérifie que $f(0)=0$ et $f(1)=1$ appartiennent bien à $[-1,8]$. Le minimum de l'image est $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Remarquer que $f$ n'est pas monotone sur $[-2,3]$.**
La fonction $f(x)=x^2$ décroît sur $[-2,0]$ et croît sur $[0,3]$. On ne peut donc pas appliquer directement la formule $[f(-2),f(3)]$.

**Étape 2 — Déterminer l'image.**
Sur $[-2,0]$, $f$ décroît de $f(-2)=4$ à $f(0)=0$ : l'image est $[0,4]$. Sur $[0,3]$, $f$ croît de $0$ à $f(3)=9$ : l'image est $[0,9]$. L'image de $[-2,3]$ est la réunion $[0,4]\cup[0,9]=[0,9]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $[0,9]$ ». Les propositions A, B et D sont fausses : $0$ est atteint en $x=0$ et $9$ en $x=3$.

> **Conclusion.** La bonne réponse est la proposition C : « $[0,9]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0,2]$, $x\mapsto x^2$ est continue et strictement croissante, donc l'image est $[f(0),f(2)]=[0,4]$ : A est vraie. Sur $[-2,2]$, la fonction n'est pas monotone : elle décroît de $4$ à $0$ puis croît de $0$ à $4$, donc l'image est $[0,4]$ : B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : l'image de $[-2,2]$ est $[0,4]$, pas $[4,4]$. Par exemple $f(0)=0$ et $f(1)=1$.

**Étape 3 — Vérifier D.**
Sur $[0,+\infty[$, $x\mapsto x^2$ est continue et strictement croissante, avec $f(0)=0$ et $\lim_{x\to+\infty}x^2=+\infty$, donc l'image est $[0,+\infty[$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'image de $[0,2]$ par $x\mapsto x^2$ est $[0,4]$. », B : « L'image de $[-2,2]$ par $x\mapsto x^2$ est $[0,4]$. » et D : « L'image de $[0,+\infty[$ par $x\mapsto x^2$ est $[0,+\infty[$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue et strictement décroissante sur $[1,5]$.

**Étape 2 — Appliquer le théorème.**
Son image est $f([1,5])=[f(5),f(1)]$.

**Étape 3 — Calculer.**
On a $f(5)=-2$ et $f(1)=7$, donc $f([1,5])=[-2,7]$. Comme $f$ est décroissante, $f(1)=7$ est bien le maximum et $f(5)=-2$ le minimum. Toutes les valeurs de l'image sont donc comprises entre $-2$ et $7$. La borne inférieure est $-2$.

> **Conclusion.** La valeur est $\boxed{-2}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors pour tout $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$.

**Étape 2 — Traiter le cas $k=f(a)$.**
La valeur $f(a)$ est atteinte en $x=a$, donc $x=a$ est solution de $f(x)=f(a)$.

**Étape 3 — Utiliser l'unicité.**
Comme la solution est unique dans $[a,b]$, c'est nécessairement $x=a$. La réponse est « a ».

> **Conclusion.** La réponse est « a ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3+x$ est continue sur $[0,1]$. Pour $0\le u<v\le1$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0$, donc $f$ est strictement croissante sur $[0,1]$.

**Étape 2 — Appliquer le théorème.**
Son image est $f([0,1])=[f(0),f(1)]$.

**Étape 3 — Calculer.**
On a $f(0)=0$ et $f(1)=1^3+1=2$, donc $f([0,1])=[0,2]$. La borne supérieure est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Identifier la fonction réciproque.**
La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$, d'image $[0,+\infty[$. Sa réciproque est $f^{-1}(y)=\sqrt{y}$, continue et strictement croissante sur $[0,+\infty[$.

**Étape 2 — Appliquer le théorème à $f^{-1}$.**
L'image de $[4,25]$ par $f^{-1}$ est $[f^{-1}(4),f^{-1}(25)]$.

**Étape 3 — Calculer.**
On a $f^{-1}(4)=\sqrt{4}=2$ et $f^{-1}(25)=\sqrt{25}=5$, donc l'image est $[2,5]$. La borne supérieure est $5$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer l'image de $[0,4]$.**
$f$ est continue et strictement décroissante sur $[0,4]$, donc $f([0,4])=[f(4),f(0)]=[-5,3]$.

**Étape 2 — Étudier l'équation $f(x)=0$.**
Comme $0\in[-5,3]$, le théorème de la bijection donne une unique solution à $f(x)=0$ dans $[0,4]$. C'est la proposition D : « $f([0,4])=[-5,3]$ et l'équation $f(x)=0$ admet une unique solution dans $[0,4]$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : un intervalle $[3,-5]$ n'existe pas, on écrit toujours la borne inférieure en premier. La proposition B est fausse : l'équation $f(x)=0$ n'admet qu'une solution, pas deux. La proposition C est fausse : $0$ est compris entre $-5$ et $3$, donc une solution existe. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $f([0,4])=[-5,3]$ et l'équation $f(x)=0$ admet une unique solution dans $[0,4]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$ et tout $k$ de cet intervalle admet un unique antécédent : A est vraie. Si $f$ est continue et strictement décroissante, $f([a,b])=[f(b),f(a)]$ : B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : l'image d'un intervalle par une fonction continue est toujours un intervalle, même si la fonction n'est pas monotone. Par exemple, $x\mapsto x^2$ sur $[-1,1]$ a pour image $[0,1]$.

**Étape 3 — Vérifier D.**
Si $f$ est continue et strictement croissante sur $[a,b]$, elle réalise une bijection de $[a,b]$ sur $[f(a),f(b)]$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors pour tout $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$. », B : « Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$. » et D : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f$ réalise une bijection de $[a,b]$ sur $[f(a),f(b)]$. ».`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f([a,b])=[f(b),f(a)]$.

**Étape 2 — Identifier la borne supérieure.**
Dans l'intervalle $[f(b),f(a)]$, la borne supérieure est la plus grande valeur, c'est-à-dire $f(a)$.

**Étape 3 — Vérifier.**
Comme $f$ est décroissante, $a<b$ entraîne $f(a)>f(b)$ : $f(a)$ est bien le maximum de $f$ sur $[a,b]$. La réponse est « f(a) ».

> **Conclusion.** La réponse est « f(a) ».`,
    r`**Étape 1 — Étudier $f(x)=x^2$ sur $\mathbb{R}$.**
Sur $]-\infty,0]$, $f$ est strictement décroissante ; sur $[0,+\infty[$, $f$ est strictement croissante.

**Étape 2 — Conclure sur la monotonie.**
La fonction change de sens de variation en $0$, donc elle n'est pas strictement monotone sur $\mathbb{R}$. De plus $f(-2)=f(2)=4$ montre qu'elle n'est pas injective sur $\mathbb{R}$.

**Étape 3 — Répondre.**
La réponse est « non ». En revanche, $f$ est strictement croissante sur $[0,+\infty[$, ce qui permet d'y appliquer le théorème de la bijection.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer l'image de $[0,3]$.**
$f$ est continue et strictement croissante sur $[0,3]$, donc $f([0,3])=[f(0),f(3)]=[-2,5]$.

**Étape 2 — Identifier la proposition correcte.**
D'après le théorème de la bijection, $f$ réalise une bijection de $[0,3]$ sur $[-2,5]$, et sa réciproque $g=f^{-1}$ est définie sur $[-2,5]$, continue et strictement croissante. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $g$ est définie sur l'image $[-2,5]$, pas sur $[0,3]$, et elle est croissante. La proposition C est fausse : $g$ a le même sens de variation que $f$, donc elle est croissante. La proposition D est fausse : $g$ est définie sur $[-2,5]$, pas sur $[0,3]$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $g$ est définie sur $[-2,5]$, continue et strictement croissante ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3+x$ est continue sur $[0,2]$. Pour $0\le u<v\le2$, $f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0$, donc $f$ est strictement croissante sur $[0,2]$.

**Étape 2 — Appliquer le théorème.**
Son image est $f([0,2])=[f(0),f(2)]$.

**Étape 3 — Calculer.**
On a $f(0)=0$ et $f(2)=2^3+2=10$, donc $f([0,2])=[0,10]$. La borne supérieure est $10$.

> **Conclusion.** La valeur est $\boxed{10}$.`,
    r`**Étape 1 — Identifier l'image de $f$.**
$f$ est continue et strictement croissante sur $[1,4]$, donc $f([1,4])=[f(1),f(4)]=[2,11]$. Ainsi $f$ réalise une bijection de $[1,4]$ sur $[2,11]$.

**Étape 2 — Calculer $g(2)$.**
La fonction $g=f^{-1}$ vérifie $g(2)=x$ où $x$ est l'unique réel de $[1,4]$ tel que $f(x)=2$.

**Étape 3 — Résoudre.**
On sait que $f(1)=2$, donc l'unique solution est $x=1$ et $g(2)=1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue et strictement croissante sur $[0,1]$. Son image est $f([0,1])=[f(0),f(1)]$.

**Étape 2 — Appliquer le théorème de la bijection.**
Pour tout $k\in[f(0),f(1)]$, l'équation $f(x)=k$ admet une unique solution dans $[0,1]$. Donc $f$ réalise une bijection de $[0,1]$ sur $[f(0),f(1)]$.

**Étape 3 — Répondre.**
La réponse est « oui ». Sa réciproque est de plus continue et strictement croissante sur $[f(0),f(1)]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f$ est une bijection de $[a,b]$ sur $[f(a),f(b)]$ et $f^{-1}$ est continue et strictement croissante sur $[f(a),f(b)]$ : A est vraie. Si $f$ est continue et strictement décroissante, $f^{-1}$ est strictement décroissante sur $[f(b),f(a)]$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'image de $[-2,2]$ par $x\mapsto x^2$ est $[0,4]$, car $x^2\ge0$ et le maximum $4$ est atteint en $x=\pm2$. La valeur $-4$ n'est jamais atteinte.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f^{-1}$ est continue et strictement croissante sur $[f(a),f(b)]$. », B : « Si $f$ est continue et strictement décroissante sur $[a,b]$, alors $f^{-1}$ est strictement décroissante sur $[f(b),f(a)]$. » et C : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors $f([a,b])=[f(a),f(b)]$. ».`,
  ],
  "tle-continuite-p8-s2": [
    r`**Étape 1 — Rappeler la propriété de $x\mapsto x^n$.**
Pour $n\ge1$, la fonction $x\mapsto x^n$ est continue et strictement croissante sur $[0,+\infty[$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $[0,+\infty[$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse pour $n$ pair : $x\mapsto x^2$ n'est pas strictement croissante sur $\mathbb{R}$. La proposition C est fausse : sur $]-\infty,0]$, $x\mapsto x^2$ est décroissante. La proposition D est fausse : si $n$ est pair, $x\mapsto x^n$ n'est pas injective sur $\mathbb{R}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[0,+\infty[$ ».`,
    r`**Étape 1 — Identifier la racine.**
$\sqrt[3]{27}$ est l'unique réel $x$ tel que $x^3=27$.

**Étape 2 — Calculer.**
On a $3^3=27$, donc $\sqrt[3]{27}=3$.

**Étape 3 — Vérifier.**
La fonction $x\mapsto x^3$ est strictement croissante sur $\mathbb{R}$, donc $3$ est bien l'unique solution de $x^3=27$. De plus $(-3)^3=-27\ne27$. La racine cubique est définie sur $\mathbb{R}$ car $n=3$ est impair.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le cas $n$ impair.**
Si $n$ est impair, $x\mapsto x^n$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}x^n=-\infty$ et $\lim_{x\to+\infty}x^n=+\infty$.

**Étape 2 — Identifier la proposition correcte.**
Elle réalise donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. C'est la proposition B : « $\mathbb{R}$ sur $\mathbb{R}$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : l'image de $\mathbb{R}$ est $\mathbb{R}$, pas seulement $[0,+\infty[$. La proposition C est fausse : $x^n$ prend aussi des valeurs négatives pour $x<0$ et $n$ impair. La proposition D est fausse : la fonction est définie en $0$ et $0^n=0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R}$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$3^3=27$, donc $\sqrt[3]{27}=3$ : A est vraie. $2^4=16$, donc $\sqrt[4]{16}=2$ : B est vraie.

**Étape 2 — Vérifier C.**
$(-2)^3=-8$, donc $\sqrt[3]{-8}=-2$ : C est vraie. La racine cubique est définie sur $\mathbb{R}$ car $n=3$ est impair.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $n=4$ pair, $x^4\ge0$ pour tout réel $x$, donc l'équation $x^4=-16$ n'a aucune solution réelle. $\sqrt[4]{-16}$ n'existe pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sqrt[3]{27}=3$ », B : « $\sqrt[4]{16}=2$ » et C : « $\sqrt[3]{-8}=-2$ ».`,
    r`**Étape 1 — Identifier la racine.**
$\sqrt[3]{-8}$ est l'unique réel $x$ tel que $x^3=-8$.

**Étape 2 — Calculer.**
On a $(-2)^3=-8$, donc $\sqrt[3]{-8}=-2$.

**Étape 3 — Vérifier.**
Comme $n=3$ est impair, la racine cubique est définie sur $\mathbb{R}$ et strictement croissante. La racine cubique d'un nombre négatif est donc négative. On vérifie que $(-2)^3=-8$, et $2^3=8\ne-8$ : la solution est bien unique.

> **Conclusion.** La valeur est $\boxed{-2}$.`,
    r`**Étape 1 — Étudier $x\mapsto x^n$ pour $n$ pair.**
Si $n$ est pair, $x^n=(-x)^n$ pour tout réel $x$. La fonction n'est donc pas injective sur $\mathbb{R}$ : par exemple $(-1)^n=1^n=1$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition C : « n'est pas injective sur $\mathbb{R}$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $x\mapsto x^2$ décroît sur $]-\infty,0]$. La proposition B est fausse : elle croît sur $[0,+\infty[$. La proposition D est fausse : une fonction non injective ne peut pas être bijective. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « n'est pas injective sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n\ge1$, $x\mapsto x^n$ est continue et strictement croissante sur $[0,+\infty[$ : A est vraie. Pour $n$ impair, $x\mapsto x^n$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to\pm\infty}x^n=\pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : pour $n$ pair, $x^n\ge0$, donc l'équation $x^n=k$ n'a pas de solution pour $k<0$. La racine $n$-ième n'est définie que sur $[0,+\infty[$.

**Étape 3 — Vérifier D.**
Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est la réciproque de $x\mapsto x^n$ sur $[0,+\infty[$ ; elle est continue et strictement croissante sur $[0,+\infty[$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $n\ge1$, $x\mapsto x^n$ est continue et strictement croissante sur $[0,+\infty[$. », B : « Pour $n$ impair, $x\mapsto x^n$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. » et D : « Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est continue et strictement croissante sur $[0,+\infty[$. ».`,
    r`**Étape 1 — Calculer chaque racine.**
On a $\sqrt[3]{-27}=-3$ car $(-3)^3=-27$, et $\sqrt{25}=5$ car $5^2=25$.

**Étape 2 — Additionner.**
$\sqrt[3]{-27}+\sqrt{25}=-3+5=2$.

**Étape 3 — Vérifier.**
La racine cubique est définie sur $\mathbb{R}$ car $3$ est impair, et la racine carrée est définie pour $25\ge0$. On vérifie que $(-3)^3=-27$ et $5^2=25$, puis que $-3+5=2$. Le résultat est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe de $x^n$.**
Pour $n$ pair et $x$ réel, $x^n\ge0$ car $x^n=(x^{n/2})^2$.

**Étape 2 — Résoudre l'équation.**
L'équation $x^n=-1$ demanderait $x^n<0$, ce qui est impossible. Elle n'admet donc aucune solution réelle.

**Étape 3 — Conclure.**
La réponse est « non ». En revanche, l'équation $x^n=1$ admet deux solutions réelles $1$ et $-1$ pour $n$ pair.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier la racine.**
Résoudre $x^5=32$ dans $\mathbb{R}$, c'est calculer $\sqrt[5]{32}$, car $n=5$ est impair.

**Étape 2 — Calculer.**
On a $2^5=32$, donc l'unique solution est $x=2$.

**Étape 3 — Vérifier.**
La fonction $x\mapsto x^5$ est strictement croissante sur $\mathbb{R}$, donc la solution est unique. On vérifie que $2^5=32$. De plus $(-2)^5=-32\ne32$, donc $-2$ n'est pas solution.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Calculer chaque racine.**
On a $\sqrt[4]{81}=3$ car $3^4=81$, et $\sqrt[3]{-8}=-2$ car $(-2)^3=-8$.

**Étape 2 — Multiplier.**
$\sqrt[4]{81}\times\sqrt[3]{-8}=3\times(-2)=-6$.

**Étape 3 — Vérifier.**
La racine quatrième est définie car $81\ge0$ et $4$ est pair ; la racine cubique est définie sur $\mathbb{R}$ car $3$ est impair. Le produit vaut bien $-6$. On vérifie que $3^4=81$ et $(-2)^3=-8$.

> **Conclusion.** La valeur est $\boxed{-6}$.`,
    r`**Étape 1 — Étudier $x\mapsto x^n$ pour $n$ pair.**
Sur $[0,+\infty[$, $x\mapsto x^n$ est continue et strictement croissante, avec $0^n=0$ et $\lim_{x\to+\infty}x^n=+\infty$. Son image est $[0,+\infty[$.

**Étape 2 — Identifier la proposition correcte.**
Pour tout $k\ge0$, l'équation $x^n=k$ admet donc une unique solution dans $[0,+\infty[$ : c'est $\sqrt[n]{k}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : pour $k<0$, $x^n=k$ n'a aucune solution réelle, et pour $k>0$, il y a deux solutions réelles opposées. La proposition B est fausse : $x\mapsto x^n$ est strictement croissante sur $[0,+\infty[$. La proposition C est fausse : $\sqrt[n]{x}$ n'est définie que sur $[0,+\infty[$ pour $n$ pair. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « L'équation $x^n=k$ admet une unique solution dans $[0,+\infty[$ pour tout $k\ge0$. ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est la réciproque de $x\mapsto x^n$ sur $[0,+\infty[$ : elle est continue et strictement croissante sur $[0,+\infty[$ : A est vraie. Pour $n$ impair, $x\mapsto x^n$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, donc $\sqrt[n]{x}$ est définie et continue sur $\mathbb{R}$ : B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : pour $n$ pair, $x^n\ge0$, donc $\sqrt[n]{x}$ n'est pas définie pour $x<0$.

**Étape 3 — Vérifier D.**
Pour $n$ impair, $x\mapsto x^n$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to\pm\infty}x^n=\pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $n\ge1$, $x\mapsto \sqrt[n]{x}$ est continue et strictement croissante sur $[0,+\infty[$. », B : « Pour $n$ impair, $x\mapsto \sqrt[n]{x}$ est définie et continue sur $\mathbb{R}$. » et D : « Pour $n$ impair, $x\mapsto x^n$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Rappeler le cas $n$ impair.**
Si $n$ est impair, la fonction $x\mapsto x^n$ est continue et strictement croissante sur $\mathbb{R}$ tout entier.

**Étape 2 — Justifier.**
Pour $u<v$, $v^n-u^n=(v-u)(v^{n-1}+v^{n-2}u+\cdots+u^{n-1})>0$ : la fonction est bien strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
La réponse est « oui ». De plus $\lim_{x\to\pm\infty}x^n=\pm\infty$, donc $x\mapsto x^n$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Identifier la racine.**
$\sqrt[5]{-32}$ est l'unique réel $x$ tel que $x^5=-32$.

**Étape 2 — Calculer.**
On a $(-2)^5=-32$, donc $\sqrt[5]{-32}=-2$.

**Étape 3 — Vérifier.**
Comme $n=5$ est impair, la racine cinquième est définie sur $\mathbb{R}$ et strictement croissante. On vérifie que $(-2)^5=-32$ et que $2^5=32\ne-32$. La fonction $x\mapsto x^5$ est donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. La réponse est « -2 ».

> **Conclusion.** La réponse est « -2 ».`,
    r`**Étape 1 — Étudier $f(x)=x^n$ sur $[0,+\infty[$.**
Pour $n\ge1$, $f$ est continue et strictement croissante sur $[0,+\infty[$, avec $f(0)=0$ et $\lim_{x\to+\infty}x^n=+\infty$. Son image est $[0,+\infty[$.

**Étape 2 — Identifier la proposition correcte.**
D'après le théorème de la bijection, $f$ réalise une bijection de $[0,+\infty[$ sur $[0,+\infty[$, et sa réciproque est $f^{-1}(y)=\sqrt[n]{y}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $f$ est strictement croissante, donc injective. La proposition C est fausse : $f^{-1}(y)=\sqrt[n]{y}$ et non $y^n$. La proposition D est fausse : $f$ est strictement croissante. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ réalise une bijection de $[0,+\infty[$ sur $[0,+\infty[$ et $f^{-1}(y)=\sqrt[n]{y}$ ».`,
    r`**Étape 1 — Calculer chaque racine.**
On a $\sqrt[3]{-64}=-4$ car $(-4)^3=-64$, et $\sqrt[4]{16}=2$ car $2^4=16$.

**Étape 2 — Multiplier.**
$\sqrt[3]{-64}\times\sqrt[4]{16}=(-4)\times2=-8$.

**Étape 3 — Vérifier.**
La racine cubique est définie sur $\mathbb{R}$ car $3$ est impair ; la racine quatrième est définie pour $16\ge0$. Le produit vaut bien $-8$. On vérifie que $(-4)^3=-64$ et $2^4=16$.

> **Conclusion.** La valeur est $\boxed{-8}$.`,
    r`**Étape 1 — Calculer chaque racine.**
On a $\sqrt[3]{27}=3$, $\sqrt[3]{-125}=-5$ car $(-5)^3=-125$, et $\sqrt[4]{81}=3$ car $3^4=81$.

**Étape 2 — Additionner.**
$\sqrt[3]{27}+\sqrt[3]{-125}+\sqrt[4]{81}=3-5+3=1$.

**Étape 3 — Vérifier.**
Les racines cubiques sont définies sur $\mathbb{R}$ car $3$ est impair, et la racine quatrième est définie pour $81\ge0$. La somme vaut bien $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre $x^4=16$.**
On a $x^4=16$ si et seulement si $x^4-16=0$, soit $(x^2-4)(x^2+4)=0$, c'est-à-dire $(x-2)(x+2)(x^2+4)=0$.

**Étape 2 — Conclure.**
Comme $x^2+4>0$ pour tout réel $x$, les solutions sont $x=2$ et $x=-2$. Il y a donc deux solutions réelles opposées.

**Étape 3 — Répondre.**
La réponse est « 2 ». On retrouve que pour $n$ pair et $k>0$, l'équation $x^n=k$ admet deux solutions réelles.

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n$ pair, $x\mapsto x^n$ est continue et strictement croissante sur $[0,+\infty[$, d'image $[0,+\infty[$ : pour tout $k\ge0$, $x^n=k$ a une unique solution dans $[0,+\infty[$, à savoir $\sqrt[n]{k}$ : A est vraie. Pour $n$ impair, $x\mapsto x^n$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : pour tout réel $k$, $x^n=k$ a une unique solution réelle : B est vraie.

**Étape 2 — Vérifier C.**
Pour $n$ pair et $k>0$, si $x$ est solution, alors $-x$ l'est aussi car $(-x)^n=x^n$. Les deux solutions sont $x=\sqrt[n]{k}$ et $x=-\sqrt[n]{k}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $n$ pair, $x\mapsto x^n$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$ ; elle n'est pas strictement croissante sur $\mathbb{R}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $n$ pair, l'équation $x^n=k$ admet une unique solution dans $[0,+\infty[$ pour tout $k\ge0$. », B : « Pour $n$ impair, l'équation $x^n=k$ admet une unique solution réelle pour tout réel $k$. » et C : « Pour $n$ pair et $k>0$, l'équation $x^n=k$ admet deux solutions réelles opposées. ».`,
  ],
  "tle-continuite-p8-s3": [
    r`**Étape 1 — Étudier la continuité en $1$.**
Pour $x<1$ proche de $1$, $f(x)=x$ donc $\lim_{x\to1^-}f(x)=1$. Pour $x\ge1$, $f(x)=x+1$ donc $\lim_{x\to1^+}f(x)=2$ et $f(1)=2$. Les limites à gauche et à droite diffèrent : $f$ est discontinue en $1$.

**Étape 2 — Étudier la monotonie.**
Sur $[0,1[$, $f(x)=x$ est strictement croissante ; sur $[1,2]$, $f(x)=x+1$ est strictement croissante. De plus, pour $x<1\le y$, $f(x)=x<1<2\le y+1=f(y)$. Donc $f$ est strictement croissante sur $[0,2]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « strictement croissante et discontinue en $1$ ». Les propositions B et C sont fausses car $f$ est discontinue en $1$. La proposition D est fausse car $f$ est croissante. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « strictement croissante et discontinue en $1$ ».`,
    r`**Étape 1 — Identifier la formule à utiliser en $1$.**
La fonction $f$ est définie sur $[0,2]$ par $f(x)=x$ si $0\le x<1$ et $f(x)=x+1$ si $1\le x\le2$. Comme $1\ge1$, on utilise la seconde formule.

**Étape 2 — Calculer.**
$f(1)=1+1=2$.

**Étape 3 — Vérifier.**
La limite à droite en $1$ vaut aussi $2$, ce qui est cohérent avec $f(1)=2$. La limite à gauche vaut $1$, donc $f$ n'est pas continue en $1$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer l'image de $[0,1[$.**
Pour $0\le x<1$, $f(x)=x$, donc l'image de $[0,1[$ est $[0,1[$.

**Étape 2 — Déterminer l'image de $[1,2]$.**
Pour $1\le x\le2$, $f(x)=x+1$, donc l'image de $[1,2]$ est $[2,3]$.

**Étape 3 — Réunir et conclure.**
L'image de $[0,2]$ est $[0,1[\cup[2,3]$. C'est la proposition B : « $[0,1[\cup[2,3]$ ». Les propositions A, C et D sont fausses : le réel $1$ n'est pas atteint, et $2$ l'est en $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $[0,1[\cup[2,3]$ ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $x\mapsto x^2$ est continue et strictement croissante sur $[0,+\infty[$ : A est vraie.

**Étape 2 — Éliminer B.**
La proposition B est fausse : $x\mapsto x^2$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$ ; elle n'est pas strictement monotone sur $\mathbb{R}$.

**Étape 3 — Vérifier C et D.**
La fonction $x\mapsto\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$ : C est vraie. Elle est aussi définie et continue sur $]-\infty,0[$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0,+\infty[$. », C : « La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$. » et D : « La fonction $f(x)=\frac{1}{x}$ est définie et continue sur $]-\infty,0[$. ».`,
    r`**Étape 1 — Identifier la formule à utiliser en $2$.**
Comme $2\ge1$, on utilise la seconde formule $f(x)=x+1$.

**Étape 2 — Calculer.**
$f(2)=2+1=3$.

**Étape 3 — Vérifier.**
La fonction $x\mapsto x+1$ est strictement croissante sur $[1,2]$, donc $f(2)=3$ est le maximum de $f$ sur $[0,2]$. On a bien $f(2)=3$. En revanche, $f$ n'est pas continue en $1$ : sa limite à gauche vaut $1$ et sa limite à droite vaut $2$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Étudier $f(x)=\frac{1}{x}$ sur $]0,+\infty[$.**
La fonction $x\mapsto\frac{1}{x}$ est continue sur $]0,+\infty[$ car c'est l'inverse d'une fonction polynôme non nulle. De plus, pour $0<u<v$, $\frac{1}{u}-\frac{1}{v}=\frac{v-u}{uv}>0$, donc $f$ est strictement décroissante sur $]0,+\infty[$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition C : « continue et strictement décroissante sur $]0,+\infty[$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $f$ n'est pas décroissante sur $\mathbb{R}^*$ car $f(-1)=-1<1=f(1)$. La proposition B est fausse : $f$ est décroissante sur $]0,+\infty[$. La proposition D est fausse : $f$ n'est pas définie en $0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « continue et strictement décroissante sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et D.**
Sur $]0,+\infty[$, $f(x)=\frac{1}{x}$ est continue et strictement décroissante : A est vraie. Sur $]-\infty,0[$, $f$ est définie et continue : D est vraie.

**Étape 2 — Éliminer B.**
La proposition B est fausse : on a $-1<1$ mais $f(-1)=-1<1=f(1)$, donc $f$ n'est pas décroissante sur $\mathbb{R}^*$. Elle n'est pas non plus croissante, car $f(1)=1>0.5=f(2)$.

**Étape 3 — Vérifier C.**
Pour tout $y\ne0$, $f(y)=\frac{1}{y}$ est bien défini et $f(\frac{1}{y})=y$, donc $f(\mathbb{R}^*)=\mathbb{R}^*$. Cet ensemble n'est pas un intervalle : il contient $-1$ et $1$ mais pas $0$. C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur $]0,+\infty[$. », C : « L'image de $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$ est $\mathbb{R}^*$, qui n'est pas un intervalle. » et D : « La fonction $f(x)=\frac{1}{x}$ est continue sur $]-\infty,0[$. ».`,
    r`**Étape 1 — Calculer $f(1)$.**
$f(1)=\frac{1}{1}=1$.

**Étape 2 — Calculer $f(-1)$.**
$f(-1)=\frac{1}{-1}=-1$.

**Étape 3 — Calculer la différence.**
$f(1)-f(-1)=1-(-1)=2$. On remarque que $-1<1$ mais $f(-1)<f(1)$ : la fonction n'est pas décroissante sur $\mathbb{R}^*$. Elle n'est pas non plus croissante sur $\mathbb{R}^*$, car $f(1)=1>0.5=f(2)$. La fonction inverse n'est donc monotone que sur chacun des deux intervalles séparément.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition.**
$f$ serait strictement décroissante sur $\mathbb{R}^*$ si, pour tous $x<y$ non nuls, $f(x)>f(y)$.

**Étape 2 — Chercher un contre-exemple.**
On prend $x=-1$ et $y=1$. Alors $x<y$ mais $f(x)=-1$ et $f(y)=1$, donc $f(x)<f(y)$.

**Étape 3 — Conclure.**
La fonction $f(x)=\frac{1}{x}$ n'est pas strictement décroissante sur $\mathbb{R}^*$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier la formule pour $x>1$.**
Pour $x$ proche de $1$ par valeurs supérieures, $x\ge1$, donc $f(x)=x+1$.

**Étape 2 — Calculer la limite.**
$\lim_{x\to1^+}f(x)=\lim_{x\to1^+}(x+1)=2$.

**Étape 3 — Vérifier.**
La limite à gauche vaut $\lim_{x\to1^-}x=1$, différente de $2$ : la fonction est bien discontinue en $1$. On a aussi $f(1)=2$, donc la limite à droite est égale à la valeur en $1$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
Sur $[0,1[$, $f(x)=x$ est strictement croissante ; sur $[1,2]$, $f(x)=x+1$ est strictement croissante. Pour $x<1\le y$, $f(x)=x<1<2\le f(y)$. Donc $f$ est strictement croissante sur $[0,2]$ : A est vraie.

**Étape 2 — Éliminer B.**
La proposition B est fausse : $\lim_{x\to1^-}f(x)=1$ et $\lim_{x\to1^+}f(x)=2$, donc $f$ est discontinue en $1$.

**Étape 3 — Vérifier C et D.**
L'image de $[0,1[$ est $[0,1[$ et celle de $[1,2]$ est $[2,3]$, donc $f([0,2])=[0,1[\cup[2,3]$ : C est vraie. Le réel $1.5$ n'appartient pas à cette image : il n'a pas d'antécédent, D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est strictement croissante sur $[0,2]$. », C : « $f([0,2])=[0,1[\cup[2,3]$. » et D : « Le réel $1.5$ n'a pas d'antécédent dans $[0,2]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
Le théorème de la bijection demande une fonction continue et strictement monotone sur un intervalle $I$.

**Étape 2 — Identifier ce qui échoue pour $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$.**
D'une part, $\mathbb{R}^*$ n'est pas un intervalle. D'autre part, $f$ n'est pas strictement monotone sur $\mathbb{R}^*$ : $f(-1)=-1<1=f(1)$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $f$ est continue sur $\mathbb{R}^*$. La proposition B est vraie mais ne répond pas à la question : $f$ est bien définie sur $\mathbb{R}^*$. La proposition C est vraie aussi, mais c'est une conséquence, pas la raison de l'échec du théorème. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que $\mathbb{R}^*$ n'est pas un intervalle et $f$ n'est pas strictement monotone sur $\mathbb{R}^*$ ».`,
    r`**Étape 1 — Identifier la formule pour $x<1$.**
Pour $x$ proche de $1$ par valeurs inférieures, $0\le x<1$, donc $f(x)=x$.

**Étape 2 — Calculer la limite.**
$\lim_{x\to1^-}f(x)=\lim_{x\to1^-}x=1$.

**Étape 3 — Vérifier.**
La limite à droite vaut $2$ et $f(1)=2$ : la fonction est discontinue en $1$, ce qui illustre que la stricte monotonie ne suffit pas à assurer la continuité.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la monotonie sur chaque morceau.**
Sur $[0,1[$, $f(x)=x$ est strictement croissante. Sur $[1,2]$, $f(x)=x+1$ est strictement croissante.

**Étape 2 — Comparer les deux morceaux.**
Si $0\le x<1\le y\le2$, alors $f(x)=x<1$ et $f(y)=y+1\ge2$, donc $f(x)<f(y)$.

**Étape 3 — Conclure.**
Pour tous $x<y$ dans $[0,2]$, on a $f(x)<f(y)$ : $f$ est strictement croissante sur $[0,2]$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Identifier la fonction.**
Sur $]-\infty,0[$, la fonction $f(x)=\frac{1}{x}$ est l'inverse de $x\mapsto x$, qui ne s'annule pas sur cet intervalle.

**Étape 2 — Justifier la continuité.**
L'inverse d'une fonction continue qui ne s'annule pas est continue. Donc $f$ est continue sur $]-\infty,0[$.

**Étape 3 — Conclure.**
La réponse est « oui ». De plus $f$ y est strictement décroissante.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Étudier la monotonie de $f$.**
Sur $[0,1[$, $f(x)=x$ est strictement croissante ; sur $[1,2]$, $f(x)=x+1$ est strictement croissante. Pour $x<1\le y$, $f(x)=x<1<2\le f(y)$. Donc $f$ est strictement croissante sur $[0,2]$.

**Étape 2 — Déterminer l'image.**
$f([0,1[)=[0,1[$ et $f([1,2])=[2,3]$, donc $f([0,2])=[0,1[\cup[2,3]$, qui n'est pas un intervalle : le réel $1.5$ n'a pas d'antécédent.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f$ est strictement croissante sur $[0,2]$ mais $f([0,2])$ n'est pas un intervalle ». Les propositions B, C et D sont fausses : $f$ est discontinue en $1$, strictement croissante, et son image n'est pas un intervalle.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement croissante sur $[0,2]$ mais $f([0,2])$ n'est pas un intervalle ».`,
    r`**Étape 1 — Identifier la fonction.**
$f(x)=\frac{1}{x}$ est définie sur $]0,+\infty[$.

**Étape 2 — Calculer.**
$f(4)=\frac{1}{4}=0.25$.

**Étape 3 — Vérifier.**
On a $4\times0.25=1$, donc $f(4)=0.25$. De plus $f$ est continue et strictement décroissante sur $]0,+\infty[$. On vérifie que $f(2)=0.5$ et $f(8)=0.125$ : les valeurs diminuent bien quand $x$ augmente. La fonction inverse n'est pas définie en $0$.

> **Conclusion.** La valeur est $\boxed{0.25}$.`,
    r`**Étape 1 — Chercher la solution dans $[0,1[$.**
Pour $0\le x<1$, $f(x)=x$, donc $f(x)=2.5$ donnerait $x=2.5$, qui n'appartient pas à $[0,1[$.

**Étape 2 — Chercher la solution dans $[1,2]$.**
Pour $1\le x\le2$, $f(x)=x+1$, donc $f(x)=2.5$ équivaut à $x+1=2.5$, soit $x=1.5$.

**Étape 3 — Vérifier.**
$1.5\in[1,2]$ et $f(1.5)=1.5+1=2.5$. La solution est $x=1.5$. On vérifie que $2.5$ appartient bien à $f([0,2])=[0,1[\cup[2,3]$.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Étudier les antécédents possibles.**
Si $0\le x<1$, $f(x)=x<1$, donc $f(x)\ne1.5$. Si $1\le x\le2$, $f(x)=x+1\ge2$, donc $f(x)\ne1.5$.

**Étape 2 — Conclure.**
Aucun réel de $[0,2]$ n'a pour image $1.5$ : $1.5$ n'appartient pas à $f([0,2])=[0,1[\cup[2,3]$.

**Étape 3 — Répondre.**
La réponse est « non ». C'est un contre-exemple montrant que la continuité est nécessaire pour que l'image d'un intervalle soit un intervalle.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A.**
La fonction définie sur $[0,2]$ par $f(x)=x$ si $x<1$ et $f(x)=x+1$ si $x\ge1$ est strictement croissante mais $f([0,2])=[0,1[\cup[2,3]$ n'est pas un intervalle : la continuité est indispensable. A est vraie.

**Étape 2 — Vérifier B et éliminer C.**
Sur chacun des intervalles $]-\infty,0[$ et $]0,+\infty[$, $f(x)=\frac{1}{x}$ est continue et strictement décroissante : B est vraie. La proposition C est fausse : $f(-1)=-1<1=f(1)$, donc $f$ n'est pas décroissante sur $\mathbb{R}^*$.

**Étape 3 — Vérifier D.**
Le théorème de la bijection s'applique sur un intervalle : sur $\mathbb{R}^*$, qui n'est pas un intervalle, $f(x)=\frac{1}{x}$ n'est pas strictement monotone. Travailler sur un intervalle est donc indispensable : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La continuité est indispensable pour que l'image d'un intervalle soit un intervalle. », B : « La fonction $f(x)=\frac{1}{x}$ est continue et strictement décroissante sur chacun des intervalles $]-\infty,0[$ et $]0,+\infty[$. » et D : « Travailler sur un intervalle est indispensable pour appliquer le théorème de la bijection. ».`,
  ],
  "tle-continuite-methodes-s0": [
    r`**Étape 1 — Rappeler la définition.**
$f$ est continue en $a$ lorsque $f$ est définie au voisinage de $a$ et que $\lim_{x\to a} f(x)=f(a)$. L'existence séparée de $f(a)$ et de la limite ne suffit pas : il faut leur égalité.
**Étape 2 — Éliminer les autres propositions.**
A impose une condition de monotonie qui n'a rien à voir avec la continuité : une fonction croissante peut être discontinue. B omet l'égalité $\lim_{x\to a} f(x)=f(a)$ ; par exemple, la fonction qui vaut $1$ pour $x\neq 0$ et $0$ en $0$ admet une limite en $0$ sans être continue. C impose $f(a)=0$, ce qui n'est pas exigé.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to a} f(x)=f(a)$ ».`,
    r`**Étape 1 — Identifier la nature de $f$.**
$f(x)=3x^4-5x^2+7x-2$ est une fonction polynôme du quatrième degré : c'est la somme des fonctions monômes $x\mapsto 3x^4$, $x\mapsto -5x^2$, $x\mapsto 7x$ et de la fonction constante $-2$.
**Étape 2 — Appliquer la règle de cours.**
Toute fonction polynôme est continue sur $\mathbb{R}$ : elle est définie sur $\mathbb{R}$ et, pour tout réel $a$, $\lim_{x\to a} f(x)=f(a)$. En effet, les monômes sont continus sur $\mathbb{R}$ et la somme de fonctions continues l'est aussi.
**Étape 3 — Conclure.**
$f$ est donc continue en tout réel : l'ensemble demandé est $\mathbb{R}$, dont la lettre usuelle est R.

> **Conclusion.** La fonction $f$ est continue sur $\mathbb{R}$ : la réponse est « R ».`,
    r`**Étape 1 — Lever l'indétermination.**
Pour $x\neq3$, on factorise le numérateur : $x^2-9=(x-3)(x+3)$. Comme $x-3\neq0$, on simplifie :
$$f(x)=\frac{(x-3)(x+3)}{x-3}=x+3.$$
**Étape 2 — Calculer la limite en $3$.**
La fonction affine $x\mapsto x+3$ est continue sur $\mathbb{R}$, donc $\lim_{x\to3} f(x)=\lim_{x\to3}(x+3)=3+3=6$.
**Étape 3 — Définir le prolongement.**
En posant $f(3)=6=\lim_{x\to3} f(x)$, la fonction prolongée coïncide avec $x\mapsto x+3$ sur $\mathbb{R}$ tout entier : elle est continue en $3$.

> **Conclusion.** Pour prolonger $f$ par continuité en $3$, il faut poser $f(3)=\boxed{6}$.`,
    r`**Étape 1 — Étudier la proposition A.**
Pour $x=1$ et pour $x=-1$, le dénominateur $x^2-1$ s'annule. La fonction $x\mapsto \dfrac{1}{x^2-1}$ n'est donc pas définie en $1$ : elle n'est pas continue sur $\mathbb{R}$.
**Étape 2 — Vérifier que B, C et D sont continues sur $\mathbb{R}$.**
Pour B, $x^2+1\ge 1>0$ pour tout réel $x$ : le dénominateur ne s'annule jamais et le quotient de fonctions continues est continu sur $\mathbb{R}$. Pour C, $x^2+1\ge 1>0$ : la racine carrée d'une fonction continue et positive est continue sur $\mathbb{R}$. Pour D, $\cos(2x)$ est une composée de fonctions continues et $x^2$ est continue, donc leur somme est continue sur $\mathbb{R}$.
**Étape 3 — Conclure.**
Seule la fonction de la proposition A n'est pas définie, donc pas continue, sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \dfrac{1}{x^2-1}$ ».`,
    r`**Étape 1 — Valider la proposition A.**
Pour tout réel $x$, $x^2+4\ge 4>0$. Le numérateur $2x+1$ est une fonction polynôme continue et le dénominateur ne s'annule jamais : le quotient $x\mapsto \dfrac{2x+1}{x^2+4}$ est continu sur $\mathbb{R}$.
**Étape 2 — Valider C et éliminer B.**
La fonction $x\mapsto x^2+3$ est continue et strictement positive sur $\mathbb{R}$ ; la racine carrée étant continue sur $\mathbb{R}_+$, la composée $x\mapsto \sqrt{x^2+3}$ est continue sur $\mathbb{R}$, de même que le produit avec $x^2+1$. En revanche, $x-3<0$ pour $x<3$, donc $\sqrt{x-3}$ n'est pas défini sur $\mathbb{R}$ : B est fausse.
**Étape 3 — Éliminer D.**
La fonction de D n'est pas définie en $1$, où son dénominateur s'annule : elle n'est pas continue sur $\mathbb{R}$. D est fausse.

> **Conclusion.** La proposition A est vraie : « $x\mapsto \dfrac{2x+1}{x^2+4}$ ». La proposition C est vraie : « $x\mapsto (x^2+1)\sqrt{x^2+3}$ ». Les propositions B et D sont fausses.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\neq2$ et $x\ge -7$, on écrit :
$$\frac{\sqrt{x+7}-3}{x-2}=\frac{(\sqrt{x+7}-3)(\sqrt{x+7}+3)}{(x-2)(\sqrt{x+7}+3)}=\frac{x+7-9}{(x-2)(\sqrt{x+7}+3)}.$$
**Étape 2 — Simplifier.**
Le numérateur vaut $x-2$, d'où, pour $x\neq2$,
$$f(x)=\frac{x-2}{(x-2)(\sqrt{x+7}+3)}=\frac{1}{\sqrt{x+7}+3}.$$
**Étape 3 — Calculer la limite.**
En $2$, $\sqrt{x+7}$ tend vers $\sqrt9=3$, donc $f(x)$ tend vers $\dfrac{1}{3+3}=\dfrac16$. En posant $f(2)=\dfrac16$, on obtient un prolongement par continuité de $f$ en $2$.

> **Conclusion.** Pour prolonger $f$ par continuité en $2$, il faut poser $f(2)=\boxed{\dfrac{1}{6}}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On sait que $a^3-b^3=(a-b)(a^2+ab+b^2)$. Avec $a=x$ et $b=2$, on obtient $x^3-8=x^3-2^3=(x-2)(x^2+2x+4)$.
**Étape 2 — Simplifier pour $x\neq2$.**
Comme $x-2\neq0$, on peut diviser par $x-2$ :
$$f(x)=\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4.$$
**Étape 3 — Vérifier et interpréter.**
En développant $(x-2)(x^2+2x+4)$, on retrouve $x^3+2x^2+4x-2x^2-4x-8=x^3-8$. Le polynôme $P(x)=x^2+2x+4$ est continu sur $\mathbb{R}$ et $P(2)=4+4+4=12$ : en posant $f(2)=12$, on prolonge $f$ par continuité en $2$.

> **Conclusion.** L'expression simplifiée est $\boxed{x^2+2x+4}$.`,
    r`**Étape 1 — Calculer la limite à droite en $2$.**
Si $x>2$, alors $x-2>0$, donc $\lvert x-2 \rvert=x-2$ et $f(x)=\dfrac{x-2}{x-2}=1$. Ainsi $\lim_{x\to2^+}f(x)=1$.
**Étape 2 — Calculer la limite à gauche en $2$.**
Si $x<2$, alors $x-2<0$, donc $\lvert x-2 \rvert=-(x-2)$ et $f(x)=\dfrac{-(x-2)}{x-2}=-1$. Ainsi $\lim_{x\to2^-}f(x)=-1$.
**Étape 3 — Conclure et éliminer les distracteurs.**
Les limites à droite et à gauche sont finies mais différentes : $1\neq -1$. Donc $f$ n'a pas de limite en $2$ et n'est pas prolongeable par continuité en $2$. A est faux car la limite à gauche vaut $-1$ ; C est faux car $f$ n'est pas définie en $2$ ; D est faux car les deux limites à droite et à gauche existent.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas prolongeable par continuité en $2$, car ses limites à droite et à gauche sont différentes : $1$ et $-1$ ».`,
    r`**Étape 1 — Calculer la limite à gauche en $1$.**
Pour $x<1$, $f(x)=x^2$. La fonction carré est continue, donc $\lim_{x\to1^-}f(x)=1^2=1$. De plus, $f(1)=1^2=1$ par la première formule.
**Étape 2 — Calculer la limite à droite en $1$.**
Pour $x>1$, $f(x)=2x-1$, qui est une fonction affine continue. Donc $\lim_{x\to1^+}f(x)=2\times1-1=1$.
**Étape 3 — Comparer et conclure.**
Les limites à gauche et à droite en $1$ sont toutes deux égales à $1$, et $f(1)=1$. On a donc $\lim_{x\to1}f(x)=f(1)$ : la fonction $f$ est continue en $1$. Le changement de formule en $1$ ne crée pas de saut.

> **Conclusion.** La fonction $f$ est continue en $1$ : la réponse est « oui ».`,
    r`**Étape 1 — Déterminer l'ensemble de définition.**
$f(x)$ existe lorsque $x^2-4\ge0$, c'est-à-dire $(x-2)(x+2)\ge0$. Le trinôme est positif sur $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$ et négatif sur $]-2\,;\,2[$. La fonction est donc définie sur $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$.
**Étape 2 — Justifier la continuité.**
La fonction polynôme $x\mapsto x^2-4$ est continue sur $\mathbb{R}$ et positive sur cet ensemble. La racine carrée étant continue sur $\mathbb{R}_+$, la composée $f$ est continue sur $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$ tout entier.
**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle où $x^2-4\le0$, où $f$ n'est pas définie. B exclut les bornes $-2$ et $2$, où $f$ est pourtant définie et continue ($f(-2)=f(2)=0$). D est le domaine d'une fonction quotient, pas celui d'une racine.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-2]\,\cup\,[2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Condition d'existence d'une limite finie.**
Pour $x\neq1$, le dénominateur $x-1$ tend vers $0$ quand $x$ tend vers $1$, tandis que le numérateur $x^2+ax-3$ tend vers $1+a-3=a-2$.
**Étape 2 — Analyser les deux cas.**
Si $a\neq2$, le numérateur tend vers un réel non nul et le dénominateur vers $0$ : le quotient tend vers $\pm\infty$ et $f$ n'a pas de limite finie en $1$, donc pas de prolongement par continuité. Si $a=2$, alors $x^2+2x-3=(x-1)(x+3)$, donc pour $x\neq1$, $f(x)=x+3$ et $\lim_{x\to1}f(x)=1+3=4$.
**Étape 3 — Conclure.**
Le prolongement par continuité existe si et seulement si $a=2$ ; on pose alors $f(1)=4$.

> **Conclusion.** La fonction $f$ admet un prolongement par continuité en $1$ pour $a=\boxed{2}$.`,
    r`**Étape 1 — Remplacer $x$ par $g(x)$.**
Par définition de la composée, $(f\circ g)(x)=f(g(x))=(3x+1)^2-2(3x+1)$.
**Étape 2 — Développer et réduire.**
D'une part, $(3x+1)^2=9x^2+6x+1$. D'autre part, $-2(3x+1)=-6x-2$. En additionnant :
$$(f\circ g)(x)=9x^2+6x+1-6x-2=9x^2-1.$$
**Étape 3 — Vérifier et justifier la continuité.**
Pour $x=1$, $g(1)=4$ et $f(4)=16-8=8$, tandis que $9\times1^2-1=8$. Les fonctions $f$ et $g$ sont des polynômes, donc continues sur $\mathbb{R}$ ; leur composée $f\circ g$ est donc continue sur $\mathbb{R}$.

> **Conclusion.** On obtient $(f\circ g)(x)=\boxed{9x^2-1}$.`,
    r`**Étape 1 — Valider la proposition A.**
Sur $]-1\,;\,0[$ comme sur $]0\,;\,+\infty[$, la fonction $x\mapsto x+1$ est strictement positive et continue, donc $x\mapsto\sqrt{x+1}$ est continue ; le dénominateur $x$ ne s'y annule pas. Par quotient de fonctions continues, $f$ est continue sur chacun de ces intervalles, donc sur leur réunion. A est vraie.
**Étape 2 — Valider la proposition B.**
On écrit $x^2-6x+10=(x-3)^2+1\ge1>0$. La fonction $x\mapsto x^2-6x+10$ est un polynôme continu et strictement positif : la racine carrée d'une fonction continue positive est continue, ici sur $\mathbb{R}$. B est vraie.
**Étape 3 — Éliminer C et D.**
Pour $x>0$, $h(x)=1$ ; pour $x<0$, $h(x)=-1$. Les limites à droite et à gauche en $0$ diffèrent : $h$ n'est pas prolongeable par continuité en $0$. C est fausse. Enfin $k$ n'est pas définie en $0$, donc elle ne peut pas être continue en $0$ : D est fausse.

> **Conclusion.** La proposition A est vraie : « $f:x\mapsto \dfrac{\sqrt{x+1}}{x}$ est continue sur $]-1\,;\,0[\,\cup\,]0\,;\,+\infty[$ ». La proposition B est vraie : « $g:x\mapsto \sqrt{x^2-6x+10}$ est continue sur $\mathbb{R}$ ». Les propositions C et D sont fausses.`,
    r`**Étape 1 — Transformer le numérateur.**
Pour tout réel $x$, on dispose de l'identité $\cos x-1=-2\sin^2\left(\dfrac{x}{2}\right)$.
**Étape 2 — Simplifier pour $x\neq0$.**
En divisant par $x^2$, on obtient
$$f(x)=\frac{-2\sin^2\left(\frac{x}{2}\right)}{x^2}=-\frac12\left(\frac{\sin\left(\frac{x}{2}\right)}{\frac{x}{2}}\right)^2.$$
**Étape 3 — Passer à la limite en $0$.**
Quand $x$ tend vers $0$, le réel $u=\dfrac{x}{2}$ tend vers $0$ et $\dfrac{\sin u}{u}$ tend vers $1$. Donc $f(x)$ tend vers $-\dfrac12\times1^2=-\dfrac12$. En posant $f(0)=-\dfrac12$, on prolonge $f$ par continuité en $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Étudier la branche de droite.**
Pour $x>1$, on a $x\neq1$ et $x^2+2x-3=(x-1)(x+3)$, donc $f(x)=\dfrac{(x-1)(x+3)}{x-1}=x+3$. Ainsi $\lim_{x\to1^+}f(x)=1+3=4$.
**Étape 2 — Étudier la branche de gauche.**
Pour $x\le1$, $f(x)=x^2+ax+b$ est une fonction polynôme continue, donc $\lim_{x\to1^-}f(x)=f(1)=1+a+b$.
**Étape 3 — Traduire la continuité sur $\mathbb{R}$.**
La fonction est continue sur $]-\infty\,;\,1]$ et sur $]1\,;\,+\infty[$ (quotient dont le dénominateur ne s'annule pas). Elle est donc continue sur $\mathbb{R}$ si et seulement si elle est continue en $1$, c'est-à-dire $1+a+b=4$, soit $a+b=3$.

> **Conclusion.** Pour que $f$ soit continue sur $\mathbb{R}$, on doit avoir $a+b=\boxed{3}$.`,
    r`**Étape 1 — Valider la proposition B.**
Si $f$ est continue sur $\mathbb{R}$ et ne s'annule jamais, alors $f(x)\neq0$ pour tout réel $x$. La fonction $x\mapsto\dfrac{1}{f(x)}$ est définie sur $\mathbb{R}$ et c'est le quotient de deux fonctions continues dont le dénominateur ne s'annule pas : elle est continue sur $\mathbb{R}$. B est vraie.
**Étape 2 — Réfuter A et C.**
A est fausse : avec $f(x)=x$, continue sur $\mathbb{R}$, la fonction $x\mapsto\sqrt{x}$ n'est pas définie sur $\mathbb{R}$. C est fausse : la fonction valeur absolue est continue sur $\mathbb{R}$, donc par composition $x\mapsto\lvert f(x)\rvert$ est continue sur $\mathbb{R}$.
**Étape 3 — Réfuter D.**
D est fausse : si $f(x)=1$ et $g(x)=x$, toutes deux continues sur $\mathbb{R}$, alors $x\mapsto\dfrac1x$ n'est pas définie en $0$, donc pas continue sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition B : « Si $f$ est continue sur $\mathbb{R}$ et ne s'annule jamais, alors $x\mapsto \dfrac{1}{f(x)}$ est continue sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $x^2-1=(x-1)(x+1)$ pour tout réel $x$. En élevant au cube :
$$(x^2-1)^3=(x-1)^3(x+1)^3.$$
**Étape 2 — Simplifier par $(x-1)^3$.**
Pour $x\neq1$, on a $(x-1)^3\neq0$, donc
$$f(x)=\frac{(x-1)^3(x+1)^3-(x-1)^3}{(x-1)^3}=\frac{(x-1)^3\left[(x+1)^3-1\right]}{(x-1)^3}=(x+1)^3-1.$$
**Étape 3 — Développer et conclure.**
Or $(x+1)^3=x^3+3x^2+3x+1$, donc $P(x)=x^3+3x^2+3x$. Ce polynôme est continu sur $\mathbb{R}$ et $P(1)=1+3+3=7$ : en posant $f(1)=7$, on prolonge $f$ par continuité en $1$.

> **Conclusion.** L'expression développée et réduite est $\boxed{x^3+3x^2+3x}$.`,
    r`**Étape 1 — Justifier la continuité hors de $0$.**
Pour $x\neq0$, la fonction $x\mapsto\dfrac1x$ est continue sur $\mathbb{R}^*$ et la fonction sinus est continue sur $\mathbb{R}$ ; par composition, $x\mapsto\sin\left(\dfrac1x\right)$ est continue sur $\mathbb{R}^*$. En multipliant par $x$, continue sur $\mathbb{R}$, on obtient que $f$ est continue sur $\mathbb{R}^*$.
**Étape 2 — Encadrer $f(x)$ au voisinage de $0$.**
Pour tout $x\neq0$, on a $\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le1$, donc $\lvert f(x)\rvert=\lvert x\rvert\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le\lvert x\rvert$. Ainsi $-\lvert x\rvert\le f(x)\le\lvert x\rvert$.
**Étape 3 — Passer à la limite.**
Quand $x$ tend vers $0$, $\lvert x\rvert$ tend vers $0$. Par le théorème des gendarmes, $\lim_{x\to0}f(x)=0$. Or $f(0)=0$ par définition, donc $\lim_{x\to0}f(x)=f(0)$ : la fonction $f$ est continue en $0$.

> **Conclusion.** La fonction $f$ est continue en $0$ : la réponse est « oui ».`,
    r`**Étape 1 — Étudier les branches extrêmes.**
Pour $x<-1$, $x^2-1=(x-1)(x+1)$ et $x+1\neq0$, donc $f(x)=x-1$, continue sur $]-\infty\,;\,-1[$ et $\lim_{x\to-1^-}f(x)=-2$. Pour $x>1$, en multipliant par l'expression conjuguée :
$$f(x)=\frac{(\sqrt{x+3}-2)(\sqrt{x+3}+2)}{(x-1)(\sqrt{x+3}+2)}=\frac{x-1}{(x-1)(\sqrt{x+3}+2)}=\frac{1}{\sqrt{x+3}+2},$$
donc $\lim_{x\to1^+}f(x)=\dfrac{1}{2+2}=\dfrac14$.
**Étape 2 — Imposer la continuité en $-1$ et en $1$.**
Sur $[-1\,;\,1]$, $f(x)=ax^2+bx$ est continue. La continuité en $-1$ impose $f(-1)=a-b=\lim_{x\to-1^-}f(x)=-2$. La continuité en $1$ impose $f(1)=a+b=\lim_{x\to1^+}f(x)=\dfrac14$.
**Étape 3 — Résoudre le système.**
En additionnant : $2a=-2+\dfrac14=-\dfrac74$, d'où $a=-\dfrac78=-0{,}875$. On vérifie : $b=\dfrac14-a=\dfrac14+\dfrac78=\dfrac98$, et $a-b=-\dfrac78-\dfrac98=-2$.

> **Conclusion.** La valeur cherchée est $a=\boxed{-0.875}$.`,
    r`**Étape 1 — Calculer la limite à droite en $1$.**
Pour $x>1$, on a $x\neq1$ et $x^2-1=(x-1)(x+1)$, donc $f(x)=\dfrac{(x-1)(x+1)}{x-1}=x+1$. Ainsi $\lim_{x\to1^+}f(x)=1+1=2$.
**Étape 2 — Calculer la limite à gauche et la valeur en $1$.**
Pour $x\le1$, $f(x)=x^2+ax+b$ est un polynôme continu, donc $\lim_{x\to1^-}f(x)=f(1)=1+a+b$. La continuité en $1$ équivaut donc à $1+a+b=2$, c'est-à-dire $a+b=1$.
**Étape 3 — Analyser les propositions.**
$f$ est continue sur $]-\infty\,;\,1]$ et sur $]1\,;\,+\infty[$, donc continue sur $\mathbb{R}$ exactement lorsque $a+b=1$. A est vraie, et D aussi par contraposée. B est fausse : $a=1$, $b=0$ convient, mais $a=3$, $b=-2$ aussi, donc la condition n'est pas nécessaire. C est vraie car $a+b=3-2=1$.

> **Conclusion.** La proposition A est vraie : « $f$ est continue en $1$ si et seulement si $a+b=1$ ». La proposition C est vraie : « Pour $a=3$ et $b=-2$, $f$ est continue sur $\mathbb{R}$ ». La proposition D est vraie : « Si $a+b\neq 1$, alors $f$ n'est pas continue en $1$ ». La proposition B est fausse.`,
  ],
  "tle-continuite-methodes-s1": [
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue sur le segment $[a\,;\,b]$ et $k$ est compris entre $f(a)$ et $f(b)$ : les hypothèses du théorème des valeurs intermédiaires sont réunies.

**Étape 2 — Énoncer la conclusion.**
Le théorème affirme qu'il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=k$. L'existence est assurée, mais la présence d'autres solutions n'est pas exclue.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : la continuité n'entraîne pas la monotonie (penser à $x\mapsto x^2$ sur $[-1\,;\,1]$). C est fausse : l'unicité exige la stricte monotonie, pas seulement la continuité. D est fausse : une fonction continue non constante ne vaut pas $k$ partout.

> **Conclusion.** La bonne réponse est la proposition B : « il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=k$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $x^2-2=0$ équivaut à $x^2=2$, donc $x=\sqrt2$ ou $x=-\sqrt2$. La seule solution appartenant à $[0\,;\,2]$ est $\sqrt2$ : c'est la solution positive annoncée par le théorème des valeurs intermédiaires.

**Étape 2 — Encadrer la solution.**
On calcule $1{,}41^2=1{,}9881<2$ et $1{,}415^2=2{,}002225>2$. Ainsi $1{,}41<\sqrt2<1{,}415$ : le réel $\sqrt2$ est compris entre $1{,}41$ et $1{,}415$, donc son arrondi au centième est $1{,}41$.

**Étape 3 — Vérifier la cohérence.**
On a $f(1{,}41)=1{,}9881-2=-0{,}0119<0$ et $f(1{,}415)=0{,}002225>0$ : la racine est encadrée par deux valeurs de signes contraires, conformément au théorème.

> **Conclusion.** La solution positive est $\sqrt2$, dont l'arrondi au centième est $\boxed{1.41}$.`,
    r`**Étape 1 — Étudier $f$ sur $[-1\,;\,0]$.**
Pour $x\le0$, on a $f(x)=x-3$. Comme $x\le0$, il vient $f(x)\le-3<0$ : la fonction ne s'annule pas sur $[-1\,;\,0]$.

**Étape 2 — Étudier $f$ sur $]0\,;\,1]$.**
Pour $x>0$, on a $f(x)=x+3>3>0$ : la fonction ne s'annule pas non plus sur $]0\,;\,1]$. Finalement, $f(x)\neq0$ pour tout $x\in[-1\,;\,1]$.

**Étape 3 — Expliquer l'échec du théorème.**
Les valeurs aux bornes sont de signes contraires, mais $f$ n'est pas continue en $0$ : la limite à gauche vaut $-3=f(0)$ et la limite à droite vaut $3$. L'hypothèse de continuité sur tout le segment est donc indispensable.

> **Conclusion.** L'équation $f(x)=0$ n'admet aucune solution dans $[-1\,;\,1]$ : la réponse est « non ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de deux carrés : $x^2-4=(x-2)(x+2)$ pour tout réel $x$.

**Étape 2 — Simplifier pour $x\neq2$.**
Comme $x\neq2$, on peut diviser le numérateur et le dénominateur par $x-2\neq0$ :
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 3 — Interpréter le prolongement.**
La fonction $x\mapsto x+2$ est polynomiale, donc continue sur $\mathbb{R}$. En posant $f(2)=4$, on prolonge $f$ par continuité en $2$ : la valeur interdite $2$ est ainsi comblée.

> **Conclusion.** Pour $x\neq2$, $f(x)=\boxed{x+2}$.`,
    r`**Étape 1 — Vérifier la condition sur $k$.**
Ici $f(0)=1$ et $f(3)=5$. La valeur $k=7$ n'est pas comprise entre $1$ et $5$ : la condition du théorème sur $k$ n'est pas satisfaite.

**Étape 2 — Distinguer « ne pas conclure » et « impossible ».**
Le théorème ne permet pas d'affirmer l'existence d'une solution, mais il ne permet pas non plus de la nier : $f$ pourrait dépasser $7$ puis redescendre à $5$ en $3$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont fausses : le théorème ne s'applique pas. D est fausse : l'absence de solution n'est pas garantie. Seule C traduit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition C : « Le théorème des valeurs intermédiaires ne permet pas de conclure, car $7$ n'est pas compris entre $f(0)=1$ et $f(3)=5$ ».`,
    r`**Étape 1 — Tester la proposition A.**
La fonction $x\mapsto\dfrac{1}{x}$ n'est pas définie en $0$, or $0\in[-1\,;\,1]$ : elle n'est donc pas continue sur ce segment. A est fausse.

**Étape 2 — Tester la proposition B.**
Sur $[0\,;\,3]$, $x+1\ge1>0$. La fonction $x\mapsto\sqrt{x+1}$ est composée de deux fonctions continues, donc continue sur $[0\,;\,3]$. B est vraie.

**Étape 3 — Tester les propositions C et D.**
Pour C, le dénominateur $x-3$ s'annule en $3\in[2\,;\,4]$ : la fonction n'y est pas définie, donc pas continue sur $[2\,;\,4]$. C est fausse. Pour D, $x\mapsto x^3-2x+1$ est polynomiale, donc continue sur $\mathbb{R}$, en particulier sur $[-2\,;\,2]$. D est vraie.

> **Conclusion.** Les propositions B et D sont vraies : « $x\mapsto \sqrt{x+1}$ sur $[0\,;\,3]$ » et « $x\mapsto x^3-2x+1$ sur $[-2\,;\,2]$ ».`,
    r`**Étape 1 — Appliquer le théorème des valeurs intermédiaires.**
La fonction $f$ est polynomiale, donc continue sur le segment $[1{,}325\,;\,1{,}33]$. Or $f(1{,}325)\approx-0{,}024<0$ et $f(1{,}33)\approx0{,}01>0$. Comme $0$ est compris entre ces deux valeurs, le théorème des valeurs intermédiaires donne l'existence d'un réel $\alpha\in]1{,}325\,;\,1{,}33[$ tel que $f(\alpha)=0$.

**Étape 2 — Arrondir au centième.**
Tout réel $\alpha$ vérifiant $1{,}325<\alpha<1{,}33$ est plus proche de $1{,}33$ que de $1{,}32$ : en effet, $1{,}325$ est le milieu de $[1{,}32\,;\,1{,}33]$. Son arrondi au centième est donc $1{,}33$.

**Étape 3 — Vérification numérique.**
En calculant, $\alpha\approx1{,}3283$ : on a bien $f(1{,}328)\approx-0{,}002<0$ et $f(1{,}33)\approx0{,}0126>0$, ce qui confirme l'encadrement et l'arrondi.

> **Conclusion.** L'arrondi au centième de $\alpha$ est $\boxed{1.33}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f$ est continue sur le segment $[-2\,;\,3]$, qui est fermé et borné. Les valeurs aux bornes sont $f(-2)=4$ et $f(3)=-1$.

**Étape 2 — Situer $k=2$ entre les valeurs aux bornes.**
On a $-1<2<4$, c'est-à-dire $f(3)<2<f(-2)$. La valeur $k=2$ est bien comprise entre $f(-2)$ et $f(3)$.

**Étape 3 — Conclure par le théorème des valeurs intermédiaires.**
Le théorème garantit l'existence d'au moins un réel $c\in[-2\,;\,3]$ tel que $f(c)=2$. L'énoncé ne donne pas la monotonie de $f$ : le théorème n'assure pas l'unicité d'une telle solution.

> **Conclusion.** L'équation $f(x)=2$ admet au moins une solution dans $[-2\,;\,3]$ : la réponse est « oui ».`,
    r`**Étape 1 — Établir l'existence.**
$f$ est polynomiale, donc continue sur $[0\,;\,2]$. On a $f(0)=0$ et $f(2)=8+4=12$. Comme $0<2<12$, le TVI donne une solution $c\in]0\,;\,2[$ à $f(x)=2$.

**Étape 2 — Établir l'unicité.**
Pour tout $x\in[0\,;\,2]$, $f'(x)=3x^2+2>0$ : $f$ est strictement croissante. Ainsi l'équation $f(x)=2$ admet au plus une solution.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : le théorème donne l'existence, pas l'unicité. B est fausse : sans continuité, la monotonie ne garantit pas l'existence. C est fausse : le théorème n'annonce qu'au moins une solution.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est polynomiale, donc continue sur $[0\,;\,2]$, avec $f(0)=0<2<12=f(2)$ : le théorème des valeurs intermédiaires donne l'existence, et la stricte croissance de $f$ donne l'unicité. »`,
    r`**Étape 1 — Valider la proposition A.**
Pour $x=-1\le0$, on a $f(-1)=-1-1=-2$. Pour $x=1>0$, on a $f(1)=1+1=2$. La proposition A est vraie.

**Étape 2 — Étudier la continuité en $0$ et réfuter B.**
À gauche de $0$, $f(x)=x-1$ tend vers $-1=f(0)$ ; à droite, $f(x)=x+1$ tend vers $1$. Les limites à gauche et à droite diffèrent : $f$ n'est pas continue en $0$. B est fausse.

**Étape 3 — Réfuter C et valider D.**
Pour $x\le0$, $f(x)=x-1\le-1<0$ ; pour $x>0$, $f(x)=x+1>1>0$ : aucune valeur n'annule $f$, donc C est fausse. $f$ n'étant pas continue sur $[-1\,;\,1]$, le théorème des valeurs intermédiaires ne s'applique pas : D est vraie.

> **Conclusion.** Les propositions A et D sont vraies : « $f(-1)=-2$ et $f(1)=2$ » et « Le théorème des valeurs intermédiaires ne s'applique pas sur $[-1\,;\,1]$ car $f$ n'est pas continue sur $[-1\,;\,1]$ ».`,
    r`**Étape 1 — Condition nécessaire sur le numérateur.**
Si $f$ admet une limite finie $L$ quand $x$ tend vers $1$, alors $(x-1)f(x)=x^2+ax-3$ tend vers $0\times L=0$. En remplaçant $x$ par $1$, on obtient $1+a-3=0$, soit $a=2$.

**Étape 2 — Vérifier que $a=2$ convient.**
Pour $a=2$, le numérateur se factorise : $x^2+2x-3=(x-1)(x+3)$. Pour $x\neq1$,
$$f(x)=\frac{(x-1)(x+3)}{x-1}=x+3,$$
donc $\lim_{x\to1}f(x)=4$. En posant $f(1)=4$, la fonction prolongée est continue en $1$.

**Étape 3 — Justifier l'unicité du paramètre.**
Si $a\neq2$, le numérateur tend vers $a-2\neq0$ tandis que $x-1$ tend vers $0$ : le quotient n'admet pas de limite finie en $1$. Seule la valeur $a=2$ convient.

> **Conclusion.** La valeur du paramètre est $\boxed{2}$.`,
    r`**Étape 1 — Prouver l'existence.**
$f$ est continue sur le segment $[0\,;\,3]$. Or $f(0)=-2<1<4=f(3)$ : la valeur $k=1$ est comprise entre les valeurs aux bornes. Le théorème des valeurs intermédiaires garantit donc l'existence d'au moins un réel $c\in]0\,;\,3[$ tel que $f(c)=1$.

**Étape 2 — Prouver l'unicité.**
$f$ est strictement croissante sur $[0\,;\,3]$. Si $x<c$, alors $f(x)<f(c)=1$ ; si $x>c$, alors $f(x)>f(c)=1$. Aucun réel autre que $c$ ne peut donc être solution de $f(x)=1$.

**Étape 3 — Conclure.**
L'équation $f(x)=1$ admet une solution et une seule dans $[0\,;\,3]$.

> **Conclusion.** La réponse est « 1 » : l'équation admet exactement une solution dans $[0\,;\,3]$.`,
    r`**Étape 1 — Fonction auxiliaire.**
On pose $g(x)=f(x)-x$, continue sur $[0\,;\,1]$ ; $f(x)=x$ équivaut à $g(x)=0$.

**Étape 2 — Calculer les valeurs aux bornes.**
Comme $0\le f(x)\le1$, on a $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$.

**Étape 3 — Appliquer le théorème.**
Si $g(0)=0$ ou $g(1)=0$, c'est fini. Sinon $g(0)>0>g(1)$ et le TVI donne $c\in]0\,;\,1[$ tel que $g(c)=0$, soit $f(c)=c$.

**Étape 4 — Autres propositions.**
B est fausse : $g(0)$ ou $g(1)$ peut être nul. C est fausse : le TVI appliqué à $f$ donnerait $f(c)=0$, pas $f(c)=c$. D est fausse : les signes de $g$ aux bornes sont connus.

> **Conclusion.** La bonne réponse est la proposition A : « On pose $g(x)=f(x)-x$, continue sur $[0\,;\,1]$, avec $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$. Si $g(0)=0$ ou $g(1)=0$, c'est fini ; sinon $g(0)>0>g(1)$ et le TVI donne $c\in]0\,;\,1[$ tel que $g(c)=0$, donc $f(c)=c$. »`,
    r`**Étape 1 — Calculer les valeurs utiles.**
On a $f(-2)=-8+6+1=-1$, $f(-1)=-1+3+1=3$, $f(0)=1$, $f(1)=1-3+1=-1$ et $f(2)=8-6+1=3$.

**Étape 2 — Prouver l'existence de trois zéros.**
$f$ est polynomiale, donc continue. Sur $[-2\,;\,-1]$, $f(-2)<0<f(-1)$ donne un zéro $c_1\in]-2\,;\,-1[$. De même, $f(0)>0>f(1)$ donne $c_2\in]0\,;\,1[$ et $f(1)<0<f(2)$ donne $c_3\in]1\,;\,2[$. Ces trois zéros sont distincts.

**Étape 3 — Prouver qu'il n'y en a pas d'autres.**
On a $f'(x)=3x^2-3=3(x-1)(x+1)$. Ainsi $f$ est strictement croissante sur $[-2\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,2]$. Sur chacun de ces trois intervalles, $f$ est strictement monotone, donc l'équation $f(x)=0$ y admet au plus une solution. Au total, il y a exactement trois solutions.

> **Conclusion.** L'équation $f(x)=0$ admet exactement $\boxed{3}$ solutions dans $[-2\,;\,2]$.`,
    r`**Étape 1 — Valider la proposition A.**
Si $f(a)$ et $f(b)$ sont de signes contraires, $0$ est compris entre $f(a)$ et $f(b)$. Le TVI donne $c\in[a\,;\,b]$ tel que $f(c)=0$ ; comme $f(a)$ et $f(b)$ sont non nuls, $c\in]a\,;\,b[$. A est vraie.

**Étape 2 — Réfuter B et valider C.**
Avec $f(x)=x^2-1$ sur $[-2\,;\,2]$ : $f(-2)=f(2)=3$, donc $f(-2)f(2)>0$, pourtant $f(1)=f(-1)=0$. B est fausse et C est vraie.

**Étape 3 — Réfuter la proposition D.**
La non-continuité n'empêche pas un zéro : la fonction $f(0)=0$ et $f(x)=1$ pour $x\neq0$ sur $[-1\,;\,1]$ est discontinue en $0$ et s'annule en $0$. D est fausse.

> **Conclusion.** Les propositions A et C sont vraies : « Si $f(a)$ et $f(b)$ sont de signes contraires, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$ » et « Si $f(a)$ et $f(b)$ sont de même signe, l'équation $f(x)=0$ peut tout de même avoir des solutions dans $]a\,;\,b[$ ».`,
    r`**Étape 1 — Ce que le théorème permet d'affirmer.**
$f$ est continue sur $[0\,;\,2]$ et $f(0)=-1<0<1=f(2)$ : le théorème des valeurs intermédiaires garantit l'existence d'une solution à $f(x)=0$. Cela ne dit rien sur l'équation $f(x)=x$.

**Étape 2 — Étudier la fonction auxiliaire.**
Posons $g(x)=f(x)-x$, continue sur $[0\,;\,2]$. On a $g(0)=f(0)-0=-1<0$ et $g(2)=f(2)-2=1-2=-1<0$. Les deux valeurs aux bornes sont négatives : le théorème des valeurs intermédiaires ne donne aucune solution à $g(x)=0$.

**Étape 3 — Donner un contre-exemple.**
La fonction $f(x)=x-1$ est continue sur $[0\,;\,2]$, avec $f(0)=-1$ et $f(2)=1$. Or $f(x)=x$ équivaut à $x-1=x$, soit $-1=0$, ce qui est impossible. L'existence n'est donc pas garantie.

> **Conclusion.** L'équation $f(x)=x$ n'admet pas nécessairement de solution dans $[0\,;\,2]$ : la réponse est « non ».`,
    r`**Étape 1 — Construire $g$.**
$g(x)=f(x+1)-f(x)$ est définie et continue sur $[0\,;\,1]$, et $g(x)=0$ équivaut à $f(x+1)=f(x)$.

**Étape 2 — Calculer aux bornes.**
$g(0)=f(1)-f(0)$ et $g(1)=f(2)-f(1)=f(0)-f(1)=-g(0)$ puisque $f(2)=f(0)$.

**Étape 3 — Discuter.**
Si $g(0)=0$, $c=0$ convient. Sinon $g(1)=-g(0)$ est de signe opposé à $g(0)$ : le TVI donne $c\in]0\,;\,1[$ tel que $g(c)=0$, soit $f(c)=f(c+1)$.

**Étape 4 — Écarter A, B et D.**
A ne relie pas $c$ à $c+1$. B suppose à tort $g(0)<0<g(1)$, alors que $g(0)$ peut être nul ou positif. D utilise l'égalité fausse $g(0)=g(1)$.

> **Conclusion.** La bonne réponse est la proposition C : « On pose $g(x)=f(x+1)-f(x)$, continue sur $[0\,;\,1]$. Si $g(0)=0$, $c=0$ convient ; sinon $g(1)=f(0)-f(1)=-g(0)$, donc $g(0)$ et $g(1)$ sont de signes contraires et le théorème des valeurs intermédiaires donne $c\in]0\,;\,1[$ tel que $g(c)=0$. »`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\neq1$ et $x\ge0$,
$$f(x)=\frac{(\sqrt{x+3}-2)(\sqrt{x+3}+2)}{(x-1)(\sqrt{x+3}+2)}.$$
Au numérateur, on utilise $(a-b)(a+b)=a^2-b^2$ :
$$(\sqrt{x+3})^2-2^2=(x+3)-4=x-1.$$

**Étape 2 — Simplifier par $x-1$.**
Ainsi, pour $x\neq1$,
$$f(x)=\frac{x-1}{(x-1)(\sqrt{x+3}+2)}=\frac{1}{\sqrt{x+3}+2}.$$
Le dénominateur $\sqrt{x+3}+2$ est strictement positif, donc l'expression est bien définie.

**Étape 3 — Interpréter par la continuité.**
Quand $x$ tend vers $1$, l'expression simplifiée tend vers $\dfrac{1}{\sqrt4+2}=\dfrac14$. En posant $f(1)=\dfrac14$, on prolonge $f$ par continuité en $1$ : la fonction obtenue est continue sur $[0\,;\,+\infty[$.

> **Conclusion.** Pour $x\neq1$, $f(x)=\boxed{1/(\sqrt{x+3}+2)}$.`,
    r`**Étape 1 — Dresser le tableau de variations.**
$f'(x)=3x(x-2)$ s'annule en $0$ et $2$. Le signe de $f'$ donne : $f$ strictement croissante sur $[-1\,;\,0]$, strictement décroissante sur $[0\,;\,2]$, strictement croissante sur $[2\,;\,4]$. De plus $f(-1)=-3$, $f(0)=1$, $f(2)=-3$ et $f(4)=17$.

**Étape 2 — Dénombrer les solutions selon $k$.**
Sur chaque intervalle de stricte monotonie, le théorème des valeurs intermédiaires donne une unique solution pour $k$ compris entre les valeurs aux bornes. Ici, trois solutions distinctes correspondent exactement à $-3<k<1$ (une par intervalle $]-1\,;\,0[$, $]0\,;\,2[$, $]2\,;\,4[$). Pour $k=-3$ ou $k=1$, il n'y en a que deux ; pour $1<k\le17$, une seule ; au-delà, aucune.

**Étape 3 — Somme des entiers.**
Les entiers $k$ tels que $-3<k<1$ sont $-2$, $-1$ et $0$. Leur somme vaut $-2+(-1)+0=-3$.

> **Conclusion.** La somme cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Déterminer l'image de $[0\,;\,2]$.**
$f$ est dérivable sur $[0\,;\,2]$ et $f'(x)=\dfrac{1}{(x+2)^2}>0$ (après réduction au même dénominateur). Donc $f$ est strictement croissante, avec $f(0)=\dfrac32$ et $f(2)=\dfrac74$. Ainsi $f([0\,;\,2])=\left[\dfrac32\,;\,\dfrac74\right]\subset[0\,;\,2]$.

**Étape 2 — Existence du point fixe.**
Posons $g(x)=f(x)-x=\dfrac{3-x^2}{x+2}$. $g$ est continue sur $[0\,;\,2]$, $g(0)=\dfrac32>0$ et $g(2)=-\dfrac14<0$. Le TVI donne $\alpha\in]0\,;\,2[$ tel que $g(\alpha)=0$, soit $f(\alpha)=\alpha$.

**Étape 3 — Unicité et valeur de $\alpha$.**
On a $g'(x)=-1+\dfrac{1}{(x+2)^2}<0$ sur $[0\,;\,2]$ car $(x+2)^2\ge4$. Donc $g$ est strictement décroissante : $\alpha$ est unique. Enfin $g(\alpha)=0$ équivaut à $3-\alpha^2=0$, donc $\alpha=\sqrt3$ (car $\alpha>0$) et $\alpha^2=3$.

> **Conclusion.** On obtient $\alpha^2=\boxed{3}$.`,
  ],
  "tle-continuite-methodes-s2": [
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
$f$ est continue et strictement croissante sur $[0\,;\,2]$. Or $1$ est compris entre $f(0)=-1$ et $f(2)=3$.
**Étape 2 — Appliquer le théorème.**
D'après le théorème des valeurs intermédiaires, l'équation $f(x)=1$ admet au moins une solution dans $[0\,;\,2]$. Comme $f$ est strictement croissante, deux réels distincts ont des images distinctes : la solution est unique.
**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $1$ est bien compris entre $-1$ et $3$, la proposition B contredit l'unicité, la proposition D est fausse car les hypothèses suffisent à conclure.

> **Conclusion.** La bonne réponse est la proposition C : « Une unique solution ».`,
    r`**Étape 1 — Situer $5$ par rapport aux valeurs connues.**
On a $f(2)=4{,}5$ et $f(3)=8$. Comme $4{,}5<5<8$, le nombre $5$ est compris entre $f(2)$ et $f(3)$.
**Étape 2 — Appliquer le théorème sur $[2\,;\,3]$.**
$f$ est continue et strictement croissante sur $[2\,;\,3]$, donc l'équation $f(x)=5$ admet une unique solution $\alpha$ dans $[2\,;\,3]$. En particulier $2<\alpha<3$.
**Étape 3 — Conclure pour l'entier $n$.**
L'entier $n$ tel que $n<\alpha<n+1$ est donc $n=2$. On peut vérifier que $4{,}5$ est bien l'image de $2$ : la solution cherchée est bien comprise entre $2$ et $3$.

> **Conclusion.** L'entier cherché est $n=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème du cours.**
Si $f$ est continue et strictement monotone sur un intervalle $I$, alors pour toute valeur $k$ comprise entre les valeurs de $f$ aux bornes de $I$, l'équation $f(x)=k$ admet une unique solution dans $I$.
**Étape 2 — Expliquer les deux mots.**
L'existence de la solution vient du théorème des valeurs intermédiaires, qui utilise la continuité. L'unicité vient de la stricte monotonie : si $c<d$, alors $f(c)<f(d)$ pour une fonction strictement croissante, donc $c$ et $d$ ne peuvent pas avoir la même image.
**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=x^3+x-1$ sur $[0\,;\,1]$, $f$ est continue, $f'(x)=3x^2+1>0$ donc $f$ est strictement croissante, et $f(0)=-1<0<1=f(1)$ : l'équation $f(x)=0$ admet une unique solution dans $[0\,;\,1]$.

> **Conclusion.** L'équation $f(x)=k$ admet « une unique » solution dans $I$.`,
    r`**Étape 1 — Dériver un polynôme.**
$f(x)=x^3+2x-5$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+2$.
**Étape 2 — Étudier le signe de la dérivée.**
Pour tout réel $x$, $x^2\ge0$, donc $3x^2+2\ge2>0$. La dérivée est strictement positive sur $\mathbb{R}$.
**Étape 3 — Conclure sur la monotonie.**
Une fonction dont la dérivée est strictement positive sur un intervalle y est strictement croissante : $f$ est donc strictement croissante sur $\mathbb{R}$. Comme $f$ est continue et que $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$, l'équation $f(x)=0$ admet une unique solution réelle.

> **Conclusion.** On obtient $f'(x)=\boxed{3x^2+2}$.`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x)=x^2-2$ sur $[0\,;\,+\infty[$, on a $f'(x)=2x>0$ pour $x>0$. La fonction $f$ est donc strictement croissante sur $[0\,;\,+\infty[$.
**Étape 2 — Résoudre l'équation.**
L'équation $f(x)=0$ équivaut à $x^2=2$, soit $x=\sqrt2$ ou $x=-\sqrt2$. Seule la valeur $\sqrt2$ appartient à $[0\,;\,+\infty[$ : il y a une unique solution dans cet intervalle, ce qui confirme la proposition D.
**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $\sqrt2$ est solution ; la proposition B est fausse car $f$ est croissante et non décroissante ; la proposition C est fausse car $-\sqrt2$ n'appartient pas à $[0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition D : « La fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$, donc l'équation $f(x)=0$ admet une unique solution dans $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Montrer la stricte monotonie.**
$g(x)=x^3+x-10$ est dérivable sur $\mathbb{R}$ avec $g'(x)=3x^2+1>0$ pour tout réel $x$. Donc $g$ est strictement croissante sur $\mathbb{R}$.
**Étape 2 — Justifier l'existence et l'unicité.**
$g$ est continue sur $\mathbb{R}$, avec $\lim_{x\to-\infty}g(x)=-\infty$ et $\lim_{x\to+\infty}g(x)=+\infty$. D'après le théorème des valeurs intermédiaires, $g(x)=0$ admet au moins une solution ; la stricte croissance en assure l'unicité.
**Étape 3 — Trouver la solution.**
On calcule $g(2)=8+2-10=0$. La solution est donc $2$, et c'est la seule.

> **Conclusion.** L'unique solution de $g(x)=0$ est $\boxed{2}$.`,
    r`**Étape 1 — Examiner les propositions A, B et C.**
Sur $[0\,;\,+\infty[$, la fonction $x\mapsto x^2$ est strictement croissante (sa dérivée $2x$ est positive et ne s'annule qu'en $0$) : A est vraie. La fonction $x\mapsto x^3$ est strictement croissante sur $\mathbb{R}$ car $3x^2>0$ pour $x\ne0$ : B est vraie. Sur $]0\,;\,+\infty[$, $x\mapsto\dfrac1x$ est strictement décroissante car sa dérivée $-\dfrac{1}{x^2}$ est strictement négative : C est vraie.
**Étape 2 — Examiner la proposition D.**
Sur $[-1\,;\,1]$, la fonction $x\mapsto x^2$ décroît sur $[-1\,;\,0]$ puis croît sur $[0\,;\,1]$ : elle n'est pas monotone sur $[-1\,;\,1]$, donc D est fausse.
**Étape 3 — Conclure.**

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Dériver $f$.**
$f(x)=-2x^3+3x^2+1$ est dérivable sur $[0\,;\,1]$ et $f'(x)=-6x^2+6x=6x(1-x)$.
**Étape 2 — Étudier le signe de $f'(x)$.**
Sur $]0\,;\,1[$, on a $6x>0$ et $1-x>0$, donc $f'(x)>0$. Aux bornes, $f'(0)=f'(1)=0$.
**Étape 3 — Conclure sur la monotonie.**
Comme $f$ est continue sur $[0\,;\,1]$ et que sa dérivée est strictement positive sur $]0\,;\,1[$, $f$ est strictement croissante sur $[0\,;\,1]$. De plus $f(0)=1$ et $f(1)=2$ : pour tout $k\in[1\,;\,2]$, l'équation $f(x)=k$ admet donc une unique solution dans $[0\,;\,1]$.

> **Conclusion.** On obtient $f'(x)=\boxed{-6x^2+6x}$.`,
    r`**Étape 1 — Justifier l'existence et l'unicité.**
Soit $f(x)=x^3+x-3$. $f'(x)=3x^2+1>0$ pour tout réel $x$ : $f$ est strictement croissante sur $\mathbb{R}$. De plus $f$ est continue et $f(1)=-1<0$, $f(2)=7>0$ : l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et $\alpha\in]1\,;\,2[$.
**Étape 2 — Encadrer $\alpha$ plus finement.**
$f(1{,}21)=1{,}21^3+1{,}21-3\approx-0{,}018<0$ et $f(1{,}22)=1{,}22^3+1{,}22-3\approx0{,}036>0$. Donc $1{,}21<\alpha<1{,}22$.
**Étape 3 — Conclure pour l'arrondi.**
Comme $f$ est croissante, le signe de $f(x)$ donne la position de $x$ par rapport à $\alpha$ : $f(1{,}215)\approx0{,}009>0$, donc $\alpha<1{,}215$. Ainsi $\alpha\approx1{,}213$, qui s'arrondit au centième à $1{,}21$.

> **Conclusion.** L'arrondi au centième de $\alpha$ est $\boxed{1.21}$.`,
    r`**Étape 1 — Dériver $h$ et conclure sur ses variations.**
$h(x)=x^3+3x+1$ est dérivable sur $\mathbb{R}$ avec $h'(x)=3x^2+3=3(x^2+1)>0$ pour tout réel $x$. Donc $h$ est strictement croissante sur $\mathbb{R}$.
**Étape 2 — Étudier les limites aux bornes.**
On a $\lim_{x\to-\infty}h(x)=-\infty$ et $\lim_{x\to+\infty}h(x)=+\infty$. Par continuité et stricte croissance, $h(x)=0$ admet une unique solution réelle : la proposition A est vraie.
**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse car une fonction dont la dérivée est positive est croissante, pas décroissante. La proposition C est fausse : les limites aux bornes garantissent l'existence et la stricte croissance garantit l'unicité. La proposition D contredit l'unicité.

> **Conclusion.** La bonne réponse est la proposition A : « $h'(x)=3x^2+3>0$, $h$ strictement croissante sur $\mathbb{R}$ ; les limites aux bornes sont $-\infty$ et $+\infty$, donc $h(x)=0$ admet une unique solution dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$f$ est continue et strictement croissante sur $[0\,;\,2]$, avec $f(0)=-2$ et $f(2)=5$. Pour tout $k\in]-2\,;\,5[$, $k$ est compris entre les valeurs aux bornes : l'équation $f(x)=k$ admet une unique solution dans $[0\,;\,2]$ : A est vraie. Pour $k=5$, la stricte croissance donne $f(x)<f(2)$ pour $x<2$, donc l'unique solution de $f(x)=5$ est $x=2$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour tout $x\in[0\,;\,2]$, $f(x)\ge f(0)=-2>-3$ : l'équation $f(x)=-3$ n'a pas de solution, C est fausse. Enfin $1\in]-2\,;\,5[$ donne une solution unique et non deux : D est fausse.
**Étape 3 — Conclure.**

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Dériver $f$.**
$f(x)=x^3-3x^2+3x$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2-6x+3$.
**Étape 2 — Reconnaître une identité remarquable.**
$f'(x)=3(x^2-2x+1)=3(x-1)^2$.
**Étape 3 — Conclure sur la monotonie.**
Pour tout réel $x$, $3(x-1)^2\ge0$, avec égalité seulement en $x=1$. La dérivée est donc positive sur $\mathbb{R}$ et ne s'annule qu'en un point isolé : $f$ est strictement croissante sur $\mathbb{R}$. On peut vérifier que $f(0)=0$ et $f(2)=8-12+6=2$.

> **Conclusion.** On obtient $f'(x)=\boxed{3x^2-6x+3}$.`,
    r`**Étape 1 — Justifier l'existence et l'unicité.**
Soit $f(x)=x^3-x-1$. Sur $[1\,;\,2]$, $f'(x)=3x^2-1\ge3\times1-1=2>0$ : $f$ est strictement croissante sur $[1\,;\,2]$. De plus $f(1)=-1<0$ et $f(2)=5>0$. Par le théorème des valeurs intermédiaires, $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;\,2]$.
**Étape 2 — Encadrer $\alpha$.**
$f(1{,}32)=1{,}32^3-1{,}32-1\approx-0{,}020<0$ et $f(1{,}33)=1{,}33^3-1{,}33-1\approx0{,}023>0$. Donc $1{,}32<\alpha<1{,}33$.
**Étape 3 — Conclure.**
Comme $f$ est strictement croissante, $\alpha$ est l'unique réel de $[1\,;\,2]$ tel que $f(\alpha)=0$ ; l'encadrement montre que $\alpha\approx1{,}3247$ et que son arrondi au centième est $1{,}32$.

> **Conclusion.** L'arrondi au centième de $\alpha$ est $\boxed{1.32}$.`,
    r`**Étape 1 — Vérifier la continuité et les valeurs aux bornes.**
La fonction cosinus est continue sur $[0\,;\,3\pi]$, avec $f(0)=\cos0=1$ et $f(3\pi)=\cos(3\pi)=-1$. Le nombre $0$ est bien compris entre $f(3\pi)=-1$ et $f(0)=1$ : la proposition C est donc fausse.
**Étape 2 — Étudier la monotonie.**
Sur $[0\,;\,3\pi]$, la fonction cosinus est décroissante sur $[0\,;\,\pi]$, croissante sur $[\pi\,;\,2\pi]$, puis décroissante sur $[2\pi\,;\,3\pi]$. Elle n'est donc pas strictement monotone sur tout l'intervalle : la proposition B est vraie.
**Étape 3 — Écarter les autres propositions.**
La continuité n'est pas en cause, donc A est fausse. L'équation $\cos x=0$ admet trois solutions dans $[0\,;\,3\pi]$ : $\dfrac{\pi}{2}$, $\dfrac{3\pi}{2}$ et $\dfrac{5\pi}{2}$, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $f$ n'est pas strictement monotone sur $[0\,;\,3\pi]$ : elle change de sens de variation. ».`,
    r`**Étape 1 — Dériver et conclure sur la monotonie.**
$f(x)=x^3+x+1$ donne $f'(x)=3x^2+1$. Pour tout réel $x$, $x^2\ge0$, donc $f'(x)\ge1>0$ : la proposition A est vraie et $f$ est strictement croissante sur $\mathbb{R}$, donc la proposition B est vraie.
**Étape 2 — Étudier l'équation $f(x)=0$.**
$f$ est continue sur $\mathbb{R}$ et strictement croissante. Or $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$ : d'après le théorème des valeurs intermédiaires, $f(x)=0$ admet au moins une solution, et la stricte croissance en donne l'unicité. La proposition C est vraie et la proposition D est fausse.
**Étape 3 — Conclure.**

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Résoudre l'équation.**
Pour $x>0$, $f(x)=\dfrac52$ équivaut à $x+\dfrac1x=\dfrac52$, soit en multipliant par $2x$ : $2x^2+2=5x$, c'est-à-dire $2x^2-5x+2=0$. Le discriminant vaut $\Delta=25-16=9$, d'où $x=\dfrac{5-3}{4}=\dfrac12$ ou $x=\dfrac{5+3}{4}=2$.
**Étape 2 — Sélectionner la solution dans $[1\,;\,+\infty[$.**
La valeur $\dfrac12$ n'appartient pas à $[1\,;\,+\infty[$ ; la valeur $2$ y appartient. Comme $f$ est strictement croissante sur $[1\,;\,+\infty[$, l'équation $f(x)=\dfrac52$ y admet une unique solution : c'est $x=2$.
**Étape 3 — Vérifier.**
$f(2)=2+\dfrac12=\dfrac52$ : le résultat est correct.

> **Conclusion.** L'unique solution dans $[1\,;\,+\infty[$ est $\boxed{2}$.`,
    r`**Étape 1 — Dériver $f_m$.**
$f_m(x)=x^3+mx+1$ est dérivable sur $\mathbb{R}$ et $f_m'(x)=3x^2+m$.
**Étape 2 — Condition nécessaire.**
Si $m<0$, alors $f_m'(0)=m<0$ : par continuité de la dérivée, $f_m'$ est négative sur un voisinage de $0$, donc $f_m$ est strictement décroissante sur un intervalle contenant $0$. La fonction $f_m$ n'est alors pas strictement croissante sur $\mathbb{R}$.
**Étape 3 — Condition suffisante.**
Si $m\ge0$, alors $f_m'(x)=3x^2+m\ge0$ pour tout réel $x$, et $f_m'(x)=0$ seulement en $x=0$ lorsque $m=0$. La dérivée est positive et ne s'annule qu'en un point isolé : $f_m$ est strictement croissante sur $\mathbb{R}$.
**Étape 4 — Conclure.**
Les réels $m$ convenables sont les réels $m\ge0$ ; le plus petit d'entre eux est $0$.

> **Conclusion.** Le plus petit réel $m$ convenable est $\boxed{0}$.`,
    r`**Étape 1 — Ce que garantit le théorème.**
$f$ est continue et strictement croissante sur $[0\,;\,4]$, avec $f(0)=1$ et $f(4)=9$. Comme $1<5<9$, le théorème des valeurs intermédiaires assure l'existence d'une solution $\alpha$ à $f(x)=5$ dans $]0\,;\,4[$, et la stricte croissance en assure l'unicité. En revanche, le théorème ne donne pas la valeur de $\alpha$.
**Étape 2 — Chercher un contre-exemple.**
Considérons $g(x)=1+\dfrac{x^2}{2}$ sur $[0\,;\,4]$. $g$ est continue et strictement croissante, $g(0)=1$ et $g(4)=1+8=9$. Or $g(x)=5$ équivaut à $\dfrac{x^2}{2}=4$, soit $x=\sqrt8=2\sqrt2\approx2{,}83$ : ici $\alpha\ne2$.
**Étape 3 — Conclure.**
Il existe aussi des fonctions pour lesquelles $\alpha=2$ (par exemple $f(x)=1+2x$), mais les hypothèses ne permettent pas de l'affirmer : la réponse est non.

> **Conclusion.** On ne peut pas affirmer que $\alpha=2$ : la réponse est « non ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x)=x^3+x-1$ donne $f'(x)=3x^2+1>0$ pour tout réel $x$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$, et continue : l'équation $f(x)=0$ admet une unique solution réelle $\alpha$. Les propositions A et B sont fausses.
**Étape 2 — Encadrer $\alpha$.**
$f(0{,}68)=0{,}68^3+0{,}68-1\approx-0{,}0056<0$ et $f(0{,}69)=0{,}69^3+0{,}69-1\approx0{,}0185>0$. La stricte croissance de $f$ entraîne $0{,}68<\alpha<0{,}69$, ce qui exclut la proposition C.
**Étape 3 — Conclure.**
Seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est strictement croissante sur $\mathbb{R}$ et $0{,}68<\alpha<0{,}69$. ».`,
    r`**Étape 1 — Montrer que $f$ est strictement croissante.**
$f(x)=x^3+x^2+x+1$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+2x+1$. Le discriminant de ce trinôme vaut $\Delta=2^2-4\times3\times1=-8<0$ et son coefficient dominant $3$ est positif : $f'(x)>0$ pour tout réel $x$. Donc $f$ est strictement croissante sur $\mathbb{R}$.
**Étape 2 — Justifier l'existence et l'unicité.**
$f$ est continue sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$ : l'équation $f(x)=0$ admet au moins une solution, et la stricte croissance la rend unique.
**Étape 3 — Trouver la solution.**
On remarque que $f(-1)=-1+1-1+1=0$. L'unique solution réelle est donc $-1$. On peut aussi factoriser : $x^3+x^2+x+1=(x+1)(x^2+1)$, et $x^2+1>0$ pour tout réel $x$.

> **Conclusion.** L'unique solution réelle est $\boxed{-1}$.`,
  ],
  "tle-continuite-methodes-s3": [
    r`**Étape 1 — Décrire une étape de la méthode.**
On pose $m=\dfrac{a+b}{2}$, le milieu de l'intervalle $[a\,;\,b]$. On calcule $f(m)$, puis on compare le signe de $f(m)$ à celui de $f(a)$ et de $f(b)$.
**Étape 2 — Choisir le demi-intervalle.**
Comme $f(a)$ et $f(b)$ sont de signes contraires, l'un des deux demi-intervalles $[a\,;\,m]$ ou $[m\,;\,b]$ a ses images aux bornes de signes contraires : si $f(a)$ et $f(m)$ sont de signes contraires, on garde $[a\,;\,m]$, sinon on garde $[m\,;\,b]$. Si $f(m)=0$, alors $m$ est une solution exacte et on s'arrête.
**Étape 3 — Écarter les distracteurs.**
La proposition A mélange les valeurs de $f$ sans partager l'intervalle ; la proposition C utilise la dérivée, inutile ici ; la proposition D est fausse car le demi-intervalle conservé dépend du signe de $f(m)$ et non d'un choix systématique.

> **Conclusion.** La bonne réponse est la proposition B : « On partage l'intervalle en deux en son milieu et on conserve le demi-intervalle où $f$ change de signe. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3+x-1$ est un polynôme, donc continue sur $[0\,;\,1]$. On a $f(0)=-1<0$ et $f(1)=1+1-1=1>0$ : il y a bien changement de signe sur $[0\,;\,1]$.
**Étape 2 — Calculer le milieu.**
À la première étape, les bornes sont $a=0$ et $b=1$, donc $m=\dfrac{a+b}{2}=\dfrac{0+1}{2}=0{,}5$.
**Étape 3 — Vérifier la suite de l'algorithme.**
On calcule $f(0{,}5)=0{,}5^3+0{,}5-1=0{,}125+0{,}5-1=-0{,}375<0$. Comme $f(0{,}5)$ et $f(1)$ sont de signes contraires, le nouvel intervalle est $[0{,}5\,;\,1]$, ce qui confirme que $0{,}5$ est bien le premier milieu testé.

> **Conclusion.** Le milieu calculé à la première étape est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la règle de conservation.**
À chaque étape de la dichotomie, on conserve le demi-intervalle dont les images aux bornes sont de signes contraires, car c'est celui qui contient la solution.
**Étape 2 — Appliquer avec $m=2$.**
On a $f(0)=-1<0$ et $f(2)=3>0$ : la fonction change de signe sur $[0\,;\,2]$, donc la solution se trouve dans $[0\,;\,2]$. En revanche, $f(2)=3>0$ et $f(4)=5>0$ sont de même signe : le demi-intervalle $[2\,;\,4]$ ne contient pas la solution.
**Étape 3 — Conclure.**
Le nouvel intervalle contenant la solution est donc $[0\,;\,2]$ et non $[2\,;\,4]$ : la réponse est non.

> **Conclusion.** Le nouvel intervalle est $[0\,;\,2]$ et non $[2\,;\,4]$ : la réponse est « non ».`,
    r`**Étape 1 — Longueur initiale.**
L'intervalle de départ est $[0\,;\,1]$, dont la longueur est $1-0=1$.
**Étape 2 — Effet d'une étape.**
Chaque étape partage l'intervalle courant en deux parties égales et on n'en conserve qu'une : la longueur est donc divisée par $2$ à chaque étape.
**Étape 3 — Après $n$ étapes.**
La longueur vaut $L_n=\dfrac{1}{2^n}$, ce qui s'écrit aussi $L_n=2^{-n}$. Cette formule générale redonne bien $L_0=1$ pour $n=0$.
**Étape 4 — Vérifier sur des exemples.**
Pour $n=1$, $L_1=\dfrac12=0{,}5$ ; pour $n=3$, $L_3=\dfrac18=0{,}125$, ce qui correspond à l'intervalle $[0{,}625\,;\,0{,}75]$ obtenu après trois étapes pour $f(x)=x^3+x-1$.

> **Conclusion.** La longueur de l'intervalle après $n$ étapes est $\boxed{1/2^n}$.`,
    r`**Étape 1 — Calculer $f$ au milieu.**
Sur $[1\,;\,2]$, le milieu est $m=\dfrac{1+2}{2}=1{,}5$ et $f(1{,}5)=1{,}5^2-2=2{,}25-2=0{,}25>0$.
**Étape 2 — Comparer les signes aux bornes.**
D'une part $f(1)=1-2=-1<0$ et $f(1{,}5)=0{,}25>0$ : $f$ change de signe sur $[1\,;\,1{,}5]$. D'autre part $f(1{,}5)=0{,}25>0$ et $f(2)=2>0$ : $f$ ne change pas de signe sur $[1{,}5\,;\,2]$. On conserve donc $[1\,;\,1{,}5]$, qui contient $\sqrt2\approx1{,}414$.
**Étape 3 — Écarter les distracteurs.**
La proposition B est le demi-intervalle où $f$ garde le même signe ; la proposition C est l'intervalle de départ ; la proposition D est un intervalle centré sur $1{,}5$ qui ne provient pas de la méthode.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,1{,}5]$ ».`,
    r`**Étape 1 — État de l'intervalle.**
Après la première étape, l'intervalle de travail est $[0{,}5\,;\,1]$, de longueur $0{,}5$.
**Étape 2 — Calculer le nouveau milieu.**
Le milieu de $[0{,}5\,;\,1]$ est $m=\dfrac{0{,}5+1}{2}=\dfrac{1{,}5}{2}=0{,}75$.
**Étape 3 — Vérifier le signe.**
On calcule $f(0{,}75)=0{,}75^3+0{,}75-1=0{,}421875-0{,}25=0{,}171875>0$. Comme $f(0{,}5)=-0{,}375<0$, le changement de signe se fait sur $[0{,}5\,;\,0{,}75]$ : la valeur $0{,}75$ est bien le milieu calculé à la deuxième étape.

> **Conclusion.** Le milieu calculé à la deuxième étape est $\boxed{0.75}$.`,
    r`**Étape 1 — Justifier les propositions A et B.**
La méthode de dichotomie repose sur le théorème des valeurs intermédiaires : il faut une fonction continue sur $[a\,;\,b]$ qui change de signe entre $a$ et $b$. À chaque étape, on remplace l'intervalle par l'un de ses deux demi-intervalles de même longueur : la longueur est donc divisée par $2$, ce qui rend A et B vraies.
**Étape 2 — Justifier les propositions C et D.**
Après $n$ étapes, la longueur vaut $\dfrac{b-a}{2^n}$ et non $\dfrac{b-a}{n}$ : la proposition C est fausse. Si $f(m)=0$, alors $m$ est une solution exacte de $f(x)=0$ et l'algorithme peut s'arrêter : la proposition D est vraie.
**Étape 3 — Conclure.**

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier les bornes.**
La deuxième étape de la dichotomie porte sur l'intervalle $[1\,;\,1{,}5]$ obtenu après la première étape.
**Étape 2 — Calculer le milieu.**
On a $m=\dfrac{1+1{,}5}{2}=\dfrac{2{,}5}{2}=1{,}25=\dfrac54$.
**Étape 3 — Vérifier la cohérence.**
On calcule $f(1{,}25)=1{,}25^2-2=1{,}5625-2=-0{,}4375<0$ et $f(1{,}5)=0{,}25>0$ : après cette deuxième étape, l'intervalle devient $[1{,}25\,;\,1{,}5]$, qui contient toujours $\sqrt2\approx1{,}414$.

> **Conclusion.** Le milieu de la deuxième étape est $\boxed{5/4}$.`,
    r`**Étape 1 — Première étape.**
On a $f(0)=-1<0$ et $f(1)=1>0$. Le milieu est $m_1=0{,}5$ et $f(0{,}5)=-0{,}375<0$, donc le nouvel intervalle est $[0{,}5\,;\,1]$.
**Étape 2 — Deuxième étape.**
Le milieu de $[0{,}5\,;\,1]$ est $m_2=0{,}75$ et $f(0{,}75)=0{,}75^3+0{,}75-1=0{,}171875>0$. Comme $f(0{,}5)<0$, on conserve $[0{,}5\,;\,0{,}75]$.
**Étape 3 — Troisième étape.**
Le milieu de $[0{,}5\,;\,0{,}75]$ est $m_3=\dfrac{0{,}5+0{,}75}{2}=0{,}625$. On calcule $f(0{,}625)=0{,}625^3+0{,}625-1\approx-0{,}1309<0$. Comme $f(0{,}75)>0$, le nouvel intervalle est $[0{,}625\,;\,0{,}75]$, de borne inférieure $0{,}625$.

> **Conclusion.** La borne inférieure de l'intervalle après trois étapes est $\boxed{0.625}$.`,
    r`**Étape 1 — Condition sur le nombre d'étapes.**
Après $n$ étapes, la longueur de l'intervalle est $\dfrac{1}{2^n}$. Pour garantir une précision de $10^{-2}$, on veut $\dfrac{1}{2^n}\le10^{-2}$, ce qui équivaut à $2^n\ge100$.
**Étape 2 — Trouver le plus petit entier $n$.**
On calcule $2^6=64<100$ et $2^7=128\ge100$. Le plus petit entier convenable est donc $n=7$.
**Étape 3 — Écarter les distracteurs.**
La proposition A propose $6$ étapes : or $2^6=64<100$, donc la précision n'est pas garantie. La proposition C propose $9$ étapes : cela fonctionne, mais ce n'est pas le minimum. La proposition D confond la division répétée par $2$ avec une division par $100$.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ étapes, car $2^6=64<100\le128=2^7$ ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
Par construction, l'intervalle obtenu à chaque étape contient la solution $\alpha$ : la proposition A est vraie. Après trois étapes, sa longueur est $\dfrac{1}{2^3}=\dfrac18$ : la proposition B est vraie.
**Étape 2 — Justifier la proposition C.**
Pour $f(x)=x^3+x-1$, on calcule $f(0{,}625)=0{,}625^3+0{,}625-1\approx-0{,}1309<0$ et $f(0{,}75)=0{,}75^3+0{,}75-1=0{,}171875>0$ : la proposition C est vraie.
**Étape 3 — Justifier la proposition D.**
Le milieu $0{,}6875$ est la valeur qui sera testée à l'étape suivante ; son signe sert seulement à choisir le demi-intervalle. La solution vaut $\alpha\approx0{,}6823$, elle n'est pas égale à $0{,}6875$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier les bornes.**
La troisième étape de la dichotomie porte sur l'intervalle $[0{,}5\,;\,0{,}75]$ obtenu après deux étapes.
**Étape 2 — Calculer le milieu.**
On a $m=\dfrac{0{,}5+0{,}75}{2}=\dfrac{1{,}25}{2}=0{,}625=\dfrac58$.
**Étape 3 — Vérifier avec le signe.**
On calcule $f(0{,}625)\approx-0{,}1309<0$ et $f(0{,}75)\approx0{,}1719>0$ : après cette troisième étape, l'intervalle devient $[0{,}625\,;\,0{,}75]$, ce qui est bien cohérent avec le milieu calculé.

> **Conclusion.** Le milieu de la troisième étape est $\boxed{5/8}$.`,
    r`**Étape 1 — Rappel de l'état de l'intervalle.**
Après trois étapes, l'intervalle obtenu est $[0{,}625\,;\,0{,}75]$, de longueur $\dfrac18=0{,}125$.
**Étape 2 — Calculer le milieu de la quatrième étape.**
On a $m=\dfrac{0{,}625+0{,}75}{2}=0{,}6875$. On calcule alors $f(0{,}6875)=0{,}6875^3+0{,}6875-1\approx0{,}01245>0$.
**Étape 3 — Déterminer le nouvel intervalle.**
Comme $f(0{,}625)\approx-0{,}1309<0$ et $f(0{,}6875)>0$, la fonction change de signe sur $[0{,}625\,;\,0{,}6875]$. La borne supérieure de l'intervalle après quatre étapes est donc $0{,}6875$.

> **Conclusion.** La borne supérieure de l'intervalle après quatre étapes est $\boxed{0.6875}$.`,
    r`**Étape 1 — Longueur après $n$ étapes.**
Sur $[0\,;\,1]$, la longueur de l'intervalle après $n$ étapes est $L_n=\dfrac{1}{2^n}$. On veut $L_n\le10^{-2}$, c'est-à-dire $2^n\ge100$.
**Étape 2 — Déterminer le nombre d'étapes.**
On a $2^6=64<100$ et $2^7=128\ge100$. Le plus petit entier $n$ tel que $2^n\ge100$ est donc $n=7$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est fausse car $2^6=64<100$ : avec $6$ étapes la largeur vaut $\dfrac{1}{64}>10^{-2}$. La proposition B confond le nombre d'étapes avec le dénominateur $100$. La proposition C est fausse car $2^7=128\ge100$ montre que $7$ étapes suffisent déjà.

> **Conclusion.** La bonne réponse est la proposition D : « Il faut $7$ étapes car après $n$ étapes la longueur vaut $\dfrac{1}{2^n}$ et $2^6=64<100\le128=2^7$. ».`,
    r`**Étape 1 — Justifier la proposition A.**
$f$ est continue et strictement croissante sur $[0\,;\,1]$, avec $f(0)=-2<0$ et $f(1)=3>0$. D'après le théorème des valeurs intermédiaires, l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $[0\,;\,1]$. Comme $f(0)\ne0$ et $f(1)\ne0$, on a même $\alpha\in]0\,;\,1[$ : A est vraie.
**Étape 2 — Justifier les propositions B et C.**
Le milieu de $[0\,;\,1]$ est $m=\dfrac{0+1}{2}=0{,}5$ : B est vraie. Si $f(0{,}5)>0$, alors $f(0)<0<f(0{,}5)$ : le changement de signe a lieu sur $[0\,;\,0{,}5]$, donc $\alpha\in]0\,;\,0{,}5[$ : C est vraie.
**Étape 3 — Justifier la proposition D.**
Après $n$ étapes, la longueur de l'intervalle est $\dfrac{1}{2^n}$ et non $\dfrac1n$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Condition sur le nombre d'étapes.**
La longueur de l'intervalle après $n$ étapes de dichotomie sur $[0\,;\,1]$ est $\dfrac{1}{2^n}$. On veut $\dfrac{1}{2^n}\le10^{-6}$, ce qui équivaut à $2^n\ge10^6$.
**Étape 2 — Encadrer $n$.**
On sait que $2^{10}=1024$, donc $2^{20}=(2^{10})^2=1\,048\,576\ge10^6$. En revanche, $2^{19}=\dfrac{1\,048\,576}{2}=524\,288<10^6$.
**Étape 3 — Conclure.**
Le plus petit entier $n$ tel que $2^n\ge10^6$ est donc $n=20$. Avec $20$ étapes, la largeur finale est inférieure à $10^{-6}$.

> **Conclusion.** Il faut au minimum $\boxed{20}$ étapes.`,
    r`**Étape 1 — Situation de $\alpha$ et de $m_n$.**
Par construction, la solution $\alpha$ appartient à l'intervalle $[a_n\,;\,b_n]$. Le réel $m_n=\dfrac{a_n+b_n}{2}$ est le milieu de cet intervalle, donc $\alpha$ et $m_n$ appartiennent tous deux à $[a_n\,;\,b_n]$.
**Étape 2 — Majorer la distance.**
Deux points d'un intervalle de longueur $L$ sont distants d'au plus $L$. Ici $L=b_n-a_n=\dfrac{1}{2^n}$ et $m_n$ est le centre de l'intervalle : on obtient donc $|\alpha-m_n|\le\dfrac{b_n-a_n}{2}=\dfrac{1}{2^{n+1}}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est fausse car l'égalité n'a aucune raison d'être vérifiée pour tout $n$. La proposition C est fausse dès que $n$ est assez grand, car $\dfrac1n>\dfrac{1}{2^{n+1}}$. La proposition D est fausse : si $\alpha$ est très proche de $m_n$, la distance est strictement inférieure à $\dfrac{1}{2^{n+1}}$.

> **Conclusion.** La bonne réponse est la proposition B : « $|\alpha-m_n|\le\dfrac{1}{2^{n+1}}$. ».`,
    r`**Étape 1 — Règle de conservation.**
À chaque étape, on conserve le demi-intervalle aux bornes duquel $f$ change de signe, car c'est celui qui contient la solution.
**Étape 2 — Appliquer avec $m=0{,}5$.**
On a $f(0{,}5)=-0{,}2<0$ et $f(1)=2>0$ : la fonction change de signe sur $[0{,}5\,;\,1]$, donc la solution se trouve dans ce demi-intervalle. Sur $[0\,;\,0{,}5]$, on a $f(0)=-1<0$ et $f(0{,}5)=-0{,}2<0$, de même signe : ce demi-intervalle est écarté.
**Étape 3 — Conclure.**
Le nouvel intervalle contenant la solution est bien $[0{,}5\,;\,1]$ : la réponse est oui.

> **Conclusion.** Le nouvel intervalle est $[0{,}5\,;\,1]$ : la réponse est « oui ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x)=x^3+3x-1$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+3=3(x^2+1)>0$ pour tout réel $x$. Donc $f$ est strictement croissante sur $\mathbb{R}$ : la proposition A est fausse.
**Étape 2 — Localiser $\alpha$.**
On calcule $f(0{,}3)=0{,}3^3+3\times0{,}3-1=0{,}027+0{,}9-1=-0{,}073<0$ et $f(0{,}4)=0{,}4^3+3\times0{,}4-1=0{,}064+1{,}2-1=0{,}264>0$.
**Étape 3 — Conclure.**
Comme $f$ est strictement croissante, l'encadrement $f(0{,}3)<0<f(0{,}4)$ entraîne $0{,}3<\alpha<0{,}4$. Les propositions B et D sont donc fausses, et seule la proposition C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est strictement croissante sur $\mathbb{R}$ et $0{,}3<\alpha<0{,}4$. ».`,
    r`**Étape 1 — Première étape.**
On a $f(0)=-1<0$ et $f(1)=3>0$. Le milieu est $m_1=0{,}5$ et $f(0{,}5)=0{,}125+1{,}5-1=0{,}625>0$, donc l'intervalle devient $[0\,;\,0{,}5]$.
**Étape 2 — Deuxième et troisième étapes.**
Le milieu de $[0\,;\,0{,}5]$ est $m_2=0{,}25$ et $f(0{,}25)=0{,}015625+0{,}75-1=-0{,}234375<0$ : l'intervalle devient $[0{,}25\,;\,0{,}5]$. Puis $m_3=0{,}375$ et $f(0{,}375)=0{,}375^3+3\times0{,}375-1\approx0{,}1777>0$ : l'intervalle devient $[0{,}25\,;\,0{,}375]$.
**Étape 3 — Quatrième étape.**
On a $m_4=\dfrac{0{,}25+0{,}375}{2}=0{,}3125$ et $f(0{,}3125)=0{,}3125^3+3\times0{,}3125-1\approx-0{,}032<0$. Comme $f(0{,}375)>0$, l'intervalle final est $[0{,}3125\,;\,0{,}375]$, donc sa borne supérieure vaut $b=0{,}375$.

> **Conclusion.** La borne supérieure cherchée est $\boxed{0.375}$.`,
  ],
  "tle-continuite-newton-s0": [
    r`**Étape 1 — Idée géométrique.**
Autour de $x_n$, on approche la courbe de $f$ par sa tangente au point $A_n\bigl(x_n\,;\,f(x_n)\bigr)$. Cette droite a pour équation $y=f(x_n)+f'(x_n)(x-x_n)$.
**Étape 2 — Intersection avec l'axe des abscisses.**
On cherche le point où cette tangente coupe l'axe des abscisses, c'est-à-dire où $y=0$. Si $f'(x_n)\ne0$, on obtient $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$, qui est l'approximation suivante de la racine.
**Étape 3 — Écarter les distracteurs.**
La sécante passant par deux points correspond à la méthode de la sécante ; la droite verticale $x=x_n$ ne coupe pas l'axe des abscisses ; la droite horizontale $y=f(x_n)$ ne le coupe que si $f(x_n)=0$, cas où l'on a déjà une racine exacte.

> **Conclusion.** La bonne réponse est la proposition A : « la tangente à la courbe au point d'abscisse $x_n$ ».`,
    r`**Étape 1 — Calculer $f(x_0)$ et $f'(x_0)$.**
On a $f(x)=x^2-2$, donc $f'(x)=2x$. Pour $x_0=1$ : $f(1)=1-2=-1$ et $f'(1)=2$.
**Étape 2 — Appliquer la formule de Newton.**
$x_1=x_0-\dfrac{f(x_0)}{f'(x_0)}=1-\dfrac{-1}{2}=1+\dfrac12=\dfrac32=1{,}5$.
**Étape 3 — Interpréter géométriquement.**
La tangente en $(1\,;\,-1)$ a pour équation $y=-1+2(x-1)=2x-3$ ; elle coupe l'axe des abscisses en $x=\dfrac32$, ce qui correspond bien à $x_1$.

> **Conclusion.** On obtient $x_1=\boxed{1.5}$.`,
    r`**Étape 1 — Nature de la tangente.**
Si $f'(x_n)=0$, la tangente au point d'abscisse $x_n$ est horizontale : son équation est $y=f(x_n)$.
**Étape 2 — Intersection avec l'axe des abscisses.**
L'axe des abscisses a pour équation $y=0$. Une droite horizontale d'équation $y=f(x_n)$ coupe cet axe uniquement si $f(x_n)=0$. Or, dans la méthode de Newton, on suppose $f(x_n)\ne0$ et $f'(x_n)=0$ : la tangente ne coupe pas l'axe des abscisses.
**Étape 3 — Conséquence.**
La formule $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$ n'est pas définie et l'itération s'arrête : la réponse est non.

> **Conclusion.** La tangente horizontale ne coupe pas l'axe des abscisses : la réponse est « non ».`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x)=x^2-2$ est dérivable sur $\mathbb{R}$ et $f'(x)=2x$.
**Étape 2 — Appliquer la formule de Newton.**
Pour $x_n\ne0$, $x_{n+1}=x_n-\dfrac{x_n^2-2}{2x_n}$. En notant $x$ la valeur de $x_n$, on obtient $x_{n+1}=x-\dfrac{x^2-2}{2x}$.
**Étape 3 — Vérifier.**
En remplaçant $x$ par $1$, on retrouve $1-\dfrac{-1}{2}=\dfrac32$. On peut aussi écrire $x-\dfrac{x^2-2}{2x}=\dfrac12\left(x+\dfrac2x\right)$.

> **Conclusion.** On obtient $x_{n+1}=\boxed{x-(x^2-2)/(2x)}$.`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(1)=1-2=-1$ et $f'(x)=2x$, donc $f'(1)=2$.
**Étape 2 — Écrire l'équation de la tangente.**
$y=f(1)+f'(1)(x-1)=-1+2(x-1)=-1+2x-2=2x-3$.
**Étape 3 — Écarter les distracteurs.**
$y=x-2$ est la droite passant par $(1\,;\,-1)$ de pente $1$ ; $y=2x-1$ a la bonne pente mais ne passe pas par $(1\,;\,-1)$ ; $y=-2x+1$ utilise la pente $-f'(1)$.

> **Conclusion.** La bonne réponse est la proposition C : « $y=2x-3$ ».`,
    r`**Étape 1 — Calculer $f(x_0)$ et $f'(x_0)$.**
Pour $x_0=\dfrac32$ : $f(x_0)=\dfrac94-2=\dfrac14$ et $f'(x_0)=2\times\dfrac32=3$.
**Étape 2 — Appliquer la formule de Newton.**
$x_1=x_0-\dfrac{f(x_0)}{f'(x_0)}=\dfrac32-\dfrac{1/4}{3}=\dfrac32-\dfrac1{12}=\dfrac{18-1}{12}=\dfrac{17}{12}$.
**Étape 3 — Arrondir.**
$\dfrac{17}{12}=1{,}416\,666\ldots$, donc l'arrondi à $10^{-3}$ près est $1{,}417$.

> **Conclusion.** On obtient $x_1\approx\boxed{1.417}$.`,
    r`**Étape 1 — Vérifier $x_1$.**
On a $f(x)=x^2-2$ et $f'(x)=2x$. Pour $x_0=1$ : $x_1=1-\dfrac{-1}{2}=\dfrac32$. La proposition A est vraie et la proposition C est fausse.
**Étape 2 — Vérifier $x_2$.**
Pour $x_1=\dfrac32$ : $f(x_1)=\dfrac94-2=\dfrac14$ et $f'(x_1)=3$, donc $x_2=\dfrac32-\dfrac{1/4}{3}=\dfrac32-\dfrac1{12}=\dfrac{17}{12}$. La proposition B est vraie et la proposition D est fausse.
**Étape 3 — Conclure.**

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=4-5=-1$ et $f'(x)=2x$, donc $f'(2)=4$.
**Étape 2 — Équation de la tangente.**
$y=f(2)+f'(2)(x-2)=-1+4(x-2)=-1+4x-8=4x-9$.
**Étape 3 — Intersection avec l'axe des abscisses.**
On résout $4x-9=0$, soit $x=\dfrac94$. On retrouve ainsi $x_1=2-\dfrac{-1}{4}=\dfrac94$.
**Étape 4 — Vérifier.**
La tangente passe bien par le point $(2\,;\,-1)$ : pour $x=2$, $y=4\times2-9=-1=f(2)$. Son intersection avec l'axe des abscisses est donc l'approximation de Newton $x_1=\dfrac94=2{,}25$.

> **Conclusion.** L'abscisse cherchée est $\boxed{9/4}$.`,
    r`**Étape 1 — Première itération.**
On a $f(x)=x^3-2$ et $f'(x)=3x^2$. Pour $x_0=2$ : $f(2)=6$ et $f'(2)=12$, donc $x_1=2-\dfrac{6}{12}=2-\dfrac12=\dfrac32$.
**Étape 2 — Deuxième itération.**
$f\left(\dfrac32\right)=\dfrac{27}{8}-2=\dfrac{11}{8}$ et $f'\left(\dfrac32\right)=3\times\dfrac94=\dfrac{27}{4}$. Donc $x_2=\dfrac32-\dfrac{11/8}{27/4}=\dfrac32-\dfrac{11}{54}=\dfrac{81-11}{54}=\dfrac{35}{27}$.
**Étape 3 — Arrondir.**
$\dfrac{35}{27}=1{,}296\,296\ldots$, d'où l'arrondi à $10^{-3}$ près : $1{,}296$.

> **Conclusion.** On obtient $x_2\approx\boxed{1.296}$.`,
    r`**Étape 1 — Écrire l'équation $y=0$.**
La tangente a pour équation $y=f(x_n)+f'(x_n)(x-x_n)$. Elle coupe l'axe des abscisses lorsque $f(x_n)+f'(x_n)(x_{n+1}-x_n)=0$.
**Étape 2 — Isoler $x_{n+1}$.**
Comme $f'(x_n)\ne0$, on divise par $f'(x_n)$ : $x_{n+1}-x_n=-\dfrac{f(x_n)}{f'(x_n)}$, soit $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise un signe $+$ au lieu du signe $-$ ; la proposition C oublie le terme $x_n$ ; la proposition D inverse le quotient en $\dfrac{f'(x_n)}{f(x_n)}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $x_0=2$ : $f(2)=2$ et $f'(2)=4$, donc $x_1=2-\dfrac{2}{4}=\dfrac32$ : A est vraie. Pour $x_0=1$ : $f(1)=-1$ et $f'(1)=2$, donc $x_1=1-\dfrac{-1}{2}=\dfrac32$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
La tangente en $x_0=2$ a pour équation $y=f(2)+f'(2)(x-2)=2+4(x-2)=4x-6$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La méthode de Newton ne converge pas toujours : si $x_0$ est mal choisi ou si $f'(x_n)$ s'annule, la suite peut ne pas converger. La proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $f(3)$ et $f'(3)$.**
On a $f(3)=9-2=7$ et $f'(x)=2x$, donc $f'(3)=6$.
**Étape 2 — Écrire l'équation de la tangente.**
$y=f(3)+f'(3)(x-3)=7+6(x-3)=7+6x-18=6x-11$.
**Étape 3 — Contrôler.**
Pour $x=3$, on retrouve $y=7=f(3)$ : la tangente passe bien par le point de la courbe d'abscisse $3$.
**Étape 4 — Interpréter.**
Le coefficient $6$ est la pente de la tangente, c'est-à-dire $f'(3)$. L'ordonnée à l'origine se retrouve aussi par $f(3)-3f'(3)=7-18=-11$.

> **Conclusion.** L'équation de la tangente est $\boxed{6x-11}$.`,
    r`**Étape 1 — Première itération.**
Pour $x_0=\dfrac32$ : $f\left(\dfrac32\right)=\dfrac{27}{8}-2=\dfrac{11}{8}$ et $f'\left(\dfrac32\right)=\dfrac{27}{4}$, donc $x_1=\dfrac32-\dfrac{11/8}{27/4}=\dfrac32-\dfrac{11}{54}=\dfrac{35}{27}$.
**Étape 2 — Deuxième itération.**
Pour $x_1=\dfrac{35}{27}$ : $f(x_1)=\dfrac{42875}{19683}-\dfrac{39366}{19683}=\dfrac{3509}{19683}$ et $f'(x_1)=3x_1^2=\dfrac{3675}{729}=\dfrac{1225}{243}$. Donc $x_2=\dfrac{35}{27}-\dfrac{3509/19683}{1225/243}=\dfrac{35}{27}-\dfrac{3509}{99225}=\dfrac{128625-3509}{99225}=\dfrac{125116}{99225}$.
**Étape 3 — Arrondir.**
$x_2\approx1{,}260934$, d'où $x_2\approx1{,}261$ à $10^{-3}$ près.

> **Conclusion.** On obtient $x_2\approx\boxed{1.261}$.`,
    r`**Étape 1 — Calculer $x_1$ et $x_2$.**
Pour $x_0=1$ : $x_1=1-\dfrac{-1}{2}=\dfrac32$. Puis $x_2=\dfrac32-\dfrac{1/4}{3}=\dfrac32-\dfrac1{12}=\dfrac{17}{12}$.
**Étape 2 — Comparer à $\sqrt2$.**
On a $\sqrt2\approx1{,}4142$, $x_0=1$, $x_1=1{,}5$ et $x_2=\dfrac{17}{12}\approx1{,}4167$. Ainsi $x_0<\sqrt2<x_2<x_1$.
**Étape 3 — Écarter les distracteurs.**
La proposition B propose un ordre faux puisque $x_2>\sqrt2$ ; la proposition C inverse $x_1$ et $x_2$ ; la proposition D est fausse car la suite converge vers $\sqrt2$, comme le montre l'encadrement $x_0<\sqrt2<x_2<x_1$.

> **Conclusion.** La bonne réponse est la proposition A : « $x_1=\dfrac32$ et $x_2=\dfrac{17}{12}$, avec $x_0<\sqrt2<x_2<x_1$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $x_0=2$ : $f(2)=2$, $f'(2)=4$, donc $x_1=2-\dfrac{2}{4}=\dfrac32$ : A est vraie. L'équation de la tangente en $A_0$ est $y=f(2)+f'(2)(x-2)=2+4(x-2)=4x-6$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Pour $x_1=\dfrac32$ : $f(x_1)=\dfrac14$ et $f'(x_1)=3$, donc $x_2=\dfrac32-\dfrac{1/4}{3}=\dfrac32-\dfrac1{12}=\dfrac{17}{12}$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
On a $x_1=\dfrac32$, $x_2=\dfrac{17}{12}\approx1{,}4167$ et $x_3=\dfrac{577}{408}\approx1{,}4142$ : la suite est décroissante à partir de $x_0=2$, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $x_1$.**
Pour $x_0=3$ : $f(3)=9-2=7$ et $f'(3)=6$, donc $x_1=3-\dfrac76=\dfrac{11}{6}$.
**Étape 2 — Vérifier $x_2$.**
Pour $x_1=\dfrac{11}{6}$ : $f(x_1)=\dfrac{121}{36}-2=\dfrac{49}{36}$ et $f'(x_1)=\dfrac{11}{3}$, donc $x_2=\dfrac{11}{6}-\dfrac{49/36}{11/3}=\dfrac{11}{6}-\dfrac{49}{132}=\dfrac{242-49}{132}=\dfrac{193}{132}$.
**Étape 3 — Comparer à $\sqrt2$.**
On a $\dfrac{193}{132}\approx1{,}462$ et $\sqrt2\approx1{,}414$, donc $x_2>\sqrt2$ : la valeur $x_2$ est supérieure à $\sqrt2$.

> **Conclusion.** On a $x_2=\dfrac{193}{132}>\sqrt2$ : la valeur $x_2$ est supérieure à $\sqrt2$.`,
    r`**Étape 1 — Première itération.**
On a $f(x)=x^3+x-1$ et $f'(x)=3x^2+1$. Pour $x_0=1$ : $f(1)=1$ et $f'(1)=4$, donc $x_1=1-\dfrac14=\dfrac34=0{,}75$.
**Étape 2 — Deuxième itération.**
$f(0{,}75)=0{,}75^3+0{,}75-1=0{,}421875-0{,}25=0{,}171875$ et $f'(0{,}75)=3\times0{,}5625+1=2{,}6875$. Donc $x_2=0{,}75-\dfrac{0{,}171875}{2{,}6875}=0{,}75-0{,}063953\ldots\approx0{,}686047$.
**Étape 3 — Arrondir.**
L'arrondi à $10^{-3}$ près de $x_2$ est $0{,}686$.

> **Conclusion.** On obtient $x_2\approx\boxed{0.686}$.`,
    r`**Étape 1 — Appliquer la relation de récurrence.**
On a $e_3\approx0{,}35\,e_2^2$ avec $e_2\approx2{,}5\times10^{-3}$. Donc $e_2^2\approx6{,}25\times10^{-6}$ et $e_3\approx0{,}35\times6{,}25\times10^{-6}\approx2{,}19\times10^{-6}$.
**Étape 2 — Interpréter.**
L'erreur est élevée au carré puis multipliée par $0{,}35$ : $e_3$ est de l'ordre de $2{,}2\times10^{-6}$, ce qui correspond au doublement du nombre de décimales exactes.
**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à une erreur divisée par $4$ ; la proposition B oublie d'élever $e_2$ au carré ; la proposition D utilise un coefficient $1$ au lieu de $0{,}35$.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}2\times10^{-6}$ ».`,
    r`**Étape 1 — Vérifier l'équation de la tangente.**
Pour $x_1=\dfrac32$ : $f(x_1)=\dfrac94-2=\dfrac14$ et $f'(x_1)=3$. La tangente a pour équation $y=\dfrac14+3\left(x-\dfrac32\right)=3x-\dfrac{17}{4}$.
**Étape 2 — Intersection avec l'axe des abscisses.**
On résout $3x-\dfrac{17}{4}=0$, soit $x=\dfrac{17}{12}$. Ainsi $x_2=\dfrac{17}{12}\approx1{,}4167$.
**Étape 3 — Comparer à $\sqrt2$.**
Comme $\sqrt2\approx1{,}4142$, on a $x_2>\sqrt2$ : la proposition B est vraie et A est fausse. C est faux car $3\times\dfrac43-\dfrac{17}{4}=\dfrac{16}{4}-\dfrac{17}{4}\ne0$. D est faux car $f'\left(\dfrac32\right)=3\ne0$ et la tangente n'est pas horizontale.

> **Conclusion.** La bonne réponse est la proposition B : « Elle coupe l'axe des abscisses en $x_2=\dfrac{17}{12}$ et $x_2>\sqrt2$. ».`,
    r`**Étape 1 — Calculer les premiers itérés.**
$x_0=1$ ; $x_1=\dfrac32=1{,}5$ ; $x_2=\dfrac{17}{12}\approx1{,}416\,667$ ; $x_3=\dfrac{577}{408}\approx1{,}414\,216$ ; $x_4=\dfrac{665\,857}{470\,832}\approx1{,}414\,213\,562$.
**Étape 2 — Estimer les erreurs.**
On a $\sqrt2\approx1{,}414\,213\,562\,373$. Pour $x_3$ : $\lvert x_3-\sqrt2\rvert\approx2{,}1\times10^{-6}$, qui n'est pas inférieur à $10^{-6}$.
**Étape 3 — Conclure pour $x_4$.**
Pour $x_4$ : $\lvert x_4-\sqrt2\rvert\approx1{,}6\times10^{-12}<10^{-6}$. Le plus petit entier $n$ convenable est donc $n=4$.

> **Conclusion.** Il faut au minimum $\boxed{4}$ itérations.`,
  ],
  "tle-continuite-newton-s1": [
    r`**Étape 1 — Calculer $\varphi'(x)$.**
On a $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$. En dérivant le quotient, $\left(\dfrac{f}{f'}\right)'=\dfrac{f'^2-ff''}{f'^2}$. Donc $\varphi'(x)=1-\dfrac{f'^2-ff''}{f'^2}=\dfrac{f(x)f''(x)}{(f'(x))^2}$.
**Étape 2 — Évaluer en $\alpha$.**
Comme $f(\alpha)=0$ et $f'(\alpha)\ne0$, on obtient $\varphi'(\alpha)=\dfrac{f(\alpha)f''(\alpha)}{(f'(\alpha))^2}=0$.
**Étape 3 — Conséquence.**
On a aussi $\varphi(\alpha)=\alpha-\dfrac{0}{f'(\alpha)}=\alpha$ : le point fixe est super-attractif et la convergence est quadratique. Les autres propositions sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $\varphi'(\alpha)=0$ ».`,
    r`**Étape 1 — Calculer les dérivées.**
On a $f(x)=x^2-2$, donc $f'(x)=2x$ et $f''(x)=2$.
**Étape 2 — Évaluer en $\alpha=\sqrt2$.**
$f'(\sqrt2)=2\sqrt2$ et $f''(\sqrt2)=2$.
**Étape 3 — Calculer $C$.**
$C=\dfrac{f''(\alpha)}{2f'(\alpha)}=\dfrac{2}{2\times2\sqrt2}=\dfrac{1}{2\sqrt2}=\dfrac{\sqrt2}{4}\approx0{,}3536$. L'arrondi à $10^{-3}$ près est donc $0{,}354$.
**Étape 4 — Interpréter.**
Ce coefficient mesure la difficulté locale du problème : quand l'erreur $e_n$ est assez petite, l'erreur suivante vaut environ $0{,}354\,e_n^2$, donc le nombre de décimales exactes double à chaque itération.

> **Conclusion.** On obtient $C\approx\boxed{0.354}$.`,
    r`**Étape 1 — Développement de $\varphi$ au voisinage de $\alpha$.**
Puisque $\varphi(\alpha)=\alpha$, le développement de Taylor donne $\varphi(x)=\alpha+\varphi'(\alpha)(x-\alpha)+O\bigl((x-\alpha)^2\bigr)$.
**Étape 2 — Utiliser $\varphi'(\alpha)=0$.**
Le terme linéaire disparaît : $\varphi(x)-\alpha=O\bigl((x-\alpha)^2\bigr)$. Ainsi l'erreur $e_{n+1}=x_{n+1}-\alpha$ est de l'ordre du carré de l'erreur $e_n=x_n-\alpha$.
**Étape 3 — Nommer le phénomène.**
On dit que la convergence est quadratique, ou d'ordre $2$ : le nombre de décimales exactes double à chaque itération.

> **Conclusion.** La convergence est dite « quadratique ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x)=x^3-2$, donc $f'(x)=3x^2$.
**Étape 2 — Remplacer dans $\varphi$.**
$\varphi(x)=x-\dfrac{f(x)}{f'(x)}=x-\dfrac{x^3-2}{3x^2}$.
**Étape 3 — Vérifier sur un exemple.**
Pour $x=2$ : $\varphi(2)=2-\dfrac{8-2}{12}=2-\dfrac12=\dfrac32$, ce qui est bien $x_1$ obtenu au premier exercice.
**Étape 4 — Préciser le domaine.**
La formule est valable pour $x\ne0$ ; en $x=0$, on a $f'(0)=0$ et l'itération de Newton n'est pas définie.

> **Conclusion.** On obtient $\varphi(x)=\boxed{x-(x^3-2)/(3x^2)}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x)=x^2-2$, donc $f'(x)=2x$.
**Étape 2 — Remplacer dans $\varphi$.**
Pour $x\ne0$, $\varphi(x)=x-\dfrac{x^2-2}{2x}=\dfrac{2x^2-x^2+2}{2x}=\dfrac{x^2+2}{2x}=\dfrac12\left(x+\dfrac2x\right)$.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise un signe moins au lieu du signe plus ; la proposition B oublie le facteur $\dfrac12$ ; la proposition D omet la division par $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}\left(x+\dfrac{2}{x}\right)$ ».`,
    r`**Étape 1 — Calculer $f(1)$, $f'(1)$ et $f''(1)$.**
On a $f(x)=x^2-2$, $f'(x)=2x$ et $f''(x)=2$. Donc $f(1)=-1$, $f'(1)=2$ et $f''(1)=2$.
**Étape 2 — Appliquer la formule.**
$\varphi'(1)=\dfrac{f(1)f''(1)}{(f'(1))^2}=\dfrac{-1\times2}{4}=-\dfrac12=-0{,}5$.
**Étape 3 — Vérifier avec la forme simplifiée.**
$\varphi(x)=\dfrac12\left(x+\dfrac2x\right)$ donne $\varphi'(x)=\dfrac12\left(1-\dfrac{2}{x^2}\right)$, donc $\varphi'(1)=\dfrac12(1-2)=-\dfrac12$.

> **Conclusion.** On obtient $\varphi'(1)=\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\varphi(\alpha)=\alpha-\dfrac{f(\alpha)}{f'(\alpha)}=\alpha$ : A est vraie. En dérivant le quotient, $\varphi'(x)=1-\dfrac{f'^2-ff''}{f'^2}=\dfrac{f(x)f''(x)}{(f'(x))^2}$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\varphi'(\alpha)=\dfrac{f(\alpha)f''(\alpha)}{(f'(\alpha))^2}=0$ puisque $f(\alpha)=0$ et $f'(\alpha)\ne0$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La formule propose $\dfrac{f'(x)f''(x)}{(f(x))^2}$ : le numérateur et le dénominateur sont inversés par rapport à la formule correcte, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer les dérivées.**
On a $f(x)=x^3-2$, donc $f'(x)=3x^2$ et $f''(x)=6x$.
**Étape 2 — Appliquer la formule.**
$\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}=\dfrac{(x^3-2)\times6x}{9x^4}=\dfrac{6x^4-12x}{9x^4}=\dfrac{2(x^3-2)}{3x^3}$.
**Étape 3 — Contrôler en $x=2$.**
La formule simplifiée donne $\dfrac{2(8-2)}{3\times8}=\dfrac{12}{24}=\dfrac12$. Directement : $f(2)=6$, $f''(2)=12$, $f'(2)=12$, donc $\dfrac{6\times12}{144}=\dfrac12$.

> **Conclusion.** On obtient $\varphi'(x)=\boxed{2(x^3-2)/(3x^3)}$.`,
    r`**Étape 1 — Calculer $C$.**
$C=\dfrac{1}{2\sqrt2}=\dfrac{\sqrt2}{4}\approx0{,}3536$.
**Étape 2 — Élever $e_n$ au carré.**
Pour $e_n=10^{-2}$, on a $e_n^2=10^{-4}$. Donc $e_{n+1}\approx0{,}3536\times10^{-4}=3{,}536\times10^{-5}$.
**Étape 3 — Identifier $k$.**
On écrit $e_{n+1}\approx k\times10^{-5}$ avec $k\approx3{,}536$, qui s'arrondit à $10^{-1}$ près à $3{,}5$.
**Étape 4 — Vérifier.**
Pour $e_n=10^{-2}$, l'erreur $e_n$ a deux décimales exactes ; $e_{n+1}\approx3{,}5\times10^{-5}$ en a environ quatre ou cinq, ce qui illustre le doublement des décimales exactes.

> **Conclusion.** On obtient $k\approx\boxed{3.5}$.`,
    r`**Étape 1 — Calculer $e_1^2$.**
$e_1\approx8{,}6\times10^{-2}$, donc $e_1^2\approx(8{,}6)^2\times10^{-4}=73{,}96\times10^{-4}=7{,}396\times10^{-3}$.
**Étape 2 — Former le rapport.**
$\dfrac{e_2}{e_1^2}\approx\dfrac{2{,}5\times10^{-3}}{7{,}396\times10^{-3}}\approx0{,}338$.
**Étape 3 — Interpréter.**
Ce rapport est proche de $C=\dfrac{f''(\sqrt2)}{2f'(\sqrt2)}=\dfrac{1}{2\sqrt2}\approx0{,}35$, ce qui confirme la relation $e_2\approx C\,e_1^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}35$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\varphi(\alpha)=\alpha-\dfrac{f(\alpha)}{f'(\alpha)}=\alpha$ : A est vraie. De plus $\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$, donc $\varphi'(\alpha)=0$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Comme $\varphi(\alpha)=\alpha$ et $\varphi'(\alpha)=0$, le développement de Taylor donne $\varphi(x)-\alpha=O\bigl((x-\alpha)^2\bigr)$. Ainsi $e_{n+1}\approx C\,e_n^2$ : la convergence est quadratique au voisinage de $\alpha$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
L'erreur vérifie $e_{n+1}\approx C\,e_n^2$ et non $C\,e_n$ : la proposition D oublie le carré, elle est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $f'$ et $f''$.**
On a $f(x)=x^2-2$, donc $f'(x)=2x$ et $f''(x)=2$.
**Étape 2 — Évaluer en $\alpha=\sqrt2$.**
$f'(\sqrt2)=2\sqrt2$ et $f''(\sqrt2)=2$.
**Étape 3 — Calculer $C$ et simplifier.**
$C=\dfrac{f''(\alpha)}{2f'(\alpha)}=\dfrac{2}{2\times2\sqrt2}=\dfrac{1}{2\sqrt2}$. En multipliant numérateur et dénominateur par $\sqrt2$, on obtient $C=\dfrac{\sqrt2}{4}$.

> **Conclusion.** Le coefficient exact est $C=\boxed{\sqrt{2}/4}$.`,
    r`**Étape 1 — Calculer les dérivées.**
On a $f(x)=x^3-2$, donc $f'(x)=3x^2$ et $f''(x)=6x$.
**Étape 2 — Simplifier $C$.**
$C=\dfrac{f''(\alpha)}{2f'(\alpha)}=\dfrac{6\alpha}{2\times3\alpha^2}=\dfrac{6\alpha}{6\alpha^2}=\dfrac{1}{\alpha}$.
**Étape 3 — Calculer numériquement.**
Comme $\alpha=\sqrt[3]{2}=2^{1/3}\approx1{,}2599$, on a $C=2^{-1/3}\approx0{,}7937$. L'arrondi à $10^{-3}$ près est $0{,}794$.

> **Conclusion.** On obtient $C\approx\boxed{0.794}$.`,
    r`**Étape 1 — Rappeler les premiers itérés.**
$x_1=\dfrac32=1{,}5$ ; $x_2=\dfrac{17}{12}\approx1{,}416\,667$ ; $x_3=\dfrac{577}{408}\approx1{,}414\,216$.
**Étape 2 — Comparer à $\sqrt2$.**
$\sqrt2\approx1{,}414\,214$. Les erreurs sont donc $e_1\approx8{,}6\times10^{-2}$, $e_2\approx2{,}5\times10^{-3}$ et $e_3\approx2{,}1\times10^{-6}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est vraie. La proposition B est fausse car $e_3$ n'est pas de l'ordre de $10^{-3}$. La proposition C décale les indices. La proposition D attribue à $e_2$ et $e_3$ les valeurs de $e_3$ et $e_4$.

> **Conclusion.** La bonne réponse est la proposition A : « $e_2\approx2{,}5\times10^{-3}$ et $e_3\approx2{,}1\times10^{-6}$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En dérivant $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$, on obtient $\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$ : A est vraie. En $\alpha$, $f(\alpha)=0$ et $f'(\alpha)\ne0$, donc $\varphi'(\alpha)=0$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Le développement de Taylor en $\alpha$ donne $\varphi(\alpha+h)=\alpha+\dfrac{\varphi''(\alpha)}{2}h^2+O(h^3)$, avec $\dfrac{\varphi''(\alpha)}{2}=\dfrac{f''(\alpha)}{2f'(\alpha)}$. Donc $x_{n+1}-\alpha\approx\dfrac{f''(\alpha)}{2f'(\alpha)}(x_n-\alpha)^2$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La convergence quadratique est locale : elle n'est garantie que si $x_0$ est assez proche de $\alpha$. La proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer les dérivées.**
On a $f(x)=x^3-x-1$, donc $f'(x)=3x^2-1$ et $f''(x)=6x$.
**Étape 2 — Évaluer en $\alpha\approx1{,}3247$.**
$f'(\alpha)\approx3\times1{,}7549-1=4{,}2646$ et $f''(\alpha)\approx6\times1{,}3247=7{,}9483$.
**Étape 3 — Calculer $C$.**
$C=\dfrac{f''(\alpha)}{2f'(\alpha)}\approx\dfrac{7{,}9483}{2\times4{,}2646}=\dfrac{7{,}9483}{8{,}5293}\approx0{,}9319$. L'arrondi au centième est $0{,}93$.

> **Conclusion.** On obtient $C\approx\boxed{0.93}$.`,
    r`**Étape 1 — Élever $e_3$ au carré.**
$e_3\approx2{,}1\times10^{-6}$, donc $e_3^2\approx(2{,}1)^2\times10^{-12}=4{,}41\times10^{-12}$.
**Étape 2 — Multiplier par $0{,}354$.**
$e_4\approx0{,}354\times4{,}41\times10^{-12}\approx1{,}56\times10^{-12}$.
**Étape 3 — Écarter les distracteurs.**
La valeur la plus proche est $1{,}6\times10^{-12}$ (proposition A). La proposition B oublie un facteur $2$ environ, la proposition C oublie le coefficient $0{,}354$, la proposition D est de l'ordre de $e_3/1000$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}6\times10^{-12}$ ».`,
    r`**Étape 1 — Calculer $e_5$.**
On a $e_5\approx0{,}354\,e_4^2$ avec $e_4\approx1{,}6\times10^{-12}$. Donc $e_4^2\approx2{,}56\times10^{-24}$ et $e_5\approx0{,}354\times2{,}56\times10^{-24}\approx9{,}1\times10^{-25}$.
**Étape 2 — Comparer à $10^{-15}$.**
On a $9{,}1\times10^{-25}<10^{-15}$ : l'erreur $e_5$ est très largement inférieure au seuil demandé.
**Étape 3 — Conclure.**
Une itération supplémentaire suffit donc : la réponse est oui.

> **Conclusion.** L'erreur $e_5$ est inférieure à $10^{-15}$ : la réponse est « oui ».`,
    r`**Étape 1 — Dérivée de $\varphi$.**
En dérivant $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$, on obtient $\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$.
**Étape 2 — Erreur après une itération.**
Comme $\varphi(\alpha)=\alpha$ et $\varphi'(\alpha)=0$, le développement de Taylor donne $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$, où $e_n=x_n-\alpha$.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise une erreur linéaire $e_n$ au lieu de $e_n^2$ ; la proposition C donne une dérivée fausse ; la proposition D est fausse car $\varphi'(\alpha)=0$ et la convergence est quadratique.

> **Conclusion.** La bonne réponse est la proposition B : « $\varphi'(x)=\dfrac{f(x)f''(x)}{(f'(x))^2}$ et $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$. ».`,
    r`**Étape 1 — Première itération.**
On a $f(2)=8-4-5=-1$ et $f'(x)=3x^2-2$, donc $f'(2)=10$. Ainsi $x_1=2-\dfrac{-1}{10}=2{,}1$.
**Étape 2 — Deuxième itération.**
$f(2{,}1)=2{,}1^3-2\times2{,}1-5=9{,}261-4{,}2-5=0{,}061$ et $f'(2{,}1)=3\times2{,}1^2-2=3\times4{,}41-2=11{,}23$. Donc $x_2=2{,}1-\dfrac{0{,}061}{11{,}23}\approx2{,}1-0{,}0054319=2{,}0945681$.
**Étape 3 — Arrondir.**
L'arrondi à $10^{-4}$ près de $x_2$ est $2{,}0946$.

> **Conclusion.** On obtient $x_2\approx\boxed{2.0946}$.`,
  ],
  "tle-continuite-newton-s2": [
    r`**Étape 1 — Idée de la méthode.**
La méthode de Newton approche la courbe par sa tangente au point d'abscisse $x_n$, ce qui exige de calculer $f'(x_n)$. La méthode de la sécante s'affranchit de la dérivée en utilisant la droite qui passe par deux points connus de la courbe.
**Étape 2 — Identifier cette droite.**
On prend les deux points précédents $A_{n-1}$ et $A_n$, d'abscisses $x_{n-1}$ et $x_n$. La droite qui les joint est la sécante à la courbe ; son coefficient directeur est le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$.
**Étape 3 — Écarter les distracteurs.**
La tangente en $x_{n-1}$ correspondrait à une autre méthode ; la verticale $x=x_n$ ne coupe pas l'axe des abscisses ; l'horizontale $y=f(x_n)$ ne le coupe que si $f(x_n)=0$.

> **Conclusion.** La bonne réponse est la proposition A : « la sécante passant par les deux points précédents de la courbe ».`,
    r`**Étape 1 — Calculer les images des deux points de départ.**
On a $f(x)=x^2-2$, donc $f(1)=1-2=-1$ et $f(2)=4-2=2$.
**Étape 2 — Appliquer la formule de la sécante.**
$x_2=x_1-\dfrac{f(x_1)(x_1-x_0)}{f(x_1)-f(x_0)}=2-\dfrac{2(2-1)}{2-(-1)}=2-\dfrac{2}{3}=\dfrac{4}{3}$.
**Étape 3 — Arrondir.**
$\dfrac43=1{,}333\ldots$, donc l'arrondi à $10^{-3}$ près est $1{,}333$.

> **Conclusion.** On obtient $x_2\approx\boxed{1.333}$.`,
    r`**Étape 1 — Ce qu'utilise Newton.**
La méthode de Newton emploie $f(x_n)$ et $f'(x_n)$ : il faut donc connaître l'expression de la dérivée $f'$ et pouvoir la calculer en chaque point.
**Étape 2 — Ce qu'utilise la sécante.**
La méthode de la sécante remplace $f'(x_n)$ par le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$, qui ne fait intervenir que les valeurs de $f$ aux deux points précédents.
**Étape 3 — Conclure.**
Aucune expression de $f'$ n'est nécessaire : il suffit de savoir évaluer $f$. La réponse est donc non.

> **Conclusion.** La méthode de la sécante n'a pas besoin de $f'$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer les coordonnées des deux points.**
Pour $f(x)=x^2-2$ : $f(1)=-1$ et $f(2)=2$, donc la sécante passe par les points $(1\,;\,-1)$ et $(2\,;\,2)$.
**Étape 2 — Calculer le coefficient directeur.**
$m=\dfrac{f(2)-f(1)}{2-1}=\dfrac{2-(-1)}{1}=3$.
**Étape 3 — Écrire l'équation de la droite.**
Par le point $(1\,;\,-1)$ : $y=-1+3(x-1)=3x-4$. On vérifie qu'en $x=2$, $y=6-4=2$.

> **Conclusion.** L'équation de la sécante est $\boxed{3x-4}$.`,
    r`**Étape 1 — Retrouver la formule par la sécante.**
La sécante passant par $A_{n-1}\bigl(x_{n-1}\,;\,f(x_{n-1})\bigr)$ et $A_n\bigl(x_n\,;\,f(x_n)\bigr)$ a pour coefficient directeur $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$. Son équation est $y=f(x_n)+\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}(x-x_n)$.
**Étape 2 — Couper avec l'axe des abscisses.**
On pose $y=0$ et on isole $x$ : $x-x_n=-f(x_n)\dfrac{x_n-x_{n-1}}{f(x_n)-f(x_{n-1})}$. On obtient $x_{n+1}=x_n-\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise un signe $+$ ; la proposition C remplace $f(x_n)$ par $f'(x_n)$ ; la proposition D remplace $x_n$ par $x_{n-1}$ devant le quotient.

> **Conclusion.** La bonne réponse est la proposition B : « $x_{n+1}=x_n-\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$ ».`,
    r`**Étape 1 — Calculer $x_2$.**
Pour $x_0=1$ et $x_1=2$ : $f(1)=-1$ et $f(2)=2$, donc $x_2=2-\dfrac{2\times(2-1)}{2-(-1)}=2-\dfrac23=\dfrac43$.
**Étape 2 — Calculer $f(x_2)$.**
$f\left(\dfrac43\right)=\dfrac{16}{9}-2=-\dfrac29$.
**Étape 3 — Calculer $x_3$.**
$x_3=\dfrac43-\dfrac{(-2/9)\times(4/3-2)}{-2/9-2}=\dfrac43-\dfrac{(-2/9)\times(-2/3)}{-20/9}=\dfrac43-\dfrac{4/27}{-20/9}=\dfrac43+\dfrac1{15}=\dfrac{20}{15}+\dfrac1{15}=\dfrac75$.
**Étape 4 — Conclure.**
$\dfrac75=1{,}4$ exactement.

> **Conclusion.** On obtient $x_3=\boxed{1.4}$.`,
    r`**Étape 1 — Rappeler $x_2$ et $x_3$.**
On a $x_2=\dfrac43$ avec $f(x_2)=-\dfrac29$, puis $x_3=\dfrac75$ et $f\left(\dfrac75\right)=\dfrac{49}{25}-2=-\dfrac1{25}$.
**Étape 2 — Calculer le coefficient directeur de la nouvelle sécante.**
$m=\dfrac{f(7/5)-f(4/3)}{7/5-4/3}=\dfrac{-1/25+2/9}{21/15-20/15}=\dfrac{(-9+50)/225}{1/15}=\dfrac{41}{225}\times15=\dfrac{41}{15}$.
**Étape 3 — Couper avec l'axe des abscisses.**
$x_4=\dfrac75-\dfrac{-1/25}{41/15}=\dfrac75+\dfrac{15}{25\times41}=\dfrac75+\dfrac3{205}=\dfrac{287}{205}+\dfrac3{205}=\dfrac{290}{205}=\dfrac{58}{41}$.
**Étape 4 — Arrondir.**
$\dfrac{58}{41}\approx1{,}414\,634$, d'où l'arrondi à $10^{-4}$ près : $1{,}4146$.

> **Conclusion.** On obtient $x_4\approx\boxed{1.4146}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La méthode de la sécante utilise les deux points précédents $A_{n-1}$ et $A_n$ : il faut donc deux valeurs initiales distinctes, $x_0\ne x_1$. La proposition A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Le coefficient directeur de la sécante est exactement le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$, qui approche $f'(x_n)$ : B est vraie. Aucune dérivée n'est nécessaire : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Si $f(x_n)=f(x_{n-1})$, le dénominateur $f(x_n)-f(x_{n-1})$ s'annule et la formule n'a pas de sens : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer les images.**
On a $f(x)=x^3-2$, donc $f(1)=1-2=-1$ et $f(2)=8-2=6$.
**Étape 2 — Appliquer la formule de la sécante.**
$x_2=x_1-\dfrac{f(x_1)(x_1-x_0)}{f(x_1)-f(x_0)}=2-\dfrac{6\times(2-1)}{6-(-1)}=2-\dfrac67=\dfrac{14}{7}-\dfrac67=\dfrac87$.
**Étape 3 — Arrondir.**
$\dfrac87=1{,}142\,857\ldots$, donc l'arrondi à $10^{-3}$ près est $1{,}143$.
**Étape 4 — Interpréter.**
La sécante passe par $(1\,;\,-1)$ et $(2\,;\,6)$ ; son équation $y=7x-8$ coupe l'axe des abscisses en $x=\dfrac87$, ce qui est bien $x_2$.

> **Conclusion.** On obtient $x_2\approx\boxed{1.143}$.`,
    r`**Étape 1 — Situation de la méthode.**
La méthode de la sécante remplace $f'(x_n)$ par le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$, qui est une approximation linéaire de la dérivée.
**Étape 2 — Ordre de convergence.**
Quand la suite converge vers une racine simple $\alpha$, l'erreur $e_{n+1}$ est proportionnelle au produit $e_n\,e_{n-1}$. En cherchant un ordre $r$ tel que $e_{n+1}\approx C\,e_n^r$, on obtient $r^2=r+1$.
**Étape 3 — Résoudre et comparer.**
La racine positive de $r^2=r+1$ est $r=\dfrac{1+\sqrt5}{2}\approx1{,}618$ : c'est le nombre d'or. C'est moins que l'ordre $2$ de Newton, mais plus que l'ordre $1$ de la dichotomie. Les valeurs $1$, $\dfrac32$ et $2$ sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1+\sqrt5}{2}\approx1{,}618$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f(\alpha)=0$ et $f'(\alpha)\ne0$, la fonction d'itération de Newton $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$ vérifie $\varphi(\alpha)=\alpha$ et $\varphi'(\alpha)=0$ : la convergence est quadratique, d'ordre $2$. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
La sécante n'emploie que le taux d'accroissement $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$ : B est vraie. En revanche, elle peut diverger, par exemple si les deux points de départ sont mal choisis ou si $f(x_n)=f(x_{n-1})$ : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Quand la sécante converge, son ordre $\approx1{,}618$ dépasse l'ordre $1$ de la dichotomie : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer les images.**
On a $f(x)=x^2-5$, donc $f(2)=4-5=-1$ et $f(3)=9-5=4$.
**Étape 2 — Appliquer la formule de la sécante.**
$x_2=x_1-\dfrac{f(x_1)(x_1-x_0)}{f(x_1)-f(x_0)}=3-\dfrac{4\times(3-2)}{4-(-1)}=3-\dfrac45=\dfrac{15}{5}-\dfrac45=\dfrac{11}{5}$.
**Étape 3 — Contrôler.**
La sécante passe par $(2\,;\,-1)$ et $(3\,;\,4)$ : son coefficient directeur est $5$ et son équation $y=5(x-3)+4=5x-11$. Elle coupe l'axe des abscisses en $x=\dfrac{11}{5}$.

> **Conclusion.** On obtient $x_2=\boxed{11/5}$.`,
    r`**Étape 1 — Calculer $x_2$ et $x_3$.**
Avec $x_0=1$ et $x_1=2$ : $x_2=\dfrac43$, puis $f\left(\dfrac43\right)=-\dfrac29$. La pente de la sécante suivante vaut $\dfrac{2-(-2/9)}{2-4/3}=\dfrac{20/9}{2/3}=\dfrac{10}{3}$, d'où $x_3=\dfrac43-\dfrac{-2/9}{10/3}=\dfrac43+\dfrac1{15}=\dfrac75$.
**Étape 2 — Calculer $x_4$ et le comparer à $\sqrt2$.**
La sécante suivante donne $x_4=\dfrac{58}{41}\approx1{,}41463$. Comme $\sqrt2\approx1{,}41421$, on a $x_4>\sqrt2$. En revanche $x_3=1{,}4<\sqrt2$ : la proposition B est fausse.
**Étape 3 — Écarter les distracteurs.**
La proposition C donne $x_4=\dfrac{17}{12}$, valeur obtenue par Newton et non par la sécante. La proposition D donne $x_3=\dfrac{10}{7}$, qui ne correspond à aucun itéré. $\dfrac{58}{41}$ est le bon $x_4$.

> **Conclusion.** La bonne réponse est la proposition A : « $x_3=\dfrac75$, $x_4=\dfrac{58}{41}$ et $x_4>\sqrt2$. ».`,
    r`**Étape 1 — Calculer $x_2$.**
On a $f(x)=x^2-3$, donc $f(1)=-2$ et $f(2)=1$. Ainsi $x_2=2-\dfrac{1\times(2-1)}{1-(-2)}=2-\dfrac13=\dfrac53$.
**Étape 2 — Calculer $f(x_2)$ et le coefficient directeur.**
$f\left(\dfrac53\right)=\dfrac{25}{9}-3=-\dfrac29$. Le coefficient directeur de la sécante passant par $A_1$ et $A_2$ est $\dfrac{1-(-2/9)}{2-5/3}=\dfrac{11/9}{1/3}=\dfrac{11}{3}$.
**Étape 3 — Calculer $x_3$.**
$x_3=\dfrac53-\dfrac{-2/9}{11/3}=\dfrac53+\dfrac{2}{9}\times\dfrac{3}{11}=\dfrac53+\dfrac{2}{33}=\dfrac{55}{33}+\dfrac{2}{33}=\dfrac{57}{33}=\dfrac{19}{11}$.
**Étape 4 — Arrondir.**
$\dfrac{19}{11}=1{,}727\,272\ldots$, donc l'arrondi à $10^{-3}$ près est $1{,}727$.

> **Conclusion.** On obtient $x_3\approx\boxed{1.727}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La formule $x_{n+1}=x_n-\dfrac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}$ contient au dénominateur $f(x_n)-f(x_{n-1})$ : si $f(x_n)=f(x_{n-1})$, elle est indéfinie. A est vraie. Elle remplace bien $f'(x_n)$ par le taux d'accroissement : D est vraie.
**Étape 2 — Vérifier la proposition B.**
La méthode de la sécante n'est pas garantie globalement : elle peut diverger ou quitter le domaine de définition, selon le choix de $x_0$ et $x_1$. B est vraie.
**Étape 3 — Vérifier la proposition C.**
Un changement de signe sur $[x_0\,;\,x_1]$ garantit l'existence d'une racine par le théorème des valeurs intermédiaires, mais ne garantit pas la convergence de la sécante. C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Rappeler $x_2$ et calculer $f(x_2)$.**
Avec $x_0=2$ et $x_1=3$ : $x_2=\dfrac{11}{5}$, et $f\left(\dfrac{11}{5}\right)=\dfrac{121}{25}-5=-\dfrac{4}{25}$.
**Étape 2 — Coefficient directeur de la nouvelle sécante.**
Entre $A_1(3\,;\,4)$ et $A_2\left(\dfrac{11}{5}\,;\,-\dfrac{4}{25}\right)$ : $m=\dfrac{4-(-4/25)}{3-11/5}=\dfrac{104/25}{4/5}=\dfrac{104}{25}\times\dfrac54=\dfrac{26}{5}$.
**Étape 3 — Calculer $x_3$.**
$x_3=\dfrac{11}{5}-\dfrac{-4/25}{26/5}=\dfrac{11}{5}+\dfrac{4}{25}\times\dfrac{5}{26}=\dfrac{11}{5}+\dfrac{2}{65}=\dfrac{143}{65}+\dfrac{2}{65}=\dfrac{145}{65}=\dfrac{29}{13}$.
**Étape 4 — Contrôler.**
$\dfrac{29}{13}\approx2{,}2308$ et $\sqrt5\approx2{,}2361$ : l'itéré $x_3$ s'approche bien de $\sqrt5$.

> **Conclusion.** On obtient $x_3=\boxed{29/13}$.`,
    r`**Étape 1 — Calculer $x_2$.**
Avec $x_0=1$ et $x_1=2$ : $f(1)=-1$ et $f(2)=6$, donc $x_2=2-\dfrac{6\times1}{6-(-1)}=\dfrac87$ et $f\left(\dfrac87\right)=\dfrac{512}{343}-2=-\dfrac{174}{343}$.
**Étape 2 — Coefficient directeur de la sécante suivante.**
$m=\dfrac{f(2)-f(8/7)}{2-8/7}=\dfrac{6+174/343}{6/7}=\dfrac{2232/343}{6/7}=\dfrac{2232}{343}\times\dfrac76=\dfrac{372}{49}$.
**Étape 3 — Calculer $x_3$.**
$x_3=\dfrac87-\dfrac{-174/343}{372/49}=\dfrac87+\dfrac{174}{343}\times\dfrac{49}{372}=\dfrac87+\dfrac{29}{434}=\dfrac{496}{434}+\dfrac{29}{434}=\dfrac{525}{434}=\dfrac{75}{62}$.
**Étape 4 — Arrondir.**
$\dfrac{75}{62}=1{,}209\,677\ldots$, d'où l'arrondi à $10^{-4}$ près : $1{,}2097$.

> **Conclusion.** On obtient $x_3\approx\boxed{1.2097}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si l'erreur vérifie $e_{n+1}\approx C\,e_n^{1{,}618}$ et si $e_n\approx10^{-d}$, alors $e_{n+1}$ est de l'ordre de $10^{-1{,}618d}$ : le nombre de décimales exactes est multiplié par environ $1{,}618$. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Newton est d'ordre $2$, donc $e_{n+1}\approx C\,e_n^2$ : il double les décimales exactes et dépasse la sécante asymptotiquement. B est vraie. La dichotomie divise l'intervalle par $2$ à chaque étape ; comme $2^{10}\approx10^3$, elle gagne environ $0{,}3$ chiffre décimal par étape. C est vraie.
**Étape 3 — Vérifier la proposition D.**
Comme $1{,}618>1$, la sécante est asymptotiquement plus rapide que la dichotomie, et non plus lente. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $x_2$ et $x_3$.**
Avec $x_0=1$ et $x_1=2$ : $f(1)=-1$, $f(2)=2$, donc $x_2=2-\dfrac{2\times1}{2-(-1)}=\dfrac43$. Puis $f\left(\dfrac43\right)=-\dfrac29$ et la sécante suivante a pour pente $\dfrac{2-(-2/9)}{2-4/3}=\dfrac{10}{3}$, d'où $x_3=\dfrac43-\dfrac{-2/9}{10/3}=\dfrac43+\dfrac1{15}=\dfrac75$.
**Étape 2 — Étudier la convergence.**
Les points de départ $x_0=1$ et $x_1=2$ encadrent $\sqrt2$, et les itérés $x_2=\dfrac43$, $x_3=\dfrac75$, $x_4=\dfrac{58}{41}$ se rapprochent de $\sqrt2\approx1{,}4142$. La suite converge vers la racine positive $\sqrt2$.
**Étape 3 — Écarter les distracteurs.**
La proposition B décrit des itérés de Newton et non de la sécante. La proposition C affirme à tort une convergence vers $-\sqrt2$. La proposition D est fausse : le changement de signe n'empêche pas la convergence, il en fournit au contraire une indication.

> **Conclusion.** La bonne réponse est la proposition A : « $x_2=\dfrac43$ et $x_3=\dfrac75$, et la suite converge vers $\sqrt2$. ».`,
    r`**Étape 1 — Rappeler $x_2$ et $x_3$.**
Pour $f(x)=x^3-2$ avec $x_0=1$ et $x_1=2$ : $x_2=\dfrac87\approx1{,}1429$ et $x_3=\dfrac{75}{62}\approx1{,}2097$.
**Étape 2 — Évaluer les images.**
$f(x_2)=-\dfrac{174}{343}\approx-0{,}5073$ et $f(x_3)=\dfrac{75^3}{62^3}-2=-\dfrac{54\,781}{238\,328}\approx-0{,}2299$.
**Étape 3 — Calculer $x_4$.**
$x_4=x_3-\dfrac{f(x_3)(x_3-x_2)}{f(x_3)-f(x_2)}\approx1{,}209677-\dfrac{(-0{,}2299)\times0{,}06682}{0{,}2774}\approx1{,}209677+0{,}055361\approx1{,}265039$. Le calcul exact donne $x_4=\dfrac{989\,312}{782\,041}$.
**Étape 4 — Arrondir.**
L'arrondi à $10^{-3}$ près de $1{,}265039$ est $1{,}265$.

> **Conclusion.** On obtient $x_4\approx\boxed{1.265}$.`,
  ],
  "tle-continuite-newton-s3": [
    r`**Étape 1 — Principe de la dichotomie.**
On suppose $f$ continue sur $[a\,;\,b]$. Si $f(a)$ et $f(b)$ sont de signes contraires, le théorème des valeurs intermédiaires assure l'existence d'une racine $\alpha$ dans $]a\,;\,b[$.
**Étape 2 — Fonctionnement itératif.**
On coupe l'intervalle en deux ; on calcule $f$ au point milieu et on conserve la moitié où le changement de signe persiste. Aucune dérivée n'intervient.
**Étape 3 — Écarter les distracteurs.**
La dérivabilité de $f$ n'est pas nécessaire ; l'hypothèse $f'(x)\ne0$ n'est pas utilisée ; une fonction croissante avec $f(a)$ et $f(b)$ de même signe ne donne aucun changement de signe exploitable.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$ ».`,
    r`**Étape 1 — Rappeler le cadre favorable.**
La méthode de Newton converge quadratiquement lorsqu'on part d'un $x_0$ assez proche d'une racine simple $\alpha$ telle que $f'(\alpha)\ne0$.
**Étape 2 — Exhiber un contre-exemple.**
Pour $f(x)=x^3-2x+2$ et $x_0=0$, on a $f'(x)=3x^2-2$, donc $x_1=0-\dfrac{2}{-2}=1$, puis $x_2=1-\dfrac{1}{1}=0$. La suite alterne $0$ et $1$ et ne converge pas.
**Étape 3 — Autres sources d'échec.**
Un $x_0$ trop éloigné ou l'annulation de $f'(x_n)$ peuvent également empêcher la convergence : il n'y a pas de convergence globale.

> **Conclusion.** La méthode de Newton ne converge pas pour tout choix de $x_0$ : la réponse est « non ».`,
    r`**Étape 1 — Longueur initiale.**
L'intervalle $[a_0\,;\,b_0]$ a pour longueur $b_0-a_0=1$.
**Étape 2 — Effet d'une étape.**
À chaque étape de la dichotomie, on conserve l'une des deux moitiés : la longueur est divisée par $2$. Après $n$ étapes, la longueur vaut donc $\dfrac{1}{2^n}$.
**Étape 3 — Calcul numérique.**
Pour $n=10$ : $\dfrac{1}{2^{10}}=\dfrac{1}{1024}=0{,}000\,976\,562\,5$. L'arrondi à $10^{-4}$ près est $0{,}0010$, soit $0{,}001$.

> **Conclusion.** La longueur après $10$ étapes est $0{,}001$ à $10^{-4}$ près, soit $\boxed{0.001}$.`,
    r`**Étape 1 — Inégalité des accroissements finis.**
Soit $\alpha=\sqrt2$, de sorte que $f(\alpha)=0$. Pour $x_n\in[1\,;\,2]$, il existe $c$ compris entre $x_n$ et $\alpha$ tel que $f(x_n)-f(\alpha)=f'(c)(x_n-\alpha)$.
**Étape 2 — Utiliser la minoration de la dérivée.**
Comme $\lvert f'(c)\rvert\ge m=2$, on obtient $\lvert f(x_n)\rvert\ge2\,\lvert x_n-\alpha\rvert$, donc $\lvert x_n-\sqrt2\rvert\le\dfrac{\lvert f(x_n)\rvert}{2}$.
**Étape 3 — Exprimer en fonction de $x$.**
En notant $x=\lvert f(x_n)\rvert$, la majoration s'écrit $\dfrac{x}{2}$.

> **Conclusion.** La majoration de l'erreur est $\boxed{x/2}$.`,
    r`**Étape 1 — Effet d'une étape.**
La dichotomie coupe l'intervalle courant en deux moitiés égales et n'en garde qu'une : la longueur est divisée par $2$ à chaque étape.
**Étape 2 — Conséquence sur l'erreur.**
Si $\alpha$ appartient à l'intervalle initial $[a\,;\,b]$, alors après $n$ étapes, $\lvert x_n-\alpha\rvert\le\dfrac{b-a}{2^n}$. L'erreur décroît donc comme un facteur $\dfrac12$ à chaque pas : la convergence est d'ordre $1$, dite linéaire.
**Étape 3 — Écarter les distracteurs.**
L'ordre $2$ correspond à Newton près d'une racine simple, l'ordre $\dfrac{1+\sqrt5}{2}\approx1{,}618$ à la sécante. La dichotomie est au contraire garantie dès que $f$ est continue et change de signe.

> **Conclusion.** La bonne réponse est la proposition C : « Elle est linéaire : chaque étape divise la longueur de l'intervalle par $2$. ».`,
    r`**Étape 1 — Longueur après $n$ étapes.**
L'intervalle initial $[1\,;\,2]$ a pour longueur $1$. Après $n$ étapes de dichotomie, la longueur vaut $\dfrac{1}{2^n}$.
**Étape 2 — Inéquation à résoudre.**
On veut $\dfrac{1}{2^n}\le10^{-3}$, c'est-à-dire $2^n\ge1000$.
**Étape 3 — Trouver le plus petit entier $n$.**
On a $2^9=512<1000$ et $2^{10}=1024\ge1000$. Le plus petit entier convenable est donc $n=10$.
**Étape 4 — Vérifier.**
Après $10$ étapes, la longueur vaut $\dfrac{1}{1024}\approx0{,}00098\le10^{-3}$, alors qu'après $9$ étapes elle vaut encore $\dfrac{1}{512}\approx0{,}00195>10^{-3}$.

> **Conclusion.** Il faut au minimum $\boxed{10}$ étapes.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La dichotomie ne repose que sur la continuité et le signe de $f$ : A est vraie. Newton utilise $f$ et sa dérivée $f'$ : B est vraie. La sécante remplace $f'$ par le taux d'accroissement entre deux points, il lui faut donc deux valeurs de départ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
La convergence globale est fausse pour Newton : avec $f(x)=x^3-2x+2$ et $x_0=0$, on obtient $x_1=1$ puis $x_2=0$, la suite oscille sans converger. La proposition D est fausse.
**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
On a $f(x)=x^3-2x+2$ et $f'(x)=3x^2-2$. Donc $f(1)=1-2+2=1$ et $f'(1)=3-2=1$.
**Étape 2 — Appliquer la formule de Newton.**
$x_2=x_1-\dfrac{f(x_1)}{f'(x_1)}=1-\dfrac11=0$.
**Étape 3 — Retrouver le cycle.**
On a $f(0)=2$ et $f'(0)=-2$, donc $x_1=0-\dfrac{2}{-2}=1$. La suite alterne ainsi $0,1,0,1,\ldots$ et ne converge pas.

> **Conclusion.** On obtient $x_2=\boxed{0}$, donc la réponse est « 0 ».`,
    r`**Étape 1 — Rappeler la majoration.**
Pour $f(x)=x^2-2$ sur $[1\,;\,2]$, on a $\lvert f'(x)\rvert=2x\ge2=m$. L'inégalité des accroissements finis entre $x_n$ et $\sqrt2$ donne donc $\lvert x_n-\sqrt2\rvert\le\dfrac{\lvert f(x_n)\rvert}{2}$.
**Étape 2 — Remplacer par la donnée.**
Si $\lvert f(x_n)\rvert\le5\times10^{-7}$, alors $\lvert x_n-\sqrt2\rvert\le\dfrac{5\times10^{-7}}{2}=2{,}5\times10^{-7}$.
**Étape 3 — Identifier $k$.**
La majoration s'écrit $k\times10^{-7}$ avec $k=2{,}5$. L'erreur est donc garantie inférieure à $2{,}5\times10^{-7}$.

> **Conclusion.** On obtient $k=\boxed{2.5}$.`,
    r`**Étape 1 — Pourquoi le critère sur le pas est utile.**
Le critère $\lvert x_{n+1}-x_n\rvert\le\varepsilon$ ne demande que deux itérés consécutifs : il est très simple à programmer et arrête la boucle dès que les valeurs se stabilisent.
**Étape 2 — Pourquoi il est insuffisant.**
Rien ne garantit a priori que $\lvert x_{n+1}-x_n\rvert$ soit du même ordre que $\lvert x_n-\alpha\rvert$. Si la convergence est lente, un pas très petit peut correspondre à une erreur encore notable ; ce critère ne devient fiable que si la convergence est rapide et régulière.
**Étape 3 — Écarter les distracteurs.**
A est faux (contre-exemple d'une suite convergeant lentement) ; C est faux car le pas et le résidu sont deux quantités différentes ; D est faux car le critère vaut pour tout algorithme itératif.

> **Conclusion.** La bonne réponse est la proposition B : « Il est simple, mais ne contrôle l'erreur que si la convergence est rapide et régulière. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $\lvert f'(x)\rvert\ge m>0$ sur un intervalle contenant $x_n$ et $\alpha$, l'inégalité des accroissements finis donne $\lvert f(x_n)-f(\alpha)\rvert\ge m\,\lvert x_n-\alpha\rvert$. Comme $f(\alpha)=0$, on obtient $\lvert x_n-\alpha\rvert\le\dfrac{\lvert f(x_n)\rvert}{m}$ : A et B sont vraies.
**Étape 2 — Vérifier la proposition C.**
Le critère sur le pas ne contrôle l'erreur que si la convergence est rapide et régulière ; sans hypothèse, il ne garantit pas $\lvert x_n-\alpha\rvert\le\varepsilon$. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Des arrondis trop précoces peuvent faire stagner ou dévier la suite : il faut conserver assez de chiffres pendant les calculs. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Longueur initiale.**
L'intervalle $[1\,;\,2]$ a pour longueur $2-1=1$.
**Étape 2 — Diviser par deux à chaque étape.**
La dichotomie conserve à chaque étape une des deux moitiés de l'intervalle courant. Après une étape la longueur est $\dfrac12$, après deux étapes $\dfrac14=\dfrac1{2^2}$, et plus généralement après $n$ étapes : $L_n=\dfrac{1}{2^n}$.
**Étape 3 — Contrôler.**
Pour $n=10$, on retrouve $L_{10}=\dfrac{1}{1024}\approx0{,}00098$, ce qui correspond à une longueur inférieure à $10^{-3}$.

> **Conclusion.** La longueur après $n$ étapes est $\boxed{1/2^n}$.`,
    r`**Étape 1 — Première itération.**
On a $f(x)=x^3-2x+2$ et $f'(x)=3x^2-2$. Pour $x_0=0$ : $f(0)=2$ et $f'(0)=-2$, donc $x_1=0-\dfrac{2}{-2}=1$.
**Étape 2 — Deuxième itération.**
Pour $x_1=1$ : $f(1)=1-2+2=1$ et $f'(1)=3-2=1$, donc $x_2=1-\dfrac11=0$.
**Étape 3 — Mettre en évidence le cycle.**
On retrouve $x_2=x_0=0$, donc $x_3=x_1=1$, $x_4=x_2=0$, etc. La suite alterne $0$ et $1$ et ne converge pas.
**Étape 4 — Écarter les distracteurs.**
$f'(0)=-2\ne0$, donc l'algorithme ne s'arrête pas dès la première étape. C'est un exemple classique d'échec de Newton par oscillation.

> **Conclusion.** La bonne réponse est la proposition D : « $x_1=1$ et $x_2=0$, la suite alterne $0$ et $1$ et ne converge pas. ».`,
    r`**Étape 1 — Longueur après $n$ étapes.**
L'intervalle initial $[1\,;\,2]$ a pour longueur $1$. Après $n$ dichotomies, la longueur est $\dfrac{1}{2^n}$.
**Étape 2 — Inéquation.**
On veut $\dfrac{1}{2^n}\le10^{-6}$, soit $2^n\ge10^6=1\,000\,000$.
**Étape 3 — Encadrer par des puissances de $2$.**
On a $2^{10}=1024$, donc $2^{20}=(2^{10})^2=1\,048\,576\ge10^6$. En revanche $2^{19}=\dfrac{1\,048\,576}{2}=524\,288<10^6$.
**Étape 4 — Conclure.**
Le plus petit entier convenable est $n=20$ : la longueur vaut alors $9{,}54\times10^{-7}<10^{-6}$.

> **Conclusion.** Il faut au minimum $\boxed{20}$ étapes.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, le théorème des valeurs intermédiaires donne une racine $\alpha$ dans $]a\,;\,b[$. La dichotomie conserve un sous-intervalle contenant $\alpha$ : elle fournit un encadrement garanti. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Pour $f(x)=x^3-2x+2$ et $x_0=0$, on a $x_1=1$ puis $x_2=0$ : la suite oscille sans converger. B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La sécante n'utilise pas $f'$ et exige deux valeurs de départ : C est fausse. Comme Newton, elle est rapide localement mais sans garantie globale : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $f'(x)$.**
On a $f(x)=x^3-2x+2$, donc $f'(x)=3x^2-2$.
**Étape 2 — Remplacer dans $\varphi$.**
$\varphi(x)=x-\dfrac{f(x)}{f'(x)}=x-\dfrac{x^3-2x+2}{3x^2-2}$.
**Étape 3 — Vérifier le cycle.**
$\varphi(0)=0-\dfrac{2}{-2}=1$ et $\varphi(1)=1-\dfrac{1}{1}=0$ : on retrouve bien l'oscillation entre $0$ et $1$.
**Étape 4 — Préciser le domaine.**
La formule est définie pour $3x^2-2\ne0$, c'est-à-dire $x\ne\pm\sqrt{\dfrac23}$ ; en ces points la tangente est horizontale et l'itération de Newton s'arrête.

> **Conclusion.** On obtient $\varphi(x)=\boxed{x-(x^3-2x+2)/(3x^2-2)}$.`,
    r`**Étape 1 — Caractériser chaque méthode.**
La dichotomie n'utilise que le signe de $f$ : elle converge toujours, mais lentement, avec une erreur divisée par $2$ à chaque étape, donc linéairement (ordre $1$).
**Étape 2 — Comparer Newton et la sécante.**
Au voisinage d'une racine simple $\alpha$ où $f'(\alpha)\ne0$, la fonction d'itération de Newton $\varphi(x)=x-\dfrac{f(x)}{f'(x)}$ vérifie $\varphi'(\alpha)=0$ : Newton est d'ordre $2$ (quadratique). La sécante, qui remplace $f'$ par un taux d'accroissement, est d'ordre $\dfrac{1+\sqrt5}{2}\approx1{,}618$ lorsqu'elle converge : plus rapide que la dichotomie, plus lente que Newton.
**Étape 3 — Écarter les distracteurs.**
Si $f'(\alpha)=0$ ou si $x_0$ est trop loin, Newton peut perdre sa convergence quadratique ou diverger : A est fausse. La sécante est plus rapide que la dichotomie : C est fausse. La dichotomie n'utilise ni $f'$ ni deux points de départ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « La dichotomie converge linéairement, Newton quadratiquement au voisinage de $\alpha$, et la sécante avec un ordre d'environ $1{,}618$ lorsqu'elle converge. ».`,
    r`**Étape 1 — Utiliser la majoration.**
Pour $f(x)=x^2-2$ sur $[1\,;\,2]$, on a $\lvert f'(x)\rvert=2x\ge2=m$, donc $\lvert x_4-\sqrt2\rvert\le\dfrac{\lvert f(x_4)\rvert}{2}$.
**Étape 2 — Remplacer par la valeur donnée.**
$\dfrac{\lvert f(x_4)\rvert}{2}\approx\dfrac{4{,}5\times10^{-12}}{2}=2{,}25\times10^{-12}$.
**Étape 3 — Identifier $k$.**
La majoration s'écrit $k\times10^{-12}$ avec $k\approx2{,}25$, qui s'arrondit à $0{,}1$ près à $2{,}3$. On obtient donc une erreur garantie inférieure à environ $2{,}3\times10^{-12}$.

> **Conclusion.** On obtient $k\approx\boxed{2.3}$.`,
    r`**Étape 1 — Écarter les propositions A et B.**
Le critère sur le pas ne garantit pas l'erreur sans hypothèse de convergence rapide : A est fausse. Sans minoration de $\lvert f'\rvert$, un résidu petit peut correspondre à une erreur importante si la courbe est plate près de la racine : B est fausse.
**Étape 2 — Démontrer la proposition C.**
Soit $\alpha$ la racine. L'inégalité des accroissements finis appliquée entre $x_n$ et $\alpha$ donne $\lvert f(x_n)\rvert=\lvert f(x_n)-f(\alpha)\rvert\ge m\,\lvert x_n-\alpha\rvert$, donc $\lvert x_n-\alpha\rvert\le\dfrac{\lvert f(x_n)\rvert}{m}$. Si $\lvert f(x_n)\rvert\le\varepsilon'$, alors $\lvert x_n-\alpha\rvert\le\dfrac{\varepsilon'}{m}$.
**Étape 3 — Écarter la proposition D.**
La convergence de Newton est seulement locale : elle peut échouer pour un $x_0$ éloigné de $\alpha$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Le critère $\lvert f(x_n)\rvert\le\varepsilon'$ donne $\lvert x_n-\alpha\rvert\le\dfrac{\varepsilon'}{m}$, tandis que le critère sur le pas ne contrôle l'erreur que si la convergence est rapide et régulière. ».`,
    r`**Étape 1 — Calculer $N_D$.**
Après $N_D$ étapes de dichotomie à partir d'un intervalle de longueur $1$, la longueur vaut $\dfrac{1}{2^{N_D}}$. On veut $\dfrac{1}{2^{N_D}}\le10^{-6}$, soit $2^{N_D}\ge10^6$. Or $2^{19}=524\,288<10^6$ et $2^{20}=1\,048\,576\ge10^6$, donc $N_D=20$.
**Étape 2 — Calculer $N_N$.**
Avec $e_{n+1}\approx0{,}5\,e_n^2$ et $e_0=10^{-1}$ : $e_1\approx0{,}5\times10^{-2}=5\times10^{-3}$ ; $e_2\approx0{,}5\times(5\times10^{-3})^2=1{,}25\times10^{-5}$ ; $e_3\approx0{,}5\times(1{,}25\times10^{-5})^2\approx7{,}8\times10^{-11}<10^{-6}$. Il faut donc $N_N=3$ itérations.
**Étape 3 — Conclure.**
$N_D-N_N=20-3=17$.

> **Conclusion.** On obtient $N_D-N_N=\boxed{17}$.`,
  ],
  "tle-continuite-p10-s5": [
    r`**Étape 1 — Énoncer la caractérisation séquentielle.**
Une fonction $f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)$ d'éléments du domaine telle que $x_n\to a$, on a $f(x_n)\to f(a)$.

**Étape 2 — Identifier la proposition correcte.**
Cette propriété correspond exactement à la proposition C : « Pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$. »

**Étape 3 — Éliminer les distracteurs.**
A est fausse car la limite doit être $f(a)$ et non $0$. B ne demande qu'une seule suite, ce qui ne suffit pas à garantir la continuité. D renverse l'implication : c'est $x_n\to a$ qui entraîne $f(x_n)\to f(a)$, pas l'inverse. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$. ».`,
    r`**Étape 1 — Utiliser la continuité des polynômes.**
La fonction $f(x)=3x^2-2x+1$ est un polynôme, donc elle est continue sur $\mathbb{R}$. En particulier, elle est continue en $2$.

**Étape 2 — Calculer la valeur.**
Pour une fonction continue en $2$, $\lim_{x\to2}f(x)=f(2)$. On calcule :
$$f(2)=3\times2^2-2\times2+1=3\times4-4+1=12-4+1=9.$$

**Étape 3 — Vérifier par la caractérisation séquentielle.**
Pour toute suite $x_n\to2$, la continuité de $f$ donne $f(x_n)\to f(2)=9$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la caractérisation séquentielle.**
Si $f$ est continue en $a$, alors pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$.

**Étape 2 — Appliquer l'hypothèse.**
L'énoncé suppose $f$ continue en $a$ et $x_n\to a$. Les hypothèses de la caractérisation sont donc réunies, et on peut conclure que la suite des images $(f(x_n))$ converge vers $f(a)$.

**Étape 3 — Conclure.**
L'affirmation est vraie. C'est cette propriété qui permet de transférer aux suites les résultats de continuité obtenus sur les fonctions.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier la suite des images.**
On a $x_n=\dfrac1n\to0$ quand $n\to+\infty$. La fonction $f(x)=\sqrt{x+1}$ est continue en $0$, car $0+1>0$ et la fonction racine carrée est continue sur $[0,+\infty[$.

**Étape 2 — Appliquer la continuité.**
Par la caractérisation séquentielle, $f(x_n)\to f(0)$. Or $f(0)=\sqrt{0+1}=1$. Donc $\lim_{n\to+\infty}f(x_n)=1$.

**Étape 3 — Vérifier directement.**
On a $f(x_n)=\sqrt{1+\dfrac1n}$. Quand $n\to+\infty$, $\dfrac1n\to0$, donc $f(x_n)\to\sqrt1=1$. Le calcul direct confirme le résultat.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $x\neq0$, $\lvert x\sin(1/x)\rvert=\lvert x\rvert\,\lvert\sin(1/x)\rvert\le\lvert x\rvert$, car $\lvert\sin u\rvert\le1$. Donc $\lvert x\sin(1/x)\rvert\to0$ quand $x\to0$, et avec $f(0)=0$, la fonction est continue en $0$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition C.**
La fonction $x\mapsto\lvert x\rvert$ est continue sur $\mathbb{R}$, donc en $0$ : pour toute suite $x_n\to0$, $\lvert x_n\rvert\to0=\lvert0\rvert$. La proposition C est vraie.

**Étape 3 — Écarter les propositions B et D.**
Pour B, avec $x_n=\dfrac1{2n\pi}\to0$, on a $f(x_n)=\sin(2n\pi)=0$, mais avec $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}\to0$, on a $f(y_n)=1$. Les images ne tendent pas vers $f(0)=0$ : $f$ n'est pas continue en $0$. Pour D, $f(x)=1/x\to+\infty$ quand $x\to0^+$, donc $f$ n'est pas continue en $0$. Les propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $f(0)=0$ » et la proposition C : « $f(x)=\lvert x\rvert$ ».`,
    r`**Étape 1 — Montrer la discontinuité en un point quelconque.**
Soit $a$ un réel quelconque. Comme les rationnels et les irrationnels sont denses dans $\mathbb{R}$, il existe une suite de rationnels $(r_n)$ et une suite d'irrationnels $(s_n)$ telles que $r_n\to a$ et $s_n\to a$.

**Étape 2 — Calculer les images.**
Pour tout $n$, $f(r_n)=1$ et $f(s_n)=0$. Ainsi $f(r_n)\to1$ et $f(s_n)\to0$. Si $f$ était continue en $a$, les deux suites d'images devraient tendre vers $f(a)$, ce qui imposerait $1=f(a)=0$, impossible.

**Étape 3 — Conclure.**
Le raisonnement vaut pour tout réel $a$ : $f$ n'est continue en aucun point. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est continue en aucun point. ».`,
    r`**Étape 1 — Majorer la fonction.**
Pour $x\neq0$, on a $\left\lvert x^2\sin\left(\dfrac1x\right)\right\rvert=x^2\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le x^2$.

**Étape 2 — Passer à la limite.**
Quand $x\to0$, $x^2\to0$. Par le théorème des gendarmes, $x^2\sin\left(\dfrac1x\right)\to0$.

**Étape 3 — Conclure par la caractérisation séquentielle.**
Pour toute suite $x_n\to0$ avec $x_n\neq0$, on a donc $f(x_n)\to0$. Pour que $f$ soit continue en $0$, il faut et il suffit que $f(0)=\lim_{x\to0}f(x)=0$. La valeur à donner est donc $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Nier la caractérisation séquentielle.**
La continuité de $f$ en $a$ équivaut à : pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$.

**Étape 2 — Nier l'implication.**
La négation de « pour toute suite, si $x_n\to a$ alors $f(x_n)\to f(a)$ » est : il existe une suite $(x_n)$ telle que $x_n\to a$ et telle que la suite $(f(x_n))$ ne tende pas vers $f(a)$.

**Étape 3 — Conclure.**
C'est exactement l'affirmation de l'énoncé. Une suite témoin de ce type suffit à établir la discontinuité de $f$ en $a$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier la limite de la suite.**
On a $x_n=1+\dfrac1n$. Quand $n\to+\infty$, $\dfrac1n\to0$, donc $x_n\to1$.

**Étape 2 — Exploiter la continuité de $f$.**
La fonction affine $f(x)=2x+3$ est continue sur $\mathbb{R}$, en particulier en $1$. Par la caractérisation séquentielle, $f(x_n)\to f(1)$.

**Étape 3 — Calculer.**
On a $f(1)=2\times1+3=5$. Donc $\lim_{n\to+\infty}f(x_n)=5$. On peut vérifier directement : $f(x_n)=2\left(1+\dfrac1n\right)+3=5+\dfrac2n\to5$.

> **Conclusion.** La limite cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la caractérisation séquentielle de la continuité : elle est vraie. La proposition B en est la version directe : si $f$ est continue en $a$, toute suite tendant vers $a$ a des images tendant vers $f(a)$. Elle est vraie.

**Étape 2 — Vérifier la proposition D.**
La contraposée de la proposition B est précisément la proposition D : s'il existe une suite $x_n\to a$ telle que $f(x_n)$ ne tends pas vers $f(a)$, alors $f$ ne peut pas être continue en $a$. La proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Trouver une suite avec $f(x_n)\to f(a)$ ne prouve pas la continuité : la suite constante $x_n=a$ donne toujours $f(x_n)=f(a)$, même si $f$ est discontinue en $a$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$, alors $f$ est continue en $a$. », la proposition B : « Si $f$ est continue en $a$, alors pour toute suite $(x_n)$ telle que $x_n\to a$, on a $f(x_n)\to f(a)$. » et la proposition D : « Pour montrer que $f$ est discontinue en $a$, il suffit de trouver une suite $(x_n)$ telle que $x_n\to a$ et $f(x_n)$ ne tende pas vers $f(a)$. ».`,
    r`**Étape 1 — Simplifier $f(x)$ pour $x\neq1$.**
Pour $x\neq1$, $x^2-1=(x-1)(x+1)$, donc
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$
La limite de $f$ en $1$ vaut donc $2$, alors que $f(1)=1$.

**Étape 2 — Construire une suite témoin.**
Posons $x_n=1+\dfrac1n$. Pour tout $n\ge1$, $x_n\neq1$ et $x_n\to1$. Alors
$$f(x_n)=x_n+1=2+\frac1n\longrightarrow2.$$

**Étape 3 — Conclure.**
On a $f(x_n)\to2$ tandis que $f(1)=1$. Il existe donc une suite tendant vers $1$ dont les images ne tendent pas vers $f(1)$ : $f$ n'est pas continue en $1$. La proposition B est correcte ; C est fausse car $f(1)$ est bien définie, et D est fausse car la limite $2$ n'est pas égale à $f(1)=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'est pas continue en $1$ : pour $x_n=1+\dfrac1n$, on a $f(x_n)=2+\dfrac1n\to2\neq f(1)$. ».`,
    r`**Étape 1 — Calculer les images.**
On a $x_n=\dfrac1{2n\pi}$. Pour tout $n\ge1$, $x_n\neq0$ et $x_n\to0$. Or
$$f(x_n)=\sin\left(\frac1{x_n}\right)=\sin(2n\pi)=0.$$

**Étape 2 — Passer à la limite.**
La suite $(f(x_n))$ est la suite constante égale à $0$. Sa limite est donc $0$ : $\lim_{n\to+\infty}f(x_n)=0$.

**Étape 3 — Interpréter.**
Le fait que cette suite d'images tende vers $0$ ne signifie pas que $f$ a pour limite $0$ en $0$ : il faudrait que toutes les suites tendant vers $0$ aient leurs images qui tendent vers $0$. Ce n'est pas le cas pour $\sin(1/x)$.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Choisir une suite donnant des images différentes.**
On sait que pour $x_n=\dfrac1{2n\pi}\to0$, on a $f(x_n)=\sin(2n\pi)=0$. Pour $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}\to0$, on a
$$f(y_n)=\sin\left(2n\pi+\frac{\pi}{2}\right)=\cos(2n\pi)=1.$$

**Étape 2 — Comparer avec $f(0)$.**
On a $f(0)=0$. La suite $(y_n)$ tend vers $0$ mais $f(y_n)=1$ ne tend pas vers $f(0)=0$. La caractérisation séquentielle de la continuité n'est donc pas satisfaite.

**Étape 3 — Conclure.**
La fonction $f$ n'est pas continue en $0$ ; l'affirmation est fausse. On notera que $f$ n'admet pas non plus de limite en $0$, puisque les suites $(x_n)$ et $(y_n)$ donnent des limites d'images différentes ($0$ et $1$).

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les images des suites proposées.**
Pour $x_n=\dfrac1{2n\pi}\to0$, on a $f(x_n)=\sin(2n\pi)=0$. Pour $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}\to0$, on a $f(y_n)=\sin\left(2n\pi+\frac{\pi}{2}\right)=1$. Pour $w_n=\dfrac1{2n\pi-\frac{\pi}{2}}\to0$, on a $f(w_n)=\sin\left(2n\pi-\frac{\pi}{2}\right)=-1$. Les images ont pour limites respectives $0$, $1$ et $-1$.

**Étape 2 — Écarter la suite $z_n$.**
La suite $z_n=2n\pi$ tend vers $+\infty$ et non vers $0$. Elle ne permet donc pas d'étudier la limite de $f$ en $0$.

**Étape 3 — Conclure.**
Trois suites tendant vers $0$ donnent des limites d'images différentes : $f$ n'admet pas de limite en $0$. Les suites utiles sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x_n=\dfrac1{2n\pi}$ », la proposition B : « $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$ » et la proposition D : « $w_n=\dfrac1{2n\pi-\frac{\pi}{2}}$ ».`,
    r`**Étape 1 — Lever l'indétermination.**
Pour $x\neq1$, on multiplie par la quantité conjuguée :
$$\frac{\sqrt{x+3}-2}{x-1}=\frac{(x+3)-4}{(x-1)(\sqrt{x+3}+2)}=\frac{x-1}{(x-1)(\sqrt{x+3}+2)}=\frac{1}{\sqrt{x+3}+2}.$$

**Étape 2 — Calculer la limite en $1$.**
Quand $x\to1$, $\sqrt{x+3}\to\sqrt4=2$, donc
$$\lim_{x\to1}f(x)=\frac{1}{2+2}=\frac14=0{,}25.$$

**Étape 3 — Conclure pour la continuité.**
Pour que $f$ soit continue en $1$, il faut et il suffit que $f(1)=\lim_{x\to1}f(x)$. On doit donc prendre $a=\dfrac14=0{,}25$. La caractérisation séquentielle donne le même résultat : pour toute suite $x_n\to1$ avec $x_n\neq1$, $f(x_n)\to\dfrac14$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Montrer la continuité en $0$.**
Pour tout réel $x$, si $x$ est rationnel, $f(x)=x$ ; s'il est irrationnel, $f(x)=0$. Dans les deux cas, $\lvert f(x)\rvert\le\lvert x\rvert$. Donc quand $x\to0$, $f(x)\to0=f(0)$ : $f$ est continue en $0$.

**Étape 2 — Montrer la discontinuité en $a\neq0$.**
Soit $a\neq0$. Il existe une suite de rationnels $r_n\to a$ et une suite d'irrationnels $s_n\to a$. Alors $f(r_n)=r_n\to a$ et $f(s_n)=0\to0$. Si $f$ était continue en $a$, les deux suites d'images tendraient vers $f(a)$, ce qui imposerait $a=0$, contradiction.

**Étape 3 — Conclure.**
La fonction $f$ est continue uniquement en $0$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « En $0$ seulement ».`,
    r`**Étape 1 — Étudier le cas $\alpha=0$.**
Pour $\alpha=0$ et $x\neq0$, $f_0(x)=\lvert x\rvert^0\sin\left(\dfrac1x\right)=\sin\left(\dfrac1x\right)$. Or cette fonction n'admet pas de limite en $0$ : avec $x_n=\dfrac1{2n\pi}\to0$, $f_0(x_n)=0$, tandis qu'avec $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}\to0$, $f_0(y_n)=1$. Donc $\alpha=0$ ne convient pas.

**Étape 2 — Vérifier le cas $\alpha=1$.**
Pour $\alpha=1$, pour $x\neq0$, $\lvert f_1(x)\rvert=\lvert x\rvert\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le\lvert x\rvert$. Quand $x\to0$, $\lvert x\rvert\to0$, donc $f_1(x)\to0=f_1(0)$ par le théorème des gendarmes. La fonction $f_1$ est donc continue en $0$.

**Étape 3 — Conclure.**
Le plus petit entier naturel $\alpha$ qui convient est donc $\alpha=1$. Pour tout $\alpha\ge1$, le même argument de majoration par $\lvert x\rvert^\alpha$ donnerait également la continuité.

> **Conclusion.** Le plus petit entier cherché est $\boxed{1}$.`,
    r`**Étape 1 — Analyser l'énoncé.**
On suppose $f$ continue en $a$ et $f(x_n)\to f(a)$. L'implication réciproque serait : si les images convergent vers $f(a)$, alors les antécédents convergent vers $a$. C'est faux en général, car la continuité ne donne aucune information sur l'injectivité locale de $f$.

**Étape 2 — Construire un contre-exemple.**
Prenons la fonction constante $f(x)=0$ sur $\mathbb{R}$, continue en $a=0$. Posons $x_n=1+\dfrac1n$ pour $n\ge1$. Alors $f(x_n)=0$ pour tout $n$, donc $f(x_n)\to0=f(0)$, mais $x_n\to1$ et non $0$.

**Étape 3 — Conclure.**
La suite $(x_n)$ vérifie bien $f(x_n)\to f(a)$ sans que $x_n\to a$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions B, C et D.**
La proposition B est la caractérisation séquentielle de la continuité : elle est vraie. La proposition C en est la contraposée : une suite témoin dont les images ne tendent pas vers $f(a)$ entraîne la discontinuité en $a$. Elle est vraie. La proposition D est l'autre sens de la caractérisation : elle est vraie.

**Étape 2 — Réfuter la proposition A.**
Tester seulement la suite $a+\dfrac1n$ ne suffit pas : cela ne teste que les points à droite de $a$. Considérons $f(x)=0$ si $x\ge0$ et $f(x)=1$ si $x<0$, en $a=0$. Pour $x_n=0+\dfrac1n=\dfrac1n$, on a $f(x_n)=0\to0=f(0)$, pourtant $f$ n'est pas continue en $0$ : avec $y_n=-\dfrac1n\to0$, on a $f(y_n)=1\to1\neq f(0)$.

**Étape 3 — Conclure.**
La proposition A est fausse, car il faut considérer toutes les suites tendant vers $a$, des deux côtés de $a$. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $f$ est continue en $a$, alors pour toute suite $(x_n)$ tendant vers $a$, on a $f(x_n)\to f(a)$. », la proposition C : « S'il existe une suite $(x_n)$ tendant vers $a$ telle que $f(x_n)$ ne tende pas vers $f(a)$, alors $f$ est discontinue en $a$. » et la proposition D : « Si pour toute suite $(x_n)$ tendant vers $a$, on a $f(x_n)\to f(a)$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Majorer les images d'une suite quelconque.**
Soit $(x_n)$ une suite tendant vers $0$. Pour $x_n\neq0$,
$$\lvert f(x_n)\rvert=\left\lvert x_n\sin\left(\frac1{x_n}\right)\right\rvert\le\lvert x_n\rvert,$$
car $\lvert\sin u\rvert\le1$ pour tout réel $u$. Si $x_n=0$, alors $f(x_n)=f(0)=0$, et l'inégalité $\lvert f(x_n)\rvert\le\lvert x_n\rvert=0$ reste vraie.

**Étape 2 — Passer à la limite.**
Comme $x_n\to0$, on a $\lvert x_n\rvert\to0$. Par le théorème des gendarmes, $\lvert f(x_n)\rvert\to0$, donc $f(x_n)\to0=f(0)$. Ce raisonnement vaut pour toute suite $x_n\to0$.

**Étape 3 — Conclure.**
Par la caractérisation séquentielle, $f$ est continue en $0$. La proposition A donne exactement cette démonstration. B est insuffisante (une seule suite ne suffit pas), C est fausse car le produit d'une suite qui tend vers $0$ par une quantité bornée tend vers $0$, et D est fausse car $f$ est bien définie en $0$.

> **Conclusion.** La bonne réponse est la proposition A : « Pour toute suite $(x_n)$ telle que $x_n\to0$, on a $\lvert f(x_n)\rvert\le\lvert x_n\rvert\to0=f(0)$, donc $f(x_n)\to f(0)$. ».`,
  ],
  "tle-continuite-p10-s6": [
    r`**Étape 1 — Énoncer la caractérisation séquentielle.**
Soit $f$ définie sur $D$ et $a$ adhérent à $D$. Pour $L\in\mathbb{R}$, on a $\lim_{x\to a}f(x)=L$ si et seulement si, pour toute suite $(u_n)$ d'éléments de $D$ telle que $u_n\neq a$ pour tout $n$ et $u_n\to a$, on a $f(u_n)\to L$.

**Étape 2 — Comparer les propositions.**
A est faux : une seule suite ne suffit pas à caractériser la limite. C est faux : il faut exclure $u_n=a$, sinon $f(a)$ pourrait ne pas être définie ou être différente de $L$. D est faux : il échange les rôles de $a$ et de $L$ dans les limites. B reprend exactement l'énoncé, avec l'exclusion $u_n\neq a$.

**Étape 3 — Conclure.**
La proposition correcte est B.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to a}f(x)=L$ si et seulement si pour toute suite $(u_n)$ de $D$ telle que $u_n\neq a$ pour tout $n$ et $u_n\to a$, on a $f(u_n)\to L$ ».`,
    r`**Étape 1 — Rappeler le cadre.**
Dans le théorème, $a$ est adhérent à $D$ et $f$ est définie sur $D$, mais pas nécessairement en $a$. Pour que $f(u_n)$ ait un sens et pour éviter le cas $u_n=a$, la caractérisation impose $u_n\neq a$ pour tout $n$.

**Étape 2 — Justifier l'exclusion.**
Si l'on autorisait $u_n=a$, la suite constante $u_n=a$ donnerait $f(u_n)=f(a)$, ce qui n'a pas de rapport avec la limite de $f$ en $a$ lorsque $f$ n'est pas continue ou n'est pas définie en $a$.

**Étape 3 — Conclure.**
La réponse est oui.

> **Conclusion.** La réponse est « oui » : la caractérisation séquentielle ne considère que des suites $(u_n)$ de $D$ telles que $u_n\neq a$ pour tout $n$ et $u_n\to a$.`,
    r`**Étape 1 — Calculer la limite de la suite.**
On a $u_n=1+\dfrac1n$ pour $n\ge1$, donc $u_n\to1$.

**Étape 2 — Appliquer la caractérisation séquentielle.**
La fonction $f(x)=x^2+1$ est polynomiale, donc $\lim_{x\to1}f(x)=f(1)=2$. Pour la suite $u_n\to1$, on obtient $f(u_n)\to2$.

**Étape 3 — Vérifier par le calcul direct.**
$$f(u_n)=\left(1+\frac1n\right)^2+1=2+\frac2n+\frac1{n^2}\to2.$$

> **Conclusion.** On a $\lim f(u_n)=\boxed{2}$.`,
    r`**Étape 1 — Simplifier $f(u_n)$.**
On a $\dfrac1{u_n}=\dfrac\pi2+2n\pi$. Donc
$$f(u_n)=\sin\left(\frac\pi2+2n\pi\right)=\sin\left(\frac\pi2\right)=1.$$

**Étape 2 — Conclure sur la suite.**
La suite $(f(u_n))$ est constante égale à $1$, donc elle converge vers $1$.

**Étape 3 — Éliminer les distracteurs.**
A $-1$ correspondrait à $-\frac\pi2+2n\pi$. B $0$ correspondrait à $n\pi$. D $+\infty$ est impossible car $\lvert\sin\rvert\le1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Déterminer le signe de $u_n$.**
Pour tout $n\ge1$, $-\dfrac1n\in[-1,0[$, donc sa partie entière vaut $-1$ :
$$f(u_n)=\lfloor u_n\rfloor=-1.$$

**Étape 2 — Calculer la limite.**
La suite $(f(u_n))$ est constante égale à $-1$, donc $\lim f(u_n)=-1$.

**Étape 3 — Interpréter.**
On a pourtant $u_n\to0$ et $f(0)=0$. Comme $f(u_n)\to-1\neq f(0)$, cela montre que la partie entière n'est pas continue en $0$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{-1}$.`,
    r`**Étape 1 — Simplifier $f(u_n)$.**
Pour $n\ge1$, $u_n=1+\dfrac1n\neq1$, donc
$$f(u_n)=\frac{u_n^2-1}{u_n-1}=u_n+1=2+\frac1n.$$

**Étape 2 — Calculer la limite.**
Comme $\dfrac1n\to0$, on obtient $f(u_n)\to2$.

**Étape 3 — Vérifier.**
On pouvait aussi invoquer $\lim_{x\to1}\dfrac{x^2-1}{x-1}=2$ : la suite $u_n$ tend vers $1$ sans jamais l'atteindre, donc la caractérisation séquentielle donne le même résultat.

> **Conclusion.** On a $\lim f(u_n)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est le sens direct du théorème : si la limite de $f$ en $a$ vaut $L$, toute suite de $D\setminus\{a\}$ tendant vers $a$ a son image qui tend vers $L$. A est vraie. C est la réciproque, également énoncée par le théorème. C est vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : une seule suite ne suffit pas, il faut que la propriété vaille pour toutes les suites. D est vraie : si $f$ avait pour limite $L''$ en $a$, le sens direct donnerait $f(u_n)\to L''$ et $f(v_n)\to L''$, donc $L=L'=L''$, ce qui contredit $L\neq L'$.

**Étape 3 — Conclure.**
Les propositions vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\lim_{x\to a}f(x)=L$, alors pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to L$. », la proposition C : « Si pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to L$, alors $\lim_{x\to a}f(x)=L$. » et la proposition D : « Si deux suites $(u_n)$ et $(v_n)$ de $D\setminus\{a\}$ tendent vers $a$ avec $f(u_n)\to L$, $f(v_n)\to L'$ et $L\neq L'$, alors $f$ n'a pas de limite en $a$. ».`,
    r`**Étape 1 — Étudier la suite proposée.**
Pour $u_n=-\dfrac1n$ ($n\ge1$), on a $u_n<0$ et $\lvert u_n\rvert\to0$, donc $u_n\to0$. De plus $-1<u_n<0$, donc $\lfloor u_n\rfloor=-1$ pour tout $n$.

**Étape 2 — Comparer à $f(0)$.**
On obtient $f(u_n)\to-1$, tandis que $f(0)=\lfloor0\rfloor=0$. Comme $-1\neq0$, la continuité de $f$ en $0$ est mise en défaut.

**Étape 3 — Éliminer les autres suites.**
A et C donnent des suites positives donc $\lfloor u_n\rfloor=0$, ce qui ne contredit pas $f(0)=0$. D ne tend pas vers $0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n=-\dfrac1n$ ».`,
    r`**Étape 1 — Pourquoi la limite n'existe pas.**
La fonction $f(x)=\sin\left(\dfrac1x\right)$ oscille entre $-1$ et $1$. Pour le montrer, on choisit les suites du cours : $u_n=\dfrac{1}{\frac\pi2+2n\pi}$ et $v_n=\dfrac{1}{-\frac\pi2+2n\pi}$.

**Étape 2 — Calculer les images.**
Les deux suites tendent vers $0$ et ne s'annulent jamais. Pourtant $f(u_n)=\sin\left(\frac\pi2+2n\pi\right)=1$ et $f(v_n)=\sin\left(-\frac\pi2+2n\pi\right)=-1$.

**Étape 3 — Conclure.**
Si $f$ admettait une limite $L$ en $0$, la caractérisation séquentielle imposerait $f(u_n)\to L$ et $f(v_n)\to L$, donc $L=1$ et $L=-1$, contradiction. La réponse est non.

> **Conclusion.** La réponse est « non » : $f(x)=\sin\left(\dfrac1x\right)$ n'admet pas de limite en $0$.`,
    r`**Étape 1 — Calculer la limite de la suite.**
On a $u_n=2+\dfrac{(-1)^n}{n}$ pour $n\ge1$. Comme $\dfrac{(-1)^n}{n}\to0$, on obtient $u_n\to2$.

**Étape 2 — Appliquer la continuité de $x^2$.**
La fonction $f(x)=x^2$ est continue en $2$, donc $\lim_{x\to2}f(x)=f(2)=4$. Par la caractérisation séquentielle, $f(u_n)\to4$.

**Étape 3 — Vérifier par le calcul.**
$$f(u_n)=\left(2+\frac{(-1)^n}{n}\right)^2=4+\frac{4(-1)^n}{n}+\frac1{n^2}\to4.$$

> **Conclusion.** On a $\lim f(u_n)=\boxed{4}$.`,
    r`**Étape 1 — Encadrer la fonction.**
Pour tout $x\neq0$, $\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le1$, donc
$$0\le\left\lvert x^2\sin\left(\frac1x\right)\right\rvert\le x^2.$$

**Étape 2 — Passer à la limite dans l'encadrement.**
Comme $x^2\to0$ quand $x\to0$, le théorème des gendarmes donne $\lim_{x\to0}x^2\sin\left(\dfrac1x\right)=0$. On peut aussi raisonner par suites : pour toute suite $u_n\to0$ avec $u_n\neq0$, $\lvert f(u_n)\rvert\le u_n^2\to0$, donc $f(u_n)\to0$ et la caractérisation séquentielle s'applique.

**Étape 3 — Conclure.**
La limite vaut $0$.

> **Conclusion.** On a $\lim_{x\to0}x^2\sin\left(\dfrac1x\right)=\boxed{0}$.`,
    r`**Étape 1 — Étudier le comportement de $f(x)=\sin\left(\dfrac1x\right)$ en $0$.**
Pour $u_n=\dfrac{1}{\frac\pi2+2n\pi}$ et $v_n=\dfrac{1}{-\frac\pi2+2n\pi}$, on a $u_n\to0$, $v_n\to0$, $u_n\neq0$, $v_n\neq0$.

**Étape 2 — Calculer les images.**
$$\sin\left(\frac1{u_n}\right)=\sin\left(\frac\pi2+2n\pi\right)=1,\qquad \sin\left(\frac1{v_n}\right)=\sin\left(-\frac\pi2+2n\pi\right)=-1.$$
Ainsi $f(u_n)\to1$ et $f(v_n)\to-1$ : deux limites différentes.

**Étape 3 — Éliminer les distracteurs.**
A est faux : il existe des suites de $D\setminus\{0\}$ qui tendent vers $0$. B est faux : $\lvert\sin\rvert\le1$, donc $f$ est bornée. C est faux : la question porte sur $x\to0$, non sur $x\to+\infty$. La seule explication correcte est D.

> **Conclusion.** La bonne réponse est la proposition D : « parce que les suites $u_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}$ et $v_n=\dfrac{1}{-\frac{\pi}{2}+2n\pi}$ tendent vers $0$ et vérifient $f(u_n)=1$ et $f(v_n)=-1$ ».`,
    r`**Étape 1 — Simplifier $f(u_n)$.**
Pour $u_n=\dfrac1n$, on a
$$f(u_n)=\frac{\sin(1/n)}{1/n}=n\sin\left(\frac1n\right).$$

**Étape 2 — Utiliser la limite de référence.**
En posant $t=\dfrac1n$, on a $t\to0$ quand $n\to+\infty$ et $\dfrac{\sin t}{t}\to1$. Donc $f(u_n)\to1$.

**Étape 3 — Interpréter.**
Cela illustre la caractérisation séquentielle : si la limite de $f(x)=\dfrac{\sin x}{x}$ en $0$ vaut $1$, alors nécessairement $f(1/n)\to1$ quand $n\to+\infty$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{1}$.`,
    r`**Étape 1 — Analyser la première situation.**
A : une suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$ avec $f(u_n)\to+\infty$ ne peut pas converger vers un réel fini $L$. Si la limite de $f$ en $a$ était réelle, le sens direct imposerait $f(u_n)\to L$. Donc pas de limite finie. A est vraie.

**Étape 2 — Poursuivre l'analyse.**
B : les deux suites tendent vers $a$ mais leurs images ont des limites différentes $1$ et $2$. Si $f$ avait une limite finie en $a$, toutes les deux tendraient vers cette même limite. Donc pas de limite finie. B est vraie. C : si $f(u_n)$ n'a pas de limite, $f$ ne peut pas avoir de limite finie en $a$, sinon $f(u_n)$ convergerait. C est vraie. D : une suite avec $f(u_n)\to0$ est compatible avec l'existence d'une limite en $a$ (par exemple $f(x)=x$, $a=0$). D est fausse.

**Étape 3 — Conclure.**
Les situations qui prouvent l'absence de limite finie sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Il existe une suite $(u_n)$ de $D\setminus\{a\}$ telle que $u_n\to a$ et $f(u_n)\to+\infty$. », la proposition B : « Il existe deux suites $(u_n)$ et $(v_n)$ de $D\setminus\{a\}$ telles que $u_n\to a$, $v_n\to a$, $f(u_n)\to1$ et $f(v_n)\to2$. » et la proposition C : « Il existe une suite $(u_n)$ de $D\setminus\{a\}$ telle que $u_n\to a$ et $f(u_n)$ n'a pas de limite. ».`,
    r`**Étape 1 — Majorer la fonction.**
Pour tout $x\neq0$, $\left\lvert x\sin\left(\dfrac1x\right)\right\rvert\le\lvert x\rvert$, car $\left\lvert\sin\left(\dfrac1x\right)\right\rvert\le1$.

**Étape 2 — Appliquer la caractérisation séquentielle.**
Soit $(u_n)$ une suite de $\mathbb{R}^*$ tendant vers $0$. Alors $\lvert f(u_n)\rvert\le\lvert u_n\rvert\to0$, donc $f(u_n)\to0$. La caractérisation séquentielle donne $\lim_{x\to0}x\sin\left(\dfrac1x\right)=0$.

**Étape 3 — Conclure.**
Cette limite est finie : la réponse est oui.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to0}x\sin\left(\dfrac1x\right)=0$.`,
    r`**Étape 1 — Rappeler la négation de la limite.**
Si $\lim_{x\to a}f(x)\neq L$, alors il existe $\varepsilon>0$ tel que, pour tout $\delta>0$, il existe $x\in D$ avec $0<\lvert x-a\rvert<\delta$ et $\lvert f(x)-L\rvert\ge\varepsilon$.

**Étape 2 — Construire la suite.**
Pour chaque $n\ge0$, on choisit $\delta=\dfrac{1}{n+1}$ : il existe $u_n\in D$ tel que $0<\lvert u_n-a\rvert<\dfrac{1}{n+1}$ et $\lvert f(u_n)-L\rvert\ge\varepsilon$. Par les gendarmes, $\lvert u_n-a\rvert\to0$, donc $u_n\to a$, et $u_n\neq a$ pour tout $n$.

**Étape 3 — Conclure.**
Ainsi $f(u_n)$ ne tend pas vers $L$, ce qui contredit l'hypothèse. Les autres propositions ne décrivent pas la construction par contraposée. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « On choisit $u_n$ tel que $0<\lvert u_n-a\rvert<\dfrac{1}{n+1}$ et $\lvert f(u_n)-L\rvert\ge\varepsilon$. ».`,
    r`**Étape 1 — Exprimer l'écart.**
Pour $u_n=1+\dfrac1n$,
$$f(u_n)-1=\left(1+\frac1n\right)^2-1=\frac2n+\frac1{n^2}=\frac{2n+1}{n^2}.$$
Cette quantité est positive et décroissante en $n$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\dfrac{2n+1}{n^2}<\dfrac1{100}$, soit $n^2-200n-100>0$. Les racines de $n^2-200n-100$ sont $100\pm10\sqrt{101}$ ; la racine positive vaut environ $200{,}5$. Donc l'inégalité est vraie pour $n\ge201$.

**Étape 3 — Vérifier le rang $200$.**
Pour $n=200$ : $\dfrac{401}{40000}=0{,}010025>\dfrac1{100}$. Pour $n=201$ : $\dfrac{403}{40401}\approx0{,}009975<\dfrac1{100}$. Le plus petit entier est donc $201$.

> **Conclusion.** Le plus petit entier est $N=\boxed{201}$.`,
    r`**Étape 1 — Majorer $\lvert f(x)\rvert$.**
Pour tout $x\in\mathbb{R}$, $\lvert f(x)\rvert=\lvert x\rvert$ : en effet, si $x\in\mathbb{Q}$, $f(x)=x$ ; si $x\notin\mathbb{Q}$, $f(x)=-x$ ; dans les deux cas $\lvert f(x)\rvert=\lvert x\rvert$.

**Étape 2 — Appliquer la caractérisation séquentielle.**
Soit $(u_n)$ une suite de $\mathbb{R}^*$ tendant vers $0$. Alors $\lvert f(u_n)\rvert=\lvert u_n\rvert\to0$, donc $f(u_n)\to0$. Comme cela vaut pour toute suite $u_n\to0$ avec $u_n\neq0$, la caractérisation séquentielle donne $\lim_{x\to0}f(x)=0$.

**Étape 3 — Conclure.**
La limite est $0$.

> **Conclusion.** On a $\lim_{x\to0}f(x)=\boxed{0}$.`,
    r`**Étape 1 — Construire deux suites.**
Pour $n\ge1$, posons $u_n=\dfrac1n$ et $v_n=\dfrac{\sqrt2}{n}$. Les deux suites tendent vers $0$ et ne s'annulent jamais.

**Étape 2 — Calculer les images.**
$u_n$ est rationnel, donc $f(u_n)=1$ pour tout $n$ et $f(u_n)\to1$. $v_n$ est irrationnel, donc $f(v_n)=0$ pour tout $n$ et $f(v_n)\to0$.

**Étape 3 — Conclure.**
Les deux limites sont différentes ($1\neq0$). Par contraposée de la caractérisation séquentielle, $f$ n'admet pas de limite en $0$.

> **Conclusion.** La réponse est « non » : la fonction $f$ n'admet pas de limite en $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le sens direct de la caractérisation séquentielle pour la limite $+\infty$ : si $\lim_{x\to a}f(x)=+\infty$, toute suite de $D\setminus\{a\}$ tendant vers $a$ vérifie $f(u_n)\to+\infty$. A est vraie. B est la réciproque énoncée par le théorème. B est vraie.

**Étape 2 — Réfuter C et D.**
C est fausse : la limite en $a$ ne suppose pas que $f$ soit définie en $a$ ; par exemple $f(x)=\dfrac1{x^2}$ tend vers $+\infty$ en $0$ sans être définie en $0$. D est fausse : une seule suite ne suffit pas, il faut que la propriété vaille pour toutes les suites tendant vers $a$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\lim_{x\to a}f(x)=+\infty$, alors pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to+\infty$. » et la proposition B : « Si pour toute suite $(u_n)$ de $D\setminus\{a\}$ tendant vers $a$, $f(u_n)\to+\infty$, alors $\lim_{x\to a}f(x)=+\infty$. ».`,
  ],
  "tle-continuite-p10-s7": [
    r`**Étape 1 — Énoncer le corollaire.**
Si $f$ est définie sur $D$ et continue en $a\in D$, alors pour toute suite $(u_n)$ d'éléments de $D$ telle que $u_n\to a$, on a $f(u_n)\to f(a)$. La réciproque est vraie aussi.

**Étape 2 — Éliminer les distracteurs.**
B est faux : une seule suite ne suffit pas. C est faux : il inverse le sens de l'implication et confond continuité et continuité de la réciproque. D est faux : la continuité n'interdit pas $f(u_n)=f(a)$ pour une suite tendant vers $a$ (suite constante par exemple).

**Étape 3 — Conclure.**
La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue en $a$ si et seulement si pour toute suite $(u_n)$ du domaine de $f$ telle que $u_n\to a$, on a $f(u_n)\to f(a)$. »`,
    r`**Étape 1 — Appliquer le corollaire.**
Par hypothèse, $f$ est continue en $a$ et $u_n\to a$. Le corollaire de continuité et suites donne directement $f(u_n)\to f(a)$.

**Étape 2 — Vérifier les hypothèses.**
La suite $(u_n)$ est bien à valeurs dans le domaine de $f$, et sa limite $a$ appartient à ce domaine puisque $f$ y est définie et continue. Aucune autre hypothèse n'est nécessaire.

**Étape 3 — Conclure.**
L'affirmation est vraie.

> **Conclusion.** La réponse est « oui » : si $f$ est continue en $a$ et $u_n\to a$, alors $f(u_n)\to f(a)$.`,
    r`**Étape 1 — Calculer la limite de la suite.**
$u_n=2+\dfrac1n\to2$.

**Étape 2 — Utiliser la continuité.**
$f(x)=x^2+3x$ est une fonction polynôme, donc continue sur $\mathbb{R}$, en particulier en $2$. La suite $(u_n)$ est à valeurs dans le domaine de $f$ et tend vers $2$ : le corollaire de continuité et suites donne $f(u_n)\to f(2)=2^2+3\times2=10$.

**Étape 3 — Vérifier par le calcul.**
$$f(u_n)=\left(2+\frac1n\right)^2+3\left(2+\frac1n\right)=10+\frac7n+\frac1{n^2}.$$
Comme $\dfrac1n\to0$ et $\dfrac1{n^2}\to0$, on retrouve bien $f(u_n)\to10$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{10}$.`,
    r`**Étape 1 — Analyser ce que donne la suite.**
Pour $u_n=\dfrac1n$, on a $u_n>0$, donc $f(u_n)=\lfloor u_n\rfloor=0$ et $f(0)=0$. Ainsi $f(u_n)\to f(0)$ pour cette suite.

**Étape 2 — Distinguer le cas particulier de la continuité.**
Le corollaire exige que $f(u_n)\to f(a)$ pour toute suite $u_n\to a$, pas seulement pour une suite. Ici la suite $v_n=-\dfrac1n$ donne $\lfloor v_n\rfloor=-1\to-1\neq f(0)$ : $f$ n'est pas continue en $0$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux comme conclusions tirées de la seule suite $u_n$ : B énonce un résultat vrai mais non démontré par cette suite. D est faux : la limite de $f$ en $0$ n'existe pas, mais cela ne se lit pas dans $u_n=1/n$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « seulement que $f(u_n)\to f(0)$ pour cette suite, pas la continuité de $f$ en $0$ ».`,
    r`**Étape 1 — Calculer $f(u_n)$.**
Pour $u_n=\dfrac1{n^2}$ ($n\ge1$), on a $u_n>0$, donc $u_n$ appartient au domaine de $f(x)=\sqrt{x}$ et
$$f(u_n)=\sqrt{\frac1{n^2}}=\frac1n.$$

**Étape 2 — Calculer la limite.**
Comme $u_n\to0$ et que la fonction racine carrée est continue en $0$, le corollaire de continuité et suites donne $f(u_n)\to f(0)=\sqrt0=0$. Le calcul direct confirme ce résultat puisque $\dfrac1n\to0$.

**Étape 3 — Conclure.**
La limite vaut $0$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{0}$.`,
    r`**Étape 1 — Calculer la limite de la suite.**
On a $u_n=\dfrac\pi6+\dfrac1n$ pour $n\ge1$. Comme $\dfrac1n\to0$, on obtient $u_n\to\dfrac\pi6$.

**Étape 2 — Utiliser la continuité de sinus.**
La fonction $f(x)=\sin x$ est continue sur $\mathbb{R}$, donc en $\dfrac\pi6$. Le corollaire de continuité et suites permet d'écrire
$$\lim f(u_n)=f\left(\frac\pi6\right)=\sin\left(\frac\pi6\right)=\frac12.$$

**Étape 3 — Conclure.**
La limite vaut $0{,}5$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le sens direct du corollaire. A est vraie. B en est la réciproque, énoncée par le corollaire lorsque $f$ est définie sur $D$ et $a\in D$. B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : une seule suite satisfaisant $f(u_n)\to f(a)$ ne suffit pas, c'est le cas de la partie entière avec $u_n=1/n$. D est vraie : si $g$ est continue en $a$, alors $g(u_n)\to g(a)$ pour toute suite $u_n\to a$ ; comme $f$ est continue en $g(a)$, on obtient alors $f(g(u_n))\to f(g(a))$.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue en $a$, alors pour toute suite $(u_n)$ du domaine tendant vers $a$, $f(u_n)\to f(a)$. », la proposition B : « Si pour toute suite $(u_n)$ du domaine tendant vers $a$, $f(u_n)\to f(a)$, alors $f$ est continue en $a$. » et la proposition D : « Si $g$ est continue en $a$ et $f$ est continue en $g(a)$, alors $f\circ g$ est continue en $a$. ».`,
    r`**Étape 1 — Majorer l'écart à $f(0)$.**
$f(0)=0$ et pour $x\neq0$,
$$\lvert f(x)-f(0)\rvert=\left\lvert x\sin\left(\frac1x\right)\right\rvert\le\lvert x\rvert.$$

**Étape 2 — Appliquer le corollaire.**
Pour toute suite $(u_n)$ de $\mathbb{R}^*$ tendant vers $0$, on a $\lvert f(u_n)\rvert\le\lvert u_n\rvert\to0$, donc $f(u_n)\to0=f(0)$. Par le corollaire de continuité et suites, $f$ est continue en $0$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : le fait que $\sin(1/x)$ n'ait pas de limite ne contredit pas la continuité de $x\sin(1/x)$. C est faux : $f$ est définie en $0$ par $f(0)=0$. D est faux : $f(u_n)$ n'est pas identiquement nulle. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « oui car $\left\lvert x\sin\left(\dfrac1x\right)\right\rvert\le\lvert x\rvert$ et $\lvert x\rvert\to0=f(0)$ ».`,
    r`**Étape 1 — Utiliser une suite tendant vers $0$.**
Soit $u_n=-\dfrac1n$. On a $u_n\to0$. Or pour $n\ge1$, $-1<u_n<0$, donc $\lfloor u_n\rfloor=-1$.

**Étape 2 — Comparer à $f(0)$.**
Ainsi $f(u_n)\to-1$ tandis que $f(0)=\lfloor0\rfloor=0$. Les deux valeurs diffèrent.

**Étape 3 — Conclure.**
Le corollaire n'est pas vérifié pour cette suite : $f$ n'est pas continue en $0$. La réponse est non.

> **Conclusion.** La réponse est « non » : la partie entière n'est pas continue en $0$ (par exemple $\lfloor-1/n\rfloor=-1\to-1\neq0=\lfloor0\rfloor$).`,
    r`**Étape 1 — Calculer la limite de la suite.**
On a $u_n=\pi-\dfrac1n$ pour $n\ge1$. Comme $\dfrac1n\to0$, on obtient $u_n\to\pi$.

**Étape 2 — Utiliser la continuité de cosinus.**
La fonction $f(x)=\cos x$ est continue sur $\mathbb{R}$, en particulier en $\pi$. Par le corollaire de continuité et suites,
$$\lim f(u_n)=\cos(\pi)=-1.$$

**Étape 3 — Vérifier.**
On peut aussi écrire $u_n=\pi-h$ avec $h=\dfrac1n\to0$. La formule $\cos(\pi-h)=-\cos h$ donne $f(u_n)=-\cos\left(\dfrac1n\right)$, et comme $\cos h\to\cos0=1$, on retrouve $f(u_n)\to-1$.

> **Conclusion.** On a $\lim f(u_n)=\boxed{-1}$.`,
    r`**Étape 1 — Encadrer la partie entière.**
Pour tout $x\neq0$, on a $\dfrac1x-1<\left\lfloor\dfrac1x\right\rfloor\le\dfrac1x$. En multipliant par $x^2>0$ :
$$x-x^2<x^2\left\lfloor\frac1x\right\rfloor\le x.$$

**Étape 2 — Conclure par comparaison.**
Quand $x\to0$, $x-x^2\to0$ et $x\to0$. Le théorème des gendarmes donne
$$\lim_{x\to0}x^2\left\lfloor\frac1x\right\rfloor=0.$$

**Étape 3 — Interpréter par les suites.**
Pour toute suite $u_n\to0$ avec $u_n\neq0$, on a $u_n-u_n^2<f(u_n)\le u_n$, donc $f(u_n)\to0$ : la fonction prolongée par $f(0)=0$ serait continue en $0$.

> **Conclusion.** On a $\lim_{x\to0}x^2\left\lfloor\dfrac1x\right\rfloor=\boxed{0}$.`,
    r`**Étape 1 — Calculer $g(u_n)$.**
$u_n\to1$ et $g(x)=x^2+3$ est continue en $1$, donc $g(u_n)\to g(1)=4$.

**Étape 2 — Composer avec $f$.**
La fonction $f(x)=\sqrt x$ est continue en $4$, donc $f(g(u_n))\to f(4)=\sqrt4=2$.

**Étape 3 — Éliminer les distracteurs.**
On peut aussi écrire $g(u_n)=u_n^2+3\to4$, puis $\sqrt{g(u_n)}\to2$. Les valeurs $1$ et $4$ sont respectivement la limite de $u_n$ et celle de $g(u_n)$, pas de la composée. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « vers $2$ ».`,
    r`**Étape 1 — Majorer $\lvert f(x)\rvert$.**
Pour tout $x\in\mathbb{R}$, dans les deux cas (rationnel ou irrationnel), $\lvert f(x)\rvert=x^2$.

**Étape 2 — Appliquer la caractérisation.**
Soit $(u_n)$ une suite tendant vers $0$. Alors $\lvert f(u_n)\rvert=u_n^2\to0$, donc $f(u_n)\to0=f(0)$. Comme c'est vrai pour toute suite $u_n\to0$, le corollaire montre que $f$ est continue en $0$.

**Étape 3 — Conclure.**
La réponse est oui.

> **Conclusion.** La réponse est « oui » : $f$ est continue en $0$, car $\lvert f(x)\rvert=x^2\to0=f(0)$.`,
    r`**Étape 1 — Vérifier les fonctions continues.**
A : $x\sin(1/x)$ prolongée par $0$ vérifie $\lvert f(x)\rvert\le\lvert x\rvert\to0=f(0)$, donc $f$ est continue en $0$. A est vraie. C : $x^2\sin(1/x)$ prolongée par $0$ vérifie $\lvert f(x)\rvert\le x^2\to0=f(0)$, donc continue en $0$. C est vraie.

**Étape 2 — Réfuter les autres.**
B : $\lfloor-1/n\rfloor=-1\to-1\neq0=\lfloor0\rfloor$, donc la partie entière n'est pas continue en $0$. B est fausse. D : la suite $1/n$ donne $f(1/n)=1$ et la suite $\sqrt2/n$ donne $f(\sqrt2/n)=0$ ; les limites diffèrent, donc l'indicatrice de $\mathbb{Q}$ n'est pas continue en $0$. D est fausse.

**Étape 3 — Conclure.**
Les fonctions continues en $0$ sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto x\sin\left(\dfrac1x\right)$ prolongée par $f(0)=0$ » et la proposition C : « $x\mapsto x^2\sin\left(\dfrac1x\right)$ prolongée par $f(0)=0$ ».`,
    r`**Étape 1 — Calculer la limite de la suite.**
$u_n=4+\dfrac1n\to4$.

**Étape 2 — Étudier la composée.**
$g(x)=\sqrt x$ est continue en $4$, donc $g(u_n)\to\sqrt4=2$. Puis $f(x)=x^2+1$ est continue en $2$, donc $f(g(u_n))\to f(2)=2^2+1=5$.

**Étape 3 — Vérifier.**
On a directement $(f\circ g)(u_n)=u_n+1$, car $\left(\sqrt{u_n}\right)^2+1=u_n+1$, et $u_n+1\to5$.

> **Conclusion.** On a $\lim (f\circ g)(u_n)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est le corollaire. A est vraie. B : si $f(u_n)\to f(a)$, la suite $(f(u_n))$ est convergente, donc bornée. B est vraie. D : si $u_n\to a$ et $v_n\to a$, alors $f(u_n)\to f(a)$ et $f(v_n)\to f(a)$, donc $f(u_n)-f(v_n)\to0$. D est vraie.

**Étape 2 — Réfuter C.**
C est fausse : la continuité n'impose pas que $f$ prenne des valeurs différentes de $f(a)$ sur un voisinage épointé. Par exemple, si $f$ est la fonction constante égale à $f(a)$ et $u_n=a+\dfrac1n$, alors $u_n\to a$, $u_n\neq a$ et pourtant $f(u_n)=f(a)$ pour tout $n$. C est donc fausse.

**Étape 3 — Conclure.**
L'unique affirmation fausse est C.

> **Conclusion.** La bonne réponse est la proposition C : « Si $(u_n)$ est une suite du domaine telle que $u_n\to a$ et $u_n\neq a$, alors $f(u_n)\neq f(a)$ pour tout $n$. ».`,
    r`**Étape 1 — Étudier la continuité en $0$.**
Pour tout $x$, $\lvert f(x)\rvert\le\lvert x\rvert$ (car $\lvert f(x)\rvert=\lvert x\rvert$ si $x\in\mathbb{Q}$ et $f(x)=0$ sinon). Donc $f(x)\to0=f(0)$ quand $x\to0$, et $f$ est continue en $0$.

**Étape 2 — Montrer la discontinuité ailleurs.**
Soit $a\neq0$. Par densité de $\mathbb{Q}$ et de $\mathbb{R}\setminus\mathbb{Q}$, il existe une suite de rationnels $r_n\to a$ et une suite d'irrationnels $s_n\to a$. Alors $f(r_n)=r_n\to a$ et $f(s_n)=0\to0$. Comme $a\neq0$, les deux limites diffèrent : $f$ n'est pas continue en $a$.

**Étape 3 — Conclure.**
La fonction n'est continue qu'en $0$.

> **Conclusion.** L'unique réel où $f$ est continue est $a=\boxed{0}$.`,
    r`**Étape 1 — Construire deux suites tendant vers $1$.**
Prenons $u_n=1+\dfrac1n$, qui est rationnel, et $v_n=1+\dfrac{\sqrt2}{n}$, qui est irrationnel. Les deux suites tendent vers $1$ et ne valent jamais $1$.

**Étape 2 — Calculer les images.**
On a $f(u_n)=u_n^2\to1$ et $f(v_n)=-v_n^2\to-1$. Les deux limites sont différentes.

**Étape 3 — Conclure.**
Si $f$ était continue en $1$, le corollaire imposerait $f(u_n)\to f(1)$ et $f(v_n)\to f(1)$, donc $1=-1$, contradiction. La fonction n'est pas continue en $1$.

> **Conclusion.** La réponse est « non » : $f(u_n)\to1$ et $f(v_n)\to-1$ avec $u_n\to1$ et $v_n\to1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f$ est continue en $a$ et $g$ en $f(a)$, alors $u_n\to a$ donne $f(u_n)\to f(a)$ puis $g(f(u_n))\to g(f(a))$ : $g\circ f$ est continue en $a$. A est vraie. B est le résultat sur la somme et le produit de fonctions continues en $a$. B est vraie.

**Étape 2 — Réfuter C et D.**
C est fausse : si $g$ est l'indicatrice des rationnels (discontinue partout) et $f$ est la fonction constante $0$ (continue), alors $f\circ g=0$ est continue partout. D est fausse : la négation de « pour toute suite $u_n\to a$, $f(u_n)\to f(a)$ » est « il existe une suite $u_n\to a$ telle que $f(u_n)$ ne tend pas vers $f(a)$ », et non « pour toute suite ». Par exemple la partie entière n'est pas continue en $0$, mais $f(1/n)=0\to f(0)$ sur une suite particulière.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue en $a$ et $g$ est continue en $f(a)$, alors $g\circ f$ est continue en $a$. » et la proposition B : « Si $f$ et $g$ sont continues en $a$, alors $f+g$ et $fg$ sont continues en $a$. ».`,
    r`**Étape 1 — Simplifier le quotient.**
Pour $x\neq1$ et $x>-3$,
$$f(x)=\frac{\sqrt{x+3}-2}{x-1}=\frac{(\sqrt{x+3}-2)(\sqrt{x+3}+2)}{(x-1)(\sqrt{x+3}+2)}=\frac{x-1}{(x-1)(\sqrt{x+3}+2)}=\frac1{\sqrt{x+3}+2}.$$

**Étape 2 — Calculer la limite en $1$.**
La fonction $x\mapsto\sqrt{x+3}+2$ est continue en $1$ et vaut $\sqrt4+2=4$. Donc $f(x)\to\dfrac14$ quand $x\to1$, y compris par la caractérisation séquentielle : pour toute suite $u_n\to1$, $f(u_n)\to\dfrac14$.

**Étape 3 — Conclure sur la continuité.**
En posant $f(1)=\dfrac14$, on obtient $\lim_{x\to1}f(x)=f(1)$, donc $f$ est continue en $1$. La valeur cherchée est $a=\dfrac14=0{,}25$.

> **Conclusion.** On a $a=\boxed{0.25}$.`,
  ],
  "tle-continuite-p10-s8": [
    r`**Étape 1 — Rappeler la propriété fondamentale.**
Dans $\mathbb{R}$, toute partie non vide et majorée possède une borne supérieure, c'est-à-dire un plus petit majorant. C'est cette propriété qui est utilisée pour démontrer le théorème des valeurs intermédiaires par borne supérieure.

**Étape 2 — Éliminer les distracteurs.**
B est faux : $\mathbb{R}$ lui-même est non vide et n'a pas de plus grand élément. C est faux : $\mathbb{R}$ est infini. D est faux : une partie majorée n'a pas toujours de plus grand élément, par exemple $[0,1[$ a pour borne supérieure $1$ sans que $1$ y appartienne.

**Étape 3 — Conclure.**
La propriété correcte est A.

> **Conclusion.** La bonne réponse est la proposition A : « Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure. »`,
    r`**Étape 1 — Énoncer la propriété.**
La propriété fondamentale de $\mathbb{R}$ affirme que toute partie $A$ non vide et majorée de $\mathbb{R}$ admet une borne supérieure $\sup A$, définie comme le plus petit des majorants de $A$.

**Étape 2 — Vérifier son rôle.**
C'est précisément cette propriété qui permet, dans la démonstration du théorème des valeurs intermédiaires, d'affirmer l'existence de $c=\sup A$ pour $A=\{x\in[a,b]\mid f(x)\le k\}$. Dans $\mathbb{Q}$, la propriété est fausse.

**Étape 3 — Conclure.**
La réponse est oui.

> **Conclusion.** La réponse est « oui » : toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure.`,
    r`**Étape 1 — Montrer que $2$ majore $A$.**
Pour tout $x\in A=[0,2[$, on a $x<2$, donc $2$ est un majorant de $A$.

**Étape 2 — Montrer que tout majorant est supérieur ou égal à $2$.**
Soit $M<2$. Si $M<0$, alors $0\in A$ et $0>M$, donc $M$ ne majore pas $A$. Si $0\le M<2$, prenons $x=\dfrac{M+2}{2}$ : alors $M<x<2$, donc $x\in A$ et $x>M$, ainsi $M$ ne majore pas $A$.

**Étape 3 — Conclure.**
Le plus petit majorant de $A$ est donc $2$, qui n'appartient pas à $A$.

> **Conclusion.** On a $\sup[0,2[=\boxed{2}$.`,
    r`**Étape 1 — Montrer que $1$ majore $A$.**
Pour $n\ge1$, $u_n=1-\dfrac1n<1$, donc $1$ est un majorant de $A$. De plus, $0\in A$ (pour $n=1$) donc $A$ est non vide.

**Étape 2 — Montrer que c'est le plus petit majorant.**
Soit $M<1$. Alors $1-M>0$. Pour $n$ assez grand, $\dfrac1n<1-M$, donc $u_n=1-\dfrac1n>M$. Ainsi $M$ n'est pas un majorant de $A$.

**Étape 3 — Éliminer les distracteurs.**
A $0$ est le minimum de $A$, pas sa borne supérieure. $1$ n'appartient pas à $A$ mais en est la borne supérieure : C est faux, D est faux car $A$ est majorée par $1$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Analyser l'ensemble dans $\mathbb{Q}$.**
Soit $A_0=\{q\in\mathbb{Q}\mid q^2<2\}$. Il est non vide car $0\in A_0$, et majoré dans $\mathbb{Q}$ par $2$ : si $q\ge2$, alors $q^2\ge4>2$.

**Étape 2 — Montrer l'absence de borne supérieure dans $\mathbb{Q}$.**
Supposons que $M\in\mathbb{Q}$ soit le plus petit majorant rationnel de $A_0$. On ne peut pas avoir $M^2<2$, car il existerait un rationnel $q$ avec $M<q<\sqrt2$, d'où $q\in A_0$ et $q>M$. Donc $M>\sqrt2$. Par densité de $\mathbb{Q}$, il existe $M'\in\mathbb{Q}$ avec $\sqrt2<M'<M$. Alors $M'$ majore aussi $A_0$, ce qui contredit la minimalité de $M$. Il n'y a donc pas de borne supérieure dans $\mathbb{Q}$.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : l'ensemble des rationnels $q$ tels que $q^2<2$ n'a pas de borne supérieure dans $\mathbb{Q}$.`,
    r`**Étape 1 — Montrer que $1$ majore l'ensemble.**
Pour tout entier $n\ge0$, $\dfrac{n}{n+1}<1$, donc $1$ est un majorant de $A=\left\{\dfrac{n}{n+1}\mid n\ge0\right\}$.

**Étape 2 — Montrer que c'est le plus petit majorant.**
Soit $M<1$. Pour $n$ assez grand tel que $\dfrac{1}{n+1}<1-M$, on a
$$u_n=\frac{n}{n+1}=1-\frac1{n+1}>M.$$
Donc $M$ n'est pas un majorant de $A$.

**Étape 3 — Conclure.**
Le plus petit majorant est $1$.

> **Conclusion.** On a $\sup A=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la définition de la borne supérieure : $M$ est un majorant de $A$. A est vraie. B est la caractérisation du plus petit majorant : si tout $a\in A$ vérifiait $a\le m$ pour un $m<M$, alors $m$ serait un majorant plus petit que $M$. B est vraie. D : si $M\in A$, alors $M$ majore $A$ et appartient à $A$, c'est donc le maximum de $A$. D est vraie.

**Étape 2 — Réfuter C.**
C est fausse : la borne supérieure n'appartient pas toujours à l'ensemble. Par exemple, pour $A=\left\{1-\dfrac1n\mid n\ge1\right\}$, on a $\sup A=1$ mais $1\notin A$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $M$ est un majorant de $A$. », la proposition B : « Pour tout réel $m<M$, il existe $a\in A$ tel que $a>m$. » et la proposition D : « Si $M\in A$, alors $M$ est le maximum de $A$. ».`,
    r`**Étape 1 — Utiliser l'hypothèse sur $f(a)$.**
Après avoir remplacé $f$ par $-f$ si nécessaire, on a $f(a)\le k$. Comme $a\in[a,b]$, le réel $a$ vérifie bien $f(a)\le k$, donc $a\in A$.

**Étape 2 — Éliminer les distracteurs.**
A est faux : $b\in A$ équivaudrait à $f(b)\le k$, ce qui n'est pas garanti (on a seulement $f(b)\ge k$). C est faux : la continuité de $f$ ne dit rien sur le signe de $f(a)-k$. D est faux : $0$ n'appartient pas nécessairement à $[a,b]$. Seule la proposition B convient.

**Étape 3 — Conclure.**
$A$ est non vide car $a\in A$.

> **Conclusion.** La bonne réponse est la proposition B : « car $a\in A$ ».`,
    r`**Étape 1 — Déterminer l'ensemble $A$.**
Pour $x\in[0,3]$, on a $x\ge0$ et $x^2\le2\iff x\le\sqrt2$. Donc $A=[0,\sqrt2]$.

**Étape 2 — Identifier le plus petit majorant.**
L'ensemble $A$ est non vide et majoré ; son plus grand élément est $\sqrt2$, donc $\sup A=\sqrt2$.

**Étape 3 — Conclure.**
La borne supérieure vaut bien $\sqrt2$, qui appartient à $A$ : la réponse est oui.

> **Conclusion.** La réponse est « oui » : $\sup A=\sqrt2$.`,
    r`**Étape 1 — Identifier $A$.**
Pour $x\in[0,1]$, on a $x^2<\dfrac12\iff 0\le x<\dfrac{1}{\sqrt2}$. Donc
$$A=\left[0,\frac1{\sqrt2}\right[.$$

**Étape 2 — Calculer la borne supérieure.**
L'ensemble $A$ est un intervalle non vide et majoré. Son plus petit majorant est $\dfrac1{\sqrt2}$, donc $(\sup A)^2=\left(\dfrac1{\sqrt2}\right)^2=\dfrac12$.

**Étape 3 — Vérifier la caractérisation du sup.**
Le réel $\dfrac1{\sqrt2}$ majore bien $A$ puisqu'il est sa borne droite. Pour tout $M<\dfrac1{\sqrt2}$, les réels $x$ compris entre $\max\left(0,M\right)$ et $\dfrac1{\sqrt2}$ appartiennent à $A$ et dépassent $M$ : aucun $M$ plus petit n'est un majorant.

**Étape 4 — Conclure.**
La valeur demandée est $0{,}5$.

> **Conclusion.** On a $(\sup A)^2=\boxed{0.5}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
Pour $x\in[0,3]$, on a $x^2-2x=x(x-2)$. Sur $[0,2]$, les deux facteurs sont de signes contraires ou nuls, donc le produit est négatif ou nul ; sur $]2,3]$, les deux facteurs sont strictement positifs, donc le produit est strictement positif. Ainsi
$$A=\{x\in[0,3]\mid x^2-2x\le0\}=[0,2].$$

**Étape 2 — Identifier le plus petit majorant.**
L'intervalle $[0,2]$ admet $2$ comme plus grand élément : $2$ majore $A$ et $2\in A$. Par conséquent $\sup A=2$.

**Étape 3 — Vérifier.**
Tout $M<2$ n'est pas un majorant : si $M<0$, alors $0\in A$ et $0>M$ ; si $0\le M<2$, le réel $x=\dfrac{M+2}{2}$ vérifie $M<x<2$, donc $x\in A$ et $x>M$.

**Étape 4 — Conclure.**
La borne supérieure vaut $2$.

> **Conclusion.** On a $\sup A=\boxed{2}$.`,
    r`**Étape 1 — Construire la suite $x_n$.**
Comme $c=\sup A$ est le plus petit majorant de $A$, le réel $c-\dfrac1n$ n'est pas un majorant de $A$. Il existe donc $x_n\in A$ tel que $c-\dfrac1n<x_n\le c$.

**Étape 2 — Passer à la limite.**
On a $c-\dfrac1n\to c$ et $x_n$ est encadré par $c-\dfrac1n$ et $c$, donc $x_n\to c$ par les gendarmes. Comme $f$ est continue en $c\in[a,b]$, $f(x_n)\to f(c)$. Or $x_n\in A$, donc $f(x_n)\le k$ pour tout $n$. Le passage à la limite dans les inégalités donne $f(c)\le k$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : on ne peut pas appliquer le théorème des valeurs intermédiaires, c'est ce qu'on cherche à démontrer. B est faux : $c$ n'est pas nécessairement dans $A$. D est faux : on n'utilise pas la croissance de $f$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « On choisit pour chaque $n$ un $x_n\in A$ tel que $c-\dfrac1n<x_n\le c$, on a $x_n\to c$, puis $f(x_n)\to f(c)$ par continuité et $f(x_n)\le k$. ».`,
    r`**Étape 1 — Identifier l'ensemble.**
Pour $x\in[0,2]$, on a $x\ge0$ et $x^2\le3\iff x\le\sqrt3$. De plus $\sqrt3<2$ car $3<4$. Donc
$$A=\{x\in[0,2]\mid x^2\le3\}=[0,\sqrt3].$$

**Étape 2 — Calculer la borne supérieure.**
L'intervalle $[0,\sqrt3]$ est non vide et majoré ; son plus grand élément est $\sqrt3$, donc son plus petit majorant est $\sup A=\sqrt3$.

**Étape 3 — Vérifier.**
On a bien $\sqrt3\in A$, car $(\sqrt3)^2=3\le3$ et $0\le\sqrt3\le2$. Comme $A$ possède un plus grand élément, sa borne supérieure est ce maximum.

**Étape 4 — Conclure.**
On obtient $(\sup A)^2=(\sqrt3)^2=3$.

> **Conclusion.** On a $(\sup A)^2=\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est la propriété fondamentale de $\mathbb{R}$ : toute partie non vide et majorée y possède une borne supérieure. A est vraie. C : l'ensemble $A_0=\{q\in\mathbb{Q}\mid q^2<2\}$ est non vide ($0\in A_0$), majoré dans $\mathbb{Q}$ (par $2$) et n'a pas de borne supérieure dans $\mathbb{Q}$, car sa borne supérieure dans $\mathbb{R}$ est $\sqrt2\notin\mathbb{Q}$. C est vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : c'est précisément ce qui manque à $\mathbb{Q}$, comme le montre $A_0$. D : si $M=\sup A$ et $M\notin A$, pour chaque $n\ge1$, $M-\dfrac1n$ n'est pas un majorant, donc il existe $a_n\in A$ avec $M-\dfrac1n<a_n\le M$ ; les gendarmes donnent $a_n\to M$. D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Dans $\mathbb{R}$, toute partie non vide et majorée possède une borne supérieure. », la proposition C : « L'ensemble des rationnels $q$ tels que $q^2<2$ est non vide et majoré dans $\mathbb{Q}$, mais n'a pas de borne supérieure dans $\mathbb{Q}$. » et la proposition D : « Si $M=\sup A$ et $M\notin A$, il existe une suite d'éléments de $A$ qui tend vers $M$. ».`,
    r`**Étape 1 — Rappeler la définition.**
$c=\sup A$ est le plus petit majorant de $A$. En tant que majorant, il vérifie $a\le c$ pour tout $a\in A$, mais rien n'oblige $c$ lui-même à appartenir à $A$.

**Étape 2 — Donner un exemple.**
Si $f(x)=x$ sur $[0,2]$ et $k=1$, alors $A=\{x\in[0,2]\mid x\le1\}=[0,1]$ et $c=1\in A$. En revanche, pour l'ensemble $A'=[0,1[$, on a $\sup A'=1\notin A'$.

**Étape 3 — Conclure.**
Dans la démonstration, $c$ peut ne pas appartenir à $A$ ; on utilise alors une suite $(x_n)$ de $A$ qui tend vers $c$. La réponse est non.

> **Conclusion.** La réponse est « non » : la borne supérieure d'une partie n'appartient pas nécessairement à cette partie.`,
    r`**Étape 1 — Identifier $A$.**
La fonction $g(x)=x^2+x$ est strictement croissante sur $[0,1]$ : si $0\le x<y\le1$, alors $x^2<y^2$ et $x<y$, donc $g(x)<g(y)$. L'ensemble $A=\{x\in[0,1]\mid g(x)<1\}$ est donc de la forme $[0,\alpha[$ où $\alpha$ est l'unique solution de $x^2+x=1$ dans $[0,1]$.

**Étape 2 — Déterminer $\alpha$.**
La borne supérieure de $A$ est $\alpha=\sup A$. Résolvons $x^2+x-1=0$ : le discriminant est $5$ et la racine positive est $\alpha=\dfrac{-1+\sqrt5}{2}$. Par conséquent,
$$\alpha^2+\alpha=1.$$

**Étape 3 — Vérifier.**
On a $g(0)=0<1$ et $g(1)=2>1$ : la borne supérieure de $A$ est bien le réel $\alpha$ où $g$ franchit la valeur $1$, et $\alpha^2+\alpha=1$.

> **Conclusion.** On a $\alpha^2+\alpha=\boxed{1}$.`,
    r`**Étape 1 — Appliquer la preuve par borne supérieure.**
$f(x)=x^3+x-1$ est continue sur $[0,1]$, $f(0)=-1\le0$ et $f(1)=1\ge0$. En reprenant la démonstration avec $k=0$, l'ensemble $A=\{x\in[0,1]\mid f(x)\le0\}$ admet $c=\sup A$ et la conclusion de la preuve est $f(c)=0$.

**Étape 2 — Justifier directement.**
La fonction $f$ est strictement croissante sur $[0,1]$ : si $0\le x<y\le1$, alors $x^3<y^3$ et $x<y$, donc $f(x)<f(y)$. Il existe donc un unique réel $\alpha\in[0,1]$ tel que $f(\alpha)=0$, et $A=[0,\alpha]$, d'où $c=\alpha$ et $f(c)=0$.

**Étape 3 — Conclure.**
On obtient $f(\sup A)=0$.

> **Conclusion.** On a $f(\sup A)=\boxed{0}$.`,
    r`**Étape 1 — Justifier que l'ensemble est majoré.**
Pour tout rationnel $q\ge2$, on a $q^2\ge4>2$, donc $q$ n'appartient pas à $A_0=\{q\in\mathbb{Q}\mid q^2<2\}$. Ainsi $2$ majore $A_0$ dans $\mathbb{Q}$.

**Étape 2 — Nuancer : majoré ne signifie pas borne supérieure dans $\mathbb{Q}$.**
L'ensemble $A_0$ est non vide et majoré dans $\mathbb{Q}$, mais il n'a pas de borne supérieure dans $\mathbb{Q}$ : dans $\mathbb{R}$, sa borne supérieure est $\sqrt2\notin\mathbb{Q}$, et tout majorant rationnel de $A_0$ est strictement supérieur à $\sqrt2$, donc n'est pas le plus petit.

**Étape 3 — Conclure.**
La question porte sur le caractère majoré : la réponse est oui.

> **Conclusion.** La réponse est « oui » : l'ensemble est majoré dans $\mathbb{Q}$, par exemple par $2$.`,
    r`**Étape 1 — Exploiter la continuité en $c$.**
On suppose $f(c)<k$ et on pose $\varepsilon=k-f(c)>0$. La continuité de $f$ en $c$ donne $\delta>0$ tel que, pour tout $x\in[a,b]$ avec $\lvert x-c\rvert<\delta$, on ait $\lvert f(x)-f(c)\rvert<\varepsilon$, donc $f(x)<f(c)+\varepsilon=k$.

**Étape 2 — Construire un élément de $A$ plus grand que $c$.**
Si $c=b$, alors $f(c)=f(b)\ge k$, ce qui contredit $f(c)<k$ ; donc $c<b$. On peut choisir $x\in\,]c,\min(c+\delta,b)]$ : alors $x\in[a,b]$, $x>c$ et $f(x)<k$, donc $x\in A$. Cela contredit le fait que $c=\sup A$ majore $A$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : on raisonne par l'absurde justement pour montrer $f(c)=k$. B est faux : $c=b$ est exclu. C est faux : $A$ contient $a$. Seule la proposition D décrit correctement la contradiction.

> **Conclusion.** La bonne réponse est la proposition D : « La continuité donne $\delta>0$ tel que $f(x)<k$ pour $x\in\,]c,c+\delta[$, donc un $x\in A$ avec $x>c$, ce qui contredit que $c$ majore $A$. ».`,
    r`**Étape 1 — Vérifier A et C.**
A : l'ensemble $A=\{x\in[a,b]\mid f(x)\le k\}$ contient $a$ car $f(a)\le k$ et est majoré par $b$. A est vraie. C : si $f(c)<k$, la continuité de $f$ en $c$ fournit $\delta>0$ tel que $f(x)<k$ sur $[c,c+\delta[\cap[a,b]$ ; comme $c<b$, on trouve $x\in A$ avec $x>c$, ce qui contredit $c=\sup A$. C est vraie.

**Étape 2 — Vérifier B et réfuter D.**
B : $c=\sup A$ appartient à $[a,b]$, et pour chaque $n$, $c-\dfrac1n$ n'est pas un majorant de $A$, d'où $x_n\in A$ avec $c-\dfrac1n<x_n\le c$ ; alors $x_n\to c$ et la continuité donne $f(x_n)\to f(c)$, d'où $f(c)\le k$. B est vraie. D est fausse : les gendarmes donnent $x_n\to c$, mais c'est la continuité de $f$ en $c$ qui permet de passer à la limite dans $f(x_n)\le k$ ; sans continuité, on ne peut pas conclure.

**Étape 3 — Conclure.**
Les affirmations qui interviennent dans la démonstration sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « On considère $A=\{x\in[a,b]\mid f(x)\le k\}$, qui est non vide car $a\in A$ et majoré par $b$. », la proposition B : « On pose $c=\sup A$, qui appartient à $[a,b]$, et on choisit $x_n\in A$ avec $c-\dfrac1n<x_n\le c$ pour obtenir $f(c)\le k$. » et la proposition C : « On suppose $f(c)<k$, on utilise la continuité en $c$ pour trouver $x\in A$ avec $x>c$, ce qui contredit $c=\sup A$. ».`,
  ],
  "tle-continuite-p10-s9": [
    r`**Étape 1 — Énoncer le TVI.**
Si $f$ est continue sur $[a,b]$ ($a<b$) et si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe au moins un réel $c\in[a,b]$ tel que $f(c)=k$.

**Étape 2 — Éliminer les distracteurs.**
B est faux : $c$ peut être une borne, par exemple si $k=f(a)$. C est faux : rien n'oblige $f$ à être constante. D est faux : une fonction continue sur un segment est bornée. Seule A est correcte.

**Étape 3 — Conclure.**
La proposition A traduit exactement le TVI.

> **Conclusion.** La bonne réponse est la proposition A : « il existe $c\in[a,b]$ tel que $f(c)=k$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue sur $[0,2]$ et $f(0)=1$, $f(2)=5$. Le réel $k=3$ vérifie $1\le3\le5$, donc il est compris entre $f(0)$ et $f(2)$.

**Étape 2 — Appliquer le TVI.**
Le théorème des valeurs intermédiaires assure l'existence d'au moins un $c\in[0,2]$ tel que $f(c)=3$.

**Étape 3 — Conclure.**
La valeur $3$ est donc nécessairement atteinte : la réponse est oui.

> **Conclusion.** La réponse est « oui » : par le TVI, il existe $c\in[0,2]$ tel que $f(c)=3$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^2$ est continue sur $[0,3]$, $f(0)=0$ et $f(3)=9$. La valeur $4$ est comprise entre $0$ et $9$, donc le TVI assure l'existence d'une solution de $f(c)=4$ dans $[0,3]$.

**Étape 2 — Résoudre l'équation.**
$f(c)=4\iff c^2=4\iff c=2$ ou $c=-2$. Seul $c=2$ appartient à $[0,3]$.

**Étape 3 — Justifier l'unicité.**
Sur $[0,3]$, la fonction $x\mapsto x^2$ est strictement croissante : si $0\le x<y$, alors $0\le x^2<y^2$. Deux réels distincts de $[0,3]$ ne peuvent donc pas avoir le même carré égal à $4$. La solution $c=2$ est ainsi l'unique solution.

**Étape 4 — Vérifier et conclure.**
On a bien $f(2)=2^2=4$ et $2\in[0,3]$. L'unique réel demandé est donc $2$.

> **Conclusion.** On a $c=\boxed{2}$.`,
    r`**Étape 1 — Vérifier les signes.**
$f$ est continue sur $[0,1]$, $f(0)=-1<0$ et $f(1)=1>0$. Donc $f(0)f(1)<0$ : les valeurs $f(0)$ et $f(1)$ sont de signes contraires.

**Étape 2 — Appliquer le TVI.**
La valeur $0$ est comprise entre $f(0)=-1$ et $f(1)=1$. Le TVI assure donc l'existence d'au moins un $c\in[0,1]$ tel que $f(c)=0$.

**Étape 3 — Éliminer les distracteurs.**
A est faux par ce qui précède. C est faux : l'unicité n'est pas garantie sans hypothèse de stricte monotonie. D est faux : la solution est dans $[0,1]$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « elle admet au moins une solution dans $[0,1]$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=2x-1$ est continue (fonction affine) sur $[0,3]$, $f(0)=-1$ et $f(3)=5$. La valeur $4$ est comprise entre $-1$ et $5$.

**Étape 2 — Résoudre l'équation.**
$f(c)=4\iff 2c-1=4\iff 2c=5\iff c=\dfrac52=2{,}5$. Ce réel appartient bien à $[0,3]$.

**Étape 3 — Justifier l'unicité par la monotonie.**
La fonction affine $f(x)=2x-1$ a pour coefficient $2>0$ : elle est strictement croissante sur $[0,3]$. Par conséquent, l'équation $f(c)=4$ admet au plus une solution dans cet intervalle. Comme $c=\dfrac52$ en est une, c'est l'unique solution.

**Étape 4 — Vérifier et conclure.**
On contrôle que $f\left(\dfrac52\right)=2\times\dfrac52-1=5-1=4$. L'unique solution est donc $2{,}5$.

> **Conclusion.** On a $c=\boxed{2.5}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^3+x$ est continue sur $[0,2]$, $f(0)=0$ et $f(2)=8+2=10$. La valeur $2$ est comprise entre $0$ et $10$, donc l'équation $f(c)=2$ a au moins une solution dans $[0,2]$.

**Étape 2 — Résoudre l'équation.**
En remarquant que $f(1)=1^3+1=2$, le réel $c=1$ est solution. De plus, $f$ est strictement croissante sur $[0,2]$ comme somme de $x^3$ et de $x$, donc cette solution est unique.

**Étape 3 — Conclure.**
L'unique réel demandé est $1$.

> **Conclusion.** On a $c=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'énoncé du TVI. A est vraie. B est le cas particulier $k=0$ : si $f(a)f(b)\le0$, alors $0$ est compris entre $f(a)$ et $f(b)$ au sens large, donc le TVI donne une solution de $f(x)=0$. B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $f(a)f(b)<0$ garantit l'existence mais pas l'unicité, une fonction continue pouvant s'annuler plusieurs fois. D est vraie : la stricte monotonie donne l'unicité, et le TVI donne l'existence pour $k$ compris entre $f(a)$ et $f(b)$.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue sur $[a,b]$ et $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c\in[a,b]$ tel que $f(c)=k$. », la proposition B : « Si $f$ est continue sur $[a,b]$ et $f(a)f(b)\le0$, alors l'équation $f(x)=0$ admet au moins une solution dans $[a,b]$. » et la proposition D : « Si $f$ est continue et strictement monotone sur $[a,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
Pour appliquer le TVI sur $[-1,1]$, il faut que $f$ soit continue sur tout le segment $[-1,1]$. Or $f(x)=\dfrac1x$ n'est pas définie en $0$, donc pas continue en $0$.

**Étape 2 — Comparer avec les autres options.**
On a $f(-1)=-1$ et $f(1)=1$ : ces valeurs sont bien de signes contraires et $0$ est bien compris entre elles, donc A et B sont faux. D est vrai ($f$ est décroissante sur $[-1,0[$ et sur $]0,1]$) mais ce n'est pas la raison de l'échec du théorème : c'est l'absence de continuité en $0$ qui bloque.

**Étape 3 — Conclure.**
La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « parce que $f$ n'est pas continue sur $[-1,1]$ (elle n'est pas définie en $0$) ».`,
    r`**Étape 1 — Identifier la plage des valeurs garanties.**
$f$ est continue sur $[0,1]$ avec $f(0)=f(1)=2$. Le TVI garantit que $f$ prend toute valeur comprise entre $f(0)=2$ et $f(1)=2$, c'est-à-dire la seule valeur $2$.

**Étape 2 — Analyser la valeur $3$.**
La valeur $3$ n'est pas comprise entre $f(0)=2$ et $f(1)=2$. Le théorème ne dit rien sur elle : $f$ pourrait très bien être constante égale à $2$ et ne jamais prendre la valeur $3$.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : $3$ n'est pas compris entre $f(0)=2$ et $f(1)=2$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f(x)=x^2+1$ est continue sur $[0,2]$, $f(0)=1$ et $f(2)=5$. La valeur $2$ est comprise entre $1$ et $5$, donc le TVI assure l'existence d'une solution de $f(c)=2$ dans $[0,2]$.

**Étape 2 — Résoudre l'équation.**
$f(c)=2\iff c^2+1=2\iff c^2=1\iff c=1$ ou $c=-1$. Seul $c=1$ appartient à $[0,2]$.

**Étape 3 — Conclure.**
L'unique réel demandé est $1$.

> **Conclusion.** On a $c=\boxed{1}$.`,
    r`**Étape 1 — Appliquer le TVI à $[1,2]$.**
$f$ est continue sur $[1,2]$, $f(1)=3>0$ et $f(2)=-1<0$. La valeur $0$ est comprise entre $-1$ et $3$, donc il existe $c_1\in[1,2]$ tel que $f(c_1)=0$. Comme $f(2)\neq0$, on a $c_1\in[1,2[$.

**Étape 2 — Appliquer le TVI à $[2,3]$.**
De même, $f(2)=-1<0$ et $f(3)=2>0$, donc il existe $c_2\in[2,3]$ tel que $f(c_2)=0$. Comme $f(2)\neq0$, on a $c_2\in\,]2,3]$.

**Étape 3 — Compter les solutions distinctes.**
Les deux réels $c_1$ et $c_2$ sont distincts car $c_1<2<c_2$. Sur $[0,1]$, $f(0)=1$ et $f(1)=3$ sont positifs, le TVI ne garantit aucune solution. Le minimum garanti est donc $2$.

> **Conclusion.** Le TVI garantit au moins $\boxed{2}$ solutions de $f(x)=0$ sur $[0,3]$.`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[0,4]$, $f(0)=1$ et $f(4)=5$. Toute valeur comprise entre $1$ et $5$ est atteinte par $f$ sur $[0,4]$.

**Étape 2 — Examiner chaque valeur.**
A $1=f(0)$ et C $5=f(4)$ sont atteintes. B $3$ est compris entre $1$ et $5$, donc le TVI garantit qu'elle est atteinte. D $6$ n'est pas compris entre $1$ et $5$ : le théorème ne garantit pas qu'il soit atteint, par exemple si $f(x)=1+x$.

**Étape 3 — Conclure.**
La valeur qui n'est pas nécessairement atteinte est $6$.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[0,1]$, $f(0)=0$ et $f(1)=1$. La valeur $\dfrac12$ est comprise entre $0$ et $1$, donc le TVI donne un réel $c\in[0,1]$ tel que $f(c)=\dfrac12$.

**Étape 2 — Unicité.**
La fonction $f$ est strictement croissante sur $[0,1]$, donc injective : deux réels distincts de $[0,1]$ ne peuvent pas avoir la même image. Il existe donc au plus une solution.

**Étape 3 — Conclure.**
Existence et unicité donnent un unique $c$ : la réponse est oui.

> **Conclusion.** La réponse est « oui » : il existe un unique $c\in[0,1]$ tel que $f(c)=\dfrac12$.`,
    r`**Étape 1 — Vérifier A et C.**
A est le cas particulier $k=0$ du TVI lorsque $f(a)$ et $f(b)$ sont de signes contraires. A est vraie. C : si $f$ est continue et strictement croissante sur $[a,b]$, le TVI donne l'existence d'une solution pour tout $k\in[f(a),f(b)]$ et la stricte croissance en donne l'unicité. C est vraie.

**Étape 2 — Réfuter B et D.**
B est fausse : $f(a)f(b)<0$ garantit au moins une solution, pas l'unicité ; par exemple $f(x)=x\left(x^2-\dfrac14\right)$ sur $[-1,1]$ vérifie $f(-1)=-\dfrac34<0$ et $f(1)=\dfrac34>0$, mais s'annule en $-1/2$, $0$ et $1/2$. D est fausse : $f(x)=x(1-x)$ sur $[0,1]$ vérifie $f(0)=f(1)=0$ sans être constante.

**Étape 3 — Conclure.**
Les propositions vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue sur $[a,b]$ et $f(a)f(b)<0$, alors $f$ s'annule au moins une fois sur $[a,b]$. » et la proposition C : « Si $f$ est continue et strictement croissante sur $[a,b]$, alors pour tout $k\in[f(a),f(b)]$, l'équation $f(x)=k$ admet une unique solution dans $[a,b]$. ».`,
    r`**Étape 1 — Encadrer la solution.**
$f(x)=x^3+x+1$ est continue sur $\mathbb{R}$ et strictement croissante. On a $f(0)=1<2$ et $f(1)=3>2$. La valeur $2$ est donc comprise entre $f(0)$ et $f(1)$.

**Étape 2 — Appliquer le TVI et l'unicité.**
Le TVI sur $[0,1]$ donne une solution $\alpha\in[0,1]$ de $f(\alpha)=2$. La stricte croissance de $f$ garantit que cette solution est unique dans $\mathbb{R}$. Comme $f(0)\neq2$ et $f(1)\neq2$, on a en fait $\alpha\in\,]0,1[$.

**Étape 3 — Conclure.**
La partie entière de $\alpha$ est $0$.

> **Conclusion.** La partie entière de $\alpha$ est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les valeurs garanties.**
$f$ est continue sur $[0,2]$, $f(0)=-3$ et $f(2)=5$. Par le TVI, toute valeur $k$ comprise entre $-3$ et $5$ est atteinte par $f$ sur $[0,2]$.

**Étape 2 — Lister les entiers concernés.**
Les entiers $k$ vérifiant $-3\le k\le5$ sont
$$-3,\,-2,\,-1,\,0,\,1,\,2,\,3,\,4,\,5.$$

**Étape 3 — Compter.**
Il y en a $5-(-3)+1=9$.

> **Conclusion.** Le nombre de valeurs entières garanties est $\boxed{9}$.`,
    r`**Étape 1 — Définir $g$ et calculer aux bornes.**
Posons $g(x)=f(x)-x$. La fonction $g$ est continue sur $[0,1]$ comme différence de fonctions continues. On a
$$g(0)=f(0)-0=1>0,\qquad g(1)=f(1)-1=0-1=-1<0.$$

**Étape 2 — Appliquer le TVI.**
La valeur $0$ est comprise entre $g(0)=1$ et $g(1)=-1$. Le TVI assure donc l'existence d'un $c\in[0,1]$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$ : $c$ est un point fixe de $f$.

**Étape 3 — Conclure.**
Le théorème garantit au moins un point fixe, sans en garantir davantage sans hypothèse supplémentaire. Le minimum garanti est $1$.

> **Conclusion.** Le TVI garantit au moins $\boxed{1}$ point fixe de $f$ sur $[0,1]$.`,
    r`**Étape 1 — Analyser l'énoncé au sens large.**
L'énoncé permet $k=f(a)$ ou $k=f(b)$. Or le TVI affirme l'existence d'un $c\in[a,b]$, pas nécessairement dans l'intervalle ouvert $]a,b[$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x$ sur $[0,1]$, continue, et $k=f(0)=0$. La seule solution de $f(c)=0$ sur $[0,1]$ est $c=0$, qui n'appartient pas à $]0,1[$. Il n'existe donc pas de $c\in\,]0,1[$ tel que $f(c)=k$.

**Étape 3 — Conclure.**
La réponse est non. En revanche, si $k$ est strictement compris entre $f(a)$ et $f(b)$, on peut choisir $c\in\,]a,b[$.

> **Conclusion.** La réponse est « non » : avec $f(x)=x$ sur $[0,1]$ et $k=0=f(0)$, la seule solution est $c=0$, hors de $]0,1[$.`,
    r`**Étape 1 — Réfuter A, B et C.**
A est fausse : $f(a)f(b)>0$ n'empêche pas $f$ de s'annuler, par exemple $f(x)=x^2-\dfrac14$ sur $[-1,1]$ vérifie $f(-1)f(1)>0$ et s'annule en $\pm\dfrac12$. B est fausse : changer de signe garantit l'existence d'une solution, pas son unicité. C est fausse : $f(x)=x(1-x)$ sur $[0,1]$ vérifie $f(0)=f(1)=0$ sans être constante.

**Étape 2 — Vérifier D.**
D est vraie : si $f(a)$ et $f(b)$ sont de signes contraires, alors $f(a)f(b)<0$, donc $0$ est strictement compris entre $f(a)$ et $f(b)$. Le TVI appliqué à $k=0$ donne l'existence d'un $c\in[a,b]$ tel que $f(c)=0$.

**Étape 3 — Conclure.**
La seule affirmation vraie est D.

> **Conclusion.** La bonne réponse est la proposition D : « Si $f(a)$ et $f(b)$ sont de signes contraires, alors $f(x)=0$ admet au moins une solution dans $[a,b]$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A est l'énoncé du TVI. A est vraie. B : $f$ continue sur $[a,b]$ avec $f(a)=-1$ et $f(b)=1$ ; la valeur $0$ est comprise entre $-1$ et $1$, donc le TVI donne une solution. La stricte croissance donne l'unicité. B est vraie.

**Étape 2 — Réfuter C et D.**
C est fausse : $f(a)=f(b)=0$ n'empêche pas $f$ de s'annuler ailleurs, et une fonction continue peut avoir plusieurs zéros (par exemple $x(1-x)$ sur $[0,1]$). D est fausse : $k=3$ n'est pas compris entre $f(a)=1$ et $f(b)=2$, donc le TVI ne garantit rien pour cette valeur.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue sur $[a,b]$ et $k$ compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution dans $[a,b]$. » et la proposition B : « Si $f$ est continue sur $[a,b]$, $f(a)=-1$, $f(b)=1$ et $f$ est strictement croissante sur $[a,b]$, alors $f(x)=0$ admet une unique solution dans $[a,b]$. ».`,
  ],
  "tle-continuite-p10-s10": [
    r`**Étape 1 — Énoncer le corollaire.**
Soit $f$ une fonction continue sur un intervalle $I$. Alors l'image $f(I)=\{f(x)\mid x\in I\}$ est un intervalle : pour tous $y_1<y_2$ dans $f(I)$, tout réel $y$ compris entre $y_1$ et $y_2$ appartient encore à $f(I)$.

**Étape 2 — Éliminer les distracteurs.**
B est faux : l'image d'un intervalle fermé borné est bien un segment fermé borné, mais si $I$ n'est pas fermé borné, $f(I)$ ne l'est pas nécessairement (par exemple $f(x)=x$ sur $]0,1[$). C est faux : $f(x)=x^2$ sur $[-1,1]$ a pour image $[0,1]$, qui n'est pas ouvert. D est faux : une fonction continue non constante, comme $f(x)=x$ sur $[0,1]$, a une image contenant plusieurs points.

**Étape 3 — Conclure.**
La seule affirmation générale est A.

> **Conclusion.** La bonne réponse est la proposition A : « $f(I)$ est un intervalle. ».`,
    r`**Étape 1 — Vérifier la continuité.**
La fonction $f(x)=2x+1$ est une fonction affine, donc continue sur $\mathbb{R}$ et en particulier sur l'intervalle $I=[0,3]$.

**Étape 2 — Appliquer le corollaire.**
Le corollaire affirme que l'image d'un intervalle par une fonction continue est un intervalle. Comme $I=[0,3]$ est un intervalle et que $f$ est continue sur $I$, l'ensemble $f(I)$ est un intervalle.

**Étape 3 — Vérifier par le calcul.**
La fonction $f$ est strictement croissante car son coefficient directeur vaut $2>0$. Ainsi $f(I)=[f(0),f(3)]=[1,7]$, ce qui confirme que $f(I)$ est bien un intervalle.

**Étape 4 — Conclure.**
La réponse est oui.

> **Conclusion.** La réponse est « oui » : l'image d'un intervalle par une fonction continue est un intervalle.`,
    r`**Étape 1 — Étudier les variations sur $I$.**
La fonction $f(x)=x^2$ est continue sur $I=[1,3]$. Pour $1\le x<y\le3$, on a $x^2<y^2$, donc $f$ est strictement croissante sur $I$.

**Étape 2 — Déterminer l'image.**
Une fonction continue et strictement croissante sur un segment $[1,3]$ atteint son minimum en $1$ et son maximum en $3$, et son image est le segment compris entre ces deux valeurs. On a $f(1)=1^2=1$ et $f(3)=3^2=9$, donc
$$f(I)=[1,9].$$

**Étape 3 — Lire le maximum.**
Le plus grand élément de l'image $[1,9]$ est $9$.

**Étape 4 — Conclure.**
Le maximum demandé vaut $9$.

> **Conclusion.** On a $\max f(I)=\boxed{9}$.`,
    r`**Étape 1 — Rappeler la propriété.**
L'image d'un intervalle par une fonction continue est un intervalle. Par conséquent, un ensemble qui n'est pas un intervalle ne peut pas être l'image d'un intervalle par une fonction continue.

**Étape 2 — Examiner les quatre ensembles.**
A $[0,1]$, B $]0,1[$ et D $]-\infty,2]$ sont des intervalles de $\mathbb{R}$. En revanche, C $[0,1]\cup[2,3]$ n'est pas un intervalle : les réels $0$ et $3$ appartiennent à cet ensemble, mais $2$ n'y appartient pas, ce qui contredit la définition d'un intervalle.

**Étape 3 — Conclure.**
Le seul ensemble qui ne peut pas être l'image d'un intervalle par une fonction continue est C.

> **Conclusion.** La bonne réponse est la proposition C : « $[0,1]\cup[2,3]$ ».`,
    r`**Étape 1 — Vérifier la continuité et la monotonie.**
La fonction $f(x)=3x-2$ est affine, donc continue sur $I=[1,4]$. Son coefficient directeur $3$ est positif, donc $f$ est strictement croissante sur $I$.

**Étape 2 — Déterminer les bornes de l'image.**
Sur le segment $[1,4]$, le minimum est $f(1)=3\times1-2=1$ et le maximum est $f(4)=3\times4-2=12-2=10$. Comme $f$ est continue, son image est l'intervalle
$$f(I)=[1,10].$$

**Étape 3 — Calculer la longueur.**
On a $m=1$ et $M=10$, d'où
$$M-m=10-1=9.$$

**Étape 4 — Conclure.**
La longueur de l'image vaut $9$.

> **Conclusion.** On a $M-m=\boxed{9}$.`,
    r`**Étape 1 — Utiliser la continuité et la monotonie.**
La fonction $f(x)=\dfrac1x$ est continue sur $I=]0,+\infty[$. Sa dérivée $f'(x)=-\dfrac1{x^2}$ est strictement négative, donc $f$ est strictement décroissante sur $I$.

**Étape 2 — Déterminer les limites aux bornes.**
Quand $x$ tend vers $0$ par valeurs positives, $\dfrac1x$ tend vers $+\infty$ ; quand $x$ tend vers $+\infty$, $\dfrac1x$ tend vers $0$. Comme $f$ est continue et strictement décroissante, elle prend toutes les valeurs strictement positives, mais jamais $0$.

**Étape 3 — Éliminer les distracteurs.**
A $\mathbb{R}$ est faux car $f(x)>0$ pour tout $x>0$ ; C $[0,+\infty[$ est faux car $0$ n'est jamais atteint ; D $\mathbb{R}\setminus\{0\}$ est faux car les valeurs négatives ne sont jamais atteintes. Seule B convient.

**Étape 4 — Conclure.**
L'image est $]0,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est exactement le corollaire : l'image d'un intervalle par une fonction continue est un intervalle. A est vraie. B : si $f$ est continue sur le segment fermé borné $[a,b]$, elle y est bornée et atteint ses bornes $m$ et $M$ ; son image est alors le segment fermé borné $[m,M]$. B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : prenons $f(x)=x^2$ sur l'intervalle ouvert $]-1,1[$. Son image est $[0,1[$, qui n'est pas ouvert car $0$ y appartient sans que $[0,1[$ contienne un intervalle ouvert centré en $0$.

**Étape 3 — Vérifier D.**
D est vraie : c'est la caractérisation d'un intervalle. Si $y_1=f(x_1)$ et $y_2=f(x_2)$ avec $y_1<y_2$, le segment d'extrémités $x_1$ et $x_2$ est contenu dans $I$, et le TVI appliqué à $f$ sur ce segment montre que tout $y\in[y_1,y_2]$ est une valeur prise par $f$.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « L'image d'un intervalle par une fonction continue est un intervalle. », la proposition B : « L'image d'un intervalle fermé borné par une fonction continue est un intervalle fermé borné. » et la proposition D : « Si $f$ est continue sur $I$, alors $f(I)$ contient tout segment dont les extrémités appartiennent à $f(I)$. ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
Pour $x\in[-1,3]$,
$$f(x)=x^2-2x=(x-1)^2-1.$$
Le réel $1$ appartient à $I=[-1,3]$, donc le minimum de $f$ sur $I$ est $f(1)=-1$.

**Étape 2 — Déterminer le maximum.**
La fonction $x\mapsto(x-1)^2$ est maximale sur $[-1,3]$ aux bornes les plus éloignées de $1$, ici $x=-1$ et $x=3$. On a
$$f(-1)=(-2)^2-1=3,\qquad f(3)=2^2-1=3.$$
Le maximum vaut donc $3$.

**Étape 3 — En déduire l'image et sa longueur.**
$f$ est continue sur l'intervalle $I$ et atteint son minimum $-1$ et son maximum $3$. Son image est donc l'intervalle $f(I)=[-1,3]$. Sa longueur vaut
$$3-(-1)=4.$$

**Étape 4 — Conclure.**
La longueur demandée est $4$.

> **Conclusion.** La longueur de l'image est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer l'image de $]-2,2[$.**
La fonction $f(x)=x^2$ est continue sur $I=]-2,2[$. Pour tout $x\in I$, on a $x^2\ge0$, et $0$ est atteint en $x=0$. De plus $x^2<4$ car $\lvert x\rvert<2$. Enfin, pour tout $y\in[0,4[$, le réel $\sqrt y$ appartient à $[0,2[$, donc à $I$, et vérifie $f(\sqrt y)=y$. Ainsi
$$f(I)=[0,4[.$$

**Étape 2 — Étudier si cet intervalle est ouvert.**
L'intervalle $[0,4[$ n'est pas ouvert : il contient $0$, mais aucun intervalle ouvert centré en $0$, même de très petit rayon, n'est contenu dans $[0,4[$, car un tel intervalle contient des nombres négatifs.

**Étape 3 — Conclure.**
L'image n'est pas un intervalle ouvert : la réponse est non.

> **Conclusion.** La réponse est « non » : $f(]-2,2[)=[0,4[$ n'est pas ouvert.`,
    r`**Étape 1 — Vérifier la continuité.**
La fonction $f(x)=\sqrt{x+1}$ est définie et continue sur $[-1,+\infty[$, donc en particulier sur $I=[0,8]$. Elle est strictement croissante sur $I$ car $x+1$ l'est et la fonction racine carrée aussi.

**Étape 2 — Calculer les valeurs aux bornes.**
On a
$$f(0)=\sqrt1=1,\qquad f(8)=\sqrt9=3.$$
Comme $f$ est continue et croissante sur $[0,8]$, son image est
$$f(I)=[1,3].$$

**Étape 3 — Calculer la longueur.**
La longueur de l'intervalle $[1,3]$ est
$$3-1=2.$$

**Étape 4 — Conclure.**
La longueur de l'image est $2$.

> **Conclusion.** La longueur de l'image est $\boxed{2}$.`,
    r`**Étape 1 — Localiser le minimum.**
La fonction $f(x)=x^2$ est continue sur $I=[-2,1]$. Elle est décroissante sur $[-2,0]$ et croissante sur $[0,1]$, et $0\in I$. Son minimum sur $I$ est donc $f(0)=0$.

**Étape 2 — Localiser le maximum.**
Sur $[-2,1]$, on a $\lvert x\rvert\le2$, donc $x^2\le4$, avec égalité en $x=-2$. Ainsi le maximum de $f$ sur $I$ est $f(-2)=4$.

**Étape 3 — En déduire l'image.**
Comme $f$ est continue sur l'intervalle $I$, son image est un intervalle contenant son minimum $0$ et son maximum $4$, donc $f(I)=[0,4]$.

**Étape 4 — Éliminer les distracteurs et conclure.**
A $[-2,1]$ est faux car $f(-2)=4$ ; C $[1,4]$ est faux car $0$ apartient à l'image ; D $[0,1]$ est faux car $4$ appartient à l'image. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[0,4]$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : si $f$ est continue sur le segment $[a,b]$, son image est un intervalle ; de plus $f$ est bornée et atteint ses bornes sur ce segment, donc $f([a,b])$ est un intervalle fermé borné. C est la propriété fondamentale de l'image d'un intervalle : le TVI appliqué entre deux antécédents de $y_1$ et $y_2$ donne tout $y\in[y_1,y_2]$. C est vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $f(x)=\dfrac1x$ est continue sur $]0,1[$, mais son image est $]1,+\infty[$, non bornée. D est vraie : la fonction nulle sur $[0,1[$ et égale à $2$ sur $[1,2]$ est discontinue en $1$, et son image sur $[0,2]$ est $\{0,2\}$, qui n'est pas un intervalle.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est continue sur $[a,b]$, alors $f([a,b])$ est un intervalle fermé borné. », la proposition C : « Si $f$ est continue sur un intervalle $I$ et $y_1,y_2\in f(I)$ avec $y_1<y_2$, alors tout $y\in[y_1,y_2]$ appartient à $f(I)$. » et la proposition D : « L'image d'un intervalle par une fonction discontinue peut ne pas être un intervalle. ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x)=x+\dfrac4x$ sur $I=[1,4]$, on a
$$f'(x)=1-\frac4{x^2}=\frac{x^2-4}{x^2}=\frac{(x-2)(x+2)}{x^2}.$$
Sur $[1,4]$, le signe de $f'(x)$ est celui de $x-2$ : $f$ est décroissante sur $[1,2]$ et croissante sur $[2,4]$.

**Étape 2 — Déterminer les extremums.**
Le minimum est atteint en $x=2$ et vaut $f(2)=2+\dfrac42=4$. Pour le maximum, on compare les valeurs aux bornes :
$$f(1)=1+4=5,\qquad f(4)=4+1=5.$$
Ainsi le maximum vaut $5$, atteint en $1$ et en $4$.

**Étape 3 — En déduire l'image et sa longueur.**
$f$ est continue sur l'intervalle $I$, donc $f(I)=[4,5]$. Sa longueur est $5-4=1$.

**Étape 4 — Conclure.**
La longueur de l'image est $1$.

> **Conclusion.** La longueur de l'image est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer le minimum et le maximum possibles.**
La fonction $f(x)=x^2$ est continue sur $I=]-1,2[$. Pour tout $x\in I$, on a $x\ge-1$ et $x<2$, donc $x^2\ge0$, et la valeur $0$ est atteinte en $x=0$. En revanche, $\lvert x\rvert<2$ entraîne $x^2<4$, donc $4$ n'est pas atteint.

**Étape 2 — Montrer que toutes les valeurs entre $0$ et $4$ sont atteintes.**
Soit $y\in[0,4[$. Alors $\sqrt y\in[0,2[$, donc $\sqrt y\in]-1,2[$, et $f(\sqrt y)=y$. Ainsi $[0,4[\subset f(I)$.

**Étape 3 — Conclure sur l'image.**
On a $f(I)=[0,4[$, ce qui correspond à l'option D. A est faux car $4$ est exclu, B est faux car $0$ est inclus, C est faux car $0$ est atteint.

**Étape 4 — Conclure.**
La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $[0,4[$ ».`,
    r`**Étape 1 — Simplifier l'expression sur trois intervalles.**
Pour $f(x)=\lvert x-1\rvert+\lvert x+1\rvert$ sur $I=[-2,2]$, on distingue trois cas selon la position de $x$ par rapport à $-1$ et $1$.

**Étape 2 — Calculer sur chaque intervalle.**
Si $x\in[-2,-1]$, alors $x\le1$ et $x\le-1$, donc $\lvert x-1\rvert=1-x$ et $\lvert x+1\rvert=-(x+1)$. Ainsi $f(x)=1-x-x-1=-2x$, qui varie de $4$ à $2$. Si $x\in[-1,1]$, alors $f(x)=(1-x)+(x+1)=2$. Si $x\in[1,2]$, alors $f(x)=(x-1)+(x+1)=2x$, qui varie de $2$ à $4$.

**Étape 3 — En déduire l'image.**
La fonction $f$ est continue sur $I=[-2,2]$ et prend exactement toutes les valeurs entre son minimum $2$ et son maximum $4$. Donc $f(I)=[2,4]$, de longueur $4-2=2$.

**Étape 4 — Conclure.**
La longueur demandée est $2$.

> **Conclusion.** La longueur de l'image est $\boxed{2}$.`,
    r`**Étape 1 — Mettre $f_m$ sous forme canonique.**
Pour $m\in[0,1]$ et $x\in[0,2]$,
$$f_m(x)=x^2-2mx+1=(x-m)^2+1-m^2.$$
Comme $m\in[0,1]\subset[0,2]$, le minimum de $f_m$ sur $[0,2]$ vaut $1-m^2$, atteint en $x=m$.

**Étape 2 — Déterminer le maximum.**
Le maximum sur $[0,2]$ est le plus grand des nombres $f_m(0)=1$ et $f_m(2)=4-4m+1=5-4m$. Pour $m\in[0,1]$, on a $5-4m\ge1$, donc le maximum vaut $5-4m$, atteint en $x=2$.

**Étape 3 — Calculer la longueur de l'image.**
La fonction $f_m$ est continue sur $[0,2]$, donc son image est le segment $[1-m^2,5-4m]$. Sa longueur est
$$L(m)=(5-4m)-(1-m^2)=m^2-4m+4=(m-2)^2.$$

**Étape 4 — Maximiser $L$.**
Sur $[0,1]$, la fonction $m\mapsto(m-2)^2$ est décroissante car $m-2<0$. Son maximum est donc atteint en $m=0$ et vaut $L(0)=(-2)^2=4$.

**Étape 5 — Conclure.**
La longueur maximale de l'image est $4$.

> **Conclusion.** La longueur maximale est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : la fonction proposée est discontinue en $1$ ; sur $[0,1[$, elle vaut $0$, et sur $[1,2]$, elle vaut $2$. Son image sur $[0,2]$ est donc $\{0,2\}$, qui n'est pas un intervalle. C est vraie : si $f$ est continue sur l'intervalle $I$ et si $f(I)=\{a\}$, alors tout $x\in I$ vérifie $f(x)=a$, donc $f$ est constante sur $I$.

**Étape 2 — Réfuter B et D.**
B est fausse : $f(x)=x$ sur $]0,1[$ est continue et son image est $]0,1[$, qui n'est pas fermé. D est fausse : $f(x)=x(1-x)$ est continue sur $[0,1]$, vérifie $f(0)=f(1)=0$, mais $f\left(\dfrac12\right)=\dfrac14$, donc son image n'est pas réduite à $\{0\}$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « L'image de $[0,2]$ par la fonction $f$ définie par $f(x)=0$ si $x<1$ et $f(x)=2$ si $x\ge1$ n'est pas un intervalle. » et la proposition C : « Si $f$ est continue sur un intervalle $I$ et si $f(I)$ est un singleton, alors $f$ est constante sur $I$. ».`,
    r`**Étape 1 — Définir une fonction auxiliaire.**
Posons $g(x)=f(x)-x$. La fonction $g$ est continue sur $[0,1]$ comme différence de $f$ et de la fonction identité, toutes deux continues.

**Étape 2 — Calculer les valeurs aux bornes.**
Comme $f([0,1])=[0,1]$, on a $f(0)\in[0,1]$ et $f(1)\in[0,1]$. Par conséquent,
$$g(0)=f(0)-0=f(0)\ge0,\qquad g(1)=f(1)-1\le0.$$

**Étape 3 — Appliquer le théorème des valeurs intermédiaires.**
Si $g(0)=0$, alors $c=0$ convient. Si $g(1)=0$, alors $c=1$ convient. Sinon, $g(0)>0$ et $g(1)<0$ : la valeur $0$ est strictement comprise entre $g(0)$ et $g(1)$, donc le TVI fournit $c\in[0,1]$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$.

**Étape 4 — Conclure.**
Un tel réel $c$ existe toujours : la réponse est oui.

> **Conclusion.** La réponse est « oui » : il existe nécessairement $c\in[0,1]$ tel que $f(c)=c$.`,
    r`**Étape 1 — Utiliser le corollaire.**
La fonction $f$ est continue sur l'intervalle $[0,2]$. Son image $f([0,2])$ est donc un intervalle. De plus, l'hypothèse $0\le f(x)\le4$ pour tout $x\in[0,2]$ donne
$$f([0,2])\subset[0,4].$$

**Étape 2 — Montrer l'inclusion inverse.**
On sait que $f(0)=0$ et $f(1)=4$. Comme $f([0,2])$ est un intervalle contenant $0$ et $4$, il contient tout le segment $[0,4]$. Ainsi $[0,4]\subset f([0,2])$.

**Étape 3 — Identifier l'image.**
Les deux inclusions donnent $f([0,2])=[0,4]$. La valeur $f(2)=3$ est cohérente avec cette conclusion mais n'est pas nécessaire pour déterminer l'image.

**Étape 4 — Calculer la longueur et conclure.**
La longueur de l'intervalle $[0,4]$ est $4-0=4$.

> **Conclusion.** La longueur de l'image est $\boxed{4}$.`,
    r`**Étape 1 — Montrer que $f(]0,1[)\subset]f(0),f(1)[$.**
La fonction $f$ est strictement croissante sur $[0,1]$. Pour tout $x\in]0,1[$, on a $0<x<1$, donc $f(0)<f(x)<f(1)$. Ainsi
$$f(]0,1[)\subset]f(0),f(1)[.$$

**Étape 2 — Montrer l'inclusion réciproque.**
Soit $y\in]f(0),f(1)[$. La fonction $f$ est continue sur $[0,1]$, et $y$ est compris entre $f(0)$ et $f(1)$. Le TVI donne donc $c\in[0,1]$ tel que $f(c)=y$. Comme $y\neq f(0)$ et $y\neq f(1)$, on a $c\neq0$ et $c\neq1$ par injectivité de $f$ (stricte monotonie). Donc $c\in]0,1[$.

**Étape 3 — Conclure sur l'image.**
On obtient $f(]0,1[)=]f(0),f(1)[$, qui est bien un intervalle ouvert. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $f(]0,1[)=]f(0),f(1)[$ est un intervalle ouvert.`,
  ],
  "tle-continuite-p10-s11": [
    r`**Étape 1 — Rappeler le principe de construction.**
On coupe $[a_n,b_n]$ en son milieu $c_n=\dfrac{a_n+b_n}{2}$. Comme $f(a_n)f(b_n)\le0$, au moins l'un des deux produits $f(a_n)f(c_n)$ et $f(c_n)f(b_n)$ est négatif ou nul : sinon, les deux produits seraient strictement positifs et $f(a_n)$ et $f(b_n)$ auraient le même signe strict, contradiction. On conserve donc une moitié dont le produit des images des extrémités est négatif ou nul.

**Étape 2 — Éliminer les distracteurs.**
A est faux : garder systématiquement la moitié de gauche sans vérifier le signe peut écarter l'intervalle où se trouve le changement de signe. C est faux : la dichotomie coupe en deux parties égales, pas en trois. D est faux : $[f(a_n),f(b_n)]$ est un intervalle en ordonnée, pas un sous-intervalle de $[a,b]$.

**Étape 3 — Conclure.**
La description correcte est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « On garde une moitié dont le produit des images des extrémités est négatif ou nul. ».`,
    r`**Étape 1 — Utiliser l'emboîtement des intervalles.**
Par construction, $[a_{n+1},b_{n+1}]$ est une moitié de $[a_n,b_n]$, donc
$$a_n\le a_{n+1}\le b_{n+1}\le b_n.$$

**Étape 2 — En déduire la monotonie de $(a_n)$.**
À chaque étape, $a_{n+1}$ est soit $a_n$ (si on garde la moitié droite), soit le milieu $c_n=\dfrac{a_n+b_n}{2}$ (si on garde la moitié gauche). Dans les deux cas, $a_{n+1}\ge a_n$. La suite $(a_n)$ est donc croissante.

**Étape 3 — Conclure.**
La réponse est oui. On peut ajouter que $(a_n)$ est majorée par $b_0$, donc qu'elle converge.

> **Conclusion.** La réponse est « oui » : la suite $(a_n)$ est croissante.`,
    r`**Étape 1 — Calculer la largeur initiale.**
On a $a_0=0$ et $b_0=4$, donc
$$b_0-a_0=4-0=4.$$

**Étape 2 — Utiliser la division par deux.**
À chaque étape, on conserve une moitié de l'intervalle précédent. La largeur est donc divisée par $2$ :
$$b_1-a_1=\frac{b_0-a_0}{2}=\frac42=2.$$

**Étape 3 — Vérifier et conclure.**
Si, par exemple, le milieu est $c_0=2$, les intervalles possibles sont $[0,2]$ et $[2,4]$, tous deux de largeur $2$. La largeur après une étape vaut bien $2$.

> **Conclusion.** On a $b_1-a_1=\boxed{2}$.`,
    r`**Étape 1 — Établir la formule de la largeur.**
Initialement, $b_0-a_0=b-a$. À chaque étape, on garde une moitié, donc la largeur est divisée par $2$. Par récurrence,
$$b_n-a_n=\frac{b-a}{2^n}.$$

**Étape 2 — Passer à la limite.**
Comme $0<\dfrac12<1$, on a $\left(\dfrac12\right)^n\to0$ lorsque $n\to+\infty$. Par produit par la constante $b-a$,
$$\lim_{n\to+\infty}(b_n-a_n)=(b-a)\times0=0.$$

**Étape 3 — Éliminer les distracteurs et conclure.**
A $b-a$ est la largeur initiale ; C $+\infty$ est impossible puisque la largeur diminue ; D $\dfrac{b-a}{2}$ est la largeur après une seule étape. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Calculer la largeur initiale.**
On a $a_0=1$ et $b_0=9$, donc
$$b_0-a_0=9-1=8.$$

**Étape 2 — Appliquer la formule de la largeur.**
Pour tout $n\ge0$, $b_n-a_n=\dfrac{b_0-a_0}{2^n}=\dfrac{8}{2^n}$. Pour $n=3$,
$$b_3-a_3=\frac{8}{2^3}=\frac88=1.$$

**Étape 3 — Vérifier en déroulant les étapes.**
Les largeurs successives sont $8$, puis $4$, puis $2$, puis $1$. On retrouve bien $b_3-a_3=1$.

**Étape 4 — Conclure.**
La largeur demandée vaut $1$.

> **Conclusion.** On a $b_3-a_3=\boxed{1}$.`,
    r`**Étape 1 — Identifier le théorème applicable.**
La suite $(a_n)$ est croissante et majorée par $b_0$. C'est exactement l'hypothèse du théorème de convergence monotone : toute suite croissante et majorée de nombres réels converge.

**Étape 2 — Éliminer les distracteurs.**
A est faux car $(a_n)$ est majorée par $b_0$. B est faux : $a_n$ augmente ou reste constant, mais n'est pas constant en général ; par exemple $a_n$ peut être le milieu d'un intervalle de plus en plus à gauche. C est faux : une suite majorée ne peut pas diverger vers $+\infty$. Seule D est correcte.

**Étape 3 — Conclure.**
On en déduit que $(a_n)$ converge.

> **Conclusion.** La bonne réponse est la proposition D : « Elle converge. ».`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $[a_{n+1},b_{n+1}]$ est contenu dans $[a_n,b_n]$, donc $a_{n+1}\ge a_n$. B est fausse : au contraire, $b_{n+1}\le b_n$, la suite $(b_n)$ est décroissante.

**Étape 2 — Vérifier C.**
C est vraie : par construction, $a_n\le b_n$. De plus, la largeur initiale est $b-a$ et chaque étape divise la largeur par $2$, donc $b_n-a_n=\dfrac{b-a}{2^n}$.

**Étape 3 — Vérifier D.**
D est vraie : $(a_n)$ est croissante et majorée par $b_0$, donc elle converge vers un réel $\ell$. $(b_n)$ est décroissante et minorée par $a_0$, donc elle converge vers un réel $m$. Comme $b_n-a_n\to0$, on a $m-\ell=0$, donc $\ell=m$. Les deux suites convergent vers la même limite.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $(a_n)$ est croissante. », la proposition C : « Pour tout $n$, $a_n\le b_n$ et $b_n-a_n=\dfrac{b-a}{2^n}$. » et la proposition D : « Les suites $(a_n)$ et $(b_n)$ convergent vers la même limite. ».`,
    r`**Étape 1 — Calculer la largeur initiale.**
On a $a_0=0$ et $b_0=1$, donc
$$b_0-a_0=1-0=1.$$

**Étape 2 — Appliquer la formule de la largeur.**
La largeur est divisée par $2$ à chaque étape. Après quatre étapes, elle a donc été divisée par $2^4=16$ :
$$b_n-a_n=\frac{b_0-a_0}{2^n}=\frac1{2^n}.$$
Pour $n=4$,
$$b_4-a_4=\frac1{2^4}=\frac1{16}=0{,}0625.$$

**Étape 3 — Vérifier par les étapes intermédiaires.**
Les largeurs successives valent $1$, puis $0{,}5$, puis $0{,}25$, puis $0{,}125$, puis $0{,}0625$. On retrouve bien le résultat.

**Étape 4 — Conclure.**
La largeur demandée vaut $0{,}0625$.

> **Conclusion.** On a $b_4-a_4=\boxed{0.0625}$.`,
    r`**Étape 1 — Passer à la limite dans l'inégalité.**
Pour tout $n$, on a $f(a_n)f(b_n)\le0$. Comme $f$ est continue en $\alpha$ et que $a_n\to\alpha$, $b_n\to\alpha$, on obtient $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$. Par produit des limites,
$$f(a_n)f(b_n)\longrightarrow f(\alpha)^2.$$

**Étape 2 — Exploiter le signe.**
Une suite de termes négatifs ou nuls a une limite négative ou nulle, donc $f(\alpha)^2\le0$. D'autre part, un carré est toujours positif ou nul : $f(\alpha)^2\ge0$. Ainsi $f(\alpha)^2=0$.

**Étape 3 — Conclure.**
On en déduit $f(\alpha)=0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : on a nécessairement $f(\alpha)=0$.`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
La fonction $f(x)=x^3-1$ est un polynôme, donc continue sur $[0,2]$. Elle est strictement croissante sur $[0,2]$ comme somme de la fonction $x\mapsto x^3$ et de la fonction constante $-1$.

**Étape 2 — Identifier l'unique racine.**
On résout $f(x)=0$ :
$$x^3-1=0\iff x^3=1\iff x=1.$$
Le réel $1$ appartient bien à $[0,2]$. Par stricte monotonie, c'est l'unique solution de $f(x)=0$ sur $[0,2]$.

**Étape 3 — Utiliser la convergence de la dichotomie.**
La limite $\alpha$ de la dichotomie vérifie $f(\alpha)=0$. Comme $1$ est l'unique solution, on a $\alpha=1$.

> **Conclusion.** On a $\alpha=\boxed{1}$.`,
    r`**Étape 1 — Utiliser la continuité de $f$ en $\alpha$.**
On sait que $a_n\to\alpha$ et $b_n\to\alpha$ car les deux suites de la dichotomie convergent vers la même limite $\alpha$. De plus, $\alpha\in[a,b]$ et $f$ est continue en $\alpha$. Par continuité et suites,
$$f(a_n)\to f(\alpha)\qquad\text{et}\qquad f(b_n)\to f(\alpha).$$

**Étape 2 — Passer à la limite dans le produit.**
Pour tout $n$, $f(a_n)f(b_n)\le0$. En passant à la limite dans cette inégalité, on obtient $f(\alpha)^2\le0$. Comme $f(\alpha)^2\ge0$, il vient $f(\alpha)^2=0$, donc $f(\alpha)=0$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : $\alpha$ est une limite de milieux ou d'extrémités, pas le milieu initial en général. B est faux : la croissance de $(a_n)$ ne donne aucune information sur $f(\alpha)$. D est faux : $b_n-a_n\to0$ donne la convergence commune, mais c'est la continuité de $f$ qui donne $f(\alpha)=0$. Seule C décrit correctement le raisonnement.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $f(a_n)f(b_n)\le0$ pour tout $n$, $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$, donc $f(\alpha)^2\le0$, d'où $f(\alpha)=0$. ».`,
    r`**Étape 1 — Première étape de la dichotomie.**
On part de $[a_0,b_0]=[1,2]$. Le milieu est $m_0=1{,}5$ et
$$f(1{,}5)=1{,}5^2-2=2{,}25-2=0{,}25>0.$$
Comme $f(1)=1-2=-1<0$, le changement de signe est sur $[1,1{,}5]$. Donc $[a_1,b_1]=[1,1{,}5]$.

**Étape 2 — Deuxième étape.**
Le milieu de $[1,1{,}5]$ est $m_1=1{,}25$ et
$$f(1{,}25)=1{,}25^2-2=1{,}5625-2=-0{,}4375<0.$$
Or $f(1{,}5)=0{,}25>0$, donc $[a_2,b_2]=[1{,}25,1{,}5]$.

**Étape 3 — Troisième étape.**
Le milieu de $[1{,}25,1{,}5]$ est $m_2=1{,}375$ et
$$f(1{,}375)=1{,}375^2-2=1{,}890625-2=-0{,}109375<0.$$
Comme $f(1{,}5)>0$, on garde $[a_3,b_3]=[1{,}375,1{,}5]$.

**Étape 4 — Calculer $m_3$.**
On a
$$m_3=\frac{a_3+b_3}{2}=\frac{1{,}375+1{,}5}{2}=\frac{2{,}875}{2}=1{,}4375.$$

> **Conclusion.** On a $m_3=\boxed{1.4375}$.`,
    r`**Étape 1 — Vérifier A.**
Pour tout $n$, $\alpha$ appartient à $[a_n,b_n]$ : en effet, $(a_n)$ est croissante de limite $\alpha$, donc $a_n\le\alpha$, et $(b_n)$ est décroissante de limite $\alpha$, donc $\alpha\le b_n$. A est vraie.

**Étape 2 — Vérifier B et C.**
Le milieu $m_n$ est le centre de $[a_n,b_n]$. Comme $\alpha\in[a_n,b_n]$, la distance de $\alpha$ au centre est au plus la demi-largeur :
$$\lvert\alpha-m_n\rvert\le\frac{b_n-a_n}{2}=\frac{b-a}{2^{n+1}}.$$
B est vraie. De plus, $a_n\le\alpha\le b_n$ donne directement
$$\lvert a_n-\alpha\rvert=\alpha-a_n\le b_n-a_n=\frac{b-a}{2^n}.$$
C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : l'inégalité n'est pas toujours une égalité. Par exemple, pour $f(x)=x-\dfrac12$ sur $[0,1]$, la racine est $\alpha=\dfrac12=m_0$, donc $\lvert\alpha-m_0\rvert=0$, tandis que $\dfrac{b-a}{2}= \dfrac12$.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $n$, $a_n\le\alpha\le b_n$. », la proposition B : « Pour tout $n$, $\lvert\alpha-m_n\rvert\le\dfrac{b-a}{2^{n+1}}$. » et la proposition C : « Pour tout $n$, $\lvert a_n-\alpha\rvert\le\dfrac{b-a}{2^n}$. ».`,
    r`**Étape 1 — Utiliser la formule de la largeur.**
Sur $[0,1]$, on a $b_0-a_0=1$, donc
$$b_n-a_n=\frac1{2^n}.$$
On cherche le plus petit entier $n$ tel que $\dfrac1{2^n}\le10^{-2}$.

**Étape 2 — Résoudre l'inégalité.**
L'inégalité équivaut à $2^n\ge100$. On calcule les puissances de $2$ :
$$2^6=64<100,\qquad 2^7=128\ge100.$$

**Étape 3 — Conclure.**
Pour $n=6$, la largeur est $\dfrac1{64}=0{,}015625>0{,}01$. Pour $n=7$, elle est $\dfrac1{128}\approx0{,}0078125\le0{,}01$. Le nombre minimal d'étapes est donc $7$.

> **Conclusion.** Le nombre minimal d'étapes est $\boxed{7}$.`,
    r`**Étape 1 — Existence et unicité de la racine.**
La fonction $f$ est continue sur $[a,b]$ et strictement monotone. La stricte monotonie entraîne l'injectivité de $f$ : deux réels distincts de $[a,b]$ ont des images distinctes. L'équation $f(x)=0$ admet donc au plus une solution sur $[a,b]$.

**Étape 2 — La limite de la dichotomie est une solution.**
La construction de la dichotomie fournit une limite $\alpha\in[a,b]$ telle que $f(\alpha)=0$ : en effet, $f(a_n)f(b_n)\le0$, $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$, donc $f(\alpha)^2\le0$, d'où $f(\alpha)=0$. Ainsi $\alpha$ est une solution de l'équation.

**Étape 3 — Conclure.**
Puisque l'équation admet au plus une solution et que $\alpha$ en est une, $\alpha$ est l'unique solution de $f(x)=0$ sur $[a,b]$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : la limite $\alpha$ est l'unique solution de $f(x)=0$ sur $[a,b]$.`,
    r`**Étape 1 — Utiliser la formule de la largeur.**
On part de $[0,3]$, donc $b_0-a_0=3$ et
$$b_n-a_n=\frac3{2^n}.$$
On cherche le plus petit entier $n$ tel que $\dfrac3{2^n}\le10^{-4}$.

**Étape 2 — Isoler la puissance de $2$.**
L'inégalité équivaut à
$$2^n\ge3\times10^4=30\,000.$$

**Étape 3 — Encadrer $30\,000$ par des puissances de $2$.**
On a
$$2^{14}=16\,384<30\,000,\qquad 2^{15}=32\,768\ge30\,000.$$
Ainsi $n=14$ est insuffisant, tandis que $n=15$ convient.

**Étape 4 — Vérifier et conclure.**
Pour $n=15$, $\dfrac3{2^{15}}\approx9{,}16\times10^{-5}\le10^{-4}$. Le nombre minimal d'étapes est donc $15$.

> **Conclusion.** Le nombre minimal d'étapes est $\boxed{15}$.`,
    r`**Étape 1 — Première étape.**
On part de $[a_0,b_0]=[1,2]$. On a $f(1)=-1<0$ et $f(2)=8-2-1=5>0$. Le milieu est $m_0=1{,}5$ et
$$f(1{,}5)=1{,}5^3-1{,}5-1=3{,}375-2{,}5=0{,}875>0.$$
Donc $[a_1,b_1]=[1,1{,}5]$.

**Étape 2 — Deuxième étape.**
Le milieu est $m_1=1{,}25$ et
$$f(1{,}25)=1{,}953125-1{,}25-1=-0{,}296875<0.$$
Comme $f(1{,}5)>0$, on garde $[a_2,b_2]=[1{,}25,1{,}5]$.

**Étape 3 — Troisième étape.**
Le milieu est $m_2=1{,}375$ et
$$f(1{,}375)=2{,}599609375-1{,}375-1=0{,}224609375>0.$$
Or $f(1{,}25)<0$, donc $[a_3,b_3]=[1{,}25,1{,}375]$.

**Étape 4 — Quatrième étape.**
Le milieu est $m_3=1{,}3125=\dfrac{21}{16}$ et
$$f(1{,}3125)=2{,}260986328125-1{,}3125-1=-0{,}051513671875<0.$$
Comme $f(1{,}375)>0$, on obtient $[a_4,b_4]=[1{,}3125,1{,}375]$.

**Étape 5 — Calculer $m_4$.**
$$m_4=\frac{1{,}3125+1{,}375}{2}=\frac{2{,}6875}{2}=1{,}34375=\frac{43}{32}.$$

> **Conclusion.** On a $m_4=\boxed{1.34375}$.`,
    r`**Étape 1 — Écrire la condition de précision.**
La largeur après $n$ étapes vaut $b_n-a_n=\dfrac{b-a}{2^n}$. Pour avoir une précision $10^{-p}$, on impose
$$\frac{b-a}{2^n}\le10^{-p}.$$

**Étape 2 — Isoler $2^n$ puis $n$.**
L'inégalité équivaut à
$$2^n\ge(b-a)\times10^p.$$
La fonction $x\mapsto\log_2 x$ est strictement croissante sur $]0,+\infty[$. En appliquant $\log_2$ aux deux membres,
$$n\ge\log_2(b-a)+p\log_2 10.$$
Il suffit donc de choisir $n=\left\lceil\log_2(b-a)+p\log_2 10\right\rceil$.

**Étape 3 — Éliminer les distracteurs.**
B utilise le logarithme népérien au lieu du logarithme de base $2$ : il manque une division par $\ln2$, donc l'expression est fausse. C est linéaire en $p$ et ne traduit pas la croissance exponentielle de $2^n$. D est très surestimé et ne vient pas de la résolution de l'inégalité. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $n=\left\lceil p\log_2 10+\log_2(b-a)\right\rceil$ ».`,
    r`**Étape 1 — Vérifier A.**
A est vraie. Si $f(a)f(b)=0$, il peut y avoir plusieurs racines ou une racine à une borne, et le choix de la moitié à conserver n'est pas toujours imposé. Par exemple, pour $f(x)=x(1-x)$ sur $[0,1]$, on a $f(0)=f(1)=0$ ; en gardant toujours la moitié gauche on converge vers $0$, en gardant toujours la moitié droite on converge vers $1$. La limite dépend donc des choix.

**Étape 2 — Vérifier B et C.**
B est vraie : si $f$ est continue et strictement monotone sur $[a,b]$, elle est injective, donc l'équation $f(x)=0$ admet au plus une solution ; comme $f(a)f(b)\le0$, le TVI (ou un cas aux bornes) en donne au moins une, et la dichotomie converge vers cette unique solution. C est vraie : on écrit $f(a_n)f(b_n)\le0$ et on passe à la limite en utilisant $f(a_n)\to f(\alpha)$ et $f(b_n)\to f(\alpha)$, ce qui exige la continuité de $f$ en $\alpha$ et donne $f(\alpha)^2\le0$.

**Étape 3 — Réfuter D.**
D est fausse : $b_n-a_n=\dfrac{b-a}{2^n}$ décroît géométriquement de raison $\dfrac12$, et non $2$.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f(a)f(b)=0$, la limite $\alpha$ de la dichotomie peut dépendre des choix de moitiés effectués. », la proposition B : « Si $f$ est continue et strictement monotone sur $[a,b]$ avec $f(a)f(b)\le0$, alors la limite $\alpha$ est l'unique solution de $f(x)=0$ sur $[a,b]$. » et la proposition C : « La convergence de la dichotomie vers $\alpha$ utilise la continuité de $f$ en $\alpha$ pour obtenir $f(\alpha)=0$. ».`,
    r`**Étape 1 — Ce que garantit la construction.**
À chaque étape, on conserve une moitié $[a_{n+1},b_{n+1}]$ telle que $f(a_{n+1})f(b_{n+1})\le0$. La fonction $f$ étant continue sur cet intervalle, le théorème des valeurs intermédiaires garantit l'existence d'au moins un zéro de $f$ dans $[a_n,b_n]$. Il ne garantit pas l'unicité : rien n'empêche $f$ de s'annuler plusieurs fois dans le même intervalle.

**Étape 2 — Donner un contre-exemple.**
Considérons sur $[0,1]$ la fonction
$$f(x)=\left(x-\frac14\right)\left(x-\frac12\right)\left(x-\frac34\right).$$
Elle est continue, et
$$f(0)=-\frac{3}{32}<0,\qquad f(1)=\frac{3}{32}>0,$$
donc $f(0)f(1)<0$. Pourtant $f$ possède trois zéros dans $[0,1]$ : $\dfrac14$, $\dfrac12$ et $\dfrac34$. En particulier, l'intervalle initial $[a_0,b_0]=[0,1]$ ne contient pas un unique zéro.

**Étape 3 — Conclure.**
La construction garantit l'existence d'au moins un zéro dans chaque intervalle, pas son unicité. La réponse est non.

> **Conclusion.** La réponse est « non » : chaque intervalle contient au moins un zéro, mais pas nécessairement un seul.`,
  ],
  "tle-continuite-p10-s12": [
    r`**Étape 1 — Appliquer le théorème de la bijection.** 
$f$ est continue et strictement croissante sur l'intervalle $I$. Le théorème de la bijection affirme que $f$ réalise une bijection de $I$ sur $J=f(I)$, et que sa réciproque $f^{-1}$ est continue sur $J$.

**Étape 2 — Déterminer le sens de variation de la réciproque.** 
Si $f$ est strictement croissante, alors $f^{-1}$ est strictement croissante sur $J$ : pour $y_1<y_2$ dans $J$, l'ordre inverse supposerait $f^{-1}(y_1)\ge f^{-1}(y_2)$, d'où $y_1=f(f^{-1}(y_1))\ge f(f^{-1}(y_2))=y_2$, contradiction.

**Étape 3 — Éliminer les autres propositions.** 
B est fausse : une fonction croissante a une réciproque croissante, pas décroissante. C est fausse : la réciproque est strictement croissante, donc monotone. D est fausse : $f^{-1}$ est définie sur $J=f(I)$, pas sur $I$.

> **Conclusion.** La bonne réponse est la proposition A : « $f^{-1}$ est continue et strictement croissante sur $J$. ».`,
    r`**Étape 1 — Traduire $f^{-1}(7)$.** 
Par définition, $f^{-1}(7)$ est l'unique réel $x$ tel que $f(x)=7$. L'unicité vient de ce que $f$ est strictement croissante sur $\mathbb{R}$. Comme $f$ est continue et que ses limites en $-\infty$ et $+\infty$ valent respectivement $-\infty$ et $+\infty$, le théorème de la bijection assure en outre que $f^{-1}(7)$ existe pour tout $7\in\mathbb{R}$.

**Étape 2 — Résoudre l'équation.** 
$$2x+1=7 \iff 2x=6 \iff x=3.$$
Donc $f^{-1}(7)=3$.

**Étape 3 — Vérifier.** 
On calcule $f(3)=2\times3+1=7$, ce qui confirme que $3$ est bien l'antécédent de $7$ par $f$.

> **Conclusion.** On a $f^{-1}(7)=\boxed{3}$.`,
    r`**Étape 1 — Identifier le cas strictement décroissant.** 
Le théorème de la bijection s'applique aussi lorsque $f$ est continue et strictement décroissante sur $I$ : $f$ est une bijection de $I$ sur $J=f(I)$ et $f^{-1}$ est continue sur $J$.

**Étape 2 — Déterminer le sens de variation.** 
La réciproque d'une fonction strictement décroissante est strictement décroissante : si $y_1<y_2$, alors $f^{-1}(y_1)>f^{-1}(y_2)$, sinon la décroissance de $f$ donnerait $y_1\ge y_2$. Ainsi $g=f^{-1}$ est continue et strictement décroissante sur $J$.

**Étape 3 — Éliminer les autres propositions.** 
A est fausse : $g$ ne peut pas être croissante. C est fausse : $g$ est strictement décroissante, donc monotone. D est fausse : la continuité de $g$ sur $J$ est justement garantie par le théorème.

> **Conclusion.** La bonne réponse est la proposition B : « $g$ est continue et strictement décroissante sur $J$. ».`,
    r`**Étape 1 — Utiliser la stricte croissance sur $[0\,;\,+\infty[$.** 
La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0\,;\,+\infty[$, donc elle y est injective. L'équation $f(x)=25$ a au plus une solution dans cet intervalle.

**Étape 2 — Résoudre l'équation.** 
$$x^2=25 \iff x=5 \text{ ou } x=-5.$$
Comme $f^{-1}(25)$ appartient à l'intervalle de départ $[0\,;\,+\infty[$, on élimine $-5$ et on obtient $f^{-1}(25)=5$.

**Étape 3 — Vérifier.** 
$f(5)=5^2=25$ et $5\ge0$. L'antécédent de $25$ dans $[0\,;\,+\infty[$ est donc bien $5$.

> **Conclusion.** On a $f^{-1}(25)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier que $g$ est une bijection.** 
La fonction $g(x)=x^2$ est continue et strictement croissante sur $[0\,;\,+\infty[$, et $g([0\,;\,+\infty[)=[0\,;\,+\infty[$. D'après le théorème de la bijection, $g$ admet une fonction réciproque définie sur $[0\,;\,+\infty[$.

**Étape 2 — Identifier cette réciproque.** 
Pour $x\ge0$, $g(f(x))=\left(\sqrt{x}\right)^2=x$. Pour $y\ge0$, $f(g(y))=\sqrt{y^2}=\lvert y\rvert=y$ puisque $y\ge0$. Ainsi $f\circ g$ et $g\circ f$ sont l'identité sur leurs domaines respectifs : $f$ est bien la réciproque de $g$.

**Étape 3 — Conclure.** 
La fonction racine carrée est donc la fonction réciproque de $x\mapsto x^2$ sur $[0\,;\,+\infty[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la demande.** 
$f^{-1}(8)$ est l'unique réel $x$ de $[0\,;\,+\infty[$ tel que $f(x)=8$, c'est-à-dire $x^2+2x=8$. L'unicité est assurée par la stricte croissance de $f$ sur cet intervalle.

**Étape 2 — Résoudre l'équation.** 
$$x^2+2x-8=0.$$
Le discriminant vaut $\Delta=2^2-4\times1\times(-8)=4+32=36$, donc les solutions sont $x=\dfrac{-2-6}{2}=-4$ et $x=\dfrac{-2+6}{2}=2$.

**Étape 3 — Sélectionner la solution du bon intervalle.** 
On a $x\in[0\,;\,+\infty[$, donc on élimine $-4$ et on garde $x=2$. Vérification : $f(2)=4+4=8$.

> **Conclusion.** On a $f^{-1}(8)=\boxed{2}$.`,
    r`**Étape 1 — Chercher les intervalles où $f$ est strictement monotone.** 
La fonction $f(x)=x^2$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$. Elle est donc strictement monotone sur tout intervalle contenu dans l'un de ces deux intervalles.

**Étape 2 — Tester les quatre propositions.** 
- A : sur $[-1\,;\,1]$, $f(-1)=f(1)=1$, donc $f$ n'est pas injective : pas de bijection.
- B : sur $\mathbb{R}$, $f(-1)=f(1)=1$, donc $f$ n'est pas injective.
- C : sur $[-1\,;\,0]$, $f$ est continue et strictement décroissante, donc bijective de $[-1\,;\,0]$ sur $[0\,;\,1]$, avec une réciproque continue.
- D : sur $[-1\,;\,2]$, $f(-1)=f(1)=1$, donc $f$ n'est pas injective.

**Étape 3 — Conclure.** 
Seul l'intervalle $[-1\,;\,0]$ convient. La proposition C est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition C : « $[-1\,;\,0]$ ».`,
    r`**Étape 1 — Poser l'équation de la réciproque.** 
Pour $x\in[0\,;\,+\infty[$, on cherche $y$ tel que $\sqrt{y-1}=x$. Comme $\sqrt{y-1}\ge0$, cette équation n'a de solution que pour $x\ge0$, ce qui correspond bien à l'intervalle de définition annoncé.

**Étape 2 — Isoler $y$.** 
En élevant au carré, ce qui est licite car les deux membres sont positifs :
$$x^2=y-1,$$
d'où :
$$y=x^2+1.$$

**Étape 3 — Vérifier.** 
Pour $y\ge1$, $f^{-1}(f(y))=(y-1)+1=y$. Pour $x\ge0$, $f(f^{-1}(x))=\sqrt{(x^2+1)-1}=\sqrt{x^2}=\lvert x\rvert=x$. La formule est donc correcte.

> **Conclusion.** L'expression de la réciproque est $\boxed{x^2+1}$.`,
    r`**Étape 1 — Traduire $f^{-1}(2)$.** 
Comme $f$ est continue et strictement décroissante sur $]1\,;\,+\infty[$, $f^{-1}(2)$ est l'unique réel $x$ de $]1\,;\,+\infty[$ tel que $\dfrac{1}{x-1}=2$.

**Étape 2 — Résoudre.** 
$$x-1=\frac12 \iff x=1+\frac12=\frac32=1{,}5.$$
Vérification : $\dfrac{1}{3/2-1}=\dfrac{1}{1/2}=2$. De plus, on peut vérifier que $f^{-1}(y)=1+\dfrac1y$ pour $y>0$ : en effet $f\left(1+\dfrac1y\right)=\dfrac{1}{1/y}=y$.

**Étape 3 — Contrôler.** 
La valeur $1{,}5$ appartient bien à $]1\,;\,+\infty[$ et donne $f(1{,}5)=2$.

> **Conclusion.** On a $f^{-1}(2)=\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.** 
- A : c'est le théorème de la bijection dans le cas croissant : $f$ est une bijection de $I$ sur $I$ et $f^{-1}$ est continue et strictement croissante sur $f(I)$. A est vraie.
- C : c'est l'existence de la bijection énoncée par le même théorème. C est vraie.

**Étape 2 — Vérifier la proposition B.** 
Si $f$ est continue et strictement décroissante sur $I$, elle est bijective de $I$ sur $f(I)$ et sa réciproque est continue et strictement décroissante sur $f(I)$. B est vraie.

**Étape 3 — Éliminer la proposition D.** 
La stricte monotonie est indispensable : $f(x)=x^2$ est continue sur $[-1\,;\,1]$ mais $f(-1)=f(1)=1$. Elle n'est pas injective, donc pas bijective de $[-1\,;\,1]$ sur son image $[0\,;\,1]$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue et strictement croissante sur $f(I)$. », la proposition B : « Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est continue et strictement décroissante sur $f(I)$. » et la proposition C : « Si $f$ est continue et strictement croissante sur $I$, alors $f$ est une bijection de $I$ sur $f(I)$. ».`,
    r`**Étape 1 — Justifier l'existence et l'unicité.** 
$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. D'après le théorème de la bijection, $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Pour tout réel $k$, l'équation $f(x)=k$ admet donc une unique solution.

**Étape 2 — Chercher une solution évidente.** 
On teste $x=2$ :
$$f(2)=2^3+2=8+2=10.$$
Comme $2$ est solution, c'est nécessairement l'unique solution.

**Étape 3 — Éliminer les autres propositions.** 
$f(1)=2\neq10$ ; pour $x=\sqrt{10}$, $f(x)=10\sqrt{10}+\sqrt{10}=11\sqrt{10}>10$ ; pour $x=\frac{10}{3}$, $f(x)$ est encore supérieur à $10$ (environ $37{,}37+3{,}33$). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Montrer que $f$ est strictement croissante sur $[1\,;\,+\infty[$.** 
Soient $1\le x<y$. Alors :
$$f(y)-f(x)=(y^3-x^3)-3(y-x)=(y-x)(y^2+xy+x^2-3).$$
Or $x\ge1$ et $y>1$, donc $x^2\ge1$, $xy\ge1$ et $y^2>1$, d'où $y^2+xy+x^2>3$. Ainsi $f(y)-f(x)>0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$.

**Étape 2 — Déterminer l'image de $[1\,;\,+\infty[$.** 
$f$ est continue sur $[1\,;\,+\infty[$ et $f(1)=1-3=-2$. De plus, $f(x)=x^3\left(1-\dfrac{3}{x^2}\right)$ tend vers $+\infty$ quand $x$ tend vers $+\infty$. L'image est donc $[-2\,;\,+\infty[$ et $f$ réalise une bijection de $[1\,;\,+\infty[$ sur $[-2\,;\,+\infty[$.

**Étape 3 — Calculer $f^{-1}(2)$.** 
On résout $x^3-3x=2$ sur $[1\,;\,+\infty[$. Or $x=2$ convient : $8-6=2$, et l'unicité est acquise par la stricte croissance. Donc $f^{-1}(2)=2$.

> **Conclusion.** On a $f^{-1}(2)=\boxed{2}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de $f$.** 
On sait $x_1<x_0<x_2$. Comme $f$ est strictement croissante sur $I$, l'ordre est conservé :
$$f(x_1)<f(x_0)<f(x_2).$$

**Étape 2 — En déduire le signe des deux différences.** 
En retranchant membre à membre, on obtient :
$$f(x_0)-f(x_1)>0 \qquad\text{et}\qquad f(x_2)-f(x_0)>0.$$
Le minimum de deux nombres strictement positifs est strictement positif, donc $\eta>0$.

**Étape 3 — Éliminer les autres propositions.** 
B est fausse : la continuité seule ne garantit pas des inégalités strictes entre les images. C est fausse : on veut justement démontrer la continuité de $f^{-1}$, on ne peut pas l'utiliser comme hypothèse. D est fausse : $x_1$ et $x_2$ appartiennent à $I$, pas à $J$ en général.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $f$ est strictement croissante et que $x_1<x_0<x_2$. ».`,
    r`**Étape 1 — Poser l'équation.** 
Pour $x\in[1\,;\,2[$, on cherche $y\in[0\,;\,+\infty[$ tel que $\dfrac{2y+1}{y+1}=x$. Le dénominateur $y+1$ ne s'annule pas sur $[0\,;\,+\infty[$.

**Étape 2 — Isoler $y$.** 
$$x(y+1)=2y+1 \iff xy+x=2y+1 \iff y(x-2)=1-x.$$
Comme $x\in[1\,;\,2[$, on a $x-2\neq0$, donc :
$$y=\frac{1-x}{x-2}=\frac{x-1}{2-x}.$$

**Étape 3 — Vérifier.** 
Pour $x=1$, on obtient $y=0$ et $f(0)=1$. Pour $x=\frac32$, on obtient $y=\frac{1/2}{1/2}=1$ et $f(1)=\frac32$. La formule donne bien $f^{-1}(x)=\frac{x-1}{2-x}$.

> **Conclusion.** L'expression de la réciproque est $\boxed{(x-1)/(2-x)}$.`,
    r`**Étape 1 — Caractériser l'image réciproque.** 
Sur $[0\,;\,+\infty[$, $f(x)=x^2$ est continue et strictement croissante. L'image réciproque de $[1\,;\,4]$ est donc l'ensemble des $x\ge0$ tels que $1\le x^2\le4$.

**Étape 2 — Résoudre l'encadrement.** 
Pour $x\ge0$, la fonction $x\mapsto x^2$ est croissante, donc :
$$1\le x^2\le4 \iff 1\le x\le2.$$
L'intervalle demandé est ainsi $[a\,;\,b]=[1\,;\,2]$.

**Étape 3 — Calculer la longueur.** 
$$b-a=2-1=1.$$
On peut contrôler que $f^{-1}([1\,;\,4])$ est bien l'image de $[1\,;\,4]$ par la réciproque $x\mapsto\sqrt{x}$, qui est $[1\,;\,2]$.

> **Conclusion.** On a $b-a=\boxed{1}$.`,
    r`**Étape 1 — Déterminer l'image de $[-1\,;\,1]$ par $f_m$.** 
La fonction $f_m$ est continue et strictement décroissante sur $[-1\,;\,1]$. D'après le théorème de la bijection, son image est l'intervalle fermé dont les bornes sont les valeurs aux extrémités :
$$f_m(-1)=(-1)^3-3(-1)+m=m+2,$$
$$f_m(1)=1^3-3\times1+m=m-2.$$
Donc $f_m([-1\,;\,1])=[m-2\,;\,m+2]$.

**Étape 2 — Traduire l'existence d'une solution.** 
L'équation $f_m(x)=0$ admet une solution dans $[-1\,;\,1]$ si et seulement si $0\in[m-2\,;\,m+2]$, c'est-à-dire :
$$m-2\le0\le m+2 \iff -2\le m\le2.$$
La stricte décroissance garantit alors l'unicité de cette solution.

**Étape 3 — Compter les entiers.** 
Les entiers $m$ vérifiant $-2\le m\le2$ sont $-2$, $-1$, $0$, $1$ et $2$, soit $5$ valeurs.

> **Conclusion.** Il y a $\boxed{5}$ entiers $m$ convenables.`,
    r`**Étape 1 — Traduire l'hypothèse sur $y$.** 
L'inégalité $\lvert y-y_0\rvert<\eta$ équivaut à :
$$y_0-\eta<y<y_0+\eta,$$
c'est-à-dire, puisque $y_0=f(x_0)$ :
$$f(x_0)-\eta<y<f(x_0)+\eta.$$

**Étape 2 — Encadrer les valeurs de $f$ aux bornes.** 
Comme $\eta=\min\bigl(f(x_0)-f(x_1),\,f(x_2)-f(x_0)\bigr)$, on a $\eta\le f(x_0)-f(x_1)$ et $\eta\le f(x_2)-f(x_0)$. Donc :
$$f(x_1)\le f(x_0)-\eta \qquad\text{et}\qquad f(x_0)+\eta\le f(x_2).$$

**Étape 3 — Assembler les inégalités.** 
En combinant les deux encadrements :
$$f(x_1)\le f(x_0)-\eta<y<f(x_0)+\eta\le f(x_2).$$
C'est exactement l'encadrement de la proposition D. Les propositions A, B et C inversent ou déplacent les bornes de façon incorrecte.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x_1)\le f(x_0)-\eta<y<f(x_0)+\eta\le f(x_2)$ ».`,
    r`**Étape 1 — Justifier l'existence et l'unicité.** 
La fonction $f(x)=x+\sqrt{x}$ est la somme de deux fonctions continues et strictement croissantes sur $[0\,;\,+\infty[$ ; elle est donc continue et strictement croissante sur cet intervalle. L'équation $f(x)=6$ admet donc au plus une solution.

**Étape 2 — Résoudre l'équation.** 
Posons $t=\sqrt{x}$, avec $t\ge0$. Alors $x=t^2$ et l'équation devient :
$$t^2+t=6 \iff t^2+t-6=0.$$
Le discriminant vaut $1+24=25$, d'où $t=\dfrac{-1+5}{2}=2$ ou $t=\dfrac{-1-5}{2}=-3$. Comme $t\ge0$, on garde $t=2$, donc $x=t^2=4$.

**Étape 3 — Vérifier.** 
$f(4)=4+\sqrt{4}=4+2=6$. La solution $x=4$ est bien l'unique antécédent de $6$.

> **Conclusion.** On a $f^{-1}(6)=\boxed{4}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.** 
- A : c'est l'énoncé du théorème de la bijection pour une fonction strictement croissante. A est vraie.
- D : dans le cas strictement décroissant, le théorème de la bijection donne la continuité et la stricte décroissance de la réciproque sur $f(I)$. D est vraie.

**Étape 2 — Éliminer B.** 
La continuité est une hypothèse indispensable du théorème. Par exemple, la fonction définie sur $[0\,;\,1]$ par $f(0)=0$ et $f(x)=x+1$ pour $x>0$ est strictement croissante mais discontinue en $0$. B est fausse.

**Étape 3 — Éliminer C.** 
Une fonction continue peut avoir un point fixe sans être monotone : $f(x)=x^2$ sur $[-1\,;\,1]$ vérifie $f(0)=0$ et $f(1)=1$, mais elle n'est pas monotone sur $[-1\,;\,1]$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement croissante sur un intervalle $I$, alors $f$ est une bijection de $I$ sur $f(I)$. » et la proposition D : « Si $f$ est continue et strictement décroissante sur $I$, alors $f^{-1}$ est continue et strictement décroissante sur $f(I)$. ».`,
    r`**Étape 1 — Vérifier la proposition A.** 
Une fonction continue et strictement monotone sur un intervalle $I$ est, par le théorème de la bijection, une bijection sur $f(I)$, et sa réciproque est continue et de même sens de variation. A est vraie.

**Étape 2 — Vérifier la proposition B.** 
L'image d'un intervalle par une fonction continue est un intervalle : c'est une conséquence du théorème des valeurs intermédiaires. B est vraie.

**Étape 3 — Éliminer C et D.** 
- C : si $f$ est strictement croissante, sa réciproque l'est aussi, et non strictement décroissante. C est fausse.
- D : une fonction strictement monotone n'est pas nécessairement continue ; par exemple $f(0)=0$ et $f(x)=x+1$ pour $x>0$ sur $[0\,;\,1]$ est strictement croissante mais discontinue en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $f^{-1}$ est continue sur $f(I)$ et a le même sens de variation que $f$. » et la proposition B : « L'image d'un intervalle par une fonction continue est toujours un intervalle. ».`,
  ],
  "tle-continuite-p10-s13": [
    r`**Étape 1 — Traduire l'hypothèse $k\in f(I)$.** 
Dire que $k$ appartient à l'image $f(I)$ signifie qu'il existe au moins un réel $x_0$ dans l'intervalle $I$ tel que $f(x_0)=k$. L'équation $f(x)=k$ admet donc au moins une solution dans $I$.

**Étape 2 — Examiner l'unicité.** 
La seule continuité ne donne pas l'unicité. Par exemple, $f(x)=x^2$ est continue sur $[-1\,;\,1]$ et $1\in f([-1\,;\,1])$, mais l'équation $x^2=1$ admet deux solutions $-1$ et $1$ dans cet intervalle.

**Étape 3 — Éliminer les autres propositions.** 
A est fausse puisque l'unicité n'est pas garantie sans stricte monotonie. B contredit l'existence établie à l'étape 1. D est fausse : le nombre de solutions peut être $1$, $2$, ou davantage ; il n'est pas nécessairement égal à $2$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « L'équation $f(x)=k$ admet au moins une solution dans $I$. ».`,
    r`**Étape 1 — Isoler $x$.** 
L'équation $f(x)=9$ s'écrit :
$$x^3+1=9 \iff x^3=8.$$

**Étape 2 — Résoudre.** 
Le réel $2$ vérifie $2^3=8$, et la fonction $x\mapsto x^3$ est strictement croissante sur $\mathbb{R}$. L'équation $x^3=8$ admet donc l'unique solution $x=2$.

**Étape 3 — Vérifier.** 
$f(2)=2^3+1=8+1=9$. La stricte croissance de $f$ sur $\mathbb{R}$ confirme que $2$ est bien la seule solution de $f(x)=9$.

> **Conclusion.** La solution de l'équation est $\boxed{2}$.`,
    r`**Étape 1 — Existence d'une solution.** 
La fonction $f$ est continue sur $[0\,;\,2]$. De plus, $f(0)-0=f(0)=-1<0$ et $f(2)-0=f(2)=3>0$. Le théorème des valeurs intermédiaires appliqué à $f$ sur $[0\,;\,2]$ assure l'existence d'au moins un réel $c\in[0\,;\,2]$ tel que $f(c)=0$.

**Étape 2 — Unicité de la solution.** 
La fonction $f$ est strictement croissante sur $[0\,;\,2]$, donc strictement monotone : elle est injective. Deux réels distincts ne peuvent donc pas avoir la même image $0$. La solution trouvée est unique.

**Étape 3 — Éliminer les autres propositions.** 
A est exclue par l'existence prouvée ; C et D sont exclues par l'unicité. Il y a donc exactement une solution, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Écrire l'équation.** 
On résout $f(x)=5$, c'est-à-dire :
$$2x-3=5.$$

**Étape 2 — Isoler $x$.** 
$$2x=5+3=8 \iff x=4.$$
La fonction $f$ étant strictement croissante sur $\mathbb{R}$, cette solution est unique.

**Étape 3 — Vérifier.** 
$f(4)=2\times4-3=8-3=5$. L'unique antécédent de $5$ par $f$ est donc bien $4$. On peut aussi observer que $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ puisque ses limites en $-\infty$ et $+\infty$ valent respectivement $-\infty$ et $+\infty$ : l'existence et l'unicité de la solution étaient donc garanties avant même la résolution algébrique.

> **Conclusion.** La solution de l'équation est $\boxed{4}$.`,
    r`**Étape 1 — Existence.** 
Soit $k\in f(I)$. Par définition de l'image, il existe $x_0\in I$ tel que $f(x_0)=k$. L'équation $f(x)=k$ admet donc au moins une solution $x_0$ dans $I$.

**Étape 2 — Unicité.** 
Supposons que $x_1$ et $x_2$ soient deux solutions de $f(x)=k$ dans $I$. Alors $f(x_1)=f(x_2)$. Comme $f$ est strictement monotone sur $I$, elle est injective : on en déduit $x_1=x_2$. La solution est donc unique.

**Étape 3 — Conclure.** 
Pour tout $k\in f(I)$, il existe un et un seul $x\in I$ tel que $f(x)=k$. C'est précisément l'énoncé du théorème de la bijection dans le cas monotone.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier l'existence et l'unicité.** 
La fonction $f(x)=x^3+3x$ est continue sur $\mathbb{R}$ comme somme de fonctions continues. Elle est strictement croissante sur $\mathbb{R}$ : pour $x<y$, on a $x^3<y^3$ et $3x<3y$, donc $f(x)<f(y)$. De plus, $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. D'après le théorème de la bijection, $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : l'équation $f(x)=4$ admet donc une unique solution.

**Étape 2 — Trouver la solution.** 
On teste $x=1$ :
$$f(1)=1^3+3\times1=1+3=4.$$
Comme $1$ est solution et que la solution est unique, c'est la solution cherchée.

**Étape 3 — Vérifier.** 
$f(1)=4$ et la stricte croissance interdit toute autre solution réelle.

> **Conclusion.** L'unique solution est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer la condition suffisante.** 
Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b)\le0$, alors $0$ est compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires donne l'existence d'un $c\in[a\,;\,b]$ tel que $f(c)=0$. Si $f(a)f(b)<0$, ce $c$ est même dans $]a\,;\,b[$.

**Étape 2 — Éliminer les autres propositions.** 
- A : si $f(a)f(b)>0$, il peut ne pas y avoir de solution ; par exemple $f(x)=x^2+1$ sur $[-1\,;\,1]$ vérifie $f(-1)f(1)=4>0$ et ne s'annule jamais.
- B : sans hypothèse de continuité, le TVI ne s'applique pas ; la seule définition sur $[a\,;\,b]$ ne garantit rien.
- C : la stricte monotonie ne suffit pas si $f(a)$ et $f(b)$ ont le même signe ; par exemple $f(x)=x+2$ sur $[0\,;\,1]$ est strictement croissante, $f(0)f(1)=6>0$, et ne s'annule pas.

**Étape 3 — Conclure.** 
Seule la proposition D réunit les deux hypothèses utiles : continuité et produit $f(a)f(b)\le0$.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)\le0$. ».`,
    r`**Étape 1 — Justifier l'unicité.** 
La fonction $f(x)=x^3+x$ est continue et strictement croissante sur $\mathbb{R}$, comme somme de $x\mapsto x^3$ et de $x\mapsto x$, toutes deux strictement croissantes. L'équation $f(x)=-10$ admet donc au plus une solution réelle.

**Étape 2 — Résoudre.** 
On remarque que $x=-2$ convient :
$$f(-2)=(-2)^3+(-2)=-8-2=-10.$$
La solution existe donc, et l'unicité montre que c'est la seule.

**Étape 3 — Vérifier.** 
$f(-2)=-10$ ; la stricte croissance de $f$ sur $\mathbb{R}$ exclut toute autre solution.

> **Conclusion.** La solution de l'équation est $\boxed{-2}$.`,
    r`**Étape 1 — Résoudre l'équation.** 
L'équation $x^2=2$ admet deux solutions réelles :
$$x=\sqrt{2} \qquad\text{et}\qquad x=-\sqrt{2}.$$

**Étape 2 — Vérifier l'appartenance à l'intervalle.** 
Or $\sqrt{2}\approx1{,}414$, donc $\sqrt{2}\in[-2\,;\,2]$ et $-\sqrt{2}\in[-2\,;\,2]$. Les deux solutions appartiennent bien à l'intervalle considéré.

**Étape 3 — Conclure.** 
La fonction $x\mapsto x^2$ n'est pas monotone sur $[-2\,;\,2]$ : elle décroît sur $[-2\,;\,0]$ puis croît sur $[0\,;\,2]$. L'hypothèse de stricte monotonie manque, et l'équation admet deux solutions et non une seule.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.** 
Dire que $k\in f(I)$ signifie qu'il existe $x\in I$ tel que $f(x)=k$. L'équation admet donc au moins une solution dans $I$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : si $x\in I$ vérifie $f(x)=k$, alors $k=f(x)$ appartient bien à l'ensemble des images $f(I)$. B est vraie.
- C : si $f$ est strictement monotone, elle est injective ; deux solutions distinctes de $f(x)=k$ auraient la même image, ce qui est impossible. C est vraie.

**Étape 3 — Éliminer D.** 
L'unicité de la solution ne force pas la stricte monotonie : $f(x)=x^2$ sur $[-2\,;\,2]$ n'est pas monotone, mais l'équation $f(x)=0$ y admet l'unique solution $x=0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $I$ et $k\in f(I)$, alors l'équation $f(x)=k$ admet au moins une solution dans $I$. », la proposition B : « Si $f(x)=k$ admet une solution dans $I$, alors $k\in f(I)$. » et la proposition C : « Si $f$ est continue et strictement monotone sur $I$, alors l'équation $f(x)=k$ admet au plus une solution dans $I$. ».`,
    r`**Étape 1 — Étudier les variations de $f(x)=x^3-3x$.** 
La fonction $f$ est continue sur $[-2\,;\,2]$ et $f'(x)=3x^2-3=3(x-1)(x+1)$. Ainsi $f$ est strictement croissante sur $[-2\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,2]$.

**Étape 2 — Calculer les valeurs aux bornes et aux sommets.** 
$$f(-2)=-8+6=-2, \qquad f(-1)=-1+3=2,$$
$$f(1)=1-3=-2, \qquad f(2)=8-6=2.$$
Sur chacun des trois intervalles, $f$ est continue et strictement monotone, et la valeur $1$ est comprise entre les valeurs aux bornes.

**Étape 3 — Conclure.** 
- Sur $[-2\,;\,-1]$, $f$ croît de $-2$ à $2$ : l'équation $f(x)=1$ a une unique solution.
- Sur $[-1\,;\,1]$, $f$ décroît de $2$ à $-2$ : une unique solution.
- Sur $[1\,;\,2]$, $f$ croît de $-2$ à $2$ : une unique solution.

Ces trois solutions sont distinctes car aucun sommet ne donne $f=1$. Il y a donc exactement $3$ solutions, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Existence et unicité de $\alpha$.** 
La fonction $f(x)=x^3+x-3$ est continue et strictement croissante sur $\mathbb{R}$ comme somme de fonctions strictement croissantes. Ses limites en $-\infty$ et $+\infty$ valent respectivement $-\infty$ et $+\infty$, donc $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : l'équation $f(x)=0$ admet une unique solution $\alpha$.

**Étape 2 — Encadrer $\alpha$.** 
On calcule :
$$f(1)=1+1-3=-1<0, \qquad f(2)=8+2-3=7>0.$$
Comme $f$ est continue et strictement croissante, le théorème de la bijection donne $\alpha\in]1\,;\,2[$.

**Étape 3 — Donner la partie entière.** 
Tout réel de $]1\,;\,2[$ a pour partie entière $1$. Donc $\lfloor\alpha\rfloor=1$.

> **Conclusion.** La partie entière de $\alpha$ est $\boxed{1}$.`,
    r`**Étape 1 — Justifier que $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.** 
La fonction $f(x)=x^3+x$ est continue sur $\mathbb{R}$ et strictement croissante comme somme de deux fonctions strictement croissantes. De plus, $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$. D'après le théorème de la bijection, $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.

**Étape 2 — Conclure pour l'équation $f(x)=k$.** 
Tout réel $k$ appartient à $f(\mathbb{R})=\mathbb{R}$. Pour chaque $k\in\mathbb{R}$, l'équation $f(x)=k$ admet donc une unique solution dans $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.** 
A, B et C imposent des restrictions injustifiées : $k=-1$, $k=2$ ou $k=0$ donnent aussi une unique solution. Seule la proposition D traduit le résultat pour tout réel $k$.

> **Conclusion.** La bonne réponse est la proposition D : « pour tout $k\in\mathbb{R}$ ».`,
    r`**Étape 1 — Déterminer l'image de $[-1\,;\,2]$ par $f$.** 
La fonction $f(x)=x^3+x$ est continue et strictement croissante sur $\mathbb{R}$, donc sur $[-1\,;\,2]$. Son image sur cet intervalle est :
$$f([-1\,;\,2])=[f(-1)\,;\,f(2)]=[-2\,;\,10].$$

**Étape 2 — Caractériser les entiers $k$ acceptables.** 
Pour tout $k\in[-2\,;\,10]$, l'équation $f(x)=k$ admet une unique solution dans $[-1\,;\,2]$. Pour $k$ hors de cet intervalle, elle n'en admet aucune dans $[-1\,;\,2]$. Les entiers convenables sont donc ceux de $-2$ à $10$ inclus.

**Étape 3 — Compter.** 
Le nombre d'entiers de $-2$ à $10$ vaut :
$$10-(-2)+1=13.$$
On peut lister : $-2,-1,0,\ldots,10$, ce qui fait bien $13$ valeurs.

> **Conclusion.** Il y a $\boxed{13}$ entiers $k$ convenables.`,
    r`**Étape 1 — Analyser l'équation selon le signe de $m$.** 
L'équation $x^2=m$ n'a pas de solution réelle si $m<0$.

**Étape 2 — Discuter selon $m\ge0$ dans $[-1\,;\,1]$.** 
- Si $m=0$, l'équation $x^2=0$ a pour unique solution $x=0$, qui appartient à $[-1\,;\,1]$.
- Si $0<m<1$, les solutions sont $-\sqrt{m}$ et $\sqrt{m}$ ; comme $0<\sqrt{m}<1$, elles sont distinctes et toutes deux dans $[-1\,;\,1]$ : il y a deux solutions.
- Si $m=1$, les solutions sont $-1$ et $1$, toutes deux dans $[-1\,;\,1]$ : deux solutions.
- Si $m>1$, $x^2=m$ imposerait $\lvert x\rvert>1$ pour tout $x\in[-1\,;\,1]$, donc aucune solution.

**Étape 3 — Conclure.** 
L'unicité dans $[-1\,;\,1]$ n'a lieu que pour $m=0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m=0$ ».`,
    r`**Étape 1 — Étudier les variations de $f(x)=x^3-3x+1$.** 
La fonction $f$ est continue et dérivable sur $\mathbb{R}$, avec $f'(x)=3x^2-3=3(x-1)(x+1)$. Le tableau de variations donne : $f$ strictement croissante sur $]-\infty\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$, strictement croissante sur $[1\,;\,+\infty[$.

**Étape 2 — Calculer les extremums locaux.** 
$$f(-1)=-1+3+1=3, \qquad f(1)=1-3+1=-1.$$
Ainsi $f$ croît de $-\infty$ à $3$ sur $]-\infty\,;\,-1]$, décroît de $3$ à $-1$ sur $[-1\,;\,1]$, puis croît de $-1$ à $+\infty$ sur $[1\,;\,+\infty[$.

**Étape 3 — Localiser les racines.** 
Comme $0$ est strictement compris entre $-1$ et $3$, le théorème de la bijection donne une unique racine dans chacun des intervalles $]-\infty\,;\,-1[$, $]-1\,;\,1[$ et $]1\,;\,+\infty[$. Les extremums étant non nuls, ces trois racines sont distinctes : l'équation admet exactement $3$ solutions réelles.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Factoriser l'équation.** 
L'équation $x^3-3x+1=3$ équivaut à :
$$x^3-3x-2=0.$$
On remarque que $-1$ est racine : $(-1)^3-3(-1)-2=-1+3-2=0$. On factorise par $(x+1)$ :
$$x^3-3x-2=(x+1)(x^2-x-2)=(x+1)(x-2)(x+1)=(x-2)(x+1)^2.$$

**Étape 2 — Résoudre.** 
L'équation devient $(x-2)(x+1)^2=0$, donc $x=2$ ou $x=-1$.

**Étape 3 — Compter les solutions distinctes.** 
Les solutions sont $-1$ et $2$ : il y a deux solutions réelles distinctes, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Déterminer le nombre de solutions selon $m$.** 
La fonction $f(x)=x^3-3x+1$ est continue sur $\mathbb{R}$, avec $f'(x)=3(x-1)(x+1)$. Ses variations sont : croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$, croissante sur $[1\,;\,+\infty[$. Ses extremums valent :
$$f(-1)=3 \quad\text{(maximum local)}, \qquad f(1)=-1 \quad\text{(minimum local)}.$$

**Étape 2 — Caractériser les entiers $m$ donnant trois solutions.** 
La droite horizontale $y=m$ coupe la courbe en trois points distincts si et seulement si $m$ est strictement compris entre le minimum local et le maximum local :
$$-1<m<3.$$
Les entiers $m$ vérifiant cette double inégalité sont $m=0$, $m=1$ et $m=2$.

**Étape 3 — Conclure.** 
Il y a donc $3$ entiers $m$ convenables. Pour $m=-1$ ou $m=3$, l'un des points d'intersection est un extremum et les solutions distinctes ne sont plus qu'au nombre de deux.

> **Conclusion.** Il y a $\boxed{3}$ entiers $m$ convenables.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors $f(a)$ et $f(b)$ sont de signes contraires, donc $0$ est strictement compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires assure l'existence d'un $c\in]a\,;\,b[$ tel que $f(c)=0$. A est vraie.

**Étape 2 — Vérifier B et D.** 
- B : avec en plus la stricte monotonie, $f$ est injective ; la solution fournie par le TVI est donc unique. B est vraie.
- D : une fonction strictement monotone sur $[a\,;\,b]$ est injective, donc l'équation $f(x)=0$ admet au plus une solution dans $[a\,;\,b]$. D est vraie.

**Étape 3 — Éliminer C.** 
La condition $f(a)f(b)\le0$ ne garantit pas l'unicité. Pour exhiber plusieurs solutions, prenons $f(x)=x^3-x$ sur $[-1\,;\,1]$. On a $f(-1)=(-1)^3-(-1)=0$ et $f(1)=1^3-1=0$, donc $f(-1)f(1)=0$ : la condition $f(a)f(b)\le0$ est bien vérifiée. Pourtant $f(x)=x(x-1)(x+1)$ s'annule en $-1$, $0$ et $1$, soit trois solutions distinctes dans $[-1\,;\,1]$. C est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. », la proposition B : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet une unique solution dans $]a\,;\,b[$. » et la proposition D : « Si $f$ est strictement monotone sur $[a\,;\,b]$, alors l'équation $f(x)=0$ admet au plus une solution dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Vérifier la proposition A.** 
Sur $[-3\,;\,3]$, l'équation $x^2=4$ admet les solutions $-2$ et $2$, qui sont distinctes : cela fait deux solutions. Sur $[0\,;\,3]$, seul $2$ convient. A est vraie.

**Étape 2 — Éliminer B et D.** 
- B : la continuité n'implique pas la stricte monotonie ; $f(x)=x^2$ est continue sur $[-1\,;\,1]$ mais n'y est pas monotone. B est fausse.
- D : l'unicité d'une solution ne force pas la stricte monotonie. Sur $[-2\,;\,2]$, $f(x)=x^2$ n'est pas monotone, et l'équation $f(x)=0$ y admet pourtant l'unique solution $x=0$. D est fausse.

**Étape 3 — Vérifier C.** 
Si $f$ est continue et strictement monotone sur $I$, le théorème de la bijection affirme que $f$ réalise une bijection de $I$ sur $f(I)$. Pour tout $k\in f(I)$, il existe donc un unique $x\in I$ tel que $f(x)=k$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $x^2=4$ admet deux solutions dans $[-3\,;\,3]$ et une seule dans $[0\,;\,3]$. » et la proposition C : « Si $f$ est continue et strictement monotone sur $I$, alors pour tout $k\in f(I)$, l'équation $f(x)=k$ admet exactement une solution dans $I$. ».`,
  ],
  "tle-continuite-p10-s14": [
    r`**Étape 1 — Relire la définition.** 
Un point fixe de $f$ est un réel $x$ appartenant à l'ensemble de définition $I$ de $f$ tel que $f(x)=x$. Géométriquement, ce sont les abscisses des points d'intersection de la courbe représentative de $f$ avec la droite d'équation $y=x$.

**Étape 2 — Éliminer les autres propositions.** 
- B correspond aux racines de $f$, c'est-à-dire aux solutions de $f(x)=0$, et non aux points fixes.
- C correspond aux points critiques de $f$ où la dérivée s'annule, ce qui n'a pas de rapport général avec $f(x)=x$.
- D correspond à l'équation $f(x)=-x$, soit $f(x)+x=0$, qui est une autre équation.

**Étape 3 — Conclure.** 
La seule définition correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Un réel $x\in I$ tel que $f(x)=x$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un point fixe $x$ de $f$ vérifie $f(x)=x$, c'est-à-dire :
$$3x-2=x.$$

**Étape 2 — Résoudre.** 
On isole $x$ :
$$3x-x=2 \iff 2x=2 \iff x=1.$$
La fonction affine $f$ est strictement croissante et son équation $f(x)-x=0$ est du premier degré : la solution trouvée est unique.

**Étape 3 — Vérifier.** 
$f(1)=3\times1-2=1$. Le réel $1$ vérifie donc bien $f(1)=1$ : c'est l'unique point fixe de $f$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire l'équation.** 
Un point fixe $x$ de $f$ vérifie $f(x)=x$, soit :
$$x^2-2=x.$$

**Étape 2 — Résoudre l'équation du second degré.** 
En ramenant tout dans le membre de gauche :
$$x^2-x-2=0.$$
Le discriminant vaut $\Delta=(-1)^2-4\times1\times(-2)=1+8=9$, donc les solutions sont :
$$x=\frac{1-3}{2}=-1 \qquad\text{et}\qquad x=\frac{1+3}{2}=2.$$

**Étape 3 — Vérifier et conclure.** 
$f(-1)=1-2=-1$ et $f(2)=4-2=2$. Les deux réels $-1$ et $2$ sont bien des points fixes de $f$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$ et $2$ ».`,
    r`**Étape 1 — Écrire l'équation.** 
Un point fixe $x$ de $f$ vérifie $f(x)=x$, soit :
$$x^2-4x+5=x.$$

**Étape 2 — Se ramener à une équation du second degré.** 
En retranchant $x$ des deux membres :
$$x^2-5x+5=0.$$
Le discriminant vaut $\Delta=25-20=5>0$ : l'équation admet donc deux solutions réelles distinctes, qui sont les deux points fixes de $f$.

**Étape 3 — Calculer la somme sans résoudre.** 
D'après les relations entre coefficients et racines d'un trinôme $ax^2+bx+c$, la somme des deux racines vaut ici $-\dfrac{b}{a}=\dfrac51=5$. On peut vérifier que les racines sont $\dfrac{5-\sqrt5}{2}$ et $\dfrac{5+\sqrt5}{2}$, dont la somme vaut bien $5$.

> **Conclusion.** La somme des points fixes de $f$ est $\boxed{5}$.`,
    r`**Étape 1 — Chercher un contre-exemple.** 
L'hypothèse $f([0\,;\,1])\subset[0\,;\,1]$ n'est pas donnée : les valeurs de $f$ peuvent sortir de l'intervalle. Considérons la fonction affine :
$$f(x)=\frac32 x+\frac12.$$
Elle est continue sur $[0\,;\,1]$ et vérifie $f(0)=\dfrac12$ et $f(1)=\dfrac32+\dfrac12=2$.

**Étape 2 — Chercher ses points fixes.** 
Un point fixe vérifie $\dfrac32 x+\dfrac12=x$. En retranchant $\dfrac32 x$ des deux membres :
$$\frac12=x-\frac32 x=-\frac12 x,$$
d'où, en multipliant par $-2$, $x=-1$.

**Étape 3 — Conclure.** 
L'unique point fixe de $f$ est $-1$, qui n'appartient pas à $[0\,;\,1]$. La fonction $f$ n'admet donc aucun point fixe dans $[0\,;\,1]$ : l'affirmation est fausse. On vérifie au passage que $f([0\,;\,1])=[\frac12\,;\,2]$, intervalle qui n'est pas contenu dans $[0\,;\,1]$ : c'est précisément l'hypothèse manquante du théorème du point fixe.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Se ramener à une fonction qui s'annule.** 
On suppose $f$ continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$. En particulier $f(a)\in[a\,;\,b]$, donc $f(a)\ge a$ ; de même $f(b)\in[a\,;\,b]$ donne $f(b)\le b$. Posons :
$$g(x)=f(x)-x.$$
La fonction $g$ est continue sur $[a\,;\,b]$ comme différence de fonctions continues.

**Étape 2 — Appliquer le théorème des valeurs intermédiaires.** 
On a $g(a)=f(a)-a\ge0$ et $g(b)=f(b)-b\le0$. Si $g(a)=0$ ou $g(b)=0$, on a déjà un point fixe en $a$ ou en $b$. Sinon $g(a)>0>g(b)$ : le théorème des valeurs intermédiaires appliqué à $g$ sur $[a\,;\,b]$ fournit un réel $c\in]a\,;\,b[$ tel que $g(c)=0$.

**Étape 3 — Traduire et éliminer les autres propositions.** 
L'égalité $g(c)=0$ signifie $f(c)-c=0$, soit $f(c)=c$ : $c$ est un point fixe. Le théorème garantit l'existence d'au moins un point fixe, mais pas son unicité (C est donc trop fort), et il n'impose ni constance (A) ni stricte croissance (D). La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=c$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un point fixe $x$ de $f$ vérifie :
$$\frac{x}{2}+1=x.$$

**Étape 2 — Résoudre l'équation.** 
En retranchant $\dfrac{x}{2}$ aux deux membres :
$$1=x-\frac{x}{2}=\frac{x}{2},$$
donc $x=2$. L'équation étant affine, cette solution est unique.

**Étape 3 — Vérifier les hypothèses et le résultat.** 
Pour $x\in[0\,;\,3]$, on a $\dfrac{x}{2}\in[0\,;\,1{,}5]$, donc $f(x)\in[1\,;\,2{,}5]\subset[0\,;\,3]$ : $f$ envoie bien $[0\,;\,3]$ dans lui-même. Le théorème du point fixe garantit donc l'existence d'au moins un point fixe, et le calcul donne $f(2)=\dfrac22+1=2$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation.** 
Un point fixe $x$ de $f(x)=x^3$ sur $[0\,;\,1]$ vérifie :
$$x^3=x.$$

**Étape 2 — Factoriser et résoudre.** 
En faisant tout passer dans le membre de gauche :
$$x^3-x=0 \iff x(x^2-1)=0 \iff x(x-1)(x+1)=0.$$
Les solutions réelles sont donc $x=0$, $x=1$ et $x=-1$.

**Étape 3 — Restreindre à l'intervalle $[0\,;\,1]$.** 
Le réel $-1$ n'appartient pas à $[0\,;\,1]$ ; en revanche $0$ et $1$ y appartiennent. Ainsi $f$ admet exactement deux points fixes dans $[0\,;\,1]$, ce qui correspond à la proposition C. On vérifie bien sûr que $f(0)=0$ et $f(1)=1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ et $1$ ».`,
    r`**Étape 1 — Identifier la fonction associée à la suite.** 
La suite est définie par $u_{n+1}=f(u_n)$ avec $f(x)=\dfrac{x}{2}+1$ et $u_0=0$. Le point fixe de $f$ est la solution de $\dfrac{x}{2}+1=x$, soit $x=2$.

**Étape 2 — Calculer les termes demandés.** 
$$u_1=\frac{u_0}{2}+1=\frac02+1=1,$$
$$u_2=\frac{u_1}{2}+1=\frac12+1=\frac32=1{,}5,$$
$$u_3=\frac{u_2}{2}+1=\frac{3/2}{2}+1=\frac34+1=\frac74=1{,}75.$$

**Étape 3 — Contrôler avec l'expression explicite.** 
On montre par récurrence que $u_n=2\left(1-\dfrac{1}{2^n}\right)$ : pour $n=0$, on retrouve $0$, et le calcul précédent donne bien $u_3=2\left(1-\dfrac18\right)=\dfrac74$. La suite s'approche de $2$, ce qui est cohérent avec le point fixe trouvé.

> **Conclusion.** On a $u_3=\boxed{1.75}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
C'est exactement le théorème du point fixe : si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, on pose $g(x)=f(x)-x$, on a $g(a)\ge0$ et $g(b)\le0$, et le théorème des valeurs intermédiaires donne l'existence d'un $c$ tel que $g(c)=0$, donc $f(c)=c$. A est vraie.

**Étape 2 — Éliminer B et C.** 
- B est fausse : $f(x)=x+1$ est continue sur $[0\,;\,1]$, mais l'équation $f(x)=x$ équivaut à $1=0$, impossible. Il n'y a aucun point fixe.
- C est fausse : l'unicité n'est pas garantie par le seul théorème d'existence. La fonction identité $f(x)=x$ sur $[0\,;\,1]$ est continue et envoie $[0\,;\,1]$ dans lui-même, mais tous les réels de $[0\,;\,1]$ sont des points fixes.

**Étape 3 — Vérifier D.** 
Par définition, $c$ est un point fixe de $f$ si et seulement si $f(c)=c$, ce qui équivaut à $f(c)-c=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, alors $f$ admet au moins un point fixe dans $[a\,;\,b]$. » et la proposition D : « Un point fixe de $f$ est une solution de l'équation $f(x)-x=0$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un réel $x$ de $]-1\,;\,+\infty[$ est point fixe de $f$ si et seulement si :
$$\frac{x+2}{x+1}=x.$$
Le dénominateur $x+1$ ne s'annule pas sur l'intervalle d'étude, donc la multiplication par $x+1$ est licite.

**Étape 2 — Résoudre.** 
$$x+2=x(x+1)=x^2+x \iff x^2=2 \iff x=\sqrt{2} \text{ ou } x=-\sqrt{2}.$$
Or $-\sqrt{2}<-1$, donc $-\sqrt{2}\notin]-1\,;\,+\infty[$. Seul $\sqrt{2}$ appartient à l'intervalle de définition.

**Étape 3 — Vérifier et conclure.** 
Plus directement, $\sqrt{2}>1>-1$. En multipliant numérateur et dénominateur par $\sqrt{2}-1$ :
$$f(\sqrt{2})=\frac{\sqrt{2}+2}{\sqrt{2}+1}=\frac{(\sqrt{2}+2)(\sqrt{2}-1)}{(\sqrt{2}+1)(\sqrt{2}-1)}=\frac{2-\sqrt{2}+2\sqrt{2}-2}{2-1}=\sqrt{2}.$$
Donc $\sqrt{2}$ est l'unique point fixe de $f$ sur $]-1\,;\,+\infty[$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{2}$ ».`,
    r`**Étape 1 — Écrire l'équation.** 
Un point fixe $x$ de $f_m(x)=x^2-m$ vérifie $x^2-m=x$, soit :
$$x^2-x-m=0.$$
Il s'agit d'une équation du second degré d'inconnue $x$, de discriminant :
$$\Delta=(-1)^2-4\times1\times(-m)=1+4m.$$

**Étape 2 — Discuter le nombre de solutions réelles.** 
- Si $1+4m>0$, c'est-à-dire $m>-\dfrac14$, l'équation admet deux solutions réelles distinctes.
- Si $1+4m=0$, c'est-à-dire $m=-\dfrac14$, l'équation admet une solution double.
- Si $1+4m<0$, l'équation n'admet aucune solution réelle.

**Étape 3 — Conclure et vérifier.** 
L'unique valeur de $m$ donnant exactement un point fixe réel est donc $m=-\dfrac14=-0{,}25$. Pour cette valeur, l'équation est $x^2-x+\dfrac14=\left(x-\dfrac12\right)^2=0$, d'où l'unique point fixe $x=\dfrac12$ ; on vérifie que $f_{-1/4}\left(\frac12\right)=\frac14+\frac14=\frac12$.

> **Conclusion.** La valeur demandée est $m=\boxed{-0.25}$.`,
    r`**Étape 1 — Calculer les premiers termes.** 
On a $u_0=\dfrac34$ et $u_{n+1}=u_n^2$. Donc :
$$u_1=\left(\frac34\right)^2=\frac{9}{16}, \qquad u_2=\left(\frac{9}{16}\right)^2=\frac{81}{256}.$$
Tous ces termes restent dans $]0\,;\,1[$.

**Étape 2 — Trouver une expression explicite.** 
Par récurrence, $u_n=\left(\dfrac34\right)^{2^n}$ : pour $n=0$, on retrouve $\frac34$, et élever au carré remplace l'exposant $2^n$ par $2^{n+1}$. Comme $0<\dfrac34<1$ et que $2^n\to+\infty$, la suite géométrique de raison $\frac34$ élevée à des exposants tendant vers $+\infty$ tend vers $0$.

**Étape 3 — Justifier la convergence par un autre argument.** 
La suite est décroissante : si $0\le u_n\le\frac34$, alors $u_{n+1}=u_n^2\le\frac34u_n\le u_n$. Elle est minorée par $0$, donc converge vers un réel $L\in[0\,;\,\frac34]$. Par continuité de $x\mapsto x^2$, on a $L=L^2$, donc $L=0$ ou $L=1$ ; comme $L\le\frac34$, nécessairement $L=0$. Ceci correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Écrire l'équation des points fixes.** 
Un réel $x\in[1\,;\,2]$ est point fixe de $f(x)=\dfrac{x^2+2}{3}$ si et seulement si :
$$\frac{x^2+2}{3}=x.$$

**Étape 2 — Résoudre.** 
En multipliant par $3$, puis en ramenant tout dans le membre de gauche :
$$x^2+2=3x \iff x^2-3x+2=0.$$
On factorise : $x^2-3x+2=(x-1)(x-2)$. Les solutions sont donc $x=1$ et $x=2$.

**Étape 3 — Vérifier et compter.** 
Les deux solutions appartiennent à $[1\,;\,2]$. On vérifie : $f(1)=\dfrac{1+2}{3}=1$ et $f(2)=\dfrac{4+2}{3}=2$. La fonction $f$ possède donc exactement deux points fixes sur $[1\,;\,2]$, à savoir $1$ et $2$.

> **Conclusion.** La fonction $f$ possède deux points fixes sur $[1\,;\,2]$.`,
    r`**Étape 1 — Écrire l'équation vérifiée par $c$.** 
Comme $c$ est un point fixe de $f(x)=x^2-5x+7$, on a :
$$c^2-5c+7=c.$$

**Étape 2 — Faire apparaître $(c-3)^2$.** 
En retranchant $c$ des deux membres :
$$c^2-6c+7=0.$$
Or $(c-3)^2=c^2-6c+9$. On peut donc écrire :
$$c^2-6c+7=(c-3)^2-2=0,$$
d'où :
$$(c-3)^2=2.$$

**Étape 3 — Vérifier la cohérence avec l'intervalle.** 
L'équation $(c-3)^2=2$ donne $c=3\pm\sqrt{2}$. Comme $1<\sqrt{2}<2$, on a $1<3-\sqrt{2}<2$ et $4<3+\sqrt{2}<5$. Le seul point fixe dans $[0\,;\,2]$ est donc $c=3-\sqrt{2}$, et pour ce réel on a bien $(c-3)^2=(-\sqrt{2})^2=2$.

> **Conclusion.** On a $(c-3)^2=\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation des points fixes.** 
Un réel $x$ est point fixe de $f(x)=x^3-3x+3$ si et seulement si :
$$x^3-3x+3=x \iff x^3-4x+3=0.$$

**Étape 2 — Factoriser par une racine évidente.** 
On teste $x=1$ : $1^3-4\times1+3=0$. Le polynôme $x^3-4x+3$ se factorise donc par $(x-1)$ :
$$x^3-4x+3=(x-1)(x^2+x-3).$$
On vérifie le développement : $(x-1)(x^2+x-3)=x^3+x^2-3x-x^2-x+3=x^3-4x+3$.

**Étape 3 — Compter les solutions réelles.** 
Le facteur $x^2+x-3$ a pour discriminant $\Delta=1^2-4\times1\times(-3)=13>0$ : il admet deux racines réelles distinctes, $\dfrac{-1-\sqrt{13}}{2}$ et $\dfrac{-1+\sqrt{13}}{2}$. Aucune n'est égale à $1$, car $1^2+1-3=-1\neq0$. L'équation admet donc trois solutions réelles distinctes : la fonction possède exactement $3$ points fixes, soit la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Déterminer les points fixes éventuels.** 
Un point fixe $x\in[1\,;\,2]$ de $f(x)=\dfrac{x^2+2}{3}$ vérifie $\dfrac{x^2+2}{3}=x$, soit $x^2-3x+2=0$, dont les solutions sont $x=1$ et $x=2$. Les seuls points fixes possibles de $f$ sur $[1\,;\,2]$ sont donc $1$ et $2$.

**Étape 2 — Montrer que la suite est bien définie, décroissante et minorée.** 
Pour $x\in[1\,;\,2]$, on a $1\le x^2\le4$, donc $3\le x^2+2\le6$, d'où $1\le f(x)\le2$. Ainsi $u_n\in[1\,;\,2]$ pour tout $n$. De plus :
$$f(x)-x=\frac{x^2+2-3x}{3}=\frac{(x-1)(x-2)}{3}\le0 \quad\text{pour } x\in[1\,;\,2].$$
Donc $u_{n+1}=f(u_n)\le u_n$ : la suite $(u_n)$ est décroissante et minorée par $1$. Elle converge vers un réel $L\in[1\,;\,2]$.

**Étape 3 — Identifier la limite.** 
Comme $f$ est continue sur $[1\,;\,2]$, la relation $u_{n+1}=f(u_n)$ passe à la limite : $L=f(L)$. Donc $L\in\{1,2\}$. Or la suite est décroissante et $u_0=\dfrac32$, donc pour tout $n$, $u_n\le\dfrac32$ ; par passage à la limite, $L\le\dfrac32$, ce qui exclut $L=2$. Ainsi $L=1$.

> **Conclusion.** La limite de la suite $(u_n)$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
La fonction $f(x)=1-x$ est affine, donc continue, et pour $x\in[0\,;\,1]$, $1-x\in[0\,;\,1]$ : on a bien $f([0\,;\,1])\subset[0\,;\,1]$. Avec $u_0=0$, on obtient $u_1=1$, $u_2=0$, $u_3=1$, etc. La suite est périodique de période $2$ et ne converge pas. A est vraie.

**Étape 2 — Vérifier B.** 
Supposons que $u_n\to L$ et que $f$ soit continue en $L$. Comme $u_{n+1}=f(u_n)$, en passant à la limite dans cette égalité, le membre de gauche tend vers $L$ et le membre de droite vers $f(L)$ par continuité. On obtient $L=f(L)$ : la limite est un point fixe. B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
- C : pour $f(x)=x^2$, on a $f([0\,;\,1])\subset[0\,;\,1]$, et la suite vérifie $u_n=\left(\frac12\right)^{2^n}$. Comme $0<\frac12<1$ et $2^n\to+\infty$, on a $u_n\to0$. C est vraie.
- D : le contre-exemple $f(x)=1-x$ de l'étape 1, avec $u_0=0$, donne une suite qui ne converge pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=1-x$ vérifie $f([0\,;\,1])\subset[0\,;\,1]$, mais la suite définie par $u_0=0$ et $u_{n+1}=1-u_n$ ne converge pas. », la proposition B : « Si $f$ est continue sur $[a\,;\,b]$, $f([a\,;\,b])\subset[a\,;\,b]$, et si la suite $u_{n+1}=f(u_n)$ converge, alors sa limite est un point fixe de $f$. » et la proposition C : « La fonction $f(x)=x^2$ vérifie $f([0\,;\,1])\subset[0\,;\,1]$, et la suite $u_{n+1}=u_n^2$ partant de $u_0=\frac12$ converge vers $0$. ».`,
    r`**Étape 1 — Écrire l'équation des points fixes.** 
Un point fixe de $f_m(x)=x^3-3x+m$ vérifie :
$$x^3-3x+m=x \iff x^3-4x+m=0.$$
Posons $\varphi_m(x)=x^3-4x+m$. Cette fonction est dérivable sur $\mathbb{R}$ et $\varphi_m'(x)=3x^2-4$, qui s'annule en $x=-\dfrac{2}{\sqrt3}$ et $x=\dfrac{2}{\sqrt3}$.

**Étape 2 — Étudier les variations et les extremums.** 
Le signe de $\varphi_m'$ donne : $\varphi_m$ croît sur $]-\infty\,;\,-2/\sqrt3]$, décroît sur $[-2/\sqrt3\,;\,2/\sqrt3]$, puis croît sur $[2/\sqrt3\,;\,+\infty[$. Le maximum local est :
$$\varphi_m\left(-\frac{2}{\sqrt3}\right)=-\frac{8}{3\sqrt3}+\frac{8}{\sqrt3}+m=m+\frac{16}{3\sqrt3},$$
et le minimum local est :
$$\varphi_m\left(\frac{2}{\sqrt3}\right)=\frac{8}{3\sqrt3}-\frac{8}{\sqrt3}+m=m-\frac{16}{3\sqrt3}.$$

**Étape 3 — Conditionner le nombre de racines.** 
L'équation $\varphi_m(x)=0$ admet trois solutions réelles distinctes si et seulement si le maximum local est strictement positif et le minimum local strictement négatif :
$$m-\frac{16}{3\sqrt3}<0<m+\frac{16}{3\sqrt3} \iff \lvert m\rvert<\frac{16}{3\sqrt3}.$$
Or $\dfrac{16}{3\sqrt3}\approx3{,}079$. Les entiers $m$ compris entre $-10$ et $10$ vérifiant cette condition sont $-3,-2,-1,0,1,2,3$, soit $7$ valeurs.

> **Conclusion.** Il y a $\boxed{7}$ entiers $m$ convenables.`,
    r`**Étape 1 — Vérifier A et C.** 
- A : l'équation $x^2+1=x$ équivaut à $x^2-x+1=0$, de discriminant $1-4=-3<0$. Elle n'a aucune solution réelle : $f$ n'admet aucun point fixe réel. A est vraie.
- C : $2x+1=x$ équivaut à $x=-1$. La fonction $f(x)=2x+1$ admet donc l'unique point fixe $-1$. C est vraie.

**Étape 2 — Éliminer B.** 
L'équation $x^3=x$ se factorise en $x(x-1)(x+1)=0$, donc ses solutions sont $-1$, $0$ et $1$. La fonction $f(x)=x^3$ admet trois points fixes réels, et non un seul. B est fausse.

**Étape 3 — Éliminer D.** 
La continuité sur $\mathbb{R}$ ne suffit pas à garantir un point fixe. Par exemple, la fonction $f(x)=e^x$ est continue sur $\mathbb{R}$, mais l'équation $e^x=x$ n'a aucune solution réelle : pour $x\le0$, $e^x>0\ge x$ ; pour $x>0$, on sait que $e^x>x$. Donc $f$ n'admet aucun point fixe. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=x^2+1$ n'admet aucun point fixe réel. » et la proposition C : « La fonction $f(x)=2x+1$ admet un unique point fixe réel. ».`,
  ],
  "tle-continuite-p10-s15": [
    r`**Étape 1 — Utiliser l'hypothèse d'invariance.** 
La fonction $f$ est à valeurs dans $[a\,;\,b]$ : pour tout $x\in[a\,;\,b]$, on a $a\le f(x)\le b$. En particulier :
$$f(a)\in[a\,;\,b] \implies f(a)\ge a, \qquad f(b)\in[a\,;\,b] \implies f(b)\le b.$$

**Étape 2 — En déduire le signe de $g$ aux bornes.** 
Comme $g(x)=f(x)-x$, on obtient :
$$g(a)=f(a)-a\ge0, \qquad g(b)=f(b)-b\le0.$$

**Étape 3 — Éliminer les autres propositions.** 
Les signes ne sont pas nécessairement inversés (B est fausse), rien n'impose qu'ils soient strictement positifs (C est fausse), et $g$ ne s'annule pas forcément aux bornes : par exemple $f(x)=\dfrac{a+b}{2}$ est constante dans $[a\,;\,b]$ et $g(a)>0$, $g(b)<0$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $g(a)\ge0$ et $g(b)\le0$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un point fixe $x$ de $f(x)=\dfrac{x}{3}+1$ vérifie :
$$\frac{x}{3}+1=x.$$

**Étape 2 — Résoudre.** 
En retranchant $\dfrac{x}{3}$ des deux membres :
$$1=x-\frac{x}{3}=\frac{2x}{3}.$$
En multipliant par $3$ puis en divisant par $2$, on obtient :
$$x=\frac{3}{2}=1{,}5.$$

**Étape 3 — Vérifier.** 
Le réel $1{,}5$ appartient bien à $[0\,;\,2]$, et $f(1{,}5)=\dfrac{1{,}5}{3}+1=0{,}5+1=1{,}5$. C'est donc l'unique point fixe de $f$ sur $[0\,;\,2]$, et l'équation étant affine, il n'y en a pas d'autre.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1.5}$.`,
    r`**Étape 1 — Tester la proposition A.** 
Pour $f(x)=x+1$, on a $f(0)=1$ et $f(1)=2$. Comme $f(1)=2>1$, l'image de $[0\,;\,1]$ n'est pas contenue dans $[0\,;\,1]$. A est exclue.

**Étape 2 — Tester B et D.** 
- Pour $f(x)=2x$, on a $f(0)=0$ mais $f(1)=2>1$ : la fonction n'envoie pas $[0\,;\,1]$ dans lui-même. B est exclue.
- Pour $f(x)=x^2+1$, on a $f(0)=1$ et $f(1)=2>1$ : même problème. D est exclue.

**Étape 3 — Vérifier C.** 
La fonction $f(x)=1-x$ est affine, donc continue sur $[0\,;\,1]$. Pour $x\in[0\,;\,1]$, on a $0\le1-x\le1$, donc $f([0\,;\,1])=[0\,;\,1]\subset[0\,;\,1]$. Toutes les hypothèses du théorème de Brouwer sont réunies, et la proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=1-x$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un point fixe $x$ de $f(x)=\dfrac{2x+1}{3}$ vérifie :
$$\frac{2x+1}{3}=x.$$

**Étape 2 — Résoudre.** 
En multipliant par $3$ :
$$2x+1=3x,$$
puis en retranchant $2x$ :
$$x=1.$$

**Étape 3 — Vérifier.** 
Le réel $1$ appartient à $[0\,;\,1]$ et $f(1)=\dfrac{2\times1+1}{3}=\dfrac33=1$. La fonction $f$ est affine et son équation $f(x)-x=0$ s'écrit $\dfrac{1-x}{3}=0$, dont l'unique solution est $1$. Le théorème du point fixe s'applique bien puisque $f([0\,;\,1])=[\frac13\,;\,1]\subset[0\,;\,1]$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.** 
L'existence d'un point fixe ne dit rien sur l'image globale de l'intervalle. Considérons :
$$f(x)=2x \quad\text{pour } x\in[0\,;\,1].$$
Cette fonction est continue sur $[0\,;\,1]$.

**Étape 2 — Vérifier qu'elle a un point fixe.** 
L'équation $f(x)=x$ devient $2x=x$, donc $x=0$. Le réel $0$ appartient à $[0\,;\,1]$ et $f(0)=0$ : $f$ possède bien un point fixe dans $[0\,;\,1]$.

**Étape 3 — Montrer que l'image n'est pas incluse.** 
On a $f(1)=2$, donc $f([0\,;\,1])=[0\,;\,2]$, qui n'est pas contenu dans $[0\,;\,1]$ puisque $2>1$. L'affirmation est donc fausse : c'est l'hypothèse $f([a\,;\,b])\subset[a\,;\,b]$ du théorème de Brouwer qui est manquante ici.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Énoncer le théorème.** 
Le théorème du point fixe de Brouwer en dimension 1 affirme que si $f$ est continue sur $[a\,;\,b]$ et vérifie $f([a\,;\,b])\subset[a\,;\,b]$, alors il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=c$.

**Étape 2 — Préciser ce que le théorème ne dit pas.** 
Le théorème est un théorème d'existence : il ne garantit pas l'unicité. Par exemple, $f(x)=x$ sur $[0\,;\,1]$ est continue et envoie $[0\,;\,1]$ dans lui-même, mais tous les réels de $[0\,;\,1]$ sont des points fixes : il y en a une infinité. À l'inverse, $f(x)=1-x$ sur $[0\,;\,1]$ n'a qu'un seul point fixe, $\frac12$. Le nombre de points fixes n'est donc pas fixé par les seules hypothèses du théorème.

**Étape 3 — Conclure.** 
Les propositions A, C et D sont trop fortes ou fausses : le théorème garantit seulement l'existence d'au moins un point fixe. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « au moins un ».`,
    r`**Étape 1 — Vérifier les hypothèses.** 
La fonction $f(x)=\dfrac{x^2}{2}+\dfrac12$ est continue sur $[0\,;\,1]$. Pour $x\in[0\,;\,1]$, on a $0\le x^2\le1$, donc $\dfrac12\le f(x)\le1$ : ainsi $f([0\,;\,1])\subset[0\,;\,1]$ et le théorème du point fixe s'applique.

**Étape 2 — Résoudre l'équation du point fixe.** 
Un point fixe vérifie :
$$\frac{x^2}{2}+\frac12=x.$$
En multipliant par $2$ puis en ramenant tout dans le membre de gauche :
$$x^2+1=2x \iff x^2-2x+1=0 \iff (x-1)^2=0.$$
L'équation admet donc l'unique solution $x=1$.

**Étape 3 — Vérifier.** 
On a bien $f(1)=\dfrac{1}{2}+\dfrac12=1$, et $1\in[0\,;\,1]$. Le point fixe de $f$ sur $[0\,;\,1]$ est donc $1$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire l'équation.** 
Un point fixe $x$ de $f(x)=1-x$ sur $[0\,;\,1]$ vérifie :
$$1-x=x.$$

**Étape 2 — Résoudre.** 
En ajoutant $x$ aux deux membres :
$$1=2x \iff x=\frac12.$$
Le réel $\frac12$ appartient bien à $[0\,;\,1]$.

**Étape 3 — Vérifier et conclure.** 
$f\left(\frac12\right)=1-\frac12=\frac12$. La fonction $f(x)=1-x$ est continue et $f([0\,;\,1])=[0\,;\,1]$, donc le théorème de Brouwer s'applique et garantit au moins un point fixe ; l'équation affine ci-dessus en donne l'unique solution. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Écrire l'équation des points fixes.** 
Un réel $x\in[0\,;\,1]$ est point fixe de $f(x)=x^3+1$ si et seulement si :
$$x^3+1=x \iff x^3-x+1=0.$$

**Étape 2 — Montrer qu'il n'y a pas de solution dans $[0\,;\,1]$.** 
Pour $x\in[0\,;\,1]$, on a $x^3\ge0$ et $1-x\ge0$, avec ces deux quantités jamais nulles simultanément (l'une vaut $0$ en $x=0$, l'autre en $x=1$). Ainsi :
$$x^3-x+1=x^3+(1-x)>0.$$
L'équation $f(x)=x$ n'admet donc aucune solution dans $[0\,;\,1]$.

**Étape 3 — Interpréter.** 
Ce n'est pas contradictoire avec le théorème de Brouwer : la fonction $f$ n'est pas à valeurs dans $[0\,;\,1]$, puisque $f([0\,;\,1])=[1\,;\,2]$. L'hypothèse d'invariance de l'intervalle est indispensable. La fonction ne possède aucun point fixe dans $[0\,;\,1]$.

> **Conclusion.** La fonction possède $\boxed{0}$ point fixe dans $[0\,;\,1]$.`,
    r`**Étape 1 — Vérifier A.** 
C'est l'énoncé du théorème du point fixe : on applique le théorème des valeurs intermédiaires à $g(x)=f(x)-x$, continue sur $[a\,;\,b]$, qui vérifie $g(a)\ge0$ et $g(b)\le0$. A est vraie.

**Étape 2 — Vérifier B et D.** 
- B : si $f([a\,;\,b])$ n'est pas contenu dans $[a\,;\,b]$, le théorème ne s'applique plus. La fonction $f(x)=x+1$ est continue sur $[0\,;\,1]$ et $f(x)=x$ donnerait $1=0$, impossible : elle n'a aucun point fixe. B est vraie.
- D : $g(a)=f(a)-a>0$ et $g(b)=f(b)-b<0$. La fonction $g$ est continue et change strictement de signe, donc le TVI fournit $c\in]a\,;\,b[$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$. D est vraie.

**Étape 3 — Éliminer C.** 
Le point fixe peut être une borne de l'intervalle. Par exemple, $f(x)=x$ sur $[a\,;\,b]$ vérifie toutes les hypothèses, et $a$ comme $b$ sont des points fixes. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$ et $f([a\,;\,b])\subset[a\,;\,b]$, alors l'équation $f(x)=x$ admet au moins une solution dans $[a\,;\,b]$. », la proposition B : « L'hypothèse $f([a\,;\,b])\subset[a\,;\,b]$ est indispensable : $f(x)=x+1$ est continue sur $[0\,;\,1]$ et n'a aucun point fixe. » et la proposition D : « Si $f$ est continue sur $[a\,;\,b]$ avec $f(a)>a$ et $f(b)<b$, alors il existe $c\in]a\,;\,b[$ tel que $f(c)=c$. ».`,
    r`**Étape 1 — Écrire l'équation des points fixes.** 
Un réel $x$ est point fixe de $f(x)=x^3-x+1$ si et seulement si :
$$x^3-x+1=x \iff x^3-2x+1=0.$$

**Étape 2 — Factoriser.** 
On remarque que $1$ est racine : $1^3-2\times1+1=0$. On factorise donc par $(x-1)$ :
$$x^3-2x+1=(x-1)(x^2+x-1).$$
On vérifie : $(x-1)(x^2+x-1)=x^3+x^2-x-x^2-x+1=x^3-2x+1$.

**Étape 3 — Résoudre et compter dans $[0\,;\,1]$.** 
Le facteur $x^2+x-1$ a pour discriminant $\Delta=1+4=5$, d'où les racines :
$$x_1=\frac{-1-\sqrt5}{2}\approx-1{,}618, \qquad x_2=\frac{-1+\sqrt5}{2}\approx0{,}618.$$
La racine $x_1$ est négative, donc hors de $[0\,;\,1]$ ; $x_2$ et $1$ appartiennent à $[0\,;\,1]$. La fonction $f$ admet donc exactement $2$ points fixes dans $[0\,;\,1]$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.** 
La fonction $f(x)=\dfrac{x^3+2}{3}$ est continue sur $[0\,;\,1]$. Pour $x\in[0\,;\,1]$, on a $0\le x^3\le1$, donc $2\le x^3+2\le3$, d'où $\dfrac23\le f(x)\le1$. Ainsi $f([0\,;\,1])\subset[0\,;\,1]$ et le théorème du point fixe assure l'existence d'au moins un point fixe.

**Étape 2 — Écrire et factoriser l'équation.** 
Un point fixe vérifie :
$$\frac{x^3+2}{3}=x \iff x^3+2=3x \iff x^3-3x+2=0.$$
On remarque que $1$ est racine : $1-3+2=0$. En factorisant par $(x-1)$ :
$$x^3-3x+2=(x-1)(x^2+x-2)=(x-1)(x-1)(x+2)=(x-1)^2(x+2).$$

**Étape 3 — Conclure.** 
L'équation $(x-1)^2(x+2)=0$ admet pour solutions $x=1$ et $x=-2$. Seul $1$ appartient à $[0\,;\,1]$. On vérifie que $f(1)=\dfrac{1+2}{3}=1$ : l'unique point fixe de $f$ sur $[0\,;\,1]$ est donc $1$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Introduire la fonction auxiliaire.** 
Posons $g(x)=f(x)-x$, continue sur $[0\,;\,1]$ comme différence de fonctions continues. D'après les données :
$$g(0)=f(0)-0=1>0, \qquad g(1)=f(1)-1=-1<0.$$

**Étape 2 — Appliquer le théorème des valeurs intermédiaires.** 
La fonction $g$ est continue sur $[0\,;\,1]$ et change strictement de signe entre $0$ et $1$. Le théorème des valeurs intermédiaires affirme qu'il existe au moins un réel $c\in]0\,;\,1[$ tel que $g(c)=0$. Alors $f(c)-c=0$, donc $f(c)=c$ : $c$ est un point fixe de $f$, situé strictement à l'intérieur de l'intervalle.

**Étape 3 — Éliminer les autres propositions.** 
- B est exclue par l'existence de $c$.
- C est trop forte : le théorème ne donne pas l'unicité. Par exemple, la fonction affine par morceaux passant par les points $(0\,;\,1)$, $(\frac14\,;\,\frac14)$, $(\frac38\,;\,\frac18)$, $(\frac12\,;\,\frac12)$, $(\frac58\,;\,\frac78)$, $(\frac34\,;\,\frac34)$, $(1\,;\,0)$ est continue et à valeurs dans $[0\,;\,1]$ ; elle vérifie $f(0)=1$ et $f(1)=0$, et elle possède exactement trois points fixes, en $\frac14$, $\frac12$ et $\frac34$.
- D est exclue puisque $f(0)=1\neq0$ et $f(1)=0\neq1$ : ni $0$ ni $1$ n'est point fixe.

Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Il en existe au moins un dans $]0\,;\,1[$. ».`,
    r`**Étape 1 — Montrer que la suite est bien définie et croissante.** 
La fonction $f(x)=2x-x^2$ est continue sur $[0\,;\,1]$. Pour $x\in[0\,;\,1]$, on a $f(x)=1-(1-x)^2$, donc $0\le f(x)\le1$ ; ainsi $u_n\in[0\,;\,1]$ pour tout $n$. De plus :
$$f(x)-x=2x-x^2-x=x-x^2=x(1-x)\ge0 \quad\text{pour } x\in[0\,;\,1].$$
Ainsi $u_{n+1}=f(u_n)\ge u_n$ : la suite $(u_n)$ est croissante.

**Étape 2 — Montrer la convergence.** 
La suite $(u_n)$ est croissante et majorée par $1$, donc elle converge vers un réel $L\in[0\,;\,1]$. De plus, $u_1=f\left(\frac14\right)=\frac12-\frac1{16}=\frac7{16}>\frac14$, donc la suite est strictement croissante à partir de $u_0$, et en particulier $L\ge u_1>0$.

**Étape 3 — Identifier la limite.** 
La fonction $f$ étant continue sur $[0\,;\,1]$, la relation $u_{n+1}=f(u_n)$ passe à la limite :
$$L=f(L)=2L-L^2.$$
Donc $L^2-L=0$, soit $L=0$ ou $L=1$. Comme $L>0$, on a nécessairement $L=1$.

> **Conclusion.** La limite de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et C.** 
- A : si $f(a)=a$, alors $a$ vérifie directement $f(a)=a$ et $a\in[a\,;\,b]$ : c'est un point fixe. A est vraie.
- C : posons $g(x)=f(x)-x$, continue. Les hypothèses donnent $g(a)=f(a)-a\ge0$ et $g(b)=f(b)-b\le0$. Si l'une des valeurs est nulle, on a un point fixe en $a$ ou $b$ ; sinon $g(a)>0>g(b)$ et le TVI fournit $c\in]a\,;\,b[$ tel que $g(c)=0$. C est vraie.

**Étape 2 — Éliminer B.** 
L'hypothèse $f(a)>a$ n'oblige pas $f(b)$ à être inférieur à $b$. Par exemple, sur $[0\,;\,1]$, la fonction $f(x)=\dfrac{x}{2}+\dfrac12$ est continue, vérifie $f(0)=\frac12>0$, et pourtant $f(1)=1$, donc $f(b)=b$ et non $f(b)<b$. B est fausse.

**Étape 3 — Éliminer D.** 
L'invariance n'implique pas la surjectivité. La fonction constante $f(x)=\dfrac12$ sur $[0\,;\,1]$ est continue, vérifie $f([0\,;\,1])=\{\frac12\}\subset[0\,;\,1]$, mais son image est réduite à un point et n'est pas $[0\,;\,1]$ : elle n'est pas surjective. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$ et $f(a)=a$, alors $a$ est un point fixe de $f$. » et la proposition C : « Si $f$ est continue sur $[a\,;\,b]$, $f(a)\ge a$ et $f(b)\le b$, alors $f$ admet un point fixe dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Étudier les signes aux bornes.** 
Posons $g(x)=f(x)-x$. La fonction $g$ est continue sur $[0\,;\,1]$. D'après les hypothèses :
$$g(0)=f(0)-0=1>0, \qquad g(1)=f(1)-1=0-1=-1<0.$$

**Étape 2 — Existence et unicité.** 
Le théorème des valeurs intermédiaires appliqué à $g$ sur $[0\,;\,1]$ garantit l'existence d'au moins un réel $c\in]0\,;\,1[$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$. Par ailleurs, $g$ est strictement décroissante sur $[0\,;\,1]$ par hypothèse : elle est donc injective, et l'équation $g(x)=0$ admet au plus une solution.

**Étape 3 — Conclure.** 
Il existe donc un et un seul point fixe de $f$ dans $[0\,;\,1]$. La stricte décroissance de $g$ est cruciale : sans elle, le théorème ne donnerait que l'existence, pas l'unicité. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Se ramener à une fonction sur un intervalle stable.** 
Posons $f(x)=\sqrt{2+x}$ pour $x\in[0\,;\,2]$. La fonction $f$ est continue et strictement croissante sur $[0\,;\,2]$. De plus, $f(0)=\sqrt2$ et $f(2)=2$, donc :
$$f([0\,;\,2])=[\sqrt2\,;\,2]\subset[0\,;\,2].$$
Ainsi, partant de $u_0=0\in[0\,;\,2]$, la suite est bien définie et tous ses termes appartiennent à $[0\,;\,2]$.

**Étape 2 — Montrer que la suite est croissante et majorée.** 
On a $u_0=0$ et $u_1=\sqrt2$, donc $u_0\le u_1$. Si $u_n\le u_{n+1}$, alors, comme $f$ est croissante, $u_{n+1}=f(u_n)\le f(u_{n+1})=u_{n+2}$. Par récurrence, la suite $(u_n)$ est croissante. Elle est majorée par $2$ : en effet $u_0\le2$, et si $u_n\le2$, alors $u_{n+1}=\sqrt{2+u_n}\le\sqrt4=2$.

**Étape 3 — Déterminer la limite.** 
Croissante et majorée, la suite $(u_n)$ converge vers un réel $L\in[0\,;\,2]$. La fonction $f$ étant continue, la relation $u_{n+1}=f(u_n)$ donne à la limite :
$$L=\sqrt{2+L}.$$
Comme $L\ge0$, on peut élever au carré :
$$L^2=2+L \iff L^2-L-2=0 \iff (L-2)(L+1)=0.$$
Ainsi $L=2$ ou $L=-1$ ; comme $L\ge0$, on obtient $L=2$.

> **Conclusion.** La limite de la suite est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
On a $g(0)=f(0)-0=1>0$ et $g(1)=f(1)-1=-1<0$ pour $g=f-\mathrm{id}$, continue sur $[0\,;\,1]$. Le théorème des valeurs intermédiaires donne $c\in]0\,;\,1[$ tel que $g(c)=0$, donc $f(c)=c$. A est vraie.

**Étape 2 — Vérifier B.** 
Si $f$ est continue et strictement décroissante sur $[0\,;\,1]$, à valeurs dans $[0\,;\,1]$, alors $g(x)=f(x)-x$ est continue et strictement décroissante sur $[0\,;\,1]$ (somme de $f$ strictement décroissante et de $x\mapsto -x$ strictement décroissante). De plus $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$. Le TVI donne l'existence d'un zéro, et la stricte décroissance de $g$ en donne l'unicité. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : $f(x)=x$ sur $[0\,;\,1]$ est continue et admet une infinité de points fixes.
- D : supposons $f(f(c))=c$ et posons $d=f(c)$. Si $d=c$, $c$ est point fixe. Si $d>c$, alors $g(c)=d-c>0$ et $g(d)=f(d)-d=f(f(c))-f(c)=c-d<0$ ; le TVI sur $[c\,;\,d]$ donne un point fixe de $f$. Si $d<c$, les signes sont inversés et le même argument sur $[d\,;\,c]$ donne encore un point fixe. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et vérifie $f(0)=1$ et $f(1)=0$, alors $f$ admet au moins un point fixe dans $]0\,;\,1[$. », la proposition B : « Si $f$ est continue et strictement décroissante de $[0\,;\,1]$ dans $[0\,;\,1]$, alors $f$ admet un unique point fixe dans $[0\,;\,1]$. » et la proposition D : « Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et si $f\circ f$ admet un point fixe dans $[0\,;\,1]$, alors $f$ admet un point fixe dans $[0\,;\,1]$. ».`,
    r`**Étape 1 — Se ramener à une équation paramétrique.** 
Un point fixe $x$ de $f_m(x)=x^3-3x+m$ vérifie :
$$x^3-3x+m=x \iff x^3-4x+m=0 \iff m=4x-x^3.$$
Posons $p(x)=4x-x^3$ sur $[0\,;\,2]$. Le nombre de points fixes de $f_m$ dans $[0\,;\,2]$ est le nombre d'antécédents de $m$ par $p$ sur cet intervalle.

**Étape 2 — Étudier $p$ sur $[0\,;\,2]$.** 
$p$ est dérivable et $p'(x)=4-3x^2$. Sur $[0\,;\,2]$, $p'(x)=0$ pour $x=\dfrac{2}{\sqrt3}\approx1{,}155$. On a $p'(x)>0$ sur $[0\,;\frac{2}{\sqrt3}[$ et $p'(x)<0$ sur $]\frac{2}{\sqrt3}\,;\,2]$. Donc $p$ croît de $p(0)=0$ jusqu'à :
$$p\left(\frac{2}{\sqrt3}\right)=4\cdot\frac{2}{\sqrt3}-\frac{8}{3\sqrt3}=\frac{16}{3\sqrt3}\approx3{,}079,$$
puis décroît jusqu'à $p(2)=8-8=0$.

**Étape 3 — Compter les entiers $m$ convenables.** 
- Si $m<0$ ou $m>\dfrac{16}{3\sqrt3}$, aucun antécédent.
- Si $m=\dfrac{16}{3\sqrt3}$ (non entier) ou $m=0$ : pour $m=0$, $p(x)=x(2-x)(2+x)=0$ donne $x=0$ et $x=2$ dans $[0\,;\,2]$, soit exactement deux solutions distinctes.
- Si $0<m<\dfrac{16}{3\sqrt3}$, la stricte monotonie sur chacun des deux intervalles donne exactement deux antécédents distincts.

Les entiers $m$ tels que $0\le m<\dfrac{16}{3\sqrt3}\approx3{,}079$ sont $m=0,1,2,3$, soit $4$ entiers.

> **Conclusion.** Il y a $\boxed{4}$ entiers $m$ convenables.`,
    r`**Étape 1 — Vérifier A.** 
Définissons $f$ sur $[0\,;\,1]$ par $f(x)=1$ si $x<\frac12$ et $f(x)=0$ si $x\ge\frac12$. Alors $f([0\,;\,1])=\{0,1\}\subset[0\,;\,1]$. Si $x<\frac12$, alors $f(x)=1\neq x$ ; si $x\ge\frac12$, alors $f(x)=0\neq x$. La fonction $f$ n'a donc aucun point fixe, ce qui montre que la continuité est indispensable. A est vraie.

**Étape 2 — Éliminer B.** 
Sur $]0\,;\,1[$, la fonction $f(x)=\dfrac{x}{2}$ est continue et vérifie $0<f(x)<\frac12<1$, donc $f(]0\,;\,1[)\subset]0\,;\,1[$. Pourtant $f(x)=x$ équivaut à $x=0$, qui n'appartient pas à $]0\,;\,1[$. Il n'y a aucun point fixe : l'intervalle ouvert n'est pas compact, et le théorème de Brouwer ne s'y applique pas. B est fausse.

**Étape 3 — Vérifier C et D.** 
- C : supposons $f(f(c))=c$ et posons $d=f(c)$. Si $d=c$, $c$ est point fixe. Si $d>c$, la fonction continue $g=f-\mathrm{id}$ vérifie $g(c)=d-c>0$ et $g(d)=c-d<0$, donc le TVI donne un point fixe dans $]c\,;\,d[$. Le cas $d<c$ est analogue. C est vraie.
- D : la fonction $g(x)=f(x)-x$ est continue sur $[0\,;\,1]$, vérifie $g(x)>0$ pour $x\in[0\,;\,1[$ et $g(1)=f(1)-1\le0$. Si $g(1)<0$, la continuité de $g$ en $1$ donnerait $g(x)<0$ pour $x$ assez proche de $1$ par valeurs inférieures, ce qui contredit $g(x)>0$. Donc $g(1)=0$, c'est-à-dire $f(1)=1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe une fonction $f$ de $[0\,;\,1]$ dans $[0\,;\,1]$, non continue, sans aucun point fixe. », la proposition C : « Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et si $f\circ f$ possède un point fixe, alors $f$ possède un point fixe. » et la proposition D : « Si $f$ est continue de $[0\,;\,1]$ dans $[0\,;\,1]$ et vérifie $f(x)>x$ pour tout $x\in[0\,;\,1[$, alors $f(1)=1$. ».`,
  ],
  "tle-continuite-p10-s16": [
    r`**Étape 1 — Relire la définition.** 
Une fonction $f$ est contractante sur $[a\,;\,b]$ s'il existe une constante $k\in[0\,;\,1[$ telle que, pour tous $x,y\in[a\,;\,b]$ :
$$\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert.$$
La constante $k$ est strictement inférieure à $1$ : c'est ce caractère strict qui donne le nom de contraction.

**Étape 2 — Éliminer les autres propositions.** 
- B autorise $k>1$, ce qui n'a rien à voir avec une contraction et permettrait des fonctions qui étirent les distances.
- C correspond au cas $k=1$, c'est-à-dire aux fonctions $1$-lipschitziennes : elles ne sont pas nécessairement contractantes (par exemple $f(x)=x$).
- D ajoute une hypothèse de stricte croissance qui n'appartient pas à la définition. Une fonction contractante peut être décroissante, par exemple $f(x)=\dfrac{1-x}{2}$ sur $[0\,;\,1]$, de rapport $\frac12$.

**Étape 3 — Conclure.** 
La seule définition correcte est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in[a\,;\,b]$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$. ».`,
    r`**Étape 1 — Calculer la différence des images.** 
Pour tous réels $x$ et $y$ :
$$f(x)-f(y)=\left(\frac{x}{5}+3\right)-\left(\frac{y}{5}+3\right)=\frac{x-y}{5}.$$

**Étape 2 — En déduire la constante de Lipschitz.** 
En passant aux valeurs absolues :
$$\lvert f(x)-f(y)\rvert=\frac15\lvert x-y\rvert.$$
L'inégalité $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ est donc vérifiée pour $k=\dfrac15=0{,}2$. Comme l'égalité est vraie pour tous $x\neq y$, aucune constante plus petite ne convient : le rapport de contraction optimal est bien $\frac15$.

**Étape 3 — Vérifier la contractance.** 
On a $0\le\dfrac15<1$, donc $f$ est contractante sur $\mathbb{R}$, de rapport $\dfrac15$. Son point fixe est la solution de $\dfrac{x}{5}+3=x$, soit $x=\dfrac{15}{4}$.

> **Conclusion.** Le rapport de contraction de $f$ est $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer la différence des images.** 
Pour tous $x,y\in[0\,;\,1]$ :
$$f(x)-f(y)=\frac{2x+1}{3}-\frac{2y+1}{3}=\frac{2}{3}(x-y).$$

**Étape 2 — En déduire le rapport.** 
En valeur absolue :
$$\lvert f(x)-f(y)\rvert=\frac23\lvert x-y\rvert.$$
La constante $k=\dfrac23$ appartient à $[0\,;\,1[$ et satisfait l'inégalité de contractance. De plus, l'égalité a lieu pour tous $x,y$, donc aucune constante plus petite ne peut convenir : le rapport est exactement $\frac23$.

**Étape 3 — Vérifier les autres conditions.** 
La fonction $f$ envoie $[0\,;\,1]$ dans $[\frac13\,;\,1]\subset[0\,;\,1]$. C'est donc une application contractante de $[0\,;\,1]$ dans lui-même, de rapport $\frac23$. Elle admet un unique point fixe, solution de $\frac{2x+1}{3}=x$, qui est $x=1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « oui, avec le rapport $\frac23$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un point fixe $x$ de $f(x)=\dfrac{x}{4}+3$ vérifie :
$$\frac{x}{4}+3=x.$$

**Étape 2 — Résoudre.** 
En retranchant $\dfrac{x}{4}$ aux deux membres :
$$3=x-\frac{x}{4}=\frac{3x}{4}.$$
En multipliant par $4$ puis en divisant par $3$ :
$$x=4.$$

**Étape 3 — Vérifier.** 
Le réel $4$ appartient à l'intervalle $[0\,;\,8]$ et $f(4)=\dfrac44+3=4$. La fonction $f$ est contractante de rapport $\frac14$ sur $\mathbb{R}$ : pour tous $x,y$, $\lvert f(x)-f(y)\rvert=\frac14\lvert x-y\rvert$. L'unicité du point fixe est donc garantie par le théorème de contraction, et $4$ est bien ce point fixe.

> **Conclusion.** Le point fixe de $f$ est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser l'inégalité de contractance.** 
Par hypothèse, il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in[a\,;\,b]$ :
$$\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert.$$

**Étape 2 — Prouver la continuité.** 
Soit $x_0\in[a\,;\,b]$ et $\varepsilon>0$. Posons $\delta=\varepsilon$ (ou $\delta=1$ si l'on veut éviter toute discussion, l'important est que $k<1$). Pour tout $x\in[a\,;\,b]$ vérifiant $\lvert x-x_0\rvert<\delta$ :
$$\lvert f(x)-f(x_0)\rvert\le k\lvert x-x_0\rvert<k\delta=k\varepsilon<\varepsilon,$$
car $k<1$ et $\varepsilon>0$. La fonction $f$ est donc continue en $x_0$, et ce raisonnement vaut pour tout $x_0\in[a\,;\,b]$.

**Étape 3 — Conclure.** 
Toute fonction contractante est continue. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier l'erreur au rang $n+1$ à l'erreur au rang $n$.** 
Comme $c$ est un point fixe de $f$, on a $c=f(c)$. Pour tout $n\in\mathbb{N}$ :
$$\lvert u_{n+1}-c\rvert=\lvert f(u_n)-f(c)\rvert\le k\lvert u_n-c\rvert.$$

**Étape 2 — Procéder par récurrence.** 
Pour $n=0$, l'inégalité $\lvert u_0-c\rvert\le k^0\lvert u_0-c\rvert$ est une égalité. Si $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$, alors :
$$\lvert u_{n+1}-c\rvert\le k\lvert u_n-c\rvert\le k\times k^n\lvert u_0-c\rvert=k^{n+1}\lvert u_0-c\rvert.$$
La propriété est donc vraie pour tout $n\in\mathbb{N}$.

**Étape 3 — Éliminer les autres propositions.** 
A est fausse pour $n\ge2$ car le facteur correct est $k^n$ et non $k$. C est fausse : le facteur $nk$ croît avec $n$ et peut dépasser $1$, alors que $k^n$ tend vers $0$. D est manifestement fausse puisque $k^n\lvert u_0-c\rvert$ tend vers $0$ quand $n$ tend vers $+\infty$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$ ».`,
    r`**Étape 1 — Calculer $u_1$.** 
On a $u_0=0$ et $f(x)=\dfrac{x}{2}+2$, donc :
$$u_1=f(u_0)=\frac{0}{2}+2=2.$$

**Étape 2 — Calculer $u_2$.** 
$$u_2=f(u_1)=\frac{2}{2}+2=1+2=3.$$

**Étape 3 — Contrôler.** 
La fonction $f$ est contractante de rapport $\frac12$ sur $[0\,;\,4]$ : en effet $\lvert f(x)-f(y)\rvert=\frac12\lvert x-y\rvert$, et $f([0\,;\,4])=[2\,;\,4]\subset[0\,;\,4]$. Son point fixe vérifie $\frac{x}{2}+2=x$, soit $x=4$. La suite $(u_n)$ part de $0$ et s'en approche : $u_0=0$, $u_1=2$, $u_2=3$, ce qui est cohérent avec la convergence vers $4$.

> **Conclusion.** On a $u_2=\boxed{3}$.`,
    r`**Étape 1 — Écrire l'hypothèse.** 
Comme $c$ et $d$ sont deux points fixes de $f$, on a $f(c)=c$ et $f(d)=d$. La contractance de rapport $k$ donne :
$$\lvert c-d\rvert=\lvert f(c)-f(d)\rvert\le k\lvert c-d\rvert.$$

**Étape 2 — Isoler $\lvert c-d\rvert$.** 
En retranchant $k\lvert c-d\rvert$ aux deux membres :
$$(1-k)\lvert c-d\rvert\le0.$$
Or $0\le k<1$, donc $1-k>0$. Comme $\lvert c-d\rvert\ge0$, le produit $(1-k)\lvert c-d\rvert$ ne peut être négatif ou nul que si $\lvert c-d\rvert=0$.

**Étape 3 — Conclure.** 
On obtient $\lvert c-d\rvert=0$, donc $c=d$. Ainsi une fonction contractante ne peut avoir qu'un seul point fixe au plus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $c=d$ ».`,
    r`**Étape 1 — Calculer $u_1$.** 
On a $f(x)=\dfrac{2x+3}{5}$ et $u_0=0$, donc :
$$u_1=f(0)=\frac{3}{5}=0{,}6.$$

**Étape 2 — Calculer $u_2$ puis $u_3$.** 
$$u_2=f(u_1)=\frac{2\times\frac35+3}{5}=\frac{\frac65+\frac{15}{5}}{5}=\frac{21}{25}=0{,}84.$$
$$u_3=f(u_2)=\frac{2\times\frac{21}{25}+3}{5}=\frac{\frac{42}{25}+\frac{75}{25}}{5}=\frac{117}{25\times5}=\frac{117}{125}=0{,}936.$$

**Étape 3 — Contrôler.** 
La fonction $f$ est contractante de rapport $\frac25$ sur $[0\,;\,2]$, car $\lvert f(x)-f(y)\rvert=\frac25\lvert x-y\rvert$, et envoie $[0\,;\,2]$ dans $[\frac35\,;\,\frac75]\subset[0\,;\,2]$. Son point fixe est $1$ : en effet $\frac{2\times1+3}{5}=1$. Les termes $u_1=0{,}6$, $u_2=0{,}84$, $u_3=0{,}936$ s'approchent bien de $1$.

> **Conclusion.** On a $u_3=\boxed{0.936}$.`,
    r`**Étape 1 — Vérifier A.** 
Soit $f$ contractante de rapport $k\in[0\,;\,1[$ sur $[a\,;\,b]$. Pour tous $x,y\in[a\,;\,b]$ :
$$\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert<1\times\lvert x-y\rvert=\lvert x-y\rvert.$$
Si $x$ et $y$ sont assez proches, $\lvert x-y\rvert<\varepsilon$ entraîne $\lvert f(x)-f(y)\rvert<k\varepsilon<\varepsilon$. Donc $f$ est continue sur $[a\,;\,b]$. A est vraie.

**Étape 2 — Vérifier B.** 
Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ est continue et envoie un intervalle fermé borné dans lui-même : le théorème du point fixe de Brouwer assure l'existence d'au moins un point fixe. L'unicité est acquise : si $c$ et $d$ sont deux points fixes, $\lvert c-d\rvert\le k\lvert c-d\rvert$ donne $(1-k)\lvert c-d\rvert\le0$, donc $c=d$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
- C : par récurrence, $\lvert u_{n+1}-c\rvert\le k\lvert u_n-c\rvert$, d'où $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$. C est vraie.
- D : être continue n'implique pas être contractante. Par exemple $f(x)=x^2$ sur $[0\,;\,1]$ est continue, mais pour $x,y$ proches de $1$, $\dfrac{\lvert x^2-y^2\rvert}{\lvert x-y\rvert}=x+y$ s'approche de $2$ : aucune constante $k<1$ ne convient. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ est continue sur $[a\,;\,b]$. », la proposition B : « Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ possède un unique point fixe dans $[a\,;\,b]$. » et la proposition C : « Si $f$ est contractante de rapport $k$ et $c$ est son point fixe, alors $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$. ».`,
    r`**Étape 1 — Éliminer A et D.** 
- A : $f(x)=x^2$ n'est pas contractante sur $\mathbb{R}$. En effet, pour $x$ et $y$ grands, $\lvert x^2-y^2\rvert=\lvert x+y\rvert\lvert x-y\rvert$, et $\lvert x+y\rvert$ n'est pas borné : aucune constante $k$ ne peut majorer le rapport $\lvert f(x)-f(y)\rvert/\lvert x-y\rvert$ sur $\mathbb{R}$.
- D : $f(x)=\sqrt{x^2+1}$ a pour dérivée $f'(x)=\dfrac{x}{\sqrt{x^2+1}}$, qui tend vers $1$ quand $x\to+\infty$. Le taux d'accroissement entre $x$ et $x+1$ tend donc vers $1$, et aucune constante $k<1$ ne peut convenir. D est exclue.

**Étape 2 — Éliminer B.** 
Pour $f(x)=\sin x$, l'inégalité $\lvert\sin x-\sin y\rvert\le\lvert x-y\rvert$ est vraie, mais avec la constante $1$. Elle n'est pas contractante pour autant : quand $x\to0$, $\dfrac{\sin x-\sin0}{x-0}=\dfrac{\sin x}{x}\to1$. Si $\lvert\sin x-\sin y\rvert\le k\lvert x-y\rvert$ avec $k<1$, on aurait $\frac{\sin x}{x}\le k$ pour tout $x\neq0$, puis à la limite $1\le k$, contradiction.

**Étape 3 — Vérifier C.** 
Pour $f(x)=\dfrac{x}{3}+2$ :
$$\lvert f(x)-f(y)\rvert=\frac13\lvert x-y\rvert,$$
donc $f$ est contractante de rapport $\frac13\in[0\,;\,1[$. La seule fonction contractante sur $\mathbb{R}$ est celle de la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=\dfrac{x}{3}+2$ ».`,
    r`**Étape 1 — Montrer la contractance.** 
Pour tous $x,y\in[0\,;\,1]$ :
$$\lvert f(x)-f(y)\rvert=\left\lvert\frac{x^2+3}{4}-\frac{y^2+3}{4}\right\rvert=\frac14\lvert x^2-y^2\rvert=\frac14\lvert x+y\rvert\lvert x-y\rvert.$$
Comme $0\le x\le1$ et $0\le y\le1$, on a $x+y\le2$, donc :
$$\lvert f(x)-f(y)\rvert\le\frac14\times2\lvert x-y\rvert=\frac12\lvert x-y\rvert.$$
La fonction $f$ est donc contractante de rapport $\frac12$ sur $[0\,;\,1]$. De plus, $f([0\,;\,1])=[\frac34\,;\,1]\subset[0\,;\,1]$.

**Étape 2 — Résoudre l'équation du point fixe.** 
Un point fixe vérifie :
$$\frac{x^2+3}{4}=x \iff x^2+3=4x \iff x^2-4x+3=0.$$
Or $x^2-4x+3=(x-1)(x-3)$, donc les solutions sont $x=1$ et $x=3$.

**Étape 3 — Conclure.** 
Seul $x=1$ appartient à $[0\,;\,1]$. Le théorème du point fixe pour les contractions garantit l'existence et l'unicité d'un point fixe dans $[0\,;\,1]$ ; on a bien $f(1)=\dfrac{1+3}{4}=1$.

> **Conclusion.** Le point fixe de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Chercher les points fixes.** 
Un réel $x\in[0\,;\,1]$ est point fixe de $f(x)=x-x^3$ si et seulement si :
$$x-x^3=x \iff x^3=0 \iff x=0.$$
La fonction $f$ possède donc un unique point fixe dans $[0\,;\,1]$, qui est $0$. On vérifie que $f$ envoie bien $[0\,;\,1]$ dans lui-même : pour $x\in[0\,;\,1]$, $x^3\le x$, donc $0\le x-x^3\le1$.

**Étape 2 — Tester la contractance.** 
Supposons $f$ contractante de rapport $k\in[0\,;\,1[$. Alors, pour tout $h\in]0\,;\,1]$ :
$$\lvert f(h)-f(0)\rvert\le k\lvert h-0\rvert.$$
Or $f(h)-f(0)=(h-h^3)-0=h(1-h^2)$, donc en divisant par $h>0$ :
$$1-h^2\le k \quad\text{pour tout } h\in]0\,;\,1].$$
En faisant tendre $h$ vers $0^+$, on obtient $1\le k$, ce qui contredit $k<1$.

**Étape 3 — Conclure.** 
La fonction $f$ n'est pas contractante sur $[0\,;\,1]$, même si elle possède un unique point fixe. L'unicité du point fixe ne suffit donc pas à assurer la contractance. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Unique point fixe $0$, mais $f$ n'est pas contractante. ».`,
    r`**Étape 1 — Appliquer la majoration de l'erreur.** 
Pour une fonction contractante de rapport $k$ et une suite itérative de point fixe $c$, on a par récurrence :
$$\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert.$$
Ici $k=\dfrac34$ et $\lvert u_0-c\rvert=8$, donc pour $n=3$ :
$$\lvert u_3-c\rvert\le\left(\frac34\right)^3\times8.$$

**Étape 2 — Calculer le majorant.** 
$$\left(\frac34\right)^3=\frac{3^3}{4^3}=\frac{27}{64},$$
d'où :
$$\left(\frac34\right)^3\times8=\frac{27}{64}\times8=\frac{27}{8}=3{,}375.$$

**Étape 3 — Interpréter.** 
Ce nombre $3{,}375$ est un majorant garanti de l'erreur $\lvert u_3-c\rvert$ : l'erreur réelle peut être plus petite, mais elle ne peut pas dépasser cette valeur d'après l'hypothèse de contraction. On observe que le majorant diminue géométriquement quand $n$ augmente, ce qui traduit la convergence de la suite vers $c$.

> **Conclusion.** Le majorant demandé est $\boxed{3.375}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : c'est la définition même d'une fonction contractante de rapport $k$, avec $k\in[0\,;\,1[$. A est vraie.
- B : si $f$ est dérivable sur $[a\,;\,b]$, l'inégalité des accroissements finis donne, pour tous $x,y\in[a\,;\,b]$, l'existence d'un $c$ entre $x$ et $y$ tel que $\lvert f(x)-f(y)\rvert=\lvert f'(c)\rvert\lvert x-y\rvert\le k\lvert x-y\rvert$. Donc $f$ est contractante de rapport $k$. B est vraie.

**Étape 2 — Éliminer C.** 
La condition $\lvert f'(x)\rvert<1$ seulement sur $]a\,;\,b[$ ne donne pas une constante $k<1$ uniforme. Considérons $f(x)=x-\dfrac{x^2}{2}$ sur $[0\,;\,1]$. Pour $x\in]0\,;\,1[$, $f'(x)=1-x$, donc $\lvert f'(x)\rvert<1$. Pourtant, pour $h\in]0\,;\,1]$ :
$$\frac{f(h)-f(0)}{h}=\frac{h-\frac{h^2}{2}}{h}=1-\frac{h}{2}\xrightarrow[h\to0^+]{}1.$$
Si $f$ était contractante de rapport $k<1$, on aurait $1-\frac{h}{2}\le k$ pour tout $h>0$, d'où $1\le k$ à la limite : contradiction. C est fausse.

**Étape 3 — Éliminer D.** 
La contractance n'implique pas la dérivabilité. Par exemple, $f(x)=\dfrac12\left\lvert x-\frac12\right\rvert$ envoie $[0\,;\,1]$ dans $[0\,;\,\frac14]\subset[0\,;\,1]$ et vérifie :
$$\lvert f(x)-f(y)\rvert=\frac12\bigl\lvert \lvert x-\tfrac12\rvert-\lvert y-\tfrac12\rvert\bigr\rvert\le\frac12\lvert x-y\rvert,$$
donc $f$ est contractante de rapport $\frac12$, mais elle n'est pas dérivable en $\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est contractante de rapport $k$ sur $[a\,;\,b]$, alors pour tous $x,y\in[a\,;\,b]$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ avec $k\in[0\,;\,1[$. » et la proposition B : « Si $f$ est dérivable sur $[a\,;\,b]$ et s'il existe $k\in[0\,;\,1[$ tel que $\lvert f'(x)\rvert\le k$ pour tout $x\in[a\,;\,b]$, alors $f$ est contractante de rapport $k$. ».`,
    r`**Étape 1 — Traduire la condition sur $n$.** 
On dispose de la majoration $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$. Avec $k=\dfrac12$ et $\lvert u_0-c\rvert\le2$, il suffit de trouver le plus petit entier $n$ tel que :
$$2\left(\frac12\right)^n\le10^{-3}.$$

**Étape 2 — Résoudre l'inégalité.** 
L'inégalité s'écrit $2^{1-n}\le10^{-3}$, ou encore, en multipliant par $2^{n-1}$ et par $10^3$ :
$$2^{n-1}\ge1000.$$
Or $2^9=512<1000$ et $2^{10}=1024\ge1000$. Il faut donc $n-1\ge10$, soit $n\ge11$.

**Étape 3 — Vérifier le caractère minimal.** 
Pour $n=10$, on a $2\left(\frac12\right)^{10}=\frac{2}{1024}\approx1{,}95\times10^{-3}>10^{-3}$ : la majoration ne garantit pas encore l'erreur voulue. Pour $n=11$, $2\left(\frac12\right)^{11}=\frac{1}{1024}\approx9{,}77\times10^{-4}\le10^{-3}$. Le plus petit entier convenable est donc $11$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $11$ ».`,
    r`**Étape 1 — Exprimer l'erreur en fonction de $n$.** 
Le point fixe de $f(x)=\dfrac{2x+3}{5}$ est $c=1$ : en effet $\dfrac{2\times1+3}{5}=1$. Pour tout $n$ :
$$u_{n+1}-1=\frac{2u_n+3}{5}-1=\frac{2u_n-2}{5}=\frac25(u_n-1).$$
Ainsi la suite $(u_n-1)$ est géométrique de raison $\frac25$, et comme $u_0-1=-1$ :
$$u_n-1=-\left(\frac25\right)^n, \qquad\text{d'où}\qquad \lvert u_n-1\rvert=\left(\frac25\right)^n.$$

**Étape 2 — Chercher le plus petit entier $n$.** 
On veut $\left(\dfrac25\right)^n\le10^{-3}$. Calculons quelques valeurs :
$$\left(\frac25\right)^6\approx4{,}10\times10^{-3},\qquad \left(\frac25\right)^7\approx1{,}64\times10^{-3},\qquad \left(\frac25\right)^8\approx6{,}55\times10^{-4}.$$
Ainsi le rang $7$ ne convient pas, tandis que le rang $8$ convient.

**Étape 3 — Conclure.** 
Le plus petit entier $n$ tel que $\lvert u_n-1\rvert\le10^{-3}$ est donc $n=8$. On peut aussi vérifier que $f$ est contractante de rapport $\frac25$ sur $[0\,;\,2]$ et que le point fixe vaut bien $1$, ce qui garantit la convergence.

> **Conclusion.** Le plus petit entier convenable est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A.** 
Comme $c$ est un point fixe, $c=f(c)$. Pour tout $n$ :
$$\lvert u_{n+1}-c\rvert=\lvert f(u_n)-f(c)\rvert\le k\lvert u_n-c\rvert.$$
Une récurrence immédiate donne $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$ pour tout $n$. A est vraie.

**Étape 2 — Vérifier B.** 
Par hypothèse $0\le k<1$. Donc $k^n\to0$ quand $n\to+\infty$, et par conséquent :
$$0\le\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert\xrightarrow[n\to+\infty]{}0.$$
Le théorème des gendarmes donne $u_n\to c$ pour toute valeur initiale $u_0\in[a\,;\,b]$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : si $c$ et $d$ sont deux points fixes, alors $\lvert c-d\rvert=\lvert f(c)-f(d)\rvert\le k\lvert c-d\rvert$, donc $(1-k)\lvert c-d\rvert\le0$. Comme $1-k>0$, on obtient $\lvert c-d\rvert=0$, donc $c=d$, même si $k$ est proche de $1$. L'unicité est vraie pour tout $k\in[0\,;\,1[$.
- D : si $\lvert f'(x)\rvert\le\frac12$ sur $[a\,;\,b]$, l'inégalité des accroissements finis donne $\lvert f(x)-f(y)\rvert\le\frac12\lvert x-y\rvert$ pour tous $x,y$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est contractante de rapport $k$ sur $[a\,;\,b]$ et si $c$ est son point fixe, alors $\lvert u_n-c\rvert\le k^n\lvert u_0-c\rvert$ pour tout $n\in\mathbb{N}$. », la proposition B : « Si $f$ est contractante de $[a\,;\,b]$ dans $[a\,;\,b]$, alors la suite $u_{n+1}=f(u_n)$ converge vers l'unique point fixe de $f$ pour toute valeur de $u_0\in[a\,;\,b]$. » et la proposition D : « Si $f$ est dérivable sur $[a\,;\,b]$ et si $\lvert f'(x)\rvert\le\frac12$ pour tout $x\in[a\,;\,b]$, alors $f$ est contractante de rapport $\frac12$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.** 
Un réel $x\in[1\,;\,2]$ est point fixe de $f(x)=\dfrac{x+2}{x+1}$ si et seulement si :
$$\frac{x+2}{x+1}=x.$$
Le dénominateur $x+1$ ne s'annule pas sur $[1\,;\,2]$, donc on peut multiplier par $x+1$.

**Étape 2 — Résoudre.** 
$$x+2=x(x+1)=x^2+x \iff x^2=2 \iff x=\sqrt2 \text{ ou } x=-\sqrt2.$$
Comme $x\in[1\,;\,2]$, on a $1<\sqrt2<2$, donc seul $c=\sqrt2$ convient : la suite converge vers $c=\sqrt2$.

**Étape 3 — Justifier la convergence et calculer $c^2$.** 
On peut vérifier que $f$ est contractante sur $[1\,;\,2]$ : $f'(x)=-\dfrac{1}{(x+1)^2}$, donc $\lvert f'(x)\rvert\le\frac14$ sur $[1\,;\,2]$. De plus $f$ est décroissante sur $[1\,;\,2]$, avec $f(1)=\frac32$ et $f(2)=\frac43$, donc $f([1\,;\,2])=[\frac43\,;\,\frac32]\subset[1\,;\,2]$ : le théorème de contraction s'applique et la suite converge bien vers l'unique point fixe $c=\sqrt2$. On en déduit :
$$c^2=(\sqrt2)^2=2.$$

> **Conclusion.** On a $c^2=\boxed{2}$.`,
    r`**Étape 1 — Éliminer A.** 
L'hypothèse $\lvert f(x)-f(y)\rvert\le\lvert x-y\rvert$ correspond à $k=1$, et non à une contraction stricte. La fonction identité $f(x)=x$ sur $[a\,;\,b]$ vérifie cette inégalité (avec égalité), mais tous les points de $[a\,;\,b]$ sont des points fixes : elle en admet une infinité. A est fausse.

**Étape 2 — Vérifier B.** 
Une fonction constante $f(x)=m$, avec $m\in[a\,;\,b]$, envoie $[a\,;\,b]$ dans $[a\,;\,b]$ et vérifie, pour tous $x,y$ :
$$\lvert f(x)-f(y)\rvert=0\le k\lvert x-y\rvert$$
pour n'importe quel $k\in[0\,;\,1[$. Elle est donc contractante (de rapport $0$, et aussi de tout rapport $k>0$), sans être injective. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : la suite itérative d'une contraction n'est pas nécessairement décroissante. Par exemple, $f(x)=\dfrac{1-x}{2}$ est contractante de rapport $\frac12$ sur $[0\,;\,1]$ ; avec $u_0=0$, on obtient $u_1=\frac12>u_0$. La suite oscille autour du point fixe $\frac13$ en s'en rapprochant, sans être monotone.
- D est vraie : comme $c=f(c)$,
$$\lvert u_{n+1}-c\rvert=\lvert f(u_n)-f(c)\rvert\le k\lvert u_n-c\rvert.$$

> **Conclusion.** Les bonnes réponses sont la proposition B : « Une fonction contractante de $[a\,;\,b]$ dans $[a\,;\,b]$ peut être constante. » et la proposition D : « Si $f:[a\,;\,b]\to[a\,;\,b]$ est contractante de rapport $k$ et si $c$ est son point fixe, alors $\lvert u_{n+1}-c\rvert\le k\lvert u_n-c\rvert$. ».`,
  ],
  "tle-continuite-p11-s7": [
    r`**Étape 1 — Examiner les fonctions proposées.**
La fonction $f(x)=x^2+3x-1$ est un polynôme : elle est donc continue sur $\mathbb{R}$ tout entier. En revanche, $f(x)=\dfrac{1}{x}$ n'est pas définie en $0$, et $f(x)=\sqrt{x}$ n'est pas définie pour $x<0$.

**Étape 2 — Éliminer la fraction rationnelle.**
La fonction $f(x)=\dfrac{1}{x-1}$ est une fraction rationnelle, continue sur son domaine de définition, mais elle n'est pas définie en $1$. Elle n'est donc pas continue sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Seule la fonction polynomiale $x^2+3x-1$ est continue sur $\mathbb{R}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)=x^2+3x-1$ ».`,
    r`**Étape 1 — Lever l'indétermination par factorisation.**
Pour $x\neq3$, on a $x^2-9=(x-3)(x+3)$, donc $g(x)=\dfrac{(x-3)(x+3)}{x-3}=x+3$.

**Étape 2 — Calculer la limite en 3.**
La fonction $x\mapsto x+3$ est polynomiale, donc continue en $3$. Ainsi $\lim_{x\to3}g(x)=\lim_{x\to3}(x+3)=3+3=6$.

**Étape 3 — Définir le prolongement.**
Pour prolonger $g$ par continuité en $3$, il faut poser $g(3)=\lim_{x\to3}g(x)=6$. La valeur $6$ rend la fonction continue en ce point.

> **Conclusion.** La valeur demandée est $g(3)=\boxed{6}$.`,
    r`**Étape 1 — Vérifier le domaine de définition.**
La fonction $f(x)=\dfrac{1}{x}$ est définie sur $\mathbb{R}\setminus\{0\}$. Le nombre $0$ n'appartient pas à son ensemble de définition.

**Étape 2 — Rappeler la définition de la continuité.**
Pour que $f$ soit continue en $a$, il faut d'abord que $f$ soit définie en $a$, puis que $\lim_{x\to a}f(x)=f(a)$. Ici, $f(0)$ n'existe pas, donc la continuité en $0$ ne peut pas être vérifiée.

**Étape 3 — Conclure.**
Même si $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$ et $\lim_{x\to0^-}\dfrac{1}{x}=-\infty$, la fonction n'est pas définie en $0$ : elle n'est donc pas continue en $0$.

> **Conclusion.** La réponse est « non » : $f(0)$ n'existe pas, donc $f(x)=\dfrac{1}{x}$ n'est pas continue en $0$.`,
    r`**Étape 1 — Vérifier A et B.**
Un polynôme est continu sur $\mathbb{R}$ : $f(x)=3x^2-2x+1$ est donc continue sur $\mathbb{R}$. A est vraie. Pour $f(x)=\dfrac{x+1}{x^2+1}$, le dénominateur vérifie $x^2+1\geq1>0$ pour tout réel $x$ : il ne s'annule jamais. Par quotient de fonctions continues, $f$ est continue sur $\mathbb{R}$. B est vraie.

**Étape 2 — Réfuter C.**
La fonction racine carrée n'est pas définie pour $x<0$. Elle n'est donc pas continue sur $\mathbb{R}$, mais seulement sur $[0\,;\,+\infty[$. C est fausse.

**Étape 3 — Réfuter D.**
La fonction $f(x)=\dfrac{1}{x-2}$ n'est pas définie en $2$. Elle n'est donc pas continue sur $\mathbb{R}$. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=3x^2-2x+1$ est continue sur $\mathbb{R}$. » et la proposition B : « La fonction $f(x)=\dfrac{x+1}{x^2+1}$ est continue sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
Pour tout réel $x$, on a $x^2-1=(x-1)(x+1)$. Pour $x\neq1$, on peut donc simplifier : $\dfrac{x^2-1}{x-1}=x+1$.

**Étape 2 — Passer à la limite.**
La fonction $x\mapsto x+1$ est continue en $1$, donc $\lim_{x\to1}\dfrac{x^2-1}{x-1}=\lim_{x\to1}(x+1)=1+1=2$. L'indétermination $\dfrac{0}{0}$ est ainsi levée.

**Étape 3 — Éliminer les autres propositions.**
La limite existe et vaut $2$ : elle n'est ni $0$, ni $1$, ni $+\infty$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Par définition, $f$ est continue en $a$ si et seulement si $\lim_{x\to a}f(x)=f(a)$. Cette égalité suppose que $f$ est définie en $a$ et que la limite existe et est finie.

**Étape 2 — Éliminer les conditions incomplètes.**
Le fait que $f$ soit définie en $a$ ne suffit pas : une fonction peut être définie en $a$ sans être continue en $a$. De même, l'existence d'une limite à gauche ou la finitude de $f(a)$ ne suffisent pas.

**Étape 3 — Conclure.**
La seule condition qui caractérise la continuité en $a$ est l'égalité entre la limite en $a$ et $f(a)$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to a}f(x)=f(a)$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\neq0$ et $x>-4$, on a
$$f(x)=\dfrac{\sqrt{x+4}-2}{x}=\dfrac{(\sqrt{x+4}-2)(\sqrt{x+4}+2)}{x(\sqrt{x+4}+2)}=\dfrac{x+4-4}{x(\sqrt{x+4}+2)}=\dfrac{1}{\sqrt{x+4}+2}.$$

**Étape 2 — Calculer la limite en 0.**
Quand $x\to0$, $\sqrt{x+4}\to2$, donc le dénominateur tend vers $2+2=4$. Ainsi $\lim_{x\to0}f(x)=\dfrac{1}{4}=0{,}25$.

**Étape 3 — Conclure.**
Le prolongement par continuité en $0$ consiste à poser $f(0)=\lim_{x\to0}f(x)=0{,}25$.

> **Conclusion.** La valeur demandée est $f(0)=\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer la valeur en 1.**
Pour la partie entière, on a $\lfloor1\rfloor=1$. La fonction est bien définie en $1$.

**Étape 2 — Calculer les limites latérales.**
Si $x\to1^+$, alors $x\in[1\,;\,2[$ pour $x$ assez proche, donc $\lfloor x\rfloor=1$ et la limite à droite vaut $1$. Si $x\to1^-$, alors $x\in[0\,;\,1[$, donc $\lfloor x\rfloor=0$ et la limite à gauche vaut $0$.

**Étape 3 — Conclure.**
La limite à gauche $0$ est différente de $f(1)=1$ : la fonction partie entière n'est pas continue en $1$. Elle y est seulement continue à droite.

> **Conclusion.** La réponse est « non » : $\lim_{x\to1^-}\lfloor x\rfloor=0\neq1=f(1)$, donc la partie entière n'est pas continue en $1$.`,
    r`**Étape 1 — Vérifier A et C.**
Tout polynôme est continu sur $\mathbb{R}$ : A est vraie. La fonction racine carrée est continue sur son domaine $[0\,;\,+\infty[$ : C est vraie.

**Étape 2 — Vérifier D.**
La somme de deux fonctions continues sur un intervalle $I$ est continue sur $I$ : c'est une propriété des opérations sur les fonctions continues. D est vraie.

**Étape 3 — Réfuter B.**
Une fraction rationnelle est continue sur son domaine de définition, c'est-à-dire hors de ses pôles. Elle n'est pas forcément continue sur $\mathbb{R}$ : par exemple, $x\mapsto\dfrac{1}{x}$ n'est pas définie en $0$. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout polynôme est continu sur $\mathbb{R}$. », la proposition C : « La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$. » et la proposition D : « La somme de deux fonctions continues sur un intervalle $I$ est continue sur $I$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On cherche deux réels dont le produit vaut $-3$ et la somme vaut $1$ : ce sont $3$ et $-1$. Ainsi $2x^2+x-3=(x-1)(2x+3)$. Pour $x\neq1$, on a donc $\dfrac{2x^2+x-3}{x-1}=2x+3$.

**Étape 2 — Lever l'indétermination.**
La forme $\dfrac{0}{0}$ en $x=1$ est levée par la factorisation. La fonction $x\mapsto2x+3$ est continue en $1$, donc la limite cherchée vaut $2\times1+3=5$.

**Étape 3 — Conclure.**
La limite existe et vaut $5$. On peut prolonger par continuité le quotient en $1$ en lui donnant la valeur $5$.

> **Conclusion.** La valeur de la limite est $\boxed{5}$.`,
    r`**Étape 1 — Choisir la bonne expression.**
Pour calculer la limite à droite en $1$, on prend $x>1$. Sur cet intervalle, l'expression de $f$ est $f(x)=2x-1$.

**Étape 2 — Calculer la limite.**
La fonction affine $x\mapsto2x-1$ est continue en $1$, donc $\lim_{x\to1^+}f(x)=2\times1-1=1$. On peut aussi vérifier que $f(1)=1^2=1$ et que la limite à gauche vaut $1$.

**Étape 3 — Éliminer les autres propositions.**
La limite à droite vaut $1$, qui n'est ni $0$, ni $2$, ni $3$. La bonne réponse est la proposition A. La fonction $f$ est d'ailleurs continue en $1$ puisque les limites latérales et $f(1)$ coïncident.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Calculer la limite à gauche et la valeur en 1.**
Si $x\to1^-$, alors $x\leq1$ et $f(x)=x^2\to1$. De plus, $f(1)=1^2=1$. La limite à gauche et la valeur en $1$ valent donc toutes deux $1$.

**Étape 2 — Calculer la limite à droite.**
Si $x\to1^+$, alors $x>1$ et $f(x)=ax+1\to a+1$. Pour que $f$ soit continue en $1$, il faut que la limite à droite égale $f(1)=1$.

**Étape 3 — Résoudre l'équation.**
On obtient $a+1=1$, donc $a=0$. Pour cette valeur, la fonction est bien continue en $1$ : ses limites latérales et $f(1)$ valent $1$.

> **Conclusion.** La valeur demandée est $a=\boxed{0}$.`,
    r`**Étape 1 — Simplifier la fraction.**
Pour $x\neq-1$, on a $x^2-1=(x-1)(x+1)$, donc $f(x)=\dfrac{(x-1)(x+1)}{x+1}=x-1$.

**Étape 2 — Calculer la limite en moins un.**
La fonction $x\mapsto x-1$ est continue en $-1$. Ainsi $\lim_{x\to-1}f(x)=\lim_{x\to-1}(x-1)=-1-1=-2$. Cette limite est finie.

**Étape 3 — Conclure.**
La fonction $f$ n'est pas définie en $-1$, mais elle admet une limite finie $-2$ en ce point. On peut donc la prolonger par continuité en posant $f(-1)=-2$. Le prolongement est bien possible.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to-1}\dfrac{x^2-1}{x+1}=-2$, donc $f$ est prolongeable par continuité en $-1$.`,
    r`**Étape 1 — Vérifier A et B en zéro.**
Quand $x\to0^+$, on a $0\leq x<1$ pour $x$ assez proche, donc $\lfloor x\rfloor=0$ et la limite à droite vaut $0=\lfloor0\rfloor$ : la fonction est continue à droite en $0$. A est vraie. Quand $x\to0^-$, on a $-1\leq x<0$, donc $\lfloor x\rfloor=-1$ et la limite à gauche vaut $-1\neq0$ : la fonction est discontinue à gauche en $0$. B est vraie.

**Étape 2 — Vérifier C.**
Sur chaque intervalle $[n\,;\,n+1[$ avec $n\in\mathbb{Z}$, la fonction partie entière est constante égale à $n$, donc continue en tout point. Tout réel non entier appartient à l'intérieur d'un tel intervalle : elle est continue sur $\mathbb{R}\setminus\mathbb{Z}$. C est vraie.

**Étape 3 — Réfuter D.**
En $1$, la limite à gauche vaut $0$ tandis que $\lfloor1\rfloor=1$ : la fonction n'est pas continue en $1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto\lfloor x\rfloor$ est continue à droite en $0$. », la proposition B : « La fonction $x\mapsto\lfloor x\rfloor$ est discontinue à gauche en $0$. » et la proposition C : « La fonction $x\mapsto\lfloor x\rfloor$ est continue sur $\mathbb{R}\setminus\mathbb{Z}$. ».`,
    r`**Étape 1 — Identifier les pôles éventuels.**
Le dénominateur $x^2-1$ s'annule lorsque $x^2=1$, c'est-à-dire en $x=-1$ ou $x=1$. Ces deux valeurs sont les bornes de l'intervalle ouvert $]-1\,;\,1[$ et ne lui appartiennent pas.

**Étape 2 — Appliquer les propriétés des fractions rationnelles.**
Sur $]-1\,;\,1[$, le dénominateur ne s'annule en aucun point. La fonction $f$ est donc le quotient de deux fonctions polynomiales continues, avec un dénominateur non nul. Elle est continue en tout point de cet intervalle.

**Étape 3 — Conclure.**
La fonction $f(x)=\dfrac{1}{x^2-1}$ est bien continue sur tout l'intervalle $]-1\,;\,1[$. La réponse à la question posée est affirmative.

> **Conclusion.** La réponse est « oui » : le dénominateur $x^2-1$ ne s'annule pas sur $]-1\,;\,1[$, donc $f$ y est continue.`,
    r`**Étape 1 — Simplifier pour x différent de 2.**
Pour $x\neq2$, on factorise $x^2-4=(x-2)(x+2)$, donc $f(x)=\dfrac{(x-2)(x+2)}{x-2}=x+2$.

**Étape 2 — Calculer la limite en 2.**
La fonction $x\mapsto x+2$ est continue en $2$, donc $\lim_{x\to2}f(x)=2+2=4$. Pour que $f$ soit continue en $2$, il faut et il suffit que $f(2)=\lim_{x\to2}f(x)$.

**Étape 3 — Choisir la valeur de a.**
On a $f(2)=a$ par définition, donc la continuité impose $a=4$. Les valeurs $0$ et $2$ ne conviennent pas, et une valeur de $a$ peut bien être choisie. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a=4$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On cherche deux nombres dont le produit vaut $6$ et la somme vaut $-5$ : ce sont $-2$ et $-3$. Ainsi $x^2-5x+6=(x-2)(x-3)$.

**Étape 2 — Simplifier et calculer la limite.**
Pour $x\neq2$, on a $f(x)=\dfrac{(x-2)(x-3)}{x-2}=x-3$. La fonction $x\mapsto x-3$ est continue en $2$, donc $\lim_{x\to2}f(x)=2-3=-1$.

**Étape 3 — Définir le prolongement.**
Pour prolonger $f$ par continuité en $2$, il faut poser $f(2)=\lim_{x\to2}f(x)=-1$. Cette valeur est finie et rend la fonction continue en $2$.

> **Conclusion.** La valeur demandée est $f(2)=\boxed{-1}$.`,
    r`**Étape 1 — Simplifier pour x non nul.**
Pour $x\neq0$, on factorise le numérateur : $x^2+x=x(x+1)$, donc $f(x)=\dfrac{x(x+1)}{x}=x+1$.

**Étape 2 — Calculer la limite en 0.**
La fonction $x\mapsto x+1$ est continue en $0$, donc $\lim_{x\to0}f(x)=0+1=1$. Or la valeur donnée par l'énoncé est $f(0)=0$.

**Étape 3 — Comparer limites et valeur.**
On a $\lim_{x\to0}f(x)=1\neq0=f(0)$. La limite en $0$ ne coïncide pas avec la valeur de la fonction en $0$ : la fonction $f$ n'est donc pas continue en $0$.

> **Conclusion.** La réponse est « non » : $\lim_{x\to0}\dfrac{x^2+x}{x}=1\neq0=f(0)$, donc $f$ n'est pas continue en $0$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ n'est pas définie en $a$ mais admet une limite finie $\ell$ en $a$, le prolongement par continuité consiste précisément à poser $\tilde f(a)=\ell$ : A est vraie. Pour $x\neq1$, $\dfrac{x^2-1}{x-1}=x+1$, dont la limite en $1$ vaut $2$ : la fonction admet bien un prolongement par continuité en $1$. B est vraie.

**Étape 2 — Vérifier C.**
Sur un intervalle fermé $[a\,;\,b]$, la continuité aux extrémités s'entend à droite en $a$ et à gauche en $b$. C est vraie.

**Étape 3 — Réfuter D.**
Le fait que $f$ soit définie en $a$ et admette une limite finie $\ell$ en $a$ ne garantit pas que $\ell=f(a)$. Par exemple, la fonction définie par $f(x)=x+1$ pour $x\neq0$ et $f(0)=0$ admet la limite $1$ en $0$ mais n'est pas continue en $0$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=\ell$ et si $f$ n'est pas définie en $a$, le prolongement par continuité de $f$ en $a$ vaut $\tilde f(a)=\ell$. », la proposition B : « La fonction $x\mapsto\dfrac{x^2-1}{x-1}$ admet un prolongement par continuité en $1$. » et la proposition C : « Si $f$ est continue sur $[a\,;\,b]$, alors $f$ est continue à droite en $a$ et à gauche en $b$. ».`,
    r`**Étape 1 — Vérifier A et C.**
Sur $]3\,;\,+\infty[$, le dénominateur $x-3$ ne s'annule pas et la fonction $f(x)=\dfrac{1}{x-3}$ est une fraction rationnelle continue sur son domaine : A est vraie. En $0{,}5$, on a $0<0{,}5<1$, donc $\lfloor x\rfloor=0$ pour tout $x$ voisin de $0{,}5$. La fonction est constante au voisinage de $0{,}5$, donc continue en ce point : C est vraie.

**Étape 2 — Réfuter B.**
La fonction $x\mapsto\sqrt{x}$ n'est pas définie pour $x<0$. Elle ne peut donc pas être continue sur $\mathbb{R}$ tout entier : B est fausse.

**Étape 3 — Réfuter D.**
La fonction $f(x)=\dfrac{|x|}{x}$ n'est pas définie en $0$, puisque son dénominateur s'y annule. Elle ne peut donc pas être continue en $0$ : D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=\dfrac{1}{x-3}$ est continue sur $]3\,;\,+\infty[$. » et la proposition C : « La fonction $f(x)=\lfloor x\rfloor$ est continue en $0{,}5$. ».`,
  ],
  "tle-continuite-p11-s8": [
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
La fonction $f$ est continue sur le segment $[0\,;\,2]$. De plus, $1$ est compris entre $f(0)=-1$ et $f(2)=3$, puisque $-1<1<3$.

**Étape 2 — Appliquer le théorème.**
Le théorème des valeurs intermédiaires assure alors qu'il existe au moins un réel $c\in[0\,;\,2]$ tel que $f(c)=1$. Comme $1$ est strictement compris entre les valeurs aux bornes, on peut même choisir $c\in\,]0\,;\,2[$.

**Étape 3 — Éliminer les autres propositions.**
Sans hypothèse de stricte monotonie, on ne peut pas garantir l'unicité de la solution. Rien ne permet non plus d'affirmer que $f(1)=1$. La proposition A est contredite par le TVI. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « L'équation $f(x)=1$ admet au moins une solution dans $[0\,;\,2]$. ».`,
    r`**Étape 1 — Utiliser la stricte monotonie.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $[1\,;\,2]$. Son image est donc l'intervalle fermé dont les bornes sont les valeurs aux extrémités : $f([1\,;\,2])=[f(1)\,;\,f(2)]$.

**Étape 2 — Calculer les valeurs aux bornes.**
On a $f(1)=1^3=1$ et $f(2)=2^3=8$. L'image est donc l'intervalle $[1\,;\,8]$.

**Étape 3 — Identifier la borne supérieure.**
Le plus grand élément de cet intervalle est $8$. C'est la borne supérieure demandée de $f([1\,;\,2])$.

> **Conclusion.** La borne supérieure de $f([1\,;\,2])$ est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier la continuité et le signe.**
La fonction $f$ est continue sur $[0\,;\,1]$. Aux bornes, on a $f(0)=-2<0$ et $f(1)=1>0$, donc le produit $f(0)f(1)=(-2)\times1=-2$ est strictement négatif.

**Étape 2 — Appliquer le corollaire du TVI.**
Comme $f$ est continue et change de signe entre $0$ et $1$, le corollaire du théorème des valeurs intermédiaires affirme que l'équation $f(x)=0$ admet au moins une solution $c$ dans l'intervalle ouvert $]0\,;\,1[$.

**Étape 3 — Conclure.**
Une solution existe bien dans $]0\,;\,1[$. La réponse à la question posée est donc affirmative.

> **Conclusion.** La réponse est « oui » : $f(0)f(1)=-2<0$ et $f$ est continue sur $[0\,;\,1]$, donc $f(x)=0$ admet une solution dans $]0\,;\,1[$.`,
    r`**Étape 1 — Identifier les hypothèses du TVI.**
Le théorème des valeurs intermédiaires s'applique lorsque $f$ est continue sur le segment $[a\,;\,b]$ et lorsque le réel $k$ est compris entre $f(a)$ et $f(b)$. Les propositions A et B font donc partie des hypothèses.

**Étape 2 — Examiner la stricte monotonie.**
La stricte monotonie n'est pas nécessaire pour obtenir l'existence d'une solution : elle sert seulement à garantir l'unicité de cette solution. La proposition C n'est donc pas une hypothèse du TVI.

**Étape 3 — Examiner la dérivabilité.**
Le TVI ne demande aucune hypothèse de dérivabilité : une fonction continue peut ne pas être dérivable. La proposition D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue sur $[a\,;\,b]$ » et la proposition B : « $k$ est compris entre $f(a)$ et $f(b)$ ».`,
    r`**Étape 1 — Justifier la stricte monotonie.**
La fonction $f(x)=x^2$ est continue sur $[1\,;\,3]$. Pour $0\leq x<y$, on a $x^2<y^2$, donc $f$ est strictement croissante sur $[1\,;\,3]$.

**Étape 2 — Calculer les valeurs aux extrémités.**
On a $f(1)=1^2=1$ et $f(3)=3^2=9$. L'image de l'intervalle $[1\,;\,3]$ est donc l'intervalle fermé $[f(1)\,;\,f(3)]=[1\,;\,9]$.

**Étape 3 — Éliminer les autres propositions.**
L'image ne contient pas $0$ car le minimum est $1$, et elle dépasse $3$ car $f(3)=9$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $[1\,;\,9]$ ».`,
    r`**Étape 1 — Se ramener à une fonction auxiliaire.**
Posons $g(x)=x^3+x-1$. L'équation $x^3+x=1$ équivaut à $g(x)=0$ sur $[0\,;\,1]$. La fonction $g$ est continue sur $[0\,;\,1]$, et $g(0)=-1$, $g(1)=1$.

**Étape 2 — Prouver l'existence.**
On a $g(0)g(1)=(-1)\times1=-1<0$. Par le corollaire du TVI, l'équation $g(x)=0$ admet au moins une solution dans $]0\,;\,1[$.

**Étape 3 — Prouver l'unicité.**
La fonction $x\mapsto x^3$ et la fonction $x\mapsto x$ sont toutes deux strictement croissantes sur $[0\,;\,1]$. Leur somme, diminuée de la constante $1$, est donc strictement croissante. Ainsi $g$ ne peut prendre la valeur $0$ qu'une seule fois. Il y a exactement une solution, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Utiliser la bijection réciproque.**
La fonction $f(x)=x^2$ est continue et strictement croissante sur $[0\,;\,+\infty[$. Elle réalise donc une bijection de cet intervalle sur $[0\,;\,+\infty[$, et sa réciproque est la fonction racine carrée : $f^{-1}(y)=\sqrt{y}$ pour $y\geq0$.

**Étape 2 — Calculer la valeur demandée.**
On a $f^{-1}(9)=\sqrt{9}=3$. On vérifie que $3\geq0$ et que $f(3)=3^2=9$.

**Étape 3 — Conclure.**
L'unique antécédent de $9$ par $f$ sur $[0\,;\,+\infty[$ est donc $3$.

> **Conclusion.** La valeur demandée est $f^{-1}(9)=\boxed{3}$.`,
    r`**Étape 1 — Ce que garantit le TVI.**
La continuité de $f$ sur $[0\,;\,2]$ et les valeurs $f(0)=-1$, $f(2)=3$ assurent, par le TVI, l'existence d'au moins une solution à l'équation $f(x)=1$. En revanche, le théorème ne donne pas l'unicité sans hypothèse supplémentaire.

**Étape 2 — Construire un contre-exemple.**
On peut imaginer une fonction continue affine par morceaux passant par les points $(0\,;\,-1)$, $(1/2\,;\,2)$, $(1\,;\,0)$, $(3/2\,;\,2)$ et $(2\,;\,3)$. Elle est continue sur $[0\,;\,2]$ et prend la valeur $1$ plusieurs fois.

**Étape 3 — Conclure.**
Sans stricte monotonie, l'unicité n'est donc pas garantie. La réponse à la question posée est négative.

> **Conclusion.** La réponse est « non » : le TVI garantit l'existence d'une solution de $f(x)=1$ sur $[0\,;\,2]$, mais pas son unicité sans stricte monotonie.`,
    r`**Étape 1 — Vérifier A et B.**
Si $k$ est strictement compris entre $f(a)$ et $f(b)$, le TVI donne une solution dans l'intervalle ouvert $]a\,;\,b[$ : A est vraie. Si $f(a)f(b)<0$, alors $0$ est strictement compris entre $f(a)$ et $f(b)$, donc l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$ : B est vraie.

**Étape 2 — Vérifier C.**
L'existence est donnée par le TVI. La stricte monotonie assure de plus l'unicité : deux solutions distinctes donneraient la même valeur $k$ pour $f$, ce qui contredirait la stricte monotonie. C est vraie.

**Étape 3 — Réfuter D.**
Le TVI ne fait intervenir que la continuité de $f$. Il ne permet absolument pas de conclure que $f$ est dérivable sur $[a\,;\,b]$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$ et $k$ est strictement compris entre $f(a)$ et $f(b)$, alors il existe $c\in\,]a\,;\,b[$ tel que $f(c)=k$. », la proposition B : « Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. » et la proposition C : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors l'équation $f(x)=k$ a une unique solution dans $[a\,;\,b]$ pour tout $k$ compris entre $f(a)$ et $f(b)$. ».`,
    r`**Étape 1 — Utiliser la bijection réciproque.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$. Elle réalise donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Sa réciproque est la fonction racine cubique : $f^{-1}(y)=\sqrt[3]{y}$.

**Étape 2 — Résoudre l'équation.**
Pour trouver $f^{-1}(-8)$, on cherche l'unique réel $x$ tel que $x^3=-8$. Comme $(-2)^3=-8$, ce réel est $x=-2$.

**Étape 3 — Vérifier l'unicité.**
La stricte monotonie de la fonction cube assure que $-2$ est bien l'unique antécédent de $-8$. On a donc $f^{-1}(-8)=-2$.

> **Conclusion.** La valeur demandée est $f^{-1}(-8)=\boxed{-2}$.`,
    r`**Étape 1 — Étudier les variations et les valeurs.**
La fonction $f(x)=x^2-2$ est continue sur $[0\,;\,2]$. Pour $0\leq x<y$, on a $x^2<y^2$, donc $f$ est strictement croissante sur $[0\,;\,2]$. De plus, $f(1)=1-2=-1<0$ et $f(2)=4-2=2>0$.

**Étape 2 — Localiser la racine.**
Comme $f(1)<0$ et $f(2)>0$, le corollaire du TVI donne une solution de $f(x)=0$ dans $]1\,;\,2[$. La stricte monotonie de $f$ garantit que cette solution est unique dans $[0\,;\,2]$.

**Étape 3 — Conclure.**
L'unique solution de $x^2-2=0$ dans $[0\,;\,2]$ est donc comprise entre $1$ et $2$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « entre $1$ et $2$ ».`,
    r`**Étape 1 — Rappeler la formule de la dichotomie.**
Si $f$ est continue sur $[a\,;\,b]$ avec $f(a)f(b)<0$, chaque étape divise la longueur de l'intervalle par $2$. Après $n$ étapes, l'intervalle restant a pour longueur $\dfrac{b-a}{2^n}$.

**Étape 2 — Appliquer avec les données.**
Ici $a=0$, $b=4$ et $n=3$. La longueur obtenue vaut donc $\dfrac{4-0}{2^3}=\dfrac{4}{8}=0{,}5$.

**Étape 3 — Conclure.**
L'intervalle encadrant la racine après trois dichotomies a pour longueur $0{,}5$. Les milieux successifs permettent d'approcher la racine avec une précision croissante.

> **Conclusion.** La longueur demandée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Examiner les valeurs aux bornes.**
Pour $f(x)=x^2+1$ sur $[-1\,;\,1]$, on a $f(-1)=1+1=2$ et $f(1)=1+1=2$. Les deux valeurs aux bornes sont égales à $2$, et le nombre $3$ n'est pas compris entre $f(-1)$ et $f(1)$ : le TVI ne s'applique pas.

**Étape 2 — Résoudre directement l'équation.**
L'équation $x^2+1=3$ équivaut à $x^2=2$, donc $x=\sqrt2$ ou $x=-\sqrt2$. Or $\sqrt2\approx1{,}41>1$ et $-\sqrt2<-1$ : aucune de ces solutions n'appartient à $[-1\,;\,1]$.

**Étape 3 — Conclure.**
L'équation $f(x)=3$ n'admet donc aucune solution dans $[-1\,;\,1]$. La réponse est négative.

> **Conclusion.** La réponse est « non » : $x^2+1=3$ donne $x=\pm\sqrt2$, qui n'appartiennent pas à $[-1\,;\,1]$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est continue et strictement monotone sur un intervalle $I$, le théorème de la bijection assure que $f$ réalise une bijection de $I$ sur $f(I)$ : A est vraie. La fonction réciproque $f^{-1}$ est alors continue et strictement monotone de même sens que $f$ : B est vraie.

**Étape 2 — Vérifier C.**
L'image d'un intervalle par une fonction continue est toujours un intervalle. C'est une conséquence du théorème des valeurs intermédiaires. C est vraie.

**Étape 3 — Réfuter D.**
La fonction $x\mapsto x^2$ n'est pas injective sur $\mathbb{R}$ : par exemple $f(-1)=f(1)=1$ avec $-1\neq1$. Elle ne peut donc pas être une bijection de $\mathbb{R}$ sur $[0\,;\,+\infty[$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur $f(I)$. », la proposition B : « Si $f$ est continue et strictement croissante sur $I$, alors $f^{-1}$ est continue et strictement croissante sur $f(I)$. » et la proposition C : « L'image d'un intervalle par une fonction continue est un intervalle. ».`,
    r`**Étape 1 — Utiliser la racine cubique.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$. Elle réalise donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : toute équation $x^3=k$ admet une unique solution réelle, à savoir $x=\sqrt[3]{k}$.

**Étape 2 — Résoudre l'équation.**
Ici $k=-8$. On remarque que $(-2)^3=-8$, donc $x=-2$ est solution. Comme la fonction cube est strictement croissante, c'est la seule solution réelle de l'équation.

**Étape 3 — Conclure.**
L'équation $x^3=-8$ admet bien une unique solution réelle, qui est $-2$. La réponse à la question posée est affirmative.

> **Conclusion.** La réponse est « oui » : l'équation $x^3=-8$ admet l'unique solution réelle $x=-2$.`,
    r`**Étape 1 — Traduire la condition de point fixe.**
Un point fixe de $f$ est un réel $x$ tel que $f(x)=x$. Ici, cela donne $\dfrac{x+1}{2}=x$, soit $x+1=2x$ après multiplication par $2$.

**Étape 2 — Résoudre l'équation.**
De $x+1=2x$ on tire $x=1$. On vérifie que $1\in[0\,;\,1]$ et que $f(1)=\dfrac{1+1}{2}=1$.

**Étape 3 — Vérifier l'existence et l'unicité.**
La fonction $f$ est continue sur $[0\,;\,1]$ et $f([0\,;\,1])=[1/2\,;\,1]\subset[0\,;\,1]$, donc le théorème du point fixe s'applique. L'équation $f(x)-x=0$ est du premier degré, donc sa solution $x=1$ est unique. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Rappeler la majoration de l'erreur.**
Après $n$ étapes de dichotomie sur $[a\,;\,b]$, le milieu $m_n$ de l'intervalle restant vérifie $|\alpha-m_n|\leq\dfrac{b-a}{2^{n+1}}$, où $\alpha$ est la racine encadrée.

**Étape 2 — Appliquer les valeurs.**
Ici $a=0$, $b=1$ et $n=4$. La borne supérieure théorique vaut donc $\dfrac{1-0}{2^{4+1}}=\dfrac{1}{2^5}=\dfrac{1}{32}=0{,}03125$.

**Étape 3 — Conclure.**
La distance entre la racine et le quatrième milieu est donc majorée par $0{,}03125$. Cette borne diminue de moitié à chaque nouvelle étape.

> **Conclusion.** La borne supérieure demandée est $\boxed{0{,}03125}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour tous réels $x$ et $y$ dans $[0\,;\,2]$, on a $f(x)-f(y)=\left(\dfrac{x}{2}+1\right)-\left(\dfrac{y}{2}+1\right)=\dfrac{x-y}{2}$.

**Étape 2 — Majorer la valeur absolue.**
En passant à la valeur absolue, on obtient $|f(x)-f(y)|=\dfrac{1}{2}|x-y|$. Cette égalité implique en particulier l'inégalité demandée $|f(x)-f(y)|\leq\dfrac{1}{2}|x-y|$.

**Étape 3 — Conclure.**
La fonction $f$ vérifie bien la propriété pour tous $x$ et $y$ dans $[0\,;\,2]$. De plus, $f$ envoie $[0\,;\,2]$ sur $[1\,;\,2]\subset[0\,;\,2]$ : c'est une application contractante de rapport $\dfrac{1}{2}$.

> **Conclusion.** La réponse est « oui » : $|f(x)-f(y)|=\dfrac{1}{2}|x-y|\leq\dfrac{1}{2}|x-y|$ pour tous $x$ et $y$ dans $[0\,;\,2]$.`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0\,;\,1]$, la longueur initiale vaut $1$. Chaque étape divise la longueur par $2$, donc après $n$ étapes la longueur est $\dfrac{1}{2^n}$ : A est vraie. Pour B, posons $g(x)=f(x)-x$. La fonction $g$ est continue sur $[a\,;\,b]$, avec $g(a)=f(a)-a\geq0$ et $g(b)=f(b)-b\leq0$. Le TVI appliqué à $g$ fournit un réel $c$ tel que $g(c)=0$, donc $f(c)=c$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $c$ et $d$ sont deux points fixes de $f$, alors $|c-d|=|f(c)-f(d)|\leq k|c-d|$. Comme $0\leq k<1$, on a $1-k>0$, donc $(1-k)|c-d|\leq0$, ce qui impose $c=d$. Le point fixe est unique : C est vraie.

**Étape 3 — Réfuter D.**
La méthode de dichotomie construit des intervalles emboîtés qui encadrent la racine et donnent des valeurs approchées. Elle ne fournit pas la valeur exacte de la racine en un nombre fini d'étapes, sauf cas particulier. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[0\,;\,1]$ avec $f(0)f(1)<0$, après $n$ étapes de dichotomie, l'intervalle restant a pour longueur $\dfrac{1}{2^n}$. », la proposition B : « Si $f:[a\,;\,b]\to[a\,;\,b]$ est continue, alors $f$ admet au moins un point fixe dans $[a\,;\,b]$. » et la proposition C : « Si $|f(x)-f(y)|\leq k|x-y|$ avec $0\leq k<1$, alors le point fixe est unique. ».`,
    r`**Étape 1 — Vérifier A et C.**
La fonction $f(x)=x^3$ est continue et strictement croissante sur $\mathbb{R}$. Elle est de plus impaire et tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$ : elle réalise donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. A est vraie. Sa bijection réciproque est la fonction racine cubique $x\mapsto\sqrt[3]{x}$, qui est continue et strictement croissante sur $\mathbb{R}$. C est vraie.

**Étape 2 — Réfuter B.**
La fonction $x\mapsto x^2$ n'est pas strictement croissante sur $\mathbb{R}$ : elle est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$. Par exemple, $-2< -1$ mais $(-2)^2>(-1)^2$. B est fausse.

**Étape 3 — Réfuter D.**
La continuité n'entraîne pas la stricte monotonie. La fonction $x\mapsto x^2$ est continue sur $[-1\,;\,1]$ mais elle n'y est pas strictement monotone, puisqu'elle décroît puis croît. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=x^3$ est une bijection continue de $\mathbb{R}$ sur $\mathbb{R}$. » et la proposition C : « La fonction réciproque de $x\mapsto x^3$ est $x\mapsto\sqrt[3]{x}$. ».`,
  ],
  "tle-continuite-p11-s9": [
    r`**Étape 1 — Étudier les limites latérales en 0.**
Quand $x\to0^+$, on a $x>0$ et $\dfrac{1}{x}\to+\infty$. Quand $x\to0^-$, on a $x<0$ et $\dfrac{1}{x}\to-\infty$. Les limites à gauche et à droite sont différentes.

**Étape 2 — Conclure sur la limite en 0.**
La limite bilatérale $\lim_{x\to0}\dfrac{1}{x}$ n'existe donc pas, ni comme limite finie, ni comme limite infinie. Les propositions A, C et D sont fausses.

**Étape 3 — Justifier la bonne réponse.**
La seule écriture correcte est la limite à droite : pour tout $M>0$, si $0<x<\dfrac{1}{M}$, alors $\dfrac{1}{x}>M$. Donc $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$ ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $x\neq0$, on peut écrire $\dfrac{3x^2+1}{x^2}=\dfrac{x^2\left(3+\dfrac{1}{x^2}\right)}{x^2}=3+\dfrac{1}{x^2}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, on a $\dfrac{1}{x^2}\to0$. Par somme des limites, $3+\dfrac{1}{x^2}\to3+0=3$. La limite cherchée vaut donc $3$.

**Étape 3 — Éviter l'erreur.**
Il ne faut pas écrire $\dfrac{\infty}{\infty}=1$ : la limite n'est pas $1$, car les coefficients dominants sont $3$ au numérateur et $1$ au dénominateur. Le résultat correct est $3$.

> **Conclusion.** La valeur de la limite est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les limites à gauche et à droite.**
Quand $x\to0^+$, on a $\dfrac{1}{x}\to+\infty$. Quand $x\to0^-$, on a $\dfrac{1}{x}\to-\infty$. Les deux limites latérales sont différentes.

**Étape 2 — Appliquer la définition de la limite.**
Pour que $\lim_{x\to0}\dfrac{1}{x}$ existe, il faudrait que les limites à gauche et à droite soient égales, finies ou infinies avec le même signe. Ce n'est pas le cas ici.

**Étape 3 — Conclure.**
La limite en $0$ n'existe pas : il est donc faux d'écrire $\lim_{x\to0}\dfrac{1}{x}=+\infty$. Seule la limite à droite vaut $+\infty$.

> **Conclusion.** La réponse est « non » : $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$ mais $\lim_{x\to0^-}\dfrac{1}{x}=-\infty$, donc $\lim_{x\to0}\dfrac{1}{x}$ n'existe pas.`,
    r`**Étape 1 — Vérifier les deux premières écritures.**
Quand $x\to+\infty$, on a $\lim_{x\to+\infty}\dfrac{1}{x}=0$ : la proposition A est correcte. Quand $x\to0^+$, on a $x>0$ et $\dfrac{1}{x}\to+\infty$ : la proposition B est correcte.

**Étape 2 — Réfuter la troisième écriture.**
En $0$, la limite à gauche de $\dfrac{1}{x}$ vaut $-\infty$ et sa limite à droite vaut $+\infty$. Les limites latérales diffèrent : $\lim_{x\to0}\dfrac{1}{x}$ n'existe pas. La proposition C est incorrecte.

**Étape 3 — Réfuter la quatrième écriture.**
L'expression $+\infty-\infty$ est une forme indéterminée : elle n'est pas égale à $0$ et n'a pas de valeur fixée. La proposition D est incorrecte. Les écritures correctes sont A et B.

> **Conclusion.** Les écritures correctes sont la proposition A : « $\lim_{x\to+\infty}\dfrac{1}{x}=0$ » et la proposition B : « $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$ ».`,
    r`**Étape 1 — Simplifier la fraction.**
Pour $x\neq0$, on peut écrire $\dfrac{2x+1}{x}=\dfrac{2x}{x}+\dfrac{1}{x}=2+\dfrac{1}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac{1}{x}\to0$. Par somme des limites, $\lim_{x\to+\infty}\dfrac{2x+1}{x}=2+0=2$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $0$, ni $1$, ni $+\infty$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Quand $x\to+\infty$, $\dfrac{1}{x}\to0$ : A est vraie. Quand $x\to0^+$, $x$ est positif et tend vers $0$, donc $\dfrac{1}{x}\to+\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $x\neq0$, $\dfrac{x^2+1}{x^2}=1+\dfrac{1}{x^2}$. Quand $x\to+\infty$, $\dfrac{1}{x^2}\to0$, donc le quotient tend vers $1$ : C est vraie.

**Étape 3 — Réfuter D.**
À gauche de $0$, $\dfrac{1}{x}\to-\infty$, tandis qu'à droite, $\dfrac{1}{x}\to+\infty$. Les limites latérales sont différentes, donc $\lim_{x\to0}\dfrac{1}{x}$ n'existe pas et ne vaut pas $+\infty$. L'écriture D est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to0}\dfrac{1}{x}=+\infty$ ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $x\neq0$, on factorise $x^3$ au numérateur et au dénominateur : $\dfrac{5x^3+2x}{x^3-1}=\dfrac{x^3\left(5+\dfrac{2}{x^2}\right)}{x^3\left(1-\dfrac{1}{x^3}\right)}=\dfrac{5+\dfrac{2}{x^2}}{1-\dfrac{1}{x^3}}$.

**Étape 2 — Calculer la limite.**
Quand $x\to+\infty$, $\dfrac{2}{x^2}\to0$ et $\dfrac{1}{x^3}\to0$. Le quotient tend donc vers $\dfrac{5+0}{1-0}=5$.

**Étape 3 — Éviter l'erreur.**
On n'écrit pas $\dfrac{\infty}{\infty}=1$ : la limite est le rapport des coefficients dominants, soit $5$. La valeur trouvée est bien $5$.

> **Conclusion.** La valeur de la limite est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand une fonction tend vers $0$ et qu'une autre tend vers l'infini, leur produit ne se calcule pas par une règle automatique : la forme $0\times\infty$ est indéterminée. L'écriture $0\times\infty=0$ est donc incorrecte.

**Étape 2 — Donner un contre-exemple.**
Pour $x>0$, considérons $x$ et $\dfrac{1}{x}$. Quand $x\to0^+$, on a $x\to0$ et $\dfrac{1}{x}\to+\infty$, pourtant leur produit vérifie $x\times\dfrac{1}{x}=1$, qui tend vers $1$ et non vers $0$.

**Étape 3 — Conclure.**
Le résultat d'un produit de ce type dépend des fonctions en présence : il faut transformer l'expression pour lever l'indétermination. La réponse à la question est négative.

> **Conclusion.** La réponse est « non » : $0\times\infty$ est une forme indéterminée, comme le montre $x\times\dfrac{1}{x}=1$ quand $x\to0^+$.`,
    r`**Étape 1 — Vérifier A et C.**
Une forme indéterminée comme $0\times\infty$ ne donne aucune conclusion immédiate : il faut transformer l'expression. A est vraie. Pour lever une indétermination en $+\infty$, on peut factoriser par le terme dominant, au numérateur comme au dénominateur. C est vraie.

**Étape 2 — Réfuter B.**
L'égalité $\dfrac{\infty}{\infty}=1$ est fausse : tout dépend des fonctions. Par exemple, $\dfrac{2x}{x}=2$ alors que $\dfrac{x^2}{x}=x\to+\infty$. Le quotient de deux quantités infinies peut tendre vers un réel quelconque, vers $+\infty$ ou ne pas avoir de limite. B est fausse.

**Étape 3 — Réfuter D.**
L'expression $+\infty-\infty$ est une forme indéterminée et ne vaut pas $0$ en général. Par exemple, $x^2-x\to+\infty$ quand $x\to+\infty$, alors que $x-x=0$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une forme indéterminée $0\times\infty$ ne permet pas de conclure directement. » et la proposition C : « Pour lever une indétermination, on peut factoriser par le terme dominant. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on a $\sqrt{x^2+1}-x=\dfrac{(\sqrt{x^2+1}-x)(\sqrt{x^2+1}+x)}{\sqrt{x^2+1}+x}=\dfrac{x^2+1-x^2}{\sqrt{x^2+1}+x}=\dfrac{1}{\sqrt{x^2+1}+x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\sqrt{x^2+1}\to+\infty$ et $x\to+\infty$, donc le dénominateur tend vers $+\infty$. Son inverse tend vers $0$. Ainsi la limite vaut $0$.

**Étape 3 — Éviter l'erreur de rédaction.**
Ce résultat ne s'obtient pas en écrivant $+\infty-\infty=0$, ce qui est faux. Il est prouvé par la transformation de l'expression en un quotient dont le dénominateur tend vers $+\infty$.

> **Conclusion.** La valeur de la limite est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition de la continuité.**
Par définition, $f$ est continue en $a$ si et seulement si $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$. L'égalité entre la limite et la valeur de la fonction en $a$ est donc exactement la condition de continuité.

**Étape 2 — Éliminer les autres affirmations.**
La limite en $a$ ne vaut pas toujours $f(a)$ : si $f$ n'est pas continue, elle peut être différente, ou ne pas exister. Si $f$ n'est pas définie en $a$, l'écriture $f(a)$ n'a aucun sens et une fonction n'admet pas nécessairement de limite en tout point, comme $\dfrac{1}{x}$ en $0$.

**Étape 3 — Conclure.**
La seule affirmation correcte est la première, qui est la définition même de la continuité. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ est définie en $a$ et $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\neq0$ et $1+x\geq0$, on a $\dfrac{\sqrt{1+x}-1}{x}=\dfrac{(\sqrt{1+x}-1)(\sqrt{1+x}+1)}{x(\sqrt{1+x}+1)}=\dfrac{1+x-1}{x(\sqrt{1+x}+1)}=\dfrac{x}{x(\sqrt{1+x}+1)}=\dfrac{1}{\sqrt{1+x}+1}$.

**Étape 2 — Calculer la limite.**
Quand $x\to0$, on a $\sqrt{1+x}\to1$, donc le dénominateur tend vers $1+1=2$. Ainsi $\lim_{x\to0}\dfrac{\sqrt{1+x}-1}{x}=\dfrac{1}{2}=0{,}5$.

**Étape 3 — Éviter l'erreur.**
On n'écrit pas $\dfrac{0}{0}=1$ : la forme $\dfrac{0}{0}$ est indéterminée. C'est la transformation de l'expression qui permet de trouver la limite $0{,}5$.

> **Conclusion.** La valeur de la limite est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Distinguer implication et équivalence.**
Avec l'hypothèse de continuité, le corollaire du TVI donne l'implication : si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. L'énoncé proposé parle d'équivalence, ce qui est déjà trop fort.

**Étape 2 — Réfuter la réciproque.**
Même avec la continuité, la réciproque est fausse. Sur $[-1\,;\,1]$, la fonction $f(x)=x^2$ admet la solution $0\in\,]-1\,;\,1[$ pour $f(x)=0$, mais $f(-1)f(1)=1\times1=1>0$. Une racine peut exister sans changement de signe aux bornes.

**Étape 3 — Conclure.**
Sans hypothèse de continuité, l'implication de départ tombe aussi : une fonction discontinue peut changer de signe sans s'annuler. L'équivalence annoncée est donc incorrecte.

> **Conclusion.** La réponse est « non » : $f(a)f(b)<0$ n'équivaut pas à l'existence d'une solution de $f(x)=0$, même lorsque $f$ est continue.`,
    r`**Étape 1 — Examiner A, B et C.**
L'écriture $\lim_{x\to0}\dfrac{1}{x}=+\infty$ est incorrecte car les limites à gauche et à droite valent respectivement $-\infty$ et $+\infty$ : la limite en $0$ n'existe pas. A est incorrecte. L'égalité $\dfrac{0}{0}=1$ est fausse car $\dfrac{0}{0}$ est une forme indéterminée. B est incorrecte. Enfin, l'affirmation C omet l'hypothèse de continuité : une fonction discontinue peut changer de signe sans s'annuler. C est incorrecte.

**Étape 2 — Examiner D.**
Quand $x\to+\infty$, on a $\dfrac{1}{x}\to0$. L'écriture D est donc correcte et ne fait pas partie des erreurs à repérer.

**Étape 3 — Conclure.**
Les écritures ou affirmations incorrectes sont A, B et C. La proposition D est la seule qui soit exacte.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0}\dfrac{1}{x}=+\infty$ », la proposition B : « $\dfrac{0}{0}=1$ » et la proposition C : « Si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$ sans hypothèse de continuité. ».`,
    r`**Étape 1 — Étudier le signe de x au carré.**
Pour tout réel $x\neq0$, on a $x^2>0$. Ainsi, $x^2$ tend vers $0$ par valeurs strictement positives, que $x$ tende vers $0$ par la droite ou par la gauche.

**Étape 2 — Calculer la limite de l'inverse.**
Quand $x\to0$, le quotient $\dfrac{1}{x^2}$ est positif et son dénominateur devient arbitrairement petit. Pour tout $M>0$, si $0<|x|<\dfrac{1}{\sqrt{M}}$, alors $x^2<\dfrac{1}{M}$ et donc $\dfrac{1}{x^2}>M$. Ainsi $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$.

**Étape 3 — Comparer avec l'inverse simple.**
Contrairement à $\dfrac{1}{x}$, les limites à gauche et à droite de $\dfrac{1}{x^2}$ sont toutes deux égales à $+\infty$. L'écriture proposée est donc correcte.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$ des deux côtés de $0$.`,
    r`**Étape 1 — Identifier la bonne affirmation.**
Le corollaire du TVI énonce que si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. C'est exactement la proposition B.

**Étape 2 — Réfuter A et C.**
La proposition A annonce une solution unique : c'est faux sans hypothèse de stricte monotonie, car une fonction continue peut s'annuler plusieurs fois. La proposition C affirme la réciproque : elle est fausse, car une fonction peut s'annuler sans changer de signe aux bornes, comme $x\mapsto x^2$ sur $[-1\,;\,1]$.

**Étape 3 — Réfuter D.**
La continuité n'est pas une conséquence du changement de signe : c'est une hypothèse indispensable pour appliquer le théorème. Sans elle, une fonction peut passer de valeurs négatives à des valeurs positives par un saut et ne jamais s'annuler.

> **Conclusion.** La bonne réponse est la proposition B : « Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on a $\sqrt{4x^2+x}-2x=\dfrac{(\sqrt{4x^2+x}-2x)(\sqrt{4x^2+x}+2x)}{\sqrt{4x^2+x}+2x}=\dfrac{4x^2+x-4x^2}{\sqrt{4x^2+x}+2x}=\dfrac{x}{\sqrt{4x^2+x}+2x}$.

**Étape 2 — Factoriser par x.**
Comme $x>0$, on divise numérateur et dénominateur par $x$ : l'expression devient $\dfrac{1}{\sqrt{4+\dfrac{1}{x}}+2}$. Quand $x\to+\infty$, $\dfrac{1}{x}\to0$, donc le quotient tend vers $\dfrac{1}{\sqrt4+2}=\dfrac{1}{4}=0{,}25$.

**Étape 3 — Éviter l'erreur.**
Il ne faut pas écrire $+\infty-\infty=0$ : la limite n'est pas $0$ mais $0{,}25$, et elle est obtenue par transformation de l'expression.

> **Conclusion.** La valeur de la limite est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Analyser le sens de l'équivalence.**
L'énoncé affirme deux implications réciproques. L'implication « $f(a)f(b)<0$ entraîne l'existence d'une solution » nécessite l'hypothèse de continuité de $f$ sur $[a\,;\,b]$ : sans elle, une fonction peut sauter de valeurs négatives à des valeurs positives sans s'annuler.

**Étape 2 — Réfuter la réciproque.**
Même avec la continuité, l'existence d'une solution n'entraîne pas $f(a)f(b)<0$. Sur $[-1\,;\,1]$, la fonction $f(x)=x^2$ admet la solution $0$ dans $]-1\,;\,1[$, mais $f(-1)f(1)=1>0$. La courbe touche l'axe sans changer de signe aux bornes.

**Étape 3 — Conclure.**
L'équivalence est donc fausse dans les deux sens si l'on omet la continuité, et sa réciproque reste fausse même avec la continuité. La réponse est négative.

> **Conclusion.** La réponse est « non » : l'équivalence $f(a)f(b)<0 \iff$ l'équation $f(x)=0$ admet une solution dans $]a\,;\,b[$ est fausse pour toute fonction $f$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est définie en $a$ et sa limite en $a$ égale sa valeur en $a$ : c'est la définition de la continuité en $a$. A est vraie. Une fonction peut avoir une limite en $a$ sans être continue en $a$ : par exemple, $f(x)=0$ pour $x\neq0$ et $f(0)=1$ admet la limite $0$ en $0$, différente de $f(0)$. B est vraie.

**Étape 2 — Vérifier C.**
Lorsqu'une limite se présente sous une forme indéterminée, les règles usuelles ne s'appliquent pas directement. Il faut transformer l'expression, par factorisation, expansion ou expression conjuguée, avant de conclure. C est vraie.

**Étape 3 — Réfuter D.**
Le fait que $\dfrac{1}{x^2}\to+\infty$ en $0$ ne permet pas de conclure pour $\dfrac{1}{x}$ : cette fonction n'a pas de limite en $0$ car ses limites à gauche et à droite diffèrent. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=f(a)$, alors $f$ est continue en $a$. », la proposition B : « Si $f$ n'est pas continue en $a$, la limite $\lim_{x\to a}f(x)$ peut néanmoins exister. » et la proposition C : « Face à une forme indéterminée, il faut transformer l'expression avant de conclure. ».`,
    r`**Étape 1 — Vérifier A et B.**
La limite $\lim_{x\to0^+}x\ln x=0$ est une croissance comparée de référence. Elle se démontre en transformant l'expression, par exemple avec $t=-\ln x$, et non en écrivant $0\times(-\infty)=0$, qui est une forme indéterminée. A est vraie. Pour $\dfrac{1}{x^2}$, le dénominateur $x^2$ tend vers $0$ par valeurs positives des deux côtés de $0$, donc $\dfrac{1}{x^2}\to+\infty$ : l'écriture B est correcte.

**Étape 2 — Réfuter C.**
Pour $\dfrac{1}{x}$, la limite à droite en $0$ vaut $+\infty$ mais la limite à gauche vaut $-\infty$. La limite en $0$ n'existe pas : l'écriture C est incorrecte.

**Étape 3 — Vérifier D.**
La continuité et le changement de signe garantissent l'existence d'au moins une solution, pas l'unicité. Sur $[0\,;\,1]$, la fonction $f(x)=\left(x-\dfrac14\right)\left(x-\dfrac12\right)\left(x-\dfrac34\right)$ est continue, vérifie $f(0)<0$ et $f(1)>0$, et admet trois solutions dans $]0\,;\,1[$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^+}x\ln x=0$ s'obtient par croissance comparée et non en écrivant $0\times(-\infty)=0$. », la proposition B : « L'écriture $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$ est correcte. » et la proposition D : « Si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b)<0$, l'équation $f(x)=0$ peut avoir plusieurs solutions dans $]a\,;\,b[$. ».`,
  ],
};
