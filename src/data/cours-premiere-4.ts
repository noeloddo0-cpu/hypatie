import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Première spécialité, chapitres
 * « Probabilités conditionnelles » et « Variables aléatoires et loi binomiale ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursPremiere4: Record<string, CoursePack> = {
  "1re-probabilites-conditionnelles": {
    objectives: [
      "Calculer une probabilité conditionnelle $P_A(B)$ et exploiter la formule $P(A \\cap B) = P(A) \\times P_A(B)$",
      "Traduire une expérience en arbre pondéré et appliquer la règle de multiplication le long d'un chemin",
      "Énoncer, démontrer et appliquer la formule des probabilités totales à partir d'une partition de l'univers",
      "Décider si deux événements sont indépendants et utiliser l'indépendance pour calculer des probabilités",
      "Distinguer incompatibilité et indépendance et déjouer le piège classique qui les confond",
      "Calculer une probabilité conditionnelle « inverse » par la formule de Bayes",
      "Modéliser la répétition d'expériences identiques et indépendantes et calculer la probabilité d'une issue",
      "Nommer les événements, justifier chaque formule et conclure par une valeur exacte puis arrondie",
    ],
    sections: [
      {
        title: "Introduction : conditionner, c'est apprendre de l'information",
        body: r`Les probabilités de Seconde décrivent une expérience aléatoire « à l'aveugle » : on lance un dé, on tire une boule, et on calcule la probabilité d'un événement. Ce chapitre franchit une étape décisive : **que devient une probabilité lorsqu'on reçoit une information ?** Savoir que le dé a donné un résultat pair change la probabilité d'obtenir $6$ ; savoir qu'un patient est positif à un test change la probabilité qu'il soit réellement malade. Le conditionnement est l'outil mathématique qui traduit ce changement d'information, et l'indépendance le cas particulier où l'information reçue ne change rien.

**Prérequis de Seconde.** Il faut maîtriser sans hésitation : l'univers $\Omega$ d'une expérience aléatoire finie, les événements $A$, $B$, leur intersection $A \cap B$, leur réunion $A \cup B$, leur contraire $\overline{A}$ ; les événements incompatibles ; les trois axiomes d'une probabilité ; la formule $P(\overline{A}) = 1 - P(A)$, la formule du crible $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ ; enfin l'équiprobabilité $P(A) = \frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}$.

**Ce que les grands lycées attendent.** En Première, un DS de Louis-le-Grand ou d'Henri-IV ne se contente pas d'un calcul juste : il exige des événements nommés et définis, un arbre ou une formule clairement citée, et une conclusion en français. Deux erreurs reviennent plus que toutes les autres : croire que $P_A(B)$ est la même chose que $P_B(A)$, et croire que « incompatibles » rime avec « indépendants ». Ce chapitre les traque dès la première ligne.

**Programme.** Probabilité conditionnelle, arbre pondéré, formule des probabilités totales, indépendance de deux événements, répétition d'expériences identiques et indépendantes. La formule de Bayes, l'indépendance mutuelle et le paradoxe du dépistage sont traités en approfondissement : ils sont hors programme strict mais indispensables pour viser l'excellence.`,
      },
      {
        title: "1. Rappels : univers, événements et probabilité",
        body: r`Une **expérience aléatoire** est une expérience dont on connaît les issues possibles sans pouvoir prédire laquelle se réalisera. L'ensemble des issues, supposé fini dans ce chapitre, est l'**univers** $\Omega$. Un **événement** $A$ est une partie de $\Omega$ : dire que $A$ est réalisé signifie que l'issue obtenue appartient à $A$.

**Opérations sur les événements.** Soit $A$ et $B$ deux événements.
- $A \cap B$ (« $A$ et $B$ ») est réalisé lorsque $A$ et $B$ le sont simultanément.
- $A \cup B$ (« $A$ ou $B$ ») est réalisé lorsque l'un au moins l'est.
- $\overline{A}$ (« non $A$ ») est réalisé lorsque $A$ ne l'est pas.
- $A$ et $B$ sont **incompatibles** lorsque $A \cap B = \varnothing$ : ils ne peuvent pas se réaliser en même temps. Attention : ils ne sont pas pour autant contraires ; $\overline{A}$ est le complémentaire de $A$ dans $\Omega$.

**Probabilité.** Une **loi de probabilité** sur $\Omega$ est une application $P$ qui à chaque événement associe un nombre réel tel que :
1. $P(\Omega) = 1$ ;
2. $P(A) \ge 0$ pour tout événement $A$ ;
3. si $A$ et $B$ sont incompatibles, alors $P(A \cup B) = P(A) + P(B)$ (additivité).

On en déduit les règles de calcul usuelles, valables pour tous événements $A$ et $B$ :
$$P(\varnothing) = 0, \qquad P(\overline{A}) = 1 - P(A), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
**Démonstration de la formule du crible.** L'événement $A \cup B$ est la réunion disjointe des trois événements $A \cap \overline{B}$, $\overline{A} \cap B$ et $A \cap B$. De même, $A$ est la réunion disjointe de $A \cap \overline{B}$ et $A \cap B$, et $B$ celle de $\overline{A} \cap B$ et $A \cap B$. L'additivité donne alors :
$$P(A \cup B) = P(A \cap \overline{B}) + P(\overline{A} \cap B) + P(A \cap B) = \bigl(P(A) - P(A \cap B)\bigr) + \bigl(P(B) - P(A \cap B)\bigr) + P(A \cap B),$$
d'où la formule annoncée. En particulier, si $A$ et $B$ sont incompatibles, on retrouve $P(A \cup B) = P(A) + P(B)$.

**Modèle équiprobable.** Lorsque les $n$ issues de $\Omega$ ont la même probabilité (dé équilibré, carte tirée au hasard, boule tirée au hasard), chaque issue a pour probabilité $\frac{1}{n}$ et, pour tout événement $A$ :
$$P(A) = \frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}.$$
*Exemple.* On lance un dé équilibré : $\Omega = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Soit $A = \{2\,;\,4\,;\,6\}$ (« obtenir un nombre pair ») et $B = \{5\,;\,6\}$ (« obtenir au moins $5$ »). Alors $P(A) = \frac12$, $P(B) = \frac13$, $A \cap B = \{6\}$ donc $P(A \cap B) = \frac16$, et
$$P(A \cup B) = \frac12 + \frac13 - \frac16 = \frac23.$$

> **Remarque.** Pour trois événements, la formule du crible s'étend :
> $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
> On l'obtient en appliquant deux fois la formule à deux événements.`,
      },
      {
        title: "2. Probabilité conditionnelle : définition et propriétés",
        body: r`**Idée.** On lance un dé équilibré et on apprend que le résultat est pair. L'univers des issues possibles n'est plus $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ mais $A = \{2\,;\,4\,;\,6\}$, et les trois issues restantes sont symétriques. La probabilité d'obtenir $6$ sachant que le résultat est pair vaut donc $\frac13$, et non plus $\frac16$.

**Définition.** Soit $A$ et $B$ deux événements tels que $P(A) > 0$. La **probabilité conditionnelle de $B$ sachant $A$**, notée $P_A(B)$ (ou $P(B \mid A)$), est le réel
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
La condition $P(A) > 0$ est essentielle : on ne divise jamais par $0$. Si $P(A) = 0$, la quantité $P_A(B)$ n'est pas définie.

**Interprétation.** Dans le cas équiprobable, $P_A(B) = \frac{\operatorname{card}(A \cap B)}{\operatorname{card}(A)}$ : on compte les issues de $B$ parmi celles de $A$ seulement. Le conditionnement par $A$ revient à « restreindre l'univers à $A$ » et à renormaliser les probabilités pour que leur somme vaille $1$.

**Propriété (formule de multiplication).** Si $P(A) > 0$, alors
$$P(A \cap B) = P(A)\,P_A(B).$$
Par symétrie, si $P(B) > 0$, alors $P(A \cap B) = P(B)\,P_B(A)$. On peut donc calculer la probabilité d'une intersection de deux façons, selon l'événement dont on connaît la probabilité.

**Démonstration.** Par définition, $P_A(B) = \frac{P(A \cap B)}{P(A)}$ ; en multipliant les deux membres par $P(A)$, qui est non nul, on obtient $P(A \cap B) = P(A)\,P_A(B)$. La seconde formule s'obtient en écrivant $B \cap A = A \cap B$ et en appliquant la première à $B$ et $A$.

**Propriété (la condition sachant $A$ est une probabilité).** Pour $P(A) > 0$, l'application $B \mapsto P_A(B)$ vérifie : $P_A(A) = 1$, $P_A(\varnothing) = 0$, $P_A(\overline{B}) = 1 - P_A(B)$ pour tout $B$, et si $B$ et $C$ sont incompatibles alors $P_A(B \cup C) = P_A(B) + P_A(C)$. Plus généralement :
$$P_A(B \cup C) = P_A(B) + P_A(C) - P_A(B \cap C).$$
**Démonstration.** Par exemple, $A \cap \overline{B}$ et $A \cap B$ sont incompatibles et leur réunion vaut $A$. Donc $P(A) = P(A \cap B) + P(A \cap \overline{B})$, soit $P_A(B) + P_A(\overline{B}) = \frac{P(A \cap B) + P(A \cap \overline{B})}{P(A)} = \frac{P(A)}{P(A)} = 1$. Les autres propriétés se démontrent de la même façon, en distribuant l'intersection par $A$ : $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.

**Exemple.** On reprend le dé équilibré, $A = \{2\,;\,4\,;\,6\}$ (pair) et $B = \{5\,;\,6\}$ (au moins $5$). On a $P(A) = \frac12$, $P(B) = \frac13$ et $P(A \cap B) = \frac16$, d'où
$$P_A(B) = \frac{\frac16}{\frac12} = \frac13, \qquad P_B(A) = \frac{\frac16}{\frac13} = \frac12.$$
Les deux nombres sont différents : la probabilité d'être au moins $5$ sachant que le résultat est pair ($\frac13$) n'a aucune raison d'égaler la probabilité d'être pair sachant qu'il est au moins $5$ ($\frac12$).

**Remarque (conditionner change le point de vue).** Si $P_A(B) > P(B)$, on dit que $A$ favorise $B$ ; si $P_A(B) < P(B)$, $A$ défavorise $B$ ; si $P_A(B) = P(B)$, l'information $A$ ne modifie pas la probabilité de $B$, ce qui est exactement la définition de l'indépendance étudiée à la section 5. Il n'y a en revanche aucune raison pour que $P_A(B) + P_{\overline{A}}(B) = 1$ : ces deux nombres sont pondérés par des probabilités différentes de $A$ et de $\overline{A}$.

> **Piège classique.** Écrire $P_A(B) = \frac{P(A \cap B)}{P(B)}$ est faux : on divise par la probabilité de l'événement **sachant lequel on conditionne**, donc par $P(A)$. De même, $P_A(B) \le 1$ et $P_A(B) \in [0\,;\,1]$, ce qui permet de contrôler un calcul.`,
      },
      {
        title: "3. Arbres pondérés et formule des probabilités composées",
        body: r`Un **arbre pondéré** représente une expérience aléatoire qui se déroule en plusieurs étapes. Chaque étape est figurée par des branches issues des nœuds précédents, et chaque branche porte un **poids** : une probabilité.

**Règles de construction et de lecture.**
- Les branches issues de la racine portent les probabilités des événements de la première étape ; leur somme vaut $1$.
- Pour un nœud atteint par le chemin $A \cap B$, les branches qui en partent portent les probabilités **conditionnelles** $P_{A \cap B}(C)$ des événements de l'étape suivante ; leur somme vaut encore $1$, car la condition sachant $A \cap B$ est une probabilité.
- La probabilité d'un **chemin** est le produit des poids de ses branches (règle de multiplication).
- La probabilité d'un événement représenté par plusieurs chemins est la **somme** des probabilités de ces chemins : ils sont incompatibles entre eux.

**Formule des probabilités composées.** Si $P(A) > 0$ et $P(A \cap B) > 0$, alors
$$P(A \cap B \cap C) = P(A)\,P_A(B)\,P_{A \cap B}(C).$$
Plus généralement, pour des événements $A_1, \ldots, A_n$ tels que toutes les probabilités conditionnelles écrites aient un sens :
$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\,P_{A_1}(A_2)\,P_{A_1 \cap A_2}(A_3) \cdots P_{A_1 \cap \cdots \cap A_{n-1}}(A_n).$$
**Démonstration pour trois événements.** Par la formule de multiplication appliquée à $A \cap B$ et $C$ :
$$P(A \cap B \cap C) = P(A \cap B)\,P_{A \cap B}(C).$$
Or $P(A \cap B) = P(A)\,P_A(B)$, d'où, en substituant,
$$P(A \cap B \cap C) = P(A)\,P_A(B)\,P_{A \cap B}(C).$$
Le cas général se démontre par récurrence sur le nombre d'événements ; l'hypothèse $P(A \cap B) > 0$ garantit que $P_{A \cap B}(C)$ est bien défini, et les hypothèses analogues assurent que chaque facteur existe.

**Exemple (tirages sans remise).** Une urne contient $3$ boules rouges et $2$ boules bleues, indiscernables au toucher. On tire successivement deux boules **sans remise**. Notons $R_1$ (resp. $R_2$) l'événement « la première (resp. la deuxième) boule est rouge » et $B_1$, $B_2$ les événements analogues pour le bleu.
- Premier niveau : $P(R_1) = \frac35$ et $P(B_1) = \frac25$.
- Deuxième niveau, sachant $R_1$, il reste $2$ rouges et $2$ bleues sur $4$ boules : $P_{R_1}(R_2) = \frac24 = \frac12$ et $P_{R_1}(B_2) = \frac12$.
- Sachant $B_1$, il reste $3$ rouges et $1$ bleue : $P_{B_1}(R_2) = \frac34$ et $P_{B_1}(B_2) = \frac14$.

Les quatre chemins ont pour probabilités :
$$P(R_1 \cap R_2) = \frac35 \times \frac12 = \frac{3}{10}, \qquad P(R_1 \cap B_2) = \frac35 \times \frac12 = \frac{3}{10},$$
$$P(B_1 \cap R_2) = \frac25 \times \frac34 = \frac{3}{10}, \qquad P(B_1 \cap B_2) = \frac25 \times \frac14 = \frac{1}{10}.$$
La somme vaut $\frac{3}{10} + \frac{3}{10} + \frac{3}{10} + \frac{1}{10} = 1$, comme il se doit. La boule rouge à la deuxième place peut provenir de deux chemins incompatibles : $R_1 \cap R_2$ ou $B_1 \cap R_2$, donc
$$P(R_2) = P(R_1 \cap R_2) + P(B_1 \cap R_2) = \frac{3}{10} + \frac{3}{10} = \frac35.$$
On retrouve $P(R_2) = P(R_1)$ : c'est la symétrie des tirages sans remise.

**Erreur classique.** Pondérer la deuxième branche par la probabilité non conditionnelle $P(R_2) = \frac35$ au lieu de $P_{R_1}(R_2) = \frac12$. Les poids d'un arbre décrivent ce qui reste possible **après** le chemin déjà parcouru ; ils changent à chaque nœud dès que les étapes ne sont pas indépendantes. Pour vérifier un arbre complet, on contrôle que la somme des poids sortant de chaque nœud vaut $1$ et que la somme des probabilités de tous les chemins complets vaut $1$.`,
      },
      {
        title: "4. Formule des probabilités totales",
        body: r`**Définition (partition).** Soit $A_1, A_2, \ldots, A_n$ des événements. On dit qu'ils forment une **partition** (ou un **système complet d'événements**) de l'univers $\Omega$ lorsque :
- ils sont deux à deux incompatibles : $A_i \cap A_j = \varnothing$ pour $i \ne j$ ;
- leur réunion est l'univers : $A_1 \cup A_2 \cup \cdots \cup A_n = \Omega$ ;
- chacun est de probabilité non nulle : $P(A_i) > 0$.

Le cas le plus utilisé est celui de deux événements $A$ et $\overline{A}$, avec $0 < P(A) < 1$. Mais une partition peut compter trois causes ou plus, par exemple « la pièce provient de la machine 1, 2 ou 3 ».

**Théorème (formule des probabilités totales).** Si $A_1, \ldots, A_n$ est une partition de $\Omega$ et si $B$ est un événement quelconque, alors
$$P(B) = \sum_{i=1}^{n} P(A_i)\,P_{A_i}(B) = \sum_{i=1}^{n} P(B \cap A_i).$$
En particulier, pour tout événement $A$ tel que $0 < P(A) < 1$ :
$$P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B).$$

**Démonstration.** Puisque $A_1 \cup \cdots \cup A_n = \Omega$, on a $B = B \cap \Omega$, donc
$$B = (B \cap A_1) \cup (B \cap A_2) \cup \cdots \cup (B \cap A_n).$$
Les événements $B \cap A_i$ sont deux à deux incompatibles : si $i \ne j$, alors $(B \cap A_i) \cap (B \cap A_j) \subset A_i \cap A_j = \varnothing$. Par additivité de $P$,
$$P(B) = \sum_{i=1}^{n} P(B \cap A_i).$$
Enfin, comme $P(A_i) > 0$, la formule de multiplication donne $P(B \cap A_i) = P(A_i)\,P_{A_i}(B)$ pour chaque $i$, d'où l'égalité annoncée. On peut aussi écrire $P(B \cap A_i) = P(B)\,P_B(A_i)$, ce qui est le point de départ de la formule de Bayes.

**Lecture sur un arbre.** Dans un arbre pondéré où la première étape est la partition $A_1, \ldots, A_n$ et la deuxième l'événement $B$ ou $\overline{B}$, la probabilité $P(B)$ est la somme des poids des chemins qui aboutissent à $B$.

**Exemple (deux branches).** Dans une entreprise, $60\,\%$ des clients sont des particuliers ($A$) et $40\,\%$ des entreprises ($\overline{A}$). L'option « facturation électronique » ($E$) est choisie par $30\,\%$ des particuliers et par $55\,\%$ des entreprises. Alors
$$P(E) = P(A)\,P_A(E) + P(\overline{A})\,P_{\overline{A}}(E) = 0{,}6 \times 0{,}3 + 0{,}4 \times 0{,}55 = 0{,}18 + 0{,}22 = 0{,}40.$$
La moitié des clients ont donc choisi cette option. On vérifie au passage que la somme des branches issues de la racine vaut $0{,}6 + 0{,}4 = 1$.

**Exemple (trois branches).** Trois machines $M_1$, $M_2$, $M_3$ d'une usine fabriquent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces. Les proportions de pièces défectueuses sont respectivement $2\,\%$, $3\,\%$ et $5\,\%$. Soit $D$ l'événement « la pièce est défectueuse ». Les événements $M_1$, $M_2$, $M_3$ forment une partition (chaque pièce sort d'une seule machine), donc
$$P(D) = 0{,}5 \times 0{,}02 + 0{,}3 \times 0{,}03 + 0{,}2 \times 0{,}05 = 0{,}01 + 0{,}009 + 0{,}01 = 0{,}029.$$
Il y a donc $2{,}9\,\%$ de pièces défectueuses dans la production totale, ce qui n'est ni la moyenne simple ($\frac{2+3+5}{3} = \frac{10}{3} \approx 3{,}33\,\%$) ni la moyenne non pondérée des trois taux : il faut pondérer chaque taux par la part de la machine qui le produit.

**Contre-exemple (erreur de pondération).** Reprenons l'entreprise. $P_A(E) = 0{,}30$, $P_{\overline{A}}(E) = 0{,}55$ et $P_A(E) + P_{\overline{A}}(E) = 0{,}85 \ne 0{,}40 = P(E)$ : additionner des probabilités conditionnelles sans les pondérer n'a aucun sens. De même, $P(A)\,P_A(E) = 0{,}18 \ne 0{,}40$ : ne garder qu'une branche revient à ignorer les entreprises.

> **Méthode.** Dès qu'un énoncé présente des causes qui se partagent la population (machines, classes, clients, urnes) puis un événement observé (défaut, option, maladie), pensez « partition + probabilités totales ». La question « quelle est la probabilité de l'événement observé ? » se résout par la formule des probabilités totales ; la question « sachant l'événement observé, quelle est la probabilité de telle cause ? » se résout par la formule de Bayes.`,
      },
      {
        title: "5. Indépendance de deux événements",
        body: r`**Définition.** Soit $A$ et $B$ deux événements. On dit que $A$ et $B$ sont **indépendants** lorsque
$$P(A \cap B) = P(A) \times P(B).$$
Cette définition est symétrique en $A$ et $B$ et s'applique à tous les événements, même lorsque $P(A) = 0$ ou $P(B) = 0$.

**Caractérisation par les probabilités conditionnelles.** Si $P(A) > 0$, alors
$$A \text{ et } B \text{ sont indépendants} \iff P_A(B) = P(B).$$
De même, si $P(B) > 0$, ils sont indépendants si et seulement si $P_B(A) = P(A)$.
**Démonstration.** Si $P(A) > 0$, on peut diviser par $P(A)$ :
$$P(A \cap B) = P(A)P(B) \iff \frac{P(A \cap B)}{P(A)} = P(B) \iff P_A(B) = P(B).$$
Le sens mathématique est clair : savoir que $A$ est réalisé ne change pas la probabilité de $B$.

**Propriété (stabilité par complémentaire).** Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants, $\overline{A}$ et $B$ sont indépendants, et $\overline{A}$ et $\overline{B}$ sont indépendants.
**Démonstration.** Comme $A$ est la réunion disjointe de $A \cap B$ et de $A \cap \overline{B}$,
$$P(A \cap \overline{B}) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)\bigl(1 - P(B)\bigr) = P(A)P(\overline{B}).$$
Donc $A$ et $\overline{B}$ sont indépendants. En échangeant les rôles de $A$ et $B$, on obtient l'indépendance de $\overline{A}$ et $B$. Enfin, en remplaçant $B$ par $\overline{B}$ dans ce dernier résultat, $\overline{A}$ et $\overline{\overline{B}} = B$ sont indépendants, puis en remplaçant $A$ par $\overline{A}$ et $B$ par $\overline{B}$ dans le premier résultat, $\overline{A}$ et $\overline{B}$ sont indépendants.

**Exemple (cartes).** On tire une carte au hasard dans un jeu de $52$ cartes. Soit $A$ « la carte est un roi » et $B$ « la carte est un cœur ». Alors $P(A) = \frac{4}{52} = \frac{1}{13}$, $P(B) = \frac{13}{52} = \frac14$ et $A \cap B$ est l'événement « la carte est le roi de cœur », de probabilité $\frac{1}{52}$. Or
$$P(A) \times P(B) = \frac{1}{13} \times \frac14 = \frac{1}{52} = P(A \cap B).$$
Donc $A$ et $B$ sont indépendants : la couleur de la carte ne renseigne pas sur sa valeur.

**Contre-exemple (cartes, événements dépendants).** Soit $C$ « la carte est un cœur » et $R$ « la carte est rouge ». $P(C) = \frac14$, $P(R) = \frac12$, mais $C \cap R = C$ est de probabilité $\frac14$, alors que $P(C)P(R) = \frac18$. Ainsi $P(C \cap R) \ne P(C)P(R)$ : $C$ et $R$ ne sont pas indépendants, car savoir que la carte est rouge double la probabilité qu'elle soit un cœur.

**Incompatibilité et indépendance.** Ce sont deux notions **opposées** dès que les probabilités sont non nulles.
- Si $A$ et $B$ sont incompatibles, alors $P(A \cap B) = 0$. Si de plus $P(A) > 0$ et $P(B) > 0$, alors $P(A)P(B) > 0$, donc $P(A \cap B) \ne P(A)P(B)$ : deux événements incompatibles de probabilité non nulle ne sont **jamais** indépendants.
- Réciproquement, si $A$ et $B$ sont indépendants avec $P(A) > 0$ et $P(B) > 0$, alors $P(A \cap B) > 0$, donc $A \cap B \ne \varnothing$ : ils ne sont pas incompatibles.

*Exemple.* On lance un dé équilibré. $A = \{1\}$ et $B = \{2\}$ sont incompatibles : $P(A \cap B) = 0$, tandis que $P(A)P(B) = \frac{1}{36}$. En revanche, les événements $E = \{2\,;\,4\,;\,6\}$ (pair) et $F = \{3\,;\,6\}$ (multiple de $3$) vérifient $P(E) = \frac12$, $P(F) = \frac13$, $P(E \cap F) = P(\{6\}) = \frac16 = P(E)P(F)$ : ils sont compatibles et indépendants.

**Cas particuliers.** Un événement impossible ($P(A) = 0$) ou certain ($P(A) = 1$) est indépendant de tout événement $B$. En effet, si $P(A) = 0$, alors $A \cap B \subset A$ donc $P(A \cap B) = 0 = P(A)P(B)$ ; si $P(A) = 1$, alors $P(A \cap B) = P(B) = 1 \times P(B)$. Dans ces deux cas, la propriété $P_A(B) = P(B)$ n'a pas de sens pour $P(A) = 0$, mais la définition $P(A \cap B) = P(A)P(B)$ reste valable.

> **Attention.** L'indépendance n'est pas une propriété « logique » que l'on devine : « $A$ et $B$ n'ont aucun rapport » ne démontre rien. On prouve l'indépendance en calculant séparément $P(A \cap B)$ et $P(A) \times P(B)$, puis en constatant l'égalité. Pour prouver la dépendance, un seul calcul contraire suffit.`,
      },
      {
        title: "6. Formule de Bayes et probabilité conditionnelle inverse",
        body: r`On connaît souvent les probabilités conditionnelles « dans un sens » — probabilité d'un défaut sachant la machine, probabilité d'un symptôme sachant la maladie — et on veut obtenir la probabilité « dans l'autre sens » : probabilité que la pièce vienne de telle machine sachant qu'elle est défectueuse, probabilité d'être malade sachant le test positif. La **formule de Bayes** répond exactement à cette question.

**Théorème (formule de Bayes, cas de deux événements).** Soit $A$ et $B$ deux événements avec $P(A) > 0$, $P(\overline{A}) > 0$ et $P(B) > 0$. Alors
$$P_B(A) = \frac{P(A)\,P_A(B)}{P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)}.$$
**Démonstration.** Par définition de la probabilité conditionnelle,
$$P_B(A) = \frac{P(A \cap B)}{P(B)}.$$
Au numérateur, la formule de multiplication donne $P(A \cap B) = P(A)\,P_A(B)$. Au dénominateur, la formule des probabilités totales appliquée à la partition $\{A, \overline{A}\}$ donne $P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)$. En remplaçant, on obtient la formule annoncée.

**Formule de Bayes pour une partition.** Si $A_1, \ldots, A_n$ est une partition de $\Omega$ avec $P(A_i) > 0$ pour tout $i$, et si $B$ est un événement tel que $P(B) > 0$, alors pour chaque $k \in \{1, \ldots, n\}$ :
$$P_B(A_k) = \frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^{n} P(A_i)\,P_{A_i}(B)}.$$
Le numérateur est exactement le terme d'indice $k$ du dénominateur. Le dénominateur est $P(B)$, strictement positif par hypothèse, ce qui garantit que la division a un sens.

**Exemple (les machines).** Reprenons l'usine de la section 4 : $P(M_1) = 0{,}5$, $P(M_2) = 0{,}3$, $P(M_3) = 0{,}2$, et $P_{M_1}(D) = 0{,}02$, $P_{M_2}(D) = 0{,}03$, $P_{M_3}(D) = 0{,}05$. On a calculé $P(D) = 0{,}029$. Une pièce prélevée au hasard est défectueuse ; quelle est la probabilité qu'elle provienne de la machine 1 ?
$$P_D(M_1) = \frac{P(M_1 \cap D)}{P(D)} = \frac{0{,}5 \times 0{,}02}{0{,}029} = \frac{0{,}010}{0{,}029} = \frac{10}{29} \approx 0{,}3448.$$
De même,
$$P_D(M_2) = \frac{0{,}3 \times 0{,}03}{0{,}029} = \frac{9}{29} \approx 0{,}3103, \qquad P_D(M_3) = \frac{0{,}2 \times 0{,}05}{0{,}029} = \frac{10}{29} \approx 0{,}3448.$$
On vérifie que $\frac{10}{29} + \frac{9}{29} + \frac{10}{29} = \frac{29}{29} = 1$ : la cause du défaut est bien l'une des trois machines. Le résultat est instructif : la machine 3 ne produit que $20\,\%$ des pièces, mais elle est responsable de $\frac{10}{29} \approx 34{,}5\,\%$ des pièces défectueuses, autant que la machine 1 qui produit $50\,\%$ des pièces, car son taux de défaut est le plus élevé.

**L'arbre renversé.** Pour calculer $P_D(M_k)$, on peut construire un second arbre dont la première étape est $D$ ou $\overline{D}$, avec $P(D) = 0{,}029$ et $P(\overline{D}) = 0{,}971$, et dont les branches issues de $D$ portent les probabilités $P_D(M_1) = \frac{10}{29}$, $P_D(M_2) = \frac{9}{29}$, $P_D(M_3) = \frac{10}{29}$. Cet arbre se lit de droite à gauche dans l'arbre initial : on part des causes $M_i$ pour arriver au constat $D$, puis on remonte du constat vers les causes. C'est exactement ce que fait la formule de Bayes.

**Piège de confusion.** Ne pas confondre $P_D(M_1) = \frac{10}{29} \approx 0{,}345$ avec $P_{M_1}(D) = 0{,}02$. La première répond à « la pièce est défectueuse, quelle est la chance qu'elle vienne de $M_1$ ? » ; la seconde à « la pièce vient de $M_1$, quelle est la chance qu'elle soit défectueuse ? ». Les deux nombres n'ont ni la même valeur ni la même signification.

**Remarque.** La formule de Bayes n'est pas une nouvelle règle indépendante : c'est une conséquence directe de la définition de $P_B(A)$ et de la formule des probabilités totales. En DS, on peut toujours la retrouver en trois lignes en écrivant $P_B(A) = \frac{P(A \cap B)}{P(B)}$ puis en remplaçant numérateur et dénominateur.`,
      },
      {
        title: "7. Répétition d'expériences identiques et indépendantes",
        body: r`**Définition.** On répète $n$ fois une même expérience aléatoire de façon **indépendante** lorsque, pour tout choix d'événements $B_1, \ldots, B_n$ relatifs respectivement à la première, à la deuxième, …, à la $n$-ième expérience,
$$P(B_1 \cap B_2 \cap \cdots \cap B_n) = P(B_1) \times P(B_2) \times \cdots \times P(B_n).$$
Au lycée, on reconnaît une répétition indépendante dans les situations suivantes : lancers successifs d'un dé ou d'une pièce (toujours le même objet), tirages successifs **avec remise** dans une urne, prélevements dans une production suffisamment grande pour être assimilés à des tirages avec remise, expériences distinctes dont l'énoncé précise qu'elles sont indépendantes. Les tirages **sans remise** ne sont en général pas indépendants.

**Probabilité d'une issue précise.** Si un événement $A$ a pour probabilité $p$ à chaque expérience et si on répète l'expérience $n$ fois de manière identique et indépendante, alors la probabilité d'obtenir $A$ à des expériences données (par exemple les $k$ premières) et $\overline{A}$ à toutes les autres vaut
$$p^k (1-p)^{n-k}.$$
En effet, les événements « $A$ à l'étape $i$ » ou « $\overline{A}$ à l'étape $i$ » sont indépendants, et la probabilité d'une intersection d'événements indépendants est le produit de leurs probabilités ; chacun des $k$ événements $A$ contribue pour un facteur $p$, chacun des $n-k$ événements $\overline{A}$ pour un facteur $1-p$.

**Probabilité d'obtenir exactement $k$ fois $A$.** Les $k$ réussites peuvent occuper n'importe laquelle des $k$ positions parmi $n$. Notons $\binom{n}{k}$ le nombre de façons de choisir ces $k$ positions ; ces choix donnent des événements incompatibles deux à deux et de même probabilité $p^k(1-p)^{n-k}$. Par additivité :
$$P(\text{obtenir exactement } k \text{ fois } A) = \binom{n}{k}\,p^k (1-p)^{n-k}.$$
Le nombre $\binom{n}{k}$ est le **coefficient binomial** « $k$ parmi $n$ » ; on l'étudie en détail dans le chapitre sur la loi binomiale, et on le calcule ici par dénombrement ou avec la formule $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.

**Exemple (pièce truquée).** Une pièce donne Pile avec la probabilité $p = \frac23$ ; on la lance $4$ fois de façon indépendante. La probabilité d'obtenir exactement $2$ Piles vaut
$$\binom{4}{2} \left(\frac23\right)^2 \left(\frac13\right)^2 = 6 \times \frac49 \times \frac19 = \frac{24}{81} = \frac{8}{27} \approx 0{,}296.$$
Il y a en effet $\binom{4}{2} = 6$ positions possibles pour les deux Piles (PPFF, PFPF, PFFP, FPPF, FPFP, FFPP), et chaque ordre précis a pour probabilité $\left(\frac23\right)^2 \left(\frac13\right)^2 = \frac{4}{81}$. La probabilité d'obtenir au moins un Pile se calcule plus vite par le contraire : « aucun Pile » signifie « quatre Faces », de probabilité $\left(\frac13\right)^4 = \frac{1}{81}$, donc
$$P(\text{au moins un Pile}) = 1 - \frac{1}{81} = \frac{80}{81} \approx 0{,}988.$$

**Exemple (dé).** On lance $4$ fois un dé équilibré et on compte les $6$. Chaque lancer est indépendant et la probabilité d'un $6$ vaut $p = \frac16$. Alors
$$P(\text{exactement deux } 6) = \binom{4}{2}\left(\frac16\right)^2\left(\frac56\right)^2 = 6 \times \frac{1}{36} \times \frac{25}{36} = \frac{150}{1296} = \frac{25}{216} \approx 0{,}116.$$

**Contre-exemple (tirages sans remise).** Dans l'urne de la section 3 ($3$ rouges et $2$ bleues), $P(R_1) = P(R_2) = \frac35$, mais $P(R_1 \cap R_2) = \frac{3}{10}$, tandis que $P(R_1) \times P(R_2) = \frac{9}{25} = 0{,}36$. Les événements ne sont pas indépendants : le résultat du premier tirage modifie la composition de l'urne. C'est pourquoi la formule $\binom{n}{k}p^k(1-p)^{n-k}$ ne s'applique pas ici : sans remise, la probabilité de succès change à chaque tirage.

> **Erreur fréquente.** Multiplier par $p^k(1-p)^{n-k}$ en oubliant le coefficient binomial, c'est-à-dire ne compter qu'un seul ordre. Pour $n = 4$ et $k = 2$, il y a six ordres possibles et non un : la probabilité $\binom42 p^2(1-p)^2$ est six fois plus grande que la probabilité d'un ordre précis.`,
      },
      {
        title: "8. Tableaux à double entrée et exploitation d'un énoncé",
        body: r`Quand une situation met en jeu deux caractères (par exemple le sexe et l'option choisie, ou le résultat d'un test et l'état de santé), on rassemble les effectifs dans un **tableau à double entrée**. C'est le support privilégié des probabilités conditionnelles : les lignes donnent une condition, les colonnes l'autre.

**Méthode de lecture.** Soit $N$ l'effectif total, $n_A$ le total marginal de la ligne (ou de la colonne) $A$, $n_{A \cap B}$ l'effectif de la case d'intersection. Alors :
$$P(A) = \frac{n_A}{N}, \qquad P(A \cap B) = \frac{n_{A \cap B}}{N}, \qquad P_A(B) = \frac{n_{A \cap B}}{n_A}.$$
Ainsi $P_A(B)$ se lit comme le quotient d'une **case** par le **total de la ligne (ou de la colonne) qui porte la condition**, sans repasser par l'effectif total. Les pourcentages de la forme « parmi les …, $x\,\%$ » ou « sachant que … » indiquent une probabilité conditionnelle.

**Exemple (Latin).** Dans un lycée de $200$ élèves, $120$ sont des filles et $80$ des garçons ; $90$ élèves font du latin, dont $60$ filles. On complète le tableau (les effectifs sont donnés en liste, ligne par ligne) :
- Filles : $60$ latinistes et $120 - 60 = 60$ non-latinistes, pour un total de $120$.
- Garçons : $90 - 60 = 30$ latinistes et $80 - 30 = 50$ non-latinistes, pour un total de $80$.
- Totaux : $90$ latinistes, $60 + 50 = 110$ non-latinistes, pour un total de $200$.

On choisit un élève au hasard. Alors :
- $P(F) = \frac{120}{200} = 0{,}6$ et $P(L) = \frac{90}{200} = 0{,}45$.
- $P(F \cap L) = \frac{60}{200} = 0{,}3$.
- $P_F(L) = \frac{60}{120} = 0{,}5$ : parmi les filles, la moitié font du latin.
- $P_L(F) = \frac{60}{90} = \frac23 \approx 0{,}667$ : parmi les latinistes, deux tiers sont des filles.
- $P_{\overline{F}}(L) = \frac{30}{80} = 0{,}375$ : parmi les garçons, $37{,}5\,\%$ font du latin.
- $P_{\overline{L}}(F) = \frac{60}{110} = \frac{6}{11} \approx 0{,}545$.

**Tester l'indépendance.** Ici $P(F) \times P(L) = 0{,}6 \times 0{,}45 = 0{,}27$, tandis que $P(F \cap L) = 0{,}30$. Les événements $F$ et $L$ ne sont pas indépendants. On le lit aussi en comparant $P_F(L) = 0{,}5$ à $P(L) = 0{,}45$, ou $P_{\overline{F}}(L) = 0{,}375$ à $P(L) = 0{,}45$ : les filles font légèrement plus de latin que les garçons. Attention, cette dépendance peut être faible : un écart de $0{,}03$ aurait pu passer inaperçu à la lecture rapide, d'où l'intérêt du calcul exact.

**Remarque (marges et effectifs).** Dans un tableau, la somme des cases d'une ligne donne le total de la ligne, et la somme des totaux de lignes donne l'effectif total, qui doit aussi être la somme des totaux de colonnes. Un tableau à double entrée correctement complété est un outil de contrôle : toute incohérence dans les totaux signale une erreur de calcul. On peut aussi travailler avec des probabilités plutôt qu'avec des effectifs ; il suffit que la somme de toutes les cases vaille $1$.

> **Erreur classique.** Répondre à « probabilité que l'élève soit un garçon sachant qu'il fait du latin » en calculant $\frac{30}{80}$ au lieu de $\frac{30}{90}$. La condition est « fait du latin » : le total à prendre est celui des latinistes ($90$), pas celui des garçons ($80$). Avant tout calcul, souligner dans l'énoncé le mot « parmi » ou « sachant que » et écrire la condition choisie.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre $P_A(B)$ et $P_B(A)$.** Ce sont deux nombres différents en général : dans l'exemple du dé, $P_A(B) = \frac13$ alors que $P_B(A) = \frac12$. Écrire la définition avant de calculer évite la confusion.
- **Diviser par la mauvaise probabilité.** $P_A(B) = \frac{P(A \cap B)}{P(A)}$ et non $\frac{P(A \cap B)}{P(B)}$. Le dénominateur est la probabilité de l'événement qui suit « sachant ».
- **Conditionner sans vérifier $P(A) > 0$.** $P_A(B)$ n'existe pas si $P(A) = 0$. Dans un arbre, une branche issue d'un nœud de probabilité nulle ne porte pas de poids.
- **Croire que $P_A(B) + P_{\overline{A}}(B) = 1$ ou $= P(B)$.** Ces deux probabilités sont pondérées par $P(A)$ et $P(\overline{A})$ : c'est la formule des probabilités totales $P(B) = P(A)P_A(B) + P(\overline{A})P_{\overline{A}}(B)$ qui est correcte.
- **Remplacer $P(A \cap B)$ par $P(A)P(B)$ sans avoir prouvé l'indépendance.** L'égalité $P(A \cap B) = P(A)P(B)$ est la définition de l'indépendance ; elle est fausse pour des événements dépendants.
- **Confondre incompatibles et indépendants.** Deux événements incompatibles de probabilité non nulle ne sont jamais indépendants : $P(A \cap B) = 0$ alors que $P(A)P(B) > 0$. L'indépendance n'a rien à voir avec le fait de ne pas pouvoir se produire ensemble.
- **Pondérer un arbre avec des probabilités non conditionnelles.** À la deuxième étape, on utilise $P_A(B)$ et non $P(B)$. Sans remise, les poids de la deuxième étape diffèrent de ceux de la première.
- **Oublier que la somme des branches d'un nœud vaut $1$.** Une somme différente de $1$ signale presque toujours une erreur de calcul ou de lecture ; c'est un contrôle à faire avant de poursuivre.
- **Appliquer la formule du binôme de probabilités à des tirages sans remise.** La formule $\binom{n}{k}p^k(1-p)^{n-k}$ suppose des épreuves identiques et indépendantes ; sans remise, la probabilité de succès varie d'un tirage à l'autre.
- **Confondre $P_B(A)$ et $P_A(B)$ dans la formule de Bayes.** Le numérateur est toujours $P(A)\,P_A(B)$ (la probabilité de la cause multipliée par la probabilité de l'effet sachant la cause), et le dénominateur est $P(B)$, calculé par la formule des probabilités totales.
- **Oublier des chemins dans un arbre.** Pour un événement $B$, il faut additionner **tous** les chemins qui aboutissent à $B$, pas seulement le plus évident.
- **Arrondir trop tôt.** Garder les fractions exactes jusqu'au bout, puis donner une valeur arrondie en précisant l'arrondi (par exemple « $\approx 0{,}345$ à $10^{-3}$ près »).

> **Réflexe avant de rendre.** Pour chaque probabilité demandée, écrire : l'événement, l'événement conditionnant s'il y en a un, la formule utilisée, le calcul exact, la conclusion. C'est cette traçabilité qui distingue une copie rigoureuse.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Première spécialité, mais ils sont accessibles avec les seuls outils du chapitre et reviennent régulièrement dans les DS des grands lycées et dans les oraux. Ils sont signalés comme **hors programme strict** : les maîtriser est un avantage, les citer sans les avoir compris n'en est pas un.

**A. Formule des probabilités composées : le cas général.** Pour $n$ événements $A_1, \ldots, A_n$, si tous les conditionnements écrits ont un sens, alors
$$P(A_1 \cap \cdots \cap A_n) = P(A_1) \times P_{A_1}(A_2) \times P_{A_1 \cap A_2}(A_3) \times \cdots \times P_{A_1 \cap \cdots \cap A_{n-1}}(A_n).$$
**Démonstration par récurrence sur $n$.** Pour $n = 2$, c'est la définition de $P_{A_1}(A_2)$. Supposons la formule vraie au rang $n-1$ et posons $C = A_1 \cap \cdots \cap A_{n-1}$. Alors
$$P(A_1 \cap \cdots \cap A_{n-1} \cap A_n) = P(C \cap A_n) = P(C)\,P_C(A_n),$$
et en remplaçant $P(C)$ par l'hypothèse de récurrence, on obtient la formule au rang $n$.

*Exemple.* Une urne contient $5$ boules dont $3$ rouges et $2$ bleues. On tire successivement $3$ boules sans remise. La probabilité que les trois soient rouges vaut
$$\frac35 \times \frac24 \times \frac13 = \frac{6}{60} = \frac{1}{10}.$$
On peut vérifier ce résultat par un autre modèle : il y a $\binom{5}{3} = 10$ sous-ensembles de $3$ boules également probables (car tirer $3$ boules sans remise revient à choisir un sous-ensemble de $3$ boules), et un seul est entièrement rouge, d'où $\frac{1}{10}$.

**B. La formule de Bayes et les « probabilités des causes ».** Si $A_1, \ldots, A_n$ est une partition de $\Omega$ et si $B$ est un événement de probabilité non nulle, alors pour chaque $k$ :
$$P_B(A_k) = \frac{P(A_k)\,P_{A_k}(B)}{P(A_1)\,P_{A_1}(B) + \cdots + P(A_n)\,P_{A_n}(B)}.$$
On retient que le dénominateur est exactement $P(B)$ : il ne dépend pas de $k$. La formule s'obtient en écrivant
$$P_B(A_k) = \frac{P(B \cap A_k)}{P(B)} = \frac{P(A_k)\,P_{A_k}(B)}{P(B)}$$
puis en remplaçant $P(B)$ par la formule des probabilités totales. C'est pourquoi, dans un exercice où l'on demande deux ou trois probabilités « inverses » $P_B(A_1)$, $P_B(A_2)$, … pour une même partition, on calcule $P(B)$ **une seule fois** et on le réutilise. La somme des probabilités $P_B(A_k)$ vaut $1$, ce qui fournit un contrôle.

**C. Indépendance mutuelle.** Pour trois événements $A$, $B$, $C$, on dit qu'ils sont **mutuellement indépendants** (ou indépendants dans leur ensemble) lorsque les **quatre** égalités suivantes sont vraies simultanément :
$$P(A \cap B) = P(A)P(B), \quad P(A \cap C) = P(A)P(C), \quad P(B \cap C) = P(B)P(C),$$
$$P(A \cap B \cap C) = P(A)\,P(B)\,P(C).$$
Plus généralement, $A_1, \ldots, A_n$ sont mutuellement indépendants si, pour toute partie $I$ de $\{1, \ldots, n\}$ contenant au moins deux indices, $P\left(\bigcap_{i \in I} A_i\right) = \prod_{i \in I} P(A_i)$. Il y a donc $2^n - n - 1$ égalités à vérifier, et non seulement $n$ : l'indépendance deux à deux ne suffit pas.

*Contre-exemple fondamental (indépendance deux à deux, mais pas mutuelle).* On lance deux pièces équilibrées indépendantes. Posons $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « les deux pièces donnent des résultats différents ». Alors $P(A) = P(B) = P(C) = \frac12$, et
$$P(A \cap B) = P(\text{Pile, Pile}) = \frac14 = P(A)P(B), \quad P(A \cap C) = P(\text{Pile, Face}) = \frac14 = P(A)P(C),$$
$$P(B \cap C) = P(\text{Face, Pile}) = \frac14 = P(B)P(C).$$
Les trois événements sont donc deux à deux indépendants. Pourtant $A \cap B \cap C = \varnothing$ (si les deux pièces donnent Pile, elles ne donnent pas des résultats différents), donc $P(A \cap B \cap C) = 0 \ne \frac18 = P(A)P(B)P(C)$. Ils ne sont pas mutuellement indépendants : savoir $A$ et $B$ à la fois détermine $C$.

**Propriété (événements contraires et indépendance mutuelle).** Si $A_1, \ldots, A_n$ sont mutuellement indépendants, alors pour tout $i$, les événements $A_1, \ldots, \overline{A_i}, \ldots, A_n$ sont encore mutuellement indépendants. En particulier,
$$P(\overline{A_1} \cap \cdots \cap \overline{A_n}) = \prod_{i=1}^{n} \bigl(1 - P(A_i)\bigr), \qquad P(A_1 \cup \cdots \cup A_n) = 1 - \prod_{i=1}^{n}\bigl(1 - P(A_i)\bigr).$$
**Démonstration (principe).** Montrons-le pour $n = 3$ en remplaçant $A$ par $\overline{A}$. On sait déjà que deux événements restent indépendants quand on remplace l'un d'eux par son contraire. Pour la triple intersection :
$$P(\overline{A} \cap B \cap C) = P(B \cap C) - P(A \cap B \cap C) = P(B)P(C) - P(A)P(B)P(C) = \bigl(1 - P(A)\bigr)P(B)P(C).$$
Les autres égalités (deux à deux) s'obtiennent de même, et le cas général se traite par récurrence sur le nombre d'événements, en ne modifiant qu'un événement à la fois. La formule de la réunion vient ensuite de $P(A_1 \cup \cdots \cup A_n) = 1 - P(\overline{A_1} \cap \cdots \cap \overline{A_n})$ (loi de De Morgan).

*Exemple.* On interroge $3$ témoins indépendants ; chacun dit la vérité avec la probabilité $0{,}8$. La probabilité qu'au moins un dise la vérité vaut $1 - (1 - 0{,}8)^3 = 1 - 0{,}008 = 0{,}992$. (Ce modèle suppose que chaque témoin est indépendant et fiable à $80\,\%$ : c'est une hypothèse forte, pas une vérité générale sur les témoins.)

**D. L'indépendance n'est pas stable par conditionnement.** Si $A$ et $B$ sont indépendants, il n'y a aucune raison pour qu'ils le restent *sachant* $C$ : on dit que l'indépendance conditionnelle est une notion différente.
*Exemple.* On reprend les deux pièces équilibrées, $A$ « la première donne Pile », $B$ « la seconde donne Pile », et $C$ « les deux pièces donnent le même résultat ». On a vu que $P(A \cap B) = P(A)P(B) = \frac14$. Or $P(C) = \frac12$. Alors
$$P_C(A) = \frac{P(A \cap C)}{P(C)} = \frac{\frac14}{\frac12} = \frac12, \qquad P_C(B) = \frac12, \qquad P_C(A \cap B) = \frac{P(A \cap B \cap C)}{P(C)} = \frac{\frac14}{\frac12} = \frac12.$$
Ainsi $P_C(A \cap B) = \frac12 \ne \frac14 = P_C(A)P_C(B)$ : conditionnellement à $C$, les événements $A$ et $B$ sont fortement dépendants (savoir que la première pièce est Pile force la seconde à l'être aussi). L'indépendance de départ ne survit pas au conditionnement.

**E. L'indépendance n'est pas transitive.** Si $A$ et $B$ sont indépendants et si $B$ et $C$ sont indépendants, on ne peut pas en déduire que $A$ et $C$ sont indépendants. *Exemple.* On lance deux pièces équilibrées ; $A$ « la première donne Pile », $B$ « la seconde donne Pile », $C$ « la première donne Face ». $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants (le second lancer ne renseigne pas sur le premier), mais $A$ et $C$ sont incompatibles, donc non indépendants.

**F. Paradoxe du test de dépistage et faux positifs.** Une maladie $M$ touche $1\,\%$ d'une population : $P(M) = 0{,}01$. Un test $T$ a une **sensibilité** de $99\,\%$ — il est positif chez $99\,\%$ des malades, $P_M(T) = 0{,}99$ — et une **spécificité** de $95\,\%$ — il est négatif chez $95\,\%$ des bien-portants, $P_{\overline{M}}(\overline{T}) = 0{,}95$, donc il est positif à tort (faux positif) chez $P_{\overline{M}}(T) = 0{,}05$ des bien-portants. La formule des probabilités totales donne
$$P(T) = P(M)\,P_M(T) + P(\overline{M})\,P_{\overline{M}}(T) = 0{,}01 \times 0{,}99 + 0{,}99 \times 0{,}05 = 0{,}0099 + 0{,}0495 = 0{,}0594.$$
La formule de Bayes donne alors la **valeur prédictive positive**, c'est-à-dire la probabilité d'être réellement malade sachant que le test est positif :
$$P_T(M) = \frac{P(M \cap T)}{P(T)} = \frac{0{,}0099}{0{,}0594} = \frac{99}{594} = \frac16 \approx 0{,}167.$$
Ainsi, même avec un test très fiable, un patient testé positif n'est malade qu'une fois sur six environ ! L'explication tient aux faux positifs : sur $10\,000$ personnes, $100$ sont malades et $99$ d'entre elles sont positives ; parmi les $9\,900$ bien-portantes, $5\,\%$ sont positives à tort, soit $495$ personnes. Il y a donc $99 + 495 = 594$ tests positifs, dont seulement $99$ concernent des malades. Le faible nombre de malades fait que les faux positifs dépassent largement les vrais positifs.

Si la maladie touchait $10\,\%$ de la population, tous les autres chiffres restant égaux, on aurait
$$P(T) = 0{,}1 \times 0{,}99 + 0{,}9 \times 0{,}05 = 0{,}099 + 0{,}045 = 0{,}144, \qquad P_T(M) = \frac{0{,}099}{0{,}144} = \frac{11}{16} = 0{,}6875.$$
La qualité du test n'a pas changé, mais sa valeur prédictive passe de $17\,\%$ à $69\,\%$ : c'est la **prévalence** de la maladie qui change tout. On retiendra qu'une probabilité conditionnelle inverse ne peut jamais être calculée sans connaître la probabilité a priori de la cause (ici $P(M)$), information que l'on omet souvent dans les raisonnements de la vie courante.

> **Conseil niveau LLG.** Ne cherche pas à mémoriser la formule de Bayes telle quelle : entraîne-toi à la reconstruire en écrivant $P_B(A) = \frac{P(A \cap B)}{P(B)}$ et en calculant $P(A \cap B)$ puis $P(B)$ séparément. Pour l'indépendance mutuelle, retiens le contre-exemple des deux pièces : c'est la réponse courte et rigoureuse à toute question « l'indépendance deux à deux suffit-elle ? ».`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Conditionnement.**
- Pour $P(A) > 0$ : $P_A(B) = \frac{P(A \cap B)}{P(A)}$, et $P(A \cap B) = P(A)\,P_A(B)$.
- $P_A(\overline{B}) = 1 - P_A(B)$ ; $P_A(B \cup C) = P_A(B) + P_A(C) - P_A(B \cap C)$.
- $P_A(B)$ existe seulement si $P(A) > 0$.

**Arbre pondéré.**
- Poids d'un chemin : produit des probabilités portées par ses branches.
- Probabilité d'un événement : somme des probabilités des chemins qui le réalisent.
- Somme des poids des branches issues d'un même nœud : $1$.
- Formule des probabilités composées : $P(A \cap B \cap C) = P(A)\,P_A(B)\,P_{A \cap B}(C)$ (conditionnements définis).

**Probabilités totales.**
- Si $A_1, \ldots, A_n$ est une partition de $\Omega$ : $P(B) = \sum_{i=1}^n P(A_i)\,P_{A_i}(B)$.
- Cas de deux événements : $P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)$.
- Formule du crible : $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ ; $P(\overline{A}) = 1 - P(A)$.

**Indépendance.**
- $A$ et $B$ indépendants $\iff P(A \cap B) = P(A)P(B)$.
- Si $P(A) > 0$ : $A, B$ indépendants $\iff P_A(B) = P(B)$.
- $A, B$ indépendants $\iff A, \overline{B}$ indépendants $\iff \overline{A}, B$ indépendants $\iff \overline{A}, \overline{B}$ indépendants.
- Incompatibles et de probabilités non nulles $\Rightarrow$ jamais indépendants.
- Indépendance mutuelle de $A, B, C$ : les trois égalités deux à deux **et** $P(A \cap B \cap C) = P(A)P(B)P(C)$.
- Si $A_1, \ldots, A_n$ mutuellement indépendants : $P(\overline{A_1} \cap \cdots \cap \overline{A_n}) = \prod_{i=1}^n (1 - P(A_i))$.

**Formule de Bayes.**
- $P_B(A) = \frac{P(A)\,P_A(B)}{P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)}$ pour $P(B) > 0$.
- Pour une partition : $P_B(A_k) = \frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}$ ; le dénominateur est $P(B)$.

**Répétition d'expériences identiques et indépendantes.**
- Issue avec $k$ fois $A$ dans un ordre fixé : $p^k(1-p)^{n-k}$.
- Exactement $k$ fois $A$ en $n$ épreuves : $\binom{n}{k} p^k (1-p)^{n-k}$, avec $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.
- Au moins une fois $A$ : $1 - (1-p)^n$.
- Les tirages sans remise ne sont pas indépendants : la formule ne s'applique pas.`,
      },
    ],
    methods: [
      {
        title: "Calculer une probabilité conditionnelle",
        body: r`1. Nommer précisément les événements et écrire ce que l'on cherche : $P_A(B)$ ou $P_B(A)$.
2. Repérer l'événement qui conditionne (celui qui suit « sachant que », « parmi », « si l'on sait que ») : c'est lui qui va au dénominateur.
3. Calculer $P(A \cap B)$ et $P(A)$ séparément (par équiprobabilité, par un arbre, ou à partir des données).
4. Diviser : $P_A(B) = \frac{P(A \cap B)}{P(A)}$, puis simplifier la fraction et vérifier que le résultat est entre $0$ et $1$.
5. Conclure par une phrase, avec la valeur exacte puis éventuellement une valeur arrondie.

**Exemple.** On lance un dé équilibré. Soit $A$ « obtenir un nombre pair » et $B$ « obtenir au moins $5$ ». On cherche la probabilité d'obtenir au moins $5$ sachant que le résultat est pair. Ici $A = \{2\,;\,4\,;\,6\}$, $B = \{5\,;\,6\}$, $A \cap B = \{6\}$. Donc $P(A) = \frac36 = \frac12$ et $P(A \cap B) = \frac16$, d'où
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{\frac16}{\frac12} = \frac13.$$
En sens inverse, $P_B(A) = \frac{P(A \cap B)}{P(B)} = \frac{\frac16}{\frac26} = \frac12$. On vérifie que les deux nombres diffèrent : le conditionnement n'est pas symétrique.`,
      },
      {
        title: "Construire un arbre pondéré et calculer une probabilité",
        body: r`1. Découper l'expérience en étapes successives (premier tirage, deuxième tirage, …) et identifier les issues de chaque étape.
2. Dessiner les branches issues de la racine avec les probabilités de la première étape, puis les branches de chaque nœud avec les probabilités **conditionnelles** sachant le chemin déjà parcouru.
3. Contrôler que la somme des poids sortant de chaque nœud vaut $1$.
4. Pour un événement, repérer tous les chemins qui le réalisent, multiplier les poids le long de chaque chemin, puis additionner les probabilités des chemins obtenus.
5. Conclure.

**Exemple.** Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Soit $R_1$, $R_2$ les événements « la première (seconde) boule est rouge », et $B_1$, $B_2$ les événements analogues pour le bleu. Les poids sont :
- de la racine : $P(R_1) = \frac35$, $P(B_1) = \frac25$ ;
- depuis $R_1$ : $P_{R_1}(R_2) = \frac24 = \frac12$, $P_{R_1}(B_2) = \frac12$ ;
- depuis $B_1$ : $P_{B_1}(R_2) = \frac34$, $P_{B_1}(B_2) = \frac14$.

La probabilité que la deuxième boule soit rouge se lit sur les deux chemins qui aboutissent à $R_2$ :
$$P(R_2) = P(R_1 \cap R_2) + P(B_1 \cap R_2) = \frac35 \times \frac12 + \frac25 \times \frac34 = \frac{3}{10} + \frac{3}{10} = \frac35.$$
On retrouve la probabilité du premier tirage : c'est la symétrie des tirages sans remise.`,
      },
      {
        title: "Appliquer la formule des probabilités totales",
        body: r`1. Identifier une partition naturelle : événements qui seuls recouvrent tous les cas possibles, par exemple $A$ et $\overline{A}$, ou trois ateliers $M_1$, $M_2$, $M_3$.
2. Écrire les probabilités de cette partition ($P(A)$, $P(\overline{A})$, …) et vérifier qu'elles somment à $1$.
3. Écrire les probabilités conditionnelles de l'événement étudié $B$ sachant chaque membre de la partition.
4. Appliquer $P(B) = \sum_i P(A_i)\,P_{A_i}(B)$ : chaque terme est le produit d'une part de partition par une probabilité conditionnelle.
5. Additionner et conclure ; vérifier que le résultat est cohérent (entre $0$ et $1$).

**Exemple.** Dans une usine, l'atelier $A$ produit $70\,\%$ des pièces et l'atelier $B$ $30\,\%$. Les proportions de pièces défectueuses sont de $1\,\%$ pour $A$ et de $4\,\%$ pour $B$. Soit $D$ « la pièce est défectueuse ». Les événements $A$ et $B$ (entendus comme « la pièce vient de l'atelier $A$ » et « la pièce vient de l'atelier $B$ ») forment une partition. Alors
$$P(D) = P(A)\,P_A(D) + P(B)\,P_B(D) = 0{,}7 \times 0{,}01 + 0{,}3 \times 0{,}04 = 0{,}007 + 0{,}012 = 0{,}019.$$
La production comporte donc $1{,}9\,\%$ de pièces défectueuses. On remarque que $P(D) = 0{,}019$ n'est ni $\frac{0{,}01+0{,}04}{2} = 0{,}025$ ni $0{,}01 + 0{,}04$ : chaque taux est pondéré par la part de l'atelier qui le produit.`,
      },
      {
        title: "Montrer que deux événements sont indépendants (ou non)",
        body: r`1. Calculer séparément $P(A)$, $P(B)$ et $P(A \cap B)$ à partir de l'énoncé (équiprobabilité, tableau, arbre, formule du crible).
2. Calculer le produit $P(A) \times P(B)$.
3. Comparer les deux nombres : si $P(A \cap B) = P(A)P(B)$, les événements sont indépendants ; sinon, ils ne le sont pas.
4. Conclure explicitement par une phrase, sans utiliser l'intuition comme argument.
5. Si $P(A) > 0$, on peut aussi comparer $P_A(B)$ et $P(B)$ ; si l'un des événements est impossible ou certain, la définition reste valable et l'indépendance est automatique.

**Exemple.** On donne $P(A) = 0{,}25$, $P(B) = 0{,}4$ et $P(A \cup B) = 0{,}55$. La formule du crible donne
$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}25 + 0{,}40 - 0{,}55 = 0{,}10.$$
D'autre part, $P(A) \times P(B) = 0{,}25 \times 0{,}4 = 0{,}10$. Donc $P(A \cap B) = P(A)P(B)$ : les événements $A$ et $B$ sont indépendants. On vérifie aussi que $P_A(B) = \frac{0{,}10}{0{,}25} = 0{,}4 = P(B)$ : l'information $A$ ne modifie pas la probabilité de $B$.`,
      },
      {
        title: "Utiliser l'indépendance pour calculer une probabilité",
        body: r`1. Vérifier ou justifier que les événements considérés sont indépendants (énoncé, modèle avec remise, expériences distinctes).
2. Pour un événement du type « au moins un », passer au contraire « aucun » : c'est une intersection d'événements indépendants.
3. Écrire la probabilité de l'intersection comme produit des probabilités individuelles (des événements contraires si besoin).
4. Calculer $P(\text{aucun})$, puis $P(\text{au moins un}) = 1 - P(\text{aucun})$.
5. Ne jamais utiliser l'indépendance pour justifier $P(A \cap B) = P(A)P(B)$ tant qu'elle n'est pas établie : c'est une propriété à démontrer, pas une règle générale.

**Exemple.** Un local est surveillé par trois alarmes distinctes, dont chacune détecte une intrusion avec la probabilité $0{,}9$, indépendamment des deux autres. Quelle est la probabilité qu'au moins une alarme détecte une intrusion ?
Soit $A_i$ « l'alarme $i$ détecte l'intrusion ». Par indépendance, la probabilité qu'aucune alarme ne la détecte est
$$P(\overline{A_1} \cap \overline{A_2} \cap \overline{A_3}) = P(\overline{A_1})\,P(\overline{A_2})\,P(\overline{A_3}) = 0{,}1^3 = 0{,}001.$$
Donc $P(\text{au moins une alarme détecte}) = 1 - 0{,}001 = 0{,}999$. Attention : $P(A_1 \cup A_2 \cup A_3) \ne 3 \times 0{,}9 = 2{,}7$, qui n'est même pas une probabilité valide.`,
      },
      {
        title: "Calculer une probabilité inverse par la formule de Bayes",
        body: r`1. Identifier les causes (partition $A_1, \ldots, A_n$) et l'effet observé $B$.
2. Écrire la probabilité de chaque cause $P(A_i)$ et la probabilité de l'effet sachant chaque cause $P_{A_i}(B)$.
3. Calculer $P(B)$ par la formule des probabilités totales ; c'est le dénominateur commun.
4. Pour la cause demandée $A_k$, calculer le numérateur $P(A_k \cap B) = P(A_k)\,P_{A_k}(B)$, puis diviser par $P(B)$.
5. Simplifier la fraction, donner une valeur arrondie, et vérifier que la somme des $P_B(A_i)$ vaut $1$.

**Exemple.** On reprend les deux ateliers : $P(A) = 0{,}7$, $P(B) = 0{,}3$, $P_A(D) = 0{,}01$, $P_B(D) = 0{,}04$, et on a calculé $P(D) = 0{,}019$. Une pièce prélevée est défectueuse ; quelle est la probabilité qu'elle provienne de l'atelier $A$ ?
$$P_D(A) = \frac{P(A \cap D)}{P(D)} = \frac{0{,}7 \times 0{,}01}{0{,}019} = \frac{0{,}007}{0{,}019} = \frac{7}{19} \approx 0{,}368,$$
et $P_D(B) = \frac{0{,}3 \times 0{,}04}{0{,}019} = \frac{12}{19} \approx 0{,}632$. On vérifie $\frac{7}{19} + \frac{12}{19} = 1$. L'atelier $B$ ne produit que $30\,\%$ des pièces mais est à l'origine de $63\,\%$ des défauts.`,
      },
      {
        title: "Modéliser une répétition d'expériences identiques et indépendantes",
        body: r`1. Vérifier les trois ingrédients : même expérience répétée $n$ fois, épreuves indépendantes (énoncé, tirages avec remise), un événement $A$ de probabilité $p$ constante.
2. Traduire la question : exactement $k$ fois $A$, au moins une fois $A$, au plus $k$ fois $A$, etc.
3. Pour « exactement $k$ fois $A$ » : compter le nombre d'ordres $\binom{n}{k}$, multiplier par la probabilité d'un ordre $p^k(1-p)^{n-k}$.
4. Pour « au moins une fois $A$ » : calculer $1 - (1-p)^n$ (aucune fois $A$ = que des $\overline{A}$).
5. Contrôler le résultat et conclure avec la valeur exacte et un arrondi.

**Exemple.** Un livreur arrive à l'heure avec la probabilité $0{,}85$ chaque jour, de façon indépendante d'un jour à l'autre. Sur trois jours :
- probabilité d'être à l'heure exactement deux fois : il y a $\binom32 = 3$ façons de choisir le jour de retard, donc
$$P = 3 \times 0{,}85^2 \times 0{,}15 = 3 \times 0{,}7225 \times 0{,}15 = 0{,}325125 \approx 0{,}325 ;$$
- probabilité d'être en retard au moins une fois : c'est le contraire d'être à l'heure les trois jours,
$$P = 1 - 0{,}85^3 = 1 - 0{,}614125 = 0{,}385875 \approx 0{,}386.$$
Les deux résultats sont cohérents : « exactement deux fois à l'heure » et « au moins une fois en retard » se recoupent, mais ne sont pas le même événement.`,
      },
    ],
  },
  "1re-variables-aleatoires": {
    objectives: [
      "Définir la loi de probabilité d'une variable aléatoire réelle et vérifier que la somme des probabilités vaut $1$",
      "Calculer l'espérance, la variance et l'écart type d'une variable aléatoire",
      "Utiliser les formules $E(aX+b) = aE(X)+b$ et $V(aX+b) = a^2 V(X)$",
      "Reconnaître une variable de Bernoulli et calculer son espérance et sa variance",
      "Identifier un schéma de Bernoulli et justifier qu'une variable suit une loi binomiale $\\mathcal{B}(n;p)$",
      "Calculer avec la loi binomiale les probabilités $P(X=k)$, $P(X \\le k)$ et $P(X \\ge 1)$",
      "Exploiter $E(X) = np$ et $V(X) = np(1-p)$ pour une loi binomiale et interpréter le résultat",
      "Démontrer les propriétés des coefficients binomiaux et les utiliser dans la formule du binôme",
    ],
    sections: [
      {
        title: "Introduction : du hasard aux nombres",
        body: r`Jusqu'ici, on a calculé des probabilités d'événements : « obtenir un $6$ », « la pièce est défectueuse », « le test est positif ». Ce chapitre change de point de vue : on associe à chaque issue d'une expérience aléatoire un **nombre**, par exemple le gain d'un joueur, le nombre de boules rouges tirées ou le nombre de succès dans une série d'épreuves. Ce nombre dépend du hasard : c'est une **variable aléatoire**. On cherche alors à résumer son comportement par deux nombres : son **espérance**, qui mesure la valeur moyenne attendue, et sa **variance** (ou son écart type), qui mesure la dispersion autour de cette moyenne.

La deuxième partie du chapitre est un modèle fondamental, présent dans tous les concours et dans une infinité de situations concrètes : le **schéma de Bernoulli** et la **loi binomiale**. Dès qu'une même épreuve à deux issues est répétée $n$ fois de façon indépendante, le nombre de succès suit une loi binomiale dont on saura calculer toutes les probabilités, l'espérance et la variance.

**Prérequis.** Il faut maîtriser les probabilités de Seconde et surtout le chapitre précédent : événements, probabilité d'une réunion d'événements incompatibles, événements contraires, indépendance, arbres pondérés, répétition d'expériences identiques et indépendantes, et savoir dénombrer des choix simples (combinaisons, factorielles).

**Ce que les grands lycées attendent.** Trois exigences reviennent dans tous les DS : justifier précisément qu'une variable suit une loi binomiale (répétition, deux issues, indépendance, comptage des succès) ; donner des valeurs exactes puis des arrondis cohérents ; et ne jamais confondre $E(X^2)$ avec $E(X)^2$, ni $V(X)$ avec $V(aX+b)$. Le chapitre se termine par une ouverture sur les inégalités de Markov et de Bienaymé-Tchebychev, qui encadrent une probabilité sans connaître toute la loi.`,
      },
      {
        title: "1. Variable aléatoire réelle et loi de probabilité",
        body: r`**Définition.** Soit $\Omega$ l'univers fini d'une expérience aléatoire. Une **variable aléatoire réelle** $X$ est une fonction qui, à chaque issue $\omega \in \Omega$, associe un nombre réel $X(\omega)$.

Concrètement, une variable aléatoire est un nombre qui dépend du résultat de l'expérience : le gain d'un joueur, le nombre de piles obtenus, la somme des dés, le nombre de boules rouges tirées. On ne choisit pas sa valeur à l'avance ; on observe l'issue, donc la valeur prise par $X$.

**Événements associés à $X$.** Pour tout réel $x$, l'événement « $X = x$ » est l'ensemble des issues $\omega$ telles que $X(\omega) = x$ ; on le note $(X = x)$. Plus généralement, pour tout intervalle ou ensemble $I$ de réels, $(X \in I)$ est l'événement « la valeur prise par $X$ appartient à $I$ ». Ainsi $P(X = x)$ est la probabilité que $X$ prenne la valeur $x$, et $P(X \le 3)$ la probabilité que $X$ prenne une valeur inférieure ou égale à $3$.

**Définition (loi de probabilité).** Supposons que $X$ prenne les valeurs distinctes $x_1, x_2, \ldots, x_m$, chacune avec une probabilité non nulle. La **loi de probabilité** de $X$ est la donnée des valeurs $x_i$ et des probabilités
$$p_i = P(X = x_i), \qquad i = 1, \ldots, m.$$
On la présente généralement sous la forme d'un tableau à deux lignes (valeurs $x_i$ en haut, probabilités $p_i$ en bas) ou d'une liste.

**Propriété (caractérisation d'une loi).** Les probabilités $p_i$ vérifient :
- $0 \le p_i \le 1$ pour tout $i$ ;
- $\sum_{i=1}^{m} p_i = 1$.

**Démonstration.** Les événements $(X = x_1), \ldots, (X = x_m)$ sont deux à deux incompatibles (une issue ne peut donner qu'une seule valeur à $X$) et leur réunion est $\Omega$ (chaque issue donne une valeur à $X$, et toutes les valeurs prises figurent parmi $x_1, \ldots, x_m$). Ils forment donc une partition de $\Omega$, et l'additivité donne $\sum_i P(X = x_i) = P(\Omega) = 1$. Réciproquement, toute liste de valeurs distinctes munie de probabilités positives ou nulles de somme $1$ définit une loi de probabilité sur ces valeurs.

**Exemple (tirage simultané).** Une urne contient $2$ boules rouges et $3$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules. Soit $X$ le nombre de boules rouges tirées. Alors $X$ prend les valeurs $0$, $1$ et $2$. Il y a $\binom{5}{2} = 10$ paires de boules également probables :
- $X = 0$ : les deux boules sont blanches, soit $\binom{3}{2} = 3$ paires, donc $P(X = 0) = \frac{3}{10}$ ;
- $X = 1$ : une rouge et une blanche, soit $2 \times 3 = 6$ paires, donc $P(X = 1) = \frac{6}{10} = \frac35$ ;
- $X = 2$ : les deux boules sont rouges, soit $\binom{2}{2} = 1$ paire, donc $P(X = 2) = \frac{1}{10}$.

La loi de $X$ est donc : $x = 0$ avec $p = \frac{3}{10}$ ; $x = 1$ avec $p = \frac35$ ; $x = 2$ avec $p = \frac{1}{10}$. On vérifie $\frac{3}{10} + \frac{6}{10} + \frac{1}{10} = 1$.

**Remarques.**
- Une variable aléatoire peut prendre des valeurs négatives ou non entières : un gain net peut valoir $-2$ ; une variable peut valoir $0{,}8$. La loi est entièrement définie par les valeurs et leurs probabilités.
- « Donner la loi de $X$ » signifie toujours dresser le tableau des valeurs et des probabilités, pas seulement donner une formule d'espérance.
- Deux variables aléatoires définies sur la même expérience ont la même loi si elles prennent les mêmes valeurs avec les mêmes probabilités, même si elles ne coïncident pas issue par issue.
- Une table dont les probabilités ne somment pas à $1$, ou dont l'une est négative, ne définit pas une loi de probabilité. C'est un contrôle immédiat.`,
      },
      {
        title: "2. Espérance d'une variable aléatoire",
        body: r`**Définition.** Soit $X$ une variable aléatoire prenant les valeurs $x_1, \ldots, x_m$ avec les probabilités $p_1, \ldots, p_m$. L'**espérance** de $X$ est le réel
$$E(X) = \sum_{i=1}^{m} x_i p_i = x_1 p_1 + x_2 p_2 + \cdots + x_m p_m.$$

**Interprétation (moyenne à long terme).** Si l'on répète l'expérience un grand nombre $N$ de fois de façon indépendante et si l'on note $X_1, \ldots, X_N$ les valeurs observées, la moyenne empirique $\frac{X_1 + \cdots + X_N}{N}$ se rapproche de $E(X)$ lorsque $N$ devient grand. En effet, la valeur $x_i$ est observée avec une fréquence voisine de $p_i$, et la moyenne des valeurs observées est voisine de $\sum_i x_i \times \frac{\text{effectif de } x_i}{N} \approx \sum_i x_i p_i$. C'est la raison pour laquelle on parle de « valeur moyenne » ou de « gain moyen ». (Le sens rigoureux de cette convergence est étudié en Terminale, avec la loi des grands nombres ; au lycée, on utilise cette interprétation pour éclairer les calculs.)

**Exemple (l'urne de la section 1).** Avec $X$ le nombre de boules rouges tirées, on a
$$E(X) = 0 \times \frac{3}{10} + 1 \times \frac{6}{10} + 2 \times \frac{1}{10} = 0 + 0{,}6 + 0{,}2 = 0{,}8.$$
En moyenne, sur un grand nombre de tirages de deux boules, on obtient donc $0{,}8$ boule rouge par tirage. Bien sûr, $0{,}8$ n'est pas une valeur que $X$ peut prendre : $X$ vaut $0$, $1$ ou $2$. L'espérance n'est pas nécessairement une valeur de $X$.

**Exemple (jeu et décision).** Un joueur paie $3$ € pour participer à un jeu. Il reçoit $10$ € (soit un gain net de $7$ €) avec la probabilité $0{,}1$, et ne reçoit rien (soit un gain net de $-3$ €) sinon. Soit $G$ le gain net du joueur. Alors
$$E(G) = 7 \times 0{,}1 + (-3) \times 0{,}9 = 0{,}7 - 2{,}7 = -2.$$
Le joueur perd en moyenne $2$ € par partie : le jeu lui est **défavorable**. On dit qu'un jeu est **équitable** lorsque l'espérance du gain net est nulle, favorable lorsque celle-ci est strictement positive. Attention : une espérance négative ne signifie pas que le joueur perd à chaque partie, mais qu'il perd en moyenne sur un grand nombre de parties.

**Propriété (espérance d'une constante).** Si $X$ prend la valeur $c$ avec la probabilité $1$, alors $E(X) = c$.

**Propriété (transformation affine).** Pour tous réels $a$ et $b$,
$$E(aX + b) = a\,E(X) + b.$$
**Démonstration.** La variable $aX + b$ prend les valeurs $a x_i + b$ avec les probabilités $p_i$ (car $a x_i + b = a x_j + b$ entraîne $x_i = x_j$ lorsque $a \ne 0$ ; si $a = 0$, la variable est constante de valeur $b$ et la propriété est immédiate). Par définition de l'espérance,
$$E(aX + b) = \sum_{i=1}^{m} (a x_i + b) p_i = a \sum_{i=1}^{m} x_i p_i + b \sum_{i=1}^{m} p_i = a\,E(X) + b \times 1 = a\,E(X) + b.$$

**Conséquences utiles.** $E(X + b) = E(X) + b$ ; $E(aX) = aE(X)$ ; en particulier $E(-X) = -E(X)$ et $E(X - E(X)) = E(X) - E(X) = 0$. L'espérance du gain net est donc $E(\text{recettes} - \text{mise}) = E(\text{recettes}) - \text{mise}$.

**Remarque importante.** En général, $E(X^2) \ne \bigl(E(X)\bigr)^2$. Reprenons l'urne : $X^2$ prend les valeurs $0$, $1$ et $4$ avec les mêmes probabilités, donc
$$E(X^2) = 0 \times \frac{3}{10} + 1 \times \frac35 + 4 \times \frac{1}{10} = 0{,}6 + 0{,}4 = 1, \qquad \bigl(E(X)\bigr)^2 = 0{,}8^2 = 0{,}64.$$
L'écart entre les deux nombres mesure précisément la dispersion de $X$ : c'est l'objet de la section suivante.`,
      },
      {
        title: "3. Variance, écart type et formule de König-Huygens",
        body: r`L'espérance donne le centre de la distribution, mais deux variables peuvent avoir la même espérance et des comportements très différents : un jeu qui rapporte $+2$ € ou $-2$ € avec probabilité $\frac12$ n'a pas le même risque qu'un jeu qui rapporte $+1$ € ou $-1$ € avec probabilité $\frac12$, bien que leur espérance commune soit nulle. Pour mesurer la **dispersion** autour de la moyenne, on introduit la variance.

**Définition.** Soit $X$ une variable aléatoire prenant les valeurs $x_1, \ldots, x_m$ avec les probabilités $p_1, \ldots, p_m$, et soit $\mu = E(X)$. La **variance** de $X$ est
$$V(X) = \sum_{i=1}^{m} \bigl(x_i - E(X)\bigr)^2 p_i,$$
et l'**écart type** de $X$ est
$$\sigma(X) = \sqrt{V(X)}.$$
La variance est la moyenne pondérée des carrés des écarts à la moyenne ; l'écart type est sa racine carrée. Comme les carrés sont positifs ou nuls, $V(X) \ge 0$ et $\sigma(X) \ge 0$. L'écart type s'exprime dans la même unité que $X$ (euros, nombre de boules, …), ce qui le rend plus facile à interpréter que la variance.

**Exemple (l'urne).** Pour $X$ le nombre de boules rouges tirées, on a $E(X) = 0{,}8$. Par la définition :
$$V(X) = (0 - 0{,}8)^2 \times \frac{3}{10} + (1 - 0{,}8)^2 \times \frac{6}{10} + (2 - 0{,}8)^2 \times \frac{1}{10} = 0{,}64 \times 0{,}3 + 0{,}04 \times 0{,}6 + 1{,}44 \times 0{,}1.$$
Ainsi $V(X) = 0{,}192 + 0{,}024 + 0{,}144 = 0{,}36$ et $\sigma(X) = \sqrt{0{,}36} = 0{,}6$. En moyenne, le nombre de boules rouges s'écarte de $0{,}6$ autour de $0{,}8$.

**Théorème (formule de König-Huygens).** Pour toute variable aléatoire $X$,
$$V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = \sum_{i=1}^{m} x_i^2 p_i - \left(\sum_{i=1}^{m} x_i p_i\right)^2.$$
**Démonstration.** Posons $\mu = E(X)$. En développant le carré :
$$\bigl(x_i - \mu\bigr)^2 = x_i^2 - 2\mu x_i + \mu^2.$$
En multipliant par $p_i$ et en sommant sur $i$ :
$$V(X) = \sum_{i=1}^{m} x_i^2 p_i - 2\mu \sum_{i=1}^{m} x_i p_i + \mu^2 \sum_{i=1}^{m} p_i = E(X^2) - 2\mu \cdot \mu + \mu^2 \times 1 = E(X^2) - \mu^2 = E(X^2) - \bigl(E(X)\bigr)^2.$$

**Vérification sur l'exemple.** On avait calculé $E(X^2) = 1$ et $\bigl(E(X)\bigr)^2 = 0{,}64$, d'où $V(X) = 1 - 0{,}64 = 0{,}36$, ce qui coïncide avec le calcul direct. En pratique, cette formule est presque toujours plus rapide que la définition : on calcule $\sum x_i p_i$ et $\sum x_i^2 p_i$, puis on soustrait le carré du premier résultat.

**Propriété (transformation affine).** Pour tous réels $a$ et $b$,
$$V(aX + b) = a^2 V(X), \qquad \sigma(aX + b) = |a|\,\sigma(X).$$
**Démonstration.** On a $E(aX + b) = aE(X) + b$, donc
$$(aX + b) - E(aX + b) = aX + b - aE(X) - b = a\bigl(X - E(X)\bigr).$$
En élevant au carré et en prenant l'espérance :
$$V(aX + b) = E\Bigl(a^2\bigl(X - E(X)\bigr)^2\Bigr) = a^2 E\Bigl(\bigl(X - E(X)\bigr)^2\Bigr) = a^2 V(X).$$
La variance étant positive, la racine carrée donne $\sigma(aX+b) = \sqrt{a^2 V(X)} = \sqrt{a^2}\,\sqrt{V(X)} = |a|\,\sigma(X)$.

**Conséquences.**
- $V(X + b) = V(X)$ et $\sigma(X + b) = \sigma(X)$ : ajouter une constante décale la distribution sans la disperser.
- $V(-X) = V(X)$ et $\sigma(-X) = \sigma(X)$ : changer le signe ne change pas la dispersion.
- $V(aX) = a^2 V(X)$ et $\sigma(aX) = |a|\sigma(X)$ : multiplier par $a$ multiplie l'écart type par $|a|$, et la variance par $a^2$.
- $V(X) = 0$ si et seulement si $X$ est constante (c'est-à-dire prend une seule valeur avec la probabilité $1$).

**Démonstration du dernier point.** Si $X$ est constante de valeur $c$, tous les écarts $x_i - c$ sont nuls, donc $V(X) = 0$. Réciproquement, si $V(X) = 0$, la somme des termes $(x_i - E(X))^2 p_i$, tous positifs ou nuls, est nulle ; chaque terme est donc nul. Comme $p_i > 0$ pour chaque valeur $x_i$, on obtient $x_i = E(X)$ pour tout $i$ : $X$ ne prend qu'une seule valeur.

**Exemple (comparaison de deux jeux).** Le jeu $A$ donne $+2$ ou $-2$ avec probabilités $\frac12$ et $\frac12$ : $E(A) = 0$ et $V(A) = 4$, donc $\sigma(A) = 2$. Le jeu $B$ donne $+1$ ou $-1$ avec probabilités $\frac12$ et $\frac12$ : $E(B) = 0$ et $V(B) = 1$, donc $\sigma(B) = 1$. Les deux jeux sont équitables, mais $A$ est plus risqué : ses gains s'écartent en moyenne de $2$ autour de $0$, contre $1$ pour $B$.

> **Pièges.** Ne pas écrire $V(aX+b) = aV(X)+b$ (faux : la variance ne se transforme pas de façon affine) ; ne pas confondre $E(X^2)$ et $\bigl(E(X)\bigr)^2$ ; ne pas oublier le carré dans la définition de la variance ; et se souvenir que l'écart type, lui, est dans l'unité de $X$.`,
      },
      {
        title: "4. L'épreuve et la variable de Bernoulli",
        body: r`**Épreuve de Bernoulli.** Une **épreuve de Bernoulli** est une expérience aléatoire qui n'a que deux issues possibles, l'une appelée **succès** (notée $S$) de probabilité $p$, l'autre appelée **échec** (notée $E$ ou $\overline{S}$) de probabilité $1-p$. On a $0 \le p \le 1$ (souvent $0 < p < 1$).

*Exemples.* Lancer un dé et s'intéresser à l'issue « obtenir un $6$ » ($p = \frac16$) ; tirer une boule dans une urne et observer sa couleur ($p = \frac{3}{5}$ pour le rouge) ; interroger un patient et observer la présence d'une maladie ($p = 0{,}01$) ; lancer une pièce et observer Pile ($p = \frac12$ pour une pièce équilibrée).

**Variable de Bernoulli.** À une épreuve de Bernoulli, on associe la variable aléatoire $X$ qui vaut $1$ en cas de succès et $0$ en cas d'échec :
$$X = \begin{cases} 1 & \text{avec la probabilité } p, \\ 0 & \text{avec la probabilité } 1-p. \end{cases}$$
On dit que $X$ suit la **loi de Bernoulli de paramètre $p$**, notée $\mathcal{B}(p)$.

**Propriété.** Si $X \sim \mathcal{B}(p)$, alors
$$E(X) = p, \qquad V(X) = p(1-p), \qquad \sigma(X) = \sqrt{p(1-p)}.$$
**Démonstration.** Par définition, $E(X) = 0 \times (1-p) + 1 \times p = p$. Pour la variance, la formule de König-Huygens donne $E(X^2) = 0^2 \times (1-p) + 1^2 \times p = p$, d'où
$$V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = p - p^2 = p(1-p).$$
L'écart type est la racine carrée de ce nombre positif.

**Exemple.** On lance un dé équilibré et on pose $X = 1$ si l'on obtient un $6$, $X = 0$ sinon. Alors $p = \frac16$, $E(X) = \frac16$, $V(X) = \frac16 \times \frac56 = \frac{5}{36}$ et $\sigma(X) = \frac{\sqrt5}{6} \approx 0{,}373$.

**Variable indicatrice d'un événement.** Pour tout événement $A$, on appelle **variable indicatrice** de $A$ la variable $I_A$ qui vaut $1$ si $A$ est réalisé et $0$ sinon. C'est une variable de Bernoulli de paramètre $P(A)$ ; en particulier
$$E(I_A) = P(A).$$
Cette observation simple est très puissante : elle permet de transformer des calculs de probabilités en calculs d'espérance, et inversement. On l'utilisera pour retrouver l'espérance de la loi binomiale.

**Remarque (cas extrêmes).** Si $p = 0$ (succès impossible) ou $p = 1$ (succès certain), la variable est constante : $E(X) = p$ et $V(X) = p(1-p) = 0$. Pour $0 < p < 1$, la variance est strictement positive.

**Propriété (variance maximale).** Pour $p \in [0\,;\,1]$,
$$p(1-p) = \frac14 - \left(p - \frac12\right)^2 \le \frac14,$$
avec égalité si et seulement si $p = \frac12$. La dispersion d'une variable de Bernoulli est donc maximale lorsque le succès et l'échec sont équiprobables, et elle diminue lorsque $p$ s'approche de $0$ ou de $1$.

> **Remarque de vocabulaire.** « Loi de Bernoulli » désigne le cas d'une **seule** épreuve à deux issues. Ne pas confondre avec la loi binomiale, qui compte les succès dans une **répétition** d'épreuves de Bernoulli : c'est l'objet de la section suivante.`,
      },
      {
        title: "5. Schéma de Bernoulli et loi binomiale",
        body: r`**Définition (schéma de Bernoulli).** Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**, chacune avec la même probabilité de succès $p$. Le nombre $n$ est fixé à l'avance.

On note $S_i$ l'événement « la $i$-ième épreuve est un succès » ; par indépendance, pour toute suite de résultats fixée (succès ou échec à chaque épreuve), la probabilité est le produit des probabilités correspondantes.

**Définition (loi binomiale).** Dans un schéma de Bernoulli de paramètres $n$ et $p$, soit $X$ le nombre total de succès obtenus à l'issue des $n$ épreuves. On dit que $X$ suit la **loi binomiale** de paramètres $n$ et $p$, notée $\mathcal{B}(n\,;\,p)$. Alors $X$ prend les valeurs $0, 1, \ldots, n$ et, pour tout entier $k$ tel que $0 \le k \le n$ :
$$P(X = k) = \binom{n}{k}\,p^k (1-p)^{n-k}.$$

**Le coefficient binomial.** Pour $0 \le k \le n$, on note $\binom{n}{k}$ le nombre de sous-ensembles de $k$ éléments choisis dans un ensemble de $n$ éléments (nombre de « combinaisons de $k$ parmi $n$ »). On l'appelle aussi **coefficient binomial**. Il se calcule par
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!},$$
avec la convention $0! = 1$. En particulier :
$$\binom{n}{0} = 1, \qquad \binom{n}{n} = 1, \qquad \binom{n}{1} = n, \qquad \binom{n}{2} = \frac{n(n-1)}{2}, \qquad \binom{n}{k} = \binom{n}{n-k}.$$
La dernière égalité exprime la symétrie : choisir $k$ éléments parmi $n$ revient à choisir ceux qui ne sont pas retenus.

**Démonstration de la formule de la loi binomiale.** Développons l'expérience en un arbre à $n$ niveaux, chaque niveau correspondant à une épreuve avec les deux branches $S$ (poids $p$) et $\overline{S}$ (poids $1-p$), car les épreuves sont identiques et indépendantes.
1. Un chemin particulier comportant exactement $k$ succès et $n-k$ échecs, dans un ordre imposé, a pour probabilité le produit des poids de ses branches, soit $p^k(1-p)^{n-k}$.
2. Pour obtenir exactement $k$ succès, il faut choisir les $k$ positions des succès parmi les $n$ épreuves : il y a $\binom{n}{k}$ façons de le faire, ce qui donne $\binom{n}{k}$ chemins deux à deux incompatibles (ils diffèrent par la position d'au moins un succès).
3. Tous ces chemins ont la même probabilité $p^k(1-p)^{n-k}$. En additionnant, on obtient
$$P(X = k) = \binom{n}{k}\,p^k(1-p)^{n-k}.$$
Ces probabilités sont bien positives ou nulles, et leur somme vaut $1$ : c'est une conséquence de la formule du binôme,
$$\sum_{k=0}^{n} \binom{n}{k} p^k (1-p)^{n-k} = \bigl(p + (1-p)\bigr)^n = 1^n = 1.$$

**Exemple.** On lance $4$ fois une pièce truquée donnant Pile avec la probabilité $\frac13$ ; les lancers sont indépendants. Soit $X$ le nombre de Piles obtenus. Alors $X \sim \mathcal{B}\left(4\,;\,\frac13\right)$ et, pour $k = 0, 1, 2, 3, 4$ :
$$P(X = k) = \binom{4}{k} \left(\frac13\right)^k \left(\frac23\right)^{4-k}.$$
En particulier
$$P(X = 2) = \binom{4}{2}\left(\frac13\right)^2\left(\frac23\right)^2 = 6 \times \frac19 \times \frac49 = \frac{24}{81} = \frac{8}{27} \approx 0{,}296.$$
Toute la loi peut être résumée dans la liste :
- $P(X = 0) = \left(\frac23\right)^4 = \frac{16}{81}$ ;
- $P(X = 1) = 4 \times \frac13 \times \left(\frac23\right)^3 = \frac{32}{81}$ ;
- $P(X = 2) = \frac{24}{81} = \frac{8}{27}$ ;
- $P(X = 3) = 4 \times \left(\frac13\right)^3 \times \frac23 = \frac{8}{81}$ ;
- $P(X = 4) = \left(\frac13\right)^4 = \frac{1}{81}$.

On vérifie : $\frac{16 + 32 + 24 + 8 + 1}{81} = \frac{81}{81} = 1$.

**Remarque.** Les paramètres se notent souvent $\mathcal{B}(n\,;\,p)$ ou $\mathcal{B}(n,p)$. Le coefficient binomial $\binom{n}{k}$ se lit « $k$ parmi $n$ » ; il s'écrit avec une grande parenthèse, sans barre de fraction. Il ne faut pas le confondre avec $\frac{n}{k}$ ni avec $n^k$.`,
      },
      {
        title: "6. Espérance et variance de la loi binomiale",
        body: r`**Théorème.** Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors
$$E(X) = np, \qquad V(X) = np(1-p), \qquad \sigma(X) = \sqrt{np(1-p)}.$$
**Interprétation.** $E(X) = np$ s'explique bien : sur $n$ épreuves, chacune apporte en moyenne $p$ succès, donc $n$ épreuves apportent en moyenne $np$ succès. La variance $np(1-p)$ est la somme des $n$ variances $p(1-p)$ des épreuves individuelles : nous la retrouverons dans l'approfondissement, où l'on montre que les variances s'ajoutent pour des variables indépendantes.

**Démonstration de $E(X) = np$.** Par définition,
$$E(X) = \sum_{k=0}^{n} k\,P(X = k) = \sum_{k=0}^{n} k \binom{n}{k} p^k (1-p)^{n-k}.$$
Le terme $k = 0$ est nul. Pour $k \ge 1$, on utilise l'identité
$$k\binom{n}{k} = n\binom{n-1}{k-1},$$
qui se vérifie par le calcul :
$$k\binom{n}{k} = k \times \frac{n!}{k!(n-k)!} = \frac{n!}{(k-1)!(n-k)!} = n \times \frac{(n-1)!}{(k-1)!\bigl((n-1)-(k-1)\bigr)!} = n\binom{n-1}{k-1}.$$
En posant $j = k-1$, il vient
$$E(X) = \sum_{k=1}^{n} n\binom{n-1}{k-1} p^k (1-p)^{n-k} = np \sum_{j=0}^{n-1} \binom{n-1}{j} p^j (1-p)^{(n-1)-j}.$$
D'après la formule du binôme, la somme vaut $\bigl(p + (1-p)\bigr)^{n-1} = 1$. Donc $E(X) = np$.

**Démonstration de $V(X) = np(1-p)$.** On commence par calculer $E\bigl(X(X-1)\bigr)$ :
$$E\bigl(X(X-1)\bigr) = \sum_{k=0}^{n} k(k-1)\binom{n}{k} p^k (1-p)^{n-k}.$$
Les termes $k = 0$ et $k = 1$ sont nuls. Pour $k \ge 2$, l'identité
$$k(k-1)\binom{n}{k} = n(n-1)\binom{n-2}{k-2}$$
se vérifie de la même façon :
$$k(k-1)\binom{n}{k} = \frac{n!}{(k-2)!(n-k)!} = n(n-1)\frac{(n-2)!}{(k-2)!\bigl((n-2)-(k-2)\bigr)!} = n(n-1)\binom{n-2}{k-2}.$$
En posant $j = k-2$, on obtient
$$E\bigl(X(X-1)\bigr) = n(n-1)p^2 \sum_{j=0}^{n-2} \binom{n-2}{j} p^j (1-p)^{(n-2)-j} = n(n-1)p^2.$$
Or $k^2 = k(k-1) + k$ pour tout $k \in \{0, \ldots, n\}$ : en multipliant par $P(X=k)$ et en sommant sur $k$, la définition de l'espérance donne directement
$$E(X^2) = E\bigl(X(X-1)\bigr) + E(X) = n(n-1)p^2 + np.$$
La formule de König-Huygens donne alors
$$V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = n(n-1)p^2 + np - n^2p^2 = n^2p^2 - np^2 + np - n^2p^2 = np - np^2 = np(1-p).$$

**Exemple.** Si $X \sim \mathcal{B}(20\,;\,0{,}3)$, alors
$$E(X) = 20 \times 0{,}3 = 6, \qquad V(X) = 20 \times 0{,}3 \times 0{,}7 = 4{,}2, \qquad \sigma(X) = \sqrt{4{,}2} \approx 2{,}049.$$
En moyenne, $X$ vaut $6$, avec des écarts typiques de l'ordre de $2$ autour de $6$.

**Exemple (contrôle par la variance).** Si $X \sim \mathcal{B}(10\,;\,0{,}05)$, alors $E(X) = 0{,}5$ et $V(X) = 10 \times 0{,}05 \times 0{,}95 = 0{,}475$, donc $\sigma(X) = \sqrt{0{,}475} \approx 0{,}689$. L'écart type est du même ordre de grandeur que l'espérance : la loi est très dissymétrique, avec une forte probabilité de zéro succès.

**Cas particuliers.** Pour $n = 1$, la loi binomiale $\mathcal{B}(1\,;\,p)$ n'est autre que la loi de Bernoulli $\mathcal{B}(p)$ : on retrouve $E(X) = p$ et $V(X) = p(1-p)$. Si $p = 0$ ou $p = 1$, alors $V(X) = 0$ et la variable est constante ($X = 0$ ou $X = n$). Si $n = 0$, la variable est constante égale à $0$.

> **Remarque.** La formule $V(X) = np(1-p)$ montre que, à $n$ fixé, la variance est maximale pour $p = \frac12$, comme pour la loi de Bernoulli. À $p$ fixé, l'espérance et la variance croissent linéairement avec $n$.`,
      },
      {
        title: "7. Calculer des probabilités avec la loi binomiale",
        body: r`Dès que $X \sim \mathcal{B}(n\,;\,p)$, on dispose de la formule $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$ pour $k \in \{0, \ldots, n\}$, et $P(X = k) = 0$ pour $k < 0$ ou $k > n$. Les questions classiques se ramènent à quelques situations types.

**1) Probabilité d'une valeur isolée.** $P(X = k)$ se calcule directement. Ne pas oublier le coefficient binomial $\binom{n}{k}$ lorsque $0 < k < n$.

**2) Probabilité d'au plus $k$ succès.** « $X \le k$ » signifie que $X$ prend l'une des valeurs $0, 1, \ldots, k$, événements incompatibles, donc
$$P(X \le k) = \sum_{j=0}^{k} P(X = j).$$

**3) Probabilité d'au moins $k$ succès.** On passe par le contraire, « $X \le k-1$ » :
$$P(X \ge k) = 1 - P(X \le k-1).$$
En particulier, « au moins un succès » se calcule par
$$P(X \ge 1) = 1 - P(X = 0) = 1 - (1-p)^n.$$
C'est la formule la plus utilisée du chapitre : elle évite d'additionner $n$ termes.

**4) Probabilité d'un intervalle.** Pour $0 \le a \le b \le n$,
$$P(a \le X \le b) = P(X \le b) - P(X \le a-1).$$

**Exemple (contrôle qualité).** Une machine produit des pièces défectueuses avec la probabilité $p = 0{,}05$, indépendamment les unes des autres. On prélève $10$ pièces : soit $X$ le nombre de pièces défectueuses. Alors $X \sim \mathcal{B}(10\,;\,0{,}05)$. On a $E(X) = 0{,}5$, $V(X) = 0{,}475$ et $\sigma(X) \approx 0{,}689$. Calculons quelques probabilités :
- $P(X = 0) = 0{,}95^{10} \approx 0{,}5987$ ;
- $P(X = 1) = \binom{10}{1} \times 0{,}05 \times 0{,}95^9 = 0{,}5 \times 0{,}63025 \approx 0{,}3151$ ;
- $P(X = 2) = \binom{10}{2} \times 0{,}05^2 \times 0{,}95^8 = 45 \times 0{,}0025 \times 0{,}66342 \approx 0{,}0746$ ;
- $P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}95^{10} \approx 0{,}4013$ ;
- $P(X \ge 3) = 1 - P(X = 0) - P(X = 1) - P(X = 2) \approx 1 - 0{,}5987 - 0{,}3151 - 0{,}0746 = 0{,}0116$ (plus précisément $1 - P(X \le 2) \approx 1 - 0{,}98850 = 0{,}0115$).

Ainsi, dans environ $40\,\%$ des prélèvements de $10$ pièces, il y a au moins une pièce défectueuse, alors que la proportion de défauts n'est que de $5\,\%$. Ce résultat est souvent contre-intuitif : sur $10$ pièces, la probabilité d'au moins un défaut est bien plus grande que $10 \times 0{,}05 = 0{,}5$… et pourtant le calcul exact donne $0{,}4013$, et non $0{,}5$. La raison est que les événements « la pièce $i$ est défectueuse » se recoupent : additionner leurs probabilités compte plusieurs fois les cas de deux défauts ou plus.

**Exemple (retour aux fractions).** Si $X \sim \mathcal{B}\left(4\,;\,\frac13\right)$, les probabilités de la section 5 donnent
$$P(X \ge 2) = P(X = 2) + P(X = 3) + P(X = 4) = \frac{24}{81} + \frac{8}{81} + \frac{1}{81} = \frac{33}{81} = \frac{11}{27} \approx 0{,}407,$$
et, par le contraire, $P(X \le 1) = 1 - \frac{11}{27} = \frac{16}{27} \approx 0{,}593$.

> **Remarques de rédaction.** Justifier que $X \sim \mathcal{B}(n\,;\,p)$ avant tout calcul. Écrire la formule générale avec les paramètres, puis la valeur numérique. Garder les valeurs exactes (fractions, puissances) le plus longtemps possible et n'arrondir qu'à la fin, en indiquant la précision. Pour un événement « au moins un », écrire systématiquement $P(X \ge 1) = 1 - P(X = 0)$ plutôt que de sommer $n$ termes.`,
      },
      {
        title: "8. Choisir le bon modèle : reconnaître un schéma de Bernoulli",
        body: r`La difficulté principale des exercices n'est pas le calcul, mais la **modélisation** : savoir si la situation décrite relève d'une loi binomiale, et avec quels paramètres. Voici la liste de contrôle à rédiger avant tout calcul.

**Les quatre conditions d'un schéma de Bernoulli.**
1. **Répétition** : une même épreuve est répétée un nombre $n$ de fois **fixé à l'avance**.
2. **Deux issues** : chaque épreuve n'a que deux issues possibles, que l'on nomme succès et échec.
3. **Indépendance** : les résultats des épreuves sont indépendants les uns des autres.
4. **Stabilité** : la probabilité $p$ du succès est la même à chaque épreuve.

La variable $X$ doit alors compter le **nombre total de succès** parmi les $n$ épreuves. On écrit alors : « $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ ».

**Exemple (tirage avec remise).** Une urne contient $3$ boules rouges et $7$ boules blanches. On tire successivement $5$ boules **en remettant** la boule dans l'urne après chaque tirage. On dit que le tirage est **avec remise**. Soit $X$ le nombre de boules rouges obtenues. À chaque tirage, la probabilité d'obtenir une boule rouge vaut $p = \frac{3}{10} = 0{,}3$, et les tirages sont indépendants car l'urne est reconstituée à chaque fois. Les quatre conditions sont réunies : $X \sim \mathcal{B}(5\,;\,0{,}3)$, $E(X) = 5 \times 0{,}3 = 1{,}5$, $V(X) = 5 \times 0{,}3 \times 0{,}7 = 1{,}05$, et
$$P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}7^5 = 1 - 0{,}16807 = 0{,}83193 \approx 0{,}832.$$

**Contre-exemple (tirage sans remise).** Reprenons la même urne et tirons $3$ boules successivement **sans remise**. Notons $R_i$ l'événement « la $i$-ième boule est rouge ». Alors $P(R_1) = \frac{3}{10}$, mais sachant $R_1$, il ne reste que $2$ rouges sur $9$ boules : $P_{R_1}(R_2) = \frac29 \ne \frac{3}{10}$. Les tirages ne sont pas indépendants, la probabilité de succès change à chaque tirage : le nombre $X$ de boules rouges ne suit **pas** une loi binomiale. On peut le vérifier par le calcul : si $X$ suivait $\mathcal{B}(3\,;\,0{,}3)$, on aurait $P(X = 0) = 0{,}7^3 = 0{,}343$, alors que le calcul exact donne
$$P(X = 0) = \frac{\binom{7}{3}}{\binom{10}{3}} = \frac{35}{120} = \frac{7}{24} \approx 0{,}292.$$
Les deux nombres diffèrent. Remarque intéressante : ici $E(X) = 3 \times 0{,}3 = 0{,}9$ reste vrai (la linéarité de l'espérance ne demande pas l'indépendance), mais cela ne rend pas la loi binomiale valable pour autant. Seule la formule des probabilités est fausse, pas l'espérance.

**Autres pièges de modélisation.**
- Si le nombre d'épreuves n'est **pas fixé** (par exemple « on lance une pièce jusqu'à obtenir Pile pour la première fois »), il ne s'agit pas d'une loi binomiale : la variable compte des essais, pas des succès dans un nombre fixé d'épreuves.
- Si la probabilité de succès **varie** d'une épreuve à l'autre (par exemple un tireur dont la précision dépend de la distance), la loi binomiale de paramètre $p$ constant ne s'applique pas. On peut en revanche parfois utiliser un arbre pondéré.
- Si les épreuves ne sont **pas indépendantes** (sans remise, phénomènes contagieux, réponses coordonnées), la loi binomiale ne s'applique pas. Un calcul direct par arbre ou dénombrement reste possible.
- Si l'énoncé dit « on prélève $n$ pièces dans une production très importante, assimilée à un tirage avec remise », les quatre conditions sont considérées comme satisfaites par l'énoncé : on modélise par une loi binomiale. Sans cette précision, ne pas l'inventer.
- Enfin, ne jamais oublier de définir $X$ : « soit $X$ le nombre de succès parmi… ».

**Mémo de rédaction.** On écrit trois phrases : « On répète $n$ fois une épreuve à deux issues (succès : …, de probabilité $p$). Ces épreuves sont identiques et indépendantes. $X$ compte le nombre de succès, donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$. »`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Oublier de donner la loi sous forme de tableau.** « La loi de $X$ est… » doit être suivi des valeurs $x_i$ et des probabilités $p_i = P(X = x_i)$, pas seulement d'une formule d'espérance ou d'une description vague.
- **Écrire une loi dont les probabilités ne somment pas à $1$.** La somme des probabilités doit valoir exactement $1$ ; si ce n'est pas le cas, revoir le dénombrement ou l'énoncé.
- **Croire que l'espérance est une valeur forcément prise par $X$.** Pour l'urne, $E(X) = 0{,}8$ alors que $X$ ne vaut que $0$, $1$ ou $2$. L'espérance est une moyenne pondérée, pas nécessairement une issue.
- **Confondre $E(X^2)$ et $\bigl(E(X)\bigr)^2$.** Pour l'urne, $E(X^2) = 1$ et $\bigl(E(X)\bigr)^2 = 0{,}64$. La différence $E(X^2) - \bigl(E(X)\bigr)^2$ est précisément la variance.
- **Confondre variance et écart type.** L'écart type est la racine carrée de la variance ; il s'exprime dans l'unité de $X$, la variance dans l'unité au carré. Ne pas oublier la racine avant de comparer un écart type à une magnitude.
- **Écrire $V(aX+b) = aV(X)+b$ ou $V(aX+b) = a^2V(X)+b$.** La variance ne subit pas la translation : $V(aX+b) = a^2V(X)$. De même, $\sigma(aX+b) = |a|\sigma(X)$ (valeur absolue de $a$).
- **Trouver une variance négative et continuer.** Une variance est toujours positive ou nulle ; un résultat négatif signale une erreur de calcul (souvent un carré oublié ou une soustraction inversée).
- **Confondre loi de Bernoulli et loi binomiale.** $\mathcal{B}(p)$ est le nombre de succès dans **une seule** épreuve (valeurs $0$ ou $1$) ; $\mathcal{B}(n\,;\,p)$ est le nombre de succès dans **$n$** épreuves répétées. La première est le cas $n = 1$ de la seconde.
- **Appliquer la loi binomiale sans indépendance.** Des tirages sans remise, une probabilité de succès qui change, des épreuves liées par un phénomène contagieux : la loi binomiale ne s'applique pas. Vérifier les quatre conditions (répétition, deux issues, indépendance, $p$ constant) avant de commencer.
- **Oublier que $n$ doit être fixé à l'avance.** Une variable qui compte le nombre d'essais nécessaires pour obtenir le premier succès ne suit pas une loi binomiale.
- **Oublier le coefficient binomial $\binom{n}{k}$.** La probabilité d'un ordre précis est $p^k(1-p)^{n-k}$ ; pour exactement $k$ succès, il faut multiplier par le nombre d'ordres $\binom{n}{k}$.
- **Confondre $\binom{n}{k}$ avec $\frac{n}{k}$ ou $n^k$, ou se tromper dans la factorielle.** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$, avec $0! = 1$ ; par exemple $\binom{5}{2} = \frac{5 \times 4}{2} = 10$.
- **Calculer $P(X \ge 1)$ comme $np$ ou comme $P(X = 1)$.** L'événement « au moins un succès » regroupe $X = 1, 2, \ldots, n$ ; le calcul rapide est $P(X \ge 1) = 1 - (1-p)^n$.
- **Se tromper d'inégalité dans « au moins » et « au plus ».** « Au moins $k$ » signifie $X \ge k$ et se calcule par $1 - P(X \le k-1)$ ; « au plus $k$ » signifie $X \le k$ et se calcule par $P(X = 0) + \cdots + P(X = k)$.
- **Mal recopier les paramètres.** $X \sim \mathcal{B}(n\,;\,p)$ : $n$ est le nombre d'épreuves, $p$ la probabilité de succès à **une** épreuve. L'exposant est $k$ pour $p$ et $n-k$ pour $1-p$, jamais l'inverse.
- **Arrondir trop tôt ou sans le dire.** Garder les fractions et les puissances exactes jusqu'au bout, puis écrire par exemple « $P(X \ge 1) = 1 - 0{,}95^{10} \approx 0{,}401$ à $10^{-3}$ près ».

> **Réflexe.** Avant de rendre : la somme des probabilités de la loi vaut-elle $1$ ? La variance est-elle positive ou nulle ? L'écart type est-il dans la bonne unité ? Le nombre de succès maximal est-il bien $n$ ? Le modèle choisi vérifie-t-il les quatre conditions ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Première spécialité, mais ils sont accessibles avec les outils du chapitre et constituent le pain quotidien des DS des grands lycées et des oraux. Ils sont **hors programme strict** : à connaître pour viser l'excellence, à condition de savoir les redémontrer.

**A. Coefficients binomiaux : symétrie et triangle de Pascal.** On a déjà rencontré $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ pour $0 \le k \le n$, avec la convention $0! = 1$. En plus de la symétrie $\binom{n}{k} = \binom{n}{n-k}$, les coefficients binomiaux vérifient la **relation de Pascal** :
$$\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k} \qquad (1 \le k \le n).$$
**Démonstration combinatoire.** Choisir $k$ éléments parmi $n+1$ revient à choisir $k$ éléments parmi les $n+1$ premiers entiers notés $1, \ldots, n+1$. Deux cas incompatibles :
- l'élément $n+1$ est choisi : il reste à choisir $k-1$ éléments parmi les $n$ autres, soit $\binom{n}{k-1}$ façons ;
- l'élément $n+1$ n'est pas choisi : on choisit $k$ éléments parmi les $n$ autres, soit $\binom{n}{k}$ façons.
Au total, il y a $\binom{n}{k-1} + \binom{n}{k}$ sous-ensembles, d'où la relation. On peut aussi la vérifier par le calcul :
$$\binom{n}{k-1} + \binom{n}{k} = \frac{n!}{(k-1)!(n-k+1)!} + \frac{n!}{k!(n-k)!} = \frac{n!\,k + n!\,(n-k+1)}{k!(n-k+1)!} = \frac{n!\,(n+1)}{k!(n-k+1)!} = \binom{n+1}{k}.$$

En disposant les coefficients en lignes, $n$ de $0$ à l'infini, et en utilisant la relation de Pascal (chaque nombre est la somme des deux nombres situés juste au-dessus de lui), on obtient le **triangle de Pascal** :
- ligne $n = 0$ : $1$ ;
- ligne $n = 1$ : $1 \quad 1$ ;
- ligne $n = 2$ : $1 \quad 2 \quad 1$ ;
- ligne $n = 3$ : $1 \quad 3 \quad 3 \quad 1$ ;
- ligne $n = 4$ : $1 \quad 4 \quad 6 \quad 4 \quad 1$ ;
- ligne $n = 5$ : $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$ ;
- ligne $n = 6$ : $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$.

Chaque ligne commence et se termine par $1$ et est symétrique. On lit par exemple $\binom{6}{2} = 15$ et $\binom{6}{3} = 20$.

**Autres identités utiles.** Pour $n \ge 1$ :
$$\sum_{k=0}^{n} \binom{n}{k} = 2^n, \qquad \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0, \qquad k\binom{n}{k} = n\binom{n-1}{k-1} \quad (1 \le k \le n).$$
La première compte tous les sous-ensembles d'un ensemble à $n$ éléments (ou s'obtient par la formule du binôme ci-dessous avec $a = b = 1$) ; la deuxième avec $a = 1$, $b = -1$ ; la troisième a été démontrée dans la section 6.

**B. La formule du binôme de Newton.** Pour tous réels $a$, $b$ et tout entier $n \ge 1$ :
$$(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k = a^n + \binom{n}{1} a^{n-1} b + \cdots + \binom{n}{n-1} a b^{n-1} + b^n.$$
**Démonstration par récurrence sur $n$.** Pour $n = 1$, $(a+b)^1 = a + b = \binom11 a + \binom11 b$. Supposons la formule vraie au rang $n$. Alors
$$(a+b)^{n+1} = (a+b)(a+b)^n = a\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k + b\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k.$$
En réindexant la seconde somme par $j = k+1$, on obtient
$$(a+b)^{n+1} = \sum_{k=0}^{n}\binom{n}{k}a^{n+1-k}b^k + \sum_{j=1}^{n+1}\binom{n}{j-1}a^{n+1-j}b^j.$$
Le coefficient de $a^{n+1-k}b^k$ est donc $\binom{n}{k} + \binom{n}{k-1} = \binom{n+1}{k}$ pour $1 \le k \le n$, vaut $1 = \binom{n+1}{0}$ pour $k = 0$ et $1 = \binom{n+1}{n+1}$ pour $k = n+1$. La formule est donc vraie au rang $n+1$, ce qui achève la récurrence.

*Exemples.* $(x+1)^4 = x^4 + 4x^3 + 6x^2 + 4x + 1$ ; $(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ (remplacer $b$ par $-b$). En prenant $a = 1-p$ et $b = p$, on obtient
$$\sum_{k=0}^{n} \binom{n}{k}(1-p)^{n-k}p^k = \bigl((1-p)+p\bigr)^n = 1,$$
ce qui démontre que la loi binomiale est bien une loi de probabilité. En prenant $a = b = 1$, on retrouve $\sum_{k=0}^n \binom{n}{k} = 2^n$ ; avec $a = 1$, $b = -1$, on obtient pour $n \ge 1$ la somme alternée nulle.

**C. Linéarité de l'espérance.** Soit $X$ et $Y$ deux variables aléatoires définies sur le même univers fini. Alors
$$E(X+Y) = E(X) + E(Y).$$
Cette égalité est vraie **même si $X$ et $Y$ ne sont pas indépendantes**.
**Démonstration.** Notons $x_1, \ldots, x_m$ les valeurs de $X$, $y_1, \ldots, y_\ell$ celles de $Y$, et $p_{ij} = P(X = x_i \text{ et } Y = y_j)$ les probabilités jointes. Alors $P(X = x_i) = \sum_{j=1}^{\ell} p_{ij}$ et $P(Y = y_j) = \sum_{i=1}^{m} p_{ij}$. En regroupant les issues selon le couple de valeurs prises par $(X, Y)$ :
$$E(X+Y) = \sum_{i=1}^{m}\sum_{j=1}^{\ell} (x_i + y_j)p_{ij} = \sum_{i=1}^{m} x_i \sum_{j=1}^{\ell} p_{ij} + \sum_{j=1}^{\ell} y_j \sum_{i=1}^{m} p_{ij} = \sum_{i=1}^{m} x_i P(X = x_i) + \sum_{j=1}^{\ell} y_j P(Y = y_j) = E(X) + E(Y).$$
Par récurrence, la linéarité s'étend à une somme finie : $E(X_1 + \cdots + X_n) = E(X_1) + \cdots + E(X_n)$, et $E(cX) = cE(X)$ pour tout réel $c$. On en déduit $E(X - Y) = E(X) - E(Y)$ et $E\bigl(\sum_{i=1}^n a_i X_i\bigr) = \sum_{i=1}^n a_i E(X_i)$.

*Application à la loi binomiale.* Dans un schéma de Bernoulli, posons $X_i = 1$ si la $i$-ième épreuve est un succès, $X_i = 0$ sinon. Alors $X_i \sim \mathcal{B}(p)$, donc $E(X_i) = p$, et $X = X_1 + \cdots + X_n$. Par linéarité, sans aucun calcul de coefficient binomial :
$$E(X) = E(X_1) + \cdots + E(X_n) = p + \cdots + p = np.$$

**D. Variance d'une somme de variables indépendantes.** Deux variables $X$ et $Y$ sont **indépendantes** si, pour toutes valeurs $x_i$ de $X$ et $y_j$ de $Y$,
$$P(X = x_i \text{ et } Y = y_j) = P(X = x_i)\,P(Y = y_j).$$
Pour des variables indépendantes, $E(XY) = E(X)E(Y)$ : en effet, avec les notations précédentes,
$$E(XY) = \sum_{i,j} x_i y_j p_{ij} = \sum_{i,j} x_i y_j P(X = x_i)P(Y = y_j) = \left(\sum_i x_i P(X = x_i)\right)\left(\sum_j y_j P(Y = y_j)\right) = E(X)E(Y).$$
**Théorème.** Si $X$ et $Y$ sont indépendantes, alors $V(X+Y) = V(X) + V(Y)$.
**Démonstration.** En développant le carré et en utilisant la linéarité de l'espérance :
$$V(X+Y) = E\bigl((X+Y)^2\bigr) - \bigl(E(X+Y)\bigr)^2 = E(X^2) + 2E(XY) + E(Y^2) - \bigl(E(X) + E(Y)\bigr)^2.$$
Comme $E(XY) = E(X)E(Y)$ et $E(X+Y) = E(X) + E(Y)$, les termes croisés s'annulent :
$$V(X+Y) = \bigl(E(X^2) - E(X)^2\bigr) + \bigl(E(Y^2) - E(Y)^2\bigr) = V(X) + V(Y).$$
Par récurrence, si $X_1, \ldots, X_n$ sont mutuellement indépendantes, alors $V(X_1 + \cdots + X_n) = V(X_1) + \cdots + V(X_n)$.

*Application.* Pour $X = X_1 + \cdots + X_n$ avec $X_i \sim \mathcal{B}(p)$ indépendantes, on a $V(X_i) = p(1-p)$, donc
$$V(X) = n\,p(1-p).$$
On retrouve la variance de la loi binomiale sans aucun calcul de somme.

**Contre-exemple (sans indépendance, la variance ne s'ajoute pas).** Soit $X \sim \mathcal{B}\left(\frac12\right)$ et $Y = 1 - X$. Alors $V(X) = V(Y) = \frac14$, mais $X + Y = 1$ est constante, donc $V(X+Y) = 0 \ne \frac14 + \frac14 = \frac12$. L'indépendance est donc une hypothèse essentielle pour la variance, alors qu'elle n'est pas nécessaire pour la linéarité de l'espérance.

**E. Inégalité de Markov.** Soit $X$ une variable aléatoire prenant des valeurs **positives ou nulles**, d'espérance finie. Pour tout réel $a > 0$ :
$$P(X \ge a) \le \frac{E(X)}{a}.$$
**Démonstration.** En séparant les valeurs inférieures à $a$ et celles supérieures ou égales à $a$ :
$$E(X) = \sum_{x_i < a} x_i p_i + \sum_{x_i \ge a} x_i p_i \ge 0 + \sum_{x_i \ge a} a\,p_i = a\,P(X \ge a).$$
La première somme est positive ou nulle (tous les $x_i$ le sont) et, dans la seconde, $x_i \ge a$. En divisant par $a > 0$, on obtient l'inégalité. Sans hypothèse de positivité, l'inégalité est fausse : une variable prenant $1$ et $-100$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $-49{,}5$, et pourtant $P(X \ge 1) = \frac12$ n'est pas majoré par $-49{,}5$.

*Exemple.* Si $X \sim \mathcal{B}(100\,;\,0{,}5)$, alors $E(X) = 50$ et $P(X \ge 80) \le \frac{50}{80} = 0{,}625$. L'inégalité est vraie mais très grossière : la valeur exacte de $P(X \ge 80)$ est de l'ordre de $10^{-9}$. Markov est utile lorsque l'on ne connaît que l'espérance, ou pour démontrer des inégalités théoriques.

**F. Inégalité de Bienaymé-Tchebychev.** Pour toute variable aléatoire $X$ d'espérance et de variance finies, et pour tout réel $\delta > 0$ :
$$P\bigl(|X - E(X)| \ge \delta\bigr) \le \frac{V(X)}{\delta^2},$$
ou de façon équivalente :
$$P\bigl(|X - E(X)| < \delta\bigr) \ge 1 - \frac{V(X)}{\delta^2}.$$
**Démonstration.** Posons $Y = \bigl(X - E(X)\bigr)^2$. Alors $Y \ge 0$ et, par la formule de König-Huygens, $E(Y) = V(X)$. Appliquons l'inégalité de Markov à $Y$ avec $a = \delta^2 > 0$ :
$$P\bigl(|X - E(X)| \ge \delta\bigr) = P\bigl(Y \ge \delta^2\bigr) \le \frac{E(Y)}{\delta^2} = \frac{V(X)}{\delta^2}.$$
L'événement contraire de $|X - E(X)| \ge \delta$ est $|X - E(X)| < \delta$, d'où la seconde forme.

*Exemple.* Si $X \sim \mathcal{B}(100\,;\,0{,}5)$, alors $E(X) = 50$ et $V(X) = 25$. Avec $\delta = 10$ :
$$P\bigl(|X - 50| \ge 10\bigr) \le \frac{25}{100} = 0{,}25, \quad \text{donc} \quad P(41 \le X \le 59) = P\bigl(|X - 50| < 10\bigr) \ge 0{,}75.$$
Comme $X$ est entier, $|X - 50| < 10$ équivaut à $41 \le X \le 59$. Comme pour Markov, le majorant est très loin de la valeur exacte (ici $P(41 \le X \le 59) \approx 0{,}943$), mais il ne demande aucune connaissance de la loi et s'applique à toute variable.

**G. Ouverture : la loi faible des grands nombres.** Soit $X_n \sim \mathcal{B}(n\,;\,p)$ le nombre de succès dans $n$ épreuves de Bernoulli indépendantes de paramètre $p$, et soit $F_n = \frac{X_n}{n}$ la fréquence des succès. Alors $E(F_n) = \frac{E(X_n)}{n} = p$ et, par $V(aX) = a^2V(X)$ avec $a = \frac1n$,
$$V(F_n) = \frac{1}{n^2} V(X_n) = \frac{np(1-p)}{n^2} = \frac{p(1-p)}{n}.$$
L'inégalité de Bienaymé-Tchebychev appliquée à $F_n$ avec $\delta = \varepsilon > 0$ donne
$$P\bigl(|F_n - p| \ge \varepsilon\bigr) \le \frac{p(1-p)}{n\,\varepsilon^2}.$$
Pour $\varepsilon > 0$ fixé, le membre de droite tend vers $0$ lorsque $n$ tend vers l'infini : la fréquence des succès se concentre autour de $p$. C'est la **loi faible des grands nombres** pour le schéma de Bernoulli, qui donne un sens mathématique rigoureux à l'idée empirique de « stabilisation des fréquences ». L'observation de cette convergence justifie a posteriori l'interprétation de l'espérance comme moyenne à long terme.

> **Conseil niveau LLG.** Sachez refaire sans notes : la démonstration de la formule du binôme, l'identité $k\binom{n}{k} = n\binom{n-1}{k-1}$, la linéarité de l'espérance, $V(X+Y) = V(X)+V(Y)$ pour des variables indépendantes, et la démonstration de Markov puis de Tchebychev. Ce sont des questions d'oral classiques et des questions « en déduire » fréquentes dans les DS.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Variable aléatoire et loi.**
- $X$ prend les valeurs $x_1, \ldots, x_m$ avec les probabilités $p_i = P(X = x_i)$.
- $0 \le p_i \le 1$ et $\sum_{i=1}^{m} p_i = 1$.
- « Donner la loi de $X$ » = donner le tableau des valeurs $x_i$ et des probabilités $p_i$.

**Espérance.**
- $E(X) = \sum_{i=1}^{m} x_i p_i$.
- $E(c) = c$ pour une constante $c$ ; $E(aX + b) = aE(X) + b$.
- $E(X + b) = E(X) + b$ ; $E(aX) = aE(X)$ ; $E(-X) = -E(X)$.
- Jeu équitable : $E(\text{gain net}) = 0$.

**Variance et écart type.**
- $V(X) = \sum_{i=1}^{m} \bigl(x_i - E(X)\bigr)^2 p_i \ge 0$ ; $\sigma(X) = \sqrt{V(X)}$.
- Formule de König-Huygens : $V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = \sum x_i^2 p_i - \left(\sum x_i p_i\right)^2$.
- $V(aX + b) = a^2 V(X)$ ; $\sigma(aX + b) = |a|\,\sigma(X)$.
- $V(X + b) = V(X)$ ; $V(-X) = V(X)$ ; $V(X) = 0 \iff X$ est constante.
- En général $E(X^2) \ne \bigl(E(X)\bigr)^2$.

**Loi de Bernoulli $\mathcal{B}(p)$.**
- $X$ vaut $1$ (succès) avec la probabilité $p$, $0$ (échec) avec la probabilité $1-p$.
- $E(X) = p$ ; $V(X) = p(1-p)$ ; $\sigma(X) = \sqrt{p(1-p)}$.
- Pour un événement $A$, l'indicatrice $I_A$ vérifie $E(I_A) = P(A)$.

**Loi binomiale $\mathcal{B}(n\,;\,p)$.**
- Conditions : $n$ épreuves de Bernoulli identiques et indépendantes, de paramètre $p$ ; $X$ = nombre de succès.
- $X$ prend les valeurs $0, 1, \ldots, n$ et $P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$.
- $E(X) = np$ ; $V(X) = np(1-p)$ ; $\sigma(X) = \sqrt{np(1-p)}$.
- $P(X \ge 1) = 1 - (1-p)^n$ ; $P(X \ge k) = 1 - \sum_{j=0}^{k-1} P(X = j)$ ; $P(X \le k) = \sum_{j=0}^{k} P(X = j)$.
- Si $n = 1$ : $\mathcal{B}(1\,;\,p) = \mathcal{B}(p)$.

**Coefficients binomiaux et binôme (approfondissement).**
- $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ ; $\binom{n}{0} = \binom{n}{n} = 1$ ; $\binom{n}{k} = \binom{n}{n-k}$.
- Pascal : $\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k}$ ; $\binom{n}{1} = n$ ; $\binom{n}{2} = \frac{n(n-1)}{2}$.
- $k\binom{n}{k} = n\binom{n-1}{k-1}$ ; $\sum_{k=0}^{n} \binom{n}{k} = 2^n$ ; $\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ pour $n \ge 1$.
- Formule du binôme : $(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$.
- Application : $\sum_{k=0}^{n} \binom{n}{k} p^k (1-p)^{n-k} = 1$.

**Espérance, variance, inégalités (approfondissement).**
- Linéarité : $E(X + Y) = E(X) + E(Y)$ (toujours vraie) ; $E(cX) = cE(X)$.
- Si $X$ et $Y$ indépendantes : $E(XY) = E(X)E(Y)$ et $V(X + Y) = V(X) + V(Y)$.
- Loi faible des grands nombres : pour $X_n \sim \mathcal{B}(n\,;\,p)$, $P\left(\left|\frac{X_n}{n} - p\right| \ge \varepsilon\right) \le \frac{p(1-p)}{n\varepsilon^2}$.
- Markov : si $X \ge 0$ et $a > 0$, $P(X \ge a) \le \frac{E(X)}{a}$.
- Bienaymé-Tchebychev : si $\delta > 0$, $P\bigl(|X - E(X)| \ge \delta\bigr) \le \frac{V(X)}{\delta^2}$, donc $P\bigl(|X - E(X)| < \delta\bigr) \ge 1 - \frac{V(X)}{\delta^2}$.`,
      },
      // @@SUITE2@@
    ],
    methods: [
      {
        title: "Déterminer la loi de probabilité d'une variable aléatoire",
        body: r`1. Identifier précisément l'expérience et définir $X$ par une phrase (« soit $X$ le … »).
2. Lister toutes les valeurs possibles $x_1, \ldots, x_m$ que $X$ peut prendre : ni oubli, ni valeur impossible.
3. Pour chaque valeur $x_i$, décrire l'événement $(X = x_i)$ et calculer sa probabilité $P(X = x_i)$ (équiprobabilité, arbre, dénombrement, tableau).
4. Présenter la loi sous forme de tableau (valeurs en haut, probabilités en bas) ou de liste.
5. Vérifier que toutes les probabilités sont entre $0$ et $1$ et que leur somme vaut exactement $1$.

**Exemple.** On lance un dé équilibré. Le joueur gagne $2$ € si le dé donne $6$, gagne $1$ € s'il donne $5$, et perd $1$ € sinon. Soit $G$ le gain algébrique. Les valeurs possibles sont $-1$, $1$ et $2$. Les événements sont disjoints et recouvrent toutes les issues :
$$P(G = 2) = P(\{6\}) = \frac16, \qquad P(G = 1) = P(\{5\}) = \frac16, \qquad P(G = -1) = P(\{1\,;\,2\,;\,3\,;\,4\}) = \frac46 = \frac23.$$
La loi de $G$ est donc : $-1$ avec la probabilité $\frac23$ ; $1$ avec la probabilité $\frac16$ ; $2$ avec la probabilité $\frac16$. Contrôle : $\frac23 + \frac16 + \frac16 = \frac46 + \frac16 + \frac16 = 1$.`,
      },
      {
        title: "Calculer l'espérance, la variance et l'écart type",
        body: r`1. Écrire la loi de $X$ sous forme de tableau et vérifier que $\sum p_i = 1$.
2. Calculer $E(X) = \sum x_i p_i$.
3. Calculer $E(X^2) = \sum x_i^2 p_i$ (en élevant chaque valeur au carré, sans oublier les valeurs négatives).
4. Appliquer la formule de König-Huygens : $V(X) = E(X^2) - \bigl(E(X)\bigr)^2$.
5. Prendre la racine carrée : $\sigma(X) = \sqrt{V(X)}$, et conclure avec les unités.

**Exemple.** $X$ prend les valeurs $0$, $1$, $2$, $3$ avec les probabilités respectives $0{,}1$, $0{,}3$, $0{,}4$, $0{,}2$. On vérifie $0{,}1 + 0{,}3 + 0{,}4 + 0{,}2 = 1$. Alors
$$E(X) = 0 \times 0{,}1 + 1 \times 0{,}3 + 2 \times 0{,}4 + 3 \times 0{,}2 = 0{,}3 + 0{,}8 + 0{,}6 = 1{,}7,$$
$$E(X^2) = 0^2 \times 0{,}1 + 1^2 \times 0{,}3 + 2^2 \times 0{,}4 + 3^2 \times 0{,}2 = 0{,}3 + 1{,}6 + 1{,}8 = 3{,}7.$$
Donc $V(X) = 3{,}7 - 1{,}7^2 = 3{,}7 - 2{,}89 = 0{,}81$ et $\sigma(X) = \sqrt{0{,}81} = 0{,}9$. La variance est bien positive et l'écart type vaut $0{,}9$, dans la même unité que $X$.`,
      },
      {
        title: "Reconnaître un schéma de Bernoulli et justifier une loi binomiale",
        body: r`1. Vérifier et écrire les quatre conditions : répétition $n$ fois d'une même épreuve ; deux issues seulement (succès / échec) ; épreuves indépendantes ; probabilité de succès $p$ constante.
2. Nommer $X$ comme le nombre total de succès.
3. Écrire la phrase de justification : « Donc $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ ».
4. Calculer $E(X) = np$, $V(X) = np(1-p)$ et, si on le demande, les probabilités par la formule.
5. Pour « au moins un succès », utiliser $P(X \ge 1) = 1 - (1-p)^n$.

**Exemple.** Un QCM comporte $8$ questions, chacune avec $5$ réponses possibles dont une seule correcte. Un élève répond au hasard, indépendamment d'une question à l'autre. Soit $X$ le nombre de bonnes réponses. Pour chaque question, il y a deux issues : bonne réponse (succès) avec la probabilité $p = \frac15 = 0{,}2$, mauvaise réponse avec la probabilité $0{,}8$. Les $8$ questions sont traitées de façon identique et indépendante, et $X$ compte les succès : donc $X \sim \mathcal{B}(8\,;\,0{,}2)$. Alors
$$E(X) = 8 \times 0{,}2 = 1{,}6, \qquad V(X) = 8 \times 0{,}2 \times 0{,}8 = 1{,}28,$$
et la probabilité d'avoir au moins une bonne réponse vaut
$$P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}8^8 \approx 0{,}832.$$
Remarque : $8 \times 0{,}2 = 1{,}6$ est une espérance, pas une probabilité ; le nombre de bonnes réponses reste un entier compris entre $0$ et $8$.`,
      },
      {
        title: "Calculer des probabilités avec la loi binomiale",
        body: r`1. Identifier $n$ et $p$ et écrire $X \sim \mathcal{B}(n\,;\,p)$.
2. Traduire la question en langage mathématique : « exactement $k$ » est $X = k$ ; « au plus $k$ » est $X \le k$ ; « au moins $k$ » est $X \ge k$.
3. Pour $P(X = k)$, appliquer $\binom{n}{k} p^k (1-p)^{n-k}$ ; pour $P(X \ge 1)$, utiliser $1 - (1-p)^n$.
4. Pour $P(X \ge k)$ avec $k \ge 2$, passer par le contraire : $1 - P(X \le k-1)$.
5. Donner la valeur exacte puis l'arrondi demandé, et vérifier que le résultat est entre $0$ et $1$.

**Exemple.** $X \sim \mathcal{B}\left(6\,;\,\frac14\right)$. Alors
$$P(X = 2) = \binom{6}{2}\left(\frac14\right)^2\left(\frac34\right)^4 = 15 \times \frac{1}{16} \times \frac{81}{256} = \frac{1215}{4096} \approx 0{,}297.$$
Pour $P(X \le 1)$ :
$$P(X = 0) = \left(\frac34\right)^6 = \frac{729}{4096}, \qquad P(X = 1) = 6 \times \frac14 \times \left(\frac34\right)^5 = \frac{1458}{4096},$$
donc $P(X \le 1) = \frac{729 + 1458}{4096} = \frac{2187}{4096} \approx 0{,}534$, et $P(X \ge 2) = 1 - \frac{2187}{4096} = \frac{1909}{4096} \approx 0{,}466$. Enfin $P(X \ge 1) = 1 - \left(\frac34\right)^6 = \frac{3367}{4096} \approx 0{,}822$.`,
      },
      {
        title: "Utiliser les propriétés de l'espérance et de la variance",
        body: r`1. Repérer si la variable étudiée s'écrit comme une transformation affine $aX + b$ d'une variable $X$ dont on connaît $E(X)$ et $V(X)$, ou comme un gain net (recettes moins mise).
2. Pour l'espérance : $E(aX + b) = aE(X) + b$ ; pour un gain net $G = R - c$ (où $c$ est la mise), $E(G) = E(R) - c$.
3. Pour la variance : $V(aX + b) = a^2 V(X)$ ; ajouter ou retrancher une constante ne change pas la variance.
4. Pour l'écart type : $\sigma(aX + b) = |a|\,\sigma(X)$.
5. Interpréter : espérance positive, nulle ou négative pour un jeu ; écart type plus ou moins grand pour le risque.

**Exemple.** Un joueur paie $2$ € pour participer à un jeu. Il reçoit $6$ € avec la probabilité $0{,}2$, $2$ € avec la probabilité $0{,}3$, et rien avec la probabilité $0{,}5$. Son gain net est donc $G = 4$ avec la probabilité $0{,}2$, $G = 0$ avec la probabilité $0{,}3$, $G = -2$ avec la probabilité $0{,}5$. Directement :
$$E(G) = 4 \times 0{,}2 + 0 \times 0{,}3 + (-2) \times 0{,}5 = 0{,}8 - 1 = -0{,}2,$$
$$E(G^2) = 16 \times 0{,}2 + 0 \times 0{,}3 + 4 \times 0{,}5 = 3{,}2 + 2 = 5{,}2, \qquad V(G) = 5{,}2 - (-0{,}2)^2 = 5{,}16.$$
L'écart type vaut $\sigma(G) = \sqrt{5{,}16} \approx 2{,}272$. Le jeu est défavorable au joueur (espérance négative) et les gains s'écartent en moyenne de $2{,}27$ € environ autour de la moyenne. On peut aussi écrire $G = R - 2$ où $R$ est la recette : $E(G) = E(R) - 2$ et $V(G) = V(R)$, ce qui évite de refaire les calculs si l'on a déjà étudié $R$.`,
      },
      {
        title: "Utiliser les coefficients binomiaux et la formule du binôme",
        body: r`1. Pour calculer $\binom{n}{k}$, utiliser le triangle de Pascal ou la formule $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ ; penser à la symétrie $\binom{n}{k} = \binom{n}{n-k}$.
2. Pour développer $(a+b)^n$, écrire la formule du binôme $(a+b)^n = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k$, en commençant par les termes $a^n$ et $b^n$.
3. Attention au signe si l'on a $(a-b)^n$ : remplacer $b$ par $-b$, ce qui donne $(-1)^k b^k$.
4. Pour obtenir un coefficient isolé, repérer la valeur de $k$ correspondante : le terme d'indice $k$ est $\binom{n}{k}a^{n-k}b^k$.
5. Contrôle : la somme des coefficients vaut $2^n$ (poser $a=b=1$) ; pour une somme alternate, poser $b=-1$.

**Exemple.** Développer $(2x - 1)^4$. On pose $a = 2x$ et $b = -1$ :
$$(2x-1)^4 = (2x)^4 + 4(2x)^3(-1) + 6(2x)^2(-1)^2 + 4(2x)(-1)^3 + (-1)^4 = 16x^4 - 32x^3 + 24x^2 - 8x + 1.$$
Le coefficient de $x^2$ est $24$, qui est bien $\binom42 \times 2^2 \times (-1)^2 = 6 \times 4 = 24$. Contrôle par la somme des coefficients : $16 - 32 + 24 - 8 + 1 = 1 = (2 \times 1 - 1)^4$. Par ailleurs, $\binom{6}{3} = 20$ (ligne $n = 6$ du triangle de Pascal) et $\sum_{k=0}^{10}\binom{10}{k} = 2^{10} = 1024$.`,
      },
      {
        title: "Encadrer une probabilité par Markov ou Bienaymé-Tchebychev",
        body: r`1. Identifier la variable $X$ et les données disponibles : son espérance $E(X)$, éventuellement sa variance $V(X)$.
2. Pour l'inégalité de Markov, vérifier que $X$ prend des valeurs positives ou nulles, puis appliquer $P(X \ge a) \le \frac{E(X)}{a}$ avec le $a$ de l'énoncé.
3. Pour l'inégalité de Bienaymé-Tchebychev, écrire l'écart $\delta$ par rapport à l'espérance et appliquer $P\bigl(|X - E(X)| \ge \delta\bigr) \le \frac{V(X)}{\delta^2}$.
4. Si l'on cherche une minoration d'une probabilité, passer à l'événement contraire : $P\bigl(|X - E(X)| < \delta\bigr) \ge 1 - \frac{V(X)}{\delta^2}$.
5. Traduire l'événement en intervalle de valeurs de $X$, arrondir si besoin, et rappeler que l'inégalité est un majorant ou un minorant, pas une valeur exacte.

**Exemple.** Soit $X$ une variable aléatoire à valeurs positives ou nulles d'espérance $E(X) = 6$. Alors, par Markov, $P(X \ge 20) \le \frac{6}{20} = 0{,}3$.
Soit maintenant $Y$ une variable telle que $E(Y) = 50$ et $V(Y) = 16$. Pour $\delta = 12$,
$$P\bigl(|Y - 50| \ge 12\bigr) \le \frac{16}{12^2} = \frac{16}{144} = \frac19 \approx 0{,}111,$$
donc $P\bigl(|Y - 50| < 12\bigr) \ge 1 - \frac19 = \frac89 \approx 0{,}889$. Si $Y$ est à valeurs entières, l'événement $|Y - 50| < 12$ est exactement $38 < Y < 62$, c'est-à-dire $39 \le Y \le 61$. On conclut : $P(39 \le Y \le 61) \ge \frac89$.`,
      },
    ],
  },
};


