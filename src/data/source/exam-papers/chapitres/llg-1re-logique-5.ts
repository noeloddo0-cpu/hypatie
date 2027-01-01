import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et démonstration n°5.
 * Quatre exercices (13 questions) : quantificateurs et négation d'un énoncé quantifié ;
 * raisonnement par l'absurde et irrationnalité ; valeur absolue et disjonction de cas ;
 * équation irrationnelle et discussion paramétrique (question « pour aller plus loin »).
 */
const exam: Exam = {
  id: "llg-1re-logique-5",
  levelId: "premiere",
  chapterId: "1re-logique",
  title: "Devoir type LLG / Henry-IV — Logique et démonstration (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : quantificateurs et négation d'un énoncé quantifié, raisonnement par l'absurde et irrationnalité, valeur absolue et disjonction de cas, équation irrationnelle et discussion paramétrique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Quantificateurs",
    "Raisonnement par l'absurde",
    "Valeur absolue",
    "Équation irrationnelle",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Quantificateurs et négation
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Quantificateurs et négation",
      statement: r`Dans cet exercice, on manipule des propositions quantifiées portant sur des réels. On rappelle que, pour nier une proposition quantifiée, on change chaque quantificateur ($\forall$ devient $\exists$ et réciproquement) sans changer l'ordre, et l'on nie la propriété finale. On rappelle aussi que, dans un énoncé $\forall x\;\exists y$, le réel $y$ peut dépendre de $x$, alors que dans $\exists y\;\forall x$, le réel $y$ doit convenir pour tous les $x$ à la fois.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition
$$\forall\varepsilon>0,\; \exists N\in\mathbb{N},\; \forall n\geqslant N,\; |u_n-\ell|<\varepsilon\;?$$
Choisir la bonne réponse.`,
          options: [
            r`$\exists\varepsilon>0,\; \forall N\in\mathbb{N},\; \exists n\geqslant N,\; |u_n-\ell|\geqslant\varepsilon$`,
            r`$\forall\varepsilon>0,\; \exists N\in\mathbb{N},\; \exists n\geqslant N,\; |u_n-\ell|\geqslant\varepsilon$`,
            r`$\exists\varepsilon>0,\; \exists N\in\mathbb{N},\; \forall n\geqslant N,\; |u_n-\ell|\geqslant\varepsilon$`,
            r`$\forall\varepsilon>0,\; \forall N\in\mathbb{N},\; \exists n\geqslant N,\; |u_n-\ell|\geqslant\varepsilon$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La proposition s'écrit $\forall\varepsilon>0,\; \exists N\in\mathbb{N},\; \forall n\geqslant N,\; P(n,\varepsilon)$, où $P(n,\varepsilon)$ est $|u_n-\ell|<\varepsilon$.

Pour la nier, on applique la règle trois fois de suite, en conservant l'ordre des quantificateurs :
- le $\forall\varepsilon>0$ devient $\exists\varepsilon>0$ ;
- le $\exists N\in\mathbb{N}$ devient $\forall N\in\mathbb{N}$ ;
- le $\forall n\geqslant N$ devient $\exists n\geqslant N$ ;
- la propriété finale $|u_n-\ell|<\varepsilon$ est remplacée par sa négation $|u_n-\ell|\geqslant\varepsilon$ (la négation de $<$ est $\geqslant$).

On obtient
$$\exists\varepsilon>0,\; \forall N\in\mathbb{N},\; \exists n\geqslant N,\; |u_n-\ell|\geqslant\varepsilon.$$
La bonne réponse est la première proposition. Les autres propositions se trompent soit en conservant le quantificateur $\forall\varepsilon>0$, soit en permutant les rôles de $\exists N$ et $\forall N$.

Traduction en français : il existe une tolérance $\varepsilon>0$ telle que, pour tout rang $N$, on puisse trouver un entier $n\geqslant N$ pour lequel $u_n$ s'écarte de $\ell$ d'au moins $\varepsilon$.`,
          skills: ["Négation", "Quantificateurs", "Ordre des quantificateurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\forall x\in\mathbb{R},\; \exists y\in\mathbb{R},\; x+y=xy$`,
            r`$\forall x\in\mathbb{R},\; \exists y\in\mathbb{R},\; xy=1$`,
            r`$\forall x\in\mathbb{R}\setminus\{0\},\; \exists y\in\mathbb{R},\; xy=1$`,
            r`$\exists x\in\mathbb{R},\; \forall y\in\mathbb{R},\; x+y=y$`,
            r`$\forall x\in\mathbb{R},\; \forall y\in\mathbb{R},\; (x+y)^2=x^2+y^2$`,
          ],
          answer: { type: "multi", correct: [2, 3] },
          points: 1.75,
          solution: r`Analysons chaque proposition, en prêtant attention à l'ordre des quantificateurs.
- « $\forall x\in\mathbb{R},\; \exists y\in\mathbb{R},\; x+y=xy$ » : pour un $x$ donné, l'équation $x+y=xy$ s'écrit $y(x-1)=x$. Si $x=1$, elle devient $0\cdot y=1$, sans solution. Le cas $x=1$ empêche la proposition d'être vraie pour tout $x$. La première proposition est fausse.
- « $\forall x\in\mathbb{R},\; \exists y\in\mathbb{R},\; xy=1$ » : pour $x=0$, l'équation $0\cdot y=1$ n'a pas de solution. La deuxième proposition est fausse.
- « $\forall x\in\mathbb{R}\setminus\{0\},\; \exists y\in\mathbb{R},\; xy=1$ » : si $x\neq 0$, on peut choisir $y=\dfrac1x$, qui existe et vérifie $xy=1$. La troisième proposition est vraie.
- « $\exists x\in\mathbb{R},\; \forall y\in\mathbb{R},\; x+y=y$ » : en retranchant $y$ aux deux membres, la condition $x+y=y$ équivaut à $x=0$. Le réel $x=0$ convient pour tout $y$. La quatrième proposition est vraie.
- « $\forall x\in\mathbb{R},\; \forall y\in\mathbb{R},\; (x+y)^2=x^2+y^2$ » : en développant, $(x+y)^2=x^2+2xy+y^2$, qui n'est égal à $x^2+y^2$ que si $xy=0$. Le contre-exemple $x=y=1$ donne $(1+1)^2=4\neq 1+1=2$. La cinquième proposition est fausse.

Les propositions vraies sont la troisième et la quatrième.`,
          skills: ["Ordre des quantificateurs", "Témoin", "Contre-exemple", "Équation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère quatre propositions $P$, $Q$, $R$, $S$ et les $16$ répartitions possibles de leurs valeurs de vérité. Combien de ces répartitions rendent l'implication
$$(P\lor Q)\Rightarrow(R\land S)$$
vraie ?`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.25,
          solution: r`Une implication $A\Rightarrow B$ est fausse uniquement lorsque $A$ est vraie et $B$ fausse. Comptons plutôt les répartitions qui rendent la proposition fausse, puis retranchons de $16$.

La prémisse $P\lor Q$ est vraie sauf lorsque $P$ et $Q$ sont toutes deux fausses : il y a donc $4-1=3$ couples $(P,Q)$ qui la rendent vraie, à savoir $(V,V)$, $(V,F)$ et $(F,V)$.

La conclusion $R\land S$ est fausse dans trois cas sur quatre : $(R,S)$ différent de $(V,V)$. Il y a donc $3$ couples $(R,S)$ qui la rendent fausse.

Comme les choix de $(P,Q)$ et de $(R,S)$ sont indépendants, l'implication est fausse pour
$$3\times 3=9$$
répartitions. Sur les $16$ répartitions possibles, il y en a donc
$$16-9=7$$
pour lesquelles l'implication $(P\lor Q)\Rightarrow(R\land S)$ est vraie.

Vérification par un autre découpage : si $R\land S$ est vraie ($1$ choix pour $(R,S)$), l'implication est vraie quelles que soient $P,Q$ ($4$ répartitions) ; si $R\land S$ est fausse ($3$ choix), l'implication est vraie seulement si $P\lor Q$ est fausse ($1$ choix), soit $3$ répartitions. Total : $4+3=7$.`,
          skills: ["Table de vérité", "Implication", "Disjonction", "Dénombrement"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Raisonnement par l'absurde et irrationnalité
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Raisonnement par l'absurde et irrationnalité",
      statement: r`On rappelle qu'un nombre réel est rationnel s'il s'écrit $\dfrac{p}{q}$ avec $p\in\mathbb{Z}$ et $q\in\mathbb{N}^*$. Dans cet exercice, on utilise le raisonnement par l'absurde pour étudier certains nombres irrationnels. On admet que $\sqrt{2}$ est irrationnel, résultat démontré dans le cours, et l'on étudie d'autres situations.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose par l'absurde que $\sqrt{2}+\sqrt{3}=r$ est un nombre rationnel. En élevant au carré, on obtient
$$r^2=5+2\sqrt{6}, \qquad\text{donc}\qquad \sqrt{6}=\frac{r^2-5}{2}.$$
Quelle observation permet d'aboutir à une contradiction ?`,
          options: [
            r`Le nombre $\dfrac{r^2-5}{2}$ serait rationnel, donc $\sqrt{6}$ serait rationnel, ce qui est impossible car $\sqrt{6}$ est irrationnel.`,
            r`Le nombre $r^2-5$ serait irrationnel, ce qui contredit le fait que $r$ est rationnel.`,
            r`On aurait $\sqrt{2}+\sqrt{3}\in\mathbb{N}$, ce qui est faux car $\sqrt{2}+\sqrt{3}$ n'est pas entier.`,
            r`On obtiendrait $\sqrt{3}=\dfrac{r^2-5}{2}-\sqrt{2}$, ce qui prouve directement que $\sqrt{3}$ est rationnel.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Si $r$ est rationnel, alors $r^2$ est rationnel (le quotient de deux rationnels est rationnel), donc $r^2-5$ est rationnel, et comme $2\neq 0$, le quotient $\dfrac{r^2-5}{2}$ est rationnel. L'égalité $\sqrt{6}=\dfrac{r^2-5}{2}$ montrerait donc que $\sqrt{6}$ est rationnel.

Or $\sqrt{6}$ est irrationnel. En effet, supposons par l'absurde $\sqrt{6}=\dfrac{p}{q}$ avec $p,q$ premiers entre eux, $q\geqslant 1$. Alors $p^2=6q^2$ est pair, donc $p$ est pair : $p=2k$. On en tire $4k^2=6q^2$, soit $2k^2=3q^2$. Ainsi $3$ divise $2k^2$, donc $3$ divise $k^2$, donc $3$ divise $k$ (car $3$ est premier) : $k=3m$. Alors $q^2=2k^2/3=6m^2$ est pair, donc $q$ est pair. Ainsi $p=2k$ et $q$ sont tous deux pairs, ce qui contredit le fait que $p$ et $q$ soient premiers entre eux. Donc $\sqrt{6}$ est irrationnel.

La contradiction annoncée est donc que $\sqrt{6}$ serait à la fois rationnel et irrationnel. La bonne réponse est la première proposition. Les autres propositions sont incorrectes : $r^2-5$ est rationnel et non irrationnel ; rien ne permet d'affirmer que $\sqrt{2}+\sqrt{3}$ est entier ; enfin la dernière égalité n'exprime $\sqrt{3}$ qu'à l'aide de $\sqrt{2}$, dont on ne sait pas encore qu'il est rationnel (il ne l'est pas), donc elle ne prouve rien de tel.

Conclusion : $\sqrt{2}+\sqrt{3}$ est irrationnel.`,
          skills: ["Raisonnement par l'absurde", "Irrationnalité", "Somme de radicaux", "Nombres premiers entre eux"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{1,2,\dots,100\}$ tels que $\sqrt{n(n+1)}$ soit irrationnel ?`,
          answer: { type: "numeric", value: 100, tolerance: 0 },
          points: 1.25,
          solution: r`Montrons que, pour tout entier $n\geqslant 1$, le nombre $n(n+1)$ n'est pas un carré parfait. En effet,
$$n^2<n(n+1)$$
car $n+1>n$, et
$$n(n+1)=n^2+n<n^2+2n+1=(n+1)^2$$
car $n<n^2+2n+1-n^2-n=n+1$. Ainsi
$$n^2<n(n+1)<(n+1)^2.$$
Le nombre $n(n+1)$ est strictement compris entre deux carrés consécutifs : il ne peut donc pas être un carré parfait.

Or, pour un entier $m\geqslant 1$, $\sqrt{m}$ est rationnel si et seulement si $m$ est un carré parfait : si $\sqrt{m}=\dfrac{p}{q}$ avec $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$ et $p$, $q$ premiers entre eux, alors $mq^2=p^2$, donc $q^2$ divise $p^2$ ; comme $p^2$ et $q^2$ sont premiers entre eux, $q^2=1$, d'où $q=1$ et $m=p^2$. Ici $m=n(n+1)$ n'est jamais un carré parfait, donc $\sqrt{n(n+1)}$ est irrationnel pour tout $n\geqslant 1$.

Les $100$ entiers $n\in\{1,\dots,100\}$ conviennent donc tous : il y a $100$ entiers tels que $\sqrt{n(n+1)}$ soit irrationnel.`,
          skills: ["Irrationnalité", "Encadrement", "Carrés parfaits", "Raisonnement par l'absurde"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On suppose par l'absurde que $\sqrt{6}=\dfrac{p}{q}$ avec $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$, $p$ et $q$ premiers entre eux. Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$p^2=6q^2$.`,
            r`$p^2$ est impair, donc $p$ est impair.`,
            r`En écrivant $p=2k$ avec $k\in\mathbb{Z}$, on obtient $2k^2=3q^2$, ce qui entraîne successivement que $3$ divise $k$, puis que $q$ est pair.`,
            r`$p$ et $q$ sont tous deux impairs.`,
            r`Le fait que $p$ et $q$ soient tous deux pairs contredit l'hypothèse « $p$ et $q$ premiers entre eux ».`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Reprenons la démonstration pas à pas.
- En élevant $\sqrt{6}=\dfrac{p}{q}$ au carré, on obtient $6=\dfrac{p^2}{q^2}$, donc $p^2=6q^2$. La première affirmation est vraie.
- Comme $p^2=6q^2=2(3q^2)$, $p^2$ est pair, et non impair. Si $p$ était impair, $p=2k+1$ donnerait $p^2=2(2k^2+2k)+1$, impair, contradiction. Donc $p$ est pair. La deuxième affirmation est fausse.
- Écrivons $p=2k$. Alors $p^2=4k^2=6q^2$, d'où en divisant par $2$ : $2k^2=3q^2$. Comme $3$ divise $2k^2$ et que $3$ est premier avec $2$, $3$ divise $k^2$, donc $3$ divise $k$ ; écrivons $k=3m$. Alors $2\times 9m^2=3q^2$, soit $q^2=6m^2$. Ainsi $q^2$ est pair, donc $q$ est pair (même argument que pour $p$). La troisième affirmation est vraie.
- La quatrième affirmation est fausse : on vient de montrer que $p$ et $q$ sont pairs.
- Enfin, $p$ et $q$ sont tous deux divisibles par $2$, donc leur plus grand diviseur commun est au moins $2$, ce qui contredit l'hypothèse selon laquelle $p$ et $q$ sont premiers entre eux. La cinquième affirmation est vraie.

Les affirmations vraies sont la première, la troisième et la cinquième.`,
          skills: ["Raisonnement par l'absurde", "Parité", "Divisibilité par 3", "Nombres premiers entre eux"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Combien y a-t-il de couples $(a,b)$ d'entiers appartenant à $\{0,1,2,\dots,10\}$ tels que $a^2=3b^2$ ?`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Cherchons les couples $(a,b)\in\{0,1,\dots,10\}^2$ vérifiant $a^2=3b^2$.

Si $b=0$, alors $a^2=0$, donc $a=0$ : le couple $(0,0)$ convient.

Montrons qu'il n'y a pas de solution avec $b\neq 0$. Supposons $a^2=3b^2$ avec $b\neq 0$ et $a\geqslant 1$. Alors $3$ divise $a^2$, donc $3$ divise $a$ (si $a=3k+r$ avec $r\in\{1,2\}$, alors $a^2\equiv r^2\equiv 1\pmod 3$, contradiction). Écrivons $a=3k$ : on obtient $9k^2=3b^2$, soit $b^2=3k^2$. Ainsi $3$ divise $b^2$, donc $3$ divise $b$. En écrivant $b=3\ell$, il vient $k^2=3\ell^2$ : on retrouve la même équation avec le couple $(k,\ell)$ strictement plus petit ($0\leqslant k<a$ et $0\leqslant \ell<b$).

En répétant ce raisonnement, on construirait une suite strictement décroissante d'entiers naturels non nuls $a>k>\dots$, ce qui est impossible (descente infinie). Il n'existe donc aucune solution avec $b\neq 0$.

Alternativement, si $b\neq 0$, l'égalité donne $\sqrt{3}=\dfrac{a}{b}$ (avec $a,b>0$), ce qui est impossible puisque $\sqrt{3}$ est irrationnel : en effet, si $\sqrt{3}=\dfrac{p}{q}$ avec $p$ et $q$ premiers entre eux, alors $p^2=3q^2$, donc $3$ divise $p$, puis $p=3k$ donne $q^2=3k^2$, donc $3$ divise $q$, ce qui contredit le choix de $p$ et $q$.

Le seul couple convenable est donc $(0,0)$, et il y a exactement $1$ couple solution.`,
          skills: ["Raisonnement par l'absurde", "Descente infinie", "Divisibilité", "Équation diophantienne"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Valeur absolue et disjonction de cas
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Valeur absolue et disjonction de cas",
      statement: r`Pour tout réel $x$, on pose
$$f(x)=|x-1|+|x+2|+|x-4|.$$
Cette fonction est la somme des distances de $x$ aux points d'abscisses $1$, $-2$ et $4$. On se propose de déterminer son minimum sur $\mathbb{R}$ et de résoudre l'inéquation $f(x)\leqslant 10$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer la valeur minimale de $f(x)$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`On procède par disjonction de cas en utilisant les valeurs qui annulent les expressions entre valeurs absolues : $-2$, $1$ et $4$.
- **Si $x\leqslant -2$** : $x-1\leqslant 0$, $x+2\leqslant 0$, $x-4\leqslant 0$, donc
$$f(x)=(1-x)+(-x-2)+(4-x)=3-3x.$$
Comme $x\leqslant -2$, $f(x)\geqslant 3+6=9$.
- **Si $-2\leqslant x\leqslant 1$** : $x-1\leqslant 0$, $x+2\geqslant 0$, $x-4\leqslant 0$, donc
$$f(x)=(1-x)+(x+2)+(4-x)=7-x.$$
Comme $-2\leqslant x\leqslant 1$, on a $6=7-1\leqslant f(x)\leqslant 7+2=9$.
- **Si $1\leqslant x\leqslant 4$** : $x-1\geqslant 0$, $x+2\geqslant 0$, $x-4\leqslant 0$, donc
$$f(x)=(x-1)+(x+2)+(4-x)=x+5.$$
Comme $1\leqslant x\leqslant 4$, on a $6=f(1)\leqslant f(x)\leqslant 9$.
- **Si $x\geqslant 4$** : les trois expressions sont positives, donc
$$f(x)=(x-1)+(x+2)+(x-4)=3x-3.$$
Comme $x\geqslant 4$, $f(x)\geqslant 12-3=9$.

Dans tous les cas, $f(x)\geqslant 6$, avec égalité pour $x=1$ : en effet $f(1)=0+3+3=6$. La valeur minimale de $f$ sur $\mathbb{R}$ est donc
$$6.$$
On peut le vérifier sur le tableau de variations : $f$ est décroissante sur $\left]-\infty\,;1\right]$ et croissante sur $\left[1\,;+\infty\right[$, le minimum étant atteint en $x=1$.`,
          skills: ["Valeur absolue", "Disjonction de cas", "Minimum"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Quel est l'ensemble des solutions de l'inéquation $f(x)\leqslant 10$ ?`,
          options: [
            r`$\left[-\dfrac{7}{3}\,;\dfrac{13}{3}\right]$`,
            r`$\left[-3\,;5\right]$`,
            r`$\left[-2\,;4\right]$`,
            r`$\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Reprenons les expressions de $f(x)$ obtenues dans les quatre cas de la question précédente.
- **Sur $\left]-\infty\,;-2\right]$** : $f(x)=3-3x$. Alors
$$f(x)\leqslant 10 \iff 3-3x\leqslant 10 \iff -3x\leqslant 7 \iff x\geqslant -\frac73.$$
Les solutions dans ce cas forment donc $\left[-\dfrac73\,;-2\right]$.
- **Sur $[-2\,;1]$** : $f(x)=7-x$. Or $7-x\leqslant 9<10$ pour tout $x\in[-2\,;1]$, donc tout l'intervalle $[-2\,;1]$ est solution.
- **Sur $[1\,;4]$** : $f(x)=x+5$. Or $x+5\leqslant 9<10$ pour tout $x\in[1\,;4]$, donc tout l'intervalle $[1\,;4]$ est solution.
- **Sur $\left[4\,;+\infty\right[$** : $f(x)=3x-3$. Alors
$$f(x)\leqslant 10 \iff 3x-3\leqslant 10 \iff 3x\leqslant 13 \iff x\leqslant \frac{13}{3}.$$
Les solutions dans ce cas forment donc $\left[4\,;\dfrac{13}{3}\right]$.

En réunissant les quatre intervalles, on obtient
$$\left[-\frac73\,;-2\right]\cup[-2\,;1]\cup[1\,;4]\cup\left[4\,;\frac{13}{3}\right]=\left[-\frac73\,;\frac{13}{3}\right].$$
La bonne réponse est la première proposition. On vérifie aux bornes : $f\left(-\dfrac73\right)=3-3\times\left(-\dfrac73\right)=3+7=10$ et $f\left(\dfrac{13}{3}\right)=3\times\dfrac{13}{3}-3=13-3=10$.`,
          skills: ["Valeur absolue", "Inéquation", "Disjonction de cas", "Intervalle"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour tout réel $x\in[1\,;4]$, exprimer $f(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x+5", variable: "x" },
          points: 1.5,
          solution: r`Soit $x\in[1\,;4]$. Alors :
- $x-1\geqslant 0$, donc $|x-1|=x-1$ ;
- $x+2\geqslant 3>0$, donc $|x+2|=x+2$ ;
- $x-4\leqslant 0$, donc $|x-4|=4-x$.

En additionnant,
$$f(x)=(x-1)+(x+2)+(4-x)=x-1+x+2+4-x=x+5.$$
L'expression demandée est donc $x+5$.

Vérification aux extrémités : $f(1)=1+5=6$ et $f(4)=4+5=9$, ce qui correspond aux calculs directs $f(1)=0+3+3=6$ et $f(4)=3+6+0=9$.`,
          skills: ["Valeur absolue", "Expression algébrique", "Signe"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Équation irrationnelle et discussion paramétrique
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Équation irrationnelle et discussion paramétrique",
      statement: r`On considère l'équation
$$(E) : \quad \sqrt{x+3}=x+1,$$
d'inconnue réelle $x$. On rappelle que $\sqrt{A}$ n'est défini que pour $A\geqslant 0$, que $\sqrt{A}\geqslant 0$ et que, pour $A\geqslant 0$, $\left(\sqrt{A}\right)^2=A$. Dans cet exercice, on distingue soigneusement les implications des équivalences, en particulier lorsqu'on élève les deux membres au carré.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les quatre équivalences suivantes, laquelle est vraie pour tout réel $x$ ?`,
          options: [
            r`$(E) \iff \bigl(x^2+x-2=0 \text{ et } x\geqslant -1\bigr)$`,
            r`$(E) \iff \bigl(x^2+x-2=0\bigr)$`,
            r`$(E) \iff \bigl(x^2+x-2=0 \text{ et } x\geqslant -3\bigr)$`,
            r`$(E) \iff \bigl(x^2+x-2=0 \text{ et } x\leqslant -1\bigr)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Écrivons une chaîne d'équivalences en tenant compte du domaine et du signe.
L'expression $\sqrt{x+3}$ est définie si et seulement si $x+3\geqslant 0$, soit $x\geqslant -3$. De plus, $\sqrt{x+3}\geqslant 0$, donc l'égalité $\sqrt{x+3}=x+1$ impose $x+1\geqslant 0$, c'est-à-dire $x\geqslant -1$. Sous cette condition, les deux membres sont positifs ou nuls, et deux nombres positifs ou nuls sont égaux si et seulement si leurs carrés sont égaux :
$$\sqrt{x+3}=x+1 \iff \bigl(x\geqslant -1 \;\text{ et }\; x+3=(x+1)^2\bigr).$$
Développons :
$$x+3=(x+1)^2 \iff x+3=x^2+2x+1 \iff x^2+x-2=0.$$
Ainsi
$$(E) \iff \bigl(x^2+x-2=0 \text{ et } x\geqslant -1\bigr).$$
La condition $x\geqslant -1$ entraîne $x\geqslant -3$, donc la condition de domaine est automatiquement satisfaite.

La bonne réponse est la première proposition. La deuxième omet la condition de signe, ce qui ferait entrer une solution parasite ; la troisième omet la condition de signe et ne garde que le domaine ; la quatrième conserve une mauvaise condition ($x\leqslant -1$), qui éliminerait la solution $x=1$.`,
          skills: ["Équivalence", "Équation irrationnelle", "Domaine de définition", "Condition de signe"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Résoudre l'équation $(E)$ dans $\mathbb{R}$ et donner la somme de ses solutions.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente,
$$(E) \iff \bigl(x^2+x-2=0 \text{ et } x\geqslant -1\bigr).$$
Le trinôme $x^2+x-2$ a pour discriminant $\Delta=1^2-4\times 1\times(-2)=1+8=9=3^2$. Ses racines sont
$$x_1=\frac{-1-3}{2}=-2 \qquad\text{et}\qquad x_2=\frac{-1+3}{2}=1.$$
On peut aussi factoriser directement : $x^2+x-2=(x+2)(x-1)$.

Il faut maintenant tenir compte de la condition $x\geqslant -1$ :
- pour $x=-2$, on a $-2<-1$ : la valeur est exclue. Vérifions directement : $\sqrt{-2+3}=1$ mais $-2+1=-1$, donc $-2$ n'est pas solution de $(E)$ ; c'est une solution parasite introduite par l'élévation au carré ;
- pour $x=1$, on a $1\geqslant -1$ et $\sqrt{1+3}=\sqrt{4}=2=1+1$, donc $x=1$ est bien solution.

L'équation $(E)$ admet donc une unique solution, $x=1$. La somme de ses solutions vaut
$$1.$$`,
          skills: ["Équation irrationnelle", "Solution parasite", "Factorisation", "Vérification"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Pour tout réel $m$, on considère l'équation
$$(E_m) : \quad \sqrt{x+3}=x+m.$$
Pour aller plus loin : à l'aide de l'étude de la fonction $h : x\mapsto \sqrt{x+3}-x$ sur $\left[-3\,;+\infty\right[$, combien y a-t-il d'entiers $m\in\{-5,-4,\dots,4,5\}$ pour lesquels $(E_m)$ admet exactement une solution réelle ?`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 2.25,
          solution: r`L'équation $(E_m)$ s'écrit $\sqrt{x+3}-x=m$, c'est-à-dire $h(x)=m$, où $h(x)=\sqrt{x+3}-x$ est définie sur $D=\left[-3\,;+\infty\right[$. Le nombre de solutions de $(E_m)$ est donc le nombre d'antécédents de $m$ par $h$.

Étudions $h$. Elle est dérivable sur $\left]-3\,;+\infty\right[$ et, pour tout $x>-3$,
$$h'(x)=\frac{1}{2\sqrt{x+3}}-1.$$
Or
$$h'(x)>0 \iff \frac{1}{2\sqrt{x+3}}>1 \iff 2\sqrt{x+3}<1 \iff \sqrt{x+3}<\frac12 \iff x+3<\frac14 \iff x<-\frac{11}{4}.$$
Ainsi $h$ est strictement croissante sur $\left[-3\,;-\dfrac{11}{4}\right]$ (continuité en $-3$), strictement décroissante sur $\left[-\dfrac{11}{4}\,;+\infty\right[$, et admet un maximum en $x=-\dfrac{11}{4}$ :
$$h\left(-\frac{11}{4}\right)=\sqrt{\frac14}+\frac{11}{4}=\frac12+\frac{11}{4}=\frac{13}{4}.$$
De plus, $h(-3)=\sqrt{0}+3=3$ et, quand $x$ tend vers $+\infty$, $\sqrt{x+3}-x$ tend vers $-\infty$ (par exemple $h(x)<3-x$ pour $x\geqslant -3$).

Dressons le bilan du nombre de solutions de $h(x)=m$ :
- si $m>\dfrac{13}{4}$ : aucune solution (la droite d'équation $y=m$ est au-dessus du maximum) ;
- si $m=\dfrac{13}{4}$ : une unique solution, $x=-\dfrac{11}{4}$ ;
- si $3\leqslant m<\dfrac{13}{4}$ : deux solutions (une sur $\left[-3\,;-\dfrac{11}{4}\right]$, une sur $\left[-\dfrac{11}{4}\,;+\infty\right[$) ; pour $m=3$, ces solutions sont $x=-3$ et $x=-2$, car $\sqrt{x+3}=x+3\iff x+3\in\{0,1\}$ ;
- si $m<3$ : une unique solution (la branche décroissante va de $h(-3)=3$ à $-\infty$ et coupe chaque droite $y=m$ une fois pour $x>-3$).

L'équation $(E_m)$ admet donc exactement une solution si et seulement si $m<3$ ou $m=\dfrac{13}{4}$.

Parmi les entiers $m\in\{-5,\dots,5\}$, aucun n'est égal à $\dfrac{13}{4}$. Les entiers strictement inférieurs à $3$ sont
$$-5,-4,-3,-2,-1,0,1,2,$$
soit $8$ entiers. Il y a donc exactement $8$ entiers $m$ pour lesquels $(E_m)$ admet une unique solution réelle.`,
          skills: ["Équation paramétrique", "Étude de fonction", "Dérivation", "Nombre de solutions", "Disjonction de cas"],
        },
      ],
    },
  ],
};

export default exam;
