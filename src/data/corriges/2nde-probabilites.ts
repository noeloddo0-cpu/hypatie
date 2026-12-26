const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-probabilites` (Probabilités conditionnelles et arbres pondérés).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-probabilites-ex1": r`
**Étape 1 — Reconnaître la probabilité conditionnelle.**
L'énoncé donne $P(A) = 0{,}4$ et $P(A \cap B) = 0{,}12$. La notation $P_A(B)$ désigne la probabilité que $B$ se réalise sachant que $A$ est réalisé. Par définition, si $P(A) \neq 0$ :
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$

**Étape 2 — Remplacer par les valeurs.**
Ici $P(A) = 0{,}4 \neq 0$, donc la formule s'applique :
$$P_A(B) = \frac{0{,}12}{0{,}4} = \frac{1{,}2}{4} = 0{,}3.$$

**Étape 3 — Vérifier la cohérence.**
On contrôle en multipliant : $P(A) \times P_A(B) = 0{,}4 \times 0{,}3 = 0{,}12 = P(A \cap B)$. De plus, $0 \le 0{,}3 \le 1$. Le résultat est donc cohérent avec les données.

> **Conclusion.** On a $P_A(B) = \boxed{0{,}3}$.
`,
  "2nde-probabilites-ex2": r`
**Étape 1 — Traduire les données sur l'arbre.**
La branche $A$ a pour probabilité $P(A) = 0{,}6$, donc l'événement contraire $\overline{A}$ a pour probabilité
$$P(\overline{A}) = 1 - P(A) = 1 - 0{,}6 = 0{,}4.$$
Les probabilités conditionnelles portées par les branches suivantes sont $P_A(B) = 0{,}2$ et $P_{\overline{A}}(B) = 0{,}5$.

**Étape 2 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline{A}$ forment une partition de l'univers. L'événement $B$ est la réunion des deux chemins incompatibles $A \cap B$ et $\overline{A} \cap B$, donc
$$P(B) = P(A \cap B) + P(\overline{A} \cap B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B).$$

**Étape 3 — Calculer.**
$$P(B) = 0{,}6 \times 0{,}2 + 0{,}4 \times 0{,}5 = 0{,}12 + 0{,}20 = 0{,}32.$$

**Étape 4 — Vérifier.**
On a bien $P(B) = P(A \cap B) + P(\overline{A} \cap B) = 0{,}12 + 0{,}20 = 0{,}32$, et $0 \le 0{,}32 \le 1$. Le résultat est cohérent.

> **Conclusion.** On obtient $P(B) = \boxed{0{,}32}$.
`,
  "2nde-probabilites-ex3": r`
**Étape 1 — Rappeler la définition de l'indépendance.**
Deux événements $A$ et $B$ sont indépendants si et seulement si
$$P(A \cap B) = P(A) \times P(B).$$
C'est cette règle qui permet de calculer la probabilité de l'intersection à partir des probabilités de chaque événement.

**Étape 2 — Calculer $P(A \cap B)$.**
Avec $P(A) = 0{,}5$ et $P(B) = 0{,}3$, on obtient
$$P(A \cap B) = 0{,}5 \times 0{,}3 = 0{,}15.$$

**Étape 3 — Éliminer les autres propositions.**
- A : $0{,}8$ est la somme $P(A) + P(B)$. Ce serait $P(A \cup B)$ seulement si $A$ et $B$ étaient incompatibles, ce qui n'est pas le cas ici.
- C : $0{,}2$ est la différence $0{,}5 - 0{,}3$, qui n'intervient pas dans la formule de l'indépendance.
- D : l'énoncé précise que les événements sont indépendants ; les deux probabilités données suffisent alors à déterminer $P(A \cap B)$ par la formule du produit.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}15$ ».
`,
  "2nde-probabilites-ex4": r`
**Étape 1 — Modéliser l'expérience.**
On choisit une personne au hasard parmi $100$ : les $100$ issues sont équiprobables. Notons $A$ l'événement « la personne pratique la course à pied » et $B$ l'événement « elle pratique la natation ». On sait que $A$ correspond à $60$ personnes, $B$ à $30$ personnes et $A \cap B$ à $24$ personnes.

**Étape 2 — Traduire la question.**
« Pratique la natation sachant qu'elle pratique la course à pied » se traduit par $P_A(B)$.

**Étape 3 — Se restreindre aux coureurs.**
Sachant que $A$ est réalisé, l'univers se réduit aux $60$ coureurs, qui sont équiprobables. Parmi eux, $24$ pratiquent aussi la natation. Ainsi
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{24/100}{60/100} = \frac{24}{60} = \frac{2}{5} = 0{,}4.$$

**Étape 4 — Vérifier les effectifs.**
On a $36$ personnes qui font seulement de la course, $24$ qui font les deux et $30 - 24 = 6$ qui font seulement de la natation. Le total partiel $36 + 24 + 6 = 66$ laisse $34$ personnes ne pratiquant ni l'un ni l'autre : les données sont cohérentes.

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}4}$.
`,
  "2nde-probabilites-ex5": r`
**Étape 1 — Poser les événements et les données.**
Notons $M$ l'événement « la personne est malade » et $T^+$ l'événement « le test est positif ».
- La maladie touche $1\,\%$ de la population : $P(M) = 0{,}01$, donc $P(\overline{M}) = 0{,}99$.
- La sensibilité vaut $90\,\%$ : $P_M(T^+) = 0{,}90$.
- La spécificité vaut $95\,\%$ : $P_{\overline{M}}(T^-) = 0{,}95$, donc $P_{\overline{M}}(T^+) = 1 - 0{,}95 = 0{,}05$.
On cherche la probabilité qu'une personne testée positive soit malade, c'est-à-dire $P_{T^+}(M)$.

**Étape 2 — Calculer $P(M \cap T^+)$.**
Par la formule du produit :
$$P(M \cap T^+) = P(M) \times P_M(T^+) = 0{,}01 \times 0{,}90 = 0{,}009.$$

**Étape 3 — Calculer $P(T^+)$ par les probabilités totales.**
Les événements $M$ et $\overline{M}$ forment une partition de l'univers, donc
$$P(T^+) = P(M \cap T^+) + P(\overline{M} \cap T^+) = 0{,}009 + 0{,}99 \times 0{,}05 = 0{,}009 + 0{,}0495 = 0{,}0585.$$

**Étape 4 — Calculer $P_{T^+}(M)$ et éliminer les distracteurs.**
$$P_{T^+}(M) = \frac{P(M \cap T^+)}{P(T^+)} = \frac{0{,}009}{0{,}0585} = \frac{90}{585} = \frac{2}{13} \approx 0{,}1538,$$
soit environ $15{,}4\,\%$.
- A ($90\,\%$) confond la sensibilité $P_M(T^+)$ avec $P_{T^+}(M)$ : c'est le piège du renversement du conditionnement.
- C ($1\,\%$) est la prévalence $P(M)$, qui ne tient pas compte du résultat du test.
- D ($19{,}6\,\%$) ne correspond pas au quotient calculé, dont la valeur exacte est $\frac{2}{13} \approx 15{,}4\,\%$.

> **Conclusion.** La bonne réponse est la proposition B : « Environ $15{,}4\,\%$ ».
`,
  "2nde-probabilites-ex6": r`
**Étape 1 — Rappeler la formule de la réunion.**
Pour deux événements $A$ et $B$ quelconques,
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
Le terme $-P(A \cap B)$ corrige le double comptage des issues qui appartiennent à la fois à $A$ et à $B$.

**Étape 2 — Isoler $P(A \cap B)$.**
En réordonnant les termes :
$$P(A \cap B) = P(A) + P(B) - P(A \cup B).$$

**Étape 3 — Calculer.**
$$P(A \cap B) = 0{,}7 + 0{,}5 - 0{,}9 = 1{,}2 - 0{,}9 = 0{,}3.$$

**Étape 4 — Vérifier la cohérence.**
On a $0 \le P(A \cap B) = 0{,}3 \le \min(P(A)\,;\,P(B)) = 0{,}5$, et la formule de la réunion redonne bien $0{,}7 + 0{,}5 - 0{,}3 = 0{,}9 = P(A \cup B)$. Les données sont compatibles.

> **Conclusion.** On a $P(A \cap B) = \boxed{0{,}3}$.
`,
  "2nde-probabilites-ex7": r`
**Étape 1 — Identifier la propriété de l'énoncé.**
L'égalité $P(A \cap B) = P(A) \times P(B)$ est exactement la définition de l'indépendance de deux événements. Elle traduit le fait que la réalisation de l'un ne modifie pas la probabilité de réalisation de l'autre.

**Étape 2 — Éliminer les autres propositions.**
- A : deux événements sont incompatibles lorsque $A \cap B = \varnothing$, c'est-à-dire $P(A \cap B) = 0$. C'est une condition sur l'intersection, différente de l'égalité $P(A \cap B) = P(A) \times P(B)$.
- C : deux événements sont complémentaires lorsque $B = \overline{A}$, ce qui impose notamment $A \cap B = \varnothing$ et $P(A) + P(B) = 1$.
- D : deux événements sont certains lorsque leur probabilité vaut $1$ ; l'égalité de l'énoncé ne l'impose pas.

**Étape 3 — Vérification sur un exemple.**
On lance un dé équilibré. Soit $A = \{2\,;\,4\,;\,6\}$ (« nombre pair ») et $B = \{3\,;\,6\}$ (« multiple de $3$ »). Alors $P(A) = \frac{1}{2}$, $P(B) = \frac{1}{3}$ et $A \cap B = \{6\}$, donc $P(A \cap B) = \frac{1}{6} = \frac{1}{2} \times \frac{1}{3} = P(A) \times P(B)$. Les événements sont bien indépendants, et ils ne sont pas incompatibles puisque $6$ réalise les deux.

> **Conclusion.** La bonne réponse est la proposition B : « Ils sont indépendants. »
`,
  "2nde-probabilites-ex8": r`
**Étape 1 — Décrire l'univers.**
Le dé est équilibré, donc les six issues $1, 2, 3, 4, 5, 6$ sont équiprobables : chacune a pour probabilité $\frac{1}{6}$.

**Étape 2 — Identifier les issues favorables.**
L'événement « obtenir un nombre pair » est réalisé par les issues $2$, $4$ et $6$, soit $3$ issues favorables.

**Étape 3 — Calculer la probabilité.**
Par équiprobabilité :
$$P(\text{pair}) = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}} = \frac{3}{6} = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Vérifier.**
Les nombres impairs $1$, $3$, $5$ sont les trois autres issues : la probabilité d'obtenir un impair vaut elle aussi $\frac{3}{6} = \frac{1}{2}$, et $\frac{1}{2} + \frac{1}{2} = 1$. Le résultat est cohérent.

> **Conclusion.** La probabilité d'obtenir un nombre pair est $\boxed{0{,}5}$.
`,
  "2nde-probabilites-ex9": r`
**Étape 1 — Compter les boules de l'urne.**
Il y a $3 + 5 = 8$ boules indiscernables au toucher : le tirage est donc équiprobable et chaque boule a la probabilité $\frac{1}{8}$ d'être tirée.

**Étape 2 — Identifier les issues favorables.**
Obtenir une boule rouge correspond aux $3$ boules rouges présentes dans l'urne.

**Étape 3 — Calculer la probabilité.**
$$P(\text{rouge}) = \frac{3}{8} = 0{,}375.$$

**Étape 4 — Vérifier.**
La probabilité d'obtenir une boule noire est $\frac{5}{8} = 0{,}625$, et $\frac{3}{8} + \frac{5}{8} = 1$. Les résultats sont cohérents.

> **Conclusion.** La probabilité d'obtenir une boule rouge est $\boxed{0{,}375}$.
`,
  "2nde-probabilites-ex10": r`
**Étape 1 — Énoncer la formule de la réunion.**
Pour tous événements $A$ et $B$,
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
Le terme $-P(A \cap B)$ évite de compter deux fois les issues qui appartiennent à la fois à $A$ et à $B$.

**Étape 2 — Appliquer les données.**
Avec $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}15$ :
$$P(A \cup B) = 0{,}5 + 0{,}4 - 0{,}15 = 0{,}9 - 0{,}15 = 0{,}75.$$

**Étape 3 — Vérifier la cohérence.**
On a $0 \le P(A \cup B) = 0{,}75 \le 1$ et $P(A \cup B) \ge \max(P(A)\,;\,P(B)) = 0{,}5$. De plus, $P(A) + P(B) = 0{,}75 + 0{,}15 = 0{,}9$, ce qui redonne bien la somme initiale. Le résultat est cohérent.

> **Conclusion.** On obtient $P(A \cup B) = \boxed{0{,}75}$.
`,
  "2nde-probabilites-ex11": r`
**Étape 1 — Poser les événements et les données.**
Notons $F$ l'événement « l'élève choisi est une fille » et $A$ l'événement « l'élève choisi étudie l'allemand ». On a $P(F) = 0{,}6$, donc $P(\overline{F}) = 1 - 0{,}6 = 0{,}4$. Les pourcentages conditionnels donnent $P_F(A) = 0{,}3$ et $P_{\overline{F}}(A) = 0{,}2$. On cherche $P_A(F)$, probabilité que l'élève soit une fille sachant qu'il étudie l'allemand.

**Étape 2 — Calculer $P(F \cap A)$ et $P(A)$.**
Par la formule du produit :
$$P(F \cap A) = P(F) \times P_F(A) = 0{,}6 \times 0{,}3 = 0{,}18,$$
$$P(\overline{F} \cap A) = P(\overline{F}) \times P_{\overline{F}}(A) = 0{,}4 \times 0{,}2 = 0{,}08.$$
Comme $F$ et $\overline{F}$ forment une partition de l'univers, la formule des probabilités totales donne
$$P(A) = P(F \cap A) + P(\overline{F} \cap A) = 0{,}18 + 0{,}08 = 0{,}26.$$

**Étape 3 — Calculer $P_A(F)$.**
$$P_A(F) = \frac{P(F \cap A)}{P(A)} = \frac{0{,}18}{0{,}26} = \frac{18}{26} = \frac{9}{13} \approx 0{,}6923.$$
Arrondi à $10^{-3}$, cela donne $0{,}692$.

**Étape 4 — Vérifier.**
La fraction $\frac{9}{13}$ est irréductible, car $9 = 3^2$ et $13$ est premier. Sa valeur approchée $0{,}692$ est bien comprise entre $0$ et $1$.

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}692}$.
`,
  "2nde-probabilites-ex12": r`
**Étape 1 — Modéliser le lancer de deux dés.**
Chaque dé est équilibré : les $6 \times 6 = 36$ couples de résultats, dans l'ordre des deux dés, sont équiprobables. Notons $E$ l'événement « la somme est strictement supérieure à $8$ » (sommes $9$, $10$, $11$ ou $12$) et $F$ l'événement « la somme est égale à $10$ ». On cherche $P_E(F)$.

**Étape 2 — Dénombrer les couples réalisant $E$.**
- Somme $9$ : $(3\,;\,6)$, $(4\,;\,5)$, $(5\,;\,4)$, $(6\,;\,3)$, soit $4$ couples.
- Somme $10$ : $(4\,;\,6)$, $(5\,;\,5)$, $(6\,;\,4)$, soit $3$ couples.
- Somme $11$ : $(5\,;\,6)$, $(6\,;\,5)$, soit $2$ couples.
- Somme $12$ : $(6\,;\,6)$, soit $1$ couple.

Ainsi, $E$ contient $4 + 3 + 2 + 1 = 10$ couples.

**Étape 3 — Dénombrer les couples favorables.**
Les couples qui réalisent à la fois $E$ et $F$ sont les couples dont la somme vaut $10$ : $(4\,;\,6)$, $(5\,;\,5)$ et $(6\,;\,4)$. Donc $E \cap F$ contient $3$ couples.

**Étape 4 — Calculer la probabilité conditionnelle.**
Les $36$ couples étant équiprobables, les $10$ couples de $E$ le sont aussi une fois restreints à $E$ :
$$P_E(F) = \frac{P(E \cap F)}{P(E)} = \frac{3/36}{10/36} = \frac{3}{10} = 0{,}3.$$

> **Conclusion.** La probabilité que la somme soit égale à $10$ sachant qu'elle est strictement supérieure à $8$ est $\boxed{0{,}3}$.
`,
  "2nde-probabilites-ex13": r`
**Étape 1 — Lister les issues équiprobables.**
Les quatre répartitions possibles, dans l'ordre des naissances, sont $(F;F)$, $(F;G)$, $(G;F)$ et $(G;G)$, chacune de probabilité $\frac{1}{4}$.

**Étape 2 — Utiliser l'information « au moins une fille ».**
Notons $E$ l'événement « la famille a au moins une fille » et $D$ l'événement « les deux enfants sont des filles ».
$E$ est réalisé par $(F;F)$, $(F;G)$ et $(G;F)$ : la seule répartition éliminée est $(G;G)$. Donc $P(E) = \frac{3}{4}$.
L'événement $E \cap D$ est réalisé uniquement par $(F;F)$, donc $P(E \cap D) = \frac{1}{4}$.

**Étape 3 — Calculer $P_E(D)$.**
$$P_E(D) = \frac{P(E \cap D)}{P(E)} = \frac{1/4}{3/4} = \frac{1}{3}.$$

**Étape 4 — Éliminer les distracteurs.**
- A ($\frac{1}{2}$) : on oublie que l'information « au moins une fille » modifie l'univers des possibilités.
- C ($\frac{1}{4}$) : c'est $P(E \cap D) = P((F;F))$, la probabilité sans conditionnement.
- D ($\frac{2}{3}$) : le conditionnement laisse $3$ issues équiprobables dont une seule est favorable ; ce n'est pas $\frac{2}{3}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{3}$ ».
`,
  "2nde-probabilites-ex14": r`
**Question 1 — Calculer la probabilité que les deux boules soient de même couleur.**

**Étape 1 — Construire l'arbre pondéré.**
Notons $R$ l'événement « la boule tirée est rouge » et $B$ l'événement « la boule tirée est bleue ». L'urne contient $3 + 2 = 5$ boules.
Au premier tirage : $P(R) = \frac{3}{5}$ et $P(B) = \frac{2}{5}$.
Comme le tirage est sans remise, il reste $4$ boules au second tirage :
$$P_R(R) = \frac{2}{4} = \frac{1}{2}, \quad P_R(B) = \frac{2}{4} = \frac{1}{2}, \quad P_B(R) = \frac{3}{4}, \quad P_B(B) = \frac{1}{4}.$$

**Étape 2 — Multiplier le long des chemins.**
Les deux boules sont de même couleur pour les chemins $RR$ et $BB$. D'après la règle des nœuds (formule du produit) :
$$P(RR) = \frac{3}{5} \times \frac{1}{2} = \frac{3}{10}, \qquad P(BB) = \frac{2}{5} \times \frac{1}{4} = \frac{2}{20} = \frac{1}{10}.$$

**Étape 3 — Additionner les chemins incompatibles.**
Les événements $RR$ et $BB$ ne peuvent pas se réaliser simultanément, donc
$$P(\text{même couleur}) = P(RR) + P(BB) = \frac{3}{10} + \frac{1}{10} = \frac{4}{10} = \frac{2}{5} = 0{,}4.$$

**Question 2 — Calculer la probabilité d'obtenir exactement une boule rouge.**

**Étape 1 — Identifier les chemins favorables.**
Obtenir exactement une boule rouge signifie tirer une rouge puis une bleue ($RB$), ou une bleue puis une rouge ($BR$). Ces deux chemins sont incompatibles.

**Étape 2 — Calculer la probabilité de chaque chemin.**
$$P(RB) = P(R) \times P_R(B) = \frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10},$$
$$P(BR) = P(B) \times P_B(R) = \frac{2}{5} \times \frac{3}{4} = \frac{6}{20} = \frac{3}{10}.$$

**Étape 3 — Additionner et vérifier.**
$$P(\text{exactement une rouge}) = P(RB) + P(BR) = \frac{3}{10} + \frac{3}{10} = \frac{6}{10} = \frac{3}{5} = 0{,}6.$$
On contrôle que les quatre issues $RR$, $RB$, $BR$, $BB$ ont pour probabilités $\frac{3}{10}$, $\frac{3}{10}$, $\frac{3}{10}$ et $\frac{1}{10}$, dont la somme vaut $1$.

**Question 3 — Que peut-on conjecturer pour la fréquence de l'événement ?**

**Étape 1 — Rappeler la loi des grands nombres.**
Lorsqu'on répète un grand nombre de fois une expérience aléatoire dans les mêmes conditions, la fréquence d'un événement se stabilise autour de sa probabilité théorique.

**Étape 2 — Formuler la conjecture.**
Ici, la probabilité d'obtenir exactement une boule rouge vaut $0{,}6$. On peut donc conjecturer qu'en répétant l'expérience un grand nombre de fois, la fréquence de cet événement se rapprochera de $0{,}6$, soit d'environ $60\,\%$.

**Question 4 — Donner la valeur exacte de la probabilité d'obtenir exactement une boule rouge.**

**Étape 1 — Reprendre le résultat de la question 2.**
Le calcul de la question 2 a donné $P(\text{exactement une rouge}) = \frac{3}{10} + \frac{3}{10} = \frac{6}{10} = \frac{3}{5}$.

**Étape 2 — Donner les deux écritures.**
La fraction $\frac{3}{5}$ est irréductible et vaut, en écriture décimale exacte, $\frac{6}{10} = 0{,}6$.

> **Conclusion.** La probabilité d'obtenir exactement une boule rouge est $\boxed{0{,}6}$ (soit $\frac{3}{5}$).
`,
  "2nde-probabilites-ex15": r`
**Question 1 — Déterminer les valeurs possibles de $G$ et sa loi de probabilité.**

**Étape 1 — Identifier les issues.**
Le dé est cubique et équilibré : les six faces $1, 2, 3, 4, 5, 6$ sont équiprobables, chacune de probabilité $\frac{1}{6}$. Seule la face $6$ fait gagner $m$ euros ; les cinq autres faces font perdre $2$ euros.

**Étape 2 — Déterminer les valeurs de $G$.**
Si le $6$ sort, le gain algébrique est $G = m$. Sinon, le joueur perd $2$ euros, donc $G = -2$ (gain négatif). Ainsi $G$ prend les valeurs $-2$ et $m$.

**Étape 3 — Dresser la loi de probabilité.**
$$P(G = m) = \frac{1}{6}, \qquad P(G = -2) = \frac{5}{6}.$$
On vérifie que $\frac{1}{6} + \frac{5}{6} = 1$.

**Question 2 — Exprimer l'espérance $E(G)$ en fonction de $m$.**

**Étape 1 — Appliquer la définition de l'espérance.**
Pour une variable aléatoire discrète, $E(G)$ est la somme des produits « valeur $\times$ probabilité » :
$$E(G) = m \times \frac{1}{6} + (-2) \times \frac{5}{6}.$$

**Étape 2 — Simplifier l'expression.**
$$E(G) = \frac{m}{6} - \frac{10}{6} = \frac{m - 10}{6}.$$

**Question 3 — Pour quelle valeur de $m$ le jeu est-il équitable ?**

**Étape 1 — Traduire l'équité.**
Le jeu est équitable lorsque l'espérance de gain est nulle : $E(G) = 0$.

**Étape 2 — Résoudre l'équation.**
$$\frac{m - 10}{6} = 0 \iff m - 10 = 0 \iff m = 10.$$
Le jeu est donc équitable pour $m = 10$ euros. Cela signifie que sur un grand nombre de parties, le joueur gagne en moyenne autant qu'il perd.

**Question 4 — Donner cette valeur de $m$.**

**Étape 1 — Reprendre la valeur trouvée.**
La question 3 donne $m = 10$.

**Étape 2 — Vérifier.**
On remplace $m$ par $10$ :
$$E(G) = 10 \times \frac{1}{6} - 2 \times \frac{5}{6} = \frac{10}{6} - \frac{10}{6} = 0.$$
L'équité est bien vérifiée.

> **Conclusion.** Le jeu est équitable pour $\boxed{10}$ euros.
`,
  "2nde-probabilites-ex16": r`
**Étape 1 — Décrire l'univers.**
Le dé est équilibré : les six issues $1, 2, 3, 4, 5, 6$ sont équiprobables.

**Étape 2 — Identifier les issues favorables.**
« Obtenir un nombre strictement supérieur à $4$ » signifie obtenir $5$ ou $6$ : il y a $2$ issues favorables. Le nombre $4$ ne convient pas, car l'inégalité est stricte.

**Étape 3 — Calculer la probabilité.**
$$P = \frac{2}{6} = \frac{1}{3}.$$

**Étape 4 — Éliminer les distracteurs.**
- A ($\frac{1}{6}$) : ce serait la probabilité d'une seule issue, par exemple obtenir $5$ seulement.
- C ($\frac{1}{2}$) : c'est la probabilité d'obtenir un nombre supérieur ou égal à $4$ ($4, 5, 6$), soit $\frac{3}{6} = \frac{1}{2}$ ; elle compte $4$ à tort.
- D ($\frac{2}{3}$) : c'est la probabilité d'obtenir au moins $3$ ($4$ issues sur $6$), et non strictement plus de $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{3}$ ».
`,
  "2nde-probabilites-ex17": r`
**Étape 1 — Compter les billes du sac.**
Le sac contient $4 + 6 + 10 = 20$ billes indiscernables au toucher : chaque bille a la même probabilité $\frac{1}{20}$ d'être tirée.

**Étape 2 — Identifier les issues favorables.**
Les billes jaunes sont au nombre de $6$.

**Étape 3 — Calculer et simplifier.**
$$P(\text{jaune}) = \frac{6}{20} = \frac{3}{10} = 0{,}3.$$

**Étape 4 — Vérifier.**
On a $P(\text{verte}) = \frac{4}{20} = 0{,}2$, $P(\text{jaune}) = 0{,}3$ et $P(\text{bleue}) = \frac{10}{20} = 0{,}5$. La somme vaut $0{,}2 + 0{,}3 + 0{,}5 = 1$, ce qui confirme la cohérence du résultat.

> **Conclusion.** La probabilité que la bille soit jaune est $\boxed{0{,}3}$.
`,
  "2nde-probabilites-ex18": r`
**Étape 1 — Rappeler la relation du complémentaire.**
Les événements $A$ et $\overline{A}$ sont contraires : ils forment une partition de l'univers. Par conséquent,
$$P(A) + P(\overline{A}) = 1.$$

**Étape 2 — Calculer $P(\overline{A})$.**
$$P(\overline{A}) = 1 - P(A) = 1 - 0{,}35 = 0{,}65.$$

**Étape 3 — Éliminer les distracteurs.**
- A ($0{,}35$) : c'est $P(A)$ elle-même, et non la probabilité de son contraire.
- B ($0{,}55$) : on aurait $0{,}35 + 0{,}55 = 0{,}90 \neq 1$.
- D ($0{,}75$) : on aurait $0{,}35 + 0{,}75 = 1{,}10 \neq 1$.
La seule valeur qui complète $0{,}35$ à $1$ est $0{,}65$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}65$ ».
`,
  "2nde-probabilites-ex19": r`
**Étape 1 — Traduire la situation avec les ensembles.**
Deux événements qui ne peuvent pas se réaliser en même temps n'ont aucune issue commune : leur intersection est l'événement impossible, soit $A \cap B = \varnothing$. On a alors $P(A \cap B) = 0$.

**Étape 2 — Donner le vocabulaire exact.**
On dit que ces deux événements sont incompatibles. Par exemple, avec un dé équilibré, les événements « obtenir un nombre pair » et « obtenir un nombre impair » sont incompatibles, car une issue ne peut pas être à la fois paire et impaire.

**Étape 3 — Éviter la confusion avec l'indépendance.**
Deux événements incompatibles ne sont pas indépendants en général : l'indépendance s'écrit $P(A \cap B) = P(A) \times P(B)$, ce qui est très différent de $P(A \cap B) = 0$.

> **Conclusion.** La réponse est « incompatibles ».
`,
  "2nde-probabilites-ex20": r`
**Étape 1 — Décrire l'univers.**
On lance deux fois une pièce équilibrée. Les quatre issues possibles, dans l'ordre des lancers, sont $PP$, $PF$, $FP$ et $FF$, où $P$ désigne pile et $F$ face. Elles sont équiprobables, chacune de probabilité $\frac{1}{4}$.

**Étape 2 — Méthode directe.**
« Obtenir au moins une fois pile » est réalisé par $PP$, $PF$ et $FP$, soit $3$ issues favorables sur $4$ :
$$P(\text{au moins une pile}) = \frac{3}{4} = 0{,}75.$$

**Étape 3 — Vérification par le complémentaire.**
L'événement contraire est « ne jamais obtenir pile », c'est-à-dire obtenir face aux deux lancers : l'issue $FF$. Ainsi
$$P(\text{au moins une pile}) = 1 - P(FF) = 1 - \frac{1}{4} = \frac{3}{4} = 0{,}75.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La probabilité d'obtenir au moins une fois pile est $\boxed{0{,}75}$.
`,
  "2nde-probabilites-ex21": r`
**Étape 1 — Poser les événements.**
Notons $A$ l'événement « le résultat est pair » et $B$ l'événement « le résultat est un multiple de $3$ ». On cherche $P_A(B)$, la probabilité d'obtenir un multiple de $3$ sachant que le résultat est pair.

**Étape 2 — Dénombrer les issues.**
Le dé est équilibré. Les résultats pairs sont $2$, $4$ et $6$, donc $P(A) = \frac{3}{6} = \frac{1}{2}$.
Parmi $2$, $4$ et $6$, un seul est un multiple de $3$ : le nombre $6$. Donc $A \cap B = \{6\}$ et $P(A \cap B) = \frac{1}{6}$.

**Étape 3 — Calculer la probabilité conditionnelle.**
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{1/6}{3/6} = \frac{1}{3} \approx 0{,}3333.$$
On peut aussi raisonner directement : sachant que le résultat est pair, il y a $3$ issues équiprobables ($2$, $4$, $6$), dont une seule convient.

**Étape 4 — Arrondir.**
L'énoncé demande une valeur arrondie à $10^{-3}$ : $\frac{1}{3} = 0{,}3333\ldots$ s'arrondit à $0{,}333$.

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}333}$ (valeur exacte $\frac{1}{3}$).
`,
  "2nde-probabilites-ex22": r`
**Étape 1 — Rappeler les règles d'un arbre pondéré.**
Sur un arbre pondéré :
- à partir d'un même nœud, les branches correspondent à des issues incompatibles et exhaustives, et la somme de leurs probabilités vaut $1$ ;
- la probabilité d'un chemin est le produit des probabilités portées par ses branches ;
- la probabilité d'un événement est la somme des probabilités des chemins incompatibles qui le réalisent ;
- toute probabilité est un nombre compris entre $0$ et $1$.

**Étape 2 — Examiner chaque affirmation.**
- A : vraie, c'est la règle de la somme des probabilités des branches issues d'un même nœud.
- B : fausse, on multiplie (et non on additionne) les probabilités le long d'un chemin.
- C : vraie, on additionne les probabilités des chemins incompatibles qui réalisent l'événement.
- D : fausse, une branche est pondérée par une probabilité appartenant à $[0\,;\,1]$ ; elle ne peut jamais dépasser $1$.
- E : vraie : pour $P(A) > 0$, la définition $P_A(B) = \frac{P(A \cap B)}{P(A)}$ équivaut à $P(A \cap B) = P(A) \times P_A(B)$.

**Étape 3 — Conclure.**
Les affirmations vraies sont donc A, C et E.

> **Conclusion.** La bonne réponse est la proposition A : « La somme des probabilités des branches issues d'un même nœud vaut $1$. », la proposition C : « La probabilité d'un événement est la somme des probabilités des chemins qui le réalisent. » et la proposition E : « Pour deux événements $A$ et $B$ tels que $P(A)>0$, on a $P(A \cap B) = P(A) \times P_A(B)$. »
`,
  "2nde-probabilites-ex23": r`
**Étape 1 — Isoler $P(A \cap B)$.**
Par définition de la probabilité conditionnelle, comme $P(B) = 0{,}35 \neq 0$ :
$$P_B(A) = \frac{P(A \cap B)}{P(B)}.$$
En multipliant les deux membres par $P(B)$, on obtient
$$P(A \cap B) = P(B) \times P_B(A).$$

**Étape 2 — Calculer.**
$$P(A \cap B) = 0{,}35 \times 0{,}4 = 0{,}14.$$

**Étape 3 — Éliminer les distracteurs.**
- B ($0{,}75$) : c'est la somme $0{,}35 + 0{,}4$, sans rapport avec la formule du produit.
- C ($0{,}875$) : c'est le quotient $0{,}35 / 0{,}4$, qui inverserait le conditionnement (cela donnerait $P_A(B)$ si $P(A)$ valait $0{,}4$).
- D ($0{,}4$) : c'est $P_B(A)$ elle-même ; on a oublié de multiplier par $P(B)$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}14$ ».
`,
  "2nde-probabilites-ex24": r`
**Étape 1 — Poser les événements et les données.**
Notons $A$ l'événement « la pièce vient de la machine A », $B$ l'événement « elle vient de la machine B » et $D$ l'événement « elle est défectueuse ».
La machine A fabrique $40\,\%$ des pièces : $P(A) = 0{,}4$. Comme la machine B fabrique le reste, $P(B) = 1 - 0{,}4 = 0{,}6$.
Les taux de défaut donnent $P_A(D) = 0{,}03$ et $P_B(D) = 0{,}05$.

**Étape 2 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $B$ forment une partition de l'univers, donc
$$P(D) = P(A \cap D) + P(B \cap D) = P(A) \times P_A(D) + P(B) \times P_B(D).$$

**Étape 3 — Calculer.**
$$P(D) = 0{,}4 \times 0{,}03 + 0{,}6 \times 0{,}05 = 0{,}012 + 0{,}030 = 0{,}042.$$

**Étape 4 — Vérifier.**
Le résultat $0{,}042$ est compris entre $0$ et $1$ et correspond à $4{,}2\,\%$. C'est cohérent : ce taux est situé entre les taux de A ($3\,\%$) et de B ($5\,\%$), et plus proche de $5\,\%$ car B produit davantage de pièces.

> **Conclusion.** La probabilité qu'une pièce prélevée soit défectueuse est $\boxed{0{,}042}$.
`,
  "2nde-probabilites-ex25": r`
**Étape 1 — Reconnaître la définition.**
Deux événements $A$ et $B$ sont indépendants lorsque
$$P(A \cap B) = P(A) \times P(B).$$
Cette égalité traduit le fait que la réalisation de l'un ne modifie pas la probabilité de réalisation de l'autre.

**Étape 2 — Interpréter avec une probabilité conditionnelle.**
Si $P(A) > 0$, l'égalité $P(A \cap B) = P(A) \times P(B)$ équivaut à
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = P(B).$$
Savoir que $A$ est réalisé ne change donc rien à la probabilité de $B$.

**Étape 3 — Distinguer de l'incompatibilité.**
Des événements incompatibles vérifient $A \cap B = \varnothing$, donc $P(A \cap B) = 0$. C'est une situation très différente de l'égalité $P(A \cap B) = P(A) \times P(B)$, qui est en général un produit non nul.

> **Conclusion.** La réponse est « indépendants ».
`,
  "2nde-probabilites-ex26": r`
**Étape 1 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline{A}$ sont complémentaires : ils forment une partition de l'univers. Pour tout événement $B$,
$$P(B) = P(A \cap B) + P(\overline{A} \cap B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B).$$

**Étape 2 — Exprimer $P(\overline{A})$.**
On sait que $P(A) + P(\overline{A}) = 1$, donc
$$P(\overline{A}) = 1 - P(A) = 1 - x.$$

**Étape 3 — Remplacer, développer et réduire.**
$$P(B) = x \times 0{,}3 + (1 - x) \times 0{,}8 = 0{,}3x + 0{,}8 - 0{,}8x = 0{,}8 - 0{,}5x.$$

**Étape 4 — Vérifier sur deux valeurs particulières.**
Pour $x = 0$, la formule donne $0{,}8$ (tout le poids est sur $\overline{A}$, donc $P(B) = P_{\overline{A}}(B)$). Pour $x = 1$, elle donne $0{,}3$ (tout le poids est sur $A$). De plus, pour $0 < x < 1$, on a $0{,}3 < 0{,}8 - 0{,}5x < 0{,}8$, ce qui est cohérent avec une probabilité.

> **Conclusion.** On a $P(B) = \boxed{0{,}8 - 0{,}5x}$, à saisir sous la forme [code]0.8-0.5*x[/code].
`,
  "2nde-probabilites-ex27": r`
**Étape 1 — Poser les événements et traduire l'énoncé.**
Notons $M$ l'événement « la personne est malade » et $T^+$ l'événement « le test est positif ».
La maladie touche $2\,\%$ de la population : $P(M) = 0{,}02$, donc $P(\overline{M}) = 1 - 0{,}02 = 0{,}98$.
La sensibilité vaut $80\,\%$ : $P_M(T^+) = 0{,}80$.
La spécificité vaut $90\,\%$ : $P_{\overline{M}}(T^-) = 0{,}90$, donc $P_{\overline{M}}(T^+) = 1 - 0{,}90 = 0{,}10$.
On cherche $P_{T^+}(M)$, probabilité d'être malade sachant que le test est positif.

**Étape 2 — Calculer $P(M \cap T^+)$ et $P(\overline{M} \cap T^+)$.**
Par la formule du produit :
$$P(M \cap T^+) = P(M) \times P_M(T^+) = 0{,}02 \times 0{,}80 = 0{,}016,$$
$$P(\overline{M} \cap T^+) = P(\overline{M}) \times P_{\overline{M}}(T^+) = 0{,}98 \times 0{,}10 = 0{,}098.$$

**Étape 3 — Calculer $P(T^+)$.**
Les événements $M$ et $\overline{M}$ forment une partition de l'univers ; la formule des probabilités totales donne
$$P(T^+) = P(M \cap T^+) + P(\overline{M} \cap T^+) = 0{,}016 + 0{,}098 = 0{,}114.$$

**Étape 4 — Calculer $P_{T^+}(M)$ et arrondir.**
$$P_{T^+}(M) = \frac{P(M \cap T^+)}{P(T^+)} = \frac{0{,}016}{0{,}114} = \frac{16}{114} = \frac{8}{57} \approx 0{,}14035.$$
Arrondi à $10^{-3}$, on obtient $0{,}140$, soit environ $14{,}0\,\%$.

> **Conclusion.** La probabilité qu'une personne testée positive soit réellement malade est $\boxed{0{,}140}$.
`,
  "2nde-probabilites-ex28": r`
**Étape 1 — Appliquer la définition de l'indépendance.**
Avec $P(A) = 0{,}3$ et $P(B) = 0{,}4$, les événements $A$ et $B$ sont indépendants si et seulement si
$$P(A \cap B) = P(A) \times P(B) = 0{,}3 \times 0{,}4 = 0{,}12.$$
La proposition A est donc la bonne.

**Étape 2 — Éliminer les autres propositions.**
- B : si $P(A \cap B) = 0$, les événements sont incompatibles. Or $P(A) \times P(B) = 0{,}12 \neq 0$, donc ils ne sont pas indépendants.
- C : si $P(A \cup B) = 0{,}7$, alors $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}3 + 0{,}4 - 0{,}7 = 0$ : on retrouve des événements incompatibles, et non indépendants.
- D : si $P_A(B) = 0{,}3$, alors $P(A \cap B) = P(A) \times P_A(B) = 0{,}3 \times 0{,}3 = 0{,}09 \neq 0{,}12$, donc $A$ et $B$ ne sont pas indépendants.

**Étape 3 — Vérifier.**
Avec $P(A \cap B) = 0{,}12$, on a $P_A(B) = \frac{0{,}12}{0{,}3} = 0{,}4 = P(B)$ : la réalisation de $A$ ne modifie pas la probabilité de $B$. L'indépendance est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A \cap B) = 0{,}12$ ».
`,
  "2nde-probabilites-ex29": r`
**Étape 1 — Construire l'arbre pondéré.**
L'urne contient $4 + 6 = 10$ boules. Notons $R$ l'événement « la boule tirée est rouge » et $B$ l'événement « elle est bleue ».
Au premier tirage : $P(R) = \frac{4}{10}$ et $P(B) = \frac{6}{10}$.
Comme le tirage est sans remise, il reste $9$ boules au second tirage :
$$P_R(B) = \frac{6}{9}, \qquad P_B(R) = \frac{4}{9}.$$

**Étape 2 — Calculer la probabilité de chaque chemin.**
Obtenir deux couleurs différentes correspond aux chemins $RB$ (rouge puis bleue) et $BR$ (bleue puis rouge) :
$$P(RB) = \frac{4}{10} \times \frac{6}{9} = \frac{24}{90} = \frac{4}{15},$$
$$P(BR) = \frac{6}{10} \times \frac{4}{9} = \frac{24}{90} = \frac{4}{15}.$$

**Étape 3 — Additionner les chemins incompatibles.**
$$P(\text{couleurs différentes}) = P(RB) + P(BR) = \frac{4}{15} + \frac{4}{15} = \frac{8}{15} \approx 0{,}5333.$$

**Étape 4 — Vérifier et arrondir.**
On contrôle avec les deux autres chemins : $P(RR) = \frac{4}{10} \times \frac{3}{9} = \frac{12}{90} = \frac{2}{15}$ et $P(BB) = \frac{6}{10} \times \frac{5}{9} = \frac{30}{90} = \frac{5}{15}$. La somme $\frac{4}{15} + \frac{4}{15} + \frac{2}{15} + \frac{5}{15} = \frac{15}{15} = 1$ est cohérente. Arrondi à $10^{-3}$, le résultat est $0{,}533$.

> **Conclusion.** La probabilité d'obtenir deux boules de couleurs différentes est $\boxed{0{,}533}$.
`,
  "2nde-probabilites-ex30": r`
**Étape 1 — Rappeler les définitions et les formules utiles.**
On a $P(A) > 0$ et $P(B) > 0$. Par définition,
$$P_A(B) = \frac{P(A \cap B)}{P(A)} \qquad\text{et}\qquad P_A(\overline{B}) = \frac{P(A \cap \overline{B})}{P(A)}.$$
Deux événements sont indépendants si $P(A \cap B) = P(A) \times P(B)$ ; ils sont incompatibles si $A \cap B = \varnothing$.

**Étape 2 — Examiner chaque affirmation.**
- A : vraie. Si $A$ et $B$ sont indépendants, $P(A \cap B) = P(A) \times P(B)$, donc $P_A(B) = \frac{P(A) \times P(B)}{P(A)} = P(B)$.
- B : fausse. $P(A \cap B) = 0$ caractérise l'incompatibilité (ou un événement de probabilité nulle). Or $P(A) \times P(B) > 0$, donc $P(A \cap B) \neq P(A) \times P(B)$ : les événements ne sont pas indépendants.
- C : vraie. $B$ et $\overline{B}$ forment une partition de l'univers, donc
$$P_A(B) + P_A(\overline{B}) = \frac{P(A \cap B) + P(A \cap \overline{B})}{P(A)} = \frac{P(A)}{P(A)} = 1.$$
- D : fausse. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Si $A$ et $B$ sont indépendants, $P(A \cap B) = P(A) \times P(B) > 0$, donc $P(A \cup B) < P(A) + P(B)$. L'égalité correspondrait à des événements incompatibles.
- E : vraie. Si $A$ et $B$ sont incompatibles, $A \cap B = \varnothing$, donc $P(A \cap B) = 0$ et $P(A \cup B) = P(A) + P(B)$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et E.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ et $B$ sont indépendants, alors $P_A(B) = P(B)$. », la proposition C : « $P_A(B) + P_A(\overline{B}) = 1$. » et la proposition E : « Si $A$ et $B$ sont incompatibles, alors $P(A \cup B) = P(A) + P(B)$. »
`,
};
