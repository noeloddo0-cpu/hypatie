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
};
