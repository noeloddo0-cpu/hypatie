import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale (spécialité), chapitre « Suites : limites et raisonnement par récurrence ».
 * Niveau grands lycées (LLG / Henry-IV) : définitions quantifiées, théorèmes avec hypothèses,
 * démonstrations, exemples résolus, contre-exemples, erreurs classiques, approfondissements et formulaire.
 */
export const coursTerminale1a: Record<string, CoursePack> = {
  "tle-suites-limites": {
    objectives: [
      "Démontrer par récurrence une propriété explicite, une inégalité ou une divisibilité, en rédigeant initialisation, hérédité et conclusion",
      "Définir la convergence d'une suite vers une limite finie ou infinie et nier rigoureusement ces définitions quantifiées",
      "Calculer la limite d'une suite en appliquant les règles opératoires et en levant une forme indéterminée",
      "Étudier la limite d'une suite géométrique selon la position de la raison par rapport à $1$ et $-1$, et calculer la somme de ses premiers termes",
      "Utiliser les théorèmes de comparaison et le théorème des gendarmes pour déterminer ou encadrer une limite",
      "Appliquer le théorème de convergence monotone à une suite croissante majorée ou décroissante minorée",
      "Étudier une suite récurrente définie par une relation entre termes ou par une fonction, et justifier sa convergence avant de calculer sa limite",
    ],
    sections: [
      {
        title: "Introduction : pourquoi les suites et les limites sont un cap",
        body: r`En Première, les suites ont été rencontrées comme des listes de nombres, avec deux modèles phares : la suite arithmétique et la suite géométrique. En Terminale, le point de vue change. On ne se contente plus de calculer quelques termes : on veut savoir ce que devient $u_n$ lorsque $n$ devient arbitrairement grand, et l'on veut **prouver** ce comportement au lieu de le conjecturer sur un tableur.

Les limites de suites sont la porte d'entrée de l'analyse. Le même mot de « limite » servira ensuite pour les fonctions, la dérivée, l'intégrale et les séries. Un élève qui confond « la suite semble se stabiliser » et « la suite converge » aura des difficultés dans tout le programme ; un élève qui maîtrise les définitions quantifiées et les théorèmes de comparaison aborde la suite de l'année avec une grande avance.

**Prérequis.** Suite définie par une formule explicite $u_n = f(n)$ ou par récurrence $u_{n+1} = f(u_n)$ ; suites arithmétiques et géométriques de Première ; calcul fractionnaire, puissances, racines carrées, inégalités ; logique de Seconde (quantificateurs $\forall$, $\exists$, négation, implication, contraposée, raisonnement par l'absurde). Le raisonnement par récurrence, entrevu en Première, devient ici un outil de démonstration à part entière.

**Ce que les grands lycées attendent.** Trois exigences reviennent dans tous les DS : (1) toute affirmation sur une limite est justifiée par un théorème ou par la définition, avec ses hypothèses ; (2) avant d'écrire $L = f(L)$ pour une suite récurrente, on a **démontré** que la suite converge ; (3) on ne confond jamais une forme indéterminée avec une absence de limite. Le calcul seul ne suffit pas : la rédaction est un critère d'évaluation à part entière.

**Ce que tu dois savoir faire à la fin du chapitre.** Rédiger une récurrence complète, calculer une limite en levant une indétermination, étudier une suite géométrique et la somme de ses termes, encadrer une suite pour conclure par les gendarmes, utiliser la convergence monotone et résoudre l'équation du point fixe pour une suite récurrente.`,
      },
      {
        title: "1. Suites : vocabulaire, modes de définition et sens de variation",
        body: r`Une **suite réelle** $(u_n)$ est une fonction définie sur une partie de $\mathbb{N}$ de la forme $\{n \in \mathbb{N} \mid n \ge n_0\}$, à valeurs dans $\mathbb{R}$. On note $u_n$ l'image de l'entier $n$, appelé **indice**, et $u_n$ est le **terme d'indice $n$** (ou de rang $n$). L'ensemble des valeurs prises n'est pas une suite : deux suites différentes peuvent avoir le même ensemble de valeurs.

**Modes de définition.**
- **Formule explicite** : $u_n$ est donné directement en fonction de $n$. Exemple : $u_n = \frac{3n-1}{n+2}$ pour $n \in \mathbb{N}$.
- **Relation de récurrence** : on donne un ou plusieurs premiers termes, puis $u_{n+1}$ en fonction de $u_n$. Exemple : $u_0 = 2$ et $u_{n+1} = 5u_n - 1$.
- **Somme** : $S_n = \sum_{k=0}^{n} v_k$, où le terme $S_n$ dépend de tous les termes précédents. Exemple : $S_n = \sum_{k=0}^{n} \left(\frac13\right)^k$.

**Sens de variation.** La suite $(u_n)$ est :
- **croissante** si $\forall n \ge n_0,\ u_{n+1} \ge u_n$ ; **strictement croissante** si $u_{n+1} > u_n$ pour tout $n \ge n_0$ ;
- **décroissante** si $\forall n \ge n_0,\ u_{n+1} \le u_n$ ; **strictement décroissante** si $u_{n+1} < u_n$ pour tout $n \ge n_0$ ;
- **monotone** si elle est croissante ou décroissante ; **constante** si $u_{n+1} = u_n$ pour tout $n \ge n_0$.

Pour étudier la monotonie, on étudie le signe de la **différence** $u_{n+1} - u_n$. Lorsque tous les termes sont strictement positifs à partir d'un rang, on peut aussi comparer le **quotient** $\frac{u_{n+1}}{u_n}$ à $1$ : la suite est croissante si ce quotient est supérieur ou égal à $1$, décroissante s'il est inférieur ou égal à $1$.

**Suites bornées.** La suite $(u_n)$ est **majorée** s'il existe $M \in \mathbb{R}$ tel que $u_n \le M$ pour tout $n \ge n_0$ ; **minorée** s'il existe $m \in \mathbb{R}$ tel que $u_n \ge m$ pour tout $n \ge n_0$ ; **bornée** s'il existe $M \ge 0$ tel que $|u_n| \le M$ pour tout $n \ge n_0$, autrement dit si elle est à la fois majorée et minorée.

> **Attention.** Être bornée et être monotone sont deux propriétés indépendantes. La suite $u_n = (-1)^n$ est bornée (par $1$) mais n'est pas monotone. La suite $u_n = n^2$ est croissante mais non majorée. La suite $u_n = 2 - \frac1n$ est croissante et majorée par $2$ : c'est le type de suite que le théorème de convergence monotone permettra de déclarer convergente sans connaître sa limite.

**Exemple résolu.** Étudions $u_n = \frac{2n+1}{n+2}$ pour $n \in \mathbb{N}$. Pour tout $n \ge 0$,
$$u_{n+1} - u_n = \frac{2n+3}{n+3} - \frac{2n+1}{n+2} = \frac{(2n+3)(n+2) - (2n+1)(n+3)}{(n+3)(n+2)}.$$
Or $(2n+3)(n+2) = 2n^2 + 7n + 6$ et $(2n+1)(n+3) = 2n^2 + 7n + 3$, donc
$$u_{n+1} - u_n = \frac{3}{(n+3)(n+2)} > 0.$$
La suite est strictement croissante. De plus $u_n = \frac{2(n+2) - 3}{n+2} = 2 - \frac{3}{n+2} < 2$ : la suite est majorée par $2$ (et même strictement par $2$). On ne sait pas encore qu'elle converge, mais tous les ingrédients du théorème de convergence monotone sont réunis.`,
      },
      {
        title: "2. Le raisonnement par récurrence",
        body: r`**Principe de récurrence.** Soit $n_0 \in \mathbb{N}$ et $P(n)$ une propriété portant sur les entiers $n \ge n_0$. Si :
1. $P(n_0)$ est vraie (**initialisation**) ;
2. pour tout entier $n \ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie (**hérédité**) ;

alors $P(n)$ est vraie pour tout entier $n \ge n_0$.

L'image des dominos est utile pour comprendre, mais le principe de récurrence est un axiome de l'ensemble $\mathbb{N}$ : il traduit le fait que tout entier $n \ge n_0$ s'obtient à partir de $n_0$ en ajoutant $1$ un nombre fini de fois.

**Rédaction type de l'hérédité.** On écrit : « Soit $n \ge n_0$ un entier fixé tel que $P(n)$ soit vraie. Montrons que $P(n+1)$ est vraie. » L'hypothèse « $P(n)$ est vraie » doit être **utilisée** explicitement ; une hérédité qui n'utilise pas l'hypothèse est presque toujours fausse ou incomplète. Le quantificateur « pour tout $n \ge n_0$ » est essentiel : on ne choisit pas de valeur particulière pour $n$.

**Exemple 1 : l'inégalité de Bernoulli.** Pour tout entier $n \in \mathbb{N}$ et tout réel $x \ge 0$,
$$(1+x)^n \ge 1 + nx.$$
*Initialisation.* Pour $n = 0$ : $(1+x)^0 = 1$ et $1 + 0 \cdot x = 1$, l'égalité est vraie.
*Hérédité.* Soit $n \in \mathbb{N}$ fixé tel que $(1+x)^n \ge 1 + nx$. Comme $1 + x \ge 1 > 0$, en multipliant par $1+x$ on obtient
$$(1+x)^{n+1} \ge (1+nx)(1+x) = 1 + (n+1)x + nx^2 \ge 1 + (n+1)x,$$
car $nx^2 \ge 0$. L'hérédité est établie. Par le principe de récurrence, l'inégalité vaut pour tout $n \in \mathbb{N}$.

**Exemple 2 : une divisibilité.** Montrons que pour tout $n \in \mathbb{N}$, l'entier $3^{2n+1} + 2^{n+2}$ est divisible par $7$. Posons $P(n)$ : « il existe $k \in \mathbb{N}$ tel que $3^{2n+1} + 2^{n+2} = 7k$ ».
*Initialisation.* Pour $n = 0$ : $3^1 + 2^2 = 3 + 4 = 7 = 7 \times 1$, donc $P(0)$ est vraie.
*Hérédité.* Soit $n \in \mathbb{N}$ tel que $3^{2n+1} + 2^{n+2} = 7k$ avec $k \in \mathbb{N}$. Alors
$$3^{2(n+1)+1} + 2^{(n+1)+2} = 9 \cdot 3^{2n+1} + 2 \cdot 2^{n+2} = 9(3^{2n+1} + 2^{n+2}) - 7 \cdot 2^{n+2} = 7(9k - 2^{n+2}).$$
Comme $9k - 2^{n+2}$ est un entier positif (d'après l'égalité précédente), $P(n+1)$ est vraie. Conclusion : pour tout $n \in \mathbb{N}$, $7$ divise $3^{2n+1} + 2^{n+2}$.

**Exemple 3 : formule explicite d'une suite récurrente.** Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Montrons que $u_n = 4 \cdot 2^n - 3$ pour tout $n \in \mathbb{N}$. Pour $n = 0$, $4 \cdot 2^0 - 3 = 1 = u_0$. Si $u_n = 4 \cdot 2^n - 3$ pour un $n \ge 0$ fixé, alors
$$u_{n+1} = 2u_n + 3 = 2(4 \cdot 2^n - 3) + 3 = 4 \cdot 2^{n+1} - 3.$$
La propriété est donc vraie pour tout $n \in \mathbb{N}$.

**Pourquoi les deux étapes sont nécessaires.** Une propriété peut être héréditaire sans être vraie au départ : $P(n)$ : « $n \ge 1$ » est héréditaire (si $n \ge 1$, alors $n+1 \ge 1$) mais $P(0)$ est fausse. Inversement, $P(0)$ peut être vraie sans hérédité : $P(n)$ : « $n \le 3$ » est vraie pour $n = 0$, mais $P(3)$ est vraie et $P(4)$ est fausse. Vérifier $P(0)$, $P(1)$, $P(2)$ ne remplace jamais une hérédité démontrée pour tout $n$.`,
      },
      {
        title: "3. Limite d'une suite : définition, unicité et premiers théorèmes",
        body: r`**Définition (limite finie).** Une suite $(u_n)$ **converge** vers le réel $L$ si :
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - L| < \varepsilon.$$
On note alors $\lim_{n \to +\infty} u_n = L$. Dire que $|u_n - L| < \varepsilon$ équivaut à dire que $u_n \in \, ]L - \varepsilon\,;\,L + \varepsilon[$. Ainsi, tout intervalle ouvert centré en $L$ contient tous les termes de la suite à partir d'un certain rang $N$ ; ce rang $N$ **dépend de $\varepsilon$** : plus $\varepsilon$ est petit, plus $N$ est grand en général. Une suite qui possède une limite finie est dite **convergente** ; une suite qui n'est pas convergente est dite **divergente**.

**Définition (limite infinie).** On écrit $\lim_{n \to +\infty} u_n = +\infty$ si :
$$\forall A \in \mathbb{R},\ \exists N \in \mathbb{N},\ \forall n \ge N,\ u_n > A.$$
On définit de façon analogue $\lim_{n \to +\infty} u_n = -\infty$ : pour tout $A \in \mathbb{R}$, il existe $N$ tel que $u_n < A$ pour tout $n \ge N$. Dans les deux cas la suite est dite **divergente** (de limite infinie), mais la réciproque est fausse : $u_n = (-1)^n$ diverge sans tendre vers $+\infty$ ni vers $-\infty$.

**Théorème (unicité de la limite).** Si une suite converge, sa limite est unique.
**Démonstration.** Supposons que $(u_n)$ converge vers $L$ et vers $L'$, avec $L \ne L'$. Posons $\varepsilon = \frac{|L - L'|}{3} > 0$. Il existe $N_1$ et $N_2$ tels que $|u_n - L| < \varepsilon$ pour $n \ge N_1$ et $|u_n - L'| < \varepsilon$ pour $n \ge N_2$. Pour $n \ge \max(N_1, N_2)$, l'inégalité triangulaire donne
$$|L - L'| \le |L - u_n| + |u_n - L'| < 2\varepsilon = \frac{2|L - L'|}{3},$$
donc $|L - L'| < \frac23 |L - L'|$, ce qui est impossible puisque $|L - L'| > 0$. Donc $L = L'$.

**Théorème (une suite convergente est bornée).** Si $(u_n)$ converge, alors $(u_n)$ est bornée.
**Démonstration.** Soit $L$ la limite de $(u_n)$. Avec $\varepsilon = 1$, il existe $N \in \mathbb{N}$ tel que $|u_n - L| < 1$ pour tout $n \ge N$. Pour ces $n$, $|u_n| \le |u_n - L| + |L| < |L| + 1$. Les termes $u_0, u_1, \ldots, u_{N-1}$ sont en nombre fini, donc majorés en valeur absolue par un réel $M_0$. En posant $M = \max(M_0, |L| + 1)$, on a $|u_n| \le M$ pour tout $n \in \mathbb{N}$.

**Conséquence pratique.** La contraposée est souvent utile : une suite non bornée (par exemple $u_n = n^2$ ou $u_n = (-1)^n \cdot 2^n$) ne peut pas converger. En revanche, une suite bornée n'est pas nécessairement convergente : $u_n = (-1)^n$ est bornée par $1$ et divergente.

**Exemples vérifiés par la définition.**
- $u_n = \frac1n$ tend vers $0$ : soit $\varepsilon > 0$. Par la propriété d'Archimède, il existe $N \in \mathbb{N}$ tel que $N > \frac1\varepsilon$ ; alors pour $n \ge N$, $\left|\frac1n - 0\right| = \frac1n \le \frac1N < \varepsilon$.
- $u_n = \frac{1}{\sqrt n}$ ($n \ge 1$) tend vers $0$ : soit $\varepsilon > 0$, choisissons $N > \frac{1}{\varepsilon^2}$ ; pour $n \ge N$, $\frac{1}{\sqrt n} < \varepsilon$.
- $u_n = n^2$ tend vers $+\infty$ : soit $A \in \mathbb{R}$. Si $A < 0$, tout $N$ convient ; si $A \ge 0$, posons $N = \lfloor \sqrt A \rfloor + 1$, alors pour $n \ge N$, $n > \sqrt A$, donc $n^2 > A$.

> **Remarque.** Modifier un nombre fini de termes d'une suite ne change ni sa nature (convergente ou divergente) ni sa limite éventuelle : dans la définition, seul le comportement « à partir d'un certain rang » intervient. En revanche, cela peut changer sa monotonie ou son caractère borné au voisinage des premiers termes, sans changer son caractère borné global.`,
      },
      {
        title: "4. Opérations sur les limites et formes indéterminées",
        body: r`**Théorème (opérations sur les limites finies, admis).** Si $(u_n)$ converge vers $L$ et $(v_n)$ converge vers $L'$, alors :
- $(u_n + v_n)$ converge vers $L + L'$ ;
- pour tout $\lambda \in \mathbb{R}$, $(\lambda u_n)$ converge vers $\lambda L$ ;
- $(u_n v_n)$ converge vers $LL'$ ;
- si $L' \ne 0$, alors $v_n \ne 0$ à partir d'un certain rang et $\left(\frac{u_n}{v_n}\right)$ converge vers $\frac{L}{L'}$.

**Idée de la preuve pour la somme.** Soit $\varepsilon > 0$. Il existe $N_1$ tel que $|u_n - L| < \frac{\varepsilon}{2}$ pour $n \ge N_1$ et $N_2$ tel que $|v_n - L'| < \frac{\varepsilon}{2}$ pour $n \ge N_2$. Pour $n \ge \max(N_1, N_2)$,
$$|(u_n + v_n) - (L + L')| \le |u_n - L| + |v_n - L'| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Le produit se démontre par la même technique en majorant $|u_n v_n - LL'| \le |u_n||v_n - L'| + |L'||u_n - L|$ et en utilisant le fait qu'une suite convergente est bornée.

**Règles avec l'infini.** Lorsque les limites existent (finies ou infinies), on retient :
- **Somme** : $(\text{fini}) + (\text{fini}) = \text{fini}$ ; $(\text{finie}) + (+\infty) = +\infty$ ; $(\text{finie}) + (-\infty) = -\infty$ ; $(+\infty) + (+\infty) = +\infty$ ; $(-\infty) + (-\infty) = -\infty$.
- **Produit** : si $u_n \to +\infty$ et $v_n \to L$ avec $L > 0$, alors $u_n v_n \to +\infty$ ; si $L < 0$, alors $u_n v_n \to -\infty$ ; $(+\infty) \times (+\infty) = +\infty$ et $(+\infty) \times (-\infty) = -\infty$.
- **Inverse** : si $u_n \to +\infty$ ou $-\infty$, alors $\frac{1}{u_n} \to 0$. Si $u_n \to 0$ et $u_n > 0$ à partir d'un certain rang, alors $\frac{1}{u_n} \to +\infty$ ; si $u_n < 0$ à partir d'un certain rang, alors $\frac{1}{u_n} \to -\infty$.
- **Quotient** : si $(u_n)$ est bornée et $|v_n| \to +\infty$, alors $\frac{u_n}{v_n} \to 0$. Si $u_n \to L > 0$ et $v_n \to 0$ avec $v_n > 0$ à partir d'un certain rang, alors $\frac{u_n}{v_n} \to +\infty$ ; si $v_n < 0$ à partir d'un certain rang, alors $\frac{u_n}{v_n} \to -\infty$.

**Les quatre formes indéterminées.** On dit qu'il y a **forme indéterminée** lorsque les règles précédentes ne permettent pas de conclure directement. Pour les suites, ce sont :
$$+\infty - \infty, \qquad 0 \times \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}.$$
« Indéterminée » ne signifie pas « la limite n'existe pas » : cela signifie seulement que le résultat dépend des suites en présence. Par exemple $\frac{n+1}{n} \to 1$ tandis que $\frac{n^2+1}{n} \to +\infty$ : deux quotients de type $\frac{\infty}{\infty}$ peuvent avoir des comportements différents.

**Stratégies de lever d'indétermination.**
- **Fraction rationnelle en $n$** : factoriser numérateur et dénominateur par le terme de plus haut degré. Exemple : pour $n \ge 1$,
$$\frac{2n^2 - 3n + 1}{n^2 + 4} = \frac{2 - \frac3n + \frac1{n^2}}{1 + \frac4{n^2}} \longrightarrow \frac{2 - 0 + 0}{1 + 0} = 2.$$
- **Différence de racines carrées** : multiplier et diviser par l'expression conjuguée. Exemple :
$$\sqrt{n+1} - \sqrt n = \frac{(n+1) - n}{\sqrt{n+1} + \sqrt n} = \frac{1}{\sqrt{n+1} + \sqrt n} \longrightarrow 0,$$
car $\sqrt{n+1} + \sqrt n \ge 2\sqrt n \to +\infty$.
- **Puissances** : factoriser par la plus grande base. Exemple :
$$\frac{2^n - 3^n}{2^n + 3^n} = \frac{\left(\frac23\right)^n - 1}{\left(\frac23\right)^n + 1} \longrightarrow \frac{0 - 1}{0 + 1} = -1,$$
car $\left(\frac23\right)^n \to 0$.
- **Somme dont le nombre de termes grandit** : exprimer la somme, puis factoriser par le terme dominant. Exemple :
$$\frac{1 + 2 + \cdots + n}{n^2} = \frac{n(n+1)}{2n^2} = \frac12\left(1 + \frac1n\right) \longrightarrow \frac12.$$
- **Astuce de la quantité conjuguée pour $n - \sqrt{n^2+n}$** :
$$n - \sqrt{n^2+n} = \frac{n^2 - (n^2+n)}{n + \sqrt{n^2+n}} = \frac{-n}{n\left(1 + \sqrt{1 + \frac1n}\right)} = \frac{-1}{1 + \sqrt{1 + \frac1n}} \longrightarrow -\frac12.$$

> **Erreur à éviter.** On n'écrit jamais $\lim(u_n + v_n) = \lim u_n + \lim v_n$ lorsque l'une des deux limites n'existe pas ou lorsque leur somme conduit à une forme indéterminée. Les règles opératoires ne s'appliquent qu'après avoir vérifié que les limites utilisées existent et ne donnent pas une forme indéterminée.`,
      },
      {
        title: "5. Suites géométriques : limites et sommes",
        body: r`**Définition.** Une suite $(u_n)$ est **géométrique** de raison $q \in \mathbb{R}$ si $u_{n+1} = q u_n$ pour tout $n \in \mathbb{N}$. Par récurrence, on montre que pour tout $n \in \mathbb{N}$,
$$u_n = u_0 q^n.$$
Initialisation : $u_0 q^0 = u_0$. Hérédité : si $u_n = u_0 q^n$, alors $u_{n+1} = q u_n = q u_0 q^n = u_0 q^{n+1}$.

**Théorème (limite de $q^n$).** Soit $q \in \mathbb{R}$.
- Si $q > 1$, alors $\lim_{n \to +\infty} q^n = +\infty$.
- Si $q = 1$, alors $q^n = 1$ pour tout $n$, donc $\lim_{n \to +\infty} q^n = 1$.
- Si $|q| < 1$, alors $\lim_{n \to +\infty} q^n = 0$.
- Si $q \le -1$, alors $(q^n)$ diverge.

**Démonstrations.**
- *Cas $q > 1$.* Écrivons $q = 1 + a$ avec $a > 0$. L'inégalité de Bernoulli (§2) donne $q^n \ge 1 + na$. Soit $A \in \mathbb{R}$. Si $A < 1$, on choisit $N = 0$ ; si $A \ge 1$, on choisit $N = \left\lfloor \frac{A-1}{a} \right\rfloor + 1$. Pour $n \ge N$, on a $na > A - 1$, donc $q^n \ge 1 + na > A$. Ainsi $q^n \to +\infty$.
- *Cas $|q| < 1$.* Si $q = 0$, $q^n = 0$ pour $n \ge 1$. Sinon $|q| \in \,]0\,;\,1[$, posons $a = \frac{1}{|q|} - 1 > 0$, de sorte que $\frac{1}{|q|} = 1 + a$. Bernoulli donne $(1+a)^n \ge 1 + na$, donc
$$|q^n| = |q|^n \le \frac{1}{1+na} \le \frac{1}{na}.$$
Pour $\varepsilon > 0$, choisissons $N = \left\lfloor \frac{1}{a\varepsilon} \right\rfloor + 1$ ; pour $n \ge N$, $|q^n| \le \frac{1}{na} < \varepsilon$. Donc $q^n \to 0$.
- *Cas $q \le -1$.* Si $q = -1$, la suite vaut alternativement $1$ et $-1$ : si elle convergeait vers $L$, pour $\varepsilon = \frac12$ tous les termes seraient à distance $< \frac12$ de $L$ à partir d'un rang, or deux termes consécutifs valent $1$ et $-1$, distants de $2$, et $2 = |1 - (-1)| \le |1 - L| + |L - (-1)| < 1$, contradiction. Si $q < -1$, alors $|q| > 1$ et $|q|^n \to +\infty$ d'après le premier cas ; ainsi $|q^n| \to +\infty$, la suite n'est pas bornée et ne peut donc pas converger.

**Limite de $u_n = u_0 q^n$.** Si $u_0 = 0$, la suite est constamment nulle. Si $u_0 \ne 0$ :
- $|q| < 1$ : $u_n \to 0$ ;
- $q = 1$ : $u_n = u_0$ pour tout $n$ ;
- $q > 1$ : $u_n \to +\infty$ si $u_0 > 0$ et $u_n \to -\infty$ si $u_0 < 0$ ;
- $q \le -1$ : la suite diverge (elle change de signe ou tend en valeur absolue vers $+\infty$).

**Somme des termes.** Pour $n \in \mathbb{N}$, posons $S_n = \sum_{k=0}^{n} u_k = u_0 + u_1 + \cdots + u_n$. Si $q \ne 1$, alors
$$S_n = u_0 \frac{1 - q^{n+1}}{1 - q}.$$
Si $q = 1$, alors $S_n = (n+1)u_0$.

**Démonstration par récurrence.** Pour $n = 0$, $S_0 = u_0$ et $u_0 \frac{1-q}{1-q} = u_0$. Si la formule est vraie au rang $n$, alors
$$S_{n+1} = S_n + u_{n+1} = u_0 \frac{1 - q^{n+1}}{1 - q} + u_0 q^{n+1} = u_0 \frac{1 - q^{n+1} + q^{n+1}(1-q)}{1-q} = u_0 \frac{1 - q^{n+2}}{1-q}.$$
La formule est donc vraie pour tout $n \in \mathbb{N}$.

**Limite de la somme.** Si $|q| < 1$, alors $q^{n+1} \to 0$, donc, par opérations sur les limites,
$$\lim_{n \to +\infty} S_n = \frac{u_0}{1-q}.$$
Si $q = 1$ et $u_0 \ne 0$, alors $S_n = (n+1)u_0$ diverge (vers $+\infty$ ou $-\infty$ selon le signe de $u_0$). Si $q > 1$ et $u_0 \ne 0$, alors $S_n = u_0 \frac{q^{n+1}-1}{q-1}$ diverge vers $+\infty$ si $u_0 > 0$ et vers $-\infty$ si $u_0 < 0$.

**Exemples.**
- $u_n = \left(\frac56\right)^n$ : comme $\left|\frac56\right| < 1$, $u_n \to 0$.
- $u_n = 2 \cdot 3^n$ : $3 > 1$ et $2 > 0$, donc $u_n \to +\infty$.
- $u_n = \left(-\frac12\right)^n$ : la raison vérifie $\left|-\frac12\right| < 1$, donc $u_n \to 0$ bien que les termes changent de signe.
- $\displaystyle\sum_{k=0}^{n} \left(\frac13\right)^k = \frac{1 - \left(\frac13\right)^{n+1}}{1 - \frac13} = \frac32\left(1 - \left(\frac13\right)^{n+1}\right) \longrightarrow \frac32$.

> **Piège de formule.** Dans $S_n = u_0 \frac{1-q^{n+1}}{1-q}$, l'exposant est $n+1$ car la somme comporte $n+1$ termes (de $k=0$ à $k=n$). Écrire $1-q^n$ oublie le terme $u_n$. De plus, la formule n'est valable que pour $q \ne 1$ ; pour $q = 1$, on additionne $n+1$ fois $u_0$.`,
      },
      {
        title: "6. Théorèmes de comparaison et théorème des gendarmes",
        body: r`**Théorème de comparaison.** Soit $(u_n)$ et $(v_n)$ deux suites telles qu'il existe $n_0 \in \mathbb{N}$ vérifiant $u_n \le v_n$ pour tout $n \ge n_0$.
- Si $\lim u_n = +\infty$, alors $\lim v_n = +\infty$.
- Si $\lim v_n = -\infty$, alors $\lim u_n = -\infty$.

**Démonstration du premier point.** Soit $A \in \mathbb{R}$. Comme $u_n \to +\infty$, il existe $N_1$ tel que $u_n > A$ pour tout $n \ge N_1$. Pour tout $n \ge \max(n_0, N_1)$, on a $v_n \ge u_n > A$. Donc $v_n \to +\infty$. Le second point se démontre de la même façon.

**Théorème des gendarmes.** Soit $(a_n)$, $(u_n)$ et $(b_n)$ trois suites. Si :
- il existe $n_0 \in \mathbb{N}$ tel que $a_n \le u_n \le b_n$ pour tout $n \ge n_0$ ;
- $(a_n)$ et $(b_n)$ convergent vers le **même** réel $L$ ;

alors $(u_n)$ converge vers $L$.

**Démonstration.** Soit $\varepsilon > 0$. Il existe $N_1$ tel que $|a_n - L| < \varepsilon$ pour $n \ge N_1$, et $N_2$ tel que $|b_n - L| < \varepsilon$ pour $n \ge N_2$. Pour $n \ge \max(n_0, N_1, N_2)$,
$$L - \varepsilon < a_n \le u_n \le b_n < L + \varepsilon,$$
donc $|u_n - L| < \varepsilon$. Par définition, $u_n \to L$.

**Corollaire (encadrement par la valeur absolue).** Si, à partir d'un rang $n_0$, $|u_n - L| \le v_n$ où $(v_n)$ est une suite positive telle que $v_n \to 0$, alors $u_n \to L$. En effet, $L - v_n \le u_n \le L + v_n$, et les deux bornes tendent vers $L$ ; on conclut par les gendarmes.

**Exemples.**
- $u_n = \frac{(-1)^n}{n^2}$ : pour $n \ge 1$, $|u_n| = \frac{1}{n^2} \le \frac1n$ et $\frac1n \to 0$, donc $u_n \to 0$ par le corollaire.
- $u_n = \frac{2n + (-1)^n}{n+1}$ : pour $n \ge 0$, $2n - 1 \le 2n + (-1)^n \le 2n + 1$. En divisant par $n+1 > 0$ :
$$\frac{2n-1}{n+1} \le u_n \le \frac{2n+1}{n+1}.$$
Or $\frac{2n-1}{n+1} = 2 - \frac{3}{n+1} \to 2$ et $\frac{2n+1}{n+1} = 2 - \frac{1}{n+1} \to 2$. Les gendarmes donnent $u_n \to 2$.
- **Divergence par comparaison.** $u_n = n + (-1)^n$ vérifie $u_n \ge n - 1$ pour tout $n \ge 0$, et $n - 1 \to +\infty$, donc $u_n \to +\infty$. Ici les bornes $n-1$ et $n+1$ tendent toutes deux vers $+\infty$ : on n'utilise pas les gendarmes (qui exigent une limite finie commune) mais le théorème de comparaison.

> **Hypothèse à vérifier.** Les inégalités doivent valoir **pour tout $n$ à partir d'un certain rang**, et les deux bornes des gendarmes doivent avoir la même limite finie. Si $a_n \to 0$ et $b_n \to 1$, on ne peut pas conclure que $u_n$ converge. De même, si $u_n \le v_n$ et $v_n \to L$, on ne peut rien déduire pour $u_n$ sans minoration.`,
      },
      {
        title: "7. Convergence monotone et suites bornées",
        body: r`**Théorème (convergence monotone, admis).**
- Toute suite **croissante** et **majorée** est convergente.
- Toute suite **décroissante** et **minorée** est convergente.

Ce théorème est le plus puissant du chapitre : il permet de **prouver l'existence** d'une limite sans calculer celle-ci et sans connaître de formule explicite pour $u_n$. Sa démonstration sort du programme strict : elle repose sur la propriété de la borne supérieure de $\mathbb{R}$ (voir l'approfondissement). On admet aussi les variantes suivantes, qui en découlent :
- une suite croissante et non majorée tend vers $+\infty$ ;
- une suite décroissante et non minorée tend vers $-\infty$.

**Théorème (passage à la limite dans les inégalités).** Si, à partir d'un rang $n_0$, $u_n \le v_n$, et si $(u_n)$ converge vers $L$ et $(v_n)$ converge vers $L'$, alors $L \le L'$.

**Démonstration.** Raisonnons par l'absurde en supposant $L > L'$. Posons $\varepsilon = \frac{L-L'}{2} > 0$. Pour $n$ assez grand, $|u_n - L| < \varepsilon$ et $|v_n - L'| < \varepsilon$, d'où
$$u_n > L - \varepsilon = \frac{L+L'}{2} \qquad \text{et} \qquad v_n < L' + \varepsilon = \frac{L+L'}{2}.$$
Ainsi $u_n > v_n$ pour $n$ assez grand, ce qui contredit $u_n \le v_n$ à partir de $n_0$. Donc $L \le L'$.

**Conséquence importante : la limite d'une suite monotone borde la suite.** Si $(u_n)$ est croissante et converge vers $L$, alors $u_n \le L$ pour tout $n$. En effet, pour tout entier $p$ fixé et tout $n \ge p$, on a $u_p \le u_n$ ; en faisant tendre $n$ vers $+\infty$, le théorème précédent donne $u_p \le L$. De même, si $(u_n)$ est décroissante et converge vers $L$, alors $u_n \ge L$ pour tout $n$.

**Exemple 1 : suite récurrente affine.** Soit $u_0 = 0$ et $u_{n+1} = \frac{u_n + 3}{4}$.
1. *Stabilité et bornes.* Montrons par récurrence que $0 \le u_n \le 1$ pour tout $n$. C'est vrai pour $n = 0$ car $u_0 = 0$. Si $0 \le u_n \le 1$, alors $3 \le u_n + 3 \le 4$, donc $\frac34 \le u_{n+1} \le 1$, en particulier $0 \le u_{n+1} \le 1$.
2. *Monotonie.* $u_{n+1} - u_n = \frac{u_n + 3}{4} - u_n = \frac{3(1-u_n)}{4} \ge 0$ car $u_n \le 1$. La suite est croissante.
3. *Convergence.* Croissante et majorée par $1$, elle converge d'après le théorème de convergence monotone. Notons $L = \lim u_n$.
4. *Valeur de la limite.* En faisant tendre $n$ vers $+\infty$ dans $u_{n+1} = \frac{u_n + 3}{4}$, on obtient $L = \frac{L+3}{4}$, donc $4L = L + 3$ et $L = 1$.

**Exemple 2 : la méthode de Héron pour $\sqrt2$.** Soit $u_0 = 2$ et $u_{n+1} = \frac12\left(u_n + \frac{2}{u_n}\right)$.
- Montrons que $u_n \ge \sqrt2$ pour tout $n$. Pour $n = 0$, $2 \ge \sqrt2$. Si $u_n \ge \sqrt2$, alors $u_n > 0$ et
$$u_{n+1} - \sqrt2 = \frac{u_n^2 + 2 - 2\sqrt2\, u_n}{2u_n} = \frac{(u_n - \sqrt2)^2}{2u_n} \ge 0.$$
- La suite est décroissante : $u_{n+1} - u_n = \frac{2 - u_n^2}{2u_n} \le 0$ car $u_n^2 \ge 2$.
- Décroissante et minorée par $\sqrt2$, elle converge vers un réel $L \ge \sqrt2 > 0$. En passant à la limite dans la relation de récurrence : $L = \frac12\left(L + \frac{2}{L}\right)$, donc $2L = L + \frac2L$, $L^2 = 2$, et comme $L > 0$, $L = \sqrt2$.

> **Rédaction attendue.** Pour appliquer la convergence monotone, on écrit explicitement : « La suite est croissante » (avec la justification du signe de $u_{n+1} - u_n$) **et** « elle est majorée par $M$ » (avec la justification). Il faut les deux hypothèses. La monotonie seule ne suffit pas : la suite $u_n = n$ est croissante mais divergente.`,
      },
      {
        title: "8. Suites récurrentes : étude et point fixe",
        body: r`Une suite **récurrente** est définie par la donnée de $u_0$ (ou des premiers termes) et d'une relation $u_{n+1} = f(u_n)$, où $f$ est une fonction définie sur un intervalle $I$ contenant tous les termes de la suite.

**Propriété (limite et point fixe).** Soit $I$ un intervalle fermé. Si $(u_n)$ converge vers $L$, si $u_n \in I$ pour tout $n$ et si $f$ est continue en $L$, alors $L \in I$ et
$$L = f(L).$$
**Démonstration.** On a $u_{n+1} \to L$ et, par continuité de $f$ en $L$, $f(u_n) \to f(L)$. Or $u_{n+1} = f(u_n)$ pour tout $n$, donc les deux suites $(u_{n+1})$ et $(f(u_n))$ sont égales et ont la même limite. Par unicité de la limite, $L = f(L)$.

**Attention : la réciproque est fausse.** L'équation $L = f(L)$ ne prouve pas que la suite converge ; elle ne permet de calculer la limite **qu'après** avoir démontré la convergence.
- $f(x) = 2x$, $u_0 = 1$ : le point fixe est $0$, mais $u_n = 2^n \to +\infty$.
- $f(x) = 1 - x$, $u_0 = 0$ : le point fixe est $\frac12$, mais $u_n$ vaut alternativement $0$ et $1$ et diverge.

**Méthode d'étude d'une suite $u_{n+1} = f(u_n)$.**
1. **Domaine stable** : déterminer un intervalle $I$ tel que $f(I) \subset I$, puis montrer par récurrence que $u_n \in I$ pour tout $n$. Cela garantit que tous les termes sont définis.
2. **Monotonie** : étudier le signe de $u_{n+1} - u_n = f(u_n) - u_n$. Pour une fonction simple, on peut déterminer le signe de $f(x) - x$ sur $I$ et l'appliquer à $x = u_n$.
3. **Convergence** : si la suite est croissante et majorée (ou décroissante et minorée), le théorème de convergence monotone donne l'existence de $L$.
4. **Point fixe** : résoudre $L = f(L)$ sur $I$. Si $f(x) - x$ ne s'annule qu'en un seul point de $I$, c'est la limite. Sinon, on sélectionne la racine compatible avec l'encadrement des termes.

**Exemple résolu.** Soit $u_0 = 0$ et $u_{n+1} = \frac{1}{2 - u_n}$.
- *Définition.* Pour $u_n \in [0\,;\,1]$, on a $2 - u_n \in [1\,;\,2]$, donc $u_{n+1} \in \left[\frac12\,;\,1\right] \subset [0\,;\,1]$. Par récurrence, $u_n \in [0\,;\,1]$ pour tout $n$ et la suite est bien définie.
- *Formule explicite.* Montrons par récurrence que $u_n = \frac{n}{n+1}$ pour tout $n \in \mathbb{N}$. Pour $n = 0$ : $\frac01 = 0 = u_0$. Si $u_n = \frac{n}{n+1}$, alors
$$u_{n+1} = \frac{1}{2 - \frac{n}{n+1}} = \frac{1}{\frac{2n+2-n}{n+1}} = \frac{n+1}{n+2} = \frac{(n+1)}{(n+1)+1}.$$
- *Limite.* $u_n = \frac{n}{n+1} = 1 - \frac{1}{n+1} \to 1$. On vérifie que $1$ est bien un point fixe : $1 = \frac{1}{2-1}$. C'est cohérent avec l'équation $L = \frac{1}{2-L}$, qui donne $L(2-L) = 1$, c'est-à-dire $(L-1)^2 = 0$, donc l'unique point fixe réel est $L = 1$.

**Cas des suites arithmético-géométriques.** Pour $u_{n+1} = a u_n + b$ avec $a \ne 1$, le point fixe est $\alpha = \frac{b}{1-a}$. La suite auxiliaire $v_n = u_n - \alpha$ est géométrique de raison $a$ :
$$v_{n+1} = u_{n+1} - \alpha = a u_n + b - a\alpha - b + \alpha = a(u_n - \alpha) = a v_n.$$
Donc $u_n = \alpha + (u_0 - \alpha)a^n$. Cette formule explicite permet d'appliquer directement le théorème sur les suites géométriques (voir la méthode 6).

> **À retenir.** Tant que la convergence n'est pas prouvée, écrire « $L = f(L)$ » n'a aucun sens : on ne sait pas que $L$ existe. L'ordre logique est toujours : stabilité, monotonie, convergence, puis point fixe.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre « convergente » et « bornée ».** Toute suite convergente est bornée, mais la réciproque est fausse : $u_n = (-1)^n$ est bornée et divergente.
- **Croire que toute suite divergente tend vers $\pm\infty$.** $u_n = (-1)^n$ diverge sans limite infinie ; de même une suite peut osciller entre deux valeurs.
- **Croire que $q^n \to 0$ dès que $q < 1$.** C'est faux pour $q \le -1$ : $(-2)^n$ n'a pas de limite finie. La bonne condition est $|q| < 1$.
- **Oublier la valeur absolue dans la définition.** « $u_n$ est proche de $L$ » s'écrit $|u_n - L| < \varepsilon$, et non $u_n - L < \varepsilon$ : une suite qui tend vers $-\infty$ vérifie $u_n - L < \varepsilon$ sans être proche de $L$.
- **Oublier que $N$ dépend de $\varepsilon$.** Dire « à partir d'un certain rang » signifie « pour tout $\varepsilon > 0$, il existe un rang $N$ (dépendant de $\varepsilon$) tel que… ». Il n'y a pas de rang universel qui vaudrait pour tous les $\varepsilon$.
- **Appliquer les règles opératoires sans vérifier les hypothèses.** On ne peut écrire $\lim(u_n + v_n) = \lim u_n + \lim v_n$ si l'une des limites n'existe pas ou si la somme est de type $+\infty - \infty$. De même, écrire $\frac{\infty}{\infty} = 1$ ou $0 \times \infty = 0$ n'a aucun sens : ce sont des formes indéterminées.
- **Oublier une hypothèse dans une récurrence.** Sans initialisation, une propriété héréditaire peut être fausse ; sans hérédité, des vérifications sur les premiers termes ne prouvent rien. Dans l'hérédité, il faut écrire « soit $n \ge n_0$ tel que $P(n)$ soit vraie » et utiliser réellement $P(n)$.
- **Calculer $L = f(L)$ avant d'avoir prouvé la convergence.** Pour $u_{n+1} = f(u_n)$, l'équation $L = f(L)$ ne donne une limite que si la convergence a été établie au préalable. De plus, il faut choisir la racine compatible avec l'intervalle où vivent les termes.
- **Appliquer la convergence monotone sans les deux hypothèses.** $u_n = n$ est croissante mais non majorée : elle diverge. $u_n = (-1)^n$ est bornée mais non monotone : elle diverge aussi.
- **Passer à la limite dans une inégalité stricte.** Si $u_n < 2$ pour tout $n$ et si $u_n \to L$, on obtient seulement $L \le 2$, pas $L < 2$ : par exemple $u_n = 2 - \frac1n$ converge vers $2$.
- **Se tromper dans la somme géométrique.** $S_n = u_0 + \cdots + u_n$ comporte $n+1$ termes, d'où l'exposant $n+1$ dans $S_n = u_0\frac{1-q^{n+1}}{1-q}$ pour $q \ne 1$. Le cas $q = 1$ est à traiter séparément.
- **Mal utiliser les gendarmes.** Les deux bornes doivent avoir la même limite finie, et les inégalités doivent valoir pour tout $n \ge n_0$. Avec $0 \le u_n \le 1$ et $a_n \to 0$, $b_n \to 1$, on ne peut pas conclure.
- **Confondre suite $(u_n)$ et fonction $f(x)$.** Si $u_n = f(n)$ et si $\lim_{x\to+\infty} f(x) = L$, alors $u_n \to L$. Mais la réciproque est fausse : $u_n = \sin(\pi n) = 0$ converge vers $0$ alors que $f(x) = \sin(\pi x)$ n'a pas de limite en $+\infty$.

> **Réflexe de relecture.** Pour chaque limite affirmée, demander : « Quelle règle ou quel théorème me permet de l'écrire ? Ses hypothèses sont-elles vérifiées ? » Pour chaque récurrence : « Où est l'initialisation ? Où l'hypothèse est-elle utilisée ? » Pour chaque $L = f(L)$ : « Ai-je prouvé que la suite converge ? ».`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent le programme strict de Terminale, mais ils sont accessibles avec les outils du chapitre et reviennent régulièrement dans les DS des grands lycées, aux concours et aux oraux. Ils sont signalés comme hors programme strict et tous les résultats énoncés sont démontrés ou clairement admis.

**A. Nier une définition de limite (jeu de quantificateurs).** La convergence de $(u_n)$ vers $L$ s'écrit :
$$\lim_{n\to+\infty} u_n = L \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - L| < \varepsilon.$$
Sa négation s'obtient en échangeant $\forall$ et $\exists$ et en niant la dernière inégalité :
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ |u_n - L| \ge \varepsilon.$$
Autrement dit, il existe une tolérance $\varepsilon$ telle que, quel que soit le rang $N$, on trouve encore un terme plus loin que $N$ qui s'écarte de $L$ d'au moins $\varepsilon$ : la suite ne reste pas définitivement dans $]L-\varepsilon\,;\,L+\varepsilon[$. De même,
$$\lim_{n\to+\infty} u_n = +\infty \iff \forall A \in \mathbb{R},\ \exists N \in \mathbb{N},\ \forall n \ge N,\ u_n > A,$$
et sa négation est $\exists A \in \mathbb{R},\ \forall N \in \mathbb{N},\ \exists n \ge N,\ u_n \le A$. Savoir nier ces formules est un exercice classique d'oral.

**B. Complétude de $\mathbb{R}$ et théorème de convergence monotone.** Le théorème de convergence monotone repose sur la propriété suivante, admise dans le programme et fondamentale en analyse :

> **Théorème de la borne supérieure.** Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure, c'est-à-dire un plus petit majorant.

*Déduction du théorème de convergence monotone.* Soit $(u_n)$ croissante et majorée par $M$. L'ensemble $E = \{u_n \mid n \in \mathbb{N}\}$ est non vide et majoré ; notons $L = \sup E$. Alors $L$ est un majorant de $E$, donc $u_n \le L$ pour tout $n$. Soit $\varepsilon > 0$. Comme $L - \varepsilon < L$, le réel $L - \varepsilon$ n'est pas un majorant de $E$ : il existe donc $N \in \mathbb{N}$ tel que $u_N > L - \varepsilon$. Pour tout $n \ge N$, la croissance donne $u_n \ge u_N > L - \varepsilon$, et comme $u_n \le L$, on a $|u_n - L| < \varepsilon$. Donc $u_n \to L$.

Cette propriété est propre à $\mathbb{R}$ : dans $\mathbb{Q}$, la suite des approximations décimales par défaut de $\sqrt2$, définie par $u_n = \frac{\lfloor 10^n \sqrt2 \rfloor}{10^n}$, est croissante et majorée par $2$, mais elle n'a pas de limite dans $\mathbb{Q}$ : sa limite réelle $L$ vérifierait $L^2 = 2$ et $L \ge 0$, donc $L = \sqrt2 \notin \mathbb{Q}$. On dit que $\mathbb{Q}$ n'est pas complet, tandis que $\mathbb{R}$ l'est.

**C. Suites adjacentes (hors programme strict).** Deux suites $(u_n)$ et $(v_n)$ sont **adjacentes** si :
- $(u_n)$ est croissante et $(v_n)$ est décroissante ;
- $v_n - u_n \to 0$.

**Théorème.** Si $(u_n)$ et $(v_n)$ sont adjacentes, alors elles convergent vers une même limite $L$, et pour tout $n$, $u_n \le L \le v_n$. De plus, $L$ est l'unique réel tel que $u_n \le L \le v_n$ pour tout $n$.

**Démonstration.** Montrons d'abord que $u_n \le v_n$ pour tout $n$ à partir du rang initial $n_0$. Si on avait $u_n > v_n$ pour un certain $n \ge n_0$, alors pour tout $p \ge n$, la croissance de $(u_n)$ et la décroissance de $(v_n)$ donneraient
$$v_p - u_p \le v_n - u_n < 0,$$
ce qui interdirait à $v_p - u_p$ de tendre vers $0$. Ainsi $u_n \le v_n$ pour tout $n \ge n_0$. Alors $(u_n)$ est croissante et majorée par $v_{n_0}$, donc elle converge vers un réel $L$. De même, $(v_n)$ est décroissante et minorée par $u_{n_0}$, donc converge vers un réel $L'$. Enfin
$$L' - L = \lim_{n\to+\infty} (v_n - u_n) = 0,$$
donc $L = L'$. Enfin, pour $p \ge n$, $u_n \le u_p \le v_p \le v_n$ ; en faisant tendre $p$ vers $+\infty$, on obtient $u_n \le L \le v_n$ pour tout $n$.

*Exemple classique.* Posons $u_n = \sum_{k=1}^{n} \frac{1}{k^2}$ et $v_n = u_n + \frac1n$ pour $n \ge 1$. La suite $(u_n)$ est croissante. Pour $(v_n)$,
$$v_{n+1} - v_n = \frac{1}{(n+1)^2} + \frac{1}{n+1} - \frac1n = \frac{1}{(n+1)^2} - \frac{1}{n(n+1)} = \frac{n - (n+1)}{n(n+1)^2} = -\frac{1}{n(n+1)^2} < 0,$$
donc $(v_n)$ est décroissante, et $v_n - u_n = \frac1n \to 0$. Les suites sont adjacentes : elles convergent vers une même limite $L$ vérifiant $u_n \le L \le v_n$ pour tout $n \ge 1$. On peut montrer plus tard que $L = \frac{\pi^2}{6}$, mais l'encadrement par des suites adjacentes suffit déjà à prouver l'existence de $L$ et à en donner des valeurs approchées arbitrairement précises.

**D. Suites récurrentes et point fixe contractant (hors programme strict).** On admet ici le **critère de Cauchy** : une suite réelle $(u_n)$ telle que, pour tout $\varepsilon > 0$, il existe $N$ vérifiant $|u_p - u_q| < \varepsilon$ pour tous $p, q \ge N$, est convergente. C'est une autre formulation de la complétude de $\mathbb{R}$.

**Théorème du point fixe contractant.** Soit $I$ un intervalle fermé de $\mathbb{R}$ et $f : I \to I$ une fonction telle qu'il existe $k \in [0\,;\,1[$ vérifiant
$$\forall x, y \in I,\quad |f(x) - f(y)| \le k|x - y|.$$
Alors toute suite définie par $u_0 \in I$ et $u_{n+1} = f(u_n)$ converge vers l'unique point fixe de $f$ dans $I$, et l'on a
$$|u_n - L| \le \frac{k^n}{1-k}|u_1 - u_0|.$$

**Démonstration.** Comme $f(I) \subset I$, tous les termes restent dans $I$. Pour tout $n \ge 1$,
$$|u_{n+1} - u_n| = |f(u_n) - f(u_{n-1})| \le k|u_n - u_{n-1}| \le \cdots \le k^n |u_1 - u_0|.$$
Pour $p > n$, l'inégalité triangulaire donne
$$|u_p - u_n| \le \sum_{j=n}^{p-1} |u_{j+1} - u_j| \le |u_1 - u_0| \sum_{j=n}^{p-1} k^j \le |u_1 - u_0| \frac{k^n}{1-k}.$$
Comme $0 \le k < 1$, $k^n \to 0$ : le membre de droite tend vers $0$ indépendamment de $p > n$, donc la suite vérifie le critère de Cauchy et converge vers un réel $L$. L'intervalle $I$ étant fermé et $u_n \in I$, on a $L \in I$. La fonction $f$ est continue sur $I$ (car $|f(x) - f(L)| \le k|x - L|$), donc en passant à la limite dans $u_{n+1} = f(u_n)$ on obtient $L = f(L)$. Si $a$ et $b$ étaient deux points fixes distincts, on aurait $|a - b| = |f(a) - f(b)| \le k|a - b| < |a - b|$, contradiction : le point fixe est unique. Enfin, en faisant tendre $p$ vers $+\infty$ dans l'inégalité ci-dessus, on obtient l'estimation d'erreur $|L - u_n| \le \frac{k^n}{1-k}|u_1 - u_0|$.

*Exemple.* $f(x) = \frac{x+3}{4}$ sur $I = [0\,;\,1]$ est contractante de constante $k = \frac14$ et $f(I) = \left[\frac34\,;\,1\right] \subset I$. Pour $u_0 = 0$, le point fixe est $L = 1$ et $|u_1 - u_0| = \frac34$, donc $|u_n - 1| \le \left(\frac14\right)^n = 4^{-n}$. On vérifie que $u_n - 1 = \frac{u_{n-1} - 1}{4} = \cdots = 4^{-n}(u_0 - 1) = -4^{-n}$, l'erreur exacte a valeur absolue $4^{-n}$.

**E. Vitesse de convergence.** Deux suites peuvent tendre vers la même limite avec des efficacités très différentes : pour un calcul numérique, la **vitesse** compte autant que l'existence de la limite.

- **Convergence géométrique (ou linéaire).** On dit que $u_n \to L$ géométriquement s'il existe $C > 0$ et $k \in \,]0\,;\,1[$ tels que $|u_n - L| \le C k^n$ pour tout $n$. Le nombre de décimales exactes augmente proportionnellement à $n$.
- **Convergence lente.** Une suite comme $u_n = \frac1n$ tend vers $0$, mais pour obtenir $|u_n| \le 10^{-3}$ il faut $n \ge 1000$, et pour $10^{-6}$ il faut $n \ge 10^6$. Chaque décimale supplémentaire coûte un facteur $10$ sur le nombre d'itérations.
- **Convergence quadratique.** Pour la suite de Héron $u_0 = 2$, $u_{n+1} = \frac12\left(u_n + \frac{2}{u_n}\right)$ de limite $\sqrt2$, posons $e_n = u_n - \sqrt2 \ge 0$. On a vu que
$$e_{n+1} = \frac{e_n^2}{2u_n} \le \frac{e_n^2}{2\sqrt2}.$$
Si $e_n \le 10^{-2}$, alors $e_{n+1} \le \frac{10^{-4}}{2\sqrt2} < 4 \cdot 10^{-5}$ : le nombre de décimales exactes double approximativement à chaque itération.

*Illustration géométrique.* Pour $u_0 = 0$ et $u_{n+1} = \frac{u_n+3}{4}$, la limite est $L = 1$ et $u_n - 1 = -4^{-n}$, donc $|u_n - 1| = 4^{-n} \le 10^{-6}$ dès que $n \ge 10$, car $4^9 = 262\,144 < 10^6 < 1\,048\,576 = 4^{10}$.

**F. Théorème de Cesàro (ouverture, hors programme strict).** Soit $(u_n)_{n \ge 1}$ une suite convergente de limite $L$. Alors la suite de ses **moyennes de Cesàro**
$$v_n = \frac{u_1 + u_2 + \cdots + u_n}{n}$$
converge aussi vers $L$.

**Démonstration.** Soit $\varepsilon > 0$. Comme $u_k \to L$, il existe $N_1 \ge 1$ tel que $|u_k - L| < \frac{\varepsilon}{2}$ pour tout $k \ge N_1$. Posons $C = \sum_{k=1}^{N_1-1} |u_k - L|$ (avec $C = 0$ si $N_1 = 1$). Pour $n \ge N_1$,
$$|v_n - L| = \left|\frac1n \sum_{k=1}^{n} (u_k - L)\right| \le \frac1n \sum_{k=1}^{N_1-1} |u_k - L| + \frac1n \sum_{k=N_1}^{n} |u_k - L| \le \frac{C}{n} + \frac{n - N_1 + 1}{n} \cdot \frac{\varepsilon}{2} \le \frac{C}{n} + \frac{\varepsilon}{2}.$$
Choisissons $N \ge N_1$ tel que $\frac{C}{N} \le \frac{\varepsilon}{2}$. Pour tout $n \ge N$, on a $|v_n - L| \le \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. Donc $v_n \to L$.

**La réciproque est fausse.** La suite $u_n = (-1)^n$ ($n \ge 1$) diverge, mais $u_1 + \cdots + u_n$ vaut $0$ si $n$ est pair et $-1$ si $n$ est impair ; ainsi $v_n \to 0$. Les moyennes de Cesàro lissent les oscillations et peuvent converger alors que la suite ne converge pas. On retiendra surtout le sens utile : **si $u_n \to L$, alors ses moyennes convergent vers $L$**. Le résultat s'étend aux limites infinies : si $u_n \to +\infty$, alors $v_n \to +\infty$. En effet, pour $A > 0$ fixé, choisissons $N$ tel que $u_k \ge 2A$ pour $k \ge N$ ; pour $n > N$, la somme des $N-1$ premiers termes est fixe et
$$v_n \ge \frac{S_{N-1} + (n-N+1)\cdot 2A}{n} \longrightarrow 2A > A,$$
donc $v_n \ge A$ pour $n$ assez grand.

**G. Limites de référence et croissances comparées des suites.** Pour $k \in \mathbb{N}^*$,
$$\lim_{n\to+\infty} \frac{1}{n^k} = 0, \qquad \lim_{n\to+\infty} n^k = +\infty, \qquad \lim_{n\to+\infty} \sqrt n = +\infty, \qquad \lim_{n\to+\infty} \frac{1}{\sqrt n} = 0.$$
Ces limites s'obtiennent par opérations sur les limites à partir de $\frac1n \to 0$.

**Théorème (croissances comparées, hors programme strict).** Soit $q \in \mathbb{R}$ et $k \in \mathbb{N}^*$.
- Si $q > 1$, alors $\displaystyle\lim_{n\to+\infty} \frac{q^n}{n^k} = +\infty$ et $\displaystyle\lim_{n\to+\infty} \frac{n^k}{q^n} = 0$.
- Si $|q| < 1$, alors $\displaystyle\lim_{n\to+\infty} n^k q^n = 0$.

Ainsi, pour $q > 1$, la suite géométrique $(q^n)$ l'emporte sur toute puissance de $n$ ; pour $|q| < 1$, elle tend vers $0$ plus vite que $\frac{1}{n^k}$.

**Démonstration du premier point.** Écrivons $q = 1 + a$ avec $a > 0$. La formule du binôme de Newton donne, pour $n \ge k+1$,
$$q^n = \sum_{j=0}^{n} \binom{n}{j} a^j \ge \binom{n}{k+1} a^{k+1} = \frac{n(n-1)\cdots(n-k)}{(k+1)!}\, a^{k+1}.$$
Tous les termes de la somme sont positifs : le seul terme d'indice $k+1$ suffit à minorer $q^n$. On en déduit, pour $n \ge k+1$,
$$0 \le \frac{n^k}{q^n} \le \frac{(k+1)!}{a^{k+1}} \cdot \frac{n^k}{n(n-1)\cdots(n-k)} = \frac{(k+1)!}{a^{k+1}\, n \left(1 - \frac1n\right)\left(1 - \frac2n\right)\cdots\left(1 - \frac kn\right)}.$$
Le dénominateur tend vers $+\infty$ : le produit des $k$ facteurs entre parenthèses tend vers $1$ et il est multiplié par $n$. Le membre de droite tend donc vers $0$, et par les gendarmes $\frac{n^k}{q^n} \to 0$. Comme $\frac{n^k}{q^n} > 0$, son inverse vérifie $\frac{q^n}{n^k} \to +\infty$.

**Démonstration du second point.** Si $q = 0$, $n^k q^n = 0$ pour $n \ge 1$. Si $|q| \in \,]0\,;\,1[$, posons $r = \frac{1}{|q|} > 1$. Alors
$$n^k |q|^n = \frac{n^k}{r^n} \longrightarrow 0$$
d'après le premier point, donc $n^k q^n \to 0$.

**Exemples de croissances comparées.**
- $\frac{2^n}{n^2} \to +\infty$ et $\frac{n^2}{2^n} \to 0$ (dominance de l'exponentielle géométrique sur le polynôme).
- $n \cdot \left(\frac{9}{10}\right)^n \to 0$.
- $\frac{2^n}{3^n} = \left(\frac23\right)^n \to 0$ : entre deux suites géométriques de raisons $> 1$, celle qui a la plus grande base l'emporte.
- Plus généralement, pour tout réel $\alpha > 0$, $\frac{n^\alpha}{q^n} \to 0$ pour $q > 1$ (choisir un entier $k \ge \alpha$ et majorer $n^\alpha$ par $n^k$).

**H. Récurrence forte et récurrence double (hors programme strict).**
- **Récurrence forte.** Si $P(n_0)$ est vraie et si, pour tout $n \ge n_0$, la vérité simultanée de $P(n_0), P(n_0+1), \ldots, P(n)$ entraîne celle de $P(n+1)$, alors $P(n)$ est vraie pour tout $n \ge n_0$. *Exemple :* tout entier $n \ge 2$ possède un diviseur premier. Pour $n = 2$, c'est vrai. Supposons la propriété vraie pour tous les entiers de $2$ à $n$, et considérons $n+1$ : s'il est premier, il est son propre diviseur premier ; sinon $n+1 = ab$ avec $2 \le a \le n$, et par hypothèse de récurrence forte $a$ possède un diviseur premier $p$, qui divise aussi $n+1$.
- **Récurrence double.** Lorsqu'une suite est définie par $u_0$, $u_1$ et $u_{n+2} = f(u_n, u_{n+1})$, on initialise aux deux rangs $n_0$ et $n_0+1$, puis on démontre que $P(n)$ et $P(n+1)$ entraînent $P(n+2)$. C'est le schéma utilisé pour la suite de Fibonacci définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$.

Ces compléments ne remplacent pas le cours : ils en éclairent les mécanismes et donnent l'avance attendue dans les DS des grands lycées.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Suites et vocabulaire.**
- $(u_n)$ croissante $\iff \forall n,\ u_{n+1} \ge u_n$ ; décroissante $\iff \forall n,\ u_{n+1} \le u_n$.
- Majorée : $\exists M,\ \forall n,\ u_n \le M$ ; minorée : $\exists m,\ \forall n,\ u_n \ge m$ ; bornée : $\exists M \ge 0,\ \forall n,\ |u_n| \le M$.

**Définitions de limite.**
- $\lim u_n = L \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - L| < \varepsilon$.
- $\lim u_n = +\infty \iff \forall A \in \mathbb{R},\ \exists N \in \mathbb{N},\ \forall n \ge N,\ u_n > A$ ; définition analogue pour $-\infty$.
- Si une suite converge, sa limite est unique ; toute suite convergente est bornée (réciproque fausse : $(-1)^n$).

**Opérations et formes indéterminées.**
- Si $u_n \to L$ et $v_n \to L'$ (finies) : $u_n + v_n \to L + L'$, $u_n v_n \to LL'$, $\lambda u_n \to \lambda L$, et si $L' \ne 0$, $\frac{u_n}{v_n} \to \frac{L}{L'}$.
- Si $u_n \to \pm\infty$, $\frac{1}{u_n} \to 0$ ; si $u_n \to 0$ et $u_n > 0$ à partir d'un rang, $\frac{1}{u_n} \to +\infty$.
- Si $(u_n)$ est bornée et $|v_n| \to +\infty$, alors $\frac{u_n}{v_n} \to 0$.
- Formes indéterminées : $+\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$.

**Suites géométriques.**
- $u_{n+1} = q u_n \iff u_n = u_0 q^n$.
- $q > 1$ : $q^n \to +\infty$ ; $q = 1$ : $q^n = 1$ ; $|q| < 1$ : $q^n \to 0$ ; $q \le -1$ : $(q^n)$ diverge.
- $u_n = u_0 q^n$ : si $|q| < 1$, $u_n \to 0$ ; si $q > 1$ et $u_0 > 0$, $u_n \to +\infty$ ; si $q > 1$ et $u_0 < 0$, $u_n \to -\infty$ ; si $q \le -1$ et $u_0 \ne 0$, $(u_n)$ diverge.
- Pour $q \ne 1$ : $S_n = \sum_{k=0}^{n} u_0 q^k = u_0 \frac{1 - q^{n+1}}{1 - q}$ ; pour $q = 1$ : $S_n = (n+1)u_0$.
- Si $|q| < 1$ : $\lim S_n = \frac{u_0}{1 - q}$.

**Comparaison et gendarmes.**
- Si $u_n \le v_n$ à partir d'un rang et $u_n \to +\infty$, alors $v_n \to +\infty$ ; si $v_n \to -\infty$, alors $u_n \to -\infty$.
- Gendarmes : si $a_n \le u_n \le b_n$ à partir d'un rang et $a_n \to L$, $b_n \to L$, alors $u_n \to L$.
- Si $|u_n - L| \le v_n$ à partir d'un rang et $v_n \to 0$, alors $u_n \to L$.

**Convergence monotone.**
- Croissante et majorée $\Rightarrow$ convergente ; décroissante et minorée $\Rightarrow$ convergente.
- Croissante non majorée $\Rightarrow +\infty$ ; décroissante non minorée $\Rightarrow -\infty$.
- Passage à la limite dans les inégalités : $u_n \le v_n$ à partir d'un rang $\Rightarrow \lim u_n \le \lim v_n$ (si les deux limites existent).
- Si $(u_n)$ est croissante et converge vers $L$, alors $u_n \le L$ pour tout $n$.

**Récurrence.**
- Initialisation $P(n_0)$ ; hérédité : $\forall n \ge n_0$, $P(n) \Rightarrow P(n+1)$ ; conclusion : $\forall n \ge n_0$, $P(n)$.
- Bernoulli : $\forall n \in \mathbb{N}$, $\forall x \ge 0$, $(1+x)^n \ge 1 + nx$.
- Somme géométrique démontrée par récurrence : $1 + q + \cdots + q^n = \frac{1 - q^{n+1}}{1 - q}$ pour $q \ne 1$.

**Suites récurrentes $u_{n+1} = f(u_n)$.**
- Si $u_n \to L$ et si $f$ est continue en $L$, alors $L = f(L)$.
- Réciproque fausse : $L = f(L)$ ne prouve pas la convergence.
- Méthode : intervalle stable $f(I) \subset I$, monotonie par le signe de $f(x) - x$, convergence monotone, puis point fixe.
- Arithmético-géométrique : $u_{n+1} = a u_n + b$, $a \ne 1$ : point fixe $\alpha = \frac{b}{1-a}$ et $u_n = \alpha + (u_0 - \alpha)a^n$.

**Limites de référence et croissances comparées.**
- Pour $k \in \mathbb{N}^*$ : $\frac{1}{n^k} \to 0$, $n^k \to +\infty$, $\sqrt n \to +\infty$, $\frac{1}{\sqrt n} \to 0$.
- Pour $q > 1$ et $k \ge 1$ : $\frac{q^n}{n^k} \to +\infty$ et $\frac{n^k}{q^n} \to 0$.
- Pour $|q| < 1$ et $k \ge 1$ : $n^k q^n \to 0$.

**Ouverture (hors programme strict).**
- Suites adjacentes : $u_n$ croissante, $v_n$ décroissante, $v_n - u_n \to 0$ $\Rightarrow$ même limite $L$ et $u_n \le L \le v_n$.
- Cesàro : si $u_n \to L$, alors $\frac{u_1 + \cdots + u_n}{n} \to L$ (réciproque fausse).
- Point fixe contractant : $|f(x) - f(y)| \le k|x - y|$ avec $0 \le k < 1$ $\Rightarrow$ convergence vers l'unique point fixe et $|u_n - L| \le \frac{k^n}{1-k}|u_1 - u_0|$.`,
      },
    ],
    methods: [
      {
        title: "Rédiger une démonstration par récurrence",
        body: r`1. Identifier précisément la propriété $P(n)$ et le rang de départ $n_0$ : on écrit « Montrons que pour tout $n \ge n_0$, $P(n)$ ».
2. **Initialisation** : vérifier $P(n_0)$ par un calcul explicite, sans le remplacer par « c'est vrai au début ».
3. **Hérédité** : écrire « Soit $n \ge n_0$ un entier tel que $P(n)$ soit vraie », puis démontrer $P(n+1)$ en citant et en utilisant $P(n)$.
4. **Conclusion** : « Par le principe de récurrence, $P(n)$ est vraie pour tout $n \ge n_0$ ». Sans cette phrase, la démonstration n'est pas refermée.

**Exemple.** Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Montrons que $u_n = 4 \cdot 2^n - 3$ pour tout $n \in \mathbb{N}$.
- *Initialisation* : pour $n = 0$, $4 \cdot 2^0 - 3 = 4 - 3 = 1 = u_0$.
- *Hérédité* : soit $n \in \mathbb{N}$ tel que $u_n = 4 \cdot 2^n - 3$. Alors
$$u_{n+1} = 2u_n + 3 = 2(4 \cdot 2^n - 3) + 3 = 4 \cdot 2^{n+1} - 3.$$
La propriété est donc héréditaire.
- *Conclusion* : pour tout $n \in \mathbb{N}$, $u_n = 4 \cdot 2^n - 3$.`,
      },
      {
        title: "Lever une forme indéterminée dans une fraction",
        body: r`1. Repérer le type d'indétermination : $\frac{\infty}{\infty}$, $\frac{0}{0}$, $0 \times \infty$ ou $+\infty - \infty$.
2. Factoriser numérateur et dénominateur par le terme dominant : la plus haute puissance de $n$ pour une fraction rationnelle, la plus grande base pour des puissances $a^n$.
3. Simplifier puis utiliser les limites de référence ($\frac{1}{n^k} \to 0$, $|q|^n \to 0$ si $|q| < 1$).
4. Conclure en appliquant les règles opératoires sur les limites restantes, qui ne sont plus indéterminées.

**Exemple.** Calculer $\lim_{n\to+\infty} \frac{2^n - 3^n}{2^n + 3^n}$.
La forme est de type $\frac{\infty}{\infty}$. Factorisons par le terme dominant $3^n$ :
$$\frac{2^n - 3^n}{2^n + 3^n} = \frac{\left(\frac23\right)^n - 1}{\left(\frac23\right)^n + 1}.$$
Comme $\left|\frac23\right| < 1$, on a $\left(\frac23\right)^n \to 0$. Par opérations sur les limites,
$$\lim_{n\to+\infty} \frac{2^n - 3^n}{2^n + 3^n} = \frac{0 - 1}{0 + 1} = -1.$$`,
      },
      {
        title: "Encadrer une suite et appliquer les gendarmes",
        body: r`1. Chercher un encadrement simple de $u_n$ : utiliser les bornes des termes oscillants, de sinus ou de cosinus, ou une majoration en valeur absolue.
2. Obtenir deux suites $a_n$ et $b_n$ telles que $a_n \le u_n \le b_n$ pour tout $n$ à partir d'un certain rang.
3. Calculer $\lim a_n$ et $\lim b_n$ et vérifier qu'elles sont **égales** à un même réel $L$.
4. Conclure par le théorème des gendarmes : $\lim u_n = L$.

**Exemple.** Calculer $\lim_{n\to+\infty} \frac{3n + 2(-1)^n}{n+1}$.
Pour tout $n \ge 0$, $-1 \le (-1)^n \le 1$, donc $3n - 2 \le 3n + 2(-1)^n \le 3n + 2$. Comme $n + 1 > 0$, on divise sans changer le sens :
$$\frac{3n - 2}{n+1} \le \frac{3n + 2(-1)^n}{n+1} \le \frac{3n + 2}{n+1}.$$
Or
$$\frac{3n-2}{n+1} = 3 - \frac{5}{n+1} \longrightarrow 3 \qquad \text{et} \qquad \frac{3n+2}{n+1} = 3 - \frac{1}{n+1} \longrightarrow 3.$$
Les deux bornes tendent vers $3$ : par le théorème des gendarmes, $u_n \to 3$.`,
      },
      {
        title: "Étudier une suite récurrente $u_{n+1} = f(u_n)$",
        body: r`1. Trouver un intervalle $I$ stable par $f$ (c'est-à-dire $f(I) \subset I$) et démontrer par récurrence que $u_n \in I$ pour tout $n$.
2. Étudier la monotonie : déterminer le signe de $u_{n+1} - u_n = f(u_n) - u_n$, souvent en étudiant le signe de $f(x) - x$ sur $I$.
3. Si la suite est croissante et majorée (ou décroissante et minorée), appliquer le théorème de convergence monotone pour justifier l'existence de la limite $L$.
4. Écrire $L = f(L)$ (justifié par la continuité de $f$), puis résoudre cette équation sur $I$.
5. Sélectionner la solution compatible avec $I$ et l'encadrement des termes ; si $f(x) - x$ a une unique racine dans $I$, c'est la limite.

**Exemple.** $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$. Montrons que $u_n \to 2$.
- *Stabilité* : si $0 \le u_n \le 2$, alors $2 \le 2 + u_n \le 4$, donc $\sqrt2 \le u_{n+1} \le 2$. Par récurrence, $u_n \in [0\,;\,2]$ pour tout $n$.
- *Monotonie* : $u_{n+1}^2 - u_n^2 = 2 + u_n - u_n^2 = (2 - u_n)(u_n + 1) \ge 0$ car $0 \le u_n \le 2$. Les termes étant positifs, $u_{n+1} \ge u_n$ : la suite est croissante.
- *Convergence* : croissante et majorée par $2$, elle converge vers un réel $L \in [0\,;\,2]$.
- *Point fixe* : par continuité de la racine carrée, $L = \sqrt{2+L}$, donc $L \ge 0$ et $L^2 = 2 + L$, soit $L^2 - L - 2 = 0$. Les racines sont $2$ et $-1$ ; comme $L \ge 0$, on obtient $L = 2$.`,
      },
      {
        title: "Calculer la somme des termes d'une suite géométrique",
        body: r`1. Vérifier que le terme général s'écrit $u_k = u_0 q^k$ et identifier le premier terme et la raison $q$.
2. Compter les termes : la somme $S_n = \sum_{k=0}^{n} u_k$ comporte $n+1$ termes.
3. Si $q = 1$, alors $S_n = (n+1)u_0$. Si $q \ne 1$, utiliser
$$S_n = u_0 \frac{1 - q^{n+1}}{1 - q}.$$
4. Pour la limite : si $|q| < 1$, alors $q^{n+1} \to 0$ et $S_n \to \frac{u_0}{1-q}$. Si $q \ge 1$ et $u_0 \ne 0$, la somme diverge.

**Exemple.** Calculer $S_n = \sum_{k=0}^{n} 5\left(\frac23\right)^k$ puis $\lim_{n\to+\infty} S_n$.
C'est la somme des $n+1$ premiers termes de la suite géométrique de premier terme $5$ et de raison $q = \frac23 \ne 1$. Donc
$$S_n = 5 \cdot \frac{1 - \left(\frac23\right)^{n+1}}{1 - \frac23} = 5 \cdot \frac{1 - \left(\frac23\right)^{n+1}}{\frac13} = 15\left(1 - \left(\frac23\right)^{n+1}\right).$$
Comme $\left|\frac23\right| < 1$, on a $\left(\frac23\right)^{n+1} \to 0$, d'où $S_n \to 15$.`,
      },
      {
        title: "Transformer une suite arithmético-géométrique en suite géométrique",
        body: r`1. On considère $u_{n+1} = a u_n + b$ avec $a \ne 1$. Chercher le point fixe $\alpha$ solution de $\alpha = a\alpha + b$, d'où $\alpha = \frac{b}{1-a}$.
2. Poser la suite auxiliaire $v_n = u_n - \alpha$.
3. Démontrer que $(v_n)$ est géométrique de raison $a$ :
$$v_{n+1} = u_{n+1} - \alpha = a u_n + b - \alpha = a(u_n - \alpha) = a v_n,$$
la dernière égalité venant de $b - \alpha = -a\alpha$.
4. Écrire $v_n = v_0 a^n$ avec $v_0 = u_0 - \alpha$, puis revenir à $u_n$ :
$$u_n = \alpha + (u_0 - \alpha)a^n.$$
5. Conclure la limite de $(u_n)$ selon la position de $a$ par rapport à $1$ et $-1$ : si $|a| < 1$, $u_n \to \alpha$ ; si $a > 1$, la limite est infinie (sauf si $u_0 = \alpha$) ; si $a \le -1$, la suite diverge (sauf si $u_0 = \alpha$).

**Exemple.** $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Ici $a = 2$ et $b = 3$, donc $\alpha = \frac{3}{1-2} = -3$. Posons $v_n = u_n + 3$. Alors $v_0 = 1 + 3 = 4$ et
$$v_{n+1} = u_{n+1} + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n.$$
Donc $v_n = 4 \cdot 2^n$ et $u_n = 4 \cdot 2^n - 3$. Comme $2 > 1$ et $u_0 - \alpha = 4 > 0$, on a $u_n \to +\infty$.`,
      },
      {
        title: "Utiliser l'expression conjuguée avec des racines",
        body: r`1. Repérer une forme indéterminée du type $+\infty - \infty$ mettant en jeu une différence de racines carrées $\sqrt{A} - \sqrt{B}$.
2. Multiplier et diviser par l'expression conjuguée $\sqrt{A} + \sqrt{B}$, qui est strictement positive :
$$\sqrt{A} - \sqrt{B} = \frac{(\sqrt{A} - \sqrt{B})(\sqrt{A} + \sqrt{B})}{\sqrt{A} + \sqrt{B}} = \frac{A - B}{\sqrt{A} + \sqrt{B}}.$$
3. Simplifier le numérateur, puis factoriser numérateur et dénominateur par le terme dominant en $n$.
4. Conclure avec les limites de référence et les règles opératoires.

**Exemple.** Calculer $\lim_{n\to+\infty} \left(\sqrt{n^2 + 3n} - n\right)$.
Pour $n \ge 1$, multiplions par l'expression conjuguée :
$$\sqrt{n^2 + 3n} - n = \frac{(n^2 + 3n) - n^2}{\sqrt{n^2 + 3n} + n} = \frac{3n}{\sqrt{n^2 + 3n} + n}.$$
Factorisons par $n > 0$ au dénominateur : $\sqrt{n^2 + 3n} = n\sqrt{1 + \frac3n}$, donc
$$\sqrt{n^2 + 3n} - n = \frac{3n}{n\left(\sqrt{1 + \frac3n} + 1\right)} = \frac{3}{\sqrt{1 + \frac3n} + 1} \longrightarrow \frac{3}{1 + 1} = \frac32.$$
On a utilisé $\frac{3}{n} \to 0$ et la continuité de la racine carrée en $1$.`,
      },
    ],
  },
};
