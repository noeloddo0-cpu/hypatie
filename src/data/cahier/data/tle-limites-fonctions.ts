import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-limites-fonctions (Limites de fonctions). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-continuite-p0-s0": [
    { title: r`Limite de $\frac1x$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac1x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $3+\frac1x$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(3+\frac1x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Théorème des valeurs intermédiaires`, prompt: r`Vrai ou faux : si $f$ est continue sur $[0\,;\,1]$, alors pour tout réel $k$ compris entre $f(0)$ et $f(1)$, l'équation $f(x)=k$ admet au moins une solution dans $[0\,;\,1]$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite d'un polynôme en $2$`, prompt: r`Que vaut $\lim_{x\to2}(x^2+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Discontinuités de la partie entière`, prompt: r`La fonction partie entière $E$ n'est pas continue en :`, type: "qcm", options: [r`aucun point`, r`$0$ seulement`, r`les réels strictement positifs`, r`tout entier relatif`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $\frac{x+1}{x-1}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{x+1}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Continuité de la fonction inverse`, prompt: r`La fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac1x$ :`, type: "qcm", options: [r`n'est pas continue sur $\mathbb{R}^*$`, r`est continue sur $\mathbb{R}^*$`, r`est continue en $0$`, r`est définie en $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\sin\frac1x$ en $0$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\sin\frac1x$ n'a pas de limite en $0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Limite de $\frac{x^2-x}{x^2+1}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{x^2-x}{x^2+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Lien entre continuité et dérivabilité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Une fonction continue sur un intervalle est dérivable sur cet intervalle.`, r`Toute fonction dérivable est continue.`, r`La fonction valeur absolue est continue en $0$.`, r`La fonction partie entière est continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{x^2-1}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2-1}{x-1}$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Fonction non continue en $0$`, prompt: r`Laquelle de ces fonctions n'est pas continue en $0$ ?`, type: "qcm", options: [r`$x^2$`, r`$|x|$`, r`$\frac1x$`, r`$\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Changement de signe et solution`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Limite de $\frac{x+3}{2x+1}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{x+3}{2x+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Continuité en un point et limite`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$.`, r`La limite en $a$ dépend toujours de la valeur de $f(a)$.`, r`Si $\lim_{x\to a}f(x)$ existe, alors $f$ est forcément définie en $a$.`, r`La fonction $x\mapsto x^2$ est continue en tout réel.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Limite de $\sqrt{x^2+x}-x$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Prolongement par continuité en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{x^2-4}{x-2}$. Pour prolonger $f$ par continuité en $2$, il faut poser $f(2)$ égal à :`, type: "qcm", options: [r`$0$`, r`$2$`, r`$4$`, r`$-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Limite de la partie entière en $0$`, prompt: r`Vrai ou faux : la fonction partie entière $E$ vérifie $\lim_{x\to0}E(x)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limite de $\sqrt{x+1}-\sqrt{x}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt{x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Propriétés des fonctions continues sur un segment`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$, alors l'image de $[a\,;\,b]$ par $f$ est un intervalle.`, r`Toute fonction continue sur $[a\,;\,b]$ est bornée sur $[a\,;\,b]$.`, r`Si $f$ n'est pas continue sur $[a\,;\,b]$, l'image de $[a\,;\,b]$ par $f$ n'est jamais un intervalle.`, r`Le théorème des valeurs intermédiaires donne l'existence d'une solution mais pas son unicité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p1-s0": [
    { title: r`Écriture quantifiée d'une limite finie`, prompt: r`Pour montrer que $\lim_{x\to a}f(x)=L$, on démontre que :`, type: "qcm", options: [r`$0<|x-a|<\delta\implies|f(x)-L|<\varepsilon$`, r`$|x-a|<\delta\implies|f(x)-L|<\varepsilon$`, r`$0<|x-a|<\varepsilon\implies|f(x)-L|<\delta$`, r`$|x-a|<\varepsilon\implies|f(x)-L|<\delta$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $2x+1$ en $3$`, prompt: r`Que vaut $\lim_{x\to3}(2x+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`La valeur en $a$ est-elle nécessaire ?`, prompt: r`Vrai ou faux : dans la définition de $\lim_{x\to a}f(x)=L$, il faut nécessairement que $f$ soit définie en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Limite de $x^2+2x$ en $1$`, prompt: r`Que vaut $\lim_{x\to1}(x^2+2x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ce dont dépend la limite en $a$`, prompt: r`La limite en $a$ d'une fonction $f$ dépend :`, type: "qcm", options: [r`de la valeur de $f(a)$`, r`de la dérivée de $f$ en $a$`, r`du comportement de $f$ au voisinage de $a$`, r`de la valeur de $f(a)$ et de la dérivée de $f$ en $a$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $3x-2$ en $2$`, prompt: r`Que vaut $\lim_{x\to2}(3x-2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Ordre des quantificateurs`, prompt: r`Dans la définition de $\lim_{x\to a}f(x)=L$, quelle affirmation traduit correctement l'ordre des quantificateurs ?`, type: "qcm", options: [r`il existe $\varepsilon>0$ tel que pour tout $\delta>0$, $|f(x)-L|<\varepsilon$`, r`pour tout $\delta>0$, il existe $\varepsilon>0$ tel que $|f(x)-L|<\varepsilon$`, r`pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies|f(x)-L|<\varepsilon$`, r`il suffit de vérifier la propriété pour un seul $\varepsilon>0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite différente de la valeur en $1$`, prompt: r`Vrai ou faux : si $f(1)=5$ et $\lim_{x\to1}f(x)=2$, alors $f$ n'est pas continue en $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Majoration de $|x+2|$ au voisinage de $2$`, prompt: r`Soit $f(x)=x^2$. On écrit $|f(x)-4|=|x-2|\,|x+2|$. Si $|x-2|<1$, par quel nombre $|x+2|$ est-il majoré ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Limite et valeur de $f$ en $a$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\lim_{x\to a}f(x)=f(a)$ dès que $f$ est définie en $a$`, r`La limite en $a$ ne dépend pas de la valeur de $f(a)$.`, r`Si $f$ n'est pas définie en $a$, la limite en $a$ peut tout de même exister.`, r`Si $\lim_{x\to a}f(x)=L$, alors $f(a)=L$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Calcul de $\delta$ pour $x^2$ en $2$`, prompt: r`Soit $f(x)=x^2$ et $\varepsilon=0{,}5$. On pose $\delta=\min\left(1\,;\,\frac{\varepsilon}{5}\right)$. Que vaut $\delta$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Limite de $\frac{x^2-9}{x-3}$ en $3$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\frac{x^2-9}{x-3}$. Que vaut $\lim_{x\to3}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$3$`, r`$6$`, r`n'existe pas`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Fonction définie en $a$ et limite`, prompt: r`Vrai ou faux : toute fonction définie en un réel $a$ admet une limite finie en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite de $\frac{x^3-8}{x-2}$ en $2$`, prompt: r`Que vaut $\lim_{x\to2}\frac{x^3-8}{x-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Propriétés de la limite finie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a}(f(x)-L)=0$.`, r`Si $\lim_{x\to a}f(x)=L$, alors pour $x$ assez proche de $a$, $f(x)$ appartient à tout intervalle ouvert contenant $L$.`, r`La limite en $a$ dépend de la valeur de $f(a)$.`, r`Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$, alors $f$ et $g$ ont la même limite en $a$ lorsqu'elles en admettent une.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite de $\frac{x^3-2x^2+3x-6}{x-2}$ en $2$`, prompt: r`Que vaut $\lim_{x\to2}\frac{x^3-2x^2+3x-6}{x-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Choix de $\delta$ pour $x^2-4$`, prompt: r`Soit $f(x)=x^2-4$ et $\varepsilon=0{,}1$. On sait que $|f(x)-4|=|x-2|\,|x+2|$ et que $|x+2|<5$ dès que $|x-2|<1$. En posant $\delta=\min\left(1\,;\,\frac{\varepsilon}{5}\right)$, que vaut $\delta$ ?`, type: "qcm", options: [r`$0{,}01$`, r`$0{,}02$`, r`$0{,}2$`, r`$0{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Limite finie et continuité`, prompt: r`Vrai ou faux : si $f$ est définie sur $\mathbb{R}$ et si $\lim_{x\to a}f(x)=L$, alors $f$ est continue en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Plus grand $\delta$ pour $\sqrt{x}$ en $4$`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$. Pour $\varepsilon=0{,}1$, quel est le plus grand réel $\delta>0$ tel que $0<|x-4|<\delta$ implique $|\sqrt{x}-2|<0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.39 }, difficulty: 6 },
    { title: r`Quantificateurs et signe de la limite`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Dans la définition d'une limite, $\delta$ dépend de $\varepsilon$.`, r`La limite en $a$ dépend de la valeur de $f(a)$.`, r`Si $\lim_{x\to a}f(x)=L$ avec $L<0$, alors $f(x)<0$ pour $x$ assez proche de $a$.`, r`Si $f$ n'est pas définie en $a$, elle n'a pas de limite en $a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p1-s1": [
    { title: r`Écriture quantifiée d'une limite égale à $+\infty$`, prompt: r`Pour montrer que $\lim_{x\to a}f(x)=+\infty$, on démontre que :`, type: "qcm", options: [r`$\exists M>0,\ \forall\delta>0,\ 0<|x-a|<\delta\implies f(x)>M$`, r`$\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)>M$`, r`$\forall\delta>0,\ \exists M>0,\ 0<|x-a|<\delta\implies f(x)>M$`, r`$\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)<M$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Seuil $\delta$ pour $\frac{1}{(x-4)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{4\}$ par $f(x)=\frac{1}{(x-4)^2}$. Quel est le plus grand réel $\delta>0$ tel que $0<|x-4|<\delta$ implique $f(x)>100$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Nature de la notation $+\infty$`, prompt: r`Vrai ou faux : la notation $+\infty$ désigne un nombre réel. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Seuil $\delta$ pour $\frac{2}{(x-1)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{2}{(x-1)^2}$. Pour $M=50$, quel est le plus grand réel $\delta>0$ tel que $0<|x-1|<\delta$ implique $f(x)>M$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r` Fonction qui tend vers $-\infty$ en $2$`, prompt: r`Quelle fonction tend vers $-\infty$ lorsque $x$ tend vers $2$ ?`, type: "qcm", options: [r`$f(x)=\frac{1}{(x-2)^2}$`, r`$f(x)=\frac{1}{x-2}$`, r`$f(x)=-\frac{1}{(x-2)^2}$`, r`$f(x)=-\frac{1}{x-2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Définition de la limite égale à $-\infty$`, prompt: r`Quelle écriture traduit $\lim_{x\to a}f(x)=-\infty$ ?`, type: "qcm", options: [r`$\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)<-M$`, r`$\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)>-M$`, r`$\exists M>0,\ \forall\delta>0,\ 0<|x-a|<\delta\implies f(x)<-M$`, r`$\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies |f(x)|>M$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Seuil $\delta$ pour $\frac{3}{(x+1)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{-1\}$ par $f(x)=\frac{3}{(x+1)^2}$. Pour $M=75$, quel est le plus grand réel $\delta>0$ tel que $0<|x+1|<\delta$ implique $f(x)>75$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Limite infinie et limite finie`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=+\infty$, alors $f$ admet une limite finie en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Seuil $\delta$ pour $-\frac{5}{(x+2)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{-2\}$ par $f(x)=\frac{-5}{(x+2)^2}$. Pour $M=20$, quel est le plus grand réel $\delta>0$ tel que $0<|x+2|<\delta$ implique $f(x)<-20$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Interpréter une limite infinie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$+\infty$ et $-\infty$ sont des nombres réels.`, r`Dire que $\lim_{x\to a}f(x)=+\infty$ signifie que $f(x)$ devient arbitrairement grand pour $x$ assez proche de $a$.`, r`Il suffit que $f(x)>1$ pour tout $x\ne a$ pour conclure que $\lim_{x\to a}f(x)=+\infty$.`, r`Si $\lim_{x\to a}f(x)=-\infty$, alors $f(x)<0$ pour $x$ assez proche de $a$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Limite de $\frac{x+1}{(x-1)^2}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x+1}{(x-1)^2}$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Seuil $\delta$ pour $-\frac{2}{(x-3)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\frac{-2}{(x-3)^2}$. Pour $M=32$, quel est le plus grand réel $\delta>0$ tel que $0<|x-3|<\delta$ implique $f(x)<-32$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Limite de $\frac{3}{x-2}$ en $2$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{3}{x-2}$ admet une limite égale à $+\infty$ en $2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Seuil $\delta$ pour $\frac{4}{x^2-6x+9}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\frac{4}{x^2-6x+9}$. Quel est le plus grand réel $\delta>0$ tel que $0<|x-3|<\delta$ implique $f(x)>100$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Conséquences d'une limite infinie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=+\infty$, alors $f(x)>0$ pour $x$ assez proche de $a$.`, r`Si $\lim_{x\to a}f(x)=-\infty$, alors $f(x)<0$ pour $x$ assez proche de $a$.`, r`Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ est nécessairement définie en $a$.`, r`Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ prend des valeurs aussi grandes que l'on veut pour $x$ assez proche de $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite de $\frac{x-1}{x^2-2x+1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x-1}{x^2-2x+1}$. Que peut-on dire de $\lim_{x\to1}f(x)$ ?`, type: "qcm", options: [r`Elle vaut $-\infty$.`, r`Elle vaut $+\infty$.`, r`Elle vaut $0$.`, r`Elle n'existe pas (ni finie, ni égale à $+\infty$ ou $-\infty$).`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Seuil $\delta$ pour $\frac{1}{(x-1)^2}$ et $M=10^6$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{1}{(x-1)^2}$. Pour $M=10^6$, quel est le plus grand réel $\delta>0$ tel que $0<|x-1|<\delta$ implique $f(x)>10^6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.001 }, difficulty: 5 },
    { title: r`Différence de deux limites infinies`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{x\to a}g(x)=+\infty$, alors $\lim_{x\to a}(f(x)-g(x))=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limite de l'inverse de $\frac{3}{(x-2)^2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{3}{(x-2)^2}$. Que vaut $\lim_{x\to2}\frac{1}{f(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Opérations et limites infinies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=+\infty$ et si $g(x)\ge f(x)$ au voisinage de $a$, alors $\lim_{x\to a}g(x)=+\infty$.`, r`Si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}(f(x)+g(x))=0$.`, r`Si $\lim_{x\to a}f(x)=-\infty$, alors $\lim_{x\to a}(-f(x))=+\infty$.`, r`Si $\lim_{x\to a}f(x)=0$, alors $\lim_{x\to a}\frac{1}{f(x)}=+\infty$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p1-s2": [
    { title: r`Unicite de la limite finie`, prompt: r`Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors :`, type: "qcm", options: [r`$L\le L'$`, r`$L=L'$`, r`$L\ne L'$`, r`$L=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de limites finies possibles`, prompt: r`Si une fonction $f$ admet une limite finie $\lim_{x\to a}f(x)$ en un réel $a$, combien de réels peuvent jouer le rôle de cette limite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unicité de la limite`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)$ existe et est finie, alors cette limite est unique. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $\frac{2x^2-2}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{2x^2-2}{x-1}$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inégalité triangulaire dans la preuve`, prompt: r`Soit $L$ et $L'$ deux réels distincts. Dans la démonstration de l'unicité de la limite, on pose $\varepsilon=\frac{|L-L'|}{3}$. Quelle inégalité obtient-on alors par l'inégalité triangulaire ?`, type: "qcm", options: [r`$|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon=\frac{2|L-L'|}{3}$`, r`$|L-L'|\le|L-f(x)|+|f(x)-L'|>2\varepsilon=\frac{2|L-L'|}{3}$`, r`$|L-L'|<|L-f(x)|-|f(x)-L'|<\varepsilon$`, r`$|L-L'|=2\varepsilon=\frac{2|L-L'|}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux limites finies différentes`, prompt: r`Une fonction $f$ admet deux limites finies différentes $L$ et $L'$ en $a$. Que peut-on en conclure ?`, type: "qcm", options: [r`C'est impossible : une limite finie est unique.`, r`$f$ n'est pas définie en $a$.`, r`$f$ est discontinue en $a$.`, r`$f$ admet aussi la limite $\frac{L+L'}{2}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $\varepsilon$ dans la preuve`, prompt: r`Soit $L=5$ et $L'=2$. Dans la preuve d'unicité de la limite, on pose $\varepsilon=\frac{|L-L'|}{3}$. Que vaut $\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Limites latérales différentes et limite en $a$`, prompt: r`Vrai ou faux : si les limites à gauche et à droite de $f$ en $a$ existent et sont différentes, alors $f$ admet une limite en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Limite de $\frac{x^2-4}{x-2}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{x^2-4}{x-2}$. Que vaut $\lim_{x\to2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reconnaître les conséquences de l'unicité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$.`, r`Si $\lim_{x\to a}f(x)=L$, alors nécessairement $L=f(a)$.`, r`Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$ et si $f$ et $g$ ont des limites en $a$, alors ces limites sont égales.`, r`Deux fonctions différentes ont toujours des limites différentes en $a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Fonction affine par morceaux en $0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{0\}$ par $f(x)=x$ si $x<0$ et $f(x)=x+2$ si $x>0$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ admet une limite finie en $0$ égale à $0$.`, r`$f$ admet une limite finie en $0$ égale à $2$.`, r`$f$ admet deux limites finies distinctes en $0$, qui sont $0$ et $2$.`, r`$f$ n'admet pas de limite en $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite de $\frac{x^3-1}{x-1}$ en $1$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^3-1}{x-1}$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Coïncidence au voisinage de $a$`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}g(x)=L'$ avec $L\ne L'$, alors il est possible que $f(x)=g(x)$ pour tout $x$ assez proche de $a$ avec $x\ne a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite de $\frac{x^2-5x+6}{x-2}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{x^2-5x+6}{x-2}$. Que vaut $\lim_{x\to2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Idées de la démonstration d'unicité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=L$, alors pour tout intervalle ouvert $I$ contenant $L$, on a $f(x)\in I$ pour $x$ assez proche de $a$.`, r`Une fonction peut avoir deux limites finies différentes en $a$ si elle n'est pas continue en $a$.`, r`L'unicité de la limite repose sur l'inégalité triangulaire.`, r`Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $|L-L'|$ peut être rendu arbitrairement petit, donc $L=L'$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Analyse d'une affirmation fausse sur $\frac{x^2-1}{x-1}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2-1}{x-1}$. Un élève affirme que $f$ admet en $1$ deux limites : $0$ et $2$. Quelle est la bonne analyse ?`, type: "qcm", options: [r`C'est exact, car $f(1)$ n'est pas définie.`, r`C'est exact, car $f(x)=x+1$ pour $x\ne1$.`, r`C'est faux : $f(x)=x+1$ pour $x\ne1$, donc l'unique limite est $2$.`, r`C'est faux : $f$ n'a pas de limite en $1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\frac{x^3-8}{x^2-4}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{-2\,;\,2\}$ par $f(x)=\frac{x^3-8}{x^2-4}$. Que vaut $\lim_{x\to2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Limites latérales et unicité`, prompt: r`Vrai ou faux : si les limites à gauche et à droite de $f$ en $a$ existent et sont différentes, alors $f$ admet deux limites finies différentes en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limite de $\frac{\sqrt{1+x}-1}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $]-1\,;\,0[\cup]0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{1+x}-1}{x}$. Que vaut $\lim_{x\to0}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Unicité et compatibilité des limites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Une fonction ne peut pas admettre à la fois une limite finie et une limite égale à $+\infty$ en un même réel $a$.`, r`Si les limites à gauche et à droite de $f$ en $a$ sont finies et différentes, alors $f$ admet ces deux valeurs comme limites en $a$.`, r`Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$ et si $f$ admet la limite $L$ en $a$, alors $g$ admet la limite $L$ en $a$.`, r`Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}g(x)=L'$ avec $L\ne L'$, alors $f(x)\ne g(x)$ pour tout $x$ assez proche de $a$ avec $x\ne a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p1-s3": [
    { title: r`Signification de la notation $x\to a^-$`, prompt: r`La notation $\lim_{x\to a^-}f(x)$ signifie que $x$ tend vers $a$ :`, type: "qcm", options: [r`par valeurs supérieures, c'est-à-dire $x>a$`, r`par valeurs inférieures, c'est-à-dire $x<a$`, r`en prenant uniquement la valeur $x=a$`, r`en alternant $x>a$ et $x<a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite à gauche de $x^2+1$ en $2$`, prompt: r`Soit $f(x)=x^2+1$. Que vaut $\lim_{x\to2^-}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Valeurs utilisées pour une limite à droite`, prompt: r`Vrai ou faux : pour étudier $\lim_{x\to1^+}f(x)$, on ne considère que les valeurs de $x$ strictement supérieures à $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite à droite de $3x-2$ en $1$`, prompt: r`Soit $f(x)=3x-2$. Que vaut $\lim_{x\to1^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite à droite d'une fonction constante par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=1$ si $x<2$ et $f(x)=5$ si $x>2$. Que vaut $\lim_{x\to2^+}f(x)$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$5$`, r`n'existe pas`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Définition de la limite à droite égale à $L$`, prompt: r`Quelle écriture traduit $\lim_{x\to a^+}f(x)=L$ ?`, type: "qcm", options: [r`$\forall\varepsilon>0,\ \exists\delta>0,\ a<x<a+\delta\implies|f(x)-L|<\varepsilon$`, r`$\forall\varepsilon>0,\ \exists\delta>0,\ a-\delta<x<a\implies|f(x)-L|<\varepsilon$`, r`$\forall\varepsilon>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies|f(x)-L|<\varepsilon$`, r`$\forall\delta>0,\ \exists\varepsilon>0,\ a<x<a+\delta\implies|f(x)-L|<\varepsilon$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite à droite de $\sqrt{x-1}$ en $1$`, prompt: r`Soit $f(x)=\sqrt{x-1}$, définie sur $[1\,;\,+\infty[$. Que vaut $\lim_{x\to1^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite à droite sans définition à droite`, prompt: r`Vrai ou faux : si $f$ est définie sur un intervalle $]a-r\,;\,a[$ avec $r>0$, on peut étudier $\lim_{x\to a^+}f(x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Limite à droite d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x\le1$ et $f(x)=2x+1$ si $x>1$. Que vaut $\lim_{x\to1^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriétés des limites latérales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est définie sur $]a-r\,;\,a[$, on peut définir $\lim_{x\to a^-}f(x)$.`, r`Si $f$ est définie autour de $a$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$.`, r`La limite à droite $\lim_{x\to a^+}f(x)$ dépend de la valeur de $f(a)$.`, r`Si $f$ n'est pas définie en $a$, alors $\lim_{x\to a^+}f(x)$ n'existe pas.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Limite à droite de $\frac{|x-2|}{x-2}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{|x-2|}{x-2}$. Que vaut $\lim_{x\to2^+}f(x)$ ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite à gauche de $\frac{x^2-5x+6}{|x-2|}$ en $2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{x^2-5x+6}{|x-2|}$. Que vaut $\lim_{x\to2^-}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Limite à gauche de la partie entière en $1$`, prompt: r`Vrai ou faux : si $E$ désigne la fonction partie entière, alors $\lim_{x\to1^-}E(x)=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite à droite de $\frac{\sqrt{1+2x}-1}{x}$ en $0$`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\frac{\sqrt{1+2x}-1}{x}$. Que vaut $\lim_{x\to0^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limites latérales d'une fonction affine par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=2x-1$ si $x<1$ et $f(x)=x+2$ si $x>1$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\lim_{x\to1^-}f(x)=1$`, r`$\lim_{x\to1^+}f(x)=3$`, r`$f$ admet une limite finie en $1$.`, r`Comme $f(x)=2x-1$ pour $x<1$, on a $\lim_{x\to1}f(x)=1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Limite en $1$ de $xE(x)$`, prompt: r`Soit $E$ la fonction partie entière et $f$ définie sur $\mathbb{R}$ par $f(x)=xE(x)$. Que peut-on dire de $\lim_{x\to1}f(x)$ ?`, type: "qcm", options: [r`Elle vaut $0$.`, r`Elle vaut $1$.`, r`Elle vaut $2$.`, r`Elle n'existe pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite à droite de $\frac{\sqrt{x}-2}{x-4}$ en $4$`, prompt: r`Soit $f$ définie sur $]4\,;\,+\infty[$ par $f(x)=\frac{\sqrt{x}-2}{x-4}$. Que vaut $\lim_{x\to4^+}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Limites latérales de $\frac{|x-1|}{x-1}$ en $1$`, prompt: r`Vrai ou faux : pour $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{|x-1|}{x-1}$, on a $\lim_{x\to1^+}f(x)=\lim_{x\to1^-}f(x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Seuil latéral pour $\frac{3}{x-1}+2$`, prompt: r`Soit $f$ définie sur $]1\,;\,+\infty[$ par $f(x)=\frac{3}{x-1}+2$. Pour $M=62$, quel est le plus grand réel $\delta>0$ tel que $1<x<1+\delta$ implique $f(x)>62$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 6 },
    { title: r`Limites latérales et comportement en $a$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est définie de part et d'autre de $a$ et si $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L'$ avec $L\ne L'$, alors $f$ n'a pas de limite en $a$.`, r`Pour $f(x)=\frac{2}{x-a}$, on a $\lim_{x\to a^-}f(x)=-\infty$ et $\lim_{x\to a^+}f(x)=+\infty$.`, r`Si $\lim_{x\to a^-}f(x)=+\infty$, alors nécessairement $\lim_{x\to a^+}f(x)=+\infty$.`, r`Si $\lim_{x\to a^+}f(x)=+\infty$, alors $f(x)>0$ pour $x$ assez proche de $a$ avec $x>a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p1-s4": [
    { title: r`Limites latérales égales à $2$`, prompt: r`Soit $f$ définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$ avec $r>0$. Si $\lim_{x\to a^-}f(x)=2$ et $\lim_{x\to a^+}f(x)=2$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=2$`, r`$\lim_{x\to a}f(x)$ n'existe pas`, r`$\lim_{x\to a}f(x)=0$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite en $1$ d'une fonction affine par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x+2$ si $x<1$, $f(x)=3x$ si $x>1$ et $f(1)=3$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Une limite en $a$ donne les limites latérales`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$ lorsque ces limites latérales sont définies. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite en $2$ de $x^2$ et $2x$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x<2$ et $f(x)=2x$ si $x\ge2$. Que vaut $\lim_{x\to2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Choix de $\delta$ dans la preuve`, prompt: r`Soit $f$ définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$. On suppose $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$. Pour $\varepsilon>0$, on dispose de $\delta_1>0$ à gauche et de $\delta_2>0$ à droite. Quel $\delta$ convient pour montrer $\lim_{x\to a}f(x)=L$ ?`, type: "qcm", options: [r`$\delta=\delta_1+\delta_2$`, r`$\delta=\max(\delta_1,\delta_2)$`, r`$\delta=\min(\delta_1,\delta_2)$`, r`$\delta=\delta_1-\delta_2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite en $2$ de $2x+1$ et $x+3$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=2x+1$ si $x<2$ et $f(x)=x+3$ si $x>2$. Que vaut $\lim_{x\to2}f(x)$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`n'existe pas`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Paramètre pour assurer l'existence d'une limite`, prompt: r`Soit $m$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=2x+m$ si $x<1$ et $f(x)=x^2+3$ si $x\ge1$. Déterminer $m$ pour que $\lim_{x\to1}f(x)$ existe.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limites latérales infinies égales`, prompt: r`Vrai ou faux : si $\lim_{x\to a^-}f(x)=+\infty$ et $\lim_{x\to a^+}f(x)=+\infty$, alors $\lim_{x\to a}f(x)=+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Paramètre dans une fonction rationnelle par morceaux`, prompt: r`Soit $a$ un réel et $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{x^2-4}{x-2}$ si $x<2$ et $f(x)=a x+1$ si $x>2$. Déterminer $a$ pour que $\lim_{x\to2}f(x)$ existe.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Équivalence limite et limites latérales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$ et si ses limites à gauche et à droite en $a$ sont égales à $L$, alors $\lim_{x\to a}f(x)=L$.`, r`Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$.`, r`Si $\lim_{x\to a^-}f(x)=2$ et $\lim_{x\to a^+}f(x)=3$, alors $\lim_{x\to a}f(x)=2{,}5$.`, r`Si $\lim_{x\to a^-}f(x)=+\infty$ et $\lim_{x\to a^+}f(x)=+\infty$, alors $\lim_{x\to a}f(x)=+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Continuité en $1$ avec une valeur modifiée`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-1}{x-1}$ si $x\ne1$ et $f(1)=5$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est continue en $1$ car $\lim_{x\to1}f(x)=5$.`, r`$f$ est continue en $1$ car $\lim_{x\to1}f(x)=2$.`, r`$f$ n'est pas continue en $1$ car $\lim_{x\to1}f(x)=2\ne5=f(1)$.`, r`$f$ n'a pas de limite en $1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre de continuité en $1$`, prompt: r`Soit $a$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+a x+1$ si $x<1$ et $f(x)=3x+2$ si $x\ge1$. Déterminer $a$ pour que $f$ soit continue en $1$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limites latérales différentes et continuité`, prompt: r`Soit $f$ définie sur $\mathbb{R}$. Vrai ou faux : si $\lim_{x\to a^-}f(x)=1$ et $\lim_{x\to a^+}f(x)=2$, alors $f$ n'est pas continue en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Paramètre de continuité en $2$`, prompt: r`Soit $m$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-4}{x-2}$ si $x<2$ et $f(x)=m x-1$ si $x\ge2$. Déterminer $m$ pour que $f$ soit continue en $2$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Continuité et limites latérales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$.`, r`Si $\lim_{x\to a}f(x)$ existe et vaut $L$, alors $f$ est nécessairement continue en $a$.`, r`Si $f$ est définie sur $\mathbb{R}$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$, alors $f$ est continue en $a$.`, r`Une fonction peut être continue en $a$ sans que ses limites latérales existent.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Prolongement par continuité en $2$`, prompt: r`Soit $a$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2-3x+2}{x-2}$ si $x\ne2$ et $f(2)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $2$ ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite finie imposée à une fraction rationnelle`, prompt: r`On considère deux réels $a$ et $b$ et la fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2+a x+b}{x-1}$. On suppose que $\lim_{x\to1}f(x)=5$. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Limites latérales égales et continuité`, prompt: r`Vrai ou faux : si $f$ est définie sur $\mathbb{R}$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $f$ est continue en $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limite en $0$ d'une différence de racines`, prompt: r`Soit $f$ définie sur $]-1\,;\,1[\setminus\{0\}$ par $f(x)=\frac{\sqrt{1+x}-\sqrt{1-x}}{x}$. Que vaut $\lim_{x\to0}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Théorème et limites infinies`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$.`, r`Si $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=+\infty$.`, r`Si $\lim_{x\to a^-}f(x)=+\infty$ et $\lim_{x\to a^+}f(x)=-\infty$, alors $\lim_{x\to a}f(x)=+\infty$.`, r`Si $f$ est définie sur un intervalle ouvert contenant $a$ et est continue en $a$, alors $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p2-s0": [
    { title: r`Lecture d'une limite en plus l'infini`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=2+\dfrac{1}{x}$. Que vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$+\infty$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre une équation avec une racine`, prompt: r`Soit $f$ la fonction définie par $f(x)=\sqrt{x+1}$ pour $x\geq-1$. Quelle valeur de $x$ donne $f(x)=5$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Limite de l'inverse en plus l'infini`, prompt: r`La limite $\lim_{x\to+\infty}\dfrac{1}{x}$ existe-t-elle et vaut-elle $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limites de référence en l'infini`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\dfrac{1}{x}=0$`, r`$\lim_{x\to-\infty}\dfrac{1}{x}=0$`, r`$\lim_{x\to+\infty}\sqrt{x}=+\infty$`, r`$\lim_{x\to+\infty}x^2=-\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Limite avec un paramètre`, prompt: r`Soit $a$ un réel. Déterminer $\lim_{x\to+\infty}\left(a+\dfrac{1}{x}\right)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a", variable: "a" }, difficulty: 2 },
    { title: r`Traduction quantifiée de la divergence`, prompt: r`Soit $f$ définie sur $]A\,;\,+\infty[$. Quelle écriture traduit $\lim_{x\to+\infty}f(x)=+\infty$ ?`, type: "qcm", options: [r`$\forall M>0,\ \exists B\in\mathbb{R},\ \forall x\leq B,\ f(x)>M$`, r`$\forall M>0,\ \exists B\in\mathbb{R},\ \forall x\geq B,\ f(x)<M$`, r`$\forall M>0,\ \exists B\in\mathbb{R},\ \forall x\geq B,\ f(x)>M$`, r`$\exists M>0,\ \forall B\in\mathbb{R},\ \forall x\geq B,\ f(x)>M$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Seuil pour une limite finie`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=3+\dfrac{2}{x}$. Quelle est la plus petite valeur entière de $x$ telle que $f(x)\leq3{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Différence de deux fonctions divergentes`, prompt: r`Si $\lim_{x\to+\infty}f(x)=+\infty$ et $\lim_{x\to+\infty}g(x)=+\infty$, peut-on affirmer que $\lim_{x\to+\infty}(f(x)-g(x))=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés des limites en plus l'infini`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour une fonction $f$ définie sur un voisinage de $+\infty$ ?`, type: "multi", options: [r`Si $\lim_{x\to+\infty}f(x)=L$, alors $L$ est unique.`, r`Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $f(x)$ finit par dépasser tout réel $M>0$.`, r`Si $f(x)=x\sin x$, alors $\lim_{x\to+\infty}f(x)=+\infty$.`, r`Si $\lim_{x\to+\infty}f(x)=L$, alors il existe $B$ tel que $|f(x)-L|<0{,}1$ pour tout $x\geq B$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Seuil pour une racine carrée`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le réel $B$ pour lequel, à $x\geq-1$, l'inégalité $x\geq B$ équivaut à $\sqrt{x+1}\geq m$.`, type: "expression", answer: { type: "expression", expected: "m^2-1", variable: "m" }, difficulty: 3 },
    { title: r`Limite d'une fraction rationnelle`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\dfrac{2x+1}{x}$. Que vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil de proximité de zéro`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\dfrac{4}{x}$. Quelle est la plus petite valeur entière de $x$ telle que $|f(x)|\leq0{,}03$ ?`, type: "numeric", answer: { type: "numeric", value: 134 }, difficulty: 3 },
    { title: r`Divergence et monotonie`, prompt: r`Une fonction $f$ qui vérifie $\lim_{x\to+\infty}f(x)=+\infty$ est-elle nécessairement croissante à partir d'un certain rang ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Reconnaître des limites correctes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\dfrac{3x^2+1}{x^2}=3$`, r`$\lim_{x\to-\infty}\dfrac{1}{x}=0$`, r`$\lim_{x\to+\infty}\left(x+\dfrac1x\right)=+\infty$`, r`$\lim_{x\to+\infty}\sqrt{x+1}=-\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil en moins l'infini`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le réel $B$ tel que, pour $x<0$, l'inégalité $x\leq B$ équivaille à $\left|\dfrac{1}{x}\right|\leq m$.`, type: "expression", answer: { type: "expression", expected: "-1/m", variable: "m" }, difficulty: 4 },
    { title: r`Limite et bornitude sur le domaine`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $\lim_{x\to+\infty}f(x)=L$, alors $\forall\varepsilon>0,\ \exists B,\ \forall x\geq B,\ |f(x)-L|<\varepsilon$.`, r`Si $\lim_{x\to+\infty}f(x)=L$, alors $f$ est bornée sur $]0\,;\,+\infty[$.`, r`Si $f$ n'est pas bornée sur $]0\,;\,+\infty[$, alors $\lim_{x\to+\infty}f(x)=+\infty$.`, r`Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $f$ est nécessairement croissante sur un intervalle $]B\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil pour une fraction rationnelle`, prompt: r`Soit $f$ définie sur $]-1\,;\,+\infty[$ par $f(x)=\dfrac{3x+2}{x+1}$. Quelle est la plus petite valeur entière de $x$ telle que $|f(x)-3|\leq0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 5 },
    { title: r`Limite finie et bornitude globale`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$. Si $\lim_{x\to+\infty}f(x)=0$, peut-on affirmer que $f$ est bornée sur $]0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Définitions et domaine de définition`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'écriture $\lim_{x\to+\infty}f(x)$ suppose que $f$ est définie sur un intervalle $]A\,;\,+\infty[$.`, r`On peut écrire $\lim_{x\to+\infty}\sqrt{x}$ et $\lim_{x\to-\infty}\sqrt{x}$.`, r`Si $\lim_{x\to+\infty}f(x)=+\infty$, alors pour tout $M>0$, il existe $B$ tel que $f(x)>M$ pour tout $x\geq B$.`, r`Si une fonction n'a pas de limite en $+\infty$, alors elle tend nécessairement vers $+\infty$ ou vers $-\infty$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Seuil pour une limite finie avec paramètre`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le plus petit réel $B$ tel que, pour tout $x\geq B$, on ait $\left|\dfrac{2}{x}\right|\leq m$.`, type: "expression", answer: { type: "expression", expected: "2/m", variable: "m" }, difficulty: 6 },
  ],
  "tle-continuite-p2-s1": [
    { title: r`Limite d'un quotient en moins l'infini`, prompt: r`Que vaut $\lim_{x\to-\infty}\dfrac{3}{x^2}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dépasser un petit seuil`, prompt: r`Quelle est la plus petite valeur entière de $x>0$ telle que $\dfrac{1}{x}<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 1 },
    { title: r`Limite à droite en zéro`, prompt: r`La limite $\lim_{x\to0^+}\dfrac{1}{x}$ vaut-elle $+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limites de référence immédiates`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^+}\dfrac{1}{x}=+\infty$`, r`$\lim_{x\to0^-}\dfrac{1}{x}=-\infty$`, r`$\lim_{x\to+\infty}x^3=+\infty$`, r`$\lim_{x\to-\infty}x^2=-\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Limite avec un paramètre et un carré`, prompt: r`Soit $a$ un réel. Déterminer $\lim_{x\to+\infty}\left(a+\dfrac{1}{x^2}\right)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a", variable: "a" }, difficulty: 2 },
    { title: r`Puissance impaire en moins l'infini`, prompt: r`Que vaut $\lim_{x\to-\infty}x^5$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Seuil pour un quotient carré`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\dfrac{5}{x^2}$. Quelle est la plus petite valeur entière de $x>0$ telle que $f(x)\leq0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Limite bilatérale de l'inverse`, prompt: r`La limite $\lim_{x\to0}\dfrac{1}{x}$ existe-t-elle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Limites égales à plus l'infini`, prompt: r`Lesquelles des limites suivantes sont égales à $+\infty$ ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\sqrt{x}$`, r`$\lim_{x\to-\infty}x^4$`, r`$\lim_{x\to0^+}\dfrac{1}{x^2}$`, r`$\lim_{x\to+\infty}\dfrac{1}{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Seuil pour l'inverse d'un carré`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le plus petit réel $B>0$ tel que, pour tout $x\geq B$, on ait $\dfrac{1}{x^2}\leq m^2$.`, type: "expression", answer: { type: "expression", expected: "1/m", variable: "m" }, difficulty: 3 },
    { title: r`Constante et inverse d'un cube`, prompt: r`Que vaut $\lim_{x\to-\infty}\left(2+\dfrac{1}{x^3}\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil pour un quotient cubique`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\dfrac{4}{x^3}$. Quelle est la plus petite valeur entière de $x>0$ telle que $|f(x)|\leq0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Racine carrée en moins l'infini`, prompt: r`La limite $\lim_{x\to-\infty}\sqrt{x}$ existe-t-elle dans $\mathbb{R}\cup\{-\infty\,;\,+\infty\}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Parité des puissances et signe`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^-}\dfrac{1}{x^2}=+\infty$`, r`$\lim_{x\to-\infty}x^6=+\infty$`, r`$\lim_{x\to-\infty}x^7=-\infty$`, r`$\lim_{x\to+\infty}|x|^3=-\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil pour un quotient cubique avec paramètre`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le plus petit réel $B>0$ tel que, pour tout $x\geq B$, on ait $\dfrac{8}{x^3}\leq m^3$.`, type: "expression", answer: { type: "expression", expected: "2/m", variable: "m" }, difficulty: 4 },
    { title: r`Pièges sur les limites de référence`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$\lim_{x\to0}\dfrac{1}{x^2}=+\infty$.`, r`$\lim_{x\to0}\dfrac{1}{x}=+\infty$.`, r`$\lim_{x\to-\infty}x^5=+\infty$.`, r`$\lim_{x\to+\infty}\sqrt{x}=-\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil pour une fraction rationnelle`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\dfrac{2x^2+1}{x^2}$. Quelle est la plus petite valeur entière de $x>0$ telle que $|f(x)-2|\leq0{,}02$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Absence de limite de la fonction sinus`, prompt: r`La fonction $f$ définie par $f(x)=\sin x$ a-t-elle une limite en $+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Limites de référence et composée inverse`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to-\infty}|x|^4=+\infty$`, r`$\lim_{x\to0^+}\dfrac{1}{x^2}=-\infty$`, r`$\lim_{x\to-\infty}\dfrac{5}{x^6}=0$`, r`Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $\lim_{x\to+\infty}\dfrac{1}{f(x)}=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Seuil avec un quotient carré paramétré`, prompt: r`Soit $m>0$. Exprimer en fonction de $m$ le plus petit réel $B>0$ tel que, pour tout $x\geq B$, on ait $\dfrac{3}{x^2}\leq\dfrac{12}{m^2}$.`, type: "expression", answer: { type: "expression", expected: "m/2", variable: "m" }, difficulty: 6 },
  ],
  "tle-continuite-p3-s0": [
    { title: r`Somme de deux limites finies`, prompt: r`On sait que $\lim_{x\to 2} f(x)=3$ et $\lim_{x\to 2} g(x)=-5$. Que vaut $\lim_{x\to 2}\bigl(f(x)+g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Somme d'une limite infinie et d'une limite finie`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=4$. Que vaut $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)$ ?`, type: "qcm", options: [r`$-\infty$`, r`Forme indéterminée`, r`$+\infty$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme de $+\infty$ et de $-\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-\infty$, alors $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 1 },
    { title: r`Reconnaître les sommes déterminées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=+\infty$ et $\lim g=3$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=-\infty$ et $\lim g=-2$, alors $\lim(f+g)=-\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=-\infty$, alors $\lim(f+g)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Somme de deux limites décimales`, prompt: r`On sait que $\lim_{x\to a} f(x)=1{,}5$ et $\lim_{x\to a} g(x)=2{,}5$. Que vaut $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Somme d'une limite infinie négative et d'un réel`, prompt: r`On sait que $\lim_{x\to a} f(x)=-\infty$ et $\lim_{x\to a} g(x)=-3$. Que vaut $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$-3$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Retrouver la limite d'une fonction`, prompt: r`On sait que $\lim_{x\to a} f(x)=3$ et $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=1$. Que vaut $\lim_{x\to a} g(x)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Ajouter un réel à $-\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=-\infty$ et $\lim_{x\to a} g(x)=5$, alors $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=-\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Vérifier des règles de somme`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=7$ et $\lim g=-2$, alors $\lim(f+g)=5$.`, r`Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=-\infty$, alors la limite de $f+g$ est indéterminée.`, r`Si $\lim f=-\infty$ et $\lim g=2$, alors $\lim(f+g)=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de trois limites`, prompt: r`On sait que $\lim_{x\to a} f(x)=-2$ et $\lim_{x\to a} g(x)=-6$. Que vaut $\lim_{x\to a}\bigl(f(x)+g(x)+10\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Identifier une forme indéterminée de somme`, prompt: r`Dans lequel des cas suivants la limite de $f+g$ n'est-elle pas déterminée par les seules limites de $f$ et de $g$ ?`, type: "qcm", options: [r`$\lim f=+\infty$ et $\lim g=-5$`, r`$\lim f=+\infty$ et $\lim g=-\infty$`, r`$\lim f=-\infty$ et $\lim g=-\infty$`, r`$\lim f=3$ et $\lim g=+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nom de la forme indéterminée`, prompt: r`Vrai ou faux : la forme indéterminée rencontrée dans une limite de somme est notée $+\infty-\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Que peut-on dire de $f+g$ ?`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-\infty$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La limite de $f+g$ n'est pas déterminée par les seules données.`, r`On peut avoir $\lim(f+g)=+\infty$.`, r`On peut avoir $\lim(f+g)=0$.`, r`On a nécessairement $\lim(f+g)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme de deux limites à droite`, prompt: r`On sait que $\lim_{x\to 0^+} f(x)=\frac{3}{2}$ et $\lim_{x\to 0^+} g(x)=\frac{1}{2}$. Que vaut $\lim_{x\to 0^+}\bigl(f(x)+g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Lever une forme indéterminée polynomiale`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\bigl(x^2-3x+1\bigr)$ ?`, type: "qcm", options: [r`$-\infty$`, r`Forme indéterminée, on ne peut pas conclure`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Simplifier avant de passer à la limite`, prompt: r`Pour $x\ne 1$, on pose $f(x)=3+\frac{1}{x-1}$ et $g(x)=2-\frac{1}{x-1}$. Que vaut $\lim_{x\to 1}\bigl(f(x)+g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Comparer $x$ et $x^2$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\bigl(x-x^2\bigr)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`Forme indéterminée, on ne peut pas conclure`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Interpréter une forme indéterminée`, prompt: r`Vrai ou faux : si $\lim f=+\infty$ et $\lim g=-\infty$, alors on ne peut pas conclure directement sur la limite de $f+g$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Repérer les sommes qui tendent vers $+\infty$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=+\infty$ et $\lim g=7$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=3$ et $\lim g=2$, alors $\lim(f+g)=+\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=-4$, alors $\lim(f+g)=+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Simplifier une somme de termes opposés`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(x+\frac{1}{x}-x+2\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`Forme indéterminée, on ne peut pas conclure`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-continuite-p3-s1": [
    { title: r`Produit de deux limites finies`, prompt: r`On sait que $\lim_{x\to a} f(x)=4$ et $\lim_{x\to a} g(x)=-3$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 1 },
    { title: r`Produit de $+\infty$ par un réel positif`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=5$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$5$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit de deux limites égales à $+\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=+\infty$, alors $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Règle des signes pour un produit de limites`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=+\infty$ et $\lim g=3$, alors $\lim(fg)=+\infty$.`, r`Si $\lim f=-\infty$ et $\lim g=4$, alors $\lim(fg)=-\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=-2$, alors $\lim(fg)=-\infty$.`, r`Si $\lim f=-\infty$ et $\lim g=-3$, alors $\lim(fg)=-\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Produit de deux limites décimales`, prompt: r`On sait que $\lim_{x\to a} f(x)=-2{,}5$ et $\lim_{x\to a} g(x)=4$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 2 },
    { title: r`Produit de $+\infty$ par un réel négatif`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-3$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$-3$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Retrouver une limite à partir d'un produit`, prompt: r`On sait que $\lim_{x\to a} f(x)=3$ et $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=12$. Que vaut $\lim_{x\to a} g(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Produit de $0$ par $+\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=0$ et $\lim_{x\to a} g(x)=+\infty$, alors $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Produits de limites infinies`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim f=-\infty$, $\lim g=-4$ et $\lim(fg)=+\infty$`, r`$\lim f=-\infty$, $\lim g=4$ et $\lim(fg)=-\infty$`, r`$\lim f=+\infty$, $\lim g=-2$ et $\lim(fg)=+\infty$`, r`$\lim f=+\infty$, $\lim g=+\infty$ et $\lim(fg)=+\infty$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Produit de deux limites négatives`, prompt: r`On sait que $\lim_{x\to a} f(x)=-4$ et $\lim_{x\to a} g(x)=-3$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Signe du produit avec un réel négatif`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-0{,}5$. Que vaut $\lim_{x\to a}\bigl(f(x)g(x)\bigr)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`Forme indéterminée`, r`$-\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit de $+\infty$ par $-5$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-5$, alors $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=-\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Reconnaître une forme indéterminée de produit`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La forme $0\times\infty$ est une forme indéterminée.`, r`Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(fg)=+\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=-\infty$, alors $\lim(fg)=-\infty$.`, r`Si $\lim f=+\infty$ et $\lim g=0$, alors $\lim(fg)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit par une constante`, prompt: r`On sait que $\lim_{x\to a} f(x)=2$ et $\lim_{x\to a} g(x)=-5$. Que vaut $\lim_{x\to a}\bigl(3f(x)g(x)\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -30 }, difficulty: 4 },
    { title: r`Produit de deux fonctions en $-\infty$`, prompt: r`Quelle est la limite $\lim_{x\to-\infty} x(x+1)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Lever une forme $0\times\infty$`, prompt: r`Quelle est la limite $\lim_{x\to 0} x\left(\frac{1}{x}+3\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Produit d'une fonction affine et d'une fonction rationnelle`, prompt: r`Quelle est la limite $\lim_{x\to-\infty} (2x+1)\left(3-\frac{1}{x}\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`Forme indéterminée`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Forme $0\times\infty$`, prompt: r`Vrai ou faux : si $\lim f=0$ et $\lim g=+\infty$, alors la limite de $fg$ est indéterminée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Repérer les règles de produit correctes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim f=+\infty$ et $\lim g=-\infty$ donnent $\lim(fg)=+\infty$.`, r`$\lim f=+\infty$ et $\lim g=3$ donnent $\lim(fg)=+\infty$.`, r`$\lim f=-\infty$ et $\lim g=-2$ donnent $\lim(fg)=+\infty$.`, r`$\lim f=0$ et $\lim g=+\infty$ donnent une forme indéterminée.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Produit en $+\infty$ avec un facteur négatif`, prompt: r`Quelle est la limite $\lim_{x\to+\infty} (x+1)\left(\frac{1}{x}-2\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-2$`, r`$-\infty$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-continuite-p3-s2": [
    { title: r`Quotient de deux limites finies`, prompt: r`On sait que $\lim_{x\to a} f(x)=6$ et $\lim_{x\to a} g(x)=3$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Quotient d'une limite finie par $+\infty$`, prompt: r`On sait que $\lim_{x\to a} f(x)=5$ et $\lim_{x\to a} g(x)=+\infty$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "qcm", options: [r`$+\infty$`, r`Forme indéterminée`, r`$0$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient de deux limites égales à $+\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=+\infty$, alors $\lim_{x\to a}\frac{f(x)}{g(x)}=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 1 },
    { title: r`Règles de base des quotients`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=8$ et $\lim g=2$, alors $\lim\frac{f}{g}=4$.`, r`Si $\lim f=3$ et $\lim g=+\infty$, alors $\lim\frac{f}{g}=0$.`, r`Si $\lim f=+\infty$ et $\lim g=4$, alors $\lim\frac{f}{g}=+\infty$.`, r`Si $\lim f=0$ et $\lim g=0$, alors $\lim\frac{f}{g}=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Quotient de deux limites négatives et positives`, prompt: r`On sait que $\lim_{x\to a} f(x)=-12$ et $\lim_{x\to a} g(x)=4$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Quotient de $+\infty$ par un réel négatif`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-2$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`Forme indéterminée`, r`$-\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quotient de $0$ par un réel non nul`, prompt: r`On sait que $\lim_{x\to a} f(x)=0$ et $\lim_{x\to a} g(x)=-5$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite finie divisée par l'infini`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=3$ et $\lim_{x\to a} g(x)=+\infty$, alors $\lim_{x\to a}\frac{f(x)}{g(x)}=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Limite de l'inverse d'une fonction`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim g=0$ et $g(x)>0$ au voisinage de $a$, alors $\lim\frac{1}{g}=+\infty$.`, r`Si $\lim g=0$ et $g(x)<0$ au voisinage de $a$, alors $\lim\frac{1}{g}=-\infty$.`, r`Si $\lim g=+\infty$, alors $\lim\frac{1}{g}=0$.`, r`Si $\lim g=0$ sans signe constant au voisinage de $a$, alors $\lim\frac{1}{g}=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient par une limite décimale`, prompt: r`On sait que $\lim_{x\to a} f(x)=-3$ et $\lim_{x\to a} g(x)=0{,}5$. Que vaut $\lim_{x\to a}\frac{f(x)}{g(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Inverse de $x$ en $0$`, prompt: r`Que peut-on dire de $\lim_{x\to 0}\frac{1}{x}$ ?`, type: "qcm", options: [r`Cette limite n'existe pas, ni finie ni infinie.`, r`$\lim_{x\to 0}\frac{1}{x}=+\infty$`, r`$\lim_{x\to 0}\frac{1}{x}=-\infty$`, r`$\lim_{x\to 0}\frac{1}{x}=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inverse d'une fonction positive tendant vers $0$`, prompt: r`Vrai ou faux : si $\lim_{x\to 0^+} g(x)=0$ et $g(x)>0$ pour $x>0$ assez proche de $0$, alors $\lim_{x\to 0^+}\frac{1}{g(x)}=+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Signes des quotients infinis`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim f=+\infty$, $\lim g=-3$ et $\lim\frac{f}{g}=-\infty$`, r`$\lim f=-\infty$, $\lim g=-3$ et $\lim\frac{f}{g}=+\infty$`, r`$\lim f=+\infty$, $\lim g=+\infty$ et $\lim\frac{f}{g}$ est indéterminée`, r`$\lim f=0$, $\lim g=0$ et $\lim\frac{f}{g}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Lever une forme $\frac{0}{0}$ par factorisation`, prompt: r`Que vaut $\lim_{x\to 2}\frac{x^2-4}{x-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Inverse à gauche en $0$`, prompt: r`Que vaut $\lim_{x\to 0^-}\frac{1}{x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`Cette limite n'existe pas`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Fraction rationnelle en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{2x^2+1}{x^2-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Inverse d'un carré en $1$`, prompt: r`Que vaut $\lim_{x\to 1}\frac{1}{(x-1)^2}$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`Cette limite n'existe pas`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Quotient de deux infinis`, prompt: r`Vrai ou faux : la forme $\frac{\infty}{\infty}$ est une forme indéterminée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Quotient de $+\infty$ par $-\infty$`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et $\lim_{x\to a} g(x)=-\infty$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La limite de $\frac{f}{g}$ n'est pas déterminée par les seules données.`, r`On peut avoir $\lim\frac{f}{g}=-\infty$.`, r`On peut avoir $\lim\frac{f}{g}=0$.`, r`On a nécessairement $\lim\frac{f}{g}=-\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Quotient de deux fonctions polynomiales en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x^2+1}{x-2}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`Forme indéterminée, on ne peut pas conclure`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-continuite-p3-s3": [
    { title: r`Racine carrée d'une limite positive`, prompt: r`On sait que $\lim_{x\to a} f(x)=9$. Que vaut $\lim_{x\to a}\sqrt{f(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Racine carrée d'une limite infinie`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$. Que vaut $\lim_{x\to a}\sqrt{f(x)}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`Forme indéterminée`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Racine carrée d'une fonction positive tendant vers $0$`, prompt: r`Vrai ou faux : si $f(x)\ge 0$ au voisinage de $a$ et $\lim_{x\to a} f(x)=0$, alors $\lim_{x\to a}\sqrt{f(x)}=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître les règles des puissances et de la racine`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=25$, alors $\lim\sqrt{f}=5$.`, r`Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$.`, r`Si $\lim f=4$, alors $\lim f^2=8$.`, r`Si $\lim f=16$, alors $\lim f^2=256$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Cube d'une limite finie`, prompt: r`On sait que $\lim_{x\to a} f(x)=2$. Que vaut $\lim_{x\to a}\bigl(f(x)\bigr)^3$ ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$9$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Puissance d'une limite égale à $+\infty$`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$. Que vaut $\lim_{x\to a}\bigl(f(x)\bigr)^3$ ?`, type: "qcm", options: [r`$0$`, r`Forme indéterminée`, r`$+\infty$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Carré d'une limite négative`, prompt: r`On sait que $\lim_{x\to a} f(x)=-3$. Que vaut $\lim_{x\to a}\bigl(f(x)\bigr)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Cube d'une limite négative`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=-2$, alors $\lim_{x\to a}\bigl(f(x)\bigr)^3=-8$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Vérifier des limites de puissances`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=5$, alors $\lim f^2=25$.`, r`Si $\lim f=+\infty$, alors $\lim f^2=+\infty$.`, r`Si $\lim f=-1$, alors $\lim f^3=-1$.`, r`Si $\lim f=0$, alors $\lim f^2=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cube d'une limite égale à $-4$`, prompt: r`On sait que $\lim_{x\to a} f(x)=-4$. Que vaut $\lim_{x\to a}\bigl(f(x)\bigr)^3$ ?`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 3 },
    { title: r`Racine carrée d'une limite égale à $16$`, prompt: r`On sait que $\lim_{x\to a} f(x)=16$, avec $f(x)\ge 0$. Que vaut $\lim_{x\to a}\sqrt{f(x)}$ ?`, type: "qcm", options: [r`$16$`, r`$+\infty$`, r`$8$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Racine carrée en $+\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to+\infty} f(x)=+\infty$, alors $\lim_{x\to+\infty}\sqrt{f(x)}=+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Associer limites et racines carrées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=9$, alors $\lim\sqrt{f}=3$.`, r`Si $f\ge 0$ et $\lim f=0$, alors $\lim\sqrt{f}=0$.`, r`Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$.`, r`Si $\lim f=-4$, alors $\lim\sqrt{f}=-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racine carrée d'une limite égale à $81$`, prompt: r`On sait que $\lim_{x\to a} f(x)=81$, avec $f(x)\ge 0$. Que vaut $\lim_{x\to a}\sqrt{f(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Puissance quatrième d'une limite négative`, prompt: r`On sait que $\lim_{x\to a} f(x)=-2$. Que vaut $\lim_{x\to a}\bigl(f(x)\bigr)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Racine carrée d'une fraction rationnelle`, prompt: r`Que vaut $\lim_{x\to+\infty}\sqrt{\frac{4x^2+1}{x^2+3}}$ ?`, type: "qcm", options: [r`$4$`, r`$2$`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Puissance quatrième d'une limite finie`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=2$, alors $\lim_{x\to a}\bigl(f(x)\bigr)^4=8$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Limites infinies avec racine carrée ou puissance`, prompt: r`Lesquelles des limites suivantes valent $+\infty$ ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\sqrt{x^2+1}=+\infty$`, r`$\lim_{x\to+\infty}\sqrt{x}=+\infty$`, r`$\lim_{x\to+\infty}\sqrt{\frac{x+1}{x}}=+\infty$`, r`$\lim_{x\to+\infty} x^2=+\infty$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Racine carrée d'une fraction rationnelle en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\sqrt{\frac{9x^2+2}{x^2-1}}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Expression conjuguée avec une racine carrée`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-continuite-p3-s4": [
    { title: r`Composée avec une fonction continue`, prompt: r`On sait que $\lim_{x\to a} f(x)=3$, que $g$ est continue en $3$ et que $\lim_{y\to 3} g(y)=-2$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Limite d'une composée par continuité`, prompt: r`On sait que $\lim_{x\to 1} f(x)=1$, que $g$ est continue en $1$ et que $\lim_{y\to 1} g(y)=4$. Que vaut $\lim_{x\to 1} g(f(x))$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$4$`, r`Forme indéterminée`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Énoncé du théorème de composition`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=b$, $\lim_{y\to b} g(y)=c$ et si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=c$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Conditions du théorème de composition`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$ lorsque $\lim_{x\to a} f(x)=b$.`, r`Si $f(x)\ne b$ pour tout $x$ assez proche de $a$, alors $\lim_{x\to a} g(f(x))=\lim_{y\to b} g(y)$.`, r`Si $\lim_{x\to a} f(x)=b$ et $\lim_{y\to b} g(y)=c$, alors $\lim_{x\to a} g(f(x))=c$ sans condition.`, r`Si $g$ est continue en $b$ et $\lim_{y\to b} g(y)=g(b)$, alors $\lim g(f(x))=g(b)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Composée avec une fonction affine`, prompt: r`On sait que $\lim_{x\to a} f(x)=2$ et que $g(y)=5y-1$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Composée avec $f(x)\ne b$ au voisinage de $a$`, prompt: r`On sait que $\lim_{x\to a} f(x)=2$ et que $f(x)\ne 2$ pour tout $x\ne a$. De plus $\lim_{y\to 2} g(y)=-5$, mais $g$ n'est pas continue en $2$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "qcm", options: [r`$-5$`, r`$g(2)$`, r`Forme indéterminée`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Composée en $+\infty$`, prompt: r`On sait que $\lim_{x\to a} f(x)=+\infty$ et que $\lim_{y\to+\infty} g(y)=-3$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Nécessité d'une hypothèse supplémentaire`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=b$ et $\lim_{y\to b} g(y)=c$, alors $\lim_{x\to a} g(f(x))=c$ sans aucune condition supplémentaire. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Reconnaître les situations où l'on compose`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f(x)=0$ pour tout $x$ et $\lim_{y\to 0} g(y)=1$, alors $\lim_{x\to a} g(f(x))=1$.`, r`Si $\lim_{x\to a} f(x)=b$ avec $b$ réel et $g$ continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$.`, r`Si $\lim_{x\to a} f(x)=b$ et $f(x)\ne b$ pour tout $x$ assez proche de $a$, alors $\lim_{x\to a} g(f(x))=\lim_{y\to b} g(y)$.`, r`Lorsque $g$ n'est pas continue en $b$, la condition $f(x)\ne b$ au voisinage de $a$ permet d'appliquer le théorème.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Composée avec une fonction carré`, prompt: r`On sait que $\lim_{x\to a} f(x)=3$ et que $g(y)=y^2+1$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Effet d'une discontinuité de $g$`, prompt: r`On définit $g(y)=0$ si $y=0$ et $g(y)=1$ si $y\ne 0$, puis $f(x)=0$ pour tout $x$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`Forme indéterminée`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Fonction constante égale à $b$`, prompt: r`Vrai ou faux : si $f(x)=0$ pour tout $x$ et $\lim_{y\to 0} g(y)=1$, alors $\lim_{x\to a} g(f(x))=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Composées variées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=2$ et $g(y)=y^3$, alors $\lim g(f(x))=8$.`, r`Si $\lim f=+\infty$ et $\lim_{y\to+\infty} g(y)=5$, alors $\lim g(f(x))=5$.`, r`Si $\lim f=0$ et $g(y)=|y|$, alors $\lim g(f(x))=0$.`, r`Si $\lim f=1$ et $g(1)=9$, $g(y)=0$ pour $y\ne 1$, alors $\lim g(f(x))=9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composée avec une racine carrée`, prompt: r`On sait que $\lim_{x\to a} f(x)=4$, avec $f(x)\ge 0$ au voisinage de $a$, et que $g(y)=\sqrt{y}$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Composée avec une fonction inverse`, prompt: r`On sait que $\lim_{x\to+\infty} f(x)=+\infty$ et que $g(y)=\frac{1}{y}$. Que vaut $\lim_{x\to+\infty} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Racine carrée d'un quotient en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\sqrt{\frac{x+1}{x-1}}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`Forme indéterminée`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Composition et continuité en $b$`, prompt: r`Vrai ou faux : si $\lim_{x\to a} f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Composées avec valeur absolue et racine`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim f=0$, alors $\lim \sqrt{|f(x)|}=0$.`, r`Si $\lim f=4$ avec $f\ge 0$, alors $\lim \sqrt{f(x)}=2$.`, r`Si $\lim f=-2$, alors $\lim |f(x)|=2$.`, r`Si $\lim f=1$, alors $\lim |f(x)|=-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Composée d'une limite finie et d'une fraction rationnelle`, prompt: r`On sait que $\lim_{x\to a} f(x)=2$ et que $g(y)=\frac{y^2+3y+2}{y+1}$. Que vaut $\lim_{x\to a} g(f(x))$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Discontinuité et valeurs atteintes par $f$`, prompt: r`On sait que $\lim_{x\to a} f(x)=1$, mais $f(x)$ peut être égal à $1$ pour des valeurs de $x$ arbitrairement proches de $a$. On définit $g(y)=2$ si $y\ne 1$ et $g(1)=5$. Que peut-on affirmer sur $\lim_{x\to a} g(f(x))$ ?`, type: "qcm", options: [r`$2$`, r`$5$`, r`On ne peut pas conclure sans précision sur les valeurs de $f$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-continuite-p3-s5": [
    { title: r`Forme indéterminée ou non`, prompt: r`Laquelle des formes suivantes n'est pas une forme indéterminée ?`, type: "qcm", options: [r`$\frac{0}{0}$`, r`$\frac{\infty}{\infty}$`, r`$\frac{\infty}{0}$`, r`$0\times\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître $\frac{\infty}{\infty}$`, prompt: r`Vrai ou faux : $\frac{\infty}{\infty}$ est une forme indéterminée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Quotient de deux quantités infinies`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{2x+1}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Identifier les formes indéterminées`, prompt: r`Lesquelles des formes suivantes sont indéterminées ?`, type: "multi", options: [r`$\frac{0}{0}$`, r`$0\times\infty$`, r`$+\infty-\infty$`, r`$\frac{+\infty}{0}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Lever $\frac{\infty}{\infty}$ par factorisation`, prompt: r`Que vaut $\lim_{x\to+\infty}\frac{3x+2}{x+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Lever $+\infty-\infty$ par factorisation`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(x^2-x\right)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`Forme indéterminée, on ne peut pas conclure`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit $0\times\infty$`, prompt: r`Vrai ou faux : on a toujours $0\times\infty=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Lever $\frac{0}{0}$ par factorisation`, prompt: r`Que vaut $\lim_{x\to 3}\frac{x^2-9}{x-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Vrai ou faux sur les formes indéterminées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\frac{\infty}{\infty}=1$`, r`$\frac{\infty}{0}$ n'est pas une forme indéterminée.`, r`Une forme indéterminée signifie que les théorèmes généraux ne permettent pas de conclure directement.`, r`Pour lever une forme indéterminée, on peut factoriser par le terme dominant.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Lever $+\infty-\infty$ avec l'expression conjuguée`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+4x}-x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Taux d'accroissement d'une racine carrée`, prompt: r`Que vaut $\lim_{x\to 0}\frac{\sqrt{1+x}-1}{x}$ ?`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`La forme $\frac{\infty}{0}$`, prompt: r`Vrai ou faux : $\frac{\infty}{0}$ est une forme indéterminée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Repérer la forme indéterminée initiale`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$x^3-x^2$ en $+\infty$ donne la forme indéterminée $+\infty-\infty$.`, r`$\frac{x+1}{x^2+1}$ en $+\infty$ donne la forme indéterminée $\frac{\infty}{\infty}$.`, r`$x\sqrt{x+1}$ en $0$ donne une forme indéterminée.`, r`$\frac{x^2-1}{x-1}$ en $1$ donne la forme indéterminée $\frac{0}{0}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Expression conjuguée avec deux racines`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{4x^2+20x}-2x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Lever $\frac{0}{0}$ avec une identité remarquable`, prompt: r`Que vaut $\lim_{x\to 2}\frac{x^3-8}{x-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Différence de deux racines carrées en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Écrire $\frac{\infty}{\infty}=1$`, prompt: r`Vrai ou faux : écrire $\frac{\infty}{\infty}=1$ n'a aucun sens. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Techniques de lever d'indétermination`, prompt: r`Lesquelles des techniques suivantes permettent de lever une forme indéterminée ?`, type: "multi", options: [r`Factoriser par le terme dominant.`, r`Multiplier par l'expression conjuguée.`, r`Réduire au même dénominateur.`, r`Remplacer $\frac{0}{0}$ par $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Réduire deux fractions au même dénominateur`, prompt: r`Que vaut $\lim_{x\to 0}\left(\frac{1}{x}-\frac{1}{x^2+x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Expression conjuguée en $+\infty$`, prompt: r`Que vaut $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt{x}\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$0$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-continuite-p4-s0": [
    { title: r`Écart entre deux fonctions`, prompt: r`Pour $x\ge 1$, on donne $f(x)=2x+1$ et $g(x)=2x+5$, donc $f(x)\le g(x)$. Quelle est la valeur de $g(x)-f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Comparaison et limite $+\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $+\infty$ et si $\lim_{x\to+\infty}f(x)=+\infty$, alors :`, type: "qcm", options: [r`$\lim g=-\infty$`, r`$\lim g=0$`, r`$\lim g=+\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Comparaison et limite $-\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et si $\lim f=-\infty$, peut-on conclure que $\lim g=-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Égalité de deux fonctions`, prompt: r`Pour $x\ge 2$, on a $f(x)=x+4\le g(x)=3x$. Pour quelle valeur de $x$ y a-t-il égalité $f(x)=g(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Comparaison et limite $-\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et si $\lim g=-\infty$, alors :`, type: "qcm", options: [r`$\lim f=-\infty$`, r`$\lim f=+\infty$`, r`$\lim f=0$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite d'un écart`, prompt: r`Soit $f(x)=x^2+1$ et $g(x)=f(x)+\frac{1}{x}$ pour $x\ge 1$, donc $f(x)\le g(x)$. Quelle est la limite de $g(x)-f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite finie de $f$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et si $\lim f=0$, alors :`, type: "qcm", options: [r`$\lim g=0$`, r`$\lim g=+\infty$`, r`$\lim g=-\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inverse d'une fonction minorée`, prompt: r`Si $f(x)\ge x^2$ pour $x\ge 1$, la limite de $\frac{1}{f(x)}$ lorsque $x$ tend vers $+\infty$ est-elle $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Théorème de comparaison`, prompt: r`Cocher les affirmations vraies sur le théorème de comparaison.`, type: "multi", options: [r`si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$`, r`si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$`, r`si $f(x)\le g(x)$ et $\lim f=-\infty$, alors $\lim g=-\infty$`, r`si $f(x)\le g(x)$ et $\lim g=+\infty$, on ne peut rien conclure`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Limite de $x+2$`, prompt: r`Soit $f(x)=x+\sin x$ et $g(x)=x+2$. Pour tout $x$, on a $f(x)\le g(x)$. Quelle est la limite de $g(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$2$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite d'un quotient par comparaison`, prompt: r`Soit $f(x)=x^2+3$ et $g(x)=x^2+3+\frac{2}{x}$ pour $x\ge 1$. On a $f(x)\le g(x)$. Quelle est la limite de $\frac{g(x)}{f(x)}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Limite de $x^2+\sin x$`, prompt: r`Soit $f(x)=x^2+\sin x$ pour $x\in\mathbb{R}$. On a $f(x)\ge x^2-1$. Que peut-on conclure lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$\lim f=0$`, r`$\lim f=1$`, r`$\lim f=+\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compatibilité avec $g\to-\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et si $\lim g=-\infty$, peut-on avoir $\lim f=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Comparaison dans les deux sens`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$`, r`si $f(x)\le g(x)$ et $\lim g=+\infty$, alors $\lim f=+\infty$`, r`si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$`, r`si $f(x)\le g(x)$ et $\lim f=-\infty$, on ne peut pas déterminer $\lim g$ en général`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Limite d'un quotient de fonctions équivalentes`, prompt: r`Soit $f(x)=x+\frac{1}{x}$ et $g(x)=x+2$ pour $x\ge 1$. On a $f(x)\le g(x)$. Quelle est la limite de $\frac{g(x)}{f(x)}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Écart entre $x^2$ et $x^2+\frac{3x+1}{x+2}$`, prompt: r`Pour $x\ge 0$, on a $f(x)=x^2\le g(x)=x^2+\frac{3x+1}{x+2}$. Quelle est la limite de $g(x)-f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Limite de $x^3+\cos x$ en $-\infty$`, prompt: r`Soit $f(x)=x^3+\cos x$. On a $f(x)\le x^3+1$ pour tout $x$. Que peut-on conclure lorsque $x$ tend vers $-\infty$ ?`, type: "qcm", options: [r`$\lim f=-\infty$`, r`$\lim f=+\infty$`, r`$\lim f=0$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Réciproque de la comparaison`, prompt: r`Soit $f(x)\le g(x)$ pour $x\ge 1$. Si $\lim_{x\to+\infty}g(x)=+\infty$, a-t-on forcément $\lim_{x\to+\infty}f(x)=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan du théorème de comparaison`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$`, r`si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$`, r`si $f(x)\ge g(x)$ et $\lim g=+\infty$, alors $\lim f=+\infty$`, r`si $f(x)\le g(x)$ et $\lim g=+\infty$, alors $\lim f=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite d'un quotient par comparaison`, prompt: r`Soit $f(x)=x+1$ et $g(x)=x+1+\frac{2}{x}$ pour $x\ge 1$. On a $f(x)\le g(x)$. Quelle est la limite de $\frac{g(x)}{f(x)}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-continuite-p4-s1": [
    { title: r`Premier encadrement`, prompt: r`Pour tout $x>0$, on a $1-\frac{1}{x}\le f(x)\le 1+\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Théorème des gendarmes`, prompt: r`Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et si $\lim g=\lim h=3$, alors :`, type: "qcm", options: [r`$\lim f=0$`, r`$\lim f=+\infty$`, r`on ne peut rien conclure`, r`$\lim f=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Bornes différentes`, prompt: r`Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$, $\lim g=0$ et $\lim h=1$, peut-on conclure que $f$ a une limite ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Encadrement autour de 2`, prompt: r`Pour tout $x>0$, on a $2-\frac{1}{x}\le f(x)\le 2+\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Hypothèses du théorème`, prompt: r`Le théorème des gendarmes permet de conclure que $\lim f=\ell$ lorsque :`, type: "qcm", options: [r`$\lim g=0$ et $\lim h=1$`, r`$\lim g=\lim h=\ell$ avec $\ell\in\mathbb{R}$`, r`$\lim g=\lim h=+\infty$`, r`$\lim g=\ell$ et $\lim f=\ell$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Encadrement par $x^2$`, prompt: r`Pour tout $x\neq 0$, on a $-x^2\le f(x)\le x^2$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $x\sin(1/x)$`, prompt: r`Soit $f(x)=x\sin\left(\frac{1}{x}\right)$ pour $x\neq 0$. On a $-|x|\le f(x)\le |x|$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Suite bornée et limite`, prompt: r`Si $-1\le f(x)\le 1$ pour tout $x$, la fonction $f$ a-t-elle forcément une limite lorsque $x$ tend vers $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés du théorème des gendarmes`, prompt: r`Cocher les affirmations vraies sur le théorème des gendarmes.`, type: "multi", options: [r`si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=\ell$, alors $\lim f=\ell$`, r`si $g(x)\le f(x)\le h(x)$, $\lim g=0$ et $\lim h=1$, on ne peut rien conclure`, r`les hypothèses $g(x)\le f(x)\le h(x)$ doivent être vérifiées au voisinage de $a$`, r`il suffit que $\lim g=\ell$ et $\lim h=\ell'$ avec $\ell<\ell'$ pour conclure que $\lim f=\ell$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $(x+\sin x)/x$`, prompt: r`Pour tout $x>0$, on a $1-\frac{1}{x}\le\frac{x+\sin x}{x}\le 1+\frac{1}{x}$. Quelle est la limite de $\frac{x+\sin x}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Encadrement autour de 2 en 0`, prompt: r`Pour tout $x\in\mathbb{R}$, on a $2-x^2\le f(x)\le 2+x^2$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite de $x^2\cos(1/x)$`, prompt: r`Soit $f(x)=x^2\cos\left(\frac{1}{x}\right)$ pour $x\neq 0$. On a $-x^2\le f(x)\le x^2$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`elle n'existe pas`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Application à $x\sin(1/x)$`, prompt: r`Soit $f(x)=x\sin\left(\frac{1}{x}\right)$ pour $x\neq 0$. Les inégalités $-|x|\le f(x)\le |x|$ permettent-elles de conclure que $\lim_{x\to0}f(x)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Applications du théorème des gendarmes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $-|x|\le f(x)\le |x|$ pour $x\neq 0$, alors $\lim_{x\to0}f(x)=0$`, r`si $1-\frac1x\le f(x)\le 1+\frac1x$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=1$`, r`si $g(x)\le f(x)\le h(x)$, $\lim g=0$ et $\lim h=1$, alors $\lim f=\frac12$`, r`si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=\ell$, alors $\lim f=\ell$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Encadrement autour de 4`, prompt: r`Pour tout $x>0$, on a $4-\frac{1}{x}\le f(x)\le 4+\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Limite de $f(x)/x$ encadrée`, prompt: r`Pour tout $x>0$, on a $2x-1\le f(x)\le 2x+1$. Quelle est la limite de $\frac{f(x)}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Limite de $\cos x/x$`, prompt: r`Soit $f(x)=\frac{\cos x}{x}$ pour $x>0$. On a $-\frac{1}{x}\le f(x)\le\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Bornes infinies`, prompt: r`Si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=+\infty$, peut-on appliquer le théorème des gendarmes avec une limite finie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur les gendarmes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=5$, alors $\lim f=5$`, r`si $g(x)\le f(x)\le h(x)$, $\lim g=0$ et $\lim h=1$, alors $\lim f$ existe toujours`, r`si $|f(x)-2|\le |x|$, alors $\lim_{x\to0}f(x)=2$`, r`pour tout $x>0$, $-\frac1x\le\frac{\cos x}{x}\le\frac1x$, donc $\frac{\cos x}{x}\to0$ en $+\infty$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Limite de $f(x)/x$ encadrée autour de 3`, prompt: r`Pour tout $x>0$, on a $3x-2\le f(x)\le 3x+2$. Quelle est la limite de $\frac{f(x)}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-continuite-p4-s2": [
    { title: r`Encadrement par $1/x$`, prompt: r`Pour tout $x>0$, on a $|f(x)-3|\le\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Variante avec la valeur absolue`, prompt: r`Si $|f(x)-\ell|\le h(x)$ au voisinage de $a$ et si $\lim h=0$, alors :`, type: "qcm", options: [r`$\lim f=\ell$`, r`$\lim f=0$`, r`$\lim f=+\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cas $\ell=0$`, prompt: r`Si $0\le|f(x)|\le g(x)$ au voisinage de $a$ et si $\lim g=0$, a-t-on $\lim f=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Encadrement par $1/x^2$`, prompt: r`Pour tout $x>0$, on a $|f(x)-5|\le\frac{1}{x^2}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Hypothèses de la variante`, prompt: r`La variante avec la valeur absolue s'applique lorsque :`, type: "qcm", options: [r`$|f(x)-\ell|\le h(x)$ et $\lim h=+\infty$`, r`$|f(x)-\ell|\ge h(x)$ et $\lim h=0$`, r`$|f(x)-\ell|\le h(x)$ et $\lim h=0$`, r`$|f(x)|\le h(x)$ et $\lim h=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration par $|x|$`, prompt: r`Pour tout $x\neq 0$, on a $|f(x)|\le |x|$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $\sin x/x$`, prompt: r`Soit $f(x)=\frac{\sin x}{x}$ pour $x>0$. On a $|f(x)|\le\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$+\infty$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite imposée par l'encadrement`, prompt: r`Si $|f(x)-1|\le |x|$ au voisinage de $0$, la limite de $f(x)$ lorsque $x$ tend vers $0$ est-elle $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la valeur absolue`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $|f(x)-\ell|\le h(x)$ et $\lim h=0$, alors $\lim f=\ell$`, r`si $|f(x)-2|\le |x|$, alors $\lim_{x\to0}f(x)=0$`, r`si $0\le|f(x)|\le g(x)$ et $\lim g=0$, alors $\lim f=0$`, r`l'inégalité $|f(x)-\ell|\le h(x)$ équivaut à $\ell-h(x)\le f(x)\le \ell+h(x)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Encadrement autour de 4`, prompt: r`Pour tout $x>0$, on a $|f(x)-4|\le\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Encadrement par $x^2$ en 0`, prompt: r`Pour tout $x\neq 0$, on a $|f(x)-2|\le x^2$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite de $x\sin(1/x)$`, prompt: r`Soit $f(x)=x\sin\left(\frac{1}{x}\right)$ pour $x\neq 0$. On a $0\le|f(x)|\le |x|$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $0$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`elle n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite en $+\infty$`, prompt: r`Si $|f(x)-3|\le\frac{1}{x}$ pour $x>0$, la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ est-elle $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Applications de la variante`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $|f(x)-1|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=1$`, r`si $|f(x)|\le x^2$, alors $\lim_{x\to0}f(x)=0$`, r`si $\left|\frac{\sin x}{x}\right|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}\frac{\sin x}{x}=0$`, r`si $|f(x)-2|\le |x|$, alors $\lim_{x\to0}f(x)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Encadrement autour de 7`, prompt: r`Pour tout $x>0$, on a $|f(x)-7|\le\frac{1}{x}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Limite de $(f(x)-3)/x$`, prompt: r`Pour tout $x\neq 0$, on a $|f(x)-3|\le x^2$. Quelle est la limite de $\frac{f(x)-3}{x}$ lorsque $x$ tend vers $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limite de $3+\cos x/x^2$`, prompt: r`Soit $f(x)=3+\frac{\cos x}{x^2}$ pour $x>0$. On a $|f(x)-3|\le\frac{1}{x^2}$. Quelle est la limite de $f(x)$ lorsque $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Limite incompatible`, prompt: r`Si $|f(x)-4|\le\frac{1}{x}$ pour $x>0$, peut-on avoir $\lim_{x\to+\infty}f(x)=5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur la valeur absolue`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $|f(x)-2|\le |x|$, alors $\lim_{x\to0}f(x)=0$`, r`si $|f(x)-\ell|\le h(x)$ et $\lim h=0$, alors $\lim f=\ell$`, r`si $0\le|f(x)|\le g(x)$ et $\lim g=0$, alors $\lim f=0$`, r`si $|f(x)-3|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=3$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Limite de $x(f(x)-2)$`, prompt: r`Pour tout $x>0$, on a $|f(x)-2|\le\frac{1}{x^2}$. Quelle est la limite de $x(f(x)-2)$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-continuite-p4-s3": [
    { title: r`Limite de $\ln x/x$`, prompt: r`Quelle est la limite de $\frac{\ln x}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $e^x/x$`, prompt: r`La limite de $\frac{e^x}{x}$ lorsque $x$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$e$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`La limite de $x\ln x$ lorsque $x$ tend vers $0^+$ est-elle $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $(2x+3\ln x)/x$`, prompt: r`Quelle est la limite de $\frac{2x+3\ln x}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Limite de $\ln x/\sqrt{x}$`, prompt: r`La limite de $\frac{\ln x}{\sqrt{x}}$ lorsque $x$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $(x+1)/e^x$`, prompt: r`Quelle est la limite de $\frac{x+1}{e^x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $x^n e^x$ en $-\infty$`, prompt: r`Pour $n\ge 1$, la limite de $x^n e^x$ lorsque $x$ tend vers $-\infty$ est :`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $e^x/x^2$`, prompt: r`La limite de $\frac{e^x}{x^2}$ lorsque $x$ tend vers $+\infty$ est-elle $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites de référence`, prompt: r`Cocher les limites correctes.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x}=0$`, r`$\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$`, r`$\lim_{x\to+\infty}\frac{x}{e^x}=+\infty$`, r`$\lim_{x\to0^+}x\ln x=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Limite de $x/e^x$`, prompt: r`La limite de $\frac{x}{e^x}$ lorsque $x$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$e$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite de $\ln x/x^3$`, prompt: r`Quelle est la limite de $\frac{\ln x}{x^3}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $x^2/e^x$`, prompt: r`La limite de $\frac{x^2}{e^x}$ lorsque $x$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $x^2e^x$ en $-\infty$`, prompt: r`La limite de $x^2e^x$ lorsque $x$ tend vers $-\infty$ est-elle $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Croissances comparées`, prompt: r`Cocher les limites correctes.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x^2}=0$`, r`$\lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty$`, r`$\lim_{x\to-\infty}x^2e^x=0$`, r`$\lim_{x\to0^+}x\ln x=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $(3e^x-x)/e^x$`, prompt: r`Quelle est la limite de $\frac{3e^x-x}{e^x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Limite de $(\ln x)^2/x$`, prompt: r`Quelle est la limite de $\frac{(\ln x)^2}{x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limite de $\sqrt{x}/x$`, prompt: r`La limite de $\frac{\sqrt{x}}{x}$ lorsque $x$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Limite de $\ln x/x$ en $0^+$`, prompt: r`La limite de $\frac{\ln x}{x}$ lorsque $x$ tend vers $0^+$ est-elle $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur les croissances comparées`, prompt: r`Cocher les limites correctes.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{\sqrt{x}}=0$`, r`$\lim_{x\to+\infty}\frac{e^x}{x}=0$`, r`$\lim_{x\to0^+}x\ln x=0$`, r`$\lim_{x\to+\infty}\frac{x}{e^x}=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Limite de $(2e^x+3x)/e^x$`, prompt: r`Quelle est la limite de $\frac{2e^x+3x}{e^x}$ lorsque $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "tle-continuite-p5-s0": [
    { title: r`Asymptote horizontale de $1/x$`, prompt: r`Quelle est l'ordonnée $L$ de l'asymptote horizontale $y=L$ à la courbe de $f(x)=\frac{1}{x}$ en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite égale à 2`, prompt: r`Si $\lim_{x\to+\infty}f(x)=2$, alors la droite d'équation :`, type: "qcm", options: [r`$x=2$ est asymptote verticale`, r`$y=0$ est asymptote horizontale`, r`$y=2$ est asymptote horizontale en $+\infty$`, r`$y=2$ est asymptote verticale`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite égale à $-1$ en $-\infty$`, prompt: r`Si $\lim_{x\to-\infty}f(x)=-1$, la droite d'équation $y=-1$ est-elle asymptote horizontale à la courbe en $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Asymptote de $3+1/x$`, prompt: r`Soit $f(x)=3+\frac{1}{x}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Courbe de $\sin x/x$`, prompt: r`La courbe de $f(x)=\frac{\sin x}{x}$ en $+\infty$ :`, type: "qcm", options: [r`elle admet pour asymptote horizontale $y=0$ en $+\infty$`, r`elle admet pour asymptote verticale $x=0$`, r`elle n'admet pas d'asymptote`, r`elle admet pour asymptote horizontale $y=1$ en $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Asymptote de $2-1/x^2$`, prompt: r`Soit $f(x)=2-\frac{1}{x^2}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Asymptote de $3+2/x$`, prompt: r`Soit $f(x)=3+\frac{2}{x}$. En $+\infty$, la courbe de $f$ admet :`, type: "qcm", options: [r`une asymptote verticale $x=3$`, r`une asymptote horizontale $y=0$`, r`une asymptote oblique $y=3x$`, r`une asymptote horizontale $y=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Même limite aux deux bouts`, prompt: r`Si $\lim_{x\to+\infty}f(x)=4$ et $\lim_{x\to-\infty}f(x)=4$, la droite $y=4$ est-elle asymptote horizontale aux deux bouts ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de l'asymptote horizontale`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to+\infty}f(x)=5$, alors $y=5$ est asymptote horizontale en $+\infty$`, r`si $\lim_{x\to-\infty}f(x)=5$, alors $y=5$ est asymptote horizontale en $-\infty$`, r`une courbe peut traverser son asymptote horizontale`, r`si $\lim_{x\to+\infty}f(x)=+\infty$, alors $y=+\infty$ est asymptote horizontale`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Asymptote de $1+\sin x/x$`, prompt: r`La courbe de $f(x)=1+\frac{\sin x}{x}$ en $+\infty$ admet pour asymptote horizontale :`, type: "qcm", options: [r`$y=0$`, r`$y=1$`, r`$y=2$`, r`$x=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Asymptote de $4+3/x$ en $-\infty$`, prompt: r`Soit $f(x)=4+\frac{3}{x}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $-\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Asymptote de $2+\cos x/x$`, prompt: r`Soit $f(x)=2+\frac{\cos x}{x}$ pour $x>0$. En $+\infty$, la droite $y=2$ est :`, type: "qcm", options: [r`une asymptote verticale`, r`une asymptote oblique`, r`une asymptote horizontale`, r`n'est pas une asymptote`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Deux asymptotes horizontales`, prompt: r`Si $\lim_{x\to+\infty}f(x)=L$ et $\lim_{x\to-\infty}f(x)=L'$ avec $L$ et $L'$ distincts, la courbe a-t-elle deux asymptotes horizontales distinctes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de l'asymptote horizontale`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to+\infty}f(x)=3$, alors $y=3$ est asymptote horizontale en $+\infty$`, r`si $\lim_{x\to-\infty}f(x)=3$, alors $y=3$ est asymptote horizontale en $-\infty$`, r`une asymptote horizontale est une droite d'équation $x=L$`, r`la courbe de $f(x)=\frac{\sin x}{x}$ coupe son asymptote horizontale $y=0$ une infinité de fois`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Asymptote de $5+2/x^3$`, prompt: r`Soit $f(x)=5+\frac{2}{x^3}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Asymptote d'une fraction rationnelle`, prompt: r`Soit $f(x)=\frac{3x^2+2x+1}{x^2+1}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Asymptote de $(2x+1)/(x-1)$`, prompt: r`Soit $f(x)=\frac{2x+1}{x-1}$. En $+\infty$, la courbe de $f$ admet :`, type: "qcm", options: [r`une asymptote horizontale $y=1$`, r`une asymptote horizontale $y=0$`, r`aucune asymptote`, r`une asymptote horizontale $y=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Position par rapport à l'asymptote`, prompt: r`Si $\lim_{x\to+\infty}f(x)=3$, la courbe de $f$ peut-elle être au-dessus de l'asymptote $y=3$ pour certaines valeurs de $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les asymptotes horizontales`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to+\infty}f(x)=L$, alors $y=L$ est asymptote horizontale en $+\infty$`, r`si $\lim_{x\to-\infty}f(x)=L$, alors $x=L$ est asymptote horizontale en $-\infty$`, r`la courbe de $f(x)=3+\frac{1}{x}$ admet $y=3$ pour asymptote horizontale en $+\infty$ et en $-\infty$`, r`une asymptote horizontale peut être traversée par la courbe`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Asymptote de $(4x+3)/(x+1)$`, prompt: r`Soit $f(x)=\frac{4x+3}{x+1}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe en $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-continuite-p5-s1": [
    { title: r`Valeur interdite de $1/(x-3)$`, prompt: r`Soit $f(x)=\frac{1}{x-3}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Limite infinie en $2^+$`, prompt: r`Si $\lim_{x\to2^+}f(x)=+\infty$, alors :`, type: "qcm", options: [r`$y=2$ est asymptote horizontale`, r`$x=0$ est asymptote verticale`, r`$y=2$ est asymptote verticale`, r`$x=2$ est asymptote verticale`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Asymptote de $1/(x+5)$`, prompt: r`La droite d'équation $x=-5$ est-elle asymptote verticale à la courbe de $f(x)=\frac{1}{x+5}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur interdite de $2/(x-4)$`, prompt: r`Soit $f(x)=\frac{2}{x-4}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Limite à gauche en $1$`, prompt: r`Soit $f(x)=\frac{1}{x-1}$. Quelle est la limite de $f$ lorsque $x$ tend vers $1^-$ ?`, type: "qcm", options: [r`$\lim_{x\to1^-}f(x)=+\infty$`, r`$\lim_{x\to1^-}f(x)=-\infty$`, r`$\lim_{x\to1^-}f(x)=0$`, r`$f$ n'admet pas de limite en $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur interdite de $1/(x+2)$`, prompt: r`Soit $f(x)=\frac{1}{x+2}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Asymptote de $1/(x-1)^2$`, prompt: r`Soit $f(x)=\frac{1}{(x-1)^2}$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "qcm", options: [r`$\lim_{x\to1}f(x)=+\infty$`, r`$\lim_{x\to1}f(x)=0$`, r`$\lim_{x\to1^+}f(x)=-\infty$`, r`$\lim_{x\to1^-}f(x)=-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur interdite sans asymptote`, prompt: r`La droite d'équation $x=2$ est-elle asymptote verticale à la courbe de $f(x)=\frac{x-2}{x-2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître une asymptote verticale`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to a^+}f(x)=+\infty$, alors $x=a$ est asymptote verticale`, r`si $\lim_{x\to a}f(x)=0$, alors $x=a$ est asymptote verticale`, r`le point $a$ est une borne du domaine de définition, souvent une valeur interdite`, r`pour $f(x)=\frac{1}{x-1}$, on a $\lim_{x\to1^+}f(x)=+\infty$ et $\lim_{x\to1^-}f(x)=-\infty$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Asymptote de $1/(x+3)$`, prompt: r`Quelle est l'équation de l'asymptote verticale à la courbe de $f(x)=\frac{1}{x+3}$ ?`, type: "qcm", options: [r`$y=-3$`, r`$x=3$`, r`$x=-3$`, r`$y=3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Asymptote de $(3x-2)/(x+4)$`, prompt: r`Soit $f(x)=\frac{3x-2}{x+4}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Limite de $(x+1)/(x-2)$ en $2^+$`, prompt: r`Soit $f(x)=\frac{x+1}{x-2}$. Que vaut $\lim_{x\to2^+}f(x)$ ?`, type: "qcm", options: [r`$\lim_{x\to2^+}f(x)=0$`, r`$\lim_{x\to2^+}f(x)=-\infty$`, r`$x=2$ n'est pas une asymptote verticale`, r`$\lim_{x\to2^+}f(x)=+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limites à gauche et à droite en $1$`, prompt: r`Pour $f(x)=\frac{1}{(x-1)^2}$, les limites de $f$ à gauche et à droite en $1$ sont-elles toutes deux égales à $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés des asymptotes verticales`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to a^-}f(x)=-\infty$, alors $x=a$ est asymptote verticale`, r`pour $f(x)=\frac{1}{(x-1)^2}$, on a $\lim_{x\to1}f(x)=+\infty$`, r`une même courbe peut avoir une asymptote verticale et une asymptote horizontale`, r`si $\lim_{x\to a}f(x)=3$, alors $x=a$ est asymptote verticale`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Asymptote de $(2x+1)/(x^2-1)$`, prompt: r`Soit $f(x)=\frac{2x+1}{x^2-1}$. Quelle est la plus grande valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Valeur interdite éliminable`, prompt: r`Soit $f(x)=\frac{x^2+3x+2}{x^2-1}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite de $(2x-1)/(x+1)^2$ en $-1$`, prompt: r`Soit $f(x)=\frac{2x-1}{(x+1)^2}$. Que vaut $\lim_{x\to-1}f(x)$ ?`, type: "qcm", options: [r`$\lim_{x\to-1}f(x)=+\infty$`, r`$\lim_{x\to-1}f(x)=0$`, r`$\lim_{x\to-1}f(x)=-\infty$`, r`$x=-1$ n'est pas une asymptote verticale`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Asymptote de $(x+1)/(x^2-1)$`, prompt: r`La droite d'équation $x=-1$ est-elle asymptote verticale à la courbe de $f(x)=\frac{x+1}{x^2-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur les asymptotes verticales`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to a}f(x)=+\infty$, alors $y=a$ est asymptote verticale`, r`pour $f(x)=\frac{1}{x+2}$, on a $\lim_{x\to-2^+}f(x)=+\infty$`, r`pour $f(x)=\frac{1}{x+2}$, on a $\lim_{x\to-2^-}f(x)=-\infty$`, r`la droite $x=0$ est asymptote verticale à la courbe de $g(x)=\frac{1}{x}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Valeur interdite éliminable`, prompt: r`Soit $f(x)=\frac{x^2-5x+6}{x^2-4}$. Quelle est la valeur interdite $a$ telle que la droite $x=a$ soit asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "tle-continuite-p5-s2": [
    { title: r`Pente de l'asymptote de $2x+1+1/x$`, prompt: r`Soit $f(x)=2x+1+\frac{1}{x}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Écart tendant vers $0$`, prompt: r`Si $\lim_{x\to+\infty}\bigl(f(x)-(2x+1)\bigr)=0$, alors :`, type: "qcm", options: [r`$y=2x+1$ est asymptote oblique à la courbe en $+\infty$`, r`$y=2x+1$ est asymptote horizontale à la courbe en $+\infty$`, r`$y=2x+1$ est asymptote verticale à la courbe`, r`la courbe n'admet aucune asymptote en $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Asymptote de $3x-2+1/x$`, prompt: r`La droite d'équation $y=3x-2$ est-elle asymptote oblique à la courbe de $f(x)=3x-2+\frac{1}{x}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de $x+5+1/(x-1)$`, prompt: r`Soit $f(x)=x+5+\frac{1}{x-1}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Asymptote de $2x+3+1/x$`, prompt: r`Soit $f(x)=2x+3+\frac{1}{x}$. En $+\infty$, la courbe de $f$ admet pour asymptote :`, type: "qcm", options: [r`$y=3$`, r`$y=2x$`, r`$y=2x+3$`, r`$x=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de $4x+7+1/x^2$`, prompt: r`Soit $f(x)=4x+7+\frac{1}{x^2}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Position de $x+2+1/x$ en $+\infty$`, prompt: r`Soit $f(x)=x+2+\frac{1}{x}$. Pour $x>0$, la courbe de $f$ est :`, type: "qcm", options: [r`en dessous de l'asymptote $y=x+2$`, r`au-dessus de l'asymptote $y=x+2$`, r`confondue avec l'asymptote $y=x+2$`, r`sans rapport avec l'asymptote $y=x+2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Position de $2x+1+3/x$ en $-\infty$`, prompt: r`Pour $x<0$, la courbe de $f(x)=2x+1+\frac{3}{x}$ est-elle au-dessus de son asymptote oblique $y=2x+1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Définition de l'asymptote oblique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $\lim_{x\to+\infty}(f(x)-(ax+b))=0$ avec $a\neq0$, alors $y=ax+b$ est asymptote oblique en $+\infty$`, r`si $\lim_{x\to-\infty}(f(x)-(ax+b))=0$ avec $a\neq0$, alors $y=ax+b$ est asymptote oblique en $-\infty$`, r`une asymptote oblique a pour équation $x=a$`, r`dire que $f(x)-(ax+b)\to0$ signifie que l'écart vertical entre la courbe et la droite tend vers $0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Asymptote de $3x-1+2/(x+1)$`, prompt: r`Soit $f(x)=3x-1+\frac{2}{x+1}$. En $+\infty$, la courbe de $f$ admet pour asymptote :`, type: "qcm", options: [r`$y=3x+1$`, r`$y=3x-2$`, r`$y=2x-1$`, r`$y=3x-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine de $(x^2+2x+3)/x$`, prompt: r`Soit $f(x)=\frac{x^2+2x+3}{x}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Asymptote de $(x^2+1)/x$`, prompt: r`Soit $f(x)=\frac{x^2+1}{x}$. En $+\infty$, la courbe de $f$ admet :`, type: "qcm", options: [r`pour asymptote oblique la droite $y=x$`, r`pour asymptote horizontale la droite $y=1$`, r`pour asymptote oblique la droite $y=x+1$`, r`aucune asymptote`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Asymptote de $(2x^2+x+1)/x$`, prompt: r`La droite d'équation $y=2x+1$ est-elle asymptote oblique à la courbe de $f(x)=\frac{2x^2+x+1}{x}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de l'asymptote oblique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la droite d'équation $y=2x+3$ est oblique car $a=2\neq0$`, r`la droite d'équation $y=5$ est une asymptote oblique`, r`pour $f(x)=3x-2+\frac{1}{x}$, la droite $y=3x-2$ est asymptote oblique en $+\infty$ et en $-\infty$`, r`si $f(x)-(ax+b)\to0$ en $+\infty$, alors la courbe se rapproche de la droite $y=ax+b$ lorsque $x\to+\infty$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine de $(2x^2+3x+1)/x$`, prompt: r`Soit $f(x)=\frac{2x^2+3x+1}{x}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Ordonnée à l'origine de $(2x^2-x+3)/x$`, prompt: r`Soit $f(x)=\frac{2x^2-x+3}{x}$. L'asymptote oblique en $+\infty$ a pour équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Position de $x+2/x$ en $+\infty$`, prompt: r`Soit $f(x)=x+\frac{2}{x}$. Pour $x>0$, la courbe de $f$ est :`, type: "qcm", options: [r`en dessous de son asymptote oblique $y=x$`, r`confondue avec son asymptote oblique $y=x$`, r`au-dessus de son asymptote oblique $y=x$`, r`sans asymptote oblique`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Asymptote de $(x^2+3x+1)/x$`, prompt: r`La droite d'équation $y=x+1$ est-elle asymptote oblique à la courbe de $f(x)=\frac{x^2+3x+1}{x}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur les asymptotes obliques`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=\frac{x^2+1}{x}$, on a $f(x)-x=\frac{1}{x}$`, r`pour $f(x)=\frac{x^2+1}{x}$, la droite $y=x$ est asymptote oblique en $+\infty$ et en $-\infty$`, r`si $f(x)=2x+1+\frac{3}{x-1}$, alors la droite $y=2x+1$ est asymptote oblique en $+\infty$ et en $-\infty$`, r`toute asymptote oblique a pour équation $y=b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Ordonnée à l'origine de $(x^2-3x+2)/(x-1)$`, prompt: r`Soit $f(x)=\frac{x^2-3x+2}{x-1}$. La courbe de $f$ admet en $+\infty$ une asymptote oblique d'équation $y=ax+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "tle-continuite-p5-s3": [
    { title: r`Calcul de $a$ pour $(x^2+1)/(x-1)$`, prompt: r`Soit $f(x)=\frac{x^2+1}{x-1}$. Quelle est la valeur de $a=\lim_{x\to+\infty}\frac{f(x)}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite infinie pour $f(x)/x$`, prompt: r`Lorsque $\lim_{x\to+\infty}\frac{f(x)}{x}=+\infty$, alors :`, type: "qcm", options: [r`on a nécessairement une asymptote oblique en $+\infty$`, r`il n'y a pas d'asymptote oblique en $+\infty$, on parle alors de branche parabolique`, r`l'asymptote est nécessairement horizontale`, r`on a $a=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Asymptote de $x+1+2/(x-1)$`, prompt: r`La droite d'équation $y=x+1$ est-elle asymptote oblique à la courbe de $f(x)=x+1+\frac{2}{x-1}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul de $b$ pour $(x^2+1)/(x-1)$`, prompt: r`Soit $f(x)=\frac{x^2+1}{x-1}$ et $a=1$. Quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Asymptote de $(x^2+1)/(x-1)$`, prompt: r`Soit $f(x)=\frac{x^2+1}{x-1}$. Quelle est l'asymptote oblique à la courbe de $f$ en $+\infty$ ?`, type: "qcm", options: [r`$y=x$`, r`$y=x+2$`, r`$y=x-1$`, r`$y=x+1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calcul de $b$ pour $(3x^2-2x+5)/x$`, prompt: r`Soit $f(x)=\frac{3x^2-2x+5}{x}$. Après avoir trouvé $a=3$, quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Calcul de $b$ par la méthode`, prompt: r`Soit $f(x)=\frac{x^2+1}{x-1}$. On pose $a=1$. Que vaut $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "qcm", options: [r`$b=0$`, r`$b=-1$`, r`$b=1$`, r`$b=+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Asymptote de $2x+3+1/x$`, prompt: r`La droite d'équation $y=2x$ est-elle asymptote oblique à la courbe de $f(x)=2x+3+\frac{1}{x}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Étapes de la méthode`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`on calcule d'abord $a=\lim_{x\to+\infty}\frac{f(x)}{x}$`, r`si $a$ est un réel non nul et si $b=\lim_{x\to+\infty}(f(x)-ax)$ est un réel, alors $y=ax+b$ est asymptote oblique en $+\infty$`, r`si $b=+\infty$, alors la droite d'équation $y=ax+b$ n'est pas une asymptote oblique`, r`si $a=0$, la droite $y=b$ est une asymptote oblique`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Asymptote de $(2x^2-x+3)/x$`, prompt: r`Soit $f(x)=\frac{2x^2-x+3}{x}$. Quelle est l'asymptote oblique à la courbe de $f$ en $+\infty$ ?`, type: "qcm", options: [r`$y=2x-1$`, r`$y=2x+1$`, r`$y=2x-3$`, r`$y=2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de $b$ pour $(2x^2+5x-1)/(x+1)$`, prompt: r`Soit $f(x)=\frac{2x^2+5x-1}{x+1}$. Après avoir trouvé $a=2$, quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Méthode pour $(x^2+3x+1)/(x+1)$`, prompt: r`Soit $f(x)=\frac{x^2+3x+1}{x+1}$. Que donne la méthode de l'asymptote oblique en $+\infty$ ?`, type: "qcm", options: [r`$a=1$ et $b=3$, donc $y=x+3$`, r`$a=1$ et $b=2$, donc $y=x+2$`, r`$a=2$ et $b=1$, donc $y=2x+1$`, r`pas d'asymptote oblique`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Asymptote de $(2x^2+1)/x$`, prompt: r`La courbe de $f(x)=\frac{2x^2+1}{x}$ admet-elle une asymptote oblique en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Applications de la méthode`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=\frac{x^2+1}{x-1}$, on a $a=1$`, r`pour $f(x)=\frac{x^2+1}{x-1}$, on a $b=1$`, r`pour $f(x)=\frac{x^2+1}{x-1}$, l'asymptote oblique est $y=x+2$`, r`pour $g(x)=\frac{3x-1}{x+2}$, on a $a=0$ et il n'y a pas d'asymptote oblique`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Calcul de $b$ pour $(2x^2+3)/(x-1)$`, prompt: r`Soit $f(x)=\frac{2x^2+3}{x-1}$. Après avoir trouvé $a=2$, quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Calcul de $b$ pour $(x^3-2x^2+1)/x^2$`, prompt: r`Soit $f(x)=\frac{x^3-2x^2+1}{x^2}$. Après avoir trouvé $a=1$, quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Méthode pour $(2x+1)/(x-1)$`, prompt: r`Soit $f(x)=\frac{2x+1}{x-1}$. Que donne la méthode de l'asymptote oblique en $+\infty$ ?`, type: "qcm", options: [r`$a=2$ et $b=1$, donc une asymptote oblique $y=2x+1$`, r`$a=1$ et $b=2$, donc une asymptote oblique $y=x+2$`, r`$a=0$ et $b=2$, donc une asymptote oblique $y=2$`, r`$a=0$ et $b=2$, donc pas d'asymptote oblique mais une asymptote horizontale $y=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Asymptote de $(x^2+x)/(x-1)$`, prompt: r`La droite d'équation $y=x+1$ est-elle asymptote oblique à la courbe de $f(x)=\frac{x^2+x}{x-1}$ en $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur la méthode`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=\frac{x^2+1}{x-1}=\frac{2}{x-1}+x+1$, la droite $y=x+1$ est asymptote oblique`, r`pour $f(x)=\frac{x^2+1}{x-1}$, on obtient $b=2$`, r`pour $g(x)=2x+3+\frac{1}{x}$, on obtient $a=2$ et $b=3$`, r`pour $h(x)=\frac{3x-1}{x+2}=3-\frac{7}{x+2}$, on obtient $a=0$, donc pas d'asymptote oblique`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Calcul de $b$ pour $(3x^2+2x+1)/(x+1)$`, prompt: r`Soit $f(x)=\frac{3x^2+2x+1}{x+1}$. Après avoir trouvé $a=3$, quelle est la valeur de $b=\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "tle-continuite-p9-s0": [
    { title: r`Limite en un point où f n'est pas définie`, prompt: r`La limite de $f(x)=\frac{x^2-1}{x-1}$ quand $x$ tend vers $1$ est :`, type: "qcm", options: [r`$2$`, r`$0$`, r`$1$`, r`elle n'existe pas car $f(1)$ n'est pas définie`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite d'un quotient qui s'annule`, prompt: r`Quelle est la limite de $\frac{x^2-4}{x-2}$ quand $x$ tend vers $2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Limite de 1 sur x en 0`, prompt: r`La limite $\lim_{x\to0}\frac{1}{x}$ :`, type: "qcm", options: [r`vaut $+\infty$`, r`n'existe pas : la limite à droite vaut $+\infty$ et la limite à gauche vaut $-\infty$`, r`vaut $0$`, r`vaut $\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite et valeur en un point`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0}\frac{1}{x^2}=+\infty$`, r`$\lim_{x\to0}\frac{1}{x}=+\infty$`, r`La limite en $a$ de $f$ ne dépend pas de $f(a)$.`, r`Si $f(a)$ n'est pas définie, alors $f$ n'a pas de limite en $a$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Limite de 1 sur x en plus l'infini`, prompt: r`Quelle est la limite de $\frac{1}{x}$ quand $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Reconnaître une forme indéterminée`, prompt: r`Parmi les expressions suivantes, laquelle est une forme indéterminée ?`, type: "qcm", options: [r`$+\infty+\infty$`, r`$\frac{1}{+\infty}$`, r`$0\times\infty$`, r`$+\infty\times2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Opérations sur l'infini`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$+\infty-\infty$ est une forme indéterminée.`, r`$0\times\infty$ est une forme indéterminée.`, r`$\frac{\infty}{\infty}=1$`, r`On n'écrit jamais « $\lim f=\infty$ » sans préciser $+\infty$ ou $-\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Limite indépendante de la valeur en 1`, prompt: r`Soit $f$ définie par $f(x)=\frac{x^2-1}{x-1}$ pour $x\ne1$ et $f(1)=5$. Quelle est la limite de $f$ en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Existence d'une limite en 1`, prompt: r`La fonction $f$ définie par $f(x)=\frac{x^2-1}{x-1}$ pour $x\ne1$ admet-elle une limite en $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Limite avec racine carrée en moins l'infini`, prompt: r`Quelle est la limite de $\sqrt{x^2+1}+x$ quand $x$ tend vers $-\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Ce que garantit le TVI`, prompt: r`Soit $f$ une fonction continue sur $[0,2]$ avec $f(0)=1$ et $f(2)=3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=2$ n'a pas de solution dans $[0,2]$`, r`L'équation $f(x)=2$ admet exactement deux solutions dans $[0,2]$`, r`L'équation $f(x)=2$ admet une unique solution dans $[0,2]$`, r`L'équation $f(x)=2$ admet au moins une solution dans $[0,2]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Hypothèses et réciproque du TVI`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le TVI dit : si $f$ est continue sur $[a,b]$, alors toute valeur entre $f(a)$ et $f(b)$ est atteinte.`, r`La réciproque du TVI est vraie : si toute valeur entre $f(a)$ et $f(b)$ est atteinte, alors $f$ est continue sur $[a,b]$.`, r`L'hypothèse de continuité du TVI porte sur tout l'intervalle $[a,b]$.`, r`Si $f(a)f(b)<0$ et $f$ continue sur $[a,b]$, alors l'équation $f(x)=0$ admet une solution dans $]a,b[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Racine malgré un produit positif`, prompt: r`La fonction $f(x)=(x-1)^2$ vérifie $f(0)f(2)=1>0$ et s'annule en $1$. Combien de solutions l'équation $f(x)=0$ admet-elle dans $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Unicité sans stricte monotonie`, prompt: r`La fonction $f(x)=x^3-x$ vérifie $f(-2)<0<f(2)$. L'équation $f(x)=0$ admet-elle une unique solution dans $[-2,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`TVI sur un intervalle ouvert`, prompt: r`La fonction $f(x)=\frac{1}{x}$ sur $]0,2]$ vérifie $\lim_{x\to0^+}f(x)=+\infty$ et $f(2)=\frac12$. L'équation $f(x)=0$ admet-elle une solution dans $]0,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Produit positif aux bornes`, prompt: r`Soit $f$ une fonction continue sur $[0,2]$ telle que $f(0)f(2)>0$. Que peut-on conclure sur l'équation $f(x)=0$ dans $[0,2]$ ?`, type: "qcm", options: [r`On ne peut rien conclure : elle peut avoir des solutions ou ne pas en avoir`, r`Elle n'admet aucune solution dans $[0,2]$`, r`Elle admet exactement une solution dans $[0,2]$`, r`Elle admet au moins une solution dans $[0,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Prolongement par continuité de x ln x`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Quelle est la limite de $f(x)$ quand $x$ tend vers $0$ par valeurs supérieures ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Nombre de solutions de x au cube moins x`, prompt: r`Combien de solutions l'équation $x^3-x=0$ admet-elle dans $[-2,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Racine malgré un produit positif`, prompt: r`La fonction $f(x)=x^2$ sur $[-1,2]$ vérifie $f(-1)f(2)=4>0$ et s'annule en $0$. L'équation $f(x)=0$ admet-elle une solution dans $[-1,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Pièges de rédaction`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour conclure à l'unicité d'une solution de $f(x)=0$, il faut démontrer la stricte monotonie de $f$ sur l'intervalle considéré.`, r`La fonction $f(x)=x^2$ n'est pas strictement monotone sur $\mathbb{R}$ et n'y est pas injective.`, r`La fonction $f(x)=\frac{1}{x}$ est strictement décroissante sur $\mathbb{R}^*$.`, r`Pour prolonger par continuité $f(x)=x\ln x$ en $0$, il faut justifier que $\lim_{x\to0^+}x\ln x=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-limites-fonctions-methodes-s0": [
    { title: r`Limite d'un polynôme en plus l'infini`, prompt: r`La limite en $+\infty$ de $3x^2-5x+2$ est :`, type: "qcm", options: [r`$0$`, r`$3$`, r`$+\infty$`, r`$-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite d'une fraction rationnelle en plus l'infini`, prompt: r`Calculer $\lim_{x\to+\infty}\frac{2x+1}{x-3}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Limite d'une fraction rationnelle`, prompt: r`Vrai ou faux : $\lim_{x\to+\infty}\frac{3x^2-x+1}{2x^2+5x}=\frac{3}{2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite en moins l'infini`, prompt: r`Calculer $\lim_{x\to-\infty}\frac{5x^3-x}{x^3+2x^2}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Racine carrée et signe en moins l'infini`, prompt: r`La limite en $-\infty$ de $\frac{2x+1}{\sqrt{x^2+3}}$ est :`, type: "qcm", options: [r`$2$`, r`$0$`, r`$-\frac{1}{2}$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Terme dominant d'une fraction`, prompt: r`Calculer $\lim_{x\to+\infty}\frac{3x^2+x-1}{x^2-4}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Formes indéterminées`, prompt: r`Parmi les expressions suivantes, lesquelles sont des formes indéterminées classiques ?`, type: "multi", options: [r`$\frac{\infty}{\infty}$`, r`$\infty-\infty$`, r`$0\times\infty$`, r`$\infty+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite d'une racine carrée`, prompt: r`Vrai ou faux : $\lim_{x\to+\infty}\frac{\sqrt{x^2+x}}{x}=2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Racine carrée en moins l'infini`, prompt: r`Calculer $\lim_{x\to-\infty}\frac{3x-2}{\sqrt{4x^2+1}}$.`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Comparaison des degrés`, prompt: r`La limite en $+\infty$ de $\frac{x^2+3x-4}{2x+1}$ est :`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$+\infty$`, r`$2$`, r`$-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Fraction rationnelle en moins l'infini`, prompt: r`Calculer $\lim_{x\to-\infty}\frac{x^2-2x+3}{1-2x^2}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Expression conjuguée`, prompt: r`Vrai ou faux : $\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Développement asymptotique d'une racine`, prompt: r`Calculer $\lim_{x\to+\infty}\left(\sqrt{4x^2+x}-2x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Racine carrée en moins l'infini`, prompt: r`La limite en $-\infty$ de $\sqrt{x^2+x+1}+x$ est :`, type: "qcm", options: [r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`, r`$0$`, r`$-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Asymptote horizontale`, prompt: r`Soit $f(x)=\frac{3x^2-x+1}{2x^2+5x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}f(x)=\frac{3}{2}$`, r`$\lim_{x\to-\infty}f(x)=\frac{3}{2}$`, r`La droite d'équation $y=\frac{3}{2}$ est asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$.`, r`$\lim_{x\to+\infty}f(x)=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racine carrée et signe`, prompt: r`Calculer $\lim_{x\to-\infty}\frac{2x+3}{\sqrt{x^2-x}}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Différence de deux racines`, prompt: r`Calculer $\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-\sqrt{x^2-x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Analyse d'une fraction rationnelle`, prompt: r`Soit $g(x)=\frac{2x^3-x+1}{x^3+4}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}g(x)=2$`, r`$\lim_{x\to-\infty}g(x)=2$`, r`$\lim_{x\to+\infty}g(x)=+\infty$`, r`Pour $x\neq 0$, $g(x)=\frac{2-\frac{1}{x^2}+\frac{1}{x^3}}{1+\frac{4}{x^3}}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Racine carrée et terme dominant`, prompt: r`Calculer $\lim_{x\to+\infty}\left(\sqrt{9x^2+6x+2}-3x\right)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Synthèse : racine carrée et quotient`, prompt: r`La limite en $-\infty$ de $\frac{\sqrt{4x^2+x+1}}{x-2}$ est :`, type: "qcm", options: [r`$2$`, r`$0$`, r`$-1$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-limites-fonctions-methodes-s1": [
    { title: r`Limite en 1 d'un quotient de polynômes`, prompt: r`Calculer la limite $\lim_{x\to1}\dfrac{x^2-1}{x-1}$.`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite en 3 du quotient x carré moins 9 sur x moins 3`, prompt: r`Calculer $\lim_{x\to3}\dfrac{x^2-9}{x-3}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Limite en 5 du quotient x carré moins 25 sur x moins 5`, prompt: r`Calculer $\lim_{x\to5}\dfrac{x^2-25}{x-5}$ et donner la réponse sous forme d'un nombre entier.`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 1 },
    { title: r`Simplification d'un carré parfait`, prompt: r`Pour $x\ne2$, simplifier l'expression $\dfrac{x^2-4x+4}{x-2}$.`, type: "expression", answer: { type: "expression", expected: "x-2", variable: "x" }, difficulty: 1 },
    { title: r`Forme indéterminée avec deux fractions`, prompt: r`Calculer $\lim_{x\to3}\left(\dfrac{1}{x-3}-\dfrac{6}{x^2-9}\right)$.`, type: "qcm", options: [r`$0$`, r`$\dfrac16$`, r`$\dfrac13$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taux d'accroissement d'un cube`, prompt: r`Calculer $\lim_{x\to0}\dfrac{(2+x)^3-8}{x}$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Limites égales à 3`, prompt: r`Parmi les limites suivantes, lesquelles sont égales à $3$ ?`, type: "multi", options: [r`$\lim_{x\to1}\dfrac{x^2+2x}{x}$`, r`$\lim_{x\to0}\dfrac{x^2+3x}{x}$`, r`$\lim_{x\to2}\dfrac{x^3-8}{x-2}$`, r`$\lim_{x\to9}\sqrt{x}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Simplification d'une différence de carrés`, prompt: r`Pour $x\ne\dfrac12$, simplifier l'expression $\dfrac{4x^2-1}{2x-1}$.`, type: "expression", answer: { type: "expression", expected: "2*x+1", variable: "x" }, difficulty: 2 },
    { title: r`Limite d'une racine carrée par la quantité conjuguée`, prompt: r`Calculer $\lim_{x\to0}\dfrac{\sqrt{x+16}-4}{x}$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Limite en 1 du quotient racine de x moins 1 sur x moins 1`, prompt: r`Calculer $\lim_{x\to1}\dfrac{\sqrt{x}-1}{x-1}$.`, type: "qcm", options: [r`$\dfrac12$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limites égales à un demi`, prompt: r`Parmi les limites suivantes, lesquelles sont égales à $\dfrac12$ ?`, type: "multi", options: [r`$\lim_{x\to0}\dfrac{\sqrt{9+3x}-3}{x}$`, r`$\lim_{x\to2}\left(\dfrac{1}{x-2}-\dfrac{2}{x^2-2x}\right)$`, r`$\lim_{x\to0}\dfrac{\sqrt{1+4x}-1}{x}$`, r`$\lim_{x\to4}\dfrac{\sqrt{x}-2}{x-4}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Simplification d'une somme de cubes`, prompt: r`Pour $x\ne-1$, simplifier l'expression $\dfrac{x^3+1}{x+1}$.`, type: "expression", answer: { type: "expression", expected: "x^2-x+1", variable: "x" }, difficulty: 3 },
    { title: r`Limite en 1 d'un quotient avec un cube`, prompt: r`Calculer $\lim_{x\to1}\dfrac{x^2+x-2}{x^3-1}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Double factorisation en 1`, prompt: r`Calculer $\lim_{x\to1}\dfrac{x^2-3x+2}{x^2-4x+3}$.`, type: "qcm", options: [r`$0$`, r`$\dfrac23$`, r`$\dfrac12$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Étude d'une fonction rationnelle prolongée par une limite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\dfrac{x^2-2x-3}{x-3}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $x\ne3$, $f(x)=x+1$.`, r`$\lim_{x\to3}f(x)=4$.`, r`$f(3)=4$.`, r`$\lim_{x\to3}\dfrac{f(x)-4}{x-3}=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Quantité conjuguée avec x carré`, prompt: r`Calculer $\lim_{x\to0}\dfrac{\sqrt{x^2+9}-3}{x^2}$.`, type: "qcm", options: [r`$0$`, r`$\dfrac16$`, r`$\dfrac13$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Différence de deux racines carrées`, prompt: r`Calculer $\lim_{x\to0}\dfrac{\sqrt{4+x}-\sqrt{4-x}}{x}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Taux d'accroissement d'une puissance cinq`, prompt: r`Calculer $\lim_{h\to0}\dfrac{(2+h)^5-32}{h}$ et donner la réponse sous forme d'un nombre entier.`, type: "short", answer: { type: "short", accepted: ["80"] }, difficulty: 5 },
    { title: r`Quantité conjuguée avec un coefficient`, prompt: r`Calculer $\lim_{x\to4}\dfrac{\sqrt{2x+1}-3}{x-4}$.`, type: "qcm", options: [r`$0$`, r`$\dfrac23$`, r`$\dfrac16$`, r`$\dfrac13$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Paramètre rendant la limite finie`, prompt: r`Soit $a$ un réel et $f_a$ la fonction définie sur $\mathbb{R}\setminus\{1\}$ par $f_a(x)=\dfrac{x^2+ax-3}{x-1}$. Déterminer l'unique réel $a$ pour lequel la limite de $f_a$ en $1$ est finie, puis donner la valeur de cette limite.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-limites-fonctions-methodes-s2": [
    { title: r`Limite d'un quotient logarithme puissance`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\ln x}{x^4}$.`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite d'une composée avec le logarithme`, prompt: r`Déterminer $\lim_{x\to+\infty} \ln\left(1+\dfrac{1}{x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Croissances comparées en zéro`, prompt: r`Déterminer $\lim_{x\to 0^+} x^3\ln x$.`, type: "qcm", options: [r`$0$`, r`$-\infty$`, r`$+\infty$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quatre limites à identifier`, prompt: r`Parmi les quatre limites suivantes, lesquelles sont égales à $0$ ?`, type: "multi", options: [r`$\lim_{x\to+\infty} \dfrac{\mathrm{e}^x}{x^2}$`, r`$\lim_{x\to+\infty} \dfrac{\ln x}{x}$`, r`$\lim_{x\to 0^+} x\ln x$`, r`$\lim_{x\to+\infty} \dfrac{x^5}{\mathrm{e}^x}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 1 },
    { title: r`Limite d'une exponentielle composée`, prompt: r`Déterminer $\lim_{x\to 0^+} \mathrm{e}^{x\ln x}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Terme dominant dans un quotient`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{x+\ln x}{x}$.`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur un quotient de logarithme`, prompt: r`L'égalité $\lim_{x\to+\infty} \dfrac{(\ln x)^2}{x}=0$ est-elle vraie ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Limite d'un quotient avec logarithme`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\ln x-x}{x}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Exponentielle contre puissance`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\mathrm{e}^x-x^3}{x^2}$.`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-\infty$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Simplifier une exponentielle de logarithme`, prompt: r`Pour $x>0$, simplifier l'expression $f(x)=\mathrm{e}^{\ln x-\ln(x+1)}$.`, type: "expression", answer: { type: "expression", expected: "x/(x+1)", variable: "x" }, difficulty: 3 },
    { title: r`Affirmations sur des croissances comparées`, prompt: r`Lesquelles des quatre affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty} \dfrac{(\ln x)^2}{x}=0$`, r`$\lim_{x\to+\infty} \dfrac{\mathrm{e}^x}{x^3}=0$`, r`$\lim_{x\to 0^+} \sqrt{x}\,\ln x=0$`, r`$\lim_{x\to+\infty} \mathrm{e}^{-x}\ln x=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Limite finie en zéro d'une composée`, prompt: r`La fonction $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\mathrm{e}^{1/x}$ admet-elle une limite finie quand $x$ tend vers $0^+$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite d'un quotient mêlant exponentielle et polynôme`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{2\mathrm{e}^x+3x^2}{\mathrm{e}^x-x}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Paramètre devant une puissance`, prompt: r`Parmi les valeurs suivantes de $a$, lesquelles vérifient $\lim_{x\to+\infty} \dfrac{(\ln x)^2}{x^a}=0$ ?`, type: "multi", options: [r`$a=1$`, r`$a=\dfrac{1}{2}$`, r`$a=\dfrac{1}{3}$`, r`$a=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit de deux quotients divergents`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\mathrm{e}^x}{x^2\ln x}$.`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$\mathrm{e}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Exponentielle d'un logarithme négatif`, prompt: r`Pour tout réel $x$, simplifier l'expression $f(x)=\mathrm{e}^{-\ln(1+x^2)}$.`, type: "expression", answer: { type: "expression", expected: "1/(1+x^2)", variable: "x" }, difficulty: 4 },
    { title: r`Puissance de logarithme dans une exponentielle`, prompt: r`Pour $x>1$, on pose $f(x)=\dfrac{\mathrm{e}^x}{x^{\ln x}}$. Déterminer $\lim_{x\to+\infty} f(x)$.`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$\mathrm{e}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Comparaison de deux logarithmes`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\ln(x^2+3x+1)}{\ln(x^3+1)}$.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 5 },
    { title: r`Étude complète d'une fonction exponentielle rationnelle`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\dfrac{\mathrm{e}^x}{x^2}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to 0^+} f(x)=+\infty$`, r`$\lim_{x\to+\infty} f(x)=0$`, r`$\lim_{x\to+\infty} \dfrac{f(x)}{x}=+\infty$`, r`$\lim_{x\to+\infty} f(x)\,\mathrm{e}^{-x}=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Asymptote horizontale en plus l'infini`, prompt: r`Soit $F$ la fonction définie sur $\mathbb{R}$ par $F(x)=\dfrac{\mathrm{e}^x}{\mathrm{e}^x+x^2}$. La droite d'équation $y=1$ est-elle asymptote à la courbe de $F$ en $+\infty$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "tle-limites-fonctions-methodes-s3": [
    { title: r`Théorème de comparaison en plus l'infini`, prompt: r`Soient $f$ et $g$ deux fonctions définies au voisinage de $+\infty$. Si $f(x) \ge g(x)$ pour tout $x$ assez grand et si $\lim_{x\to+\infty} g(x) = +\infty$, alors :`, type: "qcm", options: [r`$\lim_{x\to+\infty} f(x) = -\infty$`, r`$\lim_{x\to+\infty} f(x) = +\infty$`, r`on ne peut rien conclure sur la limite de $f$ en $+\infty$`, r`$\lim_{x\to+\infty} f(x) = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Gendarmes avec un encadrement explicite`, prompt: r`Soit $f$ une fonction définie sur $]0\,;\,+\infty[$ telle que, pour tout $x > 0$, $1 - \dfrac{1}{x} \le f(x) \le 1 + \dfrac{1}{x}$. Déterminer $\lim_{x\to+\infty} f(x)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Asymptote horizontale d'une fonction homographique`, prompt: r`La courbe de la fonction $f$ définie sur $\mathbb{R}\setminus\{-2\}$ par $f(x) = \dfrac{3x - 1}{x + 2}$ admet en $+\infty$ une asymptote horizontale. Quelle est son équation ?`, type: "qcm", options: [r`$y = 0$`, r`$y = -2$`, r`$y = 3$`, r`$y = -\dfrac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite par encadrement de l'écart`, prompt: r`Soit $f$ une fonction définie sur $]0\,;\,+\infty[$ telle que, pour tout $x > 0$, $\left\lvert f(x) - 3 \right\rvert \le \dfrac{1}{x^2}$. Déterminer $\lim_{x\to+\infty} f(x)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Asymptote oblique et reste d'une division`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{2\}$ par $f(x) = \dfrac{2x^2 - 3x + 5}{x - 2}$. Montrer que la droite $\Delta : y = 2x + 1$ est asymptote à la courbe de $f$ en $+\infty$ et en $-\infty$, puis donner l'expression de $f(x) - (2x + 1)$.`, type: "expression", answer: { type: "expression", expected: "7/(x-2)", variable: "x" }, difficulty: 2 },
    { title: r`Position d'une courbe par rapport à son asymptote`, prompt: r`Soit $f(x) = 2x + 3 + \dfrac{1}{x - 1}$ définie sur $]1\,;\,+\infty[$. La droite $\Delta : y = 2x + 3$ est asymptote à la courbe de $f$ en $+\infty$. Pour $x > 1$, la courbe de $f$ est-elle située au-dessus ou en dessous de $\Delta$ ? Répondre par « au-dessus » ou par « en dessous ».`, type: "short", answer: { type: "short", accepted: ["au-dessus", "au dessus"] }, difficulty: 2 },
    { title: r`Gendarmes avec la fonction cosinus`, prompt: r`Déterminer $\lim_{x\to+\infty} \dfrac{\cos x}{x + 1}$.`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`cette limite n'existe pas`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Racine carrée et signe de la variable`, prompt: r`Déterminer $\lim_{x\to-\infty} \dfrac{\sqrt{x^2 + 1}}{x}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Asymptote en moins l'infini d'une racine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x + \sqrt{x^2 + 1}$. Quelle est l'asymptote à la courbe de $f$ en $-\infty$ ?`, type: "qcm", options: [r`la droite $y = 0$`, r`la droite $y = 2x$`, r`la droite $y = -2x$`, r`la courbe n'admet aucune asymptote en $-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Quatre limites à trancher par comparaison`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty} \dfrac{\sin x}{x} = 0$`, r`$\lim_{x\to+\infty} \dfrac{x + \cos x}{x} = 1$`, r`$\lim_{x\to+\infty} (x + \sin x) = +\infty$`, r`$\lim_{x\to+\infty} \dfrac{\cos x}{x} = 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine d'une asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{-1\}$ par $f(x) = \dfrac{2x^2 + 5x - 3}{x + 1}$. La courbe de $f$ admet en $+\infty$ une asymptote oblique $\Delta$. Déterminer l'ordonnée à l'origine de $\Delta$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Asymptote oblique d'une fraction cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^3 + 4x^2 - 2x + 1}{x^2 + 1}$. Montrer que la courbe de $f$ admet en $+\infty$ et en $-\infty$ une asymptote oblique $\Delta$, puis donner l'expression de $f(x) - (x + 4)$.`, type: "expression", answer: { type: "expression", expected: "(-3*x-3)/(x^2+1)", variable: "x" }, difficulty: 3 },
    { title: r`Asymptotes d'une racine aux deux infinis`, prompt: r`Soit $f$ la fonction définie sur $]-\infty\,;\,-1] \cup [0\,;\,+\infty[$ par $f(x) = \sqrt{x^2 + x} - x$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`la droite $y = 0$ est asymptote en $+\infty$`, r`la droite $y = -2x - \dfrac{1}{2}$ est asymptote en $+\infty$`, r`la droite $y = \dfrac{1}{2}$ est asymptote en $+\infty$ et la droite $y = -2x - \dfrac{1}{2}$ est asymptote en $-\infty$`, r`la droite $y = -2x - \dfrac{1}{2}$ est asymptote en $+\infty$ et la droite $y = \dfrac{1}{2}$ est asymptote en $-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Étude complète d'une fraction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par $f(x) = \dfrac{x^2 + x - 3}{x - 1}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to1^+} f(x) = -\infty$`, r`la droite d'équation $y = x + 2$ est asymptote à la courbe de $f$ en $+\infty$`, r`pour tout $x > 1$, la courbe de $f$ est située au-dessus de la droite d'équation $y = x + 2$`, r`$\lim_{x\to+\infty} \dfrac{f(x)}{x} = 1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Intersection d'une courbe et de son asymptote`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^3 - 2x^2 + 4x - 5}{x^2 + 1}$. La courbe de $f$ admet en $+\infty$ une asymptote oblique $\Delta$. Déterminer l'abscisse du point d'intersection de la courbe de $f$ et de la droite $\Delta$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Comparer deux courbes et l'asymptote y = x`, prompt: r`Soit $f$ et $g$ les fonctions définies sur $]0\,;\,+\infty[$ par $f(x) = x + \sin x$ et $g(x) = x + \dfrac{\sin x}{x}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`les courbes de $f$ et de $g$ admettent toutes les deux la droite $y = x$ pour asymptote en $+\infty$`, r`seule la courbe de $g$ admet la droite $y = x$ pour asymptote en $+\infty$`, r`seule la courbe de $f$ admet la droite $y = x$ pour asymptote en $+\infty$`, r`aucune des deux courbes n'admet la droite $y = x$ pour asymptote en $+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètres d'une racine et asymptote`, prompt: r`Soit $a$ et $b$ deux réels et $f$ la fonction définie par $f(x) = \sqrt{x^2 + ax + b}$. On sait que la courbe de $f$ admet en $+\infty$ la droite d'équation $y = x + 3$ pour asymptote et que $f(0) = 2$. Déterminer $\lim_{x\to-\infty} (f(x) + x)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Asymptote oblique et signe d'une fraction cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{2x^3 - x^2 + 3x - 4}{x^2 + 1}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty} f(x) = +\infty$`, r`la droite d'équation $y = 2x - 1$ est asymptote à la courbe de $f$ en $+\infty$ et en $-\infty$`, r`pour tout réel $x < 3$, la courbe de $f$ est située au-dessus de la droite d'équation $y = 2x - 1$`, r`la courbe de $f$ coupe la droite d'équation $y = 2x - 1$ au point d'abscisse $3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Asymptotes concourantes et paramètre`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}\setminus\{-2\}$ par $f(x) = \dfrac{2x^2 + ax + 1}{x + 2}$. On note $\mathcal{C}$ sa courbe dans un repère du plan. Les deux asymptotes à $\mathcal{C}$ se coupent au point $A(-2\,;\,3)$. Déterminer la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
    { title: r`Synthèse : asymptotes d'une racine décalée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2 + 2x + 2} - x$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty} f(x) = 0$`, r`en $+\infty$, la courbe de $f$ admet la droite d'équation $y = 1$ pour asymptote horizontale`, r`en $-\infty$, la courbe de $f$ admet la droite d'équation $y = -2x - 1$ pour asymptote oblique`, r`au voisinage de $-\infty$, la courbe de $f$ est située au-dessus de la droite d'équation $y = -2x - 1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s0": [
    { title: r`Négation d'une limite finie`, prompt: r`Soit $f$ une fonction définie sur une partie $D$ de $\mathbb{R}$ et $a$ adhérent à $D$. Quelle écriture est la négation exacte de $\lim_{x\to a}f(x)=L$ ?`, type: "qcm", options: [r`$\forall \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$`, r`$\exists \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$`, r`$\exists \varepsilon>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$`, r`$\exists \varepsilon>0,\ \forall \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies \lvert f(x)-L\rvert\ge\varepsilon$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\sqrt{x^2+x}-x$ en $+\infty$`, prompt: r`Déterminer $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Règle de négation des quantificateurs`, prompt: r`Vrai ou faux : la négation de la proposition « $\lim_{x\to a}f(x)=L$ » s'obtient en échangeant les quantificateurs $\forall$ et $\exists$ et en niant l'inégalité finale. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Définition quantifiée de la limite infinie en $a$`, prompt: r`Soit $f$ définie sur $D$ et $a$ adhérent à $D$. Quelle écriture traduit exactement $\lim_{x\to a}f(x)=+\infty$ ?`, type: "qcm", options: [r`$\forall M>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M$`, r`$\forall M>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M$`, r`$\exists M>0,\ \forall \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M$`, r`$\forall M>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies \lvert f(x)\rvert>M$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $\sqrt{x}(\sqrt{x+2}-\sqrt{x})$`, prompt: r`Déterminer $\lim_{x\to+\infty}\sqrt{x}\left(\sqrt{x+2}-\sqrt{x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Définition quantifiée de la limite en $+\infty$`, prompt: r`Parmi les écritures suivantes, laquelle traduit exactement $\lim_{x\to+\infty}f(x)=L$ ?`, type: "qcm", options: [r`$\forall \varepsilon>0,\ \exists B\in\mathbb{R},\ \forall x\in D,\ x\ge B \implies f(x)>\varepsilon$`, r`$\forall \varepsilon>0,\ \forall B\in\mathbb{R},\ \exists x\in D,\ x\ge B \implies \lvert f(x)-L\rvert<\varepsilon$`, r`$\exists \varepsilon>0,\ \exists B\in\mathbb{R},\ \forall x\in D,\ x\le B \implies \lvert f(x)-L\rvert<\varepsilon$`, r`$\forall \varepsilon>0,\ \exists B\in\mathbb{R},\ \forall x\in D,\ x\ge B \implies \lvert f(x)-L\rvert<\varepsilon$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $\sqrt{x^2+3x}-x$ en $+\infty$`, prompt: r`Déterminer $\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-x\right)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Existence de la limite de $\sin(1/x)$ en $0$`, prompt: r`Vrai ou faux : la fonction $f$ définie par $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$ admet une limite en $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Limite de $\sqrt{4x+\sqrt{x}}-2\sqrt{x}$`, prompt: r`Déterminer $\lim_{x\to+\infty}\left(\sqrt{4x+\sqrt{x}}-2\sqrt{x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Reconnaître les formes indéterminées`, prompt: r`Parmi les formes suivantes, lesquelles sont des formes indéterminées pour le calcul d'une limite ?`, type: "multi", options: [r`$\dfrac00$`, r`$\dfrac{\infty}{\infty}$`, r`$0\times\infty$`, r`$\dfrac0{\infty}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Négation d'une limite égale à $+\infty$`, prompt: r`Quelle écriture est la négation exacte de $\lim_{x\to a}f(x)=+\infty$ ?`, type: "qcm", options: [r`$\exists M>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)\le M$`, r`$\forall M>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M$`, r`$\exists M>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } f(x)\le M$`, r`$\exists M>0,\ \forall \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \Rightarrow f(x)<M$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $x(\sqrt{x^2+1}-x)$ en $+\infty$`, prompt: r`Déterminer $\lim_{x\to+\infty}x\left(\sqrt{x^2+1}-x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Premier quantificateur de la négation`, prompt: r`Vrai ou faux : la négation de « $\lim_{x\to a}f(x)=L$ » commence par « pour tout $\varepsilon>0$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limites finies et unicité`, prompt: r`Parmi les affirmations suivantes portant sur $f$ définie sur $D$, lesquelles sont vraies ?`, type: "multi", options: [r`Toute fonction admet une limite en tout point adhérent à son domaine.`, r`Une fonction ne peut pas avoir deux limites finies distinctes en un même point.`, r`Si $f$ n'admet pas de limite finie en $a$, alors $f$ n'admet aucune limite en $a$.`, r`Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Différence de deux racines carrées`, prompt: r`Déterminer $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Choix d'un $\delta$ pour $x^2$ en $2$`, prompt: r`On veut montrer que $\lim_{x\to2}x^2=4$. Parmi les valeurs suivantes de $\delta>0$, laquelle permet d'affirmer que $0<\lvert x-2\rvert<\delta$ entraîne $\lvert x^2-4\rvert<0{,}1$ ?`, type: "qcm", options: [r`$\delta=0{,}01$`, r`$\delta=0{,}1$`, r`$\delta=0{,}5$`, r`$\delta=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre dans une limite en $+\infty$`, prompt: r`Déterminer le réel $a$ tel que $\lim_{x\to+\infty}\left(\sqrt{x^2+ax+1}-x\right)=3$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Signification de l'absence de limite`, prompt: r`Vrai ou faux : dire que $f$ n'admet aucune limite en $a$ signifie que pour tout $L\in\mathbb{R}\cup\{-\infty,+\infty\}$, on a $\lim_{x\to a}f(x)\neq L$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Limites finies à reconnaître`, prompt: r`Parmi les limites suivantes, lesquelles sont finies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt{x}\right)$`, r`$\lim_{x\to+\infty}x\sin\left(\dfrac1x\right)$`, r`$\lim_{x\to0}\sin\left(\dfrac1x\right)$`, r`$\lim_{x\to+\infty}\left(x+\sin x\right)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Deux suites pour montrer l'absence de limite`, prompt: r`On pose $f(x)=\sin\left(\dfrac1x\right)$ pour $x\neq0$. Quelle paire de suites permet de prouver que $f$ n'admet pas de limite en $0$ ?`, type: "qcm", options: [r`$x_n=\dfrac1{2n\pi}$ et $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$, pour lesquelles $f(x_n)=0$ et $f(y_n)=1$.`, r`$x_n=\dfrac1{n\pi}$ et $y_n=\dfrac1{2n\pi}$, pour lesquelles $f(x_n)=0$ et $f(y_n)=0$.`, r`$x_n=2n\pi$ et $y_n=2n\pi+\dfrac{\pi}{2}$, qui tendent vers $+\infty$.`, r`$x_n=\dfrac1n$ et $y_n=-\dfrac1n$, pour lesquelles $f(x_n)\to0$ et $f(y_n)\to0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s1": [
    { title: r`Règle de composition des limites`, prompt: r`Soit $f$ définie au voisinage de $a$ et $g$ définie sur un intervalle contenant $b$. Laquelle des règles suivantes est toujours valable pour calculer la limite d'une composée ?`, type: "qcm", options: [r`Si $\lim_{x\to a}f(x)=b$ et $\lim_{y\to b}g(y)=c$, alors toujours $\lim_{x\to a}g(f(x))=c$.`, r`Si $\lim_{x\to a}f(x)=b$ et si $g$ est définie en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$.`, r`Si $\lim_{x\to a}f(x)=b$ et si $g$ est croissante en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$.`, r`Si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Quotient de polynômes en $+\infty$`, prompt: r`Déterminer $\lim_{x\to+\infty}\dfrac{3x^2+2x-1}{x^2-x+4}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Somme de deux limites infinies`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{x\to a}g(x)=+\infty$, alors $\lim_{x\to a}(f(x)+g(x))=+\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Levée d'une indétermination en $2$`, prompt: r`Déterminer $\lim_{x\to2}\dfrac{x^2-4}{x-2}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Formes indéterminées du produit et du quotient`, prompt: r`Parmi les formes suivantes, lesquelles sont indéterminées ?`, type: "multi", options: [r`$\dfrac00$`, r`$\dfrac{\infty}{\infty}$`, r`$0\times\infty$`, r`$+\infty+(+\infty)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Composée avec une fonction continue en $0$`, prompt: r`On pose $f(x)=\dfrac1{x^2}$ et $g(y)=\dfrac1{1+y}$. Que vaut $\lim_{x\to+\infty}g(f(x))$, sachant que $\lim_{x\to+\infty}f(x)=0$ et que $g$ est continue en $0$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`Cette limite n'existe pas.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite d'un produit avec un quotient`, prompt: r`Déterminer $\lim_{x\to+\infty}x\left(\dfrac{3x+2}{x+1}-3\right)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Produit $0\times\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=0$ et $\lim_{x\to a}g(x)=+\infty$, alors $\lim_{x\to a}f(x)g(x)=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Différence de racines multipliée par $\sqrt{x}$`, prompt: r`Déterminer $\lim_{x\to+\infty}\sqrt{x}\left(\sqrt{x+3}-\sqrt{x}\right)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Opérations sur les limites : vrai ou faux`, prompt: r`Parmi les affirmations suivantes portant sur des limites existantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim f=0$ et $\lim g=+\infty$, alors la limite de $fg$ est une forme indéterminée.`, r`Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f-g)=0$.`, r`Si $\lim f=2$ et $\lim g=+\infty$, alors $\lim(fg)=+\infty$.`, r`Si $\lim f=+\infty$, alors $\lim\dfrac1f=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Échec de la composition sans $g$ continue`, prompt: r`On pose $f(x)=0$ pour tout réel $x$, et $g(y)=0$ si $y\neq0$, $g(0)=1$. Que vaut $\lim_{x\to a}g(f(x))$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`Cette limite n'existe pas.`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite d'une racine carrée en $0$`, prompt: r`Déterminer $\lim_{x\to0}\dfrac{\sqrt{1+x}-1}{x}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Quotient de deux fonctions tendant vers $0$`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=0$ et $\lim_{x\to a}g(x)=0$, alors $\lim_{x\to a}\dfrac{f(x)}{g(x)}=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limites nulles à reconnaître`, prompt: r`Parmi les limites suivantes, lesquelles valent $0$ ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\left(\sqrt{x^2+1}-x\right)$`, r`$\lim_{x\to+\infty}\dfrac{2x+1}{x^2+1}$`, r`$\lim_{x\to0}\dfrac{x^2+1}{x}$`, r`$\lim_{x\to0^+}\sqrt{x}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Quotient avec racine carrée en $3$`, prompt: r`Déterminer $\lim_{x\to3}\dfrac{\sqrt{x+1}-2}{x-3}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Condition pour composer sans continuité`, prompt: r`Soit $f$ définie au voisinage de $a$ avec $\lim_{x\to a}f(x)=b$, et $g$ telle que $\lim_{y\to b}g(y)=c$. Sans supposer $g$ continue en $b$, quelle condition sur $f$ assure $\lim_{x\to a}g(f(x))=c$ ?`, type: "qcm", options: [r`$g$ est définie en $b$.`, r`$f$ est continue en $a$.`, r`$f(x)\neq b$ pour tout $x$ assez proche de $a$.`, r`$f$ est bornée au voisinage de $a$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Différence de racines décalées`, prompt: r`Déterminer $\lim_{x\to+\infty}\left(\sqrt{x+\sqrt{x}}-\sqrt{x-\sqrt{x}}\right)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Composition par une fonction continue`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Composition et forme indéterminée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=0$ et si $g$ est continue en $0$, alors $\lim_{x\to a}g(f(x))=g(0)$.`, r`Si $\lim_{x\to a}f(x)=b$ et $\lim_{y\to b}g(y)=c$, avec $f(x)\neq b$ au voisinage de $a$, alors $\lim_{x\to a}g(f(x))=c$.`, r`Si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{y\to+\infty}g(y)=+\infty$, alors $\lim_{x\to a}g(f(x))=+\infty$.`, r`Si $\lim_{x\to a}f(x)=0$ et $\lim_{x\to a}g(x)=0$, alors $\lim_{x\to a}\dfrac{f(x)}{g(x)}=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $(1-\cos x)/x^2$`, prompt: r`Déterminer $\lim_{x\to0}\dfrac{1-\cos x}{x^2}$.`, type: "qcm", options: [r`$0$`, r`$\dfrac12$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s2": [
    { title: r`Limites latérales de $1/x$ en $0$`, prompt: r`Pour $f(x)=\dfrac1x$, que peut-on affirmer sur les limites latérales en $0$ ?`, type: "qcm", options: [r`$\lim_{x\to0^-}f(x)=+\infty$ et $\lim_{x\to0^+}f(x)=-\infty$`, r`$\lim_{x\to0^-}f(x)=-\infty$ et $\lim_{x\to0^+}f(x)=+\infty$`, r`$\lim_{x\to0^-}f(x)=\lim_{x\to0^+}f(x)=+\infty$`, r`Aucune des deux limites latérales n'existe.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite à droite de $\lvert x\rvert/x$`, prompt: r`Pour $x\neq0$, on pose $f(x)=\dfrac{\lvert x\rvert}{x}$. Déterminer $\lim_{x\to0^+}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Égalité des limites latérales`, prompt: r`Vrai ou faux : si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite à droite de $\sqrt{x-1}$ en $1$`, prompt: r`On pose $f(x)=\sqrt{x-1}$, définie sur $[1,+\infty[$. Déterminer $\lim_{x\to1^+}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Asymptotes d'une fraction rationnelle`, prompt: r`Parmi les droites suivantes, lesquelles sont asymptotes à la courbe de $f(x)=\dfrac{2x+1}{x-1}$ ?`, type: "multi", options: [r`La droite d'équation $x=1$`, r`La droite d'équation $y=2$`, r`La droite d'équation $y=1$`, r`La droite d'équation $x=2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Limite d'une fonction définie par morceaux`, prompt: r`On pose $f(x)=x^2$ si $x<1$ et $f(x)=2x-1$ si $x\ge1$. Que vaut $\lim_{x\to1}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`Cette limite n'existe pas.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite à gauche en $2$`, prompt: r`Déterminer $\lim_{x\to2^-}\dfrac{x^2+2x-8}{x-2}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Limites latérales différentes`, prompt: r`Vrai ou faux : si $\lim_{x\to a^-}f(x)\neq\lim_{x\to a^+}f(x)$, alors $f$ n'admet pas de limite en $a$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Ordonnée de l'asymptote horizontale`, prompt: r`La courbe de $f(x)=\dfrac{3x-2}{x+1}$ admet une asymptote horizontale en $+\infty$. Quelle est son ordonnée ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Asymptotes de $1/x$`, prompt: r`Parmi les affirmations suivantes concernant $f(x)=\dfrac1x$, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^-}f(x)=-\infty$`, r`$\lim_{x\to0^+}f(x)=-\infty$`, r`La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=0$ est une asymptote verticale à la courbe de $f$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Paramètre pour une limite en $1$`, prompt: r`On pose $f(x)=x^2$ si $x<1$ et $f(x)=ax+1$ si $x>1$. Pour quelle valeur de $a$ la limite $\lim_{x\to1}f(x)$ existe-t-elle ?`, type: "qcm", options: [r`$a=-1$`, r`$a=0$`, r`$a=1$`, r`$a=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite en $+\infty$ d'une fonction croissante majorée`, prompt: r`La fonction $f(x)=3-\dfrac1{\sqrt{x}}$ est croissante et majorée par $3$ sur $[1,+\infty[$. Déterminer $\lim_{x\to+\infty}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Théorème de la limite monotone`, prompt: r`Vrai ou faux : si $f$ est croissante et majorée sur $]a,b[$, alors $f$ admet une limite finie en $b^-$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Asymptotes de $(x^2+1)/(x-1)$`, prompt: r`Parmi les droites suivantes, lesquelles sont asymptotes à la courbe de $f(x)=\dfrac{x^2+1}{x-1}$ ?`, type: "multi", options: [r`La droite d'équation $x=1$`, r`La droite d'équation $y=x+1$`, r`La droite d'équation $y=x$`, r`La droite d'équation $y=1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Limite à droite en $0$ avec une racine`, prompt: r`Déterminer $\lim_{x\to0^+}\dfrac{\sqrt{x^2+1}-1}{x}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limites latérales de $(x+\lvert x\rvert)/x$`, prompt: r`Pour $x\neq0$, on pose $f(x)=\dfrac{x+\lvert x\rvert}{x}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$\lim_{x\to0^-}f(x)=2$ et $\lim_{x\to0^+}f(x)=0$`, r`$\lim_{x\to0^-}f(x)=0$ et $\lim_{x\to0^+}f(x)=2$`, r`$\lim_{x\to0^-}f(x)=\lim_{x\to0^+}f(x)=1$`, r`$\lim_{x\to0^-}f(x)=-1$ et $\lim_{x\to0^+}f(x)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour une limite finie en $1$`, prompt: r`On pose $f(x)=\dfrac{x^2+bx+2}{x-1}$. Il existe une unique valeur de $b$ pour laquelle $f$ admet une limite finie en $1$. Quelle est alors la valeur de cette limite ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Condition d'existence d'une asymptote verticale`, prompt: r`Vrai ou faux : pour que la droite d'équation $x=a$ soit une asymptote verticale à la courbe de $f$, il faut que $\lim_{x\to a^-}f(x)$ et $\lim_{x\to a^+}f(x)$ soient toutes deux infinies. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limites latérales et existence de la limite`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$.`, r`Si $\lim_{x\to a}f(x)$ existe, alors les deux limites latérales existent et sont égales.`, r`Si $\lim_{x\to a^+}f(x)=+\infty$, alors la droite d'équation $x=a$ est une asymptote verticale à la courbe de $f$.`, r`Toute fonction admet une limite à gauche et une limite à droite en tout point de son domaine.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Asymptote oblique en $+\infty$ avec paramètre`, prompt: r`On cherche les réels $a$ et $L$ tels que $\lim_{x\to+\infty}\left(\sqrt{x^2+x+1}-ax\right)=L$ soit finie. Quels sont ces réels ?`, type: "qcm", options: [r`$a=1$ et $L=\dfrac12$`, r`$a=1$ et $L=1$`, r`$a=0$ et $L=0$`, r`$a=2$ et $L=\dfrac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s3": [
    { title: r`Limite d'une fonction croissante majorée`, prompt: r`Si $f$ est croissante et majorée sur un intervalle $]a,b[$, que vaut $\lim_{x\to b^-}f(x)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$\sup_{x\in]a,b[}f(x)$`, r`$f(b)$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite en $+\infty$ de $2-\dfrac{3}{x+1}$`, prompt: r`La fonction $f(x)=2-\dfrac{3}{x+1}$ est croissante et majorée par $2$ sur $]-1,+\infty[$. Déterminer $\lim_{x\to+\infty}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Fonction croissante non majorée`, prompt: r`Vrai ou faux : si $f$ est croissante et non majorée sur $]a,b[$, alors $\lim_{x\to b^-}f(x)=+\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $x^2$ en $0^+$`, prompt: r`La fonction $f(x)=x^2$ est strictement croissante sur $[0,+\infty[$. Déterminer $\lim_{x\to0^+}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Hypothèses garantissant une limite finie en $b^-$`, prompt: r`Parmi les situations suivantes sur $]a,b[$, lesquelles garantissent que $f$ admet une limite finie en $b^-$ ?`, type: "multi", options: [r`$f$ est croissante et majorée sur $]a,b[$.`, r`$f$ est décroissante et minorée sur $]a,b[$.`, r`$f$ est croissante et minorée sur $]a,b[$.`, r`$f$ est décroissante et majorée sur $]a,b[$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Limite d'une fonction décroissante minorée`, prompt: r`Si $f$ est décroissante et minorée sur $]a,b[$, que vaut $\lim_{x\to b^-}f(x)$ ?`, type: "qcm", options: [r`$\sup_{x\in]a,b[}f(x)$`, r`$-\infty$`, r`$\inf_{x\in]a,b[}f(x)$`, r`$f(b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite en $+\infty$ de $3+\dfrac{2}{x+1}$`, prompt: r`La fonction $f(x)=3+\dfrac{2}{x+1}$ est décroissante et minorée par $3$ sur $]-1,+\infty[$. Déterminer $\lim_{x\to+\infty}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Existence d'une limite finie pour une fonction croissante`, prompt: r`Vrai ou faux : toute fonction croissante sur $]a,b[$ admet une limite finie en $b^-$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Limite en $+\infty$ de $\dfrac{5x}{x+3}$`, prompt: r`La fonction $f(x)=\dfrac{5x}{x+3}$ est strictement croissante sur $]-3,+\infty[$. Déterminer $\lim_{x\to+\infty}f(x)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Image d'un intervalle par une fonction strictement monotone`, prompt: r`Parmi les affirmations suivantes portant sur une fonction $f$ continue et strictement monotone sur $]a,b[$, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble $f(]a,b[)$ est un intervalle ouvert.`, r`Si $f$ est strictement croissante, alors $f(]a,b[)=\left]\lim_{x\to a^+}f(x),\lim_{x\to b^-}f(x)\right[$.`, r`Une fonction strictement croissante sur $]a,b[$ atteint toujours son maximum sur $]a,b[$.`, r`L'équation $f(x)=k$ admet au plus une solution dans $]a,b[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Rôle de la borne supérieure dans la preuve`, prompt: r`Dans la démonstration du théorème de la limite monotone (cas majoré), on pose $L=\sup_{x\in]a,b[}f(x)$. Pourquoi existe-t-il $x_0\in]a,b[$ tel que $f(x_0)>L-\varepsilon$ pour tout $\varepsilon>0$ ?`, type: "qcm", options: [r`Parce que $f$ est continue sur $]a,b[$.`, r`Parce que $L$ est un majorant de l'ensemble des valeurs de $f$.`, r`Parce que $L$ est le plus petit majorant et que $L-\varepsilon$ n'est donc pas un majorant.`, r`Parce que $f$ est croissante sur $]a,b[$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Unicité d'une solution de $x^3+x=30$`, prompt: r`Justifier que l'équation $x^3+x=30$ admet une unique solution réelle, puis donner cette solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Bijection d'un intervalle ouvert`, prompt: r`Vrai ou faux : si $f$ est continue et strictement croissante sur $]a,b[$, alors $f$ réalise une bijection de $]a,b[$ sur $\left]\lim_{x\to a^+}f(x),\lim_{x\to b^-}f(x)\right[$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Reconnaître les fonctions strictement monotones`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement monotones sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x)=x^2$ sur $]0,+\infty[$`, r`$f(x)=\dfrac1x$ sur $]0,+\infty[$`, r`$f(x)=\sqrt{x}$ sur $[0,+\infty[$`, r`$f(x)=x+\dfrac1x$ sur $]0,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Solution unique de $x^3-3x=2$ sur $[1,+\infty[$`, prompt: r`Montrer que l'équation $x^3-3x=2$ admet une unique solution dans $[1,+\infty[$, puis donner cette solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Image de $f(x)=\dfrac{2x+1}{x+1}$`, prompt: r`Soit $f$ définie sur $]-1,+\infty[$ par $f(x)=\dfrac{2x+1}{x+1}$. Pour quelles valeurs de $k$ l'équation $f(x)=k$ admet-elle une unique solution dans $]-1,+\infty[$ ?`, type: "qcm", options: [r`$k<2$`, r`$k\le2$`, r`$k>2$`, r`Tout réel $k$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus grand entier $k$ pour $x^3-3x=k$`, prompt: r`On considère $f(x)=x^3-3x$ sur $]-1,1[$. Quel est le plus grand entier $k$ tel que l'équation $f(x)=k$ admette exactement une solution dans $]-1,1[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Unicité pour une fonction strictement croissante`, prompt: r`Vrai ou faux : si $f$ est continue et strictement croissante sur $]a,b[$, alors pour tout $k$ strictement compris entre $\lim_{x\to a^+}f(x)$ et $\lim_{x\to b^-}f(x)$, l'équation $f(x)=k$ admet une unique solution dans $]a,b[$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Étapes de la démonstration du théorème`, prompt: r`Parmi les affirmations suivantes relatives au théorème de la limite monotone, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est croissante et majorée sur $]a,b[$, alors $\lim_{x\to b^-}f(x)=\sup_{x\in]a,b[}f(x)$.`, r`Dans la preuve, pour tout $\varepsilon>0$, le réel $L-\varepsilon$ n'est pas un majorant de l'ensemble des valeurs de $f$.`, r`Si $f$ est croissante et non majorée sur $]a,b[$, alors $\lim_{x\to b^-}f(x)=+\infty$.`, r`Si $f$ est croissante et majorée sur $]a,b[$, la limite en $b^-$ est toujours atteinte par $f$ sur $]a,b[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre de solutions de $x^3-3x+1=0$`, prompt: r`En étudiant les variations de $f(x)=x^3-3x+1$ sur les intervalles adaptés, déterminer le nombre de solutions réelles de l'équation $x^3-3x+1=0$.`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-continuite-p10-s4": [
    { title: r`Critère d'une asymptote oblique en $+\infty$`, prompt: r`Soit $a$ et $b$ deux réels. Quelle condition caractérise le fait que la droite d'équation $y=ax+b$ est asymptote à la courbe de $f$ en $+\infty$ ?`, type: "qcm", options: [r`$\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$ seulement.`, r`$\lim_{x\to+\infty}f(x)=b$ et $\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$.`, r`$\lim_{x\to+\infty}\left(f(x)-ax\right)=0$ seulement.`, r`$\lim_{x\to+\infty}\left(f(x)-(ax+b)\right)=0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une asymptote`, prompt: r`La courbe de $f(x)=2x+3+\dfrac1x$ admet la droite d'équation $y=2x+b$ comme asymptote en $+\infty$. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Définition d'une asymptote oblique`, prompt: r`Vrai ou faux : si $\lim_{x\to+\infty}\left(f(x)-(ax+b)\right)=0$, alors la droite d'équation $y=ax+b$ est asymptote à la courbe de $f$ en $+\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme des coefficients de l'asymptote`, prompt: r`La courbe de $f(x)=\dfrac{2x^2+3x+1}{x}$ admet en $+\infty$ une asymptote oblique d'équation $y=ax+b$. Déterminer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Reconnaître une asymptote oblique`, prompt: r`Parmi les courbes suivantes, lesquelles admettent une asymptote oblique en $+\infty$ ?`, type: "multi", options: [r`$f(x)=x+\dfrac1x$`, r`$f(x)=\dfrac{x^2}{x+1}$`, r`$f(x)=\dfrac1x$`, r`$f(x)=\sqrt{x^2+1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Asymptote oblique de $(x^2+1)/(x-1)$`, prompt: r`Quelle est l'équation de l'asymptote oblique en $+\infty$ à la courbe de $f(x)=\dfrac{x^2+1}{x-1}$ ?`, type: "qcm", options: [r`$y=x+1$`, r`$y=x-1$`, r`$y=x$`, r`$y=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine pour $(2x^2-3x+5)/x$`, prompt: r`La courbe de $f(x)=\dfrac{2x^2-3x+5}{x}$ admet en $+\infty$ une asymptote oblique d'équation $y=2x+b$. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Deux asymptotes obliques différentes`, prompt: r`Vrai ou faux : la courbe d'une fonction peut admettre deux asymptotes obliques différentes, l'une en $+\infty$ et l'autre en $-\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Asymptote de $\sqrt{x^2+4}$ en $+\infty$`, prompt: r`La courbe de $f(x)=\sqrt{x^2+4}$ admet en $+\infty$ une asymptote oblique d'équation $y=x+b$. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Asymptotes de $(x^2+2x+3)/(x+1)$`, prompt: r`Parmi les droites suivantes, lesquelles sont asymptotes à la courbe de $f(x)=\dfrac{x^2+2x+3}{x+1}$ ?`, type: "multi", options: [r`La droite d'équation $y=x+1$`, r`La droite d'équation $x=-1$`, r`La droite d'équation $y=1$`, r`La droite d'équation $y=x$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Asymptote de $\sqrt{x^2+x}$ en $+\infty$`, prompt: r`Quelle est l'équation de l'asymptote oblique en $+\infty$ à la courbe de $f(x)=\sqrt{x^2+x}$ ?`, type: "qcm", options: [r`$y=x$`, r`$y=x+\dfrac12$`, r`$y=x-\dfrac12$`, r`$y=\dfrac{x}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine pour $\sqrt{x^2+3x}$`, prompt: r`La courbe de $f(x)=\sqrt{x^2+3x}$ admet en $+\infty$ une asymptote oblique d'équation $y=x+b$. Déterminer $b$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Deux asymptotes pour $\sqrt{x^2+3x}$`, prompt: r`Vrai ou faux : la courbe de $f(x)=\sqrt{x^2+3x}$ admet deux asymptotes obliques différentes, d'équations $y=x+\dfrac32$ en $+\infty$ et $y=-x-\dfrac32$ en $-\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Asymptote de $(x^3+1)/(x^2+1)$`, prompt: r`Parmi les affirmations suivantes concernant $f(x)=\dfrac{x^3+1}{x^2+1}$, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $y=x$ est asymptote en $+\infty$.`, r`La droite d'équation $y=x$ est asymptote en $-\infty$.`, r`La droite d'équation $y=0$ est asymptote horizontale en $+\infty$.`, r`La droite d'équation $y=-x$ est asymptote en $-\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Paramètre pour une asymptote imposée`, prompt: r`On pose $f(x)=\dfrac{x^2+ax+1}{x-1}$. La courbe de $f$ admet l'asymptote oblique d'équation $y=x+3$ en $+\infty$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Asymptote de $\sqrt{x^2-2x}$ en $-\infty$`, prompt: r`Quelle est l'équation de l'asymptote oblique en $-\infty$ à la courbe de $f(x)=\sqrt{x^2-2x}$ ?`, type: "qcm", options: [r`$y=-x+1$`, r`$y=-x-1$`, r`$y=x-1$`, r`$y=x+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre pour $\sqrt{x^2+ax+1}$`, prompt: r`On pose $f(x)=\sqrt{x^2+ax+1}$. La courbe de $f$ admet en $+\infty$ l'asymptote oblique d'équation $y=x+3$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Critère général avec le quotient et la différence`, prompt: r`Vrai ou faux : si $\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$ et $\lim_{x\to+\infty}\left(f(x)-ax\right)=b$ avec $a$ et $b$ réels, alors la droite d'équation $y=ax+b$ est asymptote à la courbe de $f$ en $+\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Position de la courbe par rapport à l'asymptote`, prompt: r`Parmi les affirmations suivantes concernant $f(x)=x+1+\dfrac1x$ et son asymptote $y=x+1$, lesquelles sont vraies ?`, type: "multi", options: [r`$f(x)-(x+1)=\dfrac1x$.`, r`La courbe est au-dessus de l'asymptote pour $x$ assez grand positif.`, r`La courbe est en dessous de l'asymptote pour $x$ assez grand négatif.`, r`La courbe coupe son asymptote au point d'abscisse $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Asymptote de $(x^3-x^2+2)/(x^2+1)$`, prompt: r`Que peut-on affirmer sur l'asymptote oblique à la courbe de $f(x)=\dfrac{x^3-x^2+2}{x^2+1}$ ?`, type: "qcm", options: [r`La droite $y=x-1$ est asymptote en $+\infty$ et en $-\infty$.`, r`La droite $y=x+1$ est asymptote en $+\infty$ et en $-\infty$.`, r`La droite $y=x-1$ est asymptote en $+\infty$ seulement.`, r`La courbe n'admet pas d'asymptote oblique.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s0": [
    { title: r`Définition de la limite en un point`, prompt: r`La définition de $\lim_{x\to a}f(x)=L$ est :`, type: "qcm", options: [r`pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`pour tout $\delta>0$, il existe $\varepsilon>0$ tel que $0<\lvert x-a\rvert<\delta\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`$f(a)=L$.`, r`pour tout $x>a$, on a $f(x)=L$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`La valeur de $f(a)$ n'intervient pas`, prompt: r`Soit $f$ définie au voisinage de $a$ (éventuellement pas en $a$). La valeur de $\lim_{x\to a}f(x)$ dépend-elle de $f(a)$ ?`, type: "qcm", options: [r`Oui, toujours.`, r`Non, la définition ne fait intervenir que les $x$ tels que $x\ne a$.`, r`Seulement si $f$ est continue en $a$.`, r`Seulement si $f(a)$ existe.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $x^2+1$ en $2$`, prompt: r`Combien vaut $\lim_{x\to2}(x^2+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Unicité de la limite en un point`, prompt: r`Vrai ou faux : si $\lim_{x\to a}f(x)=L$, alors cette limite est unique. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limites latérales différentes`, prompt: r`On sait que $\lim_{x\to a^-}f(x)=2$ et $\lim_{x\to a^+}f(x)=5$. Alors $\lim_{x\to a}f(x)$ :`, type: "qcm", options: [r`vaut $2$.`, r`vaut $5$.`, r`vaut $3{,}5$.`, r`n'existe pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Équivalence avec les limites latérales`, prompt: r`Soit $f$ définie au voisinage de $a$. On a $\lim_{x\to a}f(x)=L$ si et seulement si :`, type: "qcm", options: [r`$\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$.`, r`$\lim_{x\to a^-}f(x)=L+1$ et $\lim_{x\to a^+}f(x)=L-1$.`, r`$f(a)=L$.`, r`les limites à gauche et à droite existent mais sont différentes.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $x^2$ en $3$`, prompt: r`Combien vaut $\lim_{x\to3}x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Limite à droite de $\frac{1}{x}$ en $0$`, prompt: r`Combien vaut $\lim_{x\to0^+}\frac{1}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limites latérales égales`, prompt: r`Vrai ou faux : si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limite d'un quotient qui s'annule`, prompt: r`Soit $f(x)=\frac{x^2-1}{x-1}$ pour $x\ne1$. Combien vaut $\lim_{x\to1}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite de $\frac{\lvert x\rvert}{x}$ en $0$`, prompt: r`Soit $f(x)=\frac{\lvert x\rvert}{x}$ pour $x\ne0$. Combien vaut $\lim_{x\to0}f(x)$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Définition $\varepsilon$-$\delta$ avec $\delta$ à trouver`, prompt: r`Pour $f(x)=3x+2$, on veut que $\lvert f(x)-5\rvert<0{,}3$ dès que $\lvert x-1\rvert<\delta$. Combien vaut le plus grand $\delta>0$ possible ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Vraies affirmations sur les limites en un point`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=L$, alors $f(a)=L$.`, r`Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a^-}f(x)=L$.`, r`Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$.`, r`Si les limites à gauche et à droite en $a$ diffèrent, alors $f$ n'a pas de limite en $a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Valeur en $a$ et limite`, prompt: r`Vrai ou faux : si $f(a)=L$, alors $\lim_{x\to a}f(x)=L$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Définition de la limite infinie en un point`, prompt: r`La définition de $\lim_{x\to a}f(x)=+\infty$ est :`, type: "qcm", options: [r`pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies\lvert f(x)\rvert<\varepsilon$.`, r`il existe $M>0$ tel que pour tout $x\ne a$, on a $f(x)>M$.`, r`pour tout $M>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies f(x)>M$.`, r`pour tout $M>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies f(x)<M$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite d'une expression conjuguée`, prompt: r`Soit $f(x)=\frac{\sqrt{x+1}-1}{x}$ pour $x>-1$ et $x\ne0$. Combien vaut $\lim_{x\to0}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Limite d'un quotient de polynômes`, prompt: r`Soit $f(x)=\frac{x^3-8}{x-2}$ pour $x\ne2$. Combien vaut $\lim_{x\to2}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Retour sur la définition $\varepsilon$-$\delta$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Dans la définition de $\lim_{x\to a}f(x)=L$, la condition $0<\lvert x-a\rvert$ exclut le point $a$.`, r`Si $\lim_{x\to a}f(x)=L$, alors $f$ est nécessairement définie en $a$.`, r`La définition de $\lim_{x\to a}f(x)=L$ exige que $f$ soit définie sur un voisinage de $a$ privé de $a$.`, r`Si $\lim_{x\to a}f(x)=L$, on peut avoir $f(a)\ne L$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Limite avec racine carrée`, prompt: r`Soit $f(x)=\frac{\sqrt{x}-2}{x-4}$ pour $x\ge0$ et $x\ne4$. Combien vaut $\lim_{x\to4}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Limites latérales d'une fonction définie par morceaux`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ si $x<1$ et $f(x)=2x-1$ si $x\ge1$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{x\to1^-}f(x)=1$`, r`$\lim_{x\to1^+}f(x)=1$`, r`$\lim_{x\to1}f(x)=1$`, r`$\lim_{x\to1}f(x)=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s1": [
    { title: r`Définition de la limite finie en $+\infty$`, prompt: r`La définition de $\lim_{x\to+\infty}f(x)=L$ est :`, type: "qcm", options: [r`pour tout $\varepsilon>0$, il existe $B$ tel que $x\ge B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`il existe $\varepsilon>0$ tel que pour tout $B$, $x\ge B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`pour tout $B$, il existe $\varepsilon>0$ tel que $x\ge B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`$f(x)=L$ pour tout $x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Définition de la limite $+\infty$ en $-\infty$`, prompt: r`La définition de $\lim_{x\to-\infty}f(x)=+\infty$ est :`, type: "qcm", options: [r`pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$.`, r`pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)>M$.`, r`pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)<M$.`, r`pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)<M$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{1}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Lien entre $x$ et $B$ en $+\infty$`, prompt: r`Vrai ou faux : dans la définition de $\lim_{x\to+\infty}f(x)=L$, on considère les $x$ tels que $x\ge B$ pour un certain $B$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $2+\frac{1}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(2+\frac{1}{x}\right)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Définition de la limite finie en $-\infty$`, prompt: r`La définition de $\lim_{x\to-\infty}f(x)=L$ est :`, type: "qcm", options: [r`pour tout $\varepsilon>0$, il existe $B$ tel que $x\ge B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`pour tout $\varepsilon>0$, il existe $B$ tel que $x\le B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`il existe $B$ tel que pour tout $\varepsilon>0$, $x\le B\implies\lvert f(x)-L\rvert<\varepsilon$.`, r`pour tout $B$, il existe $\varepsilon>0$ tel que $x\le B\implies\lvert f(x)-L\rvert<\varepsilon$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{3}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{3}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $x^2$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}x^2$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Traduction de la définition avec $\varepsilon$`, prompt: r`Vrai ou faux : si $\lim_{x\to+\infty}f(x)=L$, alors pour tout $\varepsilon>0$, il existe un réel $B$ tel que pour tout $x\ge B$, on a $\lvert f(x)-L\rvert<\varepsilon$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limite d'une fraction rationnelle en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{2x+1}{x+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite de $\frac{1}{x}$ en $-\infty$`, prompt: r`Combien vaut $\lim_{x\to-\infty}\frac{1}{x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite de $\frac{3x^2+1}{x^2+2}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{3x^2+1}{x^2+2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Vraies affirmations sur les limites en l'infini`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{x\to+\infty}f(x)=L$ signifie que $f(x)$ devient aussi proche que l'on veut de $L$ pour $x$ assez grand.`, r`$\lim_{x\to+\infty}f(x)=+\infty$ signifie que pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$.`, r`Si $\lim_{x\to-\infty}f(x)=L$, on considère les $x$ tels que $x\le B$.`, r`Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $f$ est définie sur $\mathbb{R}$ tout entier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Positivité d'une fonction qui tend vers $+\infty$`, prompt: r`Vrai ou faux : si $\lim_{x\to+\infty}f(x)=+\infty$, alors $f(x)>0$ pour tout réel $x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Définition de la limite $+\infty$ en $-\infty$ : quantificateurs`, prompt: r`La définition de $\lim_{x\to-\infty}f(x)=+\infty$ est :`, type: "qcm", options: [r`pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$.`, r`pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)<M$.`, r`pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)>M$.`, r`il existe $M>0$ tel que $x\le B\implies f(x)>M$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\sqrt{x}}{x+1}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{\sqrt{x}}{x+1}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Limite de $\frac{x^3+2x}{2x^3-x^2+1}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{x^3+2x}{2x^3-x^2+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Dépendance de $B$ et encadrement`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour la définition de $\lim_{x\to+\infty}f(x)=L$, le réel $B$ dépend de $\varepsilon$.`, r`Pour la définition de $\lim_{x\to+\infty}f(x)=+\infty$, le réel $B$ dépend de $M$.`, r`Si $\lim_{x\to+\infty}f(x)=L$, alors $f$ est bornée sur un voisinage de $+\infty$.`, r`Si $\lim_{x\to+\infty}f(x)=L$, alors il existe un réel $x$ tel que $f(x)=L$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Trouver un rang $B$ pour $\frac{1}{x}$`, prompt: r`Pour $f(x)=\frac{1}{x}$ et $\varepsilon=0{,}05$, combien vaut le plus petit entier $B$ tel que pour tout $x\ge B$, on a $\lvert f(x)-0\rvert<0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 6 },
    { title: r`Vraies limites en l'infini`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f(x)=-2x+3$, alors $\lim_{x\to+\infty}f(x)=-\infty$.`, r`Si $f(x)=x^2$, alors $\lim_{x\to-\infty}f(x)=+\infty$.`, r`Si $f(x)=\frac{1}{x}$, alors $\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=0$.`, r`Si $\lim_{x\to+\infty}f(x)=L$, alors $f$ est définie sur tout $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s2": [
    { title: r`Limite de $\frac{1}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{1}{x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{1}{x}$ en $0^+$`, prompt: r`Combien vaut $\lim_{x\to0^+}\frac{1}{x}$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{5}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{5}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $\frac{1}{x}$ en $-\infty$`, prompt: r`Vrai ou faux : $\lim_{x\to-\infty}\frac{1}{x}=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $\sqrt{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\sqrt{x}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $\frac{1}{x}$ en $0^-$`, prompt: r`Combien vaut $\lim_{x\to0^-}\frac{1}{x}$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $\frac{2x+3}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{2x+3}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limite de $\frac{1}{x^2}$ en $0$`, prompt: r`Combien vaut $\lim_{x\to0}\frac{1}{x^2}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Comportement de $x^2$ en $+\infty$`, prompt: r`Vrai ou faux : $\lim_{x\to+\infty}x^2=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Limite de $3+\frac{2}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(3+\frac{2}{x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite de $x^3$ en $-\infty$`, prompt: r`Combien vaut $\lim_{x\to-\infty}x^3$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac{4x^2+1}{x^2}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{4x^2+1}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Limite de $\frac{\lvert x\rvert}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{\lvert x\rvert}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Parité de l'exposant et limite en $-\infty$`, prompt: r`Soit $n\ge1$ un entier. Si $\lim_{x\to-\infty}x^n=+\infty$, alors l'entier $n$ est ... (répondre pair ou impair).`, type: "short", answer: { type: "short", accepted: ["pair"] }, difficulty: 4 },
    { title: r`Limites de référence en $0$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{x\to0}\frac{1}{x}=+\infty$.`, r`$\lim_{x\to0^+}\frac{1}{x}=+\infty$.`, r`$\lim_{x\to0^-}\frac{1}{x}=-\infty$.`, r`$\lim_{x\to0}\frac{1}{x^2}=+\infty$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Limite de $\frac{1}{x^3}$ en $-\infty$`, prompt: r`Combien vaut $\lim_{x\to-\infty}\frac{1}{x^3}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-1$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite de $\frac{-2x^2+5}{x^2}$ en $-\infty$`, prompt: r`Combien vaut $\lim_{x\to-\infty}\frac{-2x^2+5}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Puissances et inverses en l'infini`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{x\to+\infty}x^5=+\infty$.`, r`$\lim_{x\to-\infty}x^5=+\infty$.`, r`$\lim_{x\to+\infty}\frac{1}{x^4}=0$.`, r`$\lim_{x\to-\infty}\frac{1}{x^3}=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Limite de $\lvert x\rvert$ en $-\infty$`, prompt: r`Combien vaut $\lim_{x\to-\infty}\lvert x\rvert$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Limites de référence à l'infini`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{x\to+\infty}x^4=+\infty$.`, r`$\lim_{x\to-\infty}x^3=-\infty$.`, r`$\lim_{x\to-\infty}\sqrt{x}=0$.`, r`$\lim_{x\to-\infty}\frac{1}{x^2}=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s3": [
    { title: r`Limite de $x+1$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}(x+1)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$0$`, r`C'est une forme indéterminée.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $2x$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}2x$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient de deux limites finies`, prompt: r`Combien vaut $\lim_{x\to2}\frac{x+1}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Nature de la forme $+\infty-\infty$`, prompt: r`Vrai ou faux : la forme $+\infty-\infty$ est une forme indéterminée. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Quotient d'une constante par $x$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{5}{x}$ ?`, type: "qcm", options: [r`$5$`, r`$+\infty$`, r`$\frac{1}{5}$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reconnaître une forme indéterminée`, prompt: r`Parmi les calculs de limites suivants, lequel conduit à une forme indéterminée ?`, type: "qcm", options: [r`$0\times(+\infty)$`, r`$(+\infty)\times2$`, r`$\frac{2}{+\infty}$`, r`$(+\infty)+(+\infty)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit $(2x+1)\times\frac{1}{x}$ en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}(2x+1)\times\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Différence de deux racines`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt{x}\right)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$\frac{1}{2}$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inverse d'une fonction négative qui tend vers $0$`, prompt: r`Vrai ou faux : si $g(x)\to0$ avec $g(x)<0$, alors $\frac{1}{g(x)}\to+\infty$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Fraction rationnelle en $+\infty$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\frac{2x^2-x}{x^2+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Racine et expression conjuguée`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite d'une racine composée`, prompt: r`Combien vaut $\lim_{x\to+\infty}\sqrt{\frac{x+1}{x}}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Expression conjuguée avec $3x$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Nature de la forme $\frac{0}{0}$`, prompt: r`La forme $\frac{0}{0}$ est une forme ... (répondre déterminée ou indéterminée).`, type: "short", answer: { type: "short", accepted: ["indéterminée"] }, difficulty: 4 },
    { title: r`Opérations sur les infinis`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(+\infty)+(+\infty)=+\infty$.`, r`$(+\infty)\times0=0$.`, r`$\frac{+\infty}{+\infty}=1$.`, r`$\frac{1}{-\infty}=0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Taux d'accroissement de la racine en $1$`, prompt: r`Combien vaut $\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}$ ?`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Taux d'accroissement de la racine en $4$`, prompt: r`Combien vaut $\lim_{h\to0}\frac{\sqrt{4+h}-2}{h}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Formes indéterminées et techniques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Les formes indéterminées sont $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$.`, r`Pour lever une forme indéterminée $\frac{\infty}{\infty}$ en $+\infty$, on peut diviser numérateur et dénominateur par le terme dominant.`, r`$\lim_{x\to+\infty}\frac{1}{x}=0$ est une forme indéterminée.`, r`Si $f(x)\ge0$ et $\lim_{x\to a}f(x)=\ell\ge0$, alors $\lim_{x\to a}\sqrt{f(x)}=\sqrt{\ell}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Expression conjuguée avec $x^2+x+1$`, prompt: r`Combien vaut $\lim_{x\to+\infty}\left(\sqrt{x^2+x+1}-x\right)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Limite d'une fonction composée et racine`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$.`, r`Si $\lim_{x\to a}f(x)=b$, $\lim_{y\to b}g(y)=c$ et si $f(x)\ne b$ au voisinage de $a$, alors $\lim_{x\to a}g(f(x))=c$.`, r`Pour tout réel $x$, $\sqrt{x^2}=x$.`, r`Si $f(x)\ge0$ et $\lim_{x\to a}f(x)=4$, alors $\lim_{x\to a}\sqrt{f(x)}=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s4": [
    { title: r`Comparaison avec une borne $-\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=+\infty$`, r`$\lim_{x\to a}f(x)=-\infty$`, r`$\lim_{x\to a}f(x)=0$`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Théorème des gendarmes`, prompt: r`Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=3$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=0$`, r`$\lim_{x\to a}f(x)=3$`, r`$\lim_{x\to a}f(x)=6$`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Encadrement par $\pm\frac{1}{x}$`, prompt: r`Soit $f$ définie pour $x>0$ telle que $-\frac{1}{x}\le f(x)\le\frac{1}{x}$. Combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Majoration de l'écart à $2$`, prompt: r`Vrai ou faux : si $\lvert f(x)-2\rvert\le h(x)$ et $\lim_{x\to a}h(x)=0$, alors $\lim_{x\to a}f(x)=2$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur absolue majorée par $g$`, prompt: r`Si $\lvert f(x)\rvert\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=0$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=1$`, r`$\lim_{x\to a}f(x)=+\infty$`, r`$\lim_{x\to a}f(x)=0$`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Comparaison avec une borne $+\infty$`, prompt: r`Si $f(x)\ge g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=+\infty$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=-\infty$`, r`$\lim_{x\to a}f(x)=+\infty$`, r`$\lim_{x\to a}f(x)=0$`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Encadrement autour de $2$`, prompt: r`Soit $f$ définie pour $x>0$ telle que $2-\frac{1}{x}\le f(x)\le 2+\frac{1}{x}$. Combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Gendarmes avec des bornes différentes`, prompt: r`On sait que $g(x)\le f(x)\le h(x)$ au voisinage de $a$, avec $\lim_{x\to a}g(x)=-1$ et $\lim_{x\to a}h(x)=1$. Alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=0$`, r`$\lim_{x\to a}f(x)=1$`, r`On ne peut pas conclure.`, r`$\lim_{x\to a}f(x)=+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration par une quantité infinie`, prompt: r`Vrai ou faux : si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=+\infty$, alors nécessairement $\lim_{x\to a}f(x)=+\infty$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Encadrement autour de $5$`, prompt: r`Soit $f$ définie pour $x>0$ telle que $5-\frac{1}{x}\le f(x)\le 5+\frac{1}{x}$. Combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Écart à $4$ majoré par $h$`, prompt: r`Si $\lvert f(x)-4\rvert\le h(x)$ au voisinage de $a$ avec $\lim_{x\to a}h(x)=0$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}f(x)=0$`, r`$\lim_{x\to a}f(x)=-4$`, r`On ne peut pas conclure.`, r`$\lim_{x\to a}f(x)=4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Encadrement de $\frac{x}{x^2+1}$`, prompt: r`Soit $f(x)=\frac{x}{x^2+1}$ pour $x>0$. Sachant que $0\le f(x)\le\frac{1}{x}$, combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Encadrement de $f-3$`, prompt: r`Soit $f$ définie pour $x>0$ telle que $-\frac{1}{x^2}\le f(x)-3\le\frac{1}{x^2}$. Combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Condition du théorème des gendarmes`, prompt: r`Pour appliquer le théorème des gendarmes à $g\le f\le h$, les limites de $g$ et de $h$ doivent être ... (répondre par un mot).`, type: "short", answer: { type: "short", accepted: ["égales"] }, difficulty: 4 },
    { title: r`Règles de comparaison et gendarmes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a}g(x)=+\infty$.`, r`Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=\ell$, alors $\lim_{x\to a}f(x)=\ell$.`, r`Si $\lvert f(x)-\ell\rvert\le h(x)$ avec $\lim_{x\to a}h(x)=0$, alors $\lim_{x\to a}f(x)=\ell$.`, r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}f(x)=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minoration par $x^2-1$`, prompt: r`Soit $f$ définie pour $x$ assez grand avec $f(x)\ge x^2-1$. Que peut-on conclure sur $\lim_{x\to+\infty}f(x)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`On ne peut pas conclure.`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Écart à $2$ majoré par $\frac{3}{x}$`, prompt: r`Soit $f$ définie pour $x>0$ telle que $\lvert f(x)-2\rvert\le\frac{3}{x}$. Combien vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Comparaison et valeur absolue`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\lvert f(x)\rvert\le g(x)$ et $\lim_{x\to a}g(x)=0$, alors $\lim_{x\to a}f(x)=0$.`, r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}f(x)=-\infty$.`, r`Si $g(x)\le f(x)\le h(x)$, $\lim_{x\to a}g(x)=-1$ et $\lim_{x\to a}h(x)=1$, alors $\lim_{x\to a}f(x)=0$.`, r`Si $g(x)\le f(x)\le h(x)$ et $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=5$, alors $\lim_{x\to a}f(x)=5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Minorant qui tend vers $+\infty$`, prompt: r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, alors :`, type: "qcm", options: [r`$\lim_{x\to a}g(x)=+\infty$`, r`$\lim_{x\to a}g(x)=-\infty$`, r`$\lim_{x\to a}g(x)=0$`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse des critères de comparaison`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a}g(x)=+\infty$.`, r`Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}f(x)=-\infty$.`, r`Si $\lvert f(x)-3\rvert\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=-3$.`, r`Si $0\le f(x)\le\frac{1}{x^2}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s5": [
    { title: r`Logarithme sur x`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{\ln x}{x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit x logarithme en zéro`, prompt: r`Quelle est la valeur de $\lim_{x\to0^+}x\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Exponentielle sur x`, prompt: r`A-t-on $\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Croissances comparées de base`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$`, r`$\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$`, r`$\lim_{x\to+\infty}\dfrac{x}{e^x}=0$`, r`$\lim_{x\to+\infty}\dfrac{\ln x}{x^2}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Logarithme sur racine carrée`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{\ln x}{\sqrt{x}}$ ?`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`$0$`, r`$-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Logarithme d'une puissance`, prompt: r`Quelle est la valeur de $\lim_{x\to+\infty}\dfrac{\ln(x^4)}{\ln x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Puissance fois exponentielle en moins l'infini`, prompt: r`La limite $\lim_{x\to-\infty}x^3e^x$ existe-t-elle et vaut-elle $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Croissances comparées avec des puissances`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$.`, r`$\lim_{x\to+\infty}\dfrac{e^x}{x^3}=+\infty$.`, r`$\lim_{x\to+\infty}\dfrac{x^3}{e^x}=0$.`, r`$\lim_{x\to-\infty}x^2e^x=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Puissance cinquième sur exponentielle`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{x^5}{e^x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$5$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Franchir un seuil avec exponentielle`, prompt: r`Quelle est la plus petite valeur entière de $x\geq1$ telle que $\dfrac{e^x}{x}>10$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Puissance quatrième sur exponentielle`, prompt: r`La limite $\lim_{x\to+\infty}\dfrac{x^4}{e^x}$ vaut-elle $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Croissances comparées en zéro et en l'infini`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^+}x\ln x=0$`, r`$\lim_{x\to+\infty}\dfrac{\ln x}{x^2}=0$`, r`$\lim_{x\to-\infty}x^4e^x=0$`, r`$\lim_{x\to+\infty}\dfrac{e^x}{x^4}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`x sur logarithme`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{x}{\ln x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil pour logarithme sur x`, prompt: r`Quelle est la plus petite valeur entière de $x\geq2$ telle que $\dfrac{\ln x}{x}<0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Logarithme sur puissance entière`, prompt: r`La limite $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}$ vaut-elle $0$ pour tout entier $n\geq1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Croissances comparées variées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\dfrac{x^2}{e^x}=0$`, r`$\lim_{x\to-\infty}xe^x=0$`, r`$\lim_{x\to0^+}x\ln x=0$`, r`$\lim_{x\to+\infty}\dfrac{e^x}{x^2}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Exponentielle sur puissance cinquième`, prompt: r`Que vaut $\lim_{x\to+\infty}\dfrac{e^x}{x^5}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Seuil pour exponentielle sur carré`, prompt: r`Quelle est la plus petite valeur entière de $x\geq1$ telle que $\dfrac{e^x}{x^2}>100$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Exponentielle en plus l'infini`, prompt: r`La limite $\lim_{x\to+\infty}x^2e^x$ vaut-elle $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse des croissances comparées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\geq1$, $\lim_{x\to-\infty}x^ne^x=0$.`, r`$\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$.`, r`$\lim_{x\to+\infty}\dfrac{e^x}{x^2}=+\infty$.`, r`$\lim_{x\to0^+}x\ln x=+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-continuite-p11-s6": [
    { title: r`Asymptote horizontale simple`, prompt: r`Quelle est l'asymptote horizontale à la courbe de $f(x)=2+\dfrac{1}{x}$ en $+\infty$ ?`, type: "qcm", options: [r`$y=0$`, r`$y=2$`, r`$x=0$`, r`$x=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite à l'infini et asymptote`, prompt: r`La courbe de $f(x)=3+\dfrac{1}{x^2}$ admet en $+\infty$ l'asymptote horizontale $y=L$. Quelle est la valeur de $L$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Asymptote verticale en 4`, prompt: r`La droite d'équation $x=4$ est-elle une asymptote verticale à la courbe de $f(x)=\dfrac{1}{x-4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Définitions des asymptotes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to+\infty}f(x)=5$, la droite $y=5$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`, r`Si $\lim_{x\to2^+}f(x)=+\infty$, la droite $x=2$ est asymptote verticale à la courbe de $f$.`, r`Une courbe ne peut jamais admettre deux asymptotes horizontales.`, r`Une asymptote verticale a pour équation $y=a$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Fraction rationnelle et horizontale`, prompt: r`Quelle est l'asymptote horizontale à la courbe de $f(x)=\dfrac{2x+1}{x-1}$ en $+\infty$ ?`, type: "qcm", options: [r`$y=0$`, r`$y=1$`, r`$y=2$`, r`$x=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Asymptote verticale en moins trois`, prompt: r`Quelle est l'asymptote verticale à la courbe de $f(x)=\dfrac{1}{x+3}$ ?`, type: "qcm", options: [r`$y=-3$`, r`$x=3$`, r`$x=1$`, r`$x=-3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Ordonnée de l'asymptote oblique`, prompt: r`La courbe de $f(x)=2x+5+\dfrac{1}{x}$ admet en $+\infty$ l'asymptote oblique $y=2x+b$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Parabole et asymptote`, prompt: r`La courbe de $f(x)=x^2$ admet-elle une asymptote oblique en $+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Asymptote horizontale y zéro`, prompt: r`Lesquelles des fonctions suivantes ont pour asymptote horizontale la droite $y=0$ en $+\infty$ ?`, type: "multi", options: [r`$f(x)=\dfrac{1}{x}$`, r`$f(x)=\dfrac{2}{x+1}$`, r`$f(x)=e^{-x}$`, r`$f(x)=\ln x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Pôle et asymptote verticale`, prompt: r`La courbe de $f(x)=\dfrac{x+1}{x-2}$ admet une asymptote verticale d'équation $x=a$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Asymptote oblique affine`, prompt: r`Quelle est l'asymptote oblique à la courbe de $f(x)=3x-1+\dfrac{1}{x}$ en $+\infty$ ?`, type: "qcm", options: [r`$y=3x-1$`, r`$y=3x+1$`, r`$y=3x$`, r`$y=x-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des coefficients d'une oblique`, prompt: r`La courbe de $f(x)=\dfrac{2x^2+3x+1}{x-1}$ admet en $+\infty$ une asymptote oblique d'équation $y=ax+b$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Vérifier une asymptote oblique`, prompt: r`La droite $y=x+1$ est-elle une asymptote oblique à la courbe de $f(x)=x+1+\dfrac{1}{x}$ en $+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les trois types d'asymptotes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $\lim_{x\to+\infty}f(x)=3$, la droite $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`, r`Si $\lim_{x\to a^-}f(x)=-\infty$, la droite $x=a$ est asymptote verticale à la courbe de $f$.`, r`Si $\lim_{x\to+\infty}\bigl(f(x)-(2x-1)\bigr)=0$, la droite $y=2x-1$ est asymptote oblique à la courbe de $f$ en $+\infty$.`, r`Pour trouver $a$ dans l'asymptote $y=ax+b$, on calcule $\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Position sous une asymptote`, prompt: r`Pour $x>0$, la courbe de $f(x)=2-\dfrac{1}{x}$ est-elle située au-dessus de son asymptote horizontale $y=2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Asymptote oblique d'une racine`, prompt: r`Quelle est l'asymptote oblique à la courbe de $f(x)=\sqrt{x^2+x}$ en $+\infty$ ?`, type: "qcm", options: [r`$y=x$`, r`$y=x+\dfrac{1}{2}$`, r`$y=x+1$`, r`$y=2x+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des coefficients d'une autre oblique`, prompt: r`La courbe de $f(x)=\dfrac{2x^2+1}{x-1}$ admet en $+\infty$ une asymptote oblique d'équation $y=ax+b$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Racine carrée et asymptote oblique`, prompt: r`La droite $y=x$ est-elle une asymptote oblique à la courbe de $f(x)=\sqrt{x^2+1}$ en $+\infty$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Position relative et asymptotes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si pour tout $x>0$, $f(x)-(2x+1)=\dfrac{1}{x}$, alors la courbe de $f$ est au-dessus de son asymptote $y=2x+1$ pour $x>0$.`, r`Si $\lim_{x\to+\infty}\bigl(f(x)-3\bigr)=0$, alors la droite $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`, r`La courbe de $f(x)=\dfrac{1}{x}$ admet l'axe des abscisses comme asymptote horizontale en $+\infty$ et en $-\infty$.`, r`La droite $x=0$ est une asymptote oblique à la courbe de $f(x)=\dfrac{1}{x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Reconnaître une asymptote oblique`, prompt: r`Lesquelles des fonctions suivantes admettent une asymptote oblique en $+\infty$ ?`, type: "multi", options: [r`$f(x)=x+\dfrac{1}{x}$`, r`$f(x)=x+\sqrt{x}$`, r`$f(x)=\sqrt{x^2+1}$`, r`$f(x)=\dfrac{x^2+2}{x-1}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-continuite-p0-s0": [
    r`**Étape 1 — Interpréter la limite en $+\infty$.**
On étudie le comportement de $\frac1x$ lorsque $x$ devient très grand. Pour $x>0$, $\frac1x$ est positif et devient aussi petit que l'on veut quand $x$ augmente.

**Étape 2 — Conclure.**
Pour tout $M>0$, si $x>M$, alors $0<\frac1x<\frac1M$. La fonction $\frac1x$ tend donc vers $0$ en $+\infty$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La valeur $1$ est atteinte en $x=1$ mais n'est pas la limite en $+\infty$. Les valeurs $+\infty$ et $-\infty$ ne conviennent pas, car $\frac1x$ reste positif et tend vers $0$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser la limite de référence.**
On sait que
$$\lim_{x\to+\infty}\frac1x=0.$$

**Étape 2 — Utiliser les opérations sur les limites.**
La constante $3$ a pour limite $3$. La limite d'une somme étant la somme des limites lorsque celles-ci sont finies, on obtient
$$\lim_{x\to+\infty}\left(3+\frac1x\right)=3+0=3.$$

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que pour $x=1000$, $3+\frac1{1000}=3{,}001$, valeur proche de $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le théorème des valeurs intermédiaires.**
Si $f$ est continue sur un intervalle $[a\,;\,b]$ et si $k$ est un réel compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution $c$ dans $[a\,;\,b]$.

**Étape 2 — Appliquer avec $a=0$ et $b=1$.**
L'énoncé suppose $f$ continue sur $[0\,;\,1]$ et $k$ compris entre $f(0)$ et $f(1)$. Toutes les hypothèses du théorème sont vérifiées : il existe donc $c\in[0\,;\,1]$ tel que $f(c)=k$.

**Étape 3 — Conclure.**
L'existence d'une solution est bien garantie. Attention, le théorème ne dit rien sur l'unicité de cette solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une fonction polynôme.**
La fonction $f(x)=x^2+1$ est une fonction polynôme, donc elle est continue sur $\mathbb{R}$ et en particulier en $2$.

**Étape 2 — Calculer la valeur en $2$.**
Pour une fonction continue en $a$, la limite en $a$ s'obtient en remplaçant $x$ par $a$ :
$$f(2)=2^2+1=4+1=5.$$

**Étape 3 — Conclure.**
On a donc $\lim_{x\to2}(x^2+1)=5$. La limite cherchée est $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Étudier la partie entière sur un intervalle autour d'un entier.**
Pour un entier relatif $n$, la partie entière $E(x)$ vaut $n-1$ si $n-1\le x<n$, et $n$ si $n\le x<n+1$. La fonction est constante sur chacun de ces intervalles, avec un saut en $n$.

**Étape 2 — Comparer les limites à gauche et à droite.**
Quand $x\to n^-$, on a $E(x)=n-1$, donc la limite à gauche vaut $n-1$. Quand $x\to n^+$, on a $E(x)=n$, donc la limite à droite vaut $n$. Ces deux limites sont différentes : $E$ n'est pas continue en $n$.

**Étape 3 — Conclure.**
La fonction partie entière est discontinue en tout entier relatif, et continue ailleurs. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « tout entier relatif ».`,
    r`**Étape 1 — Mettre $x$ en facteur.**
Pour $x\ne0$, on peut écrire
$$\frac{x+1}{x-1}=\frac{x\left(1+\frac1x\right)}{x\left(1-\frac1x\right)}=\frac{1+\frac1x}{1-\frac1x}.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, on a $\frac1x\to0$. Donc le numérateur tend vers $1$ et le dénominateur tend vers $1$. Par quotient des limites,
$$\lim_{x\to+\infty}\frac{x+1}{x-1}=\frac{1+0}{1-0}=1.$$

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que pour $x=1000$, $\frac{1001}{999}\approx1{,}002$, proche de $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un quotient de fonctions continues.**
La fonction $x\mapsto1$ est continue sur $\mathbb{R}$ et la fonction $x\mapsto x$ est continue sur $\mathbb{R}$. Le quotient $f(x)=\frac1x$ est donc continu en tout point où le dénominateur ne s'annule pas, c'est-à-dire sur $\mathbb{R}^*$.

**Étape 2 — Vérifier les autres propositions.**
La fonction n'est pas définie en $0$, donc elle ne peut pas être continue en $0$ : les propositions C et D sont fausses. La proposition A est contraire à ce qui précède.

**Étape 3 — Conclure.**
La fonction inverse est continue sur $\mathbb{R}^*$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « est continue sur $\mathbb{R}^*$ ».`,
    r`**Étape 1 — Analyser le comportement de $\frac1x$ en $0$.**
Quand $x\to0^+$, $\frac1x\to+\infty$ et quand $x\to0^-$, $\frac1x\to-\infty$. La quantité $\frac1x$ parcourt donc des valeurs positives et négatives de plus en plus grandes en module.

**Étape 2 — Montrer l'oscillation de $\sin\frac1x$.**
Considérons les suites $x_n=\frac{1}{\frac{\pi}{2}+2n\pi}$ et $y_n=\frac{1}{-\frac{\pi}{2}+2n\pi}$. Les deux tendent vers $0$, et
$$f(x_n)=\sin\left(\frac{\pi}{2}+2n\pi\right)=1,\qquad f(y_n)=\sin\left(-\frac{\pi}{2}+2n\pi\right)=-1.$$
La fonction prend donc des valeurs proches de $1$ et de $-1$ au voisinage de $0$.

**Étape 3 — Conclure.**
La fonction $f$ n'a pas de limite en $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser par le terme de plus haut degré.**
Pour $x\ne0$, on divise le numérateur et le dénominateur par $x^2$ :
$$\frac{x^2-x}{x^2+1}=\frac{1-\frac1x}{1+\frac1{x^2}}.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac1x\to0$ et $\frac1{x^2}\to0$. Donc le numérateur tend vers $1$ et le dénominateur tend vers $1$. Par quotient,
$$\lim_{x\to+\infty}\frac{x^2-x}{x^2+1}=\frac{1-0}{1+0}=1.$$

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
La dérivabilité implique la continuité : si $f$ est dérivable en $a$, alors $\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=f'(a)$, ce qui entraîne $\lim_{h\to0}f(a+h)=f(a)$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La fonction valeur absolue vérifie $|x|\to0$ quand $x\to0$, et $|0|=0$. Elle est donc continue en $0$. La proposition C est vraie.

**Étape 3 — Écarter A et D.**
La réciproque de B est fausse : la fonction $|x|$ est continue en $0$ mais non dérivable en $0$, donc A est fausse. La partie entière présente un saut en chaque entier, donc elle n'est pas continue sur $\mathbb{R}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Toute fonction dérivable est continue. » et la proposition C : « La fonction valeur absolue est continue en $0$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\ne1$, on reconnaît une identité remarquable :
$$x^2-1=(x-1)(x+1).$$
Donc
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Calculer la limite.**
La limite en $1$ ne dépend pas de la valeur de $f$ en $1$ (où $f$ n'est pas définie). Pour $x\ne1$, $f(x)=x+1$, donc
$$\lim_{x\to1}f(x)=\lim_{x\to1}(x+1)=1+1=2.$$

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que pour $x=1{,}001$, $f(x)=2{,}001$, proche de $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Étudier les fonctions proposées.**
La fonction $x^2$ est continue en $0$ car $0^2=0$ et $x^2\to0$ quand $x\to0$. La fonction $|x|$ est continue en $0$ car $|x|\to0$. La fonction $\cos x$ est continue en $0$ car $\cos x\to\cos0=1$.

**Étape 2 — Étudier la fonction inverse.**
La fonction $x\mapsto\frac1x$ n'est pas définie en $0$. Elle ne peut donc pas être continue en $0$. De plus, ses limites à gauche et à droite en $0$ sont respectivement $-\infty$ et $+\infty$.

**Étape 3 — Conclure.**
La seule fonction qui n'est pas continue en $0$ est $x\mapsto\frac1x$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac1x$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f$ est continue sur $[a\,;\,b]$. La condition $f(a)f(b)<0$ signifie que $f(a)$ et $f(b)$ sont de signes contraires, donc $0$ est compris entre $f(a)$ et $f(b)$.

**Étape 2 — Appliquer le théorème des valeurs intermédiaires.**
Le théorème affirme qu'il existe $c\in[a\,;\,b]$ tel que $f(c)=0$. Comme $f(a)$ et $f(b)$ sont non nuls, $c$ est différent de $a$ et de $b$ : on a donc $c\in]a\,;\,b[$.

**Étape 3 — Conclure.**
L'équation $f(x)=0$ admet bien au moins une solution dans l'intervalle ouvert $]a\,;\,b[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre $x$ en facteur.**
Pour $x\ne0$,
$$\frac{x+3}{2x+1}=\frac{x\left(1+\frac3x\right)}{x\left(2+\frac1x\right)}=\frac{1+\frac3x}{2+\frac1x}.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac3x\to0$ et $\frac1x\to0$. Le numérateur tend vers $1$ et le dénominateur vers $2$. Donc
$$\lim_{x\to+\infty}\frac{x+3}{2x+1}=\frac{1+0}{2+0}=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La limite cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par définition, $f$ est continue en $a$ si et seulement si $\lim_{x\to a}f(x)=f(a)$. La proposition A est vraie.

**Étape 2 — Écarter B et C.**
La limite en $a$ ne dépend pas de $f(a)$ : si $f(x)=x^2$ pour $x\ne1$ et $f(1)=5$, alors $\lim_{x\to1}f(x)=1$ et non $5$. La proposition B est fausse. De plus, $f$ n'a pas besoin d'être définie en $a$ pour que la limite existe : $\frac{x^2-1}{x-1}$ a pour limite $2$ en $1$ sans être définie en $1$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La fonction $x\mapsto x^2$ est une fonction polynôme, donc continue en tout réel. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$. » et la proposition D : « La fonction $x\mapsto x^2$ est continue en tout réel. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$,
$$\sqrt{x^2+x}-x=\frac{\left(\sqrt{x^2+x}-x\right)\left(\sqrt{x^2+x}+x\right)}{\sqrt{x^2+x}+x}=\frac{x^2+x-x^2}{\sqrt{x^2+x}+x}.$$

**Étape 2 — Simplifier.**
Le numérateur vaut $x$, donc
$$\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}.$$
En factorisant $x>0$ au dénominateur : $\sqrt{x^2+x}=x\sqrt{1+\frac1x}$, d'où
$$\sqrt{x^2+x}-x=\frac{x}{x\left(\sqrt{1+\frac1x}+1\right)}=\frac{1}{\sqrt{1+\frac1x}+1}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to+\infty$, $\frac1x\to0$, donc le dénominateur tend vers $\sqrt1+1=2$. La limite vaut $\frac12=0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\ne2$, on reconnaît $x^2-4=(x-2)(x+2)$, donc
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Calculer la limite en $2$.**
La limite en $2$ ne dépend pas de la valeur en $2$. D'après la simplification,
$$\lim_{x\to2}f(x)=\lim_{x\to2}(x+2)=2+2=4.$$

**Étape 3 — Conclure sur le prolongement.**
Pour prolonger $f$ par continuité en $2$, il faut poser $f(2)$ égal à cette limite, c'est-à-dire $4$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Étudier la partie entière à gauche de $0$.**
Si $-1\le x<0$, alors $E(x)=-1$. Donc quand $x\to0^-$, la fonction est constamment égale à $-1$ et
$$\lim_{x\to0^-}E(x)=-1.$$

**Étape 2 — Étudier la partie entière à droite de $0$.**
Si $0\le x<1$, alors $E(x)=0$. Donc quand $x\to0^+$,
$$\lim_{x\to0^+}E(x)=0.$$

**Étape 3 — Conclure.**
Les limites à gauche et à droite en $0$ sont différentes ($-1$ et $0$). La fonction $E$ n'a donc pas de limite en $0$, et l'égalité $\lim_{x\to0}E(x)=0$ est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$,
$$\sqrt{x+1}-\sqrt{x}=\frac{\left(\sqrt{x+1}-\sqrt{x}\right)\left(\sqrt{x+1}+\sqrt{x}\right)}{\sqrt{x+1}+\sqrt{x}}=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt{x}}.$$

**Étape 2 — Simplifier.**
Le numérateur vaut $1$, donc
$$\sqrt{x+1}-\sqrt{x}=\frac{1}{\sqrt{x+1}+\sqrt{x}}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to+\infty$, $\sqrt{x+1}\to+\infty$ et $\sqrt{x}\to+\infty$, donc le dénominateur tend vers $+\infty$. Par inverse, la limite vaut $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'image d'un intervalle par une fonction continue est un intervalle : c'est une conséquence du théorème des valeurs intermédiaires. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Toute fonction continue sur un segment $[a\,;\,b]$ est bornée sur ce segment et atteint ses bornes. La proposition B est vraie.

**Étape 3 — Écarter C et vérifier D.**
La proposition C est fausse : si on modifie la fonction identité sur $[0\,;\,1]$ en posant $f\left(\frac12\right)=2$, la fonction n'est pas continue en $\frac12$ mais son image reste un intervalle. Le théorème des valeurs intermédiaires garantit seulement l'existence d'une solution, pas son unicité, qui demande en plus la stricte monotonie : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a\,;\,b]$, alors l'image de $[a\,;\,b]$ par $f$ est un intervalle. », la proposition B : « Toute fonction continue sur $[a\,;\,b]$ est bornée sur $[a\,;\,b]$. » et la proposition D : « Le théorème des valeurs intermédiaires donne l'existence d'une solution mais pas son unicité. ».`,
  ],
  "tle-continuite-p1-s0": [
    r`**Étape 1 — Rappeler la définition.**
On dit que $\lim_{x\to a}f(x)=L$ si pour tout $\varepsilon>0$, il existe $\delta>0$ tel que, pour tout $x\in D$,
$$0<|x-a|<\delta\implies|f(x)-L|<\varepsilon.$$

**Étape 2 — Repérer les deux points essentiels.**
La condition porte sur $0<|x-a|<\delta$ : on exclut $x=a$, et $\delta$ est choisi en fonction de $\varepsilon$. C'est exactement la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B omet $0<$, ce qui imposerait une condition sur $f(a)$ elle-même. Les propositions C et D échangent les rôles de $\varepsilon$ et $\delta$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0<|x-a|<\delta\implies|f(x)-L|<\varepsilon$ ».`,
    r`**Étape 1 — Reconnaître une fonction affine.**
La fonction $f(x)=2x+1$ est une fonction affine, donc continue sur $\mathbb{R}$. En un réel $a$, sa limite est $f(a)$.

**Étape 2 — Calculer.**
Pour $a=3$ :
$$f(3)=2\times3+1=6+1=7.$$
Donc $\lim_{x\to3}(2x+1)=7$.

**Étape 3 — Conclure.**
La limite cherchée est $7$. On peut aussi le voir directement : quand $x$ se rapproche de $3$, $2x+1$ se rapproche de $2\times3+1=7$.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Lire la définition.**
La définition de $\lim_{x\to a}f(x)=L$ utilise la condition $0<|x-a|<\delta$. Le $0<$ signifie explicitement que $x$ est différent de $a$ : on n'évalue jamais $f$ en $a$ dans cette condition.

**Étape 2 — Donner un exemple.**
La fonction $f(x)=\frac{x^2-1}{x-1}$ n'est pas définie en $1$. Pourtant, pour $x\ne1$, $f(x)=x+1$, donc $\lim_{x\to1}f(x)=2$. La limite existe sans que $f$ soit définie en $1$.

**Étape 3 — Conclure.**
La valeur $f(a)$ n'est pas nécessaire pour définir la limite en $a$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître une fonction polynôme.**
La fonction $f(x)=x^2+2x$ est une fonction polynôme, donc continue sur $\mathbb{R}$. En particulier, sa limite en $1$ est sa valeur en $1$.

**Étape 2 — Calculer.**
On remplace $x$ par $1$ :
$$f(1)=1^2+2\times1=1+2=3.$$

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que pour $x=1{,}01$, $x^2+2x\approx3{,}0301$, proche de $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Analyser le rôle de $f(a)$.**
La définition d'une limite en $a$ ne fait intervenir que les valeurs $f(x)$ pour $x\ne a$ assez proche de $a$. La valeur $f(a)$, lorsqu'elle existe, n'intervient donc pas.

**Étape 2 — Reconnaître l'expression correcte.**
La limite décrit le comportement de $f$ au voisinage de $a$ : c'est la proposition C. Elle ne dépend ni de $f(a)$ ni de la dérivée en $a$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : si $f(x)=x^2$ pour $x\ne1$ et $f(1)=5$, alors la limite en $1$ vaut $1$ et non $5$. Les propositions B et D font intervenir la dérivée ou $f(a)$, qui ne déterminent pas la limite. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « du comportement de $f$ au voisinage de $a$ ».`,
    r`**Étape 1 — Reconnaître une fonction affine.**
La fonction $f(x)=3x-2$ est affine, donc continue sur $\mathbb{R}$. Sa limite en $2$ est $f(2)$.

**Étape 2 — Calculer.**
On remplace $x$ par $2$ :
$$f(2)=3\times2-2=6-2=4.$$

**Étape 3 — Conclure.**
La limite cherchée est $4$. Quand $x$ se rapproche de $2$, $3x-2$ se rapproche de $3\times2-2=4$. On peut le vérifier directement avec la définition : $|(3x-2)-4|=|3x-6|=3|x-2|$, donc pour tout $\varepsilon>0$, il suffit de choisir $\delta=\frac{\varepsilon}{3}$ pour obtenir $|(3x-2)-4|<\varepsilon$ dès que $|x-2|<\delta$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Rappeler l'ordre des quantificateurs.**
La définition s'écrit : pour tout $\varepsilon>0$, il existe $\delta>0$ tel que, pour tout $x$, si $0<|x-a|<\delta$, alors $|f(x)-L|<\varepsilon$. Le $\varepsilon$ est choisi d'abord, puis on cherche $\delta$ qui en dépend.

**Étape 2 — Identifier la bonne écriture.**
C'est la proposition C qui respecte cet ordre : « pour tout $\varepsilon>0$, il existe $\delta>0$ tel que... ».

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse les rôles : elle prétend qu'un seul $\varepsilon$ convient pour tous les $\delta$. La proposition B omet la condition sur $x$ et ne traduit pas la définition. La proposition D est fausse : la propriété doit être vérifiée pour tout $\varepsilon>0$, aussi petit soit-il. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies|f(x)-L|<\varepsilon$ ».`,
    r`**Étape 1 — Rappeler la définition de la continuité.**
Une fonction $f$ est continue en $a$ si et seulement si
$$\lim_{x\to a}f(x)=f(a).$$

**Étape 2 — Comparer les valeurs.**
Ici $\lim_{x\to1}f(x)=2$ et $f(1)=5$. Ces deux valeurs sont différentes : $2\ne5$.

**Étape 3 — Conclure.**
L'égalité $\lim_{x\to1}f(x)=f(1)$ n'est pas vérifiée, donc $f$ n'est pas continue en $1$. L'affirmation est vraie. On peut se représenter la courbe avec un point isolé en $(1\,;\,5)$ alors que le reste de la courbe passe par l'ordonnée $2$ en $x=1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se placer dans l'intervalle $|x-2|<1$.**
La condition $|x-2|<1$ signifie $-1<x-2<1$, donc $1<x<3$.

**Étape 2 — Encadrer $x+2$.**
On ajoute $2$ à chaque membre : $3<x+2<5$. Ainsi $x+2$ est positif et strictement inférieur à $5$.

**Étape 3 — Conclure.**
On a donc $|x+2|<5$. Le nombre $5$ est une majoration de $|x+2|$ sur l'intervalle $]1\,;\,3[$. C'est la majoration utilisée ensuite pour montrer que $|x^2-4|<5|x-2|$. En effet, si $|x-2|<\delta$ avec $\delta=\min(1\,;\,\frac{\varepsilon}{5})$, alors $|x-2|<1$ donne $|x+2|<5$ et $|x-2|<\frac{\varepsilon}{5}$, donc $|x^2-4|<5\times\frac{\varepsilon}{5}=\varepsilon$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
La valeur $f(a)$ n'intervient pas dans la définition de la limite, qui ne regarde que les $x\ne a$ proches de $a$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une fonction peut avoir une limite en $a$ sans être définie en $a$. Par exemple $f(x)=\frac{x^2-1}{x-1}$ n'est pas définie en $1$, mais $f(x)=x+1$ pour $x\ne1$, donc $\lim_{x\to1}f(x)=2$. La proposition C est vraie.

**Étape 3 — Écarter A et D.**
La proposition A est fausse : $f$ peut être définie en $a$ sans être continue en $a$. La proposition D est fausse : la limite $L$ peut être différente de $f(a)$. Par exemple, si $f(x)=x^2$ pour $x\ne1$ et $f(1)=5$, alors la limite vaut $1$ mais $f(1)=5$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La limite en $a$ ne dépend pas de la valeur de $f(a)$. » et la proposition C : « Si $f$ n'est pas définie en $a$, la limite en $a$ peut tout de même exister. ».`,
    r`**Étape 1 — Calculer $\frac{\varepsilon}{5}$.**
On a $\varepsilon=0{,}5$, donc
$$\frac{\varepsilon}{5}=\frac{0{,}5}{5}=0{,}1.$$

**Étape 2 — Prendre le minimum.**
On a $\delta=\min\left(1\,;\,\frac{\varepsilon}{5}\right)=\min(1\,;\,0{,}1)$.

**Étape 3 — Conclure.**
Le plus petit des deux nombres est $0{,}1$, donc $\delta=0{,}1$. En effet, si $|x-2|<0{,}1$, alors $|x-2|<1$, donc $|x+2|<5$, et $|x^2-4|<5\times0{,}1=0{,}5=\varepsilon$.

> **Conclusion.** On obtient $\boxed{0{,}1}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de carrés : $x^2-9=(x-3)(x+3)$. Donc, pour $x\ne3$,
$$f(x)=\frac{(x-3)(x+3)}{x-3}=x+3.$$

**Étape 2 — Calculer la limite.**
La limite en $3$ ignore la valeur en $3$. Puisque $f(x)=x+3$ pour $x\ne3$,
$$\lim_{x\to3}f(x)=\lim_{x\to3}(x+3)=3+3=6.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La valeur $0$ correspondrait à $f(3)$ si l'on remplaçait naïvement numérateur et dénominateur par $0$. La valeur $3$ ne correspond pas au calcul. La limite existe bien et vaut $6$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Comprendre l'énoncé.**
L'énoncé affirme que le seul fait d'être définie en $a$ garantirait l'existence d'une limite finie en $a$. Pour prouver que c'est faux, il suffit de trouver une fonction définie en $a$ qui n'a pas de limite en $a$.

**Étape 2 — Donner un contre-exemple.**
Prenons la fonction partie entière $E$. Elle est définie en $0$, puisque $E(0)=0$. Or, quand $x\to0^-$, $E(x)=-1$, et quand $x\to0^+$, $E(x)=0$. Les limites à gauche et à droite sont différentes, donc $E$ n'a pas de limite en $0$.

**Étape 3 — Conclure.**
Être définie en $a$ ne suffit pas à garantir l'existence d'une limite en $a$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de cubes : $x^3-8=(x-2)(x^2+2x+4)$. Pour $x\ne2$,
$$\frac{x^3-8}{x-2}=x^2+2x+4.$$

**Étape 2 — Calculer la limite.**
La limite en $2$ ne dépend pas de la valeur en $2$. On obtient
$$\lim_{x\to2}\frac{x^3-8}{x-2}=2^2+2\times2+4=4+4+4=12.$$

**Étape 3 — Conclure.**
La limite cherchée est $12$. On peut vérifier ce résultat en prenant $x=2{,}1$ : $\frac{2{,}1^3-8}{2{,}1-2}=\frac{9{,}261-8}{0{,}1}=12{,}61$, valeur proche de $12$ lorsque $x$ est proche de $2$.

> **Conclusion.** On obtient $\boxed{12}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f(x)\to L$, alors $f(x)-L\to0$ : la proposition A est vraie. C'est une reformulation directe de la définition avec $\varepsilon$.

**Étape 2 — Vérifier la proposition B.**
La définition dit que pour tout $\varepsilon>0$, $f(x)$ est à distance inférieure à $\varepsilon$ de $L$ pour $x$ assez proche de $a$. Tout intervalle ouvert contenant $L$ contient un intervalle $]L-\varepsilon\,;\,L+\varepsilon[$, donc $f(x)$ appartient à cet intervalle pour $x$ assez proche de $a$. La proposition B est vraie.

**Étape 3 — Écarter C et vérifier D.**
La limite ne dépend pas de $f(a)$ : la proposition C est fausse. Si $f$ et $g$ coïncident pour tout $x\ne a$ au voisinage de $a$, elles prennent les mêmes valeurs sur le domaine qui sert à calculer la limite : elles ont donc la même limite en $a$. La proposition D est vraie. En effet, les définitions de $\lim_{x\to a}f(x)=L$ et de $\lim_{x\to a}g(x)=L$ portent sur les mêmes valeurs de $x\ne a$, donc la même condition $|f(x)-L|<\varepsilon$ équivaut à $|g(x)-L|<\varepsilon$ au voisinage de $a$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a}(f(x)-L)=0$. », la proposition B : « Si $\lim_{x\to a}f(x)=L$, alors pour $x$ assez proche de $a$, $f(x)$ appartient à tout intervalle ouvert contenant $L$. » et la proposition D : « Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$, alors $f$ et $g$ ont la même limite en $a$ lorsqu'elles en admettent une. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On regroupe les termes :
$$x^3-2x^2+3x-6=x^2(x-2)+3(x-2)=(x-2)(x^2+3).$$

**Étape 2 — Simplifier pour $x\ne2$.**
Pour $x\ne2$, le facteur $x-2$ est non nul et
$$\frac{x^3-2x^2+3x-6}{x-2}=x^2+3.$$

**Étape 3 — Calculer la limite.**
La limite en $2$ ignore la valeur en $2$. Donc
$$\lim_{x\to2}\frac{x^3-2x^2+3x-6}{x-2}=2^2+3=4+3=7.$$
On peut vérifier le calcul pour $x=2{,}1$ : le quotient vaut $\frac{9{,}261-8{,}82+6{,}3-6}{0{,}1}=\frac{0{,}741}{0{,}1}=7{,}41$, valeur proche de $7$ quand $x$ est proche de $2$.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Remplacer dans l'expression de $\delta$.**
On a $\varepsilon=0{,}1$, donc
$$\frac{\varepsilon}{5}=\frac{0{,}1}{5}=0{,}02.$$

**Étape 2 — Prendre le minimum.**
Ainsi
$$\delta=\min\left(1\,;\,\frac{\varepsilon}{5}\right)=\min(1\,;\,0{,}02)=0{,}02.$$
C'est la proposition B.

**Étape 3 — Vérifier et écarter les autres propositions.**
Si $|x-2|<0{,}02$, alors $|x-2|<1$, donc $|x+2|<5$, et $|f(x)-4|=|x-2|\,|x+2|<0{,}02\times5=0{,}1=\varepsilon$. La valeur $0{,}01$ ne correspond pas à la formule $\varepsilon/5$, $0{,}2$ et $0{,}5$ sont trop grandes. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}02$ ».`,
    r`**Étape 1 — Rappeler la définition de la continuité.**
Pour que $f$ soit continue en $a$, il faut et il suffit que $\lim_{x\to a}f(x)=f(a)$. L'existence d'une limite finie $L$ en $a$ ne dit rien sur la valeur de $f(a)$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ pour $x\ne0$ et $f(0)=1$. Alors $\lim_{x\to0}f(x)=0$ (car $x^2\to0$), mais $f(0)=1\ne0$. La fonction n'est pas continue en $0$.

**Étape 3 — Conclure.**
L'existence de la limite ne suffit pas à assurer la continuité : il faut aussi que la limite soit égale à $f(a)$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Résoudre l'inégalité $|\sqrt{x}-2|<0{,}1$.**
Pour $x\ge0$, on a
$$|\sqrt{x}-2|<0{,}1\iff 1{,}9<\sqrt{x}<2{,}1.$$
Comme la fonction racine carrée est croissante sur $[0\,;\,+\infty[$, on élève au carré :
$$1{,}9^2<x<2{,}1^2,\qquad\text{c'est-à-dire}\qquad 3{,}61<x<4{,}41.$$

**Étape 2 — Chercher un intervalle symétrique autour de $4$.**
On veut que tout $x$ tel que $0<|x-4|<\delta$, c'est-à-dire $4-\delta<x<4+\delta$ avec $x\ne4$, vérifie $3{,}61<x<4{,}41$. Il faut donc
$$4-\delta\ge3{,}61\quad\text{et}\quad4+\delta\le4{,}41,$$
soit $\delta\le0{,}39$ et $\delta\le0{,}41$.

**Étape 3 — Conclure.**
Le plus grand $\delta$ possible est le plus petit des deux nombres, soit $\delta=0{,}39$.

> **Conclusion.** On obtient $\boxed{0{,}39}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans la définition, $\varepsilon>0$ est fixé d'abord, puis on cherche $\delta>0$ qui en dépend. La proposition A est vraie.

**Étape 2 — Écarter B et D.**
La limite en $a$ ne dépend pas de $f(a)$ : la proposition B est fausse. De même, $f$ peut avoir une limite en $a$ sans être définie en $a$, par exemple $\frac{x^2-1}{x-1}$ en $1$ : la proposition D est fausse.

**Étape 3 — Vérifier la proposition C.**
Si $\lim_{x\to a}f(x)=L$ avec $L<0$, prenons $\varepsilon=\frac{-L}{2}>0$. Il existe $\delta>0$ tel que, pour $0<|x-a|<\delta$, $|f(x)-L|<\frac{-L}{2}$. En particulier $f(x)<L+\frac{-L}{2}=\frac L2<0$. Donc $f(x)<0$ pour $x$ assez proche de $a$ : la proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans la définition d'une limite, $\delta$ dépend de $\varepsilon$. » et la proposition C : « Si $\lim_{x\to a}f(x)=L$ avec $L<0$, alors $f(x)<0$ pour $x$ assez proche de $a$. ».`,
  ],
  "tle-continuite-p1-s1": [
    r`**Étape 1 — Lire la définition.**
On dit que $\lim_{x\to a}f(x)=+\infty$ si, pour tout réel $M>0$, il existe $\delta>0$ tel que, pour tout $x$ du domaine de définition,
$$0<|x-a|<\delta\implies f(x)>M.$$
Le nombre $M$ est choisi d'abord, puis on cherche $\delta$ qui dépend de $M$.

**Étape 2 — Identifier la bonne écriture.**
La proposition B respecte cet ordre : « pour tout $M>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)>M$ ».

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse les quantificateurs : elle fixe un seul $M$ avant de choisir $\delta$, ce qui ne garantit pas que $f$ dépasse des valeurs arbitrairement grandes. La proposition C échange aussi les rôles de $M$ et de $\delta$. La proposition D remplace $f(x)>M$ par $f(x)<M$, ce qui décrit une fonction majorée et non une limite $+\infty$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)>M$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne4$, on a $(x-4)^2>0$. Donc
$$f(x)>100\iff \frac{1}{(x-4)^2}>100\iff (x-4)^2<\frac{1}{100}.$$

**Étape 2 — Résoudre en $|x-4|$.**
Comme $(x-4)^2<\frac{1}{100}$ équivaut à $|x-4|<\frac{1}{10}$, tout réel $x$ tel que $0<|x-4|<0{,}1$ vérifie $f(x)>100$. Si $\delta>0{,}1$, on peut choisir $x$ tel que $0{,}1<|x-4|<\delta$ : alors $f(x)<100$. Le plus grand $\delta$ possible est donc $0{,}1$.

**Étape 3 — Conclure.**
Le seuil demandé est $\delta=0{,}1$ : dès que $x$ est à distance strictement inférieure à $0{,}1$ de $4$, la fonction dépasse $100$.

> **Conclusion.** On obtient $\boxed{0{,}1}$.`,
    r`**Étape 1 — Comprendre la notation.**
La notation $+\infty$ n'est pas un nombre réel : c'est une convention de langage pour décrire le comportement d'une fonction qui prend des valeurs arbitrairement grandes. On écrit $\lim_{x\to a}f(x)=+\infty$ sans pour autant considérer $+\infty$ comme une valeur numérique.

**Étape 2 — Conséquence sur les calculs.**
On ne peut donc pas additionner, multiplier ou soustraire $+\infty$ comme un réel. Une limite égale à $+\infty$ signifie précisément que la fonction n'admet pas de limite finie en $a$ : elle dépasse tout $M>0$ pour $x$ assez proche de $a$.

**Étape 3 — Conclure.**
Affirmer que $+\infty$ désigne un nombre réel est contraire à la définition. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne1$, on a $(x-1)^2>0$. Ainsi
$$f(x)>50\iff \frac{2}{(x-1)^2}>50\iff (x-1)^2<\frac{2}{50}=\frac{1}{25}.$$

**Étape 2 — Résoudre en $|x-1|$.**
On sait que $(x-1)^2<\frac{1}{25}$ équivaut à $|x-1|<\frac{1}{5}=0{,}2$. Donc $0<|x-1|<0{,}2$ implique $f(x)>50$. Si $\delta>0{,}2$, on peut trouver $x$ avec $0{,}2<|x-1|<\delta$, et alors $f(x)<50$ : le seuil $0{,}2$ est maximal.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}2$.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Étudier la fonction de la proposition C.**
Pour $x\ne2$, on a $(x-2)^2>0$, donc $-\frac{1}{(x-2)^2}<0$. Lorsque $x$ tend vers $2$, $(x-2)^2$ tend vers $0$ par valeurs positives, donc $\frac{1}{(x-2)^2}$ tend vers $+\infty$. En multipliant par $-1$, on obtient
$$\lim_{x\to2}-\frac{1}{(x-2)^2}=-\infty.$$
C'est bien la proposition C.

**Étape 2 — Écarter la proposition A.**
La fonction $\frac{1}{(x-2)^2}$ est positive et tend vers $+\infty$, pas vers $-\infty$.

**Étape 3 — Écarter les propositions B et D.**
Pour $\frac{1}{x-2}$, le numérateur est positif mais le signe de $x-2$ change autour de $2$ : la limite vaut $+\infty$ à droite et $-\infty$ à gauche, donc elle n'est pas égale à $-\infty$. Pour $-\frac{1}{x-2}$, les rôles sont inversés : la limite vaut $-\infty$ à droite et $+\infty$ à gauche, donc elle n'est pas égale à $-\infty$ non plus. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=-\frac{1}{(x-2)^2}$ ».`,
    r`**Étape 1 — Écrire la définition.**
On dit que $\lim_{x\to a}f(x)=-\infty$ si, pour tout réel $M>0$, il existe $\delta>0$ tel que, pour tout $x$ du domaine de définition,
$$0<|x-a|<\delta\implies f(x)<-M.$$
Le nombre $M$ mesure le seuil de négativité : $f(x)$ doit descendre en dessous de $-M$, aussi grand que soit $M$.

**Étape 2 — Identifier la bonne écriture.**
C'est la proposition A qui traduit exactement cette définition : « pour tout $M>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)<-M$ ».

**Étape 3 — Écarter les autres propositions.**
La proposition B impose $f(x)>-M$ : elle minore $f$ au lieu de la rendre arbitrairement négative. La proposition C échange les quantificateurs et fixe un seul $M$ avant $\delta$, ce qui ne suffit pas. La proposition D impose $|f(x)|>M$, ce qui permet aussi bien $f(x)>M$ que $f(x)<-M$ : elle ne distingue pas $+\infty$ de $-\infty$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall M>0,\ \exists\delta>0,\ 0<|x-a|<\delta\implies f(x)<-M$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne-1$, on a $(x+1)^2>0$. Donc
$$f(x)>75\iff \frac{3}{(x+1)^2}>75\iff (x+1)^2<\frac{3}{75}=\frac{1}{25}.$$

**Étape 2 — Résoudre en $|x+1|$.**
L'inégalité $(x+1)^2<\frac{1}{25}$ équivaut à $|x+1|<\frac{1}{5}=0{,}2$. Ainsi, tout $x$ vérifiant $0<|x+1|<0{,}2$ donne $f(x)>75$. Si $\delta>0{,}2$, on peut choisir $x$ tel que $0{,}2<|x+1|<\delta$, et alors $f(x)<75$ : le seuil $0{,}2$ ne peut pas être dépassé.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est donc $0{,}2$.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Comparer limite finie et limite infinie.**
Si $f$ admettait une limite finie $L$ en $a$, alors pour $x$ assez proche de $a$, $f(x)$ resterait bornée : par exemple, avec $\varepsilon=1$, il existerait $\delta>0$ tel que $0<|x-a|<\delta\implies |f(x)-L|<1$, donc $f(x)<L+1$.

**Étape 2 — Utiliser la limite infinie.**
Or $\lim_{x\to a}f(x)=+\infty$ signifie que, pour tout $M>0$, on a $f(x)>M$ pour $x$ assez proche de $a$. En choisissant $M=L+1$, on obtiendrait $f(x)>L+1$ pour $x$ assez proche de $a$, ce qui contredit l'inégalité précédente.

**Étape 3 — Conclure.**
Une fonction ne peut pas avoir à la fois une limite finie et une limite égale à $+\infty$ en $a$. L'existence d'une limite finie est donc exclue : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne-2$, on a $(x+2)^2>0$. On cherche
$$\frac{-5}{(x+2)^2}<-20.$$
En multipliant par $-1$, le sens de l'inégalité change :
$$\frac{5}{(x+2)^2}>20\iff (x+2)^2<\frac{5}{20}=\frac{1}{4}.$$

**Étape 2 — Résoudre en $|x+2|$.**
On obtient $|x+2|<\frac{1}{2}=0{,}5$. Tout $x$ tel que $0<|x+2|<0{,}5$ vérifie donc $f(x)<-20$. Si $\delta>0{,}5$, on peut trouver $x$ avec $0{,}5<|x+2|<\delta$, et alors $f(x)>-20$ : le seuil $0{,}5$ est maximal.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
La définition de $\lim_{x\to a}f(x)=+\infty$ dit que, pour tout $M>0$, aussi grand soit-il, $f(x)>M$ dès que $x$ est assez proche de $a$. Cela signifie exactement que $f(x)$ devient arbitrairement grand. La proposition B est vraie.

**Étape 2 — Vérifier la proposition D.**
Si $\lim_{x\to a}f(x)=-\infty$, appliquons la définition avec $M=1>0$ : il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)<-1$. En particulier $f(x)<0$ pour $x$ assez proche de $a$. La proposition D est vraie.

**Étape 3 — Écarter les propositions A et C.**
$+\infty$ et $-\infty$ ne sont pas des nombres réels, ce sont des notations pour un comportement asymptotique : la proposition A est fausse. La proposition C est fausse aussi : si $f(x)=2$ pour tout $x$, alors $f(x)>1$ pour tout $x\ne a$, mais $\lim_{x\to a}f(x)=2$ et non $+\infty$. Une borne inférieure fixe ne remplace pas la condition « pour tout $M>0$ ».

> **Conclusion.** Les bonnes réponses sont la proposition B : « Dire que $\lim_{x\to a}f(x)=+\infty$ signifie que $f(x)$ devient arbitrairement grand pour $x$ assez proche de $a$. » et la proposition D : « Si $\lim_{x\to a}f(x)=-\infty$, alors $f(x)<0$ pour $x$ assez proche de $a$. ».`,
    r`**Étape 1 — Étudier le signe.**
Pour $x\ne1$, on a $(x-1)^2>0$. De plus, quand $x$ tend vers $1$, le numérateur $x+1$ tend vers $2>0$, tandis que le dénominateur $(x-1)^2$ tend vers $0$ par valeurs positives. Le quotient est donc positif et devient arbitrairement grand.

**Étape 2 — Justifier avec la définition.**
Soit $M>0$. Pour $|x-1|<1$, on a $x>0$, donc $x+1>1$ et
$$f(x)=\frac{x+1}{(x-1)^2}>\frac{1}{(x-1)^2}.$$
Si l'on choisit $\delta=\min\left(1\,;\,\frac{1}{\sqrt{M}}\right)$, alors $0<|x-1|<\delta$ donne $(x-1)^2<\frac{1}{M}$, donc $f(x)>M$. Ainsi $\lim_{x\to1}f(x)=+\infty$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La valeur $0$ correspondrait à un numérateur qui tend vers $0$, ce qui n'est pas le cas ici. La valeur $1$ ne correspond à aucun calcul de limite : le quotient explose. Enfin $-\infty$ est impossible puisque numérateur et dénominateur sont strictement positifs au voisinage de $1$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne3$, on a $(x-3)^2>0$. On cherche
$$\frac{-2}{(x-3)^2}<-32.$$
En multipliant par $-1$, le sens change :
$$\frac{2}{(x-3)^2}>32\iff (x-3)^2<\frac{2}{32}=\frac{1}{16}.$$

**Étape 2 — Résoudre en $|x-3|$.**
L'inégalité $(x-3)^2<\frac{1}{16}$ équivaut à $|x-3|<\frac{1}{4}=0{,}25$. Donc $0<|x-3|<0{,}25$ implique $f(x)<-32$. Si $\delta>0{,}25$, on peut choisir $x$ tel que $0{,}25<|x-3|<\delta$, et alors $f(x)>-32$ : le seuil $0{,}25$ est maximal.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Étudier la limite à droite.**
Pour $x>2$, on a $x-2>0$ et $x-2$ tend vers $0$ par valeurs positives. Donc $\frac{3}{x-2}$ tend vers $+\infty$ : $\lim_{x\to2^+}f(x)=+\infty$.

**Étape 2 — Étudier la limite à gauche.**
Pour $x<2$, on a $x-2<0$ et $x-2$ tend vers $0$ par valeurs négatives. Donc $\frac{3}{x-2}$ tend vers $-\infty$ : $\lim_{x\to2^-}f(x)=-\infty$.

**Étape 3 — Conclure.**
Les comportements à gauche et à droite de $2$ sont différents : la fonction ne tend pas vers un même réel, ni vers $+\infty$, ni vers $-\infty$, quand $x$ tend vers $2$. Elle n'admet donc pas de limite en $2$ au sens de la définition usuelle. Affirmer que sa limite vaut $+\infty$ est faux.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Factoriser le dénominateur.**
On reconnaît $x^2-6x+9=(x-3)^2$. Pour $x\ne3$,
$$f(x)=\frac{4}{(x-3)^2}.$$
On cherche donc $f(x)>100$, soit
$$\frac{4}{(x-3)^2}>100\iff (x-3)^2<\frac{4}{100}=\frac{1}{25}.$$

**Étape 2 — Résoudre en $|x-3|$.**
L'inégalité précédente équivaut à $|x-3|<\frac{1}{5}=0{,}2$. Ainsi, tout $x$ tel que $0<|x-3|<0{,}2$ vérifie $f(x)>100$. Si $\delta>0{,}2$, on peut trouver $x$ tel que $0{,}2<|x-3|<\delta$, et alors $f(x)<100$ : le seuil $0{,}2$ est maximal.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}2$.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $\lim_{x\to a}f(x)=+\infty$, appliquons la définition avec $M=1>0$ : il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)>1$. En particulier $f(x)>0$ pour $x$ assez proche de $a$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Pour la proposition B, appliquons la définition de $\lim_{x\to a}f(x)=-\infty$ avec $M=1$ : il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)<-1<0$. La proposition B est vraie. La proposition D est vraie également : dire que $f(x)>M$ pour tout $M>0$ dès que $x$ est assez proche de $a$ signifie exactement que $f$ prend des valeurs aussi grandes que l'on veut.

**Étape 3 — Écarter la proposition C.**
La définition d'une limite en $a$ ne fait intervenir que les valeurs $f(x)$ pour $x\ne a$. La fonction peut donc avoir une limite $+\infty$ en $a$ sans être définie en $a$ : par exemple $f(x)=\frac{5}{(x-a)^2}$ pour $x\ne a$ tend vers $+\infty$ en $a$ mais n'est pas définie en $a$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=+\infty$, alors $f(x)>0$ pour $x$ assez proche de $a$. », la proposition B : « Si $\lim_{x\to a}f(x)=-\infty$, alors $f(x)<0$ pour $x$ assez proche de $a$. » et la proposition D : « Si $\lim_{x\to a}f(x)=+\infty$, alors $f$ prend des valeurs aussi grandes que l'on veut pour $x$ assez proche de $a$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
On factorise le dénominateur : $x^2-2x+1=(x-1)^2$. Pour $x\ne1$,
$$f(x)=\frac{x-1}{(x-1)^2}=\frac{1}{x-1}.$$

**Étape 2 — Étudier les deux côtés de $1$.**
Si $x>1$ et $x$ tend vers $1$, alors $x-1>0$ tend vers $0^+$, donc $\frac{1}{x-1}$ tend vers $+\infty$ : $\lim_{x\to1^+}f(x)=+\infty$. Si $x<1$ et $x$ tend vers $1$, alors $x-1<0$ tend vers $0^-$, donc $\frac{1}{x-1}$ tend vers $-\infty$ : $\lim_{x\to1^-}f(x)=-\infty$.

**Étape 3 — Conclure et écarter les autres réponses.**
Les limites à gauche et à droite sont différentes, donc $f$ n'a pas de limite en $1$, ni finie, ni égale à $+\infty$, ni égale à $-\infty$. La valeur $-\infty$ ne décrit que le côté gauche, $+\infty$ seulement le côté droit, et $0$ n'est jamais atteint par $\frac{1}{x-1}$ près de $1$. La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « Elle n'existe pas (ni finie, ni égale à $+\infty$ ou $-\infty$). ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x\ne1$, on a $(x-1)^2>0$. On cherche
$$\frac{1}{(x-1)^2}>10^6\iff (x-1)^2<10^{-6}.$$

**Étape 2 — Résoudre en $|x-1|$.**
Comme $10^{-6}=(10^{-3})^2$, l'inégalité équivaut à
$$|x-1|<10^{-3}=0{,}001.$$
Donc tout $x$ vérifiant $0<|x-1|<0{,}001$ donne $f(x)>10^6$. Si $\delta>0{,}001$, on peut choisir $x$ tel que $0{,}001<|x-1|<\delta$, et alors $f(x)<10^6$ : le seuil $0{,}001$ est maximal.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}001$.

> **Conclusion.** On obtient $\boxed{0{,}001}$.`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $f(x)\to+\infty$ et $g(x)\to+\infty$, la différence $f(x)-g(x)$ se présente sous la forme $+\infty-(+\infty)$, qui n'a pas de valeur déterminée a priori. Selon la vitesse à laquelle $f$ et $g$ tendent vers l'infini, la différence peut tendre vers un réel, vers $+\infty$, vers $-\infty$, ou ne pas avoir de limite.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=0$, $f(x)=\frac{1}{x^2}$ et $g(x)=\frac{2}{x^2}$ sur $\mathbb{R}^*$. Quand $x\to0$, $f(x)\to+\infty$ et $g(x)\to+\infty$. Pourtant,
$$f(x)-g(x)=\frac{1}{x^2}-\frac{2}{x^2}=-\frac{1}{x^2}\xrightarrow[x\to0]{}-\infty,$$
et non $0$. Donc l'affirmation n'est pas vraie en général.

**Étape 3 — Conclure.**
L'implication proposée est fausse : on ne peut pas soustraire deux limites infinies.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Déterminer la limite de $f$.**
Pour $x\ne2$, on a $(x-2)^2>0$. Quand $x$ tend vers $2$, $(x-2)^2$ tend vers $0$ par valeurs positives, donc
$$\lim_{x\to2}\frac{3}{(x-2)^2}=+\infty.$$
Ainsi $f(x)\to+\infty$ lorsque $x\to2$.

**Étape 2 — Calculer l'inverse.**
Pour $x\ne2$,
$$\frac{1}{f(x)}=\frac{(x-2)^2}{3}.$$
Quand $x$ tend vers $2$, $(x-2)^2$ tend vers $0$, donc $\frac{(x-2)^2}{3}$ tend vers $0$. On retrouve le fait général : l'inverse d'une fonction qui tend vers $+\infty$ tend vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $g(x)\ge f(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, soit $M>0$. Il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)>M$. Pour ces mêmes $x$, $g(x)\ge f(x)>M$. Donc $\lim_{x\to a}g(x)=+\infty$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $\lim_{x\to a}f(x)=-\infty$, soit $M>0$. Il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)<-M$. En multipliant par $-1$, on obtient $-f(x)>M$ pour ces $x$. Donc $\lim_{x\to a}(-f(x))=+\infty$. La proposition C est vraie.

**Étape 3 — Écarter les propositions B et D.**
Pour B, prenons $a=0$, $f(x)=\frac{1}{x^2}$ et $g(x)=-\frac{2}{x^2}$. Alors $f\to+\infty$, $g\to-\infty$, mais $f(x)+g(x)=-\frac{1}{x^2}\to-\infty\ne0$. Pour D, prenons $f(x)=x-a$ : on a $f(x)\to0$ quand $x\to a$, mais $\frac{1}{f(x)}=\frac{1}{x-a}$ tend vers $+\infty$ à droite et vers $-\infty$ à gauche, donc n'a pas de limite en $a$. Ces deux propositions sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=+\infty$ et si $g(x)\ge f(x)$ au voisinage de $a$, alors $\lim_{x\to a}g(x)=+\infty$. » et la proposition C : « Si $\lim_{x\to a}f(x)=-\infty$, alors $\lim_{x\to a}(-f(x))=+\infty$. ».`,
  ],
  "tle-continuite-p1-s2": [
    r`**Étape 1 — Énoncer le théorème d'unicité.**
Si une fonction $f$ admet une limite finie en $a$, cette limite est unique : si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors nécessairement $L=L'$.

**Étape 2 — Rappeler l'idée de la démonstration.**
Si $L\ne L'$, on pose $\varepsilon=\frac{|L-L'|}{3}>0$. Pour $x$ assez proche de $a$, on a à la fois $|f(x)-L|<\varepsilon$ et $|f(x)-L'|<\varepsilon$. L'inégalité triangulaire donne alors
$$|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon=\frac{2|L-L'|}{3},$$
soit $1<\frac{2}{3}$, ce qui est absurde. Donc $L=L'$.

**Étape 3 — Écarter les autres propositions.**
Rien n'impose $L\le L'$ ni $L=0$ : la limite peut être n'importe quel réel. La proposition $L\ne L'$ est précisément ce que le théorème interdit. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $L=L'$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème d'unicité de la limite affirme que, si une fonction $f$ admet une limite finie en un réel $a$, alors cette limite est unique. Autrement dit, il existe au plus un réel $L$ tel que $\lim_{x\to a}f(x)=L$.

**Étape 2 — Justifier l'unicité.**
Supposons que deux réels $L$ et $L'$ conviennent. Si $L\ne L'$, posons $\varepsilon=\frac{|L-L'|}{3}>0$. Pour $x$ assez proche de $a$, les deux définitions donnent $|f(x)-L|<\varepsilon$ et $|f(x)-L'|<\varepsilon$. L'inégalité triangulaire entraîne
$$|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon=\frac{2|L-L'|}{3},$$
ce qui est impossible. Donc $L=L'$.

**Étape 3 — Conclure.**
Un seul réel peut jouer le rôle de limite finie en $a$ : le nombre de limites finies possibles est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Si une fonction $f$ admet une limite finie $L$ en $a$, alors cette limite est unique : il n'existe pas de réel $L'\ne L$ tel que $\lim_{x\to a}f(x)=L'$.

**Étape 2 — Donner l'argument clé.**
Si $L$ et $L'$ étaient deux limites distinctes, on choisirait $\varepsilon=\frac{|L-L'|}{3}>0$. Pour $x$ assez proche de $a$, on aurait $|f(x)-L|<\varepsilon$ et $|f(x)-L'|<\varepsilon$, donc par inégalité triangulaire
$$|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon=\frac{2|L-L'|}{3},$$
d'où une contradiction puisque $|L-L'|>0$.

**Étape 3 — Conclure.**
La limite finie, quand elle existe, est donc unique. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $2x^2-2=2(x^2-1)=2(x-1)(x+1)$. Pour $x\ne1$, le facteur $x-1$ est non nul et
$$f(x)=\frac{2(x-1)(x+1)}{x-1}=2(x+1).$$

**Étape 2 — Calculer la limite.**
La limite en $1$ ne dépend pas de la valeur en $1$, qui n'est d'ailleurs pas définie ici. Puisque $f(x)=2(x+1)$ pour $x\ne1$ et que la fonction $x\mapsto2(x+1)$ est continue,
$$\lim_{x\to1}f(x)=\lim_{x\to1}2(x+1)=2(1+1)=4.$$

**Étape 3 — Conclure.**
La limite cherchée est $4$. L'unicité du théorème garantit qu'aucune autre valeur ne peut convenir.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Écrire les deux encadrements.**
Si $L$ et $L'$ sont deux limites finies distinctes de $f$ en $a$ et si $\varepsilon=\frac{|L-L'|}{3}>0$, alors pour $x$ assez proche de $a$ on a simultanément
$$|f(x)-L|<\varepsilon\qquad\text{et}\qquad|f(x)-L'|<\varepsilon.$$

**Étape 2 — Appliquer l'inégalité triangulaire.**
On écrit $L-L'=(L-f(x))+(f(x)-L')$. Donc
$$|L-L'|\le|L-f(x)|+|f(x)-L'|<\varepsilon+\varepsilon=2\varepsilon=\frac{2|L-L'|}{3}.$$
C'est exactement l'inégalité de la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B renverse le sens de l'inégalité et ne découle pas de l'inégalité triangulaire. La proposition C utilise une différence $|L-f(x)|-|f(x)-L'|$, qui n'est pas la formule de l'inégalité triangulaire. La proposition D affirme une égalité fausse : $|L-L'|$ est strictement supérieur à $\frac{2|L-L'|}{3}$ puisque $|L-L'|>0$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon=\frac{2|L-L'|}{3}$ ».`,
    r`**Étape 1 — Appliquer le théorème d'unicité.**
Le théorème d'unicité affirme qu'une fonction ne peut pas admettre deux limites finies différentes en un même point $a$. L'hypothèse de l'énoncé est donc impossible : c'est la proposition A qui le dit.

**Étape 2 — Analyser les propositions B et C.**
La valeur de $f(a)$ n'intervient pas dans la définition d'une limite, et rien n'oblige $f$ à être non définie en $a$ ou discontinue en $a$ dans un raisonnement sur l'unicité. Ce qui est en cause, c'est l'existence même de deux limites distinctes, pas la continuité.

**Étape 3 — Écarter la proposition D.**
Si $f$ admettait la limite $\frac{L+L'}{2}$, elle aurait alors trois limites finies en $a$ (ou au moins deux distinctes), ce que l'unicité interdit. La proposition D est donc fausse.

> **Conclusion.** La bonne réponse est la proposition A : « C'est impossible : une limite finie est unique. ».`,
    r`**Étape 1 — Calculer $|L-L'|$.**
On a $L=5$ et $L'=2$, donc
$$|L-L'|=|5-2|=3.$$

**Étape 2 — Diviser par $3$.**
Par définition, $\varepsilon=\frac{|L-L'|}{3}$, d'où
$$\varepsilon=\frac{3}{3}=1.$$

**Étape 3 — Vérifier la contradiction.**
Avec $\varepsilon=1$, on a $2\varepsilon=2<3=|L-L'|$ : si $|f(x)-L|<1$ et $|f(x)-L'|<1$ pour un même $x$, l'inégalité triangulaire donnerait $3<2$, ce qui est absurde. C'est bien le mécanisme de la preuve d'unicité.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le rôle des limites latérales.**
Si $f$ est définie de part et d'autre de $a$, les limites à gauche et à droite décrivent le comportement de $f$ respectivement pour $x<a$ et pour $x>a$. Elles peuvent exister et être différentes, comme le montrent les fonctions affines par morceaux.

**Étape 2 — Utiliser l'unicité de la limite.**
Si $f$ admettait une limite $L$ en $a$, alors la définition de la limite restreinte à $x<a$ donnerait $\lim_{x\to a^-}f(x)=L$, et restreinte à $x>a$ donnerait $\lim_{x\to a^+}f(x)=L$. Les deux limites latérales seraient donc égales à $L$, et ne pourraient pas être différentes.

**Étape 3 — Conclure.**
Des limites latérales différentes n'engendrent pas une limite en $a$ : elles l'empêchent. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de carrés : $x^2-4=(x-2)(x+2)$. Pour $x\ne2$, le facteur $x-2$ est non nul et
$$f(x)=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Calculer la limite.**
La limite en $2$ ne dépend pas de la valeur en $2$, qui n'appartient pas au domaine de définition. Puisque $f(x)=x+2$ pour $x\ne2$,
$$\lim_{x\to2}f(x)=\lim_{x\to2}(x+2)=2+2=4.$$

**Étape 3 — Conclure.**
La limite cherchée est $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est exactement le théorème d'unicité de la limite : si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
La limite en $a$ ne dépend pas de la valeur de $f(a)$. Par exemple, si $f(x)=x^2$ pour $x\ne0$ et $f(0)=3$, alors $\lim_{x\to0}f(x)=0$ et pourtant $f(0)=3\ne0$. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si $f$ et $g$ coïncident pour tout $x\ne a$ au voisinage de $a$, elles prennent les mêmes valeurs sur le domaine qui sert à calculer la limite. Si $f(x)\to L$, alors $g(x)=f(x)\to L$ : la proposition C est vraie. La proposition D est fausse : $f(x)=x$ et $g(x)=2x$ sont deux fonctions différentes, mais elles ont toutes deux la limite $0$ en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$. » et la proposition C : « Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$ et si $f$ et $g$ ont des limites en $a$, alors ces limites sont égales. ».`,
    r`**Étape 1 — Étudier la limite à gauche.**
Pour $x<0$ et $x\ne0$, on a $f(x)=x$. Quand $x$ tend vers $0$ par valeurs inférieures,
$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}x=0.$$

**Étape 2 — Étudier la limite à droite.**
Pour $x>0$, on a $f(x)=x+2$. Quand $x$ tend vers $0$ par valeurs supérieures,
$$\lim_{x\to0^+}f(x)=\lim_{x\to0^+}(x+2)=2.$$

**Étape 3 — Conclure.**
Si $f$ admettait une limite $L$ en $0$, alors $L$ serait à la fois égale à la limite à gauche $0$ et à la limite à droite $2$, ce qui est impossible puisque $0\ne2$. La proposition C est fausse : $0$ et $2$ sont des limites latérales, pas deux limites en $0$. Les propositions A et B ne retiennent qu'un seul côté. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ n'admet pas de limite en $0$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On utilise l'identité $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=x$ et $b=1$ :
$$x^3-1=(x-1)(x^2+x+1).$$

**Étape 2 — Simplifier pour $x\ne1$.**
Pour $x\ne1$, le facteur $x-1$ est non nul, donc
$$f(x)=\frac{(x-1)(x^2+x+1)}{x-1}=x^2+x+1.$$

**Étape 3 — Calculer la limite.**
La limite en $1$ ne dépend pas de la valeur en $1$. Le polynôme $x^2+x+1$ est continu, donc
$$\lim_{x\to1}f(x)=1^2+1+1=3.$$
L'unicité de la limite assure que cette valeur est la seule possible.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}g(x)=L'$ avec $L\ne L'$. Si $f(x)=g(x)$ pour tout $x\ne a$ dans un voisinage de $a$, alors $g$ prend exactement les mêmes valeurs que $f$ au voisinage épointé de $a$.

**Étape 2 — Utiliser l'unicité.**
Comme $f(x)\to L$, la fonction $g$, qui coïncide avec $f$ sur ce voisinage épointé, vérifie aussi $g(x)\to L$. Mais par hypothèse $g(x)\to L'$. L'unicité de la limite impose alors $L=L'$, ce qui contredit $L\ne L'$.

**Étape 3 — Conclure.**
Il est donc impossible que $f$ et $g$ coïncident au voisinage de $a$ tout en ayant des limites différentes. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On cherche deux nombres dont la somme vaut $-5$ et le produit $6$ : ce sont $-2$ et $-3$. Donc
$$x^2-5x+6=(x-2)(x-3).$$

**Étape 2 — Simplifier pour $x\ne2$.**
Pour $x\ne2$, le facteur $x-2$ est non nul et
$$f(x)=\frac{(x-2)(x-3)}{x-2}=x-3.$$

**Étape 3 — Calculer la limite.**
La limite en $2$ ignore la valeur en $2$. La fonction affine $x\mapsto x-3$ est continue, donc
$$\lim_{x\to2}f(x)=2-3=-1.$$

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La définition de $\lim_{x\to a}f(x)=L$ dit que, pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies |f(x)-L|<\varepsilon$. Pour un intervalle ouvert $I$ contenant $L$, on choisit $\varepsilon>0$ assez petit pour que $]L-\varepsilon\,;\,L+\varepsilon[\subset I$ : alors $f(x)\in I$ pour $x$ assez proche de $a$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
L'unicité de la limite ne dépend pas de la continuité. Si $f$ est discontinue en $a$, sa limite en $a$ peut être différente de $f(a)$, mais elle reste unique. La proposition B est fausse.

**Étape 3 — Vérifier C et D.**
L'inégalité triangulaire est l'outil central de la preuve : la proposition C est vraie. Pour D, si $L$ et $L'$ sont deux limites, alors pour tout $\varepsilon>0$ et pour $x$ assez proche de $a$,
$$|L-L'|\le|L-f(x)|+|f(x)-L'|<2\varepsilon.$$
Comme $|L-L'|$ est un réel fixe plus petit que tout $2\varepsilon>0$, il est nul, donc $L=L'$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=L$, alors pour tout intervalle ouvert $I$ contenant $L$, on a $f(x)\in I$ pour $x$ assez proche de $a$. », la proposition C : « L'unicité de la limite repose sur l'inégalité triangulaire. » et la proposition D : « Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $|L-L'|$ peut être rendu arbitrairement petit, donc $L=L'$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
On factorise le numérateur : $x^2-1=(x-1)(x+1)$. Pour $x\ne1$,
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Déterminer la limite.**
La fonction $x\mapsto x+1$ est continue, donc quand $x$ tend vers $1$,
$$\lim_{x\to1}f(x)=\lim_{x\to1}(x+1)=1+1=2.$$
La valeur $0$ n'est pas une limite de $f$ en $1$ : elle ne correspond à aucun comportement de $x+1$ au voisinage de $1$.

**Étape 3 — Utiliser l'unicité.**
Le théorème d'unicité interdit qu'une fonction admette deux limites finies distinctes en un même point. L'affirmation de l'élève est donc fausse, et la seule limite est $2$. La proposition A est fausse car $f(1)$ n'étant pas définie ne crée pas une seconde limite ; la proposition B est fausse car elle parle de deux limites ; la proposition D est fausse car la limite $2$ existe. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : $f(x)=x+1$ pour $x\ne1$, donc l'unique limite est $2$. ».`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
On utilise $a^3-b^3=(a-b)(a^2+ab+b^2)$ :
$$x^3-8=(x-2)(x^2+2x+4).$$
De même, $x^2-4=(x-2)(x+2)$.

**Étape 2 — Simplifier pour $x\ne2$.**
Pour $x\ne2$, le facteur $x-2$ est non nul et
$$f(x)=\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}=\frac{x^2+2x+4}{x+2}.$$

**Étape 3 — Calculer la limite.**
Le quotient obtenu est défini et continu en $2$ car son dénominateur y vaut $4\ne0$. Donc
$$\lim_{x\to2}f(x)=\frac{2^2+2\times2+4}{2+2}=\frac{4+4+4}{4}=\frac{12}{4}=3.$$

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Distinguer limites latérales et limite en $a$.**
Les limites à gauche et à droite sont des comportements sur deux demi-voisinages séparés. Par exemple, pour $f(x)=x$ si $x<0$ et $f(x)=x+2$ si $x>0$, on a $\lim_{x\to0^-}f(x)=0$ et $\lim_{x\to0^+}f(x)=2$.

**Étape 2 — Appliquer l'unicité.**
Si $f$ admettait une limite finie $L$ en $a$, alors en restreignant la définition à $x<a$ on obtiendrait $\lim_{x\to a^-}f(x)=L$, et en la restreignant à $x>a$ on obtiendrait $\lim_{x\to a^+}f(x)=L$. Les limites latérales seraient donc égales. Le théorème d'unicité interdit en particulier d'avoir deux limites en $a$.

**Étape 3 — Conclure.**
Quand les limites latérales sont différentes, $f$ n'admet aucune limite en $a$ : elle ne peut pas avoir « deux limites ». L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne0$ et $1+x\ge0$, on a
$$f(x)=\frac{\sqrt{1+x}-1}{x}=\frac{(\sqrt{1+x}-1)(\sqrt{1+x}+1)}{x(\sqrt{1+x}+1)}.$$
Le numérateur devient $(1+x)-1=x$.

**Étape 2 — Simplifier pour $x\ne0$.**
En simplifiant par $x\ne0$ :
$$f(x)=\frac{x}{x(\sqrt{1+x}+1)}=\frac{1}{\sqrt{1+x}+1}.$$

**Étape 3 — Calculer la limite.**
Quand $x$ tend vers $0$, $\sqrt{1+x}$ tend vers $1$, donc le dénominateur tend vers $1+1=2$. Ainsi
$$\lim_{x\to0}f(x)=\frac{1}{2}=0{,}5.$$

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Supposons que $\lim_{x\to a}f(x)=L$ (limite finie) et $\lim_{x\to a}f(x)=+\infty$. Choisissons $M=|L|+2$. La limite infinie donne $\delta_1>0$ tel que $0<|x-a|<\delta_1\implies f(x)>|L|+2$. La limite finie avec $\varepsilon=1$ donne $\delta_2>0$ tel que $0<|x-a|<\delta_2\implies |f(x)-L|<1$, donc $f(x)<|L|+1$. Pour $0<|x-a|<\min(\delta_1,\delta_2)$, on aurait $f(x)>|L|+2$ et $f(x)<|L|+1$, contradiction. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
Si les limites latérales sont différentes, elles ne sont pas deux limites en $a$ : l'unicité de la limite interdit à une fonction d'avoir deux limites finies différentes en un même point. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$ et si $f(x)\to L$, alors pour tout $\varepsilon>0$, le $\delta>0$ qui convient pour $f$ convient aussi pour $g$ puisque $g(x)=f(x)$ sur le voisinage épointé : donc $g(x)\to L$. La proposition C est vraie. La proposition D est fausse : $f(x)=x$ et $g(x)=x+1$ ont des limites différentes en $0$ ($0$ et $1$) et ne coïncident au voisinage de $0$ en aucun point.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une fonction ne peut pas admettre à la fois une limite finie et une limite égale à $+\infty$ en un même réel $a$. » et la proposition C : « Si $f(x)=g(x)$ pour tout $x\ne a$ au voisinage de $a$ et si $f$ admet la limite $L$ en $a$, alors $g$ admet la limite $L$ en $a$. ».`,
  ],
  "tle-continuite-p1-s3": [
    r`**Étape 1 — Définir la limite à gauche.**
On dit que $\lim_{x\to a^-}f(x)=L$ si, pour tout $\varepsilon>0$, il existe $\delta>0$ tel que
$$a-\delta<x<a\implies|f(x)-L|<\varepsilon.$$
La condition $a-\delta<x<a$ signifie que $x$ est strictement inférieur à $a$ et suffisamment proche de $a$.

**Étape 2 — Identifier la bonne réponse.**
La notation $x\to a^-$ signifie donc que $x$ tend vers $a$ par valeurs inférieures, c'est-à-dire avec $x<a$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A décrit la limite à droite $\lim_{x\to a^+}f(x)$, où $x>a$. La proposition C est fausse car la définition d'une limite exclut $x=a$ : on ne prend jamais la valeur isolée $x=a$. La proposition D ne correspond à aucune définition de limite. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « par valeurs inférieures, c'est-à-dire $x<a$ ».`,
    r`**Étape 1 — Reconnaître une fonction polynôme.**
La fonction $f(x)=x^2+1$ est une fonction polynôme, donc continue sur $\mathbb{R}$. En particulier, quand $x$ tend vers $2$, $f(x)$ tend vers $f(2)$.

**Étape 2 — Calculer la limite à gauche.**
La limite à gauche $\lim_{x\to2^-}f(x)$ ne considère que les $x<2$ proches de $2$. Comme la fonction est continue, la valeur de la limite est la même qu'à droite :
$$\lim_{x\to2^-}f(x)=\lim_{x\to2}(x^2+1)=2^2+1=4+1=5.$$

**Étape 3 — Conclure.**
La limite cherchée est $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Relire la définition.**
Pour $\lim_{x\to a^+}f(x)=L$, on considère les valeurs de $x$ telles que $a<x<a+\delta$ pour un certain $\delta>0$. Autrement dit, $x$ est strictement supérieur à $a$ et s'en rapproche.

**Étape 2 — Appliquer à $a=1$.**
Ici $a=1$, donc on étudie $f(x)$ pour $x\in]1\,;\,1+\delta[$. Les valeurs $x<1$ ne sont pas prises en compte dans cette limite, et la valeur $f(1)$ elle-même n'intervient pas puisque $x\ne1$.

**Étape 3 — Conclure.**
Dire que l'on ne considère que les $x$ strictement supérieurs à $1$ est donc exact. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une fonction affine.**
La fonction $f(x)=3x-2$ est une fonction affine, donc continue sur $\mathbb{R}$. Sa limite en $1$, à gauche comme à droite, est égale à $f(1)$.

**Étape 2 — Calculer.**
On remplace $x$ par $1$ :
$$\lim_{x\to1^+}f(x)=3\times1-2=3-2=1.$$

**Étape 3 — Conclure.**
La limite à droite en $1$ vaut $1$. On peut aussi vérifier directement : si $x>1$ tend vers $1$, alors $3x-2$ tend vers $1$ par valeurs supérieures.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Identifier les valeurs de $x$ concernées.**
La notation $x\to2^+$ signifie que $x$ tend vers $2$ par valeurs supérieures, donc $x>2$ et $x$ est proche de $2$.

**Étape 2 — Utiliser la bonne formule.**
Pour $x>2$, l'énoncé donne $f(x)=5$. La fonction est donc constante et égale à $5$ sur $]2\,;\,+\infty[$. Ainsi,
$$\lim_{x\to2^+}f(x)=\lim_{x\to2^+}5=5.$$

**Étape 3 — Écarter les autres propositions.**
La valeur $1$ est la limite à gauche, puisque $f(x)=1$ pour $x<2$ : c'est la proposition A. La valeur $2$ est l'abscisse $a$, pas une limite : la proposition B est fausse. La proposition D est fausse car la limite à droite existe bien et vaut $5$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Écrire la définition d'une limite à droite.**
On dit que $\lim_{x\to a^+}f(x)=L$ si, pour tout $\varepsilon>0$, il existe $\delta>0$ tel que
$$a<x<a+\delta\implies|f(x)-L|<\varepsilon.$$
La condition $a<x<a+\delta$ signifie que $x>a$ et $|x-a|<\delta$.

**Étape 2 — Identifier la bonne écriture.**
C'est exactement la proposition A : « pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $a<x<a+\delta\implies|f(x)-L|<\varepsilon$ ».

**Étape 3 — Écarter les autres propositions.**
La proposition B utilise $a-\delta<x<a$ : c'est la définition de la limite à gauche. La proposition C utilise $0<|x-a|<\delta$, qui autorise aussi bien $x<a$ que $x>a$ : c'est la définition de la limite ordinaire en $a$. La proposition D échange les quantificateurs en fixant $\delta$ avant $\varepsilon$, ce qui n'est pas la définition. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall\varepsilon>0,\ \exists\delta>0,\ a<x<a+\delta\implies|f(x)-L|<\varepsilon$ ».`,
    r`**Étape 1 — Préciser le domaine.**
La fonction $f(x)=\sqrt{x-1}$ est définie si et seulement si $x-1\ge0$, c'est-à-dire $x\ge1$. Son domaine est donc $[1\,;\,+\infty[$, et en particulier $f$ est définie à droite de $1$.

**Étape 2 — Calculer la limite à droite.**
Quand $x\to1^+$, on a $x>1$ et $x$ tend vers $1$. Alors $x-1>0$ tend vers $0^+$. Comme la fonction racine carrée est continue sur $[0\,;\,+\infty[$ et que $\sqrt{0}=0$,
$$\lim_{x\to1^+}\sqrt{x-1}=\sqrt{0}=0.$$

**Étape 3 — Conclure.**
La limite cherchée est $0$. On ne peut pas définir de limite à gauche en $1$ avec ce domaine, mais la limite à droite existe bien.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Rappeler ce qu'il faut pour une limite à droite.**
Pour définir $\lim_{x\to a^+}f(x)$, il faut que $f$ soit définie sur un intervalle du type $]a\,;\,a+r[$ avec $r>0$, afin de pouvoir prendre des valeurs de $x$ strictement supérieures à $a$ et tendant vers $a$.

**Étape 2 — Examiner l'hypothèse.**
Ici, $f$ est définie sur $]a-r\,;\,a[$, c'est-à-dire uniquement à gauche de $a$. Pour $x>a$, la fonction n'est pas définie : il n'existe aucun intervalle $]a\,;\,a+r[$ sur lequel prendre les valeurs nécessaires au calcul de $\lim_{x\to a^+}f(x)$. On peut seulement étudier $\lim_{x\to a^-}f(x)$.

**Étape 3 — Conclure.**
L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Choisir la bonne formule.**
Pour $x\to1^+$, on a $x>1$ et $x$ est proche de $1$. D'après la définition par morceaux de $f$, lorsque $x>1$, on a $f(x)=2x+1$.

**Étape 2 — Calculer la limite.**
La fonction $x\mapsto2x+1$ est affine, donc continue. Quand $x$ tend vers $1$ par valeurs supérieures,
$$\lim_{x\to1^+}f(x)=\lim_{x\to1^+}(2x+1)=2\times1+1=3.$$

**Étape 3 — Conclure et vérifier.**
La limite demandée vaut $3$. La formule $x^2$ ne servirait qu'à calculer la limite à gauche, qui vaudrait alors $1^2=1$. La limite à droite ne dépend que de la formule valable pour $x>1$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ est définie sur $]a-r\,;\,a[$, on peut considérer les $x$ tels que $a-\delta<x<a$ pour $\delta>0$ assez petit. La définition $\forall\varepsilon>0,\ \exists\delta>0,\ a-\delta<x<a\implies|f(x)-L|<\varepsilon$ a donc un sens : la proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Si les limites à gauche et à droite valent $L$, soit $\varepsilon>0$. Il existe $\delta_1>0$ tel que $a-\delta_1<x<a\implies|f(x)-L|<\varepsilon$, et $\delta_2>0$ tel que $a<x<a+\delta_2\implies|f(x)-L|<\varepsilon$. Posons $\delta=\min(\delta_1,\delta_2)$. Pour $0<|x-a|<\delta$, on est soit à gauche, soit à droite de $a$, donc $|f(x)-L|<\varepsilon$. Ainsi $\lim_{x\to a}f(x)=L$. La proposition B est vraie.

**Étape 3 — Écarter C et D.**
La limite à droite ne fait intervenir que les $x>a$ et $x\ne a$ : elle ne dépend pas de $f(a)$. La proposition C est fausse. Une fonction peut avoir une limite à droite sans être définie en $a$, par exemple $x\mapsto\sqrt{x-a}$ en $a$ ; la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est définie sur $]a-r\,;\,a[$, on peut définir $\lim_{x\to a^-}f(x)$. » et la proposition B : « Si $f$ est définie autour de $a$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. ».`,
    r`**Étape 1 — Lever la valeur absolue à droite de $2$.**
Pour $x>2$, on a $x-2>0$, donc $|x-2|=x-2$. Ainsi
$$f(x)=\frac{|x-2|}{x-2}=\frac{x-2}{x-2}=1.$$
La fonction est donc constante égale à $1$ sur $]2\,;\,+\infty[$.

**Étape 2 — Calculer la limite à droite.**
Quand $x\to2^+$, on a $x>2$, donc $f(x)=1$. Par conséquent,
$$\lim_{x\to2^+}f(x)=1.$$

**Étape 3 — Écarter les autres propositions.**
La valeur $-1$ correspond à la limite à gauche : pour $x<2$, $|x-2|=2-x=-(x-2)$ et $f(x)=-1$. La valeur $0$ n'est jamais atteinte par le quotient, qui vaut toujours $1$ ou $-1$. La valeur $+\infty$ est impossible puisque $f$ est constante sur un voisinage à droite de $2$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Lever la valeur absolue à gauche de $2$.**
Pour $x<2$ et $x$ proche de $2$, on a $x-2<0$, donc
$$|x-2|=-(x-2)=2-x.$$

**Étape 2 — Factoriser et simplifier.**
Le numérateur se factorise : $x^2-5x+6=(x-2)(x-3)$. Pour $x<2$ et $x\ne2$,
$$f(x)=\frac{(x-2)(x-3)}{-(x-2)}=-(x-3)=3-x.$$

**Étape 3 — Calculer la limite.**
Quand $x\to2^-$, on utilise l'expression $f(x)=3-x$ :
$$\lim_{x\to2^-}f(x)=3-2=1.$$

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition de la partie entière.**
Pour tout réel $x$, $E(x)$ est le plus grand entier relatif inférieur ou égal à $x$. En particulier, si $x\in[0\,;\,1[$, alors $E(x)=0$.

**Étape 2 — Étudier la limite à gauche en $1$.**
Quand $x\to1^-$, les valeurs de $x$ sont dans l'intervalle $[0\,;\,1[$, donc $E(x)=0$ pour toutes ces valeurs. Ainsi,
$$\lim_{x\to1^-}E(x)=0.$$

**Étape 3 — Conclure.**
La limite à gauche vaut $0$ et non $1$. C'est la limite à droite qui vaut $1$, car $E(x)=1$ pour $x\in]1\,;\,2[$, et $E(1)=1$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on a
$$f(x)=\frac{\sqrt{1+2x}-1}{x}=\frac{(\sqrt{1+2x}-1)(\sqrt{1+2x}+1)}{x(\sqrt{1+2x}+1)}.$$
Le numérateur devient $(1+2x)-1=2x$.

**Étape 2 — Simplifier pour $x>0$.**
En simplifiant par $x\ne0$ :
$$f(x)=\frac{2x}{x(\sqrt{1+2x}+1)}=\frac{2}{\sqrt{1+2x}+1}.$$

**Étape 3 — Calculer la limite à droite.**
Quand $x\to0^+$, on a $1+2x\to1$, donc $\sqrt{1+2x}\to1$, et le dénominateur tend vers $1+1=2$. Ainsi
$$\lim_{x\to0^+}f(x)=\frac{2}{2}=1.$$

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les limites latérales.**
Pour $x<1$, on a $f(x)=2x-1$. Quand $x\to1^-$,
$$\lim_{x\to1^-}f(x)=2\times1-1=1.$$
La proposition A est vraie. Pour $x>1$, on a $f(x)=x+2$, donc
$$\lim_{x\to1^+}f(x)=1+2=3.$$
La proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Les limites à gauche et à droite valent $1$ et $3$, deux valeurs différentes. Si $f$ admettait une limite finie $L$ en $1$, alors $L$ serait à la fois égale à la limite à gauche $1$ et à la limite à droite $3$, ce qui est impossible. La proposition C est fausse.

**Étape 3 — Écarter la proposition D.**
La limite en $1$ tient compte des deux côtés de $1$. La formule $f(x)=2x-1$ n'est valable que pour $x<1$ : elle ne permet d'obtenir que la limite à gauche, pas la limite en $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to1^-}f(x)=1$ » et la proposition B : « $\lim_{x\to1^+}f(x)=3$ ».`,
    r`**Étape 1 — Étudier la limite à gauche en $1$.**
Quand $x\to1^-$, on a $x<1$ et $x$ est proche de $1$, donc $x\in[0\,;\,1[$. Sur cet intervalle, la partie entière vaut $E(x)=0$. Ainsi
$$f(x)=xE(x)=x\times0=0.$$
Donc $\lim_{x\to1^-}f(x)=0$.

**Étape 2 — Étudier la limite à droite en $1$.**
Quand $x\to1^+$, on a $1<x<2$ pour $x$ assez proche de $1$, donc $E(x)=1$. Ainsi
$$f(x)=xE(x)=x,$$
et $\lim_{x\to1^+}f(x)=1$.

**Étape 3 — Conclure et écarter les autres propositions.**
Les limites à gauche et à droite valent respectivement $0$ et $1$. Elles sont différentes, donc $f$ n'admet pas de limite en $1$. La proposition A ne décrit que la limite à gauche, la proposition B que la limite à droite, et la valeur $2$ ne correspond à aucune limite latérale. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Elle n'existe pas. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>4$, on a $\sqrt{x}>2$ et $x-4>0$. Écrivons
$$f(x)=\frac{\sqrt{x}-2}{x-4}=\frac{(\sqrt{x}-2)(\sqrt{x}+2)}{(x-4)(\sqrt{x}+2)}.$$
Le numérateur devient $x-4$.

**Étape 2 — Simplifier pour $x>4$.**
En simplifiant par $x-4$, qui est non nul pour $x>4$ :
$$f(x)=\frac{x-4}{(x-4)(\sqrt{x}+2)}=\frac{1}{\sqrt{x}+2}.$$

**Étape 3 — Calculer la limite à droite.**
Quand $x\to4^+$, on a $\sqrt{x}\to2$, donc le dénominateur tend vers $2+2=4$. Ainsi
$$\lim_{x\to4^+}f(x)=\frac{1}{4}=0{,}25.$$

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer la limite à droite.**
Pour $x>1$, on a $x-1>0$, donc $|x-1|=x-1$ et
$$f(x)=\frac{|x-1|}{x-1}=\frac{x-1}{x-1}=1.$$
Ainsi $\lim_{x\to1^+}f(x)=1$.

**Étape 2 — Calculer la limite à gauche.**
Pour $x<1$, on a $x-1<0$, donc $|x-1|=1-x=-(x-1)$ et
$$f(x)=\frac{-(x-1)}{x-1}=-1.$$
Ainsi $\lim_{x\to1^-}f(x)=-1$.

**Étape 3 — Conclure.**
On a $1\ne-1$, donc les deux limites latérales ne sont pas égales. L'égalité affirmée dans l'énoncé est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x>1$, on a $x-1>0$. On cherche
$$\frac{3}{x-1}+2>62\iff\frac{3}{x-1}>60\iff x-1<\frac{3}{60}=\frac{1}{20}=0{,}05.$$

**Étape 2 — Justifier que le seuil est maximal.**
Ainsi, tout $x$ tel que $1<x<1+0{,}05$ vérifie $f(x)>62$. Si $\delta>0{,}05$, on peut choisir $x$ tel que $1{,}05<x<1+\delta$ ; alors $x-1>0{,}05$, donc $\frac{3}{x-1}<60$ et $f(x)<62$. Le seuil $0{,}05$ ne peut donc pas être dépassé.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}05$.

> **Conclusion.** On obtient $\boxed{0{,}05}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ admettait une limite $L$ en $a$, alors la définition restreinte aux $x<a$ donnerait $\lim_{x\to a^-}f(x)=L$, et restreinte aux $x>a$ donnerait $\lim_{x\to a^+}f(x)=L$. Les deux limites latérales seraient donc égales. Comme elles valent $L$ et $L'$ avec $L\ne L'$, c'est impossible : $f$ n'a pas de limite en $a$. La proposition A est vraie.

**Étape 2 — Vérifier B et D.**
Pour $f(x)=\frac{2}{x-a}$, si $x\to a^-$, alors $x-a\to0^-$ et le quotient tend vers $-\infty$. Si $x\to a^+$, alors $x-a\to0^+$ et le quotient tend vers $+\infty$. La proposition B est vraie. Pour la proposition D, si $\lim_{x\to a^+}f(x)=+\infty$, la définition avec $M=1$ donne $\delta>0$ tel que $a<x<a+\delta\implies f(x)>1>0$. La proposition D est vraie.

**Étape 3 — Écarter la proposition C.**
La limite à gauche ne renseigne pas sur le comportement à droite de $a$. Par exemple, pour $f(x)=\frac{2}{x-a}$, la limite à gauche vaut $-\infty$ alors que la limite à droite vaut $+\infty$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est définie de part et d'autre de $a$ et si $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L'$ avec $L\ne L'$, alors $f$ n'a pas de limite en $a$. », la proposition B : « Pour $f(x)=\frac{2}{x-a}$, on a $\lim_{x\to a^-}f(x)=-\infty$ et $\lim_{x\to a^+}f(x)=+\infty$. » et la proposition D : « Si $\lim_{x\to a^+}f(x)=+\infty$, alors $f(x)>0$ pour $x$ assez proche de $a$ avec $x>a$. ».`,
  ],
  "tle-continuite-p1-s4": [
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$, alors $\lim_{x\to a}f(x)$ existe et vaut $L$ si et seulement si les limites à gauche et à droite existent et sont toutes deux égales à $L$. Ici, les deux limites latérales valent $2$.

**Étape 2 — Justifier rapidement.**
Soit $\varepsilon>0$. La limite à gauche donne $\delta_1>0$ tel que $a-\delta_1<x<a\implies|f(x)-2|<\varepsilon$. La limite à droite donne $\delta_2>0$ tel que $a<x<a+\delta_2\implies|f(x)-2|<\varepsilon$. Avec $\delta=\min(\delta_1,\delta_2)$, tout $x$ tel que $0<|x-a|<\delta$ est à gauche ou à droite de $a$, donc $|f(x)-2|<\varepsilon$.

**Étape 3 — Écarter les autres propositions.**
La proposition B contredit le théorème. La proposition C est fausse : la valeur commune des limites latérales est $2$, pas $0$. La proposition D est fausse puisque les hypothèses permettent justement de conclure à l'existence de la limite. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to a}f(x)=2$ ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<1$ et $x$ proche de $1$, on a $f(x)=x+2$. Donc
$$\lim_{x\to1^-}f(x)=\lim_{x\to1^-}(x+2)=1+2=3.$$

**Étape 2 — Calculer la limite à droite.**
Pour $x>1$, on a $f(x)=3x$, donc
$$\lim_{x\to1^+}f(x)=\lim_{x\to1^+}3x=3\times1=3.$$

**Étape 3 — Appliquer le théorème.**
Les limites à gauche et à droite sont égales à $3$. D'après le théorème, la limite en $1$ existe et vaut cette valeur commune :
$$\lim_{x\to1}f(x)=3.$$
La valeur $f(1)=3$ ne joue aucun rôle dans le calcul de la limite.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Restreindre la définition à gauche.**
Si $\lim_{x\to a}f(x)=L$, alors pour tout $\varepsilon>0$ il existe $\delta>0$ tel que, pour tout $x$ du domaine avec $0<|x-a|<\delta$, on a $|f(x)-L|<\varepsilon$. En se limitant aux $x<a$ vérifiant $a-\delta<x<a$, on obtient exactement la définition de $\lim_{x\to a^-}f(x)=L$.

**Étape 2 — Restreindre la définition à droite.**
De même, en se limitant aux $x>a$ vérifiant $a<x<a+\delta$, on obtient la définition de $\lim_{x\to a^+}f(x)=L$. Le même $\delta$ convient pour les deux limites latérales.

**Étape 3 — Conclure.**
L'existence d'une limite en $a$ entraîne donc l'existence des deux limites latérales, et elles sont égales à la même valeur $L$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<2$ et $x$ proche de $2$, on a $f(x)=x^2$. Donc
$$\lim_{x\to2^-}f(x)=\lim_{x\to2^-}x^2=2^2=4.$$

**Étape 2 — Calculer la limite à droite.**
Pour $x\ge2$, on a $f(x)=2x$. Donc
$$\lim_{x\to2^+}f(x)=\lim_{x\to2^+}2x=2\times2=4.$$

**Étape 3 — Appliquer le théorème.**
Les limites à gauche et à droite sont toutes deux égales à $4$. Le théorème limite et limites latérales permet de conclure que
$$\lim_{x\to2}f(x)=4.$$
On remarque que $f(2)=4$, mais la valeur en $2$ n'est pas nécessaire pour établir la limite.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Exploiter les hypothèses.**
Soit $\varepsilon>0$. Comme $\lim_{x\to a^-}f(x)=L$, il existe $\delta_1>0$ tel que
$$a-\delta_1<x<a\implies|f(x)-L|<\varepsilon.$$
Comme $\lim_{x\to a^+}f(x)=L$, il existe $\delta_2>0$ tel que
$$a<x<a+\delta_2\implies|f(x)-L|<\varepsilon.$$

**Étape 2 — Choisir le bon $\delta$.**
Il faut que le voisinage autour de $a$ soit contenu à la fois dans le voisinage à gauche et dans le voisinage à droite. On prend donc le plus petit des deux rayons :
$$\delta=\min(\delta_1,\delta_2)>0.$$
Si $0<|x-a|<\delta$ et $x<a$, alors $a-\delta_1\le a-\delta<x<a$, donc $|f(x)-L|<\varepsilon$. Si $x>a$, alors $a<x<a+\delta\le a+\delta_2$, donc $|f(x)-L|<\varepsilon$ aussi.

**Étape 3 — Écarter les autres choix.**
La somme $\delta_1+\delta_2$ et le maximum $\max(\delta_1,\delta_2)$ peuvent dépasser $\delta_1$ ou $\delta_2$ et laisser entrer des $x$ hors du voisinage voulu. La différence $\delta_1-\delta_2$ n'est pas nécessairement positive. Seul le minimum convient, c'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\delta=\min(\delta_1,\delta_2)$ ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<2$ et $x$ proche de $2$, on a $f(x)=2x+1$. Donc
$$\lim_{x\to2^-}f(x)=2\times2+1=4+1=5.$$

**Étape 2 — Calculer la limite à droite.**
Pour $x>2$, on a $f(x)=x+3$. Donc
$$\lim_{x\to2^+}f(x)=2+3=5.$$

**Étape 3 — Appliquer le théorème et écarter les autres propositions.**
Les deux limites latérales sont égales à $5$. D'après le théorème, $\lim_{x\to2}f(x)=5$, ce qui correspond à la proposition C. La valeur $3$ ne correspond à aucune des deux formules en $x=2$ ; la valeur $4$ ne correspond pas davantage aux calculs ; la proposition D est fausse puisque les limites latérales existent et sont égales. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<1$, on a $f(x)=2x+m$. Quand $x\to1^-$,
$$\lim_{x\to1^-}f(x)=2\times1+m=2+m.$$

**Étape 2 — Calculer la limite à droite.**
Pour $x\ge1$, on a $f(x)=x^2+3$. Quand $x\to1^+$,
$$\lim_{x\to1^+}f(x)=1^2+3=4.$$

**Étape 3 — Imposer l'égalité.**
D'après le théorème, la limite en $1$ existe si et seulement si les limites à gauche et à droite sont égales. Il faut donc
$$2+m=4\iff m=4-2=2.$$
Pour $m=2$, les deux limites latérales valent $4$ et $\lim_{x\to1}f(x)=4$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Définitions des limites latérales infinies.**
Dire que $\lim_{x\to a^-}f(x)=+\infty$ signifie que, pour tout $M>0$, il existe $\delta_1>0$ tel que $a-\delta_1<x<a\implies f(x)>M$. De même, $\lim_{x\to a^+}f(x)=+\infty$ donne $\delta_2>0$ tel que $a<x<a+\delta_2\implies f(x)>M$.

**Étape 2 — Réunir les deux voisinages.**
Soit $M>0$ et posons $\delta=\min(\delta_1,\delta_2)>0$. Pour tout $x$ tel que $0<|x-a|<\delta$, on est soit dans le cas $a-\delta_1<x<a$, soit dans le cas $a<x<a+\delta_2$. Dans les deux cas, $f(x)>M$.

**Étape 3 — Conclure.**
On vient de montrer que, pour tout $M>0$, il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)>M$. C'est la définition de $\lim_{x\to a}f(x)=+\infty$. Le théorème s'applique donc aussi au cas infini ; l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<2$ et $x$ proche de $2$, on a $x\ne2$ et
$$f(x)=\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2.$$
Donc $\lim_{x\to2^-}f(x)=2+2=4$.

**Étape 2 — Calculer la limite à droite.**
Pour $x>2$, on a $f(x)=ax+1$. Donc
$$\lim_{x\to2^+}f(x)=2a+1.$$

**Étape 3 — Imposer l'égalité des limites latérales.**
Le théorème affirme que $\lim_{x\to2}f(x)$ existe si et seulement si les deux limites latérales existent et sont égales. Ici, elles existent toujours, et il faut
$$2a+1=4\iff 2a=3\iff a=\frac{3}{2}=1{,}5.$$
Avec cette valeur, les deux limites latérales valent $4$, donc la limite en $2$ vaut $4$.

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le sens réciproque du théorème : si les limites à gauche et à droite sont égales à $L$, alors la limite en $a$ existe et vaut $L$. Elle est vraie. La proposition B est le sens direct : si $\lim_{x\to a}f(x)=L$, alors en restreignant la définition à gauche puis à droite, on obtient les deux limites latérales égales à $L$. Elle est vraie.

**Étape 2 — Écarter la proposition C.**
Si les limites à gauche et à droite valent $2$ et $3$, elles sont différentes. Le théorème dit alors que $\lim_{x\to a}f(x)$ n'existe pas. La valeur $2{,}5$ n'a aucun sens ici : on n'a pas le droit de faire la moyenne de deux limites latérales. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour les limites infinies, la démonstration est analogue : si les deux limites latérales valent $+\infty$, pour tout $M>0$ on choisit $\delta_1$ à gauche et $\delta_2$ à droite, puis $\delta=\min(\delta_1,\delta_2)$, et $f(x)>M$ dès que $0<|x-a|<\delta$. Donc $\lim_{x\to a}f(x)=+\infty$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$ et si ses limites à gauche et à droite en $a$ sont égales à $L$, alors $\lim_{x\to a}f(x)=L$. », la proposition B : « Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$. » et la proposition D : « Si $\lim_{x\to a^-}f(x)=+\infty$ et $\lim_{x\to a^+}f(x)=+\infty$, alors $\lim_{x\to a}f(x)=+\infty$. ».`,
    r`**Étape 1 — Calculer la limite en $1$.**
Pour $x\ne1$, on factorise $x^2-1=(x-1)(x+1)$, donc
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$
Ainsi, quand $x$ tend vers $1$ en restant différent de $1$, $f(x)$ tend vers $1+1=2$. Les limites à gauche et à droite valent donc $2$, et $\lim_{x\to1}f(x)=2$.

**Étape 2 — Comparer avec $f(1)$.**
Par définition, $f$ est continue en $1$ si et seulement si $\lim_{x\to1}f(x)=f(1)$. Ici, $\lim_{x\to1}f(x)=2$ tandis que $f(1)=5$. Comme $2\ne5$, la fonction n'est pas continue en $1$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car la limite n'est pas $5$. La proposition B est fausse car l'égalité de la limite et de $f(1)$ est nécessaire à la continuité. La proposition D est fausse car la limite en $1$ existe et vaut $2$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas continue en $1$ car $\lim_{x\to1}f(x)=2\ne5=f(1)$. ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<1$, on a $f(x)=x^2+ax+1$. Donc, quand $x\to1^-$,
$$\lim_{x\to1^-}f(x)=1^2+a\times1+1=a+2.$$

**Étape 2 — Calculer la limite à droite et la valeur en $1$.**
Pour $x\ge1$, on a $f(x)=3x+2$, donc
$$\lim_{x\to1^+}f(x)=3\times1+2=5\qquad\text{et}\qquad f(1)=5.$$
La limite à droite et la valeur en $1$ coïncident.

**Étape 3 — Imposer la continuité.**
La fonction $f$ est continue en $1$ si et seulement si $\lim_{x\to1}f(x)=f(1)$. Cela nécessite déjà que les limites latérales soient égales :
$$a+2=5\iff a=5-2=3.$$
Pour $a=3$, les deux limites latérales valent $5=f(1)$, donc $f$ est bien continue en $1$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le lien entre continuité et limites latérales.**
Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$. D'après le théorème limite et limites latérales, les limites à gauche et à droite existent alors et sont toutes deux égales à $\lim_{x\to a}f(x)$, donc à $f(a)$.

**Étape 2 — Raisonner par l'absurde.**
Ici, les limites latérales valent $1$ et $2$. Si $f$ était continue en $a$, on aurait nécessairement
$$\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a).$$
Cela imposerait $1=2=f(a)$, ce qui est absurde. Donc $f$ ne peut pas être continue en $a$.

**Étape 3 — Conclure.**
Les limites latérales différentes empêchent la continuité en $a$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<2$ et $x\ne2$,
$$f(x)=\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2.$$
Donc $\lim_{x\to2^-}f(x)=2+2=4$.

**Étape 2 — Calculer la limite à droite et la valeur en $2$.**
Pour $x\ge2$, on a $f(x)=mx-1$. Ainsi,
$$\lim_{x\to2^+}f(x)=2m-1\qquad\text{et}\qquad f(2)=2m-1.$$

**Étape 3 — Imposer la continuité.**
La continuité en $2$ exige que les limites latérales soient égales entre elles et égales à $f(2)$. Il faut donc
$$2m-1=4\iff 2m=5\iff m=\frac{5}{2}=2{,}5.$$
Avec $m=2{,}5$, les deux limites latérales et $f(2)$ valent $4$ : la fonction est continue en $2$.

> **Conclusion.** On obtient $\boxed{2{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La définition de la continuité en $a$ est $\lim_{x\to a}f(x)=f(a)$. La proposition A est donc vraie : c'est la définition même.

**Étape 2 — Écarter la proposition B.**
L'existence d'une limite finie $L$ en $a$ ne garantit ni que $f$ soit définie en $a$, ni que $f(a)=L$. Par exemple, la fonction définie par $f(x)=x$ pour $x\ne0$ et $f(0)=1$ admet la limite $0$ en $0$, mais n'est pas continue en $0$ puisque $f(0)=1\ne0$. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si $f$ est définie sur $\mathbb{R}$ et si les limites à gauche et à droite sont égales à $f(a)$, alors le théorème assure que $\lim_{x\to a}f(x)=f(a)$, donc $f$ est continue en $a$. La proposition C est vraie. La proposition D est fausse : si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)$ existe et, par le théorème, les limites latérales existent aussi et valent $f(a)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$. » et la proposition C : « Si $f$ est définie sur $\mathbb{R}$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$, alors $f$ est continue en $a$. ».`,
    r`**Étape 1 — Simplifier l'expression pour $x\ne2$.**
On factorise le numérateur : $x^2-3x+2=(x-1)(x-2)$. Pour $x\ne2$,
$$f(x)=\frac{(x-1)(x-2)}{x-2}=x-1.$$

**Étape 2 — Calculer la limite en $2$.**
La fonction $x\mapsto x-1$ est continue, donc
$$\lim_{x\to2}f(x)=2-1=1.$$
Les limites à gauche et à droite valent également $1$.

**Étape 3 — Imposer la continuité.**
Pour que $f$ soit continue en $2$, il faut et il suffit que $f(2)$ soit égal à la limite en $2$. Or $f(2)=a$ et $\lim_{x\to2}f(x)=1$, donc $a=1$. Les valeurs $-1$, $0$ et $2$ ne conviennent pas : elles donneraient $f(2)\ne1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Nécessité de l'annulation du numérateur.**
Si $1+a+b\ne0$, alors le numérateur $x^2+ax+b$ tend vers un réel non nul quand $x\to1$, tandis que le dénominateur $x-1$ tend vers $0$. Le quotient ne peut alors pas avoir une limite finie égale à $5$ : il tend vers $+\infty$, vers $-\infty$ ou n'a pas de limite. Il faut donc
$$1+a+b=0,\qquad\text{soit}\qquad a+b=-1.$$

**Étape 2 — Vérifier que la condition est compatible avec la limite $5$.**
Posons $b=-1-a$. Alors
$$x^2+ax+b=x^2+ax-1-a=(x-1)(x+a+1).$$
Pour $x\ne1$, $f(x)=x+a+1$, donc $\lim_{x\to1}f(x)=a+2$. La condition $\lim_{x\to1}f(x)=5$ donne $a=3$, puis $b=-4$, et l'on a bien $a+b=-1$.

**Étape 3 — Conclure.**
La valeur de $a+b$ est donc $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Ce que dit le théorème.**
Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors le théorème limite et limites latérales assure que $\lim_{x\to a}f(x)=L$. Autrement dit, l'existence et l'égalité des limites latérales donnent l'existence de la limite en $a$.

**Étape 2 — Ce qu'il faut de plus pour la continuité.**
Pour que $f$ soit continue en $a$, il faut que $\lim_{x\to a}f(x)=f(a)$. Le théorème ne dit rien sur la valeur de $f(a)$. Si $f(a)\ne L$, la fonction n'est pas continue en $a$ bien que ses limites latérales soient égales.

**Étape 3 — Donner un contre-exemple.**
Prenons $f(x)=x$ pour $x\ne0$ et $f(0)=3$. Alors $\lim_{x\to0^-}f(x)=0$ et $\lim_{x\to0^+}f(x)=0$, mais $f(0)=3\ne0$. La fonction n'est pas continue en $0$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\in]-1\,;\,1[$ avec $x\ne0$,
$$f(x)=\frac{\sqrt{1+x}-\sqrt{1-x}}{x}
=\frac{(\sqrt{1+x}-\sqrt{1-x})(\sqrt{1+x}+\sqrt{1-x})}{x(\sqrt{1+x}+\sqrt{1-x})}.$$
Le numérateur vaut $(1+x)-(1-x)=2x$.

**Étape 2 — Simplifier pour $x\ne0$.**
En simplifiant par $x$ :
$$f(x)=\frac{2x}{x(\sqrt{1+x}+\sqrt{1-x})}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}.$$

**Étape 3 — Calculer la limite en $0$.**
Quand $x\to0$, $\sqrt{1+x}\to1$ et $\sqrt{1-x}\to1$, donc le dénominateur tend vers $1+1=2$. Ainsi
$$\lim_{x\to0}f(x)=\frac{2}{2}=1.$$
Comme la fonction simplifiée est continue en $0$, les limites à gauche et à droite valent aussi $1$, et le théorème confirme que la limite en $0$ vaut $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le théorème limite et limites latérales dans le cas fini : si les limites à gauche et à droite sont égales à $L$, alors $\lim_{x\to a}f(x)=L$. Elle est vraie. Pour la proposition B, si $\lim_{x\to a}f(x)=+\infty$, alors pour tout $M>0$ il existe $\delta>0$ tel que $0<|x-a|<\delta\implies f(x)>M$. En restreignant aux $x<a$ puis aux $x>a$, le même $\delta$ donne $\lim_{x\to a^-}f(x)=+\infty$ et $\lim_{x\to a^+}f(x)=+\infty$. La proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Si les limites latérales valent $+\infty$ et $-\infty$, elles sont différentes : le théorème dit alors que la limite en $a$ n'existe pas, ni finie, ni égale à $+\infty$ ou $-\infty$. Par exemple, pour $a=0$ et $f(x)=-\frac{1}{x}$, on a $\lim_{x\to0^-}f(x)=+\infty$ et $\lim_{x\to0^+}f(x)=-\infty$, mais pas de limite en $0$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $f$ est continue en $a$, alors $\lim_{x\to a}f(x)=f(a)$. Par le théorème, les limites à gauche et à droite existent alors et sont égales à cette limite commune, donc à $f(a)$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est définie sur $]a-r\,;\,a[\cup]a\,;\,a+r[$ et si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. », la proposition B : « Si $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=+\infty$. » et la proposition D : « Si $f$ est définie sur un intervalle ouvert contenant $a$ et est continue en $a$, alors $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$. ».`,
  ],
  "tle-continuite-p2-s0": [
    r`**Étape 1 — Séparer les termes.**
Pour $x>0$, on peut écrire $f(x)=2+\dfrac{1}{x}$. Or on sait que $\lim_{x\to+\infty}\dfrac{1}{x}=0$.

**Étape 2 — Conclure par opérations sur les limites.**
La somme d'une constante $2$ et d'une quantité qui tend vers $0$ tend vers $2$. Ainsi $\lim_{x\to+\infty}f(x)=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour tout $\varepsilon>0$, en prenant $B>\dfrac{1}{\varepsilon}$, on a $|f(x)-2|=\dfrac{1}{x}<\varepsilon$ dès que $x\geq B$. Les valeurs $0$, $+\infty$ et $3$ ne conviennent pas. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On cherche $x\geq-1$ tel que $\sqrt{x+1}=5$. Les deux membres sont positifs, donc on peut élever au carré sans introduire de solution parasite.

**Étape 2 — Résoudre.**
On obtient $x+1=5^2=25$, donc $x=24$. Cette valeur appartient bien à l'intervalle $[-1\,;\,+\infty[$.

**Étape 3 — Vérifier.**
Pour $x=24$, on a $\sqrt{24+1}=\sqrt{25}=5$, ce qui correspond à la valeur demandée. La solution est donc unique.

> **Conclusion.** La valeur de $x$ est $\boxed{24}$.`,
    r`**Étape 1 — Calculer l'écart à 0.**
Pour $x>0$, on a $\left|\dfrac{1}{x}-0\right|=\dfrac{1}{x}$.

**Étape 2 — Utiliser la définition.**
Soit $\varepsilon>0$. En choisissant $B>\dfrac{1}{\varepsilon}$, pour tout $x\geq B$ on a $\dfrac{1}{x}\leq\dfrac{1}{B}<\varepsilon$. Ainsi $\left|\dfrac{1}{x}-0\right|<\varepsilon$ dès que $x$ est assez grand.

**Étape 3 — Conclure.**
La définition de la limite est satisfaite : $\lim_{x\to+\infty}\dfrac{1}{x}=0$. La limite existe donc et vaut bien $0$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to+\infty}\dfrac{1}{x}=0$.`,
    r`**Étape 1 — Vérifier les deux premières limites.**
La fonction inverse tend vers $0$ en $+\infty$ comme en $-\infty$ : les propositions A et B sont vraies. En effet, pour $|x|$ assez grand, $\left|\dfrac{1}{x}\right|$ devient arbitrairement petit.

**Étape 2 — Vérifier la limite de la racine.**
Pour tout $M>0$, si $x\geq M^2$, alors $\sqrt{x}\geq M$. Donc $\lim_{x\to+\infty}\sqrt{x}=+\infty$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Pour $x$ grand, $x^2$ devient arbitrairement grand et positif : $\lim_{x\to+\infty}x^2=+\infty$, et non $-\infty$. La proposition D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\dfrac{1}{x}=0$ », la proposition B : « $\lim_{x\to-\infty}\dfrac{1}{x}=0$ » et la proposition C : « $\lim_{x\to+\infty}\sqrt{x}=+\infty$ ».`,
    r`**Étape 1 — Identifier la limite de l'inverse.**
Quand $x$ tend vers $+\infty$, on sait que $\dfrac{1}{x}$ tend vers $0$.

**Étape 2 — Ajouter la constante a.**
La fonction $x\mapsto a+\dfrac{1}{x}$ est la somme de la fonction constante $a$ et de la fonction inverse. Par opérations sur les limites, sa limite en $+\infty$ est $a+0=a$.

**Étape 3 — Vérifier.**
Pour tout $\varepsilon>0$, on peut rendre $\left|\left(a+\dfrac{1}{x}\right)-a\right|=\dfrac{1}{x}$ inférieur à $\varepsilon$ en choisissant $x$ assez grand. Le résultat ne dépend pas du signe de $a$.

> **Conclusion.** La limite est $\boxed{a}$.`,
    r`**Étape 1 — Analyser la définition.**
Dire que $\lim_{x\to+\infty}f(x)=+\infty$ signifie que $f(x)$ devient plus grand que n'importe quel seuil $M>0$ pourvu que $x$ soit assez grand. Il faut donc un « pour tout $M>0$ » suivi d'un « il existe $B$ ».

**Étape 2 — Vérifier le sens des inégalités.**
Une fois le seuil $B$ choisi, la propriété doit valoir pour $x\geq B$, et l'on doit avoir $f(x)>M$. La proposition C respecte ces trois exigences.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $x\leq B$, ce qui correspond à une limite en $-\infty$. La proposition B impose $f(x)<M$, ce qui décrit une fonction qui reste petite. La proposition D échange les quantificateurs en imposant un seul $M$ valable pour tous les $B$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\forall M>0,\ \exists B\in\mathbb{R},\ \forall x\geq B,\ f(x)>M$ ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $x>0$ tel que $3+\dfrac{2}{x}\leq3{,}1$.

**Étape 2 — Résoudre.**
En retranchant $3$, on obtient $\dfrac{2}{x}\leq0{,}1$. Comme $x>0$, cela équivaut à $2\leq0{,}1x$, c'est-à-dire $x\geq20$.

**Étape 3 — Vérifier le seuil.**
Pour $x=19$, on a $f(19)=3+\dfrac{2}{19}\approx3{,}105>3{,}1$. Pour $x=20$, on a $f(20)=3+\dfrac{2}{20}=3{,}1$, ce qui convient. Le plus petit entier est donc $20$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{20}$.`,
    r`**Étape 1 — Comprendre la question.**
Savoir que $f$ et $g$ tendent toutes deux vers $+\infty$ ne dit rien sur leur différence : tout dépend de la vitesse à laquelle chacune grandit. Il s'agit d'une forme indéterminée du type $+\infty-+\infty$.

**Étape 2 — Construire un contre-exemple.**
Prenons $f(x)=x+1$ et $g(x)=x$. Quand $x$ tend vers $+\infty$, on a bien $f(x)\to+\infty$ et $g(x)\to+\infty$. Pourtant, $f(x)-g(x)=1$ pour tout $x$.

**Étape 3 — Conclure.**
La différence tend vers $1$ et non vers $0$. L'affirmation est donc fausse en général : elle peut être vraie pour certains couples de fonctions, mais elle n'est pas automatique.

> **Conclusion.** La réponse est « non » : avec $f(x)=x+1$ et $g(x)=x$, on a $f(x)-g(x)=1$, qui ne tend pas vers $0$.`,
    r`**Étape 1 — Vérifier A.**
Si $f$ tend vers $L$ en $+\infty$, la limite est unique : deux limites distinctes $L$ et $L'$ donneraient, pour $x$ assez grand, $|L-L'|\leq|L-f(x)|+|f(x)-L'|$ arbitrairement petit, donc $L=L'$. La proposition A est vraie.

**Étape 2 — Vérifier B et D.**
La définition de $\lim_{x\to+\infty}f(x)=+\infty$ dit que pour tout $M>0$, $f(x)>M$ dès que $x$ est assez grand : la proposition B est vraie. En prenant $\varepsilon=0{,}1$ dans la définition d'une limite finie $L$, on obtient l'existence de $B$ telle que $|f(x)-L|<0{,}1$ pour $x\geq B$ : la proposition D est vraie.

**Étape 3 — Réfuter C.**
Pour $f(x)=x\sin x$, on a $f(2k\pi)=0$ pour tout entier $k$, valeur qui reste nulle même pour $x$ très grand. Donc $f(x)$ ne dépasse pas tout réel $M>0$ à partir d'un certain rang : C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to+\infty}f(x)=L$, alors $L$ est unique. », la proposition B : « Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $f(x)$ finit par dépasser tout réel $M>0$. » et la proposition D : « Si $\lim_{x\to+\infty}f(x)=L$, alors il existe $B$ tel que $|f(x)-L|<0{,}1$ pour tout $x\geq B$. ».`,
    r`**Étape 1 — Écrire l'équivalence.**
Soit $m>0$ et $x\geq-1$. Les quantités $x+1$ et $m$ sont positives ou nulles, donc $\sqrt{x+1}\geq m$ équivaut à $x+1\geq m^2$.

**Étape 2 — Isoler x.**
En retranchant $1$, on obtient $x\geq m^2-1$. Le seuil est donc $B=m^2-1$.

**Étape 3 — Vérifier.**
Si $m=3$, alors $B=9-1=8$. Pour $x=8$, on a $\sqrt{8+1}=\sqrt9=3=m$, et pour $x>8$ on a $\sqrt{x+1}>3$. Le seuil correspond bien.

> **Conclusion.** Le réel demandé est $\boxed{m^2-1}$.`,
    r`**Étape 1 — Réécrire la fonction.**
Pour $x\neq0$, on peut séparer la fraction :
$$f(x)=\dfrac{2x+1}{x}=2+\dfrac{1}{x}.$$

**Étape 2 — Utiliser la limite de l'inverse.**
Quand $x$ tend vers $+\infty$, $\dfrac{1}{x}$ tend vers $0$. Par opérations sur les limites, $f(x)$ tend donc vers $2+0=2$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $0$ oublierait la constante $2$, la valeur $1$ serait la limite de $\dfrac{1}{x}$ ajoutée à tort, et $+\infty$ ne convient pas puisque la fraction reste proche de $2$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $x>0$, on a $f(x)=\dfrac{4}{x}>0$, donc $|f(x)|=\dfrac{4}{x}$. On cherche donc le plus petit entier $x>0$ tel que $\dfrac{4}{x}\leq0{,}03$.

**Étape 2 — Résoudre l'inégalité.**
Comme $x>0$, l'inégalité équivaut à $4\leq0{,}03x$, soit $x\geq\dfrac{4}{0{,}03}=\dfrac{400}{3}$. Or $\dfrac{400}{3}\approx133{,}33$.

**Étape 3 — Trouver le plus petit entier.**
Le plus petit entier supérieur ou égal à $133{,}33$ est $134$. Pour $x=133$, on a $\dfrac{4}{133}\approx0{,}0301>0{,}03$ ; pour $x=134$, on a $\dfrac{4}{134}\approx0{,}0299\leq0{,}03$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{134}$.`,
    r`**Étape 1 — Prouver la divergence vers plus l'infini.**
Posons $f(x)=x+2\sin x$. Pour tout réel $x$, on a $-1\leq\sin x\leq1$, donc $x-2\leq f(x)\leq x+2$. Comme $x-2$ tend vers $+\infty$, on en déduit que $f(x)$ tend aussi vers $+\infty$.

**Étape 2 — Montrer que la fonction n'est pas croissante.**
Pour tout entier $k$, posons $x_k=\dfrac{\pi}{2}+2k\pi$ et $y_k=\dfrac{3\pi}{2}+2k\pi$. On a $y_k>x_k$, $f(x_k)=x_k+2$ et $f(y_k)=y_k-2$. Donc
$$f(y_k)-f(x_k)=(y_k-x_k)-4=\pi-4<0.$$
Ainsi $f(y_k)<f(x_k)$ alors que $y_k>x_k$ : la fonction n'est pas croissante sur $[x_k\,;\,y_k]$.

**Étape 3 — Conclure.**
Les points $x_k$ et $y_k$ deviennent arbitrairement grands, donc $f$ n'est croissante sur aucun intervalle $[A\,;\,+\infty[$. La réponse est négative.

> **Conclusion.** La réponse est « non » : $f(x)=x+2\sin x$ tend vers $+\infty$ mais n'est croissante sur aucun intervalle $[A\,;\,+\infty[$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $\dfrac{3x^2+1}{x^2}=3+\dfrac{1}{x^2}$ pour $x\neq0$. Comme $\dfrac{1}{x^2}\to0$ quand $x\to+\infty$, la limite vaut $3$ : A est vraie. De plus, la fonction inverse tend vers $0$ en $-\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Quand $x\to+\infty$, $x$ tend vers $+\infty$ et $\dfrac1x$ tend vers $0$. Leur somme tend donc vers $+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour tout $M>0$, si $x\geq M^2-1$, alors $\sqrt{x+1}\geq M$. Ainsi $\sqrt{x+1}$ tend vers $+\infty$ et non vers $-\infty$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\dfrac{3x^2+1}{x^2}=3$ », la proposition B : « $\lim_{x\to-\infty}\dfrac{1}{x}=0$ » et la proposition C : « $\lim_{x\to+\infty}\left(x+\dfrac1x\right)=+\infty$ ».`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $x<0$, le quotient $\dfrac1x$ est négatif, donc $\left|\dfrac1x\right|=-\dfrac1x$. L'inégalité $\left|\dfrac1x\right|\leq m$ devient $-\dfrac1x\leq m$.

**Étape 2 — Résoudre en tenant compte du signe.**
Comme $x<0$, on a $-x>0$. En multipliant l'inégalité par $-x$, on conserve le sens :
$$1\leq -mx.$$
En divisant par $m>0$, on obtient $\dfrac1m\leq -x$, c'est-à-dire $x\leq-\dfrac1m$.

**Étape 3 — Conclure.**
L'équivalence est donc vérifiée pour $B=-\dfrac1m$. Ce réel est négatif, ce qui est cohérent avec la condition $x<0$.

> **Conclusion.** Le réel demandé est $\boxed{-1/m}$.`,
    r`**Étape 1 — Reconnaître la définition dans la proposition A.**
La proposition A est exactement la définition de $\lim_{x\to+\infty}f(x)=L$ : pour tout $\varepsilon>0$, il existe un réel $B$ tel que, pour tout $x\geq B$, on ait $|f(x)-L|<\varepsilon$. Elle est donc vraie.

**Étape 2 — Réfuter B et C.**
Prenons $f(x)=\dfrac1x$ sur $]0\,;\,+\infty[$. On a bien $\lim_{x\to+\infty}f(x)=0$. Pourtant $f$ n'est pas bornée sur $]0\,;\,+\infty[$ : quand $x$ s'approche de $0$ par valeurs positives, $\dfrac1x$ devient arbitrairement grand. La proposition B est fausse, et la proposition C est fausse aussi puisque cette fonction non bornée ne tend pas vers $+\infty$ en $+\infty$.

**Étape 3 — Réfuter D.**
La fonction $f(x)=x+2\sin x$ tend vers $+\infty$ en $+\infty$ mais n'est croissante sur aucun intervalle $[B\,;\,+\infty[$, car elle alterne des phases de hausse et de baisse. La proposition D est fausse. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\lim_{x\to+\infty}f(x)=L$, alors $\forall\varepsilon>0,\ \exists B,\ \forall x\geq B,\ |f(x)-L|<\varepsilon$. ».`,
    r`**Étape 1 — Calculer l'écart à 3.**
Pour $x>-1$, on a $x+1>0$ et
$$f(x)-3=\dfrac{3x+2}{x+1}-\dfrac{3(x+1)}{x+1}=\dfrac{3x+2-3x-3}{x+1}=\dfrac{-1}{x+1}.$$
Ainsi $|f(x)-3|=\dfrac{1}{x+1}$.

**Étape 2 — Résoudre l'inégalité.**
On cherche $x>-1$ tel que $\dfrac{1}{x+1}\leq0{,}05$. Comme $x+1>0$, cela équivaut à $x+1\geq\dfrac{1}{0{,}05}=20$, soit $x\geq19$.

**Étape 3 — Vérifier le seuil.**
Pour $x=18$, on a $|f(18)-3|=\dfrac{1}{19}\approx0{,}0526>0{,}05$. Pour $x=19$, on a $|f(19)-3|=\dfrac{1}{20}=0{,}05$, ce qui convient. Le plus petit entier est donc $19$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{19}$.`,
    r`**Étape 1 — Donner un contre-exemple.**
Considérons $f(x)=\dfrac1x$ sur $]0\,;\,+\infty[$. Quand $x\to+\infty$, on a bien $f(x)\to0$. La limite en $+\infty$ ne dit rien du comportement au voisinage de $0$.

**Étape 2 — Montrer que f n'est pas bornée.**
Soit $M>0$. En choisissant $x$ tel que $0<x<\min\left(1\,;\,\dfrac1M\right)$, on obtient $\dfrac1x>M$. La fonction prend donc des valeurs arbitrairement grandes sur $]0\,;\,+\infty[$ : elle n'est pas bornée sur cet intervalle.

**Étape 3 — Conclure.**
L'affirmation est donc fausse : une limite finie en $+\infty$ n'entraîne pas la bornitude sur tout le domaine de définition.

> **Conclusion.** La réponse est « non » : $f(x)=\dfrac1x$ vérifie $\lim_{x\to+\infty}f(x)=0$ mais n'est pas bornée sur $]0\,;\,+\infty[$.`,
    r`**Étape 1 — Vérifier A et C.**
L'expression $\lim_{x\to+\infty}f(x)$ n'a de sens que si $f$ est définie au voisinage de $+\infty$, c'est-à-dire sur un intervalle $]A\,;\,+\infty[$ : la proposition A est vraie. La proposition C est la définition même de $\lim_{x\to+\infty}f(x)=+\infty$ : pour tout $M>0$, il existe $B$ tel que $f(x)>M$ pour tout $x\geq B$. Elle est vraie.

**Étape 2 — Réfuter B.**
La fonction $x\mapsto\sqrt{x}$ est définie sur $[0\,;\,+\infty[$ seulement. On peut étudier sa limite en $+\infty$, mais pas en $-\infty$, où elle n'est pas définie. La proposition B est fausse.

**Étape 3 — Réfuter D.**
La fonction $f(x)=\sin x$ n'a pas de limite en $+\infty$ : elle oscille entre $-1$ et $1$. Elle ne tend pourtant ni vers $+\infty$, ni vers $-\infty$. La proposition D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'écriture $\lim_{x\to+\infty}f(x)$ suppose que $f$ est définie sur un intervalle $]A\,;\,+\infty[$. » et la proposition C : « Si $\lim_{x\to+\infty}f(x)=+\infty$, alors pour tout $M>0$, il existe $B$ tel que $f(x)>M$ pour tout $x\geq B$. ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit réel $B$ tel que, pour tout $x\geq B$, on ait $\left|\dfrac2x\right|\leq m$. Pour $x>0$, cette inégalité s'écrit $\dfrac2x\leq m$.

**Étape 2 — Résoudre.**
Comme $x>0$ et $m>0$, l'inégalité $\dfrac2x\leq m$ équivaut à $2\leq mx$, soit $x\geq\dfrac2m$. Le seuil est donc $B=\dfrac2m$, qui est bien strictement positif.

**Étape 3 — Vérifier.**
Pour $x\geq\dfrac2m$, on a $\dfrac2x\leq\dfrac{2}{2/m}=m$, donc $\left|\dfrac2x\right|\leq m$. Si l'on choisissait $B<\dfrac2m$, un réel $x$ compris entre $B$ et $\dfrac2m$ donnerait $\dfrac2x>m$. Le plus petit seuil est donc bien $\dfrac2m$.

> **Conclusion.** Le réel demandé est $\boxed{2/m}$.`,
  ],
  "tle-continuite-p2-s1": [
    r`**Étape 1 — Analyser le quotient.**
Quand $x$ tend vers $-\infty$, le carré $x^2$ tend vers $+\infty$. On peut écrire $\dfrac{3}{x^2}=3\times\dfrac{1}{x^2}$.

**Étape 2 — Utiliser la limite de référence.**
On sait que $\lim_{x\to-\infty}\dfrac{1}{x^2}=0$. En multipliant par $3$, on obtient $\lim_{x\to-\infty}\dfrac{3}{x^2}=3\times0=0$.

**Étape 3 — Éliminer les autres propositions.**
Le quotient reste positif et devient très petit : il ne tend ni vers $+\infty$, ni vers $-\infty$. Il ne reste pas non plus égal à $3$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Isoler x.**
On cherche le plus petit entier $x>0$ tel que $\dfrac{1}{x}<0{,}01$. Comme $x>0$, cette inégalité équivaut à $1<0{,}01x$, soit $x>100$.

**Étape 2 — Trouver le plus petit entier.**
Les entiers strictement supérieurs à $100$ commencent à $101$. Le plus petit d'entre eux est donc $x=101$.

**Étape 3 — Vérifier.**
Pour $x=100$, on a $\dfrac{1}{100}=0{,}01$, ce qui n'est pas strictement inférieur à $0{,}01$. Pour $x=101$, on a $\dfrac{1}{101}\approx0{,}0099<0{,}01$, ce qui convient.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{101}$.`,
    r`**Étape 1 — Comprendre la limite à droite.**
Quand $x$ tend vers $0^+$, on considère des valeurs strictement positives de $x$ de plus en plus proches de $0$. Alors $\dfrac1x$ est positif et devient très grand.

**Étape 2 — Vérifier avec la définition.**
Soit $M>0$. En choisissant $0<x<\dfrac1M$, on obtient $\dfrac1x>M$. Ainsi $\dfrac1x$ dépasse n'importe quel seuil $M>0$ lorsque $x$ est assez proche de $0$ par valeurs positives.

**Étape 3 — Conclure.**
La limite à droite en $0$ est donc bien $+\infty$. Il faut bien préciser le côté $0^+$, car la limite à gauche vaut $-\infty$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$.`,
    r`**Étape 1 — Vérifier les limites en zéro.**
Quand $x\to0^+$, $x$ est positif et tend vers $0$, donc $\dfrac1x$ tend vers $+\infty$ : A est vraie. Quand $x\to0^-$, $x$ est négatif et tend vers $0$, donc $\dfrac1x$ tend vers $-\infty$ : B est vraie.

**Étape 2 — Vérifier la puissance cubique.**
Quand $x\to+\infty$, $x^3$ devient arbitrairement grand et positif : $\lim_{x\to+\infty}x^3=+\infty$. C est vraie.

**Étape 3 — Réfuter D.**
La puissance $x^2$ est paire : pour $x$ négatif de grande valeur absolue, $x^2=|x|^2$ tend vers $+\infty$ et non vers $-\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^+}\dfrac{1}{x}=+\infty$ », la proposition B : « $\lim_{x\to0^-}\dfrac{1}{x}=-\infty$ » et la proposition C : « $\lim_{x\to+\infty}x^3=+\infty$ ».`,
    r`**Étape 1 — Identifier la limite de l'inverse carré.**
Quand $x$ tend vers $+\infty$, $x^2$ tend vers $+\infty$, donc $\dfrac{1}{x^2}$ tend vers $0$.

**Étape 2 — Ajouter la constante a.**
La fonction $x\mapsto a+\dfrac{1}{x^2}$ est la somme de la constante $a$ et de $\dfrac{1}{x^2}$. Par opérations sur les limites, sa limite en $+\infty$ est $a+0=a$.

**Étape 3 — Vérifier.**
Pour tout $\varepsilon>0$, on peut rendre $\left|\left(a+\dfrac{1}{x^2}\right)-a\right|=\dfrac{1}{x^2}$ inférieur à $\varepsilon$ en prenant $x$ assez grand. Le résultat ne dépend pas du signe de $a$.

> **Conclusion.** La limite est $\boxed{a}$.`,
    r`**Étape 1 — Reconnaître une puissance impaire.**
La fonction $x\mapsto x^5$ est une puissance impaire. Pour $x<0$, on a $x^5=x\times x^4$, avec $x<0$ et $x^4>0$, donc $x^5<0$.

**Étape 2 — Étudier la valeur absolue.**
Quand $x\to-\infty$, on a $|x|\to+\infty$, donc $|x^5|=|x|^5\to+\infty$. Comme $x^5$ est négatif pour $x<0$, il tend vers $-\infty$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $+\infty$, ni $0$, ni égale à $5$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
    r`**Étape 1 — Écrire l'inégalité.**
Pour $x>0$, on a $f(x)=\dfrac{5}{x^2}>0$, donc $|f(x)|=\dfrac{5}{x^2}$. On cherche le plus petit entier $x>0$ tel que $\dfrac{5}{x^2}\leq0{,}05$.

**Étape 2 — Résoudre.**
Comme $x>0$, l'inégalité équivaut à $5\leq0{,}05x^2$, soit $x^2\geq100$. Comme $x$ est positif, cela donne $x\geq10$.

**Étape 3 — Vérifier le seuil.**
Pour $x=9$, on a $f(9)=\dfrac{5}{81}\approx0{,}0617>0{,}05$. Pour $x=10$, on a $f(10)=\dfrac{5}{100}=0{,}05$, ce qui convient. Le plus petit entier est donc $10$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{10}$.`,
    r`**Étape 1 — Étudier la limite à droite.**
Quand $x$ tend vers $0^+$, on a $\dfrac1x\to+\infty$, comme le montre le choix $0<x<\dfrac1M$ pour dépasser un seuil $M>0$.

**Étape 2 — Étudier la limite à gauche.**
Quand $x$ tend vers $0^-$, $x$ est négatif et tend vers $0$. Alors $\dfrac1x$ est négatif et devient arbitrairement grand en valeur absolue : $\dfrac1x\to-\infty$.

**Étape 3 — Conclure.**
Les limites à gauche et à droite sont différentes : l'une vaut $-\infty$ et l'autre $+\infty$. La limite bilatérale $\lim_{x\to0}\dfrac1x$ n'existe donc pas, ni dans $\mathbb{R}$, ni comme limite infinie.

> **Conclusion.** La réponse est « non » : $\lim_{x\to0^+}\dfrac1x=+\infty$ tandis que $\lim_{x\to0^-}\dfrac1x=-\infty$, donc $\lim_{x\to0}\dfrac1x$ n'existe pas.`,
    r`**Étape 1 — Vérifier A et B.**
La fonction racine carrée tend vers $+\infty$ quand $x\to+\infty$ : pour $x\geq M^2$, on a $\sqrt{x}\geq M$. A est vraie. Pour $x\to-\infty$, $x^4=|x|^4$ est une puissance paire : $x^4\to+\infty$. B est vraie.

**Étape 2 — Vérifier C.**
Quand $x$ tend vers $0^+$, $x^2$ tend vers $0$ par valeurs positives, donc $\dfrac{1}{x^2}$ tend vers $+\infty$. C est vraie.

**Étape 3 — Réfuter D.**
Quand $x$ tend vers $+\infty$, $x^2$ tend vers $+\infty$, donc $\dfrac{1}{x^2}$ tend vers $0$ et non vers $+\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\sqrt{x}$ », la proposition B : « $\lim_{x\to-\infty}x^4$ » et la proposition C : « $\lim_{x\to0^+}\dfrac{1}{x^2}$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $x>0$, on a $\dfrac{1}{x^2}\leq m^2$ si et seulement si $x^2\geq\dfrac{1}{m^2}$, car tous les termes sont strictement positifs et $m>0$.

**Étape 2 — Résoudre avec x positif.**
Comme $x>0$ et $\dfrac1m>0$, l'inégalité $x^2\geq\dfrac{1}{m^2}$ équivaut à $x\geq\dfrac1m$. Le seuil est donc $B=\dfrac1m$.

**Étape 3 — Vérifier.**
Si $x\geq\dfrac1m$, alors $x^2\geq\dfrac{1}{m^2}$ et, en prenant les inverses, $\dfrac{1}{x^2}\leq m^2$. Tout seuil plus petit que $\dfrac1m$ laisserait passer des valeurs de $x$ pour lesquelles l'inégalité est fausse.

> **Conclusion.** Le réel demandé est $\boxed{1/m}$.`,
    r`**Étape 1 — Identifier la limite de l'inverse cubique.**
Quand $x$ tend vers $-\infty$, $x^3$ tend vers $-\infty$. Son inverse $\dfrac{1}{x^3}$ tend donc vers $0$.

**Étape 2 — Ajouter la constante.**
La fonction $x\mapsto2+\dfrac{1}{x^3}$ est la somme de la constante $2$ et de $\dfrac{1}{x^3}$. Par opérations sur les limites, sa limite en $-\infty$ vaut $2+0=2$.

**Étape 3 — Éliminer les autres propositions.**
La quantité $\dfrac{1}{x^3}$ devient très petite et reste négative, donc la somme reste proche de $2$ sans tendre vers $+\infty$, $-\infty$ ou $0$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $x>0$, on a $x^3>0$, donc $f(x)=\dfrac{4}{x^3}>0$ et $|f(x)|=\dfrac{4}{x^3}$. On cherche le plus petit entier $x>0$ tel que $\dfrac{4}{x^3}\leq0{,}05$.

**Étape 2 — Résoudre.**
Comme $x>0$, l'inégalité équivaut à $4\leq0{,}05x^3$, soit $x^3\geq\dfrac{4}{0{,}05}=80$.

**Étape 3 — Encadrer par des cubes.**
On a $4^3=64<80$ et $5^3=125\geq80$. Le plus petit entier dont le cube dépasse $80$ est donc $5$. On vérifie : $f(4)=\dfrac{4}{64}=0{,}0625>0{,}05$ et $f(5)=\dfrac{4}{125}=0{,}032\leq0{,}05$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler le domaine de la racine carrée.**
La fonction $x\mapsto\sqrt{x}$ est définie sur $[0\,;\,+\infty[$ seulement. Pour étudier une limite en $-\infty$, il faudrait qu'elle soit définie sur un intervalle $]-\infty\,;\,B[$.

**Étape 2 — Constater l'absence de définition.**
Pour $x<0$, $\sqrt{x}$ n'existe pas dans $\mathbb{R}$. On ne peut donc pas faire tendre $x$ vers $-\infty$ dans le domaine de définition de la fonction.

**Étape 3 — Conclure.**
La limite $\lim_{x\to-\infty}\sqrt{x}$ n'a pas de sens et n'existe donc pas. On peut en revanche étudier $\lim_{x\to+\infty}\sqrt{x}=+\infty$.

> **Conclusion.** La réponse est « non » : la fonction $x\mapsto\sqrt{x}$ n'est pas définie au voisinage de $-\infty$, donc $\lim_{x\to-\infty}\sqrt{x}$ n'existe pas.`,
    r`**Étape 1 — Vérifier A et B.**
Quand $x\to0^-$, $x^2$ est positif et tend vers $0$, donc $\dfrac{1}{x^2}\to+\infty$ : A est vraie. La puissance $x^6$ est paire, donc pour $x\to-\infty$, $x^6=|x|^6\to+\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
La puissance $x^7$ est impaire. Pour $x<0$, $x^7$ est négatif, et $|x^7|=|x|^7\to+\infty$ quand $x\to-\infty$. Ainsi $x^7\to-\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
Quand $x\to+\infty$, on a $|x|=x$, donc $|x|^3=x^3\to+\infty$ et non vers $-\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^-}\dfrac{1}{x^2}=+\infty$ », la proposition B : « $\lim_{x\to-\infty}x^6=+\infty$ » et la proposition C : « $\lim_{x\to-\infty}x^7=-\infty$ ».`,
    r`**Étape 1 — Manipuler l'inégalité.**
Pour $x>0$, l'inégalité $\dfrac{8}{x^3}\leq m^3$ équivaut, en multipliant par $x^3>0$, à $8\leq m^3x^3=(mx)^3$.

**Étape 2 — Prendre la racine cubique.**
La fonction $t\mapsto t^3$ est strictement croissante sur $\mathbb{R}$, donc $8\leq(mx)^3$ équivaut à $2\leq mx$. Comme $m>0$, cela donne $x\geq\dfrac2m$.

**Étape 3 — Vérifier que le seuil est le plus petit possible.**
Pour $x\geq\dfrac2m$, on a $x^3\geq\dfrac{8}{m^3}$, donc $\dfrac{8}{x^3}\leq m^3$. Si $B<\dfrac2m$, un réel $x$ compris entre $B$ et $\dfrac2m$ rendrait l'inégalité fausse. Le plus petit seuil est donc $\dfrac2m$.

> **Conclusion.** Le réel demandé est $\boxed{2/m}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Quand $x$ tend vers $0$, $x^2$ tend vers $0$ par valeurs strictement positives, des deux côtés de $0$. Son inverse $\dfrac{1}{x^2}$ tend donc vers $+\infty$. La proposition A est vraie.

**Étape 2 — Réfuter B et C.**
Pour $\dfrac1x$, la limite à droite en $0$ vaut $+\infty$ mais la limite à gauche vaut $-\infty$ : la limite en $0$ n'existe pas. B est fausse. De plus, $x^5$ est une puissance impaire : quand $x\to-\infty$, $x^5\to-\infty$ et non $+\infty$. C est fausse.

**Étape 3 — Réfuter D.**
La fonction racine carrée tend vers $+\infty$ en $+\infty$, pas vers $-\infty$. D est fausse. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to0}\dfrac{1}{x^2}=+\infty$. ».`,
    r`**Étape 1 — Simplifier l'écart à 2.**
Pour $x\neq0$, on peut écrire
$$f(x)=\dfrac{2x^2+1}{x^2}=2+\dfrac{1}{x^2}.$$
Ainsi $|f(x)-2|=\dfrac{1}{x^2}$ pour $x>0$.

**Étape 2 — Résoudre l'inégalité.**
On cherche le plus petit entier $x>0$ tel que $\dfrac{1}{x^2}\leq0{,}02$. Cela équivaut à $x^2\geq\dfrac{1}{0{,}02}=50$. Comme $x>0$, il faut $x\geq\sqrt{50}\approx7{,}07$.

**Étape 3 — Trouver le plus petit entier.**
Le plus petit entier supérieur à $7{,}07$ est $8$. On vérifie : pour $x=7$, $\dfrac{1}{49}\approx0{,}0204>0{,}02$ ; pour $x=8$, $\dfrac{1}{64}=0{,}015625\leq0{,}02$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{8}$.`,
    r`**Étape 1 — Observer les valeurs de sinus.**
Pour tout entier $k$, on a $\sin(2k\pi)=0$ et $\sin\left(\dfrac{\pi}{2}+2k\pi\right)=1$. Ces points deviennent arbitrairement grands lorsque $k$ grandit.

**Étape 2 — Montrer l'absence de limite.**
Si $\sin x$ tendait vers un réel $L$ quand $x\to+\infty$, alors pour $x$ assez grand, $\sin x$ resterait proche de $L$. Or la fonction prend une infinité de fois la valeur $0$ et une infinité de fois la valeur $1$ pour des $x$ arbitrairement grands : elle ne peut pas rester proche d'un même nombre $L$.

**Étape 3 — Conclure.**
La fonction sinus n'a ni limite finie, ni limite $+\infty$, ni limite $-\infty$ en $+\infty$. Elle oscille entre $-1$ et $1$.

> **Conclusion.** La réponse est « non » : $f(x)=\sin x$ oscille entre $-1$ et $1$ et n'a pas de limite en $+\infty$.`,
    r`**Étape 1 — Vérifier A et C.**
Pour $x\to-\infty$, on a $|x|\to+\infty$, donc $|x|^4\to+\infty$ : A est vraie. De plus, $x^6\to+\infty$, donc son inverse tend vers $0$ et $\dfrac{5}{x^6}\to0$ : C est vraie.

**Étape 2 — Réfuter B.**
Quand $x\to0^+$, $x^2$ tend vers $0$ par valeurs positives, donc $\dfrac{1}{x^2}$ tend vers $+\infty$ et non vers $-\infty$. B est fausse.

**Étape 3 — Vérifier D.**
Si $\lim_{x\to+\infty}f(x)=+\infty$, alors pour tout $M>0$, $f(x)>M$ pour $x$ assez grand, donc $f(x)>0$ et $\left|\dfrac{1}{f(x)}-0\right|=\dfrac{1}{f(x)}<\dfrac{1}{M}$. En choisissant $M$ assez grand, on rend cet écart arbitrairement petit : $\dfrac{1}{f(x)}\to0$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to-\infty}|x|^4=+\infty$ », la proposition C : « $\lim_{x\to-\infty}\dfrac{5}{x^6}=0$ » et la proposition D : « Si $\lim_{x\to+\infty}f(x)=+\infty$, alors $\lim_{x\to+\infty}\dfrac{1}{f(x)}=0$. ».`,
    r`**Étape 1 — Manipuler l'inégalité.**
Pour $x>0$, on a $\dfrac{3}{x^2}\leq\dfrac{12}{m^2}$. En multipliant par $x^2m^2>0$, on obtient $3m^2\leq12x^2$, soit $x^2\geq\dfrac{m^2}{4}$.

**Étape 2 — Résoudre avec des quantités positives.**
Comme $x>0$ et $m>0$, l'inégalité $x^2\geq\dfrac{m^2}{4}$ équivaut à $x\geq\dfrac m2$. Le seuil est donc $B=\dfrac m2$.

**Étape 3 — Vérifier.**
Pour $x\geq\dfrac m2$, on a $x^2\geq\dfrac{m^2}{4}$, donc $\dfrac{3}{x^2}\leq\dfrac{3}{m^2/4}=\dfrac{12}{m^2}$. Si $B<\dfrac m2$, un réel $x$ compris entre $B$ et $\dfrac m2$ donnerait l'inégalité inverse. Le plus petit seuil est donc bien $\dfrac m2$.

> **Conclusion.** Le réel demandé est $\boxed{m/2}$.`,
  ],
  "tle-continuite-p3-s0": [
    r`**Étape 1 — Énoncer la règle de la somme.** Si $\lim f=\ell$ et $\lim g=\ell'$ sont des limites finies, alors $\lim(f+g)=\ell+\ell'$.

**Étape 2 — Appliquer la règle.** Ici $\ell=3$ et $\ell'=-5$, donc $\lim_{x\to 2}\bigl(f(x)+g(x)\bigr)=3+(-5)$.

**Étape 3 — Calculer.** On obtient $3-5=-2$. Les deux limites sont finies, donc aucune forme indéterminée n'apparaît.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=4$, qui est un nombre réel.

**Étape 2 — Appliquer la règle de la somme.** Si une fonction tend vers $+\infty$ et l'autre vers un réel, alors la somme tend vers $+\infty$. Donc $\lim(f+g)=+\infty$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.** La limite ne peut pas être $-\infty$ ni $4$. La forme indéterminée $+\infty-\infty$ n'apparaît que si l'autre fonction tend vers $-\infty$, ce qui n'est pas le cas ici.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.** Si $f$ tend vers $+\infty$ et $g$ vers $-\infty$, la somme se présente sous la forme $+\infty-\infty$, qui est une forme indéterminée.

**Étape 2 — Montrer que $0$ n'est pas forcément la limite.** Prenons $f(x)=x$ et $g(x)=-x+3$ quand $x\to+\infty$. Alors $f(x)\to+\infty$, $g(x)\to-\infty$, mais $f(x)+g(x)=3$ pour tout $x$, donc la limite vaut $3$ et non $0$.

**Étape 3 — Conclure.** La valeur de la limite de $f+g$ dépend des fonctions : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la forme $+\infty-\infty$ est indéterminée et la somme ne tend pas nécessairement vers $0$.`,
    r`**Étape 1 — Valider A.** Une limite $+\infty$ ajoutée à une limite finie $3$ donne $+\infty$ : A est vraie.

**Étape 2 — Valider B et C.** De même, $-\infty$ ajouté au réel $-2$ donne $-\infty$ : B est vraie. La somme de deux limites égales à $+\infty$ vaut $+\infty$ : C est vraie.

**Étape 3 — Réfuter D.** Lorsque l'une tend vers $+\infty$ et l'autre vers $-\infty$, on obtient la forme indéterminée $+\infty-\infty$ : on ne peut pas conclure que la somme vaut $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=+\infty$ et $\lim g=3$, alors $\lim(f+g)=+\infty$. », la proposition B : « Si $\lim f=-\infty$ et $\lim g=-2$, alors $\lim(f+g)=-\infty$. » et la proposition C : « Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$. ».`,
    r`**Étape 1 — Vérifier que les limites sont finies.** On a $\lim_{x\to a} f(x)=1{,}5$ et $\lim_{x\to a} g(x)=2{,}5$, qui sont deux nombres réels. Aucune forme indéterminée n'est donc présente.

**Étape 2 — Appliquer la règle de la somme.** Lorsque les deux limites sont finies, la limite de la somme est la somme des limites : $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=1{,}5+2{,}5$.

**Étape 3 — Calculer.** On obtient $1{,}5+2{,}5=4$. Le résultat est bien compris entre les valeurs possibles d'une somme de deux nombres proches de ces limites, et la règle s'applique aussi pour une limite en un réel $a$ quelconque.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=-\infty$ et $\lim g=-3$, un nombre réel.

**Étape 2 — Appliquer la règle.** Une limite $-\infty$ ajoutée à une limite finie donne $-\infty$. Donc $\lim(f+g)=-\infty$, ce qui correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.** La valeur $+\infty$ correspondrait à l'autre signe, et $-3$ est seulement la limite de $g$. La forme indéterminée $+\infty-\infty$ exigerait une limite $+\infty$ pour l'autre fonction, ce qui n'est pas le cas.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Écrire la règle de la somme.** Les deux limites $\lim_{x\to a} f(x)=3$ et $\lim_{x\to a} g(x)$ sont finies, donc $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=\lim_{x\to a} f(x)+\lim_{x\to a} g(x)$.

**Étape 2 — Remplacer par les données.** On sait que $\lim_{x\to a} f(x)=3$ et que $\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=1$. On obtient donc l'équation $1=3+\lim_{x\to a} g(x)$.

**Étape 3 — Isoler la limite cherchée.** En retranchant $3$ aux deux membres, il vient $\lim_{x\to a} g(x)=1-3=-2$. On vérifie que $3+(-2)=1$, ce qui redonne bien la limite de la somme imposée par l'énoncé.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=-\infty$ et $\lim g=5$, qui est un réel.

**Étape 2 — Appliquer la règle de la somme.** Ajouter un nombre réel à une quantité qui tend vers $-\infty$ ne change pas sa limite : $\lim(f+g)=-\infty$.

**Étape 3 — Vérifier l'absence de forme indéterminée.** La forme indéterminée $+\infty-\infty$ demanderait une limite $+\infty$ pour l'une des deux fonctions. Ici l'une vaut $-\infty$ et l'autre $5$, donc la limite est déterminée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=-\infty$ et $\lim g=5$, alors $\lim(f+g)=-\infty$.`,
    r`**Étape 1 — Valider A.** Avec deux limites finies, la limite de la somme est la somme des limites : $7+(-2)=5$. A est vraie.

**Étape 2 — Valider B et C.** La somme de deux limites égales à $+\infty$ vaut $+\infty$ : B est vraie. Si l'une vaut $+\infty$ et l'autre $-\infty$, on obtient la forme indéterminée $+\infty-\infty$, donc la limite de $f+g$ n'est pas déterminée par ces seules données : C est vraie.

**Étape 3 — Réfuter D.** Une limite $-\infty$ ajoutée à $2$ donne $-\infty$, et non $+\infty$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=7$ et $\lim g=-2$, alors $\lim(f+g)=5$. », la proposition B : « Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$. » et la proposition C : « Si $\lim f=+\infty$ et $\lim g=-\infty$, alors la limite de $f+g$ est indéterminée. ».`,
    r`**Étape 1 — Appliquer la linéarité de la limite.** La limite d'une somme de trois termes est la somme de leurs limites : $\lim(f+g+10)=\lim f+\lim g+10$.

**Étape 2 — Remplacer les données.** On obtient $\lim(f+g+10)=-2+(-6)+10$.

**Étape 3 — Calculer.** On a $-2-6=-8$, puis $-8+10=2$. Les trois limites sont finies, donc les règles de somme s'appliquent directement.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Examiner les propositions une à une.** Pour la proposition A, $+\infty$ ajouté à $-5$ donne $+\infty$ : la limite est déterminée.

**Étape 2 — Reconnaître la forme indéterminée.** Pour la proposition B, on a $+\infty + (-\infty)$, c'est-à-dire la forme $+\infty-\infty$ : les règles générales ne permettent pas de conclure. C'est la proposition B.

**Étape 3 — Écarter C et D.** Pour C, $-\infty+(-\infty)=-\infty$ est déterminé. Pour D, $3+(+\infty)=+\infty$ est déterminé. Seule la situation B laisse la limite indéterminée.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim f=+\infty$ et $\lim g=-\infty$ ».`,
    r`**Étape 1 — Rappeler la règle de somme.** Si l'une des fonctions tend vers $+\infty$ et l'autre vers $-\infty$, on ne peut pas appliquer les règles de somme : on note alors la forme indéterminée $+\infty-\infty$.

**Étape 2 — Vérifier les autres cas.** Les cas $+\infty$ ajouté à un réel, $+\infty+\infty$ et $-\infty+(-\infty)$ donnent tous une limite déterminée.

**Étape 3 — Conclure.** La seule forme indéterminée pour une somme est bien notée $+\infty-\infty$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la forme indéterminée d'une somme est notée $+\infty-\infty$.`,
    r`**Étape 1 — Valider A.** Les données $\lim f=+\infty$ et $\lim g=-\infty$ donnent la forme $+\infty-\infty$ : les théorèmes généraux ne permettent pas de conclure sur $\lim(f+g)$. A est vraie.

**Étape 2 — Valider B par un exemple.** Prenons $f(x)=x^2$ et $g(x)=-x$ quand $x\to+\infty$. Alors $f(x)\to+\infty$, $g(x)\to-\infty$ et $f(x)+g(x)=x^2-x=x(x-1)\to+\infty$. B est vraie.

**Étape 3 — Valider C et réfuter D.** Avec $f(x)=x$ et $g(x)=-x$, on a $f(x)+g(x)=0$, donc la limite vaut $0$ : C est vraie. Comme on peut obtenir $+\infty$ ou $0$ selon les fonctions, la limite n'est pas nécessairement nulle : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La limite de $f+g$ n'est pas déterminée par les seules données. », la proposition B : « On peut avoir $\lim(f+g)=+\infty$. » et la proposition C : « On peut avoir $\lim(f+g)=0$. ».`,
    r`**Étape 1 — Vérifier que les limites sont finies.** On a $\lim_{x\to 0^+} f(x)=\frac{3}{2}$ et $\lim_{x\to 0^+} g(x)=\frac{1}{2}$, qui sont des nombres réels.

**Étape 2 — Appliquer la règle de la somme.** On obtient $\lim_{x\to 0^+}\bigl(f(x)+g(x)\bigr)=\frac{3}{2}+\frac{1}{2}$.

**Étape 3 — Calculer.** La somme vaut $\frac{4}{2}=2$. Le raisonnement fonctionne aussi pour une limite à droite, comme ici en $0^+$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier les deux comportements.** Quand $x\to+\infty$, $x^2\to+\infty$ et $-3x+1\to-\infty$. La somme se présente donc sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Factoriser par le terme dominant.** Pour $x>0$, on a $x^2-3x+1=x^2\left(1-\frac{3}{x}+\frac{1}{x^2}\right)$. Or $\frac{3}{x}\to 0$ et $\frac{1}{x^2}\to 0$.

**Étape 3 — Conclure.** La parenthèse tend vers $1$, et $x^2\to+\infty$, donc le produit tend vers $+\infty$. La limite est $+\infty$, ce qui correspond à la proposition D. La forme était indéterminée, mais elle se lève par factorisation.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Simplifier la somme.** Pour tout $x\ne 1$, on a $f(x)+g(x)=3+\frac{1}{x-1}+2-\frac{1}{x-1}=5$. Les termes en $\frac{1}{x-1}$ s'annulent.

**Étape 2 — Calculer la limite.** La fonction somme est constante égale à $5$ sur $\mathbb{R}\setminus\{1\}$, donc $\lim_{x\to 1}\bigl(f(x)+g(x)\bigr)=5$.

**Étape 3 — Interpréter.** Séparément, $f(x)$ et $g(x)$ n'ont pas de limite finie en $1$ (l'une tend vers $+\infty$ et l'autre vers $-\infty$). La règle de la somme ne s'applique pas directement : il faut d'abord simplifier, ce qui lève la forme $+\infty-\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $x\to+\infty$ et $-x^2\to-\infty$. La somme est donc de la forme indéterminée $+\infty-\infty$.

**Étape 2 — Factoriser.** Pour $x>0$, on a $x-x^2=x^2\left(\frac{1}{x}-1\right)$. Or $\frac{1}{x}\to 0$, donc la parenthèse tend vers $-1$.

**Étape 3 — Conclure.** Comme $x^2\to+\infty$ et que la parenthèse tend vers $-1$, le produit tend vers $-\infty$. La limite est $-\infty$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Reconnaître la situation.** Si $\lim f=+\infty$ et $\lim g=-\infty$, alors la somme se présente sous la forme $+\infty-\infty$.

**Étape 2 — Interpréter « indéterminée ».** Cette forme signifie que les règles générales sur les sommes ne permettent pas de donner la limite sans étude supplémentaire. La limite de $f+g$ peut être finie, égale à $+\infty$ ou à $-\infty$ selon les fonctions.

**Étape 3 — Conclure.** On ne peut donc pas conclure directement à partir des seules limites de $f$ et de $g$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=+\infty$ et $\lim g=-\infty$, on ne peut pas conclure directement sur la limite de $f+g$.`,
    r`**Étape 1 — Valider A et B.** Une limite $+\infty$ ajoutée à un réel $7$ donne $+\infty$ : A est vraie. La somme de deux limites égales à $+\infty$ vaut $+\infty$ : B est vraie.

**Étape 2 — Réfuter C.** Avec deux limites finies, la limite de la somme est la somme des limites : $3+2=5$, et non $+\infty$. C est fausse.

**Étape 3 — Valider D.** Une limite $+\infty$ ajoutée au réel $-4$ donne $+\infty$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=+\infty$ et $\lim g=7$, alors $\lim(f+g)=+\infty$. », la proposition B : « Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(f+g)=+\infty$. » et la proposition D : « Si $\lim f=+\infty$ et $\lim g=-4$, alors $\lim(f+g)=+\infty$. ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $x\to+\infty$ et $-x+2\to-\infty$. La somme $x+\frac{1}{x}-x+2$ est donc a priori de la forme $+\infty-\infty$.

**Étape 2 — Simplifier l'expression.** Pour $x>0$, les termes $x$ et $-x$ s'annulent : $x+\frac{1}{x}-x+2=2+\frac{1}{x}$.

**Étape 3 — Conclure.** Comme $\frac{1}{x}\to 0$ quand $x\to+\infty$, l'expression tend vers $2$. La limite est $2$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
  ],
  "tle-continuite-p3-s1": [
    r`**Étape 1 — Énoncer la règle du produit.** Si $\lim f=\ell$ et $\lim g=\ell'$ sont des limites réelles, alors $\lim(fg)=\ell\ell'$.

**Étape 2 — Appliquer la règle.** Ici $\lim_{x\to a} f(x)=4$ et $\lim_{x\to a} g(x)=-3$. On obtient donc $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=4\times(-3)$.

**Étape 3 — Calculer.** Le produit vaut $-12$. Les deux limites étant finies, aucune forme indéterminée n'intervient.

> **Conclusion.** La valeur cherchée est $\boxed{-12}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=5$, avec $5>0$.

**Étape 2 — Appliquer la règle du produit.** Lorsqu'une fonction tend vers $+\infty$ et l'autre vers un réel strictement positif, le produit tend vers $+\infty$ (même signe). Donc $\lim(fg)=+\infty$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.** Le produit ne peut pas tendre vers $5$ : la valeur $5$ est seulement la limite de $g$. La forme indéterminée $0\times\infty$ exigerait la limite $0$ pour l'un des facteurs, ce qui n'est pas le cas.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Identifier les deux limites.** On a $\lim f=+\infty$ et $\lim g=+\infty$, donc les deux facteurs deviennent arbitrairement grands et positifs.

**Étape 2 — Appliquer la règle du produit.** Le produit de deux quantités tendant vers $+\infty$ tend vers $+\infty$ : ici, le produit de deux nombres positifs très grands est encore positif et très grand.

**Étape 3 — Conclure.** On a donc $\lim(fg)=+\infty$. Aucune forme indéterminée n'apparaît, car aucun des facteurs ne tend vers $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(fg)=+\infty$.`,
    r`**Étape 1 — Valider A.** $+\infty$ multiplié par le réel positif $3$ donne $+\infty$ : A est vraie.

**Étape 2 — Valider B et C.** $-\infty$ multiplié par le réel positif $4$ donne $-\infty$ : B est vraie. $+\infty$ multiplié par le réel négatif $-2$ donne $-\infty$ (signe opposé) : C est vraie.

**Étape 3 — Réfuter D.** $-\infty$ multiplié par le réel négatif $-3$ donne $+\infty$, et non $-\infty$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=+\infty$ et $\lim g=3$, alors $\lim(fg)=+\infty$. », la proposition B : « Si $\lim f=-\infty$ et $\lim g=4$, alors $\lim(fg)=-\infty$. » et la proposition C : « Si $\lim f=+\infty$ et $\lim g=-2$, alors $\lim(fg)=-\infty$. ».`,
    r`**Étape 1 — Vérifier que les limites sont finies.** On a $\lim_{x\to a} f(x)=-2{,}5$ et $\lim_{x\to a} g(x)=4$, qui sont des nombres réels.

**Étape 2 — Appliquer la règle du produit.** La limite du produit est le produit des limites : $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=(-2{,}5)\times 4$.

**Étape 3 — Calculer.** On obtient $(-2{,}5)\times 4=-10$. Le signe est négatif, ce qui est cohérent avec le produit d'un nombre négatif et d'un nombre positif.

> **Conclusion.** La valeur cherchée est $\boxed{-10}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=-3$, avec $-3<0$.

**Étape 2 — Appliquer la règle du produit.** Lorsqu'une fonction tend vers $+\infty$ et l'autre vers un réel strictement négatif, le produit tend vers $-\infty$ : le signe est opposé à celui de la limite infinie. Donc $\lim(fg)=-\infty$.

**Étape 3 — Choisir la proposition.** La valeur $-\infty$ correspond à la proposition A. La valeur $+\infty$ serait obtenue avec un réel positif, et la valeur $-3$ est la limite de $g$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Écrire la règle du produit.** Les deux limites sont finies, donc $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=\lim_{x\to a} f(x)\times\lim_{x\to a} g(x)$.

**Étape 2 — Remplacer les données.** On sait que $\lim f=3$ et $\lim(fg)=12$. On obtient donc $12=3\times\lim g$.

**Étape 3 — Isoler la limite cherchée.** En divisant par $3$, il vient $\lim g=\frac{12}{3}=4$. On vérifie que $3\times 4=12$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la forme.** Si l'un des facteurs tend vers $0$ et l'autre vers $+\infty$, le produit se présente sous la forme $0\times\infty$.

**Étape 2 — Montrer que ce n'est pas déterminé.** Avec $f(x)=\frac{1}{x}$ et $g(x)=x$ quand $x\to+\infty$, on a $f(x)\to 0$, $g(x)\to+\infty$ et $f(x)g(x)=1$, donc la limite vaut $1$, et non $0$.

**Étape 3 — Conclure.** La limite dépend des fonctions : $0\times\infty$ est une forme indéterminée, et l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : si $\lim f=0$ et $\lim g=+\infty$, le produit $fg$ est sous forme indéterminée $0\times\infty$.`,
    r`**Étape 1 — Valider A.** $-\infty$ multiplié par le réel négatif $-4$ donne $+\infty$ : A est vraie.

**Étape 2 — Valider B et D.** $-\infty$ multiplié par le réel positif $4$ donne $-\infty$ : B est vraie. $+\infty$ multiplié par $+\infty$ donne $+\infty$ : D est vraie.

**Étape 3 — Réfuter C.** $+\infty$ multiplié par le réel négatif $-2$ donne $-\infty$, et non $+\infty$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim f=-\infty$, $\lim g=-4$ et $\lim(fg)=+\infty$ », la proposition B : « $\lim f=-\infty$, $\lim g=4$ et $\lim(fg)=-\infty$ » et la proposition D : « $\lim f=+\infty$, $\lim g=+\infty$ et $\lim(fg)=+\infty$ ».`,
    r`**Étape 1 — Vérifier que les limites sont finies.** On a $\lim_{x\to a} f(x)=-4$ et $\lim_{x\to a} g(x)=-3$, deux nombres réels. La règle du produit s'applique donc directement.

**Étape 2 — Appliquer la règle du produit.** La limite du produit est le produit des limites : $\lim_{x\to a}\bigl(f(x)g(x)\bigr)=(-4)\times(-3)$.

**Étape 3 — Calculer.** Le produit de deux nombres négatifs est positif : $(-4)\times(-3)=12$. On peut vérifier que si $f$ et $g$ sont toutes deux voisines de leurs limites, leur produit est voisin de $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=-0{,}5$, qui est un réel strictement négatif.

**Étape 2 — Appliquer la règle du produit.** Une limite $+\infty$ multipliée par un réel strictement négatif donne $-\infty$. Le signe de la limite est donc opposé à celui de $f$.

**Étape 3 — Choisir la proposition.** Le produit tend vers $-\infty$, ce qui correspond à la proposition D. La valeur $0$ ou la forme indéterminée existeraient si $g$ tendait vers $0$, ce qui n'est pas le cas.

> **Conclusion.** La bonne réponse est la proposition D : « $-\infty$ ».`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=-5$, qui est un nombre réel strictement négatif.

**Étape 2 — Appliquer la règle du produit.** Le produit d'une quantité tendant vers $+\infty$ par un réel strictement négatif tend vers $-\infty$. Le signe est bien opposé.

**Étape 3 — Conclure.** On a $\lim(fg)=-\infty$. Il n'y a pas de forme indéterminée, car aucun facteur ne tend vers $0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=+\infty$ et $\lim g=-5$, alors $\lim(fg)=-\infty$.`,
    r`**Étape 1 — Valider A.** La forme $0\times\infty$ correspond au cas où un facteur tend vers $0$ et l'autre vers l'infini : les règles générales ne permettent pas de conclure, c'est une forme indéterminée. A est vraie.

**Étape 2 — Valider B et C.** $+\infty$ multiplié par $+\infty$ donne $+\infty$ : B est vraie. $+\infty$ multiplié par $-\infty$ donne $-\infty$ : C est vraie.

**Étape 3 — Réfuter D.** Le produit d'une quantité tendant vers $+\infty$ par une quantité tendant vers $0$ est justement la forme indéterminée $0\times\infty$ : on ne peut pas affirmer qu'il tend vers $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La forme $0\times\infty$ est une forme indéterminée. », la proposition B : « Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $\lim(fg)=+\infty$. » et la proposition C : « Si $\lim f=+\infty$ et $\lim g=-\infty$, alors $\lim(fg)=-\infty$. ».`,
    r`**Étape 1 — Calculer le produit des deux limites.** On a $\lim f=2$ et $\lim g=-5$, donc $\lim(fg)=2\times(-5)=-10$.

**Étape 2 — Multiplier par la constante $3$.** La limite de $3fg$ est le produit de la constante $3$ par la limite de $fg$ : $\lim(3fg)=3\times(-10)$.

**Étape 3 — Calculer.** On obtient $3\times(-10)=-30$. On peut aussi écrire $3\times 2\times(-5)=-30$ en regroupant les facteurs.

> **Conclusion.** La valeur cherchée est $\boxed{-30}$.`,
    r`**Étape 1 — Identifier les limites des deux facteurs.** Quand $x\to-\infty$, $x\to-\infty$ et $x+1\to-\infty$.

**Étape 2 — Appliquer la règle du produit.** On multiplie deux quantités qui tendent vers $-\infty$. Le produit de deux nombres négatifs très grands en valeur absolue est positif et très grand : la limite est $+\infty$.

**Étape 3 — Choisir la proposition.** Le résultat $+\infty$ correspond à la proposition C. On peut vérifier en écrivant $x(x+1)=x^2\left(1+\frac{1}{x}\right)$, qui tend vers $+\infty$ puisque $x^2\to+\infty$ et $1+\frac{1}{x}\to 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.** Quand $x\to 0$, $x\to 0$ et $\frac{1}{x}+3$ n'a pas de limite finie : le produit est a priori sous la forme $0\times\infty$.

**Étape 2 — Développer.** Pour $x\ne 0$, on a $x\left(\frac{1}{x}+3\right)=x\times\frac{1}{x}+3x=1+3x$.

**Étape 3 — Passer à la limite.** Quand $x\to 0$, $1+3x\to 1+0=1$. La simplification a permis de lever la forme indéterminée.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier les limites des deux facteurs.** Quand $x\to-\infty$, $2x+1\to-\infty$. De plus $\frac{1}{x}\to 0$, donc $3-\frac{1}{x}\to 3$, qui est strictement positif.

**Étape 2 — Appliquer la règle du produit.** Le produit d'une quantité tendant vers $-\infty$ par une quantité tendant vers le réel positif $3$ tend vers $-\infty$.

**Étape 3 — Choisir la proposition.** La limite est $-\infty$, ce qui correspond à la proposition B. La valeur $6$ serait le produit des coefficients dominants, sans tenir compte du signe de $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.** Si $\lim f=0$ et $\lim g=+\infty$, le produit $fg$ se présente sous la forme $0\times\infty$.

**Étape 2 — Interpréter.** Cette forme est indéterminée : les règles générales sur les produits ne permettent pas de connaître la limite. Selon les fonctions, le produit peut tendre vers $0$, vers $+\infty$, vers $-\infty$ ou vers un réel non nul.

**Étape 3 — Conclure.** La limite de $fg$ est donc bien indéterminée à partir des seules données. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=0$ et $\lim g=+\infty$, alors la limite de $fg$ est indéterminée.`,
    r`**Étape 1 — Examiner A.** $+\infty$ multiplié par $-\infty$ donne $-\infty$, et non $+\infty$. A est fausse.

**Étape 2 — Valider B et C.** $+\infty$ multiplié par le réel positif $3$ donne $+\infty$ : B est vraie. $-\infty$ multiplié par le réel négatif $-2$ donne $+\infty$ : C est vraie.

**Étape 3 — Valider D.** Si l'un des facteurs tend vers $0$ et l'autre vers $+\infty$, on obtient la forme indéterminée $0\times\infty$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\lim f=+\infty$ et $\lim g=3$ donnent $\lim(fg)=+\infty$. », la proposition C : « $\lim f=-\infty$ et $\lim g=-2$ donnent $\lim(fg)=+\infty$. » et la proposition D : « $\lim f=0$ et $\lim g=+\infty$ donnent une forme indéterminée. ».`,
    r`**Étape 1 — Identifier les limites des deux facteurs.** Quand $x\to+\infty$, $x+1\to+\infty$. D'autre part $\frac{1}{x}\to 0$, donc $\frac{1}{x}-2\to -2$, qui est strictement négatif.

**Étape 2 — Appliquer la règle du produit.** Le produit d'une quantité tendant vers $+\infty$ par une quantité tendant vers le réel négatif $-2$ tend vers $-\infty$.

**Étape 3 — Choisir la proposition.** La limite est $-\infty$, ce qui correspond à la proposition C. La valeur $-2$ est seulement la limite du second facteur.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
  ],
  "tle-continuite-p3-s2": [
    r`**Étape 1 — Énoncer la règle du quotient.** Si $\lim f=\ell$ et $\lim g=\ell'$ avec $\ell'\ne 0$, alors $\lim\frac{f}{g}=\frac{\ell}{\ell'}$.

**Étape 2 — Appliquer la règle.** Ici $\lim_{x\to a} f(x)=6$ et $\lim_{x\to a} g(x)=3$, avec $3\ne 0$. Donc $\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{6}{3}$.

**Étape 3 — Calculer.** On obtient $\frac{6}{3}=2$. Le dénominateur ne s'annule pas à la limite, donc aucune forme indéterminée n'apparaît.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=5$, qui est un réel, et $\lim g=+\infty$.

**Étape 2 — Appliquer la règle du quotient.** Un nombre réel divisé par une quantité qui tend vers $+\infty$ donne $0$ : le dénominateur devient arbitrairement grand devant le numérateur constant.

**Étape 3 — Choisir la proposition.** On obtient $\lim\frac{f}{g}=0$, ce qui correspond à la proposition C. La forme indéterminée $\frac{\infty}{\infty}$ exigerait que le numérateur tende aussi vers l'infini, ce qui n'est pas le cas.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Reconnaître la forme.** Si $f$ et $g$ tendent toutes deux vers $+\infty$, le quotient se présente sous la forme $\frac{\infty}{\infty}$, qui est indéterminée.

**Étape 2 — Donner un contre-exemple.** Avec $f(x)=x^2$ et $g(x)=x$ quand $x\to+\infty$, on a $\frac{x^2}{x}=x\to+\infty$, et non $1$. Avec $f(x)=x$ et $g(x)=x^2$, le quotient tend vers $0$.

**Étape 3 — Conclure.** Le quotient de deux fonctions tendant vers $+\infty$ n'est pas nécessairement égal à $1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la forme $\frac{\infty}{\infty}$ est indéterminée et le quotient n'est pas forcément égal à $1$.`,
    r`**Étape 1 — Valider A.** Le dénominateur tend vers $2\ne 0$, donc $\lim\frac{f}{g}=\frac{8}{2}=4$ : A est vraie.

**Étape 2 — Valider B et C.** Un réel divisé par $+\infty$ donne $0$ : B est vraie. Une quantité tendant vers $+\infty$, divisée par le réel positif $4$, tend vers $+\infty$ : C est vraie.

**Étape 3 — Réfuter D.** Si le numérateur et le dénominateur tendent tous deux vers $0$, on obtient la forme indéterminée $\frac{0}{0}$ : on ne peut pas affirmer que le quotient tend vers $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=8$ et $\lim g=2$, alors $\lim\frac{f}{g}=4$. », la proposition B : « Si $\lim f=3$ et $\lim g=+\infty$, alors $\lim\frac{f}{g}=0$. » et la proposition C : « Si $\lim f=+\infty$ et $\lim g=4$, alors $\lim\frac{f}{g}=+\infty$. ».`,
    r`**Étape 1 — Vérifier que le dénominateur ne tend pas vers $0$.** On a $\lim_{x\to a} f(x)=-12$ et $\lim_{x\to a} g(x)=4$, avec $4\ne 0$.

**Étape 2 — Appliquer la règle du quotient.** La limite du quotient est le quotient des limites : $\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{-12}{4}$.

**Étape 3 — Calculer.** On obtient $\frac{-12}{4}=-3$. Le signe est négatif, ce qui est cohérent avec un numérateur négatif et un dénominateur positif.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=+\infty$ et $\lim g=-2$, qui est un réel strictement négatif.

**Étape 2 — Appliquer la règle du quotient.** Diviser une quantité tendant vers $+\infty$ par un réel strictement négatif donne $-\infty$ : la règle des signes oppose le signe du numérateur et celui du dénominateur.

**Étape 3 — Choisir la proposition.** Le quotient tend vers $-\infty$, ce qui correspond à la proposition D. La valeur $0$ serait obtenue si le numérateur était fini, ce qui n'est pas le cas.

> **Conclusion.** La bonne réponse est la proposition D : « $-\infty$ ».`,
    r`**Étape 1 — Identifier les limites.** On a $\lim_{x\to a} f(x)=0$ et $\lim_{x\to a} g(x)=-5$, avec $-5\ne 0$.

**Étape 2 — Appliquer la règle du quotient.** Le quotient de deux limites finies, avec un dénominateur non nul, vaut $\frac{\lim f}{\lim g}=\frac{0}{-5}$.

**Étape 3 — Calculer.** On obtient $0$. Il ne s'agit pas de la forme indéterminée $\frac{0}{0}$, car le dénominateur tend vers $-5$ et non vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim f=3$, un nombre réel, et $\lim g=+\infty$.

**Étape 2 — Appliquer la règle du quotient.** Lorsque le numérateur tend vers un réel et le dénominateur vers $\pm\infty$, le quotient tend vers $0$. En effet, $g$ devient arbitrairement grand en valeur absolue.

**Étape 3 — Conclure.** On a donc $\lim\frac{f}{g}=0$. Ce n'est pas une forme indéterminée, car le numérateur ne tend pas vers l'infini. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=3$ et $\lim g=+\infty$, alors $\lim\frac{f}{g}=0$.`,
    r`**Étape 1 — Valider A et B.** Si $g$ tend vers $0$ en restant strictement positive au voisinage de $a$, alors $\frac{1}{g}$ devient très grand positif : $\lim\frac{1}{g}=+\infty$. A est vraie. Si $g$ tend vers $0$ en restant strictement négative, alors $\lim\frac{1}{g}=-\infty$ : B est vraie.

**Étape 2 — Valider C.** Si $\lim g=+\infty$, alors $g$ devient arbitrairement grand et son inverse tend vers $0$ : C est vraie.

**Étape 3 — Réfuter D.** Si $g$ tend vers $0$ sans signe constant, par exemple $g(x)=x$ en $0$, alors $\frac{1}{g}$ n'a aucune limite, ni finie ni infinie : il ne tend pas vers $+\infty$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim g=0$ et $g(x)>0$ au voisinage de $a$, alors $\lim\frac{1}{g}=+\infty$. », la proposition B : « Si $\lim g=0$ et $g(x)<0$ au voisinage de $a$, alors $\lim\frac{1}{g}=-\infty$. » et la proposition C : « Si $\lim g=+\infty$, alors $\lim\frac{1}{g}=0$. ».`,
    r`**Étape 1 — Vérifier la limite du dénominateur.** On a $\lim_{x\to a} f(x)=-3$ et $\lim_{x\to a} g(x)=0{,}5$, avec $0{,}5\ne 0$.

**Étape 2 — Appliquer la règle du quotient.** On obtient $\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{-3}{0{,}5}$.

**Étape 3 — Calculer.** Diviser par $0{,}5$ revient à multiplier par $2$, donc $\frac{-3}{0{,}5}=-3\times 2=-6$. Le résultat est bien fini.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
    r`**Étape 1 — Étudier séparément à gauche et à droite.** Quand $x\to 0^+$, $x>0$ et $x\to 0$, donc $\frac{1}{x}\to+\infty$. Quand $x\to 0^-$, $x<0$ et $x\to 0$, donc $\frac{1}{x}\to-\infty$.

**Étape 2 — Comparer les limites à gauche et à droite.** Les deux limites à droite et à gauche sont infinies et de signes opposés : elles ne coïncident pas.

**Étape 3 — Conclure et choisir.** La fonction $x\mapsto\frac{1}{x}$ n'admet donc aucune limite, ni finie ni infinie, en $0$. Cela correspond à la proposition A. Il ne faut pas écrire $\frac{1}{0}=+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « Cette limite n'existe pas, ni finie ni infinie. ».`,
    r`**Étape 1 — Identifier le comportement de $g$.** On a $\lim_{x\to 0^+} g(x)=0$ et $g(x)>0$ pour $x>0$ assez proche de $0$.

**Étape 2 — En déduire celui de l'inverse.** Comme $g(x)$ est un nombre positif qui devient arbitrairement petit, son inverse $\frac{1}{g(x)}$ est positif et devient arbitrairement grand.

**Étape 3 — Conclure.** On a donc $\lim_{x\to 0^+}\frac{1}{g(x)}=+\infty$. Le signe constant de $g$ au voisinage de $a$ est indispensable pour connaître le signe de l'infini. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim_{x\to 0^+} g(x)=0$ et $g(x)>0$ pour $x>0$ assez proche de $0$, alors $\lim_{x\to 0^+}\frac{1}{g(x)}=+\infty$.`,
    r`**Étape 1 — Valider A et B.** $+\infty$ divisé par le réel négatif $-3$ donne $-\infty$ : A est vraie. $-\infty$ divisé par le réel négatif $-3$ donne $+\infty$ : B est vraie.

**Étape 2 — Valider C.** Lorsque le numérateur et le dénominateur tendent tous deux vers $+\infty$, le quotient est sous la forme indéterminée $\frac{\infty}{\infty}$ : C est vraie.

**Étape 3 — Réfuter D.** Si le numérateur et le dénominateur tendent vers $0$, le quotient est sous la forme indéterminée $\frac{0}{0}$ : il ne tend pas nécessairement vers $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim f=+\infty$, $\lim g=-3$ et $\lim\frac{f}{g}=-\infty$ », la proposition B : « $\lim f=-\infty$, $\lim g=-3$ et $\lim\frac{f}{g}=+\infty$ » et la proposition C : « $\lim f=+\infty$, $\lim g=+\infty$ et $\lim\frac{f}{g}$ est indéterminée ».`,
    r`**Étape 1 — Reconnaître la forme.** En $x=2$, le numérateur $x^2-4$ tend vers $0$ et le dénominateur $x-2$ tend vers $0$ : la forme est $\frac{0}{0}$, indéterminée.

**Étape 2 — Factoriser et simplifier.** Pour $x\ne 2$, on a $x^2-4=(x-2)(x+2)$, donc $\frac{x^2-4}{x-2}=x+2$. La simplification est licite car $x\ne 2$ dans la définition de la limite.

**Étape 3 — Passer à la limite.** Quand $x\to 2$, $x+2\to 4$. La limite cherchée vaut donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe de $x$ au voisinage de $0$ à gauche.** Si $x<0$ et $x\to 0^-$, alors $x$ est un nombre négatif arbitrairement petit en valeur absolue.

**Étape 2 — En déduire le signe de l'inverse.** L'inverse d'un nombre négatif très petit est un nombre négatif très grand en valeur absolue : $\frac{1}{x}\to-\infty$.

**Étape 3 — Choisir la proposition.** La limite à gauche vaut $-\infty$, ce qui correspond à la proposition B. À droite, on aurait $+\infty$, d'où l'absence de limite globale en $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Lever la forme indéterminée.** Quand $x\to+\infty$, le numérateur et le dénominateur tendent vers $+\infty$ : la forme est $\frac{\infty}{\infty}$.

**Étape 2 — Factoriser par le terme dominant.** Pour $x\ne 0$, on a $\frac{2x^2+1}{x^2-3}=\frac{x^2\left(2+\frac{1}{x^2}\right)}{x^2\left(1-\frac{3}{x^2}\right)}=\frac{2+\frac{1}{x^2}}{1-\frac{3}{x^2}}$.

**Étape 3 — Passer à la limite.** Comme $\frac{1}{x^2}\to 0$ et $\frac{3}{x^2}\to 0$, le quotient tend vers $\frac{2+0}{1-0}=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to 1$, $(x-1)^2\to 0$ en restant strictement positif, car un carré est positif ou nul et ne s'annule qu'en $x=1$.

**Étape 2 — Appliquer la règle de l'inverse.** Le dénominateur tend vers $0$ en restant positif au voisinage de $1$ (pour $x\ne 1$), donc son inverse tend vers $+\infty$.

**Étape 3 — Choisir la proposition.** On obtient $\lim_{x\to 1}\frac{1}{(x-1)^2}=+\infty$, ce qui correspond à la proposition C. La limite à gauche et la limite à droite sont toutes deux $+\infty$, donc la limite existe bien.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.** Si le numérateur et le dénominateur tendent tous deux vers l'infini, le quotient se présente sous la forme $\frac{\infty}{\infty}$.

**Étape 2 — Expliquer l'indétermination.** Selon le rapport de croissance des deux fonctions, le quotient peut tendre vers $0$, vers $+\infty$, vers $-\infty$ ou vers un réel non nul. Par exemple $\frac{x}{x}\to 1$ et $\frac{x^2}{x}\to+\infty$.

**Étape 3 — Conclure.** Les théorèmes généraux ne permettent pas de décider : la forme $\frac{\infty}{\infty}$ est bien une forme indéterminée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la forme $\frac{\infty}{\infty}$ est une forme indéterminée.`,
    r`**Étape 1 — Valider A.** Avec $\lim f=+\infty$ et $\lim g=-\infty$, le quotient se présente sous la forme $\frac{\infty}{\infty}$ : la limite n'est pas déterminée par les seules données. A est vraie.

**Étape 2 — Valider B par un exemple.** Prenons $f(x)=x^2$ et $g(x)=-x$ quand $x\to+\infty$. Alors $f(x)\to+\infty$, $g(x)\to-\infty$ et $\frac{f(x)}{g(x)}=-x\to-\infty$. B est vraie.

**Étape 3 — Valider C et réfuter D.** Avec $f(x)=x$ et $g(x)=-x^2$, on a $\frac{f(x)}{g(x)}=-\frac{1}{x}\to 0$ : C est vraie. Avec $f(x)=x$ et $g(x)=-x$, le quotient vaut $-1$, et non $-\infty$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La limite de $\frac{f}{g}$ n'est pas déterminée par les seules données. », la proposition B : « On peut avoir $\lim\frac{f}{g}=-\infty$. » et la proposition C : « On peut avoir $\lim\frac{f}{g}=0$. ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $x^2+1\to+\infty$ et $x-2\to+\infty$. Le quotient est donc sous la forme indéterminée $\frac{\infty}{\infty}$.

**Étape 2 — Factoriser par le terme dominant.** Pour $x>2$, on a $\frac{x^2+1}{x-2}=\frac{x^2\left(1+\frac{1}{x^2}\right)}{x\left(1-\frac{2}{x}\right)}=x\times\frac{1+\frac{1}{x^2}}{1-\frac{2}{x}}$.

**Étape 3 — Conclure.** Le quotient entre parenthèses tend vers $\frac{1}{1}=1$, et $x\to+\infty$, donc le produit tend vers $+\infty$. Cela correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
  ],
  "tle-continuite-p3-s3": [
    r`**Étape 1 — Énoncer la règle de la racine carrée.** Si $\lim f=\ell$ avec $\ell>0$, alors $\lim\sqrt{f}=\sqrt{\ell}$.

**Étape 2 — Vérifier l'hypothèse.** Ici $\lim_{x\to a} f(x)=9$, et $9>0$. La fonction racine carrée est donc applicable et la règle s'applique directement.

**Étape 3 — Calculer.** On obtient $\lim_{x\to a}\sqrt{f(x)}=\sqrt{9}=3$, car $3\ge 0$ et $3^2=9$. Aucune forme indéterminée n'apparaît.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier la limite.** On a $\lim_{x\to a} f(x)=+\infty$ : la fonction $f$ prend des valeurs positives arbitrairement grandes.

**Étape 2 — Appliquer la règle.** Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$. En effet, la racine carrée d'un nombre positif très grand est encore un nombre positif très grand.

**Étape 3 — Choisir la proposition.** On a donc $\lim_{x\to a}\sqrt{f(x)}=+\infty$, ce qui correspond à la proposition B. La forme indéterminée n'a pas lieu d'être, car il n'y a ni différence ni quotient de quantités infinies.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Vérifier que la racine est définie.** L'hypothèse $f(x)\ge 0$ au voisinage de $a$ garantit que $\sqrt{f(x)}$ existe pour $x$ assez proche de $a$.

**Étape 2 — Utiliser la caractérisation de la limite.** Soit $\varepsilon>0$. Pour $x$ assez proche de $a$, on a $0\le f(x)<\varepsilon^2$, car $\lim_{x\to a} f(x)=0$.

**Étape 3 — Conclure.** Comme la racine carrée est croissante sur $\mathbb{R}_+$, on en déduit $0\le\sqrt{f(x)}<\sqrt{\varepsilon^2}=\varepsilon$. Donc $\lim_{x\to a}\sqrt{f(x)}=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $f\ge 0$ et $\lim f=0$, alors $\lim\sqrt{f}=0$.`,
    r`**Étape 1 — Valider A.** On a $\lim f=25>0$, donc la règle de la racine carrée donne $\lim\sqrt{f}=\sqrt{25}=5$. A est vraie.

**Étape 2 — Valider B.** Si $\lim f=+\infty$, la règle donne $\lim\sqrt{f}=+\infty$. B est vraie.

**Étape 3 — Examiner C et D.** Pour C, avec $\lim f=4$, on a $\lim f^2=4^2=16$ et non $8$ : C est fausse. Pour D, avec $\lim f=16$, on a $\lim f^2=16^2=256$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=25$, alors $\lim\sqrt{f}=5$. », la proposition B : « Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$. » et la proposition D : « Si $\lim f=16$, alors $\lim f^2=256$. ».`,
    r`**Étape 1 — Énoncer la règle des puissances.** Si $\lim f=\ell\in\mathbb{R}$ et si $n\ge 1$ est un entier, alors $\lim f^n=\ell^n$.

**Étape 2 — Identifier $\ell$ et $n$.** Ici $\ell=\lim_{x\to a} f(x)=2$ et l'exposant vaut $n=3$. On applique donc la règle avec le cube.

**Étape 3 — Calculer.** On obtient $\lim_{x\to a}\bigl(f(x)\bigr)^3=2^3=8$. Il ne faut pas confondre avec $3\times 2=6$ : élever au cube n'est pas multiplier par $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Identifier la limite.** On a $\lim_{x\to a} f(x)=+\infty$ : la fonction $f$ devient arbitrairement grande.

**Étape 2 — Appliquer la règle des puissances.** Si $\lim f=+\infty$ et $n\ge 1$, alors $\lim f^n=+\infty$. Ici l'exposant est $n=3$, qui est bien supérieur ou égal à $1$.

**Étape 3 — Choisir la proposition.** Le cube d'une quantité positive très grande est encore positif et très grand, donc $\lim_{x\to a}\bigl(f(x)\bigr)^3=+\infty$. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Énoncer la règle des puissances.** Si $\lim f=\ell$ est un nombre réel et si $n\ge 1$, alors $\lim f^n=\ell^n$.

**Étape 2 — Remplacer par les données.** Ici $\ell=-3$ et $n=2$. La règle s'applique car $\ell$ est un nombre réel, sans condition de signe.

**Étape 3 — Calculer.** On obtient $\lim_{x\to a}\bigl(f(x)\bigr)^2=(-3)^2=9$. Le carré d'un nombre négatif est positif, ce qui est cohérent avec le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Énoncer la règle.** Pour tout réel $\ell$ et tout entier $n\ge 1$, si $\lim f=\ell$, alors $\lim f^n=\ell^n$. Cette règle vaut aussi lorsque $\ell$ est négatif.

**Étape 2 — Appliquer avec $\ell=-2$ et $n=3$.** On a $\lim_{x\to a} f(x)=-2$, donc $\lim_{x\to a}\bigl(f(x)\bigr)^3=(-2)^3$.

**Étape 3 — Calculer.** Un cube impair conserve le signe : $(-2)^3=(-2)\times(-2)\times(-2)=-8$. L'affirmation proposée est donc vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim f=-2$, alors $\lim f^3=-8$.`,
    r`**Étape 1 — Valider A.** Avec $\lim f=5$, la règle des puissances donne $\lim f^2=5^2=25$. A est vraie.

**Étape 2 — Valider B et C.** Si $\lim f=+\infty$, alors $\lim f^2=+\infty$ : B est vraie. Avec $\lim f=-1$, on a $\lim f^3=(-1)^3=-1$ : C est vraie.

**Étape 3 — Réfuter D.** Avec $\lim f=0$, la règle donne $\lim f^2=0^2=0$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=5$, alors $\lim f^2=25$. », la proposition B : « Si $\lim f=+\infty$, alors $\lim f^2=+\infty$. » et la proposition C : « Si $\lim f=-1$, alors $\lim f^3=-1$. ».`,
    r`**Étape 1 — Énoncer la règle du cube.** Si $\lim f=\ell\in\mathbb{R}$, alors $\lim f^3=\ell^3$.

**Étape 2 — Remplacer par la limite donnée.** On sait que $\lim_{x\to a} f(x)=-4$. On applique la règle avec $\ell=-4$ et $n=3$.

**Étape 3 — Calculer.** On a $(-4)^3=(-4)\times(-4)\times(-4)=16\times(-4)=-64$. Le signe négatif est cohérent car le cube est une puissance impaire.

> **Conclusion.** La valeur cherchée est $\boxed{-64}$.`,
    r`**Étape 1 — Vérifier l'hypothèse.** On a $\lim_{x\to a} f(x)=16$, qui est un réel strictement positif, et $f(x)\ge 0$ pour que la racine soit définie.

**Étape 2 — Appliquer la règle de la racine.** Si $\lim f=\ell>0$, alors $\lim\sqrt{f}=\sqrt{\ell}$. On obtient donc $\lim_{x\to a}\sqrt{f(x)}=\sqrt{16}$.

**Étape 3 — Calculer.** Comme $4>0$ et $4^2=16$, on a $\sqrt{16}=4$. La proposition qui correspond est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Identifier la limite.** On a $\lim_{x\to+\infty} f(x)=+\infty$ : les valeurs de $f$ deviennent positives et arbitrairement grandes.

**Étape 2 — Appliquer la règle de la racine carrée.** Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$. Cette règle reste valable lorsque la limite est prise en $+\infty$, comme ici.

**Étape 3 — Conclure.** En effet, pour tout réel $M>0$, il suffit que $f(x)>M^2$ pour obtenir $\sqrt{f(x)}>M$. Ainsi $\lim_{x\to+\infty}\sqrt{f(x)}=+\infty$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $\lim_{x\to+\infty} f(x)=+\infty$, alors $\lim_{x\to+\infty}\sqrt{f(x)}=+\infty$.`,
    r`**Étape 1 — Valider A.** On a $\lim f=9>0$, donc $\lim\sqrt{f}=\sqrt{9}=3$ : A est vraie.

**Étape 2 — Valider B et C.** Si $f\ge 0$ et $\lim f=0$, la règle de la racine carrée donne $\lim\sqrt{f}=0$ : B est vraie. Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$ : C est vraie.

**Étape 3 — Réfuter D.** Si $\lim f=-4$, la fonction $\sqrt{f}$ n'est pas définie au voisinage de $a$, et une racine carrée n'est jamais strictement négative. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=9$, alors $\lim\sqrt{f}=3$. », la proposition B : « Si $f\ge 0$ et $\lim f=0$, alors $\lim\sqrt{f}=0$. » et la proposition C : « Si $\lim f=+\infty$, alors $\lim\sqrt{f}=+\infty$. ».`,
    r`**Étape 1 — Vérifier que la limite est strictement positive.** On a $\lim_{x\to a} f(x)=81$, et $81>0$. De plus $f(x)\ge 0$ au voisinage de $a$ assure la définition de la racine.

**Étape 2 — Appliquer la règle.** Si $\lim f=\ell>0$, alors $\lim\sqrt{f}=\sqrt{\ell}$. On obtient donc $\lim_{x\to a}\sqrt{f(x)}=\sqrt{81}$.

**Étape 3 — Calculer.** On a $9^2=81$ et $9\ge 0$, donc $\sqrt{81}=9$. Le résultat est un nombre fini.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Énoncer la règle de la puissance quatrième.** Pour tout réel $\ell$ et tout entier $n\ge 1$, si $\lim f=\ell$, alors $\lim f^n=\ell^n$. Ici $n=4$.

**Étape 2 — Appliquer la règle.** On sait que $\lim_{x\to a} f(x)=-2$. Donc $\lim_{x\to a}\bigl(f(x)\bigr)^4=(-2)^4$.

**Étape 3 — Calculer.** Une puissance paire rend le résultat positif : $(-2)^4=(-2)^2\times(-2)^2=4\times 4=16$. Le signe négatif de la limite disparaît.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Lever la forme indéterminée dans la racine.** Quand $x\to+\infty$, le quotient $\frac{4x^2+1}{x^2+3}$ est sous la forme $\frac{\infty}{\infty}$. Pour $x\ne 0$, on factorise par $x^2$ : $\frac{4x^2+1}{x^2+3}=\frac{4+\frac{1}{x^2}}{1+\frac{3}{x^2}}$.

**Étape 2 — Passer à la limite sous la racine.** Comme $\frac{1}{x^2}\to 0$ et $\frac{3}{x^2}\to 0$, le quotient tend vers $\frac{4+0}{1+0}=4$.

**Étape 3 — Appliquer la racine carrée.** La limite $4$ est strictement positive, donc $\lim_{x\to+\infty}\sqrt{\frac{4x^2+1}{x^2+3}}=\sqrt{4}=2$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Rappeler la règle des puissances.** Si $\lim_{x\to a} f(x)=\ell\in\mathbb{R}$, alors pour tout entier $n\ge 1$, $\lim_{x\to a}\bigl(f(x)\bigr)^n=\ell^n$.

**Étape 2 — Appliquer avec les données.** Ici $\ell=2$ et $n=4$. On obtient donc $\lim_{x\to a}\bigl(f(x)\bigr)^4=2^4=16$.

**Étape 3 — Comparer à l'affirmation.** L'énoncé propose $8$, qui vaut $2^3$ et non $2^4$. La valeur correcte est $16$, donc l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : si $\lim f=2$, alors $\lim f^4=16$, et non $8$.`,
    r`**Étape 1 — Valider A.** Si $\lim_{x\to+\infty} x^2=+\infty$, alors la fonction $x^2+1$ tend vers $+\infty$. Par la règle de la racine carrée, $\lim_{x\to+\infty}\sqrt{x^2+1}=+\infty$. A est vraie.

**Étape 2 — Valider B et D.** La fonction $x$ tend vers $+\infty$, donc $\sqrt{x}\to+\infty$ : B est vraie. De même, $x^2\to+\infty$ par la règle des puissances : D est vraie.

**Étape 3 — Réfuter C.** Pour $x>0$, $\frac{x+1}{x}=1+\frac{1}{x}\to 1$, donc $\sqrt{\frac{x+1}{x}}\to\sqrt{1}=1$, et non $+\infty$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\sqrt{x^2+1}=+\infty$ », la proposition B : « $\lim_{x\to+\infty}\sqrt{x}=+\infty$ » et la proposition D : « $\lim_{x\to+\infty} x^2=+\infty$ ».`,
    r`**Étape 1 — Calculer la limite sous la racine.** Quand $x\to+\infty$, le quotient $\frac{9x^2+2}{x^2-1}$ est de la forme $\frac{\infty}{\infty}$. Pour $x\ne 0$, on écrit $\frac{9x^2+2}{x^2-1}=\frac{9+\frac{2}{x^2}}{1-\frac{1}{x^2}}$.

**Étape 2 — Conclure pour le quotient.** Comme $\frac{2}{x^2}\to 0$ et $\frac{1}{x^2}\to 0$, le quotient tend vers $\frac{9+0}{1-0}=9$.

**Étape 3 — Appliquer la racine carrée.** La limite $9$ est strictement positive, donc $\lim_{x\to+\infty}\sqrt{\frac{9x^2+2}{x^2-1}}=\sqrt{9}=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.** Quand $x\to+\infty$, $\sqrt{x^2+x}\to+\infty$ et $x\to+\infty$ : la différence est de la forme $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x>0$, on a $\sqrt{x^2+x}-x=\frac{\left(\sqrt{x^2+x}-x\right)\left(\sqrt{x^2+x}+x\right)}{\sqrt{x^2+x}+x}=\frac{x^2+x-x^2}{\sqrt{x^2+x}+x}=\frac{x}{\sqrt{x^2+x}+x}$.

**Étape 3 — Factoriser par $x$ et conclure.** Pour $x>0$, $\sqrt{x^2+x}=x\sqrt{1+\frac{1}{x}}$, donc l'expression vaut $\frac{1}{\sqrt{1+\frac{1}{x}}+1}$. Comme $\frac{1}{x}\to 0$, elle tend vers $\frac{1}{\sqrt{1}+1}=\frac{1}{2}$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}$ ».`,
  ],
  "tle-continuite-p3-s4": [
    r`**Étape 1 — Identifier $b$ et la limite de $g$ en $b$.** On a $\lim_{x\to a} f(x)=3$, donc $b=3$ est un réel. De plus $\lim_{y\to b} g(y)=-2$, et $g$ est continue en $b$.

**Étape 2 — Appliquer le théorème de composition.** Lorsque $b$ est réel et que $g$ est continue en $b$, on peut composer les limites : $\lim_{x\to a} g(f(x))=\lim_{y\to b} g(y)=-2$.

**Étape 3 — Conclure.** La condition de continuité étant vérifiée, aucune précaution supplémentaire n'est nécessaire. Le résultat est $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier les données.** On a $\lim_{x\to 1} f(x)=1$, donc $b=1$. La fonction $g$ est continue en $1$ et $\lim_{y\to 1} g(y)=4$.

**Étape 2 — Appliquer le théorème de composition.** La continuité de $g$ en $b$ permet d'écrire $\lim_{x\to 1} g(f(x))=g(1)=\lim_{y\to 1} g(y)=4$.

**Étape 3 — Choisir la proposition.** Le résultat $4$ correspond à la proposition C. La valeur $1$ est seulement la limite de $f$, et aucune forme indéterminée n'apparaît.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Rappeler le théorème de composition.** Si $\lim_{x\to a} f(x)=b$ et $\lim_{y\to b} g(y)=c$ avec $b$ réel, et si $g$ est continue en $b$, alors $c=g(b)$ et $\lim_{x\to a} g(f(x))=c$.

**Étape 2 — Vérifier les hypothèses.** L'énoncé donne exactement $\lim_{x\to a} f(x)=b$, $\lim_{y\to b} g(y)=c$ et la continuité de $g$ en $b$. La première condition supplémentaire du théorème est donc satisfaite.

**Étape 3 — Conclure.** On peut composer les limites et obtenir $\lim_{x\to a} g(f(x))=c$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=c$.`,
    r`**Étape 1 — Valider A et D.** Si $g$ est continue en $b$ et $\lim f=b$, le théorème de composition donne $\lim g(f(x))=g(b)$ : A est vraie. La formulation D est la même règle, avec $\lim_{y\to b} g(y)=g(b)$ : D est vraie.

**Étape 2 — Valider B.** Si $f(x)\ne b$ au voisinage de $a$, alors $g(f(x))$ évalue $g$ en des points autres que $b$ qui tendent vers $b$, donc $\lim g(f(x))=\lim_{y\to b} g(y)$ : B est vraie.

**Étape 3 — Réfuter C.** Sans condition, le théorème est faux. Avec $f(x)=0$, $g(0)=0$ et $g(y)=1$ pour $y\ne 0$, on a $\lim_{y\to 0} g(y)=1$ mais $g(f(x))=0$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$ lorsque $\lim_{x\to a} f(x)=b$. », la proposition B : « Si $f(x)\ne b$ pour tout $x$ assez proche de $a$, alors $\lim_{x\to a} g(f(x))=\lim_{y\to b} g(y)$. » et la proposition D : « Si $g$ est continue en $b$ et $\lim_{y\to b} g(y)=g(b)$, alors $\lim g(f(x))=g(b)$. ».`,
    r`**Étape 1 — Identifier la fonction extérieure.** Ici $g(y)=5y-1$ est une fonction affine, donc continue sur $\mathbb{R}$, en particulier en $b=2$ qui est un nombre réel.

**Étape 2 — Appliquer le théorème de composition.** Comme $\lim_{x\to a} f(x)=2$ et que $g$ est continue en $2$, la première condition du théorème est satisfaite : on peut écrire $\lim_{x\to a} g(f(x))=g(2)$.

**Étape 3 — Calculer.** On obtient $g(2)=5\times 2-1=10-1=9$. Le résultat est bien fini et aucune forme indéterminée n'apparaît dans ce calcul.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Repérer la difficulté.** La fonction $g$ n'est pas continue en $2$, donc le passage par $g(b)$ est interdit. En revanche, l'énoncé précise que $f(x)\ne 2$ pour tout $x\ne a$.

**Étape 2 — Appliquer la seconde condition du théorème.** Pour $x$ assez proche de $a$ avec $x\ne a$, $f(x)$ est dans le domaine de $g$, différent de $2$, et tend vers $2$. Donc $g(f(x))$ tend vers $\lim_{y\to 2} g(y)=-5$.

**Étape 3 — Choisir la proposition.** La valeur de $g(2)$ n'intervient pas puisque $f$ n'atteint pas $2$. La limite vaut $-5$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-5$ ».`,
    r`**Étape 1 — Identifier les limites.** On a $\lim_{x\to a} f(x)=+\infty$ et $\lim_{y\to+\infty} g(y)=-3$.

**Étape 2 — Appliquer le théorème de composition.** Ici $b=+\infty$. Pour $x$ assez proche de $a$, $f(x)$ est un nombre réel arbitrairement grand, donc $g(f(x))$ prend des valeurs de $g(y)$ pour $y\to+\infty$ et tend vers $-3$.

**Étape 3 — Conclure.** La condition $f(x)\ne b$ est automatiquement vérifiée lorsque $b=+\infty$, car $f(x)$ est finie pour $x$ réel. La limite cherchée est $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier si les hypothèses suffisent.** Les seules données $\lim_{x\to a} f(x)=b$ et $\lim_{y\to b} g(y)=c$ ne suffisent pas : il faut que $g$ soit continue en $b$ ou que $f(x)\ne b$ au voisinage de $a$.

**Étape 2 — Construire un contre-exemple.** Posons $f(x)=0$ pour tout $x$, $g(0)=0$ et $g(y)=1$ pour $y\ne 0$. Alors $\lim_{y\to 0} g(y)=1$, mais $g(f(x))=g(0)=0$ pour tout $x$.

**Étape 3 — Conclure.** La limite de $g(f(x))$ vaut $0$ et non $1$ : l'affirmation sans condition est fausse.

> **Conclusion.** La réponse est « faux » : la composition des limites exige une condition supplémentaire (continuité de $g$ en $b$ ou $f(x)\ne b$ au voisinage de $a$).`,
    r`**Étape 1 — Réfuter A.** Avec $f(x)=0$ pour tout $x$, $g(0)=0$ et $g(y)=1$ pour $y\ne 0$, on a $\lim_{y\to 0} g(y)=1$ mais $g(f(x))=0$. A est fausse.

**Étape 2 — Valider B et C.** Le théorème de composition donne $\lim g(f(x))=g(b)$ lorsque $g$ est continue en $b$ : B est vraie. Si $f(x)\ne b$ au voisinage de $a$, alors $\lim g(f(x))=\lim_{y\to b} g(y)$ : C est vraie.

**Étape 3 — Valider D.** Lorsque $g$ n'est pas continue en $b$, la continuité ne permet pas de conclure, mais la condition $f(x)\ne b$ au voisinage de $a$ est justement l'autre hypothèse du théorème : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $\lim_{x\to a} f(x)=b$ avec $b$ réel et $g$ continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$. », la proposition C : « Si $\lim_{x\to a} f(x)=b$ et $f(x)\ne b$ pour tout $x$ assez proche de $a$, alors $\lim_{x\to a} g(f(x))=\lim_{y\to b} g(y)$. » et la proposition D : « Lorsque $g$ n'est pas continue en $b$, la condition $f(x)\ne b$ au voisinage de $a$ permet d'appliquer le théorème. ».`,
    r`**Étape 1 — Identifier la fonction extérieure.** La fonction $g(y)=y^2+1$ est une fonction polynôme, donc continue sur $\mathbb{R}$, en particulier en $b=3$ qui est un nombre réel.

**Étape 2 — Appliquer le théorème de composition.** Puisque $\lim_{x\to a} f(x)=3$ et que $g$ est continue en $3$, on a $\lim_{x\to a} g(f(x))=g(3)$. Aucune condition sur les valeurs prises par $f$ n'est nécessaire ici.

**Étape 3 — Calculer.** On obtient $g(3)=3^2+1=9+1=10$. La limite est bien un nombre fini.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Calculer la composée.** Pour tout $x$, $f(x)=0$, donc $g(f(x))=g(0)=0$.

**Étape 2 — Passer à la limite.** La fonction $x\mapsto g(f(x))$ est constante égale à $0$ sur $\mathbb{R}$, donc $\lim_{x\to a} g(f(x))=0$.

**Étape 3 — Expliquer l'écart avec $\lim_{y\to 0} g(y)$.** Pour $y\ne 0$, $g(y)=1$, donc $\lim_{y\to 0} g(y)=1$. Mais $f$ vaut constamment $b=0$ et $g$ n'est pas continue en $0$ : le théorème ne s'applique pas. La limite est $0$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Construire un contre-exemple.** Choisissons $g(0)=0$ et $g(y)=1$ pour $y\ne 0$. Alors pour $y\to 0$ avec $y\ne 0$, $g(y)=1$, donc $\lim_{y\to 0} g(y)=1$.

**Étape 2 — Calculer la composée.** Comme $f(x)=0$ pour tout $x$, on a $g(f(x))=g(0)=0$ pour tout $x$, donc $\lim_{x\to a} g(f(x))=0$.

**Étape 3 — Conclure.** On obtient $0\ne 1$. La condition $f(x)\ne 0$ au voisinage de $a$ n'est pas vérifiée et $g$ n'est pas continue en $0$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : si $f$ est constamment égale à $0$ et si $g$ n'est pas continue en $0$, alors $\lim g(f(x))=g(0)$ peut différer de $\lim_{y\to 0} g(y)$.`,
    r`**Étape 1 — Valider A.** Avec $\lim f=2$ et $g(y)=y^3$ continue en $2$, on a $\lim g(f(x))=g(2)=2^3=8$. A est vraie.

**Étape 2 — Valider B et C.** Si $\lim f=+\infty$ et $\lim_{y\to+\infty} g(y)=5$, alors $\lim g(f(x))=5$ : B est vraie. La fonction valeur absolue est continue en $0$, donc avec $\lim f=0$, $\lim g(f(x))=|0|=0$ : C est vraie.

**Étape 3 — Réfuter D.** Ici $\lim_{y\to 1} g(y)=0$, car $g(y)=0$ pour $y\ne 1$, tandis que $g(1)=9$. Si $f$ prend la valeur $1$ au voisinage de $a$, alors $g(f(x))=9$ ; sinon $g(f(x))=0$. On ne peut pas garantir la limite $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=2$ et $g(y)=y^3$, alors $\lim g(f(x))=8$. », la proposition B : « Si $\lim f=+\infty$ et $\lim_{y\to+\infty} g(y)=5$, alors $\lim g(f(x))=5$. » et la proposition C : « Si $\lim f=0$ et $g(y)=|y|$, alors $\lim g(f(x))=0$. ».`,
    r`**Étape 1 — Identifier la fonction extérieure.** La fonction $g(y)=\sqrt{y}$ est continue sur $\mathbb{R}_+$, en particulier en $4$.

**Étape 2 — Appliquer le théorème de composition.** On a $\lim_{x\to a} f(x)=4$ et $f(x)\ge 0$ au voisinage de $a$, donc $g(f(x))$ est bien défini et $\lim_{x\to a} g(f(x))=\sqrt{4}$.

**Étape 3 — Calculer.** Comme $4>0$, $\sqrt{4}=2$. La limite cherchée vaut $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier les limites.** On a $\lim_{x\to+\infty} f(x)=+\infty$, donc $b=+\infty$, et $\lim_{y\to+\infty} g(y)=\lim_{y\to+\infty}\frac{1}{y}=0$.

**Étape 2 — Appliquer le théorème de composition.** Quand $x\to+\infty$, $f(x)$ est un réel positif arbitrairement grand, et l'inverse d'un nombre très grand tend vers $0$. Donc $\lim_{x\to+\infty} g(f(x))=0$.

**Étape 3 — Conclure.** On a bien $\lim_{x\to+\infty}\frac{1}{f(x)}=0$. La valeur $0$ n'est pas une forme indéterminée ici, car le numérateur est constant.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la limite sous la racine.** Quand $x\to+\infty$, le quotient $\frac{x+1}{x-1}$ est sous la forme $\frac{\infty}{\infty}$. Pour $x\ne 0$, on factorise par $x$ : $\frac{x+1}{x-1}=\frac{1+\frac{1}{x}}{1-\frac{1}{x}}$.

**Étape 2 — Conclure pour le quotient.** Comme $\frac{1}{x}\to 0$, le quotient tend vers $\frac{1+0}{1-0}=1$.

**Étape 3 — Appliquer la racine carrée.** La fonction racine carrée est continue en $1$, donc $\lim_{x\to+\infty}\sqrt{\frac{x+1}{x-1}}=\sqrt{1}=1$. Cela correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Rappeler le théorème de composition.** Si $\lim_{x\to a} f(x)=b$ avec $b$ réel et si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$.

**Étape 2 — Vérifier les hypothèses.** L'énoncé donne $\lim_{x\to a} f(x)=b$ et la continuité de $g$ en $b$ : la première condition supplémentaire du théorème est satisfaite.

**Étape 3 — Conclure.** La continuité de $g$ en $b$ signifie que $\lim_{y\to b} g(y)=g(b)$, donc la composée tend vers $g(b)$. L'affirmation est vraie, sans avoir besoin de supposer $f(x)\ne b$.

> **Conclusion.** La réponse est « vrai » : si $\lim_{x\to a} f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a} g(f(x))=g(b)$.`,
    r`**Étape 1 — Valider A et B.** Si $\lim f=0$, alors $|f(x)|\to 0$ et $\sqrt{|f(x)|}\to 0$ par continuité de la racine carrée en $0$ : A est vraie. Avec $\lim f=4$ et $f\ge 0$, $\sqrt{f(x)}\to\sqrt{4}=2$ : B est vraie.

**Étape 2 — Valider C.** La fonction valeur absolue est continue sur $\mathbb{R}$. Si $\lim f=-2$, alors $\lim |f(x)|=|-2|=2$ : C est vraie.

**Étape 3 — Réfuter D.** Si $\lim f=1$, alors $\lim |f(x)|=|1|=1$, et non $-1$. De plus, une valeur absolue n'est jamais négative. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=0$, alors $\lim \sqrt{|f(x)|}=0$. », la proposition B : « Si $\lim f=4$ avec $f\ge 0$, alors $\lim \sqrt{f(x)}=2$. » et la proposition C : « Si $\lim f=-2$, alors $\lim |f(x)|=2$. ».`,
    r`**Étape 1 — Identifier la fonction extérieure.** La fonction $g(y)=\frac{y^2+3y+2}{y+1}$ est une fraction rationnelle. En $y=2$, le dénominateur vaut $2+1=3\ne 0$, donc $g$ est définie et continue en $2$.

**Étape 2 — Appliquer le théorème de composition.** Puisque $\lim_{x\to a} f(x)=2$, on a $\lim_{x\to a} g(f(x))=g(2)$.

**Étape 3 — Calculer.** On obtient $g(2)=\frac{2^2+3\times 2+2}{2+1}=\frac{4+6+2}{3}=\frac{12}{3}=4$. (Pour $y\ne -1$, on peut aussi simplifier $g(y)=y+2$.)

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Repérer la forme indéterminée éventuelle.** On a $\lim_{y\to 1} g(y)=2$, car $g(y)=2$ pour $y\ne 1$, tandis que $g(1)=5$. La fonction $g$ n'est pas continue en $1$, et $f(x)$ peut valoir $1$ arbitrairement près de $a$.

**Étape 2 — Envisager deux comportements.** Si $f(x)\ne 1$ au voisinage de $a$, alors $g(f(x))=2$ et la limite vaut $2$. Si $f(x)=1$ pour tout $x$ assez proche de $a$, alors $g(f(x))=5$ et la limite vaut $5$. Si $f$ reprend la valeur $1$ sur une suite tendant vers $a$ tout en prenant d'autres valeurs ailleurs, $g(f(x))$ n'a pas de limite.

**Étape 3 — Conclure.** Les données ne permettent donc pas de déterminer la limite de $g(f(x))$. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « On ne peut pas conclure sans précision sur les valeurs de $f$ ».`,
  ],
  "tle-continuite-p3-s5": [
    r`**Étape 1 — Rappeler la liste des formes indéterminées.** Les quatre formes indéterminées sont $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$ (plus généralement $\infty-\infty$).

**Étape 2 — Examiner chaque proposition.** Les formes des propositions A, B et D appartiennent à cette liste : elles sont indéterminées. En revanche, $\frac{\infty}{0}$ n'en fait pas partie : si le numérateur tend vers l'infini et le dénominateur vers $0$, le quotient tend vers l'infini, le signe étant donné par la règle des signes.

**Étape 3 — Choisir la proposition.** La seule forme qui n'est pas indéterminée est donc $\frac{\infty}{0}$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\infty}{0}$ ».`,
    r`**Étape 1 — Définir la forme.** On rencontre la forme $\frac{\infty}{\infty}$ lorsque le numérateur et le dénominateur tendent tous les deux vers l'infini (en valeur absolue).

**Étape 2 — Montrer que le quotient n'est pas fixé.** Selon la vitesse de croissance des deux fonctions, le quotient peut avoir n'importe quelle limite : $\frac{x}{x}\to 1$, $\frac{x^2}{x}\to+\infty$ et $\frac{x}{x^2}\to 0$ quand $x\to+\infty$.

**Étape 3 — Conclure.** Les théorèmes généraux sur les quotients ne permettent donc pas de conclure directement : $\frac{\infty}{\infty}$ est bien une forme indéterminée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\frac{\infty}{\infty}$ est une forme indéterminée.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, le numérateur $2x+1$ tend vers $+\infty$ et le dénominateur $x$ tend vers $+\infty$ : le quotient est sous la forme $\frac{\infty}{\infty}$.

**Étape 2 — Lever l'indétermination par factorisation.** Pour $x>0$, on factorise par $x$ : $\frac{2x+1}{x}=\frac{x\left(2+\frac{1}{x}\right)}{x}=2+\frac{1}{x}$.

**Étape 3 — Passer à la limite.** Comme $\frac{1}{x}\to 0$ quand $x\to+\infty$, on obtient $2+0=2$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Valider A, B et C.** Les formes $\frac{0}{0}$, $0\times\infty$ et $+\infty-\infty$ font partie des quatre formes indéterminées : A, B et C sont vraies.

**Étape 2 — Réfuter D.** La forme $\frac{+\infty}{0}$ n'est pas indéterminée : un numérateur tendant vers $+\infty$ divisé par un dénominateur tendant vers $0$ donne $+\infty$ (ou $-\infty$ selon le signe du dénominateur). La règle des signes permet de conclure.

**Étape 3 — Conclure.** Seules A, B et C sont donc des formes indéterminées.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{0}{0}$ », la proposition B : « $0\times\infty$ » et la proposition C : « $+\infty-\infty$ ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $3x+2\to+\infty$ et $x+1\to+\infty$. Le quotient est donc sous la forme indéterminée $\frac{\infty}{\infty}$.

**Étape 2 — Factoriser par le terme dominant.** Pour $x>0$, on écrit $\frac{3x+2}{x+1}=\frac{x\left(3+\frac{2}{x}\right)}{x\left(1+\frac{1}{x}\right)}=\frac{3+\frac{2}{x}}{1+\frac{1}{x}}$.

**Étape 3 — Passer à la limite.** Comme $\frac{2}{x}\to 0$ et $\frac{1}{x}\to 0$, le quotient tend vers $\frac{3+0}{1+0}=3$. Le dénominateur tend vers $1\ne 0$, donc la règle du quotient s'applique.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $x^2\to+\infty$ et $-x\to-\infty$. La somme est donc sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Factoriser par le terme dominant.** Pour $x>0$, on met $x^2$ en facteur : $x^2-x=x^2\left(1-\frac{1}{x}\right)$. Or $\frac{1}{x}\to 0$, donc la parenthèse tend vers $1$.

**Étape 3 — Conclure.** Le produit d'une quantité tendant vers $+\infty$ par une quantité tendant vers $1$ tend vers $+\infty$. La limite vaut donc $+\infty$, ce qui correspond à la proposition D. La forme était indéterminée, mais la factorisation l'a levée.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.** Le produit $0\times\infty$ apparaît quand l'un des facteurs tend vers $0$ et l'autre vers l'infini. Les théorèmes généraux sur les produits ne permettent pas de conclure.

**Étape 2 — Donner un exemple.** Quand $x\to+\infty$, posons $f(x)=\frac{1}{x}$ et $g(x)=x$. Alors $f(x)\to 0$ et $g(x)\to+\infty$, mais $f(x)g(x)=1$ pour tout $x>0$, donc le produit tend vers $1$, et non vers $0$.

**Étape 3 — Conclure.** Avec $g(x)=x^2$, le produit vaudrait $x\to+\infty$. La valeur $0$ n'est donc pas toujours obtenue : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $0\times\infty$ est une forme indéterminée, et non une égalité égale à $0$.`,
    r`**Étape 1 — Identifier la forme.** En $x=3$, le numérateur $x^2-9$ tend vers $9-9=0$ et le dénominateur $x-3$ tend vers $0$. Le quotient est donc sous la forme indéterminée $\frac{0}{0}$.

**Étape 2 — Factoriser par la racine connue.** Pour $x\ne 3$, on a $x^2-9=(x-3)(x+3)$, donc $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3$. La simplification est licite car $x\ne 3$ dans la définition de la limite.

**Étape 3 — Passer à la limite.** Quand $x\to 3$, $x+3\to 3+3=6$. La limite cherchée vaut donc $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Réfuter A.** L'écriture $\frac{\infty}{\infty}=1$ est fausse : avec $x\to+\infty$, $\frac{x^2}{x}=x\to+\infty$ et $\frac{x}{x^2}=\frac{1}{x}\to 0$. Le quotient de deux quantités infinies n'est pas toujours égal à $1$. A est fausse.

**Étape 2 — Valider B et C.** La forme $\frac{\infty}{0}$ n'est pas indéterminée, le quotient tend vers l'infini selon la règle des signes : B est vraie. Une forme indéterminée signale que les théorèmes généraux ne permettent pas de conclure directement : C est vraie.

**Étape 3 — Valider D.** Factoriser par le terme dominant est une technique de lever d'indétermination, par exemple pour $x^2-x=x^2\left(1-\frac{1}{x}\right)$ en $+\infty$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\frac{\infty}{0}$ n'est pas une forme indéterminée. », la proposition C : « Une forme indéterminée signifie que les théorèmes généraux ne permettent pas de conclure directement. » et la proposition D : « Pour lever une forme indéterminée, on peut factoriser par le terme dominant. ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $\sqrt{x^2+4x}\to+\infty$ et $x\to+\infty$. La différence est donc sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x>0$, on écrit $\sqrt{x^2+4x}-x=\frac{\left(\sqrt{x^2+4x}-x\right)\left(\sqrt{x^2+4x}+x\right)}{\sqrt{x^2+4x}+x}=\frac{x^2+4x-x^2}{\sqrt{x^2+4x}+x}=\frac{4x}{\sqrt{x^2+4x}+x}$.

**Étape 3 — Factoriser par $x$ et conclure.** Pour $x>0$, $\sqrt{x^2+4x}=x\sqrt{1+\frac{4}{x}}$, donc l'expression vaut $\frac{4}{\sqrt{1+\frac{4}{x}}+1}$. Comme $\frac{4}{x}\to 0$, elle tend vers $\frac{4}{1+1}=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to 0$, $\sqrt{1+x}-1\to\sqrt{1}-1=0$ et $x\to 0$. Le quotient est sous la forme indéterminée $\frac{0}{0}$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x\ne 0$ et $1+x\ge 0$, on a $\frac{\sqrt{1+x}-1}{x}=\frac{\left(\sqrt{1+x}-1\right)\left(\sqrt{1+x}+1\right)}{x\left(\sqrt{1+x}+1\right)}=\frac{1+x-1}{x\left(\sqrt{1+x}+1\right)}=\frac{x}{x\left(\sqrt{1+x}+1\right)}=\frac{1}{\sqrt{1+x}+1}$.

**Étape 3 — Passer à la limite.** Quand $x\to 0$, $\sqrt{1+x}+1\to 2$, donc le quotient tend vers $\frac{1}{2}$. Cela correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Rappeler les quatre formes indéterminées.** Ce sont $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$ (ou $\infty-\infty$).

**Étape 2 — Examiner $\frac{\infty}{0}$.** Cette forme n'appartient pas à la liste. Si le numérateur tend vers l'infini et le dénominateur vers $0$, le quotient tend vers l'infini : par exemple $\frac{1}{x^2}\to+\infty$ quand $x\to 0$. Le signe est donné par la règle des signes.

**Étape 3 — Conclure.** La forme $\frac{\infty}{0}$ est donc déterminée, et non indéterminée. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $\frac{\infty}{0}$ n'est pas une forme indéterminée.`,
    r`**Étape 1 — Valider A.** Quand $x\to+\infty$, $x^3\to+\infty$ et $-x^2\to-\infty$ : la somme $x^3-x^2$ est bien de la forme $+\infty-\infty$. A est vraie.

**Étape 2 — Valider B et D.** Quand $x\to+\infty$, $x+1\to+\infty$ et $x^2+1\to+\infty$ : le quotient est de la forme $\frac{\infty}{\infty}$. B est vraie. En $x=1$, $x^2-1\to 0$ et $x-1\to 0$ : le quotient est de la forme $\frac{0}{0}$. D est vraie.

**Étape 3 — Réfuter C.** Quand $x\to 0$, $x\to 0$ et $\sqrt{x+1}\to 1$. Le produit tend vers $0\times 1=0$ : la limite est déterminée, donc il n'y a pas de forme indéterminée. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^3-x^2$ en $+\infty$ donne la forme indéterminée $+\infty-\infty$. », la proposition B : « $\frac{x+1}{x^2+1}$ en $+\infty$ donne la forme indéterminée $\frac{\infty}{\infty}$. » et la proposition D : « $\frac{x^2-1}{x-1}$ en $1$ donne la forme indéterminée $\frac{0}{0}$. ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $\sqrt{4x^2+20x}\to+\infty$ et $2x\to+\infty$. La différence est sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x>0$, on a $\sqrt{4x^2+20x}-2x=\frac{\left(\sqrt{4x^2+20x}-2x\right)\left(\sqrt{4x^2+20x}+2x\right)}{\sqrt{4x^2+20x}+2x}=\frac{4x^2+20x-4x^2}{\sqrt{4x^2+20x}+2x}=\frac{20x}{\sqrt{4x^2+20x}+2x}$.

**Étape 3 — Factoriser par $x$ et conclure.** Pour $x>0$, $\sqrt{4x^2+20x}=x\sqrt{4+\frac{20}{x}}$, donc l'expression vaut $\frac{20}{\sqrt{4+\frac{20}{x}}+2}$. Comme $\frac{20}{x}\to 0$, elle tend vers $\frac{20}{\sqrt{4}+2}=\frac{20}{4}=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Identifier la forme.** En $x=2$, le numérateur $x^3-8$ tend vers $8-8=0$ et le dénominateur $x-2$ tend vers $0$ : le quotient est sous la forme indéterminée $\frac{0}{0}$.

**Étape 2 — Factoriser.** On utilise l'identité $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=x$ et $b=2$ : $x^3-8=(x-2)(x^2+2x+4)$. Pour $x\ne 2$, on simplifie donc $\frac{x^3-8}{x-2}=x^2+2x+4$.

**Étape 3 — Passer à la limite.** Quand $x\to 2$, le polynôme $x^2+2x+4$ tend vers $2^2+2\times 2+4=4+4+4=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $\sqrt{x^2+x}\to+\infty$ et $\sqrt{x^2-x}\to+\infty$. La différence est sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x>0$, on a $\sqrt{x^2+x}-\sqrt{x^2-x}=\frac{\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)\left(\sqrt{x^2+x}+\sqrt{x^2-x}\right)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}$.

**Étape 3 — Factoriser par $x$ et conclure.** Pour $x>0$, le dénominateur vaut $x\left(\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}\right)$. L'expression se simplifie en $\frac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}}$, qui tend vers $\frac{2}{1+1}=1$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Expliquer le statut de $\frac{\infty}{\infty}$.** Le symbole $\infty$ n'est pas un nombre : on ne peut pas écrire une égalité numérique $\frac{\infty}{\infty}=1$. Il s'agit seulement d'une notation pour la situation où le numérateur et le dénominateur tendent tous deux vers l'infini.

**Étape 2 — Montrer que le quotient varie.** Quand $x\to+\infty$, on a $\frac{x}{x}\to 1$, $\frac{x^2}{x}\to+\infty$ et $\frac{x}{x^2}\to 0$. Le quotient de deux quantités tendant vers l'infini peut donc avoir des limites très différentes.

**Étape 3 — Conclure.** Écrire $\frac{\infty}{\infty}=1$ revient à traiter une forme indéterminée comme une égalité, ce qui n'a aucun sens. Il faut transformer l'expression pour lever l'indétermination. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : écrire $\frac{\infty}{\infty}=1$ n'a aucun sens.`,
    r`**Étape 1 — Valider A, B et C.** Factoriser par le terme dominant permet de lever $+\infty-\infty$ ou $\frac{\infty}{\infty}$ : A est vraie. Multiplier par l'expression conjuguée permet de lever les indéterminations avec des racines carrées : B est vraie. Réduire au même dénominateur permet de traiter une différence de fractions qui tendent vers l'infini : C est vraie.

**Étape 2 — Réfuter D.** La forme $\frac{0}{0}$ est indéterminée : on ne peut pas la remplacer par $1$. Par exemple, quand $x\to 0$, $\frac{2x}{x}=2$ et $\frac{x}{x^2}=\frac{1}{x}\to+\infty$. D est fausse.

**Étape 3 — Conclure.** Seules les techniques A, B et C sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Factoriser par le terme dominant. », la proposition B : « Multiplier par l'expression conjuguée. » et la proposition C : « Réduire au même dénominateur. ».`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to 0$, $\frac{1}{x}$ tend vers l'infini en valeur absolue et $\frac{1}{x^2+x}=\frac{1}{x(x+1)}$ aussi. Leur différence, pour $x\to 0^+$ comme pour $x\to 0^-$, est de la forme $\infty-\infty$.

**Étape 2 — Réduire au même dénominateur.** Pour $x\ne 0$ et $x\ne -1$, on a $\frac{1}{x}=\frac{x+1}{x(x+1)}$, donc $\frac{1}{x}-\frac{1}{x^2+x}=\frac{(x+1)-1}{x(x+1)}=\frac{x}{x(x+1)}=\frac{1}{x+1}$.

**Étape 3 — Passer à la limite.** Quand $x\to 0$, $x+1\to 1\ne 0$, donc le quotient tend vers $\frac{1}{1}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier la forme.** Quand $x\to+\infty$, $\sqrt{x+1}\to+\infty$ et $\sqrt{x}\to+\infty$. La différence est sous la forme indéterminée $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.** Pour $x>0$, on a $\sqrt{x+1}-\sqrt{x}=\frac{\left(\sqrt{x+1}-\sqrt{x}\right)\left(\sqrt{x+1}+\sqrt{x}\right)}{\sqrt{x+1}+\sqrt{x}}=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt{x}}=\frac{1}{\sqrt{x+1}+\sqrt{x}}$.

**Étape 3 — Conclure.** Quand $x\to+\infty$, $\sqrt{x+1}\to+\infty$ et $\sqrt{x}\to+\infty$, donc leur somme tend vers $+\infty$. Le quotient $\frac{1}{\sqrt{x+1}+\sqrt{x}}$ tend alors vers $0$. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
  ],
  "tle-continuite-p4-s0": [
    r`**Étape 1 — Calculer la différence.**
On a $g(x)-f(x)=(2x+5)-(2x+1)$.

**Étape 2 — Simplifier.**
On obtient $g(x)-f(x)=2x+5-2x-1=4$.

**Étape 3 — Conclure.**
La différence est constante égale à $4$. La valeur cherchée est $4$. On vérifie bien que $g(x)-f(x)\ge 0$, donc $f(x)\le g(x)$ pour tout $x\ge 1$. Cette constante positive montre que la courbe de $g$ est toujours située $4$ unités au-dessus de celle de $f$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Énoncer le théorème de comparaison.**
Si $f(x)\le g(x)$ au voisinage de $+\infty$ et si $\lim_{x\to+\infty}f(x)=+\infty$, alors $\lim_{x\to+\infty}g(x)=+\infty$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond exactement à ce théorème. A et B sont faux car $g$ est plus grand que $f$ et devient donc arbitrairement grand, D est faux car on peut bien conclure.

**Étape 3 — Vérifier sur un exemple.**
Si $f(x)=x$ et $g(x)=x+1$, on a $f(x)\le g(x)$ et $f(x)\to+\infty$, donc $g(x)\to+\infty$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim g=+\infty$ ».`,
    r`**Étape 1 — Examiner les hypothèses.**
On sait seulement que $f(x)\le g(x)$ et que $\lim f=-\infty$. La fonction $g$ est au-dessus de $f$, mais rien n'oblige $g$ à tendre vers $-\infty$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=-x$ et $g(x)=0$. On a bien $-x\le 0$ pour $x\ge 0$ et $f(x)\to-\infty$, mais $g(x)\to 0$ et non vers $-\infty$.

**Étape 3 — Conclure.**
On ne peut pas conclure que $\lim g=-\infty$. La réponse est négative. Le théorème permet seulement de conclure vers $+\infty$ lorsque $f\to+\infty$.

> **Conclusion.** La réponse est « non » : si $f(x)\le g(x)$ et $\lim f=-\infty$, on ne peut pas conclure que $\lim g=-\infty$.`,
    r`**Étape 1 — Résoudre l'équation.**
On cherche $x$ tel que $x+4=3x$.

**Étape 2 — Isoler $x$.**
On obtient $4=3x-x=2x$, donc $x=2$.

**Étape 3 — Conclure.**
L'égalité a lieu pour $x=2$. La valeur cherchée est $2$. On vérifie que $f(2)=6$, $g(2)=6$, et que pour $x\ge 2$, $g(x)-f(x)=2x-4\ge 0$. Pour $x>2$, on a $g(x)>f(x)$. Au point $x=2$, le membre de gauche vaut $2+4=6$ et le membre de droite vaut $3\times 2=6$ : l'égalité est bien vérifiée.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Si $f(x)\le g(x)$ au voisinage de $a$ et si $\lim g=-\infty$, alors $\lim f=-\infty$. En effet, $f$ est encore plus petite que $g$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à ce théorème. B et C sont faux car $f$ ne peut pas rester bornée au-dessus de $g$, D est faux car on peut conclure.

**Étape 3 — Vérifier sur un exemple.**
Si $f(x)=-2x$ et $g(x)=-x$ pour $x\to+\infty$, on a $f(x)\le g(x)$ et $g(x)\to-\infty$, donc $f(x)\to-\infty$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim f=-\infty$ ».`,
    r`**Étape 1 — Calculer $g(x)-f(x)$.**
On a $g(x)-f(x)=\left(f(x)+\frac{1}{x}\right)-f(x)=\frac{1}{x}$.

**Étape 2 — Chercher la limite.**
Comme $\frac{1}{x}\to 0$ lorsque $x\to+\infty$, on obtient $g(x)-f(x)\to 0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. On vérifie que $g(x)\ge f(x)$ pour $x\ge 1$, ce qui est cohérent avec l'hypothèse.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Analyser l'hypothèse.**
On sait que $f(x)\le g(x)$ et que $f(x)\to 0$. La fonction $g$ est seulement au-dessus de $f$ : elle peut tendre vers $0$, vers un nombre positif, vers $+\infty$, ou ne pas avoir de limite.

**Étape 2 — Donner des exemples.**
Avec $f(x)=0$ et $g(x)=1$, on a $f\le g$, $f\to 0$ et $g\to 1\neq 0$. Avec $f(x)=0$ et $g(x)=x$, on a $f\le g$ et $g\to+\infty$.

**Étape 3 — Conclure.**
Aucune conclusion générale n'est possible. La proposition D est correcte. Les propositions A, B et C sont donc fausses en général.

> **Conclusion.** La bonne réponse est la proposition D : « on ne peut rien conclure ».`,
    r`**Étape 1 — Utiliser la minoration.**
Pour $x\ge 1$, on a $f(x)\ge x^2$ et $x^2\to+\infty$ lorsque $x\to+\infty$. Le théorème de comparaison donne donc $f(x)\to+\infty$.

**Étape 2 — Passer à l'inverse.**
Comme $f(x)>0$ pour $x\ge 1$ et $f(x)\to+\infty$, on a $\frac{1}{f(x)}\to 0$. De plus, $0<\frac{1}{f(x)}\le\frac{1}{x^2}$.

**Étape 3 — Conclure.**
La limite de $\frac{1}{f(x)}$ est bien $0$. La réponse est positive. On vérifie que $\frac{1}{x^2}\to 0$ encadre l'inverse.

> **Conclusion.** La réponse est « oui » : si $f(x)\ge x^2$ pour $x\ge 1$, alors $\frac{1}{f(x)}\to 0$ en $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le premier point du théorème de comparaison : si $f\le g$ et $f\to+\infty$, alors $g\to+\infty$ : vrai. B est le second point : si $f\le g$ et $g\to-\infty$, alors $f\to-\infty$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : si $f\le g$ et $f\to-\infty$, on ne peut pas conclure que $g\to-\infty$. D est vraie : si $g\to+\infty$, la minoration $f\le g$ ne donne aucune information sur le comportement de $f$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$ », la proposition B : « si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$ » et la proposition D : « si $f(x)\le g(x)$ et $\lim g=+\infty$, on ne peut rien conclure ».`,
    r`**Étape 1 — Calculer directement la limite.**
On a $g(x)=x+2$. Comme $x\to+\infty$, on obtient $g(x)\to+\infty$.

**Étape 2 — Relier au théorème de comparaison.**
On a $f(x)\le g(x)$. De plus, $x+\sin x\ge x-1$ et $x-1\to+\infty$, donc $f(x)\to+\infty$. Le théorème de comparaison confirme alors $g(x)\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $+\infty$, ce qui correspond à B. A et C sont des valeurs finies qui ne conviennent pas, D est faux car la limite existe.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Utiliser la comparaison.**
On a $f(x)\le g(x)$ et $f(x)=x^2+3\to+\infty$, donc $g(x)\to+\infty$.

**Étape 2 — Écrire le quotient.**
On a $\frac{g(x)}{f(x)}=\frac{f(x)+\frac{2}{x}}{f(x)}=1+\frac{2}{x\,f(x)}$.

**Étape 3 — Calculer la limite.**
Comme $x\to+\infty$ et $f(x)\to+\infty$, le terme $\frac{2}{x\,f(x)}\to 0$. Ainsi $\frac{g(x)}{f(x)}\to 1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Comparer avec une fonction connue.**
On a $f(x)=x^2+\sin x\ge x^2-1$ pour tout $x$, car $\sin x\ge -1$.

**Étape 2 — Appliquer le théorème.**
Comme $x^2-1\to+\infty$ lorsque $x\to+\infty$, la minoration entraîne $f(x)\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $+\infty$, ce qui correspond à C. A et B sont des limites finies incompatibles avec $f(x)\to+\infty$, D est faux car la comparaison donne bien une conclusion.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim f=+\infty$ ».`,
    r`**Étape 1 — Utiliser le théorème.**
Si $f(x)\le g(x)$ et $\lim g=-\infty$, alors le théorème de comparaison impose $\lim f=-\infty$.

**Étape 2 — Comparer avec la valeur proposée.**
La valeur $0$ est finie, alors que $f(x)$ doit devenir arbitrairement négative. Il est donc impossible d'avoir $\lim f=0$.

**Étape 3 — Conclure.**
On ne peut pas avoir $\lim f=0$. La réponse est négative. Par exemple, si $g(x)=-x$ et $f(x)=-x-1$, alors $f\le g$ et $f\to-\infty$.

> **Conclusion.** La réponse est « non » : si $f(x)\le g(x)$ et $\lim g=-\infty$, on ne peut pas avoir $\lim f=0$.`,
    r`**Étape 1 — Vérifier A et C.**
A est le second point du théorème : si $f\le g$ et $g\to-\infty$, alors $f\to-\infty$ : vrai. C est le premier point : si $f\le g$ et $f\to+\infty$, alors $g\to+\infty$ : vrai.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : si $f\le g$ et $g\to+\infty$, on ne peut pas conclure que $f\to+\infty$ (par exemple $f=0$ et $g=x$). D est vraie : si $f\le g$ et $f\to-\infty$, le comportement de $g$ n'est pas déterminé.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$ », la proposition C : « si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$ » et la proposition D : « si $f(x)\le g(x)$ et $\lim f=-\infty$, on ne peut pas déterminer $\lim g$ en général ».`,
    r`**Étape 1 — Mettre en facteur $x$.**
Pour $x\ge 1$, on a $g(x)=x+2=x\left(1+\frac{2}{x}\right)$ et $f(x)=x+\frac{1}{x}=x\left(1+\frac{1}{x^2}\right)$.

**Étape 2 — Simplifier le quotient.**
On obtient $\frac{g(x)}{f(x)}=\frac{1+\frac{2}{x}}{1+\frac{1}{x^2}}$.

**Étape 3 — Calculer la limite.**
Comme $\frac{2}{x}\to 0$ et $\frac{1}{x^2}\to 0$, on a $\frac{g(x)}{f(x)}\to\frac{1+0}{1+0}=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la différence.**
On a $g(x)-f(x)=\frac{3x+1}{x+2}$ pour $x\ge 0$.

**Étape 2 — Calculer la limite.**
En divisant le numérateur et le dénominateur par $x>0$, on obtient $\frac{3x+1}{x+2}=\frac{3+\frac{1}{x}}{1+\frac{2}{x}}$.

**Étape 3 — Conclure.**
Comme $\frac{1}{x}\to 0$ et $\frac{2}{x}\to 0$, la limite vaut $\frac{3}{1}=3$. La valeur cherchée est $3$. On vérifie que $g(x)-f(x)\ge 0$, donc $f(x)\le g(x)$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Comparer avec une fonction connue.**
On a $f(x)=x^3+\cos x\le x^3+1$ pour tout $x$, car $\cos x\le 1$.

**Étape 2 — Étudier la borne supérieure.**
Lorsque $x\to-\infty$, on a $x^3\to-\infty$, donc $x^3+1\to-\infty$.

**Étape 3 — Appliquer le théorème.**
Comme $f(x)\le x^3+1$ et $x^3+1\to-\infty$, le théorème de comparaison donne $f(x)\to-\infty$. La proposition A est correcte. B, C et D sont exclus par cette conclusion.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim f=-\infty$ ».`,
    r`**Étape 1 — Analyser les hypothèses.**
On sait que $f(x)\le g(x)$ et que $g(x)\to+\infty$. La fonction $f$ est seulement en dessous de $g$ : elle n'est pas forcée de devenir grande.

**Étape 2 — Donner un contre-exemple.**
Pour $f(x)=0$ et $g(x)=x$, on a $f(x)\le g(x)$ pour $x\ge 1$ et $g(x)\to+\infty$, mais $f(x)=0$ ne tend pas vers $+\infty$.

**Étape 3 — Conclure.**
La réponse est négative : la minoration de $g$ par $f$ ne permet pas de conclure que $f\to+\infty$. Seule la conclusion $f\to+\infty$ entraînerait $g\to+\infty$.

> **Conclusion.** La réponse est « non » : si $f(x)\le g(x)$ et $\lim g=+\infty$, on n'a pas forcément $\lim f=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le premier point du théorème de comparaison : si $f\le g$ et $f\to+\infty$, alors $g\to+\infty$ : vrai. B est le second point : si $f\le g$ et $g\to-\infty$, alors $f\to-\infty$ : vrai.

**Étape 2 — Vérifier C et réfuter D.**
C est la même propriété avec l'inégalité écrite dans l'autre sens : $f\ge g$ et $g\to+\infty$ donne $f\to+\infty$ : vrai. D est fausse : si $f\le g$ et $g\to+\infty$, on ne peut pas conclure que $f\to+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f(x)\le g(x)$ et $\lim f=+\infty$, alors $\lim g=+\infty$ », la proposition B : « si $f(x)\le g(x)$ et $\lim g=-\infty$, alors $\lim f=-\infty$ » et la proposition C : « si $f(x)\ge g(x)$ et $\lim g=+\infty$, alors $\lim f=+\infty$ ».`,
    r`**Étape 1 — Utiliser la comparaison.**
On a $f(x)\le g(x)$ et $f(x)=x+1\to+\infty$, donc $g(x)\to+\infty$.

**Étape 2 — Écrire le quotient.**
On a $\frac{g(x)}{f(x)}=\frac{f(x)+\frac{2}{x}}{f(x)}=1+\frac{2}{x\,f(x)}$.

**Étape 3 — Calculer la limite.**
Comme $x\to+\infty$ et $f(x)\to+\infty$, le terme $\frac{2}{x\,f(x)}\to 0$. Ainsi $\frac{g(x)}{f(x)}\to 1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-continuite-p4-s1": [
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=1-\frac{1}{x}$ et $h(x)=1+\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $g(x)\to 1$ et $h(x)\to 1$.

**Étape 2 — Appliquer le théorème.**
Comme $g(x)\le f(x)\le h(x)$ et que les deux bornes tendent vers la même limite finie $1$, le théorème des gendarmes donne $\lim_{x\to+\infty}f(x)=1$.

**Étape 3 — Conclure.**
La limite vaut $1$. La valeur cherchée est $1$. On vérifie que pour $x=100$, $0{,}99\le f(x)\le 1{,}01$, ce qui encadre bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème des gendarmes.**
Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et si $\lim g=\lim h=\ell$ avec $\ell\in\mathbb{R}$, alors $\lim f=\ell$.

**Étape 2 — Identifier la proposition.**
Ici $\ell=3$, donc $\lim f=3$. La proposition D correspond à cette conclusion. A est faux car $f$ est encadrée autour de $3$, B est faux car la limite est finie, C est faux car le théorème s'applique.

**Étape 3 — Vérifier sur un exemple.**
Si $g(x)=3-\frac{1}{x}$, $h(x)=3+\frac{1}{x}$ et $f(x)=3$, l'encadrement est vérifié et $f(x)\to 3$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim f=3$ ».`,
    r`**Étape 1 — Comparer les bornes.**
On a $g(x)\le f(x)\le h(x)$ avec $\lim g=0$ et $\lim h=1$. Les deux bornes ne tendent pas vers la même valeur : le théorème des gendarmes ne s'applique pas.

**Étape 2 — Chercher un contre-exemple.**
Prenons $g(x)=0$, $h(x)=1$ et $f(x)=\frac{1+(-1)^n}{2}$ selon la parité de $n$ : $f$ oscille entre $0$ et $1$ sans avoir de limite.

**Étape 3 — Conclure.**
On ne peut pas conclure que $f$ a une limite. La réponse est négative. Il peut arriver que $f$ ait une limite, mais ce n'est pas garanti par les hypothèses.

> **Conclusion.** La réponse est « non » : si $g(x)\le f(x)\le h(x)$, $\lim g=0$ et $\lim h=1$, on ne peut pas conclure que $f$ a une limite.`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=2-\frac{1}{x}$ et $h(x)=2+\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $g(x)\to 2$ et $h(x)\to 2$.

**Étape 2 — Appliquer le théorème.**
Comme $g(x)\le f(x)\le h(x)$ et que les deux bornes tendent vers $2$, le théorème des gendarmes donne $\lim_{x\to+\infty}f(x)=2$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Pour $x$ assez grand, $f(x)$ est comprise entre $2-\frac1x$ et $2+\frac1x$, donc reste arbitrairement proche de $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler les hypothèses.**
Le théorème des gendarmes exige un encadrement $g(x)\le f(x)\le h(x)$ et deux limites égales à un même réel $\ell$ : $\lim g=\lim h=\ell$.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à ces hypothèses. A donne deux limites différentes, C donne des limites infinies et D suppose déjà que $\lim f=\ell$, ce qui ne permet pas de conclure.

**Étape 3 — Vérifier sur un exemple.**
Avec $g(x)=0$, $h(x)=\frac{2}{x}$ et $f(x)=\frac{1}{x}$ pour $x>0$, les deux bornes tendent vers $0$ et $f(x)\to 0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim g=\lim h=\ell$ avec $\ell\in\mathbb{R}$ ».`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=-x^2$ et $h(x)=x^2$. Lorsque $x\to 0$, $x^2\to 0$, donc $g(x)\to 0$ et $h(x)\to 0$.

**Étape 2 — Appliquer le théorème.**
Comme $-x^2\le f(x)\le x^2$ au voisinage de $0$ et que les deux bornes tendent vers $0$, on obtient $\lim_{x\to0}f(x)=0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. Par exemple, pour $x=0{,}1$, on a $-0{,}01\le f(x)\le 0{,}01$, donc $f(x)$ est très proche de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $-|x|\le x\sin\left(\frac1x\right)\le |x|$ pour $x\neq 0$, car $\left|\sin\left(\frac1x\right)\right|\le 1$.

**Étape 2 — Calculer les limites des bornes.**
Lorsque $x\to 0$, on a $|x|\to 0$, donc $-|x|\to 0$ et $|x|\to 0$.

**Étape 3 — Conclure et éliminer.**
Le théorème des gendarmes donne $\lim_{x\to0}f(x)=0$, ce qui correspond à A. B et C sont faux car la limite est $0$, D est faux car la fonction admet bien une limite.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Analyser l'hypothèse.**
L'encadrement $-1\le f(x)\le 1$ montre seulement que $f$ est bornée. Il ne fournit pas de limite commune aux deux bornes : il n'y a donc pas d'encadrement par deux gendarmes convergeant vers un même réel.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=\sin x$. On a bien $-1\le f(x)\le 1$ pour tout $x$, mais $\sin x$ n'a pas de limite lorsque $x\to+\infty$ : elle oscille entre $-1$ et $1$.

**Étape 3 — Conclure.**
La réponse est négative : être bornée ne suffit pas pour avoir une limite. Le théorème des gendarmes exige deux bornes qui tendent vers la même limite finie.

> **Conclusion.** La réponse est « non » : si $-1\le f(x)\le 1$ pour tout $x$, $f$ n'a pas forcément de limite en $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'énoncé du théorème des gendarmes : vrai. B est vraie : si les bornes tendent vers $0$ et $1$, elles n'ont pas la même limite, donc le théorème ne permet pas de conclure.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : l'encadrement n'est utile que pour $x$ assez proche de $a$, c'est-à-dire au voisinage de $a$. D est fausse : si $\ell<\ell'$, les bornes ne tendent pas vers la même valeur et on ne peut pas conclure que $\lim f=\ell$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=\ell$, alors $\lim f=\ell$ », la proposition B : « si $g(x)\le f(x)\le h(x)$, $\lim g=0$ et $\lim h=1$, on ne peut rien conclure » et la proposition C : « les hypothèses $g(x)\le f(x)\le h(x)$ doivent être vérifiées au voisinage de $a$ ».`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=1-\frac{1}{x}$ et $h(x)=1+\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $g(x)\to 1$ et $h(x)\to 1$.

**Étape 2 — Appliquer le théorème.**
Comme $g(x)\le\frac{x+\sin x}{x}\le h(x)$ et que les deux bornes tendent vers $1$, on obtient $\lim_{x\to+\infty}\frac{x+\sin x}{x}=1$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $1$, ce qui correspond à C. A est faux car $1-\frac1x\to 1$, B est faux car la limite n'est pas $2$, D est faux car la fonction est encadrée.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=2-x^2$ et $h(x)=2+x^2$. Lorsque $x\to 0$, $x^2\to 0$, donc $g(x)\to 2$ et $h(x)\to 2$.

**Étape 2 — Appliquer le théorème.**
Comme $2-x^2\le f(x)\le 2+x^2$ au voisinage de $0$ et que les deux bornes tendent vers $2$, on obtient $\lim_{x\to0}f(x)=2$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Pour $x=0{,}1$, on a $1{,}99\le f(x)\le 2{,}01$, donc $f(x)$ est proche de $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $-x^2\le x^2\cos\left(\frac1x\right)\le x^2$ pour $x\neq 0$, car $\left|\cos\left(\frac1x\right)\right|\le 1$.

**Étape 2 — Calculer les limites des bornes.**
Lorsque $x\to 0$, on a $x^2\to 0$, donc $-x^2\to 0$ et $x^2\to 0$.

**Étape 3 — Conclure et éliminer.**
Le théorème des gendarmes donne $\lim_{x\to0}f(x)=0$, ce qui correspond à D. A et B sont faux car la limite est $0$, C est faux car la fonction admet une limite.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Vérifier l'encadrement.**
On a $-|x|\le x\sin\left(\frac1x\right)\le |x|$ pour $x\neq 0$, car $\left|\sin\left(\frac1x\right)\right|\le 1$.

**Étape 2 — Appliquer le théorème.**
Lorsque $x\to 0$, $|x|\to 0$, donc les deux bornes $-|x|$ et $|x|$ tendent vers $0$. Le théorème des gendarmes donne $\lim_{x\to0}f(x)=0$.

**Étape 3 — Conclure.**
L'encadrement permet bien de conclure que la limite vaut $0$. La réponse est positive. On vérifie que pour $x=0{,}01$, $|f(x)|\le 0{,}01$.

> **Conclusion.** La réponse est « oui » : les inégalités $-|x|\le f(x)\le |x|$ permettent de conclure que $\lim_{x\to0}f(x)=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $-|x|\to 0$ et $|x|\to 0$ encadrent $f(x)$, donc $\lim_{x\to0}f(x)=0$. B est vraie : $1-\frac1x\to 1$ et $1+\frac1x\to 1$ encadrent $f(x)$ pour $x>0$, donc $\lim_{x\to+\infty}f(x)=1$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : avec des bornes tendant vers $0$ et $1$, on ne peut pas conclure que $f$ tend vers $\frac12$. D est vraie : c'est l'énoncé même du théorème des gendarmes.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $-|x|\le f(x)\le |x|$ pour $x\neq 0$, alors $\lim_{x\to0}f(x)=0$ », la proposition B : « si $1-\frac1x\le f(x)\le 1+\frac1x$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=1$ » et la proposition D : « si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=\ell$, alors $\lim f=\ell$ ».`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $g(x)=4-\frac{1}{x}$ et $h(x)=4+\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $g(x)\to 4$ et $h(x)\to 4$.

**Étape 2 — Appliquer le théorème.**
Comme $g(x)\le f(x)\le h(x)$ et que les deux bornes tendent vers $4$, le théorème des gendarmes donne $\lim_{x\to+\infty}f(x)=4$.

**Étape 3 — Conclure.**
La limite vaut $4$. La valeur cherchée est $4$. Pour $x=1000$, on a $3{,}999\le f(x)\le 4{,}001$, donc $f(x)$ est très proche de $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Diviser l'encadrement par $x>0$.**
On a $2x-1\le f(x)\le 2x+1$. En divisant par $x>0$, on obtient $2-\frac{1}{x}\le\frac{f(x)}{x}\le 2+\frac{1}{x}$.

**Étape 2 — Appliquer les gendarmes.**
Lorsque $x\to+\infty$, on a $\frac{1}{x}\to 0$, donc $2-\frac{1}{x}\to 2$ et $2+\frac{1}{x}\to 2$.

**Étape 3 — Conclure.**
Ainsi $\frac{f(x)}{x}\to 2$. La valeur cherchée est $2$. On vérifie que les deux bornes se resserrent autour de $2$ lorsque $x$ devient grand.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier les gendarmes.**
On a $-\frac{1}{x}\le\frac{\cos x}{x}\le\frac{1}{x}$ pour $x>0$, car $-1\le\cos x\le 1$.

**Étape 2 — Calculer les limites des bornes.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $-\frac{1}{x}\to 0$ et $\frac{1}{x}\to 0$.

**Étape 3 — Conclure et éliminer.**
Le théorème des gendarmes donne $\lim_{x\to+\infty}\frac{\cos x}{x}=0$, ce qui correspond à C. A et B sont faux car la limite est $0$, D est faux car la fonction converge vers $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Rappeler le théorème des gendarmes.**
Le théorème des gendarmes permet de conclure que $\lim f=\ell$ lorsque $\ell$ est un réel fini et que les deux bornes tendent vers ce même réel $\ell$.

**Étape 2 — Examiner les hypothèses.**
Ici $\lim g=\lim h=+\infty$. Les bornes ne tendent pas vers une limite finie : on ne peut donc pas appliquer le théorème des gendarmes avec une limite finie. On peut en revanche conclure que $f(x)\to+\infty$ par comparaison.

**Étape 3 — Conclure.**
La réponse est négative : le théorème des gendarmes avec limite finie ne s'applique pas. Il faut utiliser le théorème de comparaison pour conclure que $f(x)\to+\infty$.

> **Conclusion.** La réponse est « non » : si $\lim g=\lim h=+\infty$, on ne peut pas appliquer le théorème des gendarmes avec une limite finie.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : c'est le théorème des gendarmes avec $\ell=5$. C est vraie : l'inégalité $|f(x)-2|\le |x|$ équivaut à $2-|x|\le f(x)\le 2+|x|$, et les deux bornes tendent vers $2$ quand $x\to 0$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : si les bornes tendent vers $0$ et $1$, on ne peut pas conclure que $f$ a une limite. D est vraie : $-\frac1x\le\frac{\cos x}{x}\le\frac1x$ et $\pm\frac1x\to 0$ en $+\infty$, donc $\frac{\cos x}{x}\to 0$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $g(x)\le f(x)\le h(x)$ et $\lim g=\lim h=5$, alors $\lim f=5$ », la proposition C : « si $|f(x)-2|\le |x|$, alors $\lim_{x\to0}f(x)=2$ » et la proposition D : « pour tout $x>0$, $-\frac1x\le\frac{\cos x}{x}\le\frac1x$, donc $\frac{\cos x}{x}\to0$ en $+\infty$ ».`,
    r`**Étape 1 — Diviser l'encadrement par $x>0$.**
On a $3x-2\le f(x)\le 3x+2$. En divisant par $x>0$, on obtient $3-\frac{2}{x}\le\frac{f(x)}{x}\le 3+\frac{2}{x}$.

**Étape 2 — Appliquer les gendarmes.**
Lorsque $x\to+\infty$, on a $\frac{2}{x}\to 0$, donc $3-\frac{2}{x}\to 3$ et $3+\frac{2}{x}\to 3$.

**Étape 3 — Conclure.**
Ainsi $\frac{f(x)}{x}\to 3$. La valeur cherchée est $3$. On vérifie que pour $x=100$, les bornes valent $2{,}98$ et $3{,}02$, ce qui encadre $3$ de très près.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-continuite-p4-s2": [
    r`**Étape 1 — Identifier $h(x)$ et sa limite.**
On a $|f(x)-3|\le h(x)$ avec $h(x)=\frac{1}{x}$. Lorsque $x\to+\infty$, $h(x)\to 0$.

**Étape 2 — Appliquer la variante.**
Comme $|f(x)-3|\le h(x)$ et $\lim h=0$, la variante avec la valeur absolue donne $\lim_{x\to+\infty}f(x)=3$.

**Étape 3 — Conclure.**
La limite vaut $3$. La valeur cherchée est $3$. On vérifie que $3-\frac1x\le f(x)\le 3+\frac1x$ pour $x>0$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la variante.**
Si $|f(x)-\ell|\le h(x)$ au voisinage de $a$ et si $\lim h=0$, alors $\lim f=\ell$. En effet, $\ell-h(x)\le f(x)\le \ell+h(x)$ et les deux bornes tendent vers $\ell$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette variante. B est faux lorsque $\ell\neq 0$, C est faux car $f$ reste proche de $\ell$, D est faux car on peut bien conclure.

**Étape 3 — Vérifier sur un exemple.**
Avec $\ell=3$ et $h(x)=\frac1x$, la fonction $f(x)=3+\frac{\sin x}{x}$ vérifie $|f(x)-3|\le\frac1x\to 0$, donc $f(x)\to 3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim f=\ell$ ».`,
    r`**Étape 1 — Encadrer $f$.**
L'inégalité $0\le|f(x)|\le g(x)$ signifie que $-g(x)\le f(x)\le g(x)$.

**Étape 2 — Appliquer les gendarmes.**
Comme $\lim g=0$, on a $\lim(-g)=0$ et $\lim g=0$. Les deux bornes tendent vers $0$, donc $\lim f=0$.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, pour $g(x)=|x|$, la fonction $f(x)=x\sin\left(\frac1x\right)$ vérifie $0\le|f(x)|\le |x|$ et tend vers $0$ en $0$.

> **Conclusion.** La réponse est « oui » : si $0\le|f(x)|\le g(x)$ et $\lim g=0$, alors $\lim f=0$.`,
    r`**Étape 1 — Identifier $h(x)$ et sa limite.**
On a $|f(x)-5|\le h(x)$ avec $h(x)=\frac{1}{x^2}$. Lorsque $x\to+\infty$, $h(x)\to 0$.

**Étape 2 — Appliquer la variante.**
Comme $|f(x)-5|\le h(x)$ et $\lim h=0$, on obtient $\lim_{x\to+\infty}f(x)=5$.

**Étape 3 — Conclure.**
La limite vaut $5$. La valeur cherchée est $5$. Pour $x=10$, on a $|f(x)-5|\le 0{,}01$, donc $f(x)$ est très proche de $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la variante.**
La variante avec la valeur absolue s'applique lorsque $|f(x)-\ell|\le h(x)$ au voisinage de $a$ et que $\lim h=0$. On conclut alors que $\lim f=\ell$.

**Étape 2 — Identifier la proposition.**
La proposition C réunit les deux conditions : l'encadrement par $h$ et la limite nulle de $h$. A est faux car $h\to+\infty$ ne donne pas une limite finie, B est faux car l'inégalité est renversée, D est faux car il manque $\ell$ et $h\to 1$.

**Étape 3 — Vérifier sur un exemple.**
Pour $|f(x)-2|\le\frac1x$ avec $x>0$, on a $h(x)=\frac1x\to 0$, donc $f(x)\to 2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $|f(x)-\ell|\le h(x)$ et $\lim h=0$ ».`,
    r`**Étape 1 — Encadrer $f$.**
On a $|f(x)|\le |x|$, donc $-|x|\le f(x)\le |x|$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to 0$, on a $|x|\to 0$. La variante avec $\ell=0$ et $h(x)=|x|$ donne $\lim_{x\to0}f(x)=0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. Pour $x=0{,}01$, on a $|f(x)|\le 0{,}01$, donc $f(x)$ est proche de $0$. L'encadrement $-|x|\le f(x)\le |x|$ se resserre autour de $0$ lorsque $x$ tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)|\le\frac{1}{x}$ pour $x>0$, donc $0\le|f(x)|\le\frac{1}{x}$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$. La variante avec $\ell=0$ donne $\lim_{x\to+\infty}f(x)=0$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à B. A est faux car $1/x\to 0$ et non $1$, C est faux car $f$ est majorée en valeur absolue, D est faux car la fonction converge vers $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Utiliser l'encadrement.**
On a $|f(x)-1|\le |x|$ au voisinage de $0$, avec $h(x)=|x|$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to 0$, $h(x)=|x|\to 0$. La variante donne donc $\lim_{x\to0}f(x)=1$.

**Étape 3 — Conclure.**
La limite est $1$ et non $2$. La réponse est négative. On vérifie que $1-|x|\le f(x)\le 1+|x|$, ce qui interdit à $f(x)$ de se rapprocher de $2$ quand $x$ est assez petit.

> **Conclusion.** La réponse est « non » : si $|f(x)-1|\le |x|$, la limite de $f$ en $0$ est $1$ et non $2$.`,
    r`**Étape 1 — Vérifier A et C.**
A est l'énoncé de la variante avec la valeur absolue : vrai. C est le cas particulier $\ell=0$ : si $0\le|f(x)|\le g(x)$ et $g\to 0$, alors $f\to 0$ : vrai.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $|f(x)-2|\le |x|$ donne $\lim_{x\to0}f(x)=2$ et non $0$. D est vraie : l'inégalité $|f(x)-\ell|\le h(x)$ signifie exactement que $f(x)$ est à distance au plus $h(x)$ de $\ell$, soit $\ell-h(x)\le f(x)\le \ell+h(x)$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $|f(x)-\ell|\le h(x)$ et $\lim h=0$, alors $\lim f=\ell$ », la proposition C : « si $0\le|f(x)|\le g(x)$ et $\lim g=0$, alors $\lim f=0$ » et la proposition D : « l'inégalité $|f(x)-\ell|\le h(x)$ équivaut à $\ell-h(x)\le f(x)\le \ell+h(x)$ ».`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)-4|\le\frac{1}{x}$ pour $x>0$. Lorsque $x\to+\infty$, $\frac1x\to 0$.

**Étape 2 — Appliquer la variante.**
La variante avec $\ell=4$ et $h(x)=\frac1x$ donne $\lim_{x\to+\infty}f(x)=4$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $4$, ce qui correspond à D. A, B et C sont des valeurs qui ne correspondent pas à la limite imposée par l'encadrement.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)-2|\le x^2$ au voisinage de $0$. Lorsque $x\to 0$, $x^2\to 0$.

**Étape 2 — Appliquer la variante.**
Avec $\ell=2$ et $h(x)=x^2$, la variante donne $\lim_{x\to0}f(x)=2$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Pour $x=0{,}1$, on a $|f(x)-2|\le 0{,}01$, donc $f(x)$ est très proche de $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier la majoration.**
On a $0\le|f(x)|\le |x|$ pour $x\neq 0$, avec $h(x)=|x|$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to 0$, $h(x)=|x|\to 0$. La variante avec $\ell=0$ donne $\lim_{x\to0}f(x)=0$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à A. B et C sont faux car $|f(x)|\le |x|\to 0$, D est faux car la fonction admet bien une limite.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)-3|\le\frac{1}{x}$ pour $x>0$. Lorsque $x\to+\infty$, $\frac1x\to 0$.

**Étape 2 — Appliquer la variante.**
Avec $\ell=3$ et $h(x)=\frac1x$, on obtient $\lim_{x\to+\infty}f(x)=3$.

**Étape 3 — Conclure.**
La limite vaut bien $3$. La réponse est positive. On vérifie que $3-\frac1x\le f(x)\le 3+\frac1x$, ce qui encadre $f(x)$ autour de $3$.

> **Conclusion.** La réponse est « oui » : si $|f(x)-3|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=3$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $|f(x)-1|\le\frac1x$ et $\frac1x\to 0$, donc $f(x)\to 1$. B est vraie : $|f(x)|\le x^2$ et $x^2\to 0$, donc $f(x)\to 0$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\left|\frac{\sin x}{x}\right|\le\frac1x$ et $\frac1x\to 0$, donc $\frac{\sin x}{x}\to 0$. D est fausse : $|f(x)-2|\le |x|$ donne $\lim_{x\to0}f(x)=2$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $|f(x)-1|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=1$ », la proposition B : « si $|f(x)|\le x^2$, alors $\lim_{x\to0}f(x)=0$ » et la proposition C : « si $\left|\frac{\sin x}{x}\right|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}\frac{\sin x}{x}=0$ ».`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)-7|\le\frac{1}{x}$ pour $x>0$. Lorsque $x\to+\infty$, $\frac1x\to 0$.

**Étape 2 — Appliquer la variante.**
Avec $\ell=7$ et $h(x)=\frac1x$, on obtient $\lim_{x\to+\infty}f(x)=7$.

**Étape 3 — Conclure.**
La limite vaut $7$. La valeur cherchée est $7$. Pour $x=100$, on a $|f(x)-7|\le 0{,}01$, donc $f(x)$ est proche de $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Diviser l'inégalité par $|x|$.**
Pour $x\neq 0$, on a $|f(x)-3|\le x^2$. En divisant par $|x|>0$, on obtient $\left|\frac{f(x)-3}{x}\right|\le |x|$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to 0$, $|x|\to 0$. La variante avec $\ell=0$ et $h(x)=|x|$ donne $\lim_{x\to0}\frac{f(x)-3}{x}=0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. On vérifie que l'encadrement $-|x|\le\frac{f(x)-3}{x}\le |x|$ est bien vérifié pour $x\neq 0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la majoration.**
On a $|f(x)-3|\le\frac{1}{x^2}$ pour $x>0$, car $\left|\frac{\cos x}{x^2}\right|\le\frac{1}{x^2}$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to+\infty$, $\frac{1}{x^2}\to 0$. La variante avec $\ell=3$ donne $\lim_{x\to+\infty}f(x)=3$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $3$, ce qui correspond à C. A et B sont faux car la limite n'est ni $0$ ni $1$, D est faux car $f(x)$ reste proche de $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Déterminer la limite imposée.**
On a $|f(x)-4|\le\frac{1}{x}$ pour $x>0$. Lorsque $x\to+\infty$, $\frac1x\to 0$, donc la variante donne $\lim_{x\to+\infty}f(x)=4$.

**Étape 2 — Comparer avec la valeur proposée.**
La limite de $f$ en $+\infty$ est nécessairement $4$. Elle ne peut donc pas être égale à $5$, car une suite ou une fonction convergente a une unique limite.

**Étape 3 — Conclure.**
On ne peut pas avoir $\lim_{x\to+\infty}f(x)=5$. La réponse est négative. L'encadrement force $f(x)$ à rester proche de $4$ pour $x$ assez grand.

> **Conclusion.** La réponse est « non » : si $|f(x)-4|\le\frac{1}{x}$ pour $x>0$, on ne peut pas avoir $\lim_{x\to+\infty}f(x)=5$.`,
    r`**Étape 1 — Vérifier B et C.**
B est l'énoncé de la variante avec la valeur absolue : vrai. C est le cas particulier $\ell=0$ : si $0\le|f(x)|\le g(x)$ et $g\to 0$, alors $f\to 0$ : vrai.

**Étape 2 — Vérifier D et réfuter A.**
D est vraie : $|f(x)-3|\le\frac1x$ et $\frac1x\to 0$ donnent $f(x)\to 3$. A est fausse : $|f(x)-2|\le |x|$ donne $\lim_{x\to0}f(x)=2$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « si $|f(x)-\ell|\le h(x)$ et $\lim h=0$, alors $\lim f=\ell$ », la proposition C : « si $0\le|f(x)|\le g(x)$ et $\lim g=0$, alors $\lim f=0$ » et la proposition D : « si $|f(x)-3|\le\frac{1}{x}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=3$ ».`,
    r`**Étape 1 — Multiplier l'inégalité par $x>0$.**
On a $|f(x)-2|\le\frac{1}{x^2}$. En multipliant par $x>0$, on obtient $|x(f(x)-2)|\le\frac{1}{x}$.

**Étape 2 — Appliquer la variante.**
Lorsque $x\to+\infty$, $\frac1x\to 0$. La variante avec $\ell=0$ et $h(x)=\frac1x$ donne $\lim_{x\to+\infty}x(f(x)-2)=0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. On vérifie que $-\frac1x\le x(f(x)-2)\le\frac1x$, ce qui encadre bien la quantité autour de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-continuite-p4-s3": [
    r`**Étape 1 — Reconnaître la croissance comparée.**
Pour $x\to+\infty$, on sait que $\frac{\ln x}{x}\to 0$ : la fonction puissance $x$ croît plus vite que $\ln x$.

**Étape 2 — Appliquer la limite de référence.**
Ici le numérateur est $\ln x$ et le dénominateur est $x$, donc la limite est directement $0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. On vérifie que pour $x=100$, $\frac{\ln x}{x}\approx\frac{4{,}6}{100}=0{,}046$, ce qui est petit.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la croissance comparée.**
Lorsque $x\to+\infty$, l'exponentielle croît plus vite que toute puissance : pour tout $n\ge 1$, $\frac{e^x}{x^n}\to+\infty$.

**Étape 2 — Identifier la proposition.**
Ici $n=1$, donc $\frac{e^x}{x}\to+\infty$. La proposition B correspond à cette limite. A est la limite de $\frac{x}{e^x}$, C et D sont des valeurs finies qui ne conviennent pas.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=10$, $\frac{e^{10}}{10}\approx 2202{,}6$, ce qui est déjà très grand ; la limite est bien $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On étudie $x\ln x$ lorsque $x\to0^+$. C'est une forme indéterminée $0\times(-\infty)$.

**Étape 2 — Appliquer la limite de référence.**
Le cours affirme que $\lim_{x\to0^+}x\ln x=0$. La puissance $x$ l'emporte sur la divergence de $\ln x$.

**Étape 3 — Conclure.**
La limite est bien $0$. La réponse est positive. On vérifie que pour $x=0{,}01$, $x\ln x\approx -0{,}046$, ce qui se rapproche de $0$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to0^+}x\ln x=0$.`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{2x+3\ln x}{x}=\frac{2x}{x}+\frac{3\ln x}{x}=2+3\frac{\ln x}{x}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{\ln x}{x}\to 0$ lorsque $x\to+\infty$, on obtient $2+3\frac{\ln x}{x}\to 2+3\times 0$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Le terme en $\ln x$ devient négligeable devant $2x$ lorsque $x$ est grand.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la limite de référence.**
Pour $x\to+\infty$, on sait que $\frac{\ln x}{x}\to 0$, et plus généralement $\frac{\ln x}{x^n}\to 0$ pour $n\ge 1$.

**Étape 2 — Utiliser la racine carrée.**
On a $\sqrt{x}=x^{1/2}$ avec $n=\frac12$, donc $\frac{\ln x}{\sqrt{x}}\to 0$. La proposition D correspond à cette limite.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $\ln x$ croît moins vite que $\sqrt{x}$, B et C sont des valeurs finies qui ne conviennent pas. On peut aussi poser $x=t^2$ : $\frac{\ln x}{\sqrt x}=\frac{2\ln t}{t}\to 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Séparer les deux termes.**
On a $\frac{x+1}{e^x}=\frac{x}{e^x}+\frac{1}{e^x}$.

**Étape 2 — Calculer chaque limite.**
Comme $\frac{e^x}{x}\to+\infty$, son inverse $\frac{x}{e^x}\to 0$. De plus, $\frac{1}{e^x}\to 0$ car $e^x\to+\infty$. Donc $\frac{x+1}{e^x}\to 0+0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. Pour $x=10$, $\frac{x+1}{e^x}\approx 0{,}0005$, ce qui est très petit.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la limite de référence.**
Pour tout $n\ge 1$, on a $\lim_{x\to-\infty}x^n e^x=0$. En effet, en posant $t=-x\to+\infty$, $x^n e^x=(-1)^n t^n e^{-t}=\frac{(-1)^n t^n}{e^t}\to 0$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à cette limite. A et B sont faux car l'exponentielle $e^x$ tend vers $0$ et l'emporte sur $x^n$, D est faux car la limite ne dépend pas de $n$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=2$ et $x=-10$, $x^2e^x\approx 100\times 4{,}54\times 10^{-5}\approx 0{,}0045$, proche de $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On étudie $\frac{e^x}{x^2}$ lorsque $x\to+\infty$. C'est la croissance comparée de l'exponentielle face à la puissance $x^2$.

**Étape 2 — Appliquer la limite de référence.**
Pour $n=2$, on sait que $\frac{e^x}{x^2}\to+\infty$ lorsque $x\to+\infty$.

**Étape 3 — Conclure.**
La limite est bien $+\infty$. La réponse est positive. Pour $x=10$, $\frac{e^{10}}{100}\approx 220{,}26$, ce qui est déjà grand.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la croissance comparée $\frac{\ln x}{x}\to 0$ : vrai. B est la croissance comparée $\frac{e^x}{x}\to+\infty$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $\frac{x}{e^x}$ est l'inverse de $\frac{e^x}{x}$, donc tend vers $0$ et non vers $+\infty$. D est vraie : $\lim_{x\to0^+}x\ln x=0$.

**Étape 3 — Conclure.**
Les limites A, B et D sont correctes, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{x}=0$ », la proposition B : « $\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$ » et la proposition D : « $\lim_{x\to0^+}x\ln x=0$ ».`,
    r`**Étape 1 — Reconnaître l'inverse.**
On a $\frac{x}{e^x}=\frac{1}{\frac{e^x}{x}}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{e^x}{x}\to+\infty$ lorsque $x\to+\infty$, son inverse tend vers $0$. Donc $\frac{x}{e^x}\to 0$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à A. B est faux car $\frac{x}{e^x}$ ne croît pas, C et D sont des valeurs finies non nulles qui ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On étudie $\frac{\ln x}{x^3}$ lorsque $x\to+\infty$. Le dénominateur est une puissance $x^3$ avec $n=3\ge 1$.

**Étape 2 — Appliquer la croissance comparée.**
Pour tout $n\ge 1$, $\frac{\ln x}{x^n}\to 0$. Ici $n=3$, donc $\frac{\ln x}{x^3}\to 0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. Pour $x=10$, $\frac{\ln 10}{1000}\approx 0{,}0023$, ce qui est très petit.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître la forme.**
On étudie $\frac{x^2}{e^x}$ lorsque $x\to+\infty$, qui est l'inverse de $\frac{e^x}{x^2}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{e^x}{x^2}\to+\infty$ pour $n=2$, son inverse $\frac{x^2}{e^x}$ tend vers $0$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à B. A est faux car la puissance ne l'emporte pas sur l'exponentielle, C et D sont des valeurs finies non nulles.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On étudie $x^2e^x$ lorsque $x\to-\infty$. C'est une forme indéterminée $+\infty\times 0$ car $x^2\to+\infty$ et $e^x\to 0$.

**Étape 2 — Appliquer la limite de référence.**
Pour $n=2$, le cours affirme que $\lim_{x\to-\infty}x^2e^x=0$ : l'exponentielle décroissante l'emporte sur la puissance.

**Étape 3 — Conclure.**
La limite est bien $0$. La réponse est positive. Pour $x=-10$, $x^2e^x\approx 0{,}0045$, proche de $0$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to-\infty}x^2e^x=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $n=2$, $\frac{\ln x}{x^2}\to 0$. B est vraie : pour $n=2$, $\frac{e^x}{x^2}\to+\infty$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $n=2$, $\lim_{x\to-\infty}x^2e^x=0$. D est fausse : on sait que $\lim_{x\to0^+}x\ln x=0$ et non $+\infty$.

**Étape 3 — Conclure.**
Les limites A, B et C sont correctes, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{x^2}=0$ », la proposition B : « $\lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty$ » et la proposition C : « $\lim_{x\to-\infty}x^2e^x=0$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{3e^x-x}{e^x}=\frac{3e^x}{e^x}-\frac{x}{e^x}=3-\frac{x}{e^x}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{x}{e^x}\to 0$ lorsque $x\to+\infty$, on obtient $3-\frac{x}{e^x}\to 3-0$.

**Étape 3 — Conclure.**
La limite vaut $3$. La valeur cherchée est $3$. Le terme $x$ est négligeable devant $e^x$ lorsque $x$ est grand.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Faire apparaître $\ln x/\sqrt{x}$.**
On a $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt{x}}\right)^2$ pour $x>0$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{\ln x}{\sqrt{x}}\to 0$ lorsque $x\to+\infty$, son carré tend aussi vers $0$.

**Étape 3 — Conclure.**
La limite vaut $0$. La valeur cherchée est $0$. Pour $x=100$, $\frac{(\ln x)^2}{x}\approx\frac{21{,}2}{100}=0{,}212$, puis cela diminue encore.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x>0$, on a $\frac{\sqrt{x}}{x}=\frac{x^{1/2}}{x^1}=x^{-1/2}=\frac{1}{\sqrt{x}}$.

**Étape 2 — Calculer la limite.**
Comme $\sqrt{x}\to+\infty$ lorsque $x\to+\infty$, son inverse $\frac{1}{\sqrt{x}}$ tend vers $0$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à D. A est faux car $\sqrt{x}/x$ n'est pas constant, B est faux car la fonction décroît vers $0$, C est une valeur finie non nulle.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Examiner le comportement de $\ln x$.**
Lorsque $x\to0^+$, on a $\ln x\to-\infty$.

**Étape 2 — Examiner le quotient.**
Le dénominateur $x$ tend vers $0^+$. Le quotient $\frac{\ln x}{x}$ est donc le quotient d'une quantité négative infinie par une quantité positive très petite : il tend vers $-\infty$.

**Étape 3 — Conclure.**
La limite n'est pas $0$, elle vaut $-\infty$. La réponse est négative. La limite de référence $\frac{\ln x}{x}\to 0$ ne concerne que $x\to+\infty$, pas $x\to0^+$.

> **Conclusion.** La réponse est « non » : $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ et non $0$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : c'est la croissance comparée $\frac{\ln x}{\sqrt{x}}\to 0$ en $+\infty$.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : $\frac{e^x}{x}\to+\infty$ et non $0$. C est vraie : $\lim_{x\to0^+}x\ln x=0$. D est vraie : $\frac{x}{e^x}$ est l'inverse de $\frac{e^x}{x}$, donc tend vers $0$.

**Étape 3 — Conclure.**
Les limites A, C et D sont correctes, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{\sqrt{x}}=0$ », la proposition C : « $\lim_{x\to0^+}x\ln x=0$ » et la proposition D : « $\lim_{x\to+\infty}\frac{x}{e^x}=0$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{2e^x+3x}{e^x}=\frac{2e^x}{e^x}+\frac{3x}{e^x}=2+3\frac{x}{e^x}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{x}{e^x}\to 0$ lorsque $x\to+\infty$, on obtient $2+3\frac{x}{e^x}\to 2+3\times 0$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Le terme $3x$ est négligeable devant $2e^x$ lorsque $x$ est grand.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-continuite-p5-s0": [
    r`**Étape 1 — Calculer la limite en $+\infty$.**
On a $f(x)=\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=0$, la droite d'équation $y=0$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 3 — Conclure.**
L'ordonnée de l'asymptote est $L=0$. La valeur cherchée est $0$. On vérifie que la courbe reste au-dessus de l'axe des abscisses pour $x>0$ et s'en rapproche.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $\lim_{x\to+\infty}f(x)=L$ avec $L\in\mathbb{R}$, alors la droite d'équation $y=L$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 2 — Identifier la proposition.**
Ici $L=2$, donc la droite $y=2$ est asymptote horizontale en $+\infty$. La proposition C correspond à cette conclusion. A et D confondent asymptote horizontale et verticale, B donne la mauvaise ordonnée.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=2+\frac1x$, on a $f(x)\to 2$ en $+\infty$ et la droite $y=2$ est bien asymptote horizontale. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $y=2$ est asymptote horizontale en $+\infty$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Si $\lim_{x\to-\infty}f(x)=L$, alors la droite d'équation $y=L$ est asymptote horizontale à la courbe en $-\infty$.

**Étape 2 — Appliquer avec $L=-1$.**
Ici la limite en $-\infty$ vaut $-1$, donc la droite $y=-1$ est asymptote horizontale en $-\infty$. La réponse est positive.

**Étape 3 — Conclure.**
Par exemple, pour $f(x)=-1+\frac1x$, on a bien $f(x)\to-1$ lorsque $x\to-\infty$. La courbe se rapproche de la droite $y=-1$ du côté gauche.

> **Conclusion.** La réponse est « oui » : si $\lim_{x\to-\infty}f(x)=-1$, la droite $y=-1$ est asymptote horizontale en $-\infty$.`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=3+\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to 0$, donc $f(x)\to 3+0=3$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=3$, la droite $y=3$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 3 — Conclure.**
L'ordonnée de l'asymptote est $3$. La valeur cherchée est $3$. Pour $x=100$, $f(x)=3{,}01$, ce qui est proche de $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la limite.**
Pour $x>0$, on a $f(x)=\frac{\sin x}{x}$. Comme $-1\le\sin x\le 1$, on a $-\frac1x\le f(x)\le\frac1x$. Lorsque $x\to+\infty$, les deux bornes tendent vers $0$, donc $f(x)\to 0$.

**Étape 2 — Identifier l'asymptote.**
La limite en $+\infty$ étant $0$, la droite $y=0$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A est correcte. B est fausse car $x=0$ n'est pas une asymptote verticale de la courbe en $+\infty$ (la fonction n'est pas définie en $0$, mais la question porte sur $+\infty$). C est fausse car une asymptote existe, D est fausse car la limite est $0$ et non $1$.

> **Conclusion.** La bonne réponse est la proposition A : « elle admet pour asymptote horizontale $y=0$ en $+\infty$ ».`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=2-\frac{1}{x^2}$. Lorsque $x\to+\infty$, $\frac{1}{x^2}\to 0$, donc $f(x)\to 2-0=2$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=2$, la droite $y=2$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 3 — Conclure.**
L'ordonnée de l'asymptote est $2$. La valeur cherchée est $2$. La courbe reste en dessous de son asymptote car $2-\frac{1}{x^2}<2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=3+\frac{2}{x}$. Lorsque $x\to+\infty$, $\frac{2}{x}\to 0$, donc $f(x)\to 3$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=3$, la droite $y=3$ est asymptote horizontale en $+\infty$. La proposition D est correcte.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car $x=3$ n'est pas une asymptote verticale : le seul point d'annulation du dénominateur est $0$. B est fausse car la limite est $3$ et non $0$. C est fausse car $f(x)-3x$ ne tend pas vers $0$.

> **Conclusion.** La bonne réponse est la proposition D : « une asymptote horizontale $y=3$ ».`,
    r`**Étape 1 — Calculer les limites aux deux bornes.**
On a $\lim_{x\to+\infty}f(x)=4$ et $\lim_{x\to-\infty}f(x)=4$.

**Étape 2 — Identifier l'asymptote.**
Dans les deux cas, la limite est le réel $4$, donc la droite $y=4$ est asymptote horizontale à la courbe en $+\infty$ et en $-\infty$.

**Étape 3 — Conclure.**
La droite $y=4$ est bien asymptote horizontale aux deux bouts. La réponse est positive. Par exemple, $f(x)=4+\frac1x$ vérifie ces deux limites.

> **Conclusion.** La réponse est « oui » : si $\lim_{x\to+\infty}f(x)=4$ et $\lim_{x\to-\infty}f(x)=4$, la droite $y=4$ est asymptote horizontale aux deux bouts.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de l'asymptote horizontale en $+\infty$ : vrai. B est la définition en $-\infty$ : vrai.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la courbe de $f(x)=\frac{\sin x}{x}$ coupe $y=0$ en $x=k\pi$ pour tout entier $k\ge 1$, donc une infinité de fois, tout en tendant vers $0$. D est fausse : $+\infty$ n'est pas un nombre réel et la droite $y=+\infty$ n'existe pas.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to+\infty}f(x)=5$, alors $y=5$ est asymptote horizontale en $+\infty$ », la proposition B : « si $\lim_{x\to-\infty}f(x)=5$, alors $y=5$ est asymptote horizontale en $-\infty$ » et la proposition C : « une courbe peut traverser son asymptote horizontale ».`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=1+\frac{\sin x}{x}$. Comme $\frac{\sin x}{x}\to 0$ en $+\infty$, on obtient $f(x)\to 1+0=1$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=1$, la droite $y=1$ est asymptote horizontale en $+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $1$, ce qui correspond à B. A est faux car la limite n'est pas $0$, C est faux car la limite n'est pas $2$, D est faux car $x=1$ n'est pas une asymptote horizontale.

> **Conclusion.** La bonne réponse est la proposition B : « $y=1$ ».`,
    r`**Étape 1 — Calculer la limite en $-\infty$.**
On a $f(x)=4+\frac{3}{x}$. Lorsque $x\to-\infty$, $\frac{3}{x}\to 0$, donc $f(x)\to 4+0=4$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to-\infty}f(x)=4$, la droite $y=4$ est asymptote horizontale à la courbe en $-\infty$.

**Étape 3 — Conclure.**
L'ordonnée de l'asymptote est $4$. La valeur cherchée est $4$. Pour $x=-100$, $f(x)=3{,}97$, ce qui est proche de $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=2+\frac{\cos x}{x}$. Comme $-\frac1x\le\frac{\cos x}{x}\le\frac1x$ et que $\pm\frac1x\to 0$, on a $\frac{\cos x}{x}\to 0$ en $+\infty$.

**Étape 2 — En déduire la limite de $f$.**
Ainsi $f(x)\to 2+0=2$ lorsque $x\to+\infty$.

**Étape 3 — Identifier la nature de la droite.**
Comme $\lim_{x\to+\infty}f(x)=2$, la droite $y=2$ est asymptote horizontale à la courbe en $+\infty$. La proposition C est correcte. A, B et D sont exclues par cette conclusion.

> **Conclusion.** La bonne réponse est la proposition C : « une asymptote horizontale ».`,
    r`**Étape 1 — Identifier les deux limites.**
On a $\lim_{x\to+\infty}f(x)=L$ et $\lim_{x\to-\infty}f(x)=L'$. La droite $y=L$ est asymptote horizontale en $+\infty$ et la droite $y=L'$ est asymptote horizontale en $-\infty$.

**Étape 2 — Utiliser $L$ et $L'$ distincts.**
Comme $L$ et $L'$ sont différents, les droites $y=L$ et $y=L'$ sont deux droites horizontales distinctes.

**Étape 3 — Conclure.**
La courbe admet bien deux asymptotes horizontales distinctes, une à droite et une à gauche. La réponse est positive. Par exemple, $f(x)=\frac{x}{|x|+1}$ tend vers $1$ en $+\infty$ et vers $-1$ en $-\infty$.

> **Conclusion.** La réponse est « oui » : si $\lim_{x\to+\infty}f(x)=L$ et $\lim_{x\to-\infty}f(x)=L'$ avec $L$ et $L'$ distincts, la courbe a deux asymptotes horizontales distinctes.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition en $+\infty$ : vrai. B est la définition en $-\infty$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : une asymptote horizontale a pour équation $y=L$ et non $x=L$. D est vraie : pour $x=k\pi$ avec $k\ge 1$, $\sin x=0$, donc la courbe de $f(x)=\frac{\sin x}{x}$ coupe $y=0$ en une infinité de points.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to+\infty}f(x)=3$, alors $y=3$ est asymptote horizontale en $+\infty$ », la proposition B : « si $\lim_{x\to-\infty}f(x)=3$, alors $y=3$ est asymptote horizontale en $-\infty$ » et la proposition D : « la courbe de $f(x)=\frac{\sin x}{x}$ coupe son asymptote horizontale $y=0$ une infinité de fois ».`,
    r`**Étape 1 — Calculer la limite.**
On a $f(x)=5+\frac{2}{x^3}$. Lorsque $x\to+\infty$, $\frac{2}{x^3}\to 0$, donc $f(x)\to 5+0=5$.

**Étape 2 — Identifier l'asymptote.**
Comme $\lim_{x\to+\infty}f(x)=5$, la droite $y=5$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 3 — Conclure.**
L'ordonnée de l'asymptote est $5$. La valeur cherchée est $5$. Pour $x=10$, $f(x)=5{,}002$, ce qui est très proche de $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Diviser par $x^2$.**
Pour $x>0$, on a $f(x)=\frac{3x^2+2x+1}{x^2+1}=\frac{3+\frac{2}{x}+\frac{1}{x^2}}{1+\frac{1}{x^2}}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, les termes $\frac{2}{x}$, $\frac{1}{x^2}$ tendent vers $0$, donc $f(x)\to\frac{3+0+0}{1+0}=3$.

**Étape 3 — Conclure.**
Comme $\lim_{x\to+\infty}f(x)=3$, la droite $y=3$ est asymptote horizontale en $+\infty$. L'ordonnée cherchée est $3$. On vérifie que $f(x)-3=\frac{2x-2}{x^2+1}\to 0$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Diviser par $x$.**
Pour $x>0$, on a $f(x)=\frac{2x+1}{x-1}=\frac{2+\frac1x}{1-\frac1x}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $\frac1x\to 0$, donc $f(x)\to\frac{2+0}{1-0}=2$.

**Étape 3 — Éliminer les distracteurs.**
Comme $\lim_{x\to+\infty}f(x)=2$, la droite $y=2$ est asymptote horizontale en $+\infty$. La proposition D est correcte. A et B sont fausses car les limites ne valent ni $1$ ni $0$, C est fausse car une asymptote horizontale existe.

> **Conclusion.** La bonne réponse est la proposition D : « une asymptote horizontale $y=2$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Si $\lim_{x\to+\infty}f(x)=3$, alors la droite $y=3$ est asymptote horizontale à la courbe en $+\infty$.

**Étape 2 — Examiner la position.**
La définition impose seulement que l'écart $f(x)-3$ tende vers $0$ ; elle n'impose pas le signe de cet écart. La courbe peut donc être au-dessus de l'asymptote pour certaines valeurs de $x$.

**Étape 3 — Donner un exemple.**
Pour $f(x)=3+\frac{1}{x}$ avec $x>0$, on a $f(x)>3$ et $f(x)\to 3$ en $+\infty$. La réponse est donc positive.

> **Conclusion.** La réponse est « oui » : si $\lim_{x\to+\infty}f(x)=3$, la courbe peut être au-dessus de l'asymptote $y=3$ pour certaines valeurs de $x$.`,
    r`**Étape 1 — Vérifier A.**
A est la définition de l'asymptote horizontale en $+\infty$ : vrai.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : si $\lim_{x\to-\infty}f(x)=L$, l'asymptote est $y=L$ et non $x=L$. C est vraie : $\lim_{x\to+\infty}\left(3+\frac1x\right)=3$ et $\lim_{x\to-\infty}\left(3+\frac1x\right)=3$, donc $y=3$ est asymptote horizontale aux deux bouts. D est vraie : une asymptote horizontale peut être traversée, comme le montre $f(x)=\frac{\sin x}{x}$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to+\infty}f(x)=L$, alors $y=L$ est asymptote horizontale en $+\infty$ », la proposition C : « la courbe de $f(x)=3+\frac{1}{x}$ admet $y=3$ pour asymptote horizontale en $+\infty$ et en $-\infty$ » et la proposition D : « une asymptote horizontale peut être traversée par la courbe ».`,
    r`**Étape 1 — Diviser par $x$.**
Pour $x>0$, on a $f(x)=\frac{4x+3}{x+1}=\frac{4+\frac3x}{1+\frac1x}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $\frac3x\to 0$ et $\frac1x\to 0$, donc $f(x)\to\frac{4+0}{1+0}=4$.

**Étape 3 — Conclure.**
Comme $\lim_{x\to+\infty}f(x)=4$, la droite $y=4$ est asymptote horizontale en $+\infty$. L'ordonnée cherchée est $4$. On vérifie que $f(x)-4=\frac{-1}{x+1}\to 0$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-continuite-p5-s1": [
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{1}{x-3}$ est définie pour $x\neq 3$, car le dénominateur s'annule en $x=3$.

**Étape 2 — Calculer les limites.**
Lorsque $x\to3^+$, on a $x-3\to0^+$, donc $f(x)\to+\infty$. Lorsque $x\to3^-$, on a $x-3\to0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
La droite d'équation $x=3$ est bien asymptote verticale à la courbe. L'abscisse cherchée est $a=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $\lim_{x\to a^+}f(x)=+\infty$ ou $\lim_{x\to a^-}f(x)=+\infty$, alors la droite d'équation $x=a$ est asymptote verticale à la courbe.

**Étape 2 — Identifier la proposition.**
Ici la limite infinie se produit en $a=2$, donc la droite $x=2$ est asymptote verticale. La proposition D correspond à cette conclusion.

**Étape 3 — Éliminer les distracteurs.**
A et C sont fausses car une asymptote verticale a pour équation $x=a$ et non $y=a$. B est fausse car le point concerné est $2$ et non $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=2$ est asymptote verticale ».`,
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{1}{x+5}$ est définie pour $x\neq-5$ : le dénominateur s'annule en $-5$.

**Étape 2 — Calculer les limites.**
Lorsque $x\to-5^+$, on a $x+5\to0^+$, donc $f(x)\to+\infty$. Lorsque $x\to-5^-$, on a $x+5\to0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
La limite est infinie d'un côté au moins en $a=-5$, donc la droite $x=-5$ est asymptote verticale. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la droite $x=-5$ est asymptote verticale à la courbe de $f(x)=\frac{1}{x+5}$.`,
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{2}{x-4}$ est définie pour $x\neq4$, car son dénominateur s'annule en $x=4$.

**Étape 2 — Calculer les limites.**
Lorsque $x\to4^+$, $x-4\to0^+$, donc $f(x)\to+\infty$. Lorsque $x\to4^-$, $x-4\to0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
La droite $x=4$ est asymptote verticale à la courbe. L'abscisse cherchée est $a=4$. Le coefficient $2$ ne change pas la position de l'asymptote.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Se placer à gauche de $1$.**
Lorsque $x\to1^-$, on a $x<1$, donc $x-1\to0^-$.

**Étape 2 — Calculer l'inverse.**
L'inverse d'une quantité qui tend vers $0^-$ tend vers $-\infty$. Ainsi $\frac{1}{x-1}\to-\infty$.

**Étape 3 — Identifier la proposition.**
La limite vaut $-\infty$, ce qui correspond à la proposition B. A décrit la limite à droite, C et D sont fausses car la limite est infinie.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to1^-}f(x)=-\infty$ ».`,
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{1}{x+2}$ est définie pour $x\neq-2$ : le dénominateur s'annule en $x=-2$.

**Étape 2 — Calculer les limites.**
Lorsque $x\to-2^+$, $x+2\to0^+$, donc $f(x)\to+\infty$. Lorsque $x\to-2^-$, $x+2\to0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
La droite $x=-2$ est asymptote verticale à la courbe. L'abscisse cherchée est $a=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Étudier le dénominateur.**
Pour $x\neq1$, on a $(x-1)^2>0$. Un carré est toujours positif, que $x$ soit à gauche ou à droite de $1$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to1$, $(x-1)^2\to0^+$, donc son inverse tend vers $+\infty$. Ainsi $\lim_{x\to1}f(x)=+\infty$.

**Étape 3 — Identifier la proposition.**
La proposition A correspond à cette limite. B est fausse car la limite n'est pas $0$, C et D sont fausses car la limite est $+\infty$ des deux côtés.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to1}f(x)=+\infty$ ».`,
    r`**Étape 1 — Déterminer le domaine de définition.**
La fonction $f(x)=\frac{x-2}{x-2}$ est définie pour $x\neq2$. Pour tout $x\neq2$, on peut simplifier : $f(x)=1$.

**Étape 2 — Calculer la limite en $2$.**
Puisque $f(x)=1$ pour tout $x\neq2$, on a $\lim_{x\to2}f(x)=1$, une limite finie.

**Étape 3 — Conclure.**
La limite n'est pas infinie, donc la droite $x=2$ n'est pas asymptote verticale : le point $2$ est seulement une valeur interdite. La réponse est négative.

> **Conclusion.** La réponse est « non » : la droite $x=2$ n'est pas asymptote verticale à la courbe de $f(x)=\frac{x-2}{x-2}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : une limite infinie à droite d'un point $a$ suffit pour que $x=a$ soit asymptote verticale. C est vraie : le point $a$ est nécessairement une borne du domaine de définition, souvent une valeur interdite.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : si $\lim_{x\to a}f(x)=0$, la limite est finie et il n'y a pas d'asymptote verticale. D est vraie : en $1^+$, $x-1\to0^+$ donc $f(x)\to+\infty$ ; en $1^-$, $x-1\to0^-$ donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to a^+}f(x)=+\infty$, alors $x=a$ est asymptote verticale », la proposition C : « le point $a$ est une borne du domaine de définition, souvent une valeur interdite » et la proposition D : « pour $f(x)=\frac{1}{x-1}$, on a $\lim_{x\to1^+}f(x)=+\infty$ et $\lim_{x\to1^-}f(x)=-\infty$ ».`,
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{1}{x+3}$ est définie pour $x\neq-3$, car $x+3=0$ donne $x=-3$.

**Étape 2 — Calculer les limites.**
Lorsque $x\to-3^+$, $x+3\to0^+$, donc $f(x)\to+\infty$. Lorsque $x\to-3^-$, $x+3\to0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Identifier la proposition.**
L'asymptote verticale a pour équation $x=-3$, ce qui correspond à C. A et D sont des droites horizontales, B donne $x=3$ qui est la mauvaise valeur.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-3$ ».`,
    r`**Étape 1 — Identifier la valeur interdite.**
La fonction $f(x)=\frac{3x-2}{x+4}$ est définie pour $x\neq-4$, valeur qui annule le dénominateur.

**Étape 2 — Vérifier le numérateur.**
En $x=-4$, le numérateur vaut $3\times(-4)-2=-14$, qui est non nul. La limite en $-4$ est donc infinie : en $-4^+$, $f(x)\to-\infty$ ; en $-4^-$, $f(x)\to+\infty$.

**Étape 3 — Conclure.**
La droite $x=-4$ est asymptote verticale à la courbe. L'abscisse cherchée est $a=-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Étudier le numérateur.**
Lorsque $x\to2^+$, le numérateur $x+1$ tend vers $3$, qui est strictement positif.

**Étape 2 — Étudier le dénominateur.**
Lorsque $x\to2^+$, on a $x>2$, donc $x-2\to0^+$. Le quotient d'une quantité tendant vers $3$ par une quantité tendant vers $0^+$ tend vers $+\infty$.

**Étape 3 — Identifier la proposition.**
Ainsi $\lim_{x\to2^+}f(x)=+\infty$, ce qui correspond à D. A et B sont fausses car la limite est infinie et positive, C est fausse car $x=2$ est bien une asymptote verticale.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to2^+}f(x)=+\infty$ ».`,
    r`**Étape 1 — Étudier le signe du dénominateur.**
Pour $x\neq1$, on a $(x-1)^2>0$. Ce carré tend vers $0^+$ aussi bien lorsque $x\to1^+$ que lorsque $x\to1^-$.

**Étape 2 — Calculer les deux limites.**
L'inverse d'une quantité positive tendant vers $0$ tend vers $+\infty$. Donc $\lim_{x\to1^+}f(x)=+\infty$ et $\lim_{x\to1^-}f(x)=+\infty$.

**Étape 3 — Conclure.**
Les deux limites valent bien $+\infty$ : la courbe s'envole du même côté de l'asymptote $x=1$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $f(x)=\frac{1}{(x-1)^2}$, les limites à gauche et à droite en $1$ valent toutes deux $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : une limite égale à $-\infty$ à gauche de $a$ suffit pour que $x=a$ soit asymptote verticale. B est vraie : $(x-1)^2\to0^+$ donc son inverse tend vers $+\infty$ des deux côtés de $1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la courbe de $f(x)=\frac{1}{x-1}$ a l'asymptote verticale $x=1$ et l'asymptote horizontale $y=0$. D est fausse : une limite finie égale à $3$ ne donne pas d'asymptote verticale.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to a^-}f(x)=-\infty$, alors $x=a$ est asymptote verticale », la proposition B : « pour $f(x)=\frac{1}{(x-1)^2}$, on a $\lim_{x\to1}f(x)=+\infty$ » et la proposition C : « une même courbe peut avoir une asymptote verticale et une asymptote horizontale ».`,
    r`**Étape 1 — Factoriser le dénominateur.**
On a $x^2-1=(x-1)(x+1)$. Les valeurs interdites sont donc $x=1$ et $x=-1$.

**Étape 2 — Vérifier le numérateur en chaque valeur.**
En $x=1$, le numérateur vaut $2\times1+1=3\neq0$. En $x=-1$, il vaut $2\times(-1)+1=-1\neq0$. Les deux valeurs donnent une limite infinie, donc deux asymptotes verticales $x=-1$ et $x=1$.

**Étape 3 — Conclure.**
La plus grande valeur interdite donnant une asymptote verticale est $a=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
On a $x^2+3x+2=(x+1)(x+2)$ et $x^2-1=(x+1)(x-1)$. Pour $x\neq-1$, on peut simplifier : $f(x)=\frac{x+2}{x-1}$.

**Étape 2 — Étudier chaque valeur interdite.**
En $x=-1$, la limite de $\frac{x+2}{x-1}$ vaut $\frac{1}{-2}=-\frac12$, qui est finie : il n'y a pas d'asymptote verticale. En $x=1$, le numérateur simplifié tend vers $3$ et le dénominateur vers $0$, donc $f(x)\to\pm\infty$.

**Étape 3 — Conclure.**
La seule valeur interdite donnant une asymptote verticale est $a=1$. La valeur $-1$ est éliminable.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Étudier le numérateur.**
Lorsque $x\to-1$, le numérateur $2x-1$ tend vers $-3$, qui est strictement négatif.

**Étape 2 — Étudier le dénominateur.**
Pour $x\neq-1$, on a $(x+1)^2>0$ et $(x+1)^2\to0^+$ lorsque $x\to-1$, des deux côtés. Le quotient tend donc vers $-\infty$.

**Étape 3 — Identifier la proposition.**
Ainsi $\lim_{x\to-1}f(x)=-\infty$, ce qui correspond à C. A est fausse car le signe est négatif, B est fausse car la limite est infinie, D est fausse car $x=-1$ est bien une asymptote verticale.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to-1}f(x)=-\infty$ ».`,
    r`**Étape 1 — Factoriser le dénominateur.**
On a $x^2-1=(x-1)(x+1)$. Pour $x\neq-1$, on peut simplifier : $f(x)=\frac{x+1}{(x-1)(x+1)}=\frac{1}{x-1}$.

**Étape 2 — Calculer la limite en $-1$.**
Lorsque $x\to-1$, on a $\frac{1}{x-1}\to\frac{1}{-2}=-\frac12$, une limite finie.

**Étape 3 — Conclure.**
La limite en $-1$ n'est pas infinie, donc $x=-1$ n'est pas asymptote verticale : c'est une valeur interdite éliminable. La courbe admet seulement l'asymptote verticale $x=1$.

> **Conclusion.** La réponse est « non » : la droite $x=-1$ n'est pas asymptote verticale à la courbe de $f(x)=\frac{x+1}{x^2-1}$.`,
    r`**Étape 1 — Réfuter A et vérifier B.**
A est fausse : une asymptote verticale a pour équation $x=a$ et non $y=a$. B est vraie : en $-2^+$, $x+2\to0^+$ et le numérateur vaut $1$, donc $f(x)\to+\infty$.

**Étape 2 — Vérifier C et D.**
C est vraie : en $-2^-$, $x+2\to0^-$, donc $f(x)\to-\infty$. D est vraie : en $0^+$, $\frac1x\to+\infty$ et en $0^-$, $\frac1x\to-\infty$, donc $x=0$ est asymptote verticale à la courbe de $g$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « pour $f(x)=\frac{1}{x+2}$, on a $\lim_{x\to-2^+}f(x)=+\infty$ », la proposition C : « pour $f(x)=\frac{1}{x+2}$, on a $\lim_{x\to-2^-}f(x)=-\infty$ » et la proposition D : « la droite $x=0$ est asymptote verticale à la courbe de $g(x)=\frac{1}{x}$ ».`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
On a $x^2-5x+6=(x-2)(x-3)$ et $x^2-4=(x-2)(x+2)$. Pour $x\neq2$, on peut simplifier : $f(x)=\frac{x-3}{x+2}$.

**Étape 2 — Étudier chaque valeur interdite.**
En $x=2$, la limite de $\frac{x-3}{x+2}$ vaut $\frac{-1}{4}=-\frac14$, qui est finie : pas d'asymptote verticale. En $x=-2$, le numérateur simplifié tend vers $-5$ et le dénominateur vers $0$, donc $f(x)\to\pm\infty$.

**Étape 3 — Conclure.**
La seule valeur interdite donnant une asymptote verticale est $a=-2$. La valeur $2$ est éliminable.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
  "tle-continuite-p5-s2": [
    r`**Étape 1 — Calculer l'écart à la droite.**
Pour $f(x)=2x+1+\frac{1}{x}$, on a $f(x)-(2x+1)=\frac{1}{x}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to0$. Donc $f(x)-(2x+1)\to0$.

**Étape 3 — Conclure.**
La droite $y=2x+1$ est asymptote oblique en $+\infty$, donc $a=2$ et $b=1$. La pente cherchée est $a=2$. On vérifie que l'écart vertical entre la courbe et la droite vaut $\frac{1}{x}$, qui devient très petit lorsque $x$ augmente.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition.**
Si $a\neq0$, $b$ réels et $\lim_{x\to+\infty}\bigl(f(x)-(ax+b)\bigr)=0$, alors la droite d'équation $y=ax+b$ est asymptote oblique à la courbe en $+\infty$.

**Étape 2 — Identifier la proposition.**
Ici $a=2$ et $b=1$, et l'écart tend vers $0$, donc $y=2x+1$ est asymptote oblique. La proposition A correspond à cette conclusion.

**Étape 3 — Éliminer les distracteurs.**
B est fausse car une asymptote horizontale a pour équation $y=L$ avec une pente nulle. C est fausse car l'équation d'une asymptote verticale est $x=a$. D est fausse car une asymptote existe bien.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x+1$ est asymptote oblique à la courbe en $+\infty$ ».`,
    r`**Étape 1 — Calculer l'écart à la droite.**
Pour $f(x)=3x-2+\frac{1}{x}$, on a $f(x)-(3x-2)=\frac{1}{x}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to0$, donc l'écart $f(x)-(3x-2)$ tend vers $0$.

**Étape 3 — Conclure.**
La droite $y=3x-2$ est asymptote oblique à la courbe en $+\infty$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la droite $y=3x-2$ est asymptote oblique à la courbe de $f(x)=3x-2+\frac{1}{x}$ en $+\infty$.`,
    r`**Étape 1 — Calculer l'écart à la droite.**
On a $f(x)-(x+5)=\frac{1}{x-1}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $x-1\to+\infty$, donc $\frac{1}{x-1}\to0$. Ainsi la droite $y=x+5$ est asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=1$ et $b=5$. L'ordonnée à l'origine cherchée est $b=5$. Pour $x=100$, l'écart vaut $\frac{1}{99}\approx0{,}01$, ce qui montre que la courbe est très proche de la droite.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer l'écart à $y=2x+3$.**
On a $f(x)-(2x+3)=\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to0$.

**Étape 2 — Identifier l'asymptote.**
La droite $y=2x+3$ est donc asymptote oblique à la courbe en $+\infty$, car $f(x)-(2x+3)\to0$.

**Étape 3 — Identifier la proposition.**
L'asymptote est $y=2x+3$, ce qui correspond à C. A est une droite horizontale, B oublie le terme $3$, D est une asymptote verticale.

> **Conclusion.** La bonne réponse est la proposition C : « $y=2x+3$ ».`,
    r`**Étape 1 — Calculer l'écart à la droite.**
On a $f(x)-(4x+7)=\frac{1}{x^2}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $\frac{1}{x^2}\to0$. La droite $y=4x+7$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=4$ et $b=7$. L'ordonnée à l'origine cherchée est $b=7$. Pour $x=10$, l'écart vaut $\frac{1}{100}=0{,}01$, ce qui confirme que la courbe se rapproche de la droite $y=4x+7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Calculer l'écart à l'asymptote.**
Pour $f(x)=x+2+\frac{1}{x}$, on a $f(x)-(x+2)=\frac{1}{x}$.

**Étape 2 — Étudier le signe de l'écart.**
Pour $x>0$, $\frac{1}{x}>0$, donc $f(x)-(x+2)>0$, c'est-à-dire $f(x)>x+2$. La courbe est au-dessus de la droite $y=x+2$.

**Étape 3 — Identifier la proposition.**
La courbe est au-dessus de l'asymptote $y=x+2$, ce qui correspond à B. A est faux car le signe est positif, C et D sont fausses car la courbe n'est pas confondue avec la droite.

> **Conclusion.** La bonne réponse est la proposition B : « au-dessus de l'asymptote $y=x+2$ ».`,
    r`**Étape 1 — Calculer l'écart à l'asymptote.**
Pour $f(x)=2x+1+\frac{3}{x}$, on a $f(x)-(2x+1)=\frac{3}{x}$.

**Étape 2 — Étudier le signe pour $x<0$.**
Lorsque $x<0$, $\frac{3}{x}<0$, donc $f(x)-(2x+1)<0$, soit $f(x)<2x+1$. La courbe est en dessous de l'asymptote.

**Étape 3 — Conclure.**
La courbe n'est pas au-dessus de son asymptote pour $x<0$. La réponse est négative.

> **Conclusion.** La réponse est « non » : pour $x<0$, la courbe de $f(x)=2x+1+\frac{3}{x}$ est en dessous de son asymptote oblique $y=2x+1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de l'asymptote oblique en $+\infty$ : vrai. B est la définition en $-\infty$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : une asymptote oblique a pour équation $y=ax+b$ avec $a\neq0$, et non $x=a$ qui est l'équation d'une asymptote verticale. D est vraie : $f(x)-(ax+b)\to0$ signifie précisément que l'écart vertical entre la courbe et la droite tend vers $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\lim_{x\to+\infty}(f(x)-(ax+b))=0$ avec $a\neq0$, alors $y=ax+b$ est asymptote oblique en $+\infty$ », la proposition B : « si $\lim_{x\to-\infty}(f(x)-(ax+b))=0$ avec $a\neq0$, alors $y=ax+b$ est asymptote oblique en $-\infty$ » et la proposition D : « dire que $f(x)-(ax+b)\to0$ signifie que l'écart vertical entre la courbe et la droite tend vers $0$ ».`,
    r`**Étape 1 — Calculer l'écart à $y=3x-1$.**
On a $f(x)-(3x-1)=3x-1+\frac{2}{x+1}-(3x-1)=\frac{2}{x+1}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $x+1\to+\infty$, donc $\frac{2}{x+1}\to0$. La droite $y=3x-1$ est asymptote oblique en $+\infty$.

**Étape 3 — Identifier la proposition.**
L'asymptote est $y=3x-1$, ce qui correspond à D. A et B sont fausses car l'ordonnée à l'origine est $-1$, C est fausse car la pente vaut $3$ et non $2$.

> **Conclusion.** La bonne réponse est la proposition D : « $y=3x-1$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{x^2+2x+3}{x}=\frac{x^2}{x}+\frac{2x}{x}+\frac{3}{x}=x+2+\frac{3}{x}$.

**Étape 2 — Identifier l'asymptote.**
On a $f(x)-(x+2)=\frac{3}{x}\to0$ lorsque $x\to+\infty$. La droite $y=x+2$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=1$ et $b=2$. L'ordonnée à l'origine cherchée est $b=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{x^2+1}{x}=x+\frac{1}{x}$.

**Étape 2 — Calculer l'écart à $y=x$.**
On a $f(x)-x=\frac{1}{x}$, et $\frac{1}{x}\to0$ lorsque $x\to+\infty$. La droite $y=x$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Identifier la proposition.**
L'asymptote est la droite $y=x$, ce qui correspond à A. B est fausse car la limite de $f$ en $+\infty$ est $+\infty$, C est fausse car $f(x)-(x+1)=\frac{1}{x}-1\to-1\neq0$, D est fausse car une asymptote existe.

> **Conclusion.** La bonne réponse est la proposition A : « pour asymptote oblique la droite $y=x$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{2x^2+x+1}{x}=2x+1+\frac{1}{x}$.

**Étape 2 — Calculer l'écart à la droite.**
On a $f(x)-(2x+1)=\frac{1}{x}$. Lorsque $x\to+\infty$, $\frac{1}{x}\to0$.

**Étape 3 — Conclure.**
La droite $y=2x+1$ est asymptote oblique à la courbe en $+\infty$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la droite $y=2x+1$ est asymptote oblique à la courbe de $f(x)=\frac{2x^2+x+1}{x}$ en $+\infty$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : dans $y=ax+b$, le coefficient $a=2$ est non nul, donc la droite est oblique. C est vraie : $f(x)-(3x-2)=\frac{1}{x}$ et $\frac{1}{x}\to0$ en $+\infty$ comme en $-\infty$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $y=5$ est une droite horizontale, donc une asymptote horizontale et non oblique. D est vraie : c'est la traduction de la définition de l'asymptote oblique.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la droite d'équation $y=2x+3$ est oblique car $a=2\neq0$ », la proposition C : « pour $f(x)=3x-2+\frac{1}{x}$, la droite $y=3x-2$ est asymptote oblique en $+\infty$ et en $-\infty$ » et la proposition D : « si $f(x)-(ax+b)\to0$ en $+\infty$, alors la courbe se rapproche de la droite $y=ax+b$ lorsque $x\to+\infty$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{2x^2+3x+1}{x}=2x+3+\frac{1}{x}$.

**Étape 2 — Identifier l'asymptote.**
On a $f(x)-(2x+3)=\frac{1}{x}\to0$ lorsque $x\to+\infty$. La droite $y=2x+3$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=2$ et $b=3$. L'ordonnée à l'origine cherchée est $b=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{2x^2-x+3}{x}=2x-1+\frac{3}{x}$.

**Étape 2 — Identifier l'asymptote.**
On a $f(x)-(2x-1)=\frac{3}{x}\to0$ lorsque $x\to+\infty$. La droite $y=2x-1$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=2$ et $b=-1$. L'ordonnée à l'origine cherchée est $b=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer l'écart à $y=x$.**
Pour $f(x)=x+\frac{2}{x}$, on a $f(x)-x=\frac{2}{x}$.

**Étape 2 — Étudier le signe pour $x>0$.**
Lorsque $x>0$, $\frac{2}{x}>0$, donc $f(x)-x>0$, soit $f(x)>x$. La courbe est au-dessus de la droite $y=x$.

**Étape 3 — Identifier la proposition.**
La courbe est au-dessus de son asymptote oblique $y=x$, ce qui correspond à C. A est faux car le signe est positif, B est faux car la courbe n'est pas confondue avec la droite, D est faux car $y=x$ est bien une asymptote oblique.

> **Conclusion.** La bonne réponse est la proposition C : « au-dessus de son asymptote oblique $y=x$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, on a $f(x)=\frac{x^2+3x+1}{x}=x+3+\frac{1}{x}$.

**Étape 2 — Identifier la véritable asymptote.**
On a $f(x)-(x+3)=\frac{1}{x}\to0$ en $+\infty$, donc l'asymptote oblique est $y=x+3$ et non $y=x+1$.

**Étape 3 — Conclure.**
La droite $y=x+1$ n'est pas l'asymptote de la courbe en $+\infty$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la droite $y=x+1$ n'est pas asymptote oblique à la courbe de $f(x)=\frac{x^2+3x+1}{x}$ ; l'asymptote est $y=x+3$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $x\neq0$, $\frac{x^2+1}{x}-x=\frac{x^2+1-x^2}{x}=\frac{1}{x}$. B est vraie : $\frac{1}{x}\to0$ en $+\infty$ et en $-\infty$, donc $y=x$ est asymptote oblique aux deux bouts.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $f(x)-(2x+1)=\frac{3}{x-1}$ et $\frac{3}{x-1}\to0$ en $+\infty$ comme en $-\infty$, donc $y=2x+1$ est asymptote oblique aux deux bouts. D est fausse : une asymptote oblique a pour équation $y=ax+b$ avec $a\neq0$, et non $y=b$ qui est horizontal.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=\frac{x^2+1}{x}$, on a $f(x)-x=\frac{1}{x}$ », la proposition B : « pour $f(x)=\frac{x^2+1}{x}$, la droite $y=x$ est asymptote oblique en $+\infty$ et en $-\infty$ » et la proposition C : « si $f(x)=2x+1+\frac{3}{x-1}$, alors la droite $y=2x+1$ est asymptote oblique en $+\infty$ et en $-\infty$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On a $x^2-3x+2=(x-1)(x-2)$. Pour $x\neq1$, on peut simplifier : $f(x)=\frac{(x-1)(x-2)}{x-1}=x-2$.

**Étape 2 — Identifier l'asymptote.**
Pour $x\neq1$, $f(x)-(x-2)=0$, donc $\lim_{x\to+\infty}\bigl(f(x)-(x-2)\bigr)=0$. La droite $y=x-2$ est asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
Dans $y=ax+b$, on lit $a=1$ et $b=-2$. L'ordonnée à l'origine cherchée est $b=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
  "tle-continuite-p5-s3": [
    r`**Étape 1 — Écrire le quotient $f(x)/x$.**
Pour $f(x)=\frac{x^2+1}{x-1}$ et $x\neq0$, on a $\frac{f(x)}{x}=\frac{x^2+1}{x(x-1)}$.

**Étape 2 — Calculer la limite.**
En $+\infty$, le quotient est équivalent à $\frac{x^2}{x^2}=1$, donc $\lim_{x\to+\infty}\frac{f(x)}{x}=1$.

**Étape 3 — Conclure.**
La méthode donne $a=1$. La valeur cherchée est $a=1$. On vérifie que $a$ est bien un réel non nul, ce qui autorise la suite du calcul de $b$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la première étape de la méthode.**
On calcule $a=\lim_{x\to+\infty}\frac{f(x)}{x}$. Si $a$ est un réel non nul, on cherche ensuite $b$.

**Étape 2 — Interpréter une limite infinie.**
Si $\lim_{x\to+\infty}\frac{f(x)}{x}=+\infty$, il n'existe aucun réel $a$ tel que $f(x)-(ax+b)\to0$. Il n'y a donc pas d'asymptote oblique : la courbe admet une branche parabolique de direction l'axe des ordonnées.

**Étape 3 — Identifier la proposition.**
La proposition B correspond à cette situation. A est fausse car une asymptote oblique exigerait un $a$ fini, C est fausse car le quotient ne tend pas vers $0$ et D est fausse car $a$ n'est pas nul.

> **Conclusion.** La bonne réponse est la proposition B : « il n'y a pas d'asymptote oblique en $+\infty$, on parle alors de branche parabolique ».`,
    r`**Étape 1 — Calculer l'écart à la droite.**
Pour $f(x)=x+1+\frac{2}{x-1}$, on a $f(x)-(x+1)=\frac{2}{x-1}$.

**Étape 2 — Calculer la limite.**
Lorsque $x\to+\infty$, $x-1\to+\infty$, donc $\frac{2}{x-1}\to0$. L'écart entre la courbe et la droite tend vers $0$.

**Étape 3 — Conclure.**
La droite $y=x+1$ est asymptote oblique à la courbe en $+\infty$, car on a bien $a=1\neq0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la droite $y=x+1$ est asymptote oblique à la courbe de $f(x)=x+1+\frac{2}{x-1}$ en $+\infty$.`,
    r`**Étape 1 — Calculer $f(x)-ax$.**
Avec $a=1$, on a $f(x)-x=\frac{x^2+1}{x-1}-x=\frac{x^2+1-x(x-1)}{x-1}=\frac{x+1}{x-1}$.

**Étape 2 — Calculer la limite en $+\infty$.**
En divisant numérateur et dénominateur par $x$, on obtient $\frac{x+1}{x-1}=\frac{1+\frac1x}{1-\frac1x}\to\frac{1+0}{1-0}=1$.

**Étape 3 — Conclure.**
Ainsi $b=\lim_{x\to+\infty}\bigl(f(x)-x\bigr)=1$. La valeur cherchée est $b=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $a$.**
On a $\frac{f(x)}{x}=\frac{x^2+1}{x(x-1)}\to1$ en $+\infty$, donc $a=1$.

**Étape 2 — Calculer $b$.**
On a $f(x)-x=\frac{x+1}{x-1}\to1$ en $+\infty$, donc $b=1$. La méthode donne l'asymptote $y=ax+b=x+1$.

**Étape 3 — Identifier la proposition.**
L'asymptote est $y=x+1$, ce qui correspond à D. A oublie $b$, B et C donnent une mauvaise ordonnée à l'origine.

> **Conclusion.** La bonne réponse est la proposition D : « $y=x+1$ ».`,
    r`**Étape 1 — Simplifier $f(x)-ax$.**
Avec $f(x)=\frac{3x^2-2x+5}{x}$ et $a=3$, on a $f(x)-3x=\frac{3x^2-2x+5-3x^2}{x}=\frac{-2x+5}{x}$.

**Étape 2 — Calculer la limite.**
On peut écrire $\frac{-2x+5}{x}=-2+\frac{5}{x}$. Lorsque $x\to+\infty$, $\frac{5}{x}\to0$, donc la limite vaut $-2$.

**Étape 3 — Conclure.**
Ainsi $b=-2$ et l'asymptote oblique est $y=3x-2$. La valeur cherchée est $b=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $f(x)-ax$.**
Avec $a=1$, on a $f(x)-x=\frac{x^2+1-x(x-1)}{x-1}=\frac{x+1}{x-1}$.

**Étape 2 — Calculer la limite.**
En $+\infty$, $\frac{x+1}{x-1}=\frac{1+\frac1x}{1-\frac1x}\to1$. Donc $b=1$.

**Étape 3 — Identifier la proposition.**
La limite vaut $b=1$, ce qui correspond à C. A est faux car le numérateur $x+1$ est de degré $1$ comme le dénominateur, B est faux car la limite est positive, D est faux car la limite est finie.

> **Conclusion.** La bonne réponse est la proposition C : « $b=1$ ».`,
    r`**Étape 1 — Trouver $a$ et $b$.**
Pour $f(x)=2x+3+\frac{1}{x}$, on a $\frac{f(x)}{x}=2+\frac{3}{x}+\frac{1}{x^2}\to2$, donc $a=2$. Puis $f(x)-2x=3+\frac{1}{x}\to3$, donc $b=3$.

**Étape 2 — En déduire l'asymptote.**
La méthode donne l'asymptote oblique $y=2x+3$ et non $y=2x$.

**Étape 3 — Conclure.**
La droite $y=2x$ n'est pas l'asymptote de la courbe : l'écart $f(x)-2x=3+\frac1x$ tend vers $3$ et non vers $0$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la droite $y=2x$ n'est pas asymptote oblique à la courbe de $f(x)=2x+3+\frac{1}{x}$ ; l'asymptote est $y=2x+3$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : la méthode commence par le calcul de $a=\lim_{x\to+\infty}\frac{f(x)}{x}$. B est vraie : si $a\neq0$ et si $b=\lim_{x\to+\infty}(f(x)-ax)$ est réel, alors $f(x)-(ax+b)\to0$, donc $y=ax+b$ est asymptote oblique.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : si $b=+\infty$, l'écart $f(x)-(ax+b)$ ne tend pas vers $0$, donc la droite n'est pas une asymptote. D est fausse : lorsque $a=0$, la droite $y=b$ est horizontale, donc une asymptote horizontale et non oblique.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on calcule d'abord $a=\lim_{x\to+\infty}\frac{f(x)}{x}$ », la proposition B : « si $a$ est un réel non nul et si $b=\lim_{x\to+\infty}(f(x)-ax)$ est un réel, alors $y=ax+b$ est asymptote oblique en $+\infty$ » et la proposition C : « si $b=+\infty$, alors la droite d'équation $y=ax+b$ n'est pas une asymptote oblique ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$, $f(x)=\frac{2x^2-x+3}{x}=2x-1+\frac{3}{x}$.

**Étape 2 — Identifier l'asymptote.**
On a $f(x)-(2x-1)=\frac{3}{x}\to0$ en $+\infty$. La méthode donne $a=2$ et $b=-1$, donc l'asymptote est $y=2x-1$.

**Étape 3 — Identifier la proposition.**
L'asymptote est $y=2x-1$, ce qui correspond à A. B, C et D se trompent sur la valeur de $b$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x-1$ ».`,
    r`**Étape 1 — Calculer $f(x)-ax$.**
Avec $f(x)=\frac{2x^2+5x-1}{x+1}$ et $a=2$, on a $f(x)-2x=\frac{2x^2+5x-1-2x(x+1)}{x+1}=\frac{3x-1}{x+1}$.

**Étape 2 — Calculer la limite.**
En $+\infty$, $\frac{3x-1}{x+1}=\frac{3-\frac1x}{1+\frac1x}\to3$. Donc $b=3$.

**Étape 3 — Conclure.**
La méthode donne l'asymptote oblique $y=2x+3$. La valeur cherchée est $b=3$. On vérifie que $f(x)=2x+3-\frac{4}{x+1}$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $a$.**
On a $\frac{f(x)}{x}=\frac{x^2+3x+1}{x(x+1)}$. En $+\infty$, ce quotient tend vers $1$, donc $a=1$.

**Étape 2 — Calculer $b$.**
On a $f(x)-x=\frac{x^2+3x+1-x(x+1)}{x+1}=\frac{2x+1}{x+1}$. En $+\infty$, cette expression tend vers $2$, donc $b=2$.

**Étape 3 — Identifier la proposition.**
La méthode donne $a=1$ et $b=2$, donc l'asymptote est $y=x+2$. Cela correspond à B. A, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $a=1$ et $b=2$, donc $y=x+2$ ».`,
    r`**Étape 1 — Calculer $a$.**
Pour $f(x)=\frac{2x^2+1}{x}$, on a $\frac{f(x)}{x}=\frac{2x^2+1}{x^2}=2+\frac{1}{x^2}$. En $+\infty$, cette limite vaut $2$, donc $a=2$.

**Étape 2 — Calculer $b$.**
On a $f(x)-2x=\frac{2x^2+1-2x^2}{x}=\frac{1}{x}\to0$ en $+\infty$, donc $b=0$. L'asymptote est $y=2x$.

**Étape 3 — Conclure.**
Comme $a=2\neq0$ et $b=0$ sont réels, la courbe admet bien une asymptote oblique en $+\infty$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=\frac{2x^2+1}{x}$ admet l'asymptote oblique $y=2x$ en $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\frac{f(x)}{x}=\frac{x^2+1}{x(x-1)}\to1$, donc $a=1$. B est vraie : $f(x)-x=\frac{x+1}{x-1}\to1$, donc $b=1$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : l'asymptote est $y=x+1$ et non $y=x+2$. D est vraie : pour $g(x)=\frac{3x-1}{x+2}$, $\frac{g(x)}{x}\to0$, donc $a=0$ ; la courbe admet une asymptote horizontale $y=3$ et non une asymptote oblique.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=\frac{x^2+1}{x-1}$, on a $a=1$ », la proposition B : « pour $f(x)=\frac{x^2+1}{x-1}$, on a $b=1$ » et la proposition D : « pour $g(x)=\frac{3x-1}{x+2}$, on a $a=0$ et il n'y a pas d'asymptote oblique ».`,
    r`**Étape 1 — Calculer $f(x)-ax$.**
Avec $f(x)=\frac{2x^2+3}{x-1}$ et $a=2$, on a $f(x)-2x=\frac{2x^2+3-2x(x-1)}{x-1}=\frac{2x+3}{x-1}$.

**Étape 2 — Calculer la limite.**
En $+\infty$, $\frac{2x+3}{x-1}=\frac{2+\frac3x}{1-\frac1x}\to2$. Donc $b=2$.

**Étape 3 — Conclure.**
La méthode donne l'asymptote oblique $y=2x+2$. La valeur cherchée est $b=2$. On vérifie que $f(x)=2x+2+\frac{5}{x-1}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier $f(x)-ax$.**
Avec $f(x)=\frac{x^3-2x^2+1}{x^2}$ et $a=1$, on a $f(x)-x=\frac{x^3-2x^2+1-x^3}{x^2}=\frac{-2x^2+1}{x^2}$.

**Étape 2 — Calculer la limite.**
On peut écrire $\frac{-2x^2+1}{x^2}=-2+\frac{1}{x^2}$. Lorsque $x\to+\infty$, $\frac{1}{x^2}\to0$, donc la limite vaut $-2$.

**Étape 3 — Conclure.**
Ainsi $b=-2$ et l'asymptote oblique est $y=x-2$. La valeur cherchée est $b=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $a$.**
Pour $f(x)=\frac{2x+1}{x-1}$, on a $\frac{f(x)}{x}=\frac{2x+1}{x(x-1)}$. Le degré du dénominateur est supérieur à celui du numérateur, donc la limite en $+\infty$ est $a=0$.

**Étape 2 — Calculer $b$.**
Comme $a=0$, $b=\lim_{x\to+\infty}f(x)=\lim_{x\to+\infty}\frac{2x+1}{x-1}=2$. La droite $y=2$ est donc une asymptote horizontale.

**Étape 3 — Identifier la proposition.**
On obtient $a=0$ et $b=2$ : il n'y a pas d'asymptote oblique, mais une asymptote horizontale $y=2$. Cela correspond à D. A, B et C sont fausses car $a=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $a=0$ et $b=2$, donc pas d'asymptote oblique mais une asymptote horizontale $y=2$ ».`,
    r`**Étape 1 — Calculer $a$ et $b$.**
Pour $f(x)=\frac{x^2+x}{x-1}$, on a $\frac{f(x)}{x}=\frac{x^2+x}{x(x-1)}\to1$, donc $a=1$. Puis $f(x)-x=\frac{x^2+x-x(x-1)}{x-1}=\frac{2x}{x-1}\to2$, donc $b=2$.

**Étape 2 — En déduire l'asymptote.**
La méthode donne l'asymptote oblique $y=x+2$ et non $y=x+1$. En effet, $f(x)-(x+1)=\frac{2x}{x-1}-1=\frac{x+1}{x-1}\to1\neq0$.

**Étape 3 — Conclure.**
La droite $y=x+1$ n'est pas asymptote à la courbe en $+\infty$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la droite $y=x+1$ n'est pas asymptote oblique à la courbe de $f(x)=\frac{x^2+x}{x-1}$ ; l'asymptote est $y=x+2$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : $f(x)-(x+1)=\frac{2}{x-1}\to0$, donc $y=x+1$ est asymptote oblique. C est vraie : pour $g(x)=2x+3+\frac{1}{x}$, $\frac{g(x)}{x}\to2$ et $g(x)-2x=3+\frac1x\to3$, donc $a=2$ et $b=3$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : on a $b=1$ et non $b=2$, car $f(x)-x=\frac{x+1}{x-1}\to1$. D est vraie : $\frac{h(x)}{x}=\frac{3x-1}{x(x+2)}\to0$, donc $a=0$ : la courbe de $h$ a une asymptote horizontale $y=3$, pas d'asymptote oblique.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=\frac{x^2+1}{x-1}=\frac{2}{x-1}+x+1$, la droite $y=x+1$ est asymptote oblique », la proposition C : « pour $g(x)=2x+3+\frac{1}{x}$, on obtient $a=2$ et $b=3$ » et la proposition D : « pour $h(x)=\frac{3x-1}{x+2}=3-\frac{7}{x+2}$, on obtient $a=0$, donc pas d'asymptote oblique ».`,
    r`**Étape 1 — Calculer $f(x)-ax$.**
Avec $f(x)=\frac{3x^2+2x+1}{x+1}$ et $a=3$, on a $f(x)-3x=\frac{3x^2+2x+1-3x(x+1)}{x+1}=\frac{-x+1}{x+1}$.

**Étape 2 — Calculer la limite.**
En $+\infty$, $\frac{-x+1}{x+1}=\frac{-1+\frac1x}{1+\frac1x}\to-1$. Donc $b=-1$.

**Étape 3 — Conclure.**
La méthode donne l'asymptote oblique $y=3x-1$. La valeur cherchée est $b=-1$. On vérifie que $f(x)=3x-1+\frac{2}{x+1}$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
  ],
  "tle-continuite-p9-s0": [
    r`**Étape 1 — Factoriser le numérateur.**
Pour $x\ne1$, $x^2-1=(x-1)(x+1)$, donc $f(x)=\frac{(x-1)(x+1)}{x-1}=x+1$.

**Étape 2 — Calculer la limite.**
Quand $x$ tend vers $1$, $f(x)=x+1$ tend vers $2$. La limite en $1$ vaut donc $2$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $2$ ». La proposition D est fausse : la limite en $1$ ne dépend pas de la valeur $f(1)$, qui n'est pas définie ici. Les propositions B et C sont fausses d'après le calcul. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Factoriser.**
Pour $x\ne2$, $x^2-4=(x-2)(x+2)$, donc $\frac{x^2-4}{x-2}=x+2$.

**Étape 2 — Calculer la limite.**
Quand $x$ tend vers $2$, $x+2$ tend vers $4$. La limite vaut donc $4$.

**Étape 3 — Vérifier.**
La fonction n'est pas définie en $2$, mais cela n'empêche pas la limite d'exister en $2$. On vérifie avec $x=2.1$ : $\frac{2.1^2-4}{2.1-2}=\frac{0.41}{0.1}=4.1$, proche de $4$.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Séparer les côtés en $0$.**
Pour $x>0$, $\frac{1}{x}\to+\infty$ quand $x\to0^+$. Pour $x<0$, $\frac{1}{x}\to-\infty$ quand $x\to0^-$.

**Étape 2 — Identifier la proposition correcte.**
Les limites à droite et à gauche sont différentes : la limite en $0$ n'existe pas. C'est la proposition B : « n'existe pas : la limite à droite vaut $+\infty$ et la limite à gauche vaut $-\infty$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $+\infty$ n'est que la limite à droite. La proposition C est fausse : $\frac{1}{x}$ ne tend pas vers $0$ en $0$. La proposition D est fausse : on n'écrit jamais $\infty$ sans signe, et la limite n'existe pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « n'existe pas : la limite à droite vaut $+\infty$ et la limite à gauche vaut $-\infty$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $x\ne0$, $x^2>0$ et $\frac{1}{x^2}\to+\infty$ quand $x\to0$ : A est vraie.

**Étape 2 — Éliminer B.**
La proposition B est fausse : $\frac{1}{x}$ n'a pas de limite en $0$, car la limite à gauche vaut $-\infty$ et la limite à droite vaut $+\infty$.

**Étape 3 — Vérifier C et éliminer D.**
La limite en $a$ ne dépend que des valeurs de $f$ au voisinage de $a$, pas de $f(a)$ : C est vraie. La proposition D est fausse : $\frac{x^2-1}{x-1}$ n'est pas définie en $1$ mais admet la limite $2$ en $1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim_{x\to0}\frac{1}{x^2}=+\infty$ » et C : « La limite en $a$ de $f$ ne dépend pas de $f(a)$. ».`,
    r`**Étape 1 — Identifier la forme.**
Quand $x$ tend vers $+\infty$, le dénominateur $x$ devient arbitrairement grand.

**Étape 2 — Calculer.**
$\lim_{x\to+\infty}\frac{1}{x}=0$.

**Étape 3 — Vérifier.**
Pour $x=1000$, $\frac{1}{x}=0.001$ ; pour $x=10^6$, $\frac{1}{x}=10^{-6}$ : la valeur se rapproche bien de $0$. On n'écrit pas $\frac{1}{+\infty}=0$ comme une règle sur les nombres, mais le résultat est bien $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler les formes indéterminées.**
Les formes indéterminées usuelles sont $+\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$.

**Étape 2 — Identifier la proposition correcte.**
$0\times\infty$ est une forme indéterminée : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
$+\infty+\infty=+\infty$ n'est pas indéterminé. $\frac{1}{+\infty}=0$ n'est pas indéterminé. $+\infty\times2=+\infty$ n'est pas indéterminé. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0\times\infty$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$+\infty-\infty$ est une forme indéterminée : A est vraie. $0\times\infty$ est aussi une forme indéterminée : B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : $\frac{\infty}{\infty}$ est une forme indéterminée, on ne peut pas écrire $\frac{\infty}{\infty}=1$.

**Étape 3 — Vérifier D.**
On n'écrit jamais « $\lim f=\infty$ » sans préciser $+\infty$ ou $-\infty$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $+\infty-\infty$ est une forme indéterminée. », B : « $0\times\infty$ est une forme indéterminée. » et D : « On n'écrit jamais « $\lim f=\infty$ » sans préciser $+\infty$ ou $-\infty$. ».`,
    r`**Étape 1 — Simplifier pour $x\ne1$.**
Pour $x\ne1$, $f(x)=\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1$.

**Étape 2 — Calculer la limite.**
Quand $x$ tend vers $1$, $x+1$ tend vers $2$. La limite de $f$ en $1$ est donc $2$.

**Étape 3 — Comparer avec $f(1)$.**
On a $f(1)=5$, mais la limite en $1$ ne dépend pas de la valeur en $1$ : elle vaut $2$. La valeur $f(1)=5$ modifie seulement la continuité de $f$ en $1$, pas sa limite.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier.**
Pour $x\ne1$, $f(x)=\frac{x^2-1}{x-1}=x+1$.

**Étape 2 — Calculer la limite.**
Quand $x$ tend vers $1$, $x+1$ tend vers $2$. La limite existe et vaut $2$.

**Étape 3 — Conclure.**
La réponse est « oui ». Le fait que $f(1)$ ne soit pas définie n'empêche pas la limite d'exister en $1$. On peut d'ailleurs prolonger $f$ par continuité en $1$ en posant $f(1)=2$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser l'expression conjuguée.**
Pour $x<0$, $\sqrt{x^2+1}+x=\frac{(\sqrt{x^2+1}+x)(\sqrt{x^2+1}-x)}{\sqrt{x^2+1}-x}=\frac{x^2+1-x^2}{\sqrt{x^2+1}-x}=\frac{1}{\sqrt{x^2+1}-x}$.

**Étape 2 — Calculer la limite.**
Quand $x\to-\infty$, $\sqrt{x^2+1}\to+\infty$ et $-x\to+\infty$, donc le dénominateur tend vers $+\infty$. Ainsi $\frac{1}{\sqrt{x^2+1}-x}\to0$.

**Étape 3 — Vérifier.**
On a bien utilisé $\sqrt{x^2}=|x|=-x$ pour $x<0$. La limite est $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[0,2]$ et $2$ est compris entre $f(0)=1$ et $f(2)=3$. D'après le TVI, l'équation $f(x)=2$ admet au moins une solution dans $[0,2]$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition D : « L'équation $f(x)=2$ admet au moins une solution dans $[0,2]$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : le TVI garantit l'existence d'une solution. Les propositions B et C sont fausses : le TVI seul ne donne ni l'unicité ni le nombre exact de solutions, car on ne sait pas si $f$ est strictement monotone. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « L'équation $f(x)=2$ admet au moins une solution dans $[0,2]$ ».`,
    r`**Étape 1 — Vérifier A et C.**
Le TVI dit que si $f$ est continue sur $[a,b]$, alors toute valeur entre $f(a)$ et $f(b)$ est atteinte : A est vraie. L'hypothèse de continuité porte sur tout l'intervalle $[a,b]$ : C est vraie.

**Étape 2 — Éliminer B.**
La proposition B est fausse : la réciproque du TVI n'est pas vraie. Une fonction peut être discontinue et prendre toutes les valeurs intermédiaires.

**Étape 3 — Vérifier D.**
Si $f$ est continue sur $[a,b]$ et $f(a)f(b)<0$, alors $0$ est compris entre $f(a)$ et $f(b)$ ; le TVI donne une solution dans $]a,b[$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le TVI dit : si $f$ est continue sur $[a,b]$, alors toute valeur entre $f(a)$ et $f(b)$ est atteinte. », C : « L'hypothèse de continuité du TVI porte sur tout l'intervalle $[a,b]$. » et D : « Si $f(a)f(b)<0$ et $f$ continue sur $[a,b]$, alors l'équation $f(x)=0$ admet une solution dans $]a,b[$. ».`,
    r`**Étape 1 — Résoudre l'équation.**
$(x-1)^2=0$ équivaut à $x-1=0$, soit $x=1$.

**Étape 2 — Vérifier l'appartenance.**
$1\in[0,2]$, donc l'équation admet une unique solution dans $[0,2]$.

**Étape 3 — Interpréter.**
On a pourtant $f(0)f(2)=1\times1=1>0$. Cela montre que la condition $f(a)f(b)<0$ n'est pas nécessaire pour avoir une racine : c'est seulement une condition suffisante.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Factoriser.**
$x^3-x=x(x^2-1)=x(x-1)(x+1)$.

**Étape 2 — Résoudre.**
$f(x)=0$ équivaut à $x=0$, $x=1$ ou $x=-1$. Ces trois réels appartiennent à $[-2,2]$.

**Étape 3 — Conclure.**
L'équation admet trois solutions dans $[-2,2]$, pas une seule. La réponse est « non » : le TVI donne l'existence, pas l'unicité. On vérifie que $f(-2)=-6<0$ et $f(2)=6>0$ : les hypothèses du TVI sont bien réunies, ce qui montre que l'unicité n'est pas garantie par le TVI seul.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Résoudre l'équation.**
Pour $x\in]0,2]$, $\frac{1}{x}=0$ n'a aucune solution, car $\frac{1}{x}>0$ pour tout $x>0$.

**Étape 2 — Interpréter.**
Le TVI ne s'applique pas sur $]0,2]$ sous sa forme habituelle : l'intervalle n'est pas un segment et $\lim_{x\to0^+}f(x)=+\infty$.

**Étape 3 — Conclure.**
La réponse est « non ». L'image de $]0,2]$ par $f$ est $[\frac12,+\infty[$, qui ne contient pas $0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Analyser l'hypothèse.**
On sait seulement que $f(0)$ et $f(2)$ ont le même signe. Le TVI ne s'applique pas avec $f(a)f(b)<0$.

**Étape 2 — Donner deux exemples.**
Si $f(x)=(x-1)^2$ sur $[0,2]$, alors $f(0)f(2)=1>0$ et $f$ s'annule en $1$. Si $f(x)=x^2+1$ sur $[0,2]$, alors $f(0)f(2)=5>0$ et $f$ ne s'annule jamais.

**Étape 3 — Identifier la proposition correcte.**
On ne peut donc rien conclure : c'est la proposition A. Les propositions B, C et D sont fausses car aucun des deux exemples ne permet de trancher.

> **Conclusion.** La bonne réponse est la proposition A : « On ne peut rien conclure : elle peut avoir des solutions ou ne pas en avoir ».`,
    r`**Étape 1 — Identifier la forme.**
Quand $x\to0^+$, $x\to0$ et $\ln x\to-\infty$ : c'est une forme indéterminée $0\times\infty$.

**Étape 2 — Utiliser les croissances comparées.**
Par croissances comparées, $\lim_{x\to0^+}x\ln x=0$.

**Étape 3 — Interpréter.**
Ce calcul justifie que $f(x)=x\ln x$ admet un prolongement par continuité en $0$, en posant $f(0)=0$. Sans ce calcul, le prolongement n'est pas justifié.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Factoriser.**
$x^3-x=x(x-1)(x+1)$.

**Étape 2 — Résoudre.**
$f(x)=0$ équivaut à $x=0$, $x=1$ ou $x=-1$. Ces trois solutions appartiennent à $[-2,2]$.

**Étape 3 — Vérifier.**
On a $f(-2)=-6<0$ et $f(2)=6>0$, pourtant il y a trois solutions et non une seule : le TVI seul ne donne pas l'unicité. Pour obtenir l'unicité, il faudrait démontrer que $f$ est strictement monotone sur $[-2,2]$, ce qui est faux ici puisque $f$ change de sens de variation.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Résoudre l'équation.**
$x^2=0$ équivaut à $x=0$, et $0\in[-1,2]$.

**Étape 2 — Interpréter.**
On a $f(-1)f(2)=1\times4=4>0$, pourtant l'équation admet une solution. La condition $f(a)f(b)<0$ n'est donc pas nécessaire.

**Étape 3 — Conclure.**
La réponse est « oui ». L'implication utile est seulement : $f(a)f(b)<0$ et $f$ continue sur $[a,b]$ entraîne l'existence d'une solution.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A.**
Le TVI donne l'existence ; pour l'unicité, il faut démontrer la stricte monotonie de $f$ sur l'intervalle considéré : A est vraie.

**Étape 2 — Vérifier B et éliminer C.**
$x\mapsto x^2$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$ : elle n'est pas strictement monotone sur $\mathbb{R}$ et $f(-1)=f(1)$ montre qu'elle n'y est pas injective : B est vraie. La proposition C est fausse : $f(-1)=-1<1=f(1)$, donc $x\mapsto\frac{1}{x}$ n'est pas strictement décroissante sur $\mathbb{R}^*$.

**Étape 3 — Vérifier D.**
Pour prolonger $f(x)=x\ln x$ par continuité en $0$, il faut justifier que $\lim_{x\to0^+}x\ln x=0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour conclure à l'unicité d'une solution de $f(x)=0$, il faut démontrer la stricte monotonie de $f$ sur l'intervalle considéré. », B : « La fonction $f(x)=x^2$ n'est pas strictement monotone sur $\mathbb{R}$ et n'y est pas injective. » et D : « Pour prolonger par continuité $f(x)=x\ln x$ en $0$, il faut justifier que $\lim_{x\to0^+}x\ln x=0$. ».`,
  ],
  "tle-limites-fonctions-methodes-s0": [
    r`**Étape 1 — Repérer le terme de plus haut degré.**
Dans le polynôme $3x^2-5x+2$, le terme de plus haut degré est $3x^2$. En $+\infty$, un polynôme a la même limite que son terme de plus haut degré.
**Étape 2 — Conclure sur la limite.**
Comme $x^2\to+\infty$ et $3>0$, on a $3x^2\to+\infty$. Les termes $-5x+2$ sont négligeables devant $3x^2$ au voisinage de $+\infty$. Ainsi $\lim_{x\to+\infty}(3x^2-5x+2)=+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Mettre en évidence le terme dominant.**
Pour $x\neq 3$, on factorise par $x$ au numérateur et au dénominateur :
$$\frac{2x+1}{x-3}=\frac{x\left(2+\frac{1}{x}\right)}{x\left(1-\frac{3}{x}\right)}=\frac{2+\frac{1}{x}}{1-\frac{3}{x}}.$$
**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, on a $\frac{1}{x}\to0$ et $\frac{3}{x}\to0$. Le quotient tend donc vers $\frac{2+0}{1-0}=2$.

> **Conclusion.** La limite vaut $\boxed{2}$.`,
    r`**Étape 1 — Factoriser par $x^2$.**
Pour $x\neq 0$, on écrit :
$$\frac{3x^2-x+1}{2x^2+5x}=\frac{x^2\left(3-\frac{1}{x}+\frac{1}{x^2}\right)}{x^2\left(2+\frac{5}{x}\right)}=\frac{3-\frac{1}{x}+\frac{1}{x^2}}{2+\frac{5}{x}}.$$
**Étape 2 — Calculer la limite.**
En $+\infty$, les termes $\frac{1}{x}$, $\frac{1}{x^2}$ et $\frac{5}{x}$ tendent vers $0$. Le quotient tend donc vers $\frac{3}{2}$.
**Étape 3 — Comparer à l'affirmation.**
La limite annoncée est bien $\frac{3}{2}$ : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Le numérateur et le dénominateur sont de degré $3$. Pour $x\neq 0$ :
$$\frac{5x^3-x}{x^3+2x^2}=\frac{x^3\left(5-\frac{1}{x^2}\right)}{x^3\left(1+\frac{2}{x}\right)}=\frac{5-\frac{1}{x^2}}{1+\frac{2}{x}}.$$
**Étape 2 — Passer à la limite en $-\infty$.**
Quand $x\to-\infty$, $\frac{1}{x^2}\to0$ et $\frac{2}{x}\to0$. Le quotient tend donc vers $\frac{5}{1}=5$. Le signe de $x$ n'intervient pas ici puisque le terme dominant est le même à gauche et à droite.

> **Conclusion.** La limite vaut $\boxed{5}$.`,
    r`**Étape 1 — Factoriser avec la racine carrée.**
Pour $x<0$, on a $x^2=|x|^2$ et $\sqrt{x^2+3}=\lvert x\rvert\sqrt{1+\frac{3}{x^2}}=-x\sqrt{1+\frac{3}{x^2}}$. Ainsi :
$$\frac{2x+1}{\sqrt{x^2+3}}=\frac{x\left(2+\frac{1}{x}\right)}{-x\sqrt{1+\frac{3}{x^2}}}=-\frac{2+\frac{1}{x}}{\sqrt{1+\frac{3}{x^2}}}.$$
**Étape 2 — Calculer la limite.**
En $-\infty$, $\frac{1}{x}\to0$ et $\frac{3}{x^2}\to0$, donc le quotient tend vers $-\frac{2+0}{\sqrt{1+0}}=-2$. Le signe moins vient de $\sqrt{x^2}=-x$ lorsque $x<0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
    r`**Étape 1 — Diviser par le terme dominant.**
Pour $x\neq 0$, on factorise par $x^2$ :
$$\frac{3x^2+x-1}{x^2-4}=\frac{x^2\left(3+\frac{1}{x}-\frac{1}{x^2}\right)}{x^2\left(1-\frac{4}{x^2}\right)}=\frac{3+\frac{1}{x}-\frac{1}{x^2}}{1-\frac{4}{x^2}}.$$
**Étape 2 — Passage à la limite.**
Quand $x\to+\infty$, les quotités $\frac{1}{x}$, $\frac{1}{x^2}$ et $\frac{4}{x^2}$ tendent vers $0$. Le quotient tend donc vers $\frac{3}{1}=3$.

> **Conclusion.** La limite vaut $\boxed{3}$.`,
    r`**Étape 1 — Distinguer les formes indéterminées.**
Une forme indéterminée est une opération sur les limites qui ne permet pas de conclure directement : $\frac{\infty}{\infty}$, $\infty-\infty$ et $0\times\infty$ en font partie.
**Étape 2 — Examiner chaque proposition.**
La proposition A est une forme indéterminée classique, la proposition B aussi, et la proposition C également. En revanche, $\infty+\infty=+\infty$ est une forme déterminée : la somme de deux quantités qui tendent vers $+\infty$ tend vers $+\infty$.
**Étape 3 — Conclure.**
Seules les trois premières propositions sont des formes indéterminées.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Simplifier pour $x>0$.**
Pour $x>0$, on a $\sqrt{x^2+x}=x\sqrt{1+\frac{1}{x}}$, donc :
$$\frac{\sqrt{x^2+x}}{x}=\frac{x\sqrt{1+\frac{1}{x}}}{x}=\sqrt{1+\frac{1}{x}}.$$
**Étape 2 — Calculer la limite.**
Quand $x\to+\infty$, $\frac{1}{x}\to0$, donc $\sqrt{1+\frac{1}{x}}\to\sqrt{1}=1$.
**Étape 3 — Comparer à l'affirmation.**
La limite réelle vaut $1$ et non $2$ : l'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Tenir compte du signe de $x$.**
Comme $x\to-\infty$, on a $x<0$ et $\sqrt{4x^2+1}=\lvert x\rvert\sqrt{4+\frac{1}{x^2}}=-x\sqrt{4+\frac{1}{x^2}}$. Alors :
$$\frac{3x-2}{\sqrt{4x^2+1}}=\frac{x\left(3-\frac{2}{x}\right)}{-x\sqrt{4+\frac{1}{x^2}}}=-\frac{3-\frac{2}{x}}{\sqrt{4+\frac{1}{x^2}}}.$$
**Étape 2 — Calculer la limite.**
En $-\infty$, $\frac{2}{x}\to0$ et $\frac{1}{x^2}\to0$, donc le quotient tend vers $-\frac{3}{\sqrt{4}}=-\frac{3}{2}$.

> **Conclusion.** La limite vaut $\boxed{\dfrac{-3}{2}}$.`,
    r`**Étape 1 — Comparer les degrés.**
Le numérateur $x^2+3x-4$ est de degré $2$ et le dénominateur $2x+1$ est de degré $1$. Pour $x>0$ :
$$\frac{x^2+3x-4}{2x+1}=\frac{x^2\left(1+\frac{3}{x}-\frac{4}{x^2}\right)}{x\left(2+\frac{1}{x}\right)}=x\cdot\frac{1+\frac{3}{x}-\frac{4}{x^2}}{2+\frac{1}{x}}.$$
**Étape 2 — Conclure.**
Le quotient entre parenthèses tend vers $\frac{1}{2}$, tandis que $x\to+\infty$. Le produit tend donc vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Factoriser par $x^2$.**
Pour $x\neq 0$ :
$$\frac{x^2-2x+3}{1-2x^2}=\frac{x^2\left(1-\frac{2}{x}+\frac{3}{x^2}\right)}{x^2\left(\frac{1}{x^2}-2\right)}=\frac{1-\frac{2}{x}+\frac{3}{x^2}}{\frac{1}{x^2}-2}.$$
**Étape 2 — Passer à la limite.**
En $-\infty$, $\frac{2}{x}\to0$, $\frac{3}{x^2}\to0$ et $\frac{1}{x^2}\to0$. Le quotient tend donc vers $\frac{1}{-2}=-\frac{1}{2}$.

> **Conclusion.** La limite vaut $\boxed{\dfrac{-1}{2}}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$ :
$$\sqrt{x^2+2x}-x=\frac{\left(\sqrt{x^2+2x}-x\right)\left(\sqrt{x^2+2x}+x\right)}{\sqrt{x^2+2x}+x}=\frac{x^2+2x-x^2}{\sqrt{x^2+2x}+x}=\frac{2x}{\sqrt{x^2+2x}+x}.$$
**Étape 2 — Factoriser par $x$.**
Comme $x>0$, $\sqrt{x^2+2x}=x\sqrt{1+\frac{2}{x}}$, donc l'expression vaut $\frac{2}{\sqrt{1+\frac{2}{x}}+1}$.
**Étape 3 — Conclure.**
En $+\infty$, $\frac{2}{x}\to0$, le quotient tend vers $\frac{2}{1+1}=1$. L'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $x\to+\infty$, $\sqrt{4x^2+x}\sim2x$, donc la différence $\sqrt{4x^2+x}-2x$ est de la forme $\infty-\infty$. On multiplie par l'expression conjuguée :
$$\sqrt{4x^2+x}-2x=\frac{4x^2+x-4x^2}{\sqrt{4x^2+x}+2x}=\frac{x}{\sqrt{4x^2+x}+2x}.$$
**Étape 2 — Factoriser par $x>0$.**
Le dénominateur vaut $x\left(\sqrt{4+\frac{1}{x}}+2\right)$, donc l'expression se simplifie en $\frac{1}{\sqrt{4+\frac{1}{x}}+2}$.
**Étape 3 — Calculer la limite.**
En $+\infty$, $\frac{1}{x}\to0$, d'où la limite $\frac{1}{\sqrt{4}+2}=\frac{1}{4}$.

> **Conclusion.** La limite vaut $\boxed{\dfrac{1}{4}}$.`,
    r`**Étape 1 — Changer de variable pour lever la confusion.**
Posons $t=-x$, de sorte que $t\to+\infty$ lorsque $x\to-\infty$. Alors $\sqrt{x^2+x+1}+x=\sqrt{t^2-t+1}-t$.
**Étape 2 — Multiplier par l'expression conjuguée.**
$$\sqrt{t^2-t+1}-t=\frac{(t^2-t+1)-t^2}{\sqrt{t^2-t+1}+t}=\frac{-t+1}{t\left(\sqrt{1-\frac{1}{t}+\frac{1}{t^2}}+1\right)}.$$
**Étape 3 — Passer à la limite.**
En $+\infty$, le quotient tend vers $\frac{-1}{1+1}=-\frac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{2}$ ».`,
    r`**Étape 1 — Calculer la limite en $+\infty$ et en $-\infty$.**
Pour $x\neq0$ et $x\neq-\frac{5}{2}$ :
$$f(x)=\frac{x^2\left(3-\frac{1}{x}+\frac{1}{x^2}\right)}{x^2\left(2+\frac{5}{x}\right)}=\frac{3-\frac{1}{x}+\frac{1}{x^2}}{2+\frac{5}{x}}.$$
En $+\infty$ comme en $-\infty$, les termes en $\frac{1}{x}$ tendent vers $0$, donc $\lim_{x\to\pm\infty}f(x)=\frac{3}{2}$. Les propositions A et B sont vraies, la proposition D est fausse.
**Étape 2 — Interpréter graphiquement.**
La droite d'équation $y=\frac{3}{2}$ est asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$ : la proposition C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie, la proposition C est vraie et la proposition D est fausse.`,
    r`**Étape 1 — Exploiter le signe de $x$.**
Comme $x\to-\infty$, on a $x<0$, donc $\sqrt{x^2-x}=\lvert x\rvert\sqrt{1-\frac{1}{x}}=-x\sqrt{1-\frac{1}{x}}$. Le numérateur s'écrit $2x+3=x\left(2+\frac{3}{x}\right)$.
**Étape 2 — Simplifier le quotient.**
$$\frac{2x+3}{\sqrt{x^2-x}}=\frac{x\left(2+\frac{3}{x}\right)}{-x\sqrt{1-\frac{1}{x}}}=-\frac{2+\frac{3}{x}}{\sqrt{1-\frac{1}{x}}}.$$
**Étape 3 — Passer à la limite.**
En $-\infty$, $\frac{3}{x}\to0$ et $\frac{1}{x}\to0$, donc le quotient tend vers $-\frac{2+0}{\sqrt{1-0}}=-2$.

> **Conclusion.** La limite vaut $\boxed{-2}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x>0$ :
$$\sqrt{x^2+3x}-\sqrt{x^2-x}=\frac{(x^2+3x)-(x^2-x)}{\sqrt{x^2+3x}+\sqrt{x^2-x}}=\frac{4x}{\sqrt{x^2+3x}+\sqrt{x^2-x}}.$$
**Étape 2 — Factoriser par $x$ au dénominateur.**
Comme $x>0$, $\sqrt{x^2+3x}=x\sqrt{1+\frac{3}{x}}$ et $\sqrt{x^2-x}=x\sqrt{1-\frac{1}{x}}$. L'expression devient :
$$\frac{4x}{x\left(\sqrt{1+\frac{3}{x}}+\sqrt{1-\frac{1}{x}}\right)}=\frac{4}{\sqrt{1+\frac{3}{x}}+\sqrt{1-\frac{1}{x}}}.$$
**Étape 3 — Calculer la limite.**
En $+\infty$, les deux racines tendent vers $1$, donc la limite vaut $\frac{4}{1+1}=2$.

> **Conclusion.** La limite vaut $\boxed{2}$.`,
    r`**Étape 1 — Étudier les limites en $\pm\infty$.**
Pour $x\neq0$, on factorise par $x^3$ :
$$g(x)=\frac{x^3\left(2-\frac{1}{x^2}+\frac{1}{x^3}\right)}{x^3\left(1+\frac{4}{x^3}\right)}=\frac{2-\frac{1}{x^2}+\frac{1}{x^3}}{1+\frac{4}{x^3}}.$$
Ainsi $\lim_{x\to+\infty}g(x)=2$ et $\lim_{x\to-\infty}g(x)=2$ : les propositions A et B sont vraies, la proposition C est fausse.
**Étape 2 — Vérifier la formule de la proposition D.**
La factorisation par $x^3$ donne exactement l'écriture proposée en D, valable pour $x\neq0$. La proposition D est donc vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie, la proposition D est vraie et la proposition C est fausse.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
En $+\infty$, $\sqrt{9x^2+6x+2}\sim3x$, donc $\sqrt{9x^2+6x+2}-3x$ est de la forme $\infty-\infty$. Multiplions par l'expression conjuguée :
$$\sqrt{9x^2+6x+2}-3x=\frac{(9x^2+6x+2)-9x^2}{\sqrt{9x^2+6x+2}+3x}=\frac{6x+2}{\sqrt{9x^2+6x+2}+3x}.$$
**Étape 2 — Factoriser par $x>0$.**
Le dénominateur vaut $x\left(\sqrt{9+\frac{6}{x}+\frac{2}{x^2}}+3\right)$ et le numérateur $x\left(6+\frac{2}{x}\right)$. Le quotient devient :
$$\frac{6+\frac{2}{x}}{\sqrt{9+\frac{6}{x}+\frac{2}{x^2}}+3}.$$
**Étape 3 — Calculer la limite.**
En $+\infty$, tous les termes en $\frac{1}{x}$ tendent vers $0$, donc la limite vaut $\frac{6}{\sqrt{9}+3}=\frac{6}{6}=1$.

> **Conclusion.** La limite vaut $\boxed{1}$.`,
    r`**Étape 1 — Gérer le signe de $x$ dans la racine.**
Comme $x\to-\infty$, on a $x<0$ et :
$$\sqrt{4x^2+x+1}=\lvert x\rvert\sqrt{4+\frac{1}{x}+\frac{1}{x^2}}=-x\sqrt{4+\frac{1}{x}+\frac{1}{x^2}}.$$
**Étape 2 — Factoriser le dénominateur.**
On écrit $x-2=x\left(1-\frac{2}{x}\right)$. Le quotient devient :
$$\frac{\sqrt{4x^2+x+1}}{x-2}=\frac{-x\sqrt{4+\frac{1}{x}+\frac{1}{x^2}}}{x\left(1-\frac{2}{x}\right)}=-\frac{\sqrt{4+\frac{1}{x}+\frac{1}{x^2}}}{1-\frac{2}{x}}.$$
**Étape 3 — Passer à la limite.**
En $-\infty$, $\frac{1}{x}\to0$, $\frac{1}{x^2}\to0$ et $\frac{2}{x}\to0$, donc la limite vaut $-\frac{\sqrt{4}}{1}=-2$.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
  ],
  "tle-limites-fonctions-methodes-s1": [
    r`**Étape 1 — Identifier la forme indéterminée.**
En remplaçant $x$ par $1$, le numérateur vaut $1^2-1=0$ et le dénominateur vaut $1-1=0$ : on obtient la forme indéterminée $\dfrac00$, qui ne permet pas de conclure directement.
**Étape 2 — Factoriser et simplifier.**
Pour $x\ne1$, $x^2-1=(x-1)(x+1)$, donc $\dfrac{x^2-1}{x-1}=\dfrac{(x-1)(x+1)}{x-1}=x+1$.
**Étape 3 — Calculer la limite et écarter les distracteurs.**
$\lim_{x\to1}(x+1)=2$. La proposition A confond la forme $\dfrac00$ avec $0$, la proposition B oublie le terme constant, la proposition D suppose à tort que diviser par un nombre tendant vers $0$ donne toujours $+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Constater l'indétermination.**
Pour $x=3$, le numérateur $x^2-9$ et le dénominateur $x-3$ s'annulent tous les deux : la substitution donne la forme indéterminée $\dfrac00$.
**Étape 2 — Factoriser le numérateur.**
$x^2-9$ est une différence de deux carrés : $x^2-9=(x-3)(x+3)$.
**Étape 3 — Simplifier puis passer à la limite.**
Pour tout $x\ne3$, $\dfrac{x^2-9}{x-3}=\dfrac{(x-3)(x+3)}{x-3}=x+3$. Donc $\lim_{x\to3}\dfrac{x^2-9}{x-3}=\lim_{x\to3}(x+3)=6$.
**Étape 4 — Vérifier.**
En $x=3{,}01$, le quotient vaut $\dfrac{3{,}01^2-9}{0{,}01}=6{,}01$, valeur proche de $6$ : le résultat est cohérent.

> **Conclusion.** On obtient $\lim_{x\to3}\dfrac{x^2-9}{x-3}=\boxed{6}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
En $x=5$, le numérateur $5^2-25=0$ et le dénominateur $5-5=0$ : la forme est $\dfrac00$.
**Étape 2 — Factoriser la différence de carrés.**
$x^2-25=(x-5)(x+5)$.
**Étape 3 — Simplifier et calculer la limite.**
Pour $x\ne5$, $\dfrac{x^2-25}{x-5}=\dfrac{(x-5)(x+5)}{x-5}=x+5$. Ainsi $\lim_{x\to5}\dfrac{x^2-25}{x-5}=5+5=10$.
**Étape 4 — Vérifier sur un exemple.**
Pour $x=5{,}1$, le quotient vaut $\dfrac{26{,}01-25}{0{,}1}=10{,}1$, proche de $10$, ce qui confirme la limite.

> **Conclusion.** La limite cherchée vaut $\boxed{10}$, soit la réponse « 10 ».`,
    r`**Étape 1 — Reconnaître un carré parfait.**
$x^2-4x+4=(x-2)^2$, car $(x-2)^2=x^2-4x+4$.
**Étape 2 — Simplifier la fraction.**
Pour $x\ne2$, $x-2\ne0$ et $\dfrac{(x-2)^2}{x-2}=x-2$.
**Étape 3 — Interpréter.**
La fonction $x\mapsto\dfrac{x^2-4x+4}{x-2}$ coïncide avec la fonction affine $x\mapsto x-2$ sur $\mathbb{R}\setminus\{2\}$. Sa limite en $2$ vaut d'ailleurs $0$, valeur que l'on obtient en remplaçant $x$ par $2$ dans l'expression simplifiée.

> **Conclusion.** Pour $x\ne2$, l'expression simplifiée est $\boxed{x-2}$.`,
    r`**Étape 1 — Mettre les deux fractions au même dénominateur.**
Le dénominateur commun est $x^2-9=(x-3)(x+3)$. Pour $x\ne3$ et $x\ne-3$,
$$\dfrac{1}{x-3}-\dfrac{6}{x^2-9}=\dfrac{x+3}{(x-3)(x+3)}-\dfrac{6}{(x-3)(x+3)}=\dfrac{x-3}{(x-3)(x+3)}.$$
**Étape 2 — Simplifier et calculer la limite.**
Le numérateur $x-3$ est nul en $3$, donc pour $x\ne3$ l'expression vaut $\dfrac{1}{x+3}$, qui tend vers $\dfrac{1}{6}$ quand $x\to3$.
**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à la forme $\dfrac00$ non levée, la proposition C à une erreur de simplification, la proposition D à l'idée fausse que la limite serait infinie alors que la quantité se simplifie.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac16$ ».`,
    r`**Étape 1 — Développer le cube.**
$(2+x)^3=2^3+3\times2^2\times x+3\times2\times x^2+x^3=8+12x+6x^2+x^3$.
**Étape 2 — Simplifier le quotient.**
Pour $x\ne0$, $\dfrac{(2+x)^3-8}{x}=\dfrac{12x+6x^2+x^3}{x}=12+6x+x^2$.
**Étape 3 — Calculer la limite.**
Quand $x\to0$, $6x\to0$ et $x^2\to0$, donc la limite vaut $12$.
**Étape 4 — Interpréter.**
Cette limite est le taux d'accroissement de $t\mapsto t^3$ en $2$ : on retrouve $3\times2^2=12$.

> **Conclusion.** On obtient $\lim_{x\to0}\dfrac{(2+x)^3-8}{x}=\boxed{12}$.`,
    r`**Étape 1 — Calculer les limites des propositions A et B.**
En $x=1$, le dénominateur $x$ ne s'annule pas : $\lim_{x\to1}\dfrac{x^2+2x}{x}=\dfrac{1+2}{1}=3$, la proposition A est vraie. Pour $x\ne0$, $\dfrac{x^2+3x}{x}=x+3$, donc la limite en $0$ vaut $3$ : la proposition B est vraie.
**Étape 2 — Calculer les limites des propositions C et D.**
Pour $x\ne2$, $\dfrac{x^3-8}{x-2}=x^2+2x+4$, donc la limite en $2$ vaut $4+4+4=12\ne3$ : la proposition C est fausse. Enfin la fonction racine carrée est continue en $9$, donc $\lim_{x\to9}\sqrt x=\sqrt9=3$ : la proposition D est vraie.
**Étape 3 — Conclure.**
Seules les propositions A, B et D donnent $3$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
$4x^2-1=(2x)^2-1^2=(2x-1)(2x+1)$.
**Étape 2 — Simplifier la fraction.**
Pour $x\ne\dfrac12$, $2x-1\ne0$ et $\dfrac{4x^2-1}{2x-1}=\dfrac{(2x-1)(2x+1)}{2x-1}=2x+1$.
**Étape 3 — Contrôler.**
En développant $(2x-1)(2x+1)$, on retrouve bien $4x^2-1$. De plus, la limite de la fraction en $\dfrac12$ vaut $2\times\dfrac12+1=2$, ce qui est cohérent avec l'expression simplifiée.

> **Conclusion.** Pour $x\ne\dfrac12$, l'expression simplifiée est $\boxed{2x+1}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
En $x=0$, $\sqrt{16}-4=0$ et le dénominateur vaut $0$ : la forme est $\dfrac00$.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x\ne0$ et $x\ge-16$,
$$\dfrac{\sqrt{x+16}-4}{x}=\dfrac{(\sqrt{x+16}-4)(\sqrt{x+16}+4)}{x(\sqrt{x+16}+4)}=\dfrac{x}{x(\sqrt{x+16}+4)}=\dfrac{1}{\sqrt{x+16}+4}.$$
**Étape 3 — Calculer la limite.**
Quand $x\to0$, le dénominateur tend vers $\sqrt{16}+4=8$, donc la limite vaut $\dfrac18=0{,}125$.
**Étape 4 — Vérifier.**
Cette limite est aussi le nombre dérivé de $t\mapsto\sqrt t$ en $16$ : $\dfrac{1}{2\sqrt{16}}=\dfrac18$.

> **Conclusion.** On obtient $\lim_{x\to0}\dfrac{\sqrt{x+16}-4}{x}=\boxed{0.125}$.`,
    r`**Étape 1 — Reconnaître l'indétermination.**
En $x=1$, $\sqrt1-1=0$ et $x-1=0$ : la forme est $\dfrac00$.
**Étape 2 — Utiliser l'expression conjuguée.**
Pour $x>0$ et $x\ne1$,
$$\dfrac{\sqrt x-1}{x-1}=\dfrac{(\sqrt x-1)(\sqrt x+1)}{(x-1)(\sqrt x+1)}=\dfrac{x-1}{(x-1)(\sqrt x+1)}=\dfrac{1}{\sqrt x+1}.$$
**Étape 3 — Calculer la limite et écarter les distracteurs.**
Quand $x\to1$, $\sqrt x+1\to2$, donc la limite vaut $\dfrac12$. La proposition B correspond à la forme $\dfrac00$ non levée, la proposition C à l'oubli du $1$ au dénominateur, la proposition D à une division par zéro supposée.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac12$ ».`,
    r`**Étape 1 — Calculer la limite de la proposition A.**
En multipliant par la quantité conjuguée $\sqrt{9+3x}+3$,
$$\dfrac{\sqrt{9+3x}-3}{x}=\dfrac{3x}{x(\sqrt{9+3x}+3)}=\dfrac{3}{\sqrt{9+3x}+3}\to\dfrac{3}{6}=\dfrac12.$$
La proposition A est vraie.
**Étape 2 — Calculer la limite de la proposition B.**
Pour $x\ne2$, $\dfrac{1}{x-2}-\dfrac{2}{x(x-2)}=\dfrac{x-2}{x(x-2)}=\dfrac1x$, qui tend vers $\dfrac12$ en $2$ : la proposition B est vraie.
**Étape 3 — Éliminer les propositions C et D.**
La même méthode qu'à l'étape 1 donne $\lim_{x\to0}\dfrac{\sqrt{1+4x}-1}{x}=\dfrac{4}{2}=2$, donc C est fausse ; et $\lim_{x\to4}\dfrac{\sqrt x-2}{x-4}=\dfrac{1}{\sqrt4+2}=\dfrac14\ne\dfrac12$, donc D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Factoriser la somme de cubes.**
Pour tout réel $x$, $x^3+1=x^3+1^3=(x+1)(x^2-x+1)$.
**Étape 2 — Simplifier la fraction.**
Pour $x\ne-1$, $x+1\ne0$ et $\dfrac{x^3+1}{x+1}=\dfrac{(x+1)(x^2-x+1)}{x+1}=x^2-x+1$.
**Étape 3 — Contrôler.**
En développant $(x+1)(x^2-x+1)=x^3-x^2+x+x^2-x+1=x^3+1$, on retrouve le numérateur. L'expression simplifiée est un trinôme du second degré de discriminant $(-1)^2-4=-3<0$, donc toujours strictement positif, ce qui est cohérent avec le signe de $\dfrac{x^3+1}{x+1}$.

> **Conclusion.** Pour $x\ne-1$, l'expression simplifiée est $\boxed{x^2-x+1}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
Le trinôme $x^2+x-2$ a pour racines $1$ et $-2$ : $x^2+x-2=(x-1)(x+2)$.
**Étape 2 — Factoriser le dénominateur.**
$x^3-1=(x-1)(x^2+x+1)$.
**Étape 3 — Simplifier et lever l'indétermination.**
Pour $x\ne1$, $\dfrac{x^2+x-2}{x^3-1}=\dfrac{(x-1)(x+2)}{(x-1)(x^2+x+1)}=\dfrac{x+2}{x^2+x+1}$. Quand $x\to1$, ce quotient tend vers $\dfrac{1+2}{1+1+1}=\dfrac33=1$.
**Étape 4 — Vérifier.**
En $x=1{,}01$, le quotient simplifié vaut environ $\dfrac{3{,}01}{3{,}0301}\approx0{,}993$, proche de $1$.

> **Conclusion.** On obtient $\lim_{x\to1}\dfrac{x^2+x-2}{x^3-1}=\boxed{1}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
$x^2-3x+2=(x-1)(x-2)$ : en effet $(x-1)(x-2)=x^2-3x+2$.
**Étape 2 — Factoriser le dénominateur.**
$x^2-4x+3=(x-1)(x-3)$.
**Étape 3 — Simplifier et calculer la limite.**
Pour $x\ne1$, $\dfrac{x^2-3x+2}{x^2-4x+3}=\dfrac{(x-1)(x-2)}{(x-1)(x-3)}=\dfrac{x-2}{x-3}$. Quand $x\to1$, on obtient $\dfrac{1-2}{1-3}=\dfrac{-1}{-2}=\dfrac12$.
**Étape 4 — Écarter les distracteurs.**
La proposition A est la valeur de la forme $\dfrac00$ non levée, la proposition B oublie un signe, la proposition D confond avec la limite du seul numérateur simplifié.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac12$ ».`,
    r`**Étape 1 — Simplifier $f(x)$ et calculer la limite.**
$f(x)=\dfrac{(x-3)(x+1)}{x-3}=x+1$ pour $x\ne3$ : la proposition A est vraie. La limite en $3$ vaut donc $3+1=4$ : la proposition B est vraie. En revanche $f$ n'est pas définie en $3$, donc $f(3)$ n'existe pas et la proposition C est fausse.
**Étape 2 — Étudier le taux d'accroissement en 3.**
Pour $x\ne3$, $\dfrac{f(x)-4}{x-3}=\dfrac{(x+1)-4}{x-3}=\dfrac{x-3}{x-3}=1$, donc la limite en $3$ vaut $1$ : la proposition D est vraie.
**Étape 3 — Conclure.**
Seules les propositions A, B et D sont vraies.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne0$, $\dfrac{\sqrt{x^2+9}-3}{x^2}=\dfrac{(\sqrt{x^2+9}-3)(\sqrt{x^2+9}+3)}{x^2(\sqrt{x^2+9}+3)}=\dfrac{x^2+9-9}{x^2(\sqrt{x^2+9}+3)}=\dfrac{1}{\sqrt{x^2+9}+3}$.
**Étape 2 — Calculer la limite.**
Quand $x\to0$, $x^2+9\to9$ et $\sqrt{x^2+9}\to3$, donc la limite vaut $\dfrac{1}{3+3}=\dfrac16$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la valeur de la forme $\dfrac00$ non levée ; la proposition C oublie le $3$ ajouté au dénominateur ; la proposition D remplace $\sqrt{x^2+9}$ par $x+3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac16$ ».`,
    r`**Étape 1 — Reconnaître l'indétermination.**
En $x=0$, $\sqrt4-\sqrt4=0$ et le dénominateur vaut $0$ : la forme est $\dfrac00$.
**Étape 2 — Multiplier par l'expression conjuguée.**
$$\dfrac{\sqrt{4+x}-\sqrt{4-x}}{x}=\dfrac{(4+x)-(4-x)}{x(\sqrt{4+x}+\sqrt{4-x})}=\dfrac{2x}{x(\sqrt{4+x}+\sqrt{4-x})}=\dfrac{2}{\sqrt{4+x}+\sqrt{4-x}}.$$
**Étape 3 — Calculer la limite.**
Quand $x\to0$, le dénominateur tend vers $\sqrt4+\sqrt4=4$, donc la limite vaut $\dfrac24=\dfrac12=0{,}5$.
**Étape 4 — Contrôler.**
Pour $x=0{,}01$, la quantité vaut environ $\dfrac{2}{3{,}9999}\approx0{,}500$, ce qui confirme le résultat.

> **Conclusion.** On obtient $\lim_{x\to0}\dfrac{\sqrt{4+x}-\sqrt{4-x}}{x}=\boxed{0.5}$.`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
Posons $f(t)=t^5$. Pour $h\ne0$, $\dfrac{(2+h)^5-32}{h}=\dfrac{f(2+h)-f(2)}{h}$, car $f(2)=2^5=32$. C'est le taux d'accroissement de $f$ entre $2$ et $2+h$.
**Étape 2 — Calculer le nombre dérivé.**
$f$ est dérivable sur $\mathbb{R}$ avec $f'(t)=5t^4$, donc $f'(2)=5\times2^4=5\times16=80$.
**Étape 3 — Conclure.**
Quand $h\to0$, le taux d'accroissement tend vers $f'(2)=80$. On peut vérifier en développant : $(2+h)^5=32+80h+80h^2+\ldots$, donc le quotient tend bien vers $80$.

> **Conclusion.** La limite cherchée vaut $\boxed{80}$, soit la réponse « 80 ».`,
    r`**Étape 1 — Reconnaître l'indétermination.**
En $x=4$, $\sqrt{2\times4+1}-3=\sqrt9-3=0$ et $x-4=0$ : la forme est $\dfrac00$.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x\ne4$,
$$\dfrac{\sqrt{2x+1}-3}{x-4}=\dfrac{(2x+1)-9}{(x-4)(\sqrt{2x+1}+3)}=\dfrac{2(x-4)}{(x-4)(\sqrt{2x+1}+3)}=\dfrac{2}{\sqrt{2x+1}+3}.$$
**Étape 3 — Calculer la limite et écarter les distracteurs.**
Quand $x\to4$, le dénominateur tend vers $\sqrt9+3=6$, donc la limite vaut $\dfrac26=\dfrac13$. La proposition A est la forme $\dfrac00$ non levée ; la proposition B oublie le facteur $2$ ; la proposition C divise $2$ par $12$ au lieu de $6$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac13$ ».`,
    r`**Étape 1 — Condition pour que la limite soit finie.**
Quand $x\to1$, le dénominateur $x-1$ tend vers $0$. Le numérateur $x^2+ax-3$ tend vers $1+a-3=a-2$. Si $a-2\ne0$, le quotient tend vers l'infini ; la limite n'est finie que si $a-2=0$, soit $a=2$.
**Étape 2 — Calculer la limite pour $a=2$.**
On a alors $f_2(x)=\dfrac{x^2+2x-3}{x-1}$. Or $x^2+2x-3=(x-1)(x+3)$, donc pour $x\ne1$, $f_2(x)=x+3$.
**Étape 3 — Conclure.**
$\lim_{x\to1}f_2(x)=1+3=4$. La valeur de $a$ est donc $2$ et la limite finie correspondante vaut $4$.
**Étape 4 — Vérifier.**
En $x=1{,}001$, $f_2(x)=4{,}001$, proche de $4$.

> **Conclusion.** La valeur de la limite est $\boxed{4}$.`,
  ],
  "tle-limites-fonctions-methodes-s2": [
    r`**Étape 1 — Reconnaître la forme.**
Quand $x$ tend vers $+\infty$, $\ln x$ et $x^4$ tendent tous deux vers $+\infty$ : la limite est indéterminée. Or, pour tout réel $a>0$, les croissances comparées donnent $\lim_{x\to+\infty}\frac{\ln x}{x^a}=0$. Ici $a=4>0$.

**Étape 2 — Écarter les autres propositions.**
A est faux : le logarithme croît plus lentement que toute puissance, le quotient ne diverge pas. C et D confondent la limite avec la valeur de l'exposant $a$ : $4$ n'est qu'un paramètre, pas le résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Identifier la composée.**
On pose $u(x)=1+\frac{1}{x}$. Quand $x$ tend vers $+\infty$, $\frac{1}{x}$ tend vers $0$, donc $u(x)$ tend vers $1$ par valeurs supérieures à $1$. La fonction $x\mapsto\ln x$ est continue en $1$ et $\ln 1=0$.

**Étape 2 — Appliquer le théorème de composition.**
Par composition des limites, $\lim_{x\to+\infty}\ln\left(1+\frac{1}{x}\right)=\ln 1=0$. La condition de continuité du logarithme en $1$ permet bien de passer à la limite.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître des croissances comparées en zéro.**
Quand $x$ tend vers $0^+$, $x^3$ tend vers $0$ et $\ln x$ vers $-\infty$ : forme indéterminée $0\times(-\infty)$. Pour tout réel $a>0$, $\lim_{x\to 0^+}x^a\ln x=0$. Ici $a=3>0$.

**Étape 2 — Écarter les autres propositions.**
B est faux : $\ln x$ tend vers $-\infty$, mais la puissance $x^3$ impose que le produit s'approche de $0$, par valeurs négatives. C est faux pour la même raison. D confond la limite et la valeur de l'exposant $a=3$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Évaluer chaque limite.**
A : $\lim_{x\to+\infty}\frac{\mathrm{e}^x}{x^2}=+\infty$ par croissances comparées, ce n'est pas $0$. B : $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. C : $\lim_{x\to 0^+}x\ln x=0$ avec $a=1$. D : comme $\frac{\mathrm{e}^x}{x^5}\to+\infty$, son inverse $\frac{x^5}{\mathrm{e}^x}$ tend vers $0$.

**Étape 2 — Sélectionner les bonnes propositions.**
Les limites égales à $0$ sont celles des propositions B, C et D ; A est la seule à ne pas valoir $0$.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie : les réponses sont B « $\lim_{x\to+\infty} \dfrac{\ln x}{x}$ », C « $\lim_{x\to 0^+} x\ln x$ » et D « $\lim_{x\to+\infty} \dfrac{x^5}{\mathrm{e}^x}$ ».`,
    r`**Étape 1 — Traiter d'abord l'exposant.**
Posons $u(x)=x\ln x$. Par croissances comparées, $\lim_{x\to 0^+}x\ln x=0$. Donc $u(x)$ tend vers $0$ quand $x$ tend vers $0^+$.

**Étape 2 — Composer avec l'exponentielle.**
La fonction exponentielle est continue en $0$ et $\mathrm{e}^0=1$. Par composition,
$$\lim_{x\to 0^+}\mathrm{e}^{x\ln x}=\mathrm{e}^0=1.$$
On invoque bien la continuité de l'exponentielle en $0$ pour passer à la limite dans l'exposant.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Décomposer le quotient.**
Pour $x>0$, $\frac{x+\ln x}{x}=1+\frac{\ln x}{x}$. Par croissances comparées, $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

**Étape 2 — Conclure et éliminer les distracteurs.**
On obtient donc $1+0=1$. A correspondrait à un quotient tendant vers $0$, B à une divergence, et D oublie que $\frac{\ln x}{x}$ tend vers $0$ et non vers $1$ : la limite n'est pas $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Se ramener à une croissance comparée connue.**
Pour $x>0$, $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt{x}}\right)^2$, car $\left(\sqrt{x}\right)^2=x$. Or $\lim_{x\to+\infty}\frac{\ln x}{x^{1/2}}=0$ : c'est la croissance comparée avec $a=\frac{1}{2}>0$.

**Étape 2 — Conclure.**
Le carré d'une quantité qui tend vers $0$ tend vers $0$, donc $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$. L'égalité annoncée est donc vraie.

> **Conclusion.** L'égalité est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Séparer les deux termes.**
Pour $x>0$, $\frac{\ln x-x}{x}=\frac{\ln x}{x}-\frac{x}{x}=\frac{\ln x}{x}-1$.

**Étape 2 — Passer à la limite.**
Par croissances comparées, $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. Le second terme est la constante $-1$. Par différence des limites, on obtient $\lim_{x\to+\infty}\left(\frac{\ln x}{x}-1\right)=0-1=-1$. Le terme linéaire $-x$ l'emporte donc sur $\ln x$ dans le quotient.

**Étape 3 — Contrôle.**
Pour $x=10^4$, $\frac{\ln x}{x}-1\approx 0{,}00092-1\approx -1$, ce qui confirme la limite trouvée.

> **Conclusion.** La limite cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $x>0$, $\frac{\mathrm{e}^x-x^3}{x^2}=\frac{\mathrm{e}^x}{x^2}\left(1-\frac{x^3}{\mathrm{e}^x}\right)$.

**Étape 2 — Étudier chaque facteur.**
Par croissances comparées, $\lim_{x\to+\infty}\frac{\mathrm{e}^x}{x^2}=+\infty$. De plus $\frac{x^3}{\mathrm{e}^x}=\frac{1}{\mathrm{e}^x/x^3}$ tend vers $0$, donc $1-\frac{x^3}{\mathrm{e}^x}$ tend vers $1$. Par produit, la limite est $+\infty\times 1=+\infty$.

**Étape 3 — Éliminer les autres propositions.**
A, B et C sont fausses : le quotient ne tend ni vers $0$, ni vers $1$, ni vers $-\infty$.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Réduire l'exposant au même dénominateur.**
Pour $x>0$, $\ln x-\ln(x+1)=\ln\left(\frac{x}{x+1}\right)$ d'après la relation $\ln a-\ln b=\ln\frac{a}{b}$.

**Étape 2 — Composer avec l'exponentielle.**
Ainsi $f(x)=\mathrm{e}^{\ln\left(\frac{x}{x+1}\right)}$. Comme $x>0$, le quotient $\frac{x}{x+1}$ est strictement positif et le logarithme est bien défini. Or $\mathrm{e}^{\ln t}=t$ pour tout $t>0$, donc avec $t=\frac{x}{x+1}$ on obtient $f(x)=\frac{x}{x+1}$.

> **Conclusion.** La forme simplifiée est $f(x)=\boxed{x/(x+1)}$.`,
    r`**Étape 1 — Examiner chaque affirmation.**
A : $\frac{(\ln x)^2}{x}$ tend vers $0$ (croissances comparées avec $a=\frac{1}{2}$, puis carré). B : $\frac{\mathrm{e}^x}{x^3}$ tend vers $+\infty$, donc B est fausse. C : $\sqrt{x}\ln x=x^{1/2}\ln x$ tend vers $0$ avec $a=\frac{1}{2}>0$. D : $\mathrm{e}^{-x}\ln x=\frac{\ln x}{x}\cdot\frac{x}{\mathrm{e}^x}$ tend vers $0\times 0=0$.

**Étape 2 — Sélectionner.**
A, C et D sont vraies ; B est la seule affirmation fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie : les réponses sont A « $\lim_{x\to+\infty} \dfrac{(\ln x)^2}{x}=0$ », C « $\lim_{x\to 0^+} \sqrt{x}\,\ln x=0$ » et D « $\lim_{x\to+\infty} \mathrm{e}^{-x}\ln x=0$ ».`,
    r`**Étape 1 — Étudier le comportement de l'exposant.**
Quand $x$ tend vers $0^+$, $\frac{1}{x}$ tend vers $+\infty$. On est donc dans le cas d'une composition avec une limite infinie.

**Étape 2 — Composer avec l'exponentielle.**
Comme $\lim_{t\to+\infty}\mathrm{e}^t=+\infty$, on obtient $\lim_{x\to 0^+}\mathrm{e}^{1/x}=+\infty$. La fonction $f$ n'admet pas de limite finie en $0^+$ : sa courbe possède une asymptote verticale d'équation $x=0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Diviser par le terme dominant.**
Pour $x>0$, on factorise par $\mathrm{e}^x$ au numérateur et au dénominateur :
$$\frac{2\mathrm{e}^x+3x^2}{\mathrm{e}^x-x}=\frac{2+3\frac{x^2}{\mathrm{e}^x}}{1-\frac{x}{\mathrm{e}^x}}.$$

**Étape 2 — Passer à la limite.**
Par croissances comparées, $\frac{x^2}{\mathrm{e}^x}$ et $\frac{x}{\mathrm{e}^x}$ tendent vers $0$. Le quotient admet donc la limite $\frac{2+3\times 0}{1-0}=2$.

> **Conclusion.** La limite cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser les croissances comparées.**
Pour $a>0$, on écrit $\frac{(\ln x)^2}{x^a}=\left(\frac{\ln x}{x^{a/2}}\right)^2$, car $\left(x^{a/2}\right)^2=x^a$. Or $\frac{\ln x}{x^{a/2}}$ tend vers $0$ puisque $\frac{a}{2}>0$. Le carré tend donc vers $0$ : toutes les valeurs strictement positives de $a$ conviennent.

**Étape 2 — Tester les quatre valeurs.**
$a=1$, $a=\frac{1}{2}$ et $a=\frac{1}{3}$ sont strictement positifs : les propositions A, B et C sont vraies. Pour $a=0$, $\frac{(\ln x)^2}{x^0}=(\ln x)^2$ tend vers $+\infty$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie : les réponses sont A « $a=1$ », B « $a=\dfrac{1}{2}$ » et C « $a=\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Réécrire le quotient.**
Pour $x>1$, $\frac{\mathrm{e}^x}{x^2\ln x}=\frac{\mathrm{e}^x}{x^3}\cdot\frac{x}{\ln x}$.

**Étape 2 — Évaluer les deux facteurs.**
Par croissances comparées, $\frac{\mathrm{e}^x}{x^3}$ tend vers $+\infty$ (avec $a=3$). De plus $\frac{\ln x}{x}$ tend vers $0$ par valeurs positives, donc son inverse $\frac{x}{\ln x}$ tend vers $+\infty$.

**Étape 3 — Conclure et éliminer.**
Par produit de limites infinies positives, la limite est $+\infty$. B, C et D sont fausses : le numérateur exponentiel l'emporte sur le produit $x^2\ln x$.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Transformer l'exposant.**
Pour tout réel $x$, on a $1+x^2\ge 1>0$, donc le logarithme $\ln(1+x^2)$ existe et $-\ln(1+x^2)=\ln\left(\frac{1}{1+x^2}\right)$.

**Étape 2 — Composer avec l'exponentielle.**
On a alors $f(x)=\mathrm{e}^{\ln\left(\frac{1}{1+x^2}\right)}$. Comme $\frac{1}{1+x^2}>0$, la relation $\mathrm{e}^{\ln t}=t$ s'applique et donne $f(x)=\frac{1}{1+x^2}$. Cette expression est définie et strictement positive sur $\mathbb{R}$ tout entier.

> **Conclusion.** La forme simplifiée est $f(x)=\boxed{1/(1+x^2)}$.`,
    r`**Étape 1 — Écrire la puissance comme une exponentielle.**
Pour $x>1$, $x^{\ln x}=\mathrm{e}^{\ln x\cdot\ln x}=\mathrm{e}^{(\ln x)^2}$. Ainsi
$$f(x)=\frac{\mathrm{e}^x}{\mathrm{e}^{(\ln x)^2}}=\mathrm{e}^{x-(\ln x)^2}=\mathrm{e}^{x\left(1-\frac{(\ln x)^2}{x}\right)}.$$

**Étape 2 — Étudier l'exposant.**
Par croissances comparées, $\frac{(\ln x)^2}{x}$ tend vers $0$ (on écrit $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt{x}}\right)^2$). Donc $1-\frac{(\ln x)^2}{x}$ tend vers $1$, et $x\left(1-\frac{(\ln x)^2}{x}\right)$ tend vers $+\infty$.

**Étape 3 — Conclure.**
Comme $\lim_{t\to+\infty}\mathrm{e}^t=+\infty$, on obtient $\lim_{x\to+\infty}f(x)=+\infty$. Les propositions A, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Factoriser dans chaque logarithme.**
Pour $x>0$, $\ln(x^2+3x+1)=\ln\left(x^2\left(1+\frac{3}{x}+\frac{1}{x^2}\right)\right)=2\ln x+\ln\left(1+\frac{3}{x}+\frac{1}{x^2}\right)$. De même, $\ln(x^3+1)=3\ln x+\ln\left(1+\frac{1}{x^3}\right)$.

**Étape 2 — Passer à la limite.**
Les deux termes correctifs tendent vers $\ln 1=0$. En divisant numérateur et dénominateur par $\ln x$, qui tend vers $+\infty$, le quotient tend vers $\frac{2}{3}$.

> **Conclusion.** La limite cherchée est $\boxed{\dfrac{2}{3}}$.`,
    r`**Étape 1 — Étudier la limite en $0^+$.**
Quand $x$ tend vers $0^+$, $\mathrm{e}^x$ tend vers $1$ et $x^2$ vers $0^+$ par valeurs positives, donc $\frac{\mathrm{e}^x}{x^2}$ tend vers $+\infty$ : la proposition A est vraie.

**Étape 2 — Étudier la limite en $+\infty$.**
Par croissances comparées, $\frac{\mathrm{e}^x}{x^2}$ tend vers $+\infty$ : la proposition B est fausse. Ensuite $\frac{f(x)}{x}=\frac{\mathrm{e}^x}{x^3}$ tend vers $+\infty$ par croissances comparées, donc C est vraie.

**Étape 3 — Tester la dernière proposition.**
$f(x)\mathrm{e}^{-x}=\frac{\mathrm{e}^x}{x^2}\mathrm{e}^{-x}=\frac{1}{x^2}$, qui tend vers $0$ et non vers $1$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie : les réponses sont A « $\lim_{x\to 0^+} f(x)=+\infty$ » et C « $\lim_{x\to+\infty} \dfrac{f(x)}{x}=+\infty$ ».`,
    r`**Étape 1 — Lever l'indétermination.**
Quand $x$ tend vers $+\infty$, $\mathrm{e}^x$ et $x^2$ tendent vers $+\infty$ : on factorise par $\mathrm{e}^x$. Pour tout réel $x$,
$$F(x)=\frac{\mathrm{e}^x}{\mathrm{e}^x\left(1+x^2\mathrm{e}^{-x}\right)}=\frac{1}{1+x^2\mathrm{e}^{-x}}.$$

**Étape 2 — Passer à la limite.**
Par croissances comparées, $\frac{x^2}{\mathrm{e}^x}=x^2\mathrm{e}^{-x}$ tend vers $0$. Donc $F(x)$ tend vers $\frac{1}{1+0}=1$. La droite d'équation $y=1$ est bien asymptote horizontale à la courbe de $F$ en $+\infty$.

> **Conclusion.** La réponse est « oui ».`,
  ],
  "tle-limites-fonctions-methodes-s3": [
    r`**Étape 1 — Appliquer le théorème de comparaison.**
Si $f(x) \ge g(x)$ au voisinage de $+\infty$ et si $\lim_{x\to+\infty} g(x) = +\infty$, alors $f$ est minorée par une fonction qui devient arbitrairement grande : pour tout réel $M$, on a $f(x) \ge g(x) \ge M$ pour $x$ assez grand. Donc $\lim_{x\to+\infty} f(x) = +\infty$.

**Étape 2 — Écarter les autres propositions.**
La proposition A donne le signe opposé : elle correspondrait à l'hypothèse $f(x) \le g(x)$ avec $\lim_{x\to+\infty} g(x) = -\infty$. La proposition C oublie que le théorème de comparaison permet précisément de conclure. La proposition D est impossible ici, puisque $f(x) \ge g(x)$ devient arbitrairement grand.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to+\infty} f(x) = +\infty$ ».`,
    r`**Étape 1 — Calculer la limite des deux bornes.**
Pour $x > 0$, on a $\lim_{x\to+\infty} \dfrac{1}{x} = 0$. Par somme avec la constante $1$, on obtient :
$$\lim_{x\to+\infty} \left(1 - \dfrac{1}{x}\right) = 1 \qquad\text{et}\qquad \lim_{x\to+\infty} \left(1 + \dfrac{1}{x}\right) = 1.$$

**Étape 2 — Appliquer le théorème des gendarmes.**
Pour tout $x > 0$, la fonction $f$ est encadrée par deux fonctions qui tendent toutes les deux vers $1$ en $+\infty$. Le théorème des gendarmes permet donc de conclure que $f$ admet une limite en $+\infty$ et que cette limite vaut $1$.

> **Conclusion.** On obtient $\lim_{x\to+\infty} f(x) = \boxed{1}$.`,
    r`**Étape 1 — Lever l'indétermination en factorisant.**
Pour $x \ne -2$, on écrit :
$$f(x) = \dfrac{3x - 1}{x + 2} = \dfrac{x\left(3 - \frac{1}{x}\right)}{x\left(1 + \frac{2}{x}\right)} = \dfrac{3 - \frac{1}{x}}{1 + \frac{2}{x}}.$$
Comme $\lim_{x\to+\infty} \dfrac{1}{x} = 0$, on obtient $\lim_{x\to+\infty} f(x) = \dfrac{3}{1} = 3$.

**Étape 2 — Interpréter et écarter les distracteurs.**
La droite $y = 3$ est asymptote horizontale à la courbe en $+\infty$. La proposition A confond la limite de $f$ avec celle de $\frac{1}{x}$ ; la proposition B est l'équation de l'asymptote verticale $x = -2$ ; la proposition D est le quotient des termes constants $-1$ et $2$, sans signification ici.

> **Conclusion.** La bonne réponse est la proposition C : « $y = 3$ ».`,
    r`**Étape 1 — Traduire la valeur absolue en encadrement.**
Pour tout $x > 0$, l'inégalité $\lvert f(x) - 3 \rvert \le \dfrac{1}{x^2}$ équivaut à :
$$3 - \dfrac{1}{x^2} \le f(x) \le 3 + \dfrac{1}{x^2}.$$

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\lim_{x\to+\infty} \dfrac{1}{x^2} = 0$, les deux bornes $3 - \dfrac{1}{x^2}$ et $3 + \dfrac{1}{x^2}$ tendent vers $3$. La fonction $f$ est encadrée par deux fonctions de même limite $3$, donc d'après le théorème des gendarmes, $\lim_{x\to+\infty} f(x) = 3$. On retrouve aussi le critère $\lvert f(x) - \ell \rvert \le \varphi(x)$ avec $\varphi(x) = \frac{1}{x^2}$ et $\ell = 3$.

> **Conclusion.** La limite cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On cherche $a$, $b$ et $c$ tels que $2x^2 - 3x + 5 = (x - 2)(ax + b) + c$. En développant, on obtient $ax^2 + (b - 2a)x + c - 2b$. Par identification, $a = 2$, $b - 4 = -3$ donc $b = 1$, et $c - 2 = 5$ donc $c = 7$. Vérification : $(x - 2)(2x + 1) + 7 = 2x^2 - 3x - 2 + 7 = 2x^2 - 3x + 5$.

**Étape 2 — Conclure sur l'asymptote.**
Ainsi, pour tout $x \ne 2$, $f(x) = 2x + 1 + \dfrac{7}{x - 2}$, d'où $f(x) - (2x + 1) = \dfrac{7}{x - 2}$. Comme $\lim_{x\to\pm\infty} \dfrac{7}{x - 2} = 0$, la droite $\Delta : y = 2x + 1$ est asymptote à la courbe en $+\infty$ et en $-\infty$.

> **Conclusion.** On obtient $f(x) - (2x + 1) = \boxed{\dfrac{7}{x - 2}}$, soit l'expression 7/(x-2).`,
    r`**Étape 1 — Calculer la différence avec l'asymptote.**
Pour $x > 1$, on a $f(x) - (2x + 3) = \dfrac{1}{x - 1}$.

**Étape 2 — Étudier le signe de cette différence.**
Comme $x > 1$, on a $x - 1 > 0$, donc $\dfrac{1}{x - 1} > 0$ et $f(x) - (2x + 3) > 0$. La courbe de $f$ est donc située au-dessus de la droite $\Delta$ pour tout $x > 1$.

**Étape 3 — Interpréter graphiquement.**
Comme $\lim_{x\to+\infty} \dfrac{1}{x - 1} = 0$, la droite $\Delta$ est bien asymptote en $+\infty$ ; le signe positif de l'écart indique que la courbe approche l'asymptote par le dessus.

> **Conclusion.** Pour $x > 1$, la courbe de $f$ est située au-dessus de $\Delta$ : la réponse est « au-dessus ».`,
    r`**Étape 1 — Encadrer la fonction cosinus.**
Pour tout réel $x$, on a $-1 \le \cos x \le 1$. Comme $x + 1 > 0$ pour $x > -1$, la division par $x + 1$ conserve l'ordre :
$$-\dfrac{1}{x + 1} \le \dfrac{\cos x}{x + 1} \le \dfrac{1}{x + 1}.$$

**Étape 2 — Appliquer le théorème des gendarmes.**
Or $\lim_{x\to+\infty} \dfrac{1}{x + 1} = 0$, donc $\lim_{x\to+\infty} \left(-\dfrac{1}{x + 1}\right) = 0$. Les deux bornes tendent vers $0$ : par le théorème des gendarmes, $\lim_{x\to+\infty} \dfrac{\cos x}{x + 1} = 0$.

**Étape 3 — Écarter les distracteurs.**
La proposition A confond le fait que $\cos x$ soit borné par $1$ avec la limite du quotient ; la proposition B est fausse car le quotient est borné en valeur absolue par $\frac{1}{x+1}$ ; la proposition C est fausse car l'encadrement prouve l'existence de la limite.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Faire apparaître $x^2$ sous la racine.**
Pour $x < 0$, on écrit $x^2 + 1 = x^2\left(1 + \dfrac{1}{x^2}\right)$, d'où :
$$\sqrt{x^2 + 1} = \sqrt{x^2} \times \sqrt{1 + \dfrac{1}{x^2}} = \lvert x \rvert \sqrt{1 + \dfrac{1}{x^2}} = -x\sqrt{1 + \dfrac{1}{x^2}},$$
car $\lvert x \rvert = -x$ lorsque $x < 0$.

**Étape 2 — Simplifier puis passer à la limite.**
Ainsi, pour $x < 0$, $\dfrac{\sqrt{x^2 + 1}}{x} = -\sqrt{1 + \dfrac{1}{x^2}}$. Comme $\lim_{x\to-\infty} \dfrac{1}{x^2} = 0$, on obtient $\lim_{x\to-\infty} \dfrac{\sqrt{x^2 + 1}}{x} = -\sqrt{1 + 0} = -1$.

**Étape 3 — Vérifier.**
Avec $x = -10$, le quotient vaut environ $-1{,}005$, proche de $-1$. L'erreur fréquente consiste à écrire $\sqrt{x^2} = x$, ce qui donne $1$ au lieu de $-1$.

> **Conclusion.** La limite cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Étudier le comportement en $-\infty$.**
Pour $x < 0$, $\sqrt{x^2 + 1} = \lvert x \rvert \sqrt{1 + \frac{1}{x^2}} = -x\sqrt{1 + \frac{1}{x^2}}$, donc :
$$f(x) = x\left(1 - \sqrt{1 + \dfrac{1}{x^2}}\right).$$

**Étape 2 — Calculer la limite.**
En multipliant par l'expression conjuguée, $f(x) = \dfrac{-\frac{1}{x}}{1 + \sqrt{1 + \frac{1}{x^2}}}$. Quand $x \to -\infty$, le numérateur tend vers $0$ et le dénominateur vers $2$, donc $f(x) \to 0$. La droite $y = 0$ est asymptote horizontale en $-\infty$.

**Étape 3 — Écarter les distracteurs.**
En $+\infty$, $f(x) - 2x = \sqrt{x^2 + 1} - x = \dfrac{1}{\sqrt{x^2 + 1} + x} \to 0$ : la droite $y = 2x$ est asymptote en $+\infty$, pas en $-\infty$. Les propositions B et C sont donc fausses en $-\infty$, et D est fausse puisque $y = 0$ est bien une asymptote.

> **Conclusion.** La bonne réponse est la proposition A : « la droite $y = 0$ ».`,
    r`**Étape 1 — Valider les propositions A et B.**
Pour A : comme $\lvert \sin x \rvert \le 1$, on a $\left\lvert \frac{\sin x}{x} \right\rvert \le \frac{1}{x}$ pour $x > 0$ ; par gendarmes, $\lim_{x\to+\infty} \frac{\sin x}{x} = 0$. Pour B : $\frac{x + \cos x}{x} = 1 + \frac{\cos x}{x}$ et $\frac{\cos x}{x} \to 0$ par gendarmes, donc la limite vaut $1$. A et B sont vraies.

**Étape 2 — Valider C et réfuter D.**
Pour C : $\sin x \ge -1$, donc $x + \sin x \ge x - 1$ ; comme $\lim_{x\to+\infty} (x - 1) = +\infty$, le théorème de comparaison donne $\lim_{x\to+\infty} (x + \sin x) = +\infty$. C est vraie. Pour D : $\left\lvert \frac{\cos x}{x} \right\rvert \le \frac{1}{x}$ donc $\frac{\cos x}{x} \to 0 \ne 1$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On écrit $2x^2 + 5x - 3 = (x + 1)(ax + b) + c$. En développant, on obtient $ax^2 + (a + b)x + b + c$. Par identification : $a = 2$, $a + b = 5$ donc $b = 3$, et $b + c = -3$ donc $c = -6$. Vérification : $(x + 1)(2x + 3) - 6 = 2x^2 + 5x + 3 - 6 = 2x^2 + 5x - 3$.

**Étape 2 — Identifier l'asymptote oblique.**
Pour $x \ne -1$, $f(x) = 2x + 3 - \dfrac{6}{x + 1}$, donc $f(x) - (2x + 3) = -\dfrac{6}{x + 1}$. Comme $\lim_{x\to+\infty} \dfrac{-6}{x + 1} = 0$, la droite $\Delta : y = 2x + 3$ est asymptote à la courbe en $+\infty$.

**Étape 3 — Lire l'ordonnée à l'origine.**
L'ordonnée à l'origine de $\Delta$ est la valeur de $y$ pour $x = 0$, soit $2 \times 0 + 3 = 3$.

> **Conclusion.** L'ordonnée à l'origine de l'asymptote est $\boxed{3}$.`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On développe $(x + 4)(x^2 + 1) = x^3 + 4x^2 + x + 4$, puis on soustrait :
$$x^3 + 4x^2 - 2x + 1 - (x^3 + 4x^2 + x + 4) = -3x - 3.$$
Donc $x^3 + 4x^2 - 2x + 1 = (x + 4)(x^2 + 1) + (-3x - 3)$, et pour tout réel $x$, $f(x) = x + 4 + \dfrac{-3x - 3}{x^2 + 1}$.

**Étape 2 — Étudier l'écart avec la droite $\Delta : y = x + 4$.**
On a $f(x) - (x + 4) = \dfrac{-3x - 3}{x^2 + 1}$. Le numérateur est de degré $1$ et le dénominateur de degré $2$, donc $\lim_{x\to+\infty} \left(f(x) - (x + 4)\right) = 0$ et $\lim_{x\to-\infty} \left(f(x) - (x + 4)\right) = 0$. La droite $\Delta$ est asymptote en $+\infty$ et en $-\infty$.

> **Conclusion.** On obtient $f(x) - (x + 4) = \boxed{\dfrac{-3x - 3}{x^2 + 1}}$, soit l'expression (-3x-3)/(x^2+1).`,
    r`**Étape 1 — Limite en $+\infty$.**
Pour $x > 0$, $\sqrt{x^2 + x} = x\sqrt{1 + \frac{1}{x}}$, donc en multipliant par le conjugué, $f(x) = \dfrac{1}{\sqrt{1 + \frac{1}{x}} + 1} \to \dfrac{1}{2}$. Ainsi $y = \dfrac{1}{2}$ est asymptote horizontale en $+\infty$.

**Étape 2 — Limite en $-\infty$ et choix de la proposition.**
Pour $x \le -1$, $\sqrt{x^2 + x} = -x\sqrt{1 + \frac{1}{x}}$ car $\sqrt{x^2} = -x$. Alors $f(x) - \left(-2x - \frac{1}{2}\right) = x\left(1 - \sqrt{1 + \frac{1}{x}}\right) + \frac{1}{2} = \dfrac{-1}{1 + \sqrt{1 + \frac{1}{x}}} + \frac{1}{2} \to 0$ : la droite $y = -2x - \frac{1}{2}$ est asymptote oblique en $-\infty$. Seule C est exacte ; D échange les deux infinis, A et B sont fausses en $+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « la droite $y = \dfrac{1}{2}$ est asymptote en $+\infty$ et la droite $y = -2x - \dfrac{1}{2}$ est asymptote en $-\infty$ ».`,
    r`**Étape 1 — Division et limite en $1$.**
On a $(x - 1)(x + 2) = x^2 + x - 2$, donc $x^2 + x - 3 = (x - 1)(x + 2) - 1$ et $f(x) = x + 2 - \dfrac{1}{x - 1}$. Quand $x \to 1^+$, $x + 2 \to 3$ et $\dfrac{1}{x - 1} \to +\infty$, donc $f(x) \to -\infty$ : la proposition A est vraie.

**Étape 2 — Asymptote et position.**
Comme $\lim_{x\to+\infty} \dfrac{-1}{x - 1} = 0$, la droite $y = x + 2$ est asymptote en $+\infty$ : B est vraie. Pour $x > 1$, $\dfrac{-1}{x - 1} < 0$, donc $f(x) < x + 2$ : la courbe est en dessous de l'asymptote, C est fausse.

**Étape 3 — Limite du quotient.**
Pour $x > 1$, $\dfrac{f(x)}{x} = 1 + \dfrac{2}{x} - \dfrac{1}{x(x - 1)}$, donc $\lim_{x\to+\infty} \dfrac{f(x)}{x} = 1$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Division euclidienne.**
On développe $(x - 2)(x^2 + 1) = x^3 - 2x^2 + x - 2$. En soustrayant du numérateur :
$$x^3 - 2x^2 + 4x - 5 - (x^3 - 2x^2 + x - 2) = 3x - 3.$$
Ainsi $f(x) = x - 2 + \dfrac{3x - 3}{x^2 + 1}$ et $\Delta : y = x - 2$ est asymptote en $+\infty$ car $\dfrac{3x - 3}{x^2 + 1} \to 0$.

**Étape 2 — Résoudre l'équation d'intersection.**
Un point de la courbe appartient à $\Delta$ si et seulement si $f(x) = x - 2$, soit $\dfrac{3x - 3}{x^2 + 1} = 0$. Comme $x^2 + 1 > 0$ pour tout réel $x$, cette équation équivaut à $3x - 3 = 0$, d'où $x = 1$.

**Étape 3 — Vérifier.**
$f(1) = \dfrac{1 - 2 + 4 - 5}{2} = -1$ et $1 - 2 = -1$ : le point $(1\,;\,-1)$ appartient bien aux deux courbes.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{1}$.`,
    r`**Étape 1 — Tester l'asymptote pour $f$.**
On a $f(x) - x = \sin x$. Or $\sin x$ oscille entre $-1$ et $1$ sans admettre de limite en $+\infty$ : $f(x) - x$ ne tend pas vers $0$, donc $y = x$ n'est pas asymptote à la courbe de $f$.

**Étape 2 — Tester l'asymptote pour $g$.**
On a $g(x) - x = \dfrac{\sin x}{x}$. Pour $x > 0$, $\left\lvert \dfrac{\sin x}{x} \right\rvert \le \dfrac{1}{x}$ et $\dfrac{1}{x} \to 0$, donc par gendarmes $\lim_{x\to+\infty} (g(x) - x) = 0$ : la droite $y = x$ est asymptote à la courbe de $g$ en $+\infty$.

**Étape 3 — Conclure sur les propositions.**
Seule $g$ admet $y = x$ pour asymptote : B est vraie. A est fausse à cause de $f$, C est fausse car $g$ la vérifie et D est fausse car $g$ admet cette asymptote.

> **Conclusion.** La bonne réponse est la proposition B : « seule la courbe de $g$ admet la droite $y = x$ pour asymptote en $+\infty$ ».`,
    r`**Étape 1 — Exploiter l'asymptote en $+\infty$.**
La condition $\lim_{x\to+\infty} \left(\sqrt{x^2 + ax + b} - (x + 3)\right) = 0$ donne, par multiplication par le conjugué :
$$\sqrt{x^2 + ax + b} - (x + 3) = \frac{(a - 6)x + (b - 9)}{\sqrt{x^2 + ax + b} + x + 3}.$$
Le dénominateur équivaut à $2x$, donc la limite vaut $\dfrac{a - 6}{2}$. Elle est nulle si et seulement si $a = 6$ ; avec $a = 6$, la fraction tend bien vers $0$.

**Étape 2 — Déterminer $b$ puis la limite en $-\infty$.**
On a $f(0) = \sqrt{b} = 2$, donc $b = 4$ et $f(x) = \sqrt{x^2 + 6x + 4}$. Pour $x < 0$, en multipliant par le conjugué :
$$f(x) + x = \frac{6x + 4}{\sqrt{x^2 + 6x + 4} - x}.$$
Le numérateur équivaut à $6x$ et le dénominateur à $-2x$, donc la limite vaut $\dfrac{6}{-2} = -3$.

> **Conclusion.** On obtient $\lim_{x\to-\infty} (f(x) + x) = \boxed{-3}$.`,
    r`**Étape 1 — Division euclidienne.**
On développe $(2x - 1)(x^2 + 1) = 2x^3 - x^2 + 2x - 1$. En soustrayant :
$$2x^3 - x^2 + 3x - 4 - (2x^3 - x^2 + 2x - 1) = x - 3.$$
Donc $f(x) = 2x - 1 + \dfrac{x - 3}{x^2 + 1}$.

**Étape 2 — Valider A et B.**
Comme $\dfrac{x - 3}{x^2 + 1} \to 0$ en $\pm\infty$, la droite $y = 2x - 1$ est asymptote en $+\infty$ et en $-\infty$ : B est vraie. De plus $f(x)$ se comporte comme $2x$ en $+\infty$, donc $f(x) \to +\infty$ : A est vraie.

**Étape 3 — Position et intersection.**
Le signe de $f(x) - (2x - 1) = \dfrac{x - 3}{x^2 + 1}$ est celui de $x - 3$. Pour $x < 3$, la différence est négative : la courbe est sous l'asymptote, donc C est fausse. Pour $x = 3$, elle est nulle : la courbe coupe l'asymptote au point d'abscisse $3$, donc D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier les deux asymptotes.**
On divise : $2x^2 + ax + 1 = (x + 2)(2x + a - 4) + (9 - 2a)$. Donc $f(x) = 2x + a - 4 + \dfrac{9 - 2a}{x + 2}$. La droite $x = -2$ est asymptote verticale (le numérateur en $-2$ vaut $9 - 2a$, non nul pour la valeur trouvée) et la droite $y = 2x + a - 4$ est asymptote oblique en $+\infty$ et en $-\infty$.

**Étape 2 — Écrire l'intersection.**
Le point d'intersection des deux asymptotes a pour abscisse $-2$ et pour ordonnée $2 \times (-2) + a - 4 = a - 8$.

**Étape 3 — Résoudre et vérifier.**
L'énoncé impose $a - 8 = 3$, donc $a = 11$. Alors $9 - 2a = -13 \ne 0$ : l'asymptote verticale $x = -2$ est bien confirmée, et l'asymptote oblique $y = 2x + 7$ passe par $A(-2\,;\,3)$.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
    r`**Étape 1 — Écrire $f(x)$ sous forme de racine décalée.**
On remarque que $x^2 + 2x + 2 = (x + 1)^2 + 1$, donc $f(x) = \sqrt{(x + 1)^2 + 1} - x$.

**Étape 2 — Comportement en $+\infty$.**
En multipliant par le conjugué, pour $x + 1 > 0$ :
$$f(x) - 1 = \sqrt{(x + 1)^2 + 1} - (x + 1) = \frac{1}{\sqrt{(x + 1)^2 + 1} + x + 1} \to 0.$$
Donc $f(x) \to 1$ : A est fausse, et $y = 1$ est asymptote horizontale en $+\infty$, donc B est vraie.

**Étape 3 — Comportement en $-\infty$.**
Posons $u = x + 1 \to -\infty$. Alors $f(x) - (-2x - 1) = \sqrt{u^2 + 1} + u = \dfrac{1}{\sqrt{u^2 + 1} - u} \to 0$, différence strictement positive. Ainsi $y = -2x - 1$ est asymptote oblique en $-\infty$ et la courbe est au-dessus : C et D sont vraies.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
  ],
  "tle-continuite-p10-s0": [
    r`**Étape 1 — Écrire la définition quantifiée.**
La proposition $\lim_{x\to a}f(x)=L$ s'écrit
$$\forall \varepsilon>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies \lvert f(x)-L\rvert<\varepsilon.$$

**Étape 2 — Nier mécaniquement.**
On échange chaque quantificateur avec le quantificateur dual : $\forall$ devient $\exists$ et $\exists$ devient $\forall$. L'implication $P\implies Q$ devient $P$ et non $Q$, et l'inégalité $\lvert f(x)-L\rvert<\varepsilon$ devient $\lvert f(x)-L\rvert\ge\varepsilon$. On obtient
$$\exists \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon.$$

**Étape 3 — Éliminer les distracteurs.**
A garde $\forall\varepsilon>0$ : c'est faux. C garde $\exists\delta>0$ et D garde $\forall x\in D$ : ces quantificateurs n'ont pas été échangés. Seule B correspond à la négation correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Pour $x>0$, on a $\sqrt{x^2+x}\sim x$, donc la différence est de la forme $+\infty-(+\infty)$. On multiplie et divise par la quantité conjuguée :
$$\sqrt{x^2+x}-x=\frac{\left(\sqrt{x^2+x}-x\right)\left(\sqrt{x^2+x}+x\right)}{\sqrt{x^2+x}+x}=\frac{x}{\sqrt{x^2+x}+x}.$$

**Étape 2 — Factoriser par $x>0$.**
On écrit $\sqrt{x^2+x}=x\sqrt{1+\dfrac1x}$, donc
$$\sqrt{x^2+x}-x=\frac{x}{x\left(\sqrt{1+\frac1x}+1\right)}=\frac{1}{\sqrt{1+\frac1x}+1}.$$

**Étape 3 — Passer à la limite.**
Comme $\dfrac1x\to0$ quand $x\to+\infty$, on obtient
$$\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)=\frac{1}{\sqrt{1}+1}=\frac12.$$

> **Conclusion.** La limite cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Nier une proposition universelle.**
La définition de $\lim_{x\to a}f(x)=L$ commence par « pour tout $\varepsilon>0$ ». La négation d'un énoncé de la forme $\forall \varepsilon>0,\ P(\varepsilon)$ est $\exists \varepsilon>0,\ \text{non }P(\varepsilon)$.

**Étape 2 — Nier les quantificateurs suivants et l'inégalité.**
Le $\exists\delta>0$ devient $\forall\delta>0$, le $\forall x\in D$ devient $\exists x\in D$, et la conclusion $\lvert f(x)-L\rvert<\varepsilon$ devient $\lvert f(x)-L\rvert\ge\varepsilon$. L'implication devient une conjonction.

**Étape 3 — Conclure.**
On obtient $\exists \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$ : c'est bien la négation annoncée. L'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Analyser la définition.**
Dire que $f(x)$ tend vers $+\infty$ quand $x$ tend vers $a$ signifie que l'on peut rendre $f(x)$ supérieur à n'importe quel réel $M>0$ donné, à condition que $x$ soit assez proche de $a$ tout en restant différent de $a$.

**Étape 2 — Traduire quantificateur par quantificateur.**
On écrit donc : pour tout $M>0$, il existe $\delta>0$ tel que, pour tout $x\in D$ vérifiant $0<\lvert x-a\rvert<\delta$, on ait $f(x)>M$. Cela correspond exactement à l'écriture A.

**Étape 3 — Éliminer les autres propositions.**
B inverse l'ordre de $\forall\delta$ et $\exists x$ et ne traduit pas une limite. C remplace « pour tout $M>0$ » par « il existe $M>0$ », ce qui est beaucoup trop faible. D majore $\lvert f(x)\rvert$ au lieu de $f(x)$ : il décrit une limite infinie sans direction, pas $+\infty$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall M>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M$ ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x>0$, on a
$$\sqrt{x+2}-\sqrt{x}=\frac{(x+2)-x}{\sqrt{x+2}+\sqrt{x}}=\frac{2}{\sqrt{x+2}+\sqrt{x}}.$$
Ainsi,
$$\sqrt{x}\left(\sqrt{x+2}-\sqrt{x}\right)=\frac{2\sqrt{x}}{\sqrt{x+2}+\sqrt{x}}.$$

**Étape 2 — Factoriser par $\sqrt{x}$.**
Comme $x>0$, $\sqrt{x+2}=\sqrt{x}\sqrt{1+\dfrac2x}$, d'où
$$\frac{2\sqrt{x}}{\sqrt{x+2}+\sqrt{x}}=\frac{2\sqrt{x}}{\sqrt{x}\left(\sqrt{1+\frac2x}+1\right)}=\frac{2}{\sqrt{1+\frac2x}+1}.$$

**Étape 3 — Calculer la limite.**
Quand $x\to+\infty$, $\dfrac2x\to0$, donc le dénominateur tend vers $\sqrt1+1=2$. La limite vaut $\dfrac22=1$.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier la bonne structure quantifiée.**
La convergence de $f(x)$ vers $L$ en $+\infty$ signifie : pour tout $\varepsilon>0$, il existe un réel $B$ tel que, dès que $x\in D$ vérifie $x\ge B$, on a $\lvert f(x)-L\rvert<\varepsilon$.

**Étape 2 — Comparer avec les propositions.**
L'écriture D contient exactement $\forall \varepsilon>0$, $\exists B\in\mathbb{R}$, $\forall x\in D$, $x\ge B \implies \lvert f(x)-L\rvert<\varepsilon$. C'est la traduction correcte.

**Étape 3 — Éliminer les distracteurs.**
A compare $f(x)$ à $\varepsilon$ au lieu de $\lvert f(x)-L\rvert$ : elle décrit une limite infinie. B échange $\exists B$ et $\forall B$, ce qui affaiblit la condition. C remplace $\forall\varepsilon>0$ par $\exists\varepsilon>0$ et utilise $x\le B$, ce qui correspond à une limite en $-\infty$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\forall \varepsilon>0,\ \exists B\in\mathbb{R},\ \forall x\in D,\ x\ge B \implies \lvert f(x)-L\rvert<\varepsilon$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
Pour $x>0$, $\sqrt{x^2+3x}$ et $x$ tendent tous deux vers $+\infty$ : la différence est de la forme $+\infty-(+\infty)$. On multiplie et divise par la quantité conjuguée :
$$\sqrt{x^2+3x}-x=\frac{(x^2+3x)-x^2}{\sqrt{x^2+3x}+x}=\frac{3x}{\sqrt{x^2+3x}+x}.$$

**Étape 2 — Factoriser par $x$.**
On a $\sqrt{x^2+3x}=x\sqrt{1+\dfrac3x}$ pour $x>0$, donc
$$\sqrt{x^2+3x}-x=\frac{3x}{x\left(\sqrt{1+\frac3x}+1\right)}=\frac{3}{\sqrt{1+\frac3x}+1}.$$

**Étape 3 — Conclure.**
Comme $\dfrac3x\to0$, le quotient tend vers $\dfrac{3}{\sqrt1+1}=\dfrac32=1{,}5$.

> **Conclusion.** La limite cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Étudier le comportement de $1/x$.**
Quand $x$ tend vers $0$ par valeurs non nulles, $\dfrac1x$ prend des valeurs arbitrairement grandes en valeur absolue, positives comme négatives.

**Étape 2 — Choisir deux suites de valeurs.**
Pour $x_n=\dfrac1{2n\pi}$ avec $n\ge1$, on a $x_n\to0$ et $f(x_n)=\sin(2n\pi)=0$. Pour $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$, on a aussi $y_n\to0$ et $f(y_n)=\sin\left(2n\pi+\dfrac{\pi}{2}\right)=\cos(2n\pi)=1$.

**Étape 3 — Conclure.**
La fonction prend des valeurs proches de $0$ et d'autres proches de $1$ sur tout voisinage de $0$ : elle ne peut pas tendre vers un réel $L$, car elle serait alors proche de $L$ pour tout $x$ assez proche de $0$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Factoriser sous la racine.**
Pour $x>0$, on écrit $4x+\sqrt{x}=4x\left(1+\dfrac{1}{4\sqrt{x}}\right)$, donc
$$\sqrt{4x+\sqrt{x}}=2\sqrt{x}\sqrt{1+\frac{1}{4\sqrt{x}}}.$$

**Étape 2 — Factoriser la différence.**
On en déduit
$$\sqrt{4x+\sqrt{x}}-2\sqrt{x}=2\sqrt{x}\left(\sqrt{1+\frac{1}{4\sqrt{x}}}-1\right).$$
Cette expression est de la forme $+\infty\times0$. Multiplions par la quantité conjuguée :
$$\sqrt{1+u}-1=\frac{u}{\sqrt{1+u}+1}\quad\text{avec}\quad u=\frac{1}{4\sqrt{x}}.$$

**Étape 3 — Calculer la limite.**
Ainsi,
$$\sqrt{4x+\sqrt{x}}-2\sqrt{x}=\frac{2\sqrt{x}\cdot\frac{1}{4\sqrt{x}}}{\sqrt{1+\frac{1}{4\sqrt{x}}}+1}=\frac{\frac12}{\sqrt{1+\frac{1}{4\sqrt{x}}}+1}.$$
Quand $x\to+\infty$, $\dfrac{1}{4\sqrt{x}}\to0$, donc la limite vaut $\dfrac{\frac12}{1+1}=\dfrac14=0{,}25$.

> **Conclusion.** La limite cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler la règle des formes indéterminées.**
Les quatre formes indéterminées classiques sont $\dfrac00$, $\dfrac{\infty}{\infty}$, $0\times\infty$ et $\infty-\infty$. Elles ne permettent pas de conclure directement et nécessitent une transformation de l'expression.

**Étape 2 — Tester chaque proposition.**
$\dfrac00$ est indéterminée (A). $\dfrac{\infty}{\infty}$ l'est aussi (B). $0\times\infty$ l'est également (C). En revanche, $\dfrac0{\infty}$ n'est pas indéterminée : le numérateur tend vers $0$ et le dénominateur devient très grand en valeur absolue, donc le quotient tend vers $0$.

**Étape 3 — Conclure.**
Les formes indéterminées sont donc les propositions A, B et C ; la proposition D est la seule qui se calcule directement.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\dfrac00$ », la proposition B : « $\dfrac{\infty}{\infty}$ » et la proposition C : « $0\times\infty$ ».`,
    r`**Étape 1 — Écrire la définition de $\lim_{x\to a}f(x)=+\infty$.**
On a
$$\forall M>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies f(x)>M.$$

**Étape 2 — Nier la proposition.**
En échangeant les quantificateurs et en niant la conclusion, on obtient
$$\exists M>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } f(x)\le M.$$
C'est exactement l'écriture de la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A garde $\exists\delta>0$ et un $\forall x$ : les quantificateurs ne sont pas correctement échangés. B conserve $\forall M$ et $\forall\delta$ : c'est faux. D remplace la conjonction par une implication et $\le$ par $<$ : la négation de $f(x)>M$ est $f(x)\le M$, pas $f(x)<M$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists M>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } f(x)\le M$ ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x>0$,
$$\sqrt{x^2+1}-x=\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac{1}{\sqrt{x^2+1}+x}.$$
On multiplie alors par $x$ :
$$x\left(\sqrt{x^2+1}-x\right)=\frac{x}{\sqrt{x^2+1}+x}=\frac{x}{x\left(\sqrt{1+\frac1{x^2}}+1\right)}=\frac{1}{\sqrt{1+\frac1{x^2}}+1}.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac1{x^2}\to0$, donc
$$\lim_{x\to+\infty}x\left(\sqrt{x^2+1}-x\right)=\frac{1}{\sqrt1+1}=\frac12.$$

**Étape 3 — Vérifier la cohérence.**
On avait une forme indéterminée $+\infty\times0$ ; la quantité conjuguée a permis de la lever. Le résultat $\dfrac12$ est positif, ce qui est cohérent avec le fait que $\sqrt{x^2+1}>x$ pour tout $x$.

> **Conclusion.** La limite cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Se reporter à la définition.**
La définition de $\lim_{x\to a}f(x)=L$ est
$$\forall \varepsilon>0,\ \exists \delta>0,\ \forall x\in D,\ 0<\lvert x-a\rvert<\delta \implies \lvert f(x)-L\rvert<\varepsilon.$$

**Étape 2 — Ni le premier quantificateur.**
Le premier quantificateur $\forall \varepsilon>0$ devient $\exists \varepsilon>0$ dans la négation. La négation commence donc par « il existe $\varepsilon>0$ », et non par « pour tout $\varepsilon>0$ ».

**Étape 3 — Conclure.**
La négation complète est $\exists \varepsilon>0,\ \forall \delta>0,\ \exists x\in D,\ 0<\lvert x-a\rvert<\delta \text{ et } \lvert f(x)-L\rvert\ge\varepsilon$. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Analyser la proposition A.**
Une fonction définie sur $D$ n'a pas nécessairement de limite en un point adhérent à $D$. Par exemple, $f(x)=\sin\left(\dfrac1x\right)$ n'a pas de limite en $0$, bien que $0$ soit adhérent à $\mathbb{R}^*$. La proposition A est fausse.

**Étape 2 — Vérifier les propositions B et D.**
L'unicité de la limite affirme que si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$. La proposition D est donc vraie, et la proposition B, qui dit qu'une fonction ne peut pas avoir deux limites finies distinctes en un même point, l'est aussi.

**Étape 3 — Réfuter la proposition C.**
Une fonction peut ne pas avoir de limite finie en $a$ tout en ayant une limite infinie : c'est le cas de $f(x)=\dfrac1{x^2}$ en $0$, pour laquelle $f(x)\to+\infty$. La proposition C est donc fausse. Les propositions vraies sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Une fonction ne peut pas avoir deux limites finies distinctes en un même point. » et la proposition D : « Si $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$, alors $L=L'$. ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x>0$, on a $x^2+x>0$ et $x^2-x>0$. Alors
$$\sqrt{x^2+x}-\sqrt{x^2-x}=\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}.$$

**Étape 2 — Factoriser par $x$.**
On écrit $\sqrt{x^2+x}=x\sqrt{1+\dfrac1x}$ et $\sqrt{x^2-x}=x\sqrt{1-\dfrac1x}$. Donc
$$\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\frac{2}{\sqrt{1+\frac1x}+\sqrt{1-\frac1x}}.$$

**Étape 3 — Calculer la limite.**
Quand $x\to+\infty$, $\dfrac1x\to0$, donc le dénominateur tend vers $\sqrt1+\sqrt1=2$. La limite vaut $\dfrac22=1$.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Exploiter la définition avec $\varepsilon=0{,}1$.**
On veut $\lvert x^2-4\rvert<0{,}1$ pour $0<\lvert x-2\rvert<\delta$. Or
$$x^2-4=(x-2)(x+2).$$
Si $\lvert x-2\rvert<0{,}01$, alors $1{,}99<x<2{,}01$, donc $\lvert x+2\rvert<4{,}01$. Ainsi
$$\lvert x^2-4\rvert=\lvert x-2\rvert\,\lvert x+2\rvert<0{,}01\times4{,}01=0{,}0401<0{,}1.$$

**Étape 2 — Vérifier que $\delta=0{,}01$ convient.**
La majoration précédente montre que $\delta=0{,}01$ convient. C'est la proposition A.

**Étape 3 — Montrer que les autres valeurs échouent.**
Pour $\delta=0{,}1$, prenons $x=2{,}05$ : on a $0<\lvert x-2\rvert=0{,}05<0{,}1$ mais $\lvert x^2-4\rvert=\lvert 4{,}2025-4\rvert=0{,}2025>0{,}1$. Le même contre-exemple $x=2{,}05$ appartient aussi aux boules de rayons $0{,}5$ et $1$, donc $\delta=0{,}5$ et $\delta=1$ ne conviennent pas non plus.

> **Conclusion.** La bonne réponse est la proposition A : « $\delta=0{,}01$ ».`,
    r`**Étape 1 — Lever l'indétermination.**
Pour $x>0$, on a
$$\sqrt{x^2+ax+1}-x=\frac{(x^2+ax+1)-x^2}{\sqrt{x^2+ax+1}+x}=\frac{ax+1}{\sqrt{x^2+ax+1}+x}.$$

**Étape 2 — Factoriser par $x$.**
Pour $x>0$, $\sqrt{x^2+ax+1}=x\sqrt{1+\dfrac ax+\dfrac1{x^2}}$. Donc
$$\sqrt{x^2+ax+1}-x=\frac{ax+1}{x\left(\sqrt{1+\frac ax+\frac1{x^2}}+1\right)}=\frac{a+\frac1x}{\sqrt{1+\frac ax+\frac1{x^2}}+1}.$$

**Étape 3 — Résoudre l'équation des limites.**
Quand $x\to+\infty$, le quotient tend vers $\dfrac a2$. On veut donc $\dfrac a2=3$, soit $a=6$. Pour $a=6$, la quantité sous la racine vaut $x^2+6x+1>0$ pour $x>0$, donc la fonction est bien définie au voisinage de $+\infty$.

> **Conclusion.** La valeur cherchée est $a=\boxed{6}$.`,
    r`**Étape 1 — Se rappeler la définition de la limite.**
Dire que $\lim_{x\to a}f(x)=L$ signifie que pour tout $\varepsilon>0$, il existe $\delta>0$ tel que, pour tout $x\in D$ avec $0<\lvert x-a\rvert<\delta$, on ait $\lvert f(x)-L\rvert<\varepsilon$.

**Étape 2 — Quantifier sur toutes les limites possibles.**
Dire que $f$ n'admet aucune limite en $a$, c'est dire qu'aucun réel $L$, ni $+\infty$, ni $-\infty$, ne peut être la limite de $f$ en $a$. Autrement dit, pour tout $L\in\mathbb{R}\cup\{-\infty,+\infty\}$, la proposition $\lim_{x\to a}f(x)=L$ est fausse.

**Étape 3 — Conclure.**
Cette formulation correspond exactement à celle de l'énoncé : l'affirmation est vraie. Il ne faut pas confondre « pas de limite finie » et « aucune limite » : $1/x^2$ n'a pas de limite finie en $0$ mais tend vers $+\infty$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Étudier la proposition A.**
On a
$$\sqrt{x+1}-\sqrt{x}=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt{x}}=\frac{1}{\sqrt{x+1}+\sqrt{x}}.$$
Le dénominateur tend vers $+\infty$, donc la limite est $0$, qui est finie. La proposition A est vraie.

**Étape 2 — Étudier la proposition B.**
En posant $u=\dfrac1x$, on a $x\sin\left(\dfrac1x\right)=\dfrac{\sin u}{u}$ avec $u\to0$. Or $\lim_{u\to0}\dfrac{\sin u}{u}=1$, donc la limite vaut $1$, qui est finie. La proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
Pour C, $\sin\left(\dfrac1x\right)$ n'a pas de limite en $0$ : elle prend des valeurs proches de $0$ et de $1$ sur tout voisinage de $0$. Pour D, on a $x+\sin x\ge x-1$, donc $x+\sin x\to+\infty$ : la limite est infinie, pas finie. Les limites finies sont donc A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt{x}\right)$ » et la proposition B : « $\lim_{x\to+\infty}x\sin\left(\dfrac1x\right)$ ».`,
    r`**Étape 1 — Choisir deux suites tendant vers $0$.**
On considère $x_n=\dfrac1{2n\pi}$ et $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$ pour $n\ge1$. Dans les deux cas, le dénominateur tend vers $+\infty$, donc $x_n\to0$ et $y_n\to0$, avec $x_n\neq0$ et $y_n\neq0$.

**Étape 2 — Calculer les images.**
On a $f(x_n)=\sin(2n\pi)=0$ pour tout $n\ge1$, et
$$f(y_n)=\sin\left(2n\pi+\frac{\pi}{2}\right)=\cos(2n\pi)=1.$$
Ainsi, $f(x_n)\to0$ tandis que $f(y_n)\to1$.

**Étape 3 — Conclure quant à l'absence de limite.**
Si $f$ admettait une limite $L$ en $0$, alors toute suite $(t_n)$ tendant vers $0$ avec $t_n\neq0$ vérifierait $f(t_n)\to L$. Ici on aurait à la fois $L=0$ et $L=1$, ce qui est impossible. La paire de suites de la proposition A permet donc de conclure ; B donne deux suites d'images égales à $0$, C utilise des suites qui ne tendent pas vers $0$, et D ne fournit qu'une seule information.

> **Conclusion.** La bonne réponse est la proposition A : « $x_n=\dfrac1{2n\pi}$ et $y_n=\dfrac1{2n\pi+\frac{\pi}{2}}$, pour lesquelles $f(x_n)=0$ et $f(y_n)=1$. ».`,
  ],
  "tle-continuite-p10-s1": [
    r`**Étape 1 — Énoncer le théorème de composition.**
Si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$. C'est la version la plus sûre de la règle de composition.

**Étape 2 — Vérifier la proposition D.**
La proposition D reprend exactement cet énoncé : la continuité de $g$ en $b$ permet de remplacer $g(f(x))$ par $g(b)$ à la limite. Elle est donc vraie.

**Étape 3 — Éliminer les distracteurs.**
A est fausse sans hypothèse supplémentaire : si $f$ prend la valeur $b$ en des points arbitrairement proches de $a$, la valeur de $g$ en $b$ peut différer de la limite de $g$ en $b$. B et C sont insuffisantes : être définie ou croissante en $b$ n'entraîne pas la continuité en $b$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$. ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $x\neq0$, on factorise numérateur et dénominateur par $x^2$ :
$$\frac{3x^2+2x-1}{x^2-x+4}=\frac{x^2\left(3+\frac2x-\frac1{x^2}\right)}{x^2\left(1-\frac1x+\frac4{x^2}\right)}=\frac{3+\frac2x-\frac1{x^2}}{1-\frac1x+\frac4{x^2}}.$$

**Étape 2 — Calculer la limite.**
Quand $x\to+\infty$, les quotients $\dfrac2x$, $\dfrac1{x^2}$, $\dfrac1x$ et $\dfrac4{x^2}$ tendent vers $0$. Le quotient tend donc vers $\dfrac{3+0-0}{1-0+0}=3$.

**Étape 3 — Vérifier la règle utilisée.**
Le numérateur et le dénominateur tendent tous deux vers $+\infty$ : on est bien dans une forme indéterminée $\dfrac{\infty}{\infty}$, levée par la factorisation par le terme de plus haut degré. La limite est finie et vaut $3$.

> **Conclusion.** La limite cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la règle de la somme.**
Si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{x\to a}g(x)=+\infty$, alors pour tout réel $M>0$, il existe un voisinage de $a$ sur lequel $f(x)>M$ et $g(x)>M$.

**Étape 2 — Additionner les inégalités.**
Sur l'intersection de ces deux voisinages, on a $f(x)+g(x)>2M$. Comme $2M$ peut être choisi arbitrairement grand, on obtient $\lim_{x\to a}(f(x)+g(x))=+\infty$.

**Étape 3 — Conclure.**
La forme $+\infty+(+\infty)$ n'est pas indéterminée : elle donne toujours $+\infty$. L'affirmation est donc vraie. On notera que $+\infty-(+\infty)$ est en revanche une forme indéterminée.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de carrés : $x^2-4=(x-2)(x+2)$. Pour $x\neq2$, on peut donc simplifier :
$$\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2.$$

**Étape 2 — Passer à la limite.**
La fonction $x\mapsto x+2$ est une fonction affine, donc continue. Quand $x\to2$, $x+2\to4$. Ainsi $\lim_{x\to2}\dfrac{x^2-4}{x-2}=4$.

**Étape 3 — Interpréter.**
En remplaçant directement $x$ par $2$, on obtenait la forme indéterminée $\dfrac00$. La factorisation a permis de simplifier par $x-2$, ce qui est licite car $x\neq2$ dans le calcul d'une limite.

> **Conclusion.** La limite cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître les formes indéterminées.**
Les formes indéterminées classiques sont $\dfrac00$, $\dfrac{\infty}{\infty}$, $0\times\infty$ et $\infty-\infty$. Les propositions A, B et C en font partie.

**Étape 2 — Analyser la proposition D.**
La somme $+\infty+(+\infty)$ n'est pas indéterminée : la somme de deux quantités qui deviennent arbitrairement grandes devient elle-même arbitrairement grande. On a donc toujours $\lim(f+g)=+\infty$.

**Étape 3 — Conclure.**
Les formes indéterminées sont exactement les propositions A, B et C. La proposition D donne directement $+\infty$ et ne nécessite aucune transformation.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\dfrac00$ », la proposition B : « $\dfrac{\infty}{\infty}$ » et la proposition C : « $0\times\infty$ ».`,
    r`**Étape 1 — Vérifier les hypothèses de composition.**
On a $\lim_{x\to+\infty}f(x)=\lim_{x\to+\infty}\dfrac1{x^2}=0$. La fonction $g:y\mapsto\dfrac1{1+y}$ est continue en $0$, car $1+0\neq0$, et $g(0)=1$.

**Étape 2 — Appliquer la règle de composition.**
Le théorème de composition donne donc
$$\lim_{x\to+\infty}g(f(x))=g(0)=1.$$

**Étape 3 — Vérifier par le calcul direct.**
On a $g(f(x))=\dfrac1{1+\frac1{x^2}}$, qui tend bien vers $\dfrac1{1+0}=1$. Les autres propositions sont donc fausses : la limite n'est ni $0$, ni $+\infty$, et elle existe.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Simplifier l'expression entre parenthèses.**
On met $3$ au même dénominateur :
$$\frac{3x+2}{x+1}-3=\frac{3x+2-3(x+1)}{x+1}=\frac{3x+2-3x-3}{x+1}=\frac{-1}{x+1}.$$

**Étape 2 — Multiplier par $x$.**
Pour $x>0$, on obtient
$$x\left(\frac{3x+2}{x+1}-3\right)=\frac{-x}{x+1}=\frac{-1}{1+\frac1x}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac1x\to0$, donc l'expression tend vers $\dfrac{-1}{1+0}=-1$. On avait au départ une forme indéterminée $+\infty\times0$, levée par la simplification algébrique.

> **Conclusion.** La limite cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître la forme.**
Si $\lim f=0$ et $\lim g=+\infty$, le produit $fg$ est de la forme $0\times\infty$, qui est une forme indéterminée : on ne peut pas conclure sans étude plus fine.

**Étape 2 — Construire un contre-exemple.**
Prenons $f(x)=x$ et $g(x)=\dfrac1{x^2}$ au voisinage de $0$ par valeurs positives. Alors $f(x)\to0$, $g(x)\to+\infty$, mais $f(x)g(x)=\dfrac1x\to+\infty$, et non $0$.

**Étape 3 — Conclure.**
Le résultat dépend des fonctions : il peut être $0$, un réel non nul, ou $+\infty$. L'affirmation qui annonce toujours $0$ est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x>0$,
$$\sqrt{x+3}-\sqrt{x}=\frac{(x+3)-x}{\sqrt{x+3}+\sqrt{x}}=\frac{3}{\sqrt{x+3}+\sqrt{x}}.$$
Ainsi,
$$\sqrt{x}\left(\sqrt{x+3}-\sqrt{x}\right)=\frac{3\sqrt{x}}{\sqrt{x+3}+\sqrt{x}}.$$

**Étape 2 — Factoriser par $\sqrt{x}$.**
On écrit $\sqrt{x+3}=\sqrt{x}\sqrt{1+\dfrac3x}$ pour $x>0$, d'où
$$\frac{3\sqrt{x}}{\sqrt{x+3}+\sqrt{x}}=\frac{3}{\sqrt{1+\frac3x}+1}.$$

**Étape 3 — Conclure.**
Quand $x\to+\infty$, $\dfrac3x\to0$, donc la limite vaut $\dfrac{3}{\sqrt1+1}=\dfrac32=1{,}5$.

> **Conclusion.** La limite cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La forme $0\times\infty$ est bien indéterminée : la limite du produit dépend des vitesses de convergence vers $0$ et vers $+\infty$. La proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**
Si $\lim f=+\infty$ et $\lim g=+\infty$, alors $f-g$ est de la forme $\infty-\infty$, indéterminée. Par exemple, avec $f(x)=x^2+x$ et $g(x)=x^2$ en $+\infty$, on a $f-g=x\to+\infty$, et non $0$. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
Si $f\to2$ et $g\to+\infty$, alors pour $x$ assez grand $f(x)\ge1$, donc $f(x)g(x)\ge g(x)\to+\infty$ : la proposition C est vraie. Si $f\to+\infty$, alors $\dfrac1{f(x)}\to0$ : la proposition D est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim f=0$ et $\lim g=+\infty$, alors la limite de $fg$ est une forme indéterminée. », la proposition C : « Si $\lim f=2$ et $\lim g=+\infty$, alors $\lim(fg)=+\infty$. » et la proposition D : « Si $\lim f=+\infty$, alors $\lim\dfrac1f=0$. ».`,
    r`**Étape 1 — Calculer $g(f(x))$.**
Comme $f(x)=0$ pour tout réel $x$, on a $g(f(x))=g(0)=1$ pour tout $x$. La fonction composée est donc la fonction constante égale à $1$.

**Étape 2 — En déduire la limite.**
La limite d'une fonction constante est cette constante : $\lim_{x\to a}g(f(x))=1$. C'est la proposition B.

**Étape 3 — Expliquer le mécanisme.**
On a pourtant $\lim_{y\to0}g(y)=0$, car $g(y)=0$ pour $y\neq0$. Mais ici $f$ stationne sur la valeur $0$, et la limite de $g(f(x))$ utilise $g(0)=1$. C'est précisément le contre-exemple montrant que l'hypothèse $g$ continue en $0$ (ou $f(x)\neq0$ au voisinage de $a$) est nécessaire. Les propositions A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x\to0$, $\sqrt{1+x}\to1$ et le numérateur $\sqrt{1+x}-1$ tend vers $0$, tandis que le dénominateur $x$ tend vers $0$. On est dans une forme indéterminée $\dfrac00$.

**Étape 2 — Multiplier par la quantité conjuguée.**
Pour $x\neq0$ et $x>-1$,
$$\frac{\sqrt{1+x}-1}{x}=\frac{(\sqrt{1+x}-1)(\sqrt{1+x}+1)}{x(\sqrt{1+x}+1)}=\frac{(1+x)-1}{x(\sqrt{1+x}+1)}=\frac{x}{x(\sqrt{1+x}+1)}.$$
Après simplification par $x\neq0$ :
$$\frac{\sqrt{1+x}-1}{x}=\frac{1}{\sqrt{1+x}+1}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to0$, $\sqrt{1+x}\to1$, donc l'expression tend vers $\dfrac{1}{1+1}=\dfrac12=0{,}5$.

> **Conclusion.** La limite cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Si $f$ et $g$ tendent toutes deux vers $0$, le quotient $f/g$ est de la forme $\dfrac00$, qui ne permet pas de conclure directement.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x$ et $g(x)=x^2$ au voisinage de $0$ par valeurs non nulles. Alors $f(x)\to0$ et $g(x)\to0$, mais
$$\frac{f(x)}{g(x)}=\frac{x}{x^2}=\frac1x.$$
Pour $x>0$, ce quotient tend vers $+\infty$, et il n'admet pas de limite finie en $0$.

**Étape 3 — Conclure.**
Le quotient de deux fonctions tendant vers $0$ peut tendre vers $0$, un réel non nul, $+\infty$ ou ne pas avoir de limite. L'affirmation qui annonce toujours $0$ est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $x>0$, on multiplie par la quantité conjuguée :
$$\sqrt{x^2+1}-x=\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac{1}{\sqrt{x^2+1}+x}.$$
Le dénominateur tend vers $+\infty$, donc la limite est $0$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
On divise numérateur et dénominateur par $x^2$ : $\dfrac{2x+1}{x^2+1}=\dfrac{\frac2x+\frac1{x^2}}{1+\frac1{x^2}}$. Le numérateur tend vers $0$ et le dénominateur vers $1$, donc la limite est $0$. La proposition B est vraie.

**Étape 3 — Écarter C et vérifier D.**
Pour C, $\dfrac{x^2+1}{x}=x+\dfrac1x$ tend vers $+\infty$ quand $x\to+\infty$ et vers $-\infty$ quand $x\to-\infty$ : la limite en $0$ n'est pas $0$. Pour D, $\sqrt{x}\to0$ quand $x\to0^+$ : la proposition D est vraie. Les limites nulles sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\left(\sqrt{x^2+1}-x\right)$ », la proposition B : « $\lim_{x\to+\infty}\dfrac{2x+1}{x^2+1}$ » et la proposition D : « $\lim_{x\to0^+}\sqrt{x}$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x\to3$, $\sqrt{x+1}\to2$ et $x-3\to0$. Le quotient est de la forme $\dfrac00$.

**Étape 2 — Multiplier par la quantité conjuguée.**
Pour $x>3$ (donc $x\neq3$),
$$\frac{\sqrt{x+1}-2}{x-3}=\frac{(\sqrt{x+1}-2)(\sqrt{x+1}+2)}{(x-3)(\sqrt{x+1}+2)}=\frac{(x+1)-4}{(x-3)(\sqrt{x+1}+2)}.$$
Comme $x+1-4=x-3$, on simplifie :
$$\frac{\sqrt{x+1}-2}{x-3}=\frac{1}{\sqrt{x+1}+2}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to3$, $\sqrt{x+1}\to2$, donc l'expression tend vers $\dfrac{1}{2+2}=\dfrac14=0{,}25$.

> **Conclusion.** La limite cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Comprendre le rôle de la condition.**
La règle générale demande que $y$ reste différent de $b$ lorsque l'on calcule $\lim_{y\to b}g(y)$. Or $y=f(x)$ tend vers $b$ ; il faut donc s'assurer que $f(x)$ n'est pas égal à $b$ au voisinage de $a$, sinon $g(f(x))$ peut prendre la valeur $g(b)$ au lieu de suivre la limite de $g$ en $b$. La condition correcte est la proposition C.

**Étape 2 — Écarter les propositions A et B.**
Le fait que $g$ soit définie en $b$ ne garantit pas sa continuité en $b$ (proposition A fausse). De même, la continuité de $f$ en $a$ n'empêche pas $f$ de valoir $b$ sur une infinité de points proches de $a$ : par exemple $f$ constante égale à $b$ est continue en $a$ (proposition B fausse).

**Étape 3 — Écarter la proposition D.**
Être bornée au voisinage de $a$ n'interdit pas à $f$ de prendre la valeur $b$ : une fonction constante égale à $b$ est bornée. La proposition D est donc insuffisante. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)\neq b$ pour tout $x$ assez proche de $a$. ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x>1$, les deux racines sont définies et
$$\sqrt{x+\sqrt{x}}-\sqrt{x-\sqrt{x}}=\frac{(x+\sqrt{x})-(x-\sqrt{x})}{\sqrt{x+\sqrt{x}}+\sqrt{x-\sqrt{x}}}=\frac{2\sqrt{x}}{\sqrt{x+\sqrt{x}}+\sqrt{x-\sqrt{x}}}.$$

**Étape 2 — Factoriser par $\sqrt{x}$.**
On écrit $\sqrt{x+\sqrt{x}}=\sqrt{x}\sqrt{1+\dfrac1{\sqrt{x}}}$ et $\sqrt{x-\sqrt{x}}=\sqrt{x}\sqrt{1-\dfrac1{\sqrt{x}}}$. Donc
$$\frac{2\sqrt{x}}{\sqrt{x+\sqrt{x}}+\sqrt{x-\sqrt{x}}}=\frac{2}{\sqrt{1+\frac1{\sqrt{x}}}+\sqrt{1-\frac1{\sqrt{x}}}}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac1{\sqrt{x}}\to0$, donc le dénominateur tend vers $\sqrt1+\sqrt1=2$. La limite vaut $\dfrac22=1$.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier l'hypothèse de continuité.**
L'énoncé suppose $\lim_{x\to a}f(x)=b$ et $g$ continue en $b$. La continuité de $g$ en $b$ signifie précisément que $\lim_{y\to b}g(y)=g(b)$.

**Étape 2 — Appliquer le théorème de composition.**
Avec ces hypothèses, le théorème affirme que $\lim_{x\to a}g(f(x))=\lim_{y\to b}g(y)=g(b)$. La condition supplémentaire $f(x)\neq b$ n'est pas nécessaire ici, car $g$ a la même valeur limite $g(b)$ lorsque $y$ tend vers $b$, que $y$ soit égal à $b$ ou non.

**Étape 3 — Conclure.**
La règle énoncée est donc toujours valable : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la version du théorème de composition avec $g$ continue en $0$ : on a bien $\lim g(f(x))=g(0)$. Elle est vraie. La proposition B est la version générale : si $f(x)\neq b$ au voisinage de $a$, le calcul de $\lim_{y\to b}g(y)$ s'applique le long des valeurs prises par $f$, donc la limite est $c$. Elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $f(x)\to+\infty$ et $g(y)\to+\infty$ quand $y\to+\infty$, alors pour tout réel $M>0$, il existe $A$ tel que $y\ge A$ entraîne $g(y)\ge M$, et il existe un voisinage de $a$ tel que $f(x)\ge A$ ; alors $g(f(x))\ge M$. Ainsi $g(f(x))\to+\infty$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $f\to0$ et $g\to0$, le quotient $f/g$ est de la forme indéterminée $\dfrac00$ et n'a aucune raison de tendre vers $1$. Par exemple, avec $f(x)=x$ et $g(x)=x^2$ en $0$, $f/g=1/x$ ne tend pas vers $1$. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=0$ et si $g$ est continue en $0$, alors $\lim_{x\to a}g(f(x))=g(0)$. », la proposition B : « Si $\lim_{x\to a}f(x)=b$ et $\lim_{y\to b}g(y)=c$, avec $f(x)\neq b$ au voisinage de $a$, alors $\lim_{x\to a}g(f(x))=c$. » et la proposition C : « Si $\lim_{x\to a}f(x)=+\infty$ et $\lim_{y\to+\infty}g(y)=+\infty$, alors $\lim_{x\to a}g(f(x))=+\infty$. ».`,
    r`**Étape 1 — Utiliser une identité trigonométrique.**
On sait que $1-\cos x=2\sin^2\left(\dfrac x2\right)$. Donc, pour $x\neq0$,
$$\frac{1-\cos x}{x^2}=\frac{2\sin^2\left(\frac x2\right)}{x^2}=2\left(\frac{\sin\left(\frac x2\right)}{x}\right)^2.$$

**Étape 2 — Faire apparaître $\dfrac{\sin u}{u}$.**
Comme $x=2\cdot\dfrac x2$, on a
$$\frac{\sin\left(\frac x2\right)}{x}=\frac12\cdot\frac{\sin\left(\frac x2\right)}{\frac x2}.$$
En posant $u=\dfrac x2$, on a $u\to0$ quand $x\to0$, donc $\dfrac{\sin u}{u}\to1$. Ainsi
$$\frac{\sin\left(\frac x2\right)}{x}\longrightarrow\frac12.$$

**Étape 3 — Conclure.**
On en déduit
$$\frac{1-\cos x}{x^2}=2\left(\frac{\sin\left(\frac x2\right)}{x}\right)^2\longrightarrow2\times\left(\frac12\right)^2=2\times\frac14=\frac12.$$
La proposition B est donc correcte ; les valeurs $0$, $1$ et $+\infty$ sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac12$ ».`,
  ],
  "tle-continuite-p10-s2": [
    r`**Étape 1 — Limite à gauche en $0$.**
Si $x<0$, alors $\dfrac1x$ est négatif et sa valeur absolue devient arbitrairement grande quand $x$ se rapproche de $0$ : $\lim_{x\to0^-}\dfrac1x=-\infty$.

**Étape 2 — Limite à droite en $0$.**
Si $x>0$, alors $\dfrac1x$ est positif et devient arbitrairement grand quand $x$ se rapproche de $0$ : $\lim_{x\to0^+}\dfrac1x=+\infty$.

**Étape 3 — Conclure.**
Les deux limites latérales sont donc respectivement $-\infty$ et $+\infty$, ce qui correspond à la proposition B. Les limites ne sont pas égales, donc $1/x$ n'admet pas de limite en $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to0^-}f(x)=-\infty$ et $\lim_{x\to0^+}f(x)=+\infty$ ».`,
    r`**Étape 1 — Simplifier pour $x>0$.**
Si $x>0$, alors $\lvert x\rvert=x$. Donc
$$f(x)=\frac{\lvert x\rvert}{x}=\frac{x}{x}=1.$$

**Étape 2 — Passer à la limite.**
La fonction $f$ est constante égale à $1$ sur $]0,+\infty[$. Sa limite quand $x$ tend vers $0$ par valeurs supérieures vaut donc $1$.

**Étape 3 — Vérifier avec l'autre côté.**
Pour $x<0$, on a $\lvert x\rvert=-x$, donc $f(x)=-1$ et $\lim_{x\to0^-}f(x)=-1$. Les limites latérales sont différentes : $f$ n'a pas de limite en $0$, mais la limite à droite demandée est bien $1$.

> **Conclusion.** La limite cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le critère d'existence.**
Une fonction $f$ admet la limite $L$ en $a$ si et seulement si ses limites à gauche et à droite en $a$ existent et sont égales à $L$.

**Étape 2 — Appliquer l'hypothèse.**
L'énoncé suppose précisément $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$. Les deux limites latérales existent donc et coïncident.

**Étape 3 — Conclure.**
Par le critère rappelé, on peut affirmer que $\lim_{x\to a}f(x)=L$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le domaine.**
La fonction $f(x)=\sqrt{x-1}$ est définie pour $x-1\ge0$, c'est-à-dire pour $x\in[1,+\infty[$. On ne peut donc étudier que la limite à droite en $1$, pas la limite à gauche.

**Étape 2 — Calculer la limite.**
Quand $x\to1^+$, on a $x-1\to0^+$, et la fonction racine carrée est continue en $0$ avec $\sqrt0=0$. Donc
$$\lim_{x\to1^+}\sqrt{x-1}=\sqrt0=0.$$

**Étape 3 — Interpréter.**
La courbe de $f$ part du point $(1,0)$ et la limite à droite vaut $0$. Il n'y a pas d'asymptote verticale en $1$, car la limite est finie.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Chercher l'asymptote verticale.**
Le dénominateur $x-1$ s'annule en $x=1$ et le numérateur y vaut $2(1)+1=3\neq0$. Quand $x\to1$, le quotient tend donc vers l'infini en valeur absolue : la droite d'équation $x=1$ est asymptote verticale.

**Étape 2 — Chercher l'asymptote horizontale.**
En divisant numérateur et dénominateur par $x$,
$$\frac{2x+1}{x-1}=\frac{2+\frac1x}{1-\frac1x}\longrightarrow2\quad\text{quand }x\to\pm\infty.$$
La droite d'équation $y=2$ est donc asymptote horizontale en $+\infty$ et en $-\infty$.

**Étape 3 — Éliminer les autres droites.**
$y=1$ n'est pas une asymptote horizontale car la limite est $2$, et $x=2$ n'est pas une asymptote verticale car la fonction est définie et finie en $2$. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=1$ » et la proposition B : « La droite d'équation $y=2$ ».`,
    r`**Étape 1 — Calculer la limite à gauche.**
Pour $x<1$, on a $f(x)=x^2$, donc
$$\lim_{x\to1^-}f(x)=1^2=1.$$

**Étape 2 — Calculer la limite à droite.**
Pour $x\ge1$, on a $f(x)=2x-1$, donc
$$\lim_{x\to1^+}f(x)=2\times1-1=1.$$

**Étape 3 — Conclure.**
Les limites à gauche et à droite en $1$ existent et sont égales à $1$. Par le critère des limites latérales, $\lim_{x\to1}f(x)=1$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
En remplaçant $x$ par $2$, le numérateur vaut $4+4-8=0$ et le dénominateur vaut $0$. On est dans une forme indéterminée $\dfrac00$.

**Étape 2 — Factoriser.**
Le trinôme $x^2+2x-8$ admet pour racines $2$ et $-4$, donc $x^2+2x-8=(x-2)(x+4)$. Pour $x\neq2$,
$$\frac{x^2+2x-8}{x-2}=\frac{(x-2)(x+4)}{x-2}=x+4.$$

**Étape 3 — Passer à la limite à gauche.**
Quand $x\to2^-$, on a $x+4\to6$. La limite à gauche vaut donc $6$ (et la limite à droite vaudrait également $6$).

> **Conclusion.** La limite cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser le critère des limites latérales.**
Pour que $f$ admette une limite en $a$, il faut et il suffit que ses limites à gauche et à droite en $a$ existent et soient égales.

**Étape 2 — Raisonner par contraposée.**
Si les limites à gauche et à droite existent mais sont différentes, elles ne peuvent pas être toutes deux égales à une même valeur $L$. Aucune limite $L$ ne peut donc convenir.

**Étape 3 — Conclure.**
Dans le cas où l'une des limites latérales n'existe pas, $f$ ne peut pas davantage avoir de limite en $a$. L'affirmation proposée est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la limite en $+\infty$.**
Pour $x>0$, on divise numérateur et dénominateur par $x$ :
$$\frac{3x-2}{x+1}=\frac{3-\frac2x}{1+\frac1x}.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac2x\to0$ et $\dfrac1x\to0$, donc la limite vaut $\dfrac{3-0}{1+0}=3$. La droite d'équation $y=3$ est donc asymptote horizontale en $+\infty$.

**Étape 3 — Vérifier en $-\infty$.**
Le même calcul donne $\lim_{x\to-\infty}\dfrac{3x-2}{x+1}=3$ : l'asymptote horizontale est la même aux deux extrémités. Son ordonnée est $3$.

> **Conclusion.** L'ordonnée cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $x<0$, $\dfrac1x$ est négatif et tend vers $-\infty$ quand $x\to0^-$. La proposition A est vraie ; la proposition B est fausse car à droite la limite est $+\infty$.

**Étape 2 — Vérifier la proposition C.**
Quand $x\to0$, $\lvert 1/x\rvert\to+\infty$. La droite d'équation $x=0$ est donc une asymptote verticale à la courbe de $f$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La droite d'équation $y=0$ est une asymptote horizontale, car $\lim_{x\to\pm\infty}\dfrac1x=0$, et non une asymptote verticale. La proposition D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^-}f(x)=-\infty$ » et la proposition C : « La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$. ».`,
    r`**Étape 1 — Calculer les limites latérales en $1$.**
Pour $x<1$, $f(x)=x^2$, donc $\lim_{x\to1^-}f(x)=1$. Pour $x>1$, $f(x)=ax+1$, donc $\lim_{x\to1^+}f(x)=a+1$.

**Étape 2 — Écrire la condition d'existence.**
La limite $\lim_{x\to1}f(x)$ existe si et seulement si les deux limites latérales sont égales :
$$a+1=1.$$

**Étape 3 — Résoudre.**
On obtient $a=0$. Pour $a=0$, la fonction vaut $x^2$ à gauche et $1$ à droite, et les deux morceaux ont bien la même limite $1$ en $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $a=0$ ».`,
    r`**Étape 1 — Justifier l'existence de la limite.**
La fonction $f(x)=3-\dfrac1{\sqrt x}$ est croissante sur $[1,+\infty[$ et majorée par $3$. D'après le théorème de la limite monotone, elle admet en $+\infty$ une limite finie $L$, avec $L\le3$.

**Étape 2 — Calculer directement la limite.**
Quand $x\to+\infty$, $\sqrt x\to+\infty$, donc $\dfrac1{\sqrt x}\to0$. Par conséquent,
$$\lim_{x\to+\infty}f(x)=3-0=3.$$

**Étape 3 — Vérifier la cohérence.**
La limite $L=3$ est bien inférieure ou égale à la borne $3$, et c'est aussi la borne supérieure des valeurs de $f$ sur $[1,+\infty[$, jamais atteinte. Le théorème est donc cohérent avec le calcul direct.

> **Conclusion.** La limite cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème de la limite monotone.**
Si $f$ est croissante et majorée sur $]a,b[$, alors l'ensemble $\{f(x)\mid x\in]a,b[\}$ est non vide et majoré : il possède une borne supérieure $L$, et $f$ admet la limite finie $L$ en $b^-$.

**Étape 2 — Vérifier les hypothèses.**
L'énoncé suppose exactement que $f$ est croissante et majorée sur $]a,b[$. Toutes les hypothèses du théorème sont donc réunies.

**Étape 3 — Conclure.**
La conclusion est que $f$ possède une limite finie en $b^-$, égale à $\sup_{x\in]a,b[}f(x)$. L'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Chercher l'asymptote verticale.**
En $x=1$, le dénominateur $x-1$ s'annule et le numérateur vaut $1^2+1=2\neq0$. La limite est donc infinie en $1$ : la droite d'équation $x=1$ est asymptote verticale.

**Étape 2 — Effectuer la division euclidienne.**
On écrit
$$\frac{x^2+1}{x-1}=\frac{(x-1)(x+1)+2}{x-1}=x+1+\frac{2}{x-1}.$$

**Étape 3 — Conclure pour l'asymptote oblique.**
Quand $x\to\pm\infty$, $\dfrac{2}{x-1}\to0$, donc
$$f(x)-(x+1)=\frac{2}{x-1}\longrightarrow0.$$
La droite d'équation $y=x+1$ est asymptote oblique en $+\infty$ et en $-\infty$. Les droites $y=x$ et $y=1$ ne sont pas asymptotes. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=1$ » et la proposition B : « La droite d'équation $y=x+1$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $x\to0^+$, $\sqrt{x^2+1}\to1$ et le numérateur tend vers $0$, tandis que le dénominateur tend vers $0$. La forme est indéterminée.

**Étape 2 — Multiplier par la quantité conjuguée.**
Pour $x>0$,
$$\frac{\sqrt{x^2+1}-1}{x}=\frac{(x^2+1)-1}{x\left(\sqrt{x^2+1}+1\right)}=\frac{x^2}{x\left(\sqrt{x^2+1}+1\right)}=\frac{x}{\sqrt{x^2+1}+1}.$$

**Étape 3 — Passer à la limite.**
Quand $x\to0^+$, le numérateur tend vers $0$ et le dénominateur vers $1+1=2$. La limite vaut donc $\dfrac02=0$.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la limite à gauche.**
Si $x<0$, alors $\lvert x\rvert=-x$, donc
$$f(x)=\frac{x-x}{x}=\frac0x=0.$$
Ainsi $\lim_{x\to0^-}f(x)=0$.

**Étape 2 — Calculer la limite à droite.**
Si $x>0$, alors $\lvert x\rvert=x$, donc
$$f(x)=\frac{x+x}{x}=\frac{2x}{x}=2.$$
Ainsi $\lim_{x\to0^+}f(x)=2$.

**Étape 3 — Conclure.**
Les limites latérales en $0$ sont $0$ à gauche et $2$ à droite : elles sont différentes, donc $f$ n'admet pas de limite en $0$. La proposition B décrit exactement cette situation.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to0^-}f(x)=0$ et $\lim_{x\to0^+}f(x)=2$ ».`,
    r`**Étape 1 — Condition pour une limite finie en $1$.**
Pour que $\lim_{x\to1}\dfrac{x^2+bx+2}{x-1}$ soit finie, le numérateur doit s'annuler en $1$, car le dénominateur s'y annule. On doit donc avoir
$$1^2+b\times1+2=0, \quad\text{soit}\quad b+3=0, \quad\text{d'où}\quad b=-3.$$

**Étape 2 — Factoriser le numérateur.**
Avec $b=-3$, le numérateur est $x^2-3x+2=(x-1)(x-2)$. Pour $x\neq1$,
$$f(x)=\frac{(x-1)(x-2)}{x-1}=x-2.$$

**Étape 3 — Calculer la limite.**
Quand $x\to1$, $x-2\to-1$. La limite finie vaut donc $-1$. Cette valeur de $b$ est unique car la condition d'annulation du numérateur détermine $b$ de façon unique.

> **Conclusion.** La limite cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la définition asymptotique.**
La droite d'équation $x=a$ est asymptote verticale à la courbe de $f$ si et seulement si $\lim_{x\to a^-}f(x)=+\infty$ ou $-\infty$, ou si $\lim_{x\to a^+}f(x)=+\infty$ ou $-\infty$.

**Étape 2 — Analyser le mot « il faut ».**
La définition montre qu'une seule des deux limites latérales peut suffire : il n'est pas nécessaire que les deux soient infinies. Par exemple, $f(x)=\sqrt{\dfrac1{x-1}}$ n'est pas définie pour $x<1$, mais $\lim_{x\to1^+}f(x)=+\infty$ et la droite $x=1$ est bien asymptote verticale.

**Étape 3 — Conclure.**
L'affirmation qui impose que les deux limites latérales soient infinies est donc fausse : l'une suffit.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le critère d'existence d'une limite par les limites latérales : elle est vraie. La proposition B en est la contraposée pratique : si la limite en $a$ existe, les deux limites latérales existent et valent cette même limite. Elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $\lim_{x\to a^+}f(x)=+\infty$, alors la distance de la courbe à la droite $x=a$ tend vers $0$ et la courbe monte vers l'infini le long de cette droite. C'est la définition d'une asymptote verticale (à droite) : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La fonction $f(x)=\sin\left(\dfrac1x\right)$ n'admet pas de limite à droite en $0$, car elle oscille entre des valeurs proches de $-1$ et de $1$ sur tout intervalle $]0,\delta[$. La proposition D est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. », la proposition B : « Si $\lim_{x\to a}f(x)$ existe, alors les deux limites latérales existent et sont égales. » et la proposition C : « Si $\lim_{x\to a^+}f(x)=+\infty$, alors la droite d'équation $x=a$ est une asymptote verticale à la courbe de $f$. ».`,
    r`**Étape 1 — Déterminer le coefficient $a$ pour une limite finie.**
Pour $x>0$, on factorise :
$$\sqrt{x^2+x+1}-ax=x\left(\sqrt{1+\frac1x+\frac1{x^2}}-a\right).$$
Le facteur entre parenthèses tend vers $1-a$. Pour que la différence admette une limite finie, il faut donc $a=1$ ; sinon elle tend vers $+\infty$ ou $-\infty$.

**Étape 2 — Lever l'indétermination pour $a=1$.**
Avec $a=1$, on multiplie par la quantité conjuguée :
$$\sqrt{x^2+x+1}-x=\frac{(x^2+x+1)-x^2}{\sqrt{x^2+x+1}+x}=\frac{x+1}{\sqrt{x^2+x+1}+x}.$$

**Étape 3 — Calculer la limite.**
En divisant numérateur et dénominateur par $x>0$, on obtient
$$\frac{1+\frac1x}{\sqrt{1+\frac1x+\frac1{x^2}}+1}\longrightarrow\frac{1+0}{\sqrt1+1}=\frac12.$$
Ainsi $a=1$ et $L=\dfrac12$ : la droite $y=x+\dfrac12$ est asymptote en $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $a=1$ et $L=\dfrac12$ ».`,
  ],
  "tle-continuite-p10-s3": [
    r`**Étape 1 — Énoncer le théorème de la limite monotone.**
Si $f$ est croissante et majorée sur $]a,b[$, alors $f$ admet en $b^-$ la limite finie
$$L=\sup_{x\in]a,b[}f(x).$$

**Étape 2 — Comparer avec les propositions.**
La limite est la borne supérieure des valeurs de $f$, et non $+\infty$ puisque $f$ est majorée. La proposition B est donc la bonne.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $f$ est majorée. C suppose que $f$ est définie en $b$ et y est continue, ce qui n'est pas nécessaire : le théorème concerne une limite en $b^-$, à l'intérieur de l'intervalle. D est faux en général (par exemple $f(x)=x$ sur $]0,1[$ a pour limite $1$ en $1^-$).

> **Conclusion.** La bonne réponse est la proposition B : « $\sup_{x\in]a,b[}f(x)$ ».`,
    r`**Étape 1 — Reconnaître une fonction croissante majorée.**
Sur $]-1,+\infty[$, $x+1>0$ et $\dfrac{3}{x+1}>0$. Donc $f(x)=2-\dfrac{3}{x+1}<2$ : $f$ est majorée par $2$. De plus, quand $x$ augmente, $\dfrac{3}{x+1}$ diminue, donc $f(x)$ augmente.

**Étape 2 — Appliquer le théorème.**
La fonction $f$ étant croissante et majorée sur $]-1,+\infty[$, elle admet en $+\infty$ la limite finie $\sup f$. Ici, comme $x\to+\infty$, $\dfrac{3}{x+1}\to0$.

**Étape 3 — Calculer la limite.**
On obtient
$$\lim_{x\to+\infty}f(x)=2-0=2.$$
Le sup est bien $2$, valeur jamais atteinte mais approchée par $f$ quand $x\to+\infty$.

> **Conclusion.** La limite cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la caractérisation de la borne supérieure.**
Si $f$ n'est pas majorée sur $]a,b[$, alors pour tout réel $M>0$, il existe $x_0\in]a,b[$ tel que $f(x_0)>M$.

**Étape 2 — Exploiter la croissance.**
Pour tout $x\in]x_0,b[$, la croissance de $f$ donne $f(x)\ge f(x_0)>M$. Ainsi, dès que $x$ est assez proche de $b$ par la gauche, $f(x)>M$.

**Étape 3 — Conclure.**
Comme $M>0$ est arbitraire, on obtient $\lim_{x\to b^-}f(x)=+\infty$. L'affirmation est donc vraie ; le théorème prévoit bien les deux cas, majoré ou non majoré.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la continuité en $0$.**
La fonction $f(x)=x^2$ est continue en $0$. La limite à droite en $0$ est donc obtenue en évaluant $f$ en $0$ :
$$\lim_{x\to0^+}x^2=0^2=0.$$

**Étape 2 — Vérifier avec la croissance.**
Sur $[0,+\infty[$, $f$ est strictement croissante. Pour $x>0$, on a $x^2>0$, et $x^2$ devient aussi petit que l'on veut quand $x$ devient petit. La limite est bien $0$.

**Étape 3 — Conclure.**
La limite à droite vaut $0$, ce qui est cohérent avec le fait que $f(0)=0$ et que $f$ est continue en $0$. Il n'y a pas de forme indéterminée ici.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Si $f$ est croissante et majorée sur $]a,b[$, le théorème de la limite monotone affirme que $f$ admet en $b^-$ une limite finie, égale à $\sup f$. La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
Si $f$ est décroissante et minorée, alors $-f$ est croissante et majorée. Le théorème appliqué à $-f$ donne une limite finie pour $-f$, donc pour $f$. La proposition B est vraie.

**Étape 3 — Écarter C et D.**
Une fonction croissante et minorée peut tendre vers $+\infty$ : par exemple $f(x)=x$ sur $]0,+\infty[$ croît et est minorée par $0$, mais tend vers $+\infty$ en $+\infty$. La proposition C ne garantit donc pas une limite finie. De même, une fonction décroissante et majorée peut tendre vers $-\infty$, comme $f(x)=-x$ sur $]0,+\infty[$ : D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est croissante et majorée sur $]a,b[$. » et la proposition B : « $f$ est décroissante et minorée sur $]a,b[$. ».`,
    r`**Étape 1 — Se ramener au cas croissant.**
Si $f$ est décroissante sur $]a,b[$, alors $-f$ est croissante sur $]a,b[$. De plus, $f$ est minorée si et seulement si $-f$ est majorée.

**Étape 2 — Appliquer le théorème à $-f$.**
D'après le théorème de la limite monotone, $-f$ admet en $b^-$ la limite finie $\sup_{x\in]a,b[}(-f(x))$. On en déduit que $f$ admet en $b^-$ la limite finie $-\sup(-f)$.

**Étape 3 — Reconnaître la borne inférieure.**
Or $-\sup_{x\in]a,b[}(-f(x))=\inf_{x\in]a,b[}f(x)$. La limite est donc la borne inférieure des valeurs de $f$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\inf_{x\in]a,b[}f(x)$ ».`,
    r`**Étape 1 — Vérifier la monotonie et la minoration.**
Sur $]-1,+\infty[$, $x+1>0$, donc $\dfrac{2}{x+1}>0$ et $f(x)=3+\dfrac{2}{x+1}>3$. La fonction est minorée par $3$. Comme $\dfrac{2}{x+1}$ diminue quand $x$ augmente, $f$ est décroissante.

**Étape 2 — Appliquer le théorème de la limite monotone.**
La fonction $f$ est décroissante et minorée sur $]-1,+\infty[$ : elle admet donc en $+\infty$ une limite finie, égale à $\inf f$.

**Étape 3 — Calculer.**
Quand $x\to+\infty$, $\dfrac{2}{x+1}\to0$, donc $\lim_{x\to+\infty}f(x)=3+0=3$. L'inf est bien $3$, jamais atteint.

> **Conclusion.** La limite cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler les deux cas du théorème.**
Le théorème de la limite monotone distingue deux situations pour une fonction croissante sur $]a,b[$ : si elle est majorée, la limite en $b^-$ est finie ; si elle n'est pas majorée, la limite vaut $+\infty$.

**Étape 2 — Donner un contre-exemple.**
La fonction $f(x)=x$ est croissante sur $]0,1[$, mais elle n'est pas majorée sur cet intervalle. On a $\lim_{x\to1^-}f(x)=1$, qui est fini, mais sur $]0,+\infty[$ elle est croissante et $\lim_{x\to+\infty}f(x)=+\infty$. Plus directement, $f(x)=\dfrac1{1-x}$ est croissante sur $]0,1[$ et $\lim_{x\to1^-}f(x)=+\infty$.

**Étape 3 — Conclure.**
Une fonction croissante peut avoir une limite infinie en $b^-$ : l'affirmation d'existence d'une limite finie est donc fausse sans hypothèse de majoration.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Justifier la croissance.**
Pour $x>-3$, $x+3>0$. La fonction $f(x)=\dfrac{5x}{x+3}$ est dérivable sur $]-3,+\infty[$ et
$$f'(x)=\frac{5(x+3)-5x}{(x+3)^2}=\frac{15}{(x+3)^2}>0.$$
Elle est donc strictement croissante sur $]-3,+\infty[$.

**Étape 2 — Chercher la limite en $+\infty$.**
On factorise par $x$ :
$$f(x)=\frac{5x}{x+3}=\frac{5}{1+\frac3x}.$$

**Étape 3 — Conclure.**
Quand $x\to+\infty$, $\dfrac3x\to0$, donc $f(x)\to\dfrac{5}{1+0}=5$. La fonction est majorée par $5$ (car $f(x)<5$ pour $x>-3$), ce qui est cohérent avec le théorème de la limite monotone.

> **Conclusion.** La limite cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
Soit $f$ continue et strictement croissante sur $]a,b[$. Le théorème de la limite monotone donne $\lim_{x\to a^+}f(x)=\inf f$ et $\lim_{x\to b^-}f(x)=\sup f$. L'image d'un intervalle par une fonction continue est un intervalle ; comme $f$ est strictement croissante, les bornes ne sont pas atteintes et
$$f(]a,b[)=\left]\lim_{x\to a^+}f(x),\lim_{x\to b^-}f(x)\right[.$$
Les propositions A et B sont vraies.

**Étape 2 — Vérifier la proposition D.**
Si $f(x_1)=f(x_2)$ avec $x_1<x_2$, la stricte croissance donne $f(x_1)<f(x_2)$, contradiction. La fonction est injective : l'équation $f(x)=k$ a donc au plus une solution. La proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Une fonction strictement croissante sur un intervalle ouvert n'atteint jamais son maximum : pour tout $x\in]a,b[$, il existe $y\in]x,b[$ et $f(y)>f(x)$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble $f(]a,b[)$ est un intervalle ouvert. », la proposition B : « Si $f$ est strictement croissante, alors $f(]a,b[)=\left]\lim_{x\to a^+}f(x),\lim_{x\to b^-}f(x)\right[$. » et la proposition D : « L'équation $f(x)=k$ admet au plus une solution dans $]a,b[$. ».`,
    r`**Étape 1 — Rappeler la caractérisation de la borne supérieure.**
Si $L=\sup A$, où $A$ est l'ensemble des valeurs de $f$ sur $]a,b[$, alors $L$ est le plus petit majorant de $A$. Tout réel strictement inférieur à $L$ n'est donc pas un majorant de $A$.

**Étape 2 — Appliquer à $L-\varepsilon$.**
Pour $\varepsilon>0$, on a $L-\varepsilon<L$. Ce réel n'est pas un majorant de $A$, donc il existe $x_0\in]a,b[$ tel que $f(x_0)>L-\varepsilon$.

**Étape 3 — Identifier la proposition correcte.**
C'est exactement le rôle de la borne supérieure qui est invoqué, et non la continuité ou la croissance de $f$ à ce stade. La proposition C est donc la bonne. On utilise ensuite la croissance pour écrire, pour $x\in]x_0,b[$, $L-\varepsilon<f(x_0)\le f(x)\le L$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $L$ est le plus petit majorant et que $L-\varepsilon$ n'est donc pas un majorant. ».`,
    r`**Étape 1 — Étudier la fonction associée.**
Posons $f(x)=x^3+x$. La fonction $f$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+1>0$ pour tout réel $x$. Elle est donc strictement croissante sur $\mathbb{R}$.

**Étape 2 — Utiliser les limites aux bornes.**
Quand $x\to-\infty$, $f(x)\to-\infty$ et quand $x\to+\infty$, $f(x)\to+\infty$. L'image de $\mathbb{R}$ par la fonction continue strictement croissante $f$ est donc $\mathbb{R}$ tout entier. Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution réelle.

**Étape 3 — Résoudre pour $k=30$.**
On cherche $x^3+x=30$. On remarque que $3^3+3=27+3=30$, donc $x=3$ est solution. Par unicité, c'est la seule solution réelle.

> **Conclusion.** L'unique solution est $\boxed{3}$.`,
    r`**Étape 1 — Existence des limites aux bornes.**
Soit $f$ continue et strictement croissante sur $]a,b[$. Par le théorème de la limite monotone, $f$ admet en $a^+$ la limite $\alpha=\inf f$ et en $b^-$ la limite $\beta=\sup f$, avec $\alpha<\beta$.

**Étape 2 — Déterminer l'image.**
L'image d'un intervalle par une fonction continue est un intervalle. Comme $f$ est strictement croissante, ses valeurs restent strictement comprises entre $\alpha$ et $\beta$, et tout réel $k\in]\alpha,\beta[$ est atteint d'après le théorème des valeurs intermédiaires. Ainsi
$$f(]a,b[)=]\alpha,\beta[.$$

**Étape 3 — Conclure à la bijection.**
La fonction $f$ est à la fois injective (stricte monotonie) et surjective de $]a,b[$ sur $]\alpha,\beta[$ : c'est donc une bijection. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Étudier $x^2$ et $1/x$.**
Sur $]0,+\infty[$, la fonction $x\mapsto x^2$ est strictement croissante (produit de deux fonctions strictement positives croissantes). La fonction $x\mapsto\dfrac1x$ est strictement décroissante, car sa dérivée $-\dfrac1{x^2}$ est strictement négative. Les propositions A et B sont vraies.

**Étape 2 — Étudier $\sqrt{x}$ et $x+\dfrac1x$.**
La fonction racine carrée est strictement croissante sur $[0,+\infty[$ : la proposition C est vraie. Pour $f(x)=x+\dfrac1x$ sur $]0,+\infty[$, la dérivée vaut $f'(x)=1-\dfrac1{x^2}$, négative sur $]0,1[$ et positive sur $]1,+\infty[$ : $f$ décroît puis croît, elle n'est pas monotone sur tout l'intervalle. La proposition D est fausse.

**Étape 3 — Conclure.**
Les fonctions strictement monotones sont donc celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^2$ sur $]0,+\infty[$ », la proposition B : « $f(x)=\dfrac1x$ sur $]0,+\infty[$ » et la proposition C : « $f(x)=\sqrt{x}$ sur $[0,+\infty[$ ».`,
    r`**Étape 1 — Étudier les variations de $f(x)=x^3-3x$.**
Sur $[1,+\infty[$, $f$ est dérivable et $f'(x)=3x^2-3=3(x-1)(x+1)$. Pour $x>1$, $f'(x)>0$ ; en $x=1$, $f'(1)=0$. La fonction est donc strictement croissante sur $[1,+\infty[$.

**Étape 2 — Existence et unicité de la solution.**
On a $f(1)=1-3=-2$ et $\lim_{x\to+\infty}f(x)=+\infty$. Par continuité et stricte croissance, $f$ réalise une bijection de $[1,+\infty[$ sur $[-2,+\infty[$. Comme $2\in[-2,+\infty[$, l'équation $f(x)=2$ admet une unique solution dans $[1,+\infty[$.

**Étape 3 — Trouver la solution.**
On calcule $f(2)=8-6=2$. Donc $x=2$ est l'unique solution cherchée.

> **Conclusion.** L'unique solution est $\boxed{2}$.`,
    r`**Étape 1 — Montrer que $f$ est strictement croissante.**
Pour $x>-1$, $f(x)=\dfrac{2x+1}{x+1}$ est dérivable et
$$f'(x)=\frac{2(x+1)-(2x+1)}{(x+1)^2}=\frac{1}{(x+1)^2}>0.$$
La fonction $f$ est donc strictement croissante sur $]-1,+\infty[$.

**Étape 2 — Déterminer les limites aux bornes.**
Quand $x\to-1^+$, $2x+1\to-1$ et $x+1\to0^+$, donc $f(x)\to-\infty$. Quand $x\to+\infty$, $f(x)=\dfrac{2+\frac1x}{1+\frac1x}\to2$. Ainsi
$$f(]-1,+\infty[)=]-\infty,2[.$$

**Étape 3 — Conclure pour l'équation $f(x)=k$.**
Par stricte monotonie et continuité, $f$ est une bijection de $]-1,+\infty[$ sur $]-\infty,2[$. L'équation $f(x)=k$ admet donc une unique solution dans $]-1,+\infty[$ si et seulement si $k<2$. Pour $k=2$, l'équation devient $2x+1=2x+2$, soit $1=2$, impossible. Pour $k>2$, il n'y a pas de solution. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $k<2$ ».`,
    r`**Étape 1 — Étudier les variations sur $]-1,1[$.**
On pose $f(x)=x^3-3x$. Sa dérivée est $f'(x)=3x^2-3=3(x^2-1)$. Pour $x\in]-1,1[$, on a $x^2-1<0$, donc $f'(x)<0$ : $f$ est strictement décroissante sur $]-1,1[$.

**Étape 2 — Calculer les limites aux bornes.**
On a $f(-1)=(-1)^3-3(-1)=2$ et $f(1)=1-3=-2$. Par continuité, $f$ est une bijection de $]-1,1[$ sur $]-2,2[$.

**Étape 3 — Chercher le plus grand entier $k$.**
L'équation $f(x)=k$ admet exactement une solution dans $]-1,1[$ si et seulement si $k\in]-2,2[$. Les entiers de cet intervalle sont $-1$, $0$ et $1$. Le plus grand est $1$.

> **Conclusion.** Le plus grand entier cherché est $\boxed{1}$.`,
    r`**Étape 1 — Existence d'une solution.**
Soit $f$ continue et strictement croissante sur $]a,b[$, de limites $\alpha=\lim_{x\to a^+}f(x)$ et $\beta=\lim_{x\to b^-}f(x)$. Pour $k\in]\alpha,\beta[$, il existe $x_1$ assez proche de $a$ tel que $f(x_1)<k$, et $x_2$ assez proche de $b$ tel que $f(x_2)>k$. Par le théorème des valeurs intermédiaires, il existe $c\in]x_1,x_2[$ tel que $f(c)=k$.

**Étape 2 — Unicité.**
Si $f(c_1)=k$ et $f(c_2)=k$ avec $c_1<c_2$, la stricte croissance donne $f(c_1)<f(c_2)$, ce qui contredit $k=k$. Il n'y a donc qu'une seule solution.

**Étape 3 — Conclure.**
L'équation $f(x)=k$ admet bien une unique solution dans $]a,b[$ pour tout $k$ strictement compris entre les limites aux bornes. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le cas majoré du théorème de la limite monotone : la limite en $b^-$ vaut le sup des valeurs. La proposition B est la traduction de la caractérisation du sup : $L-\varepsilon$ n'est pas un majorant pour $\varepsilon>0$, donc il existe $x_0$ avec $f(x_0)>L-\varepsilon$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
Si $f$ est croissante et non majorée sur $]a,b[$, alors pour tout $M>0$, il existe $x_0$ tel que $f(x_0)>M$. Pour $x\in]x_0,b[$, la croissance donne $f(x)\ge f(x_0)>M$, donc $f(x)\to+\infty$ en $b^-$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La limite en $b^-$ n'est pas nécessairement atteinte : $f(x)=1-\dfrac1x$ sur $]0,+\infty[$ est croissante, majorée par $1$, et $\lim_{x\to+\infty}f(x)=1$ alors que $f(x)<1$ pour tout $x>0$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est croissante et majorée sur $]a,b[$, alors $\lim_{x\to b^-}f(x)=\sup_{x\in]a,b[}f(x)$. », la proposition B : « Dans la preuve, pour tout $\varepsilon>0$, le réel $L-\varepsilon$ n'est pas un majorant de l'ensemble des valeurs de $f$. » et la proposition C : « Si $f$ est croissante et non majorée sur $]a,b[$, alors $\lim_{x\to b^-}f(x)=+\infty$. ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
On pose $f(x)=x^3-3x+1$. Alors $f'(x)=3x^2-3=3(x-1)(x+1)$. Le signe de $f'$ donne :
$f$ est strictement croissante sur $]-\infty,-1]$, strictement décroissante sur $[-1,1]$, strictement croissante sur $[1,+\infty[$.

**Étape 2 — Appliquer le théorème de la limite monotone sur chaque branche.**
Sur $]-\infty,-1]$, $f$ croît de $-\infty$ à $f(-1)=3$ : $f$ y réalise une bijection sur $]-\infty,3]$. Sur $[-1,1]$, $f$ décroît de $3$ à $f(1)=-1$ : $f$ réalise une bijection sur $[-1,3]$. Sur $[1,+\infty[$, $f$ croît de $-1$ à $+\infty$ : $f$ réalise une bijection sur $[-1,+\infty[$.

**Étape 3 — Localiser les solutions de $f(x)=0$.**
Sur $]-\infty,-1]$, $0\in]-\infty,3]$ donne une solution (entre $-2$ et $-1$). Sur $[-1,1]$, $0\in[-1,3]$ donne une deuxième solution (entre $0$ et $1$). Sur $[1,+\infty[$, $0\in[-1,+\infty[$ donne une troisième solution (entre $1$ et $2$). Les trois intervalles sont disjoints, donc il y a exactement $3$ solutions réelles.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
  ],
  "tle-continuite-p10-s4": [
    r`**Étape 1 — Donner la définition géométrique.**
La droite d'équation $y=ax+b$ est asymptote à la courbe de $f$ en $+\infty$ si la distance verticale entre la courbe et la droite tend vers $0$ quand $x\to+\infty$.

**Étape 2 — Traduire cette distance.**
Pour une même abscisse $x$, la distance verticale entre le point $(x,f(x))$ de la courbe et la droite d'équation $y=ax+b$ vaut $\lvert f(x)-(ax+b)\rvert$. Elle tend vers $0$ si et seulement si
$$\lim_{x\to+\infty}\left(f(x)-(ax+b)\right)=0.$$
C'est exactement la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A ne donne que la pente $a$, sans condition sur l'ordonnée à l'origine. B impose que $f$ tende vers $b$, ce qui est une condition d'asymptote horizontale et non oblique. C ne soustrait pas $b$. Seule D traduit le critère complet.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to+\infty}\left(f(x)-(ax+b)\right)=0$ ».`,
    r`**Étape 1 — Calculer $f(x)-(2x+3)$.**
On a
$$f(x)-(2x+3)=\left(2x+3+\frac1x\right)-(2x+3)=\frac1x.$$

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac1x\to0$. Donc
$$\lim_{x\to+\infty}\left(f(x)-(2x+3)\right)=0.$$
La droite d'équation $y=2x+3$ est asymptote à la courbe en $+\infty$.

**Étape 3 — Identifier $b$.**
En comparant $y=2x+3$ à $y=2x+b$, on obtient $b=3$. Le même résultat vaut en $-\infty$, car $\dfrac1x\to0$ également.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser le critère général.**
Si $\lim_{x\to+\infty}\left(f(x)-(ax+b)\right)=0$, alors la distance verticale entre la courbe de $f$ et la droite d'équation $y=ax+b$ tend vers $0$.

**Étape 2 — Relier à la définition.**
C'est précisément la définition d'une asymptote oblique (ou horizontale si $a=0$) en $+\infty$. La droite est donc bien une asymptote à la courbe de $f$.

**Étape 3 — Conclure.**
L'affirmation est vraie. On notera que cette condition est équivalente au système $\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$ et $\lim_{x\to+\infty}(f(x)-ax)=b$ lorsque ces limites existent.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$,
$$f(x)=\frac{2x^2+3x+1}{x}=2x+3+\frac1x.$$

**Étape 2 — Identifier l'asymptote.**
Quand $x\to+\infty$, $\dfrac1x\to0$, donc $f(x)-(2x+3)\to0$. L'asymptote oblique a donc pour équation $y=2x+3$ : on a $a=2$ et $b=3$.

**Étape 3 — Calculer $a+b$.**
Ainsi $a+b=2+3=5$. On vérifie aussi que $\lim_{x\to+\infty}\dfrac{f(x)}{x}=2$ et $\lim_{x\to+\infty}(f(x)-2x)=3$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=x+\dfrac1x$, on a $f(x)-x=\dfrac1x\to0$ quand $x\to+\infty$. La droite d'équation $y=x$ est donc asymptote oblique. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Pour $f(x)=\dfrac{x^2}{x+1}$, on écrit $x^2=(x+1)(x-1)+1$, donc $f(x)=x-1+\dfrac1{x+1}$. Ainsi $f(x)-(x-1)\to0$ : la droite $y=x-1$ est asymptote oblique, et B est vraie. Pour $f(x)=\sqrt{x^2+1}$, on a
$$\sqrt{x^2+1}-x=\frac{1}{\sqrt{x^2+1}+x}\longrightarrow0,$$
donc la droite $y=x$ est asymptote oblique : D est vraie.

**Étape 3 — Écarter la proposition C.**
Pour $f(x)=\dfrac1x$, on a $f(x)\to0$ quand $x\to+\infty$ : la droite d'équation $y=0$ est une asymptote horizontale, pas oblique. La proposition C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x+\dfrac1x$ », la proposition B : « $f(x)=\dfrac{x^2}{x+1}$ » et la proposition D : « $f(x)=\sqrt{x^2+1}$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On écrit $x^2+1=(x-1)(x+1)+2$. Donc, pour $x\neq1$,
$$f(x)=\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}.$$

**Étape 2 — Lever l'expression de l'écart.**
On a
$$f(x)-(x+1)=\frac{2}{x-1}.$$
Quand $x\to+\infty$, $\dfrac{2}{x-1}\to0$. La droite d'équation $y=x+1$ est donc asymptote oblique en $+\infty$.

**Étape 3 — Conclure.**
L'équation de l'asymptote est $y=x+1$, ce qui correspond à la proposition A. On vérifie aussi que la courbe admet une asymptote verticale $x=1$, mais ce n'est pas la question posée.

> **Conclusion.** La bonne réponse est la proposition A : « $y=x+1$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\neq0$,
$$f(x)=\frac{2x^2-3x+5}{x}=2x-3+\frac5x.$$

**Étape 2 — Identifier l'asymptote.**
Quand $x\to+\infty$, $\dfrac5x\to0$, donc $f(x)-(2x-3)\to0$. L'asymptote oblique a pour équation $y=2x-3$.

**Étape 3 — Lire $b$.**
En comparant avec $y=2x+b$, on obtient $b=-3$. On peut vérifier que $\lim_{x\to+\infty}\dfrac{f(x)}{x}=2$ et $\lim_{x\to+\infty}(f(x)-2x)=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Donner un exemple.**
Considérons $f(x)=\sqrt{x^2+1}$. En $+\infty$, $\sqrt{x^2+1}\sim x$ et l'asymptote est $y=x$. En $-\infty$, on écrit $\sqrt{x^2+1}=\lvert x\rvert\sqrt{1+\frac1{x^2}}=-x\sqrt{1+\frac1{x^2}}$, donc l'asymptote est $y=-x$.

**Étape 2 — Vérifier les deux limites.**
En $+\infty$, $\sqrt{x^2+1}-x=\dfrac{1}{\sqrt{x^2+1}+x}\to0$. En $-\infty$, $\sqrt{x^2+1}+x=\dfrac{1}{\sqrt{x^2+1}-x}\to0$. Les deux droites $y=x$ et $y=-x$ sont donc deux asymptotes obliques différentes.

**Étape 3 — Conclure.**
Une même courbe peut avoir deux asymptotes obliques distinctes à ses deux extrémités. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la pente.**
Pour $x>0$,
$$\frac{f(x)}{x}=\frac{\sqrt{x^2+4}}{x}=\sqrt{1+\frac4{x^2}}.$$
Quand $x\to+\infty$, $\dfrac4{x^2}\to0$, donc $\dfrac{f(x)}{x}\to1$. On a $a=1$.

**Étape 2 — Calculer $b$.**
On écrit, pour $x>0$,
$$f(x)-x=\sqrt{x^2+4}-x=\frac{(x^2+4)-x^2}{\sqrt{x^2+4}+x}=\frac{4}{\sqrt{x^2+4}+x}.$$
Le dénominateur tend vers $+\infty$, donc $f(x)-x\to0$. On a $b=0$.

**Étape 3 — Conclure.**
L'asymptote en $+\infty$ est $y=x$. Son ordonnée à l'origine est $b=0$. En $-\infty$, en revanche, $\dfrac{f(x)}{x}\to-1$ et l'asymptote est $y=-x$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Effectuer la division.**
On a $(x+1)(x+1)=x^2+2x+1$. Donc
$$\frac{x^2+2x+3}{x+1}=\frac{(x+1)^2+2}{x+1}=x+1+\frac{2}{x+1}.$$

**Étape 2 — Identifier les asymptotes.**
Quand $x\to+\infty$, $\dfrac{2}{x+1}\to0$, donc la droite d'équation $y=x+1$ est asymptote oblique (proposition A vraie). En $x=-1$, le dénominateur s'annule et le numérateur vaut $2\neq0$, donc la limite est infinie : la droite d'équation $x=-1$ est asymptote verticale (proposition B vraie).

**Étape 3 — Écarter les autres.**
La limite de $f(x)$ en $+\infty$ est $+\infty$ et non $1$ : il n'y a pas d'asymptote horizontale $y=1$ (C fausse). L'écart $f(x)-x=1+\dfrac{2}{x+1}$ tend vers $1$ et non $0$, donc $y=x$ n'est pas asymptote (D fausse). Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $y=x+1$ » et la proposition B : « La droite d'équation $x=-1$ ».`,
    r`**Étape 1 — Calculer la pente.**
Pour $x>0$,
$$\frac{f(x)}{x}=\frac{\sqrt{x^2+x}}{x}=\sqrt{1+\frac1x}\longrightarrow1.$$
Donc $a=1$.

**Étape 2 — Calculer $b$.**
On multiplie par la quantité conjuguée :
$$f(x)-x=\sqrt{x^2+x}-x=\frac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\frac{x}{\sqrt{x^2+x}+x}.$$
En divisant numérateur et dénominateur par $x>0$,
$$f(x)-x=\frac{1}{\sqrt{1+\frac1x}+1}\longrightarrow\frac{1}{1+1}=\frac12.$$
Ainsi $b=\dfrac12$.

**Étape 3 — Conclure.**
L'asymptote en $+\infty$ est $y=x+\dfrac12$, ce qui correspond à la proposition B. En $-\infty$, la limite de $f(x)/x$ vaut $-1$ et l'asymptote est différente.

> **Conclusion.** La bonne réponse est la proposition B : « $y=x+\dfrac12$ ».`,
    r`**Étape 1 — Calculer la pente.**
Pour $x>0$, $\dfrac{f(x)}{x}=\sqrt{1+\dfrac3x}\to1$. Donc $a=1$.

**Étape 2 — Calculer $b$.**
On écrit
$$f(x)-x=\sqrt{x^2+3x}-x=\frac{3x}{\sqrt{x^2+3x}+x}=\frac{3}{\sqrt{1+\frac3x}+1}.$$
Quand $x\to+\infty$, cette quantité tend vers $\dfrac{3}{1+1}=\dfrac32$. Donc $b=\dfrac32$.

**Étape 3 — Conclure.**
L'asymptote en $+\infty$ est $y=x+\dfrac32$. On vérifie que $b=1{,}5$ est bien l'ordonnée à l'origine demandée : la droite d'équation $y=x+b$ devient $y=x+\dfrac32$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Étudier l'asymptote en $+\infty$.**
Pour $x>0$, on a déjà
$$\frac{\sqrt{x^2+3x}}{x}=\sqrt{1+\frac3x}\to1,$$
et
$$\sqrt{x^2+3x}-x=\frac{3x}{\sqrt{x^2+3x}+x}\longrightarrow\frac32.$$
L'asymptote en $+\infty$ est donc $y=x+\dfrac32$.

**Étape 2 — Étudier l'asymptote en $-\infty$.**
Pour $x<0$, on a $\sqrt{x^2}= \lvert x\rvert=-x$. Donc
$$\frac{\sqrt{x^2+3x}}{x}=\frac{-x\sqrt{1+\frac3x}}{x}=-\sqrt{1+\frac3x}\longrightarrow-1.$$
Ainsi $a=-1$. Pour l'ordonnée à l'origine,
$$\sqrt{x^2+3x}+x=\frac{3x}{\sqrt{x^2+3x}-x}.$$
Or $\sqrt{x^2+3x}-x\sim -2x$ quand $x\to-\infty$, donc ce quotient tend vers $-\dfrac32$. L'asymptote en $-\infty$ est donc $y=-x-\dfrac32$.

**Étape 3 — Conclure.**
Les deux asymptotes sont bien distinctes et ont les équations annoncées. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On divise $x^3+1$ par $x^2+1$ :
$$x^3+1=x(x^2+1)-x+1, \quad\text{donc}\quad f(x)=x+\frac{1-x}{x^2+1}.$$
Quand $x\to+\infty$ comme quand $x\to-\infty$, le quotient $\dfrac{1-x}{x^2+1}$ tend vers $0$ (le degré du numérateur est inférieur à celui du dénominateur). La droite d'équation $y=x$ est donc asymptote en $+\infty$ et en $-\infty$. A et B sont vraies.

**Étape 2 — Réfuter les propositions C et D.**
En $+\infty$, $f(x)=x+\dfrac{1-x}{x^2+1}\to+\infty$ : la courbe n'a pas d'asymptote horizontale $y=0$ en $+\infty$ (C fausse). En $-\infty$, la pente est $\lim_{x\to-\infty}\dfrac{f(x)}{x}=1$ et non $-1$ : la droite $y=-x$ n'est pas asymptote (D fausse).

**Étape 3 — Conclure.**
Les affirmations vraies sont A et B. Cette courbe a la même asymptote oblique $y=x$ aux deux extrémités.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $y=x$ est asymptote en $+\infty$. » et la proposition B : « La droite d'équation $y=x$ est asymptote en $-\infty$. ».`,
    r`**Étape 1 — Effectuer la division.**
On écrit
$$x^2+ax+1=(x-1)(x+a+1)+(a+2).$$
En effet, $(x-1)(x+a+1)=x^2+ax-a-1$, et il reste $a+2$ pour obtenir $1$. Ainsi, pour $x\neq1$,
$$f(x)=x+a+1+\frac{a+2}{x-1}.$$

**Étape 2 — Identifier l'asymptote.**
Quand $x\to+\infty$, $\dfrac{a+2}{x-1}\to0$, donc la droite d'équation $y=x+a+1$ est asymptote oblique à la courbe de $f$ (quel que soit $a$).

**Étape 3 — Résoudre.**
On veut que cette asymptote soit $y=x+3$. Donc $a+1=3$, soit $a=2$. Pour $a=2$, on vérifie que $f(x)=x+3+\dfrac{4}{x-1}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la pente en $-\infty$.**
Pour $x<0$, on a $\sqrt{x^2}=\lvert x\rvert=-x$, donc
$$\frac{f(x)}{x}=\frac{\sqrt{x^2-2x}}{x}=\frac{-x\sqrt{1-\frac2x}}{x}=-\sqrt{1-\frac2x}.$$
Quand $x\to-\infty$, $\dfrac2x\to0$, donc cette quantité tend vers $-1$. Ainsi $a=-1$.

**Étape 2 — Calculer $b$.**
On cherche $\lim_{x\to-\infty}\left(f(x)-(-x)\right)=\lim_{x\to-\infty}\left(\sqrt{x^2-2x}+x\right)$. En multipliant par la quantité conjuguée,
$$\sqrt{x^2-2x}+x=\frac{(x^2-2x)-x^2}{\sqrt{x^2-2x}-x}=\frac{-2x}{\sqrt{x^2-2x}-x}.$$
Pour $x<0$, $\sqrt{x^2-2x}-x=-x\sqrt{1-\frac2x}-x=-x\left(\sqrt{1-\frac2x}+1\right)$. Donc
$$\sqrt{x^2-2x}+x=\frac{-2x}{-x\left(\sqrt{1-\frac2x}+1\right)}=\frac{2}{\sqrt{1-\frac2x}+1}\longrightarrow\frac{2}{1+1}=1.$$
Ainsi $b=1$.

**Étape 3 — Conclure.**
L'asymptote en $-\infty$ est $y=-x+1$, ce qui correspond à la proposition A. En $+\infty$, l'asymptote serait $y=x-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=-x+1$ ».`,
    r`**Étape 1 — Calculer la pente.**
Pour $x>0$, on factorise :
$$\frac{f(x)}{x}=\frac{\sqrt{x^2+ax+1}}{x}=\sqrt{1+\frac ax+\frac1{x^2}}\longrightarrow1.$$
Donc $a_{\text{asymptote}}=1$ (on note ici $a$ le paramètre de l'énoncé).

**Étape 2 — Calculer l'ordonnée à l'origine.**
On écrit, pour $x>0$,
$$f(x)-x=\sqrt{x^2+ax+1}-x=\frac{(x^2+ax+1)-x^2}{\sqrt{x^2+ax+1}+x}=\frac{ax+1}{\sqrt{x^2+ax+1}+x}.$$
En divisant numérateur et dénominateur par $x>0$,
$$f(x)-x=\frac{a+\frac1x}{\sqrt{1+\frac ax+\frac1{x^2}}+1}\longrightarrow\frac{a}{1+1}=\frac a2.$$
L'asymptote est donc $y=x+\dfrac a2$.

**Étape 3 — Résoudre.**
On veut que l'asymptote soit $y=x+3$, donc $\dfrac a2=3$, soit $a=6$. Pour $a=6$, la quantité sous la racine vaut $x^2+6x+1>0$ pour $x>0$, et tout est bien défini.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Exploiter les hypothèses.**
On suppose que $\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$ et que $\lim_{x\to+\infty}(f(x)-ax)=b$, avec $a$ et $b$ réels. Montrer que $y=ax+b$ est asymptote revient à montrer que $\lim_{x\to+\infty}(f(x)-(ax+b))=0$.

**Étape 2 — Réécrire l'écart.**
On a
$$f(x)-(ax+b)=\bigl(f(x)-ax\bigr)-b.$$
Quand $x\to+\infty$, $f(x)-ax\to b$ par hypothèse, donc cette différence tend vers $b-b=0$.

**Étape 3 — Conclure.**
Ainsi la distance verticale entre la courbe et la droite d'équation $y=ax+b$ tend vers $0$ : la droite est bien asymptote. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'écart à l'asymptote.**
On a
$$f(x)-(x+1)=\left(x+1+\frac1x\right)-(x+1)=\frac1x.$$
La proposition A est donc vraie.

**Étape 2 — Étudier le signe de l'écart.**
Pour $x>0$, $\dfrac1x>0$, donc $f(x)>x+1$ : la courbe est au-dessus de son asymptote pour $x$ assez grand positif (proposition B vraie). Pour $x<0$, $\dfrac1x<0$, donc $f(x)<x+1$ : la courbe est en dessous de son asymptote pour $x$ assez grand négatif (proposition C vraie).

**Étape 3 — Réfuter la proposition D.**
L'équation $f(x)=x+1$ équivaut à $\dfrac1x=0$, qui n'a aucune solution. De plus $f$ n'est pas définie en $0$, donc la courbe ne coupe pas son asymptote au point d'abscisse $0$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)-(x+1)=\dfrac1x$. », la proposition B : « La courbe est au-dessus de l'asymptote pour $x$ assez grand positif. » et la proposition C : « La courbe est en dessous de l'asymptote pour $x$ assez grand négatif. ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On écrit
$$x^3-x^2+2=(x-1)(x^2+1)+(3-x).$$
En effet, $(x-1)(x^2+1)=x^3-x^2+x-1$, et $x^3-x^2+2-(x^3-x^2+x-1)=3-x$. Ainsi
$$f(x)=x-1+\frac{3-x}{x^2+1}.$$

**Étape 2 — Étudier la limite de l'écart.**
Quand $x\to\pm\infty$, le quotient $\dfrac{3-x}{x^2+1}$ tend vers $0$, car son numérateur est de degré $1$ et son dénominateur de degré $2$. Donc
$$\lim_{x\to+\infty}\left(f(x)-(x-1)\right)=0 \quad\text{et}\quad \lim_{x\to-\infty}\left(f(x)-(x-1)\right)=0.$$

**Étape 3 — Conclure.**
La droite d'équation $y=x-1$ est asymptote oblique à la courbe en $+\infty$ et en $-\infty$. La proposition A est correcte ; $y=x+1$ ne convient pas, et l'asymptote existe bien en $-\infty$ comme en $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « La droite $y=x-1$ est asymptote en $+\infty$ et en $-\infty$. ».`,
  ],
  "tle-continuite-p11-s0": [
    r`**Étape 1 — Rappeler la définition quantifiée.**
On dit que $\lim_{x\to a}f(x)=L$ si, pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta$ entraîne $\lvert f(x)-L\rvert<\varepsilon$.
**Étape 2 — Écarter les autres formulations.**
B inverse l'ordre des quantificateurs et des rôles de $\varepsilon$ et $\delta$. C impose la valeur en $a$, qui n'intervient pas. D imposerait $f$ constante sur l'intervalle à droite de $a$.
**Étape 3 — Choisir la proposition.**
La proposition A reproduit exactement la définition de la limite finie en un point.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $\varepsilon>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies\lvert f(x)-L\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Relire la condition de la définition.**
La définition de $\lim_{x\to a}f(x)=L$ ne considère que les réels $x$ tels que $0<\lvert x-a\rvert<\delta$, c'est-à-dire $x\ne a$.
**Étape 2 — En déduire le rôle de $f(a)$.**
La valeur $f(a)$, si elle existe, n'apparaît nulle part dans cette condition. On peut modifier $f(a)$ sans changer la limite en $a$, ou même ne pas définir $f$ en $a$.
**Étape 3 — Choisir la proposition.**
La limite en $a$ ne dépend donc pas de $f(a)$. La proposition B est correcte ; A, C et D confondent limite et valeur en $a$ ou continuité.

> **Conclusion.** La bonne réponse est la proposition B : « Non, la définition ne fait intervenir que les $x$ tels que $x\ne a$. ».`,
    r`**Étape 1 — Reconnaître une fonction polynôme.**
La fonction $f(x)=x^2+1$ est une fonction polynôme, donc elle est continue sur $\mathbb{R}$.
**Étape 2 — Utiliser la continuité en $2$.**
Pour une fonction continue en $2$, la limite en $2$ s'obtient en remplaçant $x$ par $2$ : $\lim_{x\to2}(x^2+1)=2^2+1$.
**Étape 3 — Calculer.**
On obtient $4+1=5$. On peut aussi appliquer la limite d'une somme : $x^2\to4$ et $1\to1$, donc la somme tend vers $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Supposer deux limites.**
Supposons que $\lim_{x\to a}f(x)=L$ et $\lim_{x\to a}f(x)=L'$. Soit $\varepsilon>0$ fixé.
**Étape 2 — Utiliser la définition deux fois.**
Il existe $\delta_1>0$ tel que $0<\lvert x-a\rvert<\delta_1$ entraîne $\lvert f(x)-L\rvert<\varepsilon$, et $\delta_2>0$ tel que $0<\lvert x-a\rvert<\delta_2$ entraîne $\lvert f(x)-L'\rvert<\varepsilon$.
**Étape 3 — Conclure par l'inégalité triangulaire.**
Pour $0<\lvert x-a\rvert<\min(\delta_1,\delta_2)$, on a $\lvert L-L'\rvert\le\lvert L-f(x)\rvert+\lvert f(x)-L'\rvert<2\varepsilon$. Comme $\varepsilon$ est arbitrairement petit, $L=L'$. La limite est unique : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Comparer les limites latérales.**
On a $\lim_{x\to a^-}f(x)=2$ et $\lim_{x\to a^+}f(x)=5$. Ces deux limites existent mais sont différentes.
**Étape 2 — Utiliser l'équivalence caractéristique.**
Pour qu'une limite $\lim_{x\to a}f(x)=L$ existe, il faut et il suffit que les limites à gauche et à droite en $a$ existent et soient égales à $L$.
**Étape 3 — Choisir la proposition.**
Ici $2\ne5$, donc aucune valeur de $L$ ne peut convenir : la limite en $a$ n'existe pas. La proposition D est correcte ; A, B et C choisissent une valeur sans tenir compte des deux côtés.

> **Conclusion.** La bonne réponse est la proposition D : « n'existe pas. ».`,
    r`**Étape 1 — Énoncer l'équivalence.**
Si les limites à gauche et à droite en $a$ existent et sont égales à $L$, alors $\lim_{x\to a}f(x)=L$. Réciproquement, si $\lim_{x\to a}f(x)=L$, alors les deux limites latérales valent $L$.
**Étape 2 — Analyser les propositions.**
A est exactement cette équivalence. B impose des valeurs décalées qui ne définissent pas le même $L$ des deux côtés. C impose $f(a)=L$, ce qui n'est pas nécessaire. D contredit l'équivalence.
**Étape 3 — Choisir.**
La proposition A est correcte. Il faut bien que les deux limites latérales existent et soient égales pour que la limite en $a$ existe.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$. ».`,
    r`**Étape 1 — Utiliser les opérations sur les limites.**
La fonction $f(x)=x^2$ s'écrit $x\times x$. Lorsque $x\to3$, on a $x\to3$, donc $x\times x\to3\times3$.
**Étape 2 — Calculer.**
On obtient $\lim_{x\to3}x^2=3^2=9$. Ce que l'on peut aussi voir par la continuité de la fonction carré sur $\mathbb{R}$.
**Étape 3 — Vérifier.**
Pour $x$ proche de $3$, $x^2$ est proche de $9$ : par exemple, si $\lvert x-3\rvert<0{,}1$, alors $x^2$ reste proche de $9$. La valeur $9$ est cohérente.

> **Conclusion.** La réponse est $\boxed{9}$.`,
    r`**Étape 1 — Analyser le comportement pour $x\to0^+$.**
Lorsque $x$ tend vers $0$ par valeurs strictement positives, $x>0$ est très petit et $\frac{1}{x}$ est très grand positif.
**Étape 2 — Revenir à la définition.**
Pour tout $M>0$, si $0<x<\frac{1}{M}$, alors $\frac{1}{x}>M$. Ce qui prouve que $\lim_{x\to0^+}\frac{1}{x}=+\infty$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte. A correspondrait à une limite finie nulle, C à une limite à gauche et D contredit l'existence de la limite à droite.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Rappeler le critère des limites latérales.**
Une fonction $f$ admet une limite en $a$ si et seulement si ses limites à gauche et à droite en $a$ existent et sont égales.
**Étape 2 — Appliquer à l'hypothèse.**
On suppose $\lim_{x\to a^-}f(x)=L$ et $\lim_{x\to a^+}f(x)=L$. Les deux limites latérales existent et ont bien la même valeur $L$.
**Étape 3 — Conclure.**
Le critère donne alors $\lim_{x\to a}f(x)=L$. L'affirmation est vraie. On notera que c'est l'égalité des deux limites latérales qui est essentielle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une identité remarquable : $x^2-1=(x-1)(x+1)$.
**Étape 2 — Simplifier pour $x\ne1$.**
Pour $x\ne1$, on peut diviser par $x-1$ : $f(x)=\frac{(x-1)(x+1)}{x-1}=x+1$. Cette simplification est valable pour tout $x\ne1$, donc au voisinage de $1$ privé de $1$.
**Étape 3 — Calculer la limite.**
Ainsi, lorsque $x\to1$, $f(x)=x+1\to1+1=2$. On vérifie que la valeur $f(1)$ n'a pas été utilisée.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Étudier la limite à droite en $0$.**
Pour $x>0$, on a $\lvert x\rvert=x$, donc $f(x)=\frac{x}{x}=1$. Ainsi $\lim_{x\to0^+}f(x)=1$.
**Étape 2 — Étudier la limite à gauche en $0$.**
Pour $x<0$, on a $\lvert x\rvert=-x$, donc $f(x)=\frac{-x}{x}=-1$. Ainsi $\lim_{x\to0^-}f(x)=-1$.
**Étape 3 — Conclure.**
Les limites à gauche et à droite existent mais valent $1$ et $-1$ : elles sont différentes. La limite en $0$ n'existe donc pas. La proposition D est correcte ; A, B et C ne retiennent qu'un seul côté ou une valeur intermédiaire.

> **Conclusion.** La bonne réponse est la proposition D : « La limite n'existe pas. ».`,
    r`**Étape 1 — Traduire la condition donnée.**
On a $f(x)-5=(3x+2)-5=3x-3=3(x-1)$, donc $\lvert f(x)-5\rvert=3\lvert x-1\rvert$.
**Étape 2 — Résoudre l'inégalité.**
On veut $\lvert f(x)-5\rvert<0{,}3$, c'est-à-dire $3\lvert x-1\rvert<0{,}3$, soit $\lvert x-1\rvert<0{,}1$.
**Étape 3 — Conclure sur $\delta$.**
La plus grande valeur de $\delta$ qui convient est donc $\delta=0{,}1$ : si $\lvert x-1\rvert<0{,}1$, alors $\lvert f(x)-5\rvert<0{,}3$. Une valeur plus grande laisserait passer des $x$ trop éloignés de $1$.

> **Conclusion.** La réponse est $\boxed{0.1}$.`,
    r`**Étape 1 — Vérifier B et C.**
B : si $\lim_{x\to a}f(x)=L$, alors la fonction reste proche de $L$ des deux côtés de $a$, donc les limites latérales valent aussi $L$. B est vraie. C : c'est le critère d'existence d'une limite par les limites latérales égales. C est vraie.
**Étape 2 — Vérifier D.**
D : si les limites à gauche et à droite diffèrent, aucune valeur commune $L$ ne peut être la limite en $a$. D est vraie.
**Étape 3 — Réfuter A.**
A : la limite en $a$ ne dépend pas de $f(a)$. Par exemple, avec $f(x)=0$ pour $x\ne a$ et $f(a)=1$, on a $\lim_{x\to a}f(x)=0\ne1$. A est fausse. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $\lim_{x\to a}f(x)=L$, alors $\lim_{x\to a^-}f(x)=L$. », la proposition C : « Si $\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$, alors $\lim_{x\to a}f(x)=L$. » et la proposition D : « Si les limites à gauche et à droite en $a$ diffèrent, alors $f$ n'a pas de limite en $a$. ».`,
    r`**Étape 1 — Distinguer valeur et comportement.**
L'égalité $f(a)=L$ donne seulement la valeur de la fonction au point $a$. La limite $\lim_{x\to a}f(x)$ décrit le comportement des valeurs $f(x)$ pour $x$ proche de $a$ avec $x\ne a$.
**Étape 2 — Construire un contre-exemple.**
Prenons $f(x)=0$ pour tout $x\ne a$ et $f(a)=L$ avec $L\ne0$. Alors $f(a)=L$, mais pour $x$ proche de $a$ et différent de $a$, $f(x)=0$, donc $\lim_{x\to a}f(x)=0\ne L$.
**Étape 3 — Conclure.**
L'implication est donc fausse en général. Il faudrait ajouter l'hypothèse que $f$ est continue en $a$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Analyser la définition de la limite infinie.**
On dit que $\lim_{x\to a}f(x)=+\infty$ si, pour tout réel $M>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta$ entraîne $f(x)>M$.
**Étape 2 — Écarter les autres propositions.**
A est une définition de limite finie nulle. B donne une seule constante $M$ qui ne dépend pas de $x$ et n'encadre pas le voisinage de $a$. D inverse le sens de l'inégalité et décrirait plutôt $-\infty$.
**Étape 3 — Choisir la proposition.**
La proposition C correspond exactement à la définition de $\lim_{x\to a}f(x)=+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « pour tout $M>0$, il existe $\delta>0$ tel que $0<\lvert x-a\rvert<\delta\implies f(x)>M$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ne0$ et $x>-1$, on écrit $f(x)=\frac{\sqrt{x+1}-1}{x}\times\frac{\sqrt{x+1}+1}{\sqrt{x+1}+1}$.
**Étape 2 — Simplifier.**
Le numérateur devient $(\sqrt{x+1})^2-1^2=x+1-1=x$. Donc $f(x)=\frac{x}{x(\sqrt{x+1}+1)}=\frac{1}{\sqrt{x+1}+1}$ pour $x\ne0$.
**Étape 3 — Calculer la limite.**
Lorsque $x\to0$, $\sqrt{x+1}+1\to\sqrt1+1=2$, donc $f(x)\to\frac{1}{2}$. La proposition B est correcte ; A, C et D ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On utilise l'identité $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=x$ et $b=2$ : $x^3-8=(x-2)(x^2+2x+4)$.
**Étape 2 — Simplifier pour $x\ne2$.**
Pour $x\ne2$, on peut diviser par $x-2$ : $f(x)=\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4$.
**Étape 3 — Calculer la limite.**
Lorsque $x\to2$, on obtient $2^2+2\times2+4=4+4+4=12$. On vérifie que le numérateur et le dénominateur s'annulaient bien en $2$.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier A et C.**
A : la condition $0<\lvert x-a\rvert$ signifie $x\ne a$ ; elle exclut le point $a$ de l'étude. A est vraie. C : pour que la définition ait un sens, $f$ doit être définie pour tous les $x$ assez proches de $a$ et différents de $a$. C est vraie.
**Étape 2 — Réfuter B.**
B : $f$ n'a pas besoin d'être définie en $a$. Par exemple $f(x)=\frac{x^2-1}{x-1}$ admet la limite $2$ en $1$ alors que $f(1)$ n'existe pas. B est fausse.
**Étape 3 — Vérifier D et conclure.**
D : si on modifie la valeur de $f(a)$ sans changer les valeurs au voisinage, la limite reste la même ; on peut donc avoir $f(a)\ne L$. D est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans la définition de $\lim_{x\to a}f(x)=L$, la condition $0<\lvert x-a\rvert$ exclut le point $a$. », la proposition C : « La définition de $\lim_{x\to a}f(x)=L$ exige que $f$ soit définie sur un voisinage de $a$ privé de $a$. » et la proposition D : « Si $\lim_{x\to a}f(x)=L$, on peut avoir $f(a)\ne L$. ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $x\ge0$ et $x\ne4$, on écrit $f(x)=\frac{\sqrt{x}-2}{x-4}\times\frac{\sqrt{x}+2}{\sqrt{x}+2}$.
**Étape 2 — Simplifier.**
Le numérateur devient $(\sqrt{x})^2-2^2=x-4$. Donc $f(x)=\frac{x-4}{(x-4)(\sqrt{x}+2)}=\frac{1}{\sqrt{x}+2}$ pour $x\ne4$.
**Étape 3 — Calculer la limite.**
Lorsque $x\to4$, $\sqrt{x}+2\to\sqrt4+2=4$, donc $f(x)\to\frac{1}{4}=0{,}25$.

> **Conclusion.** La réponse est $\boxed{0.25}$.`,
    r`**Étape 1 — Étudier la limite à gauche en $1$.**
Pour $x<1$, on a $f(x)=x^2$. Lorsque $x\to1^-$, $x^2\to1^2=1$. Donc $\lim_{x\to1^-}f(x)=1$ : A est vraie.
**Étape 2 — Étudier la limite à droite en $1$.**
Pour $x>1$, on a $f(x)=2x-1$. Lorsque $x\to1^+$, $2x-1\to2\times1-1=1$. Donc $\lim_{x\to1^+}f(x)=1$ : B est vraie.
**Étape 3 — Conclure sur la limite en $1$.**
Les deux limites latérales existent et sont égales à $1$, donc $\lim_{x\to1}f(x)=1$ : C est vraie. La valeur $2$ ne correspond à aucune des deux limites latérales, donc D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to1^-}f(x)=1$ », la proposition B : « $\lim_{x\to1^+}f(x)=1$ » et la proposition C : « $\lim_{x\to1}f(x)=1$ ».`,
  ],
  "tle-continuite-p11-s1": [
    r`**Étape 1 — Rappeler la définition de la limite finie en $+\infty$.**
On dit que $\lim_{x\to+\infty}f(x)=L$ si, pour tout $\varepsilon>0$, il existe un réel $B$ tel que $x\ge B$ entraîne $\lvert f(x)-L\rvert<\varepsilon$.
**Étape 2 — Analyser les autres propositions.**
B place $\varepsilon$ avant les quantificateurs universels et ne traduit pas la convergence. C échange les rôles de $\varepsilon$ et $B$. D imposerait $f$ constante, ce qui est beaucoup plus fort.
**Étape 3 — Choisir.**
La proposition A est la définition correcte. Le réel $B$ est un seuil : à partir de ce rang, $f(x)$ reste dans l'intervalle $]L-\varepsilon\,;\,L+\varepsilon[$.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $\varepsilon>0$, il existe $B$ tel que $x\ge B\implies\lvert f(x)-L\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Comprendre le double sens de l'infini.**
Ici $x$ tend vers $-\infty$, donc on considère les $x$ assez grands en valeur absolue mais négatifs : ce sont les $x\le B$. La fonction, elle, doit tendre vers $+\infty$, donc on impose $f(x)>M$.
**Étape 2 — Écrire la définition.**
Pour tout $M>0$, il existe un réel $B$ tel que $x\le B$ entraîne $f(x)>M$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte. A et D utilisent la condition $x\ge B$ qui correspond à $x\to+\infty$, et C impose $f(x)<M$, ce qui décrit $-\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)>M$. ».`,
    r`**Étape 1 — Étudier le comportement de $\frac{1}{x}$.**
Lorsque $x$ devient très grand positif, le numérateur reste égal à $1$ tandis que le dénominateur $x$ augmente sans borne.
**Étape 2 — Utiliser la définition.**
Pour tout $\varepsilon>0$, si $x>\frac{1}{\varepsilon}$, alors $0<\frac{1}{x}<\varepsilon$, donc $\left\lvert\frac{1}{x}-0\right\rvert<\varepsilon$. On peut prendre $B=\frac{1}{\varepsilon}$ ou tout entier supérieur.
**Étape 3 — Conclure.**
Ainsi $\lim_{x\to+\infty}\frac{1}{x}=0$. Ce résultat est une limite de référence importante.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Relire la définition.**
La définition de $\lim_{x\to+\infty}f(x)=L$ s'intéresse aux valeurs de $x$ assez grandes : il existe un réel $B$ tel que la condition $x\ge B$ assure $\lvert f(x)-L\rvert<\varepsilon$.
**Étape 2 — Vérifier le rôle de $B$.**
Le réel $B$ est un seuil : pour tous les $x$ situés à droite de $B$, la fonction reste proche de $L$. C'est bien la condition $x\ge B$ qui est utilisée lorsque $x\to+\infty$.
**Étape 3 — Conclure.**
L'affirmation correspond à la définition. Elle est vraie. En $-\infty$, on utiliserait au contraire la condition $x\le B$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer la fonction.**
On a $2+\frac{1}{x}$, où $2$ est une constante et $\frac{1}{x}$ une fraction dont le dénominateur tend vers $+\infty$.
**Étape 2 — Calculer la limite de chaque terme.**
On sait que $\lim_{x\to+\infty}\frac{1}{x}=0$, tandis que la suite constante égale à $2$ tend vers $2$.
**Étape 3 — Conclure et choisir.**
Par limite d'une somme, $2+\frac{1}{x}\to2+0=2$. La proposition C est correcte ; A, B et D ne correspondent pas à cette limite.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Identifier le côté de l'infini.**
Ici $x\to-\infty$ : les valeurs de $x$ deviennent négatives avec une valeur absolue arbitrairement grande, ce qui s'écrit $x\le B$.
**Étape 2 — Traduire la proximité de $L$.**
Pour tout $\varepsilon>0$, on veut $\lvert f(x)-L\rvert<\varepsilon$ pour tous les $x\le B$ : il existe donc un réel $B$ tel que $x\le B$ entraîne cette inégalité.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte. A utilise $x\ge B$ et décrirait $+\infty$, C et D échangent l'ordre des quantificateurs.

> **Conclusion.** La bonne réponse est la proposition B : « pour tout $\varepsilon>0$, il existe $B$ tel que $x\le B\implies\lvert f(x)-L\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Observer le quotient.**
La fonction est $\frac{3}{x}$. Lorsque $x\to+\infty$, le numérateur $3$ est constant et le dénominateur croît sans borne.
**Étape 2 — Justifier avec la définition.**
Soit $\varepsilon>0$. Dès que $x>\frac{3}{\varepsilon}$, on a $\left\lvert\frac{3}{x}\right\rvert<\varepsilon$. Il suffit donc de prendre $B=\frac{3}{\varepsilon}$.
**Étape 3 — Conclure.**
On obtient $\lim_{x\to+\infty}\frac{3}{x}=0$. Le facteur $3$ ne change pas la limite, qui reste nulle.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Analyser $x^2$ pour $x$ grand.**
Lorsque $x$ tend vers $+\infty$, $x$ est un réel positif arbitrairement grand. Son carré $x^2$ devient lui aussi arbitrairement grand.
**Étape 2 — Vérifier avec la définition.**
Pour tout $M>0$, choisissons $B=\sqrt{M}$. Si $x\ge B$, alors $x\ge0$ et $x^2\ge B^2=M$.
**Étape 3 — Choisir la proposition.**
On a donc $\lim_{x\to+\infty}x^2=+\infty$. La proposition B est correcte ; A correspondrait à $\frac{1}{x^2}$ et C à une limite en $-\infty$ de $x$ ou de $x^3$ avec un signe contraire.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Relire la définition de $\lim_{x\to+\infty}f(x)=L$.**
La définition dit : pour tout $\varepsilon>0$, il existe $B$ tel que, pour tout $x\ge B$, on a $\lvert f(x)-L\rvert<\varepsilon$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé reprend exactement cette formulation, avec un réel $B$ et la condition $x\ge B$ pour tous les $x$ au-delà du seuil.
**Étape 3 — Conclure.**
Il s'agit bien de la traduction de la limite finie en $+\infty$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre $x$ en facteur.**
Pour $x\ne-1$, on écrit $\frac{2x+1}{x+1}=\frac{x\left(2+\frac{1}{x}\right)}{x\left(1+\frac{1}{x}\right)}=\frac{2+\frac{1}{x}}{1+\frac{1}{x}}$.
**Étape 2 — Calculer les limites.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to0$, donc le numérateur tend vers $2$ et le dénominateur tend vers $1$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{2}{1}=2$. On vérifie que la forme n'est pas indéterminée après simplification.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Regarder le signe de $x$ en $-\infty$.**
Lorsque $x$ tend vers $-\infty$, $x$ est négatif et $\lvert x\rvert$ devient très grand. La fraction $\frac{1}{x}$ est donc négative et de valeur absolue très petite.
**Étape 2 — Écrire la limite.**
Pour tout $\varepsilon>0$, si $x<-\frac{1}{\varepsilon}$, alors $\left\lvert\frac{1}{x}\right\rvert=-\frac{1}{x}<\varepsilon$. Ainsi $\frac{1}{x}\to0$.
**Étape 3 — Choisir la proposition.**
La limite vaut $0$ des deux côtés : elle est indépendante du signe de l'infini. La proposition D est correcte ; B et C confondent limite nulle et limite infinie et A est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Diviser par le terme dominant.**
Le terme de plus haut degré est $x^2$ au numérateur comme au dénominateur. On écrit $\frac{3x^2+1}{x^2+2}=\frac{x^2\left(3+\frac{1}{x^2}\right)}{x^2\left(1+\frac{2}{x^2}\right)}=\frac{3+\frac{1}{x^2}}{1+\frac{2}{x^2}}$.
**Étape 2 — Calculer les limites.**
Lorsque $x\to+\infty$, $\frac{1}{x^2}\to0$ et $\frac{2}{x^2}\to0$. Le numérateur tend donc vers $3$ et le dénominateur vers $1$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{3}{1}=3$. On retrouve la règle du rapport des coefficients dominants.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A.**
A : $\lim_{x\to+\infty}f(x)=L$ signifie que pour tout $\varepsilon>0$, $f(x)$ reste dans $]L-\varepsilon\,;\,L+\varepsilon[$ pour $x$ assez grand. C'est bien la lecture intuitive de la définition. A est vraie.
**Étape 2 — Vérifier B et C.**
B : c'est la définition de $\lim_{x\to+\infty}f(x)=+\infty$ : pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$. B est vraie. C : lorsque $x\to-\infty$, on regarde les $x$ assez négatifs, c'est-à-dire $x\le B$. C est vraie.
**Étape 3 — Réfuter D.**
D : une limite en $+\infty$ ne renseigne que sur les $x$ assez grands ; la fonction peut ne pas être définie sur tout $\mathbb{R}$, par exemple $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}f(x)=L$ signifie que $f(x)$ devient aussi proche que l'on veut de $L$ pour $x$ assez grand. », la proposition B : « $\lim_{x\to+\infty}f(x)=+\infty$ signifie que pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$. » et la proposition C : « Si $\lim_{x\to-\infty}f(x)=L$, on considère les $x$ tels que $x\le B$. ».`,
    r`**Étape 1 — Analyser la définition.**
Si $\lim_{x\to+\infty}f(x)=+\infty$, alors pour tout $M>0$, il existe $B$ tel que $x\ge B\implies f(x)>M$. En particulier avec $M=1$, $f(x)>0$ pour tout $x\ge B$.
**Étape 2 — Chercher un contre-exemple à l'énoncé fort.**
L'énoncé affirme $f(x)>0$ pour tout réel $x$, ce qui est beaucoup plus fort. Prenons $f(x)=x$ : on a bien $\lim_{x\to+\infty}x=+\infty$, mais $f(-1)=-1<0$.
**Étape 3 — Conclure.**
La positivité n'est garantie qu'à partir d'un certain rang $B$, pas sur tout $\mathbb{R}$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Repérer le double sens.**
Dans $\lim_{x\to-\infty}f(x)=+\infty$, la variable $x$ tend vers $-\infty$ : on considère donc les $x\le B$. La fonction tend vers $+\infty$ : on impose $f(x)>M$ pour tout $M>0$.
**Étape 2 — Assembler les conditions.**
Pour tout $M>0$, il existe un réel $B$ tel que $x\le B$ entraîne $f(x)>M$.
**Étape 3 — Choisir la proposition.**
La proposition C est correcte. A utilise $x\ge B$ et correspond à $x\to+\infty$, B impose $f(x)<M$ et décrit $-\infty$, D omet le « pour tout $M>0$ ».

> **Conclusion.** La bonne réponse est la proposition C : « pour tout $M>0$, il existe $B$ tel que $x\le B\implies f(x)>M$. ».`,
    r`**Étape 1 — Comparer les croissances.**
Pour $x>0$, on a $\frac{\sqrt{x}}{x+1}$. Le dénominateur est équivalent à $x$ lorsque $x\to+\infty$, tandis que le numérateur est $\sqrt{x}$.
**Étape 2 — Majorer la fraction.**
On peut écrire, pour $x>0$, $0\le\frac{\sqrt{x}}{x+1}\le\frac{\sqrt{x}}{x}=\frac{1}{\sqrt{x}}$.
**Étape 3 — Conclure.**
Comme $\frac{1}{\sqrt{x}}\to0$ lorsque $x\to+\infty$, le théorème des gendarmes donne $\frac{\sqrt{x}}{x+1}\to0$. La proposition A est correcte ; B, C et D ne correspondent pas à l'encadrement.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Mettre $x^3$ en facteur.**
Pour $x\ne0$, on écrit $\frac{x^3+2x}{2x^3-x^2+1}=\frac{x^3\left(1+\frac{2}{x^2}\right)}{x^3\left(2-\frac{1}{x}+\frac{1}{x^3}\right)}=\frac{1+\frac{2}{x^2}}{2-\frac{1}{x}+\frac{1}{x^3}}$.
**Étape 2 — Calculer les limites.**
Lorsque $x\to+\infty$, $\frac{2}{x^2}\to0$, $\frac{1}{x}\to0$ et $\frac{1}{x^3}\to0$. Le numérateur tend vers $1$ et le dénominateur vers $2$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{1}{2}=0{,}5$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : dans la définition de $\lim_{x\to+\infty}f(x)=L$, on fixe $\varepsilon>0$ puis on cherche $B$ qui dépend de ce $\varepsilon$. A est vraie. B : de même, pour $\lim_{x\to+\infty}f(x)=+\infty$, on fixe $M>0$ puis on cherche $B$ dépendant de $M$. B est vraie.
**Étape 2 — Vérifier C.**
C : si $\lim_{x\to+\infty}f(x)=L$, prenons $\varepsilon=1$. Il existe $B$ tel que pour tout $x\ge B$, $\lvert f(x)-L\rvert<1$, donc $f(x)\in\,]L-1\,;\,L+1[$. La fonction est bien bornée sur $[B\,;\,+\infty[$, un voisinage de $+\infty$. C est vraie.
**Étape 3 — Réfuter D.**
D : la fonction $f(x)=\frac{1}{x}$ vérifie $\lim_{x\to+\infty}f(x)=0$, mais $f(x)\ne0$ pour tout $x\ne0$. Elle n'atteint jamais sa limite. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour la définition de $\lim_{x\to+\infty}f(x)=L$, le réel $B$ dépend de $\varepsilon$. », la proposition B : « Pour la définition de $\lim_{x\to+\infty}f(x)=+\infty$, le réel $B$ dépend de $M$. » et la proposition C : « Si $\lim_{x\to+\infty}f(x)=L$, alors $f$ est bornée sur un voisinage de $+\infty$. ».`,
    r`**Étape 1 — Traduire la condition.**
On veut $\lvert f(x)-0\rvert<0{,}05$, c'est-à-dire $\left\lvert\frac{1}{x}\right\rvert<0{,}05=\frac{1}{20}$ pour $x\ge B>0$.
**Étape 2 — Résoudre l'inégalité.**
Pour $x>0$, $\frac{1}{x}<\frac{1}{20}$ équivaut à $x>20$. La condition doit être vraie pour tout $x\ge B$. Si $B=20$, le $x=20$ donne $f(20)=0{,}05$, ce qui ne vérifie pas l'inégalité stricte.
**Étape 3 — Conclure.**
Le plus petit entier $B$ tel que $x\ge B$ entraîne $x>20$ est donc $B=21$. On vérifie que pour $x\ge21$, $\frac{1}{x}\le\frac{1}{21}<0{,}05$.

> **Conclusion.** La réponse est $\boxed{21}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $f(x)=-2x+3$, lorsque $x\to+\infty$, $-2x\to-\infty$ et $+3$ est négligeable, donc $f(x)\to-\infty$. A est vraie. B : si $x\to-\infty$, alors $x^2\to+\infty$ (le carré d'un nombre négatif de grande valeur absolue est grand positif). B est vraie.
**Étape 2 — Vérifier C.**
C : $\lim_{x\to+\infty}\frac{1}{x}=0$ et $\lim_{x\to-\infty}\frac{1}{x}=0$. C est vraie.
**Étape 3 — Réfuter D.**
D : une limite en $+\infty$ ne nécessite pas que $f$ soit définie sur tout $\mathbb{R}$ ; par exemple $f(x)=\frac{1}{x}$ n'est pas définie en $0$ et admet pourtant la limite $0$ en $+\infty$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)=-2x+3$, alors $\lim_{x\to+\infty}f(x)=-\infty$. », la proposition B : « Si $f(x)=x^2$, alors $\lim_{x\to-\infty}f(x)=+\infty$. » et la proposition C : « Si $f(x)=\frac{1}{x}$, alors $\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=0$. ».`,
  ],
  "tle-continuite-p11-s2": [
    r`**Étape 1 — Reconnaître une limite de référence.**
La fonction $x\mapsto\frac{1}{x}$ est l'inverse de $x$. Lorsque $x$ tend vers $+\infty$, le dénominateur devient aussi grand que l'on veut tandis que le numérateur reste égal à $1$.
**Étape 2 — Conclure avec la définition.**
Pour tout $\varepsilon>0$, si $x>\frac{1}{\varepsilon}$, alors $0<\frac{1}{x}<\varepsilon$, donc $\left\lvert\frac{1}{x}-0\right\rvert<\varepsilon$. Le seuil $B=\frac{1}{\varepsilon}$ convient.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{x\to+\infty}\frac{1}{x}=0$. La proposition B est correcte ; A décrit une divergence, C et D proposent des valeurs non nulles.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Préciser le côté de $0$.**
Ici $x\to0^+$ : la variable reste strictement positive et devient très petite. Son inverse $\frac{1}{x}$ est alors positif et de plus en plus grand.
**Étape 2 — Traduire avec la définition.**
Pour tout $M>0$, si $0<x<\frac{1}{M}$, alors $\frac{1}{x}>M$. Cela prouve que $\lim_{x\to0^+}\frac{1}{x}=+\infty$.
**Étape 3 — Choisir.**
La proposition C est correcte. A décrit la limite à gauche, B une limite finie nulle et D est fausse puisque la limite unilatérale existe.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Séparer la constante et l'inverse.**
On écrit $\frac{5}{x}=5\times\frac{1}{x}$. Le facteur $5$ est constant et $\frac{1}{x}\to0$ lorsque $x\to+\infty$.
**Étape 2 — Utiliser la limite d'un produit.**
Par limite d'un produit, $5\times\frac{1}{x}\to5\times0=0$. La constante multiplicative ne modifie pas la limite nulle.
**Étape 3 — Conclure.**
Ainsi $\lim_{x\to+\infty}\frac{5}{x}=0$. On peut aussi vérifier que pour $x>5\times10^3$, la fraction est inférieure à $10^{-3}$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Analyser le comportement en $-\infty$.**
Lorsque $x\to-\infty$, $x$ est négatif et $\lvert x\rvert$ devient arbitrairement grand. La fraction $\frac{1}{x}$ est négative et sa valeur absolue tend vers $0$.
**Étape 2 — Revenir à la définition.**
Pour tout $\varepsilon>0$, si $x<-\frac{1}{\varepsilon}$, alors $\left\lvert\frac{1}{x}\right\rvert=-\frac{1}{x}<\varepsilon$. La limite est donc bien $0$.
**Étape 3 — Conclure.**
L'égalité $\lim_{x\to-\infty}\frac{1}{x}=0$ est vraie. Le signe de la limite ne dépend pas du côté de l'infini puisqu'elle est nulle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la définition de la racine carrée.**
La fonction $x\mapsto\sqrt{x}$ est définie sur $[0,+\infty[$ et croît avec $x$. Pour $x\ge0$, $\sqrt{x}$ devient aussi grand que l'on veut lorsque $x$ augmente.
**Étape 2 — Vérifier avec la définition.**
Pour tout $M>0$, si $x\ge M^2$ (avec $M^2\ge0$), alors $\sqrt{x}\ge M$. Le seuil $B=M^2$ convient.
**Étape 3 — Choisir.**
Ainsi $\lim_{x\to+\infty}\sqrt{x}=+\infty$. La proposition C est correcte ; A et B proposent des limites finies et D est fausse car la limite existe.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Identifier le signe de $x$.**
Lorsque $x\to0^-$, on a $x<0$ et $\lvert x\rvert$ devient très petit. La fraction $\frac{1}{x}$ est donc négative et sa valeur absolue $\frac{1}{\lvert x\rvert}$ devient très grande.
**Étape 2 — Traduire avec la définition.**
Pour tout $M>0$, si $-\frac{1}{M}<x<0$, alors $\frac{1}{x}<-M$. Donc $\lim_{x\to0^-}\frac{1}{x}=-\infty$.
**Étape 3 — Choisir.**
La proposition A est correcte. B décrit la limite à droite, C une limite finie et D correspondrait à une fonction n'ayant pas de limite unilatérale.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Séparer les termes.**
Pour $x\ne0$, on écrit $\frac{2x+3}{x}=\frac{2x}{x}+\frac{3}{x}=2+\frac{3}{x}$.
**Étape 2 — Utiliser la limite de référence.**
Lorsque $x\to+\infty$, $\frac{3}{x}\to0$ car $\frac{1}{x}\to0$. La constante $2$ reste égale à $2$.
**Étape 3 — Conclure.**
Par limite d'une somme, $\frac{2x+3}{x}\to2+0=2$. On retrouve aussi le rapport des coefficients dominants du numérateur et du dénominateur.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Observer le signe.**
Pour tout $x\ne0$, $x^2>0$, donc $\frac{1}{x^2}>0$. Lorsque $x$ s'approche de $0$ des deux côtés, $x^2$ devient un nombre positif très petit.
**Étape 2 — Comparer à la valeur absolue.**
On a $\frac{1}{x^2}=\frac{1}{\lvert x\rvert^2}$. Or $\lvert x\rvert\to0$, donc $\lvert x\rvert^2\to0$ avec $\lvert x\rvert^2>0$, d'où $\frac{1}{x^2}\to+\infty$.
**Étape 3 — Choisir.**
La proposition B est correcte. Il n'y a pas de distinction gauche-droite puisque $x^2\ge0$ : la limite est $+\infty$ des deux côtés.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Analyser $x^2$ pour $x$ grand.**
Lorsque $x\to+\infty$, $x$ est positif et devient arbitrairement grand. Son carré $x^2$ devient lui aussi arbitrairement grand.
**Étape 2 — Justifier la divergence.**
Pour tout $M>0$, si $x\ge\sqrt{M}$, alors $x^2\ge M$. Donc $\lim_{x\to+\infty}x^2=+\infty$, et non $0$.
**Étape 3 — Conclure.**
L'affirmation qui annonce une limite nulle est donc fausse. C'est au contraire $\frac{1}{x^2}$ qui tend vers $0$ lorsque $x\to+\infty$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier les deux termes.**
La fonction s'écrit comme la somme de la constante $3$ et de $\frac{2}{x}$. Lorsque $x\to+\infty$, le second terme fait intervenir l'inverse de $x$.
**Étape 2 — Calculer chaque limite.**
On sait que $\lim_{x\to+\infty}\frac{1}{x}=0$, donc $\lim_{x\to+\infty}\frac{2}{x}=2\times0=0$. La constante $3$ tend vers $3$.
**Étape 3 — Conclure.**
Par somme des limites, $\lim_{x\to+\infty}\left(3+\frac{2}{x}\right)=3+0=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la parité de la puissance.**
L'exposant $3$ est impair. Pour $x<0$, on a $x^3=x\times x^2$, avec $x<0$ et $x^2>0$ : le produit est donc négatif.
**Étape 2 — Étudier la valeur absolue.**
On a $\lvert x^3\rvert=\lvert x\rvert^3$. Lorsque $x\to-\infty$, $\lvert x\rvert\to+\infty$, donc $\lvert x\rvert^3\to+\infty$.
**Étape 3 — Choisir.**
La puissance $x^3$ devient négative de valeur absolue arbitrairement grande : $\lim_{x\to-\infty}x^3=-\infty$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Séparer la fraction.**
Pour $x\ne0$, on écrit $\frac{4x^2+1}{x^2}=\frac{4x^2}{x^2}+\frac{1}{x^2}=4+\frac{1}{x^2}$.
**Étape 2 — Utiliser la limite de référence.**
Lorsque $x\to+\infty$, $\frac{1}{x^2}\to0$ (inverse d'une puissance qui tend vers $+\infty$). La constante $4$ reste inchangée.
**Étape 3 — Conclure.**
La somme tend vers $4+0=4$. On peut aussi retenir la règle du rapport des coefficients dominants : les termes de degré $2$ donnent $\frac{4}{1}=4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Lever la valeur absolue.**
Lorsque $x\to+\infty$, on peut supposer $x>0$. Dans ce cas $\lvert x\rvert=x$, et la fraction se simplifie.
**Étape 2 — Simplifier l'expression.**
Pour $x>0$, $\frac{\lvert x\rvert}{x}=\frac{x}{x}=1$. La fonction est donc constante égale à $1$ sur $]0,+\infty[$.
**Étape 3 — Conclure.**
Ainsi $\lim_{x\to+\infty}\frac{\lvert x\rvert}{x}=1$. Attention : en $-\infty$ ou en $0$, le signe de $x$ change et le résultat diffère.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Distinguer les parités.**
Pour $n$ pair, $x^n=(\lvert x\rvert)^n$ est positif et tend vers $+\infty$ quand $x\to-\infty$. Pour $n$ impair, $x^n$ est négatif et tend vers $-\infty$.
**Étape 2 — Appliquer à l'énoncé.**
On suppose que $\lim_{x\to-\infty}x^n=+\infty$. Cela exclut donc le cas où $n$ est impair, et impose que $n$ soit pair.
**Étape 3 — Conclure.**
L'entier $n$ est pair. On peut le vérifier sur des exemples : $x^2\to+\infty$ et $x^4\to+\infty$ en $-\infty$, tandis que $x^3\to-\infty$ et $x^5\to-\infty$.

> **Conclusion.** La réponse est « pair ».`,
    r`**Étape 1 — Vérifier B et C.**
B : si $x\to0^+$, alors $x>0$ est très petit et $\frac{1}{x}$ est grand positif : la limite est $+\infty$. B est vraie. C : si $x\to0^-$, alors $x<0$ est très petit et $\frac{1}{x}$ est grand négatif : la limite est $-\infty$. C est vraie.
**Étape 2 — Vérifier D.**
D : pour $x\ne0$, $x^2>0$ et $x^2\to0$ quand $x\to0$ ; l'inverse tend donc vers $+\infty$. D est vraie.
**Étape 3 — Réfuter A.**
A : la limite $\lim_{x\to0}\frac{1}{x}$ n'existe pas, car les limites à gauche et à droite valent respectivement $-\infty$ et $+\infty$ et sont différentes. A est fausse. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\lim_{x\to0^+}\frac{1}{x}=+\infty$. », la proposition C : « $\lim_{x\to0^-}\frac{1}{x}=-\infty$. » et la proposition D : « $\lim_{x\to0}\frac{1}{x^2}=+\infty$. ».`,
    r`**Étape 1 — Reconnaître une puissance de l'inverse.**
On a $\frac{1}{x^3}=\left(\frac{1}{x}\right)^3$ pour $x\ne0$. Lorsque $x\to-\infty$, la limite de référence donne $\frac{1}{x}\to0$.
**Étape 2 — Utiliser la continuité de la puissance.**
Comme $y\mapsto y^3$ est continue en $0$, on a $\left(\frac{1}{x}\right)^3\to0^3=0$. Le signe négatif de $\frac{1}{x}$ ne change pas la limite.
**Étape 3 — Choisir.**
La proposition D est correcte. Les autres propositions annoncent une divergence ou une limite non nulle, ce qui contredit la limite de référence.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Séparer la fraction.**
Pour $x\ne0$, on écrit $\frac{-2x^2+5}{x^2}=\frac{-2x^2}{x^2}+\frac{5}{x^2}=-2+\frac{5}{x^2}$.
**Étape 2 — Calculer la limite du second terme.**
Lorsque $x\to-\infty$, $\lvert x\rvert\to+\infty$, donc $x^2\to+\infty$ et $\frac{1}{x^2}\to0$. Par produit par $5$, $\frac{5}{x^2}\to0$.
**Étape 3 — Conclure.**
Ainsi $\frac{-2x^2+5}{x^2}\to-2+0=-2$. C'est cohérent avec le rapport des coefficients dominants : $\frac{-2}{1}=-2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier A et C.**
A : pour $n=5\ge1$, la limite de référence donne $\lim_{x\to+\infty}x^5=+\infty$. A est vraie. C : $\frac{1}{x^4}$ est l'inverse d'une fonction qui tend vers $+\infty$, donc tend vers $0$ quand $x\to+\infty$. C est vraie.
**Étape 2 — Vérifier D.**
D : lorsque $x\to-\infty$, $\lvert x\rvert\to+\infty$, donc $\left\lvert\frac{1}{x^3}\right\rvert=\frac{1}{\lvert x\rvert^3}\to0$, ce qui donne $\lim_{x\to-\infty}\frac{1}{x^3}=0$. D est vraie.
**Étape 3 — Réfuter B.**
B : l'exposant $5$ est impair, donc pour $x<0$, $x^5<0$ et sa valeur absolue tend vers $+\infty$ ; ainsi $\lim_{x\to-\infty}x^5=-\infty$ et non $+\infty$. B est fausse. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}x^5=+\infty$. », la proposition C : « $\lim_{x\to+\infty}\frac{1}{x^4}=0$. » et la proposition D : « $\lim_{x\to-\infty}\frac{1}{x^3}=0$. ».`,
    r`**Étape 1 — Étudier le signe de $x$.**
Lorsque $x\to-\infty$, on a $x<0$. La valeur absolue s'écrit alors $\lvert x\rvert=-x$, qui est un nombre positif.
**Étape 2 — Calculer la limite.**
Comme $x\to-\infty$, on a $-x\to+\infty$. Ainsi $\lvert x\rvert$ devient aussi grand que l'on veut : pour tout $M>0$, si $x<-M$, alors $\lvert x\rvert=-x>M$.
**Étape 3 — Choisir.**
La proposition C est correcte. Les propositions A, B et D proposent des limites finies ou négatives, incompatibles avec une valeur absolue positive et non bornée.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $x^4$ est une puissance $n=4\ge1$ ; on a $\lim_{x\to+\infty}x^4=+\infty$. A est vraie. B : $x^3$ a un exposant impair, donc $\lim_{x\to-\infty}x^3=-\infty$. B est vraie.
**Étape 2 — Vérifier D.**
D : on a $\frac{1}{x^2}=\left(\frac{1}{\lvert x\rvert}\right)^2$ et $\lvert x\rvert\to+\infty$ quand $x\to-\infty$ ; l'inverse tend vers $0$, donc $\lim_{x\to-\infty}\frac{1}{x^2}=0$. D est vraie.
**Étape 3 — Réfuter C.**
C : la fonction $x\mapsto\sqrt{x}$ n'est définie que pour $x\ge0$ ; elle n'est pas définie sur un voisinage de $-\infty$, donc la limite en $-\infty$ n'a pas de sens. C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}x^4=+\infty$. », la proposition B : « $\lim_{x\to-\infty}x^3=-\infty$. » et la proposition D : « $\lim_{x\to-\infty}\frac{1}{x^2}=0$. ».`,
  ],
  "tle-continuite-p11-s3": [
    r`**Étape 1 — Identifier la forme.**
On a $\lim_{x\to+\infty}x=+\infty$ et $\lim_{x\to+\infty}1=1$, donc la somme est de la forme $(+\infty)+1$.
**Étape 2 — Appliquer la règle de la somme.**
Dans le formulaire, $(+\infty)+\ell=+\infty$ pour tout réel $\ell$. Ici $\ell=1$, donc la somme tend vers $+\infty$. Ce n'est pas une forme indéterminée.
**Étape 3 — Choisir.**
La proposition A est correcte. Pour $x$ assez grand, $x+1>M$ dès que $x>M-1$, ce qui confirme la divergence.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Identifier la forme du produit.**
On a $\lim_{x\to+\infty}x=+\infty$ et $\lim_{x\to+\infty}2=2>0$. Le produit est donc de la forme $(+\infty)\times2$.
**Étape 2 — Appliquer la règle des signes.**
Le produit d'un infiniment grand positif par un réel strictement positif est $+\infty$. La règle des signes donne ici un signe positif.
**Étape 3 — Choisir.**
La proposition C est correcte. A, B et D proposent des valeurs finies ou négatives, incompatibles avec $x\to+\infty$ et $2>0$.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Vérifier le dénominateur.**
En $x=2$, le numérateur vaut $2+1=3$ et le dénominateur vaut $2-1=1\ne0$.
**Étape 2 — Appliquer la règle du quotient.**
Le quotient d'une limite finie $\ell$ par une limite finie non nulle $\ell'$ tend vers $\frac{\ell}{\ell'}$. On obtient donc $\frac{3}{1}=3$.
**Étape 3 — Conclure.**
Ainsi $\lim_{x\to2}\frac{x+1}{x-1}=3$. Ce n'est pas une forme indéterminée puisque le dénominateur ne s'annule pas en $2$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la liste des formes indéterminées.**
Le formulaire recense quatre formes indéterminées : $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$.
**Étape 2 — Justifier le cas $+\infty-\infty$.**
Pour une différence de deux quantités tendant vers $+\infty$, on ne peut pas conclure directement : le résultat dépend de la vitesse de croissance de chaque terme. Par exemple $x^2-x\to+\infty$ lorsque $x\to+\infty$, tandis que $x-x=0$.
**Étape 3 — Conclure.**
La forme $+\infty-\infty$ est bien indéterminée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la forme.**
Le numérateur tend vers $5$ et le dénominateur vers $+\infty$ : c'est la forme $\frac{\ell}{\pm\infty}$ avec $\ell=5$.
**Étape 2 — Appliquer la règle du quotient.**
Pour tout réel $\ell$, $\frac{\ell}{\pm\infty}=0$. Ici $\ell=5$, donc $\lim_{x\to+\infty}\frac{5}{x}=0$. Ce n'est pas une forme indéterminée.
**Étape 3 — Choisir.**
La proposition D est correcte. A, B et C proposent des valeurs non nulles ou infinies, contraires à la règle du quotient.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Examiner la proposition A.**
A : $0\times(+\infty)$ est l'une des quatre formes indéterminées rappelées par le formulaire. On ne peut pas conclure sans transformer l'expression. A conduit donc à une forme indéterminée.
**Étape 2 — Examiner B, C et D.**
B : $(+\infty)\times2=+\infty$ par la règle des signes. C : $\frac{2}{+\infty}=0$ par la règle du quotient. D : $(+\infty)+(+\infty)=+\infty$ par la règle de la somme.
**Étape 3 — Choisir.**
Seule la proposition A présente une forme indéterminée, les trois autres donnent directement une limite.

> **Conclusion.** La bonne réponse est la proposition A : « $0\times(+\infty)$ ».`,
    r`**Étape 1 — Repérer la forme.**
Quand $x\to+\infty$, $2x+1\to+\infty$ et $\frac{1}{x}\to0$ : le produit est de la forme $0\times\infty$, qui est indéterminée.
**Étape 2 — Lever l'indétermination.**
On développe : $(2x+1)\times\frac{1}{x}=2+\frac{1}{x}$ pour $x\ne0$. Or $\frac{1}{x}\to0$. On obtient une somme dont la limite est $2+0=2$.
**Étape 3 — Conclure.**
Ainsi $\lim_{x\to+\infty}(2x+1)\times\frac{1}{x}=2$. On retrouve le rapport des coefficients dominants.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Repérer la forme.**
Quand $x\to+\infty$, $\sqrt{x+1}\to+\infty$ et $\sqrt{x}\to+\infty$ : la différence est de la forme $+\infty-\infty$, donc indéterminée.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on écrit $\sqrt{x+1}-\sqrt{x}=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt{x}}=\frac{1}{\sqrt{x+1}+\sqrt{x}}$.
**Étape 3 — Conclure.**
Le dénominateur $\sqrt{x+1}+\sqrt{x}$ tend vers $+\infty$, donc son inverse tend vers $0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Relire la règle de l'inverse.**
Si $g(x)\to0$ avec $g(x)>0$, alors $\frac{1}{g(x)}\to+\infty$ ; si $g(x)\to0$ avec $g(x)<0$, alors $\frac{1}{g(x)}\to-\infty$.
**Étape 2 — Appliquer au cas proposé.**
Lorsque $g(x)<0$ et $g(x)\to0$, l'inverse $\frac{1}{g(x)}$ est négatif et sa valeur absolue devient arbitrairement grande : il tend vers $-\infty$, et non vers $+\infty$.
**Étape 3 — Conclure.**
L'énoncé proposé est donc faux. Le signe de la limite de l'inverse dépend du signe de $g$ au voisinage du point considéré.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Repérer la forme.**
Le numérateur $2x^2-x$ et le dénominateur $x^2+1$ tendent tous deux vers $+\infty$ : la forme est $\frac{\infty}{\infty}$, donc indéterminée.
**Étape 2 — Factoriser par le terme dominant.**
Pour $x\ne0$, on écrit $\frac{2x^2-x}{x^2+1}=\frac{x^2\left(2-\frac{1}{x}\right)}{x^2\left(1+\frac{1}{x^2}\right)}=\frac{2-\frac{1}{x}}{1+\frac{1}{x^2}}$.
**Étape 3 — Conclure.**
Quand $x\to+\infty$, $\frac{1}{x}\to0$ et $\frac{1}{x^2}\to0$, donc le quotient tend vers $\frac{2}{1}=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Repérer la forme indéterminée.**
Quand $x\to+\infty$, $\sqrt{x^2+x}\to+\infty$ et $x\to+\infty$ : la différence est de la forme $+\infty-\infty$.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on écrit $\sqrt{x^2+x}-x=\frac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\frac{x}{\sqrt{x^2+x}+x}$.
**Étape 3 — Diviser par $x$.**
En factorisant $x>0$, l'expression devient $\frac{1}{\sqrt{1+\frac{1}{x}}+1}$. Or $\frac{1}{x}\to0$, donc la limite est $\frac{1}{1+1}=\frac{1}{2}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Étudier l'intérieur de la racine.**
Pour $x>0$, on a $\frac{x+1}{x}=1+\frac{1}{x}$. Quand $x\to+\infty$, $\frac{1}{x}\to0$, donc l'intérieur de la racine tend vers $1$.
**Étape 2 — Utiliser la continuité de la racine.**
La fonction racine carrée est continue sur $[0,+\infty[$ et la limite $1$ est strictement positive. Ainsi la limite de la composée est $\sqrt{1}=1$.
**Étape 3 — Conclure.**
On obtient $\lim_{x\to+\infty}\sqrt{\frac{x+1}{x}}=1$. La quantité sous la racine reste bien positive au voisinage de $+\infty$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Repérer la forme.**
En $+\infty$, $\sqrt{x^2+3x}\to+\infty$ et $x\to+\infty$ : la différence est de la forme $+\infty-\infty$, donc indéterminée.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on écrit $\sqrt{x^2+3x}-x=\frac{(x^2+3x)-x^2}{\sqrt{x^2+3x}+x}=\frac{3x}{\sqrt{x^2+3x}+x}$.
**Étape 3 — Diviser par $x$.**
On factorise $x>0$ au dénominateur pour obtenir $\frac{3}{\sqrt{1+\frac{3}{x}}+1}$. Comme $\frac{3}{x}\to0$, la limite vaut $\frac{3}{1+1}=\frac{3}{2}=1{,}5$.

> **Conclusion.** La réponse est $\boxed{1.5}$.`,
    r`**Étape 1 — Définir une forme indéterminée.**
Une forme indéterminée est une situation où les règles usuelles sur les limites ne permettent pas de conclure directement sur l'existence ou la valeur de la limite.
**Étape 2 — Examiner la forme $\frac{0}{0}$.**
Dans le quotient $\frac{0}{0}$, le numérateur et le dénominateur tendent tous deux vers $0$. Le résultat dépend des fonctions : par exemple $\frac{x}{x}\to1$ mais $\frac{x^2}{x}\to0$ quand $x\to0$.
**Étape 3 — Conclure.**
La forme $\frac{0}{0}$ ne donne donc aucune réponse immédiate : elle est indéterminée.

> **Conclusion.** La réponse est « indéterminée ».`,
    r`**Étape 1 — Vérifier A et D.**
A : la somme de deux infiniment grands positifs est encore $+\infty$, donc $(+\infty)+(+\infty)=+\infty$. A est vraie. D : le quotient d'une constante par un infiniment grand, positif ou négatif, tend vers $0$, donc $\frac{1}{-\infty}=0$. D est vraie.
**Étape 2 — Réfuter B et C.**
B : $(+\infty)\times0$ est la forme indéterminée $0\times\infty$ ; on ne peut pas écrire que cela vaut $0$. B est fausse. C : $\frac{+\infty}{+\infty}$ est la forme indéterminée $\frac{\infty}{\infty}$ ; sa valeur dépend des fonctions et n'est pas toujours $1$. C est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(+\infty)+(+\infty)=+\infty$. » et la proposition D : « $\frac{1}{-\infty}=0$. ».`,
    r`**Étape 1 — Repérer la forme.**
En $x=0$, le numérateur vaut $\sqrt{1+0}-1=0$ et le dénominateur vaut $0$. La forme est donc $\frac{0}{0}$, indéterminée.
**Étape 2 — Utiliser l'expression conjuguée.**
Pour $x\ne0$ et $x>-1$, on écrit $\frac{\sqrt{1+x}-1}{x}=\frac{(1+x)-1}{x\left(\sqrt{1+x}+1\right)}=\frac{x}{x\left(\sqrt{1+x}+1\right)}=\frac{1}{\sqrt{1+x}+1}$.
**Étape 3 — Conclure.**
Quand $x\to0$, le dénominateur tend vers $\sqrt{1}+1=2$, donc la limite vaut $\frac{1}{2}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
L'expression $\frac{\sqrt{4+h}-2}{h}$ s'écrit $\frac{\sqrt{4+h}-\sqrt{4}}{h}$ : c'est le taux d'accroissement de la fonction $x\mapsto\sqrt{x}$ entre $4$ et $4+h$.
**Étape 2 — Calculer par l'expression conjuguée.**
Pour $h\ne0$ et $h>-4$, on écrit $\frac{\sqrt{4+h}-2}{h}=\frac{(4+h)-4}{h\left(\sqrt{4+h}+2\right)}=\frac{h}{h\left(\sqrt{4+h}+2\right)}=\frac{1}{\sqrt{4+h}+2}$.
**Étape 3 — Conclure.**
Quand $h\to0$, le dénominateur tend vers $\sqrt{4}+2=4$, donc la limite vaut $\frac{1}{4}=0{,}25$.

> **Conclusion.** La réponse est $\boxed{0.25}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la liste des quatre formes indéterminées du formulaire est bien $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$. A est vraie. B : pour une forme $\frac{\infty}{\infty}$, factoriser puis diviser par le terme dominant fait apparaître des termes du type $\frac{1}{x^k}$ qui tendent vers $0$. B est vraie.
**Étape 2 — Réfuter C.**
C : $\lim_{x\to+\infty}\frac{1}{x}=0$ est une limite de référence, obtenue par la règle $\frac{\ell}{\pm\infty}=0$ ou comme inverse d'un infiniment grand ; ce n'est pas une forme indéterminée. C est fausse.
**Étape 3 — Vérifier D.**
D : si $f(x)\ge0$ et $f(x)\to\ell\ge0$, la continuité de la racine carrée sur $[0,+\infty[$ donne $\sqrt{f(x)}\to\sqrt{\ell}$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les formes indéterminées sont $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0\times\infty$ et $+\infty-\infty$. », la proposition B : « Pour lever une forme indéterminée $\frac{\infty}{\infty}$ en $+\infty$, on peut diviser numérateur et dénominateur par le terme dominant. » et la proposition D : « Si $f(x)\ge0$ et $\lim_{x\to a}f(x)=\ell\ge0$, alors $\lim_{x\to a}\sqrt{f(x)}=\sqrt{\ell}$. ».`,
    r`**Étape 1 — Repérer la forme.**
Quand $x\to+\infty$, $\sqrt{x^2+x+1}\to+\infty$ et $x\to+\infty$ : la différence est de la forme $+\infty-\infty$.
**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x>0$, on écrit $\sqrt{x^2+x+1}-x=\frac{(x^2+x+1)-x^2}{\sqrt{x^2+x+1}+x}=\frac{x+1}{\sqrt{x^2+x+1}+x}$.
**Étape 3 — Diviser par $x$.**
On obtient $\frac{1+\frac{1}{x}}{\sqrt{1+\frac{1}{x}+\frac{1}{x^2}}+1}$. Quand $x\to+\infty$, $\frac{1}{x}\to0$ et $\frac{1}{x^2}\to0$, donc la limite vaut $\frac{1}{1+1}=\frac{1}{2}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f(x)\to b$ et si $g$ est continue en $b$, alors $g(f(x))\to g(b)$ : c'est le théorème de la limite d'une fonction composée. A est vraie. B : si $g(y)\to c$ quand $y\to b$ et si $f(x)\ne b$ au voisinage de $a$, alors $g(f(x))\to c$. B est vraie.
**Étape 2 — Réfuter C.**
C : pour tout réel $x$, $\sqrt{x^2}=\lvert x\rvert$, et non $x$. Par exemple pour $x=-3$, $\sqrt{9}=3\ne-3$. C est fausse.
**Étape 3 — Vérifier D.**
D : $f(x)\ge0$ et $f(x)\to4\ge0$ ; la racine carrée étant continue en $4$, on a $\sqrt{f(x)}\to\sqrt{4}=2$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to a}f(x)=b$ et si $g$ est continue en $b$, alors $\lim_{x\to a}g(f(x))=g(b)$. », la proposition B : « Si $\lim_{x\to a}f(x)=b$, $\lim_{y\to b}g(y)=c$ et si $f(x)\ne b$ au voisinage de $a$, alors $\lim_{x\to a}g(f(x))=c$. » et la proposition D : « Si $f(x)\ge0$ et $\lim_{x\to a}f(x)=4$, alors $\lim_{x\to a}\sqrt{f(x)}=2$. ».`,
  ],
  "tle-continuite-p11-s4": [
    r`**Étape 1 — Rappeler la règle de comparaison.**
Si $f(x)\le g(x)$ au voisinage de $a$, alors $\lim_{x\to a}g(x)=-\infty$ entraîne $\lim_{x\to a}f(x)=-\infty$ : une fonction plus petite qu'une quantité qui devient très négative est elle-même très négative.
**Étape 2 — Appliquer à l'énoncé.**
On sait que $f\le g$ au voisinage de $a$ et que $\lim_{x\to a}g(x)=-\infty$. La règle donne donc $\lim_{x\to a}f(x)=-\infty$.
**Étape 3 — Choisir.**
La proposition B est correcte. A et C contredisent l'ordre des fonctions, et D oublie que la comparaison permet de conclure quand la borne tend vers $-\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to a}f(x)=-\infty$ ».`,
    r`**Étape 1 — Reconnaître le théorème des gendarmes.**
On a $g(x)\le f(x)\le h(x)$ au voisinage de $a$ : la fonction $f$ est encadrée entre $g$ et $h$.
**Étape 2 — Vérifier l'hypothèse des limites égales.**
L'énoncé donne $\lim_{x\to a}g(x)=3$ et $\lim_{x\to a}h(x)=3$. Les deux bornes tendent vers la même limite $\ell=3$.
**Étape 3 — Conclure.**
Le théorème des gendarmes permet alors d'affirmer que $\lim_{x\to a}f(x)=\ell=3$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to a}f(x)=3$ ».`,
    r`**Étape 1 — Identifier les bornes.**
Pour $x>0$, on sait que $-\frac{1}{x}\le f(x)\le\frac{1}{x}$. Les deux fonctions d'encadrement sont donc $g(x)=-\frac{1}{x}$ et $h(x)=\frac{1}{x}$.
**Étape 2 — Calculer leurs limites.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to0$, donc $g(x)\to0$ et $h(x)\to0$. Les deux bornes tendent vers la même limite $0$.
**Étape 3 — Appliquer les gendarmes.**
On obtient $\lim_{x\to+\infty}f(x)=0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler l'équivalence avec la valeur absolue.**
L'inégalité $\lvert f(x)-2\rvert\le h(x)$ signifie que la distance entre $f(x)$ et $2$ est majorée par $h(x)$.
**Étape 2 — Utiliser la limite de $h$.**
Si $\lim_{x\to a}h(x)=0$, alors la distance $\lvert f(x)-2\rvert$ tend vers $0$, ce qui impose que $f(x)$ tend vers $2$.
**Étape 3 — Conclure.**
L'affirmation correspond au critère de comparaison du formulaire : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Encadrer $f$.**
L'inégalité $\lvert f(x)\rvert\le g(x)$ équivaut à $-g(x)\le f(x)\le g(x)$. On peut donc appliquer le théorème des gendarmes avec les bornes $-g$ et $g$.
**Étape 2 — Calculer les limites des bornes.**
On sait que $\lim_{x\to a}g(x)=0$, donc par produit par $-1$, $\lim_{x\to a}(-g(x))=0$. Les deux bornes tendent vers $0$.
**Étape 3 — Choisir.**
Les gendarmes donnent $\lim_{x\to a}f(x)=0$. La proposition C est correcte ; A et B sont des valeurs non nulles ou infinies, D oublie que la majoration tend vers $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to a}f(x)=0$ ».`,
    r`**Étape 1 — Rappeler la règle de comparaison.**
Si $f\ge g$ au voisinage de $a$ et si $\lim_{x\to a}g(x)=+\infty$, alors $f$, qui est au-dessus d'une quantité devenue arbitrairement grande, tend aussi vers $+\infty$.
**Étape 2 — Appliquer.**
Ici $f(x)\ge g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=+\infty$. La règle s'applique directement et donne $\lim_{x\to a}f(x)=+\infty$.
**Étape 3 — Choisir.**
La proposition B est correcte. A, C et D proposent des conclusions incompatibles avec la minoration par une quantité tendant vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to a}f(x)=+\infty$ ».`,
    r`**Étape 1 — Encadrer $f$.**
Pour $x>0$, $f$ vérifie $2-\frac{1}{x}\le f(x)\le 2+\frac{1}{x}$. Les bornes sont $g(x)=2-\frac{1}{x}$ et $h(x)=2+\frac{1}{x}$.
**Étape 2 — Calculer les limites.**
Lorsque $x\to+\infty$, $\frac{1}{x}\to0$, donc $g(x)\to2-0=2$ et $h(x)\to2+0=2$. Les deux limites sont égales.
**Étape 3 — Conclure.**
Par le théorème des gendarmes, $\lim_{x\to+\infty}f(x)=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
On a bien $g\le f\le h$ au voisinage de $a$, mais les limites des bornes sont différentes : $\lim_{x\to a}g(x)=-1$ et $\lim_{x\to a}h(x)=1$.
**Étape 2 — Constater que le théorème ne s'applique pas.**
Le théorème des gendarmes exige que les deux bornes tendent vers la même limite $\ell$. Ici $-1\ne1$, donc on ne peut pas conclure sur la limite de $f$.
**Étape 3 — Choisir.**
La proposition C est correcte. Les fonctions encadrantes peuvent par exemple laisser $f$ osciller ou tendre vers une valeur intermédiaire ; l'énoncé ne permet pas de trancher.

> **Conclusion.** La bonne réponse est la proposition C : « On ne peut pas conclure. ».`,
    r`**Étape 1 — Analyser l'hypothèse.**
On suppose $f\le g$ et $\lim g=+\infty$. Cette hypothèse donne une majoration de $f$ par une fonction qui tend vers $+\infty$, ce qui ne minore pas $f$.
**Étape 2 — Construire un contre-exemple.**
Prenons $f(x)=-x$ et $g(x)=x$ au voisinage de $+\infty$. On a bien $f\le g$ et $g\to+\infty$, mais $f\to-\infty$, et non $+\infty$.
**Étape 3 — Conclure.**
L'implication est donc fausse en général : il faudrait une minoration $f\ge g$ pour conclure.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lire l'encadrement.**
Pour $x>0$, $5-\frac{1}{x}\le f(x)\le 5+\frac{1}{x}$ : la fonction $f$ est encadrée par deux expressions qui entourent $5$.
**Étape 2 — Calculer les limites des bornes.**
Quand $x\to+\infty$, $\frac{1}{x}\to0$, donc $5-\frac{1}{x}\to5$ et $5+\frac{1}{x}\to5$. Les deux bornes convergent vers $5$.
**Étape 3 — Conclure.**
Le théorème des gendarmes donne $\lim_{x\to+\infty}f(x)=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Interpréter l'inégalité.**
L'encadrement $\lvert f(x)-4\rvert\le h(x)$ signifie que la distance entre $f(x)$ et $4$ est au plus $h(x)$.
**Étape 2 — Utiliser $\lim h=0$.**
Si $\lim_{x\to a}h(x)=0$, alors $\lvert f(x)-4\rvert\to0$, donc $f(x)\to4$. C'est le critère du formulaire avec $\ell=4$.
**Étape 3 — Choisir.**
La proposition D est correcte. A et B proposent des valeurs opposées ou nulles, et C est faux puisque le majorant tend vers $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to a}f(x)=4$ ».`,
    r`**Étape 1 — Vérifier l'encadrement.**
Pour $x>0$, $x^2+1>0$ et $f(x)=\frac{x}{x^2+1}\ge0$. De plus, $x^2+1\ge x^2$ donne $\frac{x}{x^2+1}\le\frac{x}{x^2}=\frac{1}{x}$.
**Étape 2 — Calculer la limite des bornes.**
La borne inférieure est $0$, de limite $0$ en $+\infty$. La borne supérieure $\frac{1}{x}$ tend aussi vers $0$ quand $x\to+\infty$.
**Étape 3 — Conclure.**
Par le théorème des gendarmes, $\lim_{x\to+\infty}\frac{x}{x^2+1}=0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Isoler $f$.**
L'encadrement $-\frac{1}{x^2}\le f(x)-3\le\frac{1}{x^2}$ donne, en ajoutant $3$, $3-\frac{1}{x^2}\le f(x)\le3+\frac{1}{x^2}$.
**Étape 2 — Étudier les bornes.**
Quand $x\to+\infty$, $\frac{1}{x^2}\to0$, donc $3-\frac{1}{x^2}\to3$ et $3+\frac{1}{x^2}\to3$. Les deux fonctions qui encadrent $f$ convergent vers la même limite $3$.
**Étape 3 — Conclure.**
Le théorème des gendarmes s'applique et donne $\lim_{x\to+\infty}f(x)=3$. On peut vérifier que l'écart entre $f(x)$ et $3$ est majoré par $\frac{1}{x^2}$, qui tend vers $0$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème des gendarmes.**
Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et si $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=\ell$, alors $\lim_{x\to a}f(x)=\ell$.
**Étape 2 — Repérer la condition essentielle.**
Pour que $f$ soit prise en sandwich vers une même valeur, les deux bornes doivent tendre vers la même limite $\ell$.
**Étape 3 — Compléter.**
Les limites de $g$ et de $h$ doivent donc être égales. C'est cette égalité qui permet de conclure.

> **Conclusion.** La réponse est « égales ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f\le g$ et $f\to+\infty$, alors $g\ge f$ devient arbitrairement grand positif, donc $g\to+\infty$. A est vraie. B : c'est exactement le théorème des gendarmes lorsque les deux bornes tendent vers la même limite $\ell$. B est vraie.
**Étape 2 — Vérifier C.**
C : si $\lvert f(x)-\ell\rvert\le h(x)$ et $h\to0$, alors la distance entre $f(x)$ et $\ell$ tend vers $0$, donc $f\to\ell$. C est vraie.
**Étape 3 — Réfuter D.**
D : si $f\le g$ et $g\to-\infty$, la règle de comparaison donne $f\to-\infty$, pas $+\infty$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a}g(x)=+\infty$. », la proposition B : « Si $g(x)\le f(x)\le h(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=\ell$, alors $\lim_{x\to a}f(x)=\ell$. » et la proposition C : « Si $\lvert f(x)-\ell\rvert\le h(x)$ avec $\lim_{x\to a}h(x)=0$, alors $\lim_{x\to a}f(x)=\ell$. ».`,
    r`**Étape 1 — Identifier la minoration.**
Pour $x$ assez grand, $f(x)\ge x^2-1$. La fonction $g(x)=x^2-1$ est un minorant de $f$.
**Étape 2 — Calculer la limite du minorant.**
Lorsque $x\to+\infty$, $x^2\to+\infty$ et donc $g(x)=x^2-1\to+\infty$.
**Étape 3 — Appliquer la comparaison.**
Si $f\ge g$ et $g\to+\infty$, alors $f\to+\infty$. La proposition D est correcte ; A, B et C sont incompatibles avec cette minoration.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Interpréter l'inégalité.**
L'encadrement $\lvert f(x)-2\rvert\le\frac{3}{x}$ signifie que la distance entre $f(x)$ et $2$ est majorée par $\frac{3}{x}$.
**Étape 2 — Calculer la limite du majorant.**
Quand $x\to+\infty$, $\frac{1}{x}\to0$, donc $\frac{3}{x}\to0$. Le majorant $h(x)=\frac{3}{x}$ tend vers $0$.
**Étape 3 — Conclure.**
Le critère $\lvert f(x)-\ell\rvert\le h(x)$ avec $h\to0$ donne ici $\ell=2$, donc $\lim_{x\to+\infty}f(x)=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\lvert f\rvert\le g$ encadre $f$ entre $-g$ et $g$ ; si $g\to0$, les deux bornes tendent vers $0$, donc $f\to0$. A est vraie. B : si $f\le g$ et $g\to-\infty$, alors $f$ est encore plus petit et tend vers $-\infty$. B est vraie.
**Étape 2 — Réfuter C.**
C : les bornes $-1$ et $1$ ne tendent pas vers la même limite, donc le théorème des gendarmes ne s'applique pas et on ne peut pas affirmer que $f\to0$. C est fausse.
**Étape 3 — Vérifier D.**
D : $g\le f\le h$ avec $\lim g=\lim h=5$, donc les gendarmes donnent $\lim f=5$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lvert f(x)\rvert\le g(x)$ et $\lim_{x\to a}g(x)=0$, alors $\lim_{x\to a}f(x)=0$. », la proposition B : « Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}f(x)=-\infty$. » et la proposition D : « Si $g(x)\le f(x)\le h(x)$ et $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=5$, alors $\lim_{x\to a}f(x)=5$. ».`,
    r`**Étape 1 — Utiliser l'ordre des fonctions.**
On sait $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$. La fonction $g$ est au-dessus de $f$.
**Étape 2 — Appliquer la règle de comparaison.**
Si $f\le g$ et $f\to+\infty$, alors $g\to+\infty$ : une fonction minorée par une quantité arbitrairement grande tend aussi vers $+\infty$.
**Étape 3 — Choisir.**
La proposition A est correcte. B et C sont contraires à cette minoration, et D oublie que le minorant tend vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to a}g(x)=+\infty$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f\le g$ et $f\to+\infty$, alors $g\to+\infty$. A est vraie. B : si $f\le g$ et $g\to-\infty$, alors $f\to-\infty$. B est vraie.
**Étape 2 — Réfuter C.**
C : on a $\lvert f(x)-3\rvert\le\frac{1}{x}$ et $\frac{1}{x}\to0$ quand $x\to+\infty$ ; le critère donne donc $f(x)\to3$, et non $-3$. C est fausse.
**Étape 3 — Vérifier D.**
D : $0\le f(x)\le\frac{1}{x^2}$ et $\frac{1}{x^2}\to0$ quand $x\to+\infty$ ; les gendarmes donnent $f(x)\to0$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}f(x)=+\infty$, alors $\lim_{x\to a}g(x)=+\infty$. », la proposition B : « Si $f(x)\le g(x)$ au voisinage de $a$ et $\lim_{x\to a}g(x)=-\infty$, alors $\lim_{x\to a}f(x)=-\infty$. » et la proposition D : « Si $0\le f(x)\le\frac{1}{x^2}$ pour $x>0$, alors $\lim_{x\to+\infty}f(x)=0$. ».`,
  ],
  "tle-continuite-p11-s5": [
    r`**Étape 1 — Reconnaître la limite de référence.**
La limite $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ fait partie des croissances comparées : quand $x$ tend vers $+\infty$, la croissance de $x$ l'emporte sur celle de $\ln x$.

**Étape 2 — Interpréter le résultat.**
Le quotient est positif pour $x>1$, mais il devient arbitrairement petit. Le logarithme croît donc beaucoup plus lentement que $x$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $+\infty$, ni $1$, ni $-\infty$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $x\to0^+$, $x\to0$ et $\ln x\to-\infty$ : on est face à une forme indéterminée $0\times(-\infty)$. La limite de référence est $\lim_{x\to0^+}x\ln x=0$.

**Étape 2 — Justifier par un changement de variable.**
Posons $t=-\ln x$. Quand $x\to0^+$, $t\to+\infty$ et $x=e^{-t}$. Alors
$$x\ln x=e^{-t}(-t)=-\dfrac{t}{e^t}.$$
Or $\dfrac{e^t}{t}\to+\infty$, donc $\dfrac{t}{e^t}\to0$ et $x\ln x\to0$.

**Étape 3 — Conclure.**
La limite existe et vaut $0$. Pour $0<x<1$, $x\ln x<0$ : la fonction s'approche de $0$ par valeurs négatives.

> **Conclusion.** La limite vaut $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la croissance comparée.**
On sait que pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$. En particulier, pour $n=1$, $\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$.

**Étape 2 — Vérifier le signe et l'ordre de grandeur.**
Pour $x>0$, on a $e^x\geq\dfrac{x^2}{2}$, donc $\dfrac{e^x}{x}\geq\dfrac{x}{2}$. Comme $\dfrac{x}{2}\to+\infty$, le quotient $\dfrac{e^x}{x}$ tend bien vers $+\infty$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : l'exponentielle croît plus vite que $x$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
La limite $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ est une croissance comparée de référence : A est vraie. De même, $\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Le quotient $\dfrac{x}{e^x}$ est l'inverse de $\dfrac{e^x}{x}$, qui tend vers $+\infty$ en restant positif. Son inverse tend donc vers $0$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $n=2$, la croissance comparée donne $\lim_{x\to+\infty}\dfrac{\ln x}{x^2}=0$ et non $+\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ », la proposition B : « $\lim_{x\to+\infty}\dfrac{e^x}{x}=+\infty$ » et la proposition C : « $\lim_{x\to+\infty}\dfrac{x}{e^x}=0$ ».`,
    r`**Étape 1 — Effectuer un changement de variable.**
Posons $t=\sqrt{x}$, de sorte que $x=t^2$ et, pour $x\to+\infty$, $t\to+\infty$. Alors $\ln x=\ln(t^2)=2\ln t$ et
$$\dfrac{\ln x}{\sqrt{x}}=\dfrac{2\ln t}{t}=2\times\dfrac{\ln t}{t}.$$

**Étape 2 — Utiliser la limite de référence.**
On sait que $\lim_{t\to+\infty}\dfrac{\ln t}{t}=0$. En multipliant par $2$, on obtient $\lim_{x\to+\infty}\dfrac{\ln x}{\sqrt{x}}=0$.

**Étape 3 — Éliminer les autres propositions.**
Le quotient reste positif mais tend vers $0$ : il ne tend ni vers $1$, ni vers $+\infty$, ni vers $-\infty$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
Pour $x>1$, on a $\ln x\neq0$ et $\ln(x^4)=4\ln x$. Donc
$$\dfrac{\ln(x^4)}{\ln x}=\dfrac{4\ln x}{\ln x}=4.$$

**Étape 2 — Passer à la limite.**
La fonction est constante égale à $4$ pour $x>1$. Sa limite quand $x\to+\infty$ est donc $4$.

**Étape 3 — Vérifier.**
Pour $x=e$, on obtient $\dfrac{\ln(e^4)}{\ln e}=\dfrac{4}{1}=4$. Le résultat est cohérent pour toute valeur de $x>1$.

> **Conclusion.** La limite vaut $\boxed{4}$.`,
    r`**Étape 1 — Se ramener à une limite connue.**
Posons $t=-x$. Quand $x\to-\infty$, $t\to+\infty$ et $e^x=e^{-t}$. Alors
$$x^3e^x=(-t)^3e^{-t}=-t^3e^{-t}=-\dfrac{t^3}{e^t}.$$

**Étape 2 — Appliquer la croissance comparée.**
On sait que $\lim_{t\to+\infty}\dfrac{e^t}{t^3}=+\infty$. Son inverse $\dfrac{t^3}{e^t}$ tend donc vers $0$. En multipliant par $-1$, on obtient $\lim_{x\to-\infty}x^3e^x=0$.

**Étape 3 — Conclure.**
La limite existe bien et vaut $0$. La réponse est donc affirmative.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to-\infty}x^3e^x=0$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout entier $n\geq1$, la croissance comparée donne $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$ : A est vraie. De même, $\lim_{x\to+\infty}\dfrac{e^x}{x^3}=+\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Le quotient $\dfrac{x^3}{e^x}$ est l'inverse de $\dfrac{e^x}{x^3}$, qui tend vers $+\infty$. Son inverse tend donc vers $0$ : C est vraie.

**Étape 3 — Réfuter D.**
Quand $x\to-\infty$, la limite de $x^2e^x$ est $0$, comme le montre le changement de variable $t=-x$ : $x^2e^x=t^2e^{-t}=\dfrac{t^2}{e^t}\to0$. La proposition D annonce $+\infty$ : elle est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$. », la proposition B : « $\lim_{x\to+\infty}\dfrac{e^x}{x^3}=+\infty$. » et la proposition C : « $\lim_{x\to+\infty}\dfrac{x^3}{e^x}=0$. ».`,
    r`**Étape 1 — Reconnaître l'inverse d'une limite connue.**
On sait que, pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$. Ici $n=5$, donc $\dfrac{e^x}{x^5}\to+\infty$.

**Étape 2 — Passer à l'inverse.**
Le quotient $\dfrac{x^5}{e^x}$ est l'inverse de $\dfrac{e^x}{x^5}$, qui est positif et tend vers $+\infty$. L'inverse tend donc vers $0$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $+\infty$, ni $5$, ni $1$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Tester les premiers entiers.**
On cherche le plus petit entier $x\geq1$ tel que $\dfrac{e^x}{x}>10$. Pour $x=1$, $\dfrac{e}{1}\approx2{,}72<10$. Pour $x=2$, $\dfrac{e^2}{2}\approx\dfrac{7{,}39}{2}\approx3{,}69<10$. Pour $x=3$, $\dfrac{e^3}{3}\approx\dfrac{20{,}09}{3}\approx6{,}70<10$.

**Étape 2 — Tester l'entier suivant.**
Pour $x=4$, on obtient $\dfrac{e^4}{4}\approx\dfrac{54{,}60}{4}\approx13{,}65>10$. L'entier $4$ convient.

**Étape 3 — Conclure.**
Les entiers $1$, $2$ et $3$ ne conviennent pas, et $4$ convient : la plus petite valeur entière cherchée est donc $4$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{4}$.`,
    r`**Étape 1 — Identifier une forme indéterminée.**
Quand $x\to+\infty$, le numérateur $x^4$ tend vers $+\infty$ et le dénominateur $e^x$ tend aussi vers $+\infty$. Le quotient se présente donc sous la forme indéterminée $\dfrac{+\infty}{+\infty}$.

**Étape 2 — Appliquer la croissance comparée.**
Pour tout entier $n\geq1$, on sait que $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$. Pour $n=4$, le quotient $\dfrac{e^x}{x^4}$ tend vers $+\infty$ en restant positif. Son inverse $\dfrac{x^4}{e^x}$ tend donc vers $0$.

**Étape 3 — Conclure.**
La limite existe et vaut $0$. La réponse à la question posée est donc affirmative.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to+\infty}\dfrac{x^4}{e^x}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
La limite $\lim_{x\to0^+}x\ln x=0$ est une croissance comparée de référence : A est vraie. Pour $n=2$, la croissance comparée donne $\lim_{x\to+\infty}\dfrac{\ln x}{x^2}=0$ : B est vraie.

**Étape 2 — Vérifier C.**
Quand $x\to-\infty$, posons $t=-x$, de sorte que $t\to+\infty$. Alors $x^4e^x=t^4e^{-t}=\dfrac{t^4}{e^t}$. Or $\dfrac{e^t}{t^4}\to+\infty$, donc $\dfrac{t^4}{e^t}\to0$ et $x^4e^x\to0$ : C est vraie.

**Étape 3 — Réfuter D.**
La proposition D annonce $\lim_{x\to+\infty}\dfrac{e^x}{x^4}=0$, alors que cette limite vaut $+\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^+}x\ln x=0$ », la proposition B : « $\lim_{x\to+\infty}\dfrac{\ln x}{x^2}=0$ » et la proposition C : « $\lim_{x\to-\infty}x^4e^x=0$ ».`,
    r`**Étape 1 — Passer à l'inverse.**
Pour $x>1$, on a $\ln x>0$, donc $\dfrac{x}{\ln x}$ est l'inverse de $\dfrac{\ln x}{x}$, qui est strictement positif.

**Étape 2 — Utiliser la limite de référence.**
La croissance comparée donne $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ par valeurs positives. L'inverse d'une quantité positive qui tend vers $0$ tend vers $+\infty$. Ainsi $\lim_{x\to+\infty}\dfrac{x}{\ln x}=+\infty$.

**Étape 3 — Éliminer les autres propositions.**
Le quotient devient arbitrairement grand : il ne tend ni vers $0$, ni vers $1$, ni vers $-\infty$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Encadrer les valeurs utiles.**
On sait que $\ln 35\approx3{,}555$ et $\ln 36=\ln(6^2)=2\ln6\approx3{,}584$. Calculons les quotients : $\dfrac{\ln 35}{35}\approx\dfrac{3{,}555}{35}\approx0{,}1016$ et $\dfrac{\ln 36}{36}\approx\dfrac{3{,}584}{36}\approx0{,}0995$.

**Étape 2 — Comparer au seuil.**
Pour $x=35$, le quotient est strictement supérieur à $0{,}1$. Pour $x=36$, il est strictement inférieur à $0{,}1$. L'entier $36$ convient donc.

**Étape 3 — Justifier le caractère minimal.**
La fonction $x\mapsto\dfrac{\ln x}{x}$ est décroissante pour $x>e$ : les entiers de $2$ à $35$ donnent tous un quotient supérieur ou égal à celui de $35$, donc supérieur à $0{,}1$. Le plus petit entier cherché est $36$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{36}$.`,
    r`**Étape 1 — Traiter le cas n = 1.**
Pour $n=1$, la limite $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ est une croissance comparée de référence.

**Étape 2 — Traiter le cas n supérieur ou égal à 2.**
Pour $n\geq2$, on factorise : $\dfrac{\ln x}{x^n}=\dfrac{\ln x}{x}\times\dfrac{1}{x^{n-1}}$. Le premier facteur tend vers $0$ et le second vers $0$ puisque $n-1\geq1$. Le produit tend donc vers $0$.

**Étape 3 — Conclure pour tout n.**
Dans tous les cas, $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$. La propriété est vraie pour tout entier $n\geq1$.

> **Conclusion.** La réponse est « oui » : pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
Le quotient $\dfrac{x^2}{e^x}$ est l'inverse de $\dfrac{e^x}{x^2}$, qui tend vers $+\infty$ et reste positif : sa limite est donc $0$. A est vraie. Pour $x\to-\infty$, posons $t=-x$, alors $xe^x=-t e^{-t}=-\dfrac{t}{e^t}$ et $\dfrac{t}{e^t}\to0$, donc $xe^x\to0$. B est vraie.

**Étape 2 — Vérifier C.**
La limite $\lim_{x\to0^+}x\ln x=0$ est une croissance comparée de référence. C est vraie.

**Étape 3 — Réfuter D.**
La proposition D annonce $\lim_{x\to+\infty}\dfrac{e^x}{x^2}=0$, alors que cette limite vaut $+\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\dfrac{x^2}{e^x}=0$ », la proposition B : « $\lim_{x\to-\infty}xe^x=0$ » et la proposition C : « $\lim_{x\to0^+}x\ln x=0$ ».`,
    r`**Étape 1 — Reconnaître la croissance comparée.**
Pour tout entier $n\geq1$, on sait que $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$. En prenant $n=5$, on obtient directement $\lim_{x\to+\infty}\dfrac{e^x}{x^5}=+\infty$.

**Étape 2 — Interpréter.**
L'exponentielle croît plus vite que n'importe quelle puissance de $x$ : le quotient devient arbitrairement grand quand $x\to+\infty$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $0$, ni $1$, ni $5$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Tester les entiers proches du seuil.**
On cherche le plus petit entier $x\geq1$ tel que $\dfrac{e^x}{x^2}>100$. Pour $x=8$, on a $\dfrac{e^8}{8^2}\approx\dfrac{2980{,}96}{64}\approx46{,}58<100$. Pour $x=9$, on a $\dfrac{e^9}{81}\approx\dfrac{8103{,}08}{81}\approx100{,}04>100$.

**Étape 2 — Vérifier la croissance.**
Le quotient $\dfrac{e^x}{x^2}$ est croissant pour $x\geq2$. Ainsi, tous les entiers de $1$ à $8$ donnent un quotient inférieur ou égal à $46{,}58$, donc inférieur à $100$.

**Étape 3 — Conclure.**
L'entier $9$ est le premier pour lequel le quotient dépasse $100$. La plus petite valeur entière cherchée est donc $9$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{9}$.`,
    r`**Étape 1 — Étudier les facteurs.**
Quand $x\to+\infty$, on a $x^2\to+\infty$ et $e^x\to+\infty$. Le produit de deux quantités qui tendent vers $+\infty$ tend lui aussi vers $+\infty$.

**Étape 2 — Rédiger avec les opérations sur les limites.**
La règle du produit pour les limites infinies donne $\lim_{x\to+\infty}x^2e^x=+\infty$. Il n'y a aucune forme indéterminée ici.

**Étape 3 — Comparer à la limite proposée.**
La limite de $x^2e^x$ en $+\infty$ n'est pas $0$, mais $+\infty$. En revanche, c'est en $-\infty$ que $x^2e^x$ tend vers $0$. La réponse à la question posée est donc négative.

> **Conclusion.** La réponse est « non » : $\lim_{x\to+\infty}x^2e^x=+\infty$ et non $0$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout entier $n\geq1$ et $x\to-\infty$, posons $t=-x\to+\infty$. Alors $x^ne^x=(-1)^nt^n e^{-t}$, dont la valeur absolue est $\dfrac{t^n}{e^t}\to0$ par croissance comparée. Donc $x^ne^x\to0$ : A est vraie. La limite $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$ est une limite de référence : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout entier $n\geq1$, $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$. Pour $n=2$, on obtient $\lim_{x\to+\infty}\dfrac{e^x}{x^2}=+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
En $0^+$, la limite de $x\ln x$ vaut $0$ et non $+\infty$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\geq1$, $\lim_{x\to-\infty}x^ne^x=0$. », la proposition B : « $\lim_{x\to+\infty}\dfrac{\ln x}{x}=0$. » et la proposition C : « $\lim_{x\to+\infty}\dfrac{e^x}{x^2}=+\infty$. ».`,
  ],
  "tle-continuite-p11-s6": [
    r`**Étape 1 — Calculer la limite en plus l'infini.**
Quand $x\to+\infty$, on a $\dfrac{1}{x}\to0$. Par somme des limites, $\lim_{x\to+\infty}\left(2+\dfrac{1}{x}\right)=2+0=2$.

**Étape 2 — Appliquer la définition de l'asymptote horizontale.**
Si $\lim_{x\to+\infty}f(x)=L$, la droite d'équation $y=L$ est asymptote horizontale à la courbe de $f$ en $+\infty$. Ici $L=2$, donc l'asymptote est $y=2$.

**Étape 3 — Éliminer les autres propositions.**
Les droites $x=0$ et $x=2$ sont verticales et ne peuvent pas être des asymptotes horizontales. La droite $y=0$ ne convient pas car la limite vaut $2$ et non $0$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $y=2$ ».`,
    r`**Étape 1 — Calculer la limite.**
Quand $x\to+\infty$, $x^2\to+\infty$, donc $\dfrac{1}{x^2}\to0$. Ainsi $\lim_{x\to+\infty}\left(3+\dfrac{1}{x^2}\right)=3+0=3$.

**Étape 2 — Identifier l'asymptote.**
La limite finie $L=3$ en $+\infty$ signifie que la droite d'équation $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.

**Étape 3 — Conclure.**
On a donc $L=3$. La courbe se rapproche de la droite $y=3$ lorsque $x$ devient grand.

> **Conclusion.** La valeur demandée est $L=\boxed{3}$.`,
    r`**Étape 1 — Étudier le dénominateur.**
Quand $x$ tend vers $4$, on a $x-4\to0$. Le numérateur vaut constamment $1$, qui ne s'annule pas. La fonction n'est pas définie en $4$.

**Étape 2 — Calculer les limites latérales.**
Si $x\to4^+$, alors $x-4>0$ et tend vers $0$, donc $\dfrac{1}{x-4}\to+\infty$. Si $x\to4^-$, alors $x-4<0$ et tend vers $0$, donc $\dfrac{1}{x-4}\to-\infty$.

**Étape 3 — Conclure.**
La limite étant infinie d'un côté au moins en $4$, la droite d'équation $x=4$ est bien une asymptote verticale à la courbe de $f$.

> **Conclusion.** La réponse est « oui » : $\lim_{x\to4^+}\dfrac{1}{x-4}=+\infty$, donc $x=4$ est une asymptote verticale.`,
    r`**Étape 1 — Vérifier A et B.**
Si $\lim_{x\to+\infty}f(x)=5$, la définition de l'asymptote horizontale donne la droite $y=5$ : A est vraie. De même, une limite infinie à gauche ou à droite en $a$ donne l'asymptote verticale $x=a$ : B est vraie.

**Étape 2 — Réfuter C.**
Une courbe peut avoir deux asymptotes horizontales différentes, l'une en $+\infty$ et l'autre en $-\infty$. Par exemple, $f(x)=\dfrac{x}{|x|+1}$ tend vers $1$ en $+\infty$ et vers $-1$ en $-\infty$. C est fausse.

**Étape 3 — Réfuter D.**
Une asymptote verticale est parallèle à l'axe des ordonnées : son équation est $x=a$ et non $y=a$. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to+\infty}f(x)=5$, la droite $y=5$ est asymptote horizontale à la courbe de $f$ en $+\infty$. » et la proposition B : « Si $\lim_{x\to2^+}f(x)=+\infty$, la droite $x=2$ est asymptote verticale à la courbe de $f$. ».`,
    r`**Étape 1 — Factoriser par x.**
Pour $x\neq1$, on peut écrire $f(x)=\dfrac{2x+1}{x-1}=\dfrac{x\left(2+\dfrac{1}{x}\right)}{x\left(1-\dfrac{1}{x}\right)}=\dfrac{2+\dfrac{1}{x}}{1-\dfrac{1}{x}}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac{1}{x}\to0$. Le quotient tend donc vers $\dfrac{2+0}{1-0}=2$. La droite $y=2$ est asymptote horizontale en $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
La limite n'est ni $0$ ni $1$. La droite $x=1$ est verticale et correspond au pôle du dénominateur, pas à une asymptote horizontale. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $y=2$ ».`,
    r`**Étape 1 — Repérer le pôle.**
Le dénominateur $x+3$ s'annule pour $x=-3$. En ce point, le numérateur vaut $1$, donc la fonction n'est pas définie et le quotient n'a pas de limite finie.

**Étape 2 — Calculer les limites latérales.**
Quand $x\to-3^+$, $x+3\to0^+$, donc $\dfrac{1}{x+3}\to+\infty$. Quand $x\to-3^-$, $x+3\to0^-$, donc $\dfrac{1}{x+3}\to-\infty$.

**Étape 3 — Éliminer les autres propositions.**
La droite $y=-3$ est horizontale, donc elle ne peut pas être l'asymptote verticale. Les droites $x=3$ et $x=1$ ne correspondent pas au pôle. L'asymptote verticale est $x=-3$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x=-3$ ».`,
    r`**Étape 1 — Calculer la différence avec la droite.**
Pour $x\neq0$, on a $f(x)-(2x+5)=\left(2x+5+\dfrac{1}{x}\right)-(2x+5)=\dfrac{1}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\dfrac{1}{x}\to0$. Ainsi $\lim_{x\to+\infty}\bigl(f(x)-(2x+5)\bigr)=0$, ce qui prouve que la droite $y=2x+5$ est asymptote oblique à la courbe de $f$ en $+\infty$.

**Étape 3 — Identifier b.**
En comparant $y=2x+5$ à la forme $y=2x+b$, on lit $b=5$. La pente $a=2$ est non nulle, donc l'asymptote est bien oblique.

> **Conclusion.** La valeur demandée est $b=\boxed{5}$.`,
    r`**Étape 1 — Rappeler la condition d'une asymptote oblique.**
La droite $y=ax+b$ est asymptote oblique en $+\infty$ si $\lim_{x\to+\infty}\bigl(f(x)-(ax+b)\bigr)=0$ avec $a\neq0$. Une condition nécessaire est alors que $\lim_{x\to+\infty}\dfrac{f(x)}{x}=a$ soit un réel fini.

**Étape 2 — Appliquer à la fonction carré.**
Pour $f(x)=x^2$, on a $\dfrac{f(x)}{x}=x$, qui tend vers $+\infty$ quand $x\to+\infty$. Il n'existe donc aucun réel $a$ pouvant être la pente d'une asymptote oblique.

**Étape 3 — Conclure.**
Plus directement, $x^2-(ax+b)\to+\infty$ pour tout couple de réels $a$ et $b$. La parabole n'admet donc pas d'asymptote oblique en $+\infty$.

> **Conclusion.** La réponse est « non » : $\dfrac{x^2}{x}=x\to+\infty$, donc la courbe de $f(x)=x^2$ n'admet pas d'asymptote oblique.`,
    r`**Étape 1 — Vérifier A et B.**
Quand $x\to+\infty$, $\dfrac{1}{x}\to0$ : la droite $y=0$ est asymptote horizontale à la courbe de la fonction A. De même, $x+1\to+\infty$ donc $\dfrac{2}{x+1}\to0$ : B est vraie.

**Étape 2 — Vérifier C.**
On a $e^{-x}=\dfrac{1}{e^x}$. Or $e^x\to+\infty$ quand $x\to+\infty$, donc son inverse tend vers $0$. La fonction C admet bien $y=0$ pour asymptote horizontale.

**Étape 3 — Réfuter D.**
La fonction logarithme tend vers $+\infty$ en $+\infty$ et non vers $0$. Elle n'a donc pas pour asymptote horizontale la droite $y=0$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=\dfrac{1}{x}$ », la proposition B : « $f(x)=\dfrac{2}{x+1}$ » et la proposition C : « $f(x)=e^{-x}$ ».`,
    r`**Étape 1 — Repérer le pôle.**
Le dénominateur $x-2$ s'annule pour $x=2$. Le numérateur vaut alors $2+1=3\neq0$, donc la fonction n'est pas définie en $2$ et le quotient ne peut pas avoir de limite finie en ce point.

**Étape 2 — Calculer les limites latérales.**
Quand $x\to2^+$, $x-2\to0^+$ et le numérateur tend vers $3>0$, donc $f(x)\to+\infty$. Quand $x\to2^-$, le dénominateur tend vers $0^-$, donc $f(x)\to-\infty$.

**Étape 3 — Conclure.**
La droite d'équation $x=2$ est donc une asymptote verticale à la courbe de $f$. On lit $a=2$.

> **Conclusion.** La valeur demandée est $a=\boxed{2}$.`,
    r`**Étape 1 — Calculer la différence avec la droite.**
Pour $x\neq0$, on a $f(x)-(3x-1)=\left(3x-1+\dfrac{1}{x}\right)-(3x-1)=\dfrac{1}{x}$. Quand $x\to+\infty$, cette différence tend vers $0$.

**Étape 2 — Vérifier la pente.**
La droite $y=3x-1$ a pour pente $a=3$, qui est non nulle. C'est donc bien une asymptote oblique à la courbe de $f$ en $+\infty$, et non une asymptote horizontale.

**Étape 3 — Éliminer les autres propositions.**
Les droites $y=3x+1$ et $y=3x$ ne conviennent pas, car les différences avec $f(x)$ valent respectivement $\dfrac{1}{x}-2$ et $\dfrac{1}{x}-1$, qui ne tendent pas vers $0$. La droite $y=x-1$ a une pente différente de $3$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $y=3x-1$ ».`,
    r`**Étape 1 — Effectuer la division.**
On vérifie l'identité $(x-1)(2x+5)+6=2x^2+3x-5+6=2x^2+3x+1$. Ainsi, pour $x\neq1$, $f(x)=2x+5+\dfrac{6}{x-1}$.

**Étape 2 — Identifier l'asymptote oblique.**
Quand $x\to+\infty$, $\dfrac{6}{x-1}\to0$. Donc $f(x)-(2x+5)\to0$ : la droite $y=2x+5$ est asymptote oblique à la courbe de $f$ en $+\infty$. On lit $a=2$ et $b=5$.

**Étape 3 — Calculer la somme.**
On obtient $a+b=2+5=7$. La pente $a=2$ est non nulle, ce qui confirme qu'il s'agit d'une asymptote oblique.

> **Conclusion.** La valeur demandée est $a+b=\boxed{7}$.`,
    r`**Étape 1 — Calculer la différence avec la droite.**
Pour $x\neq0$, on a $f(x)-(x+1)=\left(x+1+\dfrac{1}{x}\right)-(x+1)=\dfrac{1}{x}$. Quand $x\to+\infty$, $\dfrac{1}{x}$ tend vers $0$.

**Étape 2 — Vérifier la condition d'obliquité.**
La droite $y=x+1$ a pour coefficient directeur $a=1\neq0$. Sa différence avec $f(x)$ tend vers $0$ en $+\infty$, donc elle est bien une asymptote oblique à la courbe de $f$.

**Étape 3 — Conclure.**
La courbe se rapproche de la droite $y=x+1$ lorsque $x$ devient grand. La réponse à la question posée est affirmative.

> **Conclusion.** La réponse est « oui » : $f(x)-(x+1)=\dfrac{1}{x}\to0$, donc $y=x+1$ est une asymptote oblique en $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
Une limite finie égale à $3$ en $+\infty$ donne l'asymptote horizontale $y=3$ : A est vraie. Une limite égale à $-\infty$ à gauche de $a$ donne l'asymptote verticale $x=a$ : B est vraie.

**Étape 2 — Vérifier C.**
La différence $f(x)-(2x-1)$ tend vers $0$ en $+\infty$ et le coefficient $2$ est non nul : la droite $y=2x-1$ est bien une asymptote oblique à la courbe de $f$ en $+\infty$. C est vraie.

**Étape 3 — Réfuter D.**
La limite $\lim_{x\to+\infty}\bigl(f(x)-ax\bigr)$ sert à calculer l'ordonnée à l'origine $b$, pas le coefficient $a$. Pour obtenir $a$, on calcule $\lim_{x\to+\infty}\dfrac{f(x)}{x}$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lim_{x\to+\infty}f(x)=3$, la droite $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$. », la proposition B : « Si $\lim_{x\to a^-}f(x)=-\infty$, la droite $x=a$ est asymptote verticale à la courbe de $f$. » et la proposition C : « Si $\lim_{x\to+\infty}\bigl(f(x)-(2x-1)\bigr)=0$, la droite $y=2x-1$ est asymptote oblique à la courbe de $f$ en $+\infty$. ».`,
    r`**Étape 1 — Calculer la position relative.**
Pour $x>0$, on a $f(x)-2=\left(2-\dfrac{1}{x}\right)-2=-\dfrac{1}{x}$. Comme $x>0$, ce nombre est strictement négatif.

**Étape 2 — Interpréter le signe.**
La différence $f(x)-2$ est négative, donc $f(x)<2$ pour tout $x>0$. La courbe de $f$ est située en dessous de son asymptote horizontale $y=2$ sur $]0\,;\,+\infty[$.

**Étape 3 — Répondre à la question.**
La question demande si la courbe est au-dessus de l'asymptote. C'est le contraire : elle est en dessous. La réponse est donc négative.

> **Conclusion.** La réponse est « non » : pour $x>0$, $f(x)-2=-\dfrac{1}{x}<0$, donc la courbe de $f$ est en dessous de son asymptote $y=2$.`,
    r`**Étape 1 — Calculer la pente de l'asymptote.**
Quand $x\to+\infty$, on a $\dfrac{f(x)}{x}=\dfrac{\sqrt{x^2+x}}{x}=\sqrt{1+\dfrac{1}{x}}$, car $x>0$. Cette quantité tend vers $1$. La pente éventuelle est donc $a=1$.

**Étape 2 — Calculer l'ordonnée à l'origine.**
On étudie $f(x)-x$. En multipliant par l'expression conjuguée, $f(x)-x=\dfrac{x}{\sqrt{x^2+x}+x}=\dfrac{1}{\sqrt{1+\dfrac{1}{x}}+1}$. Cette quantité tend vers $\dfrac{1}{2}$.

**Étape 3 — Conclure.**
Ainsi $f(x)-(x+\dfrac{1}{2})\to0$ en $+\infty$. La droite $y=x+\dfrac{1}{2}$ est l'asymptote oblique à la courbe de $f$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $y=x+\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Effectuer la division.**
On vérifie que $(x-1)(2x+2)+3=2x^2-2+3=2x^2+1$. Ainsi, pour $x\neq1$, $f(x)=2x+2+\dfrac{3}{x-1}$.

**Étape 2 — Identifier les coefficients.**
Quand $x\to+\infty$, $\dfrac{3}{x-1}\to0$, donc $f(x)-(2x+2)\to0$. La droite $y=2x+2$ est asymptote oblique à la courbe de $f$ en $+\infty$. On lit $a=2$ et $b=2$.

**Étape 3 — Calculer la somme.**
On obtient $a+b=2+2=4$. La pente $a=2$ est non nulle, donc l'asymptote est bien oblique.

> **Conclusion.** La valeur demandée est $a+b=\boxed{4}$.`,
    r`**Étape 1 — Calculer la différence avec la droite.**
Pour $x>0$, on multiplie par l'expression conjuguée : $f(x)-x=\sqrt{x^2+1}-x=\dfrac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\dfrac{1}{\sqrt{x^2+1}+x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\sqrt{x^2+1}\to+\infty$ et $x\to+\infty$, donc le dénominateur tend vers $+\infty$. Son inverse tend vers $0$. Ainsi $f(x)-x\to0$ en $+\infty$.

**Étape 3 — Conclure.**
La droite $y=x$ a pour pente $1\neq0$ et la différence avec $f(x)$ tend vers $0$ : c'est bien une asymptote oblique à la courbe de $f$ en $+\infty$.

> **Conclusion.** La réponse est « oui » : $\sqrt{x^2+1}-x=\dfrac{1}{\sqrt{x^2+1}+x}\to0$, donc $y=x$ est une asymptote oblique en $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $x>0$, $f(x)-(2x+1)=\dfrac{1}{x}>0$ : la courbe est au-dessus de la droite $y=2x+1$, et la différence tend vers $0$, donc cette droite est une asymptote oblique. A est vraie. Si $f(x)-3\to0$ en $+\infty$, alors $\lim f=3$ et $y=3$ est asymptote horizontale : B est vraie.

**Étape 2 — Vérifier C.**
Quand $x\to+\infty$ ou $x\to-\infty$, on a $\dfrac{1}{x}\to0$. La droite $y=0$, qui est l'axe des abscisses, est donc asymptote horizontale à la courbe de $f(x)=\dfrac{1}{x}$ des deux côtés. C est vraie.

**Étape 3 — Réfuter D.**
La droite $x=0$ est l'axe des ordonnées : c'est une asymptote verticale pour la courbe de $f(x)=\dfrac{1}{x}$, et non une asymptote oblique. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si pour tout $x>0$, $f(x)-(2x+1)=\dfrac{1}{x}$, alors la courbe de $f$ est au-dessus de son asymptote $y=2x+1$ pour $x>0$. », la proposition B : « Si $\lim_{x\to+\infty}\bigl(f(x)-3\bigr)=0$, alors la droite $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$. » et la proposition C : « La courbe de $f(x)=\dfrac{1}{x}$ admet l'axe des abscisses comme asymptote horizontale en $+\infty$ et en $-\infty$. ».`,
    r`**Étape 1 — Étudier les fonctions A et C.**
Pour A, $f(x)-x=\dfrac{1}{x}\to0$ en $+\infty$ : la droite $y=x$ est asymptote oblique. Pour C, on a déjà vu que $\sqrt{x^2+1}-x=\dfrac{1}{\sqrt{x^2+1}+x}\to0$ : la droite $y=x$ est aussi asymptote oblique.

**Étape 2 — Réfuter B.**
Pour $f(x)=x+\sqrt{x}$, on a $\dfrac{f(x)}{x}=1+\dfrac{1}{\sqrt{x}}\to1$, donc la pente éventuelle est $a=1$. Mais $f(x)-x=\sqrt{x}\to+\infty$, qui n'est pas un réel fini : il n'existe pas de $b$ tel que $f(x)-(x+b)\to0$. B est fausse.

**Étape 3 — Vérifier D et conclure.**
Pour $f(x)=\dfrac{x^2+2}{x-1}$, on écrit $f(x)=x+1+\dfrac{3}{x-1}$, donc $f(x)-(x+1)\to0$ en $+\infty$ : la droite $y=x+1$ est asymptote oblique. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x+\dfrac{1}{x}$ », la proposition C : « $f(x)=\sqrt{x^2+1}$ » et la proposition D : « $f(x)=\dfrac{x^2+2}{x-1}$ ».`,
  ],
};
