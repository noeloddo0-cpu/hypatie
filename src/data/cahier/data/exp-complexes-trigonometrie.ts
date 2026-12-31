import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-complexes-trigonometrie (Nombres complexes : trigonométrie et racines $n$-ièmes). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-complexes-geometrie-p1-s0": [
    { title: r`Cosinus d'un argument`, prompt: r`Soit $z=a+ib\neq0$ et $\theta$ un argument de $z$. Quelle est la valeur de $\cos\theta$ ?`, type: "qcm", options: [r`$\dfrac{a}{\sqrt{a^2+b^2}}$`, r`$\dfrac{b}{\sqrt{a^2+b^2}}$`, r`$\sqrt{a^2+b^2}$`, r`$\dfrac{a}{a^2+b^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module d'un complexe`, prompt: r`Dans le plan complexe, on donne $z=3+4i$. Quelle est la valeur de $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Positivité du module`, prompt: r`Pour tout complexe $z\neq0$, a-t-on $|z|>0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Définition de l'argument`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'argument d'un complexe $z=a+ib\neq0$, sont vraies ?`, type: "multi", options: [r`Pour $\theta$ un argument de $z$, on a $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$.`, r`Le point de coordonnées $\left(\dfrac{a}{|z|}\,;\,\dfrac{b}{|z|}\right)$ appartient au cercle trigonométrique.`, r`Un argument de $z$ est défini modulo $2\pi$.`, r`Le nombre $z$ s'écrit $z=|z|(\cos\theta-i\sin\theta)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Forme trigonométrique d'un complexe`, prompt: r`Soit $z$ un complexe non nul et $\theta$ un argument de $z$. Quelle est la forme trigonométrique de $z$ ?`, type: "qcm", options: [r`$z=|z|(\cos\theta-i\sin\theta)$`, r`$z=\cos\theta+i\sin\theta$`, r`$z=|z|(\cos\theta+i\sin\theta)$ avec $|z|>0$`, r`$z=|z|(\sin\theta+i\cos\theta)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quadrant d'un point du plan complexe`, prompt: r`Dans le plan complexe, dans quel quadrant se situe le point d'affixe $z=-1+i\sqrt3$ ?`, type: "qcm", options: [r`Le premier quadrant`, r`Le deuxième quadrant`, r`Le troisième quadrant`, r`Le quatrième quadrant`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module d'un complexe du deuxième quadrant`, prompt: r`Dans le plan complexe, on donne $z=-1+i\sqrt3$. Quelle est la valeur de $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Argument d'un réel positif`, prompt: r`Le complexe $z=2$ a-t-il pour argument $\dfrac{\pi}{2}$ modulo $2\pi$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de l'argument et du module`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'argument et le module, sont vraies ?`, type: "multi", options: [r`Si $z\neq0$ et $\theta$ est un argument de $z$, alors $z=|z|(\cos\theta+i\sin\theta)$.`, r`Un complexe non nul possède un unique argument.`, r`L'unique argument appartenant à $]-\pi\,;\,\pi]$ est appelé argument principal.`, r`Pour $z=a+ib\neq0$, on a $|z|^2=a^2+b^2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Module d'un complexe à racine`, prompt: r`Dans le plan complexe, on donne $z=2-2i\sqrt3$. Quelle est la valeur de $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Cosinus d'un argument pour un complexe donné`, prompt: r`Soit $z=-2+2i$ et $\theta$ un argument de $z$. Quelle est la valeur de $\cos\theta$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt2}{2}$`, r`$-\dfrac12$`, r`$\dfrac12$`, r`$-\dfrac{\sqrt2}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Carré du module d'un complexe`, prompt: r`Pour $z=-3-i\sqrt3$, quelle est la valeur de $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Argument principal d'un complexe du troisième quadrant`, prompt: r`Le complexe $z=-1-i\sqrt3$ a-t-il pour argument principal $-\dfrac{2\pi}{3}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Module d'un complexe du quatrième quadrant`, prompt: r`Dans le plan complexe, on donne $z=5-12i$. Quelle est la valeur de $|z|$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Point du cercle trigonométrique et argument`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'argument d'un complexe non nul, sont vraies ?`, type: "multi", options: [r`Si $z\neq0$, le point de coordonnées $\left(\dfrac{\operatorname{Re}(z)}{|z|}\,;\,\dfrac{\operatorname{Im}(z)}{|z|}\right)$ appartient au cercle trigonométrique.`, r`Pour $z=-1+i$, on a $\cos\theta=-\dfrac{\sqrt2}{2}$ et $\sin\theta=\dfrac{\sqrt2}{2}$ pour tout argument $\theta$.`, r`Le complexe $z=0$ possède l'argument principal $0$.`, r`Si $z=|z|(\cos\theta+i\sin\theta)$, alors $\theta\equiv\arg(z)\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Équation du cercle trigonométrique`, prompt: r`Soit $z=a+ib\neq0$. Le point de coordonnées $\left(\dfrac{a}{|z|}\,;\,\dfrac{b}{|z|}\right)$ vérifie laquelle des relations suivantes ?`, type: "qcm", options: [r`$x^2+y^2=1$`, r`$x^2+y^2=|z|$`, r`$x^2+y^2=|z|^2$`, r`$x+y=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument principal d'un imaginaire pur`, prompt: r`Le complexe $z=-2i$ a-t-il pour argument principal $\dfrac{\pi}{2}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Définition modulo deux pi`, prompt: r`Lesquelles des affirmations suivantes, portant sur la définition de l'argument, sont vraies ?`, type: "multi", options: [r`Pour $z=a+ib\neq0$, un argument $\theta$ de $z$ vérifie $\cos\theta=\dfrac{a}{\sqrt{a^2+b^2}}$ et $\sin\theta=\dfrac{b}{\sqrt{a^2+b^2}}$.`, r`Deux arguments d'un même complexe non nul peuvent différer de $\dfrac{\pi}{2}$.`, r`Si $z\neq0$, $\arg(z)$ est défini modulo $2\pi$.`, r`L'argument principal de $z=-1$ est $\pi$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Cosinus et sinus d'un argument`, prompt: r`Le complexe $z=3+4i$ a-t-il pour argument un réel $\theta$ tel que $\cos\theta=\dfrac35$ et $\sin\theta=\dfrac45$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur le théorème et la définition`, prompt: r`Lesquelles des affirmations suivantes, portant sur le module et l'argument d'un complexe, sont vraies ?`, type: "multi", options: [r`Tout complexe $z\neq0$ s'écrit $z=|z|(\cos\theta+i\sin\theta)$ où $\theta\equiv\arg(z)\pmod{2\pi}$.`, r`Pour $z\neq0$, on a $\cos(\arg z)=\dfrac{\operatorname{Re}(z)}{|z|}$.`, r`Le module de $z=a+ib$ vaut $\sqrt{a^2+b^2}$.`, r`L'argument principal d'un complexe non nul appartient à $[0\,;\,2\pi[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s1": [
    { title: r`Condition d'égalité de deux formes trigonométriques`, prompt: r`Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r>0$ et $r'>0$, quelle condition est nécessaire et suffisante ?`, type: "qcm", options: [r`$r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$`, r`$r=r'$ et $\theta=\theta'$ sans condition de modulo`, r`$r=-r'$ et $\theta\equiv\theta'\pmod{2\pi}$`, r`$r=r'$ et $\theta\equiv\theta'\pmod{\pi}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Lire le module dans une forme trigonométrique`, prompt: r`Dans l'écriture $z=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$, quelle est la valeur du module $r$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Ajouter deux pi à l'argument`, prompt: r`A-t-on $2(\cos\theta+i\sin\theta)=2\left(\cos(\theta+2\pi)+i\sin(\theta+2\pi)\right)$ pour tout réel $\theta$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Étapes de la preuve d'unicité`, prompt: r`Lesquelles des affirmations suivantes, intervenant dans l'unicité de la forme trigonométrique, sont vraies ?`, type: "multi", options: [r`Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$.`, r`Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$.`, r`Si $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$, alors $\theta=\theta'$.`, r`Si $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$, alors $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reconnaître deux écritures égales`, prompt: r`Laquelle des paires suivantes donne deux écritures trigonométriques du même nombre complexe ?`, type: "qcm", options: [r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $2\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)$`, r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $-2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$`, r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $2\left(\cos\frac{7\pi}{3}+i\sin\frac{7\pi}{3}\right)$`, r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $2\left(\cos\frac{4\pi}{3}+i\sin\frac{4\pi}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Module et argument d'une forme donnée`, prompt: r`Le complexe $z=3\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)$ a pour module et argument :`, type: "qcm", options: [r`module $3$ et argument $\frac{\pi}{5}+\pi$`, r`module $3$ et argument $\frac{\pi}{5}$ modulo $2\pi$`, r`module $\frac{\pi}{5}$ et argument $3$`, r`module $3$ et argument $\frac{\pi}{5}$ modulo $\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver r à partir du module`, prompt: r`Un complexe s'écrit $z=r\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$ avec $r>0$, et l'on sait que $|z|=5$. Quelle est la valeur de $r$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Unicité du couple module-argument`, prompt: r`Pour un complexe non nul, le couple $(r,\theta)$ avec $r>0$ et $\theta\in\mathbb{R}$ de sa forme trigonométrique est-il unique modulo $2\pi$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences de l'unicité`, prompt: r`Lesquelles des affirmations suivantes, liées à l'unicité de la forme trigonométrique, sont vraies ?`, type: "multi", options: [r`L'égalité des modules de deux formes trigonométriques égales donne $r=r'$.`, r`Un complexe non nul possède une seule forme trigonométrique avec $r>0$ et $\theta\in\mathbb{R}$.`, r`L'unicité de la forme algébrique permet d'affirmer que $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$.`, r`Deux réels $\theta$ et $\theta'$ vérifient $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ si et seulement si $\theta\equiv\theta'\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Déterminer un entier de congruence`, prompt: r`On écrit $\frac{17\pi}{4}=\frac{\pi}{4}+2k\pi$ avec $k\in\mathbb{Z}$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Représentation égale par ajout de deux pi`, prompt: r`Le complexe $z=2\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)$ est aussi égal à :`, type: "qcm", options: [r`$2\left(\cos0+i\sin0\right)$`, r`$2\left(\cos\pi+i\sin\pi\right)$`, r`$-2\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)$`, r`$2\left(\cos\frac{5\pi}{2}+i\sin\frac{5\pi}{2}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module d'un complexe à coefficient négatif`, prompt: r`Quel est le module du complexe $z=-2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Égalité avec des arguments opposés`, prompt: r`A-t-on $2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)=2\left(\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Congruence entre deux arguments égaux`, prompt: r`On donne $z=3\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $z'=3\left(\cos\frac{7\pi}{3}+i\sin\frac{7\pi}{3}\right)$. On a $z=z'$ et $\arg(z')=\arg(z)+2k\pi$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Équivalence de l'égalité des formes trigonométriques`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'égalité de deux formes trigonométriques, sont vraies ?`, type: "multi", options: [r`Deux formes trigonométriques égales ont le même module.`, r`Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$.`, r`L'égalité $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$ équivaut à $r=r'$ et $\theta\equiv\theta'\pmod{\pi}$.`, r`L'unicité de la forme trigonométrique permet de comparer deux écritures sans développer.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nature de l'unicité`, prompt: r`Pour un complexe non nul écrit $z=r(\cos\theta+i\sin\theta)$ avec $r>0$, le couple $(r,\theta)$ est unique :`, type: "qcm", options: [r`modulo $2\pi$ pour $\theta$`, r`exactement, sans aucune condition`, r`modulo $\pi$ pour $\theta$`, r`seulement lorsque $r=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalité de deux formes avec arguments opposés`, prompt: r`Les complexes $4\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)$ et $4\left(\cos\left(-\frac{\pi}{5}\right)+i\sin\left(-\frac{\pi}{5}\right)\right)$ sont-ils égaux ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Caractérisation de l'égalité`, prompt: r`Lesquelles des affirmations suivantes, caractérisant l'égalité de deux formes trigonométriques, sont vraies ?`, type: "multi", options: [r`Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$.`, r`Si deux formes trigonométriques sont égales, alors $\theta\equiv\theta'\pmod{2\pi}$.`, r`Deux nombres complexes de même module et d'arguments égaux modulo $2\pi$ sont égaux.`, r`Deux nombres complexes de même module sont toujours égaux.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Vérifier une congruence modulo deux pi`, prompt: r`Les réels $\theta=\frac{\pi}{4}$ et $\theta'=-\frac{7\pi}{4}$ vérifient-ils $\theta\equiv\theta'\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'unicité`, prompt: r`Lesquelles des affirmations suivantes, résumant l'unicité de la forme trigonométrique, sont vraies ?`, type: "multi", options: [r`La forme trigonométrique d'un complexe non nul est déterminée par son module et son argument modulo $2\pi$.`, r`L'argument principal d'un complexe non nul appartient à $[0\,;\,2\pi[$.`, r`Si $z=r(\cos\theta+i\sin\theta)$ avec $r>0$, alors $|z|=r$.`, r`Deux formes trigonométriques égales ont des arguments congrus modulo $2\pi$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s2": [
    { title: r`Pourquoi zéro n'a pas d'argument`, prompt: r`Pourquoi le nombre $0$ n'a-t-il pas d'argument ?`, type: "qcm", options: [r`Car $|0|=0$ et une forme trigonométrique exige un module strictement positif.`, r`Car le nombre $0$ n'a pas de partie imaginaire dans le plan complexe.`, r`Car l'équation $\cos\theta=0$ n'a aucune solution réelle.`, r`Car le cercle trigonométrique est de rayon $2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de zéro`, prompt: r`Quelle est la valeur du module $|0|$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Argument principal de zéro`, prompt: r`Le nombre $0$ possède-t-il l'argument principal $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Définition de l'argument et zéro`, prompt: r`Lesquelles des affirmations suivantes, concernant l'argument du nombre $0$, sont vraies ?`, type: "multi", options: [r`Le nombre $0$ n'a pas d'argument.`, r`On ne peut pas écrire $0=r(\cos\theta+i\sin\theta)$ avec $r>0$.`, r`Le nombre $0$ a pour argument $0$ modulo $2\pi$.`, r`Lorsque l'on parle de $\arg(z)$, on suppose $z\neq0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reconnaître le complexe sans argument`, prompt: r`Lequel des nombres complexes suivants n'a pas d'argument ?`, type: "qcm", options: [r`$1$`, r`$i$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument de zéro et module nul`, prompt: r`Que peut-on dire du nombre $0$ concernant les arguments ?`, type: "qcm", options: [r`$\arg(0)\equiv0\pmod{2\pi}$.`, r`$0$ n'a pas d'argument car son module vaut $0$.`, r`$0$ a pour module $1$.`, r`$|0|=0$ et $0$ possède l'argument principal $0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle d'un complexe nul`, prompt: r`On considère $z=(x-2)+i(y+1)$. Sachant que $z$ est égal à $0$, quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Argument de zéro modulo deux pi`, prompt: r`Le nombre $\arg(0)$ est-il défini modulo $2\pi$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Module nul et complexe nul`, prompt: r`Lesquelles des affirmations suivantes, portant sur le module et le nombre $0$, sont vraies ?`, type: "multi", options: [r`Pour tout complexe $z$, $|z|=0$ équivaut à $z=0$.`, r`Le nombre $0$ possède une infinité d'arguments modulo $2\pi$.`, r`Un complexe non nul a un module strictement positif.`, r`La forme trigonométrique $r(\cos\theta+i\sin\theta)$ avec $r>0$ ne peut pas représenter $0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Résoudre une équation complexe égale à zéro`, prompt: r`On considère $z=(x+2)+i(2x+4)$. Quelle valeur de $x$ rend $z$ égal à $0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Écriture sans signification`, prompt: r`Laquelle des écritures suivantes n'a pas de sens ?`, type: "qcm", options: [r`$\arg(1+i)$`, r`$\arg(i)$`, r`$\arg(-3)$`, r`$\arg(0)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des paramètres pour un complexe nul`, prompt: r`On considère $z=(x^2-4)+i(y-1)$ avec $x>0$. Quelles valeurs de $x$ et $y$ rendent $z=0$ ? Donner la valeur de la somme $x+y$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Forme trigonométrique de module strictement positif`, prompt: r`Peut-on écrire $0$ sous la forme $r(\cos\theta+i\sin\theta)$ avec $r>0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Somme de paramètres d'un complexe nul`, prompt: r`On considère $z=(a-1)+i(b+2)$ et l'on suppose $z=0$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Règles de calcul et complexes non nuls`, prompt: r`Lesquelles des affirmations suivantes, portant sur les règles de calcul des arguments, sont vraies ?`, type: "multi", options: [r`La formule $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ suppose $z\neq0$ et $z'\neq0$.`, r`Le quotient $z/z'$ n'a pas d'argument défini si $z'=0$.`, r`Le module de $0$ est $0$, donc $0$ ne peut pas avoir de forme trigonométrique avec $r>0$.`, r`On peut écrire $0=0(\cos\theta+i\sin\theta)$ avec $r=0$ pour définir $\arg(0)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de l'argument de zéro`, prompt: r`Que vaut $\arg(0)$ ?`, type: "qcm", options: [r`$\arg(0)$ n'existe pas.`, r`$\arg(0)\equiv0\pmod{2\pi}$`, r`$\arg(0)=\frac{\pi}{2}$`, r`$\arg(0)=\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Module nul dans une forme trigonométrique`, prompt: r`L'écriture $0(\cos\theta+i\sin\theta)$ définit-elle une forme trigonométrique de $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Argument principal et zéro`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'argument principal et le nombre $0$, sont vraies ?`, type: "multi", options: [r`Le nombre $0$ n'a pas d'argument principal.`, r`Si $z\neq0$, alors $|z|>0$ et $\arg(z)$ est défini.`, r`Le nombre $0$ admet deux arguments principaux.`, r`L'écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$ est réservée aux complexes non nuls.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Module nul et positivité`, prompt: r`Le module de $0$ permet-il de choisir $r=|0|>0$ dans une forme trigonométrique ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur le nombre zéro`, prompt: r`Lesquelles des affirmations suivantes, résumant le statut du nombre $0$ pour les arguments, sont vraies ?`, type: "multi", options: [r`$0$ n'a pas d'argument car aucune forme $r(\cos\theta+i\sin\theta)$ avec $r>0$ ne vaut $0$.`, r`On peut prolonger $\arg$ en $0$ en posant $\arg(0)=0$.`, r`Si $z\neq0$, son module est strictement positif.`, r`Les règles de calcul sur les arguments ne s'appliquent qu'à des complexes non nuls.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s3": [
    { title: r`Argument de i`, prompt: r`Quel est un argument de $z=i$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{2}$`, r`$0$`, r`$\pi$`, r`$-\frac{\pi}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Carré du module de un plus i`, prompt: r`Quelle est la valeur de $|1+i|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Argument de un`, prompt: r`A-t-on $\arg(1)\equiv0\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Arguments des nombres remarquables`, prompt: r`Lesquelles des affirmations suivantes, portant sur les arguments de $1$, $-1$, $i$ et $-i$, sont vraies ?`, type: "multi", options: [r`$\arg(1)\equiv0\pmod{2\pi}$.`, r`$\arg(-1)\equiv\pi\pmod{2\pi}$.`, r`$\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$.`, r`$\arg(i)\equiv\pi\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Forme trigonométrique de un plus i racine de trois`, prompt: r`Laquelle des écritures suivantes est la forme trigonométrique de $z=1+i\sqrt3$ ?`, type: "qcm", options: [r`$2\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)$`, r`$2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$`, r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$`, r`$2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Module de un plus i`, prompt: r`Quel est le module de $z=1+i$ ?`, type: "qcm", options: [r`$1$`, r`$\sqrt2$`, r`$2$`, r`$\frac{\sqrt2}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module de un plus i racine de trois`, prompt: r`Quel est le module de $z=1+i\sqrt3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Argument de un moins i`, prompt: r`A-t-on $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Modules et arguments de un plus ou moins i`, prompt: r`Lesquelles des affirmations suivantes, portant sur $1+i$, $1-i$ et $1+i\sqrt3$, sont vraies ?`, type: "multi", options: [r`$|1+i|=\sqrt2$.`, r`$\arg(1+i)\equiv-\frac{\pi}{4}\pmod{2\pi}$.`, r`$|1-i|=\sqrt2$ et $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$.`, r`$1+i\sqrt3=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Dénominateur de l'argument`, prompt: r`On a $\arg(1+i\sqrt3)\equiv\frac{\pi}{n}\pmod{2\pi}$ où $n$ est un entier strictement positif. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Forme trigonométrique de moins un plus i racine de trois`, prompt: r`Laquelle des écritures suivantes est la forme trigonométrique de $z=-1+i\sqrt3$ ?`, type: "qcm", options: [r`$2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$`, r`$2\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)$`, r`$2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right)$`, r`$2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus d'un argument de moins un plus i racine de trois`, prompt: r`Pour $z=-1+i\sqrt3$, quelle est la valeur de $\cos\theta$ où $\theta$ est un argument de $z$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Argument de moins un plus i racine de trois`, prompt: r`A-t-on $\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Module de moins un plus i racine de trois`, prompt: r`Quel est le module de $z=-1+i\sqrt3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Propriétés de moins un plus i racine de trois`, prompt: r`Lesquelles des affirmations suivantes, portant sur $-1+i\sqrt3$, $1+i\sqrt3$ et $1-i$, sont vraies ?`, type: "multi", options: [r`$|-1+i\sqrt3|=2$.`, r`$\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$.`, r`$\arg(1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$.`, r`$1-i=\sqrt2\left(\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Argument principal de moins i`, prompt: r`Quel est l'argument principal de $z=-i$ ?`, type: "qcm", options: [r`$-\frac{\pi}{2}$`, r`$\frac{\pi}{2}$`, r`$\pi$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument de moins un`, prompt: r`A-t-on $\arg(-1)\equiv\pi\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Arguments des quatre points cardinaux`, prompt: r`Lesquelles des affirmations suivantes, portant sur les arguments de $1$, $i$, $-1$ et $-i$, sont vraies ?`, type: "multi", options: [r`$\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$.`, r`$\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$.`, r`$\arg(-1)\equiv\pi\pmod{2\pi}$.`, r`$\arg(1)\equiv\pi\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Argument de moins un plus i racine de trois`, prompt: r`A-t-on $\arg(-1+i\sqrt3)\equiv\frac{\pi}{3}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse des valeurs remarquables`, prompt: r`Lesquelles des affirmations suivantes, portant sur les valeurs remarquables, sont vraies ?`, type: "multi", options: [r`$1+i=\sqrt2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$.`, r`$1-i$ a pour argument principal $\frac{\pi}{4}$.`, r`$|1+i\sqrt3|=2$.`, r`$-1+i\sqrt3$ a pour argument $\frac{2\pi}{3}$ modulo $2\pi$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s4": [
    { title: r`Première étape de la méthode`, prompt: r`Quelle est la première étape pour déterminer un argument de $z=a+ib\neq0$ ?`, type: "qcm", options: [r`Calculer le module $r=\sqrt{a^2+b^2}$.`, r`Calculer directement $\tan\theta$ sans regarder le quadrant.`, r`Remplacer $z$ par $0$ pour simplifier.`, r`Prendre $\theta=\pi$ pour tout complexe non nul.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Carré du module de moins un plus i`, prompt: r`Pour $z=-1+i$, quelle est la valeur de $|z|^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Argument principal de moins un plus i`, prompt: r`Le complexe $z=-1+i$ a-t-il pour argument principal $\frac{3\pi}{4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Étapes de la détermination d'un argument`, prompt: r`Lesquelles des affirmations suivantes, décrivant la méthode de détermination d'un argument, sont vraies ?`, type: "multi", options: [r`Pour déterminer un argument de $z=a+ib\neq0$, on calcule d'abord $r=\sqrt{a^2+b^2}$.`, r`On calcule ensuite $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$.`, r`Le signe de $a$ et celui de $b$ ne servent pas à choisir le quadrant.`, r`On choisit $\theta$ dans le quadrant donné par les signes de $a$ et de $b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Argument principal de moins un moins i racine de trois`, prompt: r`Quel est l'argument principal de $z=-1-i\sqrt3$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{2\pi}{3}$`, r`$-\frac{2\pi}{3}$`, r`$-\frac{\pi}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument principal de racine de trois plus i`, prompt: r`Quel est l'argument principal de $z=\sqrt3+i$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$\frac{5\pi}{6}$`, r`$-\frac{\pi}{6}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module de racine de trois plus i`, prompt: r`Quel est le module de $z=\sqrt3+i$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Argument principal de moins deux moins deux i`, prompt: r`Le complexe $z=-2-2i$ a-t-il pour argument principal $-\frac{3\pi}{4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Quadrant et signes des parties`, prompt: r`Lesquelles des affirmations suivantes, portant sur le choix du quadrant, sont vraies ?`, type: "multi", options: [r`Si $a<0$ et $b>0$, le point d'affixe $a+ib$ est dans le deuxième quadrant.`, r`Si $a>0$ et $b<0$, l'argument principal est dans $]0\,;\,\frac{\pi}{2}[$.`, r`Pour $z=-1-i$, on a $\cos\theta=-\frac{\sqrt2}{2}$ et $\sin\theta=-\frac{\sqrt2}{2}$.`, r`Pour $z=-1-i$, l'argument principal est $-\frac{3\pi}{4}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Dénominateur de l'argument de moins racine de trois plus i`, prompt: r`L'argument principal de $z=-\sqrt3+i$ s'écrit $\frac{5\pi}{n}$ avec $n$ entier positif. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Argument principal de deux racine de trois moins deux i`, prompt: r`Quel est l'argument principal de $z=2\sqrt3-2i$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{3}$`, r`$-\frac{\pi}{3}$`, r`$-\frac{\pi}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module de deux racine de trois moins deux i`, prompt: r`Quel est le module de $z=2\sqrt3-2i$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Argument principal de un moins i racine de trois`, prompt: r`Le complexe $z=1-i\sqrt3$ a-t-il pour argument principal $-\frac{\pi}{3}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dénominateur de l'argument de moins un plus i`, prompt: r`L'argument principal de $z=-1+i$ s'écrit $\frac{3\pi}{n}$ avec $n$ entier positif. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Module et quadrant de un moins i racine de trois`, prompt: r`Lesquelles des affirmations suivantes, portant sur $z=1-i\sqrt3$, sont vraies ?`, type: "multi", options: [r`Pour $z=1-i\sqrt3$, le module vaut $2$.`, r`Pour $z=1-i\sqrt3$, on a $\cos\theta=\frac12$ et $\sin\theta=-\frac{\sqrt3}{2}$.`, r`L'argument principal de $1-i\sqrt3$ est $\frac{\pi}{3}$.`, r`L'argument principal de $1-i\sqrt3$ est $-\frac{\pi}{3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Argument principal de moins racine de trois moins i`, prompt: r`Quel est l'argument principal de $z=-\sqrt3-i$ ?`, type: "qcm", options: [r`$-\frac{5\pi}{6}$`, r`$\frac{5\pi}{6}$`, r`$-\frac{\pi}{6}$`, r`$\frac{7\pi}{6}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument principal de moins trois plus trois i`, prompt: r`Le complexe $z=-3+3i$ a-t-il pour argument principal $\frac{3\pi}{4}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Méthode et quadrant`, prompt: r`Lesquelles des affirmations suivantes, portant sur la méthode et le quadrant, sont vraies ?`, type: "multi", options: [r`La méthode détermine d'abord le module, puis $\cos\theta$ et $\sin\theta$.`, r`Le quadrant est donné par le signe de la partie réelle et celui de la partie imaginaire.`, r`Pour $z=-\sqrt3-i$, on a $\cos\theta=-\frac{\sqrt3}{2}$ et $\sin\theta=-\frac12$.`, r`Pour $z=-\sqrt3-i$, l'argument principal est $\frac{5\pi}{6}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Quadrant de moins un plus i`, prompt: r`Le point d'affixe $z=-1+i$ se situe-t-il dans le deuxième quadrant ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse de la méthode`, prompt: r`Lesquelles des affirmations suivantes, portant sur la détermination d'un argument, sont vraies ?`, type: "multi", options: [r`L'argument principal de $z=-1-i\sqrt3$ est $-\frac{2\pi}{3}$.`, r`L'argument principal de $z=-1-i\sqrt3$ est $\frac{4\pi}{3}$.`, r`Pour $z=2\sqrt3-2i$, le module vaut $4$.`, r`Pour $z=2\sqrt3-2i$, l'argument principal est $-\frac{\pi}{6}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s5": [
    { title: r`Argument d'un produit`, prompt: r`Pour $z,z'\in\mathbb{C}^*$, à quoi est congru $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)-\arg(z')\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)\times\arg(z')\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{\pi}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Argument de i au carré`, prompt: r`On a $\arg(i^2)\equiv k\pi\pmod{2\pi}$ avec $k\in\{0\,;\,1\}$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Argument de l'inverse`, prompt: r`A-t-on $\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$ pour $z\neq0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Règles de calcul fondamentales`, prompt: r`Lesquelles des affirmations suivantes, portant sur les règles de calcul des arguments, sont vraies ?`, type: "multi", options: [r`$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.`, r`$\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$.`, r`$\arg(z^n)\equiv n\arg(z)\pmod{\pi}$.`, r`$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Argument de l'inverse de i`, prompt: r`Pour $z'=i$, que vaut $\arg\left(\frac{1}{z'}\right)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{2}$`, r`$-\frac{\pi}{2}$`, r`$\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument de l'opposé`, prompt: r`Pour $z\neq0$, à quoi est congru $\arg(-z)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\arg(z)$`, r`$\arg(z)+\pi$`, r`$-\arg(z)$`, r`$\arg(z)+\frac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Argument d'un produit d'arguments opposés`, prompt: r`On donne $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv-\frac{\pi}{4}$. Quelle est la valeur de $\arg(zz')$ modulo $2\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Argument d'un quotient`, prompt: r`A-t-on $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$ pour $z,z'\neq0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Puissance, inverse, opposé et conjugué`, prompt: r`Lesquelles des affirmations suivantes, portant sur les règles de calcul des arguments, sont vraies ?`, type: "multi", options: [r`$\arg(z^3)\equiv3\arg(z)\pmod{2\pi}$.`, r`$\arg\left(\frac{1}{z}\right)\equiv\arg(z)\pmod{2\pi}$.`, r`$\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$.`, r`$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Argument du carré`, prompt: r`On donne $\arg(z)\equiv\frac{\pi}{6}$. On écrit $\arg(z^2)\equiv\frac{k\pi}{6}\pmod{2\pi}$ avec $k$ entier. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Argument d'un quotient de deux arguments`, prompt: r`On donne $\arg(z)\equiv\frac{\pi}{3}$ et $\arg(z')\equiv\frac{\pi}{6}$. Que vaut $\arg\left(\frac{z'}{z}\right)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{2}$`, r`$-\frac{\pi}{2}$`, r`$\frac{\pi}{6}$`, r`$-\frac{\pi}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sinus de l'argument du carré`, prompt: r`On donne $\arg(z)\equiv\frac{\pi}{4}$. Quelle est la valeur de $\sin(\arg(z^2))$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Argument de l'opposé d'un argument donné`, prompt: r`Si $\arg(z)\equiv\frac{\pi}{5}\pmod{2\pi}$, a-t-on $\arg(-z)\equiv\frac{\pi}{5}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Argument de l'opposé en tiers de pi`, prompt: r`Si $\arg(z)\equiv\frac{2\pi}{3}\pmod{2\pi}$, alors $\arg(-z)\equiv\frac{k\pi}{3}\pmod{2\pi}$ avec $k\in\{-1\,;\,0\,;\,1\}$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Produit, quotient et conjugué`, prompt: r`Lesquelles des affirmations suivantes, portant sur les arguments, sont vraies ?`, type: "multi", options: [r`Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{6}$, alors $\arg(zz')\equiv\frac{5\pi}{12}\pmod{2\pi}$.`, r`Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{6}$, alors $\arg\left(\frac{z}{z'}\right)\equiv\frac{\pi}{12}\pmod{2\pi}$.`, r`$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$.`, r`$\arg(-z)\equiv\arg(z)\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient d'arguments en sixièmes de pi`, prompt: r`On donne $\arg(z)\equiv\frac{\pi}{3}$ et $\arg(z')\equiv\frac{\pi}{2}$. Que vaut $\arg\left(\frac{z'}{z}\right)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{5\pi}{6}$`, r`$-\frac{\pi}{6}$`, r`$\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument d'une puissance cinquième`, prompt: r`A-t-on $\arg(z^5)\equiv5\arg(z)\pmod{2\pi}$ pour $z\neq0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Règles de calcul et entier relatif`, prompt: r`Lesquelles des affirmations suivantes, portant sur les règles de calcul des arguments, sont vraies ?`, type: "multi", options: [r`$\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$ pour tout $n\in\mathbb{Z}$.`, r`$\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$.`, r`$\arg(\overline{z})\equiv\arg(z)\pmod{2\pi}$.`, r`Si $\arg(z)\equiv\frac{\pi}{3}$, alors $\arg(z^4)\equiv\frac{4\pi}{3}\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Argument du conjugué d'un carré`, prompt: r`Si $\arg(z)\equiv\frac{\pi}{4}$, a-t-on $\arg(\overline{z^2})\equiv-\frac{\pi}{2}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse des règles de calcul`, prompt: r`Lesquelles des affirmations suivantes, résumant les règles de calcul sur les arguments, sont vraies ?`, type: "multi", options: [r`$\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$ pour $z\neq0$.`, r`$\arg(-z)\equiv\arg(z)\pmod{2\pi}$.`, r`Si $\arg(z)\equiv\frac{\pi}{6}$, alors $\arg(-z)\equiv\frac{7\pi}{6}\pmod{2\pi}$.`, r`Si $\arg(z)\equiv\frac{\pi}{6}$, alors $\arg(\overline{z})\equiv-\frac{\pi}{6}\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s6": [
    { title: r`Effet d'une multiplication par un complexe de module un`, prompt: r`Multiplier par un complexe de module $1$ et d'argument $\alpha$ correspond à :`, type: "qcm", options: [r`Une rotation d'angle $\alpha$ autour de l'origine.`, r`Une translation de vecteur d'affixe $\alpha$.`, r`Une homothétie de rapport $\alpha$ centrée à l'origine.`, r`Une symétrie par rapport à l'axe des abscisses.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Angle de la multiplication par i en degrés`, prompt: r`Multiplier par $z'=i$ fait tourner les vecteurs d'un angle de combien de degrés, entre $0$ et $360$ ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 1 },
    { title: r`Multiplication par un plus i`, prompt: r`Multiplier par $z'=1+i$ revient-il à une rotation pure autour de l'origine ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Interprétation géométrique du produit`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'interprétation géométrique du produit, sont vraies ?`, type: "multi", options: [r`Multiplier par $e^{i\alpha}$ fait tourner les vecteurs de l'angle $\alpha$ autour de l'origine.`, r`Multiplier par $z'=r'e^{i\theta'}$ applique une rotation d'angle $\theta'$ et une homothétie de rapport $r'$.`, r`Le module du produit $zz'$ vaut $|z|\times|z'|$.`, r`L'argument du produit $zz'$ vaut $\arg(z)\times\arg(z')$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Argument du produit de un plus i et de i`, prompt: r`On donne $z=1+i$ et $z'=i$. Que vaut $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{3\pi}{4}$`, r`$-\frac{\pi}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument d'un produit de formes exponentielles`, prompt: r`On donne $z=2e^{i\frac{\pi}{6}}$ et $z'=3e^{i\frac{\pi}{3}}$. Que vaut $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{6}$`, r`$\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module d'un produit de formes exponentielles`, prompt: r`On donne $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$. Quelle est la valeur de $|zz'|$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Composition de deux rotations`, prompt: r`Composer la rotation d'angle $\frac{\pi}{2}$ et celle d'angle $\frac{\pi}{3}$ donne-t-il une rotation d'angle $\frac{5\pi}{6}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Rotation, homothétie et module`, prompt: r`Lesquelles des affirmations suivantes, portant sur la multiplication par un complexe, sont vraies ?`, type: "multi", options: [r`Si $z'=e^{i\alpha}$, multiplier par $z'$ conserve le module et ajoute $\alpha$ à l'argument.`, r`Multiplier par $z'=2i$ correspond à une rotation d'angle $\frac{\pi}{2}$ et un rapport $2$.`, r`Multiplier par $z'=-1$ correspond à une rotation d'angle $\frac{\pi}{2}$.`, r`$|zz'|=|z|\,|z'|$ pour tous complexes $z$ et $z'$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Argument d'un produit avec i`, prompt: r`On donne $z=1+i\sqrt3$ et $z'=i$. On écrit $\arg(zz')\equiv\frac{k\pi}{6}\pmod{2\pi}$ avec $k$ entier. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Argument du produit avec un complexe du quatrième quadrant`, prompt: r`On donne $z=1+i$ et $z'=1-i\sqrt3$. Que vaut $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{7\pi}{12}$`, r`$\frac{\pi}{12}$`, r`$-\frac{7\pi}{12}$`, r`$-\frac{\pi}{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Argument d'un produit en degrés`, prompt: r`On donne $z=2e^{i\frac{\pi}{4}}$ et $z'=3e^{-i\frac{\pi}{6}}$. L'argument de $zz'$ est compris entre $0$ et $90$ degrés. Quelle est sa valeur en degrés ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Rotation et homothétie par un plus i`, prompt: r`Multiplier par $z'=1+i$ revient-il à une rotation d'angle $\frac{\pi}{4}$ et à une homothétie de rapport $\sqrt2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Module d'un produit de deux complexes`, prompt: r`On donne $z=2e^{i\frac{\pi}{2}}$ et $z'=3e^{i\pi}$. Quelle est la valeur de $|zz'|$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Module et argument d'un produit`, prompt: r`Lesquelles des affirmations suivantes, portant sur le produit de deux complexes, sont vraies ?`, type: "multi", options: [r`Si $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$, alors $|zz'|=6$.`, r`Si $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$, alors $\arg(zz')\equiv\frac{\pi}{2}\pmod{2\pi}$.`, r`Multiplier par $z'=r'e^{i\theta'}$ avec $r'>0$ revient à une rotation d'angle $\theta'$ composée avec une homothétie de rapport $r'$.`, r`Multiplier par $z'=r'e^{i\theta'}$ revient à une homothétie de rapport $\theta'$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Argument du produit de un plus i et de un plus i racine de trois`, prompt: r`On donne $z=1+i$ et $z'=1+i\sqrt3$. Que vaut $\arg(zz')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{7\pi}{12}$`, r`$\frac{\pi}{12}$`, r`$\frac{5\pi}{12}$`, r`$-\frac{\pi}{12}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument du quotient de un plus i par un plus i racine de trois`, prompt: r`On donne $z=1+i$ et $z'=1+i\sqrt3$. A-t-on $\arg\left(\frac{z}{z'}\right)\equiv-\frac{\pi}{12}\pmod{2\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Rotations de centre l'origine`, prompt: r`Lesquelles des affirmations suivantes, portant sur les rotations de centre l'origine, sont vraies ?`, type: "multi", options: [r`Si $z=e^{i\alpha}$ et $z'=e^{i\beta}$, alors $zz'=e^{i(\alpha+\beta)}$.`, r`Multiplier par $e^{i\alpha}$ puis par $e^{i\beta}$ revient à multiplier par $e^{i(\alpha+\beta)}$.`, r`Le produit de deux rotations de centre l'origine est toujours une symétrie.`, r`Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{3}$, alors $\arg(zz')\equiv\frac{7\pi}{12}\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Multiplier deux fois par i`, prompt: r`Multiplier deux fois de suite par $i$ revient-il à multiplier par $-1$, c'est-à-dire à tourner de $\pi$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'argument du produit`, prompt: r`Lesquelles des affirmations suivantes, résumant la conséquence géométrique de $\arg(zz')$, sont vraies ?`, type: "multi", options: [r`L'argument de $zz'$ est la somme des arguments de $z$ et $z'$ modulo $2\pi$.`, r`Le module de $zz'$ est la somme des modules de $z$ et $z'$.`, r`Pour $z=1+i$ et $z'=1+i\sqrt3$, on a $\arg(zz')\equiv\frac{7\pi}{12}\pmod{2\pi}$.`, r`Pour $z=1+i$ et $z'=1+i\sqrt3$, on a $\arg\left(\frac{z}{z'}\right)\equiv-\frac{\pi}{12}\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p1-s7": [
    { title: r`Caractérisation de la colinéarité`, prompt: r`Pour $z,z'\in\mathbb{C}^*$, à quoi équivaut $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ ?`, type: "qcm", options: [r`$\arg(z')\equiv\arg(z)\pmod{\pi}$`, r`$\arg(z')\equiv\arg(z)\pmod{2\pi}$`, r`$\arg(z')\equiv-\arg(z)\pmod{\pi}$`, r`$\arg(z')\equiv\arg(z)+\frac{\pi}{2}\pmod{\pi}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient de colinéarité négatif`, prompt: r`On donne $z=2+2i$ et $z'=-4-4i$. Quelle est la valeur de $\lambda$ telle que $z'=\lambda z$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Colinéarité de même sens`, prompt: r`Les vecteurs d'affixes $z=1+i$ et $z'=3+3i$ sont-ils colinéaires et de même sens ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de la colinéarité`, prompt: r`Lesquelles des affirmations suivantes, portant sur la colinéarité et les arguments, sont vraies ?`, type: "multi", options: [r`$z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$.`, r`Si $\lambda<0$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$.`, r`Si $\arg(z')\equiv\arg(z)\pmod{\pi}$, alors $z'=\lambda z$ avec $\lambda>0$ toujours.`, r`$z\in\mathbb{R}^*$ équivaut à $\arg(z)\equiv0\pmod{\pi}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Coefficient de colinéarité`, prompt: r`On donne $z=2+2i$ et $z'=3+3i$. Quel réel $\lambda$ vérifie $z'=\lambda z$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$\frac{3}{2}$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient de colinéarité pour des imaginaires purs`, prompt: r`On donne $z=i$ et $z'=-2i$. Quel réel $\lambda$ vérifie $z'=\lambda z$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$-1$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient de colinéarité positif`, prompt: r`On donne $z=3-3i$ et $z'=6-6i$. Quelle est la valeur de $\lambda$ telle que $z'=\lambda z$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Colinéarité de sens opposé`, prompt: r`On donne $z=1+i$ et $z'=-1-i$. Les vecteurs d'affixes $z$ et $z'$ sont-ils de même sens ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Colinéarité, signe et imaginaires purs`, prompt: r`Lesquelles des affirmations suivantes, portant sur des complexes colinéaires, sont vraies ?`, type: "multi", options: [r`Si $z'=3z$, alors $\arg(z')\equiv\arg(z)\pmod{2\pi}$.`, r`Si $z'=-3z$, alors $\arg(z')\equiv\arg(z)\pmod{2\pi}$.`, r`Si $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$, alors les vecteurs d'affixes $z$ et $z'$ sont colinéaires.`, r`$z\in i\mathbb{R}^*$ équivaut à $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Coefficient de colinéarité négatif pour des imaginaires purs`, prompt: r`On donne $z=2i$ et $z'=-6i$. Quelle est la valeur de $\lambda$ telle que $z'=\lambda z$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Argument de l'opposé d'un complexe du premier quadrant`, prompt: r`On donne $z=1+i\sqrt3$ et $z'=-1-i\sqrt3$. Que vaut $\arg(z')$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{2\pi}{3}$`, r`$-\frac{\pi}{3}$`, r`$-\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient de colinéarité explicite`, prompt: r`On donne $z'=-5z$ avec $z\neq0$. Quelle est la valeur de $\lambda$ telle que $z'=\lambda z$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Colinéarité de deux complexes opposes`, prompt: r`Les vecteurs d'affixes $z=2-2i$ et $z'=-3+3i$ sont-ils colinéaires ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Argument d'un opposé en sixièmes de pi`, prompt: r`On donne $z=\sqrt3+i$ et $z'=-3\sqrt3-3i$. On écrit $\arg(z')\equiv\frac{k\pi}{6}\pmod{2\pi}$ avec $k$ entier. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Colinéarité, imaginaires purs et opposé`, prompt: r`Lesquelles des affirmations suivantes, portant sur la colinéarité, sont vraies ?`, type: "multi", options: [r`$\arg(z')\equiv\arg(z)\pmod{\pi}$ signifie que $z$ et $z'$ sont colinéaires.`, r`Si $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$, alors $z$ est imaginaire pur non nul.`, r`Si $z'=-2z$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$.`, r`Si $z'=2z$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Alignement de trois points`, prompt: r`Que peut-on dire des points d'affixes $0$, $1+i$ et $-2-2i$ ?`, type: "qcm", options: [r`Ils sont alignés.`, r`Ils forment un triangle équilatéral.`, r`Ils forment un triangle rectangle en l'origine.`, r`Ils appartiennent à un même cercle de centre l'origine.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Colinéarité de un plus i et de deux moins deux i`, prompt: r`A-t-on $\arg(1+i)\equiv\arg(2-2i)\pmod{\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Alignement, module et caractérisation`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'alignement et la colinéarité, sont vraies ?`, type: "multi", options: [r`Les points d'affixes $0$, $2+i$ et $4+2i$ sont alignés.`, r`Si $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$, alors $|z'|=|\lambda|\,|z|$.`, r`Si $\arg(z')\equiv\arg(z)\pmod{\pi}$, alors nécessairement $\lambda>0$.`, r`$\arg(z)\equiv0\pmod{\pi}$ caractérise les réels non nuls.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Argument d'un réel négatif modulo pi`, prompt: r`Le complexe $z=-4$ vérifie-t-il $\arg(z)\equiv0\pmod{\pi}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur la colinéarité`, prompt: r`Lesquelles des affirmations suivantes, résumant la caractérisation de la colinéarité par les arguments, sont vraies ?`, type: "multi", options: [r`$z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$.`, r`Si $\arg(z')\equiv\arg(z)\pmod{2\pi}$, alors $z'=\lambda z$ avec $\lambda<0$.`, r`Si $z$ et $z'$ sont imaginaires purs non nuls, alors $\arg(z')\equiv\arg(z)\pmod{\pi}$.`, r`Le complexe $z=3i$ vérifie $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s0": [
    { title: r`Définition de e puissance i theta`, prompt: r`Pour tout réel $\theta$, que vaut $e^{i\theta}$ ?`, type: "qcm", options: [r`$\cos\theta + i\sin\theta$`, r`$\sin\theta + i\cos\theta$`, r`$\cos\theta - i\sin\theta$`, r`$e\cos\theta + ie\sin\theta$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de e puissance i theta`, prompt: r`Pour tout réel $\theta$, que vaut le module $|e^{i\theta}|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Argument de e puissance i theta`, prompt: r`Pour tout réel $\theta$, quel réel est un argument de $e^{i\theta}$ ?`, type: "qcm", options: [r`$-\theta$`, r`$\theta + \pi$`, r`$\theta$`, r`$\frac{\theta}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés de la notation exponentielle`, prompt: r`Quelles affirmations sur $e^{i\theta}$ (pour $\theta$ réel) sont vraies ?`, type: "multi", options: [r`$e^{i\theta}$ est le point du cercle trigonométrique de paramètre $\theta$`, r`$e^{i\theta}$ est de module $1$`, r`$e^{i\theta}$ a pour argument $\theta$`, r`$e^{i\theta}$ est un réel pour tout réel $\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie réelle de e puissance i pi sur 3`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Forme exponentielle d'un complexe non nul`, prompt: r`Pour un complexe non nul $z$ de module $r$ et d'argument $\theta$, quelle est sa forme exponentielle ?`, type: "qcm", options: [r`$z = \theta e^{ir}$`, r`$z = r e^{i\theta}$`, r`$z = r e^{\theta}$`, r`$z = e^{ir\theta}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de 5 e puissance i pi`, prompt: r`Calculer la partie réelle de $5e^{i\pi}$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Égalité de deux formes exponentielles`, prompt: r`Quelles affirmations sur l'égalité de deux formes exponentielles sont vraies ?`, type: "multi", options: [r`$r e^{i\theta} = r' e^{i\theta'}$ avec $r, r' > 0$ équivaut à $r = r'$ et $\theta \equiv \theta' \pmod{2\pi}$`, r`deux complexes non nuls sont égaux si et seulement s'ils ont le même module et des arguments égaux modulo $2\pi$`, r`$e^{i\theta} = e^{i\theta'}$ équivaut à $\theta \equiv \theta' \pmod{2\pi}$`, r`$e^{i\theta} = e^{i\theta'}$ équivaut à $\theta = \theta'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire de 4 e puissance i pi sur 6`, prompt: r`Calculer la partie imaginaire de $4e^{i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Notation exponentielle et exponentielle réelle`, prompt: r`La notation $e^{i\theta}$ désigne-t-elle l'exponentielle réelle appliquée à $i\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Arguments de e puissance i theta modulo 2 pi`, prompt: r`Soit $\theta$ un réel. Quels réels sont des arguments de $e^{i\theta}$ ?`, type: "qcm", options: [r`$\theta$ seulement`, r`$-\theta$`, r`$\theta + \pi$`, r`$\theta + 2k\pi$ avec $k \in \mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module de 3 moins 4 i`, prompt: r`Calculer le module de $z = 3 - 4i$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Reconnaître une forme exponentielle`, prompt: r`Quelles écritures sont des formes exponentielles valides d'un complexe non nul (coefficient strictement positif) ?`, type: "multi", options: [r`$2e^{i\pi/3}$`, r`$\sqrt2 e^{-i\pi/4}$`, r`$e^{i\pi}$`, r`$-2e^{i\pi/3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle de e puissance i pi`, prompt: r`Calculer la partie réelle de $e^{i\pi}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Module de e puissance i theta égal à 1`, prompt: r`Pour tout réel $\theta$, le module de $e^{i\theta}$ est-il égal à $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de e puissance i pi`, prompt: r`Que vaut $e^{i\pi}$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Module de 7 e puissance i pi sur 3`, prompt: r`Calculer le module de $z = 7e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Erreurs à éviter avec la notation exponentielle`, prompt: r`Quelles affirmations sur la notation $e^{i\theta}$ sont vraies ?`, type: "multi", options: [r`$e^{i\theta}$ est une notation, pas l'exponentielle réelle composée avec $i\theta$`, r`$e^{i\theta}$ reste de module $1$ pour tout réel $\theta$`, r`$e^{i\theta} \cdot e^{i\theta} = e^{2i\theta}$`, r`$e^{i\theta} = e^{i} \times e^{\theta}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Partie réelle de 6 e puissance i pi sur 3`, prompt: r`Calculer la partie réelle de $6e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Argument de moins 1`, prompt: r`Donner un argument de $-1$ appartenant à $]-\pi\,;\,\pi]$.`, type: "short", answer: { type: "short", accepted: ["pi"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s1": [
    { title: r`Produit de deux exponentielles`, prompt: r`Pour tous réels $\theta$ et $\theta'$, que vaut $e^{i\theta}e^{i\theta'}$ ?`, type: "qcm", options: [r`$e^{i(\theta+\theta')}$`, r`$e^{i\theta\theta'}$`, r`$e^{i(\theta-\theta')}$`, r`$e^{i\theta}+e^{i\theta'}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de e puissance i pi plus 1`, prompt: r`Calculer $e^{i\pi}+1$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Conjugué de e puissance i theta`, prompt: r`Pour $\theta$ réel, que vaut le conjugué de $e^{i\theta}$ ?`, type: "qcm", options: [r`$e^{i\theta}$`, r`$-e^{i\theta}$`, r`$e^{-i\theta}$`, r`$e^{i(\theta+\pi)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés fondamentales de la notation exponentielle`, prompt: r`Quelles égalités sont vraies pour tous réels $\theta$ et $\theta'$ ?`, type: "multi", options: [r`$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$`, r`$\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$`, r`$\overline{e^{i\theta}}=e^{-i\theta}$`, r`$\left(e^{i\theta}\right)^n=e^{i\theta^n}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Puissance sixième de e puissance i pi sur 3`, prompt: r`Calculer $\left(e^{i\pi/3}\right)^6$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Inverse de e puissance i theta`, prompt: r`Pour $\theta$ réel, que vaut l'inverse $\frac{1}{e^{i\theta}}$ ?`, type: "qcm", options: [r`$e^{i\theta}$`, r`$e^{-i\theta}$`, r`$-e^{i\theta}$`, r`$e^{i(\pi-\theta)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle du carré de e puissance i pi sur 3`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}\times e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Règles de calcul sur les exponentielles`, prompt: r`Quelles règles de calcul sont vraies pour tous réels $\theta$, $\theta'$ et tout entier $n$ ?`, type: "multi", options: [r`$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$`, r`$\left(e^{i\theta}\right)^n=e^{in\theta}$ pour tout $n\in\mathbb{Z}$`, r`$\overline{e^{i\theta}}=\frac{1}{e^{i\theta}}$`, r`$e^{i\theta}e^{i\theta'}=e^{i\theta\theta'}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire d'un quotient d'exponentielles`, prompt: r`Calculer la partie imaginaire de $\frac{e^{i\pi/2}}{e^{i\pi/3}}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Vérifier l'égalité e puissance i pi égal 1`, prompt: r`L'égalité $e^{i\pi}=1$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Produit du conjugué et de e puissance i theta`, prompt: r`Pour $\theta$ réel, que vaut $\overline{e^{i\theta}}e^{i\theta}$ ?`, type: "qcm", options: [r`$-1$`, r`$e^{2i\theta}$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance quinzième de e puissance i pi sur 5`, prompt: r`Calculer $\left(e^{i\pi/5}\right)^{15}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Formules de puissance et de quotient`, prompt: r`Quelles égalités sont vraies pour tous réels $\theta$, $\theta'$ et tout entier $n$ ?`, type: "multi", options: [r`$e^{i\theta}\times e^{-i\theta}=1$`, r`$\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$`, r`$\left(e^{i\theta}\right)^n=e^{in\theta}$`, r`$\left(e^{i\theta}\right)^n=e^{i\theta^n}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle de 2 e puissance i pi sur 2 fois e puissance moins i pi sur 2`, prompt: r`Calculer la partie réelle de $2e^{i\pi/2}\times e^{-i\pi/2}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Conjugué et inverse de e puissance i theta`, prompt: r`Pour tout réel $\theta$, le conjugué de $e^{i\theta}$ est-il égal à son inverse ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de e puissance i pi sur 2`, prompt: r`Que vaut $e^{i\pi/2}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Module du cube de 2 e puissance i pi sur 3`, prompt: r`Calculer le module de $\left(2e^{i\pi/3}\right)^3$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Relation d'Euler et périodicité`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$e^{2i\pi}=1$`, r`$e^{i\pi}=-1$`, r`$e^{i\pi}+1=0$`, r`$e^{i\pi}=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Partie réelle de 3 e puissance i pi sur 4 fois e puissance moins i pi sur 4`, prompt: r`Calculer la partie réelle de $3e^{i\pi/4}\times e^{-i\pi/4}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Période de la fonction theta vers e puissance i theta`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $\theta\mapsto e^{i\theta}$ ?`, type: "short", answer: { type: "short", accepted: ["2pi"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s2": [
    { title: r`Valeur de e puissance i pi sur 3`, prompt: r`Que vaut $e^{i\pi/3}$ ?`, type: "qcm", options: [r`$\frac12 + i\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2} + \frac{i}{2}$`, r`$\frac12 - i\frac{\sqrt3}{2}$`, r`$-\frac12 + i\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Partie imaginaire de e puissance i pi sur 4`, prompt: r`Calculer la partie imaginaire de $e^{i\pi/4}$, arrondie à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.7071, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Valeur de e puissance i pi sur 2`, prompt: r`Que vaut $e^{i\pi/2}$ ?`, type: "qcm", options: [r`$-i$`, r`$-1$`, r`$i$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeurs remarquables du cercle trigonométrique`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$e^{i\pi}=-1$`, r`$e^{i\pi/2}=i$`, r`$e^{-i\pi/2}=-i$`, r`$e^{i\pi/4}=\frac{\sqrt2}{2}(1-i)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie réelle de e puissance i pi sur 6`, prompt: r`Calculer la partie réelle de $e^{i\pi/6}$, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Valeur de e puissance 2 i pi sur 3`, prompt: r`Que vaut $e^{2i\pi/3}$ ?`, type: "qcm", options: [r`$\frac12 + i\frac{\sqrt3}{2}$`, r`$-\frac12 + i\frac{\sqrt3}{2}$`, r`$-\frac12 - i\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2} + \frac{i}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de e puissance 3 i pi sur 4`, prompt: r`Calculer la partie réelle de $e^{3i\pi/4}$, arrondie à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: -0.7071, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Valeurs remarquables du quart et du tiers`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$e^{i\pi/4}=\frac{\sqrt2}{2}(1+i)$`, r`$e^{-i\pi/4}=\frac{\sqrt2}{2}(1-i)$`, r`$e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$`, r`$e^{-i\pi/3}=\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie imaginaire de e puissance 5 i pi sur 6`, prompt: r`Calculer la partie imaginaire de $e^{5i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`e puissance i pi sur 4 est-il réel`, prompt: r`Le nombre $e^{i\pi/4}$ est-il un réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur de e puissance moins i pi sur 3`, prompt: r`Que vaut $e^{-i\pi/3}$ ?`, type: "qcm", options: [r`$\frac12 + i\frac{\sqrt3}{2}$`, r`$-\frac12 + i\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2} - \frac{i}{2}$`, r`$\frac12 - i\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire de e puissance i pi sur 3 fois e puissance i pi sur 6`, prompt: r`Calculer la partie imaginaire de $e^{i\pi/3}\times e^{i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Valeurs remarquables du sixième`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}$`, r`$e^{-i\pi/6}=\frac{\sqrt3}{2}-\frac{i}{2}$`, r`$e^{5i\pi/6}=-\frac{\sqrt3}{2}+\frac{i}{2}$`, r`$e^{i\pi/6}=\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle du carré de e puissance i pi sur 4`, prompt: r`Calculer la partie réelle de $e^{i\pi/4}\times e^{i\pi/4}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`e puissance i pi est-il réel`, prompt: r`Le nombre $e^{i\pi}$ est-il un réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de e puissance moins i pi sur 2`, prompt: r`Que vaut $e^{-i\pi/2}$ ?`, type: "qcm", options: [r`$-i$`, r`$i$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie réelle du carré de e puissance i pi sur 3`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}\times e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Valeurs remarquables : reconnaître les erreurs`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$e^{i\pi/2}=i$`, r`$e^{3i\pi/4}=\frac{\sqrt2}{2}(-1+i)$`, r`$e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$`, r`$e^{i\pi/6}=\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Partie imaginaire de 2 e puissance i pi sur 3 fois e puissance i pi sur 6`, prompt: r`Calculer la partie imaginaire de $2e^{i\pi/3}\times e^{i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Argument de 1 plus i`, prompt: r`Donner un argument de $1+i$ appartenant à $]-\pi\,;\,\pi]$.`, type: "short", answer: { type: "short", accepted: ["pi/4"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s3": [
    { title: r`Produit de deux complexes en forme exponentielle`, prompt: r`Soient $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$ avec $r, r' > 0$. Que vaut $zz'$ ?`, type: "qcm", options: [r`$rr' e^{i(\theta+\theta')}$`, r`$rr' e^{i\theta\theta'}$`, r`$(r+r') e^{i(\theta+\theta')}$`, r`$\frac{r}{r'} e^{i(\theta-\theta')}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de 1 plus i puissance 8`, prompt: r`Calculer le module de $(1+i)^8$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Argument du quotient 1 plus i sur 1 moins i`, prompt: r`Quel réel de $]-\pi\,;\,\pi]$ est un argument de $\frac{1+i}{1-i}$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules de produit, quotient et inverse`, prompt: r`Soient $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$ avec $r, r' > 0$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$zz' = rr' e^{i(\theta+\theta')}$`, r`$\frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}$`, r`$\frac{1}{z} = \frac{1}{r} e^{-i\theta}$`, r`$\overline{z} = r e^{i\theta}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie imaginaire de 1 moins i puissance 6`, prompt: r`Calculer la partie imaginaire de $(1-i)^6$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Forme exponentielle de moins 1 plus i racine de 3`, prompt: r`Quelle est la forme exponentielle de $z = -1 + i\sqrt3$ ?`, type: "qcm", options: [r`$2e^{i\pi/3}$`, r`$2e^{2i\pi/3}$`, r`$2e^{5i\pi/6}$`, r`$2e^{-i\pi/3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de 1 plus i puissance 4`, prompt: r`Calculer la partie réelle de $(1+i)^4$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Modules, arguments et conjugué`, prompt: r`Quelles affirmations sur les complexes non nuls $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$ sont vraies ?`, type: "multi", options: [r`pour élever $z$ à la puissance $n$, on élève le module à la puissance $n$ et on multiplie l'argument par $n$`, r`dans un produit, les modules se multiplient et les arguments s'additionnent`, r`$\overline{r e^{i\theta}} = r e^{-i\theta}$`, r`$\arg(zz') = \arg(z)\arg(z')$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module du quotient 1 plus i sur 1 moins i puissance 2026`, prompt: r`Calculer le module de $\left(\frac{1+i}{1-i}\right)^{2026}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`1 plus i puissance 2026 est-il réel`, prompt: r`Le nombre $(1+i)^{2026}$ est-il un réel ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Argument principal de moins 1 plus i puissance 8`, prompt: r`Quel est l'argument principal de $(-1+i)^8$ ?`, type: "qcm", options: [r`$\pi$`, r`$\frac{\pi}{2}$`, r`$\frac{3\pi}{4}$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance sixième de 1 moins i racine de 3`, prompt: r`Calculer $(1-i\sqrt3)^6$.`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 3 },
    { title: r`Calculs de puissances en forme exponentielle`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$(1+i)^8 = 16$`, r`$(-1+i)^8 = 16$`, r`$(1-i\sqrt3)^6 = 64$`, r`$(1+i)^4 = 4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie imaginaire de 1 plus i puissance 10`, prompt: r`Calculer la partie imaginaire de $(1+i)^{10}$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Module de 1 plus i puissance 2026`, prompt: r`Le module de $(1+i)^{2026}$ est-il égal à $2^{1013}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de 1 plus i puissance 4`, prompt: r`Que vaut $(1+i)^4$ ?`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$4i$`, r`$-4i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Puissance 2026 du quotient 1 plus i sur 1 moins i`, prompt: r`Calculer $\left(\frac{1+i}{1-i}\right)^{2026}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Petites puissances de 1 plus i et 1 moins i`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$(1+i)^2 = 2i$`, r`$(1-i)^2 = -2i$`, r`$(1+i)(1-i) = 2$`, r`$(1+i)^3 = 2+2i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de 1 plus i puissance 12`, prompt: r`Calculer $(1+i)^{12}$.`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 6 },
    { title: r`Argument de 1 plus i puissance 2026`, prompt: r`Donner un argument de $(1+i)^{2026}$ appartenant à $]-\pi\,;\,\pi]$.`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s4": [
    { title: r`Formule d'addition pour le cosinus`, prompt: r`En développant $e^{i(\theta+\theta')} = e^{i\theta}e^{i\theta'}$, quelle formule obtient-on pour $\cos(\theta+\theta')$ ?`, type: "qcm", options: [r`$\cos\theta\cos\theta' - \sin\theta\sin\theta'$`, r`$\cos\theta\cos\theta' + \sin\theta\sin\theta'$`, r`$\sin\theta\cos\theta' + \cos\theta\sin\theta'$`, r`$\sin\theta\sin\theta' - \cos\theta\cos\theta'$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de sinus deux theta pour theta égal pi sur six`, prompt: r`Calculer $\sin(2\theta)$ pour $\theta = \frac{\pi}{6}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Formule d'addition pour le sinus`, prompt: r`Quelle est la formule correcte pour $\sin(\theta+\theta')$ ?`, type: "qcm", options: [r`$\sin\theta\sin\theta' - \cos\theta\cos\theta'$`, r`$\sin\theta\cos\theta' - \cos\theta\sin\theta'$`, r`$\sin\theta\cos\theta' + \cos\theta\sin\theta'$`, r`$\cos\theta\cos\theta' - \sin\theta\sin\theta'$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules d'addition et du double angle`, prompt: r`Quelles formules sont vraies pour tous réels $\theta$ et $\theta'$ ?`, type: "multi", options: [r`$\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$`, r`$\sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'$`, r`$\cos(2\theta) = \cos^2\theta - \sin^2\theta$`, r`$\sin(2\theta) = \cos^2\theta - \sin^2\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sinus deux theta pour theta égal pi sur quatre`, prompt: r`Calculer $\sin(2\theta)$ pour $\theta = \frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Cosinus du double angle`, prompt: r`En remplaçant $\theta'$ par $-\theta$ dans la formule de $\cos(\theta+\theta')$, quelle égalité obtient-on ?`, type: "qcm", options: [r`$\cos(2\theta) = \cos^2\theta + \sin^2\theta$`, r`$\cos(2\theta) = \cos^2\theta - \sin^2\theta$`, r`$\cos(2\theta) = 2\sin\theta\cos\theta$`, r`$\cos(2\theta) = \sin^2\theta - \cos^2\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de cosinus deux theta pour theta égal pi sur trois`, prompt: r`Calculer $\cos(2\theta)$ pour $\theta = \frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Formes équivalentes de cosinus deux theta`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(2\theta) = 2\cos^2\theta - 1$`, r`$\cos(2\theta) = 1 - 2\sin^2\theta$`, r`$\sin(2\theta) = 2\sin\theta\cos\theta$`, r`$\cos(2\theta) = 1 - 2\cos^2\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Cosinus du double angle connaissant le sinus`, prompt: r`On sait que $\sin\theta = \frac14$. Calculer $\cos(2\theta)$.`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 3 },
    { title: r`Signe dans la formule d'addition du cosinus`, prompt: r`L'égalité $\cos(\theta+\theta') = \cos\theta\cos\theta' + \sin\theta\sin\theta'$ est-elle vraie pour tous réels $\theta$ et $\theta'$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur exacte de cosinus pi sur douze`, prompt: r`Quelle est la valeur exacte de $\cos\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{4}$`, r`$\frac{\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître une formule d'addition`, prompt: r`Calculer $\cos\frac{\pi}{12}\cos\frac{\pi}{4} - \sin\frac{\pi}{12}\sin\frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Valeurs exactes de cosinus et sinus pi sur douze`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{12} = \frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{\pi}{12} = \frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4}$`, r`$\sin\frac{\pi}{12} = \sin\frac{\pi}{3}\cos\frac{\pi}{4} + \cos\frac{\pi}{3}\sin\frac{\pi}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cosinus du double angle connaissant le cosinus`, prompt: r`On sait que $\cos\theta = \frac{\sqrt5}{3}$. Calculer $\cos(2\theta)$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.1111, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formule de cosinus deux theta`, prompt: r`L'égalité $\cos(2\theta) = 2\cos^2\theta - 1$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Simplification de cosinus deux theta plus deux sinus carré`, prompt: r`Pour tout réel $\theta$, que vaut $\cos(2\theta) + 2\sin^2\theta$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$2\cos^2\theta$`, r`$\cos(2\theta)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Sinus du double angle connaissant sinus et cosinus`, prompt: r`On sait que $\sin\theta = \frac35$ et $\cos\theta = \frac45$. Calculer $\sin(2\theta)$.`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 5 },
    { title: r`Identités trigonométriques du double angle`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(2\theta) + 2\sin^2\theta = 1$`, r`$\cos(2\theta) + 1 = 2\cos^2\theta$`, r`$1 - \cos(2\theta) = 2\sin^2\theta$`, r`$\sin(2\theta) = 2\sin\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Produit sinus pi sur douze fois cosinus pi sur douze`, prompt: r`Calculer $\cos\frac{\pi}{12}\sin\frac{\pi}{12}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Zéro de sinus deux theta`, prompt: r`Donner un réel $\theta$ de $[0\,;\,\pi]$ tel que $\sin(2\theta) = 0$ et $\theta \ne 0$.`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s5": [
    { title: r`Linéarisation de cosinus carré`, prompt: r`Quelle est l'écriture linéarisée de $\cos^2\theta$ ?`, type: "qcm", options: [r`$\frac{1+\cos(2\theta)}{2}$`, r`$\frac{1-\cos(2\theta)}{2}$`, r`$\frac{\cos(2\theta)}{2}$`, r`$1+\cos(2\theta)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cosinus carré pi sur six`, prompt: r`Calculer $\cos^2\frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Linéarisation de sinus carré`, prompt: r`Quelle est l'écriture linéarisée de $\sin^2\theta$ ?`, type: "qcm", options: [r`$\frac{1+\cos(2\theta)}{2}$`, r`$\frac{1-\cos(2\theta)}{4}$`, r`$\frac{1-\cos(2\theta)}{2}$`, r`$\frac{\cos(2\theta)-1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules de linéarisation de base`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^2\theta = \frac{1+\cos(2\theta)}{2}$`, r`$\sin^2\theta = \frac{1-\cos(2\theta)}{2}$`, r`$\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$`, r`$\cos^2\theta = \frac{1-\cos(2\theta)}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sinus carré pi sur quatre`, prompt: r`Calculer $\sin^2\frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Linéarisation de cosinus fois sinus`, prompt: r`Quelle est l'écriture linéarisée de $\cos\theta\sin\theta$ ?`, type: "qcm", options: [r`$\sin(2\theta)$`, r`$\frac{\sin(2\theta)}{2}$`, r`$\frac{\cos(2\theta)}{2}$`, r`$2\sin(2\theta)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de cosinus carré pi sur trois`, prompt: r`Calculer $\cos^2\frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Égalités de linéarisation`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^2\theta = \frac{1+\cos(2\theta)}{2}$`, r`$\sin^2\theta = \frac{1-\cos(2\theta)}{2}$`, r`$\cos^2\theta + \sin^2\theta = 1$`, r`$\cos^2\theta - \sin^2\theta = 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cosinus carré moins sinus carré pi sur huit`, prompt: r`Calculer $\cos^2\frac{\pi}{8} - \sin^2\frac{\pi}{8}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.7071, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Formule de linéarisation de cosinus carré`, prompt: r`L'égalité $\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Solutions de cosinus deux x égal cosinus x`, prompt: r`Quel est l'ensemble des solutions de $\cos(2x) = \cos x$ dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$\{0\}$`, r`$\{0\,;\,\pi\}$`, r`$\{0\,;\,\frac{\pi}{3}\,;\,\frac{5\pi}{3}\}$`, r`$\{0\,;\,\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de cosinus carré pi sur douze`, prompt: r`Calculer $\cos^2\frac{\pi}{12}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.933, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Solutions de cosinus deux x égal cosinus x dans un intervalle`, prompt: r`Quels réels sont solutions de $\cos(2x) = \cos x$ dans $[0\,;\,2\pi[$ ?`, type: "multi", options: [r`$0$`, r`$\frac{2\pi}{3}$`, r`$\frac{4\pi}{3}$`, r`$\frac{\pi}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sinus carré pi sur douze`, prompt: r`Calculer $\sin^2\frac{\pi}{12}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.067, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Plus petite solution positive de cosinus deux x égal cosinus x`, prompt: r`Donner la plus petite solution strictement positive de $\cos(2x) = \cos x$.`, type: "short", answer: { type: "short", accepted: ["2pi/3"] }, difficulty: 4 },
    { title: r`Simplification de cosinus carré moins sinus carré`, prompt: r`Pour tout réel $\theta$, que vaut $\cos^2\theta - \sin^2\theta$ ?`, type: "qcm", options: [r`$\cos(2\theta)$`, r`$1$`, r`$\sin(2\theta)$`, r`$-\cos(2\theta)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus carré moins sinus carré pi sur douze`, prompt: r`Calculer $\cos^2\frac{\pi}{12} - \sin^2\frac{\pi}{12}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Reconnaître les formules de linéarisation`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\frac{1+\cos(2\theta)}{2} = \cos^2\theta$`, r`$\frac{1-\cos(2\theta)}{2} = \sin^2\theta$`, r`$\frac{\sin(2\theta)}{2} = \sin\theta\cos\theta$`, r`$\frac{1+\cos(2\theta)}{2} = \sin^2\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de quatre cosinus carré pi sur huit moins deux`, prompt: r`Calculer $4\cos^2\frac{\pi}{8} - 2$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.414, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Plus grande solution de cosinus deux x égal cosinus x`, prompt: r`Donner la plus grande solution de $\cos(2x) = \cos x$ dans $[0\,;\,2\pi[$.`, type: "short", answer: { type: "short", accepted: ["4pi/3"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p2-s6": [
    { title: r`Forme réduite de a cosinus theta plus b sinus theta`, prompt: r`Pour $(a,b)\ne(0,0)$, $R = \sqrt{a^2+b^2}$ et $\varphi$ tel que $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$, que vaut $a\cos\theta + b\sin\theta$ ?`, type: "qcm", options: [r`$R\cos(\theta-\varphi)$`, r`$R\cos(\theta+\varphi)$`, r`$R\sin(\theta-\varphi)$`, r`$R\sin(\theta+\varphi)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Amplitude de 3 cosinus theta plus 4 sinus theta`, prompt: r`Calculer $R = \sqrt{a^2+b^2}$ pour $a = 3$ et $b = 4$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Réduction de cosinus theta plus sinus theta`, prompt: r`Quelle est la forme réduite de $\cos\theta + \sin\theta$ ?`, type: "qcm", options: [r`$\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$`, r`$2\cos\left(\theta-\frac{\pi}{4}\right)$`, r`$\sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(\theta-\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Paramètres de la réduction`, prompt: r`Pour $a\cos\theta + b\sin\theta = R\cos(\theta-\varphi)$ avec $(a,b)\ne(0,0)$, quelles égalités sont vraies ?`, type: "multi", options: [r`$R = \sqrt{a^2+b^2}$`, r`$\cos\varphi = \frac{a}{R}$`, r`$\sin\varphi = \frac{b}{R}$`, r`$R = a^2+b^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Amplitude de cosinus theta plus racine de 3 sinus theta`, prompt: r`Calculer $R = \sqrt{a^2+b^2}$ pour $a = 1$ et $b = \sqrt3$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Réduction de racine de 3 cosinus theta plus sinus theta`, prompt: r`Quelle est la forme réduite de $\sqrt3\cos\theta + \sin\theta$ ?`, type: "qcm", options: [r`$2\cos\left(\theta+\frac{\pi}{6}\right)$`, r`$2\cos\left(\theta-\frac{\pi}{6}\right)$`, r`$2\cos\left(\theta-\frac{\pi}{3}\right)$`, r`$2\sin\left(\theta-\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Amplitude de 2 cosinus theta moins 2 sinus theta`, prompt: r`Calculer $R = \sqrt{a^2+b^2}$ pour $a = 2$ et $b = -2$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 2.828, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Reconnaître des réductions correctes`, prompt: r`Quelles réductions sont correctes pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$`, r`$\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$`, r`$\sqrt3\cos\theta+\sin\theta = 2\cos\left(\theta-\frac{\pi}{6}\right)$`, r`$\cos\theta-\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Maximum de 5 cosinus theta moins 12 sinus theta`, prompt: r`Quelle est la valeur maximale de $5\cos\theta - 12\sin\theta$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Équation cosinus theta plus sinus theta égal 2`, prompt: r`L'équation $\cos\theta + \sin\theta = 2$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solutions de sinus theta plus cosinus theta égal 1`, prompt: r`Quelles sont les solutions de $\sin\theta + \cos\theta = 1$ ?`, type: "qcm", options: [r`$\theta \equiv \frac{\pi}{4} \pmod{2\pi}$`, r`$\theta \equiv \frac{\pi}{2} \pmod{2\pi}$`, r`$\theta \equiv 0$ ou $\frac{\pi}{4} \pmod{2\pi}$`, r`$\theta \equiv 0$ ou $\frac{\pi}{2} \pmod{2\pi}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Amplitude de cosinus theta moins sinus theta`, prompt: r`Calculer $R = \sqrt{a^2+b^2}$ pour $a = 1$ et $b = -1$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.414, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Équations trigonométriques réductibles`, prompt: r`Quelles équations admettent au moins une solution réelle ?`, type: "multi", options: [r`$\cos\theta + \sin\theta = 1$`, r`$\cos\theta + \sin\theta = \sqrt2$`, r`$\cos\theta + \sin\theta = 0$`, r`$\cos\theta + \sin\theta = 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des solutions de cosinus theta moins sinus theta égal 1`, prompt: r`Résoudre $\cos\theta - \sin\theta = 1$ dans $[0\,;\,2\pi[$ et donner la somme des solutions, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 4.712, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Vérifier une solution de sinus theta plus cosinus theta égal 1`, prompt: r`Le réel $\theta = \frac{\pi}{2}$ est-il solution de $\sin\theta + \cos\theta = 1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Réduction de cosinus theta moins sinus theta`, prompt: r`Quelle est la forme réduite de $\cos\theta - \sin\theta$ ?`, type: "qcm", options: [r`$\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$`, r`$\sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(\theta+\frac{\pi}{4}\right)$`, r`$2\cos\left(\theta+\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus theta plus racine de 3 sinus theta en pi sur 4`, prompt: r`Calculer $\cos\theta + \sqrt3\sin\theta$ pour $\theta = \frac{\pi}{4}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.932, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Propriétés de la réduction`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`pour tous réels $a,b$ non tous nuls, $a\cos\theta+b\sin\theta$ a pour maximum $\sqrt{a^2+b^2}$`, r`$\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$`, r`l'équation $\cos\theta+\sin\theta = 1$ a pour solutions $0$ et $\frac{\pi}{2}$ modulo $2\pi$`, r`l'équation $\cos\theta+\sin\theta = 2$ a une unique solution modulo $2\pi$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Solution de 3 cosinus theta plus 4 sinus theta égal 5`, prompt: r`Résoudre $3\cos\theta + 4\sin\theta = 5$ dans $[0\,;\,2\pi[$ et donner la solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.927, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Solution de cosinus theta plus racine de 3 sinus theta égal 2`, prompt: r`Donner le réel $\theta$ de $[0\,;\,\pi]$ tel que $\cos\theta + \sqrt3\sin\theta = 2$.`, type: "short", answer: { type: "short", accepted: ["pi/3"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s0": [
    { title: r`Énoncé de la formule de Moivre`, prompt: r`Pour tout réel $\theta$ et tout entier $n\in\mathbb{N}$, que vaut $(\cos\theta+i\sin\theta)^n$ ?`, type: "qcm", options: [r`$\cos(n\theta)+i\sin(n\theta)$`, r`$\cos^n\theta+i\sin^n\theta$`, r`$\cos(n\theta)-i\sin(n\theta)$`, r`$n\cos(n\theta)+in\sin(n\theta)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Puissance sixième de cosinus pi sur six plus i sinus pi sur six`, prompt: r`Calculer $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Formule de Moivre pour n égal 2`, prompt: r`Que vaut $(\cos\theta+i\sin\theta)^2$ ?`, type: "qcm", options: [r`$\cos(2\theta)-i\sin(2\theta)$`, r`$\cos^2\theta+i\sin^2\theta$`, r`$\cos(2\theta)+i\sin(2\theta)$`, r`$2\cos(2\theta)+2i\sin(2\theta)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Énoncés équivalents de la formule de Moivre`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ et tout entier $n\in\mathbb{N}$ ?`, type: "multi", options: [r`$(\cos\theta+i\sin\theta)^n = \cos(n\theta)+i\sin(n\theta)$`, r`$(\cos\theta+i\sin\theta)^n = e^{in\theta}$`, r`$\cos(n\theta)+i\sin(n\theta) = (e^{i\theta})^n$`, r`$(\cos\theta+i\sin\theta)^n = \cos^n\theta+i\sin^n\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie réelle de la puissance sixième de cosinus pi sur douze plus i sinus pi sur douze`, prompt: r`Calculer la partie réelle de $\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^6$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Puissance quatrième de cosinus pi sur douze plus i sinus pi sur douze`, prompt: r`Que vaut $\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4$ ?`, type: "qcm", options: [r`$\frac12 - i\frac{\sqrt3}{2}$`, r`$\frac12 + i\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2}+\frac{i}{2}$`, r`$-\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de la puissance quatrième de cosinus pi sur douze plus i sinus pi sur douze`, prompt: r`Calculer la partie réelle de $\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Applications numériques de la formule de Moivre`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = -1$`, r`$\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^4 = -1$`, r`$\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^3 = -1$`, r`$\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)^2 = 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Puissance dixième de cosinus pi sur cinq plus i sinus pi sur cinq`, prompt: r`Calculer $\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Formule de Moivre pour n égal 0`, prompt: r`L'égalité $(\cos\theta+i\sin\theta)^0 = 1$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Puissance deuxième de cosinus pi sur huit plus i sinus pi sur huit`, prompt: r`Que vaut $\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^2$ ?`, type: "qcm", options: [r`$\frac{\sqrt2}{2}-\frac{\sqrt2}{2}i$`, r`$1+i$`, r`$\frac12+\frac{\sqrt3}{2}i$`, r`$\frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle de la puissance dixième de cosinus pi sur quinze plus i sinus pi sur quinze`, prompt: r`Calculer la partie réelle de $\left(\cos\frac{\pi}{15}+i\sin\frac{\pi}{15}\right)^{10}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Puissances d'exponentielles imaginaires`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^2 = \frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$`, r`$\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^3 = i$`, r`$\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^2 = i$`, r`$\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^2 = \frac12+\frac{\sqrt3}{2}i$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie imaginaire de la puissance sixième de cosinus pi sur huit plus i sinus pi sur huit`, prompt: r`Calculer la partie imaginaire de $\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^6$, arrondie à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.7071, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Moivre et puissances des sinus et cosinus`, prompt: r`L'égalité $(\cos\theta+i\sin\theta)^2 = \cos^2\theta+i\sin^2\theta$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Valeur de la puissance dixième de cosinus pi sur cinq plus i sinus pi sur cinq`, prompt: r`Que vaut $\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie imaginaire de la puissance sixième de cosinus pi sur neuf plus i sinus pi sur neuf`, prompt: r`Calculer la partie imaginaire de $\left(\cos\frac{\pi}{9}+i\sin\frac{\pi}{9}\right)^6$, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Puissances remarquables par la formule de Moivre`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = 1$`, r`$\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = -1$`, r`$\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^8 = 1$`, r`$\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^6 = -1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Partie réelle de la puissance quinzième de cosinus pi sur vingt plus i sinus pi sur vingt`, prompt: r`Calculer la partie réelle de $\left(\cos\frac{\pi}{20}+i\sin\frac{\pi}{20}\right)^{15}$, arrondie à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: -0.7071, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Valeur de la puissance septième de cosinus pi sur sept plus i sinus pi sur sept`, prompt: r`Donner la valeur de $\left(\cos\frac{\pi}{7}+i\sin\frac{\pi}{7}\right)^7$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s1": [
    { title: r`Formule de cosinus trois theta`, prompt: r`Pour tout réel $\theta$, que vaut $\cos(3\theta)$ en fonction de $\cos\theta$ ?`, type: "qcm", options: [r`$4\cos^3\theta - 3\cos\theta$`, r`$3\cos\theta - 4\cos^3\theta$`, r`$\cos^3\theta - 3\cos\theta$`, r`$3\cos^3\theta - 4\cos\theta$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de sinus trois theta pour theta égal pi sur six`, prompt: r`Calculer $\sin(3\theta)$ pour $\theta = \frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formule de sinus trois theta`, prompt: r`Pour tout réel $\theta$, que vaut $\sin(3\theta)$ en fonction de $\sin\theta$ ?`, type: "qcm", options: [r`$3\sin\theta + 4\sin^3\theta$`, r`$4\sin^3\theta - 3\sin\theta$`, r`$3\sin\theta - 4\sin^3\theta$`, r`$3\sin^3\theta - 4\sin\theta$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules du double et du triple angle`, prompt: r`Quelles formules sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$`, r`$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$`, r`$\cos(2\theta) = \cos^2\theta - \sin^2\theta$`, r`$\sin(3\theta) = 3\sin\theta + 4\sin^3\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Cosinus trois theta connaissant cosinus theta`, prompt: r`On sait que $\cos\theta = \frac12$. Calculer $\cos(3\theta)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Sinus trois theta en fonction de sinus theta`, prompt: r`Quelle est l'expression de $\sin(3\theta)$ en fonction de $\sin\theta$ uniquement ?`, type: "qcm", options: [r`$4\sin^3\theta - 3\sin\theta$`, r`$3\sin\theta - 4\sin^3\theta$`, r`$3\sin\theta + 4\sin^3\theta$`, r`$\sin^3\theta - 3\sin\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de sinus trois theta pour theta égal pi sur quatre`, prompt: r`Calculer $\sin(3\theta)$ pour $\theta = \frac{\pi}{4}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.7071, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Formules du triple angle et du double angle`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$`, r`$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$`, r`$\cos(2\theta) = 2\cos^2\theta - 1$`, r`$\cos(3\theta) = 3\cos\theta - 4\cos^3\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cosinus trois theta pour theta égal pi sur quatre`, prompt: r`Calculer $\cos(3\theta)$ pour $\theta = \frac{\pi}{4}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: -0.7071, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Formule de cosinus trois theta`, prompt: r`L'égalité $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Cosinus trois theta pour cosinus theta égal racine de 3 sur 2`, prompt: r`On sait que $\cos\theta = \frac{\sqrt3}{2}$. Que vaut $\cos(3\theta)$ ?`, type: "qcm", options: [r`$\frac{\sqrt3}{2}$`, r`$-\frac{\sqrt3}{2}$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de sinus trois theta pour theta égal pi sur trois`, prompt: r`Calculer $\sin(3\theta)$ pour $\theta = \frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Applications numériques du triple angle`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\left(3\times\frac{\pi}{6}\right) = 0$`, r`$\sin\left(3\times\frac{\pi}{6}\right) = 1$`, r`$\cos\left(3\times\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$`, r`$\sin\left(3\times\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sinus trois theta pour theta égal pi sur huit`, prompt: r`Calculer $\sin(3\theta)$ pour $\theta = \frac{\pi}{8}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.9239, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Signe dans la formule de cosinus trois theta`, prompt: r`L'égalité $\cos(3\theta) = 3\cos\theta - 4\cos^3\theta$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Sinus trois theta pour sinus theta égal un demi`, prompt: r`On sait que $\sin\theta = \frac12$. Que vaut $\sin(3\theta)$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus trois theta pour theta égal pi sur huit`, prompt: r`Calculer $\cos(3\theta)$ pour $\theta = \frac{\pi}{8}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.3827, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Développement de cosinus trois theta et sinus trois theta`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(3\theta) = \cos^3\theta - 3\cos\theta\sin^2\theta$`, r`$\sin(3\theta) = 3\cos^2\theta\sin\theta - \sin^3\theta$`, r`$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$`, r`$\sin(3\theta) = 3\sin\theta + 4\sin^3\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de sinus trois theta pour theta égal pi sur dix-huit`, prompt: r`Calculer $\sin(3\theta)$ pour $\theta = \frac{\pi}{18}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Premier zéro de cosinus trois theta`, prompt: r`Donner le plus petit réel $\theta > 0$ tel que $\cos(3\theta) = 0$.`, type: "short", answer: { type: "short", accepted: ["pi/6"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s2": [
    { title: r`Formule d'Euler pour le cosinus`, prompt: r`Pour tout réel $\theta$, que vaut $\cos\theta$ en fonction de $e^{i\theta}$ et $e^{-i\theta}$ ?`, type: "qcm", options: [r`$\frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\frac{e^{i\theta}-e^{-i\theta}}{2}$`, r`$\frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$\frac{e^{i\theta}+e^{-i\theta}}{2i}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de e puissance i pi sur 3 plus e puissance moins i pi sur 3`, prompt: r`Calculer $e^{i\pi/3}+e^{-i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formule d'Euler pour le sinus`, prompt: r`Pour tout réel $\theta$, que vaut $\sin\theta$ en fonction de $e^{i\theta}$ et $e^{-i\theta}$ ?`, type: "qcm", options: [r`$\frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\frac{e^{i\theta}+e^{-i\theta}}{2i}$`, r`$\frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$\frac{e^{i\theta}-e^{-i\theta}}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules d'Euler et définition de l'exponentielle`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$e^{i\theta} = \cos\theta + i\sin\theta$`, r`$\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Partie imaginaire de e puissance i pi sur 2 moins e puissance moins i pi sur 2`, prompt: r`Calculer la partie imaginaire de $e^{i\pi/2}-e^{-i\pi/2}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme de e puissance i theta et de e puissance moins i theta`, prompt: r`Pour tout réel $\theta$, que vaut $e^{i\theta}+e^{-i\theta}$ ?`, type: "qcm", options: [r`$2i\sin\theta$`, r`$2\cos\theta$`, r`$2\sin\theta$`, r`$2i\cos\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de sinus pi sur six par les exponentielles`, prompt: r`Calculer $\frac{e^{i\pi/6}-e^{-i\pi/6}}{2i}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Somme et différence d'exponentielles conjuguées`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$e^{i\theta}+e^{-i\theta} = 2\cos\theta$`, r`$e^{i\theta}-e^{-i\theta} = 2i\sin\theta$`, r`$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$e^{i\theta}-e^{-i\theta} = 2\sin\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cosinus pi sur quatre par les exponentielles`, prompt: r`Calculer $\frac{e^{i\pi/4}+e^{-i\pi/4}}{2}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.7071, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Dénominateur dans la formule d'Euler du sinus`, prompt: r`L'égalité $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur de e puissance i pi sur 3 moins e puissance moins i pi sur 3`, prompt: r`Que vaut $e^{i\pi/3}-e^{-i\pi/3}$ ?`, type: "qcm", options: [r`$\sqrt3$`, r`$-\sqrt3$`, r`$2\sqrt3$`, r`$i\sqrt3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de sinus pi sur douze par les exponentielles`, prompt: r`Calculer $\frac{e^{i\pi/12}-e^{-i\pi/12}}{2i}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.2588, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Applications numériques des formules d'Euler`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{3} = \frac{e^{i\pi/3}+e^{-i\pi/3}}{2}$`, r`$\sin\frac{\pi}{6} = \frac{e^{i\pi/6}-e^{-i\pi/6}}{2i}$`, r`$e^{i\pi}+e^{-i\pi} = -2$`, r`$e^{i\pi/2}-e^{-i\pi/2} = 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de e puissance i pi sur 4 plus e puissance moins i pi sur 4`, prompt: r`Calculer $e^{i\pi/4}+e^{-i\pi/4}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.414, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formule d'Euler pour le sinus`, prompt: r`L'égalité $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de e puissance i pi sur 2 plus e puissance moins i pi sur 2`, prompt: r`Que vaut $e^{i\pi/2}+e^{-i\pi/2}$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$2i$`, r`$-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de sinus pi sur trois par les exponentielles`, prompt: r`Calculer $\frac{e^{i\pi/3}-e^{-i\pi/3}}{2i}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Formules d'Euler et exponentielle imaginaire`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$e^{i\theta} = \cos\theta+i\sin\theta$`, r`$\cos\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de cosinus pi sur huit par les exponentielles`, prompt: r`Calculer $\frac{e^{i\pi/8}+e^{-i\pi/8}}{2}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.9239, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Valeur de la moyenne de e puissance i pi et de e puissance moins i pi`, prompt: r`Donner la valeur de $\frac{e^{i\pi}+e^{-i\pi}}{2}$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s3": [
    { title: r`Linéarisation de cosinus cube`, prompt: r`Quelle est l'écriture linéarisée de $\cos^3\theta$ ?`, type: "qcm", options: [r`$\frac{3\cos\theta+\cos(3\theta)}{4}$`, r`$\frac{3\cos\theta-\cos(3\theta)}{4}$`, r`$\frac{\cos\theta+3\cos(3\theta)}{4}$`, r`$\frac{3\sin\theta-\sin(3\theta)}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cosinus cube pi sur trois`, prompt: r`Calculer $\cos^3\frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Linéarisation de sinus cube`, prompt: r`Quelle est l'écriture linéarisée de $\sin^3\theta$ ?`, type: "qcm", options: [r`$\frac{3\sin\theta+\sin(3\theta)}{4}$`, r`$\frac{3\sin\theta-\sin(3\theta)}{2}$`, r`$\frac{3\sin\theta-\sin(3\theta)}{4}$`, r`$\frac{3\cos\theta-\cos(3\theta)}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Linéarisations de cosinus cube, sinus cube et sinus puissance quatre`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$`, r`$\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$`, r`$\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\cos^3\theta = \frac{3\cos\theta-\cos(3\theta)}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sinus cube pi sur deux`, prompt: r`Calculer $\sin^3\frac{\pi}{2}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Linéarisation de sinus puissance quatre`, prompt: r`Quelle est l'écriture linéarisée de $\sin^4\theta$ ?`, type: "qcm", options: [r`$\frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\frac{3-4\cos(2\theta)-\cos(4\theta)}{8}$`, r`$\frac{1-\cos(4\theta)}{8}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de cosinus cube pi sur six`, prompt: r`Calculer $\cos^3\frac{\pi}{6}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.6495, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Formules de linéarisation du cube et de la puissance quatre`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$`, r`$\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$`, r`$\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\sin^3\theta = \frac{3\sin\theta+\sin(3\theta)}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sinus puissance quatre pi sur six`, prompt: r`Calculer $\sin^4\frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Formule de linéarisation de cosinus cube`, prompt: r`L'égalité $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Valeur exacte de cosinus cube pi sur quatre`, prompt: r`Que vaut $\cos^3\frac{\pi}{4}$ ?`, type: "qcm", options: [r`$\frac{\sqrt2}{2}$`, r`$\frac{\sqrt2}{8}$`, r`$\frac{3\sqrt2}{4}$`, r`$\frac{\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de sinus puissance quatre pi sur quatre`, prompt: r`Calculer $\sin^4\frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Applications numériques des linéarisations`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos^3\frac{\pi}{3} = \frac18$`, r`$\sin^3\frac{\pi}{6} = \frac18$`, r`$\sin^4\frac{\pi}{2} = 1$`, r`$\cos^3\frac{\pi}{4} = \frac{\sqrt2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sinus puissance quatre pi sur trois`, prompt: r`Calculer $\sin^4\frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 0.5625 }, difficulty: 4 },
    { title: r`Signe dans la linéarisation de sinus cube`, prompt: r`L'égalité $\sin^3\theta = \frac{3\sin\theta+\sin(3\theta)}{4}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Valeur exacte de sinus cube pi sur trois`, prompt: r`Que vaut $\sin^3\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$\frac{3\sqrt3}{8}$`, r`$\frac{\sqrt3}{8}$`, r`$\frac{3\sqrt3}{4}$`, r`$\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus cube pi sur quatre approchée`, prompt: r`Calculer $\cos^3\frac{\pi}{4}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.3536, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Linéarisations du cube et de la puissance quatre`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$`, r`$\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$`, r`$\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\cos^3\theta = \frac{\cos(3\theta)-3\cos\theta}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de cosinus cube pi sur douze`, prompt: r`Calculer $\cos^3\frac{\pi}{12}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.9012, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Valeur exacte de cosinus cube pi`, prompt: r`Donner la valeur exacte de $\cos^3\pi$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s4": [
    { title: r`Linéarisation de cosinus puissance quatre`, prompt: r`Quelle est l'écriture linéarisée de $\cos^4\theta$ ?`, type: "qcm", options: [r`$\frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\frac{3+4\cos(2\theta)-\cos(4\theta)}{8}$`, r`$\frac{1+\cos(4\theta)}{8}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cosinus puissance quatre pi sur six`, prompt: r`Calculer $\cos^4\frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 0.5625 }, difficulty: 1 },
    { title: r`Linéarisation de cosinus carré fois sinus carré`, prompt: r`Quelle est l'écriture linéarisée de $\cos^2\theta\sin^2\theta$ ?`, type: "qcm", options: [r`$\frac{1+\cos(4\theta)}{8}$`, r`$\frac{1-\cos(2\theta)}{8}$`, r`$\frac{1-\cos(4\theta)}{8}$`, r`$\frac{1-\cos(4\theta)}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Autres formules de linéarisation`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$`, r`$\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$`, r`$\cos^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de cosinus carré fois sinus carré pi sur six`, prompt: r`Calculer $\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 2 },
    { title: r`Linéarisation de sinus cube fois cosinus`, prompt: r`Quelle est l'écriture linéarisée de $\sin^3\theta\cos\theta$ ?`, type: "qcm", options: [r`$\frac14\sin(2\theta)+\frac18\sin(4\theta)$`, r`$\frac14\sin(2\theta)-\frac18\sin(4\theta)$`, r`$\frac12\sin(2\theta)-\frac14\sin(4\theta)$`, r`$\frac14\sin(4\theta)-\frac18\sin(2\theta)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de cosinus puissance quatre pi sur quatre`, prompt: r`Calculer $\cos^4\frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Reconnaître les autres linéarisations`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$`, r`$\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$`, r`$\cos^2\theta\sin^2\theta = \frac{1+\cos(4\theta)}{8}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sinus cube fois cosinus pi sur six`, prompt: r`Calculer $\sin^3\frac{\pi}{6}\cos\frac{\pi}{6}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.1083, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Formule de cosinus puissance quatre`, prompt: r`L'égalité $\cos^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur de cosinus puissance quatre pi sur trois`, prompt: r`Que vaut $\cos^4\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac14$`, r`$\frac18$`, r`$\frac{1}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de cosinus carré fois sinus carré pi sur huit`, prompt: r`Calculer $\cos^2\frac{\pi}{8}\sin^2\frac{\pi}{8}$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Applications numériques des autres linéarisations`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos^4\frac{\pi}{3} = \frac{1}{16}$`, r`$\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \frac{3}{16}$`, r`$\sin^3\frac{\pi}{6}\cos\frac{\pi}{6} = \frac{\sqrt3}{16}$`, r`$\cos^4\frac{\pi}{4} = \frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sinus cube fois cosinus pi sur trois`, prompt: r`Calculer $\sin^3\frac{\pi}{3}\cos\frac{\pi}{3}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.3248, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formule de cosinus carré fois sinus carré`, prompt: r`L'égalité $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ est-elle vraie pour tout réel $\theta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur exacte de sinus cube fois cosinus pi sur trois`, prompt: r`Que vaut $\sin^3\frac{\pi}{3}\cos\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$\frac{3\sqrt3}{16}$`, r`$\frac{\sqrt3}{16}$`, r`$\frac{3\sqrt3}{8}$`, r`$\frac{3\sqrt3}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus puissance quatre pi sur douze`, prompt: r`Calculer $\cos^4\frac{\pi}{12}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.8705, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Autres linéarisations et signes`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$`, r`$\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$`, r`$\cos^4\theta = \frac{3+4\cos(2\theta)-\cos(4\theta)}{8}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de sinus cube fois cosinus pi sur douze`, prompt: r`Calculer $\sin^3\frac{\pi}{12}\cos\frac{\pi}{12}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.0167, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Valeur de sinus cube fois cosinus pi sur deux`, prompt: r`Donner la valeur de $\sin^3\frac{\pi}{2}\cos\frac{\pi}{2}$.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s5": [
    { title: r`Factorisation de cosinus p plus cosinus q`, prompt: r`Pour tous réels $p$ et $q$, que vaut $\cos p+\cos q$ ?`, type: "qcm", options: [r`$2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$2\cos\frac{p+q}{2}\sin\frac{p-q}{2}$`, r`$2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cosinus pi sur trois plus cosinus pi sur six`, prompt: r`Calculer $\cos\frac{\pi}{3}+\cos\frac{\pi}{6}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.366, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Factorisation de sinus p plus sinus q`, prompt: r`Pour tous réels $p$ et $q$, que vaut $\sin p+\sin q$ ?`, type: "qcm", options: [r`$2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$`, r`$2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$2\cos\frac{p+q}{2}\sin\frac{p-q}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formules de factorisation`, prompt: r`Quelles égalités sont vraies pour tous réels $p$ et $q$ ?`, type: "multi", options: [r`$\cos p+\cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$\sin p+\sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$\sin p-\sin q = 2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$`, r`$\cos p-\cos q = 2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de cosinus trois theta plus cosinus theta en pi sur six`, prompt: r`Calculer $\cos(3\theta)+\cos\theta$ pour $\theta = \frac{\pi}{6}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Factorisation de cosinus p moins cosinus q`, prompt: r`Pour tous réels $p$ et $q$, que vaut $\cos p-\cos q$ ?`, type: "qcm", options: [r`$2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$`, r`$-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$`, r`$-2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$2\cos\frac{p+q}{2}\sin\frac{p-q}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de sinus pi sur trois moins sinus pi sur six`, prompt: r`Calculer $\sin\frac{\pi}{3}-\sin\frac{\pi}{6}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.366, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Factorisations trigonométriques usuelles`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$`, r`$\sin(3\theta)-\sin\theta = 2\sin\theta\cos(2\theta)$`, r`$\sin\theta+\sin(2\theta)+\sin(3\theta) = \sin(2\theta)(1+2\cos\theta)$`, r`$\cos(3\theta)+\cos\theta = 2\sin(2\theta)\sin\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sinus pi sur quatre plus sinus pi sur douze`, prompt: r`Calculer $\sin\frac{\pi}{4}+\sin\frac{\pi}{12}$, arrondi à quatre décimales.`, type: "numeric", answer: { type: "numeric", value: 0.9659, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Formule de cosinus p moins cosinus q`, prompt: r`L'égalité $\cos p-\cos q = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$ est-elle vraie pour tous réels $p$ et $q$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Factorisation de sinus p moins sinus q`, prompt: r`Pour tous réels $p$ et $q$, que vaut $\sin p-\sin q$ ?`, type: "qcm", options: [r`$2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$`, r`$2\cos\frac{p-q}{2}\cos\frac{p+q}{2}$`, r`$-2\sin\frac{p-q}{2}\sin\frac{p+q}{2}$`, r`$2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de cosinus pi sur trois moins cosinus pi sur six`, prompt: r`Calculer $\cos\frac{\pi}{3}-\cos\frac{\pi}{6}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: -0.366, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Factorisations numériques`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{3}+\cos\frac{\pi}{6} = 2\cos\frac{\pi}{4}\cos\frac{\pi}{12}$`, r`$\sin\frac{\pi}{3}-\sin\frac{\pi}{6} = 2\sin\frac{\pi}{12}\cos\frac{\pi}{4}$`, r`$\sin\frac{\pi}{3}+\sin\frac{\pi}{6} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{12}$`, r`$\cos\frac{\pi}{3}-\cos\frac{\pi}{6} = 2\sin\frac{\pi}{4}\sin\frac{\pi}{12}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sinus pi sur trois moins sinus pi sur quatre`, prompt: r`Calculer $\sin\frac{\pi}{3}-\sin\frac{\pi}{4}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 0.159, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formule de cosinus p plus cosinus q`, prompt: r`L'égalité $\cos p+\cos q = 2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$ est-elle vraie pour tous réels $p$ et $q$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Factorisation de cosinus trois theta plus cosinus theta`, prompt: r`Pour tout réel $\theta$, que vaut $\cos(3\theta)+\cos\theta$ ?`, type: "qcm", options: [r`$2\cos(2\theta)\cos\theta$`, r`$2\sin(2\theta)\sin\theta$`, r`$2\cos(2\theta)\sin\theta$`, r`$2\sin(2\theta)\cos\theta$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de sinus pi sur trois plus sinus deux pi sur trois`, prompt: r`Calculer $\sin\frac{\pi}{3}+\sin\frac{2\pi}{3}$, arrondi à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.732, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Factorisations et somme de sinus`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$`, r`$\sin(3\theta)-\sin\theta = 2\sin\theta\cos(2\theta)$`, r`$\sin\theta+\sin(2\theta)+\sin(3\theta) = \sin(2\theta)(1+2\cos\theta)$`, r`$\sin(3\theta)-\sin\theta = 2\cos\theta\sin(2\theta)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de cosinus pi sur trois plus cosinus deux pi sur trois`, prompt: r`Calculer $\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Plus petite solution de sinus trois theta égal sinus theta`, prompt: r`Donner la plus petite solution strictement positive de $\sin(3\theta) = \sin\theta$.`, type: "short", answer: { type: "short", accepted: ["pi/4"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p3-s6": [
    { title: r`Réduction de l'équation a cosinus theta plus b sinus theta égal c`, prompt: r`Pour $(a,b)\ne(0,0)$, $R = \sqrt{a^2+b^2}$ et $\varphi$ tel que $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$, à quoi l'équation $a\cos\theta+b\sin\theta = c$ est-elle équivalente ?`, type: "qcm", options: [r`$R\cos(\theta-\varphi) = c$, soit $\cos(\theta-\varphi) = \frac{c}{R}$`, r`$R\sin(\theta-\varphi) = c$, soit $\sin(\theta-\varphi) = \frac{c}{R}$`, r`$R\cos(\theta+\varphi) = c$, soit $\cos(\theta+\varphi) = \frac{c}{R}$`, r`$R\cos(\theta-\varphi) = c$, soit $\cos(\theta-\varphi) = cR$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de cosinus theta plus racine de 3 sinus theta égal 1`, prompt: r`Combien de solutions l'équation $\cos\theta+\sqrt3\sin\theta = 1$ admet-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions de cosinus theta plus racine de 3 sinus theta égal 1`, prompt: r`Quel est l'ensemble des solutions de $\cos\theta+\sqrt3\sin\theta = 1$ dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$\{0\,;\,\frac{\pi}{3}\}$`, r`$\{\frac{\pi}{3}\}$`, r`$\{0\,;\,\frac{2\pi}{3}\}$`, r`$\{\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Équations réductibles ayant des solutions`, prompt: r`Quelles équations admettent au moins une solution réelle ?`, type: "multi", options: [r`$\cos\theta+\sqrt3\sin\theta = 1$`, r`$\cos\theta+\sqrt3\sin\theta = 2$`, r`$\cos\theta+\sqrt3\sin\theta = -2$`, r`$\cos\theta+\sqrt3\sin\theta = 3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Solution de cosinus theta plus racine de 3 sinus theta égal 2`, prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos\theta+\sqrt3\sin\theta = 2$ et donner la solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.047, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Solutions de cosinus theta moins sinus theta égal 1`, prompt: r`Quel est l'ensemble des solutions de $\cos\theta-\sin\theta = 1$ dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$\{0\,;\,\frac{\pi}{2}\}$`, r`$\{0\,;\,\frac{3\pi}{2}\}$`, r`$\{\frac{\pi}{2}\,;\,\frac{3\pi}{2}\}$`, r`$\{0\,;\,\pi\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des solutions de cosinus theta moins sinus theta égal 1`, prompt: r`Résoudre $\cos\theta-\sin\theta = 1$ dans $[0\,;\,2\pi[$ et donner la somme des solutions, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 4.712, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Propriétés de l'équation cosinus theta moins sinus theta égal 1`, prompt: r`Quelles affirmations sont vraies pour l'équation $\cos\theta-\sin\theta = 1$ ?`, type: "multi", options: [r`l'équation est équivalente à $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$`, r`l'équation admet exactement deux solutions dans $[0\,;\,2\pi[$`, r`$0$ est une solution`, r`$\frac{3\pi}{2}$ n'est pas une solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme des solutions de sinus theta plus cosinus theta égal 1`, prompt: r`Résoudre $\sin\theta+\cos\theta = 1$ dans $[0\,;\,2\pi[$ et donner la somme des solutions, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 1.571, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Équation cosinus theta plus racine de 3 sinus theta égal 3`, prompt: r`L'équation $\cos\theta+\sqrt3\sin\theta = 3$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solutions de 3 cosinus theta plus 4 sinus theta égal 5`, prompt: r`Pour $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$, quelles sont les solutions de $3\cos\theta+4\sin\theta = 5$ ?`, type: "qcm", options: [r`$\theta\equiv\varphi+\frac{\pi}{2}\pmod{2\pi}$`, r`$\theta\equiv\varphi+\pi\pmod{2\pi}$`, r`$\theta\equiv-\varphi\pmod{2\pi}$`, r`$\theta\equiv\varphi\pmod{2\pi}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petite solution de cosinus theta plus racine de 3 sinus theta égal 0`, prompt: r`Résoudre $\cos\theta+\sqrt3\sin\theta = 0$ dans $[0\,;\,2\pi[$ et donner la plus petite solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 2.618, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Propriétés de l'équation 3 cosinus theta plus 4 sinus theta égal 5`, prompt: r`Quelles affirmations sont vraies pour l'équation $3\cos\theta+4\sin\theta = 5$ ?`, type: "multi", options: [r`$R = 5$`, r`l'équation est équivalente à $5\cos(\theta-\varphi) = 5$ avec $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$`, r`les solutions sont $\theta\equiv\varphi\pmod{2\pi}$`, r`l'équation n'admet aucune solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petite solution de 3 cosinus theta plus 4 sinus theta égal 0`, prompt: r`Résoudre $3\cos\theta+4\sin\theta = 0$ dans $[0\,;\,2\pi[$ et donner la plus petite solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 2.498, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Existence de solutions de 3 cosinus theta plus 4 sinus theta égal 5`, prompt: r`L'équation $3\cos\theta+4\sin\theta = 5$ admet-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Solutions de cosinus theta plus racine de 3 sinus theta égal moins 2`, prompt: r`Quel est l'ensemble des solutions de $\cos\theta+\sqrt3\sin\theta = -2$ dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$\{\frac{4\pi}{3}\}$`, r`$\{\frac{2\pi}{3}\}$`, r`$\{\frac{\pi}{3}\}$`, r`$\{\frac{5\pi}{3}\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Solution de cosinus theta plus racine de 3 sinus theta égal moins 2`, prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $\cos\theta+\sqrt3\sin\theta = -2$ et donner la solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 4.189, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Propriétés de l'équation cosinus theta plus racine de 3 sinus theta égal moins 2`, prompt: r`Quelles affirmations sont vraies pour l'équation $\cos\theta+\sqrt3\sin\theta = -2$ ?`, type: "multi", options: [r`$R = 2$`, r`l'équation est équivalente à $2\cos\left(\theta-\frac{\pi}{3}\right) = -2$`, r`les solutions sont $\theta\equiv\frac{4\pi}{3}\pmod{2\pi}$`, r`l'équation admet deux solutions dans $[0\,;\,2\pi[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Solution de 3 cosinus theta plus 4 sinus theta égal moins 5`, prompt: r`Résoudre $3\cos\theta+4\sin\theta = -5$ dans $[0\,;\,2\pi[$ et donner la solution, arrondie à trois décimales.`, type: "numeric", answer: { type: "numeric", value: 4.069, tolerance: 0.001 }, difficulty: 6 },
    { title: r`Solution de cosinus theta plus racine de 3 sinus theta égal 2 dans l'intervalle`, prompt: r`Donner la solution dans $[0\,;\,2\pi[$ de l'équation $\cos\theta+\sqrt3\sin\theta = 2$.`, type: "short", answer: { type: "short", accepted: ["pi/3"] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p4-s0": [
    { title: r`Nombre de racines cubiques de $8$`, prompt: r`L'équation $z^3=8$ admet dans $\mathbb{C}$ un certain nombre de solutions. Combien ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Définition des racines $n$-ièmes`, prompt: r`Pour $n\ge2$ et $z_0\in\mathbb{C}^*$, les racines $n$-ièmes de $z_0$ sont les solutions de l'équation :`, type: "qcm", options: [r`$z+z_0=n$`, r`$z^n=0$`, r`$z^n=z_0$`, r`$nz=z_0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`$1$ est-il racine quatrième de $1$ ?`, prompt: r`Le nombre $1$ est-il une racine quatrième de $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`$i$ est-il racine quatrième de $1$ ?`, prompt: r`Le nombre $i$ est une racine quatrième de $1$. Quelle est la valeur de $i^4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^n=z_0$`, prompt: r`Pour $z_0\in\mathbb{C}^*$ et $n\ge2$, l'équation $z^n=z_0$ admet dans $\mathbb{C}$ :`, type: "qcm", options: [r`exactement $n$ solutions distinctes`, r`une seule solution`, r`au plus deux solutions`, r`une infinité de solutions`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de solutions de $z^5=1+i$`, prompt: r`Combien de solutions distinctes l'équation $z^5=1+i$ admet-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Racine cubique de $2i$`, prompt: r`Le nombre $2i$ est une racine cubique de :`, type: "qcm", options: [r`$8i$`, r`$-8i$`, r`$8$`, r`$-8$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`$2i$ est-il racine cubique de $8i$ ?`, prompt: r`Le nombre $2i$ est-il une racine cubique de $8i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Racines quatrièmes de $1$`, prompt: r`Cocher les nombres qui sont des racines quatrièmes de $1$.`, type: "multi", options: [r`$1$`, r`$i$`, r`$1+i$`, r`$-1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de racines sixièmes de $-1$`, prompt: r`Combien de solutions distinctes l'équation $z^6=-1$ admet-elle dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie imaginaire de $(\sqrt3+i)^3$`, prompt: r`Quelle est la partie imaginaire du nombre $(\sqrt3+i)^3$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Racines cubiques de l'unité`, prompt: r`Parmi les nombres suivants, lequel n'est pas une racine cubique de l'unité ?`, type: "qcm", options: [r`$1$`, r`$j=e^{i\frac{2\pi}{3}}$`, r`$-1$`, r`$j^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`$1+i$ est-il racine quatrième de $-4$ ?`, prompt: r`Le nombre $1+i$ est-il une racine quatrième de $-4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Racines cubiques de $8$`, prompt: r`Cocher les nombres qui sont des racines cubiques de $8$.`, type: "multi", options: [r`$2$`, r`$-1+i\sqrt3$`, r`$2i$`, r`$-1-i\sqrt3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Puissance quatrième de $1-i$`, prompt: r`Quelle est la valeur de $(1-i)^4$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Partie réelle de $(2e^{i\pi/3})^3$`, prompt: r`Quelle est la partie réelle du nombre $(2e^{i\pi/3})^3$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
    { title: r`Pourquoi $\sqrt[3]{8i}$ ne définit pas une unique solution`, prompt: r`Un élève affirme que $z^3=8i$ a une seule solution, à savoir $\sqrt[3]{8i}$. Pourquoi ce raisonnement est-il faux ?`, type: "qcm", options: [r`car $8i=0$`, r`car il n'existe pas de fonction racine cubique unique sur $\mathbb{C}$ : l'équation possède toujours trois solutions distinctes`, r`car $z^3=8i$ n'a aucune solution`, r`car $\sqrt[3]{8i}$ est réel`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Nombre de solutions de $z^4=2$`, prompt: r`L'équation $z^4=2$ admet-elle exactement quatre solutions distinctes dans $\mathbb{C}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés des racines $n$-ièmes`, prompt: r`Cocher les affirmations vraies pour $n\ge2$ et $z_0\in\mathbb{C}^*$.`, type: "multi", options: [r`l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes`, r`les racines $n$-ièmes de $z_0$ sont toutes de module $1$`, r`si $z$ est solution de $z^n=z_0$, alors $z\ne0$`, r`l'équation $z^n=1$ admet exactement $n$ solutions distinctes`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Puissance huitième de $\sqrt2 e^{i\pi/4}$`, prompt: r`Quelle est la valeur de $(\sqrt2\,e^{i\pi/4})^8$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p4-s1": [
    { title: r`Module des racines carrées de $9$`, prompt: r`L'équation $z^2=9$ admet pour solutions $3$ et $-3$. Quel est le module de ces solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formule des racines $n$-ièmes`, prompt: r`Soit $z_0=r_0e^{i\theta_0}$ avec $r_0>0$. Les racines $n$-ièmes de $z_0$ sont les nombres :`, type: "qcm", options: [r`$r_0^n\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$`, r`$r_0^{1/n}\exp\left(i\frac{\theta_0}{n}\right)$`, r`$r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$, $k=0,\dots,n-1$`, r`$r_0^{1/n}\exp\left(i(\theta_0+2k\pi)\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`$2e^{i\pi/6}$ est-il racine cubique de $8i$ ?`, prompt: r`Le nombre $2e^{i\pi/6}$ est-il une racine cubique de $8i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Racine quatrième positive de $16$`, prompt: r`Quelle est la valeur du réel positif $r$ tel que $r^4=16$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Racines carrées de $4i$`, prompt: r`Les solutions dans $\mathbb{C}$ de l'équation $z^2=4i$ sont :`, type: "qcm", options: [r`$1+i$ et $-1-i$`, r`$2+2i$ et $-2-2i$`, r`$\sqrt2-i\sqrt2$ et $-\sqrt2+i\sqrt2$`, r`$\sqrt2+i\sqrt2$ et $-\sqrt2-i\sqrt2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Partie réelle d'une racine cubique de $8$`, prompt: r`L'une des racines cubiques de $8$ est $2e^{i2\pi/3}$. Quelle est sa partie réelle ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Racines quatrièmes de $16e^{i\pi}$`, prompt: r`Les racines quatrièmes du nombre $16e^{i\pi}$ sont :`, type: "qcm", options: [r`$4e^{i\pi/4}$, $4e^{i3\pi/4}$, $4e^{i5\pi/4}$, $4e^{i7\pi/4}$`, r`$2e^{i\pi/4}$, $2e^{i3\pi/4}$, $2e^{i5\pi/4}$, $2e^{i7\pi/4}$`, r`$2e^{i\pi/2}$, $2e^{i3\pi/2}$, $2e^{i5\pi/2}$, $2e^{i7\pi/2}$`, r`$2e^{i\pi}$, $2e^{i2\pi}$, $2e^{i3\pi}$, $2e^{i4\pi}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racines cubiques de $8i$`, prompt: r`Les racines cubiques de $8i$ sont-elles $2$, $2e^{i2\pi/3}$ et $2e^{i4\pi/3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Racines cubiques de $27$`, prompt: r`Cocher les nombres qui sont des racines cubiques de $27$.`, type: "multi", options: [r`$3$`, r`$-\frac32+i\frac{3\sqrt3}{2}$`, r`$-3$`, r`$-\frac32-i\frac{3\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Module des racines $n$-ièmes`, prompt: r`Soit $z_0=r_0e^{i\theta_0}$ avec $r_0>0$. Les racines $n$-ièmes de $z_0$ ont toutes pour module :`, type: "qcm", options: [r`$r_0$`, r`$r_0^n$`, r`$nr_0$`, r`$r_0^{1/n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'une racine sixième de $64$`, prompt: r`L'équation $z^6=64$ admet pour racine $2e^{i\pi/3}$. Quelle est sa partie réelle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Racines cubiques de $-8i$`, prompt: r`Les solutions dans $\mathbb{C}$ de l'équation $z^3=-8i$ sont :`, type: "qcm", options: [r`$2i$, $-\sqrt3-i$, $\sqrt3-i$`, r`$-2i$, $-\sqrt3+i$, $\sqrt3+i$`, r`$2i$, $\sqrt3+i$, $-\sqrt3+i$`, r`$2$, $2j$, $2j^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`$-1+i\sqrt3$ est-il racine cubique de $8$ ?`, prompt: r`Le nombre $-1+i\sqrt3$ est-il une racine cubique de $8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Racines quatrièmes de $16$`, prompt: r`Cocher les nombres qui sont des racines quatrièmes de $16$.`, type: "multi", options: [r`$2$`, r`$1+i$`, r`$-2i$`, r`$2i$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Partie réelle d'une racine quatrième de $-4$`, prompt: r`Parmi les racines quatrièmes de $-4$, quelle est la partie réelle de celle d'argument $3\pi/4$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Partie imaginaire d'une racine quatrième de $-64$`, prompt: r`Parmi les racines quatrièmes de $-64$, quelle est la partie imaginaire de celle d'argument $3\pi/4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Égalité de deux racines $\zeta_k$ et $\zeta_{k'}$`, prompt: r`Soit $\zeta_k=r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$. Deux entiers $k$ et $k'$ donnent la même racine si et seulement si :`, type: "qcm", options: [r`$k\equiv k' \pmod n$`, r`$k=k'$`, r`$k\equiv k' \pmod{2n}$`, r`$k+k'=n$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`$1+i$ est-il racine carrée de $2i$ ?`, prompt: r`Le nombre $1+i$ est-il une racine carrée de $2i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés des racines $n$-ièmes`, prompt: r`Cocher les affirmations vraies pour $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $n\ge2$.`, type: "multi", options: [r`si $\zeta$ est une racine $n$-ième de $z_0$, alors $\zeta^n=z_0$`, r`les racines $n$-ièmes de $z_0$ ont toutes pour module $r_0^{1/n}$`, r`l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes`, r`toutes les racines $n$-ièmes de $z_0$ ont pour argument $\frac{\theta_0}{n}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Puissance sixième de $2e^{i\pi/6}$`, prompt: r`Quelle est la valeur de $(2e^{i\pi/6})^6$ ?`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p4-s2": [
    { title: r`Rayon du cercle des racines cubiques de $64$`, prompt: r`Les images des racines cubiques de $64$ forment un triangle équilatéral inscrit dans un cercle de centre $O$. Quel est le rayon de ce cercle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Polygone formé par les racines cinquièmes`, prompt: r`Soit $z_0\in\mathbb{C}^*$. Les images des racines cinquièmes de $z_0$ forment :`, type: "qcm", options: [r`un carré`, r`un pentagone régulier inscrit dans un cercle de centre $O$`, r`un triangle équilatéral`, r`un segment`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Racines quatrièmes de $16$ sur un même cercle`, prompt: r`Les points d'affixes des racines quatrièmes de $16$ sont-ils situés sur un même cercle de centre $O$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Rayon du cercle des racines cinquièmes de $32$`, prompt: r`Quel est le rayon du cercle de centre $O$ sur lequel se trouvent les points d'affixes des racines cinquièmes de $32$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Configuration des racines cubiques de $8i$`, prompt: r`Dans le plan complexe, les images des racines cubiques de $8i$ sont les sommets :`, type: "qcm", options: [r`d'un carré de centre $O$ et de rayon $2$`, r`d'un triangle équilatéral de centre $O$ et de rayon $8$`, r`d'un triangle équilatéral de centre $O$ et de rayon $2$`, r`d'un segment`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rayon du cercle des racines quatrièmes de $81$`, prompt: r`Quel est le rayon du cercle de centre $O$ sur lequel se trouvent les points d'affixes des racines quatrièmes de $81$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Rapport de deux racines consécutives`, prompt: r`Soit $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $\zeta_k$ ses racines $n$-ièmes. Le rapport $\frac{\zeta_{k+1}}{\zeta_k}$ est égal à :`, type: "qcm", options: [r`$e^{i\frac{2\pi}{n}}$`, r`$e^{i\frac{\pi}{n}}$`, r`$e^{i\frac{\theta_0}{n}}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Alignement des racines sixièmes de $64$`, prompt: r`Les points d'affixes des racines sixièmes de $64$ sont-ils alignés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Interprétation géométrique générale`, prompt: r`Cocher les affirmations vraies sur les images des racines $n$-ièmes de $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $n\ge3$.`, type: "multi", options: [r`elles sont situées sur le cercle de centre $O$ et de rayon $r_0^{1/n}$`, r`elles forment un polygone régulier à $n$ sommets`, r`elles sont toutes alignées`, r`deux points consécutifs sont séparés par un angle au centre de $\frac{2\pi}{n}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Configuration des racines quatrièmes de $-4$`, prompt: r`Les images des racines quatrièmes de $-4$ forment :`, type: "qcm", options: [r`un carré de centre $O$ et de rayon $2$`, r`un carré de centre $O$ et de rayon $\sqrt2$`, r`un rectangle non carré`, r`un losange non carré`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Aire du carré des racines quatrièmes de $16$`, prompt: r`Les images des racines quatrièmes de $16$ forment un carré. Quelle est l'aire de ce carré ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Centre du polygone des racines $n$-ièmes`, prompt: r`Les images des racines $n$-ièmes de $z_0\in\mathbb{C}^*$ forment un polygone régulier. Son centre est :`, type: "qcm", options: [r`le point d'affixe $z_0$`, r`un sommet du polygone`, r`le point d'affixe $\zeta_0$`, r`l'origine $O$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Triangle des racines cubiques de $27$`, prompt: r`Les points d'affixes des racines cubiques de $27$ forment-ils un triangle équilatéral de centre $O$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Racines quatrièmes de $16$ : configuration`, prompt: r`Cocher les affirmations vraies sur les images des racines quatrièmes de $16$.`, type: "multi", options: [r`le cercle circonscrit a pour rayon $2$`, r`les points sont situés sur le cercle de rayon $16$`, r`les points forment un carré de centre $O$`, r`les points ont pour affixes $2$, $2i$, $-2$ et $-2i$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Diagonale du carré des racines quatrièmes de $16e^{i\pi}$`, prompt: r`Les images des racines quatrièmes de $16e^{i\pi}$ forment un carré. Quelle est la longueur de la diagonale de ce carré ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Côté de l'hexagone des racines sixièmes de $64$`, prompt: r`Les images des racines sixièmes de $64$ forment un hexagone régulier. Quelle est la longueur du côté de cet hexagone ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Passage d'une racine à la suivante`, prompt: r`Soit $\zeta_0,\dots,\zeta_{n-1}$ les racines $n$-ièmes de $z_0\in\mathbb{C}^*$. Pour tout $k$, le point d'affixe $\zeta_{k+1}$ se déduit du point d'affixe $\zeta_k$ par :`, type: "qcm", options: [r`la translation de vecteur d'affixe $1$`, r`l'homothétie de centre $O$ et de rapport $2$`, r`la rotation de centre $O$ et d'angle $\frac{2\pi}{n}$`, r`la symétrie par rapport à l'axe réel`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Racines quatrièmes de $i$`, prompt: r`Les points d'affixes des racines quatrièmes de $i$ forment-ils un carré de centre $O$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse géométrique`, prompt: r`Cocher les affirmations vraies sur les racines $n$-ièmes de $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $n\ge2$.`, type: "multi", options: [r`le rapport de deux racines consécutives est $e^{i\frac{2\pi}{n}}$`, r`le cercle circonscrit aux points images a pour rayon $r_0$`, r`les points images forment un polygone régulier inscrit dans un cercle de centre $O$`, r`les points images sont tous distincts`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Côté du carré des racines quatrièmes de $64$`, prompt: r`Les images des racines quatrièmes de $64$ forment un carré. Quelle est la longueur du côté de ce carré ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p4-s3": [
    { title: r`Somme des racines de $z^2=7$`, prompt: r`Quelle est la somme des solutions dans $\mathbb{C}$ de l'équation $z^2=7$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Somme des racines $n$-ièmes`, prompt: r`Soit $n\ge2$ et $z_0\in\mathbb{C}^*$. La somme des $n$ racines $n$-ièmes de $z_0$ est égale à :`, type: "qcm", options: [r`$z_0$`, r`$0$`, r`$n z_0$`, r`$\zeta_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des racines cubiques de l'unité`, prompt: r`Les racines cubiques de l'unité sont $1$, $j$ et $j^2$. Vérifient-elles $1+j+j^2=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme des racines quatrièmes de l'unité`, prompt: r`Quelle est la somme des racines quatrièmes de l'unité $1$, $i$, $-1$ et $-i$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Somme des racines cubiques de $8$`, prompt: r`Laquelle de ces valeurs est la somme des racines cubiques de $8$ ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des parties imaginaires des racines de $z^3=8i$`, prompt: r`Les racines cubiques de $8i$ sont $\sqrt3+i$, $-\sqrt3+i$ et $-2i$. Quelle est la somme de leurs parties imaginaires ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Formule de la somme des racines`, prompt: r`Soit $\zeta_0,\dots,\zeta_{n-1}$ les racines $n$-ièmes de $z_0\in\mathbb{C}^*$, avec $n\ge2$. Quelle égalité est vraie ?`, type: "qcm", options: [r`$\zeta_0+\cdots+\zeta_{n-1}=z_0$`, r`$\zeta_0+\cdots+\zeta_{n-1}=1$`, r`$\zeta_0+\cdots+\zeta_{n-1}=n\zeta_0$`, r`$\zeta_0+\cdots+\zeta_{n-1}=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme des racines de $z^4=16$`, prompt: r`La somme des racines quatrièmes de $16$ est-elle égale à $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la somme des racines`, prompt: r`Cocher les affirmations vraies pour $n\ge2$, $z_0\in\mathbb{C}^*$ et les racines $n$-ièmes $\zeta_0,\dots,\zeta_{n-1}$ de $z_0$.`, type: "multi", options: [r`$\zeta_0+\zeta_1+\cdots+\zeta_{n-1}=0$`, r`pour $n=2$, les deux racines sont opposées`, r`la somme des racines est égale à $n z_0$`, r`pour $z_0=1$, la somme des racines $n$-ièmes de l'unité vaut $0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des puissances d'une racine cinquième`, prompt: r`Pour $\omega=e^{i2\pi/5}$, que vaut $1+\omega+\omega^2+\omega^3+\omega^4$ ?`, type: "qcm", options: [r`$5$`, r`$1$`, r`$\omega$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des puissances non triviales`, prompt: r`Pour $\omega=e^{i2\pi/5}$, quelle est la valeur de $\omega+\omega^2+\omega^3+\omega^4$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Somme des carrés des racines $n$-ièmes de l'unité`, prompt: r`Soit $\omega=e^{i2\pi/n}$ avec $n\ge2$. Que vaut $\sum_{k=0}^{n-1}\omega^{2k}$ lorsque $n$ ne divise pas $2$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$n$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des racines de $z^4=-4$`, prompt: r`Les racines quatrièmes de $-4$ sont $1+i$, $-1+i$, $-1-i$ et $1-i$. Leur somme est-elle nulle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître une somme nulle`, prompt: r`Cocher les expressions dont la valeur est nulle.`, type: "multi", options: [r`$1+\omega+\cdots+\omega^{n-1}=0$ pour $\omega=e^{i2\pi/n}$`, r`$\zeta_0+\cdots+\zeta_{n-1}=0$ pour les racines $n$-ièmes de $4i$`, r`$1+i+(-1)+(-i)=0$`, r`la somme des racines cubiques de $8$ vaut $2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des puissances quatrièmes`, prompt: r`Pour $\omega=e^{i2\pi/4}=i$, quelle est la valeur de $\sum_{k=0}^{3}\omega^{4k}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Somme des cubes des racines sixièmes de l'unité`, prompt: r`Pour $\omega=e^{i2\pi/6}$, quelle est la valeur de $\sum_{k=0}^{5}\omega^{3k}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Condition pour une somme égale à $n$`, prompt: r`Soit $\omega=e^{i2\pi/n}$ avec $n\ge2$ et $m\in\mathbb{Z}$. La somme $\sum_{k=0}^{n-1}\omega^{mk}$ vaut $n$ lorsque :`, type: "qcm", options: [r`$m$ et $n$ sont premiers entre eux`, r`$m=1$`, r`$n$ divise $m$`, r`$m$ divise $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme des carrés des racines sixièmes de l'unité`, prompt: r`Pour $\omega=e^{i2\pi/6}$, a-t-on $1+\omega^2+\omega^4+\omega^6+\omega^8+\omega^{10}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Sommes de puissances des racines de l'unité`, prompt: r`Soit $n\ge2$, $\omega=e^{i2\pi/n}$ et $m\in\mathbb{Z}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\sum_{k=0}^{n-1}\omega^{k}=0$`, r`$\sum_{k=0}^{n-1}\omega^{2k}=0$ pour tout $n\ge2$`, r`si $n$ divise $m$, alors $\sum_{k=0}^{n-1}\omega^{mk}=n$`, r`si $n$ ne divise pas $m$, alors $\sum_{k=0}^{n-1}\omega^{mk}=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Somme des puissances sixièmes`, prompt: r`Pour $\omega=e^{i2\pi/6}$, quelle est la valeur de $\sum_{k=0}^{5}\omega^{6k}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p4-s4": [
    { title: r`Nombre de racines cinquièmes de l'unité`, prompt: r`Combien de racines cinquièmes de l'unité existe-t-il dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Équation définissant les racines $n$-ièmes de l'unité`, prompt: r`Les racines $n$-ièmes de l'unité sont les solutions dans $\mathbb{C}$ de l'équation :`, type: "qcm", options: [r`$z^n=0$`, r`$z^n=1$`, r`$z^n=-1$`, r`$z^n=i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`$-1$ est-il racine cubique de l'unité ?`, prompt: r`Le nombre $-1$ est-il une racine cubique de l'unité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Produit de $j$ par son conjugué`, prompt: r`Pour $j=e^{i2\pi/3}$, quelle est la valeur de $\overline{j}\times j$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Valeur de $j^2$`, prompt: r`Pour $j=e^{i2\pi/3}$, quel nombre parmi les suivants est égal à $j^2$ ?`, type: "qcm", options: [r`$j$`, r`$1$`, r`$\overline{j}$`, r`$-j$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur de $j^3$`, prompt: r`Pour $j=e^{i2\pi/3}$, quelle est la valeur de $j^3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Racines quatrièmes de l'unité`, prompt: r`Quel ensemble est celui des racines quatrièmes de l'unité ?`, type: "qcm", options: [r`$\{1,i\}$`, r`$\{1,-1\}$`, r`$\{1,i,-1\}$`, r`$\{1,i,-1,-i\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Module des racines sixièmes de l'unité`, prompt: r`Les racines sixièmes de l'unité ont-elles toutes pour module $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître des racines sixièmes de l'unité`, prompt: r`Cocher les nombres qui sont des racines sixièmes de l'unité.`, type: "multi", options: [r`$e^{i\pi/3}$`, r`$e^{i\pi/4}$`, r`$-1$`, r`$e^{i2\pi/3}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Nombre de racines $n$-ièmes de l'unité`, prompt: r`Pour $n\ge2$, combien de racines $n$-ièmes de l'unité existe-t-il dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$n$`, r`$2$`, r`$n-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme $1+j+j^2$`, prompt: r`Pour $j=e^{i2\pi/3}$, quelle est la valeur de $1+j+j^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Inverse d'une racine de l'unité`, prompt: r`Si $\omega$ est une racine $n$-ième de l'unité, alors $\omega^{-1}$ est égal à :`, type: "qcm", options: [r`$-\omega$`, r`$\omega^{n-1}$`, r`$1-\omega$`, r`$\omega^{n+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`$\frac12+i\frac{\sqrt3}{2}$ est-il racine sixième de l'unité ?`, prompt: r`Le nombre $\frac12+i\frac{\sqrt3}{2}$ est-il une racine sixième de l'unité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de $j$`, prompt: r`Pour $j=e^{i2\pi/3}$, cocher les affirmations vraies.`, type: "multi", options: [r`$j^2=\overline{j}$`, r`$j^3=1$`, r`$j^2=\frac1j$`, r`$j^2=-j$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des parties réelles de $j$ et $j^2$`, prompt: r`Pour $j=e^{i2\pi/3}$, quelle est la valeur de $\operatorname{Re}(j)+\operatorname{Re}(j^2)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Valeur de $\omega^3$`, prompt: r`Pour $\omega=e^{i2\pi/6}$, quelle est la valeur de $\omega^3$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Opération ne conservant pas $\mathbb{U}_n$`, prompt: r`Laquelle de ces opérations ne conserve pas nécessairement l'ensemble $\mathbb{U}_n$ des racines $n$-ièmes de l'unité ?`, type: "qcm", options: [r`le passage à l'inverse`, r`la conjugaison`, r`le produit`, r`l'addition`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Inverse et conjugué d'une racine sixième`, prompt: r`La racine sixième de l'unité $\omega=e^{i\pi/3}$ vérifie-t-elle $\omega^{-1}=\overline{\omega}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Stabilité de $\mathbb{U}_n$`, prompt: r`Pour $n\ge2$, cocher les affirmations vraies sur l'ensemble $\mathbb{U}_n$ des racines $n$-ièmes de l'unité.`, type: "multi", options: [r`si $\omega\in\mathbb{U}_n$, alors $\omega^n=1$`, r`si $\omega\in\mathbb{U}_n$, alors $\omega^{-1}=\omega^{n-1}$`, r`$\mathbb{U}_n$ est stable par produit`, r`si $\omega\in\mathbb{U}_n$, alors $2\omega\in\mathbb{U}_n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Puissance $2025$ de $j$`, prompt: r`Pour $j=e^{i2\pi/3}$, quelle est la valeur de $j^{2025}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-complexes-trigonometrie-methodes-s0": [
    { title: r`Argument d'un complexe du deuxième quadrant`, prompt: r`Soit $z = -2 + 2i$. Quel est un argument de $z$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$-\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`, r`$-\frac{3\pi}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Module d'un nombre complexe sous forme algébrique`, prompt: r`Déterminer le module du nombre complexe $z = 3 - 4i$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Argument d'un réel strictement négatif`, prompt: r`Le nombre complexe $z = -7$ est un réel strictement négatif. Donner un argument de $z$ appartenant à l'intervalle $]-\pi\,;\pi]$, en écrivant la réponse avec le symbole pi.`, type: "short", answer: { type: "short", accepted: ["pi"] }, difficulty: 1 },
    { title: r`Module d'un complexe dépendant d'un paramètre réel`, prompt: r`Soit $a$ un nombre réel. On pose $z = a + 3i$. Exprimer le module de $z$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "sqrt(a^2+9)", variable: "a" }, difficulty: 1 },
    { title: r`Module et argument d'un complexe du quatrième quadrant`, prompt: r`Soit $z = 1 - i\sqrt{3}$. Quels sont le module et un argument de $z$ ?`, type: "qcm", options: [r`module $2$ et argument $\frac{\pi}{3}$`, r`module $2$ et argument $-\frac{\pi}{3}$`, r`module $1+\sqrt{3}$ et argument $-\frac{\pi}{3}$`, r`module $2$ et argument $\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Module d'une puissance cubique de nombre complexe`, prompt: r`Déterminer le module de $z = (1 + i\sqrt{3})^3$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Propriétés des arguments : conjugué, opposé, produit, quotient`, prompt: r`À propos des arguments de nombres complexes non nuls, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\arg(\overline{z}) \equiv -\arg(z) \pmod{2\pi}$`, r`$\arg(-z) \equiv \arg(z) \pmod{2\pi}$`, r`$\arg(z_1 z_2) \equiv \arg(z_1) + \arg(z_2) \pmod{2\pi}$`, r`$\arg\left(\frac{z_1}{z_2}\right) \equiv \arg(z_1) - \arg(z_2) \pmod{2\pi}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Module du carré d'un nombre complexe paramétré`, prompt: r`Soit $a$ un réel. On pose $z = (a+i)^2$. Exprimer le module de $z$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^2+1", variable: "a" }, difficulty: 2 },
    { title: r`Argument d'un complexe du deuxième quadrant avec racine de 3`, prompt: r`Soit $z = -\sqrt{3} + i$. Quel est un argument de $z$ ?`, type: "qcm", options: [r`$\frac{5\pi}{6}$`, r`$\frac{\pi}{6}$, car $\cos\theta=\frac{\sqrt{3}}{2}$`, r`$-\frac{5\pi}{6}$`, r`$\frac{2\pi}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Module d'un quotient de nombres complexes`, prompt: r`Déterminer le module de $z = \frac{1+2i}{2-i}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Quadrants et signes de l'argument d'un complexe`, prompt: r`Soit $z = a + ib$ un nombre complexe non nul, de module $r$, et $\theta$ un argument de $z$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a < 0$ et $b > 0$, alors on peut choisir $\theta \in \left]\frac{\pi}{2}\,;\pi\right[$.`, r`$\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$.`, r`Deux arguments de $z$ diffèrent toujours de $\pi$ modulo $2\pi$.`, r`Si $a = 0$ et $b > 0$, alors $\theta \equiv \pi \pmod{2\pi}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Argument d'une puissance sixième dans l'intervalle imposé`, prompt: r`Donner un argument de $z = (1-i)^6$ appartenant à $]-\pi\,;\pi]$, en écrivant la réponse sous la forme d'un quotient de pi (par exemple pi/4 ou -pi/3).`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 3 },
    { title: r`Argument d'un quotient de deux nombres complexes`, prompt: r`Soit $z = \frac{1+i}{\sqrt{3}-i}$. Quel est un argument de $z$ ?`, type: "qcm", options: [r`$\frac{\pi}{12}$, en soustrayant les arguments`, r`$-\frac{5\pi}{12}$`, r`$\frac{\pi}{3}$`, r`$\frac{5\pi}{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Module d'une somme de puissances paires`, prompt: r`Déterminer le module de $z = (1+i)^8 + (1-i)^8$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Cosinus de l'argument d'un complexe paramétré`, prompt: r`Soit $a$ un réel et $\theta$ un argument de $z = a + i$. Exprimer $\cos\theta$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a/sqrt(a^2+1)", variable: "a" }, difficulty: 4 },
    { title: r`Simplification d'un quotient de nombres complexes`, prompt: r`On pose $z = \frac{1+i}{1-i}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lvert z\rvert = 1$`, r`$z = i$`, r`$\arg(z) \equiv \frac{\pi}{2} \pmod{2\pi}$`, r`$z$ est un réel strictement négatif`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Argument d'une somme avec une exponentielle imaginaire`, prompt: r`Soit $\theta \in ]0\,;\pi[$. Quel est un argument du nombre complexe $z = 1 + \mathrm{e}^{i\theta}$ ?`, type: "qcm", options: [r`$\theta$, car $\arg(1)=0$ et $\arg(\mathrm{e}^{i\theta})=\theta$ s'additionnent`, r`$-\frac{\theta}{2}$`, r`$\frac{\theta}{2}$`, r`$\pi+\frac{\theta}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Module d'un quotient élevé à la puissance douze`, prompt: r`Déterminer le module de $z = \left(\frac{1 - i\sqrt{3}}{1+i}\right)^{12}$.`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 5 },
    { title: r`Réel strictement négatif parmi les puissances d'un complexe`, prompt: r`Soit $n$ un entier naturel non nul et $z_n = (\sqrt{3}+i)^n$. Pour quelles valeurs de $n$ le nombre $z_n$ est-il un réel strictement négatif ?`, type: "qcm", options: [r`$n \equiv 6 \pmod{12}$`, r`$n \equiv 3 \pmod{6}$`, r`$n \equiv 0 \pmod{12}$`, r`$n \equiv 0 \pmod{6}$, car il suffit que $n\frac{\pi}{6}$ soit un multiple de $\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Module d'un quotient paramétré par un réel`, prompt: r`Soit $a$ un réel. On pose $z = \frac{(a+i)^2}{a-i}$. Exprimer le module de $z$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "sqrt(a^2+1)", variable: "a" }, difficulty: 6 },
  ],
  "exp-complexes-trigonometrie-methodes-s1": [
    { title: r`Forme algébrique de $\mathrm{e}^{i\pi/3}$`, prompt: r`À l'aide des valeurs remarquables du cours, quelle est la forme algébrique de $\mathrm{e}^{i\pi/3}$ ?`, type: "qcm", options: [r`$\frac{\sqrt{3}}{2}+\frac{i}{2}$`, r`$\frac{1}{2}+i\frac{\sqrt{3}}{2}$`, r`$\frac{1}{2}-i\frac{\sqrt{3}}{2}$`, r`$\frac{1}{2}+\frac{i}{2}$, car $\cos\frac{\pi}{3}=\sin\frac{\pi}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module d'une puissance en forme exponentielle`, prompt: r`Soit $z=\left(2\mathrm{e}^{i\pi/6}\right)^3$. Donner le module de $z$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Valeur de $\mathrm{e}^{i\pi}$`, prompt: r`En utilisant les valeurs remarquables, donner la valeur exacte de $\mathrm{e}^{i\pi}$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Partie imaginaire de $a\mathrm{e}^{i\pi/6}$`, prompt: r`Soit $a$ un réel. On pose $z=a\mathrm{e}^{i\pi/6}$. Exprimer la partie imaginaire de $z$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a/2", variable: "a" }, difficulty: 1 },
    { title: r`Forme exponentielle de $-1+i$`, prompt: r`Soit $z=-1+i$. Quelle est la forme exponentielle de $z$, avec un module strictement positif ?`, type: "qcm", options: [r`$\sqrt{2}\mathrm{e}^{i\pi/4}$`, r`$\sqrt{2}\mathrm{e}^{-i\pi/4}$`, r`$\sqrt{2}\mathrm{e}^{i3\pi/4}$`, r`$2\mathrm{e}^{i3\pi/4}$, car le module de $-1+i$ vaut $2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Écritures égales de $2\mathrm{e}^{i\pi/3}$`, prompt: r`Parmi les écritures suivantes, lesquelles sont égales à $z=2\mathrm{e}^{i\pi/3}$ ?`, type: "multi", options: [r`$2\mathrm{e}^{i(\pi/3+2\pi)}$`, r`$2\mathrm{e}^{i5\pi/3}$`, r`$1+i\sqrt{3}$`, r`$-2\mathrm{e}^{-i2\pi/3}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Partie réelle d'un produit de puissances`, prompt: r`On pose $z=\left(\mathrm{e}^{i\pi/6}\right)^4\left(\mathrm{e}^{i\pi/3}\right)^2$. Donner la partie réelle de $z$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Partie réelle de $a\mathrm{e}^{i\pi/4}$`, prompt: r`Soit $a$ un réel. On pose $z=a\mathrm{e}^{i\pi/4}$. Exprimer la partie réelle de $z$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a*sqrt(2)/2", variable: "a" }, difficulty: 2 },
    { title: r`Quotient de puissances en forme algébrique`, prompt: r`On pose $z=\frac{(1+i)^4}{(\sqrt{3}-i)^2}$. Quelle est la forme algébrique de $z$ ?`, type: "qcm", options: [r`$-\frac{1}{2}-i\frac{\sqrt{3}}{2}$`, r`$-\frac{1}{2}+i\frac{\sqrt{3}}{2}$`, r`$\frac{1}{2}-i\frac{\sqrt{3}}{2}$`, r`$-1-i\sqrt{3}$, en oubliant de diviser le module par $4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Puissance douzième d'un quotient`, prompt: r`Soit $z=\left(\frac{\sqrt{3}+i}{1+i}\right)^{12}$. Donner la valeur exacte de $z$.`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 3 },
    { title: r`Propriétés de $1+i\sqrt{3}$`, prompt: r`On pose $z=1+i\sqrt{3}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lvert z\rvert=2$`, r`$z=2\mathrm{e}^{i\pi/3}$`, r`$z^6=-64$`, r`$z^3=-8$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Puissance huitième de $1+i$`, prompt: r`Soit $z=(1+i)^8$. Donner la valeur exacte de $z$.`, type: "short", answer: { type: "short", accepted: ["16"] }, difficulty: 3 },
    { title: r`Quotient de puissances de $1+i$ et $1-i$`, prompt: r`On pose $z=\frac{(1+i)^{10}}{(1-i)^8}$. Quelle est la forme algébrique de $z$ ?`, type: "qcm", options: [r`$-2i$, car $(1-i)^8=-16$`, r`$2$`, r`$-2$`, r`$2i$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Quotient de deux puissances exponentielles`, prompt: r`On pose $z=\frac{\left(2\mathrm{e}^{i\pi/3}\right)^9}{\left(\sqrt{2}\mathrm{e}^{i\pi/4}\right)^8}$. Donner la valeur exacte de $z$.`, type: "numeric", answer: { type: "numeric", value: -32 }, difficulty: 4 },
    { title: r`Puissance cinquième de $a\mathrm{e}^{i\pi/5}$`, prompt: r`Soit $a$ un réel strictement positif. On pose $z=a\mathrm{e}^{i\pi/5}$. Exprimer $z^5$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-a^5", variable: "a" }, difficulty: 4 },
    { title: r`Puissances et conjugué de $\mathrm{e}^{i\pi/7}$`, prompt: r`On pose $z=\mathrm{e}^{i\pi/7}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z^7=1$`, r`$z^{14}=1$`, r`$\overline{z}=z^{-1}$`, r`$z^{2026}=-\mathrm{e}^{i3\pi/7}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Argument principal d'un quotient de puissances`, prompt: r`On pose $z=\frac{(1+i\sqrt{3})^{10}}{(1-i)^{10}}$. Quel est l'argument principal de $z$, c'est-à-dire son argument dans $]-\pi\,;\pi]$ ?`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$-\frac{\pi}{6}$`, r`$\frac{5\pi}{6}$`, r`$\frac{11\pi}{6}$, en oubliant de ramener l'argument dans $]-\pi\,;\pi]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Somme d'un complexe et de son conjugué`, prompt: r`Pour tout réel $x$, on pose $z(x)=\mathrm{e}^{i3x}\mathrm{e}^{-i5x}$. Exprimer $z(x)+\overline{z(x)}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*cos(2*x)", variable: "x" }, difficulty: 5 },
    { title: r`Quotient de grandes puissances de $1\pm i$`, prompt: r`On pose $z=\frac{(1+i)^{2020}}{(1-i)^{2016}}$. Quelle est la forme algébrique de $z$ ?`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$-4i$`, r`$-16$, en oubliant que $(1-i)^{2016}=2^{1008}$ et non $2^{1006}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Plus petit exposant rendant une puissance réelle positive`, prompt: r`Soit $z=\frac{\sqrt{3}+i}{1-i}$. Donner le plus petit entier $n\ge 1$ tel que $z^n$ soit un réel strictement positif.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
  ],
  "exp-complexes-trigonometrie-methodes-s2": [
    { title: r`Formule d'Euler pour le sinus`, prompt: r`Pour tout réel $\theta$, laquelle de ces égalités est la formule d'Euler exprimant $\sin\theta$ ?`, type: "qcm", options: [r`$\sin\theta = \frac{\mathrm{e}^{i\theta}+\mathrm{e}^{-i\theta}}{2}$, car $\sin\theta$ est la partie réelle de $\mathrm{e}^{i\theta}$`, r`$\sin\theta = \frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2i}$`, r`$\sin\theta = \frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2}$`, r`$\sin\theta = \frac{\mathrm{e}^{-i\theta}-\mathrm{e}^{i\theta}}{2i}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient de $\cos(2x)$ dans $\cos^2 x$`, prompt: r`Linéariser $\cos^2 x$. Dans l'écriture $\cos^2 x = a + b\cos(2x)$, quelle est la valeur du coefficient $b$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Somme d'exponentielles conjuguées`, prompt: r`Calculer la valeur exacte du nombre complexe $\mathrm{e}^{i\pi/3}+\mathrm{e}^{-i\pi/3}$.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Linéarisation de $\sin^2 x$`, prompt: r`Linéariser $\sin^2 x$ sous la forme $a+b\cos(2x)$ et donner l'expression de $\sin^2 x$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(1-cos(2*x))/2", variable: "x" }, difficulty: 1 },
    { title: r`Forme factorisée de $1+\mathrm{e}^{i\theta}$`, prompt: r`Soit $\theta \in ]-\pi\,;\,\pi[$. Quelle est la forme factorisée de $1+\mathrm{e}^{i\theta}$ ?`, type: "qcm", options: [r`$2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}$`, r`$2i\sin\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}$`, r`$2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta}$`, r`$\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des coefficients de $\sin^3 x$`, prompt: r`On écrit la forme linéarisée $\sin^3 x = a\sin x + b\sin(3x)$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Factorisation de $\cos(3x)+\cos(5x)$`, prompt: r`Factoriser $\cos(3x)+\cos(5x)$ sous la forme d'un produit de deux cosinus.`, type: "expression", answer: { type: "expression", expected: "2*cos(4*x)*cos(x)", variable: "x" }, difficulty: 2 },
    { title: r`Formules d'Euler et somme d'exponentielles`, prompt: r`Quelles affirmations sont vraies pour tous réels $\theta$, $\alpha$, $\beta$, $p$ et $q$ ?`, type: "multi", options: [r`$\cos\theta = \frac{\mathrm{e}^{i\theta}+\mathrm{e}^{-i\theta}}{2}$`, r`$\sin\theta = \frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2}$`, r`$\mathrm{e}^{i\alpha}+\mathrm{e}^{i\beta} = 2\cos\left(\frac{\alpha-\beta}{2}\right)\mathrm{e}^{i(\alpha+\beta)/2}$`, r`$\sin p+\sin q = 2\sin\left(\frac{p+q}{2}\right)\cos\left(\frac{p-q}{2}\right)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Linéarisation de $\cos^4 x$`, prompt: r`Quelle est la forme linéarisée de $\cos^4 x$ ?`, type: "qcm", options: [r`$\frac{1}{8}\cos(4x)-\frac{1}{2}\cos(2x)+\frac{3}{8}$`, r`$\frac{1}{8}\cos(4x)+\frac{1}{2}\cos(2x)+\frac{3}{8}$`, r`$\frac{1}{4}\cos(4x)+\frac{1}{2}\cos(2x)+\frac{1}{4}$, car le terme constant vaut $\frac{1}{4}$`, r`$\frac{1}{8}\cos(4x)+\frac{1}{2}\cos(2x)-\frac{3}{8}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des coefficients de $\sin x\cos^3 x$`, prompt: r`Après linéarisation, on écrit $\sin x\cos^3 x = a\sin(2x)+b\sin(4x)$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 3 },
    { title: r`Égalités trigonométriques à reconnaître`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos^2 x-\sin^2 x = \cos(2x)$`, r`$\cos^3 x = \frac{3\cos x+\cos(3x)}{4}$`, r`$\sin^3 x = \frac{3\sin x+\sin(3x)}{4}$`, r`$\sin x\cos x = \frac{1}{2}\sin(2x)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Factorisation de $\sin(3x)+\sin x$`, prompt: r`On écrit $\sin(3x)+\sin x = 2\sin(ax)\cos(bx)$ avec $a$ et $b$ entiers positifs. Quelle est la plus grande valeur entre $a$ et $b$ ?`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 3 },
    { title: r`Linéarisation de $\sin^3 x\cos x$`, prompt: r`Linéariser $\sin^3 x\cos x$ sous la forme $a\sin(2x)+b\sin(4x)$ et donner l'expression obtenue en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1/4*sin(2*x)-1/8*sin(4*x)", variable: "x" }, difficulty: 4 },
    { title: r`Module et argument de $1+\mathrm{e}^{i\theta}$ pour $\theta=-\frac{2\pi}{5}$`, prompt: r`Pour $\theta = -\frac{2\pi}{5}$, quels sont le module et un argument du nombre complexe $1+\mathrm{e}^{i\theta}$ ?`, type: "qcm", options: [r`module $2\cos\frac{\pi}{5}$ et argument $-\frac{2\pi}{5}$`, r`module $2\sin\frac{\pi}{5}$ et argument $-\frac{\pi}{5}$`, r`module $2\cos\frac{\pi}{5}$ et argument $-\frac{\pi}{5}$`, r`module $2\cos\frac{2\pi}{5}$ et argument $\frac{\pi}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeur de $\cos^4\frac{\pi}{8}+\sin^4\frac{\pi}{8}$`, prompt: r`En linéarisant $\cos^4 x$ et $\sin^4 x$, calculer la valeur exacte de $\cos^4\frac{\pi}{8}+\sin^4\frac{\pi}{8}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Linéarisations de puissances de $\cos x$ et $\sin x$`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos^4 x+\sin^4 x = \frac{3}{4}+\frac{1}{4}\cos(4x)$`, r`$\cos^2 x\sin^2 x = \frac{1}{8}\left(1-\cos(4x)\right)$`, r`$\cos^4 x-\sin^4 x = -\cos(2x)$`, r`$\sin^4 x = \frac{3}{8}-\frac{1}{2}\cos(2x)+\frac{1}{8}\cos(4x)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Coefficient de $\cos(3x)$ dans $\cos^5 x$`, prompt: r`En développant $\left(\mathrm{e}^{ix}+\mathrm{e}^{-ix}\right)^5$ avec le binôme de Newton, on linéarise $\cos^5 x$. Quel est le coefficient de $\cos(3x)$ dans cette linéarisation ?`, type: "qcm", options: [r`$\frac{1}{16}$`, r`$\frac{5}{32}$`, r`$\frac{5}{8}$`, r`$\frac{5}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Linéarisation de $\cos^3 x\sin^3 x$`, prompt: r`Linéariser $\cos^3 x\sin^3 x$ sous la forme $a\sin(2x)+b\sin(6x)$ et donner l'expression obtenue en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3/32*sin(2*x)-1/32*sin(6*x)", variable: "x" }, difficulty: 5 },
    { title: r`Valeur de $\cos^6\frac{\pi}{8}+\sin^6\frac{\pi}{8}$`, prompt: r`En linéarisant $\cos^6 x+\sin^6 x$, calculer la valeur exacte de $\cos^6\frac{\pi}{8}+\sin^6\frac{\pi}{8}$.`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 6 },
    { title: r`Forme trigonométrique de $\mathrm{e}^{2i\theta}-\mathrm{e}^{i\theta}$`, prompt: r`Soit $\theta \in \left]0\,;\,\frac{\pi}{3}\right[$. Le nombre complexe $\mathrm{e}^{2i\theta}-\mathrm{e}^{i\theta}$ a pour module et argument :`, type: "qcm", options: [r`module $2\sin\frac{\theta}{2}$ et argument $\frac{3\theta}{2}+\frac{\pi}{2}$`, r`module $2\sin\frac{\theta}{2}$ et argument $\frac{3\theta}{2}$`, r`module $2\cos\frac{\theta}{2}$ et argument $\frac{3\theta}{2}+\frac{\pi}{2}$`, r`module $2\sin\frac{3\theta}{2}$ et argument $\frac{\theta}{2}$ (en factorisant par $\mathrm{e}^{i\theta}$)`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-trigonometrie-methodes-s3": [
    { title: r`Résoudre $z^3 = 1$ dans $\mathbb{C}$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{C}$ de l'équation $z^3 = 1$ ?`, type: "qcm", options: [r`$\left\{\mathrm{e}^{2ik\pi/3} \,;\, k=0,1,2\right\}$`, r`$\left\{\mathrm{e}^{ik\pi/3} \,;\, k=0,1,2\right\}$`, r`$\left\{\mathrm{e}^{ik\pi/3} \,;\, k=0,1,2,3\right\}$`, r`$\left\{3\mathrm{e}^{2ik\pi/3} \,;\, k=0,1,2\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module des solutions de $z^3 = 27i$`, prompt: r`On considère l'équation $z^3 = 27i$. Toutes ses solutions ont le même module. Quelle est la valeur de ce module ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Seconde racine carrée de $-1$`, prompt: r`L'équation $z^2 = -1$ admet exactement deux solutions dans $\mathbb{C}$. L'une est $i$ ; quelle est l'autre ?`, type: "short", answer: { type: "short", accepted: ["-i"] }, difficulty: 1 },
    { title: r`Module des racines de $z^3 = a^6$`, prompt: r`Soit $a$ un réel strictement positif. Quelle est, en fonction de $a$, la valeur du module commun des solutions de l'équation $z^3 = a^6$ ?`, type: "expression", answer: { type: "expression", expected: "a^2", variable: "a" }, difficulty: 1 },
    { title: r`Reconnaître une racine cubique de $8$`, prompt: r`Parmi les nombres complexes suivants, lequel est solution de l'équation $z^3 = 8$ ?`, type: "qcm", options: [r`$-2$`, r`$-1+i\sqrt{3}$`, r`$1+i\sqrt{3}$`, r`$2i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partie réelle de la racine de $3 + 4i$`, prompt: r`On considère l'équation $z^2 = 3 + 4i$. Parmi ses deux solutions, on note $z_+$ celle dont la partie imaginaire est strictement positive. Quelle est la partie réelle de $z_+$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés géométriques des racines $n$-ièmes`, prompt: r`Soit $n \ge 2$, $r > 0$ et $\theta$ un réel. On note $z_k = r^{1/n}\mathrm{e}^{i(\theta + 2k\pi)/n}$, pour $k = 0, 1, \dots, n-1$, les solutions de l'équation $z^n = r\mathrm{e}^{i\theta}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions ont pour module $r^{1/n}$.`, r`La rotation d'angle $\frac{2\pi}{n}$ envoie $z_k$ sur $z_{k+1}$.`, r`Les points d'affixes $z_k$ forment un polygone régulier à $n$ sommets.`, r`Deux solutions distinctes peuvent avoir le même argument.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Module des racines de $z^4 = a^{12}$`, prompt: r`Soit $a$ un réel strictement positif. Quelle est, en fonction de $a$, la valeur du module commun des solutions de l'équation $z^4 = a^{12}$ ?`, type: "expression", answer: { type: "expression", expected: "a^3", variable: "a" }, difficulty: 2 },
    { title: r`Racines douzièmes de l'unité et demi-plan supérieur`, prompt: r`On appelle racines douzièmes de l'unité les solutions de l'équation $z^{12} = 1$. Combien d'entre elles ont une partie imaginaire strictement positive ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Somme des puissances d'une racine cinquième`, prompt: r`On pose $\omega = \mathrm{e}^{2i\pi/5}$. Quelle est la valeur de la somme $1 + \omega + \omega^2 + \omega^3 + \omega^4$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Angle au centre d'un pentagone régulier`, prompt: r`Les points d'affixes des racines cinquièmes de l'unité forment un polygone régulier inscrit dans le cercle unité. Quelle est la mesure en degrés de l'angle au centre entre deux sommets consécutifs ?`, type: "qcm", options: [r`$60^\circ$`, r`$90^\circ$`, r`$72^\circ$`, r`$120^\circ$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Produit des racines de $z^4 = a^4$`, prompt: r`Soit $a$ un réel strictement positif. On considère les quatre solutions de l'équation $z^4 = a^4$. Exprimer leur produit en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-a^4", variable: "a" }, difficulty: 3 },
    { title: r`Produit des racines $n$-ièmes de l'unité`, prompt: r`Soit $n \ge 2$ et $\omega_k = \mathrm{e}^{2ik\pi/n}$ pour $k = 0, 1, \dots, n-1$. Quelle est la valeur du produit $\omega_0\omega_1\cdots\omega_{n-1}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$(-1)^{n-1}$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Racines de $z^6 = -27$ à partie réelle négative`, prompt: r`On considère l'équation $z^6 = -27$. Combien de ses solutions ont une partie réelle strictement négative ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Vrai ou faux sur les racines de l'unité`, prompt: r`Soit $n \ge 2$. On appelle racines $n$-ièmes de l'unité les solutions de l'équation $z^n = 1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme de ces racines est nulle.`, r`Le produit de ces racines vaut $(-1)^{n-1}$.`, r`Les racines de $z^3 = 8$ forment un triangle équilatéral de centre $O$.`, r`Les racines de $z^4 = 16$ sont de module $16$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Partie réelle d'une racine de $a^3\mathrm{e}^{i\pi/3}$`, prompt: r`Soit $a$ un réel strictement positif. On considère l'équation $z^3 = a^3\mathrm{e}^{i\pi/3}$. Exprimer, en fonction de $a$, la partie réelle de la solution dont l'argument est $\frac{\pi}{9}$.`, type: "expression", answer: { type: "expression", expected: "a*cos(pi/9)", variable: "a" }, difficulty: 4 },
    { title: r`Produit des $1 - \omega^k$ pour $n = 7$`, prompt: r`On pose $\omega = \mathrm{e}^{2i\pi/7}$. Quelle est la valeur du produit $(1-\omega)(1-\omega^2)(1-\omega^3)(1-\omega^4)(1-\omega^5)(1-\omega^6)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$7$`, r`$-7$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme des carrés autour des racines cinquièmes`, prompt: r`On pose $\omega = \mathrm{e}^{2i\pi/5}$ et $S = \sum_{k=0}^{4}(1+\omega^k)^2$. Calculer $S$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Racines cinquièmes de l'unité : quatre affirmations`, prompt: r`On pose $\omega_k = \mathrm{e}^{2ik\pi/5}$ pour $k = 0, 1, 2, 3, 4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\omega_1+\omega_4 = 2\cos\frac{2\pi}{5}$.`, r`La somme des cinq racines est nulle.`, r`$\omega_1\omega_2\omega_3\omega_4 = -1$.`, r`Les points d'affixes $\omega_k$ forment un pentagone régulier.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Somme et produit des solutions de $z^n = z_0$`, prompt: r`Soit $n \ge 2$ et $z_0 = r\mathrm{e}^{i\theta}$ un nombre complexe non nul, avec $r > 0$. On considère l'équation $z^n = z_0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La somme des solutions vaut $z_0$ pour tout $n \ge 2$.`, r`Le produit des solutions vaut $(-1)^{n-1}z_0$.`, r`Le produit des solutions vaut $z_0$ pour tout $n \ge 2$.`, r`Les solutions sont les sommets d'un polygone régulier inscrit dans le cercle de rayon $r$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p10-s5": [
    { title: r`Forme exponentielle de $1+i$`, prompt: r`La forme exponentielle du nombre complexe $z=1+i$ est :`, type: "qcm", options: [r`$2e^{i\pi/4}$`, r`$\sqrt2 e^{i\pi/4}$`, r`$\sqrt2 e^{i\pi/2}$`, r`$e^{i\pi/4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré du module de $1+i$`, prompt: r`Calculer $|1+i|^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Forme exponentielle de $\sqrt3+i$`, prompt: r`La forme exponentielle du nombre complexe $z=\sqrt3+i$ est :`, type: "qcm", options: [r`$2e^{i\pi/3}$`, r`$e^{i\pi/6}$`, r`$2e^{i\pi/6}$`, r`$\sqrt2 e^{i\pi/6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $e^{i\pi}$`, prompt: r`Vrai ou faux : $e^{i\pi}=-1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle d'un complexe en forme exponentielle`, prompt: r`Calculer la partie réelle de $z=2e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Produit de deux exponentielles imaginaires`, prompt: r`On donne $z=e^{i\pi/6}$ et $w=e^{i\pi/3}$. Le produit $zw$ vaut :`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance huitième de $1+i$`, prompt: r`Le nombre complexe $(1+i)^8$ est réel. Calculer sa valeur.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Conjugué en forme exponentielle`, prompt: r`Pour $z=2e^{i\theta}$, le conjugué $\overline z$ vaut :`, type: "qcm", options: [r`$2e^{i\theta}$`, r`$-2e^{i\theta}$`, r`$2e^{-i\theta}$`, r`$-2e^{-i\theta}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument du conjugué`, prompt: r`Vrai ou faux : si $z=re^{i\theta}$ avec $r>0$, alors $\arg(\overline z)\equiv-\theta\pmod{2\pi}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Puissance sixième de $\sqrt3+i$`, prompt: r`Calculer $(\sqrt3+i)^6$.`, type: "numeric", answer: { type: "numeric", value: -64 }, difficulty: 3 },
    { title: r`Formule de Moivre`, prompt: r`Pour tout réel $\theta$, $(\cos\theta+i\sin\theta)^3$ vaut :`, type: "qcm", options: [r`$\cos(3\theta)-i\sin(3\theta)$`, r`$\cos(\theta^3)+i\sin(\theta^3)$`, r`$3\cos\theta+3i\sin\theta$`, r`$\cos(3\theta)+i\sin(3\theta)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partie réelle d'un cube`, prompt: r`Soit $z$ un nombre complexe tel que $|z|=2$ et $\arg(z)\equiv\frac{\pi}{3}\pmod{2\pi}$. Calculer $\operatorname{Re}(z^3)$.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Linéarisation du cosinus au cube`, prompt: r`Pour tout réel $\theta$, $\cos^3\theta$ vaut :`, type: "qcm", options: [r`$\frac{\cos3\theta+3\cos\theta}{4}$`, r`$\frac{\cos3\theta-3\cos\theta}{4}$`, r`$\frac{3\cos\theta-\cos3\theta}{4}$`, r`$\frac{\cos3\theta}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés des arguments`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous complexes non nuls $z$ et $z'$, $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.`, r`Pour tout complexe non nul $z$, $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$.`, r`Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$.`, r`Pour tous réels $\theta$ et $\theta'$, $e^{i\theta}e^{i\theta'}=e^{i\theta\theta'}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calculs en forme exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$1+i=\sqrt2 e^{i\pi/4}$.`, r`$(1+i)^8=16$.`, r`$e^{i\pi/2}=-1$.`, r`$(\sqrt3+i)^6=-64$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Cosinus de $\pi/12$`, prompt: r`La valeur exacte de $\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{2}$`, r`$\frac{\sqrt2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme de cosinus et racines de l'unité`, prompt: r`Calculer $S=\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Linéarisation du sinus à la puissance quatre`, prompt: r`Pour tout réel $\theta$, $\sin^4\theta$ vaut :`, type: "qcm", options: [r`$\frac{\cos4\theta+4\cos2\theta+3}{8}$`, r`$\frac{\cos4\theta-4\cos2\theta-3}{8}$`, r`$\frac{\cos4\theta-4\cos2\theta+3}{8}$`, r`$\frac{-\cos4\theta+4\cos2\theta+3}{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Formules d'Euler`, prompt: r`Vrai ou faux : pour tout réel $\theta$, $e^{i\theta}+e^{-i\theta}=2i\sin\theta$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 6 },
    { title: r`Synthèse sur les formules d'Euler et de Moivre`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $\theta$, $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$.`, r`Pour tout réel $\theta$, $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$.`, r`Pour tout réel $\theta$, $\sin^2\theta=\frac{1+\cos2\theta}{2}$.`, r`Pour tout réel $\theta$, $\cos^2\theta=\frac{1+\cos2\theta}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-complexes-algebrique-p10-s6": [
    { title: r`Nombre de racines cubiques de l'unité`, prompt: r`L'équation $z^3=1$ admet dans $\mathbb C$ :`, type: "qcm", options: [r`$1$ solution`, r`$2$ solutions`, r`$3$ solutions`, r`$6$ solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Module d'une racine de l'unité`, prompt: r`Calculer $\left|e^{2i\pi/5}\right|$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Racines quatrièmes de l'unité`, prompt: r`Les solutions dans $\mathbb C$ de l'équation $z^4=1$ sont :`, type: "qcm", options: [r`$\{1,-1\}$`, r`$\{1,i,-1,-i\}$`, r`$\{1,i\}$`, r`$\{1,-1,i\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module des racines de l'unité`, prompt: r`Vrai ou faux : pour $n\ge2$, toute racine $n$-ième de l'unité a pour module $1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Partie réelle de $j$`, prompt: r`On pose $j=e^{2i\pi/3}$. Calculer la partie réelle de $j$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Somme des racines cubiques`, prompt: r`On pose $j=e^{2i\pi/3}$. La somme $1+j+j^2$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$j$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Racines réelles de l'unité`, prompt: r`Pour $n=8$, combien de racines $8$-ièmes de l'unité sont des nombres réels ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Expression des racines $n$-ièmes`, prompt: r`Pour $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $\omega_k$ égaux à :`, type: "qcm", options: [r`$e^{ik\pi/n}$`, r`$e^{2i\pi/k}$`, r`$e^{ik\pi/(2n)}$`, r`$e^{2ik\pi/n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme de toutes les racines de l'unité`, prompt: r`Vrai ou faux : pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Somme de $j$ et de son conjugué`, prompt: r`On pose $j=e^{2i\pi/3}$. Calculer $j+\overline j$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Somme des racines cinquièmes`, prompt: r`On pose $\omega=e^{2i\pi/5}$. La somme $1+\omega+\omega^2+\omega^3+\omega^4$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\omega$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des puissances d'une racine`, prompt: r`Soit $\omega=e^{2i\pi/5}$. Calculer $\omega+\omega^2+\omega^3+\omega^4$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Somme des puissances paires`, prompt: r`On pose $\omega=e^{2i\pi/6}$. La somme $\sum_{k=0}^{5}\omega^{2k}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés des racines de l'unité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $e^{2ik\pi/n}$ pour $k=0,\dots,n-1$.`, r`Pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle.`, r`Les racines quatrièmes de l'unité sont $1$, $i$, $-1$ et $-i$.`, r`Pour tout entier $n\ge2$, toutes les racines $n$-ièmes de l'unité sont des nombres réels.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Propriétés de $j=e^{2i\pi/3}$`, prompt: r`On pose $j=e^{2i\pi/3}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$j^2=\overline j$.`, r`$j^3=-1$.`, r`$1+j+j^2=0$.`, r`$|j|=1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Produit des racines de l'unité`, prompt: r`Pour $n\ge2$, le produit de toutes les racines $n$-ièmes de l'unité vaut :`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$(-1)^n$`, r`$(-1)^{n+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Racines réelles pour $n=2026$`, prompt: r`Pour $n=2026$, combien de racines $2026$-ièmes de l'unité sont des nombres réels ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Somme des puissances quatrièmes`, prompt: r`On pose $\omega=e^{2i\pi/12}$. La somme $\sum_{k=0}^{11}\omega^{4k}$ vaut :`, type: "qcm", options: [r`$0$`, r`$3$`, r`$4$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Somme des carrés des racines`, prompt: r`Vrai ou faux : pour tout entier $n\ge2$, la somme des carrés de toutes les racines $n$-ièmes de l'unité est égale à $0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 6 },
    { title: r`Synthèse sur les racines de l'unité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité forment les sommets d'un polygone régulier inscrit dans le cercle unité.`, r`Pour tout entier $n\ge2$, tout entier $k_0$ non divisible par $n$ et $\omega=e^{2i\pi/n}$, on a $\sum_{k=0}^{n-1}(\omega^{k_0})^k=0$.`, r`Pour $n=6$, la somme des racines sixièmes de l'unité est nulle.`, r`Pour tout entier $n\ge2$, le produit de toutes les racines $n$-ièmes de l'unité est égal à $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s0": [
    { title: r`Somme géométrique de $n+1$ exponentielles`, prompt: r`Pour $\theta\notin 2\pi\mathbb{Z}$ et $n\in\mathbb{N}^*$, que vaut $S=1+e^{i\theta}+e^{2i\theta}+\cdots+e^{in\theta}$ ?`, type: "qcm", options: [r`$\dfrac{e^{i(n+1)\theta}+1}{e^{i\theta}+1}$`, r`$e^{i\frac{n\theta}{2}}\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$e^{i\frac{(n+1)\theta}{2}}\dfrac{\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme de quatre puissances de $i$`, prompt: r`Calculer $1+e^{i\frac{\pi}{2}}+e^{i\pi}+e^{i\frac{3\pi}{2}}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Formule de la somme géométrique`, prompt: r`Vrai ou faux : pour tout $\theta\notin 2\pi\mathbb{Z}$ et tout $n\in\mathbb{N}^*$, on a $1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme de puissances de $-1$`, prompt: r`Calculer $1+e^{i\pi}+e^{i2\pi}+e^{i3\pi}+e^{i4\pi}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formules réelles et imaginaires`, prompt: r`Pour $\theta\notin 2\pi\mathbb{Z}$ et $n\in\mathbb{N}^*$, quelles égalités sont vraies ?`, type: "multi", options: [r`$1+e^{i\theta}+\cdots+e^{in\theta}=\dfrac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}$`, r`$1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$1+\cos\theta+\cdots+\cos(n\theta)=\dfrac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\sin\theta+\cdots+\sin(n\theta)=\dfrac{\sin\frac{n\theta}{2}\cos\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme de cosinus en progression`, prompt: r`Calculer $1+\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}+\cos\pi$.`, type: "qcm", options: [r`$1$`, r`$\frac12$`, r`$0$`, r`$-\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme de sinus`, prompt: r`Calculer $\sin\frac{\pi}{2}+\sin\pi$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Somme de cosinus et racines dixièmes`, prompt: r`Vrai ou faux : $1+\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{3\pi}{5}+\cos\frac{4\pi}{5}=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme de cosinus successifs`, prompt: r`Calculer $1+\cos\frac{\pi}{2}+\cos\pi+\cos\frac{3\pi}{2}+\cos(2\pi)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Trois termes et cosinus`, prompt: r`Pour $\theta\in\mathbb{R}$, quelles égalités sont vraies ?`, type: "multi", options: [r`$1+e^{i\theta}+e^{2i\theta}=e^{i\theta}(1+2\cos\theta)$`, r`$\operatorname{Re}(1+e^{i\theta}+e^{2i\theta})=\cos\theta(1+2\cos\theta)$`, r`$\operatorname{Im}(1+e^{i\theta}+e^{2i\theta})=\sin\theta(1+2\cos\theta)$`, r`$\lvert 1+e^{i\theta}+e^{2i\theta}\rvert=1+2\cos\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de six racines sixièmes`, prompt: r`Calculer $1+e^{i\frac{\pi}{3}}+e^{i\frac{2\pi}{3}}+e^{i\pi}+e^{i\frac{4\pi}{3}}+e^{i\frac{5\pi}{3}}$.`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Cosinus en progression de raison $\frac{\pi}{3}$`, prompt: r`Calculer $\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}+\cos\pi+\cos\frac{4\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Module de la somme`, prompt: r`Vrai ou faux : pour tout $\theta\notin 2\pi\mathbb{Z}$ et tout $n\in\mathbb{N}^*$, la somme $1+e^{i\theta}+\cdots+e^{in\theta}$ est de module $1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Noyau de Dirichlet tronqué`, prompt: r`Calculer $1+2\cos\frac{\pi}{3}+2\cos\frac{2\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Sommes nulles remarquables`, prompt: r`Quelles sommes sont nulles ?`, type: "multi", options: [r`$1+e^{i\frac{2\pi}{5}}+e^{i\frac{4\pi}{5}}+e^{i\frac{6\pi}{5}}+e^{i\frac{8\pi}{5}}$`, r`$1+e^{i\frac{2\pi}{3}}+e^{i\frac{4\pi}{3}}$`, r`$1+e^{i\frac{\pi}{2}}+e^{i\pi}+e^{i\frac{3\pi}{2}}$`, r`$1+e^{i\frac{\pi}{3}}+e^{i\frac{2\pi}{3}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des sinus de $1$ à $n$`, prompt: r`Pour $\theta\notin 2\pi\mathbb{Z}$ et $n\in\mathbb{N}^*$, la somme $\sin\theta+\sin(2\theta)+\cdots+\sin(n\theta)$ vaut :`, type: "qcm", options: [r`$\dfrac{\sin\frac{n\theta}{2}\cos\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\dfrac{\cos\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\dfrac{\cos\frac{n\theta}{2}\cos\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\dfrac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Cosinus des septièmes`, prompt: r`Calculer $1+\cos\frac{2\pi}{7}+\cos\frac{4\pi}{7}+\cos\frac{6\pi}{7}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Argument de la somme`, prompt: r`Vrai ou faux : si $\theta\notin 2\pi\mathbb{Z}$, $n\in\mathbb{N}^*$ et $\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}>0$, alors un argument de $1+e^{i\theta}+\cdots+e^{in\theta}$ est $\frac{n\theta}{2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Formes réelles de la somme`, prompt: r`Pour $\theta\notin 2\pi\mathbb{Z}$ et $n\in\mathbb{N}^*$, quelles formules sont correctes ?`, type: "multi", options: [r`$1+\sin\theta+\cdots+\sin(n\theta)=\dfrac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$1+\cos\theta+\cdots+\cos(n\theta)=\dfrac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$`, r`$\left\lvert 1+e^{i\theta}+\cdots+e^{in\theta}\right\rvert=\left\lvert\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}\right\rvert$`, r`$1+e^{i\theta}+\cdots+e^{in\theta}=\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des cosinus des quatorzièmes`, prompt: r`Calculer $1+\cos\frac{\pi}{7}+\cos\frac{2\pi}{7}+\cos\frac{3\pi}{7}+\cos\frac{4\pi}{7}+\cos\frac{5\pi}{7}+\cos\frac{6\pi}{7}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s1": [
    { title: r`Linéarisation de $\cos^3\theta$`, prompt: r`Pour tout réel $\theta$, la linéarisation de $\cos^3\theta$ est :`, type: "qcm", options: [r`$\dfrac{3\cos\theta+\cos3\theta}{2}$`, r`$\dfrac{3\cos\theta+\cos3\theta}{4}$`, r`$\dfrac{\cos\theta+3\cos3\theta}{4}$`, r`$\dfrac{3\cos\theta-\cos3\theta}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient de $\cos3\theta$`, prompt: r`On écrit $\cos^3\theta=a\cos\theta+b\cos3\theta$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Formule de linéarisation de $\cos^2\theta$`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\cos^2\theta=\frac12+\frac12\cos(2\theta)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur de $\cos^2\frac{\pi}{6}$`, prompt: r`Calculer $\cos^2\frac{\pi}{6}$ en utilisant la formule de linéarisation.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Reconnaître des linéarisations`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^2\theta=\dfrac{1+\cos2\theta}{2}$`, r`$\sin^2\theta=\dfrac{1-\cos2\theta}{2}$`, r`$\sin^3\theta=\dfrac{3\sin\theta-\sin3\theta}{4}$`, r`$\cos^3\theta=\dfrac{3\cos3\theta+\cos\theta}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^4\theta$`, prompt: r`Pour tout réel $\theta$, la linéarisation de $\sin^4\theta$ est :`, type: "qcm", options: [r`$\dfrac{3-4\cos2\theta+\cos4\theta}{8}$`, r`$\dfrac{3+4\cos2\theta+\cos4\theta}{8}$`, r`$\dfrac{3-4\cos2\theta-\cos4\theta}{8}$`, r`$\dfrac{1-4\cos2\theta+\cos4\theta}{8}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Linéarisation de $\cos^2\theta\sin^2\theta$`, prompt: r`On écrit $\cos^2\theta\sin^2\theta=a+b\cos4\theta$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^3\theta$`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Puissances quatrièmes au huitième`, prompt: r`Calculer $\cos^4\frac{\pi}{8}+\sin^4\frac{\pi}{8}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Linéarisations de degré $4$ et $5$`, prompt: r`Quelles égalités sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\sin^5\theta=\dfrac{10\sin\theta-5\sin3\theta+\sin5\theta}{16}$`, r`$\sin^5\theta=\dfrac{10\sin\theta+5\sin3\theta+\sin5\theta}{16}$`, r`$\cos^4\theta=\dfrac{3+4\cos2\theta+\cos4\theta}{8}$`, r`$\sin^4\theta=\dfrac{3-4\cos2\theta+\cos4\theta}{8}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Nombre de termes de $\cos^6\theta$`, prompt: r`Sous la forme $\sum_{k=0}^{3}a_k\cos(2k\theta)$, combien de termes distincts la linéarisation de $\cos^6\theta$ contient-elle ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$4$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Terme constant de $\cos^6\theta$`, prompt: r`Dans la linéarisation de $\cos^6\theta$, quelle est la valeur du coefficient constant ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 3 },
    { title: r`Terme constant pour un exposant pair`, prompt: r`Vrai ou faux : pour tout entier pair $n\geq2$, le coefficient constant de la linéarisation de $\cos^n\theta$ vaut $\frac{\binom{n}{n/2}}{2^n}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Puissances sixièmes de $\frac{\pi}{6}$`, prompt: r`Calculer $\sin^6\frac{\pi}{6}+\cos^6\frac{\pi}{6}$.`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 4 },
    { title: r`Identités de degré $6$`, prompt: r`Pour tout réel $\theta$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos^6\theta=\dfrac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}$`, r`$\sin^6\theta=\dfrac{10-15\cos2\theta+6\cos4\theta-\cos6\theta}{32}$`, r`$\cos^6\theta+\sin^6\theta=\dfrac58+\dfrac38\cos4\theta$`, r`$\cos^6\theta-\sin^6\theta=\cos2\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient de $\cos2\theta$ dans $\cos^8\theta$`, prompt: r`Dans la linéarisation de $\cos^8\theta$, quel est le coefficient de $\cos2\theta$ ?`, type: "qcm", options: [r`$\frac78$`, r`$\frac{1}{16}$`, r`$\frac{7}{32}$`, r`$\frac{7}{16}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Terme constant de $\sin^8\theta$`, prompt: r`Dans la linéarisation de $\sin^8\theta$, quelle est la valeur du coefficient constant ?`, type: "numeric", answer: { type: "numeric", value: 0.2734375 }, difficulty: 5 },
    { title: r`Nature des termes de $\sin^n\theta$`, prompt: r`Vrai ou faux : pour tout $n\in\mathbb{N}^*$, la linéarisation de $\sin^n\theta$ ne contient que des termes en $\sin(k\theta)$, sans terme constant ni cosinus. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Coefficients de $\cos^8\theta$`, prompt: r`Dans la linéarisation de $\cos^8\theta$, quels coefficients sont exacts ?`, type: "multi", options: [r`le coefficient de $\cos8\theta$ vaut $\frac{1}{128}$`, r`le coefficient de $\cos6\theta$ vaut $\frac{1}{16}$`, r`le coefficient constant vaut $\frac{35}{128}$`, r`le coefficient de $\cos4\theta$ vaut $\frac{7}{16}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme de cosinus au carré`, prompt: r`Calculer $\sum_{k=0}^{4}\cos^2\left(\frac{k\pi}{5}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s2": [
    { title: r`Module des racines cubiques`, prompt: r`Quel est le module des solutions de l'équation $z^3=8i$ ?`, type: "qcm", options: [r`$8$`, r`$2$`, r`$2\sqrt2$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des racines quatrièmes`, prompt: r`Quelle est la somme des solutions dans $\mathbb{C}$ de l'équation $z^4=-16$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Somme des racines cinquièmes de l'unité`, prompt: r`Vrai ou faux : la somme des racines cinquièmes de l'unité est égale à $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit des racines quatrièmes de l'unité`, prompt: r`Quel est le produit des quatre racines quatrièmes de l'unité, c'est-à-dire des solutions de $z^4=1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Description des racines $n$-ièmes`, prompt: r`Soit $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $n\geq2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`les racines $n$-ièmes de $z_0$ ont toutes pour module $r_0^{1/n}$`, r`leurs arguments sont les $\frac{\theta_0+2k\pi}{n}$ pour $k=0,\ldots,n-1$`, r`leurs images sont les sommets d'un polygone régulier centré en $O$`, r`la somme des racines $n$-ièmes de $z_0$ vaut $n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solutions de $z^3=1$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{C}$ de l'équation $z^3=1$ ?`, type: "qcm", options: [r`$\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{4\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{\pi}{3}}\,;\,e^{i\frac{2\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{5\pi}{3}}\right\}$`, r`$\left\{1\,;\,e^{i\frac{4\pi}{3}}\,;\,e^{i\frac{5\pi}{3}}\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Racine réelle de $z^3=-8$`, prompt: r`L'équation $z^3=-8$ admet une unique solution réelle. Quelle est cette solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Polygone des racines de l'unité`, prompt: r`Vrai ou faux : les racines $n$-ièmes de l'unité, avec $n\geq3$, sont les affixes des sommets d'un polygone régulier inscrit dans le cercle unité. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Produit des racines cinquièmes`, prompt: r`Quel est le produit des solutions dans $\mathbb{C}$ de l'équation $z^5=1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Propriétés des racines cinquièmes de l'unité`, prompt: r`Soient $\omega_k=e^{i\frac{2k\pi}{5}}$ pour $k=0,\ldots,4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{4}\omega_k=0$`, r`$\prod_{k=0}^{4}\omega_k=1$`, r`les points d'affixes $\omega_k$ sont sur le cercle unité`, r`$-1$ est l'un des $\omega_k$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme des racines de $z^3=8$`, prompt: r`Quelle est la somme des solutions dans $\mathbb{C}$ de l'équation $z^3=8$ ?`, type: "qcm", options: [r`$8$`, r`$-8$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Produit des racines cinquièmes de $-32$`, prompt: r`Quel est le produit des solutions dans $\mathbb{C}$ de l'équation $z^5=-32$ ?`, type: "numeric", answer: { type: "numeric", value: -32 }, difficulty: 3 },
    { title: r`Somme nulle des racines`, prompt: r`Vrai ou faux : pour tout $n\geq2$ et tout $z_0\in\mathbb{C}^*$, la somme des racines $n$-ièmes de $z_0$ est nulle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme des carrés des racines cinquièmes`, prompt: r`Soient $\omega_k=e^{i\frac{2k\pi}{5}}$ pour $k=0,\ldots,4$. Calculer $\sum_{k=0}^{4}\omega_k^2$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Somme et produit des racines`, prompt: r`Soient $z_0\in\mathbb{C}^*$, $n\geq2$ et $z_0,\ldots,z_{n-1}$ les racines $n$-ièmes de $z_0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\prod_{k=0}^{n-1}z_k=(-1)^{n+1}z_0$`, r`si $z_0=1$, alors $\prod_{k=0}^{n-1}z_k=(-1)^{n-1}$`, r`$\sum_{k=0}^{n-1}z_k=0$`, r`si $z_0=1$, alors $\prod_{k=0}^{n-1}z_k=1$ pour tout $n\geq2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Aire d'un carré de racines`, prompt: r`Les solutions de l'équation $z^4=-4$ sont les affixes des sommets d'un carré. Quelle est l'aire de ce carré ?`, type: "qcm", options: [r`$2$`, r`$2\sqrt2$`, r`$8$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Périmètre d'un hexagone de racines`, prompt: r`Les solutions de l'équation $z^6=64$ sont les sommets d'un hexagone régulier. Quel est le périmètre de cet hexagone ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Signe du produit des racines de l'unité`, prompt: r`Vrai ou faux : pour tout $n\geq2$, le produit des racines $n$-ièmes de l'unité vaut $(-1)^n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Racines quatrièmes de $16i$`, prompt: r`Soient $z_0,\ldots,z_3$ les racines quatrièmes de $16i$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$z_0+z_1+z_2+z_3=0$`, r`$z_0z_1z_2z_3=-16i$`, r`les quatre points sont les sommets d'un carré de centre $O$ et de rayon $2$`, r`$2e^{i\frac{\pi}{4}}$ est l'une des racines`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit lié aux racines septièmes`, prompt: r`Soient $\omega_k=e^{i\frac{2k\pi}{7}}$ pour $k=1,\ldots,6$. Calculer $\prod_{k=1}^{6}(1-\omega_k)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s3": [
    { title: r`Cosinus de $\frac{2\pi}{5}$`, prompt: r`Quelle est la valeur exacte de $\cos\frac{2\pi}{5}$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt5+1}{4}$`, r`$\dfrac{\sqrt5-1}{4}$`, r`$\dfrac{1-\sqrt5}{4}$`, r`$\dfrac{\sqrt5-1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation vérifiée par $t$`, prompt: r`On pose $t=2\cos\frac{2\pi}{5}$. Sachant que $t^2+t-1=0$, calculer $t^2+t$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Comparaison de deux cosinus`, prompt: r`Vrai ou faux : $\cos\frac{2\pi}{5}>\cos\frac{4\pi}{5}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Puissance d'une racine cinquième`, prompt: r`On pose $\omega=e^{i\frac{2\pi}{5}}$. Calculer $\omega^5$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Racine cinquième et somme`, prompt: r`On pose $\omega=e^{i\frac{2\pi}{5}}$ et $t=\omega+\omega^{-1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\omega^5=1$`, r`$1+\omega+\omega^2+\omega^3+\omega^4=0$`, r`$t=2\cos\frac{2\pi}{5}$`, r`$t=2i\sin\frac{2\pi}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur exacte de $2\cos\frac{2\pi}{5}$`, prompt: r`Quelle est la valeur exacte de $2\cos\frac{2\pi}{5}$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt5-1}{2}$`, r`$\dfrac{\sqrt5+1}{2}$`, r`$\sqrt5-1$`, r`$\dfrac{1-\sqrt5}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de deux cosinus`, prompt: r`Calculer $\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Angle supplémentaire`, prompt: r`Vrai ou faux : $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Produit de deux cosinus`, prompt: r`Calculer $\cos\frac{2\pi}{5}\times\cos\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Valeurs exactes liées au pentagone`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{2\pi}{5}=\dfrac{\sqrt5-1}{4}$`, r`$\cos\frac{4\pi}{5}=-\dfrac{\sqrt5+1}{4}$`, r`$\cos\frac{\pi}{5}=\dfrac{\sqrt5+1}{4}$`, r`$\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=\dfrac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation du second degré vérifiée par $t$`, prompt: r`On pose $t=2\cos\frac{2\pi}{5}$. Quelle équation $t$ vérifie-t-il ?`, type: "qcm", options: [r`$t^2-t-1=0$`, r`$t^2+t+1=0$`, r`$t^2+t-1=0$`, r`$t^2-t+1=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Carré complété avec $t$`, prompt: r`On pose $t=2\cos\frac{2\pi}{5}$, de sorte que $t^2+t-1=0$. Calculer $\left(t+\frac12\right)^2$.`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 3 },
    { title: r`Racine positive`, prompt: r`Vrai ou faux : $t=2\cos\frac{2\pi}{5}$ est la racine positive de l'équation $X^2+X-1=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme des carrés de cosinus`, prompt: r`Calculer $\cos^2\frac{2\pi}{5}+\cos^2\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Propriétés de $t$`, prompt: r`On pose $t=2\cos\frac{2\pi}{5}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$t^2+t-1=0$`, r`$t=\dfrac{\sqrt5-1}{2}$`, r`$t=2\cos\frac{2\pi}{5}$`, r`$t=2\cos\frac{\pi}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cosinus de $\frac{4\pi}{5}$`, prompt: r`Quelle est la valeur exacte de $\cos\frac{4\pi}{5}$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt5-1}{4}$`, r`$\dfrac{\sqrt5+1}{4}$`, r`$-\dfrac{\sqrt5-1}{4}$`, r`$-\dfrac{\sqrt5+1}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des cubes de cosinus`, prompt: r`Calculer $\cos^3\frac{2\pi}{5}+\cos^3\frac{4\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Constructibilité du pentagone`, prompt: r`Vrai ou faux : le pentagone régulier dont les sommets sont les points d'affixes solutions de $z^5=1$ est constructible à la règle et au compas. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Identités du pentagone`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{5}-\cos\frac{2\pi}{5}=\dfrac12$`, r`$\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\dfrac14$`, r`$\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=-\dfrac12$`, r`$\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit des cosinus`, prompt: r`Calculer $\prod_{k=1}^{4}\cos\frac{k\pi}{5}$.`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p10-s6": [
    { title: r`Expression de $T_2(X)$`, prompt: r`Pour tout réel $\theta$, on a $T_2(\cos\theta)=\cos(2\theta)$. Quelle est l'expression du polynôme $T_2(X)$ ?`, type: "qcm", options: [r`$2X^2+1$`, r`$2X^2-1$`, r`$X^2-1$`, r`$4X^2-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $T_3\left(\frac12\right)$`, prompt: r`Calculer $T_3\left(\frac12\right)$, où $T_3$ est le polynôme de Tchebychev défini par $T_3(\cos\theta)=\cos(3\theta)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Parité de $T_3$`, prompt: r`Vrai ou faux : le polynôme $T_3$ vérifie $T_3(-X)=-T_3(X)$ pour tout réel $X$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient dominant de $T_3$`, prompt: r`Quel est le coefficient de $X^3$ dans le polynôme $T_3(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Premiers polynômes de Tchebychev`, prompt: r`Pour tout réel $\theta$, on a $T_n(\cos\theta)=\cos(n\theta)$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$T_0(X)=1$`, r`$T_1(X)=X$`, r`$T_2(X)=2X^2+1$`, r`$T_3(X)=4X^3-3X$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Expression de $T_4(X)$`, prompt: r`À l'aide de la relation $T_{n+1}(X)=2XT_n(X)-T_{n-1}(X)$, déterminer $T_4(X)$.`, type: "qcm", options: [r`$8X^4-8X^2+1$`, r`$8X^4+8X^2+1$`, r`$4X^4-3X^2+1$`, r`$8X^4-8X^2-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $T_4\left(\frac12\right)$`, prompt: r`Calculer $T_4\left(\frac12\right)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Valeur de $T_4$ en $0$`, prompt: r`Vrai ou faux : $T_4(0)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Terme de plus haut degré de $T_5$`, prompt: r`Quel est le coefficient de $X^5$ dans le polynôme $T_5(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Propriétés générales de $T_n$`, prompt: r`Soit $n\in\mathbb{N}$. On rappelle que $T_n(\cos\theta)=\cos(n\theta)$ pour tout réel $\theta$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$T_n(1)=1$ pour tout $n\in\mathbb{N}$`, r`$T_n(-1)=(-1)^n$ pour tout $n\in\mathbb{N}$`, r`$T_n(-X)=(-1)^nT_n(X)$ pour tout réel $X$`, r`$T_n(0)=1$ pour tout $n\in\mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Factorisation de $T_4-T_2$`, prompt: r`Quelle est la factorisation du polynôme $T_4(X)-T_2(X)$ ?`, type: "qcm", options: [r`$2(X^2-1)(4X^2+1)$`, r`$2(X^2+1)(4X^2-1)$`, r`$2(X^2-1)^2$`, r`$2(X^2-1)(4X^2-1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus de $4\theta$ connaissant $\cos\theta$`, prompt: r`Sachant que $\cos\theta=\frac13$, calculer $\cos(4\theta)$ à l'aide du polynôme $T_4$.`, type: "numeric", answer: { type: "numeric", value: 0.20987654320987653 }, difficulty: 3 },
    { title: r`Coefficient dominant de $T_7$`, prompt: r`Quel est le coefficient de $X^7$ dans le polynôme $T_7(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 4 },
    { title: r`Parité de $T_6$`, prompt: r`Vrai ou faux : le polynôme $T_6$ est pair, c'est-à-dire que $T_6(-X)=T_6(X)$ pour tout réel $X$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Racines de $T_3$`, prompt: r`Parmi les nombres suivants, lesquels sont racines du polynôme $T_3$ ?`, type: "multi", options: [r`$0$`, r`$\dfrac{\sqrt3}{2}$`, r`$-\dfrac{\sqrt3}{2}$`, r`$\dfrac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des carrés des racines de $T_4$`, prompt: r`Le polynôme $T_4$ s'écrit $T_4(X)=8X^4-8X^2+1$. Quelle est la somme des carrés des quatre racines de $T_4$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit des racines non nulles de $T_5$`, prompt: r`Le polynôme $T_5$ s'écrit $T_5(X)=X(16X^4-20X^2+5)$. Calculer le produit des quatre racines non nulles de $T_5$.`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 5 },
    { title: r`Composition des polynômes de Tchebychev`, prompt: r`Vrai ou faux : pour tous entiers $m,n\geq1$ et tout réel $x\in[-1\,;\,1]$, on a $T_m(T_n(x))=T_{mn}(x)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Identités trigonométriques et Tchebychev`, prompt: r`Pour tout réel $\theta$, quelles égalités sont vraies ?`, type: "multi", options: [r`$T_4(\cos\theta)+T_2(\cos\theta)=2\cos3\theta\cos\theta$`, r`$T_3(\cos\theta)=4\cos^3\theta-3\cos\theta$`, r`$T_4(\cos\theta)-T_2(\cos\theta)=-2\sin3\theta\sin\theta$`, r`$T_5(\cos\theta)=16\cos^5\theta+20\cos^3\theta+5\cos\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre de solutions de $T_6(x)=T_3(x)$`, prompt: r`Combien l'équation $T_6(x)=T_3(x)$ possède-t-elle de solutions dans l'intervalle $[-1\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s0": [
    { title: r`Module de $1+i$`, prompt: r`Quel est le module du nombre complexe $z=1+i$ ?`, type: "qcm", options: [r`$\sqrt2$`, r`$2$`, r`$1$`, r`$2\sqrt2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Module de $6+8i$`, prompt: r`Calculer le module de $z=6+8i$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Argument de zéro`, prompt: r`Vrai ou faux : le nombre complexe $0$ n'a ni forme trigonométrique ni argument. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Quadrant de $-1+i$`, prompt: r`Dans quel quadrant du plan complexe se trouve le point d'affixe $z=-1+i$ ?`, type: "qcm", options: [r`Premier quadrant`, r`Deuxième quadrant`, r`Troisième quadrant`, r`Quatrième quadrant`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle de $2e^{i\pi/3}$`, prompt: r`Calculer la partie réelle de $z=2e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Expression de $\cos\theta$`, prompt: r`Pour $z=a+ib=r(\cos\theta+i\sin\theta)$ avec $r>0$, à quoi est égal $\cos\theta$ ?`, type: "qcm", options: [r`$\dfrac{b}{r}$`, r`$\dfrac{r}{a}$`, r`$\dfrac{a}{r}$`, r`$\dfrac{a}{r^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Module de $-2+2\sqrt3\,i$`, prompt: r`Calculer le module de $z=-2+2\sqrt3\,i$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Argument principal de $-1+i$`, prompt: r`Quel est l'argument principal dans $]-\pi\,;\,\pi]$ de $z=-1+i$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{4}$`, r`$\dfrac{3\pi}{4}$`, r`$-\dfrac{3\pi}{4}$`, r`$\dfrac{5\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Forme trigonométrique d'un complexe non nul`, prompt: r`Pour $z=a+ib\ne0$ de module $r$ et d'argument $\theta$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$r=\lvert z\rvert>0$`, r`$\cos\theta=\dfrac{a}{r}$`, r`$\theta$ est un réel unique déterminé par $z$`, r`$\sin\theta=\dfrac{b}{r}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Partie imaginaire de $4e^{i\pi/6}$`, prompt: r`Calculer la partie imaginaire de $z=4e^{i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Cosinus de l'argument de $-1+\sqrt3\,i$`, prompt: r`Pour $z=-1+\sqrt3\,i$, calculer $\cos\theta$ où $\theta=\arg(z)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Argument principal de $-\sqrt3-i$`, prompt: r`Quel est l'argument principal dans $]-\pi\,;\,\pi]$ de $z=-\sqrt3-i$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{6}$`, r`$\dfrac{5\pi}{6}$`, r`$-\dfrac{\pi}{6}$`, r`$-\dfrac{5\pi}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Égalité de deux formes exponentielles`, prompt: r`Soit $r,r'>0$ et $\theta,\theta'\in\mathbb{R}$. À quelle condition $re^{i\theta}=r'e^{i\theta'}$ ?`, type: "multi", options: [r`$r=r'$`, r`$\theta\equiv\theta'\pmod{2\pi}$`, r`$\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$`, r`$r$ et $r'$ peuvent être de signes opposés`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Sinus de l'argument de $-6+8i$`, prompt: r`Pour $z=-6+8i$, calculer $\sin\theta$ où $\theta=\arg(z)$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
    { title: r`Argument principal de $1-i\sqrt3$`, prompt: r`Quel est l'argument principal dans $]-\pi\,;\,\pi]$ de $z=1-i\sqrt3$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{3}$`, r`$-\dfrac{\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$-\dfrac{2\pi}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Partie réelle de $2e^{2i\pi/3}$`, prompt: r`Calculer la partie réelle de $z=2e^{2i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Forme algébrique de $6e^{5i\pi/6}$`, prompt: r`Quelle est la forme algébrique de $z=6e^{5i\pi/6}$ ?`, type: "qcm", options: [r`$3\sqrt3+3i$`, r`$-3\sqrt3-3i$`, r`$-3\sqrt3+3i$`, r`$3-3\sqrt3\,i$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Partie imaginaire de $8e^{5i\pi/6}$`, prompt: r`Calculer la partie imaginaire de $z=8e^{5i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Propriétés des formes trigonométriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le nombre $0$ n'a pas d'argument.`, r`Pour $z\ne0$, son module $r$ vérifie $r>0$.`, r`Pour $z=a+ib\ne0$ de module $r$, on a $\cos\theta=\dfrac{a}{r}$ et $\sin\theta=\dfrac{b}{r}$.`, r`Pour $z\ne0$, $\arg(z)\equiv0\pmod{\pi}$ caractérise les imaginaires purs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Lien entre $2e^{i\pi/3}$ et $2e^{-i\pi/3}$`, prompt: r`Soit $z=2e^{i\pi/3}$ et $z'=2e^{-i\pi/3}$. Quelle relation relie $z$ et $z'$ ?`, type: "qcm", options: [r`$z'=z$`, r`$z'=-z$`, r`$z'=\overline{z}$`, r`$z'=\dfrac1z$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s1": [
    { title: r`Valeur de $e^{i\pi/2}$`, prompt: r`Que vaut $e^{i\pi/2}$ ?`, type: "qcm", options: [r`$1$`, r`$i$`, r`$-1$`, r`$-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module de $e^{5i\pi/7}$`, prompt: r`Calculer le module de $e^{5i\pi/7}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Conjugué d'une exponentielle imaginaire`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\overline{e^{i\theta}}=e^{-i\theta}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur de $e^{i\pi}$`, prompt: r`Que vaut $e^{i\pi}$ ?`, type: "qcm", options: [r`$1$`, r`$i$`, r`$-1$`, r`$-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie réelle de $e^{i\pi/3}$`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Forme algébrique de $e^{i\pi/6}$`, prompt: r`Quelle est la forme algébrique de $e^{i\pi/6}$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt3}{2}+\dfrac{i}{2}$`, r`$\dfrac12+i\dfrac{\sqrt3}{2}$`, r`$-\dfrac{\sqrt3}{2}+\dfrac{i}{2}$`, r`$\dfrac{\sqrt3}{2}+i\dfrac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Module de $e^{3i\pi/4}$`, prompt: r`Calculer le module de $e^{3i\pi/4}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Propriétés de $e^{i\theta}$`, prompt: r`Pour tous réels $\theta$ et $\theta'$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lvert e^{i\theta}\rvert=1$`, r`$\overline{e^{i\theta}}=e^{-i\theta}$`, r`$\dfrac{1}{e^{i\theta}}=e^{-i\theta}$`, r`$e^{i\theta}e^{i\theta'}=e^{i(\theta-\theta')}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Partie réelle de $e^{2i\pi/3}$`, prompt: r`Calculer la partie réelle de $e^{2i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Forme algébrique de $e^{3i\pi/4}$`, prompt: r`Quelle est la forme algébrique de $e^{3i\pi/4}$ ?`, type: "qcm", options: [r`$\dfrac{\sqrt2}{2}(1+i)$`, r`$\dfrac{\sqrt2}{2}(-1+i)$`, r`$\dfrac{\sqrt2}{2}(1-i)$`, r`$\dfrac{\sqrt2}{2}(-1-i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Produit $e^{i\pi/3}e^{i\pi/6}$`, prompt: r`Que vaut le produit $e^{i\pi/3}e^{i\pi/6}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Règles de calcul avec $e^{i\theta}$`, prompt: r`Quelles égalités sont vraies pour tous réels $\theta$ et $\theta'$ ?`, type: "multi", options: [r`$e^{i\theta}e^{-i\theta}=1$`, r`$\left(e^{i\theta}\right)^n=e^{in\theta}$ pour tout $n\in\mathbb{Z}$`, r`$e^{i\pi/2}=i$`, r`$e^{i\pi/4}=-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle de $e^{i\pi/3}+e^{-i\pi/3}$`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}+e^{-i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Partie imaginaire de $e^{i\pi/6}e^{i\pi/3}$`, prompt: r`Calculer la partie imaginaire de $e^{i\pi/6}e^{i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Produit $e^{i\pi/4}e^{3i\pi/4}$`, prompt: r`Que vaut le produit $e^{i\pi/4}e^{3i\pi/4}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Quotient $e^{2i\pi/3}/e^{i\pi/6}$`, prompt: r`Que vaut le quotient $\dfrac{e^{2i\pi/3}}{e^{i\pi/6}}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Partie réelle de $e^{i\pi/3}+e^{2i\pi/3}$`, prompt: r`Calculer la partie réelle de $e^{i\pi/3}+e^{2i\pi/3}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Calculs avec $e^{i\pi/3}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{i\pi/3}e^{-i\pi/3}=1$`, r`$\overline{e^{i\pi/3}}=e^{-i\pi/3}$`, r`$e^{i\pi/3}+e^{-i\pi/3}=1$`, r`$e^{i\pi/3}=e^{i\pi/6}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Module de $e^{i\pi/3}e^{i\pi/6}$`, prompt: r`Calculer le module de $e^{i\pi/3}e^{i\pi/6}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Quotient $e^{i\pi/3}/e^{i\pi/6}$`, prompt: r`Quelle est la forme algébrique du quotient $\dfrac{e^{i\pi/3}}{e^{i\pi/6}}$ ?`, type: "qcm", options: [r`$\dfrac12+i\dfrac{\sqrt3}{2}$`, r`$\dfrac{\sqrt3}{2}+\dfrac{i}{2}$`, r`$\dfrac{\sqrt3}{2}-\dfrac{i}{2}$`, r`$-\dfrac{\sqrt3}{2}+\dfrac{i}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s2": [
    { title: r`Argument de $i$`, prompt: r`Quel est un argument du nombre complexe $i$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{\pi}{2}$`, r`$\pi$`, r`$-\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Argument principal de $-1$`, prompt: r`Un argument de $z$ vaut $\pi$. Donner la valeur de $\dfrac{\alpha}{\pi}$, où $\alpha$ est l'argument principal de $z$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Argument du conjugué`, prompt: r`Vrai ou faux : pour tout $z\ne0$, on a $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Argument de $-1$`, prompt: r`Parmi les nombres suivants, lequel est un argument de $-1$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{\pi}{2}$`, r`$\pi$`, r`$-\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Argument principal de $i$`, prompt: r`L'argument principal de $z$ vaut $\dfrac{\pi}{2}$. Donner la valeur de $\dfrac{\alpha}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Argument de $iz$`, prompt: r`On suppose que $\arg(z)\equiv\dfrac{\pi}{6}\pmod{2\pi}$. À quoi est congru $\arg(iz)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$-\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{6}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Argument principal de $1+i$`, prompt: r`Soit $\alpha$ l'argument principal de $z=1+i$. Calculer $\dfrac{\alpha}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Règles de calcul des arguments`, prompt: r`Pour $z,z'\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$`, r`$\arg\left(\dfrac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$`, r`$\arg\left(\dfrac1z\right)\equiv-\arg(z)\pmod{2\pi}$`, r`$\arg(-z)\equiv\arg(z)\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Argument principal de $-i$`, prompt: r`Soit $\alpha$ l'argument principal de $z=-i$. Calculer $\dfrac{\alpha}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Caractérisation des imaginaires purs`, prompt: r`Pour $z\ne0$, à quelle condition sur $\arg(z)$ le nombre $z$ est-il un imaginaire pur ?`, type: "qcm", options: [r`$\arg(z)\equiv\dfrac{\pi}{4}\pmod{\pi}$`, r`$\arg(z)\equiv\dfrac{\pi}{2}\pmod{\pi}$`, r`$\arg(z)\equiv0\pmod{\pi}$`, r`$\arg(z)\equiv\pi\pmod{\pi}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Argument de l'opposé`, prompt: r`Pour $z\ne0$, à quoi est congru $\arg(-z)$ modulo $2\pi$ ?`, type: "qcm", options: [r`$\arg(z)$`, r`$\arg(z)+\pi$`, r`$-\arg(z)$`, r`$\arg(z)+\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés des arguments`, prompt: r`Pour $z,z'\ne0$ et $n\in\mathbb{Z}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$`, r`$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$`, r`$\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$`, r`$\arg(zz')\equiv\arg(z)-\arg(z')\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Argument principal de $-1+i$`, prompt: r`Soit $\alpha$ l'argument principal de $z=-1+i$. Calculer $\dfrac{\alpha}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Argument de $z^3$`, prompt: r`Un argument de $z$ vaut $\dfrac{\pi}{6}$. Soit $\beta$ l'argument principal de $z^3$. Calculer $\dfrac{\beta}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Argument de l'inverse`, prompt: r`On suppose que $\arg(z)\equiv\dfrac{3\pi}{4}\pmod{2\pi}$. Quel est l'argument principal de $\dfrac1z$ ?`, type: "qcm", options: [r`$\dfrac{3\pi}{4}$`, r`$\dfrac{\pi}{4}$`, r`$-\dfrac{3\pi}{4}$`, r`$-\dfrac{\pi}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Caractérisation des réels non nuls`, prompt: r`Pour $z\ne0$, à quelle condition sur $\arg(z)$ le nombre $z$ est-il réel non nul ?`, type: "qcm", options: [r`$\arg(z)\equiv0\pmod{\pi}$`, r`$\arg(z)\equiv\dfrac{\pi}{2}\pmod{\pi}$`, r`$\arg(z)\equiv\dfrac{\pi}{4}\pmod{\pi}$`, r`$\arg(z)\equiv\pi\pmod{2\pi}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Argument principal de $-z$`, prompt: r`Un argument de $z$ vaut $\dfrac{\pi}{4}$. Soit $\beta$ l'argument principal de $-z$. Calculer $\dfrac{\beta}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 5 },
    { title: r`Arguments et opérations`, prompt: r`Pour $z,z'\ne0$ et $n\in\mathbb{Z}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\arg\left(\dfrac{\overline{z}}{z}\right)\equiv-2\arg(z)\pmod{2\pi}$`, r`$\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$`, r`$z\in i\mathbb{R}^*\iff\arg(z)\equiv\dfrac{\pi}{2}\pmod{\pi}$`, r`$\arg(z+z')\equiv\arg(z)+\arg(z')\pmod{2\pi}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Argument d'un produit`, prompt: r`Les arguments principaux de $z_1$ et $z_2$ valent respectivement $\dfrac{\pi}{3}$ et $\dfrac{\pi}{6}$. Soit $\beta$ l'argument principal de $z_1z_2$. Calculer $\dfrac{\beta}{\pi}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Argument principal du conjugué`, prompt: r`On suppose que $\arg(z)\equiv\dfrac{5\pi}{6}\pmod{2\pi}$. Quel est l'argument principal de $\overline{z}$ ?`, type: "qcm", options: [r`$\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6}$`, r`$-\dfrac{5\pi}{6}$`, r`$-\dfrac{\pi}{6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s3": [
    { title: r`Expression de $\cos(2\theta)$`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\cos(2\theta)$ exprimé uniquement en fonction de $\cos\theta$ ?`, type: "qcm", options: [r`$2\cos^2\theta-1$`, r`$1-2\cos^2\theta$`, r`$2\cos^2\theta+1$`, r`$\cos^2\theta-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $\cos(2\theta)$`, prompt: r`On donne $\cos\theta=\dfrac12$ et $\theta\in\left[0\,;\,\dfrac{\pi}{2}\right]$. Calculer $\cos(2\theta)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Formule de duplication du sinus`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\sin(2\theta)=2\sin\theta\cos\theta$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Expression de $\cos(3\theta)$`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\cos(3\theta)$ ?`, type: "qcm", options: [r`$3\cos\theta-4\cos^3\theta$`, r`$4\cos^3\theta-3\cos\theta$`, r`$3\cos^3\theta-4\cos\theta$`, r`$4\cos\theta-3\cos^3\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $\sin(2\theta)$`, prompt: r`On donne $\sin\theta=\dfrac35$ et $\cos\theta=\dfrac45$. Calculer $\sin(2\theta)$.`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 2 },
    { title: r`Linéarisation de $\cos^2\theta$`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\cos^2\theta$ ?`, type: "qcm", options: [r`$\dfrac{1-\cos(2\theta)}{2}$`, r`$\dfrac{1+\cos(2\theta)}{2}$`, r`$\dfrac{1+\cos(2\theta)}{4}$`, r`$1+\cos(2\theta)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul de $\sin^2(\pi/6)$`, prompt: r`En utilisant $\sin^2\theta=\dfrac{1-\cos(2\theta)}{2}$, calculer $\sin^2\left(\dfrac{\pi}{6}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Formules de linéarisation`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $\theta$ ?`, type: "multi", options: [r`$\cos^2\theta=\dfrac{1+\cos(2\theta)}{2}$`, r`$\sin^2\theta=\dfrac{1-\cos(2\theta)}{2}$`, r`$\cos\theta\sin\theta=\dfrac{\sin(2\theta)}{2}$`, r`$\cos^2\theta=\dfrac{1-\cos(2\theta)}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calcul de $\cos(2\theta)$ pour $\cos\theta=0{,}3$`, prompt: r`On donne $\cos\theta=0{,}3$. En utilisant $\cos(2\theta)=2\cos^2\theta-1$, calculer $\cos(2\theta)$.`, type: "numeric", answer: { type: "numeric", value: -0.82 }, difficulty: 3 },
    { title: r`Expression de $\sin(3\theta)$`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\sin(3\theta)$ ?`, type: "qcm", options: [r`$3\sin\theta-4\sin^3\theta$`, r`$4\sin^3\theta-3\sin\theta$`, r`$3\sin\theta+4\sin^3\theta$`, r`$3\sin^3\theta-4\sin\theta$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Formule d'Euler pour le cosinus`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\cos\theta$ en fonction de $e^{i\theta}$ et $e^{-i\theta}$ ?`, type: "qcm", options: [r`$\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$\dfrac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\dfrac{e^{i\theta}+e^{-i\theta}}{2i}$`, r`$\dfrac{e^{i\theta}-e^{-i\theta}}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formules de factorisation`, prompt: r`Pour tous réels $p$ et $q$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos p+\cos q=2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$`, r`$\cos p-\cos q=-2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$`, r`$\sin p+\sin q=2\sin\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$`, r`$\sin p-\sin q=2\cos\dfrac{p-q}{2}\cos\dfrac{p+q}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de $\cos(\pi/12)\sin(\pi/12)$`, prompt: r`En utilisant $\cos\theta\sin\theta=\dfrac{\sin(2\theta)}{2}$, calculer $\cos\left(\dfrac{\pi}{12}\right)\sin\left(\dfrac{\pi}{12}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Calcul de $\cos^3(\pi/3)$`, prompt: r`En utilisant $\cos^3\theta=\dfrac{3\cos\theta+\cos(3\theta)}{4}$, calculer $\cos^3\left(\dfrac{\pi}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Réduction $a\cos\theta+b\sin\theta$`, prompt: r`Dans l'écriture $a\cos\theta+b\sin\theta=R\cos(\theta-\varphi)$, quelle est la valeur de $R$ ?`, type: "qcm", options: [r`$a^2+b^2$`, r`$\lvert a+b\rvert$`, r`$\sqrt{a^2+b^2}$`, r`$\dfrac{a^2+b^2}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Résolutions de $\cos\theta=\cos\theta_0$`, prompt: r`Pour $\theta_0\in\mathbb{R}$, quelles sont toutes les solutions de l'équation $\cos\theta=\cos\theta_0$ ?`, type: "qcm", options: [r`$\theta\equiv\theta_0\pmod{2\pi}$`, r`$\theta\equiv\pi-\theta_0\pmod{2\pi}$`, r`$\theta\equiv\theta_0$ ou $\theta\equiv\pi-\theta_0\pmod{2\pi}$`, r`$\theta\equiv\theta_0$ ou $\theta\equiv-\theta_0\pmod{2\pi}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\cos\theta=\dfrac12$`, prompt: r`Combien de solutions l'équation $\cos\theta=\dfrac12$ possède-t-elle dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Équations trigonométriques et addition`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous réels $\theta,\theta',\theta_0$ ?`, type: "multi", options: [r`$\cos\theta=\cos\theta_0\iff\theta\equiv\pm\theta_0\pmod{2\pi}$`, r`$\sin\theta=\sin\theta_0\iff\theta\equiv\theta_0$ ou $\theta\equiv\pi-\theta_0\pmod{2\pi}$`, r`$\cos(\theta+\theta')=\cos\theta\cos\theta'-\sin\theta\sin\theta'$`, r`$\sin(\theta+\theta')=\sin\theta\cos\theta'-\cos\theta\sin\theta'$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calcul de $\cos(\pi/3)-\cos(2\pi/3)$`, prompt: r`En utilisant $\cos p-\cos q=-2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$, calculer $\cos\left(\dfrac{\pi}{3}\right)-\cos\left(\dfrac{2\pi}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Linéarisation de $\cos^4\theta$`, prompt: r`Pour tout réel $\theta$, à quoi est égal $\cos^4\theta$ ?`, type: "qcm", options: [r`$\dfrac{3+4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\dfrac{3-4\cos(2\theta)+\cos(4\theta)}{8}$`, r`$\dfrac{3+4\cos(2\theta)-\cos(4\theta)}{8}$`, r`$\dfrac{3+4\cos(2\theta)+\cos(4\theta)}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-complexes-geometrie-p11-s4": [
    { title: r`Nombre de racines cinquièmes de l'unité`, prompt: r`Combien de racines cinquièmes distinctes de l'unité l'équation $z^5=1$ possède-t-elle dans $\mathbb{C}$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Module des racines cubiques de $8$`, prompt: r`Quel est le module des solutions dans $\mathbb{C}$ de l'équation $z^3=8$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Racines $n$-ièmes et polygone régulier`, prompt: r`Vrai ou faux : les racines $n$-ièmes de l'unité sont les affixes des sommets d'un $n$-gone régulier inscrit dans le cercle unité. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Racines quatrièmes de l'unité`, prompt: r`Laquelle des listes suivantes donne exactement les racines quatrièmes de l'unité ?`, type: "qcm", options: [r`$\{1,i,-1,-i\}$`, r`$\{1,-1\}$`, r`$\{1,i\}$`, r`$\{1,j,j^2\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de $z^5=1$`, prompt: r`Combien de solutions distinctes l'équation $z^5=1$ possède-t-elle dans $\mathbb{C}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Repérer un nombre qui n'est pas racine cubique de l'unité`, prompt: r`Lequel des nombres suivants n'est pas une racine cubique de l'unité ?`, type: "qcm", options: [r`$1$`, r`$j$`, r`$j^2$`, r`$i$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Module de $j$`, prompt: r`On note $j=-\dfrac12+i\dfrac{\sqrt3}{2}$. Calculer le module de $j$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Propriétés des racines $n$-ièmes de l'unité`, prompt: r`Pour $n\ge2$, quelles affirmations sur les racines $n$-ièmes de l'unité $\omega_0,\dots,\omega_{n-1}$ sont vraies ?`, type: "multi", options: [r`$\displaystyle\sum_{k=0}^{n-1}\omega_k=0$`, r`$\displaystyle\prod_{k=0}^{n-1}\omega_k=(-1)^{n-1}$`, r`$z^n-1=\displaystyle\prod_{k=0}^{n-1}(z-\omega_k)$`, r`Il existe $n+1$ racines $n$-ièmes distinctes de l'unité.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme $1+j+j^2$`, prompt: r`Calculer la somme $1+j+j^2$, où $j$ est la racine cubique de l'unité de partie imaginaire positive.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Puissance $j^3$`, prompt: r`Que vaut $j^3$ pour la racine cubique de l'unité $j=-\dfrac12+i\dfrac{\sqrt3}{2}$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$j$`, r`$j^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Arguments des racines cubiques de $i$`, prompt: r`Quelle liste donne les trois arguments modulo $2\pi$ des racines cubiques de $i$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{6},\ \dfrac{\pi}{2},\ \dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6},\ \dfrac{2\pi}{3},\ \dfrac{7\pi}{6}$`, r`$\dfrac{\pi}{6},\ \dfrac{5\pi}{6},\ \dfrac{3\pi}{2}$`, r`$\dfrac{\pi}{6},\ \dfrac{\pi}{3},\ \dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés de $j$`, prompt: r`Avec $j=-\dfrac12+i\dfrac{\sqrt3}{2}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$j^3=1$`, r`$j^2=\overline{j}$`, r`$1+j+j^2=0$`, r`$j\in\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Module des racines quatrièmes de $16$`, prompt: r`Quel est le module commun des solutions dans $\mathbb{C}$ de l'équation $z^4=16$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Produit des racines quatrièmes de l'unité`, prompt: r`Calculer le produit des racines quatrièmes de l'unité, c'est-à-dire des solutions de $z^4=1$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Somme des racines cubiques de l'unité`, prompt: r`Que vaut la somme des trois racines cubiques de l'unité ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit des racines cubiques de l'unité`, prompt: r`Que vaut le produit des trois racines cubiques de l'unité ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$3$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Racine réelle de $z^3=-27$`, prompt: r`Donner la racine réelle de l'équation $z^3=-27$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Cas $n=4$`, prompt: r`Pour les racines quatrièmes de l'unité, quelles affirmations sont vraies ?`, type: "multi", options: [r`Leur somme est nulle.`, r`Leur produit vaut $-1$.`, r`$z^4-1=(z-1)(z-i)(z+1)(z+i)$.`, r`Leur produit vaut $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Produit des racines cinquièmes de l'unité`, prompt: r`Calculer le produit des racines cinquièmes de l'unité, c'est-à-dire des solutions de $z^5=1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Repérer une affirmation fausse sur les racines $n$-ièmes`, prompt: r`Pour $n\ge2$, laquelle des affirmations suivantes sur les racines $n$-ièmes de l'unité est fausse ?`, type: "qcm", options: [r`Il y en a exactement $n$ distinctes.`, r`Leur somme est nulle.`, r`Leur produit vaut toujours $1$.`, r`$z^n-1=\displaystyle\prod_{k=0}^{n-1}(z-\omega_k)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-complexes-geometrie-p1-s0": [
    r`**Étape 1 — Rappeler la définition de l'argument.**
Pour $z=a+ib\neq0$, un argument $\theta$ de $z$ est un réel tel que $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$, où $|z|=\sqrt{a^2+b^2}$.

**Étape 2 — Identifier l'expression de $\cos\theta$.**
On a donc $\cos\theta=\dfrac{a}{\sqrt{a^2+b^2}}$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B donne $\sin\theta$ et non $\cos\theta$, la proposition C donne le module $|z|$, et la proposition D divise par $a^2+b^2=|z|^2$ au lieu de $|z|$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{a}{\sqrt{a^2+b^2}}$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=3+4i$, on a $a=3$ et $b=4$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{3^2+4^2}$.

**Étape 3 — Calculer.**
On obtient $|z|=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 4 — Interpréter géométriquement.**
Le module $|z|$ est la distance entre l'origine du repère et le point d'affixe $z$. Le point de coordonnées $(3\,;\,4)$ est donc situé à la distance $5$ de l'origine, ce qui correspond au triplet pythagoricien $(3\,;\,4\,;\,5)$.

> **Conclusion.** La valeur demandée est $|z|=\boxed{5}$.`,
    r`**Étape 1 — Écrire le module en fonction des parties réelle et imaginaire.**
Pour $z=a+ib$, on a $|z|=\sqrt{a^2+b^2}$. Cette quantité est la racine carrée d'une somme de deux carrés de réels.

**Étape 2 — Justifier la stricte positivité.**
Si $z\neq0$, alors $a$ et $b$ ne sont pas tous deux nuls, donc $a^2+b^2>0$. La racine carrée d'un réel strictement positif est strictement positive : on a donc $|z|>0$.

**Étape 3 — Conclure.**
Le module de tout complexe non nul est strictement positif, ce qui permet d'écrire sa forme trigonométrique avec $r=|z|>0$.

> **Conclusion.** La réponse est « oui » : pour tout $z\neq0$, $|z|=\sqrt{a^2+b^2}>0$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition de l'argument, $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$ : A est vraie. Alors $\left(\dfrac{a}{|z|}\right)^2+\left(\dfrac{b}{|z|}\right)^2=\dfrac{a^2+b^2}{|z|^2}=1$, donc le point de coordonnées $\left(\dfrac{a}{|z|}\,;\,\dfrac{b}{|z|}\right)$ appartient au cercle trigonométrique : B est vraie.

**Étape 2 — Vérifier C.**
L'argument est défini modulo $2\pi$ : si $\theta$ convient, tous les réels $\theta+2k\pi$ avec $k\in\mathbb{Z}$ conviennent aussi : C est vraie.

**Étape 3 — Réfuter D.**
La forme trigonométrique est $z=|z|(\cos\theta+i\sin\theta)$, avec un signe $+$ devant $i\sin\theta$. La proposition D avec $i\sin\theta$ affecté du signe $-$ est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $\theta$ un argument de $z$, on a $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$. », la proposition B : « Le point de coordonnées $\left(\dfrac{a}{|z|}\,;\,\dfrac{b}{|z|}\right)$ appartient au cercle trigonométrique. » et la proposition C : « Un argument de $z$ est défini modulo $2\pi$. ».`,
    r`**Étape 1 — Rappeler la forme trigonométrique.**
Tout complexe non nul $z$ s'écrit $z=r(\cos\theta+i\sin\theta)$ avec $r=|z|>0$ et $\theta\equiv\arg(z)\pmod{2\pi}$.

**Étape 2 — Identifier la proposition correcte.**
La proposition C donne $z=|z|(\cos\theta+i\sin\theta)$ avec $|z|>0$ : c'est exactement la forme trigonométrique.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise un signe $-$ contraire à la définition, la proposition B omet le facteur $|z|$ et la proposition D échange sinus et cosinus. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $z=|z|(\cos\theta+i\sin\theta)$ avec $|z|>0$ ».`,
    r`**Étape 1 — Lire les parties réelle et imaginaire.**
Pour $z=-1+i\sqrt3$, on a $a=-1<0$ et $b=\sqrt3>0$. Le point d'affixe $z$ a donc une abscisse négative et une ordonnée positive.

**Étape 2 — Situer le point dans le repère.**
Un point dont l'abscisse est négative et l'ordonnée positive se trouve dans le deuxième quadrant du plan complexe.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Le deuxième quadrant ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=-1+i\sqrt3$, on a $a=-1$ et $b=\sqrt3$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{(-1)^2+(\sqrt3)^2}$.

**Étape 3 — Calculer.**
On obtient $|z|=\sqrt{1+3}=\sqrt4=2$. Le point d'affixe $z$ est donc à distance $2$ de l'origine, ce qui est cohérent avec sa position dans le deuxième quadrant.

> **Conclusion.** La valeur demandée est $|z|=\boxed{2}$.`,
    r`**Étape 1 — Reconnaître un réel positif.**
Le complexe $z=2$ a pour partie réelle $2$ et pour partie imaginaire $0$ : il correspond au point de coordonnées $(2\,;\,0)$ sur l'axe des abscisses, du côté positif.

**Étape 2 — Déterminer un argument.**
On a $|z|=2$, donc $\cos\theta=\dfrac{2}{2}=1$ et $\sin\theta=0$. Un argument de $z$ est donc $\theta\equiv0\pmod{2\pi}$.

**Étape 3 — Répondre.**
La valeur $\dfrac{\pi}{2}$ correspond à l'axe des ordonnées positives, pas à $z=2$. La réponse est non.

> **Conclusion.** La réponse est « non » : $z=2$ a pour argument $0$ modulo $2\pi$, et non $\dfrac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A.**
Si $z\neq0$ et si $\theta$ est un argument de $z$, la définition de l'argument donne $\cos\theta=\dfrac{a}{|z|}$ et $\sin\theta=\dfrac{b}{|z|}$, donc $z=a+ib=|z|(\cos\theta+i\sin\theta)$ : A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Deux arguments d'un même complexe diffèrent d'un multiple de $2\pi$ : il n'y a pas unicité, mais une infinité d'arguments. B est fausse. En imposant $\theta\in]-\pi\,;\,\pi]$, on sélectionne un unique argument, appelé argument principal : C est vraie.

**Étape 3 — Vérifier D.**
Pour $z=a+ib$, on a $|z|=\sqrt{a^2+b^2}$, donc $|z|^2=a^2+b^2$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z\neq0$ et $\theta$ est un argument de $z$, alors $z=|z|(\cos\theta+i\sin\theta)$. », la proposition C : « L'unique argument appartenant à $]-\pi\,;\,\pi]$ est appelé argument principal. » et la proposition D : « Pour $z=a+ib\neq0$, on a $|z|^2=a^2+b^2$. ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=2-2i\sqrt3$, on a $a=2$ et $b=-2\sqrt3$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{2^2+(-2\sqrt3)^2}$.

**Étape 3 — Calculer.**
On obtient $|z|=\sqrt{4+4\times3}=\sqrt{4+12}=\sqrt{16}=4$.

**Étape 4 — Interpréter géométriquement.**
Le point d'affixe $z=2-2i\sqrt3$ a pour coordonnées $(2\,;\,-2\sqrt3)$ : il est situé dans le quatrième quadrant. Le module $|z|=4$ signifie que ce point est à la distance $4$ de l'origine du repère.

> **Conclusion.** La valeur demandée est $|z|=\boxed{4}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=-2+2i$, on a $|z|=\sqrt{(-2)^2+2^2}=\sqrt{4+4}=\sqrt8=2\sqrt2$.

**Étape 2 — Appliquer la définition du cosinus de l'argument.**
Pour tout argument $\theta$ de $z$, on a $\cos\theta=\dfrac{\operatorname{Re}(z)}{|z|}=\dfrac{-2}{2\sqrt2}=-\dfrac{1}{\sqrt2}=-\dfrac{\sqrt2}{2}$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $\dfrac{\sqrt2}{2}$ correspondrait à un complexe du premier ou du quatrième quadrant, $-\dfrac12$ à un angle de $\dfrac{2\pi}{3}$ ou $\dfrac{4\pi}{3}$, et $\dfrac12$ à un angle de $\dfrac{\pi}{3}$ ou $\dfrac{5\pi}{3}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{\sqrt2}{2}$ ».`,
    r`**Étape 1 — Écrire la formule du carré du module.**
Pour $z=a+ib$, on a $|z|^2=a^2+b^2$. Ici $a=-3$ et $b=-\sqrt3$.

**Étape 2 — Calculer chaque carré.**
On obtient $a^2=(-3)^2=9$ et $b^2=(-\sqrt3)^2=3$.

**Étape 3 — Additionner.**
Ainsi $|z|^2=9+3=12$. On peut vérifier que $|z|=\sqrt{12}=2\sqrt3$, donc $|z|^2=(2\sqrt3)^2=4\times3=12$.

**Étape 4 — Interpréter.**
Le carré du module est un réel positif égal au carré de la distance entre l'origine et le point d'affixe $z$. Ici cette distance vaut $2\sqrt3$, donc son carré vaut bien $12$. Le point est situé dans le troisième quadrant, puisque ses deux coordonnées sont négatives.

> **Conclusion.** La valeur demandée est $|z|^2=\boxed{12}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=-1-i\sqrt3$, on a $|z|=\sqrt{(-1)^2+(-\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Chercher l'argument principal.**
On cherche $\theta\in]-\pi\,;\,\pi]$ tel que $\cos\theta=\dfrac{-1}{2}=-\dfrac12$ et $\sin\theta=\dfrac{-\sqrt3}{2}$. Dans l'intervalle $]-\pi\,;\,\pi]$, la valeur qui convient est $\theta=-\dfrac{2\pi}{3}$ : en effet $\cos\left(-\dfrac{2\pi}{3}\right)=-\dfrac12$ et $\sin\left(-\dfrac{2\pi}{3}\right)=-\dfrac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
Le point d'affixe $z$ est dans le troisième quadrant : son argument principal est bien $-\dfrac{2\pi}{3}$.

> **Conclusion.** La réponse est « oui » : l'argument principal de $z=-1-i\sqrt3$ est $-\dfrac{2\pi}{3}$.`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=5-12i$, on a $a=5$ et $b=-12$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{5^2+(-12)^2}$.

**Étape 3 — Calculer.**
On obtient $|z|=\sqrt{25+144}=\sqrt{169}=13$. On reconnaît un triplet pythagoricien classique $(5\,;\,12\,;\,13)$.

**Étape 4 — Interpréter géométriquement.**
Le point d'affixe $z=5-12i$ a pour coordonnées $(5\,;\,-12)$ : il est situé dans le quatrième quadrant. Le module $|z|=13$ est la distance entre ce point et l'origine du repère.

> **Conclusion.** La valeur demandée est $|z|=\boxed{13}$.`,
    r`**Étape 1 — Vérifier A.**
Pour $z\neq0$, posons $x=\dfrac{\operatorname{Re}(z)}{|z|}$ et $y=\dfrac{\operatorname{Im}(z)}{|z|}$. Alors $x^2+y^2=\dfrac{\operatorname{Re}(z)^2+\operatorname{Im}(z)^2}{|z|^2}=\dfrac{|z|^2}{|z|^2}=1$ : le point est sur le cercle trigonométrique. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
Pour $z=-1+i$, on a $|z|=\sqrt2$, donc pour tout argument $\theta$ on a $\cos\theta=-\dfrac{1}{\sqrt2}=-\dfrac{\sqrt2}{2}$ et $\sin\theta=\dfrac{1}{\sqrt2}=\dfrac{\sqrt2}{2}$ : B est vraie. Le nombre $0$ n'a pas d'argument, donc pas d'argument principal : C est fausse.

**Étape 3 — Vérifier D.**
Si $z=|z|(\cos\theta+i\sin\theta)$ avec $|z|>0$, alors $\cos\theta=\dfrac{\operatorname{Re}(z)}{|z|}$ et $\sin\theta=\dfrac{\operatorname{Im}(z)}{|z|}$, donc $\theta$ est un argument de $z$, c'est-à-dire $\theta\equiv\arg(z)\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z\neq0$, le point de coordonnées $\left(\dfrac{\operatorname{Re}(z)}{|z|}\,;\,\dfrac{\operatorname{Im}(z)}{|z|}\right)$ appartient au cercle trigonométrique. », la proposition B : « Pour $z=-1+i$, on a $\cos\theta=-\dfrac{\sqrt2}{2}$ et $\sin\theta=\dfrac{\sqrt2}{2}$ pour tout argument $\theta$. » et la proposition D : « Si $z=|z|(\cos\theta+i\sin\theta)$, alors $\theta\equiv\arg(z)\pmod{2\pi}$. ».`,
    r`**Étape 1 — Poser les coordonnées.**
Soit $z=a+ib\neq0$ et posons $x=\dfrac{a}{|z|}$, $y=\dfrac{b}{|z|}$. Ce sont les coordonnées du point associé à l'argument $\theta$ sur le cercle trigonométrique.

**Étape 2 — Calculer $x^2+y^2$.**
On a $x^2+y^2=\dfrac{a^2}{|z|^2}+\dfrac{b^2}{|z|^2}=\dfrac{a^2+b^2}{|z|^2}$. Or $|z|^2=a^2+b^2$, donc $x^2+y^2=\dfrac{|z|^2}{|z|^2}=1$.

**Étape 3 — Éliminer les autres propositions.**
Les relations $x^2+y^2=|z|$, $x^2+y^2=|z|^2$ ou $x+y=1$ ne sont pas vérifiées en général. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+y^2=1$ ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=-2i$, on a $a=0$ et $b=-2$, donc $|z|=\sqrt{0^2+(-2)^2}=2$.

**Étape 2 — Chercher l'argument principal.**
On cherche $\theta\in]-\pi\,;\,\pi]$ tel que $\cos\theta=\dfrac{0}{2}=0$ et $\sin\theta=\dfrac{-2}{2}=-1$. La valeur qui convient est $\theta=-\dfrac{\pi}{2}$. En effet, le point d'affixe $-2i$ est sur l'axe des ordonnées, du côté négatif.

**Étape 3 — Répondre.**
L'argument principal de $z=-2i$ est $-\dfrac{\pi}{2}$, et non $\dfrac{\pi}{2}$ qui correspondrait à $z=2i$. La réponse est non.

> **Conclusion.** La réponse est « non » : l'argument principal de $z=-2i$ est $-\dfrac{\pi}{2}$, et non $\dfrac{\pi}{2}$.`,
    r`**Étape 1 — Vérifier A.**
Pour $z=a+ib\neq0$, la définition de l'argument donne $\cos\theta=\dfrac{a}{|z|}=\dfrac{a}{\sqrt{a^2+b^2}}$ et $\sin\theta=\dfrac{b}{|z|}=\dfrac{b}{\sqrt{a^2+b^2}}$ : A est vraie.

**Étape 2 — Réfuter B.**
Si $\theta$ et $\theta'$ sont deux arguments d'un même complexe non nul, alors $\theta'=\theta+2k\pi$ avec $k\in\mathbb{Z}$. Leur différence est donc un multiple de $2\pi$, jamais $\dfrac{\pi}{2}$ : B est fausse.

**Étape 3 — Vérifier C et D.**
L'argument d'un complexe non nul est défini modulo $2\pi$ : C est vraie. Pour $z=-1$, on a $|z|=1$, $\cos\theta=-1$ et $\sin\theta=0$ ; dans $]-\pi\,;\,\pi]$, la solution est $\theta=\pi$, donc l'argument principal de $-1$ est $\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=a+ib\neq0$, un argument $\theta$ de $z$ vérifie $\cos\theta=\dfrac{a}{\sqrt{a^2+b^2}}$ et $\sin\theta=\dfrac{b}{\sqrt{a^2+b^2}}$. », la proposition C : « Si $z\neq0$, $\arg(z)$ est défini modulo $2\pi$. » et la proposition D : « L'argument principal de $z=-1$ est $\pi$. ».`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $z=3+4i$, on a $|z|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 2 — Appliquer la définition de l'argument.**
Un réel $\theta$ est un argument de $z$ si et seulement si $\cos\theta=\dfrac{\operatorname{Re}(z)}{|z|}=\dfrac35$ et $\sin\theta=\dfrac{\operatorname{Im}(z)}{|z|}=\dfrac45$.

**Étape 3 — Conclure.**
Les valeurs $\dfrac35$ et $\dfrac45$ vérifient bien $\left(\dfrac35\right)^2+\left(\dfrac45\right)^2=\dfrac{9+16}{25}=1$ : elles définissent donc un argument de $z$.

> **Conclusion.** La réponse est « oui » : $z=3+4i$ a pour argument le réel $\theta$ tel que $\cos\theta=\dfrac35$ et $\sin\theta=\dfrac45$.`,
    r`**Étape 1 — Vérifier A.**
La forme trigonométrique d'un complexe non nul est $z=|z|(\cos\theta+i\sin\theta)$ avec $|z|>0$ et $\theta\equiv\arg(z)\pmod{2\pi}$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour tout argument $\theta$ de $z\neq0$, on a $\cos\theta=\dfrac{\operatorname{Re}(z)}{|z|}$, et $\cos(\arg z)$ ne dépend pas du choix de l'argument puisque le cosinus est $2\pi$-périodique : B est vraie. Le module de $z=a+ib$ est $\sqrt{a^2+b^2}$ : C est vraie.

**Étape 3 — Réfuter D.**
L'argument principal appartient à $]-\pi\,;\,\pi]$, et non à $[0\,;\,2\pi[$. Par exemple l'argument principal de $z=-1$ est $\pi$, qui n'appartient pas à $[0\,;\,2\pi[$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout complexe $z\neq0$ s'écrit $z=|z|(\cos\theta+i\sin\theta)$ où $\theta\equiv\arg(z)\pmod{2\pi}$. », la proposition B : « Pour $z\neq0$, on a $\cos(\arg z)=\dfrac{\operatorname{Re}(z)}{|z|}$. » et la proposition C : « Le module de $z=a+ib$ vaut $\sqrt{a^2+b^2}$. ».`,
  ],
  "exp-complexes-geometrie-p1-s1": [
    r`**Étape 1 — Comparer les modules.**
Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors les modules des deux membres sont égaux : $r=|r(\cos\theta+i\sin\theta)|$ et $r'=|r'(\cos\theta'+i\sin\theta')|$, donc $r=r'$.

**Étape 2 — Comparer les arguments.**
Après division par $r=r'>0$, on obtient $\cos\theta+i\sin\theta=\cos\theta'+i\sin\theta'$, donc $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$. Cela équivaut à $\theta\equiv\theta'\pmod{2\pi}$.

**Étape 3 — Éliminer les autres propositions.**
La condition sans modulo est trop forte, $r=-r'$ est impossible car $r,r'>0$, et le modulo $\pi$ donnerait des points opposés. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$ ».`,
    r`**Étape 1 — Identifier la forme trigonométrique.**
Le complexe s'écrit $z=r(\cos\theta+i\sin\theta)$ avec ici $r=2$ et $\theta=\frac{\pi}{3}$.

**Étape 2 — Lire le module.**
Par définition, $r=|z|$ est le nombre strictement positif placé devant le facteur trigonométrique. On lit donc directement $r=2$.

**Étape 3 — Vérifier.**
On peut calculer $z=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$, puis $|z|=\sqrt{1^2+(\sqrt3)^2}=\sqrt4=2$, ce qui confirme la lecture.

> **Conclusion.** Le module demandé est $r=\boxed{2}$.`,
    r`**Étape 1 — Interpréter l'ajout de $2\pi$.**
Les réels $\theta$ et $\theta+2\pi$ représentent le même angle sur le cercle trigonométrique : ajouter $2\pi$ revient à effectuer un tour complet.

**Étape 2 — Utiliser la périodicité.**
Pour tout réel $\theta$, on a $\cos(\theta+2\pi)=\cos\theta$ et $\sin(\theta+2\pi)=\sin\theta$. Donc $\cos(\theta+2\pi)+i\sin(\theta+2\pi)=\cos\theta+i\sin\theta$.

**Étape 3 — Conclure.**
En multipliant les deux membres par $2>0$, on obtient bien l'égalité demandée : les deux écritures représentent le même complexe.

> **Conclusion.** La réponse est « oui » : $2(\cos\theta+i\sin\theta)=2\left(\cos(\theta+2\pi)+i\sin(\theta+2\pi)\right)$ pour tout réel $\theta$.`,
    r`**Étape 1 — Vérifier A et B.**
L'égalité des modules donne $r=r'$ : A est vraie. En divisant par $r=r'>0$, on obtient $\cos\theta+i\sin\theta=\cos\theta'+i\sin\theta'$, d'où $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ : B est vraie.

**Étape 2 — Réfuter C.**
Les égalités $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ caractérisent l'égalité des angles modulo $2\pi$, pas l'égalité exacte : par exemple $\theta=0$ et $\theta'=2\pi$ conviennent sans être égaux. C est fausse.

**Étape 3 — Vérifier D.**
Si $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$, alors $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$, donc les deux formes trigonométriques sont égales : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$. », la proposition B : « Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$. » et la proposition D : « Si $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$, alors $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$. ».`,
    r`**Étape 1 — Analyser la proposition C.**
On a $\frac{7\pi}{3}=\frac{\pi}{3}+2\pi$. Les deux arguments diffèrent donc de $2\pi$, multiple de $2\pi$ : les deux nombres complexes sont égaux.

**Étape 2 — Éliminer les autres propositions.**
En A, $\frac{\pi}{3}$ et $\frac{\pi}{6}$ ne diffèrent pas d'un multiple de $2\pi$. En B, l'un des modules est $-2$, qui est négatif et n'est pas un module. En D, $\frac{4\pi}{3}-\frac{\pi}{3}=\pi$, qui n'est pas un multiple de $2\pi$.

**Étape 3 — Conclure.**
Seule la proposition C présente deux formes trigonométriques égales, avec le même module $2$ et des arguments congrus modulo $2\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ et $2\left(\cos\frac{7\pi}{3}+i\sin\frac{7\pi}{3}\right)$ ».`,
    r`**Étape 1 — Lire le module.**
Dans $z=3\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)$, le facteur positif placé devant est $3$. On a donc $|z|=3$.

**Étape 2 — Lire un argument.**
Le nombre $\theta=\frac{\pi}{5}$ vérifie $\cos\theta=\frac{\operatorname{Re}(z)}{|z|}$ et $\sin\theta=\frac{\operatorname{Im}(z)}{|z|}$. C'est donc un argument de $z$, défini modulo $2\pi$.

**Étape 3 — Éliminer les autres propositions.**
Ajouter $\pi$ à l'argument changerait le signe du complexe, échanger module et argument n'a pas de sens, et un argument n'est pas défini modulo $\pi$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « module $3$ et argument $\frac{\pi}{5}$ modulo $2\pi$ ».`,
    r`**Étape 1 — Relier $r$ et le module.**
Pour $z=r\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$ avec $r>0$, la forme trigonométrique donne directement $|z|=r$.

**Étape 2 — Utiliser la donnée.**
L'énoncé indique $|z|=5$. Par conséquent $r=5$.

**Étape 3 — Vérifier.**
On peut développer : $z=5\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\frac{5\sqrt2}{2}+i\frac{5\sqrt2}{2}$. Alors $|z|^2=\frac{25\times2}{4}+\frac{25\times2}{4}=25$, donc $|z|=5$.

> **Conclusion.** La valeur demandée est $r=\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'énoncé d'unicité.**
Si $r,r'>0$ et $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$, alors $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$.

**Étape 2 — Appliquer au complexe non nul.**
Un complexe non nul $z$ possède une forme trigonométrique $z=r(\cos\theta+i\sin\theta)$ avec $r=|z|>0$. D'après l'unicité, le module $r$ est unique et l'argument $\theta$ est unique modulo $2\pi$.

**Étape 3 — Conclure.**
Le couple $(r,\theta)$ est donc bien unique modulo $2\pi$ pour l'argument.

> **Conclusion.** La réponse est « oui » : pour un complexe non nul, le couple $(r,\theta)$ avec $r>0$ est unique modulo $2\pi$.`,
    r`**Étape 1 — Vérifier A.**
Deux formes trigonométriques égales ont le même module : la première donne $|z|=r$ et la seconde $|z|=r'$, donc $r=r'$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Sans préciser « modulo $2\pi$ », l'écriture n'est pas unique : $2(\cos0+i\sin0)=2(\cos2\pi+i\sin2\pi)$ alors que $0\neq2\pi$. B est fausse. L'égalité des modules donne $r=r'$, puis l'unicité de la forme algébrique donne $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ : C est vraie.

**Étape 3 — Vérifier D.**
Les égalités simultanées des cosinus et des sinus caractérisent les angles égaux modulo $2\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'égalité des modules de deux formes trigonométriques égales donne $r=r'$. », la proposition C : « L'unicité de la forme algébrique permet d'affirmer que $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$. » et la proposition D : « Deux réels $\theta$ et $\theta'$ vérifient $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ si et seulement si $\theta\equiv\theta'\pmod{2\pi}$. ».`,
    r`**Étape 1 — Isoler $k$.**
On part de $\frac{17\pi}{4}=\frac{\pi}{4}+2k\pi$. En retranchant $\frac{\pi}{4}$ aux deux membres, on obtient $\frac{16\pi}{4}=2k\pi$.

**Étape 2 — Simplifier.**
On a $\frac{16\pi}{4}=4\pi$, donc $4\pi=2k\pi$. En divisant par $2\pi$, il vient $k=2$.

**Étape 3 — Vérifier.**
On retrouve bien $\frac{\pi}{4}+4\pi=\frac{\pi}{4}+\frac{16\pi}{4}=\frac{17\pi}{4}$. L'entier $k=2$ correspond à deux tours complets ajoutés à l'argument.

> **Conclusion.** La valeur demandée est $k=\boxed{2}$.`,
    r`**Étape 1 — Calculer l'argument de la forme proposée.**
Dans $2\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)$, l'argument est $\frac{\pi}{2}$. On peut ajouter $2\pi$ sans changer le complexe, soit $\frac{\pi}{2}+2\pi=\frac{5\pi}{2}$.

**Étape 2 — Vérifier la proposition D.**
Ainsi $2\left(\cos\frac{5\pi}{2}+i\sin\frac{5\pi}{2}\right)=2\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)=2i$. La proposition D est correcte.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne $2$, la proposition B donne $-2$, et la proposition C donne $-2i$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2\left(\cos\frac{5\pi}{2}+i\sin\frac{5\pi}{2}\right)$ ».`,
    r`**Étape 1 — Calculer le module du facteur trigonométrique.**
Pour $\theta=\frac{\pi}{3}$, on a $\cos^2\theta+\sin^2\theta=1$, donc $\left|\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right|=1$.

**Étape 2 — Tenir compte du coefficient $-2$.**
Le module d'un produit est le produit des modules : $|z|=|-2|\times\left|\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right|=2\times1=2$.

**Étape 3 — Vérifier par le calcul algébrique.**
On a $z=-2\left(\frac12+i\frac{\sqrt3}{2}\right)=-1-i\sqrt3$, donc $|z|=\sqrt{(-1)^2+(-\sqrt3)^2}=\sqrt{1+3}=2$. Le module est bien strictement positif.

> **Conclusion.** Le module demandé est $|z|=\boxed{2}$.`,
    r`**Étape 1 — Comparer les modules.**
Les deux nombres ont le même module $2>0$. Il reste à comparer leurs arguments : $\theta=\frac{\pi}{4}$ et $\theta'=-\frac{\pi}{4}$.

**Étape 2 — Tester la congruence modulo $2\pi$.**
La différence vaut $\theta-\theta'=\frac{\pi}{4}-\left(-\frac{\pi}{4}\right)=\frac{\pi}{2}$. Ce n'est pas un multiple de $2\pi$.

**Étape 3 — Conclure.**
Les deux formes trigonométriques ont des arguments différents modulo $2\pi$ : elles représentent deux complexes distincts, conjugués l'un de l'autre.

> **Conclusion.** La réponse est « non » : $\frac{\pi}{4}\not\equiv-\frac{\pi}{4}\pmod{2\pi}$, donc les deux complexes ne sont pas égaux.`,
    r`**Étape 1 — Comparer les arguments.**
On a $\arg(z)=\frac{\pi}{3}$ et $\arg(z')=\frac{7\pi}{3}$. La différence est $\arg(z')-\arg(z)=\frac{7\pi}{3}-\frac{\pi}{3}=\frac{6\pi}{3}=2\pi$.

**Étape 2 — Identifier $k$.**
On cherche $k$ tel que $\arg(z')=\arg(z)+2k\pi$. Ici $2\pi=2\times1\times\pi$, donc $k=1$.

**Étape 3 — Vérifier l'égalité des complexes.**
Les modules sont égaux à $3$ et les arguments diffèrent de $2\pi$ : on a bien $z=z'$, ce qui confirme que $k=1$ convient.

> **Conclusion.** La valeur demandée est $k=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Deux formes trigonométriques égales ont le même module, donc A est vraie. L'unicité énoncée au cours affirme que $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$ : B est vraie.

**Étape 2 — Réfuter C.**
Le module $\pi$ est trop petit : $\theta\equiv\theta'\pmod{\pi}$ autoriserait un écart de $\pi$, soit des points opposés et non égaux. Par exemple $2(\cos0+i\sin0)=2$ et $2(\cos\pi+i\sin\pi)=-2$ ne sont pas égaux. C est fausse.

**Étape 3 — Vérifier D.**
L'unicité permet de comparer directement le module et l'argument modulo $2\pi$ de deux écritures trigonométriques sans repasser par la forme algébrique : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux formes trigonométriques égales ont le même module. », la proposition B : « Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$. » et la proposition D : « L'unicité de la forme trigonométrique permet de comparer deux écritures sans développer. ».`,
    r`**Étape 1 — Identifier ce qui est unique.**
Dans l'écriture $z=r(\cos\theta+i\sin\theta)$ avec $r>0$, le module $r=|z|$ est unique. L'argument $\theta$ n'est pas unique au sens strict : $\theta$ et $\theta+2\pi$ donnent le même complexe.

**Étape 2 — Formuler l'unicité.**
L'unicité de la forme trigonométrique signifie que deux couples $(r,\theta)$ et $(r',\theta')$ donnent le même complexe si et seulement si $r=r'$ et $\theta\equiv\theta'\pmod{2\pi}$.

**Étape 3 — Éliminer les autres propositions.**
Le couple n'est pas unique sans condition, l'argument n'est pas défini modulo $\pi$, et l'unicité ne dépend pas de la valeur de $r$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « modulo $2\pi$ pour $\theta$ ».`,
    r`**Étape 1 — Comparer les modules.**
Les deux complexes ont pour module $4>0$. Pour qu'ils soient égaux, il faut et il suffit que leurs arguments soient congrus modulo $2\pi$.

**Étape 2 — Calculer la différence des arguments.**
Les arguments sont $\frac{\pi}{5}$ et $-\frac{\pi}{5}$. Leur différence vaut $\frac{\pi}{5}-\left(-\frac{\pi}{5}\right)=\frac{2\pi}{5}$, qui n'est pas un multiple de $2\pi$.

**Étape 3 — Conclure.**
Les arguments ne sont pas congrus modulo $2\pi$ : les deux complexes ont la même partie réelle mais des parties imaginaires opposées. Ils ne sont pas égaux.

> **Conclusion.** La réponse est « non » : $\frac{\pi}{5}\not\equiv-\frac{\pi}{5}\pmod{2\pi}$, donc les deux complexes ne sont pas égaux.`,
    r`**Étape 1 — Vérifier A et B.**
L'égalité des modules de deux formes trigonométriques égales donne $r=r'$ : A est vraie. L'unicité complète ajoute $\theta\equiv\theta'\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.**
Si deux complexes ont le même module $r$ et des arguments $\theta\equiv\theta'\pmod{2\pi}$, alors $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$, donc $r(\cos\theta+i\sin\theta)=r(\cos\theta'+i\sin\theta')$ : C est vraie.

**Étape 3 — Réfuter D.**
Deux complexes de même module ne sont pas nécessairement égaux : $1$ et $i$ ont tous deux pour module $1$ mais sont distincts. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $r(\cos\theta+i\sin\theta)=r'(\cos\theta'+i\sin\theta')$ avec $r,r'>0$, alors $r=r'$. », la proposition B : « Si deux formes trigonométriques sont égales, alors $\theta\equiv\theta'\pmod{2\pi}$. » et la proposition C : « Deux nombres complexes de même module et d'arguments égaux modulo $2\pi$ sont égaux. ».`,
    r`**Étape 1 — Calculer la différence.**
On a $\theta-\theta'=\frac{\pi}{4}-\left(-\frac{7\pi}{4}\right)=\frac{\pi}{4}+\frac{7\pi}{4}=\frac{8\pi}{4}=2\pi$.

**Étape 2 — Reconnaître un multiple de $2\pi$.**
La différence trouvée est exactement $2\pi=1\times2\pi$, donc elle est bien un multiple entier de $2\pi$.

**Étape 3 — Conclure.**
La congruence $\theta\equiv\theta'\pmod{2\pi}$ est vérifiée : les deux réels définissent le même angle sur le cercle trigonométrique. On peut aussi vérifier que $\cos\left(-\frac{7\pi}{4}\right)=\cos\frac{\pi}{4}$ et $\sin\left(-\frac{7\pi}{4}\right)=\sin\frac{\pi}{4}$.

> **Conclusion.** La réponse est « oui » : $\frac{\pi}{4}-\left(-\frac{7\pi}{4}\right)=2\pi$, donc $\theta\equiv\theta'\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et C.**
La forme trigonométrique d'un complexe non nul est entièrement déterminée par son module et son argument modulo $2\pi$ : A est vraie. Pour $z=r(\cos\theta+i\sin\theta)$ avec $r>0$, on a $|z|=r$ : C est vraie.

**Étape 2 — Réfuter B.**
L'argument principal appartient à $]- \pi\,;\,\pi]$, et non à $[0\,;\,2\pi[$. Par exemple l'argument principal de $-1$ est $\pi$, qui n'est pas dans $[0\,;\,2\pi[$. B est fausse.

**Étape 3 — Vérifier D.**
Deux formes trigonométriques égales ont des arguments congrus modulo $2\pi$ d'après l'unicité : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La forme trigonométrique d'un complexe non nul est déterminée par son module et son argument modulo $2\pi$. », la proposition C : « Si $z=r(\cos\theta+i\sin\theta)$ avec $r>0$, alors $|z|=r$. » et la proposition D : « Deux formes trigonométriques égales ont des arguments congrus modulo $2\pi$. ».`,
  ],
  "exp-complexes-geometrie-p1-s2": [
    r`**Étape 1 — Rappeler la définition d'une forme trigonométrique.**
Un complexe non nul $z$ s'écrit $z=r(\cos\theta+i\sin\theta)$ avec $r=|z|>0$. Le module doit donc être strictement positif.

**Étape 2 — Appliquer au nombre $0$.**
Or $|0|=\sqrt{0^2+0^2}=0$. Il est impossible de choisir $r>0$ tel que $0=r(\cos\theta+i\sin\theta)$, puisque le module du membre de droite serait $r>0$ et non $0$.

**Étape 3 — Éliminer les autres propositions.**
L'absence de partie imaginaire ne gêne pas les réels non nuls, $\cos\theta=0$ a des solutions comme $\frac{\pi}{2}$, et le cercle trigonométrique est de rayon $1$ et non $2$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Car $|0|=0$ et une forme trigonométrique exige un module strictement positif. ».`,
    r`**Étape 1 — Écrire $0$ sous forme algébrique.**
Le nombre $0$ s'écrit $0=0+0i$ : sa partie réelle et sa partie imaginaire sont toutes deux nulles.

**Étape 2 — Appliquer la formule du module.**
Pour $z=a+ib$, on a $|z|=\sqrt{a^2+b^2}$. Ici $a=0$ et $b=0$, donc $|0|=\sqrt{0^2+0^2}=\sqrt{0}$.

**Étape 3 — Conclure.**
On obtient $|0|=0$. C'est d'ailleurs la seule valeur possible pour un module nul, et cela explique que $0$ ne puisse pas avoir de forme trigonométrique avec $r>0$.

> **Conclusion.** La valeur demandée est $|0|=\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition de l'argument principal.**
L'argument principal d'un complexe $z$ est l'unique argument de $z$ appartenant à $]-\pi\,;\,\pi]$. Il n'est défini que pour $z\neq0$.

**Étape 2 — Appliquer au nombre $0$.**
Le nombre $0$ n'a aucun argument, puisque son module vaut $0$ et qu'aucune écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$ ne peut le représenter. Il n'a donc pas davantage d'argument principal.

**Étape 3 — Conclure.**
Affirmer que $0$ possède l'argument principal $0$ reviendrait à écrire $0=0(\cos0+i\sin0)$ avec $r=0$, ce qui est exclu par la définition.

> **Conclusion.** La réponse est « non » : le nombre $0$ n'a pas d'argument, donc pas d'argument principal.`,
    r`**Étape 1 — Vérifier A et B.**
Le nombre $0$ n'a pas d'argument : A est vraie. En effet, s'il existait $r>0$ et $\theta$ tels que $0=r(\cos\theta+i\sin\theta)$, le module donnerait $0=r$, ce qui contredit $r>0$ : B est vraie.

**Étape 2 — Réfuter C.**
Dire que $0$ a pour argument $0$ modulo $2\pi$ supposerait que $0$ possède un argument, ce qui est faux. C est fausse.

**Étape 3 — Vérifier D.**
Par définition, $\arg(z)$ n'est introduit que pour $z\neq0$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre $0$ n'a pas d'argument. », la proposition B : « On ne peut pas écrire $0=r(\cos\theta+i\sin\theta)$ avec $r>0$. » et la proposition D : « Lorsque l'on parle de $\arg(z)$, on suppose $z\neq0$. ».`,
    r`**Étape 1 — Examiner chaque nombre.**
Les nombres $1$, $i$ et $-1$ sont tous non nuls : leurs modules valent respectivement $1$, $1$ et $1$, et ils possèdent donc chacun un argument, respectivement $0$, $\frac{\pi}{2}$ et $\pi$ modulo $2\pi$.

**Étape 2 — Examiner $0$.**
Le nombre $0$ a pour module $0$. Il ne peut pas s'écrire $r(\cos\theta+i\sin\theta)$ avec $r>0$, car le module du membre de droite vaudrait $r>0\neq0$.

**Étape 3 — Conclure.**
Le seul nombre complexe sans argument est $0$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Éliminer A et D.**
La proposition A attribue un argument à $0$, ce qui est contraire à la définition. La proposition D est contradictoire : elle affirme à la fois que $|0|=0$ et que $0$ possède un argument principal, alors qu'un argument principal exige un module strictement positif.

**Étape 2 — Éliminer C.**
Le module de $0$ vaut $0$ et non $1$, donc C est fausse.

**Étape 3 — Valider B.**
L'écriture $0=r(\cos\theta+i\sin\theta)$ imposerait $r=|0|=0$, ce qui contredit l'exigence $r>0$ d'une forme trigonométrique. C'est bien parce que son module vaut $0$ que $0$ n'a pas d'argument. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ n'a pas d'argument car son module vaut $0$. ».`,
    r`**Étape 1 — Utiliser l'égalité des parties réelle et imaginaire.**
Un complexe $z=(x-2)+i(y+1)$ est nul si et seulement si sa partie réelle et sa partie imaginaire sont toutes deux nulles.

**Étape 2 — Résoudre pour $x$.**
La partie réelle est $x-2$. On doit donc avoir $x-2=0$, d'où $x=2$. La partie imaginaire donne de son côté $y+1=0$, soit $y=-1$.

**Étape 3 — Vérifier.**
Avec $x=2$ et $y=-1$, on obtient $z=(2-2)+i(-1+1)=0+0i=0$. Le nombre $z$ est bien nul, et il n'a alors pas d'argument.

> **Conclusion.** La valeur demandée est $x=\boxed{2}$.`,
    r`**Étape 1 — Rappeler le domaine de définition de l'argument.**
L'argument $\arg(z)$ est défini pour tout complexe $z\neq0$, et seulement pour ceux-là. La notation $\arg(0)$ n'a donc pas de sens.

**Étape 2 — Appliquer au nombre $0$.**
Comme $|0|=0$, il n'existe pas de réel $\theta$ tel que $0=r(\cos\theta+i\sin\theta)$ avec $r>0$. On ne peut donc pas parler de $\arg(0)$ modulo $2\pi$.

**Étape 3 — Conclure.**
La question « $\arg(0)$ est-il défini modulo $2\pi$ ? » appelle une réponse négative, car $\arg(0)$ n'est pas défini du tout.

> **Conclusion.** La réponse est « non » : le nombre $0$ n'a pas d'argument, donc $\arg(0)$ n'est pas défini modulo $2\pi$.`,
    r`**Étape 1 — Vérifier A et C.**
Pour $z=a+ib$, on a $|z|=\sqrt{a^2+b^2}$, qui est nul si et seulement si $a=b=0$, c'est-à-dire $z=0$ : A est vraie. Si $z\neq0$, alors $a^2+b^2>0$, donc $|z|>0$ : C est vraie.

**Étape 2 — Réfuter B.**
Le nombre $0$ n'a aucun argument, donc il ne possède pas une infinité d'arguments modulo $2\pi$. B est fausse.

**Étape 3 — Vérifier D.**
Si $0=r(\cos\theta+i\sin\theta)$ avec $r>0$, la prise de module donnerait $0=r$, ce qui est impossible. La forme trigonométrique ne représente donc jamais $0$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout complexe $z$, $|z|=0$ équivaut à $z=0$. », la proposition C : « Un complexe non nul a un module strictement positif. » et la proposition D : « La forme trigonométrique $r(\cos\theta+i\sin\theta)$ avec $r>0$ ne peut pas représenter $0$. ».`,
    r`**Étape 1 — Écrire la condition de nullité.**
Le complexe $z=(x+2)+i(2x+4)$ est nul si et seulement si $x+2=0$ et $2x+4=0$.

**Étape 2 — Résoudre.**
La première équation donne $x=-2$. La seconde donne $2x=-4$, soit $x=-2$. Les deux équations sont donc compatibles et donnent la même valeur.

**Étape 3 — Vérifier.**
Pour $x=-2$, on a $z=(-2+2)+i(2\times(-2)+4)=0+i(-4+4)=0$. Le complexe est bien nul ; il n'a donc pas d'argument.

> **Conclusion.** La valeur demandée est $x=\boxed{-2}$.`,
    r`**Étape 1 — Rappeler le domaine de $\arg$.**
La notation $\arg(z)$ n'a de sens que pour $z\neq0$. Pour $1+i$, $i$ et $-3$, les modules valent respectivement $\sqrt2$, $1$ et $3$ : ces nombres sont non nuls et ont bien un argument.

**Étape 2 — Examiner $\arg(0)$.**
Le nombre $0$ a pour module $0$. Il ne possède pas de forme trigonométrique $r(\cos\theta+i\sin\theta)$ avec $r>0$, donc il n'a pas d'argument.

**Étape 3 — Conclure.**
Parmi les quatre écritures, seule $\arg(0)$ n'a pas de sens. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\arg(0)$ ».`,
    r`**Étape 1 — Traduire $z=0$ en équations.**
On a $z=(x^2-4)+i(y-1)$. Donc $z=0$ équivaut à $x^2-4=0$ et $y-1=0$.

**Étape 2 — Résoudre avec $x>0$.**
De $x^2-4=0$ on tire $x^2=4$, donc $x=2$ ou $x=-2$. Comme $x>0$, on retient $x=2$. De $y-1=0$ on tire $y=1$.

**Étape 3 — Calculer la somme.**
On obtient $x+y=2+1=3$. Avec ces valeurs, $z=0$ et ce complexe nul n'a pas d'argument.

> **Conclusion.** La valeur demandée est $x+y=\boxed{3}$.`,
    r`**Étape 1 — Se placer dans le cadre de la forme trigonométrique.**
Une forme trigonométrique est une écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$ et $\theta\in\mathbb{R}$. Le module du complexe représenté vaut alors $r$, qui est strictement positif.

**Étape 2 — Prendre le module de $0$.**
Or le module de $0$ est $|0|=0$. Il n'est pas strictement positif. On ne peut donc pas choisir $r>0$ tel que $0=r(\cos\theta+i\sin\theta)$.

**Étape 3 — Conclure.**
Le nombre $0$ ne peut pas s'écrire sous forme trigonométrique, ce qui revient à dire qu'il n'a pas d'argument.

> **Conclusion.** La réponse est « non » : $|0|=0$ et une forme trigonométrique exige $r>0$, donc $0$ n'a pas d'écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$.`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Le complexe $z=(a-1)+i(b+2)$ a pour partie réelle $a-1$ et pour partie imaginaire $b+2$.

**Étape 2 — Utiliser $z=0$.**
Un complexe est nul si et seulement si ses deux parties sont nulles : $a-1=0$ et $b+2=0$. On en déduit $a=1$ et $b=-2$.

**Étape 3 — Calculer la somme.**
On obtient $a+b=1+(-2)=1-2=-1$. Pour ces valeurs, $z=0$, qui n'a pas d'argument.

> **Conclusion.** La valeur demandée est $a+b=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
La règle $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ s'applique à $z,z'\in\mathbb{C}^*$ : A est vraie. Le quotient $z/z'$ n'est défini que si $z'\neq0$, et son argument n'existe pas lorsque $z'=0$ : B est vraie.

**Étape 2 — Vérifier C.**
Le module de $0$ vaut $0$. Si $0=r(\cos\theta+i\sin\theta)$ avec $r>0$, la prise de module donnerait $0=r$, contradiction. Donc $0$ n'a pas de forme trigonométrique avec $r>0$ : C est vraie.

**Étape 3 — Réfuter D.**
La définition d'une forme trigonométrique impose $r>0$. L'écriture avec $r=0$ n'est pas une forme trigonométrique et ne définit pas $\arg(0)$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La formule $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ suppose $z\neq0$ et $z'\neq0$. », la proposition B : « Le quotient $z/z'$ n'a pas d'argument défini si $z'=0$. » et la proposition C : « Le module de $0$ est $0$, donc $0$ ne peut pas avoir de forme trigonométrique avec $r>0$. ».`,
    r`**Étape 1 — Rappeler le domaine de l'argument.**
L'argument d'un complexe n'est défini que pour un complexe non nul. Le nombre $0$ ne possède aucune écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$, puisqu'une telle écriture a pour module $r>0$.

**Étape 2 — Examiner les propositions.**
Les valeurs $0$, $\frac{\pi}{2}$ et $\pi$ sont des arguments possibles de complexes non nuls, mais attribuer l'une d'elles à $0$ n'a pas de sens. La notation $\arg(0)$ elle-même est donc dépourvue de signification.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A : $\arg(0)$ n'existe pas.

> **Conclusion.** La bonne réponse est la proposition A : « $\arg(0)$ n'existe pas. ».`,
    r`**Étape 1 — Rappeler la condition sur $r$.**
Une forme trigonométrique s'écrit $r(\cos\theta+i\sin\theta)$ avec $r>0$. Ici, l'écriture proposée utilise le coefficient $r=0$.

**Étape 2 — Montrer que $r=0$ est exclu.**
Le membre de gauche, $0(\cos\theta+i\sin\theta)$, vaut effectivement $0$ pour tout $\theta$. Mais le coefficient $0$ n'est pas strictement positif : ce n'est donc pas une forme trigonométrique.

**Étape 3 — Conclure.**
L'écriture $0(\cos\theta+i\sin\theta)$ ne définit pas un argument de $0$ ; elle ne fait que traduire le fait que $0$ est nul.

> **Conclusion.** La réponse est « non » : dans $0(\cos\theta+i\sin\theta)$, le coefficient $r=0$ n'est pas strictement positif, donc ce n'est pas une forme trigonométrique.`,
    r`**Étape 1 — Vérifier A et B.**
Le nombre $0$ n'a pas d'argument, donc il n'a pas d'argument principal : A est vraie. Si $z\neq0$, alors $a^2+b^2>0$ et $|z|=\sqrt{a^2+b^2}>0$ ; l'argument de $z$ est alors défini : B est vraie.

**Étape 2 — Réfuter C.**
L'argument principal est unique lorsqu'il existe, et il n'existe pas pour $0$. Dire que $0$ admet deux arguments principaux est donc faux. C est fausse.

**Étape 3 — Vérifier D.**
Toute forme $r(\cos\theta+i\sin\theta)$ avec $r>0$ a un module strictement positif, donc ne peut pas représenter $0$. Cette écriture est bien réservée aux complexes non nuls : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre $0$ n'a pas d'argument principal. », la proposition B : « Si $z\neq0$, alors $|z|>0$ et $\arg(z)$ est défini. » et la proposition D : « L'écriture $r(\cos\theta+i\sin\theta)$ avec $r>0$ est réservée aux complexes non nuls. ».`,
    r`**Étape 1 — Calculer $|0|$.**
On a $|0|=0$. Le module de $0$ n'est donc pas strictement positif.

**Étape 2 — Comparer avec la condition $r>0$.**
Dans une forme trigonométrique $r(\cos\theta+i\sin\theta)$, le réel $r$ doit être strictement positif. Ici, impossible de choisir $r=|0|>0$ puisque $|0|=0$.

**Étape 3 — Conclure.**
Le module nul de $0$ empêche toute écriture trigonométrique avec $r>0$, ce qui confirme que $0$ n'a pas d'argument.

> **Conclusion.** La réponse est « non » : $|0|=0$ n'est pas strictement positif, donc on ne peut pas choisir $r=|0|>0$ dans une forme trigonométrique.`,
    r`**Étape 1 — Vérifier A et C.**
Le nombre $0$ ne peut pas s'écrire $r(\cos\theta+i\sin\theta)$ avec $r>0$, car la prise de module donnerait $0=r>0$, ce qui est absurde : A est vraie. Pour tout $z=a+ib\neq0$, on a $a^2+b^2>0$, donc $|z|>0$ : C est vraie.

**Étape 2 — Réfuter B.**
Prolonger $\arg$ en $0$ reviendrait à donner un argument à $0$, ce qui est contraire à la définition. Aucune valeur de $\arg(0)$ n'est admise. B est fausse.

**Étape 3 — Vérifier D.**
Les règles de calcul sur les arguments, comme $\arg(zz')\equiv\arg(z)+\arg(z')$, supposent que tous les complexes concernés sont non nuls. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ n'a pas d'argument car aucune forme $r(\cos\theta+i\sin\theta)$ avec $r>0$ ne vaut $0$. », la proposition C : « Si $z\neq0$, son module est strictement positif. » et la proposition D : « Les règles de calcul sur les arguments ne s'appliquent qu'à des complexes non nuls. ».`,
  ],
  "exp-complexes-geometrie-p1-s3": [
    r`**Étape 1 — Identifier $z=i$.**
Le nombre $i$ a pour partie réelle $0$ et pour partie imaginaire $1$. Son module vaut $|i|=\sqrt{0^2+1^2}=1$.

**Étape 2 — Appliquer la définition de l'argument.**
Un argument $\theta$ vérifie $\cos\theta=\frac{0}{1}=0$ et $\sin\theta=\frac{1}{1}=1$. Sur le cercle trigonométrique, le point de coordonnées $(0\,;\,1)$ correspond à l'angle $\frac{\pi}{2}$.

**Étape 3 — Conclure.**
On a donc $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Écrire $1+i$.**
On a $z=1+i$, donc $a=1$ et $b=1$.

**Étape 2 — Calculer le module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 3 — Élever au carré.**
On obtient $|z|^2=(\sqrt2)^2=2$. On peut aussi calculer directement $|z|^2=a^2+b^2=1^2+1^2=2$, ce qui évite la racine carrée.

**Étape 4 — Interpréter géométriquement.**
Le nombre $|1+i|^2$ est le carré de la distance entre l'origine et le point de coordonnées $(1\,;\,1)$. Cette distance vaut $\sqrt2$, et le carré de la distance vaut bien $2$, ce qui correspond aussi au carré de la norme du vecteur de coordonnées $(1\,;\,1)$.

> **Conclusion.** La valeur demandée est $|1+i|^2=\boxed{2}$.`,
    r`**Étape 1 — Écrire $1$ sous forme algébrique.**
Le nombre $1$ a pour partie réelle $1$ et pour partie imaginaire $0$. Son module vaut $|1|=1$.

**Étape 2 — Chercher un argument.**
Un argument $\theta$ vérifie $\cos\theta=\frac{1}{1}=1$ et $\sin\theta=\frac{0}{1}=0$. Le réel $0$ convient, et tous les arguments sont de la forme $2k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Conclure.**
On a bien $\arg(1)\equiv0\pmod{2\pi}$, ce qui correspond au point $(1\,;\,0)$ du cercle trigonométrique.

> **Conclusion.** La réponse est « oui » : $\arg(1)\equiv0\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et B.**
Le nombre $1$ correspond au point $(1\,;\,0)$, donc $\arg(1)\equiv0\pmod{2\pi}$ : A est vraie. Le nombre $-1$ correspond à $(-1\,;\,0)$, donc $\arg(-1)\equiv\pi\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.**
Le nombre $-i$ correspond au point $(0\,;\,-1)$ du cercle trigonométrique. Son argument est donc $-\frac{\pi}{2}$ modulo $2\pi$ : C est vraie.

**Étape 3 — Réfuter D.**
Le nombre $i$ correspond à $(0\,;\,1)$ et a pour argument $\frac{\pi}{2}$ modulo $2\pi$, pas $\pi$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(1)\equiv0\pmod{2\pi}$. », la proposition B : « $\arg(-1)\equiv\pi\pmod{2\pi}$. » et la proposition C : « $\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$. ».`,
    r`**Étape 1 — Calculer le module de $1+i\sqrt3$.**
On a $a=1$ et $b=\sqrt3$, donc $|z|=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Calculer cosinus et sinus de l'argument.**
On obtient $\cos\theta=\frac{a}{|z|}=\frac12$ et $\sin\theta=\frac{b}{|z|}=\frac{\sqrt3}{2}$. L'angle du premier quadrant qui convient est $\theta=\frac{\pi}{3}$.

**Étape 3 — Écrire la forme trigonométrique.**
Ainsi $1+i\sqrt3=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$. En développant, on retrouve $2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=1+i$, on a $a=1$ et $b=1$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 3 — Éliminer les autres propositions.**
Les valeurs $1$, $2$ et $\frac{\sqrt2}{2}$ ne correspondent pas au module de $1+i$. On peut vérifier que $\left(\frac{\sqrt2}{2}\right)^2=\frac12$, alors que $|1+i|^2=2$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt2$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $z=1+i\sqrt3$, on a $a=1$ et $b=\sqrt3$.

**Étape 2 — Calculer le module.**
On obtient $|z|=\sqrt{a^2+b^2}=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4$.

**Étape 3 — Conclure.**
Ainsi $|z|=2$. On vérifie que $z$ s'écrit $2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$.

> **Conclusion.** La valeur demandée est $|z|=\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $1-i$.**
On a $a=1$ et $b=-1$, donc $|1-i|=\sqrt{1^2+(-1)^2}=\sqrt2$.

**Étape 2 — Déterminer cosinus et sinus.**
Un argument $\theta$ vérifie $\cos\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$. Le point est dans le quatrième quadrant, donc $\theta=-\frac{\pi}{4}$ modulo $2\pi$.

**Étape 3 — Conclure.**
On a bien $1-i=\sqrt2\left(\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right)$, donc $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$.

> **Conclusion.** La réponse est « oui » : $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et C.**
Pour $z=1+i$, $|z|=\sqrt{1^2+1^2}=\sqrt2$ : A est vraie. Pour $z=1-i$, $|z|=\sqrt2$ et l'argument vaut $-\frac{\pi}{4}$ modulo $2\pi$, car le point est dans le quatrième quadrant : C est vraie.

**Étape 2 — Réfuter B.**
Le point d'affixe $1+i$ est dans le premier quadrant : son argument est $\frac{\pi}{4}$ modulo $2\pi$, et non $-\frac{\pi}{4}$. B est fausse.

**Étape 3 — Vérifier D.**
Pour $1+i\sqrt3$, le module vaut $2$ et l'argument vaut $\frac{\pi}{3}$, donc $1+i\sqrt3=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|1+i|=\sqrt2$. », la proposition C : « $|1-i|=\sqrt2$ et $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$. » et la proposition D : « $1+i\sqrt3=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$. ».`,
    r`**Étape 1 — Déterminer un argument de $1+i\sqrt3$.**
Le module vaut $|1+i\sqrt3|=2$ et l'on a $\cos\theta=\frac12$, $\sin\theta=\frac{\sqrt3}{2}$, donc $\theta=\frac{\pi}{3}$ modulo $2\pi$.

**Étape 2 — Identifier $n$.**
On écrit $\arg(1+i\sqrt3)\equiv\frac{\pi}{n}\pmod{2\pi}$ avec $\frac{\pi}{n}=\frac{\pi}{3}$. En comparant, on obtient $n=3$.

**Étape 3 — Vérifier.**
Le point d'affixe $1+i\sqrt3$ est bien dans le premier quadrant, à l'angle de $60$ degrés, soit $\frac{\pi}{3}$ radians. L'entier $n=3$ est donc correct.

> **Conclusion.** La valeur demandée est $n=\boxed{3}$.`,
    r`**Étape 1 — Calculer le module de $-1+i\sqrt3$.**
On a $a=-1$ et $b=\sqrt3$, donc $|z|=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Déterminer cosinus et sinus.**
On obtient $\cos\theta=\frac{-1}{2}=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$. Le point est dans le deuxième quadrant, donc l'angle est $\theta=\frac{2\pi}{3}$.

**Étape 3 — Écrire la forme trigonométrique.**
Ainsi $-1+i\sqrt3=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)$. En développant, on retrouve $2\left(-\frac12+i\frac{\sqrt3}{2}\right)=-1+i\sqrt3$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)$ ».`,
    r`**Étape 1 — Calculer le module de $z=-1+i\sqrt3$.**
On a $|z|=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Appliquer la définition du cosinus.**
Pour tout argument $\theta$ de $z$, on a $\cos\theta=\frac{\operatorname{Re}(z)}{|z|}=\frac{-1}{2}=-\frac12$.

**Étape 3 — Vérifier avec l'angle remarquable.**
L'argument de $z$ est $\frac{2\pi}{3}$ modulo $2\pi$, et $\cos\frac{2\pi}{3}=-\frac12$. La valeur décimale exacte est donc $-0{,}5$.

> **Conclusion.** La valeur demandée est $\cos\theta=\boxed{-0{,}5}$.`,
    r`**Étape 1 — Calculer le module de $z=-1+i\sqrt3$.**
On a $|z|=\sqrt{(-1)^2+(\sqrt3)^2}=2$.

**Étape 2 — Déterminer un argument.**
On cherche $\theta$ tel que $\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$. Le point d'affixe $z$ est dans le deuxième quadrant, donc $\theta=\frac{2\pi}{3}$ modulo $2\pi$.

**Étape 3 — Conclure.**
On a donc $\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$, ce qui correspond à la forme trigonométrique $2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)$.

> **Conclusion.** La réponse est « oui » : $\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$.`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=-1+i\sqrt3$, on a $a=-1$ et $b=\sqrt3$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=\sqrt4$.

**Étape 3 — Conclure.**
On obtient $|z|=2$. On vérifie que $z=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)=2\left(-\frac12+i\frac{\sqrt3}{2}\right)=-1+i\sqrt3$.

> **Conclusion.** La valeur demandée est $|z|=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $-1+i\sqrt3$, le module vaut $\sqrt{1+3}=2$ : A est vraie. Son argument vaut $\frac{2\pi}{3}$ modulo $2\pi$, car $\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$ : B est vraie.

**Étape 2 — Réfuter C.**
Pour $1+i\sqrt3$, le point est dans le premier quadrant et l'argument vaut $\frac{\pi}{3}$, pas $\frac{2\pi}{3}$. C est fausse.

**Étape 3 — Vérifier D.**
Pour $1-i$, on a $|1-i|=\sqrt2$ et $\arg(1-i)\equiv-\frac{\pi}{4}\pmod{2\pi}$. Donc $1-i=\sqrt2\left(\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right)$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|-1+i\sqrt3|=2$. », la proposition B : « $\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$. » et la proposition D : « $1-i=\sqrt2\left(\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right)$. ».`,
    r`**Étape 1 — Calculer le module de $-i$.**
On a $-i=0-i$, donc $|-i|=\sqrt{0^2+(-1)^2}=1$.

**Étape 2 — Déterminer l'argument principal.**
On cherche $\theta\in]-\pi\,;\,\pi]$ tel que $\cos\theta=0$ et $\sin\theta=-1$. La valeur qui convient est $\theta=-\frac{\pi}{2}$, qui appartient bien à $]-\pi\,;\,\pi]$.

**Étape 3 — Conclure.**
L'argument principal de $z=-i$ est $-\frac{\pi}{2}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Écrire $-1$ sous forme algébrique.**
On a $-1=-1+0i$, donc son module vaut $|-1|=\sqrt{(-1)^2+0^2}=1$.

**Étape 2 — Chercher un argument.**
Un argument $\theta$ vérifie $\cos\theta=\frac{-1}{1}=-1$ et $\sin\theta=0$. La valeur $\pi$ convient, et tous les arguments sont de la forme $\pi+2k\pi$.

**Étape 3 — Conclure.**
On a bien $\arg(-1)\equiv\pi\pmod{2\pi}$. Le point d'affixe $-1$ correspond à $(-1\,;\,0)$ sur le cercle trigonométrique.

> **Conclusion.** La réponse est « oui » : $\arg(-1)\equiv\pi\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et B.**
Le point d'affixe $i$ est $(0\,;\,1)$, donc $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$ : A est vraie. Le point d'affixe $-i$ est $(0\,;\,-1)$, donc $\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.**
Le point d'affixe $-1$ est $(-1\,;\,0)$, donc $\arg(-1)\equiv\pi\pmod{2\pi}$ : C est vraie.

**Étape 3 — Réfuter D.**
Le nombre $1$ a pour argument $0$ modulo $2\pi$, et non $\pi$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$. », la proposition B : « $\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$. » et la proposition C : « $\arg(-1)\equiv\pi\pmod{2\pi}$. ».`,
    r`**Étape 1 — Calculer le module de $z=-1+i\sqrt3$.**
On a $|z|=\sqrt{(-1)^2+(\sqrt3)^2}=2$.

**Étape 2 — Déterminer l'argument.**
On a $\cos\theta=\frac{-1}{2}=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$. Le point est dans le deuxième quadrant, donc $\arg(z)\equiv\frac{2\pi}{3}\pmod{2\pi}$.

**Étape 3 — Répondre.**
L'argument est $\frac{2\pi}{3}$ modulo $2\pi$, et non $\frac{\pi}{3}$, qui correspondrait à $1+i\sqrt3$. La réponse est non.

> **Conclusion.** La réponse est « non » : $\arg(-1+i\sqrt3)\equiv\frac{2\pi}{3}\pmod{2\pi}$, et non $\frac{\pi}{3}$.`,
    r`**Étape 1 — Vérifier A et C.**
Pour $1+i$, le module vaut $\sqrt2$ et l'argument vaut $\frac{\pi}{4}$, donc $1+i=\sqrt2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$ : A est vraie. Pour $1+i\sqrt3$, le module vaut $\sqrt{1+3}=2$ : C est vraie.

**Étape 2 — Réfuter B.**
Le point d'affixe $1-i$ est dans le quatrième quadrant : son argument principal est $-\frac{\pi}{4}$, pas $\frac{\pi}{4}$. B est fausse.

**Étape 3 — Vérifier D.**
Pour $-1+i\sqrt3$, on a $\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$ dans le deuxième quadrant, donc l'argument vaut $\frac{2\pi}{3}$ modulo $2\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+i=\sqrt2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$. », la proposition C : « $|1+i\sqrt3|=2$. » et la proposition D : « $-1+i\sqrt3$ a pour argument $\frac{2\pi}{3}$ modulo $2\pi$. ».`,
  ],
  "exp-complexes-geometrie-p1-s4": [
    r`**Étape 1 — Rappeler l'ordre de la méthode.**
Pour déterminer un argument de $z=a+ib\neq0$, on commence par calculer le module $r=\sqrt{a^2+b^2}$, strictement positif.

**Étape 2 — Expliquer la suite.**
On calcule ensuite $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$, puis on reconnaît une valeur remarquable en tenant compte du quadrant.

**Étape 3 — Éliminer les autres propositions.**
Calculer $\tan\theta$ seul ne distingue pas les angles opposés, remplacer $z$ par $0$ n'a pas de sens pour un argument, et $\pi$ n'est pas un argument universel. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Calculer le module $r=\sqrt{a^2+b^2}$. ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=-1+i$, on a $a=-1$ et $b=1$.

**Étape 2 — Appliquer la formule du carré du module.**
Pour $z=a+ib$, on a $|z|^2=a^2+b^2$. Donc $|z|^2=(-1)^2+1^2=1+1=2$.

**Étape 3 — Vérifier avec le module.**
On a $|z|=\sqrt2$, donc $|z|^2=(\sqrt2)^2=2$. Le point d'affixe $z$ est à la distance $\sqrt2$ de l'origine, dans le deuxième quadrant.

> **Conclusion.** La valeur demandée est $|z|^2=\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $z=-1+i$.**
On a $|z|=\sqrt{(-1)^2+1^2}=\sqrt2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.

**Étape 3 — Choisir le quadrant.**
Le point d'affixe $-1+i$ a une abscisse négative et une ordonnée positive : il est dans le deuxième quadrant. L'angle dont le cosinus vaut $-\frac{\sqrt2}{2}$ et le sinus vaut $\frac{\sqrt2}{2}$ est $\frac{3\pi}{4}$, qui appartient à $]-\pi\,;\,\pi]$.

> **Conclusion.** La réponse est « oui » : l'argument principal de $z=-1+i$ est $\frac{3\pi}{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=a+ib\neq0$, la méthode commence par $r=\sqrt{a^2+b^2}$, puis par le calcul de $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$ : A est vraie et B est vraie.

**Étape 2 — Réfuter C.**
Les signes de $a$ et de $b$ situent le point dans un quadrant et permettent de choisir le bon angle parmi les valeurs remarquables. Ils sont donc indispensables : C est fausse.

**Étape 3 — Vérifier D.**
Le quadrant est bien donné par le signe de $a$ (cosinus) et celui de $b$ (sinus) : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour déterminer un argument de $z=a+ib\neq0$, on calcule d'abord $r=\sqrt{a^2+b^2}$. », la proposition B : « On calcule ensuite $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$. » et la proposition D : « On choisit $\theta$ dans le quadrant donné par les signes de $a$ et de $b$. ».`,
    r`**Étape 1 — Calculer le module de $z=-1-i\sqrt3$.**
On a $|z|=\sqrt{(-1)^2+(-\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-1}{2}=-\frac12$ et $\sin\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2}$. Le point est dans le troisième quadrant.

**Étape 3 — Choisir l'argument principal.**
L'angle $\frac{4\pi}{3}$ modulo $2\pi$ convient, mais il n'appartient pas à $]-\pi\,;\,\pi]$. En retranchant $2\pi$, on obtient $-\frac{2\pi}{3}$, qui est l'argument principal. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Calculer le module de $z=\sqrt3+i$.**
On a $|z|=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{\sqrt3}{2}$ et $\sin\theta=\frac12$.

**Étape 3 — Choisir dans le bon quadrant.**
Le point d'affixe $\sqrt3+i$ est dans le premier quadrant. L'angle dont le cosinus vaut $\frac{\sqrt3}{2}$ et le sinus vaut $\frac12$ est $\frac{\pi}{6}$, qui appartient à $]-\pi\,;\,\pi]$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=\sqrt3+i$, on a $a=\sqrt3$ et $b=1$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=\sqrt4$.

**Étape 3 — Conclure.**
On obtient $|z|=2$. On vérifie que $z=2\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)=2\left(\frac{\sqrt3}{2}+i\frac12\right)=\sqrt3+i$.

> **Conclusion.** La valeur demandée est $|z|=\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $z=-2-2i$.**
On a $|z|=\sqrt{(-2)^2+(-2)^2}=\sqrt{4+4}=\sqrt8=2\sqrt2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-2}{2\sqrt2}=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{-2}{2\sqrt2}=-\frac{\sqrt2}{2}$.

**Étape 3 — Choisir l'argument principal.**
Le point est dans le troisième quadrant. L'angle $\frac{5\pi}{4}$ convient modulo $2\pi$, et son représentant dans $]-\pi\,;\,\pi]$ est $\frac{5\pi}{4}-2\pi=-\frac{3\pi}{4}$.

> **Conclusion.** La réponse est « oui » : l'argument principal de $z=-2-2i$ est $-\frac{3\pi}{4}$.`,
    r`**Étape 1 — Vérifier A.**
Un point d'affixe $a+ib$ avec $a<0$ et $b>0$ a une abscisse négative et une ordonnée positive : il est dans le deuxième quadrant. A est vraie.

**Étape 2 — Réfuter B.**
Si $a>0$ et $b<0$, le point est dans le quatrième quadrant : l'argument principal appartient à $]-\frac{\pi}{2}\,;\,0[$, et non à $]0\,;\,\frac{\pi}{2}[$. B est fausse.

**Étape 3 — Vérifier C et D.**
Pour $z=-1-i$, on a $|z|=\sqrt2$, donc $\cos\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$ : C est vraie. Le point étant dans le troisième quadrant, l'argument principal est $-\frac{3\pi}{4}$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a<0$ et $b>0$, le point d'affixe $a+ib$ est dans le deuxième quadrant. », la proposition C : « Pour $z=-1-i$, on a $\cos\theta=-\frac{\sqrt2}{2}$ et $\sin\theta=-\frac{\sqrt2}{2}$. » et la proposition D : « Pour $z=-1-i$, l'argument principal est $-\frac{3\pi}{4}$. ».`,
    r`**Étape 1 — Calculer le module de $z=-\sqrt3+i$.**
On a $|z|=\sqrt{(-\sqrt3)^2+1^2}=\sqrt{3+1}=2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2}$ et $\sin\theta=\frac12$. Le point est dans le deuxième quadrant.

**Étape 3 — Identifier l'angle.**
L'angle dont le cosinus vaut $-\frac{\sqrt3}{2}$ et le sinus vaut $\frac12$ est $\frac{5\pi}{6}$, qui appartient à $]-\pi\,;\,\pi]$. On a donc $\frac{5\pi}{n}=\frac{5\pi}{6}$, d'où $n=6$.

> **Conclusion.** La valeur demandée est $n=\boxed{6}$.`,
    r`**Étape 1 — Calculer le module de $z=2\sqrt3-2i$.**
On a $|z|=\sqrt{(2\sqrt3)^2+(-2)^2}=\sqrt{12+4}=\sqrt{16}=4$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}$ et $\sin\theta=\frac{-2}{4}=-\frac12$.

**Étape 3 — Choisir dans le bon quadrant.**
Le point est dans le quatrième quadrant. L'angle dont le cosinus vaut $\frac{\sqrt3}{2}$ et le sinus vaut $-\frac12$ est $-\frac{\pi}{6}$, qui appartient à $]-\pi\,;\,\pi]$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Identifier les parties réelle et imaginaire.**
Pour $z=2\sqrt3-2i$, on a $a=2\sqrt3$ et $b=-2$.

**Étape 2 — Appliquer la formule du module.**
Le module vaut $|z|=\sqrt{a^2+b^2}=\sqrt{(2\sqrt3)^2+(-2)^2}=\sqrt{12+4}=\sqrt{16}$.

**Étape 3 — Conclure.**
On obtient $|z|=4$. Le point d'affixe $z$ est dans le quatrième quadrant, à la distance $4$ de l'origine.

> **Conclusion.** La valeur demandée est $|z|=\boxed{4}$.`,
    r`**Étape 1 — Calculer le module de $z=1-i\sqrt3$.**
On a $|z|=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac12$ et $\sin\theta=-\frac{\sqrt3}{2}$.

**Étape 3 — Choisir l'argument principal.**
Le point d'affixe $1-i\sqrt3$ est dans le quatrième quadrant. L'angle $\frac{5\pi}{3}$ convient modulo $2\pi$, et son représentant dans $]-\pi\,;\,\pi]$ est $\frac{5\pi}{3}-2\pi=-\frac{\pi}{3}$.

> **Conclusion.** La réponse est « oui » : l'argument principal de $z=1-i\sqrt3$ est $-\frac{\pi}{3}$.`,
    r`**Étape 1 — Calculer le module de $z=-1+i$.**
On a $|z|=\sqrt{(-1)^2+1^2}=\sqrt2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$. Le point est dans le deuxième quadrant.

**Étape 3 — Identifier $n$.**
L'argument principal est $\frac{3\pi}{4}$. On écrit $\frac{3\pi}{n}=\frac{3\pi}{4}$, ce qui donne $n=4$.

> **Conclusion.** La valeur demandée est $n=\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=1-i\sqrt3$, le module vaut $\sqrt{1+3}=2$ : A est vraie. On a $\cos\theta=\frac{1}{2}$ et $\sin\theta=\frac{-\sqrt3}{2}$ : B est vraie.

**Étape 2 — Réfuter C.**
Le point d'affixe $1-i\sqrt3$ est dans le quatrième quadrant : son argument principal est négatif, égal à $-\frac{\pi}{3}$, et non $\frac{\pi}{3}$. C est fausse.

**Étape 3 — Vérifier D.**
On a bien $1-i\sqrt3=2\left(\cos\left(-\frac{\pi}{3}\right)+i\sin\left(-\frac{\pi}{3}\right)\right)=2\left(\frac12-i\frac{\sqrt3}{2}\right)$, donc l'argument principal est $-\frac{\pi}{3}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $z=1-i\sqrt3$, le module vaut $2$. », la proposition B : « Pour $z=1-i\sqrt3$, on a $\cos\theta=\frac12$ et $\sin\theta=-\frac{\sqrt3}{2}$. » et la proposition D : « L'argument principal de $1-i\sqrt3$ est $-\frac{\pi}{3}$. ».`,
    r`**Étape 1 — Calculer le module de $z=-\sqrt3-i$.**
On a $|z|=\sqrt{(-\sqrt3)^2+(-1)^2}=\sqrt{3+1}=2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2}$ et $\sin\theta=\frac{-1}{2}=-\frac12$.

**Étape 3 — Choisir l'argument principal.**
Le point est dans le troisième quadrant. L'angle $\frac{7\pi}{6}$ convient modulo $2\pi$, et son représentant dans $]-\pi\,;\,\pi]$ est $\frac{7\pi}{6}-2\pi=-\frac{5\pi}{6}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{5\pi}{6}$ ».`,
    r`**Étape 1 — Calculer le module de $z=-3+3i$.**
On a $|z|=\sqrt{(-3)^2+3^2}=\sqrt{9+9}=\sqrt{18}=3\sqrt2$.

**Étape 2 — Calculer cosinus et sinus.**
On obtient $\cos\theta=\frac{-3}{3\sqrt2}=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{3}{3\sqrt2}=\frac{\sqrt2}{2}$.

**Étape 3 — Choisir l'argument principal.**
Le point est dans le deuxième quadrant. L'angle dont le cosinus vaut $-\frac{\sqrt2}{2}$ et le sinus vaut $\frac{\sqrt2}{2}$ est $\frac{3\pi}{4}$, qui appartient à $]-\pi\,;\,\pi]$.

> **Conclusion.** La réponse est « oui » : l'argument principal de $z=-3+3i$ est $\frac{3\pi}{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
La méthode consiste d'abord à calculer le module, puis $\cos\theta$ et $\sin\theta$ : A est vraie. Le quadrant est déterminé par les signes de la partie réelle et de la partie imaginaire : B est vraie.

**Étape 2 — Vérifier C.**
Pour $z=-\sqrt3-i$, on a $|z|=2$, donc $\cos\theta=\frac{-\sqrt3}{2}$ et $\sin\theta=\frac{-1}{2}$ : C est vraie.

**Étape 3 — Réfuter D.**
Le point est dans le troisième quadrant : l'argument principal est $-\frac{5\pi}{6}$, et non $\frac{5\pi}{6}$ qui correspondrait à $-\sqrt3+i$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La méthode détermine d'abord le module, puis $\cos\theta$ et $\sin\theta$. », la proposition B : « Le quadrant est donné par le signe de la partie réelle et celui de la partie imaginaire. » et la proposition C : « Pour $z=-\sqrt3-i$, on a $\cos\theta=-\frac{\sqrt3}{2}$ et $\sin\theta=-\frac12$. ».`,
    r`**Étape 1 — Lire les parties réelle et imaginaire.**
Pour $z=-1+i$, la partie réelle est $a=-1$ et la partie imaginaire est $b=1$.

**Étape 2 — En déduire le quadrant.**
L'abscisse du point d'affixe $z$ est négative et son ordonnée est positive. Le point se situe donc dans le deuxième quadrant du repère orthonormé direct.

**Étape 3 — Vérifier avec l'argument.**
On a $|z|=\sqrt2$, $\cos\theta=-\frac{\sqrt2}{2}$ et $\sin\theta=\frac{\sqrt2}{2}$, donc $\theta=\frac{3\pi}{4}$ modulo $2\pi$. Cet angle appartient bien au deuxième quadrant.

> **Conclusion.** La réponse est « oui » : le point d'affixe $z=-1+i$ se situe dans le deuxième quadrant.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=-1-i\sqrt3$, on a $|z|=\sqrt{1+3}=2$, $\cos\theta=-\frac12$ et $\sin\theta=-\frac{\sqrt3}{2}$. Le point est dans le troisième quadrant et l'argument principal est $-\frac{2\pi}{3}$ : A est vraie. L'angle $\frac{4\pi}{3}$ représente le même angle modulo $2\pi$, mais il n'appartient pas à $]-\pi\,;\,\pi]$ : ce n'est pas l'argument principal, donc B est fausse.

**Étape 2 — Vérifier C.**
Pour $z=2\sqrt3-2i$, le module vaut $\sqrt{12+4}=\sqrt{16}=4$ : C est vraie.

**Étape 3 — Vérifier D.**
Pour $z=2\sqrt3-2i$, on a $\cos\theta=\frac{\sqrt3}{2}$ et $\sin\theta=-\frac12$ dans le quatrième quadrant, donc l'argument principal est $-\frac{\pi}{6}$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'argument principal de $z=-1-i\sqrt3$ est $-\frac{2\pi}{3}$. », la proposition C : « Pour $z=2\sqrt3-2i$, le module vaut $4$. » et la proposition D : « Pour $z=2\sqrt3-2i$, l'argument principal est $-\frac{\pi}{6}$. ».`,
  ],
  "exp-complexes-geometrie-p1-s5": [
    r`**Étape 1 — Rappeler la règle du produit.**
Pour $z,z'\in\mathbb{C}^*$, on écrit $z=r(\cos\theta+i\sin\theta)$ et $z'=r'(\cos\theta'+i\sin\theta')$. En développant le produit et en utilisant les formules d'addition, on obtient $zz'=rr'\left(\cos(\theta+\theta')+i\sin(\theta+\theta')\right)$.

**Étape 2 — Lire l'argument du produit.**
Comme $rr'>0$, l'argument de $zz'$ est $\theta+\theta'$, c'est-à-dire $\arg(z)+\arg(z')$, le tout modulo $2\pi$.

**Étape 3 — Éliminer les autres propositions.**
La différence correspond au quotient, le produit d'arguments n'a pas de sens ici, et le modulo $\pi$ donnerait un résultat trop imprécis. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ ».`,
    r`**Étape 1 — Calculer $i^2$.**
On a $i^2=-1$. Le nombre $-1$ est un réel strictement négatif, de module $1$.

**Étape 2 — Déterminer son argument.**
Le point d'affixe $-1$ est le point de coordonnées $(-1\,;\,0)$ du cercle trigonométrique. Son argument est donc $\pi$ modulo $2\pi$.

**Étape 3 — Identifier $k$.**
On a $\arg(i^2)=\arg(-1)\equiv\pi\pmod{2\pi}$, ce qui s'écrit $k\pi$ avec $k=1$. On peut aussi appliquer la règle de la puissance : $\arg(i^2)\equiv2\arg(i)\equiv2\times\frac{\pi}{2}=\pi\pmod{2\pi}$.

> **Conclusion.** La valeur demandée est $k=\boxed{1}$.`,
    r`**Étape 1 — Écrire $1/z$ comme un quotient.**
Pour $z\neq0$, on peut écrire $\frac{1}{z}=\frac{1}{z}$. En utilisant la règle du quotient avec le complexe $1$, dont un argument est $0$, on obtient $\arg\left(\frac{1}{z}\right)\equiv\arg(1)-\arg(z)\pmod{2\pi}$.

**Étape 2 — Simplifier.**
Comme $\arg(1)\equiv0\pmod{2\pi}$, il reste $\arg\left(\frac{1}{z}\right)\equiv0-\arg(z)\equiv-\arg(z)\pmod{2\pi}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $z=i$, on a $\arg(i)=\frac{\pi}{2}$ et $\frac{1}{i}=-i$, donc $\arg\left(\frac{1}{i}\right)=-\frac{\pi}{2}$, ce qui confirme la règle.

> **Conclusion.** La réponse est « oui » : pour $z\neq0$, $\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et B.**
La règle du produit donne $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ : A est vraie. La règle du quotient donne $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$ : B est vraie.

**Étape 2 — Réfuter C.**
La règle de la puissance s'écrit $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$, et non modulo $\pi$. C est fausse.

**Étape 3 — Vérifier D.**
Pour $z=r(\cos\theta+i\sin\theta)$, on a $\overline{z}=r(\cos\theta-i\sin\theta)=r(\cos(-\theta)+i\sin(-\theta))$, donc $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. », la proposition B : « $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$. » et la proposition D : « $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$. ».`,
    r`**Étape 1 — Calculer $\arg(z')$.**
Pour $z'=i$, on a $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$.

**Étape 2 — Appliquer la règle de l'inverse.**
Pour $z'\neq0$, on a $\arg\left(\frac{1}{z'}\right)\equiv-\arg(z')\pmod{2\pi}$. Donc $\arg\left(\frac{1}{i}\right)\equiv-\frac{\pi}{2}\pmod{2\pi}$.

**Étape 3 — Vérifier directement.**
On sait que $\frac{1}{i}=\frac{1\times(-i)}{i\times(-i)}=\frac{-i}{1}=-i$. Or $\arg(-i)\equiv-\frac{\pi}{2}\pmod{2\pi}$, ce qui confirme le résultat. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Écrire $-z$ comme un produit.**
Pour $z\neq0$, on a $-z=(-1)\times z$. On peut donc appliquer la règle de l'argument d'un produit : $\arg(-z)\equiv\arg(-1)+\arg(z)\pmod{2\pi}$.

**Étape 2 — Calculer $\arg(-1)$.**
Le nombre $-1$ a pour argument $\pi$ modulo $2\pi$. Donc $\arg(-z)\equiv\pi+\arg(z)\pmod{2\pi}$.

**Étape 3 — Interpréter géométriquement.**
Multiplier par $-1$ fait effectuer un demi-tour au vecteur d'affixe $z$ : l'angle augmente de $\pi$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\arg(z)+\pi$ ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour $z,z'\neq0$, on a $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$.

**Étape 2 — Remplacer par les valeurs données.**
On obtient $\arg(zz')\equiv\frac{\pi}{4}+\left(-\frac{\pi}{4}\right)=\frac{\pi}{4}-\frac{\pi}{4}=0\pmod{2\pi}$.

**Étape 3 — Vérifier.**
Ici $z$ et $z'$ ont des arguments opposés, donc $z'$ est le conjugué de $z$ à un facteur réel positif près, et le produit est un réel positif. Son argument est bien $0$ modulo $2\pi$.

> **Conclusion.** La valeur demandée est $\arg(zz')\equiv\boxed{0}$.`,
    r`**Étape 1 — Rappeler la règle du quotient.**
Pour $z,z'\in\mathbb{C}^*$, on écrit $z=r(\cos\theta+i\sin\theta)$ et $z'=r'(\cos\theta'+i\sin\theta')$. Alors $\frac{z}{z'}=\frac{r}{r'}\left(\cos(\theta-\theta')+i\sin(\theta-\theta')\right)$.

**Étape 2 — Lire l'argument.**
Comme $\frac{r}{r'}>0$, l'argument du quotient est $\theta-\theta'$, soit $\arg(z)-\arg(z')$ modulo $2\pi$.

**Étape 3 — Conclure.**
La règle $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$ est donc vraie pour tous complexes non nuls $z$ et $z'$.

> **Conclusion.** La réponse est « oui » : pour $z,z'\neq0$, $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et C.**
La règle de la puissance donne $\arg(z^3)\equiv3\arg(z)\pmod{2\pi}$ : A est vraie. Pour l'opposé, $-z=(-1)z$, donc $\arg(-z)\equiv\arg(-1)+\arg(z)\equiv\pi+\arg(z)\pmod{2\pi}$ : C est vraie.

**Étape 2 — Réfuter B.**
La règle de l'inverse donne $\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$, et non $\arg(z)$. B est fausse.

**Étape 3 — Vérifier D.**
Le conjugué a pour argument $-\arg(z)$ modulo $2\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(z^3)\equiv3\arg(z)\pmod{2\pi}$. », la proposition C : « $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$. » et la proposition D : « $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$. ».`,
    r`**Étape 1 — Appliquer la règle de la puissance.**
Pour $z\neq0$ et $n=2$, on a $\arg(z^2)\equiv2\arg(z)\pmod{2\pi}$.

**Étape 2 — Remplacer $\arg(z)$.**
Avec $\arg(z)\equiv\frac{\pi}{6}$, on obtient $\arg(z^2)\equiv2\times\frac{\pi}{6}=\frac{2\pi}{6}=\frac{\pi}{3}\pmod{2\pi}$.

**Étape 3 — Identifier $k$.**
On cherche $k$ tel que $\frac{k\pi}{6}\equiv\frac{\pi}{3}\pmod{2\pi}$. Or $\frac{\pi}{3}=\frac{2\pi}{6}$, donc $k=2$.

> **Conclusion.** La valeur demandée est $k=\boxed{2}$.`,
    r`**Étape 1 — Appliquer la règle du quotient.**
On a $\arg\left(\frac{z'}{z}\right)\equiv\arg(z')-\arg(z)\pmod{2\pi}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\arg(z')\equiv\frac{\pi}{6}$ et $\arg(z)\equiv\frac{\pi}{3}$, on obtient $\arg\left(\frac{z'}{z}\right)\equiv\frac{\pi}{6}-\frac{\pi}{3}=\frac{\pi}{6}-\frac{2\pi}{6}=-\frac{\pi}{6}\pmod{2\pi}$.

**Étape 3 — Vérifier l'ordre.**
Il faut bien prendre l'argument du numérateur moins celui du dénominateur. L'ordre inverse donnerait $\frac{\pi}{6}$, qui n'est pas proposé ici. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Calculer $\arg(z^2)$.**
Pour $z\neq0$, on a $\arg(z^2)\equiv2\arg(z)\pmod{2\pi}$. Avec $\arg(z)\equiv\frac{\pi}{4}$, on obtient $\arg(z^2)\equiv2\times\frac{\pi}{4}=\frac{\pi}{2}\pmod{2\pi}$.

**Étape 2 — Prendre le sinus.**
On cherche $\sin(\arg(z^2))$. Un argument de $z^2$ est $\frac{\pi}{2}$, donc $\sin\left(\frac{\pi}{2}\right)=1$.

**Étape 3 — Vérifier.**
Le sinus est bien indépendant du choix de l'argument, car deux arguments diffèrent de $2k\pi$ et le sinus est $2\pi$-périodique.

> **Conclusion.** La valeur demandée est $\sin(\arg(z^2))=\boxed{1}$.`,
    r`**Étape 1 — Calculer $\arg(-z)$.**
Pour $z\neq0$, on a $\arg(-z)\equiv\arg(-1)+\arg(z)\equiv\pi+\arg(z)\pmod{2\pi}$.

**Étape 2 — Remplacer $\arg(z)$.**
Avec $\arg(z)\equiv\frac{\pi}{5}$, on obtient $\arg(-z)\equiv\pi+\frac{\pi}{5}=\frac{5\pi}{5}+\frac{\pi}{5}=\frac{6\pi}{5}\pmod{2\pi}$.

**Étape 3 — Comparer.**
On a $\frac{6\pi}{5}\not\equiv\frac{\pi}{5}\pmod{2\pi}$, car la différence vaut $\pi$, qui n'est pas un multiple de $2\pi$. La réponse est non.

> **Conclusion.** La réponse est « non » : $\arg(-z)\equiv\frac{6\pi}{5}\pmod{2\pi}$, et non $\frac{\pi}{5}$.`,
    r`**Étape 1 — Appliquer la règle de l'opposé.**
On a $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$. Avec $\arg(z)\equiv\frac{2\pi}{3}$, on obtient $\arg(-z)\equiv\frac{2\pi}{3}+\pi=\frac{2\pi}{3}+\frac{3\pi}{3}=\frac{5\pi}{3}\pmod{2\pi}$.

**Étape 2 — Se ramener à un multiple de $\frac{\pi}{3}$.**
On a $\frac{5\pi}{3}\equiv\frac{5\pi}{3}-2\pi=\frac{5\pi}{3}-\frac{6\pi}{3}=-\frac{\pi}{3}\pmod{2\pi}$. Donc $\arg(-z)\equiv\frac{-1\times\pi}{3}\pmod{2\pi}$.

**Étape 3 — Identifier $k$.**
En comparant avec $\frac{k\pi}{3}$, on trouve $k=-1$, qui appartient bien à $\{-1\,;\,0\,;\,1\}$.

> **Conclusion.** La valeur demandée est $k=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour le produit, $\arg(zz')\equiv\arg(z)+\arg(z')\equiv\frac{\pi}{4}+\frac{\pi}{6}=\frac{3\pi}{12}+\frac{2\pi}{12}=\frac{5\pi}{12}\pmod{2\pi}$ : A est vraie. Pour le quotient, $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\equiv\frac{\pi}{4}-\frac{\pi}{6}=\frac{3\pi}{12}-\frac{2\pi}{12}=\frac{\pi}{12}\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.**
Le conjugué a pour argument $-\arg(z)$ modulo $2\pi$ : C est vraie.

**Étape 3 — Réfuter D.**
L'opposé a pour argument $\arg(z)+\pi$ modulo $2\pi$, et non $\arg(z)$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{6}$, alors $\arg(zz')\equiv\frac{5\pi}{12}\pmod{2\pi}$. », la proposition B : « Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{6}$, alors $\arg\left(\frac{z}{z'}\right)\equiv\frac{\pi}{12}\pmod{2\pi}$. » et la proposition C : « $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$. ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
On a $\arg\left(\frac{z'}{z}\right)\equiv\arg(z')-\arg(z)\pmod{2\pi}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\arg(z')\equiv\frac{\pi}{2}$ et $\arg(z)\equiv\frac{\pi}{3}$, on obtient $\arg\left(\frac{z'}{z}\right)\equiv\frac{\pi}{2}-\frac{\pi}{3}=\frac{3\pi}{6}-\frac{2\pi}{6}=\frac{\pi}{6}\pmod{2\pi}$.

**Étape 3 — Vérifier.**
Le quotient a pour argument $\frac{\pi}{6}$, qui est bien un angle du premier quadrant. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Rappeler la règle de la puissance.**
Pour $z\neq0$ et $n\in\mathbb{Z}$, on a $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$. Cette règle s'obtient en itérant la règle du produit pour $n>0$, puis en utilisant l'inverse pour $n<0$.

**Étape 2 — Appliquer à $n=5$.**
En prenant $n=5$, on obtient directement $\arg(z^5)\equiv5\arg(z)\pmod{2\pi}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $z=i$, on a $\arg(i)=\frac{\pi}{2}$ et $i^5=i$, donc $\arg(i^5)=\frac{\pi}{2}$, tandis que $5\arg(i)=\frac{5\pi}{2}\equiv\frac{\pi}{2}\pmod{2\pi}$.

> **Conclusion.** La réponse est « oui » : pour $z\neq0$, $\arg(z^5)\equiv5\arg(z)\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et B.**
La règle de la puissance vaut pour tout entier relatif $n$ : $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$, donc A est vraie. La règle du quotient donne $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$ : B est vraie.

**Étape 2 — Réfuter C.**
Le conjugué a pour argument $-\arg(z)$ modulo $2\pi$, et non $\arg(z)$ en général. C est fausse.

**Étape 3 — Vérifier D.**
Pour $z$ d'argument $\frac{\pi}{3}$, on a $\arg(z^4)\equiv4\times\frac{\pi}{3}=\frac{4\pi}{3}\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$ pour tout $n\in\mathbb{Z}$. », la proposition B : « $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$. » et la proposition D : « Si $\arg(z)\equiv\frac{\pi}{3}$, alors $\arg(z^4)\equiv\frac{4\pi}{3}\pmod{2\pi}$. ».`,
    r`**Étape 1 — Calculer $\arg(z^2)$.**
Pour $z\neq0$, on a $\arg(z^2)\equiv2\arg(z)\pmod{2\pi}$. Avec $\arg(z)\equiv\frac{\pi}{4}$, on obtient $\arg(z^2)\equiv\frac{\pi}{2}\pmod{2\pi}$.

**Étape 2 — Passer au conjugué.**
Pour tout complexe non nul $w$, on a $\arg(\overline{w})\equiv-\arg(w)\pmod{2\pi}$. En prenant $w=z^2$, il vient $\arg(\overline{z^2})\equiv-\arg(z^2)\equiv-\frac{\pi}{2}\pmod{2\pi}$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\overline{z^2}=(\overline{z})^2$ et utiliser $\arg(\overline{z})\equiv-\frac{\pi}{4}$, ce qui donne $2\times\left(-\frac{\pi}{4}\right)=-\frac{\pi}{2}$.

> **Conclusion.** La réponse est « oui » : $\arg(\overline{z^2})\equiv-\frac{\pi}{2}\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et C.**
La règle de l'inverse donne $\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$ : A est vraie. Pour $\arg(z)\equiv\frac{\pi}{6}$, on a $\arg(-z)\equiv\arg(z)+\pi\equiv\frac{\pi}{6}+\frac{6\pi}{6}=\frac{7\pi}{6}\pmod{2\pi}$ : C est vraie.

**Étape 2 — Réfuter B.**
L'opposé a pour argument $\arg(z)+\pi$ modulo $2\pi$, et non $\arg(z)$. B est fausse.

**Étape 3 — Vérifier D.**
Le conjugué a pour argument $-\arg(z)$ modulo $2\pi$, donc $\arg(\overline{z})\equiv-\frac{\pi}{6}\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg\left(\frac{1}{z}\right)\equiv-\arg(z)\pmod{2\pi}$ pour $z\neq0$. », la proposition C : « Si $\arg(z)\equiv\frac{\pi}{6}$, alors $\arg(-z)\equiv\frac{7\pi}{6}\pmod{2\pi}$. » et la proposition D : « Si $\arg(z)\equiv\frac{\pi}{6}$, alors $\arg(\overline{z})\equiv-\frac{\pi}{6}\pmod{2\pi}$. ».`,
  ],
  "exp-complexes-geometrie-p1-s6": [
    r`**Étape 1 — Écrire la multiplication par $e^{i\alpha}$.**
Soit $z=r(\cos\theta+i\sin\theta)$ un complexe non nul. Le complexe $e^{i\alpha}=\cos\alpha+i\sin\alpha$ a pour module $1$ et pour argument $\alpha$.

**Étape 2 — Calculer le produit.**
On a $ze^{i\alpha}=r\left(\cos(\theta+\alpha)+i\sin(\theta+\alpha)\right)$. Le module reste $r$ et l'argument devient $\theta+\alpha$ : le vecteur d'affixe $z$ tourne de l'angle $\alpha$ autour de l'origine.

**Étape 3 — Éliminer les autres propositions.**
L'addition correspond à une translation, une homothétie exige un rapport réel, et la symétrie par rapport à l'axe des abscisses correspond au conjugué. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Une rotation d'angle $\alpha$ autour de l'origine. ».`,
    r`**Étape 1 — Identifier module et argument de $i$.**
Le complexe $i$ a pour module $|i|=1$ et pour argument $\frac{\pi}{2}$ modulo $2\pi$.

**Étape 2 — Interpréter la multiplication.**
Multiplier par $i$, c'est multiplier par un complexe de module $1$ et d'argument $\frac{\pi}{2}$. Cela fait donc tourner les vecteurs d'un angle de $\frac{\pi}{2}$ radians autour de l'origine.

**Étape 3 — Convertir en degrés.**
Comme $\pi$ radians correspondent à $180$ degrés, $\frac{\pi}{2}$ radians correspondent à $\frac{180}{2}=90$ degrés. C'est un quart de tour dans le sens direct.

> **Conclusion.** La valeur demandée est $\boxed{90}$ degrés.`,
    r`**Étape 1 — Calculer le module de $z'=1+i$.**
On a $|1+i|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Interpréter la multiplication.**
Multiplier par $1+i$ conserve l'argument en ajoutant $\frac{\pi}{4}$ et multiplie le module par $\sqrt2$. Ce n'est donc pas une rotation pure : le module des vecteurs n'est pas conservé.

**Étape 3 — Conclure.**
La transformation est la composée d'une rotation d'angle $\frac{\pi}{4}$ et d'une homothétie de rapport $\sqrt2$. Comme $\sqrt2\neq1$, ce n'est pas une rotation pure.

> **Conclusion.** La réponse est « non » : $|1+i|=\sqrt2\neq1$, donc multiplier par $1+i$ n'est pas une rotation pure.`,
    r`**Étape 1 — Vérifier A et B.**
Multiplier par $e^{i\alpha}$ conserve le module et ajoute $\alpha$ à l'argument : c'est une rotation d'angle $\alpha$ autour de l'origine, donc A est vraie. Plus généralement, $z'=r'e^{i\theta'}$ applique une rotation d'angle $\theta'$ et une homothétie de rapport $r'$ : B est vraie.

**Étape 2 — Vérifier C.**
Le module d'un produit est le produit des modules : $|zz'|=|z|\times|z'|$. C est vraie.

**Étape 3 — Réfuter D.**
L'argument d'un produit est la somme des arguments, et non leur produit : $\arg(zz')\equiv\arg(z)+\arg(z')$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Multiplier par $e^{i\alpha}$ fait tourner les vecteurs de l'angle $\alpha$ autour de l'origine. », la proposition B : « Multiplier par $z'=r'e^{i\theta'}$ applique une rotation d'angle $\theta'$ et une homothétie de rapport $r'$. » et la proposition C : « Le module du produit $zz'$ vaut $|z|\times|z'|$. ».`,
    r`**Étape 1 — Déterminer les arguments de $z$ et $z'$.**
Pour $z=1+i$, on a $|z|=\sqrt2$, donc $\cos\theta=\frac{1}{\sqrt2}$, $\sin\theta=\frac{1}{\sqrt2}$ et $\arg(z)\equiv\frac{\pi}{4}\pmod{2\pi}$.

**Étape 2 — Argument de $z'=i$.**
On a $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$.

**Étape 3 — Additionner.**
La règle du produit donne $\arg(zz')\equiv\arg(z)+\arg(z')\equiv\frac{\pi}{4}+\frac{\pi}{2}=\frac{\pi}{4}+\frac{2\pi}{4}=\frac{3\pi}{4}\pmod{2\pi}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3\pi}{4}$ ».`,
    r`**Étape 1 — Lire les arguments.**
Dans $z=2e^{i\frac{\pi}{6}}$, un argument de $z$ est $\frac{\pi}{6}$. Dans $z'=3e^{i\frac{\pi}{3}}$, un argument de $z'$ est $\frac{\pi}{3}$.

**Étape 2 — Appliquer la règle du produit.**
On a $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$, donc $\arg(zz')\equiv\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{6}+\frac{2\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}\pmod{2\pi}$.

**Étape 3 — Conclure.**
L'argument du produit vaut $\frac{\pi}{2}$ modulo $2\pi$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Identifier les modules.**
Pour $z=2e^{i\frac{\pi}{3}}$, on a $|z|=2$. Pour $z'=3e^{i\frac{\pi}{6}}$, on a $|z'|=3$.

**Étape 2 — Appliquer la règle du module du produit.**
Pour tous complexes $z$ et $z'$, on a $|zz'|=|z|\times|z'|$. Donc $|zz'|=2\times3=6$.

**Étape 3 — Vérifier avec l'écriture exponentielle.**
On a $zz'=2\times3\,e^{i\left(\frac{\pi}{3}+\frac{\pi}{6}\right)}=6e^{i\frac{\pi}{2}}$, dont le module est bien $6$.

> **Conclusion.** La valeur demandée est $|zz'|=\boxed{6}$.`,
    r`**Étape 1 — Interpréter chaque rotation.**
La rotation d'angle $\frac{\pi}{2}$ correspond à la multiplication par $e^{i\frac{\pi}{2}}$, et celle d'angle $\frac{\pi}{3}$ à la multiplication par $e^{i\frac{\pi}{3}}$.

**Étape 2 — Composer les deux rotations.**
Composer ces rotations revient à multiplier par le produit $e^{i\frac{\pi}{2}}\times e^{i\frac{\pi}{3}}=e^{i\left(\frac{\pi}{2}+\frac{\pi}{3}\right)}=e^{i\frac{5\pi}{6}}$.

**Étape 3 — Conclure.**
La transformation obtenue est la rotation de centre l'origine et d'angle $\frac{5\pi}{6}$. La composition de deux rotations de même centre est bien une rotation dont l'angle est la somme des angles.

> **Conclusion.** La réponse est « oui » : composer les rotations d'angles $\frac{\pi}{2}$ et $\frac{\pi}{3}$ donne une rotation d'angle $\frac{5\pi}{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $z'=e^{i\alpha}$, le produit $zz'$ a pour module $|z|\times1=|z|$ et pour argument $\arg(z)+\alpha$ : A est vraie. Pour $z'=2i=2e^{i\frac{\pi}{2}}$, le module est multiplié par $2$ et l'argument augmenté de $\frac{\pi}{2}$ : c'est une rotation d'angle $\frac{\pi}{2}$ et un rapport $2$, donc B est vraie.

**Étape 2 — Réfuter C.**
Le complexe $-1$ a pour module $1$ et pour argument $\pi$ : multiplier par $-1$ est une rotation d'angle $\pi$, c'est-à-dire une symétrie centrale, et non une rotation d'angle $\frac{\pi}{2}$. C est fausse.

**Étape 3 — Vérifier D.**
Le module d'un produit est le produit des modules : $|zz'|=|z|\,|z'|$ pour tous complexes $z$ et $z'$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z'=e^{i\alpha}$, multiplier par $z'$ conserve le module et ajoute $\alpha$ à l'argument. », la proposition B : « Multiplier par $z'=2i$ correspond à une rotation d'angle $\frac{\pi}{2}$ et un rapport $2$. » et la proposition D : « $|zz'|=|z|\,|z'|$ pour tous complexes $z$ et $z'$. ».`,
    r`**Étape 1 — Déterminer $\arg(z)$.**
Pour $z=1+i\sqrt3$, on a $|z|=2$, $\cos\theta=\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$, donc $\arg(z)\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 2 — Déterminer $\arg(z')$.**
Pour $z'=i$, on a $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$.

**Étape 3 — Additionner et identifier $k$.**
On obtient $\arg(zz')\equiv\frac{\pi}{3}+\frac{\pi}{2}=\frac{2\pi}{6}+\frac{3\pi}{6}=\frac{5\pi}{6}\pmod{2\pi}$. En comparant avec $\frac{k\pi}{6}$, on trouve $k=5$.

> **Conclusion.** La valeur demandée est $k=\boxed{5}$.`,
    r`**Étape 1 — Déterminer $\arg(z)$.**
Pour $z=1+i$, on a $|z|=\sqrt2$ et $\arg(z)\equiv\frac{\pi}{4}\pmod{2\pi}$.

**Étape 2 — Déterminer $\arg(z')$.**
Pour $z'=1-i\sqrt3$, on a $|z'|=2$, $\cos\theta'=\frac12$ et $\sin\theta'=-\frac{\sqrt3}{2}$. Le point est dans le quatrième quadrant, donc $\arg(z')\equiv-\frac{\pi}{3}\pmod{2\pi}$.

**Étape 3 — Additionner.**
On obtient $\arg(zz')\equiv\frac{\pi}{4}+\left(-\frac{\pi}{3}\right)=\frac{3\pi}{12}-\frac{4\pi}{12}=-\frac{\pi}{12}\pmod{2\pi}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\pi}{12}$ ».`,
    r`**Étape 1 — Lire les arguments.**
Pour $z=2e^{i\frac{\pi}{4}}$, on a $\arg(z)\equiv\frac{\pi}{4}\pmod{2\pi}$. Pour $z'=3e^{-i\frac{\pi}{6}}$, on a $\arg(z')\equiv-\frac{\pi}{6}\pmod{2\pi}$.

**Étape 2 — Calculer l'argument du produit.**
On obtient $\arg(zz')\equiv\frac{\pi}{4}-\frac{\pi}{6}=\frac{3\pi}{12}-\frac{2\pi}{12}=\frac{\pi}{12}\pmod{2\pi}$.

**Étape 3 — Convertir en degrés.**
Comme $\pi$ radians valent $180$ degrés, $\frac{\pi}{12}$ radians valent $\frac{180}{12}=15$ degrés. Cette valeur est bien comprise entre $0$ et $90$ degrés.

> **Conclusion.** La valeur demandée est $\boxed{15}$ degrés.`,
    r`**Étape 1 — Calculer module et argument de $z'=1+i$.**
On a $|1+i|=\sqrt{1^2+1^2}=\sqrt2$. De plus, $\cos\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$, donc $\arg(1+i)\equiv\frac{\pi}{4}\pmod{2\pi}$.

**Étape 2 — Interpréter le produit.**
Pour tout $z$, le produit $z(1+i)$ a pour module $|z|\times\sqrt2$ et pour argument $\arg(z)+\frac{\pi}{4}$. La multiplication par $1+i$ applique donc une rotation d'angle $\frac{\pi}{4}$ et une homothétie de rapport $\sqrt2$.

**Étape 3 — Conclure.**
La description proposée correspond exactement à cette transformation composée.

> **Conclusion.** La réponse est « oui » : multiplier par $1+i$ revient à une rotation d'angle $\frac{\pi}{4}$ et à une homothétie de rapport $\sqrt2$.`,
    r`**Étape 1 — Identifier les modules.**
Pour $z=2e^{i\frac{\pi}{2}}$, on a $|z|=2$. Pour $z'=3e^{i\pi}$, on a $|z'|=3$.

**Étape 2 — Multiplier les modules.**
La règle du module d'un produit donne $|zz'|=|z|\times|z'|=2\times3=6$.

**Étape 3 — Vérifier par le calcul.**
On a $z=2i$ et $z'=-3$, donc $zz'=-6i$. Le module de $-6i$ vaut $|-6i|=\sqrt{0^2+(-6)^2}=6$, ce qui confirme le résultat.

> **Conclusion.** La valeur demandée est $|zz'|=\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$, on a $|zz'|=2\times3=6$ : A est vraie. Les arguments s'additionnent : $\arg(zz')\equiv\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{\pi}{2}\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.**
Multiplier par $z'=r'e^{i\theta'}$ avec $r'>0$ multiplie le module par $r'$ et ajoute $\theta'$ à l'argument : c'est la composée d'une rotation d'angle $\theta'$ et d'une homothétie de rapport $r'$. C est vraie.

**Étape 3 — Réfuter D.**
Le rapport de l'homothétie est $r'$, un réel positif, et non l'angle $\theta'$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$, alors $|zz'|=6$. », la proposition B : « Si $z=2e^{i\frac{\pi}{3}}$ et $z'=3e^{i\frac{\pi}{6}}$, alors $\arg(zz')\equiv\frac{\pi}{2}\pmod{2\pi}$. » et la proposition C : « Multiplier par $z'=r'e^{i\theta'}$ avec $r'>0$ revient à une rotation d'angle $\theta'$ composée avec une homothétie de rapport $r'$. ».`,
    r`**Étape 1 — Déterminer les arguments de $z$ et $z'$.**
Pour $z=1+i$, on a $\arg(z)\equiv\frac{\pi}{4}\pmod{2\pi}$. Pour $z'=1+i\sqrt3$, on a $|z'|=2$, $\cos\theta'=\frac12$ et $\sin\theta'=\frac{\sqrt3}{2}$, donc $\arg(z')\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 2 — Additionner les arguments.**
On obtient $\arg(zz')\equiv\frac{\pi}{4}+\frac{\pi}{3}=\frac{3\pi}{12}+\frac{4\pi}{12}=\frac{7\pi}{12}\pmod{2\pi}$.

**Étape 3 — Conclure.**
L'argument du produit vaut $\frac{7\pi}{12}$ modulo $2\pi$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{7\pi}{12}$ ».`,
    r`**Étape 1 — Déterminer les arguments.**
On a $\arg(1+i)\equiv\frac{\pi}{4}\pmod{2\pi}$ et $\arg(1+i\sqrt3)\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 2 — Appliquer la règle du quotient.**
On obtient $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\equiv\frac{\pi}{4}-\frac{\pi}{3}=\frac{3\pi}{12}-\frac{4\pi}{12}=-\frac{\pi}{12}\pmod{2\pi}$.

**Étape 3 — Conclure.**
L'argument du quotient vaut bien $-\frac{\pi}{12}$ modulo $2\pi$. On peut aussi vérifier que le quotient a pour module $\frac{\sqrt2}{2}$ et que son argument est un petit angle négatif, ce qui est cohérent avec le quatrième quadrant.

> **Conclusion.** La réponse est « oui » : $\arg\left(\frac{z}{z'}\right)\equiv-\frac{\pi}{12}\pmod{2\pi}$.`,
    r`**Étape 1 — Vérifier A et B.**
Avec $z=e^{i\alpha}$ et $z'=e^{i\beta}$, on a $zz'=e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}$ : A est vraie. Multiplier successivement par $e^{i\alpha}$ puis $e^{i\beta}$ revient à multiplier par le produit $e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}$ : B est vraie.

**Étape 2 — Réfuter C.**
Le produit de deux rotations de centre l'origine est une rotation de centre l'origine dont l'angle est la somme des angles, et non une symétrie en général. C est fausse.

**Étape 3 — Vérifier D.**
Pour $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{3}$, on a $\arg(zz')\equiv\frac{\pi}{4}+\frac{\pi}{3}=\frac{7\pi}{12}\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z=e^{i\alpha}$ et $z'=e^{i\beta}$, alors $zz'=e^{i(\alpha+\beta)}$. », la proposition B : « Multiplier par $e^{i\alpha}$ puis par $e^{i\beta}$ revient à multiplier par $e^{i(\alpha+\beta)}$. » et la proposition D : « Si $\arg(z)\equiv\frac{\pi}{4}$ et $\arg(z')\equiv\frac{\pi}{3}$, alors $\arg(zz')\equiv\frac{7\pi}{12}\pmod{2\pi}$. ».`,
    r`**Étape 1 — Calculer $i\times i$.**
On a $i^2=-1$. Multiplier une première fois par $i$ fait tourner de $\frac{\pi}{2}$, et multiplier une seconde fois par $i$ ajoute encore $\frac{\pi}{2}$.

**Étape 2 — Additionner les angles.**
La rotation totale vaut $\frac{\pi}{2}+\frac{\pi}{2}=\pi$ radians, soit un demi-tour. Or la multiplication par $-1$ a pour effet d'ajouter $\pi$ à l'argument, car $\arg(-1)\equiv\pi\pmod{2\pi}$.

**Étape 3 — Conclure.**
Multiplier deux fois de suite par $i$ revient donc à multiplier par $-1$, c'est-à-dire à tourner de $\pi$.

> **Conclusion.** La réponse est « oui » : multiplier deux fois par $i$ revient à multiplier par $i^2=-1$, soit à tourner de $\pi$.`,
    r`**Étape 1 — Vérifier A et C.**
La règle du produit donne $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ : A est vraie. Pour $z=1+i$ et $z'=1+i\sqrt3$, les arguments valent $\frac{\pi}{4}$ et $\frac{\pi}{3}$, donc $\arg(zz')\equiv\frac{\pi}{4}+\frac{\pi}{3}=\frac{3\pi}{12}+\frac{4\pi}{12}=\frac{7\pi}{12}\pmod{2\pi}$ : C est vraie.

**Étape 2 — Réfuter B.**
Le module d'un produit est le produit des modules : $|zz'|=|z|\times|z'|$, et non la somme. B est fausse.

**Étape 3 — Vérifier D.**
La règle du quotient donne $\arg\left(\frac{z}{z'}\right)\equiv\arg(z)-\arg(z')\equiv\frac{\pi}{4}-\frac{\pi}{3}=\frac{3\pi}{12}-\frac{4\pi}{12}=-\frac{\pi}{12}\pmod{2\pi}$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'argument de $zz'$ est la somme des arguments de $z$ et $z'$ modulo $2\pi$. », la proposition C : « Pour $z=1+i$ et $z'=1+i\sqrt3$, on a $\arg(zz')\equiv\frac{7\pi}{12}\pmod{2\pi}$. » et la proposition D : « Pour $z=1+i$ et $z'=1+i\sqrt3$, on a $\arg\left(\frac{z}{z'}\right)\equiv-\frac{\pi}{12}\pmod{2\pi}$. ».`,
  ],
  "exp-complexes-geometrie-p1-s7": [
    r`**Étape 1 — Traduire l'égalité $z'=\lambda z$.**
Soit $z,z'\in\mathbb{C}^*$ et $\lambda\in\mathbb{R}^*$. En passant aux arguments, on obtient $\arg(z')\equiv\arg(\lambda)+\arg(z)\pmod{2\pi}$.

**Étape 2 — Distinguer le signe de $\lambda$.**
Si $\lambda>0$, alors $\arg(\lambda)\equiv0\pmod{2\pi}$ et $\arg(z')\equiv\arg(z)\pmod{2\pi}$. Si $\lambda<0$, alors $\arg(\lambda)\equiv\pi\pmod{2\pi}$ et $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$. Dans les deux cas, $\arg(z')\equiv\arg(z)\pmod{\pi}$.

**Étape 3 — Réciproque et élimination.**
Si $\arg(z')\equiv\arg(z)\pmod{\pi}$, alors $\frac{z'}{z}$ a pour argument $0$ modulo $\pi$, donc est réel non nul : $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $\arg(z')\equiv\arg(z)\pmod{\pi}$ ».`,
    r`**Étape 1 — Calculer le quotient $z'/z$.**
On a $z=2+2i$ et $z'=-4-4i$. On remarque que $-4-4i=-2(2+2i)$, donc $z'=-2z$.

**Étape 2 — Identifier $\lambda$.**
En comparant $z'=\lambda z$ avec $z'=-2z$, on obtient $\lambda=-2$. Ce réel est bien non nul.

**Étape 3 — Vérifier le sens.**
Comme $\lambda<0$, les vecteurs d'affixes $z$ et $z'$ sont colinéaires mais de sens opposés. On a $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$.

> **Conclusion.** La valeur demandée est $\lambda=\boxed{-2}$.`,
    r`**Étape 1 — Chercher $\lambda$.**
On a $z=1+i$ et $z'=3+3i$. On remarque que $3+3i=3(1+i)$, donc $z'=3z$.

**Étape 2 — Interpréter le signe de $\lambda$.**
Le réel $\lambda=3$ est strictement positif. Les vecteurs d'affixes $z$ et $z'$ sont donc colinéaires et de même sens, et $\arg(z')\equiv\arg(z)\pmod{2\pi}$.

**Étape 3 — Conclure.**
La condition de colinéarité est satisfaite et le sens est le même, puisque $\lambda>0$.

> **Conclusion.** La réponse est « oui » : $3+3i=3(1+i)$ avec $3>0$, donc les vecteurs sont colinéaires et de même sens.`,
    r`**Étape 1 — Vérifier A et B.**
L'équivalence $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$ : A est vraie. Si $\lambda<0$, alors $\arg(\lambda)\equiv\pi\pmod{2\pi}$ et $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$ : B est vraie.

**Étape 2 — Réfuter C.**
Si $\arg(z')\equiv\arg(z)\pmod{\pi}$, le coefficient $\lambda$ peut être négatif : c'est le cas de $z=1$ et $z'=-1$, pour lesquels $\lambda=-1$. C est fausse.

**Étape 3 — Vérifier D.**
Un complexe non nul $z$ est réel si et seulement si sa partie imaginaire est nulle, ce qui correspond à un argument congru à $0$ modulo $\pi$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$. », la proposition B : « Si $\lambda<0$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$. » et la proposition D : « $z\in\mathbb{R}^*$ équivaut à $\arg(z)\equiv0\pmod{\pi}$. ».`,
    r`**Étape 1 — Calculer le rapport $z'/z$.**
On a $z=2+2i$ et $z'=3+3i$. On remarque que $z=2(1+i)$ et $z'=3(1+i)$, donc $\frac{z'}{z}=\frac{3(1+i)}{2(1+i)}=\frac32$.

**Étape 2 — Identifier $\lambda$.**
Ainsi $z'=\frac32 z$, ce qui donne $\lambda=\frac32$. Ce réel est positif, donc les vecteurs sont colinéaires et de même sens.

**Étape 3 — Éliminer les autres propositions.**
Les valeurs $1$, $2$ et $-1$ ne vérifient pas l'égalité : par exemple $\frac32 z=3+3i=z'$, alors que $2z=4+4i$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3}{2}$ ».`,
    r`**Étape 1 — Écrire le rapport $z'/z$.**
On a $z=i$ et $z'=-2i$. En factorisant par $i$, on obtient $z'=-2i=(-2)\times i=(-2)z$.

**Étape 2 — Identifier $\lambda$.**
En comparant avec $z'=\lambda z$, on lit $\lambda=-2$. Ce réel est négatif, donc les vecteurs sont colinéaires mais de sens opposés.

**Étape 3 — Éliminer les autres propositions.**
Les valeurs $2$, $-1$ et $\frac12$ ne conviennent pas : $2i\neq-2i$, $-i\neq-2i$ et $\frac12 i\neq-2i$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Calculer le quotient $z'/z$.**
On a $z=3-3i$ et $z'=6-6i$. On remarque que $z'=2(3-3i)=2z$.

**Étape 2 — Identifier $\lambda$.**
En comparant $z'=\lambda z$ avec $z'=2z$, on obtient $\lambda=2$. Ce réel est strictement positif, donc les vecteurs sont colinéaires et de même sens.

**Étape 3 — Vérifier.**
On a bien $2z=2(3-3i)=6-6i=z'$. De plus, $\arg(z')\equiv\arg(z)\pmod{2\pi}$, ce qui confirme le même sens.

> **Conclusion.** La valeur demandée est $\lambda=\boxed{2}$.`,
    r`**Étape 1 — Chercher $\lambda$.**
On a $z=1+i$ et $z'=-1-i=-(1+i)$, donc $z'=-1\times z$. Le coefficient est $\lambda=-1$.

**Étape 2 — Interpréter le signe.**
Comme $\lambda=-1<0$, les vecteurs d'affixes $z$ et $z'$ sont colinéaires mais de sens opposés. On a $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$.

**Étape 3 — Conclure.**
La question porte sur le même sens : la réponse est négative, car le coefficient $\lambda$ est strictement négatif.

> **Conclusion.** La réponse est « non » : $z'=-1\times z$ avec $\lambda=-1<0$, donc les vecteurs sont de sens opposés.`,
    r`**Étape 1 — Vérifier A.**
Si $z'=3z$ avec $3>0$, alors $\arg(z')\equiv\arg(z)+\arg(3)\equiv\arg(z)+0\equiv\arg(z)\pmod{2\pi}$ : A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Si $z'=-3z$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$, et non $\arg(z)$ : B est fausse. Tout complexe de la forme $\lambda z$ avec $\lambda\in\mathbb{R}^*$ est colinéaire à $z$, donc les vecteurs d'affixes $z$ et $z'$ sont colinéaires : C est vraie.

**Étape 3 — Vérifier D.**
Un complexe non nul est imaginaire pur si et seulement si sa partie réelle est nulle, c'est-à-dire si son argument est congru à $\frac{\pi}{2}$ modulo $\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $z'=3z$, alors $\arg(z')\equiv\arg(z)\pmod{2\pi}$. », la proposition C : « Si $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$, alors les vecteurs d'affixes $z$ et $z'$ sont colinéaires. » et la proposition D : « $z\in i\mathbb{R}^*$ équivaut à $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$. ».`,
    r`**Étape 1 — Calculer le rapport $z'/z$.**
On a $z=2i$ et $z'=-6i$. On remarque que $-6i=-3\times(2i)$, donc $z'=-3z$.

**Étape 2 — Identifier $\lambda$.**
En comparant avec $z'=\lambda z$, on obtient $\lambda=-3$. Ce réel est négatif, donc les vecteurs sont colinéaires et de sens opposés.

**Étape 3 — Vérifier.**
On a bien $(-3)\times2i=-6i=z'$. Les arguments vérifient $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$, ce qui est cohérent avec un coefficient négatif.

> **Conclusion.** La valeur demandée est $\lambda=\boxed{-3}$.`,
    r`**Étape 1 — Déterminer $\arg(z)$.**
Pour $z=1+i\sqrt3$, on a $|z|=2$, $\cos\theta=\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$, donc $\arg(z)\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 2 — Utiliser $z'=-z$.**
On a $z'=-1-i\sqrt3=-z$. Donc $\arg(z')\equiv\arg(z)+\pi\equiv\frac{\pi}{3}+\pi=\frac{\pi}{3}+\frac{3\pi}{3}=\frac{4\pi}{3}\pmod{2\pi}$.

**Étape 3 — Choisir la bonne congruence.**
L'angle $\frac{4\pi}{3}$ est congru à $\frac{4\pi}{3}-2\pi=-\frac{2\pi}{3}$ modulo $2\pi$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{2\pi}{3}$ ».`,
    r`**Étape 1 — Lire l'égalité.**
L'énoncé donne $z'=-5z$ avec $z\neq0$. On cherche $\lambda\in\mathbb{R}^*$ tel que $z'=\lambda z$.

**Étape 2 — Identifier $\lambda$.**
En comparant les deux écritures, on obtient immédiatement $\lambda=-5$. Ce réel est bien non nul et négatif.

**Étape 3 — Interpréter.**
Comme $\lambda<0$, les vecteurs d'affixes $z$ et $z'$ sont colinéaires et de sens opposés, et $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$. Le module est multiplié par $|\lambda|=5$.

> **Conclusion.** La valeur demandée est $\lambda=\boxed{-5}$.`,
    r`**Étape 1 — Chercher le coefficient $\lambda$.**
On a $z=2-2i$ et $z'=-3+3i$. Remarquons que $-\frac32 z=-\frac32(2-2i)=-3+3i=z'$.

**Étape 2 — Conclure sur la colinéarité.**
Le coefficient $\lambda=-\frac32$ est un réel non nul. Les vecteurs d'affixes $z$ et $z'$ sont donc colinéaires. Comme $\lambda<0$, ils sont de plus de sens opposés.

**Étape 3 — Vérifier avec les arguments.**
On a $\arg(z)\equiv-\frac{\pi}{4}\pmod{2\pi}$ et $\arg(z')\equiv\frac{3\pi}{4}\pmod{2\pi}$. La différence vaut $\pi$, donc $\arg(z')\equiv\arg(z)\pmod{\pi}$.

> **Conclusion.** La réponse est « oui » : $z'=-\frac32 z$, donc les vecteurs d'affixes $z$ et $z'$ sont colinéaires.`,
    r`**Étape 1 — Déterminer $\arg(z)$.**
Pour $z=\sqrt3+i$, on a $|z|=2$, $\cos\theta=\frac{\sqrt3}{2}$ et $\sin\theta=\frac12$, donc $\arg(z)\equiv\frac{\pi}{6}\pmod{2\pi}$.

**Étape 2 — Calculer $\arg(z')$.**
On remarque que $z'=-3\sqrt3-3i=-3(\sqrt3+i)=-3z$. Donc $\arg(z')\equiv\arg(z)+\pi\equiv\frac{\pi}{6}+\pi=\frac{\pi}{6}+\frac{6\pi}{6}=\frac{7\pi}{6}\pmod{2\pi}$.

**Étape 3 — Identifier $k$.**
En comparant $\frac{7\pi}{6}$ avec $\frac{k\pi}{6}$, on trouve $k=7$.

> **Conclusion.** La valeur demandée est $k=\boxed{7}$.`,
    r`**Étape 1 — Vérifier A et B.**
La condition $\arg(z')\equiv\arg(z)\pmod{\pi}$ caractérise les complexes colinéaires de module non nul : A est vraie. Si $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$, alors $\cos(\arg z)=0$, donc $z$ est imaginaire pur non nul : B est vraie.

**Étape 2 — Vérifier C.**
Si $z'=-2z$, alors $\arg(z')\equiv\arg(z)+\arg(-2)\equiv\arg(z)+\pi\pmod{2\pi}$ : C est vraie.

**Étape 3 — Réfuter D.**
Si $z'=2z$ avec $2>0$, alors $\arg(z')\equiv\arg(z)\pmod{2\pi}$, et non $\arg(z)+\pi$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(z')\equiv\arg(z)\pmod{\pi}$ signifie que $z$ et $z'$ sont colinéaires. », la proposition B : « Si $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$, alors $z$ est imaginaire pur non nul. » et la proposition C : « Si $z'=-2z$, alors $\arg(z')\equiv\arg(z)+\pi\pmod{2\pi}$. ».`,
    r`**Étape 1 — Traduire l'alignement en affixes.**
Les points $O$, $A$, $B$ d'affixes $0$, $1+i$ et $-2-2i$ sont alignés si et seulement si les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ sont colinéaires.

**Étape 2 — Chercher le coefficient.**
On a $-2-2i=-2(1+i)$. Le coefficient $\lambda=-2$ est réel non nul, donc les vecteurs d'affixes $1+i$ et $-2-2i$ sont colinéaires.

**Étape 3 — Éliminer les autres propositions.**
Les points sont distincts et alignés : ils ne forment pas un triangle, et ils ne sont pas situés sur un même cercle de centre l'origine puisque leurs modules sont $\sqrt2$ et $2\sqrt2$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Ils sont alignés. ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $\frac{2-2i}{1+i}=\frac{(2-2i)(1-i)}{(1+i)(1-i)}=\frac{2-2i-2i+2i^2}{2}=\frac{-4i}{2}=-2i$.

**Étape 2 — Reconnaître un quotient imaginaire pur.**
Le quotient $\frac{2-2i}{1+i}=-2i$ n'est pas réel : il est imaginaire pur non nul. Son argument vaut $-\frac{\pi}{2}$ modulo $2\pi$, et non $0$ modulo $\pi$.

**Étape 3 — Conclure.**
Les vecteurs d'affixes $1+i$ et $2-2i$ ne sont pas colinéaires : ils sont en fait orthogonaux, car le quotient est imaginaire pur. La réponse est non.

> **Conclusion.** La réponse est « non » : $\frac{2-2i}{1+i}=-2i$ n'est pas réel, donc $\arg(1+i)\not\equiv\arg(2-2i)\pmod{\pi}$.`,
    r`**Étape 1 — Vérifier A.**
Les points d'affixes $0$, $2+i$ et $4+2i$ sont alignés si $4+2i$ est un multiple réel de $2+i$. Or $4+2i=2(2+i)$, donc les vecteurs sont colinéaires et les points sont alignés : A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
Si $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$, la règle du module donne $|z'|=|\lambda z|=|\lambda|\,|z|$ : B est vraie. Si $\arg(z')\equiv\arg(z)\pmod{\pi}$, le coefficient $\lambda$ peut être négatif, par exemple $z'=-z$ : C est fausse.

**Étape 3 — Vérifier D.**
Un complexe $z$ est réel non nul si et seulement si son argument est congru à $0$ modulo $\pi$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les points d'affixes $0$, $2+i$ et $4+2i$ sont alignés. », la proposition B : « Si $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$, alors $|z'|=|\lambda|\,|z|$. » et la proposition D : « $\arg(z)\equiv0\pmod{\pi}$ caractérise les réels non nuls. ».`,
    r`**Étape 1 — Identifier $z=-4$.**
Le complexe $z=-4$ est un réel strictement négatif. Son module vaut $|-4|=4$ et son argument principal vaut $\pi$.

**Étape 2 — Tester la congruence modulo $\pi$.**
On a $\arg(-4)\equiv\pi\pmod{2\pi}$, donc a fortiori $\arg(-4)\equiv\pi\pmod{\pi}$. Or $\pi\equiv0\pmod{\pi}$, puisque la différence $\pi-0=\pi$ est un multiple de $\pi$.

**Étape 3 — Conclure.**
On a bien $\arg(-4)\equiv0\pmod{\pi}$. C'est cohérent avec la caractérisation des réels non nuls : un réel négatif a pour argument $0$ modulo $\pi$.

> **Conclusion.** La réponse est « oui » : $z=-4$ est réel non nul, donc $\arg(z)\equiv0\pmod{\pi}$.`,
    r`**Étape 1 — Vérifier A et C.**
L'équivalence $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$ : A est vraie. Deux imaginaires purs non nuls ont pour arguments $\frac{\pi}{2}$ ou $-\frac{\pi}{2}$ modulo $2\pi$, donc leurs arguments sont toujours congrus modulo $\pi$ : C est vraie.

**Étape 2 — Réfuter B.**
Si $\arg(z')\equiv\arg(z)\pmod{2\pi}$, les vecteurs sont de même sens et le coefficient $\lambda$ est strictement positif, pas négatif. B est fausse.

**Étape 3 — Vérifier D.**
Le complexe $z=3i$ est imaginaire pur non nul, donc son argument est $\frac{\pi}{2}$ modulo $\pi$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z'=\lambda z$ avec $\lambda\in\mathbb{R}^*$ équivaut à $\arg(z')\equiv\arg(z)\pmod{\pi}$. », la proposition C : « Si $z$ et $z'$ sont imaginaires purs non nuls, alors $\arg(z')\equiv\arg(z)\pmod{\pi}$. » et la proposition D : « Le complexe $z=3i$ vérifie $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$. ».`,
  ],
  "exp-complexes-geometrie-p2-s0": [
    r`**Étape 1 — Appliquer la définition.**
Pour tout réel $\theta$, on pose $e^{i\theta}=\cos\theta+i\sin\theta$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B échange $\cos$ et $\sin$ : elle donne $\sin\theta+i\cos\theta$, qui n'est pas $e^{i\theta}$ en général. La proposition C change le signe de la partie imaginaire : $\cos\theta-i\sin\theta=e^{-i\theta}$. La proposition D multiplie par le nombre $e$, ce qui n'a aucun sens ici.

**Étape 3 — Vérifier sur un exemple.**
Pour $\theta=\frac{\pi}{2}$, la proposition A donne $\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$, ce qui est bien $e^{i\pi/2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\theta + i\sin\theta$ ».`,
    r`**Étape 1 — Calculer le module.**
Pour $z=\cos\theta+i\sin\theta$, on a $|z|^2=\cos^2\theta+\sin^2\theta=1$.

**Étape 2 — Conclure sur le module.**
Comme un module est positif, $|e^{i\theta}|=\sqrt{1}=1$ pour tout réel $\theta$.

**Étape 3 — Interpréter.**
Le point d'affixe $e^{i\theta}$ appartient donc au cercle trigonométrique : sa distance à l'origine vaut toujours $1$, quelle que soit la valeur de $\theta$.

> **Conclusion.** On obtient $|e^{i\theta}|=\boxed{1}$.`,
    r`**Étape 1 — Relire la définition.**
$e^{i\theta}=\cos\theta+i\sin\theta$ est le point du cercle trigonométrique de paramètre $\theta$.

**Étape 2 — Identifier l'argument.**
Par définition du paramètre d'un point du cercle trigonométrique, un argument de $e^{i\theta}$ est $\theta$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
$-\theta$ est un argument de $e^{-i\theta}$, pas de $e^{i\theta}$ en général. $\theta+\pi$ est un argument de $-e^{i\theta}$. $\frac{\theta}{2}$ ne convient pas : pour $\theta=\pi$, $e^{i\pi}=-1$ a pour argument $\pi$ et non $\frac{\pi}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\theta$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Par définition, $e^{i\theta}=\cos\theta+i\sin\theta$ est le point du cercle trigonométrique de paramètre $\theta$ : A est vraie. Son module vaut $|e^{i\theta}|=\sqrt{\cos^2\theta+\sin^2\theta}=1$ : B est vraie. Son argument est $\theta$ : C est vraie.

**Étape 2 — Éliminer D.**
$e^{i\theta}$ n'est un réel que lorsque $\sin\theta=0$, c'est-à-dire $\theta\equiv0$ ou $\pi \pmod{2\pi}$. Pour $\theta=\frac{\pi}{2}$, $e^{i\pi/2}=i$ n'est pas réel : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}$ est le point du cercle trigonométrique de paramètre $\theta$ », B : « $e^{i\theta}$ est de module $1$ » et C : « $e^{i\theta}$ a pour argument $\theta$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}$.

**Étape 2 — Calculer la partie réelle.**
La partie réelle est $\cos\frac{\pi}{3}=\frac12=0{,}5$.

**Étape 3 — Vérifier.**
On sait que $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, donc $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$, dont la partie réelle est bien $0{,}5$.

> **Conclusion.** La partie réelle vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler la forme exponentielle.**
Tout complexe non nul $z$ de module $r=|z|$ et d'argument $\theta$ s'écrit $z=r e^{i\theta}$ avec $r>0$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A échange le rôle de $r$ et de $\theta$. La proposition C omet le facteur $i$ dans l'exponentielle : $e^\theta$ est un réel positif, pas un complexe de module $r$. La proposition D écrit $e^{ir\theta}$, dont le module vaut $1$ et non $r$.

**Étape 3 — Vérifier.**
Pour $z=1+i$, on a $r=\sqrt2$ et $\theta=\frac{\pi}{4}$, donc $z=\sqrt2 e^{i\pi/4}$, ce qui correspond bien à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $z = r e^{i\theta}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$5e^{i\pi}=5(\cos\pi+i\sin\pi)$.

**Étape 2 — Calculer.**
Comme $\cos\pi=-1$ et $\sin\pi=0$, on obtient $5e^{i\pi}=5\times(-1)=-5$.

**Étape 3 — Lire la partie réelle.**
Le nombre $-5$ est réel, donc sa partie réelle vaut $-5$ et sa partie imaginaire vaut $0$. De façon générale, pour tout réel $r>0$, on a $r e^{i\pi}=-r$.

> **Conclusion.** La partie réelle vaut $\boxed{-5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Deux complexes non nuls sont égaux si et seulement s'ils ont le même module et des arguments égaux modulo $2\pi$. Ainsi $r e^{i\theta}=r' e^{i\theta'}$ avec $r,r'>0$ équivaut à $r=r'$ et $\theta\equiv\theta' \pmod{2\pi}$ : A et B sont vraies.

**Étape 2 — Vérifier C et éliminer D.**
En prenant $r=r'=1$ dans A, on obtient $e^{i\theta}=e^{i\theta'}$ si et seulement si $\theta\equiv\theta' \pmod{2\pi}$ : C est vraie. L'égalité stricte $\theta=\theta'$ est trop forte, car $e^{i\theta}=e^{i(\theta+2\pi)}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $r e^{i\theta} = r' e^{i\theta'}$ avec $r, r' > 0$ équivaut à $r = r'$ et $\theta \equiv \theta' \pmod{2\pi}$ », B : « deux complexes non nuls sont égaux si et seulement s'ils ont le même module et des arguments égaux modulo $2\pi$ » et C : « $e^{i\theta} = e^{i\theta'}$ équivaut à $\theta \equiv \theta' \pmod{2\pi}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$4e^{i\pi/6}=4\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la partie imaginaire.**
La partie imaginaire est $4\sin\frac{\pi}{6}=4\times\frac12=2$.

**Étape 3 — Vérifier.**
Comme $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, on a $4e^{i\pi/6}=2\sqrt3+2i$, dont la partie imaginaire est bien $2$. De façon générale, la partie imaginaire de $r e^{i\theta}$ est $r\sin\theta$.

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Distinguer notation et exponentielle réelle.**
La notation $e^{i\theta}$ est définie par $e^{i\theta}=\cos\theta+i\sin\theta$ pour $\theta$ réel. Ce n'est pas l'exponentielle réelle composée avec $i\theta$.

**Étape 2 — Justifier.**
L'exponentielle réelle $x\mapsto e^x$ est définie sur $\mathbb{R}$ et prend des valeurs réelles positives. Ici $e^{i\theta}$ est un complexe de module $1$, qui décrit le cercle trigonométrique.

**Étape 3 — Conclure.**
La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la périodicité.**
Pour tout réel $\theta$ et tout entier $k$, $e^{i(\theta+2k\pi)}=e^{i\theta}e^{2ik\pi}=e^{i\theta}$, car $e^{2i\pi}=1$. Donc tout réel $\theta+2k\pi$ avec $k\in\mathbb{Z}$ est un argument de $e^{i\theta}$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A oublie les arguments modulo $2\pi$. La proposition B donne $-\theta$, qui est un argument de $e^{-i\theta}$. La proposition C donne $\theta+\pi$, qui est un argument de $-e^{i\theta}$.

**Étape 3 — Vérifier.**
Pour $\theta=0$, $e^{i0}=1$ a pour arguments les réels $2k\pi$, $k\in\mathbb{Z}$, ce qui correspond bien à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta + 2k\pi$ avec $k \in \mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire $z$ sous forme algébrique.**
$z=3-4i$, donc sa partie réelle est $3$ et sa partie imaginaire est $-4$.

**Étape 2 — Calculer le module.**
$|z|=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 3 — Vérifier.**
$|z|^2=3^2+4^2=25$ et $5^2=25$, donc le module vaut bien $5$. On peut aussi écrire $z=5\left(\frac35-\frac45 i\right)$, où le coefficient $\frac35-\frac45 i$ est bien de module $1$.

> **Conclusion.** Le module vaut $|z|=\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Une forme exponentielle s'écrit $r e^{i\theta}$ avec $r>0$ et $\theta$ réel. Pour $2e^{i\pi/3}$, $r=2>0$ : A est valide. Pour $\sqrt2 e^{-i\pi/4}$, $r=\sqrt2>0$ : B est valide. Pour $e^{i\pi}$, $r=1>0$ : C est valide.

**Étape 2 — Éliminer D.**
Dans $-2e^{i\pi/3}$, le coefficient $-2$ est négatif. On peut écrire $-2e^{i\pi/3}=2e^{i(\pi/3+\pi)}=2e^{4i\pi/3}$, mais l'écriture proposée n'est pas une forme exponentielle avec $r>0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2e^{i\pi/3}$ », B : « $\sqrt2 e^{-i\pi/4}$ » et C : « $e^{i\pi}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{i\pi}=\cos\pi+i\sin\pi$.

**Étape 2 — Calculer.**
Comme $\cos\pi=-1$ et $\sin\pi=0$, on obtient $e^{i\pi}=-1$.

**Étape 3 — Lire la partie réelle.**
Le nombre $-1$ est réel : sa partie réelle vaut $-1$ et sa partie imaginaire vaut $0$. C'est la relation d'Euler $e^{i\pi}+1=0$. Ainsi $e^{i\pi}$ est un réel négatif de module $1$.

> **Conclusion.** La partie réelle vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le module.**
Pour $z=e^{i\theta}=\cos\theta+i\sin\theta$, on a $|z|^2=\cos^2\theta+\sin^2\theta$.

**Étape 2 — Utiliser l'identité trigonométrique.**
Pour tout réel $\theta$, $\cos^2\theta+\sin^2\theta=1$, donc $|e^{i\theta}|^2=1$ et $|e^{i\theta}|=1$ puisque le module est positif.

**Étape 3 — Conclure.**
Le module de $e^{i\theta}$ vaut bien $1$ pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la définition.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1+i\times0=-1$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
$1$ est la valeur de $e^{i0}$ ou de $e^{2i\pi}$. $i$ est la valeur de $e^{i\pi/2}$. $-i$ est la valeur de $e^{-i\pi/2}$.

**Étape 3 — Interpréter.**
L'égalité $e^{i\pi}=-1$ s'écrit aussi $e^{i\pi}+1=0$ : c'est la relation d'Euler, qui relie $0$, $1$, $i$, $\pi$ et $e$.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$ ».`,
    r`**Étape 1 — Identifier module et argument.**
Le complexe $z=7e^{i\pi/3}$ est écrit sous forme exponentielle $r e^{i\theta}$ avec $r=7$ et $\theta=\frac{\pi}{3}$.

**Étape 2 — Lire le module.**
Dans cette écriture, le module est le coefficient $r$ placé devant $e^{i\theta}$ : ici $|z|=7$.

**Étape 3 — Vérifier.**
$z=7\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)=\frac72+i\frac{7\sqrt3}{2}$, et $|z|^2=\frac{49}{4}+\frac{147}{4}=\frac{196}{4}=49$, donc $|z|=7$.

> **Conclusion.** On obtient $|z|=\boxed{7}$.`,
    r`**Étape 1 — Vérifier A et B.**
$e^{i\theta}$ est une notation définie par $e^{i\theta}=\cos\theta+i\sin\theta$, et non l'exponentielle réelle composée avec $i\theta$ : A est vraie. Son module vaut $|e^{i\theta}|=\sqrt{\cos^2\theta+\sin^2\theta}=1$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$e^{i\theta}\cdot e^{i\theta}=e^{i\theta}e^{i\theta}=e^{2i\theta}$ par la règle du produit : C est vraie. La proposition D confond la notation avec l'exponentielle réelle : $e^{i\theta}$ n'est pas $e^i\times e^\theta$, et $e^\theta$ n'est pas de module $1$ en général : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}$ est une notation, pas l'exponentielle réelle composée avec $i\theta$ », B : « $e^{i\theta}$ reste de module $1$ pour tout réel $\theta$ » et C : « $e^{i\theta} \cdot e^{i\theta} = e^{2i\theta}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$6e^{i\pi/3}=6\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$.

**Étape 2 — Calculer la partie réelle.**
La partie réelle est $6\cos\frac{\pi}{3}=6\times\frac12=3$.

**Étape 3 — Vérifier.**
Comme $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, on a $6e^{i\pi/3}=3+3i\sqrt3$, dont la partie réelle est bien $3$. De façon générale, la partie réelle de $r e^{i\theta}$ est $r\cos\theta$.

> **Conclusion.** La partie réelle vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire $-1$ sous forme exponentielle.**
On sait que $e^{i\pi}=\cos\pi+i\sin\pi=-1$.

**Étape 2 — Identifier un argument.**
L'écriture $-1=e^{i\pi}$ montre que $\pi$ est un argument de $-1$. Comme $\pi\in\,]-\pi\,;\,\pi]$, c'est l'argument principal. Les autres arguments de $-1$ sont les réels $\pi+2k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Conclure.**
La réponse est « pi ».

> **Conclusion.** La réponse est « pi ».`,
  ],
  "exp-complexes-geometrie-p2-s1": [
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tous réels $\theta$ et $\theta'$, $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ : les modules valent $1$ et les arguments s'additionnent. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B multiplie les arguments au lieu de les additionner. La proposition C correspond au quotient $\frac{e^{i\theta}}{e^{i\theta'}}$. La proposition D additionne les exponentielles, ce qui n'a pas de sens ici.

**Étape 3 — Vérifier.**
Pour $\theta=\frac{\pi}{2}$ et $\theta'=\frac{\pi}{2}$, on a $e^{i\pi/2}e^{i\pi/2}=i\times i=-1$ et $e^{i(\pi/2+\pi/2)}=e^{i\pi}=-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{i(\theta+\theta')}$ ».`,
    r`**Étape 1 — Calculer $e^{i\pi}$.**
On sait que $e^{i\pi}=\cos\pi+i\sin\pi=-1$.

**Étape 2 — Ajouter $1$.**
$e^{i\pi}+1=-1+1=0$.

**Étape 3 — Interpréter.**
C'est la relation d'Euler : $e^{i\pi}+1=0$, qui relie les cinq nombres $0$, $1$, $i$, $\pi$ et $e$. On peut aussi vérifier avec la forme algébrique : $e^{i\pi}=-1$ est réel, donc $e^{i\pi}+1$ est réel et vaut $0$.

> **Conclusion.** On obtient $e^{i\pi}+1=\boxed{0}$.`,
    r`**Étape 1 — Écrire $e^{i\theta}$ sous forme algébrique.**
$e^{i\theta}=\cos\theta+i\sin\theta$, donc $\overline{e^{i\theta}}=\cos\theta-i\sin\theta$.

**Étape 2 — Reconnaître $e^{-i\theta}$.**
Or $e^{-i\theta}=\cos(-\theta)+i\sin(-\theta)=\cos\theta-i\sin\theta$. Donc $\overline{e^{i\theta}}=e^{-i\theta}$ : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse en général : pour $\theta=\frac{\pi}{2}$, $\overline{i}=-i\ne i$. La proposition B donne $-e^{i\theta}$, qui est l'opposé. La proposition D, $e^{i(\theta+\pi)}$, vaut $-e^{i\theta}$ et non le conjugué.

> **Conclusion.** La bonne réponse est la proposition C : « $e^{-i\theta}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ : A est vraie. $\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$ : B est vraie. $\overline{e^{i\theta}}=e^{-i\theta}$ : C est vraie.

**Étape 2 — Éliminer D.**
La règle de puissance est $\left(e^{i\theta}\right)^n=e^{in\theta}$ et non $e^{i\theta^n}$. Pour $\theta=\frac{\pi}{2}$ et $n=2$, $\left(e^{i\pi/2}\right)^2=i^2=-1$ alors que $e^{i(\pi/2)^2}=e^{i\pi^2/4}\ne-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ », B : « $\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$ » et C : « $\overline{e^{i\theta}}=e^{-i\theta}$ ».`,
    r`**Étape 1 — Appliquer la règle de puissance.**
Pour tout entier $n$, $\left(e^{i\theta}\right)^n=e^{in\theta}$. Ici $\theta=\frac{\pi}{3}$ et $n=6$.

**Étape 2 — Calculer l'argument.**
$\left(e^{i\pi/3}\right)^6=e^{i\cdot6\pi/3}=e^{2i\pi}$.

**Étape 3 — Simplifier.**
Comme $e^{2i\pi}=\cos(2\pi)+i\sin(2\pi)=1+0i=1$, on obtient $\left(e^{i\pi/3}\right)^6=1$.

> **Conclusion.** On obtient $\left(e^{i\pi/3}\right)^6=\boxed{1}$.`,
    r`**Étape 1 — Utiliser le conjugué.**
Pour $\theta$ réel, $e^{i\theta}$ est de module $1$, donc son inverse est égal à son conjugué : $\frac{1}{e^{i\theta}}=\overline{e^{i\theta}}=e^{-i\theta}$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse en général : pour $\theta=\frac{\pi}{2}$, l'inverse de $i$ est $-i\ne i$. La proposition C donne l'opposé $-e^{i\theta}$. La proposition D, $e^{i(\pi-\theta)}=-e^{-i\theta}$, n'est pas l'inverse.

**Étape 3 — Vérifier.**
$e^{i\theta}\times e^{-i\theta}=e^{i(\theta-\theta)}=e^{i0}=1$, ce qui confirme que $e^{-i\theta}$ est bien l'inverse de $e^{i\theta}$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{-i\theta}$ ».`,
    r`**Étape 1 — Additionner les arguments.**
$e^{i\pi/3}\times e^{i\pi/3}=e^{i(\pi/3+\pi/3)}=e^{2i\pi/3}$.

**Étape 2 — Écrire la forme algébrique.**
$e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}=-\frac12+i\frac{\sqrt3}{2}$.

**Étape 3 — Lire la partie réelle.**
La partie réelle vaut $-\frac12=-0{,}5$. On peut aussi développer : $\left(\frac12+i\frac{\sqrt3}{2}\right)^2=\frac14-\frac34+i\frac{\sqrt3}{2}=-\frac12+i\frac{\sqrt3}{2}$.

> **Conclusion.** La partie réelle vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ : A est vraie. La règle de puissance $\left(e^{i\theta}\right)^n=e^{in\theta}$ vaut pour tout entier $n\in\mathbb{Z}$ : B est vraie. Comme $|e^{i\theta}|=1$, on a $\overline{e^{i\theta}}=\frac{1}{e^{i\theta}}=e^{-i\theta}$ : C est vraie.

**Étape 2 — Éliminer D.**
La proposition D multiplie les arguments au lieu de les additionner. Pour $\theta=\theta'=\frac{\pi}{2}$, $e^{i\pi/2}e^{i\pi/2}=i\times i=-1$ alors que $e^{i\pi^2/4}\ne-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$ », B : « $\left(e^{i\theta}\right)^n=e^{in\theta}$ pour tout $n\in\mathbb{Z}$ » et C : « $\overline{e^{i\theta}}=\frac{1}{e^{i\theta}}$ ».`,
    r`**Étape 1 — Soustraire les arguments.**
$\frac{e^{i\pi/2}}{e^{i\pi/3}}=e^{i(\pi/2-\pi/3)}=e^{i\pi/6}$.

**Étape 2 — Écrire la forme algébrique.**
$e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}+\frac{i}{2}$.

**Étape 3 — Lire la partie imaginaire.**
La partie imaginaire vaut $\frac12=0{,}5$. On peut aussi écrire $\frac{e^{i\pi/2}}{e^{i\pi/3}}=\frac{i}{\frac12+i\frac{\sqrt3}{2}}$ et vérifier que ce quotient vaut bien $\frac{\sqrt3}{2}+\frac{i}{2}$.

> **Conclusion.** La partie imaginaire vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer $e^{i\pi}$.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1$.

**Étape 2 — Comparer à $1$.**
On a $e^{i\pi}=-1\ne1$. L'égalité proposée est donc fausse. En revanche, $e^{2i\pi}=1$ et $e^{i0}=1$. On peut aussi comparer les arguments : $\pi\not\equiv0 \pmod{2\pi}$.

**Étape 3 — Conclure.**
La valeur de $e^{i\pi}$ est $-1$, pas $1$. De façon générale, $e^{i\theta}=1$ équivaut à $\theta\equiv0\pmod{2\pi}$, ce qui n'est pas le cas pour $\theta=\pi$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser le conjugué.**
Pour $\theta$ réel, $\overline{e^{i\theta}}=e^{-i\theta}$. Donc $\overline{e^{i\theta}}e^{i\theta}=e^{-i\theta}e^{i\theta}=e^{i(\theta-\theta)}=e^{i0}=1$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A, $-1$, est fausse : pour $\theta=0$, $\overline{e^{i0}}e^{i0}=1\ne-1$. La proposition B, $e^{2i\theta}$, correspondrait à $e^{i\theta}e^{i\theta}$. La proposition C, $0$, est impossible car un produit de modules $1$ vaut $1$.

**Étape 3 — Interpréter.**
Comme $|e^{i\theta}|=1$, on a $\overline{e^{i\theta}}=\frac{1}{e^{i\theta}}$, donc le produit vaut $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Appliquer la règle de puissance.**
$\left(e^{i\pi/5}\right)^{15}=e^{i\cdot15\pi/5}=e^{3i\pi}$.

**Étape 2 — Simplifier l'argument.**
$3i\pi=i\pi+2i\pi$, donc $e^{3i\pi}=e^{i\pi}\times e^{2i\pi}=(-1)\times1=-1$.

**Étape 3 — Vérifier.**
$e^{3i\pi}=\cos(3\pi)+i\sin(3\pi)=-1+0i=-1$. Le résultat est confirmé. On peut aussi écrire $\frac{15\pi}{5}=3\pi=\pi+2\pi$, donc l'argument principal de $e^{3i\pi}$ est $\pi$.

> **Conclusion.** On obtient $\left(e^{i\pi/5}\right)^{15}=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\theta}\times e^{-i\theta}=e^{i(\theta-\theta)}=e^{i0}=1$ : A est vraie. $\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$ : B est vraie. $\left(e^{i\theta}\right)^n=e^{in\theta}$ : C est vraie.

**Étape 2 — Éliminer D.**
La proposition D écrit $e^{i\theta^n}$ au lieu de $e^{in\theta}$. Pour $\theta=\frac{\pi}{2}$ et $n=2$, $\left(e^{i\pi/2}\right)^2=-1$ alors que $e^{i(\pi/2)^2}=e^{i\pi^2/4}\ne-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}\times e^{-i\theta}=1$ », B : « $\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}$ » et C : « $\left(e^{i\theta}\right)^n=e^{in\theta}$ ».`,
    r`**Étape 1 — Simplifier le produit.**
$e^{i\pi/2}\times e^{-i\pi/2}=e^{i(\pi/2-\pi/2)}=e^{i0}=1$.

**Étape 2 — Multiplier par $2$.**
$2e^{i\pi/2}\times e^{-i\pi/2}=2\times1=2$.

**Étape 3 — Lire la partie réelle.**
Le nombre $2$ est réel : sa partie réelle vaut $2$. On peut aussi écrire $e^{i\pi/2}=i$ et $e^{-i\pi/2}=-i$, donc $2i\times(-i)=-2i^2=2$. De façon générale, $e^{i\theta}e^{-i\theta}=e^{i(\theta-\theta)}=e^{i0}=1$ pour tout réel $\theta$ : le produit d'une exponentielle imaginaire et de son conjugué vaut toujours $1$.

> **Conclusion.** La partie réelle vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le conjugué.**
Pour $\theta$ réel, $e^{i\theta}=\cos\theta+i\sin\theta$, donc $\overline{e^{i\theta}}=\cos\theta-i\sin\theta=e^{-i\theta}$.

**Étape 2 — Calculer l'inverse.**
Comme $|e^{i\theta}|=1$, l'inverse de $e^{i\theta}$ est son conjugué : $\frac{1}{e^{i\theta}}=\overline{e^{i\theta}}=e^{-i\theta}$.

**Étape 3 — Conclure.**
Le conjugué et l'inverse de $e^{i\theta}$ sont tous deux égaux à $e^{-i\theta}$. Cette propriété vient du fait que $|e^{i\theta}|=1$ : pour tout complexe $z$ non nul, $z\overline{z}=|z|^2$, donc ici $e^{i\theta}\overline{e^{i\theta}}=1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la définition.**
$e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=0+i\times1=i$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
$-i$ est la valeur de $e^{-i\pi/2}$. $-1$ est la valeur de $e^{i\pi}$. $1$ est la valeur de $e^{i0}$ ou de $e^{2i\pi}$.

**Étape 3 — Vérifier.**
$e^{i\pi/2}\times e^{i\pi/2}=i\times i=-1=e^{i\pi}$ : la règle du produit est bien respectée.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Appliquer la règle de puissance.**
$\left(2e^{i\pi/3}\right)^3=2^3\times\left(e^{i\pi/3}\right)^3=8e^{i\pi}$.

**Étape 2 — Simplifier.**
$e^{i\pi}=-1$, donc $\left(2e^{i\pi/3}\right)^3=8\times(-1)=-8$.

**Étape 3 — Lire le module.**
Le module de $-8$ vaut $8$. On pouvait aussi écrire directement $\left|2e^{i\pi/3}\right|^3=2^3=8$, ou développer $2e^{i\pi/3}=1+i\sqrt3$ puis élever au cube.

> **Conclusion.** Le module vaut $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{2i\pi}=\cos(2\pi)+i\sin(2\pi)=1$ : A est vraie. $e^{i\pi}=\cos\pi+i\sin\pi=-1$ : B est vraie. En ajoutant $1$ à l'égalité précédente, $e^{i\pi}+1=0$ : C est vraie.

**Étape 2 — Éliminer D.**
$e^{i\pi}=-1$ et non $1$. La valeur $1$ est atteinte pour $e^{i0}$ ou $e^{2i\pi}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{2i\pi}=1$ », B : « $e^{i\pi}=-1$ » et C : « $e^{i\pi}+1=0$ ».`,
    r`**Étape 1 — Simplifier le produit.**
$e^{i\pi/4}\times e^{-i\pi/4}=e^{i(\pi/4-\pi/4)}=e^{i0}=1$.

**Étape 2 — Multiplier par $3$.**
$3e^{i\pi/4}\times e^{-i\pi/4}=3\times1=3$.

**Étape 3 — Lire la partie réelle.**
Le nombre $3$ est réel : sa partie réelle vaut $3$. On peut aussi écrire $e^{i\pi/4}=\frac{\sqrt2}{2}(1+i)$ et $e^{-i\pi/4}=\frac{\sqrt2}{2}(1-i)$, dont le produit vaut $\frac12(1+i)(1-i)=1$.

> **Conclusion.** La partie réelle vaut $\boxed{3}$.`,
    r`**Étape 1 — Étudier la périodicité.**
Pour tout réel $\theta$ et tout entier $k$, $e^{i(\theta+2k\pi)}=e^{i\theta}e^{2ik\pi}=e^{i\theta}$.

**Étape 2 — Montrer que $2\pi$ est la plus petite période.**
Si $e^{i(\theta+T)}=e^{i\theta}$ pour tout $\theta$, alors $e^{iT}=1$, donc $T\equiv0 \pmod{2\pi}$. La plus petite période strictement positive est donc $2\pi$.

**Étape 3 — Conclure.**
La réponse est « 2pi ».

> **Conclusion.** La réponse est « 2pi ».`,
  ],
  "exp-complexes-geometrie-p2-s2": [
    r`**Étape 1 — Appliquer la définition.**
$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est $e^{i\pi/6}$. La proposition C est $e^{-i\pi/3}$. La proposition D est $e^{2i\pi/3}$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, donc la partie réelle vaut $\frac12$ et la partie imaginaire $\frac{\sqrt3}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12 + i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{i\pi/4}=\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}=\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}$.

**Étape 2 — Lire la partie imaginaire.**
La partie imaginaire est $\frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}4142$, donc $\frac{\sqrt2}{2}\approx0{,}7071$. On retrouve ce résultat par le calcul : $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, et la partie imaginaire de $e^{i\pi/4}$ est bien $\sin\frac{\pi}{4}$.

> **Conclusion.** La partie imaginaire vaut environ $\boxed{0{,}7071}$.`,
    r`**Étape 1 — Appliquer la définition.**
$e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=0+i\times1=i$. C'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
$-i$ est la valeur de $e^{-i\pi/2}$. $-1$ est la valeur de $e^{i\pi}$. $1$ est la valeur de $e^{i0}$ ou de $e^{2i\pi}$.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, le point de paramètre $\frac{\pi}{2}$ est le sommet du haut, d'affixe $i$.

> **Conclusion.** La bonne réponse est la proposition C : « $i$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1$ : A est vraie. $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$ : B est vraie. $e^{-i\pi/2}=\cos\left(-\frac{\pi}{2}\right)+i\sin\left(-\frac{\pi}{2}\right)=-i$ : C est vraie.

**Étape 2 — Éliminer D.**
$e^{i\pi/4}=\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}=\frac{\sqrt2}{2}(1+i)$ et non $\frac{\sqrt2}{2}(1-i)$, qui est $e^{-i\pi/4}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\pi}=-1$ », B : « $e^{i\pi/2}=i$ » et C : « $e^{-i\pi/2}=-i$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}+\frac{i}{2}$.

**Étape 2 — Lire la partie réelle.**
La partie réelle est $\frac{\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt3\approx1{,}732$, donc $\frac{\sqrt3}{2}\approx0{,}866$. On retrouve ce résultat par le calcul : $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, et la partie réelle de $e^{i\pi/6}$ est bien $\cos\frac{\pi}{6}$.

> **Conclusion.** La partie réelle vaut environ $\boxed{0{,}866}$.`,
    r`**Étape 1 — Appliquer la définition.**
$e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}=-\frac12+i\frac{\sqrt3}{2}$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est $e^{i\pi/3}$. La proposition C est $e^{-2i\pi/3}$. La proposition D est $e^{i\pi/6}$.

**Étape 3 — Vérifier.**
$\cos\frac{2\pi}{3}=-\frac12$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$ : le point est dans le deuxième quadrant du cercle trigonométrique.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac12 + i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{3i\pi/4}=\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}=-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}=\frac{\sqrt2}{2}(-1+i)$.

**Étape 2 — Lire la partie réelle.**
La partie réelle est $-\frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}4142$, donc $-\frac{\sqrt2}{2}\approx-0{,}7071$. On retrouve ce résultat par le calcul : $\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2}$, et la partie réelle de $e^{3i\pi/4}$ est bien $\cos\frac{3\pi}{4}$.

> **Conclusion.** La partie réelle vaut environ $\boxed{-0{,}7071}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\pi/4}=\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}=\frac{\sqrt2}{2}(1+i)$ : A est vraie. $e^{-i\pi/4}=\cos\frac{\pi}{4}-i\sin\frac{\pi}{4}=\frac{\sqrt2}{2}(1-i)$ : B est vraie. $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
$e^{-i\pi/3}=\cos\frac{\pi}{3}-i\sin\frac{\pi}{3}=\frac12-i\frac{\sqrt3}{2}$ et non $\frac12+i\frac{\sqrt3}{2}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\pi/4}=\frac{\sqrt2}{2}(1+i)$ », B : « $e^{-i\pi/4}=\frac{\sqrt2}{2}(1-i)$ » et C : « $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{5i\pi/6}=\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}=-\frac{\sqrt3}{2}+\frac{i}{2}$.

**Étape 2 — Lire la partie imaginaire.**
La partie imaginaire est $\frac12$.

**Étape 3 — Vérifier.**
$\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12$. Le résultat est confirmé. De façon générale, $\sin(\pi-\theta)=\sin\theta$ pour tout réel $\theta$, ce qui explique l'égalité des parties imaginaires de $e^{5i\pi/6}$ et de $e^{i\pi/6}$.

> **Conclusion.** La partie imaginaire vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire la forme algébrique.**
$e^{i\pi/4}=\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}$.

**Étape 2 — Regarder la partie imaginaire.**
La partie imaginaire vaut $\frac{\sqrt2}{2}\ne0$, donc $e^{i\pi/4}$ n'est pas un réel. En revanche, son module vaut $1$ : il appartient au cercle trigonométrique.

**Étape 3 — Conclure.**
Un nombre complexe est réel si et seulement si sa partie imaginaire est nulle. Ici ce n'est pas le cas. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la définition.**
$e^{-i\pi/3}=\cos\left(-\frac{\pi}{3}\right)+i\sin\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}-i\sin\frac{\pi}{3}=\frac12-i\frac{\sqrt3}{2}$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est $e^{i\pi/3}$. La proposition B est $e^{2i\pi/3}$. La proposition C est $e^{-i\pi/6}$.

**Étape 3 — Vérifier.**
$e^{-i\pi/3}$ est le conjugué de $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$, donc $e^{-i\pi/3}=\frac12-i\frac{\sqrt3}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12 - i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Additionner les arguments.**
$e^{i\pi/3}\times e^{i\pi/6}=e^{i(\pi/3+\pi/6)}=e^{i\pi/2}$.

**Étape 2 — Écrire la forme algébrique.**
$e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$.

**Étape 3 — Lire la partie imaginaire.**
Le nombre $i$ a pour partie imaginaire $1$. On peut aussi écrire directement $e^{i\pi/3}\times e^{i\pi/6}=\left(\frac12+i\frac{\sqrt3}{2}\right)\left(\frac{\sqrt3}{2}+\frac{i}{2}\right)=i$, ce qui confirme le résultat.

> **Conclusion.** La partie imaginaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}+\frac{i}{2}$ : A est vraie. $e^{-i\pi/6}=\cos\frac{\pi}{6}-i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}-\frac{i}{2}$ : B est vraie. $e^{5i\pi/6}=\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}=-\frac{\sqrt3}{2}+\frac{i}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
La proposition D donne $\frac12+i\frac{\sqrt3}{2}$, qui est $e^{i\pi/3}$ et non $e^{i\pi/6}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}$ », B : « $e^{-i\pi/6}=\frac{\sqrt3}{2}-\frac{i}{2}$ » et C : « $e^{5i\pi/6}=-\frac{\sqrt3}{2}+\frac{i}{2}$ ».`,
    r`**Étape 1 — Additionner les arguments.**
$e^{i\pi/4}\times e^{i\pi/4}=e^{i(\pi/4+\pi/4)}=e^{i\pi/2}$.

**Étape 2 — Écrire la forme algébrique.**
$e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$.

**Étape 3 — Lire la partie réelle.**
Le nombre $i$ a pour partie réelle $0$. On peut aussi écrire $e^{i\pi/4}\times e^{i\pi/4}=\left(\frac{\sqrt2}{2}(1+i)\right)^2=\frac12(1+2i-1)=i$, ce qui confirme le résultat. De façon générale, $e^{i\theta}\times e^{i\theta}=e^{2i\theta}$, et ici $2\times\frac{\pi}{4}=\frac{\pi}{2}$, d'où $e^{i\pi/2}=i$.

> **Conclusion.** La partie réelle vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer $e^{i\pi}$.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1$. C'est la relation d'Euler.

**Étape 2 — Reconnaître un réel.**
Le nombre $-1$ est un réel : sa partie imaginaire est nulle. Plus généralement, $e^{i\theta}$ est réel si et seulement si $\theta\equiv0$ ou $\pi\pmod{2\pi}$.

**Étape 3 — Conclure.**
$e^{i\pi}=-1$ est donc bien un réel, et même un entier négatif. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la définition.**
$e^{-i\pi/2}=\cos\left(-\frac{\pi}{2}\right)+i\sin\left(-\frac{\pi}{2}\right)=0+i\times(-1)=-i$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
$i$ est la valeur de $e^{i\pi/2}$. $-1$ est la valeur de $e^{i\pi}$. $1$ est la valeur de $e^{i0}$.

**Étape 3 — Vérifier.**
$e^{-i\pi/2}$ est le conjugué de $e^{i\pi/2}=i$, donc $e^{-i\pi/2}=-i$.

> **Conclusion.** La bonne réponse est la proposition A : « $-i$ ».`,
    r`**Étape 1 — Additionner les arguments.**
$e^{i\pi/3}\times e^{i\pi/3}=e^{i(\pi/3+\pi/3)}=e^{2i\pi/3}$.

**Étape 2 — Écrire la forme algébrique.**
$e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}=-\frac12+i\frac{\sqrt3}{2}$.

**Étape 3 — Lire la partie réelle.**
La partie réelle vaut $-\frac12=-0{,}5$. On peut vérifier en développant : $\left(\frac12+i\frac{\sqrt3}{2}\right)^2=\frac14-\frac34+i\frac{\sqrt3}{2}=-\frac12+i\frac{\sqrt3}{2}$.

> **Conclusion.** La partie réelle vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$ : A est vraie. $e^{3i\pi/4}=\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}=-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}=\frac{\sqrt2}{2}(-1+i)$ : B est vraie. $e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}=-\frac12+i\frac{\sqrt3}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
$e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}$ et non $\frac12+i\frac{\sqrt3}{2}$, qui est $e^{i\pi/3}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\pi/2}=i$ », B : « $e^{3i\pi/4}=\frac{\sqrt2}{2}(-1+i)$ » et C : « $e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Additionner les arguments.**
$e^{i\pi/3}\times e^{i\pi/6}=e^{i(\pi/3+\pi/6)}=e^{i\pi/2}$.

**Étape 2 — Multiplier par $2$.**
$2e^{i\pi/3}\times e^{i\pi/6}=2e^{i\pi/2}=2i$.

**Étape 3 — Lire la partie imaginaire.**
Le nombre $2i$ a pour partie imaginaire $2$. On peut aussi écrire $2e^{i\pi/3}\times e^{i\pi/6}=2\left(\frac12+i\frac{\sqrt3}{2}\right)\left(\frac{\sqrt3}{2}+\frac{i}{2}\right)=2i$, ce qui confirme le résultat.

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $1+i$.**
$|1+i|=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Trouver un argument.**
$1+i=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2 e^{i\pi/4}$, car $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$.

**Étape 3 — Conclure.**
Un argument de $1+i$ est $\frac{\pi}{4}$, qui appartient à $]-\pi\,;\,\pi]$. On peut vérifier : $\sqrt2 e^{i\pi/4}=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=1+i$. La réponse est « pi/4 ».

> **Conclusion.** La réponse est « pi/4 ».`,
  ],
  "exp-complexes-geometrie-p2-s3": [
    r`**Étape 1 — Multiplier les modules.**
Pour $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$, on a $|zz'| = |z|\times|z'| = rr'$.

**Étape 2 — Additionner les arguments.**
Les arguments s'additionnent : $\arg(zz') \equiv \theta + \theta' \pmod{2\pi}$. Donc $zz' = rr' e^{i(\theta+\theta')}$, ce qui est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B multiplie les arguments au lieu de les additionner. La proposition C additionne les modules. La proposition D correspond au quotient $\frac{z}{z'}$.

> **Conclusion.** La bonne réponse est la proposition A : « $rr' e^{i(\theta+\theta')}$ ».`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$|1+i| = \sqrt{1^2+1^2} = \sqrt2$ et $1+i = \sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right) = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Élever à la puissance $8$.**
$(1+i)^8 = \left(\sqrt2 e^{i\pi/4}\right)^8 = (\sqrt2)^8 e^{i\cdot8\pi/4} = 16 e^{2i\pi} = 16$.

**Étape 3 — Lire le module.**
Le nombre obtenu est le réel positif $16$, donc son module vaut $16$. On pouvait aussi écrire directement $|(1+i)^8| = |1+i|^8 = (\sqrt2)^8 = 16$.

> **Conclusion.** Le module vaut $\boxed{16}$.`,
    r`**Étape 1 — Écrire numérateur et dénominateur.**
$1+i = \sqrt2 e^{i\pi/4}$ et $1-i = \sqrt2 e^{-i\pi/4}$.

**Étape 2 — Calculer le quotient.**
$\frac{1+i}{1-i} = \frac{\sqrt2 e^{i\pi/4}}{\sqrt2 e^{-i\pi/4}} = e^{i(\pi/4-(-\pi/4))} = e^{i\pi/2} = i$.

**Étape 3 — Lire l'argument.**
Le nombre $i$ a pour argument $\frac{\pi}{2}$, qui appartient à $]-\pi\,;\,\pi]$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\pi}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$, on a $zz' = rr' e^{i(\theta+\theta')}$ : A est vraie. Le quotient vaut $\frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
L'inverse de $z$ est $\frac{1}{z} = \frac{1}{r} e^{-i\theta}$ : C est vraie. Le conjugué de $z$ est $\overline{z} = r e^{-i\theta}$ et non $r e^{i\theta}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $zz' = rr' e^{i(\theta+\theta')}$ », B : « $\frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}$ » et C : « $\frac{1}{z} = \frac{1}{r} e^{-i\theta}$ ».`,
    r`**Étape 1 — Écrire $1-i$ en forme exponentielle.**
$|1-i| = \sqrt2$ et $1-i = \sqrt2 e^{-i\pi/4}$.

**Étape 2 — Élever à la puissance $6$.**
$(1-i)^6 = \left(\sqrt2 e^{-i\pi/4}\right)^6 = (\sqrt2)^6 e^{-i\cdot6\pi/4} = 8 e^{-i3\pi/2}$.

**Étape 3 — Simplifier l'argument.**
$-3\pi/2 = \pi/2 - 2\pi$, donc $e^{-i3\pi/2} = e^{i\pi/2} = i$. Ainsi $(1-i)^6 = 8i$, dont la partie imaginaire vaut $8$.

> **Conclusion.** La partie imaginaire vaut $\boxed{8}$.`,
    r`**Étape 1 — Calculer le module.**
$|-1+i\sqrt3| = \sqrt{(-1)^2+(\sqrt3)^2} = \sqrt{1+3} = 2$.

**Étape 2 — Trouver un argument.**
$-1+i\sqrt3 = 2\left(-\frac12+i\frac{\sqrt3}{2}\right) = 2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right) = 2e^{2i\pi/3}$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $1+i\sqrt3$. La proposition C, $2e^{5i\pi/6}$, vaut $-\sqrt3+i$. La proposition D est le conjugué $-1-i\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition B : « $2e^{2i\pi/3}$ ».`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Élever à la puissance $4$.**
$(1+i)^4 = \left(\sqrt2 e^{i\pi/4}\right)^4 = (\sqrt2)^4 e^{i\cdot4\pi/4} = 4 e^{i\pi} = 4\times(-1) = -4$.

**Étape 3 — Lire la partie réelle.**
Le nombre $-4$ est réel : sa partie réelle vaut $-4$ et sa partie imaginaire vaut $0$. On peut vérifier en développant : $(1+i)^2 = 2i$, donc $(1+i)^4 = (2i)^2 = -4$.

> **Conclusion.** La partie réelle vaut $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $z = r e^{i\theta}$, $z^n = r^n e^{in\theta}$ : on élève le module à la puissance $n$ et on multiplie l'argument par $n$ : A est vraie. Pour le produit, $zz' = rr' e^{i(\theta+\theta')}$ : les modules se multiplient et les arguments s'additionnent : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\overline{r e^{i\theta}} = r e^{-i\theta}$ : C est vraie. Les arguments s'additionnent, ils ne se multiplient pas : $\arg(zz') \equiv \arg(z) + \arg(z') \pmod{2\pi}$, donc D est fausse. Par exemple, pour $z = z' = i$, $\arg(zz') = \arg(-1) \equiv \pi$ alors que $\arg(i)\arg(i) = \frac{\pi^2}{4}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « pour élever $z$ à la puissance $n$, on élève le module à la puissance $n$ et on multiplie l'argument par $n$ », B : « dans un produit, les modules se multiplient et les arguments s'additionnent » et C : « $\overline{r e^{i\theta}} = r e^{-i\theta}$ ».`,
    r`**Étape 1 — Calculer le quotient.**
$\frac{1+i}{1-i} = \frac{\sqrt2 e^{i\pi/4}}{\sqrt2 e^{-i\pi/4}} = e^{i\pi/2} = i$.

**Étape 2 — Élever à la puissance $2026$.**
$\left(\frac{1+i}{1-i}\right)^{2026} = i^{2026}$. Or $2026 = 4\times506 + 2$, donc $i^{2026} = (i^4)^{506}\times i^2 = 1\times(-1) = -1$.

**Étape 3 — Lire le module.**
Le nombre $-1$ a pour module $1$. On pouvait aussi écrire directement $\left|\frac{1+i}{1-i}\right| = \frac{\sqrt2}{\sqrt2} = 1$, donc le module de la puissance vaut $1^{2026} = 1$.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Calculer la puissance.**
$(1+i)^{2026} = \left(\sqrt2 e^{i\pi/4}\right)^{2026} = 2^{1013} e^{i\cdot2026\pi/4} = 2^{1013} e^{i\cdot1013\pi/2}$.

**Étape 3 — Simplifier l'argument.**
$1013 = 4\times253 + 1$, donc $e^{i\cdot1013\pi/2} = e^{i\pi/2} = i$. Ainsi $(1+i)^{2026} = 2^{1013}i$, qui a une partie imaginaire non nulle : ce n'est pas un réel. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Écrire $-1+i$ en forme exponentielle.**
$|-1+i| = \sqrt2$ et $-1+i = \sqrt2\left(-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right) = \sqrt2 e^{3i\pi/4}$.

**Étape 2 — Élever à la puissance $8$.**
$(-1+i)^8 = \left(\sqrt2 e^{3i\pi/4}\right)^8 = (\sqrt2)^8 e^{i\cdot8\times3\pi/4} = 16 e^{6i\pi}$.

**Étape 3 — Lire l'argument principal.**
$6\pi = 3\times2\pi$, donc $e^{6i\pi} = 1$ et $(-1+i)^8 = 16$. L'argument principal de $16$ est $0$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Écrire $1-i\sqrt3$ en forme exponentielle.**
$|1-i\sqrt3| = \sqrt{1+3} = 2$ et $1-i\sqrt3 = 2\left(\frac12-i\frac{\sqrt3}{2}\right) = 2e^{-i\pi/3}$.

**Étape 2 — Élever à la puissance $6$.**
$(1-i\sqrt3)^6 = \left(2e^{-i\pi/3}\right)^6 = 2^6 e^{-i\cdot6\pi/3} = 64 e^{-2i\pi}$.

**Étape 3 — Simplifier.**
$e^{-2i\pi} = 1$, donc $(1-i\sqrt3)^6 = 64$.

> **Conclusion.** On obtient $(1-i\sqrt3)^6 = \boxed{64}$.`,
    r`**Étape 1 — Vérifier A et B.**
$(1+i)^8 = \left(\sqrt2 e^{i\pi/4}\right)^8 = 16 e^{2i\pi} = 16$ : A est vraie. $(-1+i)^8 = \left(\sqrt2 e^{3i\pi/4}\right)^8 = 16 e^{6i\pi} = 16$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$(1-i\sqrt3)^6 = \left(2e^{-i\pi/3}\right)^6 = 64 e^{-2i\pi} = 64$ : C est vraie. $(1+i)^4 = \left(\sqrt2 e^{i\pi/4}\right)^4 = 4e^{i\pi} = -4$ et non $4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(1+i)^8 = 16$ », B : « $(-1+i)^8 = 16$ » et C : « $(1-i\sqrt3)^6 = 64$ ».`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Élever à la puissance $10$.**
$(1+i)^{10} = \left(\sqrt2 e^{i\pi/4}\right)^{10} = (\sqrt2)^{10} e^{i\cdot10\pi/4} = 32 e^{i5\pi/2}$.

**Étape 3 — Simplifier l'argument.**
$5\pi/2 = \pi/2 + 2\pi$, donc $e^{i5\pi/2} = e^{i\pi/2} = i$. Ainsi $(1+i)^{10} = 32i$, dont la partie imaginaire vaut $32$.

> **Conclusion.** La partie imaginaire vaut $\boxed{32}$.`,
    r`**Étape 1 — Calculer le module de $1+i$.**
$|1+i| = \sqrt{1^2+1^2} = \sqrt2$.

**Étape 2 — Élever le module à la puissance $2026$.**
$\left|(1+i)^{2026}\right| = |1+i|^{2026} = (\sqrt2)^{2026} = 2^{2026/2} = 2^{1013}$.

**Étape 3 — Conclure.**
Le module de $(1+i)^{2026}$ est bien égal à $2^{1013}$. On peut vérifier avec la forme exponentielle : $(1+i)^{2026} = 2^{1013} e^{i\pi/2} = 2^{1013}i$, dont le module est $2^{1013}$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Élever à la puissance $4$.**
$(1+i)^4 = \left(\sqrt2 e^{i\pi/4}\right)^4 = (\sqrt2)^4 e^{i\cdot4\pi/4} = 4 e^{i\pi} = 4\times(-1) = -4$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$4$ est la valeur de $|1+i|^4$. $4i$ n'est pas une puissance de $1+i$ : $(1+i)^2 = 2i$ et $(1+i)^3 = -2+2i$. $-4i$ est la valeur de $(1-i)^4$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Calculer le quotient.**
$\frac{1+i}{1-i} = \frac{\sqrt2 e^{i\pi/4}}{\sqrt2 e^{-i\pi/4}} = e^{i(\pi/4+\pi/4)} = e^{i\pi/2} = i$.

**Étape 2 — Élever à la puissance $2026$.**
$\left(\frac{1+i}{1-i}\right)^{2026} = i^{2026}$. Or $2026 = 4\times506 + 2$, donc $i^{2026} = (i^4)^{506}\times i^2 = 1\times(-1) = -1$.

**Étape 3 — Vérifier.**
$i^4 = 1$, $i^2 = -1$ : le reste de la division de $2026$ par $4$ est $2$, donc le résultat est bien $-1$.

> **Conclusion.** On obtient $\left(\frac{1+i}{1-i}\right)^{2026} = \boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
$(1+i)^2 = 1+2i+i^2 = 2i$ : A est vraie. $(1-i)^2 = 1-2i+i^2 = -2i$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$(1+i)(1-i) = 1^2+1^2 = 2$ : C est vraie. $(1+i)^3 = (1+i)^2(1+i) = 2i(1+i) = -2+2i$ et non $2+2i$ : D est fausse. On peut aussi vérifier avec la forme exponentielle : $(1+i)^3 = \left(\sqrt2 e^{i\pi/4}\right)^3 = 2\sqrt2 e^{3i\pi/4} = -2+2i$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(1+i)^2 = 2i$ », B : « $(1-i)^2 = -2i$ » et C : « $(1+i)(1-i) = 2$ ».`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Élever à la puissance $12$.**
$(1+i)^{12} = \left(\sqrt2 e^{i\pi/4}\right)^{12} = (\sqrt2)^{12} e^{i\cdot12\pi/4} = 2^6 e^{3i\pi} = 64\times(-1) = -64$.

**Étape 3 — Vérifier.**
$e^{3i\pi} = e^{i\pi}\times e^{2i\pi} = (-1)\times1 = -1$, et $(\sqrt2)^{12} = 2^6 = 64$, donc le résultat est bien $-64$.

> **Conclusion.** On obtient $(1+i)^{12} = \boxed{-64}$.`,
    r`**Étape 1 — Écrire $1+i$ en forme exponentielle.**
$1+i = \sqrt2 e^{i\pi/4}$.

**Étape 2 — Calculer la puissance.**
$(1+i)^{2026} = \left(\sqrt2 e^{i\pi/4}\right)^{2026} = 2^{1013} e^{i\cdot2026\pi/4} = 2^{1013} e^{i\cdot1013\pi/2}$.

**Étape 3 — Simplifier l'argument.**
$1013 = 4\times253 + 1$, donc $e^{i\cdot1013\pi/2} = e^{i(253\times2\pi + \pi/2)} = e^{i\pi/2}$. Un argument de $(1+i)^{2026}$ est donc $\frac{\pi}{2}$, qui appartient à $]-\pi\,;\,\pi]$. La réponse est « pi/2 ».

> **Conclusion.** La réponse est « pi/2 ».`,
  ],
  "exp-complexes-geometrie-p2-s4": [
    r`**Étape 1 — Développer le produit.**
$e^{i\theta}e^{i\theta'} = (\cos\theta+i\sin\theta)(\cos\theta'+i\sin\theta') = (\cos\theta\cos\theta'-\sin\theta\sin\theta') + i(\sin\theta\cos\theta'+\cos\theta\sin\theta')$.

**Étape 2 — Identifier les parties réelle et imaginaire.**
Or $e^{i(\theta+\theta')} = \cos(\theta+\theta') + i\sin(\theta+\theta')$. En identifiant les parties réelles, on obtient $\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est $\cos(\theta-\theta')$. La proposition C est $\sin(\theta+\theta')$. La proposition D est $-\cos(\theta+\theta')$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\theta\cos\theta' - \sin\theta\sin\theta'$ ».`,
    r`**Étape 1 — Appliquer la formule du double angle.**
Pour tout réel $\theta$, $\sin(2\theta) = 2\sin\theta\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.**
$\sin\frac{\pi}{6} = \frac12$ et $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\sin\left(2\times\frac{\pi}{6}\right) = 2\times\frac12\times\frac{\sqrt3}{2} = \frac{\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3}{2}\approx0{,}866$. On peut vérifier directement : $2\times\frac{\pi}{6} = \frac{\pi}{3}$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.

> **Conclusion.** On obtient $\sin(2\theta)\approx\boxed{0{,}866}$.`,
    r`**Étape 1 — Développer le produit.**
$e^{i\theta}e^{i\theta'} = (\cos\theta\cos\theta'-\sin\theta\sin\theta') + i(\sin\theta\cos\theta'+\cos\theta\sin\theta')$.

**Étape 2 — Identifier la partie imaginaire.**
Comme $e^{i(\theta+\theta')} = \cos(\theta+\theta') + i\sin(\theta+\theta')$, la partie imaginaire donne $\sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $-\cos(\theta+\theta')$. La proposition B est $\sin(\theta-\theta')$. La proposition D est $\cos(\theta+\theta')$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin\theta\cos\theta' + \cos\theta\sin\theta'$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En identifiant parties réelle et imaginaire dans $e^{i(\theta+\theta')} = e^{i\theta}e^{i\theta'}$, on obtient $\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$ : A est vraie, et $\sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En remplaçant $\theta'$ par $-\theta$ dans A, on obtient $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ : C est vraie. La formule de $\sin(2\theta)$ est $2\sin\theta\cos\theta$, et non $\cos^2\theta - \sin^2\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$ », B : « $\sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'$ » et C : « $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du double angle.**
$\sin(2\theta) = 2\sin\theta\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin\left(2\times\frac{\pi}{4}\right) = 2\times\frac{\sqrt2}{2}\times\frac{\sqrt2}{2} = 2\times\frac12 = 1$.

**Étape 3 — Vérifier.**
$2\times\frac{\pi}{4} = \frac{\pi}{2}$ et $\sin\frac{\pi}{2} = 1$. Le résultat est confirmé.

> **Conclusion.** On obtient $\sin(2\theta) = \boxed{1}$.`,
    r`**Étape 1 — Écrire la formule d'addition.**
$\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$.

**Étape 2 — Remplacer $\theta'$ par $-\theta$.**
On obtient $\cos(\theta-\theta) = \cos\theta\cos(-\theta) - \sin\theta\sin(-\theta)$. Or $\cos(-\theta) = \cos\theta$ et $\sin(-\theta) = -\sin\theta$, donc $\cos(0) = \cos^2\theta + \sin^2\theta$ et surtout $\cos(2\theta) = \cos^2\theta - \sin^2\theta$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A vaut $1$, pas $\cos(2\theta)$. La proposition C est $\sin(2\theta)$. La proposition D est $-\cos(2\theta)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du double angle.**
$\cos(2\theta) = \cos^2\theta - \sin^2\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $\cos\left(2\times\frac{\pi}{3}\right) = \left(\frac12\right)^2 - \left(\frac{\sqrt3}{2}\right)^2 = \frac14 - \frac34 = -\frac12$.

**Étape 3 — Vérifier.**
$2\times\frac{\pi}{3} = \frac{2\pi}{3}$ et $\cos\frac{2\pi}{3} = -\frac12$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos(2\theta) = \boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Comme $\sin^2\theta = 1 - \cos^2\theta$, on a $\cos(2\theta) = \cos^2\theta - \sin^2\theta = \cos^2\theta - (1-\cos^2\theta) = 2\cos^2\theta - 1$ : A est vraie. Comme $\cos^2\theta = 1 - \sin^2\theta$, on a $\cos(2\theta) = (1-\sin^2\theta) - \sin^2\theta = 1 - 2\sin^2\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En remplaçant $\theta'$ par $-\theta$ dans $\sin(\theta+\theta')$, on obtient $\sin(2\theta) = 2\sin\theta\cos\theta$ : C est vraie. La proposition D donne $1 - 2\cos^2\theta = -\cos(2\theta)$, qui est l'opposé de $\cos(2\theta)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(2\theta) = 2\cos^2\theta - 1$ », B : « $\cos(2\theta) = 1 - 2\sin^2\theta$ » et C : « $\sin(2\theta) = 2\sin\theta\cos\theta$ ».`,
    r`**Étape 1 — Choisir la forme adaptée.**
On connaît $\sin\theta$ et on cherche $\cos(2\theta)$ : la forme $\cos(2\theta) = 1 - 2\sin^2\theta$ est la plus directe.

**Étape 2 — Calculer.**
$\cos(2\theta) = 1 - 2\times\left(\frac14\right)^2 = 1 - 2\times\frac{1}{16} = 1 - \frac18 = \frac78 = 0{,}875$.

**Étape 3 — Vérifier.**
On peut aussi calculer $\cos^2\theta = 1 - \frac{1}{16} = \frac{15}{16}$, puis $\cos(2\theta) = 2\times\frac{15}{16} - 1 = \frac{15}{8} - 1 = \frac78$. Les deux formes donnent le même résultat.

> **Conclusion.** On obtient $\cos(2\theta) = \boxed{0{,}875}$.`,
    r`**Étape 1 — Écrire la formule correcte.**
La formule d'addition est $\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée comporte un signe $+$ devant $\sin\theta\sin\theta'$ : elle correspond en réalité à $\cos(\theta-\theta')$. Par exemple, pour $\theta = \theta' = \frac{\pi}{2}$, le membre de gauche vaut $\cos\pi = -1$ et le membre de droite vaut $0 + 1 = 1$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Décomposer $\frac{\pi}{12}$.**
$\frac{\pi}{12} = \frac{\pi}{3} - \frac{\pi}{4}$, donc $\cos\frac{\pi}{12} = \cos\left(\frac{\pi}{3}-\frac{\pi}{4}\right) = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{12} = \frac12\times\frac{\sqrt2}{2} + \frac{\sqrt3}{2}\times\frac{\sqrt2}{2} = \frac{\sqrt2}{4} + \frac{\sqrt6}{4} = \frac{\sqrt6+\sqrt2}{4}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $\sin\frac{\pi}{12}$. La proposition B vaut environ $0{,}683$, alors que $\cos\frac{\pi}{12}\approx0{,}966$. La proposition C vaut environ $0{,}354$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'addition.**
Pour tous réels $a$ et $b$, $\cos a\cos b - \sin a\sin b = \cos(a+b)$. Ici $a = \frac{\pi}{12}$ et $b = \frac{\pi}{4}$.

**Étape 2 — Calculer la somme.**
$\frac{\pi}{12} + \frac{\pi}{4} = \frac{\pi}{12} + \frac{3\pi}{12} = \frac{4\pi}{12} = \frac{\pi}{3}$.

**Étape 3 — Conclure.**
L'expression vaut donc $\cos\frac{\pi}{3} = \frac12 = 0{,}5$.

> **Conclusion.** On obtient $\cos\frac{\pi}{12}\cos\frac{\pi}{4} - \sin\frac{\pi}{12}\sin\frac{\pi}{4} = \boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A et C.**
$\cos\frac{\pi}{12} = \cos\left(\frac{\pi}{3}-\frac{\pi}{4}\right) = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{\sqrt2}{4} + \frac{\sqrt6}{4} = \frac{\sqrt6+\sqrt2}{4}$ : A et C sont vraies.

**Étape 2 — Vérifier B et éliminer D.**
$\sin\frac{\pi}{12} = \sin\left(\frac{\pi}{3}-\frac{\pi}{4}\right) = \sin\frac{\pi}{3}\cos\frac{\pi}{4} - \cos\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{\sqrt6}{4} - \frac{\sqrt2}{4} = \frac{\sqrt6-\sqrt2}{4}$ : B est vraie. La proposition D calcule $\sin\left(\frac{\pi}{3}+\frac{\pi}{4}\right) = \sin\frac{7\pi}{12}$ et non $\sin\frac{\pi}{12}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{12} = \frac{\sqrt6+\sqrt2}{4}$ », B : « $\sin\frac{\pi}{12} = \frac{\sqrt6-\sqrt2}{4}$ » et C : « $\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Choisir la forme adaptée.**
On connaît $\cos\theta$ et on cherche $\cos(2\theta)$ : on utilise $\cos(2\theta) = 2\cos^2\theta - 1$.

**Étape 2 — Calculer.**
$\cos(2\theta) = 2\times\left(\frac{\sqrt5}{3}\right)^2 - 1 = 2\times\frac59 - 1 = \frac{10}{9} - 1 = \frac19$.

**Étape 3 — Donner la valeur décimale.**
$\frac19\approx0{,}1111$. On peut vérifier avec l'autre forme : $\sin^2\theta = 1 - \frac59 = \frac49$, donc $\cos(2\theta) = 1 - 2\times\frac49 = 1 - \frac89 = \frac19$.

> **Conclusion.** On obtient $\cos(2\theta)\approx\boxed{0{,}1111}$.`,
    r`**Étape 1 — Partir de la formule du double angle.**
$\cos(2\theta) = \cos^2\theta - \sin^2\theta$.

**Étape 2 — Utiliser $\cos^2\theta + \sin^2\theta = 1$.**
Comme $\sin^2\theta = 1 - \cos^2\theta$, on obtient $\cos(2\theta) = \cos^2\theta - (1 - \cos^2\theta) = 2\cos^2\theta - 1$.

**Étape 3 — Conclure.**
L'égalité $\cos(2\theta) = 2\cos^2\theta - 1$ est donc vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Développer $\cos(2\theta)$.**
$\cos(2\theta) = \cos^2\theta - \sin^2\theta$.

**Étape 2 — Ajouter $2\sin^2\theta$.**
$\cos(2\theta) + 2\sin^2\theta = \cos^2\theta - \sin^2\theta + 2\sin^2\theta = \cos^2\theta + \sin^2\theta = 1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $0$, est fausse : pour $\theta = 0$, on obtient $1 + 0 = 1$. La proposition C, $2\cos^2\theta$, vaut $2$ pour $\theta = 0$. La proposition D, $\cos(2\theta)$, ne convient pas : pour $\theta = \frac{\pi}{3}$, l'expression vaut $\cos\frac{2\pi}{3} + 2\sin^2\frac{\pi}{3} = -\frac12 + \frac32 = 1$, alors que $\cos\frac{2\pi}{3} = -\frac12$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la formule du double angle.**
$\sin(2\theta) = 2\sin\theta\cos\theta$.

**Étape 2 — Calculer.**
$\sin(2\theta) = 2\times\frac35\times\frac45 = \frac{24}{25} = 0{,}96$.

**Étape 3 — Vérifier.**
On peut vérifier que $\sin^2\theta + \cos^2\theta = \frac{9}{25} + \frac{16}{25} = 1$, ce qui est cohérent. De plus $\cos(2\theta) = \cos^2\theta - \sin^2\theta = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$, et $\left(\frac{24}{25}\right)^2 + \left(\frac{7}{25}\right)^2 = \frac{576+49}{625} = 1$.

> **Conclusion.** On obtient $\sin(2\theta) = \boxed{0{,}96}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos(2\theta) + 2\sin^2\theta = \cos^2\theta - \sin^2\theta + 2\sin^2\theta = \cos^2\theta + \sin^2\theta = 1$ : A est vraie. $\cos(2\theta) + 1 = 2\cos^2\theta - 1 + 1 = 2\cos^2\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$1 - \cos(2\theta) = 1 - (1 - 2\sin^2\theta) = 2\sin^2\theta$ : C est vraie. $\sin(2\theta) = 2\sin\theta\cos\theta$ et non $2\sin\theta$ : D est fausse, car il manque le facteur $\cos\theta$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(2\theta) + 2\sin^2\theta = 1$ », B : « $\cos(2\theta) + 1 = 2\cos^2\theta$ » et C : « $1 - \cos(2\theta) = 2\sin^2\theta$ ».`,
    r`**Étape 1 — Reconnaître $\sin(2a)$.**
Pour tout réel $a$, $\sin(2a) = 2\sin a\cos a$, donc $\sin a\cos a = \frac12\sin(2a)$. Ici $a = \frac{\pi}{12}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{12}\sin\frac{\pi}{12} = \frac12\sin\left(2\times\frac{\pi}{12}\right) = \frac12\sin\frac{\pi}{6} = \frac12\times\frac12 = \frac14 = 0{,}25$.

**Étape 3 — Vérifier.**
Avec les valeurs exactes : $\cos\frac{\pi}{12}\sin\frac{\pi}{12} = \frac{\sqrt6+\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4} = \frac{6-2}{16} = \frac{4}{16} = \frac14$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos\frac{\pi}{12}\sin\frac{\pi}{12} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Résoudre $\sin(2\theta) = 0$.**
$\sin(2\theta) = 0$ équivaut à $2\theta \equiv 0 \pmod{\pi}$, c'est-à-dire $\theta \equiv 0 \pmod{\frac{\pi}{2}}$.

**Étape 2 — Chercher dans $[0\,;\,\pi]$ avec $\theta \ne 0$.**
Les solutions dans $[0\,;\,\pi]$ sont $0$, $\frac{\pi}{2}$ et $\pi$. En excluant $0$, on peut choisir $\theta = \frac{\pi}{2}$.

**Étape 3 — Vérifier.**
$\sin\left(2\times\frac{\pi}{2}\right) = \sin\pi = 0$ et $\frac{\pi}{2}\in[0\,;\,\pi]$, $\frac{\pi}{2}\ne0$. La réponse est « pi/2 ».

> **Conclusion.** La réponse est « pi/2 ».`,
  ],
  "exp-complexes-geometrie-p2-s5": [
    r`**Étape 1 — Écrire $\cos\theta$ avec les exponentielles.**
$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$, donc $\cos^2\theta = \left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^2$.

**Étape 2 — Développer.**
$\cos^2\theta = \frac{e^{2i\theta}+2+e^{-2i\theta}}{4} = \frac{1}{2} + \frac{e^{2i\theta}+e^{-2i\theta}}{4} = \frac{1+\cos(2\theta)}{2}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est $\sin^2\theta$. La proposition C oublie le terme constant $\frac12$. La proposition D vaut $2\cos^2\theta$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+\cos(2\theta)}{2}$ ».`,
    r`**Étape 1 — Linéariser.**
$\cos^2\theta = \frac{1+\cos(2\theta)}{2}$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.**
$\cos^2\frac{\pi}{6} = \frac{1+\cos\frac{\pi}{3}}{2} = \frac{1+\frac12}{2} = \frac{3}{4} = 0{,}75$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos^2\frac{\pi}{6} = \frac34$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{6} = \boxed{0{,}75}$.`,
    r`**Étape 1 — Écrire $\sin\theta$ avec les exponentielles.**
$\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$, donc $\sin^2\theta = \frac{(e^{i\theta}-e^{-i\theta})^2}{-4}$.

**Étape 2 — Développer.**
$(e^{i\theta}-e^{-i\theta})^2 = e^{2i\theta} - 2 + e^{-2i\theta} = 2\cos(2\theta) - 2$. En divisant par $-4$ : $\sin^2\theta = \frac{2-2\cos(2\theta)}{4} = \frac{1-\cos(2\theta)}{2}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $\cos^2\theta$. La proposition B divise par $4$ au lieu de $2$. La proposition D est l'opposé de $\sin^2\theta$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1-\cos(2\theta)}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^2\theta = \left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^2 = \frac{e^{2i\theta}+2+e^{-2i\theta}}{4} = \frac{1+\cos(2\theta)}{2}$ : A est vraie. $\sin^2\theta = \frac{1-\cos(2\theta)}{2}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\cos\theta\sin\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}\times\frac{e^{i\theta}-e^{-i\theta}}{2i} = \frac{e^{2i\theta}-e^{-2i\theta}}{4i} = \frac{\sin(2\theta)}{2}$ : C est vraie. La proposition D est $\sin^2\theta$ et non $\cos^2\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ », B : « $\sin^2\theta = \frac{1-\cos(2\theta)}{2}$ » et C : « $\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$ ».`,
    r`**Étape 1 — Linéariser.**
$\sin^2\theta = \frac{1-\cos(2\theta)}{2}$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\sin^2\frac{\pi}{4} = \frac{1-\cos\frac{\pi}{2}}{2} = \frac{1-0}{2} = \frac12 = 0{,}5$.

**Étape 3 — Vérifier.**
$\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin^2\frac{\pi}{4} = \frac{2}{4} = \frac12$. Le résultat est confirmé.

> **Conclusion.** On obtient $\sin^2\frac{\pi}{4} = \boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser les exponentielles.**
$\cos\theta\sin\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}\times\frac{e^{i\theta}-e^{-i\theta}}{2i}$.

**Étape 2 — Développer.**
Le numérateur vaut $(e^{i\theta}+e^{-i\theta})(e^{i\theta}-e^{-i\theta}) = e^{2i\theta}-e^{-2i\theta}$. Donc $\cos\theta\sin\theta = \frac{e^{2i\theta}-e^{-2i\theta}}{4i} = \frac12\times\frac{e^{2i\theta}-e^{-2i\theta}}{2i} = \frac{\sin(2\theta)}{2}$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $\sin(2\theta)$, soit le double. La proposition C est $\frac{\cos(2\theta)}{2}$. La proposition D est $2\sin(2\theta)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sin(2\theta)}{2}$ ».`,
    r`**Étape 1 — Linéariser.**
$\cos^2\theta = \frac{1+\cos(2\theta)}{2}$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$\cos^2\frac{\pi}{3} = \frac{1+\cos\frac{2\pi}{3}}{2} = \frac{1-\frac12}{2} = \frac{1}{4} = 0{,}25$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{3} = \frac12$, donc $\cos^2\frac{\pi}{3} = \frac14$. Le résultat est confirmé. On peut aussi vérifier que $\sin^2\frac{\pi}{3} = \frac{1-\cos\frac{2\pi}{3}}{2} = \frac{1+\frac12}{2} = \frac34$, et $\frac14+\frac34 = 1$.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{3} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier A et B.**
En développant $\left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^2$, on obtient $\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ : A est vraie. De même $\sin^2\theta = \frac{1-\cos(2\theta)}{2}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\cos^2\theta + \sin^2\theta = \frac{1+\cos(2\theta)}{2} + \frac{1-\cos(2\theta)}{2} = \frac{2}{2} = 1$ : C est vraie. En revanche, $\cos^2\theta - \sin^2\theta = \cos(2\theta)$, qui n'est pas constant égal à $1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ », B : « $\sin^2\theta = \frac{1-\cos(2\theta)}{2}$ » et C : « $\cos^2\theta + \sin^2\theta = 1$ ».`,
    r`**Étape 1 — Reconnaître $\cos(2a)$.**
Pour tout réel $a$, $\cos(2a) = \cos^2 a - \sin^2 a$. Ici $a = \frac{\pi}{8}$.

**Étape 2 — Calculer.**
$\cos^2\frac{\pi}{8} - \sin^2\frac{\pi}{8} = \cos\left(2\times\frac{\pi}{8}\right) = \cos\frac{\pi}{4} = \frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt2}{2}\approx0{,}7071$. On peut aussi linéariser séparément : $\cos^2\frac{\pi}{8} = \frac{1+\cos\frac{\pi}{4}}{2}$ et $\sin^2\frac{\pi}{8} = \frac{1-\cos\frac{\pi}{4}}{2}$, dont la différence vaut $\cos\frac{\pi}{4}$.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{8} - \sin^2\frac{\pi}{8}\approx\boxed{0{,}7071}$.`,
    r`**Étape 1 — Écrire $\cos\theta$ avec les exponentielles.**
$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$.

**Étape 2 — Élever au carré.**
$\cos^2\theta = \frac{e^{2i\theta}+2+e^{-2i\theta}}{4} = \frac{2 + (e^{2i\theta}+e^{-2i\theta})}{4} = \frac{2+2\cos(2\theta)}{4} = \frac{1+\cos(2\theta)}{2}$.

**Étape 3 — Conclure.**
L'égalité $\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ est donc vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Résoudre l'équation.**
$\cos(2x) = \cos x$ équivaut à $2x \equiv x \pmod{2\pi}$ ou $2x \equiv -x \pmod{2\pi}$, c'est-à-dire $x \equiv 0 \pmod{2\pi}$ ou $3x \equiv 0 \pmod{2\pi}$.

**Étape 2 — Chercher dans $[0\,;\,2\pi[$.**
La seconde condition donne $x \equiv \frac{2k\pi}{3} \pmod{2\pi}$. Dans $[0\,;\,2\pi[$, les solutions sont $0$, $\frac{2\pi}{3}$ et $\frac{4\pi}{3}$. C'est la proposition D.

**Étape 3 — Vérifier pour $x = \frac{2\pi}{3}$.**
$\cos(2x) = \cos\frac{4\pi}{3} = -\frac12$ et $\cos x = \cos\frac{2\pi}{3} = -\frac12$. L'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition D : « $\{0\,;\,\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\}$ ».`,
    r`**Étape 1 — Linéariser $\cos^2\frac{\pi}{12}$.**
$\cos^2\frac{\pi}{12} = \frac{1+\cos\frac{\pi}{6}}{2}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos^2\frac{\pi}{12} = \frac{1+\frac{\sqrt3}{2}}{2} = \frac{2+\sqrt3}{4}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{2+\sqrt3}{4}\approx\frac{3{,}732}{4}\approx0{,}933$. On peut vérifier que $\cos\frac{\pi}{12}\approx0{,}966$ et $0{,}966^2\approx0{,}933$.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{12}\approx\boxed{0{,}933}$.`,
    r`**Étape 1 — Résoudre l'équation.**
$\cos(2x) = \cos x$ équivaut à $2x \equiv x \pmod{2\pi}$ ou $2x \equiv -x \pmod{2\pi}$, donc $x \equiv 0 \pmod{2\pi}$ ou $x \equiv \frac{2k\pi}{3} \pmod{2\pi}$.

**Étape 2 — Tester les propositions.**
$0$ convient : $\cos 0 = \cos 0$. $\frac{2\pi}{3}$ convient : $\cos\frac{4\pi}{3} = -\frac12 = \cos\frac{2\pi}{3}$. $\frac{4\pi}{3}$ convient : $\cos\frac{8\pi}{3} = \cos\frac{2\pi}{3} = -\frac12 = \cos\frac{4\pi}{3}$.

**Étape 3 — Éliminer D.**
Pour $x = \frac{\pi}{2}$ : $\cos(2x) = \cos\pi = -1$ alors que $\cos\frac{\pi}{2} = 0$. Donc $\frac{\pi}{2}$ n'est pas solution.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $0$ », B : « $\frac{2\pi}{3}$ » et C : « $\frac{4\pi}{3}$ ».`,
    r`**Étape 1 — Linéariser $\sin^2\frac{\pi}{12}$.**
$\sin^2\frac{\pi}{12} = \frac{1-\cos\frac{\pi}{6}}{2}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\sin^2\frac{\pi}{12} = \frac{1-\frac{\sqrt3}{2}}{2} = \frac{2-\sqrt3}{4}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{2-\sqrt3}{4}\approx\frac{0{,}268}{4}\approx0{,}067$. On peut vérifier que $\cos^2\frac{\pi}{12} + \sin^2\frac{\pi}{12} = \frac{2+\sqrt3}{4} + \frac{2-\sqrt3}{4} = 1$.

> **Conclusion.** On obtient $\sin^2\frac{\pi}{12}\approx\boxed{0{,}067}$.`,
    r`**Étape 1 — Résoudre l'équation.**
$\cos(2x) = \cos x$ équivaut à $2x \equiv x \pmod{2\pi}$ ou $2x \equiv -x \pmod{2\pi}$, donc $x \equiv 0 \pmod{2\pi}$ ou $3x \equiv 0 \pmod{2\pi}$.

**Étape 2 — Trouver les solutions positives.**
La seconde condition donne $x = \frac{2k\pi}{3}$ avec $k\in\mathbb{Z}$. Pour $k = 1$, on obtient $x = \frac{2\pi}{3}$, qui est la plus petite solution strictement positive.

**Étape 3 — Vérifier.**
$\cos\left(2\times\frac{2\pi}{3}\right) = \cos\frac{4\pi}{3} = -\frac12$ et $\cos\frac{2\pi}{3} = -\frac12$. La réponse est « 2pi/3 ».

> **Conclusion.** La réponse est « 2pi/3 ».`,
    r`**Étape 1 — Reconnaître $\cos(2\theta)$.**
Pour tout réel $\theta$, $\cos(2\theta) = \cos^2\theta - \sin^2\theta$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B, $1$, est la valeur de $\cos^2\theta + \sin^2\theta$. La proposition C, $\sin(2\theta)$, vaut $2\sin\theta\cos\theta$. La proposition D est l'opposé de $\cos(2\theta)$.

**Étape 3 — Vérifier.**
Pour $\theta = 0$ : $\cos^2 0 - \sin^2 0 = 1$ et $\cos 0 = 1$. Pour $\theta = \frac{\pi}{2}$ : $\cos^2\frac{\pi}{2} - \sin^2\frac{\pi}{2} = -1$ et $\cos\pi = -1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(2\theta)$ ».`,
    r`**Étape 1 — Reconnaître $\cos(2a)$.**
$\cos^2 a - \sin^2 a = \cos(2a)$. Ici $a = \frac{\pi}{12}$.

**Étape 2 — Calculer.**
$\cos^2\frac{\pi}{12} - \sin^2\frac{\pi}{12} = \cos\left(2\times\frac{\pi}{12}\right) = \cos\frac{\pi}{6} = \frac{\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3}{2}\approx0{,}866$. On peut aussi utiliser les valeurs exactes : $\cos^2\frac{\pi}{12} = \frac{2+\sqrt3}{4}$ et $\sin^2\frac{\pi}{12} = \frac{2-\sqrt3}{4}$, dont la différence vaut $\frac{2\sqrt3}{4} = \frac{\sqrt3}{2}$.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{12} - \sin^2\frac{\pi}{12}\approx\boxed{0{,}866}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^2\theta = \frac{1+\cos(2\theta)}{2}$ : A est vraie. $\sin^2\theta = \frac{1-\cos(2\theta)}{2}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin\theta\cos\theta = \frac{\sin(2\theta)}{2}$ : C est vraie. La proposition D donne $\frac{1+\cos(2\theta)}{2} = \cos^2\theta$ et non $\sin^2\theta$ : D est fausse, car $\cos^2\theta \ne \sin^2\theta$ en général.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\frac{1+\cos(2\theta)}{2} = \cos^2\theta$ », B : « $\frac{1-\cos(2\theta)}{2} = \sin^2\theta$ » et C : « $\frac{\sin(2\theta)}{2} = \sin\theta\cos\theta$ ».`,
    r`**Étape 1 — Utiliser la formule du double angle.**
$\cos(2a) = 2\cos^2 a - 1$, donc $2\cos^2 a - 1 = \cos(2a)$. En multipliant par $2$ : $4\cos^2 a - 2 = 2\cos(2a)$.

**Étape 2 — Remplacer $a$ par $\frac{\pi}{8}$.**
$4\cos^2\frac{\pi}{8} - 2 = 2\cos\left(2\times\frac{\pi}{8}\right) = 2\cos\frac{\pi}{4} = 2\times\frac{\sqrt2}{2} = \sqrt2$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}414$. On peut vérifier avec $\cos^2\frac{\pi}{8} = \frac{1+\cos\frac{\pi}{4}}{2} = \frac{2+\sqrt2}{4}$, donc $4\cos^2\frac{\pi}{8} - 2 = 2+\sqrt2-2 = \sqrt2$.

> **Conclusion.** On obtient $4\cos^2\frac{\pi}{8} - 2\approx\boxed{1{,}414}$.`,
    r`**Étape 1 — Résoudre l'équation.**
$\cos(2x) = \cos x$ équivaut à $2x \equiv x \pmod{2\pi}$ ou $2x \equiv -x \pmod{2\pi}$, donc $x \equiv 0 \pmod{2\pi}$ ou $x \equiv \frac{2k\pi}{3} \pmod{2\pi}$.

**Étape 2 — Chercher dans $[0\,;\,2\pi[$.**
Les solutions sont $0$, $\frac{2\pi}{3}$ et $\frac{4\pi}{3}$. La plus grande est $\frac{4\pi}{3}$.

**Étape 3 — Vérifier.**
$\cos\left(2\times\frac{4\pi}{3}\right) = \cos\frac{8\pi}{3} = \cos\frac{2\pi}{3} = -\frac12$ et $\cos\frac{4\pi}{3} = -\frac12$. La réponse est « 4pi/3 ».

> **Conclusion.** La réponse est « 4pi/3 ».`,
  ],
  "exp-complexes-geometrie-p2-s6": [
    r`**Étape 1 — Développer $R\cos(\theta-\varphi)$.**
$R\cos(\theta-\varphi) = R(\cos\theta\cos\varphi + \sin\theta\sin\varphi) = R\cos\varphi\cos\theta + R\sin\varphi\sin\theta$.

**Étape 2 — Identifier avec $a\cos\theta + b\sin\theta$.**
Comme $R\cos\varphi = a$ et $R\sin\varphi = b$, on obtient $a\cos\theta + b\sin\theta = R\cos(\theta-\varphi)$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B donnerait $a\cos\theta - b\sin\theta$. Les propositions C et D font intervenir un sinus au lieu d'un cosinus.

> **Conclusion.** La bonne réponse est la proposition A : « $R\cos(\theta-\varphi)$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $a\cos\theta + b\sin\theta$, on pose $R = \sqrt{a^2+b^2}$.

**Étape 2 — Calculer.**
Ici $a = 3$ et $b = 4$, donc $R = \sqrt{3^2+4^2} = \sqrt{9+16} = \sqrt{25} = 5$.

**Étape 3 — Interpréter.**
On peut alors écrire $3\cos\theta + 4\sin\theta = 5\cos(\theta-\varphi)$ avec $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$. Le maximum de l'expression vaut $5$.

> **Conclusion.** On obtient $R = \boxed{5}$.`,
    r`**Étape 1 — Calculer $R$.**
Ici $a = 1$ et $b = 1$, donc $R = \sqrt{1^2+1^2} = \sqrt2$.

**Étape 2 — Trouver $\varphi$.**
On cherche $\varphi$ tel que $\cos\varphi = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ et $\sin\varphi = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$. On peut choisir $\varphi = \frac{\pi}{4}$.

**Étape 3 — Conclure.**
Ainsi $\cos\theta + \sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Par définition de la réduction, $R = \sqrt{a^2+b^2}$ : A est vraie. On choisit $\varphi$ tel que $\cos\varphi = \frac{a}{R}$ : B est vraie, et $\sin\varphi = \frac{b}{R}$ : C est vraie.

**Étape 2 — Éliminer D.**
La proposition D écrit $R = a^2+b^2$ au lieu de $\sqrt{a^2+b^2}$. Par exemple, pour $a = 3$ et $b = 4$, on a $R = 5$ alors que $a^2+b^2 = 25$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $R = \sqrt{a^2+b^2}$ », B : « $\cos\varphi = \frac{a}{R}$ » et C : « $\sin\varphi = \frac{b}{R}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
$R = \sqrt{a^2+b^2}$ avec $a = 1$ et $b = \sqrt3$.

**Étape 2 — Calculer.**
$R = \sqrt{1^2+(\sqrt3)^2} = \sqrt{1+3} = \sqrt4 = 2$.

**Étape 3 — Interpréter.**
On peut écrire $\cos\theta + \sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$, car $\cos\frac{\pi}{3} = \frac12 = \frac{a}{R}$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2} = \frac{b}{R}$.

> **Conclusion.** On obtient $R = \boxed{2}$.`,
    r`**Étape 1 — Calculer $R$.**
Ici $a = \sqrt3$ et $b = 1$, donc $R = \sqrt{(\sqrt3)^2+1^2} = \sqrt{3+1} = 2$.

**Étape 2 — Trouver $\varphi$.**
On cherche $\varphi$ tel que $\cos\varphi = \frac{\sqrt3}{2}$ et $\sin\varphi = \frac12$. On peut choisir $\varphi = \frac{\pi}{6}$.

**Étape 3 — Conclure.**
Ainsi $\sqrt3\cos\theta + \sin\theta = 2\cos\left(\theta-\frac{\pi}{6}\right)$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2\cos\left(\theta-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Appliquer la formule.**
$R = \sqrt{a^2+b^2}$ avec $a = 2$ et $b = -2$.

**Étape 2 — Calculer.**
$R = \sqrt{2^2+(-2)^2} = \sqrt{4+4} = \sqrt8 = 2\sqrt2$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}4142$, donc $R = 2\sqrt2\approx2{,}828$. On peut écrire $2\cos\theta - 2\sin\theta = 2\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$, car $\cos\left(-\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$ et $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$.

> **Conclusion.** On obtient $R\approx\boxed{2{,}828}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$ : A est correcte. $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$ : B est correcte. $\sqrt3\cos\theta+\sin\theta = 2\cos\left(\theta-\frac{\pi}{6}\right)$ : C est correcte.

**Étape 2 — Éliminer D.**
$\cos\theta-\sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$ et non $\sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$, qui vaut $\cos\theta+\sin\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$ », B : « $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$ » et C : « $\sqrt3\cos\theta+\sin\theta = 2\cos\left(\theta-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Réduire l'expression.**
Ici $a = 5$ et $b = -12$, donc $R = \sqrt{5^2+(-12)^2} = \sqrt{25+144} = \sqrt{169} = 13$. On peut écrire $5\cos\theta - 12\sin\theta = 13\cos(\theta-\varphi)$ pour un certain $\varphi$.

**Étape 2 — Lire le maximum.**
Comme $\cos(\theta-\varphi)\le1$ pour tout réel $\theta$, on a $5\cos\theta - 12\sin\theta\le13$, avec égalité lorsque $\theta\equiv\varphi\pmod{2\pi}$.

**Étape 3 — Conclure.**
La valeur maximale est donc $13$.

> **Conclusion.** Le maximum vaut $\boxed{13}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\cos\theta + \sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$.

**Étape 2 — Comparer au maximum.**
L'équation devient $\sqrt2\cos\left(\theta-\frac{\pi}{4}\right) = 2$, soit $\cos\left(\theta-\frac{\pi}{4}\right) = \frac{2}{\sqrt2} = \sqrt2$. Or $\sqrt2 > 1$ et un cosinus est toujours compris entre $-1$ et $1$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution réelle. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\sin\theta + \cos\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$.

**Étape 2 — Résoudre.**
L'équation devient $\cos\left(\theta-\frac{\pi}{4}\right) = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$, donc $\theta-\frac{\pi}{4} \equiv \frac{\pi}{4}$ ou $\theta-\frac{\pi}{4} \equiv -\frac{\pi}{4} \pmod{2\pi}$. Ainsi $\theta \equiv \frac{\pi}{2}$ ou $\theta \equiv 0 \pmod{2\pi}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie la solution $0$. La proposition B oublie la solution $\frac{\pi}{2}$. La proposition C donne $\frac{\pi}{4}$, qui ne convient pas : $\sin\frac{\pi}{4}+\cos\frac{\pi}{4} = \sqrt2\ne1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta \equiv 0$ ou $\frac{\pi}{2} \pmod{2\pi}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
$R = \sqrt{a^2+b^2}$ avec $a = 1$ et $b = -1$.

**Étape 2 — Calculer.**
$R = \sqrt{1^2+(-1)^2} = \sqrt{1+1} = \sqrt2$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}414$. On peut écrire $\cos\theta - \sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$, car $\cos\frac{\pi}{4} = \frac{\sqrt2}{2} = \frac{a}{R}$ et $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt2}{2} = \frac{b}{R}$.

> **Conclusion.** On obtient $R\approx\boxed{1{,}414}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
Pour chaque équation, $\cos\theta + \sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$, qui décrit l'intervalle $[-\sqrt2\,;\,\sqrt2]$.

**Étape 2 — Étudier chaque équation.**
$\cos\theta+\sin\theta = 1$ : comme $1\in[-\sqrt2\,;\,\sqrt2]$, il y a des solutions ($\theta\equiv0$ ou $\frac{\pi}{2}$). $\cos\theta+\sin\theta = \sqrt2$ : $\sqrt2$ est le maximum, atteint pour $\theta\equiv\frac{\pi}{4}$. $\cos\theta+\sin\theta = 0$ : $0\in[-\sqrt2\,;\,\sqrt2]$, solutions $\theta\equiv-\frac{\pi}{4}$ ou $\frac{3\pi}{4}$.

**Étape 3 — Éliminer D.**
$\cos\theta+\sin\theta = 2$ est impossible car $2 > \sqrt2$ : D n'a pas de solution.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\theta + \sin\theta = 1$ », B : « $\cos\theta + \sin\theta = \sqrt2$ » et C : « $\cos\theta + \sin\theta = 0$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\cos\theta - \sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$.

**Étape 2 — Résoudre.**
$\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$ équivaut à $\cos\left(\theta+\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$, donc $\theta+\frac{\pi}{4} \equiv \frac{\pi}{4}$ ou $\theta+\frac{\pi}{4} \equiv -\frac{\pi}{4} \pmod{2\pi}$. Ainsi $\theta \equiv 0$ ou $\theta \equiv -\frac{\pi}{2} \equiv \frac{3\pi}{2} \pmod{2\pi}$.

**Étape 3 — Calculer la somme.**
Dans $[0\,;\,2\pi[$, les solutions sont $0$ et $\frac{3\pi}{2}$. Leur somme vaut $\frac{3\pi}{2}\approx4{,}712$.

> **Conclusion.** La somme des solutions vaut environ $\boxed{4{,}712}$.`,
    r`**Étape 1 — Calculer chaque terme.**
$\sin\frac{\pi}{2} = 1$ et $\cos\frac{\pi}{2} = 0$.

**Étape 2 — Additionner.**
$\sin\frac{\pi}{2} + \cos\frac{\pi}{2} = 1 + 0 = 1$.

**Étape 3 — Conclure.**
L'égalité $\sin\theta + \cos\theta = 1$ est bien vérifiée pour $\theta = \frac{\pi}{2}$. On peut aussi retrouver ce résultat par la réduction : $\sin\theta+\cos\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$, et pour $\theta = \frac{\pi}{2}$, $\sqrt2\cos\frac{\pi}{4} = \sqrt2\times\frac{\sqrt2}{2} = 1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $R$.**
Ici $a = 1$ et $b = -1$, donc $R = \sqrt{1^2+(-1)^2} = \sqrt2$.

**Étape 2 — Trouver $\varphi$.**
On cherche $\varphi$ tel que $\cos\varphi = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ et $\sin\varphi = -\frac{1}{\sqrt2} = -\frac{\sqrt2}{2}$. On peut choisir $\varphi = -\frac{\pi}{4}$.

**Étape 3 — Conclure.**
Ainsi $\cos\theta - \sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Réduire l'expression.**
$\cos\theta + \sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\cos\frac{\pi}{4} + \sqrt3\sin\frac{\pi}{4} = \frac{\sqrt2}{2} + \sqrt3\times\frac{\sqrt2}{2} = \frac{\sqrt2+\sqrt6}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}414$ et $\sqrt6\approx2{,}449$, donc $\frac{\sqrt2+\sqrt6}{2}\approx\frac{3{,}863}{2}\approx1{,}932$. On peut vérifier avec la forme réduite : $2\cos\left(\frac{\pi}{4}-\frac{\pi}{3}\right) = 2\cos\left(-\frac{\pi}{12}\right) = 2\cos\frac{\pi}{12}\approx2\times0{,}966\approx1{,}932$.

> **Conclusion.** On obtient $\cos\frac{\pi}{4} + \sqrt3\sin\frac{\pi}{4}\approx\boxed{1{,}932}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $a,b$ non tous nuls, $a\cos\theta+b\sin\theta = R\cos(\theta-\varphi)$ avec $R = \sqrt{a^2+b^2}$, donc le maximum vaut $R = \sqrt{a^2+b^2}$ : A est vraie. $\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
L'équation $\cos\theta+\sin\theta = 1$ donne $\cos\left(\theta-\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$, donc $\theta\equiv0$ ou $\theta\equiv\frac{\pi}{2} \pmod{2\pi}$ : C est vraie. L'équation $\cos\theta+\sin\theta = 2$ est impossible car $2 > \sqrt2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « pour tous réels $a,b$ non tous nuls, $a\cos\theta+b\sin\theta$ a pour maximum $\sqrt{a^2+b^2}$ », B : « $\cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$ » et C : « l'équation $\cos\theta+\sin\theta = 1$ a pour solutions $0$ et $\frac{\pi}{2}$ modulo $2\pi$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
Ici $R = \sqrt{3^2+4^2} = 5$. On cherche $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$. Alors $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$.

**Étape 2 — Résoudre.**
L'équation devient $5\cos(\theta-\varphi) = 5$, soit $\cos(\theta-\varphi) = 1$, donc $\theta \equiv \varphi \pmod{2\pi}$. Dans $[0\,;\,2\pi[$, l'unique solution est $\theta = \varphi$.

**Étape 3 — Donner la valeur décimale.**
$\varphi = \arctan\frac43\approx0{,}927$ radian. On peut vérifier : $3\cos(0{,}927)+4\sin(0{,}927)\approx3\times0{,}6+4\times0{,}8 = 1{,}8+3{,}2 = 5$.

> **Conclusion.** La solution vaut environ $\boxed{0{,}927}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\cos\theta + \sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
L'équation devient $2\cos\left(\theta-\frac{\pi}{3}\right) = 2$, soit $\cos\left(\theta-\frac{\pi}{3}\right) = 1$, donc $\theta-\frac{\pi}{3} \equiv 0 \pmod{2\pi}$, c'est-à-dire $\theta \equiv \frac{\pi}{3} \pmod{2\pi}$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{3} + \sqrt3\sin\frac{\pi}{3} = \frac12 + \sqrt3\times\frac{\sqrt3}{2} = \frac12 + \frac32 = 2$. La réponse est « pi/3 ».

> **Conclusion.** La réponse est « pi/3 ».`,
  ],
  "exp-complexes-geometrie-p3-s0": [
    r`**Étape 1 — Énoncer la formule de Moivre.**
Pour tout réel $\theta$ et tout entier $n\in\mathbb{N}$, $(\cos\theta+i\sin\theta)^n = \cos(n\theta)+i\sin(n\theta)$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B élève séparément $\cos\theta$ et $\sin\theta$ à la puissance $n$, ce qui est faux dès que $n\ge2$. La proposition C change le signe de la partie imaginaire. La proposition D multiplie par $n$.

**Étape 3 — Vérifier pour $n = 2$.**
$(\cos\theta+i\sin\theta)^2 = \cos^2\theta-\sin^2\theta+2i\sin\theta\cos\theta = \cos(2\theta)+i\sin(2\theta)$, ce qui correspond bien à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(n\theta)+i\sin(n\theta)$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = \cos\left(6\times\frac{\pi}{6}\right)+i\sin\left(6\times\frac{\pi}{6}\right) = \cos\pi+i\sin\pi$.

**Étape 2 — Calculer.**
$\cos\pi = -1$ et $\sin\pi = 0$, donc $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = -1$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{6}+i\sin\frac{\pi}{6} = e^{i\pi/6}$, donc la puissance sixième vaut $e^{i\pi} = -1$. Le résultat est confirmé.

> **Conclusion.** On obtient $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = \boxed{-1}$.`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
Pour $n = 2$ : $(\cos\theta+i\sin\theta)^2 = \cos(2\theta)+i\sin(2\theta)$. C'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est $\cos(2\theta)-i\sin(2\theta) = e^{-2i\theta}$. La proposition B est $\cos^2\theta+i\sin^2\theta$, qui n'est pas $\cos(2\theta)+i\sin(2\theta)$ : la partie réelle de $(\cos\theta+i\sin\theta)^2$ est $\cos^2\theta-\sin^2\theta$. La proposition D multiplie par $2$.

**Étape 3 — Vérifier pour $\theta = \frac{\pi}{4}$.**
$(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4})^2 = \left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)^2 = i$ et $\cos\frac{\pi}{2}+i\sin\frac{\pi}{2} = i$.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(2\theta)+i\sin(2\theta)$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
La formule de Moivre donne $(\cos\theta+i\sin\theta)^n = \cos(n\theta)+i\sin(n\theta)$ : A est vraie. Comme $\cos\theta+i\sin\theta = e^{i\theta}$, on a $(\cos\theta+i\sin\theta)^n = (e^{i\theta})^n = e^{in\theta}$ : B est vraie. Enfin $\cos(n\theta)+i\sin(n\theta) = e^{in\theta} = (e^{i\theta})^n$ : C est vraie.

**Étape 2 — Éliminer D.**
La proposition D élève $\cos\theta$ et $\sin\theta$ séparément à la puissance $n$. Pour $\theta = \frac{\pi}{4}$ et $n = 2$, $(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4})^2 = i$ alors que $\cos^2\frac{\pi}{4}+i\sin^2\frac{\pi}{4} = \frac12+\frac{i}{2}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\cos\theta+i\sin\theta)^n = \cos(n\theta)+i\sin(n\theta)$ », B : « $(\cos\theta+i\sin\theta)^n = e^{in\theta}$ » et C : « $\cos(n\theta)+i\sin(n\theta) = (e^{i\theta})^n$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^6 = \cos\left(6\times\frac{\pi}{12}\right)+i\sin\left(6\times\frac{\pi}{12}\right) = \cos\frac{\pi}{2}+i\sin\frac{\pi}{2}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{2} = 0$ et $\sin\frac{\pi}{2} = 1$, donc la puissance vaut $i$ et sa partie réelle vaut $0$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{12}+i\sin\frac{\pi}{12} = e^{i\pi/12}$, donc la puissance sixième vaut $e^{i\pi/2} = i$. Le résultat est confirmé.

> **Conclusion.** La partie réelle vaut $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4 = \cos\left(4\times\frac{\pi}{12}\right)+i\sin\left(4\times\frac{\pi}{12}\right) = \cos\frac{\pi}{3}+i\sin\frac{\pi}{3}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc le résultat est $\frac12+i\frac{\sqrt3}{2}$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est le conjugué. La proposition C est $e^{i\pi/6}$. La proposition D est $e^{2i\pi/3}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12 + i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4 = \cos\left(4\times\frac{\pi}{12}\right)+i\sin\left(4\times\frac{\pi}{12}\right) = \cos\frac{\pi}{3}+i\sin\frac{\pi}{3}$.

**Étape 2 — Lire la partie réelle.**
La partie réelle vaut $\cos\frac{\pi}{3} = \frac12 = 0{,}5$.

**Étape 3 — Vérifier.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc la puissance vaut $\frac12+i\frac{\sqrt3}{2}$, dont la partie réelle est bien $0{,}5$.

> **Conclusion.** La partie réelle vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = \cos\pi+i\sin\pi = -1$ : A est vraie. $\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^4 = \cos\pi+i\sin\pi = -1$ : B est vraie. $\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^3 = \cos\pi+i\sin\pi = -1$ : C est vraie.

**Étape 2 — Éliminer D.**
$\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)^2 = \cos\pi+i\sin\pi = -1$ et non $1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = -1$ », B : « $\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^4 = -1$ » et C : « $\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^3 = -1$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = \cos\left(10\times\frac{\pi}{5}\right)+i\sin\left(10\times\frac{\pi}{5}\right) = \cos(2\pi)+i\sin(2\pi)$.

**Étape 2 — Calculer.**
$\cos(2\pi) = 1$ et $\sin(2\pi) = 0$, donc la puissance vaut $1$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{5}+i\sin\frac{\pi}{5} = e^{i\pi/5}$, donc la puissance dixième vaut $e^{2i\pi} = 1$. Le résultat est confirmé.

> **Conclusion.** On obtient $\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = \boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule de Moivre pour $n = 0$.**
$(\cos\theta+i\sin\theta)^0 = \cos(0\times\theta)+i\sin(0\times\theta) = \cos 0+i\sin 0$.

**Étape 2 — Calculer.**
$\cos 0 = 1$ et $\sin 0 = 0$, donc $(\cos\theta+i\sin\theta)^0 = 1$ pour tout réel $\theta$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $\theta$. On peut aussi l'écrire avec les exponentielles : $(\cos\theta+i\sin\theta)^0 = (e^{i\theta})^0 = e^{i0} = 1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^2 = \cos\left(2\times\frac{\pi}{8}\right)+i\sin\left(2\times\frac{\pi}{8}\right) = \cos\frac{\pi}{4}+i\sin\frac{\pi}{4}$.

**Étape 2 — Calculer.**
$\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc le résultat est $\frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est le conjugué. La proposition B est $1+i$, de module $\sqrt2$. La proposition C est $e^{i\pi/3}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{15}+i\sin\frac{\pi}{15}\right)^{10} = \cos\left(10\times\frac{\pi}{15}\right)+i\sin\left(10\times\frac{\pi}{15}\right) = \cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}$.

**Étape 2 — Lire la partie réelle.**
La partie réelle vaut $\cos\frac{2\pi}{3} = -\frac12 = -0{,}5$.

**Étape 3 — Vérifier.**
$\sin\frac{2\pi}{3} = \frac{\sqrt3}{2}$, donc la puissance vaut $-\frac12+i\frac{\sqrt3}{2}$, dont la partie réelle est bien $-0{,}5$.

> **Conclusion.** La partie réelle vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
$\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^2 = \cos\frac{\pi}{4}+i\sin\frac{\pi}{4} = \frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$ : A est vraie. $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^3 = \cos\frac{\pi}{2}+i\sin\frac{\pi}{2} = i$ : B est vraie. $\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^2 = \cos\frac{\pi}{2}+i\sin\frac{\pi}{2} = i$ : C est vraie.

**Étape 2 — Éliminer D.**
$\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^2 = \cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3} = -\frac12+\frac{\sqrt3}{2}i$ et non $\frac12+\frac{\sqrt3}{2}i$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^2 = \frac{\sqrt2}{2}+\frac{\sqrt2}{2}i$ », B : « $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^3 = i$ » et C : « $\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^2 = i$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{8}+i\sin\frac{\pi}{8}\right)^6 = \cos\left(6\times\frac{\pi}{8}\right)+i\sin\left(6\times\frac{\pi}{8}\right) = \cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}$.

**Étape 2 — Lire la partie imaginaire.**
La partie imaginaire vaut $\sin\frac{3\pi}{4} = \frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt2}{2}\approx0{,}7071$. On peut vérifier que la puissance vaut $-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}$, de module $1$.

> **Conclusion.** La partie imaginaire vaut environ $\boxed{0{,}7071}$.`,
    r`**Étape 1 — Énoncer la formule de Moivre.**
$(\cos\theta+i\sin\theta)^2 = \cos(2\theta)+i\sin(2\theta)$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée $(\cos\theta+i\sin\theta)^2 = \cos^2\theta+i\sin^2\theta$ est fausse en général. Pour $\theta = \frac{\pi}{4}$, le membre de gauche vaut $i$ alors que le membre de droite vaut $\frac12+\frac{i}{2}$.

**Étape 3 — Conclure.**
La partie réelle de $(\cos\theta+i\sin\theta)^2$ est $\cos^2\theta-\sin^2\theta = \cos(2\theta)$ et non $\cos^2\theta$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = \cos(2\pi)+i\sin(2\pi)$.

**Étape 2 — Calculer.**
$\cos(2\pi) = 1$ et $\sin(2\pi) = 0$, donc la puissance vaut $1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$-1$ correspondrait à un argument $\pi$, $i$ à un argument $\frac{\pi}{2}$ et $-i$ à un argument $-\frac{\pi}{2}$. Ici l'argument est $2\pi\equiv0\pmod{2\pi}$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{9}+i\sin\frac{\pi}{9}\right)^6 = \cos\left(6\times\frac{\pi}{9}\right)+i\sin\left(6\times\frac{\pi}{9}\right) = \cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}$.

**Étape 2 — Lire la partie imaginaire.**
La partie imaginaire vaut $\sin\frac{2\pi}{3} = \frac{\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3}{2}\approx0{,}866$. On peut vérifier que la puissance vaut $-\frac12+i\frac{\sqrt3}{2}$, de module $1$.

> **Conclusion.** La partie imaginaire vaut environ $\boxed{0{,}866}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = \cos(2\pi)+i\sin(2\pi) = 1$ : A est vraie. $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = \cos\pi+i\sin\pi = -1$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^8 = \cos(2\pi)+i\sin(2\pi) = 1$ : C est vraie. $\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)^6 = \cos(2\pi)+i\sin(2\pi) = 1$ et non $-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\left(\cos\frac{\pi}{5}+i\sin\frac{\pi}{5}\right)^{10} = 1$ », B : « $\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^6 = -1$ » et C : « $\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)^8 = 1$ ».`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{20}+i\sin\frac{\pi}{20}\right)^{15} = \cos\left(15\times\frac{\pi}{20}\right)+i\sin\left(15\times\frac{\pi}{20}\right) = \cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}$.

**Étape 2 — Lire la partie réelle.**
La partie réelle vaut $\cos\frac{3\pi}{4} = -\frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$-\frac{\sqrt2}{2}\approx-0{,}7071$. On peut vérifier que la puissance vaut $-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}$, de module $1$.

> **Conclusion.** La partie réelle vaut environ $\boxed{-0{,}7071}$.`,
    r`**Étape 1 — Appliquer la formule de Moivre.**
$\left(\cos\frac{\pi}{7}+i\sin\frac{\pi}{7}\right)^7 = \cos\left(7\times\frac{\pi}{7}\right)+i\sin\left(7\times\frac{\pi}{7}\right) = \cos\pi+i\sin\pi$.

**Étape 2 — Calculer.**
$\cos\pi = -1$ et $\sin\pi = 0$, donc la valeur est $-1$.

**Étape 3 — Vérifier.**
$\cos\frac{\pi}{7}+i\sin\frac{\pi}{7} = e^{i\pi/7}$, donc la puissance septième vaut $e^{i\pi} = -1$. La réponse est « -1 ».

> **Conclusion.** La réponse est « -1 ».`,
  ],
  "exp-complexes-geometrie-p3-s1": [
    r`**Étape 1 — Développer $(\cos\theta+i\sin\theta)^3$.**
$(\cos\theta+i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$.

**Étape 2 — Identifier la partie réelle.**
Par la formule de Moivre, la partie réelle vaut $\cos(3\theta) = \cos^3\theta - 3\cos\theta\sin^2\theta$. En remplaçant $\sin^2\theta$ par $1-\cos^2\theta$ : $\cos(3\theta) = \cos^3\theta - 3\cos\theta + 3\cos^3\theta = 4\cos^3\theta - 3\cos\theta$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est l'opposé de A. Les propositions C et D ne correspondent à aucune formule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $4\cos^3\theta - 3\cos\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.**
$\sin\frac{\pi}{6} = \frac12$, donc $\sin\left(3\times\frac{\pi}{6}\right) = 3\times\frac12 - 4\times\left(\frac12\right)^3 = \frac32 - \frac12 = 1$.

**Étape 3 — Vérifier.**
$3\times\frac{\pi}{6} = \frac{\pi}{2}$ et $\sin\frac{\pi}{2} = 1$. Le résultat est confirmé.

> **Conclusion.** On obtient $\sin(3\theta) = \boxed{1}$.`,
    r`**Étape 1 — Développer $(\cos\theta+i\sin\theta)^3$.**
$(\cos\theta+i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$.

**Étape 2 — Identifier la partie imaginaire.**
Par la formule de Moivre, $\sin(3\theta) = 3\cos^2\theta\sin\theta - \sin^3\theta$. En remplaçant $\cos^2\theta$ par $1-\sin^2\theta$ : $\sin(3\theta) = 3\sin\theta - 3\sin^3\theta - \sin^3\theta = 3\sin\theta - 4\sin^3\theta$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A a un signe $+$ devant $4\sin^3\theta$. La proposition B est l'opposé de C. La proposition D échange les coefficients.

> **Conclusion.** La bonne réponse est la proposition C : « $3\sin\theta - 4\sin^3\theta$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En développant $(\cos\theta+i\sin\theta)^3$ et en identifiant parties réelle et imaginaire, on obtient $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ : A est vraie, et $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En développant $(\cos\theta+i\sin\theta)^2$, on obtient $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ : C est vraie. La proposition D a un signe $+$ devant $4\sin^3\theta$ : elle est fausse, car $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ », B : « $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$ » et C : « $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 2 — Remplacer $\cos\theta$ par $\frac12$.**
$\cos(3\theta) = 4\times\left(\frac12\right)^3 - 3\times\frac12 = 4\times\frac18 - \frac32 = \frac12 - \frac32 = -1$.

**Étape 3 — Vérifier.**
Si $\cos\theta = \frac12$ avec $\theta\in[0\,;\,\pi]$, alors $\theta = \frac{\pi}{3}$ et $3\theta = \pi$, donc $\cos(3\theta) = \cos\pi = -1$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos(3\theta) = \boxed{-1}$.`,
    r`**Étape 1 — Développer $(\cos\theta+i\sin\theta)^3$.**
$(\cos\theta+i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$.

**Étape 2 — Identifier la partie imaginaire.**
$\sin(3\theta) = 3\cos^2\theta\sin\theta - \sin^3\theta$. En utilisant $\cos^2\theta = 1-\sin^2\theta$, on obtient $\sin(3\theta) = 3\sin\theta - 3\sin^3\theta - \sin^3\theta = 3\sin\theta - 4\sin^3\theta$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est l'opposé de B. La proposition C a un signe $+$ devant $4\sin^3\theta$. La proposition D ne correspond à aucune formule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $3\sin\theta - 4\sin^3\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin\left(3\times\frac{\pi}{4}\right) = 3\times\frac{\sqrt2}{2} - 4\times\left(\frac{\sqrt2}{2}\right)^3 = \frac{3\sqrt2}{2} - 4\times\frac{2\sqrt2}{8} = \frac{3\sqrt2}{2} - \sqrt2 = \frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt2}{2}\approx0{,}7071$. On peut vérifier directement : $3\times\frac{\pi}{4} = \frac{3\pi}{4}$ et $\sin\frac{3\pi}{4} = \frac{\sqrt2}{2}$.

> **Conclusion.** On obtient $\sin(3\theta)\approx\boxed{0{,}7071}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ : A est vraie. $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\cos(2\theta) = 2\cos^2\theta - 1$ : C est vraie. La proposition D est l'opposé de A, donc fausse : $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ et non $3\cos\theta - 4\cos^3\theta$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ », B : « $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$ » et C : « $\cos(2\theta) = 2\cos^2\theta - 1$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\cos\left(3\times\frac{\pi}{4}\right) = 4\times\left(\frac{\sqrt2}{2}\right)^3 - 3\times\frac{\sqrt2}{2} = 4\times\frac{2\sqrt2}{8} - \frac{3\sqrt2}{2} = \sqrt2 - \frac{3\sqrt2}{2} = -\frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$-\frac{\sqrt2}{2}\approx-0{,}7071$. On peut vérifier directement : $3\times\frac{\pi}{4} = \frac{3\pi}{4}$ et $\cos\frac{3\pi}{4} = -\frac{\sqrt2}{2}$.

> **Conclusion.** On obtient $\cos(3\theta)\approx\boxed{-0{,}7071}$.`,
    r`**Étape 1 — Développer $(\cos\theta+i\sin\theta)^3$.**
$(\cos\theta+i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$.

**Étape 2 — Identifier la partie réelle.**
Par la formule de Moivre, $\cos(3\theta) = \cos^3\theta - 3\cos\theta\sin^2\theta$. En remplaçant $\sin^2\theta$ par $1-\cos^2\theta$, on obtient $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 3 — Conclure.**
L'égalité est donc vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 2 — Remplacer $\cos\theta$ par $\frac{\sqrt3}{2}$.**
$\cos(3\theta) = 4\times\left(\frac{\sqrt3}{2}\right)^3 - 3\times\frac{\sqrt3}{2} = 4\times\frac{3\sqrt3}{8} - \frac{3\sqrt3}{2} = \frac{3\sqrt3}{2} - \frac{3\sqrt3}{2} = 0$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Si $\cos\theta = \frac{\sqrt3}{2}$ avec $\theta\in[0\,;\,\pi]$, alors $\theta = \frac{\pi}{6}$ et $3\theta = \frac{\pi}{2}$, donc $\cos(3\theta) = 0$. Les autres valeurs proposées ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $\sin\left(3\times\frac{\pi}{3}\right) = 3\times\frac{\sqrt3}{2} - 4\times\left(\frac{\sqrt3}{2}\right)^3 = \frac{3\sqrt3}{2} - 4\times\frac{3\sqrt3}{8} = \frac{3\sqrt3}{2} - \frac{3\sqrt3}{2} = 0$.

**Étape 3 — Vérifier.**
$3\times\frac{\pi}{3} = \pi$ et $\sin\pi = 0$. Le résultat est confirmé.

> **Conclusion.** On obtient $\sin(3\theta) = \boxed{0}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos\left(3\times\frac{\pi}{6}\right) = \cos\frac{\pi}{2} = 0$ : A est vraie. $\sin\left(3\times\frac{\pi}{6}\right) = \sin\frac{\pi}{2} = 1$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\cos\left(3\times\frac{\pi}{4}\right) = \cos\frac{3\pi}{4} = -\frac{\sqrt2}{2}$ : C est vraie. $\sin\left(3\times\frac{\pi}{4}\right) = \sin\frac{3\pi}{4} = \frac{\sqrt2}{2}$ et non $-\frac{\sqrt2}{2}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\left(3\times\frac{\pi}{6}\right) = 0$ », B : « $\sin\left(3\times\frac{\pi}{6}\right) = 1$ » et C : « $\cos\left(3\times\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{8}$.**
On peut calculer directement : $3\times\frac{\pi}{8} = \frac{3\pi}{8}$, donc $\sin(3\theta) = \sin\frac{3\pi}{8}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{3\pi}{8} = \frac{\pi}{2} - \frac{\pi}{8}$, donc $\sin\frac{3\pi}{8} = \cos\frac{\pi}{8}\approx0{,}9239$. On peut vérifier avec la formule : $\sin\frac{\pi}{8}\approx0{,}3827$ et $3\times0{,}3827 - 4\times0{,}3827^3\approx1{,}148 - 0{,}224\approx0{,}924$.

> **Conclusion.** On obtient $\sin(3\theta)\approx\boxed{0{,}9239}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée est l'opposé de la formule correcte : $3\cos\theta - 4\cos^3\theta = -\cos(3\theta)$. Pour $\theta = 0$, le membre de gauche vaut $1$ et le membre de droite vaut $3 - 4 = -1$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse en général. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Remplacer $\sin\theta$ par $\frac12$.**
$\sin(3\theta) = 3\times\frac12 - 4\times\left(\frac12\right)^3 = \frac32 - \frac12 = 1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
Si $\sin\theta = \frac12$ avec $\theta\in[0\,;\,\pi]$, alors $\theta = \frac{\pi}{6}$ ou $\theta = \frac{5\pi}{6}$. Pour $\theta = \frac{\pi}{6}$, $3\theta = \frac{\pi}{2}$ et $\sin(3\theta) = 1$. Pour $\theta = \frac{5\pi}{6}$, $3\theta = \frac{5\pi}{2}$ et $\sin(3\theta) = 1$ aussi. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{8}$.**
On peut calculer directement : $3\times\frac{\pi}{8} = \frac{3\pi}{8}$, donc $\cos(3\theta) = \cos\frac{3\pi}{8}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{3\pi}{8} = \frac{\pi}{2} - \frac{\pi}{8}$, donc $\cos\frac{3\pi}{8} = \sin\frac{\pi}{8}\approx0{,}3827$. On peut vérifier avec la formule : $\cos\frac{\pi}{8}\approx0{,}9239$ et $4\times0{,}9239^3 - 3\times0{,}9239\approx3{,}154 - 2{,}772\approx0{,}382$.

> **Conclusion.** On obtient $\cos(3\theta)\approx\boxed{0{,}3827}$.`,
    r`**Étape 1 — Vérifier A et B.**
En développant $(\cos\theta+i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$, la partie réelle est $\cos^3\theta - 3\cos\theta\sin^2\theta$ : A est vraie. La partie imaginaire est $3\cos^2\theta\sin\theta - \sin^3\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En remplaçant $\sin^2\theta$ par $1-\cos^2\theta$ dans A, on obtient $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ : C est vraie. La proposition D a un signe $+$ devant $4\sin^3\theta$ : elle est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(3\theta) = \cos^3\theta - 3\cos\theta\sin^2\theta$ », B : « $\sin(3\theta) = 3\cos^2\theta\sin\theta - \sin^3\theta$ » et C : « $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ ».`,
    r`**Étape 1 — Appliquer la formule du triple angle.**
$\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

**Étape 2 — Calculer directement.**
$3\times\frac{\pi}{18} = \frac{\pi}{6}$, donc $\sin(3\theta) = \sin\frac{\pi}{6} = \frac12 = 0{,}5$.

**Étape 3 — Vérifier avec la formule.**
$\sin\frac{\pi}{18}\approx0{,}1736$, donc $3\times0{,}1736 - 4\times0{,}1736^3\approx0{,}5209 - 0{,}0209 = 0{,}5$. Le résultat est confirmé.

> **Conclusion.** On obtient $\sin(3\theta) = \boxed{0{,}5}$.`,
    r`**Étape 1 — Résoudre $\cos(3\theta) = 0$.**
$\cos(3\theta) = 0$ équivaut à $3\theta \equiv \frac{\pi}{2} \pmod{\pi}$, c'est-à-dire $\theta \equiv \frac{\pi}{6} \pmod{\frac{\pi}{3}}$.

**Étape 2 — Chercher le plus petit $\theta > 0$.**
Les solutions positives sont $\frac{\pi}{6}$, $\frac{\pi}{2}$, $\frac{5\pi}{6}$, etc. La plus petite est $\frac{\pi}{6}$.

**Étape 3 — Vérifier.**
$3\times\frac{\pi}{6} = \frac{\pi}{2}$ et $\cos\frac{\pi}{2} = 0$. La réponse est « pi/6 ».

> **Conclusion.** La réponse est « pi/6 ».`,
  ],
  "exp-complexes-geometrie-p3-s2": [
    r`**Étape 1 — Additionner $e^{i\theta}$ et $e^{-i\theta}$.**
$e^{i\theta}+e^{-i\theta} = (\cos\theta+i\sin\theta)+(\cos\theta-i\sin\theta) = 2\cos\theta$.

**Étape 2 — Diviser par $2$.**
On obtient $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est $\frac{e^{i\theta}-e^{-i\theta}}{2} = i\sin\theta$. La proposition C est $\sin\theta$. La proposition D est $i\cos\theta$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{e^{i\theta}+e^{-i\theta}}{2}$ ».`,
    r`**Étape 1 — Reconnaître la somme d'exponentielles conjuguées.**
Pour tout réel $\theta$, $e^{i\theta}+e^{-i\theta} = 2\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$e^{i\pi/3}+e^{-i\pi/3} = 2\cos\frac{\pi}{3} = 2\times\frac12 = 1$.

**Étape 3 — Vérifier.**
$e^{i\pi/3} = \frac12+i\frac{\sqrt3}{2}$ et $e^{-i\pi/3} = \frac12-i\frac{\sqrt3}{2}$ ; la somme vaut bien $\frac12+\frac12 = 1$.

> **Conclusion.** On obtient $e^{i\pi/3}+e^{-i\pi/3} = \boxed{1}$.`,
    r`**Étape 1 — Soustraire $e^{i\theta}$ et $e^{-i\theta}$.**
$e^{i\theta}-e^{-i\theta} = (\cos\theta+i\sin\theta)-(\cos\theta-i\sin\theta) = 2i\sin\theta$.

**Étape 2 — Diviser par $2i$.**
On obtient $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $\cos\theta$. La proposition B est $\frac{e^{i\theta}+e^{-i\theta}}{2i} = -i\cos\theta$. La proposition D est $i\sin\theta$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{e^{i\theta}-e^{-i\theta}}{2i}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$e^{i\theta}+e^{-i\theta} = 2\cos\theta$, donc $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ : A est vraie. $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$, donc $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$e^{i\theta} = \cos\theta+i\sin\theta$ est la définition de la notation exponentielle : C est vraie. La proposition D oublie le facteur $i$ au dénominateur : $\frac{e^{i\theta}-e^{-i\theta}}{2} = i\sin\theta$ et non $\sin\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ », B : « $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ » et C : « $e^{i\theta} = \cos\theta + i\sin\theta$ ».`,
    r`**Étape 1 — Utiliser la différence d'exponentielles.**
Pour tout réel $\theta$, $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{2}$.**
$e^{i\pi/2}-e^{-i\pi/2} = 2i\sin\frac{\pi}{2} = 2i\times1 = 2i$.

**Étape 3 — Lire la partie imaginaire.**
Le nombre $2i$ a pour partie imaginaire $2$. On peut vérifier directement : $e^{i\pi/2} = i$ et $e^{-i\pi/2} = -i$, donc $i-(-i) = 2i$.

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Additionner les deux exponentielles.**
$e^{i\theta}+e^{-i\theta} = (\cos\theta+i\sin\theta)+(\cos\theta-i\sin\theta) = 2\cos\theta$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A, $2i\sin\theta$, est la différence $e^{i\theta}-e^{-i\theta}$. La proposition C, $2\sin\theta$, est $\frac{e^{i\theta}-e^{-i\theta}}{i}$. La proposition D, $2i\cos\theta$, est $i(e^{i\theta}+e^{-i\theta})$.

**Étape 3 — Vérifier pour $\theta = 0$.**
$e^{i0}+e^{-i0} = 1+1 = 2$ et $2\cos 0 = 2$. Le résultat est confirmé.

> **Conclusion.** La bonne réponse est la proposition B : « $2\cos\theta$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}-e^{-i\theta}}{2i} = \sin\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.**
$\frac{e^{i\pi/6}-e^{-i\pi/6}}{2i} = \sin\frac{\pi}{6} = \frac12 = 0{,}5$.

**Étape 3 — Vérifier.**
$e^{i\pi/6} = \frac{\sqrt3}{2}+\frac{i}{2}$ et $e^{-i\pi/6} = \frac{\sqrt3}{2}-\frac{i}{2}$ ; la différence vaut $i$, et $\frac{i}{2i} = \frac12$.

> **Conclusion.** On obtient $\frac{e^{i\pi/6}-e^{-i\pi/6}}{2i} = \boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
$e^{i\theta}+e^{-i\theta} = 2\cos\theta$ : A est vraie. $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En divisant A par $2$, on obtient $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ : C est vraie. La proposition D oublie le facteur $i$ : $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$ et non $2\sin\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e^{i\theta}+e^{-i\theta} = 2\cos\theta$ », B : « $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$ » et C : « $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}+e^{-i\theta}}{2} = \cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$\frac{e^{i\pi/4}+e^{-i\pi/4}}{2} = \cos\frac{\pi}{4} = \frac{\sqrt2}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt2}{2}\approx0{,}7071$. On peut vérifier : $e^{i\pi/4} = \frac{\sqrt2}{2}+i\frac{\sqrt2}{2}$ et $e^{-i\pi/4} = \frac{\sqrt2}{2}-i\frac{\sqrt2}{2}$ ; la somme vaut $\sqrt2$ et, divisée par $2$, donne $\frac{\sqrt2}{2}$.

> **Conclusion.** On obtient $\frac{e^{i\pi/4}+e^{-i\pi/4}}{2}\approx\boxed{0{,}7071}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
$\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée omet le facteur $i$ au dénominateur : $\frac{e^{i\theta}-e^{-i\theta}}{2} = i\sin\theta$, qui n'est pas $\sin\theta$ en général. Pour $\theta = \frac{\pi}{2}$, le membre de gauche vaut $1$ et le membre de droite vaut $i$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la différence d'exponentielles.**
Pour tout réel $\theta$, $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$e^{i\pi/3}-e^{-i\pi/3} = 2i\sin\frac{\pi}{3} = 2i\times\frac{\sqrt3}{2} = i\sqrt3$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et B sont réelles, alors que la différence de deux complexes conjugués est un imaginaire pur. La proposition C vaut $2\sqrt3$, qui est réel. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $i\sqrt3$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}-e^{-i\theta}}{2i} = \sin\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{12}$.**
$\frac{e^{i\pi/12}-e^{-i\pi/12}}{2i} = \sin\frac{\pi}{12} = \frac{\sqrt6-\sqrt2}{4}$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt6\approx2{,}449$ et $\sqrt2\approx1{,}414$, donc $\frac{\sqrt6-\sqrt2}{4}\approx\frac{1{,}035}{4}\approx0{,}2588$.

> **Conclusion.** On obtient $\frac{e^{i\pi/12}-e^{-i\pi/12}}{2i}\approx\boxed{0{,}2588}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\frac{e^{i\pi/3}+e^{-i\pi/3}}{2} = \cos\frac{\pi}{3}$ : A est vraie. $\frac{e^{i\pi/6}-e^{-i\pi/6}}{2i} = \sin\frac{\pi}{6}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$e^{i\pi}+e^{-i\pi} = 2\cos\pi = -2$ : C est vraie. $e^{i\pi/2}-e^{-i\pi/2} = 2i\sin\frac{\pi}{2} = 2i$ et non $2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{3} = \frac{e^{i\pi/3}+e^{-i\pi/3}}{2}$ », B : « $\sin\frac{\pi}{6} = \frac{e^{i\pi/6}-e^{-i\pi/6}}{2i}$ » et C : « $e^{i\pi}+e^{-i\pi} = -2$ ».`,
    r`**Étape 1 — Utiliser la somme d'exponentielles.**
Pour tout réel $\theta$, $e^{i\theta}+e^{-i\theta} = 2\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{4}$.**
$e^{i\pi/4}+e^{-i\pi/4} = 2\cos\frac{\pi}{4} = 2\times\frac{\sqrt2}{2} = \sqrt2$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt2\approx1{,}414$. On peut vérifier : $e^{i\pi/4}+e^{-i\pi/4} = \left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)+\left(\frac{\sqrt2}{2}-i\frac{\sqrt2}{2}\right) = \sqrt2$.

> **Conclusion.** On obtient $e^{i\pi/4}+e^{-i\pi/4}\approx\boxed{1{,}414}$.`,
    r`**Étape 1 — Additionner $e^{i\theta}$ et $e^{-i\theta}$.**
$e^{i\theta}+e^{-i\theta} = (\cos\theta+i\sin\theta)+(\cos\theta-i\sin\theta) = 2\cos\theta$.

**Étape 2 — Soustraire $e^{i\theta}$ et $e^{-i\theta}$.**
$e^{i\theta}-e^{-i\theta} = (\cos\theta+i\sin\theta)-(\cos\theta-i\sin\theta) = 2i\sin\theta$, donc en divisant par $2i$ : $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser la somme d'exponentielles.**
Pour tout réel $\theta$, $e^{i\theta}+e^{-i\theta} = 2\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{2}$.**
$e^{i\pi/2}+e^{-i\pi/2} = 2\cos\frac{\pi}{2} = 2\times0 = 0$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$e^{i\pi/2} = i$ et $e^{-i\pi/2} = -i$, donc la somme vaut $i+(-i) = 0$. Les propositions B, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}-e^{-i\theta}}{2i} = \sin\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.**
$\frac{e^{i\pi/3}-e^{-i\pi/3}}{2i} = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3}{2}\approx0{,}866$. On peut vérifier : $e^{i\pi/3}-e^{-i\pi/3} = i\sqrt3$ et $\frac{i\sqrt3}{2i} = \frac{\sqrt3}{2}$.

> **Conclusion.** On obtient $\frac{e^{i\pi/3}-e^{-i\pi/3}}{2i}\approx\boxed{0{,}866}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ : A est vraie. $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$e^{i\theta} = \cos\theta+i\sin\theta$ : C est vraie. La proposition D est $\frac{e^{i\theta}-e^{-i\theta}}{2i} = \sin\theta$ et non $\cos\theta$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ », B : « $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ » et C : « $e^{i\theta} = \cos\theta+i\sin\theta$ ».`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}+e^{-i\theta}}{2} = \cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{8}$.**
$\frac{e^{i\pi/8}+e^{-i\pi/8}}{2} = \cos\frac{\pi}{8}$.

**Étape 3 — Donner la valeur décimale.**
$\cos^2\frac{\pi}{8} = \frac{1+\cos\frac{\pi}{4}}{2} = \frac{2+\sqrt2}{4}$, donc $\cos\frac{\pi}{8} = \frac{\sqrt{2+\sqrt2}}{2}\approx0{,}9239$.

> **Conclusion.** On obtient $\frac{e^{i\pi/8}+e^{-i\pi/8}}{2}\approx\boxed{0{,}9239}$.`,
    r`**Étape 1 — Reconnaître la formule d'Euler.**
Pour tout réel $\theta$, $\frac{e^{i\theta}+e^{-i\theta}}{2} = \cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\pi$.**
$\frac{e^{i\pi}+e^{-i\pi}}{2} = \cos\pi = -1$.

**Étape 3 — Vérifier.**
$e^{i\pi} = -1$ et $e^{-i\pi} = -1$, donc la somme vaut $-2$ et, divisée par $2$, donne $-1$. Plus généralement, $\frac{e^{i\theta}+e^{-i\theta}}{2} = \cos\theta$ pour tout réel $\theta$. La réponse est « -1 ».

> **Conclusion.** La réponse est « -1 ».`,
  ],
  "exp-complexes-geometrie-p3-s3": [
    r`**Étape 1 — Écrire $\cos\theta$ avec les exponentielles.**
$\cos^3\theta = \left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^3 = \frac{1}{8}\left(e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}\right)$.

**Étape 2 — Regrouper les termes conjugués.**
$e^{3i\theta}+e^{-3i\theta} = 2\cos(3\theta)$ et $e^{i\theta}+e^{-i\theta} = 2\cos\theta$, donc $\cos^3\theta = \frac{1}{8}\left(2\cos(3\theta)+6\cos\theta\right) = \frac{3\cos\theta+\cos(3\theta)}{4}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : pour $\theta = 0$, elle donne $\frac{3-1}{4} = \frac12\ne1$. La proposition C échange les coefficients $3$ et $1$. La proposition D est la linéarisation de $\sin^3\theta$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3\cos\theta+\cos(3\theta)}{4}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{3} = \frac12$, donc $\cos^3\frac{\pi}{3} = \left(\frac12\right)^3 = \frac18 = 0{,}125$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^3\frac{\pi}{3} = \frac{3\cos\frac{\pi}{3}+\cos\pi}{4} = \frac{3\times\frac12-1}{4} = \frac{\frac12}{4} = \frac18$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac18 = 0{,}125$.

> **Conclusion.** On obtient $\cos^3\frac{\pi}{3} = \boxed{0{,}125}$.`,
    r`**Étape 1 — Écrire $\sin\theta$ avec les exponentielles.**
$\sin^3\theta = \left(\frac{e^{i\theta}-e^{-i\theta}}{2i}\right)^3 = \frac{1}{-8i}\left(e^{3i\theta}-3e^{i\theta}+3e^{-i\theta}-e^{-3i\theta}\right)$.

**Étape 2 — Regrouper les termes.**
$e^{3i\theta}-e^{-3i\theta} = 2i\sin(3\theta)$ et $e^{i\theta}-e^{-i\theta} = 2i\sin\theta$, donc $\sin^3\theta = \frac{1}{-8i}\left(2i\sin(3\theta)-6i\sin\theta\right) = \frac{3\sin\theta-\sin(3\theta)}{4}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A a un signe $+$ devant $\sin(3\theta)$. La proposition B divise par $2$ au lieu de $4$. La proposition D est la linéarisation de $\cos^3\theta$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3\sin\theta-\sin(3\theta)}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En développant $\left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^3$, on obtient $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ : A est vraie. En développant $\left(\frac{e^{i\theta}-e^{-i\theta}}{2i}\right)^3$, on obtient $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En développant $\left(\frac{e^{i\theta}-e^{-i\theta}}{2i}\right)^4$, on obtient $\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ : C est vraie. La proposition D est fausse : pour $\theta = 0$, elle donne $\frac{3-1}{4} = \frac12$ alors que $\cos^3 0 = 1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ », B : « $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ » et C : « $\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{2} = 1$, donc $\sin^3\frac{\pi}{2} = 1^3 = 1$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{2} = \frac{3\sin\frac{\pi}{2}-\sin\frac{3\pi}{2}}{4} = \frac{3\times1-(-1)}{4} = \frac44 = 1$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $1$. Plus généralement, $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ pour tout réel $\theta$, ce qui permet de linéariser n'importe quelle puissance cube de sinus.

> **Conclusion.** On obtient $\sin^3\frac{\pi}{2} = \boxed{1}$.`,
    r`**Étape 1 — Écrire $\sin\theta$ avec les exponentielles.**
$\sin^4\theta = \left(\frac{e^{i\theta}-e^{-i\theta}}{2i}\right)^4 = \frac{1}{16}\left(e^{i\theta}-e^{-i\theta}\right)^4$.

**Étape 2 — Développer avec les coefficients binomiaux.**
$(e^{i\theta}-e^{-i\theta})^4 = e^{4i\theta}-4e^{2i\theta}+6-4e^{-2i\theta}+e^{-4i\theta} = 2\cos(4\theta)-8\cos(2\theta)+6$.

**Étape 3 — Diviser par $16$.**
$\sin^4\theta = \frac{2\cos(4\theta)-8\cos(2\theta)+6}{16} = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos^3\frac{\pi}{6} = \left(\frac{\sqrt3}{2}\right)^3 = \frac{3\sqrt3}{8}$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^3\frac{\pi}{6} = \frac{3\cos\frac{\pi}{6}+\cos\frac{\pi}{2}}{4} = \frac{3\times\frac{\sqrt3}{2}+0}{4} = \frac{3\sqrt3}{8}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{3\sqrt3}{8}\approx\frac{5{,}196}{8}\approx0{,}6495$.

> **Conclusion.** On obtient $\cos^3\frac{\pi}{6}\approx\boxed{0{,}6495}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ : A est vraie. $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ : C est vraie. La proposition D a un signe $+$ devant $\sin(3\theta)$ : elle est fausse, car $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ », B : « $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ » et C : « $\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{6} = \frac12$, donc $\sin^4\frac{\pi}{6} = \left(\frac12\right)^4 = \frac{1}{16} = 0{,}0625$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^4\frac{\pi}{6} = \frac{3-4\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}}{8} = \frac{3-4\times\frac12-\frac12}{8} = \frac{3-2-\frac12}{8} = \frac{\frac12}{8} = \frac{1}{16}$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac{1}{16} = 0{,}0625$.

> **Conclusion.** On obtient $\sin^4\frac{\pi}{6} = \boxed{0{,}0625}$.`,
    r`**Étape 1 — Écrire $\cos\theta$ avec les exponentielles.**
$\cos^3\theta = \left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^3 = \frac{1}{8}\left(e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}\right)$.

**Étape 2 — Regrouper.**
$e^{3i\theta}+e^{-3i\theta} = 2\cos(3\theta)$ et $e^{i\theta}+e^{-i\theta} = 2\cos\theta$, donc $\cos^3\theta = \frac{1}{8}\left(2\cos(3\theta)+6\cos\theta\right) = \frac{3\cos\theta+\cos(3\theta)}{4}$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\cos^3\frac{\pi}{4} = \left(\frac{\sqrt2}{2}\right)^3 = \frac{2\sqrt2}{8} = \frac{\sqrt2}{4}$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est $\cos\frac{\pi}{4}$. La proposition B est $\frac{\sqrt2}{8}$, qui vaut $\frac14\cos^3\frac{\pi}{4}$. La proposition C est le triple de la bonne valeur.

**Étape 3 — Vérifier par la linéarisation.**
$\cos^3\frac{\pi}{4} = \frac{3\cos\frac{\pi}{4}+\cos\frac{3\pi}{4}}{4} = \frac{3\times\frac{\sqrt2}{2}-\frac{\sqrt2}{2}}{4} = \frac{\sqrt2}{4}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt2}{4}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin^4\frac{\pi}{4} = \left(\frac{\sqrt2}{2}\right)^4 = \frac{4}{16} = \frac14 = 0{,}25$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^4\frac{\pi}{4} = \frac{3-4\cos\frac{\pi}{2}+\cos\pi}{8} = \frac{3-0-1}{8} = \frac28 = \frac14$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac14 = 0{,}25$.

> **Conclusion.** On obtient $\sin^4\frac{\pi}{4} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^3\frac{\pi}{3} = \left(\frac12\right)^3 = \frac18$ : A est vraie. $\sin^3\frac{\pi}{6} = \left(\frac12\right)^3 = \frac18$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^4\frac{\pi}{2} = 1^4 = 1$ : C est vraie. $\cos^3\frac{\pi}{4} = \left(\frac{\sqrt2}{2}\right)^3 = \frac{\sqrt2}{4}$ et non $\frac{\sqrt2}{2}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^3\frac{\pi}{3} = \frac18$ », B : « $\sin^3\frac{\pi}{6} = \frac18$ » et C : « $\sin^4\frac{\pi}{2} = 1$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $\sin^4\frac{\pi}{3} = \left(\frac{\sqrt3}{2}\right)^4 = \frac{9}{16} = 0{,}5625$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^4\frac{\pi}{3} = \frac{3-4\cos\frac{2\pi}{3}+\cos\frac{4\pi}{3}}{8} = \frac{3-4\times\left(-\frac12\right)-\frac12}{8} = \frac{3+2-\frac12}{8} = \frac{\frac92}{8} = \frac{9}{16}$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac{9}{16} = 0{,}5625$.

> **Conclusion.** On obtient $\sin^4\frac{\pi}{3} = \boxed{0{,}5625}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
$\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée comporte un signe $+$ devant $\sin(3\theta)$. Pour $\theta = \frac{\pi}{2}$, le membre de gauche vaut $1$ et le membre de droite vaut $\frac{3\times1+\sin\frac{3\pi}{2}}{4} = \frac{3-1}{4} = \frac12$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $\sin^3\frac{\pi}{3} = \left(\frac{\sqrt3}{2}\right)^3 = \frac{3\sqrt3}{8}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est $\frac{\sqrt3}{8}$, qui vaut le tiers de la bonne valeur. La proposition C est le double de la bonne valeur. La proposition D est $\sin\frac{\pi}{3}$.

**Étape 3 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{3} = \frac{3\sin\frac{\pi}{3}-\sin\pi}{4} = \frac{3\times\frac{\sqrt3}{2}-0}{4} = \frac{3\sqrt3}{8}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3\sqrt3}{8}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\cos^3\frac{\pi}{4} = \frac{\sqrt2}{4}$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^3\frac{\pi}{4} = \frac{3\cos\frac{\pi}{4}+\cos\frac{3\pi}{4}}{4} = \frac{3\times\frac{\sqrt2}{2}-\frac{\sqrt2}{2}}{4} = \frac{\sqrt2}{4}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt2}{4}\approx\frac{1{,}4142}{4}\approx0{,}3536$.

> **Conclusion.** On obtient $\cos^3\frac{\pi}{4}\approx\boxed{0{,}3536}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ : A est vraie. $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ : C est vraie. La proposition D est l'opposé de A : pour $\theta = 0$, elle donne $\frac{1-3}{4} = -\frac12\ne1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$ », B : « $\sin^3\theta = \frac{3\sin\theta-\sin(3\theta)}{4}$ » et C : « $\sin^4\theta = \frac{3-4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Utiliser la linéarisation.**
$\cos^3\frac{\pi}{12} = \frac{3\cos\frac{\pi}{12}+\cos\left(3\times\frac{\pi}{12}\right)}{4} = \frac{3\cos\frac{\pi}{12}+\cos\frac{\pi}{4}}{4}$.

**Étape 2 — Remplacer par les valeurs exactes.**
$\cos\frac{\pi}{12} = \frac{\sqrt6+\sqrt2}{4}$ et $\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\cos^3\frac{\pi}{12} = \frac{3\times\frac{\sqrt6+\sqrt2}{4}+\frac{\sqrt2}{2}}{4} = \frac{3\sqrt6+5\sqrt2}{16}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{3\sqrt6+5\sqrt2}{16}\approx\frac{7{,}348+7{,}071}{16}\approx\frac{14{,}419}{16}\approx0{,}9012$. On peut vérifier directement : $\cos\frac{\pi}{12}\approx0{,}9659$ et $0{,}9659^3\approx0{,}9012$.

> **Conclusion.** On obtient $\cos^3\frac{\pi}{12}\approx\boxed{0{,}9012}$.`,
    r`**Étape 1 — Calculer $\cos\pi$.**
$\cos\pi = -1$.

**Étape 2 — Élever au cube.**
$\cos^3\pi = (-1)^3 = -1$.

**Étape 3 — Vérifier par la linéarisation.**
$\cos^3\pi = \frac{3\cos\pi+\cos(3\pi)}{4} = \frac{3\times(-1)+(-1)}{4} = \frac{-4}{4} = -1$. On peut aussi remarquer que $\cos\pi = -1$ est un réel négatif, donc son cube est négatif et vaut $-1$. Plus généralement, pour tout réel $\theta$, $\cos^3\theta = \frac{3\cos\theta+\cos(3\theta)}{4}$. La réponse est « -1 ».

> **Conclusion.** La réponse est « -1 ».`,
  ],
  "exp-complexes-geometrie-p3-s4": [
    r`**Étape 1 — Écrire $\cos\theta$ avec les exponentielles.**
$\cos^4\theta = \left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^4 = \frac{1}{16}\left(e^{4i\theta}+4e^{2i\theta}+6+4e^{-2i\theta}+e^{-4i\theta}\right)$.

**Étape 2 — Regrouper les termes conjugués.**
$e^{4i\theta}+e^{-4i\theta} = 2\cos(4\theta)$ et $e^{2i\theta}+e^{-2i\theta} = 2\cos(2\theta)$, donc $\cos^4\theta = \frac{1}{16}\left(2\cos(4\theta)+8\cos(2\theta)+6\right) = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B change le signe de $4\cos(2\theta)$. La proposition C change le signe de $\cos(4\theta)$. La proposition D vaut $\frac{1+\cos(4\theta)}{8}$, qui pour $\theta = 0$ donne $\frac14$ au lieu de $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos^4\frac{\pi}{6} = \left(\frac{\sqrt3}{2}\right)^4 = \frac{9}{16} = 0{,}5625$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^4\frac{\pi}{6} = \frac{3+4\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}}{8} = \frac{3+4\times\frac12-\frac12}{8} = \frac{3+2-\frac12}{8} = \frac{\frac92}{8} = \frac{9}{16}$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac{9}{16} = 0{,}5625$.

> **Conclusion.** On obtient $\cos^4\frac{\pi}{6} = \boxed{0{,}5625}$.`,
    r`**Étape 1 — Utiliser la formule du double angle.**
$\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$, donc $\cos^2\theta\sin^2\theta = \left(\frac{\sin(2\theta)}{2}\right)^2 = \frac{\sin^2(2\theta)}{4}$.

**Étape 2 — Linéariser $\sin^2(2\theta)$.**
$\sin^2(2\theta) = \frac{1-\cos(4\theta)}{2}$, donc $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A comporte un signe $+$. La proposition B fait intervenir $\cos(2\theta)$ au lieu de $\cos(4\theta)$. La proposition D divise par $4$ au lieu de $8$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1-\cos(4\theta)}{8}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En développant $\left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^4$, on obtient $\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ : A est vraie. Comme $\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$, on a $\cos^2\theta\sin^2\theta = \frac{\sin^2(2\theta)}{4} = \frac{1-\cos(4\theta)}{8}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^3\theta\cos\theta = \sin\theta\cos\theta\times\sin^2\theta = \frac{\sin(2\theta)}{2}\times\frac{1-\cos(2\theta)}{2} = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ : C est vraie. La proposition D est fausse : pour $\theta = 0$, elle donne $\frac{3-4+1}{8} = 0$ alors que $\cos^4 0 = 1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ », B : « $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ » et C : « $\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6} = \frac12$, donc $\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \left(\frac{\sqrt3}{2}\right)^2\times\left(\frac12\right)^2 = \frac34\times\frac14 = \frac{3}{16} = 0{,}1875$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \frac{1-\cos\frac{2\pi}{3}}{8} = \frac{1-\left(-\frac12\right)}{8} = \frac{\frac32}{8} = \frac{3}{16}$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac{3}{16} = 0{,}1875$.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \boxed{0{,}1875}$.`,
    r`**Étape 1 — Factoriser par $\sin\theta\cos\theta$.**
$\sin^3\theta\cos\theta = \sin\theta\cos\theta\times\sin^2\theta = \frac{\sin(2\theta)}{2}\times\frac{1-\cos(2\theta)}{2}$.

**Étape 2 — Développer.**
$\sin^3\theta\cos\theta = \frac14\sin(2\theta) - \frac14\sin(2\theta)\cos(2\theta)$. Or $\sin(2\theta)\cos(2\theta) = \frac{\sin(4\theta)}{2}$, donc $\sin^3\theta\cos\theta = \frac14\sin(2\theta) - \frac18\sin(4\theta)$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A comporte un signe $+$. La proposition C double tous les coefficients. La proposition D échange les rôles de $\sin(2\theta)$ et $\sin(4\theta)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14\sin(2\theta)-\frac18\sin(4\theta)$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\cos^4\frac{\pi}{4} = \left(\frac{\sqrt2}{2}\right)^4 = \frac{4}{16} = \frac14 = 0{,}25$.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^4\frac{\pi}{4} = \frac{3+4\cos\frac{\pi}{2}+\cos\pi}{8} = \frac{3+0-1}{8} = \frac28 = \frac14$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $\frac14 = 0{,}25$.

> **Conclusion.** On obtient $\cos^4\frac{\pi}{4} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ : A est vraie. $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ : C est vraie. La proposition D comporte un signe $+$ devant $\cos(4\theta)$ : pour $\theta = 0$, elle donne $\frac{1+1}{8} = \frac14\ne0$ alors que $\cos^2 0\sin^2 0 = 0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ », B : « $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ » et C : « $\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{6} = \frac12$ et $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\sin^3\frac{\pi}{6}\cos\frac{\pi}{6} = \left(\frac12\right)^3\times\frac{\sqrt3}{2} = \frac18\times\frac{\sqrt3}{2} = \frac{\sqrt3}{16}$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{6}\cos\frac{\pi}{6} = \frac14\sin\frac{\pi}{3} - \frac18\sin\frac{2\pi}{3} = \frac14\times\frac{\sqrt3}{2} - \frac18\times\frac{\sqrt3}{2} = \frac{\sqrt3}{8} - \frac{\sqrt3}{16} = \frac{\sqrt3}{16}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3}{16}\approx\frac{1{,}7321}{16}\approx0{,}1083$.

> **Conclusion.** On obtient $\sin^3\frac{\pi}{6}\cos\frac{\pi}{6}\approx\boxed{0{,}1083}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée comporte un signe $-$ devant $4\cos(2\theta)$. Pour $\theta = 0$, le membre de gauche vaut $1$ et le membre de droite vaut $\frac{3-4+1}{8} = 0$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{3} = \frac12$, donc $\cos^4\frac{\pi}{3} = \left(\frac12\right)^4 = \frac{1}{16}$. C'est la proposition D.

**Étape 2 — Vérifier par la linéarisation.**
$\cos^4\frac{\pi}{3} = \frac{3+4\cos\frac{2\pi}{3}+\cos\frac{4\pi}{3}}{8} = \frac{3+4\times\left(-\frac12\right)-\frac12}{8} = \frac{3-2-\frac12}{8} = \frac{\frac12}{8} = \frac{1}{16}$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $\cos\frac{\pi}{3}$. La proposition B est $\cos^2\frac{\pi}{3}$. La proposition C est le double de la bonne valeur.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{16}$ ».`,
    r`**Étape 1 — Utiliser la formule du double angle.**
$\cos\frac{\pi}{8}\sin\frac{\pi}{8} = \frac{\sin\frac{\pi}{4}}{2}$, donc $\cos^2\frac{\pi}{8}\sin^2\frac{\pi}{8} = \frac{\sin^2\frac{\pi}{4}}{4}$.

**Étape 2 — Calculer.**
$\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin^2\frac{\pi}{4} = \frac12$ et $\cos^2\frac{\pi}{8}\sin^2\frac{\pi}{8} = \frac{\frac12}{4} = \frac18 = 0{,}125$.

**Étape 3 — Vérifier par la linéarisation.**
$\cos^2\frac{\pi}{8}\sin^2\frac{\pi}{8} = \frac{1-\cos\frac{\pi}{2}}{8} = \frac{1-0}{8} = \frac18$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos^2\frac{\pi}{8}\sin^2\frac{\pi}{8} = \boxed{0{,}125}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^4\frac{\pi}{3} = \left(\frac12\right)^4 = \frac{1}{16}$ : A est vraie. $\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \frac34\times\frac14 = \frac{3}{16}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^3\frac{\pi}{6}\cos\frac{\pi}{6} = \frac18\times\frac{\sqrt3}{2} = \frac{\sqrt3}{16}$ : C est vraie. $\cos^4\frac{\pi}{4} = \left(\frac{\sqrt2}{2}\right)^4 = \frac14$ et non $\frac12$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^4\frac{\pi}{3} = \frac{1}{16}$ », B : « $\cos^2\frac{\pi}{6}\sin^2\frac{\pi}{6} = \frac{3}{16}$ » et C : « $\sin^3\frac{\pi}{6}\cos\frac{\pi}{6} = \frac{\sqrt3}{16}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ et $\cos\frac{\pi}{3} = \frac12$, donc $\sin^3\frac{\pi}{3}\cos\frac{\pi}{3} = \left(\frac{\sqrt3}{2}\right)^3\times\frac12 = \frac{3\sqrt3}{8}\times\frac12 = \frac{3\sqrt3}{16}$.

**Étape 2 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{3}\cos\frac{\pi}{3} = \frac14\sin\frac{2\pi}{3} - \frac18\sin\frac{4\pi}{3} = \frac14\times\frac{\sqrt3}{2} - \frac18\times\left(-\frac{\sqrt3}{2}\right) = \frac{\sqrt3}{8} + \frac{\sqrt3}{16} = \frac{3\sqrt3}{16}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{3\sqrt3}{16}\approx\frac{5{,}1962}{16}\approx0{,}3248$.

> **Conclusion.** On obtient $\sin^3\frac{\pi}{3}\cos\frac{\pi}{3}\approx\boxed{0{,}3248}$.`,
    r`**Étape 1 — Utiliser la formule du double angle.**
$\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$, donc $\cos^2\theta\sin^2\theta = \frac{\sin^2(2\theta)}{4}$.

**Étape 2 — Linéariser.**
$\sin^2(2\theta) = \frac{1-\cos(4\theta)}{2}$, donc $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $\theta$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ et $\cos\frac{\pi}{3} = \frac12$, donc $\sin^3\frac{\pi}{3}\cos\frac{\pi}{3} = \left(\frac{\sqrt3}{2}\right)^3\times\frac12 = \frac{3\sqrt3}{8}\times\frac12 = \frac{3\sqrt3}{16}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est $\frac{\sqrt3}{16}$, qui vaut le tiers de la bonne valeur. La proposition C est le double de la bonne valeur. La proposition D est quatre fois la bonne valeur.

**Étape 3 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{3}\cos\frac{\pi}{3} = \frac14\sin\frac{2\pi}{3} - \frac18\sin\frac{4\pi}{3} = \frac{\sqrt3}{8} + \frac{\sqrt3}{16} = \frac{3\sqrt3}{16}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3\sqrt3}{16}$ ».`,
    r`**Étape 1 — Calculer $\cos^2\frac{\pi}{12}$.**
$\cos^2\frac{\pi}{12} = \frac{1+\cos\frac{\pi}{6}}{2} = \frac{1+\frac{\sqrt3}{2}}{2} = \frac{2+\sqrt3}{4}$.

**Étape 2 — Élever au carré.**
$\cos^4\frac{\pi}{12} = \left(\frac{2+\sqrt3}{4}\right)^2 = \frac{4+4\sqrt3+3}{16} = \frac{7+4\sqrt3}{16}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{7+4\sqrt3}{16}\approx\frac{7+6{,}9282}{16}\approx\frac{13{,}9282}{16}\approx0{,}8705$. On peut vérifier avec la linéarisation : $\frac{3+4\cos\frac{\pi}{6}+\cos\frac{\pi}{3}}{8} = \frac{3+2\sqrt3+\frac12}{8} = \frac{7+4\sqrt3}{16}$.

> **Conclusion.** On obtient $\cos^4\frac{\pi}{12}\approx\boxed{0{,}8705}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ : A est vraie. $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ : C est vraie. La proposition D comporte un signe $-$ devant $\cos(4\theta)$ : pour $\theta = 0$, elle donne $\frac{3+4-1}{8} = \frac34\ne1$ alors que $\cos^4 0 = 1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos^4\theta = \frac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ », B : « $\cos^2\theta\sin^2\theta = \frac{1-\cos(4\theta)}{8}$ » et C : « $\sin^3\theta\cos\theta = \frac14\sin(2\theta)-\frac18\sin(4\theta)$ ».`,
    r`**Étape 1 — Utiliser la linéarisation.**
$\sin^3\frac{\pi}{12}\cos\frac{\pi}{12} = \frac14\sin\frac{\pi}{6} - \frac18\sin\frac{\pi}{3}$.

**Étape 2 — Remplacer par les valeurs exactes.**
$\sin\frac{\pi}{6} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $\sin^3\frac{\pi}{12}\cos\frac{\pi}{12} = \frac14\times\frac12 - \frac18\times\frac{\sqrt3}{2} = \frac18 - \frac{\sqrt3}{16} = \frac{2-\sqrt3}{16}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{2-\sqrt3}{16}\approx\frac{2-1{,}7321}{16}\approx\frac{0{,}2679}{16}\approx0{,}0167$. On peut vérifier directement : $\sin\frac{\pi}{12}\approx0{,}2588$, donc $\sin^3\frac{\pi}{12}\cos\frac{\pi}{12}\approx0{,}0173\times0{,}9659\approx0{,}0167$.

> **Conclusion.** On obtient $\sin^3\frac{\pi}{12}\cos\frac{\pi}{12}\approx\boxed{0{,}0167}$.`,
    r`**Étape 1 — Calculer chaque facteur.**
$\sin\frac{\pi}{2} = 1$ et $\cos\frac{\pi}{2} = 0$.

**Étape 2 — Multiplier.**
$\sin^3\frac{\pi}{2}\cos\frac{\pi}{2} = 1^3\times0 = 0$.

**Étape 3 — Vérifier par la linéarisation.**
$\sin^3\frac{\pi}{2}\cos\frac{\pi}{2} = \frac14\sin\pi - \frac18\sin(2\pi) = \frac14\times0 - \frac18\times0 = 0$. On peut aussi remarquer que $\cos\frac{\pi}{2} = 0$ rend le produit nul immédiatement. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
  ],
  "exp-complexes-geometrie-p3-s5": [
    r`**Étape 1 — Écrire avec les exponentielles.**
$\cos p+\cos q = \frac12\left(e^{ip}+e^{-ip}+e^{iq}+e^{-iq}\right)$.

**Étape 2 — Factoriser par $e^{i\frac{p+q}{2}}$ et $e^{-i\frac{p+q}{2}}$.**
$e^{ip}+e^{iq} = e^{i\frac{p+q}{2}}\left(e^{i\frac{p-q}{2}}+e^{-i\frac{p-q}{2}}\right) = 2e^{i\frac{p+q}{2}}\cos\frac{p-q}{2}$. De même, $e^{-ip}+e^{-iq} = 2e^{-i\frac{p+q}{2}}\cos\frac{p-q}{2}$.

**Étape 3 — Additionner et conclure.**
$\cos p+\cos q = \cos\frac{p-q}{2}\left(e^{i\frac{p+q}{2}}+e^{-i\frac{p+q}{2}}\right) = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{3} = \frac12$ et $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos\frac{\pi}{3}+\cos\frac{\pi}{6} = \frac{1+\sqrt3}{2}$.

**Étape 2 — Vérifier par la factorisation.**
$\cos\frac{\pi}{3}+\cos\frac{\pi}{6} = 2\cos\frac{\pi}{4}\cos\frac{\pi}{12} = 2\times\frac{\sqrt2}{2}\times\frac{\sqrt6+\sqrt2}{4} = \frac{\sqrt2(\sqrt6+\sqrt2)}{4} = \frac{2\sqrt3+2}{4} = \frac{1+\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{1+\sqrt3}{2}\approx\frac{2{,}7321}{2}\approx1{,}366$.

> **Conclusion.** On obtient $\cos\frac{\pi}{3}+\cos\frac{\pi}{6}\approx\boxed{1{,}366}$.`,
    r`**Étape 1 — Écrire avec les exponentielles.**
$\sin p+\sin q = \frac{1}{2i}\left(e^{ip}-e^{-ip}+e^{iq}-e^{-iq}\right)$.

**Étape 2 — Regrouper les termes.**
$e^{ip}+e^{iq} = 2e^{i\frac{p+q}{2}}\cos\frac{p-q}{2}$ et $e^{-ip}+e^{-iq} = 2e^{-i\frac{p+q}{2}}\cos\frac{p-q}{2}$. Donc le numérateur vaut $2\cos\frac{p-q}{2}\left(e^{i\frac{p+q}{2}}-e^{-i\frac{p+q}{2}}\right) = 2\cos\frac{p-q}{2}\times2i\sin\frac{p+q}{2}$.

**Étape 3 — Diviser par $2i$ et conclure.**
$\sin p+\sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\cos p+\cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ : A est vraie. $\sin p+\sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin p-\sin q = 2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$ : C est vraie. La proposition D omet le signe $-$ : $\cos p-\cos q = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$. Pour $p = \pi$ et $q = 0$, le membre de gauche vaut $-2$ et la proposition D vaut $2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos p+\cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ », B : « $\sin p+\sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ » et C : « $\sin p-\sin q = 2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$ ».`,
    r`**Étape 1 — Factoriser.**
$\cos(3\theta)+\cos\theta = 2\cos\frac{3\theta+\theta}{2}\cos\frac{3\theta-\theta}{2} = 2\cos(2\theta)\cos\theta$.

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.**
$2\cos\frac{\pi}{3}\cos\frac{\pi}{6} = 2\times\frac12\times\frac{\sqrt3}{2} = \frac{\sqrt3}{2}$.

**Étape 3 — Vérifier directement.**
$\cos\frac{\pi}{2}+\cos\frac{\pi}{6} = 0+\frac{\sqrt3}{2} = \frac{\sqrt3}{2}\approx0{,}866$. Le résultat est confirmé.

> **Conclusion.** On obtient $\cos(3\theta)+\cos\theta\approx\boxed{0{,}866}$.`,
    r`**Étape 1 — Écrire avec les exponentielles.**
$\cos p-\cos q = \frac12\left(e^{ip}+e^{-ip}-e^{iq}-e^{-iq}\right)$.

**Étape 2 — Regrouper les termes.**
$e^{ip}-e^{iq} = 2i e^{i\frac{p+q}{2}}\sin\frac{p-q}{2}$ et $e^{-ip}-e^{-iq} = -2i e^{-i\frac{p+q}{2}}\sin\frac{p-q}{2}$. Donc la somme vaut $2i\sin\frac{p-q}{2}\left(e^{i\frac{p+q}{2}}-e^{-i\frac{p+q}{2}}\right) = 2i\sin\frac{p-q}{2}\times2i\sin\frac{p+q}{2} = -4\sin\frac{p+q}{2}\sin\frac{p-q}{2}$.

**Étape 3 — Diviser par $2$ et conclure.**
$\cos p-\cos q = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6} = \frac12$, donc $\sin\frac{\pi}{3}-\sin\frac{\pi}{6} = \frac{\sqrt3-1}{2}$.

**Étape 2 — Vérifier par la factorisation.**
$\sin\frac{\pi}{3}-\sin\frac{\pi}{6} = 2\sin\frac{\pi}{12}\cos\frac{\pi}{4} = 2\times\frac{\sqrt6-\sqrt2}{4}\times\frac{\sqrt2}{2} = \frac{\sqrt2(\sqrt6-\sqrt2)}{4} = \frac{2\sqrt3-2}{4} = \frac{\sqrt3-1}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3-1}{2}\approx\frac{0{,}7321}{2}\approx0{,}366$.

> **Conclusion.** On obtient $\sin\frac{\pi}{3}-\sin\frac{\pi}{6}\approx\boxed{0{,}366}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$ : A est vraie. $\sin(3\theta)-\sin\theta = 2\sin\frac{2\theta}{2}\cos\frac{4\theta}{2} = 2\sin\theta\cos(2\theta)$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin\theta+\sin(3\theta) = 2\sin(2\theta)\cos\theta$, donc $\sin\theta+\sin(2\theta)+\sin(3\theta) = 2\sin(2\theta)\cos\theta+\sin(2\theta) = \sin(2\theta)(1+2\cos\theta)$ : C est vraie. La proposition D est fausse : pour $\theta = 0$, elle donne $0$ alors que $\cos 0+\cos 0 = 2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$ », B : « $\sin(3\theta)-\sin\theta = 2\sin\theta\cos(2\theta)$ » et C : « $\sin\theta+\sin(2\theta)+\sin(3\theta) = \sin(2\theta)(1+2\cos\theta)$ ».`,
    r`**Étape 1 — Factoriser.**
$\sin\frac{\pi}{4}+\sin\frac{\pi}{12} = 2\sin\frac{\frac{\pi}{4}+\frac{\pi}{12}}{2}\cos\frac{\frac{\pi}{4}-\frac{\pi}{12}}{2} = 2\sin\frac{\pi}{6}\cos\frac{\pi}{12}$.

**Étape 2 — Calculer.**
$\sin\frac{\pi}{6} = \frac12$ et $\cos\frac{\pi}{12} = \frac{\sqrt6+\sqrt2}{4}$, donc la somme vaut $2\times\frac12\times\frac{\sqrt6+\sqrt2}{4} = \frac{\sqrt6+\sqrt2}{4}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt6+\sqrt2}{4}\approx\frac{2{,}4495+1{,}4142}{4}\approx\frac{3{,}8637}{4}\approx0{,}9659$.

> **Conclusion.** On obtient $\sin\frac{\pi}{4}+\sin\frac{\pi}{12}\approx\boxed{0{,}9659}$.`,
    r`**Étape 1 — Écrire avec les exponentielles.**
$\cos p-\cos q = \frac12\left(e^{ip}+e^{-ip}-e^{iq}-e^{-iq}\right)$.

**Étape 2 — Factoriser.**
$e^{ip}-e^{iq} = 2i e^{i\frac{p+q}{2}}\sin\frac{p-q}{2}$ et $e^{-ip}-e^{-iq} = -2i e^{-i\frac{p+q}{2}}\sin\frac{p-q}{2}$. En additionnant : $\cos p-\cos q = \frac12\times2i\sin\frac{p-q}{2}\left(e^{i\frac{p+q}{2}}-e^{-i\frac{p+q}{2}}\right) = \frac12\times2i\sin\frac{p-q}{2}\times2i\sin\frac{p+q}{2} = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tous réels $p$ et $q$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire avec les exponentielles.**
$\sin p-\sin q = \frac{1}{2i}\left(e^{ip}-e^{-ip}-e^{iq}+e^{-iq}\right)$.

**Étape 2 — Regrouper les termes.**
$e^{ip}-e^{iq} = 2i e^{i\frac{p+q}{2}}\sin\frac{p-q}{2}$ et $e^{-iq}-e^{-ip} = 2i e^{-i\frac{p+q}{2}}\sin\frac{p-q}{2}$. Donc le numérateur vaut $2i\sin\frac{p-q}{2}\left(e^{i\frac{p+q}{2}}+e^{-i\frac{p+q}{2}}\right) = 2i\sin\frac{p-q}{2}\times2\cos\frac{p+q}{2}$.

**Étape 3 — Diviser par $2i$ et conclure.**
$\sin p-\sin q = 2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{3} = \frac12$ et $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc $\cos\frac{\pi}{3}-\cos\frac{\pi}{6} = \frac{1-\sqrt3}{2}$.

**Étape 2 — Vérifier par la factorisation.**
$\cos\frac{\pi}{3}-\cos\frac{\pi}{6} = -2\sin\frac{\pi}{4}\sin\frac{\pi}{12} = -2\times\frac{\sqrt2}{2}\times\frac{\sqrt6-\sqrt2}{4} = -\frac{\sqrt2(\sqrt6-\sqrt2)}{4} = -\frac{2\sqrt3-2}{4} = \frac{1-\sqrt3}{2}$.

**Étape 3 — Donner la valeur décimale.**
$\frac{1-\sqrt3}{2}\approx\frac{-0{,}7321}{2}\approx-0{,}366$.

> **Conclusion.** On obtient $\cos\frac{\pi}{3}-\cos\frac{\pi}{6}\approx\boxed{-0{,}366}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos\frac{\pi}{3}+\cos\frac{\pi}{6} = 2\cos\frac{\pi}{4}\cos\frac{\pi}{12}$ : A est vraie. $\sin\frac{\pi}{3}-\sin\frac{\pi}{6} = 2\sin\frac{\pi}{12}\cos\frac{\pi}{4}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin\frac{\pi}{3}+\sin\frac{\pi}{6} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{12}$ : C est vraie. La proposition D omet le signe $-$ : $\cos\frac{\pi}{3}-\cos\frac{\pi}{6} = -2\sin\frac{\pi}{4}\sin\frac{\pi}{12}$, qui est négatif, alors que la proposition D est positif : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{3}+\cos\frac{\pi}{6} = 2\cos\frac{\pi}{4}\cos\frac{\pi}{12}$ », B : « $\sin\frac{\pi}{3}-\sin\frac{\pi}{6} = 2\sin\frac{\pi}{12}\cos\frac{\pi}{4}$ » et C : « $\sin\frac{\pi}{3}+\sin\frac{\pi}{6} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{12}$ ».`,
    r`**Étape 1 — Calculer directement.**
$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ et $\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc $\sin\frac{\pi}{3}-\sin\frac{\pi}{4} = \frac{\sqrt3-\sqrt2}{2}$.

**Étape 2 — Vérifier par la factorisation.**
$\sin\frac{\pi}{3}-\sin\frac{\pi}{4} = 2\sin\frac{\pi}{24}\cos\frac{7\pi}{24}$. Cette écriture est bien un produit, mais le calcul direct est plus rapide ici.

**Étape 3 — Donner la valeur décimale.**
$\frac{\sqrt3-\sqrt2}{2}\approx\frac{1{,}7321-1{,}4142}{2}\approx\frac{0{,}3178}{2}\approx0{,}159$.

> **Conclusion.** On obtient $\sin\frac{\pi}{3}-\sin\frac{\pi}{4}\approx\boxed{0{,}159}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
$\cos p+\cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité proposée fait intervenir des sinus au lieu de cosinus. Pour $p = q = 0$, le membre de gauche vaut $2$ et le membre de droite vaut $0$.

**Étape 3 — Conclure.**
L'égalité proposée est donc fausse en général. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la factorisation.**
$\cos(3\theta)+\cos\theta = 2\cos\frac{3\theta+\theta}{2}\cos\frac{3\theta-\theta}{2} = 2\cos(2\theta)\cos\theta$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est $2\sin(2\theta)\sin\theta = \cos\theta-\cos(3\theta)$, qui est l'opposé de la somme. La proposition C mélange cosinus et sinus. La proposition D est $2\sin(2\theta)\cos\theta = \sin(3\theta)+\sin\theta$.

**Étape 3 — Vérifier pour $\theta = 0$.**
$\cos 0+\cos 0 = 2$ et $2\cos 0\cos 0 = 2$. Le résultat est confirmé.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos(2\theta)\cos\theta$ ».`,
    r`**Étape 1 — Factoriser.**
$\sin\frac{\pi}{3}+\sin\frac{2\pi}{3} = 2\sin\frac{\frac{\pi}{3}+\frac{2\pi}{3}}{2}\cos\frac{\frac{\pi}{3}-\frac{2\pi}{3}}{2} = 2\sin\frac{\pi}{2}\cos\left(-\frac{\pi}{6}\right)$.

**Étape 2 — Calculer.**
$\sin\frac{\pi}{2} = 1$ et $\cos\left(-\frac{\pi}{6}\right) = \cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, donc la somme vaut $2\times1\times\frac{\sqrt3}{2} = \sqrt3$.

**Étape 3 — Donner la valeur décimale.**
$\sqrt3\approx1{,}732$. On peut vérifier directement : $\sin\frac{\pi}{3} = \sin\frac{2\pi}{3} = \frac{\sqrt3}{2}$, donc la somme vaut $\sqrt3$.

> **Conclusion.** On obtient $\sin\frac{\pi}{3}+\sin\frac{2\pi}{3}\approx\boxed{1{,}732}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$ : A est vraie. $\sin(3\theta)-\sin\theta = 2\sin\theta\cos(2\theta)$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$\sin\theta+\sin(3\theta) = 2\sin(2\theta)\cos\theta$, donc $\sin\theta+\sin(2\theta)+\sin(3\theta) = \sin(2\theta)(1+2\cos\theta)$ : C est vraie. La proposition D est fausse : pour $\theta = \frac{\pi}{4}$, le membre de gauche vaut $\sin\frac{3\pi}{4}-\sin\frac{\pi}{4} = 0$ alors que $2\cos\frac{\pi}{4}\sin\frac{\pi}{2} = \sqrt2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(3\theta)+\cos\theta = 2\cos(2\theta)\cos\theta$ », B : « $\sin(3\theta)-\sin\theta = 2\sin\theta\cos(2\theta)$ » et C : « $\sin\theta+\sin(2\theta)+\sin(3\theta) = \sin(2\theta)(1+2\cos\theta)$ ».`,
    r`**Étape 1 — Calculer directement.**
$\cos\frac{\pi}{3} = \frac12$ et $\cos\frac{2\pi}{3} = -\frac12$, donc $\cos\frac{\pi}{3}+\cos\frac{2\pi}{3} = \frac12-\frac12 = 0$.

**Étape 2 — Vérifier par la factorisation.**
$\cos\frac{\pi}{3}+\cos\frac{2\pi}{3} = 2\cos\frac{\pi}{2}\cos\left(-\frac{\pi}{6}\right) = 2\times0\times\frac{\sqrt3}{2} = 0$.

**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat : $0$.

> **Conclusion.** On obtient $\cos\frac{\pi}{3}+\cos\frac{2\pi}{3} = \boxed{0}$.`,
    r`**Étape 1 — Factoriser la différence.**
$\sin(3\theta)-\sin\theta = 2\sin\frac{3\theta-\theta}{2}\cos\frac{3\theta+\theta}{2} = 2\sin\theta\cos(2\theta)$.

**Étape 2 — Résoudre l'équation.**
$\sin(3\theta) = \sin\theta$ équivaut à $2\sin\theta\cos(2\theta) = 0$, donc $\sin\theta = 0$ ou $\cos(2\theta) = 0$. La première condition donne $\theta = k\pi$ ; la seconde donne $2\theta = \frac{\pi}{2}+k\pi$, soit $\theta = \frac{\pi}{4}+\frac{k\pi}{2}$.

**Étape 3 — Chercher la plus petite solution positive.**
Les solutions positives sont $\frac{\pi}{4}$, $\frac{\pi}{2}$, $\frac{3\pi}{4}$, $\pi$, etc. La plus petite est $\frac{\pi}{4}$. On vérifie : $\sin\frac{3\pi}{4} = \frac{\sqrt2}{2} = \sin\frac{\pi}{4}$. La réponse est « pi/4 ».

> **Conclusion.** La réponse est « pi/4 ».`,
  ],
  "exp-complexes-geometrie-p3-s6": [
    r`**Étape 1 — Réduire le membre de gauche.**
Pour $(a,b)\ne(0,0)$, on pose $R = \sqrt{a^2+b^2}$ et $\varphi$ tel que $\cos\varphi = \frac{a}{R}$ et $\sin\varphi = \frac{b}{R}$. Alors $a\cos\theta+b\sin\theta = R\cos(\theta-\varphi)$.

**Étape 2 — Écrire l'équation réduite.**
L'équation $a\cos\theta+b\sin\theta = c$ devient $R\cos(\theta-\varphi) = c$. Comme $R > 0$, on divise par $R$ : $\cos(\theta-\varphi) = \frac{c}{R}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B utilise un sinus au lieu d'un cosinus. La proposition C comporte $\theta+\varphi$ au lieu de $\theta-\varphi$. La proposition D multiplie par $R$ au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition A : « $R\cos(\theta-\varphi) = c$, soit $\cos(\theta-\varphi) = \frac{c}{R}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
Ici $a = 1$ et $b = \sqrt3$, donc $R = \sqrt{1+3} = 2$. On cherche $\varphi$ tel que $\cos\varphi = \frac12$ et $\sin\varphi = \frac{\sqrt3}{2}$, d'où $\varphi = \frac{\pi}{3}$. Ainsi $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre l'équation.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = 1$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = \frac12$, donc $\theta-\frac{\pi}{3}\equiv\frac{\pi}{3}$ ou $\theta-\frac{\pi}{3}\equiv-\frac{\pi}{3}\pmod{2\pi}$. Ainsi $\theta\equiv\frac{2\pi}{3}$ ou $\theta\equiv0\pmod{2\pi}$.

**Étape 3 — Compter dans $[0\,;\,2\pi[$.**
Les solutions sont $0$ et $\frac{2\pi}{3}$, soit deux solutions.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions dans $[0\,;\,2\pi[$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, car $\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$. Donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = 1$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = \frac12$, donc $\theta-\frac{\pi}{3}\equiv\pm\frac{\pi}{3}\pmod{2\pi}$. On obtient $\theta\equiv\frac{2\pi}{3}$ ou $\theta\equiv0\pmod{2\pi}$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Dans $[0\,;\,2\pi[$, l'ensemble des solutions est $\{0\,;\,\frac{2\pi}{3}\}$. C'est la proposition C. La proposition A oublie $0$ et donne $\frac{\pi}{3}$, qui ne convient pas. La proposition B oublie $0$. La proposition D donne $\frac{4\pi}{3}$, qui ne convient pas.

> **Conclusion.** La bonne réponse est la proposition C : « $\{0\,;\,\frac{2\pi}{3}\}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
Pour toutes les équations proposées, $R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$. Cette expression décrit l'intervalle $[-2\,;\,2]$.

**Étape 2 — Étudier chaque équation.**
$\cos\theta+\sqrt3\sin\theta = 1$ : comme $1\in[-2\,;\,2]$, il y a des solutions ($\theta\equiv0$ ou $\frac{2\pi}{3}$). $\cos\theta+\sqrt3\sin\theta = 2$ : $2$ est le maximum, atteint pour $\theta\equiv\frac{\pi}{3}$. $\cos\theta+\sqrt3\sin\theta = -2$ : $-2$ est le minimum, atteint pour $\theta\equiv\frac{4\pi}{3}$.

**Étape 3 — Éliminer D.**
$\cos\theta+\sqrt3\sin\theta = 3$ est impossible car $3 > 2$ : D n'a pas de solution.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\theta+\sqrt3\sin\theta = 1$ », B : « $\cos\theta+\sqrt3\sin\theta = 2$ » et C : « $\cos\theta+\sqrt3\sin\theta = -2$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
L'équation devient $2\cos\left(\theta-\frac{\pi}{3}\right) = 2$, soit $\cos\left(\theta-\frac{\pi}{3}\right) = 1$. Donc $\theta-\frac{\pi}{3}\equiv0\pmod{2\pi}$, c'est-à-dire $\theta\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 3 — Donner la valeur décimale.**
Dans $[0\,;\,2\pi[$, l'unique solution est $\frac{\pi}{3}\approx1{,}047$. On vérifie : $\cos\frac{\pi}{3}+\sqrt3\sin\frac{\pi}{3} = \frac12+\sqrt3\times\frac{\sqrt3}{2} = \frac12+\frac32 = 2$.

> **Conclusion.** La solution vaut environ $\boxed{1{,}047}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
Ici $a = 1$ et $b = -1$, donc $R = \sqrt{1^2+(-1)^2} = \sqrt2$. On cherche $\varphi$ tel que $\cos\varphi = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ et $\sin\varphi = -\frac{1}{\sqrt2} = -\frac{\sqrt2}{2}$. On peut choisir $\varphi = -\frac{\pi}{4}$. Ainsi $\cos\theta-\sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$.

**Étape 2 — Résoudre.**
$\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$ équivaut à $\cos\left(\theta+\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$, donc $\theta+\frac{\pi}{4}\equiv\pm\frac{\pi}{4}\pmod{2\pi}$. On obtient $\theta\equiv0$ ou $\theta\equiv-\frac{\pi}{2}\equiv\frac{3\pi}{2}\pmod{2\pi}$.

**Étape 3 — Conclure.**
Dans $[0\,;\,2\pi[$, l'ensemble des solutions est $\{0\,;\,\frac{3\pi}{2}\}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,\frac{3\pi}{2}\}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\cos\theta-\sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$.

**Étape 2 — Résoudre.**
$\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$ équivaut à $\cos\left(\theta+\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$, donc $\theta+\frac{\pi}{4}\equiv\frac{\pi}{4}$ ou $\theta+\frac{\pi}{4}\equiv-\frac{\pi}{4}\pmod{2\pi}$. Ainsi $\theta\equiv0$ ou $\theta\equiv-\frac{\pi}{2}\equiv\frac{3\pi}{2}\pmod{2\pi}$.

**Étape 3 — Calculer la somme.**
Dans $[0\,;\,2\pi[$, les solutions sont $0$ et $\frac{3\pi}{2}$. Leur somme vaut $\frac{3\pi}{2}\approx4{,}712$.

> **Conclusion.** La somme des solutions vaut environ $\boxed{4{,}712}$.`,
    r`**Étape 1 — Vérifier A et B.**
En réduisant, $\cos\theta-\sin\theta = \sqrt2\cos\left(\theta+\frac{\pi}{4}\right)$, donc l'équation est équivalente à $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$ : A est vraie. Les solutions dans $[0\,;\,2\pi[$ sont $0$ et $\frac{3\pi}{2}$ : il y en a exactement deux, B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Pour $\theta = 0$ : $\cos0-\sin0 = 1-0 = 1$ : C est vraie. Pour $\theta = \frac{3\pi}{2}$ : $\cos\frac{3\pi}{2}-\sin\frac{3\pi}{2} = 0-(-1) = 1$, donc $\frac{3\pi}{2}$ est bien une solution : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « l'équation est équivalente à $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right) = 1$ », B : « l'équation admet exactement deux solutions dans $[0\,;\,2\pi[$ » et C : « $0$ est une solution ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$\sin\theta+\cos\theta = \cos\theta+\sin\theta = \sqrt2\cos\left(\theta-\frac{\pi}{4}\right)$.

**Étape 2 — Résoudre.**
$\sqrt2\cos\left(\theta-\frac{\pi}{4}\right) = 1$ équivaut à $\cos\left(\theta-\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$, donc $\theta-\frac{\pi}{4}\equiv\frac{\pi}{4}$ ou $\theta-\frac{\pi}{4}\equiv-\frac{\pi}{4}\pmod{2\pi}$. Ainsi $\theta\equiv\frac{\pi}{2}$ ou $\theta\equiv0\pmod{2\pi}$.

**Étape 3 — Calculer la somme.**
Dans $[0\,;\,2\pi[$, les solutions sont $0$ et $\frac{\pi}{2}$. Leur somme vaut $\frac{\pi}{2}\approx1{,}571$.

> **Conclusion.** La somme des solutions vaut environ $\boxed{1{,}571}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Étudier l'équation.**
L'équation $\cos\theta+\sqrt3\sin\theta = 3$ devient $2\cos\left(\theta-\frac{\pi}{3}\right) = 3$, soit $\cos\left(\theta-\frac{\pi}{3}\right) = \frac32$. Or $\frac32 > 1$ et un cosinus est toujours compris entre $-1$ et $1$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution réelle. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
Ici $R = \sqrt{3^2+4^2} = \sqrt{9+16} = 5$. On choisit $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$. Alors $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$.

**Étape 2 — Résoudre.**
L'équation devient $5\cos(\theta-\varphi) = 5$, soit $\cos(\theta-\varphi) = 1$. Donc $\theta-\varphi\equiv0\pmod{2\pi}$, c'est-à-dire $\theta\equiv\varphi\pmod{2\pi}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\cos(\theta-\varphi) = 0$. La proposition B donnerait $\cos(\theta-\varphi) = -1$. La proposition C donnerait $\cos(\theta+\varphi) = 1$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta\equiv\varphi\pmod{2\pi}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = 0$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = 0$, donc $\theta-\frac{\pi}{3}\equiv\frac{\pi}{2}$ ou $\theta-\frac{\pi}{3}\equiv-\frac{\pi}{2}\pmod{2\pi}$. Ainsi $\theta\equiv\frac{5\pi}{6}$ ou $\theta\equiv-\frac{\pi}{6}\equiv\frac{11\pi}{6}\pmod{2\pi}$.

**Étape 3 — Donner la plus petite solution.**
Dans $[0\,;\,2\pi[$, les solutions sont $\frac{5\pi}{6}\approx2{,}618$ et $\frac{11\pi}{6}\approx5{,}760$. La plus petite est $\frac{5\pi}{6}\approx2{,}618$.

> **Conclusion.** La plus petite solution vaut environ $\boxed{2{,}618}$.`,
    r`**Étape 1 — Vérifier A et B.**
$R = \sqrt{3^2+4^2} = 5$ : A est vraie. Avec $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$, on a $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$, donc l'équation devient $5\cos(\theta-\varphi) = 5$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$5\cos(\theta-\varphi) = 5$ équivaut à $\cos(\theta-\varphi) = 1$, donc $\theta\equiv\varphi\pmod{2\pi}$ : C est vraie. Comme $\theta = \varphi$ est solution, l'équation admet bien des solutions : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $R = 5$ », B : « l'équation est équivalente à $5\cos(\theta-\varphi) = 5$ avec $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$ » et C : « les solutions sont $\theta\equiv\varphi\pmod{2\pi}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{3^2+4^2} = 5$. On choisit $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$, d'où $\varphi = \arctan\frac43\approx0{,}9273$. Alors $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$.

**Étape 2 — Résoudre.**
$5\cos(\theta-\varphi) = 0$ équivaut à $\cos(\theta-\varphi) = 0$, donc $\theta-\varphi\equiv\frac{\pi}{2}$ ou $\theta-\varphi\equiv-\frac{\pi}{2}\pmod{2\pi}$. Ainsi $\theta\equiv\varphi+\frac{\pi}{2}\approx2{,}498$ ou $\theta\equiv\varphi-\frac{\pi}{2}\approx-0{,}6435\equiv5{,}6397\pmod{2\pi}$.

**Étape 3 — Donner la plus petite solution.**
Dans $[0\,;\,2\pi[$, les solutions sont environ $2{,}498$ et $5{,}640$. La plus petite est $2{,}498$.

> **Conclusion.** La plus petite solution vaut environ $\boxed{2{,}498}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{3^2+4^2} = 5$. On choisit $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$. Alors $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$.

**Étape 2 — Résoudre.**
L'équation $3\cos\theta+4\sin\theta = 5$ devient $5\cos(\theta-\varphi) = 5$, soit $\cos(\theta-\varphi) = 1$. Donc $\theta-\varphi\equiv0\pmod{2\pi}$, c'est-à-dire $\theta\equiv\varphi\pmod{2\pi}$.

**Étape 3 — Conclure.**
Il existe bien des solutions réelles, par exemple $\theta = \varphi$ où $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = -2$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = -1$, donc $\theta-\frac{\pi}{3}\equiv\pi\pmod{2\pi}$. Ainsi $\theta\equiv\frac{4\pi}{3}\pmod{2\pi}$.

**Étape 3 — Conclure.**
Dans $[0\,;\,2\pi[$, l'ensemble des solutions est $\{\frac{4\pi}{3}\}$. C'est la proposition A. La proposition B donnerait $\cos = -\frac12$, la proposition C $\cos = \frac12$ et la proposition D $\cos = \frac12$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{\frac{4\pi}{3}\}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = -2$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = -1$, donc $\theta-\frac{\pi}{3}\equiv\pi\pmod{2\pi}$, soit $\theta\equiv\frac{4\pi}{3}\pmod{2\pi}$.

**Étape 3 — Donner la valeur décimale.**
Dans $[0\,;\,2\pi[$, l'unique solution est $\frac{4\pi}{3}\approx4{,}189$. On vérifie : $\cos\frac{4\pi}{3}+\sqrt3\sin\frac{4\pi}{3} = -\frac12+\sqrt3\times\left(-\frac{\sqrt3}{2}\right) = -\frac12-\frac32 = -2$.

> **Conclusion.** La solution vaut environ $\boxed{4{,}189}$.`,
    r`**Étape 1 — Vérifier A et B.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ : A est vraie. Avec $\varphi = \frac{\pi}{3}$, on a $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$, donc l'équation devient $2\cos\left(\theta-\frac{\pi}{3}\right) = -2$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$2\cos\left(\theta-\frac{\pi}{3}\right) = -2$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = -1$, donc $\theta-\frac{\pi}{3}\equiv\pi\pmod{2\pi}$, soit $\theta\equiv\frac{4\pi}{3}\pmod{2\pi}$ : C est vraie. Dans $[0\,;\,2\pi[$, il n'y a qu'une seule solution, $\frac{4\pi}{3}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $R = 2$ », B : « l'équation est équivalente à $2\cos\left(\theta-\frac{\pi}{3}\right) = -2$ » et C : « les solutions sont $\theta\equiv\frac{4\pi}{3}\pmod{2\pi}$ ».`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{3^2+4^2} = 5$. On choisit $\varphi$ tel que $\cos\varphi = \frac35$ et $\sin\varphi = \frac45$, d'où $\varphi = \arctan\frac43\approx0{,}9273$. Alors $3\cos\theta+4\sin\theta = 5\cos(\theta-\varphi)$.

**Étape 2 — Résoudre.**
$5\cos(\theta-\varphi) = -5$ équivaut à $\cos(\theta-\varphi) = -1$, donc $\theta-\varphi\equiv\pi\pmod{2\pi}$, c'est-à-dire $\theta\equiv\varphi+\pi\pmod{2\pi}$.

**Étape 3 — Donner la valeur décimale.**
Dans $[0\,;\,2\pi[$, l'unique solution est $\varphi+\pi\approx0{,}9273+3{,}1416 = 4{,}0689\approx4{,}069$. On vérifie : $\cos(\varphi+\pi) = -\frac35$ et $\sin(\varphi+\pi) = -\frac45$, donc $3\cos\theta+4\sin\theta = -\frac95-\frac{16}{5} = -5$.

> **Conclusion.** La solution vaut environ $\boxed{4{,}069}$.`,
    r`**Étape 1 — Réduire le membre de gauche.**
$R = \sqrt{1^2+(\sqrt3)^2} = 2$ et $\varphi = \frac{\pi}{3}$, donc $\cos\theta+\sqrt3\sin\theta = 2\cos\left(\theta-\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre.**
L'équation $2\cos\left(\theta-\frac{\pi}{3}\right) = 2$ équivaut à $\cos\left(\theta-\frac{\pi}{3}\right) = 1$, donc $\theta-\frac{\pi}{3}\equiv0\pmod{2\pi}$, c'est-à-dire $\theta\equiv\frac{\pi}{3}\pmod{2\pi}$.

**Étape 3 — Vérifier.**
Dans $[0\,;\,2\pi[$, la solution est $\frac{\pi}{3}$. On vérifie : $\cos\frac{\pi}{3}+\sqrt3\sin\frac{\pi}{3} = \frac12+\sqrt3\times\frac{\sqrt3}{2} = \frac12+\frac32 = 2$. La réponse est « pi/3 ».

> **Conclusion.** La réponse est « pi/3 ».`,
  ],
  "exp-complexes-geometrie-p4-s0": [
    r`**Étape 1 — Relire la définition.**
Pour $n\ge2$ et $z_0\in\mathbb{C}^*$, les racines $n$-ièmes de $z_0$ sont les solutions dans $\mathbb{C}$ de l'équation $z^n=z_0$.

**Étape 2 — Appliquer au cas $z^3=8$.**
Ici $n=3$ et $z_0=8\ne0$. L'équation $z^3=8$ possède donc exactement $3$ solutions distinctes. Le réel $2$ en fait partie puisque $2^3=8$ ; les deux autres sont $2e^{i2\pi/3}$ et $2e^{i4\pi/3}$.

**Étape 3 — Conclure.**
Le nombre cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la définition.**
Soit $n\ge2$ un entier et $z_0\in\mathbb{C}^*$. On appelle racines $n$-ièmes de $z_0$ les solutions dans $\mathbb{C}$ de l'équation $z^n=z_0$.

**Étape 2 — Comparer les propositions.**
L'équation $z^n=z_0$ correspond à la proposition C. La proposition A est une équation du premier degré, la proposition B correspond au cas $z_0=0$ et la proposition D est une équation du premier degré en $z$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $z^n=z_0$ ».`,
    r`**Étape 1 — Vérifier l'égalité.**
Pour $z=1$, on a $z^4=1^4=1$. Le nombre $1$ est donc bien solution de l'équation $z^4=1$.

**Étape 2 — Utiliser le vocabulaire.**
L'équation $z^4=1$ a pour inconnue $z$ et pour second membre $1\ne0$. Ses solutions sont par définition les racines quatrièmes de $1$. Comme $1$ en est une solution, la réponse est positive.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $1^4=1$, donc $1$ est une racine quatrième de $1$.`,
    r`**Étape 1 — Calculer $i^2$.**
On sait que $i^2=-1$.

**Étape 2 — Élever au carré pour obtenir $i^4$.**
On a $i^4=(i^2)^2=(-1)^2=1$. Le nombre $i$ vérifie donc $i^4=1$ : c'est bien une racine quatrième de $1$, comme l'affirme l'énoncé. Les quatre racines quatrièmes de $1$ sont d'ailleurs $1$, $i$, $-1$ et $-i$, et elles vérifient toutes $z^4=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le théorème du cours.**
Si $z_0\in\mathbb{C}^*$ et $n\ge2$, l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes dans $\mathbb{C}$.

**Étape 2 — Identifier la proposition.**
L'affirmation « exactement $n$ solutions distinctes » correspond à la proposition A. Les propositions B, C et D contredisent ce théorème. Par exemple, $z^3=8$ admet bien trois solutions : $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « exactement $n$ solutions distinctes ».`,
    r`**Étape 1 — Identifier $n$ et $z_0$.**
L'équation $z^5=1+i$ est de la forme $z^n=z_0$ avec $n=5$ et $z_0=1+i$.

**Étape 2 — Vérifier l'hypothèse.**
Le nombre $z_0=1+i$ est non nul, car sa partie réelle vaut $1\ne0$ et sa partie imaginaire vaut $1\ne0$. Le théorème du cours s'applique donc : l'équation possède exactement $5$ solutions distinctes dans $\mathbb{C}$.

**Étape 3 — Conclure.**
Le nombre cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $(2i)^3$.**
On a $(2i)^3=2^3\times i^3=8\times(-i)=-8i$, puisque $i^3=i^2\times i=-i$.

**Étape 2 — Identifier le second membre.**
L'égalité $(2i)^3=-8i$ signifie que $2i$ est une racine cubique de $-8i$, ce qui correspond à la proposition B. La proposition A est fausse car le cube de $2i$ vaut $-8i$ et non $8i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-8i$ ».`,
    r`**Étape 1 — Calculer le cube de $2i$.**
On a $(2i)^3=2^3\times i^3=8\times(-i)=-8i$.

**Étape 2 — Comparer à $8i$.**
Le nombre $-8i$ est différent de $8i$ : en effet, leurs parties imaginaires respectives sont $-8$ et $8$. Le nombre $2i$ n'est donc pas solution de $z^3=8i$. En revanche, $(-2i)^3=-8i^3=8i$, donc $-2i$ est la racine réelle de cette équation.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : $(2i)^3=-8i\ne8i$.`,
    r`**Étape 1 — Résoudre $z^4=1$.**
Un nombre complexe $z$ vérifie $z^4=1$ si et seulement s'il fait partie des racines quatrièmes de l'unité, à savoir $1$, $i$, $-1$ et $-i$.

**Étape 2 — Vérifier les propositions.**
On a $1^4=1$, $i^4=1$ et $(-1)^4=1$ : A, B et D sont donc des racines quatrièmes de $1$. En revanche, $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4\ne1$ : la proposition C est fausse.

**Étape 3 — Conclure.**
Les nombres A, B et D conviennent, C est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ », la proposition B : « $i$ » et la proposition D : « $-1$ ».`,
    r`**Étape 1 — Identifier $n$ et $z_0$.**
L'équation $z^6=-1$ s'écrit $z^n=z_0$ avec $n=6$ et $z_0=-1$.

**Étape 2 — Appliquer le théorème.**
Le second membre $z_0=-1$ est non nul. L'équation admet donc exactement $6$ solutions distinctes dans $\mathbb{C}$, ce qui correspond à la proposition D. Les propositions A, B et C sont fausses : le nombre de racines $n$-ièmes d'un nombre non nul est toujours égal à $n$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Calculer $(\sqrt3+i)^2$.**
On a $(\sqrt3+i)^2=3+2i\sqrt3+i^2=3+2i\sqrt3-1=2+2i\sqrt3$.

**Étape 2 — Multiplier par $\sqrt3+i$.**
Ainsi $(\sqrt3+i)^3=(2+2i\sqrt3)(\sqrt3+i)=2\sqrt3+2i+6i+2i^2\sqrt3=2\sqrt3+8i-2\sqrt3=8i$. Ce nombre est un imaginaire pur.

**Étape 3 — Lire la partie imaginaire et conclure.**
La partie imaginaire de $(\sqrt3+i)^3$ vaut $8$ : le nombre $\sqrt3+i$ est donc une racine cubique de $8i$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Caractériser une racine cubique de l'unité.**
Un nombre complexe $\omega$ est une racine cubique de l'unité si et seulement si $\omega^3=1$.

**Étape 2 — Tester les propositions.**
On a $1^3=1$. Pour $j=e^{i2\pi/3}$, on a $j^3=e^{i2\pi}=1$, donc $j$ convient. De même, $(j^2)^3=(j^3)^2=1$, donc $j^2$ convient. En revanche, $(-1)^3=-1\ne1$ : le nombre $-1$ n'est pas une racine cubique de l'unité. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Élever au carré.**
Ainsi $(1+i)^4=(2i)^2=4i^2=-4$. Le nombre $1+i$ vérifie donc l'équation $z^4=-4$ : c'est une racine quatrième de $-4$. On peut vérifier que $-4$ est bien non nul, donc l'équation $z^4=-4$ admet exactement quatre solutions distinctes, dont $1+i$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(1+i)^2=2i$, donc $(1+i)^4=-4$.`,
    r`**Étape 1 — Vérifier le réel $2$.**
On a $2^3=8$, donc $2$ est une racine cubique de $8$ : la proposition A est vraie.

**Étape 2 — Vérifier les deux autres nombres complexes.**
On a $-1+i\sqrt3=2e^{i2\pi/3}$, donc $(-1+i\sqrt3)^3=8e^{i2\pi}=8$. De même, $-1-i\sqrt3=2e^{i4\pi/3}$, donc $(-1-i\sqrt3)^3=8e^{i4\pi}=8$. B et D sont vraies. Enfin $(2i)^3=-8i\ne8$, donc C est fausse.

**Étape 3 — Conclure.**
Les nombres A, B et D conviennent, C est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2$ », la proposition B : « $-1+i\sqrt3$ » et la proposition D : « $-1-i\sqrt3$ ».`,
    r`**Étape 1 — Calculer $(1-i)^2$.**
On a $(1-i)^2=1-2i+i^2=1-2i-1=-2i$.

**Étape 2 — Élever au carré.**
Ainsi $(1-i)^4=(-2i)^2=4i^2=4\times(-1)=-4$. Le nombre $1-i$ est donc une racine quatrième de $-4$, comme $1+i$, $-1+i$ et $-1-i$. On peut vérifier que $(1-i)^2=-2i$ et que $(-2i)^2=4i^2=-4$. Le résultat est bien un nombre réel négatif.

**Étape 3 — Conclure.**
La valeur cherchée est $-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Utiliser la forme exponentielle.**
Pour tout nombre complexe $z=re^{i\theta}$, on a $z^3=r^3e^{i3\theta}$. Ici $r=2$ et $\theta=\frac{\pi}{3}$.

**Étape 2 — Calculer.**
Ainsi $(2e^{i\pi/3})^3=2^3e^{i\pi}=8\times(-1)=-8$. Le résultat est un nombre réel négatif : sa partie imaginaire est nulle.

**Étape 3 — Conclure.**
La partie réelle cherchée est $-8$.

> **Conclusion.** La valeur cherchée est $\boxed{-8}$.`,
    r`**Étape 1 — Analyser l'équation.**
On a $z^3=8i$, avec $n=3$ et $z_0=8i\ne0$. Le théorème du cours affirme que cette équation admet exactement $3$ solutions distinctes dans $\mathbb{C}$.

**Étape 2 — Identifier l'erreur de l'élève.**
Les solutions sont $\sqrt3+i$, $-\sqrt3+i$ et $-2i$. Il n'existe pas de fonction racine cubique unique sur $\mathbb{C}$ : le symbole $\sqrt[3]{8i}$ ne désigne donc pas un nombre bien défini. Le raisonnement de l'élève est faux pour cette raison, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « car il n'existe pas de fonction racine cubique unique sur $\mathbb{C}$ : l'équation possède toujours trois solutions distinctes ».`,
    r`**Étape 1 — Identifier $n$ et $z_0$.**
L'équation $z^4=2$ est de la forme $z^n=z_0$ avec $n=4$ et $z_0=2$.

**Étape 2 — Appliquer le théorème.**
Le nombre $z_0=2$ est non nul. L'équation admet donc exactement $4$ solutions distinctes dans $\mathbb{C}$ : ce sont $2^{1/4}e^{ik\pi/2}$ pour $k=0,1,2,3$. L'affirmation est donc vraie.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $z^4=2$ admet exactement quatre solutions distinctes dans $\mathbb{C}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est vraie : c'est le théorème sur les racines $n$-ièmes d'un nombre non nul. C est vraie : si $z=0$, alors $z^n=0\ne z_0$. D est vraie : c'est le cas particulier $z_0=1$, qui est non nul.

**Étape 2 — Réfuter B.**
B est fausse : les racines $n$-ièmes de $z_0$ n'ont pas toutes pour module $1$. Par exemple, les solutions de $z^4=16$ sont $2$, $-2$, $2i$ et $-2i$, qui ont pour module $2$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes », la proposition C : « si $z$ est solution de $z^n=z_0$, alors $z\ne0$ » et la proposition D : « l'équation $z^n=1$ admet exactement $n$ solutions distinctes ».`,
    r`**Étape 1 — Simplifier la base.**
On a $\sqrt2\,e^{i\pi/4}=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=1+i$.

**Étape 2 — Calculer la puissance huitième.**
Ainsi $(\sqrt2\,e^{i\pi/4})^8=(1+i)^8$. Or $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4$, puis $(1+i)^8=(-4)^2=16$. On peut aussi écrire directement $(\sqrt2)^8e^{i2\pi}=16\times1=16$.

**Étape 3 — Conclure.**
La valeur cherchée est $16$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
  ],
  "exp-complexes-geometrie-p4-s1": [
    r`**Étape 1 — Identifier $z_0$ et $n$.**
On résout $z^2=9$, donc $z_0=9=9e^{i\cdot0}$ et $n=2$. Le module de $z_0$ est $r_0=9$.

**Étape 2 — Appliquer la formule du module.**
Les racines $n$-ièmes de $z_0$ ont pour module $r_0^{1/n}=9^{1/2}=3$. On retrouve bien les solutions $3$ et $-3$, dont le module vaut $|3|=|-3|=3$.

**Étape 3 — Conclure.**
Le module cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Si $z_0=r_0e^{i\theta_0}$ avec $r_0>0$ et $n\ge2$, les racines $n$-ièmes de $z_0$ sont les $n$ nombres $\zeta_k=r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$ pour $k=0,1,\dots,n-1$.

**Étape 2 — Comparer les propositions.**
Cette formule correspond à la proposition C. La proposition A utilise $r_0^n$ au lieu de $r_0^{1/n}$, la proposition B oublie les $2k\pi$ et la proposition D oublie de diviser par $n$ dans l'exponentielle.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$, $k=0,\dots,n-1$ ».`,
    r`**Étape 1 — Calculer le cube de $2e^{i\pi/6}$.**
On utilise $(re^{i\theta})^3=r^3e^{i3\theta}$. Ici $r=2$ et $\theta=\frac{\pi}{6}$, donc $(2e^{i\pi/6})^3=2^3e^{i\pi/2}=8e^{i\pi/2}$.

**Étape 2 — Reconnaître $8i$.**
Or $e^{i\pi/2}=i$, donc $(2e^{i\pi/6})^3=8i$. Le nombre $2e^{i\pi/6}$ est bien solution de $z^3=8i$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(2e^{i\pi/6})^3=8e^{i\pi/2}=8i$.`,
    r`**Étape 1 — Relier $r$ à $z_0$.**
On cherche le réel positif $r$ tel que $r^4=16$. C'est par définition $r=16^{1/4}$, la racine quatrième positive de $16$.

**Étape 2 — Calculer.**
On sait que $2^4=16$. Comme la fonction $x\mapsto x^4$ est strictement croissante sur $[0,+\infty)$, $2$ est l'unique réel positif dont la puissance quatrième vaut $16$. On peut aussi écrire $16^{1/4}=(2^4)^{1/4}=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire $4i$ sous forme exponentielle.**
On a $|4i|=4$ et $\arg(4i)\equiv\frac{\pi}{2}$, donc $4i=4e^{i\pi/2}$.

**Étape 2 — Appliquer la formule des racines carrées.**
Avec $n=2$, $r_0=4$ et $\theta_0=\frac{\pi}{2}$, on obtient $\zeta_k=4^{1/2}e^{i\frac{\pi/2+2k\pi}{2}}=2e^{i(\pi/4+k\pi)}$ pour $k=0,1$. Donc $\zeta_0=2e^{i\pi/4}=\sqrt2+i\sqrt2$ et $\zeta_1=2e^{i5\pi/4}=-\sqrt2-i\sqrt2$. Cela correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt2+i\sqrt2$ et $-\sqrt2-i\sqrt2$ ».`,
    r`**Étape 1 — Écrire la racine sous forme algébrique.**
On a $2e^{i2\pi/3}=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)=2\left(-\frac12+i\frac{\sqrt3}{2}\right)=-1+i\sqrt3$.

**Étape 2 — Lire la partie réelle et vérifier.**
La partie réelle est donc $-1$, et la partie imaginaire vaut $\sqrt3$. On peut vérifier que c'est bien une racine cubique de $8$ : $(-1+i\sqrt3)^3=2^3e^{i2\pi}=8$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier $r_0$, $\theta_0$ et $n$.**
On a $z_0=16e^{i\pi}$, donc $r_0=16$, $\theta_0=\pi$ et $n=4$. La racine quatrième positive de $16$ vaut $16^{1/4}=2$.

**Étape 2 — Calculer les arguments.**
Les arguments des racines sont $\frac{\pi+2k\pi}{4}=\frac{\pi}{4}+\frac{k\pi}{2}$ pour $k=0,1,2,3$, soit $\frac{\pi}{4}$, $\frac{3\pi}{4}$, $\frac{5\pi}{4}$ et $\frac{7\pi}{4}$. Les racines sont donc $2e^{i\pi/4}$, $2e^{i3\pi/4}$, $2e^{i5\pi/4}$ et $2e^{i7\pi/4}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2e^{i\pi/4}$, $2e^{i3\pi/4}$, $2e^{i5\pi/4}$, $2e^{i7\pi/4}$ ».`,
    r`**Étape 1 — Calculer les racines cubiques de $8i$.**
On a $8i=8e^{i\pi/2}$. Les racines sont $2e^{i\frac{\pi/2+2k\pi}{3}}=2e^{i(\pi/6+2k\pi/3)}$ pour $k=0,1,2$, soit $2e^{i\pi/6}$, $2e^{i5\pi/6}$ et $2e^{i3\pi/2}=-2i$.

**Étape 2 — Comparer avec les nombres proposés.**
Les nombres $2$, $2e^{i2\pi/3}$ et $2e^{i4\pi/3}$ sont les racines cubiques de $8$, et non de $8i$. L'énoncé est donc faux.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : les racines cubiques de $8i$ sont $2e^{i\pi/6}$, $2e^{i5\pi/6}$ et $-2i$.`,
    r`**Étape 1 — Écrire $27$ sous forme exponentielle.**
On a $27=27e^{i\cdot0}$, donc $r_0=27$, $\theta_0=0$ et $n=3$. La racine cubique positive de $27$ est $3$.

**Étape 2 — Calculer les trois racines.**
Les racines sont $3e^{i\frac{2k\pi}{3}}$ pour $k=0,1,2$, soit $3$, $3e^{i2\pi/3}=-\frac32+i\frac{3\sqrt3}{2}$ et $3e^{i4\pi/3}=-\frac32-i\frac{3\sqrt3}{2}$. Les propositions A, B et D conviennent. La proposition C, $-3$, est fausse car $(-3)^3=-27\ne27$.

**Étape 3 — Conclure.**
Les nombres A, B et D conviennent, C est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3$ », la proposition B : « $-\frac32+i\frac{3\sqrt3}{2}$ » et la proposition D : « $-\frac32-i\frac{3\sqrt3}{2}$ ».`,
    r`**Étape 1 — Relire la formule du théorème.**
Les racines $n$-ièmes de $z_0=r_0e^{i\theta_0}$ sont $\zeta_k=r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$ pour $k=0,\dots,n-1$.

**Étape 2 — Calculer le module.**
L'exponentielle $e^{i\alpha}$ a pour module $1$ pour tout réel $\alpha$. Donc $|\zeta_k|=r_0^{1/n}$ pour tout $k$, ce qui correspond à la proposition D. La proposition A donnerait le module de $z_0$, la proposition B celui de $z_0^n$ et la proposition C est sans rapport.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $r_0^{1/n}$ ».`,
    r`**Étape 1 — Écrire la racine sous forme algébrique.**
On a $2e^{i\pi/3}=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$.

**Étape 2 — Vérifier et lire la partie réelle.**
La partie réelle est $1$, la partie imaginaire vaut $\sqrt3$. On peut vérifier que cette racine convient : $(2e^{i\pi/3})^6=2^6e^{i2\pi}=64$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire $-8i$ sous forme exponentielle.**
On a $|-8i|=8$ et $\arg(-8i)\equiv\frac{3\pi}{2}$, donc $-8i=8e^{i3\pi/2}$.

**Étape 2 — Appliquer la formule.**
Avec $n=3$, $r_0=8$ et $\theta_0=\frac{3\pi}{2}$, on obtient $\zeta_k=2e^{i\frac{3\pi/2+2k\pi}{3}}=2e^{i(\pi/2+2k\pi/3)}$. Pour $k=0$ : $2e^{i\pi/2}=2i$. Pour $k=1$ : $2e^{i7\pi/6}=-\sqrt3-i$. Pour $k=2$ : $2e^{i11\pi/6}=\sqrt3-i$. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2i$, $-\sqrt3-i$, $\sqrt3-i$ ».`,
    r`**Étape 1 — Calculer le module et un argument.**
On a $|-1+i\sqrt3|=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=2$. De plus $\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}{2}$, donc $-1+i\sqrt3=2e^{i2\pi/3}$.

**Étape 2 — Élever au cube.**
Ainsi $(-1+i\sqrt3)^3=2^3e^{i2\pi}=8\times1=8$. Le nombre $-1+i\sqrt3$ vérifie donc $z^3=8$ : c'est une racine cubique de $8$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $-1+i\sqrt3=2e^{i2\pi/3}$, donc son cube vaut $8$.`,
    r`**Étape 1 — Calculer les racines quatrièmes de $16$.**
On a $16=16e^{i0}$, donc $r_0^{1/4}=2$ et les arguments sont $\frac{2k\pi}{4}=\frac{k\pi}{2}$ pour $k=0,1,2,3$. Les racines sont donc $2$, $2i$, $-2$ et $-2i$.

**Étape 2 — Tester les propositions.**
Les nombres $2$, $-2i$ et $2i$ sont bien des racines quatrièmes de $16$ : A, C et D sont vraies. En revanche, $(1+i)^2=2i$, donc $(1+i)^4=(2i)^2=-4\ne16$ : la proposition B est fausse.

**Étape 3 — Conclure.**
Les nombres A, C et D conviennent, B est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2$ », la proposition C : « $-2i$ » et la proposition D : « $2i$ ».`,
    r`**Étape 1 — Écrire $-4$ sous forme exponentielle.**
On a $-4=4e^{i\pi}$. Pour $n=4$, le module des racines vaut $4^{1/4}=\sqrt2$.

**Étape 2 — Déterminer la racine d'argument $\frac{3\pi}{4}$.**
Les arguments sont $\frac{\pi+2k\pi}{4}=\frac{\pi}{4}+\frac{k\pi}{2}$, donc les racines sont $\sqrt2e^{i\pi/4}=1+i$, $\sqrt2e^{i3\pi/4}=-1+i$, $\sqrt2e^{i5\pi/4}=-1-i$ et $\sqrt2e^{i7\pi/4}=1-i$. Celle d'argument $\frac{3\pi}{4}$ est $-1+i$, de partie réelle $-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire $-64$ sous forme exponentielle.**
On a $-64=64e^{i\pi}$. Pour $n=4$, le module des racines vaut $64^{1/4}=2\sqrt2$, car $(2\sqrt2)^4=16\times4=64$.

**Étape 2 — Déterminer la racine d'argument $\frac{3\pi}{4}$.**
Les arguments sont $\frac{\pi}{4}+\frac{k\pi}{2}$. Pour $k=1$, on obtient $\frac{3\pi}{4}$ et la racine $\zeta=2\sqrt2e^{i3\pi/4}=2\sqrt2\left(-\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=-2+2i$. Sa partie imaginaire vaut $2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Traduire l'égalité $\zeta_k=\zeta_{k'}$.**
Les deux nombres ont le même module $r_0^{1/n}>0$. Ils sont égaux si et seulement si leurs arguments sont égaux modulo $2\pi$ : $\frac{\theta_0+2k\pi}{n}\equiv\frac{\theta_0+2k'\pi}{n}\pmod{2\pi}$.

**Étape 2 — Simplifier la condition.**
En multipliant par $n$, on obtient $2(k-k')\pi\equiv0\pmod{2n\pi}$, c'est-à-dire $k-k'$ multiple de $n$. Cela équivaut à $k\equiv k'\pmod n$, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $k\equiv k' \pmod n$ ».`,
    r`**Étape 1 — Calculer le carré de $1+i$.**
On a $(1+i)^2=1+2i+i^2=1+2i-1=2i$.

**Étape 2 — Conclure pour l'équation $z^2=2i$.**
Le nombre $1+i$ vérifie donc $z^2=2i$ : c'est une racine carrée de $2i$. L'autre racine carrée est son opposée $-1-i$, comme le prévoit la formule des racines $n$-ièmes pour $n=2$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $(1+i)^2=2i$, donc $1+i$ est une racine carrée de $2i$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la définition même d'une racine $n$-ième de $z_0$. B est vraie : d'après le théorème, $\zeta_k=r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$ a pour module $r_0^{1/n}$. C est vraie : l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes.

**Étape 2 — Réfuter D.**
D est fausse : les arguments des racines sont $\frac{\theta_0}{n}+\frac{2k\pi}{n}$, qui ne sont égaux à $\frac{\theta_0}{n}$ modulo $2\pi$ que pour $k=0$. Les autres racines ont des arguments différents.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\zeta$ est une racine $n$-ième de $z_0$, alors $\zeta^n=z_0$ », la proposition B : « les racines $n$-ièmes de $z_0$ ont toutes pour module $r_0^{1/n}$ » et la proposition C : « l'équation $z^n=z_0$ admet exactement $n$ solutions distinctes ».`,
    r`**Étape 1 — Utiliser la forme exponentielle.**
Pour tout réel $\theta$ et tout réel $r>0$, $(re^{i\theta})^6=r^6e^{i6\theta}$. Ici $r=2$ et $\theta=\frac{\pi}{6}$.

**Étape 2 — Calculer.**
Ainsi $(2e^{i\pi/6})^6=2^6e^{i\pi}=64\times(-1)=-64$. Le résultat est un nombre réel négatif. On peut vérifier que $(2e^{i\pi/6})^3=8i$, donc élever encore au carré donne $(8i)^2=64i^2=-64$.

**Étape 3 — Conclure.**
La valeur cherchée est $-64$.

> **Conclusion.** La valeur cherchée est $\boxed{-64}$.`,
  ],
  "exp-complexes-geometrie-p4-s2": [
    r`**Étape 1 — Identifier $z_0$, $n$ et $r_0$.**
On résout $z^3=64$, donc $z_0=64=64e^{i0}$, $r_0=64$ et $n=3$.

**Étape 2 — Appliquer l'interprétation géométrique.**
Les racines $n$-ièmes de $z_0$ sont les affixes de points situés sur le cercle de centre $O$ et de rayon $r_0^{1/n}=64^{1/3}$. Or $4^3=64$, donc $64^{1/3}=4$. Les trois points sont $4$, $4e^{i2\pi/3}$ et $4e^{i4\pi/3}$.

**Étape 3 — Conclure.**
Le rayon cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler l'interprétation géométrique.**
Les points d'affixes $\zeta_0,\dots,\zeta_{n-1}$ sont situés sur le cercle de centre $O$ et de rayon $r_0^{1/n}$, et les arguments successifs diffèrent de $\frac{2\pi}{n}$. Ils forment donc les sommets d'un polygone régulier à $n$ sommets inscrit dans ce cercle.

**Étape 2 — Appliquer à $n=5$.**
Pour les racines cinquièmes, $n=5$ : les images forment un pentagone régulier inscrit dans un cercle de centre $O$. Cela correspond à la proposition B. Les propositions A, C et D correspondent à d'autres nombres de côtés ou à une configuration dégénérée.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « un pentagone régulier inscrit dans un cercle de centre $O$ ».`,
    r`**Étape 1 — Calculer le module des racines.**
Pour $z^4=16$, on a $z_0=16$, $r_0=16$ et $n=4$. Le module commun des racines est $r_0^{1/n}=16^{1/4}=2$. Les racines sont $2$, $2i$, $-2$ et $-2i$.

**Étape 2 — Reconnaître le cercle.**
Ces quatre points ont tous pour module $2$ : ils sont donc situés sur le cercle de centre $O$ et de rayon $2$. Ils forment même un carré inscrit dans ce cercle.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : les racines quatrièmes de $16$ ont pour module $2$, donc leurs images sont sur le cercle de centre $O$ et de rayon $2$.`,
    r`**Étape 1 — Identifier $z_0$, $n$ et $r_0$.**
On résout $z^5=32$, donc $z_0=32$, $r_0=32$ et $n=5$.

**Étape 2 — Calculer le rayon.**
D'après l'interprétation géométrique, les images des racines $n$-ièmes de $z_0$ sont sur le cercle de centre $O$ et de rayon $r_0^{1/n}=32^{1/5}$. Or $2^5=32$, donc $32^{1/5}=2$. On peut vérifier que les cinq racines $2e^{i2k\pi/5}$ ont bien pour module $2$ et forment un pentagone régulier inscrit dans ce cercle.

**Étape 3 — Conclure.**
Le rayon cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le rayon du cercle.**
Pour $z^3=8i$, on a $z_0=8i$, donc $r_0=|8i|=8$ et $n=3$. Le rayon est $r_0^{1/n}=8^{1/3}=2$, car $2^3=8$.

**Étape 2 — Reconnaître le polygone.**
Les trois points images sont situés sur le cercle de centre $O$ et de rayon $2$, et deux points consécutifs sont séparés par un angle au centre de $\frac{2\pi}{3}$. Ils forment donc un triangle équilatéral de centre $O$ et de rayon $2$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « d'un triangle équilatéral de centre $O$ et de rayon $2$ ».`,
    r`**Étape 1 — Identifier $z_0$, $n$ et $r_0$.**
On résout $z^4=81$, donc $z_0=81$, $r_0=81$ et $n=4$.

**Étape 2 — Calculer le rayon.**
Le cercle passant par les images des racines quatrièmes de $81$ a pour centre $O$ et pour rayon $r_0^{1/n}=81^{1/4}$. Comme $3^4=81$, on obtient $81^{1/4}=3$. Les quatre racines sont $3$, $3i$, $-3$ et $-3i$ : elles sont bien situées sur le cercle de centre $O$ et de rayon $3$.

**Étape 3 — Conclure.**
Le rayon cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les racines.**
Avec $\omega=e^{i2\pi/n}$, les racines $n$-ièmes de $z_0$ s'écrivent $\zeta_k=\zeta_0\omega^k$ pour $k=0,\dots,n-1$. En particulier, $\zeta_{k+1}=\zeta_k\omega$.

**Étape 2 — Calculer le rapport.**
Ainsi $\frac{\zeta_{k+1}}{\zeta_k}=\omega=e^{i\frac{2\pi}{n}}$, qui est indépendant de $k$. C'est ce qui montre que les points images sont régulièrement espacés sur le cercle. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{i\frac{2\pi}{n}}$ ».`,
    r`**Étape 1 — Calculer les racines sixièmes de $64$.**
On a $64=64e^{i0}$, donc le module des racines est $64^{1/6}=2$ et les arguments sont $\frac{2k\pi}{6}=\frac{k\pi}{3}$ pour $k=0,\dots,5$. Les racines sont $2e^{ik\pi/3}$.

**Étape 2 — Reconnaître la configuration.**
Ces six points sont situés sur le cercle de centre $O$ et de rayon $2$ et forment un hexagone régulier. Ils ne sont pas alignés : par exemple $2$ et $2e^{i\pi/3}=1+i\sqrt3$ ne sont pas colinéaires avec $O$.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : les racines sixièmes de $64$ forment un hexagone régulier inscrit dans le cercle de centre $O$ et de rayon $2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : les racines $\zeta_k=r_0^{1/n}\exp\left(i\frac{\theta_0+2k\pi}{n}\right)$ ont pour module $r_0^{1/n}$, donc leurs images sont sur le cercle de centre $O$ et de rayon $r_0^{1/n}$. B est vraie : les arguments successifs diffèrent de $\frac{2\pi}{n}$, donc les points forment un polygone régulier à $n$ sommets.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : les points sont sur un cercle, ils ne sont pas alignés dès que $n\ge3$. D est vraie : le rapport $\frac{\zeta_{k+1}}{\zeta_k}=e^{i2\pi/n}$ montre que l'angle au centre entre deux points consécutifs vaut $\frac{2\pi}{n}$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elles sont situées sur le cercle de centre $O$ et de rayon $r_0^{1/n}$ », la proposition B : « elles forment un polygone régulier à $n$ sommets » et la proposition D : « deux points consécutifs sont séparés par un angle au centre de $\frac{2\pi}{n}$ ».`,
    r`**Étape 1 — Déterminer le rayon.**
On résout $z^4=-4$ : ici $r_0=4$ et $n=4$, donc le rayon du cercle est $4^{1/4}=\sqrt2$. Les quatre racines sont $1+i$, $-1+i$, $-1-i$ et $1-i$.

**Étape 2 — Reconnaître le carré.**
Ces quatre points ont tous pour module $\sqrt2$ et sont régulièrement espacés sur le cercle de centre $O$ et de rayon $\sqrt2$ : ils forment donc un carré de centre $O$ et de rayon $\sqrt2$. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « un carré de centre $O$ et de rayon $\sqrt2$ ».`,
    r`**Étape 1 — Déterminer les sommets du carré.**
Les racines quatrièmes de $16$ sont $2$, $2i$, $-2$ et $-2i$. Dans le plan complexe, les points images ont pour coordonnées $(2,0)$, $(0,2)$, $(-2,0)$ et $(0,-2)$.

**Étape 2 — Calculer la longueur du côté.**
La distance entre $(2,0)$ et $(0,2)$ vaut $\sqrt{(0-2)^2+(2-0)^2}=\sqrt{4+4}=\sqrt8=2\sqrt2$. Le carré a donc pour côté $2\sqrt2$.

**Étape 3 — Calculer l'aire et conclure.**
L'aire vaut $(2\sqrt2)^2=4\times2=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Localiser les points images.**
Les racines $\zeta_k$ ont toutes pour module $R=r_0^{1/n}$ : leurs images sont donc sur le cercle de centre $O$ et de rayon $R$. Ce cercle est le cercle circonscrit au polygone régulier formé par ces points.

**Étape 2 — Identifier le centre.**
Le centre du cercle circonscrit à un polygone régulier est aussi son centre de symétrie. Ici ce cercle a pour centre $O$, donc le polygone a pour centre $O$, c'est-à-dire l'origine du repère. Cela correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « l'origine $O$ ».`,
    r`**Étape 1 — Écrire les racines cubiques de $27$.**
On a $27=27e^{i0}$, donc les racines sont $3$, $3e^{i2\pi/3}$ et $3e^{i4\pi/3}$. Leurs images sont situées sur le cercle de centre $O$ et de rayon $3$.

**Étape 2 — Vérifier la régularité.**
Les arguments successifs diffèrent de $\frac{2\pi}{3}$ : les points sont régulièrement espacés sur le cercle. Ils forment donc un triangle équilatéral de centre $O$ et de rayon $3$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : les racines cubiques de $27$ forment un triangle équilatéral de centre $O$ et de rayon $3$.`,
    r`**Étape 1 — Vérifier A, C et D.**
Les racines quatrièmes de $16$ ont pour module $16^{1/4}=2$ : le cercle circonscrit a donc pour rayon $2$, A est vraie. Les quatre points sont régulièrement espacés sur ce cercle, donc ils forment un carré de centre $O$ : C est vraie. Leurs affixes sont $2$, $2i$, $-2$ et $-2i$, donc D est vraie.

**Étape 2 — Réfuter B.**
B est fausse : les points sont sur le cercle de rayon $2$, et non sur le cercle de rayon $16$. Le rayon du cercle circonscrit est la racine quatrième de $16$, pas $16$ lui-même.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le cercle circonscrit a pour rayon $2$ », la proposition C : « les points forment un carré de centre $O$ » et la proposition D : « les points ont pour affixes $2$, $2i$, $-2$ et $-2i$ ».`,
    r`**Étape 1 — Déterminer le rayon du carré.**
Pour $z^4=16e^{i\pi}$, on a $r_0=16$ et $n=4$, donc le rayon du cercle circonscrit au carré est $R=16^{1/4}=2$.

**Étape 2 — Relier la diagonale au rayon.**
Les quatre sommets du carré sont sur le cercle de centre $O$ et de rayon $2$. Deux sommets opposés sont diamétralement opposés sur ce cercle : la diagonale du carré est donc un diamètre du cercle, de longueur $2R$.

**Étape 3 — Conclure.**
La diagonale vaut $2\times2=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le rayon de l'hexagone.**
Pour $z^6=64$, on a $r_0=64$ et $n=6$, donc le rayon du cercle circonscrit est $R=64^{1/6}=2$, car $2^6=64$.

**Étape 2 — Relier le côté au rayon.**
Deux sommets consécutifs forment avec $O$ un triangle isocèle en $O$ dont l'angle au centre vaut $\frac{2\pi}{6}=\frac{\pi}{3}$. Un triangle isocèle ayant un angle de $\frac{\pi}{3}$ est équilatéral : le côté de l'hexagone est donc égal au rayon $R$.

**Étape 3 — Conclure.**
La longueur du côté vaut $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le rapport des racines.**
On a $\zeta_k=\zeta_0e^{i\frac{2k\pi}{n}}$, donc $\zeta_{k+1}=\zeta_k e^{i\frac{2\pi}{n}}$.

**Étape 2 — Interpréter géométriquement.**
Multiplier l'affixe d'un point par $e^{i\frac{2\pi}{n}}$ revient à faire tourner ce point autour de l'origine $O$ d'un angle de $\frac{2\pi}{n}$. Le point d'affixe $\zeta_{k+1}$ se déduit donc de celui d'affixe $\zeta_k$ par la rotation de centre $O$ et d'angle $\frac{2\pi}{n}$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « la rotation de centre $O$ et d'angle $\frac{2\pi}{n}$ ».`,
    r`**Étape 1 — Déterminer le rayon.**
On résout $z^4=i$. Avec $z_0=i$, on a $r_0=|i|=1$ et $n=4$, donc le rayon du cercle est $1^{1/4}=1$.

**Étape 2 — Reconnaître le carré.**
Les quatre points images sont sur le cercle unité de centre $O$, et deux points consécutifs sont séparés par un angle au centre de $\frac{2\pi}{4}=\frac{\pi}{2}$. Ils forment donc un carré de centre $O$ et de rayon $1$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : les racines quatrièmes de $i$ forment un carré de centre $O$ et de rayon $1$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est vraie : avec $\omega=e^{i2\pi/n}$, on a $\zeta_{k+1}=\zeta_k\omega$, donc le rapport vaut $\omega$ pour tout $k$. C est vraie : les points images sont régulièrement espacés sur le cercle de centre $O$ et de rayon $r_0^{1/n}$, ils forment un polygone régulier. D est vraie : les $n$ racines sont deux à deux distinctes d'après le théorème.

**Étape 2 — Réfuter B.**
B est fausse : le rayon du cercle circonscrit est $r_0^{1/n}$ et non $r_0$. Par exemple, pour $z^4=16$, le rayon vaut $2$ et non $16$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le rapport de deux racines consécutives est $e^{i\frac{2\pi}{n}}$ », la proposition C : « les points images forment un polygone régulier inscrit dans un cercle de centre $O$ » et la proposition D : « les points images sont tous distincts ».`,
    r`**Étape 1 — Déterminer les sommets du carré.**
Pour $z^4=64$, on a $r_0=64$ et $n=4$, donc le rayon du cercle circonscrit est $R=64^{1/4}=2\sqrt2$. Les racines sont $2\sqrt2$, $2i\sqrt2$, $-2\sqrt2$ et $-2i\sqrt2$.

**Étape 2 — Calculer la longueur du côté.**
La distance entre les points d'affixes $2\sqrt2$ et $2i\sqrt2$ vaut $|2i\sqrt2-2\sqrt2|=2\sqrt2\,|-1+i|=2\sqrt2\times\sqrt2=4$.

**Étape 3 — Conclure.**
La longueur du côté cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-complexes-geometrie-p4-s3": [
    r`**Étape 1 — Résoudre l'équation.**
L'équation $z^2=7$ admet dans $\mathbb{C}$ les deux solutions $\sqrt7$ et $-\sqrt7$, qui sont opposées.

**Étape 2 — Additionner les racines.**
Leur somme vaut $\sqrt7+(-\sqrt7)=0$. On retrouve le théorème général : pour $n=2$ et $z_0=7$, les deux racines carrées de $z_0$ sont opposées, donc leur somme est nulle.

**Étape 3 — Conclure.**
La somme cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire les racines.**
Avec $\omega=e^{i2\pi/n}$, les racines $n$-ièmes de $z_0$ s'écrivent $\zeta_k=\zeta_0\omega^k$ pour $k=0,\dots,n-1$.

**Étape 2 — Sommer la suite géométrique.**
Ainsi $\sum_{k=0}^{n-1}\zeta_k=\zeta_0\sum_{k=0}^{n-1}\omega^k=\zeta_0\frac{1-\omega^n}{1-\omega}$. Comme $\omega\ne1$ et $\omega^n=1$, le numérateur est nul, donc la somme vaut $0$. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Utiliser la racine $j$.**
On a $j=e^{i2\pi/3}$, donc $j\ne1$ et $j^3=e^{i2\pi}=1$.

**Étape 2 — Factoriser.**
On sait que $(1-j)(1+j+j^2)=1-j^3$. Comme $j^3=1$, le membre de droite vaut $0$, et comme $1-j\ne0$, on en déduit $1+j+j^2=0$.

**Étape 3 — Répondre.**
La somme des trois racines cubiques de l'unité est bien nulle. On peut vérifier avec $j=-\frac12+i\frac{\sqrt3}{2}$ et $j^2=-\frac12-i\frac{\sqrt3}{2}$ : $1+j+j^2=1-\frac12-\frac12+i\left(\frac{\sqrt3}{2}-\frac{\sqrt3}{2}\right)=0$.

> **Conclusion.** La réponse est « oui » : $1+j+j^2=0$.`,
    r`**Étape 1 — Additionner les termes.**
Les racines quatrièmes de l'unité sont $1$, $i$, $-1$ et $-i$. Leur somme vaut $1+i+(-1)+(-i)$.

**Étape 2 — Regrouper les termes opposés.**
On a $1+(-1)=0$ et $i+(-i)=0$, donc la somme totale est $0+0=0$. C'est un cas particulier du théorème : la somme des $n$ racines $n$-ièmes de $z_0\ne0$ est nulle pour $n\ge2$.

**Étape 3 — Conclure.**
La somme cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Pour $n\ge2$ et $z_0\ne0$, la somme des $n$ racines $n$-ièmes de $z_0$ est nulle. Ici $n=3$ et $z_0=8$, donc la somme des racines cubiques de $8$ vaut $0$.

**Étape 2 — Vérifier par le calcul.**
Les racines cubiques de $8$ sont $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$. Leur somme vaut $2+(-1+i\sqrt3)+(-1-i\sqrt3)=2-1-1+i\sqrt3-i\sqrt3=0$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Lire les parties imaginaires.**
Pour $\sqrt3+i$, la partie imaginaire est $1$. Pour $-\sqrt3+i$, elle vaut aussi $1$. Pour $-2i$, elle vaut $-2$.

**Étape 2 — Additionner.**
La somme des parties imaginaires est donc $1+1+(-2)=0$. On peut vérifier que la somme complète des trois racines vaut $(\sqrt3+i)+(-\sqrt3+i)+(-2i)=\sqrt3-\sqrt3+i+i-2i=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le résultat du cours.**
Pour $n\ge2$ et $z_0\in\mathbb{C}^*$, la somme des $n$ racines $n$-ièmes de $z_0$ est nulle : $\zeta_0+\zeta_1+\cdots+\zeta_{n-1}=0$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition D. La proposition A est fausse en général, la proposition B est fausse puisque la somme ne vaut pas $1$ pour tout $z_0$, et la proposition C est fausse car elle dépend de $\zeta_0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\zeta_0+\cdots+\zeta_{n-1}=0$ ».`,
    r`**Étape 1 — Déterminer les racines quatrièmes de $16$.**
On a $16=16e^{i0}$, donc les racines sont $2e^{ik\pi/2}$ pour $k=0,1,2,3$, soit $2$, $2i$, $-2$ et $-2i$.

**Étape 2 — Calculer leur somme.**
La somme vaut $2+2i-2-2i=(2-2)+i(2-2)=0$. On peut aussi appliquer directement le théorème : $n=4\ge2$ et $z_0=16\ne0$, donc la somme des racines quatrièmes de $16$ est nulle.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $2+2i-2-2i=0$.`,
    r`**Étape 1 — Vérifier A et D.**
A est vraie : c'est le théorème sur la somme des racines $n$-ièmes d'un nombre complexe non nul. D est vraie : pour $z_0=1$, les racines sont les racines $n$-ièmes de l'unité, dont la somme est nulle.

**Étape 2 — Vérifier B et réfuter C.**
B est vraie : pour $n=2$, les racines de $z^2=z_0$ sont $\zeta_0$ et $-\zeta_0$, donc leur somme est nulle. C est fausse : par exemple, pour $z^2=9$, les racines $3$ et $-3$ ont pour somme $0$, qui n'est pas $2\times9=18$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\zeta_0+\zeta_1+\cdots+\zeta_{n-1}=0$ », la proposition B : « pour $n=2$, les deux racines sont opposées » et la proposition D : « pour $z_0=1$, la somme des racines $n$-ièmes de l'unité vaut $0$ ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
Pour $\omega=e^{i2\pi/5}$, on a $\omega^5=1$ et $\omega\ne1$. La somme $1+\omega+\omega^2+\omega^3+\omega^4$ est la somme des cinq racines cinquièmes de l'unité.

**Étape 2 — Appliquer le théorème.**
D'après le cours, la somme des racines $n$-ièmes de l'unité est nulle pour $n\ge2$. Ici $n=5$, donc la somme vaut $0$. On peut aussi écrire $\frac{1-\omega^5}{1-\omega}=0$. Cela correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Utiliser la somme totale.**
Pour $\omega=e^{i2\pi/5}$, on sait que $1+\omega+\omega^2+\omega^3+\omega^4=0$.

**Étape 2 — Isoler la somme demandée.**
En retranchant $1$ aux deux membres, on obtient $\omega+\omega^2+\omega^3+\omega^4=-1$. On peut vérifier que cette somme est bien réelle et égale à l'opposé de $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
La somme demandée est $\sum_{k=0}^{n-1}(\omega^2)^k$, de raison $\omega^2$. Comme $n$ ne divise pas $2$, on a $n\ge3$ et $\omega^2\ne1$.

**Étape 2 — Appliquer la formule des suites géométriques.**
Ainsi $\sum_{k=0}^{n-1}\omega^{2k}=\frac{1-(\omega^2)^n}{1-\omega^2}=\frac{1-\omega^{2n}}{1-\omega^2}$. Or $\omega^{2n}=(\omega^n)^2=1$, donc le numérateur est nul et la somme vaut $0$. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Additionner les racines données.**
On somme $(1+i)+(-1+i)+(-1-i)+(1-i)$. En regroupant les parties réelles : $1-1-1+1=0$.

**Étape 2 — Regrouper les parties imaginaires.**
Pour les parties imaginaires : $1+1-1-1=0$. La somme totale est donc $0+0i=0$. C'est conforme au théorème : $n=4\ge2$ et $z_0=-4\ne0$, donc la somme des racines quatrièmes de $-4$ est nulle.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : la somme vaut $0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la somme des racines $n$-ièmes de l'unité, nulle pour $n\ge2$. B est vraie : $4i\ne0$, donc la somme des racines $n$-ièmes de $4i$ est nulle. C est vraie : $1+i-1-i=(1-1)+i(1-1)=0$.

**Étape 2 — Réfuter D.**
D est fausse : la somme des racines cubiques de $8$ vaut $0$ et non $2$. En effet, $2+(-1+i\sqrt3)+(-1-i\sqrt3)=0$.

**Étape 3 — Conclure.**
Les expressions A, B et C sont nulles, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+\omega+\cdots+\omega^{n-1}=0$ pour $\omega=e^{i2\pi/n}$ », la proposition B : « $\zeta_0+\cdots+\zeta_{n-1}=0$ pour les racines $n$-ièmes de $4i$ » et la proposition C : « $1+i+(-1)+(-i)=0$ ».`,
    r`**Étape 1 — Calculer $\omega^4$ et chaque terme.**
Ici $\omega=e^{i2\pi/4}=i$, donc $\omega^4=i^4=1$. Pour tout $k$, on a $\omega^{4k}=(\omega^4)^k=1$.

**Étape 2 — Additionner les quatre termes.**
La somme $\sum_{k=0}^{3}\omega^{4k}$ comporte quatre termes égaux à $1$, donc elle vaut $4$. On retrouve la règle : si $n$ divise $m$, alors $\sum_{k=0}^{n-1}\omega^{mk}=n$. Ici $n=4$ divise $m=4$.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier la raison.**
Pour $\omega=e^{i2\pi/6}$, on a $\omega^3=e^{i\pi}=-1$. La somme demandée est $\sum_{k=0}^{5}(\omega^3)^k$.

**Étape 2 — Calculer les termes.**
Les termes valent alternativement $1$ et $-1$ : $1+(-1)+1+(-1)+1+(-1)$. Ils s'annulent deux à deux, donc la somme vaut $0$. On peut aussi appliquer la règle : $n=6$ ne divise pas $m=3$, donc la somme est nulle.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Poser $q=\omega^m$.**
Soit $q=\omega^m$. Alors $q^n=(\omega^n)^m=1$, et la somme étudiée est $\sum_{k=0}^{n-1}q^k$.

**Étape 2 — Distinguer deux cas.**
Si $q=1$, c'est-à-dire si $\omega^m=1$, alors $n$ divise $m$ et la somme vaut $n\times1=n$. Si $q\ne1$, la somme géométrique vaut $\frac{1-q^n}{1-q}=0$. La somme vaut donc $n$ exactement lorsque $n$ divise $m$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ divise $m$ ».`,
    r`**Étape 1 — Écrire la somme demandée.**
La somme $1+\omega^2+\omega^4+\omega^6+\omega^8+\omega^{10}$ s'écrit $\sum_{k=0}^{5}(\omega^2)^k$, avec $\omega=e^{i2\pi/6}$.

**Étape 2 — Appliquer la formule géométrique.**
Ici la raison est $\omega^2=e^{i2\pi/3}\ne1$ et $(\omega^2)^6=\omega^{12}=1$. Donc la somme vaut $\frac{1-(\omega^2)^6}{1-\omega^2}=0$. On peut aussi noter que $n=6$ ne divise pas $m=2$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : la somme vaut $0$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A est vraie : c'est la somme des racines $n$-ièmes de l'unité. C est vraie : si $n$ divise $m$, alors $\omega^m=1$ et chaque terme $\omega^{mk}$ vaut $1$. D est vraie : si $n$ ne divise pas $m$, alors $\omega^m\ne1$ et la somme géométrique est nulle.

**Étape 2 — Réfuter B.**
B est fausse : pour $n=2$, on a $\omega=-1$ et $\omega^{2k}=1$, donc $\sum_{k=0}^{1}\omega^{2k}=2\ne0$. L'affirmation n'est donc pas vraie pour tout $n\ge2$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n-1}\omega^{k}=0$ », la proposition C : « si $n$ divise $m$, alors $\sum_{k=0}^{n-1}\omega^{mk}=n$ » et la proposition D : « si $n$ ne divise pas $m$, alors $\sum_{k=0}^{n-1}\omega^{mk}=0$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour $\omega=e^{i2\pi/6}$, on a $\omega^6=e^{i2\pi}=1$. Donc pour tout entier $k$, $\omega^{6k}=(\omega^6)^k=1$.

**Étape 2 — Additionner les six termes.**
La somme $\sum_{k=0}^{5}\omega^{6k}$ comporte six termes égaux à $1$, donc elle vaut $6$. On retrouve la règle avec $n=6$ et $m=6$ : comme $n$ divise $m$, la somme vaut $n$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
  ],
  "exp-complexes-geometrie-p4-s4": [
    r`**Étape 1 — Relire la définition.**
Les racines $n$-ièmes de l'unité sont les solutions de l'équation $z^n=1$. Ici $n=5$.

**Étape 2 — Appliquer le théorème.**
Pour $n\ge2$, l'équation $z^n=1$ admet exactement $n$ solutions distinctes, à savoir $\omega_k=e^{i2k\pi/5}$ pour $k=0,1,2,3,4$. On vérifie que $\omega_k^5=e^{i2k\pi}=1$ pour chaque $k$, et ces cinq nombres sont deux à deux distincts.

**Étape 3 — Conclure.**
Il existe donc $5$ racines cinquièmes de l'unité.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Se rappeler la définition.**
On appelle racines $n$-ièmes de l'unité les solutions dans $\mathbb{C}$ de l'équation $z^n=1$.

**Étape 2 — Comparer les propositions.**
L'équation $z^n=1$ correspond à la proposition B. La proposition A correspond à $z=0$, la proposition C définit les racines $n$-ièmes de $-1$ et la proposition D celles de $i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $z^n=1$ ».`,
    r`**Étape 1 — Tester la définition.**
Le nombre $-1$ serait une racine cubique de l'unité si et seulement si $(-1)^3=1$.

**Étape 2 — Calculer.**
Or $(-1)^3=(-1)\times(-1)\times(-1)=-1$, et $-1$ est différent de $1$. Donc $-1$ n'est pas une racine cubique de l'unité. Les racines cubiques de l'unité sont $1$, $j=e^{i2\pi/3}$ et $j^2=e^{i4\pi/3}$.

**Étape 3 — Répondre.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : $(-1)^3=-1$.`,
    r`**Étape 1 — Utiliser le module.**
Pour tout nombre complexe $z$, on a $\overline{z}\times z=|z|^2$. Ici $j=e^{i2\pi/3}$, donc $|j|=1$.

**Étape 2 — Calculer le produit.**
Ainsi $\overline{j}\times j=|j|^2=1^2=1$. On peut vérifier avec la forme algébrique : $j=-\frac12+i\frac{\sqrt3}{2}$ et $\overline{j}=-\frac12-i\frac{\sqrt3}{2}$, dont le produit vaut $\frac14+\frac34=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $j^2$ avec la forme exponentielle.**
On a $j=e^{i2\pi/3}$, donc $j^2=e^{i4\pi/3}=\cos\frac{4\pi}{3}+i\sin\frac{4\pi}{3}=-\frac12-i\frac{\sqrt3}{2}$.

**Étape 2 — Reconnaître le conjugué.**
Or $\overline{j}=e^{-i2\pi/3}=e^{i4\pi/3}$, donc $j^2=\overline{j}$. Cela correspond à la proposition C. La proposition D est fausse car $-j=\frac12-i\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{j}$ ».`,
    r`**Étape 1 — Élever $j$ au cube.**
On a $j=e^{i2\pi/3}$, donc $j^3=e^{i2\pi}=1$.

**Étape 2 — Vérifier avec la forme algébrique.**
On peut aussi écrire $j=-\frac12+i\frac{\sqrt3}{2}$, puis $j^2=-\frac12-i\frac{\sqrt3}{2}$ et $j^3=j\times j^2=\left(-\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2=\frac14+\frac34=1$. Le nombre $j$ est bien une racine cubique de l'unité.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre $z^4=1$.**
Les racines quatrièmes de l'unité sont $\omega_k=e^{i2k\pi/4}=e^{ik\pi/2}$ pour $k=0,1,2,3$.

**Étape 2 — Expliciter les quatre racines.**
Pour $k=0$ : $1$. Pour $k=1$ : $e^{i\pi/2}=i$. Pour $k=2$ : $e^{i\pi}=-1$. Pour $k=3$ : $e^{i3\pi/2}=-i$. L'ensemble est donc $\{1,i,-1,-i\}$, ce qui correspond à la proposition D. La proposition C oublie $-i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\{1,i,-1,-i\}$ ».`,
    r`**Étape 1 — Écrire les racines sixièmes de l'unité.**
Ce sont les nombres $\omega_k=e^{i2k\pi/6}=e^{ik\pi/3}$ pour $k=0,1,\dots,5$.

**Étape 2 — Calculer le module.**
Pour tout réel $\theta$, on a $|e^{i\theta}|=1$. Donc $|\omega_k|=1$ pour chaque $k$ : toutes les racines sixièmes de l'unité sont sur le cercle unité de centre $O$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $|\omega_k|=1$ pour tout $k$.`,
    r`**Étape 1 — Tester $e^{i\pi/3}$, $-1$ et $e^{i2\pi/3}$.**
On a $(e^{i\pi/3})^6=e^{i2\pi}=1$, donc A convient. On a $(-1)^6=1$, donc C convient. On a $(e^{i2\pi/3})^6=e^{i4\pi}=1$, donc D convient.

**Étape 2 — Tester $e^{i\pi/4}$.**
On a $(e^{i\pi/4})^6=e^{i6\pi/4}=e^{i3\pi/2}=-i$, qui est différent de $1$. Donc B ne convient pas.

**Étape 3 — Conclure.**
Les nombres A, C et D sont des racines sixièmes de l'unité, B est exclu.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\pi/3}$ », la proposition C : « $-1$ » et la proposition D : « $e^{i2\pi/3}$ ».`,
    r`**Étape 1 — Relire le théorème.**
Pour $n\ge2$, l'équation $z^n=1$ admet exactement $n$ solutions distinctes dans $\mathbb{C}$, qui sont les racines $n$-ièmes de l'unité.

**Étape 2 — Identifier la proposition.**
Le nombre de racines $n$-ièmes de l'unité est donc $n$, ce qui correspond à la proposition A. Les propositions B, C et D sont fausses pour $n\ge2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ ».`,
    r`**Étape 1 — Factoriser à l'aide de $j^3=1$.**
On sait que $j^3=1$ et $j\ne1$. Or $(1-j)(1+j+j^2)=1-j^3=0$.

**Étape 2 — Simplifier.**
Comme $1-j\ne0$, on peut diviser par $1-j$ et obtenir $1+j+j^2=0$. On peut vérifier directement : $1+\left(-\frac12+i\frac{\sqrt3}{2}\right)+\left(-\frac12-i\frac{\sqrt3}{2}\right)=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition.**
Si $\omega$ est une racine $n$-ième de l'unité, alors $\omega^n=1$. En particulier $\omega\ne0$, donc $\omega$ possède un inverse.

**Étape 2 — Calculer l'inverse.**
On a $\omega\times\omega^{n-1}=\omega^n=1$, donc $\omega^{-1}=\omega^{n-1}$. Cela correspond à la proposition B. On peut aussi montrer que $\omega^{-1}=\overline{\omega}$ puisque $|\omega|=1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\omega^{n-1}$ ».`,
    r`**Étape 1 — Reconnaître une forme exponentielle.**
On a $\frac12+i\frac{\sqrt3}{2}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=e^{i\pi/3}$.

**Étape 2 — Élever à la puissance six.**
Ainsi $\left(\frac12+i\frac{\sqrt3}{2}\right)^6=(e^{i\pi/3})^6=e^{i2\pi}=1$. Ce nombre vérifie donc $z^6=1$ : c'est bien une racine sixième de l'unité.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\left(\frac12+i\frac{\sqrt3}{2}\right)^6=1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $j^2=e^{i4\pi/3}=\overline{j}$. B est vraie : $j^3=e^{i2\pi}=1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : comme $j^3=1$, on a $j^2\times j=1$, donc $j^2=\frac1j$. D est fausse : $j^2=-\frac12-i\frac{\sqrt3}{2}$, tandis que $-j=\frac12-i\frac{\sqrt3}{2}$ ; ces deux nombres ont des parties réelles opposées.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $j^2=\overline{j}$ », la proposition B : « $j^3=1$ » et la proposition C : « $j^2=\frac1j$ ».`,
    r`**Étape 1 — Écrire les parties réelles.**
On a $j=-\frac12+i\frac{\sqrt3}{2}$ et $j^2=-\frac12-i\frac{\sqrt3}{2}$. Donc $\operatorname{Re}(j)=-\frac12$ et $\operatorname{Re}(j^2)=-\frac12$.

**Étape 2 — Additionner et vérifier.**
On obtient $\operatorname{Re}(j)+\operatorname{Re}(j^2)=-\frac12-\frac12=-1$. On peut vérifier avec $1+j+j^2=0$ : en prenant les parties réelles, $1+\operatorname{Re}(j)+\operatorname{Re}(j^2)=0$, donc la somme cherchée vaut $-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Simplifier la base.**
On a $\omega=e^{i2\pi/6}=e^{i\pi/3}$, donc $\omega^3=e^{i3\pi/3}=e^{i\pi}$.

**Étape 2 — Calculer la valeur.**
Or $e^{i\pi}=\cos\pi+i\sin\pi=-1$. On peut vérifier que $\left(\frac12+i\frac{\sqrt3}{2}\right)^3=-1$, ce qui est cohérent avec le fait que $\omega$ est une racine sixième de l'unité.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler les stabilités de $\mathbb{U}_n$.**
Si $\omega\in\mathbb{U}_n$, alors $\omega^n=1$. Son inverse $\omega^{-1}$ vérifie $(\omega^{-1})^n=1$, son conjugué vérifie $(\overline{\omega})^n=\overline{\omega^n}=1$, et le produit de deux éléments de $\mathbb{U}_n$ est encore dans $\mathbb{U}_n$.

**Étape 2 — Montrer que l'addition ne convient pas.**
Pour $n=2$, on a $1\in\mathbb{U}_2$ et $-1\in\mathbb{U}_2$, mais $1+(-1)=0$ n'est pas dans $\mathbb{U}_2$ car $0^2=0$ est différent de $1$. L'addition ne conserve donc pas $\mathbb{U}_n$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « l'addition ».`,
    r`**Étape 1 — Calculer l'inverse.**
On a $\omega=e^{i\pi/3}\ne0$, donc $\omega^{-1}=e^{-i\pi/3}$.

**Étape 2 — Calculer le conjugué.**
Le conjugué de $\omega=e^{i\pi/3}$ est $\overline{\omega}=e^{-i\pi/3}$. Ainsi $\omega^{-1}=\overline{\omega}$. On peut aussi vérifier que $\omega\times\overline{\omega}=|\omega|^2=1$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $\omega^{-1}=e^{-i\pi/3}=\overline{\omega}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la définition de $\mathbb{U}_n$. B est vraie : $\omega\times\omega^{n-1}=\omega^n=1$, donc $\omega^{-1}=\omega^{n-1}$. C est vraie : si $\omega^n=1$ et $\omega'^n=1$, alors $(\omega\omega')^n=\omega^n\omega'^n=1$.

**Étape 2 — Réfuter D.**
D est fausse : si $\omega\in\mathbb{U}_n$, alors $|2\omega|=2\ne1$, donc $2\omega$ n'est pas une racine $n$-ième de l'unité. Plus directement, $(2\omega)^n=2^n\omega^n=2^n\ne1$ pour $n\ge2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\omega\in\mathbb{U}_n$, alors $\omega^n=1$ », la proposition B : « si $\omega\in\mathbb{U}_n$, alors $\omega^{-1}=\omega^{n-1}$ » et la proposition C : « $\mathbb{U}_n$ est stable par produit ».`,
    r`**Étape 1 — Utiliser la périodicité.**
On a $j^3=1$. Or $2025=3\times675$, donc $j^{2025}=(j^3)^{675}$.

**Étape 2 — Calculer.**
Ainsi $j^{2025}=1^{675}=1$. On peut aussi remarquer que $2025$ est un multiple de $3$, donc l'exposant se réduit à $0$ modulo $3$. En effet, $2+0+2+5=9$ est divisible par $3$, et $2025=3\times675$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "exp-complexes-trigonometrie-methodes-s0": [
    r`**Étape 1 — Calculer le module.**
Pour $z = -2 + 2i$, on a $\lvert z\rvert = \sqrt{(-2)^2 + 2^2} = \sqrt{8} = 2\sqrt{2}$.

**Étape 2 — Calculer le cosinus et le sinus de l'argument.**
Si $\theta$ est un argument de $z$, alors $\cos\theta = \frac{-2}{2\sqrt{2}} = -\frac{\sqrt{2}}{2}$ et $\sin\theta = \frac{2}{2\sqrt{2}} = \frac{\sqrt{2}}{2}$.

**Étape 3 — Choisir l'angle selon le quadrant.**
La partie réelle est négative et la partie imaginaire positive : le point est dans le deuxième quadrant. L'angle dont le cosinus vaut $-\frac{\sqrt{2}}{2}$ et le sinus vaut $\frac{\sqrt{2}}{2}$ est $\frac{3\pi}{4}$. La proposition A donne un angle du premier quadrant, B un angle du quatrième quadrant et D un angle du troisième quadrant.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3\pi}{4}$ ».`,
    r`**Étape 1 — Repérer les parties réelle et imaginaire.**
Le nombre $z = 3 - 4i$ s'écrit $a + ib$ avec $a = 3$ et $b = -4$.

**Étape 2 — Appliquer la formule du module.**
Pour tout complexe $z = a + ib$, on a $\lvert z\rvert = \sqrt{a^2 + b^2}$. Ici :
$$\lvert z\rvert = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$
Un module est toujours un réel positif, donc on garde $5$ et non $-5$.

**Étape 3 — Vérifier.**
On a bien $5^2 = 25 = 3^2 + (-4)^2$, ce qui confirme le calcul.

> **Conclusion.** Le module de $z = 3 - 4i$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître un nombre réel.**
Le nombre $z = -7$ a pour partie réelle $-7$ et pour partie imaginaire $0$ : c'est un réel strictement négatif.

**Étape 2 — Utiliser le cas particulier des réels négatifs.**
Pour $a < 0$, le nombre $z = a$ a pour module $\lvert a\rvert = -a$ et pour argument $\pi$ modulo $2\pi$, car $\cos\pi = -1$ et $\sin\pi = 0$.

**Étape 3 — Choisir l'argument dans l'intervalle imposé.**
Les arguments de $z$ sont les nombres $\pi + 2k\pi$ avec $k \in \mathbb{Z}$. Celui qui appartient à $]-\pi\,;\pi]$ est obtenu pour $k = 0$, donc vaut $\pi$.

> **Conclusion.** Un argument de $z = -7$ dans $]-\pi\,;\pi]$ est « pi », c'est-à-dire $\pi$.`,
    r`**Étape 1 — Appliquer la définition du module.**
Pour $z = a + ib$ avec $a$ et $b$ réels, $\lvert z\rvert = \sqrt{a^2 + b^2}$. Ici la partie réelle est $a$ et la partie imaginaire vaut $3$, donc :
$$\lvert z\rvert = \sqrt{a^2 + 3^2} = \sqrt{a^2 + 9}.$$

**Étape 2 — Vérifier que le résultat a un sens pour tout $a$.**
Pour tout réel $a$, on a $a^2 + 9 \ge 9 > 0$, donc la racine carrée est toujours définie et le module ne s'annule jamais.

**Étape 3 — Contrôler sur un exemple.**
Pour $a = 4$, on obtient $z = 4 + 3i$ et $\lvert z\rvert = \sqrt{16 + 9} = 5$ ; la formule donne $\sqrt{4^2 + 9} = \sqrt{25} = 5$, ce qui est cohérent.

> **Conclusion.** Le module de $z$ est $\boxed{\sqrt{a^2+9}}$, soit [code]sqrt(a^2+9)[/code].`,
    r`**Étape 1 — Calculer le module.**
$\lvert z\rvert = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = \sqrt{4} = 2$.

**Étape 2 — Déterminer le cosinus et le sinus.**
On a $\cos\theta = \frac{1}{2}$ et $\sin\theta = -\frac{\sqrt{3}}{2}$. La partie réelle est positive et la partie imaginaire est négative : le point est dans le quatrième quadrant, donc $\theta = -\frac{\pi}{3}$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\frac{\pi}{3}$, dont le sinus est positif, ce qui est incompatible avec une partie imaginaire négative. La proposition C propose le module $1+\sqrt{3}$ : c'est la somme des valeurs absolues, alors que le module est la racine carrée de la somme des carrés. La proposition D donne $\frac{2\pi}{3}$, angle du deuxième quadrant.

> **Conclusion.** La bonne réponse est la proposition B : « module $2$ et argument $-\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Écrire $1 + i\sqrt{3}$ sous forme trigonométrique.**
On a $\lvert 1 + i\sqrt{3}\rvert = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2$. De plus $\cos\alpha = \frac{1}{2}$ et $\sin\alpha = \frac{\sqrt{3}}{2}$, donc $\alpha = \frac{\pi}{3}$ et $1 + i\sqrt{3} = 2\mathrm{e}^{i\pi/3}$.

**Étape 2 — Élever à la puissance 3.**
Le module d'une puissance est la puissance du module :
$$\lvert (1 + i\sqrt{3})^3\rvert = \lvert 1 + i\sqrt{3}\rvert^3 = 2^3 = 8.$$

**Étape 3 — Vérifier.**
En forme trigonométrique, $(1 + i\sqrt{3})^3 = 2^3\mathrm{e}^{i\pi} = -8$, nombre réel dont le module vaut bien $8$.

> **Conclusion.** Le module de $z$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $z = r\mathrm{e}^{i\theta}$, alors $\overline{z} = r\mathrm{e}^{-i\theta}$, donc $\arg(\overline{z}) \equiv -\theta \equiv -\arg(z) \pmod{2\pi}$ : la proposition A est vraie. En revanche $-z = r\mathrm{e}^{i(\theta+\pi)}$, donc $\arg(-z) \equiv \arg(z) + \pi \pmod{2\pi}$ : la proposition B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
Les arguments s'additionnent dans un produit : $\arg(z_1 z_2) \equiv \arg(z_1) + \arg(z_2) \pmod{2\pi}$, donc C est vraie. Ils se soustraient dans un quotient : $\arg\left(\frac{z_1}{z_2}\right) \equiv \arg(z_1) - \arg(z_2) \pmod{2\pi}$, donc D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(\overline{z}) \equiv -\arg(z) \pmod{2\pi}$ », la proposition C : « $\arg(z_1 z_2) \equiv \arg(z_1) + \arg(z_2) \pmod{2\pi}$ » et la proposition D : « $\arg\left(\frac{z_1}{z_2}\right) \equiv \arg(z_1) - \arg(z_2) \pmod{2\pi}$ ».`,
    r`**Étape 1 — Utiliser la multiplicativité du module.**
Pour tous complexes $z_1$ et $z_2$, $\lvert z_1 z_2\rvert = \lvert z_1\rvert\,\lvert z_2\rvert$. Comme $z = (a+i)^2 = (a+i)(a+i)$, on obtient $\lvert z\rvert = \lvert a+i\rvert^2$.

**Étape 2 — Calculer le module de $a+i$.**
Pour $a$ réel, $\lvert a+i\rvert = \sqrt{a^2 + 1^2} = \sqrt{a^2 + 1}$, donc $\lvert z\rvert = \left(\sqrt{a^2+1}\right)^2 = a^2 + 1$.

**Étape 3 — Contrôler par le calcul algébrique.**
On a $z = a^2 - 1 + 2ai$, donc $\lvert z\rvert^2 = (a^2-1)^2 + (2a)^2 = a^4 - 2a^2 + 1 + 4a^2 = (a^2+1)^2$. Comme le module est positif, $\lvert z\rvert = a^2+1$.

> **Conclusion.** Le module de $z$ est $\boxed{a^2+1}$, soit [code]a^2+1[/code].`,
    r`**Étape 1 — Calculer le module.**
$\lvert z\rvert = \sqrt{(-\sqrt{3})^2 + 1^2} = \sqrt{3 + 1} = 2$.

**Étape 2 — Déterminer le quadrant.**
On a $\cos\theta = \frac{-\sqrt{3}}{2}$ et $\sin\theta = \frac{1}{2}$. La partie réelle est négative et la partie imaginaire positive : le point est dans le deuxième quadrant. L'angle de référence dont le cosinus vaut $\frac{\sqrt{3}}{2}$ est $\frac{\pi}{6}$, donc $\theta = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie le signe de la partie réelle : ici $\cos\theta = -\frac{\sqrt{3}}{2}$ et non $\frac{\sqrt{3}}{2}$. La proposition C donne $-\frac{5\pi}{6}$, angle du troisième quadrant. La proposition D donne $\frac{2\pi}{3}$, dont le cosinus vaut $-\frac{1}{2}$ et non $-\frac{\sqrt{3}}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{5\pi}{6}$ ».`,
    r`**Étape 1 — Calculer le quotient sous forme algébrique.**
En multipliant numérateur et dénominateur par le conjugué $2+i$ du dénominateur :
$$z = \frac{(1+2i)(2+i)}{(2-i)(2+i)} = \frac{2 + i + 4i + 2i^2}{2^2 + 1^2} = \frac{5i}{5} = i.$$

**Étape 2 — Lire le module.**
Le nombre $z = i$ a pour partie réelle $0$ et pour partie imaginaire $1$, donc $\lvert z\rvert = \sqrt{0^2 + 1^2} = 1$.

**Étape 3 — Vérifier par les modules.**
$\lvert 1+2i\rvert = \sqrt{5}$ et $\lvert 2-i\rvert = \sqrt{5}$, donc le module du quotient vaut $\frac{\sqrt{5}}{\sqrt{5}} = 1$, ce qui confirme le résultat.

> **Conclusion.** Le module de $z$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par définition, si $\theta$ est un argument de $z = a + ib$ et $r = \lvert z\rvert$, alors $\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$ : la proposition B est vraie. Si $a < 0$ et $b > 0$, le point d'affixe $z$ est dans le deuxième quadrant, donc on peut choisir $\theta \in \left]\frac{\pi}{2}\,;\pi\right[$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Deux arguments de $z$ diffèrent d'un multiple entier de $2\pi$, c'est-à-dire de $2k\pi$ avec $k \in \mathbb{Z}$, et non de $\pi$ : la proposition C est fausse. Si $a = 0$ et $b > 0$, alors $z = ib$ est un imaginaire pur de partie imaginaire positive, donc $\theta \equiv \frac{\pi}{2} \pmod{2\pi}$ et non $\pi$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a < 0$ et $b > 0$, alors on peut choisir $\theta \in \left]\frac{\pi}{2}\,;\pi\right[$ » et la proposition B : « $\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$ ».`,
    r`**Étape 1 — Déterminer un argument de $1-i$.**
$\lvert 1-i\rvert = \sqrt{1^2 + (-1)^2} = \sqrt{2}$, $\cos\alpha = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$ et $\sin\alpha = -\frac{\sqrt{2}}{2}$, donc $\arg(1-i) \equiv -\frac{\pi}{4} \pmod{2\pi}$.

**Étape 2 — Utiliser la règle de la puissance.**
Pour $n \in \mathbb{Z}$, $\arg(z^n) \equiv n\arg(z) \pmod{2\pi}$. Ainsi :
$$\arg\left((1-i)^6\right) \equiv 6 \times \left(-\frac{\pi}{4}\right) = -\frac{3\pi}{2} \pmod{2\pi}.$$

**Étape 3 — Se ramener dans $]-\pi\,;\pi]$.**
On ajoute $2\pi$ : $-\frac{3\pi}{2} + 2\pi = \frac{\pi}{2}$. On peut vérifier que $(1-i)^2 = -2i$, donc $(1-i)^6 = (-2i)^3 = 8i$, qui a bien pour argument $\frac{\pi}{2}$.

> **Conclusion.** Un argument de $z$ dans $]-\pi\,;\pi]$ est « pi/2 », soit $\frac{\pi}{2}$.`,
    r`**Étape 1 — Déterminer le module et un argument de chaque facteur.**
Pour $1+i$ : le module vaut $\sqrt{2}$ et $\cos\theta_1 = \sin\theta_1 = \frac{\sqrt{2}}{2}$, donc $\arg(1+i) \equiv \frac{\pi}{4} \pmod{2\pi}$. Pour $\sqrt{3}-i$ : le module vaut $\sqrt{3+1} = 2$, $\cos\theta_2 = \frac{\sqrt{3}}{2}$ et $\sin\theta_2 = -\frac{1}{2}$, donc $\arg(\sqrt{3}-i) \equiv -\frac{\pi}{6} \pmod{2\pi}$.

**Étape 2 — Appliquer la règle du quotient.**
$$\arg\left(\frac{1+i}{\sqrt{3}-i}\right) \equiv \frac{\pi}{4} - \left(-\frac{\pi}{6}\right) = \frac{3\pi}{12} + \frac{2\pi}{12} = \frac{5\pi}{12} \pmod{2\pi}.$$

**Étape 3 — Écarter les autres propositions.**
La proposition A soustrait $\frac{\pi}{6}$ au lieu de l'ajouter et donne $\frac{\pi}{12}$. La proposition B est l'opposé de la bonne valeur. La proposition C ne correspond à aucun calcul issu des arguments. Le module de $z$ vaut d'ailleurs $\frac{\sqrt{2}}{2}$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5\pi}{12}$ ».`,
    r`**Étape 1 — Calculer $(1+i)^2$ et $(1-i)^2$.**
$(1+i)^2 = 1 + 2i + i^2 = 2i$ et $(1-i)^2 = 1 - 2i + i^2 = -2i$.

**Étape 2 — Élever à la puissance 4.**
$(1+i)^8 = \left((1+i)^2\right)^4 = (2i)^4 = 2^4 \times i^4 = 16$, car $i^4 = 1$. De même, $(1-i)^8 = (-2i)^4 = (-2)^4 \times i^4 = 16$.

**Étape 3 — Additionner et prendre le module.**
Ainsi $z = 16 + 16 = 32$. C'est un réel strictement positif, donc son module vaut $\lvert z\rvert = 32$ et son argument est $0$ modulo $2\pi$.

> **Conclusion.** Le module de $z$ vaut $\boxed{32}$.`,
    r`**Étape 1 — Calculer le module de $z$.**
Pour $a$ réel, $\lvert z\rvert = \lvert a+i\rvert = \sqrt{a^2 + 1^2} = \sqrt{a^2+1}$, qui est un réel strictement positif.

**Étape 2 — Utiliser la définition du cosinus de l'argument.**
Si $\theta$ est un argument de $z = a + ib$, alors $\cos\theta = \frac{a}{\lvert z\rvert}$. Ici $b = 1$ et $\lvert z\rvert = \sqrt{a^2+1}$, donc :
$$\cos\theta = \frac{a}{\sqrt{a^2+1}}.$$

**Étape 3 — Contrôler sur un exemple.**
Pour $a = \sqrt{3}$, $z = \sqrt{3}+i$ a pour module $2$ et pour argument $\frac{\pi}{6}$, donc $\cos\theta = \frac{\sqrt{3}}{2}$ ; la formule redonne $\frac{\sqrt{3}}{\sqrt{3+1}} = \frac{\sqrt{3}}{2}$.

> **Conclusion.** On obtient $\cos\theta = \boxed{\frac{a}{\sqrt{a^2+1}}}$, soit [code]a/sqrt(a^2+1)[/code].`,
    r`**Étape 1 — Simplifier $z$.**
En multipliant numérateur et dénominateur par le conjugué $1+i$ :
$$z = \frac{(1+i)^2}{(1-i)(1+i)} = \frac{2i}{2} = i.$$
Donc $z = i$ : la proposition B est vraie.

**Étape 2 — Déterminer le module et un argument de $z$.**
$\lvert z\rvert = \lvert i\rvert = 1$ : la proposition A est vraie. Le point d'affixe $i$ est sur l'axe imaginaire du côté positif, donc $\arg(z) \equiv \frac{\pi}{2} \pmod{2\pi}$ : la proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
$z = i$ n'est pas réel, donc il n'est pas un réel strictement négatif : la proposition D est fausse. On peut aussi contrôler que $\lvert z\rvert = \frac{\lvert 1+i\rvert}{\lvert 1-i\rvert} = \frac{\sqrt{2}}{\sqrt{2}} = 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert z\rvert = 1$ », la proposition B : « $z = i$ » et la proposition C : « $\arg(z) \equiv \frac{\pi}{2} \pmod{2\pi}$ ».`,
    r`**Étape 1 — Factoriser par l'angle moitié.**
Pour $\theta$ réel :
$$1 + \mathrm{e}^{i\theta} = \mathrm{e}^{i\theta/2}\left(\mathrm{e}^{-i\theta/2} + \mathrm{e}^{i\theta/2}\right) = 2\cos\left(\frac{\theta}{2}\right)\mathrm{e}^{i\theta/2}.$$

**Étape 2 — Étudier le signe du facteur réel.**
Pour $\theta \in ]0\,;\pi[$, on a $\frac{\theta}{2} \in \left]0\,;\frac{\pi}{2}\right[$, donc $\cos\left(\frac{\theta}{2}\right) > 0$. Le facteur $2\cos\left(\frac{\theta}{2}\right)$ est un réel strictement positif : il ne modifie pas l'argument.

**Étape 3 — Conclure et écarter les distracteurs.**
Ainsi $z$ a pour argument $\frac{\theta}{2}$ modulo $2\pi$ : la proposition C convient. La proposition A est fausse car un argument ne s'additionne pas dans une somme. La proposition B est l'argument de $1 + \mathrm{e}^{-i\theta}$. La proposition D correspondrait à un facteur réel négatif.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\theta}{2}$ ».`,
    r`**Étape 1 — Calculer le module du numérateur.**
$\lvert 1 - i\sqrt{3}\rvert = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = \sqrt{4} = 2$.

**Étape 2 — Calculer le module du dénominateur.**
$\lvert 1+i\rvert = \sqrt{1^2 + 1^2} = \sqrt{2}$.

**Étape 3 — Appliquer les propriétés du module.**
Le module du quotient vaut $\frac{2}{\sqrt{2}} = \sqrt{2}$. En élevant à la puissance $12$, le module est élevé à la même puissance :
$$\left\lvert \left(\frac{1-i\sqrt{3}}{1+i}\right)^{12}\right\rvert = (\sqrt{2})^{12} = \left((\sqrt{2})^2\right)^6 = 2^6 = 64.$$

> **Conclusion.** Le module de $z$ vaut $\boxed{64}$.`,
    r`**Étape 1 — Écrire $\sqrt{3}+i$ sous forme trigonométrique.**
$\lvert \sqrt{3}+i\rvert = \sqrt{3+1} = 2$, $\cos\alpha = \frac{\sqrt{3}}{2}$ et $\sin\alpha = \frac{1}{2}$, donc $\sqrt{3}+i = 2\mathrm{e}^{i\pi/6}$.

**Étape 2 — Écrire $z_n$ et imposer la condition.**
$z_n = 2^n \mathrm{e}^{in\pi/6}$. Comme $2^n > 0$, le nombre $z_n$ est un réel strictement négatif si et seulement si $n\frac{\pi}{6} \equiv \pi \pmod{2\pi}$, c'est-à-dire $\frac{n}{6} \equiv 1 \pmod{2}$, ou encore $n \equiv 6 \pmod{12}$.

**Étape 3 — Écarter les distracteurs.**
Pour $n \equiv 3 \pmod{6}$, $z_n$ est imaginaire pur. Pour $n \equiv 0 \pmod{12}$, $z_n$ est réel positif. La proposition D oublie que le multiple de $\pi$ doit être impair : pour $n = 12$, $z_{12} = 2^{12} > 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $n \equiv 6 \pmod{12}$ ».`,
    r`**Étape 1 — Calculer le module du numérateur.**
$\lvert (a+i)^2\rvert = \lvert a+i\rvert^2 = \left(\sqrt{a^2+1}\right)^2 = a^2+1$.

**Étape 2 — Calculer le module du dénominateur.**
$\lvert a-i\rvert = \sqrt{a^2 + (-1)^2} = \sqrt{a^2+1}$, quantité strictement positive pour tout réel $a$.

**Étape 3 — Diviser les modules.**
Le module d'un quotient est le quotient des modules :
$$\lvert z\rvert = \frac{a^2+1}{\sqrt{a^2+1}} = \sqrt{a^2+1}.$$
On peut contrôler avec $a = 0$ : $z = \frac{i^2}{-i} = \frac{-1}{-i} = -i$, de module $1 = \sqrt{0+1}$.

> **Conclusion.** Le module de $z$ est $\boxed{\sqrt{a^2+1}}$, soit [code]sqrt(a^2+1)[/code].`,
  ],
  "exp-complexes-trigonometrie-methodes-s1": [
    r`**Étape 1 — Reconnaître la valeur remarquable.**
Le cours donne $\mathrm{e}^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}$. Or $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Écrire la forme algébrique.**
On obtient $\mathrm{e}^{i\pi/3}=\frac{1}{2}+i\frac{\sqrt{3}}{2}$ : la partie réelle vaut $\frac{1}{2}$ et la partie imaginaire vaut $\frac{\sqrt{3}}{2}$.

**Étape 3 — Écarter les distracteurs.**
A échange le cosinus et le sinus ; C a un signe imaginaire faux puisque $\sin\frac{\pi}{3}>0$ ; D confond $\cos\frac{\pi}{3}$ et $\sin\frac{\pi}{3}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}+i\frac{\sqrt{3}}{2}$ ».`,
    r`**Étape 1 — Appliquer la règle des puissances.**
Pour tout entier $n$, $\left(r\mathrm{e}^{i\theta}\right)^n=r^n\mathrm{e}^{in\theta}$. Ici $r=2$ et $n=3$, donc $\left(2\mathrm{e}^{i\pi/6}\right)^3=2^3\mathrm{e}^{i3\pi/6}=8\mathrm{e}^{i\pi/2}$.

**Étape 2 — Lire le module.**
La forme exponentielle $8\mathrm{e}^{i\pi/2}$ a pour module $8$. Comme $\mathrm{e}^{i\pi/2}=i$, on a $z=8i$, nombre imaginaire pur de module $8$.

**Étape 3 — Vérifier.**
Le module d'une puissance est la puissance du module : $2^3=8$. On a bien $\lvert z\rvert=8$.

> **Conclusion.** Le module de $z$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Se rappeler la valeur remarquable.**
Le cours indique $\mathrm{e}^{i\pi}=\cos\pi+i\sin\pi$. Le point d'argument $\pi$ est le point $(-1\,;\,0)$ du cercle trigonométrique.

**Étape 2 — Calculer.**
On a $\cos\pi=-1$ et $\sin\pi=0$, donc $\mathrm{e}^{i\pi}=-1+i\times0=-1$.

**Étape 3 — Contrôler le module et l'argument.**
Le nombre $-1$ est bien non nul, de module $\lvert -1\rvert=1$, et son argument principal est $\pi$, ce qui redonne $1\times\mathrm{e}^{i\pi}$.

> **Conclusion.** La valeur exacte de $\mathrm{e}^{i\pi}$ est « -1 ».`,
    r`**Étape 1 — Passer en forme algébrique.**
On a $\mathrm{e}^{i\pi/6}=\frac{\sqrt{3}}{2}+\frac{i}{2}$. En multipliant par le réel $a$ : $z=a\mathrm{e}^{i\pi/6}=a\left(\frac{\sqrt{3}}{2}+\frac{i}{2}\right)$.

**Étape 2 — Identifier la partie imaginaire.**
La forme algébrique est $z=\frac{a\sqrt{3}}{2}+i\frac{a}{2}$, donc $\operatorname{Im}(z)=\frac{a}{2}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=4$, on obtient $z=4\mathrm{e}^{i\pi/6}=2\sqrt{3}+2i$, dont la partie imaginaire vaut $2$, bien égale à $\frac{4}{2}$.

> **Conclusion.** On obtient $\operatorname{Im}(z)=\boxed{a/2}$, soit [code]a/2[/code].`,
    r`**Étape 1 — Calculer le module.**
Pour $z=-1+i$, on a $\lvert z\rvert=\sqrt{(-1)^2+1^2}=\sqrt{2}$.

**Étape 2 — Déterminer un argument.**
Le point $(-1\,;\,1)$ est dans le deuxième quadrant. On cherche $\theta$ tel que $\cos\theta=-\frac{1}{\sqrt{2}}$ et $\sin\theta=\frac{1}{\sqrt{2}}$ : $\theta=\frac{3\pi}{4}$ convient.

**Étape 3 — Conclure et écarter les distracteurs.**
Ainsi $z=\sqrt{2}\mathrm{e}^{i3\pi/4}$, proposition C. A correspond à l'angle $\frac{\pi}{4}$ (mauvais quadrant), B à l'angle $-\frac{\pi}{4}$ et D utilise le module $2$ au lieu de $\sqrt{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{2}\mathrm{e}^{i3\pi/4}$ ».`,
    r`**Étape 1 — Étudier les propositions A et B.**
Ajouter $2\pi$ à l'argument ne change pas le complexe : $2\mathrm{e}^{i(\pi/3+2\pi)}=2\mathrm{e}^{i\pi/3}$, donc A est vraie. En revanche $2\mathrm{e}^{i5\pi/3}=2\mathrm{e}^{-i\pi/3}$ est le conjugué de $z$, donc B est fausse.

**Étape 2 — Étudier les propositions C et D.**
On a $\mathrm{e}^{i\pi/3}=\frac{1}{2}+i\frac{\sqrt{3}}{2}$, donc $2\mathrm{e}^{i\pi/3}=1+i\sqrt{3}$ : C est vraie. Enfin $-2\mathrm{e}^{-i2\pi/3}=2\mathrm{e}^{i\pi}\mathrm{e}^{-i2\pi/3}=2\mathrm{e}^{i\pi/3}$ : D est vraie.

**Étape 3 — Rassembler les réponses.**
Les propositions A, C et D sont vraies ; B est fausse.

> **Conclusion.** La proposition A : « $2\mathrm{e}^{i(\pi/3+2\pi)}$ » est vraie, la proposition C : « $1+i\sqrt{3}$ » est vraie et la proposition D : « $-2\mathrm{e}^{-i2\pi/3}$ » est vraie.`,
    r`**Étape 1 — Appliquer la règle des puissances.**
On a $\left(\mathrm{e}^{i\pi/6}\right)^4=\mathrm{e}^{i4\pi/6}=\mathrm{e}^{i2\pi/3}$ et $\left(\mathrm{e}^{i\pi/3}\right)^2=\mathrm{e}^{i2\pi/3}$.

**Étape 2 — Multiplier les deux facteurs.**
En ajoutant les arguments : $z=\mathrm{e}^{i2\pi/3}\mathrm{e}^{i2\pi/3}=\mathrm{e}^{i4\pi/3}$.

**Étape 3 — Revenir à la forme algébrique.**
On écrit $\frac{4\pi}{3}=2\pi-\frac{2\pi}{3}$, donc $\mathrm{e}^{i4\pi/3}=\mathrm{e}^{-i2\pi/3}=\cos\frac{2\pi}{3}-i\sin\frac{2\pi}{3}=-\frac{1}{2}-i\frac{\sqrt{3}}{2}$. La partie réelle vaut $-\frac{1}{2}$.

> **Conclusion.** La partie réelle de $z$ est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire la valeur remarquable.**
On sait que $\mathrm{e}^{i\pi/4}=\frac{\sqrt{2}}{2}+i\frac{\sqrt{2}}{2}$.

**Étape 2 — Multiplier par le réel a.**
$z=a\mathrm{e}^{i\pi/4}=a\left(\frac{\sqrt{2}}{2}+i\frac{\sqrt{2}}{2}\right)=\frac{a\sqrt{2}}{2}+i\frac{a\sqrt{2}}{2}$. La partie réelle est donc $\frac{a\sqrt{2}}{2}$.

**Étape 3 — Vérifier.**
Pour $a=2$, $z=2\mathrm{e}^{i\pi/4}=\sqrt{2}+i\sqrt{2}$, de partie réelle $\sqrt{2}$ ; la formule donne $\frac{2\sqrt{2}}{2}=\sqrt{2}$, ce qui est cohérent.

> **Conclusion.** La partie réelle de $z$ est $\boxed{a\sqrt{2}/2}$, soit [code]a*sqrt(2)/2[/code].`,
    r`**Étape 1 — Passer chaque facteur en forme exponentielle.**
$1+i=\sqrt{2}\mathrm{e}^{i\pi/4}$, donc $(1+i)^4=(\sqrt{2})^4\mathrm{e}^{i\pi}=4\times(-1)=-4$.
$\sqrt{3}-i=2\mathrm{e}^{-i\pi/6}$, donc $(\sqrt{3}-i)^2=4\mathrm{e}^{-i\pi/3}$.

**Étape 2 — Calculer le quotient.**
$z=\frac{-4}{4\mathrm{e}^{-i\pi/3}}=-\mathrm{e}^{i\pi/3}=\mathrm{e}^{i\pi}\mathrm{e}^{i\pi/3}=\mathrm{e}^{i4\pi/3}$.

**Étape 3 — Revenir à la forme algébrique.**
$\mathrm{e}^{i4\pi/3}=-\frac{1}{2}-i\frac{\sqrt{3}}{2}$, proposition A. B a la partie imaginaire positive, C a la partie réelle positive et D oublie la division du module par $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{2}-i\frac{\sqrt{3}}{2}$ ».`,
    r`**Étape 1 — Écrire le quotient en forme exponentielle.**
On a $\sqrt{3}+i=2\mathrm{e}^{i\pi/6}$ et $1+i=\sqrt{2}\mathrm{e}^{i\pi/4}$.

**Étape 2 — Diviser.**
$\frac{\sqrt{3}+i}{1+i}=\frac{2}{\sqrt{2}}\mathrm{e}^{i(\pi/6-\pi/4)}=\sqrt{2}\mathrm{e}^{-i\pi/12}$, car $\frac{\pi}{6}-\frac{\pi}{4}=-\frac{\pi}{12}$.

**Étape 3 — Élever à la puissance 12.**
$z=\left(\sqrt{2}\right)^{12}\mathrm{e}^{-i12\pi/12}=2^6\mathrm{e}^{-i\pi}=64\times(-1)=-64$.

**Étape 4 — Vérifier.**
Le résultat est réel négatif : c'est cohérent avec un argument égal à $\pi$ modulo $2\pi$. On a bien $z=-64$.

> **Conclusion.** La valeur exacte de $z$ est $\boxed{-64}$.`,
    r`**Étape 1 — Calculer module et argument de z.**
$\lvert z\rvert=\sqrt{1^2+(\sqrt{3})^2}=\sqrt{4}=2$. Pour l'argument, $\cos\theta=\frac{1}{2}$ et $\sin\theta=\frac{\sqrt{3}}{2}$ donnent $\theta=\frac{\pi}{3}$. Donc A et B sont vraies.

**Étape 2 — Calculer les puissances.**
$z^3=2^3\mathrm{e}^{i3\pi/3}=8\mathrm{e}^{i\pi}=-8$ : D est vraie. Puis $z^6=(z^3)^2=(-8)^2=64$, ou $2^6\mathrm{e}^{i2\pi}=64$ : C est fausse car elle annonce $-64$.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies, C est fausse.

> **Conclusion.** La proposition A : « $\lvert z\rvert=2$ » est vraie, la proposition B : « $z=2\mathrm{e}^{i\pi/3}$ » est vraie et la proposition D : « $z^3=-8$ » est vraie.`,
    r`**Étape 1 — Écrire 1+i en forme exponentielle.**
$\lvert 1+i\rvert=\sqrt{2}$ et $\arg(1+i)=\frac{\pi}{4}$, donc $1+i=\sqrt{2}\mathrm{e}^{i\pi/4}$.

**Étape 2 — Élever à la puissance 8.**
$(1+i)^8=(\sqrt{2})^8\mathrm{e}^{i8\pi/4}=2^4\mathrm{e}^{i2\pi}=16\times1=16$.

**Étape 3 — Contrôler.**
L'argument $2\pi$ est un multiple de $2\pi$, donc $z$ est réel positif ; son module est $(\sqrt{2})^8=16$. On trouve bien $z=16$.

> **Conclusion.** La valeur exacte de $z$ est « 16 ».`,
    r`**Étape 1 — Passer en forme exponentielle.**
$1+i=\sqrt{2}\mathrm{e}^{i\pi/4}$ et $1-i=\sqrt{2}\mathrm{e}^{-i\pi/4}$.

**Étape 2 — Calculer chaque puissance.**
$(1+i)^{10}=(\sqrt{2})^{10}\mathrm{e}^{i10\pi/4}=2^5\mathrm{e}^{i5\pi/2}=32\mathrm{e}^{i\pi/2}=32i$.
$(1-i)^8=(\sqrt{2})^8\mathrm{e}^{-i8\pi/4}=2^4\mathrm{e}^{-i2\pi}=16$.

**Étape 3 — Diviser et écarter les distracteurs.**
$z=\frac{32i}{16}=2i$, proposition D. A est fausse car $(1-i)^8=16$ et non $-16$ ; B et C sont réels, alors que $z$ est imaginaire pur.

> **Conclusion.** La bonne réponse est la proposition D : « $2i$ ».`,
    r`**Étape 1 — Calculer le numérateur.**
$\left(2\mathrm{e}^{i\pi/3}\right)^9=2^9\mathrm{e}^{i9\pi/3}=512\mathrm{e}^{i3\pi}=512\times(-1)=-512$.

**Étape 2 — Calculer le dénominateur.**
$\left(\sqrt{2}\mathrm{e}^{i\pi/4}\right)^8=(\sqrt{2})^8\mathrm{e}^{i8\pi/4}=16\mathrm{e}^{i2\pi}=16$.

**Étape 3 — Diviser.**
$z=\frac{-512}{16}=-32$.

**Étape 4 — Vérifier.**
Le module vaut $\frac{2^9}{(\sqrt{2})^8}=\frac{512}{16}=32$ et l'argument vaut $3\pi-2\pi=\pi$ modulo $2\pi$ : on obtient bien $32\mathrm{e}^{i\pi}=-32$.

> **Conclusion.** La valeur exacte de $z$ est $\boxed{-32}$.`,
    r`**Étape 1 — Élever le module à la puissance 5.**
$z=a\mathrm{e}^{i\pi/5}$ avec $a>0$, donc $z^5=a^5\mathrm{e}^{i5\pi/5}=a^5\mathrm{e}^{i\pi}$.

**Étape 2 — Simplifier.**
Comme $\mathrm{e}^{i\pi}=-1$, on obtient $z^5=-a^5$. Le résultat est réel négatif pour tout $a>0$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=2$, $z=2\mathrm{e}^{i\pi/5}$ a pour puissance cinquième $2^5\mathrm{e}^{i\pi}=32\times(-1)=-32$, ce qui correspond à $-a^5=-32$.

> **Conclusion.** On obtient $z^5=\boxed{-a^5}$, soit [code]-a^5[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$z^7=\mathrm{e}^{i7\pi/7}=\mathrm{e}^{i\pi}=-1$, donc A est fausse. Alors $z^{14}=(z^7)^2=(-1)^2=1$, donc B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Le cours donne $\overline{\mathrm{e}^{i\theta}}=\mathrm{e}^{-i\theta}=\left(\mathrm{e}^{i\theta}\right)^{-1}$, donc C est vraie. Enfin $2026=14\times144+10$, donc $z^{2026}=\mathrm{e}^{i2026\pi/7}=\mathrm{e}^{i(288\pi+10\pi/7)}=\mathrm{e}^{i10\pi/7}=-\mathrm{e}^{i3\pi/7}$ : D est vraie.

**Étape 3 — Rassembler.**
Les propositions B, C et D sont vraies ; A est fausse.

> **Conclusion.** La proposition B : « $z^{14}=1$ » est vraie, la proposition C : « $\overline{z}=z^{-1}$ » est vraie et la proposition D : « $z^{2026}=-\mathrm{e}^{i3\pi/7}$ » est vraie.`,
    r`**Étape 1 — Passer les deux bases en forme exponentielle.**
$1+i\sqrt{3}=2\mathrm{e}^{i\pi/3}$ car $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$. Et $1-i=\sqrt{2}\mathrm{e}^{-i\pi/4}$.

**Étape 2 — Calculer le quotient puis sa puissance.**
$\frac{1+i\sqrt{3}}{1-i}=\frac{2}{\sqrt{2}}\mathrm{e}^{i(\pi/3+\pi/4)}=\sqrt{2}\mathrm{e}^{i7\pi/12}$. Donc $z=(\sqrt{2})^{10}\mathrm{e}^{i10\times7\pi/12}=32\mathrm{e}^{i35\pi/6}$.

**Étape 3 — Réduire l'argument.**
$35\pi/6=4\pi+11\pi/6$, donc $\mathrm{e}^{i35\pi/6}=\mathrm{e}^{i11\pi/6}$. Or $11\pi/6=2\pi-\pi/6\equiv-\pi/6$ modulo $2\pi$, et $-\frac{\pi}{6}$ appartient à $]-\pi\,;\pi]$ : l'argument principal est $-\frac{\pi}{6}$, proposition B. C ne correspond pas à l'angle obtenu ; D, égal à $11\pi/6$, dépasse $\pi$ et n'est pas principal.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Simplifier z(x).**
$z(x)=\mathrm{e}^{i3x}\mathrm{e}^{-i5x}=\mathrm{e}^{i(3x-5x)}=\mathrm{e}^{-i2x}$.

**Étape 2 — Prendre le conjugué.**
$\overline{z(x)}=\overline{\mathrm{e}^{-i2x}}=\mathrm{e}^{i2x}$.

**Étape 3 — Additionner et reconnaître la formule d'Euler.**
$z(x)+\overline{z(x)}=\mathrm{e}^{-i2x}+\mathrm{e}^{i2x}=2\cos(2x)$, car $\cos\theta=\frac{\mathrm{e}^{i\theta}+\mathrm{e}^{-i\theta}}{2}$ avec $\theta=2x$.

**Étape 4 — Vérifier.**
Pour $x=0$, $z(0)+\overline{z(0)}=1+1=2$ et $2\cos 0=2$ ; pour $x=\frac{\pi}{4}$, on obtient $2\cos\frac{\pi}{2}=0$.

> **Conclusion.** On obtient $z(x)+\overline{z(x)}=\boxed{2\cos(2x)}$, soit [code]2*cos(2*x)[/code].`,
    r`**Étape 1 — Passer les bases en forme exponentielle.**
$1+i=\sqrt{2}\mathrm{e}^{i\pi/4}$ et $1-i=\sqrt{2}\mathrm{e}^{-i\pi/4}$.

**Étape 2 — Calculer les deux puissances.**
$(1+i)^{2020}=(\sqrt{2})^{2020}\mathrm{e}^{i2020\pi/4}=2^{1010}\mathrm{e}^{i505\pi}=-2^{1010}$, car $505$ est impair.
$(1-i)^{2016}=(\sqrt{2})^{2016}\mathrm{e}^{-i2016\pi/4}=2^{1008}\mathrm{e}^{-i504\pi}=2^{1008}$, car $504$ est pair.

**Étape 3 — Diviser et écarter les distracteurs.**
$z=\frac{-2^{1010}}{2^{1008}}=-2^2=-4$, proposition A. B est l'opposé, C est imaginaire pur et D vient de l'erreur signalée sur le module de $(1-i)^{2016}$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Passer z en forme exponentielle.**
$\sqrt{3}+i=2\mathrm{e}^{i\pi/6}$ et $1-i=\sqrt{2}\mathrm{e}^{-i\pi/4}$.

**Étape 2 — Diviser.**
$z=\frac{2}{\sqrt{2}}\mathrm{e}^{i(\pi/6+\pi/4)}=\sqrt{2}\mathrm{e}^{i5\pi/12}$. Le module de $z^n$ est $(\sqrt{2})^n>0$ : $z^n$ est réel strictement positif si et seulement si son argument est un multiple de $2\pi$.

**Étape 3 — Résoudre la condition.**
$z^n=\left(\sqrt{2}\right)^n\mathrm{e}^{i5n\pi/12}$ est réel positif si et seulement si $\frac{5n\pi}{12}=2k\pi$ avec $k\in\mathbb{Z}$, soit $5n=24k$. Comme $5$ et $24$ sont premiers entre eux, $24$ divise $n$.

**Étape 4 — Donner le plus petit n.**
Le plus petit entier $n\ge1$ multiple de $24$ est $n=24$. Pour $n=24$, $z^{24}=(\sqrt{2})^{24}\mathrm{e}^{i10\pi}=2^{12}>0$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{24}$.`,
  ],
  "exp-complexes-trigonometrie-methodes-s2": [
    r`**Étape 1 — Retrouver les formules d'Euler.**
Pour tout réel $\theta$, les formules d'Euler sont
$$\cos\theta = \frac{\mathrm{e}^{i\theta}+\mathrm{e}^{-i\theta}}{2} \qquad\text{et}\qquad \sin\theta = \frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2i}.$$
La division par $2i$ (et non par $2$) est indispensable : $\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}=2i\sin\theta$.

**Étape 2 — Écarter les autres propositions.**
La proposition A confond partie réelle et partie imaginaire : $\sin\theta$ est la partie imaginaire de $\mathrm{e}^{i\theta}$, pas sa partie réelle. La proposition C donne $\frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2}=i\sin\theta$ et non $\sin\theta$. La proposition D est l'opposée de la bonne formule. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin\theta = \frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2i}$ ».`,
    r`**Étape 1 — Remplacer $\cos x$ par son expression exponentielle.**
D'après la formule d'Euler, $\cos x = \frac{\mathrm{e}^{ix}+\mathrm{e}^{-ix}}{2}$, donc
$$\cos^2 x = \frac{1}{4}\left(\mathrm{e}^{ix}+\mathrm{e}^{-ix}\right)^2 = \frac{1}{4}\left(\mathrm{e}^{2ix}+2+\mathrm{e}^{-2ix}\right).$$

**Étape 2 — Regrouper les termes conjugués.**
On a $\mathrm{e}^{2ix}+\mathrm{e}^{-2ix}=2\cos(2x)$, d'où
$$\cos^2 x = \frac{1}{4}\times 2\cos(2x)+\frac{2}{4} = \frac{1}{2}+\frac{1}{2}\cos(2x).$$
Ainsi $a=\frac{1}{2}$ et $b=\frac{1}{2}$.

**Étape 3 — Vérifier.**
En $x=0$, le membre de droite vaut $\frac{1}{2}+\frac{1}{2}=1=\cos^2 0$. Le coefficient cherché est donc bien $b=\frac{1}{2}$.

> **Conclusion.** On obtient $b=\boxed{0,5}$.`,
    r`**Étape 1 — Reconnaître une somme conjuguée.**
Posons $z=\mathrm{e}^{i\pi/3}$. Alors $\mathrm{e}^{-i\pi/3}=\overline{z}$, et
$$\mathrm{e}^{i\pi/3}+\mathrm{e}^{-i\pi/3}=2\cos\frac{\pi}{3}$$
d'après la formule d'Euler lue dans l'autre sens.

**Étape 2 — Calculer.**
Comme $\cos\frac{\pi}{3}=\frac{1}{2}$, on obtient
$$\mathrm{e}^{i\pi/3}+\mathrm{e}^{-i\pi/3}=2\times\frac{1}{2}=1.$$

**Étape 3 — Contrôler en forme algébrique.**
On a $\mathrm{e}^{i\pi/3}=\frac{1}{2}+i\frac{\sqrt{3}}{2}$ et $\mathrm{e}^{-i\pi/3}=\frac{1}{2}-i\frac{\sqrt{3}}{2}$ : la somme vaut bien $1$.

> **Conclusion.** La valeur exacte est « 1 ».`,
    r`**Étape 1 — Écrire $\sin x$ avec la formule d'Euler.**
On a $\sin x=\frac{\mathrm{e}^{ix}-\mathrm{e}^{-ix}}{2i}$, donc
$$\sin^2 x=\frac{\left(\mathrm{e}^{ix}-\mathrm{e}^{-ix}\right)^2}{(2i)^2}=\frac{\mathrm{e}^{2ix}-2+\mathrm{e}^{-2ix}}{-4}.$$

**Étape 2 — Regrouper et utiliser Euler.**
En changeant le signe du numérateur et du dénominateur,
$$\sin^2 x=\frac{2-\mathrm{e}^{2ix}-\mathrm{e}^{-2ix}}{4}=\frac{1}{2}-\frac{1}{2}\cos(2x)=\frac{1-\cos(2x)}{2}.$$

**Étape 3 — Vérifier.**
En $x=0$, on trouve $0=\sin^2 0$ ; en $x=\frac{\pi}{2}$, on trouve $\frac{1-\cos\pi}{2}=1=\sin^2\frac{\pi}{2}$. Les deux contrôles sont cohérents.

> **Conclusion.** On obtient $\sin^2 x=\boxed{\frac{1-\cos(2x)}{2}}$, soit [code](1-cos(2*x))/2[/code].`,
    r`**Étape 1 — Mettre l'angle moitié en facteur.**
On factorise par $\mathrm{e}^{i\theta/2}$ :
$$1+\mathrm{e}^{i\theta}=\mathrm{e}^{i\theta/2}\left(\mathrm{e}^{-i\theta/2}+\mathrm{e}^{i\theta/2}\right).$$

**Étape 2 — Reconnaître la somme d'Euler.**
Or $\mathrm{e}^{i\theta/2}+\mathrm{e}^{-i\theta/2}=2\cos\frac{\theta}{2}$, donc
$$1+\mathrm{e}^{i\theta}=2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}.$$
C'est A.

**Étape 3 — Écarter les distracteurs.**
La proposition B utilise $2i\sin\frac{\theta}{2}$ au lieu de $2\cos\frac{\theta}{2}$ ; la proposition C garde $\mathrm{e}^{i\theta}$ au lieu de $\mathrm{e}^{i\theta/2}$ ; la proposition D oublie le facteur $2$. Pour $\theta=\frac{\pi}{2}$, A donne $2\cos\frac{\pi}{4}\,\mathrm{e}^{i\pi/4}=\sqrt{2}\,\mathrm{e}^{i\pi/4}=1+i$.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}$ ».`,
    r`**Étape 1 — Appliquer Euler au cube.**
Avec $\sin x=\frac{\mathrm{e}^{ix}-\mathrm{e}^{-ix}}{2i}$ et $(2i)^3=-8i$ :
$$\sin^3 x=\frac{\left(\mathrm{e}^{ix}-\mathrm{e}^{-ix}\right)^3}{(2i)^3}=\frac{\left(\mathrm{e}^{ix}-\mathrm{e}^{-ix}\right)^3}{-8i}.$$
Or $(a-b)^3=a^3-3a^2b+3ab^2-b^3$ :
$$\left(\mathrm{e}^{ix}-\mathrm{e}^{-ix}\right)^3=\mathrm{e}^{3ix}-3\mathrm{e}^{ix}+3\mathrm{e}^{-ix}-\mathrm{e}^{-3ix}.$$

**Étape 2 — Regrouper les termes.**
On obtient :
$$\sin^3 x=\frac{1}{-8i}\left[\left(\mathrm{e}^{3ix}-\mathrm{e}^{-3ix}\right)-3\left(\mathrm{e}^{ix}-\mathrm{e}^{-ix}\right)\right]=\frac{2i\sin 3x-6i\sin x}{-8i}.$$
Ainsi $\sin^3 x=-\frac{1}{4}\sin(3x)+\frac{3}{4}\sin x$. Donc $a=\frac{3}{4}$, $b=-\frac{1}{4}$ et $a+b=\frac{1}{2}$.

**Étape 3 — Vérifier.**
En $x=\frac{\pi}{2}$ : $\frac{3}{4}+\frac{1}{4}=1=\sin^3\frac{\pi}{2}$.

> **Conclusion.** On obtient $a+b=\boxed{0,5}$.`,
    r`**Étape 1 — Appliquer la formule de factorisation.**
Pour tous réels $p$ et $q$, $\cos p+\cos q=2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$. On prend $p=5x$ et $q=3x$ :
$$\cos(5x)+\cos(3x)=2\cos\frac{5x+3x}{2}\cos\frac{5x-3x}{2}=2\cos(4x)\cos(x).$$

**Étape 2 — Justifier par l'angle moitié.**
La factorisation par les exponentielles redonne le résultat : $\mathrm{e}^{ip}+\mathrm{e}^{iq}=2\cos\frac{p-q}{2}\,\mathrm{e}^{i(p+q)/2}$, et $\cos(-x)=\cos x$.

**Étape 3 — Vérifier.**
En $x=0$ : $\cos 0+\cos 0=2$ et $2\cos 0\cos 0=2$. En $x=\frac{\pi}{6}$ : $\cos\frac{5\pi}{6}+\cos\frac{\pi}{2}=-\frac{\sqrt{3}}{2}$ et $2\cos\frac{2\pi}{3}\cos\frac{\pi}{6}=2\times\left(-\frac{1}{2}\right)\times\frac{\sqrt{3}}{2}=-\frac{\sqrt{3}}{2}$. Le produit trouvé est correct.

> **Conclusion.** On obtient $\cos(3x)+\cos(5x)=\boxed{2\cos(4x)\cos x}$, soit [code]2*cos(4*x)*cos(x)[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la formule d'Euler du cosinus : elle est vraie. La proposition B oublie le facteur $i$ : $\frac{\mathrm{e}^{i\theta}-\mathrm{e}^{-i\theta}}{2}=i\sin\theta$, elle est fausse.

**Étape 2 — Vérifier la proposition C.**
En factorisant par $\mathrm{e}^{i(\alpha+\beta)/2}$ :
$$\mathrm{e}^{i\alpha}+\mathrm{e}^{i\beta}=\mathrm{e}^{i(\alpha+\beta)/2}\left(\mathrm{e}^{i(\alpha-\beta)/2}+\mathrm{e}^{-i(\alpha-\beta)/2}\right)=2\cos\frac{\alpha-\beta}{2}\,\mathrm{e}^{i(\alpha+\beta)/2}.$$
C est vraie.

**Étape 3 — Vérifier la proposition D.**
En prenant la partie imaginaire de cette identité avec $\alpha=p$ et $\beta=q$, on obtient $\sin p+\sin q=2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Linéariser $\cos^2 x$.**
On sait que $\cos^2 x=\frac{1+\cos(2x)}{2}$. En élevant au carré :
$$\cos^4 x=\frac{1}{4}\left(1+2\cos(2x)+\cos^2(2x)\right).$$

**Étape 2 — Linéariser $\cos^2(2x)$.**
En appliquant encore la formule avec l'angle $2x$ : $\cos^2(2x)=\frac{1+\cos(4x)}{2}$. Donc
$$\cos^4 x=\frac{1}{4}+\frac{1}{2}\cos(2x)+\frac{1}{8}+\frac{1}{8}\cos(4x)=\frac{3}{8}+\frac{1}{2}\cos(2x)+\frac{1}{8}\cos(4x).$$

**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=0$, on obtient $\frac{3}{8}+\frac{1}{2}+\frac{1}{8}=1$ ; en $x=\frac{\pi}{2}$, on obtient $\frac{3}{8}-\frac{1}{2}+\frac{1}{8}=0$. A est la linéarisation de $\sin^4 x$ ; C a un terme constant faux ; D donne un terme constant négatif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{8}\cos(4x)+\frac{1}{2}\cos(2x)+\frac{3}{8}$ ».`,
    r`**Étape 1 — Écrire $\sin x\cos^3 x$ avec une première identité.**
On a $\sin x\cos x=\frac{1}{2}\sin(2x)$ et $\cos^2 x=\frac{1+\cos(2x)}{2}$. Donc
$$\sin x\cos^3 x=\left(\sin x\cos x\right)\cos^2 x=\frac{1}{2}\sin(2x)\times\frac{1+\cos(2x)}{2}.$$

**Étape 2 — Développer et linéariser.**
$$\sin x\cos^3 x=\frac{1}{4}\sin(2x)+\frac{1}{4}\sin(2x)\cos(2x).$$
Or $\sin(2x)\cos(2x)=\frac{1}{2}\sin(4x)$, donc
$$\sin x\cos^3 x=\frac{1}{4}\sin(2x)+\frac{1}{8}\sin(4x).$$
Ainsi $a=\frac{1}{4}$, $b=\frac{1}{8}$ et $a+b=\frac{3}{8}$.

**Étape 3 — Vérifier.**
En $x=\frac{\pi}{4}$ : $\sin x\cos^3 x=\left(\frac{\sqrt{2}}{2}\right)^4=\frac{1}{4}$ et $\frac{1}{4}\sin\frac{\pi}{2}+\frac{1}{8}\sin\pi=\frac{1}{4}$. Le calcul est cohérent.

> **Conclusion.** On obtient $a+b=\boxed{\frac{3}{8}}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
A : $\cos^2 x-\sin^2 x=\cos(2x)$ est la formule de duplication du cosinus, vraie pour tout réel $x$. D : $\sin x\cos x=\frac{1}{2}\sin(2x)$ est la formule de duplication du sinus, également vraie.

**Étape 2 — Vérifier la proposition B.**
D'après la linéarisation de $\cos^3 x$ :
$$\cos^3 x=\frac{\left(\mathrm{e}^{ix}+\mathrm{e}^{-ix}\right)^3}{8}=\frac{1}{4}\cos(3x)+\frac{3}{4}\cos x=\frac{3\cos x+\cos(3x)}{4}.$$
La proposition B est vraie.

**Étape 3 — Réfuter la proposition C.**
En $x=\frac{\pi}{2}$, $\sin^3 x=1$ alors que $\frac{3\sin x+\sin(3x)}{4}=\frac{3\times 1+\sin\frac{3\pi}{2}}{4}=\frac{3-1}{4}=\frac{1}{2}$. La proposition C est fausse : la bonne formule est $\sin^3 x=\frac{3\sin x-\sin(3x)}{4}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier $p$ et $q$.**
On utilise $\sin p+\sin q=2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ avec $p=3x$ et $q=x$.

**Étape 2 — Calculer les angles moitié.**
$$\frac{p+q}{2}=\frac{3x+x}{2}=2x \qquad\text{et}\qquad \frac{p-q}{2}=\frac{3x-x}{2}=x.$$
Ainsi $\sin(3x)+\sin x=2\sin(2x)\cos x$, donc $a=2$ et $b=1$.

**Étape 3 — Vérifier et conclure.**
En $x=\frac{\pi}{4}$ : $\sin\frac{3\pi}{4}+\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}+\frac{\sqrt{2}}{2}=\sqrt{2}$ et $2\sin\frac{\pi}{2}\cos\frac{\pi}{4}=2\times 1\times\frac{\sqrt{2}}{2}=\sqrt{2}$. La plus grande valeur entre $a=2$ et $b=1$ est $2$.

> **Conclusion.** La plus grande valeur entre $a$ et $b$ est « 2 ».`,
    r`**Étape 1 — Regrouper les termes.**
On écrit $\sin^3 x\cos x=(\sin x\cos x)\sin^2 x$. Or $\sin x\cos x=\frac{1}{2}\sin(2x)$ et $\sin^2 x=\frac{1-\cos(2x)}{2}$. Donc
$$\sin^3 x\cos x=\frac{1}{4}\sin(2x)\left(1-\cos(2x)\right)=\frac{1}{4}\sin(2x)-\frac{1}{4}\sin(2x)\cos(2x).$$

**Étape 2 — Linéariser le produit.**
Comme $\sin(2x)\cos(2x)=\frac{1}{2}\sin(4x)$, il vient
$$\sin^3 x\cos x=\frac{1}{4}\sin(2x)-\frac{1}{8}\sin(4x).$$
On lit $a=\frac{1}{4}$ et $b=-\frac{1}{8}$.

**Étape 3 — Vérifier.**
En $x=\frac{\pi}{6}$ : $\sin^3 x\cos x=\left(\frac{1}{2}\right)^3\times\frac{\sqrt{3}}{2}=\frac{\sqrt{3}}{16}$ et $\frac{1}{4}\sin\frac{\pi}{3}-\frac{1}{8}\sin\frac{2\pi}{3}=\frac{\sqrt{3}}{8}-\frac{\sqrt{3}}{16}=\frac{\sqrt{3}}{16}$. C'est cohérent.

> **Conclusion.** On obtient $\sin^3 x\cos x=\boxed{\frac{1}{4}\sin(2x)-\frac{1}{8}\sin(4x)}$, soit [code]1/4*sin(2*x)-1/8*sin(4*x)[/code].`,
    r`**Étape 1 — Factoriser par l'angle moitié.**
Pour $\theta\in]-\pi\,;\,\pi[$, on a
$$1+\mathrm{e}^{i\theta}=2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}.$$
Ici $\theta=-\frac{2\pi}{5}$ convient.

**Étape 2 — Calculer module et argument.**
On a $\frac{\theta}{2}=-\frac{\pi}{5}$, donc
$$1+\mathrm{e}^{-2i\pi/5}=2\cos\left(-\frac{\pi}{5}\right)\mathrm{e}^{-i\pi/5}=2\cos\frac{\pi}{5}\,\mathrm{e}^{-i\pi/5}.$$
Comme $\frac{\pi}{5}\in]0\,;\,\pi/2[$, $2\cos\frac{\pi}{5}>0$ : le module est $2\cos\frac{\pi}{5}$ et un argument est $-\frac{\pi}{5}$, proposition C.

**Étape 3 — Écarter les distracteurs.**
A garde l'argument $\theta$ au lieu de $\theta/2$ ; B remplace le cosinus par le sinus ; D utilise $\frac{2\pi}{5}$ au lieu de $\frac{\pi}{5}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « module $2\cos\frac{\pi}{5}$ et argument $-\frac{\pi}{5}$ ».`,
    r`**Étape 1 — Linéariser $\cos^4 x$ et $\sin^4 x$.**
En élevant au carré $\cos^2 x=\frac{1+\cos(2x)}{2}$ et $\sin^2 x=\frac{1-\cos(2x)}{2}$ :
$$\cos^4 x=\frac{3}{8}+\frac{1}{2}\cos(2x)+\frac{1}{8}\cos(4x), \qquad \sin^4 x=\frac{3}{8}-\frac{1}{2}\cos(2x)+\frac{1}{8}\cos(4x).$$

**Étape 2 — Additionner.**
Les termes en $\cos(2x)$ s'annulent :
$$\cos^4 x+\sin^4 x=\frac{3}{4}+\frac{1}{4}\cos(4x).$$
On pouvait aussi écrire $\cos^4 x+\sin^4 x=1-2\sin^2 x\cos^2 x=1-\frac{1}{2}\sin^2(2x)$.

**Étape 3 — Évaluer en $x=\frac{\pi}{8}$.**
On a $4x=\frac{\pi}{2}$, donc $\cos(4x)=0$, d'où
$$\cos^4\frac{\pi}{8}+\sin^4\frac{\pi}{8}=\frac{3}{4}.$$

> **Conclusion.** La valeur exacte est $\boxed{0,75}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $\cos^4 x+\sin^4 x=(\cos^2 x+\sin^2 x)^2-2\sin^2 x\cos^2 x=1-\frac{1}{2}\sin^2(2x)$. Or $\sin^2(2x)=\frac{1-\cos(4x)}{2}$, donc
$$\cos^4 x+\sin^4 x=1-\frac{1-\cos(4x)}{4}=\frac{3}{4}+\frac{1}{4}\cos(4x).$$
La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
$\cos^2 x\sin^2 x=(\sin x\cos x)^2=\left(\frac{1}{2}\sin(2x)\right)^2=\frac{1}{4}\sin^2(2x)=\frac{1-\cos(4x)}{8}$. La proposition B est vraie.

**Étape 3 — Vérifier C et D.**
$\cos^4 x-\sin^4 x=(\cos^2 x-\sin^2 x)(\cos^2 x+\sin^2 x)=\cos(2x)$, et non $-\cos(2x)$ : C est fausse. Enfin, la linéarisation de $\sin^4 x$ donne $\frac{3}{8}-\frac{1}{2}\cos(2x)+\frac{1}{8}\cos(4x)$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Développer avec le binôme de Newton.**
$$\left(\mathrm{e}^{ix}+\mathrm{e}^{-ix}\right)^5=\left(\mathrm{e}^{5ix}+\mathrm{e}^{-5ix}\right)+5\left(\mathrm{e}^{3ix}+\mathrm{e}^{-3ix}\right)+10\left(\mathrm{e}^{ix}+\mathrm{e}^{-ix}\right),$$
car les coefficients binomiaux sont $1,5,10,10,5,1$.

**Étape 2 — Revenir aux cosinus.**
Comme $\mathrm{e}^{ikx}+\mathrm{e}^{-ikx}=2\cos(kx)$ et $32=2^5$ :
$$\cos^5 x=\frac{1}{32}\left(2\cos 5x+10\cos 3x+20\cos x\right)=\frac{1}{16}\cos 5x+\frac{5}{16}\cos 3x+\frac{5}{8}\cos x.$$
Le coefficient de $\cos(3x)$ vaut $\frac{5}{16}$, proposition D.

**Étape 3 — Contrôler et éliminer.**
En $x=0$, $\frac{1}{16}+\frac{5}{16}+\frac{10}{16}=1$. C oublie le facteur $\frac{1}{2}$ d'Euler, B ne regroupe pas les termes conjugués et A oublie le coefficient binomial $5$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5}{16}$ ».`,
    r`**Étape 1 — Remarquer une puissance sixième.**
$$\cos^3 x\sin^3 x=(\sin x\cos x)^3=\left(\frac{1}{2}\sin(2x)\right)^3=\frac{1}{8}\sin^3(2x).$$

**Étape 2 — Linéariser $\sin^3(2x)$.**
On sait que $\sin^3 u=\frac{3\sin u-\sin(3u)}{4}$. Avec $u=2x$ :
$$\sin^3(2x)=\frac{3\sin(2x)-\sin(6x)}{4}.$$
Donc
$$\cos^3 x\sin^3 x=\frac{1}{8}\times\frac{3\sin(2x)-\sin(6x)}{4}=\frac{3}{32}\sin(2x)-\frac{1}{32}\sin(6x).$$

**Étape 3 — Vérifier.**
En $x=\frac{\pi}{4}$ : $\cos^3 x\sin^3 x=\left(\frac{\sqrt{2}}{2}\right)^6=\frac{1}{8}$ et $\frac{3}{32}\sin\frac{\pi}{2}-\frac{1}{32}\sin\frac{3\pi}{2}=\frac{3}{32}+\frac{1}{32}=\frac{1}{8}$. Le résultat est exact.

> **Conclusion.** On obtient $\cos^3 x\sin^3 x=\boxed{\frac{3}{32}\sin(2x)-\frac{1}{32}\sin(6x)}$, soit [code]3/32*sin(2*x)-1/32*sin(6*x)[/code].`,
    r`**Étape 1 — Exprimer $\cos^6 x+\sin^6 x$ avec $a=\cos^2 x$ et $b=\sin^2 x$.**
En utilisant $a^3+b^3=(a+b)^3-3ab(a+b)$ avec $a+b=1$ :
$$\cos^6 x+\sin^6 x=1-3\cos^2 x\sin^2 x.$$

**Étape 2 — Linéariser.**
Or $\cos x\sin x=\frac{1}{2}\sin(2x)$, donc $\cos^2 x\sin^2 x=\frac{1}{4}\sin^2(2x)=\frac{1-\cos(4x)}{8}$. Ainsi
$$\cos^6 x+\sin^6 x=1-\frac{3}{8}\left(1-\cos(4x)\right)=\frac{5}{8}+\frac{3}{8}\cos(4x).$$

**Étape 3 — Évaluer en $x=\frac{\pi}{8}$.**
On a $4x=\frac{\pi}{2}$, donc $\cos(4x)=0$, d'où
$$\cos^6\frac{\pi}{8}+\sin^6\frac{\pi}{8}=\frac{5}{8}=0,625.$$
On peut contrôler que pour $x=0$ on retrouve bien $1$.

> **Conclusion.** La valeur exacte est $\boxed{\frac{5}{8}}$.`,
    r`**Étape 1 — Appliquer la formule de la différence.**
Avec $\alpha=2\theta$ et $\beta=\theta$, $\mathrm{e}^{i\alpha}-\mathrm{e}^{i\beta}=2i\sin\frac{\alpha-\beta}{2}\,\mathrm{e}^{i(\alpha+\beta)/2}$ donne
$$\mathrm{e}^{2i\theta}-\mathrm{e}^{i\theta}=2i\sin\frac{\theta}{2}\,\mathrm{e}^{i3\theta/2}.$$

**Étape 2 — Forme trigonométrique.**
Or $i=\mathrm{e}^{i\pi/2}$, d'où $2\sin\frac{\theta}{2}\,\mathrm{e}^{i(3\theta/2+\pi/2)}$. Pour $\theta\in]0\,;\,\pi/3[$, $\sin\frac{\theta}{2}>0$ : le module est $2\sin\frac{\theta}{2}$ et un argument est $\frac{3\theta}{2}+\frac{\pi}{2}$ (proposition A).

**Étape 3 — Éliminer.**
B oublie le facteur $i=\mathrm{e}^{i\pi/2}$, C remplace sinus par cosinus et D inverse somme et différence : seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « module $2\sin\frac{\theta}{2}$ et argument $\frac{3\theta}{2}+\frac{\pi}{2}$ ».`,
  ],
  "exp-complexes-trigonometrie-methodes-s3": [
    r`**Étape 1 — Appliquer la formule des racines $n$-ièmes.**
On écrit $1 = 1\mathrm{e}^{i\times0}$ : ici $r = 1$ et $\theta = 0$. Les solutions de $z^3 = 1$ sont donc $z_k = 1^{1/3}\mathrm{e}^{i(0+2k\pi)/3} = \mathrm{e}^{2ik\pi/3}$ pour $k = 0, 1, 2$.

**Étape 2 — Écarter les distracteurs.**
La proposition B donne $1$, $\mathrm{e}^{i\pi/3}$ et $\mathrm{e}^{i2\pi/3}$ : or $(\mathrm{e}^{i\pi/3})^3 = -1 \ne 1$. La proposition C donne les racines quatrièmes de l'unité, dont $-1$ n'est pas racine cubique de $1$. La proposition D oublie que $1^{1/3} = 1$ et non $3$.

**Étape 3 — Vérifier.**
$(\mathrm{e}^{2ik\pi/3})^3 = \mathrm{e}^{2ik\pi} = 1$ pour tout entier $k$, et les trois arguments $0$, $\frac{2\pi}{3}$, $\frac{4\pi}{3}$ sont distincts modulo $2\pi$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{\mathrm{e}^{2ik\pi/3} \,;\, k=0,1,2\right\}$ ».`,
    r`**Étape 1 — Écrire $27i$ sous forme exponentielle.**
Le module de $27i$ vaut $27$ et son argument vaut $\frac{\pi}{2}$, donc $27i = 27\mathrm{e}^{i\pi/2}$ : $r = 27$ et $\theta = \frac{\pi}{2}$.

**Étape 2 — Calculer le module des racines.**
Les solutions de $z^3 = 27\mathrm{e}^{i\pi/2}$ ont pour module $r^{1/3} = 27^{1/3}$. Comme $3^3 = 27$, on obtient $27^{1/3} = 3$.

**Étape 3 — Vérifier.**
Les racines sont $z_k = 3\mathrm{e}^{i(\pi/6 + 2k\pi/3)}$ pour $k = 0, 1, 2$. Leur module est bien $3$, et $3^3 = 27$ confirme que le module se cube pour redonner $27$.

> **Conclusion.** Le module commun des solutions est $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation sous forme exponentielle.**
On a $-1 = 1\mathrm{e}^{i\pi}$ : $r = 1$ et $\theta = \pi$. Les solutions de $z^2 = -1$ sont $z_k = 1^{1/2}\mathrm{e}^{i(\pi+2k\pi)/2}$ pour $k = 0, 1$.

**Étape 2 — Calculer les deux racines.**
Pour $k = 0$ : $z_0 = \mathrm{e}^{i\pi/2} = i$. Pour $k = 1$ : $z_1 = \mathrm{e}^{i3\pi/2} = -i$.

**Étape 3 — Vérifier.**
$(-i)^2 = (-1)^2 i^2 = -1$ : l'autre solution est bien $-i$. Les deux racines sont opposées, ce qui est normal pour l'équation $z^2 = -1$.

> **Conclusion.** L'autre solution est $-i$, soit la réponse « -i ».`,
    r`**Étape 1 — Identifier $r$ et $\theta$.**
Le réel $a$ est strictement positif, donc $a^6 = a^6\mathrm{e}^{i\times0}$ : $r = a^6$ et $\theta = 0$.

**Étape 2 — Appliquer la formule des racines $n$-ièmes.**
Pour $n = 3$, les solutions sont $z_k = (a^6)^{1/3}\mathrm{e}^{i(0+2k\pi)/3}$ avec $k = 0, 1, 2$. Leur module commun est donc $r^{1/3} = (a^6)^{1/3} = a^{6/3} = a^2$, car $a > 0$.

**Étape 3 — Contrôler.**
Le module de $z_k$ est $a^2$, et $(a^2)^3 = a^6 = r$ : en élevant une racine au cube, on retrouve bien le module de $a^6$. Les trois racines ont pour arguments $\frac{2k\pi}{3}$.

> **Conclusion.** Le module commun vaut $\boxed{a^2}$, soit [code]a^2[/code].`,
    r`**Étape 1 — Résoudre $z^3 = 8$.**
On écrit $8 = 8\mathrm{e}^{i\times0}$, donc $r^{1/3} = 2$ et les solutions sont $z_k = 2\mathrm{e}^{2ik\pi/3}$ pour $k = 0, 1, 2$, soit $2$, $-1+i\sqrt{3}$ et $-1-i\sqrt{3}$.

**Étape 2 — Comparer aux propositions.**
La proposition A, $-2$, vérifie $(-2)^3 = -8 \ne 8$. La proposition B, $-1+i\sqrt{3} = 2\mathrm{e}^{i2\pi/3}$, vérifie $(2\mathrm{e}^{i2\pi/3})^3 = 8\mathrm{e}^{i2\pi} = 8$. La proposition C, $1+i\sqrt{3} = 2\mathrm{e}^{i\pi/3}$, donne le cube $8\mathrm{e}^{i\pi} = -8$. La proposition D, $2i = 2\mathrm{e}^{i\pi/2}$, donne $(2i)^3 = -8i$.

**Étape 3 — Conclure.**
Seule la valeur $-1+i\sqrt{3}$ est racine cubique de $8$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1+i\sqrt{3}$ ».`,
    r`**Étape 1 — Calculer le module de $3 + 4i$.**
$\lvert 3+4i \rvert = \sqrt{3^2+4^2} = \sqrt{25} = 5$. Les solutions de $z^2 = 3+4i$ ont donc pour module $\sqrt{5}$.

**Étape 2 — Écrire $z_+ = x + iy$.**
L'égalité $(x+iy)^2 = 3+4i$ donne $x^2 - y^2 = 3$ et $2xy = 4$. Comme $z_+$ a une partie imaginaire positive et $2xy = 4 > 0$, on a $y > 0$ et $x > 0$.

**Étape 3 — Résoudre le système.**
Avec $x^2 + y^2 = \lvert z_+ \rvert^2 = 5$, on obtient $x^2 = \frac{5+3}{2} = 4$ et $y^2 = \frac{5-3}{2} = 1$. Donc $x = 2$ et $y = 1$, d'où $z_+ = 2+i$.

**Étape 4 — Vérifier.**
$(2+i)^2 = 4 + 4i + i^2 = 3+4i$ : la partie réelle de $z_+$ est bien $2$.

> **Conclusion.** La partie réelle de $z_+$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et C.**
On a $\lvert z_k \rvert = r^{1/n}$ : A est vraie. Les arguments successifs diffèrent de $\frac{2\pi}{n}$ : les points sont régulièrement espacés sur le cercle de centre $O$, donc sommets d'un polygone régulier à $n$ sommets, C est vraie.

**Étape 2 — Vérifier B.**
Multiplier $z_k$ par $\mathrm{e}^{2i\pi/n}$ ajoute $\frac{2\pi}{n}$ à l'argument et donne $z_{k+1}$ : B est vraie.

**Étape 3 — Réfuter D.**
Les arguments $\frac{\theta+2k\pi}{n}$, pour $k = 0, \dots, n-1$, sont deux à deux distincts modulo $2\pi$ : D est fausse.

> **Conclusion.** La proposition A (« Les solutions ont pour module $r^{1/n}$. ») est vraie, la proposition B (« La rotation d'angle $\frac{2\pi}{n}$ envoie $z_k$ sur $z_{k+1}$. ») est vraie et la proposition C (« Les points d'affixes $z_k$ forment un polygone régulier à $n$ sommets. ») est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire $a^{12}$ en forme exponentielle.**
Comme $a > 0$, $a^{12} = a^{12}\mathrm{e}^{i\times0}$ : $r = a^{12}$ et $\theta = 0$. L'équation s'écrit $z^4 = a^{12}\mathrm{e}^{i\times0}$.

**Étape 2 — Calculer le module des racines.**
Pour $n = 4$, les solutions sont $z_k = (a^{12})^{1/4}\mathrm{e}^{i(0+2k\pi)/4}$ pour $k = 0, 1, 2, 3$. Leur module commun est $(a^{12})^{1/4} = a^{12/4} = a^3$.

**Étape 3 — Vérifier.**
$(a^3)^4 = a^{12}$ : en élevant au quatrième une racine, on retrouve le module $a^{12}$ du nombre de départ. Les quatre racines forment un carré de rayon $a^3$.

> **Conclusion.** Le module commun vaut $\boxed{a^3}$, soit [code]a^3[/code].`,
    r`**Étape 1 — Paramétrer les racines douzièmes de l'unité.**
Les solutions de $z^{12} = 1$ sont $\omega_k = \mathrm{e}^{2ik\pi/12} = \mathrm{e}^{ik\pi/6}$ pour $k = 0, 1, \dots, 11$. Leur partie imaginaire est $\sin\left(\frac{k\pi}{6}\right)$.

**Étape 2 — Compter les parties imaginaires positives.**
Pour $k$ compris entre $0$ et $11$, l'angle $\frac{k\pi}{6}$ décrit $0$, $\frac{\pi}{6}$, puis jusqu'à $\frac{11\pi}{6}$. Le sinus est strictement positif lorsque $0 < \frac{k\pi}{6} < \pi$ modulo $2\pi$, c'est-à-dire pour $k = 1, 2, 3, 4, 5$.

**Étape 3 — Contrôler.**
Pour $k = 0$ et $k = 6$, le sinus est nul ; pour $k = 7, \dots, 11$, il est strictement négatif. Il y a donc exactement cinq racines dans le demi-plan supérieur.

> **Conclusion.** Cinq racines douzièmes de l'unité ont une partie imaginaire strictement positive : $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
On a $\omega = \mathrm{e}^{2i\pi/5}$, donc $\omega \ne 1$ et $\omega^5 = \mathrm{e}^{2i\pi} = 1$. La somme $S = 1 + \omega + \omega^2 + \omega^3 + \omega^4$ s'écrit aussi $\frac{\omega^5-1}{\omega-1}$.

**Étape 2 — Calculer.**
Le numérateur vaut $\omega^5 - 1 = 1 - 1 = 0$, tandis que le dénominateur $\omega - 1$ est non nul. Donc $S = 0$.

**Étape 3 — Interpréter.**
Les nombres $\omega$, $\omega^2$, $\omega^3$, $\omega^4$ sont les quatre autres racines cinquièmes de l'unité : leur somme vaut $-1$, et en ajoutant $1$ on retrouve bien $0$.

> **Conclusion.** La somme vaut $\boxed{0}$, soit la réponse « 0 ».`,
    r`**Étape 1 — Placer les racines cinquièmes de l'unité.**
Les racines de $z^5 = 1$ sont $\omega_k = \mathrm{e}^{2ik\pi/5}$ pour $k = 0, 1, 2, 3, 4$. Leurs points sont sur le cercle unité et deux sommets consécutifs correspondent à des arguments qui diffèrent de $\frac{2\pi}{5}$.

**Étape 2 — Convertir en degrés et écarter les distracteurs.**
$\frac{2\pi}{5}$ radians vaut $\frac{2\pi}{5} \times \frac{180}{\pi} = 72$ degrés. La proposition A ($60^\circ$) correspond à un hexagone régulier, la proposition B ($90^\circ$) à un carré et la proposition D ($120^\circ$) à un triangle équilatéral. Seule la proposition C convient.

**Étape 3 — Vérifier la cohérence.**
Cinq secteurs de $72$ degrés donnent $5 \times 72 = 360$ degrés : on fait bien un tour complet en cinq pas.

> **Conclusion.** La bonne réponse est la proposition C : « $72^\circ$ ».`,
    r`**Étape 1 — Expliciter les quatre solutions.**
Comme $a > 0$, $a^4 = a^4\mathrm{e}^{i\times0}$. Les solutions de $z^4 = a^4$ sont $z_k = a\mathrm{e}^{2ik\pi/4} = a\mathrm{e}^{ik\pi/2}$ pour $k = 0, 1, 2, 3$, soit $a$, $ia$, $-a$ et $-ia$.

**Étape 2 — Calculer le produit.**
Le produit vaut $a \times ia \times (-a) \times (-ia) = a^4 \times i \times (-1) \times (-i)$. Or $i \times (-i) = -i^2 = 1$, donc le produit est $-a^4$.

**Étape 3 — Contrôler par les racines de l'unité.**
Le produit des racines quatrièmes de l'unité vaut $(-1)^{4-1} = -1$. En multipliant chaque racine par le module $a$, le produit est multiplié par $a^4$, d'où $-a^4$.

> **Conclusion.** Le produit des quatre solutions vaut $\boxed{-a^4}$, soit [code]-a^4[/code].`,
    r`**Étape 1 — Écrire le produit des racines.**
Les racines $n$-ièmes de l'unité sont $\omega_k = \mathrm{e}^{2ik\pi/n}$ pour $k = 0, 1, \dots, n-1$. Leur produit est $\omega_0\omega_1\cdots\omega_{n-1} = \mathrm{e}^{i\frac{2\pi}{n}(0+1+\dots+n-1)}$.

**Étape 2 — Calculer la somme des exposants.**
La somme $0 + 1 + \dots + n-1$ vaut $\frac{n(n-1)}{2}$. L'exposant vaut donc $\frac{2\pi}{n} \times \frac{n(n-1)}{2} = (n-1)\pi$, et le produit est $\mathrm{e}^{i(n-1)\pi} = (-1)^{n-1}$.

**Étape 3 — Écarter les distracteurs.**
La proposition A ($1$) n'est vraie que si $n$ est impair, la proposition B ($-1$) que si $n$ est pair. La proposition D ($0$) est la valeur de la somme des racines, pas de leur produit. La formule valable pour tout $n \ge 2$ est donc $(-1)^{n-1}$.

> **Conclusion.** La bonne réponse est la proposition C : « $(-1)^{n-1}$ ».`,
    r`**Étape 1 — Écrire $-27$ sous forme exponentielle.**
On a $-27 = 27\mathrm{e}^{i\pi}$ et $27^{1/6} = (3^3)^{1/6} = 3^{1/2} = \sqrt{3}$. Les solutions de $z^6 = -27$ sont donc $z_k = \sqrt{3}\mathrm{e}^{i(\pi/6 + k\pi/3)}$ pour $k = 0, 1, \dots, 5$.

**Étape 2 — Lister les arguments.**
L'argument $\alpha_k = \frac{\pi}{6} + \frac{k\pi}{3}$ donne successivement $\frac{\pi}{6}$, $\frac{\pi}{2}$, $\frac{5\pi}{6}$, $\frac{7\pi}{6}$, $\frac{3\pi}{2}$ et $\frac{11\pi}{6}$.

**Étape 3 — Compter les parties réelles négatives.**
La partie réelle $\sqrt{3}\cos(\alpha)$ est strictement négative pour $\alpha = \frac{5\pi}{6}$ et $\alpha = \frac{7\pi}{6}$ ; elle est nulle pour $\frac{\pi}{2}$ et $\frac{3\pi}{2}$, positive pour $\frac{\pi}{6}$ et $\frac{11\pi}{6}$. Il y a donc deux solutions.

> **Conclusion.** Exactement deux solutions ont une partie réelle strictement négative : $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Les racines $n$-ièmes de l'unité sont $\omega_k = \mathrm{e}^{2ik\pi/n}$. Leur somme vaut $\frac{1-\omega_1^n}{1-\omega_1} = 0$ : A est vraie. Leur produit vaut $\mathrm{e}^{i(n-1)\pi} = (-1)^{n-1}$ : B est vraie.

**Étape 2 — Vérifier C.**
$z^3 = 8$ a pour solutions $2\mathrm{e}^{2ik\pi/3}$ ($k = 0, 1, 2$) : trois points de module $2$, d'arguments $0$, $\frac{2\pi}{3}$, $\frac{4\pi}{3}$, donc un triangle équilatéral de centre $O$. C est vraie.

**Étape 3 — Réfuter D.**
Les racines de $z^4 = 16$ ont pour module $16^{1/4} = 2$ et non $16$ : D est fausse.

> **Conclusion.** La proposition A (« La somme de ces racines est nulle. ») est vraie, la proposition B (« Le produit de ces racines vaut $(-1)^{n-1}$. ») est vraie et la proposition C (« Les racines de $z^3 = 8$ forment un triangle équilatéral de centre $O$. ») est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire le second membre en forme exponentielle.**
Ici $r = a^3$ et $\theta = \frac{\pi}{3}$ avec $a > 0$. Les solutions sont $z_k = a\mathrm{e}^{i(\pi/3+2k\pi)/3}$ pour $k = 0, 1, 2$.

**Étape 2 — Repérer la solution d'argument $\frac{\pi}{9}$.**
En divisant l'angle par $3$, $z_k = a\mathrm{e}^{i(\pi/9+2k\pi/3)}$. Pour $k = 0$, l'argument est $\frac{\pi}{9}$ : c'est la solution cherchée.

**Étape 3 — Calculer la partie réelle.**
$z_0 = a\mathrm{e}^{i\pi/9} = a\cos\left(\frac{\pi}{9}\right) + ia\sin\left(\frac{\pi}{9}\right)$. La partie réelle vaut donc $a\cos\left(\frac{\pi}{9}\right)$.

> **Conclusion.** La partie réelle cherchée est $\boxed{a\cos\left(\frac{\pi}{9}\right)}$, soit [code]a*cos(pi/9)[/code].`,
    r`**Étape 1 — Factoriser $z^7 - 1$.**
Les racines septièmes de l'unité sont $\omega^k = \mathrm{e}^{2ik\pi/7}$ pour $k = 0, \dots, 6$, avec $\omega^0 = 1$. Donc $z^7 - 1 = (z-1)(z-\omega)(z-\omega^2)\cdots(z-\omega^6)$.

**Étape 2 — Isoler le produit cherché.**
En divisant par $z-1$, on obtient $1 + z + z^2 + \dots + z^6 = (z-\omega)(z-\omega^2)\cdots(z-\omega^6)$. En posant $z = 1$ : $1 + 1 + \dots + 1 = 7 = (1-\omega)(1-\omega^2)\cdots(1-\omega^6)$.

**Étape 3 — Écarter les distracteurs.**
Le produit n'est pas nul car $\omega^k \ne 1$ pour $k = 1, \dots, 6$. La valeur est le nombre de termes de la somme, soit $7$, et non $1$ ni $-7$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Développer chaque terme.**
Pour $k = 0, \dots, 4$, $(1+\omega^k)^2 = 1 + 2\omega^k + \omega^{2k}$. Donc $S = \sum_{k=0}^{4} 1 + 2\sum_{k=0}^{4}\omega^k + \sum_{k=0}^{4}\omega^{2k}$.

**Étape 2 — Calculer les deux sommes.**
Comme $\omega = \mathrm{e}^{2i\pi/5} \ne 1$ et $\omega^5 = 1$, on a $\sum_{k=0}^{4}\omega^k = \frac{\omega^5-1}{\omega-1} = 0$. De même, $\omega^2$ est aussi une racine cinquième de l'unité différente de $1$, donc $\sum_{k=0}^{4}\omega^{2k} = 0$ : la multiplication par $2$ permute simplement les puissances modulo $5$.

**Étape 3 — Conclure.**
Il reste $S = 5 + 2 \times 0 + 0 = 5$.

> **Conclusion.** On obtient $S = \boxed{5}$.`,
    r`**Étape 1 — Vérifier B et D.**
Les $\omega_k = \mathrm{e}^{2ik\pi/5}$ sont les racines de $z^5 = 1$. Leur somme est nulle (somme géométrique) : B est vraie. De module $1$ et d'arguments espacés de $\frac{2\pi}{5}$, elles forment un pentagone régulier : D est vraie.

**Étape 2 — Vérifier A.**
$\omega_4 = \mathrm{e}^{-2i\pi/5}$ est le conjugué de $\omega_1 = \mathrm{e}^{2i\pi/5}$, donc $\omega_1+\omega_4 = 2\cos\frac{2\pi}{5}$ : A est vraie.

**Étape 3 — Réfuter C.**
$\omega_1\omega_2\omega_3\omega_4 = \mathrm{e}^{2i\pi(1+2+3+4)/5} = \mathrm{e}^{4i\pi} = 1 \ne -1$ : C est fausse.

> **Conclusion.** La proposition A (« $\omega_1+\omega_4 = 2\cos\frac{2\pi}{5}$. ») est vraie, la proposition B (« La somme des cinq racines est nulle. ») est vraie et la proposition D (« Les points d'affixes $\omega_k$ forment un pentagone régulier. ») est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Rappeler les solutions.**
Pour $z_0 = r\mathrm{e}^{i\theta}$ avec $r > 0$, les solutions de $z^n = z_0$ sont $z_k = r^{1/n}\mathrm{e}^{i(\theta+2k\pi)/n}$ pour $k = 0, \dots, n-1$ : ce sont les racines de $z^n - z_0$.

**Étape 2 — Calculer somme et produit.**
La somme des racines vaut $0$ pour tout $n \ge 2$ : A est fausse. Le produit des racines de $z^n - z_0$ vaut $(-1)^n \times (-z_0) = (-1)^{n-1}z_0$ : B est vraie, et C est fausse car $(-1)^{n-1} = -1$ pour $n = 2$.

**Étape 3 — Réfuter D.**
Les solutions ont pour module $r^{1/n}$ : le polygone est inscrit dans le cercle de rayon $r^{1/n}$, et non $r$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Le produit des solutions vaut $(-1)^{n-1}z_0$. ».`,
  ],
  "exp-complexes-algebrique-p10-s5": [
    r`**Étape 1 — Calculer le module.**
Pour $z=1+i$, on a $|z|=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 2 — Déterminer un argument.**
On met le module en facteur : $z=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$. Un argument est donc $\frac{\pi}{4}$.
**Étape 3 — Écrire la forme exponentielle et éliminer.**
Ainsi $z=\sqrt2 e^{i\pi/4}$. A utilise le module $2$, C l'argument $\pi/2$, D le module $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt2 e^{i\pi/4}$ ».`,
    r`**Étape 1 — Rappeler la formule du module.**
Pour $z=a+ib$ avec $a,b$ réels, on a $|z|=\sqrt{a^2+b^2}$, donc $|z|^2=a^2+b^2$. De plus, pour tout réel $\theta$, $|e^{i\theta}|=1$.
**Étape 2 — Calculer pour $z=1+i$.**
Ici $a=1$ et $b=1$, donc $|1+i|^2=1^2+1^2=2$. On peut vérifier avec $1+i=\sqrt2 e^{i\pi/4}$ : $|1+i|^2=(\sqrt2)^2|e^{i\pi/4}|^2=2$.
**Étape 3 — Conclure.**
Le module vaut $\sqrt2$ et son carré vaut $2$. La réponse est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module de $z=\sqrt3+i$.**
$|z|=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=\sqrt4=2$.
**Étape 2 — Déterminer l'argument.**
On écrit $z=2\left(\frac{\sqrt3}{2}+\frac12 i\right)$. On reconnaît $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6}=\frac12$. Donc un argument est $\frac{\pi}{6}$.
**Étape 3 — Conclure et éliminer.**
Ainsi $z=2e^{i\pi/6}$. A utilise l'argument $\pi/3$, B le module $1$, D le module $\sqrt2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{i\pi/6}$ ».`,
    r`**Étape 1 — Appliquer la définition de l'exponentielle complexe.**
Pour tout réel $\theta$, on pose $e^{i\theta}=\cos\theta+i\sin\theta$. Ici $\theta=\pi$.
**Étape 2 — Calculer.**
$e^{i\pi}=\cos\pi+i\sin\pi=-1+i\times0=-1$. Le résultat est le réel $-1$.
**Étape 3 — Conclure.**
L'égalité $e^{i\pi}=-1$ est donc vraie ; c'est la célèbre identité d'Euler. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire en forme algébrique.**
$z=2e^{i\pi/3}=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)$.
**Étape 2 — Remplacer les valeurs trigonométriques.**
Comme $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, on obtient $z=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$.
**Étape 3 — Lire la partie réelle.**
Dans $1+i\sqrt3$, la partie réelle est $1$ et la partie imaginaire vaut $\sqrt3$. La partie réelle demandée est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la multiplication des exponentielles.**
Pour tous réels $\theta$ et $\theta'$, $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$. Ici $z=e^{i\pi/6}$ et $w=e^{i\pi/3}$.
**Étape 2 — Additionner les arguments.**
$zw=e^{i(\pi/6+\pi/3)}=e^{i(\pi/6+2\pi/6)}=e^{i\pi/2}$.
**Étape 3 — Évaluer et éliminer.**
Or $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$. B donne $-i$, C $1$, D $-1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Utiliser la multiplicativité du module.**
Pour tout entier $n\ge1$, $|z^n|=|z|^n$. Donc $|(1+i)^8|=|1+i|^8$.
**Étape 2 — Calculer la puissance.**
$|1+i|=\sqrt2$, donc $|(1+i)^8|=(\sqrt2)^8=2^4=16$. Comme $(1+i)^8$ est réel positif, sa valeur est $16$.
**Étape 3 — Vérifier par les arguments.**
$1+i=\sqrt2 e^{i\pi/4}$, donc $(1+i)^8=(\sqrt2)^8e^{8i\pi/4}=16e^{2i\pi}=16$. La réponse est bien $16$.

> **Conclusion.** La réponse est $\boxed{16}$.`,
    r`**Étape 1 — Calculer le conjugué du module.**
Le module $2$ est un réel, donc son conjugué est $2$ lui-même. Le conjugué de $e^{i\theta}$ est $e^{-i\theta}$.
**Étape 2 — Appliquer au produit.**
On a $z=2e^{i\theta}=2(\cos\theta+i\sin\theta)$. Donc $\overline z=2(\cos\theta-i\sin\theta)=2e^{-i\theta}$.
**Étape 3 — Éliminer les autres propositions.**
A redonne $z$, B et D changent le signe du module, ce qui est faux puisque $|z|=2>0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{-i\theta}$ ».`,
    r`**Étape 1 — Écrire le conjugué en forme exponentielle.**
Soit $z=re^{i\theta}$ avec $r>0$. Alors $z=r(\cos\theta+i\sin\theta)$ et $\overline z=r(\cos\theta-i\sin\theta)=re^{-i\theta}$.
**Étape 2 — Identifier un argument.**
Le module de $\overline z$ est $r>0$ et un argument est $-\theta$. Ainsi $\arg(\overline z)\equiv-\theta\pmod{2\pi}$.
**Étape 3 — Conclure.**
La conjugaison se traduit géométriquement par la symétrie par rapport à l'axe réel et change l'argument en son opposé. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $\sqrt3+i$ en forme exponentielle.**
On a $|\sqrt3+i|=\sqrt{3+1}=2$ et $\sqrt3+i=2\left(\frac{\sqrt3}{2}+\frac12 i\right)=2(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6})=2e^{i\pi/6}$.
**Étape 2 — Élever à la puissance six.**
$(\sqrt3+i)^6=2^6e^{6i\pi/6}=64e^{i\pi}$. Les modules s'élèvent à la puissance six et les arguments sont multipliés par six.
**Étape 3 — Évaluer.**
Comme $e^{i\pi}=-1$, on obtient $(\sqrt3+i)^6=-64$. C'est un réel négatif, de module $64$.

> **Conclusion.** La réponse est $\boxed{-64}$.`,
    r`**Étape 1 — Passer à la forme exponentielle.**
Posons $z=\cos\theta+i\sin\theta=e^{i\theta}$. Alors $z^3=e^{3i\theta}$.
**Étape 2 — Appliquer la formule de Moivre.**
$e^{3i\theta}=\cos(3\theta)+i\sin(3\theta)$. Donc $(\cos\theta+i\sin\theta)^3=\cos(3\theta)+i\sin(3\theta)$.
**Étape 3 — Éliminer les autres propositions.**
A change le signe du sinus, B confond $3\theta$ et $\theta^3$, C multiplie par $3$ au lieu d'élever à la puissance. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos(3\theta)+i\sin(3\theta)$ ».`,
    r`**Étape 1 — Écrire $z$ en forme exponentielle.**
Le module vaut $2$ et un argument vaut $\frac{\pi}{3}$, donc $z=2e^{i\pi/3}$. C'est la forme $z=re^{i\theta}$ avec $r=2$ et $\theta=\frac{\pi}{3}$.
**Étape 2 — Élever au cube.**
$z^3=2^3e^{3i\pi/3}=8e^{i\pi}$. Le module est élevé au cube et l'argument est multiplié par $3$.
**Étape 3 — Lire la partie réelle.**
Comme $e^{i\pi}=-1$, on a $z^3=-8$. Sa partie réelle est donc $-8$ et sa partie imaginaire $0$, donc la réponse est $-8$.

> **Conclusion.** La réponse est $\boxed{-8}$.`,
    r`**Étape 1 — Utiliser la formule d'Euler.**
$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$. En élevant au cube, $\cos^3\theta=\frac{(e^{i\theta}+e^{-i\theta})^3}{8}$.
**Étape 2 — Développer le cube.**
$(e^{i\theta}+e^{-i\theta})^3=e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}=2\cos(3\theta)+6\cos\theta$.
**Étape 3 — Conclure et éliminer.**
En divisant par $8$ : $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. B et C ont un signe erroné, D oublie le terme $3\cos\theta$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\cos3\theta+3\cos\theta}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $|zz'|=|z||z'|$ et les arguments s'additionnent, donc $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. A est vraie. B : le conjugué a le même module et un argument opposé, donc $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $e^{i\theta}$ est de module $1$, donc $|(e^{i\theta})^n|=1$ et l'argument est multiplié par $n$ : $(e^{i\theta})^n=e^{in\theta}$. C est vraie. D : la bonne règle est $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$, et non $e^{i\theta\theta'}$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous complexes non nuls $z$ et $z'$, $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. », la proposition B : « Pour tout complexe non nul $z$, $\arg(\overline z)\equiv-\arg(z)\pmod{2\pi}$. » et la proposition C : « Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $1+i=\sqrt2\left(\frac{\sqrt2}{2}+i\frac{\sqrt2}{2}\right)=\sqrt2 e^{i\pi/4}$. A est vraie. B : $(1+i)^8=(\sqrt2)^8e^{8i\pi/4}=16e^{2i\pi}=16$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i\ne-1$. C est fausse. D : $\sqrt3+i=2e^{i\pi/6}$, donc $(\sqrt3+i)^6=64e^{i\pi}=-64$. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+i=\sqrt2 e^{i\pi/4}$. », la proposition B : « $(1+i)^8=16$. » et la proposition D : « $(\sqrt3+i)^6=-64$. ».`,
    r`**Étape 1 — Écrire $\frac{\pi}{12}$ comme différence.**
On a $\frac{\pi}{12}=\frac{\pi}{3}-\frac{\pi}{4}$. Donc $\cos\frac{\pi}{12}=\cos\left(\frac{\pi}{3}-\frac{\pi}{4}\right)$.
**Étape 2 — Appliquer la formule d'addition.**
$\cos(a-b)=\cos a\cos b+\sin a\sin b$, donc $\cos\frac{\pi}{12}=\cos\frac{\pi}{3}\cos\frac{\pi}{4}+\sin\frac{\pi}{3}\sin\frac{\pi}{4}$.
**Étape 3 — Calculer.**
On obtient $\frac12\times\frac{\sqrt2}{2}+\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt2+\sqrt6}{4}=\frac{\sqrt6+\sqrt2}{4}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Passer par une racine cinquième de l'unité.**
Posons $\omega=e^{2i\pi/5}$. Alors $\omega^5=1$ et $\omega\ne1$, donc $1+\omega+\omega^2+\omega^3+\omega^4=\frac{1-\omega^5}{1-\omega}=0$.
**Étape 2 — Grouper les termes conjugués.**
On a $\omega^4=\overline\omega$ et $\omega^3=\overline{\omega^2}$. Donc $\omega+\omega^4=2\cos\frac{2\pi}{5}$ et $\omega^2+\omega^3=2\cos\frac{4\pi}{5}$.
**Étape 3 — Prendre la partie réelle.**
L'égalité devient $1+2S=0$, donc $S=-\frac12=-0.5$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire le sinus avec les exponentielles.**
$\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$, donc $\sin^4\theta=\frac{(e^{i\theta}-e^{-i\theta})^4}{(2i)^4}=\frac{(e^{i\theta}-e^{-i\theta})^4}{16}$.
**Étape 2 — Développer le numérateur.**
$(e^{i\theta}-e^{-i\theta})^4=e^{4i\theta}-4e^{2i\theta}+6-4e^{-2i\theta}+e^{-4i\theta}=2\cos(4\theta)-8\cos(2\theta)+6$.
**Étape 3 — Diviser par $16$ et conclure.**
On obtient $\sin^4\theta=\frac{2\cos4\theta-8\cos2\theta+6}{16}=\frac{\cos4\theta-4\cos2\theta+3}{8}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\cos4\theta-4\cos2\theta+3}{8}$ ».`,
    r`**Étape 1 — Appliquer les formules d'Euler.**
On sait que $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$.
**Étape 2 — Additionner.**
En additionnant, les termes en $\sin\theta$ s'annulent : $e^{i\theta}+e^{-i\theta}=2\cos\theta$.
**Étape 3 — Conclure.**
L'expression $2i\sin\theta$ est au contraire égale à $e^{i\theta}-e^{-i\theta}$, pas à la somme. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : de $\sin3\theta=3\sin\theta-4\sin^3\theta$, on tire $4\sin^3\theta=3\sin\theta-\sin3\theta$, donc $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$. A est vraie. B : de même, $\cos3\theta=4\cos^3\theta-3\cos\theta$ donne $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. B est vraie.
**Étape 2 — Réfuter C et vérifier D.**
C : la formule correcte est $\sin^2\theta=\frac{1-\cos2\theta}{2}$, et non $\frac{1+\cos2\theta}{2}$ ; par exemple pour $\theta=\frac{\pi}{2}$, $\sin^2\theta=1$ alors que $\frac{1+\cos\pi}{2}=0$. C est fausse. D : $\cos^2\theta=\frac{1+\cos2\theta}{2}$ est la formule de linéarisation du cosinus au carré. D est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $\theta$, $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$. », la proposition B : « Pour tout réel $\theta$, $\cos^3\theta=\frac{\cos3\theta+3\cos\theta}{4}$. » et la proposition D : « Pour tout réel $\theta$, $\cos^2\theta=\frac{1+\cos2\theta}{2}$. ».`,
  ],
  "exp-complexes-algebrique-p10-s6": [
    r`**Étape 1 — Rappeler la forme des racines $n$-ièmes de l'unité.**
Pour $n\ge2$, les solutions de $z^n=1$ sont les nombres $\omega_k=e^{2ik\pi/n}$ pour $k=0,1,\dots,n-1$. Il y en a exactement $n$.
**Étape 2 — Appliquer à $n=3$.**
On obtient $\omega_0=1$, $\omega_1=e^{2i\pi/3}$ et $\omega_2=e^{4i\pi/3}$. Ce sont trois nombres complexes distincts.
**Étape 3 — Conclure et éliminer.**
L'équation $z^3=1$ admet donc $3$ solutions dans $\mathbb C$. A, B et D proposent respectivement $1$, $2$ et $6$ solutions. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ solutions ».`,
    r`**Étape 1 — Utiliser la définition de l'exponentielle complexe.**
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$, donc $|e^{i\theta}|^2=\cos^2\theta+\sin^2\theta=1$.
**Étape 2 — Appliquer avec $\theta=\frac{2\pi}{5}$.**
On a $\left|e^{2i\pi/5}\right|^2=1$. Comme le module est positif, $\left|e^{2i\pi/5}\right|=1$.
**Étape 3 — Interpréter.**
Le point d'affixe $e^{2i\pi/5}$ appartient au cercle unité. C'est cohérent avec le fait que toute racine de l'unité a pour module $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule des racines $n$-ièmes.**
Pour $n=4$, les solutions de $z^4=1$ sont $\omega_k=e^{2ik\pi/4}=e^{ik\pi/2}$ avec $k=0,1,2,3$.
**Étape 2 — Calculer les quatre valeurs.**
$\omega_0=e^0=1$, $\omega_1=e^{i\pi/2}=i$, $\omega_2=e^{i\pi}=-1$ et $\omega_3=e^{3i\pi/2}=-i$.
**Étape 3 — Conclure et éliminer.**
L'ensemble des solutions est $\{1,i,-1,-i\}$. A oublie $i$ et $-i$, C oublie $-1$ et $-i$, D oublie $-i$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1,i,-1,-i\}$ ».`,
    r`**Étape 1 — Écrire une racine $n$-ième sous forme polaire.**
Soit $z$ tel que $z^n=1$. On peut écrire $z=re^{i\theta}$ avec $r\ge0$ et $\theta\in\mathbb R$. Alors $z^n=r^ne^{in\theta}=1$.
**Étape 2 — Identifier module et argument.**
Le module de $r^ne^{in\theta}$ est $r^n$, celui de $1$ est $1$. Donc $r^n=1$, ce qui donne $r=1$ puisque $r\ge0$.
**Étape 3 — Conclure.**
Toutes les racines $n$-ièmes de l'unité sont sur le cercle unité et ont pour module $1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $j$ sous forme algébrique.**
$j=e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}$.
**Étape 2 — Remplacer les valeurs trigonométriques.**
On sait que $\cos\frac{2\pi}{3}=-\frac12$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$. Donc $j=-\frac12+i\frac{\sqrt3}{2}$.
**Étape 3 — Lire la partie réelle.**
La partie réelle de $j$ est $-\frac12=-0.5$. La partie imaginaire vaut $\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
$1+j+j^2=\sum_{k=0}^{2}j^k$. Or $j=e^{2i\pi/3}$ vérifie $j^3=e^{2i\pi}=1$ et $j\ne1$.
**Étape 2 — Appliquer la formule de la somme géométrique.**
$1+j+j^2=\frac{1-j^3}{1-j}=\frac{1-1}{1-j}=0$.
**Étape 3 — Éliminer les autres propositions.**
La somme vaut $0$, et non $1$, $j$ ou $3$. On retrouve que les affixes $1$, $j$, $j^2$ ont pour somme nulle. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Écrire les racines huitièmes.**
Les racines $8$-ièmes de l'unité sont $\omega_k=e^{2ik\pi/8}=e^{ik\pi/4}$ pour $k=0,1,\dots,7$.
**Étape 2 — Chercher celles qui sont réelles.**
$\omega_k$ est réel si et seulement si $\sin\frac{k\pi}{4}=0$, c'est-à-dire $\frac{k\pi}{4}\equiv0\pmod{\pi}$, donc $k$ multiple de $4$. Parmi $0\le k\le7$, cela donne $k=0$ et $k=4$.
**Étape 3 — Conclure.**
On obtient $\omega_0=1$ et $\omega_4=e^{i\pi}=-1$, soit $2$ racines réelles.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre $z^n=1$ en forme exponentielle.**
Écrivons $z=re^{i\theta}$ avec $r>0$. Alors $z^n=r^ne^{in\theta}=1$, donc $r^n=1$ et $n\theta\equiv0\pmod{2\pi}$.
**Étape 2 — Expliciter les solutions.**
On a $r=1$ et $\theta\equiv\frac{2k\pi}{n}\pmod{2\pi}$. En prenant $k=0,1,\dots,n-1$, on obtient $n$ valeurs distinctes $\omega_k=e^{2ik\pi/n}$.
**Étape 3 — Éliminer les autres propositions.**
A remplace $2k$ par $k$, B échange $k$ et $n$, C divise l'angle par $2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{2ik\pi/n}$ ».`,
    r`**Étape 1 — Utiliser la somme géométrique.**
Posons $\omega=e^{2i\pi/n}$. Pour $n\ge2$, on a $\omega\ne1$ et $\omega^n=1$. La somme des racines est $S=\sum_{k=0}^{n-1}\omega^k$.
**Étape 2 — Calculer.**
$S=\frac{1-\omega^n}{1-\omega}=\frac{1-1}{1-\omega}=0$.
**Étape 3 — Conclure.**
La somme de toutes les racines $n$-ièmes de l'unité est donc nulle pour tout $n\ge2$. Géométriquement, le centre du polygone régulier est l'origine, ce qui correspond à une somme d'affixes nulle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Expliciter $j$ et son conjugué.**
$j=e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$ et $\overline j=e^{-2i\pi/3}=-\frac12-i\frac{\sqrt3}{2}$.
**Étape 2 — Additionner.**
$j+\overline j=\left(-\frac12+i\frac{\sqrt3}{2}\right)+\left(-\frac12-i\frac{\sqrt3}{2}\right)=-1$.
**Étape 3 — Vérifier avec la partie réelle.**
Pour tout complexe $z$, $z+\overline z=2\operatorname{Re}(z)$. Ici $\operatorname{Re}(j)=-\frac12$, donc $j+\overline j=2\times\left(-\frac12\right)=-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Reconnaître la somme des racines cinquièmes.**
$\omega=e^{2i\pi/5}$ vérifie $\omega^5=1$ et $\omega\ne1$. La somme $1+\omega+\omega^2+\omega^3+\omega^4$ est la somme de toutes les racines $5$-ièmes de l'unité.
**Étape 2 — Utiliser la formule géométrique.**
$1+\omega+\omega^2+\omega^3+\omega^4=\frac{1-\omega^5}{1-\omega}=\frac{1-1}{1-\omega}=0$.
**Étape 3 — Éliminer les autres propositions.**
La somme vaut $0$, et non $1$, $\omega$ ou $5$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser la somme totale.**
On sait que $1+\omega+\omega^2+\omega^3+\omega^4=0$ pour $\omega=e^{2i\pi/5}$.
**Étape 2 — Isoler la somme demandée.**
En retranchant $1$ des deux côtés, on obtient $\omega+\omega^2+\omega^3+\omega^4=-1$.
**Étape 3 — Vérifier par la somme géométrique.**
La somme demandée vaut aussi $\omega\frac{1-\omega^4}{1-\omega}$, et le calcul donne bien $-1$. Aucun des termes n'est à prendre séparément.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Simplifier la raison de la somme.**
On pose $\omega=e^{2i\pi/6}=e^{i\pi/3}$, donc $\omega^2=e^{2i\pi/3}=j$. Ainsi $\omega^2\ne1$ et $(\omega^2)^3=1$.
**Étape 2 — Regrouper les six termes.**
$\sum_{k=0}^{5}\omega^{2k}=\sum_{k=0}^{5}j^k$. Or $j^3=1$, donc $j^{k+3}=j^k$. La somme vaut $(1+j+j^2)+(1+j+j^2)=0+0=0$.
**Étape 3 — Conclure et éliminer.**
On peut aussi écrire $\sum_{k=0}^{5}(\omega^2)^k=\frac{1-(\omega^2)^6}{1-\omega^2}=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la forme des racines $n$-ièmes de l'unité $\omega_k=e^{2ik\pi/n}$, $k=0,\dots,n-1$. A est vraie. B est la somme géométrique $\frac{1-\omega^n}{1-\omega}=0$ pour $\omega=e^{2i\pi/n}\ne1$. B est vraie. C est le cas $n=4$ : les racines sont $1,i,-1,-i$. C est vraie.
**Étape 2 — Réfuter D.**
Pour $n=3$, la racine $j=e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$ n'est pas réelle. Toutes les racines de l'unité ne sont donc pas réelles. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité sont les nombres $e^{2ik\pi/n}$ pour $k=0,\dots,n-1$. », la proposition B : « Pour tout entier $n\ge2$, la somme de toutes les racines $n$-ièmes de l'unité est nulle. » et la proposition C : « Les racines quatrièmes de l'unité sont $1$, $i$, $-1$ et $-i$. ».`,
    r`**Étape 1 — Calculer $j^2$ et $j^3$.**
$j=e^{2i\pi/3}$, donc $j^2=e^{4i\pi/3}=e^{-2i\pi/3}=\overline j$ et $j^3=e^{2i\pi}=1$.
**Étape 2 — Vérifier somme et module.**
$1+j+j^2=0$ d'après la somme des racines cubiques. De plus $|j|=|e^{2i\pi/3}|=1$.
**Étape 3 — Conclure.**
A est vraie, C est vraie, D est vraie. B est fausse car $j^3=1$ et non $-1$. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $j^2=\overline j$. », la proposition C : « $1+j+j^2=0$. » et la proposition D : « $|j|=1$. ».`,
    r`**Étape 1 — Factoriser le polynôme.**
Les racines $n$-ièmes de l'unité sont les racines du polynôme $z^n-1$, donc $z^n-1=\prod_{k=0}^{n-1}(z-\omega_k)$.
**Étape 2 — Évaluer en $z=0$.**
Le terme constant du membre de gauche vaut $-1$. Celui du membre de droite vaut $\prod_{k=0}^{n-1}(-\omega_k)=(-1)^n\prod_{k=0}^{n-1}\omega_k$. Donc $(-1)^n\prod\omega_k=-1$.
**Étape 3 — Isoler le produit.**
On obtient $\prod_{k=0}^{n-1}\omega_k=\frac{-1}{(-1)^n}=(-1)^{n+1}$. Pour $n=2$, le produit vaut $1\times(-1)=-1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(-1)^{n+1}$ ».`,
    r`**Étape 1 — Écrire les racines $2026$-ièmes.**
Les racines sont $\omega_k=e^{2ik\pi/2026}$ pour $k=0,1,\dots,2025$.
**Étape 2 — Caractériser les racines réelles.**
$\omega_k$ est réel si et seulement si $\sin\frac{2k\pi}{2026}=0$, c'est-à-dire $\frac{2k\pi}{2026}\equiv0\pmod{\pi}$. Cela équivaut à $\frac{k}{1013}$ entier, donc $k$ multiple de $1013$.
**Étape 3 — Compter dans l'intervalle.**
Parmi $0\le k\le2025$, les multiples de $1013$ sont $k=0$ et $k=1013$. On obtient $1$ et $e^{i\pi}=-1$, soit $2$ racines réelles.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier la puissance $\omega^4$.**
On a $\omega=e^{2i\pi/12}=e^{i\pi/6}$, donc $\omega^4=e^{4i\pi/6}=e^{2i\pi/3}=j$.
**Étape 2 — Réduire la somme.**
$\sum_{k=0}^{11}\omega^{4k}=\sum_{k=0}^{11}j^k$. Or $j^3=1$ et $1+j+j^2=0$, donc chaque bloc de trois termes consécutifs a une somme nulle. Il y a $12=4\times3$ termes, soit quatre blocs.
**Étape 3 — Conclure et vérifier.**
La somme vaut $4(1+j+j^2)=0$. On peut aussi écrire $\frac{1-j^{12}}{1-j}=\frac{1-1}{1-j}=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Exprimer la somme des carrés.**
Avec $\omega=e^{2i\pi/n}$, les racines sont $\omega^k$ pour $k=0,\dots,n-1$. La somme de leurs carrés est $S=\sum_{k=0}^{n-1}(\omega^2)^k$.
**Étape 2 — Chercher un contre-exemple.**
Pour $n=2$, les racines sont $1$ et $-1$. Leurs carrés valent $1$ et $1$, donc $S=1+1=2\ne0$.
**Étape 3 — Conclure.**
L'affirmation qui prétend que $S=0$ pour tout $n\ge2$ est donc fausse. En réalité, $S=0$ lorsque $n\ge3$ car $\omega^2\ne1$, et $S=n$ lorsque $n=2$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : les points d'affixe $e^{2ik\pi/n}$ sont régulièrement espacés sur le cercle unité, donc forment un polygone régulier à $n$ sommets. A est vraie. B : pour $\omega=e^{2i\pi/n}$ et $k_0$ non divisible par $n$, on a $\omega^{k_0}\ne1$ et $(\omega^{k_0})^n=1$, donc $\sum_{k=0}^{n-1}(\omega^{k_0})^k=\frac{1-(\omega^{k_0})^n}{1-\omega^{k_0}}=0$. B est vraie. C : pour $n=6$, la somme de toutes les racines sixièmes est nulle. C est vraie.
**Étape 2 — Réfuter D.**
D est fausse : le produit vaut $(-1)^{n+1}$, qui vaut $-1$ pour $n=2$, et non $1$. Par exemple les racines quatrièmes ont pour produit $1\times i\times(-1)\times(-i)=-1$.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n\ge2$, les racines $n$-ièmes de l'unité forment les sommets d'un polygone régulier inscrit dans le cercle unité. », la proposition B : « Pour tout entier $n\ge2$, tout entier $k_0$ non divisible par $n$ et $\omega=e^{2i\pi/n}$, on a $\sum_{k=0}^{n-1}(\omega^{k_0})^k=0$. » et la proposition C : « Pour $n=6$, la somme des racines sixièmes de l'unité est nulle. ».`,
  ],
  "exp-complexes-geometrie-p10-s0": [
    r`**Étape 1 — Reconnaître une somme géométrique.**
Les $n+1$ termes $1,e^{i\theta},\ldots,e^{in\theta}$ forment une suite géométrique de raison $e^{i\theta}$. Comme $\theta\notin2\pi\mathbb{Z}$, on a $e^{i\theta}\neq1$ et
$$S=\frac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}.$$

**Étape 2 — Mettre en facteur l'arc moitié.**
On écrit $e^{i(n+1)\theta}-1=e^{i\frac{(n+1)\theta}{2}}\cdot2i\sin\frac{(n+1)\theta}{2}$ et $e^{i\theta}-1=e^{i\frac{\theta}{2}}\cdot2i\sin\frac{\theta}{2}$. En simplifiant par $2i$ et en regroupant les exponentielles,
$$S=e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A a un signe faux dans le quotient, la proposition C échange les rôles de $n$ et $n+1$, et la proposition D oublie le facteur complexe $e^{i\frac{n\theta}{2}}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{i\frac{n\theta}{2}}\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ ».`,
    r`**Étape 1 — Évaluer chaque terme.**
On a $e^{i\frac{\pi}{2}}=i$, $e^{i\pi}=-1$ et $e^{i\frac{3\pi}{2}}=-i$. La somme vaut donc
$$1+i+(-1)+(-i).$$

**Étape 2 — Regrouper.**
Les parties réelles se simplifient : $1-1=0$. Les parties imaginaires aussi : $i-i=0$.

**Étape 3 — Conclure.**
La somme est nulle. On peut aussi reconnaître $1+e^{i\frac{\pi}{2}}+e^{i\pi}+e^{i\frac{3\pi}{2}}=\frac{e^{i2\pi}-1}{e^{i\frac{\pi}{2}}-1}=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Démontrer la première écriture.**
Pour $\theta\notin2\pi\mathbb{Z}$, $e^{i\theta}\neq1$. La somme des $n+1$ termes d'une suite géométrique donne
$$1+e^{i\theta}+\cdots+e^{in\theta}=\frac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}.$$

**Étape 2 — Passer aux sinus.**
En factorisant par l'arc moitié au numérateur et au dénominateur,
$$\frac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}=\frac{e^{i\frac{(n+1)\theta}{2}}\cdot2i\sin\frac{(n+1)\theta}{2}}{e^{i\frac{\theta}{2}}\cdot2i\sin\frac{\theta}{2}}=e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$

**Étape 3 — Conclure.**
L'égalité annoncée est exactement cette formule, valable sous les hypothèses de l'énoncé. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Simplifier les termes.**
On a $e^{i\pi}=-1$, $e^{i2\pi}=1$, $e^{i3\pi}=-1$ et $e^{i4\pi}=1$. La somme devient
$$1+(-1)+1+(-1)+1.$$

**Étape 2 — Regrouper les termes.**
Les deux premières paires s'annulent : $(1-1)+(1-1)+1=1$. Il reste un terme égal à $1$.

**Étape 3 — Conclure.**
La somme vaut $1$. On peut aussi appliquer la formule de la somme géométrique de raison $-1$ avec $6$ termes : $\frac{(-1)^6-1}{(-1)-1}=0$ n'aurait pas été correct ici car il y a $5$ termes, et $\frac{(-1)^5-1}{-2}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les deux formes de la somme.**
La somme des $n+1$ termes de raison $e^{i\theta}\neq1$ vaut $\frac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}$ : la proposition A est vraie. La factorisation par l'arc moitié donne
$$1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}},$$
donc la proposition B est vraie.

**Étape 2 — Prendre la partie réelle.**
La partie réelle de $e^{i\frac{n\theta}{2}}$ est $\cos\frac{n\theta}{2}$ et le quotient de sinus est réel. Ainsi la somme des cosinus vaut $\frac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$ : la proposition C est vraie.

**Étape 3 — Prendre la partie imaginaire.**
La partie imaginaire est $\frac{\sin\frac{(n+1)\theta}{2}\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$. La proposition D remplace le second sinus par un cosinus : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+e^{i\theta}+\cdots+e^{in\theta}=\dfrac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}$ », la proposition B : « $1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ » et la proposition C : « $1+\cos\theta+\cdots+\cos(n\theta)=\dfrac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$ ».`,
    r`**Étape 1 — Calculer les cosinus.**
On a $\cos\frac{\pi}{3}=\frac12$, $\cos\frac{2\pi}{3}=-\frac12$ et $\cos\pi=-1$. La somme devient
$$1+\frac12-\frac12-1.$$

**Étape 2 — Simplifier.**
Les termes $\frac12$ et $-\frac12$ s'annulent, puis $1-1=0$.

**Étape 3 — Choisir la proposition.**
La somme vaut $0$, ce qui correspond à la proposition C. Les propositions A, B et D correspondent à d'autres regroupements et sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
On a $\sin\frac{\pi}{2}=1$ et $\sin\pi=0$. La somme vaut donc
$$\sin\frac{\pi}{2}+\sin\pi=1+0.$$

**Étape 2 — Conclure.**
La somme est égale à $1$. On peut vérifier avec la formule $\frac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ pour $n=2$ et $\theta=\frac{\pi}{2}$ : $\frac{\sin\frac{\pi}{2}\sin\frac{3\pi}{4}}{\sin\frac{\pi}{4}}=\frac{1\times\frac{\sqrt2}{2}}{\frac{\sqrt2}{2}}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Relier la somme aux racines dixièmes.**
Les nombres $e^{i\frac{k\pi}{5}}$ pour $k=0,1,\ldots,9$ sont les racines dixièmes de l'unité. Leur somme est nulle. En regroupant les termes conjugués $k$ et $10-k$,
$$1+2\left(\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{3\pi}{5}+\cos\frac{4\pi}{5}\right)=0.$$

**Étape 2 — Isoler la somme demandée.**
On en déduit
$$\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{3\pi}{5}+\cos\frac{4\pi}{5}=-\frac12,$$
puis, en ajoutant $1$,
$$1+\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{3\pi}{5}+\cos\frac{4\pi}{5}=\frac12.$$

**Étape 3 — Conclure.**
La somme vaut $\frac12$, et non $0$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Évaluer les cosinus.**
On a $\cos\frac{\pi}{2}=0$, $\cos\pi=-1$, $\cos\frac{3\pi}{2}=0$ et $\cos(2\pi)=1$. La somme devient
$$1+0+(-1)+0+1.$$

**Étape 2 — Simplifier.**
Ainsi $1-1+1=1$. Les termes nuls ne changent pas le résultat.

**Étape 3 — Conclure.**
La somme vaut $1$. On peut aussi appliquer la formule de la somme des cosinus avec $\theta=\frac{\pi}{2}$ et $n=4$ : $\frac{\sin\frac{5\pi}{4}\cos\pi}{\sin\frac{\pi}{4}}=\frac{(-\frac{\sqrt2}{2})(-1)}{\frac{\sqrt2}{2}}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Factoriser par $e^{i\theta}$.**
On écrit
$$1+e^{i\theta}+e^{2i\theta}=e^{i\theta}\left(e^{-i\theta}+1+e^{i\theta}\right)=e^{i\theta}\left(1+2\cos\theta\right).$$
La proposition A est vraie.

**Étape 2 — Calculer parties réelle et imaginaire.**
Pour $\theta$ réel, $1+2\cos\theta$ est réel. Donc
$$\operatorname{Re}\big(e^{i\theta}(1+2\cos\theta)\big)=\cos\theta(1+2\cos\theta),$$
$$\operatorname{Im}\big(e^{i\theta}(1+2\cos\theta)\big)=\sin\theta(1+2\cos\theta).$$
Les propositions B et C sont vraies.

**Étape 3 — Réfuter la proposition D.**
Le module vaut $\lvert e^{i\theta}(1+2\cos\theta)\rvert=\lvert 1+2\cos\theta\rvert$, avec une valeur absolue. Par exemple pour $\theta=\pi$, $1+2\cos\pi=-1$ est négatif, alors que le module vaut $1$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+e^{i\theta}+e^{2i\theta}=e^{i\theta}(1+2\cos\theta)$ », la proposition B : « $\operatorname{Re}(1+e^{i\theta}+e^{2i\theta})=\cos\theta(1+2\cos\theta)$ » et la proposition C : « $\operatorname{Im}(1+e^{i\theta}+e^{2i\theta})=\sin\theta(1+2\cos\theta)$ ».`,
    r`**Étape 1 — Identifier la somme géométrique.**
La somme demandée est $S=\sum_{k=0}^{5}e^{ik\frac{\pi}{3}}$. C'est la somme des $6$ termes d'une suite géométrique de raison $e^{i\frac{\pi}{3}}\neq1$.

**Étape 2 — Appliquer la formule.**
On obtient
$$S=\frac{e^{i6\frac{\pi}{3}}-1}{e^{i\frac{\pi}{3}}-1}=\frac{e^{i2\pi}-1}{e^{i\frac{\pi}{3}}-1}=\frac{1-1}{e^{i\frac{\pi}{3}}-1}=0.$$

**Étape 3 — Choisir la proposition.**
La somme est nulle, ce qui correspond à la proposition A. Les autres valeurs ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Évaluer chaque cosinus.**
On a
$$\cos\frac{\pi}{3}=\frac12,\quad \cos\frac{2\pi}{3}=-\frac12,\quad \cos\pi=-1,\quad \cos\frac{4\pi}{3}=-\frac12.$$

**Étape 2 — Additionner.**
La somme vaut
$$\frac12-\frac12-1-\frac12=-1-\frac12=-\frac32=-1{,}5.$$

**Étape 3 — Conclure.**
Le résultat est $-1{,}5$. On peut le vérifier par la formule des cosinus : pour $\theta=\frac{\pi}{3}$, la somme de $k=0$ à $n=4$ vaut $\frac{\sin\frac{5\pi}{6}\cos\frac{2\pi}{3}}{\sin\frac{\pi}{6}}=\frac{\frac12\times(-\frac12)}{\frac12}=-\frac12$. En retranchant le terme $k=0$, égal à $1$, on retrouve bien $-\frac12-1=-\frac32$.

> **Conclusion.** La valeur cherchée est $\boxed{-1{,}5}$.`,
    r`**Étape 1 — Calculer le module de la somme.**
D'après la formule de la somme géométrique,
$$1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$
Comme $\lvert e^{i\frac{n\theta}{2}}\rvert=1$, le module vaut
$$\left\lvert\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}\right\rvert.$$

**Étape 2 — Donner un contre-exemple.**
Prenons $n=1$ et $\theta=\frac{\pi}{3}$. Alors $1+e^{i\frac{\pi}{3}}$ a pour module $\lvert 1+\frac12+i\frac{\sqrt3}{2}\rvert=\sqrt{\frac94+\frac34}=\sqrt3\neq1$.

**Étape 3 — Conclure.**
Le module n'est pas toujours égal à $1$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les deux cosinus.**
On a $\cos\frac{\pi}{3}=\frac12$ et $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 2 — Additionner.**
On obtient
$$1+2\times\frac12+2\times\left(-\frac12\right)=1+1-1=1.$$

**Étape 3 — Vérifier avec la formule de Dirichlet.**
La formule $1+2\sum_{k=1}^{n}\cos(k\theta)=\frac{\sin\frac{(2n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ donne ici, pour $n=2$ et $\theta=\frac{\pi}{3}$,
$$\frac{\sin\frac{5\pi}{6}}{\sin\frac{\pi}{6}}=\frac{\frac12}{\frac12}=1.$$

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la première somme.**
Les cinq nombres $e^{i\frac{2k\pi}{5}}$, $k=0,\ldots,4$, sont les racines cinquièmes de l'unité. Leur somme vaut $0$ : la proposition A est vraie.

**Étape 2 — Vérifier les deux suivantes.**
Les nombres $1,e^{i\frac{2\pi}{3}},e^{i\frac{4\pi}{3}}$ sont les racines cubiques de l'unité, de somme nulle : la proposition B est vraie. De même, $1,i,-1,-i$ sont les racines quatrièmes de l'unité et leur somme est nulle : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a
$$1+e^{i\frac{\pi}{3}}+e^{i\frac{2\pi}{3}}=1+\left(\frac12+i\frac{\sqrt3}{2}\right)+\left(-\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3\neq0.$$
La proposition D est fausse. Les sommes nulles sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+e^{i\frac{2\pi}{5}}+e^{i\frac{4\pi}{5}}+e^{i\frac{6\pi}{5}}+e^{i\frac{8\pi}{5}}$ », la proposition B : « $1+e^{i\frac{2\pi}{3}}+e^{i\frac{4\pi}{3}}$ » et la proposition C : « $1+e^{i\frac{\pi}{2}}+e^{i\pi}+e^{i\frac{3\pi}{2}}$ ».`,
    r`**Étape 1 — Utiliser la somme des exponentielles.**
On a
$$\sum_{k=1}^{n}e^{ik\theta}=e^{i\frac{(n+1)\theta}{2}}\frac{\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}},$$
d'après la formule de la somme géométrique de $k=1$ à $n$ (le facteur $e^{i\frac{(n+1)\theta}{2}}$ s'obtient en factorisant $e^{i\theta}$ dans la formule habituelle).

**Étape 2 — Prendre la partie imaginaire.**
La partie imaginaire de $e^{i\frac{(n+1)\theta}{2}}$ est $\sin\frac{(n+1)\theta}{2}$, et le quotient de sinus est réel. Donc
$$\sin\theta+\cdots+\sin(n\theta)=\frac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$

**Étape 3 — Choisir la proposition.**
On retrouve la proposition D. Les propositions A, B et C comportent un cosinus à la place d'un des sinus et sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ ».`,
    r`**Étape 1 — Utiliser les racines septièmes de l'unité.**
Les nombres $\zeta^k=e^{i\frac{2k\pi}{7}}$, pour $k=0,\ldots,6$, sont les racines septièmes de l'unité. Leur somme est nulle :
$$1+\zeta+\zeta^2+\cdots+\zeta^6=0.$$

**Étape 2 — Regrouper les termes conjugués.**
Les termes $k$ et $7-k$ sont conjugués. Ainsi
$$0=1+2\left(\cos\frac{2\pi}{7}+\cos\frac{4\pi}{7}+\cos\frac{6\pi}{7}\right).$$
Donc $\cos\frac{2\pi}{7}+\cos\frac{4\pi}{7}+\cos\frac{6\pi}{7}=-\frac12$.

**Étape 3 — Ajouter $1$.**
La somme demandée vaut
$$1-\frac12=\frac12=0{,}5.$$

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Appliquer la formule de la somme.**
Pour $\theta\notin2\pi\mathbb{Z}$ et $n\in\mathbb{N}^*$,
$$S=1+e^{i\theta}+\cdots+e^{in\theta}=e^{i\frac{n\theta}{2}}\cdot r,$$
où $r=\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ est un nombre réel.

**Étape 2 — Utiliser l'hypothèse $r>0$.**
Comme $r>0$, le nombre $r$ est un réel strictement positif, donc son argument est $0$ modulo $2\pi$. Par additivité des arguments,
$$\arg(S)\equiv\arg\left(e^{i\frac{n\theta}{2}}\right)+\arg(r)\equiv\frac{n\theta}{2}+0\pmod{2\pi}.$$

**Étape 3 — Conclure.**
Un argument de $S$ est donc bien $\frac{n\theta}{2}$. L'hypothèse $r>0$ est essentielle : si $r<0$, il faudrait ajouter $\pi$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les deux premières formules.**
La somme $\sin\theta+\cdots+\sin(n\theta)$ est la partie imaginaire de $\sum_{k=1}^{n}e^{ik\theta}$. Or
$$\sum_{k=1}^{n}e^{ik\theta}=e^{i\frac{(n+1)\theta}{2}}\frac{\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}},$$
dont la partie imaginaire est $\frac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ : la proposition A est vraie. La partie réelle de la somme de $k=0$ à $n$ donne la proposition B, qui est vraie.

**Étape 2 — Vérifier le module.**
Le module de $e^{i\frac{n\theta}{2}}\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ est $\left\lvert\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}\right\rvert$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La somme $1+e^{i\theta}+\cdots+e^{in\theta}$ n'est pas en général un nombre réel : par exemple pour $n=1$ et $\theta=\frac{\pi}{2}$, elle vaut $1+i$. La proposition D omet le facteur $e^{i\frac{n\theta}{2}}$ et est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+\sin\theta+\cdots+\sin(n\theta)=\dfrac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ », la proposition B : « $1+\cos\theta+\cdots+\cos(n\theta)=\dfrac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}}$ » et la proposition C : « $\left\lvert 1+e^{i\theta}+\cdots+e^{in\theta}\right\rvert=\left\lvert\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}\right\rvert$ ».`,
    r`**Étape 1 — Calculer la somme des exponentielles.**
Posons $\theta=\frac{\pi}{7}$ et $n=6$. La somme
$$S=\sum_{k=0}^{6}e^{ik\frac{\pi}{7}}=\frac{e^{i\pi}-1}{e^{i\frac{\pi}{7}}-1}=\frac{-2}{e^{i\frac{\pi}{7}}-1}.$$
En utilisant la forme factorisée,
$$S=e^{i\frac{6\pi}{14}}\frac{\sin\frac{7\pi}{14}}{\sin\frac{\pi}{14}}=e^{i\frac{3\pi}{7}}\frac{1}{\sin\frac{\pi}{14}}.$$

**Étape 2 — Prendre la partie réelle.**
La somme demandée est $\operatorname{Re}(S)=\frac{\cos\frac{3\pi}{7}}{\sin\frac{\pi}{14}}$. Or $\frac{\pi}{14}+\frac{3\pi}{7}=\frac{\pi}{14}+\frac{6\pi}{14}=\frac{\pi}{2}$, donc $\sin\frac{\pi}{14}=\cos\frac{3\pi}{7}$.

**Étape 3 — Conclure.**
Le quotient vaut donc $1$. La somme des sept cosinus est bien égale à $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "exp-complexes-geometrie-p10-s1": [
    r`**Étape 1 — Écrire le cosinus avec des exponentielles.**
On a $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$, donc
$$\cos^3\theta=\frac{1}{8}\left(e^{i\theta}+e^{-i\theta}\right)^3.$$

**Étape 2 — Développer par le binôme.**
On obtient
$$\cos^3\theta=\frac{1}{8}\left(e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}\right).$$
En regroupant les termes conjugués,
$$\cos^3\theta=\frac{1}{8}\left(2\cos3\theta+6\cos\theta\right)=\frac{3\cos\theta+\cos3\theta}{4}.$$

**Étape 3 — Choisir la proposition.**
La proposition B correspond exactement au résultat. La proposition A a un dénominateur faux, la proposition C échange les coefficients $3$ et $1$, la proposition D a un signe faux devant $\cos3\theta$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3\cos\theta+\cos3\theta}{4}$ ».`,
    r`**Étape 1 — Linéariser $\cos^3\theta$.**
Comme ci-dessus,
$$\cos^3\theta=\frac{3\cos\theta+\cos3\theta}{4}=\frac34\cos\theta+\frac14\cos3\theta.$$

**Étape 2 — Identifier $b$.**
En comparant avec $a\cos\theta+b\cos3\theta$, on lit $a=\frac34$ et $b=\frac14$.

**Étape 3 — Conclure.**
La valeur demandée est $b=\frac14=0{,}25$. On peut vérifier pour $\theta=0$ : $\cos^3 0=1$ et $\frac34\times1+\frac14\times1=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Utiliser la formule de linéarisation.**
On sait que $\cos^2\theta=\frac{1+\cos(2\theta)}{2}$ pour tout réel $\theta$. On peut la retrouver en écrivant
$$\cos^2\theta=\left(\frac{e^{i\theta}+e^{-i\theta}}{2}\right)^2=\frac{e^{2i\theta}+2+e^{-2i\theta}}{4}.$$

**Étape 2 — Regrouper.**
Comme $e^{2i\theta}+e^{-2i\theta}=2\cos(2\theta)$, on obtient
$$\cos^2\theta=\frac{2\cos2\theta+2}{4}=\frac12+\frac12\cos2\theta.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout réel $\theta$. La réponse est « vrai ».

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la linéarisation.**
On a
$$\cos^2\theta=\frac{1+\cos2\theta}{2}.$$
Avec $\theta=\frac{\pi}{6}$, on obtient $2\theta=\frac{\pi}{3}$.

**Étape 2 — Calculer.**
Ainsi
$$\cos^2\frac{\pi}{6}=\frac{1+\cos\frac{\pi}{3}}{2}=\frac{1+\frac12}{2}=\frac34=0{,}75.$$

**Étape 3 — Vérifier.**
On sait par ailleurs que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, donc $\cos^2\frac{\pi}{6}=\frac34$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
De $\cos^2\theta+\sin^2\theta=1$ et $\cos^2\theta-\sin^2\theta=\cos2\theta$, on tire en additionnant et en retranchant :
$$\cos^2\theta=\frac{1+\cos2\theta}{2},\qquad \sin^2\theta=\frac{1-\cos2\theta}{2}.$$
Les propositions A et B sont vraies.

**Étape 2 — Vérifier $\sin^3\theta$.**
On a $\sin3\theta=3\sin\theta-4\sin^3\theta$, donc $4\sin^3\theta=3\sin\theta-\sin3\theta$ et $\sin^3\theta=\frac{3\sin\theta-\sin3\theta}{4}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La linéarisation correcte est $\cos^3\theta=\frac{3\cos\theta+\cos3\theta}{4}$. La proposition D échange les coefficients $3$ et $1$. Elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2\theta=\dfrac{1+\cos2\theta}{2}$ », la proposition B : « $\sin^2\theta=\dfrac{1-\cos2\theta}{2}$ » et la proposition C : « $\sin^3\theta=\dfrac{3\sin\theta-\sin3\theta}{4}$ ».`,
    r`**Étape 1 — Écrire $\sin\theta$ avec des exponentielles.**
On a $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$, donc
$$\sin^4\theta=\frac{1}{16}\left(e^{i\theta}-e^{-i\theta}\right)^4.$$

**Étape 2 — Développer par le binôme.**
On obtient
$$\sin^4\theta=\frac{1}{16}\left(e^{4i\theta}-4e^{2i\theta}+6-4e^{-2i\theta}+e^{-4i\theta}\right).$$
En regroupant,
$$\sin^4\theta=\frac{1}{16}\left(2\cos4\theta-8\cos2\theta+6\right)=\frac{3-4\cos2\theta+\cos4\theta}{8}.$$

**Étape 3 — Choisir la proposition.**
On retrouve la proposition A. La proposition B a un signe faux devant $4\cos2\theta$, la proposition C a un signe faux devant $\cos4\theta$ et la proposition D a un terme constant faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{3-4\cos2\theta+\cos4\theta}{8}$ ».`,
    r`**Étape 1 — Utiliser $\sin2\theta$.**
On a $\cos^2\theta\sin^2\theta=(\sin\theta\cos\theta)^2=\left(\frac{\sin2\theta}{2}\right)^2=\frac14\sin^2 2\theta$.

**Étape 2 — Linéariser $\sin^2 2\theta$.**
Comme $\sin^2 u=\frac{1-\cos2u}{2}$, avec $u=2\theta$ on obtient
$$\cos^2\theta\sin^2\theta=\frac14\cdot\frac{1-\cos4\theta}{2}=\frac18-\frac18\cos4\theta.$$

**Étape 3 — Identifier $a$.**
Ainsi $a=\frac18=0{,}125$ et $b=-\frac18$. La valeur demandée est $a=0{,}125$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}125}$.`,
    r`**Étape 1 — Utiliser la formule d'Euler.**
On écrit $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$, donc
$$\sin^3\theta=\frac{1}{(2i)^3}\left(e^{i\theta}-e^{-i\theta}\right)^3.$$

**Étape 2 — Développer.**
Or $(2i)^3=8i^3=-8i$ et
$$\left(e^{i\theta}-e^{-i\theta}\right)^3=e^{3i\theta}-3e^{i\theta}+3e^{-i\theta}-e^{-3i\theta}.$$
Donc
$$\sin^3\theta=\frac{1}{-8i}\left(2i\sin3\theta-6i\sin\theta\right)=\frac{3\sin\theta-\sin3\theta}{4}.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout réel $\theta$. La réponse est « vrai ».

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Linéariser $\cos^4\theta$ et $\sin^4\theta$.**
On a
$$\cos^4\theta=\frac{3+4\cos2\theta+\cos4\theta}{8},\qquad \sin^4\theta=\frac{3-4\cos2\theta+\cos4\theta}{8}.$$

**Étape 2 — Additionner.**
En ajoutant, les termes en $\cos2\theta$ s'annulent :
$$\cos^4\theta+\sin^4\theta=\frac{6+2\cos4\theta}{8}=\frac34+\frac14\cos4\theta.$$

**Étape 3 — Évaluer en $\theta=\frac{\pi}{8}$.**
On a $4\theta=\frac{\pi}{2}$, donc $\cos4\theta=0$. La somme vaut donc $\frac34=0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier la première linéarisation.**
On développe $\sin^5\theta=\frac{1}{(2i)^5}(e^{i\theta}-e^{-i\theta})^5$. Comme $(2i)^5=32i$, on obtient après regroupement
$$\sin^5\theta=\frac{10\sin\theta-5\sin3\theta+\sin5\theta}{16}.$$
La proposition A est vraie ; la proposition B a un signe faux devant $5\sin3\theta$.

**Étape 2 — Vérifier les deux suivantes.**
Le développement de $\cos^4\theta$ donne $\cos^4\theta=\frac{3+4\cos2\theta+\cos4\theta}{8}$ : la proposition C est vraie. De même, $\sin^4\theta=\frac{3-4\cos2\theta+\cos4\theta}{8}$ : la proposition D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^5\theta=\dfrac{10\sin\theta-5\sin3\theta+\sin5\theta}{16}$ », la proposition C : « $\cos^4\theta=\dfrac{3+4\cos2\theta+\cos4\theta}{8}$ » et la proposition D : « $\sin^4\theta=\dfrac{3-4\cos2\theta+\cos4\theta}{8}$ ».`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour $n=6$, on a
$$\cos^6\theta=\frac{1}{2^6}\sum_{k=0}^{6}\binom{6}{k}e^{i(6-2k)\theta}.$$
Les exposants obtenus sont $6,4,2,0,-2,-4,-6$.

**Étape 2 — Regrouper les termes symétriques.**
En associant les termes d'exposants opposés, on obtient des cosinus d'angles $6\theta$, $4\theta$, $2\theta$, plus le terme central $k=3$ qui est constant. La linéarisation s'écrit donc
$$\cos^6\theta=\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}.$$

**Étape 3 — Compter les termes.**
Il y a quatre termes distincts : le terme constant et les termes en $\cos2\theta$, $\cos4\theta$, $\cos6\theta$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Repérer le terme constant.**
Dans le développement de $\cos^6\theta$, le terme constant provient de la paire d'exposants nuls, c'est-à-dire de $k=3$ dans la somme $\sum_{k=0}^{6}\binom{6}{k}e^{i(6-2k)\theta}$.

**Étape 2 — Calculer le coefficient.**
Son coefficient vaut
$$\frac{\binom{6}{3}}{2^6}=\frac{20}{64}=\frac{5}{16}=0{,}3125.$$

**Étape 3 — Vérifier.**
La linéarisation complète est $\cos^6\theta=\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}$, dont le terme constant est bien $\frac{10}{32}=\frac{5}{16}$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}3125}$.`,
    r`**Étape 1 — Écrire la formule de linéarisation.**
Pour $n$ pair, $n=2m$, on a
$$\cos^{2m}\theta=\frac{1}{2^{2m}}\sum_{k=0}^{2m}\binom{2m}{k}e^{i(2m-2k)\theta}.$$

**Étape 2 — Isoler le terme constant.**
Le terme constant correspond à l'exposant nul, donc à $k=m$. Son coefficient vaut $\frac{\binom{2m}{m}}{2^{2m}}$, c'est-à-dire $\frac{\binom{n}{n/2}}{2^n}$.

**Étape 3 — Conclure.**
Les autres termes apparaissent par paires conjuguées et donnent des cosinus, sans terme constant supplémentaire. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser les formules de linéarisation.**
On a
$$\sin^6\theta=\frac{10-15\cos2\theta+6\cos4\theta-\cos6\theta}{32},$$
$$\cos^6\theta=\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}.$$

**Étape 2 — Additionner.**
Les termes en $\cos2\theta$ et $\cos6\theta$ s'annulent :
$$\sin^6\theta+\cos^6\theta=\frac{20+12\cos4\theta}{32}=\frac58+\frac38\cos4\theta.$$

**Étape 3 — Évaluer en $\theta=\frac{\pi}{6}$.**
On a $4\theta=\frac{2\pi}{3}$ et $\cos\frac{2\pi}{3}=-\frac12$. Donc
$$\sin^6\frac{\pi}{6}+\cos^6\frac{\pi}{6}=\frac58-\frac{3}{16}=\frac{10-3}{16}=\frac{7}{16}=0{,}4375.$$

**Étape 4 — Vérifier directement (contrôle).**
On a $\left(\frac12\right)^6+\left(\frac{\sqrt3}{2}\right)^6=\frac{1}{64}+\frac{27}{64}=\frac{28}{64}=\frac{7}{16}$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4375}$.`,
    r`**Étape 1 — Vérifier les deux premières formules.**
Pour $\cos^6\theta$, le regroupement des termes deux à deux donne
$$\cos^6\theta=\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32},$$
donc la proposition A est vraie. Pour $\sin^6\theta$, le signe $(-1)^k$ de la formule du binôme conduit à
$$\sin^6\theta=\frac{10-15\cos2\theta+6\cos4\theta-\cos6\theta}{32},$$
donc la proposition B est vraie.

**Étape 2 — Vérifier la somme.**
En additionnant les deux lignes, on obtient $\cos^6\theta+\sin^6\theta=\frac{20+12\cos4\theta}{32}=\frac58+\frac38\cos4\theta$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $\cos^6\theta-\sin^6\theta=(\cos^2\theta-\sin^2\theta)(\cos^4\theta+\cos^2\theta\sin^2\theta+\sin^4\theta)$. Or $\cos^4\theta+\cos^2\theta\sin^2\theta+\sin^4\theta=1-\cos^2\theta\sin^2\theta$, qui n'est pas constamment égal à $1$. Ainsi $\cos^6\theta-\sin^6\theta\neq\cos2\theta$ en général : la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^6\theta=\dfrac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}$ », la proposition B : « $\sin^6\theta=\dfrac{10-15\cos2\theta+6\cos4\theta-\cos6\theta}{32}$ » et la proposition C : « $\cos^6\theta+\sin^6\theta=\dfrac58+\dfrac38\cos4\theta$ ».`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $n=8$, on a
$$\cos^8\theta=\frac{1}{2^8}\sum_{k=0}^{8}\binom{8}{k}e^{i(8-2k)\theta}.$$

**Étape 2 — Regrouper les termes donnant $\cos2\theta$.**
Le terme en $\cos2\theta$ provient des exposants $2$ et $-2$, c'est-à-dire de $k=3$ et de $k=5$. Leur somme de coefficients vaut
$$\binom{8}{3}+\binom{8}{5}=56+56=112.$$
Dans la linéarisation, $\cos2\theta$ a donc pour coefficient
$$\frac{112}{2^8}=\frac{112}{256}=\frac{7}{16}.$$

**Étape 3 — Choisir la proposition.**
La proposition D donne $\frac{7}{16}$. Les propositions A, B et C correspondent à des oublis de division par $2$ ou à de mauvais binômes.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{7}{16}$ ».`,
    r`**Étape 1 — Écrire la formule générale de $\sin^8\theta$.**
On a
$$\sin^8\theta=\frac{1}{(2i)^8}\sum_{k=0}^{8}(-1)^k\binom{8}{k}e^{i(8-2k)\theta}.$$

**Étape 2 — Repérer le terme constant.**
Le terme constant correspond à l'exposant nul, donc à $k=4$. Son coefficient vaut
$$\frac{(-1)^4\binom{8}{4}}{(2i)^8}.$$
Or $(2i)^8=2^8i^8=256$ et $\binom{8}{4}=70$.

**Étape 3 — Calculer.**
Ainsi le coefficient constant vaut
$$\frac{70}{256}=\frac{35}{128}=0{,}2734375.$$

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2734375}$.`,
    r`**Étape 1 — Examiner le cas $n$ impair.**
Si $n$ est impair, les exposants $n-2k$ sont impairs et jamais nuls. Les paires conjuguées donnent alors uniquement des sinus, sans terme constant. L'affirmation est donc vraie pour $n$ impair.

**Étape 2 — Examiner le cas $n$ pair.**
Si $n$ est pair, l'indice $k=\frac n2$ donne l'exposant nul et un terme constant non nul. Par exemple,
$$\sin^2\theta=\frac{1-\cos2\theta}{2},$$
qui contient un terme constant et un cosinus.

**Étape 3 — Conclure.**
La linéarisation de $\sin^n\theta$ contient des cosinus et un terme constant lorsque $n$ est pair. L'affirmation « pour tout $n$ » est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les coefficients d'exposants extrêmes.**
Pour $\cos^8\theta$, le coefficient de $\cos8\theta$ vient de $k=0$ et $k=8$ : il vaut $\frac{1+1}{256}=\frac{1}{128}$ : la proposition A est vraie. Le coefficient de $\cos6\theta$ vient de $k=1$ et $k=7$ : il vaut $\frac{8+8}{256}=\frac{1}{16}$ : la proposition B est vraie.

**Étape 2 — Calculer le terme constant.**
Le terme constant vient de $k=4$ : il vaut $\frac{\binom{8}{4}}{256}=\frac{70}{256}=\frac{35}{128}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le coefficient de $\cos4\theta$ vient de $k=2$ et $k=6$ : il vaut $\frac{\binom{8}{2}+\binom{8}{6}}{256}=\frac{28+28}{256}=\frac{7}{32}$, et non $\frac{7}{16}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le coefficient de $\cos8\theta$ vaut $\frac{1}{128}$ », la proposition B : « le coefficient de $\cos6\theta$ vaut $\frac{1}{16}$ » et la proposition C : « le coefficient constant vaut $\frac{35}{128}$ ».`,
    r`**Étape 1 — Linéariser $\cos^2$.**
Pour tout réel $x$, on a $\cos^2 x=\frac{1+\cos2x}{2}$. Donc
$$\sum_{k=0}^{4}\cos^2\left(\frac{k\pi}{5}\right)=\sum_{k=0}^{4}\frac{1+\cos\frac{2k\pi}{5}}{2}=\frac52+\frac12\sum_{k=0}^{4}\cos\frac{2k\pi}{5}.$$

**Étape 2 — Calculer la somme des cosinus.**
Les nombres $e^{i\frac{2k\pi}{5}}$, $k=0,\ldots,4$, sont les racines cinquièmes de l'unité, de somme nulle. En regroupant les termes conjugués,
$$1+2\left(\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}\right)=0,$$
et la somme des cinq cosinus est nulle elle aussi.

**Étape 3 — Conclure.**
La somme demandée vaut donc $\frac52+0=2{,}5$. On peut vérifier que les valeurs se compensent deux à deux.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
  ],
  "exp-complexes-geometrie-p10-s2": [
    r`**Étape 1 — Écrire $z$ en forme polaire.**
Posons $z=re^{i\theta}$ avec $r>0$. Alors $z^3=r^3e^{i3\theta}$. L'équation $z^3=8i=8e^{i\frac{\pi}{2}}$ impose
$$r^3=8,\qquad 3\theta\equiv\frac{\pi}{2}\pmod{2\pi}.$$

**Étape 2 — Résoudre.**
On obtient $r=2$ et $\theta\equiv\frac{\pi}{6}+\frac{2k\pi}{3}$. Les solutions ont donc toutes pour module $2$ :
$$z_k=2e^{i\left(\frac{\pi}{6}+\frac{2k\pi}{3}\right)},\qquad k=0,1,2.$$

**Étape 3 — Choisir la proposition.**
Le module vaut $2$, ce qui correspond à la proposition B. Les valeurs $8$, $2\sqrt2$ et $4$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Utiliser la factorisation.**
Les racines $z_0,\ldots,z_3$ de $z^4+16=0$ vérifient
$$z^4+16=(z-z_0)(z-z_1)(z-z_2)(z-z_3).$$
Le coefficient de $z^3$ dans le membre de gauche est $0$.

**Étape 2 — Identifier le coefficient de $z^3$.**
En développant le produit, le coefficient de $z^3$ vaut $-(z_0+z_1+z_2+z_3)$. Donc
$$-(z_0+z_1+z_2+z_3)=0.$$

**Étape 3 — Conclure.**
La somme des racines quatrièmes de $-16$ est nulle. Géométriquement, les quatre points forment un carré centré en $O$, dont le centre est aussi l'isobarycentre.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Factoriser $z^5-1$.**
Les racines cinquièmes de l'unité sont les nombres $\omega_k=e^{i\frac{2k\pi}{5}}$, $k=0,\ldots,4$. On a
$$z^5-1=\prod_{k=0}^{4}\left(z-\omega_k\right).$$

**Étape 2 — Identifier le coefficient de $z^4$.**
Dans $z^5-1$, le coefficient de $z^4$ est nul. Dans le produit développé, ce coefficient vaut $-\sum_{k=0}^{4}\omega_k$. Ainsi
$$\sum_{k=0}^{4}\omega_k=0.$$

**Étape 3 — Conclure.**
La somme des racines cinquièmes de l'unité est bien nulle. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule du produit.**
Pour les racines $n$-ièmes de $z_0$, on a $\prod z_k=(-1)^{n+1}z_0$. Ici $n=4$ et $z_0=1$, donc
$$\prod_{k=0}^{3}z_k=(-1)^{5}\times1=-1.$$

**Étape 2 — Vérifier explicitement.**
Les racines quatrièmes de l'unité sont $1$, $-1$, $i$ et $-i$. Leur produit vaut
$$1\times(-1)\times i\times(-i)=(-1)\times1=-1.$$

**Étape 3 — Conclure.**
Le produit vaut bien $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier module et arguments.**
Si $z=re^{i\theta}$ vérifie $z^n=r_0e^{i\theta_0}$, alors $r^n=r_0$, donc $r=r_0^{1/n}$, et $n\theta\equiv\theta_0\pmod{2\pi}$. Les arguments sont donc $\frac{\theta_0+2k\pi}{n}$, $k=0,\ldots,n-1$ : les propositions A et B sont vraies.

**Étape 2 — Reconnaître le polygone.**
Les images des racines sont toutes sur le cercle de centre $O$ et de rayon $r_0^{1/n}$. Deux points consécutifs correspondent à des arguments différant de $\frac{2\pi}{n}$ : les côtés et les angles au centre sont égaux. Elles forment un polygone régulier à $n$ sommets centré en $O$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $z^n-z_0=\prod_{k=0}^{n-1}(z-z_k)$ et que le coefficient de $z^{n-1}$ est nul, la somme des racines vaut $0$, et non $n$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les racines $n$-ièmes de $z_0$ ont toutes pour module $r_0^{1/n}$ », la proposition B : « leurs arguments sont les $\frac{\theta_0+2k\pi}{n}$ pour $k=0,\ldots,n-1$ » et la proposition C : « leurs images sont les sommets d'un polygone régulier centré en $O$ ».`,
    r`**Étape 1 — Factoriser $z^3-1$.**
L'équation $z^3=1$ équivaut à $z^3-1=0$. Or
$$z^3-1=(z-1)(z^2+z+1).$$
Ainsi $z=1$ est solution, et les autres solutions vérifient $z^2+z+1=0$.

**Étape 2 — Résoudre $z^2+z+1=0$.**
Son discriminant vaut $\Delta=1-4=-3<0$, donc
$$z=\frac{-1\pm i\sqrt3}{2}=e^{\pm i\frac{2\pi}{3}}.$$
Les solutions sont donc $1$, $e^{i\frac{2\pi}{3}}$ et $e^{i\frac{4\pi}{3}}$.

**Étape 3 — Choisir la proposition.**
La proposition A correspond exactement à cet ensemble. Les propositions B, C et D contiennent $e^{i\frac{\pi}{3}}$ ou $e^{i\frac{5\pi}{3}}$, qui ne sont pas racines cubiques de l'unité : par exemple $(e^{i\frac{\pi}{3}})^3=-1\neq1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{1\,;\,e^{i\frac{2\pi}{3}}\,;\,e^{i\frac{4\pi}{3}}\right\}$ ».`,
    r`**Étape 1 — Écrire $z$ en forme polaire.**
Posons $z=re^{i\theta}$ avec $r>0$. L'équation $z^3=-8=8e^{i\pi}$ donne
$$r^3=8,\qquad 3\theta\equiv\pi\pmod{2\pi}.$$
Donc $r=2$ et $\theta\equiv\frac{\pi}{3}+\frac{2k\pi}{3}$.

**Étape 2 — Trouver la racine réelle.**
Les trois arguments sont $\frac{\pi}{3}$, $\pi$ et $\frac{5\pi}{3}$. Seul $\theta=\pi$ donne un nombre réel :
$$z=2e^{i\pi}=-2.$$

**Étape 3 — Vérifier.**
On a bien $(-2)^3=-8$. Les deux autres racines sont $1+i\sqrt3$ et $1-i\sqrt3$, non réelles.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Déterminer module et arguments.**
Les racines $n$-ièmes de l'unité sont les nombres $\omega_k=e^{i\frac{2k\pi}{n}}$, $k=0,\ldots,n-1$. Chacune a pour module $1$, donc son image appartient au cercle unité.

**Étape 2 — Étudier les écarts d'angles.**
Deux racines consécutives ont des arguments différant de $\frac{2\pi}{n}$. Leurs images sont donc régulièrement réparties sur le cercle unité : les distances entre points consécutifs sont égales, ainsi que les angles au centre.

**Étape 3 — Conclure.**
Les points forment un polygone régulier à $n$ sommets inscrit dans le cercle unité. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule du produit.**
Pour les racines $n$-ièmes de $z_0$, on a $\prod_{k=0}^{n-1}z_k=(-1)^{n+1}z_0$. Ici $n=5$ et $z_0=1$, donc
$$\prod_{k=0}^{4}\omega_k=(-1)^{6}\times1=1.$$

**Étape 2 — Vérifier par les arguments.**
Les racines sont $\omega_k=e^{i\frac{2k\pi}{5}}$. Leur produit vaut
$$\prod_{k=0}^{4}e^{i\frac{2k\pi}{5}}=e^{i\frac{2\pi}{5}\sum_{k=0}^{4}k}=e^{i\frac{2\pi}{5}\times10}=e^{i4\pi}=1.$$

**Étape 3 — Conclure.**
Le produit vaut bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la somme.**
Les $\omega_k$ sont les racines de $z^5-1=0$. Comme $z^5-1=\prod_{k=0}^{4}(z-\omega_k)$ et que le coefficient de $z^4$ est nul, la somme des racines est nulle : la proposition A est vraie.

**Étape 2 — Vérifier le produit et le cercle.**
Le produit vaut $(-1)^{5+1}\times1=1$ : la proposition B est vraie. Chaque $\omega_k$ a pour module $1$, donc les cinq points sont sur le cercle unité : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $\omega_k=-1$, alors $\omega_k^5=(-1)^5=-1\neq1$, donc $-1$ n'est pas une racine cinquième de l'unité. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{4}\omega_k=0$ », la proposition B : « $\prod_{k=0}^{4}\omega_k=1$ » et la proposition C : « les points d'affixes $\omega_k$ sont sur le cercle unité ».`,
    r`**Étape 1 — Utiliser la factorisation.**
Les solutions de $z^3=8$ sont les racines de $z^3-8=0$. On peut écrire
$$z^3-8=(z-z_0)(z-z_1)(z-z_2).$$
Le coefficient de $z^2$ dans $z^3-8$ est nul.

**Étape 2 — Identifier la somme.**
En développant le produit, le coefficient de $z^2$ vaut $-(z_0+z_1+z_2)$. Donc
$$z_0+z_1+z_2=0.$$

**Étape 3 — Choisir la proposition.**
La somme vaut $0$, ce qui correspond à la proposition C. Les valeurs $8$, $-8$ et $3$ sont fausses. On peut aussi vérifier avec les racines $2$, $-1+i\sqrt3$ et $-1-i\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Identifier $n$ et $z_0$.**
L'équation $z^5=-32$ est de la forme $z^n=z_0$ avec $n=5$ et $z_0=-32$.

**Étape 2 — Appliquer la formule du produit.**
Le produit des racines $n$-ièmes de $z_0$ vaut
$$\prod_{k=0}^{n-1}z_k=(-1)^{n+1}z_0.$$
Ici $n=5$, donc $(-1)^{6}=1$ et
$$\prod_{k=0}^{4}z_k=1\times(-32)=-32.$$

**Étape 3 — Vérifier.**
La racine réelle est $-2$ ; les quatre autres sont deux paires de conjugués $2e^{\pm i\frac{\pi}{5}}$ et $2e^{\pm i\frac{3\pi}{5}}$. Le produit des quatre nombres conjugués vaut $(2^2)^2=16$, et $16\times(-2)=-32$.

> **Conclusion.** La valeur cherchée est $\boxed{-32}$.`,
    r`**Étape 1 — Écrire la factorisation.**
Soient $z_0,\ldots,z_{n-1}$ les racines $n$-ièmes de $z_0$. Alors
$$z^n-z_0=\prod_{k=0}^{n-1}(z-z_k).$$

**Étape 2 — Identifier le coefficient de $z^{n-1}$.**
Dans $z^n-z_0$, le coefficient de $z^{n-1}$ est nul. Dans le produit développé, ce coefficient vaut $-\sum_{k=0}^{n-1}z_k$. On en déduit
$$\sum_{k=0}^{n-1}z_k=0.$$

**Étape 3 — Conclure.**
Cette somme est nulle pour tout $n\geq2$ et tout $z_0\neq0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Observer la permutation des indices.**
Les nombres $\omega_k=e^{i\frac{2k\pi}{5}}$, $k=0,\ldots,4$, sont les racines cinquièmes de l'unité. Alors
$$\omega_k^2=e^{i\frac{4k\pi}{5}}=e^{i\frac{2(2k)\pi}{5}}.$$

**Étape 2 — Reconnaître les mêmes racines.**
Comme $2$ est premier avec $5$, la multiplication par $2$ permute les classes modulo $5$. Les nombres $\omega_k^2$ pour $k=0,\ldots,4$ sont donc exactement les cinq racines cinquièmes de l'unité, dans un autre ordre.

**Étape 3 — Conclure.**
Leur somme est donc égale à la somme des racines cinquièmes de l'unité, qui vaut $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les formules de somme et de produit.**
La factorisation $z^n-z_0=\prod_{k=0}^{n-1}(z-z_k)$ donne en identifiant le coefficient de $z^{n-1}$ et le terme constant :
$$\sum_{k=0}^{n-1}z_k=0,\qquad (-1)^n\prod_{k=0}^{n-1}z_k=-z_0.$$
Donc $\prod z_k=(-1)^{n+1}z_0$ : la proposition A est vraie. Pour $z_0=1$, cela donne $(-1)^{n+1}=(-1)^{n-1}$ : la proposition B est vraie. La somme nulle est la proposition C, vraie.

**Étape 2 — Réfuter la proposition D.**
Pour $n=2$ et $z_0=1$, les racines sont $1$ et $-1$, de produit $-1$, et non $1$. La proposition D est donc fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\prod_{k=0}^{n-1}z_k=(-1)^{n+1}z_0$ », la proposition B : « si $z_0=1$, alors $\prod_{k=0}^{n-1}z_k=(-1)^{n-1}$ » et la proposition C : « $\sum_{k=0}^{n-1}z_k=0$ ».`,
    r`**Étape 1 — Déterminer les racines.**
On a $-4=4e^{i\pi}$. Les racines quatrièmes de $-4$ ont pour module $4^{1/4}=\sqrt2$ et pour arguments
$$\frac{\pi+2k\pi}{4}=\frac{\pi}{4}+\frac{k\pi}{2},\qquad k=0,1,2,3.$$
Ce sont donc $\sqrt2e^{i\frac{\pi}{4}}=1+i$, $\sqrt2e^{i\frac{3\pi}{4}}=-1+i$, $\sqrt2e^{i\frac{5\pi}{4}}=-1-i$ et $\sqrt2e^{i\frac{7\pi}{4}}=1-i$.

**Étape 2 — Calculer le côté.**
Les points sont les sommets du carré de sommets $(\pm1,\pm1)$. Le côté mesure $2$, par exemple la distance entre $1+i$ et $-1+i$ vaut $\lvert(1+i)-(-1+i)\rvert=2$.

**Étape 3 — Calculer l'aire.**
L'aire du carré vaut $2^2=4$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Déterminer le rayon du cercle.**
L'équation $z^6=64$ a pour solutions les racines sixièmes de $64$. Leur module vaut $64^{1/6}=2$. Les six points sont donc sur le cercle de centre $O$ et de rayon $2$.

**Étape 2 — Calculer le côté de l'hexagone.**
Les six points sont régulièrement répartis sur ce cercle : ils forment un hexagone régulier. Dans un hexagone régulier inscrit dans un cercle de rayon $R$, le côté a pour longueur $R$. Ici le côté vaut donc $2$.

**Étape 3 — Calculer le périmètre.**
L'hexagone a six côtés de longueur $2$, donc son périmètre vaut
$$6\times2=12.$$

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Utiliser la formule du produit.**
Pour les racines $n$-ièmes de l'unité, le produit vaut
$$\prod_{k=0}^{n-1}e^{i\frac{2k\pi}{n}}=(-1)^{n-1}.$$

**Étape 2 — Comparer avec l'affirmation.**
L'affirmation propose $(-1)^n$. Or $(-1)^n=(-1)^{n-1}\times(-1)$, donc les deux valeurs sont opposées. Par exemple pour $n=2$, les racines sont $1$ et $-1$, de produit $-1=(-1)^{2-1}$, tandis que $(-1)^2=1$.

**Étape 3 — Conclure.**
Le produit vaut $(-1)^{n-1}$ et non $(-1)^n$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la somme et le produit.**
Pour $z^4-16i=0$, le coefficient de $z^3$ est nul, donc la somme des quatre racines vaut $0$ : la proposition A est vraie. Le produit des racines vaut $(-1)^{4+1}\times16i=-16i$ : la proposition B est vraie.

**Étape 2 — Décrire le carré.**
On a $\lvert16i\rvert=16$, donc chaque racine a pour module $16^{1/4}=2$. Leurs arguments sont $\frac{\pi}{8}+\frac{k\pi}{2}$. Les quatre points sont sur le cercle de centre $O$ et de rayon $2$, régulièrement espacés de $\frac{\pi}{2}$ : ce sont les sommets d'un carré centré en $O$ de rayon $2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $z=2e^{i\frac{\pi}{4}}$, alors $z^4=16e^{i\pi}=-16\neq16i$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $z_0+z_1+z_2+z_3=0$ », la proposition B : « $z_0z_1z_2z_3=-16i$ » et la proposition C : « les quatre points sont les sommets d'un carré de centre $O$ et de rayon $2$ ».`,
    r`**Étape 1 — Factoriser $z^7-1$.**
Les racines septièmes de l'unité sont $1,\omega_1,\ldots,\omega_6$. Donc
$$z^7-1=(z-1)\prod_{k=1}^{6}(z-\omega_k).$$

**Étape 2 — Dériver et évaluer en $1$.**
En dérivant, on obtient
$$7z^6=\prod_{k=1}^{6}(z-\omega_k)+(z-1)\cdot\frac{d}{dz}\prod_{k=1}^{6}(z-\omega_k).$$
Pour $z=1$, le second terme s'annule et il reste
$$7=\prod_{k=1}^{6}(1-\omega_k).$$

**Étape 3 — Conclure.**
Le produit demandé vaut donc $7$. On peut aussi voir que $\frac{z^7-1}{z-1}=1+z+\cdots+z^6$ prend la valeur $7$ en $z=1$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "exp-complexes-geometrie-p10-s3": [
    r`**Étape 1 — Poser $\omega$ et $t$.**
Posons $\omega=e^{i\frac{2\pi}{5}}$ et $t=\omega+\omega^{-1}=2\cos\frac{2\pi}{5}$. Comme $\omega^5=1$ et $\omega\neq1$,
$$1+\omega+\omega^2+\omega^3+\omega^4=0.$$

**Étape 2 — Diviser par $\omega^2$.**
En divisant l'égalité par $\omega^2\neq0$, on obtient
$$\omega^2+\omega+1+\omega^{-1}+\omega^{-2}=0.$$
Or $\omega^2+\omega^{-2}=(\omega+\omega^{-1})^2-2=t^2-2$. Donc $t^2-2+t+1=0$, soit $t^2+t-1=0$.

**Étape 3 — Résoudre et choisir la racine.**
Les solutions sont $t=\frac{-1\pm\sqrt5}{2}$. Comme $t=2\cos\frac{2\pi}{5}>0$, on garde $t=\frac{\sqrt5-1}{2}$, donc
$$\cos\frac{2\pi}{5}=\frac{t}{2}=\frac{\sqrt5-1}{4}.$$
La proposition B est correcte ; les autres propositions ont un signe ou un dénominateur faux.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\sqrt5-1}{4}$ ».`,
    r`**Étape 1 — Utiliser l'équation de $t$.**
L'énoncé donne $t^2+t-1=0$ pour $t=2\cos\frac{2\pi}{5}$. En ajoutant $1$ aux deux membres,
$$t^2+t=1.$$

**Étape 2 — Conclure.**
La valeur demandée est donc $1$. On peut vérifier avec $t=\frac{\sqrt5-1}{2}$ : on a
$$t^2=\frac{6-2\sqrt5}{4}=\frac{3-\sqrt5}{2},$$
puis
$$t^2+t=\frac{3-\sqrt5}{2}+\frac{\sqrt5-1}{2}=\frac{2}{2}=1.$$
Le résultat est bien cohérent avec l'équation $t^2+t-1=0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Comparer les arguments.**
On a $0<\frac{2\pi}{5}<\frac{\pi}{2}$, donc $\cos\frac{2\pi}{5}>0$. En revanche, $\frac{\pi}{2}<\frac{4\pi}{5}<\pi$, donc $\cos\frac{4\pi}{5}<0$.

**Étape 2 — Conclure.**
Un nombre strictement positif est strictement supérieur à un nombre strictement négatif, donc $\cos\frac{2\pi}{5}>\cos\frac{4\pi}{5}$.

**Étape 3 — Vérifier avec les valeurs exactes.**
On a $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}\approx0{,}309$ et $\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}\approx-0{,}809$. L'inégalité est bien vérifiée.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Élever $e^{i\frac{2\pi}{5}}$ à la puissance $5$.**
On a $\omega^5=\left(e^{i\frac{2\pi}{5}}\right)^5=e^{i\frac{2\pi}{5}\times5}=e^{i2\pi}$.

**Étape 2 — Calculer.**
Or $e^{i2\pi}=\cos(2\pi)+i\sin(2\pi)=1+0i=1$. On peut aussi écrire $\omega^5=\left(e^{i\frac{2\pi}{5}}\right)^5=e^{i2\pi}$ et conclure directement.

**Étape 3 — Conclure et vérifier.**
$\omega$ est donc bien une racine cinquième de l'unité : son image est le premier sommet du pentagone régulier inscrit dans le cercle unité, à l'angle $\frac{2\pi}{5}$. La valeur demandée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les deux premières affirmations.**
On a $\omega^5=e^{i2\pi}=1$ : la proposition A est vraie. Comme $\omega\neq1$ et $\omega^5=1$, on a
$$1+\omega+\omega^2+\omega^3+\omega^4=\frac{\omega^5-1}{\omega-1}=0 :$$
la proposition B est vraie.

**Étape 2 — Vérifier $t$.**
On a $\omega^{-1}=\overline{\omega}$, donc
$$t=\omega+\omega^{-1}=\omega+\overline{\omega}=2\operatorname{Re}(\omega)=2\cos\frac{2\pi}{5}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La partie imaginaire de $\omega+\overline{\omega}$ est nulle, donc $t$ est réel et ne peut pas être égal à $2i\sin\frac{2\pi}{5}$, qui est imaginaire pur non nul. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\omega^5=1$ », la proposition B : « $1+\omega+\omega^2+\omega^3+\omega^4=0$ » et la proposition C : « $t=2\cos\frac{2\pi}{5}$ ».`,
    r`**Étape 1 — Exprimer $\cos\frac{2\pi}{5}$ à l'aide de $t$.**
On a $t=2\cos\frac{2\pi}{5}$, donc $\cos\frac{2\pi}{5}=\frac{t}{2}$. L'équation $t^2+t-1=0$ a pour racines $\frac{-1\pm\sqrt5}{2}$, et $t>0$ impose
$$t=\frac{\sqrt5-1}{2}.$$

**Étape 2 — En déduire $2\cos\frac{2\pi}{5}$.**
Par définition de $t$,
$$2\cos\frac{2\pi}{5}=t=\frac{\sqrt5-1}{2}.$$

**Étape 3 — Choisir la proposition.**
La proposition A correspond à cette valeur. La proposition B est la valeur de $2\cos\frac{\pi}{5}$, la proposition C oublie la division par $2$ et la proposition D est négative.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\sqrt5-1}{2}$ ».`,
    r`**Étape 1 — Utiliser les valeurs exactes.**
On a
$$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4},\qquad \cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}.$$
Donc
$$\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=\frac{\sqrt5-1}{4}-\frac{\sqrt5+1}{4}=\frac{\sqrt5-1-\sqrt5-1}{4}.$$

**Étape 2 — Simplifier.**
Le numérateur vaut $-2$, donc la somme vaut $-\frac24=-\frac12=-0{,}5$.

**Étape 3 — Vérifier par une autre méthode.**
On peut aussi écrire $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$ et utiliser les valeurs exactes $\cos\frac{\pi}{5}=\frac{\sqrt5+1}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$. On retrouve
$$\cos\frac{2\pi}{5}-\cos\frac{\pi}{5}=\frac{\sqrt5-1}{4}-\frac{\sqrt5+1}{4}=-\frac12.$$

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Utiliser l'angle supplémentaire.**
On a $\frac{4\pi}{5}=\pi-\frac{\pi}{5}$. Pour tout réel $x$, $\cos(\pi-x)=-\cos x$. En prenant $x=\frac{\pi}{5}$,
$$\cos\frac{4\pi}{5}=\cos\left(\pi-\frac{\pi}{5}\right)=-\cos\frac{\pi}{5}.$$

**Étape 2 — Conclure.**
L'égalité annoncée est donc vraie. On peut vérifier avec les valeurs exactes : $\cos\frac{\pi}{5}=\frac{\sqrt5+1}{4}$ et $\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Remplacer par les valeurs exactes.**
On a $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ et $\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}$. Donc
$$\cos\frac{2\pi}{5}\cos\frac{4\pi}{5}=\frac{\sqrt5-1}{4}\times\left(-\frac{\sqrt5+1}{4}\right).$$

**Étape 2 — Développer le produit.**
Le produit au numérateur vaut $(\sqrt5-1)(\sqrt5+1)=5-1=4$, avec un signe moins. Ainsi
$$\cos\frac{2\pi}{5}\cos\frac{4\pi}{5}=-\frac{4}{16}=-\frac14=-0{,}25.$$

**Étape 3 — Vérifier par $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$.**
On a $\cos\frac{2\pi}{5}\cos\frac{\pi}{5}=\frac14$ (identité du pentagone), donc le produit avec $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$ vaut bien $-\frac14$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}25}$.`,
    r`**Étape 1 — Vérifier les trois premières égalités.**
Le cours donne $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ et $\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}$ : les propositions A et B sont vraies. De plus $\cos\frac{\pi}{5}=\cos\left(\pi-\frac{4\pi}{5}\right)=-\cos\frac{4\pi}{5}=\frac{\sqrt5+1}{4}$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
En additionnant les valeurs exactes,
$$\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=\frac{\sqrt5-1}{4}-\frac{\sqrt5+1}{4}=-\frac12,$$
et non $\frac12$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{2\pi}{5}=\dfrac{\sqrt5-1}{4}$ », la proposition B : « $\cos\frac{4\pi}{5}=-\dfrac{\sqrt5+1}{4}$ » et la proposition C : « $\cos\frac{\pi}{5}=\dfrac{\sqrt5+1}{4}$ ».`,
    r`**Étape 1 — Diviser la somme des puissances de $\omega$.**
Avec $\omega=e^{i\frac{2\pi}{5}}$, on a $1+\omega+\omega^2+\omega^3+\omega^4=0$. En divisant par $\omega^2$,
$$\omega^2+\omega+1+\omega^{-1}+\omega^{-2}=0.$$

**Étape 2 — Exprimer avec $t$.**
Comme $t=\omega+\omega^{-1}$, on a $\omega^2+\omega^{-2}=t^2-2$. L'égalité devient
$$(t^2-2)+t+1=0,$$
soit $t^2+t-1=0$.

**Étape 3 — Choisir la proposition.**
L'équation vérifiée par $t$ est $t^2+t-1=0$, ce qui correspond à la proposition C. Les autres équations ont un signe faux.

> **Conclusion.** La bonne réponse est la proposition C : « $t^2+t-1=0$ ».`,
    r`**Étape 1 — Utiliser l'équation de $t$.**
On sait que $t^2+t-1=0$, donc $t^2+t=1$. On développe
$$\left(t+\frac12\right)^2=t^2+t+\frac14.$$

**Étape 2 — Remplacer.**
Ainsi
$$\left(t+\frac12\right)^2=1+\frac14=\frac54=1{,}25.$$

**Étape 3 — Vérifier.**
Avec $t=\frac{\sqrt5-1}{2}$, on a $t+\frac12=\frac{\sqrt5}{2}$, dont le carré vaut $\frac54$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}25}$.`,
    r`**Étape 1 — Établir l'équation.**
En divisant $1+\omega+\omega^2+\omega^3+\omega^4=0$ par $\omega^2$ et en posant $t=\omega+\omega^{-1}=2\cos\frac{2\pi}{5}$, on obtient
$$t^2+t-1=0.$$

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=1+4=5$, donc
$$t=\frac{-1-\sqrt5}{2}\quad\text{ou}\quad t=\frac{-1+\sqrt5}{2}.$$
Comme $\frac{2\pi}{5}\in\left]0,\frac{\pi}{2}\right[$, on a $\cos\frac{2\pi}{5}>0$, donc $t>0$.

**Étape 3 — Conclure.**
La racine positive est $\frac{\sqrt5-1}{2}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Poser $a$ et $b$.**
Posons $a=\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ et $b=\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}$. Alors
$$a+b=-\frac12,\qquad ab=-\frac14.$$

**Étape 2 — Calculer $a^2+b^2$.**
On utilise $a^2+b^2=(a+b)^2-2ab$ :
$$a^2+b^2=\left(-\frac12\right)^2-2\times\left(-\frac14\right)=\frac14+\frac12=\frac34=0{,}75.$$

**Étape 3 — Vérifier directement.**
On peut aussi calculer $a^2=\frac{3-\sqrt5}{8}$ et $b^2=\frac{3+\sqrt5}{8}$ ; leur somme vaut $\frac68=\frac34$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier l'équation et la valeur de $t$.**
Le cours établit $t^2+t-1=0$ et $t=\frac{\sqrt5-1}{2}$, car $t>0$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier la définition de $t$.**
On a $t=\omega+\omega^{-1}=\omega+\overline{\omega}=2\cos\frac{2\pi}{5}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $t=2\cos\frac{2\pi}{5}\approx0{,}618$, tandis que $2\cos\frac{\pi}{5}\approx1{,}618$. Donc $t\neq2\cos\frac{\pi}{5}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $t^2+t-1=0$ », la proposition B : « $t=\dfrac{\sqrt5-1}{2}$ » et la proposition C : « $t=2\cos\frac{2\pi}{5}$ ».`,
    r`**Étape 1 — Utiliser l'angle associé.**
On a $\frac{4\pi}{5}=\pi-\frac{\pi}{5}$, donc
$$\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}.$$
Or $\cos\frac{\pi}{5}=\frac{\sqrt5+1}{4}$.

**Étape 2 — Calculer.**
Ainsi
$$\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}.$$

**Étape 3 — Choisir la proposition.**
La proposition D donne $-\frac{\sqrt5+1}{4}$. La proposition A est $\cos\frac{2\pi}{5}$, la proposition B est $\cos\frac{\pi}{5}$ et la proposition C est $-\cos\frac{2\pi}{5}$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{\sqrt5+1}{4}$ ».`,
    r`**Étape 1 — Poser $a$ et $b$.**
Posons $a=\cos\frac{2\pi}{5}$ et $b=\cos\frac{4\pi}{5}$. D'après le cours,
$$a+b=-\frac12,\qquad ab=-\frac14.$$

**Étape 2 — Utiliser l'identité des cubes.**
On a
$$a^3+b^3=(a+b)^3-3ab(a+b).$$
En remplaçant,
$$a^3+b^3=\left(-\frac12\right)^3-3\times\left(-\frac14\right)\times\left(-\frac12\right)=-\frac18-\frac38=-\frac12.$$

**Étape 3 — Conclure.**
La somme des cubes vaut $-\frac12=-0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Rappeler les coordonnées des sommets.**
Les racines cinquièmes de l'unité sont les affixes des sommets d'un pentagone régulier inscrit dans le cercle unité. On a
$$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}.$$

**Étape 2 — Exprimer la constructibilité.**
Cette valeur s'obtient à partir de $\sqrt5$ par les quatre opérations et l'extraction de racines carrées : le point de coordonnée $\frac{\sqrt5-1}{4}$ est constructible à la règle et au compas à partir de $O$ et $I$.

**Étape 3 — Conclure.**
En reportant l'angle $\frac{2\pi}{5}$ sur le cercle unité, on construit tous les sommets du pentagone régulier. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
On a $\cos\frac{\pi}{5}=\frac{\sqrt5+1}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$, donc
$$\cos\frac{\pi}{5}-\cos\frac{2\pi}{5}=\frac{\sqrt5+1-\sqrt5+1}{4}=\frac12 :$$
la proposition A est vraie. De même,
$$\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\frac{(\sqrt5+1)(\sqrt5-1)}{16}=\frac{4}{16}=\frac14 :$$
la proposition B est vraie.

**Étape 2 — Vérifier la troisième égalité.**
On a $\cos\frac{4\pi}{5}=-\frac{\sqrt5+1}{4}$, donc
$$\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=\frac{\sqrt5-1-\sqrt5-1}{4}=-\frac12 :$$
la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
En additionnant les trois valeurs,
$$\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=\frac{\sqrt5+1+\sqrt5-1-\sqrt5-1}{4}=\frac{\sqrt5-1}{4}\neq0.$$
La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{\pi}{5}-\cos\frac{2\pi}{5}=\dfrac12$ », la proposition B : « $\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\dfrac14$ » et la proposition C : « $\cos\frac{2\pi}{5}+\cos\frac{4\pi}{5}=-\dfrac12$ ».`,
    r`**Étape 1 — Regrouper les cosinus supplémentaires.**
On a $\cos\frac{4\pi}{5}=\cos\left(\pi-\frac{\pi}{5}\right)=-\cos\frac{\pi}{5}$ et $\cos\frac{3\pi}{5}=\cos\left(\pi-\frac{2\pi}{5}\right)=-\cos\frac{2\pi}{5}$. Donc
$$\prod_{k=1}^{4}\cos\frac{k\pi}{5}=\cos\frac{\pi}{5}\cos\frac{2\pi}{5}\cos\frac{3\pi}{5}\cos\frac{4\pi}{5}.$$

**Étape 2 — Simplifier les signes.**
En remplaçant $\cos\frac{3\pi}{5}$ et $\cos\frac{4\pi}{5}$,
$$\prod_{k=1}^{4}\cos\frac{k\pi}{5}=\cos^2\frac{\pi}{5}\cos^2\frac{2\pi}{5}=\left(\cos\frac{\pi}{5}\cos\frac{2\pi}{5}\right)^2.$$

**Étape 3 — Calculer.**
Or $\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\frac14$. Le produit vaut donc
$$\left(\frac14\right)^2=\frac{1}{16}=0{,}0625.$$

> **Conclusion.** La valeur cherchée est $\boxed{0{,}0625}$.`,
  ],
  "exp-complexes-geometrie-p10-s6": [
    r`**Étape 1 — Utiliser la définition.**
Pour tout réel $\theta$, on a
$$T_2(\cos\theta)=\cos(2\theta)=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1.$$
En posant $X=\cos\theta$, on obtient $T_2(X)=2X^2-1$.

**Étape 2 — Choisir la proposition.**
La proposition B donne exactement $2X^2-1$. La proposition A a un signe faux, la proposition C oublie le facteur $2$ et la proposition D donne un coefficient $4$ incorrect.

> **Conclusion.** La bonne réponse est la proposition B : « $2X^2-1$ ».`,
    r`**Étape 1 — Reconnaître un cosinus connu.**
On a $\frac12=\cos\frac{\pi}{3}$. Comme $T_3(\cos\theta)=\cos(3\theta)$, on obtient
$$T_3\left(\frac12\right)=\cos\left(3\times\frac{\pi}{3}\right)=\cos\pi=-1.$$

**Étape 2 — Vérifier avec l'expression polynomiale.**
On sait que $T_3(X)=4X^3-3X$. Pour $X=\frac12$,
$$T_3\left(\frac12\right)=4\times\frac18-3\times\frac12=\frac12-\frac32=-1.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire $T_3$ explicitement.**
De la formule $\cos(3\theta)=4\cos^3\theta-3\cos\theta$, on tire
$$T_3(X)=4X^3-3X.$$

**Étape 2 — Calculer $T_3(-X)$.**
En remplaçant $X$ par $-X$,
$$T_3(-X)=4(-X)^3-3(-X)=-4X^3+3X=-\left(4X^3-3X\right)=-T_3(X).$$

**Étape 3 — Conclure.**
L'égalité $T_3(-X)=-T_3(X)$ est vraie pour tout réel $X$ : le polynôme $T_3$ est impair. La réponse est « vrai ».

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer $\cos(3\theta)$.**
On utilise la formule $\cos(3\theta)=4\cos^3\theta-3\cos\theta$. En posant $X=\cos\theta$, on obtient
$$T_3(X)=4X^3-3X.$$

**Étape 2 — Lire le coefficient.**
Le terme de degré $3$ est $4X^3$, donc son coefficient vaut $4$. Les autres termes sont de degré $1$ ou nuls.

**Étape 3 — Vérifier par la récurrence.**
On peut aussi calculer $T_3=2XT_2-T_1=2X(2X^2-1)-X=4X^3-3X$, ce qui confirme le coefficient $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
Pour $n=0$, $T_0(\cos\theta)=\cos 0=1$, donc $T_0(X)=1$ : la proposition A est vraie. Pour $n=1$, $T_1(\cos\theta)=\cos\theta$, donc $T_1(X)=X$ : la proposition B est vraie.

**Étape 2 — Vérifier les deux dernières.**
On a $T_2(\cos\theta)=\cos2\theta=2\cos^2\theta-1$, donc $T_2(X)=2X^2-1$ et non $2X^2+1$ : la proposition C est fausse. Enfin $T_3(\cos\theta)=\cos3\theta=4\cos^3\theta-3\cos\theta$, donc $T_3(X)=4X^3-3X$ : la proposition D est vraie.

**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T_0(X)=1$ », la proposition B : « $T_1(X)=X$ » et la proposition D : « $T_3(X)=4X^3-3X$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
La relation $T_{n+1}(X)=2XT_n(X)-T_{n-1}(X)$ donne, pour $n=3$,
$$T_4(X)=2XT_3(X)-T_2(X).$$

**Étape 2 — Remplacer $T_3$ et $T_2$.**
On sait que $T_3(X)=4X^3-3X$ et $T_2(X)=2X^2-1$. Donc
$$T_4(X)=2X(4X^3-3X)-(2X^2-1)=8X^4-6X^2-2X^2+1.$$
Ainsi $T_4(X)=8X^4-8X^2+1$.

**Étape 3 — Choisir la proposition.**
La proposition A correspond exactement à ce résultat. La proposition B a un signe faux devant $8X^2$, la proposition C a des coefficients faux et la proposition D a un terme constant faux.

> **Conclusion.** La bonne réponse est la proposition A : « $8X^4-8X^2+1$ ».`,
    r`**Étape 1 — Utiliser l'expression de $T_4$.**
On a $T_4(X)=8X^4-8X^2+1$. Pour $X=\frac12$,
$$T_4\left(\frac12\right)=8\times\left(\frac12\right)^4-8\times\left(\frac12\right)^2+1.$$

**Étape 2 — Calculer.**
Comme $\left(\frac12\right)^4=\frac1{16}$ et $\left(\frac12\right)^2=\frac14$,
$$T_4\left(\frac12\right)=\frac8{16}-\frac84+1=\frac12-2+1=-\frac12=-0{,}5.$$

**Étape 3 — Vérifier par le cosinus.**
On a $\frac12=\cos\frac{\pi}{3}$, donc $T_4\left(\frac12\right)=\cos\frac{4\pi}{3}=-\frac12$, ce qui confirme le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Évaluer $T_4$ en $0$.**
L'expression $T_4(X)=8X^4-8X^2+1$ donne, pour $X=0$,
$$T_4(0)=8\times0^4-8\times0^2+1=1.$$

**Étape 2 — Vérifier par la définition trigonométrique.**
On peut écrire $0=\cos\frac{\pi}{2}$. Alors
$$T_4\left(\cos\frac{\pi}{2}\right)=\cos\left(4\times\frac{\pi}{2}\right)=\cos(2\pi)=1.$$
Les deux calculs concordent : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $T_5$ par récurrence.**
On a $T_5(X)=2XT_4(X)-T_3(X)$. En utilisant $T_4(X)=8X^4-8X^2+1$ et $T_3(X)=4X^3-3X$,
$$T_5(X)=2X(8X^4-8X^2+1)-(4X^3-3X).$$

**Étape 2 — Développer et réduire.**
On obtient
$$T_5(X)=16X^5-16X^3+2X-4X^3+3X=16X^5-20X^3+5X.$$
Le terme de plus haut degré est $16X^5$.

**Étape 3 — Conclure.**
Le coefficient de $X^5$ dans $T_5(X)$ vaut donc $16$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Vérifier les valeurs en $1$ et en $-1$.**
Pour $X=1$, on écrit $1=\cos0$, donc $T_n(1)=\cos(n\times0)=1$ : la proposition A est vraie. Pour $X=-1$, on écrit $-1=\cos\pi$, donc
$$T_n(-1)=\cos(n\pi)=(-1)^n :$$
la proposition B est vraie.

**Étape 2 — Vérifier la parité.**
En posant $X=\cos\theta$, on a $-X=\cos(\pi-\theta)$, donc
$$T_n(-X)=\cos\bigl(n(\pi-\theta)\bigr)=\cos(n\pi-n\theta)=(-1)^n\cos(n\theta)=(-1)^nT_n(X).$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $n=1$, on a $T_1(0)=0\neq1$. La proposition D est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T_n(1)=1$ pour tout $n\in\mathbb{N}$ », la proposition B : « $T_n(-1)=(-1)^n$ pour tout $n\in\mathbb{N}$ » et la proposition C : « $T_n(-X)=(-1)^nT_n(X)$ pour tout réel $X$ ».`,
    r`**Étape 1 — Calculer $T_4-T_2$.**
On a $T_4(X)=8X^4-8X^2+1$ et $T_2(X)=2X^2-1$. Donc
$$T_4(X)-T_2(X)=8X^4-8X^2+1-2X^2+1=8X^4-10X^2+2.$$

**Étape 2 — Factoriser.**
On met $2$ en facteur :
$$T_4(X)-T_2(X)=2\left(4X^4-5X^2+1\right).$$
En posant $Y=X^2$, le trinôme $4Y^2-5Y+1$ a pour racines $1$ et $\frac14$, donc
$$4Y^2-5Y+1=(Y-1)(4Y-1).$$
Ainsi $T_4(X)-T_2(X)=2(X^2-1)(4X^2-1)$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. Les propositions A, B et C ne redonnent pas le coefficient $-10$ devant $X^2$.

> **Conclusion.** La bonne réponse est la proposition D : « $2(X^2-1)(4X^2-1)$ ».`,
    r`**Étape 1 — Relier $\cos(4\theta)$ à $T_4$.**
Par définition, $\cos(4\theta)=T_4(\cos\theta)$. Avec $\cos\theta=\frac13$, on obtient
$$\cos(4\theta)=T_4\left(\frac13\right).$$

**Étape 2 — Calculer avec $T_4(X)=8X^4-8X^2+1$.**
On a
$$T_4\left(\frac13\right)=8\times\frac1{81}-8\times\frac19+1=\frac8{81}-\frac{72}{81}+\frac{81}{81}.$$

**Étape 3 — Conclure.**
Le numérateur vaut $8-72+81=17$, donc
$$\cos(4\theta)=\frac{17}{81}.$$
On peut vérifier que cette valeur est comprise entre $-1$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{\dfrac{17}{81}}$.`,
    r`**Étape 1 — Étudier le terme dominant par récurrence.**
Notons $a_n$ le coefficient de $X^n$ dans $T_n$. Pour $n=1$, $T_1(X)=X$, donc $a_1=1$. La relation $T_{n+1}(X)=2XT_n(X)-T_{n-1}(X)$ montre que le terme de degré $n+1$ vient uniquement de $2XT_n(X)$.

**Étape 2 — Établir la formule.**
Ainsi $a_{n+1}=2a_n$ pour tout $n\geq1$. Comme $a_1=1$, on obtient
$$a_n=2^{n-1}\qquad(n\geq1).$$

**Étape 3 — Appliquer à $n=7$.**
Pour $n=7$, le coefficient de $X^7$ dans $T_7(X)$ vaut
$$2^{7-1}=2^6=64.$$

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
    r`**Étape 1 — Utiliser la parité générale.**
On sait que $T_n(-X)=(-1)^nT_n(X)$ pour tout entier $n\geq0$. Pour $n=6$, qui est pair, $(-1)^6=1$, donc
$$T_6(-X)=T_6(X).$$

**Étape 2 — Vérifier sur l'expression explicite.**
On peut aussi écrire $T_6(X)=32X^6-48X^4+18X^2-1$. Tous les exposants sont pairs, donc $T_6(-X)=T_6(X)$.

**Étape 3 — Conclure.**
Le polynôme $T_6$ est bien pair. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Factoriser $T_3$.**
On a $T_3(X)=4X^3-3X=X(4X^2-3)$. Les racines vérifient donc
$$X=0\qquad\text{ou}\qquad 4X^2-3=0.$$

**Étape 2 — Résoudre $4X^2-3=0$.**
Cette équation donne $X^2=\frac34$, soit
$$X=\frac{\sqrt3}{2}\qquad\text{ou}\qquad X=-\frac{\sqrt3}{2}.$$

**Étape 3 — Comparer avec les propositions.**
Les racines de $T_3$ sont $0$, $\frac{\sqrt3}{2}$ et $-\frac{\sqrt3}{2}$ : les propositions A, B et C sont vraies. Le nombre $\frac12$ n'est pas racine, car $T_3\left(\frac12\right)=-1\neq0$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ », la proposition B : « $\dfrac{\sqrt3}{2}$ » et la proposition C : « $-\dfrac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Connaître les racines de $T_4$.**
Pour $X=\cos\theta$, l'équation $T_4(X)=0$ devient $\cos(4\theta)=0$, soit $4\theta=\frac{\pi}{2}+k\pi$. Les quatre racines dans $]-1\,;\,1[$ sont
$$x_k=\cos\left(\frac{(2k+1)\pi}{8}\right),\qquad k=0,1,2,3.$$

**Étape 2 — Utiliser les relations coefficients-racines.**
Le polynôme $T_4(X)=8X^4-8X^2+1$ a pour coefficient de $X^3$ le nombre $0$ : la somme des racines est nulle. La somme des produits deux à deux vaut $\frac{-8}{8}=-1$.

**Étape 3 — Calculer la somme des carrés.**
On a
$$\sum_{k=0}^{3}x_k^2=\left(\sum_{k=0}^{3}x_k\right)^2-2\sum_{i<j}x_ix_j=0^2-2\times(-1)=2.$$
La proposition C donne $2$, tandis que les propositions A, B et D donnent respectivement $1$, $3$ et $4$, qui ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Isoler le polynôme sans la racine nulle.**
On a $T_5(X)=X(16X^4-20X^2+5)$. Les racines non nulles de $T_5$ sont donc les racines du polynôme
$$Q(X)=16X^4-20X^2+5.$$

**Étape 2 — Utiliser le produit des racines.**
Pour un polynôme $aX^4+bX^3+cX^2+dX+e$ de degré $4$, le produit des racines vaut $\frac{e}{a}$. Ici $a=16$, $b=0$, $c=-20$, $d=0$ et $e=5$, donc
$$\prod_{k=1}^{4}r_k=\frac{5}{16}.$$

**Étape 3 — Vérifier par les racines en $X^2$.**
En posant $Y=X^2$, l'équation $16Y^2-20Y+5=0$ a deux racines $y_1,y_2$ de produit $\frac{5}{16}$. Les quatre racines de $Q$ sont $\pm\sqrt{y_1}$ et $\pm\sqrt{y_2}$, de produit $y_1y_2=\frac{5}{16}$.

> **Conclusion.** La valeur cherchée est $\boxed{\dfrac{5}{16}}$.`,
    r`**Étape 1 — Se ramener à un angle.**
Soit $x\in[-1\,;\,1]$. Il existe un réel $\theta\in[0\,;\,\pi]$ tel que $x=\cos\theta$. Alors
$$T_n(x)=T_n(\cos\theta)=\cos(n\theta).$$

**Étape 2 — Composer les deux polynômes.**
Comme $n\theta$ est réel, on a $T_n(x)=\cos(n\theta)\in[-1\,;\,1]$. Ainsi
$$T_m\bigl(T_n(x)\bigr)=T_m(\cos(n\theta))=\cos\bigl(m(n\theta)\bigr)=\cos(mn\theta).$$

**Étape 3 — Reconnaître $T_{mn}(x)$.**
Par définition, $\cos(mn\theta)=T_{mn}(\cos\theta)=T_{mn}(x)$. Donc
$$T_m(T_n(x))=T_{mn}(x).$$
L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
On a $T_4(\cos\theta)=\cos4\theta$ et $T_2(\cos\theta)=\cos2\theta$. La formule $\cos p+\cos q=2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ donne
$$\cos4\theta+\cos2\theta=2\cos3\theta\cos\theta :$$
la proposition A est vraie. De plus $\cos3\theta=4\cos^3\theta-3\cos\theta$, donc la proposition B est vraie.

**Étape 2 — Vérifier la troisième égalité.**
La formule $\cos p-\cos q=-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$ donne
$$\cos4\theta-\cos2\theta=-2\sin3\theta\sin\theta :$$
la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le polynôme $T_5$ est $T_5(X)=16X^5-20X^3+5X$. La proposition D comporte des signes faux et un coefficient $20$ au lieu de $-20$. Elle est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $T_4(\cos\theta)+T_2(\cos\theta)=2\cos3\theta\cos\theta$ », la proposition B : « $T_3(\cos\theta)=4\cos^3\theta-3\cos\theta$ » et la proposition C : « $T_4(\cos\theta)-T_2(\cos\theta)=-2\sin3\theta\sin\theta$ ».`,
    r`**Étape 1 — Poser $x=\cos\theta$.**
Soit $x\in[-1\,;\,1]$. On peut écrire $x=\cos\theta$ avec $\theta\in[0\,;\,\pi]$. L'équation $T_6(x)=T_3(x)$ devient
$$\cos(6\theta)=\cos(3\theta).$$

**Étape 2 — Résoudre l'équation trigonométrique.**
On a $\cos(6\theta)=\cos(3\theta)$ si et seulement si
$$6\theta\equiv3\theta\pmod{2\pi}\qquad\text{ou}\qquad 6\theta\equiv-3\theta\pmod{2\pi}.$$
La première condition donne $3\theta\equiv0\pmod{2\pi}$, donc $\theta=\frac{2k\pi}{3}$. Dans $[0\,;\,\pi]$, cela donne $\theta=0$ et $\theta=\frac{2\pi}{3}$.

**Étape 3 — Étudier la seconde condition.**
La seconde condition donne $9\theta\equiv0\pmod{2\pi}$, donc $\theta=\frac{2k\pi}{9}$. Dans $[0\,;\,\pi]$, on trouve
$$\theta=0,\ \frac{2\pi}{9},\ \frac{4\pi}{9},\ \frac{6\pi}{9},\ \frac{8\pi}{9}.$$
Or $\frac{6\pi}{9}=\frac{2\pi}{3}$ est déjà apparu. Les valeurs distinctes sont donc $0$, $\frac{2\pi}{9}$, $\frac{4\pi}{9}$, $\frac{2\pi}{3}$ et $\frac{8\pi}{9}$ : il y en a cinq. Comme la fonction $\cos$ est strictement décroissante sur $[0\,;\,\pi]$, elles donnent cinq valeurs distinctes de $x$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "exp-complexes-geometrie-p11-s0": [
    r`**Étape 1 — Identifier partie réelle et partie imaginaire.** 
Pour $z=1+i$, on a $a=1$ et $b=1$.

**Étape 2 — Appliquer la formule du module.** 
$$r=\lvert z\rvert=\sqrt{a^2+b^2}=\sqrt{1^2+1^2}.$$

**Étape 3 — Calculer.** 
$$r=\sqrt{1+1}=\sqrt2.$$
La proposition A est correcte. Le module est un nombre réel strictement positif, ici $\sqrt2\approx1{,}414$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{2}$ ».`,
    r`**Étape 1 — Écrire la formule du module.** 
Pour $z=a+ib$, le module vaut :
$$\lvert z\rvert=\sqrt{a^2+b^2}.$$

**Étape 2 — Remplacer $a=6$ et $b=8$.** 
$$\lvert z\rvert=\sqrt{6^2+8^2}=\sqrt{36+64}.$$

**Étape 3 — Calculer.** 
$$\lvert z\rvert=\sqrt{100}=10.$$
On reconnaît le triplet pythagoricien $6,8,10$. Le module est bien un réel positif, et l'on vérifie que $6^2+8^2=10^2$.

> **Conclusion.** Le module vaut $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la définition de la forme trigonométrique.** 
Un complexe non nul $z$ s'écrit $z=r(\cos\theta+i\sin\theta)$ avec $r=\lvert z\rvert>0$ et $\theta\equiv\arg(z)\pmod{2\pi}$.

**Étape 2 — Examiner le cas de $0$.** 
Pour $z=0$, on a $\lvert z\rvert=0$, ce qui ne permet pas de définir un réel $\theta$ tel que $\cos\theta=a/r$ et $\sin\theta=b/r$. Le module nul empêche donc l'écriture trigonométrique.

**Étape 3 — Conclure.** 
Le nombre $0$ n'a ni forme trigonométrique ni argument ; seule la forme algébrique $0=0+0i$ lui convient. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les signes.** 
Pour $z=-1+i$, on a $a=-1<0$ et $b=1>0$.

**Étape 2 — Déterminer le quadrant.** 
Une partie réelle négative place le point à gauche de l'axe des ordonnées ; une partie imaginaire positive le place au-dessus de l'axe des abscisses.

**Étape 3 — Conclure.** 
Le point d'affixe $-1+i$ se trouve donc dans le deuxième quadrant. La proposition B est correcte. On peut aussi observer que son argument principal vaut $\frac{3\pi}{4}$.

> **Conclusion.** La bonne réponse est la proposition B : « Deuxième quadrant ».`,
    r`**Étape 1 — Utiliser la forme exponentielle.** 
$$2e^{i\pi/3}=2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right).$$

**Étape 2 — Calculer le cosinus.** 
$$\cos\frac{\pi}{3}=\frac12.$$

**Étape 3 — Multiplier par $2$.** 
La partie réelle vaut :
$$2\times\frac12=1.$$
On peut vérifier que $2e^{i\pi/3}=2\left(\frac12+i\frac{\sqrt3}{2}\right)=1+i\sqrt3$, ce qui redonne bien une partie réelle égale à $1$.

> **Conclusion.** La partie réelle vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire $z^2$ et $r^2$.** 
Pour $z=a+ib=r(\cos\theta+i\sin\theta)$, on a :
$$a=r\cos\theta,\qquad b=r\sin\theta.$$

**Étape 2 — Isoler $\cos\theta$.** 
Comme $r=\lvert z\rvert>0$ pour $z\ne0$, on peut diviser :
$$\cos\theta=\frac{a}{r}.$$

**Étape 3 — Conclure.** 
De même, $\sin\theta=\frac{b}{r}$. La proposition C est correcte. Le cosinus et le sinus sont bien des rapports sans unité, compris entre $-1$ et $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{a}{r}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.** 
Pour $z=-2+2\sqrt3\,i$, on a $a=-2$ et $b=2\sqrt3$.

**Étape 2 — Appliquer la formule du module.** 
$$\lvert z\rvert=\sqrt{(-2)^2+(2\sqrt3)^2}.$$

**Étape 3 — Calculer.** 
$$\lvert z\rvert=\sqrt{4+4\times3}=\sqrt{4+12}=\sqrt{16}=4.$$
On peut vérifier que $z=4\left(-\frac12+i\frac{\sqrt3}{2}\right)=4e^{2i\pi/3}$, ce qui confirme à la fois le module et l'argument.

> **Conclusion.** Le module vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=-1+i$ :
$$\lvert z\rvert=\sqrt{(-1)^2+1^2}=\sqrt2.$$

**Étape 2 — Déterminer cosinus et sinus.** 
$$\cos\theta=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2},\qquad \sin\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}.$$

**Étape 3 — Reconnaître l'angle.** 
Dans $]-\pi\,;\,\pi]$, l'angle dont le cosinus vaut $-\frac{\sqrt2}{2}$ et le sinus vaut $\frac{\sqrt2}{2}$ est $\frac{3\pi}{4}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3\pi}{4}$ ».`,
    r`**Étape 1 — Vérifier A.** 
La forme trigonométrique s'écrit $z=r(\cos\theta+i\sin\theta)$ avec $r=\lvert z\rvert$. Pour $z\ne0$, $r>0$. A est vraie.

**Étape 2 — Vérifier B et D.** 
En identifiant les parties réelle et imaginaire, $r\cos\theta=a$ et $r\sin\theta=b$, donc $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$. B et D sont vraies.

**Étape 3 — Éliminer C.** 
L'argument n'est pas unique : si $\theta$ convient, tous les $\theta+2k\pi$ conviennent aussi. C est fausse. On retient donc l'argument modulo $2\pi$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r=\lvert z\rvert>0$ », la proposition B : « $\cos\theta=\dfrac{a}{r}$ » et la proposition D : « $\sin\theta=\dfrac{b}{r}$ ».`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$4e^{i\pi/6}=4\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right).$$

**Étape 2 — Calculer le sinus.** 
$$\sin\frac{\pi}{6}=\frac12.$$

**Étape 3 — Multiplier par $4$.** 
La partie imaginaire vaut :
$$4\times\frac12=2.$$
Ainsi $4e^{i\pi/6}=2\sqrt3+2i$, ce qui confirme le résultat : la partie imaginaire est bien le coefficient de $i$.

> **Conclusion.** La partie imaginaire vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=-1+\sqrt3\,i$ :
$$\lvert z\rvert=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt{1+3}=2.$$

**Étape 2 — Utiliser la formule du cosinus.** 
$$\cos\theta=\frac{a}{r}=\frac{-1}{2}.$$

**Étape 3 — Conclure.** 
$$\cos\theta=-\frac12=-0{,}5.$$
On peut vérifier que $\sin\theta=\frac{\sqrt3}{2}$, ce qui correspond à $\theta\equiv\frac{2\pi}{3}\pmod{2\pi}$.

> **Conclusion.** On a $\cos\theta=\boxed{-0.5}$.`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=-\sqrt3-i$ :
$$\lvert z\rvert=\sqrt{(-\sqrt3)^2+(-1)^2}=\sqrt{3+1}=2.$$

**Étape 2 — Calculer cosinus et sinus.** 
$$\cos\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2},\qquad \sin\theta=\frac{-1}{2}=-\frac12.$$

**Étape 3 — Reconnaître l'angle.** 
L'angle de cosinus $-\frac{\sqrt3}{2}$ et de sinus $-\frac12$ est $\frac{7\pi}{6}$, dont l'argument principal dans $]-\pi\,;\,\pi]$ est $-\frac{5\pi}{6}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{5\pi}{6}$ ».`,
    r`**Étape 1 — Comparer les modules.** 
Si $re^{i\theta}=r'e^{i\theta'}$ avec $r,r'>0$, alors en prenant les modules :
$$r=\lvert re^{i\theta}\rvert=\lvert r'e^{i\theta'}\rvert=r'.$$
La proposition A est vraie.

**Étape 2 — Comparer les arguments.** 
Les deux nombres ont alors le même module positif et le même point sur le cercle unité, donc $e^{i\theta}=e^{i\theta'}$, ce qui équivaut à $\theta\equiv\theta'\pmod{2\pi}$. B est vraie, et cette congruence signifie aussi $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$. C est vraie.

**Étape 3 — Éliminer D.** 
Dans la forme exponentielle $re^{i\theta}$, le module $r$ est strictement positif. Des modules de signes opposés ne peuvent pas donner la même forme. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r=r'$ », la proposition B : « $\theta\equiv\theta'\pmod{2\pi}$ » et la proposition C : « $\cos\theta=\cos\theta'$ et $\sin\theta=\sin\theta'$ ».`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=-6+8i$ :
$$\lvert z\rvert=\sqrt{(-6)^2+8^2}=\sqrt{36+64}=\sqrt{100}=10.$$

**Étape 2 — Appliquer la formule du sinus.** 
$$\sin\theta=\frac{b}{r}=\frac{8}{10}.$$

**Étape 3 — Simplifier.** 
$$\sin\theta=\frac45=0{,}8.$$
On peut vérifier que $\cos\theta=-\frac{6}{10}=-0{,}6$, ce qui situe $\theta$ dans le deuxième quadrant ; on a bien $\cos^2\theta+\sin^2\theta=0{,}36+0{,}64=1$.

> **Conclusion.** On a $\sin\theta=\boxed{0.8}$.`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=1-i\sqrt3$ :
$$\lvert z\rvert=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2.$$

**Étape 2 — Calculer cosinus et sinus.** 
$$\cos\theta=\frac{1}{2},\qquad \sin\theta=\frac{-\sqrt3}{2}=-\frac{\sqrt3}{2}.$$

**Étape 3 — Reconnaître l'angle.** 
L'angle de cosinus $\frac12$ et de sinus $-\frac{\sqrt3}{2}$ est $-\frac{\pi}{3}$ dans $]-\pi\,;\,\pi]$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\dfrac{\pi}{3}$ ».`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$2e^{2i\pi/3}=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right).$$

**Étape 2 — Calculer le cosinus.** 
$$\cos\frac{2\pi}{3}=-\frac12.$$

**Étape 3 — Multiplier par $2$.** 
La partie réelle vaut :
$$2\times\left(-\frac12\right)=-1.$$
On peut vérifier que $2e^{2i\pi/3}=2\left(-\frac12+i\frac{\sqrt3}{2}\right)=-1+i\sqrt3$.

> **Conclusion.** La partie réelle vaut $\boxed{-1}$.`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$6e^{5i\pi/6}=6\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right).$$

**Étape 2 — Calculer cosinus et sinus.** 
$$\cos\frac{5\pi}{6}=-\frac{\sqrt3}{2},\qquad \sin\frac{5\pi}{6}=\frac12.$$

**Étape 3 — Développer.** 
$$6e^{5i\pi/6}=6\left(-\frac{\sqrt3}{2}+i\frac12\right)=-3\sqrt3+3i.$$
La proposition C est correcte : la partie réelle est négative et la partie imaginaire positive, ce qui correspond au deuxième quadrant.

> **Conclusion.** La bonne réponse est la proposition C : « $-3\sqrt3+3i$ ».`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$8e^{5i\pi/6}=8\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right).$$

**Étape 2 — Calculer le sinus.** 
$$\sin\frac{5\pi}{6}=\frac12.$$

**Étape 3 — Multiplier par $8$.** 
La partie imaginaire vaut :
$$8\times\frac12=4.$$
Ainsi $8e^{5i\pi/6}=-4\sqrt3+4i$, ce qui confirme le résultat : la partie réelle est négative et la partie imaginaire positive.

> **Conclusion.** La partie imaginaire vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Le nombre $0$ a un module nul, ce qui empêche de diviser par $r$ pour définir un argument : il n'a pas de forme trigonométrique. A est vraie. Pour $z\ne0$, le module $r=\lvert z\rvert$ est strictement positif. B est vraie.

**Étape 2 — Vérifier C.** 
La forme trigonométrique $z=r(\cos\theta+i\sin\theta)$ donne en identifiant parties réelle et imaginaire $a=r\cos\theta$ et $b=r\sin\theta$, donc $\cos\theta=\frac{a}{r}$ et $\sin\theta=\frac{b}{r}$. C est vraie.

**Étape 3 — Éliminer D.** 
La condition $\arg(z)\equiv0\pmod{\pi}$ caractérise les nombres réels non nuls, et non les imaginaires purs. Ces derniers vérifient $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre $0$ n'a pas d'argument. », la proposition B : « Pour $z\ne0$, son module $r$ vérifie $r>0$. » et la proposition C : « Pour $z=a+ib\ne0$ de module $r$, on a $\cos\theta=\dfrac{a}{r}$ et $\sin\theta=\dfrac{b}{r}$. ».`,
    r`**Étape 1 — Exprimer $z'$ en fonction de $z$.** 
On a $z=2e^{i\pi/3}$, donc son conjugué est :
$$\overline{z}=\overline{2e^{i\pi/3}}=2e^{-i\pi/3}=z'.$$
On utilise $\overline{re^{i\theta}}=re^{-i\theta}$.

**Étape 2 — Vérifier les autres propositions.** 
On a $z'=2e^{-i\pi/3}\ne2e^{i\pi/3}=z$, donc $z'\ne z$. De plus, $z'$ et $z$ ont le même module $2$ et ne sont pas opposés puisque $z+z'=2\times2\cos\frac{\pi}{3}=2\ne0$. Enfin, $\frac1z=\frac12e^{-i\pi/3}=\frac{z'}4\ne z'$.

**Étape 3 — Conclure.** 
Seule la relation $z'=\overline{z}$ est vérifiée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $z'=\overline{z}$ ».`,
  ],
  "exp-complexes-geometrie-p11-s1": [
    r`**Étape 1 — Utiliser la définition.** 
Pour tout réel $\theta$, on a $e^{i\theta}=\cos\theta+i\sin\theta$. Ici $\theta=\frac{\pi}{2}$.

**Étape 2 — Calculer.** 
$$\cos\frac{\pi}{2}=0,\qquad \sin\frac{\pi}{2}=1.$$

**Étape 3 — Conclure.** 
$$e^{i\pi/2}=0+i\times1=i.$$
On retrouve le point du cercle trigonométrique situé sur l'axe des imaginaires. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $i$ ».`,
    r`**Étape 1 — Se placer sur le cercle unité.** 
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$.

**Étape 2 — Calculer le module.** 
$$|e^{i\theta}|=\sqrt{\cos^2\theta+\sin^2\theta}.$$

**Étape 3 — Simplifier.** 
Comme $\cos^2\theta+\sin^2\theta=1$, on obtient $|e^{i\theta}|=1$. Ici $\theta=\frac{5\pi}{7}$, donc le module vaut $1$. Tout point d'affixe $e^{i\theta}$ est sur le cercle unité.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Prendre le conjugué de la forme trigonométrique.** 
On a $e^{i\theta}=\cos\theta+i\sin\theta$, donc :
$$\overline{e^{i\theta}}=\cos\theta-i\sin\theta.$$

**Étape 2 — Reconnaître $e^{-i\theta}$.** 
Comme $\cos$ est paire et $\sin$ est impaire :
$$\cos\theta-i\sin\theta=\cos(-\theta)+i\sin(-\theta)=e^{-i\theta}.$$

**Étape 3 — Conclure.** 
L'égalité $\overline{e^{i\theta}}=e^{-i\theta}$ est vraie pour tout réel $\theta$. De plus $e^{i\theta}e^{-i\theta}=e^{i(\theta-\theta)}=1$, donc $e^{-i\theta}$ est aussi l'inverse de $e^{i\theta}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la définition.** 
En prenant $\theta=\pi$ :
$$e^{i\pi}=\cos\pi+i\sin\pi.$$

**Étape 2 — Calculer.** 
$$\cos\pi=-1,\qquad \sin\pi=0.$$

**Étape 3 — Conclure.** 
$$e^{i\pi}=-1+0i=-1.$$
La proposition C est correcte. Ce nombre est réel : son point associé est le point $(-1;0)$ du cercle unité. On retrouve ainsi l'égalité célèbre $e^{i\pi}+1=0$, qui relie $e$, $i$, $\pi$, $1$ et $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}.$$

**Étape 2 — Calculer le cosinus.** 
$$\cos\frac{\pi}{3}=\frac12=0{,}5.$$

**Étape 3 — Lire la partie réelle.** 
La partie réelle est donc $\frac12$, soit $0{,}5$. On peut vérifier que $e^{i\pi/3}=\frac12+i\frac{\sqrt3}{2}$, dont la partie imaginaire vaut $\frac{\sqrt3}{2}$. Le point associé appartient au cercle unité, dans le premier quadrant, et son abscisse est bien $0{,}5$.

> **Conclusion.** La partie réelle vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Écrire $e^{i\pi/6}$.** 
$$e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}.$$

**Étape 2 — Utiliser les valeurs remarquables.** 
$$\cos\frac{\pi}{6}=\frac{\sqrt3}{2},\qquad \sin\frac{\pi}{6}=\frac12.$$

**Étape 3 — Conclure.** 
$$e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}.$$
La proposition A est correcte. L'angle $\frac{\pi}{6}$ correspond à $30^\circ$ et se situe dans le premier quadrant.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\sqrt3}{2}+\dfrac{i}{2}$ ».`,
    r`**Étape 1 — Utiliser la propriété du module.** 
Pour tout réel $\theta$, $|e^{i\theta}|=1$, car $e^{i\theta}$ est l'affixe d'un point du cercle trigonométrique.

**Étape 2 — Appliquer avec $\theta=\frac{3\pi}{4}$.** 
$$|e^{3i\pi/4}|=\sqrt{\cos^2\frac{3\pi}{4}+\sin^2\frac{3\pi}{4}}=1.$$

**Étape 3 — Vérifier.** 
On a $e^{3i\pi/4}=\frac{\sqrt2}{2}(-1+i)$, dont le module vaut $\frac{\sqrt2}{2}\times\sqrt{(-1)^2+1^2}=\frac{\sqrt2}{2}\times\sqrt2=1$. Le résultat est cohérent.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
$e^{i\theta}$ est l'affixe d'un point du cercle trigonométrique, donc son module vaut $1$ : A est vraie.

**Étape 2 — Vérifier B et C.** 
Le conjugué de $\cos\theta+i\sin\theta$ est $\cos\theta-i\sin\theta=e^{-i\theta}$ : B est vraie. Comme $e^{i\theta}e^{-i\theta}=e^{i(\theta-\theta)}=1$, on a $\frac{1}{e^{i\theta}}=e^{-i\theta}$ : C est vraie.

**Étape 3 — Éliminer D.** 
La règle de multiplication est $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$, et non $e^{i(\theta-\theta')}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert e^{i\theta}\rvert=1$ », la proposition B : « $\overline{e^{i\theta}}=e^{-i\theta}$ » et la proposition C : « $\dfrac{1}{e^{i\theta}}=e^{-i\theta}$ ».`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$e^{2i\pi/3}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}.$$

**Étape 2 — Calculer le cosinus.** 
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant :
$$\cos\frac{2\pi}{3}=-\frac12=-0{,}5.$$

**Étape 3 — Conclure.** 
La partie réelle vaut $-0{,}5$. On peut vérifier que $e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$, ce qui correspond bien à la proposition de cours.

> **Conclusion.** La partie réelle vaut $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire la forme trigonométrique.** 
$$e^{3i\pi/4}=\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}.$$

**Étape 2 — Utiliser les valeurs remarquables.** 
$$\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2},\qquad \sin\frac{3\pi}{4}=\frac{\sqrt2}{2}.$$

**Étape 3 — Factoriser.** 
$$e^{3i\pi/4}=\frac{\sqrt2}{2}(-1+i).$$
La proposition B est correcte. Le point correspondant est dans le deuxième quadrant, sur la bissectrice.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\sqrt2}{2}(-1+i)$ ».`,
    r`**Étape 1 — Utiliser la règle du produit.** 
Pour tous réels $\theta$ et $\theta'$ :
$$e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}.$$

**Étape 2 — Additionner les arguments.** 
Ici $\theta=\frac{\pi}{3}$ et $\theta'=\frac{\pi}{6}$ :
$$\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{\pi}{2}.$$

**Étape 3 — Calculer.** 
$$e^{i\pi/3}e^{i\pi/6}=e^{i\pi/2}=i.$$
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $i$ ».`,
    r`**Étape 1 — Vérifier A.** 
$e^{i\theta}e^{-i\theta}=e^{i(\theta-\theta)}=e^0=1$ : A est vraie.

**Étape 2 — Vérifier B et C.** 
Pour tout entier $n$, $\left(e^{i\theta}\right)^n=e^{in\theta}$ : B est vraie. En particulier $e^{i\pi/2}=i$ : C est vraie.

**Étape 3 — Éliminer D.** 
On a $e^{i\pi/4}=\frac{\sqrt2}{2}(1+i)\ne-1$, et c'est $e^{i\pi}$ qui vaut $-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\theta}e^{-i\theta}=1$ », la proposition B : « $\left(e^{i\theta}\right)^n=e^{in\theta}$ pour tout $n\in\mathbb{Z}$ » et la proposition C : « $e^{i\pi/2}=i$ ».`,
    r`**Étape 1 — Expliciter la somme.** 
$$e^{i\pi/3}+e^{-i\pi/3}=2\cos\frac{\pi}{3}.$$
En effet, les termes imaginaires $i\sin\frac{\pi}{3}$ et $-i\sin\frac{\pi}{3}$ s'annulent.

**Étape 2 — Calculer le cosinus.** 
$$\cos\frac{\pi}{3}=\frac12.$$

**Étape 3 — Multiplier.** 
$$2\times\frac12=1.$$
La somme vaut donc $1$, qui est un réel : sa partie réelle est $1$. On peut aussi vérifier avec les formes algébriques $\frac12+i\frac{\sqrt3}{2}$ et $\frac12-i\frac{\sqrt3}{2}$.

> **Conclusion.** La partie réelle vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la règle du produit.** 
$$e^{i\pi/6}e^{i\pi/3}=e^{i(\pi/6+\pi/3)}.$$

**Étape 2 — Simplifier l'exposant.** 
$$\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{6}+\frac{2\pi}{6}=\frac{\pi}{2}.$$

**Étape 3 — Lire la partie imaginaire.** 
Le produit vaut $e^{i\pi/2}=i=0+1i$, donc sa partie imaginaire vaut $1$. On peut vérifier que ce produit est bien un imaginaire pur de module $1$, situé sur l'axe des ordonnées du plan complexe, et que sa partie réelle est nulle.

> **Conclusion.** La partie imaginaire vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la règle du produit.** 
$$e^{i\pi/4}e^{3i\pi/4}=e^{i(\pi/4+3\pi/4)}.$$

**Étape 2 — Additionner.** 
$$\frac{\pi}{4}+\frac{3\pi}{4}=\frac{4\pi}{4}=\pi.$$

**Étape 3 — Calculer.** 
$$e^{i\pi}=-1.$$
La proposition B est correcte. On peut vérifier avec les formes algébriques : $\frac{\sqrt2}{2}(1+i)\times\frac{\sqrt2}{2}(-1+i)=\frac12(-1+i-i+i^2)=\frac12(-2)=-1$. Le produit de deux nombres de module $1$ a bien pour module $1$, et son argument est $\pi$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Utiliser la règle du quotient.** 
Pour tous réels $\theta$ et $\theta'$ :
$$\frac{e^{i\theta}}{e^{i\theta'}}=e^{i(\theta-\theta')}.$$

**Étape 2 — Soustraire les arguments.** 
$$\frac{2\pi}{3}-\frac{\pi}{6}=\frac{4\pi}{6}-\frac{\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}.$$

**Étape 3 — Calculer.** 
$$\frac{e^{2i\pi/3}}{e^{i\pi/6}}=e^{i\pi/2}=i.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Prendre les parties réelles.** 
$$\operatorname{Re}\left(e^{i\pi/3}+e^{2i\pi/3}\right)=\cos\frac{\pi}{3}+\cos\frac{2\pi}{3}.$$

**Étape 2 — Remplacer par les valeurs connues.** 
$$\cos\frac{\pi}{3}=\frac12,\qquad \cos\frac{2\pi}{3}=-\frac12.$$

**Étape 3 — Additionner.** 
$$\frac12-\frac12=0.$$
La somme des deux nombres a une partie réelle nulle ; ses parties imaginaires s'ajoutent pour donner $\frac{\sqrt3}{2}+\frac{\sqrt3}{2}=\sqrt3$.

> **Conclusion.** La partie réelle vaut $\boxed{0}$.`,
    r`**Étape 1 — Vérifier A et B.** 
$e^{i\pi/3}e^{-i\pi/3}=e^{i(\pi/3-\pi/3)}=e^0=1$ : A est vraie. Le conjugué de $e^{i\pi/3}$ est $e^{-i\pi/3}$ : B est vraie.

**Étape 2 — Vérifier C.** 
$$e^{i\pi/3}+e^{-i\pi/3}=2\cos\frac{\pi}{3}=2\times\frac12=1.$$
C est vraie.

**Étape 3 — Éliminer D.** 
Les angles $\frac{\pi}{3}$ et $\frac{\pi}{6}$ ne sont pas congrus modulo $2\pi$ : leurs exponentielles imaginaires sont distinctes. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\pi/3}e^{-i\pi/3}=1$ », la proposition B : « $\overline{e^{i\pi/3}}=e^{-i\pi/3}$ » et la proposition C : « $e^{i\pi/3}+e^{-i\pi/3}=1$ ».`,
    r`**Étape 1 — Regrouper les exponentielles.** 
$$e^{i\pi/3}e^{i\pi/6}=e^{i(\pi/3+\pi/6)}=e^{i\pi/2}.$$

**Étape 2 — Calculer le module.** 
$$|e^{i\pi/2}|=|\cos(\pi/2)+i\sin(\pi/2)|=|i|=1.$$

**Étape 3 — Vérifier par la propriété générale.** 
Pour tous réels $\theta$ et $\theta'$, $|e^{i\theta}e^{i\theta'}|=|e^{i\theta}||e^{i\theta'}|=1\times1=1$. Le résultat est cohérent : le produit de deux nombres de module $1$ reste sur le cercle trigonométrique, et son argument est ici $\frac{\pi}{2}$.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la règle du quotient.** 
$$\frac{e^{i\pi/3}}{e^{i\pi/6}}=e^{i(\pi/3-\pi/6)}.$$

**Étape 2 — Calculer l'exposant.** 
$$\frac{\pi}{3}-\frac{\pi}{6}=\frac{2\pi}{6}-\frac{\pi}{6}=\frac{\pi}{6}.$$

**Étape 3 — Écrire la forme algébrique.** 
$$e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}=\frac{\sqrt3}{2}+\frac{i}{2}.$$
La proposition B est correcte. On vérifie que le quotient a pour module $1$ et pour argument $\frac{\pi}{6}$, ce qui correspond à un point du cercle trigonométrique dans le premier quadrant.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\sqrt3}{2}+\dfrac{i}{2}$ ».`,
  ],
  "exp-complexes-geometrie-p11-s2": [
    r`**Étape 1 — Écrire $i$ sous forme trigonométrique.** 
Le nombre $i$ a pour module $1$ et son point est sur l'axe des ordonnées positives :
$$i=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=e^{i\pi/2}.$$

**Étape 2 — Lire l'argument.** 
Un argument de $i$ est donc $\frac{\pi}{2}$, et tous ses arguments sont $\frac{\pi}{2}+2k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Comparer aux propositions.** 
La proposition B est correcte. Les valeurs $0$, $\pi$ et $-\frac{\pi}{2}$ sont les arguments respectifs de $1$, $-1$ et $-i$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\pi}{2}$ ».`,
    r`**Étape 1 — Se ramener à l'argument principal.** 
Un argument de $z$ vaut $\pi$. Les arguments de $z$ sont donc les nombres $\pi+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Choisir l'argument principal.** 
L'argument principal est l'unique argument appartenant à $]-\pi\,;\,\pi]$. Ici $\alpha=\pi$ convient, car $\pi$ appartient à cet intervalle.

**Étape 3 — Calculer le rapport.** 
$$\frac{\alpha}{\pi}=\frac{\pi}{\pi}=1.$$
Le nombre $z$ est ici un réel strictement négatif, d'où un argument égal à $\pi$.

> **Conclusion.** On a $\dfrac{\alpha}{\pi}=\boxed{1}$.`,
    r`**Étape 1 — Écrire $z$ sous forme trigonométrique.** 
Pour $z\ne0$, on a $z=r(\cos\theta+i\sin\theta)$ avec $r=\lvert z\rvert>0$ et $\theta\equiv\arg(z)\pmod{2\pi}$.

**Étape 2 — Prendre le conjugué.** 
$$\overline{z}=r(\cos\theta-i\sin\theta)=r(\cos(-\theta)+i\sin(-\theta)).$$

**Étape 3 — Lire l'argument.** 
Donc $\overline{z}$ a pour argument $-\theta$ modulo $2\pi$ :
$$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}.$$
L'affirmation est vraie pour tout $z\ne0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Placer $-1$ sur l'axe réel.** 
Le nombre $-1$ a pour module $1$ et son point est le point $(-1;0)$ du cercle trigonométrique.

**Étape 2 — Reconnaître l'angle.** 
On a :
$$-1=\cos\pi+i\sin\pi=e^{i\pi}.$$

**Étape 3 — Conclure.** 
Un argument de $-1$ est donc $\pi$. La proposition C est correcte. Plus généralement, les arguments de $-1$ sont $\pi+2k\pi$, $k\in\mathbb{Z}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi$ ».`,
    r`**Étape 1 — Identifier l'argument principal.** 
L'argument principal de $z$ vaut $\alpha=\frac{\pi}{2}$. Ce nombre appartient bien à $]-\pi\,;\,\pi]$.

**Étape 2 — Former le quotient demandé.** 
$$\frac{\alpha}{\pi}=\frac{\pi/2}{\pi}=\frac12.$$

**Étape 3 — Conclure.** 
$$\frac{\alpha}{\pi}=0{,}5.$$
Le nombre $z$ est un imaginaire pur de partie imaginaire positive, ce qui correspond à un argument de $\frac{\pi}{2}$.

> **Conclusion.** On a $\dfrac{\alpha}{\pi}=\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser la règle du produit.** 
Pour $z\ne0$, on a :
$$\arg(iz)\equiv\arg(i)+\arg(z)\pmod{2\pi}.$$

**Étape 2 — Remplacer les arguments.** 
Or $\arg(i)\equiv\frac{\pi}{2}\pmod{2\pi}$ et $\arg(z)\equiv\frac{\pi}{6}\pmod{2\pi}$. Donc :
$$\arg(iz)\equiv\frac{\pi}{2}+\frac{\pi}{6}\pmod{2\pi}.$$

**Étape 3 — Additionner.** 
$$\frac{\pi}{2}+\frac{\pi}{6}=\frac{3\pi}{6}+\frac{\pi}{6}=\frac{4\pi}{6}=\frac{2\pi}{3}.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{2\pi}{3}$ ».`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=1+i$ :
$$\lvert z\rvert=\sqrt{1^2+1^2}=\sqrt2.$$

**Étape 2 — Calculer cosinus et sinus de l'argument.** 
$$\cos\alpha=\frac{1}{\sqrt2}=\frac{\sqrt2}{2},\qquad \sin\alpha=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}.$$

**Étape 3 — Reconnaître l'angle.** 
L'angle de $]-\pi\,;\,\pi]$ ayant ces cosinus et sinus est $\alpha=\frac{\pi}{4}$. Ainsi :
$$\frac{\alpha}{\pi}=\frac14=0{,}25.$$

> **Conclusion.** On a $\dfrac{\alpha}{\pi}=\boxed{0.25}$.`,
    r`**Étape 1 — Vérifier A et B.** 
La règle du produit donne $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ : A est vraie. La règle du quotient donne $\arg(z/z')\equiv\arg(z)-\arg(z')\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.** 
Comme $z\times\frac1z=1$ et $\arg(1)\equiv0\pmod{2\pi}$, on obtient $\arg(z)+\arg(1/z)\equiv0\pmod{2\pi}$, donc $\arg(1/z)\equiv-\arg(z)\pmod{2\pi}$ : C est vraie.

**Étape 3 — Éliminer D.** 
On a $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$, et non $\arg(z)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$ », la proposition B : « $\arg\left(\dfrac{z}{z'}\right)\equiv\arg(z)-\arg(z')\pmod{2\pi}$ » et la proposition C : « $\arg\left(\dfrac1z\right)\equiv-\arg(z)\pmod{2\pi}$ ».`,
    r`**Étape 1 — Situer $-i$.** 
Le nombre $-i$ a pour module $1$ et son point est sur l'axe des ordonnées négatives. Il s'écrit :
$$-i=\cos\left(-\frac{\pi}{2}\right)+i\sin\left(-\frac{\pi}{2}\right)=e^{-i\pi/2}.$$

**Étape 2 — Lire l'argument principal.** 
L'argument principal est $\alpha=-\frac{\pi}{2}$, qui appartient à $]-\pi\,;\,\pi]$.

**Étape 3 — Calculer le quotient.** 
$$\frac{\alpha}{\pi}=\frac{-\pi/2}{\pi}=-\frac12=-0{,}5.$$

> **Conclusion.** On a $\dfrac{\alpha}{\pi}=\boxed{-0.5}$.`,
    r`**Étape 1 — Traduire la condition.** 
Un nombre complexe $z$ non nul est imaginaire pur si et seulement s'il s'écrit $z=ib$ avec $b\in\mathbb{R}^*$.

**Étape 2 — Lire l'argument.** 
- Si $b>0$, alors $z$ a pour argument $\frac{\pi}{2}$ modulo $2\pi$.
- Si $b<0$, alors $z$ a pour argument $-\frac{\pi}{2}$ modulo $2\pi$.

**Étape 3 — Unifier les deux cas.** 
Les deux valeurs sont congrus à $\frac{\pi}{2}$ modulo $\pi$, puisque $-\frac{\pi}{2}=\frac{\pi}{2}-\pi$. Ainsi :
$$z\in i\mathbb{R}^*\iff\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\arg(z)\equiv\dfrac{\pi}{2}\pmod{\pi}$ ».`,
    r`**Étape 1 — Passer de $z$ à $-z$.** 
Multiplier $z$ par $-1$ revient à faire une rotation d'angle $\pi$ autour de l'origine. Donc :
$$\arg(-z)\equiv\arg(z)+\arg(-1)\pmod{2\pi}.$$

**Étape 2 — Utiliser $\arg(-1)\equiv\pi$.** 
$$\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. Sur le plan complexe, les points d'affixes $z$ et $-z$ sont symétriques par rapport à l'origine.

> **Conclusion.** La bonne réponse est la proposition B : « $\arg(z)+\pi$ ».`,
    r`**Étape 1 — Vérifier A.** 
La règle de la puissance donne $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$ pour tout entier $n$ : A est vraie.

**Étape 2 — Vérifier B et C.** 
Le conjugué change le signe de l'argument : $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ : B est vraie. L'opposé ajoute $\pi$ : $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$ : C est vraie.

**Étape 3 — Éliminer D.** 
Pour le produit, on additionne les arguments et non on les soustrait : $\arg(zz')\equiv\arg(z)+\arg(z')\pmod{2\pi}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg(z^n)\equiv n\arg(z)\pmod{2\pi}$ », la proposition B : « $\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}$ » et la proposition C : « $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$ ».`,
    r`**Étape 1 — Calculer le module.** 
Pour $z=-1+i$ :
$$\lvert z\rvert=\sqrt{(-1)^2+1^2}=\sqrt2.$$

**Étape 2 — Calculer cosinus et sinus.** 
$$\cos\alpha=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2},\qquad \sin\alpha=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}.$$

**Étape 3 — Reconnaître l'angle.** 
Le point est dans le deuxième quadrant. L'angle de $]-\pi\,;\,\pi]$ correspondant est $\alpha=\frac{3\pi}{4}$, donc :
$$\frac{\alpha}{\pi}=\frac34=0{,}75.$$

> **Conclusion.** On a $\dfrac{\alpha}{\pi}=\boxed{0.75}$.`,
    r`**Étape 1 — Appliquer la règle de la puissance.** 
Si $\arg(z)\equiv\frac{\pi}{6}\pmod{2\pi}$, alors :
$$\arg(z^3)\equiv3\arg(z)\equiv3\times\frac{\pi}{6}=\frac{\pi}{2}\pmod{2\pi}.$$

**Étape 2 — Identifier l'argument principal.** 
La valeur $\frac{\pi}{2}$ appartient à $]-\pi\,;\,\pi]$, donc $\beta=\frac{\pi}{2}$.

**Étape 3 — Calculer le quotient.** 
$$\frac{\beta}{\pi}=\frac{\pi/2}{\pi}=\frac12=0{,}5.$$
On peut vérifier que $z^3$ est un imaginaire pur de partie imaginaire positive.

> **Conclusion.** On a $\dfrac{\beta}{\pi}=\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser l'inverse.** 
Pour $z\ne0$ :
$$\arg\left(\frac1z\right)\equiv-\arg(z)\pmod{2\pi}.$$

**Étape 2 — Remplacer.** 
Comme $\arg(z)\equiv\frac{3\pi}{4}\pmod{2\pi}$ :
$$\arg\left(\frac1z\right)\equiv-\frac{3\pi}{4}\pmod{2\pi}.$$

**Étape 3 — Vérifier l'argument principal.** 
La valeur $-\frac{3\pi}{4}$ appartient à $]-\pi\,;\,\pi]$, c'est donc l'argument principal de $\frac1z$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\dfrac{3\pi}{4}$ ».`,
    r`**Étape 1 — Caractériser les réels.** 
Un nombre complexe non nul $z$ est réel si et seulement si son point est sur l'axe des abscisses.

**Étape 2 — Lire les arguments possibles.** 
- Si $z>0$, alors $\arg(z)\equiv0\pmod{2\pi}$.
- Si $z<0$, alors $\arg(z)\equiv\pi\pmod{2\pi}$.

**Étape 3 — Regrouper les deux cas.** 
Ces deux éventualités se résument par $\arg(z)\equiv0\pmod{\pi}$. La proposition A est correcte. Les imaginaires purs correspondent, eux, à $\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\arg(z)\equiv0\pmod{\pi}$ ».`,
    r`**Étape 1 — Relier les arguments de $z$ et $-z$.** 
On a $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$. Avec $\arg(z)\equiv\frac{\pi}{4}$ :
$$\arg(-z)\equiv\frac{\pi}{4}+\pi=\frac{5\pi}{4}\pmod{2\pi}.$$

**Étape 2 — Ramener dans $]-\pi\,;\,\pi]$.** 
On retranche $2\pi$ :
$$\frac{5\pi}{4}-2\pi=\frac{5\pi}{4}-\frac{8\pi}{4}=-\frac{3\pi}{4}.$$

**Étape 3 — Calculer le quotient.** 
L'argument principal est $\beta=-\frac{3\pi}{4}$, donc :
$$\frac{\beta}{\pi}=-\frac34=-0{,}75.$$

> **Conclusion.** On a $\dfrac{\beta}{\pi}=\boxed{-0.75}$.`,
    r`**Étape 1 — Vérifier A.** 
On a $\arg(\overline{z})\equiv-\arg(z)$ et $\arg(1/z)\equiv-\arg(z)$. Donc :
$$\arg\left(\frac{\overline{z}}{z}\right)\equiv-\arg(z)-\arg(z)=-2\arg(z)\pmod{2\pi}.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
L'opposé ajoute $\pi$ : $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$ : B est vraie. La caractérisation des imaginaires purs est $z\in i\mathbb{R}^*\iff\arg(z)\equiv\frac{\pi}{2}\pmod{\pi}$ : C est vraie.

**Étape 3 — Éliminer D.** 
Il n'existe pas de règle additive pour l'argument d'une somme : $\arg(z+z')$ n'est pas déterminé par $\arg(z)$ et $\arg(z')$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\arg\left(\dfrac{\overline{z}}{z}\right)\equiv-2\arg(z)\pmod{2\pi}$ », la proposition B : « $\arg(-z)\equiv\arg(z)+\pi\pmod{2\pi}$ » et la proposition C : « $z\in i\mathbb{R}^*\iff\arg(z)\equiv\dfrac{\pi}{2}\pmod{\pi}$ ».`,
    r`**Étape 1 — Utiliser la règle du produit.** 
$$\arg(z_1z_2)\equiv\arg(z_1)+\arg(z_2)\pmod{2\pi}.$$

**Étape 2 — Additionner les arguments donnés.** 
$$\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}.$$

**Étape 3 — Identifier l'argument principal.** 
La valeur $\frac{\pi}{2}$ appartient à $]-\pi\,;\,\pi]$, donc $\beta=\frac{\pi}{2}$ et :
$$\frac{\beta}{\pi}=\frac12=0{,}5.$$

> **Conclusion.** On a $\dfrac{\beta}{\pi}=\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser le conjugué.** 
Pour $z\ne0$ :
$$\arg(\overline{z})\equiv-\arg(z)\pmod{2\pi}.$$

**Étape 2 — Remplacer.** 
Comme $\arg(z)\equiv\frac{5\pi}{6}\pmod{2\pi}$ :
$$\arg(\overline{z})\equiv-\frac{5\pi}{6}\pmod{2\pi}.$$

**Étape 3 — Vérifier l'argument principal.** 
La valeur $-\frac{5\pi}{6}$ appartient à $]-\pi\,;\,\pi]$, c'est donc l'argument principal de $\overline{z}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\dfrac{5\pi}{6}$ ».`,
  ],
  "exp-complexes-geometrie-p11-s3": [
    r`**Étape 1 — Utiliser la formule d'addition.** 
$$\cos(2\theta)=\cos(\theta+\theta)=\cos\theta\cos\theta-\sin\theta\sin\theta=\cos^2\theta-\sin^2\theta.$$

**Étape 2 — Remplacer $\sin^2\theta$.** 
Comme $\sin^2\theta=1-\cos^2\theta$ :
$$\cos(2\theta)=\cos^2\theta-(1-\cos^2\theta)=2\cos^2\theta-1.$$

**Étape 3 — Conclure.** 
On obtient bien $\cos(2\theta)=2\cos^2\theta-1$. Les autres propositions correspondent à des signes ou des coefficients incorrects. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos^2\theta-1$ ».`,
    r`**Étape 1 — Choisir la formule adaptée.** 
On connaît $\cos\theta$ et on cherche $\cos(2\theta)$. On utilise :
$$\cos(2\theta)=2\cos^2\theta-1.$$

**Étape 2 — Calculer le carré.** 
$$\cos\theta=\frac12\quad\text{donc}\quad \cos^2\theta=\frac14.$$

**Étape 3 — Remplacer.** 
$$\cos(2\theta)=2\times\frac14-1=\frac12-1=-\frac12=-0{,}5.$$
L'hypothèse $\theta\in[0\,;\,\pi/2]$ donne $\theta=\frac{\pi}{3}$, et $\cos\frac{2\pi}{3}=-\frac12$, ce qui confirme le résultat.

> **Conclusion.** On a $\cos(2\theta)=\boxed{-0.5}$.`,
    r`**Étape 1 — Partir de la formule d'addition.** 
$$\sin(\theta+\theta)=\sin\theta\cos\theta+\cos\theta\sin\theta.$$

**Étape 2 — Réduire.** 
$$\sin(2\theta)=2\sin\theta\cos\theta.$$

**Étape 3 — Conclure.** 
La formule de duplication du sinus est vraie pour tout réel $\theta$. Elle peut aussi se déduire de la formule de Moivre en identifiant les parties imaginaires de $(\cos\theta+i\sin\theta)^2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $\cos(3\theta)$ comme somme.** 
$$\cos(3\theta)=\cos(2\theta+\theta)=\cos(2\theta)\cos\theta-\sin(2\theta)\sin\theta.$$

**Étape 2 — Remplacer par les formules de duplication.** 
$$\cos(3\theta)=(2\cos^2\theta-1)\cos\theta-2\sin^2\theta\cos\theta.$$

**Étape 3 — Simplifier en fonction de $\cos\theta$.** 
$$=2\cos^3\theta-\cos\theta-2(1-\cos^2\theta)\cos\theta=4\cos^3\theta-3\cos\theta.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $4\cos^3\theta-3\cos\theta$ ».`,
    r`**Étape 1 — Écrire la formule de duplication.** 
$$\sin(2\theta)=2\sin\theta\cos\theta.$$

**Étape 2 — Remplacer les valeurs.** 
$$\sin\theta=\frac35,\qquad \cos\theta=\frac45.$$

**Étape 3 — Calculer.** 
$$\sin(2\theta)=2\times\frac35\times\frac45=\frac{24}{25}=0{,}96.$$
On peut vérifier que $\cos(2\theta)=\cos^2\theta-\sin^2\theta=\frac{16}{25}-\frac{9}{25}=\frac{7}{25}$, et que $\sin^2(2\theta)+\cos^2(2\theta)=1$.

> **Conclusion.** On a $\sin(2\theta)=\boxed{0.96}$.`,
    r`**Étape 1 — Utiliser la duplication du cosinus.** 
$$\cos(2\theta)=2\cos^2\theta-1=1-2\sin^2\theta.$$

**Étape 2 — Isoler $\cos^2\theta$.** 
De $2\cos^2\theta-1=\cos(2\theta)$, on tire :
$$2\cos^2\theta=1+\cos(2\theta).$$

**Étape 3 — Diviser par $2$.** 
$$\cos^2\theta=\frac{1+\cos(2\theta)}{2}.$$
La proposition B est correcte. En remplaçant $\cos(2\theta)$ par $1-2\sin^2\theta$, on obtient de même $\sin^2\theta=\frac{1-\cos(2\theta)}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1+\cos(2\theta)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule de linéarisation.** 
$$\sin^2\theta=\frac{1-\cos(2\theta)}{2}.$$

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{6}$.** 
$$2\theta=\frac{\pi}{3},\qquad \cos\frac{\pi}{3}=\frac12.$$

**Étape 3 — Calculer.** 
$$\sin^2\frac{\pi}{6}=\frac{1-\frac12}{2}=\frac{\frac12}{2}=\frac14=0{,}25.$$
On peut vérifier directement que $\sin\frac{\pi}{6}=\frac12$, donc son carré vaut $\frac14$.

> **Conclusion.** On a $\sin^2\left(\dfrac{\pi}{6}\right)=\boxed{0.25}$.`,
    r`**Étape 1 — Vérifier A et B.** 
La formule de duplication $\cos(2\theta)=2\cos^2\theta-1$ donne $\cos^2\theta=\frac{1+\cos(2\theta)}{2}$ : A est vraie. De même, $\cos(2\theta)=1-2\sin^2\theta$ donne $\sin^2\theta=\frac{1-\cos(2\theta)}{2}$ : B est vraie.

**Étape 2 — Vérifier C.** 
La forme $\sin(2\theta)=2\sin\theta\cos\theta$ donne $\cos\theta\sin\theta=\frac{\sin(2\theta)}{2}$ : C est vraie.

**Étape 3 — Éliminer D.** 
La proposition D est fausse car $\cos^2\theta$ correspond à $\frac{1+\cos(2\theta)}{2}$, et non à $\frac{1-\cos(2\theta)}{2}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2\theta=\dfrac{1+\cos(2\theta)}{2}$ », la proposition B : « $\sin^2\theta=\dfrac{1-\cos(2\theta)}{2}$ » et la proposition C : « $\cos\theta\sin\theta=\dfrac{\sin(2\theta)}{2}$ ».`,
    r`**Étape 1 — Utiliser la formule en cosinus.** 
$$\cos(2\theta)=2\cos^2\theta-1.$$

**Étape 2 — Remplacer $\cos\theta=0{,}3$.** 
$$\cos^2\theta=0{,}3^2=0{,}09.$$

**Étape 3 — Calculer.** 
$$\cos(2\theta)=2\times0{,}09-1=0{,}18-1=-0{,}82.$$
On peut vérifier que $\sin^2\theta=1-0{,}09=0{,}91$ et que $\cos^2\theta-\sin^2\theta=0{,}09-0{,}91=-0{,}82$, ce qui redonne le même résultat.

> **Conclusion.** On a $\cos(2\theta)=\boxed{-0.82}$.`,
    r`**Étape 1 — Exprimer $\sin(3\theta)$.** 
$$\sin(3\theta)=\sin(2\theta+\theta)=\sin(2\theta)\cos\theta+\cos(2\theta)\sin\theta.$$

**Étape 2 — Remplacer par les formules de duplication.** 
$$\sin(3\theta)=2\sin\theta\cos^2\theta+(1-2\sin^2\theta)\sin\theta.$$

**Étape 3 — Simplifier en fonction de $\sin\theta$.** 
$$=2\sin\theta(1-\sin^2\theta)+\sin\theta-2\sin^3\theta=3\sin\theta-4\sin^3\theta.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $3\sin\theta-4\sin^3\theta$ ».`,
    r`**Étape 1 — Additionner les exponentielles conjuguées.** 
On sait que :
$$e^{i\theta}=\cos\theta+i\sin\theta,\qquad e^{-i\theta}=\cos\theta-i\sin\theta.$$

**Étape 2 — Ajouter.** 
$$e^{i\theta}+e^{-i\theta}=(\cos\theta+i\sin\theta)+(\cos\theta-i\sin\theta)=2\cos\theta.$$

**Étape 3 — Isoler le cosinus.** 
En divisant par $2$ :
$$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}.$$
La proposition B est correcte. La formule analogue pour le sinus est $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{e^{i\theta}+e^{-i\theta}}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
En posant $p=\frac{p+q}{2}+\frac{p-q}{2}$ et $q=\frac{p+q}{2}-\frac{p-q}{2}$, la formule d'addition donne $\cos p+\cos q=2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ : A est vraie. De même, $\cos p-\cos q=-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}$ : B est vraie.

**Étape 2 — Vérifier C.** 
La formule d'addition du sinus donne $\sin p+\sin q=2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$ : C est vraie.

**Étape 3 — Éliminer D.** 
La formule correcte est $\sin p-\sin q=2\sin\frac{p-q}{2}\cos\frac{p+q}{2}$, avec un sinus et non un cosinus en premier facteur. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos p+\cos q=2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$ », la proposition B : « $\cos p-\cos q=-2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$ » et la proposition C : « $\sin p+\sin q=2\sin\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$ ».`,
    r`**Étape 1 — Utiliser la formule de linéarisation.** 
$$\cos\theta\sin\theta=\frac{\sin(2\theta)}{2}.$$

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{12}$.** 
$$2\theta=\frac{\pi}{6},\qquad \sin\frac{\pi}{6}=\frac12.$$

**Étape 3 — Calculer.** 
$$\cos\frac{\pi}{12}\sin\frac{\pi}{12}=\frac{\frac12}{2}=\frac14=0{,}25.$$
On peut vérifier avec la formule de duplication : $\sin\frac{\pi}{6}=2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$, d'où le produit égal à $\frac14$.

> **Conclusion.** On a $\cos\left(\dfrac{\pi}{12}\right)\sin\left(\dfrac{\pi}{12}\right)=\boxed{0.25}$.`,
    r`**Étape 1 — Écrire la formule de linéarisation du cube.** 
$$\cos^3\theta=\frac{3\cos\theta+\cos(3\theta)}{4}.$$

**Étape 2 — Remplacer $\theta$ par $\frac{\pi}{3}$.** 
$$\cos\frac{\pi}{3}=\frac12,\qquad \cos(3\theta)=\cos\pi=-1.$$

**Étape 3 — Calculer.** 
$$\cos^3\frac{\pi}{3}=\frac{3\times\frac12+(-1)}{4}=\frac{\frac32-1}{4}=\frac{\frac12}{4}=\frac18=0{,}125.$$
On vérifie directement : $\cos\frac{\pi}{3}=\frac12$, donc son cube vaut $\frac18$.

> **Conclusion.** On a $\cos^3\left(\dfrac{\pi}{3}\right)=\boxed{0.125}$.`,
    r`**Étape 1 — Reconnaître une combinaison linéaire.** 
On cherche $R>0$ et $\varphi$ tels que :
$$a\cos\theta+b\sin\theta=R\cos(\theta-\varphi)=R\cos\theta\cos\varphi+R\sin\theta\sin\varphi.$$

**Étape 2 — Identifier.** 
Par identification : $R\cos\varphi=a$ et $R\sin\varphi=b$.

**Étape 3 — Calculer $R$.** 
En élevant au carré et en additionnant :
$$R^2(\cos^2\varphi+\sin^2\varphi)=a^2+b^2,$$
donc $R=\sqrt{a^2+b^2}$, puisque $R>0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Utiliser le cercle trigonométrique.** 
Deux angles ont le même cosinus si et seulement si leurs points associés sur le cercle trigonométrique ont la même abscisse.

**Étape 2 — Écrire les deux possibilités.** 
Cela se produit lorsque $\theta\equiv\theta_0\pmod{2\pi}$ ou lorsque $\theta\equiv-\theta_0\pmod{2\pi}$.

**Étape 3 — Conclure.** 
Ainsi :
$$\cos\theta=\cos\theta_0\iff\theta\equiv\theta_0\ \text{ou}\ \theta\equiv-\theta_0\pmod{2\pi}.$$
La proposition D est correcte. Pour le sinus, on obtiendrait $\theta\equiv\theta_0$ ou $\theta\equiv\pi-\theta_0\pmod{2\pi}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\theta\equiv\theta_0$ ou $\theta\equiv-\theta_0\pmod{2\pi}$ ».`,
    r`**Étape 1 — Résoudre dans un tour.** 
Dans $[0\,;\,2\pi[$, les angles dont le cosinus vaut $\frac12$ sont :
$$\theta=\frac{\pi}{3}\qquad\text{et}\qquad \theta=2\pi-\frac{\pi}{3}=\frac{5\pi}{3}.$$

**Étape 2 — Vérifier qu'il n'y en a pas d'autres.** 
Sur un intervalle de longueur $2\pi$, une équation $\cos\theta=c$ avec $-1<c<1$ possède exactement deux solutions, symétriques par rapport à l'axe des abscisses.

**Étape 3 — Conclure.** 
Il y a donc exactement $2$ solutions dans $[0\,;\,2\pi[$. On peut aussi les écrire $\pm\frac{\pi}{3}$ modulo $2\pi$.

> **Conclusion.** Le nombre de solutions vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Sur le cercle trigonométrique, $\cos\theta=\cos\theta_0$ équivaut à $\theta\equiv\pm\theta_0\pmod{2\pi}$ : A est vraie. De même, $\sin\theta=\sin\theta_0$ équivaut à $\theta\equiv\theta_0$ ou $\theta\equiv\pi-\theta_0\pmod{2\pi}$ : B est vraie.

**Étape 2 — Vérifier C.** 
La formule d'addition du cosinus est $\cos(\theta+\theta')=\cos\theta\cos\theta'-\sin\theta\sin\theta'$ : C est vraie.

**Étape 3 — Éliminer D.** 
La formule correcte pour le sinus est $\sin(\theta+\theta')=\sin\theta\cos\theta'+\cos\theta\sin\theta'$, avec un signe plus. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\theta=\cos\theta_0\iff\theta\equiv\pm\theta_0\pmod{2\pi}$ », la proposition B : « $\sin\theta=\sin\theta_0\iff\theta\equiv\theta_0$ ou $\theta\equiv\pi-\theta_0\pmod{2\pi}$ » et la proposition C : « $\cos(\theta+\theta')=\cos\theta\cos\theta'-\sin\theta\sin\theta'$ ».`,
    r`**Étape 1 — Appliquer la formule de factorisation.** 
$$\cos p-\cos q=-2\sin\frac{p+q}{2}\sin\frac{p-q}{2}.$$
Ici $p=\frac{\pi}{3}$ et $q=\frac{2\pi}{3}$.

**Étape 2 — Calculer les demi-sommes et demi-différences.** 
$$\frac{p+q}{2}=\frac{\frac{\pi}{3}+\frac{2\pi}{3}}{2}=\frac{\pi}{2},\qquad \frac{p-q}{2}=\frac{\frac{\pi}{3}-\frac{2\pi}{3}}{2}=-\frac{\pi}{6}.$$

**Étape 3 — Calculer.** 
$$-2\sin\frac{\pi}{2}\sin\left(-\frac{\pi}{6}\right)=-2\times1\times\left(-\frac12\right)=1.$$
On vérifie directement : $\cos\frac{\pi}{3}-\cos\frac{2\pi}{3}=\frac12-\left(-\frac12\right)=1$.

> **Conclusion.** On a $\cos\left(\dfrac{\pi}{3}\right)-\cos\left(\dfrac{2\pi}{3}\right)=\boxed{1}$.`,
    r`**Étape 1 — Écrire $\cos^4\theta=(\cos^2\theta)^2$.** 
La formule de linéarisation donne :
$$\cos^2\theta=\frac{1+\cos(2\theta)}{2}.$$

**Étape 2 — Élever au carré et linéariser.** 
$$\cos^4\theta=\frac14\left(1+2\cos(2\theta)+\cos^2(2\theta)\right).$$
Or $\cos^2(2\theta)=\frac{1+\cos(4\theta)}{2}$.

**Étape 3 — Regrouper.** 
$$\cos^4\theta=\frac14\left(1+2\cos(2\theta)+\frac{1+\cos(4\theta)}{2}\right)=\frac{3+4\cos(2\theta)+\cos(4\theta)}{8}.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{3+4\cos(2\theta)+\cos(4\theta)}{8}$ ».`,
  ],
  "exp-complexes-geometrie-p11-s4": [
    r`**Étape 1 — Utiliser la formule des racines $n$-ièmes.** 
Pour $n\ge2$, les racines $n$-ièmes de l'unité sont :
$$\omega_k=e^{i\frac{2k\pi}{n}},\qquad k=0,1,\dots,n-1.$$

**Étape 2 — Compter les solutions.** 
Ici $n=5$, donc $k$ prend les valeurs $0,1,2,3,4$. Cela donne cinq nombres complexes distincts sur le cercle unité.

**Étape 3 — Conclure.** 
L'équation $z^5=1$ possède exactement $5$ solutions distinctes dans $\mathbb{C}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Écrire l'équation sous forme exponentielle.** 
Le nombre $8$ s'écrit $8=8e^{i0}$, avec $r_0=8$ et $\theta_0=0$.

**Étape 2 — Appliquer la formule du module.** 
Les racines cubiques de $z_0=r_0e^{i\theta_0}$ ont pour module $r_0^{1/3}$. Donc ici :
$$r=8^{1/3}.$$

**Étape 3 — Calculer.** 
$$8^{1/3}=2,$$
car $2^3=8$. Les trois racines cubiques de $8$ sont $2$, $2e^{2i\pi/3}$ et $2e^{4i\pi/3}$ ; elles ont toutes pour module $2$.

> **Conclusion.** Le module vaut $\boxed{2}$.`,
    r`**Étape 1 — Écrire les racines $n$-ièmes de l'unité.** 
Elles sont données par :
$$\omega_k=e^{i\frac{2k\pi}{n}},\qquad k=0,1,\dots,n-1.$$

**Étape 2 — Reconnaître les sommets d'un polygone.** 
Tous les $\omega_k$ ont pour module $1$ : ils sont sur le cercle unité. Leurs arguments augmentent de $\frac{2\pi}{n}$ à chaque pas.

**Étape 3 — Conclure.** 
Les points d'affixes $\omega_k$ sont donc les sommets d'un $n$-gone régulier inscrit dans le cercle unité. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule avec $n=4$.** 
Les racines quatrièmes de l'unité sont :
$$\omega_k=e^{i\frac{2k\pi}{4}}=e^{ik\pi/2},\qquad k=0,1,2,3.$$

**Étape 2 — Expliciter les quatre valeurs.** 
$$\omega_0=1,\qquad \omega_1=i,\qquad \omega_2=-1,\qquad \omega_3=-i.$$

**Étape 3 — Comparer aux propositions.** 
L'ensemble complet est donc $\{1,i,-1,-i\}$. La proposition A est correcte. Les autres listes sont incomplètes ou contiennent $j$, racine cubique et non quatrième.

> **Conclusion.** La bonne réponse est la proposition A : « $\{1,i,-1,-i\}$ ».`,
    r`**Étape 1 — Reconnaître une équation $z^n=z_0$.** 
L'équation $z^5=1$ est de la forme $z^n=z_0$ avec $n=5$ et $z_0=1$.

**Étape 2 — Rappeler le nombre de solutions.** 
Pour tout complexe non nul $z_0$, l'équation $z^n=z_0$ possède exactement $n$ solutions distinctes dans $\mathbb{C}$.

**Étape 3 — Appliquer.** 
Pour $n=5$, il y a donc $5$ solutions distinctes. Ce sont les racines cinquièmes de l'unité $\omega_k=e^{2ik\pi/5}$, $k=0,1,2,3,4$.

> **Conclusion.** Le nombre de solutions vaut $\boxed{5}$.`,
    r`**Étape 1 — Connaître les racines cubiques de l'unité.** 
Ce sont :
$$1,\qquad j=-\frac12+i\frac{\sqrt3}{2},\qquad j^2=-\frac12-i\frac{\sqrt3}{2}.$$

**Étape 2 — Vérifier les propositions.** 
Les nombres $1$, $j$ et $j^2$ vérifient bien $z^3=1$. En revanche, $i^3=-i\ne1$.

**Étape 3 — Conclure.** 
Le nombre $i$ n'est pas une racine cubique de l'unité ; c'est une racine quatrième. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $i$ ».`,
    r`**Étape 1 — Écrire $j$ sous forme algébrique.** 
$$j=-\frac12+i\frac{\sqrt3}{2}.$$

**Étape 2 — Utiliser la formule du module.** 
$$\lvert j\rvert=\sqrt{\left(-\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2}.$$

**Étape 3 — Calculer.** 
$$\lvert j\rvert=\sqrt{\frac14+\frac34}=\sqrt{1}=1.$$
On peut aussi remarquer que $j=e^{2i\pi/3}$, donc $\lvert j\rvert=1$ : le point d'affixe $j$ appartient au cercle trigonométrique et à la racine cubique de l'unité de partie imaginaire positive.

> **Conclusion.** Le module vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Les racines $n$-ièmes de l'unité forment une suite géométrique de raison $e^{2i\pi/n}\ne1$ et de somme nulle pour $n\ge2$ : A est vraie. Leur produit vaut $\omega^{0+1+\cdots+(n-1)}=e^{i\pi(n-1)}=(-1)^{n-1}$ : B est vraie.

**Étape 2 — Vérifier C.** 
Les $\omega_k$ sont exactement les racines du polynôme $z^n-1$, donc $z^n-1=\prod_{k=0}^{n-1}(z-\omega_k)$ : C est vraie.

**Étape 3 — Éliminer D.** 
Il y a exactement $n$ racines $n$-ièmes distinctes de l'unité, et non $n+1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\sum_{k=0}^{n-1}\omega_k=0$ », la proposition B : « $\displaystyle\prod_{k=0}^{n-1}\omega_k=(-1)^{n-1}$ » et la proposition C : « $z^n-1=\displaystyle\prod_{k=0}^{n-1}(z-\omega_k)$ ».`,
    r`**Étape 1 — Utiliser les racines cubiques de l'unité.** 
Les trois racines cubiques de l'unité sont $1$, $j$ et $j^2$, où $j=e^{2i\pi/3}$.

**Étape 2 — Utiliser la somme des racines.** 
Pour $n=3$, la somme des racines $n$-ièmes de l'unité est nulle :
$$1+j+j^2=0.$$

**Étape 3 — Vérifier directement.** 
On peut aussi calculer $j^2=\overline{j}=-\frac12-i\frac{\sqrt3}{2}$, puis :
$$1+\left(-\frac12+i\frac{\sqrt3}{2}\right)+\left(-\frac12-i\frac{\sqrt3}{2}\right)=0.$$

> **Conclusion.** La somme vaut $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître $j$ comme racine cubique de l'unité.** 
On a $j=e^{2i\pi/3}$, donc $j$ vérifie $j^3=1$.

**Étape 2 — Vérifier par le calcul.** 
$$j^3=(e^{2i\pi/3})^3=e^{2i\pi}=1.$$

**Étape 3 — Conclure.** 
La proposition A est correcte. On peut aussi calculer $j^2=-\frac12-i\frac{\sqrt3}{2}$, puis multiplier par $j$ pour retrouver $1$. Plus simplement, $j$ est une racine cubique de l'unité, donc son cube vaut $1$ par définition.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Écrire $i$ sous forme exponentielle.** 
$$i=e^{i\pi/2}.$$

**Étape 2 — Appliquer la formule des racines cubiques.** 
Les solutions de $z^3=i$ ont pour arguments :
$$\frac{\frac{\pi}{2}+2k\pi}{3}=\frac{\pi}{6}+\frac{2k\pi}{3},\qquad k=0,1,2.$$

**Étape 3 — Calculer les trois arguments.** 
- $k=0$ : $\frac{\pi}{6}$.
- $k=1$ : $\frac{\pi}{6}+\frac{2\pi}{3}=\frac{5\pi}{6}$.
- $k=2$ : $\frac{\pi}{6}+\frac{4\pi}{3}=\frac{9\pi}{6}=\frac{3\pi}{2}$.

La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\pi}{6},\ \dfrac{5\pi}{6},\ \dfrac{3\pi}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Comme $j=e^{2i\pi/3}$, on a $j^3=e^{2i\pi}=1$ : A est vraie. Son conjugué est $\overline{j}=e^{-2i\pi/3}=e^{4i\pi/3}=j^2$ : B est vraie.

**Étape 2 — Vérifier C.** 
La somme des racines cubiques de l'unité est nulle, donc $1+j+j^2=0$ : C est vraie.

**Étape 3 — Éliminer D.** 
La partie imaginaire de $j$ vaut $\frac{\sqrt3}{2}\ne0$, donc $j$ n'est pas réel. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $j^3=1$ », la proposition B : « $j^2=\overline{j}$ » et la proposition C : « $1+j+j^2=0$ ».`,
    r`**Étape 1 — Écrire $16$ sous forme exponentielle.** 
$$16=16e^{i0},\qquad r_0=16,\qquad \theta_0=0.$$

**Étape 2 — Appliquer la formule du module.** 
Les racines quatrièmes de $z_0$ ont pour module :
$$r=r_0^{1/4}=16^{1/4}.$$

**Étape 3 — Calculer.** 
$$16^{1/4}=(2^4)^{1/4}=2.$$
Les quatre solutions de $z^4=16$ sont $2$, $2i$, $-2$ et $-2i$ ; toutes ont bien pour module $2$.

> **Conclusion.** Le module commun vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la formule du produit.** 
Pour les racines $n$-ièmes de l'unité :
$$\prod_{k=0}^{n-1}\omega_k=(-1)^{n-1}.$$

**Étape 2 — Appliquer avec $n=4$.** 
$$\prod_{k=0}^{3}\omega_k=(-1)^{4-1}=(-1)^3=-1.$$

**Étape 3 — Vérifier directement.** 
Les racines quatrièmes sont $1,i,-1,-i$, et :
$$1\times i\times(-1)\times(-i)=i\times i=-1.$$
Le résultat est cohérent.

> **Conclusion.** Le produit vaut $\boxed{-1}$.`,
    r`**Étape 1 — Lister les racines cubiques de l'unité.** 
Ce sont :
$$1,\qquad j=e^{2i\pi/3},\qquad j^2=e^{4i\pi/3}.$$

**Étape 2 — Utiliser la somme des racines.** 
Pour $n=3$, la somme des racines $n$-ièmes de l'unité est nulle :
$$1+j+j^2=0.$$

**Étape 3 — Conclure.** 
La somme vaut $0$. La proposition C est correcte. Géométriquement, les trois points forment un triangle équilatéral centré à l'origine, donc leur barycentre est l'origine.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Utiliser la formule du produit.** 
Pour les racines $n$-ièmes de l'unité :
$$\prod_{k=0}^{n-1}\omega_k=(-1)^{n-1}.$$

**Étape 2 — Appliquer avec $n=3$.** 
$$\prod_{k=0}^{2}\omega_k=(-1)^{3-1}=(-1)^2=1.$$

**Étape 3 — Vérifier directement.** 
Les racines sont $1$, $j$ et $j^2$. Leur produit vaut $1\times j\times j^2=j^3=1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.** 
La fonction $x\mapsto x^3$ est strictement croissante sur $\mathbb{R}$, donc elle est injective. L'équation $x^3=-27$ possède une unique solution réelle.

**Étape 2 — Chercher la solution.** 
On remarque que $(-3)^3=(-3)\times(-3)\times(-3)=-27$.

**Étape 3 — Conclure.** 
La racine réelle est donc $-3$. Les deux autres racines de $z^3=-27$ sont complexes non réelles, obtenues en multipliant $-3$ par $j$ et $j^2$.

> **Conclusion.** La racine réelle vaut $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A et B.** 
La somme des racines quatrièmes de l'unité est nulle : $1+i-1-i=0$. A est vraie. Leur produit vaut $(-1)^{4-1}=-1$ : B est vraie.

**Étape 2 — Vérifier C.** 
Les racines quatrièmes de l'unité sont $1,i,-1,-i$, donc :
$$z^4-1=(z-1)(z-i)(z+1)(z+i).$$
C est vraie.

**Étape 3 — Éliminer D.** 
Le produit vaut $-1$ et non $1$, comme le confirme le calcul direct $1\times i\times(-1)\times(-i)=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Leur somme est nulle. », la proposition B : « Leur produit vaut $-1$. » et la proposition C : « $z^4-1=(z-1)(z-i)(z+1)(z+i)$. ».`,
    r`**Étape 1 — Utiliser la formule du produit.** 
Pour les racines $n$-ièmes de l'unité :
$$\prod_{k=0}^{n-1}\omega_k=(-1)^{n-1}.$$

**Étape 2 — Appliquer avec $n=5$.** 
$$\prod_{k=0}^{4}\omega_k=(-1)^{5-1}=(-1)^4=1.$$

**Étape 3 — Vérifier par les arguments.** 
La somme des arguments des racines cinquièmes est $\frac{2\pi}{5}(0+1+2+3+4)=\frac{2\pi}{5}\times10=4\pi$, et $e^{i4\pi}=1$. Le produit est donc bien $1$.

> **Conclusion.** Le produit vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
Pour $n\ge2$, l'équation $z^n=1$ possède exactement $n$ racines distinctes : A est vraie. Leur somme est nulle : B est vraie.

**Étape 2 — Vérifier D.** 
Les $\omega_k$ sont les racines du polynôme $z^n-1$, donc $z^n-1=\prod_{k=0}^{n-1}(z-\omega_k)$ : D est vraie.

**Étape 3 — Éliminer C.** 
Le produit vaut $(-1)^{n-1}$ et non toujours $1$. Par exemple, pour $n=2$, les racines sont $1$ et $-1$, dont le produit vaut $-1$. C est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Leur produit vaut toujours $1$. ».`,
  ],
};
