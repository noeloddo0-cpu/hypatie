import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-logique (Logique et démonstration). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-logique-p0-s0": [
    { title: r`Reconnaître une proposition`, prompt: r`Parmi les quatre énoncés suivants, lequel est une proposition au sens mathématique ?`, type: "qcm", options: [r`$x > 7$`, r`$3x - 1 = 5$`, r`$n$ est un multiple de $3$.`, r`$11$ est un nombre premier.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Valeur de vérité d'une conjonction`, prompt: r`On considère la proposition « $9$ est impair et $7$ est premier. » Est-elle vraie ou fausse ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Négation d'une inégalité`, prompt: r`Quelle est la négation de la proposition « $x \le 5$ » ?`, type: "qcm", options: [r`$x < 5$`, r`$x \ge 5$`, r`$x \neq 5$`, r`$x > 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Valeur de vérité de quatre propositions`, prompt: r`Parmi les quatre propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$12$ est pair et $9$ est premier.`, r`$12$ est pair ou $9$ est premier.`, r`$8$ est impair ou $15$ est multiple de $5$.`, r`$7$ est pair et $7$ est premier.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 1 },
    { title: r`Négation d'une disjonction`, prompt: r`Quelle est la négation de la proposition « $x \ge 2$ ou $y < 5$ » ?`, type: "qcm", options: [r`$x < 2$ ou $y \ge 5$`, r`$x \ge 2$ et $y < 5$`, r`$x < 2$ et $y \ge 5$`, r`$x < 2$ et $y > 5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Évaluer conjonction, disjonction et négations`, prompt: r`On considère $P$ : « $4$ divise $12$ » et $Q$ : « $9$ est pair ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P \land Q$ est vraie.`, r`$P \lor Q$ est vraie.`, r`$\neg P$ est vraie.`, r`$\neg Q$ est vraie.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Compter les propositions vraies`, prompt: r`On considère les quatre propositions suivantes :
$P_1$ : « $5$ est impair ou $10$ est pair. »
$P_2$ : « $5$ est pair et $10$ est impair. »
$P_3$ : « $7$ est premier et $21$ est multiple de $3$. »
$P_4$ : « $4$ est impair ou $9$ est multiple de $2$. »
Combien de ces propositions sont vraies ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Traduire « ni ... ni ... »`, prompt: r`Vrai ou faux : la proposition « $14$ n'est ni impair ni multiple de $7$ » est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Négation d'une conjonction d'inégalités`, prompt: r`Quelle est la négation de la proposition « $x > 1$ et $y \le 4$ » ?`, type: "qcm", options: [r`$x \le 1$ et $y > 4$`, r`$x \le 1$ ou $y > 4$`, r`$x < 1$ ou $y \ge 4$`, r`$x > 1$ ou $y \le 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Combien de propositions composées sont vraies`, prompt: r`Soient $P$, $Q$ et $R$ les propositions suivantes :
$P$ : « $10$ est multiple de $3$ » ;
$Q$ : « $10$ est pair » ;
$R$ : « $10$ est premier ».
Parmi les quatre propositions suivantes, combien sont vraies ?
a. $P \lor Q$
b. $\neg Q \lor R$
c. $\neg(P \lor R)$
d. $(\neg P) \land Q \land (\neg R)$`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Évaluer des propositions parenthésées`, prompt: r`On donne $P$ vraie, $Q$ fausse et $R$ vraie. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(\neg P) \land Q$`, r`$\neg(P \land Q)$`, r`$\neg P \lor (Q \land R)$`, r`$\neg(P \lor Q) \lor R$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Comparer deux négations`, prompt: r`Vrai ou faux : les propositions $\neg(P \land Q)$ et $(\neg P) \land Q$ ont toujours la même valeur de vérité, quelles que soient les propositions $P$ et $Q$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Traduire « ni P ni Q » avec une négation`, prompt: r`Parmi les propositions suivantes, laquelle est équivalente à « ni $P$ ni $Q$ » ?`, type: "qcm", options: [r`$\neg(P \lor Q)$`, r`$\neg P \lor \neg Q$`, r`$P \land Q$`, r`$(\neg P) \land Q$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Interpréter un règlement avec « ou »`, prompt: r`Un règlement indique : « L'adhérent peut emprunter un roman ou il peut emprunter une bande dessinée. » On note $P$ : « L'adhérent peut emprunter un roman », $Q$ : « L'adhérent peut emprunter une bande dessinée » et $S$ la proposition énoncée par le règlement. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$S$ s'écrit $P \lor Q$.`, r`$S$ est fausse si $P$ et $Q$ sont vraies.`, r`La négation de $S$ est $\neg P \land \neg Q$.`, r`La négation de $S$ est $\neg P \lor \neg Q$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Déduire des valeurs de vérité`, prompt: r`On sait que la proposition $P \land Q$ est vraie et que la proposition $\neg P \lor R$ est fausse. On considère les quatre propositions suivantes :
a. $\neg P \lor Q$
b. $P \land \neg R$
c. $\neg(P \lor Q) \land R$
d. $(\neg Q \lor R) \land P$
Combien sont vraies ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Déduire une conjonction d'hypothèses`, prompt: r`On considère trois propositions $P$, $Q$ et $R$. On sait que $P \lor Q$ est vraie, que $P \land Q$ est fausse et que $\neg P \land R$ est vraie. Vrai ou faux : la proposition $Q \land R$ est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Compter les entiers vérifiant une proposition composée`, prompt: r`Pour combien d'entiers $n$ tels que $1 \le n \le 30$ la proposition « ($n$ est pair ou $n$ est multiple de $3$) et $n$ n'est pas multiple de $6$ » est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Raisonner par l'absurde avec des disjonctions`, prompt: r`On considère trois propositions $P$, $Q$ et $R$. On sait que $P \lor Q$ est vraie, que $\neg P \lor R$ est vraie et que $Q \land \neg R$ est fausse. Vrai ou faux : la proposition $P \lor R$ est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Compter les entiers rendant une négation fausse`, prompt: r`On note $A$ : « $n$ est pair et $n$ est multiple de $5$ » et $B$ : « $n$ est impair et $n$ est multiple de $3$ ». Pour combien d'entiers $n$ compris entre $1$ et $60$ la proposition $\neg(A \lor B)$ est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 6 },
    { title: r`Déterminer les affirmations nécessaires`, prompt: r`On considère trois propositions $P$, $Q$ et $R$. On sait que $P \lor Q$ est vraie, que $Q \land R$ est fausse et que $\neg P \lor R$ est vraie. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une seule de $P$ et $Q$ est vraie.`, r`$P$ et $R$ ont même valeur.`, r`$Q$ est toujours vraie.`, r`$P \land Q$ est fausse.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-logique-p0-s1": [
    { title: r`Négation d'une disjonction d'inégalités`, prompt: r`La négation de la proposition « $x \leq -2$ ou $x > 5$ » est :`, type: "qcm", options: [r`$x > -2$ ou $x \leq 5$`, r`$x \geq -2$ et $x < 5$`, r`$x > -2$ et $x \leq 5$`, r`$x < -2$ et $x \geq 5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Taille d'une table de vérité`, prompt: r`Combien de lignes comporte la table de vérité d'une proposition composée faisant intervenir $4$ propositions élémentaires distinctes ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Double négation`, prompt: r`Quelle proposition est logiquement équivalente à $\neg(\neg P)$ ?`, type: "qcm", options: [r`$\neg P$`, r`$P$`, r`$P \land \neg P$`, r`$P \lor \neg P$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propositions toujours vraies`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies quelle que soit la valeur de vérité de $P$ ?`, type: "multi", options: [r`$P \lor \neg P$`, r`$P \land \neg P$`, r`$\neg(P \land \neg P)$`, r`$\neg(P \lor \neg P)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Négation d'une conjonction avec inégalité`, prompt: r`La négation de la proposition « $x \neq 3$ et $x \leq 7$ » est :`, type: "qcm", options: [r`$x = 3$ ou $x > 7$`, r`$x = 3$ et $x > 7$`, r`$x \neq 3$ ou $x > 7$`, r`$x = 3$ ou $x \geq 7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Lignes vraies d'une conjonction`, prompt: r`Pour combien des $8$ lignes de la table de vérité la proposition $P \land (Q \lor \neg R)$ est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Reconnaître les lois de De Morgan`, prompt: r`Parmi les équivalences suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$`, r`$\neg(P \land Q) \equiv (\neg P) \land (\neg Q)$`, r`$\neg(P \land \neg Q) \equiv (\neg P) \lor Q$`, r`$\neg(P \lor Q) \equiv (\neg P) \lor (\neg Q)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur une négation de disjonction`, prompt: r`Vrai ou faux : les propositions $\neg(P \lor Q)$ et $(\neg P) \lor (\neg Q)$ sont logiquement équivalentes. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Négation d'une conjonction imbriquée`, prompt: r`La proposition $\neg\big(P \land \neg(Q \lor R)\big)$ est logiquement équivalente à :`, type: "qcm", options: [r`$\neg P \land (Q \lor R)$`, r`$\neg P \lor (Q \land R)$`, r`$\neg P \lor \neg(Q \lor R)$`, r`$\neg P \lor Q \lor R$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distributivité et commutativité`, prompt: r`Parmi les propositions suivantes, lesquelles sont logiquement équivalentes à $P \land (Q \lor R)$ ?`, type: "multi", options: [r`$(P \land Q) \lor (P \land R)$`, r`$(P \lor Q) \land (P \lor R)$`, r`$(Q \land P) \lor (R \land P)$`, r`$P \land (R \lor Q)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Longueur de l'intervalle nié`, prompt: r`Soit $P(x)$ la proposition « $x \leq -2$ ou $x \geq 3$ ». L'ensemble des réels $x$ pour lesquels $\neg P(x)$ est vraie est un intervalle. Quelle est sa longueur ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Simplifier une négation`, prompt: r`Quelle est la forme la plus simple de la proposition $\neg(\neg P \lor Q)$ ?`, type: "qcm", options: [r`$P \land \neg Q$`, r`$\neg P \land Q$`, r`$P \lor \neg Q$`, r`$\neg P \lor Q$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Lois logiques dérivées`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies quelles que soient les propositions $P$, $Q$ et $R$ ?`, type: "multi", options: [r`$P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$`, r`$P \land (Q \lor P) \equiv P$`, r`$(P \land Q) \lor (P \land \neg Q) \equiv P$`, r`$P \lor (Q \land \neg Q) \equiv \neg P$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Simplification par distributivité`, prompt: r`La proposition $\neg(P \land Q) \lor (P \land \neg Q)$ est logiquement équivalente à :`, type: "qcm", options: [r`$P \land \neg Q$`, r`$\neg(P \lor Q)$`, r`$\neg P \lor \neg Q$`, r`$\neg P \land \neg Q$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les lignes vraies d'une disjonction`, prompt: r`Pour combien des $8$ lignes de la table de vérité la proposition $(P \land \neg Q \land R) \lor (Q \land \neg R)$ est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Équivalence avec une double négation`, prompt: r`Vrai ou faux : les propositions $\neg(P \land Q) \land R$ et $\neg\big((P \land Q) \lor \neg R\big)$ sont logiquement équivalentes. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Simplification d'une disjonction`, prompt: r`La proposition $\neg(P \lor Q) \lor (P \land \neg Q)$ est logiquement équivalente à :`, type: "qcm", options: [r`$\neg P$`, r`$\neg Q$`, r`$P \land \neg Q$`, r`$\neg(P \land Q)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Lignes vraies d'une triple disjonction`, prompt: r`Pour combien des $8$ lignes de la table de vérité la proposition $(P \land Q) \lor (\neg P \land R) \lor (Q \land \neg R)$ est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Deux propositions jumelles`, prompt: r`Pour des propositions $P$ et $Q$, on pose $F = \neg(P \land Q) \land (P \lor Q)$ et $G = (P \land \neg Q) \lor (\neg P \land Q)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F$ et $G$ ont la même table de vérité.`, r`$F \equiv \neg(P \land Q)$.`, r`$F$ est fausse exactement lorsque $P$ et $Q$ ont des valeurs de vérité différentes.`, r`$G$ est vraie exactement lorsque $P$ et $Q$ ont des valeurs de vérité différentes.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
    { title: r`Dénombrer les lignes vraies sur seize`, prompt: r`Pour combien des $16$ lignes de la table de vérité la proposition $(P \lor Q) \land (R \lor S) \land \neg(P \land Q)$ est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "1re-logique-p0-s2": [
    { title: r`Reconnaître une proposition vraie`, prompt: r`Parmi les quatre propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\exists x \in \mathbb{Q},\; x^2 = 3$`, r`$\forall x \in \mathbb{R},\; x^2 \ge x$`, r`$\forall x \in \mathbb{R},\; (x-3)^2 \ge 0$`, r`$\exists! x \in \mathbb{R},\; x^2 = 9$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Unique solution d'une équation du premier degré`, prompt: r`Justifier que la proposition $\exists! x \in \mathbb{R},\; 4x + 20 = 0$ est vraie, puis donner l'unique réel $x$ qui vérifie cette équation.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Vrai ou faux sur une propriété universelle`, prompt: r`La proposition $\forall x \in \mathbb{Z},\; x^3 \ge x$ est-elle vraie ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Renommer une variable liée`, prompt: r`Parmi les propositions suivantes, laquelle a exactement la même signification que « $\forall t \in \mathbb{R},\; t^2 + 1 > 0$ » ?`, type: "qcm", options: [r`$\exists u \in \mathbb{R},\; u^2 + 1 > 0$`, r`$\forall x \in \mathbb{R},\; x^2 + 1 > 0$`, r`$\forall x \in \mathbb{R},\; t^2 + 1 > 0$`, r`$\forall x \in \mathbb{N},\; x^2 + 1 > 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Compter les contre-exemples dans un ensemble fini`, prompt: r`On considère la proposition $\forall x \in E,\; x^2 \ge 2x$, où $E = \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3\}$. Combien d'éléments de $E$ sont des contre-exemples à cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Ordre des quantificateurs universel et existentiel`, prompt: r`Parmi les propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; y > x^2 + 1$`, r`$\forall y \in \mathbb{R},\; \exists x \in \mathbb{R},\; y > x^2 + 1$`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y > x^2 + 1$`, r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2 + 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Existence et unicité d'une racine carrée`, prompt: r`Pour quelle valeur du réel $a$ la proposition $\exists! x \in \mathbb{R},\; x^2 = a$ est-elle vraie ? Donner ce réel $a$.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Propriétés des quantificateurs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans $\forall x \in \mathbb{R},\; x^2 \ge 0$, $x$ est liée.`, r`Deux quantificateurs $\forall$ sont interchangeables.`, r`Un $\forall$ et un $\exists$ sont interchangeables.`, r`$\exists! x \in \mathbb{R},\; x^2 = 4$ est vraie.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Quand l'unicité de la solution disparaît`, prompt: r`Soit $m \in \mathbb{R}$. Pour quelle valeur de $m$ la proposition $\exists! x \in \mathbb{R},\; (m-3)x = 0$ est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Identifier la seule proposition vraie`, prompt: r`Parmi les quatre propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\forall n \in \mathbb{N},\; 2n + 1 > 0$`, r`$\forall x \in \mathbb{R},\; (x-2)^2 > 0$`, r`$\exists x \in \mathbb{Z},\; 3x = 5$`, r`$\exists x \in \mathbb{Q},\; x^2 = 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vraies propositions avec deux quantificateurs`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y^2 = x$`, r`$\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; y^2 = x$`, r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; x + y = 0$`, r`$\exists x \in \mathbb{R},\; \exists y \in \mathbb{R},\; x + y = 0$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 3 },
    { title: r`Un même témoin pour tous les réels`, prompt: r`La proposition $\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; xy = 0$ est-elle vraie ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Unicité d'une solution et discriminant`, prompt: r`Soit $m \in \mathbb{R}$. Combien y a-t-il de valeurs de $m$ pour lesquelles la proposition $\exists! x \in \mathbb{R},\; x^2 + mx + 1 = 0$ est vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Quantificateurs alternés sur les carrés`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; xy = 1$`, r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y^2 \ge x$`, r`$\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; y^2 \ge x$`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; x^2 + y^2 \ge 0$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Le plus grand minorant d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 5$. Quel est le plus grand réel $m$ tel que la proposition $\forall x \in \mathbb{R},\; f(x) \ge m$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Existence et unicité avec un paramètre`, prompt: r`Pour quelles valeurs de $a$ la proposition $\exists! x \in \mathbb{R},\; x^2 - 2ax + a + 2 = 0$ est-elle vraie ?`, type: "qcm", options: [r`$a \in \{-1\,;\,2\}$`, r`$a = 2$ seulement`, r`$a = -1$ seulement`, r`aucune valeur de $a$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Entiers relatifs pour lesquels une racine existe toujours`, prompt: r`Combien y a-t-il d'entiers relatifs $a$ tels que la proposition $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y^2 = x^2 + ax + 1$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Aucune valeur pour une unique solution`, prompt: r`Combien y a-t-il de réels $m$ tels que la proposition $\exists! x \in \mathbb{R},\; x^4 - 2x^2 + m = 0$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Étude complète d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^2+3}{x^2+1}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\; 1 < f(x) \le 3$`, r`$\exists x \in \mathbb{R},\; f(x) = 1$`, r`$\exists x \in \mathbb{R},\; \forall t \in \mathbb{R},\; f(x) \ge f(t)$`, r`$\forall M \in \mathbb{R},\; \exists x \in \mathbb{R},\; f(x) \ge M$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Synthèse : existence et unicité avec deux cas`, prompt: r`Soit $m \in \mathbb{R}$. Combien y a-t-il de valeurs de $m$ pour lesquelles la proposition $\exists! x \in \mathbb{R},\; (m-1)x^2 + 2mx + m = 0$ est vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-logique-p0-s3": [
    { title: r`Nier un « pour tout » avec une inégalité large`, prompt: r`Quelle est la négation de la proposition « pour tout réel $x$, $x^2 \geq 0$ » ?`, type: "qcm", options: [r`Pour tout réel $x$, $x^2 < 0$.`, r`Pour tout réel $x$, $x^2 \leq 0$.`, r`Il existe un réel $x$ tel que $x^2 < 0$.`, r`Il existe un réel $x$ tel que $x^2 \leq 0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vrai ou faux : nier la propriété sans changer le quantificateur`, prompt: r`Vrai ou faux : la négation de la proposition « pour tout réel $x$, $x^2 > 1$ » est « pour tout réel $x$, $x^2 \leq 1$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Nier une proposition existentielle`, prompt: r`Quelle est la négation de la proposition « il existe un réel $x$ tel que $x^2 + 1 = 0$ » ?`, type: "qcm", options: [r`Pour tout réel $x$, $x^2 + 1 \neq 0$.`, r`Il existe un réel $x$ tel que $x^2 + 1 \neq 0$.`, r`Pour tout réel $x$, $x^2 + 1 > 0$.`, r`Pour tout réel $x$, $x^2 + 1 = 0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Contre-exemple entier à une inégalité avec valeur absolue`, prompt: r`On considère la proposition $P$ : « pour tout réel $x$, $\lvert x - 1 \rvert \geq 1$ ». La négation de $P$ est vraie pour un unique entier relatif $x$. Donner cet entier.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Nier une inégalité stricte puis évaluer la vérité`, prompt: r`Soit $P$ la proposition « il existe un réel $x$ tel que $x^2 + x + 1 > 0$ ». Parmi les propositions suivantes, laquelle est la négation de $P$ et possède la bonne valeur de vérité ?`, type: "qcm", options: [r`Pour tout réel $x$, $x^2 + x + 1 < 0$, qui est vraie.`, r`Pour tout réel $x$, $x^2 + x + 1 \leq 0$, qui est fausse.`, r`Pour tout réel $x$, $x^2 + x + 1 \leq 0$, qui est vraie.`, r`Il existe un réel $x$ tel que $x^2 + x + 1 \leq 0$, qui est fausse.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reconnaître des négations correctes de propositions quantifiées`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Parmi les quatre propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de $\forall x \in \mathbb{R},\; f(x) > 0$ est $\exists x \in \mathbb{R},\; f(x) \leq 0$.`, r`La négation de $\exists x \in \mathbb{R},\; f(x) = 0$ est $\exists x \in \mathbb{R},\; f(x) \neq 0$.`, r`La négation de $\forall x \in \mathbb{R},\; f(x) < 0$ est $\forall x \in \mathbb{R},\; f(x) > 0$.`, r`La négation de $\exists x \in \mathbb{R},\; f(x) \geq 1$ est $\forall x \in \mathbb{R},\; f(x) < 1$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Nombre de réels niant une inégalité stricte`, prompt: r`On considère la proposition $P$ : « pour tout réel $x$, $x^2 \neq 4$ ». La négation de $P$ est vraie pour exactement combien de réels $x$ ? Donner ce nombre.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Vérité de la négation d'une inégalité toujours vraie`, prompt: r`La négation de la proposition « pour tout réel $x$, $x^2 + 1 > 0$ » est-elle une proposition vraie ou une proposition fausse ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 2 },
    { title: r`Nier un « et » logique avec changement de quantificateur`, prompt: r`Quelle est la négation de la proposition « il existe un réel $x$ tel que $x \geq 2$ et $x^2 \leq 5$ » ?`, type: "qcm", options: [r`Pour tout réel $x$, $x < 2$ et $x^2 > 5$.`, r`Pour tout réel $x$, $x \geq 2$ ou $x^2 \leq 5$.`, r`Il existe un réel $x$ tel que $x < 2$ ou $x^2 > 5$.`, r`Pour tout réel $x$, $x < 2$ ou $x^2 > 5$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Formulations équivalentes d'une même négation`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de « il existe un réel $x$ tel que $f(x) > 0$ » ?`, type: "multi", options: [r`Pour tout réel $x$, $f(x) \leq 0$.`, r`Aucun réel $x$ ne vérifie $f(x) > 0$.`, r`Pour tout réel $x$, $f(x) < 0$.`, r`L'ensemble des réels $x$ tels que $f(x) > 0$ est vide.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus petit entier naturel annulant une condition de discriminant`, prompt: r`Pour quelle plus petite valeur de l'entier naturel $m$ la négation de la proposition « pour tout réel $x$, $x^2 + mx + 1 > 0$ » est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Vérité de la négation d'une proposition d'unicité`, prompt: r`Soit $P$ la proposition « il existe un unique réel $x$ tel que $x^2 = -1$ ». La négation de $P$ est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Nier deux quantificateurs successifs`, prompt: r`Quelle est la négation de la proposition « pour tout réel $\varepsilon > 0$, il existe un entier naturel non nul $n$ tel que $\dfrac{1}{n} < \varepsilon$ » ?`, type: "qcm", options: [r`Pour tout réel $\varepsilon > 0$, il existe un entier naturel non nul $n$ tel que $\dfrac{1}{n} \geq \varepsilon$.`, r`Il existe un réel $\varepsilon > 0$ tel qu'il existe un entier naturel non nul $n$ tel que $\dfrac{1}{n} \geq \varepsilon$.`, r`Il existe un réel $\varepsilon > 0$ tel que, pour tout entier naturel non nul $n$, $\dfrac{1}{n} \geq \varepsilon$.`, r`Pour tout réel $\varepsilon > 0$, pour tout entier naturel non nul $n$, $\dfrac{1}{n} < \varepsilon$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vrai ou faux sur des négations de propositions quantifiées`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de $\exists x \in \mathbb{R},\; x^2 = 3x$ est $\forall x \in \mathbb{R},\; x^2 \neq 3x$.`, r`La négation de $\forall n \in \mathbb{N},\; n^2 \geq n$ est $\exists n \in \mathbb{N},\; n^2 \leq n$.`, r`La négation de $\exists x \in \mathbb{R},\; x^2 < 0$ est une proposition vraie.`, r`La négation de $\forall x \in \mathbb{R},\; x^2 > x$ est $\forall x \in \mathbb{R},\; x^2 < x$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Compter les entiers pour lesquels une unicité est vraie`, prompt: r`Pour combien d'entiers $m$ tels que $-5 \leq m \leq 5$ la proposition « il existe un unique réel $x$ tel que $x^2 = m$ » est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Réduire l'expression d'une négation d'inégalité`, prompt: r`On considère la proposition $P$ : « pour tout réel $x$, $(x-3)(x+2) \geq (x-1)^2 - 1$ ». La négation de $P$ s'écrit « il existe un réel $x$ tel que $g(x) > 0$ », où $g(x)$ est la différence entre le membre de gauche et le membre de droite de l'inégalité de $P$. Donner l'expression développée et réduite de $g(x)$.`, type: "expression", answer: { type: "expression", expected: "x-6", variable: "x" }, difficulty: 4 },
    { title: r`Nier une proposition à deux quantificateurs imbriqués`, prompt: r`Quelle est la négation de la proposition « il existe un réel $x$ tel que, pour tout réel $y$, $x + y > 0$ » ?`, type: "qcm", options: [r`Il existe un réel $x$ tel que, pour tout réel $y$, $x + y \leq 0$.`, r`Pour tout réel $x$, il existe $y \in \mathbb{R}$ tel que $x + y \leq 0$.`, r`Pour tout réel $x$, pour tout réel $y$, $x + y \leq 0$.`, r`Pour tout réel $x$, il existe un réel $y$ tel que $x + y < 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Plus grand entier pour lequel une négation est vraie`, prompt: r`Soit $P$ la proposition « pour tout réel $x$, il existe un réel $y$ tel que $y^2 = x$ ». La négation de $P$ est vraie pour certains réels $x$. Donner le plus grand entier relatif $x$ pour lequel la négation de $P$ est vraie.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Unicité et paramètre : synthèse sur la négation`, prompt: r`Pour un réel $m$, on considère la proposition $P_m$ : « il existe un unique réel $x$ tel que $x^2 + 2x + m = 0$ ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $m = 1$, la proposition $P_m$ est vraie.`, r`Pour $m = 0$, la proposition $P_m$ est fausse.`, r`La négation de $P_m$ affirme qu'il n'existe aucun réel $x$ tel que $x^2 + 2x + m = 0$, ou qu'il en existe au moins deux.`, r`Pour $m = 1$, la négation de $P_m$ est vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Négation d'une double inégalité avec fractions`, prompt: r`On considère la proposition $P$ : « pour tout réel $x$, $\dfrac{2x+1}{3} - \dfrac{x-2}{2} \leq x - 1$ ». La négation de $P$ s'écrit « il existe un réel $x$ tel que $h(x) > 0$ », où $h(x)$ est la différence entre le membre de gauche et le membre de droite de l'inégalité de $P$. Donner l'expression développée et réduite de $h(x)$.`, type: "expression", answer: { type: "expression", expected: "(-5*x+14)/6", variable: "x" }, difficulty: 6 },
  ],
  "1re-logique-p1-s0": [
    { title: r`Unique cas où une implication est fausse`, prompt: r`Soient $P$ et $Q$ deux propositions. L'implication $P\Rightarrow Q$ est fausse uniquement lorsque :`, type: "qcm", options: [r`$P$ est vraie et $Q$ est vraie.`, r`$P$ est vraie et $Q$ est fausse.`, r`$P$ est fausse et $Q$ est vraie.`, r`$P$ est fausse et $Q$ est fausse.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de vérité d'une implication concrète`, prompt: r`Quelle est la valeur de vérité de l'implication « $5>8 \Rightarrow 2+2=5$ » ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 1 },
    { title: r`Équivalences et négation d'une implication`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies quelles que soient les propositions $P$ et $Q$ ?`, type: "multi", options: [r`$P\Rightarrow Q$ équivaut à $(\neg P)\lor Q$.`, r`$P\Rightarrow Q$ équivaut à $P\lor(\neg Q)$.`, r`La négation de $P\Rightarrow Q$ est $P\land(\neg Q)$.`, r`$P\Rightarrow Q$ est vraie si $P$ est fausse.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Nombre de cas favorables dans la table de vérité`, prompt: r`Dans la table de vérité de l'implication $P\Rightarrow Q$, combien des quatre couples de valeurs de vérité de $(P,Q)$ donnent une implication vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Négation d'une implication avec inégalités`, prompt: r`La négation de l'implication « si $x\ge 3$, alors $x^2\ge 9$ » est :`, type: "qcm", options: [r`si $x<3$, alors $x^2<9$`, r`$x\ge 3$ et $x^2<9$`, r`$x<3$ et $x^2\ge 9$`, r`$x\ge 3$ ou $x^2<9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Contre-exemple pour réfuter une implication`, prompt: r`Pour réfuter l'implication « pour tout réel $x$, si $x^2=9$, alors $x=3$ », on cherche un réel $x$ tel que $x^2=9$ et $x\neq 3$. Quel réel $x$ convient ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Implications universellement vraies ou fausses`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`si $x=1$, alors $x^2=1$`, r`si $x^2=1$, alors $x=1$`, r`si $x^2<0$, alors $x=12$`, r`si $x=0$, alors $x^2<0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Traduire une implication en langage courant`, prompt: r`Quelle phrase traduit exactement l'implication « $P\Rightarrow Q$ » ?`, type: "qcm", options: [r`$P$ si $Q$`, r`$P$ et $Q$`, r`$Q$ si $P$`, r`$Q$ seulement si $P$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Implication à hypothèse impossible`, prompt: r`Pour $x$ réel, on considère l'implication « si $x^2+1\le 0$, alors $x=0$ ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Elle est fausse pour $x=0$.`, r`Elle est fausse pour tout réel $x$.`, r`Elle est vraie uniquement pour $x=0$.`, r`Elle est vraie pour tout réel $x$, par vacuité.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compter les contre-exemples sur un ensemble fini`, prompt: r`Pour $x$ entier appartenant à $\{-5\,;\,-4\,;\,\ldots\,;\,5\}$, on pose $P$ : « $x\ge -1$ » et $Q$ : « $x^2>4$ ». Combien de valeurs de $x$ rendent l'implication $P\Rightarrow Q$ fausse ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Condition algébrique pour qu'une implication soit vraie`, prompt: r`Soit $a$ un réel. On veut que l'implication « si $x=1$, alors $x^2+ax+b=0$ » soit vraie, où $b$ est un réel. Exprimer $b$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-a-1", variable: "a" }, difficulty: 3 },
    { title: r`Analyser une implication et sa négation`, prompt: r`On considère les propositions $P$ : « $x=2$ » et $Q$ : « $x^2=4$ », où $x$ est un réel. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P\Rightarrow Q$ est toujours vraie.`, r`$Q\Rightarrow P$ est toujours vraie.`, r`La négation de $P\Rightarrow Q$ est réalisée en $x=-2$.`, r`La négation de $Q\Rightarrow P$ est réalisée en $x=-2$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Paramètre rendant une implication toujours vraie`, prompt: r`Soit $m$ un réel. Pour $x$ réel, on considère l'implication « si $x^2=m$, alors $x=2$ ». Pour quelle condition sur $m$ cette implication est-elle vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$m=0$`, r`$m=4$`, r`$m\le 0$`, r`$m<0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Déduire des valeurs de vérité`, prompt: r`On suppose que l'implication $P\Rightarrow Q$ est vraie et que la proposition $Q$ est fausse. Parmi les affirmations suivantes, lesquelles sont nécessairement vraies ?`, type: "multi", options: [r`$P$ est fausse.`, r`$P\Rightarrow(\neg Q)$ est fausse.`, r`$(\neg P)\lor Q$ est vraie.`, r`$P\land(\neg Q)$ est vraie.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Compter les entiers qui réfutent une implication`, prompt: r`Pour un entier $n$ appartenant à $\{1\,;\,2\,;\,\ldots\,;\,120\}$, on considère l'implication « si $n$ est divisible par $4$ et par $6$, alors $n$ est divisible par $24$ ». Combien d'entiers $n$ rendent cette implication fausse ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Équivalences autour d'un trinôme du second degré`, prompt: r`Pour $x$ réel, on considère les quatre implications suivantes. Lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2-5x+6=0\Rightarrow x\in\{2\,;\,3\}$`, r`$x\in\{2\,;\,3\}\Rightarrow x^2-5x+6=0$`, r`$x^2-5x+6\le 0\Rightarrow x\in[2\,;\,3]$`, r`$x\in[2\,;\,3]\Rightarrow x^2-5x+6\ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intervalle de paramètres et racines réelles`, prompt: r`Pour quelles valeurs du réel $m$ l'implication « si $x^2+mx+1=0$, alors $x\ge 1$ » est-elle vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$m\in[-2\,;\,2[$`, r`$m\in]-2\,;\,2[$`, r`$m\in[-2\,;\,2]$`, r`$m\in[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Une disjonction d'implications toujours vraie`, prompt: r`Soient $P$ et $Q$ deux propositions. La proposition $(P\Rightarrow Q)\lor(Q\Rightarrow P)$ est-elle vraie pour tous les choix de $P$ et $Q$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Plus petit seuil rendant une implication universelle`, prompt: r`Déterminer le plus petit réel $m$ tel que l'implication « si $x^2\le 4$, alors $x^2-2x\le m$ » soit vraie pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Synthèse autour de deux fonctions et d'une négation`, prompt: r`Soit $f(x)=x^2-2x-3$ et $g(x)=\lvert x-1\rvert-2$. Pour $x$ réel, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$g(x)<0\Rightarrow f(x)\le -3$ pour tout réel $x$.`, r`La négation de $f(x)\le 0\Rightarrow g(x)\le 1$ est $f(x)\le 0$ et $g(x)>1$.`, r`$f(x)\le 0\Rightarrow g(x)\le -1$ pour tout réel $x$.`, r`$f(x)>0\Rightarrow g(x)>0$ pour tout réel $x$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "1re-logique-p1-s1": [
    { title: r`Lire une implication vraie`, prompt: r`Soit $P$ et $Q$ deux propositions telles que l'implication $P \Rightarrow Q$ soit vraie. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$P$ est une condition nécessaire de $Q$.`, r`$Q$ est une condition nécessaire de $P$.`, r`$Q$ est une condition suffisante de $P$.`, r`$P$ et $Q$ sont toujours équivalentes.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nécessaire ou suffisante pour un multiple de 6`, prompt: r`On sait que, pour tout entier naturel $n$, si $n$ est un multiple de $6$, alors $n$ est divisible par $3$. La condition « $n$ est divisible par $3$ » est-elle une condition nécessaire ou une condition suffisante pour que $n$ soit un multiple de $6$ ? Répondre par « nécessaire » ou « suffisante ».`, type: "short", answer: { type: "short", accepted: ["nécessaire", "condition nécessaire"] }, difficulty: 1 },
    { title: r`Traduire « P seulement si Q »`, prompt: r`Soit $P$ et $Q$ deux propositions. La phrase « $P$ seulement si $Q$ » signifie :`, type: "qcm", options: [r`$Q \Rightarrow P$`, r`$P \Leftrightarrow Q$`, r`$P$ est une condition nécessaire de $Q$.`, r`$P \Rightarrow Q$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reconnaître les formulations de P implique Q`, prompt: r`Soit $P$ et $Q$ deux propositions. Parmi les formulations suivantes, lesquelles signifient exactement $P \Rightarrow Q$ ?`, type: "multi", options: [r`Il suffit que $P$ soit vraie pour que $Q$ soit vraie.`, r`Pour que $P$ soit vraie, il faut que $Q$ soit vraie.`, r`$P$ est une condition nécessaire de $Q$.`, r`$P$ si $Q$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Vérifier l'implication x² = 9 implique x = 3`, prompt: r`Pour $x \in \mathbb{R}$, on considère l'implication : « si $x^2 = 9$, alors $x = 3$ ». Parmi les affirmations suivantes, laquelle est exacte ?`, type: "qcm", options: [r`L'implication est vraie et $x^2 = 9$ est une condition suffisante pour que $x = 3$.`, r`L'implication est fausse : $x = -3$ est un contre-exemple.`, r`L'implication est vraie et $x = 3$ est une condition nécessaire pour que $x^2 = 9$.`, r`L'implication est fausse : $x = 3$ est un contre-exemple.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les contre-exemples entre 1 et 12`, prompt: r`On considère l'implication : « si $n$ est un entier pair, alors $n$ est un multiple de $4$ ». Combien d'entiers $n$ compris entre $1$ et $12$ (inclus) sont des contre-exemples à cette implication ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Implications vraies en géométrie du quadrilatère`, prompt: r`Parmi les implications suivantes portant sur un quadrilatère $ABCD$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $ABCD$ est un rectangle, alors $ABCD$ est un parallélogramme.`, r`Si $ABCD$ est un parallélogramme, alors $ABCD$ est un rectangle.`, r`Si $ABCD$ est un carré, alors ses diagonales ont la même longueur.`, r`Si $ABCD$ a ses quatre côtés de même longueur, alors $ABCD$ est un carré.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus petite borne a pour une implication`, prompt: r`Quelle est la plus petite valeur du réel $a$ telle que l'implication « si $1 \le x \le 3$, alors $x^2 \le a$ » soit vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Analyser « premier implique impair »`, prompt: r`Pour $n \in \mathbb{N}$, on considère la phrase : « Pour que $n$ soit un nombre premier, il faut que $n$ soit impair. » Parmi les affirmations suivantes, laquelle est exacte ?`, type: "qcm", options: [r`La phrase est vraie et « $n$ est impair » est une condition suffisante pour que $n$ soit premier.`, r`La phrase est vraie et « $n$ est impair » est seulement une condition nécessaire pour que $n$ soit premier.`, r`La phrase est fausse : le nombre $2$ est un contre-exemple.`, r`La phrase est fausse : le nombre $9$ est un contre-exemple.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Quatre implications avec valeurs absolues`, prompt: r`Soit $x$ un réel. Parmi les implications suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$x^2 > 4 \Rightarrow x > 2$`, r`$x > 2 \Rightarrow x^2 > 4$`, r`$\lvert x - 1 \rvert < 2 \Rightarrow -1 < x < 3$`, r`$-1 < x < 3 \Rightarrow \lvert x \rvert < 2$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Contre-exemples à « multiple de 3 implique multiple de 6 »`, prompt: r`On considère l'implication : « si $n$ est un entier divisible par $3$, alors $n$ est divisible par $6$ ». Combien d'entiers $n$ compris entre $1$ et $30$ (inclus) sont des contre-exemples à cette implication ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Condition ni nécessaire ni suffisante`, prompt: r`Soit $x \in \mathbb{R}$. La condition « $x > 2$ » est-elle une condition nécessaire, une condition suffisante, ou ni l'une ni l'autre, pour que $x^2 > 9$ ? Répondre par « nécessaire », « suffisante » ou « ni l'une ni l'autre ».`, type: "short", answer: { type: "short", accepted: ["ni l'une ni l'autre", "ni l'un ni l'autre", "ni lune ni lautre", "aucune des deux", "ni nécessaire ni suffisante"] }, difficulty: 3 },
    { title: r`Plus petite valeur de m pour une implication`, prompt: r`Quelle est la plus petite valeur du réel $m$ telle que l'implication « si $x^2 \le 4$, alors $x^2 - 2x \le m$ » soit vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$-1$`, r`$3$`, r`$8$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Raisonner sur les conditions nécessaires et suffisantes`, prompt: r`Soit $P$, $Q$ et $R$ trois propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P$ est une condition nécessaire de $Q$, alors $Q \Rightarrow P$.`, r`Si $P$ est une condition suffisante de $Q$, alors $Q$ est une condition nécessaire de $P$.`, r`Si $P \Rightarrow Q$ et $Q \Rightarrow R$, alors $R$ est une condition nécessaire de $P$.`, r`Si $Q \Rightarrow P$, alors $P$ est une condition suffisante de $Q$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Contre-exemples à la réciproque`, prompt: r`On considère l'implication : « si $n$ est un multiple de $6$, alors $n$ est pair », où $n$ est un entier naturel non nul. Combien d'entiers $n$ compris entre $1$ et $60$ (inclus) sont des contre-exemples à la réciproque de cette implication ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Carrés parfaits et nombre de diviseurs`, prompt: r`Pour $n \in \mathbb{N}^*$, on considère les conditions $A$ : « $n$ est un carré parfait » et $B$ : « $n$ admet un nombre impair de diviseurs ». Quelle affirmation est exacte ?`, type: "qcm", options: [r`$A$ et $B$ sont équivalentes, chacune étant une condition nécessaire et suffisante de l'autre.`, r`$A$ est nécessaire pour $B$, mais n'est pas suffisante pour $B$.`, r`$A$ est suffisante pour $B$, mais n'est pas nécessaire pour $B$.`, r`$A$ n'est ni nécessaire ni suffisante pour $B$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Implication vraie et non vide : paramètre m`, prompt: r`Soit $m \in \mathbb{R}$. On considère l'énoncé : « si $x^2 = 2x + m$, alors $x \ge 0$ ». On demande que cet énoncé soit vrai pour tout réel $x$ et que l'équation $x^2 = 2x + m$ admette au moins une solution réelle. Quelle est la plus petite valeur possible de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Bonnes valeurs d'un paramètre entier`, prompt: r`Soit $m$ un entier compris entre $1$ et $20$ (inclus). On dit que $m$ est une bonne valeur si l'équation $x^2 - mx + m = 0$ admet au moins une solution réelle et si l'implication « si $x$ est solution de cette équation, alors $x > 0$ » est vraie pour tout réel $x$. Combien y a-t-il de bonnes valeurs de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Ensemble des paramètres pour une implication vraie`, prompt: r`Soit $m \in \mathbb{R}$. On considère l'implication : « si $\lvert x - 2 \rvert \le 3$, alors $x^2 - 2mx + 1 \ge 0$ ». L'ensemble des réels $m$ pour lesquels cette implication est vraie pour tout réel $x$ est :`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$[-1\,;\,5]$`, r`$[1\,;\,+\infty[$`, r`$[0\,;\,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Conditions nécessaires et suffisantes autour de la divisibilité`, prompt: r`Soit $n \in \mathbb{N}^*$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour que $n^2$ soit un multiple de $36$, il suffit que $n$ soit un multiple de $6$.`, r`Pour que $n$ soit un multiple de $6$, il faut que $n^2$ soit un multiple de $36$.`, r`Pour que $n$ soit un multiple de $6$, il suffit que $n^2$ soit un multiple de $12$.`, r`Pour que $n$ soit un multiple de $9$, il suffit que $n^2$ soit un multiple de $9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-logique-p1-s2": [
    { title: r`Réciproque d'une implication numérique`, prompt: r`On considère l'implication : « Si $x = 5$, alors $x^2 = 25$. » Quelle proposition est sa réciproque ?`, type: "qcm", options: [r`Si $x^2 = 25$, alors $x = 5$.`, r`Si $x^2 \neq 25$, alors $x \neq 5$.`, r`Si $x \neq 5$, alors $x^2 \neq 25$.`, r`Si $x = 5$, alors $x^2 \neq 25$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reconnaître la contraposée`, prompt: r`On considère deux propositions $P$ et $Q$. Comment appelle-t-on la proposition $\neg Q \Rightarrow \neg P$ construite à partir de l'implication $P \Rightarrow Q$ ?`, type: "short", answer: { type: "short", accepted: ["contraposée"] }, difficulty: 1 },
    { title: r`Inverse d'une implication`, prompt: r`Dans ce chapitre, l'inverse de l'implication $P \Rightarrow Q$ est la proposition $\neg P \Rightarrow \neg Q$. Quelle est l'inverse de l'implication « Si $x > 2$, alors $x > 0$ » ?`, type: "qcm", options: [r`Si $x > 0$, alors $x > 2$.`, r`Si $x \le 0$, alors $x \le 2$.`, r`Si $x \le 2$, alors $x \le 0$.`, r`Si $x \le 0$, alors $x > 2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compter les contre-exemples à une implication`, prompt: r`Parmi les entiers $n$ tels que $1 \le n \le 15$, combien sont des contre-exemples à l'implication « si $n$ est divisible par $3$, alors $n$ est divisible par $9$ » ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Propriétés de la contraposée et de l'inverse`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P \Rightarrow Q$ et sa contraposée $\neg Q \Rightarrow \neg P$ sont logiquement équivalentes.`, r`$P \Rightarrow Q$ et sa réciproque $Q \Rightarrow P$ sont toujours logiquement équivalentes.`, r`L'inverse de $P \Rightarrow Q$ est la contraposée de sa réciproque.`, r`L'inverse de $P \Rightarrow Q$ est logiquement équivalent à $P \Rightarrow Q$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Contraposée avec des entiers`, prompt: r`Quelle est la contraposée de l'implication « si $n$ est un entier impair, alors $n^2$ est impair » ?`, type: "qcm", options: [r`Si $n^2$ est impair, alors $n$ est impair.`, r`Si $n^2$ est pair, alors $n$ est pair.`, r`Si $n$ est pair, alors $n^2$ est pair.`, r`Si $n$ est impair, alors $n^2$ est pair.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Contre-exemples entiers à une réciproque`, prompt: r`On considère l'implication « si $x \ge 1$, alors $x^2 \ge 1$ », où $x$ est un réel. Sa réciproque est fausse. Combien d'entiers $x$ tels que $-5 \le x \le 5$ sont des contre-exemples à cette réciproque ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Réciproque de l'inverse et contraposée`, prompt: r`Vrai ou faux : la réciproque de l'inverse de $P \Rightarrow Q$ est logiquement équivalente à la contraposée de $P \Rightarrow Q$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Équivalence vraie avec une valeur absolue`, prompt: r`Pour $x$ réel, laquelle des équivalences suivantes est vraie ?`, type: "qcm", options: [r`$\lvert x \rvert = 5 \Leftrightarrow x = 5$`, r`$\lvert x \rvert = 5 \Leftrightarrow (x = 5 \text{ ou } x = -5)$`, r`$\lvert x \rvert \le 5 \Leftrightarrow x \le 5$`, r`$\lvert x \rvert = 5 \Leftrightarrow x^2 = 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Équivalences vraies pour un entier`, prompt: r`Parmi les affirmations suivantes, portant sur un entier naturel $n$, lesquelles sont vraies ?`, type: "multi", options: [r`$n$ est pair si et seulement si $n^2$ est pair.`, r`$n$ est impair si et seulement si $n^2$ est impair.`, r`$n$ est pair si et seulement si $n + 1$ est pair.`, r`$n$ est divisible par $6$ si et seulement si $n$ est divisible par $3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Plus grand contre-exemple entier`, prompt: r`On considère l'implication « si $x^2 > 9$, alors $x > 3$ », où $x$ est un réel. Quel est le plus grand entier relatif $x$ qui est un contre-exemple à cette implication ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Équivalence et signe d'un trinôme`, prompt: r`Vrai ou faux : pour tout réel $x$, on a l'équivalence $x^2 - 4x + 3 \ge 0 \Leftrightarrow x \ge 3$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Réciproque, contraposée et inverse pour n au carré`, prompt: r`Pour $n \in \mathbb{N}$, on considère l'implication : si $n^2$ est pair, alors $n$ est pair. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Sa contraposée est : si $n$ est impair, alors $n^2$ est impair.`, r`Sa réciproque est : si $n$ est pair, alors $n^2$ est pair.`, r`Son inverse est : si $n$ est impair, alors $n^2$ est impair.`, r`Sa réciproque est fausse.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Trouver un contre-exemple parmi quatre valeurs`, prompt: r`On considère la proposition : « pour tout réel $x$, si $x^2 + x - 6 \ge 0$, alors $x \ge 2$ ». Laquelle des valeurs suivantes fournit un contre-exemple à cette proposition ?`, type: "qcm", options: [r`$x = -2$`, r`$x = 1$`, r`$x = 2$`, r`$x = -3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Compter des contre-exemples entre 1 et 60`, prompt: r`Parmi les entiers $n$ tels que $1 \le n \le 60$, combien sont des contre-exemples à l'implication « si $n$ est divisible par $4$ ou par $6$, alors $n$ est divisible par $12$ » ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Itérées de la réciproque, de l'inverse et de la contraposée`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La réciproque de la réciproque de $P \Rightarrow Q$ est sa contraposée.`, r`$P \Leftrightarrow Q$ signifie que $Q$ est nécessaire et suffisant pour $P$.`, r`La contraposée de la contraposée redonne $P \Rightarrow Q$.`, r`L'inverse de la contraposée de $P \Rightarrow Q$ est sa réciproque.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Implication fausse et propositions dérivées`, prompt: r`On suppose que l'implication $P \Rightarrow Q$ est fausse. Laquelle des propositions suivantes est alors vraie ?`, type: "qcm", options: [r`La réciproque $Q \Rightarrow P$ est fausse.`, r`La contraposée $\neg Q \Rightarrow \neg P$ est vraie.`, r`L'inverse $\neg P \Rightarrow \neg Q$ est faux.`, r`La réciproque de la contraposée de $P \Rightarrow Q$ est vraie.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Compter les entiers satisfaisant une équivalence`, prompt: r`Pour $n \in \mathbb{N}$ tel que $1 \le n \le 100$, on considère les propositions $P$ : « $n$ est divisible par $3$ » et $Q$ : « $n$ n'est pas divisible par $5$ ». Combien d'entiers $n$ rendent l'équivalence $P \Leftrightarrow Q$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 5 },
    { title: r`Équivalence entre parité et divisibilité par 8`, prompt: r`Pour $n \in \mathbb{N}$, on pose $P$ : « $n$ est impair » et $Q$ : « $n^2 - 1$ est divisible par $8$ ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$P \Rightarrow Q$ est vraie et $Q \Rightarrow P$ est fausse.`, r`$P \Leftrightarrow Q$ est vraie.`, r`$P \Rightarrow Q$ est fausse et $Q \Rightarrow P$ est vraie.`, r`$P \Rightarrow Q$ et $Q \Rightarrow P$ sont toutes deux fausses.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Rectangle et diagonales de même longueur`, prompt: r`On considère l'implication : « si un quadrilatère est un rectangle, alors ses diagonales ont la même longueur. » Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La réciproque est : si un quadrilatère a ses diagonales de même longueur, alors c'est un rectangle.`, r`La réciproque est vraie : tout quadrilatère dont les diagonales ont la même longueur est un rectangle.`, r`La contraposée est : si un quadrilatère n'a pas ses diagonales de même longueur, alors ce n'est pas un rectangle.`, r`L'inverse de l'implication est logiquement équivalent à celle-ci.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-logique-p1-s3": [
    { title: r`Un contre-exemple suffit-il à réfuter un universel ?`, prompt: r`Vrai ou faux : pour réfuter une affirmation du type $\forall x \in E,\ P(x)$, il suffit d'exhiber un seul élément $x_0 \in E$ tel que $P(x_0)$ soit fausse. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Contre-exemple de $x^2 \geq 2x$`, prompt: r`Parmi les quatre réels suivants, lequel est un contre-exemple à l'affirmation $\forall x \in \mathbb{R},\ x^2 \ge 2x$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier entier naturel réfutant $2^n \geq n^2$`, prompt: r`Quel est le plus petit entier naturel $n$ qui réfute l'affirmation $\forall n \in \mathbb{N},\ 2^n \ge n^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Pourquoi $x=-1$ ne réfute rien`, prompt: r`Un élève veut réfuter l'implication « pour tout réel $x \ge 2$, $x^2 \ge 2x$ » en proposant $x=-1$. Pourquoi ce nombre ne réfute-t-il rien ?`, type: "qcm", options: [r`$x=-1$ ne vérifie pas l'hypothèse $x \ge 2$`, r`il faut au moins deux contre-exemples pour réfuter une implication`, r`$x=-1$ rend la conclusion $x^2 \ge 2x$ fausse`, r`un nombre négatif ne peut jamais servir de contre-exemple`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Contre-exemple d'une implication avec hypothèse $x \geq 1$`, prompt: r`Parmi les réels suivants, lequel permet de réfuter l'implication $\forall x \in \mathbb{R},\ (x \ge 1 \Rightarrow x^2 \ge 4)$ ?`, type: "qcm", options: [r`$-3$`, r`$\dfrac{3}{2}$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Contre-exemples de $x \leq 0 \Rightarrow x^2 \leq x$`, prompt: r`Parmi les nombres suivants, lesquels sont des contre-exemples à l'implication $\forall x \in \mathbb{R},\ (x \le 0 \Rightarrow x^2 \le x)$ ?`, type: "multi", options: [r`$-3$`, r`$0$`, r`$-\dfrac{1}{2}$`, r`$2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compter les contre-exemples dans une liste`, prompt: r`Parmi les six réels $-1\,;\,0\,;\,1\,;\,2\,;\,3\,;\,4$, combien réfutent l'implication $\forall x \in \mathbb{R},\ (x \ge 1 \Rightarrow x^2 \ge 3x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Le réel $x=-3$ réfute-t-il l'implication ?`, prompt: r`Vrai ou faux : le réel $x=-3$ permet de réfuter l'implication $\forall x \in \mathbb{R},\ (x^2 \ge 4 \Rightarrow x \ge 2)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Exemple, contre-exemple et existence`, prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Vérifier une propriété universelle sur dix valeurs suffit à la démontrer.`, r`Un exemple où $P(x)$ est fausse réfute l'existence $\exists x \in \mathbb{R},\ P(x)$.`, r`Pour réfuter $P \Rightarrow Q$, il faut trouver $x_0$ tel que $P(x_0)$ et $Q(x_0)$ soient toutes deux fausses.`, r`Exhiber $x_0 \in E$ tel que $P(x_0)$ soit vraie démontre $\exists x \in E,\ P(x)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Contre-exemples de $\lvert x-1 \rvert \leq 1$`, prompt: r`Parmi les réels suivants, lesquels réfutent l'affirmation $\forall x \in \mathbb{R},\ \lvert x-1 \rvert \le 1$ ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$2$`, r`$3$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Paramètre $m$ pour que $x=2$ soit un contre-exemple`, prompt: r`Soit $m$ un réel. On considère l'implication $\forall x \in \mathbb{R},\ (x^2 \le m \Rightarrow x \le 1)$. Quel est le plus petit entier $m$ tel que le réel $x=2$ soit un contre-exemple de cette implication ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Réfuter une proposition existentielle`, prompt: r`Vrai ou faux : pour réfuter la proposition $\exists x \in \mathbb{R},\ x^2 + 1 = 0$, il suffit de vérifier que le réel $x=0$ ne convient pas. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Plus petit entier naturel rendant $x^2+mx+1>0$ fausse`, prompt: r`Quel est le plus petit entier naturel $m$ tel que l'affirmation $\forall x \in \mathbb{R},\ x^2 + mx + 1 > 0$ soit fausse ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Négation d'une implication universelle`, prompt: r`Quelle est la négation de la proposition $\forall x \in \mathbb{R},\ (x^2 \ge 4 \Rightarrow x \ge 2)$ ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ (x^2 < 4 \Rightarrow x < 2)$`, r`$\exists x \in \mathbb{R},\ (x^2 \ge 4 \Rightarrow x < 2)$`, r`$\exists x \in \mathbb{R},\ (x^2 \ge 4 \text{ et } x < 2)$`, r`$\forall x \in \mathbb{R},\ (x^2 < 4 \text{ et } x < 2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus grand entier réfutant $n^2 \geq n \Rightarrow n \geq 1$`, prompt: r`Quel est le plus grand entier relatif $n$ qui est un contre-exemple de l'implication $\forall n \in \mathbb{Z},\ (n^2 \ge n \Rightarrow n \ge 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Négation et valeur de vérité d'une implication`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de $\forall x \in \mathbb{R},\ x^2 \ge x$ est $\exists x \in \mathbb{R},\ x^2 < x$.`, r`La négation de $P \Rightarrow Q$ est $\neg P \Rightarrow \neg Q$.`, r`La négation de $P \Rightarrow Q$ est $P \land \neg Q$.`, r`Lorsque $P$ est fausse, l'implication $P \Rightarrow Q$ est vraie.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Réfuter $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y^2 \le x$`, prompt: r`On considère la proposition $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y^2 \le x$. Pour la réfuter, on cherche un réel $x$ tel qu'aucun réel $y$ ne vérifie $y^2 \le x$. Quel est le plus grand entier relatif $x$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Plus grand réel $m$ tel que $\lvert x-2 \rvert \le m \Rightarrow x \le 5$`, prompt: r`Pour tout réel $m$, on considère l'affirmation $A_m$ : $\forall x \in \mathbb{R},\ (\lvert x-2 \rvert \le m \Rightarrow x \le 5)$. Quel est le plus grand réel $m$ tel que $A_m$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Combien d'entiers $m$ donnent un contre-exemple ?`, prompt: r`Pour combien d'entiers $m$ tels que $0 \le m \le 5$ l'affirmation $\forall x \in \mathbb{R},\ (x^2 \le m \Rightarrow x \le m)$ admet-elle un contre-exemple ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Vrai ou faux sur quatre implications`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La proposition $\forall x \in \mathbb{R},\ (x^2 \ge 1 \Rightarrow \lvert x \rvert \ge 1)$ est fausse.`, r`La proposition $\forall x \in \mathbb{R},\ (x^2 \ge 1 \Rightarrow x \ge 1)$ est fausse et $x=-1$ est un contre-exemple.`, r`La proposition $\forall x \in \mathbb{R},\ (x^2 \le 4 \Rightarrow x \le 2)$ est fausse et $x=-2$ est un contre-exemple.`, r`La proposition $\forall x \in \mathbb{R},\ (\lvert x-1 \rvert \le 2 \Rightarrow x \le 3)$ est vraie.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "1re-logique-p2-s0": [
    { title: r`Statut de la lettre m dans une équation paramétrique`, prompt: r`Dans l'énoncé « Résoudre dans $\mathbb{R}$ l'équation $mx + 2 = x + 5$, où $m \in \mathbb{R}$ », quel est le statut de la lettre $m$ ?`, type: "qcm", options: [r`C'est une variable.`, r`C'est une inconnue.`, r`C'est un paramètre.`, r`C'est une constante égale à $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Statut de la lettre x dans la fonction f`, prompt: r`Dans la fonction $f \colon x \mapsto x^2 - 2x$, définie sur $\mathbb{R}$, quel est le statut de la lettre $x$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["variable"] }, difficulty: 1 },
    { title: r`Reconnaître une identité`, prompt: r`L'égalité $(x+1)(x-1) = x^2 - 1$, où $x$ désigne un réel quelconque, est :`, type: "qcm", options: [r`une identité`, r`une équation dont l'unique solution est $x = 0$`, r`une équation dont les solutions sont $x = 1$ et $x = -1$`, r`une égalité toujours fausse`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre une équation du premier degré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $4x + 10 = 0$. Donner la valeur exacte de la solution.`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 1 },
    { title: r`Résoudre une équation en développant un carré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x+1)^2 = x^2 + 3$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Équation paramétrique pour une valeur du paramètre`, prompt: r`Soit $m$ un réel fixé. On considère l'équation $(m-1)x + 3 = 0$, d'inconnue $x$ dans $\mathbb{R}$. Lorsque $m = 1$, cette équation :`, type: "qcm", options: [r`a pour unique solution $x = -3$`, r`a pour unique solution $x = 0$`, r`n'admet aucune solution`, r`est vérifiée par tout réel $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identités et équations : trier les affirmations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $(x+3)^2 = x^2 + 6x + 9$.`, r`L'égalité $x^2 = 9$ est une identité.`, r`L'égalité $(2x-1)(x+2) = 2x^2 + 3x - 2$ est une identité.`, r`L'équation $x^2 + 1 = 0$ admet deux solutions dans $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Équation produit se ramenant au premier degré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x+2)(x-3) = x^2 - 4$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Équation paramétrique sans solution`, prompt: r`Soit $m$ un réel. On considère l'équation $(m-2)x + 1 = m$, d'inconnue $x$ dans $\mathbb{R}$. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Solutions d'une équation selon l'ensemble de référence`, prompt: r`L'équation $x^2 = 2$ admet pour ensemble de solutions $S = \{-\sqrt{2}\,;\,\sqrt{2}\}$ dans $\mathbb{R}$. Lorsqu'on la résout dans $\mathbb{Q}$, son ensemble de solutions est :`, type: "qcm", options: [r`$\{-\sqrt{2}\,;\,\sqrt{2}\}$`, r`l'ensemble vide`, r`$\{\sqrt{2}\}$`, r`$\{-2\,;\,2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Discussion d'une équation paramétrique`, prompt: r`Soit $m$ un réel. On considère l'équation $(m-1)x = m^2 - 1$, d'inconnue $x$ dans $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m = 1$, tout réel $x$ est solution.`, r`Si $m = -1$, l'unique solution est $x = 0$.`, r`Si $m = 3$, l'unique solution est $x = 4$.`, r`Pour tout $m \neq 1$, l'unique solution est $x = m - 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Infinité de solutions d'une équation paramétrique`, prompt: r`Soit $m$ un réel. L'équation $(m+3)x = m^2 - 9$, d'inconnue $x$ dans $\mathbb{R}$, admet une infinité de solutions pour une unique valeur de $m$. Quelle est cette valeur ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 3 },
    { title: r`Une équation où le paramètre s'élimine`, prompt: r`Soit $m$ un réel fixé. On considère l'équation $(m+1)x + 2 = mx + 5$, d'inconnue $x$ dans $\mathbb{R}$. Parmi les affirmations suivantes, laquelle est exacte ?`, type: "qcm", options: [r`L'égalité est une identité pour tout réel $x$.`, r`Pour tout réel $m$, l'équation admet $x = 3$ pour unique solution.`, r`Lorsque $m = 0$, l'équation n'admet aucune solution.`, r`La solution dépend de $m$ : $x = 5 - \dfrac{2}{m}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation paramétrique factorisée`, prompt: r`Soit $m$ un réel. On considère l'équation $(m^2 - 4)x = m - 2$, d'inconnue $x$ dans $\mathbb{R}$. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Solution d'une équation paramétrique en fonction du paramètre`, prompt: r`Soit $m$ un réel différent de $1$. Résoudre dans $\mathbb{R}$ l'équation $(m-1)x + 3 = 0$, d'inconnue $x$. Exprimer la solution en fonction du paramètre $m$.`, type: "expression", answer: { type: "expression", expected: "-3/(m-1)", variable: "m" }, difficulty: 4 },
    { title: r`Vrai ou faux sur les statuts des lettres`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, l'équation $mx = 1$ admet une unique solution dans $\mathbb{R}$.`, r`L'équation $2x = 1$ n'admet aucune solution dans $\mathbb{Z}$.`, r`L'équation $x^2 = 4$ admet exactement deux solutions dans $\mathbb{N}$.`, r`Pour tout réel $m \neq 0$, l'équation $mx + 1 = 0$ admet $x = -\dfrac{1}{m}$ pour unique solution.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Discussion fine d'une équation paramétrique`, prompt: r`Soit $m$ un réel. On considère l'équation $(m^2 - 1)x = 3m + 3$, d'inconnue $x$ dans $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m = 1$, l'équation n'admet aucune solution.`, r`Si $m = -1$, l'unique solution est $x = 0$.`, r`Si $m = 4$, l'unique solution est $x = 1$.`, r`Pour tout réel $m$ différent de $1$ et de $-1$, l'unique solution est $x = \dfrac{3}{m-1}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Simplifier une solution paramétrique`, prompt: r`Soit $m$ un réel différent de $2$ et de $-2$. Résoudre dans $\mathbb{R}$ l'équation $(m^2 - 4)x = 2m + 4$, d'inconnue $x$, et exprimer la solution en fonction du paramètre $m$.`, type: "expression", answer: { type: "expression", expected: "2/(m-2)", variable: "m" }, difficulty: 5 },
    { title: r`Discussion complète d'une équation paramétrique`, prompt: r`Pour chaque réel $m$, on note $S_m$ l'ensemble des solutions dans $\mathbb{R}$ de l'équation $(m-1)(m+2)x = m^2 - 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$S_1 = \varnothing$.`, r`$S_{-2} = \varnothing$.`, r`$S_0 = \left\{\dfrac{1}{2}\right\}$.`, r`Pour tout réel $m$ différent de $1$ et de $-2$, $S_m = \left\{\dfrac{m-1}{m+2}\right\}$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
    { title: r`Synthèse : paramètre éliminé et unicité de la solution`, prompt: r`Soit $m$ un réel fixé. On considère l'équation $(m-2)x + 3 = mx - x + 1$, d'inconnue $x$ dans $\mathbb{R}$. Parmi les affirmations suivantes, laquelle est exacte ?`, type: "qcm", options: [r`Pour $m = 2$, l'équation n'admet aucune solution.`, r`Pour $m = 1$, l'équation admet une infinité de solutions.`, r`L'équation est une identité : elle est vraie pour tout réel $x$.`, r`Pour tout réel $m$, l'équation admet $x = 2$ pour unique solution.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-logique-p2-s1": [
    { title: r`Statut du paramètre dans une équation affine`, prompt: r`Dans l'équation $(m-2)x = 3m$, où $x$ est l'inconnue et $m$ un paramètre réel, laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Pour $m=2$, l'équation devient $0=6$ et n'admet aucune solution.`, r`Pour $m=2$, tout réel $x$ est solution de l'équation.`, r`On peut diviser par $m-2$ pour tout réel $m$.`, r`Pour $m \neq 2$, l'unique solution est $x=3m-2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur du paramètre interdisant toute solution`, prompt: r`On considère l'équation $(m+1)x = 2$, d'inconnue $x$, où $m$ est un paramètre réel. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Équation $x^2 = m$ avec un paramètre négatif`, prompt: r`On considère l'équation $x^2 = m$, d'inconnue $x$, où $m$ est un paramètre réel. Pour $m = -4$, l'ensemble des solutions dans $\mathbb{R}$ est :`, type: "qcm", options: [r`$\{2\}$`, r`$\{-2\,;\,2\}$`, r`$\emptyset$`, r`$\{0\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître le statut d'une lettre`, prompt: r`Dans l'équation $3x + 2m = 5$, d'inconnue $x$, la lettre $m$ désigne un réel que l'on fixe avant de résoudre. Quel est le statut de la lettre $m$ ? Répondre par un seul mot : inconnue, paramètre ou variable.`, type: "short", answer: { type: "short", accepted: ["parametre", "un parametre"] }, difficulty: 1 },
    { title: r`Coefficient nul et infinité de solutions`, prompt: r`Pour tout réel $m$, on considère l'équation $(2m-1)x = 4m^2-1$, d'inconnue $x$. Si $m = \frac{1}{2}$, alors l'ensemble des solutions est :`, type: "qcm", options: [r`$\emptyset$`, r`$\{0\}$`, r`$\left\{\frac{1}{2}\right\}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Annulation simultanée du coefficient et du second membre`, prompt: r`On considère l'équation $(2m+1)x = 3m-1$, d'inconnue $x$ et de paramètre réel $m$. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Discussion de $(m-2)x = 3$`, prompt: r`On considère l'équation $(m-2)x = 3$, d'inconnue $x$ et de paramètre réel $m$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m=2$, l'équation n'admet aucune solution.`, r`Si $m \neq 2$, l'unique solution est $x = \frac{3}{m-2}$.`, r`Si $m=2$, tout réel $x$ est solution.`, r`Si $m=0$, l'équation n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Solution paramétrique par factorisation`, prompt: r`On considère l'équation $(m-4)x = m^2-16$, d'inconnue $x$ et de paramètre réel $m$. Pour $m \neq 4$, exprimer l'unique solution $x$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "m+4", variable: "m" }, difficulty: 2 },
    { title: r`Un coefficient toujours strictement positif`, prompt: r`Pour tout réel $m$, on considère l'équation $(m^2+1)x = m$, d'inconnue $x$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`L'équation n'admet aucune solution pour tout réel $m$.`, r`L'équation admet exactement une solution pour tout réel $m$, à savoir $x=\frac{m}{m^2+1}$.`, r`L'équation admet une infinité de solutions lorsque $m=0$.`, r`L'équation admet exactement une solution seulement lorsque $m \neq 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Infinité de solutions : double condition`, prompt: r`On considère l'équation $(m^2-4)x = 2m+4$, d'inconnue $x$ et de paramètre réel $m$. Pour quelle valeur de $m$ cette équation admet-elle une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Quand le paramètre annule les deux membres`, prompt: r`On considère l'équation $(m-3)x = 2m-6$, d'inconnue $x$ et de paramètre réel $m$. Lorsque $m = 3$, quel est l'ensemble des solutions ? Répondre par « R » pour l'ensemble des réels, par « vide » pour l'ensemble vide, ou par un nombre.`, type: "short", answer: { type: "short", accepted: ["R", "tous les reels", "R tout entier"] }, difficulty: 3 },
    { title: r`Unique solution de $x^2 = 2m-6$`, prompt: r`On considère l'équation $x^2 = 2m-6$, d'inconnue $x$ et de paramètre réel $m$. Pour quelle valeur de $m$ cette équation admet-elle une unique solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Valeur du paramètre donnant un ensemble vide`, prompt: r`On considère l'équation $(m^2-1)x = (m-1)(m+3)$, d'inconnue $x$ et de paramètre réel $m$. Pour quelle valeur de $m$ l'ensemble des solutions est-il vide ?`, type: "qcm", options: [r`$m = 1$`, r`$m = -1$`, r`$m = -3$`, r`$m = -1$ ou $m = 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Discussion de $x^2 = 3m-6$`, prompt: r`Pour tout réel $m$, on considère l'équation $x^2 = 3m-6$, d'inconnue $x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m<2$, alors $S=\emptyset$.`, r`Si $m=2$, alors $S=\{0\}$.`, r`Si $m>2$, alors $S=\{\sqrt{3m-6}\}$.`, r`Si $m>2$, alors $S=\{-\sqrt{3m-6}\,;\,\sqrt{3m-6}\}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Simplification d'une solution paramétrique`, prompt: r`On considère l'équation $(m^2-4)x = m^2+4m+4$, d'inconnue $x$ et de paramètre réel $m$. Pour $m \notin \{-2\,;\,2\}$, exprimer l'unique solution $x$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(m+2)/(m-2)", variable: "m" }, difficulty: 4 },
    { title: r`Dénombrer les cas dégénérés`, prompt: r`Pour tout réel $m$, on considère l'équation $(m^2-3m+2)x = m^2-4$, d'inconnue $x$. Pour combien de valeurs de $m$ appartenant à l'ensemble $\{-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3\,;\,4\}$ l'ensemble des solutions est-il $\mathbb{R}$ ou $\emptyset$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Coefficient du second degré toujours positif`, prompt: r`Pour tout réel $m$, on considère l'équation $(m^2-2m+2)x = m$, d'inconnue $x$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`L'équation n'admet aucune solution lorsque $m=1$.`, r`L'équation admet exactement une solution pour tout réel $m$, à savoir $x=\frac{m}{(m-1)^2+1}$.`, r`L'équation admet une infinité de solutions lorsque $m=0$.`, r`L'équation admet exactement une solution si et seulement si $m \neq 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Compter les paramètres donnant une solution unique`, prompt: r`Pour tout réel $m$, on considère l'équation $(m^2-1)x^2 = m^2+2m+1$, d'inconnue $x$. Pour combien de valeurs de $m$ appartenant à l'ensemble $\left\{-3\,;\,-2\,;\,-\frac{3}{2}\,;\,-1\,;\,-\frac{1}{2}\,;\,0\,;\,\frac{1}{2}\,;\,1\,;\,2\right\}$ cette équation admet-elle exactement une solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Synthèse : discussion complète d'une équation paramétrique`, prompt: r`Pour tout réel $m$, on considère l'équation $(E_m)$ : $(m^2-1)x = (m-1)(m+2)$, d'inconnue $x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $m=1$, l'ensemble des solutions est $\mathbb{R}$.`, r`Pour $m=-1$, l'ensemble des solutions est $\emptyset$.`, r`Pour $m \neq 1$ et $m \neq -1$, l'unique solution est $x=\frac{m+2}{m+1}$.`, r`Pour $m=0$, l'ensemble des solutions est $\{-2\}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Synthèse : équation $(m-1)x^2 = m^2-1$`, prompt: r`Pour tout réel $m$, on considère l'équation $(E_m)$ : $(m-1)x^2 = m^2-1$, d'inconnue $x$. Laquelle des descriptions suivantes de l'ensemble des solutions $S$ est exacte ?`, type: "qcm", options: [r`Si $m=1$, $S=\emptyset$ ; si $m=-1$, $S=\{0\}$ ; si $m>-1$ et $m \neq 1$, $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$ ; si $m<-1$, $S=\emptyset$.`, r`Si $m=1$, $S=\mathbb{R}$ ; si $m=-1$, $S=\mathbb{R}$ ; si $m>-1$ et $m \neq 1$, $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$ ; si $m<-1$, $S=\emptyset$.`, r`Si $m=1$, $S=\mathbb{R}$ ; si $m=-1$, $S=\emptyset$ ; si $m>-1$ et $m \neq 1$, $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$ ; si $m<-1$, $S=\emptyset$.`, r`Si $m=1$, $S=\mathbb{R}$ ; si $m=-1$, $S=\{0\}$ ; si $m>-1$ et $m \neq 1$, $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$ ; si $m<-1$, $S=\emptyset$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-logique-p2-s2": [
    { title: r`Nature de l'énoncé « $x^2 \geq x$ »`, prompt: r`Tel qu'il est écrit, sans précision sur $x$, l'énoncé « $x^2 \geq x$ » est :`, type: "qcm", options: [r`une proposition vraie pour tout réel $x$`, r`une proposition fausse pour tout réel $x$`, r`un énoncé ouvert, qui dépend de la valeur de $x$`, r`une proposition qui n'a de sens que si $x$ est entier`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quantificateur sous-entendu dans un énoncé sur les entiers impairs`, prompt: r`Dans l'énoncé « si $n$ est impair, alors $n^2$ est impair », quel quantificateur est sous-entendu sur $n$ : « pour tout entier $n$ » ou « il existe un entier $n$ » ? Répondre par « tout » ou par « il existe ».`, type: "short", answer: { type: "short", accepted: ["tout", "pour tout", "tout entier n", "pour tout entier n", "pour tout n"] }, difficulty: 1 },
    { title: r`Nombre de solutions réelles de l'équation $x^2 + 1 = 0$`, prompt: r`L'énoncé « il existe un réel $x$ tel que $x^2 + 1 = 0$ » est faux. Combien y a-t-il de solutions réelles à l'équation $x^2 + 1 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Lecture correcte de l'énoncé « si $x = 3$, alors $x^2 = 9$ »`, prompt: r`L'énoncé « si $x = 3$, alors $x^2 = 9$ » est vrai. Quelle est la lecture correcte de cet énoncé, avec sa quantification implicite ?`, type: "qcm", options: [r`Il existe un réel $x$ tel que $x = 3$ et $x^2 = 9$.`, r`Pour tout réel $x$, si $x = 3$, alors $x^2 = 9$.`, r`Pour tout réel $x$, on a $x = 3$ et $x^2 = 9$.`, r`Pour tout réel $x$, si $x^2 = 9$, alors $x = 3$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vérité de l'énoncé « si $x^2 = 4$, alors $x = 2$ »`, prompt: r`L'énoncé « si $x^2 = 4$, alors $x = 2$ », compris comme « pour tout réel $x$, si $x^2 = 4$, alors $x = 2$ », est :`, type: "qcm", options: [r`vrai, car $2^2 = 4$`, r`vrai, car tout réel vérifiant $x^2 = 4$ est positif`, r`faux, car $x = -2$ vérifie $x^2 = 4$ sans vérifier $x = 2$`, r`faux, car $x = 2$ ne vérifie pas $x^2 = 4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quatre énoncés quantifiés à départager`, prompt: r`Parmi les énoncés suivants, lesquels sont vrais ?`, type: "multi", options: [r`Pour tout réel $x$, si $x = -3$, alors $x^2 = 9$.`, r`Pour tout réel $x$, si $x^2 = 9$, alors $x = 3$.`, r`Pour tout réel $x$, $x^2 + 2x + 2 > 0$.`, r`Il existe un réel $x$ tel que $x^2 + 2x + 2 = 0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Entier naturel à la fois pair et premier`, prompt: r`L'énoncé « il existe un entier naturel $n$ tel que $n$ soit pair et premier » est vrai. Quel est cet entier naturel $n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Le nombre $-2$ réfute-t-il l'énoncé « $x^2 \geq 4$ » ?`, prompt: r`L'énoncé « pour tout réel $x$, $x^2 \geq 4$ » est faux. Le nombre $x = -2$ est-il un contre-exemple de cet énoncé ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Statut de l'énoncé « si $x^2 > 4$, alors $x > 2$ »`, prompt: r`Quel est le statut de l'énoncé « pour tout réel $x$, si $x^2 > 4$, alors $x > 2$ » ?`, type: "qcm", options: [r`Il est vrai, car la fonction racine carrée conserve les inégalités.`, r`Il est faux, car $x = -3$ vérifie $x^2 > 4$ mais pas $x > 2$.`, r`Il est faux, car $x = 3$ vérifie $x^2 > 4$ mais pas $x > 2$.`, r`Il est vrai, car tout réel dont le carré dépasse $4$ dépasse $2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Compter les contre-exemples parmi les entiers de $1$ à $20$`, prompt: r`Parmi les entiers $n$ compris entre $1$ et $20$, combien réfutent l'énoncé « pour tout entier naturel $n$, si $n$ est pair, alors $n$ est divisible par $4$ » ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Quatre énoncés mêlant « pour tout » et « il existe »`, prompt: r`Parmi les énoncés suivants, lesquels sont vrais ?`, type: "multi", options: [r`Pour tout réel $x$, $x^2 + x + 1 > 0$.`, r`Il existe un réel $x$ tel que $x^2 + x + 1 = 0$.`, r`Pour tout réel $x$, si $x^2 = 3$, alors $x = \sqrt{3}$ ou $x = -\sqrt{3}$.`, r`Il existe un réel $x$ tel que $x^2 = x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Vérifier une implication sur les solutions de $x^2 = x$`, prompt: r`L'énoncé « pour tout réel $x$, si $x^2 = x$, alors $x = 0$ ou $x = 1$ » est-il vrai ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Vérité de « si $a^2 = b^2$, alors $a = b$ ou $a = -b$ »`, prompt: r`L'énoncé « si $a$ et $b$ sont deux réels tels que $a^2 = b^2$, alors $a = b$ ou $a = -b$ » est sous-entendu « pour tous réels $a$ et $b$ ». Quelle affirmation est exacte ?`, type: "qcm", options: [r`Il est vrai, car $a^2 - b^2 = (a - b)(a + b) = 0$ donc $a = b$ ou $a = -b$.`, r`Il est faux, car $a = 2$ et $b = -2$ vérifient $a^2 = b^2$ sans que $a = b$ ni $a = -b$.`, r`Il est faux, car $a = 2$ et $b = 2$ vérifient $a^2 = b^2$ mais pas $a = -b$.`, r`Il est vrai, car pour deux réels $a$ et $b$, on a toujours $a = b$ ou $a = -b$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Quatre énoncés à quantificateur implicite sur les réels et les entiers`, prompt: r`Parmi les énoncés suivants, lesquels sont vrais ?`, type: "multi", options: [r`Si $n$ est un entier impair, alors $n^2 - 1$ est divisible par $8$.`, r`Pour tout réel $x$, si $x^2 > x$, alors $x > 1$.`, r`Il existe un réel $x$ tel que $x^2 + 2 = 2x$.`, r`Pour tout réel $x$, $x^2 + 4x + 5 > 0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Plus grand entier naturel rendant un trinôme strictement positif partout`, prompt: r`Quel est le plus grand entier naturel $a$ tel que l'énoncé « pour tout réel $x$, $x^2 + ax + 1 > 0$ » soit vrai ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Développer le carré d'une somme avec son inverse`, prompt: r`Soit $x$ un réel non nul tel que $x + \dfrac{1}{x} = 3$. En développant $\left(x + \dfrac{1}{x}\right)^2$, on montre que $x^2 + \dfrac{1}{x^2} = 7$. Donner l'expression développée et réduite de $\left(x + \dfrac{1}{x}\right)^2$.`, type: "expression", answer: { type: "expression", expected: "x^2+2+1/x^2", variable: "x" }, difficulty: 4 },
    { title: r`Comparer « pour tout $x$, il existe $y$ » et « il existe $y$, pour tout $x$ »`, prompt: r`On considère les énoncés $P$ : « pour tout réel $x$, il existe un réel $y$ tel que $y > x^2$ » et $Q$ : « il existe un réel $y$ tel que pour tout réel $x$, $y > x^2$ ». Que peut-on dire ?`, type: "qcm", options: [r`$P$ et $Q$ sont vrais.`, r`$P$ est vrai et $Q$ est faux.`, r`$P$ est faux et $Q$ est vrai.`, r`$P$ et $Q$ sont faux.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Étude d'une famille d'énoncés universels avec paramètre`, prompt: r`Soit $a$ un réel. On considère l'énoncé $P(a)$ : « pour tout réel $x$, $x^2 + ax + a + 3 > 0$ ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(0)$ est vrai.`, r`$P(-2)$ est vrai.`, r`$P(a)$ est vrai si et seulement si $-2 < a < 6$.`, r`$P(6)$ est vrai.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Nombre d'entiers relatifs $a$ rendant $2x^2 + ax + 2$ strictement positif partout`, prompt: r`Combien existe-t-il d'entiers relatifs $a$ tels que l'énoncé « pour tout réel $x$, $2x^2 + ax + 2 > 0$ » soit vrai ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Analyse complète d'un trinôme et de ses quantifications`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 5$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Pour tout réel $x$, $f(x) \geq 0$, et il existe un réel $x$ tel que $f(x) < 1$.`, r`Pour tout réel $x$, $f(x) \geq 1$, et l'égalité $f(x) = 1$ est atteinte pour $x = 2$.`, r`Il existe un réel $x$ tel que $f(x) = 0$.`, r`Pour tout réel $x$, $f(x) > 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-logique-p2-s3": [
    { title: r`Domaine de définition d'un quotient`, prompt: r`Soit $h$ la fonction définie par $h(x) = \dfrac{x^2 - 4}{x - 2}$. Quel est l'ensemble de définition de $h$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{2\}$`, r`$\mathbb{R} \setminus \{-2\}$`, r`$\mathbb{R} \setminus \{-2\,;\,2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux expressions d'une même fonction`, prompt: r`On considère $f(x) = (x + 3)^2 - 9$ et $g(x) = x^2 + 6x$. Les fonctions $f$ et $g$ sont-elles égales sur $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Image d'un quotient qui se simplifie`, prompt: r`Soit $h$ la fonction définie par $h(x) = \dfrac{x^2 - 9}{x - 3}$. Calculer l'image de $5$ par $h$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Reconnaître les fonctions définies sur R`, prompt: r`Parmi les fonctions suivantes, lesquelles sont définies sur $\mathbb{R}$ tout entier ?`, type: "multi", options: [r`$x \mapsto \dfrac{2x + 1}{x^2 + 1}$`, r`$x \mapsto \dfrac{x + 1}{x - 1}$`, r`$x \mapsto \dfrac{x^2 - 3x}{x}$`, r`$x \mapsto 5x^3 - 2x + 1$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Fonction égale à un quotient à simplifier`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{x^2 - 1}{x - 1}$. Laquelle des fonctions suivantes est égale à $f$ ?`, type: "qcm", options: [r`$x \mapsto x + 1$, définie sur $\mathbb{R}$`, r`$x \mapsto x - 1$, définie sur $\mathbb{R} \setminus \{1\}$`, r`$x \mapsto x + 1$, définie sur $\mathbb{R} \setminus \{1\}$`, r`$x \mapsto x + 1$, définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équation rationnelle sans solution parasite`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x^2 - 4}{x - 2} = 5$. Donner la valeur de l'unique solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Comparer deux fonctions dont l'une est un quotient`, prompt: r`Soit $f(x) = \dfrac{x^2 - 9}{x + 3}$ et $g(x) = x - 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est $\mathbb{R} \setminus \{-3\}$.`, r`Les fonctions $f$ et $g$ sont égales.`, r`Pour tout réel $x \neq -3$, on a $f(x) = g(x)$.`, r`L'ensemble de définition de $f$ est $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Ensemble de solutions d'une équation constante`, prompt: r`Vrai ou faux : l'équation $\dfrac{x - 2}{x - 2} = 1$ a pour ensemble de solutions $\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Équation rationnelle sans solution`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'équation $\dfrac{x^2 - 4}{x - 2} = x + 1$ ?`, type: "qcm", options: [r`$\{2\}$`, r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{2\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résolution d'une équation rationnelle`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x^2 - 9}{x - 3} = 2x - 3$. Donner la valeur de l'unique solution.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Identités et égalités valables pour tout réel`, prompt: r`Parmi les égalités suivantes, lesquelles sont des identités vraies pour tout réel $x$ ?`, type: "multi", options: [r`$(x - 2)^2 = x^2 - 4x + 4$`, r`$(x + 1)^2 = x^2 + 1$`, r`$(x - 3)(x + 3) = x^2 - 9$`, r`$\dfrac{x^2}{x} = x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Simplifier un quotient par différence de cubes`, prompt: r`Soit $f(x) = \dfrac{x^3 - 8}{x - 2}$, définie sur $\mathbb{R} \setminus \{2\}$. Donner l'expression simplifiée de $f(x)$ sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2+2*x+4", variable: "x" }, difficulty: 3 },
    { title: r`Équation à paramètre avec valeur interdite`, prompt: r`Soit $m$ un réel. L'équation $\dfrac{x^2 - 1}{x - m} = 0$ admet exactement une solution dans $\mathbb{R}$ :`, type: "qcm", options: [r`$m = 1$ uniquement`, r`$m = -1$ uniquement`, r`$m = 1$ ou $m = -1$`, r`aucune valeur de $m$ ne convient`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Équation de degré trois avec valeur interdite`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x^3 - 4x}{x - 2} = 0$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Discussion d'une équation rationnelle à paramètre`, prompt: r`Soit $m$ un réel et $(E_m)$ l'équation $\dfrac{x^2 - m^2}{x - m} = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $m \neq 0$, l'équation équivaut à $x = -m$ avec $x \neq m$.`, r`Pour $m = 0$, l'équation n'admet aucune solution dans $\mathbb{R}$.`, r`Pour $m = 1$, l'équation a pour unique solution $x = -1$.`, r`Pour tout réel $m$, l'équation admet exactement une solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation bicarrée rationnelle`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x^4 - 5x^2 + 4}{x^2 - 1} = 0$. Donner la somme des carrés des solutions.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Simplification d'un quotient par un cube`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{(x + 2)^3 - 8}{x}$. Donner l'expression développée et réduite de $f(x)$ sur cet ensemble.`, type: "expression", answer: { type: "expression", expected: "x^2+6*x+12", variable: "x" }, difficulty: 5 },
    { title: r`Produit des solutions d'une équation paramétrique`, prompt: r`Pour tout réel $m$, on considère dans $\mathbb{R}$ l'équation $\dfrac{x^2 - 2mx + m^2 - 1}{x - m} = 0$. Quel est le produit des solutions de cette équation ?`, type: "qcm", options: [r`$m^2 - 1$`, r`$m^2 + 1$`, r`$(m - 1)^2$`, r`$m^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Différence de deux quotients de degré quatre`, prompt: r`Pour tout réel $x \notin \{-1\,;\,1\}$, on pose $f(x) = \dfrac{x^4 - 1}{x - 1} - \dfrac{x^4 - 1}{x + 1}$. Donner l'expression développée et réduite de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x^2+2", variable: "x" }, difficulty: 6 },
    { title: r`Valeur du paramètre donnant une équation sans solution`, prompt: r`Pour tout réel $m$, on considère l'équation $(E_m) : \dfrac{x^2 - (m + 2)x + 2m}{x - 2} = 0$. Pour quelle valeur de $m$ l'équation $(E_m)$ n'admet-elle aucune solution dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-logique-p3-s0": [
    { title: r`Bien ouvrir la démonstration d'une implication`, prompt: r`On veut démontrer l'implication : « Si $x$ est un réel tel que $x \ge 3$, alors $2x + 1 \ge 7$. » Quelle phrase peut ouvrir correctement la démonstration ?`, type: "qcm", options: [r`Supposons que $2x + 1 \ge 7$.`, r`Supposons que $x \ge 3$.`, r`Prenons $x = 3$.`, r`Supposons que $x \le 3$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nom du dernier énoncé d'une démonstration`, prompt: r`Dans une démonstration, quel est le nom du dernier énoncé, celui qui établit par exemple que $m + n$ est pair et que l'on cherchait à démontrer ?`, type: "short", answer: { type: "short", accepted: ["conclusion", "la conclusion"] }, difficulty: 1 },
    { title: r`Énoncé qui doit être justifié dans une démonstration`, prompt: r`Dans une démonstration, lequel de ces énoncés doit être justifié par une définition, un théorème déjà démontré ou un calcul ?`, type: "qcm", options: [r`L'hypothèse de l'énoncé, recopiée au départ.`, r`Une définition du cours, rappelée telle quelle.`, r`Un théorème déjà démontré, cité par son nom.`, r`Une affirmation nouvelle qui n'est ni une hypothèse ni un résultat antérieur.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Bien commencer une démonstration universelle`, prompt: r`On veut démontrer que, pour tout réel $x$, $(x + 1)^2 \ge 0$. Quelles phrases peut-on écrire pour commencer la démonstration ? (plusieurs réponses possibles)`, type: "multi", options: [r`Soit $x$ un réel quelconque.`, r`Fixons un réel $x$.`, r`Prenons $x = 2$ pour simplifier.`, r`Supposons que $(x + 1)^2 \ge 0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Annoncer une équivalence par double implication`, prompt: r`Pour démontrer une équivalence $P \Leftrightarrow Q$, on annonce : « Montrons que $P \Rightarrow Q$, puis que... ». Quelle suite complète correctement cette annonce ?`, type: "qcm", options: [r`$P \Rightarrow Q$ une seconde fois.`, r`$\neg P \Rightarrow \neg Q$.`, r`$Q \Rightarrow P$.`, r`$\neg Q \Rightarrow P$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Carré d'un entier pair`, prompt: r`Soit $n$ un entier pair. Par définition, il existe un entier $k$ tel que $n = 2k$. En développant $n^2$, donner l'expression de $n^2$ en fonction de $k$ qui met en évidence que $n^2$ est pair.`, type: "expression", answer: { type: "expression", expected: "4*k^2", variable: "k" }, difficulty: 2 },
    { title: r`Mot qui introduit l'hypothèse d'une implication`, prompt: r`Pour démontrer l'implication $P \Rightarrow Q$, on commence par écrire « ... $P$ ». Donner le mot (verbe conjugué à la première personne du pluriel) qui introduit l'hypothèse $P$.`, type: "short", answer: { type: "short", accepted: ["supposons"] }, difficulty: 2 },
    { title: r`Exhiber un réel pour une démonstration d'existence`, prompt: r`Pour démontrer que $\exists x \in \mathbb{R},\; \dfrac{2x - 1}{3} = 4$, on exhibe un réel $x_0$ tel que $\dfrac{2x_0 - 1}{3} = 4$. Quel réel $x_0$ peut-on exhiber ?`, type: "numeric", answer: { type: "numeric", value: 6.5 }, difficulty: 2 },
    { title: r`Critiquer une démonstration qui suppose la conclusion`, prompt: r`Un élève veut démontrer que, pour tout réel $x$, si $x > 2$ alors $x^2 > 4$. Il écrit : « Supposons $x^2 > 4$. Alors, comme la fonction carré est croissante sur $[0\,;\,+\infty[$, on a $x > 2$. Donc l'implication est vraie. » Quelles critiques sont justifiées ? (plusieurs réponses possibles)`, type: "multi", options: [r`On a supposé la conclusion $x^2 > 4$ au lieu de $x > 2$.`, r`Il fallait partir d'un réel $x > 2$ quelconque.`, r`Le raisonnement vise la réciproque, pas l'implication demandée.`, r`La démonstration est correcte.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Choisir la rédaction rigoureuse pour la somme de deux impairs`, prompt: r`Parmi les quatre rédactions suivantes, laquelle démontre rigoureusement que la somme de deux entiers impairs est un entier pair ?`, type: "qcm", options: [r`Prenons $m = 3$ et $n = 5$ : alors $m + n = 8$ est pair, donc la somme de deux entiers impairs est toujours paire.`, r`Soient $m$ et $n$ deux entiers impairs. Alors $m + n$ est pair, car la somme de deux nombres impairs est paire.`, r`Soient $m$ et $n$ deux entiers impairs, écrits $m = 2k + 1$ et $n = 2l + 1$ avec $k, l \in \mathbb{Z}$. Alors $m + n = 2(k + l + 1)$ est pair.`, r`Soient $m$ et $n$ deux entiers impairs. Alors $m + n = 2(k + l + 1)$, donc $m + n$ est pair.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme de trois entiers consécutifs`, prompt: r`On note $n$ le plus petit de trois entiers consécutifs. La somme de ces trois entiers s'écrit $S = n + (n + 1) + (n + 2)$. Donner l'expression développée et réduite de $S$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n+3", variable: "n" }, difficulty: 3 },
    { title: r`Chaîne d'équivalences sans perte de solution`, prompt: r`Pour résoudre l'équation $x^2 = 3x$ par une chaîne d'équivalences, chaque étape devant être justifiée, quelle chaîne est entièrement correcte ?`, type: "qcm", options: [r`$x^2 = 3x \iff \dfrac{x^2}{x} = 3 \iff x = 3$`, r`$x^2 = 3x \iff x^2 - 3x = 0 \iff x(x - 3) = 0 \iff x = 0 \text{ ou } x = 3$`, r`$x^2 = 3x \iff x = 3$`, r`$x^2 = 3x \iff x^2 - 3x = 0 \iff x(x - 3) = 0 \iff x = 0 \text{ ou } x = -3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rédiger une démonstration avec deux quantificateurs`, prompt: r`Pour démontrer la proposition $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2 + 1$, quelle rédaction est correcte ?`, type: "qcm", options: [r`Soit $x$ un réel quelconque. Posons $y = x^2 + 2$. Alors $y - (x^2 + 1) = 1 > 0$, donc $y > x^2 + 1$ : un tel réel $y$ existe.`, r`Choisissons $x = 0$ et $y = 2$ : on a $2 > 0^2 + 1$, donc la proposition est démontrée.`, r`Soit $y$ un réel quelconque. Posons $x = \sqrt{y - 1}$. Alors $y > x^2 + 1$, donc la proposition est vraie.`, r`Il suffit de supposer que pour tout réel $x$, il existe un réel $y$ tel que $y > x^2 + 1$, ce qui est vrai.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équivalences licites pour $x^2 \ge 9$`, prompt: r`Pour démontrer que, pour tout réel $x$, $x^2 \ge 9 \iff \lvert x \rvert \ge 3$, on peut enchaîner des équivalences. Lesquelles des équivalences suivantes sont vraies pour tout réel $x$ ? (plusieurs réponses possibles)`, type: "multi", options: [r`$x^2 \ge 9 \iff x \ge 3$`, r`$x^2 \ge 9 \iff x^2 - 9 \ge 0$`, r`$x^2 \ge 9 \iff (x - 3)(x + 3) \ge 0$`, r`$x^2 \ge 9 \iff \lvert x \rvert \ge 3$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Factoriser $n^2 - 1$ pour un entier impair`, prompt: r`Soit $n$ un entier impair, écrit $n = 2k + 1$ avec $k \in \mathbb{Z}$. Pour démontrer que $n^2 - 1$ est divisible par $8$, on remarque que $n^2 - 1 = (n - 1)(n + 1)$. En remplaçant $n$ par $2k + 1$, donner l'expression de $n^2 - 1$ en fonction de $k$, sous la forme d'un produit de deux facteurs.`, type: "expression", answer: { type: "expression", expected: "4*k*(k+1)", variable: "k" }, difficulty: 4 },
    { title: r`Repérer un raisonnement circulaire`, prompt: r`Un élève veut démontrer que, pour tout réel $x$, $(x + 1)^2 \ge 2x + 1$. Il écrit : « Supposons $(x + 1)^2 \ge 2x + 1$. Alors $x^2 + 2x + 1 \ge 2x + 1$, donc $x^2 \ge 0$, ce qui est vrai car un carré est positif ou nul. Donc l'inégalité est vraie pour tout réel $x$. » Quelles critiques sont justifiées ? (plusieurs réponses possibles)`, type: "multi", options: [r`On a supposé la conclusion : c'est circulaire.`, r`Il fallait partir d'un $x$ quelconque et calculer la différence.`, r`Les calculs prouvent seulement l'inégalité $\Rightarrow x^2 \ge 0$.`, r`Il suffit de remplacer « Supposons » par « On sait que ».`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Un élément exhibé indépendant du paramètre`, prompt: r`On veut démontrer que, pour tout réel $a$, il existe un réel $x$ tel que $x^2 + ax + 1 > 0$. On cherche donc un réel $x_0$, indépendant de $a$, tel que $x_0^2 + a x_0 + 1 > 0$ pour tout réel $a$. Quel réel $x_0$ peut-on exhiber ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Ordre des quantificateurs dans une démonstration`, prompt: r`On veut démontrer la proposition : « Pour tout entier naturel $n$, il existe un entier naturel $k$ tel que $k > n$. » Quelles affirmations décrivent correctement une démonstration rigoureuse ? (plusieurs réponses possibles)`, type: "multi", options: [r`On commence par fixer un entier naturel $n$ quelconque.`, r`On peut exhiber $k = n + 1$, qui dépend de $n$.`, r`Il faut exhiber un entier $k$ fixé avant de choisir $n$.`, r`On vérifie que $k = n + 1$ est un entier et que $k > n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Comparer quatre rédactions d'une inégalité`, prompt: r`Parmi les quatre rédactions suivantes, laquelle démontre rigoureusement que, pour tout réel $x$, $(x + 2)^2 \ge 8x$ ?`, type: "qcm", options: [r`Soit $x$ un réel tel que $(x + 2)^2 \ge 8x$. Alors $(x - 2)^2 \ge 0$, donc l'inégalité est vraie.`, r`Pour $x = 0$, on a $(0 + 2)^2 = 4 \ge 0 = 8 \times 0$, donc l'inégalité est vraie pour tout réel $x$.`, r`Soit $x$ un réel. On a $(x + 2)^2 = x^2 + 4$ et $x^2 + 4 \ge 8x$ car $x^2 \ge 0$.`, r`Soit $x$ un réel. On a $(x + 2)^2 - 8x = x^2 - 4x + 4 = (x - 2)^2 \ge 0$, donc $(x + 2)^2 \ge 8x$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Bilan des règles de rédaction`, prompt: r`Parmi les quatre affirmations suivantes sur la rédaction d'une démonstration, lesquelles sont correctes ? (plusieurs réponses possibles)`, type: "multi", options: [r`Pour $P \Rightarrow Q$, on suppose $P$ et jamais $Q$.`, r`Pour $\forall x \in E,\; P(x)$, on fixe un $x \in E$ quelconque.`, r`Pour $\exists x \in E,\; P(x)$, on exhibe $x_0$ et on vérifie $P(x_0)$.`, r`Pour $P \Leftrightarrow Q$, une seule implication suffit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-logique-p3-s1": [
    { title: r`Écriture d'un carré pour une inégalité`, prompt: r`On veut démontrer que pour tout réel $x$, on a $x^2-6x+9 \ge 0$. Quelle écriture permet de conclure directement ?`, type: "qcm", options: [r`$x^2-6x+9=(x+3)^2 \ge 0$`, r`$x^2-6x+9=(x-3)^2 \ge 0$`, r`$x^2-6x+9=(x-3)^2+6x \ge 0$`, r`$x^2-6x+9=(x-3)(x+3) \ge 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équivalence d'une inéquation affine`, prompt: r`L'inéquation $3x+1 \le 7$ est équivalente à $x \le a$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Multiplication d'une inéquation par un réel non nul`, prompt: r`Vrai ou faux : pour transformer une inéquation comme $2x \le 6$ en une inéquation équivalente, il suffit de multiplier ses deux membres par un réel non nul. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Signification du symbole d'équivalence`, prompt: r`Dans une démonstration par équivalences, que signifie le symbole $\iff$ placé entre deux assertions ?`, type: "qcm", options: [r`Les deux assertions sont simultanément vraies ou simultanément fausses.`, r`La première assertion implique la seconde, mais la réciproque est fausse.`, r`La seconde assertion implique la première, mais la réciproque est fausse.`, r`Les deux assertions sont vraies pour toute valeur de la variable.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Justifier l'inégalité des carrés pour des réels positifs`, prompt: r`Soient $x$ et $y$ deux réels tels que $0 \le x \le y$. Quelle rédaction démontre correctement que $x^2 \le y^2$ ?`, type: "qcm", options: [r`$y^2-x^2=(y-x)(y+x) \ge 0$ car $y-x \ge 0$ et $y+x \le 0$.`, r`$y^2-x^2=(y-x)^2 \ge 0$ car $y-x \ge 0$.`, r`$y^2-x^2=(y-x)(y+x) \ge 0$ car $y-x \ge 0$ et $y+x \ge 0$.`, r`$x^2 \le y^2$ car la fonction carré est croissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolution d'une équation carrée`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x-2)^2=9$ en raisonnant par équivalences. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Transformations équivalentes valables pour tous réels`, prompt: r`Parmi les transformations suivantes, lesquelles sont des équivalences valables pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$x^2=y^2 \iff x=y$`, r`$x+3=y+3 \iff x=y$`, r`$2x=2y \iff x=y$`, r`$x^2 \ge y^2 \iff x \ge y$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Division par l'inconnue et équivalence`, prompt: r`Un élève affirme : « Pour tout réel $x$, on a $x^2=5x \iff x=5$ », en divisant les deux membres par $x$. Cette équivalence est-elle vraie pour tout réel $x$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Inéquation quotiente avec discussion du signe`, prompt: r`On résout dans $\mathbb{R}$ l'inéquation $\dfrac{3}{x} \le 1$. L'ensemble des solutions est la réunion de $]-\infty\,;\,0[$ et de $[a\,;\,+\infty[$. Donner la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Cas d'égalité dans une inégalité`, prompt: r`Soit $x$ un réel strictement positif. On veut démontrer que $x+\dfrac{4}{x} \ge 4$. Pour quelle valeur de $x$ y a-t-il égalité ?`, type: "qcm", options: [r`$x=1$`, r`$x=4$`, r`Il n'y a aucune égalité possible.`, r`$x=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équation avec deux carrés égaux`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x-1)^2=(x+3)^2$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Équivalence et identité remarquable`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a l'équivalence $(a+b)^2=a^2+b^2 \iff ab=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Minimum d'une somme de carrés sous contrainte`, prompt: r`Soient $x$ et $y$ deux réels tels que $x+y=1$. Quelle est la plus petite valeur possible de $x^2+y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Différence de deux carrés développés`, prompt: r`Pour tout réel $x$, développer et réduire l'expression $(2x-1)^2-(2x+1)^2$.`, type: "expression", answer: { type: "expression", expected: "-8*x", variable: "x" }, difficulty: 4 },
    { title: r`Affirmations vraies sur des identités et inégalités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $(x-1)^2=(1-x)^2$.`, r`Pour tout réel $x>0$, $x+\dfrac{1}{x} \ge 2$.`, r`Pour tout réel $x$, $\sqrt{x^2}=x$.`, r`Si $0 \le x \le y$, alors $x^2 \le y^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Identité pour démontrer une inégalité à trois variables`, prompt: r`Pour démontrer directement que pour tous réels $a$, $b$ et $c$, on a $a^2+b^2+c^2 \ge ab+bc+ca$, quelle identité peut-on utiliser ?`, type: "qcm", options: [r`$a^2+b^2+c^2-ab-bc-ca=\dfrac{1}{2}\left((a-b)^2+(b-c)^2+(c-a)^2\right)$`, r`$a^2+b^2+c^2-ab-bc-ca=(a-b)^2+(b-c)^2+(c-a)^2$ pour tous réels $a$, $b$, $c$`, r`$a^2+b^2+c^2-ab-bc-ca=\dfrac{1}{2}\left((a+b)^2+(b+c)^2+(c+a)^2\right)$`, r`$a^2+b^2+c^2-ab-bc-ca=(a+b+c)^2-2(ab+bc+ca)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation bicarrée`, prompt: r`On résout dans $\mathbb{R}$ l'équation $(x^2+1)^2=4x^2$. Combien de solutions réelles distinctes obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Différence de carrés de trinômes`, prompt: r`Pour tout réel $x$, développer et réduire l'expression $(x^2+x+1)^2-(x^2-x+1)^2$.`, type: "expression", answer: { type: "expression", expected: "4*x^3+4*x", variable: "x" }, difficulty: 5 },
    { title: r`Minimum d'un produit symétrique`, prompt: r`Soient $a$ et $b$ deux réels strictement positifs. Quelle est la plus petite valeur possible de $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Synthèse : quatre affirmations à départager`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $(x^2+1)^2 \ge 4x^2$.`, r`Pour tout réel $x$, $\dfrac{x}{x^2+1} \le \dfrac{1}{2}$.`, r`Pour tout réel $x$ non nul, $x+\dfrac{1}{x} \ge 2$.`, r`Pour tout réel $y \ge 0$, l'équation $x^2=y$ admet exactement une solution réelle $x$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-logique-p0-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une proposition est un énoncé mathématique vrai ou faux, sans ambiguïté, qui ne dépend d'aucune variable libre.

**Étape 2 — Examiner chaque énoncé.**
A, B et C contiennent les variables libres $x$ ou $n$ : leur valeur de vérité dépend de ces variables, donc ce ne sont pas des propositions. D affirme que $11$ est premier ; c'est un énoncé vrai, donc une proposition.

**Étape 3 — Conclure.**
Seul D possède une valeur de vérité bien définie.

> **Conclusion.** La bonne réponse est la proposition D : « $11$ est un nombre premier. »`,
    r`**Étape 1 — Identifier les composantes.**
La proposition est la conjonction de $P$ : « $9$ est impair » et de $Q$ : « $7$ est premier ».

**Étape 2 — Évaluer $P$ et $Q$.**
$9 = 2 \times 4 + 1$ n'est pas divisible par $2$, donc $9$ est impair : $P$ est vraie. $7$ n'a pas d'autre diviseur positif que $1$ et $7$ : $Q$ est vraie.

**Étape 3 — Appliquer la définition.**
$P \land Q$ est vraie exactement lorsque $P$ et $Q$ sont toutes deux vraies, ce qui est le cas.

> **Conclusion.** La proposition est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la définition.**
La négation $\neg P$ est vraie exactement lorsque $P$ est fausse. Ici, $P$ est « $x \le 5$ ».

**Étape 2 — Nier l'inégalité.**
Dire que $x \le 5$ est faux signifie que $x$ n'est pas inférieur ou égal à $5$, donc que $x$ est strictement supérieur à $5$ : $\neg P$ s'écrit $x > 5$.

**Étape 3 — Éliminer les autres propositions.**
A ($x < 5$) et C ($x \neq 5$) sont vraies pour $x = 3$ alors que $P$ l'est aussi. B ($x \ge 5$) est vraie pour $x = 5$ alors que $P$ l'est aussi.

> **Conclusion.** La bonne réponse est la proposition D : « $x > 5$ ».`,
    r`**Étape 1 — Évaluer les composantes.**
$12$ est pair, $9$ n'est pas premier, $8$ n'est pas impair, $15$ est multiple de $5$, $7$ n'est pas pair et $7$ est premier.

**Étape 2 — Examiner chaque proposition.**
A : vrai et faux, donc faux. B : vrai ou faux, donc vrai. C : faux ou vrai, donc vrai (le « ou » est inclusif). D : faux et vrai, donc faux.

**Étape 3 — Conclure.**
Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $12$ est pair ou $9$ est premier. » et la proposition C : « $8$ est impair ou $15$ est multiple de $5$. ».`,
    r`**Étape 1 — Nier chaque composante.**
La négation de $x \ge 2$ est $x < 2$ ; celle de $y < 5$ est $y \ge 5$.

**Étape 2 — Nier la disjonction.**
La proposition initiale est vraie dès qu'une composante est vraie. Sa négation n'est donc vraie que si les deux composantes sont fausses : on remplace « ou » par « et ». On obtient $x < 2$ et $y \ge 5$.

**Étape 3 — Éliminer les distracteurs.**
A conserve « ou » ; B est la proposition initiale ; D oublie le cas $y = 5$, car la négation de $y < 5$ est $y \ge 5$.

> **Conclusion.** La bonne réponse est la proposition C : « $x < 2$ et $y \ge 5$ ».`,
    r`**Étape 1 — Évaluer $P$ et $Q$.**
$12 = 4 \times 3$, donc $4$ divise $12$ : $P$ est vraie. $9$ est impair, donc $Q$ est fausse.

**Étape 2 — Examiner chaque affirmation.**
$P \land Q$ est fausse (vrai et faux), donc A est fausse. $P \lor Q$ est vraie car $P$ est vraie : B est vraie. $\neg P$ est fausse et $\neg Q$ est vraie : C est fausse, D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P \lor Q$ est vraie. » et la proposition D : « $\neg Q$ est vraie. ».`,
    r`**Étape 1 — Évaluer $P_1$ et $P_2$.**
Pour $P_1$, $5$ est impair et $10$ est pair : les deux composantes sont vraies, donc la disjonction est vraie. Pour $P_2$, $5$ n'est pas pair et $10$ n'est pas impair : la conjonction est fausse.

**Étape 2 — Évaluer $P_3$ et $P_4$.**
$7$ est premier et $21 = 3 \times 7$ est multiple de $3$ : $P_3$ est vraie. $4$ n'est pas impair et $9$ n'est pas multiple de $2$ : $P_4$ est fausse.

**Étape 3 — Compter les propositions vraies.**
Seules $P_1$ et $P_3$ sont vraies, soit $2$ propositions.

> **Conclusion.** Le nombre de propositions vraies est $\boxed{2}$.`,
    r`**Étape 1 — Traduire « ni ... ni ... ».**
« $14$ n'est ni impair ni multiple de $7$ » s'écrit $\neg A \land \neg B$, avec $A$ : « $14$ est impair » et $B$ : « $14$ est multiple de $7$ ».

**Étape 2 — Évaluer $A$ et $B$.**
$14 = 2 \times 7$ est pair, donc $A$ est fausse et $\neg A$ est vraie. Mais $14 = 7 \times 2$ est multiple de $7$, donc $B$ est vraie et $\neg B$ est fausse.

**Étape 3 — Conclure.**
$\neg A \land \neg B$ est la conjonction de « vrai » et de « faux » : elle est fausse.

> **Conclusion.** La proposition est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Nier chaque inégalité.**
La négation de $x > 1$ est $x \le 1$ et non $x < 1$. La négation de $y \le 4$ est $y > 4$.

**Étape 2 — Nier la conjonction.**
La négation de $P \land Q$ est vraie dès que l'une des deux composantes est fausse. Il faut donc remplacer « et » par « ou » : on obtient $x \le 1$ ou $y > 4$.

**Étape 3 — Éliminer les distracteurs.**
A garde « et » ; C se trompe sur les bornes ; D est la proposition initiale. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x \le 1$ ou $y > 4$ ».`,
    r`**Étape 1 — Évaluer $P$, $Q$ et $R$.**
$10$ n'est pas multiple de $3$ : $P$ fausse. $10$ est pair : $Q$ vraie. $10$ est divisible par $2$ et $5$ : $R$ fausse.

**Étape 2 — Calculer chaque proposition.**
a. $P \lor Q$ : faux ou vrai, donc vraie.
b. $\neg Q \lor R$ : faux ou faux, donc fausse.
c. $\neg(P \lor R)$ : $P \lor R$ est fausse, donc sa négation est vraie.
d. $(\neg P) \land Q \land (\neg R)$ : vrai et vrai et vrai, donc vraie.

**Étape 3 — Compter.**
Les propositions a, c et d sont vraies, soit $3$.

> **Conclusion.** Le nombre de propositions vraies est $\boxed{3}$.`,
    r`**Étape 1 — Valeurs de vérité.**
$P$ vraie, $Q$ fausse et $R$ vraie donnent $\neg P$ fausse.

**Étape 2 — Calculer chaque proposition.**
A : $(\neg P) \land Q$ est faux et faux, donc faux. B : $P \land Q$ est faux, donc $\neg(P \land Q)$ est vraie. C : $\neg P$ et $Q \land R$ sont faux, donc la disjonction est fausse. D : $P \lor Q$ est vraie, sa négation est fausse, mais $\lor R$ la rend vraie.

**Étape 3 — Conclure.**
Seules B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\neg(P \land Q)$ » et la proposition D : « $\neg(P \lor Q) \lor R$ ».`,
    r`**Étape 1 — Repérer la portée des négations.**
Dans $\neg(P \land Q)$, la négation porte sur toute la conjonction ; dans $(\neg P) \land Q$, elle ne porte que sur $P$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $P$ vraie et $Q$ fausse. Alors $P \land Q$ est fausse, donc $\neg(P \land Q)$ est vraie. Mais $\neg P$ est fausse, donc $(\neg P) \land Q$ est fausse.

**Étape 3 — Conclure.**
Les deux propositions n'ont pas la même valeur de vérité : elles ne sont pas équivalentes.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire « ni $P$ ni $Q$ ».**
« Ni $P$ ni $Q$ » signifie que $P$ et $Q$ sont toutes deux fausses : c'est $\neg P \land \neg Q$.

**Étape 2 — Reconnaître la négation de la disjonction.**
La négation de $P \lor Q$ est vraie quand $P$ et $Q$ sont toutes deux fausses, comme $\neg P \land \neg Q$. A est vraie.

**Étape 3 — Éliminer les distracteurs.**
B est vraie si $P$ est vraie et $Q$ fausse, C si $P$ et $Q$ sont vraies, D si $P$ est fausse et $Q$ vraie ; dans ces cas, « ni $P$ ni $Q$ » est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\neg(P \lor Q)$ ».`,
    r`**Étape 1 — Traduire le règlement.**
Le « ou » n'exclut pas les deux possibilités : $S$ s'écrit $P \lor Q$, donc A est vraie.

**Étape 2 — Interpréter le « ou » inclusif.**
Si $P$ et $Q$ sont vraies, $P \lor Q$ est vraie : les deux sont permis. B est fausse.

**Étape 3 — Nier la disjonction.**
La négation de $P \lor Q$ est $\neg P \land \neg Q$ : elle est vraie quand $P$ et $Q$ sont fausses. C est vraie, D fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S$ s'écrit $P \lor Q$. » et la proposition C : « La négation de $S$ est $\neg P \land \neg Q$. ».`,
    r`**Étape 1 — Déduire $P$, $Q$ et $R$.**
$P \land Q$ vraie impose $P$ et $Q$ vraies. $\neg P \lor R$ fausse impose $\neg P$ fausse et $R$ fausse, ce qui est cohérent avec $P$ vraie.

**Étape 2 — Évaluer les quatre propositions.**
a. $\neg P \lor Q$ : faux ou vrai, donc vraie.
b. $P \land \neg R$ : vrai et vrai, donc vraie.
c. $\neg(P \lor Q)$ et $R$ sont fausses, donc la conjonction est fausse.
d. $\neg Q \lor R$ est fausse, donc la conjonction avec $P$ est fausse.

**Étape 3 — Compter.**
Seules a et b sont vraies, soit $2$.

> **Conclusion.** Le nombre de propositions vraies est $\boxed{2}$.`,
    r`**Étape 1 — Exploiter $\neg P \land R$.**
La conjonction $\neg P \land R$ est vraie, donc $\neg P$ est vraie et $R$ est vraie. Ainsi $P$ est fausse et $R$ est vraie.

**Étape 2 — Déterminer $Q$.**
La proposition $P \lor Q$ est vraie. Comme $P$ est fausse, c'est $Q$ qui doit être vraie. On vérifie que $P \land Q$ est alors bien fausse, puisque $P$ est fausse.

**Étape 3 — Évaluer $Q \land R$.**
$Q$ est vraie et $R$ est vraie, donc leur conjonction $Q \land R$ est vraie.

> **Conclusion.** La proposition $Q \land R$ est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Traduire la condition.**
La proposition est une conjonction : elle est vraie lorsque $n$ est pair ou multiple de $3$, et que $n$ n'est pas multiple de $6$. Comptons d'abord les entiers de $1$ à $30$ qui sont pairs ou multiples de $3$.

**Étape 2 — Compter par inclusion-exclusion.**
Il y a $15$ entiers pairs et $10$ multiples de $3$ (car $30/3=10$) ; parmi eux, $5$ multiples de $6$ sont comptés deux fois. Le nombre d'entiers pairs ou multiples de $3$ vaut donc $15+10-5=20$.

**Étape 3 — Retirer les multiples de $6$.**
Les multiples de $6$ sont exactement $6,12,18,24,30$, soit $5$ entiers, qui ne conviennent pas. Il reste $20-5=15$ entiers.

> **Conclusion.** La proposition est vraie pour $\boxed{15}$ entiers.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que la proposition $P \lor R$ soit fausse. Alors $P$ est fausse et $R$ est fausse. Comme $P \lor Q$ est vraie et que $P$ est fausse, $Q$ doit être vraie.

**Étape 2 — Trouver la contradiction.**
Avec $Q$ vraie et $R$ fausse, la proposition $Q \land \neg R$ est vraie, ce qui contredit l'hypothèse « $Q \land \neg R$ est fausse ». L'hypothèse de départ est donc impossible.

**Étape 3 — Vérifier directement.**
Si $P$ est vraie, $P \lor R$ est vraie. Si $P$ est fausse, alors $\neg P \lor R$ est vraie donc $R$ est vraie, et $P \lor R$ est encore vraie.

> **Conclusion.** La proposition $P \lor R$ est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Nier la disjonction.**
La proposition $\neg(A \lor B)$ est fausse exactement lorsque $A \lor B$ est vraie, c'est-à-dire lorsque $A$ est vraie ou $B$ est vraie. Il faut donc compter les entiers de $1$ à $60$ qui appartiennent à $A$ ou à $B$.

**Étape 2 — Compter les entiers de $A$.**
$A$ signifie que $n$ est pair et multiple de $5$, donc que $n$ est multiple de $10$. Entre $1$ et $60$, il y a $6$ multiples de $10$ : $10,20,30,40,50,60$.

**Étape 3 — Compter les entiers de $B$.**
$B$ signifie que $n$ est impair et multiple de $3$. Les multiples de $3$ impairs sont $3,9,15,21,27,33,39,45,51,57$, soit $10$ entiers. Les ensembles $A$ et $B$ sont disjoints car les multiples de $10$ sont pairs. Au total, $6+10=16$ entiers rendent $\neg(A\lor B)$ fausse.

> **Conclusion.** La proposition est fausse pour $\boxed{16}$ entiers.`,
    r`**Étape 1 — Raisonner par cas sur $P$.**
Si $P$ est vraie, la proposition $\neg P \lor R$ impose $R$ vraie. Comme $Q \land R$ est fausse et que $R$ est vraie, $Q$ est fausse. Si $P$ est fausse, la proposition $P \lor Q$ impose $Q$ vraie ; comme $Q \land R$ est fausse et que $Q$ est vraie, $R$ est fausse.

**Étape 2 — Examiner chaque affirmation.**
Dans les deux cas, une seule de $P$ et $Q$ est vraie : A est vraie. De plus $P$ et $R$ ont toujours la même valeur (toutes deux vraies, puis toutes deux fausses) : B est vraie. $Q$ n'est pas toujours vraie, car elle est fausse lorsque $P$ est vraie : C est fausse. Enfin $P$ et $Q$ ne sont jamais vraies ensemble, donc $P \land Q$ est fausse : D est vraie.

> **Conclusion.** Les bonnes réponses sont A : « Une seule de $P$ et $Q$ est vraie. », B : « $P$ et $R$ ont même valeur. » et D : « $P \land Q$ est fausse. ».`,
  ],
  "1re-logique-p0-s1": [
    r`**Étape 1 — Appliquer les lois de De Morgan.**
La négation d'une disjonction $A \lor B$ est $(\neg A) \land (\neg B)$ : le « ou » devient « et » et chaque inégalité change de sens.
**Étape 2 — Nier chaque inégalité.**
La négation de $x \leq -2$ est $x > -2$ ; celle de $x > 5$ est $x \leq 5$. La négation cherchée est donc « $x > -2$ et $x \leq 5$ ».
**Étape 3 — Éliminer les distracteurs et vérifier.**
A garde le « ou », B et D inversent mal les bornes. Pour $x=0$, la proposition initiale est fausse et « $0 > -2$ et $0 \leq 5$ » est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $x > -2$ et $x \leq 5$ ».`,
    r`**Étape 1 — Compter les valeurs possibles.**
Chacune des $4$ propositions élémentaires peut prendre deux valeurs de vérité : vraie ou fausse.
**Étape 2 — Dénombrer les combinaisons.**
Les valeurs se choisissent indépendamment, donc le nombre de lignes de la table de vérité est
$$2 \times 2 \times 2 \times 2 = 2^4 = 16.$$
**Étape 3 — Vérifier sur un petit cas.**
Pour $2$ propositions, on obtient bien $4$ lignes : $(V,V)$, $(V,F)$, $(F,V)$ et $(F,F)$. La formule $2^n$ donne donc $2^4=16$ pour $n=4$.

> **Conclusion.** La table de vérité comporte $\boxed{16}$ lignes.`,
    r`**Étape 1 — Dresser la table de vérité de $\neg(\neg P)$.**
Si $P$ est vraie, $\neg P$ est fausse, puis $\neg(\neg P)$ est vraie. Si $P$ est fausse, $\neg P$ est vraie, puis $\neg(\neg P)$ est fausse.
**Étape 2 — Conclure à l'équivalence.**
$\neg(\neg P)$ a exactement la même table de vérité que $P$ : c'est la loi de la double négation.
**Étape 3 — Éliminer les autres propositions.**
A est l'opposée de $P$ ; C est toujours fausse et D toujours vraie, alors que $\neg(\neg P)$ dépend de la valeur de $P$.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ ».`,
    r`**Étape 1 — Étudier $P \lor \neg P$ et $P \land \neg P$.**
Si $P$ est vraie, $P \lor \neg P$ est vraie et $P \land \neg P$ est fausse. Si $P$ est fausse, $\neg P$ est vraie : $P \lor \neg P$ est encore vraie et $P \land \neg P$ encore fausse. Ainsi A est toujours vraie et B toujours fausse (tiers exclu).
**Étape 2 — Étudier C et D.**
C est la négation d'une proposition toujours fausse, donc C est toujours vraie. D est la négation d'une proposition toujours vraie, donc D est toujours fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P \lor \neg P$ » et la proposition C : « $\neg(P \land \neg P)$ ».`,
    r`**Étape 1 — Appliquer les lois de De Morgan.**
La négation d'une conjonction $A \land B$ est $(\neg A) \lor (\neg B)$ : le « et » devient « ou » et chaque composante est niée.
**Étape 2 — Nier chaque composante.**
La négation de $x \neq 3$ est $x = 3$ ; celle de $x \leq 7$ est $x > 7$. La négation est donc « $x = 3$ ou $x > 7$ ».
**Étape 3 — Éliminer les distracteurs et vérifier.**
B garde le « et » ; C ne nie pas $x \neq 3$ ; D garde $x \geq 7$ au lieu de $x > 7$. Pour $x = 3$, la proposition initiale est fausse et « $3 = 3$ ou $3 > 7$ » est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $x = 3$ ou $x > 7$ ».`,
    r`**Étape 1 — Conditionner par $P$.**
La proposition $P \land (Q \lor \neg R)$ est vraie si et seulement si $P$ est vraie et $Q \lor \neg R$ est vraie. Il suffit donc d'étudier les $4$ lignes où $P$ est vraie.
**Étape 2 — Étudier $Q \lor \neg R$.**
Cette disjonction est fausse uniquement lorsque $Q$ est fausse et $\neg R$ est fausse, c'est-à-dire $Q$ fausse et $R$ vraie. Elle est donc vraie sur $3$ des $4$ lignes restantes.
**Étape 3 — Vérifier.**
Les lignes favorables sont $(V,V,V)$, $(V,V,F)$ et $(V,F,F)$, ce qui fait bien $3$ lignes.

> **Conclusion.** La proposition est vraie sur $\boxed{3}$ des $8$ lignes.`,
    r`**Étape 1 — Vérifier A et D (disjonction).**
La négation de $P \lor Q$ est vraie quand $P \lor Q$ est fausse, c'est-à-dire quand $P$ et $Q$ sont toutes deux fausses : c'est $(\neg P) \land (\neg Q)$. Donc A est correcte et D, qui garde un « ou », est fausse.
**Étape 2 — Vérifier B et C (conjonction).**
La négation de $P \land Q$ est $(\neg P) \lor (\neg Q)$ : B est fausse. Enfin $\neg(P \land \neg Q) \equiv (\neg P) \lor \neg(\neg Q) \equiv (\neg P) \lor Q$ : C est correcte.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$ » et la proposition C : « $\neg(P \land \neg Q) \equiv (\neg P) \lor Q$ ».`,
    r`**Étape 1 — Nier la disjonction avec De Morgan.**
D'après les lois de De Morgan, $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$ : la négation d'un « ou » est un « et ».
**Étape 2 — Comparer avec la proposition donnée.**
La proposition $(\neg P) \lor (\neg Q)$ garde un « ou » : elle n'est pas équivalente à $\neg(P \lor Q)$.
**Étape 3 — Donner un contre-exemple.**
Pour $P$ vraie et $Q$ fausse, $\neg(P \lor Q)$ est fausse alors que $(\neg P) \lor (\neg Q)$ est vraie. Les deux propositions n'ont pas la même table de vérité.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Nier la conjonction extérieure.**
D'après la loi de De Morgan pour $\land$ : $\neg\big(P \land \neg(Q \lor R)\big) \equiv (\neg P) \lor \neg(\neg(Q \lor R))$.
**Étape 2 — Simplifier la double négation.**
Comme $\neg(\neg(Q \lor R)) \equiv Q \lor R$, la proposition devient $(\neg P) \lor (Q \lor R)$, soit $\neg P \lor Q \lor R$ par associativité du « ou ».
**Étape 3 — Éliminer les distracteurs.**
A garde le « et » extérieur ; B applique mal De Morgan ; C oublie la double négation.

> **Conclusion.** La bonne réponse est la proposition D : « $\neg P \lor Q \lor R$ ».`,
    r`**Étape 1 — Distribuer $P$ sur la disjonction.**
La distributivité de $\land$ sur $\lor$ donne $P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)$ : A est vraie.
**Étape 2 — Utiliser commutativité et associativité.**
En permutant les facteurs dans chaque terme, on obtient $(Q \land P) \lor (R \land P)$ : C est vraie. De plus $Q \lor R \equiv R \lor Q$, donc $P \land (R \lor Q)$ est équivalente : D est vraie.
**Étape 3 — Réfuter B.**
B est la distributivité de $\lor$ sur $\land$, soit $P \lor (Q \land R)$. Pour $P$ fausse, $Q$ vraie et $R$ fausse, B est vraie alors que $P \land (Q \lor R)$ est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(P \land Q) \lor (P \land R)$ », la proposition C : « $(Q \land P) \lor (R \land P)$ » et la proposition D : « $P \land (R \lor Q)$ ».`,
    r`**Étape 1 — Nier la proposition $P(x)$.**
D'après les lois de De Morgan, $\neg P(x)$ s'écrit « $x > -2$ et $x < 3$ » : la négation de $x \leq -2$ est $x > -2$ et celle de $x \geq 3$ est $x < 3$.
**Étape 2 — Reconnaître l'intervalle.**
L'ensemble des réels $x$ tels que $\neg P(x)$ est vraie est donc l'intervalle ouvert $]-2\,;\,3[$.
**Étape 3 — Calculer sa longueur et vérifier.**
Sa longueur vaut $3 - (-2) = 5$. Pour $x = 0$, $P(0)$ est fausse et $\neg P(0)$ est vraie ; pour $x = 3$, $P(3)$ est vraie, donc $3$ est bien exclu.

> **Conclusion.** La longueur de l'intervalle est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer De Morgan.**
La négation d'une disjonction est la conjonction des négations : $\neg(\neg P \lor Q) \equiv \neg(\neg P) \land (\neg Q)$.
**Étape 2 — Simplifier la double négation.**
Comme $\neg(\neg P) \equiv P$, on obtient $P \land \neg Q$.
**Étape 3 — Éliminer les distracteurs.**
B nie $P$ et oublie de nier $Q$ ; C garde le « ou » ; D recopie $\neg P \lor Q$ sans la nier. Pour $P$ vraie et $Q$ fausse, $\neg P \lor Q$ est fausse donc sa négation est vraie, comme $P \land \neg Q$.

> **Conclusion.** La bonne réponse est la proposition A : « $P \land \neg Q$ ».`,
    r`**Étape 1 — Vérifier A.**
C'est la distributivité de $\lor$ sur $\land$ : $P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$. A est vraie.
**Étape 2 — Vérifier B et C.**
Pour B : $P \land (Q \lor P) \equiv (P \land Q) \lor P \equiv P$, car $P \land Q$ implique $P$. Pour C : $(P \land Q) \lor (P \land \neg Q) \equiv P \land (Q \lor \neg Q) \equiv P \land V \equiv P$. B et C sont vraies.
**Étape 3 — Réfuter D.**
$Q \land \neg Q$ est toujours fausse, donc $P \lor (Q \land \neg Q) \equiv P$, et non $\neg P$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$ », la proposition B : « $P \land (Q \lor P) \equiv P$ » et la proposition C : « $(P \land Q) \lor (P \land \neg Q) \equiv P$ ».`,
    r`**Étape 1 — Réécrire la première partie.**
D'après De Morgan, $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$. La proposition étudiée est donc $(\neg P) \lor (\neg Q) \lor (P \land \neg Q)$.
**Étape 2 — Simplifier.**
Le terme $P \land \neg Q$ est plus restrictif que $\neg Q$ : s'il est vrai, $\neg Q$ l'est aussi. Comme $\neg Q$ figure déjà dans la disjonction, il est absorbé et il reste $(\neg P) \lor (\neg Q)$.
**Étape 3 — Éliminer les distracteurs.**
A est faux pour $P$ fausse et $Q$ fausse ; B est fausse pour $P$ vraie et $Q$ fausse ; D est fausse pour $P$ fausse et $Q$ vraie, alors que la proposition initiale y est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $\neg P \lor \neg Q$ ».`,
    r`**Étape 1 — Étudier le premier terme.**
$P \land \neg Q \land R$ est vraie seulement si $P$ est vraie, $Q$ fausse et $R$ vraie : une seule ligne, $(V,F,V)$.
**Étape 2 — Étudier le second terme.**
$Q \land \neg R$ est vraie seulement si $Q$ est vraie et $R$ fausse ; $P$ peut alors prendre deux valeurs : $(V,V,F)$ et $(F,V,F)$. Ces lignes sont distinctes de $(V,F,V)$.
**Étape 3 — Additionner.**
La disjonction est vraie sur $1 + 2 = 3$ lignes. Aucune ligne ne vérifie les deux termes à la fois, car le premier impose $Q$ fausse et le second $Q$ vraie.

> **Conclusion.** La proposition est vraie sur $\boxed{3}$ des $8$ lignes.`,
    r`**Étape 1 — Nier la disjonction du membre de droite.**
D'après la loi de De Morgan, $\neg\big((P \land Q) \lor \neg R\big) \equiv \neg(P \land Q) \land \neg(\neg R)$.
**Étape 2 — Simplifier la double négation.**
Comme $\neg(\neg R) \equiv R$, le membre de droite devient $\neg(P \land Q) \land R$, ce qui est exactement le membre de gauche.
**Étape 3 — Contrôler sur un cas.**
Pour $P$ vraie, $Q$ vraie et $R$ fausse : $\neg(P \land Q) \land R$ est fausse, et $(P \land Q) \lor \neg R$ est vraie donc sa négation aussi est fausse. Les deux propositions ont la même table de vérité.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer avec De Morgan.**
$\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$. La proposition devient donc $(\neg P \land \neg Q) \lor (P \land \neg Q)$.
**Étape 2 — Factoriser par $\neg Q$.**
Les deux termes contiennent $\neg Q$ : par distributivité à l'envers, on obtient $\neg Q \land (\neg P \lor P)$.
**Étape 3 — Simplifier et éliminer les distracteurs.**
Or $\neg P \lor P$ est toujours vraie (tiers exclu), donc la proposition équivaut à $\neg Q$. A est fausse pour $P$ vraie et $Q$ fausse ; C est fausse pour $P$ fausse et $Q$ fausse ; D est vraie pour $P$ fausse et $Q$ vraie, où la proposition initiale est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\neg Q$ ».`,
    r`**Étape 1 — Raisonner suivant $P$ et $Q$.**
- Si $P$ et $Q$ sont vraies : le premier terme est vrai, donc $(V,V,V)$ et $(V,V,F)$ sont vraies.
- Si $P$ vraie et $Q$ fausse : les trois termes sont faux, donc $(V,F,V)$ et $(V,F,F)$ sont fausses.
- Si $P$ fausse et $Q$ vraie : la proposition vaut $R \lor \neg R$, toujours vraie ; $(F,V,V)$ et $(F,V,F)$ sont vraies.
- Si $P$ et $Q$ sont fausses : la proposition vaut $R$, donc seule $(F,F,V)$ est vraie.
**Étape 2 — Additionner.**
On obtient $2 + 0 + 2 + 1 = 5$ lignes vraies.

> **Conclusion.** La proposition est vraie sur $\boxed{5}$ des $8$ lignes.`,
    r`**Étape 1 — Analyser $F$.**
$F$ exige $P \lor Q$ (au moins une proposition vraie) et $\neg(P \land Q)$ (pas les deux à la fois) : $F$ est vraie exactement quand une seule des deux est vraie.
**Étape 2 — Analyser $G$.**
$G$ décrit « $P$ vraie et $Q$ fausse » ou « $P$ fausse et $Q$ vraie » : c'est la même condition. Donc $F \equiv G$, et A et D sont vraies.
**Étape 3 — Réfuter B et C.**
Pour $P$ et $Q$ fausses, $\neg(P \land Q)$ est vraie mais $F$ est fausse : B est fausse. $F$ est vraie pour $P$ vraie et $Q$ fausse : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F$ et $G$ ont la même table de vérité. » et la proposition D : « $G$ est vraie exactement lorsque $P$ et $Q$ ont des valeurs de vérité différentes. ».`,
    r`**Étape 1 — Interpréter les deux premières conditions.**
$(P \lor Q) \land \neg(P \land Q)$ signifie « au moins une des propositions $P$, $Q$ est vraie, mais pas les deux » : exactement l'une des deux est vraie. Il y a donc $2$ choix pour le couple $(P,Q)$ : $(V,F)$ ou $(F,V)$.
**Étape 2 — Compter pour $(R,S)$.**
Indépendamment, $R \lor S$ est vraie dans $3$ cas sur $4$ : $(V,V)$, $(V,F)$ et $(F,V)$.
**Étape 3 — Multiplier.**
Le nombre de lignes vraies est donc $2 \times 3 = 6$.

> **Conclusion.** La proposition est vraie sur $\boxed{6}$ des $16$ lignes.`,
  ],
  "1re-logique-p0-s2": [
    r`**Étape 1 — Tester la proposition C.**
Pour tout réel $x$, on a $(x-3)^2 \ge 0$, car un carré est toujours positif ou nul. La proposition C est donc vraie.

**Étape 2 — Réfuter les autres propositions.**
A est fausse : $x^2=3$ donne $x=\sqrt{3}$ ou $x=-\sqrt{3}$, irrationnels, donc aucun rationnel ne convient. B est fausse : pour $x=\frac{1}{2}$, $x^2=\frac{1}{4}<\frac{1}{2}$. D est fausse : $x^2=9$ a deux solutions, $3$ et $-3$.

> **Conclusion.** La bonne réponse est la proposition C : « $\forall x \in \mathbb{R},\; (x-3)^2 \ge 0$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $4x+20=0$ équivaut à $4x=-20$, puis à $x=-5$ après division par $4$.

**Étape 2 — Prouver l'existence.**
Le réel $x=-5$ vérifie l'équation : $4\times(-5)+20=-20+20=0$. L'existence est donc acquise.

**Étape 3 — Prouver l'unicité.**
Si un réel $x$ vérifie $4x+20=0$, alors $4x=-20$ et donc $x=-5$. Il n'existe donc qu'un seul réel solution.

> **Conclusion.** La proposition $\exists! x \in \mathbb{R},\; 4x + 20 = 0$ est vraie et l'unique réel solution est $\boxed{-5}$.`,
    r`**Étape 1 — Comprendre la proposition.**
La proposition $\forall x \in \mathbb{Z},\; x^3 \ge x$ affirme que l'inégalité $x^3 \ge x$ est vraie pour chaque entier relatif $x$. Un seul contre-exemple suffit à la réfuter.

**Étape 2 — Chercher un contre-exemple.**
Testons $x=-2$, qui appartient bien à $\mathbb{Z}$ : $(-2)^3=-8$ et $-8 \le -2$, donc $-8 \ge -2$ est faux.

**Étape 3 — Conclure.**
L'entier $-2$ réfute la proposition universelle : celle-ci est donc fausse.

> **Conclusion.** La proposition est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Repérer la variable liée.**
Dans « $\forall t \in \mathbb{R},\; t^2 + 1 > 0$ », $t$ est liée par le quantificateur $\forall$ : c'est une variable muette que l'on peut renommer.

**Étape 2 — Renommer.**
En remplaçant $t$ par $x$, on obtient $\forall x \in \mathbb{R},\; x^2 + 1 > 0$ : c'est la proposition B.

**Étape 3 — Éliminer les autres.**
A utilise $\exists$ au lieu de $\forall$ ; C laisse $t$ libre ; D quantifie sur $\mathbb{N}$ et non sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\forall x \in \mathbb{R},\; x^2 + 1 > 0$ ».`,
    r`**Étape 1 — Caractériser un contre-exemple.**
Un contre-exemple est un élément $x$ de $E$ pour lequel $x^2 \ge 2x$ est faux, c'est-à-dire $x^2 < 2x$, ou encore $x(x-2) < 0$.

**Étape 2 — Tester les éléments de $E$.**
Pour $x=-2$ : $4 \ge -4$, vrai. Pour $x=-1$ : $1 \ge -2$, vrai. Pour $x=0$ : $0 \ge 0$, vrai. Pour $x=1$ : $1 < 2$, faux. Pour $x=2$ : $4 \ge 4$, vrai. Pour $x=3$ : $9 \ge 6$, vrai.

**Étape 3 — Compter.**
Seul $x=1$ rend l'inégalité fausse : il y a donc un unique contre-exemple.

> **Conclusion.** Le nombre de contre-exemples est $\boxed{1}$.`,
    r`**Étape 1 — Analyser la proposition D.**
Pour chaque réel $x$, prenons $y=x^2+2>x^2+1$. Le réel $y$ est choisi après $x$ : la proposition D est vraie.

**Étape 2 — Réfuter A.**
Dans A, un même $y$ devrait vérifier $y>x^2+1$ pour tout $x$. Or $x^2+1$ devient arbitrairement grand : c'est impossible.

**Étape 3 — Réfuter B et C.**
Pour B, avec $y=0$, $0>x^2+1$ n'a aucune solution. Pour C, il faudrait un $y$ supérieur à tous les réels : impossible.

> **Conclusion.** La bonne réponse est la proposition D : « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2 + 1$ ».`,
    r`**Étape 1 — Étudier suivant le signe de $a$.**
Si $a<0$, l'équation $x^2=a$ n'a aucune solution dans $\mathbb{R}$. Si $a>0$, elle admet deux solutions distinctes : $\sqrt{a}$ et $-\sqrt{a}$. Dans ces deux cas, la proposition $\exists! x \in \mathbb{R},\; x^2=a$ est fausse.

**Étape 2 — Traiter le cas $a=0$.**
Si $a=0$, l'équation devient $x^2=0$, dont l'unique solution est $x=0$. La proposition $\exists! x \in \mathbb{R},\; x^2=0$ est donc vraie.

> **Conclusion.** La proposition est vraie uniquement pour $a=0$ : la réponse est « 0 ».`,
    r`**Étape 1 — Vérifier A et B.**
En A, $x$ est liée : A est vraie. En B, deux quantificateurs de même nature sont interchangeables : B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : sur $\mathbb{R}$, $\forall x\,\exists y,\; y>x$ est vraie ($y=x+1$), mais $\exists y\,\forall x,\; y>x$ est fausse.

**Étape 3 — Réfuter D.**
D est fausse : $x^2=4$ a deux solutions, $2$ et $-2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans $\forall x \in \mathbb{R},\; x^2 \ge 0$, $x$ est liée. » et la proposition B : « Deux quantificateurs $\forall$ sont interchangeables. ».`,
    r`**Étape 1 — Résoudre pour $m \ne 3$.**
Si $m \ne 3$, alors $m-3 \ne 0$ et l'équation $(m-3)x=0$ équivaut à $x=0$. Il y a donc une unique solution : la proposition est vraie.

**Étape 2 — Traiter le cas $m=3$.**
Si $m=3$, l'équation devient $0 \times x = 0$, c'est-à-dire $0=0$, vraie pour tout réel $x$. Tous les réels sont solutions : l'existence est acquise mais l'unicité échoue.

**Étape 3 — Conclure.**
La proposition $\exists! x \in \mathbb{R},\; (m-3)x=0$ est donc fausse exactement lorsque $m=3$.

> **Conclusion.** La proposition est fausse pour $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout $n \in \mathbb{N}$, on a $n \ge 0$, donc $2n+1 \ge 1 > 0$. La proposition A est vraie.

**Étape 2 — Réfuter B.**
Pour $x=2$, $(x-2)^2=0$, et $0>0$ est faux. L'inégalité stricte échoue : B est fausse.

**Étape 3 — Réfuter C et D.**
L'équation $3x=5$ donne $x=\frac{5}{3}$, qui n'est pas entier : C est fausse. L'équation $x^2=5$ donne $x=\pm\sqrt{5}$, irrationnels : aucun rationnel ne convient, D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall n \in \mathbb{N},\; 2n + 1 > 0$ ».`,
    r`**Étape 1 — Analyser A et B.**
En A, $x=-1$ donne $y^2=-1$, impossible : A est fausse. En B, un même $y$ devrait vérifier $y^2=x$ pour tout $x$ : B est fausse.

**Étape 2 — Vérifier C et D.**
En C, pour chaque $x$, on choisit $y=-x$ : $x+y=0$, donc C est vraie. En D, le couple $x=0$, $y=0$ vérifie $x+y=0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; x + y = 0$ » et la proposition D : « $\exists x \in \mathbb{R},\; \exists y \in \mathbb{R},\; x + y = 0$ ».`,
    r`**Étape 1 — Lire l'ordre des quantificateurs.**
La proposition $\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; xy=0$ signifie qu'il existe un réel $y$, choisi en premier, tel que pour tout réel $x$, le produit $xy$ soit nul.

**Étape 2 — Exhiber un témoin.**
Choisissons $y=0$. Alors pour tout réel $x$, on a $xy=x \times 0=0$. Le réel $y=0$ convient donc pour tous les $x$ à la fois.

**Étape 3 — Conclure.**
L'existence d'un tel réel $y$ est établie : la proposition est vraie.

> **Conclusion.** La proposition est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
L'équation $x^2+mx+1=0$ est du second degré avec $a=1$, $b=m$, $c=1$. Son discriminant vaut
$$\Delta = m^2 - 4 \times 1 \times 1 = m^2 - 4.$$

**Étape 2 — Traduire l'unicité.**
Une équation du second degré admet exactement une solution réelle si et seulement si $\Delta=0$ : si $\Delta>0$ il y a deux solutions, si $\Delta<0$ il n'y en a aucune.

**Étape 3 — Résoudre.**
$m^2-4=0$ équivaut à $m=2$ ou $m=-2$. Il y a donc deux valeurs de $m$ qui conviennent.

> **Conclusion.** Le nombre de valeurs de $m$ est $\boxed{2}$.`,
    r`**Étape 1 — Analyser A et C.**
En A, $x=0$ donne $0 \times y=1$, impossible : A est fausse. En C, avec $x=y^2+1$, on a $y^2<x$ : C est fausse.

**Étape 2 — Vérifier B.**
En B, si $x \le 0$, prenons $y=0$ ; si $x>0$, prenons $y=x+1$, alors $y^2 \ge x$. B est vraie.

**Étape 3 — Vérifier D.**
En D, avec $x=0$, $x^2+y^2=y^2 \ge 0$ pour tout $y$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y^2 \ge x$ » et la proposition D : « $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; x^2 + y^2 \ge 0$ ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
Pour tout réel $x$,
$$x^2-4x+5=(x-2)^2-4+5=(x-2)^2+1.$$
Comme $(x-2)^2 \ge 0$, on obtient $f(x) \ge 1$ pour tout $x \in \mathbb{R}$.

**Étape 2 — Montrer que $1$ convient.**
Ainsi $\forall x \in \mathbb{R},\; f(x) \ge 1$ est vraie : $m=1$ convient.

**Étape 3 — Montrer que tout $m>1$ échoue.**
Si $m>1$, alors $f(2)=1<m$ : la proposition $\forall x \in \mathbb{R},\; f(x) \ge m$ est fausse. Le plus grand $m$ est donc $1$.

> **Conclusion.** Le plus grand réel $m$ tel que $\forall x \in \mathbb{R},\; f(x) \ge m$ est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Le discriminant du trinôme $x^2-2ax+a+2$ vaut
$$\Delta = (-2a)^2 - 4 \times 1 \times (a+2) = 4a^2-4a-8 = 4(a-2)(a+1).$$

**Étape 2 — Traduire l'unicité.**
Le coefficient de $x^2$ vaut $1 \ne 0$. L'équation admet exactement une solution réelle si et seulement si $\Delta=0$, c'est-à-dire $a=2$ ou $a=-1$. Donc B et C sont incomplètes et D est fausse.

**Étape 3 — Vérifier.**
Pour $a=2$ : $(x-2)^2=0$, unique solution $x=2$. Pour $a=-1$ : $(x+1)^2=0$, unique solution $x=-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $a \in \{-1\,;\,2\}$ ».`,
    r`**Étape 1 — Traduire l'existence de $y$.**
Pour $x$ fixé, $y^2=x^2+ax+1$ a une solution réelle si et seulement si $x^2+ax+1 \ge 0$. La proposition équivaut donc à $\forall x \in \mathbb{R},\; x^2+ax+1 \ge 0$.

**Étape 2 — Condition sur le discriminant.**
Le trinôme $x^2+ax+1$ est positif ou nul partout si et seulement si $\Delta=a^2-4 \le 0$ (sinon il devient négatif). Donc $-2 \le a \le 2$.

**Étape 3 — Compter les entiers.**
Les entiers $a$ tels que $-2 \le a \le 2$ sont $-2,-1,0,1,2$, soit $5$ valeurs.

> **Conclusion.** Le nombre d'entiers relatifs $a$ qui conviennent est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la parité.**
Posons $P(x)=x^4-2x^2+m$. Pour tout réel $x$, $P(-x)=P(x)$ : si $x$ est solution de $P(x)=0$, alors $-x$ l'est aussi.

**Étape 2 — Conditionner l'unicité.**
S'il n'existait qu'une seule solution $x$, on aurait $x=-x$, donc $x=0$. Il faut donc que $0$ soit solution, ce qui donne $P(0)=m=0$.

**Étape 3 — Vérifier $m=0$.**
Pour $m=0$, $x^4-2x^2=x^2(x^2-2)=0$ a trois solutions : $0$, $\sqrt{2}$ et $-\sqrt{2}$. Aucun réel $m$ ne convient.

> **Conclusion.** Le nombre de réels $m$ tels que la proposition soit vraie est $\boxed{0}$.`,
    r`**Étape 1 — Réécrire $f(x)$.**
On a $f(x)=\frac{x^2+3}{x^2+1}=1+\frac{2}{x^2+1}$. Comme $x^2+1 \ge 1$, on a $0<\frac{2}{x^2+1} \le 2$, d'où $1<f(x) \le 3$ : A est vraie et B est fausse.

**Étape 2 — Étudier C.**
Avec $x=0$, $f(0)=3$ et $f(t) \le 3$ pour tout $t$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $M=4$, $f(x) \ge 4$ est impossible car $f(x) \le 3$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in \mathbb{R},\; 1 < f(x) \le 3$ » et la proposition C : « $\exists x \in \mathbb{R},\; \forall t \in \mathbb{R},\; f(x) \ge f(t)$ ».`,
    r`**Étape 1 — Traiter le cas $m=1$.**
Si $m=1$, l'équation devient $2x+1=0$, d'unique solution $x=-\frac{1}{2}$ : la proposition est vraie pour $m=1$.

**Étape 2 — Traiter le cas $m \ne 1$.**
L'équation est du second degré. Son discriminant vaut
$$\Delta=(2m)^2-4(m-1)m=4m^2-4m^2+4m=4m.$$
Il y a exactement une solution réelle si et seulement si $\Delta=0$, soit $m=0$ (bien différent de $1$). Pour $m=0$, $-x^2=0$ a pour unique solution $x=0$.

**Étape 3 — Conclure.**
Les valeurs qui conviennent sont $m=0$ et $m=1$, soit deux valeurs.

> **Conclusion.** Le nombre de valeurs de $m$ est $\boxed{2}$.`,
  ],
  "1re-logique-p0-s3": [
    r`**Étape 1 — Repérer le quantificateur et la propriété.**
La proposition s'écrit $\forall x \in \mathbb{R},\; x^2 \geq 0$ : le quantificateur est « pour tout » et la propriété est $x^2 \geq 0$.

**Étape 2 — Appliquer la règle de négation.**
La négation de « $\forall x \in E,\; P(x)$ » est « $\exists x \in E,\; \neg P(x)$ » : on change le quantificateur et on nie la propriété. Le contraire de « $\geq$ » est « $<$ », donc la négation est « il existe un réel $x$ tel que $x^2 < 0$ ».

**Étape 3 — Éliminer les distracteurs.**
A et B gardent « pour tout » : ils nient seulement la propriété sans changer le quantificateur. D change bien le quantificateur mais garde « $\leq$ », qui n'est pas le contraire de « $\geq$ ».

> **Conclusion.** La bonne réponse est la proposition C : « Il existe un réel $x$ tel que $x^2 < 0$. ».`,
    r`**Étape 1 — Écrire la proposition sous forme quantifiée.**
La proposition initiale est $\forall x \in \mathbb{R},\; x^2 > 1$. Pour la nier, on remplace « pour tout » par « il existe » et on nie la propriété : le contraire de $x^2 > 1$ est $x^2 \leq 1$.

**Étape 2 — Donner la vraie négation.**
La négation est donc : « il existe un réel $x$ tel que $x^2 \leq 1$ ». Ce n'est pas « pour tout réel $x$, $x^2 \leq 1$ », car la négation d'un « pour tout » est un « il existe ».

**Étape 3 — Vérifier par un contre-exemple.**
La proposition « pour tout réel $x$, $x^2 \leq 1$ » est fausse : pour $x = 2$, on a $x^2 = 4 > 1$. L'affirmation de l'énoncé est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier la forme logique.**
La proposition est $\exists x \in \mathbb{R},\; x^2 + 1 = 0$ : le quantificateur est « il existe » et la propriété $P(x)$ est $x^2 + 1 = 0$.

**Étape 2 — Appliquer la règle de négation.**
La négation de « $\exists x \in E,\; P(x)$ » est « $\forall x \in E,\; \neg P(x)$ ». On passe donc à « pour tout réel $x$ » et on nie l'égalité : $x^2 + 1 = 0$ devient $x^2 + 1 \neq 0$.

**Étape 3 — Éliminer les autres propositions.**
B garde « il existe » ; D change le quantificateur mais garde l'égalité ; C remplace l'égalité par l'inégalité stricte $x^2 + 1 > 0$, ce qui n'est pas la négation de $x^2 + 1 = 0$, même si cette proposition est vraie. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout réel $x$, $x^2 + 1 \neq 0$. ».`,
    r`**Étape 1 — Nier la proposition.**
La proposition $P$ s'écrit $\forall x \in \mathbb{R},\; \lvert x - 1 \rvert \geq 1$. Sa négation est $\exists x \in \mathbb{R},\; \lvert x - 1 \rvert < 1$ : on change « pour tout » en « il existe » et on remplace $\geq$ par $<$.

**Étape 2 — Résoudre l'inégalité.**
Pour $x$ réel, $\lvert x - 1 \rvert < 1$ équivaut à $-1 < x - 1 < 1$, donc à $0 < x < 2$. La négation est vraie pour tout réel de l'intervalle ouvert $]0\,;\,2[$.

**Étape 3 — Chercher l'entier.**
Le seul entier relatif strictement compris entre $0$ et $2$ est $1$. Vérification : $\lvert 1 - 1 \rvert = 0 < 1$, tandis que pour $x = 0$ ou $x = 2$, on a $\lvert x - 1 \rvert = 1$, ce qui ne convient pas.

> **Conclusion.** L'unique entier qui rend vraie la négation de $P$ est $\boxed{1}$.`,
    r`**Étape 1 — Nier la proposition $P$.**
$P$ s'écrit $\exists x \in \mathbb{R},\; x^2 + x + 1 > 0$. Sa négation est $\forall x \in \mathbb{R},\; x^2 + x + 1 \leq 0$ : le quantificateur devient « pour tout » et « $>$ » devient « $\leq$ ». Cela élimine A (inégalité stricte) et D (quantificateur inchangé).

**Étape 2 — Étudier le signe de $x^2 + x + 1$.**
On complète le carré :
$$x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4}.$$
Un carré est positif ou nul, donc $x^2 + x + 1 \geq \frac{3}{4} > 0$ pour tout réel $x$.

**Étape 3 — Conclure sur la valeur de vérité.**
La proposition « pour tout réel $x$, $x^2 + x + 1 \leq 0$ » est donc fausse : c'est la proposition B. La proposition C donne la bonne négation mais la mauvaise valeur de vérité.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, $x^2 + x + 1 \leq 0$, qui est fausse. ».`,
    r`**Étape 1 — Nier un « pour tout ».**
On remplace $\forall$ par $\exists$ et on nie la propriété. Pour $f(x) > 0$, sa négation est $f(x) \leq 0$ : A est vraie. Pour $f(x) < 0$, on obtient $\exists x,\; f(x) \geq 0$, donc C (qui garde « pour tout » et écrit $>$) est fausse.

**Étape 2 — Nier un « il existe ».**
On remplace $\exists$ par $\forall$ et on nie la propriété. Pour $f(x) = 0$, on obtient $\forall x,\; f(x) \neq 0$ : B (qui garde « il existe ») est fausse. Pour $f(x) \geq 1$, on obtient $\forall x,\; f(x) < 1$ : D est vraie. Seules A et D sont donc vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de $\forall x \in \mathbb{R},\; f(x) > 0$ est $\exists x \in \mathbb{R},\; f(x) \leq 0$. » et la proposition D : « La négation de $\exists x \in \mathbb{R},\; f(x) \geq 1$ est $\forall x \in \mathbb{R},\; f(x) < 1$. ».`,
    r`**Étape 1 — Nier la proposition.**
$P$ s'écrit $\forall x \in \mathbb{R},\; x^2 \neq 4$. Sa négation est $\exists x \in \mathbb{R},\; x^2 = 4$ : le quantificateur devient « il existe » et la propriété $x^2 \neq 4$ est niée en $x^2 = 4$.

**Étape 2 — Résoudre l'équation.**
$$x^2 = 4 \iff x = 2 \;\text{ou}\; x = -2.$$
La négation de $P$ est donc vraie pour $x = 2$ et pour $x = -2$, soit exactement deux réels.

**Étape 3 — Vérifier.**
Pour tout autre réel, par exemple $x = 0$ ou $x = 3$, on a $x^2 \neq 4$ : la négation n'y est pas vraie. Remarquons que $P$ elle-même est fausse, puisqu'elle est contredite par $x = 2$.

> **Conclusion.** La négation de $P$ est vraie pour exactement $\boxed{2}$ réels.`,
    r`**Étape 1 — Nier la proposition.**
La proposition s'écrit $\forall x \in \mathbb{R},\; x^2 + 1 > 0$. Sa négation est $\exists x \in \mathbb{R},\; x^2 + 1 \leq 0$ : « pour tout » devient « il existe » et « $>$ » devient « $\leq$ ».

**Étape 2 — Étudier le signe de $x^2 + 1$.**
Pour tout réel $x$, $x^2 \geq 0$, donc $x^2 + 1 \geq 1 > 0$. Ainsi $x^2 + 1$ n'est jamais inférieur ou égal à $0$.

**Étape 3 — Conclure sur la vérité.**
Il n'existe aucun réel $x$ tel que $x^2 + 1 \leq 0$ : la négation est donc fausse. C'est cohérent avec le fait que la proposition initiale était vraie.

> **Conclusion.** La négation est une proposition fausse : la réponse est « fausse ».`,
    r`**Étape 1 — Nier un « il existe ».**
La proposition s'écrit $\exists x \in \mathbb{R},\; (x \geq 2 \;\text{et}\; x^2 \leq 5)$. On la nie en $\forall x \in \mathbb{R},\; \neg(x \geq 2 \;\text{et}\; x^2 \leq 5)$ : le quantificateur devient « pour tout », ce qui élimine C.

**Étape 2 — Nier la conjonction.**
La négation de « $A$ et $B$ » est « $\neg A$ ou $\neg B$ » (loi de De Morgan), avec un « ou » inclusif. Ici $\neg(x \geq 2)$ est $x < 2$ et $\neg(x^2 \leq 5)$ est $x^2 > 5$. On obtient donc :
$$\forall x \in \mathbb{R},\; x < 2 \;\text{ou}\; x^2 > 5.$$

**Étape 3 — Éliminer les distracteurs.**
A garde « et » au lieu de « ou » ; B ne nie pas la propriété. Seule D convient : pour tout réel $x$, l'une au moins des conditions $x < 2$ ou $x^2 > 5$ est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout réel $x$, $x < 2$ ou $x^2 > 5$. ».`,
    r`**Étape 1 — Nier la proposition de départ.**
« Il existe un réel $x$ tel que $f(x) > 0$ » s'écrit $\exists x \in \mathbb{R},\; f(x) > 0$. Sa négation est $\forall x \in \mathbb{R},\; f(x) \leq 0$ : c'est la proposition A.

**Étape 2 — Reconnaître des reformulations.**
Dire « pour tout réel $x$, $f(x) \leq 0$ », c'est dire qu'aucun réel $x$ ne vérifie $f(x) > 0$ (B), ou encore que l'ensemble des réels $x$ tels que $f(x) > 0$ est vide (D).

**Étape 3 — Éliminer C.**
C remplace $f(x) \leq 0$ par $f(x) < 0$, ce qui est plus fort : pour la fonction nulle, $f(x) \leq 0$ est vraie pour tout $x$ mais $f(x) < 0$ est fausse. C est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $f(x) \leq 0$. », la proposition B : « Aucun réel $x$ ne vérifie $f(x) > 0$. » et la proposition D : « L'ensemble des réels $x$ tels que $f(x) > 0$ est vide. ».`,
    r`**Étape 1 — Nier la proposition.**
La négation est « il existe un réel $x$ tel que $x^2 + mx + 1 \leq 0$ ».

**Étape 2 — Utiliser le discriminant.**
Le trinôme $x^2 + mx + 1$ a pour discriminant $\Delta = m^2 - 4$. Si $\Delta < 0$, il est strictement positif pour tout $x$ (son coefficient dominant est $1$) : la négation est fausse. Si $\Delta \geq 0$, il s'annule en ses racines réelles : il existe $x$ tel que $x^2 + mx + 1 \leq 0$, la négation est vraie.

**Étape 3 — Chercher le plus petit entier $m$.**
Il faut $m^2 - 4 \geq 0$, soit $m \geq 2$ pour $m \in \mathbb{N}$. En effet $\Delta < 0$ pour $m = 0$ et $m = 1$, tandis que pour $m = 2$, $x^2 + 2x + 1 = (x + 1)^2$ s'annule en $x = -1$.

> **Conclusion.** La plus petite valeur de l'entier naturel $m$ est $\boxed{2}$.`,
    r`**Étape 1 — Négation de l'unicité.**
La négation de « $\exists!\, x \in E,\; P(x)$ » est : « il n'existe aucun $x \in E$ vérifiant $P(x)$, ou il en existe au moins deux ». Nier l'unicité, c'est donc avoir zéro solution ou au moins deux.

**Étape 2 — Appliquer à $P$.**
Ici $P(x)$ est $x^2 = -1$. La négation de $P$ est donc : « il n'existe aucun réel $x$ tel que $x^2 = -1$, ou il existe au moins deux réels $x$ tels que $x^2 = -1$ ».

**Étape 3 — Décider.**
Pour tout réel $x$, $x^2 \geq 0$, donc $x^2 \neq -1$ : l'équation $x^2 = -1$ n'a aucune solution réelle. La première partie du « ou » est vraie : la négation de $P$ est vraie. Attention, « aucune solution » suffit déjà à contredire l'unicité.

> **Conclusion.** La négation de $P$ est vraie : la réponse est « oui ».`,
    r`**Étape 1 — Nier de gauche à droite.**
La proposition est $\forall \varepsilon > 0,\; \exists n \in \mathbb{N}^*,\; \dfrac{1}{n} < \varepsilon$. On la nie en une seule fois, dans le même ordre : $\forall$ devient $\exists$, $\exists$ devient $\forall$, et $<$ devient $\geq$.

**Étape 2 — Écrire la négation.**
On obtient $\exists \varepsilon > 0,\; \forall n \in \mathbb{N}^*,\; \dfrac{1}{n} \geq \varepsilon$, c'est la proposition C.

**Étape 3 — Éliminer les distracteurs.**
A garde les deux quantificateurs ; B garde « il existe $n$ » au lieu de « pour tout $n$ » ; D garde le premier « pour tout » et $<$. La négation est de plus fausse : pour $\varepsilon = 2$, tout $n \geq 1$ vérifie $\dfrac{1}{n} \leq 1 < 2$.

> **Conclusion.** La bonne réponse est la proposition C : « Il existe un réel $\varepsilon > 0$ tel que, pour tout entier naturel non nul $n$, $\dfrac{1}{n} \geq \varepsilon$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : nier $\exists x \in \mathbb{R},\; x^2 = 3x$ donne $\forall x \in \mathbb{R},\; x^2 \neq 3x$, c'est correct. B : nier $\forall n \in \mathbb{N},\; n^2 \geq n$ donne $\exists n \in \mathbb{N},\; n^2 < n$ (strict) : la proposition avec $\leq$ est fausse.

**Étape 2 — Vérifier C et D.**
C : la négation de $\exists x \in \mathbb{R},\; x^2 < 0$ est $\forall x \in \mathbb{R},\; x^2 \geq 0$, vraie car un carré est positif. D : elle est fausse, car la négation de $\forall x \in \mathbb{R},\; x^2 > x$ est $\exists x \in \mathbb{R},\; x^2 \leq x$ (par exemple pour $x = 0$).

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de $\exists x \in \mathbb{R},\; x^2 = 3x$ est $\forall x \in \mathbb{R},\; x^2 \neq 3x$. » et la proposition C : « La négation de $\exists x \in \mathbb{R},\; x^2 < 0$ est une proposition vraie. ».`,
    r`**Étape 1 — Analyser l'équation $x^2 = m$.**
Pour $m < 0$, l'équation $x^2 = m$ n'a aucune solution réelle. Pour $m = 0$, elle a une unique solution : $x = 0$. Pour $m > 0$, elle a exactement deux solutions : $\sqrt{m}$ et $-\sqrt{m}$.

**Étape 2 — Traduire la condition d'unicité.**
La proposition « il existe un unique réel $x$ tel que $x^2 = m$ » est donc vraie si et seulement si $m = 0$. Dès que $m > 0$, il y a deux solutions et l'unicité échoue ; dès que $m < 0$, il n'y en a aucune.

**Étape 3 — Compter dans l'intervalle donné.**
Parmi les entiers de $-5$ à $5$, un seul vaut $0$. Vérification : pour $m = 1$, les solutions sont $-1$ et $1$ (deux, donc pas d'unicité) ; pour $m = -1$, aucune solution.

> **Conclusion.** La proposition est vraie pour $\boxed{1}$ entier $m$ de l'intervalle donné.`,
    r`**Étape 1 — Nier la proposition $P$.**
$P$ s'écrit $\forall x \in \mathbb{R},\; (x-3)(x+2) \geq (x-1)^2 - 1$. Sa négation est $\exists x \in \mathbb{R},\; (x-3)(x+2) > (x-1)^2 - 1$. En passant le membre de droite dans le membre de gauche, elle devient « il existe un réel $x$ tel que $g(x) > 0$ » avec
$$g(x) = (x-3)(x+2) - \left((x-1)^2 - 1\right).$$

**Étape 2 — Développer et réduire.**
On a $(x-3)(x+2) = x^2 - x - 6$ et $(x-1)^2 - 1 = x^2 - 2x + 1 - 1 = x^2 - 2x$. Donc
$$g(x) = (x^2 - x - 6) - (x^2 - 2x) = x - 6.$$

**Étape 3 — Vérifier.**
Pour $x = 0$ : $(0-3)(0+2) - \left((0-1)^2 - 1\right) = -6 - 0 = -6$ et $0 - 6 = -6$. Pour $x = 10$ : $7 \times 12 - (81 - 1) = 84 - 80 = 4$ et $10 - 6 = 4$. D'ailleurs $g(x) > 0$ équivaut à $x > 6$.

> **Conclusion.** L'expression réduite demandée est $\boxed{x-6}$.`,
    r`**Étape 1 — Repérer l'ordre des quantificateurs.**
La proposition s'écrit $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; x + y > 0$. On la nie en une seule fois, sans intervertir les quantificateurs : $\exists$ devient $\forall$, $\forall$ devient $\exists$, et $x + y > 0$ devient $x + y \leq 0$.

**Étape 2 — Écrire la négation.**
On obtient $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; x + y \leq 0$ : pour tout réel $x$, il existe un réel $y$ tel que $x + y \leq 0$. C'est la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A garde les quantificateurs ; C remplace aussi le $\exists y$ par « pour tout $y$ » ; D donne $<$ au lieu de $\leq$. B est bien vraie : avec $y = -x$, on a $x + y = 0 \leq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, il existe $y \in \mathbb{R}$ tel que $x + y \leq 0$. ».`,
    r`**Étape 1 — Nier $P$.**
$P$ s'écrit $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y^2 = x$. En niant dans le même ordre :
$$\neg P : \exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y^2 \neq x.$$

**Étape 2 — Interpréter la négation.**
La négation affirme qu'il existe un réel $x$ qui n'est le carré d'aucun réel. Or $y^2 \geq 0$ pour tout réel $y$, donc $y^2 = x$ a des solutions si et seulement si $x \geq 0$ ($y = \sqrt{x}$ convient). Ainsi la négation de $P$ est vraie exactement pour $x < 0$.

**Étape 3 — Chercher le plus grand entier relatif.**
Les entiers strictement négatifs sont $-1, -2, -3, \ldots$ : le plus grand est $-1$. Pour $x = -1$, $y^2 \geq 0$ donc $y^2 \neq -1$ pour tout réel $y$ ; pour $x = 0$, $y = 0$ donne $y^2 = x$ et la négation échoue.

> **Conclusion.** Le plus grand entier relatif $x$ tel que la négation de $P$ soit vraie est $\boxed{-1}$.`,
    r`**Étape 1 — Cas $m = 1$.**
L'équation $x^2 + 2x + 1 = (x + 1)^2 = 0$ a pour unique solution $x = -1$ : $P_1$ est vraie (A vraie) et sa négation est fausse (D fausse).

**Étape 2 — Cas $m = 0$.**
L'équation $x^2 + 2x = 0$ s'écrit $x(x + 2) = 0$ : elle a deux solutions, $x = 0$ et $x = -2$. L'unicité échoue, donc $P_0$ est fausse (B vraie).

**Étape 3 — Nier l'unicité.**
La négation de « $\exists!\, x \in \mathbb{R},\; x^2 + 2x + m = 0$ » est « aucun réel $x$ tel que $x^2 + 2x + m = 0$, ou au moins deux » : c'est C. Au total, A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $m = 1$, la proposition $P_m$ est vraie. », la proposition B : « Pour $m = 0$, la proposition $P_m$ est fausse. » et la proposition C : « La négation de $P_m$ affirme qu'il n'existe aucun réel $x$ tel que $x^2 + 2x + m = 0$, ou qu'il en existe au moins deux. ».`,
    r`**Étape 1 — Nier la proposition $P$.**
$P$ s'écrit $\forall x \in \mathbb{R},\; \dfrac{2x+1}{3} - \dfrac{x-2}{2} \leq x - 1$. Sa négation est $\exists x \in \mathbb{R},\; \dfrac{2x+1}{3} - \dfrac{x-2}{2} > x - 1$, soit « il existe un réel $x$ tel que $h(x) > 0$ » avec
$$h(x) = \dfrac{2x+1}{3} - \dfrac{x-2}{2} - (x - 1).$$

**Étape 2 — Réduire au dénominateur commun $6$.**
$$h(x) = \frac{2(2x+1) - 3(x-2) - 6(x-1)}{6} = \frac{4x + 2 - 3x + 6 - 6x + 6}{6}.$$
En regroupant : $(4 - 3 - 6)x = -5x$ et $2 + 6 + 6 = 14$, donc
$$h(x) = \frac{-5x + 14}{6}.$$

**Étape 3 — Vérifier.**
Pour $x = 2$ : $\dfrac{5}{3} - 0 - 1 = \dfrac{2}{3}$ et $\dfrac{-10 + 14}{6} = \dfrac{2}{3}$. Pour $x = 4$ : $3 - 1 - 3 = -1$ et $\dfrac{-20 + 14}{6} = -1$. La négation est vraie lorsque $h(x) > 0$, soit $x < \dfrac{14}{5}$.

> **Conclusion.** L'expression réduite demandée est $\boxed{(-5x+14)/6}$.`,
  ],
  "1re-logique-p1-s0": [
    r`**Étape 1 — Appliquer la règle de vérité.**
Une implication $P\Rightarrow Q$ n'est fausse que dans un seul cas : l'hypothèse $P$ est vraie tandis que la conclusion $Q$ est fausse. C'est la deuxième ligne de la table de vérité.

**Étape 2 — Éliminer les autres propositions.**
A et D donnent une implication vraie, car $Q$ y est vraie. C donne aussi une implication vraie : lorsque $P$ est fausse, l'implication est vraie par vacuité, quelle que soit la valeur de vérité de $Q$.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ est vraie et $Q$ est fausse. »`,
    r`**Étape 1 — Identifier les deux propositions.**
L'hypothèse est $P$ : « $5>8$ », qui est fausse. La conclusion est $Q$ : « $2+2=5$ », qui est fausse elle aussi.

**Étape 2 — Utiliser la table de vérité.**
L'implication $P\Rightarrow Q$ n'est fausse que lorsque $P$ est vraie et $Q$ fausse. Ici $P$ est fausse : l'implication est donc vraie par vacuité, même si la conclusion est fausse. On peut aussi écrire $P\Rightarrow Q\equiv(\neg P)\lor Q$ : $(\neg P)$ est vraie, donc la disjonction est vraie.

> **Conclusion.** La valeur de vérité de l'implication est « vraie ».`,
    r`**Étape 1 — Équivalence et négation.**
$P\Rightarrow Q$ n'est fausse que si $P$ est vraie et $Q$ fausse. C'est aussi le seul cas où $(\neg P)\lor Q$ est fausse : A est vraie. La négation de $P\Rightarrow Q$ est donc $P\land(\neg Q)$ : C est vraie.

**Étape 2 — Les deux autres cas.**
$P\lor(\neg Q)$ est fausse pour $P$ fausse et $Q$ vraie : B est fausse. Si $P$ est fausse, $P\Rightarrow Q$ est vraie par vacuité : D est vraie.

> **Conclusion.** Les bonnes réponses sont A : « $P\Rightarrow Q$ équivaut à $(\neg P)\lor Q$. », C : « La négation de $P\Rightarrow Q$ est $P\land(\neg Q)$. » et D : « $P\Rightarrow Q$ est vraie si $P$ est fausse. »`,
    r`**Étape 1 — Dresser la table de vérité.**
Pour $P$ et $Q$ vraies, $P\Rightarrow Q$ est vraie. Pour $P$ vraie et $Q$ fausse, elle est fausse. Pour $P$ fausse et $Q$ vraie, elle est vraie. Pour $P$ fausse et $Q$ fausse, elle est encore vraie par vacuité.

**Étape 2 — Compter les cas.**
Sur les quatre couples de valeurs de vérité de $(P,Q)$, un seul rend l'implication fausse : $(P,Q)=(\text{vrai},\text{faux})$. Les trois autres couples donnent une implication vraie, ce qui correspond à l'équivalence $P\Rightarrow Q\equiv(\neg P)\lor Q$.

> **Conclusion.** L'implication est vraie pour $\boxed{3}$ couples de valeurs de vérité.`,
    r`**Étape 1 — Reconnaître la forme de la négation.**
La négation d'une implication $P\Rightarrow Q$ est la conjonction $P\land(\neg Q)$ : on garde l'hypothèse et on nie la conclusion. Ici $P$ est « $x\ge 3$ » et $Q$ est « $x^2\ge 9$ ».

**Étape 2 — Écrire la négation.**
La négation de $Q$ est « $x^2<9$ ». La négation de l'implication est donc « $x\ge 3$ et $x^2<9$ ». Les propositions A et C inversent hypothèse et conclusion, D remplace « et » par « ou ».

> **Conclusion.** La bonne réponse est la proposition B : « $x\ge 3$ et $x^2<9$ ».`,
    r`**Étape 1 — Traduire la réfutation.**
Réfuter l'implication « pour tout réel $x$, si $x^2=9$, alors $x=3$ » consiste à trouver un réel $x$ vérifiant l'hypothèse $x^2=9$ sans vérifier la conclusion $x=3$, c'est-à-dire tel que $x^2=9$ et $x\neq 3$.

**Étape 2 — Résoudre et choisir le contre-exemple.**
L'équation $x^2=9$ admet deux solutions : $x=3$ et $x=-3$. La valeur $x=3$ vérifie la conclusion et ne réfute rien. En revanche, pour $x=-3$, on a bien $(-3)^2=9$ alors que $-3\neq 3$.

> **Conclusion.** Le réel qui convient est $\boxed{-3}$.`,
    r`**Étape 1 — Tester les implications vraies.**
A : si $x=1$, alors $x^2=1$ : c'est vrai, car $1^2=1$. C : si $x^2<0$, alors $x=12$ : pour tout réel $x$, $x^2\ge 0$, donc l'hypothèse $x^2<0$ n'est jamais réalisée et l'implication est vraie par vacuité.

**Étape 2 — Réfuter les deux autres.**
B est fausse : pour $x=-1$, on a $x^2=1$ mais $x\neq 1$. D est fausse : pour $x=0$, on a $x=0$ alors que $x^2=0$ n'est pas strictement inférieur à $0$.

> **Conclusion.** Les bonnes réponses sont A : « si $x=1$, alors $x^2=1$ » et C : « si $x^2<0$, alors $x=12$ ».`,
    r`**Étape 1 — Traduire les formulations.**
L'implication $P\Rightarrow Q$ se lit « $Q$ si $P$ » : dès que $P$ est vraie, $Q$ l'est aussi. L'expression « $P$ si $Q$ » correspond à l'implication réciproque $Q\Rightarrow P$, et non à $P\Rightarrow Q$.

**Étape 2 — Éliminer les autres options.**
A donne la réciproque. B traduit la conjonction $P\land Q$, qui exige que les deux propositions soient vraies. D, « $Q$ seulement si $P$ », signifie que $Q$ ne peut être vraie que si $P$ l'est, c'est-à-dire $Q\Rightarrow P$.

> **Conclusion.** La bonne réponse est la proposition C : « $Q$ si $P$ ».`,
    r`**Étape 1 — Étudier l'hypothèse.**
Pour tout réel $x$, on a $x^2\ge 0$, donc $x^2+1\ge 1>0$. L'inégalité $x^2+1\le 0$ n'est donc vérifiée par aucun réel $x$ : l'hypothèse est toujours fausse.

**Étape 2 — Conclure par vacuité.**
Une implication dont l'hypothèse est fausse est vraie, quelle que soit la conclusion. Ainsi, l'implication est vraie pour tout réel $x$, et il n'existe aucun cas où elle serait fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Elle est vraie pour tout réel $x$, par vacuité. »`,
    r`**Étape 1 — Caractériser la conclusion fausse.**
La conclusion $Q$ : « $x^2>4$ » est fausse lorsque $x^2\le 4$, c'est-à-dire lorsque $-2\le x\le 2$.

**Étape 2 — Croiser avec l'hypothèse.**
L'implication $P\Rightarrow Q$ est fausse lorsque $P$ est vraie et $Q$ fausse : il faut donc $x\ge -1$ et $-2\le x\le 2$. Parmi les entiers de $\{-5\,;\,\ldots\,;\,5\}$, les valeurs $x=-1$, $x=0$, $x=1$ et $x=2$ conviennent, soit quatre entiers. Pour $x=-2$, l'hypothèse $x\ge -1$ est fausse ; pour $x=3$, la conclusion est vraie.

> **Conclusion.** L'implication est fausse pour $\boxed{4}$ valeurs de $x$.`,
    r`**Étape 1 — Traduire la condition.**
L'implication « pour tout réel $x$, si $x=1$, alors $x^2+ax+b=0$ » est une implication universelle. Elle est vraie si, à chaque fois que l'hypothèse $x=1$ est réalisée, la conclusion l'est aussi. Comme l'hypothèse n'est réalisée que pour la valeur $x=1$, il suffit que la conclusion soit vraie pour $x=1$ ; aucune autre valeur de $x$ n'a à être examinée.

**Étape 2 — Résoudre en $b$.**
En remplaçant $x$ par $1$, on obtient $1^2+a\times 1+b=0$, soit $1+a+b=0$. On en déduit $b=-1-a=-a-1$.

> **Conclusion.** On a $\boxed{-a-1}$.`,
    r`**Étape 1 — Évaluer les deux implications.**
A : si $x=2$, alors $x^2=4$ : c'est vrai pour tout réel $x$, donc $P\Rightarrow Q$ est toujours vraie. B : $Q\Rightarrow P$ est fausse pour $x=-2$, car $(-2)^2=4$ mais $-2\neq 2$ ; elle n'est donc pas toujours vraie.

**Étape 2 — Étudier les négations.**
La négation de $P\Rightarrow Q$ est $P\land(\neg Q)$, soit $x=2$ et $x^2\neq 4$ : elle n'est jamais réalisée. La négation de $Q\Rightarrow P$ est $Q\land(\neg P)$, soit $x^2=4$ et $x\neq 2$ : elle est réalisée en $x=-2$.

> **Conclusion.** Les bonnes réponses sont A : « $P\Rightarrow Q$ est toujours vraie. » et D : « La négation de $Q\Rightarrow P$ est réalisée en $x=-2$. »`,
    r`**Étape 1 — Analyser l'hypothèse.**
L'implication « si $x^2=m$, alors $x=2$ » est vraie pour tout réel $x$ si et seulement si l'équation $x^2=m$ n'admet aucune solution réelle autre que $x=2$. Or $x=2$ ne convient que si $m=4$, auquel cas $x=-2$ est aussi solution.

**Étape 2 — Tester les valeurs de $m$.**
Si $m<0$, l'équation $x^2=m$ n'a aucune solution réelle : l'hypothèse est toujours fausse et l'implication est vraie par vacuité. Si $m=0$, $x=0$ contredit la conclusion. Si $m>0$, $x=-\sqrt{m}$ est un contre-exemple. Seule la condition $m<0$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $m<0$ ».`,
    r`**Étape 1 — Déduire la valeur de $P$.**
On sait que l'implication $P\Rightarrow Q$ est vraie et que sa conclusion $Q$ est fausse. Une implication n'est fausse que si son hypothèse est vraie et sa conclusion fausse. Si $P$ était vraie, l'implication $P\Rightarrow Q$ serait donc fausse, ce qui est exclu. Ainsi $P$ est fausse : la proposition A est vraie. Ce raisonnement s'appelle le modus tollens.

**Étape 2 — Vérifier les autres propositions.**
B : comme $P$ est fausse, l'implication $P\Rightarrow(\neg Q)$ est vraie par vacuité, donc B est fausse. C : $(\neg P)\lor Q$ est vraie car $\neg P$ est vraie ; de plus $P\Rightarrow Q$ est équivalente à $(\neg P)\lor Q$, donc C est vraie. D : $P\land(\neg Q)$ est fausse car $P$ est fausse.

> **Conclusion.** Les bonnes réponses sont A : « $P$ est fausse. » et C : « $(\neg P)\lor Q$ est vraie. »`,
    r`**Étape 1 — Caractériser la négation de la conclusion.**
L'implication est fausse lorsque $n$ est divisible par $4$ et par $6$ sans être divisible par $24$. Être divisible par $4$ et par $6$ équivaut à être divisible par leur ppcm, qui vaut $12$.

**Étape 2 — Compter les entiers concernés.**
Les multiples de $12$ dans $\{1\,;\,\ldots\,;\,120\}$ sont $12, 24, 36, 48, 60, 72, 84, 96, 108, 120$. Ceux qui ne sont pas divisibles par $24$ sont les multiples impairs de $12$ : $12, 36, 60, 84, 108$. Il y en a donc cinq, qui fournissent autant de contre-exemples.

> **Conclusion.** L'implication est fausse pour $\boxed{5}$ entiers $n$.`,
    r`**Étape 1 — Factoriser et étudier le signe.**
On factorise $x^2-5x+6=(x-2)(x-3)$. Cette expression s'annule exactement en $x=2$ ou $x=3$, donc A et B sont vraies. Le signe du produit est négatif ou nul entre les racines : $x^2-5x+6\le 0$ équivaut à $x\in[2\,;\,3]$, donc C est vraie.

**Étape 2 — Réfuter D.**
Pour $x=2{,}5$, on a $x^2-5x+6=6{,}25-12{,}5+6=-0{,}25<0$. L'implication D, qui affirme $x^2-5x+6\ge 0$ pour tout $x\in[2\,;\,3]$, est donc fausse.

> **Conclusion.** Les bonnes réponses sont A : « $x^2-5x+6=0\Rightarrow x\in\{2\,;\,3\}$ », B : « $x\in\{2\,;\,3\}\Rightarrow x^2-5x+6=0$ » et C : « $x^2-5x+6\le 0\Rightarrow x\in[2\,;\,3]$ ».`,
    r`**Étape 1 — Chercher les contre-exemples.**
L'implication est vraie pour tout réel $x$ si l'équation $x^2+mx+1=0$ n'a pas de solution réelle inférieure à $1$. Pour $m=2$, l'équation devient $(x+1)^2=0$ et $x=-1$ est un contre-exemple : $m=2$ est exclu. Pour $m=-2$, $(x-1)^2=0$ donne la seule solution $x=1$, qui vérifie $x\ge 1$.

**Étape 2 — Étudier le discriminant.**
Si $m\in]-2\,;\,2[$, le discriminant $m^2-4$ est strictement négatif : aucune solution réelle, l'implication est vraie. Si $m>2$, les deux racines sont négatives (somme $-m<0$, produit $1$) : il y a un contre-exemple. Si $m<-2$, la plus petite racine $\frac{-m-\sqrt{m^2-4}}{2}$ est strictement inférieure à $1$, donc l'implication est fausse. En réunissant les cas favorables, on obtient $m\in[-2\,;\,2[$.

> **Conclusion.** La bonne réponse est la proposition A : « $m\in[-2\,;\,2[$ ».`,
    r`**Étape 1 — Raisonner par cas sur $P$.**
Si $P$ est fausse, alors $P\Rightarrow Q$ est vraie par vacuité, donc la disjonction $(P\Rightarrow Q)\lor(Q\Rightarrow P)$ est vraie. Si $P$ est vraie, il reste à examiner $Q$.

**Étape 2 — Examiner le cas où $P$ est vraie.**
Si $P$ est vraie et $Q$ fausse, alors $Q\Rightarrow P$ a une hypothèse fausse et une conclusion vraie : elle est vraie. Si $P$ et $Q$ sont toutes deux vraies, $P\Rightarrow Q$ est vraie. Dans tous les cas, au moins l'une des deux implications est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Identifier le domaine utile.**
L'hypothèse $x^2\le 4$ équivaut à $x\in[-2\,;\,2]$ : l'implication est vraie pour tout réel $x$ si et seulement si $x^2-2x\le m$ pour tout $x\in[-2\,;\,2]$. Le plus petit $m$ possible est donc le maximum de $f(x)=x^2-2x$ sur cet intervalle.

**Étape 2 — Calculer le maximum.**
La dérivée $f'(x)=2x-2$ s'annule en $x=1$, où $f(1)=1-2=-1$ : c'est un minimum. Le maximum est donc atteint en une borne : $f(-2)=4+4=8$ et $f(2)=4-4=0$. Le maximum vaut $8$.

> **Conclusion.** Le plus petit réel $m$ qui convient est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier la négation (proposition B).**
La négation de $f(x)\le 0\Rightarrow g(x)\le 1$ est $f(x)\le 0$ et $g(x)>1$ : c'est la règle $P\Rightarrow Q$ niée devient $P\land(\neg Q)$. La proposition B est donc vraie.

**Étape 2 — Tester les implications A, C et D.**
On a $f(x)=(x-3)(x+1)$ et $f(x)>0$ pour $x<-1$ ou $x>3$. Pour $x=2{,}5$, on a $g(2{,}5)=\lvert 1{,}5\rvert-2=-0{,}5$ : $g(x)<0$ n'entraîne pas $f(x)\le -3$, donc A est fausse. Pour $x=2{,}5$, $f(x)\le 0$ est vrai mais $g(x)\le -1$ est faux : C est fausse. Si $x<-1$ ou $x>3$, alors $\lvert x-1\rvert>2$ et $g(x)>0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont B : « La négation de $f(x)\le 0\Rightarrow g(x)\le 1$ est $f(x)\le 0$ et $g(x)>1$. » et D : « $f(x)>0\Rightarrow g(x)>0$ pour tout réel $x$. »`,
  ],
  "1re-logique-p1-s1": [
    r`**Étape 1 — Appliquer la définition.**
Quand $P \Rightarrow Q$ est vraie, $P$ est une condition suffisante de $Q$ et $Q$ est une condition nécessaire de $P$ : si $Q$ est fausse, alors $P$ ne peut pas être vraie.

**Étape 2 — Éliminer les autres propositions.**
A et C inversent les rôles de $P$ et de $Q$. D affirme l'équivalence, donc aussi la réciproque $Q \Rightarrow P$, qui n'est pas garantie : avec $P$ : « $x = 2$ » et $Q$ : « $x^2 = 4$ », on a $P \Rightarrow Q$, mais $x = -2$ montre que $Q \Rightarrow P$ est fausse.

**Étape 3 — Conclure.**
Seule la proposition B traduit correctement $P \Rightarrow Q$.

> **Conclusion.** La bonne réponse est la proposition B : « $Q$ est une condition nécessaire de $P$. »`,
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
Posons $P$ : « $n$ est un multiple de $6$ » et $Q$ : « $n$ est divisible par $3$ ». L'énoncé donné est l'implication $P \Rightarrow Q$.

**Étape 2 — Reconnaître la condition nécessaire.**
Dans « si $P$, alors $Q$ », la condition placée après « alors » est la condition nécessaire. Ici $Q$ est donc une condition nécessaire de $P$ : pour que $n$ soit un multiple de $6$, il faut que $n$ soit divisible par $3$.

**Étape 3 — Vérifier qu'elle n'est pas suffisante.**
Le nombre $n = 9$ est divisible par $3$ mais n'est pas un multiple de $6$ : $Q$ n'est pas une condition suffisante de $P$.

> **Conclusion.** La condition « $n$ est divisible par $3$ » est une condition nécessaire pour que $n$ soit un multiple de $6$ : la réponse est « nécessaire ».`,
    r`**Étape 1 — Traduire la phrase.**
« $P$ seulement si $Q$ » signifie que $P$ ne peut être vraie que lorsque $Q$ est vraie, autrement dit $P \Rightarrow Q$.

**Étape 2 — Comparer avec les autres formulations.**
La proposition A, $Q \Rightarrow P$, correspond à « $P$ si $Q$ » : c'est la réciproque. La proposition B, $P \Leftrightarrow Q$, est plus forte et exige les deux implications. La proposition C inverse les rôles : dans $P \Rightarrow Q$, c'est $Q$ qui est nécessaire pour $P$.

**Étape 3 — Vérifier sur un exemple.**
Avec $P$ : « $x = 2$ » et $Q$ : « $x^2 = 4$ », la phrase « $P$ seulement si $Q$ » est vraie ($2^2 = 4$), alors que $Q \Rightarrow P$ est fausse ($x = -2$). L'équivalence n'est donc pas justifiée.

> **Conclusion.** La bonne réponse est la proposition D : « $P \Rightarrow Q$ ».`,
    r`**Étape 1 — Analyser « il suffit que ».**
« Il suffit que $P$ soit vraie pour que $Q$ soit vraie » place $P$ en hypothèse et $Q$ en conclusion : c'est $P \Rightarrow Q$. A est vraie.

**Étape 2 — Analyser « il faut que ».**
« Pour que $P$ soit vraie, il faut que $Q$ soit vraie » signifie que $Q$ est indispensable à $P$ : c'est encore $P \Rightarrow Q$. B est vraie.

**Étape 3 — Éliminer C et D.**
C signifie que $P$ est nécessaire à $Q$, soit $Q \Rightarrow P$. D, « $P$ si $Q$ », signifie aussi $Q \Rightarrow P$. Avec $P$ : « $x = 2$ » et $Q$ : « $x^2 = 4$ », $Q \Rightarrow P$ est faux pour $x = -2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il suffit que $P$ soit vraie pour que $Q$ soit vraie. » et la proposition B : « Pour que $P$ soit vraie, il faut que $Q$ soit vraie. »`,
    r`**Étape 1 — Résoudre l'équation de l'hypothèse.**
L'équation $x^2 = 9$ équivaut à $x = 3$ ou $x = -3$.

**Étape 2 — Chercher un contre-exemple.**
Pour $x = -3$, l'hypothèse est vraie car $(-3)^2 = 9$, mais la conclusion $x = 3$ est fausse. L'implication est donc fausse : les propositions A et C, qui la disent vraie, sont éliminées.

**Étape 3 — Écarter D et conclure.**
Pour $x = 3$, l'hypothèse et la conclusion sont toutes deux vraies : $x = 3$ n'est pas un contre-exemple, donc D est fausse. En revanche, $x = 3$ est bien une condition suffisante pour que $x^2 = 9$, mais pas une condition nécessaire puisque $x = -3$ convient aussi.

> **Conclusion.** La bonne réponse est la proposition B : « L'implication est fausse : $x = -3$ est un contre-exemple. »`,
    r`**Étape 1 — Caractériser un contre-exemple.**
Un contre-exemple à l'implication « $n$ pair $\Rightarrow$ $n$ multiple de $4$ » est un entier $n$ qui est pair sans être multiple de $4$.

**Étape 2 — Lister les entiers concernés.**
Entre $1$ et $12$, les entiers pairs sont $2$, $4$, $6$, $8$, $10$ et $12$. Parmi eux, les multiples de $4$ sont $4$, $8$ et $12$ : ils vérifient bien la conclusion et ne sont pas des contre-exemples.

**Étape 3 — Compter et vérifier.**
Les contre-exemples sont donc $2$, $6$ et $10$, soit $3$ entiers. On vérifie : $2 = 4 \times 0 + 2$, $6 = 4 \times 1 + 2$ et $10 = 4 \times 2 + 2$ ne sont pas divisibles par $4$.

> **Conclusion.** Il y a $\boxed{3}$ contre-exemples.`,
    r`**Étape 1 — Examiner A et B.**
Un rectangle a ses côtés opposés parallèles : c'est donc un parallélogramme, A est vraie. La réciproque est fausse : un parallélogramme dont les angles ne sont pas droits n'est pas un rectangle, donc B est fausse.

**Étape 2 — Examiner C.**
Un carré est un cas particulier de rectangle, et les diagonales d'un rectangle ont la même longueur. Celles d'un carré ont donc la même longueur (elles sont en plus perpendiculaires). C est vraie.

**Étape 3 — Examiner D.**
Un losange non carré possède quatre côtés de même longueur sans être un carré : D est fausse. Les seules implications vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $ABCD$ est un rectangle, alors $ABCD$ est un parallélogramme. » et la proposition C : « Si $ABCD$ est un carré, alors ses diagonales ont la même longueur. »`,
    r`**Étape 1 — Majorer $x^2$ sous l'hypothèse.**
Si $1 \le x \le 3$, alors $x \ge 0$ et la fonction $x \mapsto x^2$ est croissante sur $[0\,;\,+\infty[$. Donc $x^2 \le 3^2 = 9$ pour tout $x$ tel que $1 \le x \le 3$.

**Étape 2 — Montrer que $9$ est minimal.**
Avec $a = 9$, l'implication est vraie. Si $a < 9$, alors pour $x = 3$ (qui vérifie $1 \le x \le 3$), on a $x^2 = 9 > a$ : l'implication est fausse.

**Étape 3 — Vérifier.**
Le maximum de $x^2$ sur $[1\,;\,3]$ vaut bien $9$, atteint en $x = 3$.

> **Conclusion.** La plus petite valeur possible est $\boxed{9}$.`,
    r`**Étape 1 — Traduire la phrase.**
« Pour que $P$, il faut $Q$ » signifie $P \Rightarrow Q$. Ici $P$ : « $n$ est premier » et $Q$ : « $n$ est impair ».

**Étape 2 — Chercher un contre-exemple.**
Le nombre $2$ est un entier naturel premier, mais il est pair, donc pas impair. Avec $n = 2$, l'hypothèse est vraie et la conclusion est fausse : la phrase est fausse. La proposition C est exacte.

**Étape 3 — Éliminer A, B et D.**
A et B supposent la phrase vraie, elles sont donc fausses. De plus « $n$ impair » n'est pas suffisant pour être premier : $9 = 3 \times 3$ est impair mais n'est pas premier. D se trompe de sens : $9$ ne contredit pas « premier $\Rightarrow$ impair », car $9$ n'est pas premier ; il contredit la réciproque « impair $\Rightarrow$ premier ».

> **Conclusion.** La bonne réponse est la proposition C : « La phrase est fausse : le nombre $2$ est un contre-exemple. »`,
    r`**Étape 1 — Étudier A et B.**
A est fausse : pour $x = -3$, on a $x^2 = 9 > 4$ alors que $-3$ n'est pas $> 2$. B est vraie : si $x > 2$, alors $x > 0$, et deux réels positifs sont rangés dans le même ordre que leurs carrés, donc $x^2 > 4$.

**Étape 2 — Étudier C.**
$\lvert x - 1 \rvert < 2$ équivaut à $-2 < x - 1 < 2$, puis, en ajoutant $1$ partout, à $-1 < x < 3$. C est vraie.

**Étape 3 — Étudier D.**
Pour $x = \frac{5}{2}$, on a bien $-1 < x < 3$, mais $\lvert x \rvert = \frac{5}{2} > 2$ : D est fausse. Les seules implications vraies sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x > 2 \Rightarrow x^2 > 4$ » et la proposition C : « $\lvert x - 1 \rvert < 2 \Rightarrow -1 < x < 3$ ».`,
    r`**Étape 1 — Caractériser un contre-exemple.**
Un contre-exemple à « $n$ divisible par $3$ $\Rightarrow$ $n$ divisible par $6$ » est un entier divisible par $3$ mais pas par $6$.

**Étape 2 — Lister les multiples de $3$.**
Entre $1$ et $30$, les multiples de $3$ sont $3$, $6$, $9$, $12$, $15$, $18$, $21$, $24$, $27$ et $30$. Ceux qui sont divisibles par $6$ sont $6$, $12$, $18$, $24$ et $30$ : ils ne sont pas des contre-exemples.

**Étape 3 — Compter.**
Il reste $3$, $9$, $15$, $21$ et $27$, soit $5$ entiers. Ce sont les multiples impairs de $3$ : $3 \times 1$, $3 \times 3$, $3 \times 5$, $3 \times 7$ et $3 \times 9$.

> **Conclusion.** Il y a $\boxed{5}$ contre-exemples.`,
    r`**Étape 1 — Tester la suffisance.**
Si la condition était suffisante, on aurait $x > 2 \Rightarrow x^2 > 9$. Or pour $x = \frac{5}{2}$, on a $x > 2$ mais $x^2 = \frac{25}{4} = 6,25 < 9$. La condition n'est pas suffisante.

**Étape 2 — Tester la nécessité.**
Si la condition était nécessaire, on aurait $x^2 > 9 \Rightarrow x > 2$. Or pour $x = -4$, on a $x^2 = 16 > 9$ mais $-4 \le 2$. La condition n'est pas nécessaire.

**Étape 3 — Vérifier par résolution.**
On a $x^2 > 9 \iff (x < -3 \text{ ou } x > 3)$. Les nombres vérifiant $x^2 > 9$ ne sont donc pas tous supérieurs à $2$, et ceux qui sont supérieurs à $2$ ne vérifient pas tous $x^2 > 9$.

> **Conclusion.** La condition « $x > 2$ » n'est ni nécessaire ni suffisante pour que $x^2 > 9$ : la réponse est « ni l'une ni l'autre ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
$x^2 \le 4$ équivaut à $-2 \le x \le 2$. L'implication est vraie pour tout réel $x$ si et seulement si $x^2 - 2x \le m$ pour tout $x \in [-2\,;\,2]$.

**Étape 2 — Majorer $g(x) = x^2 - 2x$.**
On écrit $g(x) = (x - 1)^2 - 1$. Sur $[-2\,;\,2]$ : $g(-2) = 4 + 4 = 8$, $g(1) = -1$ et $g(2) = 4 - 4 = 0$. Le maximum de $g$ sur cet intervalle est donc $8$, atteint en $x = -2$.

**Étape 3 — Trouver le plus petit $m$.**
Il faut $m \ge 8$, et $m = 8$ convient. Les distracteurs viennent d'erreurs : $-1$ est le minimum de $g$, $4$ correspond à $x^2 \le 4$ et $3 = g(-1)$.

> **Conclusion.** La plus petite valeur est $8$ : la bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Traduire A et B.**
« $P$ nécessaire à $Q$ » signifie $Q \Rightarrow P$ : A vraie. « $P$ suffisante pour $Q$ » signifie $P \Rightarrow Q$, donc $Q$ nécessaire à $P$ : B vraie.

**Étape 2 — Examiner C.**
De $P \Rightarrow Q$ et $Q \Rightarrow R$ on tire $P \Rightarrow R$ : $R$ est nécessaire à $P$. C vraie.

**Étape 3 — Réfuter D.**
$Q \Rightarrow P$ signifie que $Q$ est suffisante pour $P$, pas que $P$ le soit pour $Q$. Avec $Q$ : « $x = 2$ » et $P$ : « $x^2 = 4$ », $x = -2$ montre que $P \Rightarrow Q$ est fausse.

> **Conclusion.** Réponses : la proposition A : « Si $P$ est une condition nécessaire de $Q$, alors $Q \Rightarrow P$. », la proposition B : « Si $P$ est une condition suffisante de $Q$, alors $Q$ est une condition nécessaire de $P$. » et la proposition C : « Si $P \Rightarrow Q$ et $Q \Rightarrow R$, alors $R$ est une condition nécessaire de $P$. »`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est « $n$ multiple de $6 \Rightarrow n$ pair ». Sa réciproque est « $n$ pair $\Rightarrow n$ multiple de $6$ ».

**Étape 2 — Caractériser ses contre-exemples.**
Un contre-exemple à la réciproque est un entier pair qui n'est pas un multiple de $6$.

**Étape 3 — Compter entre $1$ et $60$.**
Il y a $30$ entiers pairs entre $1$ et $60$ (les nombres $2k$ pour $1 \le k \le 30$). Les multiples de $6$ sont $6$, $12$, $\ldots$, $60$, soit $10$ entiers, tous pairs. Il reste donc $30 - 10 = 20$ contre-exemples.

**Étape 4 — Vérifier.**
Par exemple $2$, $4$ ou $8$ sont pairs sans être multiples de $6$ : la réciproque est bien fausse.

> **Conclusion.** Il y a $\boxed{20}$ contre-exemples à la réciproque.`,
    r`**Étape 1 — Compter les diviseurs.**
Décomposons $n$ en produit de facteurs premiers : $n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$. Un diviseur de $n$ s'écrit $p_1^{b_1} \cdots p_k^{b_k}$ avec $0 \le b_i \le a_i$, donc $n$ admet $(a_1+1)(a_2+1)\cdots(a_k+1)$ diviseurs.

**Étape 2 — Relier parité et carré parfait.**
Le nombre de diviseurs est impair si et seulement si chaque facteur $a_i + 1$ est impair, c'est-à-dire si chaque exposant $a_i$ est pair. Cela signifie exactement que $n$ est le carré d'un entier.

**Étape 3 — Conclure.**
On a donc $A \Rightarrow B$ et $B \Rightarrow A$ : $A$ et $B$ sont équivalentes. Les trois autres propositions sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont équivalentes, chacune étant une condition nécessaire et suffisante de l'autre. »`,
    r`**Étape 1 — Traduire l'énoncé.**
On veut que tout réel $x$ vérifiant $x^2 = 2x + m$ vérifie aussi $x \ge 0$, et que l'équation $x^2 - 2x - m = 0$ ait au moins une solution réelle.

**Étape 2 — Résoudre l'équation.**
Son discriminant est $\Delta = (-2)^2 - 4 \times 1 \times (-m) = 4(1 + m)$. Il y a des solutions réelles si et seulement si $m \ge -1$, et alors
$$x_1 = 1 - \sqrt{1+m} \qquad\text{et}\qquad x_2 = 1 + \sqrt{1+m}.$$
La racine $x_2$ est toujours positive. Pour que $x_1$ le soit aussi, il faut et il suffit que $\sqrt{1+m} \le 1$, soit $m \le 0$.

**Étape 3 — Vérifier les bornes.**
Les valeurs convenables sont donc $m \in [-1\,;\,0]$. Pour $m = -1$ : $(x-1)^2 = 0$, solution $1 \ge 0$. Pour $m = 0$ : $x(x-2) = 0$, solutions $0$ et $2$. La plus petite valeur est $-1$.

> **Conclusion.** La plus petite valeur possible est $\boxed{-1}$.`,
    r`**Étape 1 — Condition d'existence de solutions réelles.**
Le discriminant de $x^2 - mx + m = 0$ vaut $\Delta = m^2 - 4m = m(m-4)$. Pour $m$ entier entre $1$ et $20$, on a $\Delta \ge 0$ si et seulement si $m \ge 4$ : seuls les entiers de $4$ à $20$ peuvent convenir.

**Étape 2 — Signe des racines.**
Pour $m \ge 4$, notons $S = m$ la somme des racines et $P = m$ leur produit. Comme $P > 0$, les deux racines sont de même signe ; comme $S > 0$, ce signe est positif. Ainsi toute solution vérifie $x > 0$, et l'implication est vraie.

**Étape 3 — Compter les bonnes valeurs.**
Les bonnes valeurs sont $4, 5, \ldots, 20$, soit $20 - 4 + 1 = 17$ entiers. Vérification : pour $m = 4$, $(x-2)^2 = 0$ donne la solution $x = 2 > 0$.

> **Conclusion.** Il y a $\boxed{17}$ bonnes valeurs de $m$.`,
    r`**Étape 1 — Réduire l'hypothèse.**
$\lvert x - 2 \rvert \le 3$ équivaut à $-3 \le x - 2 \le 3$, soit $-1 \le x \le 5$. On veut donc $h(x) = x^2 - 2mx + 1 \ge 0$ pour tout $x \in [-1\,;\,5]$.

**Étape 2 — Discuter suivant la position du sommet.**
On a $h(x) = (x-m)^2 + 1 - m^2$, de sommet $x = m$.
- Si $m < -1$, $h$ est croissante sur $[-1\,;\,5]$ et son minimum est $h(-1) = 2 + 2m \ge 0$, donc $m \ge -1$ : impossible.
- Si $-1 \le m \le 5$, le minimum est $h(m) = 1 - m^2 \ge 0$, donc $-1 \le m \le 1$.
- Si $m > 5$, $h$ est décroissante et son minimum est $h(5) = 26 - 10m \ge 0$, donc $m \le 2,6$ : impossible.

**Étape 3 — Conclure.**
L'ensemble cherché est $[-1\,;\,1]$. Vérification : pour $m = 1$, $h(x) = (x-1)^2 \ge 0$ ; pour $m = 2$, $h(2) = -3 < 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,1]$ ».`,
    r`**Étape 1 — Traduire les phrases A et B.**
A s'écrit $n = 6k \Rightarrow n^2 = 36k^2$ : A est vraie. B dit la même chose, car « il faut » place « $n^2$ multiple de $36$ » en conclusion : B est vraie aussi.

**Étape 2 — Étudier C.**
Si $12 \mid n^2$, alors $4 \mid n^2$, donc $n$ est pair, et $3 \mid n^2$, donc $3 \mid n$ (sinon $n^2 \equiv 1 \pmod 3$). Ainsi $6 \mid n$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $n = 3$, $n^2 = 9$ est multiple de $9$ mais $3$ n'est pas multiple de $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour que $n^2$ soit un multiple de $36$, il suffit que $n$ soit un multiple de $6$. », la proposition B : « Pour que $n$ soit un multiple de $6$, il faut que $n^2$ soit un multiple de $36$. » et la proposition C : « Pour que $n$ soit un multiple de $6$, il suffit que $n^2$ soit un multiple de $12$. »`,
  ],
  "1re-logique-p1-s2": [
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
Dans l'implication « si $P$ alors $Q$ », on a $P$ : « $x = 5$ » et $Q$ : « $x^2 = 25$ ». La réciproque s'obtient en échangeant l'hypothèse et la conclusion : c'est $Q \Rightarrow P$.

**Étape 2 — Écrire la réciproque.**
On obtient : « si $x^2 = 25$, alors $x = 5$ ». C'est exactement la proposition A. Cette réciproque est d'ailleurs fausse pour $x = -5$, mais la question demande seulement de l'écrire.

**Étape 3 — Écarter les autres propositions.**
B est la contraposée $\neg Q \Rightarrow \neg P$, C est l'inverse $\neg P \Rightarrow \neg Q$, et D conserve la même hypothèse $x = 5$ sans échanger les rôles.

> **Conclusion.** La bonne réponse est la proposition A : « Si $x^2 = 25$, alors $x = 5$. »`,
    r`**Étape 1 — Se rappeler les trois transformations.**
À partir de $P \Rightarrow Q$, la réciproque est $Q \Rightarrow P$, la contraposée est $\neg Q \Rightarrow \neg P$ et l'inverse est $\neg P \Rightarrow \neg Q$.

**Étape 2 — Comparer avec la proposition donnée.**
La proposition $\neg Q \Rightarrow \neg P$ échange $P$ et $Q$ en les niant tous les deux : c'est la contraposée de $P \Rightarrow Q$. Ce n'est ni la réciproque, qui n'échange pas les négations, ni l'inverse, qui nie sans échanger.

**Étape 3 — Se convaincre de l'équivalence.**
La contraposée a la même valeur de vérité que l'implication : si $\neg Q$ et $P$ étaient vraies, alors $Q$ serait vraie en même temps que $\neg Q$, ce qui est impossible. Donc $\neg Q \Rightarrow \neg P$ équivaut à $P \Rightarrow Q$.

> **Conclusion.** La proposition $\neg Q \Rightarrow \neg P$ est la contraposée : la réponse est « contraposée ».`,
    r`**Étape 1 — Identifier $P$ et $Q$ puis les nier.**
Ici $P$ : « $x > 2$ » et $Q$ : « $x > 0$ ». Leurs négations sont $\neg P$ : « $x \le 2$ » et $\neg Q$ : « $x \le 0$ ».

**Étape 2 — Former l'inverse.**
L'inverse est $\neg P \Rightarrow \neg Q$ : « si $x \le 2$, alors $x \le 0$ ». C'est la proposition C.

**Étape 3 — Reconnaître les autres propositions.**
A est la réciproque $Q \Rightarrow P$, B est la contraposée $\neg Q \Rightarrow \neg P$ et D mélange les deux négations dans le mauvais ordre. L'inverse est bien faux (par exemple $x = 1$ vérifie $x \le 2$ mais pas $x \le 0$), tandis que l'implication de départ et sa contraposée sont vraies.

> **Conclusion.** La bonne réponse est la proposition C : « Si $x \le 2$, alors $x \le 0$. »`,
    r`**Étape 1 — Définir un contre-exemple.**
Un contre-exemple à $P \Rightarrow Q$ est un entier qui rend $P$ vraie et $Q$ fausse : ici, un entier divisible par $3$ mais pas par $9$.

**Étape 2 — Lister les multiples de $3$.**
Entre $1$ et $15$, les multiples de $3$ sont $3, 6, 9, 12$ et $15$.

**Étape 3 — Éliminer ceux qui vérifient la conclusion.**
Parmi eux, seul $9 = 9 \times 1$ est divisible par $9$ : il ne donne pas un contre-exemple. Les autres, $3, 6, 12$ et $15$, sont divisibles par $3$ sans l'être par $9$. Il y a donc $4$ contre-exemples.

> **Conclusion.** Il y a $\boxed{4}$ contre-exemples parmi ces entiers.`,
    r`**Étape 1 — Rappeler l'équivalence fondamentale.**
Une implication et sa contraposée ont toujours la même valeur de vérité : A est vraie.

**Étape 2 — Examiner la réciproque.**
La réciproque n'est pas équivalente en général : avec $P$ : « $x = 2$ » et $Q$ : « $x^2 = 4$ », $P \Rightarrow Q$ est vraie mais $Q \Rightarrow P$ est fausse pour $x = -2$. B est fausse.

**Étape 3 — Examiner l'inverse.**
La contraposée de la réciproque $Q \Rightarrow P$ est $\neg P \Rightarrow \neg Q$, soit l'inverse : C est vraie. L'inverse n'est pas équivalent à $P \Rightarrow Q$ (pour $x = -2$, $\neg P$ est vraie mais $\neg Q$ est fausse) : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P \Rightarrow Q$ et sa contraposée $\neg Q \Rightarrow \neg P$ sont logiquement équivalentes. » et la proposition C : « L'inverse de $P \Rightarrow Q$ est la contraposée de sa réciproque. ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
On a $P$ : « $n$ est impair » et $Q$ : « $n^2$ est impair ». La contraposée est $\neg Q \Rightarrow \neg P$.

**Étape 2 — Nier chaque proposition.**
La négation de « $n^2$ est impair » est « $n^2$ est pair », car un entier est soit pair, soit impair. De même, la négation de « $n$ est impair » est « $n$ est pair ». La contraposée est donc : « si $n^2$ est pair, alors $n$ est pair ». C'est la proposition B.

**Étape 3 — Reconnaître les autres propositions.**
A échange $P$ et $Q$ sans les nier : c'est la réciproque. C est l'inverse $\neg P \Rightarrow \neg Q$. D conserve l'hypothèse $P$ et nie la conclusion. Seule B est la contraposée de l'implication proposée.

> **Conclusion.** La bonne réponse est la proposition B : « Si $n^2$ est pair, alors $n$ est pair. »`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est $x \ge 1 \Rightarrow x^2 \ge 1$. Sa réciproque est $x^2 \ge 1 \Rightarrow x \ge 1$.

**Étape 2 — Caractériser un contre-exemple.**
Un contre-exemple à cette réciproque vérifie $x^2 \ge 1$ et $x < 1$. Pour un entier, $x^2 \ge 1$ équivaut à $x \neq 0$, car $0^2 = 0 < 1$ alors que tout autre entier a un carré au moins égal à $1$.

**Étape 3 — Compter dans l'intervalle.**
Parmi les entiers de $-5$ à $5$, ceux qui sont non nuls et strictement inférieurs à $1$ sont $-5, -4, -3, -2, -1$ : il y en a $5$. Les entiers de $1$ à $5$ vérifient aussi la conclusion $x \ge 1$ et ne sont donc pas des contre-exemples.

> **Conclusion.** Il y a $\boxed{5}$ contre-exemples entiers à la réciproque.`,
    r`**Étape 1 — Former l'inverse de $P \Rightarrow Q$.**
L'inverse de $P \Rightarrow Q$ est $\neg P \Rightarrow \neg Q$.

**Étape 2 — Prendre sa réciproque.**
La réciproque de $\neg P \Rightarrow \neg Q$ s'obtient en échangeant les deux propositions de part et d'autre de la flèche : on obtient $\neg Q \Rightarrow \neg P$.

**Étape 3 — Comparer avec la contraposée.**
Or $\neg Q \Rightarrow \neg P$ est exactement la contraposée de $P \Rightarrow Q$. Les deux propositions sont donc identiques, donc logiquement équivalentes : l'affirmation est vraie. On retrouve aussi la règle du cours : l'inverse de $P \Rightarrow Q$ est la contraposée de sa réciproque.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Analyser la proposition B.**
Pour $x$ réel, $\lvert x \rvert$ est la distance de $x$ à $0$. On a $\lvert x \rvert = 5$ exactement lorsque $x = 5$ ou $x = -5$. Donc $\lvert x \rvert = 5 \Leftrightarrow (x = 5 \text{ ou } x = -5)$ est vraie : c'est la proposition B.

**Étape 2 — Réfuter A et D.**
A est fausse : $x = -5$ vérifie $\lvert x \rvert = 5$ mais pas $x = 5$. D est fausse : $x = 5$ donne $x^2 = 25 \neq 5$ ; la bonne équivalence serait $\lvert x \rvert = 5 \Leftrightarrow x^2 = 25$.

**Étape 3 — Réfuter C.**
C est fausse : pour $x = -7$, on a $\lvert x \rvert = 7 > 5$ alors que $-7 \le 5$. La bonne équivalence est $\lvert x \rvert \le 5 \Leftrightarrow (-5 \le x \le 5)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert x \rvert = 5 \Leftrightarrow (x = 5 \text{ ou } x = -5)$ ».`,
    r`**Étape 1 — Étudier la parité du carré.**
Si $n = 2k$, alors $n^2 = 4k^2 = 2(2k^2)$ est pair. Si $n = 2k+1$, alors $n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$ est impair. Ainsi, $n$ est pair si et seulement si $n^2$ est pair, et $n$ est impair si et seulement si $n^2$ est impair : A et B sont vraies.

**Étape 2 — Réfuter C.**
Pour $n = 2$, $n$ est pair mais $n+1 = 3$ est impair : l'équivalence C est fausse.

**Étape 3 — Réfuter D.**
Pour $n = 3$, $n$ est divisible par $3$ mais pas par $6$ : l'équivalence D est fausse. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n$ est pair si et seulement si $n^2$ est pair. » et la proposition B : « $n$ est impair si et seulement si $n^2$ est impair. ».`,
    r`**Étape 1 — Nier la conclusion.**
L'implication est $x^2 > 9 \Rightarrow x > 3$. Un contre-exemple vérifie donc à la fois $x^2 > 9$ et $x \le 3$.

**Étape 2 — Résoudre $x^2 > 9$.**
Pour $x$ réel, $x^2 > 9 \Leftrightarrow \lvert x \rvert > 3 \Leftrightarrow x > 3$ ou $x < -3$.

**Étape 3 — Combiner et chercher le plus grand entier.**
Avec la condition $x \le 3$, le cas $x > 3$ est impossible : il reste $x < -3$. Les entiers relatifs correspondants sont $-4, -5, -6, \ldots$ et le plus grand d'entre eux est $-4$. Vérification : $(-4)^2 = 16 > 9$ et $-4 \le 3$.

> **Conclusion.** Le plus grand entier contre-exemple est $\boxed{-4}$.`,
    r`**Étape 1 — Factoriser le trinôme.**
$x^2 - 4x + 3 = (x-1)(x-3)$, car $(x-1)(x-3) = x^2 - 3x - x + 3 = x^2 - 4x + 3$.

**Étape 2 — Résoudre l'inéquation.**
Le produit $(x-1)(x-3)$ est positif ou nul à l'extérieur des racines $1$ et $3$ : $x^2 - 4x + 3 \ge 0 \Leftrightarrow x \le 1$ ou $x \ge 3$.

**Étape 3 — Chercher un contre-exemple à l'équivalence.**
Pour $x = 0$ : $x^2 - 4x + 3 = 3 \ge 0$ est vrai, alors que $x \ge 3$ est faux. L'équivalence est donc fausse. L'implication $x \ge 3 \Rightarrow x^2 - 4x + 3 \ge 0$, elle, est vraie ; la bonne équivalence est $x^2 - 4x + 3 \ge 0 \Leftrightarrow (x \le 1 \text{ ou } x \ge 3)$.

> **Conclusion.** L'équivalence proposée est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Tester la réciproque.**
$P$ : « $n^2$ est pair », $Q$ : « $n$ est pair », donc la réciproque $Q \Rightarrow P$ est « si $n$ est pair, alors $n^2$ est pair ». Si $n = 2k$, alors $n^2 = 4k^2 = 2(2k^2)$ est pair : B est vraie et D est fausse.

**Étape 2 — Écrire la contraposée.**
La contraposée $\neg Q \Rightarrow \neg P$ est « si $n$ est impair, alors $n^2$ est impair ». En effet, $n = 2k+1$ donne $n^2 = 2(2k^2+2k)+1$, impair : A est vraie.

**Étape 3 — Contrôler l'inverse.**
L'inverse est $\neg P \Rightarrow \neg Q$ : « si $n^2$ est impair, alors $n$ est impair ». La phrase C est la contraposée, pas l'inverse : C est fausse. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sa contraposée est : si $n$ est impair, alors $n^2$ est impair. » et la proposition B : « Sa réciproque est : si $n$ est pair, alors $n^2$ est pair. ».`,
    r`**Étape 1 — Factoriser l'expression.**
$x^2 + x - 6 = (x+3)(x-2)$, car $(x+3)(x-2) = x^2 - 2x + 3x - 6 = x^2 + x - 6$.

**Étape 2 — Résoudre l'inéquation.**
Le produit $(x+3)(x-2)$ est positif ou nul à l'extérieur des racines $-3$ et $2$ : $x^2 + x - 6 \ge 0 \Leftrightarrow x \le -3$ ou $x \ge 2$.

**Étape 3 — Tester les quatre valeurs.**
Un contre-exemple doit vérifier l'hypothèse sans vérifier la conclusion, donc $x \le -3$. Pour $x = -2$ : $(-2)^2 + (-2) - 6 = -4 < 0$, hypothèse fausse. Pour $x = 1$ : $1 + 1 - 6 = -4 < 0$, hypothèse fausse. Pour $x = 2$ : $4 + 2 - 6 = 0 \ge 0$ et $2 \ge 2$, la conclusion est vraie. Pour $x = -3$ : $9 - 3 - 6 = 0 \ge 0$ mais $-3 < 2$ : c'est un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition D : « $x = -3$ ».`,
    r`**Étape 1 — Traduire la condition de contre-exemple.**
Un contre-exemple est un entier divisible par $4$ ou par $6$, mais pas par $12$.

**Étape 2 — Compter les multiples de $4$ ou de $6$ entre $1$ et $60$.**
Multiples de $4$ : $60 \div 4 = 15$. Multiples de $6$ : $60 \div 6 = 10$. Multiples de $12$, comptés dans les deux listes : $60 \div 12 = 5$. Il y a donc $15 + 10 - 5 = 20$ multiples de $4$ ou de $6$.

**Étape 3 — Retirer ceux qui sont divisibles par $12$.**
Parmi ces $20$ entiers, $5$ sont divisibles par $12$ et vérifient la conclusion. Les contre-exemples sont donc les $20 - 5 = 15$ autres. On peut vérifier directement : $10$ multiples de $4$ non multiples de $12$, plus $5$ multiples de $6$ non multiples de $12$.

> **Conclusion.** Il y a $\boxed{15}$ contre-exemples parmi ces entiers.`,
    r`**Étape 1 — Réciproque.**
La réciproque de $Q \Rightarrow P$ est $P \Rightarrow Q$, pas la contraposée : A est fausse.

**Étape 2 — Condition nécessaire et suffisante.**
$Q$ est une condition nécessaire et suffisante de $P$ signifie que $P \Rightarrow Q$ et $Q \Rightarrow P$, soit $P \Leftrightarrow Q$ : B est vraie.

**Étape 3 — Itérées.**
La double contraposée redonne $P \Rightarrow Q$ : C est vraie. L'inverse de la contraposée $\neg Q \Rightarrow \neg P$ est $\neg(\neg Q) \Rightarrow \neg(\neg P)$, soit $Q \Rightarrow P$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P \Leftrightarrow Q$ signifie que $Q$ est nécessaire et suffisant pour $P$. », la proposition C : « La contraposée de la contraposée redonne $P \Rightarrow Q$. » et la proposition D : « L'inverse de la contraposée de $P \Rightarrow Q$ est sa réciproque. ».`,
    r`**Étape 1 — Traduire « $P \Rightarrow Q$ est fausse ».**
Une implication n'est fausse que si $P$ est vraie et $Q$ fausse. Donc $P$ est vraie, $Q$ fausse, $\neg P$ fausse et $\neg Q$ vraie.

**Étape 2 — Évaluer les trois propositions dérivées.**
La réciproque $Q \Rightarrow P$ (antécédent faux, conclusion vraie) est vraie : A est fausse. La contraposée $\neg Q \Rightarrow \neg P$ (antécédent vrai, conclusion fausse) est fausse : B est fausse. L'inverse $\neg P \Rightarrow \neg Q$ (antécédent faux, conclusion vraie) est vrai : C est fausse.

**Étape 3 — Évaluer la proposition D.**
La réciproque de la contraposée $\neg Q \Rightarrow \neg P$ est $\neg P \Rightarrow \neg Q$, c'est-à-dire l'inverse, qui est vrai : D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « La réciproque de la contraposée de $P \Rightarrow Q$ est vraie. »`,
    r`**Étape 1 — Traduire la condition d'équivalence.**
L'équivalence est vraie quand $P$ et $Q$ ont la même valeur de vérité : $n$ est divisible par $3$ sans l'être par $5$, ou bien $n$ est divisible par $5$ sans l'être par $3$.

**Étape 2 — Compter le premier cas.**
De $1$ à $100$, il y a $33$ multiples de $3$ et $6$ multiples de $15$. Les multiples de $3$ non divisibles par $5$ sont donc $33 - 6 = 27$.

**Étape 3 — Second cas et vérification.**
Il y a $20$ multiples de $5$, dont $6$ multiples de $15$ : $20 - 6 = 14$ ne sont pas divisibles par $3$. Au total, l'équivalence est vraie pour $27 + 14 = 41$ entiers. Vérification : elle est fausse pour les $6$ multiples de $15$ et les $53$ entiers divisibles ni par $3$ ni par $5$, soit $41 + 59 = 100$.

> **Conclusion.** L'équivalence $P \Leftrightarrow Q$ est vraie pour $\boxed{41}$ entiers $n$.`,
    r`**Étape 1 — Démontrer $P \Rightarrow Q$.**
Si $n$ est impair, $n = 2k+1$ avec $k \in \mathbb{N}$. Alors $n^2 - 1 = (2k+1)^2 - 1 = 4k^2 + 4k = 4k(k+1)$. Parmi les entiers consécutifs $k$ et $k+1$, l'un est pair, donc $k(k+1)$ est pair et $4k(k+1)$ est divisible par $8$. Ainsi $P \Rightarrow Q$ est vraie.

**Étape 2 — Démontrer $Q \Rightarrow P$ par contraposée.**
La contraposée de $Q \Rightarrow P$ est $\neg P \Rightarrow \neg Q$ : si $n$ est pair, alors $n^2$ est pair, donc $n^2 - 1$ est impair et n'est pas divisible par $8$. Cette contraposée est vraie, donc $Q \Rightarrow P$ est vraie.

**Étape 3 — Conclure.**
Les deux implications $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies : $P \Leftrightarrow Q$ est vraie, ce qui élimine A, C et D.

> **Conclusion.** La bonne réponse est la proposition B : « $P \Leftrightarrow Q$ est vraie. ».`,
    r`**Étape 1 — Écrire la réciproque.**
$P$ : « le quadrilatère est un rectangle », $Q$ : « ses diagonales ont la même longueur ». La réciproque $Q \Rightarrow P$ est la proposition A ; elle est fausse : un trapèze isocèle non rectangle a ses diagonales de même longueur, donc B est fausse.

**Étape 2 — Écrire la contraposée.**
La contraposée $\neg Q \Rightarrow \neg P$ est la proposition C, vraie car équivalente à $P \Rightarrow Q$.

**Étape 3 — Écarter D.**
L'inverse $\neg P \Rightarrow \neg Q$ est faux, alors que $P \Rightarrow Q$ est vraie : D est fausse. Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La réciproque est : si un quadrilatère a ses diagonales de même longueur, alors c'est un rectangle. » et la proposition C : « La contraposée est : si un quadrilatère n'a pas ses diagonales de même longueur, alors ce n'est pas un rectangle. ».`,
  ],
  "1re-logique-p1-s3": [
    r`**Étape 1 — Traduire l'affirmation à réfuter.**
L'affirmation universelle s'écrit $\forall x \in E,\ P(x)$ : elle dit que $P(x)$ est vraie pour chaque élément de $E$. Sa négation est donc $\exists x \in E,\ \neg P(x)$.

**Étape 2 — Rôle du contre-exemple.**
Si l'on trouve $x_0 \in E$ tel que $P(x_0)$ soit fausse, alors la négation de l'affirmation est vraie : un seul élément suffit à détruire l'affirmation universelle. Cet élément $x_0$ s'appelle un contre-exemple. En revanche, des exemples ne démontreraient jamais l'affirmation.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Négation de l'affirmation.**
Réfuter $\forall x \in \mathbb{R},\ x^2 \ge 2x$ revient à trouver un réel $x$ tel que $x^2 < 2x$.

**Étape 2 — Tester chaque proposition.**
A : $(-1)^2 = 1$ et $2 \times (-1) = -2$, or $1 \ge -2$, donc $-1$ ne convient pas.
B : $1^2 = 1$ et $2 \times 1 = 2$, or $1 < 2$ : le réel $1$ est un contre-exemple.
C : $2^2 = 4 = 2 \times 2$, l'inégalité $4 \ge 4$ est vraie.
D : $3^2 = 9 \ge 6 = 2 \times 3$, donc $3$ ne convient pas.

**Étape 3 — Conclure.**
Seul le réel $1$ rend l'inégalité fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Comprendre la réfutation.**
L'affirmation $\forall n \in \mathbb{N},\ 2^n \ge n^2$ est fausse si un entier naturel $n$ vérifie $2^n < n^2$. On teste les entiers dans l'ordre croissant.

**Étape 2 — Tester les petits entiers.**
Pour $n=0$ : $2^0 = 1 \ge 0$.
Pour $n=1$ : $2^1 = 2 \ge 1$.
Pour $n=2$ : $2^2 = 4 \ge 4$.
Pour $n=3$ : $2^3 = 8$ et $3^2 = 9$, or $8 < 9$.

**Étape 3 — Conclure.**
L'entier $n=3$ réfute l'affirmation, et aucun entier plus petit ne la réfute : c'est le plus petit contre-exemple.

> **Conclusion.** Le plus petit entier naturel qui réfute l'affirmation est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la règle.**
Pour réfuter une implication universelle $\forall x \in E,\ (P(x) \Rightarrow Q(x))$, il faut exhiber $x_0 \in E$ tel que $P(x_0)$ soit vraie et $Q(x_0)$ fausse. Un élément qui ne vérifie pas l'hypothèse ne réfute rien.

**Étape 2 — Appliquer à $x=-1$.**
Ici $P(x)$ est « $x \ge 2$ » et $Q(x)$ est « $x^2 \ge 2x$ ». Pour $x=-1$, on a $-1 < 2$ : l'hypothèse est fausse. L'implication est donc vraie en $x=-1$, quelle que soit la valeur de $Q(-1)$. Ce nombre n'est pas un contre-exemple.

**Étape 3 — Écarter les autres propositions.**
B est faux : un seul contre-exemple suffit. C est faux : $(-1)^2 = 1 \ge -2$, la conclusion n'est pas fausse. D est faux : le signe de $x$ n'interdit rien, seule compte la vérification de l'hypothèse.

> **Conclusion.** La bonne réponse est la proposition A : « $x=-1$ ne vérifie pas l'hypothèse $x \ge 2$ ».`,
    r`**Étape 1 — Caractériser un contre-exemple.**
L'implication est $\forall x \in \mathbb{R},\ (x \ge 1 \Rightarrow x^2 \ge 4)$. Un réel $x_0$ la réfute si $x_0 \ge 1$ et $x_0^2 < 4$.

**Étape 2 — Tester chaque réel.**
A : $-3 < 1$, l'hypothèse est fausse, donc $-3$ ne réfute rien.
B : $\dfrac{3}{2} \ge 1$ et $\left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4} < 4$ : c'est un contre-exemple.
C : $2 \ge 1$ et $2^2 = 4 \ge 4$, pas de réfutation.
D : $3 \ge 1$ et $3^2 = 9 \ge 4$, pas de réfutation.

**Étape 3 — Conclure.**
Seul $\dfrac{3}{2}$ vérifie l'hypothèse et nie la conclusion.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3}{2}$ ».`,
    r`**Étape 1 — Analyser l'implication.**
Un réel $x_0$ réfute $\forall x \in \mathbb{R},\ (x \le 0 \Rightarrow x^2 \le x)$ si et seulement si $x_0 \le 0$ et $x_0^2 > x_0$.

**Étape 2 — Étudier les cas.**
Si $x_0 < 0$, alors $x_0^2 > 0 > x_0$ : tout réel strictement négatif est un contre-exemple.
Si $x_0 = 0$, alors $0 \le 0$ et $0^2 = 0 \le 0$ : l'implication est vraie, $0$ n'est pas un contre-exemple.
Si $x_0 > 0$, l'hypothèse $x_0 \le 0$ est fausse : aucun contre-exemple positif.

**Étape 3 — Sélectionner les réponses.**
A : $-3$ est strictement négatif, donc contre-exemple. B : $0$ ne l'est pas. C : $-\dfrac{1}{2}$ est strictement négatif, donc contre-exemple. D : $2 > 0$ ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-3$ » et la proposition C : « $-\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Condition de réfutation.**
Un réel $x$ réfute $\forall x \in \mathbb{R},\ (x \ge 1 \Rightarrow x^2 \ge 3x)$ si $x \ge 1$ et $x^2 < 3x$.

**Étape 2 — Tester les six réels.**
$-1$ et $0$ ne vérifient pas $x \ge 1$ : ils ne réfutent rien.
$1 \ge 1$ et $1^2 = 1 < 3$ : $1$ est un contre-exemple.
$2 \ge 1$ et $2^2 = 4 < 6$ : $2$ est un contre-exemple.
$3 \ge 1$ et $3^2 = 9 \ge 9$ : $3$ ne réfute pas.
$4 \ge 1$ et $4^2 = 16 \ge 12$ : $4$ ne réfute pas.

**Étape 3 — Compter.**
Seuls $1$ et $2$ conviennent, soit deux contre-exemples.

> **Conclusion.** Le nombre de contre-exemples dans cette liste est $\boxed{2}$.`,
    r`**Étape 1 — Identifier hypothèse et conclusion.**
Dans l'implication $\forall x \in \mathbb{R},\ (x^2 \ge 4 \Rightarrow x \ge 2)$, l'hypothèse est $P(x)$ : « $x^2 \ge 4$ » et la conclusion est $Q(x)$ : « $x \ge 2$ ».

**Étape 2 — Vérifier $x=-3$.**
D'une part $(-3)^2 = 9$, donc $9 \ge 4$ : l'hypothèse $P(-3)$ est vraie.
D'autre part $-3 < 2$, donc la conclusion $Q(-3)$ est fausse.

**Étape 3 — Conclure.**
Le réel $x=-3$ vérifie l'hypothèse et ne vérifie pas la conclusion : c'est bien un contre-exemple de l'implication, qui est donc fausse.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Examiner A et B.**
A est faux : quelques exemples, même nombreux, ne démontrent jamais une propriété universelle ; il faut une démonstration valable pour tout $x \in E$.
B est faux : trouver un $x$ où $P(x)$ est fausse ne réfute pas $\exists x,\ P(x)$, puisqu'un autre élément pourrait convenir. Pour réfuter une existence, il faut démontrer $\forall x \in E,\ \neg P(x)$.

**Étape 2 — Examiner C et D.**
C est faux : pour réfuter $P \Rightarrow Q$, le contre-exemple $x_0$ doit vérifier $P(x_0)$ vraie et $Q(x_0)$ fausse, et non $P(x_0)$ fausse.
D est vrai : il suffit d'exhiber un élément $x_0 \in E$ tel que $P(x_0)$ soit vraie pour prouver $\exists x \in E,\ P(x)$.

> **Conclusion.** La bonne réponse est la proposition D : « Exhiber $x_0 \in E$ tel que $P(x_0)$ soit vraie démontre $\exists x \in E,\ P(x)$. ».`,
    r`**Étape 1 — Nier l'inégalité.**
Réfuter $\forall x \in \mathbb{R},\ \lvert x-1 \rvert \le 1$ consiste à trouver un réel $x$ tel que $\lvert x-1 \rvert > 1$. Cela équivaut à $x-1 > 1$ ou $x-1 < -1$, c'est-à-dire $x > 2$ ou $x < 0$.

**Étape 2 — Tester chaque réel.**
A : pour $x=-1$, $\lvert -1-1 \rvert = \lvert -2 \rvert = 2 > 1$ : contre-exemple.
B : pour $x=0$, $\lvert 0-1 \rvert = 1 \le 1$ : pas un contre-exemple.
C : pour $x=2$, $\lvert 2-1 \rvert = 1 \le 1$ : pas un contre-exemple.
D : pour $x=3$, $\lvert 3-1 \rvert = 2 > 1$ : contre-exemple.

**Étape 3 — Conclure.**
Les réels qui réfutent l'affirmation sont ceux qui sont strictement inférieurs à $0$ ou strictement supérieurs à $2$. Parmi les propositions, seuls $-1$ et $3$ conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1$ » et la proposition D : « $3$ ».`,
    r`**Étape 1 — Traduire la condition « $x=2$ est un contre-exemple ».**
Pour l'implication $\forall x \in \mathbb{R},\ (x^2 \le m \Rightarrow x \le 1)$, le réel $2$ est un contre-exemple si l'hypothèse est vraie en $x=2$ et la conclusion fausse en $x=2$.

**Étape 2 — Vérifier les deux conditions.**
La conclusion est $2 \le 1$, qui est fausse. L'hypothèse est $2^2 \le m$, c'est-à-dire $4 \le m$. Il faut donc $m \ge 4$.

**Étape 3 — Chercher le plus petit entier.**
Les entiers $m$ qui conviennent sont les entiers tels que $m \ge 4$. Le plus petit d'entre eux est $4$. Pour $m=4$, on a bien $2^2 = 4 \le 4$ et $2 \not\le 1$.

> **Conclusion.** Le plus petit entier $m$ qui convient est $\boxed{4}$.`,
    r`**Étape 1 — Analyser la proposition à réfuter.**
La proposition $\exists x \in \mathbb{R},\ x^2 + 1 = 0$ affirme qu'il existe au moins un réel solution de l'équation. La réfuter consiste à démontrer sa négation : $\forall x \in \mathbb{R},\ x^2 + 1 \neq 0$.

**Étape 2 — Démontrer la propriété universelle négative.**
Pour tout réel $x$, on a $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. Ainsi $x^2 + 1$ n'est jamais nul : aucun réel n'est solution.

**Étape 3 — Pourquoi vérifier $x=0$ ne suffit pas.**
Dire que $x=0$ ne convient pas montre seulement $0^2 + 1 \neq 0$ ; cela ne prouve pas qu'aucun autre réel ne convient. Il faut raisonner sur tous les réels.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Nier l'affirmation.**
L'affirmation $\forall x \in \mathbb{R},\ x^2 + mx + 1 > 0$ est fausse si et seulement s'il existe un réel $x$ tel que $x^2 + mx + 1 \le 0$.

**Étape 2 — Tester les entiers naturels dans l'ordre.**
Pour $m=0$ : $x^2 + 1 \ge 1 > 0$ pour tout réel $x$, l'affirmation est vraie.
Pour $m=1$ : $x^2 + x + 1 = \left(x + \dfrac{1}{2}\right)^2 + \dfrac{3}{4} > 0$ pour tout réel $x$, l'affirmation est vraie.
Pour $m=2$ : $x^2 + 2x + 1 = (x+1)^2$, qui vaut $0$ en $x=-1$.

**Étape 3 — Conclure.**
Pour $m=2$, $x=-1$ donne $(-1)^2 + 2 \times (-1) + 1 = 0$, donc l'inégalité stricte $>0$ est fausse. C'est le premier entier naturel qui convient.

> **Conclusion.** Le plus petit entier naturel $m$ tel que l'affirmation soit fausse est $\boxed{2}$.`,
    r`**Étape 1 — Nier la proposition.**
La négation de $\forall x \in \mathbb{R},\ (x^2 \ge 4 \Rightarrow x \ge 2)$ est $\exists x \in \mathbb{R},\ \neg(x^2 \ge 4 \Rightarrow x \ge 2)$. Or la négation de $P \Rightarrow Q$ est $P \land \neg Q$ : il faut donc un réel $x$ tel que $x^2 \ge 4$ et $x < 2$.

**Étape 2 — Identifier la bonne proposition.**
On obtient $\exists x \in \mathbb{R},\ (x^2 \ge 4 \text{ et } x < 2)$, ce qui correspond à la proposition C. Un tel réel existe bien : $x=-3$ vérifie $(-3)^2 = 9 \ge 4$ et $-3 < 2$.

**Étape 3 — Écarter les distracteurs.**
A nie l'hypothèse en gardant une implication ; B garde l'implication au lieu d'une conjonction ; D conserve le quantificateur $\forall$.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x \in \mathbb{R},\ (x^2 \ge 4 \text{ et } x < 2)$ ».`,
    r`**Étape 1 — Caractériser les contre-exemples.**
Un entier $n$ réfute $\forall n \in \mathbb{Z},\ (n^2 \ge n \Rightarrow n \ge 1)$ si $n^2 \ge n$ et $n < 1$, c'est-à-dire $n \le 0$.

**Étape 2 — Étudier l'hypothèse $n^2 \ge n$.**
On a $n^2 - n = n(n-1)$. Pour $n \le 0$, les deux facteurs sont négatifs ou nuls, le produit est positif ou nul ; pour $n \ge 1$, les deux facteurs sont positifs ou nuls. Ainsi $n^2 \ge n$ est vraie pour tout entier $n$.

**Étape 3 — Trouver le plus grand contre-exemple.**
L'hypothèse étant toujours vraie, les contre-exemples sont exactement les entiers $n \le 0$. Le plus grand d'entre eux est $0$. En effet $0^2 = 0 \ge 0$ et $0 < 1$.

> **Conclusion.** Le plus grand entier relatif qui est un contre-exemple est $\boxed{0}$.`,
    r`**Étape 1 — Examiner A et B.**
A est vraie : la négation de $\forall x \in \mathbb{R},\ x^2 \ge x$ est $\exists x \in \mathbb{R},\ x^2 < x$.
B est fausse : si $P$ et $Q$ sont fausses, $P \Rightarrow Q$ et $\neg P \Rightarrow \neg Q$ sont vraies, tandis que la négation de la première est fausse.

**Étape 2 — Examiner C et D.**
C est vraie : $\neg(P \Rightarrow Q)$ équivaut à $P \land \neg Q$.
D est vraie : $P \Rightarrow Q$ n'est fausse que si $P$ est vraie et $Q$ fausse ; donc si $P$ est fausse, l'implication est vraie.

> **Conclusion.** Réponses : la proposition A : « La négation de $\forall x \in \mathbb{R},\ x^2 \ge x$ est $\exists x \in \mathbb{R},\ x^2 < x$. », la proposition C : « La négation de $P \Rightarrow Q$ est $P \land \neg Q$. » et la proposition D : « Lorsque $P$ est fausse, l'implication $P \Rightarrow Q$ est vraie. ».`,
    r`**Étape 1 — Nier la proposition.**
La proposition $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y^2 \le x$ affirme que tout réel $x$ est supérieur ou égal à un carré $y^2$. Sa négation est $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y^2 > x$.

**Étape 2 — Résoudre sur $x$.**
Pour tout réel $y$, on a $y^2 \ge 0$. Si $x < 0$, alors $y^2 \ge 0 > x$ pour tout $y$ : un tel $x$ réfute la proposition. Si $x \ge 0$, le choix $y=0$ donne $y^2 = 0 \le x$ : la proposition n'est pas réfutée par $x$.

**Étape 3 — Chercher le plus grand entier.**
Les réels qui réfutent la proposition sont exactement les réels strictement négatifs. Le plus grand entier relatif strictement négatif est $-1$. Pour $x=-1$, tout carré $y^2$ est positif ou nul, donc jamais inférieur ou égal à $-1$.

> **Conclusion.** Le plus grand entier relatif qui convient est $\boxed{-1}$.`,
    r`**Étape 1 — Traiter le cas $m < 0$.**
Si $m < 0$, aucune valeur absolue ne peut être inférieure ou égale à $m$, puisque $\lvert x-2 \rvert \ge 0$ pour tout réel $x$. L'hypothèse est donc toujours fausse et l'implication est vraie pour tout $x$ : $A_m$ est vraie.

**Étape 2 — Résoudre pour $m \ge 0$.**
L'inégalité $\lvert x-2 \rvert \le m$ équivaut à $2-m \le x \le 2+m$. L'implication $A_m$ est vraie pour tout réel $x$ si et seulement si tous les réels de cet intervalle vérifient $x \le 5$, c'est-à-dire si son extrémité droite vérifie $2+m \le 5$, soit $m \le 3$.
Si $m > 3$, le réel $x = 2+m$ vérifie $\lvert x-2 \rvert = m \le m$ mais $x > 5$ : c'est un contre-exemple.

**Étape 3 — Conclure.**
L'ensemble des réels $m$ tels que $A_m$ soit vraie est $]-\infty\,;\,3]$. Son plus grand élément est $3$.

> **Conclusion.** Le plus grand réel $m$ tel que $A_m$ soit vraie est $\boxed{3}$.`,
    r`**Étape 1 — Traduire la recherche d'un contre-exemple.**
Un réel $x$ réfute $\forall x \in \mathbb{R},\ (x^2 \le m \Rightarrow x \le m)$ si $x^2 \le m$ et $x > m$. Il faut donc qu'il existe un réel $x$ tel que $m < x \le \sqrt{m}$ (ce qui impose $m \ge 0$).

**Étape 2 — Examiner les entiers $m$ de $0$ à $5$.**
Si $m=0$ : $x^2 \le 0$ entraîne $x=0$, donc $x \le 0$ ; aucun contre-exemple.
Si $m \ge 1$ : dès que $x^2 \le m$, on a $\lvert x \rvert \le \sqrt{m}$. Or $0 \le \sqrt{m} \le m$ pour $m \ge 1$, donc $x \le \lvert x \rvert \le m$ : l'implication est vraie pour tout $x$, aucun contre-exemple.

**Étape 3 — Conclure.**
Un contre-exemple n'existe que pour $0 < m < 1$. Aucun entier de $[0\,;\,5]$ n'appartient à cet intervalle.

> **Conclusion.** Le nombre d'entiers $m$ concernés est $\boxed{0}$.`,
    r`**Étape 1 — Étudier A et B.**
A est fausse : $x^2 \ge 1$ équivaut à $\lvert x \rvert \ge 1$, donc la proposition de A est vraie.
B est vraie : $x=-1$ donne $(-1)^2 = 1 \ge 1$ (hypothèse vraie) et $-1 < 1$ (conclusion fausse) ; c'est un contre-exemple.

**Étape 2 — Étudier C et D.**
C est fausse : $x=-2$ donne $4 \le 4$ et $-2 \le 2$, il ne réfute rien ; en fait $x^2 \le 4$ entraîne $x \le 2$.
D est vraie : $\lvert x-1 \rvert \le 2$ équivaut à $-1 \le x \le 3$, ce qui entraîne bien $x \le 3$.

**Étape 3 — Conclure.**
Seules les affirmations B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La proposition $\forall x \in \mathbb{R},\ (x^2 \ge 1 \Rightarrow x \ge 1)$ est fausse et $x=-1$ est un contre-exemple. » et la proposition D : « La proposition $\forall x \in \mathbb{R},\ (\lvert x-1 \rvert \le 2 \Rightarrow x \le 3)$ est vraie. ».`,
  ],
  "1re-logique-p2-s0": [
    r`**Étape 1 — Repérer les deux lettres.**
Dans l'équation $mx + 2 = x + 5$, la lettre $x$ est l'inconnue : c'est le nombre que l'on cherche. La lettre $m$, elle, est fixée mais sa valeur n'est pas précisée : elle peut changer d'un énoncé à l'autre.
**Étape 2 — Appliquer la définition du paramètre.**
Un paramètre est un nombre fixé dont la valeur n'est pas précisée et que l'on étudie cas par cas. C'est le rôle de $m$ lorsque l'énoncé précise « où $m \in \mathbb{R}$ » : on résout l'équation pour chaque valeur possible de $m$.
**Étape 3 — Éliminer les autres statuts.**
$m$ n'est pas une variable, car elle ne parcourt pas un ensemble dans une fonction ; ce n'est pas une inconnue, car ce n'est pas elle que l'on cherche ; enfin, sa valeur n'est pas connue, donc elle n'est pas « égale à $0$ ».

> **Conclusion.** La bonne réponse est la proposition C : « C'est un paramètre. ».`,
    r`**Étape 1 — Identifier le rôle de la lettre.**
Dans la définition de $f \colon x \mapsto x^2 - 2x$, la lettre $x$ représente un réel quelconque sur lequel on applique la fonction : elle parcourt tout l'ensemble de définition $\mathbb{R}$.
**Étape 2 — Distinguer variable et inconnue.**
Une inconnue est un nombre fixé que l'on cherche à déterminer en résolvant une équation. Ici, aucune équation n'est posée : $x$ n'est pas à trouver, c'est le symbole qui décrit la transformation appliquée à un réel.
**Étape 3 — Conclure.**
On dit que $x$ est la variable de la fonction $f$.

> **Conclusion.** La lettre $x$ est la variable de la fonction $f$ : la réponse est « variable ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On développe le produit : $(x+1)(x-1) = x^2 - x + x - 1 = x^2 - 1$. Les deux termes en $x$ s'annulent.
**Étape 2 — Comparer avec le membre de droite.**
Pour tout réel $x$, le membre de gauche vaut $x^2 - 1$, exactement comme le membre de droite. L'égalité est donc vraie pour toutes les valeurs admissibles de la lettre $x$.
**Étape 3 — Conclure sur le statut.**
Une égalité vraie pour toutes les valeurs des lettres est une identité ; ce n'est pas une équation, car il n'y a aucun $x$ à déterminer. Les valeurs $1$ et $-1$ annulent les deux membres, mais cela ne fait pas de l'égalité une équation.

> **Conclusion.** La bonne réponse est la proposition A : « une identité ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $10$ aux deux membres de l'équation $4x + 10 = 0$ : on obtient $4x = -10$.
**Étape 2 — Diviser par le coefficient de $x$.**
On divise les deux membres par $4$, qui est non nul : $x = \dfrac{-10}{4} = -\dfrac{5}{2} = -2.5$.
**Étape 3 — Vérifier.**
On remplace $x$ par $-2.5$ : $4 \times (-2.5) + 10 = -10 + 10 = 0$. L'égalité est bien vérifiée. Ici, $x$ est l'inconnue : un nombre fixé que l'on cherchait à déterminer, et non une variable.

> **Conclusion.** L'unique solution dans $\mathbb{R}$ est $\boxed{-2.5}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On reconnaît une identité remarquable : $(x+1)^2 = x^2 + 2x + 1$. L'équation devient donc
$$x^2 + 2x + 1 = x^2 + 3.$$
**Étape 2 — Simplifier et résoudre.**
En retranchant $x^2$ aux deux membres, on obtient $2x + 1 = 3$, puis $2x = 2$, soit $x = 1$. L'équation de départ n'est donc pas une identité : c'est une équation conditionnelle.
**Étape 3 — Vérifier.**
Pour $x = 1$ : $(1+1)^2 = 4$ et $1^2 + 3 = 4$. L'égalité est bien vérifiée.

> **Conclusion.** L'unique solution dans $\mathbb{R}$ est $\boxed{1}$.`,
    r`**Étape 1 — Remplacer le paramètre par sa valeur.**
Pour $m = 1$, l'équation $(m-1)x + 3 = 0$ devient $0 \times x + 3 = 0$, c'est-à-dire $3 = 0$.
**Étape 2 — Interpréter l'égalité obtenue.**
La condition $3 = 0$ est fausse quelle que soit la valeur du réel $x$ : aucun réel ne peut la vérifier. L'équation n'admet donc aucune solution.
**Étape 3 — Éliminer les autres propositions.**
A et B supposent que l'on peut diviser par $m - 1 = 0$, ce qui est impossible ; D confond « aucune solution » et « toute valeur convient ». Le cas $m = 1$ est précisément le cas dégénéré où le coefficient de $x$ s'annule.

> **Conclusion.** La bonne réponse est la proposition C : « n'admet aucune solution ».`,
    r`**Étape 1 — Tester l'affirmation A.**
En développant, $(x+3)^2 = x^2 + 6x + 9$ pour tout réel $x$ : c'est une identité, donc A est vraie.
**Étape 2 — Tester B et C.**
L'égalité $x^2 = 9$ n'est vraie que pour $x = 3$ ou $x = -3$ : c'est une équation, pas une identité ; B est fausse. En développant, $(2x-1)(x+2) = 2x^2 + 4x - x - 2 = 2x^2 + 3x - 2$, donc C est vraie.
**Étape 3 — Tester D.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$ : l'équation $x^2 + 1 = 0$ n'a aucune solution dans $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $(x+3)^2 = x^2 + 6x + 9$. » et la proposition C : « L'égalité $(2x-1)(x+2) = 2x^2 + 3x - 2$ est une identité. ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On développe le produit : $(x+2)(x-3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$. L'équation devient
$$x^2 - x - 6 = x^2 - 4.$$
**Étape 2 — Simplifier et résoudre.**
En retranchant $x^2$ aux deux membres, on obtient $-x - 6 = -4$, soit $-x = 2$, donc $x = -2$. Le terme en $x^2$ s'élimine : l'équation est bien du premier degré.
**Étape 3 — Vérifier.**
Pour $x = -2$ : $(-2+2)(-2-3) = 0 \times (-5) = 0$ et $(-2)^2 - 4 = 4 - 4 = 0$. L'égalité est vérifiée.

> **Conclusion.** L'unique solution dans $\mathbb{R}$ est $\boxed{-2}$.`,
    r`**Étape 1 — Isoler le terme en $x$.**
L'équation $(m-2)x + 1 = m$ s'écrit $(m-2)x = m - 1$.
**Étape 2 — Discuter suivant la valeur de $m$.**
Si $m \neq 2$, on peut diviser par $m - 2$ et l'équation admet l'unique solution $x = \dfrac{m-1}{m-2}$. Si $m = 2$, le coefficient de $x$ s'annule et l'équation devient $0 \times x = 1$, c'est-à-dire $0 = 1$ : c'est impossible.
**Étape 3 — Conclure.**
Le seul cas sans solution est donc $m = 2$. En effet, pour $m = 2$, l'équation de départ est $0 \times x + 1 = 2$, soit $1 = 2$, impossible.

> **Conclusion.** L'équation n'admet aucune solution lorsque $\boxed{2}$ est la valeur de $m$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
$x^2 = 2$ équivaut à $x = \sqrt{2}$ ou $x = -\sqrt{2}$ : dans $\mathbb{R}$, l'ensemble des solutions est bien $\{-\sqrt{2}\,;\,\sqrt{2}\}$.
**Étape 2 — Changer d'ensemble de référence.**
Dans $\mathbb{Q}$, seuls les nombres rationnels peuvent être solutions. Or $\sqrt{2}$ est irrationnel : on le démontre en supposant $\sqrt{2} = \dfrac{p}{q}$ avec $p$ et $q$ premiers entre eux, ce qui conduit à $p^2 = 2q^2$, donc $p$ pair, puis $q$ pair, contradiction.
**Étape 3 — Éliminer les distracteurs.**
$-\sqrt{2}$ et $\sqrt{2}$ ne sont pas rationnels, donc A et C sont fausses ; D propose $-2$ et $2$, qui vérifient $x^2 = 4$ et non $x^2 = 2$.

> **Conclusion.** La bonne réponse est la proposition B : « l'ensemble vide ».`,
    r`**Étape 1 — Factoriser le second membre.**
On a $m^2 - 1 = (m-1)(m+1)$. L'équation s'écrit donc $(m-1)x = (m-1)(m+1)$.
**Étape 2 — Traiter le cas $m = 1$.**
Pour $m = 1$, l'équation devient $0 \times x = 0$, qui est vraie pour tout réel $x$ : A est vraie.
**Étape 3 — Traiter le cas $m \neq 1$.**
On peut alors diviser par $m - 1$ : $x = m + 1$. Pour $m = -1$, cela donne $x = 0$ : B est vraie. Pour $m = 3$, cela donne $x = 4$ : C est vraie. En revanche, la solution est $m + 1$ et non $m - 1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m = 1$, tout réel $x$ est solution. », la proposition B : « Si $m = -1$, l'unique solution est $x = 0$. » et la proposition C : « Si $m = 3$, l'unique solution est $x = 4$. ».`,
    r`**Étape 1 — Factoriser le second membre.**
On reconnaît une différence de deux carrés : $m^2 - 9 = (m-3)(m+3)$. L'équation devient
$$(m+3)x = (m-3)(m+3).$$
**Étape 2 — Discuter suivant la valeur de $m$.**
Si $m \neq -3$, on divise par $m + 3 \neq 0$ : l'équation admet l'unique solution $x = m - 3$, donc pas une infinité de solutions. Si $m = -3$, l'équation devient $0 \times x = (-6) \times 0$, soit $0 = 0$, qui est vraie pour tout réel $x$.
**Étape 3 — Vérifier l'unicité de la valeur.**
Pour $m = 3$, on obtient $6x = 0$, soit $x = 0$ : une seule solution. La seule valeur convenable est donc $-3$.

> **Conclusion.** L'équation admet une infinité de solutions exactement pour $m = -3$ : la réponse est « -3 ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On développe le membre de gauche : $mx + x + 2 = mx + 5$. En retranchant $mx$ aux deux membres, le paramètre $m$ disparaît : $x + 2 = 5$.
**Étape 2 — Résoudre et interpréter.**
On obtient $x = 3$, et ce pour toute valeur du réel $m$. L'équation n'est pas une identité, car elle n'est vraie que pour $x = 3$ et non pour tout $x$.
**Étape 3 — Éliminer les autres propositions.**
A est fausse puisque $x = 0$ ne convient pas ($2 \neq 5$). Pour $m = 0$, l'équation devient $x + 2 = 5$, donc $x = 3$ : C est fausse. D est fausse : la division par $m$ est impossible pour $m = 0$ et la solution trouvée ne dépend pas de $m$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $m$, l'équation admet $x = 3$ pour unique solution. ».`,
    r`**Étape 1 — Factoriser l'équation.**
On a $m^2 - 4 = (m-2)(m+2)$. L'équation s'écrit donc $(m-2)(m+2)x = m - 2$.
**Étape 2 — Étudier les cas où le coefficient de $x$ s'annule.**
Le coefficient $(m-2)(m+2)$ s'annule pour $m = 2$ ou $m = -2$.
- Si $m = 2$ : l'équation devient $0 \times x = 0$, vraie pour tout réel $x$ : il y a une infinité de solutions.
- Si $m = -2$ : l'équation devient $0 \times x = -4$, soit $0 = -4$, impossible : aucune solution.
**Étape 3 — Étudier les autres cas.**
Si $m \notin \{2\,;\,-2\}$, on divise par $(m-2)(m+2)$ et l'on trouve l'unique solution $x = \dfrac{1}{m+2}$. Le seul cas sans solution est donc $m = -2$.

> **Conclusion.** L'équation n'admet aucune solution lorsque $\boxed{-2}$ est la valeur de $m$.`,
    r`**Étape 1 — Isoler le terme en $x$.**
L'équation $(m-1)x + 3 = 0$ s'écrit $(m-1)x = -3$.
**Étape 2 — Diviser par le coefficient de $x$.**
Comme $m \neq 1$, on a $m - 1 \neq 0$ : la division est légale et donne l'unique solution
$$x = \frac{-3}{m-1} = -\frac{3}{m-1}.$$
**Étape 3 — Vérifier.**
En reportant : $(m-1) \times \dfrac{-3}{m-1} + 3 = -3 + 3 = 0$. L'égalité est vérifiée pour tout réel $m \neq 1$. La condition $m \neq 1$ est essentielle : pour $m = 1$, l'équation deviendrait $3 = 0$, sans solution.

> **Conclusion.** La solution est $\boxed{-3/(m-1)}$.`,
    r`**Étape 1 — Tester l'affirmation A.**
Prenons $m = 0$ : l'équation $0 \times x = 1$ devient $0 = 1$, impossible. Donc A est fausse : le paramètre $m$ peut s'annuler et le coefficient de $x$ disparaître.
**Étape 2 — Tester B et C.**
$2x = 1$ donne $x = \dfrac{1}{2}$, qui n'est pas entier : aucune solution dans $\mathbb{Z}$, donc B est vraie. Dans $\mathbb{N}$, $x^2 = 4$ n'a qu'une solution, $x = 2$, car $-2 \notin \mathbb{N}$ : C est fausse.
**Étape 3 — Tester D.**
Si $m \neq 0$, l'équation $mx + 1 = 0$ donne $mx = -1$, puis $x = -\dfrac{1}{m}$, unique solution : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'équation $2x = 1$ n'admet aucune solution dans $\mathbb{Z}$. » et la proposition D : « Pour tout réel $m \neq 0$, l'équation $mx + 1 = 0$ admet $x = -\dfrac{1}{m}$ pour unique solution. ».`,
    r`**Étape 1 — Factoriser.**
On a $m^2 - 1 = (m-1)(m+1)$ et $3m + 3 = 3(m+1)$. L'équation devient
$$(m-1)(m+1)x = 3(m+1).$$
**Étape 2 — Étudier les cas $m = 1$ et $m = -1$.**
- Pour $m = 1$ : $0 \times x = 6$, impossible : aucune solution, A est vraie.
- Pour $m = -1$ : $0 \times x = 0$, vraie pour tout réel $x$ : infinité de solutions, et non l'unique solution $0$ : B est fausse.
**Étape 3 — Traiter le cas général et vérifier C.**
Si $m \neq 1$ et $m \neq -1$, on divise par $(m-1)(m+1)$ : $x = \dfrac{3}{m-1}$, donc D est vraie. Pour $m = 4$, $x = \dfrac{3}{3} = 1$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m = 1$, l'équation n'admet aucune solution. », la proposition C : « Si $m = 4$, l'unique solution est $x = 1$. » et la proposition D : « Pour tout réel $m$ différent de $1$ et de $-1$, l'unique solution est $x = \dfrac{3}{m-1}$. ».`,
    r`**Étape 1 — Factoriser les deux membres.**
On reconnaît $m^2 - 4 = (m-2)(m+2)$ et $2m + 4 = 2(m+2)$. L'équation s'écrit
$$(m-2)(m+2)x = 2(m+2).$$
**Étape 2 — Diviser par le facteur commun.**
Comme $m \neq -2$, le facteur $m + 2$ est non nul : on peut diviser les deux membres par $m + 2$, ce qui donne $(m-2)x = 2$.
**Étape 3 — Conclure avec la condition sur $m$.**
Comme $m \neq 2$, on divise par $m - 2$ et l'on obtient l'unique solution
$$x = \frac{2}{m-2}.$$
Vérification : $(m^2-4) \times \dfrac{2}{m-2} = (m+2)(m-2) \times \dfrac{2}{m-2} = 2(m+2) = 2m+4$. Les deux exclusions $m \neq 2$ et $m \neq -2$ sont indispensables.

> **Conclusion.** La solution est $\boxed{2/(m-2)}$.`,
    r`**Étape 1 — Factoriser le second membre.**
On a $m^2 - 1 = (m-1)(m+1)$, donc l'équation est $(m-1)(m+2)x = (m-1)(m+1)$.
**Étape 2 — Traiter les valeurs exceptionnelles.**
- Pour $m = 1$ : $0 \times x = 0$, vraie pour tout réel $x$, donc $S_1 = \mathbb{R}$. A est fausse.
- Pour $m = -2$ : $0 \times x = (-3)(-1) = 3$, soit $0 = 3$, impossible, donc $S_{-2} = \varnothing$. B est vraie.
**Étape 3 — Traiter le cas général et $m = 0$.**
Si $m \neq 1$ et $m \neq -2$, on divise par $(m-1)(m+2)$ : $x = \dfrac{m+1}{m+2}$, et non $\dfrac{m-1}{m+2}$ : D est fausse. Pour $m = 0$, cette formule donne $x = \dfrac{1}{2}$, donc $S_0 = \left\{\dfrac{1}{2}\right\}$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $S_{-2} = \varnothing$. » et la proposition C : « $S_0 = \left\{\dfrac{1}{2}\right\}$. ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
Le membre de droite s'écrit $mx - x + 1 = (m-1)x + 1$. L'équation devient $(m-2)x + 3 = (m-1)x + 1$.
**Étape 2 — Isoler $x$.**
En retranchant $(m-1)x$ et $3$ aux deux membres : $(m-2)x - (m-1)x = 1 - 3$, soit $-x = -2$, donc $x = 2$. Le coefficient de $x$ après regroupement vaut toujours $-1$, quelle que soit la valeur de $m$ : il ne s'annule jamais.
**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $x = 2$ : $(m-2) \times 2 + 3 = 2m - 1$ et $2m - 2 + 1 = 2m - 1$. Pour $m = 2$, l'équation donne $3 = x + 1$, donc $x = 2$ : A est fausse. Pour $m = 1$, elle donne $-x + 3 = 1$, donc $x = 2$ : B est fausse. C est fausse car l'égalité n'est vraie que pour $x = 2$.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout réel $m$, l'équation admet $x = 2$ pour unique solution. ».`,
  ],
  "1re-logique-p2-s1": [
    r`**Étape 1 — Identifier le statut des lettres.**
$x$ est l'inconnue et $m$ est un paramètre réel fixé. Pour chaque valeur de $m$, on étudie l'équation obtenue.

**Étape 2 — Traiter le cas $m=2$.**
En remplaçant $m$ par $2$, le membre de gauche vaut $(2-2)x=0$ et le membre de droite vaut $3 \times 2=6$. L'équation devient $0=6$, ce qui est faux pour tout réel $x$ : $S=\emptyset$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse puisque $0 \cdot x$ ne peut jamais valoir $6$. C est fausse car $m-2=0$ lorsque $m=2$ : on ne peut pas diviser par $m-2$ dans ce cas. Pour $m \neq 2$, on obtient $x=\dfrac{3m}{m-2}$, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $m=2$, l'équation devient $0=6$ et n'admet aucune solution. »`,
    r`**Étape 1 — Se ramener à une équation du type $ax=b$.**
Ici $a=m+1$ et $b=2$. Une équation $ax=b$ n'admet aucune solution exactement lorsque $a=0$ et $b \neq 0$.

**Étape 2 — Résoudre la condition sur le paramètre.**
On résout $m+1=0$, d'où $m=-1$. Pour cette valeur, l'équation devient $0 \cdot x=2$, c'est-à-dire $0=2$, ce qui est impossible : $S=\emptyset$.

**Étape 3 — Vérifier les autres valeurs de $m$.**
Si $m \neq -1$, alors $m+1 \neq 0$ et on peut diviser : $x=\dfrac{2}{m+1}$. L'équation admet alors une unique solution. La seule valeur convenable est donc $m=-1$.

> **Conclusion.** La valeur cherchée du paramètre est $\boxed{-1}$.`,
    r`**Étape 1 — Remplacer le paramètre par sa valeur.**
Pour $m=-4$, l'équation s'écrit $x^2=-4$.

**Étape 2 — Utiliser la règle du cours sur $x^2=m$.**
Dans $\mathbb{R}$, un carré est toujours positif ou nul : pour tout réel $x$, $x^2 \ge 0$. Il ne peut donc jamais être égal à $-4$, qui est strictement négatif.

**Étape 3 — Éliminer les autres propositions.**
A propose $x=2$ : on aurait $2^2=4 \neq -4$. B propose $x=-2$ ou $x=2$ : ces deux nombres donnent encore $x^2=4$. D propose $x=0$ : $0^2=0 \neq -4$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\emptyset$ ».`,
    r`**Étape 1 — Repérer les lettres de l'équation.**
L'énoncé précise que $x$ est l'inconnue : c'est la valeur que l'on cherche. La lettre $m$ représente un nombre réel que l'on choisit et fixe avant de résoudre ; sa valeur ne varie pas pendant la résolution.

**Étape 2 — Distinguer paramètre et inconnue.**
Une inconnue est la lettre dont on détermine la valeur, tandis qu'un paramètre est une constante pour l'équation étudiée. Ici, $m$ n'est donc ni l'inconnue ni une variable : c'est un paramètre.

**Étape 3 — Conclure sur le statut.**
Le statut de la lettre $m$ est donc celui d'un paramètre ; on peut d'ailleurs résoudre l'équation pour chaque valeur de $m$ fixée : $x=\dfrac{5-2m}{3}$.

> **Conclusion.** Le statut de la lettre $m$ est celui d'un paramètre : la réponse est « paramètre ».`,
    r`**Étape 1 — Remplacer $m$ par $\frac{1}{2}$.**
On a $2m-1=2 \times \frac{1}{2}-1=0$. Le membre de gauche vaut donc $0 \cdot x=0$. Pour le second membre, $4m^2-1=4 \times \frac{1}{4}-1=1-1=0$.

**Étape 2 — Résoudre l'équation obtenue.**
L'équation devient $0 \cdot x=0$, c'est-à-dire $0=0$. Cette égalité est vraie pour tout réel $x$ : l'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse puisque $x=0$ est solution ; B ne donne que $0$ alors que $x=5$ convient aussi ; C ne retient que $\frac{1}{2}$ alors que $x=-3$ convient également. La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Écrire l'équation sous la forme $ax=b$.**
Ici $a=2m+1$ et $b=3m-1$. Une équation $ax=b$ n'a aucune solution si et seulement si $a=0$ et $b \neq 0$.

**Étape 2 — Annuler le coefficient de $x$.**
On résout $2m+1=0$, donc $2m=-1$ et $m=-\frac{1}{2}$.

**Étape 3 — Vérifier le second membre.**
Pour $m=-\frac{1}{2}$, on calcule $3m-1=3 \times \left(-\frac{1}{2}\right)-1=-\frac{3}{2}-1=-\frac{5}{2}$, qui est bien différent de $0$. L'équation devient $0 \cdot x=-\frac{5}{2}$ : aucune solution. Pour $m \neq -\frac{1}{2}$, le coefficient est non nul et il y a une unique solution. La valeur cherchée est donc $m=-\frac{1}{2}=-0.5$.

> **Conclusion.** L'unique valeur du paramètre est $\boxed{-0.5}$.`,
    r`**Étape 1 — Discuter suivant la valeur de $m-2$.**
L'équation est de la forme $ax=3$ avec $a=m-2$. Il faut séparer le cas où $a=0$, c'est-à-dire $m=2$, du cas où $a \neq 0$.

**Étape 2 — Étudier les deux cas.**
Si $m=2$, l'équation devient $0 \cdot x=3$, soit $0=3$ : elle n'admet aucune solution. La proposition A est vraie et C est fausse. Si $m \neq 2$, on divise par $m-2 \neq 0$ et on obtient l'unique solution $x=\dfrac{3}{m-2}$ : B est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $m=0$, l'équation devient $-2x=3$, qui admet la solution $x=-\dfrac{3}{2}$. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m=2$, l'équation n'admet aucune solution. » et la proposition B : « Si $m \neq 2$, l'unique solution est $x = \frac{3}{m-2}$. ».`,
    r`**Étape 1 — Factoriser le second membre.**
On reconnaît une identité remarquable : $m^2-16=(m-4)(m+4)$ pour tout réel $m$. L'équation s'écrit donc $(m-4)x=(m-4)(m+4)$.

**Étape 2 — Justifier la division.**
L'énoncé suppose $m \neq 4$, donc $m-4 \neq 0$. On peut diviser les deux membres par $m-4$ sans perdre de cas :
$$x=\frac{(m-4)(m+4)}{m-4}=m+4.$$

**Étape 3 — Vérifier.**
En remplaçant $m$ par $4$, on aurait obtenu $0 \cdot x=0$ et $S=\mathbb{R}$, d'où l'importance de l'hypothèse $m \neq 4$. Pour $m \neq 4$, la solution est bien unique et vaut $m+4$.

> **Conclusion.** Pour $m \neq 4$, l'unique solution est $\boxed{m+4}$.`,
    r`**Étape 1 — Étudier le coefficient de $x$.**
Le coefficient est $m^2+1$. Pour tout réel $m$, $m^2 \ge 0$, donc $m^2+1 \ge 1>0$. Ce coefficient ne s'annule jamais.

**Étape 2 — Résoudre l'équation.**
Comme $m^2+1 \neq 0$ pour tout réel $m$, on peut toujours diviser par $m^2+1$. L'équation admet donc exactement une solution pour tout réel $m$ : $x=\dfrac{m}{m^2+1}$. La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car il y a toujours une solution. Pour $m=0$, on obtient $x=0$, solution unique et non une infinité : C est fausse. Pour $m=1$, l'équation $2x=1$ admet la solution $x=\frac{1}{2}$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « L'équation admet exactement une solution pour tout réel $m$, à savoir $x=\frac{m}{m^2+1}$. »`,
    r`**Étape 1 — Factoriser les deux membres.**
Le coefficient de $x$ vaut $m^2-4=(m-2)(m+2)$ et le second membre vaut $2m+4=2(m+2)$. L'équation s'écrit donc $(m-2)(m+2)x=2(m+2)$.

**Étape 2 — Poser la double condition.**
Une équation $ax=b$ admet une infinité de solutions si et seulement si $a=0$ et $b=0$. Il faut donc résoudre simultanément $m^2-4=0$ et $2m+4=0$.

**Étape 3 — Résoudre et vérifier.**
La première équation donne $m=2$ ou $m=-2$ ; la seconde donne $m=-2$. La seule valeur commune est $m=-2$. Pour $m=-2$, l'équation devient $0 \cdot x=0$, donc $S=\mathbb{R}$. Pour $m=2$, elle devient $0 \cdot x=8$, donc $S=\emptyset$.

> **Conclusion.** La valeur du paramètre est $\boxed{-2}$.`,
    r`**Étape 1 — Remplacer $m$ par $3$.**
Le coefficient de $x$ devient $m-3=3-3=0$ et le second membre devient $2m-6=2 \times 3-6=0$. L'équation s'écrit donc $0 \cdot x=0$.

**Étape 2 — Résoudre l'équation obtenue.**
Quel que soit le réel $x$, le produit $0 \cdot x$ est égal à $0$. L'égalité $0=0$ est donc vraie pour tout réel $x$ : l'ensemble des solutions est $\mathbb{R}$ tout entier.

**Étape 3 — Interpréter le résultat.**
On ne peut pas diviser par $m-3$, car cette expression vaut $0$ lorsque $m=3$. L'équation n'a pas une solution unique : elle en admet une infinité. La réponse attendue est donc « R ».

> **Conclusion.** Lorsque $m=3$, l'ensemble des solutions est $\mathbb{R}$ : la réponse est « R » (tous les réels).`,
    r`**Étape 1 — Utiliser la discussion de $x^2=k$.**
L'équation est de la forme $x^2=k$ avec $k=2m-6$. D'après le cours : si $k<0$, $S=\emptyset$ ; si $k=0$, $S=\{0\}$ ; si $k>0$, $S=\{-\sqrt{k}\,;\,\sqrt{k}\}$.

**Étape 2 — Chercher le cas d'une solution unique.**
L'équation admet une unique solution réelle exactement lorsque $k=0$, c'est-à-dire lorsque $2m-6=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $2m=6$, donc $m=3$. Pour $m=3$, l'équation devient $x^2=0$, dont l'unique solution est $x=0$. Pour $m>3$, il y a deux solutions ; pour $m<3$, il n'y en a aucune. La valeur cherchée est bien $m=3$.

> **Conclusion.** La valeur du paramètre est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser le coefficient de $x$.**
On a $m^2-1=(m-1)(m+1)$. L'équation s'écrit $(m-1)(m+1)x=(m-1)(m+3)$. Le coefficient s'annule pour $m=1$ ou $m=-1$ : ces deux valeurs doivent être étudiées à part.

**Étape 2 — Étudier les cas $m=1$ et $m=-1$.**
Pour $m=1$ : $0 \cdot x=0$, donc $S=\mathbb{R}$. Pour $m=-1$ : $0 \cdot x=(-2) \times 2=-4$, soit $0=-4$, donc $S=\emptyset$.

**Étape 3 — Traiter les autres valeurs.**
Si $m \neq 1$ et $m \neq -1$, alors $(m-1)(m+1) \neq 0$ et on peut diviser : $x=\dfrac{m+3}{m+1}$. Il y a alors une unique solution, jamais l'ensemble vide. Ainsi, la seule valeur donnant $S=\emptyset$ est $m=-1$ : proposition B. A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $m = -1$ ».`,
    r`**Étape 1 — Poser $k=3m-6$ et discuter son signe.**
L'équation $x^2=k$ dépend du signe de $k=3m-6$ : $k<0$ équivaut à $m<2$, $k=0$ à $m=2$ et $k>0$ à $m>2$.

**Étape 2 — Étudier les trois cas.**
Si $m<2$, $k<0$ et aucun carré n'est négatif : $S=\emptyset$, donc A est vraie. Si $m=2$, $x^2=0$ et $S=\{0\}$ : B est vraie. Si $m>2$, $k>0$ et les deux solutions sont $-\sqrt{3m-6}$ et $\sqrt{3m-6}$ : D est vraie, tandis que C oublie la solution négative.

**Étape 3 — Récapituler.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m<2$, alors $S=\emptyset$. », la proposition B : « Si $m=2$, alors $S=\{0\}$. » et la proposition D : « Si $m>2$, alors $S=\{-\sqrt{3m-6}\,;\,\sqrt{3m-6}\}$. »`,
    r`**Étape 1 — Factoriser les deux membres.**
Le coefficient de $x$ est $m^2-4=(m-2)(m+2)$ et le second membre est $m^2+4m+4=(m+2)^2$. L'équation s'écrit donc $(m-2)(m+2)x=(m+2)^2$.

**Étape 2 — Diviser en justifiant.**
Par hypothèse, $m \notin \{-2\,;\,2\}$, donc $m+2 \neq 0$ et $m-2 \neq 0$. Le coefficient $(m-2)(m+2)$ est non nul : on peut diviser les deux membres par $(m+2)(m-2)$.

**Étape 3 — Simplifier l'expression.**
$$x=\frac{(m+2)^2}{(m-2)(m+2)}=\frac{m+2}{m-2}.$$
On vérifie que si $m=-2$, l'équation initiale devient $0 \cdot x=0$ et $S=\mathbb{R}$, ce qui explique l'exclusion de $-2$. Si $m=2$, elle devient $0 \cdot x=16$, donc $S=\emptyset$.

> **Conclusion.** Pour $m \notin \{-2\,;\,2\}$, l'unique solution est $\boxed{(m+2)/(m-2)}$.`,
    r`**Étape 1 — Factoriser et repérer les valeurs dégénérées.**
On a $m^2-3m+2=(m-1)(m-2)$ et $m^2-4=(m-2)(m+2)$. L'équation s'écrit $(m-1)(m-2)x=(m-2)(m+2)$. Le coefficient s'annule pour $m=1$ ou $m=2$.

**Étape 2 — Tester ces deux valeurs.**
Pour $m=2$ : $0 \cdot x=0$, donc $S=\mathbb{R}$, ce qui convient. Pour $m=1$ : $0 \cdot x=(-1) \times 3=-3$, soit $0=-3$, donc $S=\emptyset$, ce qui convient aussi.

**Étape 3 — Vérifier les autres valeurs de l'ensemble.**
Pour $m \in \{-2\,;\,-1\,;\,0\,;\,3\,;\,4\}$, on a $m \neq 1$ et $m \neq 2$, donc le coefficient est non nul et l'équation admet une unique solution $x=\dfrac{m+2}{m-1}$. L'ensemble $S$ n'est alors ni vide ni égal à $\mathbb{R}$. Il y a donc exactement $2$ valeurs convenables : $m=1$ et $m=2$.

> **Conclusion.** Le nombre de valeurs convenables est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe du coefficient.**
Transformons le coefficient : $m^2-2m+2=(m-1)^2+1$. Pour tout réel $m$, $(m-1)^2 \ge 0$, donc $(m-1)^2+1 \ge 1>0$. Le coefficient de $x$ n'est jamais nul.

**Étape 2 — Résoudre l'équation.**
Comme $m^2-2m+2 \neq 0$ pour tout réel $m$, on peut toujours diviser par cette expression. L'équation admet donc exactement une solution pour tout $m$ : $x=\dfrac{m}{m^2-2m+2}=\dfrac{m}{(m-1)^2+1}$. La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
Pour $m=1$, on obtient $x=1$, donc A (aucune solution) est fausse. Pour $m=0$, on obtient $2x=0$, soit $x=0$ unique : C est fausse. Enfin D est fausse car $m=1$ donne bien une solution unique.

> **Conclusion.** La bonne réponse est la proposition B : « L'équation admet exactement une solution pour tout réel $m$, à savoir $x=\frac{m}{(m-1)^2+1}$. ».`,
    r`**Étape 1 — Factoriser et traiter $m=-1$.**
On a $m^2-1=(m-1)(m+1)$ et $m^2+2m+1=(m+1)^2$. L'équation s'écrit $(m-1)(m+1)x^2=(m+1)^2$. Pour $m=-1$ : $0 \cdot x^2=0$, donc tout réel $x$ convient et $S=\mathbb{R}$ : il y a une infinité de solutions.

**Étape 2 — Traiter le cas $m \neq -1$.**
On divise par $m+1 \neq 0$ : $(m-1)x^2=m+1$. Pour $m=1$, cela donne $0 \cdot x^2=2$ : $S=\emptyset$. Pour $m \neq 1$, on obtient $x^2=\dfrac{m+1}{m-1}$.

**Étape 3 — Compter les solutions.**
L'équation $x^2=k$ admet exactement une solution si et seulement si $k=0$, ce qui exigerait $m+1=0$, soit $m=-1$, valeur déjà exclue (elle donne une infinité de solutions). Pour $m>1$ ou $m<-1$, $k>0$ et il y a deux solutions ; pour $-1<m<1$, $k<0$ et il n'y en a aucune. Aucune des neuf valeurs proposées ne donne exactement une solution.

> **Conclusion.** Le nombre de valeurs convenables est $\boxed{0}$.`,
    r`**Étape 1 — Préparer la discussion.**
Le coefficient est $m^2-1=(m-1)(m+1)$ et le second membre est $(m-1)(m+2)$. Séparons $m=1$, $m=-1$ et le cas général.

**Étape 2 — Étudier les cas particuliers.**
Pour $m=1$ : $0 \cdot x=0$, donc $S=\mathbb{R}$ : A est vraie. Pour $m=-1$ : $0 \cdot x=(-2) \times 1=-2$, donc $S=\emptyset$ : B est vraie.

**Étape 3 — Traiter le cas général et la proposition D.**
Si $m \neq 1$ et $m \neq -1$, alors $(m-1)(m+1) \neq 0$ et $x=\dfrac{(m-1)(m+2)}{(m-1)(m+1)}=\dfrac{m+2}{m+1}$ : C est vraie. Pour $m=0$, cette formule donne $x=2$ et non $-2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $m=1$, l'ensemble des solutions est $\mathbb{R}$. », la proposition B : « Pour $m=-1$, l'ensemble des solutions est $\emptyset$. » et la proposition C : « Pour $m \neq 1$ et $m \neq -1$, l'unique solution est $x=\frac{m+2}{m+1}$. ».`,
    r`**Étape 1 — Isoler le cas $m=1$.**
On factorise : $(m-1)x^2=(m-1)(m+1)$. Si $m=1$, l'équation devient $0 \cdot x^2=0$, vraie pour tout réel $x$ : $S=\mathbb{R}$. La proposition A, qui annonce $S=\emptyset$, est donc fausse.

**Étape 2 — Diviser par $m-1$ lorsque $m \neq 1$.**
On obtient $x^2=m+1$. Alors :
- si $m<-1$, $m+1<0$ et $S=\emptyset$ ;
- si $m=-1$, $x^2=0$ et $S=\{0\}$ ;
- si $m>-1$ et $m \neq 1$, $m+1>0$ et $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$.

**Étape 3 — Comparer avec les propositions.**
B et C se trompent sur le cas $m=-1$ (ils annoncent respectivement $\mathbb{R}$ et $\emptyset$). A se trompe sur $m=1$. Seule D donne tous les cas corrects.

> **Conclusion.** La bonne réponse est la proposition D : « Si $m=1$, $S=\mathbb{R}$ ; si $m=-1$, $S=\{0\}$ ; si $m>-1$ et $m \neq 1$, $S=\{-\sqrt{m+1}\,;\,\sqrt{m+1}\}$ ; si $m<-1$, $S=\emptyset$. »`,
  ],
  "1re-logique-p2-s2": [
    r`**Étape 1 — Distinguer énoncé ouvert et proposition.**
L'énoncé « $x^2 \geq x$ » contient une lettre $x$ non fixée : sa valeur de vérité dépend de $x$. Par exemple, $2^2 \geq 2$ est vrai, tandis que $0{,}5^2 \geq 0{,}5$ est faux.
**Étape 2 — Ce qui en fait une proposition.**
Il devient une proposition après fixation de $x$ (par exemple $x = 3$), ajout d'un quantificateur (« pour tout réel $x$ », « il existe un réel $x$ ») ou introduction par « soit $x$ un réel ».
**Étape 3 — Écarter les autres propositions.**
A et B sont fausses car la vérité dépend de $x$ : l'énoncé n'est ni toujours vrai ni toujours faux. D est fausse car $x$ peut être n'importe quel réel, entier ou non.

> **Conclusion.** La bonne réponse est la proposition C : « un énoncé ouvert, qui dépend de la valeur de $x$ ».`,
    r`**Étape 1 — Identifier la lettre libre.**
La lettre $n$ n'est pas fixée au départ : l'énoncé parle de tous les entiers qui vérifient l'hypothèse « $n$ est impair », et non d'un entier particulier.
**Étape 2 — Traduire avec un quantificateur.**
L'énoncé complet est : pour tout entier $n$, si $n$ est impair, alors $n^2$ est impair. L'hypothèse « $n$ est impair » ne restreint pas le quantificateur : elle conditionne seulement l'affirmation.
**Étape 3 — Vérifier que « il existe » ne convient pas.**
Avec « il existe un entier $n$ », il suffirait d'un seul exemple, comme $n = 3$ avec $3^2 = 9$ impair, alors que l'énoncé veut affirmer le résultat pour $3$, $5$, $7$, etc. Le quantificateur sous-entendu est donc « pour tout entier $n$ ».

> **Conclusion.** La réponse est « tout » (sous-entendu : pour tout entier $n$).`,
    r`**Étape 1 — Étudier le signe de $x^2 + 1$.**
Pour tout réel $x$, on a $x^2 \geq 0$, donc en ajoutant $1$ : $x^2 + 1 \geq 1 > 0$.
**Étape 2 — Conclure sur l'équation.**
Ainsi $x^2 + 1$ n'est jamais égal à $0$ : l'équation $x^2 + 1 = 0$ n'admet aucune solution réelle.
**Étape 3 — Faire le lien avec l'énoncé quantifié.**
L'énoncé « il existe un réel $x$ tel que $x^2 + 1 = 0$ » affirme précisément que cette équation possède au moins une solution : il est donc faux. Le nombre de solutions réelles est nul.

> **Conclusion.** L'équation $x^2 + 1 = 0$ possède $\boxed{0}$ solution réelle.`,
    r`**Étape 1 — Repérer la lettre non fixée.**
L'énoncé « si $x = 3$, alors $x^2 = 9$ » contient une lettre $x$ libre. Pour en faire une proposition, on sous-entend « pour tout réel $x$ » placé devant toute l'implication.
**Étape 2 — Traduire l'implication.**
La lecture correcte est donc : pour tout réel $x$, si $x = 3$, alors $x^2 = 9$. Pour chaque réel $x$, on suppose $x = 3$ et on en déduit $x^2 = 3^2 = 9$.
**Étape 3 — Écarter les autres propositions.**
A affaiblit l'énoncé en une simple existence. C remplace l'implication par une affirmation simultanée, fausse pour $x \neq 3$. D inverse hypothèse et conclusion : elle est fausse car $x = -3$ vérifie $x^2 = 9$ sans vérifier $x = 3$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, si $x = 3$, alors $x^2 = 9$. »`,
    r`**Étape 1 — Lire la quantification.**
L'énoncé signifie : pour tout réel $x$, si $x^2 = 4$, alors $x = 2$. Pour le réfuter, il suffit de trouver un réel $x$ qui vérifie $x^2 = 4$ sans vérifier $x = 2$.
**Étape 2 — Résoudre l'équation $x^2 = 4$.**
On a $x^2 - 4 = (x - 2)(x + 2) = 0$, donc $x = 2$ ou $x = -2$. Le réel $x = -2$ vérifie $(-2)^2 = 4$, mais $-2 \neq 2$.
**Étape 3 — Écarter les autres propositions.**
A ne donne qu'un exemple favorable, insuffisant pour un « pour tout ». B est faux : $-2$ est négatif et vérifie pourtant $x^2 = 4$. D est faux car $2^2 = 4$.

> **Conclusion.** La bonne réponse est la proposition C : « faux, car $x = -2$ vérifie $x^2 = 4$ sans vérifier $x = 2$ ».`,
    r`**Étape 1 — Examiner A et B.**
A est vrai : si $x = -3$, alors $x^2 = (-3)^2 = 9$. B est faux : $x = -3$ donne $x^2 = 9$ mais $x \neq 3$.
**Étape 2 — Transformer l'expression de C et D.**
On remarque que
$$x^2 + 2x + 2 = (x + 1)^2 + 1.$$
Or $(x + 1)^2 \geq 0$ pour tout réel $x$, donc $x^2 + 2x + 2 \geq 1 > 0$.
**Étape 3 — Conclure sur C et D.**
C est donc vrai pour tout réel $x$. L'équation $x^2 + 2x + 2 = 0$ n'a aucune solution réelle, donc D est faux. Les énoncés vrais sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, si $x = -3$, alors $x^2 = 9$. » et la proposition C : « Pour tout réel $x$, $x^2 + 2x + 2 > 0$. »`,
    r`**Étape 1 — Traduire l'énoncé.**
On cherche un entier naturel $n$ qui soit à la fois pair et premier, c'est-à-dire divisible par $2$ et possédant exactement deux diviseurs : $1$ et lui-même.
**Étape 2 — Tester les nombres pairs.**
Le nombre $0$ est pair mais n'est pas premier. Le nombre $2$ est pair et ses seuls diviseurs sont $1$ et $2$, donc $2$ est premier. Pour $n = 2k$ avec $k \geq 2$, $n$ possède au moins trois diviseurs distincts $1$, $2$ et $n$, donc n'est pas premier.
**Étape 3 — Conclure.**
Le seul entier naturel pair et premier est $2$. L'énoncé « il existe un entier naturel $n$ tel que $n$ soit pair et premier » est donc vrai, avec $n = 2$.

> **Conclusion.** L'entier naturel cherché est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler ce qu'est un contre-exemple.**
Un contre-exemple de « pour tout réel $x$, $x^2 \geq 4$ » est un réel $x$ pour lequel l'inégalité $x^2 \geq 4$ est fausse, c'est-à-dire tel que $x^2 < 4$.
**Étape 2 — Tester $x = -2$.**
On calcule $(-2)^2 = 4$. Or $4 \geq 4$ est vrai : l'inégalité $x^2 \geq 4$ est donc vérifiée pour $x = -2$.
**Étape 3 — Conclure.**
Le nombre $-2$ ne rend pas l'inégalité fausse : ce n'est pas un contre-exemple. Un véritable contre-exemple serait par exemple $x = 0$ ou $x = 1$, pour lesquels $x^2 < 4$.

> **Conclusion.** La réponse est « non » : $-2$ ne réfute pas l'énoncé.`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'énoncé est universel : pour le réfuter, il faut un réel $x$ tel que $x^2 > 4$ et $x \leq 2$. Les nombres négatifs sont de bons candidats, car la racine carrée n'est pas définie sur les réels négatifs.
**Étape 2 — Tester $x = -3$.**
On a $(-3)^2 = 9 > 4$, donc l'hypothèse est vérifiée. En revanche, $-3 \leq 2$, donc la conclusion $x > 2$ est fausse. L'énoncé est faux.
**Étape 3 — Écarter les autres propositions.**
A est faux : la racine carrée n'est pas définie pour $x < 0$ et ne conserve pas les inégalités sans condition de signe. C est faux : pour $x = 3$, on a bien $3 > 2$. D est faux : le réel $-3$, dont le carré vaut $9 > 4$, ne dépasse pas $2$.

> **Conclusion.** La bonne réponse est la proposition B : « Il est faux, car $x = -3$ vérifie $x^2 > 4$ mais pas $x > 2$. »`,
    r`**Étape 1 — Identifier les contre-exemples.**
Un entier $n$ compris entre $1$ et $20$ réfute l'énoncé s'il est pair sans être divisible par $4$, c'est-à-dire s'il est de la forme $n = 4k + 2$.
**Étape 2 — Lister ces entiers.**
On obtient $n = 2$, $6$, $10$, $14$, $18$ : on part de $2 = 4 \times 0 + 2$ et on ajoute $4$ à chaque fois sans dépasser $20$.
**Étape 3 — Vérifier le compte.**
Les nombres pairs de $1$ à $20$ sont au nombre de $10$ ; ceux qui sont divisibles par $4$ sont $4$, $8$, $12$, $16$, $20$, soit $5$ nombres. Par différence, $10 - 5 = 5$ entiers sont pairs sans être multiples de $4$. Il y a donc bien $5$ contre-exemples.

> **Conclusion.** Il y a $\boxed{5}$ entiers compris entre $1$ et $20$ qui réfutent l'énoncé.`,
    r`**Étape 1 — Étudier $x^2 + x + 1$.**
Pour tout réel $x$, $x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} \geq \frac{3}{4} > 0$ : A est vrai. L'équation $x^2 + x + 1 = 0$ n'a donc aucune solution réelle : B est faux.
**Étape 2 — Examiner C.**
Si $x^2 = 3$, alors $(x - \sqrt{3})(x + \sqrt{3}) = 0$, donc $x = \sqrt{3}$ ou $x = -\sqrt{3}$ : C est vrai.
**Étape 3 — Examiner D.**
L'équation $x^2 = x$ équivaut à $x(x - 1) = 0$, donc $x = 0$ ou $x = 1$ : un tel réel existe, D est vrai. Les énoncés vrais sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $x^2 + x + 1 > 0$. », la proposition C : « Pour tout réel $x$, si $x^2 = 3$, alors $x = \sqrt{3}$ ou $x = -\sqrt{3}$. » et la proposition D : « Il existe un réel $x$ tel que $x^2 = x$. »`,
    r`**Étape 1 — Résoudre l'équation $x^2 = x$.**
Pour tout réel $x$, on a
$$x^2 = x \iff x^2 - x = 0 \iff x(x - 1) = 0.$$
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul.
**Étape 2 — Conclure sur les solutions.**
On obtient $x = 0$ ou $x = 1$. Ainsi, tout réel $x$ qui vérifie $x^2 = x$ vérifie nécessairement $x = 0$ ou $x = 1$.
**Étape 3 — Interpréter la quantification.**
L'implication est vraie pour chaque réel $x$, donc l'énoncé quantifié est vrai. Attention : l'énoncé ouvert « $x^2 = x$ » n'est pas une identité, car $x = \frac{1}{2}$ ne la vérifie pas ; c'est une équation dont les solutions sont $0$ et $1$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, si $x^2 = x$, alors $x = 0$ ou $x = 1$.`,
    r`**Étape 1 — Lire la quantification implicite.**
L'énoncé signifie : pour tous réels $a$ et $b$, si $a^2 = b^2$, alors $a = b$ ou $a = -b$.
**Étape 2 — Factoriser la différence.**
Pour tous réels $a$ et $b$, $a^2 - b^2 = (a - b)(a + b)$. Donc $a^2 = b^2$ équivaut à $(a - b)(a + b) = 0$, soit $a - b = 0$ ou $a + b = 0$, c'est-à-dire $a = b$ ou $a = -b$. L'énoncé est vrai.
**Étape 3 — Écarter les autres propositions.**
B est faux : avec $a = 2$ et $b = -2$, on a bien $a = -b$. C est faux : avec $a = 2$ et $b = 2$, on a $a = b$, ce qui vérifie la conclusion. D est faux : $a = 2$ et $b = 3$ ne vérifient ni $a = b$ ni $a = -b$.

> **Conclusion.** La bonne réponse est la proposition A : « Il est vrai, car $a^2 - b^2 = (a - b)(a + b) = 0$ donc $a = b$ ou $a = -b$. »`,
    r`**Étape 1 — Étudier A.**
L'énoncé sous-entend « pour tout entier $n$ ». Si $n = 2k + 1$ est impair, alors $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$. Comme $k(k + 1)$ est le produit de deux entiers consécutifs, il est pair, donc $n^2 - 1$ est divisible par $8$. A est vrai.
**Étape 2 — Réfuter B.**
Pour $x = -1$, on a $x^2 = 1 > -1 = x$ mais $-1 \leq 1$ : B est faux.
**Étape 3 — Examiner C et D.**
C équivaut à $x^2 - 2x + 2 = 0$, soit $(x - 1)^2 + 1 = 0$, impossible car $(x - 1)^2 + 1 \geq 1 > 0$ : C est faux. Enfin $x^2 + 4x + 5 = (x + 2)^2 + 1 \geq 1 > 0$ pour tout réel $x$ : D est vrai.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n$ est un entier impair, alors $n^2 - 1$ est divisible par $8$. » et la proposition D : « Pour tout réel $x$, $x^2 + 4x + 5 > 0$. »`,
    r`**Étape 1 — Traduire la condition.**
Le trinôme $x^2 + ax + 1$ a pour coefficient dominant $1 > 0$. Il est strictement positif pour tout réel $x$ si et seulement si l'équation $x^2 + ax + 1 = 0$ n'a aucune solution réelle, donc si son discriminant est strictement négatif.
**Étape 2 — Calculer le discriminant.**
$$\Delta = a^2 - 4 \times 1 \times 1 = a^2 - 4 = (a - 2)(a + 2).$$
On veut $\Delta < 0$, ce qui équivaut à $-2 < a < 2$.
**Étape 3 — Chercher le plus grand entier naturel.**
Les entiers naturels solutions sont $a = 0$ et $a = 1$. Pour $a = 2$, le trinôme vaut $(x + 1)^2$, qui s'annule en $x = -1$ : $a = 2$ est exclu. Le plus grand entier naturel convenant est donc $1$.

> **Conclusion.** Le plus grand entier naturel $a$ tel que $x^2 + ax + 1 > 0$ pour tout réel $x$ est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser une identité remarquable.**
Pour tout réel $x \neq 0$,
$$\left(x + \frac{1}{x}\right)^2 = x^2 + 2 \times x \times \frac{1}{x} + \left(\frac{1}{x}\right)^2.$$
**Étape 2 — Simplifier le terme croisé.**
Comme $x \neq 0$, on a $x \times \frac{1}{x} = 1$, donc $2 \times x \times \frac{1}{x} = 2$. Ainsi
$$\left(x + \frac{1}{x}\right)^2 = x^2 + 2 + \frac{1}{x^2}.$$
**Étape 3 — Vérifier la valeur annoncée.**
L'énoncé suppose $x + \frac{1}{x} = 3$, donc $\left(x + \frac{1}{x}\right)^2 = 9$. En remplaçant : $x^2 + 2 + \frac{1}{x^2} = 9$, d'où $x^2 + \frac{1}{x^2} = 7$, ce qui confirme le résultat.

> **Conclusion.** L'expression développée et réduite est $\boxed{x^2+2+1/x^2}$.`,
    r`**Étape 1 — Étudier $P$.**
Soit $x$ un réel quelconque. On peut choisir $y = x^2 + 1$. Alors $y - x^2 = 1 > 0$, donc $y > x^2$. Ce $y$ dépend de $x$, ce qui est autorisé puisque « il existe $y$ » vient après « pour tout $x$ ». Ainsi $P$ est vrai.
**Étape 2 — Étudier $Q$.**
Si un tel réel $y$ existait, il vérifierait $y > x^2$ pour tout réel $x$. Mais les carrés ne sont pas majorés : il existe un entier $n$ tel que $n^2 \geq y$, d'où $y > n^2 \geq y$, contradiction. Donc $Q$ est faux.
**Étape 3 — Interpréter.**
L'ordre des quantificateurs change tout : dans $P$, $y$ peut dépendre de $x$ ; dans $Q$, un même $y$ devrait dépasser tous les carrés.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ est vrai et $Q$ est faux. »`,
    r`**Étape 1 — Traduire $P(a)$.**
Le trinôme $x^2 + ax + a + 3$ a pour coefficient dominant $1 > 0$. Il est strictement positif pour tout réel $x$ si et seulement si son discriminant est strictement négatif.
**Étape 2 — Calculer le discriminant.**
$$\Delta(a) = a^2 - 4(a + 3) = a^2 - 4a - 12 = (a - 6)(a + 2).$$
Le produit $(a - 6)(a + 2)$ est strictement négatif entre ses racines $-2$ et $6$. Donc $P(a)$ est vrai si et seulement si $-2 < a < 6$ : C est vraie.
**Étape 3 — Tester les cas particuliers.**
Pour $a = 0$ : $x^2 + 3 > 0$, donc $P(0)$ est vrai : A est vraie. Pour $a = -2$ : $(x - 1)^2$ s'annule en $x = 1$, donc $P(-2)$ est faux. Pour $a = 6$ : $(x + 3)^2$ s'annule en $x = -3$, donc $P(6)$ est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(0)$ est vrai. » et la proposition C : « $P(a)$ est vrai si et seulement si $-2 < a < 6$. »`,
    r`**Étape 1 — Condition sur le discriminant.**
Le trinôme $2x^2 + ax + 2$ a pour coefficient dominant $2 > 0$. Il est strictement positif pour tout réel $x$ si et seulement si l'équation $2x^2 + ax + 2 = 0$ n'a aucune solution réelle, donc si son discriminant est strictement négatif.
**Étape 2 — Calculer et résoudre.**
$$\Delta = a^2 - 4 \times 2 \times 2 = a^2 - 16 = (a - 4)(a + 4).$$
On veut $\Delta < 0$, ce qui équivaut à $-4 < a < 4$.
**Étape 3 — Compter les entiers relatifs.**
Les entiers strictement compris entre $-4$ et $4$ sont $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, soit $7$ entiers. Les valeurs $a = -4$ et $a = 4$ sont exclues : le trinôme vaut alors $2(x - 1)^2$ ou $2(x + 1)^2$, qui s'annulent en un réel.

> **Conclusion.** Il existe $\boxed{7}$ entiers relatifs $a$ tels que $2x^2 + ax + 2 > 0$ pour tout réel $x$.`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
Pour tout réel $x$,
$$f(x) = x^2 - 4x + 5 = (x - 2)^2 - 4 + 5 = (x - 2)^2 + 1.$$
**Étape 2 — En déduire le minimum.**
Comme $(x - 2)^2 \geq 0$ pour tout réel $x$, on a $f(x) \geq 1$ pour tout réel $x$. De plus, $f(2) = 0 + 1 = 1$ : la valeur $1$ est atteinte pour $x = 2$. La proposition B est donc vraie.
**Étape 3 — Écarter les autres propositions.**
A est fausse : $f(x) < 1$ donnerait $(x - 2)^2 < 0$, impossible. C est fausse : $f(x) = 0$ donnerait $(x - 2)^2 = -1$, impossible. D est fausse : l'inégalité $f(x) > 1$ est stricte alors que $f(2) = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, $f(x) \geq 1$, et l'égalité $f(x) = 1$ est atteinte pour $x = 2$. »`,
  ],
  "1re-logique-p2-s3": [
    r`**Étape 1 — Chercher les valeurs interdites.**
La fonction $h$ est un quotient : elle est définie pour toutes les valeurs de $x$ telles que le dénominateur $x - 2$ soit non nul, c'est-à-dire $x \neq 2$. Le numérateur $x^2 - 4$ peut s'annuler en $2$ ou en $-2$ sans interdire quoi que ce soit.

**Étape 2 — Écarter les autres propositions.**
On obtient $D_h = \mathbb{R} \setminus \{2\}$, ce qui correspond à la proposition B. La proposition A oublie la valeur interdite en simplifiant trop vite en $x + 2$ ; la proposition C exclut $-2$ à tort ; la proposition D exclut aussi $-2$, qui donne pourtant $h(-2) = 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{2\}$ ».`,
    r`**Étape 1 — Développer la première expression.**
Pour tout réel $x$, on a $(x + 3)^2 = x^2 + 6x + 9$, donc
$$f(x) = (x + 3)^2 - 9 = x^2 + 6x + 9 - 9 = x^2 + 6x.$$

**Étape 2 — Comparer les deux fonctions.**
Les fonctions $f$ et $g$ sont toutes deux définies sur $\mathbb{R}$ : leurs ensembles de définition coïncident. De plus, pour tout $x \in \mathbb{R}$, $f(x) = x^2 + 6x = g(x)$. Les deux conditions de l'égalité des fonctions sont donc réunies.

> **Conclusion.** Les fonctions $f$ et $g$ sont égales sur $\mathbb{R}$ : la réponse est « oui ».`,
    r`**Étape 1 — Vérifier que $5$ appartient au domaine de définition.**
La fonction $h$ est définie pour $x - 3 \neq 0$, soit $x \neq 3$. Comme $5 \neq 3$, le nombre $5$ possède bien une image par $h$.

**Étape 2 — Calculer directement l'image.**
$$h(5) = \dfrac{5^2 - 9}{5 - 3} = \dfrac{25 - 9}{2} = \dfrac{16}{2} = 8.$$

**Étape 3 — Contrôler par simplification.**
Pour $x \neq 3$, on a $x^2 - 9 = (x - 3)(x + 3)$, donc $h(x) = x + 3$. Ainsi $h(5) = 5 + 3 = 8$, ce qui confirme le calcul.

> **Conclusion.** L'image de $5$ par $h$ est $\boxed{8}$.`,
    r`**Étape 1 — Étudier chaque quotient.**
Pour A, $x^2 + 1 \geq 1 > 0$ pour tout réel $x$ : le dénominateur ne s'annule jamais, donc A est définie sur $\mathbb{R}$. Pour B, $x - 1 = 0$ donne $x = 1$ : B n'est pas définie en $1$. Pour C, le dénominateur $x$ s'annule en $0$ : C n'est pas définie en $0$.

**Étape 2 — Reconnaître une fonction polynôme.**
Pour D, l'expression $5x^3 - 2x + 1$ est un polynôme : elle se calcule pour tout réel $x$, donc D est définie sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Seules les propositions A et D sont définies sur $\mathbb{R}$ tout entier.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto \dfrac{2x + 1}{x^2 + 1}$ » et la proposition D : « $x \mapsto 5x^3 - 2x + 1$ ».`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
Le quotient $\dfrac{x^2 - 1}{x - 1}$ est défini si et seulement si $x - 1 \neq 0$, donc sur $D_f = \mathbb{R} \setminus \{1\}$.

**Étape 2 — Simplifier sur ce domaine.**
Pour tout $x \neq 1$, $x^2 - 1 = (x - 1)(x + 1)$, donc $f(x) = x + 1$. Ainsi $f$ coïncide avec la fonction $x \mapsto x + 1$ sur $\mathbb{R} \setminus \{1\}$.

**Étape 3 — Éliminer les autres propositions.**
A a la bonne formule mais est définie sur $\mathbb{R}$ : le domaine diffère. B a un domaine correct mais la formule $x - 1$ est fausse. D exclut aussi $-1$, où $f$ est pourtant définie : $f(-1) = 0$. Seule C a le même domaine et la même formule que $f$.

> **Conclusion.** La bonne réponse est la proposition C : « $x \mapsto x + 1$, définie sur $\mathbb{R} \setminus \{1\}$ ».`,
    r`**Étape 1 — Poser la condition de validité.**
L'équation n'a de sens que si $x - 2 \neq 0$, c'est-à-dire $x \neq 2$. On résout donc dans $\mathbb{R} \setminus \{2\}$.

**Étape 2 — Simplifier puis résoudre.**
Pour $x \neq 2$, on a $x^2 - 4 = (x - 2)(x + 2)$, donc
$$\dfrac{x^2 - 4}{x - 2} = x + 2.$$
L'équation équivaut à $x + 2 = 5$, d'où $x = 3$.

**Étape 3 — Vérifier.**
Comme $3 \neq 2$, la valeur $3$ est bien acceptée. En remplaçant : $\dfrac{9 - 4}{3 - 2} = \dfrac{5}{1} = 5$.

> **Conclusion.** L'équation admet pour unique solution $\boxed{3}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
Le quotient $\dfrac{x^2 - 9}{x + 3}$ est défini si et seulement si $x + 3 \neq 0$, soit $x \neq -3$. Donc $D_f = \mathbb{R} \setminus \{-3\}$ : A est vraie et D est fausse.

**Étape 2 — Simplifier sur le domaine.**
Pour tout $x \neq -3$, $x^2 - 9 = (x - 3)(x + 3)$, donc $f(x) = x - 3 = g(x)$. C est vraie.

**Étape 3 — Comparer les fonctions.**
La fonction $g$ est définie sur $\mathbb{R}$ tout entier, alors que $f$ n'est pas définie en $-3$. Les deux ensembles de définition diffèrent : $f$ et $g$ ne sont pas égales, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble de définition de $f$ est $\mathbb{R} \setminus \{-3\}$. » et la proposition C : « Pour tout réel $x \neq -3$, on a $f(x) = g(x)$. ».`,
    r`**Étape 1 — Déterminer le domaine de validité.**
Le quotient $\dfrac{x - 2}{x - 2}$ n'existe que si $x - 2 \neq 0$, c'est-à-dire $x \neq 2$. L'équation est donc définie sur $\mathbb{R} \setminus \{2\}$ et non sur $\mathbb{R}$.

**Étape 2 — Résoudre sur ce domaine.**
Pour tout $x \neq 2$, le quotient vaut $1$ : l'équation $\dfrac{x - 2}{x - 2} = 1$ est vérifiée par tout réel $x \neq 2$. Son ensemble de solutions est donc $\mathbb{R} \setminus \{2\}$.

**Étape 3 — Conclure.**
Comme $x = 2$ est une valeur interdite, l'ensemble des solutions n'est pas $\mathbb{R}$ : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Déterminer le domaine de validité.**
L'équation n'a de sens que si $x - 2 \neq 0$, donc $x \neq 2$. On travaille sur $\mathbb{R} \setminus \{2\}$.

**Étape 2 — Simplifier et résoudre.**
Pour $x \neq 2$, $x^2 - 4 = (x - 2)(x + 2)$, d'où $\dfrac{x^2 - 4}{x - 2} = x + 2$. L'équation devient $x + 2 = x + 1$, soit $2 = 1$ : c'est impossible. Il n'y a aucune solution.

**Étape 3 — Expliquer la proposition A.**
En multipliant par $x - 2$ sans précaution, on obtient $x^2 - 4 = (x + 1)(x - 2)$, soit $x^2 - 4 = x^2 - x - 2$, donc $x = 2$. Mais $2$ est la valeur interdite : c'est une solution parasite. B et C contiennent des valeurs qui ne vérifient pas l'équation.

> **Conclusion.** La bonne réponse est la proposition D : « $\varnothing$ ».`,
    r`**Étape 1 — Condition de validité.**
Le quotient existe si $x - 3 \neq 0$, soit $x \neq 3$. L'équation est résolue dans $\mathbb{R} \setminus \{3\}$.

**Étape 2 — Simplifier.**
Pour $x \neq 3$, $x^2 - 9 = (x - 3)(x + 3)$, donc $\dfrac{x^2 - 9}{x - 3} = x + 3$. L'équation équivaut à $x + 3 = 2x - 3$.

**Étape 3 — Résoudre et vérifier.**
On isole $x$ : $3 + 3 = 2x - x$, soit $x = 6$. Comme $6 \neq 3$, la solution est acceptée. Vérification : $\dfrac{36 - 9}{6 - 3} = \dfrac{27}{3} = 9$ et $2 \times 6 - 3 = 9$.

> **Conclusion.** L'équation admet pour unique solution $\boxed{6}$.`,
    r`**Étape 1 — Tester les deux premières égalités.**
Pour A, on développe : $(x - 2)^2 = x^2 - 4x + 4$, l'égalité est vraie pour tout réel $x$ : c'est une identité. Pour B, $(x + 1)^2 = x^2 + 2x + 1$, qui n'est pas égal à $x^2 + 1$ pour tout $x$ : l'égalité n'est vraie qu'en $x = 0$, c'est une équation.

**Étape 2 — Tester les deux dernières égalités.**
Pour C, on reconnaît l'identité $(a - b)(a + b) = a^2 - b^2$ avec $a = x$ et $b = 3$ : $(x - 3)(x + 3) = x^2 - 9$ est vraie pour tout réel $x$. Pour D, le quotient $\dfrac{x^2}{x}$ n'est pas défini en $x = 0$, donc l'égalité n'est pas valable pour tout réel $x$.

**Étape 3 — Conclure.**
Seules A et C sont des identités sur $\mathbb{R}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x - 2)^2 = x^2 - 4x + 4$ » et la proposition C : « $(x - 3)(x + 3) = x^2 - 9$ ».`,
    r`**Étape 1 — Reconnaître une différence de cubes.**
On sait que $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Avec $a = x$ et $b = 2$, on obtient
$$x^3 - 8 = (x - 2)(x^2 + 2x + 4).$$

**Étape 2 — Simplifier sur le domaine de définition.**
La fonction $f$ est définie pour $x \neq 2$, donc $x - 2 \neq 0$ et l'on peut diviser :
$$f(x) = \dfrac{(x - 2)(x^2 + 2x + 4)}{x - 2} = x^2 + 2x + 4.$$

**Étape 3 — Préciser la validité.**
Cette expression simplifiée est égale à $f(x)$ pour tout $x \neq 2$ seulement : la valeur $x = 2$ reste interdite, même si $x^2 + 2x + 4$ y est bien défini. Le domaine est inchangé par la simplification.

> **Conclusion.** Pour tout $x \neq 2$, $f(x) = \boxed{x^2 + 2x + 4}$.`,
    r`**Étape 1 — Déterminer le domaine et le numérateur.**
Le quotient n'existe que si $x \neq m$. Le numérateur se factorise : $x^2 - 1 = (x - 1)(x + 1)$, donc ses racines sont $x = 1$ et $x = -1$.

**Étape 2 — Tenir compte de la valeur interdite.**
L'équation équivaut à $x \in \{1\,;\,-1\}$ et $x \neq m$. Si $m \notin \{1\,;\,-1\}$, les deux racines conviennent : il y a deux solutions. Si $m = 1$, la racine $1$ est exclue et il reste l'unique solution $x = -1$. Si $m = -1$, la racine $-1$ est exclue et il reste l'unique solution $x = 1$.

**Étape 3 — Conclure.**
Il y a exactement une solution si et seulement si $m = 1$ ou $m = -1$ : c'est la proposition C. A et B n'en donnent qu'une partie, D est faux car $m = 1$ et $m = -1$ conviennent.

> **Conclusion.** La bonne réponse est la proposition C : « $m = 1$ ou $m = -1$ ».`,
    r`**Étape 1 — Domaine de validité.**
Le quotient n'est défini que pour $x - 2 \neq 0$, donc $x \neq 2$. On résout dans $\mathbb{R} \setminus \{2\}$.

**Étape 2 — Factoriser le numérateur.**
On a $x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$. Pour $x \neq 2$, on peut diviser par $x - 2$ :
$$\dfrac{x^3 - 4x}{x - 2} = x(x + 2).$$
L'équation équivaut donc à $x(x + 2) = 0$ avec $x \neq 2$.

**Étape 3 — Résoudre et sommer.**
Les solutions sont $x = 0$ et $x = -2$ ; aucune n'est égale à $2$, elles sont donc toutes acceptées. Leur somme vaut $0 + (-2) = -2$.

> **Conclusion.** La somme des solutions est $\boxed{-2}$.`,
    r`**Étape 1 — Traiter le cas général $m \neq 0$.**
Pour $x \neq m$, on a $x^2 - m^2 = (x - m)(x + m)$, donc l'équation devient $x = -m$. Si $m \neq 0$, alors $-m \neq m$ : la solution n'est pas interdite, A est vraie et D est fausse.

**Étape 2 — Traiter le cas $m = 0$.**
Si $m = 0$, l'équation s'écrit $\dfrac{x^2}{x} = 0$ pour $x \neq 0$, soit $x = 0$ : c'est impossible, il n'y a aucune solution. B est vraie.

**Étape 3 — Vérifier C.**
Pour $m = 1$, la formule $x = -m$ donne $x = -1$, qui est bien différent de $1$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $m \neq 0$, l'équation équivaut à $x = -m$ avec $x \neq m$. », la proposition B : « Pour $m = 0$, l'équation n'admet aucune solution dans $\mathbb{R}$. » et la proposition C : « Pour $m = 1$, l'équation a pour unique solution $x = -1$. ».`,
    r`**Étape 1 — Déterminer le domaine de validité.**
Le quotient existe si $x^2 - 1 \neq 0$, c'est-à-dire $x \neq 1$ et $x \neq -1$. L'équation est résolue dans $\mathbb{R} \setminus \{-1\,;\,1\}$.

**Étape 2 — Factoriser et simplifier.**
En posant $X = x^2$, le numérateur devient $X^2 - 5X + 4 = (X - 1)(X - 4)$. Donc
$$x^4 - 5x^2 + 4 = (x^2 - 1)(x^2 - 4).$$
Pour $x \neq \pm 1$, on divise par $x^2 - 1$ : l'équation équivaut à $x^2 - 4 = 0$, soit $x = 2$ ou $x = -2$.

**Étape 3 — Calculer la somme demandée.**
Les solutions $2$ et $-2$ sont bien différentes de $1$ et $-1$. La somme de leurs carrés vaut $2^2 + (-2)^2 = 4 + 4 = 8$. En oubliant la valeur interdite, on aurait ajouté $1^2 + (-1)^2 = 2$ et trouvé $10$, ce qui est faux.

> **Conclusion.** La somme des carrés des solutions est $\boxed{8}$.`,
    r`**Étape 1 — Développer le cube.**
On utilise $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ avec $a = x$ et $b = 2$ :
$$(x + 2)^3 = x^3 + 6x^2 + 12x + 8.$$

**Étape 2 — Simplifier le numérateur.**
En retranchant $8$, on obtient $(x + 2)^3 - 8 = x^3 + 6x^2 + 12x = x(x^2 + 6x + 12)$.

**Étape 3 — Diviser par $x$.**
Pour tout $x \neq 0$, on peut diviser par $x$ :
$$f(x) = \dfrac{x(x^2 + 6x + 12)}{x} = x^2 + 6x + 12.$$
La valeur $x = 0$ reste exclue du domaine : la simplification ne l'ajoute pas.

> **Conclusion.** Pour tout $x \neq 0$, $f(x) = \boxed{x^2 + 6x + 12}$.`,
    r`**Étape 1 — Étudier le numérateur.**
On reconnaît un début de carré : $x^2 - 2mx + m^2 = (x - m)^2$. Le numérateur s'écrit donc
$$(x - m)^2 - 1 = (x - m - 1)(x - m + 1).$$
Ses racines sont $x = m + 1$ et $x = m - 1$.

**Étape 2 — Tenir compte de la valeur interdite.**
Le quotient n'est défini que pour $x \neq m$. Or $m + 1 \neq m$ et $m - 1 \neq m$, donc les deux racines sont acceptées pour tout réel $m$. L'équation admet toujours deux solutions : $m - 1$ et $m + 1$.

**Étape 3 — Calculer le produit.**
$$(m - 1)(m + 1) = m^2 - 1.$$
C'est la proposition A. Les propositions B, C et D sont fausses : le produit n'est ni $m^2 + 1$, ni $(m - 1)^2$, ni $m^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $m^2 - 1$ ».`,
    r`**Étape 1 — Factoriser $x^4 - 1$.**
On a $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$. Pour $x \neq 1$ et $x \neq -1$, on peut donc simplifier chaque quotient :
$$\dfrac{x^4 - 1}{x - 1} = (x + 1)(x^2 + 1), \qquad \dfrac{x^4 - 1}{x + 1} = (x - 1)(x^2 + 1).$$

**Étape 2 — Calculer la différence.**
En mettant $(x^2 + 1)$ en facteur :
$$f(x) = (x^2 + 1)((x + 1) - (x - 1)) = (x^2 + 1) \times 2 = 2x^2 + 2.$$

**Étape 3 — Vérifier le domaine.**
Les valeurs $x = 1$ et $x = -1$ annulent les dénominateurs : elles restent interdites. L'égalité $f(x) = 2x^2 + 2$ n'est valable que sur $\mathbb{R} \setminus \{-1\,;\,1\}$.

> **Conclusion.** Pour tout $x \notin \{-1\,;\,1\}$, $f(x) = \boxed{2x^2 + 2}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $x = 2$ est racine du numérateur : $4 - 2(m + 2) + 2m = 4 - 2m - 4 + 2m = 0$. Ainsi
$$x^2 - (m + 2)x + 2m = (x - 2)(x - m).$$

**Étape 2 — Résoudre selon les valeurs de $m$.**
Le quotient n'est défini que pour $x \neq 2$. Pour $x \neq 2$, l'équation $(E_m)$ équivaut donc à $x - m = 0$, soit $x = m$. Cette valeur est acceptée si et seulement si $m \neq 2$.

**Étape 3 — Conclure.**
Si $m \neq 2$, l'équation admet l'unique solution $x = m$. Si $m = 2$, elle s'écrit $\dfrac{(x - 2)^2}{x - 2} = 0$, soit $x - 2 = 0$ pour $x \neq 2$ : la seule valeur candidate $x = 2$ est interdite, donc il n'y a aucune solution. La seule valeur cherchée est donc $m = 2$.

> **Conclusion.** La valeur cherchée est $m = \boxed{2}$.`,
  ],
  "1re-logique-p3-s0": [
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
L'implication est $P \Rightarrow Q$ avec $P$ : « $x \ge 3$ » et $Q$ : « $2x + 1 \ge 7$ ». Pour démontrer $P \Rightarrow Q$, on écrit « Supposons $P$ » puis on montre $Q$ ; on ne suppose jamais $Q$.

**Étape 2 — Éliminer les mauvaises ouvertures.**
A suppose $2x + 1 \ge 7$, c'est-à-dire la conclusion $Q$ : c'est interdit. C ne traite que le cas particulier $x = 3$, ce qui ne démontre rien pour les autres réels $x \ge 3$. D suppose $x \le 3$, qui n'est pas l'hypothèse $P$.

**Étape 3 — Vérifier la phrase retenue.**
En supposant $x \ge 3$, on obtient $2x \ge 6$, puis $2x + 1 \ge 7$ : la conclusion suit bien de l'hypothèse.

> **Conclusion.** La bonne réponse est la proposition B : « Supposons que $x \ge 3$. »`,
    r`**Étape 1 — Rappeler le rôle des énoncés.**
Une démonstration enchaîne des énoncés dont chacun est une hypothèse, une définition, un théorème déjà démontré, ou une conséquence logique des énoncés précédents.

**Étape 2 — Repérer le dernier énoncé.**
Le dernier énoncé de la chaîne est celui que l'on voulait établir : c'est la conclusion. Les énoncés qui préparent ce dernier pas sont des résultats intermédiaires.

**Étape 3 — Vérifier sur l'exemple du cours.**
Pour la somme de deux entiers impairs, on écrit $m + n = 2(k + l + 1)$ avec $k + l + 1 \in \mathbb{Z}$, puis on termine par « donc $m + n$ est pair » : cette dernière phrase est bien la conclusion.

> **Conclusion.** Le dernier énoncé d'une démonstration s'appelle la « conclusion ».`,
    r`**Étape 1 — Relire la définition d'une démonstration.**
Dans une démonstration, chaque énoncé est soit une hypothèse, soit une définition, soit un théorème déjà démontré, soit une conséquence logique des énoncés précédents.

**Étape 2 — Examiner chaque proposition.**
A est donnée par l'énoncé : elle n'a pas à être justifiée. B, une définition du cours, et C, un théorème déjà démontré, sont admis comme points de départ. D, une affirmation nouvelle sans statut antérieur, doit être justifiée par une référence précise ou par le calcul, comme l'identité $a^2 - b^2 = (a - b)(a + b)$.

**Étape 3 — Conclure.**
Seule la proposition D exige une justification.

> **Conclusion.** La bonne réponse est la proposition D : « Une affirmation nouvelle qui n'est ni une hypothèse ni un résultat antérieur. »`,
    r`**Étape 1 — Identifier le type de proposition.**
La proposition commence par « pour tout réel $x$ » : c'est un énoncé universel $\forall x \in \mathbb{R},\; P(x)$. Pour le démontrer, on commence par « Soit $x \in \mathbb{R}$ » : on fixe un réel quelconque, ni choisi parmi quelques valeurs, ni supposé vérifier la conclusion.

**Étape 2 — Trier les phrases proposées.**
A et B introduisent bien un réel $x$ arbitraire : elles conviennent. C choisit $x = 2$, ce qui ne démontre la propriété que pour ce seul réel. D suppose $(x + 1)^2 \ge 0$, c'est-à-dire la conclusion : le raisonnement est circulaire.

**Étape 3 — Poursuivre la démonstration.**
Pour ce réel quelconque, $(x + 1)^2 \ge 0$ car un carré est positif ou nul : $P(x)$ est établie.

> **Conclusion.** Réponses : la proposition A : « Soit $x$ un réel quelconque. » et la proposition B : « Fixons un réel $x$. »`,
    r`**Étape 1 — Rappeler la règle de l'équivalence.**
Pour démontrer $P \Leftrightarrow Q$, on procède par double implication : on démontre d'abord $P \Rightarrow Q$, puis $Q \Rightarrow P$. Les deux sens doivent être établis séparément.

**Étape 2 — Analyser les propositions.**
A répète l'implication déjà annoncée et ne prouve pas la réciproque. B est la contraposée de $Q \Rightarrow P$, ce n'est pas l'implication attendue. C énonce bien $Q \Rightarrow P$, la réciproque cherchée. D, $\neg Q \Rightarrow P$, mélange négation et réciproque.

**Étape 3 — Vérifier sur un exemple.**
Pour montrer $x^2 = 4 \Leftrightarrow \lvert x \rvert = 2$, on prouve $x^2 = 4 \Rightarrow \lvert x \rvert = 2$ puis $\lvert x \rvert = 2 \Rightarrow x^2 = 4$ : les deux sens sont nécessaires.

> **Conclusion.** La bonne réponse est la proposition C : « $Q \Rightarrow P$. »`,
    r`**Étape 1 — Écrire la définition d'un entier pair.**
$n$ est pair : il existe $k \in \mathbb{Z}$ tel que $n = 2k$. On part de cette hypothèse, et non de la conclusion.

**Étape 2 — Calculer $n^2$.**
En élevant $n = 2k$ au carré :
$$n^2 = (2k)^2 = 2^2 \times k^2 = 4k^2.$$

**Étape 3 — Mettre en évidence la parité.**
On peut écrire $4k^2 = 2 \times (2k^2)$. Or $2k^2$ est un entier, donc $n^2$ est le double d'un entier : $n^2$ est pair. L'expression $\boxed{4k^2}$ est l'expression réduite demandée.

> **Conclusion.** Pour $n = 2k$, on obtient $n^2 = \boxed{4k^2}$, ce qui montre que $n^2$ est pair.`,
    r`**Étape 1 — Rappeler la règle pour une implication.**
Pour démontrer une implication $P \Rightarrow Q$, on se place dans le cas où l'hypothèse $P$ est vraie et l'on démontre que $Q$ est vraie. La rédaction commence donc par « Supposons $P$ ».

**Étape 2 — Appliquer la règle sur un exemple.**
Pour démontrer que si $x \ge 3$ alors $2x + 1 \ge 7$, on écrit : « Supposons que $x \ge 3$. Alors $2x \ge 6$, donc $2x + 1 \ge 7$. » On n'écrit jamais « Supposons $2x + 1 \ge 7$ », qui supposerait la conclusion.

**Étape 3 — Nommer le mot attendu.**
Le mot qui introduit l'hypothèse $P$ est le verbe supposer conjugué à la première personne du pluriel de l'indicatif présent : « supposons ».

> **Conclusion.** Le mot attendu est « supposons ».`,
    r`**Étape 1 — Comprendre ce que demande une existence.**
Pour démontrer $\exists x \in \mathbb{R},\; P(x)$, on exhibe un réel $x_0$ et l'on vérifie que $P(x_0)$ est vraie. Il suffit donc de trouver une solution de l'équation $\dfrac{2x - 1}{3} = 4$.

**Étape 2 — Résoudre l'équation.**
En multipliant les deux membres par $3$ :
$$2x - 1 = 12.$$
Puis en ajoutant $1$ : $2x = 13$, et en divisant par $2$ : $x = \dfrac{13}{2} = 6.5$.

**Étape 3 — Vérifier que le réel exhibé convient.**
Pour $x_0 = 6.5$ : $\dfrac{2 \times 6.5 - 1}{3} = \dfrac{13 - 1}{3} = \dfrac{12}{3} = 4$. L'égalité est vraie, donc le réel $x_0 = 6.5$ convient.

> **Conclusion.** On peut exhiber le réel $x_0 = \boxed{6.5}$.`,
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
L'implication demandée est $x > 2 \Rightarrow x^2 > 4$ : l'hypothèse est $x > 2$, la conclusion $x^2 > 4$.

**Étape 2 — Repérer l'erreur.**
L'élève suppose $x^2 > 4$, la conclusion : c'est interdit. Il vise $x^2 > 4 \Rightarrow x > 2$, la réciproque, et non l'implication demandée. Une rédaction correcte part d'un réel $x > 2$ quelconque.

**Étape 3 — Rédiger correctement.**
Si $x > 2$, alors $x > 0$ et $x - 2 > 0$, donc $x(x - 2) > 0$, soit $x^2 > 2x > 4$, d'où $x^2 > 4$.

**Étape 4 — Écarter D.**
Supposer la conclusion ne démontre rien : D est fausse.

> **Conclusion.** Réponses : la proposition A : « On a supposé la conclusion $x^2 > 4$ au lieu de $x > 2$. », la proposition B : « Il fallait partir d'un réel $x > 2$ quelconque. » et la proposition C : « Le raisonnement vise la réciproque, pas l'implication demandée. »`,
    r`**Étape 1 — Repérer les rédactions fautives.**
A ne traite qu'un exemple ($m = 3$, $n = 5$) : cela ne démontre pas une propriété universelle. B invoque la propriété elle-même : c'est circulaire. D utilise $k$ et $l$ sans les avoir introduits.

**Étape 2 — Suivre la rédaction rigoureuse.**
C fixe deux entiers impairs quelconques $m$ et $n$, puis invoque la définition : il existe $k, l \in \mathbb{Z}$ tels que $m = 2k + 1$ et $n = 2l + 1$. On calcule :
$$m + n = 2k + 1 + 2l + 1 = 2(k + l + 1).$$
Comme $k + l + 1 \in \mathbb{Z}$, $m + n$ est le double d'un entier : il est pair.

**Étape 3 — Vérifier la conclusion.**
La conclusion « donc $m + n$ est pair » découle du calcul.

> **Conclusion.** La bonne réponse est la proposition C : « Soient $m$ et $n$ deux entiers impairs, écrits $m = 2k + 1$ et $n = 2l + 1$ avec $k, l \in \mathbb{Z}$. Alors $m + n = 2(k + l + 1)$ est pair. »`,
    r`**Étape 1 — Poser les trois entiers consécutifs.**
Si $n$ est le plus petit, les deux suivants sont $n + 1$ et $n + 2$. La somme vaut $S = n + (n + 1) + (n + 2)$.

**Étape 2 — Réduire l'expression.**
En regroupant les termes :
$$S = n + n + 1 + n + 2 = 3n + 3.$$
L'expression développée et réduite est donc $3n + 3$.

**Étape 3 — Mettre en évidence la divisibilité par 3.**
On factorise : $S = 3(n + 1)$. Comme $n + 1$ est un entier, $S$ est un multiple de $3$ : la somme de trois entiers consécutifs est divisible par $3$.

> **Conclusion.** L'expression développée et réduite de la somme est $\boxed{3n+3}$, ce qui montre que cette somme est divisible par $3$.`,
    r`**Étape 1 — Repérer le piège de la division par $x$.**
A et C simplifient par $x$ sans vérifier que $x \neq 0$ : on perd la solution $x = 0$. Or $0^2 = 3 \times 0$ est vrai. Ces chaînes ne sont donc pas des équivalences.

**Étape 2 — Suivre la chaîne correcte.**
B isole les termes à gauche : $x^2 = 3x \iff x^2 - 3x = 0$. On factorise : $x^2 - 3x = x(x - 3)$, donc $x(x - 3) = 0$. Un produit est nul si et seulement si l'un des facteurs est nul, d'où $x = 0$ ou $x = 3$.

**Étape 3 — Éliminer D.**
D aboutit à $x = 0$ ou $x = -3$ : or $x - 3 = 0$ donne $x = 3$, pas $x = -3$.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2 = 3x \iff x^2 - 3x = 0 \iff x(x - 3) = 0 \iff x = 0 \text{ ou } x = 3$ ».`,
    r`**Étape 1 — Respecter l'ordre des quantificateurs.**
La proposition est $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2 + 1$. On fixe d'abord un réel $x$ quelconque, puis on exhibe un réel $y$ qui peut dépendre de $x$.

**Étape 2 — Vérifier la rédaction A.**
Pour $x$ quelconque, posons $y = x^2 + 2$. Alors $y - (x^2 + 1) = 1 > 0$, donc $y > x^2 + 1$. Le réel exhibé dépend de $x$ : A est correcte.

**Étape 3 — Éliminer B, C et D.**
B ne traite que $x = 0$ : rien n'est prouvé pour les autres réels. C inverse les quantificateurs ; $x = \sqrt{y - 1}$ n'existe pas si $y < 1$ et donnerait $x^2 + 1 = y$, donc $y > y$, absurde. D suppose la proposition.

> **Conclusion.** La bonne réponse est la proposition A : « Soit $x$ un réel quelconque. Posons $y = x^2 + 2$. Alors $y - (x^2 + 1) = 1 > 0$, donc $y > x^2 + 1$ : un tel réel $y$ existe. »`,
    r`**Étape 1 — Éliminer l'équivalence fausse.**
A est fausse : pour $x = -4$, $x^2 = 16 \ge 9$ mais $x < 3$. Elle oublie les réels négatifs.

**Étape 2 — Vérifier les équivalences licites.**
B est vraie : retrancher $9$ ne change pas le sens de l'inégalité. C est vraie : $x^2 - 9 = (x - 3)(x + 3)$. D est vraie : $x^2 = \lvert x \rvert^2$ et, comme $\lvert x \rvert \ge 0$ et $3 \ge 0$, $x^2 \ge 9 \iff \lvert x \rvert^2 \ge 3^2 \iff \lvert x \rvert \ge 3$ par stricte croissance du carré sur $[0\,;\,+\infty[$.

**Étape 3 — Enchaîner les équivalences.**
On obtient : $x^2 \ge 9 \iff x^2 - 9 \ge 0 \iff (x - 3)(x + 3) \ge 0 \iff x \le -3$ ou $x \ge 3 \iff \lvert x \rvert \ge 3$.

> **Conclusion.** Réponses : la proposition B : « $x^2 \ge 9 \iff x^2 - 9 \ge 0$ », la proposition C : « $x^2 \ge 9 \iff (x - 3)(x + 3) \ge 0$ » et la proposition D : « $x^2 \ge 9 \iff \lvert x \rvert \ge 3$ ».`,
    r`**Étape 1 — Remplacer $n$ par $2k + 1$ dans la factorisation.**
On a $n - 1 = 2k$ et $n + 1 = 2k + 2 = 2(k + 1)$. Donc
$$n^2 - 1 = (n - 1)(n + 1) = 2k \times 2(k + 1) = 4k(k + 1).$$

**Étape 2 — Justifier la divisibilité par 8.**
Parmi les deux entiers consécutifs $k$ et $k + 1$, l'un est pair : leur produit $k(k + 1)$ s'écrit $2q$ avec $q \in \mathbb{Z}$. Alors $n^2 - 1 = 4 \times 2q = 8q$ est multiple de $8$.

**Étape 3 — Vérifier sur un exemple.**
Pour $k = 2$, $n = 5$ et $n^2 - 1 = 24 = 4 \times 2 \times 3 = 8 \times 3$ : la formule $4k(k + 1)$ donne bien $24$.

> **Conclusion.** On obtient $n^2 - 1 = \boxed{4k(k+1)}$, produit de deux facteurs qui met en évidence la divisibilité par $8$.`,
    r`**Étape 1 — Repérer la supposition initiale.**
L'élève suppose $(x + 1)^2 \ge 2x + 1$, ce qu'il veut démontrer : c'est circulaire (A justifiée).

**Étape 2 — Analyser la logique du calcul.**
Les implications sont exactes, mais partent de l'inégalité voulue pour aboutir à $x^2 \ge 0$, vrai. On a montré « inégalité $\Rightarrow x^2 \ge 0$ », pas l'inégalité (C justifiée).

**Étape 3 — Rédiger correctement, écarter D.**
On fixe un réel $x$ quelconque et on calcule $(x + 1)^2 - (2x + 1) = x^2 \ge 0$, d'où l'inégalité (B justifiée). Remplacer « Supposons » par « On sait que » ne justifie rien (D fausse).

> **Conclusion.** Réponses : la proposition A : « On a supposé la conclusion : c'est circulaire. », la proposition B : « Il fallait partir d'un $x$ quelconque et calculer la différence. » et la proposition C : « Les calculs prouvent seulement l'inégalité $\Rightarrow x^2 \ge 0$. »`,
    r`**Étape 1 — Comprendre l'ordre des quantificateurs.**
La proposition est $\forall a \in \mathbb{R},\; \exists x \in \mathbb{R},\; x^2 + ax + 1 > 0$. On fixe un réel $a$ quelconque, puis on exhibe un $x_0$ qui peut dépendre de $a$. Ici, on cherche même un $x_0$ valable pour tout $a$.

**Étape 2 — Trouver un réel qui convient.**
Pour $x_0 = 0$, l'expression vaut $0^2 + a \times 0 + 1 = 1 > 0$ pour tout réel $a$. Le réel $0$ convient donc pour toute valeur de $a$.

**Étape 3 — Vérifier que c'est le seul choix possible.**
Si $x_0 \neq 0$, l'expression $x_0^2 + a x_0 + 1$ est une fonction affine de $a$ de coefficient $x_0 \neq 0$ : pour $a$ très grand du signe opposé à $x_0$, elle devient négative. Seul $x_0 = 0$ convient donc pour tout $a$.

> **Conclusion.** Le réel à exhiber est $\boxed{0}$.`,
    r`**Étape 1 — Analyser les quantificateurs.**
La proposition s'écrit $\forall n \in \mathbb{N},\; \exists k \in \mathbb{N},\; k > n$ : on fixe un $n$ quelconque, puis on cherche un $k$ pouvant dépendre de $n$.

**Étape 2 — Rédiger la démonstration.**
« Soit $n$ un entier naturel. Posons $k = n + 1$. Alors $k \in \mathbb{N}$ et $k - n = 1 > 0$, donc $k > n$. » L'entier $k$ dépend de $n$.

**Étape 3 — Trier les affirmations.**
A, B et D sont exactes : A fixe un $n$ quelconque, B et D décrivent l'élément exhibé. C est fausse : un $k$ fixé avant $n$ ne peut dépasser tous les $n$, car $n = k + 1$ le contredit.

> **Conclusion.** Réponses : la proposition A : « On commence par fixer un entier naturel $n$ quelconque. », la proposition B : « On peut exhiber $k = n + 1$, qui dépend de $n$. » et la proposition D : « On vérifie que $k = n + 1$ est un entier et que $k > n$. »`,
    r`**Étape 1 — Éliminer les rédactions fautives.**
A suppose l'inégalité cherchée : le raisonnement est circulaire. B ne vérifie qu'un seul cas, $x = 0$ : un exemple ne démontre pas une propriété universelle. C développe mal $(x + 2)^2$ (le bon développement est $x^2 + 4x + 4$) et l'inégalité $x^2 + 4 \ge 8x$ est fausse pour $x = 1$.

**Étape 2 — Vérifier la rédaction D.**
D fixe un réel $x$ quelconque, puis calcule la différence :
$$(x + 2)^2 - 8x = x^2 + 4x + 4 - 8x = x^2 - 4x + 4 = (x - 2)^2.$$
Comme $(x - 2)^2 \ge 0$, on obtient $(x + 2)^2 - 8x \ge 0$, c'est-à-dire $(x + 2)^2 \ge 8x$.

**Étape 3 — Conclure pour tout réel $x$.**
Le réel $x$ était quelconque : la conclusion vaut donc pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition D : « Soit $x$ un réel. On a $(x + 2)^2 - 8x = x^2 - 4x + 4 = (x - 2)^2 \ge 0$, donc $(x + 2)^2 \ge 8x$. »`,
    r`**Étape 1 — Vérifier l'implication et le quantificateur universel.**
Pour $P \Rightarrow Q$, on suppose $P$ puis on montre $Q$, jamais $Q$ : A est exacte. Pour $\forall x \in E,\; P(x)$, on fixe $x \in E$ quelconque puis on démontre $P(x)$ : B est exacte.

**Étape 2 — Vérifier l'existence et l'équivalence.**
Pour $\exists x \in E,\; P(x)$, on exhibe $x_0 \in E$ et l'on vérifie $P(x_0)$ : C est exacte. Pour $P \Leftrightarrow Q$, il faut les deux implications : D est fausse (ainsi $x^2 = 4 \Rightarrow x = 2$ est faux pour $x = -2$).

**Étape 3 — Conclure.**
Seules A, B et C sont exactes.

> **Conclusion.** Réponses : la proposition A : « Pour $P \Rightarrow Q$, on suppose $P$ et jamais $Q$. », la proposition B : « Pour $\forall x \in E,\; P(x)$, on fixe un $x \in E$ quelconque. » et la proposition C : « Pour $\exists x \in E,\; P(x)$, on exhibe $x_0$ et on vérifie $P(x_0)$. »`,
  ],
  "1re-logique-p3-s1": [
    r`**Étape 1 — Reconnaître un carré parfait.**
On cherche à écrire $x^2-6x+9$ sous la forme d'un carré. Or, en développant, $(x-3)^2=x^2-6x+9$ : on retrouve exactement l'expression de départ.

**Étape 2 — Conclure par un résultat connu.**
Pour tout réel $x$, un carré est positif ou nul, donc $x^2-6x+9=(x-3)^2 \ge 0$. La proposition B est correcte.

**Étape 3 — Éliminer les autres propositions.**
A développe $(x+3)^2=x^2+6x+9$ : le signe de $6x$ est faux. C donne $(x-3)^2+6x=x^2+9$, différent de $x^2-6x+9$. D propose $(x-3)(x+3)=x^2-9$, qui n'est pas l'expression de départ.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2-6x+9=(x-3)^2 \ge 0$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $1$ aux deux membres de l'inéquation, ce qui donne une inéquation équivalente :
$$3x+1 \le 7 \iff 3x+1-1 \le 7-1 \iff 3x \le 6.$$

**Étape 2 — Diviser par un réel strictement positif.**
On divise les deux membres par $3>0$ : le sens de l'inégalité ne change pas et l'équivalence est conservée :
$$3x \le 6 \iff x \le \frac{6}{3} \iff x \le 2.$$

**Étape 3 — Identifier $a$ et vérifier.**
L'inéquation est donc équivalente à $x \le 2$, d'où $a=2$. Vérification : pour $x=2$, $3\times 2+1=7$, l'égalité est vraie ; pour $x=0$, $1 \le 7$, ce qui est vrai aussi.

> **Conclusion.** L'inéquation est équivalente à $x \le 2$, donc $a=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la règle de multiplication.**
Multiplier les deux membres d'une inéquation par un réel strictement positif conserve le sens de l'inégalité et donne une inéquation équivalente. Multiplier par un réel strictement négatif change le sens de l'inégalité ; multiplier par $0$ ne convient pas.

**Étape 2 — Chercher un contre-exemple.**
Prenons l'inégalité vraie $2 \le 3$ et multiplions ses deux membres par le réel non nul $-1$ :
$$2 \le 3 \quad \text{mais} \quad -2 \ge -3,$$
car $-2$ n'est pas inférieur ou égal à $-3$. Le sens a changé : l'équivalence est perdue.

**Étape 3 — Conclure.**
Il ne suffit donc pas que le réel soit non nul : il doit être strictement positif. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Donner le sens du symbole.**
Soient $P$ et $Q$ deux assertions. L'écriture $P \iff Q$ signifie que $P$ implique $Q$ et que $Q$ implique $P$ : les deux assertions ont toujours la même valeur de vérité, elles sont simultanément vraies ou simultanément fausses.

**Étape 2 — Éliminer B et C.**
B ne décrit que l'implication de la première assertion vers la seconde, sans réciproque. C décrit seulement l'implication inverse. Aucune des deux ne suffit à caractériser une équivalence.

**Étape 3 — Éliminer D.**
D confond équivalence et vérité. Pour $x=-2$, les assertions $x>0$ et $x+1>1$ sont toutes les deux fausses, et pourtant l'équivalence $x>0 \iff x+1>1$ est vraie pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « Les deux assertions sont simultanément vraies ou simultanément fausses. ».`,
    r`**Étape 1 — Exploiter les hypothèses.**
On sait que $0 \le x \le y$. Donc $y-x \ge 0$ (car $x \le y$) et $y+x \ge 0$ (car $x \ge 0$ et $y \ge 0$).

**Étape 2 — Factoriser la différence des carrés.**
$$y^2-x^2=(y-x)(y+x).$$
Le produit de deux réels positifs ou nuls est positif ou nul, donc $y^2-x^2 \ge 0$, c'est-à-dire $x^2 \le y^2$. C'est la rédaction C.

**Étape 3 — Éliminer les autres propositions.**
A se trompe sur le signe de $y+x$ : avec $y-x \ge 0$ et $y+x \le 0$, le produit serait négatif ou nul. B utilise une fausse identité : $y^2-x^2 \neq (y-x)^2$ en général. D invoque la croissance de la fonction carré sur $\mathbb{R}$, ce qui est faux : elle est décroissante sur $]-\infty\,;\,0]$.

> **Conclusion.** La bonne réponse est la proposition C : « $y^2-x^2=(y-x)(y+x) \ge 0$ car $y-x \ge 0$ et $y+x \ge 0$. ».`,
    r`**Étape 1 — Se ramener à une équation du type $X^2=9$.**
Pour tout réel $X$, l'équation $X^2=9$ est équivalente à $X=3$ ou $X=-3$ : en effet, $X^2-9=(X-3)(X+3)$ s'annule si et seulement si $X=3$ ou $X=-3$.

**Étape 2 — Résoudre les deux cas.**
En posant $X=x-2$, on obtient :
$$x-2=3 \iff x=5 \qquad \text{ou} \qquad x-2=-3 \iff x=-1.$$
L'équation admet donc deux solutions : $-1$ et $5$.

**Étape 3 — Vérifier et choisir.**
Pour $x=5$ : $(5-2)^2=3^2=9$. Pour $x=-1$ : $(-1-2)^2=(-3)^2=9$. La plus grande solution est donc $5$.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Analyser l'addition d'une même quantité.**
Ajouter $3$ aux deux membres d'une égalité est une transformation réversible : on peut ensuite retrancher $3$. Donc $x+3=y+3 \iff x=y$ est vraie pour tous réels $x$ et $y$. La proposition B est vraie.

**Étape 2 — Analyser la multiplication par un réel strictement positif.**
Multiplier les deux membres par $2>0$ donne une égalité équivalente : $2x=2y \iff x=y$ (on peut ensuite diviser par $2>0$). La proposition C est vraie.

**Étape 3 — Éliminer A et D par des contre-exemples.**
Pour $x=1$ et $y=-1$ : $x^2=y^2=1$ mais $x \neq y$, donc A est fausse. Pour $x=-2$ et $y=1$ : $x^2=4 \ge 1=y^2$ mais $x=-2 < 1=y$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x+3=y+3 \iff x=y$ » et la proposition C : « $2x=2y \iff x=y$ ».`,
    r`**Étape 1 — Repérer l'opération effectuée.**
Pour passer de $x^2=5x$ à $x=5$, on divise les deux membres par $x$. Or $x$ n'est pas toujours strictement positif : il peut être nul ou négatif. La division n'est possible que si $x \neq 0$.

**Étape 2 — Chercher un contre-exemple.**
Pour $x=0$ : $x^2=0^2=0$ et $5x=0$, donc $0$ vérifie bien $x^2=5x$. En revanche, l'égalité $0=5$ est fausse : $x=0$ n'est pas solution de $x^2=5$. L'équation $x^2=5x$ a d'ailleurs deux solutions, $0$ et $5$.

**Étape 3 — Conclure sur l'équivalence.**
La division par $x$ n'est pas une équivalence sur $\mathbb{R}$ tout entier. Pour résoudre par équivalences, on factorise : $x^2=5x \iff x^2-5x=0 \iff x(x-5)=0 \iff x=0$ ou $x=5$.

> **Conclusion.** Cette transformation n'est pas une équivalence pour tout réel $x$ : la réponse est « non ».`,
    r`**Étape 1 — Discuter suivant le signe de $x$.**
L'expression $\dfrac{3}{x}$ est définie pour $x \neq 0$. On ne peut pas multiplier les deux membres par $x$ sans connaître son signe : l'équivalence dépend du signe de $x$.

**Étape 2 — Cas $x>0$.**
En multipliant par $x>0$, le sens de l'inégalité est conservé :
$$\frac{3}{x} \le 1 \iff 3 \le x.$$
Les solutions strictement positives sont donc les réels $x \ge 3$, soit $[3\,;\,+\infty[$.

**Étape 3 — Cas $x<0$.**
En multipliant par $x<0$, le sens change :
$$\frac{3}{x} \le 1 \iff 3 \ge x.$$
Tout réel $x<0$ vérifie $x<0<3$, donc tout $]-\infty\,;\,0[$ convient. L'ensemble des solutions est $]-\infty\,;\,0[ \cup [3\,;\,+\infty[$, d'où $a=3$. Vérification : pour $x=3$, $\frac{3}{3}=1 \le 1$.

> **Conclusion.** L'ensemble des solutions est $]-\infty\,;\,0[ \cup [3\,;\,+\infty[$, donc $a=\boxed{3}$.`,
    r`**Étape 1 — Se ramener à une inégalité équivalente.**
Pour $x>0$, on peut tout ramener dans un seul membre :
$$x+\frac{4}{x} \ge 4 \iff \frac{x^2+4-4x}{x} \ge 0 \iff \frac{(x-2)^2}{x} \ge 0.$$
Comme $x>0$ et $(x-2)^2 \ge 0$, le quotient est positif ou nul pour tout $x>0$ : l'inégalité est toujours vraie.

**Étape 2 — Chercher le cas d'égalité.**
Il y a égalité si et seulement si le quotient est nul, c'est-à-dire $(x-2)^2=0$, donc $x=2$. Vérification : $2+\frac{4}{2}=2+2=4$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=1$ : $1+4=5 \neq 4$. Pour $x=4$ : $4+1=5 \neq 4$. L'égalité est donc possible, uniquement pour $x=2$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x=2$ ».`,
    r`**Étape 1 — Développer les deux membres.**
On a $(x-1)^2=x^2-2x+1$ et $(x+3)^2=x^2+6x+9$. L'équation devient
$$x^2-2x+1=x^2+6x+9.$$

**Étape 2 — Isoler $x$ par équivalences.**
On retranche $x^2$ aux deux membres, puis on regroupe les termes en $x$ et les constantes :
$$-2x+1=6x+9 \iff -8x=8 \iff x=\frac{8}{-8}=-1.$$
Chaque étape est réversible (ajout d'une même quantité, division par $-8 \neq 0$), donc l'équation est bien équivalente à $x=-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$ : $(-1-1)^2=(-2)^2=4$ et $(-1+3)^2=2^2=4$. L'égalité est vérifiée.

> **Conclusion.** L'unique solution de l'équation est $\boxed{-1}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
Pour tous réels $a$ et $b$, l'identité remarquable donne
$$(a+b)^2=a^2+2ab+b^2.$$

**Étape 2 — Raisonner par équivalences.**
En retranchant $a^2+b^2$ aux deux membres :
$$(a+b)^2=a^2+b^2 \iff a^2+2ab+b^2=a^2+b^2 \iff 2ab=0 \iff ab=0.$$
La dernière équivalence vient de $2 \neq 0$ : le produit $2ab$ est nul si et seulement si $ab=0$.

**Étape 3 — Vérifier sur des exemples.**
Si $a=0$ et $b=5$ : $(0+5)^2=25$ et $a^2+b^2=25$, avec $ab=0$. Si $a=1$ et $b=1$ : $(1+1)^2=4 \neq 2=a^2+b^2$ et $ab=1 \neq 0$. L'équivalence est vraie.

> **Conclusion.** L'équivalence est vraie pour tous réels $a$ et $b$ : la réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $y$ en fonction de $x$.**
Comme $x+y=1$, on a $y=1-x$. Donc
$$x^2+y^2=x^2+(1-x)^2=x^2+1-2x+x^2=2x^2-2x+1.$$

**Étape 2 — Faire apparaître un carré.**
On factorise par $2$ et on complète le carré :
$$2x^2-2x+1=2\left(x^2-x\right)+1=2\left(x-\frac{1}{2}\right)^2-2\times\frac{1}{4}+1=2\left(x-\frac{1}{2}\right)^2+\frac{1}{2}.$$

**Étape 3 — Conclure.**
Comme $2\left(x-\frac{1}{2}\right)^2 \ge 0$, on a $x^2+y^2 \ge \frac{1}{2}$. L'égalité est atteinte pour $x=\frac{1}{2}$, donc $y=\frac{1}{2}$ : alors $x^2+y^2=\frac{1}{4}+\frac{1}{4}=\frac{1}{2}$.

> **Conclusion.** La plus petite valeur possible de $x^2+y^2$ est $\boxed{0.5}$.`,
    r`**Étape 1 — Développer chaque carré.**
On utilise $(a-b)^2=a^2-2ab+b^2$ et $(a+b)^2=a^2+2ab+b^2$ :
$$(2x-1)^2=4x^2-4x+1 \qquad \text{et} \qquad (2x+1)^2=4x^2+4x+1.$$

**Étape 2 — Soustraire et réduire.**
En retranchant membre à membre :
$$(2x-1)^2-(2x+1)^2=(4x^2-4x+1)-(4x^2+4x+1)=-8x.$$

**Étape 3 — Vérifier par une autre méthode.**
Avec $A^2-B^2=(A-B)(A+B)$, $A=2x-1$ et $B=2x+1$ :
$$(A-B)(A+B)=(-2)(4x)=-8x.$$
Pour $x=1$, on obtient $1^2-3^2=-8$, ce qui confirme le calcul.

> **Conclusion.** L'expression développée et réduite est $\boxed{-8x}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $(1-x)^2=(-(x-1))^2=(x-1)^2$, car le carré d'un opposé est le même carré. A est vraie pour tout réel $x$. B : pour $x>0$,
$$x+\frac{1}{x}-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x} \ge 0,$$
donc $x+\frac{1}{x} \ge 2$. B est vraie.

**Étape 2 — Éliminer C.**
On sait que $\sqrt{x^2}=\lvert x \rvert$ et non $x$ en général. Pour $x=-3$ : $\sqrt{(-3)^2}=\sqrt{9}=3 \neq -3$. C est fausse.

**Étape 3 — Vérifier D.**
Si $0 \le x \le y$, alors $y-x \ge 0$ et $y+x \ge 0$, donc $y^2-x^2=(y-x)(y+x) \ge 0$, soit $x^2 \le y^2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $(x-1)^2=(1-x)^2$. », la proposition B : « Pour tout réel $x>0$, $x+\dfrac{1}{x} \ge 2$. » et la proposition D : « Si $0 \le x \le y$, alors $x^2 \le y^2$. ».`,
    r`**Étape 1 — Calculer la différence des deux membres.**
On cherche à montrer que $a^2+b^2+c^2-(ab+bc+ca) \ge 0$. Or
$$\frac{1}{2}\left((a-b)^2+(b-c)^2+(c-a)^2\right)=\frac{1}{2}\left(2a^2+2b^2+2c^2-2ab-2bc-2ca\right)=a^2+b^2+c^2-ab-bc-ca.$$
C'est l'identité de la proposition A.

**Étape 2 — Conclure directement.**
Chaque carré $(a-b)^2$, $(b-c)^2$, $(c-a)^2$ est positif ou nul, donc leur somme est positive ou nulle. En multipliant par $\frac{1}{2}>0$, on obtient $a^2+b^2+c^2 \ge ab+bc+ca$.

**Étape 3 — Éliminer les autres propositions.**
B oublie le facteur $\frac{1}{2}$ : son membre de droite vaut le double. C donne $a^2+b^2+c^2+ab+bc+ca$, avec des signes $+$. D donne $(a+b+c)^2-2(ab+bc+ca)=a^2+b^2+c^2$, qui n'est pas l'expression cherchée.

> **Conclusion.** La bonne réponse est la proposition A : « $a^2+b^2+c^2-ab-bc-ca=\dfrac{1}{2}\left((a-b)^2+(b-c)^2+(c-a)^2\right)$ ».`,
    r`**Étape 1 — Se ramener à une différence nulle.**
On a $(x^2+1)^2=4x^2 \iff (x^2+1)^2-(2x)^2=0$. On reconnaît une différence de deux carrés, avec $A=x^2+1$ et $B=2x$.

**Étape 2 — Factoriser.**
$$(x^2+1)^2-4x^2=(x^2+1-2x)(x^2+1+2x).$$
Or $x^2-2x+1=(x-1)^2$ et $x^2+2x+1=(x+1)^2$, donc l'équation devient
$$(x-1)^2(x+1)^2=0.$$

**Étape 3 — Résoudre et vérifier.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $(x-1)^2=0$ ou $(x+1)^2=0$, d'où $x=1$ ou $x=-1$. Pour $x=1$ : $(1+1)^2=4$ et $4\times 1^2=4$. Pour $x=-1$ : $(1+1)^2=4$ et $4\times(-1)^2=4$. Il y a donc exactement deux solutions réelles distinctes.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions réelles distinctes.`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
On pose $A=x^2+x+1$ et $B=x^2-x+1$. Alors
$$A^2-B^2=(A-B)(A+B).$$

**Étape 2 — Calculer $A-B$ et $A+B$.**
$$A-B=(x^2+x+1)-(x^2-x+1)=2x,$$
$$A+B=(x^2+x+1)+(x^2-x+1)=2x^2+2=2(x^2+1).$$

**Étape 3 — Multiplier et développer.**
$$(A-B)(A+B)=2x \times 2(x^2+1)=4x(x^2+1)=4x^3+4x.$$

**Étape 4 — Vérifier.**
Pour $x=1$ : $3^2-1^2=9-1=8$ et $4+4=8$. Pour $x=-1$ : $1^2-3^2=1-9=-8$ et $-4-4=-8$. Le résultat est confirmé.

> **Conclusion.** L'expression développée et réduite est $\boxed{4x^3+4x}$.`,
    r`**Étape 1 — Développer le produit.**
Pour $a>0$ et $b>0$,
$$(a+b)\left(\frac{1}{a}+\frac{1}{b}\right)=1+\frac{a}{b}+\frac{b}{a}+1=2+\frac{a}{b}+\frac{b}{a}.$$

**Étape 2 — Appliquer l'inégalité $t+\frac{1}{t} \ge 2$ pour $t>0$.**
Posons $t=\frac{a}{b}>0$. Alors $\frac{b}{a}=\frac{1}{t}$ et
$$t+\frac{1}{t}-2=\frac{t^2-2t+1}{t}=\frac{(t-1)^2}{t} \ge 0,$$
donc $\frac{a}{b}+\frac{b}{a} \ge 2$. Le produit vaut donc au moins $2+2=4$.

**Étape 3 — Montrer que la valeur $4$ est atteinte.**
Si $a=b=1$, alors $(1+1)\left(1+1\right)=2\times 2=4$. La valeur minimale est donc bien $4$, atteinte lorsque $a=b$.

> **Conclusion.** La plus petite valeur possible est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $(x^2+1)^2-4x^2=(x^2-1)^2 \ge 0$, donc $(x^2+1)^2 \ge 4x^2$ pour tout réel $x$ : A est vraie. B : comme $x^2+1>0$,
$$\frac{x}{x^2+1} \le \frac{1}{2} \iff 2x \le x^2+1 \iff x^2-2x+1 \ge 0 \iff (x-1)^2 \ge 0,$$
ce qui est vrai pour tout réel $x$ : B est vraie.

**Étape 2 — Éliminer C.**
Pour $x=-1$, qui est non nul, $x+\frac{1}{x}=-1-1=-2$, et $-2 \ge 2$ est faux. L'inégalité n'est vraie que pour $x>0$. C est fausse.

**Étape 3 — Éliminer D.**
Pour $y=4 \ge 0$, l'équation $x^2=4$ admet deux solutions, $x=2$ et $x=-2$. D est fausse : l'unicité n'a lieu que pour $y=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $(x^2+1)^2 \ge 4x^2$. » et la proposition B : « Pour tout réel $x$, $\dfrac{x}{x^2+1} \le \dfrac{1}{2}$. ».`,
  ],
};
