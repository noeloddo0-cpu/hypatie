import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Seconde, chapitre « Logique, ensembles et raisonnement ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde1: Record<string, CoursePack> = {
  "2nde-logique": {
    objectives: [
      "Utiliser le vocabulaire des ensembles ($\\in$, $\\subset$, $\\cup$, $\\cap$, complémentaire) et les intervalles de $\\mathbb{R}$",
      "Lire et écrire une proposition avec les quantificateurs $\\forall$ et $\\exists$, puis la nier sans erreur",
      "Distinguer implication, contraposée, réciproque et équivalence, et savoir laquelle sert dans une démonstration",
      "Prouver une implication par voie directe, par contraposée ou par l'absurde",
      "Raisonner par disjonction de cas et réfuter un énoncé universel par un contre-exemple",
      "Démontrer une égalité d'ensembles par double inclusion",
      "Rédiger une démonstration complète, dans l'ordre : hypothèses, calculs, conclusion",
    ],
    sections: [
      {
        title: "Introduction : pourquoi la logique compte dès la Seconde",
        body: r`En Seconde, on ne fait pas « un chapitre de logique » comme on fait un chapitre de calcul : on apprend le **langage commun** de toutes les mathématiques du lycée. Chaque propriété du programme — une fonction croissante, un trinôme qui garde un signe constant, deux droites parallèles, un algorithme qui termine — s'énonce avec les mots et les symboles de ce chapitre.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent très tôt cette rigueur : un DS de Seconde y contient presque toujours une question « Montrer que… », « Démontrer que pour tout… », « En déduire… ». La différence entre un 14 et un 19 ne tient souvent pas au calcul, mais à la précision de la rédaction : quantificateurs écrits, hypothèses citées, conclusion explicite.

**Prérequis de collège** : calcul avec les entiers, les rationnels, les nombres négatifs ; résolution d'équations et d'inéquations du premier degré ; notion d'intervalle.

**Ce que tu dois savoir faire à la fin du chapitre** : traduire un énoncé en symboles, reconnaître sa forme logique (implication, équivalence, énoncé quantifié), choisir la bonne méthode de démonstration et rédiger sans raccourci.`,
      },
      {
        title: "1. Ensembles, appartenance et inclusion",
        body: r`Un **ensemble** $E$ est une collection d'objets appelés ses **éléments**. On écrit $x \in E$ (« $x$ appartient à $E$ ») et $x \notin E$ (« $x$ n'appartient pas à $E$ »). Deux ensembles sont **égaux** lorsqu'ils ont exactement les mêmes éléments : $A = B$ signifie que tout élément de $A$ est dans $B$ et réciproquement.

- L'ensemble sans élément est l'**ensemble vide**, noté $\varnothing$.
- Un ensemble peut être décrit en extension, $E = \{0\,;\,2\,;\,4\,;\,6\}$, ou en compréhension, $E = \{2k \mid k \in \mathbb{N}\}$.
- Pour un ensemble fini $E$ à $n$ éléments, le nombre de parties de $E$ est $2^n$ (chaque élément est choisi ou ne l'est pas).

**Ensembles de nombres.** On emboîte les ensembles usuels :
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}.$$
Ici $\mathbb{N}$ désigne les entiers naturels, $\mathbb{Z}$ les entiers relatifs, $\mathbb{D}$ les nombres décimaux, $\mathbb{Q}$ les rationnels et $\mathbb{R}$ les réels. En particulier $\frac12 \in \mathbb{D}$ et $\frac13 \in \mathbb{Q}$ mais $\frac13 \notin \mathbb{D}$ ; en revanche $\sqrt2 \in \mathbb{R}$ et $\sqrt2 \notin \mathbb{Q}$.

**Inclusion.** Dire que $A$ est inclus dans $B$ ($A \subset B$) signifie :
$$\forall x,\quad x \in A \Rightarrow x \in B.$$
Attention au sens : $\varnothing \subset E$ pour tout ensemble $E$, et $A \subset A$. L'égalité $A = B$ équivaut à **la double inclusion** $A \subset B$ et $B \subset A$ : c'est la méthode de référence pour démontrer que deux ensembles sont égaux.

**Intervalles de $\mathbb{R}$.** Si $a < b$ :
- $[a\,;\,b] = \{x \in \mathbb{R} \mid a \le x \le b\}$ et $]a\,;\,b[ = \{x \in \mathbb{R} \mid a < x < b\}$ ;
- $[a\,;\,+\infty[ = \{x \in \mathbb{R} \mid x \ge a\}$.

**Produit cartésien.** $A \times B = \{(a\,;\,b) \mid a \in A,\ b \in B\}$. Le plan est $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ : un point est un couple de réels, ce qui compte pour la géométrie repérée.

> **À retenir.** $x \in A$ est une propriété de l'objet $x$ ; $A \subset B$ est une relation entre deux ensembles. Ne jamais écrire $x \subset B$ ni $A \in B$ pour une inclusion.`,
      },
      {
        title: "2. Opérations sur les ensembles et lois de De Morgan",
        body: r`Soit $A$ et $B$ deux parties d'un ensemble de référence $E$. On définit :

- la **réunion** $A \cup B = \{x \in E \mid x \in A \text{ ou } x \in B\}$ ;
- l'**intersection** $A \cap B = \{x \in E \mid x \in A \text{ et } x \in B\}$ ;
- le **complémentaire** $\overline{A} = \{x \in E \mid x \notin A\}$ ;
- la **différence** $A \setminus B = \{x \in E \mid x \in A \text{ et } x \notin B\} = A \cap \overline{B}$.

**Lien avec l'inclusion.** $A \subset B \iff A \cup B = B \iff A \cap B = A \iff \overline{B} \subset \overline{A}$. Ces équivalences se démontrent par double inclusion ou par propriétés logiques.

**Lois de De Morgan.** Pour toutes parties $A$ et $B$ de $E$ :
$$\overline{A \cap B} = \overline{A} \cup \overline{B}, \qquad \overline{A \cup B} = \overline{A} \cap \overline{B}.$$
**Démonstration de la première.** Montrons la double inclusion.
- Si $x \in \overline{A \cap B}$, alors $x \notin A \cap B$, donc $x \notin A$ ou $x \notin B$ : c'est la négation de « $x \in A$ et $x \in B$ ». Ainsi $x \in \overline{A} \cup \overline{B}$.
- Réciproquement, si $x \in \overline{A} \cup \overline{B}$, alors $x \notin A$ ou $x \notin B$, donc $A \cap B$ ne peut contenir $x$ : $x \in \overline{A \cap B}$.
D'où l'égalité.

**Distributivité (admise, à savoir utiliser).**
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$

**Exemple.** Si $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, $A = \{1\,;\,2\,;\,3\}$ et $B = \{2\,;\,3\,;\,4\}$, alors $A \cap B = \{2\,;\,3\}$, $A \cup B = \{1\,;\,2\,;\,3\,;\,4\}$ et $\overline{A} = \{4\,;\,5\}$.

> **Méthode des ensembles.** Pour traduire une condition logique sur les ensembles, remplace « et » par $\cap$, « ou » par $\cup$ et « non » par le complémentaire. La négation d'une intersection devient une réunion : c'est exactement De Morgan.`,
      },
      {
        title: "3. Propositions, connecteurs, quantificateurs et négation",
        body: r`Une **proposition** est un énoncé qui est soit vrai, soit faux (pas les deux). Par exemple « $5$ est premier » est vraie, « $7$ est pair » est fausse. Une phrase comme « $x > 2$ » n'est pas une proposition tant que $x$ n'est pas fixé : on l'appelle une **propriété** ou un **prédicat** $P(x)$.

**Connecteurs logiques.** Si $P$ et $Q$ sont deux propositions :
- la **négation** $\overline{P}$ (ou $\neg P$) est vraie si et seulement si $P$ est fausse ;
- la **conjonction** $P \text{ et } Q$ est vraie si et seulement si les deux sont vraies ;
- la **disjonction** $P \text{ ou } Q$ est vraie si et seulement si l'une au moins est vraie (le « ou » mathématique est **inclusif** : les deux peuvent être vraies) ;
- l'**implication** $P \Rightarrow Q$ est fausse dans un seul cas : $P$ vraie et $Q$ fausse ;
- l'**équivalence** $P \iff Q$ est vraie si et seulement si $P$ et $Q$ ont la même valeur de vérité.

**Quantificateurs.** Soit $P(x)$ une propriété d'un élément $x \in E$.
- $\forall x \in E,\ P(x)$ signifie « pour tout $x \in E$, $P(x)$ est vraie ».
- $\exists x \in E,\ P(x)$ signifie « il existe au moins un $x \in E$ tel que $P(x)$ est vraie ».
- $\exists!\, x \in E,\ P(x)$ signifie « il existe un unique $x \in E$ tel que $P(x)$ est vraie ».

**Règles de négation.** Ce sont les règles les plus utiles du chapitre :
$$\overline{\forall x \in E,\ P(x)} \iff \exists x \in E,\ \overline{P(x)}, \qquad \overline{\exists x \in E,\ P(x)} \iff \forall x \in E,\ \overline{P(x)}.$$
Autrement dit, nier échange $\forall$ et $\exists$, puis on nie la propriété $P(x)$.

**Exemple.** La négation de « pour tout réel $x$, $x^2 \ge 1$ » est « il existe un réel $x$ tel que $x^2 < 1$ ». Cette négation est vraie (prendre $x = 0$), donc l'énoncé de départ est faux.

**Négation des connecteurs et des inégalités.** On utilise les lois de De Morgan au niveau des propositions :
$$\overline{P \text{ et } Q} \iff (\overline{P}) \text{ ou } (\overline{Q}), \qquad \overline{P \text{ ou } Q} \iff (\overline{P}) \text{ et } (\overline{Q}).$$
De plus, pour des réels : la négation de $x \le a$ est $x > a$ ; celle de $a < x < b$ est « $x \le a$ ou $x \ge b$ » ; celle de $x = y$ est $x \ne y$. Attention : la négation d'un intervalle n'est pas un intervalle en général, c'est une réunion de deux intervalles.

> **Piège classique.** « Tous les élèves ont réussi » se nie en « au moins un élève n'a pas réussi », et non en « aucun élève n'a réussi ». De même, $\overline{\forall x,\ P(x)}$ n'est pas $\forall x,\ \overline{P(x)}$.`,
      },
      {
        title: "4. Implication, contraposée, réciproque et équivalence",
        body: r`Soit $P$ et $Q$ deux propositions. L'**implication** $P \Rightarrow Q$ se lit « si $P$, alors $Q$ » ; $P$ est l'**hypothèse**, $Q$ la **conclusion**. Elle est fausse uniquement lorsque $P$ est vraie et $Q$ fausse.

**Vocabulaire utile.** Dans $P \Rightarrow Q$ :
- $Q$ est une **condition nécessaire** pour $P$ (sans $Q$, pas de $P$) ;
- $P$ est une **condition suffisante** pour $Q$ (il suffit d'avoir $P$ pour avoir $Q$).

**Contraposée.** La **contraposée** de $P \Rightarrow Q$ est $\overline{Q} \Rightarrow \overline{P}$. Elle a exactement la même valeur de vérité que l'implication :
$$(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P}).$$
**Réciproque.** La **réciproque** de $P \Rightarrow Q$ est $Q \Rightarrow P$. Elle n'a aucune raison d'être vraie, même quand l'implication de départ est vraie.

**Équivalence.** $P \iff Q$ signifie que $P \Rightarrow Q$ et $Q \Rightarrow P$. Pour démontrer une équivalence, on démontre donc **les deux implications** (souvent séparément, parfois par une suite d'équivalences justifiées).

**Exemples.**
- « $ABCD$ est un carré » $\Rightarrow$ « $ABCD$ est un rectangle » : vrai. La réciproque est fausse (un rectangle non carré). La contraposée « $ABCD$ n'est pas un rectangle » $\Rightarrow$ « $ABCD$ n'est pas un carré » est vraie.
- « $x^2 = 4$ » $\iff$ « $x = 2$ ou $x = -2$ » : c'est une équivalence, car on justifie les deux sens.
- « $x \ge 2$ » $\Rightarrow$ « $x^2 \ge 4$ » : vrai, car la fonction carré est croissante sur $[0\,;\,+\infty[$. La réciproque est fausse : $x = -3$ vérifie $x^2 \ge 4$ mais pas $x \ge 2$.

> **À retenir.** Pour prouver $P \Rightarrow Q$, on peut prouver la contraposée $\overline{Q} \Rightarrow \overline{P}$. Pour réfuter $P \Rightarrow Q$, il faut exhiber un exemple où $P$ est vraie **et** $Q$ est fausse.`,
      },
      {
        title: "5. Les méthodes de démonstration",
        body: r`**1) Démonstration directe.** On suppose $P$ vraie et on enchaîne des déductions jusqu'à $Q$.

*Exemple.* Montrons que pour tout réel $x$, $(x+1)^2 \ge 4x$. On développe :
$$(x+1)^2 - 4x = x^2 + 2x + 1 - 4x = x^2 - 2x + 1 = (x-1)^2 \ge 0.$$
Donc $(x+1)^2 - 4x \ge 0$, c'est-à-dire $(x+1)^2 \ge 4x$. Noter le « pour tout réel $x$ » : ce n'est pas une vérification sur des exemples, c'est un calcul valable pour tout $x$.

**2) Démonstration par contraposée.** Pour prouver $P \Rightarrow Q$, on suppose $\overline{Q}$ et on démontre $\overline{P}$.

*Exemple.* Montrons que si $n^2$ est impair, alors $n$ est impair. Par contraposée, supposons $n$ pair : $n = 2k$ avec $k \in \mathbb{Z}$. Alors $n^2 = 4k^2 = 2(2k^2)$ est pair. La contraposée est vraie, donc l'implication initiale aussi.

**3) Démonstration par l'absurde.** Pour prouver qu'une proposition $R$ est vraie, on suppose $\overline{R}$ et on aboutit à une contradiction. Pour prouver $P \Rightarrow Q$ par l'absurde, on suppose $P$ **et** $\overline{Q}$, puis on cherche une contradiction.

*Exemple classique.* Montrons que $\sqrt2$ n'appartient pas à $\mathbb{Q}$. Supposons par l'absurde que $\sqrt2 = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$, et la fraction irréductible (donc $p$ et $q$ ne sont pas tous deux pairs). En élevant au carré : $2q^2 = p^2$. Donc $p^2$ est pair, de sorte que $p$ est pair (contraposée du résultat « $n$ impair $\Rightarrow n^2$ impair »). Écrivons $p = 2p'$. Alors $2q^2 = 4p'^2$, d'où $q^2 = 2p'^2$ : $q^2$ est pair, donc $q$ est pair. Contradiction avec la fraction irréductible. Ainsi $\sqrt2 \notin \mathbb{Q}$.

**4) Disjonction de cas.** On partage l'ensemble des possibilités en plusieurs cas exhaustifs et on traite chacun.

*Exemple.* Montrons que pour tout réel $x$, $|x+1| \ge 0$. Si $x \ge -1$, alors $|x+1| = x+1 \ge 0$ car $x+1 \ge 0$. Si $x < -1$, alors $|x+1| = -(x+1) > 0$. Les deux cas couvrent tous les réels, donc la propriété est vraie pour tout $x$.

**5) Contre-exemple.** Pour prouver qu'un énoncé universel $\forall x \in E,\ P(x)$ est **faux**, il suffit d'exhiber un élément $x_0 \in E$ tel que $P(x_0)$ soit fausse. Un seul contre-exemple suffit pour réfuter ; en revanche, plusieurs exemples ne prouvent jamais un énoncé universel.

*Exemple.* « Pour tout réel $x$, $x^2 \ge x$ » est faux : pour $x = \frac12$, $x^2 = \frac14 < \frac12$.

> **Choisir sa méthode.** Essaie d'abord la voie directe ; si l'hypothèse est peu exploitable, tente la contraposée ; si la négation de la conclusion est plus souple, essaie l'absurde ; dès qu'il y a des entiers, pense à la parité et aux restes modulo $2$ ou $3$.`,
      },
      {
        title: "6. Rédiger une démonstration : la forme avant le fond",
        body: r`Au lycée, une démonstration est un texte qui doit pouvoir être lu et vérifié par quelqu'un qui ne l'a pas cherchée. Voici la structure attendue, en particulier dans les DS des grands lycées.

1. **Annoncer ce qu'on veut prouver**, en recopiant les quantificateurs : « Montrons que pour tout réel $x$, … » ou « Soit $n \in \mathbb{N}$ fixé. Montrons que… ».
2. **Poser les hypothèses** : « Supposons que… », « Soit $x \in \mathbb{R}$ tel que… ».
3. **Écrire les calculs ou les implications**, une justification par ligne : « or », « donc », « par contraposée », « d'après le théorème… ».
4. **Conclure explicitement** : « Ainsi, pour tout réel $x$, … », ce qui referme la démonstration.

**Les mots qui font la différence.**
- « Soit $x$ » introduit un élément quelconque : la conclusion obtenue vaudra alors pour tous les $x$.
- « Il existe $x$ » introduit un élément particulier : on ne peut pas le choisir à la place d'un autre.
- « Or », « donc », « par conséquent » marquent la logique ; « on a » à chaque ligne ne prouve rien.
- Une égalité entre fonctions ou expressions se justifie pour tout $x$ de l'ensemble de définition, pas « pour $x = 0$ ».

**Exemple de rédaction soignée.**
> Montrons que pour tout entier naturel $n$, $n(n+1)$ est pair.
> Soit $n \in \mathbb{N}$. Si $n$ est pair, alors $n = 2k$ et $n(n+1) = 2k(n+1)$ est pair. Si $n$ est impair, alors $n+1$ est pair et $n(n+1)$ est encore pair. Ainsi, dans tous les cas, $n(n+1)$ est pair.

Remarquer la présence du « Soit », du « dans tous les cas » qui referme la disjonction de cas, et l'absence de vérification sur des exemples.

> **Exigence des grands lycées.** On attend une phrase de conclusion à chaque question, même intermédiaire. Une réponse qui s'arrête à un calcul sans conclure perd souvent un point.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre implication et réciproque.** « Si $ABCD$ est un carré, alors c'est un rectangle » est vraie, mais « si $ABCD$ est un rectangle, alors c'est un carré » est fausse.
- **Nier un énoncé universel avec $\forall$.** La négation de $\forall x,\ P(x)$ est $\exists x,\ \overline{P(x)}$, jamais $\forall x,\ \overline{P(x)}$.
- **Inverser les quantificateurs.** « Pour tout $x$, il existe $y$ tel que $y > x$ » est vraie dans $\mathbb{R}$ ; « il existe $y$ tel que pour tout $x$, $y > x$ » est fausse. L'ordre des quantificateurs change le sens.
- **Oublier de nier la bonne inégalité.** La négation de $x \ge 2$ est $x < 2$, pas $x \le 2$ ; la négation de $a \le x \le b$ est « $x < a$ ou $x > b$ ».
- **Confondre $\in$ et $\subset$.** $2 \in [1\,;\,3]$ et $\{2\} \subset [1\,;\,3]$, mais on n'écrit pas $2 \subset [1\,;\,3]$.
- **Croire qu'un exemple prouve un énoncé universel.** Trois exemples ne remplacent pas une démonstration ; un seul contre-exemple suffit pour réfuter.
- **Oublier un cas dans une disjonction.** Si on traite $x > 0$ et $x < 0$, il manque $x = 0$.
- **Écrire une égalité d'ensembles sans double inclusion.** Pour $A = B$, il faut $A \subset B$ **et** $B \subset A$.
- **Utiliser une réciproque non démontrée.** Dans une chaîne d'équivalences, chaque $\iff$ doit être justifié ; un $\Rightarrow$ utilisé à l'envers casse toute l'équivalence.

> **Réflexe.** Avant de rendre une copie, relis en te demandant pour chaque phrase : « Quelle est l'hypothèse ? Quelle règle me permet d'écrire cette ligne ? Quelle est la conclusion ? »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent ne sont pas exigibles dans tous les DS de Seconde, mais ils font partie du paysage des grands lycées et des concours : c'est exactement le genre de raisonnements qui distinguent une copie solide d'une copie excellente.

**A. Quantificateurs imbriqués et définition d'une limite (aperçu).** En Terminale, on écrira qu'une suite $(u_n)$ converge vers $\ell$ si
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon.$$
Sa négation, avec la règle de négation des quantificateurs, est :
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ |u_n - \ell| > \varepsilon.$$
Savoir nier une formule à trois quantificateurs est un exercice classique d'oral. La règle est toujours la même : on commence par le quantificateur le plus à gauche, on échange $\forall$ et $\exists$, et on nie la dernière inégalité.

**B. Le principe de récurrence.** C'est l'outil qui permet de démontrer une propriété $P(n)$ pour tous les entiers $n \ge n_0$ : on vérifie $P(n_0)$ (**initialisation**), puis on suppose $P(n)$ vraie pour un $n \ge n_0$ fixé et on démontre $P(n+1)$ (**hérédité**). On conclut alors que $P(n)$ est vraie pour tout $n \ge n_0$.
*Exemple.* Montrons que pour tout $n \ge 1$, $1 + 3 + 5 + \cdots + (2n-1) = n^2$. Initialisation : pour $n = 1$, $1 = 1^2$. Hérédité : si la somme vaut $n^2$, alors en ajoutant le terme suivant $2n+1$,
$$1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2.$$
La propriété est donc vraie pour tout $n \ge 1$. La récurrence est étudiée en Terminale, mais les meilleurs élèves de Seconde savent déjà la reconnaître et l'utiliser sur des exemples simples.

**C. Le principe des tiroirs (pigeonhole).** Si l'on range $n+1$ objets dans $n$ tiroirs, alors au moins un tiroir contient au moins deux objets.
*Exemple.* Parmi $13$ personnes, deux au moins sont nées le même mois : il y a $13$ personnes pour $12$ mois, donc un mois contient au moins deux naissances. Ce principe élémentaire résout des problèmes qui semblent hors de portée par le calcul ; il revient régulièrement dans les tests des grands lycées et aux olympiades.

**D. L'infinité des nombres premiers (Euclide).** Supposons qu'il n'y ait qu'un nombre fini de nombres premiers $p_1, p_2, \ldots, p_k$. Considérons $N = p_1 p_2 \cdots p_k + 1$. Le nombre $N > 1$ possède un diviseur premier $q$. Or $q$ ne peut être aucun des $p_i$, car la division de $N$ par $p_i$ donne pour reste $1$. Contradiction. Cette démonstration par l'absurde, vieille de plus de deux mille ans, est un modèle de rédaction.

**E. Pourquoi une double inclusion plutôt qu'une histoire de dessins.** Un diagramme de Venn aide à conjecturer, jamais à démontrer. Pour prouver $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$, on écrit :
- si $x \in A \cap (B \cup C)$, alors $x \in A$ et ($x \in B$ ou $x \in C$), donc ($x \in A \cap B$) ou ($x \in A \cap C$) ;
- réciproquement, si $x \in (A \cap B) \cup (A \cap C)$, alors soit $x \in A \cap B$ (donc $x \in A$ et $x \in B \cup C$), soit $x \in A \cap C$ (donc $x \in A$ et $x \in B \cup C$).
L'argument est purement logique : c'est la distributivité de « et » sur « ou ».

> **Conseil de travail niveau LLG.** Pour chaque propriété du cours, entraîne-toi à écrire l'énoncé avec ses quantificateurs, sa contraposée et sa négation. C'est un exercice rapide qui rapporte souvent des points faciles le jour du DS.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Ensembles.**
- $A \subset B \iff (\forall x,\ x \in A \Rightarrow x \in B)$ ; $A = B \iff (A \subset B \text{ et } B \subset A)$.
- $A \subset B \iff A \cup B = B \iff A \cap B = A$.
- $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.
- Nombre de parties d'un ensemble à $n$ éléments : $2^n$.

**Opérations.**
- $A \cap B = \{x \mid x \in A \text{ et } x \in B\}$ ; $A \cup B = \{x \mid x \in A \text{ ou } x \in B\}$.
- $\overline{A \cap B} = \overline{A} \cup \overline{B}$ et $\overline{A \cup B} = \overline{A} \cap \overline{B}$ (De Morgan).
- $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ et $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$.

**Logique.**
- $P \Rightarrow Q$ est fausse seulement si $P$ est vraie et $Q$ fausse.
- $(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$ (contraposée).
- $P \iff Q$ signifie $(P \Rightarrow Q)$ et $(Q \Rightarrow P)$.
- $\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}$ ; $\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}$.

**Quantificateurs.**
- $\overline{\forall x \in E,\ P(x)} \iff \exists x \in E,\ \overline{P(x)}$.
- $\overline{\exists x \in E,\ P(x)} \iff \forall x \in E,\ \overline{P(x)}$.
- Négation des inégalités : $\overline{x \le a}$ est $x > a$ ; $\overline{x \ge a}$ est $x < a$ ; $\overline{a < x < b}$ est « $x \le a$ ou $x \ge b$ ».

**Méthodes de démonstration.** Directe : supposer $P$, déduire $Q$. Contraposée : supposer $\overline{Q}$, déduire $\overline{P}$. Absurde : supposer $P$ et $\overline{Q}$, obtenir une contradiction. Disjonction de cas : traiter des cas exhaustifs. Contre-exemple : un seul exemple faux réfute un énoncé universel.

**Récurrence (approfondissement).** Initialisation pour $n_0$, hérédité de $n$ à $n+1$, conclusion pour tout $n \ge n_0$.`,
      },
    ],
    methods: [
      {
        title: "Nier une proposition quantifiée",
        body: r`1. Repérer le quantificateur principal et l'échanger : $\forall \leftrightarrow \exists$.
2. Nier la propriété qui suit, en changeant le sens des inégalités ou en utilisant De Morgan.
3. Traduire en français naturel et vérifier que la négation a bien le sens contraire de l'énoncé de départ.

**Exemple.** Nier « pour tout réel $x$, si $x \ge 2$ alors $x^2 \ge 4$ ».
La négation d'une implication $P \Rightarrow Q$ est « $P$ et $\overline{Q}$ », d'où : « il existe un réel $x$ tel que $x \ge 2$ et $x^2 < 4$ ». On peut vérifier que cette négation est fausse, donc l'implication initiale est vraie.`,
      },
      {
        title: "Prouver une implication par contraposée",
        body: r`1. Écrire clairement $P \Rightarrow Q$.
2. Énoncer la contraposée : $\overline{Q} \Rightarrow \overline{P}$.
3. Supposer $\overline{Q}$ et démontrer $\overline{P}$.
4. Conclure : « la contraposée est vraie, donc $P \Rightarrow Q$ ».

**Exemple.** Montrer que si $n^2$ est pair, alors $n$ est pair. Par contraposée, supposons $n$ impair : $n = 2k+1$. Alors $n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$ est impair. Donc si $n^2$ est pair, $n$ est pair.`,
      },
      {
        title: "Prouver par l'absurde",
        body: r`1. Annoncer : « Supposons par l'absurde que… » et écrire la négation de la conclusion, en gardant les hypothèses.
2. Raisonner par implications rigoureuses.
3. Aboutir à une contradiction explicite : « or…, ce qui contredit… ».
4. Conclure : « l'hypothèse de l'absurde est fausse, donc… ».

**Exemple.** Montrer que $\sqrt2$ est irrationnel. Supposons $\sqrt2 = \frac{p}{q}$ avec $p$ et $q$ premiers entre eux. Alors $p^2 = 2q^2$ est pair, donc $p$ est pair : $p = 2p'$. On en déduit $q^2 = 2p'^2$, donc $q$ est pair. Contradiction avec le fait que $p$ et $q$ sont premiers entre eux.`,
      },
      {
        title: "Raisonner par disjonction de cas",
        body: r`1. Identifier une partition naturelle de l'ensemble étudié (signe, parité, position par rapport à un point).
2. Vérifier que les cas sont **exhaustifs** : tout objet entre dans au moins un cas.
3. Traiter chaque cas séparément avec la même conclusion à la fin.
4. Refermer : « dans tous les cas, la propriété est vraie ».

**Exemple.** Pour tout réel $x$, $|x| \ge 0$. Si $x \ge 0$, $|x| = x \ge 0$ ; si $x \le 0$, $|x| = -x \ge 0$. Les deux cas recouvrent $\mathbb{R}$, donc $|x| \ge 0$ pour tout réel $x$.`,
      },
      {
        title: "Réfuter un énoncé universel par un contre-exemple",
        body: r`1. Lire l'énoncé : il commence par « pour tout ».
2. Chercher un objet simple qui vérifie l'hypothèse mais pas la conclusion.
3. Écrire ce contre-exemple, puis **vérifier les deux conditions** : l'hypothèse est vraie, la conclusion est fausse.
4. Conclure que l'énoncé universel est faux.

**Exemple.** « Pour tout réel $x$, $x^2 \ge 2x$ » est faux. Pour $x = 1$, on a $x^2 = 1$ et $2x = 2$, donc $x^2 < 2x$. Le contre-exemple $x = 1$ réfute l'énoncé.`,
      },
      {
        title: "Montrer une égalité d'ensembles par double inclusion",
        body: r`1. Montrer $A \subset B$ : soit $x \in A$, puis déduire $x \in B$ avec les définitions.
2. Montrer $B \subset A$ : soit $x \in B$, puis déduire $x \in A$.
3. Conclure : « donc $A = B$ ».

**Exemple.** Montrer que $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.
- Si $x \in A \cap (B \cup C)$, alors $x \in A$ et ($x \in B$ ou $x \in C$), donc ($x \in A \cap B$) ou ($x \in A \cap C$), d'où $x \in (A \cap B) \cup (A \cap C)$.
- Réciproquement, si $x \in (A \cap B) \cup (A \cap C)$, alors $x \in A \cap B$ ou $x \in A \cap C$ ; dans les deux cas $x \in A$ et $x \in B \cup C$, donc $x \in A \cap (B \cup C)$.
D'où l'égalité.`,
      },
      {
        title: "Traduire un énoncé en langage des quantificateurs",
        body: r`1. Repérer les mots « pour tout », « quel que soit », « il existe », « au moins un », « un unique ».
2. Traduire « si… alors… » par $\Rightarrow$, « équivaut à » par $\iff$, « et » par $\text{et}$, « ou » par $\text{ou}$.
3. Écrire la propriété $P(x)$ après le quantificateur, sans oublier l'ensemble de référence.
4. Relire la formule en français pour vérifier le sens.

**Exemple.** « Pour tout réel $x$, il existe un entier naturel $n$ tel que $n > x$ » se traduit par :
$$\forall x \in \mathbb{R},\ \exists n \in \mathbb{N},\ n > x.$$
Cette proposition est vraie (propriété d'Archimède). Attention à l'ordre : $\exists n \in \mathbb{N},\ \forall x \in \mathbb{R},\ n > x$ est fausse, car aucun entier ne dépasse tous les réels. Les quantificateurs ne se déplacent pas sans précaution.`,
      },
    ],
  },
};
