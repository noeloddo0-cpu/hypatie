import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Seconde, chapitres « Arithmétique » et « Calcul algébrique ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde2: Record<string, CoursePack> = {
  "2nde-arithmetique": {
    objectives: [
      "Utiliser la division euclidienne et écrire $a = bq + r$ avec $0 \\le r < b$",
      "Démontrer une divisibilité à l'aide des combinaisons linéaires et d'une disjonction de cas",
      "Calculer des restes et raisonner par congruences modulo un entier naturel",
      "Définir un nombre premier, tester la primalité et décomposer un entier en produit de facteurs premiers",
      "Calculer le PGCD et le PPCM de deux entiers par décomposition ou par l'algorithme d'Euclide",
      "Appliquer le théorème de Bézout et le lemme de Gauss à des problèmes de divisibilité",
      "Résoudre une équation diophantienne simple ou prouver qu'une équation n'a pas de solution",
      "Rédiger une démonstration d'arithmétique rigoureuse, en citant les théorèmes et leurs hypothèses",
    ],
    sections: [
      {
        title: "Introduction : l'arithmétique, la science des entiers",
        body: r`L'arithmétique est la branche des mathématiques qui étudie les **nombres entiers** : leurs diviseurs, leurs restes dans les divisions, leur décomposition en facteurs premiers et les équations que l'on cherche à résoudre en nombres entiers. Sa simplicité apparente est trompeuse : des questions formulées en une ligne (un nombre est-il premier ? combien de diviseurs possède-t-il ?) cachent des raisonnements d'une grande finesse, où chaque mot compte.

C'est pourquoi les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) font de l'arithmétique un de leurs terrains de prédilection dès la Seconde : un énoncé court, un calcul modeste, mais une rédaction exigeante. On y retrouve tout ce qui fait la valeur d'une copie : la rigueur du raisonnement par disjonction de cas, le choix de bons restes, la citation exacte du théorème utilisé et de ses hypothèses.

**Ce chapitre sert toute l'année et au-delà.** Les congruences rencontrées ici reviendront pour étudier la parité d'une expression, le signe d'un polynôme ou la périodicité d'une suite ; le PGCD et la décomposition en facteurs premiers éclairent la simplification des fractions et des racines carrées ; les critères de divisibilité permettent de contrôler un calcul. En Terminale, le théorème de Bézout et le petit théorème de Fermat seront au cœur de l'option mathématiques expertes.

**Prérequis de collège et de début de Seconde** : opérations dans $\mathbb{Z}$, priorités des opérations, critères de divisibilité par $2$, $3$, $4$, $5$ et $9$, écriture décimale d'un entier, distributivité et identités remarquables.

**Ce que tu dois savoir faire à la fin du chapitre** : écrire une division euclidienne sans te tromper sur le quotient ni sur le signe du reste ; prouver une divisibilité par une combinaison linéaire ou par disjonction de cas ; décomposer un entier et en déduire PGCD, PPCM et nombre de diviseurs ; calculer un reste de puissance par congruences ; résoudre une équation du type $ax + by = c$ ou expliquer pourquoi elle n'a pas de solution.`,
      },
      {
        title: "1. Divisibilité dans $\\mathbb{Z}$",
        body: r`**Définition.** Soient $a \in \mathbb{Z}$ et $b \in \mathbb{Z}$ avec $b \ne 0$. On dit que $b$ **divise** $a$, et on note $b \mid a$, s'il existe un entier $k \in \mathbb{Z}$ tel que
$$a = kb.$$
On dit aussi que $a$ est un **multiple** de $b$, ou que $b$ est un **diviseur** de $a$.

**Exemples.** $7 \mid 42$ car $42 = 7 \times 6$ ; $-5 \mid 35$ car $35 = (-5) \times (-7)$ ; $1 \mid n$ et $n \mid n$ pour tout $n \in \mathbb{Z}$ ; $6 \nmid 45$ car la division euclidienne donne $45 = 6 \times 7 + 3$, avec un reste non nul. Remarquons que $a = 1 \times a$, donc tout entier divise $0$, et que les diviseurs de $0$ sont tous les entiers non nuls.

> **Vocabulaire.** $b \mid a$ est une **relation** (« $b$ divise $a$ ») ; la fraction $\frac{a}{b}$ est un **nombre**. Écrire « $7/42$ » n'a rien à voir avec « $7 \mid 42$ ». De même, $b \nmid a$ signifie que $b$ ne divise pas $a$.

**Propriétés élémentaires.** Pour tous entiers $a$, $b$, $c$ non nuls là où c'est nécessaire :
- **Réflexivité** : $a \mid a$.
- **Transitivité** : si $a \mid b$ et $b \mid c$, alors $a \mid c$.
- **Passage au multiple** : si $a \mid b$, alors $ac \mid bc$ ; réciproquement, si $c \ne 0$ et $ac \mid bc$, alors $a \mid b$.
- **Antisymétrie** : si $a \mid b$ et $b \mid a$ avec $a \ne 0$ et $b \ne 0$, alors $a = b$ ou $a = -b$.

**Démonstration de la transitivité.** Supposons $a \mid b$ et $b \mid c$. Il existe $k \in \mathbb{Z}$ et $\ell \in \mathbb{Z}$ tels que $b = ak$ et $c = b\ell$. En remplaçant $b$ par $ak$ dans la seconde égalité :
$$c = b\ell = (ak)\ell = a(k\ell).$$
Comme $k\ell \in \mathbb{Z}$, on a bien $a \mid c$.

**Démonstration de la combinaison linéaire.** Soient $a$, $b$ et $d$ des entiers avec $d \ne 0$. Si $d \mid a$ et $d \mid b$, alors, pour tous entiers $u$ et $v$,
$$d \mid (au + bv).$$
En effet, écrivons $a = dq$ et $b = dp$ avec $p, q \in \mathbb{Z}$. Alors
$$au + bv = dqu + dpv = d(qu + pv),$$
et $qu + pv \in \mathbb{Z}$, donc $d \mid (au + bv)$.

**Conséquences utiles.** Si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$ (prendre $u = v = 1$) et $d \mid (a-b)$ (prendre $u = 1$, $v = -1$). Réciproquement, si $d \mid a$ et $d \mid (a+b)$, alors $d \mid b$ puisque $b = (a+b) - a$. C'est le réflexe fondamental : **on élimine les termes en combinant les expressions pour faire apparaître une constante**.

**Exemple résolu.** Montrons que pour tout entier naturel $n$, $n(n+3)$ est pair. Si $n$ est pair, alors $n = 2k$ et $n(n+3) = 2k(n+3)$ est pair. Si $n$ est impair, alors $n = 2k+1$ et $n + 3 = 2k + 4 = 2(k+2)$ est pair, donc le produit $n(n+3)$ est pair. Les deux cas recouvrent tous les entiers naturels, donc la propriété est vraie pour tout $n \in \mathbb{N}$.

**Deux pièges à connaître.**
- $a \mid bc$ n'entraîne pas $a \mid b$ ou $a \mid c$ : on a $6 \mid (2 \times 3)$, mais $6 \nmid 2$ et $6 \nmid 3$. Le lemme de Gauss (section 8) précise dans quel cas la conclusion est vraie.
- Si $a \mid c$ et $b \mid c$, on ne peut pas conclure que $ab \mid c$ : $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$.`,
      },
      {
        title: "2. Division euclidienne",
        body: r`La division euclidienne est l'outil de base de toute l'arithmétique : elle remplace un entier quelconque par un reste compris entre $0$ et le diviseur, ce qui rend les calculs finis.

**Théorème (division euclidienne).** Pour tout entier $a \in \mathbb{Z}$ et tout entier $b \in \mathbb{N}^*$, il existe **un unique** couple $(q, r) \in \mathbb{Z} \times \mathbb{N}$ tel que
$$a = bq + r \qquad \text{et} \qquad 0 \le r < b.$$
Le nombre $q$ est le **quotient** et $r$ le **reste** de la division euclidienne de $a$ par $b$.

**Démonstration de l'existence.** Traitons d'abord le cas $a \ge 0$. Considérons l'ensemble des entiers naturels $k$ tels que $bk \le a$. Il est non vide (il contient $0$) et majoré par $a$ (car $b \ge 1$ entraîne $k \le bk \le a$ pour $k \ge 0$). Il possède donc un plus grand élément ; notons-le $q$, et posons $r = a - bq$. Par définition de $q$, on a $r \ge 0$. Si l'on avait $r \ge b$, alors $a - b(q+1) = r - b \ge 0$, donc $b(q+1) \le a$, ce qui contredit la maximalité de $q$. Ainsi $0 \le r < b$.

Si $a < 0$, appliquons ce qui précède à $-a > 0$ : il existe $q' \in \mathbb{N}$ et $r'$ avec $0 \le r' < b$ tels que $-a = bq' + r'$. Alors $a = b(-q') - r'$. Si $r' = 0$, on a $a = b(-q') + 0$. Si $0 < r' < b$, écrivons
$$a = b(-q' - 1) + (b - r'),$$
et le reste $r = b - r'$ vérifie $0 < r < b$. L'existence est établie dans tous les cas.

**Démonstration de l'unicité.** Supposons que $a = bq + r = bq' + r'$ avec $0 \le r < b$ et $0 \le r' < b$. Alors
$$b(q - q') = r' - r.$$
Le membre de gauche est un multiple de $b$, donc $b \mid (r' - r)$. Or $-b < r' - r < b$, et le seul multiple de $b$ situé strictement entre $-b$ et $b$ est $0$. Par conséquent $r' - r = 0$, c'est-à-dire $r' = r$. Ensuite $b(q - q') = 0$ et $b \ne 0$ donnent $q = q'$.

**Exemples.**
- $143 = 7 \times 20 + 3$ : quotient $20$, reste $3$.
- $-143 = 7 \times (-21) + 4$ : quotient $-21$, reste $4$. Vérifions : $7 \times (-21) = -147$ et $-147 + 4 = -143$. Le reste est bien compris entre $0$ et $6$. Écrire $-143 = 7 \times (-20) - 3$ est **faux** au sens de la division euclidienne, car $-3$ n'est pas un reste autorisé.
- $143 = 12 \times 11 + 11$ : quotient $11$, reste $11$.

> **Le reste est toujours positif ou nul, et strictement inférieur au diviseur.** La condition $0 \le r < b$ fait toute l'utilité du théorème : sans elle, l'écriture $a = bq + r$ ne serait pas unique.

**Lecture par les restes.** Pour $b = 2$, tout entier s'écrit $2k$ (pair) ou $2k+1$ (impair). Pour $b = 3$, tout entier s'écrit $3k$, $3k+1$ ou $3k+2$. Ces écritures sont la base des raisonnements par disjonction de cas : pour étudier une propriété portant sur tous les entiers, on partage souvent selon le reste de $n$ dans la division par $2$, $3$, $4$ ou $8$.

**Exemple.** Montrer que le carré d'un entier n'est jamais de la forme $4k+2$. Si $n = 2m$, alors $n^2 = 4m^2$, de reste $0$ modulo $4$. Si $n = 2m+1$, alors
$$n^2 = 4m^2 + 4m + 1 = 4(m^2 + m) + 1,$$
de reste $1$ modulo $4$. Les restes possibles de $n^2$ dans la division par $4$ sont donc $0$ et $1$ seulement.`,
      },
      {
        title: "3. Congruences et calcul des restes",
        body: r`La notion de congruence, introduite par Gauss, permet de raisonner sur les seuls restes sans réécrire à chaque fois une division euclidienne.

**Définition.** Soit $n \in \mathbb{N}^*$. On dit que deux entiers $a$ et $b$ sont **congrus modulo $n$**, et on note
$$a \equiv b \pmod{n},$$
lorsque $n \mid (a - b)$. Il revient au même de dire que $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

**Justification de l'équivalence.** Écrivons $a = nq + r$ et $b = nq' + r'$ avec $0 \le r, r' < n$. Alors $a - b = n(q - q') + (r - r')$. Si $n \mid (a-b)$, alors $n \mid (r - r')$ ; comme $|r - r'| < n$, cela force $r = r'$. Réciproquement, si $r = r'$, alors $a - b = n(q - q')$ est divisible par $n$.

**Exemples.** $17 \equiv 2 \pmod{5}$ ; $-1 \equiv 8 \pmod{9}$ ; $2^3 = 8 \equiv 1 \pmod{7}$ ; $10 \equiv -1 \pmod{11}$. En revanche, $10 \not\equiv 3 \pmod{4}$, car $4 \nmid 7$.

**Propriétés.** Soit $n \in \mathbb{N}^*$. Pour tous entiers $a$, $b$, $c$, $d$ et tout $k \in \mathbb{N}$ :
- (réflexivité) $a \equiv a \pmod{n}$ ;
- (symétrie) si $a \equiv b \pmod{n}$, alors $b \equiv a \pmod{n}$ ;
- (transitivité) si $a \equiv b \pmod{n}$ et $b \equiv c \pmod{n}$, alors $a \equiv c \pmod{n}$ ;
- (addition) si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors $a + c \equiv b + d \pmod{n}$ ;
- (multiplication) si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors $ac \equiv bd \pmod{n}$ ;
- (puissances) si $a \equiv b \pmod{n}$, alors $a^k \equiv b^k \pmod{n}$.

**Démonstration.** Les trois premiers points traduisent que $n \mid 0$ et que la divisibilité est symétrique et transitive. Pour l'addition, écrivons $a - b = nu$ et $c - d = nv$ ; alors
$$(a + c) - (b + d) = nu + nv = n(u + v),$$
donc $n \mid \big((a+c) - (b+d)\big)$. Pour la multiplication, on écrit
$$ac - bd = ac - bc + bc - bd = c(a - b) + b(c - d) = n(cu + bv),$$
donc $ac \equiv bd \pmod{n}$. Le point sur les puissances s'obtient par récurrence sur $k$ en appliquant $k$ fois la propriété de multiplication avec $c = a$ et $d = b$.

> **Ce qu'on peut faire :** additionner, retrancher, multiplier, élever à une puissance, remplacer un facteur par un nombre qui lui est congru. **Ce qu'on ne peut pas faire :** diviser par un entier quelconque, ou simplifier un facteur sans précaution.

**Pourquoi la division est dangereuse.** On a $2 \times 3 \equiv 4 \times 3 \pmod{6}$, puisque $6 \equiv 12 \equiv 0 \pmod{6}$, mais $2 \not\equiv 4 \pmod{6}$. Simplifier par $3$ a changé la vérité de la congruence. On peut en revanche simplifier par $c$ lorsque $\mathrm{PGCD}(c, n) = 1$ (lemme de Gauss, section 8).

**Exemple 1 : reste d'une puissance.** Calculons le reste de $2^{10}$ dans la division par $7$. On remarque que $2^3 = 8 \equiv 1 \pmod{7}$. Or $10 = 3 \times 3 + 1$, donc
$$2^{10} = (2^3)^3 \times 2^1 \equiv 1^3 \times 2 = 2 \pmod{7}.$$
Le reste est $2$. Vérification directe : $2^{10} = 1024 = 7 \times 146 + 2$.

**Exemple 2 : chiffre des unités.** Le chiffre des unités d'un entier est son reste modulo $10$. Pour $2^{2025}$, calculons les puissances de $2$ modulo $10$ : $2^1 \equiv 2$, $2^2 \equiv 4$, $2^3 \equiv 8$, $2^4 \equiv 16 \equiv 6$, $2^5 \equiv 12 \equiv 2$. La suite des restes se répète avec la période $4$. Comme $2025 = 4 \times 506 + 1$, on a
$$2^{2025} = (2^4)^{506} \times 2 \equiv 6^{506} \times 2 \pmod{10}.$$
Or $6^2 = 36 \equiv 6 \pmod{10}$, donc par récurrence $6^{506} \equiv 6 \pmod{10}$, et $2^{2025} \equiv 6 \times 2 = 12 \equiv 2 \pmod{10}$. Le chiffre des unités de $2^{2025}$ est $2$.

**Exemple 3 : carrés modulo $3$.** Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{3}$. En effet, si $n \equiv 0$, alors $n^2 \equiv 0$ ; si $n \equiv 1$, alors $n^2 \equiv 1$ ; si $n \equiv 2 \equiv -1$, alors $n^2 \equiv (-1)^2 = 1$. Cette observation élémentaire permet souvent de prouver qu'une équation n'a pas de solution (voir section 8).`,
      },
      {
        title: "4. Nombres premiers",
        body: r`**Définition.** Un entier naturel $p$ est **premier** s'il possède exactement deux diviseurs positifs : $1$ et $p$. Autrement dit, $p$ est premier si et seulement si $p \ge 2$ et aucun entier $d$ avec $2 \le d \le p-1$ ne divise $p$.

**Premières remarques.**
- $0$ n'est pas premier (il a une infinité de diviseurs) et $1$ n'est pas premier (il n'a qu'un seul diviseur positif). Le plus petit nombre premier est $2$.
- $2$ est le seul nombre premier pair : tout entier pair supérieur ou égal à $4$ est divisible par $2$ et distinct de $2$.
- Les nombres premiers inférieurs à $50$ sont $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$, $43$, $47$. Il y en a $25$ inférieurs à $100$.

**Lemme.** Tout entier $n \ge 2$ possède au moins un diviseur premier.

**Démonstration.** L'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$ est non vide (il contient $n$). Soit $p$ le plus petit d'entre eux. Si $p$ n'était pas premier, il s'écrirait $p = ab$ avec $1 < a < p$ ; alors $a$ diviserait $p$, donc $a$ diviserait $n$ par transitivité, et $2 \le a < p$, ce qui contredit la minimalité de $p$. Donc $p$ est premier.

**Théorème (test de primalité).** Un entier $n \ge 2$ est composé (c'est-à-dire non premier) si et seulement s'il possède un diviseur premier $p$ tel que $p \le \sqrt{n}$. En pratique, pour savoir si $n$ est premier, il suffit de tester les diviseurs premiers $p$ tels que $p^2 \le n$.

**Démonstration.** Si $n = ab$ avec $2 \le a \le b$, alors $a^2 \le ab = n$, donc $a \le \sqrt{n}$ ; d'après le lemme, $a$ possède un diviseur premier $p$, qui vérifie $p \le a \le \sqrt{n}$ et $p \mid n$. Réciproquement, si $p$ est un diviseur premier de $n$ avec $p \le \sqrt{n}$, alors $p < n$ (car $p \le \sqrt{n} < n$ pour $n \ge 2$), donc $n$ n'est pas premier.

**Exemples.**
- $97$ est-il premier ? Il suffit de tester $2$, $3$, $5$, $7$, car $11^2 = 121 > 97$. Or $97$ n'est divisible ni par $2$, ni par $3$ ($9 + 7 = 16$), ni par $5$, ni par $7$ ($7 \times 13 = 91$, $7 \times 14 = 98$). Donc $97$ est premier.
- $323$ est-il premier ? On teste les nombres premiers $p$ tels que $p^2 \le 323$, c'est-à-dire $p \le 17$ : $2$, $3$, $5$, $7$, $11$, $13$, $17$. Les divisions par $2$, $3$, $5$, $7$, $11$, $13$ donnent des restes non nuls, mais $323 = 17 \times 19$. Donc $323$ n'est pas premier.
- $91 = 7 \times 13$ n'est pas premier ; $87 = 3 \times 29$ non plus.

**Le crible d'Ératosthène.** Pour obtenir la liste des nombres premiers jusqu'à une borne $N$, on écrit tous les entiers de $2$ à $N$, on conserve $2$ et on raye tous les multiples de $2$ autres que $2$ ; on conserve le premier nombre non rayé ($3$), on raye ses multiples, et on recommence. À la fin, seuls restent les nombres premiers. Le test de primalité ci-dessus justifie que l'on peut s'arrêter dès que $p^2 > N$.

**Théorème (Euclide).** Il existe une infinité de nombres premiers.

**Démonstration (par l'absurde).** Supposons qu'il n'existe qu'un nombre fini de nombres premiers, notés $p_1, p_2, \ldots, p_r$. Considérons l'entier
$$N = p_1 p_2 \cdots p_r + 1.$$
On a $N \ge 3$. D'après le lemme, $N$ possède un diviseur premier $q$. Or $q$ est l'un des $p_i$. Ainsi $p_i \mid N$ et $p_i \mid (p_1 p_2 \cdots p_r)$ ; par différence,
$$p_i \mid \big(N - p_1 p_2 \cdots p_r\big) = 1.$$
C'est impossible, car $p_i \ge 2$. L'hypothèse de l'absurde est donc fausse : il existe une infinité de nombres premiers.

> **Attention.** Les nombres premiers ne suivent aucune formule simple. Par exemple, $2^{11} - 1 = 2047 = 23 \times 89$ n'est pas premier, bien que $11$ le soit. Pour tester la primalité d'un grand nombre, il faut un véritable argument (ou un algorithme), jamais une analogie sur les premiers exemples.`,
      },
      {
        title: "5. Décomposition en produit de facteurs premiers",
        body: r`**Théorème fondamental de l'arithmétique.** Tout entier $n \ge 2$ s'écrit comme un produit de nombres premiers :
$$n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r},$$
où $p_1 < p_2 < \cdots < p_r$ sont des nombres premiers distincts et $\alpha_1, \ldots, \alpha_r$ des entiers strictement positifs. Cette écriture est **unique**, à l'ordre des facteurs près.

**Démonstration de l'existence.** Supposons qu'il existe un entier $n \ge 2$ ne s'écrivant pas comme produit de nombres premiers, et choisissons le plus petit un tel $n$. L'entier $n$ n'est pas premier (sinon il s'écrirait avec un seul facteur). Il est donc composé : $n = ab$ avec $2 \le a < n$ et $2 \le b < n$. Par minimalité de $n$, les entiers $a$ et $b$ s'écrivent chacun comme produit de nombres premiers ; en multipliant ces deux écritures, on obtient une écriture de $n$ en produit de nombres premiers, contradiction.

**Lemme d'Euclide.** Si $p$ est un nombre premier et si $p \nmid a$ (avec $a \in \mathbb{Z}$), alors il existe des entiers $u$ et $v$ tels que
$$up + va = 1.$$
Plus généralement, si $p$ est premier et $p \mid ab$, alors $p \mid a$ ou $p \mid b$.

**Démonstration.** Supposons $p$ premier et $p \nmid a$. Considérons l'ensemble
$$S = \{up + va \mid u, v \in \mathbb{Z} \text{ et } up + va > 0\}.$$
Il est non vide (il contient $p$, pour $u = 1$ et $v = 0$). Soit $d$ son plus petit élément, et écrivons $d = u_0 p + v_0 a$. Effectuons la division euclidienne de $a$ par $d$ : $a = dq + r$ avec $0 \le r < d$. Alors
$$r = a - qd = a - q(u_0 p + v_0 a) = (-q u_0)p + (1 - q v_0)a.$$
Si l'on avait $r > 0$, alors $r \in S$ avec $r < d$, ce qui contredit la minimalité de $d$. Donc $r = 0$, c'est-à-dire $d \mid a$. De la même façon, en divisant $p$ par $d$, on montre que $d \mid p$. Ainsi $d$ est un diviseur de $p$. Comme $p$ est premier et que $d \mid a$ avec $p \nmid a$, on a $d \ne p$ ; il reste donc $d = 1$. On a bien $u_0 p + v_0 a = 1$.

Montrons maintenant la seconde affirmation. Si $p \mid ab$ et $p \nmid a$, écrivons $u_0 p + v_0 a = 1$ et multiplions par $b$ :
$$b = u_0 p b + v_0 (ab).$$
Or $p \mid u_0 p b$ et $p \mid v_0 (ab)$ (car $p \mid ab$) ; donc $p \mid b$. Si $p \nmid a$, on a donc $p \mid b$, ce qui prouve que $p \mid a$ ou $p \mid b$.

**Démonstration de l'unicité.** Supposons que
$$n = p_1 p_2 \cdots p_r = q_1 q_2 \cdots q_s,$$
où les $p_i$ et les $q_j$ sont des nombres premiers, $r \ge 1$ et $s \ge 1$. Raisonnons par récurrence sur $r$. Si $r = 1$, alors $p_1 = q_1 \cdots q_s$ ; comme $q_1$ divise le premier membre $p_1$ qui est premier, $q_1 = p_1$ et $s = 1$. Si $r \ge 2$, alors $p_1$ divise $q_1 q_2 \cdots q_s$ ; en appliquant le lemme d'Euclide de proche en proche, $p_1$ divise l'un des $q_j$. Comme $p_1$ et $q_j$ sont premiers, $p_1 = q_j$. En simplifiant par ce facteur commun, on obtient
$$p_2 \cdots p_r = q_1 \cdots q_{j-1} q_{j+1} \cdots q_s,$$
et l'hypothèse de récurrence donne l'égalité des deux listes de facteurs. L'unicité est démontrée.

> **En pratique**, pour décomposer $n$, on le divise successivement par les nombres premiers $2, 3, 5, 7, \ldots$ jusqu'à obtenir $1$. On range ensuite les facteurs par ordre croissant.

**Exemples de décomposition.**
- $360 = 36 \times 10 = 2^2 \times 3^2 \times 2 \times 5 = 2^3 \times 3^2 \times 5$.
- $2025 = 81 \times 25 = 3^4 \times 5^2$.
- $999 = 27 \times 37 = 3^3 \times 37$.
- $2310 = 2 \times 3 \times 5 \times 7 \times 11$.

**Nombre de diviseurs.** Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ avec $p_i$ premiers distincts, alors le nombre de diviseurs positifs de $n$ est
$$\tau(n) = (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_r + 1).$$

**Démonstration.** Soit $d$ un diviseur positif de $n$. Tout nombre premier qui divise $d$ divise $n$, donc figure parmi $p_1, \ldots, p_r$ (conséquence de l'unicité de la décomposition). Écrivons $d = p_1^{\beta_1} \cdots p_r^{\beta_r}$ avec $\beta_i \in \mathbb{N}$. La divisibilité $d \mid n$ équivaut, par l'unicité de la décomposition de $d$ et de $n$, à $\beta_i \le \alpha_i$ pour tout $i$. Chacun des $\beta_i$ peut donc prendre $\alpha_i + 1$ valeurs ($0, 1, \ldots, \alpha_i$), et les choix sont indépendants : il y a exactement $(\alpha_1+1)\cdots(\alpha_r+1)$ diviseurs.

**Exemples.**
- $72 = 2^3 \times 3^2$ possède $(3+1)(2+1) = 12$ diviseurs positifs.
- $360 = 2^3 \times 3^2 \times 5$ en possède $(3+1)(2+1)(1+1) = 24$.
- $1260 = 2^2 \times 3^2 \times 5 \times 7$ en possède $3 \times 3 \times 2 \times 2 = 36$.

**Application : reconnaître un carré parfait.** Un entier $n \ge 1$ est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. En effet, si $n = m^2$ et $m = \prod p_i^{\gamma_i}$, alors $n = \prod p_i^{2\gamma_i}$ ; la réciproque est immédiate en prenant $m = \prod p_i^{\alpha_i/2}$. Ainsi $3600 = 2^4 \times 3^2 \times 5^2 = 60^2$ est un carré, et $360$ n'en est pas un : le plus petit entier $k \ge 1$ tel que $360k$ soit un carré est $k = 2 \times 5 = 10$, car $360 \times 10 = 2^4 \times 3^2 \times 5^2 = 3600 = 60^2$.`,
      },
      {
        title: "6. PGCD et PPCM",
        body: r`**Définition du PGCD.** Soient $a$ et $b$ deux entiers non tous les deux nuls. Les diviseurs positifs communs à $a$ et $b$ forment un ensemble fini non vide (il contient $1$) : il possède donc un plus grand élément, appelé **plus grand commun diviseur** de $a$ et $b$, noté $\mathrm{PGCD}(a,b)$. On convient que $\mathrm{PGCD}(a,0) = |a|$ pour $a \ne 0$. Le PGCD de $0$ et $0$ n'est pas défini.

**Définition du PPCM.** Les multiples strictement positifs communs à $a$ et $b$ forment un ensemble non vide (il contient $|ab|$ lorsqu'on suppose $a$ et $b$ non nuls) : il possède un plus petit élément, appelé **plus petit commun multiple** de $a$ et $b$, noté $\mathrm{PPCM}(a,b)$.

> **Vocabulaire.** Deux entiers $a$ et $b$ sont **premiers entre eux** (ou **coprimes**) lorsque $\mathrm{PGCD}(a,b) = 1$. Attention : « premiers entre eux » ne veut pas dire « premiers » ! Les entiers $14$ et $25$ sont premiers entre eux, alors qu'aucun des deux n'est premier.

**Calcul par la décomposition en facteurs premiers.** Soient $a = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ et $b = p_1^{\beta_1} \cdots p_r^{\beta_r}$ les décompositions de $a$ et $b$, écrites avec la **même liste** de nombres premiers (on donne l'exposant $0$ aux facteurs absents). Alors
$$\mathrm{PGCD}(a,b) = p_1^{\min(\alpha_1,\beta_1)} \cdots p_r^{\min(\alpha_r,\beta_r)}, \qquad \mathrm{PPCM}(a,b) = p_1^{\max(\alpha_1,\beta_1)} \cdots p_r^{\max(\alpha_r,\beta_r)}.$$

**Démonstration.** Un entier $d \ge 1$ divise à la fois $a$ et $b$ si et seulement si tous ses facteurs premiers figurent parmi les $p_i$ et si ses exposants $\gamma_i$ vérifient $\gamma_i \le \alpha_i$ et $\gamma_i \le \beta_i$, soit $\gamma_i \le \min(\alpha_i,\beta_i)$. Le plus grand diviseur commun s'obtient donc en prenant pour chaque $i$ l'exposant maximal autorisé, c'est-à-dire $\min(\alpha_i,\beta_i)$. Le raisonnement pour le PPCM est analogue : un multiple positif commun a des exposants $\mu_i \ge \max(\alpha_i,\beta_i)$, et le plus petit s'obtient avec l'égalité pour chaque $i$.

**Exemple.** $84 = 2^2 \times 3 \times 7$ et $126 = 2 \times 3^2 \times 7$. Donc
$$\mathrm{PGCD}(84,126) = 2^1 \times 3^1 \times 7^1 = 42, \qquad \mathrm{PPCM}(84,126) = 2^2 \times 3^2 \times 7 = 252.$$

**Algorithme d'Euclide.** Pour calculer le PGCD de deux entiers sans les décomposer, on enchaîne les divisions euclidiennes. La propriété clé est la suivante : si $a = bq + r$ avec $0 \le r < b$, alors
$$\mathrm{PGCD}(a,b) = \mathrm{PGCD}(b,r).$$

**Démonstration.** Un entier $d$ divise $a$ et $b$ si et seulement s'il divise $b$ et $r = a - bq$ (l'équivalence vient des combinaisons linéaires : $r$ s'exprime à partir de $a$ et $b$, et $a = bq + r$ s'exprime à partir de $b$ et $r$). Les deux couples $(a,b)$ et $(b,r)$ ont donc exactement les mêmes diviseurs positifs communs, donc le même plus grand.

On recommence avec $(b,r)$ jusqu'à obtenir un reste nul. Le dernier reste non nul est le PGCD de $a$ et $b$.

**Exemple.** Calculons $\mathrm{PGCD}(1071, 462)$.
- $1071 = 2 \times 462 + 147$ ;
- $462 = 3 \times 147 + 21$ ;
- $147 = 7 \times 21 + 0$.

Le dernier reste non nul est $21$, donc $\mathrm{PGCD}(1071,462) = 21$. Vérification : $1071 = 21 \times 51$, $462 = 21 \times 22$, et $51 = 3 \times 17$, $22 = 2 \times 11$, donc $\mathrm{PGCD}(51,22) = 1$. La fraction $\frac{1071}{462}$ se simplifie ainsi en $\frac{51}{22}$, qui est irréductible.

**Relation entre PGCD et PPCM.** Pour tous entiers $a > 0$ et $b > 0$ :
$$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab.$$

**Démonstration.** Pour chaque nombre premier $p_i$, on a $\min(\alpha_i,\beta_i) + \max(\alpha_i,\beta_i) = \alpha_i + \beta_i$. En multipliant les formules de la décomposition en facteurs premiers :
$$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = \prod_{i=1}^r p_i^{\min(\alpha_i,\beta_i) + \max(\alpha_i,\beta_i)} = \prod_{i=1}^r p_i^{\alpha_i + \beta_i} = ab.$$

**Exemple.** $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, donc $\mathrm{PGCD}(12,18) = 6$ et $\mathrm{PPCM}(12,18) = 36$ ; on vérifie $6 \times 36 = 216 = 12 \times 18$. Pour $84$ et $126$ : $42 \times 252 = 10\,584$ et $84 \times 126 = 10\,584$.

> **Attention aux hypothèses.** La relation $\mathrm{PGCD} \times \mathrm{PPCM} = ab$ n'est vraie que pour $a$ et $b$ **positifs**. Pour des entiers négatifs, on utilise $|ab|$. Le PGCD est toujours positif ou nul.

**Exemples de nombres premiers entre eux.**
- Pour tout $n \in \mathbb{Z}$, $\mathrm{PGCD}(n, n+1) = 1$ : tout diviseur commun divise $(n+1) - n = 1$.
- Pour tout $n \in \mathbb{Z}$, $\mathrm{PGCD}(2n+1, 3n+2) = 1$ : tout diviseur commun divise $2(3n+2) - 3(2n+1) = 6n + 4 - 6n - 3 = 1$.
- $\mathrm{PGCD}(2^5 \times 3^2, 5^2 \times 7^3) = 1$ : aucune décomposition n'a de facteur premier en commun.`,
      },
      {
        title: "7. Critères de divisibilité et chiffres",
        body: r`Les critères de divisibilité s'obtiennent en réduisant modulo $b$ l'écriture décimale d'un entier. Écrivons un entier naturel
$$N = \overline{a_n a_{n-1} \ldots a_1 a_0} = a_n 10^n + a_{n-1} 10^{n-1} + \cdots + a_1 \times 10 + a_0,$$
où les chiffres $a_k$ appartiennent à $\{0, 1, \ldots, 9\}$ et $a_n \ne 0$.

**Critères de $2$, $5$ et $10$.** Pour $k \ge 1$, $10^k \equiv 0 \pmod{2}$, donc $N \equiv a_0 \pmod{2}$. De même $10^k \equiv 0 \pmod{5}$ et $10^k \equiv 0 \pmod{10}$ pour $k \ge 1$. Ainsi un entier est divisible par $2$ (respectivement $5$, $10$) si et seulement si son chiffre des unités est divisible par $2$ (respectivement par $5$, vaut $0$).

**Critères de $4$ et de $8$.** On a $100 \equiv 0 \pmod{4}$, donc $N \equiv \overline{a_1 a_0} \pmod{4}$ : un entier est divisible par $4$ si et seulement si le nombre formé de ses deux derniers chiffres est divisible par $4$. De même $1000 \equiv 0 \pmod{8}$, donc on teste le nombre formé des trois derniers chiffres. Exemples : $7\,316$ est divisible par $4$ car $16 = 4 \times 4$ ; $51\,704$ est divisible par $8$ car $704 = 8 \times 88$.

**Critères de $3$ et de $9$.** Comme $10 \equiv 1 \pmod{3}$ et $10 \equiv 1 \pmod{9}$, on a $10^k \equiv 1$ pour tout $k$, donc
$$N = \sum_{k=0}^n a_k 10^k \equiv \sum_{k=0}^n a_k \pmod{3} \qquad \text{et} \qquad N \equiv \sum_{k=0}^n a_k \pmod{9}.$$
Un entier est divisible par $3$ (respectivement par $9$) si et seulement si la **somme de ses chiffres** est divisible par $3$ (respectivement par $9$). Exemple : $4\,815$ a pour somme de chiffres $4 + 8 + 1 + 5 = 18$, divisible par $9$, donc $4\,815$ est divisible par $9$ (et par $3$) ; en effet $4\,815 = 9 \times 535$.

**Critère de $11$.** Comme $10 \equiv -1 \pmod{11}$, on a $10^k \equiv (-1)^k \pmod{11}$, d'où
$$N \equiv a_0 - a_1 + a_2 - a_3 + \cdots + (-1)^n a_n \pmod{11}.$$
Un entier est divisible par $11$ si et seulement si la **somme alternée de ses chiffres**, en partant de la droite, est divisible par $11$. Exemple : pour $35\,629$, on calcule $9 - 2 + 6 - 5 + 3 = 11$, divisible par $11$, donc $35\,629$ est divisible par $11$ : en effet $35\,629 = 11 \times 3\,239$.

**Exemple résolu : un chiffre manquant.** On considère l'entier $N$ dont l'écriture décimale est $4\,3\,x\,7\,2$, où $x$ est un chiffre de $0$ à $9$ (c'est-à-dire $N = 43\,072 + 100x$).
- $N$ est divisible par $9$ si et seulement si $4 + 3 + x + 7 + 2 = 16 + x$ est divisible par $9$. Comme $16 \le 16 + x \le 25$, la seule possibilité est $16 + x = 18$, d'où $x = 2$. On obtient $N = 43\,272 = 9 \times 4\,808$.
- $N$ est divisible par $11$ si et seulement si $2 - 7 + x - 3 + 4 = x - 4$ est divisible par $11$. Comme $-4 \le x - 4 \le 5$, la seule possibilité est $x - 4 = 0$, d'où $x = 4$. On obtient $N = 43\,472 = 11 \times 3\,952$.

> **Méthode.** Pour un critère de divisibilité, on ne « devine » pas : on réduit $10^k$ modulo le diviseur, puis on remplace chaque puissance de $10$ par son reste. C'est exactement le calcul fait ci-dessus pour $4$, $8$, $3$, $9$ et $11$.

**Remarque (hors programme, utile en calcul mental).** Comme $10^3 = 1\,000 \equiv -1 \pmod{7}$, on peut tester la divisibilité par $7$ en découpant l'entier en blocs de trois chiffres à partir de la droite et en faisant la somme alternée des blocs. Exemple : $35\,629 = 35 \times 1\,000 + 629 \equiv -35 + 629 = 594 \pmod{7}$ ; or $594 = 7 \times 84 + 6$, donc $35\,629 \equiv 6 \pmod{7}$.`,
      },
      {
        title: "8. Bézout, Gauss et équations diophantiennes",
        body: r`**Théorème de Bézout.** Soient $a$ et $b$ deux entiers non tous les deux nuls, et $d = \mathrm{PGCD}(a,b)$. Il existe des entiers $u$ et $v$ tels que
$$au + bv = d.$$
En particulier, $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u$ et $v$ tels que $au + bv = 1$.

**Démonstration.** Reprenons l'ensemble $S = \{ax + by \mid x, y \in \mathbb{Z},\ ax + by > 0\}$ de la section 5. Il est non vide, soit $d_0$ son plus petit élément, écrivons $d_0 = ax_0 + by_0$. En divisant $a$ par $d_0$ puis $b$ par $d_0$ comme dans la démonstration du lemme d'Euclide, on obtient $d_0 \mid a$ et $d_0 \mid b$. Donc $d_0$ est un diviseur commun de $a$ et $b$, d'où $d_0 \le d$. Réciproquement, $d$ divise $a$ et $b$, donc $d$ divise $ax_0 + by_0 = d_0$, d'où $d \le d_0$. Ainsi $d_0 = d$, et $d = ax_0 + by_0$. Le cas particulier $d = 1$ donne l'équivalence annoncée : si $au + bv = 1$, tout diviseur positif commun à $a$ et $b$ divise $1$, donc vaut $1$.

**Exemple.** $17 \times 5 + 12 \times (-7) = 85 - 84 = 1$, donc $\mathrm{PGCD}(17,12) = 1$. Les coefficients $u$ et $v$ ne sont pas uniques : on a aussi $17 \times (-7) + 12 \times 10 = -119 + 120 = 1$.

**Lemme de Gauss.** Si $a$, $b$, $c$ sont des entiers tels que $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$.

**Démonstration.** D'après Bézout, il existe $u$ et $v$ avec $au + bv = 1$. En multipliant par $c$ :
$$c = acu + bcv.$$
Or $a \mid acu$ et $a \mid bcv$ (car $a \mid bc$) ; donc $a$ divise la somme $acu + bcv = c$.

**Corollaire.** Si $\mathrm{PGCD}(a,b) = 1$, si $a \mid c$ et $b \mid c$, alors $ab \mid c$. En effet, écrivons $c = ak$ ; comme $b \mid ak$ et $\mathrm{PGCD}(a,b) = 1$, le lemme de Gauss donne $b \mid k$, d'où $k = b\ell$ et $c = ab\ell$.

**Équations diophantiennes $ax + by = c$.** Soient $a$ et $b$ deux entiers non nuls, $d = \mathrm{PGCD}(a,b)$, et $c \in \mathbb{Z}$. L'équation
$$ax + by = c$$
possède des solutions entières $(x,y)$ si et seulement si $d \mid c$.

**Démonstration.** Si $(x,y)$ est une solution, alors $d$ divise $ax$ et $by$, donc $d$ divise $ax + by = c$. Réciproquement, supposons $d \mid c$ et écrivons $c = dk$. D'après Bézout, il existe $u_0, v_0$ avec $au_0 + bv_0 = d$. En multipliant par $k$, on obtient $a(ku_0) + b(kv_0) = dk = c$ : le couple $(ku_0, kv_0)$ est une solution.

**Structure des solutions.** Si $(x_0, y_0)$ est une solution particulière, toutes les solutions sont données par
$$x = x_0 + \frac{b}{d}\,t, \qquad y = y_0 - \frac{a}{d}\,t, \qquad t \in \mathbb{Z}.$$

**Démonstration.** Une telle famille est bien solution : $a(x_0 + \frac{b}{d}t) + b(y_0 - \frac{a}{d}t) = ax_0 + by_0 = c$. Réciproquement, si $(x,y)$ est solution, alors $a(x - x_0) = -b(y - y_0)$. En divisant par $d$ et en posant $a' = a/d$, $b' = b/d$, on obtient $a'(x - x_0) = b'(y_0 - y)$. Comme $\mathrm{PGCD}(a',b') = 1$, le lemme de Gauss donne $a' \mid (y_0 - y)$, donc $y_0 - y = a't$ pour un certain $t \in \mathbb{Z}$, d'où $y = y_0 - a't$ puis $x = x_0 + b't$.

**Exemple entièrement rédigé.** Résolvons $17x + 12y = 5$. On a $\mathrm{PGCD}(17,12) = 1$, donc il y a des solutions. Cherchons une solution de Bézout en remontant l'algorithme d'Euclide :
$$17 = 1 \times 12 + 5, \qquad 12 = 2 \times 5 + 2, \qquad 5 = 2 \times 2 + 1.$$
En remplaçant successivement :
$$1 = 5 - 2 \times 2 = 5 - 2(12 - 2 \times 5) = 5 \times 5 - 2 \times 12 = 5(17 - 12) - 2 \times 12 = 5 \times 17 - 7 \times 12.$$
Ainsi $17 \times 5 + 12 \times (-7) = 1$. En multipliant par $5$ : $17 \times 25 + 12 \times (-35) = 5$. Une solution particulière est donc $(x_0, y_0) = (25, -35)$, et les solutions sont
$$x = 25 + 12t, \qquad y = -35 - 17t, \qquad t \in \mathbb{Z}.$$
Vérification : pour $t = -2$, on obtient $(1, -1)$ et $17 \times 1 + 12 \times (-1) = 5$.

**Autre type d'équation : la factorisation.** L'équation $x^2 - y^2 = 15$ se réécrit $(x - y)(x + y) = 15$. Cherchons ses solutions en entiers naturels $x$ et $y$. On a nécessairement $x > y$ (si $y \ge x$, alors $x^2 - y^2 \le 0$) et même $y \ge 1$ (si $y = 0$, $x^2 = 15$ n'a pas de solution entière). Les deux facteurs $x - y$ et $x + y$ sont donc des entiers positifs dont le produit vaut $15$, avec $x - y < x + y$. Les paires de diviseurs positifs de $15$ sont $(1,15)$ et $(3,5)$. Si $x - y = 1$ et $x + y = 15$, alors $2x = 16$ et $2y = 14$, d'où $(x,y) = (8,7)$. Si $x - y = 3$ et $x + y = 5$, alors $2x = 8$ et $2y = 2$, d'où $(x,y) = (4,1)$. Les solutions en entiers naturels sont donc $(8,7)$ et $(4,1)$. Vérification : $64 - 49 = 15$ et $16 - 1 = 15$.

**Prouver l'absence de solution par les congruences.** Montrons que l'équation $x^2 + y^2 = 2023$ n'a pas de solution entière. Supposons qu'une solution $(x,y)$ existe, et réduisons modulo $4$. Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{4}$ (section 2). Donc $x^2 + y^2$ est congru à $0$, $1$ ou $2$ modulo $4$. Or $2023 = 4 \times 505 + 3$, donc $2023 \equiv 3 \pmod{4}$. Contradiction : l'équation n'a aucune solution entière.

> **Réflexe.** Avant de chercher à résoudre une équation en entiers, commence par tester son existence modulo $2$, $3$, $4$, $8$ ou $9$. Si aucun reste possible ne correspond, inutile d'aller plus loin.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Écrire un reste négatif ou trop grand.** Dans la division euclidienne de $-143$ par $7$, le reste est $4$ (et non $-3$) : il doit toujours vérifier $0 \le r < b$. De même, $143 = 12 \times 11 + 11$ n'est pas une division euclidienne par $12$.
- **Confondre « divise » et « est multiple de ».** $7 \mid 42$ se lit « $7$ divise $42$ » ou « $42$ est un multiple de $7$ ». Écrire $42 \mid 7$ est faux.
- **Croire que $a \mid bc$ entraîne $a \mid b$ ou $a \mid c$.** C'est faux en général ($6 \mid 2 \times 3$), sauf si $\mathrm{PGCD}(a,b) = 1$ (lemme de Gauss).
- **Croire que $a \mid c$ et $b \mid c$ entraînent $ab \mid c$.** C'est faux : $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$. Le corollaire de Gauss exige $\mathrm{PGCD}(a,b) = 1$.
- **Simplifier une congruence par un facteur non premier avec le module.** $2 \times 3 \equiv 4 \times 3 \pmod{6}$ est vraie, mais $2 \equiv 4 \pmod{6}$ est fausse. On ne divise pas dans une congruence sans vérifier que le facteur est premier avec le module.
- **Oublier que $1$ n'est pas premier.** $1$ n'a qu'un seul diviseur positif ; ce n'est pas un nombre premier. De même, $2$ est premier, contrairement à une idée reçue sur les nombres pairs.
- **S'arrêter trop tôt dans le test de primalité.** Pour tester $323$, il faut aller jusqu'à $p = 17$ car $17^2 = 289 \le 323$. Tester seulement $2$, $3$, $5$, $7$ ne suffit pas.
- **Mal lire les exposants dans la décomposition.** Pour le PGCD on prend le **plus petit** exposant, pour le PPCM le **plus grand**, et il faut faire figurer tous les nombres premiers de l'un ou l'autre avec un exposant nul si nécessaire.
- **Se tromper dans le nombre de diviseurs.** On compte les exposants **plus un** : $72 = 2^3 \times 3^2$ a $(3+1)(2+1) = 12$ diviseurs, et non $3 \times 2 = 6$. Ne pas oublier $1$ et $n$ eux-mêmes.
- **Appliquer $\mathrm{PGCD} \times \mathrm{PPCM} = ab$ sans vérifier les signes.** Avec $a = -12$ et $b = 18$, $\mathrm{PGCD} = 6$ et $\mathrm{PPCM} = 36$, mais $6 \times 36 = 216 = |ab|$ et non $ab = -216$.
- **Utiliser Bézout à contresens.** Le théorème affirme l'existence de $u$ et $v$ **entiers relatifs** (souvent négatifs) ; il ne dit pas que $ax + by = c$ a des solutions dès que $\mathrm{PGCD}(a,b)$ divise $c$ sans le vérifier, ni que les coefficients sont positifs.
- **Penser qu'une équation sans solution modulo $4$ pourrait avoir une solution entière.** Si une congruence modulo $n$ donne une contradiction, alors il n'existe aucune solution entière ; c'est un raisonnement par l'absurde valide. En revanche, l'absence de contradiction modulo $n$ ne prouve pas l'existence d'une solution.
- **Confondre la valeur d'un reste et la congruence.** $2^{10} \equiv 2 \pmod{7}$ signifie que le reste de $2^{10}$ par $7$ est $2$ ; la congruence n'est pas une égalité : $2^{10} = 1024 \ne 2$.

> **Réflexe.** Dans une démonstration d'arithmétique, écris toujours la définition ou le théorème que tu utilises : « donc $d \mid (a+b)$ par combinaison linéaire », « d'après le lemme de Gauss, comme $\mathrm{PGCD}(a,b) = 1$… ». Les correcteurs des grands lycées y sont très attentifs.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent le programme strict de Seconde, mais ils sont classiques dans les tests des grands lycées, aux olympiades et en option mathématiques expertes. Chaque énoncé est accompagné de sa démonstration : c'est le modèle de rédaction attendu.

**A. Un critère de divisibilité par $7$, $11$ ou $13$ avec des blocs de trois chiffres.** On a $1\,001 = 7 \times 11 \times 13$, donc $10^3 = 1\,001 - 1 \equiv -1 \pmod{7}$, et de même modulo $11$ et modulo $13$. Pour un entier $N$, on découpe l'écriture décimale en blocs de trois chiffres à partir de la droite et on forme la somme alternée de ces blocs. Exemple : $35\,629 = 35 \times 1\,000 + 629 \equiv -35 + 629 = 594 \pmod{1\,001}$, donc modulo $7$, $11$ et $13$. Or $594 = 7 \times 84 + 6 = 11 \times 54 = 13 \times 45 + 9$. Ainsi $35\,629 \equiv 6 \pmod{7}$, $35\,629 \equiv 0 \pmod{11}$ et $35\,629 \equiv 9 \pmod{13}$. On retrouve le critère de $11$ de la section 7.

**B. Résoudre une congruence linéaire $ax \equiv b \pmod{n}$.** Soit $d = \mathrm{PGCD}(a,n)$. Si $d \nmid b$, il n'y a aucune solution (car $d$ divise $ax$ et $n$, donc tout reste $ax \bmod n$). Si $d \mid b$, on divise $a$, $b$ et $n$ par $d$ : on obtient $a'x \equiv b' \pmod{n'}$ avec $\mathrm{PGCD}(a',n') = 1$. Par Bézout, $a'$ possède un inverse $u$ modulo $n'$ ($a'u \equiv 1 \pmod{n'}$), et la solution unique modulo $n'$ est $x \equiv ub' \pmod{n'}$. Exemples :
- $3x \equiv 5 \pmod{7}$ : $3 \times 5 = 15 \equiv 1 \pmod{7}$, donc $x \equiv 5 \times 5 = 25 \equiv 4 \pmod{7}$. Vérification : $3 \times 4 = 12 \equiv 5 \pmod{7}$.
- $6x \equiv 4 \pmod{10}$ : $d = 2 \mid 4$, on divise par $2$ : $3x \equiv 2 \pmod{5}$. Comme $3 \times 2 = 6 \equiv 1 \pmod{5}$, on obtient $x \equiv 2 \times 2 = 4 \pmod{5}$, c'est-à-dire $x \equiv 4$ ou $x \equiv 9 \pmod{10}$. Vérification : $6 \times 4 = 24 \equiv 4$ et $6 \times 9 = 54 \equiv 4 \pmod{10}$.

**C. Le petit théorème de Fermat.** Si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors
$$a^{p-1} \equiv 1 \pmod{p}.$$
Plus généralement, pour tout entier $a$, $a^p \equiv a \pmod{p}$.

**Démonstration.** Supposons $p \nmid a$. Considérons les $p-1$ multiples $a$, $2a$, $3a$, $\ldots$, $(p-1)a$. Aucun n'est divisible par $p$ : sinon $p \mid ka$ avec $1 \le k \le p-1$, et le lemme d'Euclide donnerait $p \mid k$, impossible. De plus, leurs restes modulo $p$ sont deux à deux distincts : si $ia \equiv ja \pmod{p}$ avec $1 \le i < j \le p-1$, alors $p \mid (j-i)a$, donc $p \mid (j-i)$ par le lemme d'Euclide, ce qui est impossible puisque $0 < j - i < p$. Les restes de $a, 2a, \ldots, (p-1)a$ sont donc exactement $1, 2, \ldots, p-1$, dans un certain ordre. En multipliant ces congruences :
$$a^{p-1} \times (p-1)! \equiv (p-1)! \pmod{p}.$$
Comme $p$ est premier, $p$ ne divise aucun des entiers $1, 2, \ldots, p-1$, donc ne divise pas leur produit $(p-1)!$ (lemme d'Euclide, appliqué de proche en proche). Ainsi $p \mid (p-1)!(a^{p-1}-1)$ et $p \nmid (p-1)!$ entraînent $p \mid (a^{p-1}-1)$, c'est-à-dire $a^{p-1} \equiv 1 \pmod{p}$. La seconde forme s'en déduit : si $p \mid a$, alors $a^p \equiv 0 \equiv a \pmod{p}$ ; si $p \nmid a$, on multiplie $a^{p-1} \equiv 1$ par $a$.

**Applications.** $2^{100} \pmod{13}$ : comme $13$ est premier, $2^{12} \equiv 1 \pmod{13}$. Or $100 = 12 \times 8 + 4$, donc $2^{100} \equiv 2^4 = 16 \equiv 3 \pmod{13}$. De même, $3^{50} \equiv 3^{50 \bmod 6} = 3^2 \equiv 2 \pmod{7}$ car $3^6 \equiv 1 \pmod{7}$ et $50 = 6 \times 8 + 2$.

**D. Le théorème de Wilson.** Un entier $p \ge 2$ est premier si et seulement si
$$(p-1)! \equiv -1 \pmod{p}.$$

**Démonstration (sens direct).** Soit $p$ premier. Pour $p = 2$, on a $1! = 1 \equiv -1 \pmod{2}$. Supposons $p \ge 3$. Pour chaque $a \in \{1, 2, \ldots, p-1\}$, comme $\mathrm{PGCD}(a,p) = 1$, il existe un unique $b \in \{1, \ldots, p-1\}$ tel que $ab \equiv 1 \pmod{p}$. Les éléments $a$ tels que $b = a$ vérifient $a^2 \equiv 1 \pmod{p}$, soit $p \mid (a-1)(a+1)$ ; d'après le lemme d'Euclide, $p \mid (a-1)$ ou $p \mid (a+1)$, donc $a = 1$ ou $a = p-1$. Tous les autres éléments de $\{2, \ldots, p-2\}$ se regroupent deux à deux en paires $\{a, b\}$ dont le produit est congru à $1$ modulo $p$. Par conséquent
$$(p-1)! \equiv 1 \times (p-1) \equiv -1 \pmod{p}.$$
Pour la réciproque, si $p$ n'est pas premier : pour $p = 4$, $3! = 6 \equiv 2 \not\equiv -1 \pmod{4}$ ; pour $p \ge 6$ composé, écrivons $p = ab$ avec $2 \le a \le b \le p/2$. Si $a < b$, les deux facteurs $a$ et $b$ sont distincts et inférieurs à $p$, donc $p = ab \mid (p-1)!$. Si $a = b$, alors $p = a^2$ avec $a \ge 3$, et $a$, $2a$ sont deux entiers distincts inférieurs ou égaux à $p-1$ (car $2a \le a^2 - 1$ pour $a \ge 3$), donc $2p = a \times 2a \mid (p-1)!$, et en particulier $p \mid (p-1)!$. Dans tous les cas, $(p-1)! \equiv 0 \pmod{p}$, et comme $p \ge 4$, $0 \not\equiv -1 \pmod{p}$. Exemples : $4! = 24 \equiv -1 \pmod{5}$ et $6! = 720 \equiv -1 \pmod{7}$ (car $721 = 7 \times 103$).

**E. Le théorème des restes chinois.** Soient $m$ et $n$ deux entiers premiers entre eux, $a$ et $b$ deux entiers. Le système
$$\begin{cases} x \equiv a \pmod{m} \\ x \equiv b \pmod{n} \end{cases}$$
possède des solutions, et elles sont toutes congrues modulo $mn$.

**Démonstration.** D'après Bézout, il existe $u$ et $v$ avec $um + vn = 1$. Posons $x = a\,vn + b\,um$. Modulo $m$ : $vn \equiv 1$ et $um \equiv 0$, donc $x \equiv a \pmod{m}$. Modulo $n$ : $vn \equiv 0$ et $um \equiv 1$, donc $x \equiv b \pmod{n}$. Pour l'unicité modulo $mn$, si $x$ et $y$ sont deux solutions, alors $m \mid (x-y)$ et $n \mid (x-y)$ ; comme $\mathrm{PGCD}(m,n) = 1$, le corollaire du lemme de Gauss donne $mn \mid (x-y)$.

**Exemple.** Résolvons $x \equiv 2 \pmod{5}$ et $x \equiv 3 \pmod{7}$. Ici $3 \times 5 + (-2) \times 7 = 1$, donc $u = 3$, $v = -2$, et $x = 2 \times (-2) \times 7 + 3 \times 3 \times 5 = -28 + 45 = 17$. Les solutions sont $x \equiv 17 \pmod{35}$. Vérification : $17 = 3 \times 5 + 2 = 2 \times 7 + 3$.

**F. Nombres premiers de Mersenne.** Si $n \ge 2$ et si $2^n - 1$ est premier, alors $n$ est premier.

**Démonstration.** Raisonnons par contraposée. Si $n = ab$ avec $a \ge 2$ et $b \ge 2$, alors, en posant $X = 2^a$,
$$2^n - 1 = X^b - 1 = (X - 1)\big(X^{b-1} + X^{b-2} + \cdots + X + 1\big).$$
Les deux facteurs sont des entiers supérieurs ou égaux à $2$, donc $2^n - 1$ est composé. Exemple : $2^{15} - 1 = (2^3)^5 - 1 = 7 \times (2^{12} + 2^9 + 2^6 + 2^3 + 1) = 7 \times 4\,681 = 7 \times 31 \times 151$. La réciproque est fausse : $11$ est premier, mais $2^{11} - 1 = 2\,047 = 23 \times 89$.

> **Conseil de travail niveau LLG.** Refais chaque démonstration de ce chapitre sur une feuille blanche, en n'écrivant que l'énoncé : c'est le seul moyen de vérifier que tu sais réellement la reproduire. Entraîne-toi ensuite à reconnaître, dans un énoncé, quel théorème s'applique et quelles sont ses hypothèses.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Divisibilité.**
- $b \mid a \iff \exists k \in \mathbb{Z},\ a = kb$ (avec $b \ne 0$).
- Si $a \mid b$ et $b \mid c$, alors $a \mid c$.
- Si $d \mid a$ et $d \mid b$, alors $d \mid (au + bv)$ pour tous $u, v \in \mathbb{Z}$.
- Si $a \mid b$ et $b \mid a$ avec $a, b \ne 0$, alors $a = \pm b$.

**Division euclidienne.** Pour tout $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, il existe un unique couple $(q,r)$ tel que $a = bq + r$ avec $0 \le r < b$.

**Congruences.** Pour $n \in \mathbb{N}^*$ :
- $a \equiv b \pmod{n} \iff n \mid (a-b) \iff a \text{ et } b \text{ ont le même reste modulo } n$.
- On peut additionner, soustraire, multiplier, élever à une puissance, remplacer par un congru.
- On ne peut pas diviser sans précaution : si $ac \equiv bc \pmod{n}$ et $\mathrm{PGCD}(c,n) = 1$, alors $a \equiv b \pmod{n}$.

**Nombres premiers.**
- $p$ est premier si ses seuls diviseurs positifs sont $1$ et $p$. $1$ n'est pas premier, $2$ est le seul premier pair.
- $n \ge 2$ est composé si et seulement s'il a un diviseur premier $p \le \sqrt{n}$.
- Il existe une infinité de nombres premiers (Euclide).

**Décomposition et diviseurs.**
- Tout $n \ge 2$ s'écrit de manière unique $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ ($p_i$ premiers distincts, $\alpha_i \ge 1$).
- Nombre de diviseurs positifs : $\tau(n) = (\alpha_1 + 1) \cdots (\alpha_r + 1)$.
- $n$ est un carré parfait si et seulement si tous les $\alpha_i$ sont pairs.

**PGCD et PPCM.** Pour $a = \prod p_i^{\alpha_i}$ et $b = \prod p_i^{\beta_i}$ (même liste de premiers) :
- $\mathrm{PGCD}(a,b) = \prod p_i^{\min(\alpha_i,\beta_i)}$ ; $\mathrm{PPCM}(a,b) = \prod p_i^{\max(\alpha_i,\beta_i)}$.
- Algorithme d'Euclide : si $a = bq + r$, $\mathrm{PGCD}(a,b) = \mathrm{PGCD}(b,r)$ ; le PGCD est le dernier reste non nul.
- Pour $a, b > 0$ : $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$.
- $\mathrm{PGCD}(a,b) = 1 \iff a$ et $b$ sont premiers entre eux ; $\mathrm{PGCD}(n, n+1) = 1$.

**Bézout et Gauss.**
- Pour $a, b \in \mathbb{Z}$ non tous nuls, $\exists u, v \in \mathbb{Z}$ tels que $au + bv = \mathrm{PGCD}(a,b)$.
- $ax + by = c$ a des solutions entières $\iff \mathrm{PGCD}(a,b) \mid c$.
- Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$ (Gauss).
- Si $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$.

**Critères de divisibilité.**
- Par $2$, $5$, $10$ : dernier chiffre.
- Par $4$ : deux derniers chiffres ; par $8$ : trois derniers chiffres.
- Par $3$ ou $9$ : somme des chiffres.
- Par $11$ : somme alternée des chiffres en partant de la droite.
- Par $7$ : $10^3 \equiv -1 \pmod{7}$, blocs de trois chiffres.

**Approfondissements.**
- Petit théorème de Fermat : si $p$ premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod{p}$ ; pour tout $a$, $a^p \equiv a \pmod{p}$.
- Wilson : $p$ premier $\iff (p-1)! \equiv -1 \pmod{p}$.
- Restes chinois : si $\mathrm{PGCD}(m,n) = 1$, le système $x \equiv a \pmod{m}$, $x \equiv b \pmod{n}$ a une unique solution modulo $mn$.
- Si $2^n - 1$ est premier, alors $n$ est premier.
- Congruence linéaire $ax \equiv b \pmod{n}$ : solvable $\iff \mathrm{PGCD}(a,n) \mid b$.`,
      },
    ],
    methods: [
      {
        title: "Prouver une divisibilité",
        body: r`1. Fixer un entier $n$ quelconque et écrire l'expression à étudier.
2. La factoriser pour faire apparaître des multiples évidents ou des entiers consécutifs.
3. Raisonner par disjonction de cas sur le reste de $n$ modulo un petit entier ($2$, $3$, $4$…).
4. Si l'on a obtenu deux divisibilités par des entiers premiers entre eux, conclure avec le corollaire du lemme de Gauss.

**Exemple.** Montrer que pour tout $n \in \mathbb{N}$, le produit $n(n+1)(n+2)$ est divisible par $6$.
Parmi les deux entiers consécutifs $n$ et $n+1$, l'un est pair ; donc $2 \mid n(n+1)(n+2)$. Pour la divisibilité par $3$, distinguons selon le reste de $n$ modulo $3$ :
- si $n \equiv 0 \pmod{3}$, alors $3 \mid n$ ;
- si $n \equiv 1 \pmod{3}$, alors $n + 2 \equiv 0 \pmod{3}$ ;
- si $n \equiv 2 \pmod{3}$, alors $n + 1 \equiv 0 \pmod{3}$.
Dans tous les cas, $3$ divise le produit $n(n+1)(n+2)$. Comme $\mathrm{PGCD}(2,3) = 1$, le corollaire du lemme de Gauss permet de conclure que $6 \mid n(n+1)(n+2)$ pour tout $n \in \mathbb{N}$.`,
      },
      {
        title: "Calculer un reste par congruences",
        body: r`1. Réduire la base modulo $n$ pour travailler avec des nombres plus petits.
2. Calculer les premières puissances jusqu'à trouver un exposant $k$ tel que $a^k \equiv 1 \pmod{n}$ (ou $\pm 1$).
3. Effectuer la division euclidienne de l'exposant par $k$ : si $m = kq + r$ avec $0 \le r < k$, alors $a^m = (a^k)^q \times a^r \equiv a^r \pmod{n}$.
4. Conclure en donnant un reste compris entre $0$ et $n-1$.

**Exemple.** Quel est le reste de $3^{2026}$ dans la division par $7$ ?
On calcule les puissances de $3$ modulo $7$ : $3^2 = 9 \equiv 2$, $3^3 \equiv 6$, $3^6 = (3^3)^2 \equiv 36 \equiv 1 \pmod{7}$. Par division euclidienne, $2026 = 6 \times 337 + 4$. Donc
$$3^{2026} = (3^6)^{337} \times 3^4 \equiv 1^{337} \times 81 \equiv 4 \pmod{7},$$
car $81 = 7 \times 11 + 4$. Le reste est $4$.`,
      },
      {
        title: "Calculer PGCD et PPCM par décomposition",
        body: r`1. Décomposer chaque entier en produit de facteurs premiers.
2. Compléter les deux décompositions avec la même liste de nombres premiers (exposant $0$ pour les facteurs absents).
3. Pour le PGCD, prendre chaque facteur avec le plus petit exposant ; pour le PPCM, avec le plus grand.
4. Contrôler le résultat avec $\mathrm{PGCD} \times \mathrm{PPCM} = ab$ pour $a, b > 0$.

**Exemple.** Calculer le PGCD et le PPCM de $1080$ et $1512$.
On décompose : $1080 = 2^3 \times 3^3 \times 5$ et $1512 = 2^3 \times 3^3 \times 7$. Donc
$$\mathrm{PGCD}(1080,1512) = 2^3 \times 3^3 = 216,$$
et
$$\mathrm{PPCM}(1080,1512) = 2^3 \times 3^3 \times 5 \times 7 = 216 \times 35 = 7\,560.$$
Contrôle : $216 \times 7\,560 = 1\,632\,960$ et $1080 \times 1512 = 1\,632\,960$.`,
      },
      {
        title: "Appliquer l'algorithme d'Euclide",
        body: r`1. Effectuer la division euclidienne du plus grand entier par le plus petit et noter le reste.
2. Recommencer en divisant le diviseur précédent par le reste précédent.
3. S'arrêter dès que le reste est nul.
4. Le PGCD est le dernier reste non nul ; en déduire éventuellement la fraction irréductible.

**Exemple.** Calculer $\mathrm{PGCD}(2604, 1440)$.
On enchaîne :
- $2604 = 1 \times 1440 + 1164$ ;
- $1440 = 1 \times 1164 + 276$ ;
- $1164 = 4 \times 276 + 60$ ;
- $276 = 4 \times 60 + 36$ ;
- $60 = 1 \times 36 + 24$ ;
- $36 = 1 \times 24 + 12$ ;
- $24 = 2 \times 12 + 0$.
Le dernier reste non nul est $12$, donc $\mathrm{PGCD}(2604,1440) = 12$. On vérifie que $\frac{2604}{12} = 217$ et $\frac{1440}{12} = 120$, avec $217 = 7 \times 31$ et $120 = 2^3 \times 3 \times 5$, donc $\mathrm{PGCD}(217,120) = 1$.`,
      },
      {
        title: "Résoudre $ax + by = c$ avec Bézout",
        body: r`1. Calculer $d = \mathrm{PGCD}(a,b)$. Si $d \nmid c$, l'équation n'a pas de solution.
2. Trouver une solution de Bézout $au_0 + bv_0 = d$ en remontant l'algorithme d'Euclide (ou par essais si les nombres sont petits).
3. Multiplier par $c/d$ pour obtenir une solution particulière $(x_0, y_0)$.
4. Ajouter la solution générale de l'équation homogène : $x = x_0 + \frac{b}{d}t$ et $y = y_0 - \frac{a}{d}t$, $t \in \mathbb{Z}$.
5. Vérifier une valeur simple de $t$.

**Exemple.** Résoudre $17x + 12y = 5$.
On a $\mathrm{PGCD}(17,12) = 1$, donc il y a des solutions. L'algorithme d'Euclide donne $17 = 12 + 5$, $12 = 2 \times 5 + 2$, $5 = 2 \times 2 + 1$, d'où en remontant :
$$1 = 5 - 2 \times 2 = 5 \times 5 - 2 \times 12 = 5 \times 17 - 7 \times 12.$$
Ainsi $17 \times 5 + 12 \times (-7) = 1$. En multipliant par $5$ : $17 \times 25 + 12 \times (-35) = 5$. Une solution particulière est $(25, -35)$, donc les solutions sont
$$x = 25 + 12t, \qquad y = -35 - 17t, \qquad t \in \mathbb{Z}.$$
Pour $t = -2$, on obtient $(x,y) = (1, -1)$ et l'on vérifie $17 - 12 = 5$.`,
      },
      {
        title: "Déterminer un chiffre manquant",
        body: r`1. Écrire l'entier en fonction du chiffre inconnu $x \in \{0, 1, \ldots, 9\}$.
2. Traduire la condition de divisibilité par le critère adapté (somme des chiffres pour $3$ et $9$, somme alternée pour $11$, deux ou trois derniers chiffres pour $4$ et $8$).
3. Résoudre la condition obtenue en tenant compte du fait que $x$ est un chiffre.
4. Vérifier en effectuant la division ou en appliquant à nouveau le critère.

**Exemple.** L'entier $N$ s'écrit $4\,3\,x\,7\,2$ avec $x \in \{0, \ldots, 9\}$. Pour quelles valeurs de $x$ est-il divisible par $9$ ? Par $11$ ?
- Divisible par $9$ : la somme des chiffres vaut $4 + 3 + x + 7 + 2 = 16 + x$. Avec $0 \le x \le 9$, on a $16 \le 16 + x \le 25$, et le seul multiple de $9$ dans cet intervalle est $18$. Donc $x = 2$, et $N = 43\,272 = 9 \times 4\,808$.
- Divisible par $11$ : la somme alternée en partant de la droite vaut $2 - 7 + x - 3 + 4 = x - 4$. Avec $0 \le x \le 9$, on a $-4 \le x - 4 \le 5$, et le seul multiple de $11$ dans cet intervalle est $0$. Donc $x = 4$, et $N = 43\,472 = 11 \times 3\,952$.`,
      },
      {
        title: "Montrer qu'une équation n'a pas de solution",
        body: r`1. Choisir un petit module $n$ ($2$, $3$, $4$, $8$, $9$…) et réduire l'équation modulo $n$.
2. Faire la liste des restes possibles des carrés (ou des cubes) modulo $n$ : par exemple $0$ ou $1$ modulo $4$, $0$ ou $1$ modulo $3$.
3. Montrer qu'aucune combinaison de ces restes ne donne le reste du second membre.
4. Conclure : s'il y avait une solution entière, elle donnerait une solution modulo $n$, ce qui est impossible.

**Exemple.** Montrer que l'équation $x^2 + y^2 = 2023$ n'a pas de solution entière.
Supposons qu'un couple $(x,y) \in \mathbb{Z}^2$ soit solution et réduisons modulo $4$. Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{4}$. Par conséquent $x^2 + y^2$ est congru à $0$ (si $x$ et $y$ sont pairs), à $1$ (l'un pair, l'autre impair) ou à $2$ (tous deux impairs) modulo $4$. Or $2023 = 4 \times 505 + 3 \equiv 3 \pmod{4}$. Aucun reste possible ne convient : contradiction. L'équation n'a donc pas de solution entière.`,
      },
    ],
  },
  "2nde-calcul": {
    objectives: [
      "Calculer avec les puissances entières d'un réel non nul et justifier les règles de calcul",
      "Écrire un nombre décimal en notation scientifique et comparer des nombres très grands ou très petits",
      "Développer un produit de facteurs en utilisant la distributivité et les identités remarquables",
      "Factoriser une expression par facteur commun, identité remarquable ou groupement",
      "Simplifier une expression contenant des racines carrées et rendre un dénominateur rationnel",
      "Réduire une fraction algébrique et déterminer ses valeurs interdites",
      "Utiliser la valeur absolue comme distance et résoudre des équations ou inéquations simples",
      "Résoudre une équation ou une inéquation en s'appuyant sur une factorisation ou un tableau de signes",
    ],
    sections: [
      {
        title: "Introduction : le calcul algébrique, socle de tout le lycée",
        body: r`Le calcul algébrique consiste à **transformer des expressions** littérales — développer, factoriser, simplifier, réduire — sans commettre d'erreur de signe, de coefficient ou de domaine de validité. C'est la compétence la plus transversale du lycée : une étude de fonction, une démonstration par récurrence, un calcul de probabilités ou de coordonnées reposent presque toujours sur une simplification algébrique préalable.

Les grands lycées y consacrent une attention particulière, car c'est là que se creusent les écarts invisibles. Un élève qui écrit $(x+3)^2 = x^2 + 9$, qui simplifie $\frac{x^2+4}{x^2}$ en $1+4$ ou qui affirme $\sqrt{x^2} = x$ perd des points dans tous les chapitres, même lorsqu'il a compris le fond. À l'inverse, un élève qui maîtrise les identités remarquables, la factorisation et la manipulation des puissances et des racines gagne un temps considérable et sécurise ses copies.

**Prérequis de collège** : distributivité (simple et double), règles des signes, priorités opératoires, fractions et leurs opérations, puissances de $10$, racines carrées des carrés parfaits, valeur absolue d'un nombre.

**Ce que tu dois savoir faire à la fin du chapitre** : appliquer les règles des puissances sans hésitation ; écrire un nombre en notation scientifique ; développer et factoriser en choisissant la bonne technique ; simplifier une expression avec des racines ou des fractions algébriques en précisant les valeurs interdites ; utiliser la valeur absolue comme une distance ; résoudre une équation ou une inéquation en s'appuyant sur une factorisation.`,
      },
      {
        title: "1. Puissances entières : définitions et règles",
        body: r`**Définition.** Soit $a \in \mathbb{R}$ et $n \in \mathbb{N}^*$. On appelle **puissance $n$-ième de $a$** le produit
$$a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ facteurs}}.$$
Pour $a \ne 0$, on pose $a^0 = 1$ et, pour $n \in \mathbb{N}^*$,
$$a^{-n} = \frac{1}{a^n}.$$
On convient que $a^1 = a$. L'expression $0^0$ n'est pas définie, et $0^{-n}$ n'a pas de sens pour $n \in \mathbb{N}^*$.

**Exemples.** $2^4 = 2 \times 2 \times 2 \times 2 = 16$ ; $(-3)^3 = (-3) \times (-3) \times (-3) = -27$ ; $5^{-2} = \frac{1}{5^2} = \frac{1}{25}$ ; $\left(\frac{2}{3}\right)^{-2} = \frac{1}{(2/3)^2} = \frac{9}{4}$.

**Règles de calcul.** Pour tous réels $a$ et $b$ **non nuls** et tous entiers relatifs $m$ et $n$ :
- $a^m \times a^n = a^{m+n}$ ;
- $\frac{a^m}{a^n} = a^{m-n}$ ;
- $(a^m)^n = a^{mn}$ ;
- $(ab)^n = a^n b^n$ ;
- $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$ ;
- $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$.

**Démonstration (cas des exposants naturels).**
- Pour $a^m \times a^n$ : le produit contient $m$ facteurs égaux à $a$, puis $n$ facteurs égaux à $a$, soit $m+n$ facteurs en tout : $a^m \times a^n = a^{m+n}$.
- Pour $(ab)^n$ : dans le produit de $n$ facteurs égaux à $ab$, on peut regrouper les $a$ et les $b$ grâce à la commutativité et à l'associativité : $(ab)^n = a^n b^n$.
- Pour $(a^m)^n$ : on répète $n$ fois le facteur $a^m$, ce qui donne $n$ paquets de $m$ facteurs $a$, soit $mn$ facteurs : $(a^m)^n = a^{mn}$.
- Pour le quotient : si $m \ge n$, alors $a^m = a^{m-n} \times a^n$, donc en divisant par $a^n \ne 0$, $\frac{a^m}{a^n} = a^{m-n}$ ; si $m < n$, alors $\frac{a^m}{a^n} = \frac{1}{a^{n-m}} = a^{-(n-m)} = a^{m-n}$.

Les règles pour exposants négatifs se ramènent aux précédentes en remplaçant $a^{-k}$ par $\frac{1}{a^k}$ et en mettant au même dénominateur. Par exemple, pour $m, n \in \mathbb{N}$ :
$$a^m \times a^{-n} = \frac{a^m}{a^n} = a^{m-n}, \qquad a^{-m} \times a^{-n} = \frac{1}{a^m a^n} = \frac{1}{a^{m+n}} = a^{-(m+n)}.$$

**Exemples de simplification.**
- $2^3 \times 2^{-5} = 2^{3-5} = 2^{-2} = \frac{1}{4}$.
- $\frac{(2^3)^2}{2^4} = \frac{2^6}{2^4} = 2^{6-4} = 2^2 = 4$.
- Pour $x \ne 0$ et $y \ne 0$ :
$$A = \frac{(x^2 y^{-1})^3 \cdot x^{-4} y^5}{x^{-1} y^2} = \frac{x^6 y^{-3} \cdot x^{-4} y^5}{x^{-1} y^2} = \frac{x^2 y^2}{x^{-1} y^2} = x^{2-(-1)} y^{2-2} = x^3.$$

**Signe d'une puissance.** Pour $a \ne 0$ :
- $(-a)^n = a^n$ si $n$ est pair, et $(-a)^n = -a^n$ si $n$ est impair ;
- en particulier $(-1)^n = 1$ si $n$ est pair, $(-1)^n = -1$ si $n$ est impair ;
- $(-2)^2 = 4$, $(-2)^3 = -8$, $(-2)^4 = 16$.

**Pièges classiques.**
- **Priorité des puissances.** $-2^2 = -(2^2) = -4$, car la puissance est prioritaire sur le signe moins ; pour élever $-2$ au carré, il faut écrire $(-2)^2 = 4$.
- **Il n'y a aucune règle pour une somme.** $2^3 + 2^4 = 8 + 16 = 24$, alors que $2^3 \times 2^4 = 2^7 = 128$ ; $a^m + a^n$ ne se simplifie pas en général.
- **Pas de distributivité sur l'addition.** $(2 + 3)^2 = 25 \ne 2^2 + 3^2 = 13$.
- **Attention à l'ordre des opérations dans $(a^m)^n$.** $(2^3)^2 = 8^2 = 64 = 2^6$, alors que $2^{(3^2)} = 2^9 = 512$. Les parenthèses changent tout.
- **Ne jamais écrire $a^{-n} = -a^n$.** $2^{-3} = \frac{1}{8}$ et non $-8$ : un exposant négatif donne l'inverse d'une puissance, pas l'opposé.`,
      },
      {
        title: "2. Puissances de dix, notation scientifique et ordres de grandeur",
        body: r`Les puissances de $10$ permettent d'écrire sans effort les très grands et les très petits nombres.

**Définition.** Pour $n \in \mathbb{N}$ :
$$10^n = \underbrace{10 \times 10 \times \cdots \times 10}_{n \text{ facteurs}} = 1\underbrace{0\cdots 0}_{n \text{ zéros}}, \qquad 10^{-n} = \frac{1}{10^n} = 0{,}\underbrace{0\cdots 0}_{n \text{ zéros}}1.$$
Ainsi $10^3 = 1\,000$, $10^6 = 1\,000\,000$, $10^{-2} = 0{,}01$, $10^{-5} = 0{,}000\,01$.

**Notation scientifique.** Tout nombre décimal non nul $x$ s'écrit de manière unique
$$x = a \times 10^n, \qquad 1 \le |a| < 10, \quad a \text{ décimal}, \quad n \in \mathbb{Z}.$$
Le nombre $a$ est la **mantisse** (ou le coefficient) et $n$ est l'**exposant**. La condition $1 \le |a| < 10$ signifie qu'il y a exactement un chiffre non nul avant la virgule.

**Exemples.**
- $48\,700 = 4{,}87 \times 10^4$ (la virgule se déplace de $4$ rangs vers la gauche).
- $0{,}000\,035\,2 = 3{,}52 \times 10^{-5}$ (la virgule se déplace de $5$ rangs vers la droite).
- $-0{,}006\,1 = -6{,}1 \times 10^{-3}$.
- $7 = 7 \times 10^0$.

> **Attention.** $42 \times 10^{-5}$ n'est pas une notation scientifique, car $42 \ge 10$. L'écriture correcte est $4{,}2 \times 10^{-4}$.

**Produit et quotient.** Pour multiplier deux nombres en notation scientifique, on multiplie les mantisses et on ajoute les exposants, puis on réajuste la mantisse si elle sort de l'intervalle $[1, 10[$ :
$$(a \times 10^n)(b \times 10^m) = (ab) \times 10^{n+m}.$$
Exemples :
- $(3 \times 10^4) \times (2 \times 10^{-7}) = 6 \times 10^{-3}$ ;
- $(4 \times 10^6) \times (5 \times 10^{-2}) = 20 \times 10^4 = 2 \times 10^5$ (on a réajusté $20 = 2 \times 10^1$) ;
- $\frac{8 \times 10^{-3}}{2 \times 10^{-7}} = 4 \times 10^{-3-(-7)} = 4 \times 10^4$.

**Puissances.** Pour $n, p \in \mathbb{Z}$ et $a > 0$ :
$$(10^n)^p = 10^{np}, \qquad (a \times 10^n)^2 = a^2 \times 10^{2n}.$$
Exemple : $(3 \times 10^5)^2 = 9 \times 10^{10}$.

**Comparer deux nombres.** Pour comparer $a \times 10^n$ et $b \times 10^m$ (avec $a, b > 0$) :
- si $n < m$, alors $a \times 10^n < b \times 10^m$ : l'exposant le plus grand l'emporte ;
- si $n = m$, on compare les mantisses $a$ et $b$.
Exemples : $2{,}5 \times 10^{-3} > 3 \times 10^{-4}$ car $-3 > -4$ ; $4{,}1 \times 10^6 < 4{,}3 \times 10^6$ car $4{,}1 < 4{,}3$.

**Ordre de grandeur.** L'ordre de grandeur de $x = a \times 10^n$ ($1 \le a < 10$) est la puissance de $10$ la plus proche de $x$ : c'est $10^n$ si $a < \sqrt{10} \approx 3{,}16$, et $10^{n+1}$ si $a \ge \sqrt{10}$. Ainsi $4{,}87 \times 10^4$ a pour ordre de grandeur $10^5$, $3{,}52 \times 10^{-5}$ a pour ordre de grandeur $10^{-5}$, et $6{,}1 \times 10^3$ a pour ordre de grandeur $10^4$.

**Application : combien de chiffres possède $2^{100}$ ?** On écrit
$$2^{100} = (2^{10})^{10} = (1{,}024 \times 10^3)^{10} = 1{,}024^{10} \times 10^{30}.$$
Or $1{,}024^{10} = 1{,}267\,65\ldots$ est compris entre $1$ et $10$. Donc
$$10^{30} \le 2^{100} < 10^{31},$$
ce qui prouve que l'écriture décimale de $2^{100}$ possède exactement $31$ chiffres. Ce raisonnement, qui remplace un calcul impossible à la main, est typique de l'esprit du chapitre : **encadrer plutôt que calculer exactement**.`,
      },
      {
        title: "3. Identités remarquables et développement",
        body: r`**Développer** une expression, c'est l'écrire sous forme de somme de termes. La règle fondamentale est la **double distributivité** : pour tous réels $a$, $b$, $c$, $d$,
$$(a + b)(c + d) = ac + ad + bc + bd.$$
On l'obtient en développant successivement grâce à la distributivité simple : $(a+b)(c+d) = a(c+d) + b(c+d) = ac + ad + bc + bd$.

**Les trois identités remarquables.** Pour tous réels $a$ et $b$ :
$$(a+b)^2 = a^2 + 2ab + b^2, \qquad (a-b)^2 = a^2 - 2ab + b^2, \qquad (a+b)(a-b) = a^2 - b^2.$$

**Démonstrations.**
- $(a+b)^2 = (a+b)(a+b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.
- $(a-b)^2 = (a + (-b))^2 = a^2 + 2a(-b) + (-b)^2 = a^2 - 2ab + b^2$ en appliquant la première identité avec $b$ remplacé par $-b$.
- $(a+b)(a-b) = a^2 - ab + ba - b^2 = a^2 - b^2$.

> **Il faut savoir les lire dans les deux sens.** Dans le sens gauche-droite, on développe ; dans le sens droite-gauche, on factorise. Reconnaître $a$ et $b$ derrière des expressions comme $2x$, $3x^2$ ou $\sqrt5$ est l'essentiel du travail.

**Exemples de développement.**
- $(2x - 3)^2 = (2x)^2 - 2 \times 2x \times 3 + 3^2 = 4x^2 - 12x + 9$. On n'oublie ni le carré du coefficient ($2^2 = 4$) ni le double produit.
- $(3x + 5)^2 = 9x^2 + 30x + 25$.
- $(x - 7)(x + 7) = x^2 - 49$.
- $(2x - 1)(2x + 1) = (2x)^2 - 1^2 = 4x^2 - 1$.
- $(5 - x)^2 = 25 - 10x + x^2$ : l'ordre des termes n'a pas d'importance, mais le double produit est négatif.
- $(2\sqrt3 + 1)^2 = 12 + 4\sqrt3 + 1 = 13 + 4\sqrt3$.

**Exemple résolu : développer puis réduire.**
$$A = (2x - 1)^2 - (x + 3)(x - 3).$$
On développe séparément :
$$(2x-1)^2 = 4x^2 - 4x + 1, \qquad (x+3)(x-3) = x^2 - 9.$$
Donc
$$A = (4x^2 - 4x + 1) - (x^2 - 9) = 4x^2 - 4x + 1 - x^2 + 9 = 3x^2 - 4x + 10.$$
On peut contrôler avec $x = 1$ : dans l'expression de départ, $A = 1^2 - 4 \times (-2) = 9$ ; dans la forme développée, $A = 3 - 4 + 10 = 9$. Les deux résultats coïncident.

**Exemple résolu : avec un facteur devant une identité.**
$$B = (x+2)^2 - 3(x-1)^2 = (x^2 + 4x + 4) - 3(x^2 - 2x + 1) = x^2 + 4x + 4 - 3x^2 + 6x - 3 = -2x^2 + 10x + 1.$$
Le signe moins ou un coefficient devant une parenthèse porte sur **tous** les termes de la parenthèse : $-3(x^2 - 2x + 1) = -3x^2 + 6x - 3$.

**Calcul mental astucieux.** Les identités remarquables servent aussi à calculer de tête :
- $101^2 = (100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$ ;
- $99 \times 101 = (100 - 1)(100 + 1) = 10\,000 - 1 = 9\,999$ ;
- $52 \times 48 = (50 + 2)(50 - 2) = 2\,500 - 4 = 2\,496$.

**Reconnaître une identité incomplète.** Pour écrire $x^2 + bx + 25$ sous la forme $(x \pm 5)^2$, on compare avec $(x \pm 5)^2 = x^2 \pm 10x + 25$. Il faut donc $b = 10$ ou $b = -10$ : aucune autre valeur de $b$ ne convient.

**Pièges classiques.**
- $(a+b)^2 \ne a^2 + b^2$ : avec $a = b = 1$, on obtient $4$ d'un côté et $2$ de l'autre. Le oubli du double produit $2ab$ est l'erreur la plus fréquente des copies.
- $(a-b)^2 \ne a^2 - b^2$ : tester $a = 3$, $b = 1$ donne $4$ contre $8$.
- $(3x)^2 = 9x^2$ et non $3x^2$ : la puissance porte sur le coefficient aussi.
- $(-x - 3)^2 = (x + 3)^2$ car $(-x-3) = -(x+3)$ et $(-1)^2 = 1$ ; en revanche $(-x - 3)^3 = -(x+3)^3$.
- $a^2 + b^2$ ne se factorise pas en général, et n'est pas égal à $(a+b)^2$. En particulier, $x^2 + 1$ ne s'annule jamais sur $\mathbb{R}$.`,
      },
      {
        title: "4. Factorisation",
        body: r`**Factoriser** une expression, c'est l'écrire sous forme de **produit** de facteurs. C'est l'opération inverse du développement, et c'est elle qui permet de résoudre une équation produit nul ou d'étudier le signe d'une expression. Il n'existe pas d'algorithme unique : on essaie les techniques dans l'ordre suivant.

**Technique 1 : le facteur commun.** On cherche un terme qui apparaît dans chaque terme de la somme (éventuellement caché sous la forme d'un produit ou d'un carré).
- $x^2 - 5x = x \times x - 5 \times x = x(x - 5)$.
- $3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$ : on met $3$ en évidence, puis on reconnaît une différence de carrés.
- $(2x+1)^2 - (2x+1)(x-3) = (2x+1)\big[(2x+1) - (x-3)\big] = (2x+1)(x+4)$.
- $(x-1)(x+3) - (x-1)(2x-5) = (x-1)\big[(x+3) - (2x-5)\big] = (x-1)(8 - x)$.

**Technique 2 : une identité remarquable.**
- Différence de deux carrés : $4x^2 - 9 = (2x)^2 - 3^2 = (2x - 3)(2x + 3)$.
- Carré parfait : $9x^2 - 24x + 16 = (3x)^2 - 2 \times 3x \times 4 + 4^2 = (3x - 4)^2$.
- Avec des racines : $x^2 - 2\sqrt2\,x + 2 = x^2 - 2 \times x \times \sqrt2 + (\sqrt2)^2 = (x - \sqrt2)^2$.
- $9 - (x-1)^2 = 3^2 - (x-1)^2 = \big(3 - (x-1)\big)\big(3 + (x-1)\big) = (4 - x)(x + 2)$.
- Il faut parfois appliquer la même identité deux fois : $x^4 - 16 = (x^2)^2 - 4^2 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$.

**Technique 3 : le groupement.** On regroupe les termes par paquets qui font apparaître un facteur commun.
$$x^3 + x^2 + x + 1 = x^2(x + 1) + (x + 1) = (x + 1)(x^2 + 1).$$

**Technique 4 : le trinôme du second degré.** Pour factoriser $x^2 + bx + c$, on cherche deux réels $r$ et $s$ tels que
$$x^2 + bx + c = (x - r)(x - s).$$
En développant le membre de droite, $(x - r)(x - s) = x^2 - (r + s)x + rs$. L'égalité est vraie pour tout $x$ si et seulement si
$$r + s = -b \qquad \text{et} \qquad rs = c.$$
**Exemple.** $x^2 - 5x + 6$ : on cherche deux nombres de somme $5$ et de produit $6$, à savoir $2$ et $3$. Donc $x^2 - 5x + 6 = (x - 2)(x - 3)$.
**Exemple.** $x^2 + 2x - 3$ : on remarque que $1$ est racine ($1^2 + 2 \times 1 - 3 = 0$). L'autre racine $s$ vérifie $1 + s = -2$, donc $s = -3$, et $1 \times (-3) = -3$. Ainsi $x^2 + 2x - 3 = (x - 1)(x + 3)$.
**Justification utile.** Si $r$ est une racine de $x^2 + bx + c$, c'est-à-dire $r^2 + br + c = 0$, alors $c = -r^2 - br$, et
$$x^2 + bx + c = x^2 - r^2 + b(x - r) = (x - r)(x + r + b).$$
On retrouve que l'autre racine est $s = -b - r$, et l'on a bien $r + s = -b$ et $rs = -r^2 - br = c$.

**Technique 5 : compléter le carré.** Pour $x^2 + 4x - 5$, on reconnaît le début de $(x+2)^2 = x^2 + 4x + 4$ :
$$x^2 + 4x - 5 = (x^2 + 4x + 4) - 4 - 5 = (x+2)^2 - 9 = (x+2)^2 - 3^2 = (x + 2 - 3)(x + 2 + 3) = (x - 1)(x + 5).$$
On peut vérifier en développant : $(x-1)(x+5) = x^2 + 5x - x - 5 = x^2 + 4x - 5$.

**Reconnaître qu'une factorisation est terminée.** Une expression est factorisée lorsqu'elle est écrite comme un produit dont **aucun facteur ne peut plus être factorisé** dans l'ensemble des nombres considéré. Par exemple $x^4 - 16 = (x^2-4)(x^2+4)$ n'est pas terminé : $x^2 - 4$ se factorise encore en $(x-2)(x+2)$. En revanche, $x^2 + 4$ ne se factorise pas en produit de deux facteurs du premier degré à coefficients réels, car il ne s'annule pour aucun réel $x$ ($x^2 + 4 \ge 4 > 0$).

**Pièges classiques.**
- **Un facteur commun doit être commun à tous les termes.** $x^2 + 3x + 2 \ne x(x+3) + 2$ : le membre de droite n'est pas un produit, ce n'est pas une factorisation.
- **Ne jamais simplifier une somme.** $x^2 + 4$ n'est pas égal à $x^2(1 + 4)$ ; on ne met pas $x^2$ en facteur dans une somme alors qu'il n'est pas facteur de $4$.
- **Attention aux signes en mettant $-$ en évidence.** $x^2 - x - 2 = (x - 2)(x + 1)$ et non $(x-2)(x-1)$ : on vérifie toujours en développant mentalement.
- **$(x-1)^2 \ne x^2 - 1$.** Le membre de droite est $(x-1)(x+1)$, pas un carré : pour $x = 3$, $(x-1)^2 = 4$ et $x^2 - 1 = 8$.
- **Vérifier** le résultat en développant, au brouillon ou mentalement, terme à terme.`,
      },
      {
        title: "5. Racines carrées",
        body: r`**Définition.** Soit $a \in \mathbb{R}$ avec $a \ge 0$. On appelle **racine carrée de $a$** l'unique réel $x \ge 0$ tel que $x^2 = a$. On le note $\sqrt{a}$.

**Existence et unicité.** L'existence d'un tel réel pour tout $a \ge 0$ est admise en Seconde (elle se démontre en Terminale, comme conséquence du théorème des valeurs intermédiaires). L'**unicité** se démontre : si $x \ge 0$ et $y \ge 0$ vérifient $x^2 = y^2 = a$, alors
$$0 = x^2 - y^2 = (x - y)(x + y).$$
Si $x + y > 0$, on en déduit $x - y = 0$, donc $x = y$ ; si $x + y = 0$, alors $x = y = 0$ puisque $x$ et $y$ sont positifs.

**Premières propriétés.** Pour $a \ge 0$ et $x \in \mathbb{R}$ :
- $\sqrt{a} \ge 0$ et $(\sqrt{a})^2 = a$ ;
- $\sqrt{a} = 0 \iff a = 0$ ; si $a > 0$, alors $\sqrt{a} > 0$ ;
- $\sqrt{x^2} = |x|$ ;
- $\sqrt{a}$ n'est défini que pour $a \ge 0$ : $\sqrt{-4}$ n'existe pas dans $\mathbb{R}$.

> **Le résultat le plus dangereux du chapitre : $\sqrt{x^2} = |x|$ et non $x$.** Par exemple, $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$, et non $-5$. De même, $\sqrt{(1-\sqrt3)^2} = |1-\sqrt3| = \sqrt3 - 1$ car $\sqrt3 > 1$.

**Racine carrée d'un produit et d'un quotient.** Pour tous réels $a \ge 0$ et $b \ge 0$ :
$$\sqrt{ab} = \sqrt{a}\,\sqrt{b}.$$
Si de plus $b > 0$ :
$$\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}.$$

**Démonstration.** Les deux membres $\sqrt{ab}$ et $\sqrt a\,\sqrt b$ sont positifs ou nuls. En les élevant au carré :
$$\big(\sqrt a\,\sqrt b\big)^2 = (\sqrt a)^2 (\sqrt b)^2 = ab = \big(\sqrt{ab}\big)^2.$$
Par l'unicité de la racine carrée d'un réel positif, ils sont égaux. Pour le quotient, on élève au carré de la même manière : $\left(\frac{\sqrt a}{\sqrt b}\right)^2 = \frac{a}{b}$ et les deux membres sont positifs.

**Simplifier une racine.** On fait apparaître le plus grand carré parfait possible :
$$\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25} \times \sqrt2 = 5\sqrt2, \qquad \sqrt{18} = \sqrt{9 \times 2} = 3\sqrt2, \qquad \sqrt{75} = \sqrt{25 \times 3} = 5\sqrt3.$$
Plus généralement, pour $a \in \mathbb{R}$ et $b \ge 0$ : $\sqrt{a^2 b} = \sqrt{a^2}\,\sqrt b = |a|\sqrt b$. Ainsi $\sqrt{(-3)^2 \times 5} = 3\sqrt5$ et non $-3\sqrt5$.

**Sommes et différences.** On regroupe les termes qui ont la même partie irrationnelle :
$$\sqrt{50} + \sqrt{18} = 5\sqrt2 + 3\sqrt2 = 8\sqrt2,$$
$$\sqrt{12} - \sqrt{27} + \sqrt{75} = 2\sqrt3 - 3\sqrt3 + 5\sqrt3 = 4\sqrt3.$$

> **Il n'y a pas de règle pour $\sqrt{a+b}$.** On a $\sqrt{9+16} = \sqrt{25} = 5$, alors que $\sqrt9 + \sqrt{16} = 3 + 4 = 7$. Donc $\sqrt{a+b} \ne \sqrt a + \sqrt b$ en général, et $\sqrt{a^2+b^2} \ne a+b$ pour $a, b > 0$.

**Produits et carrés.** On utilise $\sqrt a\,\sqrt b = \sqrt{ab}$ et les identités remarquables :
- $\sqrt{50} \times \sqrt{18} = \sqrt{900} = 30$ (ou $5\sqrt2 \times 3\sqrt2 = 15 \times 2 = 30$) ;
- $(\sqrt3 + 1)^2 = 3 + 2\sqrt3 + 1 = 4 + 2\sqrt3$ ;
- $(2\sqrt5 - 3)^2 = (2\sqrt5)^2 - 2 \times 2\sqrt5 \times 3 + 3^2 = 20 - 12\sqrt5 + 9 = 29 - 12\sqrt5$ ;
- $(\sqrt7 - \sqrt3)(\sqrt7 + \sqrt3) = 7 - 3 = 4$.

**Rendre un dénominateur rationnel.** On multiplie numérateur et dénominateur par l'expression conjuguée, c'est-à-dire la même expression avec un signe changé, en utilisant $(a-b)(a+b) = a^2 - b^2$ :
$$\frac{1}{\sqrt2} = \frac{\sqrt2}{\sqrt2 \times \sqrt2} = \frac{\sqrt2}{2}, \qquad \frac{3}{\sqrt5} = \frac{3\sqrt5}{5},$$
$$\frac{1}{\sqrt3 - 1} = \frac{\sqrt3 + 1}{(\sqrt3 - 1)(\sqrt3 + 1)} = \frac{\sqrt3 + 1}{3 - 1} = \frac{\sqrt3 + 1}{2},$$
$$\frac{2}{\sqrt5 + \sqrt3} = \frac{2(\sqrt5 - \sqrt3)}{(\sqrt5 + \sqrt3)(\sqrt5 - \sqrt3)} = \frac{2(\sqrt5 - \sqrt3)}{5 - 3} = \sqrt5 - \sqrt3,$$
$$\frac{1}{\sqrt3 + \sqrt2} = \frac{\sqrt3 - \sqrt2}{3 - 2} = \sqrt3 - \sqrt2.$$

**Équations et inéquations simples avec une racine carrée.** Pour $a \in \mathbb{R}$ :
- $\sqrt{x} = a$ : si $a < 0$, il n'y a pas de solution (une racine carrée est positive ou nulle) ; si $a \ge 0$, l'unique solution est $x = a^2$.
- Pour $c \ge 0$ : $\sqrt{x} \le c \iff 0 \le x \le c^2$ (il ne faut pas oublier la condition $x \ge 0$).
Exemples : $\sqrt{x} = 3 \iff x = 9$ ; $\sqrt{x} = -2$ n'a pas de solution ; $\sqrt{x} \le 3 \iff x \in [0\,;\,9]$ ; $\sqrt{x} < 2 \iff x \in [0\,;\,4[$.

**Exemple résolu avec condition.** Résoudre $\sqrt{x - 1} = 2$. Le membre de gauche n'est défini que si $x - 1 \ge 0$, soit $x \ge 1$. Sous cette condition, on élève au carré (les deux membres sont positifs ou nuls) :
$$\sqrt{x - 1} = 2 \iff x - 1 = 4 \iff x = 5.$$
La valeur $x = 5$ vérifie bien $x \ge 1$, donc l'ensemble des solutions est $\{5\}$.`,
      },
      {
        title: "6. Fractions algébriques",
        body: r`**Définition.** Une **fraction algébrique** (ou expression rationnelle) est un quotient $\frac{A(x)}{B(x)}$ de deux expressions algébriques, où $B(x)$ n'est pas l'expression nulle. L'ensemble de définition est l'ensemble des réels $x$ pour lesquels $B(x) \ne 0$ : les réels qui annulent le dénominateur sont les **valeurs interdites**.

**Simplifier une fraction algébrique.** On factorise le numérateur et le dénominateur, on note les valeurs interdites, puis on utilise la règle
$$\frac{k \cdot A}{k \cdot B} = \frac{A}{B} \qquad (k \ne 0).$$
On ne simplifie **jamais** un terme d'une somme : seuls des facteurs communs peuvent être supprimés.

**Exemples de simplification.**
- $\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1$ pour $x \ne 1$. L'égalité n'est pas vraie pour $x = 1$ : la fraction de départ n'est pas définie en $1$.
- $\frac{x^2 - 5x + 6}{x^2 - 9} = \frac{(x - 2)(x - 3)}{(x - 3)(x + 3)} = \frac{x - 2}{x + 3}$ pour $x \ne 3$ et $x \ne -3$.
- $\frac{x^3 - 8}{x^2 - 4} = \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 4}{x + 2}$ pour $x \ne 2$ et $x \ne -2$.

**Addition et soustraction.** On réduit au même dénominateur, en choisissant de préférence le dénominateur commun le plus simple.
$$\frac{1}{x - 1} - \frac{1}{x + 1} = \frac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \frac{2}{x^2 - 1} \qquad (x \ne 1,\ x \ne -1).$$
$$\frac{x}{x - 2} + \frac{3}{x + 2} = \frac{x(x + 2) + 3(x - 2)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 3x - 6}{x^2 - 4} = \frac{x^2 + 5x - 6}{x^2 - 4} = \frac{(x - 1)(x + 6)}{(x - 2)(x + 2)}$$
pour $x \ne 2$ et $x \ne -2$.

**Multiplication et quotient.** On multiplie les numérateurs entre eux et les dénominateurs entre eux, en factorisant d'abord pour simplifier avant de développer :
$$\frac{A}{B} \times \frac{C}{D} = \frac{AC}{BD}, \qquad \frac{A/B}{C/D} = \frac{A}{B} \times \frac{D}{C} = \frac{AD}{BC} \qquad (B, C, D \ne 0).$$
Exemples :
- pour $x \notin \{-1, 0, 1\}$ :
$$\frac{x + 1}{x^2 - 1} \times \frac{x - 1}{x} = \frac{(x + 1)(x - 1)}{(x - 1)(x + 1) \cdot x} = \frac{1}{x};$$
- pour $x \ne 0$ :
$$\left(\frac{2}{x}\right)^2 \div \frac{4}{x^3} = \frac{4}{x^2} \times \frac{x^3}{4} = x.$$

**Différence de deux fractions successives.** Pour $x \ne 0$ et $x + h \ne 0$ :
$$\frac{1}{x + h} - \frac{1}{x} = \frac{x - (x + h)}{x(x + h)} = \frac{-h}{x(x + h)}.$$
Cette transformation, appelée **taux d'accroissement**, sera indispensable pour étudier les variations d'une fonction.

**Équations avec une fraction.** Une fraction est nulle si et seulement si son numérateur est nul et son dénominateur est non nul :
$$\frac{A(x)}{B(x)} = 0 \iff A(x) = 0 \quad \text{et} \quad B(x) \ne 0.$$
Exemples :
- $\frac{x - 1}{x + 2} = 0 \iff x = 1$ (la valeur interdite $-2$ n'intervient pas) : $S = \{1\}$.
- $\frac{x^2 - 4}{x - 2} = 0$ : pour $x \ne 2$, la fraction vaut $x + 2$, qui s'annule en $x = -2$, valeur autorisée. Donc $S = \{-2\}$. Écrire $S = \{-2\,;\,2\}$ serait faux, car $x = 2$ est interdit.

**Équation du type « quotient égal à un nombre ».** $\frac{x - 1}{x + 2} = 2$ : on note la valeur interdite $x \ne -2$, puis on multiplie par $x + 2$ :
$$x - 1 = 2(x + 2) \iff x - 1 = 2x + 4 \iff x = -5.$$
La solution $-5$ est différente de $-2$, donc $S = \{-5\}$.

**Pièges classiques.**
- **Simplifier par une somme.** $\frac{x + 1}{x + 2} \ne \frac{1}{2}$ et $\frac{x^2 + 4}{x^2} \ne 1 + 4$ : le $x$ ou le $x^2$ n'est pas un facteur commun à toute la somme.
- **Oublier les valeurs interdites.** $\frac{x^2 - 1}{x - 1} = x + 1$ n'est vraie que pour $x \ne 1$ ; si l'on remplace l'expression dans une équation, on doit vérifier que la solution trouvée n'annule pas un dénominateur initial.
- **Ajouter les dénominateurs au lieu de les multiplier.** $\frac{1}{x} + \frac{1}{y} \ne \frac{1}{x+y}$ : pour $x = y = 1$, le membre de gauche vaut $2$ et le membre de droite $\frac12$.
- **Multiplier par une expression de signe inconnu dans une inéquation.** Dans une inéquation, on ne multiplie jamais par $B(x)$ sans faire une étude de signe (voir section 8).
- **Confondre $\frac{A}{B/C}$ et $\frac{A}{B} \times C$.** $\frac{A}{B/C} = \frac{AC}{B}$, tandis que $\frac{A/B}{C} = \frac{A}{BC}$.`,
      },
      {
        title: "7. Valeur absolue",
        body: r`**Définition.** Pour tout réel $x$, la **valeur absolue** de $x$ est
$$|x| = \begin{cases} x & \text{si } x \ge 0, \\ -x & \text{si } x < 0. \end{cases}$$
Exemples : $|7| = 7$, $|-5| = 5$, $|0| = 0$, $|1 - \sqrt2| = \sqrt2 - 1$ car $1 - \sqrt2 < 0$, $|\sqrt5 - 2| = \sqrt5 - 2$ car $\sqrt5 > 2$ (en effet $5 > 4$).

**Propriétés élémentaires.** Pour tous réels $a$ et $b$ :
- $|a| \ge 0$, et $|a| = 0 \iff a = 0$ ;
- $|-a| = |a|$ et $|a|^2 = a^2$ ;
- $|ab| = |a| \times |b|$ ; si $b \ne 0$, $\left|\frac{a}{b}\right| = \frac{|a|}{|b|}$ ;
- pour tout entier naturel $n$, $|a^n| = |a|^n$ ;
- $\sqrt{a^2} = |a|$.

**Démonstration de $|ab| = |a||b|$.** On élève au carré : $(|ab|)^2 = (ab)^2 = a^2 b^2$ et $(|a||b|)^2 = |a|^2 |b|^2 = a^2 b^2$. Les deux nombres $|ab|$ et $|a||b|$ sont positifs ou nuls et ont le même carré, donc ils sont égaux. (On peut aussi raisonner par disjonction de cas sur les signes de $a$ et $b$.)

**Valeur absolue et distance.** Sur la droite réelle, $|x - a|$ est la **distance** entre les réels $x$ et $a$. En particulier, $|x| = d(x\,;\,0)$ est la distance de $x$ à l'origine.
- $|x - 3| \le 5 \iff -5 \le x - 3 \le 5 \iff -2 \le x \le 8 \iff x \in [-2\,;\,8]$.
- $|x + 2| < 3 \iff |x - (-2)| < 3 \iff -3 < x + 2 < 3 \iff -5 < x < 1 \iff x \in ]-5\,;\,1[$.
- Plus généralement, pour $r \ge 0$ : $|x - a| \le r \iff x \in [a - r\,;\,a + r]$ ; $|x - a| \ge r \iff x \in ]-\infty\,;\,a - r] \cup [a + r\,;\,+\infty[$.
- $|x - 1| = 3 \iff x - 1 = 3$ ou $x - 1 = -3 \iff x = 4$ ou $x = -2$, donc $S = \{-2\,;\,4\}$.

**Inégalité triangulaire.** Pour tous réels $a$ et $b$ :
$$|a + b| \le |a| + |b|.$$

**Démonstration.** Les deux membres sont positifs ou nuls ; comparons leurs carrés :
$$|a+b|^2 = (a+b)^2 = a^2 + 2ab + b^2 = |a|^2 + 2ab + |b|^2.$$
Or $ab \le |ab| = |a||b|$, donc
$$|a+b|^2 \le |a|^2 + 2|a||b| + |b|^2 = (|a| + |b|)^2.$$
Comme la fonction $t \mapsto t^2$ est strictement croissante sur $[0\,;\,+\infty[$, on en déduit $|a+b| \le |a| + |b|$.

**Cas d'égalité.** On a $|a + b| = |a| + |b|$ si et seulement si $ab \ge 0$ (les deux nombres ont le même signe, ou l'un est nul). En effet, toutes les inégalités de la démonstration deviennent des égalités exactement lorsque $ab = |ab|$. Exemple : $|1 + (-3)| = 2$, tandis que $|1| + |-3| = 4$ : l'inégalité est stricte car $1 \times (-3) < 0$. En revanche, $|3 + 5| = 8 = |3| + |5|$.

**Équations avec deux valeurs absolues.** $|x - 1| = |x + 3|$ signifie que la distance de $x$ à $1$ égale la distance de $x$ à $-3$ : $x$ est donc le milieu de $-3$ et $1$, soit $x = -1$. Algébriquement, deux réels ont même valeur absolue si et seulement s'ils sont égaux ou opposés :
$$x - 1 = x + 3 \quad \text{(impossible)} \qquad \text{ou} \qquad x - 1 = -(x + 3) \iff 2x = -2 \iff x = -1.$$
Autre exemple : $|x + 1| = |2x - 3| \iff x + 1 = 2x - 3$ ou $x + 1 = -(2x - 3)$, soit $x = 4$ ou $3x = 2$, c'est-à-dire $x = \frac23$. Donc $S = \left\{\frac23\,;\,4\right\}$.

**Simplifier des expressions avec valeur absolue.** On détermine le signe de l'expression située entre les barres.
- $\sqrt{(3 - \sqrt5)^2} = |3 - \sqrt5| = 3 - \sqrt5$ car $3 = \sqrt9 > \sqrt5$.
- Pour $x \le 1$ : $|x - 1| = 1 - x$ et $\sqrt{(x-1)^2} = |x-1| = 1 - x$ ; pour $x \ge 1$ : $|x - 1| = x - 1$.

**Pièges classiques.**
- **Écrire $|a + b| = |a| + |b|$ sans condition** : c'est faux dès que $a$ et $b$ sont de signes contraires.
- **Oublier la deuxième solution dans $|x - a| = r$** : il y en a deux, $a - r$ et $a + r$, lorsque $r > 0$.
- **Écrire $|x - 2| \le 3 \iff x - 2 \le 3$** : il manque la double inégalité $-3 \le x - 2 \le 3$.
- **Confondre $|x|$ et $x$** : $|x| = x$ seulement si $x \ge 0$.
- **Croire que $|a - b| = |a| - |b|$** : prendre $a = 1$, $b = 3$ : $|1 - 3| = 2$ et $|1| - |3| = -2$.`,
      },
      {
        title: "8. Équations et inéquations : lire et résoudre avec le calcul algébrique",
        body: r`Le calcul algébrique est l'outil naturel pour résoudre équations et inéquations. Cette section rassemble les situations types du programme de Seconde.

**Équation $x^2 = a$.** Pour $a \in \mathbb{R}$ :
- si $a < 0$, l'équation $x^2 = a$ n'a pas de solution dans $\mathbb{R}$ (un carré est positif ou nul) ;
- si $a = 0$, l'unique solution est $x = 0$ ;
- si $a > 0$, les solutions sont $x = -\sqrt a$ et $x = \sqrt a$.

**Exemples.** $x^2 = 9 \iff x = 3$ ou $x = -3$, donc $S = \{-3\,;\,3\}$. $x^2 = 5 \iff x = \sqrt5$ ou $x = -\sqrt5$. $x^2 = -4$ : $S = \varnothing$.
Pour $(x - 1)^2 = 4$ : on pose $X = x - 1$, alors $X = 2$ ou $X = -2$, donc $x = 3$ ou $x = -1$, et $S = \{-1\,;\,3\}$.
Pour $(2x - 3)^2 = 5$ : $2x - 3 = \sqrt5$ ou $2x - 3 = -\sqrt5$, donc $x = \frac{3 + \sqrt5}{2}$ ou $x = \frac{3 - \sqrt5}{2}$.

**Inéquations $x^2 \le a$ et $x^2 \ge a$.**
- $x^2 \le a$ : si $a < 0$, $S = \varnothing$ ; si $a \ge 0$, $S = [-\sqrt a\,;\,\sqrt a]$.
- $x^2 \ge a$ : si $a \le 0$, $S = \mathbb{R}$ ; si $a > 0$, $S = ]-\infty\,;\,-\sqrt a] \cup [\sqrt a\,;\,+\infty[$.

**Exemples.** $x^2 \le 9 \iff x \in [-3\,;\,3]$ ; $x^2 > 5 \iff x \in ]-\infty\,;\,-\sqrt5[ \cup ]\sqrt5\,;\,+\infty[$ ; $x^2 \ge -2 \iff x \in \mathbb{R}$.

**Équation produit nul.** Pour tous réels $A$ et $B$ :
$$A \times B = 0 \iff A = 0 \quad \text{ou} \quad B = 0.$$
C'est **le** théorème qui justifie la factorisation. Pour résoudre une équation, on ne divise jamais par l'inconnue : on transpose tout dans un même membre et on factorise.

**Exemples.**
- $(x - 2)(3x + 1) = 0 \iff x = 2$ ou $x = -\frac13$, donc $S = \left\{-\frac13\,;\,2\right\}$.
- $x^3 - x = 0 \iff x(x^2 - 1) = 0 \iff x(x - 1)(x + 1) = 0 \iff x = 0$, $x = 1$ ou $x = -1$, donc $S = \{-1\,;\,0\,;\,1\}$.
- $(x - 1)^2 = x - 1 \iff (x - 1)^2 - (x - 1) = 0 \iff (x - 1)\big[(x - 1) - 1\big] = 0 \iff (x - 1)(x - 2) = 0$, donc $S = \{1\,;\,2\}$. Diviser par $x - 1$ aurait fait perdre la solution $x = 1$.

**Inéquations produit et tableaux de signes.** Pour étudier le signe d'un produit $(x - a)(x - b)$ avec $a < b$, on place les valeurs $a$ et $b$ dans un tableau, on détermine le signe de chaque facteur sur chaque intervalle, puis on applique la règle des signes.
- $(x - 1)(x + 3) \ge 0$ : les racines sont $-3$ et $1$ ; le produit est positif à l'extérieur des racines, donc $S = ]-\infty\,;\,-3] \cup [1\,;\,+\infty[$.
- $x(5 - x) > 0$ : les racines sont $0$ et $5$ ; comme le coefficient de $x^2$ est $-1$, le produit est positif entre les racines, donc $S = ]0\,;\,5[$.
- $x^2 + 4x - 5 \ge 0$ : en complétant le carré (section 4), $x^2 + 4x - 5 = (x - 1)(x + 5)$, donc $S = ]-\infty\,;\,-5] \cup [1\,;\,+\infty[$.

**Inéquation quotient.** On ne multiplie **jamais** par le dénominateur, dont le signe dépend de $x$ : on transpose, on réduit au même dénominateur, puis on étudie le signe du quotient avec un tableau de signes, en plaçant une double barre aux valeurs interdites.
- $\frac{x - 1}{x + 2} \ge 0$ : valeur interdite $-2$. Le quotient est du signe du produit $(x - 1)(x + 2)$ sur son domaine. Le produit est positif à l'extérieur des racines, donc $S = ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$.
- $\frac{2x + 1}{1 - x} > 0$ : valeur interdite $1$. Les racines sont $x = -\frac12$ (numérateur) et $x = 1$ (dénominateur, exclu). En $x = 0$, le quotient vaut $1 > 0$ ; en $x = -1$, il vaut $\frac{-1}{2} < 0$ ; en $x = 2$, il vaut $\frac{5}{-1} < 0$. Donc $S = \left]-\frac12\,;\,1\right[$.

**Équations avec une racine carrée.** On détermine l'ensemble de définition, et l'on n'élève au carré qu'après s'être assuré que les deux membres sont de même signe, puis on vérifie les solutions.
- $\sqrt{x - 1} = 2 \iff x - 1 = 4 \iff x = 5$ (et $5 \ge 1$), donc $S = \{5\}$.
- $\sqrt{2x + 1} = x$ : le membre de gauche est positif ou nul, donc il faut $x \ge 0$. Sous cette condition, on élève au carré :
$$2x + 1 = x^2 \iff x^2 - 2x - 1 = 0 \iff (x - 1)^2 - 2 = 0 \iff x = 1 + \sqrt2 \ \text{ou}\ x = 1 - \sqrt2.$$
La condition $x \ge 0$ élimine $1 - \sqrt2 < 0$, et $1 + \sqrt2 \ge 0$ convient. Donc $S = \{1 + \sqrt2\}$. Vérification : $\sqrt{2(1+\sqrt2) + 1} = \sqrt{3 + 2\sqrt2} = 1 + \sqrt2$ (voir l'approfondissement).

**Inéquations avec une racine carrée.** Pour $c \ge 0$ : $\sqrt{x} \le c \iff 0 \le x \le c^2$ ; $\sqrt{x} < c \iff 0 \le x < c^2$. Exemples : $\sqrt{x} \le 3 \iff x \in [0\,;\,9]$ ; $\sqrt{x} < 2 \iff x \in [0\,;\,4[$.

**Montrer qu'une expression est toujours positive.** On complète le carré :
$$x^2 - 4x + 5 = (x - 2)^2 - 4 + 5 = (x - 2)^2 + 1 \ge 1 > 0.$$
Donc $x^2 - 4x + 5 > 0$ pour tout réel $x$, ce qui montre par exemple que la fraction $\frac{1}{x^2 - 4x + 5}$ est définie pour tout $x \in \mathbb{R}$.

**Pièges classiques.**
- **Diviser par l'inconnue** dans $(x-1)^2 = x - 1$ : on perd $x = 1$. Toujours factoriser.
- **Élever au carré sans condition ni vérification** : $\sqrt{x} = x - 2$ n'est pas équivalent à $x = (x-2)^2$. Il faut imposer $x - 2 \ge 0$, puis vérifier.
- **Multiplier une inéquation par $(x - 1)$** sans étudier le signe : si $x < 1$, le sens de l'inégalité change.
- **Oublier la double barre** aux valeurs interdites dans un tableau de signes.
- **Écrire $x^2 > 5 \iff x > \sqrt5$** : il manque la branche négative $x < -\sqrt5$.

> **Rédaction attendue.** On présente toujours l'ensemble des solutions $S$ à la fin, sous forme d'ensemble fini ou de réunion d'intervalles, et on vérifie les solutions trouvées dans l'expression initiale, surtout après une élévation au carré ou une simplification par un facteur contenant l'inconnue.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre $-2^2$ et $(-2)^2$.** $-2^2 = -4$ (la puissance est prioritaire sur le signe), $(-2)^2 = 4$.
- **Inventer des règles pour les sommes et les puissances.** $a^m + a^n \ne a^{m+n}$, $(a+b)^2 \ne a^2 + b^2$, $\sqrt{a+b} \ne \sqrt a + \sqrt b$, $\frac{1}{x} + \frac{1}{y} \ne \frac{1}{x+y}$.
- **Confondre $a^{-n}$ et $-a^n$.** $2^{-3} = \frac18$, pas $-8$.
- **Écrire $(a^m)^n = a^{m^n}$.** Les parenthèses indiquent une multiplication des exposants : $(2^3)^2 = 2^6$.
- **Oublier le double produit.** $(2x - 3)^2 = 4x^2 - 12x + 9$ et non $4x^2 + 9$.
- **Écrire $(3x)^2 = 3x^2$.** Le coefficient est aussi élevé au carré : $(3x)^2 = 9x^2$.
- **Confondre $\sqrt{x^2}$ et $x$.** $\sqrt{x^2} = |x|$ : si $x = -3$, $\sqrt{(-3)^2} = 3 = |-3|$.
- **Sortir un signe moins de la racine.** $\sqrt{a^2 b} = |a|\sqrt b$ pour $b \ge 0$ ; si $a < 0$, il faut remplacer $a$ par $|a|$.
- **Oublier de rendre le dénominateur rationnel.** Par convention, on ne laisse pas de racine au dénominateur : $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$.
- **Simplifier une fraction algébrique par une somme.** $\frac{x + 1}{x + 2}$ est irréductible ; $\frac{x^2 + 4}{x^2}$ ne vaut pas $1 + 4$.
- **Oublier les valeurs interdites.** $\frac{x^2 - 1}{x - 1} = x + 1$ seulement pour $x \ne 1$ ; dans une équation, vérifier que la solution n'annule pas le dénominateur de départ.
- **Écrire $|x - 2| \le 3 \iff x - 2 \le 3$.** Il faut encadrer : $-3 \le x - 2 \le 3$, soit $x \in [-1\,;\,5]$.
- **Croire que $|a + b| = |a| + |b|$ toujours.** C'est l'inégalité triangulaire, avec égalité seulement si $ab \ge 0$.
- **Diviser ou multiplier une inéquation par une expression de signe inconnu.** Il faut faire un tableau de signes, ou discuter selon le signe du facteur.
- **Diviser par l'inconnue dans une équation.** Dans $(x - 1)^2 = x - 1$, diviser par $x - 1$ fait perdre la solution $x = 1$ ; il faut factoriser et utiliser $AB = 0 \iff A = 0$ ou $B = 0$.
- **Élever au carré sans condition.** $\sqrt{x} = -2$ n'a pas de solution, même si l'équation « au carré » $x = 4$ en a une : l'élévation au carré peut introduire des solutions parasites.

> **Réflexe.** Remplace $x$ par une valeur simple ($0$, $1$, $-1$) dans l'expression de départ et dans le résultat : si les deux valeurs diffèrent, il y a une erreur de calcul ou de signe. C'est le contrôle le plus rapide et le plus efficace.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent le programme strict de Seconde, mais ils sont très utiles pour les tests des grands lycées et pour aborder la Première avec de l'avance. Chaque formule est démontrée.

**A. Identités remarquables élargies.**
- **Carré de trois termes.** Pour tous réels $a$, $b$, $c$ :
$$(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc.$$
**Démonstration.** En regroupant $(a+b)+c$ :
$$\big((a+b)+c\big)^2 = (a+b)^2 + 2(a+b)c + c^2 = a^2 + 2ab + b^2 + 2ac + 2bc + c^2.$$
**Exemple.** $(x + 2y - 1)^2 = x^2 + 4y^2 + 1 + 4xy - 2x - 4y$.
- **Cube d'une somme ou d'une différence.** Pour tous réels $a$, $b$ :
$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3, \qquad (a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3.$$
**Démonstration.** $(a+b)^3 = (a+b)(a+b)^2 = (a+b)(a^2+2ab+b^2) = a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$. La seconde formule s'obtient en remplaçant $b$ par $-b$.
**Exemples.** $(x+1)^3 = x^3 + 3x^2 + 3x + 1$ ; $(2x-1)^3 = 8x^3 - 12x^2 + 6x - 1$.
- **Somme et différence de deux cubes.** Pour tous réels $a$, $b$ :
$$a^3 - b^3 = (a-b)(a^2 + ab + b^2), \qquad a^3 + b^3 = (a+b)(a^2 - ab + b^2).$$
**Démonstration.** En développant $(a-b)(a^2+ab+b^2) = a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3 = a^3 - b^3$ ; la seconde identité s'obtient en remplaçant $b$ par $-b$.
**Exemples.** $x^3 - 8 = (x-2)(x^2 + 2x + 4)$ ; $8x^3 + 27 = (2x+3)(4x^2 - 6x + 9)$ ; $x^3 + 1 = (x+1)(x^2 - x + 1)$.
- **Identité de Sophie Germain.** Pour tous réels $x$ et $y$ :
$$x^4 + 4y^4 = (x^2 - 2xy + 2y^2)(x^2 + 2xy + 2y^2).$$
**Démonstration.** On écrit $x^4 + 4y^4 = (x^2 + 2y^2)^2 - 4x^2y^2 = (x^2 + 2y^2)^2 - (2xy)^2$, puis on applique $A^2 - B^2 = (A-B)(A+B)$. En particulier, $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.

**B. Racines carrées imbriquées.** On peut parfois écrire $\sqrt{a + b\sqrt c}$ sous la forme $\sqrt u + \sqrt v$. En effet, si $u, v \ge 0$ :
$$(\sqrt u + \sqrt v)^2 = u + v + 2\sqrt{uv}.$$
Il suffit donc de trouver deux réels positifs $u$ et $v$ tels que $u + v = a$ et $uv$ se déduise du terme en racine.
- $\sqrt{3 + 2\sqrt2} = 1 + \sqrt2$ : on cherche $u + v = 3$ et $4uv = 8$, soit $uv = 2$, d'où $u = 1$, $v = 2$. Vérification : $(1+\sqrt2)^2 = 1 + 2\sqrt2 + 2 = 3 + 2\sqrt2$, et $1 + \sqrt2 > 0$.
- $\sqrt{4 - 2\sqrt3} = \sqrt3 - 1$ : on cherche $u + v = 4$ et $uv = 3$, d'où $u = 3$, $v = 1$ ; comme le signe est moins, le plus grand des deux précède : $(\sqrt3 - 1)^2 = 3 - 2\sqrt3 + 1 = 4 - 2\sqrt3$, et $\sqrt3 - 1 > 0$.
- $\sqrt{5 + 2\sqrt6} = \sqrt3 + \sqrt2$ : $u + v = 5$, $uv = 6$ donnent $u = 3$, $v = 2$.
En utilisant cette technique dans l'exemple de la section 8 : $\sqrt{3 + 2\sqrt2} = 1 + \sqrt2$, ce qui confirme que $x = 1 + \sqrt2$ est bien solution de $\sqrt{2x+1} = x$.

**C. Valeur absolue : l'inégalité triangulaire renversée.** Pour tous réels $a$ et $b$ :
$$\big||a| - |b|\big| \le |a - b|.$$
**Démonstration.** Écrivons $a = (a - b) + b$ et appliquons l'inégalité triangulaire : $|a| \le |a - b| + |b|$, donc $|a| - |b| \le |a - b|$. En échangeant les rôles de $a$ et $b$, on obtient $|b| - |a| \le |b - a| = |a - b|$, c'est-à-dire $-(|a| - |b|) \le |a - b|$. Les deux inégalités donnent $||a| - |b|| \le |a - b|$.

**Application aux expressions littérales.** Pour tout réel $x$, $\sqrt{x^2 - 6x + 9} = \sqrt{(x-3)^2} = |x - 3|$. Cette expression vaut $3 - x$ si $x \le 3$, et $x - 3$ si $x \ge 3$. Écrire $\sqrt{x^2 - 6x + 9} = x - 3$ sans condition est donc faux pour $x < 3$.

**Inéquation avec deux valeurs absolues.** $|x - 1| \le |x + 3|$ signifie que $x$ est plus proche de $1$ que de $-3$, c'est-à-dire $x \ge -1$. On le vérifie algébriquement en élevant au carré (les deux membres sont positifs ou nuls) :
$$(x - 1)^2 \le (x + 3)^2 \iff x^2 - 2x + 1 \le x^2 + 6x + 9 \iff -8x \le 8 \iff x \ge -1.$$

**D. Compléter le carré : la forme canonique.** Pour tous réels $a \ne 0$, $b$, $c$ et tout réel $x$ :
$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}.$$
**Démonstration.** En développant le membre de droite :
$$a\left(x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}\right) + c - \frac{b^2}{4a} = ax^2 + bx + \frac{b^2}{4a} + c - \frac{b^2}{4a} = ax^2 + bx + c.$$
**Exemples.**
- $2x^2 - 4x + 5 = 2(x^2 - 2x) + 5 = 2\big((x-1)^2 - 1\big) + 5 = 2(x-1)^2 + 3$. Comme $2(x-1)^2 \ge 0$, on a $2x^2 - 4x + 5 \ge 3 > 0$ pour tout réel $x$.
- $x^2 - 6x + 5 = (x-3)^2 - 9 + 5 = (x-3)^2 - 4 = (x - 3 - 2)(x - 3 + 2) = (x-1)(x-5)$.
- $3x^2 + 6x - 9 = 3(x^2 + 2x - 3) = 3\big((x+1)^2 - 4\big) = 3(x - 1)(x + 3)$.

Cette technique permet aussi de démontrer qu'un trinôme $ax^2 + bx + c$ avec $a > 0$ atteint son minimum en $x = -\frac{b}{2a}$.

**E. Comparer des puissances.** Pour comparer $2^{100}$ et $3^{60}$, on cherche un exposant commun : $100 = 5 \times 20$ et $60 = 3 \times 20$, donc
$$2^{100} = (2^5)^{20} = 32^{20}, \qquad 3^{60} = (3^3)^{20} = 27^{20}.$$
Comme $32 > 27 \ge 1$ et que la fonction $t \mapsto t^{20}$ est strictement croissante sur $[0\,;\,+\infty[$, on conclut que $2^{100} > 3^{60}$. Il ne faut jamais comparer directement les bases et les exposants lorsque les deux diffèrent.

**F. Somme et produit des racines d'un trinôme.** Si $x^2 + bx + c = (x - r)(x - s)$, alors
$$r + s = -b \qquad \text{et} \qquad rs = c.$$
Ces relations permettent de calculer sans connaître $r$ et $s$ séparément :
$$r^2 + s^2 = (r + s)^2 - 2rs, \qquad (r - s)^2 = (r + s)^2 - 4rs.$$
**Exemple.** Pour $x^2 - 5x + 6$, les racines vérifient $r + s = 5$ et $rs = 6$ : ce sont $2$ et $3$, et $r^2 + s^2 = 25 - 12 = 13 = 2^2 + 3^2$.

> **Conseil de travail niveau LLG.** Entraîne-toi à reconnaître une identité remarquable derrière une expression qui ne ressemble pas à la forme standard : $4x^2 = (2x)^2$, $9 = 3^2$, $x^2 - 2\sqrt2\,x + 2 = (x-\sqrt2)^2$, $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$. C'est exactement ce que demandent les exercices de factorisation les plus exigeants.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Puissances.** Pour $a, b \ne 0$ et $m, n \in \mathbb{Z}$ :
- $a^m a^n = a^{m+n}$ ; $\frac{a^m}{a^n} = a^{m-n}$ ; $(a^m)^n = a^{mn}$ ; $(ab)^n = a^n b^n$ ; $\left(\frac ab\right)^n = \frac{a^n}{b^n}$.
- $a^0 = 1$ ; $a^{-n} = \frac{1}{a^n}$ ; $\left(\frac ab\right)^{-n} = \left(\frac ba\right)^n$.
- $-2^2 = -4$ et $(-2)^2 = 4$ ; $(-a)^n = a^n$ si $n$ pair, $-a^n$ si $n$ impair.

**Puissances de dix et notation scientifique.**
- $10^n = 1$ suivi de $n$ zéros ($n \ge 0$) ; $10^{-n} = 0{,}0\ldots01$ ($n$ zéros avant le $1$).
- Notation scientifique : $x = a \times 10^n$ avec $1 \le |a| < 10$ et $n \in \mathbb{Z}$.
- $(a \times 10^n)(b \times 10^m) = ab \times 10^{n+m}$ ; $\frac{a \times 10^n}{b \times 10^m} = \frac ab \times 10^{n-m}$.

**Identités remarquables.**
- $(a+b)^2 = a^2 + 2ab + b^2$ ; $(a-b)^2 = a^2 - 2ab + b^2$ ; $(a+b)(a-b) = a^2 - b^2$.
- $(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$.
- $(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$.
- $a^3 - b^3 = (a-b)(a^2+ab+b^2)$ ; $a^3 + b^3 = (a+b)(a^2-ab+b^2)$.
- $x^2 + bx + c = (x-r)(x-s)$ avec $r+s = -b$ et $rs = c$.
- Forme canonique : $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$ ($a \ne 0$).

**Racines carrées.** Pour $a, b \ge 0$ et $x \in \mathbb{R}$ :
- $\sqrt a \ge 0$ et $(\sqrt a)^2 = a$ ; $\sqrt{x^2} = |x|$ ; $\sqrt{a^2 b} = |a|\sqrt b$.
- $\sqrt{ab} = \sqrt a\,\sqrt b$ ; $\sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}$ ($b > 0$).
- Pas de règle pour $\sqrt{a+b}$ : $\sqrt{a+b} \ne \sqrt a + \sqrt b$ en général.
- Rendre rationnel : $\frac{1}{\sqrt a} = \frac{\sqrt a}{a}$ ; $\frac{1}{\sqrt a - \sqrt b} = \frac{\sqrt a + \sqrt b}{a - b}$.
- $\sqrt{x} = a$ : si $a < 0$, $S = \varnothing$ ; si $a \ge 0$, $x = a^2$.
- $\sqrt{x} \le c \iff 0 \le x \le c^2$ pour $c \ge 0$.

**Fractions algébriques.**
- Valeurs interdites : réels qui annulent le dénominateur.
- $\frac{kA}{kB} = \frac AB$ ($k \ne 0$) ; on ne simplifie jamais par une somme.
- $\frac AB + \frac CD = \frac{AD + BC}{BD}$ ; $\frac AB \times \frac CD = \frac{AC}{BD}$ ; $\frac{A/B}{C/D} = \frac{AD}{BC}$.
- $\frac{A}{B} = 0 \iff A = 0$ et $B \ne 0$.

**Valeur absolue.** Pour $a, b \in \mathbb{R}$ :
- $|a| = a$ si $a \ge 0$, $|a| = -a$ si $a < 0$ ; $\sqrt{a^2} = |a|$ ; $|ab| = |a||b|$.
- $|x - a|$ = distance entre $x$ et $a$.
- $|x - a| \le r \iff a - r \le x \le a + r$ ($r \ge 0$).
- $|a + b| \le |a| + |b|$, avec égalité si et seulement si $ab \ge 0$.
- $|x| = |y| \iff x = y$ ou $x = -y$.

**Équations et inéquations.**
- $x^2 = a$ : $S = \varnothing$ si $a < 0$ ; $S = \{0\}$ si $a = 0$ ; $S = \{-\sqrt a\,;\,\sqrt a\}$ si $a > 0$.
- $x^2 \le a$ : $S = \varnothing$ si $a < 0$ ; $S = [-\sqrt a\,;\,\sqrt a]$ si $a \ge 0$.
- $x^2 \ge a$ : $S = \mathbb{R}$ si $a \le 0$ ; $S = ]-\infty\,;\,-\sqrt a] \cup [\sqrt a\,;\,+\infty[$ si $a > 0$.
- $AB = 0 \iff A = 0$ ou $B = 0$.
- Signe de $(x - a)(x - b)$ : positif à l'extérieur des racines, négatif entre les racines (pour $a < b$).
- Dans une inéquation quotient : jamais de multiplication par le dénominateur ; tableau de signes avec double barre aux valeurs interdites.`,
      },
    ],
    methods: [
      {
        title: "Simplifier une expression avec des puissances",
        body: r`1. Écrire les puissances négatives sous forme de quotients ou appliquer directement $a^{-n} = \frac{1}{a^n}$.
2. Développer les puissances de produits : $(ab)^n = a^n b^n$ et $(a^m)^n = a^{mn}$.
3. Regrouper les puissances de même base en additionnant les exposants : $\frac{a^m}{a^n} = a^{m-n}$.
4. Conclure avec un exposant unique par base, sans oublier les conditions ($x \ne 0$, $y \ne 0$…) et le signe.

**Exemple.** Pour $x \ne 0$, simplifier $B = \frac{(2x^2)^3 \cdot (x^{-1})^2}{4x^3}$.
On développe : $(2x^2)^3 = 2^3 \cdot x^{2 \times 3} = 8x^6$ et $(x^{-1})^2 = x^{-2}$. Donc
$$B = \frac{8x^6 \cdot x^{-2}}{4x^3} = \frac{8x^{6-2}}{4x^3} = 2x^{4-3} = 2x.$$
Vérification pour $x = 1$ : $B = \frac{8 \times 1}{4} = 2$, ce qui coïncide avec $2x = 2$.`,
      },
      {
        title: "Développer et réduire une expression",
        body: r`1. Repérer les identités remarquables ($(a \pm b)^2$, $(a+b)(a-b)$) et les produits à développer avec la double distributivité.
2. Développer chaque produit entre parenthèses en conservant les parenthèses autour de chaque résultat.
3. Supprimer les parenthèses en distribuant les signes et les coefficients devant chaque parenthèse.
4. Regrouper les termes de même degré et vérifier le résultat sur une valeur simple de $x$.

**Exemple.** Développer et réduire $C = (2x - 3)(x + 5) - (x - 2)^2$.
On développe séparément :
$$(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15,$$
$$(x - 2)^2 = x^2 - 4x + 4.$$
Donc
$$C = (2x^2 + 7x - 15) - (x^2 - 4x + 4) = 2x^2 + 7x - 15 - x^2 + 4x - 4 = x^2 + 11x - 19.$$
Vérification pour $x = 1$ : dans l'expression de départ, $C = (2 - 3)(1 + 5) - (1 - 2)^2 = -6 - 1 = -7$ ; dans la forme réduite, $C = 1 + 11 - 19 = -7$.`,
      },
      {
        title: "Factoriser complètement",
        body: r`1. Chercher d'abord un facteur commun à tous les termes (un nombre, une lettre, une parenthèse entière).
2. Mettre ce facteur en évidence et regarder le facteur restant.
3. Reconnaître une identité remarquable : différence de deux carrés, carré parfait, ou appliquer la méthode somme/produit pour $x^2 + bx + c$.
4. Recommencer sur chaque facteur jusqu'à ce qu'aucun ne puisse plus être factorisé, puis vérifier en développant.

**Exemple.** Factoriser $F = (x - 1)^2 - (2x + 3)^2$.
On reconnaît une différence de deux carrés $A^2 - B^2$ avec $A = x - 1$ et $B = 2x + 3$ :
$$F = \big[(x - 1) - (2x + 3)\big]\big[(x - 1) + (2x + 3)\big] = (-x - 4)(3x + 2) = -(x + 4)(3x + 2).$$
Vérification en développant : $(x+4)(3x+2) = 3x^2 + 14x + 8$, donc $F = -3x^2 - 14x - 8$. D'autre part, l'expression de départ donne $(x^2 - 2x + 1) - (4x^2 + 12x + 9) = -3x^2 - 14x - 8$. Les deux résultats coïncident.`,
      },
      {
        title: "Simplifier une expression avec des racines",
        body: r`1. Décomposer chaque entier sous la racine en produit d'un carré parfait par un entier sans facteur carré : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt2$.
2. Regrouper les termes qui ont la même partie irrationnelle et simplifier les produits de racines avec $\sqrt a\,\sqrt b = \sqrt{ab}$.
3. Si une racine apparaît au dénominateur, multiplier numérateur et dénominateur par l'expression conjuguée.
4. Réduire au même dénominateur et conclure, en vérifiant que les quantités sous les racines sont positives.

**Exemple.** Simplifier $D = \frac{1}{\sqrt3 - 1} - \frac{1}{\sqrt3 + 1}$.
On rend chaque dénominateur rationnel :
$$\frac{1}{\sqrt3 - 1} = \frac{\sqrt3 + 1}{(\sqrt3 - 1)(\sqrt3 + 1)} = \frac{\sqrt3 + 1}{3 - 1} = \frac{\sqrt3 + 1}{2}, \qquad \frac{1}{\sqrt3 + 1} = \frac{\sqrt3 - 1}{3 - 1} = \frac{\sqrt3 - 1}{2}.$$
Donc
$$D = \frac{\sqrt3 + 1}{2} - \frac{\sqrt3 - 1}{2} = \frac{(\sqrt3 + 1) - (\sqrt3 - 1)}{2} = \frac{2}{2} = 1.$$
Contrôle numérique : $\frac{1}{0{,}732\ldots} - \frac{1}{2{,}732\ldots} \approx 1{,}366 - 0{,}366 = 1$.`,
      },
      {
        title: "Réduire une fraction algébrique",
        body: r`1. Déterminer les valeurs interdites en résolvant $B(x) = 0$.
2. Factoriser le numérateur et le dénominateur.
3. Simplifier les facteurs communs (jamais les termes d'une somme) et noter les conditions.
4. Pour une somme ou une différence, réduire au même dénominateur ; pour un quotient, multiplier par l'inverse.

**Exemple.** Simplifier $E = \frac{x^2 - 9}{x^2 - 6x + 9}$ et préciser les valeurs interdites.
Le dénominateur s'écrit $x^2 - 6x + 9 = (x - 3)^2$, qui s'annule pour $x = 3$ : la valeur interdite est $x = 3$. Le numérateur est $x^2 - 9 = (x - 3)(x + 3)$. Pour $x \ne 3$ :
$$E = \frac{(x - 3)(x + 3)}{(x - 3)^2} = \frac{x + 3}{x - 3}.$$
Contrôle pour $x = 0$ : la fraction initiale vaut $\frac{-9}{9} = -1$, et la forme simplifiée vaut $\frac{3}{-3} = -1$. En revanche, l'égalité n'est pas définie pour $x = 3$.`,
      },
      {
        title: "Résoudre une équation par factorisation",
        body: r`1. Transposer tous les termes dans un même membre pour obtenir une équation de la forme $(\ldots) = 0$.
2. Factoriser le membre obtenu : facteur commun, identité remarquable, ou différence de deux carrés.
3. Appliquer la règle du produit nul : $AB = 0 \iff A = 0$ ou $B = 0$.
4. Résoudre chaque équation simple, puis donner l'ensemble des solutions $S$ et vérifier.

**Exemple.** Résoudre $(2x - 1)^2 = (x + 4)^2$.
On transpose : $(2x - 1)^2 - (x + 4)^2 = 0$. On reconnaît $A^2 - B^2$ avec $A = 2x - 1$ et $B = x + 4$ :
$$\big[(2x - 1) - (x + 4)\big]\big[(2x - 1) + (x + 4)\big] = (x - 5)(3x + 3) = 3(x - 5)(x + 1) = 0.$$
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x - 5 = 0$ ou $x + 1 = 0$, donc $x = 5$ ou $x = -1$. Ainsi $S = \{-1\,;\,5\}$. Vérification : pour $x = 5$, $(9)^2 = 81$ et $(9)^2 = 81$ ; pour $x = -1$, $(-3)^2 = 9$ et $(3)^2 = 9$.`,
      },
      {
        title: "Résoudre une inéquation quotient",
        body: r`1. Transposer pour ramener l'inéquation à une comparaison avec $0$ : $Q(x) \ge 0$, $Q(x) > 0$, etc.
2. Réduire au même dénominateur et factoriser complètement le numérateur.
3. Déterminer les valeurs interdites (dénominateur nul) et les valeurs où le numérateur s'annule.
4. Dresser le tableau de signes du quotient, avec une double barre aux valeurs interdites, puis lire l'ensemble des solutions en respectant le sens de l'inégalité.

**Exemple.** Résoudre $\frac{2x - 1}{x + 3} \ge 1$.
La valeur interdite est $x = -3$. On transpose :
$$\frac{2x - 1}{x + 3} - 1 \ge 0 \iff \frac{2x - 1 - (x + 3)}{x + 3} \ge 0 \iff \frac{x - 4}{x + 3} \ge 0.$$
Le numérateur s'annule en $x = 4$, le dénominateur en $x = -3$ (valeur interdite). Le quotient est du signe du produit $(x - 4)(x + 3)$ sur son domaine : il est positif à l'extérieur des racines. On obtient donc
$$S = ]-\infty\,;\,-3[ \cup [4\,;\,+\infty[.$$
Vérification : pour $x = -4$, $\frac{-9}{-1} = 9 \ge 1$ ; pour $x = 5$, $\frac{9}{8} \ge 1$ ; pour $x = 0$, $\frac{-1}{3} < 1$ : $0$ n'est pas solution, ce qui est cohérent avec l'intervalle trouvé.`,
      },
    ],
  },
};
