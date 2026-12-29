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
  "1re-logique-p3-s2": [
    { title: r`Reconnaître la contraposée d'une implication`, prompt: r`On considère l'implication : « Si un quadrilatère est un carré, alors ses diagonales sont perpendiculaires. » Quelle est sa contraposée ?`, type: "qcm", options: [r`Si les diagonales d'un quadrilatère sont perpendiculaires, alors ce quadrilatère est un carré.`, r`Si un quadrilatère n'est pas un carré, alors ses diagonales ne sont pas perpendiculaires.`, r`Si les diagonales d'un quadrilatère ne sont pas perpendiculaires, alors ce quadrilatère n'est pas un carré.`, r`Si un quadrilatère est un carré, alors ses diagonales ne sont pas perpendiculaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vrai ou faux sur la contraposée d'un énoncé de parité`, prompt: r`Vrai ou faux : la contraposée de l'implication « si $n$ est impair, alors $n^2$ est impair » est « si $n^2$ est pair, alors $n$ est pair ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Implication à démontrer par contraposée`, prompt: r`Pour démontrer que, pour tout entier naturel $n$, si $n^2$ est impair alors $n$ est impair, on peut démontrer par contraposée l'implication :`, type: "qcm", options: [r`si $n$ est pair, alors $n^2$ est pair`, r`si $n$ est impair, alors $n^2$ est impair`, r`si $n^2$ est pair, alors $n$ est pair`, r`si $n$ est pair, alors $n^2$ est impair`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste modulo 4 du carré d'un entier impair`, prompt: r`On veut montrer que si $n^2$ est pair, alors $n$ est pair, en raisonnant par contraposée. On suppose donc $n$ impair et on l'écrit $n = 2k+1$ avec $k \in \mathbb{N}$. Alors $n^2 = 4k^2+4k+1 = 4(k^2+k)+1$. Quel est le reste de la division euclidienne de $n^2$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Affirmations vraies sur contraposée et raisonnement par l'absurde`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Démontrer la contraposée de $P \Rightarrow Q$ consiste à supposer $\neg Q$ et à en déduire $\neg P$.`, r`Pour démontrer $P \Rightarrow Q$ par l'absurde, on suppose $P$ et $\neg Q$.`, r`La contraposée de $P \Rightarrow Q$ est l'implication $\neg P \Rightarrow \neg Q$.`, r`Un raisonnement par l'absurde se termine en établissant directement la proposition $\neg P$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Hypothèses d'un raisonnement par l'absurde`, prompt: r`Pour démontrer par l'absurde que, pour tout entier naturel $n$, si $n^2$ est pair alors $n$ est pair, on suppose :`, type: "qcm", options: [r`$n$ impair et $n^2$ impair`, r`$n$ impair seulement`, r`$n$ pair et $n^2$ impair`, r`$n^2$ pair et $n$ impair`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calcul intermédiaire dans l'irrationalité de racine de 2`, prompt: r`Dans un raisonnement par l'absurde, on suppose que $\sqrt{2} = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p$, $q$ premiers entre eux. On obtient $p^2 = 2q^2$, donc $p$ est pair et s'écrit $p = 2k$. Pour $p = 12$, quelle valeur obtient-on pour $q^2$ ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 2 },
    { title: r`Développer un produit pour une démonstration par contraposée`, prompt: r`Pour démontrer par contraposée que, pour tout réel $x$, si $x^2-5x+6 = 0$ alors $x = 2$ ou $x = 3$, on suppose que $x \neq 2$ et $x \neq 3$. Le produit $(x-2)(x-3)$ est alors non nul. Donner l'expression développée et réduite de $(x-2)(x-3)$.`, type: "expression", answer: { type: "expression", expected: "x^2-5*x+6", variable: "x" }, difficulty: 2 },
    { title: r`Étapes de la démonstration de l'irrationalité de racine de 2`, prompt: r`On veut démontrer par l'absurde que $\sqrt{2}$ n'est pas rationnel. On suppose que $\sqrt{2} = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p$, $q$ premiers entre eux. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On peut écrire $p^2 = 2q^2$, ce qui montre que $p^2$ est pair.`, r`Comme $p^2$ est pair, $p$ est impair.`, r`En écrivant $p = 2k$, on obtient $q^2 = 2k^2$, donc $q$ est pair.`, r`On aboutit à la conclusion que $p$ et $q$ sont premiers entre eux.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Reste modulo 3 d'un carré non divisible par 3`, prompt: r`Pour montrer que, pour tout entier $n$, si $3$ divise $n^2$ alors $3$ divise $n$, on raisonne par contraposée. On suppose donc que $3$ ne divise pas $n$ : alors $n = 3k+1$ ou $n = 3k+2$ avec $k \in \mathbb{N}$. Quel reste obtient-on dans la division euclidienne de $n^2$ par $3$ dans chacun des deux cas ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Différence entre contraposée et raisonnement par l'absurde`, prompt: r`Pour démontrer une implication $P \Rightarrow Q$, quelle est la différence essentielle entre une démonstration par contraposée et un raisonnement par l'absurde ?`, type: "qcm", options: [r`La contraposée suppose $P$ et $\neg Q$, tandis que l'absurde suppose seulement $\neg Q$.`, r`La contraposée suppose $\neg Q$ et aboutit directement à $\neg P$, tandis que l'absurde suppose $P$ et $\neg Q$ et aboutit à une contradiction.`, r`Les deux méthodes supposent $\neg Q$ et concluent directement à $\neg P$.`, r`La contraposée suppose $\neg P$ et aboutit à $Q$, ce qui est absurde.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vrai ou faux sur l'hypothèse de coprimalité`, prompt: r`Vrai ou faux : pour démontrer que $\sqrt{2}$ n'est pas rationnel par l'absurde, il suffit de supposer que $\sqrt{2} = \frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, sans aucune condition sur $p$ et $q$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Analyser une preuve de divisibilité par 4 par contraposée`, prompt: r`On veut montrer que, pour tout entier naturel $n$, si $n^2$ est divisible par $4$, alors $n$ est pair. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On peut raisonner par contraposée en supposant que $n$ est impair.`, r`Si $n = 2k+1$, alors $n^2 = 4k^2+4k+1 = 4(k^2+k)+1$, qui n'est pas divisible par $4$.`, r`La contraposée de l'énoncé est : si $n$ est pair, alors $n^2$ est divisible par $4$.`, r`On peut démontrer l'énoncé directement en écrivant $n = 2k$ et en calculant $n^2 = 4k^2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme des restes possibles d'un carré modulo 5`, prompt: r`Pour montrer que, pour tout entier $n$, si $5$ divise $n^2$ alors $5$ divise $n$, on raisonne par contraposée. On suppose que $5$ ne divise pas $n$ : les restes de $n$ dans la division par $5$ sont donc $1$, $2$, $3$ ou $4$. Quels sont les restes possibles (distincts) de $n^2$ dans la division par $5$, et quelle est leur somme ? Donner cette somme.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Contradiction dans l'absence de plus petit rationnel positif`, prompt: r`On veut démontrer par l'absurde qu'il n'existe pas de nombre rationnel strictement positif plus petit que tous les autres. On suppose qu'un tel nombre $r > 0$ existe. Quelle étape conduit à une contradiction ?`, type: "qcm", options: [r`On considère $2r$, qui est rationnel et strictement supérieur à $r$, donc $r$ ne peut pas être le plus petit.`, r`On considère $\frac{r}{2}$, rationnel, strictement positif et strictement inférieur à $r$, ce qui contredit la minimalité de $r$.`, r`On considère $r-1$, qui est rationnel et strictement inférieur à $r$, ce qui contredit la minimalité de $r$.`, r`On considère $\sqrt{r}$, qui est un rationnel strictement inférieur à $r$ et contredit la minimalité de $r$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Factoriser un trinôme pour une contraposée`, prompt: r`On veut démontrer par contraposée que, pour tout réel $x$, si $x^2-3x+2 \neq 0$, alors $x \neq 1$. La contraposée consiste à supposer $x = 1$ et à montrer que $x^2-3x+2 = 0$. Donner l'expression factorisée de $x^2-3x+2$.`, type: "expression", answer: { type: "expression", expected: "(x-1)*(x-2)", variable: "x" }, difficulty: 4 },
    { title: r`Transformation conduisant à une contradiction modulo 5`, prompt: r`On veut démontrer par l'absurde que, pour tout entier $n$, le nombre $n^2+n+2$ n'est jamais divisible par $5$. On suppose qu'il existe un entier $n$ tel que $5$ divise $n^2+n+2$. Quelle transformation de l'expression conduit à une contradiction ?`, type: "qcm", options: [r`On multiplie par $4$ : $(2n+1)^2+7$ est divisible par $5$, donc $(2n+1)^2 \equiv 3 \pmod{5}$, impossible car un carré est congru à $0$, $1$ ou $4$ modulo $5$.`, r`On écrit $n^2+n+2 = (n+1)^2+1$, qui est toujours pair, donc jamais divisible par $5$.`, r`On écrit $n^2+n+2 = 2(n^2+n)+2-n^2$, dont le reste modulo $5$ vaut toujours $2$.`, r`On écrit $n = 5k$, alors $n^2+n+2 = 25k^2+5k+2$, qui est divisible par $5$ pour $k = 0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Compter les entiers n tels que 24 divise n au carré moins 1`, prompt: r`On cherche les entiers $n$ tels que $1 \le n \le 30$ et tels que $24$ divise $n^2-1$. Par contraposée, on montre que si $24$ divise $n^2-1$, alors $n$ n'est divisible ni par $2$ ni par $3$. En admettant la réciproque pour les entiers premiers avec $6$, combien d'entiers $n$ compris entre $1$ et $30$ vérifient que $24$ divise $n^2-1$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Étapes de la démonstration de l'irrationalité de racine de 3`, prompt: r`On veut démontrer par l'absurde que $\sqrt{3}$ n'est pas rationnel. On suppose que $\sqrt{3} = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p$, $q$ premiers entre eux. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On obtient $p^2 = 3q^2$, donc $3$ divise $p^2$, puis $3$ divise $p$.`, r`En écrivant $p = 3k$, on obtient $q^2 = 3k^2$, donc $3$ divise $q$.`, r`On peut écrire $p = 3k+1$ sans perte de généralité, car $p$ n'est pas divisible par $3$.`, r`On aboutit à ce que $3$ divise à la fois $p$ et $q$, ce qui contredit l'hypothèse que $p$ et $q$ sont premiers entre eux.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Le nombre racine de 2 plus racine de 3 est-il rationnel`, prompt: r`Le nombre $\sqrt{2}+\sqrt{3}$ est-il un nombre rationnel ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "1re-logique-p3-s3": [
    { title: r`Partage exhaustif pour la parité de n(n+1)`, prompt: r`Pour démontrer que, pour tout entier relatif $n$, le produit $n(n+1)$ est pair, on raisonne par disjonction de cas. Quel partage en deux cas est exhaustif et permet de conclure ?`, type: "qcm", options: [r`$n$ est pair ou $n$ est impair.`, r`$n$ est pair ou $n$ est un multiple de $3$.`, r`$n$ est positif ou $n$ est négatif.`, r`$n$ est pair ou $n$ est nul.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur constante sur le cas central`, prompt: r`On veut montrer que, pour tout réel $x$, on a $\lvert x+1 \rvert + \lvert x-3 \rvert \ge 4$. En séparant les cas $x \le -1$, $-1 \le x \le 3$ et $x \ge 3$, quelle valeur la somme $\lvert x+1 \rvert + \lvert x-3 \rvert$ prend-elle lorsque $-1 \le x \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Un seul cas suffit-il pour $n^2+n$ pair ?`, prompt: r`Vrai ou faux : pour démontrer que, pour tout entier relatif $n$, le nombre $n^2+n$ est pair, il suffit d'étudier le cas où $n$ est pair. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Valeur frontière oubliée dans un partage`, prompt: r`Un élève veut démontrer une propriété portant sur tous les réels $x$. Il écrit : « Si $x<0$, alors la propriété est vraie ; si $x>0$, alors la propriété est vraie. » Quel cas a-t-il oublié dans son partage ?`, type: "qcm", options: [r`$x < 0$`, r`$x > 0$`, r`$x = 0$`, r`Aucun cas : le partage est exhaustif.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écriture adaptée quand $n$ est impair`, prompt: r`Pour tout entier relatif $n$, on veut montrer que $n^2+3n$ est pair. On distingue deux cas selon la parité de $n$. Dans le cas où $n$ est impair, on écrit $n=2k+1$ avec $k$ entier. Quelle écriture de $n^2+3n$ permet de conclure que ce nombre est pair ?`, type: "qcm", options: [r`$n^2+3n=(2k+1)(2k+3)$`, r`$n^2+3n=2k(k+2)$`, r`$n^2+3n=(2k+1)(k+2)$`, r`$n^2+3n=2(2k+1)(k+2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reconnaître un partage exhaustif de R`, prompt: r`Parmi les partages suivants, lesquels sont exhaustifs pour l'ensemble $\mathbb{R}$ des réels $x$ ? Autrement dit, pour lesquels tout réel vérifie au moins l'une des deux conditions ?`, type: "multi", options: [r`$x \le 0$ ou $x > 0$`, r`$x < 0$ ou $x > 0$`, r`$x \le -1$ ou $x \ge -1$`, r`$-1 < x < 1$ ou $x > 1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Résolution d'une équation avec valeur absolue`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\lvert 2x-1 \rvert = 5$ en séparant les cas $2x-1 \ge 0$ et $2x-1 < 0$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Expression sans valeur absolue pour x inférieur ou égal à -1`, prompt: r`On veut démontrer que, pour tout réel $x$, $\lvert x-3 \rvert + \lvert x+1 \rvert \ge 4$ par disjonction de cas. Dans le cas $x \le -1$, exprimer $\lvert x-3 \rvert + \lvert x+1 \rvert$ sans valeur absolue, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "-2*x+2", variable: "x" }, difficulty: 2 },
    { title: r`Repérer le cas manquant dans une preuve`, prompt: r`Un élève affirme : « Pour tout réel $x$, on a $x^2 \ge x$. En effet, si $x \ge 1$, alors $x^2 \ge x$ ; et si $x \le 0$, alors $x^2 \ge 0 \ge x$. » Quelle critique de ce raisonnement est exacte ?`, type: "qcm", options: [r`Le cas $x \ge 1$ est faux : l'inégalité échoue pour $x=2$.`, r`Le partage oublie les réels tels que $0 < x < 1$, pour lesquels l'inégalité est fausse.`, r`Le partage oublie seulement la valeur $x=0$.`, r`Le raisonnement est correct : les deux cas couvrent tous les réels.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ce qu'exige une disjonction de cas`, prompt: r`Parmi les affirmations suivantes sur la méthode de la disjonction de cas, lesquelles sont vraies ?`, type: "multi", options: [r`Un partage en cas doit être exhaustif : toute possibilité doit entrer dans au moins un cas.`, r`Deux cas peuvent se recouper sur une valeur frontière, comme $x=0$ dans les cas $x \le 0$ et $x \ge 0$.`, r`Il suffit de traiter un seul cas lorsque les deux cas se ressemblent.`, r`Après avoir traité chaque cas jusqu'au bout, il faut rédiger une conclusion explicite.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Maximum d'une différence de valeurs absolues`, prompt: r`Pour tout réel $x$, on pose $f(x) = \lvert x+3 \rvert - \lvert x-4 \rvert$. En distinguant les cas $x \le -3$, $-3 \le x \le 4$ et $x \ge 4$, déterminer la valeur maximale de $f(x)$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Équivalence avec une somme de valeurs absolues`, prompt: r`Vrai ou faux : pour tout réel $x$, on a l'équivalence $\lvert x-2 \rvert + \lvert x+2 \rvert = 4 \iff -2 \le x \le 2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Minimum d'une somme de trois valeurs absolues`, prompt: r`Pour tout réel $x$, on pose $f(x) = \lvert x-1 \rvert + \lvert x-2 \rvert + \lvert x-3 \rvert$. En partageant $\mathbb{R}$ en quatre intervalles délimités par $1$, $2$ et $3$, déterminer le minimum de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reste de n au cube moins n modulo 6`, prompt: r`Pour tout entier relatif $n$, on considère le nombre $n^3-n$. En distinguant les cas selon la parité de $n$ et selon le reste de $n$ dans la division euclidienne par $3$, que peut-on dire du reste de la division euclidienne de $n^3-n$ par $6$ ?`, type: "qcm", options: [r`Il est toujours égal à $0$.`, r`Il est toujours égal à $0$ ou à $2$.`, r`Il est toujours égal à $2$.`, r`Il est toujours égal à $0$ ou à $3$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Exprimer une valeur absolue de polynôme sans barres`, prompt: r`Pour tout réel $x$, on pose $f(x) = \lvert x^2-2x \rvert$. Exprimer $f(x)$ sans valeur absolue pour $0 \le x \le 2$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "2*x-x^2", variable: "x" }, difficulty: 4 },
    { title: r`Affirmations de parité et de divisibilité`, prompt: r`Parmi les affirmations suivantes, portant sur tout entier relatif $n$, lesquelles sont vraies ?`, type: "multi", options: [r`$n(n+1)(n+2)$ est divisible par $6$.`, r`$n^2$ est congru à $0$ ou à $1$ modulo $4$.`, r`$n^2+n+1$ est impair.`, r`$n^3-n$ est divisible par $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation à doubles barres`, prompt: r`Déterminer le nombre de solutions réelles de l'équation $\lvert \lvert x \rvert - 2 \rvert = 1$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Minimum d'un carré augmenté d'une valeur absolue`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 + \lvert x-1 \rvert$. Quelle est la valeur minimale de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$1$`, r`$\dfrac{1}{2}$`, r`$\dfrac{3}{4}$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Minimum d'une somme de deux valeurs absolues pondérées`, prompt: r`Pour tout réel $x$, on pose $f(x) = \lvert x-2 \rvert + \lvert 2x+1 \rvert$. En partageant $\mathbb{R}$ en trois intervalles délimités par $-\dfrac{1}{2}$ et $2$, déterminer la valeur minimale de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 6 },
    { title: r`Plus grand diviseur commun des produits de quatre entiers consécutifs`, prompt: r`Pour tout entier relatif $n$, on considère le produit $P(n) = n(n+1)(n+2)(n+3)$. Quel est le plus grand entier naturel $d$ tel que $P(n)$ soit divisible par $d$ pour tout entier relatif $n$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
  ],
  "1re-logique-p4-s0": [
    { title: r`Reconnaître la réciproque d'une implication`, prompt: r`Soit $P$ et $Q$ deux propositions. La réciproque de l'implication $P \Rightarrow Q$ est :`, type: "qcm", options: [r`$\text{non } P \Rightarrow \text{non } Q$`, r`$Q \Rightarrow P$`, r`$\text{non } Q \Rightarrow \text{non } P$`, r`$P \Leftrightarrow Q$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Traduire « il suffit que »`, prompt: r`Vrai ou faux : la phrase « Pour que $Q$, il suffit que $P$ » traduit l'implication $Q \Rightarrow P$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Contre-exemple à la réciproque de $x \geq 3 \Rightarrow x^2 \geq 9$`, prompt: r`On considère l'implication : si $x \geq 3$, alors $x^2 \geq 9$. Quelle valeur de $x$ permet de prouver que sa réciproque est fausse ?`, type: "qcm", options: [r`$x = -3$`, r`$x = 3$`, r`$x = 2$`, r`$x = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reconnaître une condition suffisante`, prompt: r`Si l'implication $P \Rightarrow Q$ est vraie, alors $P$ est une condition ... de $Q$. Compléter par « nécessaire » ou par « suffisante ».`, type: "short", answer: { type: "short", accepted: ["suffisante", "suffisant"] }, difficulty: 1 },
    { title: r`Quelle formulation traduit $P \Rightarrow Q$ ?`, prompt: r`Parmi les quatre formulations suivantes, laquelle traduit l'implication $P \Rightarrow Q$ ?`, type: "qcm", options: [r`Pour que $Q$, il faut que $P$.`, r`$P$ si $Q$.`, r`$Q$ seulement si $P$.`, r`Pour que $Q$, il suffit que $P$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Formulations équivalentes de $P \Rightarrow Q$`, prompt: r`Parmi les formulations suivantes, lesquelles traduisent l'implication $P \Rightarrow Q$ ?`, type: "multi", options: [r`$P$ est une condition suffisante de $Q$.`, r`$Q$ est une condition nécessaire de $P$.`, r`$P$ seulement si $Q$.`, r`$P$ si $Q$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Réciproque de la divisibilité par 6`, prompt: r`Soit $n$ un entier naturel. La réciproque de l'implication « si $n$ est divisible par $6$, alors $n$ est divisible par $3$ » est-elle vraie ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Compter les contre-exemples parmi les entiers de 1 à 30`, prompt: r`Un élève affirme : « si $n$ est impair, alors $n$ est un nombre premier. » Combien d'entiers $n$ compris entre $1$ et $30$ inclus fournissent un contre-exemple à cette affirmation ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Interpréter « carré donc rectangle »`, prompt: r`On considère la proposition : « Pour qu'un quadrilatère soit un carré, il faut qu'il soit un rectangle. » Que peut-on en déduire ?`, type: "qcm", options: [r`Si le quadrilatère est un rectangle, alors c'est un carré.`, r`La proposition est fausse, car un rectangle n'est pas toujours un carré.`, r`La proposition signifie que tout carré est un rectangle, et elle est vraie.`, r`La proposition signifie qu'un quadrilatère est un carré si et seulement s'il est un rectangle.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Condition nécessaire de divisibilité par 12`, prompt: r`Soit $n$ un entier. On considère l'affirmation : « Pour que $n$ soit divisible par $12$, il faut que $n$ soit divisible par $4$. » Quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle traduit l'implication : si $n$ est divisible par $12$, alors $n$ est divisible par $4$.`, r`Elle traduit l'implication : si $n$ est divisible par $4$, alors $n$ est divisible par $12$.`, r`Sa réciproque est fausse ; $n = 8$ est un contre-exemple.`, r`Comme l'affirmation est vraie, $n$ est divisible par $12$ si et seulement s'il est divisible par $4$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Compter les entiers qui contredisent la réciproque`, prompt: r`Soit l'implication : si $x \geq 2$, alors $x^2 \geq 4$. Combien d'entiers $x$ de l'intervalle $[-20\,;\,20]$ vérifient $x^2 \geq 4$ sans vérifier $x \geq 2$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 3 },
    { title: r`Condition nécessaire pour deux solutions distinctes`, prompt: r`Soit $m \in \mathbb{R}$. On considère la proposition : « Pour que l'équation $x^2 + m x + 1 = 0$ admette deux solutions réelles distinctes, il faut que $m > 2$. » Quelle affirmation est exacte ?`, type: "qcm", options: [r`La proposition est vraie, car $\Delta = m^2 - 4 > 0$ équivaut à $m > 2$.`, r`La proposition est fausse ; il suffit de prendre $m = 0$ pour le montrer.`, r`La proposition est fausse ; avec $m = -3$, l'équation admet deux solutions réelles distinctes alors que $m > 2$ est faux.`, r`La proposition est fausse ; avec $m = 2$, l'équation admet une solution double, ce qui contredit la condition.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Tester quatre implications avec carré et valeur absolue`, prompt: r`Pour chacune des implications suivantes portant sur un réel $x$, dire si elle est vraie pour tout réel $x$. Quelles implications sont vraies ?`, type: "multi", options: [r`Si $x^2 \geq 4$, alors $x \leq -2$.`, r`Si $x^2 < 9$, alors $x < 3$.`, r`Si $\lvert x \rvert > 1$, alors $x^2 > 1$.`, r`Si $x \leq -2$, alors $x^2 \geq 4$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Contre-exemples parmi les entiers de 1 à 60`, prompt: r`Soit $n$ un entier compris entre $1$ et $60$. Combien de valeurs de $n$ fournissent un contre-exemple à l'implication : « si $n$ n'est pas divisible par $3$, alors $n$ est impair » ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Valeur de vérité et conditions nécessaires ou suffisantes`, prompt: r`Soit $P$ et $Q$ deux propositions. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies, alors $P$ et $Q$ ont la même valeur de vérité.`, r`Si $P \Rightarrow Q$ est vraie, alors sa réciproque $Q \Rightarrow P$ est toujours vraie.`, r`Si $P$ est une condition nécessaire de $Q$, alors $Q \Rightarrow P$ est vraie.`, r`Si $P$ est une condition suffisante de $Q$, alors $Q$ est une condition nécessaire de $P$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Paramètre et discriminant toujours positif`, prompt: r`Soit $m \in \mathbb{R}$. On considère l'implication : « si l'équation $x^2 + m x + m - 1 = 0$ admet au moins une solution réelle, alors $m \leq 0$. » Cette implication est vraie :`, type: "qcm", options: [r`pour tout réel $m$`, r`exactement pour les réels $m \leq 0$`, r`exactement pour $m = 0$`, r`exactement pour les réels $m \geq 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Contre-exemples entiers à la réciproque avec valeur absolue`, prompt: r`On considère l'implication : si $\lvert x - 1 \rvert \leq 2$, alors $x^2 \leq 9$. Combien y a-t-il d'entiers relatifs $x$ qui fournissent un contre-exemple à sa réciproque ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Analyser une équivalence fausse et sa correction`, prompt: r`On considère la proposition : « Pour tout réel $x$, $x^2 \geq 2x$ si et seulement si $x \geq 2$. » Lesquelles des affirmations suivantes sont exactes ?`, type: "multi", options: [r`L'équivalence annoncée est fausse ; $x = -1$ est un contre-exemple.`, r`L'implication « si $x \geq 2$, alors $x^2 \geq 2x$ » est vraie.`, r`La réciproque « si $x^2 \geq 2x$, alors $x \geq 2$ » est vraie.`, r`L'équivalence correcte est : $x^2 \geq 2x \iff x \leq 0 \text{ ou } x \geq 2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Condition nécessaire $|m|>4$ pour deux solutions`, prompt: r`Vrai ou faux : pour tout réel $m$, si l'équation $x^2 - m x + 4 = 0$ admet deux solutions réelles distinctes, alors $\lvert m \rvert > 4$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
    { title: r`Équivalence paramétrique et trinôme toujours positif`, prompt: r`Soit $m \in \mathbb{R}$. On considère l'équivalence : « pour tout réel $x$, $x^2 + m x + 1 > 0$ si et seulement si $m > -2$ ». Pour quelle(s) valeur(s) de $m$ cette équivalence est-elle vraie ?`, type: "qcm", options: [r`$m < 2$`, r`$m \geq 2$`, r`tous les réels $m$`, r`$-2 < m < 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-logique-p4-s1": [
    { title: r`Négation d'une inégalité large`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « $x \leq 3$ » ?`, type: "qcm", options: [r`$x < 3$`, r`$x \geq 3$`, r`$x > 3$`, r`$x \neq 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Négation d'une proposition existentielle`, prompt: r`La négation de la proposition « il existe un réel $x$ tel que $x^2 = -1$ » s'écrit « ... réel $x$, $x^2 \neq -1$ ». Par quels deux mots commence-t-elle ?`, type: "short", answer: { type: "short", accepted: ["pour tout", "pour tous"] }, difficulty: 1 },
    { title: r`Contre-exemple à une proposition universelle`, prompt: r`On considère la proposition $P$ : « pour tout réel $x$, $x^2 \leq 10$ ». Pour montrer que $P$ est fausse, on cherche un entier positif $x$ tel que $x^2 > 10$. Quel est le plus petit entier positif qui convient ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Négation d'une conjonction d'inégalités`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « $x \geq 5$ et $y < -1$ » ?`, type: "qcm", options: [r`$x < 5$ et $y \geq -1$`, r`$x < 5$ ou $y \geq -1$`, r`$x \leq 5$ ou $y > -1$`, r`$x > 5$ ou $y \leq -1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Négation d'une implication du quotidien`, prompt: r`On considère la proposition : « S'il pleut, alors je prends mon parapluie. » Parmi les propositions suivantes, laquelle est sa négation ?`, type: "qcm", options: [r`Il pleut et je ne prends pas mon parapluie.`, r`S'il ne pleut pas, alors je ne prends pas mon parapluie.`, r`Il ne pleut pas ou je prends mon parapluie.`, r`Il pleut ou je ne prends pas mon parapluie.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reconnaître des négations correctes`, prompt: r`Parmi les propositions suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`Négation de $\forall x \in \mathbb{R},\; x^2 \geq 0$ : $\exists x \in \mathbb{R},\; x^2 < 0$.`, r`Négation de $\exists x \in \mathbb{R},\; x + 1 = 0$ : $\exists x \in \mathbb{R},\; x + 1 \neq 0$.`, r`Négation de $\forall x \in \mathbb{R},\; x \leq 1$ : $\forall x \in \mathbb{R},\; x > 1$.`, r`Négation de $\exists x \in \mathbb{R},\; x^2 = 2$ : $\forall x \in \mathbb{R},\; x^2 \neq 2$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Connecteur manquant dans une négation`, prompt: r`La négation de la proposition « $x \in [0\,;\,1] \Rightarrow x^2 \leq x$ » s'écrit « $x \in [0\,;\,1]$ ... $x^2 > x$ ». Par quel mot, « et » ou « ou », faut-il remplacer les pointillés ?`, type: "short", answer: { type: "short", accepted: ["et"] }, difficulty: 2 },
    { title: r`Négation avec deux quantificateurs`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « pour tout réel $x$, il existe un réel $y$ tel que $y \geq x + 1$ » ?`, type: "qcm", options: [r`Pour tout réel $x$, il existe un réel $y$ tel que $y < x + 1$.`, r`Il existe un réel $x$ et il existe un réel $y$ tels que $y < x + 1$.`, r`Pour tout réel $x$ et pour tout réel $y$, on a $y \geq x + 1$.`, r`Il existe un réel $x$ tel que, pour tout réel $y$, on a $y < x + 1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vrai ou faux sur une négation de disjonction`, prompt: r`Vrai ou faux : la négation de « $x > 4$ ou $y \leq -2$ » est « $x \leq 4$ ou $y > -2$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Négation d'une existence unique`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « il existe un unique réel $x$ tel que $x^2 = 0$ » ?`, type: "qcm", options: [r`Il n'existe aucun réel $x$ tel que $x^2 = 0$.`, r`Il existe au moins deux réels $x$ tels que $x^2 = 0$.`, r`Il n'existe aucun réel $x$ tel que $x^2 = 0$, ou il en existe au moins deux.`, r`Il existe un unique réel $x$ tel que $x^2 \neq 0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Négations mêlant implication et quantificateurs`, prompt: r`Dans chaque proposition, $x$ et $y$ désignent des réels. Parmi les propositions suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`Négation de $x \leq 2 \Rightarrow y > 1$ : $x \leq 2$ et $y \leq 1$.`, r`Négation de $x > 0$ et $y \leq 0$ : $x \leq 0$ ou $y > 0$.`, r`Négation de $\forall x,\; \exists y,\; y > x$ : $\exists x,\; \exists y,\; y \leq x$.`, r`Négation de $\exists x,\; \forall y,\; xy = 1$ : $\forall x,\; \exists y,\; xy \neq 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur de vérité d'une négation sur les entiers`, prompt: r`Soit $P$ la proposition : « pour tout entier naturel $n$, $n^2 + n$ est pair ». On écrit sa négation : « il existe un entier naturel $n$ tel que $n^2 + n$ est impair ». Cette négation est-elle vraie ou fausse ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 3 },
    { title: r`Négation d'une implication universelle`, prompt: r`On considère la proposition $P$ : « $\forall x \in \mathbb{R},\; (x^2 \geq 1 \Rightarrow (x \geq 1 \text{ ou } x \leq -1))$ ». Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de $P$ ?`, type: "multi", options: [r`$\exists x \in \mathbb{R},\; x^2 \geq 1 \text{ et } -1 < x < 1$`, r`$\exists x \in \mathbb{R},\; x^2 < 1 \text{ et } (x < 1 \text{ ou } x > -1)$`, r`$\exists x \in \mathbb{R},\; x^2 \geq 1 \text{ et } x < 1 \text{ et } x > -1$`, r`$\forall x \in \mathbb{R},\; x^2 \geq 1 \text{ et } -1 < x < 1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Négation d'une implication sous un quantificateur`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « $\forall x \in \mathbb{R},\; (x^2 = 1 \Rightarrow x = 1)$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\; x^2 = 1 \text{ et } x \neq 1$`, r`$\exists x \in \mathbb{R},\; x^2 \neq 1 \text{ et } x = 1$`, r`$\forall x \in \mathbb{R},\; x^2 = 1 \text{ et } x \neq 1$`, r`$\exists x \in \mathbb{R},\; x^2 = 1 \text{ ou } x \neq 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Négation d'une existence unique et nombre minimal`, prompt: r`Soit $P$ la proposition : « il existe un unique réel $x$ tel que $x^3 = 8$ ». Sa négation s'écrit : « il n'existe aucun réel $x$ tel que $x^3 = 8$, ou il existe au moins ... réels distincts tels que $x^3 = 8$. » Par quel nombre, en chiffres ou en toutes lettres, compléter les pointillés ?`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 4 },
    { title: r`Quatre négations à examiner`, prompt: r`Dans chaque proposition, $x$ et $y$ désignent des réels. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Négation de $\exists! x,\; x^2 = 2x$ : aucun réel $x$ tel que $x^2 = 2x$, ou au moins deux.`, r`Négation de $\forall x,\; (x^2 \leq 4 \Rightarrow -2 \leq x \leq 2)$ : $\exists x,\; x^2 \leq 4 \text{ et } x \notin [-2\,;\,2]$.`, r`Négation de $\forall x,\; \exists y,\; y > x^2$ : $\exists x,\; \exists y,\; y \leq x^2$.`, r`Négation de $x > 0 \Rightarrow \dfrac{1}{x} > 0$ : $x \leq 0 \text{ et } \dfrac{1}{x} \leq 0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Négation et valeur de vérité avec deux quantificateurs`, prompt: r`On considère la proposition $P$ : « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y \geq x^2$ ». Parmi les propositions suivantes, laquelle donne la négation de $P$ et sa valeur de vérité ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y < x^2$, et cette négation est vraie.`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y < x^2$, et cette négation est fausse.`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y \leq x^2$, et cette négation est vraie.`, r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y \leq x^2$, et cette négation est fausse.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Compter les entiers dont la négation est vraie`, prompt: r`Pour chaque entier $n$ compris entre $1$ et $50$, on considère la proposition $P_n$ : « il existe un entier relatif $x$ tel que $x^2 = n$ ». Pour combien d'entiers $n$ de $\{1\,;\,2\,;\,\ldots\,;\,50\}$ la négation de $P_n$ est-elle vraie ?`, type: "numeric", answer: { type: "numeric", value: 43 }, difficulty: 5 },
    { title: r`Négation d'une proposition quantifiée composée`, prompt: r`Parmi les propositions suivantes, laquelle est la négation de « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; (x + y > 0 \text{ et } xy \leq 0)$ », et cette négation est-elle vraie ou fausse ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; (x + y \leq 0 \text{ ou } xy > 0)$, négation vraie`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; (x + y \leq 0 \text{ ou } xy > 0)$, négation fausse`, r`$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; (x + y \leq 0 \text{ et } xy > 0)$, négation fausse`, r`$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; (x + y \leq 0 \text{ ou } xy > 0)$, négation fausse`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur les négations`, prompt: r`Dans chaque proposition, $x$ désigne un réel. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Négation de $\forall x,\; x^2 + 1 > 0$ : $\exists x,\; x^2 + 1 \leq 0$.`, r`Négation de $\exists x,\; (x + 1)^2 = 0$ : $\forall x,\; (x + 1)^2 \neq 0$.`, r`Négation de $x \geq 0 \Rightarrow \sqrt{x} \geq 0$ : $x < 0$ et $\sqrt{x} < 0$.`, r`Négation de $\forall x,\; (x^2 = 4 \Rightarrow x = 2)$ : $\exists x,\; x^2 = 4 \text{ et } x \neq 2$, et cette négation est vraie.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-logique-p4-s2": [
    { title: r`Choisir un contre-exemple dans le bon ensemble`, prompt: r`Pour réfuter la proposition « pour tout réel $x \geq 0$, $x^2 \geq 1$ », quel réel faut-il choisir comme contre-exemple ?`, type: "qcm", options: [r`$x = -2$, car $(-2)^2 = 4 \geq 1$`, r`$x = \frac{1}{2}$, car $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < 1$`, r`$x = 1$, car $1^2 = 1 \geq 1$`, r`$x = -\frac{1}{2}$, car $-\frac{1}{2} < 0$ et $\left(-\frac{1}{2}\right)^2 = \frac{1}{4} < 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Un exemple suffit-il à démontrer ?`, prompt: r`Un élève affirme : « Pour démontrer que $n^2 + n$ est pair pour tout entier naturel $n$, il suffit de vérifier que $1^2 + 1 = 2$ est pair. » Cette affirmation est-elle vraie ou fausse ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Valeur du nombre pour le contre-exemple n = 40`, prompt: r`Pour réfuter la proposition « pour tout entier naturel $n$, $n^2 + n + 41$ est un nombre premier », on choisit le contre-exemple $n = 40$. Quelle valeur obtient-on pour $n^2 + n + 41$ lorsque $n = 40$ ?`, type: "numeric", answer: { type: "numeric", value: 1681 }, difficulty: 1 },
    { title: r`Rôle respectif de l'exemple et du contre-exemple`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un exemple vérifiant une propriété ne suffit jamais à démontrer cette propriété pour tout $x$.`, r`Un seul contre-exemple suffit à réfuter une proposition universelle.`, r`Pour réfuter « pour tout $x \in E$, $P(x)$ », il suffit de trouver $x_0 \in E$ tel que $P(x_0)$ soit fausse.`, r`Un contre-exemple peut être choisi en dehors de l'ensemble $E$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Contre-exemple d'une implication`, prompt: r`On veut réfuter la proposition : « pour tout réel $x$, si $x^2 > 4$, alors $x > 2$ ». Quel réel est un contre-exemple valide ?`, type: "qcm", options: [r`$x = 0$, car $0^2 = 0 \leq 4$`, r`$x = 3$, car $3^2 = 9 > 4$ et $3 > 2$`, r`$x = -3$, car $(-3)^2 = 9 > 4$ mais $-3 \leq 2$`, r`$x = -1$, car $(-1)^2 = 1 \leq 4$, donc l'hypothèse $x^2 > 4$ n'est pas vérifiée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réfuter une proposition d'existence`, prompt: r`Vrai ou faux : pour réfuter la proposition « il existe un réel $x$ tel que $x^2 = -1$ », il suffit de donner un exemple de réel dont le carré n'est pas égal à $-1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Plus petit contre-exemple pour n² − n + 11`, prompt: r`On veut réfuter la proposition « pour tout entier naturel $n$, $n^2 - n + 11$ est un nombre premier ». Quel est le plus petit entier naturel $n$ qui fournit un contre-exemple ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Analyser des réfutations de x² ≥ 1 pour x ≥ 0`, prompt: r`Soit $P$ la proposition : « pour tout réel $x \geq 0$, $x^2 \geq 1$ ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le réel $x = -2$ est un contre-exemple de $P$.`, r`Le réel $x = \frac{1}{2}$ est un contre-exemple de $P$.`, r`Vérifier $P$ pour $x = 1$, $x = 2$ et $x = 3$ démontre $P$.`, r`La proposition $P$ est fausse.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Démontrer une existence et une unicité`, prompt: r`Pour démontrer la proposition « il existe un unique entier naturel $n$ tel que $n^2 = 9$ », laquelle des démarches est correcte ?`, type: "qcm", options: [r`Donner $n = 3$, car $3^2 = 9$, et conclure.`, r`Donner $n = 3$ et $n = -3$, car $(-3)^2 = 9$ également, ce qui fournit deux solutions.`, r`Résoudre $n^2 = 9$, qui admet $3$ et $-3$ pour solutions, donc l'unicité est démontrée.`, r`Donner $n = 3$, qui vérifie $3^2 = 9$, puis écarter $n = -3$, qui n'est pas un entier naturel.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus grand contre-exemple d'une implication`, prompt: r`On veut réfuter la proposition : « pour tout réel $x$, si $x < 3$, alors $x^2 < 9$ ». Quel est le plus grand réel $x$ qui est un contre-exemple de cette proposition ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Démontrer une existence avec un témoin`, prompt: r`Vrai ou faux : pour démontrer l'affirmation « il existe un entier naturel $n$ tel que $n^2 + n + 41$ ne soit pas premier », il suffit de donner un seul exemple, comme $n = 40$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Différence développée pour trouver un contre-exemple`, prompt: r`Pour réfuter la proposition « pour tout réel $x$, $(x+2)^2 = x^2 + 4$ », on pose $D(x) = (x+2)^2 - (x^2 + 4)$. Donner l'expression développée et réduite de $D(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x", variable: "x" }, difficulty: 3 },
    { title: r`Exemple, contre-exemple hors hypothèse et démonstration`, prompt: r`On considère la proposition : « pour tout entier naturel $n$, si $n$ est impair, alors $n^2 - 1$ est divisible par $8$ ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Un seul exemple, $n = 3$, suffit à la démontrer car $3^2 - 1 = 2 \times 4$ est bien divisible par $8$.`, r`Elle est fausse : le contre-exemple $n = 2$, qui est pair, donne $2^2 - 1 = 3$, non divisible par $8$.`, r`Elle est vraie : on écrit $n = 2k + 1$ avec $k \in \mathbb{N}$ et on montre que $n^2 - 1$ est divisible par $8$.`, r`Elle est fausse : le contre-exemple $n = 1$ donne $1^2 - 1 = 0$, qui n'est pas divisible par $8$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Existence, unicité et négation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour démontrer « il existe un unique réel $x$ tel que $x^2 = 4x - 4$ », il suffit d'exhiber $x = 2$.`, r`Pour réfuter « il existe un réel $x$ tel que $x^2 + x + 1 \leq 0$ », il faut démontrer que $x^2 + x + 1 > 0$ pour tout réel $x$.`, r`Donner $x = 2$, qui vérifie $x^2 = 4x - 4$, démontre l'existence d'une solution de cette équation.`, r`Pour démontrer « pour tout réel $x$, $x^2 + 1 > 0$ », il suffit de vérifier l'inégalité pour $x = 0$ et $x = 1$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Compter les contre-exemples valides`, prompt: r`Quatre élèves proposent un contre-exemple. Combien de ces contre-exemples sont valides ?
1. « Pour tout réel $x$, si $x^2 > 4$, alors $x > 2$ » réfutée par $x = -3$.
2. « Pour tout réel $x$, $x^2 \geq 1$ » réfutée par $x = -2$.
3. « Pour tout réel $x$, $x^2 \geq x$ » réfutée par $x = \frac{1}{2}$.
4. « Pour tout entier naturel $n$, si $n$ est impair, alors $n^2$ est impair » réfutée par $n = 2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Implication dont l'hypothèse n'est jamais vérifiée`, prompt: r`Soit la proposition $P$ : « pour tout réel $x$, si $x^2 + x + 1 = 0$, alors $x = 1$ ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$P$ est fausse : il existe un réel $x$ tel que $x^2 + x + 1 \neq 0$ et $x \neq 1$.`, r`$P$ est vraie : l'équation $x^2 + x + 1 = 0$ n'a aucune solution réelle, donc l'implication est vraie pour tout $x$.`, r`$P$ est fausse : le réel $x = 1$ ne vérifie pas $x^2 + x + 1 = 0$.`, r`$P$ est fausse : $x^2 + x + 1$ n'est jamais nul, donc la conclusion $x = 1$ est fausse.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étudier la différence (x+1)³ − (x³+1)`, prompt: r`On veut réfuter la proposition « pour tout réel $x$, $(x+1)^3 \geq x^3 + 1$ ». Pour un réel $x$, on pose $D(x) = (x+1)^3 - (x^3 + 1)$. Donner l'expression développée et réduite de $D(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+3*x", variable: "x" }, difficulty: 5 },
    { title: r`Plus petit nombre premier qui réfute n² + n + 1 premier`, prompt: r`On considère la proposition : « pour tout entier $n \geq 2$, si $n$ est premier, alors $n^2 + n + 1$ est premier ». Quel est le plus petit nombre premier $n$ qui réfute cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Étudier une implication du second degré`, prompt: r`Un élève veut étudier la proposition : « pour tout réel $x$, si $x^2 - 5x + 6 > 0$, alors $x > 3$ ou $x < 2$ ». Il remarque que $x^2 - 5x + 6 = (x-2)(x-3)$. Quelle conclusion est correcte ?`, type: "qcm", options: [r`La proposition est vraie : le produit $(x-2)(x-3)$ est strictement positif exactement lorsque $x < 2$ ou $x > 3$.`, r`La proposition est fausse : $x = 2$ est un contre-exemple car $2^2 - 5 \times 2 + 6 = 0$.`, r`La proposition est fausse : $x = 0$ est un contre-exemple car $0^2 - 5 \times 0 + 6 = 6 > 0$.`, r`La proposition est fausse : $x = 2.5$ est un contre-exemple car $(2.5 - 2)(2.5 - 3) < 0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Compter les contre-exemples entiers à une inégalité`, prompt: r`On considère la proposition : « pour tout réel $x$, $x^2 - 2x + 3 \geq 5$ ». Un contre-exemple est un réel $x$ tel que $x^2 - 2x + 3 < 5$. Combien d'entiers relatifs sont des contre-exemples de cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-logique-p4-s3": [
    { title: r`Réciproque d'une implication avec un carré`, prompt: r`L'implication « $x = -3 \Rightarrow x^2 = 9$ » est vraie. Quelle est sa réciproque, et quelle est sa valeur de vérité ?`, type: "qcm", options: [r`$x^2 = 9 \Rightarrow x = -3$ ; elle est vraie`, r`$x^2 = 9 \Rightarrow x = -3$ ; elle est fausse`, r`$x^2 = -3 \Rightarrow x = 9$ ; elle est fausse`, r`$x^2 = 9 \Rightarrow x = 3$ ; elle est fausse`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $x^2 = 12x$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^2 = 12x$. Combien de solutions réelles distinctes cette équation possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Implication fausse oubliant la solution nulle`, prompt: r`Vrai ou faux : pour tout réel $x$, l'implication « $x^2 = 4x \Rightarrow x = 4$ » est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Équivalence vraie pour tout réel`, prompt: r`Parmi les quatre transformations suivantes, laquelle est une équivalence vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$x^2 = 25 \iff x = 5$`, r`$x^2 = 25 \iff x = \sqrt{25}$`, r`$x = -5 \iff x^2 = 25$`, r`$x^2 = 25 \iff (x - 5)(x + 5) = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Somme des solutions d'une équation rationnelle`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2 - 4}{x - 2} = 3$. Donner la somme des solutions réelles trouvées.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Équivalences valables sur $\mathbb{R}$`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 = 3x \iff x = 3$`, r`$x^2 = 3x \iff x(x - 3) = 0$`, r`$(x - 1)^2 = 0 \iff x = 1$`, r`$2x = 4 \iff x^2 = 4$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Prise d'inverse et sens d'une inégalité`, prompt: r`Soit $x$ un réel non nul. L'implication « $x < 3 \Rightarrow \frac{1}{x} > \frac{1}{3}$ » est :`, type: "qcm", options: [r`vraie pour tout réel $x \neq 0$, car la fonction inverse est décroissante`, r`fausse, avec le contre-exemple $x = 6$`, r`fausse, avec le contre-exemple $x = -1$`, r`fausse, avec le contre-exemple $x = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordre des quantificateurs dans un énoncé`, prompt: r`Vrai ou faux : l'énoncé « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x^2$ » est vrai. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Équation irrationnelle et solutions parasites`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\sqrt{x + 4} = x - 2$. Donner la somme des solutions réelles de cette équation.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Quatre implications à départager`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 = 9 \Rightarrow x = 3$`, r`$x = 3 \Rightarrow x^2 = 9$`, r`$x^2 < 9 \Rightarrow x < 3$`, r`$x < 3 \Rightarrow x^2 < 9$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Nombre d'entiers solutions de $x^2 > x$`, prompt: r`On considère l'inéquation $x^2 > x$. Combien d'entiers relatifs $n$ tels que $-2 \le n \le 2$ sont solutions de cette inéquation ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Erreur de rédaction dans une inéquation`, prompt: r`Un élève résout l'inéquation $\frac{2}{x - 1} \le 1$ en multipliant les deux membres par $x - 1$ : il obtient $2 \le x - 1$, puis $x \ge 3$. Pourquoi ce raisonnement est-il incorrect ?`, type: "qcm", options: [r`Il est correct : multiplier par $x - 1$ conserve toujours le sens de l'inégalité.`, r`La multiplication par $x - 1$ ne conserve le sens que si $x - 1 > 0$ ; si $x - 1 < 0$, le sens change.`, r`Il ne faut jamais multiplier les deux membres d'une inéquation par une même expression.`, r`L'erreur est dans l'addition de $1$ : on obtient $x \ge 1$ et non $x \ge 3$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus petite solution d'une inéquation avec racine`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\sqrt{3x + 4} \le x$. Quelle est la plus petite solution réelle de cette inéquation ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Quantificateurs : quatre énoncés à évaluer`, prompt: r`Parmi les énoncés suivants, lesquels sont vrais ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y^2 = x$`, r`$\forall y \in \mathbb{R},\ \exists x \in \mathbb{R},\ y \le x^2$`, r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ x \le y$`, r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x y = x$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Valeur du paramètre donnant zéro solution`, prompt: r`Pour tout réel $m$, on considère l'équation $\frac{x^2 - 9}{x - 3} = m$. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Simplification avec somme de cubes`, prompt: r`Pour tout réel $x$ tel que $x \neq 3$ et $x \neq -3$, simplifier l'expression $\frac{x^3 + 27}{x^2 - 9}$ (on pourra utiliser $x^3 + 27 = (x + 3)(x^2 - 3x + 9)$).`, type: "expression", answer: { type: "expression", expected: "(x^2-3*x+9)/(x-3)", variable: "x" }, difficulty: 4 },
    { title: r`Paramètres interdits dans une équation rationnelle`, prompt: r`Pour tout réel $m$, on considère l'équation $(E_m) : \frac{mx + 2}{x - 1} = 1$. On note $S$ l'ensemble des valeurs de $m$ pour lesquelles $(E_m)$ n'admet aucune solution réelle. Quelle est la somme des éléments de $S$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Analyse d'une équivalence avec inverse`, prompt: r`Un élève affirme : « Pour tout réel $x \neq 0$, $\frac{1}{x} < 1 \iff x > 1$. » Quelle est l'analyse exacte de cette affirmation ?`, type: "qcm", options: [r`Elle est fausse ; elle devient vraie si on remplace $x \neq 0$ par $x > 0$.`, r`Elle est fausse ; elle devient vraie si on remplace $x \neq 0$ par $x < 0$.`, r`Elle est fausse ; elle devient vraie si on remplace $1$ par $0$.`, r`Elle est vraie pour tout réel $x \neq 0$, car on peut multiplier les deux membres par $x$ sans changer le sens de l'inégalité.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inéquation rationnelle et comptage d'entiers`, prompt: r`On considère l'inéquation $\frac{2x - 3}{x + 1} \ge 1$. Après l'avoir résolue dans $\mathbb{R}$, déterminer le nombre d'entiers relatifs $n$ tels que $-10 \le n \le 10$ qui sont solutions. Combien y a-t-il de tels entiers ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 6 },
    { title: r`Repérer une généralisation abusive`, prompt: r`Un élève veut démontrer la proposition : « Pour tout réel $x$, si $x^2 - 4x + 3 \le 0$, alors $x \ge 1$. » Il écrit : « Pour $x = 1$, on a $1^2 - 4 \times 1 + 3 = 0 \le 0$ et $1 \ge 1$, donc la proposition est vraie. » Pourquoi ce raisonnement est-il incorrect ?`, type: "qcm", options: [r`Parce que la proposition est fausse : le réel $x = 0$ ne vérifie pas l'inégalité $x^2 - 4x + 3 \le 0$ et pourtant $0 < 1$.`, r`Parce que l'expression $x^2 - 4x + 3$ ne s'annule pas pour $x = 1$.`, r`Parce que vérifier l'énoncé sur un seul exemple ne démontre pas une propriété valable pour tout réel $x$.`, r`Parce qu'il faudrait aussi tester $x = 3$, qui donne $3^2 - 4 \times 3 + 3 = 0 \le 0$, avant de pouvoir conclure.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-logique-formulaire-s0": [
    { title: r`Valeurs de vérité de quatre composés`, prompt: r`Soit $P$ une proposition vraie et $Q$ une proposition fausse. Parmi les quatre propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$P \land Q$ est vraie`, r`$P \lor Q$ est vraie`, r`$\neg P$ est vraie`, r`$\neg(P \lor Q)$ est vraie`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Double négation d'une proposition vraie`, prompt: r`Soit $P$ une proposition vraie. Que vaut la proposition $\neg(\neg P)$ ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 1 },
    { title: r`Négation d'une disjonction d'inégalités`, prompt: r`Quelle est la négation de la proposition « $x \le 2$ ou $y > 5$ » ?`, type: "qcm", options: [r`$x > 2$ ou $y \le 5$`, r`$x \le 2$ et $y > 5$`, r`$x > 2$ et $y \le 5$`, r`$x > 2$ et $y > 5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propositions toujours vraies`, prompt: r`Parmi les propositions suivantes, lesquelles sont toujours vraies quelles que soient les valeurs de vérité de $P$ et de $Q$ ?`, type: "multi", options: [r`$P \land \neg P$`, r`$P \lor \neg P$`, r`$\neg(P \land Q) \lor (P \land Q)$`, r`$(P \lor Q) \land \neg P$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 1 },
    { title: r`Nier une conjonction en français`, prompt: r`Quelle est la négation de la proposition « Il pleut et je prends mon parapluie » ?`, type: "qcm", options: [r`Il ne pleut pas et je ne prends pas mon parapluie`, r`Il ne pleut pas ou je prends mon parapluie`, r`Il pleut ou je ne prends pas mon parapluie`, r`Il ne pleut pas ou je ne prends pas mon parapluie`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Compter les cas où une implication est vraie`, prompt: r`On considère les deux propositions $P$ et $Q$, chacune pouvant être vraie ou fausse. Combien de couples de valeurs de vérité $(P,Q)$ rendent la proposition $P \Rightarrow Q$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Formes équivalentes d'une implication`, prompt: r`Parmi les propositions suivantes, lesquelles sont équivalentes à $P \Rightarrow Q$ ?`, type: "multi", options: [r`$P \lor \neg Q$`, r`$(\neg P) \lor Q$`, r`$(\neg Q) \Rightarrow (\neg P)$`, r`$\neg(P \land \neg Q)$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Compter les configurations pour deux propositions`, prompt: r`Parmi les quatre couples de valeurs de vérité $(P,Q)$, combien rendent la proposition $\neg(P \lor Q) \lor (P \land Q)$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Nier une implication dont la conclusion est une conjonction`, prompt: r`Soit $P$, $Q$ et $R$ trois propositions. Quelle est la négation de la proposition $P \Rightarrow (Q \land R)$ ?`, type: "qcm", options: [r`$P \land (\neg Q \lor \neg R)$`, r`$P \land \neg Q \land \neg R$`, r`$\neg P \lor (\neg Q \land \neg R)$`, r`$\neg P \land (\neg Q \lor \neg R)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Conséquences d'une conjonction fausse`, prompt: r`On sait que la proposition $P \land Q$ est fausse. Parmi les propositions suivantes, lesquelles sont nécessairement vraies ?`, type: "multi", options: [r`$\neg P \lor \neg Q$`, r`$P \lor \neg Q$`, r`$\neg(P \land Q)$`, r`$P \Rightarrow \neg Q$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Déduire une négation d'une implication fausse`, prompt: r`On sait que la proposition $P \Rightarrow Q$ est fausse. Que vaut la proposition $\neg P$ ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 3 },
    { title: r`Compter sur trois propositions`, prompt: r`On considère trois propositions $P$, $Q$ et $R$, chacune pouvant être vraie ou fausse. Combien des $8$ configurations $(P,Q,R)$ rendent la proposition $(P \land \neg Q) \lor R$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Négation d'une implication entre composés`, prompt: r`Soit $P$, $Q$, $R$ et $S$ quatre propositions. Quelle est la négation de la proposition $(P \lor Q) \Rightarrow (R \land S)$ ?`, type: "qcm", options: [r`$(P \lor Q) \land (\neg R \land \neg S)$`, r`$(\neg P \land \neg Q) \land (\neg R \lor \neg S)$`, r`$(P \lor Q) \land (\neg R \lor \neg S)$`, r`$(\neg P \land \neg Q) \lor (\neg R \lor \neg S)$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Négation d'une implication avec inégalités`, prompt: r`Soit $R$ la proposition : « Si $x \ge 2$ et $y < 5$, alors $x+y \ge 7$. » Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de $R$ ?`, type: "multi", options: [r`$x < 2$ ou $y \ge 5$ ou $x+y \ge 7$`, r`$x \ge 2$ et $y < 5$ et $x+y < 7$`, r`$x \ge 2$ et $y < 5$ et $x+y \le 7$`, r`$\neg((x < 2 \text{ ou } y \ge 5) \text{ ou } x+y \ge 7)$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Déterminer une valeur de vérité par élimination`, prompt: r`On sait que la proposition $P \Rightarrow Q$ est fausse et que la proposition $Q \Rightarrow R$ est vraie. Que vaut la proposition $R \Rightarrow P$ ? Répondre par « vraie » ou par « fausse ».`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 4 },
    { title: r`Compter les configurations d'une conjonction d'implications`, prompt: r`Combien des $8$ configurations de valeurs de vérité de $(P,Q,R)$ rendent la proposition $(P \lor Q) \land (\neg Q \lor R)$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Reconnaître des tautologies`, prompt: r`Parmi les propositions suivantes, lesquelles sont toujours vraies, quelles que soient les valeurs de vérité de $P$ et de $Q$ ?`, type: "multi", options: [r`$(P \Rightarrow Q) \lor (Q \Rightarrow P)$`, r`$(P \lor Q) \Rightarrow (P \land Q)$`, r`$(P \land Q) \Rightarrow P$`, r`$(P \Rightarrow Q) \Rightarrow (Q \Rightarrow P)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Existence de trois implications fausses`, prompt: r`Existe-t-il des propositions $P$, $Q$ et $R$ telles que les propositions $P \Rightarrow Q$, $Q \Rightarrow R$ et $R \Rightarrow P$ soient toutes les trois fausses ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Compter avec quatre implications en chaîne`, prompt: r`Combien des $16$ configurations de valeurs de vérité de $(P,Q,R,S)$ rendent la proposition $(P \Rightarrow Q) \land (Q \Rightarrow R) \land (R \Rightarrow S)$ vraie ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$6$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Qui dit la vérité ?`, prompt: r`Trois élèves A, B et C font chacun une déclaration. A déclare : « B ment. » B déclare : « C ment. » C déclare : « A et B mentent tous les deux. » Chaque déclaration est soit vraie ($V$), soit fausse ($F$), et mentir signifie faire une déclaration fausse. Quel élève dit la vérité ? Répondre par A, B ou C.`, type: "short", answer: { type: "short", accepted: ["B"] }, difficulty: 6 },
  ],
  "1re-logique-formulaire-s1": [
    { title: r`Négation d'une inégalité universelle`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ x^2+1>0$ » est :`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x^2+1<0$`, r`$\exists x \in \mathbb{R},\ x^2+1\le 0$`, r`$\forall x \in \mathbb{R},\ x^2+1\le 0$`, r`$\exists x \in \mathbb{R},\ x^2+1\ge 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nommer l'élément qui prouve une existence`, prompt: r`Pour démontrer qu'une proposition de la forme « $\exists x \in E,\ P(x)$ » est vraie, il suffit d'exhiber un élément de $E$ qui vérifie $P$. Comment appelle-t-on cet élément ?`, type: "short", answer: { type: "short", accepted: ["témoin", "un témoin"] }, difficulty: 1 },
    { title: r`Compter les éléments qui vérifient une propriété`, prompt: r`Soit $E = \{-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$. Combien d'éléments $x$ de $E$ vérifient $x^2 \le 4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Unicité mise en défaut par deux solutions`, prompt: r`Vrai ou faux : la proposition « $\exists! x \in \mathbb{R},\ x^2 = 9$ » est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Reconnaître des négations équivalentes`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\neg(\exists x \in \mathbb{R},\ x^2=-1)$ équivaut à $\forall x \in \mathbb{R},\ x^2 \neq -1$.`, r`$\neg(\forall x \in \mathbb{R},\ x^2 \ge 0)$ équivaut à $\forall x \in \mathbb{R},\ x^2 < 0$.`, r`La négation de « $x \le 3$ » est « $x < 3$ ».`, r`$\neg(\exists x \in \mathbb{R},\ x^2=2)$ équivaut à $\forall x \in \mathbb{R},\ x^2 \neq 2$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Nier une existence avec une inégalité large`, prompt: r`La négation de la proposition « $\exists x \in \mathbb{R},\ x^2 \le 3x$ » est :`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 \ge 3x$`, r`$\exists x \in \mathbb{R},\ x^2 > 3x$`, r`$\forall x \in \mathbb{R},\ x^2 > 3x$`, r`$\forall x \in \mathbb{R},\ x^2 \le 3x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Unique solution non nulle d'une équation`, prompt: r`On considère la proposition « il existe un unique réel $x$ non nul tel que $x^2 = 6x$ ». Quelle est la valeur de ce réel ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Existence de racine réelle d'un trinôme`, prompt: r`La proposition « $\exists x \in \mathbb{R},\ x^2+2x+5 = 0$ » est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Nier deux quantificateurs successifs`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x^2$ » est :`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y \le x^2$`, r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y \le x^2$`, r`$\exists x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y \le x^2$`, r`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y > x^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Ordre des quantificateurs dans les énoncés`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$`, r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$`, r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x+y = 0$`, r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ x+y = 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions distinctes d'une équation factorisable`, prompt: r`Combien de réels distincts $x$ vérifient l'équation $x^3 - 3x^2 - 9x + 27 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Nier une existence et unicité`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. La négation de la proposition « il existe un unique réel $x$ tel que $f(x) = 0$ » est :`, type: "qcm", options: [r`il existe au plus un réel $x$ tel que $f(x) = 0$`, r`il existe exactement deux réels $x$ tels que $f(x) = 0$`, r`pour tout réel $x$, $f(x) \neq 0$`, r`il n'existe aucun réel $x$ tel que $f(x) = 0$, ou bien il existe au moins deux réels $x$ tels que $f(x) = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Contre-exemple à une implication quantifiée`, prompt: r`On considère la proposition : « pour tout réel $x$, si $x^2 > 4x$, alors $x > 4$ ». Parmi les nombres suivants, lequel est un contre-exemple à cette proposition ?`, type: "qcm", options: [r`$x = 5$`, r`$x = 2$`, r`$x = 4$`, r`$x = -1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Négation d'une implication et contre-exemple`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de $\forall x \in \mathbb{R},\ (x^2-1>0 \Rightarrow x>1)$ est $\exists x \in \mathbb{R},\ x^2-1>0 \text{ et } x \le 1$.`, r`$\exists x \in \mathbb{R},\ x^2-1>0 \text{ et } x \le 1$ est vraie.`, r`$\forall x \in \mathbb{R},\ (x \le 1 \Rightarrow x^2 \le 1)$ est vraie.`, r`La négation de $\exists! x \in \mathbb{R},\ x^2-1=0$ est $\forall x \in \mathbb{R},\ x^2-1 \neq 0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Plus petit entier rendant une proposition universelle fausse`, prompt: r`Quel est le plus petit entier $m \ge 0$ tel que la proposition « $\forall x \in \mathbb{R},\ x^2 + mx + 4 > 0$ » soit fausse ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Négation d'une unicité pour un trinôme`, prompt: r`Vrai ou faux : la négation de la proposition « $\exists! x \in \mathbb{R},\ x^2 + x = 0$ » est « $\forall x \in \mathbb{R},\ x^2 + x \neq 0$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme des paramètres offrant une solution unique`, prompt: r`On note $S$ l'ensemble des réels $m$ tels que la proposition « $\exists! x \in \mathbb{R},\ mx^2 + 2x + 1 = 0$ » soit vraie. Quelle est la somme des éléments de $S$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Caractériser l'unicité d'une racine`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\exists! x \in \mathbb{R},\ f(x) = 0$ implique $\exists x \in \mathbb{R},\ f(x) = 0$.`, r`La négation de $\exists x \in \mathbb{R},\ f(x) = 0$ est $\forall x \in \mathbb{R},\ f(x) \neq 0$.`, r`Si $\exists x \in \mathbb{R},\ f(x) = 2$, alors $\forall x \in \mathbb{R},\ f(x) = 2$.`, r`$\exists! x \in \mathbb{R},\ f(x)=0$ équivaut à : $\exists x \in \mathbb{R},\ f(x)=0$ et, pour tous réels $y$ et $z$, si $f(y)=0$ et $f(z)=0$, alors $y=z$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Synthèse sur les quantificateurs et un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 3$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ f(x) \ge -1$`, r`$\exists! x \in \mathbb{R},\ f(x) = 3$`, r`La négation de $\exists x \in \mathbb{R},\ f(x) < 0$ est $\forall x \in \mathbb{R},\ f(x) \ge 0$.`, r`$\exists! x \in \mathbb{R},\ f(x) = -1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Compter les entiers pour lesquels un trinôme reste positif`, prompt: r`Combien d'entiers $m$ de l'ensemble $\{-5\,;\,-4\,;\,\ldots\,;\,4\,;\,5\}$ rendent la proposition « $\forall x \in \mathbb{R},\ x^2 + mx + m + 3 > 0$ » vraie ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "1re-logique-formulaire-s2": [
    { title: r`Condition de fausseté d'une implication`, prompt: r`L'implication $P \Rightarrow Q$ est fausse exactement dans un seul cas. Lequel ?`, type: "qcm", options: [r`$P$ est fausse et $Q$ est vraie`, r`$P$ est fausse et $Q$ est fausse`, r`$P$ est vraie et $Q$ est fausse`, r`$P$ est vraie et $Q$ est vraie`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nommer la proposition équivalente`, prompt: r`Soit $P$ et $Q$ deux propositions. La proposition $(\neg Q) \Rightarrow (\neg P)$ est équivalente à $P \Rightarrow Q$. Comment appelle-t-on cette proposition ?`, type: "short", answer: { type: "short", accepted: ["contraposée", "la contraposée", "sa contraposée"] }, difficulty: 1 },
    { title: r`Lignes vraies d'une table de vérité`, prompt: r`Dans la table de vérité de l'implication $P \Rightarrow Q$, on considère les quatre combinaisons possibles des valeurs de vérité de $P$ et de $Q$. Combien de ces combinaisons rendent l'implication vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Propositions équivalentes à une implication`, prompt: r`Parmi les quatre propositions suivantes, lesquelles sont équivalentes à l'implication $P \Rightarrow Q$ ?`, type: "multi", options: [r`$(\neg P) \lor Q$`, r`$(\neg Q) \Rightarrow (\neg P)$`, r`$(\neg P) \Rightarrow (\neg Q)$`, r`$P \land (\neg Q)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Traduire une implication en termes de conditions`, prompt: r`On suppose que l'implication $P \Rightarrow Q$ est vraie. Parmi les formulations suivantes, laquelle traduit exactement cette implication ?`, type: "qcm", options: [r`$P$ est une condition nécessaire de $Q$`, r`$Q$ est une condition suffisante de $P$`, r`$Q$ est une condition nécessaire de $P$`, r`Pour que $P$, il suffit que $Q$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Négation d'une implication`, prompt: r`Quelle proposition est la négation de l'implication $P \Rightarrow Q$ ?`, type: "qcm", options: [r`$(\neg P) \Rightarrow (\neg Q)$`, r`$P \land (\neg Q)$`, r`$(\neg P) \land Q$`, r`$(\neg P) \lor Q$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Implications vraies pour tout réel`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 > 1 \Rightarrow x > 1$`, r`$x = -2 \Rightarrow x^2 = 4$`, r`$x^2 \ge 1 \Rightarrow (x \ge 1 \text{ ou } x \le -1)$`, r`$x^2 = x \Rightarrow (x = 0 \text{ ou } x = 1)$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Contre-exemple pour une implication fausse`, prompt: r`On veut réfuter la proposition $\forall x \in \mathbb{R},\; (x^2 \ge 9 \Rightarrow x \ge 3)$ à l'aide d'un contre-exemple. Quel réel $x$ vérifiant à la fois $x^2 = 9$ et $x < 3$ peut-on choisir ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Analyser une implication et ses associées`, prompt: r`On considère la proposition : « Pour tout réel $x$, si $x^2 = 9$, alors $x = 3$ ». Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`La proposition est vraie.`, r`Sa réciproque est fausse.`, r`Sa contraposée est vraie.`, r`Elle admet $x = -3$ comme contre-exemple.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeurs de vérité des transformations`, prompt: r`Soit $P$ et $Q$ deux propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une implication et sa contraposée ont toujours la même valeur de vérité.`, r`La réciproque et l'inverse d'une même implication ont toujours la même valeur de vérité.`, r`Si $P \Rightarrow Q$ est fausse, alors sa contraposée est fausse.`, r`Si $P \Rightarrow Q$ est vraie, alors sa réciproque $Q \Rightarrow P$ est vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Compter les contre-exemples sur un intervalle`, prompt: r`On considère la proposition $\forall x \in \mathbb{R},\; (x^2 \ge 1 \Rightarrow x \ge 1)$. Combien d'entiers relatifs $x$ appartenant à l'intervalle $[-3\,;\,3]$ réfutent cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Choisir entre « il faut » et « il suffit »`, prompt: r`On considère l'implication vraie : « si un entier $n$ est divisible par $4$, alors $n$ est pair ». Pour compléter la phrase « pour que $n$ soit divisible par $4$, il ...... que $n$ soit pair », faut-il écrire « faut » ou « suffit » ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["faut", "il faut"] }, difficulty: 3 },
    { title: r`Déduire d'une implication fausse`, prompt: r`Soit $P$ et $Q$ deux propositions telles que l'implication $(\neg P) \Rightarrow Q$ soit fausse. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$P$ est vraie et $Q$ est fausse.`, r`L'implication $P \Rightarrow Q$ est fausse.`, r`L'implication $Q \Rightarrow P$ est fausse.`, r`La proposition $P \land Q$ est fausse.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équivalences vraies pour tout réel`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 \ge 1 \iff (x \ge 1 \text{ ou } x \le -1)$`, r`$x^2 < 4 \iff (-2 < x < 2)$`, r`$x^2 = 2x \iff x = 2$`, r`$\lvert x - 1 \rvert \le 2 \iff (-1 \le x \le 3)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Compter les entiers qui réfutent une implication`, prompt: r`Combien d'entiers $n$ de l'ensemble $\{1\,;\,2\,;\,\ldots\,;\,60\}$ réfutent l'implication « si $n$ est un multiple de $3$, alors $n$ est un multiple de $6$ » ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Négation d'une proposition universelle`, prompt: r`On considère la proposition $P$ : « Pour tout réel $x$, $x^2 \ge 1 \Rightarrow (x \ge 1 \text{ ou } x \le -1)$ ». Quelle proposition est la négation de $P$ ?`, type: "qcm", options: [r`Pour tout réel $x$, $x^2 < 1 \Rightarrow (-1 < x < 1)$`, r`Il existe un réel $x$ tel que $x^2 \ge 1$ et $-1 < x < 1$`, r`Il existe un réel $x$ tel que $x^2 < 1$ et $(x \ge 1 \text{ ou } x \le -1)$`, r`Pour tout réel $x$, $x^2 < 1$ et $-1 < x < 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Les quatre cartes à retourner`, prompt: r`Quatre cartes portent une lettre sur une face et un nombre sur l'autre. Les faces visibles montrent : $A$, $B$, $2$ et $3$. On veut vérifier la règle : « si une carte porte une voyelle sur une face, alors elle porte un nombre pair sur l'autre face ». Quelles cartes faut-il retourner ?`, type: "multi", options: [r`La carte A`, r`La carte B`, r`La carte 2`, r`La carte 3`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Seuil d'une implication universelle`, prompt: r`On considère l'implication $I$ : « pour tout réel $x$, si $x^2 - 4x + 3 \le 0$, alors $x \le k$ », où $k$ est un réel. Quel est le plus petit réel $k$ tel que $I$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Réfuter une implication du second degré`, prompt: r`On considère la proposition $Q$ : « pour tout réel $x$, si $x^2 + 2x - 3 \ge 0$, alors $x \ge 1$ ». Combien d'entiers relatifs appartenant à l'intervalle $[-6\,;\,4]$ réfutent la proposition $Q$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Retrouver une équivalence du second degré`, prompt: r`On cherche deux réels $b$ et $c$ tels que, pour tout réel $x$, on ait l'équivalence $x^2 + bx + c = 0 \iff (x = 2 \text{ ou } x = -5)$. Quel couple $(b\,;\,c)$ convient ?`, type: "qcm", options: [r`$(b\,;\,c) = (3\,;\,-10)$`, r`$(b\,;\,c) = (-3\,;\,-10)$`, r`$(b\,;\,c) = (3\,;\,10)$`, r`$(b\,;\,c) = (-3\,;\,10)$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-logique-formulaire-s3": [
    { title: r`Statut de la lettre dans une identité`, prompt: r`On considère l'égalité $(x+1)^2 = x^2 + 2x + 1$, vraie pour tout réel $x$. Que peut-on dire du statut de la lettre $x$ dans cette égalité ?`, type: "qcm", options: [r`C'est une inconnue, car il faut déterminer sa valeur.`, r`C'est une variable, car elle parcourt l'ensemble des réels.`, r`C'est un paramètre, car sa valeur est fixée mais non précisée.`, r`C'est une constante, car l'égalité ne dépend pas de $x$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur d'une inconnue dans une équation`, prompt: r`On résout dans $\mathbb{R}$ l'équation $5x - 3 = 2x + 12$. La lettre $x$ est ici une inconnue : quelle valeur de $x$ vérifie l'égalité ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Réfuter une affirmation universelle`, prompt: r`L'affirmation « pour tout réel $x$, $x^2 \ge x$ » est fausse. Laquelle des valeurs suivantes permet de la réfuter par un contre-exemple ?`, type: "qcm", options: [r`$2$`, r`$0$`, r`$-1$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reconnaître une démonstration par contraposée`, prompt: r`Pour démontrer que, pour tout entier $n$, « si $n^2$ est impair alors $n$ est impair », on suppose que $n$ est pair et on démontre que $n^2$ est pair. Quelle méthode de démonstration est utilisée ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["contraposée"] }, difficulty: 1 },
    { title: r`Identités ou équations`, prompt: r`Parmi les égalités suivantes, lesquelles sont des identités, c'est-à-dire vraies pour toutes les valeurs réelles de $x$ ?`, type: "multi", options: [r`$(x+2)^2 = x^2 + 4x + 4$`, r`$x^2 = 9$`, r`$(2x-3)(2x+3) = 4x^2 - 9$`, r`$x + 1 = 2x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Hypothèse d'un raisonnement par l'absurde`, prompt: r`On veut démontrer par l'absurde la proposition : « pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair ». Quelle hypothèse doit-on faire au départ du raisonnement par l'absurde ?`, type: "qcm", options: [r`« $n$ est impair. »`, r`« $n^2$ est impair. »`, r`« $n^2$ est pair et $n$ est impair. »`, r`« $n^2$ est pair et $n$ est pair. »`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Statut d'un paramètre dans une équation`, prompt: r`Soit $m$ un réel fixé. On considère l'équation $x^2 + x + m = 0$, d'inconnue $x$. Quel est le statut de la lettre $m$ dans cet énoncé ?`, type: "qcm", options: [r`C'est un paramètre : sa valeur est fixée mais non précisée, et on discute souvent selon ses valeurs.`, r`C'est une inconnue : sa valeur est à déterminer en résolvant l'équation.`, r`C'est une variable : elle parcourt l'ensemble $\mathbb{R}$ dans l'équation.`, r`C'est une constante : sa valeur vaut $0$ dans cette équation.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Carré d'un entier impair et division par 4`, prompt: r`Soit $n$ un entier impair. En écrivant $n = 2k + 1$ avec $k$ entier, on montre que $n^2$ s'écrit $4q + 1$ pour un certain entier $q$. Quel est le reste de la division euclidienne de $n^2$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Plus petite valeur d'un paramètre`, prompt: r`Déterminer le plus petit réel $m$ tel que, pour tout réel $x$, $x^2 + x + m \ge 0$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Étape décisive dans l'irrationalité de $\sqrt{2}$`, prompt: r`On démontre par l'absurde que $\sqrt{2}$ n'est pas rationnel. On suppose que $\sqrt{2} = \dfrac{p}{q}$ avec $p$ et $q$ entiers, $q \neq 0$ et $\mathrm{pgcd}(p,q) = 1$. On obtient $p^2 = 2q^2$. Quelle conclusion permet d'aboutir à une contradiction ?`, type: "qcm", options: [r`$p$ est pair, donc $q$ est pair, ce qui contredit $\mathrm{pgcd}(p,q) = 1$.`, r`$p$ est impair, donc $q$ est impair, ce qui contredit $\mathrm{pgcd}(p,q) = 1$.`, r`$p$ est pair, donc $q$ est impair, ce qui contredit $\mathrm{pgcd}(p,q) = 1$.`, r`$p$ et $q$ sont impairs, ce qui contredit $p^2 = 2q^2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Témoins d'une existence`, prompt: r`L'affirmation « il existe deux nombres irrationnels dont la somme est un entier strictement positif » est vraie. Parmi les couples suivants, lesquels en fournissent un témoin (un exemple qui la démontre) ?`, type: "multi", options: [r`$\left(\sqrt{2}\,;\,\sqrt{3}\right)$`, r`$\left(\sqrt{2}\,;\,2-\sqrt{2}\right)$`, r`$\left(0\,;\,\sqrt{2}\right)$`, r`$\left(\sqrt{3}\,;\,4-\sqrt{3}\right)$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Mettre un trinôme sous forme canonique`, prompt: r`Pour tout réel $x$, écrire l'expression $x^2 + 4x + 5$ sous la forme $(x+a)^2 + b$, où $a$ et $b$ sont des réels constants. Donner l'expression obtenue.`, type: "expression", answer: { type: "expression", expected: "(x+2)^2+1", variable: "x" }, difficulty: 3 },
    { title: r`Minimum d'une somme de valeurs absolues`, prompt: r`Pour tout réel $x$, on pose $f(x) = \lvert x-2 \rvert + \lvert x+3 \rvert$. L'ensemble des réels $x$ pour lesquels $f(x)$ atteint son minimum est :`, type: "qcm", options: [r`l'ensemble fini $\{-3\,;\,2\}$`, r`l'intervalle fermé $[-3\,;\,2]$`, r`l'intervalle ouvert $]-3\,;\,2[$`, r`l'intervalle $[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre et solution unique`, prompt: r`Soit $m$ un réel. On considère l'équation $x^2 + mx + m - 1 = 0$, d'inconnue $x$. Pour quelle valeur de $m$ cette équation admet-elle une unique solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Affirmations vraies pour tous réels`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$x^2 + y^2 \ge 2xy$`, r`$(x+y)^2 = x^2 + 2xy + y^2$`, r`si $x^2 = y^2$, alors $x = y$`, r`si $0 \le x \le y$, alors $x^2 \le y^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Divisibilité de $n^3 - n$ par $6$`, prompt: r`Montrer que, pour tout entier naturel $n$, le nombre $n^3 - n$ est divisible par $6$. Quel est le reste de la division euclidienne de $n^3 - n$ par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Disjonction de cas et valeur absolue`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 - 5x + 9$. Démontrer que $f(x) \ge \lvert x-5 \rvert$ pour tout réel $x$, en distinguant les cas $x \ge 5$ et $x < 5$. Pour quelle valeur de $x$ y a-t-il égalité ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Nombre de paramètres donnant une solution unique`, prompt: r`Soit $m$ un réel. On considère l'équation $(m-1)x^2 + 2x + m - 1 = 0$, d'inconnue $x$. Pour combien de valeurs de $m$ cette équation admet-elle exactement une solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Proposition vraie pour tout réel $x$ selon $m$`, prompt: r`Pour tout réel $m$, on considère la proposition $P_m$ : « pour tout réel $x$, $x^2 + 2mx + m + 2 > 0$ ». Combien existe-t-il d'entiers relatifs $m$ tels que $P_m$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Entiers $n$ tels que $n^4 + 4$ soit premier`, prompt: r`Combien existe-t-il d'entiers naturels $n$ tels que $n^4 + 4$ soit un nombre premier ? On pourra utiliser l'identité $n^4 + 4 = (n^2 + 2)^2 - 4n^2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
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
  "1re-logique-p3-s2": [
    r`**Étape 1 — Identifier l'implication et sa structure.**
L'implication de départ est $P \Rightarrow Q$ avec $P$ : « ce quadrilatère est un carré » et $Q$ : « ses diagonales sont perpendiculaires ». Sa contraposée est $\neg Q \Rightarrow \neg P$.

**Étape 2 — Écrire la contraposée.**
La négation de $Q$ est « ses diagonales ne sont pas perpendiculaires » et la négation de $P$ est « ce quadrilatère n'est pas un carré ». La contraposée est donc : « Si les diagonales d'un quadrilatère ne sont pas perpendiculaires, alors ce quadrilatère n'est pas un carré. »

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque ($Q \Rightarrow P$) ; B est la contraposée de la réciproque ($\neg P \Rightarrow \neg Q$) ; D contredit l'hypothèse et est fausse pour un carré. Seule C traduit $\neg Q \Rightarrow \neg P$.

> **Conclusion.** La bonne réponse est la proposition C : « Si les diagonales d'un quadrilatère ne sont pas perpendiculaires, alors ce quadrilatère n'est pas un carré. »`,
    r`**Étape 1 — Reconnaître les propositions en jeu.**
Dans l'implication « si $n$ est impair, alors $n^2$ est impair », on a $P$ : « $n$ est impair » et $Q$ : « $n^2$ est impair ».

**Étape 2 — Former la contraposée.**
La contraposée est $\neg Q \Rightarrow \neg P$. Pour un entier $n$, la négation de « $n^2$ est impair » est « $n^2$ est pair », et la négation de « $n$ est impair » est « $n$ est pair ». On obtient donc : « si $n^2$ est pair, alors $n$ est pair ».

**Étape 3 — Conclure.**
Cette implication correspond exactement à celle de l'énoncé : l'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'énoncé à démontrer est : pour tout $n \in \mathbb{N}$, si $n^2$ est impair ($P$), alors $n$ est impair ($Q$). Sa contraposée est $\neg Q \Rightarrow \neg P$.

**Étape 2 — Écrire la contraposée.**
La négation de « $n$ est impair » est « $n$ est pair », et la négation de « $n^2$ est impair » est « $n^2$ est pair ». La contraposée est donc : « si $n$ est pair, alors $n^2$ est pair », qui est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est l'implication de départ elle-même ; C est la réciproque de la contraposée ; D est fausse car le carré d'un entier pair est pair. Seule A permet de conclure par contraposée.

> **Conclusion.** La bonne réponse est la proposition A : « si $n$ est pair, alors $n^2$ est pair ».`,
    r`**Étape 1 — Développer le carré d'un entier impair.**
On écrit $n = 2k+1$ avec $k \in \mathbb{N}$. Alors
$$n^2 = (2k+1)^2 = 4k^2+4k+1 = 4(k^2+k)+1.$$

**Étape 2 — Lire la division euclidienne par $4$.**
Comme $k^2+k$ est un entier naturel, l'écriture $n^2 = 4(k^2+k)+1$ est la division euclidienne de $n^2$ par $4$, avec pour quotient $k^2+k$ et pour reste $1$. Le reste vérifie bien $0 \le 1 < 4$.

**Étape 3 — Interpréter.**
Le reste $1$ est non nul, donc $n^2$ n'est pas divisible par $4$ : $n^2$ est impair. Par contraposée, si $n^2$ est pair, alors $n$ est pair.

> **Conclusion.** Le reste de la division euclidienne de $n^2$ par $4$ est $\boxed{1}$.`,
    r`**Étape 1 — Examiner A et B.**
A est la définition même de la démonstration par contraposée : on suppose $\neg Q$ et on établit $\neg P$, ce qui prouve $P \Rightarrow Q$. A est vraie. Pour une implication $P \Rightarrow Q$ par l'absurde, on suppose $P$ et $\neg Q$ et on cherche une contradiction : B est vraie.

**Étape 2 — Examiner C.**
La contraposée de $P \Rightarrow Q$ est $\neg Q \Rightarrow \neg P$, et non $\neg P \Rightarrow \neg Q$ (qui est la contraposée de la réciproque). C est fausse.

**Étape 3 — Examiner D.**
Un raisonnement par l'absurde ne se termine pas en établissant $\neg P$ : il met en évidence deux énoncés incompatibles $R$ et $\neg R$ à partir de l'hypothèse $\neg P$ (ou de $P$ et $\neg Q$ pour une implication). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Démontrer la contraposée de $P \Rightarrow Q$ consiste à supposer $\neg Q$ et à en déduire $\neg P$. » et la proposition B : « Pour démontrer $P \Rightarrow Q$ par l'absurde, on suppose $P$ et $\neg Q$. ».`,
    r`**Étape 1 — Identifier l'implication.**
L'énoncé est : pour tout $n \in \mathbb{N}$, si $n^2$ est pair ($P$), alors $n$ est pair ($Q$). Pour une démonstration par l'absurde d'une implication $P \Rightarrow Q$, on suppose $P$ et $\neg Q$, c'est-à-dire $n^2$ pair et $n$ impair.

**Étape 2 — Comparer avec la contraposée.**
Supposer seulement $n$ impair (proposition B) correspond au début d'une démonstration par contraposée, pas par l'absurde : on n'utilise pas l'hypothèse $n^2$ pair. A et C contiennent l'hypothèse $n^2$ impair, qui est la négation de $P$.

**Étape 3 — Conclure.**
La seule supposition correcte est donc « $n^2$ pair et $n$ impair », qui est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n^2$ pair et $n$ impair ».`,
    r`**Étape 1 — Remplacer $p$ par $2k$.**
On sait que $p^2 = 2q^2$ et que $p$ est pair, donc $p = 2k$ avec $k \in \mathbb{Z}$. Alors $p^2 = (2k)^2 = 4k^2$, et l'égalité $p^2 = 2q^2$ devient
$$4k^2 = 2q^2 \qquad\text{soit}\qquad q^2 = 2k^2.$$

**Étape 2 — Calculer pour $p = 12$.**
Si $p = 12$, alors $p^2 = 144$. L'égalité $p^2 = 2q^2$ donne
$$144 = 2q^2 \qquad\text{d'où}\qquad q^2 = \frac{144}{2} = 72.$$
On retrouve aussi $k = 6$ et $q^2 = 2 \times 6^2 = 2 \times 36 = 72$ : les deux calculs sont cohérents.

**Étape 3 — Interpréter.**
On en déduit que $q^2$ est pair, donc $q$ est pair, ce qui contredira la coprimalité de $p$ et $q$ puisque $p$ est déjà pair.

> **Conclusion.** Pour $p = 12$, on obtient $\boxed{72}$.`,
    r`**Étape 1 — Développer le produit.**
On développe $(x-2)(x-3)$ en distribuant :
$$(x-2)(x-3) = x^2 - 3x - 2x + 6 = x^2 - 5x + 6.$$

**Étape 2 — Lien avec la contraposée.**
On veut montrer que si $x \neq 2$ et $x \neq 3$, alors $x^2-5x+6 \neq 0$. Justement, $x^2-5x+6 = (x-2)(x-3)$ est le produit de deux facteurs non nuls, donc il est non nul. La contraposée est ainsi démontrée.

**Étape 3 — Vérification.**
On vérifie en développant à nouveau : $(x-2)(x-3) = x^2 - 3x - 2x + 6 = x^2 - 5x + 6$. L'expression obtenue est bien développée et réduite.

> **Conclusion.** L'expression développée et réduite est $\boxed{x^2-5x+6}$.`,
    r`**Étape 1 — Élever au carré.**
On suppose $\sqrt{2} = \frac{p}{q}$ avec $p$, $q$ premiers entre eux. Alors $2 = \frac{p^2}{q^2}$, donc $p^2 = 2q^2$ : $p^2$ est pair. La proposition A est vraie.

**Étape 2 — Utiliser la parité.**
Si $p^2$ est pair, alors $p$ est pair : la proposition B est fausse. On écrit $p = 2k$, d'où $4k^2 = 2q^2$ et $q^2 = 2k^2$. Ainsi $q^2$ est pair, donc $q$ est pair : la proposition C est vraie.

**Étape 3 — Identifier la contradiction.**
$p$ et $q$ sont tous deux pairs, donc $2$ les divise tous les deux, ce qui contredit le choix de $p$ et $q$ premiers entre eux. La proposition D est fausse : on ne conclut pas qu'ils sont premiers entre eux, c'est l'hypothèse de départ. Donc $\sqrt{2}$ n'est pas rationnel.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On peut écrire $p^2 = 2q^2$, ce qui montre que $p^2$ est pair. » et la proposition C : « En écrivant $p = 2k$, on obtient $q^2 = 2k^2$, donc $q$ est pair. ».`,
    r`**Étape 1 — Étudier le premier cas.**
Si $n = 3k+1$, alors
$$n^2 = 9k^2+6k+1 = 3(3k^2+2k)+1.$$
Le reste de la division euclidienne de $n^2$ par $3$ est donc $1$.

**Étape 2 — Étudier le second cas.**
Si $n = 3k+2$, alors
$$n^2 = 9k^2+12k+4 = 3(3k^2+4k+1)+1.$$
Le reste de la division euclidienne de $n^2$ par $3$ est encore $1$.

**Étape 3 — Conclure la contraposée.**
Dans les deux cas, $n^2$ n'est pas divisible par $3$. On a donc montré que si $3$ ne divise pas $n$, alors $3$ ne divise pas $n^2$ : par contraposée, si $3$ divise $n^2$, alors $3$ divise $n$.

> **Conclusion.** Dans les deux cas, le reste est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la méthode par contraposée.**
Pour prouver $P \Rightarrow Q$ par contraposée, on démontre $\neg Q \Rightarrow \neg P$ : on suppose $\neg Q$ et, par un calcul direct, on établit $\neg P$. Aucune contradiction n'est cherchée.

**Étape 2 — Rappeler le raisonnement par l'absurde.**
Pour prouver $P \Rightarrow Q$ par l'absurde, on suppose $P$ et $\neg Q$, puis on en déduit deux énoncés incompatibles $R$ et $\neg R$. La proposition B résume exactement ces deux méthodes.

**Étape 3 — Éliminer les autres propositions.**
A et C confondent les hypothèses des deux méthodes ; D décrit une démarche incorrecte où l'on suppose $\neg P$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « La contraposée suppose $\neg Q$ et aboutit directement à $\neg P$, tandis que l'absurde suppose $P$ et $\neg Q$ et aboutit à une contradiction. »`,
    r`**Étape 1 — Ce que permet la forme $\frac{p}{q}$.**
Tout rationnel s'écrit $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, mais on peut toujours choisir une écriture où $p$ et $q$ sont premiers entre eux (fraction irréductible). C'est cette hypothèse de coprimalité qui rend la contradiction possible.

**Étape 2 — Où intervient la coprimalité.**
En supposant $\sqrt{2} = \frac{p}{q}$ avec $p$ et $q$ premiers entre eux, on obtient $p^2 = 2q^2$, puis $p$ pair et $q$ pair. Donc $2$ divise $p$ et $q$, ce qui contredit précisément le fait que $p$ et $q$ sont premiers entre eux. Sans cette condition, on ne peut pas conclure à une contradiction.

**Étape 3 — Répondre.**
L'affirmation qui omet la condition sur $p$ et $q$ est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Mettre en place la contraposée.**
L'énoncé est : si $4$ divise $n^2$, alors $n$ est pair. Sa contraposée est : si $n$ est impair, alors $4$ ne divise pas $n^2$. On suppose donc $n$ impair, ce qui rend A vraie.

**Étape 2 — Rédiger le calcul.**
Avec $n = 2k+1$,
$$n^2 = 4k^2+4k+1 = 4(k^2+k)+1.$$
Le reste de la division par $4$ est $1$, donc $4$ ne divise pas $n^2$ : B est vraie.

**Étape 3 — Éliminer C et D.**
C énonce la réciproque (« $n$ pair donc $n^2$ divisible par $4$ »), ce n'est pas la contraposée. D prouve aussi cette réciproque en écrivant $n = 2k$ ; cela ne démontre pas l'énoncé demandé, où $n$ pair est la conclusion. C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On peut raisonner par contraposée en supposant que $n$ est impair. » et la proposition B : « Si $n = 2k+1$, alors $n^2 = 4k^2+4k+1 = 4(k^2+k)+1$, qui n'est pas divisible par $4$. ».`,
    r`**Étape 1 — Calculer les restes de $n^2$ modulo $5$.**
Les restes possibles de $n$ sont $1$, $2$, $3$ et $4$. On calcule leurs carrés :
$$1^2 = 1, \qquad 2^2 = 4, \qquad 3^2 = 9 \equiv 4 \pmod{5}, \qquad 4^2 = 16 \equiv 1 \pmod{5}.$$

**Étape 2 — Identifier les restes distincts.**
Les restes possibles de $n^2$ dans la division par $5$ sont donc $1$ et $4$ : en particulier, $n^2$ n'est jamais divisible par $5$. La contraposée est ainsi démontrée : si $5$ ne divise pas $n$, alors $5$ ne divise pas $n^2$. Donc si $5$ divise $n^2$, alors $5$ divise $n$.

**Étape 3 — Calculer la somme demandée.**
La somme des restes distincts est $1 + 4 = 5$.

> **Conclusion.** La somme des restes distincts possibles est $\boxed{5}$.`,
    r`**Étape 1 — Analyser l'hypothèse.**
On suppose par l'absurde qu'il existe un rationnel $r > 0$ plus petit que tous les autres rationnels strictement positifs. Pour obtenir une contradiction, il faut construire un rationnel strictement positif strictement inférieur à $r$.

**Étape 2 — Vérifier la construction de B.**
Comme $r > 0$, le nombre $\frac{r}{2}$ est strictement positif et $\frac{r}{2} < r$. De plus, le quotient de deux rationnels est rationnel, donc $\frac{r}{2} \in \mathbb{Q}$. Cela contredit la minimalité de $r$ : B est correcte.

**Étape 3 — Éliminer les autres propositions.**
A donne $2r > r$, qui ne contredit pas la minimalité. C propose $r-1$, qui peut être négatif ou nul (par exemple si $r \le 1$) et n'est donc pas un rationnel strictement positif plus petit. D propose $\sqrt{r}$, qui n'est pas toujours rationnel (par exemple pour $r = 2$). Seule B aboutit à une contradiction.

> **Conclusion.** La bonne réponse est la proposition B : « On considère $\frac{r}{2}$, rationnel, strictement positif et strictement inférieur à $r$, ce qui contredit la minimalité de $r$. »`,
    r`**Étape 1 — Chercher une racine évidente.**
Dans $x^2-3x+2$, on remarque que $1^2 - 3 \times 1 + 2 = 1 - 3 + 2 = 0$, donc $1$ est racine. De même, $2^2 - 3 \times 2 + 2 = 4 - 6 + 2 = 0$, donc $2$ est racine.

**Étape 2 — Factoriser.**
Un trinôme $x^2+bx+c$ qui s'annule en $1$ et en $2$ se factorise en $(x-1)(x-2)$. En développant :
$$(x-1)(x-2) = x^2 - 2x - x + 2 = x^2 - 3x + 2.$$
La factorisation est donc $x^2-3x+2 = (x-1)(x-2)$.

**Étape 3 — Lien avec la contraposée.**
Si $x = 1$, alors $x^2-3x+2 = (x-1)(x-2) = 0 \times (-1) = 0$. La contraposée de « si $x^2-3x+2 \neq 0$, alors $x \neq 1$ » est bien vérifiée.

> **Conclusion.** L'expression factorisée est $\boxed{(x-1)(x-2)}$.`,
    r`**Étape 1 — Multiplier par $4$ pour faire apparaître un carré.**
Si $5$ divise $n^2+n+2$, alors $5$ divise $4(n^2+n+2)$. Or
$$4(n^2+n+2) = 4n^2+4n+8 = (2n+1)^2 + 7.$$
Donc $(2n+1)^2 \equiv -7 \equiv 3 \pmod{5}$.

**Étape 2 — Utiliser les carrés modulo $5$.**
Les carrés modulo $5$ sont $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 \equiv 4$, $3^2 \equiv 4$ et $4^2 \equiv 1$. Un carré n'est donc jamais congru à $3$ modulo $5$ : c'est une contradiction. La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car $(n+1)^2+1$ n'est pas toujours pair (pour $n = 1$, on obtient $5$). C est fausse car $2(n^2+n)+2-n^2 = n^2+2n+2 \neq n^2+n+2$. D est fausse : pour $k = 0$, $n = 0$ et $n^2+n+2 = 2$ n'est pas divisible par $5$.

> **Conclusion.** La bonne réponse est la proposition A : « On multiplie par $4$ : $(2n+1)^2+7$ est divisible par $5$, donc $(2n+1)^2 \equiv 3 \pmod{5}$, impossible car un carré est congru à $0$, $1$ ou $4$ modulo $5$. »`,
    r`**Étape 1 — Utiliser la contraposée.**
Si $n$ est pair, alors $n^2-1$ est impair, donc n'est pas divisible par $24$. Si $n$ est divisible par $3$, alors $n^2-1 \equiv -1 \equiv 2 \pmod{3}$, donc $n^2-1$ n'est pas divisible par $3$, a fortiori par $24$. Par contraposée, si $24$ divise $n^2-1$, alors $n$ n'est divisible ni par $2$ ni par $3$ : $n$ est premier avec $6$.

**Étape 2 — Lister les entiers de $1$ à $30$ premiers avec $6$.**
Ces entiers sont $1$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $25$ et $29$.

**Étape 3 — Vérifier la réciproque et compter.**
Pour chacun de ces entiers, $n$ est impair donc $n^2 \equiv 1 \pmod{8}$, et $n$ n'est pas divisible par $3$ donc $n^2 \equiv 1 \pmod{3}$. Comme $8$ et $3$ sont premiers entre eux, $n^2 \equiv 1 \pmod{24}$, soit $24$ divise $n^2-1$. Il y a donc exactement $10$ entiers qui conviennent ($1$ donne $n^2-1 = 0$, divisible par $24$).

> **Conclusion.** Il y a $\boxed{10}$ entiers $n$ compris entre $1$ et $30$ tels que $24$ divise $n^2-1$.`,
    r`**Étape 1 — Élever au carré.**
On suppose $\sqrt{3} = \frac{p}{q}$ avec $p$, $q$ premiers entre eux. Alors $3 = \frac{p^2}{q^2}$, donc $p^2 = 3q^2$ : $3$ divise $p^2$. Si $p$ n'était pas divisible par $3$, il s'écrirait $p = 3k+1$ ou $p = 3k+2$, et $p^2$ aurait pour reste $1$ modulo $3$, ce qui est absurde. Donc $3$ divise $p$ : A est vraie.

**Étape 2 — En déduire la divisibilité de $q$.**
On écrit $p = 3k$. Alors $9k^2 = 3q^2$, soit $q^2 = 3k^2$. Donc $3$ divise $q^2$, puis $3$ divise $q$ par le même argument. B est vraie.

**Étape 3 — Conclure et éliminer C.**
$3$ divise $p$ et $q$, ce qui contredit le fait que $p$ et $q$ sont premiers entre eux : D est vraie. C est fausse car c'est justement la divisibilité de $p$ par $3$ que l'on vient d'établir. Donc $\sqrt{3}$ n'est pas rationnel.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On obtient $p^2 = 3q^2$, donc $3$ divise $p^2$, puis $3$ divise $p$. », la proposition B : « En écrivant $p = 3k$, on obtient $q^2 = 3k^2$, donc $3$ divise $q$. » et la proposition D : « On aboutit à ce que $3$ divise à la fois $p$ et $q$, ce qui contredit l'hypothèse que $p$ et $q$ sont premiers entre eux. ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $\sqrt{2}+\sqrt{3}$ soit rationnel : il existe $r \in \mathbb{Q}$ tel que $\sqrt{2}+\sqrt{3} = r$. En élevant au carré :
$$r^2 = (\sqrt{2}+\sqrt{3})^2 = 2 + 3 + 2\sqrt{6} = 5 + 2\sqrt{6}.$$

**Étape 2 — En déduire que $\sqrt{6}$ serait rationnel.**
On isole la racine : $\sqrt{6} = \frac{r^2-5}{2}$. Comme $r \in \mathbb{Q}$, le membre de droite est rationnel, donc $\sqrt{6}$ serait rationnel.

**Étape 3 — Montrer que $\sqrt{6}$ n'est pas rationnel.**
Supposons $\sqrt{6} = \frac{p}{q}$ avec $p$, $q$ premiers entre eux. Alors $p^2 = 6q^2 = 2 \times 3q^2$, donc $p^2$ est divisible par $2$ et par $3$ : $p$ est divisible par $2$ et par $3$. En écrivant $p = 6k$, on obtient $36k^2 = 6q^2$, soit $q^2 = 6k^2$, donc $q$ est aussi divisible par $2$ et par $3$, en contradiction avec la coprimalité de $p$ et $q$. Ainsi $\sqrt{6}$ est irrationnel, ce qui contredit l'étape 2.

> **Conclusion.** Le nombre $\sqrt{2}+\sqrt{3}$ n'est pas rationnel : la réponse est « non ».`,
  ],
  "1re-logique-p3-s3": [
    r`**Étape 1 — Identifier le rôle de chaque cas.**
Pour prouver que $n(n+1)$ est pair pour tout entier $n$, un partage exhaustif doit couvrir tous les entiers : soit $n$ est pair, soit $n$ est impair. La proposition A est donc la bonne réponse.

**Étape 2 — Vérifier que ce partage permet de conclure.**
Si $n$ est pair, $n=2k$, alors $n(n+1)=2k(n+1)$ est pair. Si $n$ est impair, $n+1$ est pair, donc $n(n+1)$ est encore pair. Les deux cas sont traités.

**Étape 3 — Éliminer les autres propositions.**
B oublie les entiers ni pairs ni multiples de $3$, comme $n=1$ ou $n=5$. C oublie $n=0$, qui n'est ni positif ni négatif. D ne couvre que les entiers pairs.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ est pair ou $n$ est impair. »`,
    r`**Étape 1 — Déterminer le signe de chaque expression.**
Lorsque $-1 \le x \le 3$, on a $x+1 \ge 0$ et $x-3 \le 0$. Donc $\lvert x+1 \rvert = x+1$ et $\lvert x-3 \rvert = 3-x$.

**Étape 2 — Additionner les deux expressions.**
On obtient
$$\lvert x+1 \rvert + \lvert x-3 \rvert = (x+1)+(3-x) = 4.$$
La somme est donc constante, égale à $4$, sur tout l'intervalle $-1 \le x \le 3$.

**Étape 3 — Situer ce résultat dans la démonstration.**
Pour $x \le -1$, la somme vaut $-2x+2 \ge 4$ ; pour $x \ge 3$, elle vaut $2x-2 \ge 4$. Le cas central donne bien la valeur $4$, qui est aussi le minimum de la somme.

> **Conclusion.** Sur $-1 \le x \le 3$, la somme vaut $\boxed{4}$.`,
    r`**Étape 1 — Traiter le cas où $n$ est pair.**
Si $n=2k$, alors $n^2+n = n(n+1) = 2k(2k+1)$ est pair : dans ce cas, la propriété est vraie.

**Étape 2 — Examiner les entiers qui ne sont pas pairs.**
Les entiers restants sont les entiers impairs. Si $n=2k+1$, alors $n+1=2k+2=2(k+1)$ est pair, donc $n(n+1)=(2k+1)\times 2(k+1)$ est pair.

**Étape 3 — Conclure sur l'affirmation.**
Le cas $n$ pair ne couvre pas les entiers impairs : il faut aussi traiter le cas $n$ impair pour que le partage soit exhaustif. Étudier un seul cas ne suffit donc pas.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Analyser le partage de l'élève.**
L'élève a séparé les réels en deux catégories : ceux qui sont strictement négatifs ($x<0$) et ceux qui sont strictement positifs ($x>0$).

**Étape 2 — Chercher les réels oubliés.**
Le réel $x=0$ n'est ni strictement négatif ni strictement positif : il n'appartient à aucun des deux cas. Le partage n'est donc pas exhaustif et la proposition D est fausse.

**Étape 3 — Identifier la bonne proposition.**
Les réels $x<0$ et $x>0$ sont déjà traités par l'élève (propositions A et B) : ce ne sont pas des cas oubliés. Le seul cas manquant est $x=0$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 0$ ».`,
    r`**Étape 1 — Remplacer $n$ par $2k+1$.**
Si $n$ est impair, on écrit $n=2k+1$ avec $k$ entier. Alors
$$n^2+3n = n(n+3) = (2k+1)(2k+4).$$

**Étape 2 — Faire apparaître un facteur $2$.**
Comme $2k+4 = 2(k+2)$, on obtient
$$n^2+3n = 2(2k+1)(k+2).$$
Le produit est de la forme $2K$ avec $K=(2k+1)(k+2)$ entier : il est pair.

**Étape 3 — Éliminer les autres écritures.**
Pour $k=0$, on a $n=1$ et $n^2+3n = 4$. A donne $3$, B donne $0$ et C donne $2$ : ces trois écritures sont fausses. Seule D donne $2 \times 1 \times 2 = 4$.

> **Conclusion.** La bonne réponse est la proposition D : « $n^2+3n=2(2k+1)(k+2)$ ».`,
    r`**Étape 1 — Rappeler ce qu'est un partage exhaustif.**
Un partage de $\mathbb{R}$ est exhaustif si tout réel vérifie au moins l'une des deux conditions proposées.

**Étape 2 — Examiner A et B pour le réel $0$.**
Pour A, tout réel est soit négatif ou nul, soit strictement positif : $0$ est dans le premier cas, donc A est exhaustif. Pour B, $0$ n'est ni strictement négatif ni strictement positif : B n'est pas exhaustif.

**Étape 3 — Examiner C et D.**
Pour C, tout réel est inférieur ou égal à $-1$, ou supérieur ou égal à $-1$ : les deux cas se recoupent en $-1$ mais couvrent $\mathbb{R}$, donc C est exhaustif. Pour D, le réel $-2$ (ainsi que $1$) n'appartient à aucun des deux cas : D n'est pas exhaustif.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \le 0$ ou $x > 0$ » et la proposition C : « $x \le -1$ ou $x \ge -1$ ».`,
    r`**Étape 1 — Traiter le cas $2x-1 \ge 0$.**
Si $2x-1 \ge 0$, alors $\lvert 2x-1 \rvert = 2x-1$. L'équation devient $2x-1=5$, donc $2x=6$ et $x=3$. On vérifie $2 \times 3 - 1 = 5 \ge 0$ : la solution $3$ est valable.

**Étape 2 — Traiter le cas $2x-1 < 0$.**
Si $2x-1 < 0$, alors $\lvert 2x-1 \rvert = -(2x-1) = 1-2x$. L'équation devient $1-2x=5$, donc $-2x=4$ et $x=-2$. On vérifie $2 \times (-2)-1 = -5 < 0$ : la solution $-2$ est valable.

**Étape 3 — Comparer les solutions.**
L'ensemble des solutions est $\{-2\,;\,3\}$. La plus grande est $3$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le signe de $x-3$ et de $x+1$.**
Si $x \le -1$, alors $x-3 \le -4 < 0$ et $x+1 \le 0$. Donc $\lvert x-3 \rvert = -(x-3) = 3-x$ et $\lvert x+1 \rvert = -(x+1) = -x-1$.

**Étape 2 — Additionner et réduire.**
On obtient
$$\lvert x-3 \rvert + \lvert x+1 \rvert = (3-x)+(-x-1) = -2x+2.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=-2$, la formule donne $-2 \times (-2)+2 = 6$, et directement $\lvert -5 \rvert + \lvert -1 \rvert = 5+1 = 6$. De plus, pour $x \le -1$, on a $-2x+2 \ge 4$, ce qui confirme l'inégalité voulue dans ce cas.

> **Conclusion.** Pour $x \le -1$, on a $\boxed{-2x+2}$.`,
    r`**Étape 1 — Vérifier les deux cas annoncés.**
Pour $x \ge 1$, on a $x^2 - x = x(x-1) \ge 0$, donc l'inégalité est vraie : la proposition A est fausse. Pour $x \le 0$, on a $x^2 \ge 0$ et $0 \ge x$, donc $x^2 \ge x$ : le cas traité est correct, ce qui écarte aussi D.

**Étape 2 — Chercher les réels non couverts.**
Les cas $x \ge 1$ et $x \le 0$ ne recouvrent pas les réels strictement compris entre $0$ et $1$. Pour $x=\dfrac{1}{2}$ par exemple, $x^2=\dfrac{1}{4} < \dfrac{1}{2}=x$ : l'inégalité est fausse. Le partage n'est donc pas exhaustif.

**Étape 3 — Conclure sur la critique.**
La valeur $x=0$ est bien traitée dans le cas $x \le 0$, donc C est fausse. L'erreur est l'oubli de l'intervalle $0<x<1$, décrit par B.

> **Conclusion.** La bonne réponse est la proposition B : « Le partage oublie les réels tels que $0 < x < 1$, pour lesquels l'inégalité est fausse. »`,
    r`**Étape 1 — Rappeler la règle du partage.**
Pour une disjonction de cas, le partage doit être exhaustif : chaque possibilité entre dans au moins un cas. C'est exactement l'affirmation A, vraie.

**Étape 2 — Examiner le recoupement des cas.**
Les cas n'ont pas besoin d'être disjoints. Les cas $x \le 0$ et $x \ge 0$ se recoupent en $x=0$, qui est alors traité deux fois : c'est permis tant que ce recoupement ne contredit pas la conclusion. L'affirmation B est vraie.

**Étape 3 — Réfuter C et valider D.**
Traiter un seul cas ne prouve rien sur les autres cas, même s'ils se ressemblent : C est fausse. Une fois tous les cas établis, il faut une phrase de synthèse explicite, comme le demande D, qui est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un partage en cas doit être exhaustif : toute possibilité doit entrer dans au moins un cas. », la proposition B : « Deux cas peuvent se recouper sur une valeur frontière, comme $x=0$ dans les cas $x \le 0$ et $x \ge 0$. » et la proposition D : « Après avoir traité chaque cas jusqu'au bout, il faut rédiger une conclusion explicite. »`,
    r`**Étape 1 — Traiter le cas $x \le -3$.**
Alors $x+3 \le 0$ et $x-4 < 0$, donc $\lvert x+3 \rvert = -x-3$ et $\lvert x-4 \rvert = 4-x$. Ainsi $f(x) = (-x-3)-(4-x) = -7$.

**Étape 2 — Traiter le cas $-3 \le x \le 4$.**
Alors $x+3 \ge 0$ et $x-4 \le 0$, donc $f(x) = (x+3)-(4-x) = 2x-1$. Cette expression croît de $f(-3)=-7$ à $f(4)=7$.

**Étape 3 — Traiter le cas $x \ge 4$.**
Alors $x+3 > 0$ et $x-4 \ge 0$, donc $f(x) = (x+3)-(x-4) = 7$.

**Étape 4 — Comparer les trois cas.**
Sur $\mathbb{R}$, $f(x)$ vaut $-7$, puis varie entre $-7$ et $7$, puis vaut $7$. La valeur maximale est donc $7$, atteinte pour tout $x \ge 4$.

> **Conclusion.** La valeur maximale de $f$ sur $\mathbb{R}$ est $\boxed{7}$.`,
    r`**Étape 1 — Traiter le cas $x < -2$.**
Alors $x-2 < 0$ et $x+2 < 0$, donc $\lvert x-2 \rvert + \lvert x+2 \rvert = (2-x)+(-x-2) = -2x$. Comme $x < -2$, on a $-2x > 4$ : la somme ne vaut pas $4$.

**Étape 2 — Traiter le cas $-2 \le x \le 2$.**
Alors $x-2 \le 0$ et $x+2 \ge 0$, donc la somme vaut $(2-x)+(x+2) = 4$. Tous les réels de $[-2\,;\,2]$ vérifient donc l'égalité.

**Étape 3 — Traiter le cas $x > 2$.**
Alors $x-2 > 0$ et $x+2 > 0$, donc la somme vaut $(x-2)+(x+2) = 2x > 4$ : l'égalité est fausse.

**Étape 4 — Conclure.**
L'égalité est vraie exactement pour $-2 \le x \le 2$, ce qui est bien l'équivalence annoncée.

> **Conclusion.** L'équivalence est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Couper $\mathbb{R}$ aux points $1$, $2$ et $3$.**
Les quatre cas sont $x \le 1$, $1 \le x \le 2$, $2 \le x \le 3$ et $x \ge 3$. Ils sont exhaustifs et se recoupent seulement aux bornes.

**Étape 2 — Exprimer $f(x)$ sans valeur absolue dans chaque cas.**
- Si $x \le 1$ : $f(x) = (1-x)+(2-x)+(3-x) = 6-3x \ge 3$.
- Si $1 \le x \le 2$ : $f(x) = (x-1)+(2-x)+(3-x) = 4-x$, qui décroît de $3$ à $2$.
- Si $2 \le x \le 3$ : $f(x) = (x-1)+(x-2)+(3-x) = x$, qui croît de $2$ à $3$.
- Si $x \ge 3$ : $f(x) = (x-1)+(x-2)+(x-3) = 3x-6 \ge 3$.

**Étape 3 — Conclure.**
La plus petite valeur obtenue est $2$, atteinte en $x=2$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{2}$.`,
    r`**Étape 1 — Factoriser et traiter la parité.**
On a $n^3-n = n(n-1)(n+1) = (n-1)n(n+1)$. Si $n$ est pair, $n$ est divisible par $2$ ; si $n$ est impair, $n-1$ et $n+1$ sont pairs. Dans tous les cas, le produit est pair.

**Étape 2 — Traiter le reste modulo $3$.**
Parmi les trois entiers consécutifs $n-1$, $n$, $n+1$, l'un est divisible par $3$ : si $n \equiv 0$, c'est $n$ ; si $n \equiv 1$, c'est $n-1$ ; si $n \equiv 2$, c'est $n+1$. Donc $n^3-n$ est divisible par $3$.

**Étape 3 — Conclure modulo $6$.**
Le produit est divisible par $2$ et par $3$, qui sont premiers entre eux, donc par $6$. Le reste de la division euclidienne de $n^3-n$ par $6$ est donc toujours $0$.

**Étape 4 — Éliminer les autres propositions.**
La proposition A est la seule compatible avec ce résultat : les restes $2$ ou $3$ n'apparaissent jamais. Pour $n=2$, $n^3-n=6$, de reste $0$.

> **Conclusion.** La bonne réponse est la proposition A : « Il est toujours égal à $0$. »`,
    r`**Étape 1 — Étudier le signe de $x^2-2x$.**
Pour $0 \le x \le 2$, on factorise $x^2-2x = x(x-2)$. Comme $x \ge 0$ et $x-2 \le 0$, le produit est négatif ou nul : $x^2-2x \le 0$.

**Étape 2 — Retirer la valeur absolue.**
Pour un réel négatif ou nul $u$, $\lvert u \rvert = -u$. Ainsi, sur $[0\,;\,2]$,
$$f(x) = \lvert x^2-2x \rvert = -(x^2-2x) = 2x-x^2.$$

**Étape 3 — Vérifier.**
Pour $x=1$, la formule donne $2-1=1$, et $\lvert 1-2 \rvert = 1$. Pour $x=0$ et $x=2$, on obtient $0$, ce qui correspond à $\lvert 0 \rvert = 0$ dans les deux cas.

> **Conclusion.** Pour $0 \le x \le 2$, on a $\boxed{2x-x^2}$.`,
    r`**Étape 1 — Valider A.**
Parmi trois entiers consécutifs, l'un est pair et l'un est divisible par $3$. Donc $n(n+1)(n+2)$ est divisible par $2$ et par $3$, premiers entre eux, donc par $6$. A est vraie.

**Étape 2 — Valider B.**
Si $n=2k$, alors $n^2=4k^2 \equiv 0 \pmod 4$. Si $n=2k+1$, alors $n^2=4k^2+4k+1=4(k^2+k)+1 \equiv 1 \pmod 4$. B est vraie.

**Étape 3 — Valider C et réfuter D.**
On a $n^2+n=n(n+1)$ pair, donc $n^2+n+1$ est impair : C est vraie. Pour $n=2$, $n^3-n=8-2=6$ n'est pas divisible par $4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n(n+1)(n+2)$ est divisible par $6$. », la proposition B : « $n^2$ est congru à $0$ ou à $1$ modulo $4$. » et la proposition C : « $n^2+n+1$ est impair. ».`,
    r`**Étape 1 — Poser $u = \lvert x \rvert$.**
L'équation s'écrit $\lvert u-2 \rvert = 1$ avec $u = \lvert x \rvert \ge 0$. Or $\lvert u-2 \rvert = 1$ équivaut à $u-2=1$ ou $u-2=-1$, c'est-à-dire $u=3$ ou $u=1$. Ces deux valeurs sont bien positives.

**Étape 2 — Revenir à $x$.**
L'équation $\lvert x \rvert = 3$ donne $x=3$ ou $x=-3$. L'équation $\lvert x \rvert = 1$ donne $x=1$ ou $x=-1$.

**Étape 3 — Compter et vérifier.**
Les solutions sont $-3$, $-1$, $1$ et $3$, soit quatre solutions distinctes. On vérifie par exemple $x=1$ : $\lvert \lvert 1 \rvert - 2 \rvert = \lvert 1-2 \rvert = 1$. De même pour les trois autres valeurs.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions réelles.`,
    r`**Étape 1 — Traiter le cas $x \ge 1$.**
Alors $\lvert x-1 \rvert = x-1$, donc $f(x) = x^2+x-1$. Sur $[1\,;\,+\infty[$, les fonctions $x^2$ et $x-1$ sont croissantes, donc $f(x) \ge f(1) = 1$.

**Étape 2 — Traiter le cas $x < 1$.**
Alors $\lvert x-1 \rvert = 1-x$, donc
$$f(x) = x^2-x+1 = \left(x-\dfrac{1}{2}\right)^2 + \dfrac{3}{4}.$$
Un carré est positif ou nul, donc $f(x) \ge \dfrac{3}{4}$, avec égalité pour $x=\dfrac{1}{2}$, qui appartient bien à l'intervalle $x < 1$.

**Étape 3 — Comparer et éliminer.**
Comme $\dfrac{3}{4} < 1$, le minimum global vaut $\dfrac{3}{4}$. La valeur $1$ est seulement $f(1)$, la valeur $0$ n'est jamais atteinte, et $\dfrac{1}{2}$ est l'abscisse du minimum, pas la valeur minimale.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{3}{4}$ ».`,
    r`**Étape 1 — Cas $x \le -\dfrac{1}{2}$.**
Alors $x-2 < 0$ et $2x+1 \le 0$, donc $f(x) = (2-x)+(-2x-1) = 1-3x$. Cette expression décroît quand $x$ augmente, donc sur cet intervalle $f(x) \ge f\left(-\dfrac{1}{2}\right) = \dfrac{5}{2}$.

**Étape 2 — Cas $-\dfrac{1}{2} \le x \le 2$.**
Alors $x-2 \le 0$ et $2x+1 \ge 0$, donc $f(x) = (2-x)+(2x+1) = x+3$. Sur cet intervalle, $f(x)$ croît de $f\left(-\dfrac{1}{2}\right) = \dfrac{5}{2}$ jusqu'à $f(2) = 5$.

**Étape 3 — Cas $x \ge 2$.**
Alors $x-2 \ge 0$ et $2x+1 > 0$, donc $f(x) = (x-2)+(2x+1) = 3x-1 \ge 3 \times 2 - 1 = 5$.

**Étape 4 — Conclure.**
Dans les trois cas, $f(x) \ge \dfrac{5}{2}$, et l'égalité est atteinte pour $x=-\dfrac{1}{2}$. Le minimum vaut donc $\dfrac{5}{2} = 2.5$.

> **Conclusion.** La valeur minimale de $f$ sur $\mathbb{R}$ est $\boxed{2.5}$.`,
    r`**Étape 1 — Montrer que $24$ convient.**
Parmi les quatre entiers consécutifs $n$, $n+1$, $n+2$, $n+3$, deux sont pairs ; parmi deux entiers pairs consécutifs, l'un est divisible par $4$, donc le produit est divisible par $2 \times 4 = 8$. Par ailleurs, parmi $n$, $n+1$, $n+2$, l'un est divisible par $3$. Comme $8$ et $3$ sont premiers entre eux, $P(n)$ est divisible par $24$.

**Étape 2 — Montrer que $24$ est le plus grand possible.**
Pour $n=1$, on a $P(1) = 1 \times 2 \times 3 \times 4 = 24$. Si un entier $d$ divise $P(n)$ pour tout entier $n$, il divise en particulier $P(1)=24$, donc $d \le 24$.

**Étape 3 — Conclure.**
Le plus grand entier naturel qui divise tous les $P(n)$ est donc $24$.

> **Conclusion.** Le plus grand entier naturel $d$ cherché est $\boxed{24}$.`,
  ],
  "1re-logique-p4-s0": [
    r`**Étape 1 — Identifier les rôles de $P$ et de $Q$.**
Dans l'implication $P \Rightarrow Q$, $P$ est l'hypothèse et $Q$ la conclusion. La réciproque consiste à échanger ces deux rôles.

**Étape 2 — Écrire la réciproque.**
En échangeant $P$ et $Q$, on obtient $Q \Rightarrow P$.

**Étape 3 — Éliminer les autres propositions.**
A est l'implication contraposée de la réciproque, C est la contraposée de l'implication initiale, et D est l'équivalence des deux propositions, qui exige les deux implications à la fois.

> **Conclusion.** La bonne réponse est la proposition B : « $Q \Rightarrow P$ ».`,
    r`**Étape 1 — Traduire la formulation.**
« Pour que $Q$, il suffit que $P$ » signifie que la réalisation de $P$ garantit celle de $Q$. Autrement dit, $P$ est une condition suffisante de $Q$.

**Étape 2 — Comparer avec l'implication proposée.**
Cette phrase traduit donc $P \Rightarrow Q$, et non $Q \Rightarrow P$. L'implication $Q \Rightarrow P$ correspondrait à « pour que $Q$, il faut que $P$ ».

**Étape 3 — Vérifier sur un exemple.**
« Pour qu'un entier soit divisible par $6$, il suffit qu'il soit divisible par $12$ » est vrai, car $12 \Rightarrow 6$. En revanche, $n = 6$ montre que « divisible par $6$ donc divisible par $12$ » est faux. L'affirmation de l'énoncé est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication initiale est $x \geq 3 \Rightarrow x^2 \geq 9$. Sa réciproque est $x^2 \geq 9 \Rightarrow x \geq 3$.

**Étape 2 — Chercher un contre-exemple.**
Un contre-exemple doit vérifier $x^2 \geq 9$ sans vérifier $x \geq 3$. Pour $x = -3$, on a $x^2 = 9 \geq 9$, mais $-3 < 3$. Donc la réciproque est fausse.

**Étape 3 — Éliminer les autres valeurs.**
$x = 3$ vérifie aussi $x \geq 3$, donc ne contredit pas la réciproque. Pour $x = 2$ et $x = 0$, on a $x^2 = 4$ et $x^2 = 0$, tous deux strictement inférieurs à $9$ : l'hypothèse de la réciproque n'est pas satisfaite.

> **Conclusion.** La bonne réponse est la proposition A : « $x = -3$ ».`,
    r`**Étape 1 — Relier condition suffisante et implication.**
Dire que $P$ est une condition suffisante de $Q$ signifie que si $P$ est vraie, alors $Q$ est vraie : $P \Rightarrow Q$.

**Étape 2 — Conclure sur le mot à compléter.**
Comme l'énoncé suppose $P \Rightarrow Q$ vraie, $P$ est bien une condition suffisante de $Q$. Le mot attendu est donc « suffisante ».

**Étape 3 — Éviter la confusion.**
Une condition nécessaire de $Q$ serait une proposition $R$ telle que $Q \Rightarrow R$. Ici, c'est $Q$ qui est une condition nécessaire de $P$, et non $P$ qui serait une condition nécessaire de $Q$ en général.

> **Conclusion.** La réponse est « suffisante ».`,
    r`**Étape 1 — Traduire chaque formulation.**
A « Pour que $Q$, il faut que $P$ » signifie $Q \Rightarrow P$. B « $P$ si $Q$ » signifie $Q \Rightarrow P$. C « $Q$ seulement si $P$ » signifie $Q \Rightarrow P$. D « Pour que $Q$, il suffit que $P$ » signifie $P \Rightarrow Q$.

**Étape 2 — Choisir la bonne traduction.**
Seule la proposition D donne l'implication $P \Rightarrow Q$.

**Étape 3 — Vérifier avec un exemple.**
Pour que $n$ soit divisible par $6$, il suffit que $n$ soit divisible par $12$ : c'est vrai. En revanche, « pour que $n$ soit divisible par $6$, il faut que $n$ soit divisible par $12$ » est faux, car $n = 6$ est divisible par $6$ sans l'être par $12$.

> **Conclusion.** La bonne réponse est la proposition D : « Pour que $Q$, il suffit que $P$. ».`,
    r`**Étape 1 — Traduire les conditions.**
La proposition A signifie $P \Rightarrow Q$ : elle est vraie. La proposition B signifie aussi $P \Rightarrow Q$ : elle est vraie.

**Étape 2 — Étudier les deux dernières formulations.**
La proposition C, « $P$ seulement si $Q$ », signifie $P \Rightarrow Q$ : elle est vraie. La proposition D, « $P$ si $Q$ », signifie $Q \Rightarrow P$, ce qui est la réciproque et non l'implication demandée : elle est fausse.

**Étape 3 — Rassembler les bonnes réponses.**
Seules les propositions A, B et C traduisent $P \Rightarrow Q$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ est une condition suffisante de $Q$. », la proposition B : « $Q$ est une condition nécessaire de $P$. » et la proposition C : « $P$ seulement si $Q$. ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication est : si $n$ est divisible par $6$, alors $n$ est divisible par $3$. Sa réciproque est : si $n$ est divisible par $3$, alors $n$ est divisible par $6$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $n = 3$. Il est divisible par $3$, mais pas par $6$. La réciproque est donc fausse.

**Étape 3 — Vérifier l'implication initiale.**
Si $n$ est divisible par $6$, alors $n = 6k = 3 \times (2k)$ est bien divisible par $3$. L'implication de départ est vraie, mais sa réciproque ne l'est pas.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Caractériser un contre-exemple.**
L'affirmation est l'implication « $n$ impair $\Rightarrow$ $n$ premier ». Un contre-exemple est donc un entier impair qui n'est pas premier.

**Étape 2 — Lister les entiers impairs de $1$ à $30$ non premiers.**
Les entiers impairs de $1$ à $30$ sont au nombre de $15$. Ceux qui ne sont pas premiers sont $1$, $9$, $15$, $21$, $25$ et $27$ : en effet, $9 = 3^2$, $15 = 3 \times 5$, $21 = 3 \times 7$, $25 = 5^2$ et $27 = 3^3$, tandis que $1$ n'est pas premier.

**Étape 3 — Compter.**
Il y a donc $6$ contre-exemples.

> **Conclusion.** Le nombre de contre-exemples est $\boxed{6}$.`,
    r`**Étape 1 — Traduire la proposition.**
« Pour qu'un quadrilatère soit un carré, il faut qu'il soit un rectangle » signifie : si le quadrilatère est un carré, alors c'est un rectangle. C'est l'implication carré $\Rightarrow$ rectangle.

**Étape 2 — Analyser sa vérité.**
Tout carré possède quatre angles droits, donc est un rectangle. L'implication est vraie. Elle exprime seulement une condition nécessaire : être rectangle est nécessaire pour être un carré.

**Étape 3 — Éliminer les autres propositions.**
A énonce la réciproque, fausse : un rectangle de longueur $3$ et de largeur $2$ n'est pas un carré. B confond réciproque et implication initiale. D transforme à tort l'implication en équivalence.

> **Conclusion.** La bonne réponse est la proposition C : « La proposition signifie que tout carré est un rectangle, et elle est vraie. ».`,
    r`**Étape 1 — Traduire l'affirmation.**
« Pour que $n$ soit divisible par $12$, il faut que $n$ soit divisible par $4$ » signifie : si $n$ est divisible par $12$, alors $n$ est divisible par $4$. La proposition A est donc vraie, tandis que la proposition B est fausse.

**Étape 2 — Étudier la réciproque.**
La réciproque est : si $n$ est divisible par $4$, alors $n$ est divisible par $12$. Elle est fausse : $n = 8$ est divisible par $4$ mais pas par $12$. La proposition C est vraie.

**Étape 3 — Écarter l'équivalence.**
L'implication et sa réciproque n'étant pas toutes deux vraies, on n'a pas d'équivalence : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle traduit l'implication : si $n$ est divisible par $12$, alors $n$ est divisible par $4$. » et la proposition C : « Sa réciproque est fausse ; $n = 8$ est un contre-exemple. ».`,
    r`**Étape 1 — Traduire la condition.**
La réciproque de l'implication est : si $x^2 \geq 4$, alors $x \geq 2$. On cherche les entiers $x \in [-20\,;\,20]$ qui vérifient $x^2 \geq 4$ sans vérifier $x \geq 2$.

**Étape 2 — Résoudre les inégalités.**
$x^2 \geq 4 \iff x \leq -2 \text{ ou } x \geq 2$. La condition « sans vérifier $x \geq 2$ » impose $x < 2$. En combinant les deux conditions, on obtient $x \leq -2$.

**Étape 3 — Compter dans l'intervalle.**
Les entiers de $[-20\,;\,20]$ tels que $x \leq -2$ vont de $-20$ à $-2$, soit $(-2) - (-20) + 1 = 19$ entiers.

> **Conclusion.** Le nombre d'entiers recherchés est $\boxed{19}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2 + m x + 1 = 0$, on a $\Delta = m^2 - 4$. Deux solutions réelles distinctes exigent $\Delta > 0$, soit $m^2 > 4$, donc $m < -2$ ou $m > 2$.

**Étape 2 — Tester la condition nécessaire annoncée.**
Elle affirme que deux solutions distinctes impliquent $m > 2$. C'est faux : pour $m = -3$, $\Delta = 5 > 0$, donc deux solutions réelles distinctes, alors que $-3 > 2$ est faux. C est exacte.

**Étape 3 — Éliminer les autres propositions.**
A oublie le cas $m < -2$. B prend $m = 0$ : alors $\Delta = -4 < 0$, donc aucune solution réelle ; ce n'est pas un contre-exemple. D prend $m = 2$ : il y a une solution double, l'hypothèse n'est pas vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « La proposition est fausse ; avec $m = -3$, l'équation admet deux solutions réelles distinctes alors que $m > 2$ est faux. ».`,
    r`**Étape 1 — Tester les deux premières implications.**
A : si $x^2 \geq 4$, alors $x \leq -2$. C'est faux : $x = 3$ donne $9 \geq 4$, mais $3 \leq -2$ est faux. B : si $x^2 < 9$, alors $-3 < x < 3$, donc $x < 3$. C'est vrai.

**Étape 2 — Tester les deux dernières implications.**
C : si $\lvert x \rvert > 1$, alors $\lvert x \rvert^2 > 1$, c'est-à-dire $x^2 > 1$ : c'est vrai. D : si $x \leq -2$, alors $x^2 \geq 4$, car la fonction carré est décroissante sur les réels négatifs : c'est vrai.

**Étape 3 — Conclure.**
Les implications vraies pour tout réel $x$ sont donc B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $x^2 < 9$, alors $x < 3$. », la proposition C : « Si $\lvert x \rvert > 1$, alors $x^2 > 1$. » et la proposition D : « Si $x \leq -2$, alors $x^2 \geq 4$. ».`,
    r`**Étape 1 — Caractériser un contre-exemple.**
L'implication est « $n$ non divisible par $3$ $\Rightarrow$ $n$ impair ». Un contre-exemple vérifie l'hypothèse sans vérifier la conclusion : $n$ n'est pas divisible par $3$ et $n$ est pair.

**Étape 2 — Compter les entiers pairs.**
Entre $1$ et $60$, il y a $30$ entiers pairs : $2, 4, \ldots, 60$.

**Étape 3 — Retirer les multiples de $3$.**
Parmi ces entiers pairs, ceux qui sont divisibles par $3$ sont les multiples de $6$ : $6, 12, \ldots, 60$, au nombre de $10$. Il reste donc $30 - 10 = 20$ entiers pairs non divisibles par $3$.

> **Conclusion.** Le nombre de contre-exemples est $\boxed{20}$.`,
    r`**Étape 1 — Analyser les implications entre propositions.**
A : si $P \Rightarrow Q$ et $Q \Rightarrow P$, alors $P$ et $Q$ ont la même valeur de vérité : vrai. B : la réciproque d'une implication vraie n'est pas toujours vraie, par exemple $x \geq 1 \Rightarrow x^2 \geq 1$ : faux.

**Étape 2 — Utiliser les définitions des conditions.**
C : condition nécessaire de $Q$ signifie $Q \Rightarrow P$ : vrai. D : condition suffisante de $Q$ signifie $P \Rightarrow Q$, donc $Q$ est nécessaire pour $P$ : vrai.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies, alors $P$ et $Q$ ont la même valeur de vérité. », la proposition C : « Si $P$ est une condition nécessaire de $Q$, alors $Q \Rightarrow P$ est vraie. » et la proposition D : « Si $P$ est une condition suffisante de $Q$, alors $Q$ est une condition nécessaire de $P$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2 + m x + m - 1 = 0$, on a $\Delta = m^2 - 4(m - 1) = m^2 - 4m + 4 = (m - 2)^2$. Pour tout réel $m$, $\Delta \geq 0$ : l'équation admet donc toujours au moins une solution réelle.

**Étape 2 — Simplifier l'implication.**
L'hypothèse est toujours vraie. L'implication « au moins une solution réelle $\Rightarrow$ $m \leq 0$ » est donc équivalente à la seule conclusion $m \leq 0$.

**Étape 3 — Éliminer les autres propositions.**
A est faux pour $m = 3$, où l'implication conduit à $3 \leq 0$, ce qui est faux. C et D ne donnent que des cas particuliers et oublient d'autres réels $m \leq 0$, par exemple $m = -1$.

> **Conclusion.** La bonne réponse est la proposition B : « exactement pour les réels $m \leq 0$ ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication initiale est : si $\lvert x - 1 \rvert \leq 2$, alors $x^2 \leq 9$. Sa réciproque est : si $x^2 \leq 9$, alors $\lvert x - 1 \rvert \leq 2$. Un contre-exemple doit donc vérifier $x^2 \leq 9$ sans vérifier $\lvert x - 1 \rvert \leq 2$.

**Étape 2 — Résoudre les deux conditions.**
$x^2 \leq 9 \iff -3 \leq x \leq 3$. De plus, $\lvert x - 1 \rvert > 2 \iff x - 1 < -2 \text{ ou } x - 1 > 2 \iff x < -1 \text{ ou } x > 3$.

**Étape 3 — Chercher les entiers.**
Dans $[-3\,;\,3]$, la condition $x < -1$ donne $x = -3$ et $x = -2$ ; la condition $x > 3$ ne donne aucun entier. Il y a donc $2$ contre-exemples.

> **Conclusion.** Le nombre d'entiers recherchés est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$x^2 \geq 2x \iff x(x - 2) \geq 0$. L'équivalence annoncée est fausse : $x = -1$ vérifie $1 \geq -2$ sans vérifier $x \geq 2$. La proposition A est vraie, la proposition C est fausse.

**Étape 2 — Vérifier l'implication directe.**
Si $x \geq 2$, alors $x \geq 0$ et $x - 2 \geq 0$, donc $x(x - 2) \geq 0$, soit $x^2 \geq 2x$ : la proposition B est vraie.

**Étape 3 — Corriger l'équivalence.**
Le tableau de signes montre que $x^2 \geq 2x \iff x \leq 0 \text{ ou } x \geq 2$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équivalence annoncée est fausse ; $x = -1$ est un contre-exemple. », la proposition B : « L'implication « si $x \geq 2$, alors $x^2 \geq 2x$ » est vraie. » et la proposition D : « L'équivalence correcte est : $x^2 \geq 2x \iff x \leq 0 \text{ ou } x \geq 2$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2 - m x + 4 = 0$, on a $\Delta = (-m)^2 - 4 \times 1 \times 4 = m^2 - 16$. L'équation admet deux solutions réelles distinctes si et seulement si $\Delta > 0$, c'est-à-dire $m^2 > 16$.

**Étape 2 — Résoudre l'inéquation.**
$m^2 > 16 \iff m < -4 \text{ ou } m > 4$, ce qui équivaut à $\lvert m \rvert > 4$.

**Étape 3 — Conclure sur l'implication.**
Ainsi, « deux solutions réelles distinctes » implique bien $\lvert m \rvert > 4$, et la réciproque est vraie aussi. L'affirmation est donc vraie pour tout réel $m$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier la condition sur le trinôme.**
Pour $m$ fixé, $x^2 + m x + 1 > 0$ pour tout réel $x$ si et seulement si le discriminant $\Delta = m^2 - 4$ est strictement négatif, c'est-à-dire $-2 < m < 2$. Notons $A$ cette condition et $B$ la condition $m > -2$.

**Étape 2 — Comparer les valeurs de vérité.**
Si $m < -2$, $A$ et $B$ sont fausses toutes les deux. Si $-2 < m < 2$, $A$ et $B$ sont vraies toutes les deux. Si $m \geq 2$, $A$ est fausse mais $B$ est vraie : l'équivalence est alors fausse. Le cas $m = -2$ donne $A$ et $B$ fausses.

**Étape 3 — Conclure.**
L'équivalence $A \iff B$ est vraie exactement lorsque $m < 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $m < 2$ ».`,
  ],
  "1re-logique-p4-s1": [
    r`**Étape 1 — Identifier le type d'inégalité.**
La proposition « $x \leq 3$ » signifie que $x$ est inférieur ou égal à $3$. Sa négation doit être vraie exactement lorsque $x$ n'est pas inférieur ou égal à $3$.

**Étape 2 — Échanger l'inégalité.**
La négation de $x \leq 3$ est $x > 3$ : l'inégalité large devient stricte et le sens s'inverse.

**Étape 3 — Éliminer les distracteurs.**
A donne $x < 3$, qui est faux pour $x = 3$ alors que $x \leq 3$ y est vrai ; B, $x \geq 3$, n'est pas la négation ; D, $x \neq 3$, est vrai pour $x = 5$, mais aussi pour $x = 1$, où $x \leq 3$ est vrai : ce n'est donc pas la négation.

> **Conclusion.** La bonne réponse est la proposition C : « $x > 3$ ».`,
    r`**Étape 1 — Reconnaître le quantificateur de départ.**
La proposition « il existe un réel $x$ tel que $x^2 = -1$ » commence par le quantificateur existentiel $\exists$.

**Étape 2 — Appliquer la règle de négation.**
La négation de « $\exists x \in \mathbb{R},\; P(x)$ » est « $\forall x \in \mathbb{R},\; \neg P(x)$ » : le quantificateur existentiel devient un quantificateur universel, sans changer l'ordre des quantificateurs.

**Étape 3 — Nier le prédicat.**
Ici $P(x)$ est « $x^2 = -1$ ». Sa négation est $x^2 \neq -1$. La négation complète s'écrit donc « pour tout réel $x$, $x^2 \neq -1$ », soit $\forall x \in \mathbb{R},\; x^2 \neq -1$.

> **Conclusion.** La négation commence par les mots « pour tout » : la réponse est « pour tout ».`,
    r`**Étape 1 — Écrire la négation de la proposition.**
La négation de « pour tout réel $x$, $x^2 \leq 10$ » est « il existe un réel $x$ tel que $x^2 > 10$ ». Un entier positif vérifiant $x^2 > 10$ est donc un contre-exemple qui montre que $P$ est fausse.

**Étape 2 — Tester les plus petits entiers positifs.**
Pour $x = 1$, $x^2 = 1 \leq 10$ ; pour $x = 2$, $x^2 = 4 \leq 10$ ; pour $x = 3$, $x^2 = 9 \leq 10$. Aucun de ces entiers ne convient.

**Étape 3 — Trouver le premier entier qui convient.**
Pour $x = 4$, $x^2 = 16 > 10$. Comme $x^2$ augmente avec $x$ pour $x > 0$, tous les entiers suivants conviennent aussi. Le plus petit entier positif solution est donc $4$.

**Étape 4 — Vérifier.**
$4^2 = 16 > 10$, alors que $3^2 = 9 \leq 10$ : la négation est vraie pour $x = 4$ et $3$ ne convient pas.

> **Conclusion.** Le plus petit entier positif qui convient est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître une conjonction.**
La proposition « $x \geq 5$ et $y < -1$ » est de la forme $A \land B$, avec $A$ : « $x \geq 5$ » et $B$ : « $y < -1$ ».

**Étape 2 — Appliquer la loi de De Morgan.**
La négation de $A \land B$ est $(\neg A) \lor (\neg B)$ : le « et » devient « ou ». De plus, $\neg(x \geq 5)$ est $x < 5$ et $\neg(y < -1)$ est $y \geq -1$. La négation est donc « $x < 5$ ou $y \geq -1$ ».

**Étape 3 — Éliminer les distracteurs.**
A garde le « et » ; C garde le « ou » mais se trompe dans les inégalités ($x \leq 5$ et $y > -1$) ; D inverse les rôles de $x$ et $y$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x < 5$ ou $y \geq -1$ ».`,
    r`**Étape 1 — Traduire l'énoncé en implication.**
La phrase « S'il pleut, alors je prends mon parapluie » est de la forme $P \Rightarrow Q$, avec $P$ : « il pleut » et $Q$ : « je prends mon parapluie ».

**Étape 2 — Appliquer la règle de négation.**
La négation de $P \Rightarrow Q$ est $P \land \neg Q$, soit « il pleut et je ne prends pas mon parapluie ». On garde l'hypothèse et on nie la conclusion : la négation d'une implication n'est pas une implication.

**Étape 3 — Éliminer les distracteurs.**
B nie à la fois l'hypothèse et la conclusion ; C s'écrit $\neg P \lor Q$ et est équivalente à l'implication de départ, pas à sa négation ; D remplace le « et » par « ou ». Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Il pleut et je ne prends pas mon parapluie. ».`,
    r`**Étape 1 — Énoncer la règle.**
Nier « $\forall x \in E,\; P(x)$ » donne « $\exists x \in E,\; \neg P(x)$ » ; nier « $\exists x \in E,\; P(x)$ » donne « $\forall x \in E,\; \neg P(x)$ » : les quantificateurs s'échangent et le prédicat est nié.

**Étape 2 — Vérifier chaque proposition.**
A : $\forall$ devient $\exists$ et $x^2 \geq 0$ devient $x^2 < 0$, c'est correct. B garde $\exists$ au lieu de $\forall$ : fausse. C garde $\forall$ au lieu de $\exists$ : fausse. D : $\exists$ devient $\forall$ et $x^2 = 2$ devient $x^2 \neq 2$, c'est correct. Seules A et D conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Négation de $\forall x \in \mathbb{R},\; x^2 \geq 0$ : $\exists x \in \mathbb{R},\; x^2 < 0$. » et la proposition D : « Négation de $\exists x \in \mathbb{R},\; x^2 = 2$ : $\forall x \in \mathbb{R},\; x^2 \neq 2$. ».`,
    r`**Étape 1 — Reconnaître la forme de la proposition.**
La proposition « $x \in [0\,;\,1] \Rightarrow x^2 \leq x$ » est une implication $P \Rightarrow Q$, avec $P$ : « $x \in [0\,;\,1]$ » et $Q$ : « $x^2 \leq x$ ».

**Étape 2 — Nier l'implication.**
La négation de $P \Rightarrow Q$ est $P \land \neg Q$ : on garde l'hypothèse $P$ telle quelle et on nie la conclusion $Q$. Ici $\neg Q$ est $x^2 > x$, car la négation de $x^2 \leq x$ est $x^2 > x$.

**Étape 3 — Conclure sur le connecteur.**
La négation s'écrit donc « $x \in [0\,;\,1]$ et $x^2 > x$ » : le connecteur manquant est « et ».

> **Conclusion.** Le mot qui complète les pointillés est « et ».`,
    r`**Étape 1 — Repérer les quantificateurs.**
La proposition est de la forme $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; P(x,y)$ avec $P(x,y)$ : « $y \geq x + 1$ ».

**Étape 2 — Appliquer la règle de négation.**
On remplace $\forall$ par $\exists$ et $\exists$ par $\forall$, sans changer l'ordre : la négation commence par « il existe un réel $x$ tel que, pour tout réel $y$ ». Le prédicat est nié : $\neg(y \geq x + 1)$ est $y < x + 1$.

**Étape 3 — Écrire la négation et éliminer les distracteurs.**
On obtient « il existe un réel $x$ tel que, pour tout réel $y$, on a $y < x + 1$ ». A garde $\forall x$ ; B garde deux quantificateurs existentiels ; C garde deux quantificateurs universels et l'inégalité non niée.

> **Conclusion.** La bonne réponse est la proposition D : « Il existe un réel $x$ tel que, pour tout réel $y$, on a $y < x + 1$. ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
La négation de « $x > 4$ ou $y \leq -2$ » est « $\neg(x > 4)$ et $\neg(y \leq -2)$ » : le « ou » devient « et ».

**Étape 2 — Nier chaque inégalité.**
$\neg(x > 4)$ est $x \leq 4$ et $\neg(y \leq -2)$ est $y > -2$. La négation correcte est donc « $x \leq 4$ et $y > -2$ ».

**Étape 3 — Comparer avec la proposition de l'énoncé.**
L'énoncé propose « $x \leq 4$ ou $y > -2$ » : les inégalités sont bien niées, mais le connecteur « ou » a été conservé au lieu de devenir « et ». C'est donc faux. Contre-exemple : pour $x = 5$ et $y = 0$, la proposition initiale est vraie (car $x > 4$), sa négation doit être fausse, or la proposition de l'énoncé est vraie (car $y > -2$).

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Comprendre « il existe un unique ».**
« Il existe un unique réel $x$ tel que $x^2 = 0$ » signifie qu'il existe au moins un tel réel et qu'il n'y en a pas deux distincts.

**Étape 2 — Nier l'unicité.**
La négation de « il existe un unique $x$ tel que $P(x)$ » est « il n'existe aucun $x$ tel que $P(x)$, ou il existe au moins deux $x$ distincts tels que $P(x)$ ». Les deux éventualités sont réunies par « ou ».

**Étape 3 — Éliminer les distracteurs.**
A et B ne donnent qu'une seule des deux éventualités ; D nie le prédicat mais garde l'existence et l'unicité, ce qui n'est pas la négation. Ici $x = 0$ est l'unique solution, donc la négation est fausse, mais la question porte sur sa forme.

> **Conclusion.** La bonne réponse est la proposition C : « Il n'existe aucun réel $x$ tel que $x^2 = 0$, ou il en existe au moins deux. ».`,
    r`**Étape 1 — Nier une implication et une conjonction.**
$\neg(P \Rightarrow Q)$ est $P \land \neg Q$ : la négation de $x \leq 2 \Rightarrow y > 1$ est $x \leq 2$ et $y \leq 1$ (A). $\neg(A \land B)$ est $(\neg A) \lor (\neg B)$ : celle de $x > 0$ et $y \leq 0$ est $x \leq 0$ ou $y > 0$ (B).

**Étape 2 — Nier deux quantificateurs.**
$\neg(\forall x,\; \exists y,\; y > x)$ est $\exists x,\; \forall y,\; y \leq x$ : C, qui garde $\exists y$, est fausse. Enfin $\neg(\exists x,\; \forall y,\; xy = 1)$ est $\forall x,\; \exists y,\; xy \neq 1$ : D est correcte.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Négation de $x \leq 2 \Rightarrow y > 1$ : $x \leq 2$ et $y \leq 1$. », la proposition B : « Négation de $x > 0$ et $y \leq 0$ : $x \leq 0$ ou $y > 0$. » et la proposition D : « Négation de $\exists x,\; \forall y,\; xy = 1$ : $\forall x,\; \exists y,\; xy \neq 1$. ».`,
    r`**Étape 1 — Écrire la négation.**
La négation de « $\forall n \in \mathbb{N},\; n^2 + n \text{ est pair}$ » est « $\exists n \in \mathbb{N},\; n^2 + n \text{ est impair}$ ». Pour savoir si cette négation est vraie, on cherche donc un entier naturel $n$ tel que $n^2 + n$ soit impair.

**Étape 2 — Factoriser et étudier la parité.**
On a $n^2 + n = n(n + 1)$ : c'est le produit de deux entiers consécutifs. Parmi deux entiers consécutifs, l'un est pair, donc le produit est toujours pair.

**Étape 3 — Conclure.**
Il n'existe aucun entier naturel $n$ tel que $n^2 + n$ soit impair : la négation écrite est donc fausse, et la proposition $P$ est vraie.

**Étape 4 — Vérifier sur deux exemples.**
$n = 3$ donne $9 + 3 = 12$, pair ; $n = 4$ donne $16 + 4 = 20$, pair.

> **Conclusion.** La négation est fausse : la réponse est « fausse ».`,
    r`**Étape 1 — Nier le quantificateur puis l'implication.**
La négation commence par $\exists x \in \mathbb{R}$ : D, qui garde $\forall$, est éliminée. $\neg(A \Rightarrow B)$ s'écrit $A \land \neg B$ : on garde $x^2 \geq 1$ et on nie « $x \geq 1$ ou $x \leq -1$ », ce qui donne $x < 1$ et $x > -1$ par De Morgan.

**Étape 2 — Assembler et comparer.**
La négation est $\exists x \in \mathbb{R},\; x^2 \geq 1 \text{ et } x < 1 \text{ et } x > -1$. C'est exactement C, et comme « $-1 < x < 1$ » équivaut à « $x > -1$ et $x < 1$ », A est équivalente aussi. B nie $x^2 \geq 1$ en $x^2 < 1$ et garde la disjonction : B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\exists x \in \mathbb{R},\; x^2 \geq 1 \text{ et } -1 < x < 1$ » et la proposition C : « $\exists x \in \mathbb{R},\; x^2 \geq 1 \text{ et } x < 1 \text{ et } x > -1$ ».`,
    r`**Étape 1 — Nier le quantificateur.**
La proposition commence par un quantificateur universel : sa négation commence par « il existe un réel $x$ tel que ». C, qui garde $\forall x$, est donc éliminée.

**Étape 2 — Nier l'implication.**
La négation de $A \Rightarrow B$ est $A \land \neg B$, et non $\neg A \land B$ ni $A \lor \neg B$. Avec $A$ : $x^2 = 1$ et $B$ : $x = 1$, on obtient $x^2 = 1$ et $x \neq 1$. B nie la mauvaise hypothèse.

**Étape 3 — Vérifier et choisir.**
La négation est donc $\exists x \in \mathbb{R},\; x^2 = 1 \text{ et } x \neq 1$ : c'est la proposition A. Elle est vraie pour $x = -1$, car $(-1)^2 = 1$ et $-1 \neq 1$. D utilise « ou » au lieu de « et ».

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\; x^2 = 1 \text{ et } x \neq 1$ ».`,
    r`**Étape 1 — Rappeler la négation d'une existence unique.**
La négation de « il existe un unique $x$ tel que $P(x)$ » est : « il n'existe aucun $x$ tel que $P(x)$, ou il existe au moins deux $x$ distincts tels que $P(x)$ ». Nier l'unicité, c'est dire que le nombre de solutions n'est pas exactement $1$.

**Étape 2 — Identifier l'entier demandé.**
Dans la seconde éventualité, « au moins deux » signifie deux ou plus de deux. Le nombre minimal de réels distincts à envisager est donc $2$.

**Étape 3 — Vérifier sur l'exemple.**
Ici $x^3 = 8$ équivaut à $x = 2$ : il y a exactement une solution. La négation de $P$ est donc fausse, ce qui est cohérent : il n'y a ni zéro ni au moins deux solutions.

> **Conclusion.** Les pointillés se complètent par « deux », c'est-à-dire $2$ : la réponse est « deux ».`,
    r`**Étape 1 — Vérifier A.**
La négation de « il existe un unique $x$ tel que $P(x)$ » est « aucun $x$ tel que $P(x)$, ou au moins deux $x$ distincts » : A est vraie.

**Étape 2 — Vérifier B.**
$\neg(\forall x,\; A \Rightarrow B)$ est $\exists x,\; A \land \neg B$ ; comme $\neg(-2 \leq x \leq 2)$ est $x \notin [-2\,;\,2]$, B est vraie.

**Étape 3 — Réfuter C et D.**
Pour C, $\neg(\forall x,\; \exists y,\; y > x^2)$ est $\exists x,\; \forall y,\; y \leq x^2$, et non $\exists x,\; \exists y$ : C est fausse. Pour D, $\neg(x > 0 \Rightarrow \dfrac{1}{x} > 0)$ est $x > 0 \text{ et } \dfrac{1}{x} \leq 0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Négation de $\exists! x,\; x^2 = 2x$ : aucun réel $x$ tel que $x^2 = 2x$, ou au moins deux. » et la proposition B : « Négation de $\forall x,\; (x^2 \leq 4 \Rightarrow -2 \leq x \leq 2)$ : $\exists x,\; x^2 \leq 4 \text{ et } x \notin [-2\,;\,2]$. ».`,
    r`**Étape 1 — Nier la proposition $P$.**
$P$ s'écrit $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y \geq x^2$. Sa négation est $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y < x^2$ : on échange les quantificateurs sans changer l'ordre et on remplace $y \geq x^2$ par $y < x^2$. C, qui garde $y \leq x^2$, et D, qui garde $\forall x$, sont éliminées.

**Étape 2 — Étudier la valeur de vérité.**
Pour tout réel $x$, le choix $y = x^2$ donne $y \geq x^2$ : la proposition $P$ est donc vraie. Sa négation est par conséquent fausse, ce que confirme le choix $y = x^2$ qui contredit $y < x^2$. Entre A et B, seule B annonce que la négation est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y < x^2$, et cette négation est fausse. ».`,
    r`**Étape 1 — Nier la proposition $P_n$.**
$P_n$ dit que $n$ est le carré d'un entier relatif. Sa négation est « $\forall x \in \mathbb{Z},\; x^2 \neq n$ » : elle est vraie exactement lorsque $n$ n'est pas un carré parfait.

**Étape 2 — Lister les carrés parfaits entre $1$ et $50$.**
On calcule $1^2 = 1$, $2^2 = 4$, $3^2 = 9$, $4^2 = 16$, $5^2 = 25$, $6^2 = 36$, $7^2 = 49$. Le carré suivant est $8^2 = 64 > 50$. Il y a donc $7$ carrés parfaits dans l'intervalle.

**Étape 3 — Compter les entiers restants.**
De $1$ à $50$ inclus, il y a $50$ entiers. La négation est vraie pour ceux qui ne sont pas des carrés parfaits, soit $50 - 7 = 43$ entiers (par exemple $2$, $3$ ou $50$).

> **Conclusion.** La négation de $P_n$ est vraie pour $\boxed{43}$ entiers $n$.`,
    r`**Étape 1 — Nier les quantificateurs.**
En échangeant $\forall$ et $\exists$ sans changer l'ordre, la négation commence par $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; \neg(x + y > 0 \text{ et } xy \leq 0)$. D garde $\forall x$ et C garde « et » sans nier : elles sont éliminées.

**Étape 2 — Nier la conjonction.**
Par De Morgan, $\neg(x + y > 0 \text{ et } xy \leq 0)$ est $x + y \leq 0 \text{ ou } xy > 0$. La négation est donc $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; (x + y \leq 0 \text{ ou } xy > 0)$.

**Étape 3 — Déterminer sa valeur de vérité.**
La proposition initiale est vraie : si $x > 0$, on prend $y = 0$ ; si $x = 0$, on prend $y = 1$ ; si $x < 0$, on prend $y = 1 - x > 0$ (alors $x + y = 1 > 0$ et $xy < 0$). La négation est donc fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; (x + y \leq 0 \text{ ou } xy > 0)$, négation fausse ».`,
    r`**Étape 1 — Nier les quantificateurs (A et B).**
$\neg(\forall x,\; x^2 + 1 > 0)$ est $\exists x,\; x^2 + 1 \leq 0$ : A est vraie. De même, $\neg(\exists x,\; (x + 1)^2 = 0)$ est $\forall x,\; (x + 1)^2 \neq 0$ : B est vraie.

**Étape 2 — Nier une implication (C).**
$\neg(P \Rightarrow Q)$ est $P \land \neg Q$ : il faut garder $x \geq 0$ et nier $\sqrt{x} \geq 0$ en $\sqrt{x} < 0$, donc C est fausse.

**Étape 3 — Vérifier D.**
$\neg(\forall x,\; (x^2 = 4 \Rightarrow x = 2))$ est $\exists x,\; x^2 = 4 \text{ et } x \neq 2$, vraie pour $x = -2$ car $(-2)^2 = 4$ et $-2 \neq 2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Négation de $\forall x,\; x^2 + 1 > 0$ : $\exists x,\; x^2 + 1 \leq 0$. », la proposition B : « Négation de $\exists x,\; (x + 1)^2 = 0$ : $\forall x,\; (x + 1)^2 \neq 0$. » et la proposition D : « Négation de $\forall x,\; (x^2 = 4 \Rightarrow x = 2)$ : $\exists x,\; x^2 = 4 \text{ et } x \neq 2$, et cette négation est vraie. ».`,
  ],
  "1re-logique-p4-s2": [
    r`**Étape 1 — Rappeler la définition d'un contre-exemple.**
Pour réfuter « pour tout réel $x \geq 0$, $x^2 \geq 1$ », il faut un réel $x_0$ tel que $x_0 \geq 0$ et $x_0^2 < 1$.

**Étape 2 — Éliminer les mauvais choix.**
A : $x = -2$ vérifie $(-2)^2 = 4 \geq 1$ et n'appartient pas à l'ensemble de départ. C : $x = 1$ donne $1^2 = 1 \geq 1$, la conclusion reste vraie. D : $-\frac{1}{2} < 0$ sort aussi de l'ensemble de départ, même si son carré vaut $\frac{1}{4}$.

**Étape 3 — Valider le bon choix.**
Pour $x = \frac{1}{2}$ : on a bien $\frac{1}{2} \geq 0$, mais $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < 1$. La proposition est donc réfutée.

> **Conclusion.** La bonne réponse est la proposition B : « $x = \frac{1}{2}$, car $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < 1$ ».`,
    r`**Étape 1 — Identifier la nature de la proposition.**
Il s'agit de démontrer une propriété universelle : « pour tout entier naturel $n$, $n^2 + n$ est pair ». Un exemple isolé ne prouve que le cas particulier testé.

**Étape 2 — Donner une véritable démonstration.**
Vérifier $n = 1$ montre seulement que $1^2 + 1 = 2$ est pair. Pour tous les entiers, on raisonne par disjonction de cas : si $n = 2k$ est pair, $n^2 + n = 2k(2k+1)$ est pair ; si $n = 2k + 1$ est impair, $n^2 + n = (2k+1)(2k+2) = 2(2k+1)(k+1)$ est pair.

**Étape 3 — Conclure.**
La propriété est vraie pour tout $n$, mais la vérification d'un seul exemple ne constitue pas une démonstration : l'affirmation de l'élève est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Remplacer $n$ par $40$.**
On calcule $40^2 + 40 + 41$. On a $40^2 = 1600$, donc
$$40^2 + 40 + 41 = 1600 + 40 + 41 = 1681.$$

**Étape 2 — Vérifier qu'il s'agit bien d'un contre-exemple.**
On remarque que $1681 = 41^2$ : ce nombre n'est donc pas premier, car il admet le diviseur $41$ autre que $1$ et lui-même. Pour $n = 40$, la proposition « $n^2 + n + 41$ est premier » est bien fausse.

**Étape 3 — Interpréter.**
Un seul contre-exemple, $n = 40$, suffit à réfuter la proposition universelle, même si celle-ci est vraie pour $n = 0, 1, \ldots, 39$. La valeur demandée est celle du nombre pour ce contre-exemple.

> **Conclusion.** Pour $n = 40$, on obtient $n^2 + n + 41 = 1681$, soit $\boxed{1681}$.`,
    r`**Étape 1 — Distinguer exemple et contre-exemple.**
Un exemple illustre une propriété pour une valeur particulière, mais ne démontre jamais un énoncé universel : A est vraie.

**Étape 2 — Valider B et C.**
Une proposition « pour tout $x \in E$, $P(x)$ » est réfutée dès qu'un seul $x_0 \in E$ rend $P(x_0)$ fausse : B et C sont vraies.

**Étape 3 — Éliminer D.**
Un contre-exemple doit appartenir à l'ensemble $E$, sinon il ne concerne pas la proposition. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un exemple vérifiant une propriété ne suffit jamais à démontrer cette propriété pour tout $x$. », la proposition B : « Un seul contre-exemple suffit à réfuter une proposition universelle. » et la proposition C : « Pour réfuter « pour tout $x \in E$, $P(x)$ », il suffit de trouver $x_0 \in E$ tel que $P(x_0)$ soit fausse. ».`,
    r`**Étape 1 — Traduire la réfutation d'une implication.**
Pour réfuter « pour tout réel $x$, si $P(x)$ alors $Q(x)$ », il faut un réel $x_0$ tel que $P(x_0)$ soit vraie et $Q(x_0)$ soit fausse. Ici : $x_0^2 > 4$ et $x_0 \leq 2$.

**Étape 2 — Éliminer les propositions.**
A : $0^2 = 0 \leq 4$, l'hypothèse n'est pas vérifiée. B : $3^2 = 9 > 4$ et $3 > 2$, la conclusion est vraie, ce n'est pas un contre-exemple. D : $(-1)^2 = 1 \leq 4$, l'hypothèse n'est pas vérifiée.

**Étape 3 — Vérifier C.**
Pour $x = -3$ : $(-3)^2 = 9 > 4$, donc l'hypothèse est vraie, mais $-3 \leq 2$, donc la conclusion $x > 2$ est fausse. C est bien un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition C : « $x = -3$, car $(-3)^2 = 9 > 4$ mais $-3 \leq 2$ ».`,
    r`**Étape 1 — Reconnaître une proposition d'existence.**
« Il existe un réel $x$ tel que $x^2 = -1$ » est une proposition existentielle. Pour la démontrer, un témoin suffit ; pour la réfuter, il faut au contraire prouver que la propriété est fausse pour tous les réels.

**Étape 2 — Rédiger la réfutation correcte.**
Pour tout réel $x$, $x^2 \geq 0$, donc $x^2 \neq -1$. Ainsi, aucun réel n'a pour carré $-1$ : la proposition est fausse. La négation de « il existe $x$, $P(x)$ » est « pour tout $x$, non $P(x)$ ».

**Étape 3 — Analyser l'argument proposé.**
Donner un seul réel dont le carré n'est pas $-1$, par exemple $x = 0$, ne prouve rien sur les autres réels : cela ne réfute pas l'existence d'un éventuel autre réel vérifiant $x^2 = -1$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Tester les premiers entiers.**
On calcule $n^2 - n + 11$ pour les premiers entiers naturels : $n = 0$ donne $11$, $n = 1$ donne $11$, $n = 2$ donne $13$, $n = 3$ donne $17$, $n = 4$ donne $23$, $n = 5$ donne $31$. Ces valeurs sont premières.

**Étape 2 — Poursuivre jusqu'au premier échec.**
Pour $n = 6, 7, 8, 9, 10$, on obtient $41$, $53$, $67$, $83$, $101$, qui sont encore premiers. Pour $n = 11$ :
$$11^2 - 11 + 11 = 121 = 11^2.$$
Ce nombre n'est pas premier.

**Étape 3 — Conclure.**
Comme toutes les valeurs pour $n < 11$ sont premières et que $n = 11$ donne $121 = 11^2$, le plus petit contre-exemple est $n = 11$.

> **Conclusion.** Le plus petit entier naturel qui fournit un contre-exemple est $\boxed{11}$.`,
    r`**Étape 1 — Étudier la proposition $P$.**
$P$ affirme que pour tout réel $x \geq 0$, $x^2 \geq 1$. Or pour $x = \frac{1}{2} \geq 0$, on a $x^2 = \frac{1}{4} < 1$. Donc $\frac{1}{2}$ est un contre-exemple de $P$ et $P$ est fausse : B et D sont vraies.

**Étape 2 — Éliminer A.**
Pour $x = -2$, on a $(-2)^2 = 4 \geq 1$ : la conclusion est vraie, et $-2$ n'appartient pas à l'ensemble de départ. A est fausse.

**Étape 3 — Éliminer C.**
Vérifier $P$ pour $x = 1$, $x = 2$ et $x = 3$ ne donne que trois exemples : cela ne démontre pas une propriété universelle, d'autant plus que $P$ est fausse. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Le réel $x = \frac{1}{2}$ est un contre-exemple de $P$. » et la proposition D : « La proposition $P$ est fausse. ».`,
    r`**Étape 1 — Rappeler la méthode pour une existence unique.**
Pour démontrer « il existe un unique entier naturel $n$ tel que $n^2 = 9$ », il faut deux ingrédients : un témoin dans $\mathbb{N}$ qui vérifie l'égalité (existence), puis la preuve qu'il n'y en a pas d'autre (unicité).

**Étape 2 — Éliminer A, B et C.**
A donne un témoin sans prouver l'unicité. B propose $-3 \notin \mathbb{N}$ et donnerait deux solutions. C reconnaît deux solutions puis conclut à l'unicité : c'est contradictoire.

**Étape 3 — Vérifier D.**
$3 \in \mathbb{N}$ et $3^2 = 9$ : $3$ est un témoin. L'équation $n^2 = 9$ équivaut à $n = 3$ ou $n = -3$ ; or $-3 \notin \mathbb{N}$. Donc $3$ est l'unique entier naturel dont le carré vaut $9$.

> **Conclusion.** La bonne réponse est la proposition D : « Donner $n = 3$, qui vérifie $3^2 = 9$, puis écarter $n = -3$, qui n'est pas un entier naturel. ».`,
    r`**Étape 1 — Traduire la condition de contre-exemple.**
Un contre-exemple à « si $x < 3$, alors $x^2 < 9$ » est un réel $x$ tel que $x < 3$ et $x^2 \geq 9$.

**Étape 2 — Résoudre l'inéquation.**
On a $x^2 \geq 9 \iff x^2 - 9 \geq 0 \iff (x-3)(x+3) \geq 0$. Les solutions sont $x \leq -3$ ou $x \geq 3$. En imposant $x < 3$, il reste $x \leq -3$.

**Étape 3 — Chercher le plus grand.**
L'ensemble des contre-exemples est $]-\infty\,;\,-3]$. Il admet un plus grand élément : $-3$. Vérification : $-3 < 3$ et $(-3)^2 = 9$, donc l'inégalité $x^2 < 9$ est fausse pour $x = -3$.

> **Conclusion.** Le plus grand réel contre-exemple est $\boxed{-3}$.`,
    r`**Étape 1 — Reconnaître une proposition d'existence.**
L'affirmation « il existe un entier naturel $n$ tel que $n^2 + n + 41$ ne soit pas premier » est une proposition existentielle. Pour la démontrer, il suffit d'exhiber un seul témoin $n_0 \in \mathbb{N}$ qui vérifie la propriété.

**Étape 2 — Vérifier que $n = 40$ est un témoin valide.**
On calcule $40^2 + 40 + 41 = 1600 + 40 + 41 = 1681$. Or $1681 = 41^2$, donc $1681$ n'est pas premier. L'entier $40$ est bien un entier naturel qui vérifie la propriété.

**Étape 3 — Conclure.**
Un seul exemple $n = 40$ suffit donc à démontrer l'existence affirmée, contrairement au cas d'une propriété universelle où un exemple ne prouve rien.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Développer le carré.**
On a $(x+2)^2 = x^2 + 4x + 4$ pour tout réel $x$. Donc
$$D(x) = (x+2)^2 - (x^2 + 4) = x^2 + 4x + 4 - x^2 - 4.$$

**Étape 2 — Réduire.**
Les termes $x^2$ s'annulent, les constantes $4$ et $-4$ aussi. Il reste $D(x) = 4x$.

**Étape 3 — Interpréter comme contre-exemple.**
$D(x) \neq 0$ signifie $(x+2)^2 \neq x^2 + 4$. Par exemple, pour $x = 1$, $D(1) = 4 \neq 0$. Le réel $x = 1$ est donc un contre-exemple de la proposition.

> **Conclusion.** L'expression développée et réduite est $\boxed{4x}$.`,
    r`**Étape 1 — Comprendre la proposition.**
La proposition est universelle et conditionnelle : pour tout $n \in \mathbb{N}$, si $n$ est impair, alors $8$ divise $n^2 - 1$. Un contre-exemple éventuel doit donc être un entier naturel impair.

**Étape 2 — Éliminer A, B et D.**
A : l'exemple $n = 3$ ($3^2 - 1 = 8$) illustre mais ne démontre pas. B : $n = 2$ est pair, il ne vérifie pas l'hypothèse. D : $0 = 8 \times 0$ est divisible par $8$, donc $n = 1$ ne réfute rien.

**Étape 3 — Démontrer C.**
Tout entier impair s'écrit $n = 2k + 1$ avec $k \in \mathbb{N}$. Alors $n^2 - 1 = (2k+1)^2 - 1 = 4k^2 + 4k = 4k(k+1)$. Or $k(k+1)$ est pair, donc $4k(k+1)$ est divisible par $8$. La proposition est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « Elle est vraie : on écrit $n = 2k + 1$ avec $k \in \mathbb{N}$ et on montre que $n^2 - 1$ est divisible par $8$. ».`,
    r`**Étape 1 — Existence et unicité.**
Pour « il existe un unique réel $x$ tel que $x^2 = 4x - 4$ », exhiber $x = 2$ ($2^2 = 4 \times 2 - 4$) ne prouve que l'existence. L'unicité vient de $x^2 - 4x + 4 = (x-2)^2 = 0$, soit $x = 2$. Donc A est fausse et C est vraie.

**Étape 2 — Négation et élimination de D.**
La négation de « il existe $x$ tel que $P(x)$ » est « pour tout $x$, non $P(x)$ » : réfuter exige de montrer que $x^2 + x + 1 > 0$ pour tout réel $x$. B est vraie. Tester $x^2 + 1 > 0$ pour $x = 0$ puis $x = 1$ ne donne que deux exemples, pas une preuve : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour réfuter « il existe un réel $x$ tel que $x^2 + x + 1 \leq 0$ », il faut démontrer que $x^2 + x + 1 > 0$ pour tout réel $x$. » et la proposition C : « Donner $x = 2$, qui vérifie $x^2 = 4x - 4$, démontre l'existence d'une solution de cette équation. ».`,
    r`**Étape 1 — Analyser le contre-exemple 1.**
$x = -3$ : on a $(-3)^2 = 9 > 4$ et $-3 \leq 2$. L'hypothèse est vraie et la conclusion est fausse : c'est un contre-exemple valide.

**Étape 2 — Analyser les contre-exemples 2 et 3.**
$x = -2$ : $(-2)^2 = 4 \geq 1$, la conclusion reste vraie, donc ce n'est pas un contre-exemple. $x = \frac{1}{2}$ : $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ et $\frac{1}{4} < \frac{1}{2}$, donc $x^2 \geq x$ est fausse : c'est un contre-exemple valide.

**Étape 3 — Analyser le contre-exemple 4.**
$n = 2$ est pair : il ne vérifie pas l'hypothèse « $n$ est impair ». L'implication n'est donc pas mise en défaut. Ce n'est pas un contre-exemple.

**Étape 4 — Compter.**
Seuls les contre-exemples 1 et 3 sont valides, soit $2$ contre-exemples valides.

> **Conclusion.** Le nombre de contre-exemples valides est $\boxed{2}$.`,
    r`**Étape 1 — Étudier l'hypothèse de l'implication.**
Résolvons $x^2 + x + 1 = 0$ : son discriminant vaut $\Delta = 1^2 - 4 \times 1 \times 1 = -3 < 0$. L'équation n'a donc aucune solution réelle.

**Étape 2 — Conclure sur la proposition $P$.**
Pour tout réel $x$, l'hypothèse « $x^2 + x + 1 = 0$ » est fausse. Une implication dont l'hypothèse est fausse est vraie : $P$ est vraie. Un contre-exemple devrait vérifier $x^2 + x + 1 = 0$ et $x \neq 1$, ce qui est impossible.

**Étape 3 — Éliminer A, C et D.**
A et D proposent des réels comme $x = 0$ pour lesquels l'hypothèse est fausse : ils ne réfutent rien. C confond « $x = 1$ ne vérifie pas l'hypothèse » avec un contre-exemple. B est la seule affirmation exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ est vraie : l'équation $x^2 + x + 1 = 0$ n'a aucune solution réelle, donc l'implication est vraie pour tout $x$. ».`,
    r`**Étape 1 — Développer $(x+1)^3$.**
On utilise $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ avec $a = x$ et $b = 1$ :
$$(x+1)^3 = x^3 + 3x^2 + 3x + 1.$$

**Étape 2 — Calculer la différence.**
$$D(x) = (x^3 + 3x^2 + 3x + 1) - (x^3 + 1) = 3x^2 + 3x.$$

**Étape 3 — Trouver un contre-exemple.**
On factorise $D(x) = 3x(x+1)$. Pour $x = -\frac{1}{2}$, $D\left(-\frac{1}{2}\right) = 3 \times \left(-\frac{1}{2}\right) \times \frac{1}{2} = -\frac{3}{4} < 0$. En effet $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ est strictement inférieur à $\left(-\frac{1}{2}\right)^3 + 1 = \frac{7}{8}$ : la proposition est fausse.

> **Conclusion.** L'expression développée et réduite est $\boxed{3x^2+3x}$.`,
    r`**Étape 1 — Tester les nombres premiers dans l'ordre.**
On calcule $n^2 + n + 1$ pour $n$ premier :
$n = 2$ donne $4 + 2 + 1 = 7$, qui est premier ;
$n = 3$ donne $9 + 3 + 1 = 13$, qui est premier ;
$n = 5$ donne $25 + 5 + 1 = 31$, qui est premier.

**Étape 2 — Tester $n = 7$.**
$n = 7$ donne $49 + 7 + 1 = 57$. Or $57 = 3 \times 19$, donc $57$ n'est pas premier.

**Étape 3 — Conclure.**
$n = 7$ est un nombre premier qui vérifie l'hypothèse « $n$ est premier » mais pas la conclusion « $n^2 + n + 1$ est premier ». Comme $2$, $3$ et $5$ ne réfutent pas la proposition, $7$ est le plus petit nombre premier contre-exemple.

> **Conclusion.** Le plus petit nombre premier qui réfute la proposition est $\boxed{7}$.`,
    r`**Étape 1 — Étudier le signe du trinôme.**
On a $x^2 - 5x + 6 = (x-2)(x-3)$. La règle du signe d'un produit montre que $(x-2)(x-3) > 0$ exactement lorsque $x < 2$ ou $x > 3$.

**Étape 2 — Conclure sur la proposition.**
Pour tout réel $x$, si $x^2 - 5x + 6 > 0$, alors $x < 2$ ou $x > 3$, ce qui est exactement la conclusion annoncée. La proposition est donc vraie : A est correcte.

**Étape 3 — Éliminer B, C et D.**
B : pour $x = 2$, $x^2 - 5x + 6 = 0$, l'hypothèse « $> 0$ » n'est pas vérifiée. C : pour $x = 0$, l'hypothèse $6 > 0$ est vraie mais la conclusion aussi, car $0 < 2$. D : pour $x = 2.5$, le produit vaut $-0.25 < 0$, l'hypothèse est fausse. Aucun de ces réels n'est un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition A : « La proposition est vraie : le produit $(x-2)(x-3)$ est strictement positif exactement lorsque $x < 2$ ou $x > 3$. ».`,
    r`**Étape 1 — Traduire la condition de contre-exemple.**
Un réel $x$ est un contre-exemple lorsque $x^2 - 2x + 3 < 5$, c'est-à-dire $x^2 - 2x - 2 < 0$.

**Étape 2 — Résoudre l'inéquation.**
Le discriminant de $x^2 - 2x - 2$ est $\Delta = (-2)^2 - 4 \times 1 \times (-2) = 12$, d'où les racines $x_1 = 1 - \sqrt{3}$ et $x_2 = 1 + \sqrt{3}$. Le trinôme est négatif entre ses racines : les contre-exemples sont les réels de $]1 - \sqrt{3}\,;\,1 + \sqrt{3}[$, avec $1 - \sqrt{3} \approx -0.732$ et $1 + \sqrt{3} \approx 2.732$.

**Étape 3 — Compter les entiers relatifs.**
Les entiers strictement compris entre $-0.732$ et $2.732$ sont $0$, $1$ et $2$. Vérification : $x = 0$, $1$, $2$ donnent $3$, $2$, $3$, tous inférieurs à $5$ ; pour $x = -1$ ou $x = 3$ on obtient $6 \geq 5$. Il y a donc $3$ entiers contre-exemples.

> **Conclusion.** Le nombre d'entiers relatifs contre-exemples est $\boxed{3}$.`,
  ],
  "1re-logique-p4-s3": [
    r`**Étape 1 — Écrire la réciproque.**
La réciproque de « $x = -3 \Rightarrow x^2 = 9$ » s'obtient en échangeant hypothèse et conclusion : c'est « $x^2 = 9 \Rightarrow x = -3$ ».

**Étape 2 — Tester la réciproque.**
Si $x^2 = 9$, alors $x = 3$ ou $x = -3$. Le réel $x = 3$ vérifie l'hypothèse $x^2 = 9$ sans vérifier la conclusion $x = -3$ : c'est un contre-exemple, la réciproque est donc fausse.

**Étape 3 — Éliminer les autres propositions.**
A affirme que la réciproque est vraie, ce que $x = 3$ contredit. C énonce « $x^2 = -3 \Rightarrow x = 9$ », qui n'est pas la réciproque et est fausse. D énonce « $x^2 = 9 \Rightarrow x = 3$ », fausse elle aussi (contre-exemple $x = -3$).

> **Conclusion.** La bonne réponse est la proposition B : « $x^2 = 9 \Rightarrow x = -3$ ; elle est fausse ».`,
    r`**Étape 1 — Se méfier de la division par $x$.**
Diviser les deux membres par $x$ n'est licite que si $x \neq 0$ : on perdrait alors la solution $x = 0$. Il faut donc transposer puis factoriser.

**Étape 2 — Factoriser.**
$$x^2 = 12x \iff x^2 - 12x = 0 \iff x(x - 12) = 0.$$
Un produit de réels est nul si et seulement si l'un de ses facteurs est nul, donc $x = 0$ ou $x = 12$.

**Étape 3 — Vérifier et compter.**
$0^2 = 0 = 12 \times 0$ et $12^2 = 144 = 12 \times 12$ : les deux solutions conviennent. L'ensemble des solutions est $\{0\,;\,12\}$, qui contient deux éléments.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions réelles distinctes.`,
    r`**Étape 1 — Analyser l'implication.**
L'implication « $x^2 = 4x \Rightarrow x = 4$ » est fausse pour un réel $x$ lorsque $x^2 = 4x$ est vrai et $x = 4$ est faux. Il suffit donc de trouver un réel qui vérifie la première égalité sans vérifier la seconde.

**Étape 2 — Chercher un contre-exemple.**
On résout $x^2 = 4x$ en factorisant : $x^2 - 4x = x(x - 4) = 0$, donc $x = 0$ ou $x = 4$. Le réel $x = 0$ vérifie $0^2 = 4 \times 0$ mais $0 \neq 4$. C'est un contre-exemple valable : il satisfait bien l'hypothèse.

**Étape 3 — Conclure.**
L'implication est donc fausse pour $x = 0$ ; elle n'est pas vraie pour tout réel $x$. L'erreur vient de la division par $x$, qui fait perdre la solution nulle.

> **Conclusion.** La réponse est « faux » : le contre-exemple $x = 0$ invalide l'implication.`,
    r`**Étape 1 — Résoudre l'équation de référence.**
L'équation $x^2 = 25$ équivaut à $x^2 - 25 = 0$, soit, par identité remarquable, $(x - 5)(x + 5) = 0$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x^2 = 25 \iff x = 5$ ou $x = -5$.

**Étape 2 — Valider la proposition D.**
L'équation $(x - 5)(x + 5) = 0$ a exactement les mêmes solutions $5$ et $-5$ que $x^2 = 25$. Les deux propositions sont donc équivalentes pour tout réel $x$ : D est vraie.

**Étape 3 — Éliminer A, B et C.**
A est fausse : $x = -5$ vérifie $x^2 = 25$ mais pas $x = 5$. B est fausse : $\sqrt{25} = 5$, donc $x = -5$ est encore oublié. C est la réciproque d'une implication vraie ($x = -5 \Rightarrow x^2 = 25$) : elle est fausse car $x = 5$ vérifie $x^2 = 25$ sans vérifier $x = -5$.

> **Conclusion.** La bonne réponse est la proposition D : « $x^2 = 25 \iff (x - 5)(x + 5) = 0$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
Le quotient $\frac{x^2 - 4}{x - 2}$ n'est défini que si $x - 2 \neq 0$, soit $x \neq 2$. L'équation est donc étudiée sur $\mathbb{R} \setminus \{2\}$.

**Étape 2 — Multiplier en justifiant.**
Pour $x \neq 2$, multiplier par $x - 2$ (non nul) conserve l'équivalence :
$$\frac{x^2 - 4}{x - 2} = 3 \iff x^2 - 4 = 3(x - 2) \iff (x - 2)(x + 2) - 3(x - 2) = 0.$$
En factorisant : $(x - 2)(x + 2 - 3) = (x - 2)(x - 1) = 0$, donc $x = 2$ ou $x = 1$.

**Étape 3 — Écarter la solution parasite.**
La valeur $x = 2$ est exclue du domaine : elle annule le dénominateur et ne peut être retenue. La seule solution est $x = 1$. Vérification : $\frac{1^2 - 4}{1 - 2} = \frac{-3}{-1} = 3$.

> **Conclusion.** La somme des solutions vaut $\boxed{1}$.`,
    r`**Étape 1 — Étudier A et B.**
L'équation $x^2 = 3x$ s'écrit $x^2 - 3x = 0$, soit $x(x - 3) = 0$, donc $x = 0$ ou $x = 3$. Ainsi A est fausse (le contre-exemple $x = 0$ vérifie $x^2 = 3x$ mais pas $x = 3$), tandis que B est vraie : la factorisation donne exactement l'équivalence.

**Étape 2 — Étudier C.**
$(x - 1)^2 = 0$ équivaut à $x - 1 = 0$, car le seul réel dont le carré est nul est $0$. Donc C est vraie : $(x - 1)^2 = 0 \iff x = 1$.

**Étape 3 — Étudier D.**
$2x = 4$ donne $x = 2$, alors que $x^2 = 4$ donne $x = 2$ ou $x = -2$. Le réel $x = -2$ vérifie $x^2 = 4$ mais pas $2x = 4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x^2 = 3x \iff x(x - 3) = 0$ » et la proposition C : « $(x - 1)^2 = 0 \iff x = 1$ ».`,
    r`**Étape 1 — Comprendre l'implication.**
Pour réfuter « $x < 3 \Rightarrow \frac{1}{x} > \frac{1}{3}$ », il faut un réel $x \neq 0$ qui vérifie l'hypothèse $x < 3$ sans vérifier la conclusion $\frac{1}{x} > \frac{1}{3}$.

**Étape 2 — Tester $x = -1$.**
On a $-1 < 3$, donc l'hypothèse est vérifiée. Or $\frac{1}{-1} = -1 < \frac{1}{3}$ : la conclusion est fausse. Le réel $x = -1$ est donc un contre-exemple, et l'implication est fausse.

**Étape 3 — Éliminer les autres propositions.**
A est faux puisque le contre-exemple précédent invalide l'implication. B est faux : pour $x = 6$, l'hypothèse $6 < 3$ est fausse, donc $6$ n'est pas un contre-exemple. D est faux : $x = 0$ est exclu de l'énoncé et $\frac{1}{0}$ n'existe pas.

> **Conclusion.** La bonne réponse est la proposition C : « fausse, avec le contre-exemple $x = -1$ ».`,
    r`**Étape 1 — Lire l'ordre des quantificateurs.**
L'énoncé « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x^2$ » signifie qu'il existe un réel $y$ fixé qui dépasse $x^2$ pour tous les réels $x$ à la fois. Le $y$ doit être choisi avant $x$ et convenir à tous les $x$.

**Étape 2 — Raisonner par l'absurde.**
Supposons qu'un tel réel $y$ existe. Pour $x = 0$, on obtient $y > 0^2 = 0$, donc $y > 0$. Mais pour $x = y + 1$, on a $x^2 = (y + 1)^2 = y^2 + 2y + 1 > y$ puisque $y > 0$. Ainsi $y > x^2$ est faux pour ce $x$, ce qui contredit l'hypothèse.

**Étape 3 — Comparer avec l'ordre inverse.**
Aucun réel ne dépasse tous les carrés : l'énoncé est faux. En revanche, $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x^2$ est vrai : après avoir fixé $x$, on choisit $y = x^2 + 1$.

> **Conclusion.** La réponse est « faux » : aucun réel $y$ ne vérifie $y > x^2$ pour tout $x$.`,
    r`**Étape 1 — Conditionner par le signe.**
La racine $\sqrt{x + 4}$ est définie si $x + 4 \ge 0$, soit $x \ge -4$, et elle est positive ou nulle. Pour qu'elle soit égale à $x - 2$, il faut donc $x - 2 \ge 0$, soit $x \ge 2$.

**Étape 2 — Élever au carré sous condition.**
Pour $x \ge 2$, les deux membres sont positifs : l'élévation au carré est une équivalence.
$$x + 4 = (x - 2)^2 \iff x + 4 = x^2 - 4x + 4 \iff x^2 - 5x = 0 \iff x(x - 5) = 0.$$
On obtient $x = 0$ ou $x = 5$.

**Étape 3 — Écarter la solution parasite.**
La valeur $x = 0$ ne vérifie pas $x \ge 2$ : elle est exclue (d'ailleurs $\sqrt{4} = 2 \neq 0 - 2$). Pour $x = 5$ : $\sqrt{9} = 3$ et $5 - 2 = 3$. L'unique solution est donc $5$.

> **Conclusion.** La somme des solutions vaut $\boxed{5}$.`,
    r`**Étape 1 — Étudier A et B.**
A est fausse : $x = -3$ vérifie $x^2 = 9$ mais pas $x = 3$. B est vraie : si $x = 3$, alors $x^2 = 9$. C'est l'implication directe, obtenue en élevant $x = 3$ au carré.

**Étape 2 — Étudier C.**
Si $x^2 < 9$, alors $x^2 - 9 < 0$, soit $(x - 3)(x + 3) < 0$. Le produit est négatif lorsque $x$ est strictement compris entre $-3$ et $3$. En particulier $x < 3$ : C est vraie.

**Étape 3 — Étudier D.**
Pour $x = -4$, on a bien $-4 < 3$, mais $x^2 = 16$ n'est pas inférieur à $9$. Le réel $-4$ est un contre-exemple : D est fausse. On retient donc B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x = 3 \Rightarrow x^2 = 9$ » et la proposition C : « $x^2 < 9 \Rightarrow x < 3$ ».`,
    r`**Étape 1 — Résoudre l'inéquation sans diviser par $x$.**
On ne divise pas par $x$, dont le signe est inconnu. On transpose :
$$x^2 > x \iff x^2 - x > 0 \iff x(x - 1) > 0.$$
Le produit $x(x - 1)$ est strictement positif lorsque $x$ et $x - 1$ ont le même signe, c'est-à-dire pour $x < 0$ ou $x > 1$.

**Étape 2 — Tester les entiers de $[-2\,;\,2]$.**
Pour $x = -2$ : $4 > -2$, vrai. Pour $x = -1$ : $1 > -1$, vrai. Pour $x = 0$ : $0 > 0$, faux. Pour $x = 1$ : $1 > 1$, faux. Pour $x = 2$ : $4 > 2$, vrai.

**Étape 3 — Compter.**
Les entiers solutions sont $-2$, $-1$ et $2$, soit trois entiers. L'erreur classique serait de diviser par $x$ et de ne garder que $x > 1$, ce qui éliminerait à tort les entiers négatifs.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs solutions dans $[-2\,;\,2]$.`,
    r`**Étape 1 — Identifier le problème.**
L'inéquation $\frac{2}{x - 1} \le 1$ est définie pour $x \neq 1$. En multipliant par $x - 1$, l'élève oublie le signe de ce facteur : le sens ne se conserve que si $x - 1 > 0$ ; si $x - 1 < 0$, il change.

**Étape 2 — Résoudre correctement.**
Pour $x > 1$ : $2 \le x - 1$, soit $x \ge 3$. Pour $x < 1$ : $2 \ge x - 1$, soit $x \le 3$, toujours vrai. L'ensemble des solutions est $]-\infty\,;\,1[ \cup [3\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est faux : pour $x = 0$, $\frac{2}{-1} = -2 \le 1$ est vrai alors que $x \ge 3$ est faux. C est faux : il suffit de discuter le signe de $x - 1$. D est faux : l'addition $2 + 1 = 3$ était correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La multiplication par $x - 1$ ne conserve le sens que si $x - 1 > 0$ ; si $x - 1 < 0$, le sens change. »`,
    r`**Étape 1 — Déterminer les conditions.**
La racine $\sqrt{3x + 4}$ est définie si $3x + 4 \ge 0$, soit $x \ge -\frac{4}{3}$. De plus $\sqrt{3x + 4} \ge 0$, donc l'inégalité $\sqrt{3x + 4} \le x$ impose $x \ge 0$. Pour $x < 0$, il n'y a donc aucune solution.

**Étape 2 — Élever au carré sur $[0\,;\,+\infty[$.**
Pour $x \ge 0$, les deux membres sont positifs : l'élévation au carré donne une équivalence.
$$3x + 4 \le x^2 \iff x^2 - 3x - 4 \ge 0 \iff (x - 4)(x + 1) \ge 0.$$
Le produit est positif pour $x \le -1$ ou $x \ge 4$. En croisant avec $x \ge 0$, on obtient $x \ge 4$.

**Étape 3 — Vérifier.**
Pour $x = 4$ : $\sqrt{16} = 4 \le 4$, l'égalité a lieu. Pour $x = \frac{1}{2}$, $\sqrt{5.5} > 0.5$ : pas de solution. L'ensemble des solutions est $[4\,;\,+\infty[$ et sa plus petite solution est $4$.

> **Conclusion.** La plus petite solution réelle est $\boxed{4}$.`,
    r`**Étape 1 — Étudier A.**
L'énoncé A affirme que pour tout réel $x$, il existe un réel $y$ tel que $y^2 = x$. Pour $x = -1$, aucun réel $y$ ne vérifie $y^2 = -1$, car un carré est positif ou nul. A est donc faux.

**Étape 2 — Étudier B et C.**
Pour B : fixons un réel $y$. Le réel $x = \lvert y \rvert + 1$ vérifie $x^2 = (\lvert y \rvert + 1)^2 \ge \lvert y \rvert + 1 > y$. Donc B est vrai. Pour C : aucun réel $y$ n'est supérieur ou égal à tous les réels, car $y + 1 > y$. C est faux.

**Étape 3 — Étudier D.**
Pour tout réel $x$, le choix $y = 1$ donne $xy = x \times 1 = x$. D est donc vrai : le réel $y$ peut être le même pour tous les $x$, ici $y = 1$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\forall y \in \mathbb{R},\ \exists x \in \mathbb{R},\ y \le x^2$ » et la proposition D : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x y = x$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
L'équation $\frac{x^2 - 9}{x - 3} = m$ n'est définie que pour $x \neq 3$. Sur ce domaine, multiplier par $x - 3$ conserve l'équivalence.

**Étape 2 — Résoudre pour $m$ fixé.**
Pour $x \neq 3$ :
$$\frac{x^2 - 9}{x - 3} = m \iff x^2 - 9 = m(x - 3) \iff (x - 3)(x + 3) - m(x - 3) = 0.$$
En factorisant : $(x - 3)(x + 3 - m) = 0$, donc $x = 3$ ou $x = m - 3$. La valeur $x = 3$ est exclue et n'est jamais solution.

**Étape 3 — Chercher $m$ sans solution.**
La seule solution possible est $x = m - 3$, à condition qu'elle soit différente de $3$, soit $m \neq 6$. Si $m = 6$, l'équation n'a aucune solution : pour $x \neq 3$, le quotient vaut $x + 3$, jamais égal à $6$.

> **Conclusion.** L'équation n'admet aucune solution réelle pour $m = \boxed{6}$.`,
    r`**Étape 1 — Écarter les valeurs interdites.**
Le dénominateur $x^2 - 9 = (x - 3)(x + 3)$ s'annule pour $x = 3$ ou $x = -3$. L'expression n'est donc définie que pour $x \neq 3$ et $x \neq -3$, comme le rappelle l'énoncé.

**Étape 2 — Factoriser numérateur et dénominateur.**
Avec l'identité fournie, $x^3 + 27 = (x + 3)(x^2 - 3x + 9)$, et $x^2 - 9 = (x + 3)(x - 3)$. Pour $x \neq -3$, le facteur $x + 3$ est non nul et peut être simplifié :
$$\frac{x^3 + 27}{x^2 - 9} = \frac{(x + 3)(x^2 - 3x + 9)}{(x + 3)(x - 3)} = \frac{x^2 - 3x + 9}{x - 3}.$$

**Étape 3 — Préciser le domaine de la forme simplifiée.**
La forme obtenue reste définie pour $x \neq 3$. La condition $x \neq -3$ provenait du seul facteur supprimé : elle ne doit pas être oubliée dans le domaine de l'expression de départ.

> **Conclusion.** Pour $x \neq 3$ et $x \neq -3$, l'expression simplifiée est $\boxed{(x^2-3x+9)/(x-3)}$.`,
    r`**Étape 1 — Fixer le domaine.**
Pour $m$ fixé, l'équation $\frac{mx + 2}{x - 1} = 1$ n'est définie que pour $x \neq 1$. Sur ce domaine, multiplier par $x - 1$ conserve l'équivalence.

**Étape 2 — Résoudre pour $m$ fixé.**
Pour $x \neq 1$ :
$$mx + 2 = x - 1 \iff (m - 1)x = -3.$$
Si $m = 1$, cette équation devient $0 = -3$, impossible : $(E_1)$ n'a aucune solution. Si $m \neq 1$, elle donne l'unique candidat $x = \frac{-3}{m - 1}$.

**Étape 3 — Écarter le candidat interdit.**
Ce candidat est exclu lorsqu'il vaut $1$ : $\frac{-3}{m - 1} = 1 \iff m - 1 = -3 \iff m = -2$. Ainsi $(E_{-2})$ n'a aucune solution non plus. Pour tout $m \notin \{1\,;\,-2\}$, le candidat est bien défini et différent de $1$. Donc $S = \{1\,;\,-2\}$ et la somme vaut $1 + (-2) = -1$.

> **Conclusion.** La somme des éléments de $S$ est $\boxed{-1}$.`,
    r`**Étape 1 — Tester l'affirmation sur un exemple.**
Pour $x = -2$, on a $\frac{1}{-2} = -0.5 < 1$, donc le membre de gauche est vrai, tandis que $x > 1$ est faux. L'équivalence est donc fausse pour tout réel $x \neq 0$ : la proposition D est éliminée.

**Étape 2 — Chercher une restriction qui la rend vraie.**
Si $x > 0$, multiplier $\frac{1}{x} < 1$ par $x > 0$ ne change pas le sens : on obtient $1 < x$. Donc pour tout réel $x > 0$, $\frac{1}{x} < 1 \iff x > 1$ : la proposition A est vraie.

**Étape 3 — Éliminer B et C.**
Pour B : si $x < 0$, alors $\frac{1}{x} < 0 < 1$ est toujours vrai, tandis que $x > 1$ est toujours faux ; l'équivalence reste fausse. Pour C : $\frac{1}{x} < 0 \iff x < 0$, ce qui n'est pas $x > 1$. C est donc fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est fausse ; elle devient vraie si on remplace $x \neq 0$ par $x > 0$. »`,
    r`**Étape 1 — Regrouper dans un seul membre.**
Le quotient n'est défini que pour $x \neq -1$. On ne multiplie pas par $x + 1$, dont le signe est inconnu ; on soustrait $1$ :
$$\frac{2x - 3}{x + 1} - 1 \ge 0 \iff \frac{2x - 3 - (x + 1)}{x + 1} \ge 0 \iff \frac{x - 4}{x + 1} \ge 0.$$

**Étape 2 — Étudier le signe du quotient.**
Le numérateur s'annule en $4$, le dénominateur en $-1$ (valeur interdite). Le quotient est positif ou nul pour $x < -1$ ou $x \ge 4$ : $S = ]-\infty\,;\,-1[ \cup [4\,;\,+\infty[$.

**Étape 3 — Compter les entiers de $[-10\,;\,10]$.**
Pour $x < -1$ : les entiers $-10, -9, \ldots, -2$ conviennent, soit $9$ entiers. Pour $x \ge 4$ : les entiers $4, 5, \ldots, 10$ conviennent, soit $7$ entiers. Au total : $9 + 7 = 16$ entiers.

> **Conclusion.** Il y a $\boxed{16}$ entiers relatifs solutions dans $[-10\,;\,10]$.`,
    r`**Étape 1 — Ce que montre réellement le calcul.**
Pour $x = 1$, l'élève vérifie correctement que $x^2 - 4x + 3 = 0 \le 0$ et $1 \ge 1$. Il a donc prouvé l'implication pour le seul réel $x = 1$. Un exemple ne démontre jamais une propriété universelle.

**Étape 2 — Éliminer A.**
La proposition est en réalité vraie : $x^2 - 4x + 3 = (x - 1)(x - 3) \le 0$ équivaut à $1 \le x \le 3$, donc $x \ge 1$. De plus, $x = 0$ ne vérifie pas l'hypothèse ($0^2 - 0 + 3 = 3 > 0$) : ce n'est pas un contre-exemple.

**Étape 3 — Éliminer B et D.**
B est faux : $1^2 - 4 \times 1 + 3 = 0$, l'expression s'annule bien pour $x = 1$. D est faux : tester $x = 3$ ajoute un exemple, pas une démonstration. Seule C décrit la faute.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que vérifier l'énoncé sur un seul exemple ne démontre pas une propriété valable pour tout réel $x$. »`,
  ],
  "1re-logique-formulaire-s0": [
    r`**Étape 1 — Remplacer $P$ par V et $Q$ par F.**
On donne $P$ vraie et $Q$ fausse. La conjonction $P \land Q$ n'est vraie que si les deux propositions sont vraies : ici $P \land Q$ est fausse, ce qui élimine A. La négation $\neg P$ est fausse puisque $P$ est vraie : C est éliminée.

**Étape 2 — Évaluer la disjonction.**
La disjonction $P \lor Q$ est vraie dès que l'une au moins des deux propositions est vraie. Comme $P$ est vraie, $P \lor Q$ est vraie : B est correcte. Comme $P \lor Q$ est vraie, sa négation $\neg(P \lor Q)$ est fausse : D est éliminée.

**Étape 3 — Vérifier.**
Pour $(P,Q)=(V,F)$ : $P \land Q$ vaut F, $P \lor Q$ vaut V, $\neg P$ vaut F et $\neg(P \lor Q)$ vaut F. Une seule proposition est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $P \lor Q$ est vraie ».`,
    r`**Étape 1 — Nier une première fois.**
La négation $\neg P$ est vraie si et seulement si $P$ est fausse. Ici $P$ est vraie, donc $\neg P$ est fausse.

**Étape 2 — Nier la négation.**
La proposition $\neg P$ étant fausse, sa négation $\neg(\neg P)$ est vraie. On retrouve la règle $\neg(\neg P) \equiv P$ : la double négation conserve la valeur de vérité de $P$.

**Étape 3 — Vérifier.**
Comme $P$ est vraie, $\neg(\neg P)$ est vraie elle aussi. La réponse attendue est donc « vraie ».

> **Conclusion.** La proposition $\neg(\neg P)$ est « vraie ».`,
    r`**Étape 1 — Identifier les deux propositions niées.**
La proposition s'écrit $A \lor B$ avec $A$ : « $x \le 2$ » et $B$ : « $y > 5$ ». Sa négation est $\neg(A \lor B)$.

**Étape 2 — Appliquer la loi de De Morgan.**
$$\neg(A \lor B) \equiv (\neg A) \land (\neg B).$$
Or $\neg(x \le 2)$ s'écrit $x > 2$ et $\neg(y > 5)$ s'écrit $y \le 5$. La négation est donc « $x > 2$ et $y \le 5$ ».

**Étape 3 — Éliminer les autres propositions.**
A nie chaque inégalité mais garde le « ou » au lieu du « et » : c'est faux. B est l'énoncé de départ lui-même. D garde $y > 5$ au lieu de $y \le 5$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x > 2$ et $y \le 5$ ».`,
    r`**Étape 1 — Étudier A et B.**
A s'écrit $R \land \neg R$ avec $R = P$ : si $P$ est vraie, $\neg P$ est fausse, et si $P$ est fausse, $P$ est fausse ; A n'est jamais vraie. B s'écrit $R \lor \neg R$ : si $P$ est vraie, $P \lor \neg P$ est vraie ; si $P$ est fausse, $\neg P$ est vraie et la disjonction aussi. B est toujours vraie.

**Étape 2 — Étudier C et D.**
Pour C, posons $R = P \land Q$ : la proposition s'écrit $\neg R \lor R$, c'est le tiers exclu, donc C est toujours vraie. Pour D, prenons $P$ vraie et $Q$ fausse : $(P \lor Q) \land \neg P$ vaut $V \land F = F$, donc D n'est pas toujours vraie.

**Étape 3 — Conclure.**
Seules B et C sont toujours vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P \lor \neg P$ » et la proposition C : « $\neg(P \land Q) \lor (P \land Q)$ ».`,
    r`**Étape 1 — Reconnaître la forme de la proposition.**
La phrase est de la forme $P \land Q$, avec $P$ : « Il pleut » et $Q$ : « Je prends mon parapluie ». Sa négation est $\neg(P \land Q)$.

**Étape 2 — Appliquer la loi de De Morgan.**
$$\neg(P \land Q) \equiv (\neg P) \lor (\neg Q).$$
Le « et » devient « ou » et chaque proposition est niée : on obtient « Il ne pleut pas ou je ne prends pas mon parapluie ».

**Étape 3 — Éliminer les distracteurs.**
A remplace le « ou » par « et » : c'est la négation d'une disjonction, pas d'une conjonction. B oublie de nier la seconde proposition. C oublie de nier la première. Seule D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « Il ne pleut pas ou je ne prends pas mon parapluie ».`,
    r`**Étape 1 — Les quatre couples possibles.**
Les couples de valeurs de vérité sont $(V,V)$, $(V,F)$, $(F,V)$ et $(F,F)$.

**Étape 2 — Utiliser l'implication déguisée.**
$P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$. Cette disjonction n'est fausse que si $\neg P$ et $Q$ sont fausses, c'est-à-dire si $P$ est vraie et $Q$ fausse : seul le couple $(V,F)$ rend l'implication fausse.

**Étape 3 — Compter les couples gagnants.**
Les trois autres couples $(V,V)$, $(F,V)$ et $(F,F)$ rendent $P \Rightarrow Q$ vraie. Il y a donc $3$ couples favorables sur $4$.

> **Conclusion.** Le nombre de couples qui rendent $P \Rightarrow Q$ vraie est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'implication.**
Par définition, $P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$ : la proposition B est correcte.

**Étape 2 — Étudier la contraposée.**
$(\neg Q) \Rightarrow (\neg P)$ équivaut à $\neg(\neg Q) \lor \neg P$, soit $Q \lor \neg P$, ce qui est la même disjonction que $(\neg P) \lor Q$. C est donc équivalente.

**Étape 3 — Reconnaître la négation d'une conjonction.**
$\neg(P \land \neg Q)$ équivaut, par De Morgan, à $(\neg P) \lor \neg(\neg Q)$, soit $(\neg P) \lor Q$ : D est correcte. En revanche, A s'écrit $P \lor \neg Q$ ; pour $P$ vraie et $Q$ fausse, A est vraie alors que $P \Rightarrow Q$ est fausse. A est exclue.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(\neg P) \lor Q$ », la proposition C : « $(\neg Q) \Rightarrow (\neg P)$ » et la proposition D : « $\neg(P \land \neg Q)$ ».`,
    r`**Étape 1 — Étudier les deux termes de la disjonction.**
Le premier terme $\neg(P \lor Q)$ est vrai exactement quand $P \lor Q$ est fausse, c'est-à-dire quand $P$ et $Q$ sont toutes deux fausses. Le second terme $P \land Q$ est vrai exactement quand $P$ et $Q$ sont toutes deux vraies.

**Étape 2 — Examiner les quatre couples.**
- $(V,V)$ : $\neg(P \lor Q)$ est faux mais $P \land Q$ est vrai, donc la disjonction est vraie.
- $(F,F)$ : $\neg(P \lor Q)$ est vrai, donc la disjonction est vraie.
- $(V,F)$ et $(F,V)$ : $P \lor Q$ est vrai donc $\neg(P \lor Q)$ est faux, et $P \land Q$ est faux ; la disjonction est fausse.

**Étape 3 — Compter.**
La proposition est vraie pour deux couples seulement : $(V,V)$ et $(F,F)$.

> **Conclusion.** La proposition est vraie pour $\boxed{2}$ couples de valeurs de vérité.`,
    r`**Étape 1 — Nier l'implication.**
La négation de $P \Rightarrow T$ est $P \land \neg T$ : on garde l'hypothèse $P$ sans la nier et on nie la conclusion. Avec $T = Q \land R$, on obtient $P \land \neg(Q \land R)$.

**Étape 2 — Appliquer De Morgan à la conclusion.**
$$\neg(Q \land R) \equiv (\neg Q) \lor (\neg R).$$
Ainsi la négation cherchée est $P \land (\neg Q \lor \neg R)$.

**Étape 3 — Éliminer les autres propositions.**
B applique mal De Morgan : la négation d'une conjonction est une disjonction, pas une conjonction de négations. C et D nient aussi $P$, comme si l'on transformait l'implication en disjonction, ce qui donne une proposition différente. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $P \land (\neg Q \lor \neg R)$ ».`,
    r`**Étape 1 — Exploiter l'hypothèse.**
Dire que $P \land Q$ est fausse signifie que $\neg(P \land Q)$ est vraie : la proposition C est vraie. Les lois de De Morgan donnent $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ : la proposition A est vraie elle aussi.

**Étape 2 — Reconnaître une implication déguisée.**
$P \Rightarrow \neg Q$ équivaut à $(\neg P) \lor (\neg Q)$, d'après l'implication déguisée. C'est exactement la proposition A, vraie d'après l'hypothèse : D est donc vraie.

**Étape 3 — Chercher un contre-exemple pour B.**
Prenons $P$ fausse et $Q$ vraie. Alors $P \land Q$ est fausse, mais $P \lor \neg Q$ vaut $F \lor F = F$. La proposition B n'est pas nécessairement vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\neg P \lor \neg Q$ », la proposition C : « $\neg(P \land Q)$ » et la proposition D : « $P \Rightarrow \neg Q$ ».`,
    r`**Étape 1 — Nier l'implication.**
La négation de $P \Rightarrow Q$ est $P \land \neg Q$. Si $P \Rightarrow Q$ est fausse, alors son opposé $P \land \neg Q$ est vraie.

**Étape 2 — Lire les valeurs de vérité.**
Pour que la conjonction $P \land \neg Q$ soit vraie, il faut que les deux propositions soient vraies : $P$ est vraie et $\neg Q$ est vraie, donc $Q$ est fausse.

**Étape 3 — Conclure pour $\neg P$.**
Puisque $P$ est vraie, sa négation $\neg P$ est fausse.

> **Conclusion.** La proposition $\neg P$ est « fausse ».`,
    r`**Étape 1 — Séparer selon la valeur de $R$.**
Si $R$ est vraie, la disjonction $(P \land \neg Q) \lor R$ est vraie quelles que soient les valeurs de $P$ et $Q$ : cela donne $4$ configurations ($P$ et $Q$ quelconques).

**Étape 2 — Étudier le cas où $R$ est fausse.**
Si $R$ est fausse, la proposition devient $P \land \neg Q$. Elle est vraie exactement pour $P$ vraie et $Q$ fausse, soit une seule configuration : $(V,F,F)$.

**Étape 3 — Additionner.**
On obtient $4+1=5$ configurations favorables sur $8$.

> **Conclusion.** La proposition est vraie pour $\boxed{5}$ configurations.`,
    r`**Étape 1 — Nier l'implication.**
La négation de $A \Rightarrow B$ est $A \land \neg B$. En posant $A = P \lor Q$ et $B = R \land S$, on obtient $(P \lor Q) \land \neg(R \land S)$ : l'hypothèse n'est pas niée, seule la conclusion l'est.

**Étape 2 — Nier la conclusion avec De Morgan.**
$$\neg(R \land S) \equiv (\neg R) \lor (\neg S).$$
La négation cherchée est donc $(P \lor Q) \land (\neg R \lor \neg S)$.

**Étape 3 — Éliminer les distracteurs.**
A utilise $\neg R \land \neg S$, ce qui est faux par De Morgan. B et D nient aussi $P \lor Q$ (correctement pour B, avec $\neg P \land \neg Q$), mais la négation d'une implication ne nie jamais son hypothèse : c'est faux ici. Seule C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $(P \lor Q) \land (\neg R \lor \neg S)$ ».`,
    r`**Étape 1 — Traduire $R$.**
Posons $A$ : « $x \ge 2$ », $B$ : « $y < 5$ » et $C$ : « $x+y \ge 7$ ». Alors $R$ s'écrit $(A \land B) \Rightarrow C$.

**Étape 2 — Nier l'implication.**
La négation est $(A \land B) \land \neg C$, soit $x \ge 2$ et $y < 5$ et $x+y < 7$ : la proposition B est correcte. La proposition C remplace $x+y < 7$ par $x+y \le 7$, qui n'est pas la négation de $x+y \ge 7$ : elle est exclue.

**Étape 3 — Reconnaître $R$ autrement.**
L'implication déguisée donne $R \equiv \neg(A \land B) \lor C$, soit $(x < 2 \text{ ou } y \ge 5) \text{ ou } x+y \ge 7$ : la proposition A est $R$ lui-même, pas $\neg R$. La proposition D est la négation de cette disjonction, donc bien $\neg R$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \ge 2$ et $y < 5$ et $x+y < 7$ » et la proposition D : « $\neg((x < 2 \text{ ou } y \ge 5) \text{ ou } x+y \ge 7)$ ».`,
    r`**Étape 1 — Exploiter $P \Rightarrow Q$ fausse.**
La négation de $P \Rightarrow Q$ est $P \land \neg Q$. Donc $P$ est vraie et $Q$ est fausse.

**Étape 2 — Exploiter $Q \Rightarrow R$ vraie.**
$Q \Rightarrow R$ équivaut à $(\neg Q) \lor R$. Comme $Q$ est fausse, $\neg Q$ est vraie et la disjonction est vraie quelle que soit la valeur de $R$ : cette hypothèse ne détermine pas $R$.

**Étape 3 — Évaluer $R \Rightarrow P$.**
$R \Rightarrow P$ équivaut à $(\neg R) \lor P$. Or $P$ est vraie, donc $(\neg R) \lor P$ est vraie que $R$ soit vraie ou fausse. La proposition $R \Rightarrow P$ est donc toujours vraie.

> **Conclusion.** La proposition $R \Rightarrow P$ est « vraie ».`,
    r`**Étape 1 — Séparer selon la valeur de $Q$.**
Si $Q$ est fausse, $\neg Q$ est vraie donc $\neg Q \lor R$ est vraie, et $P \lor Q$ vaut $P$. La proposition devient $P \land V$, vraie si et seulement si $P$ est vraie : cela donne $(V,F,V)$ et $(V,F,F)$, soit $2$ cas.

**Étape 2 — Traiter le cas où $Q$ est vraie.**
Si $Q$ est vraie, $P \lor Q$ est vraie et $\neg Q \lor R$ vaut $R$. La proposition devient $V \land R$, vraie si et seulement si $R$ est vraie : cela donne $(V,V,V)$ et $(F,V,V)$, soit $2$ cas.

**Étape 3 — Additionner.**
Au total, $2+2=4$ configurations rendent la proposition vraie sur les $8$ possibles.

> **Conclusion.** La proposition est vraie pour $\boxed{4}$ configurations.`,
    r`**Étape 1 — Réécrire A avec des disjonctions.**
$P \Rightarrow Q$ équivaut à $\neg P \lor Q$ et $Q \Rightarrow P$ à $\neg Q \lor P$. Leur disjonction $\neg P \lor Q \lor \neg Q \lor P$ contient $P \lor \neg P$, toujours vraie : A est toujours vraie.

**Étape 2 — Justifier C.**
Si $P \land Q$ est vraie, alors $P$ est vraie : l'implication $(P \land Q) \Rightarrow P$ ne peut pas avoir un antécédent vrai et un conséquent faux. C est toujours vraie.

**Étape 3 — Réfuter B et D.**
Pour B, avec $P$ vraie et $Q$ fausse, $P \lor Q$ est vraie mais $P \land Q$ est fausse : B est fausse. Pour D, avec $P$ fausse et $Q$ vraie, $P \Rightarrow Q$ est vraie et $Q \Rightarrow P$ est fausse : D est fausse. Seules A et C sont des tautologies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(P \Rightarrow Q) \lor (Q \Rightarrow P)$ » et la proposition C : « $(P \land Q) \Rightarrow P$ ».`,
    r`**Étape 1 — Traduire « $P \Rightarrow Q$ fausse ».**
La négation de $P \Rightarrow Q$ est $P \land \neg Q$. Ainsi, $P \Rightarrow Q$ fausse impose que $P$ soit vraie et que $Q$ soit fausse.

**Étape 2 — Traduire « $Q \Rightarrow R$ fausse ».**
De même, $Q \Rightarrow R$ fausse impose que $Q$ soit vraie et que $R$ soit fausse. Les deux premières conditions exigent donc à la fois $Q$ fausse et $Q$ vraie : c'est contradictoire.

**Étape 3 — Conclure sur l'existence.**
Aucune paire de propositions ne peut rendre $P \Rightarrow Q$ et $Q \Rightarrow R$ fausses en même temps ; à plus forte raison, les trois implications ne peuvent pas être toutes fausses. De telles propositions n'existent pas.

> **Conclusion.** La réponse est « non » : de telles propositions n'existent pas.`,
    r`**Étape 1 — Traduire chaque implication.**
$P \Rightarrow Q$ est fausse seulement si $P$ est vraie et $Q$ fausse. Pour que la conjonction des trois implications soit vraie, il faut donc interdire les enchaînements « vraie puis fausse » : une fois qu'une proposition de la chaîne est vraie, toutes celles qui la suivent doivent l'être aussi.

**Étape 2 — Classer les configurations acceptées.**
Les configurations acceptées sont : que des F ; puis $F,F,F,V$ ; puis $F,F,V,V$ ; puis $F,V,V,V$ ; puis que des V. En effet, aucune V ne peut précéder une F.

**Étape 3 — Compter et vérifier.**
On obtient $(F,F,F,F)$, $(F,F,F,V)$, $(F,F,V,V)$, $(F,V,V,V)$ et $(V,V,V,V)$, soit $5$ configurations. Par exemple $(V,F,V,V)$ est refusée car $P \Rightarrow Q$ y est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Traduire les déclarations.**
Notons $a$, $b$, $c$ les valeurs de vérité des déclarations de A, B et C. « B ment » signifie que $b$ est fausse : la déclaration de A équivaut à $\neg b$. De même, B affirme $\neg c$ et C affirme $\neg a \land \neg b$.

**Étape 2 — Résoudre le système.**
On a $a \equiv \neg b$, $b \equiv \neg c$ et $c \equiv \neg a \land \neg b$. Les deux premières donnent $a \equiv c$. La troisième devient $c \equiv \neg c \land \neg b$, ce qui impose $c$ fausse : sinon $\neg c$ serait fausse. Alors $b \equiv \neg c$ est vraie et $a \equiv \neg b$ est fausse.

**Étape 3 — Vérifier.**
Avec $a$ fausse, $b$ vraie et $c$ fausse : A dit « B ment » (faux, car $b$ est vraie) ; B dit « C ment » (vrai, car $c$ est fausse) ; C dit « A et B mentent » (faux, car B ne ment pas). Seul B dit la vérité.

> **Conclusion.** L'élève qui dit la vérité est « B ».`,
  ],
  "1re-logique-formulaire-s1": [
    r`**Étape 1 — Nier le quantificateur universel.**
La négation de « $\forall x \in E,\ P(x)$ » est « $\exists x \in E,\ \neg P(x)$ » : le $\forall$ devient $\exists$.

**Étape 2 — Nier l'inégalité.**
Ici $P(x)$ est « $x^2+1>0$ ». La négation de « $>0$ » est « $\le 0$ », donc
$$\neg(\forall x \in \mathbb{R},\ x^2+1>0) \iff \exists x \in \mathbb{R},\ x^2+1 \le 0.$$

**Étape 3 — Éliminer les distracteurs.**
A garde le bon quantificateur mais nie l'inégalité stricte, ce qui correspondrait à la négation de $x^2+1 \ge 0$. C garde $\forall$. D remplace « $>0$ » par « $\ge 0$ », qui n'est pas sa négation.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists x \in \mathbb{R},\ x^2+1\le 0$ ».`,
    r`**Étape 1 — Relire la définition de l'existence.**
« $\exists x \in E,\ P(x)$ » signifie « il existe au moins un élément $x$ de $E$ tel que $P(x)$ ».

**Étape 2 — Identifier la méthode de preuve.**
Pour prouver une telle proposition, il suffit de présenter un élément précis de $E$ et de vérifier qu'il satisfait $P$ : un seul exemple suffit, inutile de tous les trouver.

**Étape 3 — Donner le vocabulaire.**
L'élément ainsi exhibé s'appelle un témoin. Par exemple, $2$ est un témoin de « $\exists x \in \mathbb{R},\ x^2=4$ ».

> **Conclusion.** L'élément qui prouve l'existence s'appelle un « témoin ».`,
    r`**Étape 1 — Tester chaque élément de $E$.**
On calcule le carré de chaque élément de $E=\{-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$ et on le compare à $4$ : $(-3)^2=9>4$, $(-2)^2=4 \le 4$, $(-1)^2=1 \le 4$, $0^2=0 \le 4$, $1^2=1 \le 4$, $2^2=4 \le 4$.

**Étape 2 — Compter les éléments qui conviennent.**
Seul $-3$ ne vérifie pas la condition. Les éléments qui la vérifient sont donc $-2$, $-1$, $0$, $1$ et $2$, soit cinq éléments.

**Étape 3 — Vérifier.**
$E$ contient six éléments et un seul est exclu : $6-1=5$. Le compte est cohérent.

> **Conclusion.** Cinq éléments de $E$ vérifient $x^2 \le 4$ : la réponse est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la notation $\exists!$.**
La proposition « $\exists! x \in \mathbb{R},\ x^2=9$ » signifie qu'il existe un réel $x$ vérifiant $x^2=9$ et que ce réel est unique.

**Étape 2 — Résoudre l'équation.**
$$x^2=9 \iff x=3 \ \text{ou}\ x=-3.$$
Il y a bien existence, mais deux solutions distinctes : $3$ et $-3$.

**Étape 3 — Conclure sur l'unicité.**
Comme $3 \neq -3$ et que les deux vérifient $x^2=9$, l'unicité est mise en défaut. La proposition $\exists! x \in \mathbb{R},\ x^2=9$ est donc fausse. Sa négation est d'ailleurs vraie : il existe au moins deux réels de carré $9$.

> **Conclusion.** La proposition est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Nier une existence.**
La négation de « $\exists x \in \mathbb{R},\ P(x)$ » est « $\forall x \in \mathbb{R},\ \neg P(x)$ », et $\neg(x^2=a)$ s'écrit $x^2 \neq a$.

**Étape 2 — Reconnaître A et D.**
A applique cette règle avec $a=-1$ : $\neg(\exists x \in \mathbb{R},\ x^2=-1)$ équivaut bien à $\forall x \in \mathbb{R},\ x^2 \neq -1$. D fait de même avec $a=2$. A et D sont vraies.

**Étape 3 — Réfuter B et C.**
La négation de $\forall x,\ x^2 \ge 0$ est $\exists x,\ x^2<0$ : B, qui garde $\forall$, est fausse. La négation de $x \le 3$ est $x>3$, pas $x<3$ : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\neg(\exists x \in \mathbb{R},\ x^2=-1)$ équivaut à $\forall x \in \mathbb{R},\ x^2 \neq -1$. » et la proposition D : « $\neg(\exists x \in \mathbb{R},\ x^2=2)$ équivaut à $\forall x \in \mathbb{R},\ x^2 \neq 2$. ».`,
    r`**Étape 1 — Nier le quantificateur.**
La négation de « $\exists x \in \mathbb{R},\ P(x)$ » est « $\forall x \in \mathbb{R},\ \neg P(x)$ » : le $\exists$ devient donc $\forall$.

**Étape 2 — Nier l'inégalité.**
La négation de « $x^2 \le 3x$ » est « $x^2 > 3x$ » : l'inégalité large devient stricte et le sens s'inverse. Ainsi :
$$\neg(\exists x \in \mathbb{R},\ x^2 \le 3x) \iff \forall x \in \mathbb{R},\ x^2 > 3x.$$

**Étape 3 — Éliminer les distracteurs.**
A garde $\forall$ mais écrit $\ge$ au lieu de $>$ ; B garde le quantificateur $\exists$ ; D recopie la propriété sans la nier. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\forall x \in \mathbb{R},\ x^2 > 3x$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$$x^2=6x \iff x^2-6x=0 \iff x(x-6)=0.$$
Par le produit nul, $x=0$ ou $x=6$.

**Étape 2 — Tenir compte de la condition « non nul ».**
L'énoncé impose $x \neq 0$ : on écarte donc $x=0$. Il reste l'unique candidat $x=6$.

**Étape 3 — Vérifier existence et unicité.**
$6 \neq 0$ et $6^2=36=6\times 6$ : $6$ vérifie bien l'équation. C'est le seul réel non nul solution, donc la proposition « il existe un unique réel non nul tel que $x^2=6x$ » est vraie et cet unique réel vaut $6$.

> **Conclusion.** L'unique réel non nul solution est $\boxed{6}$.`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
$$x^2+2x+5=(x+1)^2-1+5=(x+1)^2+4.$$

**Étape 2 — Justifier qu'il n'y a pas de solution réelle.**
Pour tout réel $x$, $(x+1)^2 \ge 0$, donc $(x+1)^2+4 \ge 4>0$. Ainsi $x^2+2x+5$ n'est jamais nul : l'équation $x^2+2x+5=0$ n'a aucune solution réelle.

**Étape 3 — Répondre à la question posée.**
Tout réel $x$ vérifie $x^2+2x+5 \neq 0$, ce qui réfute la proposition $\exists x \in \mathbb{R},\ x^2+2x+5=0$ (on peut aussi calculer le discriminant $\Delta = 4-20=-16<0$).

> **Conclusion.** La proposition est fausse : la réponse est « non ».`,
    r`**Étape 1 — Nier les quantificateurs dans le même ordre.**
On nie de gauche à droite : $\neg(\forall x,\ \ldots)$ donne $\exists x,\ \neg(\ldots)$, puis $\neg(\exists y,\ \ldots)$ donne $\forall y,\ \neg(\ldots)$. On obtient donc $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ \neg(\ldots)$.

**Étape 2 — Nier la comparaison.**
La négation de « $y > x^2$ » est « $y \le x^2$ ». D'où :
$$\neg(\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y>x^2) \iff \exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y \le x^2.$$

**Étape 3 — Éliminer les distracteurs.**
B et C n'inversent pas correctement les deux quantificateurs ; D garde les deux $\forall$ et l'inégalité stricte inchangée. Seule A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y \le x^2$ ».`,
    r`**Étape 1 — Analyser A et B.**
A : pour un réel $x$ quelconque, $y=x+1$ vérifie $y>x$. A est vraie. B exigerait un réel $y$ supérieur à tous les réels, donc à $y+1$ : impossible. B est fausse.

**Étape 2 — Analyser C et D.**
C : pour $x$ fixé, $y=-x$ vérifie $x+y=0$. C est vraie. D exigerait un même $y$ tel que $x+y=0$ pour tout $x$ : avec $x=0$ puis $x=1$, on aurait $y=0$ et $y=-1$, contradiction. D est fausse.

**Étape 3 — Conclure.**
Seules A et C sont vraies : l'ordre des quantificateurs change le sens de la proposition.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » et la proposition C : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x+y = 0$ ».`,
    r`**Étape 1 — Factoriser par regroupement.**
$$x^3-3x^2-9x+27=x^2(x-3)-9(x-3)=(x-3)(x^2-9).$$

**Étape 2 — Factoriser complètement.**
Comme $x^2-9=(x-3)(x+3)$, on obtient
$$x^3-3x^2-9x+27=(x-3)^2(x+3).$$

**Étape 3 — Compter les solutions distinctes.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x-3=0$ ou $x+3=0$, soit $x=3$ ou $x=-3$. La valeur $3$ est racine double, mais elle ne compte qu'une seule fois comme réel solution. Il y a donc deux réels distincts solutions : $-3$ et $3$.

> **Conclusion.** Il y a deux réels distincts solutions : la réponse est $\boxed{2}$.`,
    r`**Étape 1 — Traduire « il existe un unique ».**
La proposition signifie : il existe au moins un $x$ tel que $f(x)=0$, et deux tels réels sont toujours égaux (unicité).

**Étape 2 — Nier existence et unicité.**
La négation est vraie dans deux cas : soit aucun réel ne vérifie $f(x)=0$, soit il en existe au moins deux (l'unicité tombe). D'où « aucun $x$ ... ou bien au moins deux $x$ ... ».

**Étape 3 — Éliminer les distracteurs.**
A (« au plus un ») inclut encore le cas d'une solution unique ; B impose exactement deux solutions, trop restrictif ; C n'envisage que l'absence de solution. Seule D couvre les deux cas.

> **Conclusion.** La bonne réponse est la proposition D : « il n'existe aucun réel $x$ tel que $f(x) = 0$, ou bien il existe au moins deux réels $x$ tels que $f(x) = 0$ ».`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
La proposition est : pour tout réel $x$, si $x^2>4x$, alors $x>4$. Un contre-exemple est un réel $x$ pour lequel l'hypothèse $x^2>4x$ est vraie mais la conclusion $x>4$ est fausse.

**Étape 2 — Tester chaque nombre.**
$x=5$ : $25>20$ et $5>4$, l'implication est vérifiée. $x=2$ : $4>8$ est faux, l'hypothèse n'est pas remplie. $x=4$ : $16>16$ est faux. $x=-1$ : $(-1)^2=1>-4$ est vrai, mais $-1>4$ est faux.

**Étape 3 — Conclure.**
Seul $x=-1$ satisfait l'hypothèse sans la conclusion : c'est un contre-exemple, qui réfute la proposition universelle.

> **Conclusion.** La bonne réponse est la proposition D : « $x = -1$ ».`,
    r`**Étape 1 — Nier l'implication quantifiée.**
La négation de $\forall x,\ (P(x) \Rightarrow Q(x))$ est $\exists x,\ (P(x) \text{ et } \neg Q(x))$. Ici $\neg(x>1)$ est $x \le 1$ : A est vraie.

**Étape 2 — Exhiber un témoin.**
Pour $x=-2$ : $x^2-1=3>0$ et $-2 \le 1$. Ce témoin prouve B.

**Étape 3 — Réfuter C et D.**
C est fausse : pour $x=-2$, $x \le 1$ mais $x^2=4>1$. Pour D, $x^2-1=0$ a deux solutions $1$ et $-1$, donc $\exists!$ est fausse et sa négation est vraie, alors que $\forall x,\ x^2-1 \neq 0$ est fausse : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de $\forall x \in \mathbb{R},\ (x^2-1>0 \Rightarrow x>1)$ est $\exists x \in \mathbb{R},\ x^2-1>0 \text{ et } x \le 1$. » et la proposition B : « $\exists x \in \mathbb{R},\ x^2-1>0 \text{ et } x \le 1$ est vraie. ».`,
    r`**Étape 1 — Traduire la proposition universelle.**
Pour $m \ge 0$, le trinôme $x^2+mx+4$ a pour coefficient dominant $1>0$. Il est strictement positif pour tout réel $x$ si et seulement si son discriminant est strictement négatif :
$$\Delta = m^2-4\times 1 \times 4 = m^2-16.$$

**Étape 2 — Résoudre l'inégalité.**
$\Delta<0 \iff m^2<16 \iff -4<m<4$. Avec $m \ge 0$, la proposition est vraie pour $m \in \{0\,;\,1\,;\,2\,;\,3\}$.

**Étape 3 — Trouver le premier entier qui échoue.**
Pour $m=4$, $\Delta=0$ et $x^2+4x+4=(x+2)^2$ s'annule en $x=-2$ : la proposition est fausse. Le plus petit entier $m \ge 0$ cherché est donc $4$.

> **Conclusion.** Le plus petit entier $m \ge 0$ qui rend la proposition fausse est $\boxed{4}$.`,
    r`**Étape 1 — Résoudre l'équation.**
$$x^2+x=0 \iff x(x+1)=0 \iff x=0 \ \text{ou}\ x=-1.$$
Il y a deux solutions réelles distinctes.

**Étape 2 — Évaluer la proposition d'origine et sa négation.**
Comme il y a deux solutions, la proposition « $\exists! x \in \mathbb{R},\ x^2+x=0$ » (existence et unicité) est fausse. Sa négation est donc vraie. Or la proposition « $\forall x \in \mathbb{R},\ x^2+x \neq 0$ » est fausse, puisque $x=0$ donne $0^2+0=0$.

**Étape 3 — Conclure.**
La négation correcte de l'unicité est « aucun réel ou bien au moins deux réels vérifient $x^2+x=0$ ». La formulation proposée dans l'énoncé n'est donc pas la négation : l'affirmation est fausse.

> **Conclusion.** Cette négation est incorrecte : la réponse est « faux ».`,
    r`**Étape 1 — Traiter le cas où le coefficient dominant s'annule.**
Si $m=0$, l'équation devient $2x+1=0$, de solution unique $x=-\dfrac{1}{2}$. Donc $m=0$ convient.

**Étape 2 — Traiter le cas $m \neq 0$.**
L'équation est alors du second degré. Elle admet une unique solution réelle si et seulement si son discriminant est nul :
$$\Delta = 2^2-4\times m \times 1 = 4-4m = 0 \iff m=1.$$
Pour $m=1$, l'équation est $(x+1)^2=0$, d'unique solution $x=-1$. Donc $m=1$ convient.

**Étape 3 — Conclure sur la somme.**
Les seules valeurs de $m$ qui conviennent sont $0$ et $1$ : $S=\{0\,;\,1\}$. Leur somme vaut $0+1=1$.

> **Conclusion.** La somme des éléments de $S$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Analyser A et B.**
A : $\exists!$ contient l'existence, donc A est vraie. B : $\neg(\exists x,\ P(x))$ est $\forall x,\ \neg P(x)$, donc B, qui écrit $\forall x \in \mathbb{R},\ f(x) \neq 0$, est vraie.

**Étape 2 — Réfuter C.**
C est fausse : un seul réel vérifiant $f(x)=2$ n'impose pas $f(x)=2$ pour tout $x$.

**Étape 3 — Vérifier D.**
D traduit exactement $\exists!$ (existence d'un zéro et unicité) : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\exists! x \in \mathbb{R},\ f(x) = 0$ implique $\exists x \in \mathbb{R},\ f(x) = 0$. », la proposition B : « La négation de $\exists x \in \mathbb{R},\ f(x) = 0$ est $\forall x \in \mathbb{R},\ f(x) \neq 0$. » et la proposition D : « $\exists! x \in \mathbb{R},\ f(x)=0$ équivaut à : $\exists x \in \mathbb{R},\ f(x)=0$ et, pour tous réels $y$ et $z$, si $f(y)=0$ et $f(z)=0$, alors $y=z$. ».`,
    r`**Étape 1 — Étudier $f$.**
On complète le carré : $f(x)=x^2-4x+3=(x-2)^2-1$. Comme $(x-2)^2 \ge 0$, on a $f(x) \ge -1$ pour tout réel $x$, avec égalité si et seulement si $x=2$. Donc A est vraie et D est vraie (l'unique réel vérifiant $f(x)=-1$ est $2$).

**Étape 2 — Réfuter B.**
$f(x)=3 \iff x^2-4x=0 \iff x(x-4)=0 \iff x=0$ ou $x=4$. Il y a deux solutions distinctes : B est fausse.

**Étape 3 — Vérifier C.**
La négation de $\exists x,\ f(x)<0$ est $\forall x,\ \neg(f(x)<0)$, soit $\forall x,\ f(x) \ge 0$. L'équivalence annoncée est correcte : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in \mathbb{R},\ f(x) \ge -1$ », la proposition C : « La négation de $\exists x \in \mathbb{R},\ f(x) < 0$ est $\forall x \in \mathbb{R},\ f(x) \ge 0$. » et la proposition D : « $\exists! x \in \mathbb{R},\ f(x) = -1$ ».`,
    r`**Étape 1 — Traduire la proposition par une condition sur le discriminant.**
Le trinôme $x^2+mx+m+3$ a pour coefficient dominant $1>0$. Il est strictement positif pour tout réel $x$ si et seulement si
$$\Delta = m^2-4(m+3)=m^2-4m-12<0.$$

**Étape 2 — Résoudre l'inéquation.**
On factorise : $m^2-4m-12=(m-6)(m+2)$. Le produit est négatif si et seulement si $-2<m<6$.

**Étape 3 — Compter les entiers de l'ensemble proposé.**
Parmi $\{-5\,;\,\ldots\,;\,5\}$, les entiers strictement compris entre $-2$ et $6$ sont $-1$, $0$, $1$, $2$, $3$, $4$ et $5$, soit $7$ entiers. Pour $m=-2$, $\Delta=0$ et le trinôme $(x-1)^2$ s'annule, donc la proposition est fausse.

> **Conclusion.** Il y a sept entiers qui conviennent : la réponse est $\boxed{7}$.`,
  ],
  "1re-logique-formulaire-s2": [
    r`**Étape 1 — Rappeler la règle de vérité.**
Une implication $P \Rightarrow Q$ n'est fausse que lorsqu'on a à la fois $P$ vraie et $Q$ fausse. Dans les trois autres cas, elle est vraie.

**Étape 2 — Traduire avec le « ou ».**
En effet, $P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$ : si $P$ est fausse, $(\neg P) \lor Q$ est vraie ; si $P$ est vraie, il faut que $Q$ le soit aussi.

**Étape 3 — Éliminer les autres propositions.**
A, B et D décrivent des situations où l'implication est vraie : A et B parce que $P$ est fausse, D parce que $Q$ est vraie. Seule C donne une implication fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $P$ est vraie et $Q$ est fausse ».`,
    r`**Étape 1 — Identifier les transformations.**
À partir de $P \Rightarrow Q$, on échange $P$ et $Q$ puis on nie les deux propositions : on obtient $(\neg Q) \Rightarrow (\neg P)$.

**Étape 2 — Reconnaître la contraposée.**
Cette implication s'appelle la contraposée de $P \Rightarrow Q$. Elle a toujours la même valeur de vérité que l'implication de départ.

**Étape 3 — Écarter les autres noms.**
La réciproque est $Q \Rightarrow P$ et l'inverse est $(\neg P) \Rightarrow (\neg Q)$ : ni l'une ni l'autre n'échange et ne nie simultanément les deux propositions.

> **Conclusion.** Cette proposition est la « contraposée » de $P \Rightarrow Q$.`,
    r`**Étape 1 — Dresser les quatre cas.**
Les couples de valeurs de vérité pour $(P\,;\,Q)$ sont : (vrai ; vrai), (vrai ; faux), (faux ; vrai) et (faux ; faux).

**Étape 2 — Évaluer l'implication.**
L'implication $P \Rightarrow Q$ est fausse uniquement quand $P$ est vraie et $Q$ fausse, c'est-à-dire pour le couple (vrai ; faux). Elle est donc vraie pour les trois autres couples.

**Étape 3 — Vérifier avec $(\neg P) \lor Q$.**
Pour (vrai ; vrai), $Q$ est vraie. Pour (faux ; vrai) et (faux ; faux), $\neg P$ est vraie. On retrouve bien trois cas favorables sur quatre.

> **Conclusion.** Le nombre de combinaisons qui rendent l'implication vraie est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'implication.**
$P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$ : c'est la proposition A.

**Étape 2 — Utiliser la contraposée.**
La contraposée de $P \Rightarrow Q$ est $(\neg Q) \Rightarrow (\neg P)$, et une implication est toujours équivalente à sa contraposée : c'est la proposition B.

**Étape 3 — Écarter C et D.**
C est l'inverse de l'implication : elle n'est pas équivalente en général. D est au contraire la négation de $P \Rightarrow Q$, car $\neg(P \Rightarrow Q)$ équivaut à $P \land (\neg Q)$ : elle est vraie exactement quand l'implication est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(\neg P) \lor Q$ » et la proposition B : « $(\neg Q) \Rightarrow (\neg P)$ ».`,
    r`**Étape 1 — Rappeler le vocabulaire.**
Lorsque $P \Rightarrow Q$ est vraie, $P$ suffit à obtenir $Q$ : $P$ est une condition suffisante de $Q$. Autrement dit, $Q$ est une condition nécessaire de $P$ : sans $Q$, on ne peut pas avoir $P$.

**Étape 2 — Identifier la bonne formulation.**
La proposition C, « $Q$ est une condition nécessaire de $P$ », est exactement cette traduction.

**Étape 3 — Éliminer les distracteurs.**
A et B échangent les rôles : dans $P \Rightarrow Q$, $P$ est suffisante (et non nécessaire) pour $Q$, tandis que $Q$ est nécessaire (et non suffisante) pour $P$. D traduit l'implication réciproque $Q \Rightarrow P$, qui n'est pas supposée vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $Q$ est une condition nécessaire de $P$ ».`,
    r`**Étape 1 — Nier à l'aide de $(\neg P) \lor Q$.**
On sait que $P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$. La négation de « $A$ ou $B$ » est « non $A$ et non $B$ ». Ici, cela donne $\neg(\neg P) \land (\neg Q)$, c'est-à-dire $P \land (\neg Q)$.

**Étape 2 — Retrouver le résultat par le sens.**
L'implication est fausse exactement lorsque $P$ est vraie et $Q$ fausse : sa négation est donc vraie exactement dans ce cas, ce qui est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est l'inverse de l'implication, qui n'est pas sa négation. C est fausse dès que $P$ est vraie. D est équivalente à l'implication elle-même, donc ce n'est pas sa négation.

> **Conclusion.** La bonne réponse est la proposition B : « $P \land (\neg Q)$ ».`,
    r`**Étape 1 — Réfuter A par un contre-exemple.**
Pour $x = -2$, on a $x^2 = 4 > 1$, mais $-2 \le 1$ : l'implication A est fausse.

**Étape 2 — Vérifier B et C.**
Pour B : si $x \neq -2$, l'hypothèse est fausse et l'implication est vraie ; si $x = -2$, alors $x^2 = 4$. Donc B est vraie pour tout réel $x$. C repose sur l'équivalence de référence $x^2 \ge 1 \iff (x \ge 1 \text{ ou } x \le -1)$ : elle est vraie.

**Étape 3 — Vérifier D.**
L'équivalence $x^2 = x \iff (x = 0 \text{ ou } x = 1)$ est vraie pour tout réel $x$, donc l'implication D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x = -2 \Rightarrow x^2 = 4$ », la proposition C : « $x^2 \ge 1 \Rightarrow (x \ge 1 \text{ ou } x \le -1)$ » et la proposition D : « $x^2 = x \Rightarrow (x = 0 \text{ ou } x = 1)$ ».`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
Pour réfuter $\forall x \in \mathbb{R},\; (P(x) \Rightarrow Q(x))$, il faut exhiber un réel $x_0$ tel que $P(x_0)$ soit vraie et $Q(x_0)$ fausse.

**Étape 2 — Résoudre $x^2 = 9$.**
L'équivalence de référence $x^2 = 9 \iff (x = 3 \text{ ou } x = -3)$ donne deux candidats : $3$ et $-3$.

**Étape 3 — Tester la condition $x < 3$.**
Pour $x = 3$, on a $x \ge 3$ : la conclusion n'est pas contredite. Pour $x = -3$, on a $x^2 = (-3)^2 = 9 \ge 9$ (hypothèse vraie) et $-3 < 3$ (conclusion fausse). Le réel $-3$ est donc un contre-exemple.

> **Conclusion.** Le réel à choisir est $\boxed{-3}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour $x = -3$, on a $x^2 = 9$ (hypothèse vraie) mais $x \neq 3$ (conclusion fausse) : la proposition est fausse, A est fausse et D est vraie.

**Étape 2 — Étudier la réciproque.**
La réciproque « si $x = 3$, alors $x^2 = 9$ » est vraie, car $3^2 = 9$. Donc B est fausse.

**Étape 3 — Étudier la contraposée.**
La contraposée « si $x \neq 3$, alors $x^2 \neq 9$ » est fausse, car $x = -3$ donne $x \neq 3$ et $x^2 = 9$. Donc C est fausse : comme prévu, l'implication et sa contraposée sont toutes deux fausses.

> **Conclusion.** La bonne réponse est la proposition D : « Elle admet $x = -3$ comme contre-exemple. ».`,
    r`**Étape 1 — Justifier A et C.**
$P \Rightarrow Q$ et sa contraposée $(\neg Q) \Rightarrow (\neg P)$ sont équivalentes : A est vraie. Si l'une est fausse, l'autre aussi : C est vraie.

**Étape 2 — Réciproque et inverse.**
L'inverse $(\neg P) \Rightarrow (\neg Q)$ est la contraposée de la réciproque $Q \Rightarrow P$ : réciproque et inverse sont donc équivalentes. B est vraie.

**Étape 3 — Réfuter D.**
« Si $x = 2$, alors $x^2 = 4$ » est vraie, mais sa réciproque est fausse pour $x = -2$ : on a $(-2)^2 = 4$ et $-2 \neq 2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une implication et sa contraposée ont toujours la même valeur de vérité. », la proposition B : « La réciproque et l'inverse d'une même implication ont toujours la même valeur de vérité. » et la proposition C : « Si $P \Rightarrow Q$ est fausse, alors sa contraposée est fausse. ».`,
    r`**Étape 1 — Caractériser les contre-exemples.**
Un entier $x$ réfute la proposition si l'hypothèse $x^2 \ge 1$ est vraie et si la conclusion $x \ge 1$ est fausse, c'est-à-dire si $x^2 \ge 1$ et $x < 1$.

**Étape 2 — Résoudre $x^2 \ge 1$.**
D'après l'équivalence de référence, $x^2 \ge 1 \iff (x \ge 1 \text{ ou } x \le -1)$. Combiné avec $x < 1$, cela impose $x \le -1$.

**Étape 3 — Compter dans $[-3\,;\,3]$.**
Les entiers de $[-3\,;\,3]$ vérifiant $x \le -1$ sont $-3$, $-2$ et $-1$. Les entiers $0$, $1$, $2$, $3$ ne conviennent pas : pour $0$, l'hypothèse $x^2 \ge 1$ est fausse ; pour $1$, $2$, $3$, la conclusion $x \ge 1$ est vraie. Il y a donc trois contre-exemples.

> **Conclusion.** Le nombre d'entiers qui réfutent la proposition est $\boxed{3}$.`,
    r`**Étape 1 — Identifier l'implication.**
On a l'implication $P \Rightarrow Q$ avec $P$ : « $n$ est divisible par $4$ » et $Q$ : « $n$ est pair ».

**Étape 2 — Reconnaître la condition nécessaire.**
Quand $P \Rightarrow Q$ est vraie, $Q$ est une condition nécessaire de $P$ : pour que $P$ soit vraie, il faut que $Q$ le soit. La phrase « pour que $n$ soit divisible par $4$, il faut que $n$ soit pair » traduit donc bien l'implication.

**Étape 3 — Exclure « suffit ».**
« Pour que $n$ soit divisible par $4$, il suffit que $n$ soit pair » signifierait que tout entier pair est divisible par $4$. C'est faux : $n = 2$ est pair mais $2$ n'est pas divisible par $4$.

> **Conclusion.** Le mot correct est « faut » : pour que $n$ soit divisible par $4$, il faut que $n$ soit pair.`,
    r`**Étape 1 — Exploiter la fausseté de $(\neg P) \Rightarrow Q$.**
Une implication n'est fausse que si son hypothèse est vraie et sa conclusion fausse. Donc $\neg P$ est vraie et $Q$ est fausse, ce qui donne $P$ fausse et $Q$ fausse.

**Étape 2 — Évaluer A, B et C.**
A est fausse puisque $P$ est fausse. B : $P \Rightarrow Q$ est l'implication (faux $\Rightarrow$ faux), qui est vraie ; B est donc fausse. C : $Q \Rightarrow P$ est aussi (faux $\Rightarrow$ faux), donc vraie ; C est fausse.

**Étape 3 — Conclure pour D.**
$P \land Q$ est la conjonction de deux propositions fausses : elle est fausse. D est donc vraie.

> **Conclusion.** La bonne réponse est la proposition D : « La proposition $P \land Q$ est fausse. ».`,
    r`**Étape 1 — Vérifier A et B.**
A est l'équivalence de référence $x^2 \ge 1 \iff (x \ge 1 \text{ ou } x \le -1)$. Pour B : $x^2 < 4 \iff x^2 - 4 < 0 \iff (x-2)(x+2) < 0$, ce qui équivaut à $-2 < x < 2$.

**Étape 2 — Réfuter C.**
$x^2 = 2x \iff x^2 - 2x = 0 \iff x(x - 2) = 0 \iff (x = 0 \text{ ou } x = 2)$. La valeur $x = 0$ est oubliée dans C : l'équivalence est fausse.

**Étape 3 — Vérifier D.**
$\lvert x - 1 \rvert \le 2 \iff -2 \le x - 1 \le 2 \iff -1 \le x \le 3$ en ajoutant $1$ à chaque membre. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 \ge 1 \iff (x \ge 1 \text{ ou } x \le -1)$ », la proposition B : « $x^2 < 4 \iff (-2 < x < 2)$ » et la proposition D : « $\lvert x - 1 \rvert \le 2 \iff (-1 \le x \le 3)$ ».`,
    r`**Étape 1 — Traduire la réfutation.**
Un entier $n$ réfute l'implication si « $n$ est multiple de $3$ » est vrai et « $n$ est multiple de $6$ » est faux : $n$ est multiple de $3$ sans être multiple de $6$.

**Étape 2 — Compter ces entiers.**
De $1$ à $60$, il y a $60 \div 3 = 20$ multiples de $3$ et $60 \div 6 = 10$ multiples de $6$. Les multiples de $6$ sont aussi multiples de $3$, donc les contre-exemples sont les autres multiples de $3$ : il y en a $20 - 10 = 10$.

**Étape 3 — Vérifier par la liste.**
Ce sont $3$, $9$, $15$, $21$, $27$, $33$, $39$, $45$, $51$ et $57$ : leur quotient par $3$ est impair, donc aucun n'est divisible par $6$. On compte bien $10$ entiers.

> **Conclusion.** Le nombre d'entiers qui réfutent l'implication est $\boxed{10}$.`,
    r`**Étape 1 — Nier le quantificateur.**
La négation de « pour tout réel $x$ » est « il existe un réel $x$ » : A et D, qui gardent « pour tout », sont éliminées.

**Étape 2 — Nier l'implication.**
La négation de $A \Rightarrow B$ est $A \land (\neg B)$. Ici, l'hypothèse $x^2 \ge 1$ reste vraie, et l'on nie la conclusion $(x \ge 1 \text{ ou } x \le -1)$.

**Étape 3 — Nier la disjonction.**
$\neg(x \ge 1 \text{ ou } x \le -1)$ équivaut à $x < 1$ et $x > -1$, c'est-à-dire $-1 < x < 1$. La négation est donc : il existe un réel $x$ tel que $x^2 \ge 1$ et $-1 < x < 1$, ce qui est la proposition B. C nie l'hypothèse au lieu de la conserver.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un réel $x$ tel que $x^2 \ge 1$ et $-1 < x < 1$ ».`,
    r`**Étape 1 — Traduire la règle.**
Pour une carte, posons $P$ : « la face cachée est une voyelle » et $Q$ : « la face cachée est un nombre pair ». La règle est $P \Rightarrow Q$, fausse seulement si $P$ est vraie et $Q$ fausse.

**Étape 2 — Examiner A et 3.**
La carte A montre une voyelle : l'autre face doit être un nombre pair, sinon la règle est réfutée. La carte 3 montre un nombre impair : par contraposée, si l'autre face était une voyelle, la règle serait fausse ; il faut la retourner.

**Étape 3 — Écarter B et 2.**
La carte B montre une consonne : $P$ est fausse, donc l'implication est vraie quelle que soit l'autre face. La carte 2 montre un nombre pair : $Q$ est vraie, donc l'implication est vraie. Ces deux cartes ne peuvent pas réfuter la règle.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La carte A » et la proposition D : « La carte 3 ».`,
    r`**Étape 1 — Résoudre l'inéquation $x^2 - 4x + 3 \le 0$.**
On factorise : $x^2 - 4x + 3 = (x-1)(x-3)$. Ce trinôme s'annule en $1$ et $3$ et est négatif ou nul entre ses racines, donc $x^2 - 4x + 3 \le 0 \iff 1 \le x \le 3$.

**Étape 2 — Traduire la condition sur $k$.**
L'implication $I$ est vraie pour tout réel $x$ si et seulement si tout réel de l'intervalle $[1\,;\,3]$ vérifie $x \le k$. Or $x$ peut prendre la valeur $3$ (pour $x = 3$), donc il faut $k \ge 3$.

**Étape 3 — Vérifier la minimalité.**
Si $k = 3$, tout $x \in [1\,;\,3]$ vérifie $x \le 3$ : $I$ est vraie. Si $k < 3$, pour $x = 3$ on a $x^2 - 4x + 3 = 0 \le 0$ mais $3 > k$ : $I$ est fausse. Le plus petit $k$ possible est donc $3$.

> **Conclusion.** Le plus petit réel $k$ tel que l'implication soit vraie est $\boxed{3}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$x^2 + 2x - 3 = (x - 1)(x + 3)$ est positif ou nul à l'extérieur des racines $-3$ et $1$ : $x^2 + 2x - 3 \ge 0 \iff (x \le -3 \text{ ou } x \ge 1)$.

**Étape 2 — Caractériser les contre-exemples.**
Un réel $x$ réfute $Q$ si $x^2 + 2x - 3 \ge 0$ et $x < 1$. Or $(x \le -3 \text{ ou } x \ge 1)$ et $x < 1$ équivaut à $x \le -3$.

**Étape 3 — Compter dans $[-6\,;\,4]$.**
Les entiers de $[-6\,;\,4]$ tels que $x \le -3$ sont $-6$, $-5$, $-4$ et $-3$. Pour chacun, $x^2 + 2x - 3$ vaut $21$, $12$, $5$ puis $0$ : l'hypothèse est vraie et $x < 1$. Les entiers $0$ à $4$ ne réfutent pas $Q$. Il y a donc $4$ contre-exemples.

> **Conclusion.** Le nombre d'entiers de $[-6\,;\,4]$ qui réfutent la proposition $Q$ est $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'équivalence.**
L'équivalence signifie que les seules solutions de $x^2 + bx + c = 0$ sont $2$ et $-5$.

**Étape 2 — Factoriser le trinôme.**
Le trinôme unitaire qui s'annule en $2$ et en $-5$ est $(x - 2)(x + 5)$. En développant :
$$(x - 2)(x + 5) = x^2 + 5x - 2x - 10 = x^2 + 3x - 10.$$
On lit donc $b = 3$ et $c = -10$.

**Étape 3 — Vérifier et écarter les autres couples.**
Avec $b = 3$ et $c = -10$, $x^2 + 3x - 10 = (x-2)(x+5)$ s'annule exactement pour $x = 2$ ou $x = -5$. B et D donnent $x^2 - 3x - 10 = (x-5)(x+2)$, de racines $5$ et $-2$ : faux. C donne $c = 10$ au lieu de $-10$ : faux.

> **Conclusion.** La bonne réponse est la proposition A : « $(b\,;\,c) = (3\,;\,-10)$ ».`,
  ],
  "1re-logique-formulaire-s3": [
    r`**Étape 1 — Identifier le statut de la lettre.**
L'égalité $(x+1)^2 = x^2 + 2x + 1$ est vraie pour tout réel $x$ : c'est une identité. La lettre $x$ n'est pas à déterminer, elle parcourt l'ensemble $\mathbb{R}$. C'est donc une variable.

**Étape 2 — Écarter les autres statuts.**
Une inconnue serait la valeur particulière à trouver pour qu'une équation soit vraie : A est faux. Un paramètre serait un réel fixé mais non précisé : C est faux. Enfin, en développant, le membre de gauche vaut $x^2 + 2x + 1$, qui dépend bien de $x$ : D est faux.

**Étape 3 — Conclure.**
Le statut de $x$ est celui d'une variable.

> **Conclusion.** La bonne réponse est la proposition B : « C'est une variable, car elle parcourt l'ensemble des réels. »`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On résout dans $\mathbb{R}$ l'équation $5x - 3 = 2x + 12$. En retranchant $2x$ aux deux membres puis en ajoutant $3$ :
$$5x - 2x = 12 + 3.$$

**Étape 2 — Isoler l'inconnue.**
On obtient $3x = 15$, donc, en divisant par $3$ :
$$x = \dfrac{15}{3} = 5.$$

**Étape 3 — Vérifier.**
Pour $x = 5$ : $5 \times 5 - 3 = 25 - 3 = 22$ et $2 \times 5 + 12 = 10 + 12 = 22$. L'égalité est vraie. La lettre $x$ est une inconnue : sa valeur est imposée par l'équation, contrairement à une variable.

> **Conclusion.** La valeur qui vérifie l'égalité est $\boxed{5}$.`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
Pour réfuter une affirmation universelle « pour tout réel $x$, $P(x)$ », il suffit de trouver un réel $x$ pour lequel $P(x)$ est fausse. Il n'est pas nécessaire de tester toutes les valeurs.

**Étape 2 — Tester chaque valeur proposée.**
Pour $x = 2$ : $x^2 = 4 \ge 2$, A ne réfute pas. Pour $x = 0$ : $x^2 = 0 \ge 0$, B ne réfute pas. Pour $x = -1$ : $x^2 = 1 \ge -1$, C ne réfute pas. Pour $x = \dfrac{1}{2}$ : $x^2 = \dfrac{1}{4}$, or $\dfrac{1}{4} < \dfrac{1}{2}$, donc D réfute l'affirmation.

**Étape 3 — Conclure.**
La valeur $\dfrac{1}{2}$ fournit un contre-exemple : l'affirmation est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Schématiser la situation.**
On veut prouver l'implication $P \Rightarrow Q$, où $P$ est « $n^2$ est impair » et $Q$ est « $n$ est impair ». La méthode utilisée suppose $\neg Q$ (« $n$ est pair ») et démontre $\neg P$ (« $n^2$ est pair »).

**Étape 2 — Identifier la règle.**
Prouver $P \Rightarrow Q$ en supposant $\neg Q$ pour établir $\neg P$ repose sur l'équivalence $(P \Rightarrow Q) \Leftrightarrow (\neg Q \Rightarrow \neg P)$ : c'est le raisonnement par contraposée. Ce n'est pas un raisonnement par l'absurde, car on ne cherche aucune contradiction : on établit directement $\neg P$. Le calcul de $n^2$ pair lorsque $n$ est pair est, lui, une démonstration directe.

**Étape 3 — Conclure.**
La méthode porte le nom de contraposée.

> **Conclusion.** La méthode utilisée est la contraposée : la réponse attendue est « contraposée ».`,
    r`**Étape 1 — Développer pour reconnaître une identité.**
Pour A : $(x+2)^2 = x^2 + 4x + 4$ par l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 2$. A est vraie pour tout réel $x$ : c'est une identité.
Pour C : $(2x-3)(2x+3) = (2x)^2 - 3^2 = 4x^2 - 9$, vraie pour tout réel $x$ : c'est aussi une identité.

**Étape 2 — Reconnaître des équations.**
B s'écrit $x^2 - 9 = 0$, soit $x = 3$ ou $x = -3$ : l'égalité n'est vraie que pour deux valeurs, c'est une équation. D donne $x + 1 = 2x$, soit $x = 1$ : c'est également une équation.

**Étape 3 — Conclure.**
Seules A et C sont des identités.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+2)^2 = x^2 + 4x + 4$ » et la proposition C : « $(2x-3)(2x+3) = 4x^2 - 9$ ».`,
    r`**Étape 1 — Analyser la proposition à démontrer.**
Il s'agit de la proposition universelle : pour tout entier $n$, si $n^2$ est pair alors $n$ est pair. Elle s'écrit : pour tout entier $n$, $P(n) \Rightarrow Q(n)$, avec $P(n)$ : « $n^2$ est pair » et $Q(n)$ : « $n$ est pair ».

**Étape 2 — Nier la proposition.**
Le raisonnement par l'absurde consiste à supposer que la proposition est fausse, c'est-à-dire que sa négation est vraie. La négation de « pour tout $n$, $P(n) \Rightarrow Q(n)$ » est « il existe un entier $n$ tel que $P(n)$ et $\neg Q(n)$ ». On suppose donc qu'il existe un entier $n$ tel que $n^2$ est pair et $n$ est impair.

**Étape 3 — Éliminer les autres hypothèses.**
A oublie que $n^2$ est pair ; B nie $P$ ; D affirme la conclusion. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $n^2$ est pair et $n$ est impair. »`,
    r`**Étape 1 — Rappeler les trois statuts possibles.**
Une inconnue est une lettre dont on cherche la valeur pour résoudre une équation ; une variable parcourt un ensemble dans une identité ou une propriété universelle ; un paramètre est un réel fixé mais non précisé.

**Étape 2 — Appliquer à l'énoncé.**
Ici, $m$ est introduit par « Soit $m$ un réel fixé » : sa valeur ne change pas pendant le raisonnement, mais elle n'est pas précisée. C'est $x$ qui est l'inconnue de l'équation $x^2 + x + m = 0$. La lettre $m$ est donc un paramètre.

**Étape 3 — Écarter les autres propositions.**
B confond $m$ avec l'inconnue $x$ ; C confond $m$ avec une variable ; D est faux car rien n'impose $m = 0$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « C'est un paramètre : sa valeur est fixée mais non précisée, et on discute souvent selon ses valeurs. »`,
    r`**Étape 1 — Traduire l'hypothèse.**
Soit $n$ un entier impair. Il s'écrit $n = 2k + 1$ avec $k \in \mathbb{Z}$. On choisit ainsi le cas « impair » d'une disjonction de cas sur la parité des entiers (pair ou impair).

**Étape 2 — Développer le carré.**
$$n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1.$$
En posant $q = k^2 + k$, l'entier $q$ vérifie $n^2 = 4q + 1$.

**Étape 3 — Lire la division euclidienne.**
L'écriture $n^2 = 4q + 1$ avec $0 \le 1 < 4$ est la division euclidienne de $n^2$ par $4$. Le reste est donc $1$. On vérifie par exemple avec $n = 3$ : $n^2 = 9 = 4 \times 2 + 1$.

> **Conclusion.** Le reste de la division euclidienne de $n^2$ par $4$ est $\boxed{1}$.`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
Pour tout réel $x$,
$$x^2 + x + m = \left(x + \dfrac{1}{2}\right)^2 - \dfrac{1}{4} + m.$$

**Étape 2 — Analyser le signe.**
Le carré $\left(x + \dfrac{1}{2}\right)^2$ est toujours positif ou nul, et il s'annule pour $x = -\dfrac{1}{2}$. Donc, pour tout réel $x$, $x^2 + x + m \ge m - \dfrac{1}{4}$, avec égalité en $x = -\dfrac{1}{2}$.

**Étape 3 — Conclure.**
L'inégalité $x^2 + x + m \ge 0$ est vraie pour tout réel $x$ si et seulement si $m - \dfrac{1}{4} \ge 0$, c'est-à-dire $m \ge \dfrac{1}{4}$. Le plus petit réel $m$ possible est donc $\dfrac{1}{4} = 0.25$. Pour $m = \dfrac{1}{4}$, le trinôme vaut $\left(x + \dfrac{1}{2}\right)^2 \ge 0$.

> **Conclusion.** Le plus petit réel $m$ est $\boxed{0.25}$.`,
    r`**Étape 1 — Exploiter $p^2 = 2q^2$.**
Comme $p^2 = 2q^2$, l'entier $p^2$ est pair. Le carré d'un entier impair étant impair, $p$ est pair.

**Étape 2 — En déduire que $q$ est pair.**
Il existe un entier $p'$ tel que $p = 2p'$. Alors $p^2 = 4p'^2$, et l'égalité $p^2 = 2q^2$ donne $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$. Ainsi $q^2$ est pair, donc $q$ est pair par le même argument.

**Étape 3 — Constater la contradiction.**
$p$ et $q$ sont tous deux pairs, donc divisibles par $2$ : leur plus grand diviseur commun est au moins $2$, ce qui contredit $\mathrm{pgcd}(p,q) = 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $p$ est pair, donc $q$ est pair, ce qui contredit $\mathrm{pgcd}(p,q) = 1$. »`,
    r`**Étape 1 — Comprendre la notion de témoin.**
Pour prouver une affirmation d'existence, il suffit d'exhiber un exemple, appelé témoin, qui vérifie les conditions. Il faut ici deux irrationnels dont la somme est un entier strictement positif.

**Étape 2 — Tester les couples proposés.**
A : $\sqrt{2} + \sqrt{3}$ n'est pas entier. B : $\sqrt{2}$ est irrationnel ; si $2 - \sqrt{2}$ était rationnel, alors $\sqrt{2} = 2 - (2-\sqrt{2})$ le serait aussi, absurde. Leur somme vaut $2$ : B convient. C : $0$ est rationnel, donc C ne convient pas. D : $\sqrt{3}$ et $4-\sqrt{3}$ sont irrationnels (même raisonnement) et leur somme vaut $4$ : D convient.

**Étape 3 — Conclure.**
Bilan : seuls B et D conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\left(\sqrt{2}\,;\,2-\sqrt{2}\right)$ » et la proposition D : « $\left(\sqrt{3}\,;\,4-\sqrt{3}\right)$ ».`,
    r`**Étape 1 — Faire apparaître le début d'un carré.**
On sait que $(x+2)^2 = x^2 + 4x + 4$. L'expression $x^2 + 4x + 5$ contient donc le début du développement de $(x+2)^2$ :
$$x^2 + 4x + 5 = (x^2 + 4x + 4) + 1 = (x+2)^2 + 1.$$

**Étape 2 — Vérifier l'identité.**
En développant : $(x+2)^2 + 1 = x^2 + 4x + 4 + 1 = x^2 + 4x + 5$. L'égalité est vraie pour tout réel $x$ : c'est une identité, avec $a = 2$ et $b = 1$.

**Étape 3 — Interpréter.**
Cette écriture montre que $x^2 + 4x + 5 = (x+2)^2 + 1 \ge 1 > 0$ pour tout réel $x$.

> **Conclusion.** L'expression obtenue est $\boxed{(x+2)^2+1}$.`,
    r`**Étape 1 — Procéder par disjonction de cas.**
On partage $\mathbb{R}$ en trois intervalles selon la position de $x$ par rapport à $-3$ et $2$.

**Étape 2 — Calculer $f(x)$ sur chaque intervalle.**
Si $x \le -3$ : $f(x) = (2 - x) + (-3 - x) = -1 - 2x \ge 5$, car $x \le -3$ donne $-2x \ge 6$ ; l'égalité a lieu en $x = -3$.
Si $-3 \le x \le 2$ : $f(x) = (2 - x) + (x + 3) = 5$.
Si $x \ge 2$ : $f(x) = (x - 2) + (x + 3) = 2x + 1 \ge 5$, avec égalité en $x = 2$.

**Étape 3 — Conclure.**
Le minimum de $f$ vaut $5$ et il est atteint pour tout $x$ de l'intervalle $[-3\,;\,2]$, et seulement pour ceux-là. A oublie les valeurs intermédiaires, C exclut les bornes où l'égalité a pourtant lieu, D ne contient pas $-3$.

> **Conclusion.** La bonne réponse est la proposition B : « l'intervalle fermé $[-3\,;\,2]$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
L'équation $x^2 + mx + m - 1 = 0$ est du second degré avec $a = 1$, $b = m$ et $c = m - 1$. Son discriminant vaut
$$\Delta = m^2 - 4 \times 1 \times (m - 1) = m^2 - 4m + 4 = (m - 2)^2.$$

**Étape 2 — Discuter selon le signe de $\Delta$.**
Pour tout réel $m$, $\Delta = (m-2)^2 \ge 0$. Si $m \neq 2$, alors $\Delta > 0$ et l'équation admet deux solutions réelles distinctes. Si $m = 2$, alors $\Delta = 0$ et l'équation admet une unique solution réelle, $x = -\dfrac{m}{2} = -1$.

**Étape 3 — Vérifier.**
Pour $m = 2$, l'équation devient $x^2 + 2x + 1 = 0$, soit $(x+1)^2 = 0$, donc $x = -1$ est l'unique solution. On peut aussi factoriser : $(x+1)(x+m-1) = 0$ donne $x = -1$ ou $x = 1-m$ ; l'unicité impose $1 - m = -1$, soit $m = 2$.

> **Conclusion.** L'équation admet une unique solution réelle pour $m = \boxed{2}$.`,
    r`**Étape 1 — Étudier A.**
Pour tous réels $x$ et $y$, $(x-y)^2 \ge 0$, donc $x^2 - 2xy + y^2 \ge 0$, c'est-à-dire $x^2 + y^2 \ge 2xy$. A est vraie.

**Étape 2 — Étudier B et C.**
B est l'identité remarquable $(x+y)^2 = x^2 + 2xy + y^2$, vraie pour tous réels $x$ et $y$.
C est fausse : avec $x = 1$ et $y = -1$, on a $x^2 = y^2 = 1$ mais $x \neq y$. Ce contre-exemple suffit à réfuter C.

**Étape 3 — Étudier D.**
Si $0 \le x \le y$, alors $x \ge 0$ et $y \ge 0$. En multipliant $x \le y$ par $x \ge 0$ on obtient $x^2 \le xy$, puis en multipliant $x \le y$ par $y \ge 0$ on obtient $xy \le y^2$. Donc $x^2 \le y^2$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 + y^2 \ge 2xy$ », la proposition B : « $(x+y)^2 = x^2 + 2xy + y^2$ » et la proposition D : « si $0 \le x \le y$, alors $x^2 \le y^2$ ».`,
    r`**Étape 1 — Factoriser $n^3 - n$.**
Pour tout entier naturel $n$,
$$n^3 - n = n(n^2 - 1) = n(n-1)(n+1) = (n-1)\,n\,(n+1).$$
On obtient le produit de trois entiers consécutifs.

**Étape 2 — Montrer la divisibilité par $2$ et par $3$ par disjonction de cas.**
Parmi deux entiers consécutifs $n-1$ et $n$, l'un est pair : le produit est divisible par $2$.
Parmi trois entiers consécutifs, l'un est un multiple de $3$, donc le produit est divisible par $3$.

**Étape 3 — Conclure.**
Le produit est divisible par $2$ et par $3$, qui sont premiers entre eux, donc il est divisible par $6$. Ainsi $n^3 - n = 6q$ pour un certain entier $q$, et le reste de la division euclidienne par $6$ est $0$. Vérification : pour $n = 2$, $8 - 2 = 6$.

> **Conclusion.** Le reste de la division euclidienne de $n^3 - n$ par $6$ est $\boxed{0}$.`,
    r`**Étape 1 — Étudier le cas $x \ge 5$.**
Si $x \ge 5$, alors $\lvert x - 5 \rvert = x - 5$ et
$$x^2 - 5x + 9 - \lvert x-5 \rvert = x^2 - 6x + 14 = (x-3)^2 + 5 \ge 5 > 0.$$
L'inégalité est vraie et il n'y a jamais égalité dans ce cas.

**Étape 2 — Étudier le cas $x < 5$.**
Si $x < 5$, alors $\lvert x - 5 \rvert = 5 - x$ et
$$x^2 - 5x + 9 - \lvert x-5 \rvert = x^2 - 4x + 4 = (x-2)^2 \ge 0.$$
L'inégalité est encore vraie, avec égalité si et seulement si $x - 2 = 0$, soit $x = 2$. Or $2 < 5$, donc ce cas est bien compatible.

**Étape 3 — Conclure.**
Les deux cas couvrent tous les réels : l'inégalité est vraie pour tout $x$, et l'égalité a lieu uniquement pour $x = 2$. Vérification : $2^2 - 5 \times 2 + 9 = 3$ et $\lvert 2 - 5 \rvert = 3$.

> **Conclusion.** L'égalité a lieu pour $\boxed{2}$.`,
    r`**Étape 1 — Traiter le cas où le coefficient de $x^2$ s'annule.**
Si $m = 1$, l'équation devient $2x = 0$, soit $x = 0$. Elle admet exactement une solution réelle : $m = 1$ convient.

**Étape 2 — Traiter le cas $m \neq 1$.**
L'équation est alors du second degré, avec $a = m-1$, $b = 2$, $c = m-1$. Son discriminant vaut
$$\Delta = 2^2 - 4(m-1)^2 = 4\left(1 - (m-1)^2\right).$$
Elle admet exactement une solution réelle si et seulement si $\Delta = 0$, soit $(m-1)^2 = 1$, donc $m - 1 = 1$ ou $m - 1 = -1$ : $m = 2$ ou $m = 0$. Ces deux valeurs sont différentes de $1$.

**Étape 3 — Conclure.**
Les valeurs qui conviennent sont $m = 0$, $m = 1$ et $m = 2$, soit $3$ valeurs.

> **Conclusion.** L'équation admet exactement une solution réelle pour $\boxed{3}$ valeurs de $m$.`,
    r`**Étape 1 — Traduire la condition à l'aide d'un discriminant.**
Pour $m$ fixé, le trinôme $x^2 + 2mx + (m+2)$ a pour coefficient dominant $1 > 0$. Il est strictement positif pour tout réel $x$ si et seulement si son discriminant est strictement négatif.

**Étape 2 — Calculer et factoriser le discriminant.**
$$\Delta = (2m)^2 - 4 \times 1 \times (m+2) = 4m^2 - 4m - 8 = 4(m^2 - m - 2) = 4(m-2)(m+1).$$
Ainsi $P_m$ est vraie si et seulement si $(m-2)(m+1) < 0$, c'est-à-dire $-1 < m < 2$.

**Étape 3 — Compter les entiers relatifs.**
Les entiers relatifs strictement compris entre $-1$ et $2$ sont $0$ et $1$ : il y en a $2$. Vérification : pour $m = 0$, $x^2 + 2 \ge 2 > 0$ ; pour $m = 1$, $x^2 + 2x + 3 = (x+1)^2 + 2 > 0$. Pour $m = -1$ ou $m = 2$, le trinôme s'annule (en $x = 1$ ou $x = -2$).

> **Conclusion.** Il existe $\boxed{2}$ entiers relatifs $m$ tels que $P_m$ soit vraie.`,
    r`**Étape 1 — Commencer par l'identité proposée.**
Pour tout entier naturel $n$,
$$n^4 + 4 = (n^2 + 2)^2 - 4n^2 = (n^2 + 2)^2 - (2n)^2.$$
C'est une différence de deux carrés, que l'on factorise :
$$n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2).$$

**Étape 2 — Traiter les petits cas par disjonction de cas.**
Pour $n = 0$ : $n^4 + 4 = 4$, qui n'est pas premier. Pour $n = 1$ : $n^4 + 4 = 5$, qui est premier. Pour $n \ge 2$ : $n^2 - 2n + 2 = (n-1)^2 + 1 \ge 2$ et $n^2 + 2n + 2 \ge 10 > 1$. Le nombre $n^4 + 4$ est donc le produit de deux entiers strictement supérieurs à $1$ : il n'est pas premier.

**Étape 3 — Conclure.**
Seul $n = 1$ convient, ce qui donne un seul entier naturel.

> **Conclusion.** Il y a $\boxed{1}$ entier naturel $n$ tel que $n^4 + 4$ soit premier.`,
  ],
};
