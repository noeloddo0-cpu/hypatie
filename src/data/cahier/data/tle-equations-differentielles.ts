import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-equations-differentielles (Équations différentielles). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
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
