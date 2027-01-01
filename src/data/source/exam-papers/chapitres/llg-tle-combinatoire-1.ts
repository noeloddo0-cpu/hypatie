import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Combinatoire et dénombrement n°1.
 * Codes et comités, coefficients binomiaux et formule du binôme,
 * anagrammes du mot CARAVANE.
 */
const exam: Exam = {
  id: "llg-tle-combinatoire-1",
  levelId: "terminale",
  chapterId: "tle-combinatoire",
  title: "Devoir type LLG / Henry-IV — Combinatoire et dénombrement (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : codes et comités, coefficients binomiaux et formule du binôme, anagrammes du mot CARAVANE. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dénombrement",
    "Coefficients binomiaux",
    "Binôme de Newton",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Codes et comités",
      statement: r`Une association dispose de $12$ bénévoles : $5$ lycéens et $7$ adultes. On souhaite constituer des comités de bénévoles et, séparément, attribuer un code d'accès à quatre chiffres. Dans tout l'exercice, un comité est un ensemble non ordonné de personnes ; un bureau est en revanche composé de personnes ayant des rôles distincts.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Un code d'accès est une suite de $4$ chiffres distincts choisie dans $\{0,1,\dots,9\}$, le premier chiffre ne pouvant pas être $0$. Combien de codes d'accès différents peut-on former ?`,
          answer: { type: "numeric", value: 4536, tolerance: 0 },
          points: 2,
          solution: r`Un code est une liste ordonnée de $4$ chiffres distincts : c'est un arrangement, et non une combinaison, car l'ordre des chiffres compte.

Commençons par choisir le premier chiffre. Comme il ne peut pas être $0$, il y a $9$ possibilités (les chiffres de $1$ à $9$). Pour le deuxième chiffre, on peut cette fois choisir $0$, mais il faut exclure le premier chiffre déjà utilisé : il reste donc $9$ possibilités. Pour le troisième chiffre, il reste $8$ chiffres disponibles, puis $7$ pour le quatrième.

Par le principe multiplicatif, le nombre de codes est
$$9\times 9\times 8\times 7=9\times 504=4\,536.$$
On peut aussi compter tous les arrangements de $4$ chiffres distincts parmi $10$, soit $10\times 9\times 8\times 7=5\,040$, et retrancher ceux qui commencent par $0$, au nombre de $9\times 8\times 7=504$ : on retrouve $5\,040-504=4\,536$.

Le nombre de codes d'accès est donc
$$4\,536.$$`,
          skills: ["Dénombrement", "Principe multiplicatif", "Arrangements"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de comités de $4$ bénévoles comprenant exactement $2$ lycéens et $2$ adultes peut-on former ?`,
          answer: { type: "numeric", value: 210, tolerance: 0 },
          points: 2,
          solution: r`Un comité est un ensemble non ordonné : l'ordre des personnes n'intervient pas et une même personne ne peut pas être choisie deux fois.

- Pour choisir les $2$ lycéens parmi les $5$ lycéens, il y a $\dbinom{5}{2}=\dfrac{5\times 4}{2}=10$ possibilités.
- Pour choisir les $2$ adultes parmi les $7$ adultes, il y a $\dbinom{7}{2}=\dfrac{7\times 6}{2}=21$ possibilités.

Ces deux choix sont indépendants : on choisit d'abord les lycéens, puis les adultes, et le principe multiplicatif donne
$$\binom{5}{2}\times\binom{7}{2}=10\times 21=210.$$
Le nombre de comités demandés est donc
$$210.$$`,
          skills: ["Dénombrement", "Combinaisons", "Principe multiplicatif"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes concernant les bureaux et les comités de l'association, lesquelles sont vraies ?`,
          options: [
            r`Le nombre de bureaux composés d'un président, d'un trésorier et d'un secrétaire choisis parmi les $12$ bénévoles est $12\times 11\times 10=1\,320$.`,
            r`Le nombre de comités de $3$ bénévoles est $12\times 11\times 10=1\,320$.`,
            r`Le nombre de comités de $4$ bénévoles contenant au moins un lycéen est $\binom{12}{4}-\binom{7}{4}=460$.`,
            r`Le nombre de comités de $4$ bénévoles contenant au plus un adulte est $\binom{5}{4}+\binom{5}{3}\binom{7}{1}=75$.`,
            r`Le nombre de comités de $4$ bénévoles contenant exactement un lycéen est $\binom{5}{1}+\binom{7}{3}=40$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`Analysons chaque proposition.

**Proposition 1 (indice 0).** Un bureau est une liste ordonnée de $3$ personnes distinctes parmi $12$ : on choisit le président ($12$ choix), puis le trésorier ($11$ choix), puis le secrétaire ($10$ choix). Il y a donc $12\times 11\times 10=1\,320$ bureaux. La proposition est vraie.

**Proposition 2 (indice 1).** Un comité de $3$ bénévoles est un ensemble non ordonné : chaque comité est compté $3!=6$ fois si l'on compte les listes ordonnées. Le nombre de comités est $\binom{12}{3}=\dfrac{12\times 11\times 10}{6}=220$, et non $1\,320$. La proposition est fausse.

**Proposition 3 (indice 2).** Le nombre total de comités de $4$ bénévoles est $\binom{12}{4}=495$. Ceux qui ne contiennent aucun lycéen sont formés uniquement d'adultes : il y en a $\binom{7}{4}=35$. En passant au complémentaire, le nombre de comités contenant au moins un lycéen vaut
$$\binom{12}{4}-\binom{7}{4}=495-35=460.$$
La proposition est vraie.

**Proposition 4 (indice 3).** Un comité de $4$ bénévoles contient au plus un adulte s'il contient $0$ adulte (donc $4$ lycéens) ou exactement $1$ adulte (donc $3$ lycéens et $1$ adulte). Ces deux cas sont disjoints, donc
$$\binom{5}{4}+\binom{5}{3}\binom{7}{1}=5+10\times 7=5+70=75.$$
La proposition est vraie.

**Proposition 5 (indice 4).** Pour former un comité contenant exactement un lycéen, on choisit ce lycéen de $\binom{5}{1}=5$ façons, puis les $3$ adultes de $\binom{7}{3}=35$ façons. Le principe multiplicatif donne
$$\binom{5}{1}\times\binom{7}{3}=5\times 35=175,$$
et non $5+35=40$. La proposition est fausse (une somme remplace ici un produit).

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Dénombrement", "Combinaisons", "Complémentaire", "Principe additif"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Coefficients binomiaux et formule du binôme",
      statement: r`Pour tous entiers $n\geqslant 0$ et $k$ tels que $0\leqslant k\leqslant n$, on note $\binom{n}{k}$ le nombre de parties à $k$ éléments d'un ensemble à $n$ éléments. On rappelle la relation de Pascal : pour tous entiers $n\geqslant 1$ et $k$ tels que $1\leqslant k\leqslant n-1$,
$$\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1},$$
ainsi que la formule du binôme de Newton : pour tous réels $a,b$ et tout entier $n\geqslant 0$,
$$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{\,n-k}.$$`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant la relation de Pascal, calculer la valeur exacte de
$$S=\binom{9}{4}+\binom{9}{5}.$$`,
          answer: { type: "numeric", value: 252, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la relation de Pascal appliquée avec $n=10$ et $k=5$ :
$$\binom{10}{5}=\binom{9}{5}+\binom{9}{4}.$$
On reconnaît la somme $S$. Ainsi,
$$S=\binom{10}{5}.$$
Calculons ce coefficient binomial :
$$\binom{10}{5}=\frac{10!}{5!\,5!}=\frac{10\times 9\times 8\times 7\times 6}{5\times 4\times 3\times 2\times 1}.$$
En simplifiant : $10\times 9\times 8\times 7\times 6=30\,240$ et $5!=120$, donc
$$\binom{10}{5}=\frac{30\,240}{120}=252.$$
On peut aussi utiliser la symétrie et la formule $\binom{10}{5}=\dfrac{10}{5}\binom{9}{4}=2\times 126=252$. La valeur exacte demandée est
$$S=252.$$`,
          skills: ["Relation de Pascal", "Coefficients binomiaux"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour tout entier $n\geqslant 2$, exprimer $\binom{n}{2}$ en fonction de $n$. (Donner l'expression en fonction de la variable $n$.)`,
          answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" },
          points: 1.5,
          solution: r`Par définition,
$$\binom{n}{2}=\frac{n!}{2!\,(n-2)!}=\frac{n(n-1)(n-2)!}{2\,(n-2)!}.$$
Comme $n\geqslant 2$, l'entier $n-2$ est positif et $(n-2)!\geqslant 1$ n'est pas nul : on peut simplifier par $(n-2)!$. Il vient
$$\binom{n}{2}=\frac{n(n-1)}{2}.$$
On retrouve l'interprétation combinatoire : pour choisir une partie de $2$ éléments parmi $n$, on choisit le premier élément ($n$ possibilités), puis le second ($n-1$ possibilités), et on divise par $2!$ car l'ordre des deux éléments choisis ne compte pas.

Ainsi,
$$\binom{n}{2}=\frac{n(n-1)}{2}.$$`,
          skills: ["Coefficients binomiaux", "Formule explicite"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En utilisant la formule du binôme de Newton avec des valeurs judicieuses de $a$ et $b$, calculer la somme des coefficients binomiaux de rang pair de la ligne $9$ du triangle de Pascal :
$$S=\binom{9}{0}+\binom{9}{2}+\binom{9}{4}+\binom{9}{6}+\binom{9}{8}.$$`,
          answer: { type: "numeric", value: 256, tolerance: 0 },
          points: 1.5,
          solution: r`La formule du binôme donne, avec $a=b=1$ :
$$\sum_{k=0}^{9}\binom{9}{k}= (1+1)^9=2^9=512,$$
et, avec $a=1$ et $b=-1$ :
$$\sum_{k=0}^{9}(-1)^k\binom{9}{k}=(1-1)^9=0.$$
La première somme additionne tous les coefficients, la seconde les coefficients de rang pair avec le signe $+$ et ceux de rang impair avec le signe $-$. En notant $P$ la somme des coefficients de rang pair et $I$ celle des coefficients de rang impair, on obtient donc
$$P+I=512\qquad\text{et}\qquad P-I=0.$$
Ainsi $P=I$ et $2P=512$, d'où
$$P=256.$$
La somme demandée vaut donc
$$S=256.$$`,
          skills: ["Formule du binôme", "Sommes de coefficients binomiaux"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les propositions suivantes sur les coefficients binomiaux et la formule du binôme, lesquelles sont vraies ?`,
          options: [
            r`Le coefficient de $x^3$ dans le développement de $(2x+1)^5$ est $80$.`,
            r`Le coefficient de $x^2$ dans le développement de $(x+2)^5$ est $40$.`,
            r`Pour tout réel $x$, $(x-1)^4=x^4-4x^3+6x^2-4x+1$.`,
            r`La somme des coefficients binomiaux de la ligne $7$ du triangle de Pascal vaut $128$.`,
            r`On a $\binom{7}{3}=35$ et $\binom{7}{4}=70$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.25,
          solution: r`Examinons chaque proposition.

**Proposition 1 (indice 0).** D'après la formule du binôme,
$$(2x+1)^5=\sum_{k=0}^{5}\binom{5}{k}(2x)^k.$$
Le terme en $x^3$ correspond à $k=3$ : son coefficient est
$$\binom{5}{3}\times 2^3=10\times 8=80.$$
La proposition est vraie.

**Proposition 2 (indice 1).** De même,
$$(x+2)^5=\sum_{k=0}^{5}\binom{5}{k}x^k\,2^{5-k}.$$
Le coefficient de $x^2$ vaut
$$\binom{5}{2}\times 2^3=10\times 8=80,$$
et non $40$. La proposition est fausse.

**Proposition 3 (indice 2).** En développant $(x-1)^4$ avec la formule du binôme (ou en utilisant $(a-b)^4=a^4-4a^3b+6a^2b^2-4ab^3+b^4$ avec $a=x$ et $b=1$), on obtient
$$(x-1)^4=x^4-4x^3+6x^2-4x+1.$$
La proposition est vraie.

**Proposition 4 (indice 3).** La somme des coefficients binomiaux de la ligne $n$ est $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Pour $n=7$, elle vaut $2^7=128$. La proposition est vraie.

**Proposition 5 (indice 4).** On a $\binom{7}{3}=\dfrac{7\times 6\times 5}{6}=35$. Par symétrie, $\binom{7}{4}=\binom{7}{3}=35$, et non $70$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Formule du binôme", "Coefficient d'un terme", "Symétrie des coefficients binomiaux"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Anagrammes du mot CARAVANE",
      statement: r`On considère le mot CARAVANE, formé de huit lettres : trois lettres A et cinq autres lettres toutes distinctes, C, R, V, N, E. Un anagramme de CARAVANE est un mot de huit lettres obtenu en permutant ces huit lettres ; deux anagrammes sont considérées comme distinctes si elles diffèrent par au moins une position. Les voyelles sont A et E ; les consonnes sont C, R, V et N.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Combien y a-t-il d'anagrammes distincts du mot CARAVANE ?`,
          answer: { type: "numeric", value: 6720, tolerance: 0 },
          points: 1.5,
          solution: r`Si l'on distinguait les trois lettres A (en les notant par exemple A$_1$, A$_2$, A$_3$), les huit lettres seraient toutes distinctes et il y aurait $8!$ permutations.

Mais dans un mot écrit, les trois lettres A sont identiques. Chaque anagramme distinct est donc obtenu $3!$ fois en permutant les étiquettes A$_1$, A$_2$, A$_3$ : en effet, pour une position des trois A fixée, il y a $3!$ façons d'y placer les trois lettres étiquetées. Le nombre d'anagrammes distincts est donc
$$\frac{8!}{3!}=\frac{40\,320}{6}=6\,720.$$
On peut aussi raisonner directement : on choisit les $3$ positions des lettres A parmi les $8$ positions, soit $\binom{8}{3}=56$ choix, puis on place les cinq lettres distinctes C, R, V, N, E dans les $5$ positions restantes, soit $5!=120$ façons. Le principe multiplicatif donne
$$56\times 120=6\,720.$$
Il y a donc
$$6\,720$$
anagrammes distincts du mot CARAVANE.`,
          skills: ["Dénombrement", "Permutations avec répétition", "Anagrammes"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Combien d'anagrammes de CARAVANE commencent par une voyelle ?`,
          answer: { type: "numeric", value: 3360, tolerance: 0 },
          points: 2,
          solution: r`Séparons le cas où l'anagramme commence par la lettre E de celui où il commence par la lettre A : ces deux cas sont disjoints.

- **Première lettre E.** Il reste à placer les $7$ lettres C, R, V, N et les trois A, soit $7$ lettres dont trois identiques. Le nombre de mots obtenus est
$$\frac{7!}{3!}=\frac{5\,040}{6}=840.$$
- **Première lettre A.** Il reste à placer les $7$ lettres C, R, V, N, E et deux A, soit $7$ lettres dont deux identiques. Le nombre de mots obtenus est
$$\frac{7!}{2!}=\frac{5\,040}{2}=2\,520.$$

Par le principe additif, le nombre d'anagrammes commençant par une voyelle vaut
$$840+2\,520=3\,360.$$
On pouvait aussi remarquer que, parmi les $6\,720$ anagrammes, la proportion de celles qui commencent par une voyelle est $\dfrac{4}{8}=\dfrac{1}{2}$ (les trois A et le E représentent $4$ lettres sur $8$), ce qui redonne $3\,360$.

Le nombre demandé est donc
$$3\,360.$$`,
          skills: ["Dénombrement", "Principe additif", "Anagrammes"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien d'anagrammes de CARAVANE contiennent les trois lettres A côte à côte (formant le bloc AAA) ?`,
          answer: { type: "numeric", value: 720, tolerance: 0 },
          points: 1.5,
          solution: r`Pour que les trois lettres A soient côte à côte, on les regroupe en un seul bloc noté [AAA]. Comme les trois A sont identiques, l'ordre à l'intérieur du bloc n'a pas d'importance : il n'y a qu'une façon de former ce bloc.

On permute alors les $6$ objets suivants : le bloc [AAA] et les cinq lettres distinctes C, R, V, N, E. Ces six objets sont tous distincts les uns des autres, donc il y a
$$6!=720$$
permutations possibles.

Chaque permutation donne bien un anagramme distinct où les trois A sont consécutifs. Le nombre demandé est donc
$$720.$$`,
          skills: ["Dénombrement", "Méthode du bloc", "Permutations"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes sur les anagrammes de CARAVANE, lesquelles sont vraies ?`,
          options: [
            r`Le nombre total d'anagrammes de CARAVANE est $6\,720$.`,
            r`Exactement $840$ anagrammes de CARAVANE commencent par la lettre E.`,
            r`Le nombre d'anagrammes de CARAVANE commençant par une consonne est $3\,360$.`,
            r`Le nombre d'anagrammes de CARAVANE dont les trois lettres A sont côte à côte est $120$.`,
            r`Le nombre d'anagrammes de CARAVANE commençant par C et se terminant par E est $180$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** Le nombre total d'anagrammes est $\dfrac{8!}{3!}=6\,720$ (voir la question 8). La proposition est vraie.

**Proposition 2 (indice 1).** Si le mot commence par E, il reste à placer $7$ lettres dont trois A identiques, soit $\dfrac{7!}{3!}=840$ anagrammes. La proposition est vraie.

**Proposition 3 (indice 2).** Si le mot commence par une consonne, il y a $4$ choix pour cette consonne (C, R, V ou N), puis $\dfrac{7!}{3!}=840$ façons de placer les $7$ lettres restantes (dont trois A). Le principe multiplicatif donne
$$4\times 840=3\,360.$$
La proposition est vraie.

**Proposition 4 (indice 3).** En regroupant les trois A en un bloc, on permute $6$ objets distincts, ce qui donne $6!=720$ anagrammes, et non $120$. La proposition est fausse.

**Proposition 5 (indice 4).** Si le mot commence par C et se termine par E, les $6$ positions centrales doivent recevoir les lettres A, A, A, R, V, N. Il y a
$$\frac{6!}{3!}=\frac{720}{6}=120$$
anagrammes de ce type, et non $180$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Dénombrement", "Anagrammes", "Principe multiplicatif"],
        },
      ],
    },
  ],
};

export default exam;
