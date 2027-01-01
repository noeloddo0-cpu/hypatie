import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et démonstration n°1.
 * Trois exercices (10 questions) : connecteurs, quantificateurs et négations ;
 * implication, contraposée et équations ; méthode de démonstration et parité.
 */
const exam: Exam = {
  id: "llg-1re-logique-1",
  levelId: "premiere",
  chapterId: "1re-logique",
  title: "Devoir type LLG / Henry-IV — Logique et démonstration (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : connecteurs, quantificateurs et négations ; implication, contraposée et équivalence ; méthode de démonstration et parité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Connecteurs logiques",
    "Quantificateurs",
    "Contraposée",
    "Méthodes de démonstration",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Connecteurs, quantificateurs et négations
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Connecteurs, quantificateurs et négations",
      statement: r`On rappelle qu'une proposition est un énoncé qui est soit vrai, soit faux, que le « ou » mathématique est inclusif et que la négation d'une proposition universelle est une proposition existentielle. Pour $x$ réel, on considère les énoncés suivants, dont certains font intervenir les quantificateurs $\forall$ et $\exists$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition
$$\forall x\in\mathbb{R},\; \bigl(x^2\geqslant 1 \Rightarrow x\geqslant 1\bigr)\;?$$
Choisir la bonne réponse.`,
          options: [
            r`$\exists x\in\mathbb{R},\; x^2\geqslant 1 \text{ et } x<1$`,
            r`$\exists x\in\mathbb{R},\; x^2<1 \text{ et } x\geqslant 1$`,
            r`$\forall x\in\mathbb{R},\; x^2<1 \Rightarrow x<1$`,
            r`$\exists x\in\mathbb{R},\; x^2<1 \text{ ou } x\geqslant 1$`,
            r`$\forall x\in\mathbb{R},\; x^2\geqslant 1 \text{ et } x<1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`La proposition à nier est de la forme $\forall x\in\mathbb{R},\; P(x)$, où $P(x)$ est l'implication $x^2\geqslant 1 \Rightarrow x\geqslant 1$. Sa négation s'écrit
$$\exists x\in\mathbb{R},\; \neg P(x).$$
Or la négation d'une implication $A\Rightarrow B$ est $A\land\neg B$ : l'implication est fausse exactement lorsque son hypothèse est vraie et sa conclusion fausse. Ici,
$$\neg\bigl(x^2\geqslant 1 \Rightarrow x\geqslant 1\bigr) \iff \bigl(x^2\geqslant 1 \text{ et } x<1\bigr).$$
La négation cherchée est donc
$$\exists x\in\mathbb{R},\; x^2\geqslant 1 \text{ et } x<1.$$
Vérifions les autres propositions : la deuxième est la négation de la réciproque $x^2\geqslant 1 \Leftarrow x\geqslant 1$ ; la troisième est une proposition universelle, contraire à la règle « $\neg(\forall)=\exists$ » ; la quatrième remplace le « et » par un « ou » ; la cinquième conserve le quantificateur universel. La bonne réponse est la première proposition.`,
          skills: ["Négation", "Implication", "Quantificateur universel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\forall x\in\mathbb{R},\; x^2\geqslant x$`,
            r`$\forall x\in\mathbb{R},\; |x-1|\leqslant |x|+1$`,
            r`$\exists x\in\mathbb{R},\; x^2+1=0$`,
            r`$\forall x\in\mathbb{R},\; x^2+1>0$`,
            r`$\exists! x\in\mathbb{R},\; x^2=0$`,
          ],
          answer: { type: "multi", correct: [1, 3, 4] },
          points: 2,
          solution: r`Analysons chaque proposition.
- « $\forall x\in\mathbb{R},\; x^2\geqslant x$ » est fausse : pour $x=\dfrac12$, on a $x^2=\dfrac14<\dfrac12=x$. Le contre-exemple $x=\dfrac12$ réfute l'affirmation universelle.
- « $\forall x\in\mathbb{R},\; |x-1|\leqslant |x|+1$ » est vraie : d'après l'inégalité triangulaire, $|x-1|=|x+(-1)|\leqslant |x|+|-1|=|x|+1$.
- « $\exists x\in\mathbb{R},\; x^2+1=0$ » est fausse : pour tout réel $x$, $x^2\geqslant 0$, donc $x^2+1\geqslant 1>0$ ; aucun réel ne peut annuler $x^2+1$.
- « $\forall x\in\mathbb{R},\; x^2+1>0$ » est vraie, pour la même raison : $x^2+1\geqslant 1>0$.
- « $\exists! x\in\mathbb{R},\; x^2=0$ » est vraie : $x^2=0$ équivaut à $x=0$, donc il existe un unique réel solution, $0$.

Les propositions vraies sont la deuxième, la quatrième et la cinquième.`,
          skills: ["Vérité d'une proposition", "Contre-exemple", "Inégalité triangulaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soient $P$ et $Q$ deux propositions, chacune pouvant prendre les valeurs de vérité « vrai » ou « faux ». Combien y a-t-il de couples de valeurs de vérité $(P,Q)$ pour lesquels la proposition
$$\bigl(P\Rightarrow Q\bigr)\Leftrightarrow\bigl(Q\Rightarrow P\bigr)$$
est fausse ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Il y a quatre couples de valeurs de vérité possibles pour $(P,Q)$. Rappelons que $P\Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ fausse. Dressons le tableau :
- si $P$ et $Q$ sont toutes deux vraies, alors $P\Rightarrow Q$ et $Q\Rightarrow P$ sont vraies, donc l'équivalence est vraie ;
- si $P$ et $Q$ sont toutes deux fausses, alors $P\Rightarrow Q$ est vraie (hypothèse fausse) et $Q\Rightarrow P$ aussi, donc l'équivalence est vraie ;
- si $P$ est vraie et $Q$ fausse, alors $P\Rightarrow Q$ est fausse tandis que $Q\Rightarrow P$ est vraie (hypothèse fausse) : les deux implications ont des valeurs de vérité différentes, donc l'équivalence est fausse ;
- si $P$ est fausse et $Q$ vraie, alors $P\Rightarrow Q$ est vraie et $Q\Rightarrow P$ est fausse : l'équivalence est fausse.

Ainsi l'équivalence est fausse exactement lorsque $P$ et $Q$ ont des valeurs de vérité différentes, c'est-à-dire pour les couples $(V,F)$ et $(F,V)$. Il y a donc exactement $2$ couples convenables.`,
          skills: ["Table de vérité", "Implication", "Équivalence"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Implication, contraposée et équations
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Implication, contraposée et équivalence",
      statement: r`On rappelle que la contraposée de l'implication $P\Rightarrow Q$ est l'implication $\neg Q\Rightarrow\neg P$, et que la réciproque est $Q\Rightarrow P$. Une implication et sa contraposée sont logiquement équivalentes. Dans cet exercice, on examine plusieurs implications portant sur des entiers ou des réels.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Combien y a-t-il d'entiers $n$ appartenant à $\{1,2,\dots,60\}$ pour lesquels l'implication
$$\text{« } n \text{ est divisible par } 4 \text{ »} \Rightarrow \text{« } n \text{ est divisible par } 6 \text{ »}$$
est fausse ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`Une implication $P\Rightarrow Q$ est fausse si et seulement si $P$ est vraie et $Q$ fausse. Il faut donc compter les entiers $n\in\{1,\dots,60\}$ qui sont divisibles par $4$ sans être divisibles par $6$.

Les multiples de $4$ dans cet intervalle sont $4,8,12,\dots,60$, soit
$$\frac{60}{4}=15$$
entiers. Parmi eux, ceux qui sont aussi divisibles par $6$ sont les multiples de $\mathrm{ppcm}(4,6)=12$, c'est-à-dire $12,24,36,48,60$, soit
$$\frac{60}{12}=5$$
entiers. Les entiers rendant l'implication fausse sont donc les $15-5=10$ multiples de $4$ qui ne sont pas multiples de $12$.

On peut vérifier directement : $4$ convient ($4$ n'est pas divisible par $6$), $8$ convient, $12$ ne convient pas, $16$ et $20$ conviennent, etc. Il y a bien $10$ entiers convenables.`,
          skills: ["Implication", "Divisibilité", "Dénombrement"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour tout réel $m\geqslant 0$, on considère l'équation $(x-2)^2=m$, d'inconnue réelle $x$. Justifier que ses solutions sont $2-\sqrt{m}$ et $2+\sqrt{m}$, puis exprimer la plus grande de ces solutions en fonction de $m$.`,
          answer: { type: "expression", expected: "2+sqrt(m)", variable: "m" },
          points: 1.75,
          solution: r`Soit $x$ un réel. On a la chaîne d'équivalences
$$(x-2)^2=m \iff \sqrt{(x-2)^2}=\sqrt{m} \iff |x-2|=\sqrt{m},$$
car $m\geqslant 0$. Or, pour $u\in\mathbb{R}$ et $a\geqslant 0$, l'équivalence $|u|=a\iff (u=a \text{ ou } u=-a)$ donne ici
$$|x-2|=\sqrt{m} \iff x-2=\sqrt{m} \text{ ou } x-2=-\sqrt{m} \iff x=2+\sqrt{m} \text{ ou } x=2-\sqrt{m}.$$
Les solutions sont donc bien $2-\sqrt{m}$ et $2+\sqrt{m}$.

Comme $\sqrt{m}\geqslant 0$, on a $2-\sqrt{m}\leqslant 2+\sqrt{m}$ : la plus grande solution est
$$2+\sqrt{m}.$$
On vérifie que l'expression est bien définie pour $m\geqslant 0$ : par exemple, pour $m=9$, les solutions sont $2-3=-1$ et $2+3=5$, et la plus grande vaut bien $2+\sqrt{9}=5$.`,
          skills: ["Racine carrée", "Valeur absolue", "Équivalence"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Laquelle des implications suivantes est la contraposée de l'implication « pour tout réel $x$, si $x\geqslant 2$, alors $x^2\geqslant 4$ » ?`,
          options: [
            r`Pour tout réel $x$, si $x^2<4$, alors $x<2$.`,
            r`Pour tout réel $x$, si $x<2$, alors $x^2<4$.`,
            r`Pour tout réel $x$, si $x^2\geqslant 4$, alors $x\geqslant 2$.`,
            r`Pour tout réel $x$, si $x^2<4$, alors $x>2$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`L'implication de départ est $P\Rightarrow Q$ avec
$$P : \text{« } x\geqslant 2 \text{ »}, \qquad Q : \text{« } x^2\geqslant 4 \text{ »}.$$
La contraposée est $\neg Q\Rightarrow\neg P$. Or les négations des inégalités s'obtiennent en échangeant l'ordre :
$$\neg Q : \text{« } x^2<4 \text{ »}, \qquad \neg P : \text{« } x<2 \text{ »}.$$
La contraposée est donc : pour tout réel $x$, si $x^2<4$, alors $x<2$.

Analysons les autres propositions :
- la deuxième est l'inverse $\neg P\Rightarrow\neg Q$, qui n'est pas équivalent à l'implication de départ ;
- la troisième est la réciproque $Q\Rightarrow P$ ;
- la quatrième modifie la conclusion de la contraposée en $x>2$.

La bonne réponse est la première proposition. On notera que la contraposée est vraie (si $x^2<4$, alors $|x|<2$, donc $x<2$), comme l'implication initiale.`,
          skills: ["Contraposée", "Réciproque", "Négation d'une inégalité"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-2x$. Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`La réciproque de l'implication « si $x\geqslant 1$, alors $f(x)\geqslant -1$ » est « si $f(x)\geqslant -1$, alors $x\geqslant 1$ ».`,
            r`Cette réciproque est vraie pour tout réel $x$.`,
            r`La contraposée de « si $f(x)<-1$, alors $x<1$ » est « si $x\geqslant 1$, alors $f(x)\geqslant -1$ ».`,
            r`La négation de « $\forall x\in\mathbb{R},\; f(x)\geqslant -1$ » est « $\forall x\in\mathbb{R},\; f(x)<-1$ ».`,
            r`La proposition « $\forall x\in\mathbb{R},\; f(x)\geqslant -1$ » est vraie, car $f(x)=(x-1)^2-1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Commençons par écrire $f$ sous forme canonique :
$$f(x)=x^2-2x=(x-1)^2-1.$$
Comme $(x-1)^2\geqslant 0$ pour tout réel $x$, on a $f(x)\geqslant -1$ pour tout réel $x$, avec égalité si et seulement si $x=1$. L'affirmation 5 est donc vraie.

Reprenons les autres affirmations.
- La réciproque de $P\Rightarrow Q$ est $Q\Rightarrow P$. Ici $P$ est « $x\geqslant 1$ » et $Q$ est « $f(x)\geqslant -1$ » : la réciproque est bien « si $f(x)\geqslant -1$, alors $x\geqslant 1$ ». L'affirmation 1 est vraie.
- Cette réciproque est fausse : pour $x=0$, on a $f(0)=0\geqslant -1$, mais $0<1$. L'affirmation 2 est fausse.
- La contraposée de « si $f(x)<-1$, alors $x<1$ » s'obtient en niant conclusion et hypothèse : la négation de $x<1$ est $x\geqslant 1$, et la négation de $f(x)<-1$ est $f(x)\geqslant -1$. On obtient bien « si $x\geqslant 1$, alors $f(x)\geqslant -1$ ». L'affirmation 3 est vraie.
- Enfin, la négation de « $\forall x\in\mathbb{R},\; f(x)\geqslant -1$ » est « $\exists x\in\mathbb{R},\; f(x)<-1$ » : il faut changer le quantificateur. L'affirmation 4 est fausse.

Les affirmations vraies sont la première, la troisième et la cinquième.`,
          skills: ["Réciproque", "Contraposée", "Négation", "Forme canonique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Méthodes de démonstration et parité
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Méthodes de démonstration et parité",
      statement: r`On rappelle qu'un entier relatif $n$ est pair s'il existe $k\in\mathbb{Z}$ tel que $n=2k$, et impair s'il existe $k\in\mathbb{Z}$ tel que $n=2k+1$. Pour tout entier naturel $n$, on pose
$$A(n)=n^2+3n+5.$$
On étudie dans cet exercice la parité de $A(n)$ et la divisibilité de $A(n)$ par $5$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les quatre raisonnements suivants, lequel démontre correctement que la somme de deux entiers impairs est un entier pair ?`,
          options: [
            r`Soient $n=2k+1$ et $m=2\ell+1$ deux entiers impairs ($k,\ell\in\mathbb{Z}$). Alors $n+m=2(k+\ell+1)$, qui est pair car $k+\ell+1\in\mathbb{Z}$.`,
            r`On vérifie que $1+1=2$, $3+5=8$ et $7+9=16$ sont pairs, puis on conclut que c'est toujours vrai.`,
            r`Si $n+m$ est pair, alors $n$ et $m$ sont impairs.`,
            r`Soient $n$ et $m$ impairs. Alors $n+m$ est impair, car la somme de deux nombres impairs est impaire.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Rappelons ce qu'est une démonstration universelle : pour prouver « pour tous entiers impairs $n$ et $m$, $n+m$ est pair », on prend deux entiers impairs quelconques et on raisonne par définition.

Le premier raisonnement est correct. Si $n$ et $m$ sont impairs, il existe $k,\ell\in\mathbb{Z}$ tels que $n=2k+1$ et $m=2\ell+1$. Alors
$$n+m=(2k+1)+(2\ell+1)=2k+2\ell+2=2(k+\ell+1).$$
Comme $k+\ell+1$ est un entier, $n+m$ est le double d'un entier : il est pair.

Le deuxième raisonnement est incorrect : plusieurs exemples ne démontrent jamais une propriété universelle ; ils peuvent seulement illustrer ou prouver une existence.
Le troisième raisonnement énonce la réciproque de la propriété voulue et ne prouve rien.
Le quatrième raisonnement aboutit à une conclusion fausse, contredite par exemple par $1+3=4$, qui est pair.

La bonne réponse est donc le premier raisonnement.`,
          skills: ["Démonstration directe", "Parité", "Exemple et contre-exemple"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $A(n)$ est impair pour tout entier naturel $n$. En déduire combien il y a d'entiers $n\in\{0,1,\dots,99\}$ tels que $A(n)$ soit divisible par $5$.`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 2.5,
          solution: r`Montrons d'abord que $A(n)$ est impair pour tout entier naturel $n$, par disjonction de cas sur la parité de $n$.
- Si $n$ est pair, on écrit $n=2k$ avec $k\in\mathbb{N}$. Alors
$$A(n)=4k^2+6k+5=2(2k^2+3k+2)+1,$$
qui est impair.
- Si $n$ est impair, on écrit $n=2k+1$ avec $k\in\mathbb{N}$. Alors
$$A(n)=(2k+1)^2+3(2k+1)+5=4k^2+10k+9=2(2k^2+5k+4)+1,$$
qui est impair.

Dans tous les cas, $A(n)$ est impair.

Étudions maintenant la divisibilité par $5$. On écrit $n=5q+r$ avec $r\in\{0,1,2,3,4\}$. Modulo $5$ (c'est-à-dire en remplaçant $n$ par son reste dans les calculs), on a $A(n)\equiv r^2+3r+5\equiv r^2+3r\pmod 5$. Calculons pour chaque reste :
- $r=0$ : $r^2+3r=0$, divisible par $5$ ;
- $r=1$ : $1+3=4$, non divisible par $5$ ;
- $r=2$ : $4+6=10$, divisible par $5$ ;
- $r=3$ : $9+9=18$, non divisible par $5$ ;
- $r=4$ : $16+12=28$, non divisible par $5$.

Ainsi $5$ divise $A(n)$ si et seulement si $n\equiv 0$ ou $n\equiv 2\pmod 5$. Dans l'ensemble $\{0,1,\dots,99\}$, qui contient exactement $20$ multiples complets de $5$ (les entiers $5q+r$ pour $q=0,\dots,19$ et $r$ fixé), chaque classe de reste modulo $5$ contient $20$ éléments. Il y a donc $20$ entiers avec $r=0$ et $20$ entiers avec $r=2$, soit au total
$$20+20=40$$
entiers $n$ tels que $5$ divise $A(n)$.`,
          skills: ["Disjonction de cas", "Parité", "Divisibilité", "Dénombrement"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Quel est le plus petit entier naturel $n$ tel que $n^2+n+17$ ne soit pas un nombre premier ?`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 2.5,
          solution: r`Calculons $n^2+n+17$ pour les premières valeurs de $n$ :
- $n=0$ : $17$, premier ;
- $n=1$ : $19$, premier ;
- $n=2$ : $23$, premier ;
- $n=3$ : $29$, premier ;
- $n=4$ : $37$, premier ;
- $n=5$ : $47$, premier ;
- $n=6$ : $59$, premier ;
- $n=7$ : $73$, premier ;
- $n=8$ : $89$, premier ;
- $n=9$ : $107$, premier ;
- $n=10$ : $127$, premier ;
- $n=11$ : $149$, premier ;
- $n=12$ : $173$, premier ;
- $n=13$ : $199$, premier ;
- $n=14$ : $227$, premier ;
- $n=15$ : $257$, premier ;
- $n=16$ : $16^2+16+17=256+33=289=17^2$, qui n'est pas premier.

Pour justifier que les valeurs précédentes sont premières, on vérifie qu'aucun nombre premier inférieur ou égal à leur racine carrée ne les divise : par exemple, pour $257$, comme $\sqrt{257}\approx 16{,}03$, il suffit de tester la divisibilité par $2,3,5,7,11,13$, ce qui échoue pour chacun. Les autres valeurs se traitent de même (la plus grande racine carrée à tester est celle de $257$).

Le plus petit entier naturel $n$ pour lequel $n^2+n+17$ n'est pas premier est donc $n=16$. Cet exemple illustre qu'une propriété vérifiée pour de nombreuses valeurs ne constitue pas une démonstration.`,
          skills: ["Contre-exemple", "Nombres premiers", "Divisibilité"],
        },
      ],
    },
  ],
};

export default exam;
