import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Mathématiques expertes (programme 2019, Terminale).
 * Chapitres « Arithmétique : divisibilité et congruences » et
 * « PGCD, Bézout, Gauss et nombres premiers ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursExpertes2: Record<string, CoursePack> = {
  "exp-arithmetique-congruences": {
    objectives: [
      "Utiliser la division euclidienne pour déterminer le quotient et le reste normalisé d'une division dans $\\mathbb{Z}$",
      "Reconnaître et appliquer la relation de congruence $a \\equiv b \\pmod{n}$ sous ses différentes caractérisations",
      "Calculer avec les congruences : addition, différence, produit et puissances, sans jamais diviser sans précaution",
      "Déterminer le reste d'une puissance ou le chiffre des unités d'un nombre en exhibant une période des restes",
      "Établir et utiliser les critères de divisibilité (par $2$, $4$, $3$, $9$, $11$…) sur des chiffres, des dates ou des contrôles de calcul",
      "Résoudre une congruence du type $ax \\equiv b \\pmod{n}$ et un système simple de congruences",
      "Démontrer qu'une expression est divisible par un entier fixé par disjonction de cas sur les restes",
      "Rédiger une démonstration complète : hypothèses, réductions modulo $n$, conclusion explicite",
    ],
    sections: [
      {
        title: "Introduction : pourquoi l'arithmétique change de dimension",
        body: r`Le programme de mathématiques expertes consacre une part essentielle à l'arithmétique : celle des entiers relatifs, de leurs restes et de leurs diviseurs. Ce premier chapitre part d'une opération connue depuis l'école primaire — la division euclidienne — pour construire un outil étonnamment puissant : la relation de **congruence**. L'idée directrice est simple : pour connaître le reste d'un calcul dans la division par $n$, inutile de calculer le résultat en entier ; il suffit de remplacer chaque nombre par son reste modulo $n$ et de calculer dans $\{0,1,\dots,n-1\}$. Cette économie de moyens permet par exemple de trouver le dernier chiffre de $2^{2026}$ sans écrire un nombre de six cents chiffres, de tester la divisibilité par $9$ en additionnant les chiffres, ou de prévoir le jour de la semaine d'une date lointaine.

**Pourquoi ce chapitre compte.** En Seconde et en Première, on calcule des nombres ; ici, on raisonne sur des **classes** de nombres. Le saut conceptuel est réel : deux entiers différents peuvent être « les mêmes » du point de vue d'un diviseur donné. Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent d'abord la maîtrise de ce langage : écrire correctement « $a \equiv b \pmod{n}$ », ne jamais confondre congruence et égalité, savoir qu'une congruence ne se divise pas sans précaution, et surtout rédiger une démonstration où chaque réduction modulo $n$ est justifiée.

**Prérequis.** Division euclidienne des entiers positifs (quotient et reste), nombres premiers et factorisation (vus au collège), calcul avec les puissances, valeurs absolues, et logique de démonstration : implication, contraposée, disjonction de cas, récurrence (aperçue en Première).

**Attentes des grands lycées.** Trois compétences sont particulièrement scrutées : (1) réduire une expression modulo $n$ en justifiant la compatibilité utilisée ; (2) déterminer une **période** des puissances d'un entier et l'exploiter pour un exposé d'exposant très grand ; (3) traiter systématiquement tous les cas d'une disjonction modulo $n$, en vérifiant que l'ensemble des cas est exhaustif. On attend aussi une phrase de conclusion à chaque question, même intermédiaire.

**Plan du chapitre.** Les sections 1 et 2 installent la division euclidienne et la divisibilité ; la section 3 définit les congruences ; la section 4 donne les règles de calcul ; la section 5 traite des puissances et des cycles ; la section 6 applique les congruences aux chiffres et aux dates ; la section 7 résout les congruences du premier degré et les premiers systèmes ; la section 8 montre comment démontrer une divisibilité par disjonction de cas. L'approfondissement ouvre sur les restes chinois et le petit théorème de Fermat, que le chapitre suivant approfondira.`,
      },
      {
        title: "1. Divisibilité dans ℤ : définitions et propriétés",
        kind: "cours",
        body: r`Soient $a$ et $b$ deux entiers relatifs, avec $a \ne 0$.

**Définition (divisibilité).** On dit que $a$ **divise** $b$, et l'on note $a \mid b$, s'il existe un entier $k \in \mathbb{Z}$ tel que
$$b = a k.$$
On dit aussi que $b$ est un **multiple** de $a$, ou que $a$ est un **diviseur** de $b$. La négation « $a$ ne divise pas $b$ » se note $a \nmid b$.

**Exemples et vocabulaire.**
- $7 \mid 91$, car $91 = 7 \times 13$ et $13 \in \mathbb{Z}$.
- $6 \mid 0$, car $0 = 6 \times 0$ ; plus généralement, tout entier non nul divise $0$.
- $1$ divise tout entier, et tout entier non nul se divise lui-même.
- $6 \nmid 27$, car $27 = 6 \times 4 + 3$ et il n'existe aucun entier $k$ tel que $6k = 27$ (le quotient $4{,}5$ n'est pas entier).
- Ne pas confondre le signe de divisibilité $a \mid b$ avec le quotient $\frac{a}{b}$ : $6 \mid 12$ est une **propriété** vraie, tandis que $\frac{6}{12} = \frac12$ n'est pas un entier.

**Remarque sur le diviseur nul.** La définition impose $a \ne 0$ : écrire $0 \mid b$ signifierait qu'il existe $k$ avec $b = 0 \times k = 0$, ce qui est faux dès que $b \ne 0$ et ambigu pour $b = 0$. On ne divise donc jamais par $0$, et l'on réserve la notation $\mid$ aux diviseurs non nuls.

**Proposition (premières propriétés).** Pour tous $a, b, c \in \mathbb{Z}$ avec $a \ne 0$ :
- (P1) $a \mid a$ et $a \mid 0$ ;
- (P2) **transitivité** : si $a \mid b$ et $b \mid c$, alors $a \mid c$ ;
- (P3) **stabilité par combinaison linéaire** : si $a \mid b$ et $a \mid c$, alors pour tous $u, v \in \mathbb{Z}$, $a \mid (bu + cv)$ ;
- (P4) si $a \mid b$ et $b \mid a$ avec $a \ne 0$ et $b \ne 0$, alors $a = \pm b$ ;
- (P5) si $a \mid b$ et $b \ne 0$, alors $|a| \le |b|$ ; en particulier, un entier non nul possède un nombre fini de diviseurs.

**Démonstrations.**
- (P1) $a = a \times 1$ et $0 = a \times 0$.
- (P2) Si $b = a k$ et $c = b l$ avec $k, l \in \mathbb{Z}$, alors $c = (a k) l = a (kl)$, et $kl \in \mathbb{Z}$, donc $a \mid c$.
- (P3) Si $b = a k$ et $c = a l$, alors $bu + cv = a(ku + lv)$, et $ku + lv \in \mathbb{Z}$.
- (P4) Si $b = a k$ et $a = b l$, alors $a = a k l$. Comme $a \ne 0$, on divise par $a$ : $kl = 1$. Les seuls entiers dont le produit vaut $1$ sont $(k,l) = (1,1)$ ou $(-1,-1)$, d'où $b = a$ ou $b = -a$.
- (P5) Écrivons $b = a k$ avec $k \ne 0$ (car $b \ne 0$). Alors $|b| = |a| \times |k|$ et $|k| \ge 1$, donc $|b| \ge |a|$. Les diviseurs de $b$ appartenant à l'ensemble fini $\{-|b|, \dots, -1, 1, \dots, |b|\}$, il n'y en a qu'un nombre fini.

**Conséquence utile.** Si $a \mid b$ et $a \mid c$, alors $a \mid (b + c)$ et $a \mid (b - c)$ (prendre $(u,v) = (1,1)$ ou $(1,-1)$). Plus généralement, $a$ divise toute combinaison linéaire de nombres qu'il divise : c'est le réflexe de calcul le plus fréquent de tout le chapitre.

**Exemple rédigé.** Montrons que si $n$ est impair, alors tout diviseur de $n$ est impair. Raisonnons par contraposée : supposons qu'un diviseur $d$ de $n$ soit pair. Alors $2 \mid d$ et $d \mid n$. Par transitivité (P2), $2 \mid n$, donc $n$ est pair. La contraposée est vraie, donc l'implication initiale l'est aussi.

**Contre-exemple important.** La divisibilité n'est **pas** compatible avec la « simplification » : $6 \mid 4 \times 9 = 36$, pourtant $6 \nmid 4$ et $6 \nmid 9$. Autrement dit, « $a$ divise un produit $bc$ » n'entraîne en général « $a$ divise $b$ ou $a$ divise $c$ ». C'est exactement le problème que résoudra le théorème de Gauss au chapitre suivant, sous l'hypothèse supplémentaire que $a$ est premier avec l'un des facteurs.

**Remarque de rédaction.** Toutes les propriétés ci-dessus restent valables pour des entiers négatifs. Pour alléger, on se ramène souvent à des entiers positifs en remarquant que $a \mid b \iff (-a) \mid b \iff a \mid (-b)$.`,
      },
      {
        title: "2. Division euclidienne : énoncé, démonstration et reste normalisé",
        kind: "cours",
        body: r`La division euclidienne est le théorème fondateur de toute l'arithmétique : elle transforme une infinité d'entiers en un nombre fini de restes possibles.

**Théorème (division euclidienne).** Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Il existe **un unique** couple $(q, r) \in \mathbb{Z} \times \mathbb{N}$ tel que
$$a = b q + r \qquad \text{et} \qquad 0 \le r < b.$$
L'entier $q$ est le **quotient** et $r$ le **reste** de la division euclidienne de $a$ par $b$.

**Démonstration.**
*Existence.* Considérons l'ensemble
$$A = \{a - b k \mid k \in \mathbb{Z}\} \cap \mathbb{N}.$$
Il est non vide : en prenant $k = -|a|$, on a $a - b(-|a|) = a + b|a| \ge a + |a| \ge 0$. Comme $A$ est une partie non vide de $\mathbb{N}$, elle possède un plus petit élément, notons-le $r$. Par définition, $r = a - b q$ pour un certain $q \in \mathbb{Z}$, et $r \ge 0$. Montrons que $r < b$. Si l'on avait $r \ge b$, alors $r - b \ge 0$ et $r - b = a - b(q + 1) \in A$, avec $r - b < r$, ce qui contredit la minimalité de $r$. Donc $0 \le r < b$.

*Unicité.* Supposons que $a = bq + r = bq' + r'$ avec $0 \le r < b$ et $0 \le r' < b$. Alors
$$b(q - q') = r' - r.$$
Quitte à échanger les rôles de $(q,r)$ et $(q',r')$, supposons $r' \ge r$. On a $0 \le r' - r < b$ et $b \mid (r' - r)$. Le seul multiple de $b$ compris entre $0$ et $b - 1$ est $0$ : donc $r' - r = 0$, soit $r' = r$. Puis $b(q - q') = 0$ avec $b \ne 0$ donne $q = q'$. L'unicité est établie. $\square$

**Remarque pratique.** Pour trouver le reste de $a$ par $b$, on peut effectuer la division habituelle si $a \ge 0$. Si $a < 0$, attention : le reste doit être **positif ou nul**. Par exemple, pour $a = -17$ et $b = 5$, on écrit
$$-17 = 5 \times (-4) + 3,$$
donc le quotient est $-4$ et le reste est $3$ (et non $q = -3$, $r = -2$). De même, $-2026 = 7 \times (-290) + 4$ : le reste de $-2026$ par $7$ est $4$, pas $-4$.

**Exemples.**
- $2026$ par $7$ : comme $7 \times 289 = 2023$, on a $2026 = 7 \times 289 + 3$ ; quotient $289$, reste $3$.
- $2026$ par $13$ : $13 \times 155 = 2015$, donc $2026 = 13 \times 155 + 11$ ; reste $11$.
- $1$ par $5$ : $1 = 5 \times 0 + 1$ ; quotient $0$, reste $1$.
- $-1$ par $5$ : $-1 = 5 \times (-1) + 4$ ; le reste est $4$.

**Division par un entier de signe quelconque.** Soit $a \in \mathbb{Z}$ et $b \in \mathbb{Z}^*$. En appliquant le théorème à $|b|$, on obtient un unique couple $(q,r)$ tel que
$$a = b q + r \qquad \text{et} \qquad 0 \le r < |b|.$$
Si $b > 0$, rien ne change. Si $b < 0$, écrivons $a = |b| q' + r$ avec $0 \le r < |b|$ ; comme $|b| = -b$, on obtient $a = b(-q') + r$, donc le quotient pour le diviseur $b$ est $q = -q'$ et le reste est le même $r$. Exemple : $-17 = 5 \times (-4) + 3 = (-5) \times 4 + 3$, donc la division de $-17$ par $-5$ a pour quotient $4$ et pour reste $3$. La condition $0 \le r < |b|$ est toujours la bonne.

**Lien avec la divisibilité.** Pour $b \in \mathbb{N}^*$, le reste de la division de $a$ par $b$ est nul si, et seulement si, $b \mid a$. En effet, $a = bq + r$ avec $0 \le r < b$ : si $r = 0$, alors $a = bq$ ; réciproquement, si $a = bk$, l'unicité de la division euclidienne impose $q = k$ et $r = 0$ (car $a = bk + 0$ est une écriture avec $0 \le 0 < b$).

> **À retenir.** Le reste est **toujours** un entier compris entre $0$ et le diviseur (strictement à gauche). C'est cette normalisation qui rend le reste unique et qui permettra de parler du « reste » sans ambiguïté.`,
      },
      {
        title: "3. Congruences modulo n : définition et premières propriétés",
        kind: "cours",
        body: r`Soit $n \in \mathbb{N}$ avec $n \ge 2$ (le cas $n = 1$ est sans intérêt : tous les entiers sont congrus entre eux). On dit que deux entiers $a$ et $b$ sont **congrus modulo $n$**, et l'on note
$$a \equiv b \pmod{n},$$
si $n$ divise leur différence :
$$a \equiv b \pmod{n} \iff n \mid (a - b).$$
Dans certains manuels, on trouve la notation $a \equiv b \ [n]$ ; c'est la même relation.

**Proposition (trois lectures équivalentes).** Pour $a, b \in \mathbb{Z}$ et $n \in \mathbb{N}^*$, les assertions suivantes sont équivalentes :
1. $a \equiv b \pmod{n}$ ;
2. il existe $k \in \mathbb{Z}$ tel que $a = b + k n$ ;
3. $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

**Démonstration.**
- $1. \iff 2.$ : $n \mid (a - b)$ signifie qu'il existe $k \in \mathbb{Z}$ tel que $a - b = k n$, c'est-à-dire $a = b + kn$.
- $3. \Rightarrow 1.$ : écrivons $a = n q + r$ et $b = n q' + r$ avec le même reste $r \in \{0, \dots, n-1\}$. Alors $a - b = n(q - q')$, donc $n \mid (a - b)$.
- $1. \Rightarrow 3.$ : écrivons $a = n q + r$ et $b = n q' + r'$ avec $0 \le r, r' < n$. Puisque $a - b = n(q - q') + (r - r')$ est divisible par $n$, $n$ divise $r - r'$. Or $|r - r'| < n$, donc $r - r' = 0$ et $r = r'$. $\square$

**Conséquence (réduction modulo $n$).** Tout entier $a$ est congru modulo $n$ à son reste $r$ dans la division par $n$, et $r$ est l'**unique** entier de $\{0, 1, \dots, n-1\}$ tel que $a \equiv r \pmod{n}$. On dit que $r$ est le **reste normalisé** de $a$ modulo $n$. Par exemple :
- $17 \equiv 5 \pmod 6$, car $17 = 6 \times 2 + 5$ ;
- $-1 \equiv 5 \pmod 6$, car $-1 = 6 \times (-1) + 5$ ;
- $-7 \equiv 2 \pmod 3$, car $-7 = 3 \times (-3) + 2$ ;
- $2026 \equiv 1 \pmod 9$, car $2026 = 9 \times 225 + 1$ ;
- $10 \equiv 0 \pmod 5$, et $10 \equiv 1 \pmod 3$.

**Proposition (relation d'équivalence).** Pour tout $n \ge 2$, la relation « être congru modulo $n$ » est :
- **réflexive** : $a \equiv a \pmod{n}$ ;
- **symétrique** : si $a \equiv b \pmod{n}$, alors $b \equiv a \pmod{n}$ ;
- **transitive** : si $a \equiv b \pmod{n}$ et $b \equiv c \pmod{n}$, alors $a \equiv c \pmod{n}$.

**Démonstration.** $n \mid 0$ donne la réflexivité ; $n \mid (a-b) \iff n \mid (b-a)$ donne la symétrie ; enfin, si $n \mid (a-b)$ et $n \mid (b-c)$, alors $n$ divise leur somme $(a-b) + (b-c) = a - c$ par (P3). $\square$

**Classes de congruence.** Pour $a \in \mathbb{Z}$, la **classe de congruence** de $a$ modulo $n$ est l'ensemble
$$a + n\mathbb{Z} = \{a + k n \mid k \in \mathbb{Z}\}.$$
Deux entiers ont la même classe modulo $n$ si, et seulement s'ils sont congrus modulo $n$. Les $n$ classes $0 + n\mathbb{Z}, 1 + n\mathbb{Z}, \dots, (n-1) + n\mathbb{Z}$ sont deux à deux disjointes et leur réunion est $\mathbb{Z}$ : elles **partitionnent** $\mathbb{Z}$. Par exemple, modulo $2$, il y a deux classes : les nombres pairs ($0 + 2\mathbb{Z}$) et les nombres impairs ($1 + 2\mathbb{Z}$) ; modulo $3$, trois classes : les restes $0$, $1$ et $2$.

**Réduire le module.** Si $m \mid n$ et si $a \equiv b \pmod{n}$, alors $a \equiv b \pmod{m}$ : en effet $m \mid n$ et $n \mid (a-b)$ entraînent $m \mid (a-b)$ par transitivité. La réciproque est fausse : $3 \equiv 1 \pmod 2$, mais $3 \not\equiv 1 \pmod 4$ puisque $4 \nmid 2$. Autrement dit, une congruence modulo $4$ est **plus forte** qu'une congruence modulo $2$.

**Contre-exemple à ne jamais oublier.** « Être congru » n'est pas « être égal » : $7 \equiv 1 \pmod 3$ et pourtant $7 \ne 1$. Une congruence modulo $n$ donne seulement une information sur le reste : elle autorise à remplacer $a$ par $b$ à l'intérieur d'un calcul modulo $n$, jamais à écrire $a = b$ dans $\mathbb{Z}$.

> **Erreur classique.** Écrire « $a \equiv b \pmod n$ » pour dire que $a$ et $b$ ont le même quotient, ou confondre $n \mid (a-b)$ et $n \mid (a+b)$. Exemple : $5 \equiv 1 \pmod 4$ car $4 \mid (5-1) = 4$, et non parce que $4 \mid (5+1) = 6$.`,
      },
      {
        title: "4. Compatibilité avec l'addition, la multiplication et les puissances",
        kind: "cours",
        body: r`Tout l'intérêt des congruences vient de ce qu'elles se comportent bien vis-à-vis des opérations : on peut réduire à chaque étape d'un calcul.

**Théorème (compatibilité).** Soit $n \in \mathbb{N}^*$. Si
$$a \equiv b \pmod{n} \qquad \text{et} \qquad c \equiv d \pmod{n},$$
alors
$$a + c \equiv b + d \pmod{n}, \qquad a - c \equiv b - d \pmod{n}, \qquad a c \equiv b d \pmod{n}.$$

**Démonstration.**
- Pour l'addition : $(a + c) - (b + d) = (a - b) + (c - d)$. Chacun des deux termes est divisible par $n$, donc leur somme aussi (propriété (P3) de la section 1).
- Pour la soustraction : $(a - c) - (b - d) = (a - b) - (c - d)$, également divisible par $n$.
- Pour le produit : on écrit
$$ac - bd = a(c - d) + d(a - b).$$
Or $n \mid (c - d)$ donc $n \mid a(c - d)$, et $n \mid (a - b)$ donc $n \mid d(a - b)$. Par (P3), $n$ divise leur somme $ac - bd$. $\square$

**Cas particulier utile.** Si $a \equiv b \pmod{n}$, alors pour tout $c \in \mathbb{Z}$ : $a + c \equiv b + c \pmod{n}$ et $ac \equiv bc \pmod{n}$.

**Théorème (puissances).** Si $a \equiv b \pmod{n}$ et si $k \in \mathbb{N}^*$, alors
$$a^k \equiv b^k \pmod{n}.$$

**Démonstration.** On raisonne par récurrence sur $k \ge 1$. Pour $k = 1$, c'est l'hypothèse. Supposons $a^k \equiv b^k \pmod{n}$ pour un $k \ge 1$ fixé. En multipliant membre à membre cette congruence avec $a \equiv b \pmod{n}$ (compatibilité avec le produit), on obtient
$$a^{k+1} = a^k \times a \equiv b^k \times b = b^{k+1} \pmod{n}.$$
La propriété est donc vraie pour tout $k \ge 1$. $\square$

**Conséquence (polynômes à coefficients entiers).** Si $a \equiv b \pmod{n}$ et si $P \in \mathbb{Z}[X]$ est un polynôme à coefficients entiers, alors $P(a) \equiv P(b) \pmod{n}$. En effet $P(a) = \sum_{i=0}^{d} c_i a^i \equiv \sum_{i=0}^{d} c_i b^i = P(b) \pmod{n}$, en sommant les congruences $c_i a^i \equiv c_i b^i$ obtenues par compatibilité avec le produit par $c_i$, puis avec l'addition. C'est ce résultat qui justifie les critères de divisibilité de la section 6 et les disjonctions de cas de la section 8.

**Exemples rédigés.**
- Calculons $2026 \times 2027$ modulo $7$. On a $2026 = 7 \times 289 + 3$, donc $2026 \equiv 3 \pmod 7$, et $2027 \equiv 4 \pmod 7$. Ainsi
$$2026 \times 2027 \equiv 3 \times 4 = 12 \equiv 5 \pmod 7.$$
Vérification directe : $4\,106\,702 = 7 \times 586\,671 + 5$.
- Calculons $17^3$ modulo $5$. Comme $17 \equiv 2 \pmod 5$,
$$17^3 \equiv 2^3 = 8 \equiv 3 \pmod 5.$$
- Calculons $2^{10}$ modulo $9$ : $2^6 = 64 \equiv 1 \pmod 9$ (ou directement $2^3 = 8 \equiv -1$, donc $2^{10} = (2^3)^3 \times 2 \equiv (-1)^3 \times 2 = -2 \equiv 7 \pmod 9$). Vérification : $1024 = 9 \times 113 + 7$.

**Ce que l'on ne peut pas faire : la division.** La compatibilité n'est **pas** vraie pour la division. Si $ac \equiv bc \pmod{n}$, on ne peut pas en général simplifier par $c$. Par exemple,
$$2 \times 3 = 6 \equiv 0 = 2 \times 0 \pmod{6}, \qquad \text{pourtant } 3 \not\equiv 0 \pmod{6}.$$
De même, $a^2 \equiv b^2 \pmod{n}$ n'entraîne pas $a \equiv b \pmod{n}$ : modulo $8$, $3^2 = 9 \equiv 1 = 1^2$, mais $3 \not\equiv 1 \pmod 8$. La simplification par $c$ sera licite uniquement lorsque $c$ est premier avec $n$ (théorème de Gauss, chapitre suivant).

**Astuce des représentants négatifs.** On peut remplacer un entier par n'importe quel entier congru, pas seulement par son reste dans $\{0, \dots, n-1\}$. Ainsi $8 \equiv -1 \pmod 9$ et $10 \equiv -1 \pmod{11}$ : les puissances de $-1$ sont bien plus simples à manipuler que celles de $8$ ou $10$. Par exemple $8^{2026} \equiv (-1)^{2026} = 1 \pmod 9$.

> **Réflexe.** Avant tout calcul modulo $n$, commence par **réduire la base** (et les facteurs) modulo $n$. Pour les exposants, on ne les réduit pas modulo $n$ : on les réduira modulo la **période** des puissances, objet de la section suivante.`,
      },
      {
        title: "5. Puissances modulo n : cycles, période et calcul de restes",
        kind: "cours",
        body: r`Soit $a \in \mathbb{Z}$ et $n \ge 2$. Pour $m \in \mathbb{N}$, notons $r_m$ le reste de la division de $a^m$ par $n$ (avec $r_0 = 1$). La suite $(r_m)$ prend ses valeurs dans l'ensemble **fini** $\{0, 1, \dots, n-1\}$. Comme
$$r_{m+1} \equiv a\, r_m \pmod{n},$$
le reste suivant ne dépend que du reste courant : si $r_i = r_j$ avec $i < j$, alors $r_{i+t} = r_{j+t}$ pour tout $t \in \mathbb{N}$. Autrement dit, **la suite des restes finit toujours par être périodique**.

**Théorème (réduction de l'exposant).** Soit $k \in \mathbb{N}^*$ tel que $a^k \equiv 1 \pmod{n}$. Alors pour tous entiers $q \ge 0$ et $s$ avec $0 \le s < k$,
$$a^{qk + s} \equiv a^s \pmod{n}.$$
Plus généralement, si $a^k \equiv -1 \pmod{n}$, alors $a^{qk+s} \equiv (-1)^q a^s \pmod{n}$.

**Démonstration.** On écrit $a^{qk+s} = (a^k)^q \times a^s$. Comme $a^k \equiv 1 \pmod{n}$, la compatibilité avec les puissances donne $(a^k)^q \equiv 1^q = 1 \pmod{n}$ (pour $q = 0$, $(a^k)^0 = 1$). En multipliant par $a^s$, on obtient $a^{qk+s} \equiv a^s \pmod{n}$. Le cas $a^k \equiv -1$ est identique, puisque $(-1)^q \equiv (-1)^q$. $\square$

**Définition (période des puissances).** Si $a$ et $n$ sont premiers entre eux (c'est-à-dire sans diviseur commun autre que $1$), il existe toujours un entier $k \ge 1$ tel que $a^k \equiv 1 \pmod{n}$ : on le reverra dans l'approfondissement (principe des tiroirs) et le chapitre suivant le confirmera (théorème d'Euler). Le plus petit tel $k$ s'appelle l'**ordre de $a$ modulo $n$**. La connaissance d'une période $k$ — pas nécessairement minimale — suffit pour tous les calculs : $a^m \equiv a^s \pmod{n}$ où $s$ est le reste de la division de $m$ par $k$.

**Méthode pratique.** On calcule $a^1, a^2, a^3, \dots$ modulo $n$ jusqu'à obtenir $1$ ou $-1$ (ou jusqu'à retrouver un reste déjà vu). On repère alors la période, on divise l'exposant par cette période et on conclut.

**Exemples rédigés.**
- **Reste de $2^{100}$ modulo $7$.** On a $2^3 = 8 \equiv 1 \pmod 7$. Or $100 = 3 \times 33 + 1$, donc
$$2^{100} = (2^3)^{33} \times 2 \equiv 1^{33} \times 2 = 2 \pmod 7.$$
Le reste est $2$.
- **Reste de $3^{2026}$ modulo $5$.** On a $3^4 = 81 \equiv 1 \pmod 5$ (période $4$). Comme $2026 = 4 \times 506 + 2$,
$$3^{2026} \equiv 3^2 = 9 \equiv 4 \pmod 5.$$
Le reste est $4$.
- **Reste de $7^{2026}$ modulo $10$, ou chiffre des unités.** On a $7^2 = 49 \equiv -1 \pmod{10}$. Comme $2026 = 2 \times 1013$,
$$7^{2026} = (7^2)^{1013} \equiv (-1)^{1013} = -1 \equiv 9 \pmod{10}.$$
Le chiffre des unités de $7^{2026}$ est donc $9$.
- **Chiffre des unités de $3^{2025}$.** On a $3^4 = 81 \equiv 1 \pmod{10}$. Or $2025 = 4 \times 506 + 1$, donc $3^{2025} \equiv 3 \pmod{10}$ : le chiffre des unités est $3$.
- **Reste de $2^{2026}$ modulo $9$.** On a $2^6 = 64 \equiv 1 \pmod 9$. Or $2026 = 6 \times 337 + 4$, donc
$$2^{2026} \equiv 2^4 = 16 \equiv 7 \pmod 9.$$
- **Somme géométrique.** Calculons $S = 1 + 2 + 2^2 + \cdots + 2^{2026}$ modulo $7$. On reconnaît $S = 2^{2027} - 1$. Comme $2^3 \equiv 1 \pmod 7$ et $2027 = 3 \times 675 + 2$, on a $2^{2027} \equiv 2^2 = 4 \pmod 7$, d'où $S \equiv 4 - 1 = 3 \pmod 7$.

**Quelques cycles à connaître.** Pour tout entier $m \ge 1$ :
- $2^m \pmod 7$ : $m \equiv 0 \pmod 3 \Rightarrow 1$ ; $m \equiv 1 \Rightarrow 2$ ; $m \equiv 2 \Rightarrow 4$.
- $2^m \pmod{10}$ : les chiffres des unités sont $2, 4, 8, 6$ selon $m \equiv 1, 2, 3, 0 \pmod 4$.
- $3^m \pmod{10}$ : les chiffres des unités sont $3, 9, 7, 1$ selon $m \equiv 1, 2, 3, 0 \pmod 4$.
- $3^{2q} \equiv 1 \pmod 8$ et $3^{2q+1} \equiv 3 \pmod 8$, car $3^2 = 9 \equiv 1 \pmod 8$.
- $2^m \pmod 8$ : $2, 4, 0$ pour $m = 1, 2, m \ge 3$. Ici, pas de période de la forme $a^k \equiv 1$ : $2$ n'est pas premier avec $8$, et $2^k$ n'est jamais congru à $1$ modulo $8$ pour $k \ge 1$.

> **Piège majeur.** On réduit l'**exposant** modulo la **période** $k$ (telle que $a^k \equiv 1$), jamais modulo $n$. Testons sur $2^{2026}$ modulo $9$ : réduire $2026$ modulo $9$ donnerait $2026 \equiv 1$, soit $2^1 = 2$, alors que le vrai reste est $7$. C'est $2026$ modulo $6$ (la période) qu'il faut réduire.`,
      },
      {
        title: "6. Critères de divisibilité, chiffres et applications aux dates",
        kind: "cours",
        body: r`Écrivons un entier naturel $N$ en base $10$ :
$$N = a_m 10^m + a_{m-1} 10^{m-1} + \cdots + a_1 \times 10 + a_0,$$
où les **chiffres** $a_i$ appartiennent à $\{0, 1, \dots, 9\}$ et $a_m \ne 0$. Pour connaître $N$ modulo un diviseur $d$, il suffit de connaître les puissances $10^i$ modulo $d$ : c'est ce que font tous les critères de divisibilité.

**Critères pour $2, 5, 4, 25$.** Comme $10 \equiv 0 \pmod 2$, $10 \equiv 0 \pmod 5$ et $10 \equiv 0 \pmod{10}$, on a $N \equiv a_0 \pmod 2$, $N \equiv a_0 \pmod 5$ et $N \equiv a_0 \pmod{10}$. Ainsi :
- $N$ est divisible par $2$ si et seulement si son chiffre des unités est pair ;
- $N$ est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$ ;
- $N$ est divisible par $10$ si et seulement si son chiffre des unités est $0$.

De même, $100 = 10^2 \equiv 0 \pmod 4$ et $100 \equiv 0 \pmod{25}$, donc $10^i \equiv 0 \pmod 4$ et modulo $25$ pour tout $i \ge 2$. Par conséquent,
$$N \equiv 10 a_1 + a_0 \pmod 4 \qquad \text{et} \qquad N \equiv 10 a_1 + a_0 \pmod{25}.$$
Autrement dit, $N$ est divisible par $4$ (resp. par $25$) si et seulement si le **nombre formé par ses deux derniers chiffres** est divisible par $4$ (resp. par $25$). Par exemple, $2026$ a pour deux derniers chiffres $26$, et $26 = 4 \times 6 + 2$ n'est pas divisible par $4$ : donc $4 \nmid 2026$. En revanche $2025$ se termine par $25$, donc $25 \mid 2025$ (en effet $2025 = 25 \times 81$).

**Critères pour $3$ et $9$.** Comme $10 \equiv 1 \pmod 9$ et $10 \equiv 1 \pmod 3$, on a $10^i \equiv 1 \pmod 9$ pour tout $i \ge 0$. Ainsi
$$N \equiv a_m + a_{m-1} + \cdots + a_1 + a_0 \pmod 9,$$
et **a fortiori** modulo $3$ (puisque $3 \mid 9$). On en déduit :
- $N$ est divisible par $9$ si et seulement si la **somme de ses chiffres** est divisible par $9$ ;
- $N$ est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$.

**Exemple.** Pour $N = 2026$, la somme des chiffres vaut $2 + 0 + 2 + 6 = 10$. Donc $2026 \equiv 10 \equiv 1 \pmod 9$ et $2026 \equiv 1 \pmod 3$. Vérification : $2026 = 9 \times 225 + 1$. Pour $N = 123\,456$, la somme vaut $1 + 2 + 3 + 4 + 5 + 6 = 21$ : $21$ est divisible par $3$ mais $21 = 9 \times 2 + 3$ n'est pas divisible par $9$. Ainsi $3 \mid 123\,456$ et $9 \nmid 123\,456$ (en effet $123\,456 = 9 \times 13\,717 + 3$).

**Critère pour $11$.** Comme $10 \equiv -1 \pmod{11}$, on a $10^i \equiv (-1)^i \pmod{11}$. Ainsi
$$N \equiv a_0 - a_1 + a_2 - a_3 + \cdots + (-1)^m a_m \pmod{11}.$$
On calcule donc la **somme alternée des chiffres**, en partant du chiffre des unités avec le signe $+$. Le nombre $N$ est divisible par $11$ si et seulement si cette somme alternée est divisible par $11$ (elle peut être négative : on la réduit modulo $11$).

**Exemples.** Pour $2026$ : $6 - 2 + 0 - 2 = 2$, donc $2026 \equiv 2 \pmod{11}$ (vérification : $2026 = 11 \times 184 + 2$). Pour $1232$ : $2 - 3 + 2 - 1 = 0$, donc $11 \mid 1232$ (en effet $1232 = 11 \times 112$). Pour $123\,456$ : $6 - 5 + 4 - 3 + 2 - 1 = 3$, donc $123\,456 \equiv 3 \pmod{11}$.

**Critères composés.** Pour tester la divisibilité par $6 = 2 \times 3$, par $12 = 3 \times 4$ ou par $15 = 3 \times 5$, on teste la divisibilité par chaque facteur. Cela fonctionne parce que les facteurs sont **premiers entre eux** : si $2 \mid N$ et $3 \mid N$, alors $N$ est multiple de $6$ (si $N = 2k$ et $3 \mid 2k$, alors $3 \mid k$ car $3$ ne divise pas $2$, donc $6 \mid N$). En revanche, tester « divisible par $2$ et par $4$ » ne donne pas la divisibilité par $8$ : $4$ est divisible par $2$ et par $4$, pas par $8$.

**Application aux dates : les jours de la semaine.** Une semaine compte $7$ jours, donc les jours se répètent modulo $7$. Une année ordinaire de $365$ jours décale le jour de la semaine de $365 \equiv 1 \pmod 7$ ; une année bissextile de $366$ jours le décale de $366 \equiv 2 \pmod 7$. (Une année est bissextile si elle est divisible par $4$, sauf si elle est divisible par $100$ sans l'être par $400$.)

**Exemple rédigé.** Le $1^{\text{er}}$ janvier $2026$ est un jeudi. Quel jour de la semaine est le $26$ décembre $2026$ ? Comptons les jours écoulés depuis le $1^{\text{er}}$ janvier : le $26$ décembre est le $360^{\text{e}}$ jour de l'année (mois par mois : $31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 31 + 30 + 26 = 360$), donc il s'est écoulé $359$ jours. Or $359 = 7 \times 51 + 2$, donc $359 \equiv 2 \pmod 7$. Deux jours après un jeudi vient un samedi. Le $26$ décembre $2026$ est donc un **samedi**. On en déduit aussi que le $1^{\text{er}}$ janvier $2027$ (décalage de $365 \equiv 1 \pmod 7$ jour) est un vendredi, que le $1^{\text{er}}$ janvier $2028$ est un samedi, et que le $1^{\text{er}}$ janvier $2029$ est un lundi (décalage de $2$ jours, car $2028$ est bissextile).

**Application aux contrôles de calcul : la preuve par $9$.** Puisque $N$ est congru à la somme de ses chiffres modulo $9$, le reste modulo $9$ d'un produit est le produit des restes modulo $9$. Pour vérifier le produit $17 \times 23 = 391$ : côté facteurs, $17 \equiv 8$ et $23 \equiv 5 \pmod 9$, donc le produit doit être congru à $8 \times 5 = 40 \equiv 4 \pmod 9$. Côté résultat, $3 + 9 + 1 = 13 \equiv 4 \pmod 9$. Le contrôle est positif. Attention : la preuve par $9$ ne détecte que les erreurs qui modifient le résultat modulo $9$ ; elle ne remplace pas un calcul exact.

> **Remarque.** Le critère pour $7$ et $13$ repose sur $1001 = 7 \times 11 \times 13$ : il est présenté dans l'approfondissement.`,
      },
      {
        title: "7. Résolution de ax ≡ b (mod n) et premiers systèmes de congruences",
        kind: "cours",
        body: r`Soit $n \ge 2$. On cherche les entiers $x$ tels que
$$a x \equiv b \pmod{n},$$
où $a, b \in \mathbb{Z}$ sont donnés. C'est une **équation linéaire de congruence**. Rappelons que deux entiers $a$ et $n$ sont **premiers entre eux** lorsque leur seul diviseur commun positif est $1$ ; on note $\operatorname{PGCD}(a,n) = 1$. L'étude générale du PGCD fait l'objet du chapitre suivant.

**Définition (inverse modulo $n$).** Un entier $u$ est un **inverse de $a$ modulo $n$** si $a u \equiv 1 \pmod{n}$. Si un tel $u$ existe, il est unique modulo $n$.

**Démonstration de l'unicité.** Supposons $a u \equiv 1 \pmod n$ et $a u' \equiv 1 \pmod n$. Alors
$$u \equiv u \times 1 \equiv u (a u') = (a u) u' \equiv 1 \times u' = u' \pmod{n}.$$
Il y a donc au plus un inverse modulo $n$.

**Théorème (existence de l'inverse, admis ici).** Soit $a \in \mathbb{Z}$ et $n \ge 2$. L'entier $a$ possède un inverse modulo $n$ si, et seulement si $\operatorname{PGCD}(a,n) = 1$. Nous démontrerons ce théorème au chapitre suivant à l'aide du théorème de Bézout ; en pratique, on trouve l'inverse par tâtonnement pour un petit $n$, ou par l'algorithme d'Euclide étendu pour un grand $n$.

**Théorème (résolution de $ax \equiv b \pmod n$).** Posons $d = \operatorname{PGCD}(a,n)$.
- Si $d \nmid b$, l'équation $a x \equiv b \pmod n$ n'a **aucune** solution.
- Si $d \mid b$, l'équation est équivalente à
$$\frac{a}{d}\, x \equiv \frac{b}{d} \pmod{\frac{n}{d}},$$
et comme $\operatorname{PGCD}\left(\frac{a}{d}, \frac{n}{d}\right) = 1$, elle admet une **unique** solution $x_0$ modulo $\frac{n}{d}$. Les solutions modulo $n$ sont alors les $d$ entiers
$$x_0, \quad x_0 + \frac{n}{d}, \quad x_0 + 2\frac{n}{d}, \quad \dots, \quad x_0 + (d-1)\frac{n}{d}.$$
Toutes les solutions dans $\mathbb{Z}$ sont $x \equiv x_0 \pmod{\frac{n}{d}}$.

**Démonstration.** Si $ax \equiv b \pmod n$, alors $d$ divise $ax$ (car $d \mid a$) et $d$ divise $n$, donc $d$ divise $b = ax - (ax - b)$ : la condition $d \mid b$ est nécessaire. Supposons-la vérifiée et écrivons $a = d a'$, $b = d b'$, $n = d n'$. Alors, pour tout $x$,
$$a x \equiv b \pmod{n} \iff n \mid (a x - b) \iff d n' \mid d(a' x - b') \iff n' \mid (a' x - b').$$
La dernière équivalence est immédiate : diviser par l'entier non nul $d$ conserve la propriété de divisibilité. On est donc ramené à $a' x \equiv b' \pmod{n'}$ avec $\operatorname{PGCD}(a', n') = 1$ : $a'$ y admet un inverse $u$, et $x \equiv u b' \pmod{n'}$. Les $d$ entiers $x_0 + j n'$ pour $0 \le j \le d - 1$ sont congrus à $x_0$ modulo $n'$ et donnent exactement les $d$ restes modulo $n = d n'$ congrus à $x_0$ modulo $n'$. $\square$

**Exemples rédigés.**
- **$3x \equiv 5 \pmod 7$.** Ici $d = 1$. L'inverse de $3$ modulo $7$ est $5$, car $3 \times 5 = 15 \equiv 1 \pmod 7$. Donc $x \equiv 5 \times 5 = 25 \equiv 4 \pmod 7$. Vérification : $3 \times 4 = 12 \equiv 5 \pmod 7$. La solution est $x \equiv 4 \pmod 7$.
- **$5x \equiv 7 \pmod{12}$.** L'inverse de $5$ modulo $12$ est $5$ (car $5 \times 5 = 25 \equiv 1$), donc $x \equiv 5 \times 7 = 35 \equiv 11 \pmod{12}$. Vérification : $5 \times 11 = 55 = 4 \times 12 + 7$.
- **$6x \equiv 4 \pmod{10}$.** Ici $d = \operatorname{PGCD}(6,10) = 2$, qui divise $4$. En divisant par $2$ : $3x \equiv 2 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc $x \equiv 4 \pmod 5$. Les solutions modulo $10$ sont $x \equiv 4 \pmod{10}$ et $x \equiv 9 \pmod{10}$. Vérification : $6 \times 4 = 24 \equiv 4$ et $6 \times 9 = 54 \equiv 4 \pmod{10}$.
- **$8x \equiv 6 \pmod{14}$.** $d = 2$ divise $6$ ; en divisant par $2$ : $4x \equiv 3 \pmod 7$. L'inverse de $4$ modulo $7$ est $2$ ($4 \times 2 = 8 \equiv 1$), donc $x \equiv 6 \pmod 7$. Les solutions modulo $14$ sont $x \equiv 6 \pmod{14}$ et $x \equiv 13 \pmod{14}$.
- **$4x \equiv 3 \pmod 6$.** $d = 2$ ne divise pas $3$ : aucune solution. En effet $4x$ est toujours pair, donc $4x \equiv 3 \pmod 6$ (qui impose la parité de $3$) est impossible.

**Systèmes de deux congruences.** Pour résoudre un système
$$\begin{cases} x \equiv a_1 \pmod{n_1} \\ x \equiv a_2 \pmod{n_2} \end{cases}$$
on écrit $x = a_1 + n_1 k$ avec $k \in \mathbb{Z}$, on reporte dans la seconde congruence :
$$n_1 k \equiv a_2 - a_1 \pmod{n_2},$$
et l'on applique le théorème précédent. On obtient soit aucune solution, soit une condition $k \equiv k_0 \pmod{n_2/d}$ (avec $d = \operatorname{PGCD}(n_1, n_2)$), d'où $x \equiv a_1 + n_1 k_0 \pmod{\operatorname{PPCM}(n_1,n_2)}$. Lorsque $n_1$ et $n_2$ sont premiers entre eux, il y a toujours une unique solution modulo $n_1 n_2$ : c'est le théorème des restes chinois, étudié dans l'approfondissement.

**Exemples rédigés.**
- **$\begin{cases} x \equiv 2 \pmod 3 \\ x \equiv 3 \pmod 5 \end{cases}$** On pose $x = 2 + 3k$. La seconde donne $2 + 3k \equiv 3 \pmod 5$, soit $3k \equiv 1 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc $k \equiv 2 \pmod 5$. Ainsi $x = 2 + 3(2 + 5m) = 8 + 15m$ : la solution est $x \equiv 8 \pmod{15}$. Vérification : $8 \equiv 2 \pmod 3$ et $8 \equiv 3 \pmod 5$.
- **$\begin{cases} x \equiv 1 \pmod 4 \\ x \equiv 2 \pmod 6 \end{cases}$** En réduisant modulo $2$ (qui divise $4$ et $6$), la première donne $x \equiv 1 \pmod 2$ et la seconde $x \equiv 0 \pmod 2$ : c'est contradictoire. Le système n'a aucune solution.
- **$\begin{cases} x \equiv 3 \pmod 4 \\ x \equiv 1 \pmod 6 \end{cases}$** Les deux congruences donnent $x \equiv 1 \pmod 2$ modulo $2$ : elles sont compatibles. Posons $x = 3 + 4k$. Alors $3 + 4k \equiv 1 \pmod 6$, soit $4k \equiv -2 \equiv 4 \pmod 6$. En divisant par $2$ : $2k \equiv 2 \pmod 3$, soit $k \equiv 1 \pmod 3$. Donc $x = 3 + 4(1 + 3m) = 7 + 12m$ : la solution est $x \equiv 7 \pmod{12}$. Vérification : $7 \equiv 3 \pmod 4$ et $7 \equiv 1 \pmod 6$.

> **Bilan.** Pour résoudre $ax \equiv b \pmod n$ : calculer $d = \operatorname{PGCD}(a,n)$ ; si $d \nmid b$, conclure à l'absence de solution ; sinon, diviser $a$, $b$ et $n$ par $d$, puis inverser $a/d$ modulo $n/d$ et revenir modulo $n$ en ajoutant les $d$ classes.`,
      },
      {
        title: "8. Divisions euclidiennes et divisibilité d'expressions : disjonction de cas",
        kind: "cours",
        body: r`Comment démontrer que, pour tout entier $n$, l'entier $n^3 - n$ est divisible par $6$, ou que $n^2 + 1$ n'est jamais divisible par $4$ ? Le calcul littéral ne suffit pas : il faut exploiter le fait que $n$ est un entier, donc qu'il ressemble à l'un des restes d'une division euclidienne.

**Principe (test sur les restes).** Soit $N \ge 2$ et $P \in \mathbb{Z}[X]$ un polynôme à coefficients entiers. Pour connaître $P(n)$ modulo $N$, il suffit de connaître $n$ modulo $N$ : si $n \equiv r \pmod N$, alors $P(n) \equiv P(r) \pmod N$ (section 4). Par conséquent :
- pour montrer que $N \mid P(n)$ pour tout $n \in \mathbb{Z}$, il suffit de vérifier que $N \mid P(r)$ pour chacun des $N$ restes $r \in \{0, 1, \dots, N-1\}$ ;
- plus généralement, si $P(n)$ modulo $N$ ne dépend que de $n$ modulo un entier $m$, il suffit de tester les $m$ restes modulo $m$.

Cette vérification **finie** est une démonstration complète : tout entier $n$ est congru à l'un des restes testés, et la compatibilité des congruences avec les polynômes transporte le résultat à $n$. On peut aussi réduire le nombre de cas en raisonnant par parité ($n = 2k$ ou $n = 2k+1$) ou en testant seulement les résidus utiles.

**Exemple 1 (carrés modulo $4$).** Montrons que pour tout $n \in \mathbb{Z}$, $n^2 \equiv 0$ ou $1 \pmod 4$.
- Si $n \equiv 0 \pmod 4$ ou $n \equiv 2 \pmod 4$, alors $n \equiv 0 \pmod 2$, donc $n^2 \equiv 0 \pmod 4$.
- Si $n \equiv 1$ ou $3 \pmod 4$, alors $n \equiv 1 \pmod 2$, écrivons $n = 2k+1$ : $n^2 = 4k^2 + 4k + 1 \equiv 1 \pmod 4$.
Ainsi les carrés modulo $4$ sont exactement $0$ et $1$. On peut présenter les calculs sous forme de liste : $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 \equiv 0$, $3^2 \equiv 1 \pmod 4$.

**Conséquences immédiates.**
- $n^2 + 1 \equiv 1$ ou $2 \pmod 4$ : donc $4$ ne divise jamais $n^2 + 1$.
- Modulo $3$, les carrés sont $0$ et $1$ (car $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 \equiv 1$), donc $n^2 + 1 \equiv 1$ ou $2 \pmod 3$ : $3$ ne divise jamais $n^2 + 1$.
- Modulo $8$, les carrés sont $0, 1, 4$ : si $n$ est pair, $n^2 \equiv 0$ ou $4 \pmod 8$ ; si $n$ est impair, $n^2 \equiv 1 \pmod 8$. En particulier, $n^2 - 1$ est divisible par $8$ pour tout $n$ impair.

**Exemple 2 (cubes modulo $9$).** Les cubes des neuf restes modulo $9$ valent :
- $0^3 \equiv 0$, $1^3 \equiv 1$, $2^3 = 8 \equiv 8 \pmod 9$ ;
- $3^3 = 27 \equiv 0$, $4^3 = 64 \equiv 1$, $5^3 = 125 \equiv 8 \pmod 9$ ;
- $6^3 = 216 \equiv 0$, $7^3 = 343 \equiv 1$, $8^3 = 512 \equiv 8 \pmod 9$.
Donc tout cube est congru à $0$, $1$ ou $-1$ modulo $9$, et jamais à $2$ ni à $4$ : l'équation $n^3 \equiv 2 \pmod 9$ n'a aucune solution.

**Exemple 3 ($n^3 - n$ divisible par $6$).**
- Modulo $2$ : $n \equiv 0$ donne $n^3 - n \equiv 0$ ; $n \equiv 1$ donne $1 - 1 = 0$. Donc $2 \mid (n^3 - n)$.
- Modulo $3$ : $n \equiv 0$ donne $0$ ; $n \equiv 1$ donne $0$ ; $n \equiv 2 \equiv -1$ donne $(-1)^3 - (-1) = 0$. Donc $3 \mid (n^3 - n)$.
- Comme $2$ et $3$ sont premiers entre eux, $6 \mid (n^3 - n)$. (Autre rédaction : $n^3 - n = (n-1)n(n+1)$ est un produit de trois entiers consécutifs.)

**Exemple 4 (produits d'entiers consécutifs).**
- $n(n+1)$ est pair : parmi deux entiers consécutifs, l'un est pair.
- $n(n+1)(n+2)$ est divisible par $6$ : parmi trois entiers consécutifs, l'un est divisible par $3$ et l'un au moins est pair ; comme $2$ et $3$ sont premiers entre eux, le produit est divisible par $6$.
- $n(n+1)(n+2)(n+3)$ est divisible par $24$ : parmi quatre entiers consécutifs, deux sont pairs, et l'un d'eux est divisible par $4$ (deux nombres pairs consécutifs sont $2k$ et $2k+2$, l'un des deux est divisible par $4$) ; le produit est divisible par $8$. Il est aussi divisible par $3$ (un des quatre entiers l'est). Comme $\operatorname{PGCD}(8,3) = 1$, il est divisible par $24$.

**Exemple 5 (table de résidus et absence de solution).** Montrons que $5$ ne divise jamais $n^2 + n + 1$. Calculons modulo $5$ :
- $n \equiv 0$ : $1$ ; $n \equiv 1$ : $3$ ; $n \equiv 2$ : $4 + 2 + 1 = 7 \equiv 2$ ; $n \equiv 3$ : $9 + 3 + 1 = 13 \equiv 3$ ; $n \equiv 4$ : $16 + 4 + 1 = 21 \equiv 1$.
Les valeurs modulo $5$ sont $1, 3, 2, 3, 1$ : aucune n'est nulle, donc $5 \nmid (n^2 + n + 1)$ pour tout $n$. (Pour $n \equiv 4$, on pouvait aussi utiliser $n^2 + n + 1 \equiv 16 + 4 + 1 = 21 \equiv 1$.)

**Exemple 6 (résolution d'une congruence polynomiale).** Cherchons les entiers $n$ tels que $n^3 \equiv 1 \pmod 7$. Calculons le cube de chaque reste modulo $7$ : $0^3 \equiv 0$, $1^3 \equiv 1$, $2^3 = 8 \equiv 1$, $3^3 = 27 \equiv 6$, $4^3 = 64 \equiv 1$, $5^3 = 125 \equiv 6$, $6^3 \equiv (-1)^3 = -1 \equiv 6$. Les solutions sont donc $n \equiv 1, 2$ ou $4 \pmod 7$.

> **Méthode.** Pour étudier une expression polynomiale modulo $N$ : (1) choisir le module de travail ; (2) réduire les cas de façon exhaustive ($n$ pair/impair, ou les $N$ restes) ; (3) faire un tableau de valeurs si nécessaire ; (4) conclure explicitement pour tout $n$ grâce à la compatibilité des congruences avec les polynômes. Ne jamais se contenter de « quelques essais » sans justifier que tous les cas sont couverts.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre congruence et égalité.** $7 \equiv 1 \pmod 3$ ne signifie pas $7 = 1$. Une congruence ne donne une information que modulo $n$ ; on ne l'utilise jamais pour conclure une égalité dans $\mathbb{Z}$.
- **Se tromper sur le signe du reste.** Le reste de $-17$ par $5$ est $3$ (car $-17 = 5 \times (-4) + 3$), pas $-2$. Le reste est toujours un entier de $\{0, 1, \dots, b-1\}$.
- **Écrire qu'un nombre est congru à un reste non normalisé sans conclure.** $2026 \equiv 10 \pmod 9$ est vrai, mais la réponse attendue est le reste $1$ : il faut toujours ramener le représentant dans $\{0, \dots, n-1\}$.
- **Simplifier une congruence par un facteur commun.** $2 \times 3 \equiv 2 \times 0 \pmod 6$ est vrai, mais $3 \equiv 0 \pmod 6$ est faux. On ne divise une congruence par $c$ que si $\operatorname{PGCD}(c,n) = 1$.
- **Croire que $a^2 \equiv b^2 \pmod n$ entraîne $a \equiv b \pmod n$.** Modulo $8$, $3^2 \equiv 1^2$ mais $3 \not\equiv 1 \pmod 8$.
- **Réduire l'exposant modulo $n$ au lieu de la période.** Pour $2^{2026} \pmod 9$, réduire l'exposant modulo $9$ donne $2$, alors que la période est $6$ et le reste vaut $7$.
- **Appliquer le petit théorème de Fermat avec un module non premier ou une base multiple de $p$.** Modulo $9$, $2^8 = 256 \equiv 4 \not\equiv 1$ ; modulo $7$, $7^{2026} \equiv 0$ et non $1$.
- **Oublier les hypothèses de Gauss.** « $a \mid bc$ donc $a \mid b$ ou $a \mid c$ » est faux sans hypothèse : $6 \mid 4 \times 9$ mais $6 \nmid 4$ et $6 \nmid 9$. Il faut $\operatorname{PGCD}(a,b) = 1$ ou $\operatorname{PGCD}(a,c) = 1$.
- **Se tromper dans les critères de divisibilité.** Pour $4$ ou $25$, on regarde les **deux** derniers chiffres (pas seulement le dernier). Pour $11$, la somme alternée part du chiffre des unités avec le signe $+$ ; l'oublier change le signe du résultat.
- **Conclure trop vite pour un critère composé.** Être divisible par $2$ et par $4$ ne donne pas la divisibilité par $8$ ; être divisible par $3$ et par $6$ ne donne pas la divisibilité par $18$ sans vérifier la coprimalité des facteurs.
- **Oublier des cas dans une disjonction.** Pour étudier $n^2 \pmod 4$, il faut traiter les quatre restes (ou les deux parités) ; pour $n^2 \pmod 8$, les parités ne suffisent pas, il faut distinguer $n \equiv 0, 2, 4, 6$ ou utiliser $n = 2k$ avec la parité de $k$.
- **Publier une réponse non vérifiée.** Dans une équation $ax \equiv b \pmod n$, on vérifie toujours la solution trouvée en la réinjectant dans la congruence initiale.

> **Réflexe.** Avant de conclure, relis chaque ligne en te demandant : « Quel module ? Quel reste normalisé ? Quelle hypothèse de coprimalité ? »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent le strict programme obligatoire, mais ils sont classiques dans les DS des grands lycées, aux olympiades et dans les premiers chapitres des licences scientifiques. Chaque résultat est démontré, ou clairement signalé comme admis avec renvoi au chapitre suivant.

**A. Écriture en base $b$ et division euclidienne répétée.** Soit $b \ge 2$. Tout entier $N \ge 0$ s'écrit de manière unique $N = c_k b^k + \cdots + c_1 b + c_0$ avec $c_i \in \{0, 1, \dots, b-1\}$. On obtient les chiffres par divisions euclidiennes successives : $N = b q_1 + c_0$, puis $q_1 = b q_2 + c_1$, etc., jusqu'à obtenir un quotient nul. *Exemple.* En base $2$, $2026 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2$, donc $2026 = (11111101010)_2$. En base $b$, $N \equiv c_0 \pmod b$ et plus généralement $N \equiv c_k b^k + \cdots + c_0$ ; si $b \equiv 1 \pmod d$, alors $N \equiv \sum c_i \pmod d$ : le critère de la somme des chiffres en base $10$ est un cas particulier de cette règle ($10 \equiv 1 \pmod 9$).

**B. Critères de divisibilité par $7$, $11$ et $13$.** On remarque que
$$1001 = 7 \times 11 \times 13, \qquad \text{donc} \qquad 1000 \equiv -1 \pmod 7, \quad 1000 \equiv -1 \pmod{11}, \quad 1000 \equiv -1 \pmod{13}.$$
Écrivons $N$ en blocs de trois chiffres à partir des unités : $N = B_0 + 1000 B_1 + 1000^2 B_2 + \cdots$, où chaque $B_i \in \{0, 1, \dots, 999\}$. Alors, modulo $7$, $11$ et $13$,
$$N \equiv B_0 - B_1 + B_2 - B_3 + \cdots.$$
*Exemple.* Pour $N = 123\,456$, les blocs sont $B_0 = 456$ et $B_1 = 123$, donc $N \equiv 456 - 123 = 333$. Or $333 = 7 \times 47 + 4 = 11 \times 30 + 3 = 13 \times 25 + 8$. Ainsi $123\,456 \equiv 4 \pmod 7$, $\equiv 3 \pmod{11}$ et $\equiv 8 \pmod{13}$. (Le critère modulo $11$ redonne bien la somme alternée des chiffres : $6 - 5 + 4 - 3 + 2 - 1 = 3$.)

**C. Existence d'une période pour les puissances.** Soit $a \in \mathbb{Z}$ et $n \ge 2$ avec $\operatorname{PGCD}(a,n) = 1$. Considérons les $n+1$ entiers $a^0, a^1, \dots, a^n$. Il n'y a que $n$ restes possibles modulo $n$ : par le **principe des tiroirs**, deux d'entre eux ont le même reste : $a^i \equiv a^j \pmod n$ avec $0 \le i < j \le n$. Alors $n \mid a^i(a^{j-i} - 1)$. Comme $\operatorname{PGCD}(a,n) = 1$, on a aussi $\operatorname{PGCD}(a^i, n) = 1$, et le théorème de Gauss (chapitre suivant) permet de simplifier par $a^i$ :
$$a^{j-i} \equiv 1 \pmod n, \qquad 1 \le j - i \le n.$$
Il existe donc bien un entier $k \ge 1$ tel que $a^k \equiv 1 \pmod n$ : la suite des restes de $a^m$ est **périodique de période $k$ dès le départ**. Le plus petit de ces $k$ est l'**ordre de $a$ modulo $n$**. Si $a^k \equiv 1 \pmod n$ et si $m = qk + s$ avec $0 \le s < k$, alors $a^m \equiv a^s \pmod n$.

**D. Le petit théorème de Fermat (ouverture).** Soit $p$ un nombre premier.
- Pour tout entier $a$, $a^p \equiv a \pmod p$.
- Si $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$.

*Démonstration du premier point.* On raisonne par récurrence sur $a \ge 0$. Pour $a = 0$, $0^p = 0$. Supposons $a^p \equiv a \pmod p$. La formule du binôme donne
$$(a+1)^p = a^p + 1 + \sum_{k=1}^{p-1} \binom{p}{k} a^k.$$
Or, pour $1 \le k \le p-1$, on a $k!\binom{p}{k} = p(p-1)\cdots(p-k+1)$. Le membre de droite est divisible par $p$, tandis que $k!$ ne l'est pas (tous ses facteurs sont strictement inférieurs à $p$). Par le lemme d'Euclide (conséquence du théorème de Gauss), $p \mid \binom{p}{k}$. Chaque terme de la somme est donc divisible par $p$, et $(a+1)^p \equiv a^p + 1 \equiv a + 1 \pmod p$. L'hérédité est acquise, donc $a^p \equiv a \pmod p$ pour tout $a \ge 0$. Pour $a < 0$, on écrit $a = -b$ avec $b > 0$ ; comme $p$ est premier, $p$ est impair (sauf $p = 2$, où $a^2 \equiv a \pmod 2$ se vérifie directement), donc $(-b)^p = -b^p \equiv -b = a \pmod p$.

*Démonstration du second point.* Si $p \nmid a$, on écrit $a^p - a = a(a^{p-1} - 1)$. Le premier point donne $p \mid a(a^{p-1}-1)$. Comme $p$ est premier et ne divise pas $a$, le lemme d'Euclide donne $p \mid a^{p-1} - 1$, c'est-à-dire $a^{p-1} \equiv 1 \pmod p$. $\square$

**Conséquence pratique.** Si $p$ est premier et $p \nmid a$, on peut réduire l'exposant $m$ modulo $p-1$ dans $a^m \pmod p$ : si $m \equiv s \pmod{p-1}$ avec $0 \le s < p-1$, alors $a^m \equiv a^s \pmod p$ (avec la convention $a^0 = 1$). *Exemples.* $3^6 \equiv 1 \pmod 7$ ; $2^{1000} \pmod 7$ : $1000 = 6 \times 166 + 4$, donc $2^{1000} \equiv 2^4 = 16 \equiv 2 \pmod 7$ ; $5^{2026} \pmod 7$ : $2026 = 6 \times 337 + 4$, donc $5^{2026} \equiv 5^4 = 625 \equiv 2 \pmod 7$ (car $625 = 7 \times 89 + 2$). *Contre-exemple si $p$ n'est pas premier.* $2^8 = 256 \equiv 4 \not\equiv 1 \pmod 9$ : l'exposant $8 = 9 - 1$ ne donne pas $1$ modulo $9$. *Contre-exemple si $p \mid a$.* $7^{2026} \equiv 0 \pmod 7$ et non $1$ : on ne réduit l'exposant modulo $p-1$ que si $p \nmid a$.

**E. Inverse modulo un nombre premier par Fermat.** Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$ s'écrit $a \times a^{p-2} \equiv 1 \pmod p$ : l'inverse de $a$ modulo $p$ est $a^{p-2}$. *Exemple.* L'inverse de $3$ modulo $7$ est $3^5 = 243$. Or $243 = 7 \times 34 + 5$, donc l'inverse est $5$ ; on vérifie $3 \times 5 = 15 \equiv 1 \pmod 7$.

**F. Le théorème des restes chinois.** Soient $n_1, n_2, \dots, n_k$ des entiers $\ge 2$ **deux à deux premiers entre eux** ($\operatorname{PGCD}(n_i, n_j) = 1$ pour $i \ne j$), et $a_1, \dots, a_k \in \mathbb{Z}$. Le système
$$\begin{cases} x \equiv a_1 \pmod{n_1} \\ x \equiv a_2 \pmod{n_2} \\ \quad \vdots \\ x \equiv a_k \pmod{n_k} \end{cases}$$
admet une unique solution modulo $N = n_1 n_2 \cdots n_k$.

*Démonstration.* Posons $N_i = N / n_i$. Pour $i \ne j$, $n_j \mid N_i$. Comme $\operatorname{PGCD}(n_i, N_i) = 1$, $N_i$ possède un inverse $u_i$ modulo $n_i$ (théorème de Bézout, chapitre suivant). Posons
$$x = a_1 N_1 u_1 + a_2 N_2 u_2 + \cdots + a_k N_k u_k.$$
Modulo $n_j$, tous les termes d'indice $i \ne j$ sont nuls (car $n_j \mid N_i$), et le terme d'indice $j$ vaut $a_j N_j u_j \equiv a_j \times 1 = a_j \pmod{n_j}$. Donc $x$ est solution. Si $x'$ est une autre solution, alors $n_i \mid (x - x')$ pour tout $i$. Comme les $n_i$ sont deux à deux premiers entre eux, le théorème de Gauss, appliqué successivement, donne $n_1 n_2 \cdots n_k \mid (x - x')$ : ainsi $x \equiv x' \pmod N$. $\square$

*Exemple.* Résolvons
$$\begin{cases} x \equiv 2 \pmod 3 \\ x \equiv 3 \pmod 5 \\ x \equiv 2 \pmod 7 \end{cases}$$
Par substitution : $x = 2 + 3k$, et $2 + 3k \equiv 3 \pmod 5$ donne $3k \equiv 1 \pmod 5$, donc $k \equiv 2 \pmod 5$ (inverse de $3$ : $2$). Ainsi $x = 8 + 15m$. La troisième congruence donne $8 + 15m \equiv 2 \pmod 7$, soit $1 + m \equiv 2 \pmod 7$, donc $m \equiv 1 \pmod 7$. Finalement $x = 8 + 15(1 + 7q) = 23 + 105q$, d'où $x \equiv 23 \pmod{105}$. Vérification : $23 \equiv 2 \pmod 3$, $23 \equiv 3 \pmod 5$, $23 \equiv 2 \pmod 7$. Avec la formule du théorème : $N = 105$, $N_1 = 35 \equiv 2 \pmod 3$ d'inverse $2$, $N_2 = 21 \equiv 1 \pmod 5$ d'inverse $1$, $N_3 = 15 \equiv 1 \pmod 7$ d'inverse $1$, d'où $x \equiv 2 \times 35 \times 2 + 3 \times 21 \times 1 + 2 \times 15 \times 1 = 140 + 63 + 30 = 233 \equiv 23 \pmod{105}$.

*Cas de deux modules non premiers entre eux.* Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ admet des solutions si et seulement si $a \equiv b \pmod{\operatorname{PGCD}(m,n)}$ ; les solutions sont alors uniques modulo $\operatorname{PPCM}(m,n)$. C'est exactement le critère utilisé dans les exemples de la section 7.

**G. Une application élégante : $30 \mid (n^5 - n)$ pour tout $n$.** Montrons que $n^5 - n$ est divisible par $2$, par $3$ et par $5$.
- Modulo $2$ : $n^5 \equiv n \pmod 2$ (tout entier vérifie $n^2 \equiv n$).
- Modulo $3$ : $n^3 \equiv n \pmod 3$, donc $n^5 = n^3 \cdot n^2 \equiv n \cdot n^2 = n^3 \equiv n \pmod 3$.
- Modulo $5$ : c'est le petit théorème de Fermat, $n^5 \equiv n \pmod 5$.
Ainsi $2$, $3$ et $5$ divisent $n^5 - n$. Comme ces nombres sont deux à deux premiers entre eux, $2 \times 3 \times 5 = 30$ divise $n^5 - n$. On peut vérifier par exemple $2^5 - 2 = 30$, $3^5 - 3 = 240 = 30 \times 8$.

> **Conseil LLG.** Entraîne-toi à démontrer le petit théorème de Fermat et le théorème des restes chinois au tableau, sans notes. Ces deux théorèmes reviennent presque chaque année dans les DS et les oraux blancs, et leur rédaction vaut souvent plusieurs points.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Division euclidienne.**
- Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$ : il existe un unique couple $(q,r)$ avec $a = b q + r$ et $0 \le r < b$.
- $b \mid a \iff$ le reste de la division de $a$ par $b$ est $0$.
- Pour $a < 0$, le reste reste positif : $-17 = 5 \times (-4) + 3$.

**Divisibilité.**
- $a \mid b \iff \exists k \in \mathbb{Z},\ b = a k$ (avec $a \ne 0$).
- Si $a \mid b$ et $b \mid c$, alors $a \mid c$.
- Si $a \mid b$ et $a \mid c$, alors $a \mid (b u + c v)$ pour tous $u, v \in \mathbb{Z}$.

**Congruences.**
- $a \equiv b \pmod n \iff n \mid (a - b) \iff a = b + k n$ ($k \in \mathbb{Z}$) $\iff$ $a$ et $b$ ont le même reste modulo $n$.
- Si $a \equiv b \pmod n$ et $c \equiv d \pmod n$ : $a + c \equiv b + d$, $a - c \equiv b - d$, $ac \equiv bd \pmod n$.
- Si $a \equiv b \pmod n$ et $k \in \mathbb{N}^*$ : $a^k \equiv b^k \pmod n$.
- Si $P \in \mathbb{Z}[X]$ et $a \equiv b \pmod n$ : $P(a) \equiv P(b) \pmod n$.
- Pas de division en général : $ac \equiv bc \pmod n$ ne donne $a \equiv b \pmod n$ que si $\operatorname{PGCD}(c,n) = 1$.
- $m \mid n$ et $a \equiv b \pmod n \Rightarrow a \equiv b \pmod m$.

**Puissances.**
- Si $a^k \equiv 1 \pmod n$, alors $a^{qk+s} \equiv a^s \pmod n$ pour $0 \le s < k$.
- Si $a^k \equiv -1 \pmod n$, alors $a^{qk+s} \equiv (-1)^q a^s \pmod n$.
- On réduit l'exposant modulo la période $k$, jamais modulo $n$.
- Cycles : $2^m \pmod 7$ : $2, 4, 1$ (période $3$) ; $2^m \pmod{10}$ : $2, 4, 8, 6$ (période $4$) ; $3^m \pmod{10}$ : $3, 9, 7, 1$ (période $4$).

**Critères de divisibilité.**
- $2$ : dernier chiffre pair ; $5$ : dernier chiffre $0$ ou $5$ ; $10$ : dernier chiffre $0$.
- $4$ : les deux derniers chiffres forment un multiple de $4$ ; $25$ : les deux derniers chiffres forment $00, 25, 50$ ou $75$.
- $3$ et $9$ : somme des chiffres divisible par $3$ (resp. $9$), car $10 \equiv 1 \pmod 9$.
- $11$ : somme alternée des chiffres (en partant des unités avec $+$) divisible par $11$, car $10 \equiv -1 \pmod{11}$.
- $7$, $11$, $13$ : blocs de trois chiffres en alternant les signes, car $1001 = 7 \times 11 \times 13$.
- Pour un produit de facteurs premiers entre eux : $6 = 2 \times 3$, $12 = 3 \times 4$, $15 = 3 \times 5$.

**Équations de congruence.**
- $a$ est inversible modulo $n$ si et seulement si $\operatorname{PGCD}(a,n) = 1$ ; l'inverse est unique modulo $n$.
- $a x \equiv b \pmod n$ : soit $d = \operatorname{PGCD}(a,n)$. Si $d \nmid b$, aucune solution. Si $d \mid b$, on divise par $d$ et on obtient une unique solution modulo $n/d$, soit $d$ solutions modulo $n$.
- Système : substitution $x = a_1 + n_1 k$ ; si $\operatorname{PGCD}(n_1,n_2) = 1$, unique solution modulo $n_1 n_2$ (restes chinois).

**Résultats d'approfondissement.**
- Petit théorème de Fermat : $p$ premier $\Rightarrow$ $a^p \equiv a \pmod p$ pour tout $a$ ; si $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$.
- Inverse modulo $p$ premier : si $p \nmid a$, $a^{-1} \equiv a^{p-2} \pmod p$.
- Restes chinois : si les $n_i$ sont deux à deux premiers entre eux, le système $x \equiv a_i \pmod{n_i}$ a une unique solution modulo $\prod n_i$.
- Pour tout $n \in \mathbb{Z}$ : $n(n+1)$ pair, $6 \mid n(n+1)(n+2)$, $24 \mid n(n+1)(n+2)(n+3)$, $6 \mid (n^3 - n)$, $30 \mid (n^5 - n)$.`,
      },
    ],
    methods: [
      {
        title: "Calculer le reste d'une puissance modulo n",
        body: r`1. Réduire la base $a$ modulo $n$ (éventuellement utiliser un représentant négatif pratique).
2. Calculer les puissances successives $a^2, a^3, \dots$ modulo $n$ jusqu'à obtenir $1$, $-1$ ou un reste déjà rencontré ; noter la période $k$ (par exemple $a^k \equiv 1$).
3. Écrire l'exposant $m = q k + s$ avec $0 \le s < k$.
4. Remplacer : si $a^k \equiv 1$, alors $a^m \equiv a^s \pmod n$ ; si $a^k \equiv -1$, alors $a^m \equiv (-1)^q a^s \pmod n$.
5. Donner le **reste normalisé**, compris entre $0$ et $n-1$.

**Exemple.** Reste de $3^{2026}$ modulo $7$.
On a $3^2 = 9 \equiv 2$, $3^3 \equiv 6 \equiv -1 \pmod 7$, donc $3^6 \equiv (-1)^2 = 1 \pmod 7$ : la période est $6$. Or $2026 = 6 \times 337 + 4$. Ainsi
$$3^{2026} \equiv 3^4 = 81 = 7 \times 11 + 4 \equiv 4 \pmod 7.$$
Le reste est $4$. On peut vérifier autrement : $2026 = 3 \times 675 + 1$, donc $3^{2026} \equiv (3^3)^{675} \times 3 \equiv (-1)^{675} \times 3 = -3 \equiv 4 \pmod 7$.`,
      },
      {
        title: "Déterminer le chiffre des unités d'une puissance",
        body: r`1. Le chiffre des unités d'un entier est son reste modulo $10$.
2. Réduire la base modulo $10$ et calculer les chiffres des unités successifs de ses puissances.
3. Repérer la période $k$ : on revient à $1$ (ou à un chiffre déjà vu) au bout de $k$ étapes.
4. Écrire l'exposant $m = q k + s$ avec $0 \le s < k$ (si $s = 0$, on prend le dernier chiffre du cycle).
5. Conclure : le chiffre des unités est le reste correspondant.

**Exemple.** Chiffre des unités de $7^{2026}$.
Les puissances de $7$ modulo $10$ : $7^1 \equiv 7$, $7^2 \equiv 9$, $7^3 \equiv 3$, $7^4 \equiv 1$. La période est $4$. Or $2026 = 4 \times 506 + 2$, donc
$$7^{2026} \equiv 7^2 = 49 \equiv 9 \pmod{10}.$$
Le chiffre des unités de $7^{2026}$ est $9$. Autre exemple : $2^{2026}$ modulo $10$ ; la période est $4$ (cycle $2, 4, 8, 6$), $2026 \equiv 2 \pmod 4$, donc le chiffre des unités est $4$.`,
      },
      {
        title: "Prouver une divisibilité par disjonction de cas",
        body: r`1. Identifier le diviseur $N$ et décomposer $N$ en facteurs premiers (souvent $2$ et $3$, ou $2$ et $4$).
2. Pour chaque facteur premier $p$ (ou puissance de $p$), réduire l'expression modulo $p$ et faire les cas $n \equiv 0, 1, \dots, p-1$.
3. Vérifier que l'expression est nulle modulo chaque facteur.
4. Conclure pour $N$ en utilisant la coprimalité des facteurs (si $a$ et $b$ sont premiers entre eux et divisent $M$, alors $ab \mid M$).

**Exemple.** Montrer que $6$ divise $n(n+1)(2n+1)$ pour tout $n \in \mathbb{Z}$.
- Modulo $2$ : $n(n+1)$ est le produit de deux entiers consécutifs, donc pair ; ainsi $2 \mid n(n+1)(2n+1)$.
- Modulo $3$ : si $n \equiv 0 \pmod 3$, alors $3 \mid n$ ; si $n \equiv 1 \pmod 3$, alors $2n+1 \equiv 3 \equiv 0 \pmod 3$ ; si $n \equiv 2 \pmod 3$, alors $n+1 \equiv 3 \equiv 0 \pmod 3$. Dans tous les cas, $3$ divise le produit.
Comme $2$ et $3$ sont premiers entre eux et divisent $n(n+1)(2n+1)$, le produit $6$ divise $n(n+1)(2n+1)$ pour tout entier $n$.`,
      },
      {
        title: "Résoudre ax ≡ b (mod n)",
        body: r`1. Calculer $d = \operatorname{PGCD}(a,n)$.
2. Si $d \nmid b$, l'équation n'a aucune solution : conclure.
3. Si $d \mid b$, diviser $a$, $b$ et $n$ par $d$ : on obtient $a' x \equiv b' \pmod{n'}$ avec $\operatorname{PGCD}(a',n') = 1$.
4. Trouver l'inverse $u$ de $a'$ modulo $n'$, puis $x_0 \equiv u b' \pmod{n'}$.
5. Revenir modulo $n$ : les $d$ solutions sont $x_0 + j n'$ pour $j = 0, 1, \dots, d-1$. Vérifier au moins une solution.

**Exemple.** Résoudre $8x \equiv 6 \pmod{14}$.
On a $d = \operatorname{PGCD}(8,14) = 2$, et $2 \mid 6$. En divisant par $2$ : $4x \equiv 3 \pmod 7$. L'inverse de $4$ modulo $7$ est $2$, car $4 \times 2 = 8 \equiv 1 \pmod 7$. Donc
$$x \equiv 2 \times 3 = 6 \pmod 7.$$
Modulo $14$, les deux solutions sont $x \equiv 6 \pmod{14}$ et $x \equiv 6 + 7 = 13 \pmod{14}$. Vérification : $8 \times 6 = 48 = 3 \times 14 + 6$ et $8 \times 13 = 104 = 7 \times 14 + 6$.`,
      },
      {
        title: "Trouver l'inverse d'un entier modulo n",
        body: r`1. Vérifier que $\operatorname{PGCD}(a,n) = 1$ ; sinon, il n'y a pas d'inverse.
2. Pour un petit module, calculer les multiples $a, 2a, 3a, \dots$ modulo $n$ jusqu'à obtenir $1$.
3. Pour un grand module, remonter l'algorithme d'Euclide (chapitre suivant) pour écrire $a u + n v = 1$ ; alors $a u \equiv 1 \pmod n$.
4. Ramener $u$ dans $\{1, 2, \dots, n-1\}$ en ajoutant ou retranchant un multiple de $n$.
5. Vérifier le produit $a u$ modulo $n$.

**Exemple.** Inverse de $7$ modulo $26$.
Algorithme d'Euclide : $26 = 3 \times 7 + 5$ ; $7 = 1 \times 5 + 2$ ; $5 = 2 \times 2 + 1$. En remontant :
$$1 = 5 - 2 \times 2 = 5 - 2(7 - 5) = 3 \times 5 - 2 \times 7 = 3(26 - 3 \times 7) - 2 \times 7 = 3 \times 26 - 11 \times 7.$$
Donc $7 \times (-11) \equiv 1 \pmod{26}$. Or $-11 + 26 = 15$, et $0 \le 15 < 26$ : l'inverse de $7$ modulo $26$ est $15$. Vérification : $7 \times 15 = 105 = 4 \times 26 + 1$.`,
      },
      {
        title: "Résoudre un système de congruences",
        body: r`1. Écrire la première congruence sous la forme $x = a_1 + n_1 k$ avec $k \in \mathbb{Z}$.
2. Reporter dans la deuxième : $n_1 k \equiv a_2 - a_1 \pmod{n_2}$.
3. Résoudre cette équation en $k$ : soit $d = \operatorname{PGCD}(n_1,n_2)$. Si $d \nmid (a_2 - a_1)$, il n'y a aucune solution ; sinon $k \equiv k_0 \pmod{n_2/d}$.
4. Remplacer $k = k_0 + (n_2/d)t$ dans $x = a_1 + n_1 k$ pour obtenir $x \equiv x_0 \pmod{\operatorname{PPCM}(n_1,n_2)}$.
5. Vérifier la solution dans les deux congruences de départ.

**Exemple.** Résoudre $\begin{cases} x \equiv 2 \pmod 3 \\ x \equiv 3 \pmod 5 \end{cases}$
On pose $x = 2 + 3k$. La seconde congruence donne $2 + 3k \equiv 3 \pmod 5$, soit $3k \equiv 1 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc $k \equiv 2 \pmod 5$. Ainsi $x = 2 + 3(2 + 5t) = 8 + 15t$, d'où
$$x \equiv 8 \pmod{15}.$$
Vérification : $8 = 2 \times 3 + 2 \equiv 2 \pmod 3$ et $8 = 1 \times 5 + 3 \equiv 3 \pmod 5$.`,
      },
      {
        title: "Utiliser les critères de divisibilité sur un entier",
        body: r`1. Écrire les critères adaptés aux diviseurs à tester : somme des chiffres ($3$, $9$), somme alternée ($11$), deux derniers chiffres ($4$, $25$), dernier chiffre ($2$, $5$).
2. Appliquer chaque critère séparément et noter les restes éventuels.
3. Pour un diviseur composé, vérifier la divisibilité par chaque facteur et s'assurer que les facteurs sont premiers entre eux.
4. Conclure par une phrase listant les diviseurs effectivement vérifiés.

**Exemple.** Que peut-on dire de $N = 123\,456$ ?
- Somme des chiffres : $1 + 2 + 3 + 4 + 5 + 6 = 21$. Donc $3 \mid N$, et $N \equiv 21 \equiv 3 \pmod 9$, donc $9 \nmid N$.
- Somme alternée : $6 - 5 + 4 - 3 + 2 - 1 = 3$, donc $N \equiv 3 \pmod{11}$ et $11 \nmid N$.
- Deux derniers chiffres : $56 = 4 \times 14$, donc $4 \mid N$.
- Dernier chiffre : $6$ est pair, donc $2 \mid N$.
Ainsi $N$ est divisible par $3$, par $4$ et par $2$ ; comme $\operatorname{PGCD}(3,4) = 1$, il est divisible par $12$ (et par $6 = 2 \times 3$). En revanche, $N$ n'est divisible ni par $9$, ni par $11$. Vérification : $123\,456 = 12 \times 10\,288$.`,
      },
    ],
  },
  "exp-arithmetique-bezout": {
    objectives: [
      "Calculer le PGCD de deux entiers à l'aide de l'algorithme d'Euclide et justifier la méthode",
      "Déterminer le PGCD et le PPCM de deux ou plusieurs entiers, et utiliser la relation $\\operatorname{PGCD}(a,b) \\times \\operatorname{PPCM}(a,b) = ab$",
      "Trouver une relation de Bézout par remontée de l'algorithme d'Euclide et l'utiliser pour inverser ou résoudre",
      "Appliquer le théorème de Gauss et ses conséquences en vérifiant soigneusement l'hypothèse de coprimalité",
      "Étudier la primalité d'un entier, utiliser le crible d'Ératosthène et démontrer l'infinité des nombres premiers",
      "Décomposer un entier en produit de facteurs premiers et utiliser la valuation $p$-adique pour calculer PGCD, PPCM et le nombre de diviseurs",
      "Résoudre une équation diophantienne $ax + by = c$ et déterminer ses solutions dans $\\mathbb{N}$",
      "Appliquer le petit théorème de Fermat et le théorème d'Euler au calcul de restes ou d'inverses modulo un entier",
    ],
    sections: [
      {
        title: "Introduction : des restes aux diviseurs communs",
        body: r`Le chapitre précédent a appris à calculer avec les restes modulo $n$. Il en manquait un outil décisif : savoir **simplifier une congruence par un facteur commun**. Pourquoi peut-on écrire $3x \equiv 3y \pmod 7 \Rightarrow x \equiv y \pmod 7$, alors que $6x \equiv 6y \pmod{10}$ n'entraîne pas $x \equiv y \pmod{10}$ ? Parce que dans le premier cas $3$ et $7$ n'ont aucun diviseur commun autre que $1$, et dans le second $6$ et $10$ ont le diviseur commun $2$. Ce chapitre construit la théorie des **diviseurs communs** — PGCD —, celle des **nombres premiers**, et deux théorèmes qui gouvernent toute l'arithmétique : **Bézout** et **Gauss**. Il aboutit à la résolution des équations diophantiennes $ax + by = c$ et au petit théorème de Fermat.

**Pourquoi ce chapitre compte.** C'est le cœur de la spécialité mathématiques expertes : presque tous les problèmes d'arithmétique des concours et des DS des grands lycées reposent sur trois réflexes : (1) remplacer « $d$ divise $a$ et $d$ divise $b$ » par une combinaison linéaire ; (2) remonter l'algorithme d'Euclide pour exhiber des coefficients de Bézout ; (3) vérifier l'hypothèse de coprimalité avant d'appliquer Gauss. Les copies qui négligent cette dernière vérification perdent des points, même lorsque le calcul final est juste.

**Prérequis du chapitre précédent.** Division euclidienne, divisibilité, congruences, compatibilité avec l'addition, la multiplication et les puissances, résolution de $ax \equiv b \pmod n$ lorsque $\operatorname{PGCD}(a,n)$ est connu. On utilisera aussi les puissances et la récurrence.

**Attentes des grands lycées.** Savoir énoncer précisément chaque théorème avec ses hypothèses, démontrer l'algorithme d'Euclide, le théorème de Bézout, le théorème de Gauss et l'unicité de la décomposition en facteurs premiers, et rédiger la résolution complète d'une équation diophantienne (condition d'existence, solution particulière, solution générale, réciproque, conclusion).

**Plan du chapitre.** Sections 1 à 3 : PGCD, nombres premiers entre eux, théorème de Bézout. Sections 4 et 5 : théorème de Gauss, PPCM et relation PGCD–PPCM. Sections 6 et 7 : nombres premiers, crible, décomposition en facteurs premiers et valuation $p$-adique. Section 8 : équations diophantiennes. L'approfondissement présente le petit théorème de Fermat, le théorème d'Euler, l'ordre de $a$ modulo $n$, les tests de primalité et des compléments classiques.`,
      },
      {
        title: "1. PGCD : définition, propriétés et algorithme d'Euclide",
        kind: "cours",
        body: r`**Définition (PGCD).** Soient $a$ et $b$ deux entiers relatifs **non tous nuls**. L'ensemble des diviseurs communs à $a$ et $b$ est non vide (il contient $1$) et fini (ses éléments sont majorés par $|a|$ si $a \ne 0$, par $|b|$ sinon). Il possède donc un plus grand élément positif, appelé **plus grand commun diviseur** de $a$ et $b$, et noté $\operatorname{PGCD}(a,b)$. On convient que $\operatorname{PGCD}(a,0) = |a|$ pour $a \ne 0$ ; le PGCD de $0$ et $0$ n'est pas défini.

Ainsi, pour $d \ge 1$ :
$$d = \operatorname{PGCD}(a,b) \iff d \mid a,\quad d \mid b,\quad \text{et tout diviseur commun de } a \text{ et } b \text{ divise } d.$$

**Premiers exemples.** $\operatorname{PGCD}(12,18) = 6$ ; $\operatorname{PGCD}(-12,18) = 6 = \operatorname{PGCD}(12,-18)$ ; $\operatorname{PGCD}(17,0) = 17$ ; $\operatorname{PGCD}(7,13) = 1$.

**Lemme fondamental (réduction euclidienne).** Soient $a, b \in \mathbb{Z}$ avec $b \ne 0$, et $r$ le reste de la division euclidienne de $a$ par $b$ (donc $a = bq + r$ avec $0 \le r < |b|$). Alors
$$\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r).$$

**Démonstration.** Notons $D(a,b)$ l'ensemble des diviseurs (positifs ou négatifs) communs à $a$ et $b$. Montrons que $D(a,b) = D(b,r)$.
- Si $d \in D(a,b)$, alors $d \mid a$ et $d \mid b$. Comme $r = a - bq$, $d$ divise toute combinaison linéaire de $a$ et $b$, donc $d \mid r$. Ainsi $d \in D(b,r)$.
- Réciproquement, si $d \mid b$ et $d \mid r$, alors $d$ divise $bq + r = a$, donc $d \in D(a,b)$.

Les deux ensembles de diviseurs communs sont égaux ; ils ont donc le même plus grand élément positif, ce qui donne l'égalité des PGCD. (Si $r = 0$, $\operatorname{PGCD}(b,0) = |b|$ et $b \mid a$, donc $\operatorname{PGCD}(a,b) = |b|$.) $\square$

**Théorème (algorithme d'Euclide).** Soient $a$ et $b$ deux entiers non nuls, avec $|a| \ge |b|$. On effectue les divisions euclidiennes successives :
$$a = b q_0 + r_1, \qquad b = r_1 q_1 + r_2, \qquad r_1 = r_2 q_2 + r_3, \quad \dots, \qquad r_{n-2} = r_{n-1} q_{n-1} + r_n, \qquad r_{n-1} = r_n q_n + 0.$$
La suite des restes est strictement décroissante : $b > r_1 > r_2 > \cdots \ge 0$. Elle est donc finie. Le dernier reste non nul $r_n$ est le PGCD de $a$ et $b$.

**Démonstration.** D'après le lemme, $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r_1) = \operatorname{PGCD}(r_1,r_2) = \cdots = \operatorname{PGCD}(r_n, 0) = r_n$. La suite des restes, entiers positifs strictement décroissants, ne peut être infinie : l'algorithme s'arrête bien. $\square$

**Propriété fondamentale.** Le PGCD $g$ de $a$ et $b$ divise $a$ et $b$. Réciproquement, **tout** diviseur commun $d$ de $a$ et $b$ divise $g$. En effet, si $a = bq_0 + r_1$ et si $d$ divise $a$ et $b$, alors $d$ divise $r_1$ ; de proche en proche, $d$ divise tous les restes successifs, en particulier le dernier reste non nul $r_n = g$.

**Exemples rédigés.**
- **$\operatorname{PGCD}(154, 33)$.** On écrit
$$154 = 4 \times 33 + 22, \qquad 33 = 1 \times 22 + 11, \qquad 22 = 2 \times 11 + 0.$$
Le dernier reste non nul est $11$, donc $\operatorname{PGCD}(154,33) = 11$.
- **$\operatorname{PGCD}(1071, 462)$.** On écrit
$$1071 = 2 \times 462 + 147, \qquad 462 = 3 \times 147 + 21, \qquad 147 = 7 \times 21 + 0.$$
Le dernier reste non nul est $21$, donc $\operatorname{PGCD}(1071,462) = 21$.
- **$\operatorname{PGCD}(2026, 315)$.** On écrit
$$2026 = 6 \times 315 + 136, \quad 315 = 2 \times 136 + 43, \quad 136 = 3 \times 43 + 7, \quad 43 = 6 \times 7 + 1, \quad 7 = 7 \times 1 + 0.$$
Le dernier reste non nul est $1$ : $\operatorname{PGCD}(2026,315) = 1$.

**Propriétés du PGCD.** Pour $a, b, k \in \mathbb{Z}$ avec $k \ne 0$ :
- $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,a)$ et $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(|a|,|b|)$ ;
- $\operatorname{PGCD}(ka,kb) = |k| \operatorname{PGCD}(a,b)$ ;
- plus généralement, pour tout $c \in \mathbb{Z}$, $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(a, b + ac)$ (on ajoute un multiple de $a$ à $b$) ;
- si $d$ est un diviseur commun positif de $a$ et $b$, alors $\operatorname{PGCD}\left(\frac{a}{d}, \frac{b}{d}\right) = \frac{\operatorname{PGCD}(a,b)}{d}$.

**Démonstration de la troisième propriété.** $D(a,b + ac) = D(a,b)$ : si $d \mid a$ et $d \mid b$, alors $d \mid (b + ac)$ ; réciproquement, si $d \mid a$ et $d \mid (b + ac)$, alors $d \mid (b + ac - ac) = b$. Les deux ensembles de diviseurs communs coïncident, donc leurs plus grands éléments positifs aussi. Les autres propriétés s'obtiennent de même en comparant les ensembles de diviseurs communs (ou en appliquant le lemme avec un reste nul). $\square$

**Exemple rédigé (coprimalité par combinaison linéaire).** Montrons que pour tout $n \in \mathbb{Z}$, $\operatorname{PGCD}(3n+2, 2n+1) = 1$. Un diviseur commun $d$ divise toute combinaison linéaire :
$$2(3n+2) - 3(2n+1) = 6n + 4 - 6n - 3 = 1.$$
Donc $d \mid 1$, d'où $d = 1$ (diviseur positif). Ainsi $\operatorname{PGCD}(3n+2,2n+1) = 1$. Cette méthode — exhiber une combinaison linéaire égale à $1$ — anticipe le théorème de Bézout et sera utilisée systématiquement.

**Contre-exemple.** On ne peut **pas** retrancher à $b$ un entier quelconque : il faut retrancher un multiple **entier de $a$**. Ainsi $\operatorname{PGCD}(6,10) = 2$, mais $\operatorname{PGCD}(6, 10 - 1) = \operatorname{PGCD}(6,9) = 3$ : remplacer $b$ par $b - 1$ ne conserve pas le PGCD. La formule correcte est $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(a, b + a c)$ avec $c \in \mathbb{Z}$ ; elle vient de ce que $a$ et $b + ac$ ont exactement les mêmes diviseurs communs que $a$ et $b$.

> **Remarque.** L'algorithme d'Euclide est remarquablement rapide : le nombre d'étapes est majoré par environ $5$ fois le nombre de chiffres décimaux de $b$. C'est l'algorithme non trivial le plus ancien encore utilisé aujourd'hui.`,
      },
      {
        title: "2. Nombres premiers entre eux",
        kind: "cours",
        body: r`**Définition.** Deux entiers $a$ et $b$ (non tous nuls) sont **premiers entre eux** si $\operatorname{PGCD}(a,b) = 1$. On dit aussi qu'ils sont **coprimes** ou que $a$ est premier avec $b$. De façon équivalente, leur seul diviseur commun positif est $1$.

**Exemples.** $14$ et $15$ sont premiers entre eux (aucun nombre premier ne divise les deux : $14 = 2 \times 7$ et $15 = 3 \times 5$) ; $9$ et $28$ le sont aussi ($9 = 3^2$, $28 = 2^2 \times 7$) ; $1$ est premier avec tout entier ; deux entiers consécutifs $n$ et $n+1$ sont toujours premiers entre eux, car tout diviseur commun divise leur différence $1$. En revanche $12$ et $18$ ne le sont pas : $\operatorname{PGCD}(12,18) = 6$.

**Remarque importante.** Des nombres peuvent être premiers entre eux sans être premiers : $14$ et $15$ sont composés tous les deux, mais leur PGCD vaut $1$. Réciproquement, un nombre premier $p$ est premier avec tout entier qu'il ne divise pas.

**Proposition (PGCD et division).** Soient $a, b \in \mathbb{Z}$ non tous nuls et $g = \operatorname{PGCD}(a,b)$. Alors les entiers
$$a' = \frac{a}{g}, \qquad b' = \frac{b}{g}$$
sont premiers entre eux.

**Démonstration.** Soit $d$ le PGCD de $a'$ et $b'$. Alors $g d$ divise $g a' = a$ et $g b' = b$ : $g d$ est un diviseur commun de $a$ et $b$. Par définition du PGCD, $g d \le g$, donc $d \le 1$. Comme $d \ge 1$, $d = 1$. $\square$

**Exemple.** Pour $a = 154$ et $b = 33$, $g = 11$, donc $a' = 14$ et $b' = 3$, qui sont bien premiers entre eux.

**Définition (PGCD de plusieurs entiers).** Soient $a_1, \dots, a_k$ des entiers non tous nuls. Leur PGCD est le plus grand entier positif qui divise simultanément $a_1, \dots, a_k$. On le calcule de proche en proche :
$$\operatorname{PGCD}(a_1, a_2, a_3) = \operatorname{PGCD}\bigl(\operatorname{PGCD}(a_1,a_2), a_3\bigr),$$
et de même pour davantage d'entiers. On dit que $a_1, \dots, a_k$ sont **premiers entre eux deux à deux** si $\operatorname{PGCD}(a_i,a_j) = 1$ pour tous $i \ne j$, et **premiers entre eux dans leur ensemble** si $\operatorname{PGCD}(a_1, \dots, a_k) = 1$.

**Attention à la distinction.** Les entiers $6, 10, 15$ sont premiers entre eux dans leur ensemble : $\operatorname{PGCD}(6,10,15) = 1$. Pourtant ils ne sont pas premiers entre eux deux à deux : $\operatorname{PGCD}(6,10) = 2$, $\operatorname{PGCD}(6,15) = 3$, $\operatorname{PGCD}(10,15) = 5$. La seconde propriété est **plus forte** que la première ; ne jamais confondre les deux, en particulier dans le théorème des restes chinois ou pour la décomposition en facteurs premiers.

**Fractions irréductibles.** Une fraction $\frac{a}{b}$ (avec $b \ne 0$) est **irréductible** si et seulement si $\operatorname{PGCD}(a,b) = 1$. Tout rationnel non nul s'écrit de manière unique $\frac{a}{b}$ avec $b > 0$ et $\operatorname{PGCD}(a,b) = 1$ : en divisant numérateur et dénominateur par leur PGCD, on obtient une fraction irréductible. Par exemple $\frac{154}{33} = \frac{14}{3}$.

**Exemples rédigés.**
- **$\operatorname{PGCD}(n^2, n+1) = 1$ pour tout $n \in \mathbb{Z}$.** Soit $d \ge 1$ un diviseur commun de $n^2$ et de $n+1$. Alors $d \mid (n+1)$, donc $n \equiv -1 \pmod d$, donc $n^2 \equiv (-1)^2 = 1 \pmod d$. Or $d \mid n^2$, donc $n^2 \equiv 0 \pmod d$ ; ainsi $1 \equiv 0 \pmod d$, c'est-à-dire $d \mid 1$, d'où $d = 1$. Donc $\operatorname{PGCD}(n^2, n+1) = 1$.
- **Les nombres $3n+1$ et $3n+2$ sont premiers entre eux.** Tout diviseur commun divise la différence $(3n+2) - (3n+1) = 1$.

**Remarque (deux implications à ne pas confondre).** Si $a$ est premier avec $b$ et avec $c$, alors $a$ est premier avec $bc$ : c'est une conséquence de Bézout et de Gauss, démontrée à la section 4. En revanche, si $a$ est premier avec $b$ et premier avec $c$, on ne peut pas en déduire que $b$ et $c$ sont premiers entre eux : avec $a = 3$, $b = 2$ et $c = 4$, on a bien $\operatorname{PGCD}(3,2) = \operatorname{PGCD}(3,4) = 1$, mais $\operatorname{PGCD}(2,4) = 2$.

**Contre-exemple.** On ne peut pas conclure « $a$ et $b$ sont premiers entre eux, donc $a$ est premier » : $14$ et $15$ sont premiers entre eux et pourtant composés tous les deux.`,
      },
      {
        title: "3. Théorème de Bézout",
        kind: "cours",
        body: r`**Théorème (Bézout, version PGCD).** Soient $a$ et $b$ deux entiers non tous nuls, et $d = \operatorname{PGCD}(a,b)$. Il existe des entiers $u, v \in \mathbb{Z}$ tels que
$$a u + b v = d.$$
En particulier, $a$ et $b$ sont premiers entre eux si, et seulement s'il existe $u, v \in \mathbb{Z}$ tels que
$$a u + b v = 1.$$

**Démonstration.** L'implication directe du cas particulier est le cas $d = 1$ de la première affirmation. Prouvons donc l'existence de $u, v$ pour $d$.

Considérons l'ensemble
$$S = \{a u + b v \mid u, v \in \mathbb{Z}\} \cap \mathbb{N}^*.$$
Il est non vide : comme $a$ et $b$ ne sont pas tous nuls, $|a|$ ou $|b|$ est un entier strictement positif de la forme $a u + b v$ (prendre $(u,v) = (1,0)$ ou $(-1,0)$ si $a \ne 0$, sinon $(0,1)$ ou $(0,-1)$). $S$ possède donc un plus petit élément $m$. Par définition, $m = a u_0 + b v_0$ pour certains entiers $u_0, v_0$, et $m > 0$.

Montrons que $m \mid a$. Effectuons la division euclidienne de $a$ par $m$ : $a = m q + r$ avec $0 \le r < m$. Alors
$$r = a - m q = a - q(a u_0 + b v_0) = a(1 - q u_0) + b(-q v_0).$$
Si $r > 0$, alors $r \in S$ et $r < m$, ce qui contredit la minimalité de $m$. Donc $r = 0$, et $m \mid a$. Le même raisonnement montre que $m \mid b$.

Ainsi $m$ est un diviseur commun positif de $a$ et $b$, donc $m \le d$ par définition du PGCD. Réciproquement, $d \mid a$ et $d \mid b$, donc $d \mid (a u_0 + b v_0) = m$ ; comme $m > 0$, cela donne $d \le m$. Finalement $m = d$, et $d = a u_0 + b v_0$. $\square$

**Réciproque du cas particulier.** Si $a u + b v = 1$, tout diviseur commun $d$ de $a$ et $b$ divise $a u + b v = 1$, donc $d = 1$ : $a$ et $b$ sont premiers entre eux. C'est la justification de la méthode de la section 1.

**Unicité ? Non, mais structure des coefficients.** Les coefficients de Bézout ne sont pas uniques. Si $a u + b v = d$ et si $a' = a/d$, $b' = b/d$, alors pour tout $k \in \mathbb{Z}$,
$$a(u + b' k) + b(v - a' k) = a u + b v = d.$$
Toutes les solutions de $a u + b v = d$ sont d'ailleurs de cette forme (c'est le théorème de la section 8 appliqué à $c = d$).

**Méthode pratique : la remontée de l'algorithme d'Euclide.** On écrit les divisions euclidiennes successives, puis on remonte à partir du dernier reste non nul en remplaçant chaque reste par son expression en fonction des deux précédents.

**Exemples rédigés.**
- **Bézout pour $154$ et $33$.** On a vu
$$154 = 4 \times 33 + 22, \qquad 33 = 1 \times 22 + 11, \qquad 22 = 2 \times 11.$$
En remontant :
$$11 = 33 - 1 \times 22 = 33 - (154 - 4 \times 33) = 5 \times 33 - 154.$$
Donc $154 \times (-1) + 33 \times 5 = 11$ : on peut prendre $u = -1$ et $v = 5$.
- **Bézout pour $1071$ et $462$.** Avec
$$1071 = 2 \times 462 + 147, \qquad 462 = 3 \times 147 + 21, \qquad 147 = 7 \times 21,$$
on remonte :
$$21 = 462 - 3 \times 147 = 462 - 3(1071 - 2 \times 462) = 7 \times 462 - 3 \times 1071.$$
Ainsi $1071 \times (-3) + 462 \times 7 = 21$.
- **Inverse de $7$ modulo $26$.** Puisque $\operatorname{PGCD}(7,26) = 1$, Bézout donne $7u + 26v = 1$. On écrit $26 = 3 \times 7 + 5$, $7 = 1 \times 5 + 2$, $5 = 2 \times 2 + 1$, d'où
$$1 = 5 - 2 \times 2 = 5 - 2(7 - 5) = 3 \times 5 - 2 \times 7 = 3(26 - 3 \times 7) - 2 \times 7 = 3 \times 26 - 11 \times 7.$$
Donc $7 \times (-11) \equiv 1 \pmod{26}$, et comme $-11 \equiv 15 \pmod{26}$, l'inverse de $7$ modulo $26$ est $15$.

**Application immédiate (théorème de la section 7 du chapitre précédent).** Soit $a \in \mathbb{Z}$, $n \ge 2$. Si $\operatorname{PGCD}(a,n) = 1$, Bézout fournit $u, v$ avec $a u + n v = 1$, donc $a u \equiv 1 \pmod n$ : $u$ est un inverse de $a$ modulo $n$. La réciproque a été démontrée au chapitre précédent (un diviseur commun de $a$ et $n$ divise $a u + n v = 1$). Ainsi :
$$a \text{ est inversible modulo } n \iff \operatorname{PGCD}(a,n) = 1.$$

**Contre-exemple.** Sans l'hypothèse de coprimalité, on ne peut pas atteindre $1$ : $6u + 10v$ est toujours pair, donc l'équation $6u + 10v = 1$ n'a aucune solution. En revanche $6u + 10v = 2$ en a : $6 \times 2 + 10 \times (-1) = 2$. Plus généralement, l'ensemble $\{a u + b v \mid u, v \in \mathbb{Z}\}$ est exactement l'ensemble des multiples de $\operatorname{PGCD}(a,b)$.

> **À retenir.** Bézout transforme une information de **divisibilité** (« ils n'ont pas de diviseur commun ») en une **égalité calculable** ($au + bv = 1$). C'est ce passage qui rend possible la simplification des congruences.`,
      },
      {
        title: "4. Théorème de Gauss et ses conséquences",
        kind: "cours",
        body: r`**Théorème (Gauss).** Soient $a, b, c \in \mathbb{Z}$. Si
$$a \mid bc \qquad \text{et} \qquad \operatorname{PGCD}(a,b) = 1,$$
alors $a \mid c$.

**Démonstration.** Puisque $\operatorname{PGCD}(a,b) = 1$, le théorème de Bézout fournit des entiers $u$ et $v$ tels que $a u + b v = 1$. Multiplions cette égalité par $c$ :
$$a u c + b v c = c.$$
Or $a$ divise $a u c$ (manifestement) et $a$ divise $b v c$ (car $a \mid bc$). Par stabilité par combinaison linéaire, $a$ divise la somme $a u c + b v c = c$. $\square$

**Lecture en termes de congruences.** Si $\operatorname{PGCD}(a,n) = 1$ et si $a x \equiv a y \pmod n$, alors $n \mid a(x-y)$ et Gauss donne $n \mid (x-y)$, soit $x \equiv y \pmod n$. On peut donc **simplifier par $a$** lorsque $a$ est premier avec le module.

**Règle générale de simplification.** Soient $c \in \mathbb{Z}$ non nul, $d = \operatorname{PGCD}(c,n)$ et $n' = n/d$. Alors
$$c x \equiv c y \pmod n \iff x \equiv y \pmod{n'}.$$
En effet, $n \mid c(x-y)$ équivaut à $d n' \mid d c'(x-y)$ (avec $c = d c'$), soit $n' \mid c'(x-y)$ ; comme $\operatorname{PGCD}(c',n') = 1$, Gauss donne l'équivalence avec $n' \mid (x-y)$. *Exemple.* $6x \equiv 6y \pmod{15}$ équivaut à $x \equiv y \pmod 5$ (et non modulo $15$).

**Conséquences du théorème de Gauss.**
- **(C1) Produit de deux diviseurs premiers entre eux.** Si $a \mid c$, $b \mid c$ et $\operatorname{PGCD}(a,b) = 1$, alors $ab \mid c$.
- **(C2) Lemme d'Euclide.** Si $p$ est premier et si $p \mid bc$, alors $p \mid b$ ou $p \mid c$.
- **(C3) Coprimalité avec un produit.** Si $\operatorname{PGCD}(a,b) = 1$ et $\operatorname{PGCD}(a,c) = 1$, alors $\operatorname{PGCD}(a,bc) = 1$.
- **(C4) Produit de puissances.** Si $\operatorname{PGCD}(a,b) = 1$, alors pour tous $m, n \in \mathbb{N}^*$, $\operatorname{PGCD}(a^m, b^n) = 1$.

**Démonstrations.**
- (C1) Écrivons $c = a k$. Comme $b \mid c = a k$ et $\operatorname{PGCD}(a,b) = 1$, le théorème de Gauss donne $b \mid k$. Donc $k = b l$ et $c = a b l$ : $ab \mid c$.
- (C2) Si $p \nmid b$, alors comme $p$ est premier, ses seuls diviseurs positifs sont $1$ et $p$, donc $\operatorname{PGCD}(p,b) = 1$. Gauss donne alors $p \mid c$.
- (C3) Soit $d \ge 1$ un diviseur commun de $a$ et de $bc$. Alors $d \mid a$ et $\operatorname{PGCD}(d,b) = 1$ (car $d \mid a$ et $\operatorname{PGCD}(a,b) = 1$). D'après Gauss appliqué à $d \mid bc$, on obtient $d \mid c$. Ainsi $d$ divise $a$ et $c$, donc $d = 1$ puisque $\operatorname{PGCD}(a,c) = 1$. Par conséquent $\operatorname{PGCD}(a,bc) = 1$.
- (C4) Si $\operatorname{PGCD}(a,b) = 1$, une récurrence sur $n$ fondée sur (C3) donne $\operatorname{PGCD}(a,b^n) = 1$ : pour $n = 1$ c'est l'hypothèse, et si $\operatorname{PGCD}(a,b^n) = 1$, alors $\operatorname{PGCD}(a,b^{n+1}) = \operatorname{PGCD}(a,b^n \cdot b) = 1$. En échangeant les rôles de $a$ et $b$ et en raisonnant de même sur l'exposant $m$, on obtient $\operatorname{PGCD}(a^m, b^n) = 1$. $\square$

**Exemples rédigés.**
- **Divisibilité par $6$, $12$, $15$.** Si $2 \mid N$ et $3 \mid N$, alors $6 \mid N$ par (C1), car $\operatorname{PGCD}(2,3) = 1$. De même, $3 \mid N$ et $4 \mid N$ donnent $12 \mid N$ ; $3 \mid N$ et $5 \mid N$ donnent $15 \mid N$. C'est ce qui justifie les critères composés de la section 6 du chapitre précédent.
- **Simplification d'une congruence.** Résolvons $6x \equiv 12 \pmod{15}$. On divise par $d = \operatorname{PGCD}(6,15) = 3$ : $2x \equiv 4 \pmod 5$, puis par $2$ (premier avec $5$) : $x \equiv 2 \pmod 5$. Vérification : $6 \times 2 = 12 \equiv 12 \pmod{15}$ ; les solutions modulo $15$ sont $2, 7, 12$.
- **Un diviseur premier d'un produit.** Si $11 \mid (n(n+3))$, alors $11 \mid n$ ou $11 \mid (n+3)$ : soit $n \equiv 0$ ou $n \equiv 8 \pmod{11}$. C'est le lemme d'Euclide.

**Contre-exemple (hypothèse indispensable).** $6 \mid (4 \times 9) = 36$, mais $6 \nmid 4$ et $6 \nmid 9$. Ici $\operatorname{PGCD}(6,4) = 2 \ne 1$ : le théorème de Gauss ne s'applique pas. De même, $6 \mid (2 \times 3)$ ne permet pas de conclure $6 \mid 3$ ; et $6 \mid 6 \times 1$ ne permet pas de simplifier $6x \equiv 6y \pmod{15}$ en $x \equiv y \pmod{15}$ : la bonne conclusion est modulo $5$.

> **À retenir.** Gauss s'utilise toujours avec **deux** ingrédients : une divisibilité d'un produit et une hypothèse de coprimalité. Avant d'écrire « donc $a \mid c$ », vérifie que $\operatorname{PGCD}(a,b) = 1$ est bien connu.`,
      },
      {
        title: "5. PPCM et relation entre PGCD et PPCM",
        kind: "cours",
        body: r`**Définition (PPCM).** Soient $a$ et $b$ deux entiers **non nuls**. Le **plus petit commun multiple** de $a$ et $b$, noté $\operatorname{PPCM}(a,b)$ ou $\operatorname{lcm}(a,b)$, est le plus petit entier **strictement positif** divisible à la fois par $a$ et par $b$.

Un tel entier existe : $|ab|$ est un multiple positif de $a$ et de $b$, et l'ensemble des multiples communs positifs est une partie non vide de $\mathbb{N}$, donc possède un plus petit élément. On convient que $\operatorname{PPCM}(a,b)$ ne dépend que de $|a|$ et $|b|$.

**Proposition (les multiples communs).** Les multiples communs de $a$ et $b$ sont exactement les multiples de $L = \operatorname{PPCM}(a,b)$.

**Démonstration.** Tout multiple de $L$ est évidemment un multiple de $a$ et de $b$. Réciproquement, soit $M$ un multiple commun de $a$ et $b$. Effectuons la division euclidienne de $M$ par $L$ : $M = L q + r$ avec $0 \le r < L$. Alors $r = M - L q$ est une combinaison linéaire de deux multiples communs de $a$ et $b$, donc $r$ est encore un multiple de $a$ et de $b$. Si $r > 0$, on aurait un multiple commun strictement positif strictement plus petit que $L$, contradiction. Donc $r = 0$, et $L \mid M$. $\square$

**Théorème (relation PGCD–PPCM).** Pour tous entiers $a$ et $b$ non nuls,
$$\operatorname{PGCD}(a,b) \times \operatorname{PPCM}(a,b) = |a b|.$$

**Démonstration.** Quitte à remplacer $a$ et $b$ par leurs valeurs absolues (ce qui ne change ni le PGCD ni le PPCM), supposons $a > 0$ et $b > 0$. Posons $g = \operatorname{PGCD}(a,b)$, $a = g a'$, $b = g b'$. Alors $\operatorname{PGCD}(a',b') = 1$ (section 2). Considérons
$$L = a b' = g a' b' = b a'.$$
$L$ est un multiple positif de $a$ et de $b$. Montrons que tout multiple commun positif $M$ de $a$ et $b$ est un multiple de $L$, ce qui prouvera à la fois que $L$ est le plus petit multiple commun et que $L = \operatorname{PPCM}(a,b)$. Écrivons $M = a k = g a' k$. Comme $b = g b'$ divise $M$, on a $g b' \mid g a' k$, donc $b' \mid a' k$. Or $\operatorname{PGCD}(a',b') = 1$ : le théorème de Gauss donne $b' \mid k$. Écrivons $k = b' l$. Alors $M = a b' l = L l$. Ainsi tout multiple commun positif de $a$ et $b$ est un multiple de $L$ et vérifie $M \ge L$ : $L$ est bien le plus petit. Enfin,
$$g \times L = g \times (a b' ) = (g a') \times b' \times g = a b.$$
$\square$

**Conséquences immédiates.**
- Si $\operatorname{PGCD}(a,b) = 1$, alors $\operatorname{PPCM}(a,b) = |ab|$.
- Si $a \mid b$ (avec $a, b$ non nuls), alors $\operatorname{PGCD}(a,b) = |a|$ et $\operatorname{PPCM}(a,b) = |b|$.
- Pour tous $a, b$ non nuls, $\operatorname{PPCM}(a,b) = \frac{|ab|}{\operatorname{PGCD}(a,b)}$.

**Exemples rédigés.**
- $\operatorname{PGCD}(12,18) = 6$, donc $\operatorname{PPCM}(12,18) = \frac{12 \times 18}{6} = 36$. Vérification : les multiples positifs de $12$ sont $12, 24, 36, \dots$ et $36 = 18 \times 2$ est le premier multiple de $18$.
- $\operatorname{PGCD}(154,33) = 11$, donc $\operatorname{PPCM}(154,33) = \frac{154 \times 33}{11} = 14 \times 33 = 462$.
- $\operatorname{PGCD}(2026,315) = 1$, donc $\operatorname{PPCM}(2026,315) = 2026 \times 315 = 638\,190$.

**PGCD et PPCM de plusieurs entiers.** Le PGCD de $a_1, \dots, a_k$ est le plus grand diviseur commun ; le PPCM est le plus petit multiple commun positif. On les calcule de proche en proche :
$$\operatorname{PPCM}(a_1,a_2,a_3) = \operatorname{PPCM}\bigl(\operatorname{PPCM}(a_1,a_2), a_3\bigr).$$
*Exemple.* $\operatorname{PPCM}(4,6,10)$ : $\operatorname{PPCM}(4,6) = 12$, puis $\operatorname{PPCM}(12,10) = 60$. Donc $\operatorname{PPCM}(4,6,10) = 60$, tandis que $\operatorname{PGCD}(4,6,10) = 2$. **Attention :** la relation « PGCD $\times$ PPCM = produit » n'est **vraie que pour deux entiers**. Ici $abc = 240$, $60 \times 2 = 120 \ne 240$. Pour trois entiers, on utilisera la formule par les valuations $p$-adiques (section 7).

**Lien avec les systèmes de congruences.** Dire qu'un entier $x$ est divisible par $a$ et par $b$, c'est dire que $x \equiv 0 \pmod a$ et $x \equiv 0 \pmod b$. D'après la proposition, cela équivaut à $x \equiv 0 \pmod{\operatorname{PPCM}(a,b)}$. Si $\operatorname{PGCD}(a,b) = 1$, cela équivaut à $x \equiv 0 \pmod{ab}$ (conséquence (C1) de Gauss) : le système a une unique solution modulo $ab$, ce qui est un cas particulier du théorème des restes chinois.

> **Formule à connaître par cœur.** $\operatorname{PGCD}(a,b) \times \operatorname{PPCM}(a,b) = |ab|$ pour $a, b \in \mathbb{Z}^*$, et uniquement dans ce cadre. Pour les calculs de PGCD et de PPCM de plusieurs nombres, on passe par la décomposition en facteurs premiers.`,
      },
      {
        title: "6. Nombres premiers : définition, test de primalité, crible et infinité",
        kind: "cours",
        body: r`**Définition (nombre premier).** Un entier naturel $p$ est **premier** s'il vérifie $p \ge 2$ et si ses seuls diviseurs positifs sont $1$ et $p$. Un entier $n \ge 2$ qui n'est pas premier est dit **composé** : il s'écrit $n = a b$ avec $2 \le a \le b < n$. Les nombres $0$ et $1$ ne sont ni premiers ni composés.

**Exemples.** Les nombres premiers inférieurs à $50$ sont
$$2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47.$$
Il y en a $25$ inférieurs ou égaux à $100$. Le nombre $2$ est le seul nombre premier pair ; $9 = 3 \times 3$ et $15 = 3 \times 5$ sont composés ; $6$ n'est pas premier.

**Proposition (existence d'un diviseur premier).** Tout entier $n \ge 2$ possède au moins un diviseur premier.

**Démonstration.** Considérons l'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$. Il est non vide (il contient $n$) et possède un plus petit élément $p$. Si $p$ n'était pas premier, il s'écrirait $p = a b$ avec $2 \le a < p$ et $b \ge 2$ ; alors $a$ serait un diviseur de $n$ (par transitivité, $a \mid p$ et $p \mid n$) strictement compris entre $2$ et $p$, ce qui contredit la minimalité de $p$. Donc $p$ est premier. $\square$

**Théorème (test de primalité par les petits diviseurs).** Soit $n \ge 2$. Si $n$ est composé, alors $n$ possède un diviseur premier $p$ tel que $p \le \sqrt{n}$. Par contraposée : si aucun nombre premier $p \le \sqrt{n}$ ne divise $n$, alors $n$ est premier.

**Démonstration.** Si $n$ est composé, écrivons $n = a b$ avec $2 \le a \le b$. Alors $a^2 \le a b = n$, donc $a \le \sqrt n$. D'après la proposition, $a$ possède un diviseur premier $p$ ; on a $p \le a \le \sqrt n$ et $p \mid a \mid n$. $\square$

**Test pratique de primalité.** Pour savoir si $n \ge 2$ est premier, il suffit de tester la division de $n$ par **tous les nombres premiers** $p \le \sqrt n$. Si l'un d'eux divise $n$, $n$ est composé ; sinon, $n$ est premier. Inutile de tester les nombres composés (s'ils divisaient $n$, un de leurs facteurs premiers diviserait aussi $n$).

**Exemples rédigés.**
- **$197$ est-il premier ?** On a $14^2 = 196 < 197 < 225 = 15^2$, donc il suffit de tester les nombres premiers $2, 3, 5, 7, 11, 13$. On obtient : $197$ est impair ; $1 + 9 + 7 = 17$ n'est pas divisible par $3$ ; $197$ ne se termine ni par $0$ ni par $5$ ; $197 = 7 \times 28 + 1$ ; $197 = 11 \times 17 + 10$ ; $197 = 13 \times 15 + 2$. Aucun reste n'est nul, donc $197$ est **premier**.
- **$323$ est-il premier ?** On a $\sqrt{323} \approx 17{,}97$, donc on teste les nombres premiers jusqu'à $17$. Or $323 = 17 \times 19$ : $323$ est **composé**.
- **$2027$ est-il premier ?** Comme $\sqrt{2027} \approx 45{,}02$, il faut tester les nombres premiers jusqu'à $43$ : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43$. Aucun ne divise $2027$ (par exemple $2027 = 7 \times 289 + 4$, $2027 = 17 \times 119 + 4$, $2027 = 43 \times 47 + 6$). Donc $2027$ est **premier**.

**Le crible d'Ératosthène.** Pour dresser la liste de tous les nombres premiers jusqu'à un entier $N$ (par exemple $N = 50$), on procède ainsi :
1. On écrit tous les entiers de $2$ à $N$.
2. On conserve $2$ et on raye tous les multiples de $2$ supérieurs à $2$ : $4, 6, 8, \dots$.
3. On conserve $3$ (premier non rayé) et on raye tous les multiples de $3$ supérieurs à $3$ : $6$ (déjà rayé), $9, 12, \dots$.
4. On conserve le premier nombre non rayé $5$, et on raye ses multiples à partir de $25$.
5. On répète l'opération avec chaque nombre premier $p$ tel que $p^2 \le N$ : on raye les multiples de $p$ à partir de $p^2$.
6. Les nombres non rayés sont exactement les nombres premiers inférieurs ou égaux à $N$.

**Pourquoi le crible fonctionne-t-il ?** Si un entier composé $m \le N$ était conservé, il aurait un diviseur premier $p \le \sqrt{m} \le \sqrt N$ ; or $p$ a été traité et $m$, multiple de $p$ et supérieur à $p$, aurait été rayé. Inutile de commencer les rayures à $2p$ ou $3p$ : les multiples $kp$ avec $1 \le k < p$ ont déjà été rayés par un facteur premier de $k$, donc on commence à $p^2$. Pour $N = 50$, il suffit de traiter $p = 2, 3, 5, 7$ (car $7^2 = 49 \le 50 < 121 = 11^2$), et l'on retrouve les $15$ nombres premiers listés plus haut.

**Théorème (Euclide : infinité des nombres premiers).** Il existe une infinité de nombres premiers.

**Démonstration (par l'absurde).** Supposons qu'il n'existe qu'un nombre fini de nombres premiers, et notons-les $p_1, p_2, \dots, p_k$. Considérons l'entier
$$N = p_1 p_2 \cdots p_k + 1.$$
On a $N \ge 2 + 1 = 3$, donc $N > 1$. D'après la proposition, $N$ possède un diviseur premier $q$. Comme la liste $p_1, \dots, p_k$ est supposée complète, $q$ est l'un des $p_i$. Mais alors $p_i \mid N$ et $p_i \mid (p_1 \cdots p_k) = N - 1$, donc $p_i$ divise leur différence $N - (N - 1) = 1$, ce qui est impossible. L'hypothèse est donc fausse : il y a une infinité de nombres premiers. $\square$

**Remarques.**
- Le nombre $N = p_1 \cdots p_k + 1$ n'est pas nécessairement premier lui-même : par exemple $2 \times 3 \times 5 \times 7 + 1 = 211$ est premier, mais $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$. Ce qui compte, c'est qu'il possède un diviseur premier hors de la liste.
- Il existe des nombres premiers arbitrairement grands (conséquence de l'infinité), mais aussi des « trous » arbitrairement grands : pour tout $n \ge 2$, les $n - 1$ entiers $n! + 2, n! + 3, \dots, n! + n$ sont composés, car $k \mid (n! + k)$ pour $2 \le k \le n$.
- La démonstration d'Euclide est l'archétype de la démonstration par l'absurde en arithmétique : on construit un objet qui échappe à la liste supposée exhaustive.`,
      },
      {
        title: "7. Décomposition en produit de facteurs premiers et valuation p-adique",
        kind: "cours",
        body: r`**Théorème (décomposition en produit de facteurs premiers).** Tout entier $n \ge 2$ s'écrit de manière unique sous la forme
$$n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r},$$
où $p_1 < p_2 < \cdots < p_r$ sont des nombres premiers et $\alpha_1, \dots, \alpha_r$ des entiers strictement positifs. On convient que $1$ est le produit vide (aucun facteur premier).

**Démonstration.**
*Existence.* On raisonne par récurrence forte sur $n \ge 2$. Pour $n = 2$, $2$ est premier. Soit $n \ge 3$ ; supposons la propriété vraie pour tous les entiers $2 \le m < n$. Si $n$ est premier, il n'y a rien à faire. Sinon, $n = a b$ avec $2 \le a \le b < n$. Par hypothèse de récurrence, $a$ et $b$ s'écrivent chacun comme produit de nombres premiers ; en multipliant ces deux décompositions et en regroupant les facteurs égaux, on obtient une décomposition de $n$.

*Unicité.* Supposons que
$$p_1^{\alpha_1} \cdots p_r^{\alpha_r} = q_1^{\beta_1} \cdots q_s^{\beta_s},$$
avec $p_1 < \cdots < p_r$ et $q_1 < \cdots < q_s$ premiers, et raisonnons par récurrence sur le nombre total de facteurs (comptés avec multiplicité). Le lemme d'Euclide (conséquence du théorème de Gauss) dit que si un nombre premier $p_1$ divise un produit de nombres premiers, il est égal à l'un des facteurs du produit. Or $p_1$ divise le membre de gauche, donc divise le membre de droite, et donc $p_1 = q_j$ pour un certain $j$. En simplifiant par $p_1$ des deux côtés (dans $\mathbb{Z}$, si $p_1 A = p_1 B$ alors $A = B$), on obtient l'égalité de deux produits de nombres premiers avec un facteur de moins ; l'hypothèse de récurrence donne l'égalité des multiplicités de chaque nombre premier. Ainsi les listes $(p_i)$ et $(q_j)$ coïncident, avec les mêmes exposants. $\square$

**Exemples de décomposition.**
- $360 = 36 \times 10 = (2^2 \times 3^2) \times (2 \times 5) = 2^3 \times 3^2 \times 5$.
- $2026 = 2 \times 1013$, et $1013$ est premier (on teste les nombres premiers jusqu'à $31$ : aucun ne divise $1013$). Donc $2026 = 2 \times 1013$.
- $2025 = 45^2 = (3^2 \times 5)^2 = 3^4 \times 5^2$.

**Définition (valuation $p$-adique).** Soit $p$ un nombre premier et $n \in \mathbb{N}^*$. La **valuation $p$-adique** de $n$, notée $v_p(n)$, est le plus grand entier $k \in \mathbb{N}$ tel que $p^k \mid n$ :
$$v_p(n) = \max\{k \in \mathbb{N} \mid p^k \mid n\}.$$
Elle existe car $p^0 = 1$ divise $n$ et $p^k > n$ pour $k$ assez grand. Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, alors $v_{p_i}(n) = \alpha_i$ et $v_p(n) = 0$ pour tout autre nombre premier $p$. On peut donc écrire
$$n = \prod_{p \text{ premier}} p^{v_p(n)}$$
(produit fini, car tous les $v_p(n)$ sont nuls sauf un nombre fini d'entre eux).

**Exemple.** $v_2(360) = 3$, $v_3(360) = 2$, $v_5(360) = 1$, et $v_7(360) = 0$. Pour $2026 = 2 \times 1013$ : $v_2(2026) = 1$, $v_{1013}(2026) = 1$, tous les autres sont nuls.

**Proposition (propriétés des valuations).** Pour tous entiers $m, n \in \mathbb{N}^*$ et tout nombre premier $p$ :
- $v_p(m n) = v_p(m) + v_p(n)$ ;
- $v_p(m^k) = k\, v_p(m)$ pour $k \in \mathbb{N}$ ;
- $m \mid n \iff$ pour tout nombre premier $p$, $v_p(m) \le v_p(n)$.

**Démonstration.** Écrivons $m = p^{a} m'$ et $n = p^{b} n'$ avec $a = v_p(m)$, $b = v_p(n)$ et $p \nmid m'$, $p \nmid n'$. Alors $m n = p^{a+b} m' n'$. Comme $p$ est premier et ne divise ni $m'$ ni $n'$, le lemme d'Euclide montre que $p \nmid m' n'$. Donc $v_p(mn) = a + b$. La seconde propriété s'en déduit par récurrence sur $k$. Pour la troisième : si $m \mid n$, écrivons $n = m q$ ; alors $v_p(n) = v_p(m) + v_p(q) \ge v_p(m)$. Réciproquement, si $v_p(m) \le v_p(n)$ pour tout $p$, alors $n/m = \prod_p p^{v_p(n) - v_p(m)}$ est un entier naturel, donc $m \mid n$. $\square$

**Théorème (PGCD, PPCM et valuations).** Pour $a, b \in \mathbb{N}^*$ et tout nombre premier $p$ :
$$v_p\bigl(\operatorname{PGCD}(a,b)\bigr) = \min\bigl(v_p(a), v_p(b)\bigr), \qquad v_p\bigl(\operatorname{PPCM}(a,b)\bigr) = \max\bigl(v_p(a), v_p(b)\bigr).$$
Plus généralement, pour $a_1, \dots, a_k \in \mathbb{N}^*$, les valuations du PGCD sont les minima et celles du PPCM les maxima des valuations.

**Démonstration.** Posons $g = \prod_p p^{\min(v_p(a), v_p(b))}$. Pour tout $p$, $\min(v_p(a), v_p(b)) \le v_p(a)$ et $\le v_p(b)$, donc $g \mid a$ et $g \mid b$ par la proposition précédente. Si $d$ est un diviseur commun de $a$ et $b$, alors $v_p(d) \le v_p(a)$ et $v_p(d) \le v_p(b)$, donc $v_p(d) \le \min(v_p(a), v_p(b)) = v_p(g)$, d'où $d \mid g$. Ainsi $g$ est le plus grand diviseur commun de $a$ et $b$ : $g = \operatorname{PGCD}(a,b)$. Le raisonnement pour le PPCM est analogue : $L = \prod_p p^{\max(v_p(a), v_p(b))}$ est un multiple commun, et tout multiple commun $M$ vérifie $v_p(M) \ge \max(v_p(a), v_p(b))$ pour tout $p$, donc $L \mid M$. $\square$

**Exemple rédigé.** $\operatorname{PGCD}(360, 84)$ et $\operatorname{PPCM}(360, 84)$.
On a $360 = 2^3 \times 3^2 \times 5$ et $84 = 2^2 \times 3 \times 7$. Donc
$$\operatorname{PGCD}(360,84) = 2^{\min(3,2)} \times 3^{\min(2,1)} \times 5^{\min(1,0)} \times 7^{\min(0,1)} = 2^2 \times 3 = 12,$$
$$\operatorname{PPCM}(360,84) = 2^{\max(3,2)} \times 3^{\max(2,1)} \times 5^{\max(1,0)} \times 7^{\max(0,1)} = 2^3 \times 3^2 \times 5 \times 7 = 2520.$$
On vérifie la relation PGCD–PPCM : $12 \times 2520 = 30\,240 = 360 \times 84$.

**Nombre et somme des diviseurs.** Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, alors tout diviseur positif $d$ de $n$ s'écrit $d = p_1^{\beta_1} \cdots p_r^{\beta_r}$ avec $0 \le \beta_i \le \alpha_i$ (et aucun autre facteur premier, par unicité de la décomposition). Il y a donc $\alpha_i + 1$ choix pour chaque exposant $\beta_i$, et le nombre de diviseurs positifs de $n$ vaut
$$d(n) = \prod_{i=1}^{r} (\alpha_i + 1).$$
La somme des diviseurs positifs de $n$ vaut
$$\sigma(n) = \prod_{i=1}^{r} \left(1 + p_i + p_i^2 + \cdots + p_i^{\alpha_i}\right) = \prod_{i=1}^{r} \frac{p_i^{\alpha_i+1} - 1}{p_i - 1}.$$

**Exemples.** $360 = 2^3 \times 3^2 \times 5$ a $(3+1)(2+1)(1+1) = 24$ diviseurs positifs. $12 = 2^2 \times 3$ a $(2+1)(1+1) = 6$ diviseurs ($1, 2, 3, 4, 6, 12$) et leur somme vaut $\frac{2^3 - 1}{2 - 1} \times \frac{3^2 - 1}{3 - 1} = 7 \times 4 = 28$. Enfin $2026 = 2 \times 1013$ a exactement $4$ diviseurs : $1, 2, 1013, 2026$.

**Application : critère d'irrationalité de $\sqrt{n}$.** Pour $n \in \mathbb{N}^*$, $\sqrt{n}$ est rationnel si, et seulement si $n$ est un carré parfait. *Démonstration.* Si $\sqrt{n} = a/b$ avec $a, b \in \mathbb{N}^*$, alors $a^2 = n b^2$. Pour tout nombre premier $p$, la valuation $p$-adique donne $2 v_p(a) = v_p(n) + 2 v_p(b)$, donc $v_p(n) = 2(v_p(a) - v_p(b))$ est pair. Tous les exposants de $n$ sont pairs, donc $n$ est un carré. (La réciproque est évidente.) En particulier $\sqrt2$ n'est pas rationnel.

> **À retenir.** La décomposition en facteurs premiers transforme les questions de divisibilité en **comparaisons d'exposants** : $a \mid b$ devient $v_p(a) \le v_p(b)$ pour tout $p$, le PGCD prend les minima, le PPCM les maxima. C'est souvent la méthode la plus rapide pour les calculs de PGCD et de PPCM de plusieurs nombres.`,
      },
      {
        title: "8. Équations diophantiennes ax + by = c",
        kind: "cours",
        body: r`**Définition.** Une **équation diophantienne** est une équation à coefficients entiers dont on cherche les solutions **entières**. Dans cette section, on résout l'équation linéaire à deux inconnues
$$a x + b y = c,$$
où $a, b, c \in \mathbb{Z}$ sont donnés et où $(x, y)$ est cherché dans $\mathbb{Z}^2$.

**Théorème (résolution de $ax + by = c$).** Soient $a, b \in \mathbb{Z}^*$ (si $a = 0$ ou $b = 0$, l'équation se résout directement), $c \in \mathbb{Z}$ et $d = \operatorname{PGCD}(a,b)$.
- L'équation $a x + b y = c$ admet des solutions entières si, et seulement si $d \mid c$.
- Si $(x_0, y_0)$ est une solution particulière, alors toutes les solutions sont données par
$$x = x_0 + \frac{b}{d}\, k, \qquad y = y_0 - \frac{a}{d}\, k, \qquad k \in \mathbb{Z}.$$

**Démonstration.**
*Condition nécessaire.* Si $(x,y)$ est solution, alors $d \mid a$ et $d \mid b$, donc $d$ divise $a x + b y = c$.

*Condition suffisante et solution particulière.* Supposons $d \mid c$, et écrivons $c = d c'$ avec $c' \in \mathbb{Z}$. D'après le théorème de Bézout, il existe $u, v \in \mathbb{Z}$ tels que $a u + b v = d$. En multipliant par $c'$ :
$$a (u c') + b (v c') = d c' = c.$$
Le couple $(x_0, y_0) = (u c', v c')$ est donc une solution particulière.

*Description de toutes les solutions.* Soit $(x_0, y_0)$ une solution et $(x, y)$ une autre solution. Alors $a x + b y = c = a x_0 + b y_0$, d'où
$$a(x - x_0) = -b(y - y_0).$$
En divisant par $d$ et en posant $a' = a/d$, $b' = b/d$, on obtient
$$a'(x - x_0) = -b'(y - y_0), \qquad \operatorname{PGCD}(a',b') = 1.$$
Comme $b'$ divise $a'(x - x_0)$ et $\operatorname{PGCD}(a',b') = 1$, le théorème de Gauss donne $b' \mid (x - x_0)$. Il existe donc $k \in \mathbb{Z}$ tel que $x - x_0 = b' k$, soit $x = x_0 + (b/d) k$. En reportant dans l'égalité $a'(x-x_0) = -b'(y-y_0)$, on obtient $a' b' k = -b'(y - y_0)$, puis $y - y_0 = -a' k$, soit $y = y_0 - (a/d) k$.

*Réciproque.* Pour tout $k \in \mathbb{Z}$, le couple $(x_0 + (b/d)k,\ y_0 - (a/d)k)$ vérifie
$$a\left(x_0 + \frac{b}{d}k\right) + b\left(y_0 - \frac{a}{d}k\right) = a x_0 + b y_0 + \frac{ab}{d}k - \frac{ab}{d}k = c.$$
C'est donc bien une solution. $\square$

**Exemples rédigés.**
- **$5x + 3y = 1$.** $\operatorname{PGCD}(5,3) = 1$, et $(-1;2)$ est une solution particulière : $5 \times (-1) + 3 \times 2 = -5 + 6 = 1$. Les solutions sont donc
$$x = -1 + 3k, \qquad y = 2 - 5k, \qquad k \in \mathbb{Z}.$$
Vérification pour $k = 1$ : $(x,y) = (2,-3)$ et $5 \times 2 + 3 \times (-3) = 10 - 9 = 1$.
- **$17x + 13y = 1$.** L'algorithme d'Euclide donne $17 = 1 \times 13 + 4$, $13 = 3 \times 4 + 1$, d'où
$$1 = 13 - 3 \times 4 = 13 - 3(17 - 13) = 4 \times 13 - 3 \times 17.$$
Une solution particulière est donc $(-3;4)$ : $17 \times (-3) + 13 \times 4 = -51 + 52 = 1$. Les solutions sont
$$x = -3 + 13k, \qquad y = 4 - 17k, \qquad k \in \mathbb{Z}.$$
- **$12x + 15y = 9$.** $d = \operatorname{PGCD}(12,15) = 3$ divise $9$. En divisant par $3$ : $4x + 5y = 3$. Le couple $(2;-1)$ convient : $8 - 5 = 3$. Les solutions de $12x + 15y = 9$ sont
$$x = 2 + 5k, \qquad y = -1 - 4k, \qquad k \in \mathbb{Z}.$$
Vérification : $12(2 + 5k) + 15(-1 - 4k) = 24 + 60k - 15 - 60k = 9$.
- **$12x + 15y = 7$.** Ici $d = 3$ ne divise pas $7$ : aucune solution entière. En effet $12x + 15y = 3(4x + 5y)$ est toujours divisible par $3$, alors que $7$ ne l'est pas.

**Recherche des solutions positives ou naturelles.** Souvent, on ne cherche que les solutions avec $x \ge 0$ et $y \ge 0$. On détermine alors les valeurs de $k$ par des inégalités.

**Exemple rédigé.** Résolvons $5x + 3y = 47$ dans $\mathbb{N}^2$. D'après l'exemple $5x + 3y = 1$, une solution particulière de $5x + 3y = 47$ est $(-47;94)$ (multiplier la solution $(-1;2)$ par $47$). Les solutions entières sont donc
$$x = -47 + 3k, \qquad y = 94 - 5k, \qquad k \in \mathbb{Z}.$$
Cherchons les $k$ tels que $x \ge 0$ et $y \ge 0$ :
$$-47 + 3k \ge 0 \iff k \ge \frac{47}{3} \approx 15{,}7 \iff k \ge 16,$$
$$94 - 5k \ge 0 \iff k \le \frac{94}{5} = 18{,}8 \iff k \le 18.$$
Ainsi $k \in \{16, 17, 18\}$, ce qui donne trois couples solutions :
- $k = 16$ : $(x,y) = (1; 14)$, car $5 \times 1 + 3 \times 14 = 5 + 42 = 47$ ;
- $k = 17$ : $(x,y) = (4; 9)$, car $5 \times 4 + 3 \times 9 = 20 + 27 = 47$ ;
- $k = 18$ : $(x,y) = (7; 4)$, car $5 \times 7 + 3 \times 4 = 35 + 12 = 47$.
Il y a donc exactement trois façons d'écrire $47$ sous la forme $5x + 3y$ avec $x, y \in \mathbb{N}$.

**Méthode alternative par les congruences.** Pour $5x + 3y = 47$, on peut aussi écrire $5x \equiv 47 \equiv 2 \pmod 3$, soit $2x \equiv 2 \pmod 3$, donc $x \equiv 1 \pmod 3$. On pose $x = 1 + 3k$, puis $y = \frac{47 - 5(1 + 3k)}{3} = 14 - 5k$, et l'on conclut avec $k \ge 0$ et $y \ge 0$. Cette méthode donne directement les solutions positives sans partir d'une solution négative.

**Interprétation géométrique.** L'équation $a x + b y = c$ est celle d'une droite du plan. Les solutions entières sont les points de cette droite à **coordonnées entières**. Le théorème dit que si $d \mid c$, ces points sont régulièrement espacés le long de la droite : on passe d'un point solution au suivant en ajoutant le vecteur $\left(\frac{b}{d}, -\frac{a}{d}\right)$.

> **Bilan de la méthode.** (1) Calculer $d = \operatorname{PGCD}(a,b)$ et tester $d \mid c$. (2) Diviser éventuellement l'équation par $d$. (3) Trouver une solution particulière par Bézout ou par une congruence. (4) Écrire la solution générale avec le paramètre $k \in \mathbb{Z}$. (5) Vérifier et, si demandé, restreindre $k$ par des inégalités.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Appliquer Bézout sans vérifier la coprimalité.** L'équation $6u + 10v = 1$ n'a aucune solution : le membre de gauche est toujours pair. Bézout donne $6u + 10v = 2$, et $\operatorname{PGCD}(6,10) = 2$.
- **Croire que $ax + by = 1$ a toujours des solutions.** C'est faux si $\operatorname{PGCD}(a,b) > 1$ ; la condition exacte pour $ax + by = c$ est $\operatorname{PGCD}(a,b) \mid c$.
- **Oublier de vérifier $d \mid c$ avant de résoudre une équation diophantienne.** $12x + 15y = 7$ n'a pas de solution car $3 \nmid 7$.
- **Se tromper dans les pas de la solution générale.** Pour $ax + by = c$ avec $d = \operatorname{PGCD}(a,b)$, les pas sont $b/d$ et $a/d$, pas $b$ et $a$ : pour $2x + 4y = 6$, $d = 2$, les solutions sont $x = 1 + 2k$, $y = 1 - k$ (et non $x = 1 + 4k$, $y = 1 - 2k$).
- **Se tromper de signe dans la solution générale.** Si $x = x_0 + (b/d)k$, alors $y = y_0 - (a/d)k$ ; les deux coordonnées varient en sens contraires (voir le vecteur directeur $\left(\frac{b}{d}, -\frac{a}{d}\right)$).
- **Appliquer Gauss sans hypothèse de coprimalité.** « $a \mid bc$ donc $a \mid c$ » n'est vrai que si $\operatorname{PGCD}(a,b) = 1$ : $6 \mid 4 \times 9$ mais $6 \nmid 9$.
- **Confondre « premiers entre eux » et « premiers ».** $14$ et $15$ sont premiers entre eux, mais aucun des deux n'est premier ; $2$ et $4$ ne sont pas premiers entre eux, et $2$ est premier.
- **Confondre « premiers entre eux deux à deux » et « premiers entre eux dans leur ensemble ».** $6, 10, 15$ sont premiers entre eux dans leur ensemble ($\operatorname{PGCD} = 1$), mais aucune paire n'est première entre elle.
- **Utiliser PGCD $\times$ PPCM $= ab$ pour trois nombres.** Cette relation n'est vraie que pour deux entiers : $\operatorname{PGCD}(4,6,10) = 2$, $\operatorname{PPCM}(4,6,10) = 60$, et $2 \times 60 = 120 \ne 4 \times 6 \times 10 = 240$.
- **Oublier que $1$ n'est pas premier et que $2$ l'est.** Le crible commence à $2$ ; $0$ et $1$ ne sont ni premiers ni composés. Le seul nombre premier pair est $2$.
- **Arrêter le test de primalité trop tôt.** Il faut tester tous les nombres premiers $p \le \sqrt n$ ; pour $49$, on doit tester $7$ (car $7^2 = 49$) et conclure que $49$ est composé.
- **Mal appliquer Fermat ou Euler.** L'hypothèse est $\operatorname{PGCD}(a,n) = 1$ (ou $p \nmid a$). Sans elle : $2^4 = 16 \equiv 0 \pmod 8$ et non $1$, bien que $\varphi(8) = 4$. Pour un nombre premier $p$, $\varphi(p) = p - 1$ ; pour $p^k$ ($k \ge 2$), $\varphi(p^k) = p^{k-1}(p-1) \ne p^k - 1$.
- **Croire que le test de Fermat est une preuve de primalité.** S'il échoue, $n$ est composite ; s'il réussit, $n$ est seulement « probablement premier » : les nombres de Carmichael, comme $561 = 3 \times 11 \times 17$, trompent ce test pour toute base première avec $n$.
- **Oublier $k \in \mathbb{Z}$ ou des contraintes dans la solution finale.** Une solution générale doit préciser le paramètre ($k \in \mathbb{Z}$), et une recherche de solutions dans $\mathbb{N}$ doit être justifiée par des inégalités sur $k$.

> **Réflexe.** Avant chaque théorème de ce chapitre, écris ses hypothèses à côté de l'énoncé : « $a$ et $b$ non tous nuls », « $\operatorname{PGCD}(a,b) = 1$ », « $p$ premier », « $p \nmid a$ », « $a, b$ non nuls ». La moitié des erreurs vient d'une hypothèse oubliée.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous prolongent le cours vers les résultats classiques des DS des grands lycées et des premières années de licence. Ils sont démontrés ou explicitement présentés comme des ouvertures.

**A. Le petit théorème de Fermat, démonstration par permutation des restes.** Soit $p$ un nombre premier et $a \in \mathbb{Z}$ avec $p \nmid a$. Considérons les $p-1$ entiers $a, 2a, \dots, (p-1)a$. Modulo $p$, aucun n'est nul (car $p$ est premier et ne divise ni $a$ ni $k \in \{1, \dots, p-1\}$). De plus, ils sont deux à deux distincts modulo $p$ : si $i a \equiv j a \pmod p$ avec $1 \le i, j \le p-1$, alors $p \mid a(i-j)$, et comme $p \nmid a$, le lemme d'Euclide donne $p \mid (i-j)$ ; or $|i-j| < p$, donc $i = j$. Ainsi les restes de $a, 2a, \dots, (p-1)a$ modulo $p$ sont exactement $1, 2, \dots, p-1$, dans un certain ordre. En multipliant toutes ces congruences :
$$a^{p-1}\, (p-1)! \equiv 1 \times 2 \times \cdots \times (p-1) = (p-1)! \pmod p.$$
Comme $p$ est premier et ne divise aucun des entiers $1, \dots, p-1$, il ne divise pas $(p-1)!$ (lemme d'Euclide répété). Le théorème de Gauss permet donc de simplifier par $(p-1)!$ :
$$a^{p-1} \equiv 1 \pmod p.$$
Si $p \mid a$, alors $a^p \equiv 0 \equiv a \pmod p$ ; sinon, on multiplie $a^{p-1} \equiv 1$ par $a$. Dans tous les cas, $a^p \equiv a \pmod p$.

*Exemples.* $3^{2026} \pmod 7$ : $7$ est premier et $7 \nmid 3$, donc l'exposant se réduit modulo $6$. Or $2026 = 6 \times 337 + 4$, donc $3^{2026} \equiv 3^4 = 81 \equiv 4 \pmod 7$. De même, $5^{2026} \pmod 7 \equiv 5^4 = 625 \equiv 2 \pmod 7$.

**B. L'indicatrice d'Euler et le théorème d'Euler.** Pour $n \ge 1$, on note $\varphi(n)$ le nombre d'entiers $x \in \{1, 2, \dots, n\}$ tels que $\operatorname{PGCD}(x,n) = 1$ (avec $\varphi(1) = 1$). Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ est la décomposition de $n$ en facteurs premiers, alors
$$\varphi(n) = n \prod_{i=1}^{r} \left(1 - \frac{1}{p_i}\right) = \prod_{i=1}^{r} p_i^{\alpha_i - 1}(p_i - 1).$$

*Justification de la formule.* Un entier $x \in \{1, \dots, n\}$ n'est pas premier avec $n$ si et seulement s'il est divisible par l'un des $p_i$. Le nombre de multiples de $p_i$ dans $\{1, \dots, n\}$ est $n/p_i$ ; le nombre de multiples de $p_i p_j$ ($i \ne j$) est $n/(p_i p_j)$, etc. Par le principe d'inclusion-exclusion,
$$\varphi(n) = n - \sum_i \frac{n}{p_i} + \sum_{i<j} \frac{n}{p_i p_j} - \cdots + (-1)^r \frac{n}{p_1 \cdots p_r} = n \prod_{i=1}^{r} \left(1 - \frac{1}{p_i}\right).$$
On vérifie que $p_i^{\alpha_i - 1}(p_i - 1) = p_i^{\alpha_i}(1 - 1/p_i)$, d'où la seconde formule. *Exemples.* $\varphi(10) = 10 \times \frac12 \times \frac45 = 4$ ; $\varphi(12) = 12 \times \frac12 \times \frac23 = 4$ (les entiers $1, 5, 7, 11$) ; $\varphi(9) = 9 \times \frac23 = 6$ ; $\varphi(100) = 100 \times \frac12 \times \frac45 = 40$.

**Théorème d'Euler.** Soit $n \ge 2$ et $a \in \mathbb{Z}$ avec $\operatorname{PGCD}(a,n) = 1$. Alors
$$a^{\varphi(n)} \equiv 1 \pmod n.$$

*Démonstration.* Notons $U$ l'ensemble des entiers $x \in \{1, \dots, n\}$ tels que $\operatorname{PGCD}(x,n) = 1$ ; on a $|U| = \varphi(n)$. L'application $x \mapsto$ reste de $a x$ modulo $n$ envoie $U$ dans $U$ : si $\operatorname{PGCD}(x,n) = 1$, alors $\operatorname{PGCD}(ax,n) = 1$. Elle est injective : si $a x \equiv a y \pmod n$ avec $x, y \in U$, alors $n \mid a(x-y)$ et comme $\operatorname{PGCD}(a,n) = 1$, le théorème de Gauss donne $n \mid (x-y)$, donc $x \equiv y \pmod n$, et comme $x, y \in \{1, \dots, n\}$ avec en fait $x, y < n$, $x = y$. Une application injective d'un ensemble fini dans lui-même est bijective : les restes de $ax$ pour $x \in U$ sont donc exactement les éléments de $U$, dans un autre ordre. En multipliant toutes les congruences $a x \equiv$ (un élément de $U$) modulo $n$, on obtient
$$a^{\varphi(n)} P \equiv P \pmod n, \qquad \text{où } P = \prod_{x \in U} x.$$
Or $P$ est premier avec $n$ (produit d'entiers premiers avec $n$, par la conséquence (C3) de Gauss répétée), donc $P$ possède un inverse modulo $n$. En multipliant par cet inverse, il vient $a^{\varphi(n)} \equiv 1 \pmod n$. $\square$

*Exemples.* $3^{2026} \pmod{10}$ : $\operatorname{PGCD}(3,10) = 1$, $\varphi(10) = 4$, et $2026 \equiv 2 \pmod 4$, donc $3^{2026} \equiv 3^2 = 9 \pmod{10}$. $2^{2026} \pmod 9$ : $\varphi(9) = 6$, $2026 \equiv 4 \pmod 6$, donc $2^{2026} \equiv 2^4 = 16 \equiv 7 \pmod 9$. $3^{100} \pmod{100}$ : $\varphi(100) = 40$, donc $3^{100} = (3^{40})^2 \cdot 3^{20} \equiv 3^{20} \pmod{100}$ ; or $3^{10} = 59\,049 \equiv 49 \pmod{100}$, donc $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Ainsi $3^{100} \equiv 1 \pmod{100}$. Le théorème d'Euler généralise Fermat : si $n = p$ est premier, $\varphi(p) = p - 1$.

**C. Ordre de $a$ modulo $n$.** Soit $n \ge 2$ et $a \in \mathbb{Z}$ avec $\operatorname{PGCD}(a,n) = 1$. L'ensemble $\{k \in \mathbb{N}^* \mid a^k \equiv 1 \pmod n\}$ est non vide (il contient $\varphi(n)$ d'après Euler) ; il possède donc un plus petit élément, noté $\operatorname{ord}_n(a)$ et appelé **ordre de $a$ modulo $n$**.

**Proposition.** Si $a^m \equiv 1 \pmod n$, alors $\operatorname{ord}_n(a) \mid m$. En particulier, $\operatorname{ord}_n(a) \mid \varphi(n)$ ; et si $p$ est premier avec $p \nmid a$, alors $\operatorname{ord}_p(a) \mid (p-1)$.

*Démonstration.* Posons $k = \operatorname{ord}_n(a)$ et effectuons la division euclidienne de $m$ par $k$ : $m = k q + r$ avec $0 \le r < k$. Alors
$$1 \equiv a^m = (a^k)^q \, a^r \equiv a^r \pmod n.$$
Si $r > 0$, cela contredit la minimalité de $k$ ; donc $r = 0$ et $k \mid m$. $\square$

**Conséquence (égalité des restes).** Pour $i, j \in \mathbb{N}$ : $a^i \equiv a^j \pmod n \iff i \equiv j \pmod{\operatorname{ord}_n(a)}$. En effet, si $i \ge j$, alors $a^i \equiv a^j$ s'écrit $a^j(a^{i-j} - 1) \equiv 0 \pmod n$ ; comme $a^j$ est inversible modulo $n$, on simplifie par $a^j$ et l'on obtient $a^{i-j} \equiv 1 \pmod n$, c'est-à-dire $\operatorname{ord}_n(a) \mid (i-j)$. La réciproque est immédiate. L'ordre est donc exactement la **période minimale** des puissances de $a$ modulo $n$.

*Exemples.* $\operatorname{ord}_7(2) = 3$ (car $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1$), à comparer avec $\varphi(7) = 6$. $\operatorname{ord}_7(3) = 6$ : les puissances sont $3, 2, 6, 4, 5, 1$ ; on dit alors que $3$ est une **racine primitive** modulo $7$. $\operatorname{ord}_{13}(3) = 3$ ($3^3 = 27 \equiv 1$), $\operatorname{ord}_{11}(2) = 10$ ($2^5 = 32 \equiv -1$), $\operatorname{ord}_{12}(5) = 2$ ($5^2 \equiv 1$). Pour calculer $a^m \pmod n$, on peut réduire $m$ modulo $\operatorname{ord}_n(a)$ : c'est la justification rigoureuse des cycles de la section 5 du chapitre précédent.

**D. Tests de primalité : du crible aux tests probabilistes.**
- **Test naïf par division.** Pour tester $n$, diviser par tous les nombres premiers $p \le \sqrt n$. Le coût est en $\sqrt n$ divisions : efficace pour $n$ jusqu'à $10^{12}$ environ, impraticable pour les nombres de $150$ chiffres utilisés en cryptographie (RSA).
- **Test de Fermat.** Étant donné $n \ge 3$ et une base $a \in \{2, \dots, n-1\}$, on calcule $a^{n-1} \bmod n$ par exponentiation rapide. Si le résultat diffère de $1$ (avec $\operatorname{PGCD}(a,n) = 1$), alors $n$ est **certainement composé**, par contraposée du petit théorème de Fermat. Si le résultat vaut $1$, $n$ est seulement « probablement premier ».
- **Nombres de Carmichael.** Un entier composé $n$ est un **nombre de Carmichael** si $a^{n-1} \equiv 1 \pmod n$ pour tout $a$ premier avec $n$. Le plus petit est
$$561 = 3 \times 11 \times 17.$$
En effet, $560$ est divisible par $3 - 1 = 2$, par $11 - 1 = 10$ et par $17 - 1 = 16$. Si $\operatorname{PGCD}(a,561) = 1$, alors $a$ n'est divisible ni par $3$, ni par $11$, ni par $17$, et Fermat donne $a^2 \equiv 1 \pmod 3$, $a^{10} \equiv 1 \pmod{11}$, $a^{16} \equiv 1 \pmod{17}$. Comme $560$ est multiple de $2$, $10$ et $16$, on obtient $a^{560} \equiv 1$ modulo $3$, $11$ et $17$ ; ces trois nombres étant deux à deux premiers entre eux, $561 \mid (a^{560} - 1)$. Le test de Fermat est donc trompé par $561$ pour **toutes** les bases premières avec $561$. Les nombres de Carmichael suivants sont $1105 = 5 \times 13 \times 17$ et $1729 = 7 \times 13 \times 19$.
- **Test de Miller-Rabin.** En écrivant $n - 1 = 2^s d$ avec $d$ impair, on teste non seulement $a^{n-1} \equiv 1$, mais aussi les racines carrées successives de $1$ modulo $n$ (une racine carrée non triviale de $1$ modulo $n$ révèle que $n$ est composé). C'est un test probabiliste très utilisé en pratique : si $n$ est composé, au plus un quart des bases $a$ le détectent. Le test déterministe polynomial (AKS, 2002) existe, mais reste trop coûteux en pratique.

*Exemple de test de Fermat.* $n = 91 = 7 \times 13$ est composé. Avec $a = 2$, on calcule $2^{90} \bmod 91$ : or $2^{12} = 4096 = 91 \times 45 + 1$, donc $2^{12} \equiv 1$, et $90 = 12 \times 7 + 6$, d'où $2^{90} \equiv 2^6 = 64 \ne 1 \pmod{91}$. Le test détecte bien que $91$ n'est pas premier.

**E. Complément sur les équations diophantiennes : le théorème de Frobenius.** Soient $a, b \ge 2$ deux entiers premiers entre eux. Le plus grand entier qui ne peut **pas** s'écrire $a x + b y$ avec $x, y \in \mathbb{N}$ est
$$N_0 = a b - a - b.$$
Autrement dit, tout entier $n \ge ab - a - b + 1$ s'écrit $n = a x + b y$ avec $x, y \ge 0$.

*Démonstration.*
1. $N_0$ n'est pas représentable. Supposons au contraire $N_0 = a x + b y$ avec $x, y \ge 0$. Alors $ab = a(x+1) + b(y+1)$. Ainsi $a \mid b(y+1)$ ; comme $\operatorname{PGCD}(a,b) = 1$, Gauss donne $a \mid (y+1)$. Or $0 \le y \le \frac{N_0}{b} = a - 1 - \frac{a}{b} < a - 1$, donc $1 \le y + 1 < a$, ce qui est incompatible avec $a \mid (y+1)$.
2. Tout $n \ge N_0 + 1$ est représentable. Par Bézout, il existe des entiers $u, v$ tels que $a u + b v = n$. Écrivons la division euclidienne de $u$ par $b$ : $u = b q + x$ avec $0 \le x \le b - 1$. Alors $n = a x + b(y_0)$ en posant $y_0 = v + a q$. De plus,
$$y_0 = \frac{n - a x}{b} \ge \frac{n - a(b-1)}{b} \ge \frac{(ab - a - b + 1) - ab + a}{b} = \frac{1 - b}{b} > -1.$$
Comme $y_0$ est entier, $y_0 \ge 0$. Ainsi $n = a x + b y_0$ avec $x, y_0 \in \mathbb{N}$. $\square$

*Exemple.* $a = 5$, $b = 3$ : $N_0 = 15 - 5 - 3 = 7$. En effet $7$ n'est pas de la forme $5x + 3y$ avec $x, y \ge 0$ (essayer $x = 0$ ou $1$), tandis que $8 = 5 + 3$, $9 = 3 \times 3$, $10 = 5 \times 2$, et plus généralement tout entier $\ge 8$ est représentable.

**F. Valuation $p$-adique de $n!$ et formule de Legendre.** Pour $n \in \mathbb{N}^*$ et $p$ premier,
$$v_p(n!) = \sum_{k=1}^{+\infty} \left\lfloor \frac{n}{p^k} \right\rfloor.$$

*Démonstration.* On a $v_p(n!) = \sum_{i=1}^{n} v_p(i)$ par la propriété $v_p(mn) = v_p(m) + v_p(n)$. Pour chaque $k \ge 1$, le nombre d'entiers $i \in \{1, \dots, n\}$ tels que $p^k \mid i$ est exactement $\lfloor n/p^k \rfloor$. En sommant sur $k$, un entier $i$ est compté $v_p(i)$ fois (une fois pour chaque $k \le v_p(i)$), d'où la formule. La somme est finie car $p^k > n$ pour $k$ assez grand. $\square$

*Exemples.* $v_2(10!) = 5 + 2 + 1 = 8$, donc $10! = 2^8 \times 3^4 \times 5^2 \times 7$. $v_5(2026!) = 405 + 81 + 16 + 3 = 505$ et $v_2(2026!) = 1013 + 506 + 253 + 126 + 63 + 31 + 15 + 7 + 3 + 1 = 2018$ : le nombre $2026!$ se termine donc par $505$ zéros (autant de facteurs $5$ que de paires $(2,5)$, et il y a davantage de facteurs $2$ que de facteurs $5$). Application à la divisibilité : $2026!$ est divisible par $3^{1010}$ et non par $3^{1011}$, car $v_3(2026!) = 675 + 225 + 75 + 25 + 8 + 2 = 1010$. De même, $v_3(100!) = 33 + 11 + 3 + 1 = 48$, donc $100!$ est divisible par $3^{48}$ et non par $3^{49}$.

**G. Une identité pour trois entiers et la légende de $1729$.** Pour $a, b, c \in \mathbb{N}^*$,
$$\operatorname{PPCM}(a,b,c) = \frac{a b c \, \operatorname{PGCD}(a,b,c)}{\operatorname{PGCD}(a,b)\,\operatorname{PGCD}(b,c)\,\operatorname{PGCD}(c,a)}.$$
Cette identité se démontre en comparant les valuations $p$-adiques des deux membres (exercice classique). Pour $a = 4$, $b = 6$, $c = 10$ : membre de gauche $= 60$, membre de droite $= \frac{240 \times 2}{2 \times 2 \times 2} = 60$. Enfin, le nombre $1729 = 7 \times 13 \times 19$ est à la fois le plus petit nombre de Carmichael somme de deux cubes de deux façons ($1729 = 1^3 + 12^3 = 9^3 + 10^3$) : une curiosité chère à Ramanujan, qui rappelle que l'arithmétique réserve des surprises bien au-delà des tests naïfs.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**PGCD et algorithme d'Euclide.**
- $g = \operatorname{PGCD}(a,b)$ est le plus grand entier positif divisant $a$ et $b$ ; tout diviseur commun divise $g$.
- Réduction euclidienne : si $a = b q + r$, alors $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r)$.
- Algorithme d'Euclide : divisions successives ; le PGCD est le dernier reste non nul.
- $\operatorname{PGCD}(ka,kb) = |k|\operatorname{PGCD}(a,b)$ ; $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(a, b + ac)$.
- Si $g = \operatorname{PGCD}(a,b)$, alors $\operatorname{PGCD}(a/g, b/g) = 1$.

**Bézout.**
- $a u + b v = \operatorname{PGCD}(a,b)$ a des solutions entières.
- $\operatorname{PGCD}(a,b) = 1 \iff \exists u, v \in \mathbb{Z},\ a u + b v = 1$.
- Coefficients non uniques : si $a u + b v = d$, alors $a(u + \frac{b}{d}k) + b(v - \frac{a}{d}k) = d$.
- $a$ est inversible modulo $n \iff \operatorname{PGCD}(a,n) = 1$.

**Gauss.**
- Si $a \mid bc$ et $\operatorname{PGCD}(a,b) = 1$, alors $a \mid c$.
- Si $a \mid c$, $b \mid c$ et $\operatorname{PGCD}(a,b) = 1$, alors $ab \mid c$.
- Si $p$ premier et $p \mid bc$, alors $p \mid b$ ou $p \mid c$.
- Si $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(a,c) = 1$, alors $\operatorname{PGCD}(a,bc) = 1$.
- Simplification : $c x \equiv c y \pmod n \iff x \equiv y \pmod{n/\operatorname{PGCD}(c,n)}$.
- Si $a \mid bc$ et $a \nmid b$, on ne peut rien conclure sans l'hypothèse de coprimalité.

**PPCM.**
- Plus petit multiple commun positif de $a$ et $b$ non nuls ; les multiples communs sont les multiples du PPCM.
- $\operatorname{PGCD}(a,b) \times \operatorname{PPCM}(a,b) = |ab|$ (deux entiers seulement).
- Si $\operatorname{PGCD}(a,b) = 1$, alors $\operatorname{PPCM}(a,b) = |ab|$ ; si $a \mid b$, alors $\operatorname{PPCM}(a,b) = |b|$.
- $\operatorname{PPCM}(a_1, \dots, a_k)$ se calcule de proche en proche ou par les valuations.

**Nombres premiers.**
- $p \ge 2$ est premier si ses seuls diviseurs positifs sont $1$ et $p$ ; $2$ est le seul premier pair.
- Tout $n \ge 2$ a un diviseur premier ; si $n$ est composé, il a un diviseur premier $p \le \sqrt n$.
- Test : diviser $n$ par tous les nombres premiers $p \le \sqrt n$ ; si aucun ne divise, $n$ est premier.
- Crible d'Ératosthène : rayer les multiples des nombres premiers $p$ à partir de $p^2$, pour $p^2 \le N$.
- Il y a une infinité de nombres premiers (Euclide : $N = p_1 \cdots p_k + 1$).

**Décomposition et valuations.**
- Tout $n \ge 2$ s'écrit de façon unique $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, $p_1 < \cdots < p_r$ premiers, $\alpha_i \ge 1$.
- $v_p(n) = \max\{k \mid p^k \mid n\}$ ; $v_p(mn) = v_p(m) + v_p(n)$ ; $m \mid n \iff \forall p,\ v_p(m) \le v_p(n)$.
- $\operatorname{PGCD}$ : minimum des valuations ; $\operatorname{PPCM}$ : maximum des valuations.
- Nombre de diviseurs : $d(n) = \prod (\alpha_i + 1)$.
- Somme des diviseurs : $\sigma(n) = \prod \frac{p_i^{\alpha_i+1} - 1}{p_i - 1}$.
- $\sqrt n \in \mathbb{Q} \iff n$ est un carré parfait.

**Équations diophantiennes.**
- $a x + b y = c$ a des solutions entières $\iff \operatorname{PGCD}(a,b) \mid c$.
- Si $(x_0,y_0)$ est une solution et $d = \operatorname{PGCD}(a,b)$ : $x = x_0 + \frac{b}{d}k$, $y = y_0 - \frac{a}{d}k$, $k \in \mathbb{Z}$.
- Pour les solutions dans $\mathbb{N}$, encadrer $k$ par des inégalités.

**Fermat, Euler, ordre (approfondissement).**
- $p$ premier, $p \nmid a$ : $a^{p-1} \equiv 1 \pmod p$ ; pour tout $a$ : $a^p \equiv a \pmod p$.
- $a^{-1} \equiv a^{p-2} \pmod p$ si $p$ premier et $p \nmid a$.
- $\varphi(n) = n \prod_{p \mid n}(1 - 1/p)$ ; si $\operatorname{PGCD}(a,n) = 1$ : $a^{\varphi(n)} \equiv 1 \pmod n$.
- $\operatorname{ord}_n(a)$ est le plus petit $k \ge 1$ tel que $a^k \equiv 1 \pmod n$ ; il divise $\varphi(n)$, et $a^m \equiv 1 \pmod n \iff \operatorname{ord}_n(a) \mid m$.
- $a^i \equiv a^j \pmod n \iff i \equiv j \pmod{\operatorname{ord}_n(a)}$.
- Nombres de Carmichael : $561 = 3 \times 11 \times 17$, $1105$, $1729$ trompent le test de Fermat.
- Frobenius : si $\operatorname{PGCD}(a,b) = 1$ et $a, b \ge 2$, le plus grand entier non décomposable en $ax + by$ ($x, y \ge 0$) est $ab - a - b$.
- Legendre : $v_p(n!) = \sum_{k \ge 1} \lfloor n/p^k \rfloor$.`,
      },
    ],
    methods: [
      {
        title: "Calculer un PGCD par l'algorithme d'Euclide",
        body: r`1. Remplacer $a$ et $b$ par $|a|$ et $|b|$, puis les ordonner de sorte que $a \ge b > 0$.
2. Effectuer la division euclidienne de $a$ par $b$ : $a = b q + r_1$ avec $0 \le r_1 < b$.
3. Si $r_1 = 0$, alors $\operatorname{PGCD}(a,b) = b$ et l'on s'arrête. Sinon, recommencer avec le couple $(b, r_1)$.
4. Répéter jusqu'à obtenir un reste nul : le **dernier reste non nul** est le PGCD.
5. Vérifier éventuellement le résultat par une décomposition rapide ou une combinaison linéaire.

**Exemple.** Calculer $\operatorname{PGCD}(1071, 462)$.
$$1071 = 2 \times 462 + 147, \qquad 462 = 3 \times 147 + 21, \qquad 147 = 7 \times 21 + 0.$$
Le dernier reste non nul est $21$, donc $\operatorname{PGCD}(1071,462) = 21$. Contrôle : $1071 = 21 \times 51$ et $462 = 21 \times 22$, avec $\operatorname{PGCD}(51,22) = 1$ (car $51 = 2 \times 22 + 7$, $22 = 3 \times 7 + 1$).`,
      },
      {
        title: "Trouver une relation de Bézout",
        body: r`1. Appliquer l'algorithme d'Euclide à $a$ et $b$ jusqu'au dernier reste non nul $g = \operatorname{PGCD}(a,b)$.
2. Partir de la division qui donne ce dernier reste : $g = r_{n-2} - q_{n-1} r_{n-1}$.
3. Remplacer successivement chaque reste $r_i$ par son expression issue de la division précédente, jusqu'à n'obtenir que des multiples de $a$ et de $b$.
4. Regrouper : $g = a u + b v$ ; donner une valeur de $u$ et de $v$.
5. Vérifier l'égalité avec les valeurs trouvées.
Pour $a u + b v = 1$ (cas où $\operatorname{PGCD}(a,b) = 1$), tous les couples solutions sont $u + b k$, $v - a k$ ($k \in \mathbb{Z}$) ; pour $a u + b v = g$, ils sont $u + \frac{b}{g}k$, $v - \frac{a}{g}k$.

**Exemple.** Relation de Bézout pour $a = 154$ et $b = 33$.
$$154 = 4 \times 33 + 22, \qquad 33 = 1 \times 22 + 11, \qquad 22 = 2 \times 11.$$
On remonte :
$$11 = 33 - 1 \times 22 = 33 - (154 - 4 \times 33) = 5 \times 33 - 154.$$
Donc $\operatorname{PGCD}(154,33) = 11$ et $154 \times (-1) + 33 \times 5 = 11$. Vérification : $-154 + 165 = 11$. Toutes les relations sont $154(-1 + 3k) + 33(5 - 14k) = 11$.`,
      },
      {
        title: "Résoudre une congruence en simplifiant par le PGCD",
        body: r`1. Écrire l'équation sous la forme $a x \equiv b \pmod n$ et calculer $d = \operatorname{PGCD}(a,n)$.
2. Si $d \nmid b$, il n'y a aucune solution : conclure.
3. Si $d \mid b$, diviser $a$, $b$ et $n$ par $d$ : on obtient $a' x \equiv b' \pmod{n'}$ avec $\operatorname{PGCD}(a',n') = 1$.
4. Trouver l'inverse $u$ de $a'$ modulo $n'$ (par tâtonnement ou par Bézout), puis $x_0 \equiv u b' \pmod{n'}$.
5. Les $d$ solutions modulo $n$ sont $x_0, x_0 + n', x_0 + 2n', \dots, x_0 + (d-1)n'$. Vérifier l'une d'elles.

**Exemple.** Résoudre $14x \equiv 21 \pmod{35}$.
Ici $d = \operatorname{PGCD}(14,35) = 7$, et $7 \mid 21$. En divisant par $7$ :
$$2x \equiv 3 \pmod 5.$$
L'inverse de $2$ modulo $5$ est $3$ (car $2 \times 3 = 6 \equiv 1$) ; donc $x \equiv 3 \times 3 = 9 \equiv 4 \pmod 5$. Les $7$ solutions modulo $35$ sont
$$x \equiv 4,\ 9,\ 14,\ 19,\ 24,\ 29,\ 34 \pmod{35}.$$
Vérification pour $x = 4$ : $14 \times 4 = 56 = 35 + 21 \equiv 21 \pmod{35}$.`,
      },
      {
        title: "Décomposer pour calculer PGCD, PPCM et diviseurs",
        body: r`1. Décomposer chaque entier en produit de facteurs premiers (divisions successives par $2, 3, 5, \dots$ jusqu'à $\sqrt n$).
2. Pour le PGCD, prendre chaque nombre premier commun avec le **plus petit** exposant ; pour le PPCM, prendre chaque nombre premier présent avec le **plus grand** exposant.
3. Contrôler avec $\operatorname{PGCD}(a,b) \times \operatorname{PPCM}(a,b) = ab$ lorsqu'il s'agit de deux nombres.
4. Pour le nombre de diviseurs, calculer $\prod (\alpha_i + 1)$ ; pour leur somme, appliquer la formule $\prod \frac{p_i^{\alpha_i+1} - 1}{p_i - 1}$.

**Exemple.** Pour $a = 360$ et $b = 84$ :
$$360 = 2^3 \times 3^2 \times 5, \qquad 84 = 2^2 \times 3 \times 7.$$
Alors $\operatorname{PGCD}(360,84) = 2^2 \times 3 = 12$ et $\operatorname{PPCM}(360,84) = 2^3 \times 3^2 \times 5 \times 7 = 2520$. Contrôle : $12 \times 2520 = 30\,240 = 360 \times 84$. Le nombre de diviseurs de $360$ est $(3+1)(2+1)(1+1) = 24$.`,
      },
      {
        title: "Tester la primalité d'un entier",
        body: r`1. Si $n < 2$, $n$ n'est pas premier ; si $n = 2$ ou $n = 3$, il est premier.
2. Calculer une valeur approchée de $\sqrt n$ (ou déterminer le plus grand entier $m$ tel que $m^2 \le n$).
3. Diviser $n$ par tous les nombres premiers $p \le m$ (utiliser les critères de divisibilité pour aller plus vite).
4. Si un nombre premier $p \le m$ divise $n$, exhiber la factorisation $n = p \times q$ et conclure que $n$ est composé.
5. Si aucun ne divise $n$, conclure que $n$ est premier, en justifiant : tout entier composé possède un diviseur premier $\le \sqrt n$.

**Exemple.** Montrer que $197$ est premier.
On a $14^2 = 196 \le 197 < 225 = 15^2$, donc il suffit de tester les nombres premiers $2, 3, 5, 7, 11, 13$ :
- $197$ est impair ; $1 + 9 + 7 = 17$ n'est pas divisible par $3$ ; $197$ ne se termine pas par $0$ ou $5$ ;
- $197 = 7 \times 28 + 1$, $197 = 11 \times 17 + 10$, $197 = 13 \times 15 + 2$.
Aucun reste n'est nul, donc $197$ est premier. (À comparer avec $323 = 17 \times 19$ : $323$ est composé, et son plus petit facteur premier $17$ vérifie bien $17 \le \sqrt{323} \approx 17{,}97$.)`,
      },
      {
        title: "Résoudre une équation diophantienne ax + by = c",
        body: r`1. Calculer $d = \operatorname{PGCD}(a,b)$. Si $d \nmid c$, l'équation n'a aucune solution entière : conclure.
2. Diviser éventuellement l'équation par $d$ pour travailler avec $a' x + b' y = c'$ où $\operatorname{PGCD}(a',b') = 1$.
3. Trouver une solution particulière $(x_0, y_0)$ : soit par Bézout ($a' u + b' v = 1$, puis $(u c', v c')$), soit par une congruence judicieuse.
4. Écrire la solution générale : $x = x_0 + b' k$, $y = y_0 - a' k$, avec $k \in \mathbb{Z}$.
5. Vérifier la solution particulière, puis, si l'énoncé demande $x, y \ge 0$ ou $x, y \in \mathbb{N}$, résoudre les inégalités sur $k$ et lister les couples.

**Exemple.** Résoudre $5x + 3y = 47$ dans $\mathbb{N}^2$.
$\operatorname{PGCD}(5,3) = 1$. Par Bézout : $1 = 2 \times 3 - 5$, donc $5 \times (-1) + 3 \times 2 = 1$. En multipliant par $47$ : $5 \times (-47) + 3 \times 94 = 47$. Une solution particulière est $(-47;94)$. Les solutions entières sont
$$x = -47 + 3k, \qquad y = 94 - 5k, \qquad k \in \mathbb{Z}.$$
Condition $x \ge 0$ : $3k \ge 47$, donc $k \ge 16$ (car $k$ est entier). Condition $y \ge 0$ : $5k \le 94$, donc $k \le 18$. Ainsi $k \in \{16, 17, 18\}$, d'où les couples $(1;14)$, $(4;9)$ et $(7;4)$. Vérification : $5 \times 1 + 3 \times 14 = 47$, $5 \times 4 + 3 \times 9 = 47$, $5 \times 7 + 3 \times 4 = 47$.`,
      },
      {
        title: "Calculer un reste avec Fermat ou Euler",
        body: r`1. Identifier le module : s'il est premier ($p$) et si $p \nmid a$, on peut réduire l'exposant modulo $p - 1$ (Fermat) ; plus généralement, si $\operatorname{PGCD}(a,n) = 1$, on peut réduire l'exposant modulo $\varphi(n)$ (Euler).
2. Calculer $\varphi(n) = n \prod_{p \mid n}(1 - 1/p)$ si nécessaire.
3. Effectuer la division euclidienne de l'exposant $m$ par $p - 1$ ou $\varphi(n)$ : $m = q M + s$ avec $0 \le s < M$.
4. Remplacer : $a^m \equiv a^s \pmod n$ (si $s = 0$, $a^0 = 1$). Calculer $a^s$ modulo $n$ par puissances successives.
5. Donner le reste normalisé. Vérifier auparavant que l'hypothèse ($p \nmid a$, ou $\operatorname{PGCD}(a,n) = 1$) est bien satisfaite.

**Exemple.** Calculons $3^{2026}$ modulo $7$, puis $2^{2026}$ modulo $9$.
- $7$ est premier et $7 \nmid 3$ : Fermat donne $3^6 \equiv 1 \pmod 7$. Or $2026 = 6 \times 337 + 4$, donc
$$3^{2026} \equiv 3^4 = 81 \equiv 4 \pmod 7.$$
- $\operatorname{PGCD}(2,9) = 1$ et $\varphi(9) = 9 \times \frac23 = 6$ : Euler donne $2^6 \equiv 1 \pmod 9$. Comme $2026 = 6 \times 337 + 4$,
$$2^{2026} \equiv 2^4 = 16 \equiv 7 \pmod 9.$$
En revanche, pour $7^{2026}$ modulo $7$, on ne peut pas appliquer Fermat : $7 \mid 7$, et $7^{2026} \equiv 0 \pmod 7$.`,
      },
    ],
  },
};
